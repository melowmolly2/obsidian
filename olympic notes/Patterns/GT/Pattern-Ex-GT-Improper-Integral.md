---
title: "[Pattern-Ex] Tích Phân Suy Rộng - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern-Ex] Tích phân suy rộng"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Improper-Integral]]"
  - "[[Pattern-GT-Parametric-Integral]]"
  - "[[Pattern-GT-Double-Integral-Change-Order]]"
priority: core
study_status: todo
---

# 🎯 TÍCH PHÂN SUY RỘNG - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Tiêu chuẩn Dirichlet / Tích phân Bertrand / Hàm Gamma-Beta / Tích phân Frullani trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 4 | Tiêu chuẩn Dirichlet cho tích phân dao động $\int_1^\infty \frac{\sin x}{x} dx$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=8\|Giải tích tuần 4 (Tích phân).pdf]] | 8 | ⭐⭐ | | | Hội tụ có điều kiện |
| 2 | GT 2026 Tuần 4 | Tính giá trị nửa nguyên của hàm Gamma $\Gamma(1/2) = \sqrt{\pi}$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=8\|Giải tích tuần 4 (Tích phân).pdf]] | 8 | ⭐⭐ | | | Đổi biến $x = t^2$ |
| 3 | GT 2026 Tuần 5 | Công thức Frullani cho hiệu hai hàm mũ $\int_0^\infty \frac{e^{-ax}-e^{-bx}}{x} dx$ | *(Chưa có PDF: `Giải tích btvn tuần 5.pdf`)* | 3 | ⭐⭐⭐ | | | Kết quả $\ln(b/a)$ |
| 4 | `ly thuyet tich phan (1).pdf` | Tiêu chuẩn so sánh giới hạn $\int_1^\infty \frac{dx}{x^2 + \sin^2 x}$ | [[olympic notes/2026/pdf_sources/ly thuyet tich phan (1).pdf#page=12\|ly thuyet tich phan (1).pdf]] | 12 | ⭐⭐ | | | So sánh với $1/x^2$ |
| 5 | Kỷ yếu 2023 | GT Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=20\|OTSV2023_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | Miền hội tụ của $\int_0^\infty \frac{\sin x}{x^p} dx$ |
| 6 | Kỷ yếu 2022 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=16\|OTSV2022_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Hàm Beta dạng lượng giác $\int_0^{\pi/2} \sin^p x \cos^q x dx$ |
| 7 | Kỷ yếu 2019 | GT Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=12\|OTSV2019_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Tích phân Bertrand $\int_0^1 \frac{dx}{x^p \vert\ln x\vert^q}$ |
| 8 | `Tai Lieu Giai Tich.pdf` | Tích phân suy rộng độc lập tham số $\int_0^\infty \frac{dx}{(1+x^2)(1+x^\alpha)}$ | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=40\|Tai Lieu Giai Tich.pdf]] | 40 | ⭐⭐⭐ | | | Đổi biến đối xứng $x \to 1/x$ |
| 9 | Tuyển tập OLP | Tích phân mômen Gauss $\int_{-\infty}^{+\infty} x^2 e^{-x^2} dx$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Tích phân từng phần |
| 10 | Tuyển tập OLP | Tích phân suy rộng đối xứng $\int_0^\infty \frac{\ln x}{1+x^2} dx = 0$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Tách đoạn $[0, 1]$ và $[1, \infty)$ |
| 11 | Kaczor–Nowak | Sự hội tụ của tích phân Fresnel $\int_0^\infty \sin(x^2)\,dx$ và $\int_0^\infty \cos(x^2)\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam / Berkeley | Hàm không tiến về 0 ở vô cực nhưng vẫn khả tích trên $[0, \infty)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 1998 / Kaczor–Nowak | Tích phân Raabe $\int_a^{a+1} \ln\Gamma(x)\,dx$ và công thức nhân đôi Legendre | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC / Berkeley | Tiêu chuẩn Abel–Dirichlet cho tích phân $\int_1^\infty \frac{\sin x}{x^\alpha + \sin x}\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam | Tính tích phân $\int_0^\infty \frac{x \ln x}{(1 + x^2)^2}\,dx$ và $\int_0^\infty \frac{\ln x}{x^2 - 1}\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Tiêu Chuẩn Dirichlet Cho Tích Phân Dao Động (GT 2026 Tuần 4)
**Đề bài**: Xét sự hội tụ và tính chất hội tụ (tuyệt đối hay có điều kiện) của $I = \int_1^{+\infty} \frac{\sin x}{x} dx$.

> [!hint]- Hướng dẫn
> 1. Đặt $f(x) = \sin x$ và $g(x) = 1/x$.
>    - Hàm nguyên $F(x) = \int_1^x \sin t dt = \cos 1 - \cos x$ bị chặn bởi $2$ trên $[1, +\infty)$.
>    - Hàm $g(x) = 1/x$ đơn điệu giảm về $0$ khi $x \to +\infty$.
>    - Theo Tiêu chuẩn Dirichlet, tích phân $I$ hội tụ.
> 2. Xét tính hội tụ tuyệt đối: $\int_1^{+\infty} \frac{|\sin x|}{x} dx$.
>    - Bất đẳng thức: $|\sin x| \ge \sin^2 x = \frac{1 - \cos(2x)}{2}$.
>    - Tích phân $\int_1^{+\infty} \frac{\cos(2x)}{2x} dx$ hội tụ theo Dirichlet.
>    - Nhưng $\int_1^{+\infty} \frac{1}{2x} dx$ phân kỳ ra $+\infty$.
>    - Suy ra tích phân của giá trị tuyệt đối phân kỳ.
> 3. **Kết luận**: Tích phân $I$ hội tụ có điều kiện (bán hội tụ).
>
---

### Bài 2: Tính $\Gamma(1/2) = \sqrt{\pi}$ (GT 2026 Tuần 4)
**Đề bài**: Tính giá trị của hàm Gamma tại điểm $p = 1/2$: $\Gamma(1/2) = \int_0^{+\infty} x^{-1/2} e^{-x} dx$.

> [!hint]- Hướng dẫn
> 1. Đổi biến số: Đặt $x = t^2$ với $t > 0 \implies dx = 2t dt$ và $x^{-1/2} = 1/t$.
> 2. Thay vào tích phân:
>    $$ \Gamma(1/2) = \int_0^{+\infty} \frac{1}{t} e^{-t^2} (2t dt) = 2 \int_0^{+\infty} e^{-t^2} dt $$
> 3. Do hàm $e^{-t^2}$ là hàm chẵn, ta có:
>    $$ 2 \int_0^{+\infty} e^{-t^2} dt = \int_{-\infty}^{+\infty} e^{-t^2} dt $$
> 4. Áp dụng kết quả tích phân Gauss kinh điển: $\int_{-\infty}^{+\infty} e^{-t^2} dt = \sqrt{\pi}$.
> 5. **Kết luận**: $\Gamma(1/2) = \sqrt{\pi}$.
>
---

### Bài 3: Công Thức Tích Phân Frullani (GT 2026 Tuần 5)
**Đề bài**: Cho $a, b > 0$. Tính tích phân suy rộng:
$$ I = \int_0^{+\infty} \frac{e^{-ax} - e^{-bx}}{x} dx $$

> [!hint]- Hướng dẫn
> 1. Nhận dạng hàm Frullani với $f(t) = e^{-t}$.
> 2. Hàm $f(t)$ liên tục trên $[0, +\infty)$.
> 3. Tính các giá trị mút:
>    - $f(0) = e^0 = 1$.
>    - $f(+\infty) = \lim_{t \to +\infty} e^{-t} = 0$.
> 4. Áp dụng công thức Frullani:
>    $$ I = [f(0) - f(+\infty)] \ln\left( \frac{b}{a} \right) = (1 - 0) \ln\left( \frac{b}{a} \right) = \ln\left( \frac{b}{a} \right) $$
> 5. **Kết luận**: $I = \ln(b/a)$.
>
---

### Bài 4: Tiêu Chuẩn So Sánh Giới Hạn (`ly thuyet tich phan (1).pdf`)
**Đề bài**: Xét sự hội tụ của tích phân suy rộng $I = \int_1^{+\infty} \frac{dx}{x^2 + \sin^2 x}$.

> [!hint]- Hướng dẫn
> 1. Hàm dưới dấu tích phân không âm trên $[1, +\infty)$.
> 2. Đánh giá chặn trên:
>    Vì $\sin^2 x \ge 0$, ta có:
>    $$ 0 \le \frac{1}{x^2 + \sin^2 x} \le \frac{1}{x^2} \quad (\forall x \ge 1) $$
> 3. Tích phân so sánh $\int_1^{+\infty} \frac{dx}{x^2}$ là tích phân chuẩn $p$-test với $p = 2 > 1$, do đó hội tụ.
> 4. Theo Tiêu chuẩn So sánh Trực tiếp, tích phân $I$ **hội tụ**.
> 5. *(Cách 2 dùng So sánh Giới hạn)*: Khi $x \to +\infty$, $\lim_{x \to +\infty} \frac{\frac{1}{x^2 + \sin^2 x}}{\frac{1}{x^2}} = \lim_{x \to +\infty} \frac{x^2}{x^2 + \sin^2 x} = 1 \in (0, +\infty)$. Kết luận cùng hội tụ.
> 6. **Kết luận**: Tích phân hội tụ.
>
---

### Bài 5: Khảo Sát Tích Phân $\int_0^{+\infty} \frac{\sin x}{x^p} dx$ (Kỷ yếu 2023 GT Bảng B C1)
**Đề bài**: Bi biện luận theo tham số $p \in \mathbb{R}$ sự hội tụ và hội tụ tuyệt đối của:
$$ I(p) = \int_0^{+\infty} \frac{\sin x}{x^p} dx $$

> [!hint]- Hướng dẫn
> 1. Tách tích phân thành hai miền: $I = \int_0^1 \frac{\sin x}{x^p} dx + \int_1^{+\infty} \frac{\sin x}{x^p} dx = I_1 + I_2$.
> 2. **Khảo sát $I_1 = \int_0^1 \frac{\sin x}{x^p} dx$**:
>    - Khi $x \to 0^+$, $\sin x \sim x \implies \frac{\sin x}{x^p} \sim \frac{1}{x^{p-1}}$.
>    - $I_1$ hội tụ $\iff p - 1 < 1 \iff p < 2$. (Vì hàm dương gần 0, hội tụ tương đương hội tụ tuyệt đối).
> 3. **Khảo sát $I_2 = \int_1^{+\infty} \frac{\sin x}{x^p} dx$**:
>    - Theo Tiêu chuẩn Dirichlet, $I_2$ hội tụ khi $p > 0$.
>    - $I_2$ hội tụ tuyệt đối khi và chỉ khi $p > 1$.
> 4. **Tổng hợp kết quả**:
>    - **Hội tụ**: Cần $0 < p < 2$.
>    - **Hội tụ tuyệt đối**: Cần $1 < p < 2$.
>    - **Hội tụ có điều kiện (bán hội tụ)**: Khi $0 < p \le 1$.
>    - **Phân kỳ**: Khi $p \le 0$ hoặc $p \ge 2$.
>
---

### Bài 6: Hàm Beta Dạng Lượng Giác (Kỷ yếu 2022 GT Bảng A C2)
**Đề bài**: Cho $p, q > 0$. Chứng minh rằng:
$$ I = \int_0^{\pi/2} \sin^{2p-1} x \cos^{2q-1} x dx = \frac{1}{2} B(p, q) = \frac{\Gamma(p)\Gamma(q)}{2\Gamma(p+q)} $$

> [!hint]- Hướng dẫn
> 1. Thực hiện phép đổi biến $u = \sin^2 x \implies du = 2\sin x \cos x dx$.
>    - Khi $x = 0 \implies u = 0$; khi $x = \pi/2 \implies u = 1$.
>    - $\cos^2 x = 1 - u$.
> 2. Biến đổi vi phân:
>    $$ \sin^{2p-1} x \cos^{2q-1} x dx = (\sin^2 x)^{p-1} (\cos^2 x)^{q-1} (\sin x \cos x dx) = u^{p-1} (1 - u)^{q-1} \frac{du}{2} $$
> 3. Thay vào tích phân:
>    $$ I = \frac{1}{2} \int_0^1 u^{p-1} (1 - u)^{q-1} du = \frac{1}{2} B(p, q) $$
> 4. Áp dụng hệ thức liên hệ Gamma-Beta: $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$.
> 5. Suy ra $I = \frac{\Gamma(p)\Gamma(q)}{2\Gamma(p+q)}$.
>
---

### Bài 7: Tích Phân Bertrand Tại Điểm 0 (Kỷ yếu 2019 GT Bảng B C1)
**Đề bài**: Tìm điều kiện của $p, q \in \mathbb{R}$ để tích phân sau hội tụ:
$$ I = \int_0^{1/2} \frac{dx}{x^p |\ln x|^q} $$

> [!hint]- Hướng dẫn
> 1. Đổi biến số: Đặt $t = -\ln x \iff x = e^{-t}, dx = -e^{-t} dt$.
>    - Khi $x \to 0^+ \implies t \to +\infty$.
>    - Khi $x = 1/2 \implies t = \ln 2$.
> 2. Thay vào tích phân:
>    $$ I = \int_{+\infty}^{\ln 2} \frac{-e^{-t} dt}{(e^{-t})^p t^q} = \int_{\ln 2}^{+\infty} e^{-(1-p)t} t^{-q} dt $$
> 3. Biện luận theo hệ số lũy thừa của mũ:
>    - **Nếu $1 - p > 0 \iff p < 1$**: Hàm số suy giảm theo hàm mũ $e^{-(1-p)t}$, lấn át mọi lũy thừa $t^{-q}$. Tích phân luôn hội tụ với mọi $q \in \mathbb{R}$.
>    - **Nếu $1 - p < 0 \iff p > 1$**: Hàm số tăng theo hàm mũ $e^{(p-1)t} \to +\infty$, tích phân luôn phân kỳ với mọi $q \in \mathbb{R}$.
>    - **Nếu $1 - p = 0 \iff p = 1$**: Tích phân trở thành $\int_{\ln 2}^{+\infty} \frac{dt}{t^q}$. Đây là tích phân $p$-test theo biến $t$, hội tụ khi và chỉ khi $q > 1$.
> 4. **Kết luận**: Tích phân hội tụ $\iff p < 1$ (mọi $q$) hoặc ($p = 1$ và $q > 1$).
>
---

### Bài 8: Tích Phân Độc Lập Tham Số Bằng Đối Xứng (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Cho $\alpha \in \mathbb{R}$. Tính tích phân suy rộng:
$$ I = \int_0^{+\infty} \frac{dx}{(1 + x^2)(1 + x^\alpha)} $$

> [!hint]- Hướng dẫn
> 1. Thực hiện phép đổi biến nghịch đảo $x = 1/t \implies dx = -dt/t^2$.
>    - Khi $x \to 0^+ \implies t \to +\infty$; khi $x \to +\infty \implies t \to 0^+$.
> 2. Thay vào tích phân:
>    $$ I = \int_{+\infty}^0 \frac{-dt/t^2}{\left(1 + \frac{1}{t^2}\right)\left(1 + \frac{1}{t^\alpha}\right)} = \int_0^{+\infty} \frac{dt}{\frac{t^2+1}{t^2} \cdot \frac{t^\alpha+1}{t^\alpha} \cdot t^2} = \int_0^{+\infty} \frac{t^\alpha dt}{(1 + t^2)(1 + t^\alpha)} $$
> 3. Đổi lại tên biến lấy tích phân từ $t$ sang $x$:
>    $$ I = \int_0^{+\infty} \frac{x^\alpha dx}{(1 + x^2)(1 + x^\alpha)} $$
> 4. Cộng hai biểu thức của $I$:
>    $$ 2I = \int_0^{+\infty} \frac{1 + x^\alpha}{(1 + x^2)(1 + x^\alpha)} dx = \int_0^{+\infty} \frac{dx}{1 + x^2} $$
> 5. Tính tích phân cơ bản:
>    $$ 2I = [\arctan x]_0^{+\infty} = \frac{\pi}{2} - 0 = \frac{\pi}{2} \implies I = \frac{\pi}{4} $$
> 6. **Kết luận**: $I = \frac{\pi}{4}$ độc lập với mọi tham số $\alpha$.
>
---

### Bài 9: Tích Phân Mômen Gauss Bằng Từng Phần (Tuyển tập OLP)
**Đề bài**: Tính tích phân suy rộng $I = \int_{-\infty}^{+\infty} x^2 e^{-x^2} dx$.

> [!hint]- Hướng dẫn
> 1. Hàm dưới dấu tích phân là hàm chẵn:
>    $$ I = 2 \int_0^{+\infty} x^2 e^{-x^2} dx $$
> 2. Tách biến để tích phân từng phần: Đặt $u = x \implies du = dx$; $dv = x e^{-x^2} dx \implies v = -\frac{1}{2} e^{-x^2}$.
> 3. Áp dụng công thức tích phân từng phần:
>    $$ \int_0^{+\infty} x^2 e^{-x^2} dx = \left[ -\frac{x}{2} e^{-x^2} \right]_0^{+\infty} - \int_0^{+\infty} \left(-\frac{1}{2} e^{-x^2}\right) dx $$
> 4. Xét số hạng thế cận:
>    $$ \lim_{x \to +\infty} \left( -\frac{x}{2 e^{x^2}} \right) - 0 = 0 $$
> 5. Do đó:
>    $$ \int_0^{+\infty} x^2 e^{-x^2} dx = \frac{1}{2} \int_0^{+\infty} e^{-x^2} dx = \frac{1}{2} \cdot \frac{\sqrt{\pi}}{2} = \frac{\sqrt{\pi}}{4} $$
> 6. Nhân với hệ số 2:
>    $$ I = 2 \cdot \frac{\sqrt{\pi}}{4} = \frac{\sqrt{\pi}}{2} $$
> 7. **Kết luận**: $I = \frac{\sqrt{\pi}}{2}$.
>
---

### Bài 10: Tích Phân Logarit Đối Xứng (Tuyển tập OLP)
**Đề bài**: Tính tích phân suy rộng $I = \int_0^{+\infty} \frac{\ln x}{1 + x^2} dx$.

> [!hint]- Hướng dẫn
> 1. Tách tích phân thành hai miền: $I = \int_0^1 \frac{\ln x}{1 + x^2} dx + \int_1^{+\infty} \frac{\ln x}{1 + x^2} dx = I_1 + I_2$.
> 2. Trong tích phân $I_2$, thực hiện đổi biến $x = 1/t \implies dx = -dt/t^2$:
>    $$ I_2 = \int_1^0 \frac{\ln(1/t)}{1 + (1/t)^2} \left(-\frac{dt}{t^2}\right) = \int_1^0 \frac{-\ln t}{\frac{t^2+1}{t^2}} \left(-\frac{dt}{t^2}\right) = \int_1^0 \frac{\ln t}{1 + t^2} dt = -\int_0^1 \frac{\ln t}{1 + t^2} dt = -I_1 $$
> 3. Cộng lại:
>    $$ I = I_1 + I_2 = I_1 + (-I_1) = 0 $$
> 4. **Kết luận**: $I = 0$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, KACZOR–NOWAK & BERKELEY)

### Bài 11 (⭐⭐⭐ — Kaczor–Nowak): Sự hội tụ của tích phân Fresnel $\int_0^\infty \sin(x^2)\,dx$ và $\int_0^\infty \cos(x^2)\,dx$
**Đề bài**: Chứng minh tích phân suy rộng $\int_0^\infty \sin(x^2)\,dx$ hội tụ có điều kiện (hội tụ nhưng không hội tụ tuyệt đối).

> [!hint]- Hướng dẫn
> 1. **Hội tụ**: Đổi biến $t = x^2$ ($dx = \frac{dt}{2\sqrt{t}}$) trên $[1, \infty)$: $\int_1^\infty \sin(x^2)\,dx = \frac{1}{2}\int_1^\infty \frac{\sin t}{\sqrt{t}}\,dt$. Vì $\left|\int_1^A \sin t\,dt\right| \le 2$ bị chặn và $\frac{1}{\sqrt{t}} \downarrow 0$, tích phân hội tụ theo tiêu chuẩn Dirichlet.
> 2. **Không hội tụ tuyệt đối**: $\int_1^\infty \frac{|\sin t|}{\sqrt{t}}\,dt \ge \int_1^\infty \frac{\sin^2 t}{\sqrt{t}}\,dt = \frac{1}{2}\int_1^\infty \frac{1 - \cos 2t}{\sqrt{t}}\,dt$. Mà $\int_1^\infty \frac{\cos 2t}{\sqrt{t}}\,dt$ hội tụ còn $\int_1^\infty \frac{dt}{\sqrt{t}} = +\infty$, nên tích phân phân kỳ!

### Bài 12 (⭐⭐⭐ — Putnam / Berkeley): Hàm không tiến về 0 ở vô cực nhưng vẫn khả tích trên $[0, \infty)$
**Đề bài**: Xây dựng một hàm liên tục không âm $f: [0, \infty) \to [0, \infty)$ thỏa mãn $\int_0^\infty f(x)\,dx < \infty$ nhưng $\limsup_{x \to \infty} f(x) = +\infty$. Hỏi nếu thêm giả thiết $f$ liên tục đều trên $[0, \infty)$ thì $\lim_{x \to \infty} f(x)$ có bắt buộc bằng $0$ không?

> [!hint]- Hướng dẫn
> 1. **Xây dựng**: Tại mỗi số nguyên $n \ge 1$, dựng một tam giác nhọn chiều cao $n$ và đáy rộng $\frac{2}{n^3}$ tâm tại $x = n$ (và bằng $0$ ngoài các đáy này). Diện tích tam giác thứ $n$ là $\frac{1}{2} \cdot n \cdot \frac{2}{n^3} = \frac{1}{n^2}$, nên $\int_0^\infty f(x)\,dx = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6} < \infty$, nhưng $f(n) = n \to +\infty$!
> 2. **Nếu $f$ liên tục đều (Bổ đề Barbalat)**: Bắt buộc $\lim_{x \to \infty} f(x) = 0$. Thật vậy, nếu tồn tại $x_n \to \infty$ sao cho $f(x_n) \ge \varepsilon > 0$, theo tính liên tục đều tồn tại $\delta > 0$ sao cho $f(x) \ge \varepsilon/2$ trên $[x_n - \delta, x_n + \delta]$. Trích dãy con rời nhau cho $\int_0^\infty f \ge \sum \varepsilon \delta = +\infty$, vô lý!

### Bài 13 (⭐⭐⭐⭐ — Putnam 1998 / Kaczor–Nowak): Tích phân Raabe $\int_a^{a+1} \ln\Gamma(x)\,dx$ và công thức nhân đôi Legendre
**Đề bài**: Biết $\Gamma(x)\Gamma(1-x) = \frac{\pi}{\sin(\pi x)}$ ($x \in (0, 1)$), tính tích phân suy rộng $I = \int_0^1 \ln\Gamma(x)\,dx$.

> [!hint]- Hướng dẫn
> 1. Đổi biến $x \mapsto 1 - x$: $I = \int_0^1 \ln\Gamma(1 - x)\,dx$.
> 2. Cộng hai biểu thức: $2I = \int_0^1 \ln[\Gamma(x)\Gamma(1-x)]\,dx = \int_0^1 \ln\left(\frac{\pi}{\sin(\pi x)}\right)dx = \ln\pi - \frac{1}{\pi}\int_0^\pi \ln(\sin t)\,dt$.
> 3. Biết tích phân Euler $\int_0^\pi \ln(\sin t)\,dt = -\pi\ln 2$, suy ra $2I = \ln\pi + \ln 2 = \ln(2\pi) \implies I = \frac{1}{2}\ln(2\pi)$.

### Bài 14 (⭐⭐⭐⭐ — IMC / Berkeley): Tiêu chuẩn Abel–Dirichlet cho tích phân $\int_1^\infty \frac{\sin x}{x^\alpha + \sin x}\,dx$
**Đề bài**: Tìm tất cả các giá trị thực $\alpha > 0$ sao cho tích phân suy rộng $I(\alpha) = \int_2^\infty \frac{\sin x}{x^\alpha + \sin x}\,dx$ hội tụ.

> [!hint]- Hướng dẫn
> 1. Khai triển tiệm cận khi $x \to \infty$:
> $$\frac{\sin x}{x^\alpha + \sin x} = \frac{\sin x}{x^\alpha} \cdot \frac{1}{1 + \frac{\sin x}{x^\alpha}} = \frac{\sin x}{x^\alpha} - \frac{\sin^2 x}{x^{2\alpha}} + O\left(\frac{1}{x^{3\alpha}}\right).$$
> 2. Số hạng đầu $\int_2^\infty \frac{\sin x}{x^\alpha}\,dx$ luôn hội tụ với mọi $\alpha > 0$ (Dirichlet).
> 3. Số hạng thứ hai $-\int_2^\infty \frac{1 - \cos(2x)}{2x^{2\alpha}}\,dx$ hội tụ $\iff 2\alpha > 1 \iff \alpha > \frac{1}{2}$ (vì phần $\frac{\cos 2x}{x^{2\alpha}}$ hội tụ với mọi $\alpha > 0$, còn $\frac{1}{x^{2\alpha}}$ hội tụ $\iff 2\alpha > 1$). Số hạng dư $O(x^{-3\alpha})$ hội tụ tuyệt đối khi $\alpha > 1/3$.
> 4. Kết luận: $I(\alpha)$ hội tụ $\iff \alpha > \frac{1}{2}$.

### Bài 15 (⭐⭐⭐⭐ — Putnam): Tính tích phân $\int_0^\infty \frac{x \ln x}{(1 + x^2)^2}\,dx$ và $\int_0^\infty \frac{\ln x}{x^2 - 1}\,dx$
**Đề bài**: Tính chính xác (a) $I_1 = \int_0^\infty \frac{x\ln x}{(1+x^2)^2}\,dx$; (b) $I_2 = \int_0^\infty \frac{\ln x}{x^2 - 1}\,dx$.

> [!hint]- Hướng dẫn
> 1. (a) Đổi biến $x = 1/t$ ($dx = -dt/t^2$): $I_1 = \int_0^\infty \frac{(1/t)(-\ln t)}{(1+1/t^2)^2} \frac{dt}{t^2} = -\int_0^\infty \frac{t\ln t}{(t^2+1)^2}\,dt = -I_1 \implies I_1 = 0$ (kiểm tra hội tụ tuyệt đối tại $0$ và $\infty$ trước!).
> 2. (b) Tách $I_2 = \int_0^1 + \int_1^\infty$. Trong $\int_1^\infty$, đặt $x = 1/t$ thu được $\int_0^1 \frac{-\ln t}{1/t^2 - 1}\frac{dt}{t^2} = \int_0^1 \frac{\ln t}{t^2 - 1}\,dt$.
> 3. Vậy $I_2 = 2\int_0^1 \frac{-\ln x}{1 - x^2}\,dx = 2\sum_{n=0}^\infty \int_0^1 (-x^{2n}\ln x)\,dx = 2\sum_{n=0}^\infty \frac{1}{(2n+1)^2} = 2 \cdot \frac{\pi^2}{8} = \frac{\pi^2}{4}$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Xét tính hội tụ hàm không âm** | So sánh tương đương / $p$-test | Khảo sát VĐTN khi $x \to 0$ và khi $x \to +\infty$ |
| **Xét tính bán hội tụ hàm dao động** | Tiêu chuẩn Dirichlet | Kiểm tra nguyên hàm bị chặn, hàm còn lại giảm về 0 |
| **Tích phân hiệu hàm mũ tỉ số $x$** | Công thức Frullani | Kiểm tra $f(0)$ và $f(+\infty)$, tính $[f(0)-f(\infty)]\ln(b/a)$ |
| **Tích phân phân thức mũ $x^{p-1}/(1+x^n)$** | Hàm Beta & Công thức Euler | Đổi biến $x^n = t$, đưa về $B(p, 1-p) = \frac{\pi}{\sin(\pi p)}$ |
| **Tích phân đối xứng tích $f(x)f(1/x)$** | Đổi biến nghịch đảo $x \to 1/t$ | Biểu diễn lại tích phân, cộng hai biểu thức $2I$ triệt tiêu biến |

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
| 1 | Nhầm lẫn điều kiện $p$-test tại $0$ và $\infty$ | Học vẹt công thức mà không hiểu nguyên hàm | Nhớ: tại 0 cần số mũ nhỏ ($p < 1$), tại $\infty$ cần số mũ lớn ($p > 1$) |
| 2 | Kết luận hội tụ tuyệt đối khi chỉ mới dùng Dirichlet | Nhầm giữa hội tụ và hội tụ tuyệt đối | Dirichlet chỉ cho biết hội tụ; muốn xét tuyệt đối phải đánh giá $\int \vert f\vert dx$ |
| 3 | Quên đổi cận trong phép đổi biến nghịch đảo | Cận $0 \to \infty$ đổi thành $\infty \to 0$ | Đảo ngược lại cận kèm dấu trừ của vi phân $-dt/t^2$ |
| 4 | Áp dụng Frullani khi hàm không liên tục tại 0 | Bỏ qua bước kiểm tra điều kiện định lý | Luôn kiểm tra tính liên tục trên $[0, +\infty)$ và sự tồn tại giới hạn tại vô cực |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tính tích phân suy rộng:
> $$ I = \int_0^{+\infty} \frac{dx}{1 + x^3} $$
> 
> **Lời giải**:
> 1. **Kiểm tra tính hội tụ của tích phân**:
>    - Hàm số $f(x) = \frac{1}{1 + x^3}$ liên tục và dương trên $[0, +\infty)$. Điểm kỳ dị duy nhất là tại $+\infty$.
>    - Khi $x \to +\infty$, ta có $f(x) \sim \frac{1}{x^3}$.
>    - Do tích phân $\int_1^{+\infty} \frac{dx}{x^3}$ hội tụ ($p = 3 > 1$), theo Tiêu chuẩn So sánh Giới hạn, tích phân $I$ hội tụ.
> 
> 2. **Chuyển đổi tích phân về hàm Beta**:
>    - Thực hiện phép đổi biến số: Đặt $x^3 = t \iff x = t^{1/3}$, suy ra vi phân $dx = \frac{1}{3} t^{-2/3} dt$.
>    - Khi $x = 0 \implies t = 0$; khi $x \to +\infty \implies t \to +\infty$.
>    - Thay vào tích phân $I$:
>      $$ I = \int_0^{+\infty} \frac{\frac{1}{3} t^{-2/3} dt}{1 + t} = \frac{1}{3} \int_0^{+\infty} \frac{t^{\frac{1}{3} - 1}}{1 + t} dt $$
> 
> 3. **Nhận dạng và áp dụng công thức phản xạ Euler**:
>    - Biểu diễn tích phân qua hàm Beta trên nửa trục vô hạn:
>      $$ B(p, 1 - p) = \int_0^{+\infty} \frac{t^{p - 1}}{1 + t} dt \qquad \left( \text{với } p = \frac{1}{3} \in (0, 1) \right) $$
>    - Áp dụng hệ thức phản xạ Euler cho hàm Gamma:
>      $$ B\left( \frac{1}{3}, 1 - \frac{1}{3} \right) = \Gamma\left(\frac{1}{3}\right) \Gamma\left(1 - \frac{1}{3}\right) = \frac{\pi}{\sin(\pi / 3)} $$
>    - Ta có $\sin(\pi / 3) = \frac{\sqrt{3}}{2}$, do đó:
>      $$ B\left( \frac{1}{3}, \frac{2}{3} \right) = \frac{\pi}{\frac{\sqrt{3}}{2}} = \frac{2\pi}{\sqrt{3}} = \frac{2\pi\sqrt{3}}{3} $$
> 
> 4. **Tính kết quả cuối cùng**:
>    - Nhân với hệ số $\frac{1}{3}$ ở ngoài tích phân:
>      $$ I = \frac{1}{3} \cdot \frac{2\pi\sqrt{3}}{3} = \frac{2\pi\sqrt{3}}{9} $$
> 
> **Kết luận**: $I = \frac{2\pi\sqrt{3}}{9}$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Improper-Integral]]
- **Chuyên đề Tích phân Phụ thuộc Tham số**: [[Pattern-GT-Parametric-Integral]]
- **Chuyên đề Tích phân Kép**: [[Pattern-GT-Double-Integral-Change-Order]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
