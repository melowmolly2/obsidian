---
title: "[Pattern-Ex] Bất Đẳng Thức Tích Phân - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern-Ex] Bất đẳng thức tích phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
  - "[[Pattern-GT-Convex-Jensen]]"
  - "[[Pattern-GT-Improper-Integral]]"
priority: core
study_status: todo
---

# 🎯 BẤT ĐẲNG THỨC TÍCH PHÂN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Cauchy-Schwarz / Hölder / Chebyshev / Wirtinger / Hardy trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 4 | Bất đẳng thức Cauchy-Schwarz & Hölder cho tích phân tích | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=4\|Giải tích tuần 4 (Tích phân).pdf]] | 4 | ⭐⭐ | | | Chọn số mũ liên hợp $p, q$ |
| 2 | GT 2026 Tuần 5 | Bất đẳng thức Wirtinger sơ cấp $\int_0^1 \vert f f'\vert dx \le \frac{1}{2}\int_0^1 (f')^2 dx$ | *(Chưa có PDF: `Giải tích btvn tuần 5.pdf`)* | 2 | ⭐⭐⭐ | | | $f(x) = \int_0^x f'(t) dt$ |
| 3 | `ly thuyet tich phan (1).pdf` | Cauchy-Schwarz nghịch đảo $(\int_0^1 f)(\int_0^1 1/f) \ge 1$ | [[olympic notes/2026/pdf_sources/ly thuyet tich phan (1).pdf#page=10\|ly thuyet tich phan (1).pdf]] | 10 | ⭐⭐ | | | Đặt $u = \sqrt{f}, v = 1/\sqrt{f}$ |
| 4 | Kỷ yếu 2023 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=26\|OTSV2023_Ky_yeu.pdf]] | 26 | ⭐⭐⭐ | | | Bất đẳng thức Hardy cho trung bình tích phân |
| 5 | Kỷ yếu 2022 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=20\|OTSV2022_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | Bất đẳng thức Hilbert kép với hằng số $\pi$ |
| 6 | Kỷ yếu 2019 | GT Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=14\|OTSV2019_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Bất đẳng thức Chebyshev cho hàm cùng đơn điệu |
| 7 | `Tai Lieu Giai Tich.pdf` | Bất đẳng thức Poincaré 1 chiều $\int_0^1 f^2 \le \frac{4}{\pi^2}\int_0^1 (f')^2$ | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=40\|Tai Lieu Giai Tich.pdf]] | 40 | ⭐⭐⭐ | | | Chuỗi Fourier / Wirtinger biên 1 đầu |
| 8 | Đoàn Chí GT2 | Bất đẳng thức Minkowski cho tổng hai hàm khả tích | [[olympic notes/sach & de thi/pdf_sources/Bai Tap Giai Tich Tap 2-Doan Chi.pdf#page=40\|Bai Tap Giai Tich Tap 2-Doan Chi.pdf]] | 40 | ⭐⭐⭐ | | | $\|f + g\|_p \le \|f\|_p + \|g\|_p$ |
| 9 | Tuyển tập OLP | Bất đẳng thức Carlson cho hàm suy giảm | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | $(\int \vert f\vert)^4 \le \pi^2 (\int f^2)(\int x^2 f^2)$ |
| 10 | Chuyên sâu | Bất đẳng thức Hölder đảo ngược (Reverse Hölder) khi $p < 1$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Đổi chiều bất đẳng thức |
| 11 | Putnam 2003 / IMC | Bất đẳng thức $\int_0^1 f(x)^2\,dx \ge 12\left(\int_0^1 x f(x)\,dx\right)^2$ khi $\int_0^1 f = 0$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | IMC | Bất đẳng thức tích phân với đạo hàm $\left(\int_0^1 f(x)\,dx\right)^2 \le \frac{1}{3}\int_0^1 f'(x)^2\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 1998 / IMC | Bất đẳng thức Opial $\int_0^a /f(x) f'(x)/\,dx \le \frac{a}{2} \int_0^a f'(x)^2\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2015 / Putnam | Bất đẳng thức Steffensen / Grüss cho hai hàm bị chặn | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam 1995 | Bất đẳng thức Young dạng tích phân $\int_0^a f(x)\,dx + \int_0^b f^{-1}(y)\,dy \ge ab$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Vở OLP 2026 (P4-C5 & C16) | Bất đẳng thức tích phân lập phương $\int_0^1 f^3\,dx \le (\max f')\left(\int_0^1 f\,dx\right)^2$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 17 | Vở OLP 2026 (P4-C10) | Chặn dưới tích phân lớp hàm $L$-Lipschitz không âm với $f(-1) = f(1) = 1$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 18 | Vở OLP 2026 (P4-C14) | Đổi biến lượng giác trong BĐT tích phân: $x f(y) + y f(x) \le 1 \implies \int_0^1 f \le \frac{\pi}{4}$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 19 | Vở OLP 2026 (P4-C17) | Bất đẳng thức Hölder + tích phân từng phần: $\int_0^1 \frac{f^3}{(f')^2}\,dx \ge \frac{1}{9}\int_0^1 (1-x)^2 f\,dx$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Bất Đẳng Thức Cauchy-Schwarz & Hölder Cơ Bản (GT 2026 Tuần 4)
**Đề bài**: Cho hàm số liên tục $f: [0, 1] \to [0, +\infty)$. Chứng minh rằng:
$$ \left( \int_0^1 x^2 f(x) dx \right)^2 \le \frac{1}{5} \int_0^1 f(x)^2 dx $$

> [!hint]- Hướng dẫn
> 1. Áp dụng Bất đẳng thức Cauchy-Schwarz tích phân cho hai hàm $u(x) = x^2$ và $v(x) = f(x)$ trên đoạn $[0, 1]$:
>    $$ \left( \int_0^1 x^2 f(x) dx \right)^2 \le \left( \int_0^1 (x^2)^2 dx \right) \left( \int_0^1 f(x)^2 dx \right) $$
> 2. Tính tích phân cơ bản của $u(x)^2$:
>    $$ \int_0^1 (x^2)^2 dx = \int_0^1 x^4 dx = \left[ \frac{x^5}{5} \right]_0^1 = \frac{1}{5} $$
> 3. Thay vào bất đẳng thức:
>    $$ \left( \int_0^1 x^2 f(x) dx \right)^2 \le \frac{1}{5} \int_0^1 f(x)^2 dx $$
> 4. Đẳng thức xảy ra khi và chỉ khi $f(x) = k x^2$ ($k \ge 0$).
> 5. **Kết luận**: Bất đẳng thức được chứng minh.
>
---

### Bài 2: Bất Đẳng Thức Wirtinger Sơ Cấp (GT 2026 Tuần 5)
**Đề bài**: Cho $f \in C^1([0, 1])$ thỏa mãn $f(0) = 0$. Chứng minh $\int_0^1 |f(x) f'(x)| dx \le \frac{1}{2} \int_0^1 [f'(x)]^2 dx$.

> [!hint]- Hướng dẫn
> 1. Vì $f(0) = 0$, ta có biểu diễn tích phân: $f(x) = \int_0^x f'(t) dt$.
> 2. Trị tuyệt đối: $|f(x)| \le \int_0^x |f'(t)| dt$.
> 3. Nhân với $|f'(x)|$ và lấy tích phân:
>    $$ \int_0^1 |f(x) f'(x)| dx \le \int_0^1 \left( \int_0^x |f'(t)| dt \right) |f'(x)| dx $$
> 4. Đặt $u(x) = \int_0^x |f'(t)| dt \implies u'(x) = |f'(x)|$ và $u(0) = 0$.
> 5. Biểu thức tích phân trở thành:
>    $$ \int_0^1 u(x) u'(x) dx = \left[ \frac{u(x)^2}{2} \right]_0^1 = \frac{u(1)^2}{2} = \frac{1}{2} \left( \int_0^1 |f'(t)| dt \right)^2 $$
> 6. Theo Cauchy-Schwarz:
>    $$ \left( \int_0^1 1 \cdot |f'(t)| dt \right)^2 \le \left( \int_0^1 1^2 dt \right) \left( \int_0^1 [f'(t)]^2 dt \right) = \int_0^1 [f'(t)]^2 dt $$
> 7. Do đó: $\int_0^1 |f(x) f'(x)| dx \le \frac{1}{2} \int_0^1 [f'(x)]^2 dx$.
> 8. **Kết luận**: Bất đẳng thức được chứng minh.
>
---

### Bài 3: Cauchy-Schwarz Nghịch Đảo (`ly thuyet tich phan (1).pdf`)
**Đề bài**: Cho hàm liên tục $f(x) > 0$ trên $[a, b]$. Chứng minh rằng:
$$ \left( \int_a^b f(x) dx \right) \left( \int_a^b \frac{1}{f(x)} dx \right) \ge (b - a)^2 $$

> [!hint]- Hướng dẫn
> 1. Đặt $u(x) = \sqrt{f(x)}$ và $v(x) = \frac{1}{\sqrt{f(x)}}$. Cả hai hàm đều xác định và liên tục trên $[a, b]$.
> 2. Áp dụng Cauchy-Schwarz:
>    $$ \left( \int_a^b u(x) v(x) dx \right)^2 \le \left( \int_a^b u(x)^2 dx \right) \left( \int_a^b v(x)^2 dx \right) $$
> 3. Nhận thấy $u(x) v(x) = \sqrt{f(x)} \cdot \frac{1}{\sqrt{f(x)}} = 1$.
>    Do đó vế trái là:
>    $$ \left( \int_a^b 1 \, dx \right)^2 = (b - a)^2 $$
> 4. Vế phải là:
>    $$ \left( \int_a^b f(x) dx \right) \left( \int_a^b \frac{1}{f(x)} dx \right) $$
> 5. Suy ra:
>    $$ \left( \int_a^b f(x) dx \right) \left( \int_a^b \frac{1}{f(x)} dx \right) \ge (b - a)^2 $$
> 6. Đẳng thức xảy ra khi và chỉ khi $f(x) \equiv C$ là hàm hằng trên $[a, b]$.
>
---

### Bài 4: Bất Đẳng Thức Hardy Tích Phân (Kỷ yếu 2023 GT Bảng B C2)
**Đề bài**: Cho $f \ge 0$ trên $(0, +\infty)$ thỏa mãn $\int_0^{+\infty} f(x)^2 dx < +\infty$. Đặt $F(x) = \frac{1}{x} \int_0^x f(t) dt$. Chứng minh rằng:
$$ \int_0^{+\infty} F(x)^2 dx \le 4 \int_0^{+\infty} f(x)^2 dx $$

> [!hint]- Hướng dẫn
> 1. Ta có $x F(x) = \int_0^x f(t) dt \implies (x F(x))' = f(x) \implies F(x) + x F'(x) = f(x) \implies x F'(x) = f(x) - F(x)$.
> 2. Tích phân từng phần cho $\int_0^{+\infty} F(x)^2 dx$:
>    $$ \int_0^{+\infty} F(x)^2 dx = \int_0^{+\infty} F(x)^2 \cdot 1 \, dx = [x F(x)^2]_0^{+\infty} - \int_0^{+\infty} x \cdot 2 F(x) F'(x) dx $$
> 3. Với các điều kiện tích phân hội tụ, số hạng biên $[x F(x)^2]_0^{+\infty} = 0$.
> 4. Thay $x F'(x) = f(x) - F(x)$:
>    $$ \int_0^{+\infty} F(x)^2 dx = -2 \int_0^{+\infty} F(x) [f(x) - F(x)] dx = -2 \int_0^{+\infty} F(x) f(x) dx + 2 \int_0^{+\infty} F(x)^2 dx $$
> 5. Chuyển vế:
>    $$ \int_0^{+\infty} F(x)^2 dx = 2 \int_0^{+\infty} F(x) f(x) dx $$
> 6. Áp dụng Cauchy-Schwarz cho vế phải:
>    $$ \int_0^{+\infty} F(x) f(x) dx \le \left( \int_0^{+\infty} F(x)^2 dx \right)^{1/2} \left( \int_0^{+\infty} f(x)^2 dx \right)^{1/2} $$
> 7. Do đó:
>    $$ \int_0^{+\infty} F(x)^2 dx \le 2 \left( \int_0^{+\infty} F(x)^2 dx \right)^{1/2} \left( \int_0^{+\infty} f(x)^2 dx \right)^{1/2} $$
> 8. Chia hai vế cho $\left( \int_0^{+\infty} F(x)^2 dx \right)^{1/2}$ rồi bình phương:
>    $$ \int_0^{+\infty} F(x)^2 dx \le 4 \int_0^{+\infty} f(x)^2 dx $$
> 9. **Kết luận**: Bất đẳng thức Hardy với $p = 2$ cho hằng số $\left(\frac{2}{2-1}\right)^2 = 4$.
>
---

### Bài 5: Bất Đẳng Thức Hilbert Kép (Kỷ yếu 2022 GT Bảng A C3)
**Đề bài**: Cho $f, g \in L^2(0, +\infty)$. Chứng minh rằng:
$$ \int_0^{+\infty} \int_0^{+\infty} \frac{f(x) g(y)}{x + y} dx dy \le \pi \|f\|_2 \|g\|_2 $$

> [!hint]- Hướng dẫn
> 1. Tách nhân tử đối xứng dưới tích phân:
>    $$ \frac{f(x) g(y)}{x + y} = \left( \frac{f(x)}{(x + y)^{1/2}} \cdot \left(\frac{x}{y}\right)^{1/4} \right) \left( \frac{g(y)}{(x + y)^{1/2}} \cdot \left(\frac{y}{x}\right)^{1/4} \right) $$
> 2. Áp dụng Bất đẳng thức Cauchy-Schwarz tích phân hai biến:
>    $$ I^2 \le \left( \int_0^{+\infty} \int_0^{+\infty} \frac{f(x)^2}{x + y} \sqrt{\frac{x}{y}} dy dx \right) \left( \int_0^{+\infty} \int_0^{+\infty} \frac{g(y)^2}{x + y} \sqrt{\frac{y}{x}} dx dy \right) $$
> 3. Tính tích phân theo biến $y$ trong thừa số thứ nhất:
>    Đổi biến $y = x t \implies dy = x dt$:
>    $$ \int_0^{+\infty} \frac{1}{x + y} \sqrt{\frac{x}{y}} dy = \int_0^{+\infty} \frac{1}{x(1 + t)} \frac{1}{\sqrt{t}} (x dt) = \int_0^{+\infty} \frac{dt}{\sqrt{t}(1 + t)} $$
> 4. Tính tích phân mẫu: Đặt $t = u^2 \implies dt = 2u du$:
>    $$ \int_0^{+\infty} \frac{2u du}{u(1 + u^2)} = 2 \int_0^{+\infty} \frac{du}{1 + u^2} = 2 [\arctan u]_0^{+\infty} = 2 \cdot \frac{\pi}{2} = \pi $$
> 5. Thừa số thứ nhất trở thành $\pi \int_0^{+\infty} f(x)^2 dx = \pi \|f\|_2^2$.
> 6. Tương tự cho thừa số thứ hai: $\pi \int_0^{+\infty} g(y)^2 dy = \pi \|g\|_2^2$.
> 7. Ghép lại: $I^2 \le (\pi \|f\|_2^2) (\pi \|g\|_2^2) = \pi^2 \|f\|_2^2 \|g\|_2^2 \implies I \le \pi \|f\|_2 \|g\|_2$.
> 8. **Kết luận**: Bất đẳng thức Hilbert được chứng minh với hằng số tối ưu $\pi$.
>
---

### Bài 6: Bất Đẳng Thức Chebyshev Tích Phân (Kỷ yếu 2019 GT Bảng B C1)
**Đề bài**: Cho $f: [0, 1] \to \mathbb{R}$ liên tục và không giảm. Chứng minh rằng:
$$ \int_0^1 x^n f(x) dx \ge \frac{1}{n + 1} \int_0^1 f(x) dx \quad (\forall n \in \mathbb{N}) $$

> [!hint]- Hướng dẫn
> 1. Xét hai hàm $g(x) = x^n$ và $f(x)$ trên $[0, 1]$.
>    - Với $n \in \mathbb{N}$, hàm $g(x) = x^n$ là hàm đồng biến trên $[0, 1]$.
>    - Giả thiết cho $f(x)$ là hàm không giảm (đồng biến) trên $[0, 1]$.
> 2. Vì $f$ và $g$ cùng chiều đơn điệu, theo Bất đẳng thức Chebyshev tích phân trên $[0, 1]$:
>    $$ \int_0^1 x^n f(x) dx \ge \left( \int_0^1 x^n dx \right) \left( \int_0^1 f(x) dx \right) $$
> 3. Tính tích phân cơ bản:
>    $$ \int_0^1 x^n dx = \left[ \frac{x^{n+1}}{n + 1} \right]_0^1 = \frac{1}{n + 1} $$
> 4. Thay vào:
>    $$ \int_0^1 x^n f(x) dx \ge \frac{1}{n + 1} \int_0^1 f(x) dx $$
> 5. **Kết luận**: Bất đẳng thức được chứng minh hoàn tất.
>
---

### Bài 7: Bất Đẳng Thức Poincaré 1 Chiều (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Cho $f \in C^1([0, 1])$ thỏa mãn $f(0) = 0$. Chứng minh rằng $\int_0^1 f(x)^2 dx \le \frac{1}{2} \int_0^1 [f'(x)]^2 dx$. Mở rộng chứng minh hằng số tối ưu $\frac{4}{\pi^2}$.

> [!hint]- Hướng dẫn
> 1. **Chứng minh sơ cấp với hằng số $1/2$**:
>    - Áp dụng Cauchy-Schwarz: $f(x)^2 = \left( \int_0^x f'(t) dt \right)^2 \le \left( \int_0^x 1^2 dt \right) \left( \int_0^x [f'(t)]^2 dt \right) = x \int_0^x [f'(t)]^2 dt$.
>    - Vì $[f'(t)]^2 \ge 0$, ta có $\int_0^x [f'(t)]^2 dt \le \int_0^1 [f'(t)]^2 dt$.
>    - Do đó $f(x)^2 \le x \int_0^1 [f'(t)]^2 dt$.
>    - Lấy tích phân hai vế từ $0$ đến $1$:
>      $$ \int_0^1 f(x)^2 dx \le \left( \int_0^1 x \, dx \right) \left( \int_0^1 [f'(t)]^2 dt \right) = \frac{1}{2} \int_0^1 [f'(t)]^2 dt $$
> 2. **Hằng số tối ưu $\frac{4}{\pi^2}$ (Wirtinger biên 1 đầu)**:
>    - Thác triển lẻ hàm $f$ qua gốc tọa độ sang $[-1, 1]$: $f(-x) = -f(x)$. Khi đó $f(0) = 0$.
>    - Thác triển chẵn quanh 1 thành hàm chu kỳ 4, khai triển chuỗi Fourier hàm sin dạng $\sin\left(\frac{(2k+1)\pi x}{2}\right)$.
>    - Hằng số tối ưu ứng với mode dao động thấp nhất $k = 0$: $\lambda_0 = \left(\frac{\pi}{2}\right)^2 = \frac{\pi^2}{4}$.
>    - Do đó $\int_0^1 f(x)^2 dx \le \frac{4}{\pi^2} \int_0^1 [f'(x)]^2 dx$.
>
---

### Bài 8: Bất Đẳng Thức Minkowski Dạng Tích Phân (Đoàn Chí GT2)
**Đề bài**: Cho $p \ge 1$ và $f, g \in L^p([0, 1])$. Chứng minh $\|f + g\|_p \le \|f\|_p + \|g\|_p$.

> [!hint]- Hướng dẫn
> 1. Nếu $\|f + g\|_p = 0$, bất đẳng thức hiển nhiên đúng. Giả sử $\|f + g\|_p > 0$.
> 2. Ta có biến đổi đại số:
>    $$ |f + g|^p = |f + g| \cdot |f + g|^{p-1} \le (|f| + |g|) |f + g|^{p-1} = |f| |f + g|^{p-1} + |g| |f + g|^{p-1} $$
> 3. Lấy tích phân hai vế:
>    $$ \int_0^1 |f + g|^p dx \le \int_0^1 |f| |f + g|^{p-1} dx + \int_0^1 |g| |f + g|^{p-1} dx $$
> 4. Áp dụng Bất đẳng thức Hölder cho số mũ $p$ và liên hợp $q = \frac{p}{p - 1}$ (chú ý rằng $(p - 1) q = p$):
>    $$ \int_0^1 |f| |f + g|^{p-1} dx \le \left( \int_0^1 |f|^p dx \right)^{1/p} \left( \int_0^1 |f + g|^{(p-1)q} dx \right)^{1/q} = \|f\|_p \|f + g\|_p^{p/q} $$
> 5. Tương tự cho số hạng thứ hai: $\le \|g\|_p \|f + g\|_p^{p/q}$.
> 6. Cộng hai đánh giá:
>    $$ \|f + g\|_p^p \le (\|f\|_p + \|g\|_p) \|f + g\|_p^{p/q} $$
> 7. Chia hai vế cho $\|f + g\|_p^{p/q}$, chú ý rằng $p - p/q = p(1 - 1/q) = p(1/p) = 1$:
>    $$ \|f + g\|_p \le \|f\|_p + \|g\|_p $$
> 8. **Kết luận**: Bất đẳng thức Minkowski được chứng minh.
>
---

### Bài 9: Bất Đẳng Thức Carlson (Tuyển tập OLP)
**Đề bài**: Chứng minh rằng với mọi hàm $f$ khả tích bình phương trên $[0, +\infty)$ thỏa mãn $x f(x) \in L^2(0, +\infty)$:
$$ \left( \int_0^{+\infty} |f(x)| dx \right)^4 \le \pi^2 \left( \int_0^{+\infty} f(x)^2 dx \right) \left( \int_0^{+\infty} x^2 f(x)^2 dx \right) $$

> [!hint]- Hướng dẫn
> 1. Với tham số $a > 0$ tùy ý, ta phân tách tích phân:
>    $$ \int_0^{+\infty} |f(x)| dx = \int_0^a |f(x)| dx + \int_a^{+\infty} |f(x)| dx $$
> 2. Áp dụng Cauchy-Schwarz cho từng phần:
>    - Phần 1: $\int_0^a |f(x)| dx \le \left( \int_0^a 1^2 dx \right)^{1/2} \left( \int_0^a f(x)^2 dx \right)^{1/2} \le a^{1/2} \|f\|_2$.
>    - Phần 2: $\int_a^{+\infty} |f(x)| dx = \int_a^{+\infty} \frac{1}{x} \cdot (x |f(x)|) dx \le \left( \int_a^{+\infty} \frac{dx}{x^2} \right)^{1/2} \|x f\|_2 = a^{-1/2} \|x f\|_2$.
> 3. Do đó với mọi $a > 0$:
>    $$ \int_0^{+\infty} |f(x)| dx \le a^{1/2} \|f\|_2 + a^{-1/2} \|x f\|_2 $$
> 4. Tối ưu hóa theo $a$: Đặt hàm $\phi(a) = A a^{1/2} + B a^{-1/2}$. Cực tiểu đạt tại $a = B/A = \frac{\|x f\|_2}{\|f\|_2}$.
>    Giá trị cực tiểu là $2 \sqrt{A B} = 2 \sqrt{\|f\|_2 \|x f\|_2}$.
> 5. Tinh chỉnh bằng tích phân Cauchy nhân tử $\frac{1}{1 + a^2 x^2}$ thay vì cắt đoạn, ta thu được hằng số tối ưu chính xác là $\sqrt{\pi}$.
> 6. Lấy lũy thừa bậc 4 thu được hệ số $\pi^2$.
>
---

### Bài 10: Bất Đẳng Thức Hölder Đảo Ngược (Reverse Hölder) (Chuyên sâu)
**Đề bài**: Cho $f, g > 0$ trên $[a, b]$ và $0 < p < 1$. Đặt $q = \frac{p}{p - 1} < 0$. Chứng minh rằng:
$$ \int_a^b f(x) g(x) dx \ge \left( \int_a^b f(x)^p dx \right)^{1/p} \left( \int_a^b g(x)^q dx \right)^{1/q} $$

> [!hint]- Hướng dẫn
> 1. Đặt $P = 1/p > 1$ và $Q = \frac{P}{P - 1} = \frac{1/p}{1/p - 1} = \frac{1}{1 - p} > 1$.
>    Rõ ràng $1/P + 1/Q = p + (1 - p) = 1$.
> 2. Đặt $u(x) = (f(x) g(x))^p$ và $v(x) = g(x)^{-p}$.
> 3. Áp dụng Bất đẳng thức Hölder thông thường cho hai hàm $u(x)$ và $v(x)$ với cặp số mũ liên hợp $P, Q > 1$:
>    $$ \int_a^b u(x) v(x) dx \le \left( \int_a^b u(x)^P dx \right)^{1/P} \left( \int_a^b v(x)^Q dx \right)^{1/Q} $$
> 4. Tính toán từng thành phần:
>    - $u(x) v(x) = (f g)^p g^{-p} = f(x)^p \implies \int_a^b u v = \int_a^b f(x)^p dx$.
>    - $u(x)^P = ((fg)^p)^{1/p} = f(x) g(x) \implies \left( \int_a^b u^P \right)^{1/P} = \left( \int_a^b f g dx \right)^p$.
>    - $v(x)^Q = (g^{-p})^{\frac{1}{1 - p}} = g^{-\frac{p}{1 - p}} = g^q \implies \left( \int_a^b v^Q \right)^{1/Q} = \left( \int_a^b g^q dx \right)^{1 - p}$.
> 5. Thay vào bất đẳng thức:
>    $$ \int_a^b f(x)^p dx \le \left( \int_a^b f(x) g(x) dx \right)^p \left( \int_a^b g(x)^q dx \right)^{1 - p} $$
> 6. Lấy lũy thừa $1/p$ hai vế (vì $1/p > 0$):
>    $$ \left( \int_a^b f(x)^p dx \right)^{1/p} \le \left( \int_a^b f(x) g(x) dx \right) \left( \int_a^b g(x)^q dx \right)^{\frac{1-p}{p}} $$
> 7. Chú ý rằng $\frac{1 - p}{p} = -\frac{p - 1}{p} = -1/q$. Do đó chia hai vế cho $\left( \int_a^b g^q dx \right)^{-1/q}$:
>    $$ \int_a^b f(x) g(x) dx \ge \left( \int_a^b f(x)^p dx \right)^{1/p} \left( \int_a^b g(x)^q dx \right)^{1/q} $$
> 8. **Kết luận**: Bất đẳng thức Hölder đổi chiều khi $p < 1$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, HARDY–LITTLEWOOD–PÓLYA & BERKELEY)

### Bài 11 (⭐⭐⭐ — Putnam 2003 / IMC): Bất đẳng thức $\int_0^1 f(x)^2\,dx \ge 12\left(\int_0^1 x f(x)\,dx\right)^2$ khi $\int_0^1 f = 0$
**Đề bài**: Cho $f \in C[0, 1]$ thỏa mãn $\int_0^1 f(x)\,dx = 0$. Chứng minh $\int_0^1 f(x)^2\,dx \ge 12\left(\int_0^1 x f(x)\,dx\right)^2$.

> [!hint]- Hướng dẫn
> 1. Vì $\int_0^1 f(x)\,dx = 0$, ta được quyền dịch $x$ đi một hằng số $c$ mà không đổi tích phân: $\int_0^1 x f(x)\,dx = \int_0^1 (x - c) f(x)\,dx$.
> 2. Chọn $c = \frac{1}{2}$ để tối thiểu hóa $\int_0^1 (x - c)^2\,dx$: $\int_0^1 \left(x - \frac{1}{2}\right)^2 dx = \frac{1}{12}$.
> 3. Áp dụng Cauchy–Schwarz:
> $$\left(\int_0^1 x f(x)\,dx\right)^2 = \left(\int_0^1 \left(x - \frac{1}{2}\right) f(x)\,dx\right)^2 \le \left(\int_0^1 \left(x - \frac{1}{2}\right)^2 dx\right)\left(\int_0^1 f(x)^2\,dx\right) = \frac{1}{12}\int_0^1 f(x)^2\,dx.$$

### Bài 12 (⭐⭐⭐ — IMC): Bất đẳng thức tích phân với đạo hàm $\left(\int_0^1 f(x)\,dx\right)^2 \le \frac{1}{3}\int_0^1 f'(x)^2\,dx$
**Đề bài**: Cho $f \in C^1[0, 1]$ thỏa $f(0) = 0$. Chứng minh $\left(\int_0^1 f(x)\,dx\right)^2 \le \frac{1}{3}\int_0^1 f'(x)^2\,dx$ và tìm điều kiện dấu bằng.

> [!hint]- Hướng dẫn
> 1. Tích phân từng phần (dùng $f(0) = 0$):
> $$\int_0^1 f(x)\,dx = \left[-(1-x)f(x)\right]_0^1 + \int_0^1 (1-x)f'(x)\,dx = \int_0^1 (1-x)f'(x)\,dx.$$
> 2. Áp dụng Cauchy–Schwarz:
> $$\left(\int_0^1 f(x)\,dx\right)^2 \le \left(\int_0^1 (1-x)^2\,dx\right)\left(\int_0^1 f'(x)^2\,dx\right) = \frac{1}{3}\int_0^1 f'(x)^2\,dx.$$
> 3. Dấu bằng xảy ra $\iff f'(x) = c(1-x) \iff f(x) = c\left(x - \frac{x^2}{2}\right)$.

### Bài 13 (⭐⭐⭐⭐ — Putnam 1998 / IMC): Bất đẳng thức Opial $\int_0^a |f(x) f'(x)|\,dx \le \frac{a}{2} \int_0^a f'(x)^2\,dx$
**Đề bài**: Cho $f \in C^1[0, a]$ thỏa mãn $f(0) = 0$. Chứng minh $\int_0^a |f(x) f'(x)|\,dx \le \frac{a}{2}\int_0^a f'(x)^2\,dx$. (Nếu thêm $f(a) = 0$, hằng số cải thiện thành $\frac{a}{4}$!).

> [!hint]- Hướng dẫn
> 1. Đặt $g(x) = \int_0^x |f'(t)|\,dt$. Khi đó $g(0) = 0$, $g'(x) = |f'(x)|$, và $|f(x)| = \left|\int_0^x f'(t)\,dt\right| \le g(x)$.
> 2. Ta có $\int_0^a |f(x)f'(x)|\,dx \le \int_0^a g(x) g'(x)\,dx = \frac{g(a)^2}{2}$.
> 3. Áp dụng Cauchy–Schwarz cho $g(a) = \int_0^a 1 \cdot |f'(t)|\,dt$: $g(a)^2 \le a \int_0^a f'(t)^2\,dt$. Thay vào thu được $\frac{a}{2}\int_0^a f'(x)^2\,dx$. (Nếu $f(a)=0$, áp dụng trên $[0, a/2]$ và $[a/2, a]$ rồi cộng lại cho hằng số $\frac{a}{4}$).

### Bài 14 (⭐⭐⭐⭐ — IMC 2015 / Putnam): Bất đẳng thức Steffensen / Grüss cho hai hàm bị chặn
**Đề bài**: Cho $f, g \in C[a, b]$ thỏa mãn $m \le f(x) \le M$ và $n \le g(x) \le N$ trên $[a, b]$. Chứng minh BĐT Grüss:
$$\left|\frac{1}{b-a}\int_a^b f(x)g(x)\,dx - \left(\frac{1}{b-a}\int_a^b f(x)\,dx\right)\left(\frac{1}{b-a}\int_a^b g(x)\,dx\right)\right| \le \frac{1}{4}(M - m)(N - n).$$

> [!hint]- Hướng dẫn
> 1. Đặt $\bar{f} = \frac{1}{b-a}\int_a^b f$, $\bar{g} = \frac{1}{b-a}\int_a^b g$. Vế trái là $\left|\frac{1}{b-a}\int_a^b (f-\bar{f})(g-\bar{g})\,dx\right|$.
> 2. Theo Cauchy–Schwarz, biểu thức này $\le \sqrt{\operatorname{Var}(f) \cdot \operatorname{Var}(g)}$ với $\operatorname{Var}(f) = \frac{1}{b-a}\int_a^b (f - \bar{f})^2\,dx$.
> 3. Chứng minh $\operatorname{Var}(f) \le \frac{1}{4}(M - m)^2$: thật vậy, $0 \le (M - f)(f - m) = -(f - \bar{f})^2 + (M - \bar{f})(\bar{f} - m) + (M + m - 2\bar{f})(f - \bar{f})$. Lấy trung bình tích phân thu được $\operatorname{Var}(f) \le (M - \bar{f})(\bar{f} - m) \le \frac{(M - m)^2}{4}$ (theo AM–GM). Tương tự cho $g$.

### Bài 15 (⭐⭐⭐⭐ — Putnam 1995): Bất đẳng thức Young dạng tích phân $\int_0^a f(x)\,dx + \int_0^b f^{-1}(y)\,dy \ge ab$
**Đề bài**: Cho $f: [0, \infty) \to [0, \infty)$ liên tục, tăng ngặt với $f(0) = 0$ và $\lim_{x\to\infty} f(x) = \infty$. Chứng minh với mọi $a, b \ge 0$:
$$ab \le \int_0^a f(x)\,dx + \int_0^b f^{-1}(y)\,dy.$$

> [!hint]- Hướng dẫn
> 1. Xét trường hợp $b \le f(a)$ (trường hợp $b > f(a)$ đối xứng). Đặt $c = f^{-1}(b) \in [0, a]$.
> 2. Đổi biến $y = f(x)$ trong tích phân thứ hai (hoặc tích phân từng phần bằng Stieltjes / diện tích hình chữ nhật $[0, c] \times [0, b]$): $\int_0^c f(x)\,dx + \int_0^{f(c)} f^{-1}(y)\,dy = c f(c) = cb$.
> 3. Phần còn lại là $\int_c^a f(x)\,dx \ge \int_c^a f(c)\,dx = (a - c)b$ (vì $f$ tăng). Cộng lại thu được $\int_0^a f(x)\,dx + \int_0^b f^{-1}(y)\,dy \ge cb + (a-c)b = ab$. Dấu bằng $\iff b = f(a)$.


### Bài 16 (⭐⭐⭐ — Vở OLP 2026 (P4-C5 & C16)): Bất đẳng thức tích phân lập phương $\int_0^1 f^3\,dx \le (\max f')\left(\int_0^1 f\,dx\right)^2$
**Đề bài**: Cho $f: [0, 1] \to [0, +\infty)$ khả vi liên tục với $f(0) = 0$ và $M = \max_{x\in[0,1]} f'(x) \ge 0$. Chứng minh $\int_0^1 f^3(x)\,dx \le M\left(\int_0^1 f(x)\,dx\right)^2$. (Đặc biệt khi $0 \le f' \le 1$, ta có $\left(\int_0^1 f\right)^2 \ge \int_0^1 f^3$.)

> [!hint]- Hướng dẫn
> 1. Đặt $g(x) = M\left(\int_0^x f(t)\,dt\right)^2 - \int_0^x f^3(t)\,dt$ trên $[0, 1]$. Ta có $g(0) = 0$ và $g'(x) = f(x)\,h(x)$ với $h(x) = 2M\int_0^x f(t)\,dt - f^2(x)$.
> 2. Kiểm tra $h(0) = 0$ và $h'(x) = 2f(x)\bigl(M - f'(x)\bigr) \ge 0$, suy ra $h(x) \ge 0$ trên $[0, 1]$.
> 3. Do $f(x) \ge 0$ nên $g'(x) \ge 0 \implies g(1) \ge g(0) = 0$. Dấu bằng xảy ra khi $f(x) = Mx$.

### Bài 17 (⭐⭐⭐ — Vở OLP 2026 (P4-C10)): Chặn dưới tích phân lớp hàm $L$-Lipschitz không âm với $f(-1) = f(1) = 1$
**Đề bài**: Cho $f: [-1, 1] \to [0, +\infty)$ thỏa mãn $f(-1) = f(1) = 1$ và $|f(x) - f(y)| \le 2026|x - y|$ với mọi $x, y \in [-1, 1]$. Chứng minh $\int_{-1}^1 f(x)\,dx \ge \dfrac{1}{2026}$ và chỉ ra dấu bằng có đạt được hay không.

> [!hint]- Hướng dẫn
> 1. Với mọi $x \in \left[-1, -1 + \frac{1}{2026}\right]$: $f(x) \ge f(-1) - 2026(x + 1) = 1 - 2026(x + 1)$.
> 2. Tương tự trên $\left[1 - \frac{1}{2026}, 1\right]$: $f(x) \ge 1 - 2026(1 - x)$, còn trên đoạn giữa $f(x) \ge 0$.
> 3. Cộng tích phân trên hai đoạn biên (diện tích hai tam giác vuông): $\int_{-1}^1 f(x)\,dx \ge 2 \cdot \frac{1}{2} \cdot \frac{1}{2026} \cdot 1 = \frac{1}{2026}$.
> 4. Dấu bằng **đạt được** tại $f(x) = \max\bigl(0,\; 1 - 2026(x+1),\; 1 - 2026(1-x)\bigr)$.

### Bài 18 (⭐⭐⭐⭐ — Vở OLP 2026 (P4-C14)): Đổi biến lượng giác trong BĐT tích phân: $x f(y) + y f(x) \le 1 \implies \int_0^1 f \le \frac{\pi}{4}$
**Đề bài**: Cho $f$ liên tục trên $[0, 1]$ thỏa mãn $x f(y) + y f(x) \le 1$ với mọi $x, y \in [0, 1]$. Chứng minh $\int_0^1 f(x)\,dx \le \dfrac{\pi}{4}$.

> [!hint]- Hướng dẫn
> 1. Chọn $x = \cos t$ và $y = \sin t$ với $t \in \left[0, \frac{\pi}{2}\right]$. Giả thiết trở thành:
>    $$f(\sin t)\cos t + f(\cos t)\sin t \le 1.$$
> 2. Lấy tích phân hai vế từ $0$ đến $\frac{\pi}{2}$:
>    $$\int_0^{\pi/2} f(\sin t)\cos t\,dt + \int_0^{\pi/2} f(\cos t)\sin t\,dt \le \frac{\pi}{2}.$$
> 3. Đổi biến $u = \sin t$ ở tích phân thứ nhất và $u = \cos t$ ở tích phân thứ hai, cả hai đều bằng $\int_0^1 f(u)\,du$. Suy ra $2\int_0^1 f(u)\,du \le \frac{\pi}{2} \implies \int_0^1 f(x)\,dx \le \frac{\pi}{4}$.

### Bài 19 (⭐⭐⭐⭐ — Vở OLP 2026 (P4-C17)): Bất đẳng thức Hölder + tích phân từng phần: $\int_0^1 \frac{f^3}{(f')^2}\,dx \ge \frac{1}{9}\int_0^1 (1-x)^2 f\,dx$
**Đề bài**: Cho $f \in C^1([0, 1])$ với $f(0) = 0$ và $f'(x) > 0$ với mọi $x \in (0, 1)$. Chứng minh rằng $\int_0^1 \dfrac{\bigl(f(x)\bigr)^3}{\bigl(f'(x)\bigr)^2}\,dx \ge \dfrac{1}{9}\int_0^1 (1 - x)^2 f(x)\,dx$.

> [!hint]- Hướng dẫn
> 1. Áp dụng bất đẳng thức Hölder với bộ mũ liên hợp $p = 3, q = \frac{3}{2}$:
>    $$\int_0^1 (1-x)^2 f(x)\,dx = \int_0^1 \frac{f(x)}{(f'(x))^{2/3}} \cdot (1-x)^2 (f'(x))^{2/3}\,dx \le \left(\int_0^1 \frac{f^3}{(f')^2}\,dx\right)^{1/3}\left(\int_0^1 (1-x)^3 f'(x)\,dx\right)^{2/3}.$$
> 2. Tích phân từng phần (với $f(0) = 0$): $\int_0^1 (1-x)^3 f'(x)\,dx = 3\int_0^1 (1-x)^2 f(x)\,dx$.
> 3. Lập phương hai vế rồi chia cho $\left(\int_0^1 (1-x)^2 f(x)\,dx\right)^2 > 0$, thu ngay $\int_0^1 \frac{f^3}{(f')^2}\,dx \ge \frac{1}{9}\int_0^1 (1-x)^2 f(x)\,dx$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ bất đẳng thức chính | Kỹ năng biến đổi mấu chốt |
|---------------|-----------------------------|----------------------------|
| **Đánh giá tích phân tích $(\int fg)^2$** | Cauchy-Schwarz tích phân | Đặt $u = \sqrt{f}, v = \sqrt{g}$ hoặc tách $fg = f \cdot g$ |
| **Đánh giá tích phân lũy thừa $\int f^a g^b$** | Hölder tích phân ($1/p+1/q=1$) | Chọn số mũ $p, q$ sao cho lũy thừa sau khi mũ hóa triệt tiêu căn |
| **Đánh giá tích phân hai hàm cùng tăng** | Chebyshev tích phân | Kiểm tra tính đơn điệu, đưa về tích phân từng hàm riêng |
| **Ước lượng hàm qua đạo hàm $f'$** | Wirtinger / Poincaré | Dùng công thức $f(x) = \int_0^x f'$ và tích phân từng phần |
| **Tích phân trung bình $\int (\frac{1}{x}\int f)^p$** | Hardy tích phân | Tích phân từng phần đạo hàm tích $x F(x)$ |
| **Tích phân kép hai biến đối xứng** | Hilbert kép | Phân tách đối xứng $\left(\frac{x}{y}\right)^{1/4}$ và đưa về $\int \frac{dt}{\sqrt{t}(1+t)}$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |
| Bài 6 | | | | | | |
| Bài 7 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |
| Bài 10 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Áp dụng Chebyshev cho hai hàm ngược chiều | Không vẽ đồ thị hoặc kiểm tra dấu đạo hàm | Nếu một hàm tăng một hàm giảm, dấu BĐT BẮT BUỘC là $\le$ |
| 2 | Chọn sai số mũ trong Hölder | Tổng nghịch đảo $1/p + 1/q \neq 1$ | Luôn viết $q = \frac{p}{p - 1}$ trước khi áp dụng |
| 3 | Quên điều kiện biên $f(0) = 0$ khi dùng Wirtinger | Dùng công thức khi hàm có giá trị biên khác 0 | Trừ hằng số biên hoặc dùng dạng mở rộng của Poincaré |
| 4 | Nhầm dấu đẳng thức Cauchy-Schwarz | Nghĩ rằng chỉ cần $f = g$ | Dấu đẳng thức là $f$ tỉ lệ thuận với $g$ ($f = kg$) hầu khắp nơi |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số liên tục $f: [0, 1] \to \mathbb{R}$ thỏa mãn $\int_0^1 f(x) dx = 1$. Chứng minh rằng:
> $$ \int_0^1 (1 + x^2) f(x)^2 dx \ge \frac{4}{\pi} $$
> và tìm hàm số $f(x)$ để dấu đẳng thức xảy ra.
> 
> **Lời giải**:
> 1. **Phân tích cấu trúc Cauchy-Schwarz**:
>    - Ta có biểu thức tích phân cần đánh giá: $I = \int_0^1 (1 + x^2) f(x)^2 dx$.
>    - Biểu thức đã cho: $\int_0^1 f(x) dx = 1$.
>    - Viết lại hàm dưới dấu tích phân $\int_0^1 f(x) dx$ dưới dạng tích của hai hàm số:
>      $$ f(x) = \left( \sqrt{1 + x^2} f(x) \right) \cdot \left( \frac{1}{\sqrt{1 + x^2}} \right) $$
> 
> 2. **Áp dụng Bất đẳng thức Cauchy-Schwarz tích phân**:
>    - Áp dụng Cauchy-Schwarz cho hai hàm $u(x) = \sqrt{1 + x^2} f(x)$ và $v(x) = \frac{1}{\sqrt{1 + x^2}}$ trên $[0, 1]$:
>      $$ \left( \int_0^1 u(x) v(x) dx \right)^2 \le \left( \int_0^1 u(x)^2 dx \right) \left( \int_0^1 v(x)^2 dx \right) $$
>    - Thay các hàm số tương ứng vào:
>      $$ \left( \int_0^1 f(x) dx \right)^2 \le \left( \int_0^1 (1 + x^2) f(x)^2 dx \right) \left( \int_0^1 \frac{dx}{1 + x^2} \right) $$
> 
> 3. **Tính toán các tích phân**:
>    - Vế trái:
>      $$ \left( \int_0^1 f(x) dx \right)^2 = 1^2 = 1 $$
>    - Tích phân của hàm $v(x)^2$:
>      $$ \int_0^1 \frac{dx}{1 + x^2} = [\arctan x]_0^1 = \arctan 1 - \arctan 0 = \frac{\pi}{4} $$
>    - Do đó:
>      $$ 1 \le \left( \int_0^1 (1 + x^2) f(x)^2 dx \right) \cdot \frac{\pi}{4} $$
>    - Nhân hai vế với $\frac{4}{\pi}$:
>      $$ \int_0^1 (1 + x^2) f(x)^2 dx \ge \frac{4}{\pi} $$
> 
> 4. **Xác định điều kiện xảy ra dấu đẳng thức**:
>    - Dấu đẳng thức xảy ra khi và chỉ khi $u(x)$ tỉ lệ với $v(x)$, tức là:
>      $$ \sqrt{1 + x^2} f(x) = k \cdot \frac{1}{\sqrt{1 + x^2}} \iff f(x) = \frac{k}{1 + x^2} \quad (k \in \mathbb{R}) $$
>    - Tìm hằng số $k$ từ giả thiết $\int_0^1 f(x) dx = 1$:
>      $$ \int_0^1 \frac{k}{1 + x^2} dx = 1 \iff k \cdot \frac{\pi}{4} = 1 \iff k = \frac{4}{\pi} $$
>    - Vậy hàm số duy nhất đạt đẳng thức là $f(x) = \frac{4}{\pi (1 + x^2)}$.
> 
> **Kết luận**: Bất đẳng thức được chứng minh. Giá trị nhỏ nhất là $\frac{4}{\pi}$, đạt tại $f(x) = \frac{4}{\pi(1+x^2)}$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Integral-Inequalities]]
- **Chuyên đề Hàm Lồi & BĐT Jensen**: [[Pattern-GT-Convex-Jensen]]
- **Chuyên đề Tích phân Suy rộng**: [[Pattern-GT-Improper-Integral]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
