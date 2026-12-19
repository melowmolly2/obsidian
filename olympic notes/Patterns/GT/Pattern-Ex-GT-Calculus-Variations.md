---
title: "[Pattern-Ex] Biến Phân - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/bien-phan
aliases:
  - "[Pattern-Ex] Biến phân"
  - "[Pattern-Ex] Phép tính biến phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Calculus-Variations]]"
priority: advanced
study_status: todo
---

# 🎯 BIẾN PHÂN (CALCULUS OF VARIATIONS) - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài → Chấm điểm → Điền cột "Sai/Đúng" → Ghi chú lỗi → Review theo spaced repetition.
> **Mục tiêu**: Giải được trong 25-30 phút không tra tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Bài | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|-----|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 4 | Euler-Lagrange cơ bản | *(Chưa có PDF: `Giải tích trên lớp tuần 4 (Biến phân).pdf`)* | 3 | ⭐⭐ | | | $J[y]=\int (y'^2 + y^2)dx$ |
| 2 | GT 2026 Tuần 4 | Beltrami identity | *(Chưa có PDF: `Giải tích trên lớp tuần 4 (Biến phân).pdf`)* | 5 | ⭐⭐⭐ | | | $L$ không phụ thuộc $x$ |
| 3 | Kỷ yếu 2023 | Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=18\|OTSV2023_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Isoperimetric |
| 4 | Kỷ yếu 2022 | Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=22\|OTSV2022_Ky_yeu.pdf]] | 22 | ⭐⭐⭐ | | | Điều kiện biên tự do |
| 5 | Kỷ yếu 2019 | Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=14\|OTSV2019_Ky_yeu.pdf]] | 14 | ⭐⭐⭐⭐ | | | Brachistochrone / Geodesic |
| 6 | `Tai Lieu Giai Tich.pdf` | Chương biến phân | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=120\|Tai Lieu Giai Tich.pdf]] | 120 | ⭐⭐ | | | Các bài E-L cơ bản |
| 7 | `Ung Dung Caley - Hamilton.pdf` | Bài tập nâng cao | [[olympic notes/tong hop bai giang/pdf_sources/Ung Dung Caley - Hamilton.pdf#page=30\|Ung Dung Caley - Hamilton.pdf]] | 30 | ⭐⭐⭐⭐ | | | Second variation, Legendre-Jacobi |
| 11 | Gelfand–Fomin | Mặt tròn xoay diện tích cực tiểu (Catenoid) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Gelfand–Fomin / Berkeley | Đường trắc địa trên mặt trụ tròn | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam / Evans | Hằng số tối ưu của Bất đẳng thức Poincaré 1D | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Gelfand–Fomin | Phương trình Euler–Lagrange bậc hai cho thanh đàn hồi | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Evans | Nguyên lý Dirichlet cho phương trình Laplace | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT CHO TỪNG BÀI

### Bài 1: Euler-Lagrange cơ bản (GT 2026 Tuần 4)
**Đề bài**: Cho hàm toán $J[y] = \int_0^1 (y'(x)^2 + y(x)^2) \, dx$ xác định trên tập các hàm $y \in C^2[0,1]$ thỏa mãn điều kiện biên $y(0) = 0$, $y(1) = 1$. Tìm hàm $y(x)$ cho cực trị của $J$.

> [!hint]- Hướng dẫn
> - $L = y'^2 + y^2$, có chứa $y$ và $y'$, không chứa $x$ tường minh
> - $L_y = 2y$, $L_{y'} = 2y'$
> - E-L: $2y - \frac{d}{dx}(2y') = 0 \Rightarrow y - y'' = 0 \Rightarrow y'' - y = 0$
> - Nghiệm: $y = C_1 e^x + C_2 e^{-x}$ (hoặc $C_1 \cosh x + C_2 \sinh x$)
> - Điều kiện biên: $y(0)=0 \Rightarrow C_1 + C_2 = 0$; $y(1)=1 \Rightarrow C_1 e + C_2 e^{-1} = 1$
> - Giải hệ tìm $C_1, C_2$
>
**Kết quả**: $y(x) = \frac{\sinh x}{\sinh 1}$

### Bài 2: Beltrami Identity (GT 2026 Tuần 4)
**Đề bài**: Tìm đường cong $y = y(x)$ nối hai điểm $A(0,0)$ và $B(1,1)$ có độ dài ngắn nhất. Hàm toán độ dài là $J[y] = \int_0^1 \sqrt{1 + y'(x)^2} \, dx$ với $y(0) = 0$, $y(1) = 1$. Xác định $y(x)$ cho cực tiểu của $J$.

> [!hint]- Hướng dẫn
> - $L = \sqrt{1+y'^2}$ **không phụ thuộc $x$ và $y$** $\to$ dùng Beltrami
> - Beltrami: $L - y' L_{y'} = C$
> - $L_{y'} = \frac{y'}{\sqrt{1+y'^2}}$
> - $L - y' L_{y'} = \sqrt{1+y'^2} - \frac{y'^2}{\sqrt{1+y'^2}} = \frac{1}{\sqrt{1+y'^2}} = C$
> - $\Rightarrow \sqrt{1+y'^2} = 1/C \Rightarrow y' = \text{const} \Rightarrow y = ax + b$
> - Điều kiện biên: $y = x$
>
**Kết quả**: Đường thẳng (ngắn nhất)

### Bài 3: Isoperimetric - Kỷ yếu 2023 Bảng A C3
**Đề bài**: Cho miền kín giới hạn bởi trục $Ox$ và đường cong $y = y(x)$ ($y(x) \ge 0$) trên $[0,1]$ với $y(0) = y(1) = 0$. Chu vi của miền là $L = \int_0^1 \sqrt{1 + y'(x)^2} \, dx$ (đã cho cố định). Tìm đường cong $y(x)$ làm **tối đa** diện tích $A = \int_0^1 y(x) \, dx$ của miền đó.

> [!hint]- Hướng dẫn
> - Augmented Lagrangian: $L + \lambda M = y + \lambda \sqrt{1+y'^2}$
> - Không phụ thuộc $x$ $\to$ Beltrami: $(y + \lambda \sqrt{1+y'^2}) - y' \cdot \lambda \frac{y'}{\sqrt{1+y'^2}} = C$
> - $\Rightarrow y + \frac{\lambda}{\sqrt{1+y'^2}} = C \Rightarrow \sqrt{1+y'^2} = \frac{\lambda}{C-y}$
> - $\Rightarrow y' = \pm \sqrt{\frac{\lambda^2}{(C-y)^2} - 1}$
> - Giải ra: $(x - x_0)^2 + (y - C)^2 = \lambda^2$ (đường tròn)
> - Điều kiện biên $y(0)=y(1)=0$ $\to$ xac định $x_0, C, \lambda$
> - Ràng buộc chu vi $\to$ xác định bán kính

### Bài 4: Điều kiện biên tự do - Kỷ yếu 2022 Bảng B C2
**Đề bài**: Xét hàm toán $J[y] = \int_0^1 (y'(x)^2 - y(x)^2) \, dx$ trên tập các hàm $y \in C^2[0,1]$ thỏa mãn $y(0) = 0$ (điều kiện biên cố định tại $x=0$) và **không có điều kiện ràng buộc** tại $x=1$ (điều kiện biên tự do / natural boundary condition). Tìm hàm $y(x)$ cho cực trị của $J$ và xác định đó là cực tiểu hay cực đại.

> [!hint]- Hướng dẫn
> - $L = y'^2 - y^2$
> - E-L: $L_y - \frac{d}{dx}L_{y'} = -2y - 2y'' = 0 \Rightarrow y'' + y = 0$
> - Nghiệm: $y = C_1 \cos x + C_2 \sin x$
> - Điều kiện biên:
>   - $y(0)=0 \Rightarrow C_1 = 0 \Rightarrow y = C_2 \sin x$
>   - $y(1)$ tự do $\Rightarrow L_{y'}(1) = 2y'(1) = 0 \Rightarrow y'(1) = 0$
>   - $y'(x) = C_2 \cos x \Rightarrow y'(1) = C_2 \cos 1 = 0 \Rightarrow C_2 = 0$ (vì $\cos 1 \neq 0$)
> - Kết quả: $y \equiv 0$

### Bài 5: Brachistochrone / Geodesic - Kỷ yếu 2019 Bảng A C3
**Đề bài**: Một hạt rơi tự do từ điểm $A(0,0)$ đến điểm $B(a,b)$ với $b < 0$ dưới tác dụng của trọng lực $g$ (không ma sát). Tìm đường cong $y = y(x)$ mà hạt trượt trên đó trong **thời gian ngắn nhất**. Hàm toán thời gian là $T[y] = \int_0^a \frac{\sqrt{1 + y'(x)^2}}{\sqrt{2g|y(x)|}} \, dx$ với $y(0) = 0$, $y(a) = b$.

> [!hint]- Hướng dẫn
> - $T = \int \frac{\sqrt{1+y'^2}}{\sqrt{2g|y|}} dx$
> - $L = \sqrt{\frac{1+y'^2}{-y}}$ (không phụ thuộc $x$) $\to$ Beltrami
> - $\frac{1}{\sqrt{-y(1+y'^2)}} = C \Rightarrow y(1+y'^2) = k$
> - Parametrization: $y = k(1-\cos\theta)$, $x = k(\theta - \sin\theta)$ (xích tuyến)

### Bài 6: Các bài E-L cơ bản (Tài liệu Giải tích)
**Đề bài**: Các dạng phương trình Euler-Lagrange thường gặp trong bài tập biến phân cơ bản:

1. **Dạng chính phương + nguồn**: $J[y] = \int_a^b (y'(x)^2 + f(x) y(x)) \, dx$
   $\to$ Phương trình E-L: $y'' = \frac{1}{2} f(x)$

2. **Dao động hài / Quan tử**: $J[y] = \int_a^b (y'(x)^2 - \omega^2 y(x)^2) \, dx$
   $\to$ Phương trình E-L: $y'' + \omega^2 y = 0$

3. **Hệ số biến đổi**: $J[y] = \int_a^b x^2 y'(x)^2 \, dx$
   $\to$ Phương trình E-L: $(x^2 y')' = 0 \Rightarrow y'(x) = \frac{C}{x^2}$

4. **Brachistochrone**: $J[y] = \int_a^b \sqrt{\frac{1+y'^2}{-y}} \, dx$ (không phụ thuộc $x$)
   $\to$ Dùng Beltrami: $y(1+y'^2) = C$

5. **Catenary (Dây treo)**: $J[y] = \int_a^b y \sqrt{1+y'^2} \, dx$
   $\to$ E-L cho ra $y = C \cosh(\frac{x-x_0}{C})$

### Bài 7: Second variation, Legendre-Jacobi (Nâng cao)
**Đề bài**: Xét hàm toán $J[y] = \int_0^1 (y'(x)^2 - y(x)^2) \, dx$ với điều kiện biên $y(0) = 0$, $y(1) = 0$. Kiểm tra xem hàm $y(x) \equiv 0$ có cho **cực tiểu cục bộ** của $J$ hay không bằng cách sử dụng điều kiện cần Legendre và điều kiện đủ Jacobi (điểm liên hợp).

> [!hint]- Hướng dẫn
> - $L = y'^2 - y^2$, $P = L_{y'y'} = 2 > 0$ $\to$ thỏa Legendre cho cực tiểu
> - Phương trình Jacobi: $-(P u')' + Q u = 0$ với $Q = L_{yy} - \frac{d}{dx}L_{yy'} = -2$
> - $\Rightarrow -2u'' - 2u = 0 \Rightarrow u'' + u = 0$
> - $u(0)=0, u'(0)=1 \Rightarrow u = \sin x$
> - Điểm liên hợp: $u(x)=0$ tại $x=\pi, 2\pi...$ $\to$ không có trong $(0,1]$
> - $\Rightarrow$ **Cực tiểu cục bộ**
>
---

## 2B. BÀI TẬP MỞ RỘNG (GELFAND–FOMIN, BERKELEY, PUTNAM & EVANS)

### Bài 11 (⭐⭐⭐ — Gelfand–Fomin): Mặt tròn xoay diện tích cực tiểu (Catenoid)
**Đề bài**: Tìm hàm dương $y \in C^2[x_1, x_2]$ nối $(x_1, y_1)$ và $(x_2, y_2)$ sao cho diện tích mặt tròn xoay quanh trục $Ox$, $J[y] = 2\pi \int_{x_1}^{x_2} y\sqrt{1 + (y')^2}\,dx$, đạt cực tiểu.

> [!hint]- Hướng dẫn
> 1. Hàm Lagrange $L(y, y') = y\sqrt{1 + y'^2}$ không chứa tường minh biến $x$, dùng đồng nhất thức Beltrami $L - y' L_{y'} = C$:
> $$y\sqrt{1+y'^2} - \frac{y y'^2}{\sqrt{1+y'^2}} = \frac{y}{\sqrt{1+y'^2}} = C > 0.$$
> 2. Giải ra $y' = \pm \sqrt{\frac{y^2}{C^2} - 1}$, tách biến $\frac{dy}{\sqrt{(y/C)^2 - 1}} = \pm dx$.
> 3. Đặt $y = C\cosh t$ thu được họ đường dây xích (catenary): $y(x) = C \cosh\left(\frac{x - x_0}{C}\right)$.

### Bài 12 (⭐⭐⭐ — Gelfand–Fomin / Berkeley): Đường trắc địa trên mặt trụ tròn
**Đề bài**: Tìm đường cong ngắn nhất (đường trắc địa) nằm trên mặt trụ $x^2 + y^2 = R^2$ nối hai điểm $(R, 0, 0)$ và $(R\cos\theta_0, R\sin\theta_0, z_0)$.

> [!hint]- Hướng dẫn
> 1. Tham số hóa mặt trụ bởi $(\theta, z)$: $x = R\cos\theta, y = R\sin\theta, z = z(\theta)$.
> 2. Độ dài cung là $J[z] = \int_0^{\theta_0} \sqrt{R^2 + (z'(\theta))^2}\,d\theta$.
> 3. Hàm Lagrange $L(z') = \sqrt{R^2 + z'^2}$ chỉ phụ thuộc $z'$, nên phương trình Euler–Lagrange cho $\frac{d}{d\theta}\left(\frac{z'}{\sqrt{R^2 + z'^2}}\right) = 0 \implies z'(\theta) = \text{const} = \frac{z_0}{\theta_0}$.
> 4. Vậy $z(\theta) = \frac{z_0}{\theta_0}\theta$ — đó chính là đường xoắn ốc (helix) quấn đều trên mặt trụ.

### Bài 13 (⭐⭐⭐⭐ — Putnam / Evans): Hằng số tối ưu của Bất đẳng thức Poincaré 1D
**Đề bài**: Tìm giá trị nhỏ nhất của tỷ số Rayleigh $R[y] = \frac{\int_0^\pi (y'(x))^2\,dx}{\int_0^\pi y(x)^2\,dx}$ trên tập các hàm $y \in C^2[0, \pi]$ không đồng nhất bằng $0$ thỏa $y(0) = y(\pi) = 0$.

> [!hint]- Hướng dẫn
> 1. Bài toán tương đương cực tiểu hóa $\int_0^\pi (y')^2 dx$ với ràng buộc $\int_0^\pi y^2 dx = 1$. Dùng nhân tử Lagrange $\lambda$: xét $L = (y')^2 - \lambda y^2$.
> 2. Phương trình Euler–Lagrange là $y'' + \lambda y = 0$ với $y(0) = y(\pi) = 0$.
> 3. Nghiệm không tầm thường tồn tại khi và chỉ khi $\lambda = n^2$ ($n = 1, 2, \dots$) ứng với $y_n(x) = c\sin(nx)$.
> 4. Giá trị nhỏ nhất là $\lambda_1 = 1$, đạt tại $y(x) = c\sin x$. (Có thể kiểm chứng trực tiếp bằng khai triển chuỗi Fourier sin hoặc đặt $y(x) = u(x)\sin x$).

### Bài 14 (⭐⭐⭐⭐ — Gelfand–Fomin): Phương trình Euler–Lagrange bậc hai cho thanh đàn hồi
**Đề bài**: Chứng minh điều kiện cần để $y \in C^4[a, b]$ làm cực trị phiếm hàm $J[y] = \int_a^b L(x, y, y', y'')\,dx$ với điều kiện biên cố định $y, y'$ tại $a, b$ là $L_y - \frac{d}{dx}L_{y'} + \frac{d^2}{dx^2}L_{y''} = 0$. Áp dụng cho $J[y] = \int_0^1 (y'')^2\,dx$ với $y(0)=0, y'(0)=1, y(1)=0, y'(1)=0$.

> [!hint]- Hướng dẫn
> 1. Xét biến phân $\left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0} J[y + \varepsilon \eta] = \int_a^b (L_y \eta + L_{y'}\eta' + L_{y''}\eta'')\,dx = 0$ với $\eta(a)=\eta(b)=\eta'(a)=\eta'(b)=0$.
> 2. Tích phân từng phần 1 lần cho $L_{y'}\eta'$ và 2 lần cho $L_{y''}\eta''$, các số hạng biên triệt tiêu, theo bổ đề cơ bản biến phân thu được $L_y - \frac{d}{dx}L_{y'} + \frac{d^2}{dx^2}L_{y''} = 0$.
> 3. Với $L = (y'')^2$: phương trình là $2 y^{(4)} = 0 \implies y(x) = c_0 + c_1 x + c_2 x^2 + c_3 x^3$. Thay 4 điều kiện biên: $c_0 = 0, c_1 = 1, c_2 + c_3 = -1, 2c_2 + 3c_3 = -1 \implies c_2 = -2, c_3 = 1$, tức $y(x) = x(1-x)^2$.

### Bài 15 (⭐⭐⭐⭐ — Evans): Nguyên lý Dirichlet cho phương trình Laplace
**Đề bài**: Cho miền bị chặn trơn $\Omega \subset \mathbb{R}^n$ và hàm biên $g$. Xét phiếm hàm năng lượng Dirichlet $E[w] = \frac{1}{2}\int_\Omega |\nabla w|^2\,dx$ trên tập $\mathcal{A} = \{w \in C^2(\bar{\Omega}) : w|_{\partial\Omega} = g\}$. Chứng minh $u \in \mathcal{A}$ là nghiệm cực tiểu của $E$ khi và chỉ khi $\Delta u = 0$ trong $\Omega$.

> [!hint]- Hướng dẫn
> 1. ($\Leftarrow$) Giả sử $\Delta u = 0$ và $w \in \mathcal{A}$. Đặt $v = w - u$, khi đó $v|_{\partial\Omega} = 0$. Ta có:
> $$E[w] = E[u + v] = E[u] + \int_\Omega \nabla u \cdot \nabla v\,dx + \frac{1}{2}\int_\Omega |\nabla v|^2\,dx.$$
> 2. Theo công thức Green, $\int_\Omega \nabla u \cdot \nabla v\,dx = \int_{\partial\Omega} v \frac{\partial u}{\partial \nu}\,dS - \int_\Omega v \Delta u\,dx = 0$. Do đó $E[w] = E[u] + \frac{1}{2}\int_\Omega |\nabla v|^2\,dx \ge E[u]$.
> 3. ($\Rightarrow$) Nếu $u$ đạt cực tiểu, với mọi $\varphi \in C_c^\infty(\Omega)$ ta có $0 = \left.\frac{d}{d\varepsilon}\right|_0 E[u+\varepsilon\varphi] = \int_\Omega \nabla u \cdot \nabla \varphi\,dx = -\int_\Omega (\Delta u)\varphi\,dx \implies \Delta u = 0$ trên $\Omega$.

## 3. BẢNG PHÂN LOẠI KIỂU BÀI (ĐỂ NHẬN DIỆN NHANH)

| Kiểu bài | Đặc điểm nhận dạng | Công cụ chính | Mức độ |
|----------|-------------------|---------------|--------|
| **E-L cơ bản** | $L$ chứa $y, y'$, có điều kiện biên cố định | $L_y - \frac{d}{dx}L_{y'} = 0$ | ⭐⭐ |
| **Beltrami** | $L$ **KHÔNG** chứa $x$ tường minh | $L - y'L_{y'} = C$ | ⭐⭐⭐ |
| **Không phụ thuộc $y$** | $L = L(x, y')$ | $L_{y'} = C$ | ⭐⭐ |
| **Không phụ thuộc $y'$** | $L = L(x, y)$ | $L_y = 0$ | ⭐⭐ |
| **Isoperimetric** | Có ràng buộc $\int M = C$ | Lagrange multiplier $\lambda$, E-L cho $L+\lambda M$ | ⭐⭐⭐⭐ |
| **Điều kiện biên tự do** | Một/both endpoint không cố định | $L_{y'} = 0$ tại endpoint tự do | ⭐⭐⭐ |
| **Transversality** | Endpoint nằm trên đường cong $\phi(x,y)=0$ | Điều kiện xuyên qua | ⭐⭐⭐⭐ |
| **Second variation** | Đề yêu cầu check Min/Max | Legendre ($P$) + Jacobi (điểm liên hợp) | ⭐⭐⭐⭐ |
| **Bài kinh điển** | Brachistochrone, Geodesic, Catenoid, Dido | Beltrami + điều kiện biên đặc biệt | ⭐⭐⭐⭐ |

---

## 4. PHÂN TÍCH SAI LẦM (ĐIỀN SAU KHI LÀM BÀI)

### Mẫu điền:
| Bài | Sai lầm | Nguyên nhân | Cách sửa | Ngày review |
|-----|---------|-------------|----------|-------------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

### Danh sách sai lầm điển hình cần tránh:
- [ ] **Quên $\frac{d}{dx}$ trong E-L**: Viết $L_y - L_{y'} = 0$ thay vì $L_y - \frac{d}{dx}L_{y'} = 0$
- [ ] **Sai Beltrami**: Dùng khi $L$ vẫn chứa $x$ (ví dụ $L = x y'^2$)
- [ ] **Isoperimetric**: Quên $\lambda$, hoặc quên ràng buộc tích phân
- [ ] **Điều kiện biên tự do**: Quên $L_{y'} = 0$ tại endpoint tự do
- [ ] **Second variation**: Chỉ check Legendre mà quên Jacobi (điểm liên hợp)
- [ ] **Tích phân từng phần sai dấu**: Khi chuyển $\int L_{y'} \eta' dx$ sang $-\int \frac{d}{dx}L_{y'} \eta dx$
- [ ] **Nhầm $L_y$ với $L_{y'}$**: Partial derivative vs total derivative
- [ ] **Không check $P = L_{y'y'}$ sign** khi xét Min/Max

---

## 5. PROGRESS TRACKING (THEO DÕI TIẾN ĐỘ)

| Bài | Lần 1 (Ngày) | Đúng/Sai | Lần 2 (Ngày +3) | Lần 3 (Ngày +7) | Lần 4 (Tuần sau) | Đạt chuẩn (25-30p, không tra) |
|-----|--------------|----------|-----------------|-----------------|------------------|-------------------------------|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |
| 7 | | | | | | |

> **Tiêu chí "Đạt chuẩn"**: Làm đúng toàn bộ, không tra tài liệu, thời gian 25-30 phút, viết lời giải chặt chẽ theo mẫu OLP.

---

## 6. MẪU GIẢI CHUẨN CHO BÀI TOÁN OLP (COPY ĐỂ DÙNG)

> **Mẫu lời giải hoàn chỉnh**:
> **Bài**: Tìm cực trị của $J[y] = \int_a^b L(x,y,y')dx$ với điều kiện $y(a)=A, y(b)=B$.
> 
> **Giải**:
> 
> **Bước 1: Xác định hàm toán và Lagrange function**
> Hàm toán $J[y] = \int_a^b L(x,y,y')dx$ với $L(x,y,y') = \dots$
> $L \in C^2$, $y \in C^2[a,b]$.
> 
> **Bước 2: Viết phương trình Euler-Lagrange**
> Theo định lý Euler-Lagrange, điểm dừng $y_0$ thỏa mãn:
> $$ \frac{\partial L}{\partial y} - \frac{d}{dx}\left(\frac{\partial L}{\partial y'}\right) = 0 $$
> Tính: $\frac{\partial L}{\partial y} = \dots$, $\frac{\partial L}{\partial y'} = \dots$
> $\Rightarrow \frac{d}{dx}\left(\frac{\partial L}{\partial y'}\right) = \dots$
> $\Rightarrow$ Phương trình vi phân: $\dots = 0$
> 
> **Bước 3: Giải phương trình vi phân**
> Nghiệm tổng quát: $y(x) = \dots$ (chứa 2 hằng số $C_1, C_2$)
> 
> **Bước 4: Áp dụng điều kiện biên**
> $y(a)=A \Rightarrow \dots$, $y(b)=B \Rightarrow \dots$
> $\Rightarrow C_1 = \dots, C_2 = \dots$
> $\Rightarrow y_0(x) = \dots$
> 
> **Bước 5: Kiểm tra loại cực trị (nếu cần)**
> $P = L_{y'y'} = \dots$
> - Nếu $P > 0$ và không có điểm liên hợp $\to$ Cực tiểu
> - Nếu $P < 0$ và không có điểm liên hợp $\to$ Cực đại
> 
> **Kết luận**: Hàm $y_0(x) = \dots$ cho cực trị (tiểu/đại) của hàm toán $J$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Calculus-Variations]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Patterns**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]