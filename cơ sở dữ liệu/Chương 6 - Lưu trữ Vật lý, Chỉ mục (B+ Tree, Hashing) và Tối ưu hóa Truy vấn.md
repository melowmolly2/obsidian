---
tags:
  - database
  - csdl
  - indexing
  - b-plus-tree
  - hashing
  - query-optimization
---

# Chương 6 — Lưu trữ Vật lý, Chỉ mục (B+ Tree, Hashing) & Tối ưu hóa Truy vấn

> [!abstract] Mục tiêu chương 6
> - Hiểu cách DBMS tổ chức dữ liệu theo **Trang đĩa (Page/Block)**, **Slotted Page** và quản lý **Buffer Pool** (LRU / Clock / Pin count / Dirty bit).
> - Phân biệt **Primary (Clustering) vs Secondary Index**, **Dense vs Sparse Index**, **Composite Index**.
> - Nắm chắc cấu trúc và phép toán trên **B+ Tree** (cân bằng $O(\log_F N)$, nối lá duyệt khoảng) vs **B-Tree**; **Dynamic Hashing** (**Extendible** & **Linear Hashing**).
> - Hiểu **External Merge-Sort**, công thức tính chi phí I/O của **các thuật toán Join** (*BNLJ, INLJ, Sort-Merge, Hash Join*) và **Tối ưu hóa truy vấn** (Đại số + Cost-based).

← Trước đó: [[Chương 5 - Phụ thuộc hàm, Bao đóng và Chuẩn hóa Dữ liệu (1NF - BCNF - 4NF)]] | Tiếp theo → [[Chương 7 - Giao dịch (Transaction), Điều khiển Đồng thời và Phục hồi Sự cố]]

---

## 1. Lưu trữ Đĩa, Page, Buffer Pool & Kiến trúc RAID

### 1.1. Page, Slotted Page & Buffer Pool Manager
- **Đơn vị truyền tải I/O:** DBMS đọc/ghi đĩa theo từng **Trang / Khối (Page / Block)** (thường $4\text{ KB}$ – $16\text{ KB}$), **không** đọc từng byte lẻ!
- **Cấu trúc bản ghi & Slotted Page:** trang dùng mảng *Slot Directory* ở đầu trang lưu offset & độ dài bản ghi (tăng dần từ đầu trang, còn dữ liệu ghi ngược từ cuối trang lên) $\implies$ gán `RID = (PageID, SlotNum)` ổn định kể cả khi bản ghi dịch chuyển trong trang.
- **Buffer Pool Manager (RAM):** lưu các khung (*Frames*) chứa trang đang dùng; mỗi frame theo dõi `pin_count` (số tiến trình đang dùng trang) và `dirty_bit` (đã bị sửa so với đĩa chưa). Chính sách thay trang: LRU, Clock (tránh *Sequential Flooding* bằng MRU khi quét tuần tự toàn bảng).

### 1.2. Kiến trúc lưu trữ RAID (Redundant Array of Independent Disks)
Kết hợp nhiều ổ đĩa vật lý thành một đơn vị logic để tăng tốc độ (**Striping**) và/hoặc chống mất dữ liệu khi hỏng ổ (**Mirroring / Parity**):

| Cấp RAID | Cơ chế | Dung lượng khả dụng ($N$ đĩa) | Chịu lỗi tối đa | Đặc điểm |
|---|---|---|---|---|
| **RAID 0** | Striping (chia dải dữ liệu) | $100\%$ ($N$) | $0$ ổ *(hỏng 1 ổ mất hết!)* | Đọc/ghi nhanh nhất, không có dự phòng |
| **RAID 1** | Mirroring (nhân bản đôi) | $50\%$ ($N/2$) | $1$ ổ mỗi cặp | Đọc nhanh, ghi tốn $2\times$, độ an toàn cao |
| **RAID 5** | Striping + Parity phân tán xoay vòng | $(N-1)/N$ | $1$ ổ | Cân bằng tốt chi phí & đọc, nhưng ghi ngẫu nhiên chậm (*Write Penalty*: 4 I/O cho 1 lần sửa nhỏ) |
| **RAID 10 (1+0)** | Mirror từng cặp rồi Stripe các cặp | $50\%$ ($N/2$) | $1$ ổ mỗi cặp | **Chuẩn vàng cho CSDL OLTP** (vừa nhanh vừa chịu lỗi tốt) |

---

## 2. Chỉ mục (Indexing)

| Tiêu chí phân loại | Khái niệm & Đặc điểm |
|---|---|
| **Clustered (Clustering) vs Unclustered (Secondary)** | **Clustered:** bản ghi dữ liệu thực sự được **sắp xếp vật lý** trên đĩa theo khóa chỉ mục (mỗi bảng chỉ có **tối đa 1** Clustered Index — thường là `PK`). **Secondary:** trỏ từ giá trị khóa tới `RID` trên Heap hoặc tới `PK` *(lợi: đọc khoảng trên Clustered tuần tự siêu nhanh; Secondary có thể tốn 1 I/O ngẫu nhiên cho mỗi dòng!)*. |
| **Dense vs Sparse Index** | **Dense:** mọi giá trị khóa (hoặc mọi bản ghi) đều có 1 mục trong chỉ mục. **Sparse:** chỉ lưu 1 mục cho mỗi *trang dữ liệu* (chỉ dùng được khi file dữ liệu đã sắp xếp theo khóa đó $\to$ tiết kiệm RAM/đĩa hơn!). |
| **Composite Index `(A, B, C)`** | Sắp xếp từ điển theo $A$, rồi $B$, rồi $C$. Tuân theo **Quy tắc tiền tố trái nhất (Leftmost Prefix):** tăng tốc cho tìm `A`, `(A, B)`, `(A, B, C)` nhưng **vô dụng** nếu chỉ lọc mỗi `B` hoặc `C`! |
| **Covering Index** | Chỉ mục chứa luôn các cột cần ở `SELECT` và `WHERE` $\implies$ **Index-Only Scan** (không cần chui vào bảng dữ liệu chính!). |

---

## 3. Cây B+ (B+ Tree) & Băm động (Dynamic Hashing)

![[viz_csdl_bplustree.png]]
*Cấu trúc chỉ mục Cây B+ (B+ Tree): nút trong chỉ chứa khóa điều hướng, toàn bộ dữ liệu nằm ở các nút lá cùng độ sâu và được liên kết tuần tự để hỗ trợ truy vấn miền.*

```mermaid
flowchart TD
    R["Root: [ 30 | 60 ]"] --> I1["Internal: [ 10 | 20 ]"]
    R --> I2["Internal: [ 40 | 50 ]"]
    R --> I3["Internal: [ 70 | 80 ]"]
    I1 --> L1["Leaf: 5, 10 -> Data"]
    I1 --> L2["Leaf: 20, 25 -> Data"]
    I2 --> L3["Leaf: 30, 40 -> Data"]
    I2 --> L4["Leaf: 50, 55 -> Data"]
    I3 --> L5["Leaf: 60, 70 -> Data"]
    I3 --> L6["Leaf: 80, 90 -> Data"]
    L1 -.-> L2 -.-> L3 -.-> L4 -.-> L5 -.-> L6
```

### 3.1. B+ Tree vs B-Tree
**B+ Tree** là cấu trúc chỉ mục tiêu chuẩn trong hầu hết RDBMS (InnoDB, PostgreSQL):
- **Nút trong (Internal Nodes):** chỉ chứa **khóa dẫn đường** và con trỏ tới nút con (**không** chứa dữ liệu/RID) $\implies$ nhồi được rất nhiều khóa vào 1 trang (*Fanout* $F$ lớn, thường $F \ge 100$) $\implies$ **chiều cao cây cực thấp** (chỉ 3–4 tầng đã lưu được hàng trăm triệu bản ghi!).
- **Nút lá (Leaf Nodes):** chứa tất cả giá trị khóa + con trỏ dữ liệu (`RID` hoặc dòng thật), nằm ở **cùng một độ sâu** (cân bằng hoàn toàn), và **nối với nhau bằng danh sách liên kết hai chiều** $\implies$ truy vấn theo khoảng (`WHERE GPA BETWEEN 3.2 AND 3.8`) chỉ cần tìm khóa đầu rồi trượt ngang qua các lá!
- **Tính chất bậc / sức chứa (theo trang):** mỗi nút (trừ gốc) có số con trỏ / mục từ **$\lceil d \rceil$ đến $2d$** (nút luôn đầy ít nhất **50%**).
  - *Chèn (Insert):* nếu lá đầy ($2d+1$), **tách đôi (split)** lá và **sao chép (copy up)** khóa nhỏ nhất của nửa phải lên nút cha (khác nút trong khi tách phải **đẩy lên — push up**!).
  - *Xóa (Delete):* nếu thiếu khóa ($< d$), thử **mượn (redistribute)** từ anh em liền kề; nếu anh em cũng tối thiểu thì **trộn (merge)** hai nút và xóa khóa phân tách trên cha.
- *Khác với B-Tree:* B-Tree lưu cả con trỏ dữ liệu ở nút trong $\to$ fanout nhỏ hơn, cây cao hơn và không có danh sách liên kết ngang ở lá nên duyệt khoảng rất chậm.

### 3.2. Ví dụ minh họa Chèn/Tách & Xóa/Trộn trên B+ Tree (bậc $d = 1$: mỗi nút chứa $1$–$2$ khóa)
- **Chèn `9` vào lá đang đầy `[5, 8]`:**
  1. Thêm tạm thành `[5, 8, 9]` (tràn $3$ khóa) $\implies$ tách đôi thành hai lá **`[5]`** và **`[8, 9]`**.
  2. **Copy-up:** sao chép khóa nhỏ nhất của nửa phải là **`8`** đưa lên nút cha để dẫn đường (`< 8` sang trái, `>= 8` sang phải); lá giữ nguyên `8` để không thiếu dữ liệu ở tầng lá!
  *(Chú ý: nếu nút bị tràn là **nút trong** chứ không phải lá, khi tách đôi thành `[A]` và `[C]` thì khóa giữa `B` được **Push-up** — đẩy hẳn lên cha và không giữ lại bản sao ở dưới!).*
- **Xóa `5` khỏi lá `[5]` (thiếu khóa $< d=1$):**
  1. Thử **Mượn (Redistribute):** nếu lá anh em bên phải là `[8, 9]` (dư khóa), mượn `8` sang lá trái và cập nhật khóa dẫn đường trên cha thành `9`.
  2. Nếu anh em chỉ còn đúng tối thiểu `[8]`: **Trộn (Merge)** thành `[8]`, kéo khóa phân tách ở cha xuống/xóa bỏ khóa đó trên cha (có thể lan truyền lên tới gốc làm cây giảm $1$ tầng).

### 3.3. Băm (Hashing) — Nhanh $O(1)$ cho truy vấn bằng $\texttt{=}$
*(Nhược điểm: không hỗ trợ tìm kiếm theo khoảng `>` / `<` / `BETWEEN` như B+ Tree).*
- **Static Hashing:** $h(k) \bmod M$; dễ bị tràn xô (*overflow pages*) khi dữ liệu phình to.
- **Extendible Hashing:** dùng mảng **Thư mục (Directory)** kích thước $2^d$ (*Global Depth* $d$) trỏ tới các Bucket (*Local Depth* $d_b$); khi bucket tràn mà $d_b < d$, chỉ cần tách đôi bucket đó không cần nhân đôi directory; chỉ nhân đôi directory khi $d_b = d$.
- **Linear Hashing:** không dùng directory; chia tách bucket lần lượt từ $0, 1, 2, \dots$ theo con trỏ `Next` mỗi khi vượt ngưỡng tải.

### 3.4. Chỉ mục chuyên dụng: Bitmap Index & R-Tree
- **Bitmap Index:** với mỗi giá trị phân biệt của cột có **ít giá trị rời rạc** (low cardinality, vd `GioiTinh`, `TrangThai`), lưu một vector bit dài $N$ (bit thứ $i = 1$ nếu dòng $i$ mang giá trị đó). Điều kiện `WHERE GioiTinh = 'Nu' AND TrangThai = 'Active'` thực hiện bằng phép **`AND` từng bit siêu tốc trên CPU** (cực phổ biến trong **Data Warehouse / OLAP**; không hợp cho OLTP nhiều ghi vì khóa cả bitmap!).
- **R-Tree (Chỉ mục Không gian):** tổng quát hóa B+ Tree sang dữ liệu 2D/3D (tọa độ GPS, đa giác bản đồ) bằng cách bao các đối tượng vào **Hình chữ nhật bao tối thiểu (MBR — Minimum Bounding Rectangle)** để tìm nhanh *"tìm tất cả quán ăn trong bán kính $2\text{ km}$"*.

---

## 4. Xử lý Truy vấn, Sắp xếp ngoài & Các thuật toán Join

```mermaid
flowchart LR
    SQL["Câu SQL"] --> Parse["1. Parser & Translator: Biểu thức Đại số Quan hệ"]
    Parse --> Opt["2. Query Optimizer: Tối ưu đại số + Chọn Physical Plan rẻ nhất"]
    Opt --> Exec["3. Evaluation Engine: Thực thi Scan / Join / Sort"]
```

### 4.1. Sắp xếp ngoài (External Merge-Sort)
Khi dữ liệu $N$ trang lớn hơn số khung RAM $B$:
1. **Pass 0 (Tạo runs):** đọc mỗi lần $B$ trang vào RAM, sort trong RAM rồi ghi thành $\lceil N / B \rceil$ dãy đã sắp xếp (*sorted runs*).
2. **Pass $1, 2, \dots$ ($B-1$ đường trộn):** dùng $B-1$ buffer làm đầu vào và $1$ buffer làm đầu ra để trộn mỗi lần tối đa $B-1$ runs.
- **Tổng số lượt đọc/ghi toàn bộ file:** $1 + \lceil \log_{B-1} \lceil N / B \rceil \rceil$ passes, tổng chi phí I/O $= 2N \times (\text{số passes})$.

### 4.2. Chi phí các thuật toán `JOIN` ($R \bowtie S$)
Giả sử $R$ có $M$ trang ($p_R$ bộ/trang), $S$ có $N$ trang ($p_S$ bộ/trang), bộ nhớ có $B$ trang đệm (Buffer pages), với $M \le N$:

| Thuật toán Join | Ý tưởng & Điều kiện | Chi phí I/O (Xấp xỉ) |
|---|---|---|
| **Page-oriented Nested Loop** | Mỗi trang của $R$ quét toàn bộ $N$ trang của $S$ | $M + M \cdot N$ |
| **Block Nested-Loop (BNLJ)** | Đọc từng khối **$B - 2$ trang** của bảng nhỏ $R$ vào RAM, quét $S$ 1 lượt cho mỗi khối | $M + \left\lceil \dfrac{M}{B - 2} \right\rceil \cdot N$ *(Nếu $M \le B-2 \implies$ chỉ tốn $M + N$!)* |
| **Index Nested-Loop (INLJ)** | Quét $R$; với mỗi bộ trong $R$, tra chỉ mục trên cột join của $S$ | $M + (\vert R\vert \times \text{chi phí tra B+ Tree } \approx 2\text{–}4\text{ I/O})$ *(Tốt khi $\vert R\vert$ nhỏ!)* |
| **Sort-Merge Join** | Sort cả $R$ và $S$ theo khóa join, rồi dùng 2 con trỏ trượt quét qua | Chi phí sort $R, S$ + $(M + N)$ *(Nếu cả 2 đã sort sẵn $\implies$ chỉ $M + N$!)* |
| **Grace Hash Join** | **Pha 1 (Partition):** băm $R, S$ bằng $h_1$ vào $B-1$ phân vùng trên đĩa.<br>**Pha 2 (Build & Probe):** với từng phân vùng vừa RAM, băm bảng nhỏ bằng $h_2$ rồi dò tìm khớp | **$3(M + N)$** *(Chỉ dùng được cho **Equi-join $\texttt{=}$**; chi phí tuyến tính cực mạnh!)* |

### 4.3. Tối ưu hóa truy vấn (Query Optimization — Selinger / System R)
1. **Quy tắc tối ưu logic (Heuristic Algebraic Rewriting):**
   - **Đẩy phép Chọn ($\sigma$) xuống sâu nhất có thể** trước khi Join (giảm mạnh kích thước bảng trung gian!).
   - **Đẩy phép Chiếu ($\pi$) xuống sớm** (chỉ giữ lại các cột cần cho Join và kết quả).
   - Tách phép chọn hội $\sigma_{P_1 \land P_2}(R) \equiv \sigma_{P_1}(\sigma_{P_2}(R))$ để đẩy riêng từng điều kiện qua Join.
   - Đổi tích Đề-các + $\sigma$ thành phép **Join** trực tiếp; sắp xếp thứ tự nối bảng nhỏ trước (Left-deep join trees).
2. **Tối ưu dựa trên chi phí (Cost-based Optimization):** dùng **System Catalog / Histogram** ước lượng độ chọn lọc (*Selectivity*) và số dòng kết quả để chọn đường quét (Seq Scan vs Index Scan) và thuật toán Join có tổng I/O + CPU thấp nhất bằng Quy hoạch động.

---

## Câu hỏi tự kiểm tra nhanh

1. Nếu bảng có chỉ mục kết hợp `(Khoa, NamSinh, GPA)`, truy vấn `WHERE NamSinh = 2005` có dùng được chỉ mục B+ Tree này để tìm nhanh không? Tại sao?
2. Cho bảng $R$ gồm $M = 1000$ trang, bảng $S$ gồm $N = 500$ trang và RAM có $B = 52$ trang đệm. Tính số trang I/O nếu dùng **Block Nested-Loop Join** (chọn bảng nhỏ làm bảng ngoài!) so với **Grace Hash Join**.
3. Nêu **2 lý do** khiến **B+ Tree** vượt trội hơn B-Tree trong các hệ quản trị CSDL.
