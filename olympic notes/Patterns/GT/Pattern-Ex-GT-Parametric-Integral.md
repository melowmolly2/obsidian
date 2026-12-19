---
title: "[Pattern-Ex] Tích Phân Phụ Thuộc Tham Số - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern-Ex] Parametric Integral"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Parametric-Integral]]"
  - "[[Pattern-GT-Improper-Integral]]"
  - "[[Pattern-GT-Double-Integral-Change-Order]]"
priority: core
study_status: todo
---

# 🎯 TÍCH PHÂN PHỤ THUỘC THAM SỐ - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Kỹ thuật Feynman / Đạo hàm dưới dấu tích phân Leibniz / Thiết lập PTVP cho tích phân trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 4 | Kỹ thuật Feynman triệt tiêu mẫu $\ln x$: $I(a) = \int_0^1 \frac{x^a - 1}{\ln x} dx$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=9\|Giải tích tuần 4 (Tích phân).pdf]] | 9 | ⭐⭐ | | | $I'(a) = \frac{1}{a + 1} \implies \ln(a + 1)$ |
| 2 | GT 2026 Tuần 5 | Tích phân Dirichlet $\int_0^\infty \frac{\sin x}{x} dx = \frac{\pi}{2}$ | *(Chưa có PDF: `Giải tích btvn tuần 5.pdf`)* | 4 | ⭐⭐⭐ | | | Nhân tử suy giảm $e^{-tx}$ |
| 3 | Kỷ yếu 2023 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=18\|OTSV2023_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Tích phân Poisson-Laplace $\int_0^\infty \frac{\cos(ax)}{1 + x^2} dx$ |
| 4 | Kỷ yếu 2022 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=26\|OTSV2022_Ky_yeu.pdf]] | 26 | ⭐⭐⭐ | | | Tích phân dao động Gauss $\int_0^\infty e^{-x^2} \cos(2ax) dx$ |
| 5 | Kỷ yếu 2019 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=10\|OTSV2019_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Tích phân hàm lượng giác ngược $\int_0^\infty \frac{\arctan(ax)}{x(1 + x^2)} dx$ |
| 6 | `ly thuyet tich phan (1).pdf` | Đạo hàm hàm tích phân có hai cận biến thiên Leibniz | [[olympic notes/2026/pdf_sources/ly thuyet tich phan (1).pdf#page=15\|ly thuyet tich phan (1).pdf]] | 15 | ⭐⭐ | | | Nhớ hai số hạng thế cận |
| 7 | Tuyển chọn OLP | Tích phân bình phương Dirichlet $\int_0^\infty \frac{\sin^2 x}{x^2} dx = \frac{\pi}{2}$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | $I(t) = \int_0^\infty \frac{\sin^2(tx)}{x^2} dx$ |
| 8 | Tuyển chọn OLP | Tích phân hiệu mũ kết hợp Frullani $\int_0^\infty \frac{1 - e^{-ax}}{x} e^{-bx} dx$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Đạo hàm theo tham số $a$ |
| 9 | Tuyển chọn OLP | Tích phân Serret $\int_0^1 \frac{\ln(1 + x)}{1 + x^2} dx = \frac{\pi}{8} \ln 2$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Chèn tham số $I(a) = \int_0^1 \frac{\ln(1 + ax)}{1 + x^2} dx$ |
| 10 | Đề thi OLP Nâng cao | Tích phân suy rộng Euler $\int_0^\infty \frac{x^{p-1}}{1 + x} dx = \frac{\pi}{\sin(\pi p)}$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Công thức phản xạ Gamma |
| 11 | Feynman / Putnam | Tích phân $I(a) = \int_0^\pi \ln(1 - 2a\cos x + a^2)\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam / Berkeley | Tích phân Gauss có dịch tần số $\int_{-\infty}^\infty e^{-x^2}\cos(tx)\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | IMC / Kaczor–Nowak | Tích phân $\int_0^\infty e^{-a x^2 - b/x^2}\,dx$ ($a, b > 0$) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Putnam 1992 / Feynman | Tích phân $\int_0^1 \frac{x^b - x^a}{\ln x}\,dx$ và mở rộng $\int_0^\infty \frac{e^{-ax} - e^{-bx}}{x}\cos(tx)\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC 2014 | Tích phân Ahmed / $\int_0^\infty \frac{\arctan(ax) - \arctan(bx)}{x}\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Kỹ Thuật Feynman Cho Mẫu $\ln x$ (GT 2026 Tuần 4)
**Đề bài**: Tính $I(a) = \int_0^1 \frac{x^a - 1}{\ln x} dx$ với $a > -1$.

> [!hint]- Hướng dẫn
> 1. Đạo hàm theo tham số $a$:
>    $$ I'(a) = \int_0^1 \frac{\partial}{\partial a}\left(\frac{x^a - 1}{\ln x}\right) dx = \int_0^1 \frac{x^a \ln x}{\ln x} dx = \int_0^1 x^a dx $$
> 2. Tính tích phân cơ bản:
>    $$ I'(a) = \left[ \frac{x^{a+1}}{a + 1} \right]_0^1 = \frac{1}{a + 1} $$
> 3. Lấy nguyên hàm: $I(a) = \ln(a + 1) + C$.
> 4. Tại $a = 0$: $I(0) = \int_0^1 0 \, dx = 0 \implies \ln(1) + C = 0 \implies C = 0$.
> 5. **Kết luận**: $I(a) = \ln(a + 1)$.
>
---

### Bài 2: Tích Phân Dirichlet (GT 2026 Tuần 5)
**Đề bài**: Tính $J = \int_0^{+\infty} \frac{\sin x}{x} dx$.

> [!hint]- Hướng dẫn
> 1. Chèn tham số mũ phụ: $I(t) = \int_0^{+\infty} e^{-tx} \frac{\sin x}{x} dx$ ($t \ge 0$).
> 2. Rõ ràng $I(0) = J$ và $\lim_{t \to +\infty} I(t) = 0$.
> 3. Đạo hàm theo $t$ với $t > 0$:
>    $$ I'(t) = \int_0^{+\infty} -e^{-tx} \sin x dx = -\frac{1}{t^2 + 1} $$
> 4. Nguyên hàm: $I(t) = -\arctan t + C$.
> 5. Cho $t \to +\infty \implies -\frac{\pi}{2} + C = 0 \implies C = \frac{\pi}{2}$.
> 6. Cho $t \to 0^+ \implies I(0) = \frac{\pi}{2} - \arctan 0 = \frac{\pi}{2}$.
> 7. **Kết luận**: $J = \frac{\pi}{2}$.
>
---

### Bài 3: Tích Phân Poisson-Laplace (Kỷ yếu 2023 GT Bảng A C2)
**Đề bài**: Tính $I(a) = \int_0^{+\infty} \frac{\cos(ax)}{1 + x^2} dx$ với $a > 0$.

> [!hint]- Hướng dẫn
> 1. Biểu diễn phân thức qua tích phân theo biến $y$:
>    $$ \frac{1}{1 + x^2} = \int_0^{+\infty} e^{-y(1 + x^2)} dy = \int_0^{+\infty} e^{-y} e^{-y x^2} dy $$
> 2. Hoán đổi thứ tự tích phân (Fubini):
>    $$ I(a) = \int_0^{+\infty} e^{-y} \left( \int_0^{+\infty} e^{-y x^2} \cos(ax) dx \right) dy $$
> 3. Tích phân trong là tích phân Gauss: $\int_0^{+\infty} e^{-y x^2} \cos(ax) dx = \frac{\sqrt{\pi}}{2\sqrt{y}} e^{-\frac{a^2}{4y}}$.
> 4. Thay vào:
>    $$ I(a) = \frac{\sqrt{\pi}}{2} \int_0^{+\infty} y^{-1/2} e^{-\left(y + \frac{a^2}{4y}\right)} dy $$
> 5. Đổi biến số đối xứng đưa về tích phân chuẩn thu được: $I(a) = \frac{\pi}{2} e^{-a}$.
> 6. **Kết luận**: $I(a) = \frac{\pi}{2} e^{-a}$.
>
---

### Bài 4: Tích Phân Dao Động Gauss (Kỷ yếu 2022 GT Bảng B C2)
**Đề bài**: Tính $I(a) = \int_0^{+\infty} e^{-x^2} \cos(2ax) dx$.

> [!hint]- Hướng dẫn
> 1. Đạo hàm theo $a$:
>    $$ I'(a) = \int_0^{+\infty} -2x e^{-x^2} \sin(2ax) dx $$
> 2. Tích phân từng phần với $dv = -2x e^{-x^2} dx = d(e^{-x^2})$ và $u = \sin(2ax)$:
>    $$ I'(a) = [e^{-x^2} \sin(2ax)]_0^{+\infty} - \int_0^{+\infty} e^{-x^2} [2a \cos(2ax)] dx = 0 - 2a I(a) $$
> 3. Giải PTVP: $I'(a) = -2a I(a) \implies I(a) = C e^{-a^2}$.
> 4. Tại $a = 0$: $I(0) = \int_0^{+\infty} e^{-x^2} dx = \frac{\sqrt{\pi}}{2} \implies C = \frac{\sqrt{\pi}}{2}$.
> 5. **Kết luận**: $I(a) = \frac{\sqrt{\pi}}{2} e^{-a^2}$.
>
---

### Bài 5: Tích Phân Hàm Lượng Giác Ngược (Kỷ yếu 2019 GT Bảng A C1)
**Đề bài**: Tính $I(a) = \int_0^{+\infty} \frac{\arctan(ax)}{x(1 + x^2)} dx$ với $a \ge 0$.

> [!hint]- Hướng dẫn
> 1. Đạo hàm theo tham số $a$:
>    $$ I'(a) = \int_0^{+\infty} \frac{x}{1 + a^2 x^2} \cdot \frac{1}{x(1 + x^2)} dx = \int_0^{+\infty} \frac{dx}{(1 + a^2 x^2)(1 + x^2)} $$
> 2. Phân tích phân thức hữu tỉ (khi $a \neq 1$):
>    $$ \frac{1}{(1 + a^2 x^2)(1 + x^2)} = \frac{1}{1 - a^2} \left[ \frac{1}{1 + x^2} - \frac{a^2}{1 + a^2 x^2} \right] $$
> 3. Tính tích phân:
>    $$ I'(a) = \frac{1}{1 - a^2} \left[ \frac{\pi}{2} - a \cdot \frac{\pi}{2} \right] = \frac{\pi}{2(1 - a^2)} (1 - a) = \frac{\pi}{2(1 + a)} $$
> 4. Tích phân tìm $I(a)$:
>    $$ I(a) = \int \frac{\pi}{2(1 + a)} da = \frac{\pi}{2} \ln(1 + a) + C $$
> 5. Tại $a = 0$: $I(0) = 0 \implies C = 0$.
> 6. **Kết luận**: $I(a) = \frac{\pi}{2} \ln(1 + a)$.
>
---

### Bài 6: Đạo Hàm Hàm Tích Phân Cận Biến Thiên (`ly thuyet tich phan (1).pdf`)
**Đề bài**: Cho $F(t) = \int_t^{t^2} \sqrt{1 + x^3} dx$. Tính $F'(1)$.

> [!hint]- Hướng dẫn
> 1. Áp dụng công thức Leibniz cho $a(t) = t, b(t) = t^2$ và $f(x, t) = \sqrt{1 + x^3}$ (không phụ thuộc trực tiếp vào $t$):
>    $$ F'(t) = f(b(t), t) \cdot b'(t) - f(a(t), t) \cdot a'(t) + \int_{a(t)}^{b(t)} \frac{\partial f}{\partial t} dx $$
> 2. Vì $\frac{\partial f}{\partial t} = 0$, số hạng tích phân triệt tiêu.
> 3. Ta có: $b'(t) = 2t$, $a'(t) = 1$.
>    $$ F'(t) = \sqrt{1 + (t^2)^3} \cdot (2t) - \sqrt{1 + t^3} \cdot 1 = 2t \sqrt{1 + t^6} - \sqrt{1 + t^3} $$
> 4. Thay $t = 1$:
>    $$ F'(1) = 2(1) \sqrt{1 + 1} - \sqrt{1 + 1} = 2\sqrt{2} - \sqrt{2} = \sqrt{2} $$
> 5. **Kết luận**: $F'(1) = \sqrt{2}$.
>
---

### Bài 7: Tích Phân Bình Phương Dirichlet (Tuyển chọn OLP)
**Đề bài**: Tính tích phân $J = \int_0^{+\infty} \frac{\sin^2 x}{x^2} dx$.

> [!hint]- Hướng dẫn
> 1. Chèn tham số: $I(t) = \int_0^{+\infty} \frac{\sin^2(tx)}{x^2} dx$ ($t \ge 0$).
> 2. Rõ ràng $I(0) = 0$ và $I(1) = J$.
> 3. Đạo hàm theo $t$:
>    $$ I'(t) = \int_0^{+\infty} \frac{2\sin(tx) \cos(tx) \cdot x}{x^2} dx = \int_0^{+\infty} \frac{\sin(2tx)}{x} dx $$
> 4. Theo kết quả tích phân Dirichlet (Bài 2), với $t > 0$:
>    $$ \int_0^{+\infty} \frac{\sin(2tx)}{x} dx = \frac{\pi}{2} $$
> 5. Do đó $I'(t) = \frac{\pi}{2}$ là hằng số với mọi $t > 0$.
> 6. Tích phân hai vế từ $0$ đến $1$:
>    $$ I(1) - I(0) = \int_0^1 \frac{\pi}{2} dt = \frac{\pi}{2} \implies J = \frac{\pi}{2} $$
> 7. **Kết luận**: $\int_0^{+\infty} \frac{\sin^2 x}{x^2} dx = \frac{\pi}{2}$.
>
---

### Bài 8: Tích Phân Hiệu Mũ Phân Nhánh (Tuyển chọn OLP)
**Đề bài**: Cho $a, b > 0$. Tính $I(a, b) = \int_0^{+\infty} \frac{1 - e^{-ax}}{x} e^{-bx} dx$.

> [!hint]- Hướng dẫn
> 1. Cố định $b > 0$, coi tích phân là hàm theo $a$: $I(a) = \int_0^{+\infty} \frac{e^{-bx} - e^{-(a+b)x}}{x} dx$.
> 2. Đạo hàm theo $a$:
>    $$ I'(a) = \int_0^{+\infty} \frac{x e^{-(a+b)x}}{x} dx = \int_0^{+\infty} e^{-(a+b)x} dx = \left[ -\frac{e^{-(a+b)x}}{a + b} \right]_0^{+\infty} = \frac{1}{a + b} $$
> 3. Nguyên hàm theo $a$:
>    $$ I(a) = \ln(a + b) + C $$
> 4. Tại $a = 0$: $I(0) = \int_0^{+\infty} 0 \, dx = 0 \implies \ln b + C = 0 \implies C = -\ln b$.
> 5. Suy ra: $I(a) = \ln(a + b) - \ln b = \ln\left( \frac{a + b}{b} \right) = \ln\left( 1 + \frac{a}{b} \right)$.
> 6. **Kết luận**: $I(a, b) = \ln\left( 1 + \frac{a}{b} \right)$.
>
---

### Bài 9: Tích Phân Serret (Tuyển chọn OLP)
**Đề bài**: Tính $J = \int_0^1 \frac{\ln(1 + x)}{1 + x^2} dx$.

> [!hint]- Hướng dẫn
> 1. Chèn tham số: $I(a) = \int_0^1 \frac{\ln(1 + ax)}{1 + x^2} dx$ với $a \in [0, 1]$.
>    Khi đó $I(0) = 0$ và $I(1) = J$.
> 2. Đạo hàm theo $a$:
>    $$ I'(a) = \int_0^1 \frac{x}{(1 + ax)(1 + x^2)} dx $$
> 3. Phân tích phân thức hữu tỉ:
>    $$ \frac{x}{(1 + ax)(1 + x^2)} = \frac{1}{1 + a^2} \left[ -\frac{a}{1 + ax} + \frac{x + a}{1 + x^2} \right] $$
> 4. Lấy tích phân từ $0$ đến $1$:
>    $$ \int_0^1 \frac{-a}{1 + ax} dx = [-\ln(1 + ax)]_0^1 = -\ln(1 + a) $$
>    $$ \int_0^1 \frac{x}{1 + x^2} dx = \left[ \frac{1}{2} \ln(1 + x^2) \right]_0^1 = \frac{1}{2} \ln 2 $$
>    $$ \int_0^1 \frac{a}{1 + x^2} dx = [a \arctan x]_0^1 = \frac{\pi}{4} a $$
> 5. Suy ra:
>    $$ I'(a) = \frac{1}{1 + a^2} \left( -\ln(1 + a) + \frac{1}{2}\ln 2 + \frac{\pi}{4} a \right) $$
> 6. Tích phân từ $0$ đến $1$:
>    $$ \int_0^1 I'(a) da = I(1) - I(0) = J $$
>    Vế phải có số hạng $-\int_0^1 \frac{\ln(1 + a)}{1 + a^2} da = -J$.
>    Chuyển vế:
>    $$ 2J = \frac{1}{2}\ln 2 \int_0^1 \frac{da}{1 + a^2} + \frac{\pi}{4} \int_0^1 \frac{a da}{1 + a^2} = \frac{1}{2}\ln 2 \left(\frac{\pi}{4}\right) + \frac{\pi}{4} \left(\frac{1}{2}\ln 2\right) = \frac{\pi}{4} \ln 2 $$
> 7. Chia cho 2: $J = \frac{\pi}{8} \ln 2$.
> 8. **Kết luận**: $J = \frac{\pi}{8} \ln 2$.
>
---

### Bài 10: Tích Phân Phản Xạ Euler (Đề thi OLP Nâng cao)
**Đề bài**: Cho $p \in (0, 1)$. Tính $I(p) = \int_0^{+\infty} \frac{x^{p-1}}{1 + x} dx$.

> [!hint]- Hướng dẫn
> 1. Nhận dạng hàm Beta:
>    $$ B(p, 1 - p) = \int_0^{+\infty} \frac{x^{p-1}}{1 + x} dx $$
> 2. Theo hệ thức liên hệ Gamma-Beta:
>    $$ B(p, 1 - p) = \frac{\Gamma(p)\Gamma(1 - p)}{\Gamma(1)} = \Gamma(p)\Gamma(1 - p) $$
> 3. Áp dụng Công thức phản xạ Euler (Euler's Reflection Formula):
>    $$ \Gamma(p)\Gamma(1 - p) = \frac{\pi}{\sin(\pi p)} $$
> 4. **Kết luận**: $I(p) = \frac{\pi}{\sin(\pi p)}$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, KACZOR–NOWAK & FEYNMAN)

### Bài 11 (⭐⭐⭐ — Feynman / Putnam): Tích phân $I(a) = \int_0^\pi \ln(1 - 2a\cos x + a^2)\,dx$
**Đề bài**: Tính $I(a) = \int_0^\pi \ln(1 - 2a\cos x + a^2)\,dx$ với mọi $a \in \mathbb{R} \setminus \{\pm 1\}$ bằng đạo hàm dưới dấu tích phân (hoặc mẹo nhân đôi góc).

> [!hint]- Hướng dẫn
> 1. **Cách Feynman**: Với $|a| < 1$, lấy đạo hàm theo $a$:
> $$I'(a) = \int_0^\pi \frac{2a - 2\cos x}{1 - 2a\cos x + a^2}\,dx = \frac{1}{a}\int_0^\pi \left(1 - \frac{1 - a^2}{1 - 2a\cos x + a^2}\right)dx.$$
> 2. Biết tích phân nhân Poisson $\int_0^\pi \frac{1 - a^2}{1 - 2a\cos x + a^2}\,dx = \pi$ (với $|a| < 1$), suy ra $I'(a) = \frac{1}{a}(\pi - \pi) = 0$. Vì $I(0) = 0$, ta có $I(a) = 0$ với mọi $|a| < 1$.
> 3. Với $|a| > 1$, đặt $a = 1/b$ ($|b| < 1$): $\ln(1 - 2a\cos x + a^2) = 2\ln|a| + \ln(1 - 2b\cos x + b^2)$, nên $I(a) = 2\pi\ln|a| + I(b) = 2\pi\ln|a|$.

### Bài 12 (⭐⭐⭐ — Putnam / Berkeley): Tích phân Gauss có dịch tần số $\int_{-\infty}^\infty e^{-x^2}\cos(tx)\,dx$
**Đề bài**: Tính $I(t) = \int_{-\infty}^\infty e^{-x^2}\cos(tx)\,dx$ ($t \in \mathbb{R}$) bằng cách thiết lập phương trình vi phân cấp 1 cho $I(t)$.

> [!hint]- Hướng dẫn
> 1. Đạo hàm dưới dấu tích phân (hợp lệ vì $|-x e^{-x^2}\sin(tx)| \le |x|e^{-x^2} \in L^1(\mathbb{R})$):
> $$I'(t) = -\int_{-\infty}^\infty x e^{-x^2} \sin(tx)\,dx.$$
> 2. Tích phân từng phần với $u = \sin(tx), dv = -x e^{-x^2}dx \implies v = \frac{1}{2}e^{-x^2}$:
> $$I'(t) = \left[\frac{1}{2}e^{-x^2}\sin(tx)\right]_{-\infty}^\infty - \frac{t}{2}\int_{-\infty}^\infty e^{-x^2}\cos(tx)\,dx = -\frac{t}{2} I(t).$$
> 3. Giải ODE với $I(0) = \int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$ thu được $I(t) = \sqrt{\pi}\,e^{-t^2/4}$.

### Bài 13 (⭐⭐⭐⭐ — IMC / Kaczor–Nowak): Tích phân $\int_0^\infty e^{-a x^2 - b/x^2}\,dx$ ($a, b > 0$)
**Đề bài**: Với $a, b > 0$, tính $J(a, b) = \int_0^\infty e^{-a x^2 - \frac{b}{x^2}}\,dx$.

> [!hint]- Hướng dẫn
> 1. Đổi biến $u = \sqrt{a}\,x$ đưa về $J(a, b) = \frac{1}{\sqrt{a}} F(\sqrt{ab})$ với $F(c) = \int_0^\infty e^{-u^2 - c^2/u^2}\,du$ ($c > 0$).
> 2. Lấy đạo hàm theo $c$: $F'(c) = -2c \int_0^\infty \frac{1}{u^2} e^{-u^2 - c^2/u^2}\,du$.
> 3. Đổi biến $v = \frac{c}{u}$ ($dv = -\frac{c}{u^2}du$): $F'(c) = -2\int_0^\infty e^{-c^2/v^2 - v^2}\,dv = -2 F(c)$.
> 4. Giải ODE $F'(c) = -2F(c)$ với $F(0^+) = \frac{\sqrt{\pi}}{2}$ cho $F(c) = \frac{\sqrt{\pi}}{2}e^{-2c}$. Vậy $J(a, b) = \frac{1}{2}\sqrt{\frac{\pi}{a}}\,e^{-2\sqrt{ab}}$.

### Bài 14 (⭐⭐⭐⭐ — Putnam 1992 / Feynman): Tích phân $\int_0^1 \frac{x^b - x^a}{\ln x}\,dx$ và mở rộng $\int_0^\infty \frac{e^{-ax} - e^{-bx}}{x}\cos(tx)\,dx$
**Đề bài**: Với $a, b > 0$ và $t \in \mathbb{R}$, tính $K(a, b, t) = \int_0^\infty \frac{e^{-ax} - e^{-bx}}{x}\cos(tx)\,dx$.

> [!hint]- Hướng dẫn
> 1. Viết $\frac{e^{-ax} - e^{-bx}}{x} = \int_a^b e^{-ux}\,du$ và đổi thứ tự tích phân (Fubini hợp lệ vì $|e^{-ux}\cos(tx)| \le e^{-ux}$ khả tích trên $[a, b] \times [0, \infty)$):
> $$K(a, b, t) = \int_a^b \left(\int_0^\infty e^{-ux}\cos(tx)\,dx\right)du = \int_a^b \frac{u}{u^2 + t^2}\,du.$$
> 2. Tính tích phân cơ bản thu được $K(a, b, t) = \frac{1}{2}\ln\left(\frac{b^2 + t^2}{a^2 + t^2}\right)$.

### Bài 15 (⭐⭐⭐⭐ — IMC 2014): Tích phân Ahmed / $\int_0^\infty \frac{\arctan(ax) - \arctan(bx)}{x}\,dx$
**Đề bài**: Cho $a, b > 0$. Tính $I(a, b) = \int_0^\infty \frac{\arctan(ax) - \arctan(bx)}{x}\,dx$.

> [!hint]- Hướng dẫn
> 1. Xem $I(a, b)$ là hàm theo $a$ (cố định $b$) và lấy đạo hàm dưới dấu tích phân (hoặc viết $\arctan(ax) - \arctan(bx) = \int_b^a \frac{x}{1 + u^2 x^2}\,du$):
> $$I(a, b) = \int_0^\infty \int_b^a \frac{1}{1 + u^2 x^2}\,du\,dx = \int_b^a \left(\int_0^\infty \frac{dx}{1 + u^2 x^2}\right)du.$$
> 2. Tích phân trong bằng $\frac{1}{u}\left[\arctan(ux)\right]_0^\infty = \frac{\pi}{2u}$.
> 3. Do đó $I(a, b) = \frac{\pi}{2}\int_b^a \frac{du}{u} = \frac{\pi}{2}\ln\left(\frac{a}{b}\right)$ (đây cũng là một trường hợp đặc biệt của tích phân Frullani!).

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Kỹ thuật chèn tham số chính | Biến đổi then chốt |
|---------------|-----------------------------|--------------------|
| **Mẫu số có $\ln x$ trên $[0, 1]$** | Đặt $I(a) = \int_0^1 \frac{x^a - 1}{\ln x} dx$ | Đạo hàm triệt tiêu $\ln x \implies I'(a) = \frac{1}{a + 1}$ |
| **Mẫu số có $x$ trên $[0, \infty)$** | Nhân thêm $e^{-tx}$ (Feynman) | Biến đổi Laplace $\implies I'(t) = -\frac{1}{t^2 + 1}$ |
| **Hàm dao động $\cos(ax)$ hoặc $\sin(ax)$** | Đạo hàm đưa về PTVP | Tích phân từng phần thu được $I'(a) = -2a I(a)$ hoặc $I'' - I = 0$ |
| **Hai cận phụ thuộc $t$** | Công thức Leibniz đầy đủ | $f(b(t), t)b'(t) - f(a(t), t)a'(t) + \int \frac{\partial f}{\partial t}$ |
| **Hàm lượng giác ngược $\arctan(ax)$** | Đạo hàm $I'(a)$ | Đưa về phân thức hữu tỉ $\frac{1}{(1+a^2x^2)(1+x^2)}$ |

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
| 1 | Quên số hạng thế cận khi cận chứa biến $t$ | Nhầm với công thức cận hằng số | Viết đầy đủ $f(b, t)b' - f(a, t)a'$ trước khi viết tích phân đạo hàm |
| 2 | Quên tìm hằng số tích phân $C$ | Vội vã kết luận hàm nguyên là đáp số | Luôn tìm một điểm $t_0$ dễ tính để xác định chính xác $C$ |
| 3 | Tự ý đạo hàm tích phân suy rộng | Không kiểm tra hội tụ đều | Dùng tiêu chuẩn Weierstrass $M$-test để chứng minh tích phân đạo hàm hội tụ đều |
| 4 | Nhầm dấu trong đạo hàm nhân tử $e^{-tx}$ | Đạo hàm theo $t$ rơi ra dấu trừ $-x$ | Kiểm tra cẩn thận: $\frac{\partial}{\partial t}(e^{-tx}) = -x e^{-tx}$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $a, b > 0$. Tính tích phân suy rộng:
> $$ I(a, b) = \int_0^{+\infty} \frac{e^{-ax} - e^{-bx}}{x} dx $$
> bằng phương pháp tích phân phụ thuộc tham số.
> 
> **Lời giải**:
> 1. **Biểu diễn hiệu hàm dưới dạng tích phân tham số**:
>    - Nhận xét rằng với mỗi $x > 0$ cố định, ta có:
>      $$ e^{-ax} - e^{-bx} = [ -e^{-tx} ]_{t=a}^{t=b} = \int_a^b \frac{\partial}{\partial t} (-e^{-tx}) dt = \int_a^b x e^{-tx} dt $$
>    - Chia hai vế cho $x > 0$:
>      $$ \frac{e^{-ax} - e^{-bx}}{x} = \int_a^b e^{-tx} dt $$
> 
> 2. **Chuyển thành tích phân hai lớp**:
>    - Thay vào tích phân ban đầu:
>      $$ I(a, b) = \int_0^{+\infty} \left( \int_a^b e^{-tx} dt \right) dx $$
> 
> 3. **Kiểm tra điều kiện đổi thứ tự tích phân (Định lý Tonelli-Fubini)**:
>    - Hàm dưới dấu tích phân $f(x, t) = e^{-tx} > 0$ là hàm số dương và liên tục trên $(0, +\infty) \times [a, b]$.
>    - Vì các hàm đều không âm, theo Định lý Tonelli, ta được phép hoán đổi thứ tự lấy tích phân:
>      $$ I(a, b) = \int_a^b \left( \int_0^{+\infty} e^{-tx} dx \right) dt $$
> 
> 4. **Tính tích phân bên trong theo biến $x$**:
>    - Với mỗi $t \in [a, b]$ (do $a, b > 0 \implies t > 0$):
>      $$ \int_0^{+\infty} e^{-tx} dx = \left[ -\frac{e^{-tx}}{t} \right]_0^{+\infty} = 0 - \left( -\frac{1}{t} \right) = \frac{1}{t} $$
> 
> 5. **Tính tích phân ngoài theo biến $t$**:
>    - Thay kết quả vào tích phân ngoài:
>      $$ I(a, b) = \int_a^b \frac{1}{t} dt = [\ln t]_a^b = \ln b - \ln a = \ln\left( \frac{b}{a} \right) $$
> 
> **Kết luận**: $I(a, b) = \ln\left( \frac{b}{a} \right)$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Parametric-Integral]]
- **Chuyên đề Tích phân Suy rộng**: [[Pattern-GT-Improper-Integral]]
- **Chuyên đề Tích phân Kép**: [[Pattern-GT-Double-Integral-Change-Order]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
