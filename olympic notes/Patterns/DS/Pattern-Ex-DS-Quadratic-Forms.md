---
title: "[Pattern-Ex] Dạng toàn phương - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/khoang-gian-vector
aliases:
  - "[Pattern-Ex] Dạng toàn phương"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Quadratic-Forms]]"
  - "[[Pattern-DS-Spectral-Theorem]]"
priority: core
study_status: todo
---

# 🎯 DẠNG TOÀN PHƯƠNG - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Dạng toàn phương / Tiêu chuẩn Sylvester / Phân tích Cholesky trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | `bai giang dai so - KTQD.pdf` | Hoàn thiện bình phương Gauss-Lagrange | [[olympic notes/tong hop bai giang/pdf_sources/bai giang dai so - KTQD.pdf#page=30\|bai giang dai so - KTQD.pdf]] | 30 | ⭐⭐ | | | Đưa về dạng chính tắc và tính quán tính $(p,q,r)$ |
| 2 | `bai giang dai so - KTQD.pdf` | Chéo hóa trực giao dạng toàn phương | [[olympic notes/tong hop bai giang/pdf_sources/bai giang dai so - KTQD.pdf#page=32\|bai giang dai so - KTQD.pdf]] | 32 | ⭐⭐⭐ | | | Tìm ma trận trực giao $P \in O(2)$ |
| 3 | Kỷ yếu 2023 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=10\|OTSV2023_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Tiêu chuẩn Sylvester xét dấu dạng toàn phương |
| 4 | Kỷ yếu 2022 | ĐS Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=16\|OTSV2022_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Ma trận tam đối xứng $A = \text{tridiag}(2, 1, 2)$ |
| 5 | Kỷ yếu 2019 | ĐS Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=12\|OTSV2019_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Phân tích Cholesky $A = L L^T$ |
| 6 | Kỷ yếu 2018 | ĐS Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=10\|OTSV2018_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Dạng toàn phương $Q(x) = \sum_{i<j} x_i x_j$ |
| 7 | DS 2026 Tuần 2 | Tìm tham số để $Q$ xác định dương | *(Chưa có PDF: `Đại trên lớp tuần 2 (Symmetric).pdf`)* | 8 | ⭐⭐ | | | Hệ bất phương trình định thức góc $\Delta_k > 0$ |
| 8 | Tuyển tập OLP | Cực trị thương số Rayleigh trên mặt cầu | Tuyển chọn OLP | - | ⭐⭐⭐ | | | $\max_{\|x\|=1} x^T A x = \lambda_{\max}$ |
| 9 | Tuyển tập OLP | Chéo hóa đồng thời hai dạng toàn phương | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Đưa $A \to I$ và $B \to \Lambda$ |
| 10 | Chuyên sâu | Bất đẳng thức Hadamard qua Cholesky | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | $\det(A) \le \prod a_{ii}$ cho ma trận xác định dương |
| 11 | Berkeley | Điều kiện xác định dương cho ma trận ba đường chéo | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | IMC | Đồng thời chéo hóa hai dạng toàn phương ($A \succ 0$) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Prasolov | Bất đẳng thức vết cho hai ma trận nửa xác định dương | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2015 | Định lý Schur về tích Hadamard $A \circ B \succeq 0$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam | Tính xác định dương của ma trận Hilbert | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | OLP | Định lý đơn điệu trị riêng Weyl từ Courant-Fischer | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Hoàn thiện bình phương Gauss-Lagrange (`bai giang dai so - KTQD.pdf`)
**Đề bài**: Cho dạng toàn phương trên $\mathbb{R}^3$:
$$ Q(x_1, x_2, x_3) = x_1^2 + 2x_2^2 + 3x_3^2 + 4x_1 x_2 + 2x_1 x_3 + 6x_2 x_3 $$
Đưa $Q$ về dạng chính tắc bằng phương pháp Gauss-Lagrange và xác định bộ ba chỉ số quán tính $(p, q, r)$.

> [!hint]- Hướng dẫn
> 1. Gom tất cả các số hạng chứa biến $x_1$:
>    $$ x_1^2 + 2x_1(2x_2 + x_3) = (x_1 + 2x_2 + x_3)^2 - (2x_2 + x_3)^2 $$
> 2. Thay vào biểu thức $Q$:
>    $$ Q = (x_1 + 2x_2 + x_3)^2 - (4x_2^2 + 4x_2 x_3 + x_3^2) + 2x_2^2 + 3x_3^2 + 6x_2 x_3 $$
>    $$ = (x_1 + 2x_2 + x_3)^2 - 2x_2^2 + 2x_2 x_3 + 2x_3^2 $$
> 3. Gom các số hạng chứa biến $x_2$:
>    $$ -2x_2^2 + 2x_2 x_3 = -2\left( x_2^2 - x_2 x_3 + \frac{1}{4}x_3^2 \right) + \frac{1}{2}x_3^2 = -2\left( x_2 - \frac{1}{2}x_3 \right)^2 + \frac{1}{2}x_3^2 $$
> 4. Kết hợp các số hạng chứa biến $x_3$:
>    $$ \frac{1}{2}x_3^2 + 2x_3^2 = \frac{5}{2}x_3^2 $$
> 5. Đặt phép đổi biến tuyến tính:
>    $$ \begin{cases} y_1 = x_1 + 2x_2 + x_3 \\ y_2 = x_2 - \frac{1}{2}x_3 \\ y_3 = x_3 \end{cases} $$
>    Ma trận chuyển cơ sở là tam giác trên có định thức bằng 1, do đó đây là phép đổi biến khả nghịch.
> 6. Dạng chính tắc thu được:
>    $$ Q = y_1^2 - 2y_2^2 + \frac{5}{2}y_3^2 $$
> 7. **Kết luận**:
>    Bộ ba chỉ số quán tính: $(p, q, r) = (2, 1, 0)$ (2 hệ số dương, 1 hệ số âm, 0 hệ số triệt tiêu).
>    Dạng toàn phương là **không xác định (indefinite)**.

### Bài 2: Chéo hóa trực giao dạng toàn phương (`bai giang dai so - KTQD.pdf`)
**Đề bài**: Tìm một cơ sở trực chuẩn của $\mathbb{R}^2$ làm chéo hóa dạng toàn phương $Q(x_1, x_2) = 2x_1^2 + 2x_1 x_2 + 2x_2^2$.

> [!hint]- Hướng dẫn
> 1. Ma trận đối xứng liên kết:
>    $$ A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} $$
> 2. Tìm đa thức đặc trưng và giá trị riêng:
>    $$ \det(\lambda I - A) = \begin{vmatrix} \lambda - 2 & -1 \\ -1 & \lambda - 2 \end{vmatrix} = (\lambda - 2)^2 - 1 = \lambda^2 - 4\lambda + 3 = (\lambda - 1)(\lambda - 3) $$
>    Các giá trị riêng: $\lambda_1 = 1, \lambda_2 = 3$.
> 3. Tìm các vector riêng tương ứng:
>    - Với $\lambda_1 = 1$: $(A - I)v = 0 \iff \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = 0 \implies x_1 + x_2 = 0$.
>      Vector riêng chuẩn hóa: $u_1 = \frac{1}{\sqrt{2}} (1, -1)^T$.
>    - Với $\lambda_2 = 3$: $(A - 3I)v = 0 \iff \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = 0 \implies x_1 - x_2 = 0$.
>      Vector riêng chuẩn hóa: $u_2 = \frac{1}{\sqrt{2}} (1, 1)^T$.
> 4. Ma trận trực giao $P = [u_1 \mid u_2]$:
>    $$ P = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix} \in O(2) $$
> 5. Đổi biến trực giao $x = P y$:
>    $$ Q(x) = y_1^2 + 3y_2^2 $$
>    Cơ sở trực chuẩn cần tìm là $\left\{ \frac{1}{\sqrt{2}}(1, -1)^T, \frac{1}{\sqrt{2}}(1, 1)^T \right\}$.

### Bài 3: Tiêu chuẩn Sylvester xét dấu dạng toàn phương (Kỷ yếu 2023 ĐS Bảng A C2)
**Đề bài**: Xét dấu của dạng toàn phương trên $\mathbb{R}^3$:
$$ Q(x, y, z) = 2x^2 + 3y^2 + 6z^2 + 2xy + 4xz + 6yz $$

> [!hint]- Hướng dẫn
> 1. Ma trận đối xứng $A$:
>    $$ A = \begin{pmatrix} 2 & 1 & 2 \\ 1 & 3 & 3 \\ 2 & 3 & 6 \end{pmatrix} $$
> 2. Tính các định thức con chính góc $\Delta_1, \Delta_2, \Delta_3$:
>    - $\Delta_1 = 2 > 0$.
>    - $\Delta_2 = \begin{vmatrix} 2 & 1 \\ 1 & 3 \end{vmatrix} = 6 - 1 = 5 > 0$.
>    - $\Delta_3 = \det(A)$: Khai triển theo dòng 1:
>      $$ \det(A) = 2(18 - 9) - 1(6 - 6) + 2(3 - 6) = 2(9) - 0 + 2(-3) = 18 - 6 = 12 > 0 $$
> 3. Áp dụng Tiêu chuẩn Sylvester:
>    Vì tất cả các định thức con chính góc đều thực sự dương ($\Delta_1 = 2 > 0, \Delta_2 = 5 > 0, \Delta_3 = 12 > 0$), ma trận $A$ là **xác định dương**.
> 4. **Kết luận**:
>    Dạng toàn phương $Q$ là xác định dương ($Q(x, y, z) > 0$ với mọi $(x, y, z) \neq (0, 0, 0)$).

### Bài 5: Phân tích Cholesky ma trận cấp 3 (Kỷ yếu 2019 ĐS Bảng A C3)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 4 & 2 & 2 \\ 2 & 5 & 3 \\ 2 & 3 & 6 \end{pmatrix}$.
1. Chứng minh $A$ xác định dương.
2. Tìm ma trận tam giác dưới $L$ có đường chéo dương sao cho $A = L L^T$.

> [!hint]- Hướng dẫn
> 1. Kiểm tra xác định dương:
>    - $\Delta_1 = 4 > 0$.
>    - $\Delta_2 = 4(5) - 4 = 16 > 0$.
>    - $\Delta_3 = \det(A) = 4(30 - 9) - 2(12 - 6) + 2(6 - 10) = 4(21) - 2(6) + 2(-4) = 84 - 12 - 8 = 64 > 0$.
>    Do đó $A$ xác định dương, đảm bảo tồn tại duy nhất phân tích Cholesky.
> 2. Gọi $L = \begin{pmatrix} l_{11} & 0 & 0 \\ l_{21} & l_{22} & 0 \\ l_{31} & l_{32} & l_{33} \end{pmatrix}$. Tính từng phần tử:
>    - Cột 1:
>      $$ l_{11} = \sqrt{a_{11}} = \sqrt{4} = 2 $$
>      $$ l_{21} = \frac{a_{21}}{l_{11}} = \frac{2}{2} = 1 $$
>      $$ l_{31} = \frac{a_{31}}{l_{11}} = \frac{2}{2} = 1 $$
>    - Cột 2:
>      $$ l_{22} = \sqrt{a_{22} - l_{21}^2} = \sqrt{5 - 1^2} = \sqrt{4} = 2 $$
>      $$ l_{32} = \frac{a_{32} - l_{31} l_{21}}{l_{22}} = \frac{3 - (1)(1)}{2} = \frac{2}{2} = 1 $$
>    - Cột 3:
>      $$ l_{33} = \sqrt{a_{33} - l_{31}^2 - l_{32}^2} = \sqrt{6 - 1^2 - 1^2} = \sqrt{4} = 2 $$
> 3. **Kết luận**:
>    $$ L = \begin{pmatrix} 2 & 0 & 0 \\ 1 & 2 & 0 \\ 1 & 1 & 2 \end{pmatrix} $$
>    Kiểm tra: $\det(A) = (\det(L))^2 = (2 \times 2 \times 2)^2 = 8^2 = 64$ (khớp hoàn toàn).

### Bài 6: Khảo sát $Q(x) = \sum_{1 \le i < j \le n} x_i x_j$ (Kỷ yếu 2018 ĐS Bảng B C1)
**Đề bài**: Cho dạng toàn phương trên $\mathbb{R}^n$ ($n \ge 2$):
$$ Q(x_1, \dots, x_n) = \sum_{1 \le i < j \le n} x_i x_j $$
Tìm các giá trị riêng của ma trận liên kết và xác định bộ ba chỉ số quán tính $(p, q, r)$.

> [!hint]- Hướng dẫn
> 1. Nhận xét đại số:
>    $$ \left( \sum_{i=1}^n x_i \right)^2 = \sum_{i=1}^n x_i^2 + 2 \sum_{1 \le i < j \le n} x_i x_j $$
>    $$ \implies Q(x) = \frac{1}{2} \left[ \left( \sum_{i=1}^n x_i \right)^2 - \sum_{i=1}^n x_i^2 \right] $$
> 2. Ma trận liên kết $A$:
>    $$ A = \frac{1}{2} (J_n - I_n) $$
>    trong đó $J_n$ là ma trận toàn số 1 cấp $n$.
> 3. Tìm các giá trị riêng của $J_n$:
>    - Ma trận $J_n$ có hạng bằng 1, do đó giá trị riêng 0 có bội số hình học $n - 1$.
>    - Vết của ma trận: $\text{tr}(J_n) = n$, nên giá trị riêng còn lại là $\lambda = n$ (bội 1).
> 4. Tìm các giá trị riêng của $A = \frac{1}{2}(J_n - I_n)$:
>    - Ứng với $\lambda = n$: $\mu_1 = \frac{1}{2}(n - 1)$ (bội số đại số 1).
>    - Ứng với $\lambda = 0$: $\mu_2 = \frac{1}{2}(0 - 1) = -\frac{1}{2}$ (bội số đại số $n - 1$).
> 5. Bộ ba chỉ số quán tính:
>    - Số giá trị riêng dương ($n \ge 2 \implies \frac{n-1}{2} > 0$): $p = 1$.
>    - Số giá trị riêng âm ($-\frac{1}{2} < 0$): $q = n - 1$.
>    - Số giá trị riêng bằng 0: $r = 0$.
>    $$ (p, q, r) = (1, n - 1, 0) $$
> 6. **Dạng chính tắc**:
>    $$ Q(y) = \frac{n-1}{2} y_1^2 - \frac{1}{2} \sum_{i=2}^n y_i^2 $$

### Bài 9: Chéo hóa đồng thời hai dạng toàn phương (Tuyển tập OLP)
**Đề bài**: Cho hai dạng toàn phương trên $\mathbb{R}^2$:
$$ Q_1(x) = x_1^2 + 2x_2^2, \qquad Q_2(x) = 2x_1^2 + 2x_1 x_2 + 3x_2^2 $$
Tìm ma trận khả nghịch $C \in GL_2(\mathbb{R})$ làm chéo hóa đồng thời cả hai dạng toàn phương.

> [!hint]- Hướng dẫn
> 1. Ma trận liên kết:
>    $$ A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}, \qquad B = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix} $$
>    $A$ là ma trận đường chéo xác định dương ($A \succ 0$).
> 2. Bước 1: Chuẩn hóa $A$ về đơn vị bằng phép đổi biến $x = A^{-1/2} y$:
>    $$ A^{1/2} = \begin{pmatrix} 1 & 0 \\ 0 & \sqrt{2} \end{pmatrix} \implies A^{-1/2} = \begin{pmatrix} 1 & 0 \\ 0 & \frac{1}{\sqrt{2}} \end{pmatrix} $$
>    Khi đó $(A^{-1/2})^T A A^{-1/2} = I_2$.
> 3. Biến đổi ma trận $B$ qua $A^{-1/2}$:
>    $$ B' = (A^{-1/2})^T B A^{-1/2} = \begin{pmatrix} 1 & 0 \\ 0 & \frac{1}{\sqrt{2}} \end{pmatrix} \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & \frac{1}{\sqrt{2}} \end{pmatrix} = \begin{pmatrix} 2 & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{3}{2} \end{pmatrix} $$
> 4. Bước 2: Chéo hóa trực giao ma trận đối xứng $B'$:
>    $$ \det(\mu I - B') = \begin{vmatrix} \mu - 2 & -\frac{1}{\sqrt{2}} \\ -\frac{1}{\sqrt{2}} & \mu - \frac{3}{2} \end{vmatrix} = (\mu - 2)\left(\mu - \frac{3}{2}\right) - \frac{1}{2} = \mu^2 - \frac{7}{2}\mu + \frac{5}{2} = 0 $$
>    $$ 2\mu^2 - 7\mu + 5 = (2\mu - 5)(\mu - 1) = 0 \implies \mu_1 = 1, \quad \mu_2 = \frac{5}{2} $$
> 5. Tìm các vector riêng trực chuẩn của $B'$:
>    - Với $\mu_1 = 1$: $(B' - I)u = 0 \implies \begin{pmatrix} 1 & \frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{2} \end{pmatrix} \begin{pmatrix} u_1 \\ u_2 \end{pmatrix} = 0 \implies u_1 + \frac{1}{\sqrt{2}}u_2 = 0$.
>      Chọn $u = (-\frac{1}{\sqrt{3}}, \sqrt{\frac{2}{3}})^T$.
>    - Với $\mu_2 = \frac{5}{2}$: $(B' - \frac{5}{2}I)u = 0 \implies -\frac{1}{2}u_1 + \frac{1}{\sqrt{2}}u_2 = 0 \implies u_1 = \sqrt{2}u_2$.
>      Chọn $u = (\sqrt{\frac{2}{3}}, \frac{1}{\sqrt{3}})^T$.
>    Ma trận trực giao: $Q = \begin{pmatrix} -\frac{1}{\sqrt{3}} & \sqrt{\frac{2}{3}} \\ \sqrt{\frac{2}{3}} & \frac{1}{\sqrt{3}} \end{pmatrix} \in O(2)$.
> 6. Bước 3: Ghép thành ma trận biến đổi tổng quát $C = A^{-1/2} Q$:
>    $$ C = \begin{pmatrix} 1 & 0 \\ 0 & \frac{1}{\sqrt{2}} \end{pmatrix} \begin{pmatrix} -\frac{1}{\sqrt{3}} & \sqrt{\frac{2}{3}} \\ \sqrt{\frac{2}{3}} & \frac{1}{\sqrt{3}} \end{pmatrix} = \begin{pmatrix} -\frac{1}{\sqrt{3}} & \sqrt{\frac{2}{3}} \\ \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{6}} \end{pmatrix} $$
> 7. Thử lại:
>    $$ C^T A C = I_2, \qquad C^T B C = \begin{pmatrix} 1 & 0 \\ 0 & \frac{5}{2} \end{pmatrix} $$
>
---

---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, PRASOLOV & BERKELEY)

### Bài 11 (⭐⭐⭐ — Berkeley): Điều kiện xác định dương cho ma trận ba đường chéo
**Đề bài**: Tìm tất cả $a \in \mathbb{R}$ để $Q(x_1, \dots, x_n) = \sum_{i=1}^n x_i^2 + 2a \sum_{i=1}^{n-1} x_i x_{i+1}$ xác định dương trên $\mathbb{R}^n$.

> [!hint]- Hướng dẫn
> 1. Ma trận của $Q$ là ma trận Toeplitz ba đường chéo $T_n(1, a, a)$, có các trị riêng $\lambda_k = 1 + 2a\cos\frac{k\pi}{n+1}$ ($k = 1, \dots, n$).
> 2. $Q \succ 0 \iff 1 - 2|a|\cos\frac{\pi}{n+1} > 0 \iff |a| < \frac{1}{2\cos\left(\frac{\pi}{n+1}\right)}$.

### Bài 12 (⭐⭐⭐ — IMC): Đồng thời chéo hóa hai dạng toàn phương ($A \succ 0$)
**Đề bài**: Cho $A, B \in M_n(\mathbb{R})$ đối xứng với $A \succ 0$. Chứng minh tồn tại $P \in GL_n(\mathbb{R})$ sao cho $P^T A P = I_n$ và $P^T B P$ là ma trận đường chéo.

> [!hint]- Hướng dẫn
> 1. Đặt $C = A^{-1/2} B A^{-1/2}$ (đối xứng thực). Chéo hóa trực giao $Q^T C Q = D$.
> 2. Chọn $P = A^{-1/2} Q$: khi đó $P^T A P = I_n$ và $P^T B P = D$.

### Bài 13 (⭐⭐⭐ — Prasolov): Bất đẳng thức vết cho hai ma trận nửa xác định dương
**Đề bài**: Cho $A, B \in M_n(\mathbb{R})$ đối xứng, $A \succeq 0, B \succeq 0$. Chứng minh $0 \le \operatorname{tr}(AB) \le \operatorname{tr}(A)\operatorname{tr}(B)$.

> [!hint]- Hướng dẫn
> 1. $\operatorname{tr}(AB) = \operatorname{tr}(A^{1/2} B A^{1/2}) \ge 0$ vì $A^{1/2} B A^{1/2} \succeq 0$.
> 2. Chéo hóa $A = Q \operatorname{diag}(\lambda_i) Q^T$, đặt $\tilde{B} = Q^T B Q \succeq 0$ ($\tilde{b}_{ii} \ge 0$): $\operatorname{tr}(AB) = \sum \lambda_i \tilde{b}_{ii} \le (\sum \lambda_i)(\sum \tilde{b}_{jj}) = \operatorname{tr}(A)\operatorname{tr}(B)$.

### Bài 14 (⭐⭐⭐⭐ — IMC 2015): Định lý Schur về tích Hadamard $A \circ B \succeq 0$
**Đề bài**: Cho $A, B \in M_n(\mathbb{R})$ đối xứng nửa xác định dương. Chứng minh tích Hadamard $A \circ B = (a_{ij}b_{ij})$ cũng nửa xác định dương.

> [!hint]- Hướng dẫn
> 1. Phân tích phổ $A = \sum_{k=1}^n \lambda_k u_k u_k^T$ ($\lambda_k \ge 0$).
> 2. Với mọi $x \in \mathbb{R}^n$, đặt $y_k = x \circ u_k$. Khi đó $x^T(A \circ B)x = \sum_{k=1}^n \lambda_k (y_k^T B y_k) \ge 0$.

### Bài 15 (⭐⭐⭐ — Putnam): Tính xác định dương của ma trận Hilbert
**Đề bài**: Chứng minh $\sum_{i,j=1}^n \frac{x_i x_j}{i+j-1} > 0$ với mọi vector $x \in \mathbb{R}^n \setminus \{0\}$.

> [!hint]- Hướng dẫn
> 1. Viết $\frac{1}{i+j-1} = \int_0^1 t^{i+j-2}\,dt$.
> 2. Suy ra $\sum_{i,j} \frac{x_i x_j}{i+j-1} = \int_0^1 \left(\sum_{i=1}^n x_i t^{i-1}\right)^2 dt > 0$ vì đa thức khác $0$ không thể triệt tiêu trên $[0, 1]$.

### Bài 16 (⭐⭐⭐⭐ — OLP): Định lý đơn điệu trị riêng Weyl từ Courant-Fischer
**Đề bài**: Cho $A, B \in M_n(\mathbb{R})$ đối xứng với $B \succeq 0$. Chứng minh $\lambda_k(A + B) \ge \lambda_k(A)$ với mọi $k = 1, \dots, n$.

> [!hint]- Hướng dẫn
> 1. Áp dụng nguyên lý Min-Max Courant-Fischer: $\lambda_k(M) = \max_{\dim V = k} \min_{x \in V, \|x\|=1} x^T M x$.
> 2. Vì $x^T(A+B)x \ge x^T A x$ với mọi $x$, lấy $\min$ rồi $\max$ hai vế suy ra đpcm.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Đưa về dạng chính tắc** | Phương pháp Gauss-Lagrange | Hoàn thiện bình phương liên tiếp theo từng biến |
| **Chéo hóa trực chuẩn** | Định lý Phổ thực | Tìm giá trị riêng và trực chuẩn hóa Gram-Schmidt |
| **Xét dấu theo tham số** | Tiêu chuẩn Sylvester | Giải hệ bất phương trình $\Delta_k(m) > 0$ |
| **Phân tích Cholesky** | $A = L L^T$ | Tính đệ quy các phần tử $l_{ii} = \sqrt{\dots}$ và $l_{ji}$ |
| **Dạng toàn phương trên $J_n$** | Phổ ma trận toàn số 1 | Biến đổi về $\frac{1}{2}(J_n - I_n)$ |
| **Chéo hóa đồng thời** | Tách căn $A^{-1/2}$ kết hợp chéo hóa | Đưa một dạng về $I$, dạng còn lại về đường chéo |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 5 | | | | | | |
| Bài 6 | | | | | | |
| Bài 9 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Lập ma trận đối xứng quên chia đôi hệ số tích chéo | Quên $2a_{ij} x_i x_j$ | Hệ số $a_{ij} = \frac{1}{2} \times$ (hệ số $x_i x_j$) |
| 2 | Áp dụng Sylvester cho bán xác định chỉ với định thức góc | Nhầm tính chất $\Delta_k \ge 0$ | Bán xác định bắt buộc TẤT CẢ các định thức con chính $\ge 0$ |
| 3 | Âm xác định kiểm tra toàn bộ $\Delta_k < 0$ | Nhầm quy luật đổi dấu | Bắt buộc đổi dấu xen kẽ: $\Delta_1 < 0, \Delta_2 > 0, \Delta_3 < 0, \dots$ |
| 4 | Nhầm ma trận Cholesky là tam giác trên | Viết $A = U^T U$ | Chuẩn Cholesky: $A = L L^T$ với $L$ tam giác dưới |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A \in M_n(\mathbb{R})$ là đối xứng thực xác định dương ($A \succ 0$). Chứng minh rằng với mọi ma trận $B \in M_{n \times k}(\mathbb{R})$ có hạng $\text{rank}(B) = k$, ma trận $M = B^T A B \in M_k(\mathbb{R})$ cũng là ma trận xác định dương ($M \succ 0$).
> 
> **Lời giải**:
> 1. Xét tính đối xứng của ma trận $M$:
>    $$ M^T = (B^T A B)^T = B^T A^T (B^T)^T = B^T A B = M $$
>    (vì $A$ là ma trận đối xứng thực, $A^T = A$). Do đó $M \in M_k(\mathbb{R})$ là ma trận đối xứng thực.
> 2. Xét dạng toàn phương liên kết với ma trận $M$ trên $\mathbb{R}^k$:
>    Với mọi vector $y \in \mathbb{R}^k$ với $y \neq 0$, ta tính:
>    $$ y^T M y = y^T (B^T A B) y = (B y)^T A (B y) $$
> 3. Đặt $x = B y \in \mathbb{R}^n$.
>    - Giả sử $x = 0$, tức là $B y = 0$.
>    - Điều này có nghĩa là $y \in \ker(B)$.
>    - Tuy nhiên, theo giả thiết ma trận $B$ có kích thước $n \times k$ và có hạng $\text{rank}(B) = k$.
>    - Theo định lý về số chiều hạch:
>      $$ \dim \ker(B) = k - \text{rank}(B) = k - k = 0 $$
>    - Do đó $\ker(B) = \{0\}$.
>    - Vì $y \neq 0$, ta bắt buộc phải có:
>      $$ x = B y \neq 0 \in \mathbb{R}^n $$
> 4. Vì $A \in M_n(\mathbb{R})$ là ma trận xác định dương ($A \succ 0$) và $x \neq 0$, theo định nghĩa của ma trận xác định dương:
>    $$ x^T A x > 0 $$
> 5. Do đó:
>    $$ y^T M y = (B y)^T A (B y) = x^T A x > 0 \quad (\forall y \in \mathbb{R}^k, y \neq 0) $$
> 6. **Kết luận**:
>    Ma trận $M = B^T A B$ là xác định dương ($M \succ 0$).

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Quadratic-Forms]]
- **Chuyên đề Định lý Phổ**: [[Pattern-DS-Spectral-Theorem]]
- **Chuyên đề Bất đẳng thức Ma trận**: [[Pattern-DS-Rank-Inequalities]]
- **MOC Đại số**: [[02-MOC-Dai-So#2️⃣ KHÔNG GIAN VECTOR & BIẾN ĐỔI TUYẾN TÍNH (Nâng cao - Cốt lõi)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]