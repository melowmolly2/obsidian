---
title: "[Pattern-Ex] Hàm Lồi & Bất Đẳng Thức Jensen - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern-Ex] Hàm lồi và BĐT Jensen"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Convex-Jensen]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
---

# 🎯 HÀM LỒI & BẤT ĐẲNG THỨC JENSEN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Bất đẳng thức Jensen / Phương pháp tiếp tuyến / BĐT Karamata trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 2 | Khảo sát tính lồi qua đạo hàm cấp hai $f''(x) \ge 0$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf#page=4\|Giải tích tuần 2 (Đạo hàm).pdf]] | 4 | ⭐⭐ | | | $f(x) = x^4 - 4x^3 + 6x^2$ |
| 2 | GT 2026 Tuần 3 | Bài toán tối ưu góc nhìn cực đại (Viewing Angle) | [[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf#page=5\|Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]] | 5 | ⭐⭐⭐ | | | Cực trị hàm lượng giác $\arctan$ |
| 3 | Kỷ yếu 2023 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=18\|OTSV2023_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Bất đẳng thức Jensen dạng $\sum \frac{a}{b+c} \ge \frac{3}{2}$ |
| 4 | Kỷ yếu 2022 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=26\|OTSV2022_Ky_yeu.pdf]] | 26 | ⭐⭐⭐ | | | Điều kiện lồi của hàm lũy thừa $x^p$ |
| 5 | Kỷ yếu 2019 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=10\|OTSV2019_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Phương pháp tiếp tuyến $e^x \ge 1 + x$ |
| 6 | `bai giang ve ham so.pdf` | Bổ đề ba dây cung và tính liên tục hàm lồi | [[olympic notes/tong hop bai giang/pdf_sources/bai giang ve ham so.pdf#page=40\|bai giang ve ham so.pdf]] | 40 | ⭐⭐ | | | Dây cung $f(\lambda x + (1-\lambda)y)$ |
| 7 | Đoàn Chí GT2 | Bất đẳng thức Jensen tích phân trên đoạn $[a, b]$ | [[olympic notes/sach & de thi/pdf_sources/Bai Tap Giai Tich Tap 2-Doan Chi.pdf#page=25\|Bai Tap Giai Tich Tap 2-Doan Chi.pdf]] | 25 | ⭐⭐⭐ | | | $f(\frac{1}{b-a}\int g) \le \frac{1}{b-a}\int f(g)$ |
| 8 | Chuyên sâu | Bất đẳng thức trội Karamata (Majorization) | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | So sánh hai bộ số có quan hệ trội |
| 9 | Chuyên sâu | Bất đẳng thức lồi Popoviciu cho 3 biến | Tuyển chọn OLP | - | ⭐⭐⭐ | | | $f(x)+f(y)+f(z)+3f(\frac{x+y+z}{3}) \ge 2\sum f(\frac{x+y}{2})$ |
| 10 | Chuyên sâu | Biến đổi liên hợp lồi Legendre-Fenchel & BĐT Young | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | $f^*(y) = \sup_x (xy - f(x))$ |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Khảo Sát Tính Lồi Qua Đạo Hàm Cấp Hai (GT 2026 Tuần 2)
**Đề bài**: Xét tính lồi, lõm của hàm số $f(x) = x^4 - 4x^3 + 6x^2$ trên $\mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Tập xác định $D = \mathbb{R}$. Hàm đa thức thuộc lớp $C^\infty(\mathbb{R})$.
> 2. Tính đạo hàm cấp 1:
>    $$ f'(x) = 4x^3 - 12x^2 + 12x $$
> 3. Tính đạo hàm cấp 2:
>    $$ f''(x) = 12x^2 - 24x + 12 = 12(x^2 - 2x + 1) = 12(x - 1)^2 $$
> 4. Xét dấu $f''(x)$:
>    - Với mọi $x \in \mathbb{R}$, ta luôn có $(x - 1)^2 \ge 0 \implies f''(x) \ge 0$.
>    - Dấu đẳng thức chỉ xảy ra tại điểm cô lập duy nhất $x = 1$.
> 5. **Kết luận**: Hàm số $f(x)$ là hàm **lồi ngặt** trên toàn bộ trục số thực $\mathbb{R}$.
>
---

### Bài 2: Tối Ưu Góc Nhìn Cực Đại (GT 2026 Tuần 3)
**Đề bài**: Một bức tranh cao $1.4\text{ m}$ được treo trên tường sao cho mép dưới của tranh cách mắt người quan sát $1.8\text{ m}$. Hỏi người quan sát phải đứng cách tường một khoảng cách $x > 0$ bằng bao nhiêu để góc nhìn bức tranh là lớn nhất?

> [!hint]- Hướng dẫn
> 1. Đặt $H_1 = 1.8\text{ m}$ (khoảng cách từ mắt đến mép dưới) và $H_2 = 1.8 + 1.4 = 3.2\text{ m}$ (khoảng cách từ mắt đến mép trên).
> 2. Góc nhìn tranh $\theta(x)$ được biểu diễn qua hàm lượng giác:
>    $$ \theta(x) = \arctan\left(\frac{H_2}{x}\right) - \arctan\left(\frac{H_1}{x}\right) = \arctan\left(\frac{3.2}{x}\right) - \arctan\left(\frac{1.8}{x}\right) $$
> 3. Tính đạo hàm của $\theta(x)$ theo biến khoảng cách $x > 0$:
>    $$ \theta'(x) = \frac{-\frac{3.2}{x^2}}{1 + \left(\frac{3.2}{x}\right)^2} - \frac{-\frac{1.8}{x^2}}{1 + \left(\frac{1.8}{x}\right)^2} = \frac{-3.2}{x^2 + 3.2^2} + \frac{1.8}{x^2 + 1.8^2} $$
> 4. Tìm điểm dừng $\theta'(x) = 0$:
>    $$ \frac{1.8}{x^2 + 1.8^2} = \frac{3.2}{x^2 + 3.2^2} \iff 1.8(x^2 + 10.24) = 3.2(x^2 + 3.24) $$
>    $$ \iff 1.8x^2 + 18.432 = 3.2x^2 + 10.368 \iff 1.4x^2 = 8.064 \iff x^2 = \frac{8.064}{1.4} = 5.76 $$
>    $$ \implies x = \sqrt{5.76} = 2.4\text{ m} $$
> 5. Tổng quát hóa: Điểm cực đại luôn đạt tại trung bình nhân của hai độ cao $x = \sqrt{H_1 H_2} = \sqrt{1.8 \times 3.2} = \sqrt{5.76} = 2.4\text{ m}$.
> 6. Kiểm tra đạo hàm cấp hai: $\theta''(2.4) < 0$, khẳng định đây là điểm cực đại toàn cục.
> 7. **Kết luận**: Người quan sát cần đứng cách tường $2.4\text{ m}$.
>
---

### Bài 3: Bất Đẳng Thức Nesbitt Bằng Jensen (Kỷ yếu 2023 GT Bảng A C2)
**Đề bài**: Cho $a, b, c > 0$ thỏa mãn $a + b + c = 1$. Chứng minh $\sum \frac{a}{b + c} \ge \frac{3}{2}$.

> [!hint]- Hướng dẫn
> 1. Viết lại số hạng: $\frac{a}{b + c} = \frac{a}{1 - a}$.
> 2. Xét hàm $f(x) = \frac{x}{1 - x}$ trên $(0, 1)$.
>    $$ f'(x) = \frac{1}{(1 - x)^2}, \qquad f''(x) = \frac{2}{(1 - x)^3} > 0 \quad (\forall x \in (0, 1)) $$
>    Suy ra $f$ lồi ngặt trên $(0, 1)$.
> 3. Áp dụng Bất đẳng thức Jensen với $\lambda_1 = \lambda_2 = \lambda_3 = 1/3$:
>    $$ \frac{f(a) + f(b) + f(c)}{3} \ge f\left(\frac{a + b + c}{3}\right) = f\left(\frac{1}{3}\right) = \frac{1/3}{1 - 1/3} = \frac{1}{2} $$
> 4. Nhân hai vế với 3:
>    $$ \sum \frac{a}{b + c} = f(a) + f(b) + f(c) \ge \frac{3}{2} $$
> 5. Đẳng thức xảy ra khi $a = b = c = 1/3$.
>
---

### Bài 4: Điều Kiện Lồi Của Hàm Lũy Thừa $x^p$ (Kỷ yếu 2022 GT Bảng B C2)
**Đề bài**: Tìm tất cả các giá trị của tham số $p \in \mathbb{R}$ để hàm số $f(x) = x^p$ là hàm lồi trên $(0, +\infty)$.

> [!hint]- Hướng dẫn
> 1. Tập xác định $x \in (0, +\infty)$.
> 2. Tính đạo hàm cấp 1 và cấp 2:
>    $$ f'(x) = p x^{p-1} $$
>    $$ f''(x) = p(p - 1) x^{p-2} $$
> 3. Điều kiện để $f(x)$ là hàm lồi trên $(0, +\infty)$ là $f''(x) \ge 0$ với mọi $x > 0$.
> 4. Vì $x > 0$ nên $x^{p-2} > 0$. Do đó:
>    $$ f''(x) \ge 0 \iff p(p - 1) \ge 0 \iff p \le 0 \quad \text{hoặc} \quad p \ge 1 $$
> 5. **Kết luận**:
>    - $f(x) = x^p$ là hàm lồi khi $p \in (-\infty, 0] \cup [1, +\infty)$.
>    - $f(x) = x^p$ là hàm lõm khi $p \in [0, 1]$.
>
---

### Bài 5: Phương Pháp Tiếp Tuyến $e^x \ge 1 + x$ (Kỷ yếu 2019 GT Bảng A C1)
**Đề bài**: Chứng minh rằng với mọi $x \in \mathbb{R}$, ta có $e^x \ge 1 + x$. Mở rộng chứng minh $e^x \ge e^a + e^a(x - a)$ với mọi $a \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Xét hàm số $f(x) = e^x$ trên $\mathbb{R}$.
>    Đạo hàm: $f'(x) = e^x$, $f''(x) = e^x > 0$ với mọi $x \in \mathbb{R}$.
>    Do đó $f(x) = e^x$ là hàm lồi ngặt trên toàn bộ $\mathbb{R}$.
> 2. Theo tính chất của hàm lồi (tiêu chuẩn cấp 1), đồ thị hàm lồi luôn nằm phía trên đường tiếp tuyến tại bất kỳ điểm $x = a$:
>    $$ f(x) \ge f(a) + f'(a)(x - a) \quad (\forall x, a \in \mathbb{R}) $$
> 3. Thay $f(a) = e^a$ và $f'(a) = e^a$:
>    $$ e^x \ge e^a + e^a(x - a) $$
> 4. Chọn điểm tiếp xúc đặc biệt $a = 0$:
>    $$ e^x \ge e^0 + e^0(x - 0) = 1 + x $$
> 5. Đẳng thức xảy ra khi và chỉ khi $x = a$ (hoặc $x = 0$).
>
---

### Bài 6: Bổ Đề Ba Dây Cung (`bai giang ve ham so.pdf`)
**Đề bài**: Cho $f$ là hàm lồi trên khoảng mở $(a, b)$. Chứng minh rằng $f$ liên tục tại mọi điểm $x_0 \in (a, b)$.

> [!hint]- Hướng dẫn
> 1. Lấy $x_1, x_4 \in (a, b)$ sao cho $a < x_1 < x_0 < x_4 < b$.
> 2. Với mọi $x \in (x_0, x_4)$, áp dụng Bổ đề Ba Dây Cung:
>    $$ \frac{f(x_0) - f(x_1)}{x_0 - x_1} \le \frac{f(x) - f(x_0)}{x - x_0} \le \frac{f(x_4) - f(x_0)}{x_4 - x_0} $$
> 3. Nhân hai vế với $(x - x_0) > 0$:
>    $$ (x - x_0) \frac{f(x_0) - f(x_1)}{x_0 - x_1} \le f(x) - f(x_0) \le (x - x_0) \frac{f(x_4) - f(x_0)}{x_4 - x_0} $$
> 4. Cho $x \to x_0^+$, theo nguyên lý kẹp ta có $\lim_{x \to x_0^+} [f(x) - f(x_0)] = 0$.
> 5. Tương tự cho giới hạn bên trái khi $x \in (x_1, x_0)$: $\lim_{x \to x_0^-} [f(x) - f(x_0)] = 0$.
> 6. **Kết luận**: $\lim_{x \to x_0} f(x) = f(x_0)$, do đó hàm lồi $f$ luôn liên tục trên khoảng mở $(a, b)$.
>
---

### Bài 7: Bất Đẳng Thức Jensen Tích Phân (Đoàn Chí GT2)
**Đề bài**: Cho hàm số $g(x) > 0$ khả tích trên $[0, 1]$ thỏa mãn $\int_0^1 g(x) dx = 1$. Chứng minh:
$$ \int_0^1 \ln(g(x)) dx \le 0 $$
và dấu đẳng thức xảy ra khi nào?

> [!hint]- Hướng dẫn
> 1. Xét hàm số $f(u) = \ln u$ trên $(0, +\infty)$.
>    Đạo hàm: $f''(u) = -1/u^2 < 0$, vậy $f$ là hàm lõm ngặt trên $(0, +\infty)$.
> 2. Áp dụng Bất đẳng thức Jensen dạng tích phân cho hàm lõm trên đoạn $[0, 1]$ với độ đo Lebesgue $dx$:
>    $$ \int_0^1 \ln(g(x)) dx \le \ln\left( \int_0^1 g(x) dx \right) $$
> 3. Vì giả thiết $\int_0^1 g(x) dx = 1$, ta có:
>    $$ \ln\left( \int_0^1 g(x) dx \right) = \ln(1) = 0 $$
> 4. Suy ra:
>    $$ \int_0^1 \ln(g(x)) dx \le 0 $$
> 5. Vì $\ln u$ lõm ngặt, dấu đẳng thức xảy ra khi và chỉ khi $g(x) = C$ hầu khắp nơi trên $[0, 1]$. Do $\int_0^1 g(x) dx = 1$ nên $C = 1$, tức $g(x) \equiv 1$.
>
---

### Bài 8: Bất Đẳng Thức Trội Karamata (Chuyên sâu)
**Đề bài**: Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng:
$$ a^4 + b^4 + c^4 \ge a^3 + b^3 + c^3 $$

> [!hint]- Hướng dẫn
> 1. Xét hàm số $f(x) = x^4 - x^3$ trên $(0, +\infty)$.
>    Tính đạo hàm:
>    $$ f'(x) = 4x^3 - 3x^2, \qquad f''(x) = 12x^2 - 6x = 6x(2x - 1) $$
>    Ta thấy $f''(x) > 0$ khi $x > 1/2$.
> 2. Cách 1: Phương pháp tiếp tuyến tại $x = 1$.
>    - $f(1) = 0$.
>    - $f'(1) = 4(1)^3 - 3(1)^2 = 1$.
>    - Tiếp tuyến tại 1: $y = 1(x - 1) = x - 1$.
>    - Xét hiệu:
>      $$ f(x) - (x - 1) = x^4 - x^3 - x + 1 = x^3(x - 1) - (x - 1) = (x - 1)(x^3 - 1) = (x - 1)^2 (x^2 + x + 1) \ge 0 $$
>    - Bất đẳng thức đúng với mọi $x > 0$!
> 3. Cộng 3 bất đẳng thức tiếp tuyến cho $a, b, c$:
>    $$ f(a) \ge a - 1 $$
>    $$ f(b) \ge b - 1 $$
>    $$ f(c) \ge c - 1 $$
>    $$ \implies f(a) + f(b) + f(c) \ge (a + b + c) - 3 = 3 - 3 = 0 $$
> 4. Thay lại định nghĩa của $f$:
>    $$ (a^4 - a^3) + (b^4 - b^3) + (c^4 - c^3) \ge 0 \iff a^4 + b^4 + c^4 \ge a^3 + b^3 + c^3 $$
> 5. **Kết luận**: Bất đẳng thức được chứng minh hoàn tất.
>
---

### Bài 9: Bất Đẳng Thức Lồi Popoviciu Cho 3 Biến (Chuyên sâu)
**Đề bài**: Cho $f: I \to \mathbb{R}$ là hàm lồi. Chứng minh Bất đẳng thức Popoviciu:
$$ f(x) + f(y) + f(z) + 3 f\left(\frac{x+y+z}{3}\right) \ge 2 \left[ f\left(\frac{x+y}{2}\right) + f\left(\frac{y+z}{2}\right) + f\left(\frac{z+x}{2}\right) \right] $$

> [!hint]- Hướng dẫn
> 1. Không mất tính tổng quát, giả sử $x \le y \le z$.
> 2. Xét hai trường hợp vị trí tương đối của $y$ so với tâm $\frac{x+z}{2}$:
>    - **Trường hợp 1**: $y \le \frac{x+z}{2}$. Khi đó $y \le \frac{x+y+z}{3} \le \frac{x+z}{2}$.
>      Ta phân tích hai bộ số và thiết lập các tổ hợp lồi trung gian.
> 3. Biểu diễn các trung điểm:
>    $$ \frac{x+y}{2} = \frac{1}{2} x + \frac{1}{2} y $$
>    $$ \frac{x+z}{2} = \frac{1}{2} x + \frac{1}{2} z $$
>    $$ \frac{y+z}{2} = \frac{1}{2} y + \frac{1}{2} z $$
> 4. Sử dụng Bất đẳng thức Karamata:
>    Xây dựng hai bộ véc-tơ 6 chiều:
>    $$ \mathbf{u} = \left( x, y, z, \frac{x+y+z}{3}, \frac{x+y+z}{3}, \frac{x+y+z}{3} \right) $$
>    $$ \mathbf{v} = \left( \frac{x+y}{2}, \frac{x+y}{2}, \frac{y+z}{2}, \frac{y+z}{2}, \frac{z+x}{2}, \frac{z+x}{2} \right) $$
> 5. Kiểm tra điều kiện trội: Tổng các phần tử của $\mathbf{u}$ bằng $2(x+y+z)$, tổng các phần tử của $\mathbf{v}$ bằng $2(x+y+z)$.
>    Sau khi sắp xếp giảm dần, ta kiểm tra các tổng riêng phần: $\mathbf{u} \succ \mathbf{v}$.
> 6. Áp dụng định lý Karamata cho hàm lồi $f$, ta có ngay Bất đẳng thức Popoviciu.
>
---

### Bài 10: Biến Đổi Liên Hợp Lồi Legendre-Fenchel (Chuyên sâu)
**Đề bài**: Tìm biến đổi liên hợp Fenchel của hàm số $f(x) = e^x$ và suy ra bất đẳng thức đại số liên quan.

> [!hint]- Hướng dẫn
> 1. Theo định nghĩa:
>    $$ f^*(y) = \sup_{x \in \mathbb{R}} \{ x y - e^x \} $$
> 2. Xét hàm $g(x) = x y - e^x$ với tham số $y$:
>    - **Nếu $y \le 0$**: Với mọi $x \in \mathbb{R}$, $x y - e^x \le |x y| - e^x$. Khi $x \to +\infty$ thì $x y - e^x \to -\infty$; khi $x \to -\infty$ thì $x y \to +\infty$ (nếu $y < 0$) nhưng khi $y = 0$, $g(x) = -e^x < 0$ và $\sup_{x \in \mathbb{R}} (-e^x) = 0$ khi $x \to -\infty$. Nếu $y < 0$, khi $x \to -\infty$ thì $xy \to +\infty$, do đó $\sup = +\infty$. Vậy miền hữu hiệu của liên hợp là $y > 0$ và $y = 0$ (cho giá trị 0).
>    - **Nếu $y > 0$**: Đạo hàm $g'(x) = y - e^x = 0 \iff e^x = y \iff x = \ln y$.
>      Đạo hàm cấp hai $g''(x) = -e^x < 0$, do đó $x = \ln y$ là điểm cực đại toàn cục duy nhất.
>      Giá trị cực đại:
>      $$ g(\ln y) = y \ln y - e^{\ln y} = y \ln y - y $$
> 3. Biến đổi Fenchel hoàn chỉnh:
>    $$ f^*(y) = \begin{cases} y \ln y - y & \text{khi } y > 0 \\ 0 & \text{khi } y = 0 \\ +\infty & \text{khi } y < 0 \end{cases} $$
> 4. **Hệ quả Bất đẳng thức Fenchel-Young**:
>    Với mọi $x \in \mathbb{R}$ và $y > 0$:
>    $$ x y \le f(x) + f^*(y) = e^x + y \ln y - y $$
>    $$ \iff x y - y \ln y + y \le e^x $$
>    Đẳng thức xảy ra khi và chỉ khi $x = \ln y$.
>
---

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ lồi chính | Dấu hiệu đặc trưng & Kỹ thuật cốt lõi |
|---------------|-------------------|---------------------------------------|
| **Đánh giá tổng hoán vị đối xứng** | Jensen rời rạc | Tổng $\sum x_i = C$, các biến độc lập trong từng số hạng $f(x_i)$ |
| **Bất đẳng thức có biến đổi dấu** | Phương pháp Tiếp tuyến | Đánh giá $f(x) \ge A x + B$, tiếp tuyến tại điểm rơi đối xứng |
| **So sánh hai biểu thức cùng bậc** | Bất đẳng thức Karamata | Kiểm tra quan hệ trội $\mathbf{x} \succ \mathbf{y}$ sau khi xếp thứ tự |
| **Bất đẳng thức tích phân hàm** | Jensen tích phân | Chuẩn hóa độ đo thành độ đo xác suất ($\mu(\Omega) = 1$) |
| **Tối ưu hóa hình học / giải tích** | Cực trị hàm lồi | Cực tiểu tại điểm dừng ($f' = 0$), cực đại luôn đạt tại biên |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |
| Bài 7 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |
| Bài 10 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Dùng Jensen cho hàm không thuần lồi | Hàm đổi dấu đạo hàm 2 trên miền xét | Kiểm tra dấu của $f''(x)$ trên toàn miền; nếu đổi dấu chuyển sang Tiếp tuyến |
| 2 | Nhầm chiều bất đẳng thức Jensen | Lẫn lộn giữa hàm lồi ($f'' \ge 0$) và hàm lõm ($f'' \le 0$) | Khắc ghi: Lồi = Bát ngửa = Đồ thị nằm trên tiếp tuyến = $f(\text{tb}) \le \text{tb}(f)$ |
| 3 | Quên kiểm tra $\sum \lambda_i = 1$ | Chia sai mẫu số trọng số | Viết tường minh mẫu số $\sum \lambda_i$ trước khi rút gọn |
| 4 | Dùng Karamata khi chưa sắp thứ tự | Áp dụng trực tiếp vào biến tự do | Luôn thêm câu: "Không mất tính tổng quát giả sử $x_1 \ge x_2 \ge \dots \ge x_n$" |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho các số thực dương $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng:
> $$ \frac{a}{1 + b^2} + \frac{b}{1 + c^2} + \frac{c}{1 + a^2} \ge \frac{3}{2} $$
> 
> **Lời giải**:
> 1. **Biến đổi bằng kỹ thuật Cauchy ngược dấu**:
>    - Nhận thấy ở mẫu số có $1 + b^2 \ge 2b$, việc dùng trực tiếp bất đẳng thức ở mẫu sẽ làm ngược chiều bất đẳng thức.
>    - Ta sử dụng kỹ thuật Cauchy ngược dấu:
>      $$ \frac{a}{1 + b^2} = a - \frac{a b^2}{1 + b^2} $$
>    - Áp dụng bất đẳng thức AM-GM (hệ quả của tính lõm hàm $\ln$ hoặc hàm lồi bậc hai):
>      $$ 1 + b^2 \ge 2b \implies \frac{a b^2}{1 + b^2} \le \frac{a b^2}{2b} = \frac{a b}{2} $$
>    - Suy ra:
>      $$ \frac{a}{1 + b^2} \ge a - \frac{a b}{2} $$
> 2. **Cộng các bất đẳng thức tương ứng**:
>    - Tương tự cho hai biến còn lại:
>      $$ \frac{b}{1 + c^2} \ge b - \frac{b c}{2} $$
>      $$ \frac{c}{1 + a^2} \ge c - \frac{c a}{2} $$
>    - Cộng vế theo vế ba bất đẳng thức trên:
>      $$ \sum \frac{a}{1 + b^2} \ge (a + b + c) - \frac{a b + b c + c a}{2} = 3 - \frac{a b + b c + c a}{2} $$
> 3. **Đánh giá đại lượng $a b + b c + c a$**:
>    - Ta có bất đẳng thức đại số cơ bản:
>      $$ (a + b + c)^2 \ge 3(a b + b c + c a) \implies a b + b c + c a \le \frac{(a + b + c)^2}{3} = \frac{3^2}{3} = 3 $$
>    - Thay vào biểu thức đánh giá:
>      $$ \sum \frac{a}{1 + b^2} \ge 3 - \frac{3}{2} = \frac{3}{2} $$
> 4. **Xác định dấu đẳng thức**:
>    - Dấu đẳng thức ở bước Cauchy ngược dấu xảy ra khi $b = 1, c = 1, a = 1$.
>    - Dấu đẳng thức ở bước đánh giá tổng xảy ra khi $a = b = c = 1$.
>    - Cả hai điều kiện đồng thời thỏa mãn khi $a = b = c = 1$.
> 
> **Kết luận**: Bất đẳng thức được chứng minh hoàn tất.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Convex-Jensen]]
- **Chuyên đề Bất đẳng thức tích phân**: [[Pattern-GT-Integral-Inequalities]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#2️⃣ ĐẠO HÀM & VI PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
