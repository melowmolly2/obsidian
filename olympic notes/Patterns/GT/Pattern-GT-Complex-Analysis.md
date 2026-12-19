---
title: "[Pattern] Phức biến - Cauchy, Thặng dư, Ánh xạ bảo giác, Nguyên lý cực đại"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/phuc-bien
aliases:
  - "[Pattern] Phức biến"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Complex-Analysis]]"
  - "[[Pattern-GT-Complex-Residue]]"
priority: advanced
study_status: todo
---

# 📐 PHỨC BIẾN (COMPLEX ANALYSIS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Hàm chỉnh hình (holomorphic), công thức tích phân Cauchy, định lý thặng dư (Residue), ánh xạ bảo giác, nguyên lý cực đại và ứng dụng tính tích phân thực. Pattern **cao** (Kỷ yếu 2023, 2022, GT 2026 Tuần 5).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Hàm chỉnh hình (Holomorphic / Analytic), điều kiện Cauchy-Riemann, công thức Cauchy, định lý thặng dư (Residue theorem), ánh xạ bảo giác (Conformal mapping), nguyên lý cực đại (Maximum Modulus Principle), bổ đề Jordan, định lý Liouville, định lý Rouché
- **Điều kiện**: $f: \Omega \to \mathbb{C}$ với $\Omega \subset \mathbb{C}$ mở liên thông (miền)
- **Dạng toán thường gặp**:
  - Kiểm tra tính chỉnh hình bằng hệ điều kiện Cauchy-Riemann
  - Tính tích phân đường phức trực tiếp hoặc qua công thức tích phân Cauchy
  - Tính tích phân thực suy rộng $\int_{-\infty}^\infty, \int_0^{2\pi}, \int_0^\infty$ bằng phương pháp thặng dư
  - Xác định số không điểm của đa thức/hàm chỉnh hình trong miền bằng định lý Rouché
  - Tìm ánh xạ bảo giác (Möbius transform) đưa miền này về miền khác (nửa mặt phẳng về đĩa đơn vị)
  - Áp dụng nguyên lý cực đại để đánh giá hàm chỉnh hình

---

## 2. CÁC ĐỊNH LÝ VÀ CÔNG THỨC CỐT LÕI (CHEATSHEET ĐẦY ĐỦ)

### 2.1. Đạo hàm phức và Điều kiện Cauchy-Riemann
> **Định nghĩa**: Hàm $f(z)$ khả vi phức tại $z_0$ nếu tồn tại giới hạn:
> $$ f'(z_0) = \lim_{\Delta z \to 0} \frac{f(z_0 + \Delta z) - f(z_0)}{\Delta z} $$
> Hàm $f$ gọi là **chỉnh hình (holomorphic)** trên miền $\Omega$ nếu khả vi phức tại mọi điểm thuộc $\Omega$.

Viết $f(z) = u(x,y) + i v(x,y)$ với $z = x + iy$:
> [!theorem] **Định lý Cauchy-Riemann**
> $f$ khả vi phức tại $z_0 = x_0 + iy_0$ khi và chỉ khi $u, v$ khả vi thực tại $(x_0, y_0)$ và thỏa mãn hệ phương trình Cauchy-Riemann:
> $$ \frac{\partial u}{\partial x} = \frac{\partial v}{\partial y}, \qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x} $$
> Khi đó: $f'(z) = u_x + i v_x = v_y - i u_y$.

**Hệ quả hàm điều hòa**:
Nếu $f = u + iv$ chỉnh hình thì cả $u$ và $v$ đều là **hàm điều hòa** (harmonic):
$$ \Delta u = \frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0, \qquad \Delta v = 0 $$
$v$ được gọi là **hàm điều hòa liên hợp** của $u$.

### 2.2. Các Định lý Cơ bản của Cauchy
> [!theorem] **Định lý Tích phân Cauchy (Cauchy Integral Theorem)**
> Nếu $f$ chỉnh hình trên miền đơn liên $\Omega$ và $\gamma$ là đường cong kín trơn từng đoạn nằm trong $\Omega$:
> $$ \oint_\gamma f(z) \, dz = 0 $$

> [!theorem] **Công thức Tích phân Cauchy (Cauchy Integral Formula)**
> Cho $\Omega$ đơn liên, $\gamma$ là chu trình kín định hướng dương, $z_0$ nằm trong miền bao bởi $\gamma$:
> $$ f(z_0) = \frac{1}{2\pi i} \oint_\gamma \frac{f(z)}{z - z_0} \, dz $$
> **Đạo hàm cấp cao**: Hàm chỉnh hình khả vi vô hạn, và:
> $$ f^{(n)}(z_0) = \frac{n!}{2\pi i} \oint_\gamma \frac{f(z)}{(z - z_0)^{n+1}} \, dz $$

**Các định lý kinh điển phát sinh**:
1. **Định lý Morera (Đảo của Cauchy)**: Nếu $f$ liên tục trên $\Omega$ và $\oint_\gamma f(z) dz = 0$ với mọi tam giác $\gamma \subset \Omega$, thì $f$ chỉnh hình trên $\Omega$.
2. **Định lý Liouville**: Một hàm nguyên (chỉnh hình trên toàn $\mathbb{C}$) và bị chặn thì phải là hằng số.
3. **Định lý Cơ bản của Đại số**: Mọi đa thức bậc $n \ge 1$ đều có ít nhất một nghiệm phức (chứng minh nhanh bằng Liouville).
4. **Bất đẳng thức Cauchy**: $|f^{(n)}(z_0)| \le \frac{n! M(R)}{R^n}$ với $M(R) = \max_{|z-z_0|=R} |f(z)|$.

### 2.3. Khai triển Chuỗi Laurent và Phân loại Điểm kỳ dị
Cho $f$ chỉnh hình trên hình vành khăn $0 < |z - z_0| < R$. Khi đó $f$ có khai triển duy nhất:
$$ f(z) = \sum_{n=-\infty}^\infty c_n (z - z_0)^n = \underbrace{\sum_{n=0}^\infty c_n (z - z_0)^n}_{\text{Phần đều (Regular)}} + \underbrace{\sum_{n=1}^\infty \frac{c_{-n}}{(z - z_0)^n}}_{\text{Phần chính (Principal)}} $$
với $c_n = \frac{1}{2\pi i} \oint_\gamma \frac{f(w)}{(w - z_0)^{n+1}} \, dw$.

| Loại điểm kỳ dị cô lập $z_0$ | Đặc điểm phần chính chuỗi Laurent | Giới hạn $\lim_{z \to z_0} f(z)$ |
|------------------------------|-----------------------------------|-----------------------------------|
| **Kỳ dị khử được** (Removable) | Không có phần chính ($c_{-n} = 0 \ \forall n \ge 1$) | Giới hạn tồn tại hữu hạn |
| **Cực điểm bậc $m$** (Pole of order $m$) | Phần chính hữu hạn, dừng ở $c_{-m} \neq 0$ | $\lim_{z \to z_0} \vert f(z)\vert = \infty$ |
| **Kỳ dị cốt yếu** (Essential) | Phần chính có vô hạn số hạng khác 0 | Giới hạn không tồn tại (Weierstrass-Casorati) |

### 2.4. Định lý Thặng dư (Residue Theorem)
> **Định nghĩa thặng dư**: Thặng dư của $f$ tại điểm kỳ dị cô lập $z_0$ là hệ số $c_{-1}$ trong khai triển Laurent:
> $$ \text{Res}(f, z_0) = c_{-1} = \frac{1}{2\pi i} \oint_\gamma f(z) \, dz $$

> [!theorem] **Định lý Thặng dư**
> Cho $\Omega$ là miền bị chặn với biên $\partial\Omega$ định hướng dương, $f$ chỉnh hình trên $\overline{\Omega}$ ngoại trừ hữu hạn điểm kỳ dị $z_1, \dots, z_k$ bên trong $\Omega$:
> $$ \oint_{\partial\Omega} f(z) \, dz = 2\pi i \sum_{j=1}^k \text{Res}(f, z_j) $$

**Công thức tính nhanh thặng dư**:
1. **Cực điểm đơn ($m=1$)**:
   $$ \text{Res}(f, z_0) = \lim_{z \to z_0} (z - z_0) f(z) $$
   Đặc biệt, nếu $f(z) = \frac{P(z)}{Q(z)}$ với $P(z_0) \neq 0, Q(z_0) = 0, Q'(z_0) \neq 0$:
   $$ \text{Res}(f, z_0) = \frac{P(z_0)}{Q'(z_0)} $$
2. **Cực điểm bậc $m \ge 2$**:
   $$ \text{Res}(f, z_0) = \frac{1}{(m-1)!} \lim_{z \to z_0} \frac{d^{m-1}}{dz^{m-1}} \left[ (z - z_0)^m f(z) \right] $$
3. **Thặng dư tại vô cùng**:
   $$ \text{Res}(f, \infty) = -\text{Res}\left(\frac{1}{z^2} f\left(\frac{1}{z}\right), 0\right) $$
   Tổng tất cả các thặng dư (kể cả vô cùng) bằng $0$: $\sum_{z_j} \text{Res}(f, z_j) + \text{Res}(f, \infty) = 0$.

### 2.5. Định lý Rouché và Nguyên lý Árgument
> [!theorem] **Định lý Rouché**
> Cho $f, g$ chỉnh hình trong và trên đường cong kín đơn giản $\gamma$. Nếu trên $\gamma$ thỏa mãn bất đẳng thức ngặt:
> $$ |f(z) - g(z)| < |f(z)| \quad \forall z \in \gamma \quad (\text{hoặc } |g(z)| < |f(z)| \text{ khi xét } f+g) $$
> thì $f$ và $g$ (hoặc $f$ và $f+g$) có **cùng số không điểm** (tính cả bội) bên trong $\gamma$.

> [!theorem] **Nguyên lý Árgument**
> Nếu $f$ là hàm phân hình (meromorphic) bên trong và trên $\gamma$, không có không điểm hay cực điểm trên $\gamma$:
> $$ \frac{1}{2\pi i} \oint_\gamma \frac{f'(z)}{f(z)} \, dz = Z - P $$
> với $Z$ là số không điểm, $P$ là số cực điểm bên trong $\gamma$ (tính cả bội).

### 2.6. Nguyên lý Cực đại và Bổ đề Schwarz
> [!theorem] **Nguyên lý Cực đại Môđun (Maximum Modulus Principle)**
> Nếu $f$ chỉnh hình trên miền $\Omega$ bị chặn và liên tục trên $\overline{\Omega}$, thì:
> $$ \max_{z \in \overline{\Omega}} |f(z)| = \max_{z \in \partial\Omega} |f(z)| $$
> Nếu $|f(z)|$ đạt cực đại tại một điểm trong $\Omega$ thì $f$ là hàm hằng trên $\Omega$.

> [!theorem] **Bổ đề Schwarz**
> Cho $f: \mathbb{D} \to \mathbb{D}$ (đĩa đơn vị $|z|<1$) chỉnh hình với $f(0) = 0$. Khi đó:
> 1. $|f(z)| \le |z|$ với mọi $z \in \mathbb{D}$
> 2. $|f'(0)| \le 1$
> Nếu tồn tại $z_0 \neq 0$ sao cho $|f(z_0)| = |z_0|$ hoặc $|f'(0)| = 1$, thì $f(z) = e^{i\theta} z$ (phép quay).

---

## 3. THUẬT TOÁN TÍNH TÍCH PHÂN THỰC BẰNG THẶNG DƯ

| Dạng tích phân | Contour lựa chọn | Công thức/Kỹ thuật |
|----------------|------------------|-------------------|
| $\int_0^{2\pi} R(\cos\theta, \sin\theta) d\theta$ | Đường tròn đơn vị $\vert z\vert = 1$ | Đặt $z = e^{i\theta}$, $d\theta = \frac{dz}{iz}$, $\cos\theta = \frac{z+z^{-1}}{2}$, $\sin\theta = \frac{z-z^{-1}}{2i}$ |
| $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} dx$ ($\deg Q \ge \deg P + 2$) | Bán nguyệt trên $C_R \cup [-R,R]$ | Lấy tổng thặng dư các cực điểm có $\text{Im}(z_k) > 0$. $\int_{C_R} \to 0$ theo bổ đề ước lượng |
| $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} \cos(ax) dx$ ($a>0$) | Bán nguyệt trên nửa mặt phẳng trên | Xét $f(z) = \frac{P(z)}{Q(z)} e^{iaz}$. Dùng **bổ đề Jordan**: $\deg Q \ge \deg P + 1$ là đủ |
| $\int_0^\infty x^{\alpha-1} f(x) dx$ ($0 < \alpha < 1$) | Contour chìa khóa (Keyhole contour) | Tránh vết cắt nhánh $[0, \infty)$ của hàm đa trị $z^{\alpha-1}$ |

---

## 4. VÍ DỤ MINH HỌA CHI TIẾT

### Ví dụ 1: Tính tích phân hàm lượng giác trên $[0, 2\pi]$
> **Đề bài**: Tính $I = \int_0^{2\pi} \frac{d\theta}{2 + \cos\theta}$.
> 
> **Giải**:
> Đặt $z = e^{i\theta}$, khi đó $\cos\theta = \frac{z + z^{-1}}{2} = \frac{z^2+1}{2z}$, và $d\theta = \frac{dz}{iz}$. Đường tròn $\gamma: |z|=1$.
> $$ I = \oint_{|z|=1} \frac{\frac{dz}{iz}}{2 + \frac{z^2+1}{2z}} = \oint_{|z|=1} \frac{2 \, dz}{i(z^2 + 4z + 1)} $$
> Nghiệm của mẫu: $z^2 + 4z + 1 = 0 \Rightarrow z_1 = -2 + \sqrt{3}, \ z_2 = -2 - \sqrt{3}$.
> Chỉ có $z_1 = -2 + \sqrt{3} \approx -0.268$ nằm bên trong đường tròn $|z|=1$.
> Thặng dư tại cực điểm đơn $z_1$:
> $$ \text{Res}\left( \frac{2}{i(z^2+4z+1)}, z_1 \right) = \left. \frac{2}{i(2z+4)} \right|_{z=z_1} = \frac{2}{i(2\sqrt{3})} = \frac{1}{i\sqrt{3}} $$
> Áp dụng định lý thặng dư:
> $$ I = 2\pi i \cdot \frac{1}{i\sqrt{3}} = \frac{2\pi}{\sqrt{3}} $$

### Ví dụ 2: Tích phân suy rộng với hàm mũ/lượng giác (Bổ đề Jordan)
> **Đề bài**: Tính $I = \int_{-\infty}^\infty \frac{\cos x}{x^2 + 1} \, dx$.
> 
> **Giải**:
> Xét hàm phức $f(z) = \frac{e^{iz}}{z^2 + 1}$. Cực điểm: $z = \pm i$.
> Chọn đường cong kín $\Gamma_R = [-R, R] \cup C_R$ với $C_R = \{Re^{i\theta}: \theta \in [0, \pi]\}$ nằm ở nửa mặt phẳng trên.
> Điểm kỳ dị nằm trong $\Gamma_R$ ($R>1$) là $z = i$.
> Thặng dư tại $z = i$:
> $$ \text{Res}(f, i) = \lim_{z \to i} (z - i) \frac{e^{iz}}{(z-i)(z+i)} = \frac{e^{i^2}}{2i} = \frac{e^{-1}}{2i} $$
> Theo định lý thặng dư:
> $$ \oint_{\Gamma_R} f(z) \, dz = 2\pi i \cdot \frac{e^{-1}}{2i} = \frac{\pi}{e} $$
> Mặt khác: $\oint_{\Gamma_R} f(z) dz = \int_{-R}^R \frac{e^{ix}}{x^2+1} dx + \int_{C_R} \frac{e^{iz}}{z^2+1} dz$.
> Áp dụng Bổ đề Jordan: Với $z \in C_R$, $|e^{iz}| = e^{-\text{Im}(z)} \le 1$, $|z^2+1| \ge R^2 - 1$:
> $$ \left| \int_{C_R} \frac{e^{iz}}{z^2+1} dz \right| \le \frac{1}{R^2-1} \cdot \pi R \to 0 \quad \text{khi } R \to \infty $$
> Cho $R \to \infty$: $\int_{-\infty}^\infty \frac{e^{ix}}{x^2+1} dx = \frac{\pi}{e}$.
> Lấy phần thực hai vế:
> $$ \int_{-\infty}^\infty \frac{\cos x}{x^2+1} dx = \frac{\pi}{e} $$

### Ví dụ 3: Đếm số nghiệm bằng định lý Rouché
> **Đề bài**: Xác định số nghiệm của phương trình $z^7 - 5z^3 + 12 = 0$ trong hình vành khăn $1 < |z| < 2$.
> 
> **Giải**:
> Gọi $P(z) = z^7 - 5z^3 + 12$.
> 
> **1. Xét trên đường tròn $|z| = 2$**:
> Chọn $f(z) = z^7$ và $g(z) = -5z^3 + 12$.
> Trên $|z|=2$: $|f(z)| = |z|^7 = 2^7 = 128$.
> $|g(z)| \le 5|z|^3 + 12 = 5(8) + 12 = 52$.
> Vì $|g(z)| < |f(z)|$ trên $|z|=2$, theo định lý Rouché, $P(z) = f(z) + g(z)$ có cùng số nghiệm với $f(z) = z^7$ trong đĩa $|z|<2$.
> Do đó $P(z)$ có **7 nghiệm** trong $|z| < 2$.
> 
> **2. Xét trên đường tròn $|z| = 1$**:
> Chọn $f_1(z) = 12$ và $g_1(z) = z^7 - 5z^3$.
> Trên $|z|=1$: $|f_1(z)| = 12$.
> $|g_1(z)| \le |z|^7 + 5|z|^3 = 1 + 5 = 6$.
> Vì $|g_1(z)| < |f_1(z)|$ trên $|z|=1$, $P(z)$ có cùng số nghiệm với $f_1(z) = 12$ trong đĩa $|z|<1$.
> Nhưng hàm hằng 12 không có nghiệm nào, nên $P(z)$ có **0 nghiệm** trong $|z| < 1$.
> 
> Trên $|z|=1$, $|P(z)| \ge 12 - 6 = 6 > 0$ nên không có nghiệm trên biên.
> **Kết luận**: Số nghiệm của $P(z)$ trong hình vành khăn $1 < |z| < 2$ là $7 - 0 = \mathbf{7}$ nghiệm.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (SAI LẦM HAY MẮC PHẢI)

> [!warning] **Sai lầm thường gặp - CẦN TRÁNH**
> - ❌ **Dùng $\cos x$ thay vì $e^{ix}$ trên cung tròn**: Khi tính $\int \frac{\cos x}{x^2+1}$, nếu lấy hàm phức $\frac{\cos z}{z^2+1}$ thì trên $C_R$, $|\cos z| = |\frac{e^{iz}+e^{-iz}}{2}| \sim \frac{e^R}{2} \to \infty$, tích phân trên cung KHÔNG tiến về 0! **Phải dùng $e^{iaz}$ rồi lấy phần thực**.
> - ❌ **Quên hệ số $2\pi i$**: Quên nhân $2\pi i$ sau khi cộng tất cả các thặng dư.
> - ❌ **Nhầm điểm cực điểm nằm ngoài contour**: Tính cả thặng dư của các cực điểm nằm ở nửa mặt phẳng dưới ($\text{Im}(z) < 0$) khi contour là nửa mặt phẳng trên.
> - ❌ **Bậc của cực điểm**: Áp dụng công thức cực điểm đơn cho cực điểm bội $m \ge 2$, bỏ quên đạo hàm cấp $m-1$ và hệ số $\frac{1}{(m-1)!}$.
> - ❌ **Định lý Rouché**: Đánh giá bất đẳng thức không ngặt ($\le$ thay vì $<$) hoặc chọn hàm phân rã sai khiến bất đẳng thức bị đảo chiều.
> - ❌ **Đa trị của Logarithm và Căn bậc $\alpha$**: Không quy ước vết cắt nhánh (branch cut), dẫn đến sai dấu hoặc sai hệ số khi tích phân qua hai mép của vết cắt.

---

## 6. MẪU GIẢI CHUẨN CHO BÀI TOÁN TÍCH PHÂN OLP

> **Mẫu lời giải**:
> **Bài toán**: Tính tích phân thực $I = \int_{-\infty}^\infty f(x) dx$.
> 
> **Giải**:
> 
> **Bước 1: Chọn hàm phức mở rộng và contour tích phân**
> Xét hàm biến phức $F(z) = \dots$ sao cho khi $z = x \in \mathbb{R}$ thì $F(x) = f(x)$ (hoặc $\text{Re}(F(x)) = f(x)$).
> Chọn đường cong đóng $\Gamma_R = [-R, R] \cup C_R$ định hướng dương, với $C_R = \{Re^{i\theta}: \theta \in [0, \pi]\}$.
> 
> **Bước 2: Xác định và phân loại các điểm kỳ dị**
> Giải phương trình mẫu số: các cực điểm của $F(z)$ là $z_1, z_2, \dots$
> Với $R$ đủ lớn, các cực điểm nằm bên trong $\Gamma_R$ (tức có phần ảo dương $\text{Im}(z_k) > 0$) là: $z_1, \dots, z_p$.
> 
> **Bước 3: Tính thặng dư tại các cực điểm bên trong contour**
> Tại mỗi cực điểm $z_k$:
> $\text{Res}(F, z_k) = \dots$
> Tổng thặng dư: $\sum_{k=1}^p \text{Res}(F, z_k) = \dots$
> 
> **Bước 4: Áp dụng định lý thặng dư Cauchy**
> $$ \oint_{\Gamma_R} F(z) dz = 2\pi i \sum_{k=1}^p \text{Res}(F, z_k) = \dots $$
> 
> **Bước 5: Đánh giá tích phân trên cung cong $C_R$**
> Áp dụng Bổ đề ước lượng tích phân $ML$ hoặc Bổ đề Jordan:
> Khi $R \to \infty$, chứng minh $\left| \int_{C_R} F(z) dz \right| \le \dots \to 0$.
> 
> **Bước 6: Cho $R \to \infty$ và kết luận**
> Ta có $\lim_{R\to\infty} \int_{-R}^R F(x) dx = \oint_{\Gamma_R} F(z) dz$.
> Suy ra $I = \dots$

---

## 7. LIÊN KẾT TÀI LIỆU

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Complex-Analysis]]
- **File chuyên đề thặng dư**: [[Pattern-GT-Complex-Residue]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]