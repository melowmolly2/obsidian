---
title: "[Pattern] Định lý Phổ - Ma trận Đối xứng, Hermitian, Khai triển SVD & Thương Rayleigh"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern] Định lý phổ"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Spectral-Theorem]]"
  - "[[Pattern-DS-Quadratic-Forms]]"
---

# 📐 ĐỊNH LÝ PHỔ (SPECTRAL THEOREM) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững định lý phổ cho ma trận thực đối xứng và ma trận phức Hermitian, ma trận chuẩn tắc, chéo hóa trực giao/unita, khai triển giá trị kỳ dị (SVD), thương Rayleigh và định lý Min-Max Courant-Fischer để tìm cực trị dạng toàn phương. Pattern **cực kỳ trọng tâm trong đề thi Đại số OLP** (DS 2026 Tuần 2-3, Kỷ yếu 2023, 2022, 2019).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Định lý phổ (Spectral Theorem), ma trận đối xứng thực ($A^T = A$), ma trận Hermitian ($A^* = A$), ma trận chuẩn tắc ($A^* A = A A^*$), chéo hóa trực giao ($A = Q \Lambda Q^T$), chéo hóa unita ($A = U \Lambda U^*$), khai triển giá trị kỳ dị (SVD: $A = U \Sigma V^T$), giá trị kỳ dị ($\sigma_i$), thương số Rayleigh (Rayleigh Quotient), định lý Min-Max Courant-Fischer, ma trận xác định dương ($A \succ 0$), phân rã Cholesky ($A = L L^T$).
- **Không gian khảo sát**: Không gian Euclid $\mathbb{R}^n$ hoặc không gian Unita $\mathbb{C}^n$.
- **Dạng toán OLP thường gặp**:
  - Chéo hóa trực giao ma trận đối xứng thực hoặc chéo hóa unita ma trận chuẩn tắc
  - Chứng minh các tính chất phổ: Mọi giá trị riêng của ma trận thực đối xứng đều là số thực; các không gian riêng ứng với các giá trị riêng phân biệt thì trực giao đôi một
  - Tìm giá trị lớn nhất, giá trị nhỏ nhất của dạng toàn phương $x^T A x$ trên mặt cầu đơn vị $\|x\| = 1$
  - Tìm khai triển SVD của ma trận chữ nhật $A \in M_{m \times n}$ và tính giả nghịch đảo Moore-Penrose $A^+$
  - Đánh giá khoảng cách ma trận và xấp xỉ hạng thấp nhất (Định lý Eckart-Young-Mirsky qua SVD)
  - Chứng minh bất đẳng thức vết và bất đẳng thức định thức (Hadamard, Cauchy-Schwarz cho ma trận)

---

## 2. CÁC ĐỊNH LÝ VÀ CÔNG THỨC CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định lý Phổ cho Ma trận Thực Đối xứng
> [!theorem] **Định lý Phổ Thực (Real Spectral Theorem)**
> Cho ma trận $A \in M_n(\mathbb{R})$ đối xứng ($A^T = A$). Khi đó:
> 1. Mọi giá trị riêng của $A$ đều là **số thực**: $\sigma(A) \subset \mathbb{R}$.
> 2. Các vector riêng ứng với các giá trị riêng phân biệt là **trực giao đôi một**.
> 3. Tồn tại một **ma trận trực giao** $Q \in O(n)$ ($Q^T Q = Q Q^T = I_n$) và một ma trận đường chéo thực $\Lambda = \text{diag}(\lambda_1, \dots, \lambda_n)$ sao cho:
>    $$ A = Q \Lambda Q^T = \sum_{i=1}^n \lambda_i q_i q_i^T $$
>    trong đó $q_1, \dots, q_n$ là các cột của $Q$, tạo thành một hệ cơ sở trực chuẩn của $\mathbb{R}^n$.

### 2.2. Định lý Phổ cho Ma trận Chuẩn tắc (Normal Matrices)
> **Định nghĩa**: Ma trận $A \in M_n(\mathbb{C})$ được gọi là **chuẩn tắc (normal)** nếu:
> $$ A^* A = A A^* \quad (\text{với } A^* = \overline{A}^T) $$

> [!theorem] **Định lý Phổ Phức (Complex Spectral Theorem)**
> Ma trận $A \in M_n(\mathbb{C})$ chéo hóa được unita ($A = U \Lambda U^*$ với $U^* U = I_n$) **khi và chỉ khi** $A$ là ma trận chuẩn tắc.

**Các lớp ma trận chuẩn tắc quan trọng**:

| Lớp ma trận                         | Điều kiện định nghĩa           | Phổ giá trị riêng $\sigma(A)$                                      | Dạng chéo hóa unita                                                                      |                                   |                                                              |
| ----------------------------------- | ------------------------------ | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------ |
| **Hermitian (Tự liên hợp)**         | $A^* = A$                      | Mọi $\lambda_i \in \mathbb{R}$ (toàn bộ thực)                      | $A = U \text{diag}(\lambda_1, \dots, \lambda_n) U^*$                                     |                                   |                                                              |
| **Phản Hermitian (Skew-Hermitian)** | $A^* = -A$                     | Mọi $\lambda_i \in i\mathbb{R}$ (thuần ảo hoặc 0)                  | $A = U \text{diag}(i\mu_1, \dots, i\mu_n) U^*$                                           |                                   |                                                              |
| **Unita (Unitary)**                 | $A^* A = I_n$                  | Mọi $                                                              | \lambda_i                                                                                | = 1$ (nằm trên đường tròn đơn vị) | $A = U \text{diag}(e^{i\theta_1}, \dots, e^{i\theta_n}) U^*$ |
| **Phản đối xứng thực**              | $A^T = -A \in M_n(\mathbb{R})$ | Các cặp giá trị riêng thuần ảo liên hợp $\pm i\beta_k$ và các số 0 | Khối trực giao $2 \times 2$: $\begin{pmatrix} 0 & \beta_k \\ -\beta_k & 0 \end{pmatrix}$ |                                   |                                                              |

### 2.3. Thương số Rayleigh và Định lý Min-Max Courant-Fischer
Cho $A \in M_n(\mathbb{R})$ đối xứng với các giá trị riêng sắp xếp theo thứ tự:
$$ \lambda_1 \le \lambda_2 \le \dots \le \lambda_n $$
> **Định nghĩa**: Thương số Rayleigh của vector $x \in \mathbb{R}^n \setminus \{0\}$ đối với ma trận $A$ là:
> $$ R_A(x) = \frac{x^T A x}{x^T x} = \frac{\langle Ax, x \rangle}{\|x\|^2} $$

**Tính chất cực trị**:
- Cực tiểu: $\min_{x \neq 0} R_A(x) = \lambda_1 = \lambda_{\min}(A)$ (đạt tại vector riêng ứng với $\lambda_1$).
- Cực đại: $\max_{x \neq 0} R_A(x) = \lambda_n = \lambda_{\max}(A)$ (đạt tại vector riêng ứng với $\lambda_n$).
- Nếu giới hạn $x \perp q_n$ (trực giao với vector riêng lớn nhất): $\max_{x \perp q_n, x \neq 0} R_A(x) = \lambda_{n-1}$.

> [!theorem] **Định lý Min-Max Courant-Fischer**
> Với mọi $k = 1, \dots, n$:
> $$ \lambda_k = \min_{\dim(S) = k} \max_{x \in S, x \neq 0} R_A(x) = \max_{\dim(S) = n - k + 1} \min_{x \in S, x \neq 0} R_A(x) $$
> trong đó $S$ là không gian con của $\mathbb{R}^n$.

### 2.4. Khai triển Giá trị Kỳ dị (Singular Value Decomposition - SVD)
Định lý phổ chỉ áp dụng cho ma trận vuông. SVD là sự tổng quát hóa tối thượng áp dụng cho **mọi ma trận chữ nhật** $A \in M_{m \times n}(\mathbb{R})$:

> [!theorem] **Định lý Khai triển SVD**
> Cho ma trận bất kỳ $A \in M_{m \times n}(\mathbb{R})$. Khi đó tồn tại hai ma trận trực giao $U \in O(m)$, $V \in O(n)$ và một ma trận đường chéo chữ nhật $\Sigma \in M_{m \times n}(\mathbb{R})$ sao cho:
> $$ A = U \Sigma V^T $$
> trong đó $\Sigma = \text{diag}(\sigma_1, \sigma_2, \dots, \sigma_r, 0, \dots, 0)$ với các giá trị kỳ dị:
> $$ \sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0 \quad (r = \text{rank}(A)) $$

**Mối liên hệ giữa SVD và Định lý Phổ**:
- Các giá trị kỳ dị $\sigma_i = \sqrt{\lambda_i(A^T A)} = \sqrt{\lambda_i(A A^T)}$.
- Các cột của $V = (v_1, \dots, v_n)$ là các vector riêng trực chuẩn của ma trận đối xứng bán xác định dương $A^T A \in M_n(\mathbb{R})$ (gọi là vector kỳ dị phải).
- Các cột của $U = (u_1, \dots, u_m)$ là các vector riêng trực chuẩn của $A A^T \in M_m(\mathbb{R})$ (gọi là vector kỳ dị trái).
- Hệ thức liên kết: $A v_i = \sigma_i u_i$ và $A^T u_i = \sigma_i v_i$ với $i = 1, \dots, r$.
- Khai triển dạng dyadic:
  $$ A = \sum_{i=1}^r \sigma_i u_i v_i^T $$

### 2.5. Ma trận Xác định dương (Positive Definite Matrices)
Ma trận đối xứng $A \in M_n(\mathbb{R})$ được gọi là:
- **Xác định dương ($A \succ 0$)**: $x^T A x > 0$ $\forall x \neq 0 \iff$ mọi giá trị riêng $\lambda_i > 0 \iff$ mọi định thức con chính góc $\Delta_k > 0$ (Tiêu chuẩn Sylvester).
- **Bán xác định dương ($A \succeq 0$)**: $x^T A x \ge 0$ $\forall x \iff$ mọi giá trị riêng $\lambda_i \ge 0$.

> [!theorem] **Căn bậc hai của Ma trận Xác định dương**
> Nếu $A \succeq 0$, tồn tại duy nhất ma trận đối xứng bán xác định dương $B \succeq 0$ sao cho $B^2 = A$. Ký hiệu $B = A^{1/2}$.
> Biểu diễn phổ: $A = Q \text{diag}(\lambda_1, \dots, \lambda_n) Q^T \implies A^{1/2} = Q \text{diag}(\sqrt{\lambda_1}, \dots, \sqrt{\lambda_n}) Q^T$.

---

## 3. THUẬT TOÁN CHÉO HÓA TRỰC GIAO MA TRẬN ĐỐI XỨNG

```mermaid
graph TD
    A[Cho ma trận đối xứng A = A^T] --> B[Tìm đa thức đặc trưng P lambda = det A - lambda I]
    B --> C[Tìm tất cả các giá trị riêng lambda_i thực]
    C --> D[Với mỗi giá trị riêng lambda_i, giải hệ A - lambda_i I x = 0]
    D --> E[Trực chuẩn hóa Gram-Schmidt trong từng không gian riêng]
    E --> F[Ghép các vector riêng trực chuẩn thành ma trận trực giao Q]
    F --> G[Kết luận A = Q Lambda Q^T]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Chéo hóa trực giao ma trận đối xứng thực
> **Đề bài**: Cho ma trận đối xứng thực:
> $$ A = \begin{pmatrix} 3 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 3 \end{pmatrix} $$
> Tìm ma trận trực giao $Q$ và ma trận đường chéo $\Lambda$ sao cho $A = Q \Lambda Q^T$.
> 
> **Lời giải**:
> 1. Tính đa thức đặc trưng:
>    $$ P(\lambda) = \det(A - \lambda I) = \begin{vmatrix} 3-\lambda & -1 & 0 \\ -1 & 2-\lambda & -1 \\ 0 & -1 & 3-\lambda \end{vmatrix} $$
>    Khai triển theo dòng 1:
>    $$ P(\lambda) = (3-\lambda) [(2-\lambda)(3-\lambda) - 1] - (-1) [-1(3-\lambda) - 0] $$
>    $$ = (3-\lambda)(\lambda^2 - 5\lambda + 5) - (3-\lambda) = (3-\lambda)(\lambda^2 - 5\lambda + 4) = (3-\lambda)(\lambda - 1)(\lambda - 4) $$
>    Các giá trị riêng: $\lambda_1 = 1, \lambda_2 = 3, \lambda_3 = 4$. (Ba giá trị riêng thực phân biệt).
> 
> 2. Tìm các không gian riêng tương ứng:
>    - **Với $\lambda_1 = 1$**:
>      $$ (A - I)x = 0 \iff \begin{pmatrix} 2 & -1 & 0 \\ -1 & 1 & -1 \\ 0 & -1 & 2 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = 0 \implies x_2 = 2x_1, x_3 = x_1 $$
>      Chọn vector riêng chuẩn hóa: $q_1 = \frac{1}{\sqrt{6}} \begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix}$.
>    - **Với $\lambda_2 = 3$**:
>      $$ (A - 3I)x = 0 \iff \begin{pmatrix} 0 & -1 & 0 \\ -1 & -1 & -1 \\ 0 & -1 & 0 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = 0 \implies x_2 = 0, x_3 = -x_1 $$
>      Chọn vector riêng chuẩn hóa: $q_2 = \frac{1}{\sqrt{2}} \begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix}$.
>    - **Với $\lambda_3 = 4$**:
>      $$ (A - 4I)x = 0 \iff \begin{pmatrix} -1 & -1 & 0 \\ -1 & -2 & -1 \\ 0 & -1 & -1 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = 0 \implies x_2 = -x_1, x_3 = x_1 $$
>      Chọn vector riêng chuẩn hóa: $q_3 = \frac{1}{\sqrt{3}} \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix}$.
> 
> 3. Kiểm tra tính trực giao:
>    $q_1 \cdot q_2 = \frac{1}{\sqrt{12}}(1 - 1) = 0$, $q_1 \cdot q_3 = \frac{1}{\sqrt{18}}(1 - 2 + 1) = 0$, $q_2 \cdot q_3 = \frac{1}{\sqrt{6}}(1 - 1) = 0$.
> 
> 4. Kết luận:
>    $$ Q = \begin{pmatrix} \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{3}} \\ \frac{2}{\sqrt{6}} & 0 & -\frac{1}{\sqrt{3}} \\ \frac{1}{\sqrt{6}} & -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{3}} \end{pmatrix}, \qquad \Lambda = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 4 \end{pmatrix} $$

### Ví dụ 2: Tìm Cực trị Dạng toàn phương trên Mặt cầu đơn vị
> **Đề bài**: Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x, y, z) = 3x^2 + 2y^2 + 3z^2 - 2xy - 2yz$ trên mặt cầu đơn vị $x^2 + y^2 + z^2 = 1$.
> 
> **Lời giải**:
> 1. Viết lại hàm số dưới dạng ma trận đối xứng:
>    $$ f(x, y, z) = \mathbf{x}^T A \mathbf{x} $$
>    với $\mathbf{x} = (x, y, z)^T$ và $A = \begin{pmatrix} 3 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 3 \end{pmatrix}$.
> 2. Điều kiện $x^2 + y^2 + z^2 = 1 \iff \|\mathbf{x}\|^2 = 1$.
>    Hàm mục tiêu chính là thương số Rayleigh: $f(\mathbf{x}) = R_A(\mathbf{x})$ khi $\|\mathbf{x}\| = 1$.
> 3. Theo Định lý Phổ và tính chất cực trị của thương số Rayleigh:
>    $$ \max_{\|\mathbf{x}\|=1} f(\mathbf{x}) = \lambda_{\max}(A) = 4 $$
>    đạt được tại $\mathbf{x} = \pm q_3 = \pm \left( \frac{1}{\sqrt{3}}, -\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}} \right)$.
>    $$ \min_{\|\mathbf{x}\|=1} f(\mathbf{x}) = \lambda_{\min}(A) = 1 $$
>    đạt được tại $\mathbf{x} = \pm q_1 = \pm \left( \frac{1}{\sqrt{6}}, \frac{2}{\sqrt{6}}, \frac{1}{\sqrt{6}} \right)$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Định lý Phổ**
> - ❌ **Quên chuẩn hóa vector riêng khi dựng ma trận trực giao**: Lấy các vector riêng $v_1, v_2, v_3$ mà quên chia cho độ dài $\|v_i\|$, khi đó ma trận $Q$ không phải ma trận trực giao ($Q^{-1} \neq Q^T$)!
> - ❌ **Không trực giao hóa Gram-Schmidt khi có giá trị riêng bội**: Các vector riêng ứng với các giá trị riêng KHÁC NHAU thì tự động trực giao, nhưng các vector riêng trong CÙNG MỘT KHÔNG GIAN RIÊNG (bội $\ge 2$) thì KHÔNG tự động trực giao. Bắt buộc phải áp dụng Gram-Schmidt để trực chuẩn hóa!
> - ❌ **Nhầm lẫn giá trị kỳ dị của $A$ với giá trị riêng của $A$**: Các giá trị kỳ dị $\sigma_i$ luôn là số THỰC KHÔNG ÂM ($\sigma_i \ge 0$), trong khi giá trị riêng $\lambda_i$ có thể âm hoặc phức (nếu $A$ không đối xứng).
> - ❌ **Áp dụng thương số Rayleigh cho ma trận không đối xứng**: Công thức $\max \frac{x^T A x}{x^T x} = \lambda_{\max}$ CHỈ ĐÚNG khi ma trận $A$ đối xứng. Nếu $A$ không đối xứng, phải thay $A$ bằng phần đối xứng $\frac{A + A^T}{2}$!

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $A, B \in M_n(\mathbb{R})$ là hai ma trận đối xứng thực thỏa mãn $A \succ 0$ (xác định dương) và $B \succeq 0$ (bán xác định dương). Chứng minh $\det(A + B) \ge \det(A)$, và đẳng thức xảy ra khi và chỉ khi $B = 0$.
> 
> **Lời giải**:
> 1. Do $A \succ 0$, theo Định lý Phổ tồn tại ma trận căn bậc hai đối xứng xác định dương $A^{1/2} \succ 0$ thỏa mãn $(A^{1/2})^2 = A$.
> 2. Đặt nhân tử chung $A^{1/2}$ ra ngoài biểu thức:
>    $$ A + B = A^{1/2} (I_n + A^{-1/2} B A^{-1/2}) A^{1/2} $$
> 3. Lấy định thức hai vế:
>    $$ \det(A + B) = \det(A^{1/2}) \det(I_n + A^{-1/2} B A^{-1/2}) \det(A^{1/2}) = \det(A) \det(I_n + C) $$
>    trong đó đặt $C = A^{-1/2} B A^{-1/2}$.
> 4. Khảo sát tính chất của ma trận $C$:
>    - $C^T = (A^{-1/2} B A^{-1/2})^T = A^{-1/2} B^T A^{-1/2} = C$, vậy $C$ là ma trận đối xứng thực.
>    - Với mọi $x \in \mathbb{R}^n$: $x^T C x = (A^{-1/2} x)^T B (A^{-1/2} x) \ge 0$ (do $B \succeq 0$). Vậy $C \succeq 0$.
> 5. Theo Định lý Phổ cho ma trận thực đối xứng $C$, tất cả các giá trị riêng của $C$ đều là số thực không âm: $\mu_1, \dots, \mu_n \ge 0$.
>    Các giá trị riêng của ma trận $I_n + C$ là $1 + \mu_i \ge 1$ ($i = 1, \dots, n$).
>    $$ \det(I_n + C) = \prod_{i=1}^n (1 + \mu_i) \ge \prod_{i=1}^n 1 = 1 $$
> 6. Do đó:
>    $$ \det(A + B) = \det(A) \det(I_n + C) \ge \det(A) \cdot 1 = \det(A) $$
> 7. Xét điều kiện dấu bằng:
>    Đẳng thức xảy ra $\iff \prod_{i=1}^n (1 + \mu_i) = 1 \iff \mu_i = 0 \ \forall i \iff C = 0 \iff B = A^{1/2} C A^{1/2} = 0$.
>    Bất đẳng thức được chứng minh hoàn toàn.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Spectral-Theorem]]
- **File dạng toàn phương**: [[Pattern-DS-Quadratic-Forms]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]