---
title: "[Pattern-Ex] Giới Hạn Tích Phân, Đối Xứng & Moment - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern-Ex] Giới hạn tích phân & Moment"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Integral-Limits-Moment]]"
  - "[[Pattern-Ex-GT-Integral-Inequalities]]"
---

# 🎯 GIỚI HẠN TÍCH PHÂN, ĐỐI XỨNG & RÀNG BUỘC MOMENT - BÀI TẬP & GỢI Ý GIẢI

> **Cách dùng**: Thành thạo kỹ thuật $\varepsilon - \delta$ tách đoạn tích phân và kỹ thuật chọn hằng số trung vị $c^*$.
> **Mục tiêu**: Giải trọn vẹn các bài tích phân phân loại cao của Kỷ yếu OLP trong 15–20 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung toán học | Link PDF | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|
| 1 | OLP 2023 & 2017 (A.3) | $f \in C[0,1]$, $\int_0^1 f = 0$, $\int_0^1 x^2 f = 1 \Rightarrow \exists (a,b): \|f(x)\| > 4$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf]] | ⭐⭐⭐ | | | Chọn $c = \frac{1}{4}$ và loại dấu bằng |
| 2 | GT 2026 Tuần 6 (B2) | $\lim_{p \to +\infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} = \max_{[0,1]} |f(x)|$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf]] | ⭐⭐⭐ | | | Xét riêng $M=0$ và biên $x_0 \in \{0,1\}$ |
| 3 | GT 2026 Tuần 4 (B3) | $\int_0^1 f(x)\,dx = f(0) + \frac{1}{2}f'(0) + \frac{1}{6}f''(c)$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf]] | ⭐⭐ | | | Taylor bậc 2 + GTTB tích phân |
| 4 | GT 2026 Tuần 5 (B3) | Đa thức Legendre $P_n(x) = \frac{1}{2^n n!} [(x^2-1)^n]^{(n)}$ trực giao với $\deg f < n$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf]] | ⭐⭐⭐ | | | Tích phân từng phần $n$ lần |
| 5 | `Tai Lieu Giai Tich.pdf` | $\lim_{n\to\infty} n\int_0^1 x^n f(x)\,dx = f(1)$ và bậc hai $-f'(1)$ | ![[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf]] | ⭐⭐⭐ | | | Tách $[0, 1-\delta]$ và từng phần |
| 6 | Tuyển chọn OLP | $\lim_{n\to\infty} \int_0^1 f(x) |\sin(nx)|\,dx = \frac{2}{\pi} \int_0^1 f(x)\,dx$ | ![[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf]] | ⭐⭐⭐ | | | Định lý Fejér chia đoạn $\frac{\pi}{n}$ |
| 7 | OLP 2012 | $f \in C^2[0,2], f(0)-(a+1)f(1)+a f(2)=0, f'(2)=0 \Rightarrow \int_0^2 (f'')^2 \ge \dots$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2012_Ky_yeu.pdf]] | ⭐⭐⭐⭐ | | | Biểu diễn qua $\int_0^2 K(t) f''(t)\,dt$ + Cauchy-Schwarz |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Ràng buộc moment bậc 2 (OLP 2017 & 2023 - Giải tích A.3)
**Đề bài**: Cho hàm số $f$ liên tục trên $[0, 1]$ thỏa mãn $\int_0^1 f(x)\,dx = 0$ và $\int_0^1 x^2 f(x)\,dx = 1$. Chứng minh tồn tại khoảng $(a, b) \subset (0, 1)$ sao cho $|f(x)| > 4$ với mọi $x \in (a, b)$.

**Phân tích & Lời giải**:
1. Với hằng số $c = \left(\frac{1}{2}\right)^2 = \frac{1}{4}$ (trung vị của $x^2$ trên $[0,1]$), sử dụng $\int_0^1 f(x)\,dx = 0$:
   $$ 1 = \int_0^1 \left(x^2 - \frac{1}{4}\right) f(x)\,dx $$
2. Tính chuẩn $L^1$ của nhân $x^2 - \frac{1}{4}$:
   $$ \int_0^1 \left|x^2 - \frac{1}{4}\right| dx = \int_0^{1/2} \left(\frac{1}{4} - x^2\right) dx + \int_{1/2}^1 \left(x^2 - \frac{1}{4}\right) dx = \frac{1}{12} + \frac{1}{6} = \frac{1}{4} $$
   *(Kiểm tra chi tiết: $\left[\frac{x}{4} - \frac{x^3}{3}\right]_0^{1/2} = \frac{1}{8} - \frac{1}{24} = \frac{1}{12}$; $\left[\frac{x^3}{3} - \frac{x}{4}\right]_{1/2}^1 = \left(\frac{1}{3} - \frac{1}{4}\right) - \left(\frac{1}{24} - \frac{1}{8}\right) = \frac{1}{12} + \frac{1}{12} = \frac{1}{6}$; tổng $= \frac{1}{4}$.)*
3. Giả sử phản chứng $|f(x)| \le 4$ với mọi $x \in [0, 1]$. Khi đó:
   $$ 1 = \int_0^1 \left(x^2 - \frac{1}{4}\right) f(x)\,dx \le \int_0^1 4 \left|x^2 - \frac{1}{4}\right| dx = 4 \cdot \frac{1}{4} = 1 $$
   Suy ra phải có đẳng thức:
   $$ \int_0^1 \left(4 \left|x^2 - \frac{1}{4}\right| - \left(x^2 - \frac{1}{4}\right) f(x)\right) dx = 0 $$
4. Vì hàm dưới dấu tích phân không âm và liên tục trên $[0,1]$, nó phải đồng nhất bằng $0$:
   - Với $x \in [0, 1/2)$: $x^2 - \frac{1}{4} < 0 \implies f(x) = -4$.
   - Với $x \in (1/2, 1]$: $x^2 - \frac{1}{4} > 0 \implies f(x) = 4$.
   Điều này mâu thuẫn với tính liên tục của $f$ tại $x = \frac{1}{2}$.
5. Do đó tồn tại $x_0 \in [0, 1]$ sao cho $|f(x_0)| > 4$. Vì $|f|$ liên tục trên $[0, 1]$, tồn tại khoảng mở $(a, b) \subset (0, 1)$ (gần $x_0$) sao cho $|f(x)| > 4$ với mọi $x \in (a, b)$.

---

### Bài 2: Giới hạn chuẩn $L^p$ (GT 2026 Tuần 6 - Bài 2)
**Đề bài**: Cho $f \in C[0, 1]$. Chứng minh:
$$ \lim_{p \to +\infty} \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} = \max_{x \in [0, 1]} |f(x)| $$

**Phân tích & Lời giải**:
1. Đặt $M = \max_{x \in [0, 1]} |f(x)|$. Nếu $M = 0$ thì $f \equiv 0$, hai vế đều bằng $0$.
2. Xét $M > 0$. **Chặn trên**: Với mọi $p > 0$:
   $$ \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \le \left(\int_0^1 M^p\,dx\right)^{1/p} = M $$
3. **Chặn dưới**: Lấy $x_0 \in [0, 1]$ sao cho $|f(x_0)| = M$. Với mọi $\varepsilon \in (0, M)$, do $|f|$ liên tục tại $x_0$, tồn tại đoạn con $[u, v] \subseteq [0, 1]$ độ dài $L = v - u > 0$ (chứa $x_0$) sao cho $|f(x)| \ge M - \varepsilon$ với mọi $x \in [u, v]$.
4. Khi đó:
   $$ \left(\int_0^1 |f(x)|^p\,dx\right)^{1/p} \ge \left(\int_u^v (M - \varepsilon)^p\,dx\right)^{1/p} = (M - \varepsilon) L^{1/p} $$
5. Cho $p \to +\infty$, ta có $L^{1/p} \to 1$, nên:
   $$ M - \varepsilon \le \liminf_{p \to +\infty} \|f\|_p \le \limsup_{p \to +\infty} \|f\|_p \le M $$
   Vì $\varepsilon > 0$ tùy ý, suy ra $\lim_{p \to +\infty} \|f\|_p = M$.

---

### Bài 3: Taylor tích phân với GTTB (GT 2026 Tuần 4 - Bài 3)
**Đề bài**: Cho $f \in C^2[0, 1]$. Chứng minh tồn tại $c \in (0, 1)$ sao cho:
$$ \int_0^1 f(x)\,dx = f(0) + \frac{1}{2} f'(0) + \frac{1}{6} f''(c) $$

**Phân tích & Lời giải**:
1. Dùng tích phân từng phần hai lần (hoặc công thức Taylor có phần dư tích phân):
   $$ \int_0^1 f(x)\,dx = f(0) + \frac{1}{2} f'(0) + \frac{1}{2} \int_0^1 (1 - t)^2 f''(t)\,dt $$
   *(Kiểm tra bằng cách khai triển $f(x) = f(0) + x f'(0) + \int_0^x (x-t) f''(t)\,dt$ rồi đổi thứ tự tích phân: $\int_0^1 \int_0^x (x-t) f''(t)\,dt\,dx = \int_0^1 f''(t) \left(\int_t^1 (x-t)\,dx\right) dt = \frac{1}{2}\int_0^1 (1-t)^2 f''(t)\,dt$.)*
2. Vì $g(t) = (1-t)^2 \ge 0$ không đổi dấu trên $[0, 1]$ và $f''$ liên tục, theo Định lý GTTB tích phân, tồn tại $c \in (0, 1)$ sao cho:
   $$ \frac{1}{2} \int_0^1 (1-t)^2 f''(t)\,dt = \frac{1}{2} f''(c) \int_0^1 (1-t)^2\,dt = \frac{1}{2} f''(c) \cdot \frac{1}{3} = \frac{1}{6} f''(c) $$

---

### Bài 4: Tính trực giao của đa thức Legendre (GT 2026 Tuần 5 - Bài 3)
**Đề bài**: Đặt $P_n(x) = \dfrac{1}{2^n n!} \dfrac{d^n}{dx^n}\big[(x^2 - 1)^n\big]$. Chứng minh với mọi đa thức $f(x)$ bậc nhỏ hơn $n$, ta có $\int_{-1}^1 f(x) P_n(x)\,dx = 0$.

**Phân tích & Lời giải**:
1. Đặt $u(x) = (x^2 - 1)^n$. Vì $x = \pm 1$ là nghiệm bội $n$ của $u(x)$, nên $u^{(k)}(\pm 1) = 0$ với mọi $k = 0, 1, \dots, n - 1$.
2. Tích phân từng phần $n$ lần liên tiếp (mỗi lần số hạng biên đều triệt tiêu vì chứa $u^{(n-1-k)}(\pm 1) = 0$):
   $$ \int_{-1}^1 f(x) u^{(n)}(x)\,dx = (-1)^n \int_{-1}^1 f^{(n)}(x) u(x)\,dx $$
3. Vì $\deg f < n \implies f^{(n)}(x) \equiv 0$, suy ra tích phân bằng $0$.

---

### Bài 5: Giới hạn $\lim n \int_0^1 x^n f(x)\,dx$ và bậc hai (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Cho $f \in C^1[0, 1]$.
1. Chứng minh $\lim_{n\to\infty} n \int_0^1 x^n f(x)\,dx = f(1)$.
2. Chứng minh $\lim_{n\to\infty} n^2 \left(\int_0^1 x^n f(x)\,dx - \frac{f(1)}{n+1}\right) = -f'(1)$.

**Phân tích & Lời giải**:
1. **Ý 1 (bằng tích phân từng phần cho $f \in C^1$, cực gọn)**:
   $$ \int_0^1 x^n f(x)\,dx = \left[\frac{x^{n+1}}{n+1} f(x)\right]_0^1 - \frac{1}{n+1}\int_0^1 x^{n+1} f'(x)\,dx = \frac{f(1)}{n+1} - \frac{1}{n+1}\int_0^1 x^{n+1} f'(x)\,dx $$
   Vì $|f'(x)| \le M$ nên $\left|\int_0^1 x^{n+1} f'(x)\,dx\right| \le \frac{M}{n+2} \to 0$, suy ra $\lim n \int_0^1 x^n f(x)\,dx = f(1)$.
   *(Nếu đề chỉ cho $f \in C[0, 1]$ không khả vi, dùng phương pháp tách đoạn $[0, 1-\delta]$ và $[1-\delta, 1]$ ở file lý thuyết.)*
2. **Ý 2**: Từ đẳng thức tích phân từng phần ngay trên:
   $$ n^2 \left(\int_0^1 x^n f(x)\,dx - \frac{f(1)}{n+1}\right) = -\frac{n^2}{(n+1)(n+2)} \cdot (n+2)\int_0^1 x^{n+1} f'(x)\,dx $$
   Áp dụng Ý 1 (bản liên tục) cho hàm liên tục $f' \in C[0, 1]$: $(n+2)\int_0^1 x^{n+1} f'(x)\,dx \to f'(1)$. Do $\frac{n^2}{(n+1)(n+2)} \to 1$, giới hạn bằng $-f'(1)$.

---

### Bài 6: Định lý Fejér cho $|\sin(nx)|$ (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Cho $f \in C[0, 1]$. Tính $L = \lim_{n\to\infty} \int_0^1 f(x) |\sin(nx)|\,dx$.

**Phân tích & Lời giải**:
1. Đặt $m = \lfloor n / \pi \rfloor$. Chia đoạn $[0, 1]$ thành $m$ đoạn độ dài $\frac{\pi}{n}$: $I_k = \left[\frac{(k-1)\pi}{n}, \frac{k\pi}{n}\right]$ ($k = 1, \dots, m$) và đoạn dư $I_{m+1} = \left[\frac{m\pi}{n}, 1\right]$ có độ dài $< \frac{\pi}{n}$.
2. Trên đoạn dư: $\left|\int_{m\pi/n}^1 f(x)|\sin(nx)|\,dx\right| \le \frac{\pi}{n} \max |f| \to 0$.
3. Trên mỗi đoạn $I_k$, vì $|\sin(nx)| \ge 0$, theo GTTB tích phân, tồn tại $\xi_k \in I_k$ sao cho:
   $$ \int_{I_k} f(x)|\sin(nx)|\,dx = f(\xi_k) \int_{(k-1)\pi/n}^{k\pi/n} |\sin(nx)|\,dx = f(\xi_k) \cdot \frac{2}{n} = \frac{2}{\pi} f(\xi_k) \cdot \frac{\pi}{n} $$
4. Lấy tổng theo $k = 1, \dots, m$: đây chính là $\dfrac{2}{\pi}$ nhân với tổng Riemann của $f$ trên $[0, m\pi/n]$ có bước chia $\frac{\pi}{n} \to 0$.
5. Cho $n \to \infty$ thu được $L = \dfrac{2}{\pi} \int_0^1 f(x)\,dx$.

---

## 3. PHÂN TÍCH SAI LẦM (MISTAKE PATTERNS)

| Bài | Lỗi sai thường gặp | Nguyên nhân gốc | Cách khắc phục | Đã ôn? |
|---|---|---|---|---|
| 1 | Chỉ chứng minh $\max |f| \ge 4$ | Bỏ qua yêu cầu bất đẳng thức ngặt $> 4$ trên khoảng mở | Phản chứng loại dấu bằng nhờ $f$ liên tục tại $x = 1/2$ | ☐ |
| 2 | Viết $[x_0 - \delta, x_0 + \delta] \subset [0, 1]$ | Quên trường hợp $x_0 = 0$ hoặc $x_0 = 1$ | Viết đoạn con $[u, v] \subseteq [0, 1]$ độ dài $L > 0$ | ☐ |
| 5 | Tích phân từng phần khi đề chỉ cho $f \in C[0, 1]$ | Giả định ngầm $f$ khả vi | Nếu chỉ cho $f$ liên tục, bắt buộc tách $[0, 1-\delta]$ và $[1-\delta, 1]$ | ☐ |

---

## 4. CHEATSHEET ÔN NHANH

> [!tip] **4 vũ khí tích phân OLP**
> - **Moment $\int f = 0, \int x^k f = 1$**: Trừ $c = (1/2)^k$, chặn bằng $\int_0^1 |x^k - c|\,dx$, loại dấu bằng bằng liên tục.
> - **Nhân $x^n$**: Bậc 1 tách $[1-\delta, 1]$; bậc 2 tích phân từng phần $\to -f'(1)$.
> - **Chuẩn $L^p$**: Chặn trên $M$, chặn dưới $(M-\varepsilon)L^{1/p}$.
> - **Nhân tuần hoàn $g(nx)$**: Chia đoạn theo chu kỳ $T/n$, dùng GTTB (khi $g \ge 0$) để rút về tổng Riemann.

---

## 5. PROGRESS TRACKING

- [ ] Làm xong tất cả bài ⭐⭐–⭐⭐⭐ (Bài 1–6)
- [ ] Làm xong bài ⭐⭐⭐⭐ (Bài 7)
- [ ] Review sai lầm lần 1 & lần 2

---

## 6. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Integral-Limits-Moment]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich]]
- **Kỷ yếu**: [[ky-yeu-olp]]
