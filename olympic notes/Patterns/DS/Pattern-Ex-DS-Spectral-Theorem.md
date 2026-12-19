---
title: "[Pattern-Ex] Định lý Phổ - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern-Ex] Định lý phổ"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Spectral-Theorem]]"
  - "[[Pattern-DS-Quadratic-Forms]]"
priority: core
study_status: todo
---

# 🎯 ĐỊNH LÝ PHỔ - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Định lý phổ / SVD / Thương số Rayleigh trong 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | DS 2026 Tuần 2 | Chéo hóa trực giao ma trận đối xứng | *(Chưa có PDF: `Đại trên lớp tuần 2 (Symmetric).pdf`)* | 5 | ⭐⭐ | | | Ma trận đối xứng cấp 3 có giá trị riêng bội |
| 2 | DS 2026 Tuần 2 | Khai triển giá trị kỳ dị (SVD) | *(Chưa có PDF: `Đại trên lớp tuần 2 (Symmetric).pdf`)* | 6 | ⭐⭐⭐ | | | SVD của ma trận chữ nhật $3 \times 2$ |
| 3 | Kỷ yếu 2023 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=10\|OTSV2023_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Cực trị thương số Rayleigh và khoảng cách phổ |
| 4 | Kỷ yếu 2022 | ĐS Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=18\|OTSV2022_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Ma trận xác định dương theo tiêu chuẩn Sylvester |
| 5 | Kỷ yếu 2019 | ĐS Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=12\|OTSV2019_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Chéo hóa unita ma trận chuẩn tắc phức |
| 6 | Kỷ yếu 2018 | ĐS Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=10\|OTSV2018_Ky_yeu.pdf]] | 10 | ⭐⭐ | | | Chéo hóa trực giao ma trận circulant đối xứng |
| 7 | Tuyển tập OLP | SVD ma trận đối xứng cấp 2 | Tuyển chọn OLP | - | ⭐⭐ | | | Mối quan hệ giữa giá trị kỳ dị và giá trị riêng |
| 8 | Nâng cao OLP | Giả nghịch đảo Moore-Penrose | Tuyển tập OLP | - | ⭐⭐⭐ | | | Tính $A^+ = V \Sigma^+ U^T$ và 4 hệ thức Penrose |
| 9 | Nâng cao OLP | Chuẩn ma trận từ SVD | Tuyển tập OLP | - | ⭐⭐ | | | Chuẩn phổ $\|A\|_2 = \sigma_1$ và chuẩn Frobenius |
| 10 | Chuyên sâu | Định lý Courant-Fischer Min-Max | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Đánh giá giá trị riêng của tổng ma trận đối xứng |
| 11 | Berkeley | Phân tích cực (Polar Decomposition) của ma trận khả nghịch | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam | Đặc trưng ma trận chuẩn tắc $A^* A = A A^*$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | IMC | Định lý trục quay Euler trong không gian lẻ chiều | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Putnam / IMC | Bất đẳng thức Schur $\sum /\lambda_k/^2 \le \/A\/_F^2$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley | Đồng thời chéo hóa trực giao hai ma trận đối xứng giao hoán | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | IMC 2019 | Phổ và định thức của ma trận phản đối xứng thực | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Chéo hóa trực giao ma trận có nghiệm bội (DS 2026 Tuần 2)
**Đề bài**: Cho ma trận đối xứng thực $A = \begin{pmatrix} 3 & 1 & 1 \\ 1 & 3 & 1 \\ 1 & 1 & 3 \end{pmatrix}$. Tìm ma trận trực giao $Q$ và ma trận đường chéo $\Lambda$ sao cho $A = Q \Lambda Q^T$.

> [!hint]- Hướng dẫn
> 1. Đa thức đặc trưng:
>    $$ \chi_A(\lambda) = \det(\lambda I - A) = \begin{vmatrix} \lambda-3 & -1 & -1 \\ -1 & \lambda-3 & -1 \\ -1 & -1 & \lambda-3 \end{vmatrix} $$
>    Cộng tất cả các dòng vào dòng 1: $(\lambda - 5, \lambda - 5, \lambda - 5)$. Đặt $(\lambda - 5)$ ra ngoài:
>    $$ \chi_A(\lambda) = (\lambda - 5) \begin{vmatrix} 1 & 1 & 1 \\ -1 & \lambda-3 & -1 \\ -1 & -1 & \lambda-3 \end{vmatrix} = (\lambda - 5)(\lambda - 2)^2 $$
>    Các giá trị riêng: $\lambda_1 = 5$ (đơn), $\lambda_2 = \lambda_3 = 2$ (bội 2).
> 2. Không gian riêng ứng với $\lambda_1 = 5$:
>    $$ (A - 5I)x = 0 \iff \begin{pmatrix} -2 & 1 & 1 \\ 1 & -2 & 1 \\ 1 & 1 & -2 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = 0 \implies x_1 = x_2 = x_3 $$
>    Vector riêng trực chuẩn: $q_1 = \frac{1}{\sqrt{3}} (1, 1, 1)^T$.
> 3. Không gian riêng ứng với $\lambda_2 = 2$:
>    $$ (A - 2I)x = 0 \iff x_1 + x_2 + x_3 = 0 $$
>    Đây là mặt phẳng trực giao với $(1, 1, 1)^T$. Chọn cơ sở bất kỳ: $v_2 = (1, -1, 0)^T$ và $v_3 = (1, 0, -1)^T$.
> 4. **Trực chuẩn hóa Gram-Schmidt**:
>    - $u_2 = v_2 = (1, -1, 0)^T \implies q_2 = \frac{1}{\sqrt{2}} (1, -1, 0)^T$.
>    - $u_3 = v_3 - \frac{v_3 \cdot u_2}{\|u_2\|^2} u_2 = (1, 0, -1)^T - \frac{1}{2} (1, -1, 0)^T = \left(\frac{1}{2}, \frac{1}{2}, -1\right)^T$.
>    - Chuẩn hóa: $q_3 = \frac{1}{\sqrt{6}} (1, 1, -2)^T$.
> 5. **Kết luận**:
>    $$ Q = \begin{pmatrix} \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & 0 & -\frac{2}{\sqrt{6}} \end{pmatrix}, \qquad \Lambda = \begin{pmatrix} 5 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix} $$

### Bài 2: Khai triển SVD của ma trận chữ nhật (DS 2026 Tuần 2)
**Đề bài**: Tìm khai triển SVD của ma trận $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \\ -1 & 1 \end{pmatrix}$.

> [!hint]- Hướng dẫn
> 1. Tính ma trận đối xứng $A^T A \in M_2(\mathbb{R})$:
>    $$ A^T A = \begin{pmatrix} 1 & 0 & -1 \\ 1 & 1 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 0 & 1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} $$
> 2. Các giá trị riêng của $A^T A$: $\lambda_1 = 3, \lambda_2 = 2$.
>    Các giá trị kỳ dị (sắp xếp giảm dần):
>    $$ \sigma_1 = \sqrt{3}, \qquad \sigma_2 = \sqrt{2} $$
> 3. Ma trận $\Sigma \in M_{3 \times 2}(\mathbb{R})$:
>    $$ \Sigma = \begin{pmatrix} \sqrt{3} & 0 \\ 0 & \sqrt{2} \\ 0 & 0 \end{pmatrix} $$
> 4. Các vector kỳ dị phải (vector riêng trực chuẩn của $A^T A$):
>    Vì $A^T A$ đã là ma trận đường chéo, vector riêng ứng với $\lambda_1 = 3$ là $v_1 = (0, 1)^T$, ứng với $\lambda_2 = 2$ là $v_2 = (1, 0)^T$.
>    $$ V = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} $$
> 5. Các vector kỳ dị trái $u_1, u_2 \in \mathbb{R}^3$:
>    $$ u_1 = \frac{1}{\sigma_1} A v_1 = \frac{1}{\sqrt{3}} \begin{pmatrix} 1 & 1 \\ 0 & 1 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 0 \\ 1 \end{pmatrix} = \frac{1}{\sqrt{3}} \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} $$
>    $$ u_2 = \frac{1}{\sigma_2} A v_2 = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 & 1 \\ 0 & 1 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix} $$
> 6. Tìm vector trực chuẩn $u_3$ bổ sung cho không gian $\mathbb{R}^3$ ($u_3 \perp u_1, u_2$):
>    Tích có hướng: $u_1 \times u_2 = \frac{1}{\sqrt{6}} (-1, 2, -1)^T \implies u_3 = \frac{1}{\sqrt{6}} (-1, 2, -1)^T$.
> 7. Ghép thành ma trận trực giao $U \in O(3)$:
>    $$ U = \begin{pmatrix} \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & 0 & \frac{2}{\sqrt{6}} \\ \frac{1}{\sqrt{3}} & -\frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{6}} \end{pmatrix} $$
> 8. Kiểm tra lại đẳng thức $A = U \Sigma V^T$.

### Bài 3: Cực trị thương số Rayleigh (Kỷ yếu 2023 ĐS Bảng A C2)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 4 & 1 \\ 1 & 2 \end{pmatrix}$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của thương số Rayleigh $R_A(x) = \frac{x^T A x}{x^T x}$ trên $\mathbb{R}^2 \setminus \{0\}$.

> [!hint]- Hướng dẫn
> 1. Tính đa thức đặc trưng:
>    $$ \det(\lambda I - A) = \begin{vmatrix} \lambda - 4 & -1 \\ -1 & \lambda - 2 \end{vmatrix} = (\lambda - 4)(\lambda - 2) - 1 = \lambda^2 - 6\lambda + 7 = 0 $$
> 2. Các giá trị riêng:
>    $$ \lambda_{1, 2} = \frac{6 \pm \sqrt{36 - 28}}{2} = 3 \pm \sqrt{2} $$
>    $$ \lambda_{\min} = 3 - \sqrt{2}, \qquad \lambda_{\max} = 3 + \sqrt{2} $$
> 3. Theo tính chất cực trị của thương số Rayleigh:
>    $$ \min_{x \neq 0} R_A(x) = \lambda_{\min} = 3 - \sqrt{2} $$
>    $$ \max_{x \neq 0} R_A(x) = \lambda_{\max} = 3 + \sqrt{2} $$
> 4. Các điểm đạt cực trị tương ứng là các vector riêng chuẩn hóa của $\lambda_{\min}$ và $\lambda_{\max}$.

### Bài 4: Kiểm tra xác định dương bằng Tiêu chuẩn Sylvester (Kỷ yếu 2022)
**Đề bài**: Tìm tất cả tham số thực $a$ để ma trận sau là xác định dương:
$$ A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & a & 1 \\ 0 & 1 & 2 \end{pmatrix} $$

> [!hint]- Hướng dẫn
> 1. Ma trận $A$ là ma trận đối xứng thực với mọi $a \in \mathbb{R}$.
> 2. Áp dụng tiêu chuẩn Sylvester: $A \succ 0 \iff$ tất cả các định thức con chính góc $\Delta_1, \Delta_2, \Delta_3 > 0$.
>    - $\Delta_1 = 2 > 0$ (luôn thỏa mãn).
>    - $\Delta_2 = \begin{vmatrix} 2 & 1 \\ 1 & a \end{vmatrix} = 2a - 1 > 0 \iff a > \frac{1}{2}$.
>    - $\Delta_3 = \det(A)$: Khai triển theo dòng 1:
>      $$ \det(A) = 2 \begin{vmatrix} a & 1 \\ 1 & 2 \end{vmatrix} - 1 \begin{vmatrix} 1 & 1 \\ 0 & 2 \end{vmatrix} = 2(2a - 1) - 2 = 4a - 4 $$
>      Điều kiện: $4a - 4 > 0 \iff a > 1$.
> 3. Kết hợp các điều kiện: $a > 1$.
   **Kết luận**: $A$ xác định dương khi và chỉ khi $a > 1$.

### Bài 5: Chéo hóa unita ma trận chuẩn tắc (Kỷ yếu 2019)
**Đề bài**: Cho ma trận phức $A = \begin{pmatrix} 1 & i \\ -i & 1 \end{pmatrix}$. Chứng minh $A$ chuẩn tắc và tìm phép chéo hóa unita $A = U \Lambda U^*$.

> [!hint]- Hướng dẫn
> 1. Tính ma trận liên hợp phức $A^*$:
>    $$ A^* = \overline{A}^T = \begin{pmatrix} 1 & -i \\ i & 1 \end{pmatrix}^T = \begin{pmatrix} 1 & i \\ -i & 1 \end{pmatrix} = A $$
>    Vì $A^* = A$, $A$ là ma trận Hermitian, do đó $A$ là ma trận chuẩn tắc ($A^* A = A A^*$).
> 2. Tìm các giá trị riêng:
>    $$ \det(\lambda I - A) = \begin{vmatrix} \lambda - 1 & -i \\ i & \lambda - 1 \end{vmatrix} = (\lambda - 1)^2 - (-i)(i) = (\lambda - 1)^2 - 1 = \lambda(\lambda - 2) = 0 $$
>    Các giá trị riêng: $\lambda_1 = 0, \lambda_2 = 2$ (đều là số thực).
> 3. Tìm các vector riêng trực chuẩn:
>    - Với $\lambda_1 = 0$: $(A - 0I)x = 0 \iff x_1 + i x_2 = 0 \implies x_1 = -i x_2$.
>      Chọn $x_2 = 1 \implies x = (-i, 1)^T$. Chuẩn hóa: $u_1 = \frac{1}{\sqrt{2}} (-i, 1)^T$.
>    - Với $\lambda_2 = 2$: $(A - 2I)x = 0 \iff -x_1 + i x_2 = 0 \implies x_1 = i x_2$.
>      Chọn $x_2 = 1 \implies x = (i, 1)^T$. Chuẩn hóa: $u_2 = \frac{1}{\sqrt{2}} (i, 1)^T$.
> 4. Ma trận unita $U$ và ma trận đường chéo $\Lambda$:
>    $$ U = \frac{1}{\sqrt{2}} \begin{pmatrix} -i & i \\ 1 & 1 \end{pmatrix}, \qquad \Lambda = \begin{pmatrix} 0 & 0 \\ 0 & 2 \end{pmatrix} $$
>    Kiểm tra: $U^* U = I_2$ và $U \Lambda U^* = A$.

### Bài 8: Giả nghịch đảo Moore-Penrose từ SVD
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}$. Tìm giả nghịch đảo Moore-Penrose $A^+$.

> [!hint]- Hướng dẫn
> 1. Khai triển SVD của $A$:
>    $$ A = U \Sigma V^T $$
>    với $U = I_3$, $V = I_2$, $\Sigma = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}$.
> 2. Nghịch đảo ma trận giá trị kỳ dị: $\Sigma^+$ có được bằng cách chuyển vị $\Sigma$ và nghịch đảo các phần tử khác 0 trên đường chéo:
>    $$ \Sigma^+ = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix} $$
> 3. Giả nghịch đảo:
>    $$ A^+ = V \Sigma^+ U^T = I_2 \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix} I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix} $$
> 4. Kiểm tra lại 4 điều kiện Penrose:
>    - $A A^+ A = A$
>    - $A^+ A A^+ = A^+$
>    - $(A A^+)^T = A A^+$ (hình chiếu lên cột của $A$)
>    - $(A^+ A)^T = A^+ A = I_2$
>
---

---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, BERKELEY & HOFFMAN–KUNZE)

### Bài 11 (⭐⭐⭐ — Berkeley): Phân tích cực (Polar Decomposition) của ma trận khả nghịch
**Đề bài**: Chứng minh mọi ma trận khả nghịch $A \in GL_n(\mathbb{R})$ phân tích duy nhất dưới dạng $A = U P$ với $U$ trực giao và $P$ đối xứng xác định dương.

> [!hint]- Hướng dẫn
> 1. $A^T A \succ 0$ nên tồn tại duy nhất $P = (A^T A)^{1/2} \succ 0$.
> 2. Đặt $U = A P^{-1}$. Khi đó $U^T U = P^{-1} A^T A P^{-1} = I_n$.
> 3. Tính duy nhất: từ $A = U_1 P_1$ suy ra $P_1^2 = A^T A \implies P_1 = P \implies U_1 = U$.

### Bài 12 (⭐⭐⭐ — Putnam): Đặc trưng ma trận chuẩn tắc $A^* A = A A^*$
**Đề bài**: Chứng minh $A \in M_n(\mathbb{C})$ chéo hóa được bằng ma trận unita $\iff A^* A = A A^*$.

> [!hint]- Hướng dẫn
> 1. ($\Rightarrow$) Hiển nhiên vì ma trận đường chéo giao hoán với liên hợp chuyển vị của nó.
> 2. ($\Leftarrow$) Dùng dạng tam giác hóa Schur: $T = U^* A U$ tam giác trên và chuẩn tắc ($T^* T = T T^*$).
> 3. So sánh phần tử $(1,1)$ hai vế: $|t_{11}|^2 = \sum_{j=1}^n |t_{1j}|^2 \implies t_{1j} = 0$ ($\forall j > 1$). Quy nạp theo hàng suy ra $T$ đường chéo.

### Bài 13 (⭐⭐⭐ — IMC): Định lý trục quay Euler trong không gian lẻ chiều
**Đề bài**: Cho $Q \in O_n(\mathbb{R})$ với $n$ lẻ và $\det(Q) = 1$. Chứng minh $\lambda = 1$ là một giá trị riêng của $Q$.

> [!hint]- Hướng dẫn
> 1. $\det(Q - I_n) = \det(Q - Q Q^T) = \det(Q)\det(I_n - Q^T) = \det(I_n - Q) = (-1)^n \det(Q - I_n) = -\det(Q - I_n)$.
> 2. Suy ra $\det(Q - I_n) = 0$.

### Bài 14 (⭐⭐⭐⭐ — Putnam / IMC): Bất đẳng thức Schur $\sum |\lambda_k|^2 \le \|A\|_F^2$
**Đề bài**: Cho $A \in M_n(\mathbb{C})$ có các trị riêng $\lambda_1, \dots, \lambda_n$. Chứng minh $\sum_{k=1}^n |\lambda_k|^2 \le \sum_{i,j=1}^n |a_{ij}|^2$. Khi nào dấu bằng xảy ra?

> [!hint]- Hướng dẫn
> 1. Dùng tam giác hóa Schur $T = U^* A U$ (bảo toàn chuẩn Frobenius): $\operatorname{tr}(A^* A) = \operatorname{tr}(T^* T) = \sum_{i=1}^n |\lambda_i|^2 + \sum_{i<j} |t_{ij}|^2 \ge \sum |\lambda_i|^2$.
> 2. Dấu bằng $\iff t_{ij} = 0\;\forall i < j \iff A$ là ma trận chuẩn tắc.

### Bài 15 (⭐⭐⭐ — Berkeley): Đồng thời chéo hóa trực giao hai ma trận đối xứng giao hoán
**Đề bài**: Cho $A, B \in M_n(\mathbb{R})$ đối xứng và $AB = BA$. Chứng minh tồn tại $Q$ trực giao sao cho $Q^T A Q$ và $Q^T B Q$ đều đường chéo.

> [!hint]- Hướng dẫn
> 1. Phân tích $\mathbb{R}^n = \bigoplus E_{\lambda_i}(A)$ trực giao. Do $AB = BA$, mỗi $E_{\lambda_i}(A)$ bất biến dưới $B$.
> 2. Hạn chế $B|_{E_{\lambda_i}}$ vẫn đối xứng nên chéo hóa trực giao được trên từng $E_{\lambda_i}$. Hợp các cơ sở trực chuẩn lại là xong.

### Bài 16 (⭐⭐⭐⭐ — IMC 2019): Phổ và định thức của ma trận phản đối xứng thực
**Đề bài**: Cho $A \in M_n(\mathbb{R})$ thỏa $A^T = -A$. Chứng minh mọi trị riêng khác $0$ đều thuần ảo và $\det(A) \ge 0$ (bằng $0$ nếu $n$ lẻ).

> [!hint]- Hướng dẫn
> 1. Nếu $Av = \lambda v$ ($v \neq 0$) thì $\overline{\lambda}\|v\|^2 = v^* A^T v = -v^* A v = -\lambda\|v\|^2 \implies \overline{\lambda} = -\lambda$.
> 2. Các trị riêng thuần ảo khác $0$ đi thành cặp liên hợp $\pm i\beta_k$ có tích $\beta_k^2 > 0$, nên $\det(A) \ge 0$. Nếu $n$ lẻ: $\det(A) = (-1)^n \det(A) = 0$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Dạng bài tập | Công cụ định lý chính | Kỹ thuật tính toán trọng tâm |
|--------------|------------------------|------------------------------|
| **Chéo hóa trực giao** ($A = Q \Lambda Q^T$) | Định lý phổ thực | Gram-Schmidt cho không gian riêng của giá trị riêng bội |
| **Khai triển SVD** ($A = U \Sigma V^T$) | Giá trị kỳ dị $\sigma_i = \sqrt{\lambda_i(A^T A)}$ | Tìm $V$ từ $A^T A$, tính $u_i = \frac{1}{\sigma_i} A v_i$ |
| **Cực trị thương số Rayleigh** | Bất đẳng thức Min-Max | $\lambda_{\min} \le R_A(x) \le \lambda_{\max}$ |
| **Kiểm tra xác định dương** | Tiêu chuẩn Sylvester | Tính tất cả các định thức con chính góc $\Delta_k > 0$ |
| **Chéo hóa unita** | Định lý phổ phức (ma trận chuẩn tắc) | Kiểm tra $A^* A = A A^*$, vector riêng trực chuẩn phức |
| **Chuẩn ma trận** | Phân tích SVD | Chuẩn phổ $\|A\|_2 = \sigma_{\max}$, chuẩn Frobenius $\|A\|_F = \sqrt{\sum \sigma_i^2}$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |
| Bài 8 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Quên trực chuẩn hóa Gram-Schmidt cho nghiệm bội | Nghĩ rằng mọi vector riêng đều tự động trực giao | Vector riêng cùng không gian con CẦN Gram-Schmidt |
| 2 | Nhầm kích thước ma trận $\Sigma$ trong SVD | Viết $\Sigma$ vuông $n \times n$ thay vì $m \times n$ | $\Sigma$ có cùng kích thước với ma trận gốc $A$ ($m \times n$) |
| 3 | Nhầm thứ tự ma trận vector kỳ dị $U$ và $V$ | Nhầm $U$ là vector của $A^T A$ | $V$ là vector riêng của $A^T A$, $U$ là của $A A^T$ |
| 4 | Tiêu chuẩn Sylvester chỉ kiểm tra $\det(A) > 0$ | Quên các định thức con cấp thấp hơn | BẮT BUỘC tất cả $\Delta_1, \Delta_2, \dots, \Delta_n > 0$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A \in M_n(\mathbb{R})$ đối xứng thực thỏa mãn $A^k = I_n$ với một số nguyên dương $k$ nào đó. Chứng minh $A^2 = I_n$.
> 
> **Lời giải**:
> 1. Vì $A$ là ma trận đối xứng thực ($A^T = A$), theo **Định lý Phổ thực**, tồn tại ma trận trực giao $Q \in O(n)$ và ma trận đường chéo thực $\Lambda = \text{diag}(\lambda_1, \dots, \lambda_n)$ sao cho:
>    $$ A = Q \Lambda Q^T $$
> 2. Tính lũy thừa bậc $k$ của ma trận $A$:
>    $$ A^k = (Q \Lambda Q^T)^k = Q \Lambda^k Q^T $$
> 3. Theo giả thiết $A^k = I_n$:
>    $$ Q \Lambda^k Q^T = I_n \iff \Lambda^k = Q^T I_n Q = Q^T Q = I_n $$
> 4. Do $\Lambda$ là ma trận đường chéo, đẳng thức tương đương với:
>    $$ \lambda_i^k = 1 \quad \forall i = 1, \dots, n $$
> 5. Theo Định lý Phổ, mọi giá trị riêng $\lambda_i$ của ma trận đối xứng thực $A$ đều là **số thực** ($\lambda_i \in \mathbb{R}$).
>    Số thực duy nhất có lũy thừa bậc $k$ bằng 1 chỉ có thể là $\lambda_i = 1$ hoặc $\lambda_i = -1$.
>    Trong cả hai trường hợp, ta đều có:
>    $$ \lambda_i^2 = (\pm 1)^2 = 1 \quad \forall i = 1, \dots, n $$
> 6. Do đó:
>    $$ \Lambda^2 = \text{diag}(\lambda_1^2, \dots, \lambda_n^2) = \text{diag}(1, \dots, 1) = I_n $$
> 7. Bình phương của ma trận $A$:
>    $$ A^2 = (Q \Lambda Q^T)^2 = Q \Lambda^2 Q^T = Q I_n Q^T = Q Q^T = I_n $$
>    Đẳng thức được chứng minh hoàn toàn.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Spectral-Theorem]]
- **Chuyên đề dạng toàn phương**: [[Pattern-DS-Quadratic-Forms]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]