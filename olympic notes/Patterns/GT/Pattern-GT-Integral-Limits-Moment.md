---
title: "[Pattern] Giới Hạn Tích Phân, Đối Xứng & Ràng Buộc Moment"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern] Giới hạn tích phân & Moment"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Integral-Limits-Moment]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
  - "[[Pattern-GT-Riemann-Sum-Limit]]"
  - "[[Tai Lieu Giai Tich]]"
---

# 📐 GIỚI HẠN TÍCH PHÂN, ĐỐI XỨNG & RÀNG BUỘC MOMENT - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Làm chủ 3 lớp bài tích phân xác định hay ra nhất trong đề OLP Toán Sinh Viên (chiếm tỉ trọng cực cao ở Kỷ yếu 2016, 2017, 2019, 2023 và GT 2026 Tuần 4–6): (1) Giới hạn của tích phân chứa tham số rời rạc $n$ ($\lim n \int_0^1 x^n f(x)\,dx$, $\lim \|f\|_p$, bổ đề Riemann-Lebesgue); (2) Đổi biến đối xứng và Định lý giá trị trung bình tích phân; (3) Đánh giá $\max |f|$ khi biết các điều kiện moment $\int_a^b x^k f(x)\,dx$.

---

## 1. NHẬN DẠNG (KEYWORDS & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: $\lim_{n\to\infty} n \int_0^1 x^n f(x)\,dx$, $\lim_{n\to\infty} \int_a^b f(x) \sin(nx)\,dx$, $\lim_{p\to\infty} \left(\int_a^b |f(x)|^p\,dx\right)^{1/p}$, $\int_0^\pi x f(\sin x)\,dx$, $\int_a^b f(x)\,dx = 0$ và $\int_a^b x^k f(x)\,dx = c \Rightarrow \exists x_0: |f(x_0)| > M$, tồn tại $c \in (a,b)$ sao cho $\int_a^b f(x) g(x)\,dx = f(c) \int_a^b g(x)\,dx$.
- **Dạng toán OLP thường gặp**:
  - Tính giới hạn tích phân có nhân tập trung tại biên $x = 1$ (như $x^n$) hoặc nhân dao động nhanh ($\sin nx$, $|\sin nx|$).
  - Chứng minh $\lim_{p\to\infty} \|f\|_p = \max_{[a,b]} |f|$ bằng kỹ thuật kẹp trên lân cận điểm đạt cực đại.
  - Dùng phép đổi biến $x \mapsto a + b - x$ để triệt tiêu hệ số tuyến tính hoặc đưa mẫu về đối xứng.
  - Từ ràng buộc moment $\int_0^1 f = 0, \int_0^1 x^k f = 1$, chọn hằng số $c$ tối ưu sao cho $\int_0^1 |x^k - c|\,dx$ nhỏ nhất (trung vị) để chặn dưới $\max |f|$.

---

## 2. CÁC ĐỊNH LÝ & CÔNG THỨC CỐT LÕI

### 2.1. Giới hạn tích phân với nhân $x^n$ và nhân tuần hoàn

> [!theorem] **Giới hạn tích phân tập trung biên $x^n$**
> 1. Nếu $f \in C[0, 1]$ thì:
>    $$ \lim_{n \to \infty} n \int_0^1 x^n f(x)\,dx = f(1) $$
> 2. Nếu $f \in C^1[0, 1]$ thì:
>    $$ \lim_{n \to \infty} n^2 \left( \int_0^1 x^n f(x)\,dx - \frac{f(1)}{n+1} \right) = -f'(1) $$
> 3. **Kỹ thuật chứng minh chuẩn (tách đoạn tại $1 - \delta$)**:
>    Viết $(n+1)\int_0^1 x^n f(x)\,dx - f(1) = (n+1)\int_0^1 x^n [f(x) - f(1)]\,dx$, rồi tách $\int_0^1 = \int_0^{1-\delta} + \int_{1-\delta}^1$:
>    - Trên $[1-\delta, 1]$: dùng tính liên tục $|f(x) - f(1)| < \varepsilon$.
>    - Trên $[0, 1-\delta]$: $|f(x)-f(1)| \le 2M$ và $(n+1)\int_0^{1-\delta} x^n\,dx = (1-\delta)^{n+1} \to 0$.

> [!theorem] **Giới hạn chuẩn $L^p$ về chuẩn cực đại**
> Nếu $f \in C[a, b]$ ($a < b$), thì:
> $$ \lim_{p \to +\infty} \left( \int_a^b |f(x)|^p\,dx \right)^{1/p} = \max_{x \in [a, b]} |f(x)| $$

> [!theorem] **Bổ đề Riemann-Lebesgue & Trung bình hàm tuần hoàn (Fejér)**
> 1. **Riemann-Lebesgue**: Nếu $f$ khả tích Riemann trên $[a, b]$ thì:
>    $$ \lim_{\lambda \to +\infty} \int_a^b f(x)\sin(\lambda x)\,dx = \lim_{\lambda \to +\infty} \int_a^b f(x)\cos(\lambda x)\,dx = 0 $$
> 2. **Định lý Fejér (rất hay gặp ở OLP)**: Nếu $f \in C[a, b]$ và $g: \mathbb{R} \to \mathbb{R}$ tuần hoàn chu kỳ $T > 0$, khả tích trên $[0, T]$, thì:
>    $$ \lim_{n \to \infty} \int_a^b f(x) g(nx)\,dx = \left(\frac{1}{T} \int_0^T g(t)\,dt\right) \int_a^b f(x)\,dx $$
>    - *Ví dụ vàng*: Với $g(t) = |\sin t|$ ($T = \pi$), $\frac{1}{\pi}\int_0^\pi |\sin t|\,dt = \frac{2}{\pi} \implies \lim_{n\to\infty} \int_a^b f(x)|\sin(nx)|\,dx = \frac{2}{\pi} \int_a^b f(x)\,dx$.

### 2.2. Định lý Giá trị Trung bình Tích phân & Công thức Đối xứng

> [!theorem] **Định lý GTTB Tích phân (thứ nhất & tổng quát)**
> Nếu $f, g \in C[a, b]$ và $g(x)$ **không đổi dấu** trên $[a, b]$, thì tồn tại $c \in (a, b)$ sao cho:
> $$ \int_a^b f(x) g(x)\,dx = f(c) \int_a^b g(x)\,dx $$

- **Phép đổi biến đối xứng (King's Rule)**:
  $$ \int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx = \frac{1}{2} \int_a^b \big[f(x) + f(a + b - x)\big]\,dx $$
- **Hệ quả kinh điển**:
  $$ \int_0^\pi x f(\sin x)\,dx = \frac{\pi}{2} \int_0^\pi f(\sin x)\,dx $$

### 2.3. Kỹ thuật Ràng buộc Moment (Tối ưu hằng số $L^1$ bằng trung vị)

> [!tip] **Mẹo giải nhanh bài toán $\int_a^b f = 0, \int_a^b g(x) f(x)\,dx = C \Rightarrow \max |f| > M$**
> - Với **mọi hằng số $c \in \mathbb{R}$**, vì $\int_a^b f(x)\,dx = 0$ nên:
>   $$ |C| = \left| \int_a^b (g(x) - c) f(x)\,dx \right| \le \left(\max_{[a,b]} |f|\right) \cdot \int_a^b |g(x) - c|\,dx $$
> - Để chặn dưới $\dfrac{|C|}{\int_a^b |g(x)-c|\,dx}$ lớn nhất, ta chọn $c$ cực tiểu hóa $\Phi(c) = \int_a^b |g(x) - c|\,dx$.
> - Khi $g$ đơn điệu tăng trên $[a,b]$, nghiệm tối ưu luôn là **trung vị**: $c^* = g\!\left(\frac{a+b}{2}\right)$!
> - **Bất đẳng thức chặt ($>$ thay vì $\ge$)**: Nếu $f$ liên tục và $g(x) - c^*$ đổi dấu tại $\frac{a+b}{2}$, dấu bằng đòi hỏi $f(x) = \pm M \operatorname{sgn}(g(x) - c^*)$ (nhảy gián đoạn tại trung điểm) $\implies$ vô lý $\implies$ suy ra $\max |f| > M$ (tồn tại cả một khoảng $(u,v)$ mà $|f| > M$).

---

## 3. QUY TRÌNH GIẢI CHUẨN (CHEATSHEET)

| Dạng bài | Phản xạ đầu tiên |
|---|---|
| $\lim n \int_0^1 x^n f(x)\,dx$ | Tách $\int_0^{1-\delta} + \int_{1-\delta}^1$; nếu có $f \in C^1$, tích phân từng phần |
| $\lim \left(\int_a^b |f|^p\right)^{1/p}$ | Chặn trên bằng $M(b-a)^{1/p}$; chặn dưới trên $[x_0-\delta, x_0+\delta]$ nơi $|f| \ge M - \varepsilon$ |
| $\lim \int_a^b f(x) g(nx)\,dx$ | Dùng Fejér (chia $[a,b]$ thành các đoạn chu kỳ $\frac{T}{n}$, xấp xỉ $f$ bằng hàm bậc thang) |
| $\int_0^1 f = 0, \int_0^1 x^k f = 1$ | Trừ $c \int_0^1 f = 0$, chọn $c = (1/2)^k$, tính $\int_0^1 |x^k - c|\,dx$, lập luận liên tục cho dấu $>$ |
| Tích phân có $x$ nhân hàm đối xứng | Đặt $t = a + b - x$ rồi cộng hai tích phân |

---

## 4. CẠM BẪY THƯỜNG GẶP

> [!warning] **Sai lầm cần tránh**
> - ❌ **Dùng Định lý GTTB tích phân khi $g(x)$ đổi dấu trên $[a,b]$**: Nếu $g$ đổi dấu, kết luận $\int fg = f(c)\int g$ là **SAI**.
> - ❌ **Chỉ chứng minh $\max |f| \ge 4$ khi đề đòi chứng minh tồn tại khoảng $(a,b)$ mà $|f(x)| > 4$**: Bắt buộc phải bác bỏ trường hợp dấu bằng bằng tính liên tục của $f$ tại điểm đổi dấu của $g(x) - c^*$.
> - ❌ **Khi chứng minh $\lim \|f\|_p = M$, quên xét trường hợp $M = 0$**: Tách riêng $M = 0 \implies f \equiv 0$, sau đó mới giả sử $M > 0$ và chọn $0 < \varepsilon < M$.
> - ❌ **Quên xét $x_0 = a$ hoặc $x_0 = b$** khi lấy lân cận điểm đạt cực đại $M = |f(x_0)|$: Nếu $x_0 = a$ thì lân cận là $[a, a+\delta]$ (độ dài $\delta$, không phải $2\delta$).

---

## 5. LIÊN KẾT

- **File bài tập**: [[Pattern-Ex-GT-Integral-Limits-Moment]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich]]
- **Pattern liên quan**: [[Pattern-GT-Integral-Inequalities]], [[Pattern-GT-Riemann-Sum-Limit]], [[Pattern-GT-Parametric-Integral]]
- **Tài liệu nguồn**: [[Tai Lieu Giai Tich]], [[ky-yeu-olp]] (2017, 2023)
