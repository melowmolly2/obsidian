---
title: "[Pattern] Dạng toàn phương - Tiêu chuẩn Sylvester, Định luật Quán tính & Chéo hóa Trực giao"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/khoang-gian-vector
aliases:
  - "[Pattern] Dạng toàn phương"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Quadratic-Forms]]"
  - "[[Pattern-DS-Spectral-Theorem]]"
  - "[[Pattern-DS-Jordan-Form]]"
priority: core
study_status: todo
---

# 📐 DẠNG TOÀN PHƯƠNG (QUADRATIC FORMS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững lý thuyết dạng toàn phương thực và phức, ánh xạ song tuyến tính đối xứng liên kết, các phương pháp đưa về dạng chính tắc (phương pháp Gauss-Lagrange, phương pháp Jacobi, phương pháp biến đổi trực giao), Định luật quán tính Sylvester và bộ ba chỉ số $(p, q, r)$, tiêu chuẩn Sylvester kiểm tra dấu xác định, phân tích Cholesky $A = L L^T$, cực trị thương số Rayleigh và bài toán chéo hóa đồng thời hai dạng toàn phương. Pattern **nền tảng, xuất hiện thường xuyên trong kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2019, 2018, DS 2026 Tuần 2-4).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Dạng toàn phương (Quadratic Form - $Q(x) = x^T A x$), ánh xạ song tuyến tính đối xứng (Symmetric Bilinear Form - $B(x, y)$), ma trận đối xứng thực ($A = A^T$), ma trận tương hợp (Congruent matrices: $B = C^T A C$), phép biến đổi tuyến tính không suy biến, dạng chính tắc (Canonical form: $\sum c_i y_i^2$), dạng chuẩn tắc (Normal form: $\sum y_i^2 - \sum y_j^2$), định luật quán tính Sylvester (Sylvester's Law of Inertia), chỉ số quán tính dương ($p$), chỉ số quán tính âm ($q$), chỉ số suy biến ($r$), dấu xác định (xác định dương - positive definite, xác định âm - negative definite, bán xác định - semidefinite, không xác định - indefinite), tiêu chuẩn Sylvester (định thức con chính góc $\Delta_k$), phân tích Cholesky ($A = L L^T$), thương số Rayleigh, chéo hóa đồng thời (Simultaneous diagonalization).
- **Dạng toán OLP thường gặp**:
  - Đưa dạng toàn phương về dạng chính tắc bằng phương pháp Lagrange (hoàn thiện bình phương)
  - Đưa dạng toàn phương về dạng chính tắc bằng phép biến đổi trực giao (sử dụng Định lý Phổ)
  - Xác định dấu của dạng toàn phương phụ thuộc tham số $m$ bằng tiêu chuẩn Sylvester
  - Tìm chỉ số quán tính $(p, q, r)$ và chứng minh tính bất biến qua quan hệ tương hợp ma trận
  - Tìm giá trị lớn nhất, giá trị nhỏ nhất của dạng toàn phương trên mặt cầu đơn vị $\|x\| = 1$
  - Chéo hóa đồng thời hai dạng toàn phương khi một dạng là xác định dương
  - Ứng dụng phân tích Cholesky chứng minh bất đẳng thức định thức (Hadamard, Fischer)

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Dạng Toàn phương và Ma trận Đối xứng Liên kết
Cho $V$ là không gian vector $n$ chiều trên trường $\mathbb{R}$.
> **Định nghĩa**: Một ánh xạ $Q: V \to \mathbb{R}$ được gọi là một **dạng toàn phương** nếu tồn tại một ánh xạ song tuyến tính đối xứng $B: V \times V \to \mathbb{R}$ sao cho:
> $$ Q(x) = B(x, x) \quad (\forall x \in V) $$
> Công thức phân cực (Polarization identity):
> $$ B(x, y) = \frac{1}{2} [Q(x + y) - Q(x) - Q(y)] = \frac{1}{4} [Q(x + y) - Q(x - y)] $$

Trong một cơ sở chính tắc $\{e_1, \dots, e_n\}$ của $\mathbb{R}^n$, với $x = (x_1, \dots, x_n)^T$:
$$ Q(x) = \sum_{i=1}^n \sum_{j=1}^n a_{ij} x_i x_j = \sum_{i=1}^n a_{ii} x_i^2 + 2 \sum_{1 \le i < j \le n} a_{ij} x_i x_j = x^T A x $$
trong đó $A = (a_{ij}) \in M_n(\mathbb{R})$ là **ma trận đối xứng duy nhất** ($A = A^T$) liên kết với $Q$:
- Phần tử trên đường chéo: $a_{ii} =$ hệ số của số hạng $x_i^2$.
- Phần tử ngoài đường chéo ($i \neq j$): $a_{ij} = a_{ji} = \frac{1}{2} \times$ hệ số của số hạng tích chéo $x_i x_j$.

### 2.2. Quan hệ Tương hợp và Đổi Cơ sở
Khi đổi sang cơ sở mới với ma trận chuyển cơ sở khả nghịch $C \in GL_n(\mathbb{R})$ ($x = C y$):
$$ Q(x) = (C y)^T A (C y) = y^T (C^T A C) y = y^T B y $$
Hai ma trận $A$ và $B$ được gọi là **tương hợp (congruent)** nếu tồn tại $C \in GL_n(\mathbb{R})$ sao cho:
$$ B = C^T A C $$
*Chú ý phân biệt*: Tương hợp ($B = C^T A C$) khác với đồng dạng ($B = C^{-1} A C$). Hai quan hệ này chỉ trùng nhau khi $C$ là ma trận trực giao ($C^T = C^{-1}$).

### 2.3. Định luật Quán tính Sylvester (Sylvester's Law of Inertia)
> [!theorem] **Định luật Quán tính Sylvester**
> Mọi dạng toàn phương thực $Q(x)$ trên $\mathbb{R}^n$ đều có thể đưa về dạng chính tắc:
> $$ Q(y) = \sum_{i=1}^p y_i^2 - \sum_{j=p+1}^{p+q} y_j^2 + 0 \cdot \sum_{k=p+q+1}^n y_k^2 $$
> thông qua một phép đổi biến khả nghịch tuyến tính $x = C y$.
> Khi đó, bộ ba số nguyên không âm $(p, q, r)$ trong đó:
> - $p$: **Chỉ số quán tính dương** (số hệ số dương)
> - $q$: **Chỉ số quán tính âm** (số hệ số âm)
> - $r = n - (p + q)$: **Chỉ số suy biến** (số hệ số 0, hay số chiều hạch $\dim \ker(A)$)
> là các **bất biến tuyệt đối** của dạng toàn phương $Q$, hoàn toàn không phụ thuộc vào phép đổi biến hay phương pháp chéo hóa được chọn.
> Hạng của dạng toàn phương: $\text{rank}(Q) = \text{rank}(A) = p + q$.
> Dấu hiệu đặc trưng: $\text{sgn}(Q) = p - q$.

### 2.4. Phân loại Dấu của Dạng Toàn phương
Cho dạng toàn phương $Q(x) = x^T A x$ trên $\mathbb{R}^n$.

| Phân loại dấu | Định nghĩa toán học | Điều kiện qua Giá trị riêng | Điều kiện qua Quán tính |
|---------------|---------------------|-----------------------------|-------------------------|
| **Xác định dương** ($A \succ 0$) | $Q(x) > 0, \ \forall x \neq 0$ | Mọi $\lambda_i > 0$ | $p = n, q = 0, r = 0$ |
| **Xác định âm** ($A \prec 0$) | $Q(x) < 0, \ \forall x \neq 0$ | Mọi $\lambda_i < 0$ | $p = 0, q = n, r = 0$ |
| **Bán xác định dương** ($A \succeq 0$) | $Q(x) \ge 0, \ \forall x$ | Mọi $\lambda_i \ge 0$ | $q = 0, p \le n$ |
| **Bán xác định âm** ($A \preceq 0$) | $Q(x) \le 0, \ \forall x$ | Mọi $\lambda_i \le 0$ | $p = 0, q \le n$ |
| **Không xác định (Indefinite)** | Tồn tại $x, y$ sao cho $Q(x) > 0, Q(y) < 0$ | Tồn tại $\lambda_i > 0$ và $\lambda_j < 0$ | $p > 0$ và $q > 0$ |

### 2.5. Tiêu chuẩn Sylvester (Sylvester's Criterion)
Xét ma trận đối xứng thực $A = (a_{ij})_{n \times n}$.
Định thức con chính góc (Leading Principal Minors) thứ $k$ là:
$$ \Delta_k = \det(A_{1..k, 1..k}) = \begin{vmatrix} a_{11} & a_{12} & \dots & a_{1k} \\ a_{21} & a_{22} & \dots & a_{2k} \\ \vdots & \vdots & \ddots & \vdots \\ a_{k1} & a_{k2} & \dots & a_{kk} \end{vmatrix} \quad (k = 1, 2, \dots, n) $$

> [!theorem] **Tiêu chuẩn Sylvester cho Dấu xác định**
> 1. **Dương xác định**: Ma trận $A$ là xác định dương ($A \succ 0$) khi và chỉ khi **tất cả các định thức con chính góc đều dương**:
>    $$ \Delta_1 > 0, \quad \Delta_2 > 0, \quad \Delta_3 > 0, \quad \dots, \quad \Delta_n > 0 $$
> 2. **Âm xác định**: Ma trận $A$ là xác định âm ($A \prec 0$) khi và chỉ khi các định thức con chính góc **đổi dấu xen kẽ, bắt đầu từ số âm**:
>    $$ (-1)^k \Delta_k > 0 \iff \Delta_1 < 0, \quad \Delta_2 > 0, \quad \Delta_3 < 0, \quad \Delta_4 > 0, \quad \dots $$
> 3. **Bán xác định dương**: Ma trận $A$ là bán xác định dương ($A \succeq 0$) khi và chỉ khi **TẤT CẢ các định thức con chính** (tổng cộng $2^n - 1$ định thức con đối xứng qua đường chéo chính, KHÔNG chỉ riêng định thức góc) đều $\ge 0$.

### 2.6. Phân tích Cholesky
> [!theorem] **Định lý Phân tích Cholesky**
> Cho $A \in M_n(\mathbb{R})$ là ma trận đối xứng thực. Khi đó:
> $$ A \text{ xác định dương } (A \succ 0) \iff \exists ! L \text{ tam giác dưới có đường chéo dương sao cho } A = L L^T $$
> Thuật toán tính các phần tử của $L = (l_{ij})$:
> - Phần tử đường chéo:
>   $$ l_{ii} = \sqrt{a_{ii} - \sum_{k=1}^{i-1} l_{ik}^2} $$
> - Phần tử dưới đường chéo ($j > i$):
>   $$ l_{ji} = \frac{1}{l_{ii}} \left( a_{ji} - \sum_{k=1}^{i-1} l_{jk} l_{ik} \right) $$

### 2.7. Chéo hóa Đồng thời hai Dạng Toàn phương
> [!theorem] **Định lý Chéo hóa Đồng thời**
> Cho hai dạng toàn phương thực $Q_1(x) = x^T A x$ và $Q_2(x) = x^T B x$.
> Nếu một trong hai dạng toàn phương là **xác định dương** (giả sử $A \succ 0$), thì luôn tồn tại một ma trận khả nghịch $C \in GL_n(\mathbb{R})$ làm chéo hóa đồng thời cả hai ma trận:
> $$ C^T A C = I_n, \qquad C^T B C = \Lambda = \text{diag}(\mu_1, \dots, \mu_n) $$
> trong đó các số $\mu_i$ chính là các giá trị riêng của bài toán giá trị riêng tổng quát:
> $$ B v = \mu A v \iff A^{-1} B v = \mu v $$

---

## 3. BẢNG SO SÁNH 3 PHƯƠNG PHÁP CHÉO HÓA DẠNG TOÀN PHƯƠNG

| Tiêu chí | Phương pháp Gauss-Lagrange | Phương pháp Jacobi | Phương pháp Biến đổi Trực giao |
|----------|----------------------------|--------------------|--------------------------------|
| **Bản chất giải thuật** | Hoàn thiện bình phương liên tiếp theo từng biến | Dùng công thức tỷ số các định thức con $\Delta_k$ | Tìm giá trị riêng và vector riêng của $A$ |
| **Điều kiện áp dụng** | Luôn áp dụng được cho mọi dạng toàn phương | Cần tất cả $\Delta_k \neq 0$ ($k=1..n$) | Luôn áp dụng được cho mọi ma trận đối xứng |
| **Cơ sở thu được** | Cơ sở bất kỳ (không trực chuẩn) | Cơ sở liên hợp / trực giao với $A$ | **Cơ sở trực chuẩn** (bảo toàn độ dài và góc) |
| **Dạng chính tắc** | $\sum c_i y_i^2$ ($c_i$ tùy thuộc cách gom) | $\sum_{k=1}^n \frac{\Delta_{k-1}}{\Delta_k} y_k^2$ | $\sum_{i=1}^n \lambda_i y_i^2$ ($\lambda_i$ là giá trị riêng) |
| **Độ ưu tiên trong OLP** | Tối ưu khi cần tìm nhanh quán tính $(p,q,r)$ | Hữu ích khi ma trận đã biết sẵn định thức con | Bắt buộc khi bài toán yêu cầu cơ sở trực giao / cực trị |

---

## 4. THUẬT TOÁN GAUSS-LAGRANGE HOÀN THIỆN BÌNH PHƯƠNG

```mermaid
graph TD
    A["Dạng toàn phương Q x1,...,xn"] --> B{"Có chứa số hạng bình phương xi^2?"}
    B -- "Có (Giả sử a11 != 0)" --> C["Gom toàn bộ số hạng chứa x1: a11(x1 + ...)^2"]
    C --> D["Khai triển và trừ bù lượng dư sang các biến còn lại x2,...,xn"]
    D --> E["Lặp lại thuật toán trên dạng toàn phương n-1 biến"]
    B -- "Không (Mọi aii = 0, tồn tại aij != 0)" --> F["Đổi biến phụ: xi = yi + yj, xj = yi - yj"]
    F --> G["Tạo ra số hạng bình phương 2aij(yi^2 - yj^2)"]
    G --> C
```

---

## 5. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Chéo hóa bằng Phương pháp Gauss-Lagrange (Trường hợp không có bình phương)
> **Đề bài**: Đưa dạng toàn phương sau về dạng chính tắc bằng phương pháp Gauss-Lagrange và xác định bộ ba chỉ số quán tính $(p, q, r)$:
> $$ Q(x_1, x_2, x_3) = 2x_1 x_2 + 4x_1 x_3 - 6x_2 x_3 $$
> 
> **Lời giải**:
> 1. Dạng toàn phương $Q$ không chứa bất kỳ số hạng bình phương nào ($a_{11} = a_{22} = a_{33} = 0$).
>    Số hạng tích chéo khác không đầu tiên là $2x_1 x_2$.
> 2. Thực hiện đổi biến phụ để tạo ra số hạng bình phương:
>    $$ \begin{cases} x_1 = y_1 + y_2 \\ x_2 = y_1 - y_2 \\ x_3 = y_3 \end{cases} $$
> 3. Thay vào biểu thức của $Q$:
>    $$ Q = 2(y_1 + y_2)(y_1 - y_2) + 4(y_1 + y_2)y_3 - 6(y_1 - y_2)y_3 $$
>    $$ = 2(y_1^2 - y_2^2) + (4y_1 + 4y_2 - 6y_1 + 6y_2)y_3 = 2y_1^2 - 2y_2^2 - 2y_1 y_3 + 10y_2 y_3 $$
> 4. Bây giờ biểu thức đã có các số hạng bình phương $y_1^2$ và $y_2^2$.
>    - Gom theo biến $y_1$:
>      $$ 2y_1^2 - 2y_1 y_3 = 2\left( y_1^2 - y_1 y_3 + \frac{1}{4}y_3^2 \right) - \frac{1}{2}y_3^2 = 2\left( y_1 - \frac{1}{2}y_3 \right)^2 - \frac{1}{2}y_3^2 $$
>    - Thay vào $Q$:
>      $$ Q = 2\left( y_1 - \frac{1}{2}y_3 \right)^2 - 2y_2^2 + 10y_2 y_3 - \frac{1}{2}y_3^2 $$
>    - Gom theo biến $y_2$:
>      $$ -2y_2^2 + 10y_2 y_3 = -2\left( y_2^2 - 5y_2 y_3 + \frac{25}{4}y_3^2 \right) + \frac{25}{2}y_3^2 = -2\left( y_2 - \frac{5}{2}y_3 \right)^2 + \frac{25}{2}y_3^2 $$
>    - Kết hợp các số hạng chứa $y_3$:
>      $$ \frac{25}{2}y_3^2 - \frac{1}{2}y_3^2 = 12y_3^2 $$
> 5. Dạng chính tắc thu được:
>    $$ Q = 2\left( y_1 - \frac{1}{2}y_3 \right)^2 - 2\left( y_2 - \frac{5}{2}y_3 \right)^2 + 12y_3^2 $$
>    Đặt các biến chính tắc:
>    $$ \begin{cases} z_1 = y_1 - \frac{1}{2}y_3 \\ z_2 = y_2 - \frac{5}{2}y_3 \\ z_3 = y_3 \end{cases} \implies Q = 2z_1^2 - 2z_2^2 + 12z_3^2 $$
> 6. Bộ ba chỉ số quán tính:
>    Có 2 hệ số dương ($+2, +12$) và 1 hệ số âm ($-2$):
>    $$ (p, q, r) = (2, 1, 0) $$
>    Dạng toàn phương là **không xác định (indefinite)**.

### Ví dụ 2: Khảo sát dấu dạng toàn phương chứa tham số bằng Tiêu chuẩn Sylvester
> **Đề bài**: Cho dạng toàn phương trên $\mathbb{R}^3$:
> $$ Q(x, y, z) = x^2 + 2y^2 + 5z^2 + 2mxy + 2xz + 4yz $$
> Tìm tất cả các giá trị của tham số thực $m$ để $Q$ là xác định dương.
> 
> **Lời giải**:
> 1. Viết ma trận đối xứng $A$ của dạng toàn phương $Q$:
>    - Đường chéo: $a_{11} = 1, a_{22} = 2, a_{33} = 5$.
>    - Ngoài đường chéo: $a_{12} = m, a_{13} = 1, a_{23} = 2$.
>    $$ A = \begin{pmatrix} 1 & m & 1 \\ m & 2 & 2 \\ 1 & 2 & 5 \end{pmatrix} $$
> 2. Tính các định thức con chính góc $\Delta_1, \Delta_2, \Delta_3$:
>    - $\Delta_1 = 1 > 0$ (luôn thỏa mãn).
>    - $\Delta_2 = \begin{vmatrix} 1 & m \\ m & 2 \end{vmatrix} = 2 - m^2$.
>    - $\Delta_3 = \det(A)$: Khai triển theo dòng 1:
>      $$ \det(A) = 1 \begin{vmatrix} 2 & 2 \\ 2 & 5 \end{vmatrix} - m \begin{vmatrix} m & 2 \\ 1 & 5 \end{vmatrix} + 1 \begin{vmatrix} m & 2 \\ 1 & 2 \end{vmatrix} $$
>      $$ = 1(10 - 4) - m(5m - 2) + 1(2m - 2) = 6 - 5m^2 + 2m + 2m - 2 = -5m^2 + 4m + 4 $$
> 3. Áp dụng tiêu chuẩn Sylvester: $Q$ xác định dương $\iff \begin{cases} \Delta_1 > 0 \\ \Delta_2 > 0 \\ \Delta_3 > 0 \end{cases}$:
>    $$ \begin{cases} 2 - m^2 > 0 \\ -5m^2 + 4m + 4 > 0 \end{cases} \iff \begin{cases} -\sqrt{2} < m < \sqrt{2} \\ \frac{2 - 2\sqrt{6}}{5} < m < \frac{2 + 2\sqrt{6}}{5} \end{cases} $$
>    Tính giá trị xấp xỉ: $\sqrt{2} \approx 1.414$, $\frac{2 - 2\sqrt{6}}{5} \approx \frac{2 - 4.899}{5} = -0.58$, $\frac{2 + 2\sqrt{6}}{5} \approx 1.38$.
> 4. Giao hai khoảng nghiệm:
>    $$ \frac{2 - 2\sqrt{6}}{5} < m < \frac{2 + 2\sqrt{6}}{5} $$
>    **Kết luận**: Dạng toàn phương $Q$ xác định dương khi và chỉ khi $m \in \left( \frac{2 - 2\sqrt{6}}{5}, \frac{2 + 2\sqrt{6}}{5} \right)$.

---

## 6. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Dạng toàn phương**
> - ❌ **Quên chia đôi hệ số tích chéo $x_i x_j$ khi lập ma trận $A$**: Số hạng là $4xy$ thì phần tử ma trận là $a_{12} = a_{21} = 2$, KHÔNG phải 4!
> - ❌ **Áp dụng sai tiêu chuẩn Sylvester cho ma trận bán xác định dương**:
>   Khẳng định rằng "$\Delta_1 \ge 0, \dots, \Delta_n \ge 0 \implies A \succeq 0$" là **HOÀN TOÀN SAI**!
>   *Phản ví dụ*: $A = \begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix}$ có $\Delta_1 = 0 \ge 0$ và $\Delta_2 = 0 \ge 0$, nhưng $A$ có giá trị riêng $-1 < 0$ nên không bán xác định dương. Để kiểm tra bán xác định dương, BẮT BUỘC tất cả các định thức con chính (kể cả định thức con của các phần tử đường chéo khác góc như $a_{22}$) đều phải $\ge 0$.
> - ❌ **Nhầm lẫn giữa dấu của ma trận âm xác định**: Âm xác định KHÔNG PHẢI là tất cả $\Delta_k < 0$, mà phải **đổi dấu xen kẽ**: $\Delta_1 < 0, \Delta_2 > 0, \Delta_3 < 0, \dots$.
> - ❌ **Nghĩ rằng phép chéo hóa Lagrange cho cơ sở trực giao**: Cơ sở thu được từ phương pháp Lagrange nói chung KHÔNG trực giao. Muốn cơ sở trực chuẩn bắt buộc phải dùng Định lý Phổ.

---

## 7. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A \in M_n(\mathbb{R})$ đối xứng thực. Chứng minh rằng $A$ là xác định dương khi và chỉ khi tồn tại ma trận khả nghịch $P \in GL_n(\mathbb{R})$ sao cho $A = P^T P$.
> 
> **Lời giải**:
> 1. **Chứng minh chiều đảo ($\Longleftarrow$)**:
>    - Giả sử tồn tại ma trận khả nghịch $P \in GL_n(\mathbb{R})$ sao cho $A = P^T P$.
>    - Với mọi vector $x \in \mathbb{R}^n$ với $x \neq 0$:
>      $$ x^T A x = x^T (P^T P) x = (P x)^T (P x) = \|P x\|^2 $$
>    - Vì $P$ là ma trận khả nghịch và $x \neq 0$, ta có $P x \neq 0$.
>    - Do đó chuẩn Euclid $\|P x\| > 0 \implies x^T A x = \|P x\|^2 > 0$.
>    - Theo định nghĩa, ma trận $A$ là xác định dương.
> 
> 2. **Chứng minh chiều thuận ($\implies$)**:
>    - Giả sử $A$ là ma trận đối xứng thực xác định dương ($A \succ 0$).
>    - Theo **Định lý Phổ thực**, tồn tại ma trận trực giao $Q \in O(n)$ ($Q^T = Q^{-1}$) sao cho:
>      $$ Q^T A Q = \Lambda = \text{diag}(\lambda_1, \lambda_2, \dots, \lambda_n) $$
>      trong đó $\lambda_1, \dots, \lambda_n$ là các giá trị riêng của $A$.
>    - Vì $A$ xác định dương, tất cả các giá trị riêng đều thực sự dương: $\lambda_i > 0$ ($\forall i = 1, \dots, n$).
>    - Xét ma trận đường chéo căn bậc hai:
>      $$ \Lambda^{1/2} = \text{diag}(\sqrt{\lambda_1}, \sqrt{\lambda_2}, \dots, \sqrt{\lambda_n}) $$
>      Rõ ràng $\Lambda^{1/2}$ là ma trận khả nghịch và thỏa mãn $(\Lambda^{1/2})^T \Lambda^{1/2} = \Lambda$.
>    - Từ đẳng thức $A = Q \Lambda Q^T$, ta biến đổi:
>      $$ A = Q (\Lambda^{1/2} \Lambda^{1/2}) Q^T = (Q \Lambda^{1/2}) (\Lambda^{1/2} Q^T) = (Q \Lambda^{1/2}) (Q \Lambda^{1/2})^T $$
>    - Đặt $P = (Q \Lambda^{1/2})^T = \Lambda^{1/2} Q^T$.
>      Vì $\det(P) = \det(\Lambda^{1/2}) \det(Q^T) = \left(\prod \sqrt{\lambda_i}\right) (\pm 1) \neq 0$, ma trận $P$ là khả nghịch ($P \in GL_n(\mathbb{R})$).
>    - Khi đó:
>      $$ P^T P = (Q \Lambda^{1/2}) (\Lambda^{1/2} Q^T) = A $$
> 3. **Kết luận**:
>    Ma trận $A$ xác định dương khi và chỉ khi $A = P^T P$ với $P$ khả nghịch.

---

## 8. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Quadratic-Forms]]
- **Chuyên đề Định lý Phổ**: [[Pattern-DS-Spectral-Theorem]]
- **Chuyên đề Bất đẳng thức Ma trận**: [[Pattern-DS-Rank-Inequalities]]
- **MOC Đại số**: [[02-MOC-Dai-So#2️⃣ KHÔNG GIAN VECTOR & BIẾN ĐỔI TUYẾN TÍNH (Nâng cao - Cốt lõi)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]