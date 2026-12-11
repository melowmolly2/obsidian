---
title: "[Pattern-Ex] Giới Hạn Tích Phân, Đối Xứng & Ràng Buộc Moment - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern-Ex] Giới hạn tích phân và Moment"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Integral-Limits-Moment]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
---

# 🎯 GIỚI HẠN TÍCH PHÂN, ĐỐI XỨNG & RÀNG BUỘC MOMENT - BÀI TẬP & GỢI Ý GIẢI

> **Cách dùng**: Tự phác thảo phương án tách đoạn hoặc chọn đa thức thử $h(x)$ trước khi xem lời giải.
> **Mục tiêu**: Giải gọn các bài giới hạn tích phân và ràng buộc moment trong 15–20 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Nội dung bài toán | Link PDF | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|
| 1 | Kỷ yếu 2017 & 2023 | $f \in C[0, 1]$, $\int_0^1 f = 0, \int_0^1 x^2 f = 1 \Rightarrow \exists (a,b): \|f(x)\| > 4$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf]] | ⭐⭐⭐ | | | Chọn $h(x) = x^2 - 1/4$ |
| 2 | GT 2026 Tuần 6 | $\lim_{p \to \infty} \left(\int_0^1 \|f(x)\|^p\,dx\right)^{1/p} = \max_{[0,1]} \|f\|$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf]] | ⭐⭐ | | | Chặn trên + đoạn con quanh điểm max |
| 3 | GT 2026 Tuần 4 | $\left\|\int_0^1 x^3 f(x)\,dx\right\|$ / Taylor dư tích phân $\int_0^1 f = f(0) + \frac{1}{2}f'(0) + \frac{1}{6}f''(c)$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf]] | ⭐⭐ | | | Tích phân từng phần + MVT1 |
| 4 | GT 2026 Tuần 5 | $P_n(x) = \frac{1}{2^n n!} \frac{d^n}{dx^n}[(x^2-1)^n]$ trực giao với mọi đa thức bậc $< n$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf]] | ⭐⭐ | | | Tích phân từng phần $n$ lần |
| 5 | `Tai Lieu Giai Tich` | $\lim_{n \to \infty} n \left((n+1)\int_0^1 x^n f(x)\,dx - f(1)\right) = -f'(1)$ | ![[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf]] | ⭐⭐⭐ | | | Tích phân từng phần đưa về $\int x^{n+1} f'$ |
| 6 | Kỷ yếu 2016 | Tính $\int_0^\pi \frac{x \sin x}{1 + \cos^2 x}\,dx$ bằng phép thế đối xứng | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2016_Ky_yeu.pdf]] | ⭐⭐ | | | Đổi biến $x = \pi - t$ |
| 7 | `BDT tich phan 1` | $f \in C[0, 1]$ thỏa $\int_0^1 f = \int_0^1 xf = \dots = \int_0^1 x^{n-1} f = 0$ $\Rightarrow f$ có $\ge n$ nghiệm | ![[olympic notes/tong hop bai giang/pdf_sources/BDT tich phan 1.pdf]] | ⭐⭐⭐ | | | Phản chứng + đa thức đổi dấu |
| 8 | Tuyển tập OLP | $\lim_{n \to \infty} \int_0^1 f(x) |\sin(nx)|\,dx = \frac{2}{\pi} \int_0^1 f(x)\,dx$ | ![[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf]] | ⭐⭐⭐ | | | Chia đoạn theo nửa chu kỳ $\pi/n$ |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Ràng Buộc Moment $\int_0^1 f = 0, \int_0^1 x^2 f = 1$ (OLP 2017 & OLP 2023 A.3)
**Đề bài**: Cho hàm $f$ liên tục trên $[0, 1]$ thỏa $\int_0^1 f(x)\,dx = 0$ và $\int_0^1 x^2 f(x)\,dx = 1$. Chứng minh tồn tại khoảng $(a, b) \subset (0, 1)$ sao cho $|f(x)| > 4$ với mọi $x \in (a, b)$.

**Phân tích & Hướng dẫn**:
1. Với mọi hằng số $c \in \mathbb{R}$, nhờ giả thiết $\int_0^1 f(x)\,dx = 0$, ta có:
   $$ 1 = \int_0^1 (x^2 - c) f(x)\,dx $$
2. Chọn $c = \frac{1}{4}$ (điểm đổi dấu $x = \frac{1}{2}$ làm cực tiểu $\int_0^1 |x^2 - c|\,dx$):
   $$ \int_0^1 \left|x^2 - \frac{1}{4}\right|\,dx = \int_0^{1/2} \left(\frac{1}{4} - x^2\right)\,dx + \int_{1/2}^1 \left(x^2 - \frac{1}{4}\right)\,dx = \frac{1}{12} + \frac{2}{12} = \frac{1}{4} $$
3. Giả sử phản chứng $|f(x)| \le 4$ với mọi $x \in [0, 1]$. Khi đó:
   $$ 1 = \int_0^1 \left(x^2 - \frac{1}{4}\right) f(x)\,dx \le \int_0^1 \left|x^2 - \frac{1}{4}\right| |f(x)|\,dx \le 4 \int_0^1 \left|x^2 - \frac{1}{4}\right|\,dx = 4 \cdot \frac{1}{4} = 1 $$
4. Dấu bằng bắt buộc xảy ra tại mọi dấu $\le$. Vì các hàm đều liên tục, ta phải có:
   $$ \left(x^2 - \frac{1}{4}\right) f(x) = 4 \left|x^2 - \frac{1}{4}\right| \quad \forall x \in [0, 1] $$
   - Với $x \in [0, \frac{1}{2})$: $f(x) = -4 \implies \lim_{x \to (1/2)^-} f(x) = -4$.
   - Với $x \in (\frac{1}{2}, 1]$: $f(x) = 4 \implies \lim_{x \to (1/2)^+} f(x) = 4$.
   Mâu thuẫn với tính liên tục của $f$ tại $x = \frac{1}{2}$!
5. Do đó tồn tại $x_0 \in [0, 1]$ sao cho $|f(x_0)| > 4$. Nhờ tính liên tục của $|f|$, tồn tại khoảng mở $(a, b) \subset (0, 1)$ (chứa $x_0$ hoặc sát $x_0$ nếu $x_0 \in \{0, 1\}$) sao cho $|f(x)| > 4$ với mọi $x \in (a, b)$.

---

### Bài 2: Giới Hạn Chuẩn $L^p$ (GT 2026 Tuần 6)
**Đề bài**: Cho $f \in C[0, 1]$. Chứng minh $\lim_{p \to +\infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} = \max_{x \in [0, 1]} |f(x)|$.

**Phân tích & Hướng dẫn**:
1. Đặt $M = \max_{x \in [0, 1]} |f(x)|$. Nếu $M = 0$ thì $f \equiv 0$, hiển nhiên đúng.
2. Xét $M > 0$. **Chặn trên**:
   $$ \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \le \left(\int_0^1 M^p\,dx\right)^{1/p} = M $$
3. **Chặn dưới**: Tồn tại $x_0 \in [0, 1]$ sao cho $|f(x_0)| = M$. Với mọi $\varepsilon \in (0, M)$, do $|f|$ liên tục tại $x_0$, tồn tại đoạn con $[u, v] \subseteq [0, 1]$ có độ dài $\delta = v - u > 0$ sao cho $|f(x)| \ge M - \varepsilon$ với mọi $x \in [u, v]$.
4. Khi đó:
   $$ \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \ge \left(\int_u^v (M - \varepsilon)^p\,dx\right)^{1/p} = \delta^{1/p} (M - \varepsilon) $$
5. Cho $p \to +\infty$, ta có $\delta^{1/p} \to 1$, nên $\liminf_{p \to \infty} \|f\|_p \ge M - \varepsilon$. Vì $\varepsilon > 0$ tùy ý, kết hợp chặn trên suy ra $\lim_{p \to \infty} \|f\|_p = M$.

---

### Bài 3: Công Thức Taylor Với Dư Tích Phân (GT 2026 Tuần 4)
**Đề bài**: Cho $f \in C^2[0, 1]$. Chứng minh tồn tại $c \in (0, 1)$ sao cho:
$$ \int_0^1 f(x)\,dx = f(0) + \frac{1}{2} f'(0) + \frac{1}{6} f''(c) $$

**Phân tích & Hướng dẫn**:
1. Tích phân từng phần hai lần với chọn nguyên hàm khéo $(x - 1)$ và $\frac{(x-1)^2}{2}$ để triệt tiêu tại biên $x = 1$:
   $$ \int_0^1 f(x)\,dx = \Big[(x - 1) f(x)\Big]_0^1 - \int_0^1 (x - 1) f'(x)\,dx = f(0) - \int_0^1 (x - 1) f'(x)\,dx $$
   $$ -\int_0^1 (x - 1) f'(x)\,dx = -\left[\frac{(x-1)^2}{2} f'(x)\right]_0^1 + \int_0^1 \frac{(x-1)^2}{2} f''(x)\,dx = \frac{1}{2} f'(0) + \frac{1}{2} \int_0^1 (1 - x)^2 f''(x)\,dx $$
2. Vì $(1 - x)^2 \ge 0$ không đổi dấu trên $[0, 1]$ và $f''$ liên tục, áp dụng MVT1 cho tích phân:
   tồn tại $c \in [0, 1]$ (thực tế $c \in (0, 1)$ do $(1-x)^2 > 0$ trên $(0, 1)$) sao cho:
   $$ \frac{1}{2} \int_0^1 (1 - x)^2 f''(x)\,dx = \frac{1}{2} f''(c) \int_0^1 (1 - x)^2\,dx = \frac{1}{2} f''(c) \cdot \frac{1}{3} = \frac{1}{6} f''(c) $$

---

### Bài 4: Tính Trực Giao Của Đa Thức Legendre (GT 2026 Tuần 5)
**Đề bài**: Đặt $P_n(x) = \frac{1}{2^n n!} \frac{d^n}{dx^n}[(x^2 - 1)^n]$. Chứng minh với mọi đa thức $Q(x)$ bậc $m < n$, ta có $\int_{-1}^1 Q(x) P_n(x)\,dx = 0$.

**Phân tích & Hướng dẫn**:
1. Đặt $u(x) = (x^2 - 1)^n$. Dễ thấy $x = \pm 1$ là nghiệm bội $n$ của $u(x)$, nên $u^{(k)}(\pm 1) = 0$ với mọi $k = 0, 1, \dots, n - 1$.
2. Tích phân từng phần $n$ lần liên tiếp (mỗi bước đạo hàm $Q$ và lấy nguyên hàm của $u^{(k)}$):
   - Tất cả số hạng biên $\left[Q^{(j)}(x) u^{(n-1-j)}(x)\right]_{-1}^1 = 0$ vì $n - 1 - j \le n - 1$.
   - Thu được:
     $$ \int_{-1}^1 Q(x) u^{(n)}(x)\,dx = (-1)^n \int_{-1}^1 Q^{(n)}(x) u(x)\,dx $$
3. Vì $\deg Q = m < n \implies Q^{(n)}(x) \equiv 0$, tích phân bằng $0$.

---

### Bài 5: Khai Triển Tiệm Cận Bậc 2 Của $(n+1)\int_0^1 x^n f(x)\,dx$ (`Tai Lieu Giai Tich`)
**Đề bài**: Cho $f \in C^1[0, 1]$. Tính $\lim_{n \to \infty} n \left( (n + 1) \int_0^1 x^n f(x)\,dx - f(1) \right)$.

**Phân tích & Hướng dẫn**:
1. Tích phân từng phần trực tiếp:
   $$ (n + 1) \int_0^1 x^n f(x)\,dx = \Big[x^{n+1} f(x)\Big]_0^1 - \int_0^1 x^{n+1} f'(x)\,dx = f(1) - \int_0^1 x^{n+1} f'(x)\,dx $$
2. Suy ra biểu thức cần tìm giới hạn là:
   $$ - n \int_0^1 x^{n+1} f'(x)\,dx = -\frac{n}{n+2} \cdot (n+2) \int_0^1 x^{n+1} f'(x)\,dx $$
3. Vì $f' \in C[0, 1]$, áp dụng kết quả bậc 1 cho $f'$:
   $(n + 2) \int_0^1 x^{n+1} f'(x)\,dx \to f'(1)$.
4. Vậy giới hạn bằng $-f'(1)$.

---

### Bài 6: Tích Phân Đối Xứng Kinh Điển (Kỷ yếu 2016)
**Đề bài**: Tính $I = \int_0^\pi \frac{x \sin x}{1 + \cos^2 x}\,dx$.

**Phân tích & Hướng dẫn**:
1. Đổi biến $x = \pi - t$ ($dx = -dt$):
   $$ I = \int_0^\pi \frac{(\pi - t) \sin t}{1 + \cos^2 t}\,dt = \pi \int_0^\pi \frac{\sin t}{1 + \cos^2 t}\,dt - I $$
2. Suy ra $2 I = \pi \int_0^\pi \frac{\sin t}{1 + \cos^2 t}\,dt$. Đặt $u = \cos t$ ($du = -\sin t\,dt$):
   $$ 2 I = \pi \int_{-1}^1 \frac{du}{1 + u^2} = \pi \Big[\arctan u\Big]_{-1}^1 = \pi \cdot \frac{\pi}{2} = \frac{\pi^2}{2} \implies I = \frac{\pi^2}{4} $$

---

### Bài 7: Số Nghiệm Đổi Dấu Từ Trực Giao Moment (`BDT tich phan 1`)
**Đề bài**: Cho $f \in C[a, b]$, $f \not\equiv 0$ thỏa $\int_a^b x^k f(x)\,dx = 0$ với mọi $k = 0, 1, \dots, n - 1$. Chứng minh $f$ có ít nhất $n$ nghiệm phân biệt trong $(a, b)$ (nơi $f$ đổi dấu).

**Phân tích & Hướng dẫn**:
1. Giả sử phản chứng $f$ chỉ đổi dấu tại $r < n$ điểm $t_1 < t_2 < \dots < t_r$ thuộc $(a, b)$.
2. Xét đa thức $P(x) = \prod_{j=1}^r (x - t_j)$ (nếu $r = 0$ lấy $P(x) \equiv 1$). Vì $\deg P = r \le n - 1$, $P$ là tổ hợp tuyến tính của $1, x, \dots, x^{n-1}$.
3. Do đó $\int_a^b P(x) f(x)\,dx = 0$.
4. Mặt khác, $P(x)$ và $f(x)$ đổi dấu tại đúng cùng các điểm $t_1, \dots, t_r$, nên $P(x) f(x)$ **không đổi dấu** trên $[a, b]$ (hoặc luôn $\ge 0$, hoặc luôn $\le 0$).
5. Vì $P f$ liên tục và tích phân bằng $0$, suy ra $P(x) f(x) \equiv 0 \implies f(x) \equiv 0$ (do $P$ chỉ có hữu hạn nghiệm), mâu thuẫn!

---

### Bài 8: Tích Phân Chứa Hàm Tuần Hoàn Tần Số Cao (Tuyển tập OLP)
**Đề bài**: Cho $f \in C[0, 1]$. Chứng minh $\lim_{n \to \infty} \int_0^1 f(x) |\sin(nx)|\,dx = \frac{2}{\pi} \int_0^1 f(x)\,dx$.

**Phân tích & Hướng dẫn**:
1. Chú ý hàm $g(t) = |\sin t|$ tuần hoàn chu kỳ $T = \pi$ và có giá trị trung bình $\bar{g} = \frac{1}{\pi} \int_0^\pi |\sin t|\,dt = \frac{2}{\pi}$.
2. Đặt $m = \lfloor n / \pi \rfloor$, chia $[0, 1]$ thành các đoạn $I_k = \left[\frac{(k-1)\pi}{n}, \frac{k\pi}{n}\right]$ ($k = 1, \dots, m$) và phần dư $[m\pi/n, 1]$ có độ dài $< \frac{\pi}{n} \to 0$.
3. Trên mỗi đoạn $I_k$, áp dụng MVT1 (vì $|\sin(nx)| \ge 0$): tồn tại $\xi_k \in I_k$ sao cho:
   $$ \int_{I_k} f(x) |\sin(nx)|\,dx = f(\xi_k) \int_{I_k} |\sin(nx)|\,dx = f(\xi_k) \cdot \frac{2}{n} = \frac{2}{\pi} \cdot f(\xi_k) \cdot \frac{\pi}{n} $$
4. Cộng theo $k = 1, \dots, m$ thu đúng $\frac{2}{\pi}$ nhân tổng Riemann của $f$ trên $[0, m\pi/n]$, hội tụ về $\frac{2}{\pi} \int_0^1 f(x)\,dx$ khi $n \to \infty$.

---

## 3. PHÂN TÍCH SAI LẦM THƯỜNG GẶP (MISTAKE PATTERNS)

| Dạng bài | Lỗi sai phổ biến | Nguyên nhân gốc | Cách khắc phục | Đã ôn lại? |
|---|---|---|---|---|
| Bài moment (OLP 2017, 2023) | Chọn $c = 0$ hoặc $c = \frac{1}{2}$ thay vì $c = \frac{1}{4}$ | Quên cực tiểu hóa $\int_0^1 \|x^2 - c\|\,dx$ | Luôn chọn $c$ sao cho điểm đổi dấu là trung điểm $\frac{1}{2}$ ($c = (1/2)^k$) | ☐ |
| Khai triển bậc 2 $\int x^n f$ | Dùng tích phân từng phần ngược chiều làm tăng bậc | Đặt $u = x^n$ thay vì $dv = x^n dx$ | Luôn lấy nguyên hàm của $x^n$ (thành $\frac{x^{n+1}}{n+1}$) và đạo hàm $f$ | ☐ |
| Tổng tuần hoàn $\int f(x) g(nx)$ | Quên xử lý phần dư $[m T / n, 1]$ | Chia $n$ không chẵn chu kỳ | Chặn phần dư bởi $\frac{T}{n} \max \|f\| \max \|g\| \to 0$ | ☐ |

---

## 4. CHEATSHEET ÔN NHANH (1 TRANG)

> [!tip] **Must-know cho Tích phân & Moment**
> - $(n+1)\int_0^1 x^n f(x)\,dx = f(1) - \int_0^1 x^{n+1} f'(x)\,dx \implies$ bậc 1 ra $f(1)$, bậc 2 ra $-f'(1)$.
> - $\lim_{p \to \infty} \|f\|_p = \max |f|$.
> - Nếu $g$ tuần hoàn chu kỳ $T$: $\lim_{n \to \infty} \int_a^b f(x) g(nx)\,dx = \left(\frac{1}{T}\int_0^T g\right) \int_a^b f(x)\,dx$.
> - Moment $L^\infty$: tối ưu $\int_0^1 |x^k - c|\,dx$ đạt tại $c = (1/2)^k$.
> - Trực giao $1, x, \dots, x^{n-1} \implies$ ít nhất $n$ nghiệm đổi dấu.

---

## 5. PROGRESS TRACKING

- [ ] Làm xong tất cả bài ⭐⭐ (Bài 2, 3, 4, 6)
- [ ] Làm xong tất cả bài ⭐⭐⭐ (Bài 1, 5, 7, 8)
- [ ] Review sai lầm lần 1 (ngày ...)
- [ ] Tự giải trọn vẹn Bài 1 (OLP 2023 A.3) và Bài 5 không cần gợi ý

---

## 6. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Integral-Limits-Moment]]
- **MOC liên quan**: [[01-MOC-Giai-Tich]]
- **Kỷ yếu**: [[ky-yeu-olp]]
