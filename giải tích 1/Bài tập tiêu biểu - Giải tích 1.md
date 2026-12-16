---
tags:
  - calculus-1
  - practice
  - exercises
---

# Bài tập tiêu biểu — Giải tích 1 (`MAT1041`)

> [!abstract] Hướng dẫn tự luyện
> Bộ **12 bài tập tiêu biểu** phủ trọn 5 chương [[MOC - Giải tích 1]] (bao gồm PTVP, Euler, Đường cong tham số & Tọa độ cực). Tự giải ra giấy trước khi bấm mở **`> Đáp án & Hướng dẫn giải chi tiết`**.

← Quay lại [[MOC - Giải tích 1]] | Tra công thức nhanh: [[Sổ tay ôn thi - Giải tích 1]]

---

### Bài 1 (Chương 1 — Giới hạn dạng $0/0$ dùng Taylor / VCB, tránh bẫy cộng trừ)
Tính giới hạn:
$$L = \lim_{x \to 0} \frac{\sin x - x \cos x}{x^3}$$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 1
> Nếu thay nhầm VCB bậc 1 sẽ ra $x - x = 0$ (sai!). Dùng khai triển Maclaurin đến bậc $3$:
> - $\sin x = x - \dfrac{x^3}{6} + o(x^3)$
> - $x\cos x = x\left(1 - \dfrac{x^2}{2} + o(x^2)\right) = x - \dfrac{x^3}{2} + o(x^3)$
>
> Trừ vế theo vế:
> $$\sin x - x\cos x = \left(-\frac{1}{6} + \frac{1}{2}\right)x^3 + o(x^3) = \frac{1}{3}x^3 + o(x^3)$$
> Vậy $L = \dfrac{1}{3}$.

---

### Bài 2 (Chương 1 — Dạng vô định $1^\infty$ & Liên tục)
1. Tính $L = \lim_{x \to 0} \left(\dfrac{\sin x}{x}\right)^{\frac{1}{x^2}}$.
2. Tìm $a$ để hàm số $f(x) = \begin{cases} \dfrac{e^{2x} - 1}{x} & \text{khi } x \neq 0 \\ a & \text{khi } x = 0 \end{cases}$ liên tục tại $x = 0$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 2
> 1. Vì $\frac{\sin x}{x} \to 1$ và $\frac{1}{x^2} \to +\infty$, đây là dạng $1^\infty$:
>    $$L = \exp\left(\lim_{x\to 0} \frac{1}{x^2}\left(\frac{\sin x}{x} - 1\right)\right) = \exp\left(\lim_{x\to 0} \frac{\sin x - x}{x^3}\right)$$
>    Với $\sin x - x \sim -\frac{x^3}{6} \implies \lim_{x\to 0} \frac{-x^3/6}{x^3} = -\frac{1}{6}$. Vậy $L = e^{-1/6}$.
> 2. Để liên tục tại $0$: $a = \lim_{x\to 0} \frac{e^{2x} - 1}{x} = \lim_{x\to 0} \frac{2x}{x} = 2$.

---

### Bài 3 (Chương 2 — Định lý Rolle / Lagrange & Đạo hàm cấp cao)
1. Chứng minh phương trình $e^x = 1 + x + \frac{x^2}{2}$ chỉ có **duy nhất 1 nghiệm thực** $x = 0$.
2. Tính $y^{(20)}(0)$ với $y = (x^2 + 3x)e^{-x}$ bằng **Công thức Leibniz**.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 3
> 1. Xét $f(x) = e^x - 1 - x - \frac{x^2}{2}$. Dễ thấy $f(0) = 0$.
>    Giả sử $f(x) = 0$ có thêm nghiệm $x_1 \neq 0$. Theo Định lý Rolle, $f'(x) = e^x - 1 - x$ có ít nhất 1 nghiệm $c_1$ giữa $0$ và $x_1$. Lại có $f'(0) = 0$, nên theo Rolle tiếp, $f''(x) = e^x - 1$ phải có nghiệm $c_2 \neq 0$ giữa $0$ và $c_1$ — vô lý vì $e^x - 1 = 0 \iff x = 0$! Vậy $x = 0$ là nghiệm duy nhất.
> 2. Đặt $u = x^2 + 3x$, $v = e^{-x}$. Ta có $u' = 2x + 3$, $u'' = 2$, $u^{(k)} = 0$ ($\forall k \ge 3$); và $v^{(m)}(0) = (-1)^m$.
>    $$y^{(20)}(0) = \binom{20}{0} u(0)v^{(20)}(0) + \binom{20}{1} u'(0)v^{(19)}(0) + \binom{20}{2} u''(0)v^{(18)}(0)$$
>    $$= 0 + 20 \cdot 3 \cdot (-1) + \frac{20 \times 19}{2} \cdot 2 \cdot 1 = -60 + 380 = 320$$

---

### Bài 4 (Chương 2 — Khai triển Taylor & Tính gần đúng)
1. Viết khai triển Maclaurin đến cấp $3$ (kèm phần dư Peano) của $f(x) = \sqrt{1 + 2x}$.
2. Tìm tiệm cận xiên của đồ thị $y = \sqrt{x^2 + 4x + 1}$ khi $x \to +\infty$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 4
> 1. Dùng khai triển $(1 + t)^{1/2} = 1 + \frac{1}{2}t - \frac{1}{8}t^2 + \frac{1}{16}t^3 + o(t^3)$ với $t = 2x$:
>    $$\sqrt{1 + 2x} = 1 + x - \frac{1}{2}x^2 + \frac{1}{2}x^3 + o(x^3)$$
> 2. Khi $x \to +\infty$:
>    - $a = \lim_{x\to+\infty} \frac{\sqrt{x^2 + 4x + 1}}{x} = 1$.
>    - $b = \lim_{x\to+\infty} \left(\sqrt{x^2 + 4x + 1} - x\right) = \lim_{x\to+\infty} \frac{4x + 1}{\sqrt{x^2 + 4x + 1} + x} = \frac{4}{1 + 1} = 2$.
>    Vậy tiệm cận xiên khi $x \to +\infty$ là $y = x + 2$.

---

### Bài 5 (Chương 3 — Tích phân hữu tỷ & Từng phần)
Tính hai tích phân sau:
1. $I_1 = \int \dfrac{2x + 3}{x^2 + 3x + 2}\,dx$
2. $I_2 = \int_0^1 x^2 e^{2x}\,dx$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 5
> 1. Phân tích $x^2 + 3x + 2 = (x+1)(x+2)$: $\frac{2x+3}{(x+1)(x+2)} = \frac{1}{x+1} + \frac{1}{x+2}$.
>    $$I_1 = \ln|x+1| + \ln|x+2| + C = \ln|(x+1)(x+2)| + C$$
> 2. Từng phần 2 lần (hoặc dùng bảng DI):
>    $$I_2 = \left[\frac{1}{2}x^2 e^{2x} - \frac{1}{2}x e^{2x} + \frac{1}{4}e^{2x}\right]_0^1 = \frac{1}{4}e^2 - \frac{1}{4} = \frac{e^2 - 1}{4}$$

---

### Bài 6 (Chương 3 — Tổng Riemann & Đạo hàm theo cận tích phân)
1. Tính giới hạn: $S = \lim_{n\to\infty} \dfrac{1}{n} \left(\sqrt{\dfrac{1}{n}} + \sqrt{\dfrac{2}{n}} + \dots + \sqrt{\dfrac{n}{n}}\right)$.
2. Tính $F'(1)$ với $F(x) = \int_{x^2}^{x^3} \ln(1 + t)\,dt$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 6
> 1. Đây là tổng Riemann của $f(x) = \sqrt{x}$ trên $[0, 1]$:
>    $$S = \int_0^1 \sqrt{x}\,dx = \left[\frac{2}{3}x^{3/2}\right]_0^1 = \frac{2}{3}$$
> 2. Áp dụng công thức đạo hàm theo cận biến thiên:
>    $$F'(x) = \ln(1 + x^3)\cdot(3x^2) - \ln(1 + x^2)\cdot(2x) \implies F'(1) = 3\ln 2 - 2\ln 2 = \ln 2$$

---

### Bài 7 (Chương 3 — Ứng dụng hình học của Tích phân)
Tính **diện tích** miền phẳng giới hạn bởi $y = x^2$ và $y = 2x$, và **thể tích** vật thể khi quay miền đó quanh trục $Ox$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 7
> Hoành độ giao điểm: $x^2 = 2x \iff x = 0$ hoặc $x = 2$. Trên $[0, 2]$, $2x \ge x^2$:
> - Diện tích: $S = \int_0^2 (2x - x^2)\,dx = \left[x^2 - \frac{x^3}{3}\right]_0^2 = 4 - \frac{8}{3} = \frac{4}{3}$.
> - Thể tích quay quanh $Ox$ (phương pháp vành khăn):
>   $$V = \pi \int_0^2 \big[(2x)^2 - (x^2)^2\big]\,dx = \pi \int_0^2 (4x^2 - x^4)\,dx = \pi\left[\frac{4x^3}{3} - \frac{x^5}{5}\right]_0^2 = \pi\left(\frac{32}{3} - \frac{32}{5}\right) = \frac{64\pi}{15}$$

---

### Bài 8 (Chương 4 — Tích phân suy rộng Loại 1 & Loại 2)
Xét sự hội tụ và tính giá trị (nếu hội tụ) hoặc kết luận tính chất:
1. $J_1 = \int_1^{+\infty} \dfrac{dx}{x\sqrt{x^2 + 1}}$
2. $J_2 = \int_0^1 \dfrac{dx}{\sqrt{x}(1 + x)}$ *(cẩn thận điểm kỳ dị tại $x = 0$!)*

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 8
> 1. Khi $x \to +\infty$, $\dfrac{1}{x\sqrt{x^2+1}} \sim \dfrac{1}{x^2}$. Vì $\int_1^{+\infty} \frac{dx}{x^2}$ hội tụ ($\alpha = 2 > 1$) $\implies$ **$J_1$ hội tụ**.
>    *(Tính giá trị cụ thể bằng đặt $t = \sqrt{x^2+1}$ ra $\ln(\sqrt{2}+1)$).*
> 2. Điểm kỳ dị duy nhất tại $x = 0^+$. Khi $x \to 0^+$, $\dfrac{1}{\sqrt{x}(1+x)} \sim \dfrac{1}{x^{1/2}}$. Vì tích phân suy rộng loại 2 có $\alpha = \frac{1}{2} < 1 \implies$ **$J_2$ hội tụ**!
>    *(Tính giá trị: đặt $t = \sqrt{x} \implies dx = 2t\,dt \implies J_2 = \int_0^1 \frac{2}{1+t^2}\,dt = 2[\arctan t]_0^1 = \frac{\pi}{2}$).*

---

### Bài 9 (Chương 4 — Chuỗi số dương & Chuỗi đan dấu)
Xét sự hội tụ của 3 chuỗi sau (nêu rõ tiêu chuẩn sử dụng và phân biệt hội tụ tuyệt đối / bán hội tụ):
1. $\sum_{n=1}^\infty \dfrac{n!}{n^n}$
2. $\sum_{n=1}^\infty \left(\dfrac{2n + 1}{3n + 2}\right)^n$
3. $\sum_{n=1}^\infty (-1)^n \dfrac{1}{\sqrt{n} + 1}$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 9
> 1. **Tiêu chuẩn D'Alembert:** $\dfrac{u_{n+1}}{u_n} = \dfrac{(n+1)!}{(n+1)^{n+1}}\cdot \dfrac{n^n}{n!} = \left(\dfrac{n}{n+1}\right)^n = \dfrac{1}{(1 + 1/n)^n} \to \dfrac{1}{e} < 1 \implies$ **Hội tụ**.
> 2. **Tiêu chuẩn Cauchy (căn bậc $n$):** $\sqrt[n]{u_n} = \dfrac{2n+1}{3n+2} \to \dfrac{2}{3} < 1 \implies$ **Hội tụ**.
> 3. Xét trị tuyệt đối: $\sum \dfrac{1}{\sqrt{n} + 1} \sim \sum \dfrac{1}{n^{1/2}}$ phân kỳ ($p = 1/2 \le 1$) $\implies$ **không hội tụ tuyệt đối**.
>    Xét chuỗi gốc: $a_n = \frac{1}{\sqrt{n}+1}$ dương, đơn điệu giảm, và $\lim_{n\to\infty} a_n = 0$. Theo **Tiêu chuẩn Leibniz** $\implies$ chuỗi gốc hội tụ. Kết luận: **Bán hội tụ**.

---

### Bài 10 (Chương 4 — Miền hội tụ Chuỗi lũy thừa)
Tìm bán kính hội tụ $R$ và **miền hội tụ** của chuỗi lũy thừa:
$$\sum_{n=1}^\infty \frac{(x + 1)^n}{n \cdot 2^n}$$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 10
> Đặt $X = x + 1$, hệ số $a_n = \frac{1}{n\cdot 2^n}$.
> - Tính bán kính hội tụ:
>   $$R = \lim_{n\to\infty} \left|\frac{a_n}{a_{n+1}}\right| = \lim_{n\to\infty} \frac{(n+1)\cdot 2^{n+1}}{n \cdot 2^n} = 2$$
> - Khoảng hội tụ: $|x + 1| < 2 \iff -3 < x < 1$.
> - **Kiểm tra 2 đầu mút:**
>   - Tại $x = 1$: $X = 2 \implies \sum_{n=1}^\infty \frac{2^n}{n\cdot 2^n} = \sum \frac{1}{n}$ (chuỗi điều hòa $\implies$ **Phân kỳ**).
>   - Tại $x = -3$: $X = -2 \implies \sum_{n=1}^\infty \frac{(-1)^n}{n}$ (chuỗi đan dấu thỏa Leibniz $\implies$ **Hội tụ**).
> - **Kết luận miền hội tụ:** **$[-3, 1)$**.

---

### Bài 11 (Chương 5 — Phương trình vi phân tách biến & Phương pháp Euler)
1. Giải bài toán giá trị ban đầu: $\dfrac{dy}{dx} = \dfrac{x^2}{y^2}, \quad y(0) = 2$.
2. Cho bài toán $y' = x + y, \; y(0) = 1$. Dùng **phương pháp Euler** với bước nhảy $h = 0{,}5$ để xấp xỉ $y(1)$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 11
> 1. Tách biến: $y^2\,dy = x^2\,dx \implies \int y^2\,dy = \int x^2\,dx \implies \frac{1}{3}y^3 = \frac{1}{3}x^3 + C \implies y = \sqrt[3]{x^3 + K}$.
>    Thay $y(0) = 2$: $\sqrt[3]{0 + K} = 2 \implies K = 8$. Vậy $y = \sqrt[3]{x^3 + 8}$.
> 2. Với $F(x, y) = x + y$, $x_0 = 0, y_0 = 1, h = 0{,}5$:
>    - Bước 1 ($x_1 = 0{,}5$): $y_1 = 1 + 0{,}5(0 + 1) = 1{,}5$.
>    - Bước 2 ($x_2 = 1{,}0$): $y_2 = 1{,}5 + 0{,}5(0{,}5 + 1{,}5) = 2{,}5$.
>    Vậy $y(1) \approx 2{,}5$.

---

### Bài 12 (Chương 5 — Đường cong tham số & Diện tích Tọa độ cực)
1. Cho đường cong tham số $x = t^2, \; y = t^3 - 3t$. Tìm tọa độ các điểm có **tiếp tuyến ngang**, **tiếp tuyến đứng**, và kiểm tra độ dốc hai tiếp tuyến tại điểm $(3, 0)$.
2. Tính diện tích một cánh của đường cong hoa hồng 4 cánh $r = \cos(2\theta)$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 12
> 1. Ta có $\frac{dx}{dt} = 2t$, $\frac{dy}{dt} = 3t^2 - 3 = 3(t^2 - 1)$:
>    - Tiếp tuyến ngang ($\frac{dy}{dt} = 0, \frac{dx}{dt} \ne 0$): $t = \pm 1 \implies$ tại $(1, -2)$ và $(1, 2)$.
>    - Tiếp tuyến đứng ($\frac{dx}{dt} = 0, \frac{dy}{dt} \ne 0$): $t = 0 \implies$ tại $(0, 0)$.
>    - Tại $(3, 0)$: $t^2 = 3 \implies t = \pm\sqrt{3}$ (đều cho $y = 0$). Độ dốc $\frac{dy}{dx} = \frac{3(t^2 - 1)}{2t} = \frac{3(3-1)}{\pm 2\sqrt{3}} = \pm\sqrt{3}$ (có đúng 2 tiếp tuyến khác nhau cắt tại $(3,0)$).
> 2. Một cánh ứng với $-\frac{\pi}{4} \le \theta \le \frac{\pi}{4}$:
>    $$A = \int_{-\pi/4}^{\pi/4} \frac{1}{2}\cos^2(2\theta)\,d\theta = \frac{1}{2}\int_{-\pi/4}^{\pi/4} \frac{1 + \cos(4\theta)}{2}\,d\theta = \frac{1}{4}\left[\theta + \frac{\sin 4\theta}{4}\right]_{-\pi/4}^{\pi/4} = \frac{\pi}{8}$$
