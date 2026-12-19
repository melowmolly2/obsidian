---
title: "[Pattern-Ex] Phương trình Đạo hàm riêng Cơ bản - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/ptvp
aliases:
  - "[Pattern-Ex] Phương trình đạo hàm riêng"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-PDE-Basics]]"
  - "[[Pattern-GT-Fourier-Series]]"
priority: advanced
study_status: todo
---

# 🎯 PHƯƠNG TRÌNH ĐẠO HÀM RIÊNG CƠ BẢN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Phương trình đạo hàm riêng OLP trong 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 2 | Phương trình truyền nhiệt biên Dirichlet | *(Chưa có PDF: `Giải tích tuần 2 (PTVP).pdf`)* | 5 | ⭐⭐ | | | Tách biến và chuỗi Fourier sin |
| 2 | GT 2026 Tuần 2 | Phương trình truyền nhiệt biên Neumann | *(Chưa có PDF: `Giải tích tuần 2 (PTVP).pdf`)* | 6 | ⭐⭐⭐ | | | Biên cách nhiệt và bảo toàn năng lượng |
| 3 | GT 2026 Tuần 3 | Phương trình sóng dây dao động tự do | *(Chưa có PDF: `Giải tích tuần 3 (PTVP).pdf`)* | 4 | ⭐⭐ | | | Tách biến cho sóng hai đầu cố định |
| 4 | GT 2026 Tuần 3 | Công thức d'Alembert trên toàn trục | *(Chưa có PDF: `Giải tích tuần 3 (PTVP).pdf`)* | 5 | ⭐⭐⭐ | | | Sóng truyền vô hạn và nón ánh sáng |
| 5 | Kỷ yếu 2023 | GT Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=14\|OTSV2023_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Phương trình Laplace trên hình đĩa tròn |
| 6 | Kỷ yếu 2022 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=12\|OTSV2022_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Ứng dụng Nguyên lý Cực đại mạnh |
| 7 | Kỷ yếu 2019 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=16\|OTSV2019_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Laplace trên hình chữ nhật 2 biến |
| 8 | Nâng cao OLP | Phương pháp năng lượng cho PTVP phi tuyến | Tuyển tập OLP | - | ⭐⭐⭐⭐ | | | Đánh giá suy giảm $E(t) \le E(0) e^{-c t}$ |
| 6 | Strauss | Công thức D'Alembert cho phương trình sóng 1D | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 7 | Evans / Strauss | Phương pháp Năng lượng chứng minh tính duy nhất cho phương trình sóng | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 8 | Evans | Nguyên lý Cực đại & Tính duy nhất cho phương trình nhiệt 1D | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 9 | Strauss | Tách biến giải phương trình Laplace trên hình chữ nhật / đĩa tròn | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 10 | Evans | Phương pháp Đặc trưng giải PDE vận chuyển phi tuyến (Phương trình Burgers) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Truyền nhiệt biên Dirichlet (GT 2026 Tuần 2)
**Đề bài**: Giải phương trình truyền nhiệt:
$$ \begin{cases} u_t = u_{xx} & (0 < x < \pi, t > 0) \\ u(0, t) = u(\pi, t) = 0 & (t > 0) \\ u(x, 0) = \sin x + 2\sin(3x) & (0 < x < \pi) \end{cases} $$

> [!hint]- Hướng dẫn
> 1. Bài toán Sturm-Liouville cho $X''(x) + \lambda X(x) = 0$ với $X(0) = X(\pi) = 0$ cho các giá trị riêng $\lambda_n = n^2$ và hàm riêng $X_n(x) = \sin(nx)$ ($n \in \mathbb{N}^*$).
> 2. Phương trình theo thời gian: $T_n'(t) + n^2 T_n(t) = 0 \implies T_n(t) = e^{-n^2 t}$.
> 3. Nghiệm tổng quát có dạng chuỗi:
>    $$ u(x, t) = \sum_{n=1}^\infty B_n e^{-n^2 t} \sin(nx) $$
> 4. Điều kiện ban đầu tại $t = 0$:
>    $$ u(x, 0) = \sum_{n=1}^\infty B_n \sin(nx) = \sin x + 2\sin(3x) $$
> 5. Đồng nhất hệ số: $B_1 = 1$, $B_3 = 2$, và $B_n = 0$ với mọi $n \neq 1, 3$.
> 6. **Kết luận**: $u(x, t) = e^{-t} \sin x + 2 e^{-9t} \sin(3x)$.

### Bài 2: Truyền nhiệt biên Neumann cách nhiệt (GT 2026 Tuần 2)
**Đề bài**: Giải phương trình truyền nhiệt với hai đầu cách nhiệt:
$$ \begin{cases} u_t = u_{xx} & (0 < x < \pi, t > 0) \\ u_x(0, t) = u_x(\pi, t) = 0 & (t > 0) \\ u(x, 0) = \cos(2x) & (0 < x < \pi) \end{cases} $$

> [!hint]- Hướng dẫn
> 1. Điều kiện biên Neumann $X'(0) = X'(\pi) = 0$ cho các giá trị riêng $\lambda_n = n^2$ với $n = 0, 1, 2, \dots$
>    - Với $n = 0$: $\lambda_0 = 0$, $X_0(x) = 1$, $T_0(t) = \text{hằng số} = \frac{A_0}{2}$.
>    - Với $n \ge 1$: $X_n(x) = \cos(nx)$, $T_n(t) = e^{-n^2 t}$.
> 2. Nghiệm tổng quát dạng chuỗi côsin:
>    $$ u(x, t) = \frac{A_0}{2} + \sum_{n=1}^\infty A_n e^{-n^2 t} \cos(nx) $$
> 3. Điều kiện ban đầu tại $t = 0$:
>    $$ u(x, 0) = \frac{A_0}{2} + \sum_{n=1}^\infty A_n \cos(nx) = \cos(2x) $$
> 4. Đồng nhất hệ số: $A_2 = 1$, $A_0 = 0$ và tất cả các hệ số khác bằng 0.
> 5. **Kết luận**: $u(x, t) = e^{-4t} \cos(2x)$.
>    *(Nhận xét: Tổng nhiệt lượng $\int_0^\pi u(x, t) dx = \int_0^\pi e^{-4t} \cos(2x) dx = 0$ được bảo toàn).*

### Bài 3: Sóng Dirichlet dao động dây (GT 2026 Tuần 3)
**Đề bài**: Giải phương trình sóng:
$$ \begin{cases} u_{tt} = 9 u_{xx} & (0 < x < \pi, t > 0) \\ u(0, t) = u(\pi, t) = 0 & (t > 0) \\ u(x, 0) = 0, \quad u_t(x, 0) = \sin(2x) & (0 < x < \pi) \end{cases} $$

> [!hint]- Hướng dẫn
> 1. Vận tốc truyền sóng $c = 3$. Chiều dài dây $L = \pi$.
> 2. Hệ hàm riêng cho không gian: $X_n(x) = \sin(nx)$.
> 3. Phương trình thời gian: $T_n''(t) + (3n)^2 T_n(t) = 0 \implies T_n(t) = A_n \cos(3nt) + B_n \sin(3nt)$.
> 4. Do $u(x, 0) = 0 \implies A_n = 0$ với mọi $n$.
>    $$ u(x, t) = \sum_{n=1}^\infty B_n \sin(3nt) \sin(nx) $$
> 5. Đạo hàm theo thời gian:
>    $$ u_t(x, 0) = \sum_{n=1}^\infty 3n B_n \sin(nx) = \sin(2x) $$
> 6. Đồng nhất hệ số tại $n = 2$:
>    $$ 3(2) B_2 = 1 \implies 6 B_2 = 1 \implies B_2 = \frac{1}{6} $$
>    Các hệ số $B_n = 0$ với mọi $n \neq 2$.
> 7. **Kết luận**: $u(x, t) = \frac{1}{6} \sin(6t) \sin(2x)$.

### Bài 4: Công thức d'Alembert trên $\mathbb{R}$ (GT 2026 Tuần 3)
**Đề bài**: Giải phương trình sóng $u_{tt} = u_{xx}$ trên $\mathbb{R} \times (0, \infty)$ với điều kiện:
$$ u(x, 0) = \begin{cases} 1 - |x| & \text{với } |x| \le 1 \\ 0 & \text{với } |x| > 1 \end{cases}, \qquad u_t(x, 0) = 0 $$

> [!hint]- Hướng dẫn
> 1. Áp dụng công thức d'Alembert với $c = 1$ và $g(x) \equiv 0$:
>    $$ u(x, t) = \frac{f(x + t) + f(x - t)}{2} $$
> 2. Sóng ban đầu hình tam giác bị tách làm hai sóng độc lập có biên độ bằng một nửa:
>    - Sóng chạy sang trái: $\frac{1}{2} f(x + t)$
>    - Sóng chạy sang phải: $\frac{1}{2} f(x - t)$
> 3. Với thời gian $t > 1$, hai đỉnh sóng tách rời nhau hoàn toàn và di chuyển với vận tốc 1.

### Bài 5: Phương trình Laplace trên hình đĩa tròn (Kỷ yếu 2023)
**Đề bài**: Giải bài toán biên Dirichlet trên hình tròn tâm gốc tọa độ bán kính $R = 2$:
$$ \begin{cases} \Delta u = 0 & (r < 2, 0 \le \theta < 2\pi) \\ u(2, \theta) = 3\cos\theta + 4\sin(2\theta) & (0 \le \theta < 2\pi) \end{cases} $$

> [!hint]- Hướng dẫn
> 1. Nghiệm Laplace tổng quát bị chặn trong hình tròn bán kính $R$:
>    $$ u(r, \theta) = \frac{a_0}{2} + \sum_{n=1}^\infty \left(\frac{r}{R}\right)^n (a_n \cos(n\theta) + b_n \sin(n\theta)) $$
> 2. Với $R = 2$, tại biên $r = 2$:
>    $$ u(2, \theta) = \frac{a_0}{2} + \sum_{n=1}^\infty (a_n \cos(n\theta) + b_n \sin(n\theta)) = 3\cos\theta + 4\sin(2\theta) $$
> 3. Đồng nhất hệ số:
>    - $a_1 = 3$, $b_2 = 4$.
>    - Các hệ số khác bằng 0.
> 4. Nghiệm tường minh:
>    $$ u(r, \theta) = 3 \left(\frac{r}{2}\right) \cos\theta + 4 \left(\frac{r}{2}\right)^2 \sin(2\theta) = \frac{3}{2} r\cos\theta + r^2 \sin(2\theta) $$
> 5. Viết lại sang tọa độ Descartes ($x = r\cos\theta, y = r\sin\theta, r^2\sin(2\theta) = 2xy$):
>    $$ u(x, y) = \frac{3}{2} x + 2xy $$
>
---

---

## 2B. BÀI TẬP MỞ RỘNG (EVANS, STRAUSS & BERKELEY)

### Bài 6 (⭐⭐⭐ — Strauss): Công thức D'Alembert cho phương trình sóng 1D
**Đề bài**: Giải bài toán Cauchy cho phương trình truyền sóng $u_{tt} = c^2 u_{xx}$ ($x \in \mathbb{R}, t > 0$) với $u(x, 0) = \sin x$ và $u_t(x, 0) = \cos x$.

> [!hint]- Hướng dẫn
> 1. Áp dụng công thức D'Alembert: $u(x, t) = \frac{1}{2}[\phi(x+ct) + \phi(x-ct)] + \frac{1}{2c}\int_{x-ct}^{x+ct} \psi(s)\,ds$.
> 2. Thay $\phi(x) = \sin x, \psi(x) = \cos x$:
>    $u(x, t) = \frac{\sin(x+ct)+\sin(x-ct)}{2} + \frac{\sin(x+ct)-\sin(x-ct)}{2c} = \sin x \cos(ct) + \frac{1}{c}\cos x \sin(ct)$.

### Bài 7 (⭐⭐⭐ — Evans / Strauss): Phương pháp Năng lượng chứng minh tính duy nhất cho phương trình sóng
**Đề bài**: Cho $u \in C^2([0, L] \times [0, T])$ thỏa $u_{tt} - c^2 u_{xx} = 0$, điều kiện biên $u(0, t) = u(L, t) = 0$ và điều kiện đầu $u(x, 0) = u_t(x, 0) = 0$. Chứng minh $u \equiv 0$.

> [!hint]- Hướng dẫn
> 1. Xét hàm năng lượng $E(t) = \frac{1}{2}\int_0^L (u_t^2 + c^2 u_x^2)\,dx \ge 0$.
> 2. Đạo hàm theo $t$ và tích phân từng phần (số hạng biên triệt tiêu do $u_t(0, t) = u_t(L, t) = 0$):
>    $E'(t) = \int_0^L (u_t u_{tt} + c^2 u_x u_{xt})\,dx = \int_0^L u_t(u_{tt} - c^2 u_{xx})\,dx = 0$.
> 3. Do đó $E(t) = E(0) = 0 \implies u_t \equiv 0, u_x \equiv 0 \implies u \equiv \text{const} = u(0, 0) = 0$.

### Bài 8 (⭐⭐⭐ — Evans): Nguyên lý Cực đại & Tính duy nhất cho phương trình nhiệt 1D
**Đề bài**: Cho $u$ giải phương trình nhiệt $u_t - k u_{xx} = 0$ ($k > 0$) trên $[0, L] \times [0, T]$ với $u(0, t) = u(L, t) = 0$. Chứng minh $\int_0^L u(x, t)^2\,dx$ là hàm giảm theo $t$, từ đó suy ra tính duy nhất nghiệm.

> [!hint]- Hướng dẫn
> 1. Đặt $E(t) = \frac{1}{2}\int_0^L u(x, t)^2\,dx$.
> 2. $E'(t) = \int_0^L u u_t\,dx = k\int_0^L u u_{xx}\,dx = -k\int_0^L u_x^2\,dx \le 0$ (tích phân từng phần, biên bằng $0$).
> 3. Nếu $u_1, u_2$ cùng thỏa bài toán thì $w = u_1 - u_2$ có $E(0) = 0$ và $0 \le E(t) \le E(0) = 0 \implies w \equiv 0$.

### Bài 9 (⭐⭐⭐ — Strauss): Tách biến giải phương trình Laplace trên hình chữ nhật / đĩa tròn
**Đề bài**: Giải phương trình Laplace $\Delta u = u_{rr} + \frac{1}{r}u_r + \frac{1}{r^2}u_{\theta\theta} = 0$ trong đĩa đơn vị $r < 1$ với điều kiện biên $u(1, \theta) = 3 + 2\cos\theta - 5\sin(2\theta)$.

> [!hint]- Hướng dẫn
> 1. Nghiệm điều hòa bị chặn trong đĩa đơn vị có dạng chuỗi Fourier: $u(r, \theta) = a_0 + \sum_{n=1}^\infty r^n (a_n \cos n\theta + b_n \sin n\theta)$.
> 2. Đồng nhất hệ số tại $r = 1$: $a_0 = 3, a_1 = 2, b_2 = -5$, các hệ số khác bằng $0$.
> 3. **Nghiệm duy nhất**: $u(r, \theta) = 3 + 2r\cos\theta - 5r^2\sin(2\theta)$ (hay $u(x, y) = 3 + 2x - 10xy$).

### Bài 10 (⭐⭐⭐⭐ — Evans): Phương pháp Đặc trưng giải PDE vận chuyển phi tuyến (Phương trình Burgers)
**Đề bài**: Dùng phương pháp đường đặc trưng giải phương trình vận chuyển $u_t + c u_x + \lambda u = 0$ với $u(x, 0) = g(x)$ ($c, \lambda \in \mathbb{R}$), và giải thích hiện tượng tạo sóng sốc (shock) ở phương trình Burgers $u_t + u u_x = 0$.

> [!hint]- Hướng dẫn
> 1. Dọc đường đặc trưng $x(t) = x_0 + ct$: $\frac{d}{dt}u(x(t), t) = -\lambda u \implies u(x(t), t) = g(x_0)e^{-\lambda t}$.
> 2. Thế $x_0 = x - ct$: $u(x, t) = e^{-\lambda t} g(x - ct)$.
> 3. Với Burgers $u_t + u u_x = 0$, $u$ không đổi dọc đường thẳng $x = x_0 + g(x_0)t$. Nếu $g'(x_0) < 0$ tại điểm nào đó, các đường đặc trưng sẽ cắt nhau tại thời điểm sớm nhất $t^* = \frac{-1}{\min g'(x_0)}$, tạo ra sóng sốc (gián đoạn).

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Dạng bài tập | Công cụ lý thuyết cốt lõi | Kỹ năng biến đổi đại số |
|--------------|---------------------------|-------------------------|
| **Truyền nhiệt 1D hữu hạn** | Tách biến Fourier $u = X(x)T(t)$ | Tìm nghiệm riêng hàm sin/cos, hệ số tắt dần theo hàm mũ $e^{-\lambda_n t}$ |
| **Sóng 1D hữu hạn** | Tách biến $u = X(x)T(t)$ | Nghiệm dao động tuần hoàn điều hòa $\cos(\omega_n t), \sin(\omega_n t)$ |
| **Sóng 1D vô hạn** | Công thức d'Alembert | Xác định miền phụ thuộc $[x-ct, x+ct]$ |
| **Laplace 2D đĩa tròn** | Tách biến trong tọa độ cực | Nghiệm điều hòa đa thức $r^n \cos(n\theta), r^n \sin(n\theta)$ |
| **Laplace 2D hình chữ nhật** | Chuỗi Fourier hai phía | Đưa về hàm hyperbolic $\sinh(ny), \cosh(ny)$ |
| **Tính duy nhất nghiệm** | Phương pháp năng lượng $E(t)$ | Lấy đạo hàm theo thời gian, tích phân từng phần Green |

---

## 4. TIẾN ĐỘ THỰC HÀNH (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 5 | | | | | | |

---

## 5. PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | | | |
| 2 | | | |

---

## 6. MẪU BÀI GIẢI OLP CHUẨN MỰC

> **Bài toán**: Cho hàm $u(x, y)$ điều hòa trên hình đĩa đóng $\overline{D} = \{ (x, y) \in \mathbb{R}^2 : x^2 + y^2 \le 4 \}$ thỏa mãn $u(x, y) = x^2 - y^2 + 2x$ trên đường tròn biên $x^2 + y^2 = 4$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của $u$ trên $\overline{D}$, và tính giá trị $u(0, 0)$.
> 
> **Lời giải**:
> 1. **Tính giá trị tại tâm $u(0, 0)$ qua Tính chất Giá trị Trung bình**:
>    Do $u$ là hàm điều hòa trên hình đĩa $B(0, 2)$, theo định lý giá trị trung bình Gauss:
>    $$ u(0, 0) = \frac{1}{2\pi} \int_0^{2\pi} u(2\cos\theta, 2\sin\theta) d\theta $$
>    Trên biên $r = 2$: $x = 2\cos\theta, y = 2\sin\theta$.
>    $$ u(2\cos\theta, 2\sin\theta) = 4\cos^2\theta - 4\sin^2\theta + 4\cos\theta = 4\cos(2\theta) + 4\cos\theta $$
>    Tính tích phân:
>    $$ u(0, 0) = \frac{1}{2\pi} \int_0^{2\pi} (4\cos(2\theta) + 4\cos\theta) d\theta = 0 $$
> 
> 2. **Tìm Giá trị Lớn nhất và Nhỏ nhất qua Nguyên lý Cực đại**:
>    Theo nguyên lý cực đại của hàm điều hòa, $\max_{\overline{D}} u$ và $\min_{\overline{D}} u$ đều đạt được trên đường tròn biên $x^2 + y^2 = 4$.
>    Xét hàm trên biên: $g(\theta) = 4\cos(2\theta) + 4\cos\theta$ với $\theta \in [0, 2\pi)$.
>    Viết lại theo $t = \cos\theta \in [-1, 1]$:
>    $$ \cos(2\theta) = 2\cos^2\theta - 1 = 2t^2 - 1 $$
>    $$ h(t) = 4(2t^2 - 1) + 4t = 8t^2 + 4t - 4 = 4(2t^2 + t - 1) $$
>    Khảo sát hàm bậc hai $h(t)$ trên đoạn $[-1, 1]$:
>    - Đỉnh parabol: $t = -\frac{4}{2(8)} = -\frac{1}{4} \in [-1, 1]$.
>      $$ h\left(-\frac{1}{4}\right) = 8\left(\frac{1}{16}\right) + 4\left(-\frac{1}{4}\right) - 4 = \frac{1}{2} - 1 - 4 = -\frac{9}{2} $$
>    - Tại hai đầu mút:
>      $$ h(-1) = 8(1) - 4 - 4 = 0 $$
>      $$ h(1) = 8(1) + 4(1) - 4 = 8 $$
> 3. **Kết luận**:
>    - Giá trị lớn nhất: $\max_{\overline{D}} u = 8$ (đạt tại điểm $(2, 0)$).
>    - Giá trị nhỏ nhất: $\min_{\overline{D}} u = -\frac{9}{2}$ (đạt tại hai điểm có hoành độ $x = 2(-1/4) = -1/2$).
>    - Giá trị tại tâm: $u(0, 0) = 0$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-PDE-Basics]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]