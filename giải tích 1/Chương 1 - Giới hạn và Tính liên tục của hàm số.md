---
tags:
  - calculus-1
  - limits
  - continuity
  - sequences
---

# Chương 1 — Giới hạn & Tính liên tục của hàm số

> [!abstract] Mục tiêu chương 1
> - Hiểu tiên đề **Cận trên đúng ($\sup$)** / **Cận dưới đúng ($\inf$)** của $\mathbb{R}$.
> - Tính được **giới hạn dãy số** (Định lý kẹp, Dãy đơn điệu bị chặn, Stolz–Cesàro, số $e$).
> - Thành thạo định nghĩa **giới hạn hàm số ($\varepsilon$-$\delta$)**, **Vô cùng bé (VCB) / Vô cùng lớn (VCL) tương đương**.
> - Phân loại **điểm gián đoạn** và vận dụng **Định lý Giá trị trung gian (Bolzano–Cauchy)** chứng minh tồn tại nghiệm.

← Quay lại [[MOC - Giải tích 1]] | Tiếp theo → [[Chương 2 - Đạo hàm, Vi phân và Các định lý giá trị trung bình]]

---

## 0. Hàm số nền tảng, Biến đổi đồ thị & Hàm Hyperbolic

### 0.1. Phân loại hàm số & Kiểm tra đường thẳng
- **Miền xác định ($D$) & Đối miền / Miền giá trị:** Hàm $f: D \to Y$ thỏa mãn **Kiểm tra đường thẳng đứng (Vertical Line Test)** — mọi đường thẳng đứng $x = c$ cắt đồ thị tại **tối đa 1 điểm**.
- **Đơn ánh (Injective / One-to-One):** $f(x_1) = f(x_2) \implies x_1 = x_2$. Thỏa mãn **Kiểm tra đường thẳng ngang (Horizontal Line Test)** — mọi đường ngang $y = c$ cắt đồ thị tại tối đa 1 điểm.
- **Toàn ánh (Surjective):** $\forall y \in Y, \; \exists x \in D : f(x) = y$.
- **Song ánh (Bijective):** Vừa đơn ánh vừa toàn ánh $\iff$ **tồn tại hàm ngược $f^{-1}$** (đồ thị $f^{-1}$ đối xứng với $f$ qua đường phân giác $y = x$).
- **Chẵn / Lẻ:** $f(-x) = f(x)$ (chẵn, đối xứng trục $Oy$); $f(-x) = -f(x)$ (lẻ, đối xứng gốc $O$).

### 0.2. Quy tắc biến đổi đồ thị từ $y = f(x)$ ($c > 0$)
| Phép biến đổi | Biểu thức | Tác động lên đồ thị |
|---|---|---|
| **Tịnh tiến dọc / ngang** | $f(x) \pm c$ / $f(x \pm c)$ | Lên/xuống $c$ đơn vị / Trái ($+$) hoặc Phải ($-$) $c$ đơn vị |
| **Co dãn dọc / ngang** | $c\,f(x)$ / $f(cx)$ | Dãn dọc hệ số $c$ / Co ngang hệ số $1/c$ |
| **Đối xứng trục** | $-f(x)$ / $f(-x)$ | Đối xứng qua $Ox$ / Đối xứng qua $Oy$ |

### 0.3. Hàm Hyperbolic & Hằng đẳng thức cơ bản
$$\sinh x = \frac{e^x - e^{-x}}{2}, \qquad \cosh x = \frac{e^x + e^{-x}}{2}, \qquad \tanh x = \frac{\sinh x}{\cosh x} = \frac{e^x - e^{-x}}{e^x + e^{-x}}$$
$$\operatorname{csch} x = \frac{1}{\sinh x}, \qquad \operatorname{sech} x = \frac{1}{\cosh x}, \qquad \coth x = \frac{\cosh x}{\sinh x}$$
- **Hằng đẳng thức cốt lõi:**
  - $\cosh^2 x - \sinh^2 x = 1$; $\quad 1 - \tanh^2 x = \operatorname{sech}^2 x$; $\quad \coth^2 x - 1 = \operatorname{csch}^2 x$.
  - $\sinh(x \pm y) = \sinh x \cosh y \pm \cosh x \sinh y$; $\quad \cosh(x \pm y) = \cosh x \cosh y \pm \sinh x \sinh y$.
  - $\sinh 2x = 2\sinh x \cosh x$; $\quad \cosh 2x = \cosh^2 x + \sinh^2 x = 2\cosh^2 x - 1 = 1 + 2\sinh^2 x$.
- **Biểu diễn logarit của hàm Hyperbolic ngược:**
  - $\operatorname{arsinh} x = \ln\!\left(x + \sqrt{x^2 + 1}\right)$ ($\forall x \in \mathbb{R}$).
  - $\operatorname{arcosh} x = \ln\!\left(x + \sqrt{x^2 - 1}\right)$ ($x \ge 1$).
  - $\operatorname{artanh} x = \dfrac{1}{2}\ln\!\left(\dfrac{1 + x}{1 - x}\right)$ ($|x| < 1$).

---

## 1. Tập số thực $\mathbb{R}$ & Giới hạn dãy số

### 1.1. Cận trên đúng ($\sup$) & Cận dưới đúng ($\inf$)
- Tập $A \subset \mathbb{R}$ khác rỗng bị chặn trên luôn có duy nhất một **cận trên nhỏ nhất** gọi là $\sup A$:
  1. $\forall x \in A, \; x \le M$.
  2. $\forall \varepsilon > 0, \; \exists x \in A$ sao cho $x > M - \varepsilon$.

### 1.2. Các định lý giới hạn dãy số $(x_n)$
- **Định lý Kẹp (Squeeze Theorem):** Nếu $a_n \le x_n \le b_n$ ($\forall n \ge n_0$) và $\lim a_n = \lim b_n = L \implies \lim x_n = L$.
- **Tiêu chuẩn Weierstrass (Đơn điệu bị chặn):** Dãy **tăng và bị chặn trên** (hoặc **giảm và bị chặn dưới**) thì **luôn hội tụ**.
- **Số $e$ chuẩn:** $\lim_{n\to\infty} \left(1 + \frac{1}{n}\right)^n = e \approx 2.71828$.
- **Giới hạn hay gặp:** $\lim_{n\to\infty} \sqrt[n]{n} = 1$, $\;\lim_{n\to\infty} \sqrt[n]{a} = 1$ ($a>0$), $\;\lim_{n\to\infty} \frac{n^k}{q^n} = 0$ ($|q|>1$).
- **Định lý Stolz–Cesàro (cho dạng $\frac{*}{\infty}$):** Nếu $y_n$ **tăng ngặt** tới $+\infty$ và tồn tại $\lim \frac{x_{n+1} - x_n}{y_{n+1} - y_n} = L$, thì $\lim \frac{x_n}{y_n} = L$.

---

## 2. Giới hạn hàm số & Vô cùng bé tương đương

![[viz_gt1_epsilon_delta_discontinuity.png]]
*Minh họa định nghĩa giới hạn $\varepsilon\text{–}\delta$ (trái) và 3 loại điểm gián đoạn thường gặp: khử được, bước nhảy và vô cực (phải).*

### 2.1. Định nghĩa Cauchy ($\varepsilon$-$\delta$) & Heine
$$\lim_{x \to x_0} f(x) = L \iff \forall \varepsilon > 0, \; \exists \delta > 0 : \big(0 < |x - x_0| < \delta \implies |f(x) - L| < \varepsilon\big)$$
- **Tiêu chuẩn tồn tại giới hạn:** $\lim_{x\to x_0} f(x) = L \iff \lim_{x\to x_0^-} f(x) = \lim_{x\to x_0^+} f(x) = L$.
- **Định nghĩa theo dãy (Heine):** Mọi dãy $x_n \to x_0$ ($x_n \neq x_0$) đều cho $f(x_n) \to L$. *(Rất hữu ích để chứng minh hàm **không có giới hạn** bằng cách chọn 2 dãy cho 2 giới hạn khác nhau!).*

### 2.2. Bảng Vô cùng bé (VCB) tương đương khi $u(x) \to 0$

> [!important] Điều kiện thay VCB tương đương
> Chỉ được thay $f \sim g$ trực tiếp trong **phép NHÂN hoặc CHIA**; **TUYỆT ĐỐI KHÔNG** thay tùy tiện trong **phép CỘNG / TRỪ** làm triệt tiêu bậc thấp nhất!
> Ví dụ: $\frac{\tan x - \sin x}{x^3} \not\sim \frac{x - x}{x^3} = 0$ (SAI!). Phải giữ đến bậc $x^3$: $\tan x - \sin x = \tan x(1 - \cos x) \sim x \cdot \frac{x^2}{2} = \frac{x^3}{2} \implies$ giới hạn bằng $\frac{1}{2}$!

| Biểu thức ($u \to 0$) | VCB tương đương |
|---|---|
| $\sin u, \; \arcsin u, \; \tan u, \; \arctan u$ | $\sim u$ |
| $1 - \cos u$ | $\sim \dfrac{u^2}{2}$ |
| $e^u - 1$ | $\sim u$ |
| $a^u - 1$ ($a > 0$) | $\sim u \ln a$ |
| $\ln(1 + u)$ | $\sim u$ |
| $(1 + u)^\alpha - 1$ | $\sim \alpha u$ |

- **Dạng mũ $1^\infty$:** Nếu $u(x) \to 1$ và $v(x) \to \infty$, thì:
  $$\lim [u(x)]^{v(x)} = \exp\Big(\lim v(x)\big[u(x) - 1\big]\Big)$$

---

## 3. Hàm số liên tục & Các định lý lớn

### 3.1. Định nghĩa & Phân loại Điểm gián đoạn
Hàm $f$ liên tục tại $x_0$ nếu: $\lim_{x \to x_0} f(x) = f(x_0)$ (bao gồm cả $f(x_0)$ xác định và hai giới hạn trái/phải bằng nhau).

| Loại điểm gián đoạn tại $x_0$ | Đặc điểm | Ví dụ |
|---|---|---|
| **Loại 1 — Khử được (Removable)** | Giới hạn trái = giới hạn phải hữu hạn, nhưng $\neq f(x_0)$ (hoặc chưa xác định) | $f(x) = \frac{\sin x}{x}$ tại $x = 0$ |
| **Loại 1 — Bước nhảy (Jump)** | Hai giới hạn một phía đều hữu hạn nhưng $\lim_{x\to x_0^-} f \neq \lim_{x\to x_0^+} f$ | Hàm dấu $\text{sgn}(x)$ tại $x = 0$ |
| **Loại 2 (Essential)** | Ít nhất một giới hạn một phía tiến ra $\pm\infty$ hoặc không tồn tại | $\frac{1}{x}$ hoặc $\sin\left(\frac{1}{x}\right)$ tại $x = 0$ |

### 3.2. Ba định lý vàng của Hàm liên tục trên đoạn đóng $[a, b]$
1. **Định lý Weierstrass (Cực trị):** Hàm liên tục trên đoạn $[a, b]$ bị chặn và **đạt giá trị lớn nhất $M$ và nhỏ nhất $m$** trên $[a, b]$.
2. **Định lý Giá trị trung gian (Bolzano–Cauchy):** Nếu $f$ liên tục trên $[a, b]$ và $C$ nằm giữa $f(a), f(b)$, tồn tại ít nhất một $c \in [a, b]$ sao cho $f(c) = C$.
   - *Hệ quả tìm nghiệm:* Nếu $f$ liên tục trên $[a, b]$ và $f(a)\cdot f(b) < 0 \implies$ phương trình $f(x) = 0$ có **ít nhất 1 nghiệm** trong $(a, b)$.
3. **Liên tục đều (Uniform Continuity — Cantor):** Mọi hàm liên tục trên đoạn đóng hữu hạn $[a, b]$ đều **liên tục đều** trên $[a, b]$.

---

## Câu hỏi tự kiểm tra nhanh

1. Dùng VCB tương đương (hoặc khai triển bậc thấp) tính $\lim_{x \to 0} \dfrac{\ln(\cos x)}{x^2}$.
2. Chứng minh phương trình $x^5 - 3x + 1 = 0$ có ít nhất một nghiệm thực trong $(0, 1)$.
3. Tìm điểm gián đoạn và phân loại điểm gián đoạn của hàm $f(x) = \dfrac{e^{1/x} - 1}{e^{1/x} + 1}$ tại $x = 0$.
