---
title: "[Pattern-Ex] Bất Đẳng Thức Vi Phân - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/ptvp
aliases:
  - "[Pattern-Ex] Bất đẳng thức vi phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Differential-Inequality]]"
  - "[[Pattern-GT-Linear-ODE]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
priority: core
study_status: todo
---

# 🎯 BẤT ĐẲNG THỨC VI PHÂN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Bổ đề Gronwall / Định lý so sánh Sturm / Ước lượng thời gian nổ nghiệm trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 1 | Bổ đề Gronwall vi phân với nhân tử tích phân biến thiên | *(Chưa có PDF: `Giải tích tuần 1 (PTVP).pdf`)* | 7 | ⭐⭐ | | | $y' \le 2xy + x$ |
| 2 | GT 2026 Tuần 1 | Bổ đề Gronwall dạng tích phân cơ bản | *(Chưa có PDF: `Giải tích tuần 1 (PTVP).pdf`)* | 8 | ⭐⭐ | | | $u(t) \le 2 + \int_0^t 3u(s) ds$ |
| 3 | Kỷ yếu 2023 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=18\|OTSV2023_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | So sánh dao động Sturm cho $y'' + x^2 y = 0$ |
| 4 | Kỷ yếu 2022 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=26\|OTSV2022_Ky_yeu.pdf]] | 26 | ⭐⭐⭐ | | | Gronwall phi tuyến $u' \le u^2$ và thời gian nổ nghiệm |
| 5 | Kỷ yếu 2020 | GT Bảng A C3 | *(Chưa có PDF: `OTSV2020_Ky_yeu.pdf`)* | 18 | ⭐⭐⭐ | | | Bổ đề Bihari-LaSalle cho $u' \le t u^p$ ($p > 1$) |
| 6 | `Tai Lieu Giai Tich.pdf` | Tính duy nhất nghiệm PTVP qua Bổ đề Gronwall | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=70\|Tai Lieu Giai Tich.pdf]] | 70 | ⭐⭐ | | | Điều kiện Lipschitz |
| 7 | Tuyển tập OLP | Nổ nghiệm siêu tuyến tính $y' \ge y^{1+\alpha}$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Thời gian nổ $T^* \le \frac{1}{\alpha y_0^\alpha}$ |
| 8 | Tuyển tập OLP | Bất đẳng thức tích phân phi tuyến $u(t) \le 1 + \int_0^t u(s)^2 ds$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Chuyển đổi sang PTVP tương đương |
| 9 | Tuyển tập OLP | Ước lượng khoảng cách không điểm của nghiệm Airy | Tuyển chọn OLP | - | ⭐⭐⭐ | | | So sánh Sturm với hàm điều hòa |
| 10 | Chuyên sâu | Độ ổn định tiệm cận mũ bằng phiếm hàm Lyapunov | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Đánh giá $V'(t) \le -c V(t)$ |
| 11 | Berkeley | Chặn tăng trưởng nghiệm từ $y' \le a y + b$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam 2001 / IMC | Phản chứng không tồn tại nghiệm toàn cục cho $y' \ge y^2 + 1$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Evans | Bất đẳng thức Gronwall cho hệ phương trình vi phân $\dot{x} = f(t, x)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2017 | Bất đẳng thức vi phân bậc hai $f''(x) \ge f(x)$ trên $[0, \infty)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam 1996 / Berkeley | So sánh số không điểm nghiệm của $y'' + q(x)y = 0$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Vở OLP 2026 (P3-C8) | Chặn đạo hàm cấp 2: $\vert f(x)\vert  \le 1$ trên $[0, 1] \implies \exists c: \vert f''(c)\vert  \le 16$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 17 | Vở OLP 2026 (P3-C9) | Bất đẳng thức vi phân Riccati $f^2 + f' \ge -1$ và độ dài khoảng $b - a \ge \pi$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 18 | Vở OLP 2026 (P4-C6) | Tìm GTNN $\int_{-1}^1 e^x f(x)\,dx$ khi $f'' + 2f' + f \ge 1$ và $f(0) = 1$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Gronwall Vi Phân Với Nhân Tử Tích Phân Biến Thiên (GT 2026 Tuần 1)
**Đề bài**: Cho hàm $y(x)$ khả vi trên $[0, +\infty)$ thỏa mãn $y' \le 2xy + x$ và $y(0) = 1$. Tìm ước lượng chặn trên của $y(x)$.

> [!hint]- Hướng dẫn
> 1. Chuyển vế: $y' - 2xy \le x$.
> 2. Nhân hai vế với nhân tử tích phân $e^{-\int_0^x 2s ds} = e^{-x^2} > 0$:
>    $$ \frac{d}{dx}\left[ y(x) e^{-x^2} \right] \le x e^{-x^2} $$
> 3. Lấy tích phân từ $0$ đến $x$:
>    $$ y(x) e^{-x^2} - y(0) \le \int_0^x s e^{-s^2} ds = \left[ -\frac{1}{2} e^{-s^2} \right]_0^x = \frac{1}{2}(1 - e^{-x^2}) $$
> 4. Thay $y(0) = 1$:
>    $$ y(x) e^{-x^2} \le 1 + \frac{1}{2} - \frac{1}{2} e^{-x^2} = \frac{3}{2} - \frac{1}{2} e^{-x^2} $$
> 5. Nhân hai vế với $e^{x^2}$:
>    $$ y(x) \le \frac{3}{2} e^{x^2} - \frac{1}{2} $$
> 6. **Kết luận**: $y(x) \le \frac{3}{2} e^{x^2} - \frac{1}{2}$ với mọi $x \ge 0$.
>
---

### Bài 2: Gronwall Dạng Tích Phân Cơ Bản (GT 2026 Tuần 1)
**Đề bài**: Cho hàm liên tục $u(t) \ge 0$ trên $[0, +\infty)$ thỏa mãn $u(t) \le 2 + \int_0^t 3 u(s) ds$. Ước lượng $u(t)$.

> [!hint]- Hướng dẫn
> 1. Đặt vế phải là hàm trơn: $v(t) = 2 + \int_0^t 3 u(s) ds$.
>    Rõ ràng $v(0) = 2$ và $u(t) \le v(t)$ với mọi $t \ge 0$.
> 2. Theo định lý cơ bản của giải tích vi tích phân:
>    $$ v'(t) = 3 u(t) $$
> 3. Do $u(t) \le v(t)$ và hệ số $3 > 0$, ta có bất đẳng thức vi phân:
>    $$ v'(t) \le 3 v(t) \iff v'(t) - 3 v(t) \le 0 $$
> 4. Nhân hai vế với $e^{-3t} > 0$:
>    $$ \frac{d}{dt}\left[ v(t) e^{-3t} \right] \le 0 $$
> 5. Tích phân từ $0$ đến $t$:
>    $$ v(t) e^{-3t} - v(0) \le 0 \implies v(t) \le v(0) e^{3t} = 2 e^{3t} $$
> 6. Kết hợp $u(t) \le v(t)$:
>    $$ u(t) \le 2 e^{3t} $$
> 7. **Kết luận**: $u(t) \le 2 e^{3t}$ với mọi $t \ge 0$.
>
---

### Bài 3: So Sánh Dao Động Sturm (Kỷ yếu 2023 GT Bảng A C2)
**Đề bài**: Cho phương trình vi phân $y'' + x^2 y = 0$ trên $[1, +\infty)$. Chứng minh rằng mọi khoảng đóng có độ dài $\pi$ trên $[1, +\infty)$ đều chứa ít nhất một điểm không của mọi nghiệm không tầm thường $y(x)$.

> [!hint]- Hướng dẫn
> 1. Xét phương trình vi phân đã cho với $Q(x) = x^2$.
> 2. Xét phương trình so sánh:
>    $$ z'' + q(x) z = 0, \qquad \text{với } q(x) \equiv 1 $$
>    Hệ nghiệm cơ bản là $z(x) = \sin(x - c)$. Khoảng cách giữa hai điểm không liên tiếp của $z(x)$ đúng bằng $\pi$.
> 3. Trên miền $x \in [1, +\infty)$, ta có:
>    $$ Q(x) = x^2 \ge 1 = q(x) $$
>    và bất đẳng thức xảy ra nghiêm ngặt với mọi $x > 1$.
> 4. Áp dụng **Định lý So Sánh Sturm**:
>    Giữa hai điểm không bất kỳ của $z(x)$ (có khoảng cách bằng $\pi$), bắt buộc phải có ít nhất một điểm không của $y(x)$.
> 5. **Kết luận**: Trên mọi khoảng có độ dài $\pi$ trong miền $[1, +\infty)$, hàm $y(x)$ luôn có ít nhất một điểm không.
>
---

### Bài 4: Gronwall Phi Tuyến & Thời Gian Nổ Nghiệm (Kỷ yếu 2022 GT Bảng B C2)
**Đề bài**: Cho hàm $u(t) > 0$ thỏa mãn $u'(t) \le u(t)^2$ và $u(0) = 1$. Tìm miền xác định lớn nhất có thể của nghiệm và ước lượng chặn trên.

> [!hint]- Hướng dẫn
> 1. Chia hai vế cho $u(t)^2 > 0$:
>    $$ \frac{u'(t)}{u(t)^2} \le 1 \iff -\frac{d}{dt}\left(\frac{1}{u(t)}\right) \le 1 \iff \frac{d}{dt}\left(\frac{1}{u(t)}\right) \ge -1 $$
> 2. Lấy tích phân hai vế từ $0$ đến $t$:
>    $$ \frac{1}{u(t)} - \frac{1}{u(0)} \ge -t \implies \frac{1}{u(t)} \ge 1 - t $$
> 3. Khi $t < 1$, vế phải dương, ta có thể lấy nghịch đảo và đổi chiều bất đẳng thức:
>    $$ u(t) \le \frac{1}{1 - t} \quad (\forall t \in [0, 1)) $$
> 4. Khi $t \to 1^-$, chặn trên tiến ra $+\infty$. Thời điểm nổ nghiệm không thể xảy ra trước $T = 1$.
> 5. **Kết luận**: Nghiệm bị chặn bởi $u(t) \le \frac{1}{1 - t}$ trên $[0, 1)$.
>
---

### Bài 5: Bổ Đề Bihari-LaSalle Cho $u' \le t u^p$ (Kỷ yếu 2020 GT Bảng A C3)
**Đề bài**: Cho $p > 1$ và $u(t) > 0$ thỏa mãn $u'(t) \le t u(t)^p$ trên $[0, T)$ với $u(0) = 1$. Tìm cận trên tường minh của $u(t)$.

> [!hint]- Hướng dẫn
> 1. Phân ly biến số:
>    $$ \frac{u'(t)}{u(t)^p} \le t $$
> 2. Lấy tích phân từ $0$ đến $t$:
>    $$ \int_0^t \frac{u'(s)}{u(s)^p} ds \le \int_0^t s ds = \frac{t^2}{2} $$
> 3. Tính tích phân vế trái với $p > 1$:
>    $$ \left[ \frac{u(s)^{1-p}}{1 - p} \right]_0^t = \frac{u(t)^{1-p} - 1}{1 - p} \le \frac{t^2}{2} $$
> 4. Nhân hai vế với số âm $(1 - p) < 0$ (đổi chiều bất đẳng thức):
>    $$ u(t)^{1-p} - 1 \ge -\frac{p - 1}{2} t^2 \implies u(t)^{1-p} \ge 1 - \frac{p - 1}{2} t^2 $$
> 5. Lấy lũy thừa bậc nghịch đảo $\frac{1}{1-p} < 0$:
>    $$ u(t) \le \left( 1 - \frac{p - 1}{2} t^2 \right)^{-\frac{1}{p - 1}} = \frac{1}{\left(1 - \frac{p - 1}{2} t^2\right)^{\frac{1}{p - 1}}} $$
>    với điều kiện $t < \sqrt{\frac{2}{p - 1}}$.
> 6. **Kết luận**: Cận trên là $u(t) \le \left( 1 - \frac{p - 1}{2} t^2 \right)^{-\frac{1}{p - 1}}$.
>
---

### Bài 6: Chứng Minh Tính Duy Nhất Nghiệm Bằng Gronwall (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Cho bài toán Cauchy: $y' = f(x, y), y(x_0) = y_0$. Giả sử $f$ thỏa mãn điều kiện Lipschitz theo biến $y$: $|f(x, y_1) - f(x, y_2)| \le L |y_1 - y_2|$. Chứng minh bài toán có nhiều nhất một nghiệm trên $[x_0, x_0 + T]$.

> [!hint]- Hướng dẫn
> 1. Giả sử tồn tại hai nghiệm $y_1(x)$ và $y_2(x)$ cùng thỏa mãn bài toán Cauchy:
>    $$ y_1(x) = y_0 + \int_{x_0}^x f(t, y_1(t)) dt $$
>    $$ y_2(x) = y_0 + \int_{x_0}^x f(t, y_2(t)) dt $$
> 2. Trừ hai đẳng thức và lấy trị tuyệt đối:
>    $$ |y_1(x) - y_2(x)| = \left| \int_{x_0}^x [f(t, y_1(t)) - f(t, y_2(t))] dt \right| \le \int_{x_0}^x |f(t, y_1(t)) - f(t, y_2(t))| dt $$
> 3. Sử dụng tính chất Lipschitz:
>    $$ |y_1(x) - y_2(x)| \le L \int_{x_0}^x |y_1(t) - y_2(t)| dt $$
> 4. Đặt $u(x) = |y_1(x) - y_2(x)| \ge 0$. Ta có:
>    $$ u(x) \le 0 + \int_{x_0}^x L u(t) dt $$
> 5. Áp dụng Bổ đề Gronwall dạng tích phân với hằng số $C = 0$:
>    $$ u(x) \le 0 \cdot e^{L(x - x_0)} = 0 \quad (\forall x \in [x_0, x_0 + T]) $$
> 6. Vì $u(x) \ge 0$ nên $u(x) \equiv 0$, suy ra $y_1(x) \equiv y_2(x)$.
> 7. **Kết luận**: Nghiệm của bài toán Cauchy là duy nhất.
>
---

### Bài 7: Nổ Nghiệm Siêu Tuyến Tính (Tuyển tập OLP)
**Đề bài**: Cho hàm số $y(t) > 0$ thỏa mãn $y'(t) \ge y(t)^3$ với $y(0) = 2$. Chứng minh nghiệm nổ tại thời điểm $T^* \le 1/8$.

> [!hint]- Hướng dẫn
> 1. Chia hai vế cho $y^3$:
>    $$ \frac{y'}{y^3} \ge 1 \implies \int_0^t \frac{y'(s)}{y(s)^3} ds \ge t $$
> 2. Tính nguyên hàm:
>    $$ \left[ -\frac{1}{2 y(s)^2} \right]_0^t \ge t \implies -\frac{1}{2 y(t)^2} + \frac{1}{2 y(0)^2} \ge t $$
> 3. Thay $y(0) = 2 \implies y(0)^2 = 4$:
>    $$ \frac{1}{8} - \frac{1}{2 y(t)^2} \ge t \implies \frac{1}{2 y(t)^2} \le \frac{1}{8} - t $$
> 4. Vế trái luôn dương $\frac{1}{2 y(t)^2} > 0$, do đó nghiệm chỉ có thể tồn tại khi $\frac{1}{8} - t > 0 \iff t < \frac{1}{8}$.
> 5. Khi $t \to (1/8)^-$, ta có $y(t) \to +\infty$.
> 6. **Kết luận**: Nghiệm nổ vô cùng tại thời điểm hữu hạn $T^* \le 1/8$.
>
---

### Bài 8: Bất Đẳng Thức Tích Phân Phi Tuyến (Tuyển tập OLP)
**Đề bài**: Cho hàm liên tục $u(t) \ge 0$ thỏa mãn $u(t) \le 1 + \int_0^t u(s)^2 ds$ với $t \ge 0$. Tìm chặn trên cho $u(t)$.

> [!hint]- Hướng dẫn
> 1. Đặt $v(t) = 1 + \int_0^t u(s)^2 ds$. Khi đó $v(0) = 1$ và $u(t) \le v(t)$.
> 2. Lấy đạo hàm:
>    $$ v'(t) = u(t)^2 \le v(t)^2 $$
> 3. Áp dụng lời giải Bài 4 cho $v'(t) \le v(t)^2$ với $v(0) = 1$:
>    $$ v(t) \le \frac{1}{1 - t} \quad (\forall t \in [0, 1)) $$
> 4. Suy ra:
>    $$ u(t) \le v(t) \le \frac{1}{1 - t} \quad (\forall t \in [0, 1)) $$
> 5. **Kết luận**: $u(t) \le \frac{1}{1 - t}$ với mọi $t \in [0, 1)$.
>
---

### Bài 9: So Sánh Nghiệm Airy Với Hàm Điều Hòa (Tuyển tập OLP)
**Đề bài**: Xét phương trình Airy $y'' + x y = 0$ trên $[a, +\infty)$ với $a > 0$. Chứng minh khoảng cách giữa hai điểm không liên tiếp bất kỳ của $y(x)$ trên $[a, +\infty)$ bị chặn trên bởi $\frac{\pi}{\sqrt{a}}$.

> [!hint]- Hướng dẫn
> 1. Với $x \in [a, +\infty)$, ta có $Q(x) = x \ge a$.
> 2. Chọn phương trình dao động điều hòa so sánh:
>    $$ z'' + a z = 0 $$
>    Hệ nghiệm có dạng $z(x) = \sin(\sqrt{a}(x - c))$.
> 3. Khoảng cách giữa hai điểm không liên tiếp của $z(x)$ là:
>    $$ \Delta x = \frac{\pi}{\sqrt{a}} $$
> 4. Vì $Q(x) = x \ge a = q(x)$ trên $[a, +\infty)$, theo Định lý So Sánh Sturm, nghiệm của phương trình Airy dao động nhanh hơn $z(x)$.
> 5. Do đó khoảng cách giữa hai điểm không liên tiếp của $y(x)$ thỏa mãn:
>    $$ d \le \frac{\pi}{\sqrt{a}} $$
> 6. Khi $x \to +\infty$, tần số tăng dần và khoảng cách giữa các điểm không liên tiếp tiến về 0.
>
---

### Bài 10: Ổn Định Tiệm Cận Mũ Bằng Lyapunov (Chuyên sâu)
**Đề bài**: Cho hệ vi phân $x'(t) = -x(t) + y(t), y'(t) = -x(t) - 2y(t)$. Chứng minh rằng mọi nghiệm đều tiến về $(0, 0)$ theo cấp số nhân khi $t \to +\infty$.

> [!hint]- Hướng dẫn
> 1. Chọn hàm Lyapunov toàn phương:
>    $$ V(x, y) = x^2 + y^2 = \|\mathbf{x}\|^2 \ge 0 $$
> 2. Tính đạo hàm của $V$ dọc theo nghiệm của hệ:
>    $$ V'(t) = 2x x' + 2y y' = 2x(-x + y) + 2y(-x - 2y) $$
>    $$ = -2x^2 + 2xy - 2xy - 4y^2 = -2x^2 - 4y^2 $$
> 3. Đánh giá đạo hàm:
>    $$ V'(t) = -2(x^2 + 2y^2) \le -2(x^2 + y^2) = -2 V(t) $$
> 4. Áp dụng Bổ đề Gronwall vi phân cho $V'(t) \le -2 V(t)$:
>    $$ V(t) \le V(0) e^{-2t} \quad (\forall t \ge 0) $$
> 5. Suy ra chuẩn của nghiệm:
>    $$ \|\mathbf{x}(t)\| = \sqrt{V(t)} \le \sqrt{V(0)} e^{-t} = \|\mathbf{x}(0)\| e^{-t} $$
> 6. **Kết luận**: Mọi nghiệm của hệ đều ổn định tiệm cận mũ với tốc độ phân rã ít nhất là $e^{-t}$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, EVANS & BERKELEY)

### Bài 11 (⭐⭐⭐ — Berkeley): Chặn tăng trưởng nghiệm từ $y' \le a y + b$
**Đề bài**: Cho hàm khả vi $y: [0, \infty) \to \mathbb{R}$ thỏa mãn $y'(t) + a y(t) \le b$ với mọi $t \ge 0$ ($a > 0, b \in \mathbb{R}$). Chứng minh $y(t) \le \frac{b}{a} + \left(y(0) - \frac{b}{a}\right)e^{-at}$ và suy ra $\limsup_{t\to\infty} y(t) \le \frac{b}{a}$.

> [!hint]- Hướng dẫn
> 1. Nhân hai vế với nhân tử tích phân $e^{at} > 0$: $\frac{d}{dt}(e^{at} y(t)) \le b e^{at}$.
> 2. Tích phân từ $0$ đến $t$: $e^{at} y(t) - y(0) \le \frac{b}{a}(e^{at} - 1)$.
> 3. Chia hai vế cho $e^{at}$ thu được $y(t) \le \frac{b}{a} + \left(y(0) - \frac{b}{a}\right)e^{-at}$. Cho $t \to \infty$ được $\limsup y(t) \le \frac{b}{a}$.

### Bài 12 (⭐⭐⭐ — Putnam 2001 / IMC): Phản chứng không tồn tại nghiệm toàn cục cho $y' \ge y^2 + 1$
**Đề bài**: Chứng minh không tồn tại hàm khả vi $y: \mathbb{R} \to \mathbb{R}$ thỏa mãn $y'(x) \ge y(x)^2 + 1$ với mọi $x \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Chia hai vế cho $y(x)^2 + 1 > 0$: $\frac{y'(x)}{1 + y(x)^2} \ge 1 \implies \frac{d}{dx}(\arctan y(x)) \ge 1$ với mọi $x \in \mathbb{R}$.
> 2. Tích phân từ $0$ đến $x > 0$: $\arctan y(x) - \arctan y(0) \ge x$.
> 3. Khi $x > \pi$, vế trái luôn nhỏ hơn $\frac{\pi}{2} - \left(-\frac{\pi}{2}\right) = \pi$, mâu thuẫn với vế phải $> \pi$!

### Bài 13 (⭐⭐⭐⭐ — Evans): Bất đẳng thức Gronwall cho hệ phương trình vi phân $\dot{x} = f(t, x)$
**Đề bài**: Giả sử $f: [0, T] \times \mathbb{R}^n \to \mathbb{R}^n$ thỏa mãn điều kiện Lipschitz $\|f(t, u) - f(t, v)\| \le L\|u - v\|$. Nếu $x(t), y(t)$ là hai nghiệm của $\dot{z} = f(t, z)$, chứng minh $\|x(t) - y(t)\| \le e^{Lt} \|x(0) - y(0)\|$ với mọi $t \in [0, T]$.

> [!hint]- Hướng dẫn
> 1. Đặt $w(t) = \|x(t) - y(t)\|^2 = \langle x(t) - y(t), x(t) - y(t) \rangle$.
> 2. Lấy đạo hàm và dùng Cauchy–Schwarz + Lipschitz:
> $$w'(t) = 2\langle x(t) - y(t), f(t, x(t)) - f(t, y(t)) \rangle \le 2L \|x(t) - y(t)\|^2 = 2L w(t).$$
> 3. Áp dụng Gronwall vi phân: $w(t) \le e^{2Lt} w(0)$, lấy căn bậc hai thu được $\|x(t) - y(t)\| \le e^{Lt}\|x(0) - y(0)\|$. (Đặc biệt nếu $x(0)=y(0)$ thì $x \equiv y$: tính duy nhất nghiệm).

### Bài 14 (⭐⭐⭐⭐ — IMC 2017): Bất đẳng thức vi phân bậc hai $f''(x) \ge f(x)$ trên $[0, \infty)$
**Đề bài**: Cho $f \in C^2[0, \infty)$ thỏa mãn $f(x) \ge 0$, $f''(x) \ge f(x)$ với mọi $x \ge 0$, và $f$ bị chặn trên $[0, \infty)$. Chứng minh $f(x) \le f(0) e^{-x}$ với mọi $x \ge 0$.

> [!hint]- Hướng dẫn
> 1. Xét $g(x) = e^{-x}(f'(x) + f(x))$. Đạo hàm $g'(x) = e^{-x}(f''(x) - f(x)) \ge 0$, nên $g$ tăng trên $[0, \infty)$.
> 2. Nếu tồn tại $x_0$ sao cho $g(x_0) = c > 0$, thì với $x \ge x_0$ ta có $f'(x) + f(x) \ge c e^x \implies (e^x f(x))' \ge c e^{2x} \implies e^x f(x) \ge \frac{c}{2}e^{2x} + C_1 \implies f(x) \to +\infty$, mâu thuẫn $f$ bị chặn!
> 3. Vậy $g(x) \le 0$ với mọi $x \ge 0$, tức $f'(x) + f(x) \le 0 \implies (e^x f(x))' \le 0 \implies e^x f(x) \le f(0) \implies f(x) \le f(0)e^{-x}$.

### Bài 15 (⭐⭐⭐⭐ — Putnam 1996 / Berkeley): So sánh số không điểm nghiệm của $y'' + q(x)y = 0$
**Đề bài**: Cho $q(x) \ge c^2 > 0$ liên tục trên $[a, b]$. Chứng minh mọi nghiệm không tầm thường của $y'' + q(x)y = 0$ có ít nhất một không điểm trên mọi đoạn độ dài $\frac{\pi}{c}$.

> [!hint]- Hướng dẫn
> 1. Giả sử phản chứng tồn tại nghiệm $y(x) > 0$ trên $[x_0, x_0 + \pi/c]$.
> 2. Xét nghiệm $z(x) = \sin(c(x - x_0))$ của $z'' + c^2 z = 0$: trên $(x_0, x_0 + \pi/c)$ ta có $z(x) > 0$, $z(x_0) = z(x_0 + \pi/c) = 0$, $z'(x_0) = c > 0$, $z'(x_0 + \pi/c) = -c < 0$.
> 3. Tính đạo hàm Wronskian $(y'z - yz')' = y''z - yz'' = (c^2 - q(x))yz \le 0$.
> 4. Tích phân trên $[x_0, x_0 + \pi/c]$: $[y'z - yz']_{x_0}^{x_0+\pi/c} = c y(x_0+\pi/c) + c y(x_0) > 0$, mâu thuẫn với tích phân của hàm $\le 0$!


### Bài 16 (⭐⭐⭐ — Vở OLP 2026 (P3-C8)): Chặn đạo hàm cấp 2: $|f(x)| \le 1$ trên $[0, 1] \implies \exists c: |f''(c)| \le 16$
**Đề bài**: Cho $f \in C^2[0, 1]$ thỏa mãn $|f(x)| \le 1$ với mọi $x \in [0, 1]$. Chứng minh tồn tại $c \in [0, 1]$ sao cho $|f''(c)| \le 16$.

> [!hint]- Hướng dẫn
> 1. Phản chứng: giả sử $|f''(x)| > 16$ với mọi $x \in [0, 1]$. Vì $f''$ liên tục nên không đổi dấu; không mất tổng quát giả sử $f''(x) > 16$ trên $[0, 1]$.
> 2. Khai triển Taylor quanh $x_0 = \frac{1}{2}$ tại $x = 0$ và $x = 1$:
>    $$f(0) = f\!\left(\tfrac{1}{2}\right) - \tfrac{1}{2}f'\!\left(\tfrac{1}{2}\right) + \tfrac{1}{8}f''(\xi_1), \qquad f(1) = f\!\left(\tfrac{1}{2}\right) + \tfrac{1}{2}f'\!\left(\tfrac{1}{2}\right) + \tfrac{1}{8}f''(\xi_2).$$
> 3. Cộng hai đẳng thức: $f(0) + f(1) - 2f\!\left(\frac{1}{2}\right) = \frac{1}{8}\bigl(f''(\xi_1) + f''(\xi_2)\bigr) > 4$, mâu thuẫn với $|f(0) + f(1) - 2f(\frac{1}{2})| \le 4$.

### Bài 17 (⭐⭐⭐ — Vở OLP 2026 (P3-C9)): Bất đẳng thức vi phân Riccati $f^2 + f' \ge -1$ và độ dài khoảng $b - a \ge \pi$
**Đề bài**: Cho $f \in C^1(a, b)$ thỏa mãn $\lim_{x\to a^+} f(x) = +\infty$, $\lim_{x\to b^-} f(x) = -\infty$ và $f^2(x) + f'(x) \ge -1$ với mọi $x \in (a, b)$. Chứng minh $b - a \ge \pi$ và chỉ ra ví dụ đạt dấu bằng.

> [!hint]- Hướng dẫn
> 1. Biến đổi bất đẳng thức: $f'(x) \ge -(1 + f^2(x)) \iff \dfrac{f'(x)}{1 + f^2(x)} \ge -1 \iff \bigl(\arctan f(x)\bigr)' \ge -1$.
> 2. Lấy tích phân trên $[\alpha, \beta] \subset (a, b)$: $\arctan f(\beta) - \arctan f(\alpha) \ge -(\beta - \alpha)$.
> 3. Cho $\alpha \to a^+$ và $\beta \to b^-$ thu được $-\frac{\pi}{2} - \frac{\pi}{2} \ge -(b - a) \implies b - a \ge \pi$. Dấu bằng đạt với $f(x) = \cot x$ trên $(0, \pi)$.

### Bài 18 (⭐⭐⭐ — Vở OLP 2026 (P4-C6)): Tìm GTNN $\int_{-1}^1 e^x f(x)\,dx$ khi $f'' + 2f' + f \ge 1$ và $f(0) = 1$
**Đề bài**: Cho $f \in C^2(-1, 1)$ thỏa mãn $f(0) = 1$ và $f''(x) + 2f'(x) + f(x) \ge 1$ với mọi $x \in (-1, 1)$. Tìm giá trị nhỏ nhất của $\int_{-1}^1 e^x f(x)\,dx$.

> [!hint]- Hướng dẫn
> 1. Đặt $g(x) = e^x f(x)$. Ta có $g(0) = 1$ và $g''(x) = e^x\bigl(f''(x) + 2f'(x) + f(x)\bigr) \ge e^x$ với mọi $x \in (-1, 1)$.
> 2. Xét $h(x) = g(x) - e^x$: ta có $h(0) = 0$ và $h''(x) \ge 0$ nên $h$ lồi trên $(-1, 1)$, suy ra $h(x) \ge h(0) + h'(0)x = h'(0)x$ với mọi $x \in (-1, 1)$.
> 3. Tích phân trên $[-1, 1]$ (số hạng lẻ $h'(0)x$ triệt tiêu):
>    $$\int_{-1}^1 e^x f(x)\,dx = \int_{-1}^1 \bigl(e^x + h(x)\bigr)\,dx \ge \int_{-1}^1 e^x\,dx = e - e^{-1}.$$
>    Dấu bằng đạt tại $f(x) \equiv 1$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Ước lượng tuyến tính $y' \le py+q$** | Gronwall vi phân | Nhân nhân tử tích phân $\mu(t) = \exp(-\int p dt)$ |
| **Bất đẳng thức tích phân $u \le a + \int bu$** | Gronwall tích phân | Đặt biến phụ $v(t)$ bằng vế phải, đưa về PTVP |
| **Siêu tuyến tính $y' \ge y^{1+\alpha}$** | Phân ly biến số / Bihari | Tích phân $\int y^{-(1+\alpha)} dy$, xác định điểm nổ $T^*$ |
| **Phân bố điểm không của PTVP cấp hai** | Định lý So Sánh Sturm | Chọn phương trình mẫu $z'' + \omega^2 z = 0$ để chặn khoảng cách $\pi/\omega$ |
| **Tính duy nhất nghiệm phương trình vi phân** | Gronwall tích phân | Đánh giá sai phân hai nghiệm qua điều kiện Lipschitz, suy ra $u(t) \le 0$ |
| **Khảo sát độ ổn định tiệm cận** | Hàm năng lượng Lyapunov | Chứng minh $V'(t) \le -c V(t) \implies V(t) \le V(0)e^{-ct}$ |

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
| 1 | Nhân tử tích phân sai dấu | Nhầm $y' - py \le q$ thành nhân $e^{\int p}$ | Luôn viết rõ: $[y e^{-\int p}]' = (y' - py)e^{-\int p} \le q e^{-\int p}$ |
| 2 | Nhầm lẫn hướng so sánh Sturm | Tưởng $Q \ge q$ thì khoảng cách nghiệm dài hơn | $Q$ lớn hơn $\implies$ sóng dao động nhanh hơn $\implies$ khoảng cách nghiệm NGẮN HƠN |
| 3 | Quên kiểm tra miền xác định khi có nổ nghiệm | Tích phân vượt qua điểm kỳ dị | Xác định thời điểm nổ $T^*$ trước khi kết luận nghiệm toàn cục |
| 4 | Bỏ quên điều kiện không âm trong Gronwall | Áp dụng cho hàm đổi dấu | Luôn đánh giá trị tuyệt đối $\vert u(t)\vert$ trước khi áp dụng Gronwall tích phân |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số khả vi $y(t)$ trên $[0, +\infty)$ thỏa mãn điều kiện:
> $$ y'(t) \le -3 y(t) + 6, \qquad y(0) = 5 $$
> 1. Tìm ước lượng chặn trên của $y(t)$ với mọi $t \ge 0$.
> 2. Khảo sát giới hạn $\lim_{t \to +\infty} y(t)$.
> 
> **Lời giải**:
> 1. **Tìm ước lượng chặn trên của $y(t)$**:
>    - Chuyển vế bất đẳng thức vi phân:
>      $$ y'(t) + 3 y(t) \le 6 $$
>    - Nhân tử tích phân tương ứng là $\mu(t) = e^{\int_0^t 3 ds} = e^{3t} > 0$.
>    - Nhân hai vế với $e^{3t}$:
>      $$ e^{3t} y'(t) + 3 e^{3t} y(t) \le 6 e^{3t} $$
>    - Nhận dạng đạo hàm vế trái:
>      $$ \frac{d}{dt}\left[ y(t) e^{3t} \right] \le 6 e^{3t} $$
>    - Lấy tích phân hai vế từ $0$ đến $t$:
>      $$ \int_0^t \frac{d}{ds}\left[ y(s) e^{3s} \right] ds \le \int_0^t 6 e^{3s} ds $$
>      $$ y(t) e^{3t} - y(0) \le \left[ 2 e^{3s} \right]_0^t = 2 e^{3t} - 2 $$
>    - Thay điều kiện ban đầu $y(0) = 5$:
>      $$ y(t) e^{3t} - 5 \le 2 e^{3t} - 2 \implies y(t) e^{3t} \le 2 e^{3t} + 3 $$
>    - Nhân hai vế với $e^{-3t} > 0$:
>      $$ y(t) \le 2 + 3 e^{-3t} \quad (\forall t \ge 0) $$
> 
> 2. **Khảo sát giới hạn khi $t \to +\infty$**:
>    - Khi $t \to +\infty$, ta có $e^{-3t} \to 0$, do đó:
>      $$ \limsup_{t \to +\infty} y(t) \le \lim_{t \to +\infty} (2 + 3 e^{-3t}) = 2 $$
>    - Nếu bổ sung điều kiện đẳng thức hoặc đánh giá hai phía, nghiệm tiệm cận tiến về giá trị cân bằng ổn định $y = 2$.
> 
> **Kết luận**: $y(t) \le 2 + 3 e^{-3t}$ với mọi $t \ge 0$ và $\limsup_{t \to +\infty} y(t) \le 2$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Differential-Inequality]]
- **Chuyên đề PTVP Tuyến tính**: [[Pattern-GT-Linear-ODE]]
- **Chuyên đề Bất đẳng thức tích phân**: [[Pattern-GT-Integral-Inequalities]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🟢 Nhóm 1: Trọng tâm OLP Toán SV Việt Nam (22 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
