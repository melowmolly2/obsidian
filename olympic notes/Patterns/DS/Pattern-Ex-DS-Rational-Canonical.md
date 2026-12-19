---
title: "[Pattern-Ex] Dạng chuẩn tắc Hữu tỷ - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern-Ex] Dạng chuẩn hữu tỷ"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Rational-Canonical]]"
  - "[[Pattern-DS-Jordan-Form]]"
  - "[[Pattern-DS-Module-Theory]]"
priority: advanced
study_status: todo
---

# 🎯 DẠNG CHUẨN TẮC HỮU TỶ - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Dạng chuẩn tắc hữu tỷ / Nhân tử bất biến / Ma trận bạn đồng hành trong 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | DS 2026 Tuần 2 | Dạng chuẩn tắc Hữu tỷ ma trận cấp 3 | *(Chưa có PDF: `Đại trên lớp tuần 2 (Rational Canonical).pdf`)* | 5 | ⭐⭐⭐ | | | Khối Jordan cấp 3 chuyển sang ma trận bạn đồng hành |
| 2 | DS 2026 Tuần 2 | Tìm nhân tử bất biến của ma trận $3 \times 3$ | *(Chưa có PDF: `Đại trên lớp tuần 2 (Rational Canonical).pdf`)* | 6 | ⭐⭐⭐ | | | Định thức con $\Delta_j(x)$ của $xI - A$ |
| 3 | Kỷ yếu 2023 | ĐS Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=8\|OTSV2023_Ky_yeu.pdf]] | 8 | ⭐⭐⭐ | | | Dạng chuẩn Smith trên $\mathbb{Q}[x]$ của ma trận companion |
| 4 | Kỷ yếu 2022 | ĐS Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=14\|OTSV2022_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Điều kiện cần và đủ tồn tại vector xyclic |
| 5 | Kỷ yếu 2019 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=16\|OTSV2019_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Mối quan hệ giữa dạng chuẩn Hữu tỷ và dạng chuẩn Jordan |
| 6 | Kỷ yếu 2018 | ĐS Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=14\|OTSV2018_Ky_yeu.pdf]] | 14 | ⭐⭐ | | | Đa thức tối tiểu của ma trận gồm 2 khối Jordan cấp 2 |
| 7 | Tuyển tập OLP | RCF của ma trận lũy linh chỉ số 3 | Tuyển chọn OLP | - | ⭐⭐ | | | Ma trận bạn đồng hành của $x^3$ |
| 8 | Tuyển tập OLP | Xây dựng tường minh vector xyclic | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Ma trận đường chéo có giá trị riêng đôi một phân biệt |
| 9 | Nâng cao OLP | Chuyển đổi Ước nguyên tố sang Dạng Jordan | Tuyển tập OLP | - | ⭐⭐⭐ | | | Phân tích nhân tử bất biến trên $\mathbb{C}$ |
| 10 | Chuyên sâu | Định lý Bảo toàn đồng dạng khi mở rộng trường | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | $A \sim B$ trên $\mathbb{C} \iff A \sim B$ trên $\mathbb{R}$ |
| 11 | Berkeley | Đồng dạng trên $\mathbb{C}$ kéo theo đồng dạng trên $\mathbb{R}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Hoffman & Kunze | Đếm lớp đồng dạng trên $\mathbb{Q}$ của $A \in M_4(\mathbb{Q})$ thỏa $A^4 = I_4$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | IMC | $A$ và $A^T$ luôn đồng dạng trên mọi trường $\mathbb{F}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Berkeley | Đặc trưng không gian cyclic $m_T(x) = \chi_T(x)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Hoffman & Kunze | Kiểm tra đồng dạng qua Companion Matrix | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Dạng chuẩn tắc Hữu tỷ của Khối Jordan (DS 2026 Tuần 2)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix} \in M_3(\mathbb{Q})$. Tìm dạng chuẩn tắc hữu tỷ của $A$.

> [!hint]- Hướng dẫn
> 1. Ma trận $A$ chính là khối Jordan $J_3(2)$.
> 2. Đa thức đặc trưng:
>    $$ \chi_A(x) = (x - 2)^3 = x^3 - 6x^2 + 12x - 8 $$
> 3. Đa thức tối tiểu:
>    Vì $(A - 2I)^2 \neq 0$ và $(A - 2I)^3 = 0$, ta có $\mu_A(x) = (x - 2)^3$.
> 4. Nhân tử bất biến:
>    Vì $\mu_A(x) = \chi_A(x)$, ma trận $A$ là xyclic và chỉ có duy nhất **một** nhân tử bất biến:
>    $$ d_1(x) = (x - 2)^3 = x^3 - 6x^2 + 12x - 8 $$
>    Các hệ số: $c_0 = -8, c_1 = 12, c_2 = -6$.
> 5. Ma trận bạn đồng hành $C(d_1)$:
>    $$ C(d_1) = \begin{pmatrix} 0 & 0 & -c_0 \\ 1 & 0 & -c_1 \\ 0 & 1 & -c_2 \end{pmatrix} = \begin{pmatrix} 0 & 0 & 8 \\ 1 & 0 & -12 \\ 0 & 1 & 6 \end{pmatrix} $$
> 6. **Kết luận**:
>    Dạng chuẩn tắc hữu tỷ của $A$ là $R = \begin{pmatrix} 0 & 0 & 8 \\ 1 & 0 & -12 \\ 0 & 1 & 6 \end{pmatrix}$.

### Bài 2: Tìm Nhân tử Bất biến từ Định thức con (DS 2026 Tuần 2)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix} \in M_3(\mathbb{Q})$. Tìm các nhân tử bất biến và dạng chuẩn tắc hữu tỷ của $A$.

> [!hint]- Hướng dẫn
> 1. Ma trận đặc trưng:
>    $$ B(x) = xI - A = \begin{pmatrix} x - 1 & 0 & 0 \\ 0 & x - 2 & 0 \\ 0 & 0 & x - 2 \end{pmatrix} $$
> 2. Tính các định thức con $\Delta_j(x)$ (chuẩn hóa monic):
>    - Cấp 1: Các phần tử đường chéo là $x-1$ và $x-2$.
>      $$ \Delta_1(x) = \gcd(x - 1, x - 2) = 1 $$
>    - Cấp 2: Các định thức con $2 \times 2$ gồm:
>      $(x-1)(x-2)$, $(x-1)(x-2)$, và $(x-2)^2$.
>      $$ \Delta_2(x) = \gcd((x - 1)(x - 2), (x - 2)^2) = x - 2 $$
>    - Cấp 3: Định thức của toàn bộ ma trận:
>      $$ \Delta_3(x) = \det(B(x)) = (x - 1)(x - 2)^2 $$
> 3. Tính các phần tử trên đường chéo dạng chuẩn Smith ($s_j(x) = \frac{\Delta_j}{\Delta_{j-1}}$):
>    - $s_1(x) = \frac{\Delta_1}{\Delta_0} = \frac{1}{1} = 1$
>    - $s_2(x) = \frac{\Delta_2}{\Delta_1} = \frac{x - 2}{1} = x - 2$
>    - $s_3(x) = \frac{\Delta_3}{\Delta_2} = \frac{(x - 1)(x - 2)^2}{x - 2} = (x - 1)(x - 2) = x^2 - 3x + 2$
> 4. Các nhân tử bất biến (bỏ qua $s_1 = 1$):
>    $$ d_1(x) = x - 2, \qquad d_2(x) = x^2 - 3x + 2 $$
>    Kiểm tra: $d_1(x) \mid d_2(x)$ vì $x - 2 \mid (x - 1)(x - 2)$ (thỏa mãn chuỗi chia hết!).
> 5. Ma trận bạn đồng hành:
>    - Với $d_1(x) = x - 2$: $c_0 = -2 \implies C(d_1) = [2]$.
>    - Với $d_2(x) = x^2 - 3x + 2$: $c_0 = 2, c_1 = -3 \implies C(d_2) = \begin{pmatrix} 0 & -2 \\ 1 & 3 \end{pmatrix}$.
> 6. **Kết luận**:
>    Dạng chuẩn tắc hữu tỷ của $A$ là:
>    $$ R = \text{diag}(C(d_1), C(d_2)) = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 0 & -2 \\ 0 & 1 & 3 \end{pmatrix} $$

### Bài 3: Dạng chuẩn Smith của Ma trận Bạn đồng hành (Kỷ yếu 2023 ĐS Bảng A C1)
**Đề bài**: Cho ma trận bạn đồng hành $A = \begin{pmatrix} 0 & 0 & -6 \\ 1 & 0 & -11 \\ 0 & 1 & -6 \end{pmatrix} \in M_3(\mathbb{Q})$. Tìm dạng chuẩn Smith của $xI - A$ trên $\mathbb{Q}[x]$.

> [!hint]- Hướng dẫn
> 1. Ma trận đặc trưng:
>    $$ B(x) = xI - A = \begin{pmatrix} x & 0 & 6 \\ -1 & x & 11 \\ 0 & -1 & x + 6 \end{pmatrix} $$
> 2. Tính định thức con cấp 1:
>    Phần tử ở vị trí $(2, 1)$ là $-1 \in \mathbb{Q}^\times$ $\implies \Delta_1(x) = 1$.
> 3. Tính định thức con cấp 2:
>    Xét định thức con tạo bởi hàng 2, 3 và cột 1, 2:
>    $$ \begin{vmatrix} -1 & x \\ 0 & -1 \end{vmatrix} = (-1)(-1) - 0 = 1 \in \mathbb{Q}^\times \implies \Delta_2(x) = 1 $$
> 4. Tính định thức con cấp 3:
>    $$ \Delta_3(x) = \det(B(x)) = x^3 + 6x^2 + 11x + 6 = (x + 1)(x + 2)(x + 3) $$
> 5. Các phần tử trên đường chéo Smith:
>    $$ s_1(x) = 1, \qquad s_2(x) = 1, \qquad s_3(x) = x^3 + 6x^2 + 11x + 6 $$
> 6. **Kết luận**:
>    Dạng chuẩn Smith của $xI - A$ là:
>    $$ D(x) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & (x + 1)(x + 2)(x + 3) \end{pmatrix} $$
>    Ma trận bạn đồng hành luôn có dạng chuẩn Smith với toàn bộ các phần tử đường chéo trước đó bằng 1, và phần tử cuối cùng bằng chính đa thức đặc trưng.

### Bài 4: Tiêu chuẩn Tồn tại Vector Xyclic (Kỷ yếu 2022 ĐS Bảng B C1)
**Đề bài**: Cho ma trận $A \in M_n(F)$. Chứng minh rằng tồn tại vector xyclic $v \in F^n$ khi và chỉ khi đa thức tối tiểu của $A$ trùng với đa thức đặc trưng: $\mu_A(x) = \chi_A(x)$.

> [!hint]- Hướng dẫn
> 1. **Chiều thuận ($\implies$)**:
>    - Giả sử tồn tại vector xyclic $v \in F^n$, tức là hệ vector $\mathcal{B} = \{v, Av, A^2 v, \dots, A^{n-1} v\}$ là một cơ sở của $F^n$.
>    - Giả sử đa thức tối tiểu $\mu_A(x)$ có bậc $m = \deg \mu_A < n$.
>    - Khi đó $\mu_A(A) = 0 \implies \mu_A(A) v = 0$.
>    - Vì $\deg \mu_A = m < n$, đẳng thức này cho thấy một tổ hợp tuyến tính không tầm thường của $\{v, Av, \dots, A^m v\}$ bằng 0, mâu thuẫn với tính độc lập tuyến tính của hệ cơ sở $\mathcal{B}$!
>    - Do đó $\deg \mu_A \ge n$.
>    - Mặt khác, theo định lý Cayley-Hamilton, $\mu_A(x) \mid \chi_A(x)$, nên $\deg \mu_A \le \deg \chi_A = n$.
>    - Vậy $\deg \mu_A = n = \deg \chi_A$. Vì cả hai đa thức đều monic và chia hết nhau, ta suy ra $\mu_A(x) = \chi_A(x)$.
> 2. **Chiều đảo ($\Longleftarrow$)**:
>    - Giả sử $\mu_A(x) = \chi_A(x)$.
>    - Theo định lý cấu trúc module, $F^n \cong \bigoplus_{i=1}^k F[x]/(d_i(x))$ với $d_k(x) = \mu_A(x)$ và $\prod d_i(x) = \chi_A(x)$.
>    - Vì $d_k(x) = \mu_A(x) = \chi_A(x) = \prod_{i=1}^k d_i(x)$, tất cả các nhân tử trước đó phải là đa thức bậc 0 (bằng 1): $d_1(x) = \dots = d_{k-1}(x) = 1$.
>    - Do đó $F^n \cong F[x]/(\chi_A(x))$.
>    - Đây là một $F[x]$-module xyclic sinh bởi phần tử tương ứng với $1 + (\chi_A(x))$, gọi là vector $v$.
>    - Khi đó $\{v, Av, \dots, A^{n-1} v\}$ độc lập tuyến tính và sinh ra toàn bộ $F^n$, tức $v$ là một vector xyclic.

### Bài 8: Xây dựng tường minh Vector Xyclic (Tuyển tập OLP)
**Đề bài**: Cho ma trận đường chéo $A = \text{diag}(\lambda_1, \lambda_2, \dots, \lambda_n) \in M_n(F)$ với các giá trị riêng $\lambda_1, \dots, \lambda_n$ đôi một phân biệt.
1. Chứng minh vector $v = (1, 1, \dots, 1)^T$ là một vector xyclic của $A$.
2. Tìm ma trận chuyển cơ sở $P$ đưa $A$ về dạng ma trận bạn đồng hành $C(\chi_A)$.

> [!hint]- Hướng dẫn
> 1. Tính các lũy thừa của $A$ tác động lên $v$:
>    $$ A^k v = A^k \begin{pmatrix} 1 \\ 1 \\ \vdots \\ 1 \end{pmatrix} = \begin{pmatrix} \lambda_1^k \\ \lambda_2^k \\ \vdots \\ \lambda_n^k \end{pmatrix} \quad (k = 0, 1, \dots, n-1) $$
> 2. Lập ma trận gồm các cột $\{v, Av, A^2 v, \dots, A^{n-1} v\}$:
>    $$ P = \begin{pmatrix} 1 & \lambda_1 & \lambda_1^2 & \dots & \lambda_1^{n-1} \\ 1 & \lambda_2 & \lambda_2^2 & \dots & \lambda_2^{n-1} \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 1 & \lambda_n & \lambda_n^2 & \dots & \lambda_n^{n-1} \end{pmatrix} $$
> 3. Tính định thức của $P$:
>    Đây chính là **định thức Vandermonde**:
>    $$ \det(P) = \prod_{1 \le i < j \le n} (\lambda_j - \lambda_i) $$
>    Vì các giá trị riêng $\lambda_i$ đôi một phân biệt, $\det(P) \neq 0$.
>    Hệ vector $\{v, Av, \dots, A^{n-1} v\}$ độc lập tuyến tính và là cơ sở của $F^n$.
>    Vậy $v = (1, 1, \dots, 1)^T$ là một vector xyclic.
> 4. Trong cơ sở mới $\mathcal{B} = \{v, Av, \dots, A^{n-1} v\}$, toán tử $A$ có ma trận biểu diễn chính là ma trận bạn đồng hành $C(\chi_A)$, và $P^{-1} A P = C(\chi_A)^T$.

### Bài 9: Chuyển đổi Ước nguyên tố sang Dạng Jordan trên $\mathbb{C}$
**Đề bài**: Một ma trận $A \in M_4(\mathbb{Q})$ có các nhân tử bất biến là $d_1(x) = x - 1$ và $d_2(x) = (x - 1)(x^2 + 1)$.
1. Viết dạng chuẩn tắc hữu tỷ của $A$ trên $\mathbb{Q}$.
2. Tìm dạng chuẩn tắc Jordan của $A$ trên $\mathbb{C}$.

> [!hint]- Hướng dẫn
> 1. Dạng chuẩn tắc hữu tỷ trên $\mathbb{Q}$:
>    - Khối 1: $C(d_1) = C(x - 1) = [1]$.
>    - Khối 2: $d_2(x) = (x - 1)(x^2 + 1) = x^3 - x^2 + x - 1$.
>      Các hệ số: $c_0 = -1, c_1 = 1, c_2 = -1$.
>      $$ C(d_2) = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & -1 \\ 0 & 1 & 1 \end{pmatrix} $$
>    - Dạng chuẩn tắc hữu tỷ:
>      $$ R = \text{diag}(C(d_1), C(d_2)) = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 1 \end{pmatrix} $$
> 2. Chuyển sang dạng chuẩn tắc Jordan trên $\mathbb{C}$:
>    - Phân tích các nhân tử bất biến thành các ước nguyên tố (lũy thừa đa thức bậc nhất) trên $\mathbb{C}$:
>      - Từ $d_1(x)$: ước nguyên tố là $(x - 1)$.
>      - Từ $d_2(x) = (x - 1)(x - i)(x + i)$: các ước nguyên tố là $(x - 1)$, $(x - i)$, $(x + i)$.
>    - Tập hợp tất cả các ước nguyên tố trên $\mathbb{C}$:
>      $$ \{(x - 1), (x - 1), (x - i), (x + i)\} $$
>    - Mỗi ước nguyên tố tương ứng với một khối Jordan:
>      - $(x - 1) \implies J_1(1) = [1]$
>      - $(x - 1) \implies J_1(1) = [1]$
>      - $(x - i) \implies J_1(i) = [i]$
>      - $(x + i) \implies J_1(-i) = [-i]$
> 3. **Kết luận**:
>    Dạng chuẩn tắc Jordan của $A$ trên $\mathbb{C}$ là ma trận đường chéo:
>    $$ J = \text{diag}(1, 1, i, -i) $$
>
---

---

## 2B. BÀI TẬP MỞ RỘNG (HOFFMAN–KUNZE, BERKELEY & IMC)

### Bài 11 (⭐⭐⭐ — Berkeley): Đồng dạng trên $\mathbb{C}$ kéo theo đồng dạng trên $\mathbb{R}$
**Đề bài**: Cho $A, B \in M_n(\mathbb{R})$. Chứng minh nếu $A, B$ đồng dạng trên $\mathbb{C}$ thì cũng đồng dạng trên $\mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. **Qua RCF**: Các nhân tử bất biến của $xI - A$ không đổi khi mở rộng trường $\mathbb{R} \subset \mathbb{C}$, nên cùng RCF trên $\mathbb{C} \implies$ cùng RCF trên $\mathbb{R}$.
> 2. **Sơ cấp**: Viết $P = X + iY$ ($AP = PB$). Khi đó $A(X+tY) = (X+tY)B$ và $\det(X+tY) \not\equiv 0$ (vì khác $0$ tại $t=i$), nên tồn tại $t_0 \in \mathbb{R}$ để $Q = X + t_0 Y$ khả nghịch.

### Bài 12 (⭐⭐⭐ — Hoffman & Kunze): Đếm lớp đồng dạng trên $\mathbb{Q}$ của $A \in M_4(\mathbb{Q})$ thỏa $A^4 = I_4$
**Đề bài**: Có bao nhiêu lớp đồng dạng trên $\mathbb{Q}$ của ma trận $A \in M_4(\mathbb{Q})$ thỏa mãn $A^4 = I_4$?

> [!hint]- Hướng dẫn
> 1. $m_A(x) \mid x^4 - 1 = (x-1)(x+1)(x^2+1)$ (không có nghiệm bội $\implies$ mọi nhân tử sơ cấp đều bậc $1$).
> 2. Đếm theo số lần xuất hiện của $(x^2+1)$ trong danh sách nhân tử sơ cấp (tổng bậc $4$):
>    - $0$ lần: chọn $4$ nhân tử từ $\{x-1, x+1\} \implies 5$ lớp.
>    - $1$ lần: chọn $2$ nhân tử từ $\{x-1, x+1\} \implies 3$ lớp.
>    - $2$ lần: $d_1 = d_2 = x^2+1 \implies 1$ lớp.
> 3. **Tổng cộng**: $9$ lớp đồng dạng.

### Bài 13 (⭐⭐⭐ — IMC): $A$ và $A^T$ luôn đồng dạng trên mọi trường $\mathbb{F}$
**Đề bài**: Chứng minh mọi ma trận vuông $A \in M_n(\mathbb{F})$ đều đồng dạng với chuyển vị $A^T$ trên $\mathbb{F}$.

> [!hint]- Hướng dẫn
> 1. Mọi định thức con cấp $k$ của $xI - A^T$ trùng với định thức con cấp $k$ của $xI - A$.
> 2. Suy ra hai ma trận có cùng GCD định thức con $\Delta_k(x)$, do đó cùng dãy nhân tử bất biến (cùng RCF) $\implies A \sim A^T$.

### Bài 14 (⭐⭐⭐⭐ — Berkeley): Đặc trưng không gian cyclic $m_T(x) = \chi_T(x)$
**Đề bài**: Chứng minh tồn tại $v \in V$ sao cho $\{v, Tv, \dots, T^{n-1}v\}$ là cơ sở của $V$ $\iff m_T(x) = \chi_T(x)$.

> [!hint]- Hướng dẫn
> 1. Phân tích $\mathbb{F}[x]$-môđun: $V \cong \bigoplus_{i=1}^k \mathbb{F}[x]/(d_i)$ với $d_1 \mid \dots \mid d_k = m_T$ và $\prod d_i = \chi_T$.
> 2. Tồn tại vector cyclic $\iff k = 1 \iff \deg(m_T) = n \iff m_T = \chi_T$.

### Bài 15 (⭐⭐⭐⭐ — Hoffman & Kunze): Kiểm tra đồng dạng qua Companion Matrix
**Đề bài**: Kiểm tra xem $A = \begin{pmatrix} 0 & 0 & 2 \\ 1 & 0 & -3 \\ 0 & 1 & 2 \end{pmatrix}$ và $B = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 2 & -1 & 0 \end{pmatrix}$ có đồng dạng trên $\mathbb{Q}$ không.

> [!hint]- Hướng dẫn
> 1. $A$ là ma trận đồng hành của $\chi_A(x) = x^3 - 2x^2 + 3x - 2$.
> 2. Tính $\chi_B(x) = \det(xI - B) = x(x-1)^2 + (x-1) - 2 = x^3 - 2x^2 + 2x - 3 \neq \chi_A(x)$.
> 3. **Kết luận**: $A$ và $B$ không đồng dạng (trên cả $\mathbb{Q}$ lẫn $\mathbb{C}$).

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ lý thuyết chính | Kỹ năng biến đổi mấu chốt |
|---------------|--------------------------|----------------------------|
| **Tìm RCF từ ma trận cho trước** | Định thức con $\Delta_j(x)$ của $xI - A$ | Tính GCD các định thức con để suy ra $d_j(x)$ |
| **Xác định ma trận Bạn đồng hành** | Công thức $C(p)$ | Đổi dấu toàn bộ các hệ số ở cột cuối cùng |
| **Kiểm tra Vector Xyclic** | Tiêu chuẩn $\mu_A(x) = \chi_A(x)$ | Tính số chiều $\dim \ker(A - \lambda I) = 1$ |
| **Xét tính Đồng dạng ma trận** | Nhân tử bất biến | Hai ma trận đồng dạng $\iff$ cùng tập $d_i(x)$ |
| **Mở rộng trường và Đồng dạng** | Độc lập trường của Dạng Smith | $A \sim B$ trên $\mathbb{C} \iff A \sim B$ trên $\mathbb{R}$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Quên đổi dấu các hệ số ở cột cuối ma trận bạn đồng hành | Nhầm công thức ma trận Frobenius | Cột cuối luôn là $-c_0, -c_1, \dots, -c_{d-1}$ |
| 2 | Các nhân tử bất biến không chia hết nhau | Nhầm giữa ước nguyên tố và nhân tử bất biến | Kiểm tra chuỗi chia hết $d_1 \mid d_2 \mid \dots \mid d_k$ |
| 3 | Lấy sai bậc của đa thức tối tiểu | Nghĩ $\mu_A$ bằng tích các nhân tử | $\mu_A(x) = d_k(x)$ (chỉ bằng nhân tử bất biến LỚN NHẤT) |
| 4 | Nhầm điều kiện tồn tại vector xyclic | Nghĩ ma trận phải chéo hóa được | Xyclic $\iff \mu_A = \chi_A$ (nghiệm bội vẫn có thể xyclic nếu chỉ có 1 khối Jordan) |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A \in M_n(F)$ thỏa mãn $A^2 = 0$ và $\text{rank}(A) = r$.
> 1. Xác định các nhân tử bất biến của ma trận $A$.
> 2. Viết dạng chuẩn tắc hữu tỷ của $A$.
> 
> **Lời giải**:
> 1. Vì $A^2 = 0$ và giả sử $A \neq 0$ ($r \ge 1$), đa thức tối tiểu của $A$ là:
>    $$ \mu_A(x) = x^2 $$
> 2. Do đó nhân tử bất biến lớn nhất của $A$ là $d_k(x) = x^2$.
>    Vì các nhân tử bất biến phải chia hết nhau ($d_1 \mid d_2 \mid \dots \mid d_k$), mọi nhân tử bất biến $d_i(x)$ chỉ có thể là $x$ hoặc $x^2$.
> 3. Giả sử trong phân rã có $s$ nhân tử bằng $x^2$ và $m$ nhân tử bằng $x$:
>    - Tổng bậc của các nhân tử bằng cấp ma trận:
>      $$ 2s + m = n $$
>    - Ma trận bạn đồng hành của $x^2$ là $C(x^2) = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, có hạng bằng 1.
>    - Ma trận bạn đồng hành của $x$ là $C(x) = [0]$, có hạng bằng 0.
>    - Do đó hạng của dạng chuẩn tắc hữu tỷ (chính là hạng của $A$) bằng tổng hạng của các khối bạn đồng hành:
>      $$ \text{rank}(A) = s \cdot 1 + m \cdot 0 = s $$
> 4. Theo giả thiết $\text{rank}(A) = r$, ta suy ra:
>    $$ s = r $$
>    Từ đó:
>    $$ m = n - 2s = n - 2r $$
> 5. **Kết luận về các nhân tử bất biến**:
>    Ma trận $A$ có đúng:
>    - $n - 2r$ nhân tử bằng $x$: $d_1(x) = \dots = d_{n-2r}(x) = x$.
>    - $r$ nhân tử bằng $x^2$: $d_{n-2r+1}(x) = \dots = d_{n-r}(x) = x^2$.
>    (Tổng số nhân tử là $k = (n - 2r) + r = n - r$).
> 6. **Dạng chuẩn tắc hữu tỷ**:
>    $$ R = \text{diag}(\underbrace{C(x), \dots, C(x)}_{n - 2r \text{ khối}}, \underbrace{C(x^2), \dots, C(x^2)}_{r \text{ khối}}) = \begin{pmatrix} 0_{n-2r} & 0 \\ 0 & \bigoplus_{i=1}^r \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix} \end{pmatrix} $$
>    Dạng chuẩn tắc hữu tỷ được xác định hoàn toàn duy nhất bởi hạng $r$ và cấp $n$ của ma trận.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Rational-Canonical]]
- **Chuyên đề Dạng chuẩn Jordan**: [[Pattern-DS-Jordan-Form]]
- **Chuyên đề Lý thuyết Module**: [[Pattern-DS-Module-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]