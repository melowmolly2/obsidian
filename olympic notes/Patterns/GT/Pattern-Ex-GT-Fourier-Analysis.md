---
title: "[Pattern-Ex] Phân tích Fourier - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/fourier
aliases:
  - "[Pattern-Ex] Phân tích Fourier"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Fourier-Analysis]]"
  - "[[Pattern-GT-Fourier-Series]]"
---

# 🎯 PHÂN TÍCH FOURIER - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Biến đổi Fourier OLP trong 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 5 | Biến đổi Fourier của hàm Poisson | *(Chưa có PDF: `Giải tích tuần 5 (Fourier).pdf`)* | 6 | ⭐⭐ | | | $\mathcal{F}\left[ \frac{1}{x^2+a^2} \right]$ qua định lý thặng dư |
| 2 | Kỷ yếu 2023 | Tích chập hai hàm mũ suy giảm | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=18\|OTSV2023_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Tính $(f * g)(x)$ và kiểm tra tính liên tục |
| 3 | Kỷ yếu 2022 | Đẳng thức Plancherel tính tích phân | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=12\|OTSV2022_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | $\int_{-\infty}^\infty \left( \frac{\sin x}{x} \right)^4 dx$ |
| 4 | Kỷ yếu 2019 | Giải phương trình đạo hàm riêng | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=18\|OTSV2019_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Phương trình truyền nhiệt nửa không gian |
| 5 | Kỷ yếu 2018 | Bổ đề Riemann-Lebesgue | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=16\|OTSV2018_Ky_yeu.pdf]] | 16 | ⭐⭐ | | | Giới hạn dao động nhanh $\lim_{\lambda \to \infty} \int f(x) \cos(\lambda x) dx$ |
| 6 | Giáo trình OLP | Biến đổi Fourier của hàm Gauss | Tuyển tập OLP | - | ⭐⭐ | | | Chứng minh $\mathcal{F}[e^{-\pi x^2}](\xi) = e^{-\pi \xi^2}$ qua ODE |
| 7 | Tuyển tập OLP | Nguyên lý bất định Heisenberg | Tuyển tập OLP | - | ⭐⭐⭐⭐ | | | Bất đẳng thức $\|x f\|_2 \|\xi \hat{f}\|_2 \ge \frac{1}{4\pi} \|f\|_2^2$ |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Biến đổi Fourier của hàm Poisson (GT 2026 Tuần 5)
**Đề bài**: Cho $a > 0$, tính biến đổi Fourier của hàm $f(x) = \frac{1}{x^2 + a^2}$.

> [!hint]- Hướng dẫn
> 1. Theo định nghĩa:
>    $$ \hat{f}(\xi) = \int_{-\infty}^\infty \frac{e^{-2\pi i x \xi}}{x^2 + a^2} dx $$
> 2. Vì $f(x)$ là hàm thực và chẵn, $\hat{f}(\xi)$ cũng là hàm thực và chẵn. Ta chỉ cần xét trường hợp $\xi > 0$.
> 3. Với $\xi > 0$, hàm số mũ $e^{-2\pi i z \xi} = e^{-2\pi i (x+iy)\xi} = e^{-2\pi i x \xi} e^{2\pi y \xi}$.
>    Để số mũ triệt tiêu khi $|z| \to \infty$, ta cần $y = \text{Im}(z) < 0$. Do đó, chọn contour nửa đường tròn ở nửa mặt phẳng **dưới** $\Gamma_R = [-R, R] \cup C_R^-$.
>    - Chiều đi của contour là cùng chiều kim đồng hồ, nên định lý thặng dư mang dấu âm:
>      $$ \oint_{\Gamma_R} \frac{e^{-2\pi i z \xi}}{z^2 + a^2} dz = -2\pi i \sum_{\text{Im}(z_k) < 0} \text{Res} $$
>    - Cực điểm duy nhất ở nửa mặt phẳng dưới là $z = -ia$.
>    - Thặng dư tại $z = -ia$:
>      $$ \text{Res}\left( \frac{e^{-2\pi i z \xi}}{(z-ia)(z+ia)}, -ia \right) = \left. \frac{e^{-2\pi i z \xi}}{2z} \right|_{z=-ia} = \frac{e^{-2\pi i (-ia)\xi}}{-2ia} = \frac{e^{-2\pi a \xi}}{-2ia} $$
>    - Theo định lý thặng dư:
>      $$ \hat{f}(\xi) = -2\pi i \left( \frac{e^{-2\pi a \xi}}{-2ia} \right) = \frac{\pi}{a} e^{-2\pi a \xi} $$
> 4. Tổng quát cho mọi $\xi \in \mathbb{R}$:
>    $$ \hat{f}(\xi) = \frac{\pi}{a} e^{-2\pi a |\xi|} $$

### Bài 2: Tích chập hai hàm mũ suy giảm (Kỷ yếu 2023)
**Đề bài**: Cho $f(x) = e^{-x} \mathbf{1}_{[0, \infty)}(x)$ và $g(x) = e^{-2x} \mathbf{1}_{[0, \infty)}(x)$. Tính $(f * g)(x)$.

> [!hint]- Hướng dẫn
> 1. Theo định nghĩa tích chập:
>    $$ (f * g)(x) = \int_{-\infty}^\infty f(y) g(x - y) dy = \int_{-\infty}^\infty e^{-y} \mathbf{1}_{[0, \infty)}(y) e^{-2(x-y)} \mathbf{1}_{[0, \infty)}(x - y) dy $$
> 2. Điều kiện hàm chỉ thị: $y \ge 0$ và $x - y \ge 0 \implies 0 \le y \le x$.
>    - Nếu $x < 0$: miền lấy tích phân là rỗng, $(f * g)(x) = 0$.
>    - Nếu $x \ge 0$:
>      $$ (f * g)(x) = \int_0^x e^{-y} e^{-2x + 2y} dy = e^{-2x} \int_0^x e^y dy = e^{-2x} (e^x - 1) = e^{-x} - e^{-2x} $$
> 3. Kết luận: $(f * g)(x) = (e^{-x} - e^{-2x}) \mathbf{1}_{[0, \infty)}(x)$.
>    Hàm kết quả là hàm liên tục trên $\mathbb{R}$ (tại $x=0$, giá trị là $1 - 1 = 0$).

### Bài 3: Tích phân Plancherel $\int_{-\infty}^\infty \frac{\sin^4 x}{x^4} dx$ (Kỷ yếu 2022)
**Đề bài**: Tính giá trị tích phân $I = \int_{-\infty}^\infty \frac{\sin^4 x}{x^4} dx$.

> [!hint]- Hướng dẫn
> 1. Đặt $g(x) = \frac{\sin^2 x}{x^2}$. Ta nhận thấy $I = \int_{-\infty}^\infty |g(x)|^2 dx$.
>    Theo định lý Plancherel, $I$ bằng chuẩn $L^2$ của ảnh Fourier của hàm sinc bình phương.
> 2. Ta đã biết: $\frac{\sin(\pi \xi)}{\pi \xi} = \mathcal{F}[\mathbf{1}_{[-1/2, 1/2]}](\xi)$.
>    Do đó hàm sinc bình phương chính là biến đổi Fourier của hàm xung tam giác (tích chập của hai hàm chữ nhật):
>    $$ T(x) = (\mathbf{1}_{[-1/2, 1/2]} * \mathbf{1}_{[-1/2, 1/2]})(x) = \begin{cases} 1 - |x| & \text{với } |x| \le 1 \\ 0 & \text{với } |x| > 1 \end{cases} $$
>    Khi đó $\mathcal{F}[T](\xi) = \left( \frac{\sin(\pi \xi)}{\pi \xi} \right)^2$.
> 3. Áp dụng đẳng thức Plancherel:
>    $$ \int_{-\infty}^\infty \left( \frac{\sin(\pi \xi)}{\pi \xi} \right)^4 d\xi = \int_{-\infty}^\infty |T(x)|^2 dx = \int_{-1}^1 (1 - |x|)^2 dx = 2 \int_0^1 (1 - x)^2 dx = 2 \left[ -\frac{(1-x)^3}{3} \right]_0^1 = \frac{2}{3} $$
> 4. Đổi biến số $u = \pi \xi \implies d\xi = \frac{du}{\pi}$:
>    $$ \int_{-\infty}^\infty \frac{\sin^4 u}{u^4} \frac{\pi^4}{\pi^4} \frac{du}{\pi} = \frac{1}{\pi} \int_{-\infty}^\infty \frac{\sin^4 u}{u^4} du = \frac{2}{3} $$
> 5. Do đó: $I = \int_{-\infty}^\infty \frac{\sin^4 x}{x^4} dx = \frac{2\pi}{3}$.

### Bài 6: Biến đổi Fourier của hàm Gauss qua ODE
**Đề bài**: Tính biến đổi Fourier của $f(x) = e^{-x^2/2}$ (chuẩn hóa $e^{-i x \xi}$).

> [!hint]- Hướng dẫn
> 1. Hàm $f(x)$ thỏa mãn phương trình vi phân: $f'(x) + x f(x) = 0$.
> 2. Lấy biến đổi Fourier hai vế của phương trình vi phân:
>    - $\mathcal{F}[f'](\xi) = i\xi \hat{f}(\xi)$
>    - $\mathcal{F}[x f(x)](\xi) = i \frac{d}{d\xi} \hat{f}(\xi)$
>    - Do đó: $i\xi \hat{f}(\xi) + i \hat{f}'(\xi) = 0 \implies \hat{f}'(\xi) + \xi \hat{f}(\xi) = 0$.
> 3. Đây chính là cùng phương trình vi phân mà hàm Gauss thỏa mãn!
>    Nghiệm tổng quát: $\hat{f}(\xi) = C e^{-\xi^2/2}$.
> 4. Xác định hằng số $C$:
>    $$ C = \hat{f}(0) = \int_{-\infty}^\infty f(x) dx = \int_{-\infty}^\infty e^{-x^2/2} dx = \sqrt{2\pi} $$
> 5. Kết luận: $\hat{f}(\xi) = \sqrt{2\pi} e^{-\xi^2/2}$. (Hàm Gauss là hàm riêng của toán tử Fourier).
>
---

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ lý thuyết cốt lõi | Kỹ năng tính toán |
|---------------|---------------------------|-------------------|
| **Tính biến đổi Fourier trực tiếp** | Tích phân thặng dư Cauchy | Chọn contour nửa mặt phẳng trên/dưới tùy dấu của tần số $\xi$ |
| **Tính tích phân $L^2$** | Đẳng cự Plancherel | Đưa hàm tích phân về dạng $\vert f\vert^2$ hoặc $f \cdot g$ của các hàm đã biết ảnh Fourier |
| **Tính tích chập $(f * g)$** | Định lý tích chập $\mathcal{F}(f*g) = \hat{f}\hat{g}$ | Tích phân đại số từng đoạn của hàm chỉ thị |
| **Giải phương trình đạo hàm riêng** | Biến đổi đạo hàm $\partial_x \to 2\pi i \xi$ | Khử đạo hàm không gian, biến PDE thành ODE |
| **Giới hạn dao động nhanh** | Bổ đề Riemann-Lebesgue | Xấp xỉ hàm bằng hàm bậc thang trơn |

---

## 4. TIẾN ĐỘ THỰC HÀNH (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |

---

## 5. PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | | | |
| 2 | | | |

---

## 6. MẪU BÀI GIẢI OLP CHUẨN MỰC

> **Bài toán**: Tính tích phân $I = \int_{-\infty}^\infty \frac{x^2}{(x^2+1)^2} dx$ bằng biến đổi Fourier và đẳng thức Plancherel.
> 
> **Lời giải**:
> 1. Xét hàm $f(x) = \frac{1}{x^2+1}$. Hàm $f \in L^2(\mathbb{R})$ và khả vi, có đạo hàm:
>    $$ f'(x) = -\frac{2x}{(x^2+1)^2} \implies \frac{x}{(x^2+1)^2} = -\frac{1}{2} f'(x) $$
> 2. Tích phân cần tính biểu diễn qua chuẩn $L^2$:
>    $$ I = \int_{-\infty}^\infty \left| \frac{x}{x^2+1} \right|^2 dx $$
>    Nhưng đơn giản hơn, ta dùng hàm $h(x) = \frac{x}{x^2+1}$.
>    Vì $h(x) = -i \frac{d}{dx} \dots$ tốt hơn là dùng $f(x) = \frac{1}{x^2+1}$ và $g(x) = \frac{x^2}{(x^2+1)^2}$.
>    Ta biểu diễn $I$ dưới dạng tích vô hướng $L^2$: $I = \int_{-\infty}^\infty \left( \frac{x}{x^2+1} \right)^2 dx$.
> 3. Ta biết $\mathcal{F}\left[ \frac{1}{x^2+1} \right](\xi) = \pi e^{-2\pi |\xi|}$.
>    Theo tính chất đạo hàm:
>    $$ \mathcal{F}\left[ \frac{x}{x^2+1} \right](\xi) = \mathcal{F}\left[ x f(x) \right](\xi) = -\frac{1}{2\pi i} \frac{d}{d\xi} \hat{f}(\xi) $$
> 4. Với $\xi > 0$: $\hat{f}'(\xi) = -2\pi^2 e^{-2\pi \xi} \implies \mathcal{F}[h](\xi) = -\frac{1}{2\pi i} (-2\pi^2 e^{-2\pi \xi}) = -i\pi e^{-2\pi \xi}$.
>    Với $\xi < 0$: $\hat{f}'(\xi) = 2\pi^2 e^{2\pi \xi} \implies \mathcal{F}[h](\xi) = i\pi e^{2\pi \xi}$.
>    Do đó: $|\mathcal{F}[h](\xi)|^2 = \pi^2 e^{-4\pi |\xi|}$.
> 5. Áp dụng đẳng cự Plancherel:
>    $$ I = \int_{-\infty}^\infty |h(x)|^2 dx = \int_{-\infty}^\infty |\mathcal{F}[h](\xi)|^2 d\xi = \int_{-\infty}^\infty \pi^2 e^{-4\pi |\xi|} d\xi = 2\pi^2 \int_0^\infty e^{-4\pi \xi} d\xi = 2\pi^2 \cdot \frac{1}{4\pi} = \frac{\pi}{2} $$
> 6. Kết luận: $I = \frac{\pi}{2}$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Fourier-Analysis]]
- **File chuỗi Fourier**: [[Pattern-GT-Fourier-Series]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]