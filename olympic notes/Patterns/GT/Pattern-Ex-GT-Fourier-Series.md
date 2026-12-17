---
title: "[Pattern-Ex] Chuỗi Fourier - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/chuoi-ham
aliases:
  - "[Pattern-Ex] Chuỗi Fourier"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Fourier-Series]]"
  - "[[Pattern-GT-Fourier-Analysis]]"
---

# 🎯 CHUỖI FOURIER - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Chuỗi Fourier OLP trong 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 6 | Hệ số Fourier cơ bản | *(Chưa có PDF: `Giải tích trên lớp tuần 6 (Fourier).pdf`)* | 2 | ⭐⭐ | | | Khai triển $f(x)=x$ và $f(x)=x^2$ |
| 2 | GT 2026 Tuần 6 | Ứng dụng Parseval | *(Chưa có PDF: `Giải tích trên lớp tuần 6 (Fourier).pdf`)* | 3 | ⭐⭐⭐ | | | Tính $\sum \frac{1}{n^2}$ và $\sum \frac{1}{n^4}$ |
| 3 | GT 2026 Tuần 6 | Nhân Dirichlet và tính khả tích | *(Chưa có PDF: `Giải tích trên lớp tuần 6 (Fourier).pdf`)* | 4 | ⭐⭐⭐ | | | Đánh giá $\int_0^\pi \vert D_n(t)\vert dt \to \infty$ |
| 4 | Kỷ yếu 2023 | Hội tụ trong không gian $L^2$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=22\|OTSV2023_Ky_yeu.pdf]] | 22 | ⭐⭐⭐⭐ | | | Tiêu chuẩn Riesz-Fischer & xấp xỉ tốt nhất |
| 5 | Kỷ yếu 2022 | Nhân Fejér và tổng Cesàro | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=26\|OTSV2022_Ky_yeu.pdf]] | 26 | ⭐⭐⭐ | | | Chứng minh tính dương của nhân Fejér |
| 6 | Kỷ yếu 2020 | Hiện tượng Gibbs | *(Chưa có PDF: `OTSV2020_Ky_yeu.pdf`)* | 14 | ⭐⭐⭐ | | | Tính độ vọt quá đà tại điểm gián đoạn $x = 0$ |
| 7 | Tuyển tập OLP | Khai triển hàm mũ phức | Giáo trình OLP | - | ⭐⭐ | | | Chuỗi Fourier của $e^{ax}$ và công thức $\coth$ |
| 8 | Tuyển tập OLP | Bất đẳng thức Wirtinger | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Chứng minh $\int_0^{2\pi} \vert f'\vert^2 \ge \int_0^{2\pi} \vert f\vert^2$ qua Parseval |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Khai triển Fourier của $f(x) = x$ và $f(x) = x^2$ (GT 2026 Tuần 6)
> [!hint]- Hướng dẫn
> 1. Với $f(x) = x$ trên $(-\pi, \pi)$:
>    - Do $f$ là hàm lẻ, $a_n = 0$ với mọi $n \ge 0$.
>    - Tính hệ số $b_n$:
>      $$ b_n = \frac{2}{\pi} \int_0^\pi x \sin(nx) dx = \frac{2}{\pi} \left( \left[ -\frac{x\cos(nx)}{n} \right]_0^\pi + \frac{1}{n} \int_0^\pi \cos(nx) dx \right) = \frac{2(-1)^{n+1}}{n} $$
>    - Khai triển: $x \sim 2 \sum_{n=1}^\infty \frac{(-1)^{n+1}}{n} \sin(nx)$.
> 2. Với $f(x) = x^2$ trên $[-\pi, \pi]$:
>    - Do $f$ là hàm chẵn, $b_n = 0$ với mọi $n \ge 1$.
>    - $a_0 = \frac{2}{\pi} \int_0^\pi x^2 dx = \frac{2\pi^2}{3}$.
>    - Tích phân từng phần 2 lần cho ta: $a_n = \frac{4(-1)^n}{n^2}$.
>    - Khai triển: $x^2 = \frac{\pi^2}{3} + 4 \sum_{n=1}^\infty \frac{(-1)^n}{n^2} \cos(nx)$.

### Bài 2: Đẳng thức Parseval cho $f(x) = x$ (GT 2026 Tuần 6)
> [!hint]- Hướng dẫn
> 1. Khai triển Fourier của $f(x) = x$ có $a_n = 0$, $b_n = \frac{2(-1)^{n+1}}{n}$.
> 2. Theo đẳng thức Parseval:
>    $$ \frac{1}{\pi} \int_{-\pi}^\pi |f(x)|^2 dx = \frac{a_0^2}{2} + \sum_{n=1}^\infty (a_n^2 + b_n^2) $$
> 3. Tính tích phân vế trái:
>    $$ \frac{1}{\pi} \int_{-\pi}^\pi x^2 dx = \frac{2}{\pi} \int_0^\pi x^2 dx = \frac{2\pi^2}{3} $$
> 4. Vế phải:
>    $$ \sum_{n=1}^\infty b_n^2 = \sum_{n=1}^\infty \frac{4}{n^2} = 4 \sum_{n=1}^\infty \frac{1}{n^2} $$
> 5. Cân bằng hai vế:
>    $$ 4 \sum_{n=1}^\infty \frac{1}{n^2} = \frac{2\pi^2}{3} \implies \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6} $$

### Bài 3: Tính chất phân kỳ chuẩn $L^1$ của Nhân Dirichlet (GT 2026 Tuần 6)
**Đề bài**: Chứng minh rằng $\int_0^\pi |D_n(t)| dt \ge \frac{4}{\pi^2} \sum_{k=1}^n \frac{1}{k} \to \infty$ khi $n \to \infty$.

> [!hint]- Hướng dẫn
> 1. Nhân Dirichlet: $D_n(t) = \frac{\sin((n+1/2)t)}{2\sin(t/2)}$.
> 2. Áp dụng bất đẳng thức $\sin(t/2) \le t/2$ với $t \in (0, \pi]$:
>    $$ |D_n(t)| \ge \frac{|\sin((n+1/2)t)|}{t} $$
> 3. Tách tích phân trên từng khoảng bán chu kỳ $I_k = \left[ \frac{k\pi}{n+1/2}, \frac{(k+1)\pi}{n+1/2} \right]$ ($k = 0, \dots, n-1$):
>    $$ \int_{I_k} \frac{|\sin((n+1/2)t)|}{t} dt \ge \frac{1}{\frac{(k+1)\pi}{n+1/2}} \int_{I_k} |\sin((n+1/2)t)| dt = \frac{n+1/2}{(k+1)\pi} \cdot \frac{2}{n+1/2} = \frac{2}{(k+1)\pi} $$
> 4. Lấy tổng theo $k$:
>    $$ \int_0^\pi |D_n(t)| dt \ge \frac{2}{\pi} \sum_{k=1}^n \frac{1}{k} \sim \frac{2}{\pi} \ln n \to \infty $$
> 5. Ý nghĩa: Dãy phiếm hàm tuyến tính liên tục $f \mapsto S_n(f, 0)$ có chuẩn tiến về vô cùng, dẫn đến sự tồn tại hàm liên tục có chuỗi Fourier phân kỳ tại một điểm (Định lý Banach-Steinhaus).

### Bài 5: Tính chất không âm của Nhân Fejér (Kỷ yếu 2022)
**Đề bài**: Chứng minh nhân Fejér thỏa mãn: $F_n(t) = \frac{1}{2(n+1)} \frac{\sin^2((n+1)t/2)}{\sin^2(t/2)}$.

> [!hint]- Hướng dẫn
> 1. Ta có $F_n(t) = \frac{1}{n+1} \sum_{k=0}^n D_k(t)$ với $D_k(t) = \frac{\sin((k+1/2)t)}{2\sin(t/2)}$.
> 2. Viết lại:
>    $$ 2\sin(t/2) F_n(t) = \frac{1}{n+1} \sum_{k=0}^n \sin\left(\left(k + \frac{1}{2}\right)t\right) $$
> 3. Nhân hai vế thêm $\sin(t/2)$, sử dụng công thức tích thành hiệu $2\sin(A)\sin(B) = \cos(A-B) - \cos(A+B)$:
>    $$ 2\sin(t/2) \sin\left(\left(k+\frac{1}{2}\right)t\right) = \cos(kt) - \cos((k+1)t) $$
> 4. Chuỗi triệt tiêu dạng vi sai (telescoping sum):
>    $$ \sum_{k=0}^n (\cos(kt) - \cos((k+1)t)) = 1 - \cos((n+1)t) = 2\sin^2\left(\frac{(n+1)t}{2}\right) $$
> 5. Chia hai vế cho $4\sin^2(t/2)$ và $(n+1)$:
>    $$ F_n(t) = \frac{1}{2(n+1)} \frac{\sin^2((n+1)t/2)}{\sin^2(t/2)} \ge 0 $$

### Bài 8: Bất đẳng thức Wirtinger qua Đẳng thức Parseval
**Đề bài**: Cho $f \in C^1([0, 2\pi])$ tuần hoàn chu kỳ $2\pi$ và thỏa mãn $\int_0^{2\pi} f(x) dx = 0$. Chứng minh:
$$ \int_0^{2\pi} |f(x)|^2 dx \le \int_0^{2\pi} |f'(x)|^2 dx $$
Đẳng thức xảy ra khi nào?

> [!hint]- Hướng dẫn
> 1. Khai triển chuỗi Fourier dạng thực của $f(x)$:
>    $$ f(x) = \frac{a_0}{2} + \sum_{n=1}^\infty (a_n \cos(nx) + b_n \sin(nx)) $$
>    Vì $\int_0^{2\pi} f(x) dx = 0$, ta có $a_0 = 0$.
> 2. Đạo hàm từng số hạng:
>    $$ f'(x) = \sum_{n=1}^\infty (-n a_n \sin(nx) + n b_n \cos(nx)) $$
> 3. Áp dụng đẳng thức Parseval cho cả $f$ và $f'$:
>    $$ \frac{1}{\pi} \int_0^{2\pi} |f(x)|^2 dx = \sum_{n=1}^\infty (a_n^2 + b_n^2) $$
>    $$ \frac{1}{\pi} \int_0^{2\pi} |f'(x)|^2 dx = \sum_{n=1}^\infty n^2 (a_n^2 + b_n^2) $$
> 4. Vì $n \ge 1$, rõ ràng $n^2 \ge 1$ với mọi $n \ge 1$:
>    $$ \sum_{n=1}^\infty (a_n^2 + b_n^2) \le \sum_{n=1}^\infty n^2 (a_n^2 + b_n^2) $$
>    Suy ra $\int_0^{2\pi} |f(x)|^2 dx \le \int_0^{2\pi} |f'(x)|^2 dx$.
> 5. Đẳng thức xảy ra khi và chỉ khi $a_n = b_n = 0$ với mọi $n \ge 2$, tức là $f(x) = A \cos x + B \sin x$.
>
---

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Dạng bài tập | Công cụ lý thuyết cốt lõi | Kỹ năng biến đổi đại số |
|--------------|---------------------------|-------------------------|
| **Khai triển chuỗi Fourier hàm cụ thể** | Tích phân từng phần, tính chẵn/lẻ | Rút gọn $(-1)^n$, tách chỉ số chẵn/lẻ ($2k, 2k-1$) |
| **Tính tổng chuỗi số $\sum \frac{1}{n^p}$** | Đẳng thức Parseval hoặc thế $x = 0, \pi$ | Kết hợp chuỗi chẵn và chuỗi đan dấu |
| **Hội tụ tại điểm gián đoạn** | Định lý Dirichlet | Tính giới hạn một phía $f(x^+), f(x^-)$ |
| **Bất đẳng thức tích phân (Wirtinger, Poincaré)** | Đẳng thức Parseval cho $f$ và $f'$ | So sánh hệ số Fourier $n^2 \ge 1$ |
| **Độ trơn và tốc độ giảm của hệ số** | Bổ đề Riemann-Lebesgue / Tích phân từng phần | $f \in C^k \implies \vert c_n\vert = O(1/n^{k+1})$ |

---

## 4. TIẾN ĐỘ THỰC HÀNH (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 8 | | | | | | |

---

## 5. PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | | | |
| 2 | | | |

---

## 6. MẪU BÀI GIẢI OLP CHUẨN MỰC

> **Bài toán**: Khai triển chuỗi Fourier của hàm $f(x) = x$ trên $[-\pi, \pi]$ và áp dụng đẳng thức Parseval để tính tổng $S = \sum_{n=1}^\infty \frac{1}{n^2}$.
> 
> **Lời giải**:
> 1. Hàm $f(x) = x$ là hàm lẻ trên đoạn đối xứng $[-\pi, \pi]$, do đó:
>    $$ a_n = 0 \quad \forall n \ge 0 $$
> 2. Tính hệ số Fourier $b_n$ với $n \ge 1$:
>    $$ b_n = \frac{2}{\pi} \int_0^\pi x \sin(nx) dx $$
>    Áp dụng phương pháp tích phân từng phần với $u = x, dv = \sin(nx) dx \implies du = dx, v = -\frac{\cos(nx)}{n}$:
>    $$ b_n = \frac{2}{\pi} \left( \left[ -\frac{x \cos(nx)}{n} \right]_0^\pi + \frac{1}{n} \int_0^\pi \cos(nx) dx \right) $$
>    $$ = \frac{2}{\pi} \left( -\frac{\pi \cos(n\pi)}{n} + \left[ \frac{\sin(nx)}{n^2} \right]_0^\pi \right) = \frac{2}{\pi} \cdot \left( -\frac{\pi (-1)^n}{n} \right) = \frac{2(-1)^{n+1}}{n} $$
> 3. Chuỗi Fourier của $f(x)$:
>    $$ x \sim 2 \sum_{n=1}^\infty \frac{(-1)^{n+1}}{n} \sin(nx) $$
> 4. Do $f \in L^2([-\pi, \pi])$, áp dụng đẳng thức Parseval:
>    $$ \frac{1}{\pi} \int_{-\pi}^\pi |f(x)|^2 dx = \frac{a_0^2}{2} + \sum_{n=1}^\infty (a_n^2 + b_n^2) $$
> 5. Tính vế trái:
>    $$ \frac{1}{\pi} \int_{-\pi}^\pi x^2 dx = \frac{2}{\pi} \int_0^\pi x^2 dx = \frac{2}{\pi} \cdot \frac{\pi^3}{3} = \frac{2\pi^2}{3} $$
> 6. Tính vế phải:
>    $$ \sum_{n=1}^\infty b_n^2 = \sum_{n=1}^\infty \left( \frac{2(-1)^{n+1}}{n} \right)^2 = 4 \sum_{n=1}^\infty \frac{1}{n^2} = 4S $$
> 7. Đồng nhất hai vế:
>    $$ 4S = \frac{2\pi^2}{3} \implies S = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6} $$

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Fourier-Series]]
- **File biến đổi Fourier**: [[Pattern-GT-Fourier-Analysis]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]