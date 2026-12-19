---
title: "[Pattern-Ex] Tích Phân Kép - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern-Ex] Tích phân kép và đổi thứ tự tích phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Double-Integral-Change-Order]]"
  - "[[Pattern-GT-Change-Variables]]"
  - "[[Pattern-GT-Improper-Integral]]"
priority: core
study_status: todo
---

# 🎯 TÍCH PHÂN KÉP & ĐỔI THỨ TỰ TÍCH PHÂN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Đổi thứ tự tích phân kép / Tọa độ cực / Biến đổi Jacobian trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 4 | Đổi thứ tự cho hàm mũ $\int_0^1 \int_x^1 e^{y^2} dy dx$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=5\|Giải tích tuần 4 (Tích phân).pdf]] | 5 | ⭐⭐ | | | Miền tam giác |
| 2 | GT 2026 Tuần 4 | Tọa độ cực cho hàm Gauss trên đĩa tròn $\iint_{x^2+y^2\le 1} e^{-(x^2+y^2)} dxdy$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=6\|Giải tích tuần 4 (Tích phân).pdf]] | 6 | ⭐⭐ | | | $dx dy = r dr d\theta$ |
| 3 | GT 2026 Tuần 4 | Biến đổi afin $u=x+y, v=x-y$ trên hình vuông | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=7\|Giải tích tuần 4 (Tích phân).pdf]] | 7 | ⭐⭐⭐ | | | $\vert J\vert = 1/2$ |
| 4 | Kỷ yếu 2023 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=18\|OTSV2023_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Tích phân suy rộng Gauss hai chiều |
| 5 | Kỷ yếu 2022 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=28\|OTSV2022_Ky_yeu.pdf]] | 28 | ⭐⭐⭐ | | | Biến đổi tam giác cho $\iint \frac{\sin(x+y)}{x+y} dxdy$ |
| 6 | Kỷ yếu 2019 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=18\|OTSV2019_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Tích phân trên miền elip, Jacobian $ab r$ |
| 7 | `Tai Lieu Giai Tich.pdf` | Đổi thứ tự tích phân miền parabol $\int_0^1 \int_{x^2}^x f(x, y) dy dx$ | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=50\|Tai Lieu Giai Tich.pdf]] | 50 | ⭐⭐ | | | $y \le x \le \sqrt{y}$ |
| 8 | Đoàn Chí GT1 | Tích phân trên miền giới hạn bởi các hypebol | [[olympic notes/sach & de thi/pdf_sources/Bai Tap Giai Tich Tap 1-Doan Chi.pdf#page=30\|Bai Tap Giai Tich Tap 1-Doan Chi.pdf]] | 30 | ⭐⭐⭐ | | | Đổi biến $u = xy, v = y/x$ |
| 9 | Tuyển tập OLP | Tích phân Dirichlet hàm sinc hai biến qua tham số Feynman | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | $\iint \frac{\sin(xy)}{xy} e^{-(x+y)} dxdy$ |
| 10 | Chuyên sâu | Chứng minh hệ thức liên hệ Gamma-Beta bằng đổi biến cực | Tuyển chọn OLP | - | ⭐⭐⭐ | | | $x = uv, y = u(1-v)$ |
| 11 | Apostol / Berkeley | Đổi thứ tự tích phân cho $\int_0^1 \int_x^1 e^{y^2}\,dy\,dx$ và $\int_0^1 \int_{\sqrt{y}}^1 \frac{e^x}{x}\,dx\,dy$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam | Tích phân lặp Cauchy rút gọn $n$ lần tích phân thành 1 lần | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 1998 | Tích phân $\int_0^1 \int_0^1 \frac{dx\,dy}{1 - xy} = \frac{\pi^2}{6}$ qua phép xoay $45^\circ$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC / Berkeley | Tích phân Dirichlet $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$ bằng tích phân kép Fubini | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley | Tính diện tích hình giới hạn bởi $x^{2/3} + y^{2/3} \le a^{2/3}$ (Astroid) bằng tọa độ cực suy rộng | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Đổi Thứ Tự Tích Phân Hàm Mũ (GT 2026 Tuần 4)
**Đề bài**: Tính tích phân:
$$ I = \int_0^1 \left( \int_x^1 e^{y^2} dy \right) dx $$

> [!hint]- Hướng dẫn
> 1. Miền tích phân $D = \{ (x, y) \mid 0 \le x \le 1, x \le y \le 1 \}$.
> 2. Chuyển sang miền loại II:
>    - Chiếu lên $Oy$: $0 \le y \le 1$.
>    - Chiếu ngang sang $Ox$: Với mỗi $y \in [0, 1]$, hoành độ chạy từ $x = 0$ đến $x = y$.
> 3. Đổi thứ tự lấy tích phân:
>    $$ I = \int_0^1 dy \int_0^y e^{y^2} dx $$
> 4. Tính tích phân trong:
>    $$ \int_0^y e^{y^2} dx = e^{y^2} [x]_0^y = y e^{y^2} $$
> 5. Tính tích phân ngoài:
>    $$ I = \int_0^1 y e^{y^2} dy = \frac{1}{2} \left[ e^{y^2} \right]_0^1 = \frac{e - 1}{2} $$
> 6. **Kết luận**: $I = \frac{e - 1}{2}$.
>
---

### Bài 2: Tọa Độ Cực Cho Hàm Gauss Trên Đĩa Tròn (GT 2026 Tuần 4)
**Đề bài**: Tính tích phân:
$$ I = \iint_{x^2 + y^2 \le 1} e^{-(x^2 + y^2)} dx dy $$

> [!hint]- Hướng dẫn
> 1. Miền $D$ là đĩa tròn đơn vị $x^2 + y^2 \le 1$.
> 2. Đổi sang tọa độ cực: $x = r\cos\theta, y = r\sin\theta$.
>    - Giới hạn biến: $r \in [0, 1]$, $\theta \in [0, 2\pi]$.
>    - Phần tử diện tích: $dx dy = r dr d\theta$.
>    - Biểu thức: $e^{-(x^2 + y^2)} = e^{-r^2}$.
> 3. Biểu diễn lại tích phân:
>    $$ I = \int_0^{2\pi} d\theta \int_0^1 e^{-r^2} r dr $$
> 4. Tính tích phân tách biến:
>    - Tích phân theo $\theta$: $\int_0^{2\pi} d\theta = 2\pi$.
>    - Tích phân theo $r$: $\int_0^1 e^{-r^2} r dr = \left[ -\frac{1}{2} e^{-r^2} \right]_0^1 = \frac{1}{2}(1 - e^{-1})$.
> 5. Nhân lại:
>    $$ I = 2\pi \cdot \frac{1}{2}(1 - e^{-1}) = \pi(1 - e^{-1}) $$
> 6. **Kết luận**: $I = \pi(1 - e^{-1})$.
>
---

### Bài 3: Biến Đổi Afin $u=x+y, v=x-y$ (GT 2026 Tuần 4)
**Đề bài**: Tính tích phân $I = \iint_D (x + y)^2 dx dy$ với $D$ là hình vuông $[0, 1] \times [0, 1]$.

> [!hint]- Hướng dẫn
> 1. Đặt $u = x + y, v = x - y \implies x = \frac{u + v}{2}, y = \frac{u - v}{2}$.
> 2. Ma trận Jacobi:
>    $$ J = \det \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix} = -\frac{1}{2} \implies |J| = \frac{1}{2} $$
> 3. Xác định miền $D'$ trong mặt phẳng $(u, v)$:
>    - Đỉnh của $D$: $(0, 0) \to (0, 0)$, $(1, 0) \to (1, 1)$, $(1, 1) \to (2, 0)$, $(0, 1) \to (1, -1)$.
>    - Miền $D'$ là hình thoi đối xứng qua trục $Ou$.
>    - Khi $u \in [0, 1]$: $-u \le v \le u$.
>    - Khi $u \in [1, 2]$: $u - 2 \le v \le 2 - u$.
> 4. Hàm dưới dấu tích phân: $(x + y)^2 = u^2$.
> 5. Tính tích phân theo từng phần:
>    $$ I = \frac{1}{2} \left[ \int_0^1 u^2 \left( \int_{-u}^u dv \right) du + \int_1^2 u^2 \left( \int_{u-2}^{2-u} dv \right) du \right] $$
>    - Phần 1: $\int_0^1 u^2 (2u) du = 2 \int_0^1 u^3 du = 2 \cdot \frac{1}{4} = \frac{1}{2}$.
>    - Phần 2: $\int_1^2 u^2 (4 - 2u) du = \left[ \frac{4u^3}{3} - \frac{u^4}{2} \right]_1^2 = \left(\frac{32}{3} - 8\right) - \left(\frac{4}{3} - \frac{1}{2}\right) = \frac{8}{3} - \frac{5}{6} = \frac{11}{6}$.
> 6. Tổng lại:
>    $$ I = \frac{1}{2} \left( \frac{1}{2} + \frac{11}{6} \right) = \frac{1}{2} \cdot \frac{14}{6} = \frac{7}{6} $$
>    *(Kiểm tra bằng tính trực tiếp: $\int_0^1 \int_0^1 (x^2 + 2xy + y^2) dx dy = \frac{1}{3} + 2\cdot \frac{1}{4} + \frac{1}{3} = \frac{2}{3} + \frac{1}{2} = \frac{7}{6}$, hoàn toàn khớp!)*.
> 7. **Kết luận**: $I = \frac{7}{6}$.
>
---

### Bài 4: Tích Phân Suy Rộng Gauss Hai Chiều (Kỷ yếu 2023 GT Bảng A C2)
**Đề bài**: Tính tích phân suy rộng hai chiều $I = \iint_{\mathbb{R}^2} e^{-(x^2 + y^2)} dx dy$ và suy ra giá trị của $\int_{-\infty}^{+\infty} e^{-x^2} dx$.

> [!hint]- Hướng dẫn
> 1. Xét hình tròn $D_R = \{ (x, y) \in \mathbb{R}^2 \mid x^2 + y^2 \le R^2 \}$.
> 2. Tích phân trên đĩa tròn $D_R$ qua tọa độ cực:
>    $$ I_R = \iint_{D_R} e^{-(x^2 + y^2)} dx dy = \int_0^{2\pi} d\theta \int_0^R e^{-r^2} r dr = 2\pi \left[ -\frac{1}{2} e^{-r^2} \right]_0^R = \pi (1 - e^{-R^2}) $$
> 3. Cho bán kính $R \to +\infty$:
>    $$ I = \lim_{R \to +\infty} I_R = \lim_{R \to +\infty} \pi(1 - e^{-R^2}) = \pi $$
> 4. Mặt khác, theo Định lý Fubini trên hình vuông $S_a = [-a, a] \times [-a, a]$:
>    $$ \iint_{\mathbb{R}^2} e^{-(x^2 + y^2)} dx dy = \left( \int_{-\infty}^{+\infty} e^{-x^2} dx \right) \left( \int_{-\infty}^{+\infty} e^{-y^2} dy \right) = \left( \int_{-\infty}^{+\infty} e^{-x^2} dx \right)^2 $$
> 5. Vì hàm $e^{-x^2} > 0$, lấy căn bậc hai hai vế:
>    $$ \int_{-\infty}^{+\infty} e^{-x^2} dx = \sqrt{\pi} $$
> 6. **Kết luận**: $I = \pi$ và tích phân một biến bằng $\sqrt{\pi}$.
>
---

### Bài 5: Biến Đổi Tam Giác Cho Hàm Phân Thức (Kỷ yếu 2022 GT Bảng B C3)
**Đề bài**: Tính tích phân:
$$ I = \iint_{x \ge 0, y \ge 0, x+y \le 1} \frac{\sin(x+y)}{x+y} dx dy $$

> [!hint]- Hướng dẫn
> 1. Thực hiện đổi biến: $u = x + y, v = x \iff x = v, y = u - v$.
> 2. Định thức Jacobi: $|J| = 1$.
> 3. Miền lấy tích phân mới: $0 \le u \le 1$ và $0 \le v \le u$.
> 4. Tích phân:
>    $$ I = \int_0^1 du \int_0^u \frac{\sin u}{u} dv = \int_0^1 \frac{\sin u}{u} \left( \int_0^u dv \right) du = \int_0^1 \frac{\sin u}{u} \cdot u \, du = \int_0^1 \sin u \, du $$
> 5. Tính nguyên hàm:
>    $$ I = [-\cos u]_0^1 = 1 - \cos 1 $$
> 6. **Kết luận**: $I = 1 - \cos 1$.
>
---

### Bài 6: Tích Phân Trên Miền Elip (Kỷ yếu 2019 GT Bảng A C3)
**Đề bài**: Cho elip $E: \frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$. Tính tích phân:
$$ I = \iint_E \left( \frac{x^2}{a^2} + \frac{y^2}{b^2} \right) dx dy $$

> [!hint]- Hướng dẫn
> 1. Đổi biến tọa độ elip: $x = a r\cos\theta, y = b r\sin\theta$.
>    - Miền biến thiên: $r \in [0, 1], \theta \in [0, 2\pi]$.
>    - Định thức Jacobi: $dx dy = ab r dr d\theta$.
>    - Biểu thức: $\frac{x^2}{a^2} + \frac{y^2}{b^2} = r^2$.
> 2. Thay vào tích phân:
>    $$ I = \int_0^{2\pi} d\theta \int_0^1 r^2 (ab r) dr = 2\pi ab \int_0^1 r^3 dr $$
> 3. Tính tích phân:
>    $$ I = 2\pi ab \cdot \left[ \frac{r^4}{4} \right]_0^1 = 2\pi ab \cdot \frac{1}{4} = \frac{\pi ab}{2} $$
> 4. **Kết luận**: $I = \frac{\pi ab}{2}$.
>
---

### Bài 7: Đổi Thứ Tự Tích Phân Miền Parabol (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Đổi thứ tự lấy tích phân của $I = \int_0^1 \left( \int_{x^2}^x f(x, y) dy \right) dx$.

> [!hint]- Hướng dẫn
> 1. Miền tích phân: $D = \{ (x, y) \mid 0 \le x \le 1, x^2 \le y \le x \}$.
> 2. Giao điểm của hai đường parabol $y = x^2$ và đường thẳng $y = x$ là $(0, 0)$ và $(1, 1)$.
> 3. Chiếu miền $D$ lên trục $Oy$: tung độ biến thiên từ $0$ đến $1$, tức $0 \le y \le 1$.
> 4. Với mỗi $y \in [0, 1]$ cố định:
>    - Đường biên trái là đường thẳng $y = x \iff x = y$.
>    - Đường biên phải là parabol $y = x^2 \iff x = \sqrt{y}$ (vì $x \ge 0$).
>    - Do đó: $y \le x \le \sqrt{y}$.
> 5. **Kết luận**:
>    $$ I = \int_0^1 \left( \int_y^{\sqrt{y}} f(x, y) dx \right) dy $$
>
---

### Bài 8: Đổi Biến Hypebol $u=xy, v=y/x$ (Đoàn Chí GT1)
**Đề bài**: Tính diện tích miền $D$ giới hạn bởi các đường hypebol $xy = 1, xy = 3$ và các đường thẳng $y = x, y = 4x$ ($x > 0, y > 0$).

> [!hint]- Hướng dẫn
> 1. Đặt biến mới: $u = xy$ và $v = \frac{y}{x}$.
>    - Biên $xy = 1, xy = 3 \implies 1 \le u \le 3$.
>    - Biên $y = x, y = 4x \implies 1 \le v \le 4$.
>    - Miền $D'$ trong mặt phẳng $(u, v)$ là hình chữ nhật $[1, 3] \times [1, 4]$.
> 2. Biểu diễn $(x, y)$ theo $(u, v)$:
>    - Nhân hai phương trình: $uv = xy \cdot \frac{y}{x} = y^2 \implies y = \sqrt{uv}$.
>    - Chia hai phương trình: $\frac{u}{v} = \frac{xy}{y/x} = x^2 \implies x = \sqrt{\frac{u}{v}} = u^{1/2} v^{-1/2}$.
> 3. Tính ma trận Jacobi:
>    $$ J = \det \begin{pmatrix} \frac{1}{2} u^{-1/2} v^{-1/2} & -\frac{1}{2} u^{1/2} v^{-3/2} \\ \frac{1}{2} u^{-1/2} v^{1/2} & \frac{1}{2} u^{1/2} v^{-1/2} \end{pmatrix} = \frac{1}{4v} - \left(-\frac{1}{4v}\right) = \frac{1}{2v} $$
>    Do $v > 0$ nên $|J| = \frac{1}{2v}$.
> 4. Tính diện tích:
>    $$ S = \iint_D dx dy = \int_1^3 du \int_1^4 \frac{1}{2v} dv = \left( \int_1^3 du \right) \left( \frac{1}{2} \int_1^4 \frac{dv}{v} \right) = 2 \cdot \frac{1}{2} [\ln v]_1^4 = \ln 4 = 2\ln 2 $$
> 5. **Kết luận**: $S = 2\ln 2$.
>
---

### Bài 9: Tích Phân Sinc Hai Biến (Tuyển tập OLP)
**Đề bài**: Tính tích phân:
$$ I = \int_0^\infty \int_0^\infty \frac{\sin(xy)}{xy} e^{-(x+y)} dx dy $$

> [!hint]- Hướng dẫn
> 1. Sử dụng biểu diễn Feynman của hàm sinc:
>    $$ \frac{\sin(xy)}{xy} = \int_0^1 \cos(txy) dt $$
> 2. Thay vào tích phân và hoán vị thứ tự tích phân theo Định lý Fubini:
>    $$ I = \int_0^1 dt \int_0^\infty e^{-y} \left( \int_0^\infty e^{-x} \cos(txy) dx \right) dy $$
> 3. Tính tích phân theo biến $x$ qua biến đổi Laplace chuẩn:
>    $$ \int_0^\infty e^{-x} \cos(a x) dx = \frac{1}{1 + a^2} \qquad (\text{với } a = ty) $$
>    $$ \implies \int_0^\infty e^{-x} \cos(txy) dx = \frac{1}{1 + t^2 y^2} $$
> 4. Thay vào tích phân theo $y$:
>    $$ I = \int_0^1 dt \int_0^\infty \frac{e^{-y}}{1 + t^2 y^2} dy $$
> 5. Đổi thứ tự lấy tích phân giữa $t$ và $y$:
>    $$ I = \int_0^\infty e^{-y} \left( \int_0^1 \frac{dt}{1 + y^2 t^2} \right) dy = \int_0^\infty e^{-y} \left[ \frac{\arctan(yt)}{y} \right]_{t=0}^{t=1} dy = \int_0^\infty \frac{\arctan(y)}{y} e^{-y} dy $$
> 6. **Kết luận**: Tích phân được rút gọn về tích phân một biến $\int_0^\infty \frac{\arctan y}{y} e^{-y} dy$.
>
---

### Bài 10: Chứng Minh Hệ Thức Gamma - Beta Bằng Tích Phân Kép (Chuyên sâu)
**Đề bài**: Chứng minh rằng $\Gamma(p) \Gamma(q) = \Gamma(p+q) B(p, q)$ với mọi $p, q > 0$.

> [!hint]- Hướng dẫn
> 1. Biểu diễn tích dưới dạng tích phân kép:
>    $$ \Gamma(p) \Gamma(q) = \int_0^\infty \int_0^\infty x^{p-1} y^{q-1} e^{-(x+y)} dx dy $$
> 2. Đổi biến $x = uv, y = u(1-v)$ với $u \in (0, \infty), v \in (0, 1)$.
>    Định thức Jacobi $|J| = u$.
> 3. Biến đổi hàm dưới dấu tích phân:
>    $$ x^{p-1} y^{q-1} e^{-(x+y)} |J| = u^{p+q-1} e^{-u} \cdot v^{p-1} (1-v)^{q-1} $$
> 4. Tách thành tích hai tích phân độc lập:
>    $$ \left( \int_0^\infty u^{p+q-1} e^{-u} du \right) \left( \int_0^1 v^{p-1} (1-v)^{q-1} dv \right) = \Gamma(p+q) B(p, q) $$
> 5. Hệ thức được chứng minh hoàn tất.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, BERKELEY & APOSTOL)

### Bài 11 (⭐⭐⭐ — Apostol / Berkeley): Đổi thứ tự tích phân cho $\int_0^1 \int_x^1 e^{y^2}\,dy\,dx$ và $\int_0^1 \int_{\sqrt{y}}^1 \frac{e^x}{x}\,dx\,dy$
**Đề bài**: Tính chính xác các tích phân lặp: (a) $I_1 = \int_0^1 \int_x^1 e^{y^2}\,dy\,dx$; (b) $I_2 = \int_0^1 \int_{\sqrt{y}}^1 \cos(x^3)\,dx\,dy$.

> [!hint]- Hướng dẫn
> 1. (a) Miền $0 \le x \le y \le 1$. Đổi thứ tự: $I_1 = \int_0^1 \left(\int_0^y dx\right) e^{y^2}\,dy = \int_0^1 y e^{y^2}\,dy = \frac{e - 1}{2}$.
> 2. (b) Miền $0 \le y \le 1, \sqrt{y} \le x \le 1 \iff 0 \le x \le 1, 0 \le y \le x^2$. Đổi thứ tự:
> $$I_2 = \int_0^1 \left(\int_0^{x^2} dy\right) \cos(x^3)\,dx = \int_0^1 x^2 \cos(x^3)\,dx = \frac{\sin 1}{3}.$$

### Bài 12 (⭐⭐⭐ — Putnam): Tích phân lặp Cauchy rút gọn $n$ lần tích phân thành 1 lần
**Đề bài**: Cho $f \in C[0, a]$. Chứng minh bằng đổi thứ tự tích phân (và quy nạp) công thức Cauchy:
$$\int_0^x \int_0^{t_1} \cdots \int_0^{t_{n-1}} f(t_n)\,dt_n \cdots dt_2\,dt_1 = \frac{1}{(n-1)!} \int_0^x (x - t)^{n-1} f(t)\,dt.$$

> [!hint]- Hướng dẫn
> 1. Với $n = 2$: đổi thứ tự trên tam giác $0 \le t_2 \le t_1 \le x$: $\int_0^x \left(\int_0^{t_1} f(t_2)\,dt_2\right)dt_1 = \int_0^x f(t_2)\left(\int_{t_2}^x dt_1\right)dt_2 = \int_0^x (x - t_2) f(t_2)\,dt_2$.
> 2. Bước quy nạp từ $n$ sang $n+1$: đổi thứ tự trên $0 \le t \le t_1 \le x$:
> $$\int_0^x \frac{1}{(n-1)!}\left(\int_0^{t_1} (t_1 - t)^{n-1} f(t)\,dt\right)dt_1 = \frac{1}{(n-1)!}\int_0^x f(t)\left(\int_t^x (t_1 - t)^{n-1}\,dt_1\right)dt = \frac{1}{n!}\int_0^x (x - t)^n f(t)\,dt.$$

### Bài 13 (⭐⭐⭐⭐ — Putnam 1998): Tích phân $\int_0^1 \int_0^1 \frac{dx\,dy}{1 - xy} = \frac{\pi^2}{6}$ qua phép xoay $45^\circ$
**Đề bài**: Tính trực tiếp $I = \int_0^1 \int_0^1 \frac{dx\,dy}{1 - xy}$ bằng phép đổi biến xoay $u = \frac{x+y}{2}, v = \frac{x-y}{2}$ (chứng minh Calabi cho bài toán Basel!).

> [!hint]- Hướng dẫn
> 1. $x = u + v, y = u - v$ có Jacobian $|\det J| = 2$ và $1 - xy = 1 - u^2 + v^2$.
> 2. Hình vuông $[0, 1]^2$ biến thành hình thoi đối xứng qua $v = 0$, nên tách tại $u = 1/2$:
> $$I = 4\int_0^{1/2}\int_0^u \frac{dv\,du}{1-u^2+v^2} + 4\int_{1/2}^1\int_0^{1-u} \frac{dv\,du}{1-u^2+v^2}.$$
> 3. Đặt $u = \sin\theta$ cho phần đầu (cho $\frac{\pi^2}{18}$) và $1 - u = \dots$ cho phần sau (cho $\frac{\pi^2}{9}$), cộng lại đúng bằng $\frac{\pi^2}{6}$! (Kiểm chứng nhanh bằng khai triển $\sum x^n y^n$ cho $\sum \frac{1}{(n+1)^2} = \frac{\pi^2}{6}$).

### Bài 14 (⭐⭐⭐⭐ — IMC / Berkeley): Tích phân Dirichlet $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$ bằng tích phân kép Fubini
**Đề bài**: Viết $\frac{1}{x} = \int_0^\infty e^{-xy}\,dy$ ($x > 0$) và dùng Định lý Fubini trên $[0, R] \times [0, \infty)$ để chứng minh $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$.

> [!hint]- Hướng dẫn
> 1. Trên $[0, R] \times [0, \infty)$ ($R > 0$ cố định), $|\sin x \cdot e^{-xy}| \le x e^{-xy}$ có tích phân kép hữu hạn $\int_0^R \left(\int_0^\infty x e^{-xy}dy\right)dx = R < \infty$, nên Fubini hợp lệ hoàn toàn!
> 2. Đổi thứ tự: $\int_0^R \frac{\sin x}{x}\,dx = \int_0^\infty \left(\int_0^R e^{-xy}\sin x\,dx\right)dy = \int_0^\infty \left[\frac{1}{1+y^2} - e^{-Ry}\frac{y\sin R + \cos R}{1+y^2}\right]dy$.
> 3. Phần thứ nhất bằng $\frac{\pi}{2}$. Phần dư bị chặn bởi $\int_0^\infty e^{-Ry} \frac{y+1}{1+y^2}\,dy \to 0$ khi $R \to \infty$ (theo DCT hoặc đánh giá trực tiếp $\le \frac{2}{R}$).

### Bài 15 (⭐⭐⭐⭐ — Berkeley): Tính diện tích hình giới hạn bởi $x^{2/3} + y^{2/3} \le a^{2/3}$ (Astroid) bằng tọa độ cực suy rộng
**Đề bài**: Tính tích phân kép (diện tích) $S = \iint_{x^{2/3} + y^{2/3} \le a^{2/3}} dx\,dy$ ($a > 0$).

> [!hint]- Hướng dẫn
> 1. Do tính đối xứng qua hai trục, $S = 4 \iint_{D_1} dx\,dy$ với $D_1 = \{x, y \ge 0 : x^{2/3} + y^{2/3} \le a^{2/3}\}$.
> 2. Đổi biến tọa độ cực suy rộng: $x = r \cos^3\theta$, $y = r \sin^3\theta$ với $r \in [0, a]$, $\theta \in [0, \pi/2]$.
> 3. Tính Jacobian: $J = \det\begin{pmatrix} \cos^3\theta & -3r\cos^2\theta\sin\theta \\ \sin^3\theta & 3r\sin^2\theta\cos\theta \end{pmatrix} = 3r \sin^2\theta \cos^2\theta$.
> 4. Suy ra $S = 4 \int_0^a 3r\,dr \int_0^{\pi/2} \sin^2\theta\cos^2\theta\,d\theta = 6a^2 \cdot \frac{\pi}{16} = \frac{3\pi a^2}{8}$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ biến đổi chính | Kỹ năng biến đổi mấu chốt |
|---------------|-------------------------|----------------------------|
| **Không lấy được nguyên hàm trực tiếp** | Đổi thứ tự Fubini | Vẽ phác họa miền $D$, đảo sang góc nhìn $x = h(y)$ |
| **Miền tròn / hàm chứa $x^2 + y^2$** | Tọa độ cực phẳng | $x = r\cos\theta, y = r\sin\theta$, nhớ thừa số $r$ |
| **Miền elip** | Tọa độ elip | $x = ar\cos\theta, y = br\sin\theta$, Jacobian $ab r$ |
| **Miền tam giác với $x+y$** | Đổi biến $u = x+y, v = x$ | Triệt tiêu mẫu số $x+y$, $\vert J\vert = 1$ |
| **Miền bao bởi các hypebol** | Đổi biến $u = xy, v = y/x$ | Đưa miền cong về hình chữ nhật, $\vert J\vert = 1/(2v)$ |
| **Hệ thức hàm Gamma - Beta** | Đổi biến phân rã $x = uv$ | Tách tích phân hai biến thành hai tích phân một biến |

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
| Bài 10 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Viết cận ngoài phụ thuộc vào biến | Nhầm lẫn giữa tích phân lặp và tích phân kép | Cận của tích phân ngoài cùng BẮT BUỘC phải là hằng số |
| 2 | Quên nhân Jacobian $r$ trong tọa độ cực | Thói quen viết $dx dy = dr d\theta$ | Khắc ghi phần tử diện tích luôn là $r dr d\theta$ |
| 3 | Xác định sai góc $\theta$ với miền lệch tâm | Quên kiểm tra góc quét từ gốc | Vẽ hình tròn và các tia quét từ gốc $O$ để xác định góc $[-\pi/2, \pi/2]$ |
| 4 | Tính nhầm định thức Jacobian | Đạo hàm sai hoặc nhầm dấu đường chéo phụ | Viết rõ ma trận cấp hai $2 \times 2$ rồi tính $ad - bc$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tính tích phân kép:
> $$ I = \int_0^\pi \left( \int_y^\pi \frac{\sin x}{x} dx \right) dy $$
> 
> **Lời giải**:
> 1. **Khảo sát và xác định miền lấy tích phân $D$**:
>    - Tích phân lặp đã cho được lấy trên miền phẳng $D$ mô tả bởi:
>      $$ D = \{ (x, y) \in \mathbb{R}^2 \mid 0 \le y \le \pi, \ y \le x \le \pi \} $$
>    - Miền $D$ là một tam giác giới hạn bởi trục hoành $y = 0$, đường thẳng đứng $x = \pi$ và đường phân giác $y = x$.
> 
> 2. **Đổi thứ tự lấy tích phân sang miền loại I ($x$-simple)**:
>    - Chiếu miền $D$ lên trục hoành $Ox$: Hoành độ $x$ biến thiên từ $0$ đến $\pi$, tức $0 \le x \le \pi$.
>    - Với mỗi $x \in [0, \pi]$ cố định, tung độ $y$ biến thiên từ trục hoành $y = 0$ đến đường thẳng $y = x$:
>      $$ 0 \le y \le x $$
>    - Theo Định lý Fubini, ta đổi thứ tự tích phân:
>      $$ I = \int_0^\pi \left( \int_0^x \frac{\sin x}{x} dy \right) dx $$
> 
> 3. **Thực hiện tính tích phân**:
>    - Tính tích phân trong theo biến $y$:
>      $$ \int_0^x \frac{\sin x}{x} dy = \frac{\sin x}{x} [y]_0^x = \frac{\sin x}{x} \cdot x = \sin x $$
>      (Biến số $x$ ở mẫu số triệt tiêu hoàn toàn).
>    - Thay vào tích phân ngoài theo biến $x$:
>      $$ I = \int_0^\pi \sin x \, dx = [-\cos x]_0^\pi = -\cos\pi - (-\cos 0) = -(-1) + 1 = 2 $$
> 
> **Kết luận**: $I = 2$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Double-Integral-Change-Order]]
- **Chuyên đề Đổi biến tích phân**: [[Pattern-GT-Change-Variables]]
- **Chuyên đề Tích phân Suy rộng**: [[Pattern-GT-Improper-Integral]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
