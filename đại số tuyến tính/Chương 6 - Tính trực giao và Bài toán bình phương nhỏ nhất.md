---
tags:
  - linear-algebra
  - orthogonality
  - gram-schmidt
  - qr-factorization
  - least-squares
  - chapter-6
---

# Chương 6 - Tính trực giao và Bài toán bình phương nhỏ nhất

Quay lại: [[MOC - Đại số tuyến tính]] | Trước: [[Chương 5 - Giá trị riêng và Vector riêng]] | Tiếp theo: [[Chương 7 - Ma trận đối xứng và Dạng toàn phương]] | Slide gốc: [[LAchapter6-2025-full-1.pdf]]

> [!abstract] Mục tiêu chương 6
> Làm chủ hình học trong $\mathbb{R}^n$ và không gian tích trong: **trực giao**, **bốn không gian con cơ bản**, **hình chiếu trực giao**, **quá trình Gram–Schmidt**, **phân tích $A = QR$**, và giải **bài toán bình phương nhỏ nhất (Least Squares)** ứng dụng trong **Học máy & Hồi quy tuyến tính**.

---

## 1. Tích vô hướng, Độ dài & Phần bù trực giao (6.1)

### 1.1. Tích vô hướng, Chuẩn & Khoảng cách trong $\mathbb{R}^n$
- **Tích vô hướng (Inner / Dot product)**: $\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T \mathbf{v} = u_1 v_1 + \dots + u_n v_n$.
- **Chuẩn (Độ dài Euclid)**: $\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}} = \sqrt{v_1^2 + \dots + v_n^2}$.
  - **Chuẩn hóa (Vector đơn vị)**: $\mathbf{u} = \frac{\mathbf{v}}{\|\mathbf{v}\|}$ (khi $\mathbf{v} \neq \mathbf{0}$).
- **Khoảng cách**: $\operatorname{dist}(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\|$.
- **Trực giao**: $\mathbf{u} \perp \mathbf{v} \iff \mathbf{u} \cdot \mathbf{v} = 0$.
- **Định lý Pythagoras (thuận & đảo)**: $\mathbf{u} \perp \mathbf{v} \iff \|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2$.

### 1.2. Phần bù trực giao $W^\perp$ & Liên hệ 4 không gian con (Định lý 6)
- **Phần bù trực giao** của không gian con $W \subset \mathbb{R}^n$:
  $$W^\perp = \{\mathbf{z} \in \mathbb{R}^n \mid \mathbf{z} \cdot \mathbf{w} = 0 \;\; \forall \mathbf{w} \in W\}$$
  $W^\perp$ luôn là một không gian con của $\mathbb{R}^n$, và $\dim W + \dim W^\perp = n$.
- **Định lý nền tảng về phần bù trực giao của $A_{m\times n}$**:
  $$(\operatorname{Row} A)^\perp = \operatorname{Nul} A \quad (\text{trong } \mathbb{R}^n)$$
  $$(\operatorname{Col} A)^\perp = \operatorname{Nul} A^T \quad (\text{trong } \mathbb{R}^m)$$
  *(Xem sơ đồ tổng hợp tại [[Định lý Ma trận Khả nghịch (IMT) & Bốn không gian con]]).*

---

## 2. Tập trực giao, Tập trực chuẩn & Ma trận trực giao (6.2)

### 2.1. Tập trực giao & Định lý tọa độ siêu nhanh
- Tập $S = \{\mathbf{u}_1, \dots, \mathbf{u}_p\}$ là **tập trực giao** nếu $\mathbf{u}_i \cdot \mathbf{u}_j = 0 \;\; \forall i \neq j$.
- Nếu thêm các $\mathbf{u}_i \neq \mathbf{0}$ thì $S$ tự động **độc lập tuyến tính** (Định lý 7).
- **Tập trực chuẩn (Orthonormal)**: là tập trực giao mà mỗi vector đều là vector đơn vị ($\|\mathbf{u}_i\| = 1$).
- **Định lý 8 (Tính tọa độ không cần giải hệ!)**: Nếu $\{\mathbf{u}_1, \dots, \mathbf{u}_p\}$ là cơ sở trực giao của $W$ thì với mọi $\mathbf{y} \in W$:
  $$\mathbf{y} = c_1\mathbf{u}_1 + \dots + c_p\mathbf{u}_p \quad \text{với} \quad c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}$$
  *(Nếu cơ sở trực chuẩn thì chỉ cần $c_j = \mathbf{y} \cdot \mathbf{u}_j$!)*

### 2.2. Ma trận trực giao (Orthogonal Matrix)
- **Định nghĩa**: Ma trận $U$ cỡ $m \times n$ có các cột **trực chuẩn** $\iff U^T U = I_n$.
- **Định lý 9**: $U$ bảo toàn tích vô hướng, độ dài và tính trực giao:
  $$(U\mathbf{x}) \cdot (U\mathbf{y}) = \mathbf{x} \cdot \mathbf{y}, \quad \|U\mathbf{x}\| = \|\mathbf{x}\|$$
- **Ma trận trực giao vuông ($n \times n$)** (Định nghĩa 7): là ma trận **vuông** khả nghịch thỏa:
  $$U^{-1} = U^T \iff U^T U = U U^T = I_n$$
  *(Cảnh báo: Nhiều tài liệu gọi "ma trận trực giao" chỉ dành riêng cho ma trận **vuông** có các cột trực chuẩn!)*

---

## 3. Hình chiếu trực giao & Xấp xỉ tốt nhất (6.3)

![[viz_dstt_orthogonal_projection.png]]
*Hình chiếu trực giao $\hat{\mathbf{y}} = \mathrm{proj}_W(\mathbf{y})$ trong $\mathbb{R}^3$ (trái) và ứng dụng hồi quy bình phương nhỏ nhất OLS (phải).*

### 3.1. Hình chiếu lên 1 vector & lên không gian con $W$
- Hình chiếu của $\mathbf{y}$ lên đường thẳng sinh bởi $\mathbf{u}$:
  $$\operatorname{proj}_{\mathbf{u}}\mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}} \mathbf{u}$$
- **Định lý Phân tích trực giao (Định lý 11)**: Với mọi không gian con $W \subset \mathbb{R}^n$ và mọi $\mathbf{y} \in \mathbb{R}^n$, tồn tại **duy nhất** cách phân tích:
  $$\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}, \quad \text{với } \hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} \in W \text{ và } \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} \in W^\perp$$
- **Công thức tính $\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y}$**:
  - Nếu $\{\mathbf{u}_1, \dots, \mathbf{u}_p\}$ là **cơ sở trực giao** của $W$:
    $$\operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y}\cdot\mathbf{u}_1}{\mathbf{u}_1\cdot\mathbf{u}_1}\mathbf{u}_1 + \dots + \frac{\mathbf{y}\cdot\mathbf{u}_p}{\mathbf{u}_p\cdot\mathbf{u}_p}\mathbf{u}_p$$
  - Nếu $U = [\mathbf{u}_1 \; \dots \; \mathbf{u}_p]$ có các cột tạo thành **cơ sở trực chuẩn** của $W$ (Định lý 13):
    $$\operatorname{proj}_W \mathbf{y} = U U^T \mathbf{y}$$

### 3.2. Định lý Xấp xỉ tốt nhất (Best Approximation Theorem)
$\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y}$ là điểm nằm trong $W$ **gần $\mathbf{y}$ nhất**:
$$\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\| \quad \forall \mathbf{v} \in W,\; \mathbf{v} \neq \hat{\mathbf{y}}$$
Khoảng cách từ $\mathbf{y}$ đến $W$ chính là $\|\mathbf{y} - \operatorname{proj}_W \mathbf{y}\|$.

---

## 4. Không gian tích trong tổng quát (6.4)
Một **tích trong** $\langle \mathbf{u}, \mathbf{v} \rangle$ trên không gian vector $V$ là phép toán thỏa mãn 4 tiên đề: đối xứng, cộng tính, thuần nhất, và xác định dương ($\langle \mathbf{u}, \mathbf{u} \rangle \ge 0$, $= 0 \iff \mathbf{u} = \mathbf{0}$).
- Trên $\mathbb{P}_n$ (tại các điểm $t_0, \dots, t_n$): $\langle p, q \rangle = \sum_{i=0}^n p(t_i)q(t_i)$.
- Trên $C[a,b]$: $\langle f, g \rangle = \int_a^b f(t)g(t)\,dt$.
- **Bất đẳng thức Cauchy–Schwarz** (Định lý 14): $|\langle \mathbf{u}, \mathbf{v} \rangle| \le \|\mathbf{u}\| \|\mathbf{v}\|$.
- **Bất đẳng thức tam giác**: $\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|$.

---

## 5. Quá trình Gram–Schmidt & Phân tích $A = QR$ (6.5)

### 5.1. Thuật toán trực giao hóa Gram–Schmidt (Định lý 15)
Cho cơ sở bất kỳ $\{\mathbf{x}_1, \mathbf{x}_2, \dots, \mathbf{x}_p\}$ của không gian con $W$. Xây dựng cơ sở **trực giao** $\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ lần lượt như sau:
$$
\begin{aligned}
\mathbf{v}_1 &= \mathbf{x}_1 \\
\mathbf{v}_2 &= \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 \\
\mathbf{v}_3 &= \mathbf{x}_3 - \frac{\mathbf{x}_3 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 - \frac{\mathbf{x}_3 \cdot \mathbf{v}_2}{\mathbf{v}_2 \cdot \mathbf{v}_2}\mathbf{v}_2 \\
&\;\;\vdots \\
\mathbf{v}_k &= \mathbf{x}_k - \sum_{j=1}^{k-1} \frac{\mathbf{x}_k \cdot \mathbf{v}_j}{\mathbf{v}_j \cdot \mathbf{v}_j}\mathbf{v}_j
\end{aligned}
$$
- Muốn có **cơ sở trực chuẩn** $\{\mathbf{u}_1, \dots, \mathbf{u}_p\}$: chuẩn hóa ở bước cuối $\mathbf{u}_k = \frac{\mathbf{v}_k}{\|\mathbf{v}_k\|}$ (hoặc chuẩn hóa ngay từng bước!).

> [!tip] Mẹo tính tay nhanh khi Gram–Schmidt
> Ở mỗi bước, nếu $\mathbf{v}_k$ có phân số xấu, bạn có quyền **nhân $\mathbf{v}_k$ với một hằng số dương** (như mẫu số chung) cho tròn số nguyên trước khi dùng $\mathbf{v}_k$ ở bước tiếp theo! (Vì bội khác 0 không đổi phương trực giao, chỉ chuẩn hóa 1 lần cuối cùng).

### 5.2. Phân tích $A = QR$ (Định lý 16)
Nếu $A$ cỡ $m \times n$ có **các cột độc lập tuyến tính**, thì $A$ phân tích duy nhất thành:
$$A = QR$$
- $Q$ ($m \times n$): các cột là cơ sở **trực chuẩn** của $\operatorname{Col} A$ (tìm bằng Gram–Schmidt từ các cột của $A$).
- $R$ ($n \times n$): ma trận **tam giác trên** khả nghịch với **các phần tử trên đường chéo chính dương** ($r_{ii} > 0$).
- **Cách tính $R$ cực nhanh không cần công thức phức tạp**: Vì $Q^T Q = I_n$, nhân $Q^T$ vào bên trái $A = QR$ ta được ngay:
  $$R = Q^T A$$

---

## 6. Bài toán bình phương nhỏ nhất & Học máy (6.6 – 6.7)

### 6.1. Định nghĩa bài toán
Khi hệ $A\mathbf{x} = \mathbf{b}$ **vô nghiệm** ($\mathbf{b} \notin \operatorname{Col} A$), ta tìm **nghiệm bình phương nhỏ nhất** $\hat{\mathbf{x}} \in \mathbb{R}^n$ sao cho sai số $\|\mathbf{b} - A\mathbf{x}\|$ nhỏ nhất:
$$\|\mathbf{b} - A\hat{\mathbf{x}}\| \le \|\mathbf{b} - A\mathbf{x}\| \quad \forall \mathbf{x} \in \mathbb{R}^n$$
Theo Định lý Xấp xỉ tốt nhất, $A\hat{\mathbf{x}}$ phải chính là hình chiếu trực giao $\hat{\mathbf{b}} = \operatorname{proj}_{\operatorname{Col} A}\mathbf{b}$, tức $\mathbf{b} - A\hat{\mathbf{x}} \perp \operatorname{Col} A \iff A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}$.

### 6.2. Hệ phương trình chuẩn (Normal Equations) (Định lý 17 & 18)
Tập nghiệm bình phương nhỏ nhất của $A\mathbf{x} = \mathbf{b}$ trùng với tập nghiệm của **hệ chuẩn**:
$$A^T A \hat{\mathbf{x}} = A^T \mathbf{b}$$
- Hệ chuẩn **luôn có nghiệm**.
- **Điều kiện nghiệm duy nhất** (Định lý 18): Các cột của $A$ **ĐLTT** $\iff A^T A$ **khả nghịch**, khi đó:
  $$\hat{\mathbf{x}} = (A^T A)^{-1} A^T \mathbf{b}$$
- **Giải bằng phân tích $QR$** (ổn định số học hơn $A^TA$): Nếu $A = QR$ thì:
  $$R\hat{\mathbf{x}} = Q^T \mathbf{b} \implies \hat{\mathbf{x}} = R^{-1} Q^T \mathbf{b}$$
  *(Giải hệ tam giác trên $R\hat{\mathbf{x}} = Q^T\mathbf{b}$ bằng thế ngược).*

### 6.3. Ứng dụng: Hồi quy tuyến tính & Học máy (6.7)
Cho tập dữ liệu $(x_1, y_1), \dots, (x_n, y_n)$:
- **Đường thẳng hồi quy** $y = \beta_0 + \beta_1 x$: Lập ma trận thiết kế $X = \begin{bmatrix} 1 & x_1 \\ 1 & x_2 \\ \vdots & \vdots \\ 1 & x_n \end{bmatrix}$, $\boldsymbol{\beta} = \begin{bmatrix} \beta_0 \\ \beta_1 \end{bmatrix}$, $\mathbf{y} = \begin{bmatrix} y_1 \\ \vdots \\ y_n \end{bmatrix}$. Giải hệ chuẩn:
  $$X^T X \hat{\boldsymbol{\beta}} = X^T \mathbf{y}$$
- **Mô hình tuyến tính tổng quát** (tuyến tính theo tham số $\beta_j$):
  - Parabol $y = \beta_0 + \beta_1 x + \beta_2 x^2 \implies$ cột $X$ là $[1, x_i, x_i^2]$.
  - Hồi quy đa biến $y = \beta_0 + \beta_1 u + \beta_2 v \implies$ cột $X$ là $[1, u_i, v_i]$.

---

## ⚠️ Lỗi thường gặp cần tránh
1. **Dùng công thức $\operatorname{proj}_W \mathbf{y} = \sum \frac{\mathbf{y}\cdot\mathbf{u}_i}{\mathbf{u}_i\cdot\mathbf{u}_i}\mathbf{u}_i$ khi tập $\{\mathbf{u}_i\}$ KHÔNG trực giao**: Công thức này **CHỈ đúng** khi $\{\mathbf{u}_i\}$ là cơ sở **trực giao**! Nếu chưa trực giao thì phải Gram–Schmidt trước hoặc dùng bình phương nhỏ nhất $\operatorname{proj}_{\operatorname{Col} A}\mathbf{y} = A(A^TA)^{-1}A^T\mathbf{y}$.
2. **Nhầm $U U^T$ với $U^T U$**: Với $U_{m\times n}$ có các cột trực chuẩn ($m > n$), $U^T U = I_n$, nhưng **$U U^T \neq I_m$** — $U U^T$ chính là **ma trận chiếu trực giao** lên $\operatorname{Col} U$!
3. **Quên điều kiện trên đường chéo chính của $R$**: Trong phân tích $A = QR$, phải chuẩn hóa cột $Q$ sao cho các phần tử đường chéo $r_{ii} > 0$ (nếu tính $R = Q^TA$ mà ra $r_{ii} < 0$ là chuẩn hóa ngược dấu).
