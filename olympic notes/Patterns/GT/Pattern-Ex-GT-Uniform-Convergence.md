---
title: "[Pattern-Ex] Hội tụ đều dãy/chuỗi hàm - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/chuoi-ham
aliases:
  - "[Pattern-Ex] Hội tụ đều"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Uniform-Convergence]]"
priority: core
study_status: todo
---

# 🎯 HỘI TỤ ĐỀU DÃY/CHUỖI HÀM - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài → Chấm điểm → Điền cột "Sai/Đúng" → Ghi chú lỗi → Review theo spaced repetition.
> **Mục tiêu**: Giải được trong 20-25 phút không tra tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Bài | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|-----|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Đợt 2 | Bài M-test 1 | [[olympic notes/2026/pdf_sources/lý thuyết chuỗi, dày hàm, chuổi hàm.pdf#page=5\|lý thuyết chuỗi, dày hàm, chuổi hàm.pdf]] | 5 | ⭐⭐ | | | $\sum \frac{\sin nx}{n^2}$ |
| 2 | GT 2026 Đợt 2 | Bài M-test 2 | [[olympic notes/2026/pdf_sources/lý thuyết chuỗi, dày hàm, chuổi hàm.pdf#page=6\|lý thuyết chuỗi, dày hàm, chuổi hàm.pdf]] | 6 | ⭐⭐ | | | $\sum \frac{x^n}{n^2}$ trên $[0,1]$ |
| 3 | GT 2026 Tuần 6 | Bài limit-int | [[olympic notes/2026/pdf_sources/Giải tích trên lớp tuần 5 (Chuỗi số, dãy hàm và chuối hàm).pdf#page=3\|Giải tích trên lớp tuần 5 (Chuỗi số, dãy hàm và chuối hàm).pdf]] | 3 | ⭐⭐⭐ | | | $\int_0^1 \frac{nx}{1+n^2x^2}dx$ |
| 4 | Kỷ yếu 2022 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=20\|OTSV2022_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | $\lim \int_0^1 f_n$, $f_n$ liên tục |
| 5 | Kỷ yếu 2019 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=16\|OTSV2019_Ky_yeu.pdf]] | 16 | ⭐⭐⭐⭐ | | | $\frac{d}{dx}\sum f_n$, đổi limit-đạo hàm |
| 6 | Kỷ yếu 2018 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=14\|OTSV2018_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | $f_n(x)=x^n/(1+x^n)$ |
| 7 | `Ly Thuyet Chuoi.pdf` | Chương 4 | [[olympic notes/tong hop bai giang/pdf_sources/Ly Thuyet Chuoi.pdf#page=50\|Ly Thuyet Chuoi.pdf]] | 50 | ⭐⭐ | | | M-test, Dirichlet, Abel test |
| 8 | `lý thuyết chuỗi, dày hàm, chuổi hàm.pdf` | Bài tập 4.1-4.10 | [[olympic notes/2026/pdf_sources/lý thuyết chuỗi, dày hàm, chuổi hàm.pdf\|lý thuyết chuỗi, dày hàm, chuổi hàm.pdf]] | - | ⭐⭐ | | | Các bài M-test cơ bản |
| 7 | Định lý Dini / Rudin | Hội tụ đơn điệu của dãy hàm liên tục trên tập compact | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 8 | Kaczor & Nowak | Chuỗi hàm với tiêu chuẩn Dirichlet $\sum_{n=1}^\infty \frac{\sin(nx)}{n^\alpha}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 9 | Putnam / Berkeley | Hội tụ đều của $f_n(x) = \left(1 + \frac{x}{n}\right)^n$ trên $[0, M]$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 10 | IMC 2017 | Hội tụ đều của dãy đa thức và bảo toàn tính đơn điệu | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 11 | Định lý Pólya / OLP | Dãy hàm đơn điệu hội tụ điểm về hàm liên tục | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Berkeley | Tính $C^\infty$ của hàm Zeta Riemann $\zeta(x) = \sum_{n=1}^\infty n^{-x}$ trên $(1, \infty)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Vở OLP 2026 (P5-C12d) | Miền hội tụ điểm & đều của chuỗi $\sum_{n=0}^\infty \sin^2(2\pi\sqrt{n^2 + x^2})$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Vở OLP 2026 (P5-C14) | Gián đoạn của tổng chuỗi hàm sai phân $f(x) = \sum_{n=1}^\infty \frac{x}{((n-1)x+1)(nx+1)}$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT CHO TỪNG BÀI

### Bài 1: $\sum \frac{\sin nx}{n^2}$ (GT 2026 Đợt 2)
> [!hint]- Hướng dẫn
> - $|\frac{\sin nx}{n^2}| \le \frac{1}{n^2}$
> - $\sum \frac{1}{n^2}$ hội tụ (chuỗi $p$-chuỗi, $p=2>1$)
> - Theo Weierstrass M-test $\Rightarrow$ hội tụ đều trên $\mathbb{R}$
> - **Kết quả**: Hội tụ đều $\Rightarrow$ có thể đổi limit vào tích phân/đạo hàm.

### Bài 2: $\sum \frac{x^n}{n^2}$ trên $[0,1]$ (GT 2026 Đợt 2)
> [!hint]- Hướng dẫn
> - $|x| \le 1 \Rightarrow |\frac{x^n}{n^2}| \le \frac{1}{n^2}$
> - $\sum \frac{1}{n^2}$ hội tụ
> - Theo M-test $\Rightarrow$ hội tụ đều trên $[0,1]$
> - **Lưu ý**: Tại $x=1$ trở thành $\sum 1/n^2$ hội tụ.

### Bài 3: $\int_0^1 \frac{nx}{1+n^2x^2}dx$ (GT 2026 Tuần 6)
> [!hint]- Hướng dẫn
> - $f_n(x) = \frac{nx}{1+n^2x^2}$, $f_n \to 0$ điểm
> - $\sup_{[0,1]} |f_n| = f_n(1/n) = 1/2 \not\to 0$ $\Rightarrow$ KHÔNG hội tụ đều
> - **Cách giải**: Tách miền $[0,\delta] \cup [\delta,1]$
>   - Trên $[\delta,1]$: $f_n \rightrightarrows 0$ đều $\Rightarrow \int_\delta^1 \to 0$
>   - Trên $[0,\delta]$: $|f_n(x)| \le nx \le n\delta$, $\int_0^\delta n\delta dx = n\delta^2/2 \to 0$ nếu $\delta = 1/\sqrt{n}$
> - **Kết quả**: $\lim \int_0^1 = 0$

### Bài 4: Kỷ yếu 2022 - GT Bảng A C3
> [!hint]- Hướng dẫn
> - Yêu cầu: Chứng minh $\lim \int_0^1 f_n = \int_0^1 f$ với điều kiện $f_n$ liên tục, hội tụ đều
> - **Định lý dùng**: $f_n$ liên tục trên $[a,b]$, $f_n \rightrightarrows f \Rightarrow \lim \int f_n = \int f$
> - **Cách làm**: Chứng minh hội tụ đều (thường dùng M-test hoặc định nghĩa $\sup|f_n-f|\to 0$)

### Bài 5: Kỷ yếu 2019 - GT Bảng B C2
> [!hint]- Hướng dẫn
> - Yêu cầu: $\frac{d}{dx} \sum f_n(x) = \sum f_n'(x)$
> - **Điều kiện đủ**: $\sum f_n$ hội tụ điểm, $\sum f_n'$ hội tụ đều
> - **Cách làm**: 
>   1. Tìm $f_n'(x)$
>   2. Chứng minh $\sum f_n'$ hội tụ đều (M-test)
>   3. Áp dụng định lý đổi limit - đạo hàm

### Bài 6: Kỷ yếu 2018 - GT Bảng A C3
> [!hint]- Hướng dẫn
> - Trên $[0,1)$: $x^n \to 0 \Rightarrow f_n \to 0$
> - Tại $x=1$: $f_n(1) = 1/2$
> - **Hội tụ điểm**: $f(x) = 0$ trên $[0,1)$, $f(1)=1/2$
> - **Hội tụ đều**: 
>   - Trên $[0,1)$: $\sup |f_n| \to 0$? Không, $\sup_{[0,1)} f_n(x) \ge f_n(1-1/n) \to 1/2$
>   - Trên $[0,a]$ với $0<a<1$: $f_n \rightrightarrows 0$ đều (do $x^n \le a^n \to 0$)
> - **Kết luận**: KHÔNG hội tụ đều trên $[0,1]$, nhưng hội tụ đều trên $[0,a]$ ($a<1$)
>
---

---

## 2B. BÀI TẬP MỞ RỘNG (RUDIN, PUTNAM, IMC & KACZOR–NOWAK)

### Bài 7 (⭐⭐⭐ — Định lý Dini / Rudin): Hội tụ đơn điệu của dãy hàm liên tục trên tập compact
**Đề bài**: Cho dãy hàm liên tục $f_n: [a, b] \to \mathbb{R}$ thỏa mãn $f_1(x) \ge f_2(x) \ge \dots \ge 0$ với mọi $x \in [a, b]$ và $\lim_{n\to\infty} f_n(x) = 0$ tại từng điểm. Chứng minh rằng $f_n \rightrightarrows 0$ (hội tụ đều) trên $[a, b]$.

> [!hint]- Hướng dẫn
> 1. Cố định $\varepsilon > 0$. Đặt tập đóng $K_n = \{x \in [a, b] : f_n(x) \ge \varepsilon\}$.
> 2. Vì $f_n$ liên tục và giảm theo $n$, ta có dãy tập compact lồng nhau $K_1 \supseteq K_2 \supseteq \dots$
> 3. Vì $f_n(x) \to 0$ tại mọi $x$, giao $\bigcap_{n=1}^\infty K_n = \emptyset$.
> 4. Theo tính chất giao hữu hạn của tập compact, tồn tại $N$ sao cho $K_N = \emptyset \implies 0 \le f_n(x) < \varepsilon$ với mọi $n \ge N, x \in [a, b]$.

### Bài 8 (⭐⭐⭐ — Kaczor & Nowak): Chuỗi hàm với tiêu chuẩn Dirichlet $\sum_{n=1}^\infty \frac{\sin(nx)}{n^\alpha}$
**Đề bài**: Xét sự hội tụ đều của chuỗi $\sum_{n=1}^\infty \frac{\sin(nx)}{n}$ trên $[\delta, 2\pi - \delta]$ (với $0 < \delta < \pi$) và trên $(0, 2\pi)$.

> [!hint]- Hướng dẫn
> 1. **Trên $[\delta, 2\pi - \delta]$**: Tổng riêng $\left|\sum_{k=1}^N \sin(kx)\right| = \left|\frac{\cos(x/2) - \cos((N+1/2)x)}{2\sin(x/2)}\right| \le \frac{1}{\sin(\delta/2)}$ bị chặn đều; còn $\frac{1}{n} \downarrow 0$ đều. Theo Tiêu chuẩn Dirichlet, chuỗi **hội tụ đều** trên $[\delta, 2\pi - \delta]$.
> 2. **Trên $(0, 2\pi)$**: Xét đuôi Cauchy từ $n+1$ đến $2n$ tại $x_n = \frac{\pi}{4n}$: $\sum_{k=n+1}^{2n} \frac{\sin(k\pi/(4n))}{k} \ge n \cdot \frac{\sin(\pi/4)}{2n} = \frac{\sqrt{2}}{4} \not\to 0$. Vậy **không hội tụ đều** trên $(0, 2\pi)$.

### Bài 9 (⭐⭐⭐ — Putnam / Berkeley): Hội tụ đều của $f_n(x) = \left(1 + \frac{x}{n}\right)^n$ trên $[0, M]$
**Đề bài**: Chứng minh $f_n(x) = \left(1 + \frac{x}{n}\right)^n$ hội tụ đều về $e^x$ trên mọi đoạn $[0, M]$, nhưng **không** hội tụ đều trên $[0, \infty)$.

> [!hint]- Hướng dẫn
> 1. Trên $[0, M]$: theo BĐT Bernoulli / AM-GM, $f_n(x)$ tăng đơn điệu theo $n$ và liên tục, hội tụ điểm về $e^x$ liên tục $\implies$ theo Định lý Dini, hội tụ đều trên $[0, M]$.
> 2. Trên $[0, \infty)$: chọn $x_n = n$, ta có $e^n - (1 + 1)^n = e^n - 2^n \to +\infty \implies \sup_{x \ge 0} |e^x - f_n(x)| = \infty$.

### Bài 10 (⭐⭐⭐⭐ — IMC 2017): Hội tụ đều của dãy đa thức và bảo toàn tính đơn điệu
**Đề bài**: Cho dãy hàm khả vi $f_n: [0, 1] \to \mathbb{R}$ thỏa $f_n(0) = 0$ và $f_n' \rightrightarrows g$ trên $[0, 1]$. Chứng minh $f_n$ hội tụ đều về $f(x) = \int_0^x g(t)\,dt$ trên $[0, 1]$.

> [!hint]- Hướng dẫn
> 1. Với mọi $x \in [0, 1]$: $|f_n(x) - f(x)| = \left|\int_0^x (f_n'(t) - g(t))\,dt\right| \le \int_0^1 |f_n'(t) - g(t)|\,dt \le \sup_{t \in [0,1]} |f_n'(t) - g(t)|$.
> 2. Lấy $\sup_{x \in [0,1]}$ hai vế: $\|f_n - f\|_\infty \le \|f_n' - g\|_\infty \to 0$.

### Bài 11 (⭐⭐⭐⭐ — Định lý Pólya / OLP): Dãy hàm đơn điệu hội tụ điểm về hàm liên tục
**Đề bài**: Cho $f_n: [a, b] \to \mathbb{R}$ là dãy hàm **tăng** (không cần giả thiết liên tục!) hội tụ điểm về hàm **liên tục** $f$ trên $[a, b]$. Chứng minh $f_n \rightrightarrows f$ trên $[a, b]$.

> [!hint]- Hướng dẫn
> 1. Vì $f$ liên tục đều trên $[a, b]$, với mọi $\varepsilon > 0$ chia $[a, b]$ thành $m$ đoạn bởi $a = x_0 < x_1 < \dots < x_m = b$ sao cho $f(x_k) - f(x_{k-1}) < \varepsilon/2$.
> 2. Chọn $N$ đủ lớn sao cho $|f_n(x_k) - f(x_k)| < \varepsilon/2$ với mọi $k = 0, \dots, m$ và mọi $n \ge N$.
> 3. Với $x \in [x_{k-1}, x_k]$, dùng tính tăng của $f_n$ và $f$:
>    $f_n(x) - f(x) \le f_n(x_k) - f(x_{k-1}) = (f_n(x_k) - f(x_k)) + (f(x_k) - f(x_{k-1})) < \varepsilon$, tương tự chặn dưới $> -\varepsilon$.

### Bài 12 (⭐⭐⭐⭐ — Berkeley): Tính $C^\infty$ của hàm Zeta Riemann $\zeta(x) = \sum_{n=1}^\infty n^{-x}$ trên $(1, \infty)$
**Đề bài**: Chứng minh $\zeta(x) = \sum_{n=1}^\infty \frac{1}{n^x}$ khả vi vô hạn lần trên $(1, \infty)$ và $\zeta^{(k)}(x) = (-1)^k \sum_{n=1}^\infty \frac{(\ln n)^k}{n^x}$.

> [!hint]- Hướng dẫn
> 1. Cố định $a > 1$. Trên $[a, \infty)$, với mọi $k \ge 1$, đặt $\varepsilon = (a - 1)/2 > 0$.
> 2. Vì $\lim_{n\to\infty} \frac{(\ln n)^k}{n^\varepsilon} = 0$, tồn tại hằng số $C_k$ sao cho $\frac{(\ln n)^k}{n^x} \le \frac{(\ln n)^k}{n^a} \le \frac{C_k}{n^{1+\varepsilon}}$.
> 3. Theo Weierstrass M-test, chuỗi đạo hàm cấp $k$ hội tụ đều trên $[a, \infty)$ với mọi $a > 1 \implies$ quy nạp theo $k$ suy ra $\zeta \in C^\infty(1, \infty)$.


### Bài 13 (⭐⭐⭐ — Vở OLP 2026 (P5-C12d)): Miền hội tụ điểm & đều của chuỗi $\sum_{n=0}^\infty \sin^2(2\pi\sqrt{n^2 + x^2})$
**Đề bài**: Tìm miền hội tụ điểm và xét tính hội tụ đều trên $[-M, M]$ và trên $\mathbb{R}$ của chuỗi hàm $\sum_{n=0}^\infty \sin^2\left(2\pi\sqrt{n^2 + x^2}\right)$.

> [!hint]- Hướng dẫn
> 1. Dùng tính tuần hoàn của $\sin^2$ với chu kỳ $\pi$:
>    $$\sin^2\left(2\pi\sqrt{n^2 + x^2}\right) = \sin^2\left(2\pi\bigl(\sqrt{n^2 + x^2} - n\bigr)\right) = \sin^2\left(\frac{2\pi x^2}{\sqrt{n^2 + x^2} + n}\right).$$
> 2. Do $|\sin u| \le |u|$, số hạng tổng quát bị chặn bởi $\frac{\pi^2 x^4}{n^2}$ ($n \ge 1$), suy ra chuỗi **hội tụ điểm trên toàn $\mathbb{R}$** và **hội tụ đều trên mọi đoạn $[-M, M]$** theo tiêu chuẩn Weierstrass.
> 3. Trên toàn $\mathbb{R}$ chuỗi **không hội tụ đều** vì với $x_n$ chọn sao cho $\sqrt{n^2+x_n^2} - n = \frac{1}{4}$ thì số hạng thứ $n$ bằng $1 \not\to 0$.

### Bài 14 (⭐⭐⭐ — Vở OLP 2026 (P5-C14)): Gián đoạn của tổng chuỗi hàm sai phân $f(x) = \sum_{n=1}^\infty \frac{x}{((n-1)x+1)(nx+1)}$
**Đề bài**: Xác định tính liên tục trên $[0, +\infty)$ của hàm số $f(x) = \sum_{n=1}^\infty \dfrac{x}{\bigl((n-1)x + 1\bigr)(nx + 1)}$.

> [!hint]- Hướng dẫn
> 1. Tại $x = 0$, mọi số hạng đều bằng $0$ nên $f(0) = 0$.
> 2. Với mọi $x > 0$, tách sai phân rút gọn: $\frac{x}{((n-1)x+1)(nx+1)} = \frac{1}{(n-1)x+1} - \frac{1}{nx+1}$. Tổng riêng thứ $N$ là $S_N(x) = 1 - \frac{1}{Nx + 1} \xrightarrow{N\to\infty} 1$.
> 3. Vậy $f(x) = 1$ với $x > 0$ và $f(0) = 0$, suy ra $f$ liên tục trên $(0, +\infty)$ nhưng **gián đoạn tại $x = 0$** (phản ví dụ kinh điển cho hội tụ điểm không đều).

## 3. BẢNG PHÂN LOẠI KIỂU BÀI (ĐỂ NHẬN DIỆN NHANH)

| Kiểu bài | Đặc điểm nhận dạng | Công cụ chính | Mức độ |
|----------|-------------------|---------------|--------|
| **M-test cơ bản** | $\sum \frac{g_n(x)}{n^p}$, $\vert g_n\vert\le 1$ | $M_n = 1/n^p$ | ⭐⭐ |
| **M-test tìm max** | $\sup \vert f_n\vert$ cần đạo hàm | Tìm cực trị $f_n$ | ⭐⭐⭐ |
| **Đổi limit - tích phân** | Có $\lim \int f_n$ | Chứng minh hội tụ đều | ⭐⭐⭐ |
| **Đổi limit - đạo hàm** | Có $\frac{d}{dx}\sum f_n$ | Chứng minh $\sum f_n'$ hội tụ đều | ⭐⭐⭐⭐ |
| **Phân biệt điểm/đều** | $f_n(x) = x^n, \frac{nx}{1+n^2x^2}, \frac{x^n}{1+x^n}$ | Tìm $\sup \vert f_n-f\vert$ | ⭐⭐⭐ |
| **Dirichlet/Abel test** | Chuỗi lượng giác $\sum \frac{\sin nx}{n}, \sum \frac{\cos nx}{n}$ | Tổng phần bị chặn + đơn điệu | ⭐⭐⭐⭐ |
| **Đuôi vô hạn** | Miền $[0,\infty)$ hoặc $(0,1]$ | Tách miền + ước lượng đuôi | ⭐⭐⭐⭐ |

---

## 4. PHÂN TÍCH SAI LẦM (ĐIỀN SAU KHI LÀM BÀI)

### Mẫu điền:
| Bài | Sai lầm | Nguyên nhân | Cách sửa | Ngày review |
|-----|---------|-------------|----------|-------------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

### Danh sách sai lầm điển hình cần tránh:
- [ ] **Quên chứng minh hội tụ đều** trước khi đổi limit
- [ ] **Sai M-test**: Chọn $M_n$ không chặn được $|f_n|$ hoặc $\sum M_n$ phát tán
- [ ] **Nhầm điểm = đều**: Không kiểm tra $\sup |f_n-f| \to 0$
- [ ] **Quên điều kiện liên tục** của $f_n$ khi đổi limit-tích phân
- [ ] **Quên điều kiện $f_n' \rightrightarrows$** khi đổi limit-đạo hàm
- [ ] **Dirichlet test**: Quên kiểm tra "bị chặn đều" (hằng số không phụ thuộc $x$)
- [ ] **Tách miền sai** khi ước lượng đuôi (tail estimate)
- [ ] **Viết lời giải không chặt**: Không nêu tên định lý, không kiểm tra điều kiện

---

## 5. PROGRESS TRACKING (THEO DÕI TIẾN ĐỘ)

| Bài | Lần 1 (Ngày) | Đúng/Sai | Lần 2 (Ngày +3) | Lần 3 (Ngày +7) | Lần 4 (Tuần sau) | Đạt chuẩn (20-25p, không tra) |
|-----|--------------|----------|-----------------|-----------------|------------------|-------------------------------|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |

> **Tiêu chí "Đạt chuẩn"**: Làm đúng toàn bộ, không tra tài liệu, thời gian 20-25 phút, viết lời giải chặt chẽ theo mẫu OLP.

---

## 6. MẪU GIẢI CHUẨN CHO BÀI TOÁN OLP (COPY ĐỂ DÙNG)

> **Mẫu lời giải hoàn chỉnh**:
> **Bài**: Xét hội tụ đều của dãy hàm/chuỗi hàm... và tính $\lim \int...$ hoặc $\frac{d}{dx}\sum...$
> 
> **Giải**:
> 
> **Bước 1: Xác định giới hạn điểm**
> Với mọi $x \in [a,b]$, ta có $\lim_{n\to\infty} f_n(x) = f(x) = \dots$
> 
> **Bước 2: Chứng minh hội tụ đều**
> Ta ước lượng: $|f_n(x) - f(x)| = \dots \le M_n$ với $M_n = \dots$
> Vì $\sum M_n$ hội tụ / $M_n \to 0$ khi $n\to\infty$, theo định lý Weierstrass / định nghĩa hội tụ đều $\Rightarrow f_n \rightrightarrows f$ trên $[a,b]$.
> (Hoặc: Tính $\sup_{x\in[a,b]} |f_n(x)-f(x)| = \dots \to 0$)
> 
> **Bước 3: Áp dụng định lý đổi limit**
> Do $f_n$ liên tục trên $[a,b]$ và $f_n \rightrightarrows f$, theo định lý đổi giới hạn và tích phân:
> $$ \lim_{n\to\infty} \int_a^b f_n(x) dx = \int_a^b f(x) dx = \dots $$
> (Hoặc: Do $\sum f_n'$ hội tụ đều, theo định lý đổi giới hạn và đạo hàm: $\frac{d}{dx}\sum f_n = \sum f_n'$)
> 
> **Bước 4: Tính kết quả**
> $\int_a^b f(x) dx = \dots$ (hoặc $\sum f_n'(x) = \dots$)
> 
> **Kết luận**: $\lim \int f_n = \dots$ / $\frac{d}{dx}\sum f_n = \dots$

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Uniform-Convergence]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#4️⃣ CHUỖI SỐ & CHUỖI HÀM (Chuyên sâu - Tách biệt)]]
- **INDEX Patterns**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]