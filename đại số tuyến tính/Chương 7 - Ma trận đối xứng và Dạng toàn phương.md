---
tags:
  - linear-algebra
  - symmetric-matrices
  - quadratic-forms
  - svd
  - pca
  - chapter-7
---

# Chương 7 - Ma trận đối xứng và Dạng toàn phương

Quay lại: [[MOC - Đại số tuyến tính]] | Trước: [[Chương 6 - Tính trực giao và Bài toán bình phương nhỏ nhất]] | Slide gốc: [[LA-chapter7-full_1.pdf]]

> [!abstract] Mục tiêu chương 7
> Đạt tới đỉnh cao của môn học: **Định lý Phổ** (chéo hóa trực giao ma trận đối xứng $A = PDP^T$), **Định lý các trục chính** cho dạng toàn phương, **Phân tích giá trị kỳ dị (SVD)** $A = U\Sigma V^T$ cho ma trận cỡ $m \times n$ bất kỳ, và ứng dụng **PCA / Eigenfaces**.

---

## 1. Ma trận đối xứng & Chéo hóa trực giao (7.1)

### 1.1. Định nghĩa & Định lý Phổ
- Ma trận $A$ cỡ $n \times n$ là **đối xứng** nếu $A^T = A$.
- Ma trận $A$ **chéo hóa trực giao được** nếu tồn tại ma trận **trực giao** $P$ ($P^{-1} = P^T$) và ma trận đường chéo $D$ sao cho:
  $$A = P D P^T$$
- **Định lý 2**: $A$ chéo hóa trực giao được $\iff$ **$A$ là ma trận đối xứng** ($A^T = A$).

> [!important] Định lý 3 — Định lý Phổ của ma trận đối xứng (Spectral Theorem)
> Nếu $A$ là ma trận thực đối xứng cỡ $n \times n$, thì:
> 1. $A$ có đủ **$n$ giá trị riêng thực** (tính cả bội).
> 2. Với mọi trị riêng $\lambda$: **bội hình học $=$ bội đại số** ($\dim E_\lambda = \text{bội của } \lambda$).
> 3. Các không gian riêng ứng với các trị riêng khác nhau thì **đôi một trực giao** (Định lý 1: $\lambda_1 \neq \lambda_2 \implies \mathbf{v}_1 \cdot \mathbf{v}_2 = 0$).
> 4. $A$ **luôn chéo hóa trực giao được**: $A = P D P^T$.

### 1.2. Thuật toán chéo hóa trực giao $A = PDP^T$
1. Giải $\det(A - \lambda I) = 0$ tìm các trị riêng thực $\lambda_i$.
2. Với mỗi $\lambda_i$, tìm cơ sở của $E_{\lambda_i} = \text{Nul}(A - \lambda_i I)$.
   - Nếu $\dim(E_{\lambda_i}) = 1$: chỉ cần **chuẩn hóa** vector riêng thành đơn vị.
   - Nếu $\dim(E_{\lambda_i}) \ge 2$ (nghiệm bội): dùng **Gram–Schmidt** trực chuẩn hóa cơ sở ngay bên trong $E_{\lambda_i}$! *(Các vector thuộc $E_\lambda$ khác nhau đã tự động trực giao rồi).*
3. Xếp các vector đơn vị trực chuẩn vừa tìm làm các cột của $P$, lập $D$ tương ứng.

### 1.3. Phân tích phổ (Spectral Decomposition)
Với $A = PDP^T$, viết $P = [\mathbf{u}_1 \; \dots \; \mathbf{u}_n]$, ta khai triển được $A$ thành tổng các ma trận **hạng 1** đối xứng:
$$A = \lambda_1 \mathbf{u}_1 \mathbf{u}_1^T + \lambda_2 \mathbf{u}_2 \mathbf{u}_2^T + \dots + \lambda_n \mathbf{u}_n \mathbf{u}_n^T$$

---

## 2. Dạng toàn phương (Quadratic Forms) (7.2)

### 2.1. Biểu diễn ma trận của dạng toàn phương
Một **dạng toàn phương** trên $\mathbb{R}^n$ là hàm bậc 2 thuần nhất có dạng:
$$Q(\mathbf{x}) = \mathbf{x}^T A \mathbf{x}$$
với $A$ là ma trận **đối xứng** duy nhất ($a_{ii}$ là hệ số của $x_i^2$; $a_{ij} = a_{ji} = \frac{1}{2} \text{ hệ số của } x_i x_j$ với $i \neq j$).

### 2.2. Định lý các trục chính (Principal Axes Theorem - Định lý 4)
Cho $A$ đối xứng. Thực hiện phép đổi biến trực giao $\mathbf{x} = P\mathbf{y}$ (với $A = PDP^T$, $P$ trực giao):
$$Q(\mathbf{x}) = \mathbf{x}^T A \mathbf{x} = \mathbf{y}^T (P^T A P) \mathbf{y} = \mathbf{y}^T D \mathbf{y} = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \dots + \lambda_n y_n^2$$
- Kết quả **không còn số hạng tích chéo** $y_i y_j$ ($i \neq j$)!
- Các cột của $P$ gọi là **các trục chính** của dạng toàn phương.
- *Ứng dụng hình học*: Nhận dạng đường cô-nic (ellipse, hyperbola) hoặc mặt bậc hai bị xoay chéo trong không gian.

### 2.3. Phân loại dạng toàn phương theo trị riêng (Định lý 5)
Cho $Q(\mathbf{x}) = \mathbf{x}^T A \mathbf{x}$ ($A$ đối xứng):

| Phân loại | Định nghĩa ($\forall \mathbf{x} \neq \mathbf{0}$) | Tiêu chuẩn trị riêng của $A$ |
|---|---|---|
| **Xác định dương** (Positive definite) | $Q(\mathbf{x}) > 0$ | Tất cả $\lambda_i > 0$ |
| **Nửa xác định dương** (Positive semidefinite) | $Q(\mathbf{x}) \ge 0$ | Tất cả $\lambda_i \ge 0$ |
| **Xác định âm** (Negative definite) | $Q(\mathbf{x}) < 0$ | Tất cả $\lambda_i < 0$ |
| **Nửa xác định âm** (Negative semidefinite) | $Q(\mathbf{x}) \le 0$ | Tất cả $\lambda_i \le 0$ |
| **Không xác định dấu** (Indefinite) | $Q(\mathbf{x})$ nhận cả giá trị dương và âm | Có ít nhất một $\lambda > 0$ và ít nhất một $\lambda < 0$ |

### 2.4. Tiêu chuẩn Sylvester & Ứng dụng Ma trận Hessian trong Tối ưu hóa
- **Tiêu chuẩn Sylvester (Định thức con chính góc trên trái $\Delta_k = \det(A_{k\times k})$):**
  - $A$ **xác định dương** $\iff \Delta_k > 0$ với mọi $k = 1, 2, \dots, n$.
  - $A$ **xác định âm** $\iff (-1)^k \Delta_k > 0$ với mọi $k = 1, 2, \dots, n$ (tức $\Delta_1 < 0, \Delta_2 > 0, \Delta_3 < 0, \dots$).
- **Ứng dụng tối ưu hàm nhiều biến (Ma trận Hessian):** Tại điểm dừng $\mathbf{x}_0$ ($\nabla f(\mathbf{x}_0) = \mathbf{0}$), xét ma trận Hessian đối xứng $H_f(\mathbf{x}_0) = \left[\frac{\partial^2 f}{\partial x_i \partial x_j}(\mathbf{x}_0)\right]$:
  - $H_f(\mathbf{x}_0)$ xác định dương $\implies$ **Cực tiểu địa phương**.
  - $H_f(\mathbf{x}_0)$ xác định âm $\implies$ **Cực đại địa phương**.
  - $H_f(\mathbf{x}_0)$ không xác định dấu $\implies$ **Điểm yên ngựa (Saddle point)**.

---

## 3. Phân tích giá trị kỳ dị — SVD (7.3)

![[viz_dstt_svd_pca.png]]
*Minh họa PCA/SVD: chiếu đám mây dữ liệu 2D lên trục thành phần chính PC1 giữ lại phương sai lớn nhất.*

**SVD (Singular Value Decomposition)** là định lý tổng quát hóa chéo hóa trực giao cho **MỌI ma trận $A$ cỡ $m \times n$ bất kỳ** (không cần vuông, không cần đối xứng!).

### 3.1. Giá trị kỳ dị (Singular Values)
Xét ma trận đối xứng nửa xác định dương $A^T A$ (cỡ $n \times n$), có các trị riêng không âm sắp giảm dần $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n \ge 0$.
Các **giá trị kỳ dị** của $A$ là:
$$\sigma_i = \sqrt{\lambda_i} = \|A\mathbf{v}_i\| \quad (i = 1, \dots, n)$$
*(Trong đó $\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ là cơ sở trực chuẩn các vector riêng của $A^T A$. Số lượng $\sigma_i > 0$ chính bằng hạng $r = \operatorname{rank}(A)$).*

### 3.2. Định lý SVD (Định lý 7)
Mọi ma trận $A$ cỡ $m \times n$ có hạng $r$ đều phân tích được thành:
$$A = U \Sigma V^T$$
trong đó:
- **$U$** ($m \times m$): ma trận **trực giao** (các cột $\mathbf{u}_1, \dots, \mathbf{u}_m$ gọi là **vector kỳ dị trái**).
- **$V$** ($n \times n$): ma trận **trực giao** (các cột $\mathbf{v}_1, \dots, \mathbf{v}_n$ gọi là **vector kỳ dị phải**).
- **$\Sigma$** ($m \times n$): ma trận khối có góc trên trái là ma trận đường chéo $D_{r\times r} = \operatorname{diag}(\sigma_1, \dots, \sigma_r)$ ($\sigma_1 \ge \dots \ge \sigma_r > 0$), phần còn lại bằng $0$:
  $$\Sigma = \begin{bmatrix} D_{r\times r} & O \\ O & O \end{bmatrix}_{m\times n}$$

### 3.3. Thuật toán tìm SVD bằng tay (3 bước chuẩn thi)
1. **Tìm $V$ và $\Sigma$**:
   - Tính $A^T A$ (cỡ $n \times n$).
   - Chéo hóa trực giao $A^T A$: tìm các trị riêng $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n \ge 0$ và cơ sở trực chuẩn các vector riêng $\{\mathbf{v}_1, \dots, \mathbf{v}_n\} \implies V = [\mathbf{v}_1 \; \dots \; \mathbf{v}_n]$.
   - Lập $\Sigma$ cỡ $m \times n$ với các giá trị kỳ dị dương $\sigma_i = \sqrt{\lambda_i}$ ($i = 1, \dots, r$).
2. **Tìm $r$ cột đầu của $U$**:
   $$\mathbf{u}_i = \frac{1}{\sigma_i} A \mathbf{v}_i, \quad i = 1, 2, \dots, r$$
   *(Các vector này tự động trực chuẩn và sinh ra $\operatorname{Col} A$).*
3. **Mở rộng đủ $m$ cột của $U$ (nếu $r < m$)**:
   Tìm các vector còn lại $\mathbf{u}_{r+1}, \dots, \mathbf{u}_m$ trực chuẩn và trực giao với $\mathbf{u}_1, \dots, \mathbf{u}_r$ (bằng cách giải hệ $[\mathbf{u}_1 \dots \mathbf{u}_r]^T \mathbf{x} = \mathbf{0}$, tức tìm cơ sở trực chuẩn của $\operatorname{Nul}(A^T)$!).

### 3.4. SVD và 4 Không gian con cơ bản & Giả nghịch đảo
Cho $A = U\Sigma V^T$ với $r = \operatorname{rank}(A)$:
- $\{\mathbf{u}_1, \dots, \mathbf{u}_r\}$: cơ sở trực chuẩn của **$\operatorname{Col} A$**.
- $\{\mathbf{u}_{r+1}, \dots, \mathbf{u}_m\}$: cơ sở trực chuẩn của **$\operatorname{Nul} A^T = (\operatorname{Col} A)^\perp$**.
- $\{\mathbf{v}_1, \dots, \mathbf{v}_r\}$: cơ sở trực chuẩn của **$\operatorname{Row} A$**.
- $\{\mathbf{v}_{r+1}, \dots, \mathbf{v}_n\}$: cơ sở trực chuẩn của **$\operatorname{Nul} A = (\operatorname{Row} A)^\perp$**.

**SVD rút gọn (Reduced SVD) & Giả nghịch đảo Moore–Penrose $A^+$**:
- $A = U_r \Sigma_r V_r^T$ (với $U_r = [\mathbf{u}_1 \dots \mathbf{u}_r]$, $V_r = [\mathbf{v}_1 \dots \mathbf{v}_r]$, $\Sigma_r = D_{r\times r}$).
- **Giả nghịch đảo**: $A^+ = V_r \Sigma_r^{-1} U_r^T$.
- Nghiệm bình phương nhỏ nhất có chuẩn nhỏ nhất của $A\mathbf{x} = \mathbf{b}$ là $\hat{\mathbf{x}} = A^+ \mathbf{b}$.

### 3.5. Mở rộng cuối cùng của IMT (Định lý 8)
Với $A$ vuông $n \times n$, bổ sung vào [[Định lý Ma trận Khả nghịch (IMT) & Bốn không gian con]]:
- **(s)** $(\operatorname{Col} A)^\perp = \{\mathbf{0}\}$.
- **(t)** $(\operatorname{Nul} A)^\perp = \mathbb{R}^n$.
- **(u)** $\operatorname{Row} A = \mathbb{R}^n$.
- **(v)** $A$ có **$n$ giá trị kỳ dị khác $0$**.

---

## 4. Ứng dụng: PCA & Eigenfaces (7.4)
- **Ma trận hiệp phương sai mẫu**: Cho $N$ điểm dữ liệu đã trừ trung bình (mean-centered) xếp thành các cột của ma trận $B_{p \times N}$, ma trận hiệp phương sai là $S = \frac{1}{N-1} B B^T$ (đối xứng, nửa xác định dương).
- **Phân tích thành phần chính (PCA)**: Chéo hóa trực giao $S = P D P^T$ ($\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_p$). Các cột của $P$ là các **thành phần chính** (hướng có phương sai dữ liệu lớn nhất), giữ lại $k \ll p$ thành phần đầu để **giảm chiều dữ liệu** (ứng dụng nén ảnh đa kênh vệ tinh Landsat, nhận diện khuôn mặt **Eigenfaces**).

---

## 5. Toán tử liên hợp trên Không gian tích trong phức (Mở rộng — Erdman Ch.20, 22)

Trên không gian phức $\mathbb{C}^n$ với tích trong chuẩn $\langle \mathbf{u}, \mathbf{v} \rangle = \mathbf{v}^* \mathbf{u}$ (ký hiệu $A^* = \overline{A}^T$ là **chuyển vị liên hợp**):
- **Toán tử liên hợp (Adjoint) $T^*$:** Là toán tử duy nhất thỏa $\langle T\mathbf{u}, \mathbf{v} \rangle = \langle \mathbf{u}, T^*\mathbf{v} \rangle$ với mọi $\mathbf{u}, \mathbf{v}$.
- **Bốn lớp toán tử / ma trận quan trọng:**
  | Lớp toán tử / ma trận | Điều kiện định nghĩa | Tính chất phổ cốt lõi |
  |---|---|---|
  | **Hermitian / Tự liên hợp** | $T^* = T$ ($A^* = A$) | Mọi trị riêng đều **thực**; vector riêng ứng với trị riêng khác nhau **trực giao** |
  | **Unita (Unitary) / Đẳng cự** | $U^*U = UU^* = I$ ($\|U\mathbf{x}\| = \|\mathbf{x}\|$) | Mọi trị riêng có mô-đun $|\lambda| = 1$; bảo toàn chuẩn và góc |
  | **Chuẩn (Normal)** | $T^*T = TT^*$ | **Chéo hóa unita được** ($A = UDU^*$, Định lý Phổ phức) |
  | **Toán tử dương (Positive)** | $T^* = T$ và $\langle T\mathbf{x}, \mathbf{x} \rangle \ge 0$ ($\forall \mathbf{x}$) | Mọi trị riêng $\lambda_i \ge 0$; tồn tại duy nhất căn bậc hai dương $\sqrt{T}$ |
- **Liên hệ 4 không gian con (tổng quát phức):** $\ker(T) = \big(\operatorname{ran}(T^*)\big)^\perp$ và $\ker(T^*) = \big(\operatorname{ran}(T)\big)^\perp$.

---

## ⚠️ Lỗi thường gặp cần tránh
1. **Quên chia đôi hệ số tích chéo khi lập ma trận $A$ của dạng toàn phương**: Với $Q = 3x_1^2 - 8x_1x_2 + 5x_2^2$, phần tử ngoài đường chéo là $a_{12} = a_{21} = \frac{-8}{2} = -4$, **KHÔNG** phải $-8$!
2. **Quên chuẩn hóa vector riêng trong $P$ khi chéo hóa trực giao**: Khác với Chương 5 ($P$ chỉ cần khả nghịch), ở Chương 7 bắt buộc $P$ phải là ma trận **trực giao** (mỗi cột có độ dài $= 1$ và các cột trực giao nhau), nếu không $P^{-1} \neq P^T$ và công thức $A = PDP^T$ sai!
3. **Nhầm chiều $U$ và $V$ trong SVD**: Với $A$ cỡ $m \times n$, $V$ luôn cỡ $n \times n$ (chứa vector riêng của $A^T A$), còn $U$ luôn cỡ $m \times m$ (chứa vector kỳ dị trái $\mathbf{u}_i = \frac{1}{\sigma_i}A\mathbf{v}_i$).
4. **Dùng công thức $\mathbf{u}_i = \frac{1}{\sigma_i}A\mathbf{v}_i$ cho cả $\sigma_i = 0$**: Chỉ dùng công thức này khi $\sigma_i > 0$ ($i = 1, \dots, r$); các cột còn lại của $U$ phải tìm bằng cách lấy phần bù trực giao ($\operatorname{Nul} A^T$).
