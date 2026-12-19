---
title: "[Pattern-Ex] Hình học vi phân - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/hinh-hoc-vi-phan
aliases:
  - "[Pattern-Ex] Hình học vi phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Differential-Geometry]]"
priority: advanced
study_status: todo
---

# 🎯 HÌNH HỌC VI PHÂN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Hình học vi phân OLP trong 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | Kỷ yếu 2023 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=24\|OTSV2023_Ky_yeu.pdf]] | 24 | ⭐⭐⭐ | | | Tích phân đường dạng vi phân qua Định lý Stokes |
| 2 | Kỷ yếu 2022 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=28\|OTSV2022_Ky_yeu.pdf]] | 28 | ⭐⭐⭐ | | | Độ cong Gauss của mặt Paraboloid Elliptic |
| 3 | Kỷ yếu 2019 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=16\|OTSV2019_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Dạng cơ bản I, II và độ cong của Mặt cực tiểu Enneper |
| 4 | Kỷ yếu 2018 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=18\|OTSV2018_Ky_yeu.pdf]] | 18 | ⭐⭐⭐⭐ | | | Ứng dụng Định lý Gauss-Bonnet cho tam giác cầu |
| 5 | GT 2026 Tuần 4 | Diện tích và thông lượng qua mặt cầu | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=12\|Giải tích tuần 4 (Tích phân).pdf]] | 12 | ⭐⭐ | | | Định lý phân kỳ Gauss-Ostrogradsky |
| 6 | Giáo trình OLP | Đường trắc địa trên mặt trụ và mặt nón | Tuyển tập OLP | - | ⭐⭐⭐ | | | Thiết lập phương trình vi phân Geodesic |
| 7 | Tuyển tập OLP | Mặt Paraboloid Hyperbolic $z = xy$ | Tuyển tập OLP | - | ⭐⭐⭐ | | | Tính chất mặt kẻ và độ cong Gauss âm |
| 8 | Tuyển tập OLP | Dạng thể tích trên mặt cầu $S^2$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Tích phân vi phân ngoài $\omega = x dy \wedge dz + y dz \wedge dx + z dx \wedge dy$ |
| 5 | Do Carmo | Độ cong và độ xoắn của đường xoắn ốc trụ | Mục 2B (Mở rộng) | — | ⭐⭐ | ⬜ Chưa làm |  |  |
| 6 | Do Carmo | Đặc trưng đường cong phẳng ($\tau \equiv 0$) và đường tròn | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 7 | Pressley | Dạng cơ bản I, II và Độ cong Gauss của mặt cầu bán kính $R$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 8 | Do Carmo | Độ cong Gauss của mặt tròn xoay & Giả cầu (Pseudosphere) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 9 | Định lý Theorema Egregium Gauss | Mặt cầu không đẳng cự cục bộ với mặt phẳng | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 10 | Định lý Gauss–Bonnet | Tổng góc trong của tam giác trắc địa trên mặt cầu | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Tích phân Stokes đường giao mặt cầu (Kỷ yếu 2023 Bảng A C3)
**Đề bài**: Tính tích phân $\oint_C \omega$ với $\omega = (y^2+z^2) dx + (z^2+x^2) dy + (x^2+y^2) dz$, trong đó $C$ là đường giao tuyến của mặt cầu $x^2+y^2+z^2 = 1$ và mặt phẳng $x+y+z = 0$, định hướng ngược chiều kim đồng hồ nhìn từ phía $x, y, z > 0$.

> [!hint]- Hướng dẫn
> 1. Áp dụng định lý Stokes tổng quát: $\oint_C \omega = \iint_S d\omega$, với $S$ là hình tròn phẳng $x^2+y^2+z^2 \le 1$ trên mặt phẳng $P: x+y+z = 0$.
> 2. Tính đạo hàm ngoài $d\omega$:
>    $$ d\omega = d(y^2+z^2) \wedge dx + d(z^2+x^2) \wedge dy + d(x^2+y^2) \wedge dz $$
>    $$ = (2y dy + 2z dz) \wedge dx + (2z dz + 2x dx) \wedge dy + (2x dx + 2y dy) \wedge dz $$
>    $$ = 2(x - y) dx \wedge dy + 2(y - z) dy \wedge dz + 2(z - x) dz \wedge dx $$
> 3. Chuyển sang dạng trường vector qua phép quay $\text{rot} F$:
>    $$ F = (y^2+z^2, z^2+x^2, x^2+y^2) \implies \text{rot } F = (2y-2z, 2z-2x, 2x-2y) $$
> 4. Vector pháp tuyến đơn vị của mặt phẳng $x+y+z = 0$: $n = \left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)$.
> 5. Tích vô hướng:
>    $$ (\text{rot } F) \cdot n = \frac{1}{\sqrt{3}} \left[ (2y-2z) + (2z-2x) + (2x-2y) \right] = 0 $$
> 6. Vì $(\text{rot } F) \cdot n \equiv 0$ trên toàn bộ mặt phẳng $P$, tích phân bằng 0.
   **Kết luận**: $\oint_C \omega = 0$.

### Bài 2: Độ cong Gauss của Paraboloid Elliptic (Kỷ yếu 2022)
**Đề bài**: Tính độ cong Gauss $K$ của mặt paraboloid elliptic cho bởi $z = \frac{x^2}{a^2} + \frac{y^2}{b^2}$ ($a, b > 0$).

> [!hint]- Hướng dẫn
> 1. Tham số hóa mặt cong: $r(x, y) = \left(x, y, \frac{x^2}{a^2} + \frac{y^2}{b^2}\right)$.
> 2. Các đạo hàm riêng:
>    $$ r_x = \left(1, 0, \frac{2x}{a^2}\right), \qquad r_y = \left(0, 1, \frac{2y}{b^2}\right) $$
>    $$ r_{xx} = \left(0, 0, \frac{2}{a^2}\right), \quad r_{xy} = (0, 0, 0), \quad r_{yy} = \left(0, 0, \frac{2}{b^2}\right) $$
> 3. Tích vector chỉ phương pháp tuyến:
>    $$ r_x \times r_y = \left(-\frac{2x}{a^2}, -\frac{2y}{b^2}, 1\right) \implies \|r_x \times r_y\| = \sqrt{1 + \frac{4x^2}{a^4} + \frac{4y^2}{b^4}} $$
> 4. Các hệ số dạng cơ bản thứ nhất:
>    $$ E = 1 + \frac{4x^2}{a^4}, \quad F = \frac{4xy}{a^2 b^2}, \quad G = 1 + \frac{4y^2}{b^4} \implies EG - F^2 = 1 + \frac{4x^2}{a^4} + \frac{4y^2}{b^4} $$
> 5. Các hệ số dạng cơ bản thứ hai:
>    $$ L = \frac{r_{xx} \cdot (r_x \times r_y)}{\sqrt{EG - F^2}} = \frac{2/a^2}{\sqrt{EG - F^2}}, \quad M = 0, \quad N = \frac{2/b^2}{\sqrt{EG - F^2}} $$
> 6. Tính độ cong Gauss:
>    $$ K = \frac{LN - M^2}{EG - F^2} = \frac{\frac{4}{a^2 b^2 (EG - F^2)}}{EG - F^2} = \frac{4}{a^2 b^2 \left(1 + \frac{4x^2}{a^4} + \frac{4y^2}{b^4}\right)^2} $$
>    Vì $a, b > 0$, ta có $K(x, y) > 0$ tại mọi điểm (mặt lồi hoàn toàn).

### Bài 4: Tam giác cầu và Định lý Gauss-Bonnet (Kỷ yếu 2018)
**Đề bài**: Cho tam giác trắc địa $T$ trên mặt cầu bán kính $R$ ($S_R^2$) có ba góc là $\alpha, \beta, \gamma$. Chứng minh diện tích của tam giác là $\text{Area}(T) = R^2 (\alpha + \beta + \gamma - \pi)$.

> [!hint]- Hướng dẫn
> 1. Độ cong Gauss của mặt cầu bán kính $R$ là hằng số: $K = \frac{1}{R^2}$.
> 2. Vì ba cạnh của tam giác $T$ là các cung của đường tròn lớn (kinh tuyến/xích đạo), chúng là các đường trắc địa, do đó độ cong trắc địa của mỗi cạnh triệt tiêu: $k_g = 0$.
> 3. Tại 3 đỉnh của tam giác, các góc ngoài tương ứng là:
>    $$ \theta_1 = \pi - \alpha, \quad \theta_2 = \pi - \beta, \quad \theta_3 = \pi - \gamma $$
> 4. Tam giác $T$ là một đa tạp 2 chiều topo đĩa đơn vị, do đó đặc trưng Euler là $\chi(T) = 1$.
> 5. Áp dụng định lý Gauss-Bonnet cho mặt có biên gãy:
>    $$ \iint_T K dA + \int_{\partial T} k_g ds + \sum_{i=1}^3 \theta_i = 2\pi \chi(T) $$
>    $$ \frac{1}{R^2} \iint_T dA + 0 + (\pi - \alpha + \pi - \beta + \pi - \gamma) = 2\pi (1) $$
>    $$ \frac{1}{R^2} \text{Area}(T) + 3\pi - (\alpha + \beta + \gamma) = 2\pi $$
> 6. Suy ra công thức diện tích tam giác cầu Girard:
>    $$ \text{Area}(T) = R^2 (\alpha + \beta + \gamma - \pi) $$

### Bài 6: Phương trình Đường trắc địa trên Mặt trụ
**Đề bài**: Tìm tất cả các đường trắc địa trên mặt trụ tròn xoay $x^2 + y^2 = R^2$.

> [!hint]- Hướng dẫn
> 1. Tham số hóa mặt trụ: $r(u, v) = (R\cos u, R\sin u, v)$ với $u \in [0, 2\pi), v \in \mathbb{R}$.
> 2. Dạng cơ bản thứ nhất:
>    $$ r_u = (-R\sin u, R\cos u, 0) \implies E = R^2 $$
>    $$ r_v = (0, 0, 1) \implies G = 1, \quad F = r_u \cdot r_v = 0 $$
>    $$ I = R^2 du^2 + dv^2 $$
> 3. Các hệ số metric $g_{11} = R^2, g_{22} = 1, g_{12} = 0$ đều là hằng số.
>    Suy ra tất cả các ký hiệu Christoffel đều bằng $0$: $\Gamma_{ij}^k = 0 \ \forall i, j, k$.
> 4. Phương trình đường trắc địa:
>    $$ \frac{d^2 u}{dt^2} = 0 \implies u(t) = a t + b $$
>    $$ \frac{d^2 v}{dt^2} = 0 \implies v(t) = c t + d $$
> 5. Khảo sát các nghiệm:
>    - Nếu $a = 0, c \neq 0$: $u = \text{const} \implies$ đường sinh song song với trục $Oz$.
>    - Nếu $a \neq 0, c = 0$: $v = \text{const} \implies$ đường tròn vuông góc với trục $Oz$.
>    - Nếu $a \neq 0, c \neq 0$: $v = \frac{c}{a} u + \text{const} \implies$ **đường xoắn ốc (helix)**.
>    Đây là toàn bộ các đường trắc địa trên mặt trụ.
>
---

---

## 2B. BÀI TẬP MỞ RỘNG (DO CARMO, PRESSLEY & BERKELEY)

### Bài 5 (⭐⭐ — Do Carmo): Độ cong và độ xoắn của đường xoắn ốc trụ
**Đề bài**: Tính độ cong $\kappa$ và độ xoắn $\tau$ của đường xoắn ốc $\gamma(t) = (a\cos t, a\sin t, bt)$ ($a > 0, b \in \mathbb{R}$).

> [!hint]- Hướng dẫn
> 1. $\gamma' = (-a\sin t, a\cos t, b)$, $\|\gamma'\| = \sqrt{a^2+b^2}$; $\gamma'' = (-a\cos t, -a\sin t, 0)$; $\gamma''' = (a\sin t, -a\cos t, 0)$.
> 2. $\gamma' \times \gamma'' = (ab\sin t, -ab\cos t, a^2) \implies \|\gamma' \times \gamma''\| = a\sqrt{a^2+b^2}$.
> 3. $\kappa = \frac{\|\gamma' \times \gamma''\|}{\|\gamma'\|^3} = \frac{a}{a^2 + b^2}$; và $\tau = \frac{\det(\gamma', \gamma'', \gamma''')}{\|\gamma' \times \gamma''\|^2} = \frac{a^2 b}{a^2(a^2+b^2)} = \frac{b}{a^2+b^2}$ (cả hai đều hằng số!).

### Bài 6 (⭐⭐⭐ — Do Carmo): Đặc trưng đường cong phẳng ($\tau \equiv 0$) và đường tròn
**Đề bài**: Cho đường cong chính quy $\gamma(s)$ tham số hóa theo độ dài cung với $\kappa(s) > 0$. Chứng minh $\gamma$ nằm hoàn toàn trong một mặt phẳng khi và chỉ khi độ xoắn $\tau(s) \equiv 0$.

> [!hint]- Hướng dẫn
> 1. ($\Rightarrow$) Nếu $\langle \gamma(s) - p_0, \vec{n} \rangle = 0$ thì đạo hàm 2 lần cho $\vec{T} \perp \vec{n}, \vec{N} \perp \vec{n} \implies \vec{B} = \pm \vec{n}$ là hằng vector $\implies \vec{B}' = -\tau\vec{N} = 0 \implies \tau \equiv 0$.
> 2. ($\Leftarrow$) Nếu $\tau \equiv 0$ thì $\vec{B}' = 0 \implies \vec{B} = \vec{B}_0$ không đổi. Xét $g(s) = \langle \gamma(s), \vec{B}_0 \rangle$: $g'(s) = \langle \vec{T}, \vec{B}_0 \rangle = 0 \implies g(s) = \text{const}$, tức $\gamma$ nằm trong mặt phẳng vuông góc $\vec{B}_0$.

### Bài 7 (⭐⭐⭐ — Pressley): Dạng cơ bản I, II và Độ cong Gauss của mặt cầu bán kính $R$
**Đề bài**: Tham số hóa mặt cầu $S^2(R)$ bằng $\mathbf{r}(\theta, \varphi) = (R\sin\theta\cos\varphi, R\sin\theta\sin\varphi, R\cos\theta)$. Tính dạng cơ bản thứ nhất $(E, F, G)$, thứ hai $(e, f, g)$, độ cong Gauss $K$ và độ cong trung bình $H$.

> [!hint]- Hướng dẫn
> 1. $E = R^2$, $F = 0$, $G = R^2\sin^2\theta$.
> 2. Pháp vector đơn vị hướng ra ngoài $\mathbf{N} = \mathbf{r}/R$. Khi đó $e = -R$, $f = 0$, $g = -R\sin^2\theta$ (hoặc đổi dấu nếu chọn pháp tuyến hướng vào trong).
> 3. $K = \frac{eg - f^2}{EG - F^2} = \frac{1}{R^2} > 0$, và $|H| = \frac{|eG - 2fF + gE|}{2(EG-F^2)} = \frac{1}{R}$.

### Bài 8 (⭐⭐⭐ — Do Carmo): Độ cong Gauss của mặt tròn xoay & Giả cầu (Pseudosphere)
**Đề bài**: Tính độ cong Gauss $K$ của mặt yên ngựa $z = xy$ tại gốc tọa độ $(0, 0, 0)$ và chứng minh mặt paraboloid hyperbolic có $K < 0$ tại mọi điểm.

> [!hint]- Hướng dẫn
> 1. Với đồ thị $z = f(x, y)$: $K = \frac{f_{xx} f_{yy} - f_{xy}^2}{(1 + f_x^2 + f_y^2)^2}$.
> 2. Với $f(x, y) = xy$: $f_x = y, f_y = x, f_{xx} = 0, f_{yy} = 0, f_{xy} = 1$.
> 3. Suy ra $K(x, y) = \frac{-1}{(1 + x^2 + y^2)^2} < 0$ tại mọi điểm (tại gốc $K(0,0) = -1$).

### Bài 9 (⭐⭐⭐⭐ — Định lý Theorema Egregium Gauss): Mặt cầu không đẳng cự cục bộ với mặt phẳng
**Đề bài**: Chứng minh không tồn tại phép đẳng cự cục bộ (bảo toàn độ dài đường cong — tức không có bản đồ phẳng nào giữ nguyên mọi khoảng cách) giữa một phần mặt cầu $S^2(R)$ và một tập mở của mặt phẳng $\mathbb{R}^2$.

> [!hint]- Hướng dẫn
> 1. Theo **Theorema Egregium của Gauss**, độ cong Gauss $K$ chỉ phụ thuộc vào dạng cơ bản thứ nhất $(E, F, G)$ và đạo hàm của chúng, nên là bất biến qua phép đẳng cự cục bộ.
> 2. Mặt phẳng có $K \equiv 0$, còn mặt cầu $S^2(R)$ có $K \equiv \frac{1}{R^2} > 0$. Mâu thuẫn!

### Bài 10 (⭐⭐⭐⭐ — Định lý Gauss–Bonnet): Tổng góc trong của tam giác trắc địa trên mặt cầu
**Đề bài**: Áp dụng Định lý Gauss–Bonnet cục bộ cho một tam giác trắc địa $\Delta$ (3 cạnh là 3 cung đường tròn lớn, có độ cong trắc địa $\kappa_g = 0$) trên mặt cầu đơn vị $S^2$, chứng minh $\text{Diện tích}(\Delta) = (\alpha + \beta + \gamma) - \pi$.

> [!hint]- Hướng dẫn
> 1. Định lý Gauss–Bonnet cho miền đơn liên có biên trơn từng khúc: $\iint_\Delta K\,dA + \int_{\partial\Delta} \kappa_g\,ds + \sum_{i=1}^3 \theta_i = 2\pi$, trong đó $\theta_i = \pi - \alpha_i$ là các góc ngoài tại 3 đỉnh.
> 2. Vì $K \equiv 1$ trên $S^2$ và $\kappa_g \equiv 0$ trên 3 cạnh trắc địa: $\operatorname{Area}(\Delta) + (\pi-\alpha) + (\pi-\beta) + (\pi-\gamma) = 2\pi$.
> 3. Suy ra $\operatorname{Area}(\Delta) = \alpha + \beta + \gamma - \pi$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Dạng bài tập | Công cụ lý thuyết cốt lõi | Kỹ năng tính toán |
|--------------|---------------------------|-------------------|
| **Độ cong mặt cong $K, H$** | Dạng cơ bản $I, II$, toán tử Weingarten | Tính đạo hàm riêng, định thức tích hỗn tạp |
| **Định lý Stokes tổng quát** | Đạo hàm ngoài $d\omega$, tích chêm | Rút gọn quy tắc phản xứng $dx \wedge dy = -dy \wedge dx$ |
| **Định lý Gauss-Bonnet** | Tích phân độ cong Gauss $\iint K dA$ | Xác định đặc trưng Euler $\chi(M)$ qua genus |
| **Đường trắc địa (Geodesics)** | Hệ phương trình Christoffel hoặc Euler-Lagrange | Tìm tích phân năng lượng bảo toàn |
| **Mặt cực tiểu (Minimal surface)** | Phương trình độ cong trung bình $H = 0$ | Kiểm tra điều kiện hàm điều hòa điều hợp |

---

## 4. TIẾN ĐỘ THỰC HÀNH (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 4 | | | | | | |
| Bài 6 | | | | | | |

---

## 5. PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | | | |
| 2 | | | |

---

## 6. MẪU BÀI GIẢI OLP CHUẨN MỰC

> **Bài toán**: Cho mặt cong $S$ cho bởi phương trình hiện $z = f(x, y)$. Chứng minh độ cong Gauss tại điểm $(x, y, f(x, y))$ được tính bởi công thức:
> $$ K = \frac{f_{xx} f_{yy} - f_{xy}^2}{(1 + f_x^2 + f_y^2)^2} $$
> 
> **Lời giải**:
> 1. Tham số hóa mặt cong: $r(x, y) = (x, y, f(x, y))$.
> 2. Đạo hàm riêng cấp 1:
>    $$ r_x = (1, 0, f_x), \qquad r_y = (0, 1, f_y) $$
>    Hệ số dạng cơ bản thứ nhất:
>    $$ E = r_x \cdot r_x = 1 + f_x^2 $$
>    $$ F = r_x \cdot r_y = f_x f_y $$
>    $$ G = r_y \cdot r_y = 1 + f_y^2 $$
>    Biệt thức:
>    $$ EG - F^2 = (1 + f_x^2)(1 + f_y^2) - f_x^2 f_y^2 = 1 + f_x^2 + f_y^2 $$
> 3. Vector pháp tuyến đơn vị:
>    $$ r_x \times r_y = (-f_x, -f_y, 1) \implies n = \frac{(-f_x, -f_y, 1)}{\sqrt{1 + f_x^2 + f_y^2}} $$
> 4. Đạo hàm riêng cấp 2:
>    $$ r_{xx} = (0, 0, f_{xx}), \quad r_{xy} = (0, 0, f_{xy}), \quad r_{yy} = (0, 0, f_{yy}) $$
>    Hệ số dạng cơ bản thứ hai:
>    $$ L = r_{xx} \cdot n = \frac{f_{xx}}{\sqrt{1 + f_x^2 + f_y^2}} $$
>    $$ M = r_{xy} \cdot n = \frac{f_{xy}}{\sqrt{1 + f_x^2 + f_y^2}} $$
>    $$ N = r_{yy} \cdot n = \frac{f_{yy}}{\sqrt{1 + f_x^2 + f_y^2}} $$
> 5. Độ cong Gauss:
>    $$ K = \frac{LN - M^2}{EG - F^2} = \frac{\frac{f_{xx} f_{yy} - f_{xy}^2}{1 + f_x^2 + f_y^2}}{1 + f_x^2 + f_y^2} = \frac{f_{xx} f_{yy} - f_{xy}^2}{(1 + f_x^2 + f_y^2)^2} $$
>    Đẳng thức được chứng minh hoàn toàn.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Differential-Geometry]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]