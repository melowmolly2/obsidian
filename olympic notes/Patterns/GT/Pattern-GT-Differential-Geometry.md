---
title: "[Pattern] Hình học vi phân - Định lý Stokes, Độ cong Gauss, Đường trắc địa & Gauss-Bonnet"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/hinh-hoc-vi-phan
aliases:
  - "[Pattern] Hình học vi phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Differential-Geometry]]"
  - "[[Pattern-GT-Calculus-Variations]]"
priority: advanced
study_status: todo
---

# 📐 HÌNH HỌC VI PHÂN (DIFFERENTIAL GEOMETRY) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững lý thuyết đường cong và mặt cong trong $\mathbb{R}^3$, dạng vi phân (Differential forms), định lý Stokes tổng quát, metric Riemann, ký hiệu Christoffel, phương trình đường trắc địa (Geodesic), độ cong Gauss, độ cong trung bình và định lý Gauss-Bonnet toàn cục. Pattern **nâng cao, phân loại huy chương** trong các kỳ thi OLP (Kỷ yếu 2023, 2022, 2019, GT 2026 Tuần 6).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Đa tạp vi phân (Smooth manifold), không gian tiếp xúc ($T_p M$), dạng vi phân (Differential forms), tích chêm (Wedge product $\wedge$), đạo hàm ngoài ($d$), định lý Stokes tổng quát, metric Riemann ($g_{ij}$), ký hiệu Christoffel ($\Gamma_{ij}^k$), đạo hàm hiệp biến ($\nabla$), tensor độ cong Riemann, độ cong Gauss ($K$), độ cong trung bình ($H$), đường trắc địa (Geodesic), định lý Gauss-Bonnet, đặc trưng Euler ($\chi(M)$).
- **Đối tượng khảo sát**: Đường cong tham số hóa $\gamma(t)$, mặt cong tham số hóa $r(u, v)$ trong $\mathbb{R}^3$, đa tạp Riemann $(M, g)$.
- **Dạng toán OLP thường gặp**:
  - Tính độ cong $\kappa(s)$ và độ xoắn $\tau(s)$ của đường cong qua công thức Frenet-Serret
  - Tính dạng cơ bản thứ nhất $I = E du^2 + 2F du dv + G dv^2$ và thứ hai $II = L du^2 + 2M du dv + N dv^2$ của mặt cong
  - Tính độ cong Gauss $K = \frac{LN - M^2}{EG - F^2}$ và độ cong trung bình $H = \frac{EN - 2FM + GL}{2(EG - F^2)}$
  - Thiết lập và giải phương trình vi phân đường trắc địa trên mặt nón, mặt cầu, mặt xuyến
  - Tích phân dạng vi phân và áp dụng định lý Stokes: $\int_{\partial \Omega} \omega = \int_\Omega d\omega$
  - Áp dụng định lý Gauss-Bonnet để liên kết hình học vi phân với topo: $\iint_M K dA + \int_{\partial M} k_g ds = 2\pi \chi(M)$

---


> [!info] Minh họa trực quan
> ![[viz_olp_gaussian_curvature.png]]
> *So sánh độ cong Gauss: mặt cầu ($K>0$), mặt trụ phẳng ($K=0$) và mặt yên ngựa ($K<0$)*

## 2. CÁC ĐỊNH NGHĨA VÀ CÔNG THỨC CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Lý thuyết Đường cong trong $\mathbb{R}^3$ (Hệ khung Frenet-Serret)
Cho đường cong tham số hóa theo độ dài cung $s$: $\gamma(s) \in \mathbb{R}^3$ với $\|\gamma'(s)\| = 1$.
- **Vector tiếp tuyến đơn vị**: $T(s) = \gamma'(s)$
- **Độ cong**: $\kappa(s) = \|T'(s)\| = \|\gamma''(s)\|$
- **Vector pháp tuyến chính đơn vị**: $N(s) = \frac{T'(s)}{\kappa(s)}$ (nếu $\kappa(s) > 0$)
- **Vector trùng pháp tuyến đơn vị**: $B(s) = T(s) \times N(s)$
- **Độ xoắn**: $\tau(s) = -B'(s) \cdot N(s)$

> [!theorem] **Hệ công thức Frenet-Serret**
> $$ \begin{pmatrix} T' \\ N' \\ B' \end{pmatrix} = \begin{pmatrix} 0 & \kappa & 0 \\ -\kappa & 0 & \tau \\ 0 & -\tau & 0 \end{pmatrix} \begin{pmatrix} T \\ N \\ B \end{pmatrix} $$

**Công thức cho tham số hóa tùy ý $t$ (vận tốc $v = \|\gamma'(t)\| \neq 1$)**:
$$ \kappa(t) = \frac{\|\gamma'(t) \times \gamma''(t)\|}{\|\gamma'(t)\|^3}, \qquad \tau(t) = \frac{(\gamma'(t) \times \gamma''(t)) \cdot \gamma'''(t)}{\|\gamma'(t) \times \gamma''(t)\|^2} $$

### 2.2. Lý thuyết Mặt cong trong $\mathbb{R}^3$ (Dạng cơ bản I và II)
Cho mặt cong $S$ cho bởi tham số hóa $r(u, v) = (x(u, v), y(u, v), z(u, v))$.
- Các vector tiếp tuyến: $r_u = \frac{\partial r}{\partial u}, \quad r_v = \frac{\partial r}{\partial v}$.
- Vector pháp tuyến đơn vị: $n = \frac{r_u \times r_v}{\|r_u \times r_v\|}$.

**Dạng cơ bản thứ nhất (First Fundamental Form - Metric nội tại)**:
$$ I = dr \cdot dr = E du^2 + 2F du dv + G dv^2 $$
với các hệ số:
$$ E = r_u \cdot r_u, \qquad F = r_u \cdot r_v, \qquad G = r_v \cdot r_v $$
Yếu tố diện tích bề mặt: $dA = \sqrt{EG - F^2} du dv$.

**Dạng cơ bản thứ hai (Second Fundamental Form - Độ uốn ngoại tại)**:
$$ II = -dr \cdot dn = L du^2 + 2M du dv + N dv^2 $$
với các hệ số:
$$ L = r_{uu} \cdot n = \frac{\det(r_u, r_v, r_{uu})}{\sqrt{EG - F^2}} $$
$$ M = r_{uv} \cdot n = \frac{\det(r_u, r_v, r_{uv})}{\sqrt{EG - F^2}} $$
$$ N = r_{vv} \cdot n = \frac{\det(r_u, r_v, r_{vv})}{\sqrt{EG - F^2}} $$

**Độ cong Gauss và Độ cong Trung bình**:
- **Độ cong Gauss**:
  $$ K = \kappa_1 \kappa_2 = \frac{LN - M^2}{EG - F^2} $$
- **Độ cong trung bình**:
  $$ H = \frac{\kappa_1 + \kappa_2}{2} = \frac{EN - 2FM + GL}{2(EG - F^2)} $$
trong đó $\kappa_1, \kappa_2$ là hai độ cong chính (các giá trị riêng của toán tử hình dáng Weingarten).

> [!theorem] **Định lý Egregium của Gauss (Theorema Egregium)**
> Độ cong Gauss $K$ chỉ phụ thuộc vào các hệ số của dạng cơ bản thứ nhất $E, F, G$ và các đạo hàm cấp 1, cấp 2 của chúng. Do đó, $K$ là một **bất biến hình học nội tại** (bảo toàn qua các phép biến dạng đẳng cự uốn cong không làm giãn mặt).

### 2.3. Hình học Riemann và Đường trắc địa (Geodesics)
Trên đa tạp Riemann $(M, g)$, metric vi phân: $ds^2 = g_{ij} dx^i dx^j$.
- **Ký hiệu Christoffel loại 2**:
  $$ \Gamma_{ij}^k = \frac{1}{2} g^{kl} \left( \frac{\partial g_{jl}}{\partial x^i} + \frac{\partial g_{il}}{\partial x^j} - \frac{\partial g_{ij}}{\partial x^l} \right) $$
- **Phương trình đường trắc địa**:
  Đường cong $\gamma(t) = (x^1(t), \dots, x^n(t))$ là đường trắc địa (đường ngắn nhất cục bộ) khi và chỉ khi thỏa mãn hệ phương trình vi phân:
  $$ \frac{d^2 x^k}{dt^2} + \sum_{i, j} \Gamma_{ij}^k \frac{dx^i}{dt} \frac{dx^j}{dt} = 0 \quad (k = 1, \dots, n) $$
  Tương đương: Biến phân dừng của hàm năng lượng $E[\gamma] = \frac{1}{2} \int g_{ij} \dot{x}^i \dot{x}^j dt$ (xem [[Pattern-GT-Calculus-Variations]]).

### 2.4. Dạng vi phân và Định lý Stokes Tổng quát
Cho $\Omega^k(M)$ là không gian các dạng vi phân bậc $k$ trên đa tạp $M$.
- **Tích chêm (Wedge product)**: Phép nhân phản đối xứng:
  $$ dx^i \wedge dx^j = -dx^j \wedge dx^i, \qquad dx^i \wedge dx^i = 0 $$
- **Đạo hàm ngoài $d: \Omega^k(M) \to \Omega^{k+1}(M)$**:
  Nếu $\omega = \sum a_I dx^I$, thì $d\omega = \sum da_I \wedge dx^I = \sum \frac{\partial a_I}{\partial x^j} dx^j \wedge dx^I$.
  Đặc tính cốt tử: $d(d\omega) = d^2\omega = 0$ (phức de Rham).

> [!theorem] **Định lý Stokes Tổng quát**
> Cho $M$ là một đa tạp khả vi định hướng, compac có biên $\partial M$, và $\omega$ là một dạng vi phân bậc $(n-1)$ trơn trên $M$. Khi đó:
> $$ \int_{\partial M} \omega = \int_M d\omega $$

**Các trường hợp riêng quen thuộc của Stokes**:
1. **Định lý cơ bản của giải tích**: $\int_a^b f'(x) dx = f(b) - f(a)$ ($n=1$).
2. **Định lý Green trong mặt phẳng**: $\oint_{\partial D} (P dx + Q dy) = \iint_D \left( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right) dx dy$ ($n=2$).
3. **Định lý Stokes cổ điển trong không gian**: $\oint_{\partial S} F \cdot dr = \iint_S (\text{rot } F) \cdot n dA$.
4. **Định lý Gauss-Ostrogradsky (Divergence)**: $\iint_{\partial V} F \cdot n dA = \iiint_V (\text{div } F) dV$ ($n=3$).

### 2.5. Định lý Gauss-Bonnet Toàn cục
> [!theorem] **Định lý Gauss-Bonnet (Bản tổng quát)**
> Cho $M$ là một mặt cong 2 chiều định hướng, compact với biên $\partial M$ trơn từng khúc. Khi đó:
> $$ \iint_M K dA + \int_{\partial M} k_g ds + \sum_{i=1}^m \alpha_i = 2\pi \chi(M) $$
> trong đó:
> - $K$ là độ cong Gauss của mặt $M$
> - $k_g$ là độ cong trắc địa của biên $\partial M$
> - $\alpha_i$ là các góc ngoài tại các đỉnh gãy của biên
> - $\chi(M) = V - E + F$ là **đặc trưng Euler** của mặt $M$

**Các hệ quả kinh điển**:
1. **Mặt cong kín không có biên ($\partial M = \emptyset$)**:
   $$ \iint_M K dA = 2\pi \chi(M) $$
   - Mặt cầu $S^2$: $\chi(S^2) = 2 \implies \iint K dA = 4\pi$.
   - Mặt xuyến $T^2$: $\chi(T^2) = 0 \implies \iint K dA = 0$.
   - Mặt có $g$ lỗ (genus $g$): $\chi(M) = 2 - 2g \implies \iint K dA = 4\pi(1 - g)$.
2. **Tam giác trắc địa (Biên gồm 3 cạnh là đường trắc địa $k_g = 0$)**:
   $$ \iint_T K dA = (\alpha + \beta + \gamma) - \pi $$
   Tổng 3 góc tam giác trên mặt cong:
   - Nếu $K = 0$ (mặt phẳng): $\alpha + \beta + \gamma = \pi$.
   - Nếu $K > 0$ (mặt cầu): $\alpha + \beta + \gamma > \pi$ (Thừa cầu).
   - Nếu $K < 0$ (mặt hyperbolic): $\alpha + \beta + \gamma < \pi$ (Thiếu cầu).

---

## 3. THUẬT TOÁN GIẢI TOÁN HÌNH HỌC VI PHÂN

| Dạng bài | Quy trình các bước thực hiện |
|----------|-------------------------------|
| **Tính độ cong Gauss $K$** | 1. Tính các vector đạo hàm riêng $r_u, r_v, r_{uu}, r_{uv}, r_{vv}$<br>2. Tính $E = r_u^2, F = r_u \cdot r_v, G = r_v^2$<br>3. Tính vector pháp tuyến đơn vị $n = \frac{r_u \times r_v}{\sqrt{EG - F^2}}$<br>4. Tính $L = r_{uu} \cdot n, M = r_{uv} \cdot n, N = r_{vv} \cdot n$<br>5. Áp dụng công thức: $K = \frac{LN - M^2}{EG - F^2}$ |
| **Tìm đường trắc địa** | 1. Viết hàm Lagrangian năng lượng: $L(u, v, \dot{u}, \dot{v}) = E \dot{u}^2 + 2F \dot{u}\dot{v} + G \dot{v}^2$<br>2. Viết hệ phương trình Euler-Lagrange: $\frac{d}{dt}\frac{\partial L}{\partial \dot{u}} = \frac{\partial L}{\partial u}$ và tương tự cho $v$<br>3. Tận dụng định luật bảo toàn năng lượng $L = \text{hằng số}$ và các tọa độ tuần hoàn để hạ bậc tích phân |
| **Tính tích phân qua Stokes** | 1. Kiểm tra bậc của dạng vi phân $\omega$<br>2. Tính đạo hàm ngoài $d\omega$ bằng quy tắc vi phân chêm ($dx \wedge dy = -dy \wedge dx$)<br>3. Thay tích phân trên biên bằng tích phân bội trên miền trong: $\int_{\partial M} \omega = \int_M d\omega$ |

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính dạng cơ bản và độ cong của Mặt xuyến (Torus)
> **Đề bài**: Mặt xuyến trong $\mathbb{R}^3$ có tham số hóa:
> $$ r(u, v) = ((R + r\cos u)\cos v, (R + r\cos u)\sin v, r\sin u) \quad (0 < r < R) $$
> với $u, v \in [-\pi, \pi]$.
> 1. Tính các dạng cơ bản thứ nhất và thứ hai.
> 2. Tính độ cong Gauss $K(u, v)$ và kiểm tra định lý Gauss-Bonnet.
> 
> **Lời giải**:
> 1. **Dạng cơ bản thứ nhất**:
>    $$ r_u = (-r\sin u \cos v, -r\sin u \sin v, r\cos u) $$
>    $$ r_v = (-(R + r\cos u)\sin v, (R + r\cos u)\cos v, 0) $$
>    Tính tích vô hướng:
>    - $E = r_u \cdot r_u = r^2 \sin^2 u (\cos^2 v + \sin^2 v) + r^2 \cos^2 u = r^2$.
>    - $F = r_u \cdot r_v = r(R + r\cos u)\sin u \sin v \cos v - r(R + r\cos u)\sin u \cos v \sin v + 0 = 0$.
>    - $G = r_v \cdot r_v = (R + r\cos u)^2$.
>    $$ I = r^2 du^2 + (R + r\cos u)^2 dv^2 $$
>    Yếu tố diện tích: $dA = \sqrt{EG - F^2} du dv = r(R + r\cos u) du dv$.
> 
> 2. **Dạng cơ bản thứ hai**:
>    Vector pháp tuyến đơn vị:
>    $$ r_u \times r_v = -r(R + r\cos u) (\cos u \cos v, \cos u \sin v, \sin u) \implies n = -(\cos u \cos v, \cos u \sin v, \sin u) $$
>    Tính các hệ số:
>    - $L = r_{uu} \cdot n = r$.
>    - $M = r_{uv} \cdot n = 0$.
>    - $N = r_{vv} \cdot n = (R + r\cos u)\cos u$.
>    $$ II = r du^2 + (R + r\cos u)\cos u dv^2 $$
> 
> 3. **Độ cong Gauss**:
>    $$ K = \frac{LN - M^2}{EG - F^2} = \frac{r(R + r\cos u)\cos u - 0}{r^2 (R + r\cos u)^2} = \frac{\cos u}{r(R + r\cos u)} $$
>    - Tại $u \in (-\pi/2, \pi/2)$: $\cos u > 0 \implies K > 0$ (phía ngoài mặt xuyến).
>    - Tại $u = \pm \pi/2$: $\cos u = 0 \implies K = 0$ (đường tròn đỉnh và đáy).
>    - Tại $u \in (\pi/2, 3\pi/2)$: $\cos u < 0 \implies K < 0$ (vùng lõm trong mặt xuyến).
> 
> 4. **Kiểm tra Định lý Gauss-Bonnet**:
>    Tích phân độ cong Gauss trên toàn bộ mặt xuyến:
>    $$ \iint_{T^2} K dA = \int_{-\pi}^\pi \int_{-\pi}^\pi \frac{\cos u}{r(R + r\cos u)} \cdot r(R + r\cos u) du dv $$
>    $$ = \int_{-\pi}^\pi \left( \int_{-\pi}^\pi \cos u du \right) dv = \int_{-\pi}^\pi 0 dv = 0 $$
>    Mặt khác, mặt xuyến có giống $g = 1$, đặc trưng Euler $\chi(T^2) = 2 - 2(1) = 0$.
>    Do đó: $\iint K dA = 2\pi \chi(T^2) = 0$, định lý Gauss-Bonnet hoàn toàn nghiệm đúng!

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Hình học vi phân**
> - ❌ **Quên chuẩn hóa vector pháp tuyến $n$**: Tính $L, M, N$ dùng tích vô hướng với $r_u \times r_v$ mà quên chia $\sqrt{EG - F^2}$, dẫn đến các hệ số bị phóng đại kích thước!
> - ❌ **Định hướng trong định lý Stokes**: Định hướng của biên $\partial M$ phải tương thích với định hướng của mặt $M$ (quy tắc bàn tay phải). Bỏ quên dấu dẫn đến sai lệch toàn bộ dấu của tích phân!
> - ❌ **Nhầm lẫn tích chêm**: Quên tính phản đối xứng $dx \wedge dy = -dy \wedge dx$. Do đó viết $dx \wedge dy \wedge dx = 0$ là đúng, nhưng quên đổi dấu khi hoán vị các dạng bậc lẻ là SAI!
> - ❌ **Độ cong trắc địa $k_g$ của biên**: Trong định lý Gauss-Bonnet có biên, nếu biên không phải là đường trắc địa ($k_g \neq 0$), bắt buộc phải tính thành phần $\int_{\partial M} k_g ds$.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tính tích phân đường $\oint_C (y^2 + z^2) dx + (x^2 + z^2) dy + (x^2 + y^2) dz$ trong đó $C$ là giao tuyến của mặt cầu $x^2 + y^2 + z^2 = 2R x$ và mặt phẳng $x + y = 2R$ ($R > 0$), định hướng ngược chiều kim đồng hồ nhìn từ gốc tọa độ.
> 
> **Lời giải**:
> 1. Xét dạng vi phân $\omega = (y^2 + z^2) dx + (x^2 + z^2) dy + (x^2 + y^2) dz$.
> 2. Tính đạo hàm ngoài $d\omega$:
>    $$ d\omega = d(y^2 + z^2) \wedge dx + d(x^2 + z^2) \wedge dy + d(x^2 + y^2) \wedge dz $$
>    $$ = (2y dy + 2z dz) \wedge dx + (2x dx + 2z dz) \wedge dy + (2x dx + 2y dy) \wedge dz $$
>    $$ = 2(x - y) dx \wedge dy + 2(y - z) dy \wedge dz + 2(z - x) dz \wedge dx $$
> 3. Gọi $S$ là hình elip phẳng bao bởi đường cong $C$ nằm trong mặt phẳng $P: x + y - 2R = 0$.
>    Vector pháp tuyến đơn vị của mặt phẳng: $n = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\right)$.
> 4. Theo định lý Stokes tổng quát:
>    $$ \oint_C \omega = \iint_S d\omega = \iint_S (\text{rot } F) \cdot n dA $$
>    với trường vector $F = (y^2+z^2, x^2+z^2, x^2+y^2)$.
>    $$ \text{rot } F = \nabla \times F = (2y - 2z, 2z - 2x, 2x - 2y) $$
> 5. Tính tích vô hướng:
>    $$ (\text{rot } F) \cdot n = \frac{1}{\sqrt{2}} (2y - 2z) + \frac{1}{\sqrt{2}} (2z - 2x) + 0 = \sqrt{2} (y - x) $$
>    Trên mặt phẳng $S$, $x + y = 2R$. Do tính đối xứng của elip đối với tâm của nó, tích phân của hàm bậc nhất $(y - x)$ qua tâm đối xứng triệt tiêu:
>    $$ \iint_S (y - x) dA = 0 $$
> 6. Kết luận: $\oint_C \omega = 0$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Differential-Geometry]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]