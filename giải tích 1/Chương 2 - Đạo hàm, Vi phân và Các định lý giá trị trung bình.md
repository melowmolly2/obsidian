---
tags:
  - calculus-1
  - derivatives
  - taylor-series
  - lhopital
---

# Chương 2 — Đạo hàm, Vi phân & Các định lý giá trị trung bình

> [!abstract] Mục tiêu chương 2
> - Nắm định nghĩa đạo hàm, vi phân $dy = f'(x)\,dx$, đạo hàm hàm hợp, hàm ngược, hàm tham số và đạo hàm ẩn.
> - Tính được **đạo hàm cấp $n$** bằng quy nạp và **Công thức Leibniz**.
> - Thành thạo 3 định lý giá trị trung bình (**Rolle, Lagrange, Cauchy**) và **Quy tắc L'Hôpital**.
> - Thuộc lòng **Công thức Taylor–Maclaurin** (cùng phần dư Peano & Lagrange) và vận dụng khảo sát hàm số, tiệm cận, cực trị.

← Trước đó: [[Chương 1 - Giới hạn và Tính liên tục của hàm số]] | Tiếp theo → [[Chương 3 - Tích phân bất định và Tích phân xác định]]

---

## 1. Đạo hàm & Vi phân

### 1.1. Định nghĩa & Ý nghĩa hình học
$$f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h} = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0}$$
- **Khả vi $\implies$ Liên tục**, nhưng **ngược lại KHÔNG đúng** (vd $f(x) = |x|$ liên tục tại $0$ nhưng không khả vi tại $0$ vì $f'_-(0) = -1 \neq f'_+(0) = +1$).
- **Vi phân cấp 1:** $dy = f'(x)\,dx$ (ứng dụng tính gần đúng $f(x_0 + \Delta x) \approx f(x_0) + f'(x_0)\Delta x$).
- **Đạo hàm hàm ngược:** $(f^{-1})'(y_0) = \dfrac{1}{f'(x_0)}$ với $y_0 = f(x_0)$ và $f'(x_0) \neq 0$.
- **Bảng đạo hàm Lượng giác ngược & Hyperbolic (hay ra thi):**
  | Hàm $f(x)$ | Đạo hàm $f'(x)$ | Hàm $g(x)$ | Đạo hàm $g'(x)$ |
  |---|---|---|---|
  | $\arcsin x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ | $\sinh x$ / $\cosh x$ | $\cosh x$ / $\sinh x$ |
  | $\arccos x$ | $-\dfrac{1}{\sqrt{1 - x^2}}$ | $\tanh x$ / $\coth x$ | $\operatorname{sech}^2 x$ / $-\operatorname{csch}^2 x$ |
  | $\arctan x$ | $\dfrac{1}{1 + x^2}$ | $\operatorname{arsinh} x$ | $\dfrac{1}{\sqrt{x^2 + 1}}$ |
  | $\operatorname{arccot} x$ | $-\dfrac{1}{1 + x^2}$ | $\operatorname{arcosh} x$ ($x > 1$) | $\dfrac{1}{\sqrt{x^2 - 1}}$ |
  | $\operatorname{arcsec} x$ | $\dfrac{1}{|x|\sqrt{x^2 - 1}}$ | $\operatorname{artanh} x$ ($|x| < 1$) | $\dfrac{1}{1 - x^2}$ |
- **Đạo hàm hàm cho bởi tham số** $x = x(t), \; y = y(t)$:
  $$y'_x = \frac{y'_t}{x'_t}, \qquad y''_{xx} = \frac{(y'_x)'_t}{x'_t} = \frac{x'_t y''_t - x''_t y'_t}{(x'_t)^3}$$

### 1.2. Đạo hàm cấp cao & Công thức Leibniz
- Công thức hay dùng: $(e^{ax})^{(n)} = a^n e^{ax}$, $\;(\sin x)^{(n)} = \sin\left(x + n\frac{\pi}{2}\right)$, $\;(\cos x)^{(n)} = \cos\left(x + n\frac{\pi}{2}\right)$, $\;\big(\ln(1+x)\big)^{(n)} = \frac{(-1)^{n-1}(n-1)!}{(1+x)^n}$.
- **Quy tắc Leibniz** cho tích $u(x)\cdot v(x)$:
  $$\big(u \cdot v\big)^{(n)} = \sum_{k=0}^n \binom{n}{k} u^{(k)} v^{(n-k)}$$

---

## 2. Ba Định lý Giá trị trung bình & Quy tắc L'Hôpital

![[viz_gt1_mvt_taylor.png]]
*Ý nghĩa hình học Định lý Lagrange (tiếp tuyến song song cát tuyến) và sự hội tụ của khai triển Maclaurin cho $\sin(x)$.*

| Định lý | Giả thiết trên $[a, b]$ | Kết luận (tồn tại $c \in (a, b)$) |
|---|---|---|
| **1. Fermat** | $f$ đạt cực trị địa phương tại điểm trong $c$ và khả vi tại $c$ | $f'(c) = 0$ |
| **2. Rolle** | $f$ liên tục trên $[a, b]$, khả vi trên $(a, b)$ và **$f(a) = f(b)$** | $f'(c) = 0$ |
| **3. Lagrange (MVT)** | $f$ liên tục trên $[a, b]$, khả vi trên $(a, b)$ | $\dfrac{f(b) - f(a)}{b - a} = f'(c)$ |
| **4. Cauchy** | $f, g$ liên tục trên $[a, b]$, khả vi trên $(a, b)$, $g'(x) \neq 0$ | $\dfrac{f(b) - f(a)}{g(b) - g(a)} = \dfrac{f'(c)}{g'(c)}$ |

### Quy tắc L'Hôpital (Cho hai dạng gốc $\frac{0}{0}$ và $\frac{\infty}{\infty}$)
Nếu $\lim \frac{f(x)}{g(x)}$ có dạng $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$, $f, g$ khả vi quanh $x_0$ ($g' \neq 0$) và tồn tại $\lim \frac{f'(x)}{g'(x)} = L$ (hữu hạn hoặc $\pm\infty$), thì:
$$\lim \frac{f(x)}{g(x)} = \lim \frac{f'(x)}{g'(x)} = L$$
- *Các dạng quy về $\frac{0}{0}$ / $\frac{\infty}{\infty}$:*
  - $0 \cdot \infty$: viết $f \cdot g = \frac{f}{1/g}$.
  - $\infty - \infty$: quy đồng mẫu hoặc đặt nhân tử chung.
  - $1^\infty, 0^0, \infty^0$: lấy logarit $u^v = e^{v \ln u}$.

> [!warning] Hai bẫy L'Hôpital cần tránh
> 1. **Kiểm tra đúng dạng $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$ trước khi đạo hàm!** Nếu áp dụng bừa khi mẫu khác $0$ sẽ ra kết quả sai hoàn toàn.
> 2. Nếu $\lim \frac{f'}{g'}$ **không tồn tại** (dao động như $\frac{x + \sin x}{x}$ khi $x \to \infty$), không được kết luận giới hạn gốc không tồn tại!

---

## 3. Công thức Taylor – Maclaurin (Cực kỳ quan trọng!)

Nếu $f$ khả vi đến cấp $n$ tại $x_0$:
$$f(x) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k + R_n(x)$$
- **Phần dư Peano** (dùng để **tính giới hạn**): $R_n(x) = o\big((x - x_0)^n\big)$ khi $x \to x_0$.
- **Phần dư Lagrange** (dùng để **đánh giá sai số tính gần đúng**): $R_n(x) = \dfrac{f^{(n+1)}(c)}{(n+1)!}(x - x_0)^{n+1}$ với $c$ nằm giữa $x_0$ và $x$.

### 7 Khai triển Maclaurin ($x_0 = 0$) bắt buộc thuộc
1. $e^x = 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \dots + \dfrac{x^n}{n!} + o(x^n)$
2. $\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \dots + o(x^{2n})$
3. $\cos x = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \dots + o(x^{2n+1})$
4. $\ln(1 + x) = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \dots + (-1)^{n-1}\dfrac{x^n}{n} + o(x^n)$
5. $\dfrac{1}{1 - x} = 1 + x + x^2 + x^3 + \dots + x^n + o(x^n)$
6. $(1 + x)^\alpha = 1 + \alpha x + \dfrac{\alpha(\alpha - 1)}{2!}x^2 + \dots + o(x^2)$
7. $\arctan x = x - \dfrac{x^3}{3} + \dfrac{x^5}{5} - \dots + (-1)^n \dfrac{x^{2n+1}}{2n+1} + o(x^{2n+2})$ ($|x| \le 1$)

---

## 4. Khảo sát hàm số, Cực trị, Tiệm cận & Phương pháp Newton

- **Điểm tới hạn (Critical points):** điểm tại đó $f'(x) = 0$ hoặc $f'(x)$ không tồn tại.
- **Điều kiện đủ cực trị:**
  - *Dấu đạo hàm cấp 1:* $f'$ đổi dấu từ $+$ sang $-$ $\to$ Cực đại; từ $-$ sang $+$ $\to$ Cực tiểu.
  - *Đạo hàm cấp 2:* $f'(x_0) = 0$ và $f''(x_0) < 0$ $\to$ Cực đại; $f''(x_0) > 0$ $\to$ Cực tiểu.
- **Tính lồi & Điểm uốn:** $f''(x) > 0$ $\to$ đồ thị **lõm (ngửa lên / convex)**; $f''(x)$ đổi dấu khi qua $x_0$ $\to$ **Điểm uốn**.
- **Tiệm cận xiên ($y = ax + b$ khi $x \to \pm\infty$):**
  $$a = \lim_{x\to\pm\infty} \frac{f(x)}{x}, \qquad b = \lim_{x\to\pm\infty} \big(f(x) - ax\big)$$
- **Phương pháp xấp xỉ Newton (Newton's Method)** tìm nghiệm gần đúng của $f(x) = 0$:
  Xuất phát từ giá trị đoán ban đầu $x_1$ gần nghiệm (với $f'(x_n) \neq 0$), lặp theo giao điểm tiếp tuyến với trục $Ox$:
  $$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$
  *(Thất bại hoặc phân kỳ nếu chọn $x_1$ tại điểm có $f'(x_n) \approx 0$ hoặc rơi vào chu kỳ dao động).*

---

## Câu hỏi tự kiểm tra nhanh

1. Dùng khai triển Maclaurin tính $\lim_{x \to 0} \dfrac{e^x - 1 - x - \frac{x^2}{2}}{x - \sin x}$.
2. Cho $f(x) = x^2 e^x$. Dùng **Công thức Leibniz** tính $f^{(10)}(0)$.
3. Áp dụng **Định lý Lagrange** để chứng minh bất đẳng thức: $\dfrac{x}{1 + x} < \ln(1 + x) < x$ với mọi $x > 0$.
