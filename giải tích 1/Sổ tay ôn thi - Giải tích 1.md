---
tags:
  - calculus-1
  - cheat-sheet
  - exam-prep
---

# Sổ tay ôn thi — Giải tích 1 (`MAT1041`)

> [!abstract] Mục đích sổ tay
> Bảng tra cứu thần tốc cho `MAT1041`: VCB tương đương, khai triển Maclaurin, công thức nguyên hàm, tích phân suy rộng, 7 tiêu chuẩn chuỗi & Top 8 bẫy thi kinh điển.

← Quay lại [[MOC - Giải tích 1]] | Luyện tập → [[Bài tập tiêu biểu - Giải tích 1]]

---

## 1. Bảng VCB tương đương & Khai triển Maclaurin ($x \to 0$)

- **VCB ($u \to 0$, chỉ dùng trong nhân/chia):** $\sin u \sim \tan u \sim \arcsin u \sim \arctan u \sim e^u - 1 \sim \ln(1+u) \sim u$; $\; 1 - \cos u \sim \frac{u^2}{2}$; $\; (1+u)^\alpha - 1 \sim \alpha u$; $\; a^u - 1 \sim u\ln a$.
- **Khai triển Taylor/Maclaurin (dùng khi cộng/trừ làm triệt tiêu bậc thấp):**
  - $e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + o(x^3)$
  - $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} + o(x^5)$
  - $\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^4)$
  - $\tan x = x + \frac{x^3}{3} + o(x^3)$
  - $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3)$
  - $(1+x)^\alpha = 1 + \alpha x + \frac{\alpha(\alpha-1)}{2}x^2 + o(x^2)$
- **Dạng $1^\infty$:** $\lim u(x)^{v(x)} = \exp\big(\lim v(x)[u(x) - 1]\big)$.

---

## 2. Công thức Đạo hàm, Tích phân & Hình học hay quên

- **Đạo hàm theo cận tích phân:** $\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f(v(x))v'(x) - f(u(x))u'(x)$.
- **Nguyên hàm dễ nhầm:**
  - $\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\arctan\frac{x}{a} + C$
  - $\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C$
  - $\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a} + C$ ($a > 0$)
  - $\int \frac{dx}{\sqrt{x^2 + k}} = \ln\left|x + \sqrt{x^2 + k}\right| + C$
- **Thể tích & Độ dài cung:**
- **Quanh $Ox$:** $V_x = \pi \int_a^b y^2\,dx$ | **Quanh $Oy$ (vỏ trụ):** $V_y = 2\pi \int_a^b x |y|\,dx$.
  - **Độ dài cung:** $L = \int_a^b \sqrt{1 + (y')^2}\,dx$ (Cartesian) \| $\int_a^b \sqrt{(x')^2 + (y')^2}\,dt$ (Tham số) \| $\int_a^b \sqrt{r^2 + (r')^2}\,d\theta$ (Cực).
  - **Diện tích tọa độ cực:** $A = \frac{1}{2}\int_a^b [f(\theta)]^2\,d\theta$ \| **Đạo hàm tham số:** $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, $\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}(dy/dx)}{dx/dt}$.
  - **PTVP Euler & Tách biến:** $y_n = y_{n-1} + hF(x_{n-1}, y_{n-1})$; Tách biến $\int \frac{dy}{f(y)} = \int g(x)\,dx$; Logistic $P(t) = \frac{M}{1 + Ae^{-kt}}$.

---

## 3. Cây quyết định nhanh cho Tích phân suy rộng & Chuỗi số

- **Tích phân suy rộng mẫu:**
  - Loại 1 ($\to +\infty$): $\int_a^\infty \frac{dx}{x^\alpha}$ hội tụ $\iff \mathbf{\alpha > 1}$.
  - Loại 2 (tại $a$): $\int_a^b \frac{dx}{(x-a)^\alpha}$ hội tụ $\iff \mathbf{\alpha < 1}$.
- **Thứ tự kiểm tra Chuỗi $\sum u_n$:**
  1. Thử $\lim_{n\to\infty} u_n$: khác $0 \implies$ **Phân kỳ ngay!**
  2. Có $(-1)^n$: xét $|u_n|$ (hội tụ tuyệt đối) trước; nếu $\sum |u_n|$ phân kỳ thì kiểm tra tiêu chuẩn **Leibniz** ($|u_n|$ giảm và $\to 0$) để kết luận **Bán hội tụ**.
  3. Chuỗi dương có $n!$, $a^n$ $\to$ **D'Alembert**; có $(\dots)^n$ $\to$ **Cauchy**; là phân thức đại số $\to$ **So sánh tương đương** với $\frac{1}{n^p}$ ($p > 1$ hội tụ).
  4. **Chuỗi lũy thừa:** tìm $R$, rồi **LUÔN thử lại 2 đầu mút $x_0 \pm R$**!

---

## 4. Top 8 bẫy thi kinh điển của `MAT1041`

1. **Thay VCB tương đương trong phép cộng/trừ:** vd $\sin x - x \not\sim 0$, phải khai triển Taylor đến bậc khác $0$ đầu tiên ($-\frac{x^3}{6}$).
2. **Dùng L'Hôpital khi KHÔNG phải dạng $\frac{0}{0}$ hay $\frac{\infty}{\infty}$:** luôn kiểm tra tử và mẫu trước mỗi bước lấy đạo hàm.
3. **Quên dấu giá trị tuyệt đối ở $\int \frac{dx}{x} = \ln|x| + C$** hoặc **quên đổi cận khi đổi biến tích phân xác định**.
4. **Nhầm chiều dấu $\alpha$ giữa Tích phân suy rộng Loại 1 ($\alpha > 1$) và Loại 2 ($\alpha < 1$)**.
5. **Thấy $\lim u_n = 0$ liền kết luận chuỗi hội tụ:** sai! ($\sum \frac{1}{n}$ có $u_n \to 0$ vẫn phân kỳ).
6. **D'Alembert / Cauchy ra $= 1$ lại kết luận phân kỳ:** $= 1$ là **bất định**, phải chuyển sang tiêu chuẩn so sánh hoặc Raabe/tích phân.
7. **Chuỗi lũy thừa quên kiểm tra 2 đầu mút** $x_0 - R$ và $x_0 + R$.
8. **Quên điều kiện $a_n$ ĐƠN ĐIỆU GIẢM trong tiêu chuẩn Leibniz.**
