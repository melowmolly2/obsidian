---
tags:
  - database
  - csdl
  - relational-model
  - relational-algebra
  - relational-calculus
---

# Chương 3 — Mô hình Quan hệ, Đại số Quan hệ & Phép tính Quan hệ

> [!abstract] Mục tiêu chương 3
> - Nắm vững khái niệm toán học của **Mô hình Quan hệ** (*Domain, Tuple, Relation, NULL*), hệ thống **Khóa** và **4 ràng buộc toàn vẹn**.
> - Thành thạo **Đại số Quan hệ (Relational Algebra)** — đặc biệt là phép Join và **Phép chia ($\div$)** (dạng "tất cả...").
> - Hiểu **Ngữ nghĩa đa tập (Bag)** và **Logic 3 giá trị** với `NULL`.
> - Đọc và viết được biểu thức **Phép tính Quan hệ** (*TRC* và *DRC*) cùng điều kiện **An toàn (Safe Expression)**.

← Trước đó: [[Chương 2 - Mô hình Thực thể - Kết hợp (ER và EER)]] | Tiếp theo → [[Chương 4 - Ngôn ngữ SQL Toàn diện (DDL, DML, Truy vấn và Lập trình DB)]]

---

## 1. Cấu trúc Mô hình Quan hệ (Codd, 1970)

- **Miền giá trị (Domain $D$):** tập hợp các giá trị nguyên tử (không phân chia tiếp được ở cấp quan hệ).
- **Lược đồ quan hệ $R(A_1: D_1, A_2: D_2, \dots, A_n: D_n)$:** tên quan hệ và danh sách $n$ thuộc tính (**Bậc / Degree = $n$**).
- **Quan hệ (Relation / Thể hiện $r(R)$):** về mặt lý thuyết tập hợp, là một **tập con của tích Đề-các**:
  $$r(R) \subseteq D_1 \times D_2 \times \dots \times D_n$$
  - Mỗi phần tử $t \in r(R)$ là một **bộ (tuple / dòng)**; số dòng là **Lực lượng (Cardinality)**.
  - Vì $r(R)$ là **tập hợp** (Set semantics): thứ tự dòng và cột không quan trọng (về mặt toán học) và **không có 2 dòng trùng hệt nhau**. *(Lưu ý: SQL thực tế dùng đa tập / Bag cho phép dòng trùng nếu không có PK).*
- **Giá trị `NULL`:** biểu thị *"chưa biết"*, *"không áp dụng"* hoặc *"chưa tồn tại"* — **khác** số $0$ và chuỗi rỗng `""`!

---

## 2. Hệ thống Khóa & Bốn loại Ràng buộc Toàn vẹn

### 2.1. Các loại Khóa
| Khóa | Định nghĩa chính xác |
|---|---|
| **Siêu khóa (Superkey)** | Tập thuộc tính $K \subseteq R$ phân biệt duy nhất mọi bộ trong mọi thể hiện hợp lệ ($t_1[K] = t_2[K] \implies t_1 = t_2$). |
| **Khóa dự tuyển (Candidate Key)** | **Siêu khóa tối tiểu** — bỏ bớt bất kỳ thuộc tính nào trong $K$ thì không còn là siêu khóa nữa. |
| **Khóa chính (Primary Key — PK)** | Một khóa dự tuyển được người thiết kế **chọn làm đại diện** (gạch chân); không được phép chứa `NULL`. |
| **Khóa thay thế (Alternate Key)** | Các khóa dự tuyển còn lại không được chọn làm PK (thường gắn `UNIQUE`). |
| **Khóa ngoại (Foreign Key — FK)** | Tập thuộc tính ở bảng con $R_1$ tham chiếu tới `PK` (hoặc `UNIQUE`) của bảng cha $R_2$. |

### 2.2. Bốn nhóm Ràng buộc Toàn vẹn (Integrity Constraints)
1. **Ràng buộc miền (Domain Constraint):** giá trị mọi ô phải thuộc kiểu/miền quy định (và nguyên tử).
2. **Ràng buộc khóa (Key Constraint):** không có 2 bộ phân biệt trùng giá trị siêu khóa.
3. **Toàn vẹn thực thể (Entity Integrity):** không một thuộc tính nào tham gia **Khóa chính (PK)** được phép nhận giá trị `NULL`.
4. **Toàn vẹn tham chiếu (Referential Integrity):** với mọi bộ $t_1 \in r_1$, giá trị $t_1[\text{FK}]$ hoặc phải **bằng `NULL`** (nếu FK cho phép NULL), hoặc phải **khớp với $t_2[\text{PK}]$** của một bộ $t_2$ đang tồn tại trong bảng cha $r_2$.
   - *Hành động khi xóa/sửa bảng cha vi phạm FK:* `RESTRICT / NO ACTION` (từ chối), `CASCADE` (lan truyền xóa/sửa theo), `SET NULL` (đặt FK thành NULL), `SET DEFAULT`.

---

## 3. Đại số Quan hệ (Relational Algebra — Ngôn ngữ Thủ tục)

Đại số quan hệ thao tác trên các quan hệ và luôn **trả về một quan hệ mới** (tính chất đóng $\implies$ lồng ghép biểu thức thoải mái).

### 3.1. Năm phép toán cơ bản (đủ mạnh để biểu diễn mọi phép khác)
1. **Chọn ($\sigma_P(R)$ — Selection):** lọc các **dòng** thỏa vị từ điều kiện $P$ (dùng $\land, \lor, \neg$).
   - Ví dụ: $\sigma_{\text{GPA} \ge 3.2 \land \text{Khoa} = \text{'CNTT'}}(\text{SinhVien})$.
2. **Chiếu ($\pi_{A_1, \dots, A_k}(R)$ — Projection):** giữ lại các **cột** được chỉ định và **tự động khử dòng trùng** (trong đại số tập hợp chuẩn).
3. **Hợp ($R \cup S$ — Union):** $R$ và $S$ phải **tương thích hợp (Union-compatible)**: cùng bậc $n$ và cùng kiểu miền tương ứng từng cặp cột.
4. **Hiệu ($R - S$ — Set Difference):** các bộ thuộc $R$ nhưng không thuộc $S$ (cùng bậc & miền tương thích).
5. **Tích Đề-các ($R \times S$ — Cartesian Product):** ghép mỗi dòng của $R$ với mọi dòng của $S$ (tạo $|R|\cdot|S|$ dòng, bậc $\text{deg}(R) + \text{deg}(S)$).
6. **Đổi tên ($\rho_{S(B_1,\dots,B_n)}(R)$ — Rename):** đổi tên quan hệ và/hoặc tên cột để tránh xung đột (bắt buộc khi **tự kết nối / self-join**!).

### 3.2. Các phép toán dẫn xuất & mở rộng quan trọng
- **Giao ($R \cap S$):** $R \cap S \equiv R - (R - S)$.
- **Kết nối Theta ($R \bowtie_\theta S$):** $\sigma_\theta(R \times S)$ *(chỉ nối nếu điều kiện $\theta$ đúng)*. Khi $\theta$ toàn dấu $\texttt{=}$ gọi là **Equi-join**.
- **Kết nối tự nhiên ($R \bowtie S$ — Natural Join):** tự động ghép bằng nhau trên **tất cả các thuộc tính trùng tên** giữa $R$ và $S$, rồi **bỏ bớt cột trùng**. *(Cẩn thận: nếu hai bảng có cột trùng tên không liên quan như `Ten`, Natural Join sẽ nối nhầm theo `Ten`!)*.
- **Kết nối ngoài (Outer Joins):** giữ lại các dòng không khớp ở bảng trái ($\text{⟕}$ Left), bảng phải ($\text{⟖}$ Right), hoặc cả hai ($\text{⟗}$ Full), điền `NULL` vào các cột thiếu.

> [!important] Phép chia ($R \div S$ — Division) — Dạng bài thi kinh điển!
> Dùng để trả lời câu hỏi có chữ **"tất cả"** (*"Tìm sinh viên đã học **tất cả** các môn bắt buộc"*).
> - Cho $R(A_1, \dots, A_m, B_1, \dots, B_k)$ và $S(B_1, \dots, B_k)$ (các thuộc tính của $S$ là tập con của $R$).
> - Kết quả $T = R \div S$ có lược đồ $\{A_1, \dots, A_m\}$ gồm những giá trị $a$ sao cho **với mọi bộ $b \in S$, bộ $(a, b)$ đều có mặt trong $R$**.
> - **Biểu diễn qua 5 phép cơ bản (công thức bắt buộc thuộc):**
>   $$R \div S \;=\; \pi_A(R) \;-\; \pi_A\Big( \big(\pi_A(R) \times S\big) - R \Big)$$
>   *Trực giác:* $\pi_A(R) \times S$ là tất cả các cặp *lý thuyết cần có*; trừ đi $R$ ra những người **bị thiếu ít nhất 1 môn**; lấy tất cả mọi người trừ đi nhóm thiếu đó chính là nhóm đã làm **tất cả**!

- **Gom nhóm & Hàm kết hợp ($\gamma$):** $_{G_1,\dots,G_m}\mathcal{G}_{F_1(A_1),\dots}(R)$ nhóm theo $G$ rồi tính `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.

### 3.3. Logic 3 giá trị với `NULL`
Khi so sánh với `NULL` (vd `Diem > 8` mà `Diem` là `NULL`), kết quả là **`UNKNOWN`** (chứ không phải `False`!):
- `True AND Unknown = Unknown`; `False AND Unknown = False`
- `True OR Unknown = True`; `False OR Unknown = Unknown`
- `NOT Unknown = Unknown`
- Một dòng chỉ được chọn trong $\sigma_P$ (hay `WHERE`) nếu điều kiện trả về đúng **`TRUE`** (dòng ra `UNKNOWN` bị loại bỏ!).

---

## 4. Phép tính Quan hệ (Relational Calculus — Ngôn ngữ Phi thủ tục)

Khác với Đại số quan hệ chỉ rõ *cách tính từng bước*, Phép tính quan hệ chỉ mô tả **tính chất mà kết quả cần thỏa mãn** (nền tảng lý thuyết của SQL và QBE).

### 4.1. Phép tính Quan hệ theo Bộ (TRC — Tuple Relational Calculus)
Cú pháp: $\{ t \mid P(t) \}$, trong đó $t$ là **biến bộ (tuple variable)** chạy trên một quan hệ và $P(t)$ là công thức logic có thể dùng $\forall, \exists$.
- *Ví dụ (Tên sinh viên CNTT có GPA $> 3.5$):*
  $$\{ t.\text{HoTen} \mid \text{SinhVien}(t) \land t.\text{Khoa} = \text{'CNTT'} \land t.\text{GPA} > 3.5 \}$$
- *Biểu diễn "Tất cả" (Phép chia) bằng TRC:* Tìm sinh viên $s$ học mọi môn $m$ thuộc tập môn bắt buộc:
  $$\{ s.\text{MaSV} \mid \text{SinhVien}(s) \land \forall m \, \big( \text{MonBatBuoc}(m) \Rightarrow \exists d \, (\text{DangKy}(d) \land d.\text{MaSV} = s.\text{MaSV} \land d.\text{MaMH} = m.\text{MaMH}) \big) \}$$

### 4.2. Phép tính Quan hệ theo Miền (DRC — Domain Relational Calculus)
Cú pháp: $\{ \langle x_1, x_2, \dots, x_n \rangle \mid P(x_1, \dots, x_n) \}$ trong đó biến $x_i$ đại diện cho **giá trị miền của từng cột** chứ không phải cả dòng.
- *Ví dụ:* $\{ \langle \text{ten} \rangle \mid \exists \text{ma}, \text{khoa}, \text{gpa} \, (\langle \text{ma}, \text{ten}, \text{khoa}, \text{gpa} \rangle \in \text{SinhVien} \land \text{khoa} = \text{'CNTT'} \land \text{gpa} > 3.5) \}$.

> [!warning] Biểu thức An toàn (Safe Expressions)
> Câu truy vấn $\{ t \mid \neg \text{SinhVien}(t) \}$ trả về **vô hạn** các bộ không nằm trong bảng `SinhVien` $\implies$ **không an toàn**. Một biểu thức TRC/DRC chỉ hợp lệ thực tế khi mọi giá trị kết quả đều xuất hiện trong tập hữu hạn $\text{dom}(P)$ (các hằng trong câu truy vấn và giá trị đang có trong các bảng của CSDL). Khi an toàn, **Đại số quan hệ, TRC an toàn và DRC an toàn có sức mạnh biểu đạt tương đương nhau (Relational Completeness — Định lý Codd)**.

---

## Câu hỏi tự kiểm tra nhanh

1. Cho $R(A, B)$ và $S(B)$ với $R = \{(1, x), (1, y), (2, x)\}$ và $S = \{(x), (y)\}$. Hãy tính từng bước công thức $R \div S = \pi_A(R) - \pi_A\big((\pi_A(R) \times S) - R\big)$.
2. Vì sao điều kiện `WHERE Diem > 5 OR Diem <= 5` trong SQL lại **không** lấy ra các sinh viên có `Diem IS NULL`?
3. So sánh sự khác biệt giữa **Theta-Join**, **Natural Join** và **Left Outer Join** khi có giá trị không khớp ở bảng phải.
