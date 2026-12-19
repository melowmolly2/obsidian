---
title: "[Pattern-Ex] Giới Hạn Dạng Tổng Riemann - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern-Ex] Riemann Sum Limit"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Riemann-Sum-Limit]]"
  - "[[Pattern-GT-Cesaro-Stolz]]"
  - "[[Pattern-GT-Asymptotic-Expansion]]"
priority: core
study_status: todo
---

# 🎯 GIỚI HẠN DẠNG TỔNG RIEMANN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Nhận diện nhân tử vi phân $\frac{1}{n}$, biến tỉ số $\frac{k}{n}$ và chuyển sang tích phân xác định trong 10-15 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 4 | Tổng chứa căn bậc hai $\lim \frac{1}{n}\sum_{k=1}^n \sqrt{1 + \frac{k}{n}}$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=3\|Giải tích tuần 4 (Tích phân).pdf]] | 3 | ⭐⭐ | | | $\int_0^1 \sqrt{1+x}dx = \frac{2}{3}(2\sqrt{2}-1)$ |
| 2 | GT 2026 Tuần 4 | Tổng logarit $\lim \frac{1}{n}\sum_{k=1}^n \ln\left(1 + \frac{k}{n}\right)$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=3\|Giải tích tuần 4 (Tích phân).pdf]] | 3 | ⭐⭐ | | | $\int_0^1 \ln(1+x)dx = 2\ln 2 - 1$ |
| 3 | Kỷ yếu 2023 | GT Bảng A C1: $\lim \frac{1}{n}\sum_{k=1}^n \frac{k}{n} e^{k/n}$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=16\|OTSV2023_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | $\int_0^1 x e^x dx = 1$ |
| 4 | Kỷ yếu 2022 | GT Bảng B C1: $\lim \frac{1}{n}\sum_{k=1}^n \frac{k}{n}\ln\left(1 + \frac{k}{n}\right)$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=24\|OTSV2022_Ky_yeu.pdf]] | 24 | ⭐⭐⭐ | | | Tích phân từng phần $x \ln(1+x)$ |
| 5 | Kỷ yếu 2019 | GT Bảng A C2: $\lim \frac{1}{n}\sum_{k=1}^n \sin\left(\frac{k\pi}{2n}\right)$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=14\|OTSV2019_Ky_yeu.pdf]] | 14 | ⭐⭐ | | | $\int_0^1 \sin\left(\frac{\pi x}{2}\right) dx = \frac{2}{\pi}$ |
| 6 | Kỷ yếu 2017 | GT Bảng B C3: $\lim \sum_{k=1}^n \frac{1}{\sqrt{n^2 + k^2}}$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2017_Ky_Yeu.pdf#page=22\|OTSV2017_Ky_Yeu.pdf]] | 22 | ⭐⭐⭐ | | | Rút $n$ đưa về $\int_0^1 \frac{dx}{\sqrt{1+x^2}}$ |
| 7 | `ly thuyet tich phan (1).pdf` | Căn bậc $n$ của tích $\lim \frac{1}{n}\sqrt[n]{(n+1)(n+2)\dots(n+n)}$ | [[olympic notes/2026/pdf_sources/ly thuyet tich phan (1).pdf#page=15\|ly thuyet tich phan (1).pdf]] | 15 | ⭐⭐⭐ | | | Lấy ln đưa về $\int_0^1 \ln(1+x)dx \implies \frac{4}{e}$ |
| 8 | `Tai Lieu Giai Tich.pdf` | Tổng mở rộng $2n$ số hạng $\lim \sum_{k=1}^{2n} \frac{1}{n + k}$ | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=30\|Tai Lieu Giai Tich.pdf]] | 30 | ⭐⭐ | | | Cận tích phân $[0, 2] \implies \ln 3$ |
| 9 | Đề thi OLP Tuyển chọn | Sai số tổng Riemann $\lim n\left(\sum_{k=1}^n \frac{1}{n+k} - \ln 2\right)$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Euler-Maclaurin bậc 1: $\frac{f(1)-f(0)}{2} = -\frac{1}{4}$ |
| 10 | Đề thi OLP Nâng cao | Tổng Riemann hai biến $\lim \frac{1}{n^2}\sum_{i=1}^n \sum_{j=1}^n \frac{1}{1 + (i/n) + (j/n)}$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Tích phân kép $\iint_{[0, 1]^2} \frac{dx dy}{1+x+y}$ |
| 11 | Putnam | Giới hạn tích vô hạn đưa về tổng Riemann $\lim_{n\to\infty} \left(\prod_{k=1}^n \left(1 + \frac{k}{n}\right)\right)^{1/n}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Kaczor–Nowak | Tổng Riemann dạng $\sum_{k=1}^n \frac{1}{\sqrt{n^2 + k^2}}$ và $\sum_{k=1}^n \sin\left(\frac{k}{n^2}\right)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 1998 / IMC | Sai số bậc 1 của tổng Riemann (Giới hạn $n\left(\frac{1}{n}\sum_{k=1}^n f(k/n) - \int_0^1 f\right)$) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2013 | Tổng Riemann với hàm không liên tục hữu hạn điểm / phân hoạch không đều | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam 2002 / Kaczor–Nowak | Tổng Riemann cho tích phân suy rộng (cận vô cực hoặc kỳ dị tại 0) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Tổng Chứa Căn Thức (GT 2026 Tuần 4)
**Đề bài**: Tính giới hạn $L = \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n \sqrt{1 + \frac{k}{n}}$.

> [!hint]- Hướng dẫn
> 1. Nhận dạng tổng Riemann:
>    $$ f(x) = \sqrt{1 + x}, \qquad x_k = \frac{k}{n}, \qquad \Delta x = \frac{1}{n} $$
> 2. Hàm số $f(x)$ liên tục trên $[0, 1]$, do đó khả tích Riemann.
> 3. Chuyển sang tích phân xác định:
>    $$ L = \int_0^1 \sqrt{1 + x} \, dx = \int_0^1 (1 + x)^{1/2} dx $$
> 4. Tính tích phân:
>    $$ L = \left[ \frac{2}{3} (1 + x)^{3/2} \right]_0^1 = \frac{2}{3} \left( 2^{3/2} - 1^{3/2} \right) = \frac{2}{3} (2\sqrt{2} - 1) $$
> 5. **Kết luận**: $L = \frac{2}{3}(2\sqrt{2} - 1)$.
>
---

### Bài 2: Tổng Chứa Hàm Logarit (GT 2026 Tuần 4)
**Đề bài**: Tính giới hạn $L = \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n \ln\left(1 + \frac{k}{n}\right)$.

> [!hint]- Hướng dẫn
> 1. Nhận dạng: $f(x) = \ln(1 + x)$ trên đoạn $[0, 1]$.
> 2. Chuyển sang tích phân:
>    $$ L = \int_0^1 \ln(1 + x) \, dx $$
> 3. Tích phân từng phần với $u = \ln(1 + x) \implies du = \frac{dx}{1 + x}$; $dv = dx \implies v = 1 + x$:
>    $$ L = [(1 + x)\ln(1 + x)]_0^1 - \int_0^1 (1 + x) \frac{dx}{1 + x} = 2\ln 2 - 0 - \int_0^1 1 \, dx = 2\ln 2 - 1 $$
> 4. **Kết luận**: $L = 2\ln 2 - 1 = \ln\left(\frac{4}{e}\right)$.
>
---

### Bài 3: Tổng Hàm Mũ Tuyến Tính (Kỷ yếu 2023 GT Bảng A C1)
**Đề bài**: Tính giới hạn $L = \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n \frac{k}{n} e^{k/n}$.

> [!hint]- Hướng dẫn
> 1. Nhận dạng: $f(x) = x e^x$ trên $[0, 1]$.
> 2. Chuyển sang tích phân:
>    $$ L = \int_0^1 x e^x \, dx $$
> 3. Tích phân từng phần với $u = x \implies du = dx$; $dv = e^x dx \implies v = e^x$:
>    $$ L = [x e^x]_0^1 - \int_0^1 e^x \, dx = (e - 0) - [e^x]_0^1 = e - (e - 1) = 1 $$
> 4. **Kết luận**: $L = 1$.
>
---

### Bài 4: Tổng $x \ln(1 + x)$ (Kỷ yếu 2022 GT Bảng B C1)
**Đề bài**: Tính giới hạn $L = \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n \frac{k}{n} \ln\left(1 + \frac{k}{n}\right)$.

> [!hint]- Hướng dẫn
> 1. Nhận dạng: $f(x) = x \ln(1 + x)$ trên $[0, 1]$.
> 2. Chuyển sang tích phân:
>    $$ L = \int_0^1 x \ln(1 + x) \, dx $$
> 3. Tích phân từng phần: $u = \ln(1 + x) \implies du = \frac{dx}{1 + x}$; $dv = x dx \implies v = \frac{x^2 - 1}{2} = \frac{(x - 1)(x + 1)}{2}$:
>    $$ L = \left[ \frac{x^2 - 1}{2} \ln(1 + x) \right]_0^1 - \int_0^1 \frac{x^2 - 1}{2(1 + x)} dx = 0 - \frac{1}{2} \int_0^1 (x - 1) dx $$
>    $$ L = -\frac{1}{2} \left[ \frac{x^2}{2} - x \right]_0^1 = -\frac{1}{2} \left( \frac{1}{2} - 1 \right) = \frac{1}{4} $$
> 4. **Kết luận**: $L = \frac{1}{4}$.
>
---

### Bài 5: Tổng Hàm Lượng Giác (Kỷ yếu 2019 GT Bảng A C2)
**Đề bài**: Tính giới hạn $L = \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n \sin\left(\frac{k\pi}{2n}\right)$.

> [!hint]- Hướng dẫn
> 1. Nhận dạng: $f(x) = \sin\left(\frac{\pi x}{2}\right)$ trên đoạn $[0, 1]$.
> 2. Chuyển sang tích phân xác định:
>    $$ L = \int_0^1 \sin\left(\frac{\pi x}{2}\right) dx $$
> 3. Tính tích phân:
>    $$ L = \left[ -\frac{2}{\pi} \cos\left(\frac{\pi x}{2}\right) \right]_0^1 = -\frac{2}{\pi} \left( \cos\frac{\pi}{2} - \cos 0 \right) = -\frac{2}{\pi} (0 - 1) = \frac{2}{\pi} $$
> 4. **Kết luận**: $L = \frac{2}{\pi}$.
>
---

### Bài 6: Rút Nhân Tử $n$ Ở Mẫu (Kỷ yếu 2017 GT Bảng B C3)
**Đề bài**: Tính giới hạn $L = \lim_{n \to \infty} \sum_{k=1}^n \frac{1}{\sqrt{n^2 + k^2}}$.

> [!hint]- Hướng dẫn
> 1. Rút $n$ ra khỏi căn bậc hai ở mẫu:
>    $$ \sqrt{n^2 + k^2} = n \sqrt{1 + (k/n)^2} \implies \sum_{k=1}^n \frac{1}{\sqrt{n^2 + k^2}} = \frac{1}{n} \sum_{k=1}^n \frac{1}{\sqrt{1 + (k/n)^2}} $$
> 2. Nhận dạng tổng Riemann của hàm $f(x) = \frac{1}{\sqrt{1 + x^2}}$ trên $[0, 1]$.
> 3. Chuyển sang tích phân:
>    $$ L = \int_0^1 \frac{dx}{\sqrt{1 + x^2}} = [\ln(x + \sqrt{1 + x^2})]_0^1 = \ln(1 + \sqrt{2}) $$
> 4. **Kết luận**: $L = \ln(1 + \sqrt{2})$.
>
---

### Bài 7: Căn Bậc $n$ Của Tích Giai Thừa Mở Rộng (`ly thuyet tich phan (1).pdf`)
**Đề bài**: Tính giới hạn $P = \lim_{n \to \infty} \frac{1}{n} \sqrt[n]{(n + 1)(n + 2) \dots (n + n)}$.

> [!hint]- Hướng dẫn
> 1. Viết lại tích:
>    $$ P_n = \sqrt[n]{\prod_{k=1}^n \frac{n + k}{n}} = \sqrt[n]{\prod_{k=1}^n \left(1 + \frac{k}{n}\right)} $$
> 2. Lấy logarit tự nhiên:
>    $$ \ln P_n = \frac{1}{n} \sum_{k=1}^n \ln\left(1 + \frac{k}{n}\right) $$
> 3. Giới hạn tổng Riemann theo Bài 2:
>    $$ \lim_{n \to \infty} \ln P_n = \int_0^1 \ln(1 + x) dx = 2\ln 2 - 1 = \ln\left(\frac{4}{e}\right) $$
> 4. Lấy hàm mũ ngược lại:
>    $$ P = \exp\left(\ln\left(\frac{4}{e}\right)\right) = \frac{4}{e} $$
> 5. **Kết luận**: $P = \frac{4}{e}$.
>
---

### Bài 8: Tổng Mở Rộng $2n$ Số Hạng (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Tính giới hạn $L = \lim_{n \to \infty} \sum_{k=1}^{2n} \frac{1}{n + k}$.

> [!hint]- Hướng dẫn
> 1. Đưa về dạng tổng Riemann:
>    $$ \sum_{k=1}^{2n} \frac{1}{n + k} = \frac{1}{n} \sum_{k=1}^{2n} \frac{1}{1 + k/n} $$
> 2. Lưu ý chỉ số $k$ chạy từ $1$ đến $2n$: Tỉ số $\frac{k}{n}$ chạy từ $\frac{1}{n} \to 0$ đến $\frac{2n}{n} = 2$.
> 3. Cận tích phân là từ $0$ đến $2$:
>    $$ L = \int_0^2 \frac{dx}{1 + x} = [\ln(1 + x)]_0^2 = \ln 3 - \ln 1 = \ln 3 $$
> 4. *(Cách giải tương đương)*: Đặt $j = n + k$, tổng chạy từ $n+1$ đến $3n$: $\int_1^3 \frac{dx}{x} = \ln 3$.
> 5. **Kết luận**: $L = \ln 3$.
>
---

### Bài 9: Sai Số Tổng Riemann & Euler-Maclaurin (Đề thi OLP Tuyển chọn)
**Đề bài**: Tính giới hạn $L = \lim_{n \to \infty} n \left( \sum_{k=1}^n \frac{1}{n + k} - \ln 2 \right)$.

> [!hint]- Hướng dẫn
> 1. Ta có $\sum_{k=1}^n \frac{1}{n + k} = \frac{1}{n} \sum_{k=1}^n \frac{1}{1 + k/n}$ và $\int_0^1 \frac{dx}{1 + x} = \ln 2$.
> 2. Áp dụng công thức sai số Euler-Maclaurin cấp 1 cho hàm $f(x) = \frac{1}{1 + x}$ trên $[0, 1]$:
>    $$ \frac{1}{n} \sum_{k=1}^n f\left(\frac{k}{n}\right) - \int_0^1 f(x) dx = \frac{f(1) - f(0)}{2n} + o\left(\frac{1}{n}\right) $$
> 3. Tính giá trị: $f(1) = \frac{1}{2}, f(0) = 1$.
>    $$ \frac{f(1) - f(0)}{2} = \frac{1/2 - 1}{2} = -\frac{1}{4} $$
> 4. Nhân hai vế với $n$ và cho $n \to \infty$:
>    $$ L = \lim_{n \to \infty} n \left[ \frac{1}{n}\sum_{k=1}^n f\left(\frac{k}{n}\right) - \int_0^1 f(x) dx \right] = -\frac{1}{4} $$
> 5. **Kết luận**: $L = -\frac{1}{4}$.
>
---

### Bài 10: Tổng Riemann Hai Biến Đưa Về Tích Phân Kép (Đề thi OLP Nâng cao)
**Đề bài**: Tính giới hạn $L = \lim_{n \to \infty} \frac{1}{n^2} \sum_{i=1}^n \sum_{j=1}^n \frac{1}{1 + \frac{i}{n} + \frac{j}{n}}$.

> [!hint]- Hướng dẫn
> 1. Nhận dạng tổng Riemann hai biến trên hình vuông đơn vị $D = [0, 1] \times [0, 1]$ với $\Delta x = \Delta y = \frac{1}{n}$ và điểm mẫu $\left(\frac{i}{n}, \frac{j}{n}\right)$.
> 2. Chuyển sang tích phân kép:
>    $$ L = \int_0^1 \int_0^1 \frac{dx dy}{1 + x + y} $$
> 3. Tích phân theo biến $x$ trước:
>    $$ \int_0^1 \frac{dx}{1 + x + y} = [\ln(1 + x + y)]_{x=0}^{x=1} = \ln(2 + y) - \ln(1 + y) $$
> 4. Tích phân theo biến $y$:
>    $$ L = \int_0^1 [\ln(2 + y) - \ln(1 + y)] dy $$
>    $$ = [(2 + y)\ln(2 + y) - (2 + y)]_0^1 - [(1 + y)\ln(1 + y) - (1 + y)]_0^1 $$
>    $$ = [3\ln 3 - 3 - (2\ln 2 - 2)] - [2\ln 2 - 2 - (0 - 1)] $$
>    $$ = 3\ln 3 - 2\ln 2 - 1 - 2\ln 2 + 1 = 3\ln 3 - 4\ln 2 = \ln\left(\frac{27}{16}\right) $$
> 5. **Kết luận**: $L = \ln\left(\frac{27}{16}\right)$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, KACZOR–NOWAK & BERKELEY)

### Bài 11 (⭐⭐⭐ — Putnam): Giới hạn tích vô hạn đưa về tổng Riemann $\lim_{n\to\infty} \left(\prod_{k=1}^n \left(1 + \frac{k}{n}\right)\right)^{1/n}$
**Đề bài**: Tính $L = \lim_{n \to \infty} \frac{1}{n}\sqrt[n]{(n+1)(n+2)\cdots(2n)}$.

> [!hint]- Hướng dẫn
> 1. Viết lại biểu thức dưới dạng $P_n = \left(\prod_{k=1}^n \left(1 + \frac{k}{n}\right)\right)^{1/n}$.
> 2. Lấy logarit tự nhiên: $\ln P_n = \frac{1}{n}\sum_{k=1}^n \ln\left(1 + \frac{k}{n}\right) \xrightarrow{n\to\infty} \int_0^1 \ln(1 + x)\,dx$.
> 3. Tính tích phân: $\int_0^1 \ln(1+x)\,dx = [(1+x)\ln(1+x) - x]_0^1 = 2\ln 2 - 1 = \ln\left(\frac{4}{e}\right)$. Vậy $L = \frac{4}{e}$.

### Bài 12 (⭐⭐⭐ — Kaczor–Nowak): Tổng Riemann dạng $\sum_{k=1}^n \frac{1}{\sqrt{n^2 + k^2}}$ và $\sum_{k=1}^n \sin\left(\frac{k}{n^2}\right)$
**Đề bài**: Tính: (a) $\lim_{n\to\infty} \sum_{k=1}^n \frac{1}{\sqrt{n^2 + k^2}}$; (b) $\lim_{n\to\infty} \sum_{k=1}^n \sin\left(\frac{k}{n^2}\right)$.

> [!hint]- Hướng dẫn
> 1. (a) Rút $n$: $\frac{1}{n}\sum_{k=1}^n \frac{1}{\sqrt{1 + (k/n)^2}} \to \int_0^1 \frac{dx}{\sqrt{1 + x^2}} = \ln(1 + \sqrt{2})$.
> 2. (b) Dùng kẹp $t - \frac{t^3}{6} \le \sin t \le t$ ($t \ge 0$): với $t = \frac{k}{n^2}$, ta có $\sum_{k=1}^n \frac{k}{n^2} = \frac{n(n+1)}{2n^2} \to \frac{1}{2}$, còn phần dư $\sum_{k=1}^n \frac{k^3}{6n^6} = O(n^{-2}) \to 0$. Vậy giới hạn bằng $\frac{1}{2}$.

### Bài 13 (⭐⭐⭐⭐ — Putnam 1998 / IMC): Sai số bậc 1 của tổng Riemann (Giới hạn $n\left(\frac{1}{n}\sum_{k=1}^n f(k/n) - \int_0^1 f\right)$)
**Đề bài**: Cho $f \in C^1[0, 1]$. Chứng minh:
$$\lim_{n \to \infty} n\left(\frac{1}{n}\sum_{k=1}^n f\left(\frac{k}{n}\right) - \int_0^1 f(x)\,dx\right) = \frac{f(1) - f(0)}{2}.$$

> [!hint]- Hướng dẫn
> 1. Tách hiệu trên từng đoạn con $I_k = \left[\frac{k-1}{n}, \frac{k}{n}\right]$ và dùng công thức tích phân từng phần cho $\int_{I_k} \left(f(k/n) - f(x)\right)dx$:
> $$n\sum_{k=1}^n \int_{(k-1)/n}^{k/n} \left(f\left(\frac{k}{n}\right) - f(x)\right)dx = n\sum_{k=1}^n \int_{(k-1)/n}^{k/n} \left(x - \frac{k-1}{n}\right) f'(x)\,dx.$$
> 2. Trên $I_k$, do $f'$ liên tục đều trên $[0, 1]$, thay $f'(x) = f'(k/n) + o(1)$ đều theo $k$: tích phân $\int_{(k-1)/n}^{k/n} \left(x - \frac{k-1}{n}\right)dx = \frac{1}{2n^2}$.
> 3. Vậy biểu thức bằng $\frac{1}{2n}\sum_{k=1}^n f'(k/n) + o(1) \to \frac{1}{2}\int_0^1 f'(x)\,dx = \frac{f(1) - f(0)}{2}$.

### Bài 14 (⭐⭐⭐⭐ — IMC 2013): Tổng Riemann với hàm không liên tục hữu hạn điểm / phân hoạch không đều
**Đề bài**: Tính giới hạn $\lim_{n \to \infty} \sum_{k=1}^n \frac{k}{n^2 + k^2 + n}$ (mẹo khử nhiễu ở mẫu trước khi đưa về tổng Riemann).

> [!hint]- Hướng dẫn
> 1. So sánh với tổng Riemann chuẩn $S_n = \sum_{k=1}^n \frac{k}{n^2 + k^2} = \frac{1}{n}\sum_{k=1}^n \frac{k/n}{1 + (k/n)^2} \to \int_0^1 \frac{x}{1+x^2}\,dx = \frac{\ln 2}{2}$.
> 2. Đánh giá sai khác:
> $$0 \le S_n - \sum_{k=1}^n \frac{k}{n^2 + k^2 + n} = \sum_{k=1}^n \frac{kn}{(n^2+k^2)(n^2+k^2+n)} \le \sum_{k=1}^n \frac{n^2}{n^4} = \frac{1}{n} \to 0.$$
> 3. Suy ra giới hạn bằng $\frac{\ln 2}{2}$.

### Bài 15 (⭐⭐⭐⭐ — Putnam 2002 / Kaczor–Nowak): Tổng Riemann cho tích phân suy rộng (cận vô cực hoặc kỳ dị tại 0)
**Đề bài**: Tính $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n \sqrt{\frac{n}{k}}$ và kiểm tra vì sao $\frac{1}{n}\sum_{k=1}^n f(k/n) \to \int_0^1 f(x)\,dx$ vẫn đúng với hàm đơn điệu $f(x) = x^{-\alpha}$ ($0 < \alpha < 1$) dù $f$ không bị chặn tại $0$.

> [!hint]- Hướng dẫn
> 1. Với $f(x) = x^{-\alpha}$ giảm ngặt trên $(0, 1]$, trên mỗi đoạn $\left[\frac{k-1}{n}, \frac{k}{n}\right]$ ta có đánh giá kẹp tích phân:
> $$\int_{k/n}^{(k+1)/n} x^{-\alpha}\,dx \le \frac{1}{n}\left(\frac{k}{n}\right)^{-\alpha} \le \int_{(k-1)/n}^{k/n} x^{-\alpha}\,dx \quad (k \ge 1).$$
> 2. Cộng từ $k = 1$ đến $n$ (hoặc đến $n - 1$):
> $$\int_{1/n}^1 x^{-\alpha}\,dx \le \frac{1}{n}\sum_{k=1}^n \left(\frac{k}{n}\right)^{-\alpha} \le \int_0^1 x^{-\alpha}\,dx + \frac{1}{n}.$$
> 3. Cho $n \to \infty$, cả hai đầu cùng tiến về $\int_0^1 x^{-\alpha}\,dx = \frac{1}{1-\alpha}$. Với $\alpha = 1/2$, giới hạn bằng $2$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Biến đổi đại số mấu chốt | Cận và hàm số $f(x)$ |
|---------------|---------------------------|-----------------------|
| **Căn thức $\sqrt{n^2 + k^2}$** | Rút $n$ ra ngoài tạo $\frac{1}{n}$ | $f(x) = \frac{1}{\sqrt{1+x^2}}$ trên $[0, 1]$ |
| **Phân thức $\frac{k}{n^2 + k^2}$** | Chia cả tử và mẫu cho $n^2$ | $f(x) = \frac{x}{1+x^2}$ trên $[0, 1]$ |
| **Căn bậc $n$ của tích $\sqrt[n]{\prod}$** | Lấy logarit tự nhiên $\ln$ | $\exp\left(\int_0^1 \ln f(x) dx\right)$ |
| **Chỉ số chạy đến $mn$** | Giữ nguyên mẫu $n$, mở rộng cận | $\int_0^m f(x) dx$ |
| **Chỉ số chạy từ $n+1$ đến $2n$** | Viết $\frac{n+k}{n} = 1 + \frac{k}{n}$ | $\int_1^2 \frac{dx}{x} = \ln 2$ |
| **Sai số bậc cao $n(\sum - \int)$** | Khai triển Euler-Maclaurin | $\lim n(\text{sai số}) = \frac{f(1) - f(0)}{2}$ |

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
| 1 | Quên đưa $\frac{1}{n}$ vào trong căn | Lấy $\ln$ khi thừa số ngoài căn chưa chuẩn hóa | Đưa $\frac{1}{n} = \sqrt[n]{1/n^n}$ vào trong tích trước khi lấy $\ln$ |
| 2 | Nhầm cận tích phân khi tổng chạy đến $2n$ | Nghĩ rằng mọi tổng Riemann đều có cận $[0, 1]$ | Xác định cận dưới $\lim \frac{k_{min}}{n}$ và cận trên $\lim \frac{k_{max}}{n}$ |
| 3 | Nhầm dấu trong sai số Euler-Maclaurin | Dùng nhầm công thức điểm mút trái và phải | Điểm mút phải: $+\frac{f(1)-f(0)}{2}$; Điểm mút trái: $-\frac{f(1)-f(0)}{2}$ |
| 4 | Quên tính hàm mũ $e$ sau khi tính $\ln$ | Dừng lại ở kết quả tích phân logarit | Nhớ đặt $P = \exp(L)$ để trả lại kết quả của tích ban đầu |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tính giới hạn:
> $$ L = \lim_{n \to \infty} \sum_{k=1}^n \frac{n}{n^2 + k^2} $$
> 
> **Lời giải**:
> 1. **Biến đổi đại số đưa về dạng tổng Riemann**:
>    - Biến đổi số hạng tổng quát của tổng:
>      $$ \frac{n}{n^2 + k^2} = \frac{n}{n^2 \left( 1 + \frac{k^2}{n^2} \right)} = \frac{1}{n} \cdot \frac{1}{1 + \left( \frac{k}{n} \right)^2} $$
>    - Khi đó tổng đã cho được viết lại thành:
>      $$ S_n = \sum_{k=1}^n \frac{n}{n^2 + k^2} = \frac{1}{n} \sum_{k=1}^n \frac{1}{1 + \left( \frac{k}{n} \right)^2} $$
> 
> 2. **Xác định hàm số và kiểm tra tính khả tích**:
>    - Xét hàm số $f: [0, 1] \to \mathbb{R}$ xác định bởi:
>      $$ f(x) = \frac{1}{1 + x^2} $$
>    - Vì mẫu số $1 + x^2 \ge 1 > 0$ với mọi $x \in [0, 1]$, hàm số $f(x)$ liên tục trên đoạn $[0, 1]$.
>    - Do đó, $f(x)$ khả tích Riemann trên $[0, 1]$.
> 
> 3. **Nhận dạng tổng Riemann**:
>    - Xét phân hoạch đều đoạn $[0, 1]$ thành $n$ khoảng con bằng nhau bởi các điểm chia $x_k = \frac{k}{n}$ ($k = 0, 1, \dots, n$).
>    - Độ dài mỗi đoạn con là $\Delta x = \frac{1}{n}$.
>    - Chọn các điểm mẫu là các đầu mút bên phải: $\xi_k = x_k = \frac{k}{n} \in [x_{k-1}, x_k]$.
>    - Tổng Riemann tương ứng là:
>      $$ \sigma_n = \sum_{k=1}^n f(\xi_k) \Delta x = \frac{1}{n} \sum_{k=1}^n \frac{1}{1 + (k/n)^2} = S_n $$
> 
> 4. **Chuyển sang tích phân xác định và tính giá trị**:
>    - Theo định nghĩa tích phân Riemann:
>      $$ L = \lim_{n \to \infty} S_n = \lim_{n \to \infty} \sigma_n = \int_0^1 f(x) dx = \int_0^1 \frac{dx}{1 + x^2} $$
>    - Tính tích phân:
>      $$ \int_0^1 \frac{dx}{1 + x^2} = [\arctan x]_0^1 = \arctan(1) - \arctan(0) = \frac{\pi}{4} - 0 = \frac{\pi}{4} $$
> 
> **Kết luận**: $L = \frac{\pi}{4}$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Riemann-Sum-Limit]]
- **Chuyên đề Định lý Cesàro-Stolz**: [[Pattern-GT-Cesaro-Stolz]]
- **Chuyên đề Khai triển Tiệm cận**: [[Pattern-GT-Asymptotic-Expansion]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
