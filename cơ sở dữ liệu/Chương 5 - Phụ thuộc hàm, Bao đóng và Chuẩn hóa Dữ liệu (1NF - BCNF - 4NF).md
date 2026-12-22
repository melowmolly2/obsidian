---
tags:
  - database
  - csdl
  - normalization
  - functional-dependency
  - bcnf
  - 3nf
---

# Chương 5 — Phụ thuộc hàm, Bao đóng & Chuẩn hóa Dữ liệu (1NF – BCNF – 4NF)

> [!abstract] Mục tiêu chương 5
> *(Trọng tâm lý thuyết thiết kế CSDL quan hệ — chiếm tỷ trọng điểm rất cao trong mọi đề thi)*
> - Nhận diện **3 bất thường dữ liệu** (*Insertion, Deletion, Update Anomalies*) khi thiết kế bảng kém.
> - Thành thạo **Phụ thuộc hàm (FD)**, **Hệ tiên đề Armstrong**, thuật toán tìm **Bao đóng $X^+$**, **Tìm mọi Khóa dự tuyển**, và **Phủ tối thiểu $F_c$**.
> - Hiểu hai tiêu chuẩn vàng khi tách bảng: **Bảo toàn thông tin (Lossless-Join / Chase Test)** và **Bảo toàn phụ thuộc hàm (Dependency Preservation)**.
> - Thuộc định nghĩa và thuật toán chuẩn hóa tới **1NF, 2NF, 3NF, BCNF, 4NF (MVD), 5NF** + hiểu khi nào nên **Phi chuẩn hóa (Denormalization)**.

← Trước đó: [[Chương 4 - Ngôn ngữ SQL Toàn diện (DDL, DML, Truy vấn và Lập trình DB)]] | Tiếp theo → [[Chương 6 - Lưu trữ Vật lý, Chỉ mục (B+ Tree, Hashing) và Tối ưu hóa Truy vấn]]

---

## 1. Bất thường dữ liệu & Phụ thuộc hàm (Functional Dependencies)

Khi gộp quá nhiều thông tin vào một bảng (vd `SV_Khoa(MaSV, HoTen, MaKhoa, TenKhoa, TruongKhoa)`), ta gặp **3 bất thường**:
1. **Bất thường chèn (Insertion Anomaly):** không thể thêm một `Khoa` mới nếu khoa đó chưa có sinh viên nào.
2. **Bất thường xóa (Deletion Anomaly):** xóa sinh viên cuối cùng của một khoa làm mất luôn thông tin `TenKhoa, TruongKhoa`.
3. **Bất thường sửa (Update Anomaly):** đổi tên `TruongKhoa` phải sửa ở hàng nghìn dòng sinh viên $\to$ dễ sót gây mâu thuẫn dữ liệu.

### Định nghĩa Phụ thuộc hàm ($X \to Y$)
Cho lược đồ quan hệ $R$ và $X, Y \subseteq R$. Ta nói **$X$ xác định hàm $Y$** ($X \to Y$) nếu trong mọi thể hiện hợp lệ của $R$, hai bộ bất kỳ trùng nhau trên $X$ thì **bắt buộc trùng nhau trên $Y$**:
$$t_1[X] = t_2[X] \implies t_1[Y] = t_2[Y]$$
- FD tầm thường (*Trivial FD*): $Y \subseteq X$ (luôn đúng với mọi quan hệ).

### Hệ tiên đề Armstrong (Đúng đắn & Đầy đủ để suy ra bao đóng $F^+$)
1. **Phản xạ (Reflexivity):** Nếu $Y \subseteq X$ thì $X \to Y$.
2. **Tăng trưởng (Augmentation):** Nếu $X \to Y$ thì $XZ \to YZ$ với mọi $Z$.
3. **Bắc cầu (Transitivity):** Nếu $X \to Y$ và $Y \to Z$ thì $X \to Z$.

**Ba luật dẫn xuất cực tiện dụng:**
- **Hội (Union):** $X \to Y$ và $X \to Z \implies X \to YZ$.
- **Tách (Decomposition):** $X \to YZ \implies X \to Y$ và $X \to Z$. *(Cẩn thận: KHÔNG được tách vế trái $XY \to Z$ thành $X \to Z$!)*.
- **Giả bắc cầu (Pseudotransitivity):** $X \to Y$ và $WY \to Z \implies WX \to Z$.

---

## 2. Bốn thuật toán cốt lõi trên Phụ thuộc hàm

### 2.1. Thuật toán tìm Bao đóng tập thuộc tính ($X^+$ theo $F$)
Để kiểm tra $X \to Y \in F^+$ hay kiểm tra $X$ có phải Siêu khóa ($X^+ = R$) không:
```text
result = X
repeat:
    for each FD (A -> B) in F:
        if A ⊆ result:
            result = result ∪ B
until result không tăng thêm nữa
return result
```

### 2.2. Kiểm tra Tương đương hai tập Phụ thuộc hàm ($F \equiv G$)
Hai tập phụ thuộc hàm $F$ và $G$ tương đương ($F^+ = G^+$) khi và chỉ khi **$F$ phủ $G$** và **$G$ phủ $F$**:
1. Với mọi $(X \to Y) \in G$: kiểm tra $Y \subseteq X^+_F$ (nếu đúng hết $\implies F$ phủ $G$).
2. Với mọi $(X \to Y) \in F$: kiểm tra $Y \subseteq X^+_G$ (nếu đúng hết $\implies G$ phủ $F$).

### 2.3. Thuật toán tìm TẤT CẢ Khóa dự tuyển (Candidate Keys) — Mẹo L–R–LR–N

> [!tip] Phương pháp phân loại 4 nhóm thuộc tính giải siêu nhanh khi đi thi!
> Chia tất cả thuộc tính của $R$ thành 4 tập dựa trên tập phụ thuộc hàm $F$:
> - **$L$:** chỉ xuất hiện ở **Vế Trái** (không ở vế phải).
> - **$R$:** chỉ xuất hiện ở **Vế Phải** (không ở vế trái).
> - **$LR$:** xuất hiện ở **cả hai vế**.
> - **$N$:** **không** xuất hiện ở vế nào trong $F$.
>
> **Nguyên tắc bất biến:** **MỌI khóa dự tuyển bắt buộc phải chứa toàn bộ $L \cup N$!** (và không bao giờ chứa $R$ thừa nếu $L \cup N$ đã đủ).
> 1. Tính **tập nhân $K_0 = L \cup N$** và tính $K_0^+$.
> 2. Nếu $K_0^+ = R \implies$ **$K_0$ là khóa dự tuyển DUY NHẤT!** (Dừng ngay!).
> 3. Nếu $K_0^+ \neq R$: lần lượt ghép thêm từng tập con tăng dần kích thước từ **$LR$** (tổ hợp 1 phần tử, rồi 2 phần tử...) vào $K_0$, kiểm tra $(K_0 \cup S)^+ = R$. **Nhớ tính tối tiểu:** nếu tập $K$ đã là khóa, không xét các tập cha chứa $K$ nữa!

### 2.4. Thuật toán tìm Phủ tối thiểu (Canonical / Minimal Cover $F_c$)
Phủ tối thiểu $F_c$ tương đương với $F$ nhưng gọn sạch nhất (không dư thuộc tính, không dư luật), gồm **đúng 3 bước theo thứ tự**:
1. **Bước 1 (Tách vế phải thành 1 thuộc tính):** thay mọi $X \to A_1 A_2 \dots A_k$ thành $k$ phụ thuộc hàm đơn $X \to A_1, \dots, X \to A_k$.
2. **Bước 2 (Loại thuộc tính dư thừa ở Vế Trái):** với mỗi $X \to A$ mà $|X| \ge 2$ và từng thuộc tính $B \in X$:
   - Kiểm tra xem $(X \setminus \{B\})^+_F$ có chứa $A$ không? Nếu **Có**, thuộc tính $B$ là dư thừa $\implies$ thay $X \to A$ bằng $(X \setminus \{B\}) \to A$.
3. **Bước 3 (Loại phụ thuộc hàm dư thừa):** duyệt từng $X \to A$ trong tập hiện tại; thử tạm bỏ nó đi thành $F' = F \setminus \{X \to A\}$, rồi tính $X^+_{F'}$:
   - Nếu $X^+_{F'}$ **vẫn chứa $A$** $\implies X \to A$ suy ra được từ các luật còn lại $\implies$ **Xóa bỏ hẳn $X \to A$**!

*(Lưu ý: tùy thứ tự xét ở Bước 2 & Bước 3, một tập $F$ có thể có nhiều phủ tối thiểu khác nhau, đều hợp lệ!).*

---

## 3. Phân rã Lược đồ: Bảo toàn Thông tin & Bảo toàn Phụ thuộc

Khi tách bảng $R$ thành $\{R_1, R_2, \dots, R_k\}$ (với $\bigcup R_i = R$), ta đánh giá 2 tính chất:

### 3.1. Bảo toàn Thông tin (Lossless-Join Decomposition)
Khi nối các bảng con lại ($R_1 \bowtie R_2 \bowtie \dots \bowtie R_k$) phải ra **đúng hệt dữ liệu gốc $R$**, không sinh ra dòng "ma" (*spurious tuples*).
- **Trường hợp tách thành 2 bảng $(R_1, R_2)$ — Điều kiện cần và đủ:**
  $$(R_1 \cap R_2 \to R_1) \in F^+ \quad \text{HOẶC} \quad (R_1 \cap R_2 \to R_2) \in F^+$$
  *(Nói nôm na: phần giao $R_1 \cap R_2$ phải là **Siêu khóa** của ít nhất 1 trong 2 bảng con!).*
- **Trường hợp tách thành $k \ge 3$ bảng — Thuật toán Chase (Bảng Tableau):**
  Lập bảng $k$ hàng $\times |R|$ cột; ở hàng $i$ cột $A_j$, nếu $A_j \in R_i$ điền $a_j$, ngược lại điền $b_{i, j}$. Lần lượt áp dụng các FD $X \to Y$ trong $F$: hễ 2 hàng trùng giá trị trên tất cả cột $X$, ép giá trị ở cột $Y$ bằng nhau (ưu tiên giữ ký hiệu $a_j$). Nếu xuất hiện **ít nhất 1 hàng toàn chữ $a_1, a_2, \dots, a_n$** $\implies$ **Lossless-Join**!

### 3.2. Bảo toàn Phụ thuộc hàm (Dependency Preservation)
Chiếu $F$ lên từng bảng con: $F_i = \{ X \to Y \in F^+ \mid XY \subseteq R_i \}$. Phân rã bảo toàn phụ thuộc hàm nếu:
$$\left( \bigcup_{i=1}^k F_i \right)^+ = F^+$$
*(Ý nghĩa thực tế: mọi ràng buộc trong $F$ đều kiểm tra được nội bộ trong từng bảng con mà không cần `JOIN` tốn kém nhiều bảng!).*

---

## 4. Hệ thống các Dạng chuẩn (Normal Forms: 1NF $\to$ BCNF $\to$ 4NF)

```mermaid
flowchart LR
    N1["1NF: Giá trị nguyên tử"] --> N2["2NF: Không phụ thuộc bộ phận vào khóa"]
    N2 --> N3["3NF: Không phụ thuộc bắc cầu (Lossless + Giữ FD)"]
    N3 --> BCNF["BCNF: Mọi vế trái FD đều là Siêu khóa"]
    BCNF --> N4["4NF: Khử Phụ thuộc đa trị (MVD)"]
    N4 --> N5["5NF: Khử Phụ thuộc kết nối (JD)"]
```

Một thuộc tính được gọi là **Thuộc tính khóa (Prime attribute)** nếu nó nằm trong **ít nhất một** Khóa dự tuyển; ngược lại là **Thuộc tính không khóa (Non-prime)**.

| Dạng chuẩn | Điều kiện định nghĩa chuẩn xác | Vi phạm điển hình & Cách sửa |
|---|---|---|
| **1NF** | Mọi thuộc tính chỉ chứa giá trị **đơn, nguyên tử** (không chứa tập hợp, mảng, bảng lồng). | Cột `SoDienThoai` chứa `"091..., 098..."` $\to$ tách bảng con hoặc tách dòng. |
| **2NF** | Đạt 1NF và **mọi thuộc tính không khóa phụ thuộc hàm đầy đủ** vào *từng* khóa dự tuyển (không có FD bộ phận $K' \to A$ với $K' \subsetneq K$). | Khóa là `(MaSV, MaMH)` nhưng có `MaSV -> HoTen` $\to$ tách `SinhVien(MaSV, HoTen)`. |
| **3NF** | Đạt 2NF và với mọi FD không tầm thường $X \to A$: hoặc **$X$ là Siêu khóa**, hoặc **$A$ là Thuộc tính khóa** (không có phụ thuộc bắc cầu từ khóa $\to$ không khóa $\to$ không khóa). | `MaSV -> MaKhoa` và `MaKhoa -> TenKhoa` (cùng ở 1 bảng) $\to$ tách `Khoa(MaKhoa, TenKhoa)`. |
| **BCNF** *(Boyce–Codd)* | Với **mọi** FD không tầm thường $X \to A$: bắt buộc **$X$ phải là Siêu khóa** (bỏ vế "$A$ là prime" của 3NF!). | Bảng `(SV, Mon, GV)` với `{SV, Mon} -> GV` và `GV -> Mon` *(đạt 3NF vì `Mon` là prime, nhưng vi phạm BCNF vì `GV` không phải siêu khóa!)*. |
| **4NF** | Với mọi **Phụ thuộc đa trị (MVD)** không tầm thường $X \twoheadrightarrow Y$: bắt buộc **$X$ phải là Siêu khóa**. | Một `GiangVien` dạy nhiều `Mon` độc lập với nhiều `Sach` hay dùng $\to$ tách thành 2 bảng `(GV, Mon)` và `(GV, Sach)`. |
| **5NF** *(PJNF)* | Mọi **Phụ thuộc kết nối (Join Dependency)** đều kéo theo bởi các khóa dự tuyển. | Tách mối kết hợp bậc 3 khi nó thực sự bằng tích kết nối của 3 phép chiếu bậc 2. |

### Hai thuật toán chuẩn hóa bắt buộc nhớ
1. **Thuật toán tổng hợp 3NF (3NF Synthesis — LUÔN đạt cả Lossless-Join VÀ Dependency Preservation):**
   - Tìm **Phủ tối thiểu $F_c$**.
   - Gom các luật cùng vế trái: với mỗi vế trái $X$ trong $F_c$, tạo quan hệ chứa $X \cup \{A \mid (X \to A) \in F_c\}$.
   - Nếu *chưa* có quan hệ con nào chứa một **Siêu khóa** của $R$, thêm 1 quan hệ mới chứa đúng **1 Khóa dự tuyển** của $R$.
   - Xóa các quan hệ con bị lọt thỏm bên trong một quan hệ khác ($R_i \subseteq R_j$).
2. **Thuật toán tách BCNF (BCNF Decomposition — LUÔN đạt Lossless-Join, nhưng CÓ THỂ mất Dependency Preservation!):**
   - Trong khi vẫn còn bảng $R_i$ vi phạm BCNF bởi một FD không tầm thường $X \to Y$ (với $X$ không phải siêu khóa của $R_i$, nên tính $X^+ \cap R_i$):
     - Tách $R_i$ thành 2 bảng: $R_{i1} = X \cup Y$ (hoặc $X^+ \cap R_i$) và $R_{i2} = R_i \setminus (Y \setminus X)$ *(chú ý chỉ lấy phần $Y$ bên ngoài $X$)*.

> [!important] Đánh đổi 3NF vs BCNF
> - **BCNF** loại bỏ **100% dư thừa dữ liệu do FD**, nhưng đôi khi không bảo toàn được một phụ thuộc hàm (buộc phải `JOIN` để kiểm tra ràng buộc đó).
> - **3NF** luôn tồn tại phân rã vừa **Lossless** vừa **Dependency Preserving** (chấp nhận một ít dư thừa nhỏ hiếm gặp ở thuộc tính khóa).
> - **Phi chuẩn hóa (Denormalization):** trong hệ thống đọc nhiều/báo cáo, người ta có thể cố tình gộp lại bảng hoặc lưu sẵn cột suy dẫn (vd `TongTien` trong `DonHang`) để tránh `JOIN` nhiều bảng — đổi lấy việc phải dùng Trigger/Transaction để giữ đồng bộ!

### Góc nhìn liên môn: Toán rời rạc & Đại số tuyến tính trong Chuẩn hóa
- **Logic mệnh đề & Horn-SAT:** Mỗi FD $A_1 A_2 \dots A_k \to B$ tương ứng với một mệnh đề Horn $A_1 \land A_2 \land \dots \land A_k \implies B$; thuật toán tính bao đóng $X^+_F$ thực chất là **lan truyền đơn vị (Unit Propagation / Forward Chaining)** trong thời gian tuyến tính.
- **Siêu đồ thị có hướng (Directed Hypergraph):** Mỗi FD là một siêu cạnh nối tập đỉnh vế trái đến vế phải; tìm $X^+$ là bài toán tìm tập đỉnh đến được từ $X$.
- **Tương tự Không gian sinh (Span) & Cơ sở (Basis) trong ĐSTT:** Bao đóng $F^+$ đóng vai trò như $\operatorname{Span}(F)$, còn Phủ tối thiểu $F_c$ tương tự như một **cơ sở tối giản** sinh ra cùng không gian phụ thuộc $F^+$ mà không chứa phần tử dư thừa.

---

## Câu hỏi tự kiểm tra nhanh

1. Cho $R(A, B, C, D, E)$ và $F = \{A \to BC, \; CD \to E, \; B \to D, \; E \to A\}$. Hãy dùng phương pháp **L–R–LR–N** để tìm tất cả các Khóa dự tuyển của $R$.
2. Với $R(A, B, C)$ và $F = \{AB \to C, \; C \to B\}$:
   - Lược đồ này đạt dạng chuẩn cao nhất là **3NF** hay **BCNF**?
   - Nếu tách về BCNF thành $R_1(C, B)$ và $R_2(A, C)$, phân rã này có **Lossless-Join** không? Có **Bảo toàn phụ thuộc $AB \to C$** không?
3. Cho ví dụ thực tế về **Phụ thuộc đa trị (MVD)** vi phạm 4NF dù đã đạt BCNF.
