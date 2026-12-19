---
title: "[Pattern] Chuỗi Fourier - Hệ số, Sự hội tụ, Đẳng thức Parseval & Nhân Dirichlet/Fejér"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/chuoi-ham
aliases:
  - "[Pattern] Chuỗi Fourier"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Fourier-Series]]"
  - "[[Pattern-GT-Fourier-Analysis]]"
priority: advanced
study_status: todo
---

# 📐 CHUỖI FOURIER (FOURIER SERIES) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững phương pháp tính hệ số Fourier dạng thực và dạng phức, các định lý hội tụ điểm (Dirichlet-Jordan), hội tụ đều (Dini, hàm liên tục khả vi từng khúc), hội tụ trung bình bình phương $L^2$, đẳng thức Parseval và ứng dụng tính tổng chuỗi số vô hạn, nhân Dirichlet, nhân Fejér và hiện tượng Gibbs. Pattern **kinh điển, thường xuyên ra đề trong OLP** (Kỷ yếu 2023, 2022, 2020, 2018, GT 2026 Tuần 6).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Chuỗi Fourier, hệ số Fourier ($a_0, a_n, b_n, c_n$), mở rộng tuần hoàn chu kỳ $2\pi$ hoặc $2L$, hàm chẵn/hàm lẻ, chuỗi côsin Fourier, chuỗi sin Fourier, đẳng thức Parseval, nhân Dirichlet ($D_n$), nhân Fejér ($F_n$), tổng Cesàro, bổ đề Riemann-Lebesgue, hiện tượng Gibbs (Gibbs phenomenon), bài toán Basel ($\sum \frac{1}{n^2}$).
- **Điều kiện nền tảng**: Hàm $f$ khả tích trên đoạn $[-\pi, \pi]$ (hoặc $[-L, L]$), tuần hoàn chu kỳ $2\pi$.
- **Dạng toán OLP thường gặp**:
  - Khai triển chuỗi Fourier của các hàm cụ thể: $f(x) = x, x^2, |x|, |x|^\alpha, e^{ax}, \cos(ax)$
  - Ứng dụng đẳng thức Parseval hoặc thế các điểm đặc biệt ($x = 0, \pi, \pi/2$) để tính tổng các chuỗi số nổi tiếng: $\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$, $\sum_{n=1}^\infty \frac{1}{n^4} = \frac{\pi^4}{90}$, $\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12}$
  - Xét sự hội tụ điểm tại các điểm gián đoạn bước nhảy (Định lý Dirichlet: tiến về trung bình cộng giới hạn trái và phải $\frac{f(x^+) + f(x^-)}{2}$)
  - Xét sự hội tụ đều của chuỗi Fourier (tiêu chuẩn Weierstrass kết hợp đạo hàm bị chặn)
  - Sử dụng nhân Fejér và tính xấp xỉ liên tục của tổng Cesàro

---


> [!info] Minh họa trực quan
> ![[viz_olp_gibbs_phenomenon.png]]
> *Hiện tượng Gibbs (~9% bước nhảy) tại điểm gián đoạn của chuỗi Fourier sóng vuông*

## 2. CÁC ĐỊNH LÝ VÀ CÔNG THỨC CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Hệ số Fourier và Khai triển Dạng thực / Dạng phức
Cho hàm $f(x)$ khả tích Lebesgue trên $[-\pi, \pi]$ và tuần hoàn chu kỳ $2\pi$.

**Dạng lượng giác thực**:
$$ f(x) \sim \frac{a_0}{2} + \sum_{n=1}^\infty \left( a_n \cos(nx) + b_n \sin(nx) \right) $$
trong đó các hệ số Fourier được tính bởi:
$$ a_0 = \frac{1}{\pi} \int_{-\pi}^\pi f(x) dx $$
$$ a_n = \frac{1}{\pi} \int_{-\pi}^\pi f(x) \cos(nx) dx \quad (n \ge 1) $$
$$ b_n = \frac{1}{\pi} \int_{-\pi}^\pi f(x) \sin(nx) dx \quad (n \ge 1) $$

**Trường hợp hàm có tính đối xứng**:
- Nếu $f$ là **hàm chẵn**: $b_n = 0 \ \forall n \ge 1$, $a_n = \frac{2}{\pi} \int_0^\pi f(x) \cos(nx) dx$ (Chuỗi côsin).
- Nếu $f$ là **hàm lẻ**: $a_n = 0 \ \forall n \ge 0$, $b_n = \frac{2}{\pi} \int_0^\pi f(x) \sin(nx) dx$ (Chuỗi sin).

**Dạng số phức**:
$$ f(x) \sim \sum_{n=-\infty}^\infty c_n e^{inx}, \qquad c_n = \frac{1}{2\pi} \int_{-\pi}^\pi f(x) e^{-inx} dx \quad (n \in \mathbb{Z}) $$
Mối liên hệ giữa hai dạng:
$$ c_0 = \frac{a_0}{2}, \qquad c_n = \frac{a_n - i b_n}{2}, \qquad c_{-n} = \frac{a_n + i b_n}{2} \quad (n \ge 1) $$

**Chu kỳ tổng quát $2L$ (trên đoạn $[-L, L]$)**:
$$ f(x) \sim \frac{a_0}{2} + \sum_{n=1}^\infty \left[ a_n \cos\left( \frac{n\pi x}{L} \right) + b_n \sin\left( \frac{n\pi x}{L} \right) \right] $$
với $a_n = \frac{1}{L} \int_{-L}^L f(x) \cos\left(\frac{n\pi x}{L}\right) dx$ và $b_n = \frac{1}{L} \int_{-L}^L f(x) \sin\left(\frac{n\pi x}{L}\right) dx$.

### 2.2. Các Định lý Hội tụ Cốt lõi

| Loại hội tụ | Định lý / Tiêu chuẩn | Điều kiện của hàm $f$ | Kết luận |
|-------------|----------------------|-----------------------|----------|
| **Hội tụ điểm** | **Định lý Dirichlet** | $f$ khả vi từng khúc (hoặc có biến phân hữu hạn) | Tại mọi $x$: $\lim_{N \to \infty} S_N(f, x) = \frac{f(x^+) + f(x^-)}{2}$ |
| **Hội tụ đều** | **Tiêu chuẩn Dini / $C^1$** | $f$ liên tục, tuần hoàn $2\pi$ và khả vi từng khúc | Chuỗi Fourier hội tụ đều về $f(x)$ trên toàn $\mathbb{R}$ |
| **Hội tụ $L^2$** | **Định lý Riesz-Fischer** | $f \in L^2([-\pi, \pi])$ | $\lim_{N \to \infty} \|S_N(f) - f\|_{L^2} = 0$ |
| **Hội tụ Cesàro** | **Định lý Fejér** | $f$ liên tục và tuần hoàn $2\pi$ | Trung bình Cesàro $\sigma_N(f) \rightrightarrows f$ hội tụ đều |

### 2.3. Đẳng thức Parseval (Công cụ vàng tính tổng chuỗi số)
> [!theorem] **Đẳng thức Parseval (Parseval's Identity)**
> Nếu $f \in L^2([-\pi, \pi])$ thì:
> $$ \frac{1}{\pi} \int_{-\pi}^\pi |f(x)|^2 dx = \frac{a_0^2}{2} + \sum_{n=1}^\infty (a_n^2 + b_n^2) = 2 \sum_{n=-\infty}^\infty |c_n|^2 $$
> Đối với hai hàm $f, g \in L^2$:
> $$ \frac{1}{\pi} \int_{-\pi}^\pi f(x) \overline{g(x)} dx = \frac{a_0 \overline{\alpha}_0}{2} + \sum_{n=1}^\infty (a_n \overline{\alpha}_n + b_n \overline{\beta}_n) $$

### 2.4. Nhân Dirichlet và Nhân Fejér

**Nhân Dirichlet**:
$$ D_N(t) = \frac{1}{2} + \sum_{n=1}^N \cos(nt) = \frac{\sin\left(\left(N + \frac{1}{2}\right)t\right)}{2\sin\left(\frac{t}{2}\right)} $$
Tổng riêng Fourier: $S_N(f, x) = \frac{1}{\pi} \int_{-\pi}^\pi f(x - t) D_N(t) dt = (f * D_N)(x)$.
- Tính chất: $\frac{1}{\pi} \int_{-\pi}^\pi D_N(t) dt = 1$.
- Cảnh báo: Nhân Dirichlet **không dương**, và $\int_{-\pi}^\pi |D_N(t)| dt \sim \frac{4}{\pi^2} \ln N \to \infty$ (hằng số Lebesgue). Đây là nguyên nhân chuỗi Fourier của hàm liên tục có thể phân kỳ tại một số điểm!

**Nhân Fejér (Trung bình Cesàro)**:
$$ F_N(t) = \frac{1}{N+1} \sum_{n=0}^N D_n(t) = \frac{1}{2(N+1)} \frac{\sin^2\left(\frac{(N+1)t}{2}\right)}{\sin^2\left(\frac{t}{2}\right)} $$
- Tính chất then chốt: $F_N(t) \ge 0$ (nhân **không âm**), và $\frac{1}{\pi} \int_{-\pi}^\pi F_N(t) dt = 1$.
- Do nhân Fejér là một xấp xỉ đồng nhất tốt (good kernel), trung bình Cesàro $\sigma_N(f, x) = (f * F_N)(x)$ luôn hội tụ đều về $f(x)$ với mọi hàm liên tục $f$.

### 2.5. Hiện tượng Gibbs (Gibbs Phenomenon)
Tại các điểm gián đoạn bước nhảy của hàm khả vi từng khúc, đồ thị của các tổng riêng Fourier $S_N(f, x)$ luôn vọt quá bước nhảy một lượng xấp xỉ **$8.95\%$** (khoảng $\frac{1}{\pi} \int_0^\pi \frac{\sin t}{t} dt - \frac{1}{2} \approx 0.089490$) dù $N$ có lớn đến đâu chăng nữa.

---

## 3. BẢNG HỆ SỐ FOURIER CỦA CÁC HÀM KINH ĐIỂN (PHẢI NHỚ)

| Hàm số trên $[-\pi, \pi]$ | Khai triển chuỗi Fourier | Điểm đặc biệt & Ứng dụng tính tổng chuỗi |
|---------------------------|---------------------------|------------------------------------------|
| $f(x) = x$ (Hàm lẻ) | $2 \sum_{n=1}^\infty \frac{(-1)^{n+1}}{n} \sin(nx)$ | Tại $x = \frac{\pi}{2}$: $\sum_{k=0}^\infty \frac{(-1)^k}{2k+1} = \frac{\pi}{4}$ (Chuỗi Leibniz) |
| $f(x) = x^2$ (Hàm chẵn) | $\frac{\pi^2}{3} + 4 \sum_{n=1}^\infty \frac{(-1)^n}{n^2} \cos(nx)$ | Tại $x = \pi$: $\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$<br>Tại $x = 0$: $\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12}$<br>Parseval: $\sum_{n=1}^\infty \frac{1}{n^4} = \frac{\pi^4}{90}$ |
| $f(x) = \vert x\vert$ (Hàm chẵn) | $\frac{\pi}{2} - \frac{4}{\pi} \sum_{k=1}^\infty \frac{\cos((2k-1)x)}{(2k-1)^2}$ | Tại $x = 0$: $\sum_{k=1}^\infty \frac{1}{(2k-1)^2} = \frac{\pi^2}{8}$ |
| $f(x) = \text{sgn}(x)$ (Xung vuông) | $\frac{4}{\pi} \sum_{k=1}^\infty \frac{\sin((2k-1)x)}{2k-1}$ | Minh họa kinh điển của Hiện tượng Gibbs |
| $f(x) = \cos(\alpha x)$ ($\alpha \notin \mathbb{Z}$) | $\frac{\sin(\alpha\pi)}{\alpha\pi} + \frac{2\alpha\sin(\alpha\pi)}{\pi} \sum_{n=1}^\infty \frac{(-1)^n}{\alpha^2 - n^2} \cos(nx)$ | Tại $x = \pi$: $\pi \cot(\alpha\pi) = \frac{1}{\alpha} + \sum_{n=1}^\infty \frac{2\alpha}{\alpha^2 - n^2}$ (Euler cotangent) |

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính chuỗi Fourier và bài toán Basel
> **Đề bài**:
> 1. Khai triển Fourier của hàm $f(x) = x^2$ trên đoạn $[-\pi, \pi]$ và mở rộng tuần hoàn chu kỳ $2\pi$.
> 2. Tính các tổng chuỗi: $S_1 = \sum_{n=1}^\infty \frac{1}{n^2}$, $S_2 = \sum_{n=1}^\infty \frac{(-1)^{n+1}}{n^2}$, $S_3 = \sum_{n=1}^\infty \frac{1}{n^4}$.
> 
> **Lời giải**:
> 1. Vì $f(x) = x^2$ là hàm chẵn trên $[-\pi, \pi]$:
>    - $b_n = 0$ với mọi $n \ge 1$.
>    - $a_0 = \frac{2}{\pi} \int_0^\pi x^2 dx = \frac{2}{\pi} \left[ \frac{x^3}{3} \right]_0^\pi = \frac{2\pi^2}{3}$.
>    - Với $n \ge 1$, dùng tích phân từng phần 2 lần:
>      $$ a_n = \frac{2}{\pi} \int_0^\pi x^2 \cos(nx) dx = \frac{2}{\pi} \left( \left[ x^2 \frac{\sin(nx)}{n} \right]_0^\pi - \frac{2}{n} \int_0^\pi x \sin(nx) dx \right) $$
>      $$ = -\frac{4}{n\pi} \left( \left[ -x \frac{\cos(nx)}{n} \right]_0^\pi + \frac{1}{n} \int_0^\pi \cos(nx) dx \right) = -\frac{4}{n\pi} \left( -\frac{\pi (-1)^n}{n} + 0 \right) = \frac{4(-1)^n}{n^2} $$
>    Khai triển chuỗi Fourier của $f(x)$:
>    $$ x^2 = \frac{a_0}{2} + \sum_{n=1}^\infty a_n \cos(nx) = \frac{\pi^2}{3} + 4 \sum_{n=1}^\infty \frac{(-1)^n}{n^2} \cos(nx) $$
> 
> 2. **Tính các tổng chuỗi**:
>    - Vì hàm $f(x) = x^2$ liên tục trên $[-\pi, \pi]$ và $f(-\pi) = f(\pi) = \pi^2$, chuỗi Fourier hội tụ đều về $f(x)$ trên toàn đoạn.
>    - Tại $x = \pi$:
>      $$ \pi^2 = \frac{\pi^2}{3} + 4 \sum_{n=1}^\infty \frac{(-1)^n}{n^2} \cos(n\pi) = \frac{\pi^2}{3} + 4 \sum_{n=1}^\infty \frac{(-1)^n (-1)^n}{n^2} = \frac{\pi^2}{3} + 4 \sum_{n=1}^\infty \frac{1}{n^2} $$
>      $$ \implies 4 \sum_{n=1}^\infty \frac{1}{n^2} = \pi^2 - \frac{\pi^2}{3} = \frac{2\pi^2}{3} \implies S_1 = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6} $$
>    - Tại $x = 0$:
>      $$ 0 = \frac{\pi^2}{3} + 4 \sum_{n=1}^\infty \frac{(-1)^n}{n^2} \cos(0) = \frac{\pi^2}{3} - 4 \sum_{n=1}^\infty \frac{(-1)^{n+1}}{n^2} $$
>      $$ \implies 4 S_2 = \frac{\pi^2}{3} \implies S_2 = \sum_{n=1}^\infty \frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12} $$
>    - Áp dụng đẳng thức Parseval:
>      $$ \frac{1}{\pi} \int_{-\pi}^\pi |f(x)|^2 dx = \frac{a_0^2}{2} + \sum_{n=1}^\infty a_n^2 $$
>      $$ \text{Vế trái} = \frac{2}{\pi} \int_0^\pi x^4 dx = \frac{2\pi^4}{5} $$
>      $$ \text{Vế phải} = \frac{1}{2} \left( \frac{2\pi^2}{3} \right)^2 + \sum_{n=1}^\infty \left( \frac{4(-1)^n}{n^2} \right)^2 = \frac{2\pi^4}{9} + 16 \sum_{n=1}^\infty \frac{1}{n^4} $$
>      Suy ra:
>      $$ 16 S_3 = \frac{2\pi^4}{5} - \frac{2\pi^4}{9} = \frac{8\pi^4}{45} \implies S_3 = \sum_{n=1}^\infty \frac{1}{n^4} = \frac{\pi^4}{90} $$

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Chuỗi Fourier**
> - ❌ **Quên chia đôi hệ số $a_0$**: Công thức chuỗi lượng giác là $\frac{a_0}{2} + \sum$, nếu viết $a_0 + \sum$ thì số hạng tự do bị nhân đôi!
> - ❌ **Hội tụ tại điểm gián đoạn**: Nhầm rằng chuỗi Fourier hội tụ về giá trị của hàm tại điểm gián đoạn. Thực tế nó hội tụ về trung bình cộng $\frac{f(x^+) + f(x^-)}{2}$.
> - ❌ **Nhầm lẫn cận tích phân khi chu kỳ khác $2\pi$**: Với chu kỳ $2L$, công thức chứa $\cos\left(\frac{n\pi x}{L}\right)$ và hệ số trước tích phân là $\frac{1}{L}$, không phải $\frac{1}{\pi}$!
> - ❌ **Đẳng thức Parseval**: Quên hệ số $\frac{a_0^2}{2}$ ở vế phải (hoặc viết nhầm thành $a_0^2$).

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số $f(x) = |x|$ trên $[-\pi, \pi]$ tuần hoàn chu kỳ $2\pi$. Tính chuỗi Fourier và suy ra tổng $\sum_{k=1}^\infty \frac{1}{(2k-1)^2}$.
> 
> **Lời giải**:
> 1. Hàm $f(x) = |x|$ là hàm chẵn trên $[-\pi, \pi]$, do đó $b_n = 0$ với mọi $n \ge 1$.
> 2. Tính hệ số $a_0$:
>    $$ a_0 = \frac{2}{\pi} \int_0^\pi x dx = \frac{2}{\pi} \left[ \frac{x^2}{2} \right]_0^\pi = \pi $$
> 3. Tính hệ số $a_n$ ($n \ge 1$):
>    $$ a_n = \frac{2}{\pi} \int_0^\pi x \cos(nx) dx = \frac{2}{\pi} \left( \left[ x \frac{\sin(nx)}{n} \right]_0^\pi - \frac{1}{n} \int_0^\pi \sin(nx) dx \right) $$
>    $$ = \frac{2}{\pi} \left[ \frac{\cos(nx)}{n^2} \right]_0^\pi = \frac{2}{\pi n^2} ((-1)^n - 1) $$
>    - Khi $n = 2k$ (chẵn): $a_{2k} = 0$.
>    - Khi $n = 2k - 1$ (lẻ): $a_{2k-1} = -\frac{4}{\pi (2k-1)^2}$.
> 4. Khai triển chuỗi Fourier:
>    $$ |x| = \frac{\pi}{2} - \frac{4}{\pi} \sum_{k=1}^\infty \frac{\cos((2k-1)x)}{(2k-1)^2} $$
> 5. Vì hàm $f(x) = |x|$ liên tục trên toàn $\mathbb{R}$, chuỗi Fourier hội tụ đều về $f(x)$ tại mọi điểm.
>    Thay $x = 0$ vào đẳng thức:
>    $$ 0 = \frac{\pi}{2} - \frac{4}{\pi} \sum_{k=1}^\infty \frac{1}{(2k-1)^2} \implies \sum_{k=1}^\infty \frac{1}{(2k-1)^2} = \frac{\pi^2}{8} $$

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Fourier-Series]]
- **File phân tích Fourier sâu**: [[Pattern-GT-Fourier-Analysis]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]