---
title: "[Pattern-Ex] Kỹ Thuật Đổi Biến Tích Phân - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern-Ex] Kỹ thuật đổi biến tích phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Change-Variables]]"
  - "[[Pattern-GT-Double-Integral-Change-Order]]"
  - "[[Pattern-GT-Improper-Integral]]"
priority: core
study_status: todo
---

# 🎯 KỸ THUẬT ĐỔI BIẾN TÍCH PHÂN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Tích phân đối xứng King / Phép đổi biến Möbius / Tích phân Beta-Euler trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 4 | Đổi biến đối xứng $x \to \pi - x$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=10\|Giải tích tuần 4 (Tích phân).pdf]] | 10 | ⭐⭐ | | | $\int_0^\pi \frac{x\sin x}{1+\cos^2 x} dx$ |
| 2 | GT 2026 Tuần 4 | Tích phân Euler $\int_0^{\pi/2} \ln(\sin x) dx$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=11\|Giải tích tuần 4 (Tích phân).pdf]] | 11 | ⭐⭐ | | | $x \to \pi/2 - x$ và nhân đôi góc |
| 3 | Kỷ yếu 2023 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=22\|OTSV2023_Ky_yeu.pdf]] | 22 | ⭐⭐⭐ | | | Đổi biến nghịch đảo $x \to 1/x$ |
| 4 | Kỷ yếu 2022 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=14\|OTSV2022_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Phép đổi biến phân tuyến tính $x = \frac{1-t}{1+t}$ |
| 5 | Kỷ yếu 2019 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=10\|OTSV2019_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Weierstrass $t = \tan(x/2)$ tích phân lượng giác |
| 6 | Kỷ yếu 2018 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=15\|OTSV2018_Ky_yeu.pdf]] | 15 | ⭐⭐⭐ | | | Tích phân suy rộng $\int_0^\infty \frac{dx}{(1+x^2)(1+x^\alpha)}$ |
| 7 | `Tai Lieu Giai Tich.pdf` | Tích phân Dirichlet hàm Beta | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=65\|Tai Lieu Giai Tich.pdf]] | 65 | ⭐⭐⭐ | | | $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ |
| 8 | Tuyển tập OLP | Tích phân Gauss đa chiều bằng tọa độ cực | Tuyển chọn OLP | - | ⭐⭐ | | | $dx dy = r dr d\theta$ |
| 9 | Tuyển tập OLP | Tham số hóa Feynman cho $\int_0^1 \frac{x^b - x^a}{\ln x} dx$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Biến đổi đạo hàm theo tham số |
| 10 | Chuyên sâu | Tích phân Euler phản xạ $\int_0^\infty \frac{dx}{1+x^n}$ ($n > 1$) | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Kết quả $\frac{\pi}{n \sin(\pi/n)}$ |
| 11 | Putnam 2005 A5 | Tích phân kinh điển $\int_0^1 \frac{\ln(x+1)}{x^2 + 1}\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam 1980 A3 | Đổi biến đối xứng cho $\int_0^{\pi/2} \frac{dx}{1 + (\tan x)^{\sqrt{2}}}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | IMC / Putnam | Phép thế Glasser $\int_{-\infty}^\infty f\left(x - \frac{a}{x}\right)dx = \int_{-\infty}^\infty f(x)\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Putnam 1998 | Tích phân $\int_0^\infty \frac{\ln x}{x^2 + a^2}\,dx$ và $\int_0^\infty \frac{\ln x}{1 + x^2}\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC / Kaczor–Nowak | Tích phân logarit $\int_0^1 \frac{\ln x}{1 - x^2}\,dx$ qua chuỗi và đổi biến | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Vở OLP 2026 (P4-C1) | Tích phân phân thức lượng giác $\int_0^{\pi/2} \frac{\alpha\sin x + \beta\cos x}{\alpha\cos x + \beta\sin x}\,dx$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐ | ⬜ Chưa làm |  |  |
| 17 | Vở OLP 2026 (P4-C8) | Đối xứng $x \mapsto -x$ kết hợp hạt nhân Dirichlet: $\int_{-\pi}^\pi \frac{\sin(nx)}{(1+2026^x)\sin x}\,dx$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Đổi Biến Đối Xứng $x \to \pi - x$ (GT 2026 Tuần 4)
**Đề bài**: Tính tích phân:
$$ I = \int_0^\pi \frac{x \sin x}{1 + \cos^2 x} dx $$

> [!hint]- Hướng dẫn
> 1. Đặt $x = \pi - t \implies dx = -dt$. Cận chuyển từ $[0, \pi]$ thành $[\pi, 0]$.
> 2. Chú ý rằng $\sin(\pi - t) = \sin t$ và $\cos^2(\pi - t) = (-\cos t)^2 = \cos^2 t$.
> 3. Biểu diễn lại tích phân:
>    $$ I = \int_\pi^0 \frac{(\pi - t) \sin t}{1 + \cos^2 t} (-dt) = \int_0^\pi \frac{\pi \sin t}{1 + \cos^2 t} dt - \int_0^\pi \frac{t \sin t}{1 + \cos^2 t} dt = \pi \int_0^\pi \frac{\sin t}{1 + \cos^2 t} dt - I $$
> 4. Chuyển vế:
>    $$ 2I = \pi \int_0^\pi \frac{\sin t}{1 + \cos^2 t} dt $$
> 5. Đổi biến $u = \cos t \implies du = -\sin t dt$:
>    $$ 2I = \pi \int_1^{-1} \frac{-du}{1 + u^2} = \pi \int_{-1}^1 \frac{du}{1 + u^2} = \pi [\arctan u]_{-1}^1 = \pi \left(\frac{\pi}{4} - \left(-\frac{\pi}{4}\right)\right) = \frac{\pi^2}{2} $$
> 6. **Kết luận**: $I = \frac{\pi^2}{4}$.
>
---

### Bài 2: Tích Phân Euler $\int_0^{\pi/2} \ln(\sin x) dx$ (GT 2026 Tuần 4)
**Đề bài**: Tính tích phân suy rộng:
$$ I = \int_0^{\pi/2} \ln(\sin x) dx $$

> [!hint]- Hướng dẫn
> 1. Đổi biến $x = \frac{\pi}{2} - t \implies dx = -dt$.
>    $$ I = \int_{\pi/2}^0 \ln\left(\sin\left(\frac{\pi}{2} - t\right)\right) (-dt) = \int_0^{\pi/2} \ln(\cos t) dt $$
> 2. Cộng hai biểu thức của $I$:
>    $$ 2I = \int_0^{\pi/2} [\ln(\sin x) + \ln(\cos x)] dx = \int_0^{\pi/2} \ln(\sin x \cos x) dx = \int_0^{\pi/2} \ln\left(\frac{\sin(2x)}{2}\right) dx $$
> 3. Tách tích phân:
>    $$ 2I = \int_0^{\pi/2} \ln(\sin(2x)) dx - \int_0^{\pi/2} \ln 2 \, dx = \int_0^{\pi/2} \ln(\sin(2x)) dx - \frac{\pi}{2} \ln 2 $$
> 4. Đổi biến $u = 2x \implies dx = \frac{du}{2}$:
>    $$ \int_0^{\pi/2} \ln(\sin(2x)) dx = \frac{1}{2} \int_0^\pi \ln(\sin u) du $$
> 5. Do tính chất đối xứng qua $\pi/2$: $\int_0^\pi \ln(\sin u) du = 2 \int_0^{\pi/2} \ln(\sin u) du = 2I$.
> 6. Thay vào hệ thức:
>    $$ 2I = \frac{1}{2} (2I) - \frac{\pi}{2} \ln 2 = I - \frac{\pi}{2} \ln 2 \implies I = -\frac{\pi}{2} \ln 2 $$
> 7. **Kết luận**: $I = -\frac{\pi}{2} \ln 2$.
>
---

### Bài 3: Đổi Biến Nghịch Đảo $x \to 1/x$ (Kỷ yếu 2023 GT Bảng A C3)
**Đề bài**: Tính tích phân:
$$ I = \int_0^\infty \frac{\ln x}{1 + x^2} dx $$

> [!hint]- Hướng dẫn
> 1. Tách tích phân thành hai miền:
>    $$ I = \int_0^1 \frac{\ln x}{1 + x^2} dx + \int_1^\infty \frac{\ln x}{1 + x^2} dx = I_1 + I_2 $$
> 2. Trong tích phân $I_2$, thực hiện phép đổi biến nghịch đảo $x = \frac{1}{t} \implies dx = -\frac{dt}{t^2}$:
>    Khi $x = 1 \implies t = 1$; khi $x \to +\infty \implies t \to 0^+$.
>    $$ \ln x = \ln(1/t) = -\ln t $$
>    $$ 1 + x^2 = 1 + \frac{1}{t^2} = \frac{1 + t^2}{t^2} $$
> 3. Thay vào $I_2$:
>    $$ I_2 = \int_1^0 \frac{-\ln t}{\frac{1 + t^2}{t^2}} \left(-\frac{dt}{t^2}\right) = \int_1^0 \frac{\ln t}{1 + t^2} dt = -\int_0^1 \frac{\ln t}{1 + t^2} dt = -I_1 $$
> 4. Do đó:
>    $$ I = I_1 + I_2 = I_1 - I_1 = 0 $$
> 5. **Kết luận**: $I = 0$.
>
---

### Bài 4: Phép Đổi Biến Phân Tuyến Tính (Kỷ yếu 2022 GT Bảng B C2)
**Đề bài**: Tính tích phân:
$$ I = \int_0^1 \frac{\ln(1 + x)}{1 + x^2} dx $$

> [!hint]- Hướng dẫn
> 1. Đặt $x = \frac{1 - t}{1 + t} \iff t = \frac{1 - x}{1 + x}$. Vi phân: $dx = \frac{-2}{(1 + t)^2} dt$.
> 2. Biến đổi:
>    $$ 1 + x = \frac{2}{1 + t} \implies \ln(1 + x) = \ln 2 - \ln(1 + t) $$
>    $$ 1 + x^2 = \frac{2(1 + t^2)}{(1 + t)^2} $$
> 3. Thay vào tích phân:
>    $$ I = \int_1^0 \frac{\ln 2 - \ln(1 + t)}{\frac{2(1 + t^2)}{(1 + t)^2}} \left( \frac{-2}{(1 + t)^2} \right) dt = \int_0^1 \frac{\ln 2 - \ln(1 + t)}{1 + t^2} dt $$
> 4. Tách tích phân:
>    $$ I = \ln 2 \int_0^1 \frac{dt}{1 + t^2} - \int_0^1 \frac{\ln(1 + t)}{1 + t^2} dt = \frac{\pi}{4} \ln 2 - I $$
> 5. Chuyển vế:
>    $$ 2I = \frac{\pi}{4} \ln 2 \implies I = \frac{\pi}{8} \ln 2 $$
> 6. **Kết luận**: $I = \frac{\pi}{8} \ln 2$.
>
---

### Bài 5: Phép Thế Weierstrass Cho Tích Phân Lượng Giác (Kỷ yếu 2019 GT Bảng A C2)
**Đề bài**: Cho $a > b > 0$. Tính tích phân:
$$ I = \int_0^\pi \frac{dx}{a + b\cos x} $$

> [!hint]- Hướng dẫn
> 1. Đặt $t = \tan(x/2) \implies dx = \frac{2dt}{1 + t^2}$ và $\cos x = \frac{1 - t^2}{1 + t^2}$.
>    Khi $x = 0 \implies t = 0$; khi $x \to \pi^- \implies t \to +\infty$.
> 2. Thay vào tích phân:
>    $$ I = \int_0^\infty \frac{\frac{2dt}{1 + t^2}}{a + b \frac{1 - t^2}{1 + t^2}} = \int_0^\infty \frac{2dt}{a(1 + t^2) + b(1 - t^2)} = \int_0^\infty \frac{2dt}{(a - b)t^2 + (a + b)} $$
> 3. Đặt hằng số: $\alpha^2 = a - b > 0$ và $\beta^2 = a + b > 0$:
>    $$ I = \frac{2}{a - b} \int_0^\infty \frac{dt}{t^2 + \frac{a+b}{a-b}} = \frac{2}{a - b} \cdot \sqrt{\frac{a-b}{a+b}} \left[ \arctan\left( t \sqrt{\frac{a-b}{a+b}} \right) \right]_0^\infty $$
> 4. Tính giá trị cận:
>    $$ I = \frac{2}{\sqrt{a^2 - b^2}} \left( \frac{\pi}{2} - 0 \right) = \frac{\pi}{\sqrt{a^2 - b^2}} $$
> 5. **Kết luận**: $I = \frac{\pi}{\sqrt{a^2 - b^2}}$.
>
---

### Bài 6: Đổi Biến Tích Phân Độc Lập Tham Số $\alpha$ (Kỷ yếu 2018 GT Bảng B C3)
**Đề bài**: Cho $\alpha \in \mathbb{R}$. Tính tích phân:
$$ I(\alpha) = \int_0^\infty \frac{dx}{(1 + x^2)(1 + x^\alpha)} $$

> [!hint]- Hướng dẫn
> 1. Thực hiện phép đổi biến nghịch đảo $x = 1/t \implies dx = -dt/t^2$:
>    $$ I(\alpha) = \int_\infty^0 \frac{-dt/t^2}{\left(1 + \frac{1}{t^2}\right)\left(1 + \frac{1}{t^\alpha}\right)} = \int_0^\infty \frac{dt}{\frac{t^2 + 1}{t^2} \cdot \frac{t^\alpha + 1}{t^\alpha} \cdot t^2} = \int_0^\infty \frac{t^\alpha dt}{(1 + t^2)(1 + t^\alpha)} $$
> 2. Đổi lại tên biến $t$ thành $x$:
>    $$ I(\alpha) = \int_0^\infty \frac{x^\alpha dx}{(1 + x^2)(1 + x^\alpha)} $$
> 3. Cộng hai biểu thức của $I(\alpha)$:
>    $$ 2I(\alpha) = \int_0^\infty \frac{1 + x^\alpha}{(1 + x^2)(1 + x^\alpha)} dx = \int_0^\infty \frac{dx}{1 + x^2} $$
> 4. Tính tích phân cơ bản:
>    $$ 2I(\alpha) = [\arctan x]_0^\infty = \frac{\pi}{2} - 0 = \frac{\pi}{2} \implies I(\alpha) = \frac{\pi}{4} $$
> 5. **Kết luận**: $I(\alpha) = \frac{\pi}{4}$ độc lập với mọi giá trị của tham số $\alpha$.
>
---

### Bài 7: Tích Phân Dirichlet Hàm Beta (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Tính tích phân:
$$ I = \int_0^1 x^4 (1 - x)^5 dx $$

> [!hint]- Hướng dẫn
> 1. Nhận dạng hàm Beta: $B(p, q) = \int_0^1 x^{p-1} (1 - x)^{q-1} dx$.
>    Ở đây $p - 1 = 4 \implies p = 5$; $q - 1 = 5 \implies q = 6$.
> 2. Áp dụng hệ thức giữa hàm Beta và hàm Gamma:
>    $$ I = B(5, 6) = \frac{\Gamma(5) \Gamma(6)}{\Gamma(5 + 6)} = \frac{\Gamma(5) \Gamma(6)}{\Gamma(11)} $$
> 3. Với số nguyên: $\Gamma(n) = (n - 1)!$:
>    $$ I = \frac{4! \times 5!}{10!} = \frac{24 \times 120}{3628800} = \frac{2880}{3628800} = \frac{1}{1260} $$
> 4. **Kết luận**: $I = \frac{1}{1260}$.
>
---

### Bài 8: Tích Phân Gauss Đa Chiều Bằng Tọa Độ Cực (Tuyển tập OLP)
**Đề bài**: Cho $a > 0$. Tính tích phân:
$$ I = \iint_{\mathbb{R}^2} e^{-a(x^2 + y^2)} dx dy $$

> [!hint]- Hướng dẫn
> 1. Chuyển sang tọa độ cực: $x = r\cos\theta, y = r\sin\theta$.
>    Miền lấy tích phân: $r \in [0, +\infty), \theta \in [0, 2\pi]$.
>    Định thức Jacobi: $dx dy = r dr d\theta$.
> 2. Tích phân trở thành:
>    $$ I = \int_0^{2\pi} d\theta \int_0^\infty e^{-a r^2} r dr $$
> 3. Tính tích phân:
>    $$ I = 2\pi \left[ -\frac{1}{2a} e^{-a r^2} \right]_0^\infty = 2\pi \cdot \left(0 - \left(-\frac{1}{2a}\right)\right) = \frac{\pi}{a} $$
> 4. **Kết luận**: $I = \frac{\pi}{a}$.
>
---

### Bài 9: Tham Số Hóa Feynman (Tuyển tập OLP)
**Đề bài**: Với $b > a > -1$, tính tích phân:
$$ I = \int_0^1 \frac{x^b - x^a}{\ln x} dx $$

> [!hint]- Hướng dẫn
> 1. Nhận xét rằng:
>    $$ \frac{x^b - x^a}{\ln x} = \int_a^b x^t dt $$
> 2. Biểu diễn lại tích phân ban đầu dưới dạng tích phân kép:
>    $$ I = \int_0^1 \left( \int_a^b x^t dt \right) dx $$
> 3. Đổi thứ tự tích phân theo Định lý Fubini (hàm liên tục và dương trên $[0, 1] \times [a, b]$):
>    $$ I = \int_a^b \left( \int_0^1 x^t dx \right) dt $$
> 4. Tính tích phân trong:
>    $$ \int_0^1 x^t dx = \left[ \frac{x^{t+1}}{t+1} \right]_0^1 = \frac{1}{t+1} \quad (\text{vì } t \ge a > -1) $$
> 5. Tích phân ngoài:
>    $$ I = \int_a^b \frac{dt}{t + 1} = [\ln(t + 1)]_a^b = \ln\left(\frac{b + 1}{a + 1}\right) $$
> 6. **Kết luận**: $I = \ln\left(\frac{b + 1}{a + 1}\right)$.
>
---

### Bài 10: Tích Phân Euler Phản Xạ $\int_0^\infty \frac{dx}{1+x^n}$ (Chuyên sâu)
**Đề bài**: Cho số thực $n > 1$. Chứng minh rằng:
$$ I_n = \int_0^\infty \frac{dx}{1 + x^n} = \frac{\pi}{n \sin(\pi/n)} $$

> [!hint]- Hướng dẫn
> 1. Đổi biến $x^n = t \implies x = t^{1/n}, dx = \frac{1}{n} t^{\frac{1}{n} - 1} dt$.
> 2. Thay vào tích phân:
>    $$ I_n = \frac{1}{n} \int_0^\infty \frac{t^{\frac{1}{n} - 1}}{1 + t} dt $$
> 3. Nhận dạng hàm Beta:
>    $$ B(p, 1-p) = \int_0^\infty \frac{t^{p-1}}{1 + t} dt \qquad \text{với } p = \frac{1}{n} \in (0, 1) $$
> 4. Áp dụng công thức phản xạ Euler:
>    $$ B\left(\frac{1}{n}, 1 - \frac{1}{n}\right) = \Gamma\left(\frac{1}{n}\right) \Gamma\left(1 - \frac{1}{n}\right) = \frac{\pi}{\sin(\pi/n)} $$
> 5. Nhân với thừa số $\frac{1}{n}$:
>    $$ I_n = \frac{\pi}{n \sin(\pi/n)} $$
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, KACZOR–NOWAK & BERKELEY)

### Bài 11 (⭐⭐⭐ — Putnam 2005 A5): Tích phân kinh điển $\int_0^1 \frac{\ln(x+1)}{x^2 + 1}\,dx$
**Đề bài**: Tính chính xác $I = \int_0^1 \frac{\ln(1 + x)}{1 + x^2}\,dx$.

> [!hint]- Hướng dẫn
> 1. Đặt $x = \tan\theta$ ($\theta \in [0, \pi/4]$), khi đó $dx = \sec^2\theta\,d\theta$ nên $I = \int_0^{\pi/4} \ln(1 + \tan\theta)\,d\theta$.
> 2. Dùng phép đổi biến đối xứng $\theta \mapsto \frac{\pi}{4} - \theta$, chú ý $1 + \tan\left(\frac{\pi}{4} - \theta\right) = 1 + \frac{1 - \tan\theta}{1 + \tan\theta} = \frac{2}{1 + \tan\theta}$:
> $$I = \int_0^{\pi/4} \ln\left(\frac{2}{1 + \tan\theta}\right)d\theta = \frac{\pi}{4}\ln 2 - I.$$
> 3. Suy ra $2I = \frac{\pi}{4}\ln 2 \implies I = \frac{\pi}{8}\ln 2$.

### Bài 12 (⭐⭐⭐ — Putnam 1980 A3): Đổi biến đối xứng cho $\int_0^{\pi/2} \frac{dx}{1 + (\tan x)^{\sqrt{2}}}$
**Đề bài**: Với mọi số thực $\alpha \in \mathbb{R}$, tính $I = \int_0^{\pi/2} \frac{dx}{1 + (\tan x)^\alpha}$.

> [!hint]- Hướng dẫn
> 1. Đặt $x = \frac{\pi}{2} - t$: khi đó $\tan\left(\frac{\pi}{2} - t\right) = \cot t = \frac{1}{\tan t}$, nên:
> $$I = \int_0^{\pi/2} \frac{dt}{1 + (\tan t)^{-\alpha}} = \int_0^{\pi/2} \frac{(\tan t)^\alpha}{1 + (\tan t)^\alpha}\,dt.$$
> 2. Cộng hai biểu thức của $I$: $2I = \int_0^{\pi/2} 1\,dt = \frac{\pi}{2} \implies I = \frac{\pi}{4}$ (độc lập với $\alpha$!).

### Bài 13 (⭐⭐⭐⭐ — IMC / Putnam): Phép thế Glasser $\int_{-\infty}^\infty f\left(x - \frac{a}{x}\right)dx = \int_{-\infty}^\infty f(x)\,dx$
**Đề bài**: Cho $a > 0$ và $f \in L^1(\mathbb{R})$. Chứng minh $\int_{-\infty}^\infty f\left(x - \frac{a}{x}\right)\,dx = \int_{-\infty}^\infty f(u)\,du$. Áp dụng tính $\int_{-\infty}^\infty e^{-(x - 1/x)^2}\,dx$.

> [!hint]- Hướng dẫn
> 1. Tách tích phân thành hai nhánh $(-\infty, 0)$ và $(0, +\infty)$. Trên mỗi nhánh, hàm $u = x - \frac{a}{x}$ là song ánh tăng ngặt lên toàn bộ $\mathbb{R}$, với nghiệm $x_\pm(u) = \frac{u \pm \sqrt{u^2 + 4a}}{2}$.
> 2. Tính vi phân: $x_+(u) + x_-(u) = u \implies dx_+ + dx_- = du$ (cả hai đều dương vì $x_+, x_-$ đều tăng theo $u$).
> 3. Cộng hai nhánh: $\int_{-\infty}^\infty f(x - a/x)\,dx = \int_{-\infty}^\infty f(u)(x_+'(u) + x_-'(u))\,du = \int_{-\infty}^\infty f(u)\,du$.
> 4. Áp dụng cho $f(u) = e^{-u^2}, a = 1$: kết quả bằng $\int_{-\infty}^\infty e^{-u^2}\,du = \sqrt{\pi}$.

### Bài 14 (⭐⭐⭐⭐ — Putnam 1998): Tích phân $\int_0^\infty \frac{\ln x}{x^2 + a^2}\,dx$ và $\int_0^\infty \frac{\ln x}{1 + x^2}\,dx$
**Đề bài**: Với $a > 0$, tính $I(a) = \int_0^\infty \frac{\ln x}{x^2 + a^2}\,dx$.

> [!hint]- Hướng dẫn
> 1. Đặt $x = \frac{a^2}{t}$ ($dx = -\frac{a^2}{t^2}dt$):
> $$I(a) = \int_0^\infty \frac{\ln(a^2/t)}{a^4/t^2 + a^2} \frac{a^2}{t^2}\,dt = \int_0^\infty \frac{2\ln a - \ln t}{a^2 + t^2}\,dt = 2\ln a \int_0^\infty \frac{dt}{a^2 + t^2} - I(a).$$
> 2. Suy ra $2I(a) = 2\ln a \cdot \frac{\pi}{2a} \implies I(a) = \frac{\pi \ln a}{2a}$ (khi $a = 1$, $I(1) = 0$).

### Bài 15 (⭐⭐⭐⭐ — IMC / Kaczor–Nowak): Tích phân logarit $\int_0^1 \frac{\ln x}{1 - x^2}\,dx$ qua chuỗi và đổi biến
**Đề bài**: Tính $J = \int_0^1 \frac{\ln x}{1 - x}\,dx$ và $K = \int_0^1 \frac{\ln x}{1 + x}\,dx$ dựa trên giá trị $\zeta(2) = \frac{\pi^2}{6}$.

> [!hint]- Hướng dẫn
> 1. Khai triển $\frac{1}{1-x} = \sum_{n=0}^\infty x^n$ (dương, dùng MCT hoặc tích phân từng số hạng):
> $$J = \sum_{n=0}^\infty \int_0^1 x^n \ln x\,dx = -\sum_{n=0}^\infty \frac{1}{(n+1)^2} = -\frac{\pi^2}{6}.$$
> 2. Tương tự $K = \sum_{n=0}^\infty (-1)^n \int_0^1 x^n \ln x\,dx = -\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n^2} = -\frac{1}{2}\zeta(2) = -\frac{\pi^2}{12}$.
> 3. Cộng lại cho ngay $\int_0^1 \frac{\ln x}{1 - x^2}\,dx = \frac{J + K}{2} = -\frac{\pi^2}{8}$.


### Bài 16 (⭐⭐ — Vở OLP 2026 (P4-C1)): Tích phân phân thức lượng giác $\int_0^{\pi/2} \frac{\alpha\sin x + \beta\cos x}{\alpha\cos x + \beta\sin x}\,dx$
**Đề bài**: Tính tích phân $I = \int_0^{\pi/2} \dfrac{\alpha\sin x + \beta\cos x}{\alpha\cos x + \beta\sin x}\,dx$ với $\alpha \ge \beta > 0$.

> [!hint]- Hướng dẫn
> 1. Biểu diễn tử số theo mẫu số $u(x) = \alpha\cos x + \beta\sin x$ và đạo hàm $u'(x) = -\alpha\sin x + \beta\cos x$:
>    $$\alpha\sin x + \beta\cos x = \frac{2\alpha\beta}{\alpha^2 + \beta^2}\,u(x) + \frac{\beta^2 - \alpha^2}{\alpha^2 + \beta^2}\,u'(x).$$
> 2. Lấy nguyên hàm trên $[0, \pi/2]$ (chú ý $u(0) = \alpha$, $u(\pi/2) = \beta$):
>    $$I = \frac{\pi\alpha\beta}{\alpha^2 + \beta^2} + \frac{\alpha^2 - \beta^2}{\alpha^2 + \beta^2}\ln\frac{\alpha}{\beta}.$$

### Bài 17 (⭐⭐⭐ — Vở OLP 2026 (P4-C8)): Đối xứng $x \mapsto -x$ kết hợp hạt nhân Dirichlet: $\int_{-\pi}^\pi \frac{\sin(nx)}{(1+2026^x)\sin x}\,dx$
**Đề bài**: Tính tích phân $I_n = \int_{-\pi}^{\pi} \dfrac{\sin(nx)}{(1 + 2026^x)\sin x}\,dx$ với $n \in \mathbb{N}^*$.

> [!hint]- Hướng dẫn
> 1. Đổi biến $x = -t$ và dùng tính chẵn của hàm $g(x) = \frac{\sin(nx)}{\sin x}$ kết hợp $\frac{1}{1+2026^x} + \frac{1}{1+2026^{-x}} = 1$:
>    $$I_n = \frac{1}{2}\int_{-\pi}^{\pi} \frac{\sin(nx)}{\sin x}\,dx = \int_0^{\pi} \frac{\sin(nx)}{\sin x}\,dx.$$
> 2. Lập hệ thức truy hồi: $I_n - I_{n-2} = \int_0^\pi \frac{\sin(nx) - \sin((n-2)x)}{\sin x}\,dx = 2\int_0^\pi \cos\bigl((n-1)x\bigr)\,dx = 0$ ($\forall n \ge 3$).
> 3. Tính trực tiếp $I_1 = \pi$ và $I_2 = \int_0^\pi 2\cos x\,dx = 0$. Vậy $I_n = \pi$ nếu $n$ lẻ và $I_n = 0$ nếu $n$ chẵn.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ đổi biến chính | Biến đổi mấu chốt |
|---------------|-------------------------|-------------------|
| **Cận $[0, \pi]$ chứa $x \sin x$** | King's Property $x \to \pi - x$ | $2I = \pi \int_0^\pi f(\sin x) dx$ khử sạch thừa số $x$ |
| **Hàm lượng giác đối xứng $[0, \pi/2]$** | $x \to \pi/2 - x$ | Chuyển $\sin \leftrightarrow \cos$, cộng lại dùng $\sin(2x)$ |
| **Cận $[0, \infty)$ chứa hàm nghịch đảo** | $x \to 1/t$ | $dx = -dt/t^2$, triệt tiêu mẫu $1+x^2$ |
| **Hàm chứa $\ln(1+x)$ trên $[0, 1]$** | Phân tuyến tính $x = \frac{1-t}{1+t}$ | Đưa về $\ln 2 - \ln(1+t)$, sinh ra phương trình $2I = \frac{\pi}{4}\ln 2$ |
| **Phân thức lượng giác $R(\sin x, \cos x)$** | Weierstrass $t = \tan(x/2)$ | Đưa về tích phân phân thức hữu tỉ đại số |
| **Lũy thừa thực $x^p(1-x)^q$** | Hàm Beta $B(p, q)$ | Đổi biến về Gamma hoặc công thức phản xạ Euler |
| **Tích phân bội trên miền đối xứng** | Tọa độ cực / Tọa độ cầu | Nhân định thức Jacobi $r$ hoặc $r^2\sin\phi$ |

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
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |
| Bài 10 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Quên đổi cận khi đổi biến | Thói quen tính tích phân bất định | Luôn viết bảng đổi cận ngay sau dòng đặt biến |
| 2 | Quên vi phân phụ khi đổi biến $x \to 1/t$ | Bỏ quên $dx = -dt/t^2$ | Luôn tính $dx$ tường minh, không bao giờ viết thiếu $t^2$ ở mẫu |
| 3 | Bỏ sót định thức Jacobi trong tích phân bội | Tưởng $dx dy = dr d\theta$ | Khắc ghi phần tử diện tích tọa độ cực là $r dr d\theta$, tọa độ cầu là $r^2\sin\phi dr d\phi d\theta$ |
| 4 | Nhầm cận khi áp dụng Weierstrass | Quên rằng $\tan(x/2)$ gián đoạn tại $\pi$ | Nếu cận qua $\pi$, phải chia đôi miền tích phân trước |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tính tích phân:
> $$ I = \int_0^{\pi/2} \frac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}} dx $$
> 
> **Lời giải**:
> 1. **Áp dụng phép đổi biến đối xứng cận**:
>    - Đặt $t = \frac{\pi}{2} - x \implies dx = -dt$.
>    - Khi $x = 0 \implies t = \frac{\pi}{2}$; khi $x = \frac{\pi}{2} \implies t = 0$.
>    - Ta có:
>      $$ \sin x = \sin\left(\frac{\pi}{2} - t\right) = \cos t $$
>      $$ \cos x = \cos\left(\frac{\pi}{2} - t\right) = \sin t $$
> 2. **Biểu diễn lại tích phân**:
>    $$ I = \int_{\pi/2}^0 \frac{\sqrt{\cos t}}{\sqrt{\cos t} + \sqrt{\sin t}} (-dt) = \int_0^{\pi/2} \frac{\sqrt{\cos t}}{\sqrt{\sin t} + \sqrt{\cos t}} dt $$
>    Đổi tên biến lấy tích phân từ $t$ thành $x$:
>    $$ I = \int_0^{\pi/2} \frac{\sqrt{\cos x}}{\sqrt{\sin x} + \sqrt{\cos x}} dx $$
> 3. **Cộng hai biểu thức của tích phân**:
>    $$ 2I = \int_0^{\pi/2} \frac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}} dx + \int_0^{\pi/2} \frac{\sqrt{\cos x}}{\sqrt{\sin x} + \sqrt{\cos x}} dx $$
>    $$ = \int_0^{\pi/2} \frac{\sqrt{\sin x} + \sqrt{\cos x}}{\sqrt{\sin x} + \sqrt{\cos x}} dx = \int_0^{\pi/2} 1 \, dx $$
> 4. **Tính tích phân đơn giản**:
>    $$ 2I = [x]_0^{\pi/2} = \frac{\pi}{2} \implies I = \frac{\pi}{4} $$
> 
> **Kết luận**: $I = \frac{\pi}{4}$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Change-Variables]]
- **Chuyên đề Đổi thứ tự tích phân**: [[Pattern-GT-Double-Integral-Change-Order]]
- **Chuyên đề Tích phân Suy rộng**: [[Pattern-GT-Improper-Integral]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
