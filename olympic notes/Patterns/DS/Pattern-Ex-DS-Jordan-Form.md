---
title: "[Pattern-Ex] Dạng chuẩn tắc Jordan - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern-Ex] Dạng chuẩn Jordan"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Jordan-Form]]"
  - "[[Pattern-DS-Spectral-Theorem]]"
  - "[[Pattern-DS-Rational-Canonical]]"
priority: core
study_status: todo
---

# 🎯 DẠNG CHUẨN TẮC JORDAN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Dạng chuẩn tắc Jordan / Đa thức tối tiểu / Mũ ma trận trong 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | DS 2026 Tuần 3p2 | Tìm dạng Jordan và ma trận chuyển $P$ | [[olympic notes/2026/pdf_sources/Đại số trên lớp tuần 3 p2 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf#page=5\|Đại số trên lớp tuần 3 p2 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf]] | 5 | ⭐⭐ | | | Ma trận $3 \times 3$ có 1 giá trị riêng bội 3 |
| 2 | DS 2026 Tuần 3p2 | Mũ ma trận $e^{At}$ giải hệ PTVP | [[olympic notes/2026/pdf_sources/Đại số trên lớp tuần 3 p2 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf#page=6\|Đại số trên lớp tuần 3 p2 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf]] | 6 | ⭐⭐⭐ | | | Phân tích $A = \lambda I + N$ với $N^2=0$ |
| 3 | Kỷ yếu 2023 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=12\|OTSV2023_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Đa thức tối tiểu $\mu_A(x)$ và kích thước khối Jordan |
| 4 | Kỷ yếu 2022 | ĐS Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=20\|OTSV2022_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | Xác định cấu trúc Jordan từ dãy số chiều hạch |
| 5 | Kỷ yếu 2019 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=14\|OTSV2019_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Tính lũy thừa $A^n$ và căn bậc hai $\sqrt{A}$ qua Jordan |
| 6 | Kỷ yếu 2018 | ĐS Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=11\|OTSV2018_Ky_yeu.pdf]] | 11 | ⭐⭐ | | | Dạng Jordan của ma trận lũy linh $A^3 = 0$ |
| 7 | Tuyển tập OLP | Cặp ma trận không đồng dạng cấp 4 | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Cùng $\chi_A$ và $\mu_A$ nhưng khác số khối Jordan |
| 8 | Tuyển tập OLP | Phân rã Jordan-Chevalley $A = D + N$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Tách phần chéo hóa và lũy linh giao hoán |
| 9 | Nâng cao OLP | Không gian ma trận giao hoán với $J_n(\lambda)$ | Tuyển tập OLP | - | ⭐⭐⭐ | | | Ma trận giao hoán với khối Jordan là đa thức của nó |
| 10 | Chuyên sâu | Chứng minh $A$ đồng dạng với $A^T$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Ma trận đối xứng hóa khối Jordan qua ma trận hoán vị |
| 11 | Prasolov / IMC | Điều kiện chéo hóa cho $A^k = I$ và ma trận lũy đẳng | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Berkeley | Dạng Jordan của lũy thừa $J_m(0)^k$ và căn bậc hai ma trận lũy linh | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam / IMC | Số chiều không gian giao hoán tử $\mathcal{C}(A)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Hoffman–Kunze | Dạng Jordan của ma trận hạng 1 | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC / Berkeley | Đặc trưng Jordan của sự hội tụ và bị chặn của dãy $A^k$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Tìm dạng Jordan và ma trận chuyển $P$ (DS 2026 Tuần 3p2)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 3 & 1 & 0 \\ -4 & -1 & 0 \\ 4 & -8 & -2 \end{pmatrix}$.
1. Tìm các giá trị riêng và đa thức đặc trưng của $A$.
2. Tìm dạng chuẩn tắc Jordan $J$ và ma trận khả nghịch $P$ sao cho $A = P J P^{-1}$.

> [!hint]- Hướng dẫn
> 1. Đa thức đặc trưng:
>    $$ \chi_A(\lambda) = \det(\lambda I - A) = \begin{vmatrix} \lambda - 3 & -1 & 0 \\ 4 & \lambda + 1 & 0 \\ -4 & 8 & \lambda + 2 \end{vmatrix} $$
>    Khai triển theo cột 3:
>    $$ \chi_A(\lambda) = (\lambda + 2) [(\lambda - 3)(\lambda + 1) + 4] = (\lambda + 2)(\lambda^2 - 2\lambda + 1) = (\lambda + 2)(\lambda - 1)^2 $$
>    Các giá trị riêng: $\lambda_1 = -2$ (đơn, $\text{AM}(-2) = 1$), $\lambda_2 = 1$ (bội 2, $\text{AM}(1) = 2$).
> 2. Xét giá trị riêng $\lambda_1 = -2$:
>    - Khối Jordan tương ứng là $J_1(-2) = (-2)$.
>    - Vector riêng: $(A + 2I)v_1 = 0 \iff \begin{pmatrix} 5 & 1 & 0 \\ -4 & 1 & 0 \\ 4 & -8 & 0 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = 0 \implies x_1 = x_2 = 0, x_3 = 1$.
>    - Chọn $v_1 = (0, 0, 1)^T$.
> 3. Xét giá trị riêng $\lambda_2 = 1$:
>    - Tính $A - I$:
>      $$ A - I = \begin{pmatrix} 2 & 1 & 0 \\ -4 & -2 & 0 \\ 4 & -8 & -3 \end{pmatrix} $$
>    - Hạng: $\text{rank}(A - I) = 2 \implies \dim \ker(A - I) = 3 - 2 = 1$.
>    - Vì $\text{GM}(1) = 1 < \text{AM}(1) = 2$, chỉ có **1 khối Jordan** cấp 2 ứng với $\lambda = 1$: $J_2(1) = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.
> 4. Xây dựng xích Jordan $\{v_2, v_3\}$ cho $\lambda = 1$:
>    - Phương trình xích: $(A - I)v_3 = v_2$ và $(A - I)v_2 = 0$ ($v_2 \neq 0$).
>    - Điều kiện tương đương: $(A - I)^2 v_3 = 0$ với $(A - I)v_3 \neq 0$.
>    - Tính $(A - I)^2$:
>      $$ (A - I)^2 = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 28 & 44 & 9 \end{pmatrix} $$
>      Hạch $\ker(A - I)^2$ là mặt phẳng $28x_1 + 44x_2 + 9x_3 = 0$.
>    - Chọn $v_3 \in \ker(A - I)^2$ sao cho $(A - I)v_3 \neq 0$:
>      Chọn $x_1 = 1, x_2 = -1 \implies 28(1) + 44(-1) + 9x_3 = -16 + 9x_3 = 0 \implies$ không nguyên.
>      Chọn $x_2 = 0, x_3 = -28 \implies 28x_1 - 252 = 0 \implies x_1 = 9$.
>      Vậy chọn $v_3 = (9, 0, -28)^T$.
>    - Tính $v_2 = (A - I)v_3$:
>      $$ v_2 = \begin{pmatrix} 2 & 1 & 0 \\ -4 & -2 & 0 \\ 4 & -8 & -3 \end{pmatrix} \begin{pmatrix} 9 \\ 0 \\ -28 \end{pmatrix} = \begin{pmatrix} 18 \\ -36 \\ 120 \end{pmatrix} = 6 \begin{pmatrix} 3 \\ -6 \\ 20 \end{pmatrix} $$
>      Để đơn giản, chọn $v_2 = (3, -6, 20)^T$, khi đó $v_3 = \frac{1}{6}(9, 0, -28)^T = (3/2, 0, -14/3)^T$.
>      Hoặc giải trực tiếp $(A - I)v_2 = 0$: $2x_1 + x_2 = 0 \implies x_2 = -2x_1$. Dòng 3: $4x_1 - 8(-2x_1) - 3x_3 = 0 \implies 20x_1 = 3x_3$. Chọn $x_1 = 3 \implies v_2 = (3, -6, 20)^T$.
>      Giải $(A - I)v_3 = v_2$: giải hệ tìm được nghiệm riêng $v_3 = (1, 1, -8)^T$.
> 5. **Kết luận**:
>    $$ J = \begin{pmatrix} -2 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}, \qquad P = \begin{pmatrix} 0 & 3 & 1 \\ 0 & -6 & 1 \\ 1 & 20 & -8 \end{pmatrix} $$

### Bài 2: Mũ ma trận $e^{At}$ giải hệ PTVP (DS 2026 Tuần 3p2)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 1 & -1 \\ 1 & 3 \end{pmatrix}$. Tìm ma trận mũ $e^{At}$ và giải hệ phương trình vi phân $\mathbf{x}'(t) = A \mathbf{x}(t)$ với điều kiện ban đầu $\mathbf{x}(0) = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$.

> [!hint]- Hướng dẫn
> 1. Đa thức đặc trưng:
>    $$ \chi_A(\lambda) = \det(\lambda I - A) = \begin{vmatrix} \lambda - 1 & 1 \\ -1 & \lambda - 3 \end{vmatrix} = (\lambda - 1)(\lambda - 3) + 1 = \lambda^2 - 4\lambda + 4 = (\lambda - 2)^2 $$
>    Giá trị riêng duy nhất $\lambda = 2$ bội 2.
> 2. Tách ma trận thành tổng của phần vô hướng và phần lũy linh:
>    $$ A = 2I + N, \qquad N = A - 2I = \begin{pmatrix} -1 & -1 \\ 1 & 1 \end{pmatrix} $$
> 3. Kiểm tra tính lũy linh:
>    $$ N^2 = \begin{pmatrix} -1 & -1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} -1 & -1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = 0 $$
>    Do $2I$ và $N$ giao hoán:
>    $$ e^{At} = e^{2tI + Nt} = e^{2tI} \cdot e^{Nt} = e^{2t} (I + Nt) $$
> 4. Tính ma trận $e^{At}$:
>    $$ e^{At} = e^{2t} \left[ \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + t \begin{pmatrix} -1 & -1 \\ 1 & 1 \end{pmatrix} \right] = e^{2t} \begin{pmatrix} 1 - t & -t \\ t & 1 + t \end{pmatrix} $$
> 5. Nghiệm của hệ PTVP:
>    $$ \mathbf{x}(t) = e^{At} \mathbf{x}(0) = e^{2t} \begin{pmatrix} 1 - t & -t \\ t & 1 + t \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} = e^{2t} \begin{pmatrix} 1 - t \\ t \end{pmatrix} $$
>    Vậy $\begin{cases} x_1(t) = (1 - t)e^{2t} \\ x_2(t) = t e^{2t} \end{cases}$.

### Bài 3: Đa thức tối tiểu $\mu_A(x)$ và Khối Jordan (Kỷ yếu 2023 ĐS Bảng A C2)
**Đề bài**: Cho ma trận $A \in M_6(\mathbb{C})$ có đa thức đặc trưng $\chi_A(x) = (x - 2)^4 (x - 3)^2$ và đa thức tối tiểu $\mu_A(x) = (x - 2)^2 (x - 3)^2$. Biết $\text{rank}(A - 2I) = 4$. Xác định dạng chuẩn tắc Jordan của $A$.

> [!hint]- Hướng dẫn
> 1. Xét giá trị riêng $\lambda = 2$:
>    - Bội đại số: $\text{AM}(2) = 4$ (tổng kích thước các khối bằng 4).
>    - Đa thức tối tiểu chứa $(x - 2)^2 \implies$ kích thước khối Jordan lớn nhất ứng với $\lambda = 2$ đúng bằng 2.
>    - Bội hình học (số lượng khối): $\text{GM}(2) = 6 - \text{rank}(A - 2I) = 6 - 4 = 2$ khối.
>    - Phân tích số 4 thành tổng 2 số nguyên dương với số lớn nhất là 2:
>      Chỉ có duy nhất một cách phân tích: $4 = 2 + 2$.
>      Do đó, ứng với $\lambda = 2$ có đúng **hai khối $J_2(2)$**.
> 2. Xét giá trị riêng $\lambda = 3$:
>    - Bội đại số: $\text{AM}(3) = 2$ (tổng kích thước các khối bằng 2).
>    - Đa thức tối tiểu chứa $(x - 3)^2 \implies$ kích thước khối lớn nhất đúng bằng 2.
>    - Do tổng kích thước là 2 và khối lớn nhất bằng 2, bắt buộc phải có đúng **một khối $J_2(3)$**.
> 3. **Kết luận**:
>    Dạng chuẩn tắc Jordan của $A$ là:
>    $$ J = J_2(2) \oplus J_2(2) \oplus J_2(3) = \text{diag}\left( \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}, \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}, \begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix} \right) $$

### Bài 4: Cấu trúc Jordan từ dãy số chiều hạch (Kỷ yếu 2022 ĐS Bảng B C2)
**Đề bài**: Cho ma trận $A \in M_7(\mathbb{C})$ chỉ có một giá trị riêng duy nhất $\lambda = 0$. Giả sử dãy số chiều hạch $d_k = \dim \ker(A^k)$ thỏa mãn:
$$ d_1 = 3, \quad d_2 = 5, \quad d_3 = 6, \quad d_4 = 7 $$
Xác định số lượng và kích thước các khối Jordan của $A$.

> [!hint]- Hướng dẫn
> 1. Dãy số lượng khối có kích thước $\ge k$:
>    - $s_1 = d_1 - d_0 = 3 - 0 = 3$ (có 3 khối $\ge 1$, tức tổng số khối là 3).
>    - $s_2 = d_2 - d_1 = 5 - 3 = 2$ (có 2 khối có kích thước $\ge 2$).
>    - $s_3 = d_3 - d_2 = 6 - 5 = 1$ (có 1 khối có kích thước $\ge 3$).
>    - $s_4 = d_4 - d_3 = 7 - 6 = 1$ (có 1 khối có kích thước $\ge 4$).
>    - $s_5 = d_5 - d_4 = 7 - 7 = 0$ (không có khối nào $\ge 5$).
> 2. Số khối có kích thước đúng bằng $k$ ($n_k = s_k - s_{k+1}$):
>    - $n_4 = s_4 - s_5 = 1 - 0 = 1$ (1 khối kích thước 4: $J_4(0)$).
>    - $n_3 = s_3 - s_4 = 1 - 1 = 0$ (0 khối kích thước 3).
>    - $n_2 = s_2 - s_3 = 2 - 1 = 1$ (1 khối kích thước 2: $J_2(0)$).
>    - $n_1 = s_1 - s_2 = 3 - 2 = 1$ (1 khối kích thước 1: $J_1(0)$).
> 3. Kiểm tra tổng kích thước: $1 \times 4 + 0 \times 3 + 1 \times 2 + 1 \times 1 = 4 + 2 + 1 = 7$ (khớp hoàn toàn cấp ma trận).
> 4. **Kết luận**:
>    Dạng chuẩn Jordan gồm 3 khối: $J = J_4(0) \oplus J_2(0) \oplus J_1(0)$.

### Bài 5: Lũy thừa $A^n$ và Căn bậc hai $\sqrt{A}$ (Kỷ yếu 2019 ĐS Bảng A C2)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 4 & 1 \\ 0 & 4 \end{pmatrix} = J_2(4)$.
1. Tính $A^n$ với mọi $n \in \mathbb{N}^*$.
2. Tìm ma trận thực $B \in M_2(\mathbb{R})$ sao cho $B^2 = A$.

> [!hint]- Hướng dẫn
> 1. Tính $A^n$:
>    Khai triển nhị thức Newton với $A = 4I + N$, $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ ($N^2 = 0$):
>    $$ A^n = (4I + N)^n = 4^n I + n 4^{n-1} N = \begin{pmatrix} 4^n & n 4^{n-1} \\ 0 & 4^n \end{pmatrix} $$
> 2. Tìm ma trận căn bậc hai $B = \sqrt{A}$:
>    - Áp dụng công thức hàm giải tích $f(z) = \sqrt{z}$ cho khối Jordan cấp 2:
>      $$ f(4) = \sqrt{4} = 2, \qquad f'(z) = \frac{1}{2\sqrt{z}} \implies f'(4) = \frac{1}{2\sqrt{4}} = \frac{1}{4} $$
>    - Theo định lý hàm của khối Jordan:
>      $$ B = f(J_2(4)) = \begin{pmatrix} f(4) & f'(4) \\ 0 & f(4) \end{pmatrix} = \begin{pmatrix} 2 & \frac{1}{4} \\ 0 & 2 \end{pmatrix} $$
> 3. Thử lại:
>    $$ B^2 = \begin{pmatrix} 2 & \frac{1}{4} \\ 0 & 2 \end{pmatrix} \begin{pmatrix} 2 & \frac{1}{4} \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 4 & 2(1/4) + (1/4)(2) \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 4 & 1 \\ 0 & 4 \end{pmatrix} = A $$
>    (Đúng). Ngoài ra còn nghiệm đối xứng $B = -\begin{pmatrix} 2 & 1/4 \\ 0 & 2 \end{pmatrix}$.

### Bài 7: Cặp ma trận cùng $\chi$ và $\mu$ nhưng không đồng dạng (Tuyển tập OLP)
**Đề bài**: Tìm hai ma trận $A, B \in M_4(\mathbb{C})$ có cùng đa thức đặc trưng $\chi(x)$ và cùng đa thức tối tiểu $\mu(x)$ nhưng không đồng dạng với nhau.

> [!hint]- Hướng dẫn
> 1. Để $A$ và $B$ không đồng dạng, dạng chuẩn tắc Jordan của chúng phải khác nhau (tức phân bố kích thước các khối Jordan khác nhau).
> 2. Để cùng $\mu(x)$, kích thước khối Jordan lớn nhất phải bằng nhau. Để cùng $\chi(x)$, tổng kích thước các khối phải bằng nhau.
> 3. Xét giá trị riêng $\lambda = 0$ với $\chi(x) = x^4$ và $\mu(x) = x^2$:
>    - Kích thước khối lớn nhất là 2.
>    - Các phân hoạch của số 4 thành tổng các số nguyên $\le 2$:
>      - Phân hoạch 1: $4 = 2 + 2 \implies J_A = J_2(0) \oplus J_2(0) = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}$.
>      - Phân hoạch 2: $4 = 2 + 1 + 1 \implies J_B = J_2(0) \oplus J_1(0) \oplus J_1(0) = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$.
> 4. Kiểm tra các điều kiện:
>    - Cả hai đều có $\chi(x) = x^4$.
>    - Cả hai đều có khối lớn nhất là 2, nên $A^2 = B^2 = 0$ trong khi $A \neq 0, B \neq 0 \implies \mu_A(x) = \mu_B(x) = x^2$.
>    - Tuy nhiên $\text{rank}(A) = 2$ trong khi $\text{rank}(B) = 1$.
>    Do hai ma trận đồng dạng phải có cùng hạng, $A$ và $B$ **không thể đồng dạng**.

### Bài 10: Chứng minh $A$ luôn đồng dạng với $A^T$ qua Khối Jordan (Chuyên sâu)
**Đề bài**: Chứng minh rằng với mọi ma trận $A \in M_n(\mathbb{C})$, $A$ luôn đồng dạng với ma trận chuyển vị $A^T$.

> [!hint]- Hướng dẫn
> 1. Nhận xét: Nếu hai ma trận đồng dạng $A = P B P^{-1}$, thì $A^T = (P^{-1})^T B^T P^T$, do đó $A^T$ đồng dạng với $B^T$.
>    Vì mọi ma trận phức $A$ đều đồng dạng với dạng Jordan $J = \text{diag}(J_1, \dots, J_m)$, ta chỉ cần chứng minh mỗi khối Jordan $J_k(\lambda)$ đồng dạng với chuyển vị của nó $J_k(\lambda)^T$.
> 2. Xét khối Jordan $J_k(\lambda)$ và chuyển vị:
>    $$ J_k(\lambda) = \begin{pmatrix} \lambda & 1 & 0 & \dots & 0 \\ 0 & \lambda & 1 & \dots & 0 \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ 0 & 0 & \dots & \lambda & 1 \\ 0 & 0 & \dots & 0 & \lambda \end{pmatrix}, \qquad J_k(\lambda)^T = \begin{pmatrix} \lambda & 0 & 0 & \dots & 0 \\ 1 & \lambda & 0 & \dots & 0 \\ 0 & 1 & \lambda & \dots & 0 \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ 0 & 0 & \dots & 1 & \lambda \end{pmatrix} $$
> 3. Xét ma trận hoán vị nghịch đảo đường chéo phụ $S_k \in M_k(\mathbb{C})$:
>    $$ S_k = \begin{pmatrix} 0 & 0 & \dots & 0 & 1 \\ 0 & 0 & \dots & 1 & 0 \\ \vdots & \vdots & \dots & \vdots & \vdots \\ 1 & 0 & \dots & 0 & 0 \end{pmatrix} $$
>    Dễ thấy $S_k = S_k^T = S_k^{-1}$ (ma trận đối xứng đối hợp, $S_k^2 = I_k$).
> 4. Tính tích ma trận:
>    Nhân $S_k$ vào bên trái một ma trận sẽ lật ngược thứ tự các dòng; nhân $S_k$ vào bên phải sẽ lật ngược thứ tự các cột.
>    Thực hiện tính trực tiếp:
>    $$ S_k J_k(\lambda) S_k = J_k(\lambda)^T $$
> 5. Do $S_k$ khả nghịch, $J_k(\lambda)$ đồng dạng với $J_k(\lambda)^T$ thông qua ma trận đối hợp $S_k$.
> 6. Ghép các ma trận khối: Đặt $S = \text{diag}(S_{k_1}, \dots, S_{k_m})$, ta có $S J S^{-1} = J^T$.
>    Suy ra $J$ đồng dạng với $J^T$, dẫn đến $A$ đồng dạng với $A^T$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PRASOLOV, BERKELEY, PUTNAM & IMC)

### Bài 11 (⭐⭐⭐ — Prasolov / IMC): Điều kiện chéo hóa cho $A^k = I$ và ma trận lũy đẳng
**Đề bài**: Chứng minh rằng trên $\mathbb{C}$: (a) Mọi ma trận thỏa mãn $A^k = I_n$ ($k \ge 1$) đều chéo hóa được; (b) Mọi ma trận thỏa mãn $A^2 = A$ đều đồng dạng với $\operatorname{diag}(I_r, 0_{n-r})$ với $r = \operatorname{tr}(A)$.

> [!hint]- Hướng dẫn
> 1. (a) Đa thức $p(x) = x^k - 1$ triệt tiêu $A$ và chỉ có các nghiệm đơn trên $\mathbb{C}$ (vì $p'(x) = kx^{k-1}$ không có nghiệm chung với $p(x)$). Do đó đa thức tối tiểu $\mu_A(x) \mid (x^k - 1)$ chỉ có nghiệm đơn $\implies$ mọi khối Jordan đều có cỡ $1 \times 1 \implies A$ chéo hóa được.
> 2. (b) Tương tự, $x^2 - x = x(x-1)$ chỉ có nghiệm đơn $0, 1$, nên $A$ chéo hóa được với các phần tử trên đường chéo chỉ gồm $r$ số $1$ và $n-r$ số $0$. Khi đó $\operatorname{tr}(A) = r = \operatorname{rank}(A)$.

### Bài 12 (⭐⭐⭐⭐ — Berkeley): Dạng Jordan của lũy thừa $J_m(0)^k$ và căn bậc hai ma trận lũy linh
**Đề bài**: (a) Tìm dạng chuẩn Jordan của $J_m(0)^2$. (b) Chứng minh ma trận lũy linh $N = J_m(0)$ với $m \ge 2$ **không** có căn bậc hai (không tồn tại $B \in M_m(\mathbb{C})$ sao cho $B^2 = J_m(0)$).

> [!hint]- Hướng dẫn
> 1. (a) $J_m(0)$ dịch chỉ số cơ sở $e_m \mapsto e_{m-1} \mapsto \dots \mapsto e_1 \mapsto 0$. Khi bình phương, $J_m(0)^2$ tách thành hai chuỗi độc lập: chỉ số chẵn và chỉ số lẻ, có độ dài $\lceil m/2 \rceil$ và $\lfloor m/2 \rfloor$. Vậy $J_m(0)^2 \sim J_{\lceil m/2 \rceil}(0) \oplus J_{\lfloor m/2 \rfloor}(0)$.
> 2. (b) Giả sử $B^2 = J_m(0)$. Khi đó $B^{2m} = 0$, nên $B$ lũy linh $\implies B^m = 0$. Mặt khác $\operatorname{rank}(B^2) = \operatorname{rank}(J_m(0)) = m - 1$. Nhưng với mọi ma trận lũy linh $B \in M_m(\mathbb{C})$, $\operatorname{rank}(B) \le m - 1$, nên $\operatorname{rank}(B^2) \le \max(0, m - 2)$ (hoặc trực tiếp: nếu $B$ có ít nhất 1 khối cỡ $m$ thì $B^2$ có 2 khối cỡ $\lceil m/2 \rceil, \lfloor m/2 \rfloor$, nên $\operatorname{nullity}(B^2) \ge 2 \implies \operatorname{rank}(B^2) \le m-2 < m-1$), mâu thuẫn!

### Bài 13 (⭐⭐⭐⭐ — Putnam / IMC): Số chiều không gian giao hoán tử $\mathcal{C}(A)$
**Đề bài**: Cho $A \in M_n(\mathbb{C})$ và $\mathcal{C}(A) = \{X \in M_n(\mathbb{C}) : AX = XA\}$. Chứng minh $\dim \mathcal{C}(A) \ge n$, và dấu bằng xảy ra khi và chỉ khi mỗi trị riêng của $A$ có đúng một khối Jordan (tức $\mu_A = \chi_A$).

> [!hint]- Hướng dẫn
> 1. Không mất tổng quát, đưa $A$ về dạng chuẩn Jordan $J$. Các khối ứng với trị riêng khác nhau giao hoán bằng $0$, nên bài toán quy về trường hợp $A$ chỉ có một trị riêng (dịch đi $\lambda I$, quy về $A$ lũy linh gồm các khối cỡ $n_1 \ge n_2 \ge \dots \ge n_k$ với $\sum n_i = n$).
> 2. Một phương trình khối $J_{n_i}(0) X_{ij} = X_{ij} J_{n_j}(0)$ có không gian nghiệm chiều $\min(n_i, n_j)$ (ma trận Toeplitz tam giác trên).
> 3. Do đó $\dim \mathcal{C}(A) = \sum_{i=1}^k \sum_{j=1}^k \min(n_i, n_j) = \sum_{i=1}^k (2i - 1)n_i \ge \sum_{i=1}^k n_i = n$. Dấu bằng xảy ra $\iff k = 1$ (đúng 1 khối cho mỗi trị riêng).

### Bài 14 (⭐⭐⭐ — Hoffman–Kunze): Dạng Jordan của ma trận hạng 1
**Đề bài**: Cho $A \in M_n(\mathbb{C})$ ($n \ge 2$) có $\operatorname{rank}(A) = 1$. Xác định tất cả các dạng chuẩn Jordan khả dĩ của $A$ theo $\operatorname{tr}(A)$.

> [!hint]- Hướng dẫn
> 1. Vì $\operatorname{rank}(A) = 1$, ta viết $A = uv^T$ ($u, v \ne 0$). Ta có $A^2 = (v^T u) A = \operatorname{tr}(A) A$.
> 2. **Trường hợp 1**: $\operatorname{tr}(A) = c \ne 0$. Đa thức $x(x - c)$ triệt tiêu $A$ và có hai nghiệm đơn, nên $A$ chéo hóa được với dạng Jordan $\operatorname{diag}(c, 0, \dots, 0)$.
> 3. **Trường hợp 2**: $\operatorname{tr}(A) = 0$. Khi đó $A^2 = 0$ nhưng $A \ne 0$, nên trị riêng duy nhất là $0$, $\dim \ker(A) = n - 1$ (có $n-1$ khối Jordan) và khối lớn nhất cỡ $2$. Vậy dạng Jordan là $J_2(0) \oplus 0_{n-2}$.

### Bài 15 (⭐⭐⭐⭐ — IMC / Berkeley): Đặc trưng Jordan của sự hội tụ và bị chặn của dãy $A^k$
**Đề bài**: Cho $A \in M_n(\mathbb{C})$. Tìm điều kiện cần và đủ lên các khối Jordan của $A$ để: (a) $\lim_{k \to \infty} A^k = 0$; (b) dãy $\{A^k\}_{k \ge 1}$ bị chặn.

> [!hint]- Hướng dẫn
> 1. Viết $A = P J P^{-1}$, sự hội tụ/bị chặn của $A^k$ tương đương với từng khối Jordan $J_m(\lambda)^k$.
> 2. Với khối $J_m(\lambda) = \lambda I + N$, ta có $J_m(\lambda)^k = \sum_{j=0}^{m-1} \binom{k}{j} \lambda^{k-j} N^j$.
> 3. (a) $\lim_{k \to \infty} \binom{k}{j} \lambda^{k-j} = 0$ với mọi $0 \le j \le m-1 \iff |\lambda| < 1$. Vậy $A^k \to 0 \iff \rho(A) = \max |\lambda_i| < 1$.
> 4. (b) Nếu $|\lambda| > 1$ thì $|\lambda|^k \to \infty$. Nếu $|\lambda| = 1$ và $m \ge 2$ thì phần tử siêu đường chéo $k \lambda^{k-1}$ có mô-đun $k \to \infty$. Vậy $\{A^k\}$ bị chặn $\iff \rho(A) \le 1$ và mọi trị riêng có $|\lambda| = 1$ đều chỉ có các khối Jordan cỡ $1 \times 1$ (bội đại số = bội hình học).

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Dạng bài tập | Công cụ định lý chính | Kỹ thuật cốt lõi |
|--------------|------------------------|-------------------|
| **Tìm dạng Jordan và ma trận $P$** | Xích vector riêng suy rộng | Giải $(A - \lambda I)v_{k} = v_{k-1}$ ngược từ vector riêng thực sự |
| **Tính mũ ma trận $e^{At}$** | Phân rã $A = \lambda I + N$ | Khai triển hữu hạn $e^{Nt} = I + Nt + \dots + \frac{(Nt)^{k-1}}{(k-1)!}$ |
| **Xác định cấu trúc khối từ hạng** | Bội số hình học và sai phân cấp 2 | $n_k = \text{rank}(A-\lambda I)^{k-1} - 2\text{rank}(A-\lambda I)^k + \text{rank}(A-\lambda I)^{k+1}$ |
| **Đa thức tối tiểu $\mu_A(x)$** | Kích thước khối Jordan lớn nhất | Bậc của nhân tử trong $\mu_A$ bằng $\max(\text{size}(J_k))$ |
| **Hàm của ma trận $f(A)$** | Đạo hàm Taylor trên khối Jordan | Phần tử hàng 1 cột $j$ là $\frac{f^{(j-1)}(\lambda)}{(j-1)!}$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |
| Bài 7 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Xếp ngược thứ tự vector trong cột của $P$ | Nhầm chiều của xích Jordan | Cột trước là vector riêng, cột sau là vector suy rộng: $(A-\lambda I)v_2 = v_1$ |
| 2 | Quên nhân thừa số $e^{\lambda t}$ khi tính $e^{At}$ | Chỉ tính phần lũy linh $e^{Nt}$ | Công thức chuẩn: $e^{(\lambda I + N)t} = e^{\lambda t} (I + Nt + \dots)$ |
| 3 | Nhầm số khối với kích thước khối | Nghĩ rằng $\dim \ker(A-\lambda I)$ là kích thước khối | $\dim \ker$ là SỐ LƯỢNG khối; kích thước do dãy lũy thừa quy định |
| 4 | Tính sai đạo hàm khi áp dụng $f(A)$ | Quên giai thừa ở mẫu số | Phần tử thứ $j$ chia cho $(j-1)!$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A \in M_3(\mathbb{R})$ thỏa mãn $A^3 = 0$ và $A^2 \neq 0$.
> 1. Chứng minh ma trận $I + A$ có căn bậc hai, tức là tồn tại ma trận $B \in M_3(\mathbb{R})$ sao cho $B^2 = I + A$.
> 2. Tìm biểu thức tường minh của $B$ theo các lũy thừa của $A$.
> 
> **Lời giải**:
> 1. Vì $A^3 = 0$ và $A^2 \neq 0$, chỉ số lũy linh của $A$ bằng 3.
>    Do đó ma trận $A$ chỉ có một giá trị riêng duy nhất là $\lambda = 0$, và dạng chuẩn tắc Jordan của $A$ gồm duy nhất một khối Jordan cấp 3: $J = J_3(0)$.
> 2. Xét hàm số thực $f(x) = \sqrt{1 + x} = (1 + x)^{1/2}$ xác định trong lân cận điểm $x = 0$.
>    Vì $f(x)$ là hàm giải tích tại điểm $x = 0$, ta có khai triển Taylor quanh $x = 0$:
>    $$ f(x) = 1 + \frac{1}{2} x - \frac{1}{8} x^2 + \frac{1}{16} x^3 - \dots $$
> 3. Vì $A^3 = 0$, chuỗi Taylor tác động lên ma trận $A$ sẽ dừng chính xác sau số hạng bậc 2:
>    $$ B = f(A) = I + \frac{1}{2} A - \frac{1}{8} A^2 $$
> 4. Kiểm tra trực tiếp bình phương của ma trận $B$:
>    $$ B^2 = \left( I + \frac{1}{2} A - \frac{1}{8} A^2 \right)^2 $$
>    Khai triển tích và chú ý rằng $A^k = 0$ với mọi $k \ge 3$:
>    $$ B^2 = I^2 + 2 I \left( \frac{1}{2} A - \frac{1}{8} A^2 \right) + \left( \frac{1}{2} A - \frac{1}{8} A^2 \right)^2 $$
>    $$ = I + A - \frac{1}{4} A^2 + \left( \frac{1}{4} A^2 - \frac{1}{8} A^3 + \frac{1}{64} A^4 \right) $$
>    $$ = I + A - \frac{1}{4} A^2 + \frac{1}{4} A^2 + 0 = I + A $$
> 5. **Kết luận**:
>    Tồn tại ma trận $B = I + \frac{1}{2} A - \frac{1}{8} A^2 \in M_3(\mathbb{R})$ thỏa mãn $B^2 = I + A$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Jordan-Form]]
- **Chuyên đề Dạng chuẩn Hữu tỷ**: [[Pattern-DS-Rational-Canonical]]
- **Chuyên đề Định lý Phổ**: [[Pattern-DS-Spectral-Theorem]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]