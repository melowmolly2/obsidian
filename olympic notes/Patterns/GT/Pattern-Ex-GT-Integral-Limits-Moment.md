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
---

# 🎯 GIỚI HẠN TÍCH PHÂN, ĐỐI XỨNG & MOMENT - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Với mỗi bài, xác định ngay thuộc nhánh nào: (1) Tách đoạn tập trung, (2) Đổi biến đối xứng, (3) Trừ hằng số/đa thức tối ưu theo moment, hay (4) MVT tích phân.
> **Mục tiêu**: Giải gọn và chặt chẽ (đặc biệt phần kiểm tra dấu bằng ngặt và điều kiện liên tục) trong 15–20 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | GT 2026 Tuần 5 (Bài 1b) | Tính tích phân đối xứng $\int_0^{\pi/2} \frac{dx}{1 + (\tan x)^{\sqrt{2}}}$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf#page=1]] | 1 | ⭐⭐ | | | Đổi biến $t = \frac{\pi}{2} - x$ |
| 2 | GT 2026 Tuần 5 (Bài 3) | Đa thức Legendre $P_n(x)=\frac{1}{2^n n!}[(x^2-1)^n]^{(n)}$ trực giao với $\deg f < n$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf#page=1]] | 1 | ⭐⭐ | | | Tích phân từng phần $n$ lần |
| 3 | GT 2026 Tuần 6 (Bài 2) | Chứng minh $\lim_{p \to \infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} = \max_{x \in [0,1]} |f(x)|$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1]] | 1 | ⭐⭐⭐ | | | Tách đoạn $[c, d]$ quanh điểm cực đại |
| 4 | GT 2026 Tuần 4 (Bài 3) | $f \in C^2[0,1] \implies \exists c \in (0,1): \int_0^1 f = f(0) + \frac{1}{2}f'(0) + \frac{1}{6}f''(c)$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=1]] | 1 | ⭐⭐ | | | Taylor dư tích phân + MVT tích phân |
| 5 | GT 2026 Tuần 6 (Bài 6) | $f \in C[a,b]$, $k_i > 0 \implies \exists x_0 \in [a,b]: \sum_{i=1}^n k_i \int_{x_0}^{x_i} f(x)\,dx = 0$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1]] | 1 | ⭐⭐ | | | Dùng IVT cho $g(t) = \sum k_i \int_t^{x_i} f$ |
| 6 | OLP 2023 GT B.4 | $\int_0^1 f(x) g(x)\,dx = 0 \ \forall g \in C[0,1], g(0)=g(1)=0 \implies f \equiv 0$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=15]] | 15 | ⭐⭐ | | | Chọn $g(x) = x(1-x) f(x)$ |
| 7 | OLP 2023 GT A.4 | $\int_0^1 f(x) P(x)^m\,dx = 0 \ \forall m \ge 0$ ($P$ bậc 2) $\implies f \equiv 0$? | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=14]] | 14 | ⭐⭐⭐⭐ | | | Phân biệt $P$ đơn điệu vs không đơn điệu! |
| 8 | OLP 2019 GT A.4 | $f \ge 0$ liên tục không tăng, $\lim_{x \to \infty}(f(x)+\int_0^x f) < \infty \implies \lim x f(x)=0$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=15]] | 15 | ⭐⭐⭐ | | | Đánh giá đuôi $\int_{x/2}^x f(t)\,dt \ge \frac{x}{2} f(x)$ |
| 9 | Tuyển tập OLP | Tính $\lim_{n \to \infty} n \int_0^1 x^n f(x)\,dx$ và $\lim_{n \to \infty} n\left(n \int_0^1 x^n f(x)\,dx - f(1)\right)$ | ![[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=1]] | 1 | ⭐⭐⭐ | | | Tách đoạn / Tích phân từng phần |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: $I = \int_0^{\pi/2} \frac{dx}{1 + (\tan x)^{\sqrt{2}}}$ (GT 2026 Tuần 5)
**Hướng dẫn**:
1. Đổi biến $x = \frac{\pi}{2} - t \implies dx = -dt$ và $\tan\left(\frac{\pi}{2} - t\right) = \cot t = \frac{1}{\tan t}$.
2. Ta có:
   $$ I = \int_0^{\pi/2} \frac{dt}{1 + (\tan t)^{-\sqrt{2}}} = \int_0^{\pi/2} \frac{(\tan t)^{\sqrt{2}}}{(\tan t)^{\sqrt{2}} + 1}\,dt. $$
3. Cộng hai biểu thức của $I$:
   $$ 2I = \int_0^{\pi/2} \frac{1 + (\tan x)^{\sqrt{2}}}{1 + (\tan x)^{\sqrt{2}}}\,dx = \int_0^{\pi/2} 1\,dx = \frac{\pi}{2} \implies I = \frac{\pi}{4}. $$

---

### Bài 2: Tính trực giao của đa thức Legendre (GT 2026 Tuần 5)
**Đề bài**: Cho $P_n(x) = \frac{1}{2^n n!} \frac{d^n}{dx^n}\left[(x^2 - 1)^n\right]$. Chứng minh $\int_{-1}^1 f(x) P_n(x)\,dx = 0$ với mọi đa thức $f$ bậc $m < n$.

**Hướng dẫn**:
1. Đặt $g(x) = (x^2 - 1)^n$. Vì $x = \pm 1$ là nghiệm bội $n$ của $g(x)$, nên $g^{(k)}(1) = g^{(k)}(-1) = 0$ với mọi $k = 0, 1, \dots, n - 1$.
2. Tích phân từng phần liên tiếp $n$ lần (mọi số hạng biên $[f^{(k)}(x) g^{(n-1-k)}(x)]_{-1}^1$ đều triệt tiêu bằng $0$!):
   $$ \int_{-1}^1 f(x) g^{(n)}(x)\,dx = (-1)^n \int_{-1}^1 f^{(n)}(x) g(x)\,dx. $$
3. Vì $\deg f = m < n$ nên $f^{(n)}(x) \equiv 0$, suy ra tích phân bằng $0$.

---

### Bài 3: $\lim_{p \to \infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} = \max_{x \in [0, 1]} |f(x)|$ (GT 2026 Tuần 6)
**Hướng dẫn**:
1. Đặt $M = \max_{x \in [0, 1]} |f(x)|$. Nếu $M = 0$ thì $f \equiv 0$, kết luận hiển nhiên.
2. Giả sử $M > 0$. Chặn trên: với mọi $p > 0$,
   $$ \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \le \left(\int_0^1 M^p\,dx\right)^{1/p} = M. $$
3. Chặn dưới: tồn tại $x_0 \in [0, 1]$ sao cho $|f(x_0)| = M$. Với mọi $\varepsilon \in (0, M)$, do $f$ liên tục tại $x_0$, tồn tại đoạn con $[c, d] \subseteq [0, 1]$ độ dài $\delta = d - c > 0$ sao cho $|f(x)| \ge M - \varepsilon$ với mọi $x \in [c, d]$.
4. Khi đó:
   $$ \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \ge \left(\int_c^d (M - \varepsilon)^p\,dx\right)^{1/p} = \delta^{1/p} (M - \varepsilon). $$
5. Vì $\lim_{p \to \infty} \delta^{1/p} = 1$, ta có:
   $$ M - \varepsilon \le \liminf_{p \to \infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \le \limsup_{p \to \infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \le M. $$
6. Cho $\varepsilon \to 0^+$ thu ngay $\lim_{p \to \infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} = M$.

---

### Bài 4: $\int_0^1 f(x)\,dx = f(0) + \frac{1}{2} f'(0) + \frac{1}{6} f''(c)$ (GT 2026 Tuần 4)
**Hướng dẫn**:
1. Tích phân từng phần 2 lần (hoặc viết khai triển Taylor với phần dư tích phân):
   $$ \int_0^1 f(x)\,dx = \int_0^1 f(x)\,d(x - 1) = f(0) - \int_0^1 (x - 1) f'(x)\,dx = f(0) + \frac{1}{2} f'(0) + \frac{1}{2}\int_0^1 (1 - x)^2 f''(x)\,dx. $$
2. Vì $f'' \in C[0, 1]$ và $(1 - x)^2 \ge 0$ không đổi dấu trên $[0, 1]$, theo **MVT tích phân thứ nhất**, tồn tại $c \in [0, 1]$ (thực tế $c \in (0, 1)$ nhờ tính liên tục/IVT) sao cho:
   $$ \frac{1}{2} \int_0^1 (1 - x)^2 f''(x)\,dx = \frac{1}{2} f''(c) \int_0^1 (1 - x)^2\,dx = \frac{1}{2} f''(c) \cdot \frac{1}{3} = \frac{1}{6} f''(c). $$

---

### Bài 5: $\sum_{i=1}^n k_i \int_{x_0}^{x_i} f(x)\,dx = 0$ (GT 2026 Tuần 6)
**Hướng dẫn**:
1. Đặt $F(t) = \int_a^t f(x)\,dx$ và $g(t) = \sum_{i=1}^n k_i \int_t^{x_i} f(x)\,dx = \sum_{i=1}^n k_i F(x_i) - \left(\sum_{i=1}^n k_i\right) F(t)$.
2. Phương trình $g(x_0) = 0 \iff F(x_0) = \frac{\sum_{i=1}^n k_i F(x_i)}{\sum_{i=1}^n k_i}$.
3. Vì $k_i > 0$, vế phải là trung bình trọng số của các giá trị $F(x_1), \dots, F(x_n)$, nên nằm giữa $\min_i F(x_i)$ và $\max_i F(x_i)$.
4. Vì $F$ liên tục trên $[a, b]$, theo **Định lý giá trị trung gian (IVT)**, tồn tại $x_0 \in [\min x_i, \max x_i] \subseteq [a, b]$ thỏa yêu cầu!

---

### Bài 6 & 7: Triệt tiêu hàm liên tục từ moment (OLP 2023 GT A.4 & B.4)
- **Bài B.4**: Chọn $g(x) = x(1 - x) f(x) \in C[0, 1]$, thỏa $g(0) = g(1) = 0$. Khi đó $\int_0^1 x(1 - x) f^2(x)\,dx = 0$. Vì $x(1 - x) f^2(x) \ge 0$ liên tục trên $[0, 1]$, suy ra $x(1 - x) f^2(x) \equiv 0 \implies f(x) = 0 \ \forall x \in (0, 1)$, và do liên tục $f \equiv 0$ trên $[0, 1]$.
- **Bài A.4 (cực hay!)**: Cho $P$ là đa thức bậc 2 và $\int_0^1 f(x) P(x)^m\,dx = 0$ với mọi $m \ge 0$.
  - **Cảnh giác bẫy**: Câu khẳng định "$f \equiv 0$" là **SAI** nếu đỉnh parabol của $P$ nằm trong $(0, 1)$ (ví dụ $P(x) = (x - \frac{1}{2})^2$ đối xứng qua $\frac{1}{2}$: chọn $f(x) = x - \frac{1}{2} \not\equiv 0$ thì mọi tích phân đều bằng $0$!).
  - Nếu đỉnh parabol nằm ngoài $(0, 1)$ thì $P$ đơn điệu ngặt trên $[0, 1]$ (đổi biến $u = P(x)$ là song ánh $\implies$ dùng Định lý Weierstrass cho $u^m \implies f \equiv 0$). Xem đáp án chi tiết tại ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=14]].

---

### Bài 8: $\lim_{x \to +\infty}\left(f(x) + \int_0^x f(t)\,dt\right) < +\infty \implies \lim_{x \to +\infty} x f(x) = 0$ (OLP 2019 GT A.4)
**Hướng dẫn**:
1. Vì $f \ge 0$ liên tục và không tăng, hàm $F(x) = \int_0^x f(t)\,dt$ không giảm và bị chặn trên (vì $F(x) \le f(x) + F(x) \le M$), nên tồn tại hữu hạn $L = \lim_{x \to +\infty} \int_0^x f(t)\,dt$.
2. Với mọi $x > 0$, áp dụng tính không tăng của $f$ trên $\left[\frac{x}{2}, x\right]$:
   $$ 0 \le \frac{x}{2} f(x) \le \int_{x/2}^x f(t)\,dt = F(x) - F\left(\frac{x}{2}\right) \xrightarrow{x \to +\infty} L - L = 0. $$
3. Theo nguyên lý kẹp, $\lim_{x \to +\infty} x f(x) = 0$.

---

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
- [ ] Làm bài OLP 2019 A.4 (Bài 8) và phần ý 2 phản ví dụ trong Kỷ yếu 2019 trang 15
