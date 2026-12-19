---
tags:
  - calculus-1
  - improper-integrals
  - series
  - power-series
---

# Chương 4 — Tích phân suy rộng & Chuỗi số – Chuỗi hàm

> [!abstract] Mục tiêu chương 4
> - Phân biệt **Tích phân suy rộng loại 1** (cận vô hạn) và **loại 2** (hàm không bị chặn), xét hội tụ bằng định nghĩa và **tiêu chuẩn so sánh**.
> - Thành thạo **các tiêu chuẩn hội tụ chuỗi số** (Điều kiện cần, So sánh, D'Alembert, Cauchy, Tích phân, Leibniz cho chuỗi đan dấu).
> - Phân biệt **Hội tụ tuyệt đối** và **Bán hội tụ (Conditional convergence)**.
> - Tìm **Bán kính hội tụ $R$** và **Miền hội tụ** của **Chuỗi lũy thừa** (nhớ kiểm tra 2 đầu mút!).

← Trước đó: [[Chương 3 - Tích phân bất định và Tích phân xác định]] | Tiếp theo → [[Sổ tay ôn thi - Giải tích 1]]

---

## 1. Tích phân suy rộng (Improper Integrals)

![[viz_gt1_improper_integral_pseries.png]]
*So sánh sự hội tụ của tích phân suy rộng $\int_1^\infty \frac{dx}{x^p}$ theo $p$ (trái) và minh họa Tiêu chuẩn Tích phân cho $p$-chuỗi $\sum \frac{1}{n^2}$ (phải).*

### 1.1. Hai loại tích phân suy rộng
- **Loại 1 (Cận vô cực):** $\int_a^{+\infty} f(x)\,dx = \lim_{b \to +\infty} \int_a^b f(x)\,dx$ (tương tự cho $-\infty$).
  - **Tích phân mẫu ($a > 0$):** $\int_a^{+\infty} \dfrac{dx}{x^\alpha}$ hội tụ $\iff \mathbf{\alpha > 1}$, phân kỳ $\iff \alpha \le 1$.
- **Loại 2 (Hàm có điểm kỳ dị tại $b$ hoặc $a$):** nếu $f(x) \to \infty$ khi $x \to a^+$, thì $\int_a^b f(x)\,dx = \lim_{\varepsilon \to 0^+} \int_{a+\varepsilon}^b f(x)\,dx$.
  - **Tích phân mẫu ($b > a$):** $\int_a^b \dfrac{dx}{(x - a)^\alpha}$ hội tụ $\iff \mathbf{\alpha < 1}$, phân kỳ $\iff \alpha \ge 1$.

### 1.2. Tiêu chuẩn so sánh cho hàm không âm $f, g \ge 0$
1. Nếu $0 \le f(x) \le g(x)$: $\int g$ hội tụ $\implies \int f$ hội tụ; $\int f$ phân kỳ $\implies \int g$ phân kỳ.
2. **So sánh dạng giới hạn (hay dùng nhất):** nếu $\lim_{x \to \text{điểm kỳ dị}} \dfrac{f(x)}{g(x)} = k$ ($0 < k < +\infty$) (hoặc viết $f \sim k g$), thì $\int f$ và $\int g$ **cùng hội tụ hoặc cùng phân kỳ**.

---

## 2. Chuỗi số (Infinite Series) $\sum_{n=1}^\infty u_n$

Đặt tổng riêng thứ $n$: $S_n = \sum_{k=1}^n u_k$. Chuỗi hội tụ về tổng $S$ nếu $\lim_{n\to\infty} S_n = S$.

> [!important] Điều kiện CẦN để chuỗi hội tụ (Kiểm tra đầu tiên!)
> Nếu $\sum u_n$ hội tụ thì **$\lim_{n\to\infty} u_n = 0$**.  
> **Hệ quả:** Nếu $\lim_{n\to\infty} u_n \neq 0 \implies$ chuỗi **PHÂN KỲ NGAY LẬP TỨC!** *(Lưu ý: $\lim u_n = 0$ chưa đủ kết luận hội tụ, vd chuỗi điều hòa $\sum \frac{1}{n}$ phân kỳ!).*

### 2.1. Hai chuỗi mẫu kinh điển
- **Chuỗi cấp số nhân $\sum_{n=0}^\infty a q^n$:** hội tụ $\iff |q| < 1$ (tổng $= \dfrac{a}{1 - q}$).
- **Chuỗi Riemann / $p$-series $\sum_{n=1}^\infty \frac{1}{n^p}$:** hội tụ $\iff \mathbf{p > 1}$, phân kỳ $\iff p \le 1$.

### 2.2. Bảng 6 tiêu chuẩn xét hội tụ chuỗi số
| Tiêu chuẩn | Điều kiện áp dụng | Công thức & Kết luận |
|---|---|---|
| **1. So sánh trực tiếp / Giới hạn** | $u_n, v_n > 0$ | Nếu $u_n \sim k v_n$ ($0 < k < \infty$) thì $\sum u_n$ và $\sum v_n$ **cùng tính chất**. |
| **2. D'Alembert (Tỷ số)** | $u_n > 0$ *(hợp giai thừa $n!$, lũy thừa $a^n$)* | $D = \lim_{n\to\infty} \dfrac{u_{n+1}}{u_n}$: **$D < 1 \to$ Hội tụ**; $D > 1 \to$ Phân kỳ; $D = 1 \to$ Chưa kết luận được! |
| **3. Cauchy (Căn bậc $n$)** | $u_n \ge 0$ *(hợp biểu thức $(\dots)^n$, $(\dots)^{n^2}$)* | $C = \lim_{n\to\infty} \sqrt[n]{u_n}$: **$C < 1 \to$ Hội tụ**; $C > 1 \to$ Phân kỳ; $C = 1 \to$ Chưa kết luận! |
| **4. Tích phân (Maclaurin–Cauchy)** | $f(x)$ dương, liên tục, giảm trên $[1, +\infty)$, $u_n = f(n)$ | $\sum_{n=1}^\infty f(n)$ và $\int_1^{+\infty} f(x)\,dx$ **cùng hội tụ hoặc cùng phân kỳ** (vd dùng cho $\sum \frac{1}{n (\ln n)^p}$). |
| **5. Leibniz (Chuỗi đan dấu)** | $\sum (-1)^n a_n$ với $a_n > 0$ | Nếu $a_n$ **giảm** ($a_{n+1} \le a_n$) **VÀ** $\lim_{n\to\infty} a_n = 0 \implies$ **Hội tụ** (và sai số $\vert S - S_n\vert \le a_{n+1}$). |
| **6. Hội tụ tuyệt đối** | Chuỗi dấu bất kỳ $\sum u_n$ | Nếu $\sum \vert u_n\vert$ hội tụ $\implies \sum u_n$ **hội tụ tuyệt đối**. Nếu $\sum \vert u_n\vert$ phân kỳ nhưng $\sum u_n$ hội tụ $\implies$ **Bán hội tụ**. |

---

## 3. Chuỗi hàm & Chuỗi lũy thừa (Power Series)

### 3.1. Chuỗi lũy thừa $\sum_{n=0}^\infty a_n (x - x_0)^n$
- **Bán kính hội tụ $R$:**
  $$R = \frac{1}{\lim\limits_{n\to\infty} |a_{n+1}/a_n|} \quad \text{hoặc} \quad R = \frac{1}{\lim\limits_{n\to\infty} \sqrt[n]{|a_n|}}$$
  *(Hoặc dùng Định lý Cauchy–Hadamard tổng quát $1/R = \limsup \sqrt[n]{|a_n|}$).*
- **Khoảng hội tụ:** $(x_0 - R, \; x_0 + R)$ — bên trong khoảng này chuỗi **hội tụ tuyệt đối**, ngoài $[x_0-R, x_0+R]$ chuỗi **phân kỳ**.
- **BẮT BUỘC kiểm tra riêng 2 đầu mút** $x = x_0 - R$ và $x = x_0 + R$ bằng các tiêu chuẩn chuỗi số ở mục 2 để chốt ngoặc tròn `(` hay ngoặc vuông `[`!

### 3.2. Tính chất giải tích bên trong khoảng hội tụ $(x_0 - R, x_0 + R)$
Trong khoảng hội tụ, chuỗi lũy thừa cho phép **lấy đạo hàm từng số hạng** và **tích phân từng số hạng** mà **không làm đổi bán kính hội tụ $R$**!
- *Ví dụ tính tổng chuỗi số:* Từ $\frac{1}{1 - x} = \sum_{n=0}^\infty x^n$ ($|x| < 1$), đạo hàm hai vế được $\frac{1}{(1-x)^2} = \sum_{n=1}^\infty n x^{n-1}$.

---

## Câu hỏi tự kiểm tra nhanh

1. Xét sự hội tụ của tích phân suy rộng $\int_1^{+\infty} \dfrac{\sqrt{x} + 1}{x^2 + \sin^2 x}\,dx$.
2. Xét hội tụ tuyệt đối hay bán hội tụ của chuỗi đan dấu $\sum_{n=2}^\infty \dfrac{(-1)^n}{n \ln n}$.
3. Tìm bán kính hội tụ và miền hội tụ của chuỗi lũy thừa $\sum_{n=1}^\infty \dfrac{(x - 2)^n}{n \cdot 3^n}$.
