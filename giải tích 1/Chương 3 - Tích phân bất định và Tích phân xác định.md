---
tags:
  - calculus-1
  - integration
  - riemann-sum
---

# Chương 3 — Tích phân bất định & Tích phân xác định

> [!abstract] Mục tiêu chương 3
> - Nắm chắc bảng nguyên hàm cơ bản và 2 phương pháp chủ lực (**Đổi biến** và **Tích phân từng phần**).
> - Giải trọn vẹn các lớp tích phân đặc biệt: **Hàm hữu tỷ**, **Hàm lượng giác**, **Hàm vô tỷ** (thế Euler & thế lượng giác).
> - Hiểu **Tổng tích phân Riemann**, **Định lý cơ bản của Giải tích (Newton–Leibniz)**, đạo hàm hàm tích phân theo cận biến thiên, và **ứng dụng hình học** (Diện tích, Thể tích, Độ dài cung).

← Trước đó: [[Chương 2 - Đạo hàm, Vi phân và Các định lý giá trị trung bình]] | Tiếp theo → [[Chương 4 - Tích phân suy rộng và Chuỗi số - Chuỗi hàm]]

---

## 1. Tích phân bất định & Kỹ thuật tìm nguyên hàm

- **Đổi biến loại 1:** $\int f(\varphi(x))\varphi'(x)\,dx = F(\varphi(x)) + C$.
- **Đổi biến loại 2:** đặt $x = \varphi(t) \implies \int f(x)\,dx = \int f(\varphi(t))\varphi'(t)\,dt$ (rất hay dùng khi khử căn: $\sqrt{a^2 - x^2}$ đặt $x = a\sin t$; $\sqrt{a^2 + x^2}$ đặt $x = a\tan t$; $\sqrt{x^2 - a^2}$ đặt $x = \frac{a}{\cos t}$).
- **Tích phân từng phần:**
  $$\int u\,dv = u v - \int v\,du$$
  *(Thứ tự ưu tiên đặt $u$ — quy tắc **"Nhất log – Nhì đa – Tam lượng – Tứ mũ"**)*.

### 1.1. Tích phân hàm hữu tỷ $\int \frac{P(x)}{Q(x)}\,dx$
1. Nếu $\deg P \ge \deg Q$: **chia đa thức** đưa về đa thức + phân thức thật sự ($\deg R < \deg Q$).
2. Phân tích mẫu $Q(x)$ thành tích các nhân tử bậc nhất $(x - a)^k$ và bậc hai vô nghiệm $(x^2 + px + q)^m$ ($\Delta < 0$).
3. **Tách thành tổng phân thức đơn giản:**
   - Với $(x - a)^k$: thêm $\dfrac{A_1}{x-a} + \dfrac{A_2}{(x-a)^2} + \dots + \dfrac{A_k}{(x-a)^k}$.
   - Với $(x^2 + px + q)^m$: thêm $\dfrac{B_1 x + C_1}{x^2+px+q} + \dots + \dfrac{B_m x + C_m}{(x^2+px+q)^m}$.
4. Mẫu số cơ bản bậc hai không phân tích được: đưa về dạng $\int \frac{dt}{t^2 + a^2} = \frac{1}{a}\arctan\frac{t}{a} + C$ và $\int \frac{2t\,dt}{t^2 + a^2} = \ln(t^2 + a^2) + C$.

### 1.2. Tích phân hàm lượng giác $\int R(\sin x, \cos x)\,dx$
- **Phép thế vạn năng:** đặt $t = \tan\frac{x}{2} \implies \sin x = \frac{2t}{1+t^2}, \; \cos x = \frac{1-t^2}{1+t^2}, \; dx = \frac{2\,dt}{1+t^2}$.
- **Trường hợp đối xứng nhanh (tránh bậc cao):**
  - Nếu $R(-\sin x, \cos x) = -R(\sin x, \cos x)$ (lẻ theo $\sin$) $\implies$ đặt $t = \cos x$.
  - Nếu $R(\sin x, -\cos x) = -R(\sin x, \cos x)$ (lẻ theo $\cos$) $\implies$ đặt $t = \sin x$.
  - Nếu $R(-\sin x, -\cos x) = R(\sin x, \cos x)$ (chẵn đồng thời) $\implies$ đặt $t = \tan x$.

---

## 2. Tích phân xác định & Định lý cơ bản của Giải tích

![[viz_gt1_riemann_polar.png]]
*Minh họa Tổng Riemann trung điểm xấp xỉ tích phân xác định (trái) và các đường cong tọa độ cực kinh điển (phải).*

### 2.1. Tổng Riemann & Tính khả tích
$$\int_a^b f(x)\,dx = \lim_{\max \Delta x_i \to 0} \sum_{i=1}^n f(c_i)\Delta x_i$$
*(Mẹo giải bài tập giới hạn tổng dãy: biến $\lim_{n\to\infty} \frac{1}{n} \sum_{k=1}^n f\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx$!).*
- **Điều kiện đủ khả tích:** Mọi hàm **liên tục** hoặc **bị chặn và chỉ có hữu hạn điểm gián đoạn** trên $[a, b]$ đều khả tích trên $[a, b]$.

### 2.2. Định lý cơ bản & Công thức Newton–Leibniz
1. **Đạo hàm tích phân theo cận biến thiên:** nếu $F(x) = \int_{u(x)}^{v(x)} f(t)\,dt$ với $f$ liên tục, thì:
   $$F'(x) = f\big(v(x)\big) v'(x) - f\big(u(x)\big) u'(x)$$
2. **Công thức Newton–Leibniz:** nếu $F$ là một nguyên hàm của $f$ liên tục trên $[a, b]$:
   $$\int_a^b f(x)\,dx = F(b) - F(a)$$
3. **Tính chất đối xứng trên $[-a, a]$:**
   - $f$ **chẵn** $\implies \int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx$.
   - $f$ **lẻ** $\implies \int_{-a}^a f(x)\,dx = 0$.

---

## 3. Ứng dụng hình học của Tích phân xác định

| Đại lượng cần tính | Công thức |
|---|---|
| **Diện tích hình phẳng** giới hạn bởi $y = f(x), y = g(x)$ trên $[a, b]$ | $S = \int_a^b \|f(x) - g(x)\|\,dx$ |
| **Diện tích trong tọa độ cực** $r = r(\theta)$, $\theta \in [\alpha, \beta]$ | $S = \dfrac{1}{2}\int_\alpha^\beta r^2(\theta)\,d\theta$ |
| **Thể tích vật thể tròn xoay** quanh trục $Ox$ | $V_x = \pi \int_a^b \big[f(x)\big]^2\,dx$ *(phương pháp đĩa/vành khăn)* |
| **Thể tích tròn xoay** quanh trục $Oy$ (bằng $y = f(x)$) | $V_y = 2\pi \int_a^b x \|f(x)\|\,dx$ *(phương pháp vỏ trụ)* |
| **Độ dài đường cong** $y = f(x)$ khả vi liên tục trên $[a, b]$ | $L = \int_a^b \sqrt{1 + \big[f'(x)\big]^2}\,dx$ |
| **Độ dài đường cong tham số** $(x(t), y(t))$, $t \in [t_1, t_2]$ | $L = \int_{t_1}^{t_2} \sqrt{\big[x'(t)\big]^2 + \big[y'(t)\big]^2}\,dt$ |

---

## Câu hỏi tự kiểm tra nhanh

1. Tính đạo hàm $F'(x)$ của hàm $F(x) = \int_{x}^{x^2} \frac{\sin t}{t}\,dt$ (với $x > 0$).
2. Dùng tổng Riemann viết giới hạn sau dưới dạng tích phân xác định rồi tính kết quả: $\lim_{n\to\infty} \sum_{k=1}^n \dfrac{n}{n^2 + k^2}$.
3. Tính $\int \dfrac{1}{x(x^2 + 1)}\,dx$ bằng phân tích phân thức hữu tỷ.
