---
title: "[Pattern] Phương Trình Vi Phân Tuyến Tính - Hệ Số Hằng Số, Wronskian, Biến Thiên Hằng Số & Hệ PTVP"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/ptvp
aliases:
  - "[Pattern] Phương trình vi phân tuyến tính"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Linear-ODE]]"
  - "[[Pattern-GT-Differential-Inequality]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
priority: core
study_status: todo
---

# 📐 PHƯƠNG TRÌNH VI PHÂN TUYẾN TÍNH (LINEAR ORDINARY DIFFERENTIAL EQUATIONS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững toàn bộ cấu trúc đại số và giải tích của phương trình vi phân tuyến tính cấp $n$ và hệ phương trình vi phân: Cấu trúc không gian nghiệm $n$ chiều của PTVP thuần nhất, Phương trình đặc trưng đa thức với nghiệm thực và phức bội, Phương pháp hệ số bất định (Undetermined Coefficients) cho vế phải dạng chuẩn, Định thức Wronskian $W(y_1, \dots, y_n)$ và Công thức Liouville-Abel, Phương pháp biến thiên hằng số Lagrange (Variation of Parameters) giải nghiệm riêng với vế phải bất kỳ, Phương trình Euler-Cauchy $a x^2 y'' + b x y' + c y = f(x)$, và Hệ PTVP cấp 1 $\mathbf{x}' = A\mathbf{x} + \mathbf{f}(t)$ qua hàm mũ ma trận $e^{At}$ cùng tiêu chuẩn ổn định nghiệm Lyapunov. Pattern **nền tảng cốt lõi trong đề thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 1-2).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: PTVP tuyến tính cấp hai ($y'' + p(x)y' + q(x)y = f(x)$), PTVP cấp $n$ hệ số hằng số ($\sum a_k y^{(k)} = f(x)$), phương trình đặc trưng ($P(r) = 0$), nghiệm riêng (Particular solution $y_p$), nghiệm tổng quát ($y = y_h + y_p$), định thức Wronskian ($W(y_1, y_2)$), công thức Liouville-Abel ($W(x) = W(x_0)e^{-\int p}$), phương pháp biến thiên hằng số Lagrange, phương trình Euler-Cauchy ($x^2 y'' + a x y' + b y = 0$), hệ PTVP tuyến tính cấp 1 ($\mathbf{x}' = A \mathbf{x} + \mathbf{f}(t)$), hàm mũ ma trận ($e^{At}$), ma trận nghiệm cơ bản (Fundamental matrix $\Phi(t)$), tính ổn định tiệm cận (Asymptotic stability - phần thực các giá trị riêng $\text{Re}(\lambda) < 0$).
- **Dạng toán OLP thường gặp**:
  - Giải PTVP tuyến tính cấp hai hệ số hằng số với vế phải có hiện tượng cộng hưởng (nghiệm bội $x^s e^{\alpha x}$)
  - Tìm nghiệm riêng bằng phương pháp biến thiên hằng số khi vế phải chứa các hàm không sơ cấp như $\tan x, \sec x, \frac{1}{\cos x}, \frac{1}{1+e^x}$
  - Khảo sát phương trình Euler-Cauchy bậc hai và bậc ba bằng phép đổi biến logarit $x = e^t$
  - Cho trước một nghiệm $y_1(x)$, tìm nghiệm độc lập tuyến tính thứ hai $y_2(x)$ thông qua công thức Liouville-Abel cho Wronskian
  - Giải hệ phương trình vi phân tuyến tính $\mathbf{x}' = A\mathbf{x}$ bằng cách chéo hóa ma trận hoặc đưa về dạng chuẩn tắc Jordan
  - Đánh giá giới hạn tiệm cận của nghiệm khi $t \to +\infty$ qua dấu của phần thực các giá trị riêng của ma trận hệ số

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Cấu Trúc Không Gian Nghiệm Của PTVP Tuyến Tính

Xét PTVP tuyến tính cấp $n$:
$$ L[y] = y^{(n)} + a_{n-1}(x) y^{(n-1)} + \dots + a_1(x) y' + a_0(x) y = f(x) $$
với các hệ số $a_k(x)$ và vế phải $f(x)$ liên tục trên khoảng $I$.

> [!theorem] **Cấu Trúc Nghiệm Tuyến Tính**
> 1. **Phương trình thuần nhất ($f(x) \equiv 0$)**:
>    Tập hợp tất cả các nghiệm của phương trình thuần nhất $L[y] = 0$ tạo thành một **không gian véc-tơ $n$ chiều** trên $\mathbb{R}$.
>    Nếu $\{y_1, y_2, \dots, y_n\}$ là một hệ nghiệm cơ bản (độc lập tuyến tính) thì nghiệm tổng quát thuần nhất có dạng:
>    $$ y_h(x) = C_1 y_1(x) + C_2 y_2(x) + \dots + C_n y_n(x) \quad (C_i \in \mathbb{R}) $$
> 2. **Phương trình không thuần nhất ($f(x) \not\equiv 0$)**:
>    Nghiệm tổng quát của phương trình không thuần nhất $L[y] = f(x)$ là tổng của nghiệm tổng quát thuần nhất và một nghiệm riêng bất kỳ:
>    $$ y(x) = y_h(x) + y_p(x) $$

---

### 2.2. PTVP Hệ Số Hằng Số & Phương Trình Đặc Trưng

Xét phương trình thuần nhất cấp hai hệ số hằng số:
$$ a y'' + b y' + c y = 0 \qquad (a \neq 0) $$
Phương trình đặc trưng tương ứng là:
$$ a r^2 + b r + c = 0 $$

| Trường hợp nghiệm của PT đặc trưng | Cặp nghiệm cơ bản $\{y_1(x), y_2(x)\}$ | Nghiệm tổng quát $y_h(x)$ |
|-------------------------------------|---------------------------------------|---------------------------|
| **Hai nghiệm thực phân biệt** $r_1 \neq r_2$ ($\Delta > 0$) | $\{e^{r_1 x}, e^{r_2 x}\}$ | $y_h = C_1 e^{r_1 x} + C_2 e^{r_2 x}$ |
| **Nghiệm thực kép** $r_1 = r_2 = r_0$ ($\Delta = 0$) | $\{e^{r_0 x}, x e^{r_0 x}\}$ | $y_h = (C_1 + C_2 x) e^{r_0 x}$ |
| **Cặp nghiệm phức liên hợp** $r = \alpha \pm i\beta$ ($\Delta < 0$) | $\{e^{\alpha x} \cos(\beta x), e^{\alpha x} \sin(\beta x)\}$ | $y_h = e^{\alpha x} (C_1 \cos(\beta x) + C_2 \sin(\beta x))$ |

*Tổng quát cho cấp $n$*: Nếu nghiệm $r_0$ có bội $m$, nó đóng góp $m$ nghiệm độc lập: $e^{r_0 x}, x e^{r_0 x}, x^2 e^{r_0 x}, \dots, x^{m-1} e^{r_0 x}$.

---

### 2.3. Phương Pháp Hệ Số Bất Định (Undetermined Coefficients)

Dành cho vế phải có dạng tích đa thức, mũ, lượng giác:
$$ f(x) = e^{\alpha x} [P_m(x) \cos(\beta x) + Q_n(x) \sin(\beta x)] $$
Xét số phức đặc trưng $\gamma = \alpha + i\beta$:
- **Nếu $\gamma$ không phải là nghiệm của phương trình đặc trưng** (bội $s = 0$):
  $$ y_p(x) = e^{\alpha x} [R_k(x) \cos(\beta x) + S_k(x) \sin(\beta x)] $$
- **Nếu $\gamma$ là nghiệm của phương trình đặc trưng với bội số $s \ge 1$** (hiện tượng cộng hưởng):
  $$ y_p(x) = x^s e^{\alpha x} [R_k(x) \cos(\beta x) + S_k(x) \sin(\beta x)] $$
trong đó $k = \max(m, n)$, và $R_k(x), S_k(x)$ là các đa thức bậc $k$ với các hệ số cần xác định bằng phương pháp đồng nhất hệ số.

---

### 2.4. Định Thức Wronskian & Phương Pháp Biến Thiên Hằng Số Lagrange

#### 1. Định Thức Wronskian & Công Thức Liouville-Abel
Định thức Wronskian của hệ $n$ hàm khả vi $n-1$ lần:
$$ W(y_1, y_2, \dots, y_n)(x) = \det \begin{pmatrix} y_1 & y_2 & \dots & y_n \\ y_1' & y_2' & \dots & y_n' \\ \vdots & \vdots & \ddots & \vdots \\ y_1^{(n-1)} & y_2^{(n-1)} & \dots & y_n^{(n-1)} \end{pmatrix} $$
- **Tiêu chuẩn độc lập tuyến tính**: Nếu $y_1, \dots, y_n$ là các nghiệm của $L[y] = 0$, thì chúng độc lập tuyến tính khi và chỉ khi $W(x) \neq 0$ tại một điểm $x_0$ bất kỳ (kéo theo $W(x) \neq 0$ với mọi $x$).
- **Công thức Liouville-Abel**:
  $$ W(x) = W(x_0) \exp\left( -\int_{x_0}^x p(t) dt \right) $$
  *(với $p(x)$ là hệ số của $y^{(n-1)}$ trong dạng chuẩn tắc)*.

#### 2. Phương Pháp Biến Thiên Hằng Số Cho Cấp Hai
Xét phương trình $y'' + p(x)y' + q(x)y = f(x)$. Giả sử đã biết hệ nghiệm cơ bản thuần nhất $\{y_1(x), y_2(x)\}$.
Tìm nghiệm riêng dưới dạng $y_p(x) = u_1(x) y_1(x) + u_2(x) y_2(x)$ với các hàm $u_1, u_2$ thỏa mãn hệ đại số Lagrange:
$$ \begin{cases} u_1'(x) y_1(x) + u_2'(x) y_2(x) = 0 \\ u_1'(x) y_1'(x) + u_2'(x) y_2'(x) = f(x) \end{cases} $$
Giải hệ bằng quy tắc Cramer:
$$ u_1'(x) = -\frac{y_2(x) f(x)}{W(y_1, y_2)(x)}, \qquad u_2'(x) = \frac{y_1(x) f(x)}{W(y_1, y_2)(x)} $$
Tích phân hai vế:
$$ y_p(x) = -y_1(x) \int \frac{y_2(x) f(x)}{W(x)} dx + y_2(x) \int \frac{y_1(x) f(x)}{W(x)} dx $$

---

### 2.5. Phương Trình Euler-Cauchy

Phương trình có dạng:
$$ a x^2 y'' + b x y' + c y = f(x) \qquad (x > 0) $$
- **Phép đổi biến chuẩn**: Đặt $x = e^t \iff t = \ln x$.
- **Quy tắc chuyển đổi đạo hàm**:
  $$ \frac{dy}{dx} = \frac{1}{x} \frac{dy}{dt} \implies x y' = \frac{dy}{dt} $$
  $$ \frac{d^2y}{dx^2} = \frac{1}{x^2} \left( \frac{d^2y}{dt^2} - \frac{dy}{dt} \right) \implies x^2 y'' = \frac{d^2y}{dt^2} - \frac{dy}{dt} $$
- Phương trình đưa về PTVP tuyến tính hệ số hằng số theo biến $t$:
  $$ a \frac{d^2y}{dt^2} + (b - a) \frac{dy}{dt} + c y = f(e^t) $$

---

### 2.6. Hệ Phương Trình Vi Phân Tuyến Tính & Hàm Mũ Ma Trận

Xét hệ vi phân cấp 1:
$$ \mathbf{x}'(t) = A \mathbf{x}(t) + \mathbf{f}(t), \qquad \mathbf{x}(0) = \mathbf{x}_0 $$
trong đó $A$ là ma trận vuông cấp $n \times n$.

> [!theorem] **Công Thức Nghiệm Qua Hàm Mũ Ma Trận**
> Hàm mũ ma trận $e^{At}$ được định nghĩa bởi chuỗi ma trận hội tụ tuyệt đối:
> $$ e^{At} = \sum_{k=0}^\infty \frac{t^k}{k!} A^k $$
> 1. Nghiệm tổng quát của hệ thuần nhất $\mathbf{x}' = A\mathbf{x}$ là:
>    $$ \mathbf{x}_h(t) = e^{At} \mathbf{C} $$
> 2. Nghiệm của bài toán Cauchy không thuần nhất:
>    $$ \mathbf{x}(t) = e^{At} \mathbf{x}_0 + \int_0^t e^{A(t-s)} \mathbf{f}(s) ds $$
> 3. **Tiêu chuẩn ổn định tiệm cận**:
>    Gốc tọa độ $\mathbf{x} = \mathbf{0}$ là điểm cân bằng **ổn định tiệm cận** khi và chỉ khi mọi giá trị riêng $\lambda_i$ của ma trận $A$ đều có phần thực âm ngặt:
>    $$ \text{Re}(\lambda_i) < 0 \quad (\forall i = 1, 2, \dots, n) $$
>    Khi đó $\lim_{t \to +\infty} \mathbf{x}(t) = \mathbf{0}$ với tốc độ phân rã hàm mũ.

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A["Phương trình vi phân tuyến tính cần giải"] --> B{"Là PTVP một biến hay Hệ PTVP?"}
    B -- "PTVP hệ số hằng số ay'' + by' + cy = f(x)" --> C["Giải PT đặc trưng ar^2+br+c=0 tìm y_h"]
    C --> D{"Dạng của vế phải f(x)?"}
    D -- "Dạng mũ, đa thức, sin/cos" --> E["Hệ số bất định: Xét alpha + i beta xem có trùng nghiệm đặc trưng? -> x^s"]
    D -- "Dạng bất kỳ: tan x, 1/cos x, v.v." --> F["Biến thiên hằng số Lagrange: u1' = -y2 f/W, u2' = y1 f/W"]
    B -- "Phương trình Euler-Cauchy: ax^2 y'' + bx y' + cy = f(x)" --> G["Đổi biến x = e^t, t = ln x -> Đưa về hệ số hằng số"]
    B -- "Cho trước một nghiệm y_1(x) của PT hệ số biến thiên" --> H["Công thức Liouville-Abel: Tìm y_2 qua tích phân W(x)/y_1^2"]
    B -- "Hệ vi phân x' = Ax + f(t)" --> I["Tìm trị riêng ma trận A -> Tính exp(At) -> x(t) = exp(At) x_0 + tích phân chập"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Hiện Tượng Cộng Hưởng Trong Phương Pháp Hệ Số Bất Định
> **Đề bài**: Giải phương trình vi phân:
> $$ y'' - 3y' + 2y = e^{2x} $$
> thỏa mãn điều kiện ban đầu $y(0) = 1, y'(0) = 0$.
> 
> **Lời giải**:
> 1. **Giải phương trình thuần nhất $y'' - 3y' + 2y = 0$**:
>    - Phương trình đặc trưng: $r^2 - 3r + 2 = 0 \iff (r - 1)(r - 2) = 0$.
>    - Hai nghiệm thực phân biệt: $r_1 = 1, r_2 = 2$.
>    - Nghiệm tổng quát thuần nhất:
>      $$ y_h(x) = C_1 e^x + C_2 e^{2x} $$
> 
> 2. **Tìm nghiệm riêng $y_p(x)$**:
>    - Vế phải là $f(x) = e^{2x}$, ứng với số mũ $\alpha = 2, \beta = 0 \implies \gamma = 2$.
>    - Vì $\gamma = 2$ là một nghiệm đơn của phương trình đặc trưng (bội $s = 1$), nghiệm riêng có dạng:
>      $$ y_p(x) = A x e^{2x} $$
>    - Tính các đạo hàm:
>      $$ y_p'(x) = A e^{2x} + 2A x e^{2x} = A(1 + 2x)e^{2x} $$
>      $$ y_p''(x) = 2A e^{2x} + 2A(1 + 2x)e^{2x} = A(4 + 4x)e^{2x} $$
>    - Thay vào phương trình không thuần nhất:
>      $$ A(4 + 4x)e^{2x} - 3A(1 + 2x)e^{2x} + 2A x e^{2x} = e^{2x} $$
>      $$ A[(4 - 3) + (4 - 6 + 2)x] e^{2x} = e^{2x} \iff A(1 + 0x) e^{2x} = e^{2x} \implies A = 1 $$
>    - Do đó nghiệm riêng là: $y_p(x) = x e^{2x}$.
> 
> 3. **Nghiệm tổng quát**:
>    $$ y(x) = y_h(x) + y_p(x) = C_1 e^x + C_2 e^{2x} + x e^{2x} $$
> 
> 4. **Xác định các hằng số $C_1, C_2$ từ điều kiện ban đầu**:
>    - Đạo hàm: $y'(x) = C_1 e^x + 2C_2 e^{2x} + e^{2x} + 2x e^{2x}$.
>    - Điều kiện $y(0) = 1 \implies C_1 + C_2 = 1$.
>    - Điều kiện $y'(0) = 0 \implies C_1 + 2C_2 + 1 = 0 \implies C_1 + 2C_2 = -1$.
>    - Trừ hai phương trình: $C_2 = -2 \implies C_1 = 1 - (-2) = 3$.
> 
> **Kết luận**: $y(x) = 3e^x - 2e^{2x} + x e^{2x}$.

---

### Ví dụ 2: Phương Pháp Biến Thiên Hằng Số Lagrange
> **Đề bài**: Giải phương trình vi phân:
> $$ y'' + y = \frac{1}{\cos x} \qquad \left(x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)\right) $$
> 
> **Lời giải**:
> 1. **Giải phương trình thuần nhất $y'' + y = 0$**:
>    - Phương trình đặc trưng: $r^2 + 1 = 0 \iff r = \pm i$.
>    - Hệ nghiệm cơ bản: $y_1(x) = \cos x, y_2(x) = \sin x$.
>    - Nghiệm thuần nhất: $y_h(x) = C_1 \cos x + C_2 \sin x$.
> 
> 2. **Tính định thức Wronskian**:
>    $$ W(x) = \det \begin{pmatrix} \cos x & \sin x \\ -\sin x & \cos x \end{pmatrix} = \cos^2 x + \sin^2 x = 1 \neq 0 $$
> 
> 3. **Thiết lập hệ phương trình Lagrange tìm $u_1', u_2'$**:
>    $$ \begin{cases} u_1'(x) \cos x + u_2'(x) \sin x = 0 \\ -u_1'(x) \sin x + u_2'(x) \cos x = \frac{1}{\cos x} \end{cases} $$
>    - Giải ra $u_1'(x)$ và $u_2'(x)$:
>      $$ u_1'(x) = -\frac{y_2(x) f(x)}{W(x)} = -\frac{\sin x \cdot \frac{1}{\cos x}}{1} = -\frac{\sin x}{\cos x} = -\tan x $$
>      $$ u_2'(x) = \frac{y_1(x) f(x)}{W(x)} = \frac{\cos x \cdot \frac{1}{\cos x}}{1} = 1 $$
> 
> 4. **Tìm các hàm nguyên $u_1(x), u_2(x)$**:
>    $$ u_1(x) = \int -\tan x dx = \int \frac{d(\cos x)}{\cos x} = \ln|\cos x| = \ln(\cos x) \quad (\text{do } \cos x > 0) $$
>    $$ u_2(x) = \int 1 \, dx = x $$
> 
> 5. **Nghiệm riêng $y_p(x)$**:
>    $$ y_p(x) = u_1(x) y_1(x) + u_2(x) y_2(x) = \cos x \ln(\cos x) + x \sin x $$
> 
> 6. **Nghiệm tổng quát**:
>    $$ y(x) = C_1 \cos x + C_2 \sin x + \cos x \ln(\cos x) + x \sin x $$
> 
> **Kết luận**: $y(x) = (C_1 + \ln(\cos x))\cos x + (C_2 + x)\sin x$.

---

### Ví dụ 3: Hệ Phương Trình Vi Phân Tuyến Tính
> **Đề bài**: Giải hệ phương trình vi phân:
> $$ \begin{cases} x'(t) = x(t) + 2y(t) \\ y'(t) = 2x(t) + y(t) \end{cases} $$
> với điều kiện ban đầu $x(0) = 3, y(0) = 1$.
> 
> **Lời giải**:
> 1. Viết dưới dạng ma trận $\mathbf{x}'(t) = A \mathbf{x}(t)$ với $\mathbf{x}(t) = \begin{pmatrix} x(t) \\ y(t) \end{pmatrix}$ và $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$.
> 2. Tìm giá trị riêng của ma trận $A$:
>    $$ \det(A - \lambda I) = \det \begin{pmatrix} 1 - \lambda & 2 \\ 2 & 1 - \lambda \end{pmatrix} = (1 - \lambda)^2 - 4 = \lambda^2 - 2\lambda - 3 = 0 $$
>    Phương trình có hai nghiệm: $\lambda_1 = 3, \lambda_2 = -1$.
> 3. Tìm các véc-tơ riêng tương ứng:
>    - Với $\lambda_1 = 3$: $(A - 3I)\mathbf{v} = \mathbf{0} \iff \begin{pmatrix} -2 & 2 \\ 2 & -2 \end{pmatrix} \begin{pmatrix} v_1 \\ v_2 \end{pmatrix} = \mathbf{0} \implies v_1 = v_2$. Chọn $\mathbf{v}_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$.
>    - Với $\lambda_2 = -1$: $(A + I)\mathbf{v} = \mathbf{0} \iff \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix} \begin{pmatrix} v_1 \\ v_2 \end{pmatrix} = \mathbf{0} \implies v_1 = -v_2$. Chọn $\mathbf{v}_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$.
> 4. Nghiệm tổng quát của hệ:
>    $$ \mathbf{x}(t) = C_1 e^{\lambda_1 t} \mathbf{v}_1 + C_2 e^{\lambda_2 t} \mathbf{v}_2 = C_1 e^{3t} \begin{pmatrix} 1 \\ 1 \end{pmatrix} + C_2 e^{-t} \begin{pmatrix} 1 \\ -1 \end{pmatrix} $$
>    Tức là:
>    $$ \begin{cases} x(t) = C_1 e^{3t} + C_2 e^{-t} \\ y(t) = C_1 e^{3t} - C_2 e^{-t} \end{cases} $$
> 5. Thay điều kiện ban đầu $t = 0$:
>    $$ \begin{cases} x(0) = C_1 + C_2 = 3 \\ y(0) = C_1 - C_2 = 1 \end{cases} \iff \begin{cases} C_1 = 2 \\ C_2 = 1 \end{cases} $$
> 
> **Kết luận**: $\begin{cases} x(t) = 2e^{3t} + e^{-t} \\ y(t) = 2e^{3t} - e^{-t} \end{cases}$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Phương Trình Vi Phân Tuyến Tính**
> - ❌ **Quên nhân thừa số $x^s$ khi vế phải cộng hưởng**:
>   Nếu số phức đặc trưng $\alpha + i\beta$ của vế phải trùng với nghiệm của phương trình đặc trưng, dạng nghiệm riêng BẮT BUỘC phải nhân thêm $x^s$ (với $s$ là bội số của nghiệm). Nếu quên sẽ dẫn đến phương trình đồng nhất hệ số $0 = 1$ không giải được!
> - ❌ **Nhầm lẫn hệ số $a_n(x)$ trong phương pháp biến thiên hằng số**:
>   Công thức $u_1' = -y_2 f / W$ CHỈ ĐÚNG khi phương trình đã được đưa về dạng CHUẨN TẮC có hệ số của đạo hàm cao nhất bằng 1 ($y'' + p y' + q y = f$). Nếu phương trình có dạng $a(x) y'' + \dots$, vế phải phải là $f(x) / a(x)$!
> - ❌ **Đổi biến phương trình Euler-Cauchy nhầm đạo hàm cấp hai**:
>   Rất nhiều thí sinh viết nhầm $x^2 y'' = \frac{d^2y}{dt^2}$. Đẳng thức đúng BẮT BUỘC phải trừ đi đạo hàm cấp một: $x^2 y'' = \frac{d^2y}{dt^2} - \frac{dy}{dt}$!
> - ❌ **Nhầm lẫn giữa nghiệm của đa thức đặc trưng và nghiệm của hệ**:
>   Trong hệ $\mathbf{x}' = A\mathbf{x}$, nghiệm là $e^{\lambda t} \mathbf{v}$, không được nhân tùy tiện các véc-tơ không phải véc-tơ riêng.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho phương trình vi phân:
> $$ x^2 y'' - 2x y' + 2y = x^3 \qquad (x > 0) $$
> 1. Tìm nghiệm tổng quát của phương trình thuần nhất tương ứng.
> 2. Tìm nghiệm tổng quát của phương trình đã cho.
> 
> **Lời giải**:
> 1. **Giải phương trình thuần nhất $x^2 y'' - 2x y' + 2y = 0$ ($x > 0$)**:
>    - Đây là phương trình vi phân Euler-Cauchy cấp hai.
>    - Thực hiện phép đổi biến số: Đặt $x = e^t \iff t = \ln x$ với $t \in \mathbb{R}$.
>    - Khi đó ta có các công thức vi phân:
>      $$ x y' = \frac{dy}{dt} $$
>      $$ x^2 y'' = \frac{d^2y}{dt^2} - \frac{dy}{dt} $$
>    - Thay vào phương trình thuần nhất:
>      $$ \left( \frac{d^2y}{dt^2} - \frac{dy}{dt} \right) - 2 \frac{dy}{dt} + 2y = 0 $$
>      $$ \iff \frac{d^2y}{dt^2} - 3 \frac{dy}{dt} + 2y = 0 $$
>    - Phương trình đặc trưng theo biến $t$: $r^2 - 3r + 2 = 0 \iff r = 1$ hoặc $r = 2$.
>    - Nghiệm thuần nhất theo biến $t$:
>      $$ y_h(t) = C_1 e^t + C_2 e^{2t} $$
>    - Thay ngược trở lại biến $x = e^t$:
>      $$ y_h(x) = C_1 x + C_2 x^2 \quad (C_1, C_2 \in \mathbb{R}) $$
> 
> 2. **Tìm nghiệm riêng $y_p$ của phương trình không thuần nhất**:
>    - Viết lại phương trình theo biến $t$, với vế phải $x^3 = (e^t)^3 = e^{3t}$:
>      $$ \frac{d^2y}{dt^2} - 3 \frac{dy}{dt} + 2y = e^{3t} $$
>    - Vế phải có số mũ $\alpha = 3$. Vì $\alpha = 3$ không phải là nghiệm của phương trình đặc trưng ($r = 1, 2$), ta tìm nghiệm riêng dạng:
>      $$ y_p(t) = A e^{3t} $$
>    - Tính đạo hàm: $\frac{dy_p}{dt} = 3A e^{3t}$, $\frac{d^2y_p}{dt^2} = 9A e^{3t}$.
>    - Thay vào phương trình:
>      $$ 9A e^{3t} - 3(3A e^{3t}) + 2A e^{3t} = e^{3t} \iff 2A e^{3t} = e^{3t} \implies A = \frac{1}{2} $$
>    - Do đó nghiệm riêng theo biến $t$ là $y_p(t) = \frac{1}{2} e^{3t}$.
>    - Chuyển về biến $x$:
>      $$ y_p(x) = \frac{1}{2} (e^t)^3 = \frac{1}{2} x^3 $$
> 
> 3. **Nghiệm tổng quát của phương trình đã cho**:
>    $$ y(x) = y_h(x) + y_p(x) = C_1 x + C_2 x^2 + \frac{1}{2} x^3 \quad (C_1, C_2 \in \mathbb{R}) $$
> 
> **Kết luận**: $y(x) = C_1 x + C_2 x^2 + \frac{1}{2} x^3$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Linear-ODE]]
- **Chuyên đề Bất đẳng thức vi phân**: [[Pattern-GT-Differential-Inequality]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🟢 Nhóm 1: Trọng tâm OLP Toán SV Việt Nam (22 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
