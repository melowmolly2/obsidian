---
title: "[Pattern-Ex] Dãy Truy Hồi & Dãy Đặc Biệt - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/day-so
aliases:
  - "[Pattern-Ex] Dãy truy hồi và dãy đặc biệt"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Recurrence-Sequences]]"
  - "[[Pattern-GT-Cesaro-Stolz]]"
priority: core
study_status: todo
---

# 🎯 DÃY TRUY HỒI & DÃY ĐẶC BIỆT - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Nhận dạng nhanh kiểu dãy (tuyến tính / đồng biến / nghịch biến / biến đổi phân thức / tổng tích lũy / nghiệm ẩn) trước khi tính toán.
> **Mục tiêu**: Xử lý trọn vẹn 1 bài dãy số OLP (chứng minh hội tụ + tìm giới hạn + tốc độ hội tụ) trong 15–20 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | GT 2026 Đợt 2 | Công thức tổng quát dãy truy hồi tuyến tính cấp 1 & cấp 2 hệ số hằng | [[olympic notes/2026/pdf_sources/một số loại dãy quan trọng (1).pdf#page=1\|một số loại dãy quan trọng (1).pdf]] | 1 | ⭐⭐ | | | Nghiệm đặc trưng thực/kép/phức |
| 2 | GT 2026 Tuần 5 (Bài 7) | $x_1=2025, x_{n+1}=\frac{x_n^3+12x_n}{3x_n^2+4}$: hội tụ, tốc độ $n^a(x_n-2)$ và $y_n = \sum \frac{x_k}{2^{n-k+1}}$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf#page=1\|Giải tích tuần 5.pdf]] | 1 | ⭐⭐⭐ | | | Tỉ số $\frac{x_n-2}{x_n+2}$ + Toeplitz |
| 3 | GT 2026 Tuần 6 (Bài 3) | $f(1)=2$, $f(1)+f(2)+\dots+f(n)=n^2 f(n)$ ($\forall n > 1$): tính $\lim_{n\to\infty} n^2 f(n)$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1\|Giải tích tuần 6.pdf]] | 1 | ⭐⭐ | | | Đưa về $S_n$ rồi telescoping |
| 4 | GT 2026 Tuần 5 (Bài 5) | Chứng minh tồn tại dãy thực $(a_n)$ thỏa $\cos a_n = \frac{a_n}{n}$ ($\forall n \in \mathbb{N}^*$) và tìm giới hạn | [[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf#page=1\|Giải tích tuần 5.pdf]] | 1 | ⭐⭐ | | | IVT tồn tại nghiệm + kẹp |
| 5 | GT 2026 Tuần 6 (Bài 7) | $c_1<0$, $c_{n+1}$ là nghiệm thực nhỏ nhất của $P_n(x)=x^{2n}+c_1 x^{2n-2}+\dots+c_n$: CMR $(c_n)$ giảm ngặt | [[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1\|Giải tích tuần 6.pdf]] | 1 | ⭐⭐⭐⭐ | | | Thế $c_n$ vào $P_n(x)$ xét dấu |
| 6 | OLP 2022 GT B.1 | $u_n = \sum_{k=1}^n \frac{1}{k!}$: tìm $n$ để $u_n > \frac{3}{2}$, chứng minh $(u_n)$ hội tụ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=26\|OTSV2022_Ky_yeu.pdf]] | 26 | ⭐⭐ | | | Chặn đuôi chuỗi + phản chứng vô tỉ |
| 7 | OLP 2023 GT A.1 / B.1 | $u_n = \prod_{k=1}^n \left(1 + \frac{1}{4^k}\right)$: tìm $n$ để $u_n > \frac{5}{4}$, $u_n \le 2023$, hội tụ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=11\|OTSV2023_Ky_yeu.pdf]] | 11 | ⭐⭐⭐ | | | $\ln(1+x) < x$ + đơn điệu tăng |
| 8 | OLP 2019 GT A.1 | $x_1 = 2019, x_{n+1} = \ln(1+x_n) - \frac{2x_n}{2+x_n}$: chứng minh hội tụ và tìm giới hạn | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=13\|OTSV2019_Ky_yeu.pdf]] | 13 | ⭐⭐⭐ | | | Dãy không âm + co / đơn điệu |
| 9 | Tuyển chọn OLP | Dãy phân tuyến tính nghịch biến $x_1=2, x_{n+1}=\frac{2}{1+x_n}$: tìm $\lim_{n\to\infty} x_n$ | [[olympic notes/tong hop bai giang/pdf_sources/A collection of limits.pdf#page=1\|A collection of limits.pdf]] | 1 | ⭐⭐ | | | Dãy con chẵn-lẻ vs đổi biến $y_n$ |
| 11 | Kaczor–Nowak | Dãy trung bình số học–hình học (AGM của Gauss) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam | Dãy căn lồng nhau $x_{n+1} = \sqrt{c + x_n}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 1990 / Kaczor–Nowak | Dãy truy hồi bậc 2 phi tuyến $x_{n+1} = \frac{1 + x_n}{x_{n-1}}$ (chu kỳ 5) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2015 / Putnam | Dãy $x_{n+1} = x_n + \frac{x_n^2}{n^2}$ có hội tụ không? | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley / Kaczor–Nowak | Định lý dãy dưới cộng tính (Fekete's Lemma) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Vở OLP 2026 (P1-C4) | Dãy truy hồi $a_{n+1} = \frac{a_n^2}{a_n^2 - a_n + 1}$ và tổng chuỗi $\sum a_k$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 17 | Vở OLP 2026 (P1-C10) | Dãy tăng nhanh $u_{n+1} = \frac{u_n^2(u_{n-1}+1)}{u_{n-1}}$ và giới hạn tổng | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 18 | Vở OLP 2026 (P1-C17) | Dãy căn lồng nhau $b_n = 2 + \sqrt{b_{n-1}} - 2\sqrt{1 + \sqrt{b_{n-1}}}$ và $\sum 2^k b_k$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. ĐỀ BÀI ĐẦY ĐỦ & GỢI Ý GIẢI CHI TIẾT

### Bài 1 (GT 2026 Đợt 2 — Dãy truy hồi tuyến tính hệ số hằng)
**Đề bài**: Xác định công thức số hạng tổng quát $u_n$ cho:
- **(a)** Dãy truy hồi tuyến tính cấp 1: $u_{n+1} = a u_n + b$ ($\forall n \in \mathbb{N}$, $a, b \in \mathbb{R}$).
- **(b)** Dãy truy hồi tuyến tính cấp 2: $u_{n+2} = a u_{n+1} + b u_n$ ($\forall n \in \mathbb{N}$, $a, b \in \mathbb{R}$) theo nghiệm của phương trình đặc trưng $\lambda^2 - a\lambda - b = 0$.

> [!hint]- Hướng dẫn
> 1. **(a)**:
>    - Nếu $a = 1$: cấp số cộng $u_n = u_0 + n b$.
>    - Nếu $a \ne 1$: nghiệm riêng hằng $c = \frac{b}{1 - a} \implies u_{n+1} - c = a(u_n - c) \implies u_n = c + (u_0 - c)a^n$.
> 2. **(b)**: Xét phương trình đặc trưng $\lambda^2 - a\lambda - b = 0$:
>    - Có 2 nghiệm thực phân biệt $\lambda_1 \ne \lambda_2$: $u_n = A \lambda_1^n + B \lambda_2^n$.
>    - Có nghiệm thực kép $\lambda_0$: $u_n = (A + Bn)\lambda_0^n$.
>    - Có 2 nghiệm phức liên hợp $\lambda = r(\cos\varphi \pm i\sin\varphi)$: $u_n = r^n(A\cos n\varphi + B\sin n\varphi)$.
>
---

### Bài 2 (GT 2026 Tuần 5 — Bài 7)
**Đề bài**: Cho dãy số $\{x_n\}$ xác định bởi $x_1 = 2025$ và:
$$ x_{n+1} = \frac{x_n^3 + 12x_n}{3x_n^2 + 4} \quad (\forall n \ge 1). $$
- **(a)** Chứng minh $\{x_n\}$ hội tụ và tìm giới hạn của nó.
- **(b)** Có tồn tại hay không số $a > 0$ sao cho $\lim_{n\to\infty} n^a (x_n - 2)$ tồn tại, hữu hạn và khác $0$? Tại sao?
- **(c)** Cho $y_n = \frac{x_n}{2} + \frac{x_{n-1}}{2^2} + \dots + \frac{x_1}{2^n}$ ($\forall n \in \mathbb{N}^*$). Tìm $\lim_{n\to\infty} y_n$.

> [!hint]- Hướng dẫn
> 1. **(a)**: Lập hiệu và tổng với nghiệm $2$ và $-2$:
>    $$ x_{n+1} - 2 = \frac{(x_n - 2)^3}{3x_n^2 + 4}, \qquad x_{n+1} + 2 = \frac{(x_n + 2)^3}{3x_n^2 + 4}. $$
>    - Chia hai đẳng thức: $\frac{x_{n+1} - 2}{x_{n+1} + 2} = \left(\frac{x_n - 2}{x_n + 2}\right)^3$.
>    - Đặt $q = \frac{x_1 - 2}{x_1 + 2} = \frac{2023}{2027} \in (0, 1)$, bằng quy nạp $\frac{x_n - 2}{x_n + 2} = q^{3^{n-1}} \xrightarrow{n \to \infty} 0 \implies \lim_{n \to \infty} x_n = 2$.
> 2. **(b)**: Từ $x_n - 2 = \frac{4 q^{3^{n-1}}}{1 - q^{3^{n-1}}}$, dãy $(x_n - 2)$ giảm theo tốc độ **hàm mũ kép** $q^{3^{n-1}}$, nhanh hơn mọi lũy thừa $n^{-a}$. Do đó với mọi $a > 0$, $\lim_{n\to\infty} n^a (x_n - 2) = 0$ — **không tồn tại** $a > 0$ để giới hạn khác $0$.
> 3. **(c)**: Viết $y_n = \sum_{k=1}^n \frac{x_k}{2^{n - k + 1}}$. Khi $x_k \to 2$, theo Định lý Toeplitz (hoặc tách $x_k = 2 + (x_k - 2)$):
>    $$ \lim_{n \to \infty} y_n = 2 \sum_{j=1}^\infty \frac{1}{2^j} = 2 \cdot 1 = 2. $$
>
---

### Bài 3 (GT 2026 Tuần 6 — Bài 3)
**Đề bài**: Cho hàm số $f : \mathbb{N}^* \to \mathbb{R}$ thỏa mãn đồng thời các điều kiện:
- **(a)** $f(1) = 2$;
- **(b)** $f(1) + f(2) + \dots + f(n) = n^2 f(n)$ với mọi $n > 1$.

Tính $\lim_{n\to\infty} n^2 f(n)$.

> [!hint]- Hướng dẫn
> 1. Đặt $S_n = \sum_{k=1}^n f(k) = n^2 f(n)$. Khi đó $S_1 = f(1) = 2$ và với $n \ge 2$, $f(n) = S_n - S_{n-1}$.
> 2. Thay vào giả thiết:
>    $$ S_n = n^2 (S_n - S_{n-1}) \iff (n^2 - 1) S_n = n^2 S_{n-1} \iff S_n = \frac{n^2}{(n-1)(n+1)} S_{n-1}. $$
> 3. Nhân dồn từ $k = 2$ đến $n$ (telescoping):
>    $$ S_n = S_1 \prod_{k=2}^n \frac{k^2}{(k-1)(k+1)} = 2 \cdot \frac{2 \cdot 3 \cdots n}{1 \cdot 2 \cdots (n-1)} \cdot \frac{2 \cdot 3 \cdots n}{3 \cdot 4 \cdots (n+1)} = 2 \cdot \frac{n}{1} \cdot \frac{2}{n+1} = \frac{4n}{n+1}. $$
> 4. Lấy giới hạn: $\lim_{n \to \infty} n^2 f(n) = \lim_{n \to \infty} S_n = 4$.
>
---

### Bài 4 (GT 2026 Tuần 5 — Bài 5)
**Đề bài**: Chứng minh rằng tồn tại dãy số thực $\{a_n\}$ sao cho $\cos a_n = \frac{a_n}{n}$ với mọi số tự nhiên $n \ge 1$. Tìm giới hạn của dãy đó.

> [!hint]- Hướng dẫn
> 1. Xét hàm số $g_n(x) = \cos x - \frac{x}{n}$ trên $\left[0, \frac{\pi}{2}\right]$.
> 2. Ta có $g_n$ liên tục, $g_n'(x) = -\sin x - \frac{1}{n} < 0$ (giảm ngặt), $g_n(0) = 1 > 0$, và $g_n\left(\frac{\pi}{2}\right) = -\frac{\pi}{2n} < 0$.
> 3. Theo IVT và tính đơn điệu ngặt, với mỗi $n \ge 1$ tồn tại duy nhất $a_n \in \left(0, \frac{\pi}{2}\right)$ sao cho $\cos a_n = \frac{a_n}{n}$.
> 4. Từ $0 < \cos a_n = \frac{a_n}{n} < \frac{\pi}{2n} \xrightarrow{n \to \infty} 0$, suy ra $\lim_{n \to \infty} \cos a_n = 0$.
> 5. Vì $a_n \in \left(0, \frac{\pi}{2}\right)$ và $\arccos$ liên tục trên $[0, 1]$, ta kết luận $\lim_{n \to \infty} a_n = \frac{\pi}{2}$.
>
---

### Bài 5 (GT 2026 Tuần 6 — Bài 7)
**Đề bài**: Xét dãy số thực $\{c_n\}$ có $c_1 < 0$, và với $n \ge 1$ thì $c_{n+1}$ là nghiệm thực nhỏ nhất của đa thức:
$$ P_n(x) = x^{2n} + c_1 x^{2n-2} + c_2 x^{2n-4} + \dots + c_{n-1} x^2 + c_n. $$
Chứng minh rằng dãy $\{c_n\}$ luôn xác định và là dãy giảm ngặt khi $n \ge 2$.

> [!hint]- Hướng dẫn
> 1. Với $n = 1$: $P_1(x) = x^2 + c_1$. Vì $c_1 < 0$, $P_1$ có hai nghiệm $\pm \sqrt{-c_1}$, nên nghiệm nhỏ nhất $c_2 = -\sqrt{-c_1} < 0$.
> 2. Quy nạp chứng minh $c_n < 0$ với mọi $n \ge 1$: giả sử $c_1, \dots, c_n$ xác định và $c_n < 0$. Khi đó $P_n(0) = c_n < 0$ và $\lim_{x \to -\infty} P_n(x) = +\infty$. Theo IVT, $P_n$ luôn có nghiệm thực âm, và vì $P_n$ là đa thức (có hữu hạn nghiệm) nên nghiệm thực nhỏ nhất $c_{n+1} < 0$ luôn xác định.
> 3. So sánh $c_{n+1}$ với $c_n$ ($n \ge 2$):
>    - Ta có quan hệ đệ quy giữa hai đa thức liên tiếp: $P_n(x) = x^2 P_{n-1}(x) + c_n$.
>    - Vì $c_n$ là nghiệm của $P_{n-1}$ nên $P_{n-1}(c_n) = 0 \implies P_n(c_n) = c_n^2 \cdot 0 + c_n = c_n < 0$.
>    - Mặt khác $\lim_{x \to -\infty} P_n(x) = +\infty$, nên theo IVT tồn tại nghiệm $r < c_n$ của $P_n$.
>    - Vì $c_{n+1}$ là nghiệm **nhỏ nhất** của $P_n$, suy ra $c_{n+1} \le r < c_n$. Vậy $(c_n)_{n \ge 2}$ giảm ngặt!
>
---

### Bài 6 (OLP 2022 GT B.1)
**Đề bài**: Cho dãy số $(u_n)_{n=1}^\infty$ được xác định bởi:
$$ u_n = \sum_{k=1}^n \frac{1}{k!} = \frac{1}{1!} + \frac{1}{2!} + \dots + \frac{1}{n!} \quad (\forall n \ge 1). $$
- **(a)** Tìm tất cả các số nguyên dương $n$ sao cho $u_n > \frac{3}{2}$.
- **(b)** Chứng minh rằng dãy số $(u_n)_{n=1}^\infty$ hội tụ.

> [!hint]- Hướng dẫn
> 1. **(a)**: Tính trực tiếp: $u_1 = 1$, $u_2 = 1 + \frac{1}{2} = \frac{3}{2}$, $u_3 = \frac{5}{3} > \frac{3}{2}$. Vì $u_{n+1} - u_n = \frac{1}{(n+1)!} > 0$, $(u_n)$ tăng ngặt nên $u_n > \frac{3}{2} \iff n \ge 3$.
> 2. **(b)**: Với mọi $k \ge 2$, ta có $k! \ge 2^{k-1}$, nên:
>    $$ u_n \le 1 + \sum_{k=2}^n \frac{1}{2^{k-1}} = 1 + 1 - \frac{1}{2^{n-1}} < 2. $$
>    Dãy $(u_n)$ tăng ngặt và bị chặn trên bởi $2$ nên hội tụ (về $e - 1$).
>
---

### Bài 7 (OLP 2023 GT A.1 / B.1)
**Đề bài**: Cho dãy số $(u_n)_{n=1}^\infty$ xác định bởi:
$$ u_n = \left(1 + \frac{1}{4}\right)\left(1 + \frac{1}{4^2}\right)\cdots\left(1 + \frac{1}{4^n}\right) \quad (\forall n \ge 1). $$
- **(a)** Tìm tất cả các số nguyên dương $n$ sao cho $u_n > \frac{5}{4}$.
- **(b)** Chứng minh rằng $u_n \le 2023$ với mọi số nguyên dương $n$.
- **(c)** Chứng minh rằng dãy số $(u_n)_{n=1}^\infty$ hội tụ.

> [!hint]- Hướng dẫn
> 1. **(a)**: Vì $u_{n+1} = u_n \left(1 + \frac{1}{4^{n+1}}\right) > u_n > 0$ và $u_1 = \frac{5}{4}$, suy ra $u_n > \frac{5}{4} \iff n \ge 2$.
> 2. **(b)**: Dùng bất đẳng thức cơ bản $\ln(1 + x) < x$ ($\forall x > 0$):
>    $$ \ln u_n = \sum_{k=1}^n \ln\left(1 + \frac{1}{4^k}\right) < \sum_{k=1}^n \frac{1}{4^k} = \frac{1}{3}\left(1 - \frac{1}{4^n}\right) < 1 \implies u_n < e < 2023. $$
> 3. **(c)**: Dãy $(u_n)$ tăng ngặt và bị chặn trên bởi $2023$ nên hội tụ.
>
---

### Bài 8 (OLP 2019 GT A.1)
**Đề bài**: Cho $(x_n)_{n=1}^\infty$ là dãy số được xác định bởi các điều kiện:
$$ x_1 = 2019, \qquad x_{n+1} = \ln(1 + x_n) - \frac{2x_n}{2 + x_n} \quad (\forall n \ge 1). $$
- **(1)** Chứng minh rằng $(x_n)_{n=1}^\infty$ là một dãy số không âm.
- **(2)** Chứng minh rằng tồn tại số thực $c \in (0, 1)$ sao cho $|x_{n+1} - x_n| \le c |x_n - x_{n-1}|$ với mọi $n \ge 2$.
- **(3)** Chứng minh rằng dãy $(x_n)_{n=1}^\infty$ có giới hạn hữu hạn. Tìm giới hạn đó.

> [!hint]- Hướng dẫn
> 1. **(1)**: Xét $f(x) = \ln(1 + x) - \frac{2x}{2 + x}$ trên $[0, +\infty)$. Ta có $f(0) = 0$ và:
>    $$ f'(x) = \frac{1}{1 + x} - \frac{4}{(2 + x)^2} = \frac{x^2}{(1 + x)(2 + x)^2} \ge 0 \quad (\forall x \ge 0). $$
>    Do đó $f(x) \ge f(0) = 0$ với mọi $x \ge 0 \implies x_n \ge 0$ với mọi $n \ge 1$.
> 2. **(2)**: Xét $f'(x) = \frac{x^2}{(1 + x)(2 + x)^2}$ trên $[0, +\infty)$: dễ thấy $1 + x > x$ và $(2 + x)^2 > 4x$, nên với $x > 0$:
>    $$ 0 \le f'(x) < \frac{x^2}{x \cdot 4x} = \frac{1}{4} \quad (\forall x \ge 0). $$
>    Theo Định lý Lagrange, $|x_{n+1} - x_n| = |f(x_n) - f(x_{n-1})| \le \frac{1}{4} |x_n - x_{n-1}|$ (chọn $c = \frac{1}{4} \in (0, 1)$).
> 3. **(3)**: Từ $|x_{n+1} - x_n| \le \left(\frac{1}{4}\right)^{n-1} |x_2 - x_1|$, $(x_n)$ là dãy Cauchy nên hội tụ về $L \ge 0$ thỏa $f(L) = L \iff \ln(1 + L) - \frac{2L}{2 + L} = L$. Vì $f'(x) \le \frac{1}{4} < 1$, hàm $g(x) = f(x) - x$ giảm ngặt trên $[0, +\infty)$ với $g(0) = 0$, suy ra nghiệm duy nhất $L = 0$.
>
---

### Bài 9 (Tuyển chọn OLP — Dãy phân tuyến tính nghịch biến)
**Đề bài**: Cho dãy số $(x_n)_{n=1}^\infty$ xác định bởi $x_1 = 2$ và $x_{n+1} = \frac{2}{1 + x_n}$ với mọi $n \ge 1$. Tìm $\lim_{n\to\infty} x_n$.

> [!hint]- Hướng dẫn
> - **Cách 1 (Dãy con chẵn-lẻ)**:
>   - Dễ thấy $x_n > 0$ và $f(x) = \frac{2}{1 + x}$ nghịch biến trên $(0, +\infty)$, nên $g(x) = f(f(x)) = \frac{2(1+x)}{3+x}$ đồng biến trên $(0, +\infty)$.
>   - Tính các số hạng đầu: $x_1 = 2, x_2 = \frac{2}{3}, x_3 = \frac{6}{5}, x_4 = \frac{10}{11}$.
>   - Vì $x_3 < x_1$, dãy con lẻ $(x_{2k-1})$ giảm bị chặn dưới bởi $0$ nên hội tụ về $L_1 \ge 0$; vì $x_4 > x_2$, dãy con chẵn $(x_{2k})$ tăng bị chặn trên bởi $2$ nên hội tụ về $L_2 > 0$.
>   - Cả $L_1, L_2$ đều là nghiệm không âm của $g(L) = L \iff \frac{2(1+L)}{3+L} = L \iff L^2 + L - 2 = 0 \implies L = 1$. Do đó $L_1 = L_2 = 1 \implies \lim_{n \to \infty} x_n = 1$.
> - **Cách 2 (Biến đổi phân tuyến tính — cực nhanh)**:
>   - Hai nghiệm của $x = \frac{2}{1+x}$ là $r_1 = 1, r_2 = -2$.
>   - Đặt $y_n = \frac{x_n - 1}{x_n + 2} \implies y_{n+1} = \frac{\frac{2}{1+x_n} - 1}{\frac{2}{1+x_n} + 2} = \frac{1 - x_n}{2 x_n + 4} = -\frac{1}{2} y_n \implies y_n = \left(-\frac{1}{2}\right)^{n-1} y_1 \to 0 \implies x_n \to 1$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, KACZOR–NOWAK & BERKELEY)

### Bài 11 (⭐⭐⭐ — Kaczor–Nowak): Dãy trung bình số học–hình học (AGM của Gauss)
**Đề bài**: Cho $0 < b_0 < a_0$ và định nghĩa $a_{n+1} = \frac{a_n + b_n}{2}$, $b_{n+1} = \sqrt{a_n b_n}$. Chứng minh hai dãy $\{a_n\}$ và $\{b_n\}$ cùng hội tụ về một giới hạn chung $M(a_0, b_0)$ với tốc độ hội tụ bậc hai.

> [!hint]- Hướng dẫn
> 1. Theo AM–GM, $b_n \le b_{n+1} \le a_{n+1} \le a_n$ với mọi $n \ge 0$, nên $\{a_n\}$ giảm bị chặn dưới và $\{b_n\}$ tăng bị chặn trên $\implies a_n \to A, b_n \to B$.
> 2. Chuyển qua giới hạn ở $a_{n+1} = \frac{a_n+b_n}{2}$ được $A = \frac{A+B}{2} \implies A = B$.
> 3. Tốc độ hội tụ bậc hai: $a_{n+1} - b_{n+1} = \frac{(\sqrt{a_n} - \sqrt{b_n})^2}{2} = \frac{(a_n - b_n)^2}{2(\sqrt{a_n} + \sqrt{b_n})^2} \le \frac{(a_n - b_n)^2}{8 b_0}$.

### Bài 12 (⭐⭐⭐ — Putnam): Dãy căn lồng nhau $x_{n+1} = \sqrt{c + x_n}$
**Đề bài**: Cho $c > 0$, $x_0 = 0$ và $x_{n+1} = \sqrt{c + x_n}$. Chứng minh $\{x_n\}$ hội tụ và tìm giới hạn theo $c$.

> [!hint]- Hướng dẫn
> 1. Đặt $L = \frac{1 + \sqrt{1 + 4c}}{2} > 0$ là nghiệm dương duy nhất của $L^2 = c + L$.
> 2. Quy nạp $0 \le x_n < L$: $x_{n+1} = \sqrt{c + x_n} < \sqrt{c + L} = L$.
> 3. Tính đơn điệu: $x_{n+1}^2 - x_n^2 = c + x_n - x_n^2 = (L - x_n)(x_n + L - 1) > 0$ (với $n \ge 1$), nên $\{x_n\}$ tăng ngặt bị chặn trên bởi $L$, hội tụ về nghiệm dương $L = \frac{1 + \sqrt{1 + 4c}}{2}$.

### Bài 13 (⭐⭐⭐⭐ — Putnam 1990 / Kaczor–Nowak): Dãy truy hồi bậc 2 phi tuyến $x_{n+1} = \frac{1 + x_n}{x_{n-1}}$ (chu kỳ 5)
**Đề bài**: Cho $x_1, x_2 > 0$ và $x_{n+1} = \frac{1 + x_n}{x_{n-1}}$ với mọi $n \ge 2$. Chứng minh dãy $\{x_n\}$ tuần hoàn với chu kỳ $5$.

> [!hint]- Hướng dẫn
> 1. Tính trực tiếp các số hạng đầu theo $a = x_1, b = x_2$:
> - $x_3 = \frac{1+b}{a}$;
> - $x_4 = \frac{1 + (1+b)/a}{b} = \frac{a + b + 1}{ab}$;
> - $x_5 = \frac{1 + (a+b+1)/(ab)}{(1+b)/a} = \frac{(a+1)(b+1)}{b(1+b)} = \frac{a + 1}{b}$;
> - $x_6 = \frac{1 + (a+1)/b}{(a+b+1)/(ab)} = a = x_1$, và $x_7 = \frac{1+a}{(a+1)/b} = b = x_2$.
> 2. Vậy $x_{n+5} = x_n$ với mọi $n \ge 1$ (đây là chu trình Lyness nổi tiếng).

### Bài 14 (⭐⭐⭐⭐ — IMC 2015 / Putnam): Dãy $x_{n+1} = x_n + \frac{x_n^2}{n^2}$ có hội tụ không?
**Đề bài**: Cho $x_1 = \frac{1}{2}$ và $x_{n+1} = x_n + \frac{x_n^2}{n^2}$ ($n \ge 1$). Chứng minh dãy $\{x_n\}$ bị chặn trên (và do đó hội tụ).

> [!hint]- Hướng dẫn
> 1. Dãy dương tăng ngặt. Chia hai vế cho $x_n x_{n+1}$:
> $$\frac{1}{x_n} - \frac{1}{x_{n+1}} = \frac{x_{n+1} - x_n}{x_n x_{n+1}} = \frac{x_n}{n^2 x_{n+1}} < \frac{1}{n^2}.$$
> 2. Lấy tổng từ $k = 1$ đến $n - 1$:
> $$\frac{1}{x_1} - \frac{1}{x_n} < \sum_{k=1}^{n-1} \frac{1}{k^2} < \frac{\pi^2}{6} \approx 1.645 < 2 = \frac{1}{x_1}.$$
> 3. Do đó $\frac{1}{x_n} > 2 - \frac{\pi^2}{6} > 0 \implies x_n < \frac{6}{12 - \pi^2}$ với mọi $n$, suy ra $\{x_n\}$ hội tụ!

### Bài 15 (⭐⭐⭐⭐ — Berkeley / Kaczor–Nowak): Định lý dãy dưới cộng tính (Fekete's Lemma)
**Đề bài**: Cho dãy thực $\{a_n\}_{n \ge 1}$ thỏa mãn tính dưới cộng tính $a_{m+n} \le a_m + a_n$ với mọi $m, n \ge 1$. Chứng minh $\lim_{n \to \infty} \frac{a_n}{n}$ tồn tại và bằng $\inf_{n \ge 1} \frac{a_n}{n} \in [-\infty, +\infty)$.

> [!hint]- Hướng dẫn
> 1. Đặt $L = \inf_{k \ge 1} \frac{a_k}{k}$. Cố định $k \ge 1$ bất kỳ. Với mọi $n > k$, chia có dư $n = qk + r$ ($0 \le r < k$).
> 2. Áp dụng tính dưới cộng tính: $a_n = a_{qk + r} \le q a_k + a_r$ (quy ước $a_0 = 0$).
> 3. Chia hai vế cho $n = qk + r$: $\frac{a_n}{n} \le \frac{qk}{qk+r}\frac{a_k}{k} + \frac{a_r}{n}$. Cho $n \to \infty$ (giữ nguyên $k$, nên $a_r$ bị chặn): $\limsup_{n\to\infty} \frac{a_n}{n} \le \frac{a_k}{k}$.
> 4. Lấy $\inf$ theo $k \ge 1$ được $\limsup \frac{a_n}{n} \le L \le \liminf \frac{a_n}{n} \implies \lim_{n\to\infty} \frac{a_n}{n} = L$.


### Bài 16 (⭐⭐⭐ — Vở OLP 2026 (P1-C4)): Dãy truy hồi $a_{n+1} = \frac{a_n^2}{a_n^2 - a_n + 1}$ và tổng chuỗi $\sum a_k$
**Đề bài**: Cho dãy số $\{a_n\}$ với $a_1 \in (0, 1)$ thỏa mãn $a_{n+1} = \dfrac{a_n^2}{a_n^2 - a_n + 1}$. Chứng minh $\{a_n\}$ giảm, tìm $\lim_{n\to\infty} a_n$ và tính $\lim_{n\to\infty} \sum_{k=1}^n a_k$.

> [!hint]- Hướng dẫn
> 1. Quy nạp $0 < a_n < 1$. Ta có $a_{n+1} - a_n = \frac{-a_n(1-a_n)^2}{a_n^2 - a_n + 1} < 0$ nên $\{a_n\}$ giảm, bị chặn dưới bởi $0$, suy ra $\lim a_n = L \in [0, 1)$ thỏa $L = \frac{L^2}{L^2-L+1} \implies L = 0$.
> 2. Biến đổi sai phân rút gọn:
>    $$1 - a_{n+1} = \frac{1 - a_n}{a_n^2 - a_n + 1} \implies \frac{a_{n+1}}{1 - a_{n+1}} = \frac{a_n^2}{1 - a_n} = \frac{a_n}{1 - a_n} - a_n.$$
> 3. Suy ra $a_n = \frac{a_n}{1 - a_n} - \frac{a_{n+1}}{1 - a_{n+1}}$, nên $\sum_{k=1}^n a_k = \frac{a_1}{1 - a_1} - \frac{a_{n+1}}{1 - a_{n+1}} \to \frac{a_1}{1 - a_1}$.

### Bài 17 (⭐⭐⭐ — Vở OLP 2026 (P1-C10)): Dãy tăng nhanh $u_{n+1} = \frac{u_n^2(u_{n-1}+1)}{u_{n-1}}$ và giới hạn tổng
**Đề bài**: Cho dãy $\{u_n\}$ xác định bởi $u_1 = u_2 = 1$ và $u_{n+1} = \dfrac{u_n^2(u_{n-1}+1)}{u_{n-1}}$ với mọi $n \ge 2$. Tìm $\lim_{n\to\infty} \dfrac{u_n}{u_{n+1}}$ và $\lim_{n\to\infty} \dfrac{(u_1 + u_2 + \dots + u_n)u_n}{2u_{n+1} + 1}$.

> [!hint]- Hướng dẫn
> 1. Dễ thấy $u_n \ge 1$ và $u_{n+1} = u_n^2\left(1 + \frac{1}{u_{n-1}}\right) > u_n^2$, do đó $u_n \to +\infty$ rất nhanh (với $n \ge 3$ thì $u_n \ge 2^{2^{n-3}}$).
> 2. Suy ra $\frac{u_n}{u_{n+1}} = \frac{1}{u_n(1 + 1/u_{n-1})} \to 0$.
> 3. Áp dụng định lý Stolz–Cesàro cho $\frac{u_1 + \dots + u_n}{u_n}$: ta có $\frac{u_n}{u_n - u_{n-1}} = \frac{1}{1 - u_{n-1}/u_n} \to 1$, nên $\lim \frac{u_1 + \dots + u_n}{u_n} = 1$.
> 4. Chia tử và mẫu cho $u_n^2$:
>    $$\frac{(u_1 + \dots + u_n)u_n}{2u_{n+1} + 1} = \frac{(u_1 + \dots + u_n)/u_n}{2(1 + 1/u_{n-1}) + 1/u_n^2} \to \frac{1}{2 \cdot 1 + 0} = \frac{1}{2}.$$

### Bài 18 (⭐⭐⭐⭐ — Vở OLP 2026 (P1-C17)): Dãy căn lồng nhau $b_n = 2 + \sqrt{b_{n-1}} - 2\sqrt{1 + \sqrt{b_{n-1}}}$ và $\sum 2^k b_k$
**Đề bài**: Cho dãy số dương $\{b_n\}_{n=0}^\infty$ xác định bởi $b_0 = 1$ và $b_n = 2 + \sqrt{b_{n-1}} - 2\sqrt{1 + \sqrt{b_{n-1}}}$ ($\forall n \ge 1$). Đặt $S_n = \sum_{k=0}^n 2^k b_k$. Tính $\lim_{n\to\infty} S_n$.

> [!hint]- Hướng dẫn
> 1. Nhận xét hằng đẳng thức: $b_n = \left(\sqrt{1 + \sqrt{b_{n-1}}} - 1\right)^2 \implies 1 + \sqrt{b_n} = \left(1 + \sqrt{b_{n-1}}\right)^{1/2}$.
> 2. Quy nạp theo $n$: $1 + \sqrt{b_n} = (1 + \sqrt{b_0})^{1/2^n} = 2^{1/2^n} \implies \sqrt{b_n} = 2^{1/2^n} - 1$.
> 3. Mặt khác $(1 + \sqrt{b_n})^2 = 1 + \sqrt{b_{n-1}} \implies b_n = \sqrt{b_{n-1}} - 2\sqrt{b_n}$, nhân với $2^n$ được sai phân rút gọn $2^n b_n = 2^n\sqrt{b_{n-1}} - 2^{n+1}\sqrt{b_n}$.
> 4. Cộng từ $k=1$ đến $n$ rồi cộng $b_0 = 1$: $S_n = 3 - 2^{n+1}\sqrt{b_n} = 3 - 2 \cdot \frac{2^{1/2^n} - 1}{1/2^n} \to 3 - 2\ln 2$.

## 3. BẢNG PHÂN TÍCH SAI LẦM

| STT | Lỗi sai thường gặp | Nguyên nhân gốc rễ | Cách khắc phục |
|---|---|---|---|
| 1 | Chỉ kiểm tra $x_2 < x_1$ rồi kết luận dãy giảm dù $f$ nghịch biến | Không xét dấu $f'(x)$ | Luôn tính $f'(x)$ trước: $f' \ge 0$ mới dùng $x_2 - x_1$; $f' \le 0$ phải tách chẵn-lẻ |
| 2 | Giải $f(f(L)) = L$ nhưng bỏ sót chu kỳ bậc 2 ($L_1 \ne L_2$) | Tưởng $f(f(x))=x$ luôn tương đương $f(x)=x$ | Bắt buộc giải đầy đủ $f(f(x)) - x = 0$ và chia cho nhân tử $f(x) - x$ |
| 3 | Ở bài dãy nghiệm $P_n(x_n)=0$, cố tìm nghiệm tường minh | Quên dùng định lý IVT so sánh $P_{n+1}(x_n)$ | Thay ngay $x_n$ vào $P_{n+1}$ nhờ quan hệ đệ quy giữa $P_n$ và $P_{n-1}$ |

---

## 4. TIẾN ĐỘ LUYỆN TẬP (PROGRESS TRACKING)

- [ ] Làm trơn tru bài truy hồi bậc 3 (Bài 2) và bài tổng tích lũy (Bài 3)
- [ ] Làm độc lập bài dãy nghiệm đa thức (Bài 5)
- [ ] Đối chiếu lời giải chính thức OLP 2019, 2022 & 2023 trong Kỷ yếu
