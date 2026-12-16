---
tags:
  - database
  - csdl
  - practice
  - exercises
  - sql
---

# Bài tập tiêu biểu — Cơ sở dữ liệu (`INT2211`)

> [!abstract] Hướng dẫn luyện tập
> Bộ gồm **12 bài tập tự luận tiêu biểu** bao phủ trọn vẹn 8 chương của [[MOC - Cơ sở dữ liệu]]: từ thiết kế ER/EER, Đại số quan hệ, SQL nâng cao, Chuẩn hóa FD/BCNF, B+ Tree & Join I/O, tới Giao dịch, ARIES và Kiến trúc phân tán.
> - Hãy tự giải ra nháp trước, rồi bấm mở hộp **`> Đáp án & Hướng dẫn giải chi tiết`** dưới mỗi bài để đối chiếu!

Quay lại: [[MOC - Cơ sở dữ liệu]] | Tra cứu nhanh: [[Sổ tay ôn thi - Cơ sở dữ liệu]]

---

### Bài 1 (Chương 2 — Ánh xạ mô hình ER/EER sang Lược đồ Quan hệ)
Một hệ thống quản lý bệnh viện có đặc tả ER sau:
- `Khoa(MaKhoa, TenKhoa)` là thực thể mạnh.
- `BacSi(MaBS, HoTen, ChungChi*)` có thuộc tính đa trị `ChungChi` và liên kết `Thuoc` (`N:1`, tham gia toàn phần) với `Khoa`.
- `BenhNhan(MaBN, HoTen, NgaySinh)` liên kết `KhamBenh(NgayKham, ChanDoan)` dạng **`M:N`** với `BacSi`.
- Thực thể yếu `NguoiThan(TenNT, QuanHe)` phụ thuộc hoàn toàn vào `BenhNhan` qua mối kết hợp xác định.

Hãy chuyển đặc tả trên thành **Lược đồ Quan hệ** chuẩn (chỉ rõ `PK` bằng gạch chân / chữ đậm và các `FK`).

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 1
> Áp dụng đúng quy tắc 7 bước trong [[Chương 2 - Mô hình Thực thể - Kết hợp (ER và EER)]]:
> 1. `Khoa` (**`MaKhoa`**, `TenKhoa`)
> 2. `BacSi` (**`MaBS`**, `HoTen`, `MaKhoa` [FK $\to$ `Khoa.MaKhoa`, `NOT NULL` do tham gia toàn phần]) *(gom quan hệ 1:N về phía nhiều)*
> 3. `BacSi_ChungChi` (**`MaBS, ChungChi`**) *(tách thuộc tính đa trị thành bảng riêng; `MaBS` là FK $\to$ `BacSi.MaBS`)*
> 4. `BenhNhan` (**`MaBN`**, `HoTen`, `NgaySinh`)
> 5. `KhamBenh` (**`MaBS, MaBN, NgayKham`**, `ChanDoan`) *(tách quan hệ M:N; thêm `NgayKham` vào PK nếu 1 bác sĩ có thể khám 1 bệnh nhân nhiều ngày khác nhau)*
> 6. `NguoiThan` (**`MaBN, TenNT`**, `QuanHe`) *(thực thể yếu lấy `MaBN` làm FK hợp cùng khóa bộ phận `TenNT` thành PK)*

---

### Bài 2 (Chương 3 — Đại số Quan hệ & Phép chia $\div$)
Cho CSDL quản lý dự án gồm 3 bảng:
- `NhanVien(MaNV, HoTen, Luong, MaPB)`
- `DuAn(MaDA, TenDA, KinhPhi)`
- `ThamGia(MaNV, MaDA, SoGio)`

Hãy viết biểu thức **Đại số Quan hệ** cho 3 truy vấn sau:
1. Tìm `HoTen` các nhân viên thuộc phòng `'IT'` có lương $> 20$.
2. Tìm `MaNV` của các nhân viên **không tham gia** bất kỳ dự án nào.
3. Tìm `MaNV` của các nhân viên tham gia **tất cả** các dự án có `KinhPhi > 500`.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 2
> 1. $\pi_{\text{HoTen}}\Big(\sigma_{\text{MaPB}=\text{'IT'} \land \text{Luong}>20}(\text{NhanVien})\Big)$
> 2. $\pi_{\text{MaNV}}(\text{NhanVien}) - \pi_{\text{MaNV}}(\text{ThamGia})$
> 3. Đặt tập dự án lớn $S = \pi_{\text{MaDA}}\big(\sigma_{\text{KinhPhi}>500}(\text{DuAn})\big)$ và $R = \pi_{\text{MaNV}, \text{MaDA}}(\text{ThamGia})$. Khi đó kết quả là **Phép chia**:
>    $$R \div S = \pi_{\text{MaNV}}(R) - \pi_{\text{MaNV}}\Big(\big(\pi_{\text{MaNV}}(R) \times S\big) - R\Big)$$

---

### Bài 3 (Chương 4 — SQL Truy vấn Tổng hợp, Phép chia & Window Function)
Dùng lại lược đồ 3 bảng ở Bài 2 (`NhanVien`, `DuAn`, `ThamGia`). Hãy viết câu truy vấn **SQL** chuẩn cho từng yêu cầu:
1. Liệt kê `MaDA, TenDA` cùng tổng số giờ làm việc của các dự án có **từ $3$ nhân viên trở lên** tham gia, sắp xếp giảm dần theo tổng số giờ.
2. Tìm `MaNV, HoTen` của nhân viên tham gia **tất cả** các dự án có `KinhPhi > 500` (dùng `NOT EXISTS`).
3. Với **từng phòng ban (`MaPB`)**, tìm các nhân viên có mức `Luong` đứng trong **top 2 mức lương cao nhất** của phòng ban đó (dùng Window Function).

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 3
> 1. **Gom nhóm + `HAVING`:**
>    ```sql
>    SELECT d.MaDA, d.TenDA, SUM(t.SoGio) AS TongGio
>    FROM DuAn d
>    JOIN ThamGia t ON d.MaDA = t.MaDA
>    GROUP BY d.MaDA, d.TenDA
>    HAVING COUNT(DISTINCT t.MaNV) >= 3
>    ORDER BY TongGio DESC;
>    ```
> 2. **Phép chia bằng 2 lần `NOT EXISTS`:**
>    ```sql
>    SELECT nv.MaNV, nv.HoTen
>    FROM NhanVien nv
>    WHERE NOT EXISTS (
>        SELECT 1 FROM DuAn d
>        WHERE d.KinhPhi > 500
>          AND NOT EXISTS (
>              SELECT 1 FROM ThamGia t
>              WHERE t.MaNV = nv.MaNV AND t.MaDA = d.MaDA
>          )
>    );
>    ```
> 3. **Window Function (`DENSE_RANK` để giữ trọn top 2 mức lương kể cả đồng hạng):**
>    ```sql
>    WITH XepHang AS (
>        SELECT MaNV, HoTen, MaPB, Luong,
>               DENSE_RANK() OVER (PARTITION BY MaPB ORDER BY Luong DESC) AS rnk
>        FROM NhanVien
>    )
>    SELECT MaPB, MaNV, HoTen, Luong
>    FROM XepHang
>    WHERE rnk <= 2;
>    ```

---

### Bài 4 (Chương 5 — Bao đóng, Tìm tất cả Khóa dự tuyển & Phủ tối thiểu $F_c$)
Cho lược đồ quan hệ $R(A, B, C, D, E, G)$ và tập phụ thuộc hàm:
$$F = \{ AB \to C, \quad C \to A, \quad BC \to D, \quad ACD \to B, \quad D \to EG, \quad BE \to C, \quad CG \to BD, \quad CE \to AG \}$$

1. Tính bao đóng $(BC)^+$ theo $F$.
2. Tìm **tất cả các Khóa dự tuyển (Candidate Keys)** của $R$ theo phương pháp L–R–LR–N.
3. Cho biết tập đơn giản hơn $G = \{A \to BC, \; B \to C, \; A \to B, \; AB \to C\}$. Hãy thực hiện đủ **3 bước tìm Phủ tối thiểu $G_c$** của $G$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 4
> 1. Tính $(BC)^+$:
>    - Khởi tạo $\{B, C\}$.
>    - Dùng $C \to A \implies \{A, B, C\}$.
>    - Dùng $BC \to D \implies \{A, B, C, D\}$.
>    - Dùng $D \to EG \implies \{A, B, C, D, E, G\} = R$.
>    Vậy **$(BC)^+ = ABCDEG = R$** (nên $BC$ là một siêu khóa).
> 2. Phân loại 4 nhóm trên $R = \{A, B, C, D, E, G\}$:
>    - $L$ (chỉ ở vế trái): $\emptyset$; $R$ (chỉ ở vế phải): $\emptyset$; $N$ (không xuất hiện): $\emptyset$; tất cả $A, B, C, D, E, G \in LR$!
>    - Thử khóa 1 thuộc tính: $A^+ = A$, $B^+ = B$, $C^+ = AC$, $D^+ = DEG$, $E^+ = E$, $G^+ = G$ $\implies$ **không có khóa 1 thuộc tính**.
>    - Thử các cặp 2 thuộc tính:
>      - $(BC)^+ = R \implies$ **$BC$ là khóa**!
>      - $(BD)^+ = BDEG \neq R$.
>      - $(BE)^+ = BECADG = R \implies$ **$BE$ là khóa**! (vì $BE \to C \implies BC \to R$).
>      - $(AB)^+ = ABCDEG = R \implies$ **$AB$ là khóa**! (vì $AB \to C \implies BC \to R$).
>      - $(CD)^+ = CDABEG = R \implies$ **$CD$ là khóa**! (vì $ACD$ cần $A$, mà $C \to A \implies CD \to A \implies ACD \to B \implies BC \to R$).
>      - $(CE)^+ = CEAGBD = R \implies$ **$CE$ là khóa**! (vì $CE \to A \implies C E G \dots$ và $CG \to BD \implies BC \to R$).
>      - $(CG)^+ = CGBDAE = R \implies$ **$CG$ là khóa**! (vì $CG \to BD \implies BC \to R$).
>      - Kiểm tra các cặp còn lại ($AC, AD, AE, AG, BG, DE, DG, EG$) đều không tạo được $R$ (hoặc thử các bộ 3 không chứa 6 khóa trên như $ADG^+$: $ADG \to B$ cần $C$? Không sinh $C$, $ADE^+=ADEG$, $AEG^+=AEG$, $BDG^+=BDEG$ thiếu $C$).
>      - Vậy có **6 khóa dự tuyển:** **$AB, BC, BE, CD, CE, CG$**.
> 3. Tìm phủ tối thiểu $G_c$ cho $G = \{A \to BC, \; B \to C, \; A \to B, \; AB \to C\}$:
>    - **Bước 1 (Tách vế phải):** $\{A \to B, \; A \to C, \; B \to C, \; A \to B, \; AB \to C\} \to$ gộp trùng còn $\{A \to B, \; A \to C, \; B \to C, \; AB \to C\}$.
>    - **Bước 2 (Loại thuộc tính dư ở vế trái):** Xét $AB \to C$: kiểm tra $A^+_G = ABC \ni C \implies$ $B$ thừa $\to$ thay $AB \to C$ thành $A \to C$ (trùng với $A \to C$ có sẵn nên còn $\{A \to B, \; A \to C, \; B \to C\}$).
>    - **Bước 3 (Loại FD dư):** Thử bỏ $A \to C$: trong $\{A \to B, \; B \to C\}$, $A^+ = ABC \ni C \implies A \to C$ dư thừa $\to$ xóa! Hai luật còn lại $A \to B$ và $B \to C$ không thể bỏ luật nào nữa.
>    - **Kết quả:** $G_c = \{A \to B, \; B \to C\}$.

---

### Bài 5 (Chương 5 — Phân rã 3NF & BCNF: Lossless vs Bảo toàn FD)
Cho lược đồ $R(A, B, C, D)$ và $F = \{A \to B, \; B \to C, \; C \to D, \; D \to A\}$? Không — hãy xét bài kinh điển đánh đổi 3NF vs BCNF:
Cho $R(S, M, G)$ *(SinhVien, MonHoc, GiangVien)* với tập FD:
$$F = \{ SM \to G, \quad G \to M \}$$

1. Tìm **tất cả các Khóa dự tuyển** của $R$.
2. Lược đồ $R$ hiện đang ở dạng chuẩn cao nhất nào (**2NF**, **3NF**, hay **BCNF**)? Giải thích kỹ.
3. Hãy phân rã $R$ về **BCNF**. Phân rã đó có **Lossless-Join** không? Có **Bảo toàn phụ thuộc hàm** không?

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 5
> 1. Phân loại: $S \in L$ (chỉ ở vế trái), $G, M \in LR$. Tập nhân $K_0 = \{S\}$, $S^+ = \{S\} \neq SMG$.
>    - Ghép thêm từ $LR$: $(SM)^+ = SMG \implies$ **$SM$ là khóa dự tuyển**; $(SG)^+ = SGM \implies$ **$SG$ cũng là khóa dự tuyển**!
>    - Vậy tất cả thuộc tính $S, M, G$ đều là **thuộc tính khóa (Prime attributes)**.
> 2. Vì $F$ không có FD bộ phận vi phạm ($S^+ = S$, không ai tách được $SM$ hay $SG$) và mọi thuộc tính vế phải của mọi FD không tầm thường đều là **Prime** ($G$ và $M$ đều nằm trong khóa dự tuyển), nên $R$ đã đạt **3NF**.
>    Tuy nhiên $G \to M$ vi phạm **BCNF** vì $G$ không phải siêu khóa ($G^+ = GM \neq SMG$). Vậy dạng chuẩn cao nhất là **3NF**.
> 3. Tách về BCNF theo FD vi phạm $G \to M$:
>    - $R_1 = (G, M)$ (khóa $G$, đạt BCNF)
>    - $R_2 = (S, G)$ (không còn FD không tầm thường nào chứa trọn trong $SG$, khóa $SG$, đạt BCNF)
>    - **Kiểm tra Lossless-Join:** $R_1 \cap R_2 = \{G\}$ và $(G \to GM) \in F^+ \implies$ **Có Lossless-Join**.
>    - **Kiểm tra Bảo toàn FD:** Chiếu lên $R_1$ chỉ có $G \to M$; chiếu lên $R_2$ không có FD nào $\implies (F_1 \cup F_2)^+ = \{G \to M\}^+ \not\ni (SM \to G)$ $\implies$ **KHÔNG bảo toàn phụ thuộc $SM \to G$**!

---

### Bài 6 (Chương 6 — Tính toán cây B+ Tree & Chỉ mục)
Một hệ quản trị CSDL dùng kích thước trang đĩa $P = 4096\text{ bytes}$. Mỗi giá trị khóa tìm kiếm (`Key`) chiếm $12\text{ bytes}$, mỗi con trỏ khối/nút (`Block Pointer`) chiếm $8\text{ bytes}$, và mỗi con trỏ bản ghi (`RID`) chiếm $10\text{ bytes}$.

1. Tính số con trỏ tối đa **$p$ (bậc / fanout)** của một **Nút trong (Internal Node)** trong cây B+ Tree (sao cho $p \cdot 8 + (p-1)\cdot 12 \le 4096$).
2. Tính số mục `(Key, RID)` tối đa của một **Nút lá (Leaf Node)** (chừa sẵn $8\text{ bytes}$ cho con trỏ nối sang lá kế tiếp).
3. Nếu bảng có $1{,}000{,}000$ bản ghi và trung bình mỗi nút đầy khoảng $70\%$, cây B+ Tree cao khoảng bao nhiêu tầng (tính số lượng đĩa I/O để tìm $1$ khóa cụ thể)?

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 6
> 1. **Nút trong:**
>    $$8p + 12(p - 1) \le 4096 \iff 20p \le 4108 \implies p = \lfloor 205.4 \rfloor = 205 \text{ con trỏ (tối đa } 204 \text{ khóa)}$$
> 2. **Nút lá:** mỗi mục tốn $12 + 10 = 22\text{ bytes}$, trừ $8\text{ bytes}$ con trỏ lá kế:
>    $$n_{\text{leaf}} = \left\lfloor \frac{4096 - 8}{22} \right\rfloor = \lfloor 185.8 \rfloor = 185 \text{ mục/lá}$$
> 3. Với độ lấp đầy $70\%$: mỗi lá chứa $\approx 185 \times 0.7 \approx 130$ bản ghi, mỗi nút trong trỏ tới $\approx 205 \times 0.7 \approx 143$ con:
>    - Số trang lá cần: $\lceil 1{,}000{,}000 / 130 \rceil \approx 7{,}693$ trang lá.
>    - Tầng cha ngay trên lá (tầng 2 từ đáy): $\lceil 7{,}693 / 143 \rceil \approx 54$ nút.
>    - Tầng gốc: $1$ nút (vì $54 \le 204$).
>    - Vậy cây B+ Tree chỉ có **3 tầng** (Gốc $\to$ Tầng trong $\to$ Tầng lá)! Tra 1 khóa mất đúng **$3$ trang I/O** (+ $1$ I/O đọc bản ghi dữ liệu nếu Unclustered).

---

### Bài 7 (Chương 6 — Tính chi phí I/O các thuật toán Join)
Cho hai quan hệ $R$ gồm **$M = 1000$ trang** và $S$ gồm **$N = 500$ trang**, bộ nhớ đệm có **$B = 52$ khung trang (buffer pages)**. Tính tổng số trang I/O cho các phương án nối $R \bowtie S$ sau:

1. **Block Nested-Loop Join (BNLJ)** khi chọn **bảng nhỏ $S$ làm bảng ngoài**.
2. **Block Nested-Loop Join (BNLJ)** nếu lỡ chọn nhầm $R$ làm bảng ngoài.
3. **Grace Hash Join** (giả sử phân vùng đều không bị tràn bộ nhớ ở Pha 2).

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 7
> Số trang mỗi khối đọc vào cho bảng ngoài là $B - 2 = 52 - 2 = 50$ trang:
> 1. **BNLJ ($S$ ngoài, $R$ trong):**
>    $$\text{Cost} = N + \left\lceil \frac{N}{B - 2} \right\rceil \cdot M = 500 + \left\lceil \frac{500}{50} \right\rceil \times 1000 = 500 + 10 \times 1000 = 10{,}500\text{ I/O}$$
> 2. **BNLJ ($R$ ngoài, $S$ trong):**
>    $$\text{Cost} = M + \left\lceil \frac{M}{B - 2} \right\rceil \cdot N = 1000 + \left\lceil \frac{1000}{50} \right\rceil \times 500 = 1000 + 20 \times 500 = 11{,}000\text{ I/O}$$
>    *(Chọn bảng nhỏ hơn làm bảng ngoài luôn tiết kiệm I/O hơn!)*
> 3. **Grace Hash Join:**
>    - Pha 1: đọc $M + N = 1500$ trang, ghi ra $M + N = 1500$ trang phân vùng.
>    - Pha 2: đọc lại $M + N = 1500$ trang phân vùng để Build & Probe.
>    $$\text{Cost} = 3(M + N) = 3(1000 + 500) = 4{,}500\text{ I/O}$$

---

### Bài 8 (Chương 7 — Đồ thị Ưu tiên & Khả tuần tự Xung đột)
Xét hai lịch trình đồng thời của 3 giao dịch $T_1, T_2, T_3$:
- $S_1: \; R_1(X), \; R_2(Z), \; R_1(Z), \; R_3(X), \; R_3(Y), \; W_1(X), \; W_3(Y), \; R_2(Y), \; W_2(Z), \; W_2(Y)$
- $S_2: \; R_1(X), \; W_2(X), \; W_1(X)$

Hãy vẽ **Đồ thị ưu tiên (Precedence Graph)** cho $S_1$ và $S_2$; kết luận mỗi lịch trình có **Conflict Serializable** không, và tìm **một thứ tự tuần tự tương đương** nếu có.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 8
> 1. **Với $S_1$:** Liệt kê tất cả cặp thao tác xung đột (`RW`, `WR`, `WW` giữa $T_i \neq T_j$ trên cùng biến):
>    - Trên $X$: $R_1(X) \prec W_1(X)$ (cùng $T_1$, bỏ qua); $R_3(X) \prec W_1(X) \implies$ cạnh **$T_3 \to T_1$** *(chú ý $R_1(X)$ và $R_3(X)$ KHÔNG xung đột!)*.
>    - Trên $Z$: $R_2(Z) \prec W_2(Z)$ (cùng $T_2$); $R_1(Z) \prec W_2(Z) \implies$ cạnh **$T_1 \to T_2$**.
>    - Trên $Y$: $R_3(Y) \prec W_2(Y) \implies$ $T_3 \to T_2$; $W_3(Y) \prec R_2(Y)$ và $W_3(Y) \prec W_2(Y) \implies$ **$T_3 \to T_2$**.
>    - Tập cạnh của $S_1$: $\{T_3 \to T_1, \; T_1 \to T_2, \; T_3 \to T_2\}$ $\implies$ **Không có chu trình (DAG)!**
>    - Kết luận: **$S_1$ khả tuần tự xung đột**, tương đương lịch trình tuần tự **$T_3 \to T_1 \to T_2$**.
> 2. **Với $S_2$:**
>    - Trên $X$: $R_1(X) \prec W_2(X) \implies$ cạnh $T_1 \to T_2$; và $W_2(X) \prec W_1(X) \implies$ cạnh $T_2 \to T_1$.
>    - Xuất hiện chu trình $T_1 \to T_2 \to T_1 \implies$ **$S_2$ KHÔNG khả tuần tự xung đột**.

---

### Bài 9 (Chương 7 — Bất thường Đồng thời, Mức cô lập SQL & Deadlock)
1. Xác định tên **bất thường đồng thời** trong mỗi kịch bản sau và nêu **mức cô lập SQL tối thiểu** để ngăn chặn nó:
   - *(a)* $T_1$ đọc số lượng tồn kho của sản phẩm A là `10`; sau đó $T_2$ cập nhật tồn kho sản phẩm A thành `0` và `COMMIT`; $T_1$ đọc lại sản phẩm A vẫn trong cùng giao dịch thấy ra `0`.
   - *(b)* $T_1$ đếm tất cả đơn hàng có `TrangThai = 'ChoDuyet'` được `5` đơn; $T_2$ `INSERT` thêm $1$ đơn hàng mới có `TrangThai = 'ChoDuyet'` và `COMMIT`; $T_1$ chạy lại câu `SELECT COUNT(*)` thì thấy `6` đơn.
2. Trong xử lý Deadlock với $T_1$ bắt đầu lúc `t = 10` (già hơn) và $T_2$ bắt đầu lúc `t = 25` (trẻ hơn): điều gì xảy ra theo **Wait–Die** và **Wound–Wait** nếu $T_1$ xin khóa đang bị $T_2$ giữ, và ngược lại nếu $T_2$ xin khóa đang bị $T_1$ giữ?

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 9
> 1. - *(a)* **Non-repeatable Read** (đọc lại 1 dòng cũ đã bị sửa bởi giao dịch commit khác) $\implies$ cần tối thiểu **`REPEATABLE READ`**.
>    - *(b)* **Phantom Read** (tập dòng thỏa điều kiện `WHERE` bị thay đổi do `INSERT`/`DELETE` từ giao dịch commit khác) $\implies$ chuẩn SQL yêu cầu **`SERIALIZABLE`** *(lưu ý MySQL InnoDB dùng Gap Lock nên chặn được từ `REPEATABLE READ`)*.
> 2. - Nếu **$T_1$ (già) xin khóa của $T_2$ (trẻ)**:
>      - *Wait–Die:* $T_1$ già hơn nên **$T_1$ chờ (Wait)** $T_2$.
>      - *Wound–Wait:* $T_1$ già hơn nên **ép $T_2$ hủy/rollback (Wound)** và $T_1$ lấy khóa ngay.
>    - Nếu **$T_2$ (trẻ) xin khóa của $T_1$ (già)**:
>      - *Wait–Die:* $T_2$ trẻ hơn nên **$T_2$ tự hủy (Die)**.
>      - *Wound–Wait:* $T_2$ trẻ hơn nên **$T_2$ phải chờ (Wait)** $T_1$.

---

### Bài 10 (Chương 7 — Phục hồi sự cố ARIES & WAL)
Hệ thống dùng WAL theo thuật toán **ARIES** bị mất điện đột ngột tại thời điểm sau dòng Log LSN `50`:
- `LSN 10`: `BEGIN T1`
- `LSN 20`: `UPDATE T1, Page P1` (`prevLSN = 10`)
- `LSN 30`: `BEGIN T2`
- `LSN 40`: `UPDATE T2, Page P2` (`prevLSN = 30`)
- `LSN 50`: `COMMIT T1` (`END T1` chưa ghi, `Page P1` có `pageLSN = 20` chưa xuống đĩa)
*(CRASH!)*

Hãy mô tả việc cần làm ở cả **3 pha của ARIES** (*Analysis $\to$ Redo $\to$ Undo*) sau khi khởi động lại!

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 10
> 1. **Pha Analysis:** quét log xác định trạng thái tại lúc sập:
>    - `T1` đã có bản ghi `COMMIT` (`LSN 50`) $\implies$ **Winner Transaction** (không Undo).
>    - `T2` chưa có `COMMIT` $\implies$ **Loser Transaction** (cần Undo).
>    - *Dirty Page Table* ghi nhận `P1` (`recLSN = 20`) và `P2` (`recLSN = 40`).
> 2. **Pha Redo (Repeating History):** quét xuôi từ $\min(\text{recLSN}) = 20$:
>    - Tại `LSN 20`: kiểm tra `P1` trên đĩa thấy `pageLSN < 20` $\implies$ **Redo cập nhật `P1`** (đảm bảo Durability cho `T1` dù chưa kịp đẩy trang xuống đĩa trước khi sập!).
>    - Tại `LSN 40`: kiểm tra nếu `P2` trên đĩa có `pageLSN < 40` cũng Redo lại (nếu đã xuống đĩa rồi với `pageLSN >= 40` thì bỏ qua).
> 3. **Pha Undo:** quét ngược log để hoàn tác các thao tác của **Loser `T2`**:
>    - Hoàn tác `LSN 40` trên `Page P2`, đồng thời ghi một bản ghi **CLR** (`UndoNextLSN = 30`) xuống log rồi đánh dấu `T2` kết thúc (`ABORT/END`).

---

### Bài 11 (Chương 6 — Tối ưu hóa Đại số Truy vấn)
Cho biểu thức đại số quan hệ chưa tối ưu nối `NhanVien(MaNV, HoTen, MaPB)` với `PhongBan(MaPB, TenPB, DiaDiem)`:
$$\pi_{\text{HoTen, TenPB}}\Big(\sigma_{\text{DiaDiem}=\text{'HaNoi'} \land \text{MaPB}>5}\big(\text{NhanVien} \times \text{PhongBan}\big)\Big)$$
Hãy biến đổi biểu thức trên theo **các quy tắc tối ưu đại số** (gộp Join, đẩy $\sigma$ và $\pi$ xuống sớm) để giảm thiểu kích thước bảng trung gian. *(Chú ý: cột `NhanVien.MaPB` tham gia Join)*

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 11
> 1. **Đổi tích Đề-các + điều kiện nối thành Join** và tách điều kiện chọn hội:
>    $$\pi_{\text{HoTen, TenPB}}\Big(\sigma_{\text{DiaDiem}=\text{'HaNoi'} \land \text{MaPB}>5}\big(\text{NhanVien} \bowtie_{\text{NhanVien.MaPB}=\text{PhongBan.MaPB}} \text{PhongBan}\big)\Big)$$
> 2. **Đẩy $\sigma$ xuống trước Join:** `DiaDiem = 'HaNoi'` chỉ thuộc `PhongBan`; `MaPB > 5` có thể đẩy vào **cả hai bảng** (`NhanVien` và `PhongBan`) vì cùng bằng nhau qua khóa nối!
> 3. **Đẩy $\pi$ xuống sớm** (chỉ giữ lại cột xuất ra + cột khóa nối `MaPB`):
>    $$\pi_{\text{HoTen, TenPB}}\Big( \pi_{\text{HoTen, MaPB}}\big(\sigma_{\text{MaPB}>5}(\text{NhanVien})\big) \;\bowtie\; \pi_{\text{MaPB, TenPB}}\big(\sigma_{\text{DiaDiem}=\text{'HaNoi'} \land \text{MaPB}>5}(\text{PhongBan})\big) \Big)$$

---

### Bài 12 (Chương 8 — Thiết kế Kho dữ liệu OLAP, NoSQL & CAP Theorem)
1. Một chuỗi bán lẻ muốn phân tích *"Tổng doanh thu theo từng Tháng, từng Tỉnh thành và từng Ngành hàng"* trên $500$ triệu hóa đơn lịch sử. Bạn nên chọn kiến trúc **OLTP (3NF)** hay **OLAP (Star Schema)**? Liệt kê tên `Fact Table` và các `Dimension Tables` đề xuất.
2. Cho 3 bài toán thực tế, hãy chọn mô hình **RDBMS (SQL)** hay dòng **NoSQL** phù hợp nhất và giải thích theo **CAP**:
   - *(a)* Hệ thống chuyển khoản ngân hàng cốt lõi cần tuyệt đối chính xác số dư.
   - *(b)* Bộ nhớ đệm phiên đăng nhập (Session) và bảng xếp hạng điểm trực tuyến cần phản hồi $< 1\text{ ms}$.
   - *(c)* Mạng xã hội cần tìm *"Bạn của bạn của bạn đang sống tại Hà Nội"* qua nhiều tầng quan hệ.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 12
> 1. Chọn kiến trúc **OLAP — Star Schema** (lưu trữ dạng cột) để tránh hàng trăm triệu phép `JOIN` đắt đỏ.
>    - **Fact Table:** `Fact_Sales(DateKey, StoreKey, ProductKey, SoLuong, DoanhThu)`
>    - **Dimension Tables:** `Dim_Date(DateKey, Ngay, Thang, Quy, Nam)`, `Dim_Store(StoreKey, TenCuaHang, Quan, TinhThanh)`, `Dim_Product(ProductKey, TenSP, NganhHang, ThuongHieu)`.
> 2. - *(a)* **RDBMS (PostgreSQL / Oracle — ACID chặt chẽ, hướng CP trong CAP):** giao dịch tài chính đòi hỏi nhất quán tuyến tính và ACID hoàn chỉnh, không chấp nhận dữ liệu cũ hay mất giao dịch.
>    - *(b)* **NoSQL Key–Value (Redis):** lưu trực tiếp trong RAM, truy cập $O(1)$ theo Key với độ trễ cực thấp (thường ưu tiên hiệu năng/Latency trong PACELC).
>    - *(c)* **NoSQL Graph DB (Neo4j):** duyệt quan hệ nhiều bước (*multi-hop traversal*) qua các con trỏ cạnh trực tiếp nhanh hơn rất nhiều so với việc `SELF JOIN` bảng trung gian nhiều lần trong SQL.
