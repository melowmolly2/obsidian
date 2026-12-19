---
title: "[Pattern-Ex] Phương Trình Vi Phân Tuyến Tính - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/ptvp
aliases:
  - "[Pattern-Ex] Linear ODE"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Linear-ODE]]"
  - "[[Pattern-GT-Differential-Inequality]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
priority: core
study_status: todo
---

# 🎯 PHƯƠNG TRÌNH VI PHÂN TUYẾN TÍNH - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài PTVP cấp hai hệ số hằng số / Euler-Cauchy / Biến thiên hằng số / Hệ vi phân trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 1 | PTVP tuyến tính cấp hai dao động điều hòa $y'' + 4y = 0$ | *(Chưa có PDF: `Giải tích tuần 1 (PTVP).pdf`)* | 3 | ⭐⭐ | | | Cặp nghiệm thuần nhất $\cos 2x, \sin 2x$ |
| 2 | GT 2026 Tuần 2 | Phương pháp hệ số bất định có cộng hưởng $y'' - 3y' + 2y = e^{2x}$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf#page=6\|Giải tích tuần 2 (Đạo hàm).pdf]] | 6 | ⭐⭐⭐ | | | Nhân thêm $x^s$ ($s = 1$) |
| 3 | GT 2026 Tuần 1 | Phương trình Euler-Cauchy $x^2 y'' + 3x y' + y = \frac{1}{x}$ | *(Chưa có PDF: `Giải tích tuần 1 (PTVP).pdf`)* | 5 | ⭐⭐⭐ | | | Đổi biến $x = e^t$, $x^2 y'' = z'' - z'$ |
| 4 | Kỷ yếu 2023 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=14\|OTSV2023_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Hệ PTVP khối Jordan, $e^{At} = e^{\lambda t}(I + Nt)$ |
| 5 | Kỷ yếu 2022 | GT Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=22\|OTSV2022_Ky_yeu.pdf]] | 22 | ⭐⭐⭐ | | | Biến thiên hằng số $y'' + y = \sec x$ |
| 6 | Kỷ yếu 2019 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=12\|OTSV2019_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Ổn định nghiệm tiệm cận qua giá trị riêng âm |
| 7 | Kỷ yếu 2018 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=14\|OTSV2018_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Công thức Liouville-Abel cho Wronskian |
| 8 | `Tai Lieu Giai Tich.pdf` | Cặp nghiệm cơ bản của phương trình biến thiên hệ số | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=60\|Tai Lieu Giai Tich.pdf]] | 60 | ⭐⭐⭐ | | | Tìm $y_2$ khi biết $y_1$ qua Wronskian |
| 9 | Đề thi OLP Tuyển chọn | Hệ PTVP dao động ghép đôi $\mathbf{x}' = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\mathbf{x}$ | Tuyển chọn OLP | - | ⭐⭐ | | | Ma trận quay trực giao $e^{At}$ |
| 10 | Đề thi OLP Nâng cao | Khử vế phải không sơ cấp cấp ba $y''' + y' = \sec x$ qua biến thiên hằng số | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Cramer cấp 3 cho Wronskian |
| 11 | Berkeley | Hệ nghiệm cơ bản và Công thức Abel cho Wronskian | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam | Phương trình dao động điều hòa tắt dần và tính bị chặn nghiệm | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Berkeley | Nghiệm tuần hoàn duy nhất của $y' + a y = f(t)$ ($a \ne 0$) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2016 | Tính giới hạn $\lim_{t \to \infty} y(t)$ từ $y'' + 2y' + y = f(t)$ khi $f(t) \to L$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam 1994 / Berkeley | Định lý tách nghiệm Sturm (Sturm Separation Theorem) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: PTVP Tuyến Tính Cấp Hai Thuần Nhất (GT 2026 Tuần 1)
**Đề bài**: Giải bài toán Cauchy $y'' + 4y = 0$ thỏa mãn điều kiện ban đầu $y(0) = 1, y'(0) = 0$.

> [!hint]- Hướng dẫn
> 1. Xét phương trình đặc trưng: $r^2 + 4 = 0 \iff r = \pm 2i$.
> 2. Cặp nghiệm thực độc lập tuyến tính tương ứng:
>    $$ y_1(x) = \cos(2x), \qquad y_2(x) = \sin(2x) $$
> 3. Nghiệm tổng quát của phương trình thuần nhất:
>    $$ y(x) = C_1 \cos(2x) + C_2 \sin(2x) $$
> 4. Tính đạo hàm cấp một:
>    $$ y'(x) = -2 C_1 \sin(2x) + 2 C_2 \cos(2x) $$
> 5. Thay điều kiện ban đầu tại $x = 0$:
>    $$ \begin{cases} y(0) = C_1 \cdot 1 + C_2 \cdot 0 = 1 \implies C_1 = 1 \\ y'(0) = -2C_1 \cdot 0 + 2C_2 \cdot 1 = 0 \implies C_2 = 0 \end{cases} $$
> 6. **Kết luận**: $y(x) = \cos(2x)$.
>
---

### Bài 2: Hiện Tượng Cộng Hưởng Trong Hệ Số Bất Định (GT 2026 Tuần 2)
**Đề bài**: Tìm nghiệm tổng quát của phương trình $y'' - 3y' + 2y = e^{2x}$.

> [!hint]- Hướng dẫn
> 1. Phương trình thuần nhất tương ứng: $y'' - 3y' + 2y = 0$.
>    Phương trình đặc trưng: $r^2 - 3r + 2 = 0 \iff r_1 = 1, r_2 = 2$.
>    Nghiệm tổng quát thuần nhất: $y_h(x) = C_1 e^x + C_2 e^{2x}$.
> 2. Xét vế phải $f(x) = e^{2x}$.
>    Số mũ đặc trưng là $\gamma = 2$. Nhận thấy $\gamma = 2$ trùng với nghiệm đơn của phương trình đặc trưng ($s = 1$).
> 3. Do đó nghiệm riêng có dạng:
>    $$ y_p(x) = A x e^{2x} $$
> 4. Tính các đạo hàm:
>    $$ y_p'(x) = A(1 + 2x)e^{2x}, \qquad y_p''(x) = A(4 + 4x)e^{2x} $$
> 5. Thay vào phương trình:
>    $$ A(4 + 4x)e^{2x} - 3A(1 + 2x)e^{2x} + 2A x e^{2x} = e^{2x} $$
>    $$ \iff A[(4 - 3) + (4 - 6 + 2)x]e^{2x} = e^{2x} \iff A e^{2x} = e^{2x} \implies A = 1 $$
> 6. Nghiệm riêng là $y_p(x) = x e^{2x}$.
> 7. **Kết luận**: $y(x) = C_1 e^x + C_2 e^{2x} + x e^{2x}$ với $C_1, C_2 \in \mathbb{R}$.
>
---

### Bài 3: Phương Trình Euler-Cauchy Cấp Hai (GT 2026 Tuần 1)
**Đề bài**: Giải phương trình vi phân $x^2 y'' + 3x y' + y = \frac{1}{x}$ ($x > 0$).

> [!hint]- Hướng dẫn
> 1. Thực hiện phép đổi biến số: Đặt $x = e^t \iff t = \ln x$. Đặt $y(x) = z(t)$.
> 2. Chuyển đổi các đạo hàm:
>    $$ x y' = z', \qquad x^2 y'' = z'' - z' $$
> 3. Thay vào phương trình:
>    $$ (z'' - z') + 3z' + z = e^{-t} \iff z'' + 2z' + z = e^{-t} $$
> 4. Giải phương trình thuần nhất cho $z(t)$:
>    Phương trình đặc trưng: $r^2 + 2r + 1 = 0 \iff (r + 1)^2 = 0 \implies r = -1$ (nghiệm bội 2).
>    Do đó: $z_h(t) = (C_1 + C_2 t)e^{-t}$.
> 5. Tìm nghiệm riêng $z_p(t)$:
>    Vế phải là $e^{-t}$, ứng với số mũ $\gamma = -1$.
>    Vì $\gamma = -1$ là nghiệm bội 2 của phương trình đặc trưng ($s = 2$), nghiệm riêng có dạng:
>    $$ z_p(t) = A t^2 e^{-t} $$
>    Tính đạo hàm và thế vào:
>    $$ z_p'(t) = A(2t - t^2)e^{-t}, \qquad z_p''(t) = A(t^2 - 4t + 2)e^{-t} $$
>    $$ z_p'' + 2z_p' + z_p = A(t^2 - 4t + 2 + 4t - 2t^2 + t^2)e^{-t} = 2A e^{-t} = e^{-t} \implies A = \frac{1}{2} $$
>    Suy ra $z_p(t) = \frac{1}{2} t^2 e^{-t}$.
> 6. Nghiệm tổng quát theo biến $t$:
>    $$ z(t) = \left( C_1 + C_2 t + \frac{1}{2} t^2 \right) e^{-t} $$
> 7. Chuyển về biến $x = e^t \implies t = \ln x, e^{-t} = \frac{1}{x}$:
>    $$ y(x) = \frac{1}{x} \left( C_1 + C_2 \ln x + \frac{1}{2} (\ln x)^2 \right) $$
> 8. **Kết luận**: $y(x) = \frac{1}{x} \left( C_1 + C_2 \ln x + \frac{1}{2} \ln^2 x \right)$.
>
---

### Bài 4: Hệ PTVP Tuyến Tính Có Khối Jordan (Kỷ yếu 2023 GT Bảng A C1)
**Đề bài**: Giải hệ phương trình vi phân $\mathbf{x}'(t) = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix} \mathbf{x}(t)$ với điều kiện ban đầu $\mathbf{x}(0) = \begin{pmatrix} 1 \\ 3 \end{pmatrix}$.

> [!hint]- Hướng dẫn
> 1. Ma trận hệ số là một khối Jordan cấp 2: $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$.
> 2. Phân tích ma trận thành tổng: $A = 2I + N$, với $I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ và $N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$.
> 3. Nhận xét rằng $N$ là ma trận lũy linh bậc 2: $N^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = O$.
>    Hơn nữa, $2I$ và $N$ giao hoán với nhau: $(2I)N = N(2I)$.
> 4. Tính hàm mũ ma trận $e^{At}$:
>    $$ e^{At} = e^{(2It + Nt)} = e^{2It} e^{Nt} = (e^{2t} I) (I + Nt + \frac{N^2 t^2}{2!} + \dots) = e^{2t} (I + Nt) $$
>    $$ e^{At} = e^{2t} \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} e^{2t} & t e^{2t} \\ 0 & e^{2t} \end{pmatrix} $$
> 5. Nghiệm của bài toán Cauchy:
>    $$ \mathbf{x}(t) = e^{At} \mathbf{x}(0) = \begin{pmatrix} e^{2t} & t e^{2t} \\ 0 & e^{2t} \end{pmatrix} \begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} e^{2t} + 3t e^{2t} \\ 3e^{2t} \end{pmatrix} $$
> 6. **Kết luận**: $\begin{cases} x_1(t) = (1 + 3t)e^{2t} \\ x_2(t) = 3e^{2t} \end{cases}$.
>
---

### Bài 5: Phương Pháp Biến Thiên Hằng Số Lagrange (Kỷ yếu 2022 GT Bảng B C1)
**Đề bài**: Giải phương trình vi phân $y'' + y = \sec x$ trên khoảng $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

> [!hint]- Hướng dẫn
> 1. Phương trình thuần nhất: $y'' + y = 0 \implies r^2 + 1 = 0 \implies r = \pm i$.
>    Hệ nghiệm cơ bản: $y_1(x) = \cos x, y_2(x) = \sin x$.
> 2. Tính định thức Wronskian:
>    $$ W(x) = \det \begin{pmatrix} \cos x & \sin x \\ -\sin x & \cos x \end{pmatrix} = \cos^2 x + \sin^2 x = 1 $$
> 3. Vế phải: $f(x) = \sec x = \frac{1}{\cos x}$.
> 4. Tìm nghiệm riêng $y_p(x) = u_1(x) y_1(x) + u_2(x) y_2(x)$ theo công thức Lagrange:
>    $$ u_1'(x) = -\frac{y_2(x) f(x)}{W(x)} = -\sin x \sec x = -\tan x $$
>    $$ u_2'(x) = \frac{y_1(x) f(x)}{W(x)} = \cos x \sec x = 1 $$
> 5. Lấy nguyên hàm:
>    $$ u_1(x) = \int (-\tan x) dx = \ln(\cos x) \quad (\text{vì } \cos x > 0 \text{ trên } (-\pi/2, \pi/2)) $$
>    $$ u_2(x) = \int 1 \, dx = x $$
> 6. Nghiệm riêng:
>    $$ y_p(x) = \cos x \ln(\cos x) + x \sin x $$
> 7. **Kết luận**: $y(x) = C_1 \cos x + C_2 \sin x + \cos x \ln(\cos x) + x \sin x$ với $C_1, C_2 \in \mathbb{R}$.
>
---

### Bài 6: Tiêu Chuẩn Ổn Định Tiệm Cận (Kỷ yếu 2019 GT Bảng A C2)
**Đề bài**: Xét tính ổn định của điểm cân bằng gốc tọa độ của hệ phương trình vi phân:
$$ \mathbf{x}'(t) = \begin{pmatrix} -1 & 2 \\ 0 & -3 \end{pmatrix} \mathbf{x}(t) $$

> [!hint]- Hướng dẫn
> 1. Ma trận hệ số là ma trận tam giác trên $A = \begin{pmatrix} -1 & 2 \\ 0 & -3 \end{pmatrix}$.
> 2. Giá trị riêng của ma trận tam giác chính là các phần tử trên đường chéo chính:
>    $$ \lambda_1 = -1, \qquad \lambda_2 = -3 $$
> 3. Nhận xét về phần thực của các giá trị riêng:
>    $$ \text{Re}(\lambda_1) = -1 < 0, \qquad \text{Re}(\lambda_2) = -3 < 0 $$
> 4. Cả hai giá trị riêng đều có phần thực âm ngặt.
> 5. Theo Định lý Ổn định Tiệm cận Lyapunov cho hệ tuyến tính:
>    - Nghiệm tổng quát $\mathbf{x}(t)$ được biểu diễn dưới dạng tổ hợp tuyến tính của $e^{-t} \mathbf{v}_1$ và $e^{-3t} \mathbf{v}_2$.
>    - Khi $t \to +\infty$, ta có $\lim_{t \to +\infty} e^{-t} = 0$ và $\lim_{t \to +\infty} e^{-3t} = 0$.
>    - Do đó $\lim_{t \to +\infty} \mathbf{x}(t) = \mathbf{0}$ với mọi điều kiện ban đầu $\mathbf{x}(0)$.
> 6. **Kết luận**: Điểm cân bằng gốc tọa độ $\mathbf{x} = \mathbf{0}$ là **ổn định tiệm cận (asymptotically stable)**.
>
---

### Bài 7: Định Lý Liouville-Abel Cho Wronskian (Kỷ yếu 2018 GT Bảng B C2)
**Đề bài**: Cho $y_1, y_2$ là hai nghiệm độc lập tuyến tính của phương trình $y'' + p(x)y' + q(x)y = 0$ trên $(a, b)$. Chứng minh rằng định thức Wronskian $W(x) = y_1 y_2' - y_1' y_2$ thỏa mãn công thức Abel:
$$ W(x) = W(x_0) \exp\left( -\int_{x_0}^x p(t) dt \right) $$

> [!hint]- Hướng dẫn
> 1. Tính đạo hàm của Wronskian:
>    $$ W'(x) = (y_1 y_2' - y_1' y_2)' = y_1' y_2' + y_1 y_2'' - (y_1'' y_2 + y_1' y_2') = y_1 y_2'' - y_1'' y_2 $$
> 2. Vì $y_1, y_2$ thỏa mãn phương trình vi phân:
>    $$ y_1'' = -p(x) y_1' - q(x) y_1, \qquad y_2'' = -p(x) y_2' - q(x) y_2 $$
> 3. Thay vào biểu thức $W'(x)$:
>    $$ W'(x) = y_1 [-p(x) y_2' - q(x) y_2] - [-p(x) y_1' - q(x) y_1] y_2 $$
>    $$ = -p(x)(y_1 y_2' - y_1' y_2) - q(x)(y_1 y_2 - y_1 y_2) = -p(x) W(x) $$
> 4. Ta thu được PTVP tuyến tính cấp 1 tách biến cho $W(x)$:
>    $$ \frac{dW}{W} = -p(x) dx $$
> 5. Tích phân hai vế từ $x_0$ đến $x$:
>    $$ \ln\left| \frac{W(x)}{W(x_0)} \right| = -\int_{x_0}^x p(t) dt \implies W(x) = W(x_0) \exp\left( -\int_{x_0}^x p(t) dt \right) $$
> 6. **Kết luận**: Công thức Liouville-Abel được chứng minh hoàn tất.
>
---

### Bài 8: Tìm Nghiệm Thứ Hai Qua Wronskian (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Cho phương trình vi phân $x^2 y'' - 2x y' + 2y = 0$ ($x > 0$). Biết một nghiệm là $y_1(x) = x$. Tìm nghiệm độc lập tuyến tính thứ hai $y_2(x)$.

> [!hint]- Hướng dẫn
> 1. Đưa phương trình về dạng chuẩn tắc ($y'' + p(x)y' + q(x)y = 0$):
>    $$ y'' - \frac{2}{x} y' + \frac{2}{x^2} y = 0 \implies p(x) = -\frac{2}{x} $$
> 2. Tính Wronskian theo công thức Liouville-Abel:
>    $$ W(x) = C \exp\left( -\int \left(-\frac{2}{x}\right) dx \right) = C \exp(2\ln x) = C x^2 $$
>    Chọn hằng số $C = 1 \implies W(x) = x^2$.
> 3. Biểu diễn định thức Wronskian theo định nghĩa:
>    $$ W(x) = y_1 y_2' - y_1' y_2 = x y_2' - (1) y_2 = x^2 $$
> 4. Chia hai vế cho $x^2$:
>    $$ \frac{x y_2' - y_2}{x^2} = 1 \iff \frac{d}{dx} \left( \frac{y_2}{x} \right) = 1 $$
> 5. Tích phân hai vế:
>    $$ \frac{y_2}{x} = x \implies y_2(x) = x^2 $$
> 6. Kiểm tra tính độc lập tuyến tính:
>    $$ \frac{y_2(x)}{y_1(x)} = \frac{x^2}{x} = x \neq \text{const} $$
>    Vậy $y_2(x) = x^2$ độc lập tuyến tính với $y_1(x) = x$.
> 7. **Kết luận**: Cặp nghiệm cơ bản là $y_1(x) = x, y_2(x) = x^2$.
>
---

### Bài 9: Hàm Mũ Ma Trận Của Hệ Dao Động (Đề thi OLP Tuyển chọn)
**Đề bài**: Giải hệ vi phân $\mathbf{x}'(t) = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \mathbf{x}(t)$ với $\mathbf{x}(0) = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$.

> [!hint]- Hướng dẫn
> 1. Đặt $J = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$.
> 2. Tính các lũy thừa của $J$:
>    $$ J^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I, \quad J^3 = -J, \quad J^4 = I, \quad \dots $$
> 3. Tính hàm mũ ma trận $e^{Jt}$ bằng khai triển chuỗi lũy thừa:
>    $$ e^{Jt} = \sum_{k=0}^\infty \frac{t^k}{k!} J^k = \left( 1 - \frac{t^2}{2!} + \frac{t^4}{4!} - \dots \right) I + \left( t - \frac{t^3}{3!} + \frac{t^5}{5!} - \dots \right) J $$
>    $$ e^{Jt} = \cos t \cdot I + \sin t \cdot J = \begin{pmatrix} \cos t & \sin t \\ -\sin t & \cos t \end{pmatrix} $$
> 4. Đây chính là ma trận quay một góc $-t$ trong mặt phẳng pha.
> 5. Nghiệm của bài toán Cauchy:
>    $$ \mathbf{x}(t) = e^{Jt} \mathbf{x}(0) = \begin{pmatrix} \cos t & \sin t \\ -\sin t & \cos t \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} \cos t \\ -\sin t \end{pmatrix} $$
> 6. **Kết luận**: $x_1(t) = \cos t, x_2(t) = -\sin t$.
>
---

### Bài 10: Biến Thiên Hằng Số Cho PTVP Tuyến Tính Cấp Ba (Đề thi OLP Nâng cao)
**Đề bài**: Giải phương trình vi phân $y''' + y' = \sec x$ trên $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

> [!hint]- Hướng dẫn
> 1. Phương trình thuần nhất: $y''' + y' = 0 \implies r(r^2 + 1) = 0 \implies r = 0, \pm i$.
>    Hệ nghiệm cơ bản: $y_1(x) = 1, y_2(x) = \cos x, y_3(x) = \sin x$.
> 2. Tính định thức Wronskian cấp ba:
>    $$ W(x) = \det \begin{pmatrix} 1 & \cos x & \sin x \\ 0 & -\sin x & \cos x \\ 0 & -\cos x & -\sin x \end{pmatrix} = 1 \cdot (\sin^2 x + \cos^2 x) = 1 $$
> 3. Áp dụng hệ thức Lagrange tìm $u_1', u_2', u_3'$:
>    $$ \begin{pmatrix} 1 & \cos x & \sin x \\ 0 & -\sin x & \cos x \\ 0 & -\cos x & -\sin x \end{pmatrix} \begin{pmatrix} u_1' \\ u_2' \\ u_3' \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ \sec x \end{pmatrix} $$
> 4. Giải hệ bằng quy tắc Cramer:
>    - $u_1'(x) = \frac{W_1(x)}{W(x)} = \det \begin{pmatrix} 0 & \cos x & \sin x \\ 0 & -\sin x & \cos x \\ \sec x & -\cos x & -\sin x \end{pmatrix} = \sec x (\cos^2 x + \sin^2 x) = \sec x$.
>    - $u_2'(x) = \frac{W_2(x)}{W(x)} = \det \begin{pmatrix} 1 & 0 & \sin x \\ 0 & 0 & \cos x \\ 0 & \sec x & -\sin x \end{pmatrix} = 1 \cdot (-\cos x \sec x) = -1$.
>    - $u_3'(x) = \frac{W_3(x)}{W(x)} = \det \begin{pmatrix} 1 & \cos x & 0 \\ 0 & -\sin x & 0 \\ 0 & -\cos x & \sec x \end{pmatrix} = 1 \cdot (-\sin x \sec x) = -\tan x$.
> 5. Tích phân tìm $u_1, u_2, u_3$:
>    $$ u_1(x) = \int \sec x dx = \ln|\sec x + \tan x| $$
>    $$ u_2(x) = \int -1 dx = -x $$
>    $$ u_3(x) = \int -\tan x dx = \ln(\cos x) $$
> 6. Nghiệm riêng:
>    $$ y_p(x) = u_1 y_1 + u_2 y_2 + u_3 y_3 = \ln|\sec x + \tan x| - x \cos x + \sin x \ln(\cos x) $$
> 7. **Kết luận**: $y(x) = C_1 + C_2 \cos x + C_3 \sin x + \ln|\sec x + \tan x| - x \cos x + \sin x \ln(\cos x)$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (CODDINGTON–LEVINSON, BERKELEY, PUTNAM & IMC)

### Bài 11 (⭐⭐⭐ — Berkeley): Hệ nghiệm cơ bản và Công thức Abel cho Wronskian
**Đề bài**: Cho $y_1, y_2$ là hai nghiệm của $y'' + p(x)y' + q(x)y = 0$ trên $(a, b)$. (a) Chứng minh $W(x) = y_1 y_2' - y_1' y_2$ thỏa $W'(x) + p(x)W(x) = 0$, suy ra $W(x) = W(x_0) \exp\left(-\int_{x_0}^x p(t)\,dt\right)$. (b) Biết $y_1(x) = x$ là một nghiệm của $x^2 y'' - x(x+2)y' + (x+2)y = 0$ ($x > 0$), tìm nghiệm tổng quát.

> [!hint]- Hướng dẫn
> 1. (a) Lấy đạo hàm: $W' = y_1 y_2'' - y_1'' y_2 = y_1(-p y_2' - q y_2) - (-p y_1' - q y_1)y_2 = -p(y_1 y_2' - y_1' y_2) = -p W$. Giải ODE bậc 1 cho công thức Abel.
> 2. (b) Chuẩn hóa $y'' - \left(1 + \frac{2}{x}\right)y' + \frac{x+2}{x^2}y = 0$, nên $p(x) = -1 - \frac{2}{x} \implies W(x) = C x^2 e^x$.
> 3. Từ $x y_2' - y_2 = x^2 e^x \implies \left(\frac{y_2}{x}\right)' = e^x \implies y_2 = x e^x$. Nghiệm tổng quát: $y(x) = C_1 x + C_2 x e^x$.

### Bài 12 (⭐⭐⭐ — Putnam): Phương trình dao động điều hòa tắt dần và tính bị chặn nghiệm
**Đề bài**: Cho $y(t)$ là nghiệm của $y'' + a(t) y' + y = 0$ trên $[0, \infty)$ với $a(t) \ge 0$ liên tục. Chứng minh $y(t)$ và $y'(t)$ đều bị chặn trên $[0, \infty)$.

> [!hint]- Hướng dẫn
> 1. Xét hàm năng lượng Lyapunov $E(t) = \frac{1}{2}\left(y(t)^2 + y'(t)^2\right)$.
> 2. Lấy đạo hàm: $E'(t) = y y' + y' y'' = y'(y + y'') = -a(t)(y'(t))^2 \le 0$.
> 3. Do đó $E(t) \le E(0)$ với mọi $t \ge 0$, suy ra $|y(t)| \le \sqrt{2E(0)}$ và $|y'(t)| \le \sqrt{2E(0)}$.

### Bài 13 (⭐⭐⭐⭐ — Berkeley): Nghiệm tuần hoàn duy nhất của $y' + a y = f(t)$ ($a \ne 0$)
**Đề bài**: Cho $a \ne 0$ và $f: \mathbb{R} \to \mathbb{R}$ liên tục, tuần hoàn chu kỳ $T > 0$. Chứng minh phương trình $y' + a y = f(t)$ có duy nhất một nghiệm tuần hoàn chu kỳ $T$ và viết công thức tường minh của nó.

> [!hint]- Hướng dẫn
> 1. Nghiệm tổng quát là $y(t) = e^{-at}\left(y(0) + \int_0^t e^{as} f(s)\,ds\right)$.
> 2. Điều kiện tuần hoàn $y(T) = y(0)$ (vì $f$ tuần hoàn $T$, điều kiện này tương đương $y(t+T) \equiv y(t)$ theo tính duy nhất nghiệm Cauchy) cho:
> $$y(0) = e^{-aT}\left(y(0) + \int_0^T e^{as} f(s)\,ds\right) \iff y(0) = \frac{1}{e^{aT} - 1} \int_0^T e^{as} f(s)\,ds.$$
> 3. Vì $a \ne 0$ nên $e^{aT} - 1 \ne 0$, giá trị $y(0)$ xác định duy nhất.

### Bài 14 (⭐⭐⭐⭐ — IMC 2016): Tính giới hạn $\lim_{t \to \infty} y(t)$ từ $y'' + 2y' + y = f(t)$ khi $f(t) \to L$
**Đề bài**: Cho $f \in C[0, \infty)$ thỏa $\lim_{t \to \infty} f(t) = L$. Chứng minh mọi nghiệm của phương trình $y'' + 3y' + 2y = f(t)$ đều thỏa mãn $\lim_{t \to \infty} y(t) = \frac{L}{2}$.

> [!hint]- Hướng dẫn
> 1. Phương trình đặc trưng $r^2 + 3r + 2 = (r+1)(r+2) = 0$. Đặt $z = y' + y$, phương trình trở thành $z' + 2z = f(t)$.
> 2. Giải $z$: $z(t) = e^{-2t}\left(z(0) + \int_0^t e^{2s} f(s)\,ds\right)$. Dùng L'Hôpital (hoặc tách tích phân theo $\varepsilon$) cho $\frac{\int_0^t e^{2s}f(s)ds}{e^{2t}} \to \frac{L}{2}$, suy ra $z(t) \to \frac{L}{2}$.
> 3. Lặp lại y hệt cho $y' + y = z(t)$: $y(t) = e^{-t}\left(y(0) + \int_0^t e^s z(s)\,ds\right) \xrightarrow{t\to\infty} \frac{L}{2}$.

### Bài 15 (⭐⭐⭐⭐ — Putnam 1994 / Berkeley): Định lý tách nghiệm Sturm (Sturm Separation Theorem)
**Đề bài**: Cho $y_1, y_2$ là hai nghiệm độc lập tuyến tính của $y'' + p(x)y' + q(x)y = 0$. Chứng minh giữa hai không điểm liên tiếp bất kỳ của $y_1$ có đúng một không điểm của $y_2$.

> [!hint]- Hướng dẫn
> 1. Gọi $a < b$ là hai không điểm liên tiếp của $y_1$ ($y_1(a) = y_1(b) = 0$ và $y_1(x) \ne 0$ trên $(a, b)$). Vì $y_1 \not\equiv 0$, $y_1'(a)$ và $y_1'(b)$ đều khác $0$ và **trái dấu nhau**.
> 2. Theo công thức Abel, Wronskian $W(x) = y_1(x)y_2'(x) - y_1'(x)y_2(x)$ không đổi dấu trên $[a, b]$.
> 3. Tại $a$ và $b$: $W(a) = -y_1'(a)y_2(a)$ và $W(b) = -y_1'(b)y_2(b)$ cùng dấu. Vì $y_1'(a)$ và $y_1'(b)$ trái dấu, bắt buộc $y_2(a)$ và $y_2(b)$ **trái dấu** $\implies y_2$ có ít nhất $1$ không điểm trong $(a, b)$. Nếu $y_2$ có $\ge 2$ không điểm trong $(a, b)$, đổi vai trò $y_1, y_2$ suy ra $y_1$ phải có thêm không điểm trong $(a, b)$, mâu thuẫn!

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Phương pháp áp dụng chính | Kỹ năng biến đổi mấu chốt |
|---------------|---------------------------|----------------------------|
| **$a y'' + b y' + c y = 0$** | Phương trình đặc trưng | Phân loại $\Delta > 0, = 0, < 0$ |
| **$a y'' + b y' + c y = e^{\alpha x} P(x)$** | Hệ số bất định | Kiểm tra bội số $s$ của nghiệm đặc trưng $\alpha$ để nhân $x^s$ |
| **$a x^2 y'' + b x y' + c y = f(x)$** | Euler-Cauchy | Đổi biến $x = e^t$, thay $x^2 y'' = z'' - z'$ |
| **$y'' + p(x)y' + q(x)y = f(x)$ bất kỳ** | Biến thiên hằng số Lagrange | Tính Wronskian $W$, giải hệ Cramer $u_1' = -y_2 f / W, u_2' = y_1 f / W$ |
| **Biết 1 nghiệm $y_1$ của PTVP cấp 2** | Công thức Liouville-Abel | Dùng $W(x) = C e^{-\int p}$ để hạ cấp đưa về tích phân $y_2$ |
| **Hệ vi phân $\mathbf{x}' = A\mathbf{x}$** | Hàm mũ ma trận $e^{At}$ | Chéo hóa ma trận hoặc tách thành phần lũy linh $J = \lambda I + N$ |
| **Khảo sát tính ổn định** | Tiêu chuẩn Lyapunov | Xét dấu phần thực các giá trị riêng $\text{Re}(\lambda_i) < 0$ |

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
| 1 | Quên nhân $x^s$ trong hệ số bất định | Không so sánh $\alpha + i\beta$ với nghiệm của PT đặc trưng | Luôn khoanh tròn nghiệm đặc trưng và ghi rõ bội số $s$ trước khi chọn $y_p$ |
| 2 | Nhầm vi phân cấp hai của Euler-Cauchy | Viết $x^2 y'' = z''$ thay vì $z'' - z'$ | Ghi nhớ quy tắc chuỗi: $\frac{d}{dx}(\frac{1}{x}\frac{dy}{dt}) = \frac{1}{x^2}(z'' - z')$ |
| 3 | Quên chia hệ số $a(x)$ trước khi dùng Lagrange | Dùng trực tiếp $f(x)$ khi phương trình chưa ở dạng chuẩn tắc | Chia toàn bộ phương trình cho hệ số của $y^{(n)}$ trước khi áp dụng Wronskian |
| 4 | Nhầm lẫn tiệm cận ổn định và ổn định thường | Coi $\text{Re}(\lambda) \le 0$ là tiệm cận ổn định | Tiệm cận ổn định BẮT BUỘC phần thực âm ngặt $\text{Re}(\lambda) < 0$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho phương trình vi phân:
> $$ y'' - 2y' + y = \frac{e^x}{x} \qquad (x > 0) $$
> 1. Tìm nghiệm tổng quát của phương trình thuần nhất tương ứng.
> 2. Tìm nghiệm tổng quát của phương trình đã cho.
> 
> **Lời giải**:
> 1. **Giải phương trình thuần nhất $y'' - 2y' + y = 0$**:
>    - Phương trình đặc trưng:
>      $$ r^2 - 2r + 1 = 0 \iff (r - 1)^2 = 0 \implies r = 1 \text{ (nghiệm bội 2)} $$
>    - Hệ nghiệm cơ bản của phương trình thuần nhất là:
>      $$ y_1(x) = e^x, \qquad y_2(x) = x e^x $$
>    - Nghiệm tổng quát của phương trình thuần nhất:
>      $$ y_h(x) = (C_1 + C_2 x) e^x \quad (C_1, C_2 \in \mathbb{R}) $$
> 
> 2. **Tìm nghiệm riêng bằng phương pháp biến thiên hằng số Lagrange**:
>    - Tính định thức Wronskian của hệ nghiệm cơ bản:
>      $$ W(x) = \det \begin{pmatrix} e^x & x e^x \\ e^x & (1 + x)e^x \end{pmatrix} = e^x \cdot (1 + x)e^x - e^x \cdot x e^x = e^{2x} (1 + x - x) = e^{2x} \neq 0 $$
>    - Vế phải của phương trình chuẩn tắc là $f(x) = \frac{e^x}{x}$.
>    - Thiết lập hệ phương trình Lagrange để tìm các đạo hàm $u_1'(x)$ và $u_2'(x)$:
>      $$ u_1'(x) = -\frac{y_2(x) f(x)}{W(x)} = -\frac{x e^x \cdot \frac{e^x}{x}}{e^{2x}} = -\frac{e^{2x}}{e^{2x}} = -1 $$
>      $$ u_2'(x) = \frac{y_1(x) f(x)}{W(x)} = \frac{e^x \cdot \frac{e^x}{x}}{e^{2x}} = \frac{1}{x} $$
>    - Lấy nguyên hàm (chọn hằng số tích phân bằng 0):
>      $$ u_1(x) = \int -1 \, dx = -x $$
>      $$ u_2(x) = \int \frac{1}{x} \, dx = \ln x \quad (\text{do } x > 0) $$
>    - Xây dựng nghiệm riêng $y_p(x)$:
>      $$ y_p(x) = u_1(x) y_1(x) + u_2(x) y_2(x) = (-x) e^x + (\ln x)(x e^x) = (x \ln x - x) e^x $$
> 
> 3. **Nghiệm tổng quát của phương trình đã cho**:
>    - Nghiệm tổng quát là tổng của nghiệm thuần nhất và nghiệm riêng:
>      $$ y(x) = y_h(x) + y_p(x) = (C_1 + C_2 x) e^x + (x \ln x - x) e^x $$
>    - Gom số hạng tuyến tính $-x e^x$ vào hằng số $C_2 x e^x$ (đặt $C_2' = C_2 - 1$):
>      $$ y(x) = (C_1 + C_2 x + x \ln x) e^x \quad (C_1, C_2 \in \mathbb{R}) $$
> 
> **Kết luận**: Nghiệm tổng quát của phương trình là $y(x) = (C_1 + C_2 x + x \ln x) e^x$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Linear-ODE]]
- **Chuyên đề Bất đẳng thức vi phân**: [[Pattern-GT-Differential-Inequality]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🟢 Nhóm 1: Trọng tâm OLP Toán SV Việt Nam (22 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
