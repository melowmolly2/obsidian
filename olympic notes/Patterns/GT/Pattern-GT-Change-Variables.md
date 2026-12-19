---
title: "[Pattern] Kỹ Thuật Đổi Biến Tích Phân - Tính Đối Xứng, Phép Đổi Biến Euler, Weierstrass, Jacobian & Tọa Độ Cực"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern] Kỹ thuật đổi biến tích phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Change-Variables]]"
  - "[[Pattern-GT-Double-Integral-Change-Order]]"
  - "[[Pattern-GT-Improper-Integral]]"
  - "[[Pattern-GT-Parametric-Integral]]"
priority: core
study_status: todo
---

# 📐 KỸ THUẬT ĐỔI BIẾN TÍCH PHÂN (CHANGE OF VARIABLES) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống phương pháp đổi biến giải tích một biến và nhiều biến phục vụ thi OLP Sinh viên: Tính chất đối xứng cận $x \to a + b - x$ (King's Property), Phép nghịch đảo $x \to 1/x$, Phép biến đổi phân tuyến tính Möbius $x = \frac{1-t}{1+t}$, Phép đổi biến lượng giác Weierstrass $t = \tan(x/2)$, Ba phép đổi biến Euler cho căn thức bậc hai $\sqrt{ax^2+bx+c}$, Đổi biến đưa về hàm Beta $B(p, q)$ và công thức phản xạ Euler, Định lý đổi biến đa biến với định thức ma trận Jacobi (Jacobian), Tọa độ cực trong $\mathbb{R}^2$, Tọa độ cầu trong $\mathbb{R}^3$, Thể tích hình cầu $n$-chiều, và Kỹ thuật tham số hóa Feynman. Pattern **cơ bản - thực chiến tối quan trọng trong mọi bài toán tích phân OLP** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 4).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Đổi biến một biến ($x = \phi(t)$ hoặc $t = u(x)$), tính chất King ($\int_a^b f(x)dx = \int_a^b f(a+b-x)dx$), đối xứng lượng giác ($x \to \pi - x$, $x \to \pi/2 - x$), nghịch đảo biến số ($x \to 1/x$), phép thế Weierstrass ($t = \tan(x/2)$), phép đổi biến Euler 1, 2, 3 ($\sqrt{ax^2+bx+c}$), tích phân hàm Beta ($B(p, q) = \int_0^1 x^{p-1}(1-x)^{q-1} dx$), công thức phản xạ Euler ($B(p, 1-p) = \frac{\pi}{\sin(\pi p)}$), định thức Jacobi (Jacobian - $\det J = \frac{\partial(x, y)}{\partial(u, v)}$), tọa độ cực ($x = r\cos\theta, y = r\sin\theta, dx dy = r dr d\theta$), tọa độ trụ, tọa độ cầu ($dx dy dz = r^2\sin\phi dr d\phi d\theta$), tích phân Dirichlet, tham số hóa Feynman ($\frac{1}{AB} = \int_0^1 \frac{d\alpha}{[\alpha A + (1-\alpha)B]^2}$).
- **Dạng toán OLP thường gặp**:
  - Tích phân chứa $x$ nhân với hàm lượng giác đối xứng: $\int_0^\pi x f(\sin x) dx = \frac{\pi}{2} \int_0^\pi f(\sin x) dx$
  - Tích phân hàm phân thức chứa $\ln(1+x)$ hoặc $1+x^2$ qua phép đổi biến $x = \frac{1-t}{1+t}$ hoặc $x = 1/t$
  - Tích phân lượng giác phân thức $R(\sin x, \cos x)$ trên $[0, \pi]$ bằng phép thế Weierstrass
  - Tích phân suy rộng dạng $\int_0^\infty \frac{x^{p-1}}{1+x^n} dx$ đưa về hàm Beta
  - Tích phân bội hai và bội ba trên các miền tròn, elip, hình cầu bằng tọa độ cực và tọa độ cầu
  - Tính tích phân Gauss $\int_{-\infty}^\infty e^{-x^2} dx = \sqrt{\pi}$ và tính diện tích/thể tích siêu cầu $n$-chiều

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định Lý Đổi Biến Tích Phân Một Biến

> [!theorem] **Định Lý Đổi Biến Cơ Bản**
> 1. **Dạng Thuận ($x = \phi(t)$)**:
>    Cho $\phi: [\alpha, \beta] \to [a, b]$ là hàm số thuộc lớp $C^1([\alpha, \beta])$ thỏa mãn $\phi(\alpha) = a$ và $\phi(\beta) = b$.
>    Nếu $f: [a, b] \to \mathbb{R}$ liên tục, thì:
>    $$ \int_a^b f(x) dx = \int_\alpha^\beta f(\phi(t)) \phi'(t) dt $$
> 2. **Dạng Nghịch ($t = u(x)$)**:
>    Nếu $u: [a, b] \to [\alpha, \beta]$ là hàm đơn điệu thuộc lớp $C^1([a, b])$ và $g$ liên tục trên $[\alpha, \beta]$, thì:
>    $$ \int_a^b g(u(x)) u'(x) dx = \int_{u(a)}^{u(b)} g(t) dt $$

---

### 2.2. Bảng Tra Cứu Các Phép Đổi Biến Một Biến Kinh Điển

| STT | Phép đổi biến | Điều kiện & Cận áp dụng | Công thức biến đổi vi phân & Kết quả chuẩn |
|-----|---------------|--------------------------|---------------------------------------------|
| **1** | **Đối xứng King ($x \to a + b - x$)** | Đoạn bất kỳ $[a, b]$ | $$ \int_a^b f(x) dx = \int_a^b f(a + b - x) dx = \frac{1}{2} \int_a^b [f(x) + f(a + b - x)] dx $$ |
| **2** | **Đối xứng Sin ($x \to \pi - x$)** | Đoạn $[0, \pi]$ | $$ \int_0^\pi x f(\sin x) dx = \frac{\pi}{2} \int_0^\pi f(\sin x) dx $$ |
| **3** | **Đổi cận $\frac{\pi}{2} - x$** | Đoạn $[0, \pi/2]$ | $$ \int_0^{\pi/2} f(\sin x, \cos x) dx = \int_0^{\pi/2} f(\cos x, \sin x) dx $$ |
| **4** | **Nghịch đảo ($x \to 1/t$)** | Khoảng $[0, +\infty)$ | $$ dx = -\frac{dt}{t^2}, \qquad \int_0^\infty \frac{f(x)}{1+x^2} dx = \int_0^1 \frac{f(x) + f(1/x)}{1+x^2} dx $$ |
| **5** | **Phân tuyến tính ($x = \frac{1-t}{1+t}$)** | Đoạn $[0, 1]$ | $$ dx = \frac{-2dt}{(1+t)^2}, \quad 1+x^2 = \frac{2(1+t^2)}{(1+t)^2}, \quad \int_0^1 \frac{\ln(1+x)}{1+x^2} dx = \frac{\pi}{8}\ln 2 $$ |
| **6** | **Weierstrass ($t = \tan(x/2)$)** | Góc $x \in (-\pi, \pi)$ | $$ \sin x = \frac{2t}{1+t^2}, \quad \cos x = \frac{1-t^2}{1+t^2}, \quad dx = \frac{2dt}{1+t^2} $$ |
| **7** | **Lượng giác hóa căn thức** | $\sqrt{a^2 - x^2}$<br>$\sqrt{a^2 + x^2}$<br>$\sqrt{x^2 - a^2}$ | $x = a\sin\theta \implies \sqrt{a^2-x^2} = a\cos\theta$<br>$x = a\tan\theta \implies \sqrt{a^2+x^2} = a\sec\theta$<br>$x = a\sec\theta \implies \sqrt{x^2-a^2} = a\tan\theta$ |
| **8** | **Hyperbolic hóa căn thức** | $\sqrt{x^2 + a^2}$<br>$\sqrt{x^2 - a^2}$ | $x = a\sinh t \implies \sqrt{x^2+a^2} = a\cosh t$<br>$x = a\cosh t \implies \sqrt{x^2-a^2} = a\sinh t$ |

---

### 2.3. Ba Phép Đổi Biến Euler Cho Tích Phân Chứa Căn Thức Bậc Hai

Để tính tích phân $\int R(x, \sqrt{ax^2+bx+c}) dx$ (với $R$ là hàm phân thức hữu tỉ):
1. **Phép thế Euler 1 ($a > 0$)**:
   Đặt:
   $$ \sqrt{ax^2+bx+c} = \pm \sqrt{a} x + t $$
   Bình phương hai vế làm triệt tiêu số hạng $ax^2$, giải ra $x$ là hàm phân thức hữu tỉ của $t$.
2. **Phép thế Euler 2 ($c > 0$)**:
   Đặt:
   $$ \sqrt{ax^2+bx+c} = xt \pm \sqrt{c} $$
   Bình phương hai vế làm triệt tiêu số hạng $c$, chia hai vế cho $x$ để tìm $x(t)$ hữu tỉ.
3. **Phép thế Euler 3 (Tam thức có hai nghiệm thực phân biệt $x_1, x_2$)**:
   Viết $ax^2+bx+c = a(x - x_1)(x - x_2)$. Đặt:
   $$ \sqrt{a(x - x_1)(x - x_2)} = t(x - x_1) $$
   Bình phương hai vế, chia cho $(x - x_1)$ để biểu diễn $x$ theo $t^2$.

---

### 2.4. Đổi Biến Đưa Về Hàm Beta và Công Thức Phản Xạ Euler

> [!theorem] **Hàm Beta Euler (Tích Phân Euler Loại 1)**
> Định nghĩa với $p > 0, q > 0$:
> $$ B(p, q) = \int_0^1 x^{p-1} (1 - x)^{q-1} dx $$
> - **Dạng trên khoảng $(0, +\infty)$**: Đổi biến $x = \frac{t}{1+t} \implies 1 - x = \frac{1}{1+t}, dx = \frac{dt}{(1+t)^2}$:
>   $$ B(p, q) = \int_0^\infty \frac{t^{p-1}}{(1 + t)^{p+q}} dt $$
> - **Dạng lượng giác**: Đổi biến $x = \sin^2\theta$ ($dx = 2\sin\theta\cos\theta d\theta$):
>   $$ B(p, q) = 2 \int_0^{\pi/2} \sin^{2p-1}\theta \cos^{2q-1}\theta d\theta $$
> - **Mối liên hệ với hàm Gamma**:
>   $$ B(p, q) = \frac{\Gamma(p) \Gamma(q)}{\Gamma(p + q)} $$
> - **Công thức phản xạ Euler (Euler's Reflection Formula)**:
>   Với mọi $0 < p < 1$, lấy $q = 1 - p$:
>   $$ \int_0^\infty \frac{t^{p-1}}{1 + t} dt = B(p, 1 - p) = \Gamma(p) \Gamma(1 - p) = \frac{\pi}{\sin(\pi p)} $$

---

### 2.5. Đổi Biến Trong Tích Phân Bội & Định Thức Jacobi (Jacobian)

> [!theorem] **Định Lý Đổi Biến Đa Biến (Change of Variables in $\mathbb{R}^n$)**
> Cho $U, V$ là các tập mở trong $\mathbb{R}^n$ và $\Phi: U \to V$ là một vi phôi lớp $C^1$ (song ánh, khả vi liên tục và ma trận Jacobi khả nghịch tại mọi điểm).
> Với mọi hàm khả tích Lebesgue $f$ trên $V$:
> $$ \int_V f(\mathbf{x}) d\mathbf{x} = \int_U f(\Phi(\mathbf{u})) |\det J_\Phi(\mathbf{u})| d\mathbf{u} $$
> trong đó ma trận Jacobi:
> $$ J_\Phi(\mathbf{u}) = \frac{\partial(x_1, \dots, x_n)}{\partial(u_1, \dots, u_n)} = \begin{pmatrix} \frac{\partial x_1}{\partial u_1} & \dots & \frac{\partial x_1}{\partial u_n} \\ \vdots & \ddots & \vdots \\ \frac{\partial x_n}{\partial u_1} & \dots & \frac{\partial x_n}{\partial u_n} \end{pmatrix} $$

#### Hệ Thống Tọa Độ Chuẩn
1. **Tọa độ Cực trong $\mathbb{R}^2$**:
   $$ \begin{cases} x = r\cos\theta \\ y = r\sin\theta \end{cases} \implies |\det J| = r, \qquad dx dy = r dr d\theta $$
2. **Tọa độ Trụ trong $\mathbb{R}^3$**:
   $$ \begin{cases} x = r\cos\theta \\ y = r\sin\theta \\ z = z \end{cases} \implies |\det J| = r, \qquad dx dy dz = r dr d\theta dz $$
3. **Tọa độ Cầu trong $\mathbb{R}^3$** ($\theta \in [0, 2\pi], \phi \in [0, \pi]$):
   $$ \begin{cases} x = r\sin\phi\cos\theta \\ y = r\sin\phi\sin\theta \\ z = r\cos\phi \end{cases} \implies |\det J| = r^2\sin\phi, \qquad dx dy dz = r^2\sin\phi dr d\phi d\theta $$

---

## 3. THUẬT TOÁN & BẢNG PHÂN LOẠI CHIẾN LƯỢC ĐỔI BIẾN

```mermaid
graph TD
    A[Tích phân cần tính] --> B{Một biến hay nhiều biến?}
    B -- Một biến --> C{Cấu trúc hàm và cận lấy tích phân?}
    C -- Cận đối xứng [a, b] có f a+b-x liên hệ với f x --> D[Áp dụng King's Property: x -> a+b-x, cộng 2I]
    C -- Tích phân trên 0, vô cùng chứa x và 1/x --> E[Đổi biến nghịch đảo: x -> 1/t]
    C -- Chứa phân thức lượng giác R sin, cos --> F[Dùng Weierstrass t = tan x/2 hoặc t = tan x]
    C -- Tích phân x^a-1 / 1+x^b trên 0, vô cùng --> G[Đổi x^b = t đưa về hàm Beta B p, 1-p = pi / sin pi p]
    B -- Nhiều biến --> H{Miền lấy tích phân có dạng gì?}
    H -- Miền tròn, hình khuyên, x^2+y^2 --> I[Tọa độ cực: x = r cos theta, y = r sin theta, J = r]
    H -- Hình cầu, nón, x^2+y^2+z^2 --> J[Tọa độ cầu: J = r^2 sin phi]
    H -- Miền giới hạn bởi các đường cong u x,y, v x,y --> K[Đặt u = u x,y, v = v x,y, tính J = 1 / J ngược]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Ứng Dụng King's Property ($x \to a + b - x$)
> **Đề bài**: Tính tích phân:
> $$ I = \int_0^\pi \frac{x \sin x}{1 + \cos^2 x} dx $$
> 
> **Lời giải**:
> 1. Áp dụng phép đổi biến đối xứng cận $x = \pi - t \implies dx = -dt$.
>    Khi $x = 0 \implies t = \pi$; khi $x = \pi \implies t = 0$.
> 2. Thay vào tích phân và chú ý $\sin(\pi - t) = \sin t$ và $\cos(\pi - t) = -\cos t \implies \cos^2(\pi - t) = \cos^2 t$:
>    $$ I = \int_\pi^0 \frac{(\pi - t) \sin(\pi - t)}{1 + \cos^2(\pi - t)} (-dt) = \int_0^\pi \frac{(\pi - t) \sin t}{1 + \cos^2 t} dt $$
> 3. Tách tích phân thành hai phần:
>    $$ I = \pi \int_0^\pi \frac{\sin t}{1 + \cos^2 t} dt - \int_0^\pi \frac{t \sin t}{1 + \cos^2 t} dt = \pi \int_0^\pi \frac{\sin t}{1 + \cos^2 t} dt - I $$
> 4. Chuyển vế:
>    $$ 2I = \pi \int_0^\pi \frac{\sin t}{1 + \cos^2 t} dt $$
> 5. Đổi biến $u = \cos t \implies du = -\sin t dt$:
>    Khi $t = 0 \implies u = 1$; khi $t = \pi \implies u = -1$.
>    $$ 2I = \pi \int_1^{-1} \frac{-du}{1 + u^2} = \pi \int_{-1}^1 \frac{du}{1 + u^2} = \pi \left[ \arctan(u) \right]_{-1}^1 = \pi \left( \frac{\pi}{4} - \left(-\frac{\pi}{4}\right) \right) = \pi \cdot \frac{\pi}{2} = \frac{\pi^2}{2} $$
> 6. Chia cho 2:
>    $$ I = \frac{\pi^2}{4} $$
> 
> **Kết luận**: $I = \frac{\pi^2}{4}$.

---

### Ví dụ 2: Phép Đổi Biến Phân Tuyến Tính Möbius Cho Tích Phân Serret
> **Đề bài**: Tính tích phân:
> $$ I = \int_0^1 \frac{\ln(1 + x)}{1 + x^2} dx $$
> 
> **Lời giải**:
> 1. Thực hiện phép đổi biến phân tuyến tính Möbius:
>    $$ x = \frac{1 - t}{1 + t} \iff t = \frac{1 - x}{1 + x} $$
>    Vi phân:
>    $$ dx = \frac{-(1 + t) - (1 - t)}{(1 + t)^2} dt = \frac{-2}{(1 + t)^2} dt $$
>    Khi $x = 0 \implies t = 1$; khi $x = 1 \implies t = 0$.
> 2. Biến đổi các đại lượng trong biểu thức:
>    $$ 1 + x = 1 + \frac{1 - t}{1 + t} = \frac{2}{1 + t} \implies \ln(1 + x) = \ln 2 - \ln(1 + t) $$
>    $$ 1 + x^2 = 1 + \left(\frac{1 - t}{1 + t}\right)^2 = \frac{(1 + t)^2 + (1 - t)^2}{(1 + t)^2} = \frac{2(1 + t^2)}{(1 + t)^2} $$
> 3. Thay toàn bộ vào tích phân:
>    $$ I = \int_1^0 \frac{\ln 2 - \ln(1 + t)}{\frac{2(1 + t^2)}{(1 + t)^2}} \cdot \left( \frac{-2}{(1 + t)^2} \right) dt = \int_0^1 \frac{\ln 2 - \ln(1 + t)}{1 + t^2} dt $$
> 4. Tách tích phân:
>    $$ I = \ln 2 \int_0^1 \frac{dt}{1 + t^2} - \int_0^1 \frac{\ln(1 + t)}{1 + t^2} dt = \ln 2 \cdot [\arctan t]_0^1 - I = \frac{\pi}{4} \ln 2 - I $$
> 5. Chuyển vế:
>    $$ 2I = \frac{\pi}{4} \ln 2 \implies I = \frac{\pi}{8} \ln 2 $$
> 
> **Kết luận**: $I = \frac{\pi}{8} \ln 2$.

---

### Ví dụ 3: Đổi Biến Tọa Độ Cực Tính Tích Phân Gauss
> **Đề bài**: Tính tích phân suy rộng Gauss:
> $$ I = \int_{-\infty}^{+\infty} e^{-x^2} dx $$
> 
> **Lời giải**:
> 1. Vì hàm số chẵn và hội tụ tuyệt đối, xét bình phương của tích phân:
>    $$ I^2 = \left( \int_{-\infty}^{+\infty} e^{-x^2} dx \right) \left( \int_{-\infty}^{+\infty} e^{-y^2} dy \right) = \int_{-\infty}^{+\infty} \int_{-\infty}^{+\infty} e^{-(x^2 + y^2)} dx dy $$
> 2. Chuyển sang tọa độ cực trong $\mathbb{R}^2$:
>    $$ \begin{cases} x = r\cos\theta \\ y = r\sin\theta \end{cases}, \qquad r \in [0, +\infty), \ \theta \in [0, 2\pi] $$
>    Định thức Jacobi: $dx dy = r dr d\theta$.
> 3. Tích phân đưa về tích hai tích phân một biến:
>    $$ I^2 = \int_0^{2\pi} d\theta \int_0^\infty e^{-r^2} r dr $$
> 4. Tính từng tích phân:
>    - $\int_0^{2\pi} d\theta = 2\pi$.
>    - $\int_0^\infty e^{-r^2} r dr = \left[ -\frac{1}{2} e^{-r^2} \right]_0^\infty = 0 - \left(-\frac{1}{2}\right) = \frac{1}{2}$.
> 5. Nhân lại:
>    $$ I^2 = 2\pi \cdot \frac{1}{2} = \pi \implies I = \sqrt{\pi} $$
>    (vì $e^{-x^2} > 0$ nên $I > 0$).
> 
> **Kết luận**: $\int_{-\infty}^{+\infty} e^{-x^2} dx = \sqrt{\pi}$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Đổi Biến Tích Phân**
> - ❌ **Quên đổi cận tích phân**: Sau khi đổi $x = \phi(t)$, giữ nguyên cận cũ $[a, b]$ thay vì $[\alpha, \beta]$.
> - ❌ **Quên thừa số vi phân $\phi'(t)$ hoặc định thức Jacobi $|\det J|$**:
>   - Trong tích phân 1 biến: Viết $dx = dt$ thay vì $dx = \phi'(t) dt$.
>   - Trong tọa độ cực: Quên nhân thêm $r$ ($dx dy \to dr d\theta$ thay vì $r dr d\theta$).
>   - Trong tọa độ cầu: Quên nhân thêm $r^2 \sin\phi$.
> - ❌ **Sai dấu khi đổi cận nghịch đảo $x \to 1/t$**:
>   Vi phân $dx = -\frac{dt}{t^2}$ mang dấu trừ. Dấu trừ này được dùng để đảo ngược cận từ $[\infty, 0]$ về $[0, \infty)$. Quên một trong hai dấu trừ sẽ làm tích phân bị đổi dấu âm!
> - ❌ **Áp dụng phép thế Weierstrass qua điểm gián đoạn**:
>   Phép thế $t = \tan(x/2)$ bị gián đoạn tại $x = \pm \pi$. Nếu tích phân lấy qua điểm $\pi$ (ví dụ trên $[0, 2\pi]$), BẮT BUỘC phải chia đôi đoạn tại $\pi$ hoặc chuyển sang chu kỳ đối xứng $[-\pi, \pi]$ trước khi đổi biến!

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho số nguyên dương $n \ge 2$. Tính tích phân suy rộng:
> $$ I_n = \int_0^\infty \frac{dx}{1 + x^n} $$
> 
> **Lời giải**:
> 1. **Khảo sát sự hội tụ**:
>    - Trên $[0, 1]$: Hàm số liên tục và bị chặn.
>    - Khi $x \to +\infty$: $\frac{1}{1 + x^n} \sim \frac{1}{x^n}$.
>    - Vì $n \ge 2 > 1$, tích phân $\int_1^\infty \frac{dx}{x^n}$ hội tụ.
>    - Do đó theo tiêu chuẩn so sánh giới hạn, tích phân $I_n$ hội tụ.
> 
> 2. **Đổi biến đưa về hàm Beta**:
>    - Thực hiện phép đổi biến: Đặt $t = x^n \iff x = t^{1/n}$ ($t \ge 0$).
>    - Vi phân hai vế:
>      $$ dx = \frac{1}{n} t^{\frac{1}{n} - 1} dt $$
>    - Khi $x = 0 \implies t = 0$; khi $x \to +\infty \implies t \to +\infty$.
>    - Thay vào tích phân:
>      $$ I_n = \int_0^\infty \frac{1}{1 + t} \cdot \frac{1}{n} t^{\frac{1}{n} - 1} dt = \frac{1}{n} \int_0^\infty \frac{t^{\frac{1}{n} - 1}}{1 + t} dt $$
> 
> 3. **Tính tích phân qua hàm Beta Euler**:
>    - Nhận dạng tích phân Euler loại 1 mở rộng:
>      $$ B(p, q) = \int_0^\infty \frac{t^{p-1}}{(1 + t)^{p+q}} dt $$
>    - Ở đây ta có $p - 1 = \frac{1}{n} - 1 \implies p = \frac{1}{n}$.
>    - Mẫu số là $(1 + t)^1 \implies p + q = 1 \implies q = 1 - p = 1 - \frac{1}{n}$.
>    - Vì $n \ge 2$, ta có $0 < p < 1$, điều kiện của hàm Beta hoàn toàn thỏa mãn.
>    - Do đó:
>      $$ \int_0^\infty \frac{t^{\frac{1}{n} - 1}}{1 + t} dt = B\left(\frac{1}{n}, 1 - \frac{1}{n}\right) $$
> 
> 4. **Áp dụng Công thức Phản Xạ Euler (Euler's Reflection Formula)**:
>    - Ta có hệ thức liên hệ hàm Beta và hàm Gamma:
>      $$ B\left(\frac{1}{n}, 1 - \frac{1}{n}\right) = \frac{\Gamma\left(\frac{1}{n}\right) \Gamma\left(1 - \frac{1}{n}\right)}{\Gamma(1)} = \Gamma\left(\frac{1}{n}\right) \Gamma\left(1 - \frac{1}{n}\right) $$
>    - Theo **Công thức Phản Xạ Euler**:
>      $$ \Gamma(z) \Gamma(1 - z) = \frac{\pi}{\sin(\pi z)} \quad (\forall z \notin \mathbb{Z}) $$
>    - Áp dụng với $z = \frac{1}{n}$:
>      $$ \Gamma\left(\frac{1}{n}\right) \Gamma\left(1 - \frac{1}{n}\right) = \frac{\pi}{\sin\left(\frac{\pi}{n}\right)} $$
> 
> 5. **Tổng hợp kết quả**:
>    $$ I_n = \frac{1}{n} B\left(\frac{1}{n}, 1 - \frac{1}{n}\right) = \frac{\pi}{n \sin\left(\frac{\pi}{n}\right)} $$
> 
> **Kết luận**: $\int_0^\infty \frac{dx}{1 + x^n} = \frac{\pi}{n \sin(\pi/n)}$ với mọi $n \ge 2$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Change-Variables]]
- **Chuyên đề Đổi thứ tự tích phân**: [[Pattern-GT-Double-Integral-Change-Order]]
- **Chuyên đề Tích phân Suy rộng**: [[Pattern-GT-Improper-Integral]]
- **Chuyên đề Tích phân Tham số**: [[Pattern-GT-Parametric-Integral]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
