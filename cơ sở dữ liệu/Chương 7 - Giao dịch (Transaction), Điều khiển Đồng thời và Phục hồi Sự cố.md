---
tags:
  - database
  - csdl
  - transactions
  - acid
  - concurrency-control
  - aries
---

# Chương 7 — Giao dịch (Transaction), Điều khiển Đồng thời & Phục hồi Sự cố

> [!abstract] Mục tiêu chương 7
> - Nắm chắc **4 tính chất ACID** và vòng đời của một Giao dịch (*Active, Partially Committed, Committed, Failed, Aborted*).
> - Kiểm tra **Khả tuần tự xung đột (Conflict Serializability)** bằng **Đồ thị ưu tiên (Precedence Graph)** — dạng bài thi rất hay gặp!
> - Phân biệt **4 bất thường đọc đồng thời** (*Dirty Read, Non-repeatable Read, Phantom Read, Lost Update*) và **4 mức cô lập chuẩn SQL**.
> - Hiểu cơ chế điều khiển đồng thời (**2PL, Strict 2PL, Deadlock Wait-Die/Wound-Wait, Timestamp, OCC, MVCC**).
> - Thành thạo **Write-Ahead Logging (WAL)**, chính sách **STEAL / NO-FORCE**, và **3 pha của Thuật toán phục hồi ARIES** (*Analysis $\to$ Redo $\to$ Undo*).

← Trước đó: [[Chương 6 - Lưu trữ Vật lý, Chỉ mục (B+ Tree, Hashing) và Tối ưu hóa Truy vấn]] | Tiếp theo → [[Chương 8 - Bảo mật CSDL, NoSQL, Kho dữ liệu và CSDL Phân tán]]

---

## 1. Giao dịch (Transaction) & Tính chất ACID

```mermaid
stateDiagram-v2
    [*] --> Active: BEGIN
    Active --> PartiallyCommitted: Đọc/Ghi xong câu lệnh cuối
    Active --> Failed: Lỗi / Hủy ngang
    PartiallyCommitted --> Committed: Ghi log WAL & flush đĩa thành công
    PartiallyCommitted --> Failed: Lỗi hệ thống / Vi phạm ràng buộc
    Failed --> Aborted: ROLLBACK (Hoàn tác bằng Undo log)
    Committed --> [*]
    Aborted --> [*]
```

Giao dịch ($T$) là một đơn vị công việc logic gồm nhiều thao tác `Read (R)` / `Write (W)` phải thực hiện **trọn vẹn hoặc không thực hiện gì cả** (vd: chuyển khoản ngân hàng = trừ A + cộng B).

| Tính chất | Ý nghĩa | Thành phần DBMS đảm bảo |
|---|---|---|
| **A — Atomicity** *(Nguyên tử)* | Hoặc toàn bộ giao dịch `COMMIT` thành công, hoặc `ABORT/ROLLBACK` như chưa từng xảy ra ("All or Nothing") | **Recovery Manager** (Log UNDO) |
| **C — Consistency** *(Nhất quán)* | Chuyển CSDL từ trạng thái hợp lệ (thỏa mọi ràng buộc toàn vẹn) sang trạng thái hợp lệ mới | Người lập trình giao dịch + Ràng buộc DBMS |
| **I — Isolation** *(Cô lập)* | Nhiều giao dịch chạy song song không được làm nhiễu loạn kết quả của nhau (kết quả tương đương chạy tuần tự) | **Concurrency Control Manager** (Locks / MVCC) |
| **D — Durability** *(Bền vững)* | Một khi đã báo `COMMIT` thành công, dữ liệu không bao giờ bị mất kể cả mất điện ngay lập tức | **Recovery Manager** (WAL + Log REDO) |

---

## 2. Lịch trình (Schedules) & Khả tuần tự (Serializability)

- **Lịch trình tuần tự (Serial Schedule):** chạy hết toàn bộ $T_1$ rồi mới tới $T_2$ $\to$ luôn đúng nhưng quá chậm.
- **Lịch trình đan xen (Interleaved/Concurrent):** tăng thông lượng CPU & I/O, nhưng phải chứng minh **tương đương** một lịch trình tuần tự nào đó (*Serializable*).

### 2.1. Khả tuần tự Xung đột (Conflict Serializability)
Hai thao tác thuộc **hai giao dịch khác nhau** trên **cùng một đơn vị dữ liệu $X$** là **Xung đột (Conflicting)** nếu **ít nhất một thao tác là `Write`**:
- `R_i(X)` và `W_j(X)` *(RW)*
- `W_i(X)` và `R_j(X)` *(WR)*
- `W_i(X)` và `W_j(X)` *(WW)*
- *(Chú ý: `R_i(X)` và `R_j(X)` **KHÔNG** xung đột nhau!)*

> [!important] Thuật toán Đồ thị Ưu tiên (Precedence / Serialization Graph)
> Để kiểm tra lịch trình $S$ có **Conflict Serializable** không:
> 1. Mỗi giao dịch $T_i$ là một **đỉnh**.
> 2. Vẽ cạnh có hướng **$T_i \to T_j$** nếu có một thao tác trong $T_i$ **xung đột** với một thao tác trong $T_j$ và thực hiện **trước** thao tác của $T_j$ trên cùng biến dữ liệu.
> 3. **Kết luận:** $S$ khả tuần tự xung đột $\iff$ Đồ thị ưu tiên **KHÔNG có chu trình (DAG)**. Thứ tự tuần tự tương đương tìm được bằng **Sắp xếp Topo (Topological Sort)**!

- **View Serializability:** yếu hơn (rộng hơn) Conflict Serializability một chút (cho phép *Blind Writes* trùng ghi đè cuối mà không đọc), nhưng kiểm tra tổng quát là **NP-complete** $\implies$ thực tế DBMS dùng chuẩn **Conflict Serializability**.
- **Lịch trình phục hồi được (Recoverable) & Không dây chuyền (Cascadeless):**
  - *Recoverable:* nếu $T_j$ đọc giá trị do $T_i$ viết, $T_i$ phải `COMMIT` **trước** $T_j$.
  - *Cascadeless (ACA):* $T_j$ **chỉ được đọc** dữ liệu sau khi giao dịch ghi nó đã `COMMIT` (tránh *Cascading Rollback* — 1 giao dịch hủy kéo theo hàng loạt giao dịch khác hủy theo!).
  - *Strict:* không giao dịch nào được đọc hoặc ghi lên dữ liệu do $T_i$ vừa sửa cho tới khi $T_i$ `COMMIT` hoặc `ABORT`.

---

## 3. Bất thường Đồng thời & 4 Mức Cô lập SQL (Isolation Levels)

### Bốn bất thường kinh điển
1. **Dirty Read (Đọc bẩn):** $T_2$ đọc dữ liệu vừa được $T_1$ sửa khi $T_1$ **chưa commit** (sau đó $T_1$ rollback $\to$ $T_2$ đọc dữ liệu ma!).
2. **Non-repeatable Read (Đọc không lặp lại):** trong cùng 1 giao dịch $T_1$, đọc dòng $X$ lần 1 được giá trị $10$; ở giữa $T_2$ **sửa và commit** thành $20$; $T_1$ đọc lại dòng $X$ thấy ra $20$!
3. **Phantom Read (Bóng ma):** $T_1$ đếm số sinh viên khoa CNTT thấy $50$ dòng; $T_2$ **thêm/xóa** dòng sinh viên CNTT mới và commit; $T_1$ chạy lại điều kiện `WHERE` đó thấy ra $51$ dòng!
4. **Lost Update (Mất cập nhật):** $T_1$ và $T_2$ cùng đọc số dư $100$, cùng cộng thêm rồi ghi đè lẫn nhau làm mất một lần cập nhật.

| Mức cô lập SQL (`SET TRANSACTION ISOLATION LEVEL`) | Dirty Read | Non-repeatable Read | Phantom Read | Cơ chế phổ biến |
|---|---|---|---|---|
| **1. `READ UNCOMMITTED`** | Có thể xảy ra | Có thể xảy ra | Có thể xảy ra | Không dùng khóa đọc |
| **2. `READ COMMITTED`** *(Mặc định PostgreSQL/Oracle)* | **Chặn được** | Có thể xảy ra | Có thể xảy ra | Short Read Locks hoặc Read-Snapshot per statement |
| **3. `REPEATABLE READ`** *(Mặc định MySQL InnoDB)* | **Chặn được** | **Chặn được** | Có thể xảy ra *(InnoDB MVCC + Gap Lock chặn được cả Phantom!)* | Long Read/Write Locks hoặc Snapshot Isolation |
| **4. `SERIALIZABLE`** | **Chặn được** | **Chặn được** | **Chặn được** | Strict 2PL + Predicate/Gap Locks hoặc SSI |

---

## 4. Các Giao thức Điều khiển Đồng thời

### 4.1. Giao thức Khóa Hai Pha (2PL — Two-Phase Locking)
- Hai loại khóa: **Shared Lock (`S`)** (nhiều giao dịch cùng đọc được) và **Exclusive Lock (`X`)** (chỉ 1 giao dịch giữ để ghi, xung đột với cả `S` và `X`).
- **2PL chuẩn:** mỗi giao dịch gồm 2 pha:
  1. **Growing Phase (Xin khóa):** chỉ được xin thêm khóa, **không được nhả** bất kỳ khóa nào.
  2. **Shrinking Phase (Nhả khóa):** bắt đầu nhả khóa, **tuyệt đối không được xin thêm** bất kỳ khóa nào.
  - *Định lý:* Mọi lịch trình tuân thủ 2PL đều **Conflict Serializable**! *(Nhưng 2PL chuẩn vẫn có thể bị Cascading Rollback nếu nhả khóa `X` sớm trước lúc commit)*.
- **Strict 2PL (Dùng trong thực tế):** giữ **tất cả các khóa `X`** (hoặc cả `S` & `X` trong Rigorous 2PL) **cho tới tận lúc `COMMIT` hoặc `ABORT`** $\implies$ vừa Serializable vừa Strict (tránh Cascading Rollback).

#### Xử lý Bế tắc (Deadlock: $T_1$ đợi $T_2$, $T_2$ đợi $T_1$)
1. **Phát hiện (Detection):** dựng **Wait-for Graph** (cạnh $T_i \to T_j$ nếu $T_i$ đang đợi khóa do $T_j$ giữ); nếu có chu trình $\to$ chọn một *nạn nhân* để rollback.
2. **Phòng tránh (Prevention — dùng Timestamp $TS(T)$ của giao dịch, số nhỏ = giao dịch già hơn):**
   - **Wait–Die (Non-preemptive):** giao dịch *già hơn* chờ được giao dịch trẻ; giao dịch *trẻ hơn* mà đụng khóa của già thì **tự hủy (die)** *(bản thân già không bao giờ bị ép chết)*.
   - **Wound–Wait (Preemptive):** giao dịch *già hơn* ép giao dịch trẻ **hủy (wound)** nhường khóa ngay; giao dịch *trẻ hơn* thì chịu khó chờ già.

### 4.2. Khóa Đa cấp độ (Multiple-Granularity Locking: `IS`, `IX`, `SIX`)
Trong thực tế, DBMS cho phép khóa ở nhiều cấp từ lớn đến nhỏ: **Database $\to$ Table $\to$ Page $\to$ Row**. Để tránh việc muốn khóa cả Bảng lại phải quét kiểm tra từng Dòng xem có ai đang giữ khóa không, ta dùng thêm **Khóa Ý định (Intention Locks)** đặt từ cấp cha xuống trước khi khóa cấp con:
- **`IS` (Intention-Shared):** báo hiệu giao dịch chuẩn bị xin khóa `S` ở một nút con bên dưới.
- **`IX` (Intention-Exclusive):** báo hiệu giao dịch chuẩn bị xin khóa `X` ở một nút con bên dưới.
- **`SIX` (Shared & Intention-Exclusive):** vừa đọc toàn bảng (`S`), vừa sửa một vài dòng bên dưới (`IX`).

| Xin \ Đang giữ | `IS` | `IX` | `S` | `SIX` | `X` |
|---|---|---|---|---|---|
| **`IS`** | Có | Có | Có | Có | Không |
| **`IX`** | Có | Có | Không | Không | Không |
| **`S`** | Có | Không | Có | Không | Không |
| **`SIX`** | Có | Không | Không | Không | Không |
| **`X`** | Không | Không | Không | Không | Không |

### 4.3. Giao thức Nhãn thời gian (Timestamp Ordering & Thomas Write Rule)
Không dùng khóa (không bao giờ xảy ra **Deadlock**!), mỗi giao dịch $T_i$ được gán một nhãn thời gian duy nhất $TS(T_i)$ lúc bắt đầu. Mỗi mục dữ liệu $X$ lưu hai mốc: **$RTS(X)$** (TS lớn nhất của giao dịch đã đọc $X$) và **$WTS(X)$** (TS lớn nhất đã ghi $X$):
- **Khi $T_i$ thực hiện `Read(X)`:**
  - Nếu $TS(T_i) < WTS(X)$ (có kẻ trẻ hơn đã ghi đè tương lai trước lúc $T_i$ đọc) $\implies$ **Hủy & khởi động lại $T_i$** với TS mới.
  - Ngược lại $\implies$ cho phép đọc và cập nhật $RTS(X) \leftarrow \max(RTS(X), TS(T_i))$.
- **Khi $T_i$ thực hiện `Write(X)`:**
  - Nếu $TS(T_i) < RTS(X)$ (kẻ trẻ hơn đã đọc mất giá trị cũ trước đó) $\implies$ **Hủy $T_i$**.
  - Nếu $TS(T_i) < WTS(X)$:
    - *Chuẩn:* Hủy $T_i$.
    - **Quy tắc Thomas Write (tối ưu):** vì đã có kẻ trẻ hơn ghi giá trị mới hơn đè lên rồi, thao tác ghi của $T_i$ chỉ là ghi muộn lỗi thời $\implies$ **bỏ qua phép ghi đó (vẫn cho $T_i$ chạy tiếp!)** *(cho lịch trình View Serializable)*.
  - Ngược lại $\implies$ cho ghi và cập nhật $WTS(X) \leftarrow TS(T_i)$.

### 4.4. Điều khiển Đồng thời Lạc quan (OCC — Optimistic Concurrency Control)
Phù hợp khi xung đột rất hiếm (chủ yếu đọc): giao dịch chạy tự do không xin khóa qua **3 pha**:
1. **Read Phase:** đọc dữ liệu và thực hiện mọi thay đổi vào **vùng nhớ nháp cục bộ**, không sửa CSDL chung.
2. **Validation Phase:** trước khi commit, kiểm tra xem tập đọc/ghi của mình có xung đột với giao dịch nào vừa commit trong lúc mình đang chạy không (nếu xung đột $\to$ abort).
3. **Write Phase:** chép các thay đổi từ nháp cục bộ xuống CSDL chính thức.

### 4.5. MVCC (Multi-Version Concurrency Control — PostgreSQL / MySQL InnoDB)
Thay vì để người đọc chặn người ghi và ngược lại:
- Mỗi thao tác `Write` tạo ra **một phiên bản mới** của bản ghi kèm nhãn thời gian / ID giao dịch, vẫn giữ bản cũ.
- Mỗi giao dịch `Read` nhìn thấy một **ảnh chụp nhất quán (Snapshot)** tính tại thời điểm bắt đầu giao dịch (hoặc câu lệnh) $\implies$ **Người đọc không bao giờ chặn người ghi, người ghi không bao giờ chặn người đọc!** *(Rất nhanh cho tải OLTP hỗn hợp đọc–ghi; lưu ý Snapshot Isolation thuần có thể dính lỗi **Write Skew**, cần **SSI** để lên `SERIALIZABLE`)*.

---

## 5. Phục hồi Sự cố (Crash Recovery) — WAL & ARIES

### 5.1. Chính sách Buffer & Write-Ahead Logging (WAL)
- **STEAL vs NO-STEAL:** cho phép ghi trang bị sửa chưa commit từ RAM xuống đĩa khi thiếu RAM (**STEAL** — cần Log **UNDO** nếu sập trước commit).
- **FORCE vs NO-FORCE:** không ép ghi hết trang xuống đĩa ngay lúc commit để đạt hiệu năng cao (**NO-FORCE** — cần Log **REDO** nếu sập ngay sau commit mà trang mới chưa kịp xuống đĩa).
- **Nguyên tắc WAL (Write-Ahead Logging):**
  1. Bản ghi Log sửa đổi **phải được đẩy xuống đĩa ổn định TRƯỚC KHI** trang dữ liệu bẩn tương ứng được ghi xuống đĩa.
  2. Toàn bộ Log (gồm cả bản ghi `COMMIT`) **phải được đẩy xuống đĩa TRƯỚC KHI** trả lời `COMMIT` thành công cho người dùng.

### 5.2. Thuật toán Phục hồi ARIES (Mohan et al.) — Chính sách `STEAL / NO-FORCE`
Mỗi bản ghi Log mang số thứ tự tăng dần **`LSN`** (*Log Sequence Number*); mỗi trang đĩa lưu `pageLSN` (LSN của thao tác mới nhất đã ghi vào trang đó). Khi khởi động lại sau sự cố, ARIES chạy **3 pha**:

```mermaid
flowchart LR
    A["1. Pha Analysis: Đọc xuôi từ Checkpoint -> Xác định Dirty Pages & Active Transactions"] --> R["2. Pha Redo: Lặp lại lịch sử từ min(recLSN) cho MỌI thao tác"]
    R --> U["3. Pha Undo: Đọc ngược từ cuối Log để hoàn tác Loser Transactions + ghi CLR"]
```

1. **Analysis (Phân tích):** quét xuôi từ bản ghi `Checkpoint` gần nhất tới cuối Log để dựng lại 2 bảng tại thời điểm sập:
   - **Transaction Table:** xác định các giao dịch vẫn còn dang dở chưa commit (*Loser Transactions*) cần Undo.
   - **Dirty Page Table (DPT):** danh sách các trang bẩn kèm `recLSN` (LSN đầu tiên làm trang đó bẩn).
2. **Redo (Làm lại — Repeating History):** quét xuôi từ `recLSN` nhỏ nhất trong DPT tới cuối Log; thực hiện lại **mọi cập nhật** (trừ khi trang đã có `pageLSN >= log.LSN` chứng tỏ đĩa đã mới hơn) để đưa CSDL về đúng trạng thái ngay trước lúc sập.
3. **Undo (Hoàn tác):** đi **ngược** từ cuối Log về đầu để hoàn tác mọi thao tác của các *Loser Transactions*; mỗi bước hoàn tác lại ghi thêm một bản ghi **CLR (Compensation Log Record)** có trường `UndoNextLSN` giúp không bao giờ phải Undo lặp lại nếu chẳng may *sập nguồn lần nữa ngay trong lúc đang phục hồi*!

---

## Câu hỏi tự kiểm tra nhanh

1. Cho lịch trình $S: R_1(X), \; W_2(X), \; W_1(X), \; R_2(Y), \; W_1(Y)$. Hãy vẽ **Đồ thị ưu tiên** và kết luận $S$ có **Conflict Serializable** hay không?
2. Giải thích điểm khác nhau giữa **Non-repeatable Read** và **Phantom Read**; mức cô lập SQL chuẩn nào ngăn được cả hai?
3. Tại sao trong chính sách **STEAL / NO-FORCE** của ARIES, pha **Redo** lại phải lặp lại cả các thao tác của những giao dịch chưa kịp commit (*Repeating History*) trước khi sang pha **Undo**?
