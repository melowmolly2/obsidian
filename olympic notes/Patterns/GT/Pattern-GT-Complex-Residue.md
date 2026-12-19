---
title: "[Pattern] Giải tích phức - Định lý Thặng dư & Tích phân thực qua đường kín"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/phuc-bien
aliases:
  - "[Pattern] Thặng dư phức"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Complex-Residue]]"
  - "[[Pattern-GT-Complex-Analysis]]"
priority: advanced
study_status: todo
---

# 📐 GIẢI TÍCH PHỨC - ĐỊNH LÝ THẶNG DƯ (RESIDUE) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Phương pháp tính tích phân thực suy rộng $\int_{-\infty}^\infty f(x)dx$, tích phân lượng giác $\int_0^{2\pi} R(\cos\theta, \sin\theta)d\theta$, tích phân Fourier bằng bổ đề Jordan, kỹ thuật làm lệch contour (Indented contour) và contour chìa khóa (Keyhole contour). Pattern **rất quan trọng, xuất hiện liên tục trong OLP** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 6).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Thặng dư (Residue), cực điểm bậc $m$ (Pole of order $m$), bổ đề Jordan (Jordan's Lemma), contour nửa đường tròn (Semicircle contour), tích phân chính Cauchy (Cauchy Principal Value - p.v.), contour hình quạt (Sector contour), contour chìa khóa (Keyhole contour), contour chữ nhật (Rectangular contour).
- **Dạng toán điển hình trong OLP**:
  - Tích phân phân thức hữu tỷ: $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} dx$ với $\deg Q \ge \deg P + 2$
  - Tích phân biến đổi Fourier: $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} \cos(ax) dx$, $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} \sin(ax) dx$
  - Tích phân lượng giác tuần hoàn: $\int_0^{2\pi} \frac{d\theta}{a + b\cos\theta + c\sin\theta}$
  - Tích phân có kỳ dị trên trục thực (phải khoét nửa đường tròn quanh điểm kỳ dị): $\int_0^\infty \frac{\sin x}{x} dx$, $\int_{-\infty}^\infty \frac{1 - \cos x}{x^2} dx$
  - Tích phân hàm lũy thừa phân số: $\int_0^\infty \frac{x^{\alpha-1}}{1 + x} dx$ ($0 < \alpha < 1$)
  - Tích phân hàm mũ hoặc hyperbolic dọc theo contour chữ nhật: $\int_{-\infty}^\infty \frac{e^{ax}}{1 + e^x} dx$ ($0 < a < 1$)

---


> [!info] Minh họa trực quan
> ![[viz_olp_complex_contours.png]]
> *Ba đường cong tích phân phức kinh điển: bán nguyệt Jordan, khuyết tại $0$, và lỗ khóa (branch cut)*

## 2. CÁC ĐỊNH LÝ VÀ CÔNG THỨC CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định nghĩa và Cách tính Thặng dư (Residue)
Cho hàm $f(z)$ giải tích trong hình vành khăn $0 < |z - z_0| < R$. Khai triển Laurent của $f(z)$ tại $z_0$:
$$ f(z) = \sum_{n=-\infty}^\infty c_n (z - z_0)^n $$
Thặng dư của $f(z)$ tại $z_0$ chính là hệ số $c_{-1}$:
$$ \text{Res}(f, z_0) = c_{-1} = \frac{1}{2\pi i} \oint_{|z-z_0|=\rho} f(z) dz $$

| Loại cực điểm | Công thức tổng quát | Trường hợp đặc biệt quan trọng |
|---------------|----------------------|--------------------------------|
| **Cực điểm đơn ($m=1$)** | $\text{Res}(f, z_0) = \lim_{z \to z_0} (z - z_0) f(z)$ | Nếu $f(z) = \frac{P(z)}{Q(z)}$ với $P(z_0) \neq 0, Q(z_0) = 0, Q'(z_0) \neq 0$:<br>$$\text{Res}(f, z_0) = \frac{P(z_0)}{Q'(z_0)}$$ |
| **Cực điểm bội $m \ge 2$** | $\text{Res}(f, z_0) = \frac{1}{(m-1)!} \lim_{z \to z_0} \frac{d^{m-1}}{dz^{m-1}} \left[ (z - z_0)^m f(z) \right]$ | Cực điểm bậc 2 ($m=2$):<br>$$\text{Res}(f, z_0) = \lim_{z \to z_0} \frac{d}{dz} \left[ (z - z_0)^2 f(z) \right]$$ |
| **Thặng dư tại vô cùng** | $\text{Res}(f, \infty) = -\text{Res}\left( \frac{1}{z^2} f\left(\frac{1}{z}\right), 0 \right)$ | Định lý tổng thặng dư:<br>$$\sum_{k} \text{Res}(f, z_k) + \text{Res}(f, \infty) = 0$$ |

### 2.2. Định lý Thặng dư Cauchy
> [!theorem] **Định lý Thặng dư**
> Cho $\Gamma$ là chu trình kín đơn, định hướng dương bao quanh miền $\Omega$. Nếu $f(z)$ chỉnh hình trên $\Gamma$ và bên trong $\Omega$, ngoại trừ một số hữu hạn các điểm kỳ dị cô lập $z_1, z_2, \dots, z_k$ nằm bên trong $\Omega$, thì:
> $$ \oint_\Gamma f(z) dz = 2\pi i \sum_{j=1}^k \text{Res}(f, z_j) $$

### 2.3. Bổ đề Jordan và Bổ đề Cung tròn lớn
> [!theorem] **Bổ đề Jordan (Jordan's Lemma)**
> Cho $C_R = \{ z \in \mathbb{C} : z = R e^{i\theta}, \theta \in [0, \pi] \}$ là nửa đường tròn trên bán kính $R$.
> Nếu hàm $g(z)$ liên tục trên $C_R$ và thỏa mãn:
> $$ M_R = \max_{z \in C_R} |g(z)| \xrightarrow{R \to \infty} 0 $$
> thì với mọi hằng số thực $a > 0$:
> $$ \lim_{R \to \infty} \int_{C_R} g(z) e^{iaz} dz = 0 $$

> [!important] **So sánh điều kiện triệt tiêu tích phân trên cung $C_R$**
> - **Khi không có thừa số mũ $e^{iaz}$**: Cần $|f(z)| \le \frac{M}{R^{1+\epsilon}}$ (tức là $\deg Q \ge \deg P + 2$ với phân thức hữu tỷ), khi đó $\int_{C_R} f(z) dz \to 0$.
> - **Khi có thừa số mũ $e^{iaz}$ ($a>0$)**: Theo Bổ đề Jordan, chỉ cần $|g(z)| \to 0$ (tức là $\deg Q \ge \deg P + 1$), tích phân $\int_{C_R} g(z) e^{iaz} dz \to 0$.

### 2.4. Bổ đề Cung tròn nhỏ quanh cực điểm đơn trên trục thực
> [!theorem] **Bổ đề Cung tròn nhỏ (Fractional Residue Theorem)**
> Giả sử $f(z)$ có một cực điểm đơn tại $z_0$ với thặng dư $\text{Res}(f, z_0)$. Gọi $C_\epsilon = \{ z_0 + \epsilon e^{i\theta} : \theta \in [\alpha, \beta] \}$ là cung tròn bán kính $\epsilon$ đi từ góc $\alpha$ đến góc $\beta$ (ngược chiều kim đồng hồ). Khi đó:
> $$ \lim_{\epsilon \to 0} \int_{C_\epsilon} f(z) dz = i (\beta - \alpha) \text{Res}(f, z_0) $$
> **Hệ quả cực kỳ thông dụng**: Nếu đi theo chiều kim đồng hồ qua nửa đường tròn trên trục thực ($\alpha = \pi \to 0$):
> $$ \lim_{\epsilon \to 0} \int_{C_\epsilon} f(z) dz = -i \pi \text{Res}(f, z_0) $$

---

## 3. CÁC DẠNG CONTOUR VÀ CHIẾN LƯỢC CHỌN

| Loại tích phân | Contour sử dụng | Công thức/Kỹ thuật then chốt |
|----------------|-----------------|------------------------------|
| $\int_0^{2\pi} R(\cos\theta, \sin\theta) d\theta$ | Đường tròn đơn vị $\vert z\vert = 1$ | $z = e^{i\theta}, d\theta = \frac{dz}{iz}$, $\cos\theta = \frac{z^2+1}{2z}, \sin\theta = \frac{z^2-1}{2iz}$ |
| $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} dx$ ($\deg Q \ge \deg P + 2$) | Nửa mặt phẳng trên: $[-R, R] \cup C_R$ | $2\pi i \sum_{\text{Im}(z_k)>0} \text{Res}(f, z_k)$ |
| $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} \cos(ax) dx$ ($a>0$) | Nửa mặt phẳng trên với hàm $f(z)e^{iaz}$ | Lấy phần thực $\text{Re}\left( 2\pi i \sum_{\text{Im}>0} \text{Res} \right)$ |
| $\int_{-\infty}^\infty \frac{\sin x}{x} dx$ (kỳ dị tại $x=0$) | Nửa mặt phẳng trên khoét gốc tọa độ $C_\epsilon$ | $\int_{-\infty}^\infty = i\pi \text{Res}(f, 0)$ |
| $\int_0^\infty \frac{x^{\alpha-1}}{1+x} dx$ ($0 < \alpha < 1$) | Contour chìa khóa (Keyhole) quanh $[0, \infty)$ | $(1 - e^{i2\pi\alpha}) I = 2\pi i \sum \text{Res}$ |
| $\int_{-\infty}^\infty \frac{e^{ax}}{1+e^x} dx$ ($0 < a < 1$) | Hình chữ nhật: $[-R, R] \times [0, 2\pi i]$ | Đáy trên triệt tiêu hoặc tỷ lệ với đáy dưới nhờ tính tuần hoàn |
| $\int_0^\infty \cos(x^2) dx$ (Fresnel) | Hình quạt góc $\pi/4$: $[0, R] \cup C_R \cup [R e^{i\pi/4}, 0]$ | Dọc tia $z = r e^{i\pi/4}$ hàm trở thành tích phân Gauss $e^{-r^2}$ |

---

## 4. BẢNG TỔNG HỢP CÁC KẾT QUẢ KINH ĐIỂN OLP (PHẢI NHỚ)

| Tích phân | Kết quả | Phương pháp / Điểm mấu chốt |
|-----------|---------|------------------------------|
| $\int_{-\infty}^\infty \frac{dx}{1 + x^2}$ | $\pi$ | Cực điểm $z = i$, thặng dư $\frac{1}{2i}$ |
| $\int_{-\infty}^\infty \frac{dx}{(1 + x^2)^2}$ | $\frac{\pi}{2}$ | Cực điểm bậc 2 tại $z = i$, thặng dư $\frac{1}{4i}$ |
| $\int_{-\infty}^\infty \frac{\cos(ax)}{1 + x^2} dx$ ($a \ge 0$) | $\pi e^{-a}$ | Bổ đề Jordan, thặng dư tại $z = i$ của $\frac{e^{iaz}}{1+z^2}$ |
| $\int_0^\infty \frac{\sin x}{x} dx$ | $\frac{\pi}{2}$ | Contour thụt lề quanh 0, hàm $\frac{e^{iz}}{z}$ |
| $\int_0^{2\pi} \frac{d\theta}{a + b\cos\theta}$ ($a > \vert b\vert > 0$) | $\frac{2\pi}{\sqrt{a^2 - b^2}}$ | Cực điểm bên trong $\vert z\vert=1$ là nghiệm có môđun nhỏ |
| $\int_0^\infty \frac{x^{p-1}}{1 + x} dx$ ($0 < p < 1$) | $\frac{\pi}{\sin(\pi p)}$ | Contour chìa khóa, vết cắt nhánh $[0, \infty)$ |
| $\int_0^\infty \frac{\ln x}{1 + x^2} dx$ | $0$ | Dùng contour nửa đường tròn khoét 0, hoặc đổi biến $x = 1/t$ |
| $\int_0^\infty \frac{(\ln x)^2}{1 + x^2} dx$ | $\frac{\pi^3}{8}$ | Nửa đường tròn khoét 0 với hàm $f(z) = \frac{(\text{Log } z)^2}{1+z^2}$ |
| $\int_0^\infty \cos(x^2) dx = \int_0^\infty \sin(x^2) dx$ | $\frac{1}{2}\sqrt{\frac{\pi}{2}}$ | Tích phân Fresnel, contour quạt góc $\pi/4$ |

---

## 5. THUẬT TOÁN TÍNH TÍCH PHÂN TỪNG BƯỚC

```mermaid
graph TD
    A["Nhận dạng loại tích phân"] --> B{"Có dạng lượng giác thuần túy trên 0..2pi?"}
    B -- "Có" --> C["Đặt z = exp i theta, tích phân trên |z|=1"]
    B -- "Không" --> D{"Có chứa cos ax, sin ax hay không?"}
    D -- "Có" --> E["Chuyển sang exp iaz, dùng Bổ đề Jordan"]
    D -- "Không" --> F{"Có chứa x^a hay ln x?"}
    F -- "Có" --> G["Dùng Keyhole Contour hoặc Semicircle khoét 0"]
    F -- "Không" --> H["Dùng Semicircle nửa mặt phẳng trên"]
    C --> I["Tìm cực điểm & tính Thặng dư"]
    E --> I
    G --> I
    H --> I
    I --> J["Áp dụng Định lý Thặng dư"]
    J --> K["Cho R -> inf, epsilon -> 0 và kết luận"]
```

---

## 6. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tích phân phân thức bậc cao có cực điểm bội
> **Đề bài**: Tính $I = \int_{-\infty}^\infty \frac{dx}{(x^2 + 1)^2 (x^2 + 4)}$.
> 
> **Lời giải**:
> Xét hàm phức $f(z) = \frac{1}{(z^2 + 1)^2 (z^2 + 4)} = \frac{1}{(z-i)^2 (z+i)^2 (z-2i)(z+2i)}$.
> Bậc của mẫu là $2 \times 2 + 2 = 6$, bậc tử là 0. Hiệu số bậc $6 - 0 = 6 \ge 2$, nên tích phân trên cung $C_R$ nửa mặt phẳng trên triệt tiêu khi $R \to \infty$.
> Các cực điểm trong nửa mặt phẳng trên ($\text{Im}(z) > 0$):
> 1. $z = 2i$: Cực điểm đơn.
>    $$ \text{Res}(f, 2i) = \left. \frac{1}{(z^2+1)^2 (z+2i)} \right|_{z=2i} = \frac{1}{((2i)^2+1)^2 (4i)} = \frac{1}{(-3)^2 (4i)} = \frac{1}{36i} = -\frac{i}{36} $$
> 2. $z = i$: Cực điểm bậc 2.
>    Đặt $g(z) = (z-i)^2 f(z) = \frac{1}{(z+i)^2 (z^2+4)}$.
>    $$ \text{Res}(f, i) = \lim_{z \to i} g'(z) $$
>    Tính đạo hàm qua logarit:
>    $$ \ln g(z) = -2\ln(z+i) - \ln(z^2+4) \implies \frac{g'(z)}{g(z)} = -\frac{2}{z+i} - \frac{2z}{z^2+4} $$
>    Tại $z = i$:
>    $$ g(i) = \frac{1}{(2i)^2 (i^2+4)} = \frac{1}{(-4)(3)} = -\frac{1}{12} $$
>    $$ \frac{g'(i)}{g(i)} = -\frac{2}{2i} - \frac{2i}{3} = i - \frac{2i}{3} = \frac{i}{3} $$
>    Suy ra:
>    $$ \text{Res}(f, i) = g'(i) = g(i) \cdot \frac{i}{3} = -\frac{1}{12} \cdot \frac{i}{3} = -\frac{i}{36} $$
> Tổng thặng dư:
> $$ \sum \text{Res} = -\frac{i}{36} - \frac{i}{36} = -\frac{i}{18} $$
> Áp dụng định lý thặng dư:
> $$ I = 2\pi i \left( -\frac{i}{18} \right) = \frac{2\pi}{18} = \frac{\pi}{9} $$

---

## 7. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Danh sách lỗi sai nghiêm trọng cần loại bỏ**
> - ❌ **Quên hệ số $\frac{1}{(m-1)!}$ ở cực bội**: Với cực bậc 2 thì $(2-1)! = 1$ nên hay quên, nhưng với cực bậc 3 ($m=3$) thì thiếu hệ số $\frac{1}{2!} = \frac{1}{2}$ sẽ dẫn đến sai toàn bộ bài toán!
> - ❌ **Nhầm chiều đi của cung nhỏ $\epsilon$**: Khi đi từ $-R$ đến $R$, để tránh điểm $x=0$, cung tròn nhỏ $C_\epsilon$ đi từ $-\epsilon$ đến $\epsilon$ qua nửa mặt phẳng trên sẽ chạy **cùng chiều kim đồng hồ** (góc từ $\pi \to 0$). Do đó giới hạn là **$-i\pi \text{Res}$**, dấu TRỪ là bắt buộc!
> - ❌ **Dùng $\sin x$ trực tiếp trong hàm phức**: Khi tính $\int \frac{\sin x}{x}$, hàm $\sin z = \frac{e^{iz} - e^{-iz}}{2i}$ có chứa $e^{-iz}$. Trên nửa mặt phẳng trên ($\text{Im}(z) = y > 0$), $|e^{-iz}| = e^y \to \infty$ rất nhanh, không thể áp dụng Jordan! **Phải dùng $e^{iz}$ rồi lấy phần ảo $\text{Im}$**.
> - ❌ **Quên xét điều kiện $a > 0$ trong Bổ đề Jordan**: Nếu $a < 0$, hàm $e^{iaz}$ triệt tiêu ở nửa mặt phẳng **dưới** ($\text{Im}(z) < 0$), không phải nửa mặt phẳng trên!
> - ❌ **Nhầm lẫn điểm cực nằm trên biên đường tròn $|z|=1$**: Trong tích phân lượng giác, nếu mẫu có nghiệm $|z|=1$ thì tích phân phân kỳ (không tồn tại tích phân Riemann thông thường). Cần kiểm tra kỹ $a^2 > b^2$.

---

## 8. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Lời giải mẫu hoàn chỉnh**:
> **Bài toán**: Tính tích phân $I = \int_{-\infty}^\infty \frac{\cos(2x)}{x^2+9} dx$.
> 
> **Lời giải**:
> 1. Xét hàm phức $f(z) = \frac{e^{2iz}}{z^2+9}$. Ta có $\text{Re}(f(x)) = \frac{\cos(2x)}{x^2+9}$ với mọi $x \in \mathbb{R}$.
> 2. Chọn contour kín $\Gamma_R = [-R, R] \cup C_R$ định hướng dương, trong đó $C_R = \{ z = R e^{i\theta} : \theta \in [0, \pi] \}$ với bán kính $R > 3$.
> 3. Hàm $f(z)$ có hai cực điểm đơn tại $z = \pm 3i$. Chỉ có điểm $z = 3i$ nằm ở nửa mặt phẳng trên (bên trong $\Gamma_R$).
> 4. Thặng dư của $f(z)$ tại $z = 3i$:
>    $$ \text{Res}(f, 3i) = \lim_{z \to 3i} (z - 3i) \frac{e^{2iz}}{(z-3i)(z+3i)} = \frac{e^{2i(3i)}}{6i} = \frac{e^{-6}}{6i} $$
> 5. Áp dụng định lý thặng dư Cauchy:
>    $$ \oint_{\Gamma_R} f(z) dz = 2\pi i \cdot \text{Res}(f, 3i) = 2\pi i \cdot \frac{e^{-6}}{6i} = \frac{\pi e^{-6}}{3} $$
> 6. Phân tích tích phân:
>    $$ \int_{-R}^R \frac{e^{2ix}}{x^2+9} dx + \int_{C_R} \frac{e^{2iz}}{z^2+9} dz = \frac{\pi}{3e^6} $$
> 7. Đánh giá trên cung $C_R$: Vì $a = 2 > 0$ và $\lim_{R \to \infty} \max_{z \in C_R} \left| \frac{1}{z^2+9} \right| \le \lim_{R \to \infty} \frac{1}{R^2-9} = 0$, theo Bổ đề Jordan ta có:
>    $$ \lim_{R \to \infty} \int_{C_R} \frac{e^{2iz}}{z^2+9} dz = 0 $$
> 8. Cho $R \to \infty$ và lấy phần thực hai vế:
>    $$ I = \int_{-\infty}^\infty \frac{\cos(2x)}{x^2+9} dx = \frac{\pi}{3e^6} $$

---

## 9. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Complex-Residue]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]