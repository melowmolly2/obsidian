---
title: "[Pattern-Ex] Giới Hạn Tích Phân, Đối Xứng & Moment - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern-Ex] Giới hạn dưới dấu tích phân và moment"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Integral-Limits-Moment]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
priority: core
study_status: todo
---

# 🎯 GIỚI HẠN TÍCH PHÂN, ĐỐI XỨNG & MOMENT - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Với mỗi bài, xác định ngay thuộc nhánh nào: (1) Tách đoạn tập trung, (2) Đổi biến đối xứng, (3) Trừ hằng số/đa thức tối ưu theo moment, hay (4) MVT tích phân.
> **Mục tiêu**: Giải gọn và chặt chẽ (đặc biệt phần kiểm tra dấu bằng ngặt và điều kiện liên tục) trong 15–20 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | GT 2026 Tuần 5 (Bài 1b) | Tính tích phân đối xứng $\int_0^{\pi/2} \frac{dx}{1 + (\tan x)^{\sqrt{2}}}$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf#page=1\|Giải tích tuần 5.pdf]] | 1 | ⭐⭐ | | | Đổi biến $t = \frac{\pi}{2} - x$ |
| 2 | GT 2026 Tuần 5 (Bài 3) | Đa thức Legendre $P_n(x)=\frac{1}{2^n n!}[(x^2-1)^n]^{(n)}$ trực giao với đa thức $f$ bậc $m < n$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf#page=1\|Giải tích tuần 5.pdf]] | 1 | ⭐⭐ | | | Tích phân từng phần $n$ lần |
| 3 | GT 2026 Tuần 6 (Bài 2) | $f \in C[0, 1]$: chứng minh $\max_{x \in [0,1]} \|f(x)\| = \lim_{p \to \infty} \left(\int_0^1 \|f(x)\|^p\,dx\right)^{1/p}$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1\|Giải tích tuần 6.pdf]] | 1 | ⭐⭐⭐ | | | Tách đoạn $[c, d]$ quanh điểm cực đại |
| 4 | GT 2026 Tuần 4 (Bài 3) | $f \in C^2[0, 1] \implies \exists c \in (0, 1): \int_0^1 f(x)\,dx = f(0) + \frac{1}{2}f'(0) + \frac{1}{6}f''(c)$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=1\|Giải tích tuần 4 (Tích phân).pdf]] | 1 | ⭐⭐ | | | Taylor dư tích phân + MVT tích phân |
| 5 | GT 2026 Tuần 6 (Bài 6) | $f \in C[a, b]$, $k_i > 0 \implies \exists x_0 \in [a, b]: \sum_{i=1}^n k_i \int_{x_0}^{x_i} f(x)\,dx = 0$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1\|Giải tích tuần 6.pdf]] | 1 | ⭐⭐ | | | Dùng IVT cho $g(t) = \sum k_i \int_t^{x_i} f$ |
| 6 | OLP 2023 GT B.4 | $\int_0^1 f(x) g(x)\,dx = 0 \ \forall g \in C[0,1], g(0)=g(1)=0 \implies f \equiv 0$ (kể cả khi $g(1/2)=0$) | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=15\|OTSV2023_Ky_yeu.pdf]] | 15 | ⭐⭐ | | | Chọn $g(x) = x(1-x) f(x)$ |
| 7 | OLP 2023 GT A.4 | $\int_0^1 f(x) P(x)^m\,dx = 0 \ \forall m \ge 0$ ($P$ bậc 2): trường hợp tổng quát vs $P \ge 0$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=14\|OTSV2023_Ky_yeu.pdf]] | 14 | ⭐⭐⭐⭐ | | | Phân biệt $P$ đơn điệu vs parabol đối xứng |
| 8 | OLP 2019 GT A.5 | $f \ge 0$ liên tục không tăng, $\lim_{x \to \infty}(f(x)+\int_0^x f) < \infty \implies \lim x f(x)=0$ & phản ví dụ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=15\|OTSV2019_Ky_yeu.pdf]] | 15 | ⭐⭐⭐ | | | Đánh giá đuôi $\int_{x/2}^x f(t)\,dt \ge \frac{x}{2} f(x)$ |
| 9 | Tuyển tập OLP | Tính $\lim_{n \to \infty} n \int_0^1 x^n f(x)\,dx$ và $\lim_{n \to \infty} n\left(n \int_0^1 x^n f(x)\,dx - f(1)\right)$ | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=1\|Tai Lieu Giai Tich.pdf]] | 1 | ⭐⭐⭐ | | | Tách đoạn / Tích phân từng phần |
| 11 | Kaczor–Nowak | Định lý Moment (Hàm liên tục có mọi moment bằng 0) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam 1995 / Berkeley | Giới hạn $L^p$ về chuẩn cực đại $L^\infty$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 2006 / IMC | Giới hạn bậc 1 và bậc 2 của $\int_0^1 x^n f(x)\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2011 / Kaczor–Nowak | Giới hạn tích phân hàm tuần hoàn (Bổ đề Fejér) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam 1998 | Giới hạn $\lim_{n \to \infty} \int_0^1 f(x^n)\,dx$ và $\lim_{n \to \infty} \int_0^1 \frac{n f(x)}{1 + n^2 x^2}\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Vở OLP 2026 (P1-C14) | Đơn điệu của tâm khối lượng tích phân $\varphi(x) = \frac{\int_0^x t f(t)\,dt}{\int_0^x f(t)\,dt}$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 17 | Vở OLP 2026 (P4-C13) | Tiệm cận từ tích phân lũy thừa: $\lim f(x)\int_0^x f^2(t)\,dt = a \implies \lim \sqrt[3]{x}\,f(x)$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. ĐỀ BÀI ĐẦY ĐỦ & GỢI Ý GIẢI CHI TIẾT

### Bài 1 (GT 2026 Tuần 5 — Bài 1b)
**Đề bài**: Tính tích phân:
$$ I = \int_0^{\pi/2} \frac{dx}{1 + (\tan x)^{\sqrt{2}}}. $$

> [!hint]- Hướng dẫn
> 1. Đổi biến $x = \frac{\pi}{2} - t \implies dx = -dt$ và $\tan\left(\frac{\pi}{2} - t\right) = \cot t = \frac{1}{\tan t}$.
> 2. Ta có:
>    $$ I = \int_0^{\pi/2} \frac{dt}{1 + (\tan t)^{-\sqrt{2}}} = \int_0^{\pi/2} \frac{(\tan t)^{\sqrt{2}}}{(\tan t)^{\sqrt{2}} + 1}\,dt. $$
> 3. Cộng hai biểu thức của $I$:
>    $$ 2I = \int_0^{\pi/2} \frac{1 + (\tan x)^{\sqrt{2}}}{1 + (\tan x)^{\sqrt{2}}}\,dx = \int_0^{\pi/2} 1\,dx = \frac{\pi}{2} \implies I = \frac{\pi}{4}. $$
>
---

### Bài 2 (GT 2026 Tuần 5 — Bài 3)
**Đề bài**: Xét đa thức $P_n(x) = \frac{1}{2^n n!} \frac{d^n}{dx^n}\left[(x^2 - 1)^n\right]$. Chứng minh rằng nếu $f(x)$ là đa thức bậc $m$ với $m < n$ thì:
$$ \int_{-1}^1 f(x) P_n(x)\,dx = 0. $$

> [!hint]- Hướng dẫn
> 1. Đặt $g(x) = (x^2 - 1)^n$. Vì $x = \pm 1$ là nghiệm bội $n$ của $g(x)$, nên $g^{(k)}(1) = g^{(k)}(-1) = 0$ với mọi $k = 0, 1, \dots, n - 1$.
> 2. Tích phân từng phần liên tiếp $n$ lần (mọi số hạng biên $[f^{(k)}(x) g^{(n-1-k)}(x)]_{-1}^1$ đều triệt tiêu bằng $0$):
>    $$ \int_{-1}^1 f(x) g^{(n)}(x)\,dx = (-1)^n \int_{-1}^1 f^{(n)}(x) g(x)\,dx. $$
> 3. Vì $\deg f = m < n$ nên $f^{(n)}(x) \equiv 0$, suy ra tích phân bằng $0$.
>
---

### Bài 3 (GT 2026 Tuần 6 — Bài 2)
**Đề bài**: Cho hàm số $f(x)$ liên tục trên $[0, 1]$. Chứng minh rằng:
$$ \max_{x \in [0, 1]} |f(x)| = \lim_{p \to \infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p}. $$

> [!hint]- Hướng dẫn
> 1. Đặt $M = \max_{x \in [0, 1]} |f(x)|$. Nếu $M = 0$ thì $f \equiv 0$, kết luận hiển nhiên.
> 2. Giả sử $M > 0$. Chặn trên: với mọi $p > 0$,
>    $$ \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \le \left(\int_0^1 M^p\,dx\right)^{1/p} = M. $$
> 3. Chặn dưới: tồn tại $x_0 \in [0, 1]$ sao cho $|f(x_0)| = M$. Với mọi $\varepsilon \in (0, M)$, do $f$ liên tục tại $x_0$, tồn tại đoạn con $[c, d] \subseteq [0, 1]$ độ dài $\delta = d - c > 0$ sao cho $|f(x)| \ge M - \varepsilon$ với mọi $x \in [c, d]$.
> 4. Khi đó:
>    $$ \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \ge \left(\int_c^d (M - \varepsilon)^p\,dx\right)^{1/p} = \delta^{1/p} (M - \varepsilon). $$
> 5. Vì $\lim_{p \to \infty} \delta^{1/p} = 1$, ta có:
>    $$ M - \varepsilon \le \liminf_{p \to \infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \le \limsup_{p \to \infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \le M. $$
> 6. Cho $\varepsilon \to 0^+$ thu ngay $\lim_{p \to \infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} = M$.
>
---

### Bài 4 (GT 2026 Tuần 4 — Bài 3)
**Đề bài**: Cho $f$ có đạo hàm cấp 2 liên tục trên $[0, 1]$. Chứng minh rằng tồn tại $c \in (0, 1)$ sao cho:
$$ \int_0^1 f(x)\,dx = f(0) + \frac{1}{2} f'(0) + \frac{1}{6} f''(c). $$

> [!hint]- Hướng dẫn
> 1. Tích phân từng phần 2 lần:
>    $$ \int_0^1 f(x)\,dx = \int_0^1 f(x)\,d(x - 1) = f(0) - \int_0^1 (x - 1) f'(x)\,dx = f(0) + \frac{1}{2} f'(0) + \frac{1}{2}\int_0^1 (1 - x)^2 f''(x)\,dx. $$
> 2. Vì $f'' \in C[0, 1]$ và $(1 - x)^2 \ge 0$ không đổi dấu trên $[0, 1]$, theo **MVT tích phân thứ nhất**, tồn tại $c \in (0, 1)$ sao cho:
>    $$ \frac{1}{2} \int_0^1 (1 - x)^2 f''(x)\,dx = \frac{1}{2} f''(c) \int_0^1 (1 - x)^2\,dx = \frac{1}{2} f''(c) \cdot \frac{1}{3} = \frac{1}{6} f''(c). $$
>
---

### Bài 5 (GT 2026 Tuần 6 — Bài 6)
**Đề bài**: Cho $f \in C[a, b]$, $x_1, x_2, \dots, x_n \in [a, b]$ và các số thực dương $k_1, k_2, \dots, k_n > 0$. Chứng minh rằng tồn tại $x_0 \in [a, b]$ sao cho:
$$ k_1 \int_{x_0}^{x_1} f(x)\,dx + k_2 \int_{x_0}^{x_2} f(x)\,dx + \dots + k_n \int_{x_0}^{x_n} f(x)\,dx = 0. $$

> [!hint]- Hướng dẫn
> 1. Đặt $F(t) = \int_a^t f(x)\,dx$ và $g(t) = \sum_{i=1}^n k_i \int_t^{x_i} f(x)\,dx = \sum_{i=1}^n k_i F(x_i) - \left(\sum_{i=1}^n k_i\right) F(t)$.
> 2. Phương trình $g(x_0) = 0 \iff F(x_0) = \frac{\sum_{i=1}^n k_i F(x_i)}{\sum_{i=1}^n k_i}$.
> 3. Vì $k_i > 0$, vế phải là trung bình trọng số của $F(x_1), \dots, F(x_n)$ nên nằm giữa $\min_i F(x_i)$ và $\max_i F(x_i)$. Vì $F$ liên tục trên $[a, b]$, theo **IVT** tồn tại $x_0 \in [\min x_i, \max x_i] \subseteq [a, b]$ thỏa mãn.
>
---

### Bài 6 (OLP 2023 GT B.4)
**Đề bài**: Cho $f : [0, 1] \to \mathbb{R}$ là một hàm liên tục.
- **(a)** Chứng minh rằng nếu $\int_0^1 f(x) g(x)\,dx = 0$ với mọi hàm liên tục $g : [0, 1] \to \mathbb{R}$ thỏa mãn $g(0) = g(1) = 0$, thì $f \equiv 0$ trên $[0, 1]$.
- **(b)** Kết luận ở ý (a) còn đúng không nếu ta thêm giả thiết $g\left(\frac{1}{2}\right) = 0$?

> [!hint]- Hướng dẫn
> 1. **(a)**: Chọn $g(x) = x(1 - x) f(x) \in C[0, 1]$, thỏa $g(0) = g(1) = 0$. Khi đó $\int_0^1 x(1 - x) f^2(x)\,dx = 0$. Vì $x(1 - x) f^2(x) \ge 0$ liên tục trên $[0, 1]$, suy ra $x(1 - x) f^2(x) \equiv 0 \implies f(x) = 0 \ \forall x \in (0, 1)$, và do tính liên tục $f \equiv 0$ trên $[0, 1]$.
> 2. **(b) Vẫn đúng**: Chọn $g(x) = x(1 - x)\left(x - \frac{1}{2}\right)^2 f(x)$, thỏa $g(0) = g\left(\frac{1}{2}\right) = g(1) = 0$. Tương tự suy ra $f(x) = 0$ với mọi $x \in (0, 1) \setminus \{\frac{1}{2}\}$, và do $f$ liên tục nên $f \equiv 0$ trên $[0, 1]$.
>
---

### Bài 7 (OLP 2023 GT A.4)
**Đề bài**: Cho $f : [0, 1] \to \mathbb{R}$ là một hàm số liên tục trên $[0, 1]$.
- **(a)** Giả sử tồn tại một đa thức bậc hai $P(x)$ sao cho $P(x) \ge 0$ với mọi $x \in [0, 1]$ và $\int_0^1 f(x) P(x)^m\,dx = 0$ với mọi số nguyên $m \ge 0$. Chứng minh rằng $f \equiv 0$ trên $[0, 1]$.
- **(b)** Nếu bỏ điều kiện $P(x) \ge 0$ trên $[0, 1]$ (chỉ giữ $P$ là đa thức bậc hai và $\int_0^1 f(x) P(x)^m\,dx = 0$ với mọi $m \ge 0$), thì kết luận $f \equiv 0$ còn đúng không? Vì sao?

> [!hint]- Hướng dẫn
> 1. **(a)**: Xem chứng minh tập trung đỉnh parabol bằng dãy $P(x)^m$ tại [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=14|OTSV2023_Ky_yeu.pdf]] (hoặc nếu $P$ đơn điệu trên $[0, 1]$, đổi biến $u = P(x)$ và dùng Định lý Weierstrass).
> 2. **(b) Không còn đúng (SAI)**: Nếu đỉnh parabol của $P$ nằm trong $(0, 1)$, chẳng hạn chọn $P(x) = \left(x - \frac{1}{2}\right)^2 - \frac{1}{4} = x(x - 1)$ (đối xứng qua $x = \frac{1}{2}$) và $f(x) = x - \frac{1}{2} \not\equiv 0$ (phản đối xứng qua $x = \frac{1}{2}$), thì $f(x) P(x)^m$ lẻ đối với điểm $x = \frac{1}{2}$ nên $\int_0^1 f(x) P(x)^m\,dx = 0$ với mọi $m \ge 0$!
>
---

### Bài 8 (OLP 2019 GT A.5)
**Đề bài**: Cho $f : [0, +\infty) \to [0, +\infty)$ là một hàm số liên tục và đơn điệu không tăng.
- **(1)** Giả sử tồn tại giới hạn $\lim_{x \to +\infty}\left(f(x) + \int_0^x f(t)\,dt\right) < +\infty$. Chứng minh rằng $\lim_{x \to +\infty} x f(x) = 0$.
- **(2)** Tìm ví dụ về một hàm số $f : [0, +\infty) \to [0, +\infty)$ liên tục, đơn điệu không tăng, sao cho:
  $$ \lim_{x \to +\infty}\left(f(x) + \int_0^x f(t)\,dt\right) = +\infty \quad \text{và} \quad \lim_{x \to +\infty} x f(x) = 0. $$

> [!hint]- Hướng dẫn
> 1. **(1)**: Vì $f \ge 0$ liên tục và không tăng, hàm $F(x) = \int_0^x f(t)\,dt$ không giảm và bị chặn trên (vì $F(x) \le f(x) + F(x) \le M$), nên tồn tại hữu hạn $L = \lim_{x \to +\infty} \int_0^x f(t)\,dt$.
>    - Với mọi $x > 0$, áp dụng tính không tăng của $f$ trên $\left[\frac{x}{2}, x\right]$:
>      $$ 0 \le \frac{x}{2} f(x) \le \int_{x/2}^x f(t)\,dt = F(x) - F\left(\frac{x}{2}\right) \xrightarrow{x \to +\infty} L - L = 0 \implies \lim_{x \to +\infty} x f(x) = 0. $$
> 2. **(2) Ví dụ**: Chọn $f(x) = \frac{1}{(x + 2)\ln(x + 2)}$ với $x \ge 0$. Khi đó $f \ge 0$ liên tục, giảm ngặt, $\lim_{x \to +\infty} x f(x) = \lim_{x \to +\infty} \frac{x}{(x+2)\ln(x+2)} = 0$, nhưng $\int_0^x f(t)\,dt = \ln\ln(x + 2) - \ln\ln 2 \xrightarrow{x \to +\infty} +\infty$.
>
---

### Bài 9 (Tuyển chọn OLP — Giới hạn bậc 1 và bậc 2 dưới dấu tích phân)
**Đề bài**: Cho hàm số $f \in C^1[0, 1]$. Tính các giới hạn sau:
$$ L_1 = \lim_{n \to \infty} n \int_0^1 x^n f(x)\,dx, \qquad L_2 = \lim_{n \to \infty} n\left(n \int_0^1 x^n f(x)\,dx - f(1)\right). $$

> [!hint]- Hướng dẫn
> 1. Tích phân từng phần:
>    $$ \int_0^1 x^n f(x)\,dx = \left.\frac{x^{n+1}}{n+1} f(x)\right|_0^1 - \frac{1}{n+1} \int_0^1 x^{n+1} f'(x)\,dx = \frac{f(1)}{n+1} - \frac{1}{n+1}\int_0^1 x^{n+1} f'(x)\,dx. $$
> 2. Đặt $M = \max_{x \in [0, 1]} |f'(x)|$, ta có $\left|\int_0^1 x^{n+1} f'(x)\,dx\right| \le \frac{M}{n + 2} \to 0$.
> 3. Suy ra $L_1 = \lim_{n \to \infty} \frac{n}{n + 1} f(1) = f(1)$.
> 4. Với $L_2$:
>    $$ n\left(n \int_0^1 x^n f(x)\,dx - f(1)\right) = -\frac{n}{n + 1} f(1) - \frac{n^2}{n + 1} \int_0^1 x^{n+1} f'(x)\,dx \xrightarrow{n \to \infty} -f(1) - f'(1). $$
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, KACZOR–NOWAK & BERKELEY)

### Bài 11 (⭐⭐⭐ — Kaczor–Nowak): Định lý Moment (Hàm liên tục có mọi moment bằng 0)
**Đề bài**: Cho $f \in C[0, 1]$ thỏa mãn $\int_0^1 x^n f(x)\,dx = 0$ với mọi $n = 0, 1, 2, \dots$. Chứng minh $f(x) \equiv 0$ trên $[0, 1]$. Điều này có còn đúng nếu giả thiết chỉ cho $n \ge 100$ (hoặc chỉ cho $n$ chẵn) không?

> [!hint]- Hướng dẫn
> 1. Bằng tính tuyến tính, $\int_0^1 P(x) f(x)\,dx = 0$ với mọi đa thức $P(x)$. Theo Định lý Weierstrass, tồn tại dãy đa thức $P_k \rightrightarrows f$ đều trên $[0, 1]$.
> 2. Chuyển giới hạn: $\int_0^1 f(x)^2\,dx = \lim_{k\to\infty} \int_0^1 P_k(x) f(x)\,dx = 0$. Vì $f$ liên tục không âm bình phương, suy ra $f \equiv 0$.
> 3. Nếu chỉ cho $n \ge 100$: áp dụng kết quả trên cho hàm liên tục $g(x) = x^{100} f(x) \implies x^{100}f(x) \equiv 0 \implies f \equiv 0$. Nếu chỉ cho $n$ chẵn: đặt $t = x^2$ trên $[0, 1]$, suy ra $\int_0^1 t^m \frac{f(\sqrt{t})}{2\sqrt{t}} dt = 0$ (xấp xỉ $f(\sqrt{t})$ trực tiếp bằng đa thức theo $t$), vẫn suy ra $f \equiv 0$!

### Bài 12 (⭐⭐⭐ — Putnam 1995 / Berkeley): Giới hạn $L^p$ về chuẩn cực đại $L^\infty$
**Đề bài**: Cho $f \in C[a, b]$ dương ($f(x) \ge 0$). Chứng minh $\lim_{p \to +\infty} \left(\int_a^b f(x)^p\,dx\right)^{1/p} = \max_{x \in [a, b]} f(x)$.

> [!hint]- Hướng dẫn
> 1. Đặt $M = \max_{[a, b]} f(x)$. Nếu $M = 0$ thì hiển nhiên. Giả sử $M > 0$.
> 2. **Chặn trên**: $\left(\int_a^b f(x)^p\,dx\right)^{1/p} \le (b - a)^{1/p} M \xrightarrow{p\to\infty} M$.
> 3. **Chặn dưới**: với mọi $\varepsilon \in (0, M)$, do $f$ liên tục tại điểm đạt cực đại $x_0$, tồn tại đoạn con $[c, d] \subseteq [a, b]$ độ dài $\delta > 0$ sao cho $f(x) \ge M - \varepsilon$ trên $[c, d]$.
> 4. Khi đó $\left(\int_a^b f(x)^p\,dx\right)^{1/p} \ge \delta^{1/p}(M - \varepsilon) \xrightarrow{p\to\infty} M - \varepsilon$. Cho $\varepsilon \to 0^+$ suy ra giới hạn bằng $M$.

### Bài 13 (⭐⭐⭐⭐ — Putnam 2006 / IMC): Giới hạn bậc 1 và bậc 2 của $\int_0^1 x^n f(x)\,dx$
**Đề bài**: Cho $f \in C^1[0, 1]$. Chứng minh: (a) $\lim_{n \to \infty} n \int_0^1 x^n f(x)\,dx = f(1)$; (b) $\lim_{n \to \infty} n^2\left(\int_0^1 x^n f(x)\,dx - \frac{f(1)}{n+1}\right) = -f'(1)$.

> [!hint]- Hướng dẫn
> 1. (a) Tích phân từng phần: $\int_0^1 x^n f(x)\,dx = \frac{f(1)}{n+1} - \frac{1}{n+1}\int_0^1 x^{n+1} f'(x)\,dx$. Vì $|f'(x)| \le M$, $\left|\int_0^1 x^{n+1} f'(x)\,dx\right| \le \frac{M}{n+2} \to 0$, suy ra $n\int_0^1 x^n f(x)\,dx \to f(1)$.
> 2. (b) Từ đẳng thức trên: $n^2\left(\int_0^1 x^n f(x)\,dx - \frac{f(1)}{n+1}\right) = -\frac{n^2}{n+1}\int_0^1 x^{n+1} f'(x)\,dx$.
> 3. Áp dụng câu (a) cho hàm liên tục $f'$: $(n+1)\int_0^1 x^{n+1} f'(x)\,dx \to f'(1)$, suy ra giới hạn cần tìm bằng $-f'(1)$.

### Bài 14 (⭐⭐⭐⭐ — IMC 2011 / Kaczor–Nowak): Giới hạn tích phân hàm tuần hoàn (Bổ đề Fejér)
**Đề bài**: Cho $f \in C[0, 1]$ và $g: \mathbb{R} \to \mathbb{R}$ liên tục, tuần hoàn chu kỳ $T > 0$. Chứng minh:
$$\lim_{n \to \infty} \int_0^1 f(x) g(nx)\,dx = \left(\int_0^1 f(x)\,dx\right)\left(\frac{1}{T}\int_0^T g(t)\,dt\right).$$

> [!hint]- Hướng dẫn
> 1. Đặt $\bar{g} = \frac{1}{T}\int_0^T g(t)\,dt$ và $h(t) = g(t) - \bar{g}$. Khi đó $H(t) = \int_0^t h(s)\,ds$ là hàm tuần hoàn chu kỳ $T$, nên bị chặn: $|H(t)| \le M$.
> 2. Cần chứng minh $\int_0^1 f(x) h(nx)\,dx \to 0$. Nếu $f \in C^1[0, 1]$, tích phân từng phần cho:
> $$\left|\int_0^1 f(x) h(nx)\,dx\right| = \left|\left[\frac{f(x)H(nx)}{n}\right]_0^1 - \frac{1}{n}\int_0^1 f'(x) H(nx)\,dx\right| \le \frac{M(|f(1)|+|f(0)|+\|f'\|_\infty)}{n} \to 0.$$
> 3. Với $f \in C[0, 1]$ bất kỳ, xấp xỉ đều $f$ bởi đa thức $P \in C^1[0, 1]$ với $\|f - P\|_\infty < \varepsilon$ theo Weierstrass.

### Bài 15 (⭐⭐⭐⭐ — Putnam 1998): Giới hạn $\lim_{n \to \infty} \int_0^1 f(x^n)\,dx$ và $\lim_{n \to \infty} \int_0^1 \frac{n f(x)}{1 + n^2 x^2}\,dx$
**Đề bài**: Cho $f \in C[0, 1]$. Tính $L = \lim_{n \to \infty} \int_0^1 \frac{n f(x)}{1 + n^2 x^2}\,dx$.

> [!hint]- Hướng dẫn
> 1. Đổi biến $t = nx \implies x = t/n, dx = dt/n$:
> $$I_n = \int_0^n \frac{f(t/n)}{1 + t^2}\,dt = \int_0^\infty \mathbf{1}_{[0, n]}(t) \frac{f(t/n)}{1 + t^2}\,dt.$$
> 2. Vì $f$ liên tục trên $[0, 1]$ nên bị chặn $|f(x)| \le M$. Do đó hàm dưới dấu tích phân bị trội bởi $\frac{M}{1 + t^2} \in L^1(0, \infty)$.
> 3. Khi $n \to \infty$, $\mathbf{1}_{[0, n]}(t) \frac{f(t/n)}{1+t^2} \to \frac{f(0)}{1+t^2}$ từng điểm. Theo DCT, $L = f(0)\int_0^\infty \frac{dt}{1+t^2} = \frac{\pi}{2} f(0)$.


### Bài 16 (⭐⭐⭐ — Vở OLP 2026 (P1-C14)): Đơn điệu của tâm khối lượng tích phân $\varphi(x) = \frac{\int_0^x t f(t)\,dt}{\int_0^x f(t)\,dt}$
**Đề bài**: Cho $f$ dương, liên tục trên $\mathbb{R}$. Đặt $\varphi(x) = \dfrac{\int_0^x t f(t)\,dt}{\int_0^x f(t)\,dt}$ ($x > 0$). Chứng minh $\varphi$ tăng trên $(0, +\infty)$, tìm $\lim_{x\to 0^+} \varphi(x)$ và tính $\lim_{n\to\infty} \sum_{i=1}^{2026}\left(\varphi\left(\frac{2025n+i}{n}\right) - \varphi\left(\frac{2025n+i-1}{n}\right)\right)$.

> [!hint]- Hướng dẫn
> 1. Đạo hàm tử số của $\varphi'(x)$ là $f(x)\int_0^x (x - t)f(t)\,dt > 0$ với mọi $x > 0$, suy ra $\varphi$ đồng biến ngặt.
> 2. Vì $0 < t < x$ trên $(0, x)$ nên $0 < \varphi(x) < x$, theo định lý kẹp $\lim_{x\to 0^+} \varphi(x) = 0$.
> 3. Tổng trong ý (2) rút gọn sai phân thành $\varphi\!\left(2025 + \frac{2026}{n}\right) - \varphi(2025) \xrightarrow{n\to\infty} 0$ do $\varphi$ liên tục tại $2025$.

### Bài 17 (⭐⭐⭐⭐ — Vở OLP 2026 (P4-C13)): Tiệm cận từ tích phân lũy thừa: $\lim f(x)\int_0^x f^2(t)\,dt = a \implies \lim \sqrt[3]{x}\,f(x)$
**Đề bài**: Cho $f: [0, +\infty) \to [0, +\infty)$ liên tục thỏa mãn $\lim_{x\to+\infty} f(x)\int_0^x \bigl(f(t)\bigr)^2\,dt = a \in (0, +\infty)$. Tìm $\lim_{x\to+\infty} \sqrt[3]{x}\,f(x)$.

> [!hint]- Hướng dẫn
> 1. Đặt $F(x) = \int_0^x f^2(t)\,dt$. Ta có $F'(x) = f^2(x)$ và $F'(x)F^2(x) = \left(f(x)\int_0^x f^2\right)^2 \to a^2$ khi $x \to +\infty$.
> 2. Nhận xét $\bigl(F^3(x)\bigr)' = 3F'(x)F^2(x) \to 3a^2$. Áp dụng quy tắc L'Hôpital (dạng $\frac{\infty}{\infty}$):
>    $$\lim_{x\to+\infty} \frac{F^3(x)}{x} = \lim_{x\to+\infty} \bigl(F^3(x)\bigr)' = 3a^2 \implies \lim_{x\to+\infty} \frac{F(x)}{\sqrt[3]{x}} = \sqrt[3]{3a^2}.$$
> 3. Suy ra $\lim_{x\to+\infty} \sqrt[3]{x}\,f(x) = \lim_{x\to+\infty} \frac{f(x)F(x)}{F(x)/\sqrt[3]{x}} = \frac{a}{\sqrt[3]{3a^2}} = \sqrt[3]{\frac{a}{3}}$.

## 3. BẢNG PHÂN TÍCH SAI LẦM

| STT | Lỗi sai thường gặp | Nguyên nhân gốc rễ | Cách khắc phục |
|---|---|---|---|
| 1 | Mặc nhiên cho rằng $\int_0^1 f(x) P(x)^m\,dx = 0 \implies f \equiv 0$ | Áp dụng Weierstrass không kiểm tra tính đơn ánh của $P$ trên $[0,1]$ | Kiểm tra xem $P$ có đối xứng/nhận giá trị trùng trên $[0,1]$ để dựng phản ví dụ $f \not\equiv 0$ |
| 2 | Chọn sai hằng số $\lambda$ trong bài moment $\int_0^1 x^2 f = 1$ | Thử đoán mò thay vì tính trung vị của $g(x)$ | Giải $\text{mes}\{g > \lambda\} = \text{mes}\{g < \lambda\}$ (với $g$ đơn điệu trên $[0,1]$ thì $\lambda = g(\frac{1}{2})$) |
| 3 | Tách đoạn ở Bài 3 quên xử lý trường hợp $M = 0$ | Chia hoặc đặt $\varepsilon \in (0, M)$ khi $M = 0$ | Luôn xét riêng trường hợp $M = 0$ trong 1 dòng đầu tiên |

---

## 4. TIẾN ĐỘ LUYỆN TẬP (PROGRESS TRACKING)

- [ ] Tự viết lại hoàn chỉnh chứng minh chuẩn $L^p \to L^\infty$ (Bài 3) không nhìn tài liệu
- [ ] Làm thuần thục bài moment OLP 2017/2023 và hiểu rõ phản ví dụ ở OLP 2023 A.4 (Bài 7)
- [ ] Làm bài OLP 2019 A.5 (Bài 8) và bài giới hạn tích phân bậc 2 (Bài 9)
