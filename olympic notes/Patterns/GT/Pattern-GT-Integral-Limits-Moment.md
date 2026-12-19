---
title: "[Pattern] Giới Hạn Dưới Dấu Tích Phân, Đối Xứng & Ràng Buộc Moment - Tách Đoạn, Chuẩn Lp & Trực Giao"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern] Giới hạn dưới dấu tích phân và moment"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Integral-Limits-Moment]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
  - "[[Pattern-GT-Riemann-Sum-Limit]]"
  - "[[Pattern-GT-Parametric-Integral]]"
priority: core
study_status: todo
---

# 📐 GIỚI HẠN DƯỚI DẤU TÍCH PHÂN, ĐỐI XỨNG & RÀNG BUỘC MOMENT

> **Mục đích**: Làm chủ 4 mảng bài tích phân **đặc sản OLP Toán Sinh Viên Việt Nam** không dùng kỹ thuật giải tích cao cấp: **(1) Giới hạn tích phân phụ thuộc tham số $n, p$** bằng kỹ thuật tách đoạn $[0, 1-\delta] \cup [1-\delta, 1]$ (nhân tập trung tại điểm cực đại), **(2) Đổi biến đối xứng King's Property**, **(3) Ràng buộc moment $\int_a^b x^k f(x)\,dx = c_k$** (suy ra cực đại $|f(x)|$, số lần đổi dấu của $f$, hoặc $f \equiv 0$ qua Weierstrass), và **(4) Định lý giá trị trung bình cho tích phân (MVT 1 & 2)**.

---

## 1. NHẬN DẠNG (TỪ KHÓA & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: $\lim_{n \to \infty} n \int_0^1 x^n f(x)\,dx$, $\lim_{n \to \infty} \left(\int_0^1 |f(x)|^n\,dx\right)^{1/n} = \|f\|_\infty$, $\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx$, $\int_0^1 f(x)\,dx = 0, \int_0^1 x f(x)\,dx = 0, \dots, \int_0^1 x^k f(x)\,dx = c$, "Chứng minh $f$ có ít nhất $k$ nghiệm trên $(a, b)$", "Chứng minh $\exists x_0: |f(x_0)| > M$", "Chứng minh $f \equiv 0$" từ $\int_0^1 f(x) g(x)\,dx = 0$.
- **Dạng toán OLP thường gặp**:
  - Tính giới hạn $\lim_{n \to \infty} n \int_0^1 x^n f(x)\,dx = f(1)$ và bậc cao hơn $\lim_{n \to \infty} n \left(n \int_0^1 x^n f(x)\,dx - f(1)\right) = -f'(1) - f(1)$
  - Chứng minh chuẩn $L^p$ hội tụ về chuẩn $\max$: $\lim_{p \to \infty} \left(\int_a^b |f(x)|^p\,dx\right)^{1/p} = \max_{x \in [a,b]} |f(x)|$
  - Tính tích phân đối xứng không có nguyên hàm sơ cấp: $\int_0^{\pi/2} \frac{dx}{1 + (\tan x)^\alpha} = \frac{\pi}{4}$
  - Chặn dưới $\max |f|$ từ điều kiện moment: $\int_0^1 f = 0, \int_0^1 x^2 f = 1 \implies \max |f| > 4$
  - Chứng minh $f$ đổi dấu ít nhất $n$ lần trên $(a, b)$ hoặc $f \equiv 0$ khi trực giao với mọi $x^m$ / mọi hàm liên tục $g$

---

## 2. CÁC KỸ THUẬT & ĐỊNH LÝ CỐT LÕI

### 2.1. Kỹ Thuật Tách Đoạn Cho Giới Hạn Tích Phân (Concentration / Localization)

> [!theorem] **Bổ đề Tập Trung Tại Biên (Kernel Localization)**
> Cho $f \in C[0, 1]$. Khi đó:
> 1. **Giới hạn bậc 1**:
>    $$ \lim_{n \to \infty} n \int_0^1 x^n f(x)\,dx = f(1), \qquad \lim_{n \to \infty} (n+1) \int_0^1 x^n f(x)\,dx = f(1). $$
> 2. **Giới hạn bậc 2** *(nếu $f \in C^1[0, 1]$)*: Dùng tích phân từng phần $\int_0^1 (n+1) x^n f(x)\,dx = f(1) - \int_0^1 x^{n+1} f'(x)\,dx$:
>    $$ \lim_{n \to \infty} n\left[(n+1)\int_0^1 x^n f(x)\,dx - f(1)\right] = -f'(1). $$
> 3. **Giới hạn chuẩn $L^p \to L^\infty$** *(với $f \in C[a, b]$)*:
>    $$ \lim_{p \to +\infty} \left(\int_a^b |f(x)|^p\,dx\right)^{1/p} = M = \max_{x \in [a, b]} |f(x)|. $$

**Ý tưởng chứng minh chuẩn mực (dùng cho mọi bài tương tự)**:
- **Bước 1 (Chặn trên)**: Thường tầm thường — ví dụ $\left(\int_a^b |f|^p\right)^{1/p} \le (b - a)^{1/p} M \to M$.
- **Bước 2 (Chặn dưới — Tách đoạn quanh điểm cực đại $x_0$)**: Với mọi $\varepsilon > 0$, vì $f$ liên tục tại $x_0$ (nơi $|f(x_0)| = M$), tồn tại đoạn con $[c, d] \subseteq [a, b]$ độ dài $\delta = d - c > 0$ sao cho $|f(x)| \ge M - \varepsilon$ trên $[c, d]$. Khi đó:
  $$ \left(\int_a^b |f|^p\,dx\right)^{1/p} \ge \left(\int_c^d (M - \varepsilon)^p\,dx\right)^{1/p} = \delta^{1/p} (M - \varepsilon) \xrightarrow{p \to \infty} M - \varepsilon. $$
  Cho $\varepsilon \to 0^+$ thu ngay giới hạn bằng $M$.

### 2.2. Đổi Biến Đối Xứng (King's Property)

> [!theorem] **Tính chất đối xứng tích phân**
> 1. **Đảo cận**: $\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx = \frac{1}{2} \int_a^b \left[f(x) + f(a + b - x)\right]\,dx$.
> 2. **Hệ quả lượng giác**:
>    - $\int_0^\pi x f(\sin x)\,dx = \frac{\pi}{2} \int_0^\pi f(\sin x)\,dx$.
>    - $\int_0^{\pi/2} \frac{g(\sin x)}{g(\sin x) + g(\cos x)}\,dx = \frac{\pi}{4}$ và $\int_0^{\pi/2} \frac{dx}{1 + (\tan x)^\alpha} = \frac{\pi}{4}$ ($\forall \alpha \in \mathbb{R}$).
> 3. **Hàm chẵn/lẻ với nhân tử $1 + a^x$**: Nếu $f$ là hàm chẵn trên $[-A, A]$ và $a > 0$:
>    $$ \int_{-A}^A \frac{f(x)}{1 + a^x}\,dx = \int_0^A f(x)\,dx. $$

### 2.3. Ràng Buộc Moment & Nguyên Lý "Triệt Tiêu Đa Thức Tối Ưu"

> [!theorem] **Bộ 3 Công Cụ Xử Lý Moment $\int_a^b x^k f(x)\,dx$**
> 1. **Chứng minh $f$ có ít nhất $n$ nghiệm phân biệt (đổi dấu) trên $(a, b)$**:
>    - Nếu $f \in C[a, b]$, $f \not\equiv 0$ và $\int_a^b x^k f(x)\,dx = 0$ với mọi $k = 0, 1, \dots, n - 1$, thì $f$ **đổi dấu ít nhất $n$ lần** trên $(a, b)$.
>    - *Chứng minh (3 dòng)*: Giả sử $f$ chỉ đổi dấu tại $m < n$ điểm $c_1 < \dots < c_m \in (a, b)$. Dựng đa thức $P(x) = \prod_{i=1}^m (x - c_i)$ có bậc $m \le n - 1$. Khi đó $f(x) P(x)$ **không đổi dấu** trên $[a, b]$ và không đồng nhất $0$, nên $\int_a^b f(x) P(x)\,dx \ne 0$ — mâu thuẫn vì $P(x)$ là tổ hợp tuyến tính của $1, x, \dots, x^{n-1}$!
> 2. **Chứng minh $\max |f(x)| \ge K$ từ điều kiện moment**:
>    - Nếu $\int_a^b f(x)\,dx = 0$ và $\int_a^b g(x) f(x)\,dx = C$, thì với **mọi hằng số $\lambda \in \mathbb{R}$**:
>      $$ C = \int_a^b (g(x) - \lambda) f(x)\,dx \le M \int_a^b |g(x) - \lambda|\,dx \implies M \ge \frac{C}{\min_{\lambda \in \mathbb{R}} \int_a^b |g(x) - \lambda|\,dx}! $$
>    - **Mẹo tìm $\lambda$ tối ưu**: $\int_a^b |g(x) - \lambda|\,dx$ đạt cực tiểu khi $\lambda$ là **trung vị** của $g$ trên $[a, b]$ (tức độ dài miền $\{g > \lambda\}$ bằng độ dài miền $\{g < \lambda\}$)!
>      - Ví dụ với $g(x) = x^2$ trên $[0, 1]$: điểm giữa $x = \frac{1}{2} \implies \lambda = \left(\frac{1}{2}\right)^2 = \frac{1}{4}$!
>      - Khi đó $\int_0^1 \left|x^2 - \frac{1}{4}\right|\,dx = \int_0^{1/2}\left(\frac{1}{4} - x^2\right)dx + \int_{1/2}^1\left(x^2 - \frac{1}{4}\right)dx = \frac{1}{12} + \frac{1}{6} = \frac{1}{4} \implies M \ge \frac{1}{1/4} = 4$ (và dấu $=$ không xảy ra vì $f$ liên tục $\implies \max |f| > 4$)!
> 3. **Định lý triệt tiêu ($f \equiv 0$)**:
>    - Nếu $f \in C[a, b]$ thỏa $\int_a^b x^m f(x)\,dx = 0$ với mọi $m \in \mathbb{N}$, thì $f \equiv 0$ (theo **Định lý xấp xỉ Weierstrass**: chọn dãy đa thức $P_k \to f$ đều trên $[a, b] \implies \int_a^b f^2 = \lim \int_a^b f P_k = 0 \implies f \equiv 0$).
>    - Nếu $f \in C[a, b]$ thỏa $\int_a^b f(x) g(x)\,dx = 0$ với mọi $g \in C[a, b], g(a)=g(b)=0$: chọn $g(x) = (x - a)(b - x) f(x) \implies \int_a^b (x - a)(b - x) f^2(x)\,dx = 0 \implies f \equiv 0$ *(không cần dùng Weierstrass!)*.

### 2.4. Định Lý Giá Trị Trung Bình Cho Tích Phân (MVT Tích Phân)

> [!theorem] **Hai định lý giá trị trung bình tích phân**
> 1. **MVT Tích phân thứ nhất**: Nếu $f \in C[a, b]$ và $g$ khả tích, **không đổi dấu** trên $[a, b]$, thì tồn tại $c \in [a, b]$ sao cho:
>    $$ \int_a^b f(x) g(x)\,dx = f(c) \int_a^b g(x)\,dx. $$
> 2. **MVT Tích phân thứ hai (Bonnet)**: Nếu $f$ đơn điệu trên $[a, b]$ và $g$ khả tích trên $[a, b]$, thì tồn tại $c \in [a, b]$ sao cho:
>    $$ \int_a^b f(x) g(x)\,dx = f(a) \int_a^c g(x)\,dx + f(b) \int_c^b g(x)\,dx. $$

---

## 3. CÁC CẠM BẪY THƯỜNG GẶP

> [!warning] **Lỗi sai hay mất điểm ở phần Tích phân OLP**
> - ❌ **Dùng MVT tích phân thứ nhất khi $g(x)$ đổi dấu**: Nếu $g(x)$ đổi dấu trên $[a, b]$ (ví dụ $\sin x$ trên $[-\pi, \pi]$), công thức $\int f g = f(c) \int g$ là **SAI hoàn toàn**.
> - ❌ **Kết luận dấu bất đẳng thức ngặt `>` như dấu `≥`**: Khi chứng minh $\max |f| > 4$ (OLP 2017/2023), đánh giá $\le M \int |x^2 - 1/4|$ chỉ cho $M \ge 4$. Để chứng minh **ngặt `> 4`**, phải chỉ ra dấu bằng đòi hỏi $f(x) = M \operatorname{sgn}(x^2 - \frac{1}{4})$ (gián đoạn tại $x = \frac{1}{2}$), mâu thuẫn với giả thiết $f$ liên tục!
> - ❌ **Tính $\lim \int_0^1 f_n(x)\,dx$ bằng cách đẩy $\lim$ vào trong khi chỉ hội tụ điểm**: Ví dụ $f_n(x) = n x^n \to 0$ trên $[0, 1)$, nếu đẩy $\lim$ vào trong sẽ ra sai bằng $0$ (đáp án đúng là $\frac{n}{n+1} \to 1$)! Phải tách đoạn hoặc dùng tích phân từng phần.

---

## 4. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán (OLP 2017 & 2023 — Moment kinh điển)**: Cho $f \in C[0, 1]$ thỏa $\int_0^1 f(x)\,dx = 0$ và $\int_0^1 x^2 f(x)\,dx = 1$. Chứng minh tồn tại khoảng mở $(a, b) \subset (0, 1)$ sao cho $|f(x)| > 4$ với mọi $x \in (a, b)$.
>
> **Lời giải**:
> - Với hằng số $\lambda = \frac{1}{4}$, từ giả thiết $\int_0^1 f(x)\,dx = 0$ ta có:
>   $$ 1 = \int_0^1 x^2 f(x)\,dx - \frac{1}{4} \int_0^1 f(x)\,dx = \int_0^1 \left(x^2 - \frac{1}{4}\right) f(x)\,dx. $$
> - Đặt $M = \max_{x \in [0, 1]} |f(x)|$. Khi đó:
>   $$ 1 = \left|\int_0^1 \left(x^2 - \frac{1}{4}\right) f(x)\,dx\right| \le \int_0^1 \left|x^2 - \frac{1}{4}\right| \cdot |f(x)|\,dx \le M \int_0^1 \left|x^2 - \frac{1}{4}\right|\,dx. $$
> - Tính tích phân bên phải:
>   $$ \int_0^1 \left|x^2 - \frac{1}{4}\right|\,dx = \int_0^{1/2}\left(\frac{1}{4} - x^2\right)dx + \int_{1/2}^1\left(x^2 - \frac{1}{4}\right)dx = \left(\frac{1}{8} - \frac{1}{24}\right) + \left(\frac{7}{24} - \frac{1}{8}\right) = \frac{1}{12} + \frac{1}{6} = \frac{1}{4}. $$
> - Suy ra $1 \le \frac{M}{4} \implies M \ge 4$.
> - **Chứng minh $M > 4$ (ngặt)**: Giả sử ngược lại $M = 4$. Khi đó toàn bộ dấu bằng trong chuỗi bất đẳng thức trên phải xảy ra. Đặt $h(x) = \left|x^2 - \frac{1}{4}\right|(4 - |f(x)|) \ge 0$. Vì $h$ liên tục trên $[0, 1]$ và $\int_0^1 h(x)\,dx = 0$, nên $h(x) \equiv 0$, suy ra $|f(x)| = 4$ với mọi $x \ne \frac{1}{2}$, và do tính liên tục $|f(x)| = 4$ với mọi $x \in [0, 1]$.
>   - Hơn nữa, vì $f$ liên tục trên đoạn liên thông $[0, 1]$ và $|f(x)| = 4$, nên $f$ phải là hàm hằng $f \equiv 4$ hoặc $f \equiv -4$, mâu thuẫn với $\int_0^1 f(x)\,dx = 0$!
> - Vậy $M > 4$, tức tồn tại $x_0 \in [0, 1]$ sao cho $|f(x_0)| > 4$. Do $f$ liên tục trên $[0, 1]$, tồn tại khoảng mở $(a, b) \subset (0, 1)$ (chứa $x_0$ hoặc sát $x_0$ nếu $x_0 \in \{0, 1\}$) sao cho $|f(x)| > 4$ với mọi $x \in (a, b)$. $\blacksquare$

---

## 5. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Integral-Limits-Moment]]
- **Bất đẳng thức tích phân**: [[Pattern-GT-Integral-Inequalities]]
- **Tổng Riemann & Giới hạn**: [[Pattern-GT-Riemann-Sum-Limit]]
- **Tích phân tham số**: [[Pattern-GT-Parametric-Integral]]
- **Tài liệu bài giảng**: [[Tai Lieu Giai Tich]], [[BDT tich phan 1]], [[BDT tich phan 2]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich]]
- **INDEX Master**: [[INDEX-Patterns]]
