---
title: "[Pattern] Phương trình Đạo hàm riêng Cơ bản - Truyền nhiệt, Sóng, Laplace & Tách biến"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/ptvp
aliases:
  - "[Pattern] Phương trình đạo hàm riêng"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-PDE-Basics]]"
  - "[[Pattern-GT-Fourier-Series]]"
priority: advanced
study_status: todo
---

# 📐 PHƯƠNG TRÌNH ĐẠO HÀM RIÊNG CƠ BẢN (PDE) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững phân loại phương trình đạo hàm riêng cấp 2 tuyến tính (Elliptic, Parabolic, Hyperbolic), phương pháp tách biến Fourier (Separation of Variables), công thức d'Alembert cho phương trình sóng, công thức tích phân Poisson cho phương trình Laplace, nguyên lý cực đại (Maximum Principle) và phương pháp năng lượng (Energy Method) để chứng minh tính duy nhất và ổn định của nghiệm. Pattern **quan trọng trong giải tích ứng dụng OLP** (Kỷ yếu 2023, 2022, 2020, GT 2026 Tuần 5).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Phương trình đạo hàm riêng (PDE), phân loại phương trình cấp 2, phương trình truyền nhiệt (Heat equation: $u_t = \alpha \Delta u$), phương trình sóng (Wave equation: $u_{tt} = c^2 \Delta u$), phương trình Laplace ($\Delta u = 0$), phương trình Poisson ($\Delta u = f$), phương pháp tách biến Fourier, điều kiện biên Dirichlet ($u|_\partial = g$), điều kiện biên Neumann ($\partial_n u|_\partial = h$), điều kiện biên Robin, công thức d'Alembert, tính chất giá trị trung bình (Mean Value Property), nguyên lý cực đại mạnh/yếu, hàm năng lượng bảo toàn/suy giảm.
- **Dạng toán OLP thường gặp**:
  - Phân loại loại phương trình vi phân cấp 2 hai biến số $A u_{xx} + 2B u_{xy} + C u_{yy} + \dots = 0$
  - Giải bài toán biên - ban đầu cho thanh hữu hạn $[0, L]$ bằng chuỗi Fourier
  - Tìm nghiệm phương trình sóng toàn trục $\mathbb{R}$ bằng công thức d'Alembert
  - Giải phương trình Laplace trên đĩa tròn hoặc hình chữ nhật
  - Sử dụng phương pháp năng lượng để chứng minh tính duy nhất nghiệm của bài toán Cauchy
  - Áp dụng nguyên lý cực đại để đánh giá biên độ nghiệm và tính ổn định

---

## 2. CÁC ĐỊNH LÝ VÀ CÔNG THỨC CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Phân loại Phương trình Đạo hàm riêng Tuyến tính Cấp 2
Xét phương trình đạo hàm riêng hai biến độc lập $x, y$:
$$ A(x, y) u_{xx} + 2B(x, y) u_{xy} + C(x, y) u_{yy} + D u_x + E u_y + F u + G = 0 $$
Biệt thức: $\Delta(x, y) = B^2 - AC$.

| Loại phương trình | Điều kiện biệt thức | Phương trình chuẩn tắc | Ví dụ vật lý kinh điển |
|-------------------|---------------------|------------------------|------------------------|
| **Elliptic (Hypecbolic)** | $B^2 - AC < 0$ | $u_{\xi\xi} + u_{\eta\eta} + \dots = 0$ | Phương trình Laplace: $\Delta u = u_{xx} + u_{yy} = 0$ (Thế tĩnh điện, dòng dừng) |
| **Parabolic (Parabol)** | $B^2 - AC = 0$ | $u_{\eta\eta} + \dots = u_\xi$ | Phương trình truyền nhiệt: $u_t = k u_{xx}$ (Khuếch tán nhiệt độ, nồng độ) |
| **Hyperbolic (Hyperbol)** | $B^2 - AC > 0$ | $u_{\xi\xi} - u_{\eta\eta} = 0$ | Phương trình truyền sóng: $u_{tt} = c^2 u_{xx}$ (Dao động dây, sóng âm, quang học) |

### 2.2. Phương trình Truyền nhiệt (Heat Equation): $u_t = \alpha^2 u_{xx}$ trên $[0, L]$

**Bài toán biên Dirichlet thuần nhất**:
$$ \begin{cases} u_t = \alpha^2 u_{xx} & (0 < x < L, t > 0) \\ u(0, t) = u(L, t) = 0 & (t > 0) \\ u(x, 0) = f(x) & (0 < x < L) \end{cases} $$
- **Tách biến**: Giả thiết $u(x, t) = X(x) T(t) \implies \frac{T'}{\alpha^2 T} = \frac{X''}{X} = -\lambda$.
- Bài toán Sturm-Liouville cho $X(x)$: $X'' + \lambda X = 0$, $X(0) = X(L) = 0$.
  Giá trị riêng: $\lambda_n = \left(\frac{n\pi}{L}\right)^2$, hàm riêng: $X_n(x) = \sin\left(\frac{n\pi x}{L}\right)$ ($n \in \mathbb{N}^*$).
- Phương trình theo thời gian: $T_n'(t) + \alpha^2 \lambda_n T_n(t) = 0 \implies T_n(t) = C_n e^{-\alpha^2 (n\pi/L)^2 t}$.
- **Nghiệm tổng quát dạng chuỗi**:
  $$ u(x, t) = \sum_{n=1}^\infty b_n e^{-\alpha^2 \left(\frac{n\pi}{L}\right)^2 t} \sin\left(\frac{n\pi x}{L}\right) $$
  với các hệ số Fourier của điều kiện ban đầu:
  $$ b_n = \frac{2}{L} \int_0^L f(x) \sin\left(\frac{n\pi x}{L}\right) dx $$

**Nghiệm cơ bản trên toàn không gian $\mathbb{R}$**:
$$ u(x, t) = \frac{1}{\sqrt{4\pi \alpha^2 t}} \int_{-\infty}^\infty f(y) e^{-\frac{(x - y)^2}{4\alpha^2 t}} dy $$

### 2.3. Phương trình Truyền sóng (Wave Equation): $u_{tt} = c^2 u_{xx}$

**1. Phương trình sóng trên toàn trục $\mathbb{R}$ (Công thức d'Alembert)**:
$$ \begin{cases} u_{tt} = c^2 u_{xx} & (x \in \mathbb{R}, t > 0) \\ u(x, 0) = f(x) & (x \in \mathbb{R}) \\ u_t(x, 0) = g(x) & (x \in \mathbb{R}) \end{cases} $$
> [!theorem] **Công thức d'Alembert**
> Nghiệm duy nhất của bài toán Cauchy được cho bởi:
> $$ u(x, t) = \frac{f(x + ct) + f(x - ct)}{2} + \frac{1}{2c} \int_{x - ct}^{x + ct} g(s) ds $$
> - Nón ánh sáng/miền phụ thuộc: Giá trị tại $(x, t)$ chỉ phụ thuộc vào điều kiện ban đầu trong đoạn $[x - ct, x + ct]$.
> - Tốc độ truyền sóng hữu hạn: $c$.

**2. Phương trình sóng trên thanh hữu hạn $[0, L]$ (Biên Dirichlet cố định)**:
$$ u(x, t) = \sum_{n=1}^\infty \sin\left(\frac{n\pi x}{L}\right) \left[ A_n \cos\left(\frac{n\pi ct}{L}\right) + B_n \sin\left(\frac{n\pi ct}{L}\right) \right] $$
với:
$$ A_n = \frac{2}{L} \int_0^L f(x) \sin\left(\frac{n\pi x}{L}\right) dx, \qquad B_n = \frac{2}{n\pi c} \int_0^L g(x) \sin\left(\frac{n\pi x}{L}\right) dx $$

### 2.4. Phương trình Laplace và Hàm điều hòa: $\Delta u = 0$

**1. Trên đĩa tròn bán kính $R$ (Tọa độ cực $r, \theta$)**:
$$ \Delta u = u_{rr} + \frac{1}{r} u_r + \frac{1}{r^2} u_{\theta\theta} = 0 \quad (r < R) $$
Điều kiện biên: $u(R, \theta) = h(\theta)$.
- Nghiệm chuỗi:
  $$ u(r, \theta) = \frac{a_0}{2} + \sum_{n=1}^\infty \left(\frac{r}{R}\right)^n (a_n \cos(n\theta) + b_n \sin(n\theta)) $$
- **Công thức tích phân Poisson**:
  $$ u(r, \theta) = \frac{1}{2\pi} \int_0^{2\pi} \frac{R^2 - r^2}{R^2 - 2Rr\cos(\theta - \phi) + r^2} h(\phi) d\phi $$

> [!theorem] **Tính chất Giá trị Trung bình (Mean Value Property)**
> Nếu $\Delta u = 0$ trên miền $\Omega$, thì với mọi hình cầu $B(x_0, r) \subset \Omega$:
> $$ u(x_0) = \frac{1}{|\partial B(x_0, r)|} \int_{\partial B(x_0, r)} u(y) dS(y) = \frac{1}{|B(x_0, r)|} \int_{B(x_0, r)} u(y) dy $$
> Giá trị tại tâm luôn bằng giá trị trung bình trên mặt cầu và trên quả cầu!

> [!theorem] **Nguyên lý Cực đại (Maximum Principle)**
> Cho $\Omega$ là miền bị chặn liên thông. Nếu $\Delta u = 0$ trên $\Omega$ và $u \in C(\overline{\Omega})$, thì giá trị cực đại và cực tiểu của $u$ luôn đạt được tại biên $\partial\Omega$:
> $$ \max_{x \in \overline{\Omega}} u(x) = \max_{x \in \partial\Omega} u(x), \qquad \min_{x \in \overline{\Omega}} u(x) = \min_{x \in \partial\Omega} u(x) $$
> Nếu tồn tại điểm $x_0 \in \Omega$ sao cho $u(x_0) = \max_{\overline{\Omega}} u$, thì $u$ là hàm hằng trên $\overline{\Omega}$.

### 2.5. Phương pháp Năng lượng (Energy Method)

| Phương trình | Hàm năng lượng $E(t)$ | Đạo hàm theo thời gian $E'(t)$ | Kết luận tính chất |
|--------------|------------------------|--------------------------------|-------------------|
| **Truyền nhiệt** ($u_t = \Delta u$) | $E(t) = \frac{1}{2} \int_\Omega u^2 dx$ | $E'(t) = -\int_\Omega \|\nabla u\|^2 dx \le 0$ | Năng lượng tiêu tán (suy giảm) $\implies$ Nghiệm duy nhất |
| **Truyền sóng** ($u_{tt} = c^2 \Delta u$) | $E(t) = \frac{1}{2} \int_\Omega (u_t^2 + c^2 \|\nabla u\|^2) dx$ | $E'(t) = 0$ | Năng lượng bảo toàn $\implies$ Tính duy nhất & ổn định |

---

## 3. THUẬT TOÁN TÁCH BIẾN GIẢI PDE BÀI TOÁN BIÊN

```mermaid
graph TD
    A[Đặt u x,t = X x . T t] --> B[Chia 2 vế cho u để tách biến]
    B --> C[Thiết lập tham số tách -lambda]
    C --> D[Giải bài toán biên Sturm-Liouville cho X x]
    D --> E[Tìm giá trị riêng lambda_n và hàm riêng X_n]
    E --> F[Giải phương trình vi phân thường cho T_n t]
    F --> G[Tổ hợp nghiệm dạng chuỗi tổng quát u = sum C_n X_n T_n]
    G --> H[Đồng nhất điều kiện ban đầu qua hệ số chuỗi Fourier]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Chứng minh tính duy nhất nghiệm của Phương trình Truyền nhiệt bằng Phương pháp Năng lượng
> **Đề bài**: Cho $\Omega \subset \mathbb{R}^n$ bị chặn trơn. Chứng minh bài toán biên Dirichlet sau có tối đa một nghiệm cổ điển $u \in C^2(\Omega \times (0, T)) \cap C(\overline{\Omega} \times [0, T])$:
> $$ \begin{cases} u_t - \Delta u = f(x, t) & ((x, t) \in \Omega \times (0, T]) \\ u(x, t) = g(x, t) & ((x, t) \in \partial\Omega \times [0, T]) \\ u(x, 0) = h(x) & (x \in \Omega) \end{cases} $$
> 
> **Lời giải**:
> 1. Giả sử tồn tại hai nghiệm $u_1, u_2$. Đặt $w = u_1 - u_2$.
>    Khi đó $w$ thỏa mãn bài toán thuần nhất:
>    $$ \begin{cases} w_t - \Delta w = 0 & ((x, t) \in \Omega \times (0, T]) \\ w(x, t) = 0 & ((x, t) \in \partial\Omega \times [0, T]) \\ w(x, 0) = 0 & (x \in \Omega) \end{cases} $$
> 2. Định nghĩa hàm năng lượng:
>    $$ E(t) = \frac{1}{2} \int_\Omega w^2(x, t) dx \quad (t \in [0, T]) $$
>    Rõ ràng $E(t) \ge 0$ với mọi $t \ge 0$, và $E(0) = \frac{1}{2} \int_\Omega w^2(x, 0) dx = 0$.
> 3. Lấy đạo hàm của $E(t)$ theo $t$:
>    $$ E'(t) = \int_\Omega w(x, t) w_t(x, t) dx = \int_\Omega w(x, t) \Delta w(x, t) dx $$
> 4. Áp dụng công thức tích phân từng phần (Định lý Green thứ nhất):
>    $$ \int_\Omega w \Delta w dx = \int_{\partial\Omega} w \frac{\partial w}{\partial n} dS - \int_\Omega \|\nabla w\|^2 dx $$
>    Do điều kiện biên $w = 0$ trên $\partial\Omega$, tích phân biên triệt tiêu:
>    $$ E'(t) = -\int_\Omega \|\nabla w\|^2 dx \le 0 $$
> 5. Do $E'(t) \le 0$, hàm $E(t)$ giảm đơn điệu trên $[0, T]$.
>    Vì $E(0) = 0$ và $E(t) \ge 0$, suy ra $E(t) \equiv 0$ với mọi $t \in [0, T]$.
> 6. Do đó $\int_\Omega w^2(x, t) dx = 0 \implies w(x, t) \equiv 0 \implies u_1 \equiv u_2$.
>    Nghiệm của bài toán là duy nhất.

### Ví dụ 2: Giải Phương trình Sóng bằng Công thức d'Alembert
> **Đề bài**: Giải phương trình sóng $u_{tt} = 4 u_{xx}$ trên $\mathbb{R}$ với điều kiện ban đầu:
> $$ u(x, 0) = \sin x, \qquad u_t(x, 0) = \cos x $$
> 
> **Lời giải**:
> 1. Phương trình sóng có vận tốc truyền $c = \sqrt{4} = 2$.
>    Các hàm điều kiện ban đầu: $f(x) = \sin x$, $g(x) = \cos x$.
> 2. Áp dụng công thức d'Alembert:
>    $$ u(x, t) = \frac{f(x + 2t) + f(x - 2t)}{2} + \frac{1}{2(2)} \int_{x - 2t}^{x + 2t} \cos s \, ds $$
> 3. Tính số hạng thứ nhất (dùng công thức lượng giác cộng thành tích):
>    $$ \frac{\sin(x + 2t) + \sin(x - 2t)}{2} = \sin x \cos(2t) $$
> 4. Tính tích phân số hạng thứ hai:
>    $$ \frac{1}{4} \left[ \sin s \right]_{x - 2t}^{x + 2t} = \frac{1}{4} [\sin(x + 2t) - \sin(x - 2t)] = \frac{1}{4} [2\cos x \sin(2t)] = \frac{1}{2} \cos x \sin(2t) $$
> 5. Kết hợp lại:
>    $$ u(x, t) = \sin x \cos(2t) + \frac{1}{2} \cos x \sin(2t) $$

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Phương trình Đạo hàm riêng**
> - ❌ **Quên điều kiện biên không thuần nhất**: Khi điều kiện biên $u(0, t) = A \neq 0$ hoặc $u(L, t) = B \neq 0$, KHÔNG ĐƯỢC áp dụng tách biến trực tiếp! Bắt buộc phải đổi biến $u(x, t) = v(x, t) + w(x)$ với $w(x)$ là nghiệm dừng để chuyển về biên thuần nhất $v(0, t) = v(L, t) = 0$.
> - ❌ **Công thức d'Alembert cho nửa trục $x > 0$**: Khi giải trên nửa đường thẳng $x > 0$ có biên tại $x = 0$, phải thác triển hàm ban đầu $f, g$ thành hàm lẻ (nếu biên Dirichlet $u(0, t) = 0$) hoặc hàm chẵn (nếu biên Neumann $u_x(0, t) = 0$) trước khi áp dụng d'Alembert!
> - ❌ **Nhầm lẫn hệ số $B_n$ của phương trình sóng**: Trong công thức chuỗi của phương trình sóng, tích phân của vận tốc ban đầu $g(x)$ phải chia cho tần số $\frac{n\pi c}{L}$ (tức nhân hệ số $\frac{2}{n\pi c}$), không phải $\frac{2}{L}$!
> - ❌ **Áp dụng nguyên lý cực đại cho phương trình sóng**: Nguyên lý cực đại CHỈ đúng cho phương trình Elliptic (Laplace) và Parabolic (Truyền nhiệt). Phương trình sóng Hyperbolic KHÔNG có nguyên lý cực đại (biên độ dao động có thể tập trung cục bộ rất lớn do giao thoa sóng).

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Giải bài toán biên Dirichlet cho phương trình Laplace trên đĩa tròn đơn vị:
> $$ \begin{cases} \Delta u = 0 & (r < 1, 0 \le \theta < 2\pi) \\ u(1, \theta) = \sin^3 \theta & (0 \le \theta < 2\pi) \end{cases} $$
> 
> **Lời giải**:
> 1. Biến đổi điều kiện biên trên đường tròn $r = 1$ qua công thức góc nhân ba:
>    $$ \sin^3 \theta = \frac{3\sin\theta - \sin(3\theta)}{4} = \frac{3}{4}\sin\theta - \frac{1}{4}\sin(3\theta) $$
> 2. Trong tọa độ cực, nghiệm tổng quát của phương trình Laplace $\Delta u = 0$ trên hình đĩa bị chặn tại tâm $r = 0$ có dạng:
>    $$ u(r, \theta) = \frac{a_0}{2} + \sum_{n=1}^\infty r^n (a_n \cos(n\theta) + b_n \sin(n\theta)) $$
> 3. Cho $r = 1$ và so sánh với điều kiện biên:
>    $$ u(1, \theta) = \frac{a_0}{2} + \sum_{n=1}^\infty (a_n \cos(n\theta) + b_n \sin(n\theta)) = \frac{3}{4}\sin\theta - \frac{1}{4}\sin(3\theta) $$
> 4. Đồng nhất các hệ số Fourier:
>    - $a_n = 0$ với mọi $n \ge 0$.
>    - $b_1 = \frac{3}{4}$.
>    - $b_3 = -\frac{1}{4}$.
>    - $b_n = 0$ với mọi $n \neq 1, 3$.
> 5. Thay các hệ số vào nghiệm chuỗi:
>    $$ u(r, \theta) = \frac{3}{4} r \sin\theta - \frac{1}{4} r^3 \sin(3\theta) $$
> 6. Kết luận: Nghiệm của bài toán là $u(r, \theta) = \frac{3}{4} r \sin\theta - \frac{1}{4} r^3 \sin(3\theta)$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-PDE-Basics]]
- **File chuỗi Fourier**: [[Pattern-GT-Fourier-Series]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]