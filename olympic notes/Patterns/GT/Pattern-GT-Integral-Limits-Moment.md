---
title: "[Pattern] Giới Hạn Dưới Dấu Tích Phân, Đối Xứng & Ràng Buộc Moment"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern] Giới hạn tích phân và Moment"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Integral-Limits-Moment]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
  - "[[Pattern-GT-Parametric-Integral]]"
  - "[[Pattern-GT-Riemann-Sum-Limit]]"
---

# 📐 GIỚI HẠN DƯỚI DẤU TÍCH PHÂN, ĐỐI XỨNG & RÀNG BUỘC MOMENT - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm trọn bộ kỹ thuật tích phân 1 biến "đặc sản" của OLP Toán Sinh viên Việt Nam mà không cần đến lý thuyết độ đo Lebesgue: tính giới hạn tích phân dạng $\int_0^1 n x^n f(x)\,dx$, chuẩn $L^p$ tiến về $\max |f|$, định lý giá trị trung bình cho tích phân (MVT tích phân), khai thác tính đối xứng và kỹ thuật tách đoạn / hàm thử với ràng buộc moment ($\int_0^1 f = 0, \int_0^1 x^k f = 1$). Xuất hiện dày đặc ở GT 2026 Tuần 4–6 và Kỷ yếu 2016, 2017, 2023.

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: $\lim_{n \to \infty} \int_0^1 n x^n f(x)\,dx$, $\lim_{n \to \infty} n \left(n \int_0^1 x^n f(x)\,dx - f(1)\right)$, $\lim_{p \to \infty} \left(\int_a^b |f(x)|^p\,dx\right)^{1/p} = \max |f|$, $\lim_{n \to \infty} \int_a^b f(x) \sin(nx)\,dx = 0$ (Riemann–Lebesgue), $\int_a^b f(x) g(x)\,dx = f(c) \int_a^b g(x)\,dx$, tích phân đối xứng ($x \mapsto a + b - x$), điều kiện moment ($\int_0^1 f = 0, \int_0^1 x^2 f = 1 \Rightarrow \exists x: |f(x)| > C$), hàm trực giao với đa thức ($\int_a^b x^k f(x)\,dx = 0$).
- **Dạng toán OLP thường gặp**:
  - Tính giới hạn tích phân có nhân tập trung tại biên $x = 1$ (hoặc tại một điểm cực đại $x_0$): $\int_0^1 n x^n f(x)\,dx$, $\int_0^1 (f(x))^n\,dx$.
  - Chứng minh bổ đề Riemann–Lebesgue sơ cấp bằng tích phân từng phần (hoặc xấp xỉ hàm bậc thang).
  - Cho các ràng buộc moment (ví dụ $\int_0^1 f = 0$, $\int_0^1 x^2 f = 1$), chứng minh tồn tại điểm $x_0$ hoặc khoảng $(a, b)$ mà $|f(x)| > C$ (hoặc chặn dưới $\int_0^1 f^2$).
  - Chứng minh hàm liên tục $f$ có ít nhất $m$ lần đổi dấu trên $(a, b)$ từ giả thiết trực giao $\int_a^b x^k f(x)\,dx = 0$ ($k = 0, 1, \dots, m-1$).
  - Tính tích phân khó bằng phép thế đối xứng $x = a + b - t$ (như $\int_0^\pi x f(\sin x)\,dx$).

---

## 2. CÁC ĐỊNH LÝ VÀ KỸ THUẬT CỐT LÕI

### 2.1. Định Lý Giá Trị Trung Bình Cho Tích Phân (MVT Tích Phân)

> [!theorem] **Định lý Giá trị trung bình thứ nhất (MVT1)**
> Cho $f$ liên tục trên $[a, b]$ và $g$ khả tích, **không đổi dấu** trên $[a, b]$. Khi đó tồn tại $c \in [a, b]$ sao cho:
> $$ \int_a^b f(x) g(x)\,dx = f(c) \int_a^b g(x)\,dx $$

> [!theorem] **Định lý Giá trị trung bình thứ hai (Bonnet)**
> Cho $f$ đơn điệu và không âm trên $[a, b]$, $g$ liên tục trên $[a, b]$:
> - Nếu $f$ giảm (và $f \ge 0$), tồn tại $\xi \in [a, b]$ sao cho $\int_a^b f(x) g(x)\,dx = f(a) \int_a^\xi g(x)\,dx$.
> - Nếu $f$ tăng (và $f \ge 0$), tồn tại $\xi \in [a, b]$ sao cho $\int_a^b f(x) g(x)\,dx = f(b) \int_\xi^b g(x)\,dx$.

### 2.2. Bộ Công Thức Giới Hạn Tích Phân Kinh Điển

> [!theorem] **1. Nhân lũy thừa tập trung tại $x = 1$**
> Cho $f$ liên tục trên $[0, 1]$:
> $$ \lim_{n \to \infty} n \int_0^1 x^n f(x)\,dx = f(1) $$
> Nếu $f$ khả vi tại $1$ (hoặc $f \in C^1[0, 1]$), lấy khai triển bậc tiếp theo:
> $$ \lim_{n \to \infty} n \left( n \int_0^1 x^n f(x)\,dx - f(1) \right) = -f(1) - f'(1) $$
> *(Chú ý hệ số chính xác! Vì $\int_0^1 n x^n\,dx = \frac{n}{n+1} = 1 - \frac{1}{n+1}$, nên $n\left(n\int_0^1 x^n f - f(1)\right) = -\frac{n}{n+1} f(1) + n^2 \int_0^1 x^n (f(x) - f(1))\,dx \to -f(1) - f'(1)$. Còn nếu dùng $(n+1)\int_0^1 x^n f(x)\,dx$ thì hiệu với $f(1)$ nhân $n$ tiến tới $-f'(1)$!)*

> [!theorem] **2. Giới hạn chuẩn $L^p$ về chuẩn cực đại $L^\infty$**
> Cho $f$ liên tục trên $[a, b]$:
> $$ \lim_{p \to +\infty} \left( \int_a^b |f(x)|^p\,dx \right)^{1/p} = \max_{x \in [a, b]} |f(x)| $$

> [!theorem] **3. Bổ đề Riemann–Lebesgue (bản sơ cấp)**
> Cho $f \in C[a, b]$ (hoặc khả tích Riemann trên $[a, b]$):
> $$ \lim_{\lambda \to +\infty} \int_a^b f(x) \sin(\lambda x)\,dx = \lim_{\lambda \to +\infty} \int_a^b f(x) \cos(\lambda x)\,dx = 0 $$
> *(Với $f \in C^1[a, b]$, chỉ cần tích phân từng phần 1 dòng; với $f$ chỉ liên tục, dùng độ biến thiên đều xấp xỉ bởi hàm bậc thang hoặc chia đôi chu kỳ $\pi/\lambda$.)*

### 2.3. Kỹ Thuật Tách Đoạn & Đa Thức Thử Với Ràng Buộc Moment

Đây là kỹ thuật "chìa khóa vàng" giải các bài OLP 2017, 2023:

> [!tip] **Chiến lược cho ràng buộc moment $\int_a^b x^k f(x)\,dx = m_k$**
> 1. **Tìm cực trị chuẩn $L^\infty$** (chứng minh $\exists x: |f(x)| > C$):
>    Tìm một hàm $h(x)$ là tổ hợp tuyến tính của các hàm moment (ví dụ $h(x) = x^2 - c$ khi biết $\int_0^1 f = 0, \int_0^1 x^2 f = 1$) sao cho:
>    $$ \int_0^1 (x^2 - c) f(x)\,dx = 1 \implies 1 \le \left(\max_{[0,1]} |f|\right) \int_0^1 |x^2 - c|\,dx $$
>    **Chọn tối ưu $c$** để $\int_0^1 |x^2 - c|\,dx$ đạt giá trị nhỏ nhất (xảy ra khi điểm đổi dấu $\sqrt{c}$ chia đôi đoạn $[0, 1]$, tức $\sqrt{c} = \frac{1}{2} \implies c = \frac{1}{4}$!).
>    Khi đó $\int_0^1 \left|x^2 - \frac{1}{4}\right|\,dx = \frac{1}{4} \implies \max |f| \ge 4$ (thậm chí $> 4$ vì $f$ liên tục không thể bằng $\pm 4 \cdot \operatorname{sgn}(x^2 - 1/4)$!).
> 2. **Tìm cực trị chuẩn $L^2$** (chặn dưới $\int_a^b f(x)^2\,dx$):
>    Dùng Cauchy–Schwarz với tổ hợp tuyến tính $P(x) = \sum c_k x^k$ (hoặc chiếu trực giao lên hệ đa thức Legendre).
> 3. **Chứng minh $f$ có ít nhất $m$ nghiệm đổi dấu trên $(a, b)$**:
>    Giả sử phản chứng $f$ chỉ đổi dấu tại $r < m$ điểm $t_1, \dots, t_r \in (a, b)$. Dựng đa thức $P(x) = \prod_{j=1}^r (x - t_j)$ bậc $r \le m - 1$. Khi đó $P(x) f(x)$ không đổi dấu trên $[a, b]$ mà $\int_a^b P(x) f(x)\,dx = 0 \implies f \equiv 0$, mâu thuẫn.

### 2.4. Phép Thế Đối Xứng (King's Property)

$$ \int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx = \frac{1}{2} \int_a^b \big[f(x) + f(a + b - x)\big]\,dx $$
Hệ quả hay gặp nhất:
$$ \int_0^\pi x f(\sin x)\,dx = \frac{\pi}{2} \int_0^\pi f(\sin x)\,dx $$

---

## 3. THUẬT TOÁN XỬ LÝ (CHEATSHEET)

| Bước | Dấu hiệu đề bài | Kỹ thuật áp dụng ngay |
|---|---|---|
| 1 | $\lim \int_0^1 n x^n f(x)\,dx$ | Tách đoạn $[0, 1-\delta]$ (tiến về $0$ theo hàm mũ) và $[1-\delta, 1]$ (dùng tính liên tục tại $1$), hoặc đổi biến $t = x^n$ |
| 2 | $\lim \left(\int_a^b |f|^p\right)^{1/p}$ | Chặn trên bằng $(b-a)^{1/p} M$; chặn dưới bằng chọn đoạn $[x_0-\delta, x_0+\delta]$ nơi $|f| \ge M - \varepsilon$ |
| 3 | $\int_0^1 f = 0, \int_0^1 x^k f = 1 \Rightarrow |f| > C$ | Đặt $I(c) = \int_0^1 |x^k - c|\,dx$, tìm $c = (1/2)^k$ làm cực tiểu $I(c)$, dùng $1 \le M \cdot I(c)$ và xét dấu bằng |
| 4 | $\int_a^b x^k f(x)\,dx = 0$ ($k < m$) | Phản chứng + dựng đa thức đổi dấu $P(x) = \prod (x - t_j)$ |

---

## 4. CẠM BẪY THƯỜNG GẶP

> [!warning] **Sai lầm thường gặp**
> - ❌ **Nhầm giữa $n \int_0^1 x^n f(x)\,dx$ và $(n+1) \int_0^1 x^n f(x)\,dx$** khi tìm số hạng bậc hai $O(1/n)$: $(n+1)\int_0^1 x^n = 1$ đúng tuyệt đối, còn $n \int_0^1 x^n = 1 - \frac{1}{n+1}$ sinh thêm số hạng $-f(1)$!
> - ❌ **Quên chỉ ra bất đẳng thức ngặt ($> 4$ thay vì $\ge 4$)** trong bài moment: phải lập luận rằng dấu bằng đòi hỏi $f(x) = \pm 4 \operatorname{sgn}(x^2 - 1/4)$ tại mọi điểm, mâu thuẫn với giả thiết $f$ **liên tục** tại $x = \frac{1}{2}$.
> - ❌ **Áp dụng MVT1 khi $g(x)$ đổi dấu trên $[a, b]$**: Ví dụ $g(x) = \sin x$ trên $[-\pi, \pi]$ không dùng được MVT1!

---

## 5. VÍ DỤ MINH HỌA NHANH

**Ví dụ**: Cho $f \in C[0, 1]$. Chứng minh $\lim_{n \to \infty} (n + 1) \int_0^1 x^n f(x)\,dx = f(1)$.
> **Giải**:
> Vì $(n+1)\int_0^1 x^n\,dx = 1$, ta có:
> $$ \left| (n+1)\int_0^1 x^n f(x)\,dx - f(1) \right| = \left| (n+1)\int_0^1 x^n (f(x) - f(1))\,dx \right| $$
> Cho trước $\varepsilon > 0$. Do $f$ liên tục tại $1$, tồn tại $\delta \in (0, 1)$ sao cho $|f(x) - f(1)| < \frac{\varepsilon}{2}$ với mọi $x \in [1-\delta, 1]$. Đặt $M = \max_{[0,1]} |f(x) - f(1)|$. Tách tích phân tại $1 - \delta$:
> $$ \le (n+1)\int_0^{1-\delta} x^n M\,dx + (n+1)\int_{1-\delta}^1 x^n \frac{\varepsilon}{2}\,dx \le M (1 - \delta)^{n+1} + \frac{\varepsilon}{2} $$
> Khi $n$ đủ lớn, $M (1 - \delta)^{n+1} < \frac{\varepsilon}{2}$, suy ra toàn biểu thức $< \varepsilon$. ĐPCM.

---

## 6. LIÊN KẾT

- **File bài tập**: [[Pattern-Ex-GT-Integral-Limits-Moment]]
- **MOC liên quan**: [[01-MOC-Giai-Tich]]
- **Bài giảng liên quan**: [[Tai Lieu Giai Tich]], [[BDT tich phan 1]], [[BDT tich phan 2]]
- **Nguồn PDF**: ![[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf]], ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf]]
- **Kỷ yếu**: [[ky-yeu-olp]]
