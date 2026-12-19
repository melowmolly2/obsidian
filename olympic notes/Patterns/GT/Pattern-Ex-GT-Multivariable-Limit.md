---
title: "[Pattern-Ex] Giới Hạn Hàm Nhiều Biến - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/limit
aliases:
  - "[Pattern-Ex] Multivariable Limit"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Multivariable-Limit]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-Double-Integral-Change-Order]]"
priority: core
study_status: todo
---

# 🎯 GIỚI HẠN HÀM NHIỀU BIẾN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Kiểm tra đường tới Parabol / Tọa độ cực chặn đều / Bất đẳng thức AM-GM trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 1 | Phân thức không tồn tại giới hạn $\lim \frac{x^2 y}{x^4 + y^2}$ | *(Chưa có PDF: `Giải tích tuần 1 (PTVP).pdf`)* | 2 | ⭐⭐ | | | Thử đường $y = x^2$ |
| 2 | GT 2026 Tuần 1 | Tọa độ cực và nguyên lý kẹp cho $\lim \frac{x^3 + y^3}{x^2 + y^2} = 0$ | *(Chưa có PDF: `Giải tích tuần 1 (PTVP).pdf`)* | 2 | ⭐⭐ | | | Chặn đều $\vert\cos^3\theta + \sin^3\theta\vert \le 2$ |
| 3 | Kỷ yếu 2023 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=14\|OTSV2023_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | $\lim \frac{\sin(x^2 + y^2)}{x^2 + y^2} = 1$ |
| 4 | Kỷ yếu 2022 | GT Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=22\|OTSV2022_Ky_yeu.pdf]] | 22 | ⭐⭐⭐ | | | $\lim \frac{x^2 y^2}{x^4 + y^4}$ (phụ thuộc đường thẳng) |
| 5 | Kỷ yếu 2019 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=10\|OTSV2019_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Tiêu chuẩn số mũ $\lim \frac{x^a y^b}{x^c + y^d}$ |
| 6 | Kỷ yếu 2018 | GT Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=12\|OTSV2018_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Đánh giá AM-GM cho $\lim \frac{x^3 y}{x^4 + y^2} = 0$ |
| 7 | Tuyển chọn OLP | Khử căn thức đa biến $\lim \frac{x y}{\sqrt{x^2 + y^2}} = 0$ | Tuyển chọn OLP | - | ⭐⭐ | | | Tọa độ cực $r \cos\theta\sin\theta$ |
| 8 | Tuyển chọn OLP | Phân thức bậc 6 và bậc 4 $\lim \frac{x^2 y^2}{x^2 y^2 + (x - y)^2}$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Thử đường $y = x$ và $y = 0$ |
| 9 | Tuyển chọn OLP | Khai triển Maclaurin tương đương $\lim \frac{\ln(1 + x^2 + y^2)}{x^2 + y^2} = 1$ | Tuyển chọn OLP | - | ⭐⭐ | | | Đặt $t = x^2 + y^2 \to 0$ |
| 10 | Đề thi OLP Nâng cao | Giới hạn hàm lượng giác hỗn hợp $\lim \frac{1 - \cos(x y)}{(x^2 + y^2)^2}$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | So sánh đường $y = x$ và $y = 0$ |
| 11 | Berkeley | Hàm có giới hạn theo mọi đường thẳng nhưng không có giới hạn tại $(0, 0)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Apostol | Tính khả vi Fréchet vs đạo hàm riêng và đạo hàm theo hướng | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam / Berkeley | Đánh giá giới hạn nhiều biến bằng AM–GM trọng số | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC | Phản ví dụ Định lý Schwarz ($f_{xy}(0,0) \ne f_{yx}(0,0)$) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley | Giới hạn tại vô cực của hàm đa thức hai biến $\frac{x^2 y^2}{x^4 + y^4 + x^2 + y^2}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Phân Thức $\frac{x^2 y}{x^4 + y^2}$ (GT 2026 Tuần 1)
**Đề bài**: Khảo sát sự tồn tại của giới hạn $L = \lim_{(x, y) \to (0, 0)} \frac{x^2 y}{x^4 + y^2}$.

> [!hint]- Hướng dẫn
> 1. Thử đường thẳng $y = mx$:
>    $$ \lim_{x \to 0} \frac{x^2(mx)}{x^4 + m^2 x^2} = \lim_{x \to 0} \frac{mx}{x^2 + m^2} = 0 \quad (\forall m) $$
> 2. Thử đường parabol $y = x^2$:
>    $$ \lim_{x \to 0} \frac{x^2(x^2)}{x^4 + (x^2)^2} = \lim_{x \to 0} \frac{x^4}{2x^4} = \frac{1}{2} $$
> 3. Vì $1/2 \neq 0$, giới hạn dọc theo parabol khác giới hạn dọc theo các đường thẳng.
> 4. **Kết luận**: Giới hạn không tồn tại.
>
---

### Bài 2: Tọa Độ Cực Cho $\frac{x^3 + y^3}{x^2 + y^2}$ (GT 2026 Tuần 1)
**Đề bài**: Tính giới hạn $L = \lim_{(x, y) \to (0, 0)} \frac{x^3 + y^3}{x^2 + y^2}$.

> [!hint]- Hướng dẫn
> 1. Đổi sang tọa độ cực: $x = r\cos\theta, y = r\sin\theta$ ($r > 0$).
> 2. Biểu thức hàm số:
>    $$ f(r, \theta) = \frac{r^3(\cos^3\theta + \sin^3\theta)}{r^2} = r(\cos^3\theta + \sin^3\theta) $$
> 3. Đánh giá chặn đều:
>    $$ |\cos^3\theta + \sin^3\theta| \le |\cos^3\theta| + |\sin^3\theta| \le 1 + 1 = 2 $$
>    $$ 0 \le |f(r, \theta)| \le 2r $$
> 4. Khi $(x, y) \to (0, 0) \implies r \to 0^+ \implies 2r \to 0$.
> 5. Theo nguyên lý kẹp: $L = 0$.
> 6. **Kết luận**: Giới hạn bằng $0$.
>
---

### Bài 3: Giới Hạn Tương Đương Lượng Giác (Kỷ yếu 2023 GT Bảng A C1)
**Đề bài**: Tính giới hạn $L = \lim_{(x, y) \to (0, 0)} \frac{\sin(x^2 + y^2)}{x^2 + y^2}$.

> [!hint]- Hướng dẫn
> 1. Đặt biến phụ $t = x^2 + y^2$.
> 2. Khi $(x, y) \to (0, 0)$ và $(x, y) \neq (0, 0)$, ta có $t > 0$ và $t \to 0^+$.
> 3. Giới hạn trở thành giới hạn hàm một biến cơ bản:
>    $$ L = \lim_{t \to 0^+} \frac{\sin t}{t} = 1 $$
> 4. **Kết luận**: Giới hạn bằng $1$.
>
---

### Bài 4: Phân Thức Đồng Bậc Bậc 4 (Kỷ yếu 2022 GT Bảng B C1)
**Đề bài**: Xét sự tồn tại của giới hạn $L = \lim_{(x, y) \to (0, 0)} \frac{x^2 y^2}{x^4 + y^4}$.

> [!hint]- Hướng dẫn
> 1. Thử đường thẳng $y = mx$:
>    $$ \lim_{x \to 0} \frac{x^2 (mx)^2}{x^4 + (mx)^4} = \lim_{x \to 0} \frac{m^2 x^4}{(1 + m^4)x^4} = \frac{m^2}{1 + m^4} $$
> 2. Với $m = 1$ (đường phân giác $y = x$): giới hạn bằng $\frac{1}{1 + 1} = \frac{1}{2}$.
> 3. Với $m = 0$ (trục $Ox$): giới hạn bằng $\frac{0}{1} = 0$.
> 4. Vì $\frac{1}{2} \neq 0$, giới hạn phụ thuộc vào hệ số góc $m$.
> 5. **Kết luận**: Giới hạn không tồn tại.
>
---

### Bài 5: Tiêu Chuẩn Số Mũ Tổng Quát (Kỷ yếu 2019 GT Bảng A C1)
**Đề bài**: Cho $a, b > 0$. Biện luận theo $a, b$ sự tồn tại của $L = \lim_{(x, y) \to (0, 0)} \frac{x^a y^b}{x^2 + y^2}$.

> [!hint]- Hướng dẫn
> 1. Đổi sang tọa độ cực: $x = r\cos\theta, y = r\sin\theta$.
>    $$ f(r, \theta) = \frac{r^{a+b} |\cos\theta|^a |\sin\theta|^b}{r^2} = r^{a+b-2} |\cos\theta|^a |\sin\theta|^b $$
> 2. Biểu thức góc $|\cos\theta|^a |\sin\theta|^b \le 1$ bị chặn đều với mọi $\theta$.
> 3. **Trường hợp 1: $a + b > 2$**:
>    - Khi đó $a + b - 2 > 0 \implies \lim_{r \to 0^+} r^{a+b-2} = 0$.
>    - Theo nguyên lý kẹp: $L = 0$.
> 4. **Trường hợp 2: $a + b = 2$**:
>    - Biểu thức $f(r, \theta) = |\cos\theta|^a |\sin\theta|^b$ phụ thuộc vào góc $\theta$, giới hạn không tồn tại.
> 5. **Trường hợp 3: $a + b < 2$**:
>    - Số mũ âm $r^{a+b-2} \to +\infty$, hàm số không bị chặn khi tiến về gốc tọa độ, giới hạn không tồn tại.
> 6. **Kết luận**: Giới hạn tồn tại (và bằng 0) khi và chỉ khi $a + b > 2$.
>
---

### Bài 6: Đánh Giá AM-GM Cho $\frac{x^3 y}{x^4 + y^2}$ (Kỷ yếu 2018 GT Bảng B C1)
**Đề bài**: Tính giới hạn $L = \lim_{(x, y) \to (0, 0)} \frac{x^3 y}{x^4 + y^2}$.

> [!hint]- Hướng dẫn
> 1. Áp dụng bất đẳng thức AM-GM cho mẫu số:
>    $$ x^4 + y^2 \ge 2\sqrt{x^4 y^2} = 2x^2 |y| $$
> 2. Đánh giá chặn trên:
>    $$ 0 \le \left| \frac{x^3 y}{x^4 + y^2} \right| \le \frac{|x|^3 |y|}{2x^2 |y|} = \frac{1}{2} |x| $$
> 3. Khi $(x, y) \to (0, 0)$, ta có $|x| \to 0 \implies \frac{1}{2}|x| \to 0$.
> 4. Theo nguyên lý kẹp: $L = 0$.
> 5. **Kết luận**: Giới hạn bằng $0$.
>
---

### Bài 7: Khử Căn Thức Bằng Tọa Độ Cực (Tuyển chọn OLP)
**Đề bài**: Tính giới hạn $L = \lim_{(x, y) \to (0, 0)} \frac{xy}{\sqrt{x^2 + y^2}}$.

> [!hint]- Hướng dẫn
> 1. Đổi sang tọa độ cực: $x = r\cos\theta, y = r\sin\theta$.
> 2. Ta có $\sqrt{x^2 + y^2} = r$ và $xy = r^2\cos\theta\sin\theta = \frac{r^2}{2}\sin(2\theta)$.
> 3. Thay vào biểu thức:
>    $$ f(r, \theta) = \frac{\frac{r^2}{2}\sin(2\theta)}{r} = \frac{r}{2}\sin(2\theta) $$
> 4. Đánh giá chặn:
>    $$ 0 \le |f(r, \theta)| \le \frac{r}{2} \cdot 1 = \frac{r}{2} $$
> 5. Khi $r \to 0^+$, ta có $\frac{r}{2} \to 0 \implies L = 0$.
> 6. **Kết luận**: Giới hạn bằng $0$.
>
---

### Bài 8: Khảo Sát Phân Thức Hai Nhánh Hiệu $x - y$ (Tuyển chọn OLP)
**Đề bài**: Xét sự tồn tại của giới hạn $L = \lim_{(x, y) \to (0, 0)} \frac{x^2 y^2}{x^2 y^2 + (x - y)^2}$.

> [!hint]- Hướng dẫn
> 1. Dọc theo đường phân giác $y = x$:
>    - Mẫu số trở thành $x^4 + (x - x)^2 = x^4$.
>    - Biểu thức: $\frac{x^4}{x^4} = 1$.
>    - Do đó $\lim_{x \to 0} f(x, x) = 1$.
> 2. Dọc theo trục tung $x = 0$ ($y \neq 0$):
>    - Tử số bằng 0, mẫu số bằng $0 + y^2 = y^2 \neq 0$.
>    - Biểu thức: $\frac{0}{y^2} = 0$.
>    - Do đó $\lim_{y \to 0} f(0, y) = 0$.
> 3. Vì $1 \neq 0$, hai hướng tới cho hai giá trị khác nhau.
> 4. **Kết luận**: Giới hạn không tồn tại.
>
---

### Bài 9: Khai Triển Maclaurin Cho Hàm Hợp (Tuyển chọn OLP)
**Đề bài**: Tính giới hạn $L = \lim_{(x, y) \to (0, 0)} \frac{\ln(1 + x^2 + y^2)}{x^2 + y^2}$.

> [!hint]- Hướng dẫn
> 1. Đặt $u = x^2 + y^2$. Khi $(x, y) \to (0, 0)$ với $(x, y) \neq (0, 0)$, ta có $u \to 0^+$.
> 2. Áp dụng khai triển Maclaurin của $\ln(1 + u) = u + o(u)$ khi $u \to 0$:
>    $$ \lim_{u \to 0^+} \frac{\ln(1 + u)}{u} = 1 $$
> 3. **Kết luận**: Giới hạn bằng $1$.
>
---

### Bài 10: Giới Hạn Lượng Giác Hỗn Hợp Bậc 4 (Đề thi OLP Nâng cao)
**Đề bài**: Khảo sát sự tồn tại của giới hạn $L = \lim_{(x, y) \to (0, 0)} \frac{1 - \cos(xy)}{(x^2 + y^2)^2}$.

> [!hint]- Hướng dẫn
> 1. Sử dụng tương đương Maclaurin: $1 - \cos t \sim \frac{t^2}{2}$ khi $t \to 0$.
>    Vì $xy \to 0$ khi $(x, y) \to (0, 0)$, ta có $1 - \cos(xy) \sim \frac{x^2 y^2}{2}$.
> 2. Giới hạn tương đương với:
>    $$ L = \lim_{(x, y) \to (0, 0)} \frac{x^2 y^2}{2(x^2 + y^2)^2} $$
> 3. Thử đường thẳng $y = mx$:
>    $$ \lim_{x \to 0} \frac{x^2(m^2 x^2)}{2(x^2 + m^2 x^2)^2} = \lim_{x \to 0} \frac{m^2 x^4}{2(1 + m^2)^2 x^4} = \frac{m^2}{2(1 + m^2)^2} $$
> 4. Với $m = 1$: giá trị bằng $\frac{1}{2(2)^2} = \frac{1}{8}$.
>    Với $m = 0$: giá trị bằng $0$.
> 5. Vì phụ thuộc vào hệ số góc $m$, giới hạn không tồn tại.
> 6. **Kết luận**: Giới hạn không tồn tại.
>
---

## 2B. BÀI TẬP MỞ RỘNG (APOSTOL, BERKELEY, PUTNAM & IMC)

### Bài 11 (⭐⭐⭐ — Berkeley): Hàm có giới hạn theo mọi đường thẳng nhưng không có giới hạn tại $(0, 0)$
**Đề bài**: Khảo sát sự tồn tại giới hạn tại $(0, 0)$ của $f(x, y) = \frac{x^2 y}{x^4 + y^2}$ và $g(x, y) = \frac{x y^2}{x^2 + y^4}$ theo mọi đường thẳng $y = mx$ và theo đường cong parabol.

> [!hint]- Hướng dẫn
> 1. Với $g(x, y) = \frac{xy^2}{x^2 + y^4}$: dọc theo đường thẳng $y = mx$, $g(x, mx) = \frac{m^2 x^3}{x^2 + m^4 x^4} = \frac{m^2 x}{1 + m^4 x^2} \to 0$ (và dọc $x = 0$ bằng $0$).
> 2. Tuy nhiên dọc theo parabol $x = y^2$: $g(y^2, y) = \frac{y^4}{y^4 + y^4} = \frac{1}{2} \ne 0$. Vậy $\lim_{(x,y)\to(0,0)} g(x,y)$ không tồn tại!

### Bài 12 (⭐⭐⭐ — Apostol): Tính khả vi Fréchet vs đạo hàm riêng và đạo hàm theo hướng
**Đề bài**: Xét $f(x, y) = \frac{x^3}{x^2 + y^2}$ nếu $(x, y) \ne (0, 0)$ và $f(0, 0) = 0$. Chứng minh: (a) $f$ liên tục tại $(0, 0)$; (b) $f$ có đạo hàm theo mọi hướng $u = (a, b)$ tại $(0, 0)$; (c) $f$ **không** khả vi tại $(0, 0)$.

> [!hint]- Hướng dẫn
> 1. (a) $|f(x, y)| \le |x| \to 0 \implies f$ liên tục tại $(0, 0)$.
> 2. (b) Với $u = (a, b)$ ($a^2 + b^2 = 1$), $D_u f(0, 0) = \lim_{t\to 0} \frac{f(ta, tb) - 0}{t} = \frac{a^3}{a^2 + b^2} = a^3$.
> 3. (c) Đặc biệt $f_x(0,0) = 1, f_y(0,0) = 0$. Nếu $f$ khả vi tại $(0, 0)$ thì phải có $D_u f(0,0) = \nabla f(0,0) \cdot u = a$, nhưng $a^3 \ne a$ (ví dụ với $a = b = \frac{1}{\sqrt{2}}$), nên $f$ không khả vi tại $(0, 0)$!

### Bài 13 (⭐⭐⭐⭐ — Putnam / Berkeley): Đánh giá giới hạn nhiều biến bằng AM–GM trọng số
**Đề bài**: Tìm tất cả các số thực $\alpha > 0$ sao cho giới hạn $\lim_{(x, y) \to (0, 0)} \frac{|x|^\alpha |y|^\alpha}{x^2 + y^4}$ tồn tại (bằng $0$).

> [!hint]- Hướng dẫn
> 1. **Điều kiện cần**: dọc theo đường cong $x = y^2 > 0$, biểu thức trở thành $\frac{y^{2\alpha} y^\alpha}{y^4 + y^4} = \frac{1}{2} y^{3\alpha - 4}$. Để tiến về $0$ khi $y \to 0^+$, bắt buộc $3\alpha - 4 > 0 \iff \alpha > \frac{4}{3}$.
> 2. **Điều kiện đủ**: với $\alpha > \frac{4}{3}$, dùng AM–GM trọng số $\left(\frac{2}{3}, \frac{1}{3}\right)$:
> $$x^2 + y^4 = \frac{1}{2}(2x^2) + \frac{1}{2}(2y^4) \ge \left(x^2\right)^{2/3}\left(y^4\right)^{1/3} = |x|^{4/3}|y|^{4/3}$$
> (chính xác hơn theo AM–GM $a + b \ge \left(\frac{a}{2/3}\right)^{2/3}\left(\frac{b}{1/3}\right)^{1/3} = c |x|^{4/3}|y|^{4/3}$).
> 3. Khi đó $0 \le \frac{|x|^\alpha |y|^\alpha}{x^2 + y^4} \le \frac{1}{c} |x|^{\alpha - 4/3} |y|^{\alpha - 4/3} \to 0$. Vậy $\alpha > \frac{4}{3}$.

### Bài 14 (⭐⭐⭐⭐ — IMC): Phản ví dụ Định lý Schwarz ($f_{xy}(0,0) \ne f_{yx}(0,0)$)
**Đề bài**: Cho $f(x, y) = xy \frac{x^2 - y^2}{x^2 + y^2}$ với $(x, y) \ne (0, 0)$ và $f(0, 0) = 0$. Tính $f_{xy}(0, 0)$ và $f_{yx}(0, 0)$ rồi giải thích tại sao chúng khác nhau.

> [!hint]- Hướng dẫn
> 1. Với $y \ne 0$: $f_x(0, y) = \lim_{h \to 0} \frac{f(h, y) - 0}{h} = y \frac{-y^2}{y^2} = -y$, còn $f_x(0, 0) = 0$. Suy ra $f_{xy}(0, 0) = \lim_{y\to 0} \frac{f_x(0, y) - 0}{y} = -1$.
> 2. Vì $f(y, x) = -f(x, y)$, đổi vai trò $x, y$ cho $f_y(x, 0) = x \implies f_{yx}(0, 0) = +1 \ne -1$.
> 3. Điều này không mâu thuẫn định lý Schwarz vì $f_{xy}$ và $f_{yx}$ không liên tục tại $(0, 0)$.

### Bài 15 (⭐⭐⭐⭐ — Berkeley): Giới hạn tại vô cực của hàm đa thức hai biến $\frac{x^2 y^2}{x^4 + y^4 + x^2 + y^2}$
**Đề bài**: Tìm tập tất cả các giá trị giới hạn (cluster points) khi $\|(x, y)\| \to \infty$ của $f(x, y) = \frac{x^2 y^2}{x^4 + y^4 + x^2 + y^2}$, từ đó kết luận giới hạn tại $\infty$ có tồn tại không.

> [!hint]- Hướng dẫn
> 1. Chặn trên: $0 \le f(x, y) \le \frac{x^2 y^2}{x^4 + y^4} \le \frac{1}{2}$ (theo AM–GM $x^4 + y^4 \ge 2x^2y^2$).
> 2. Dọc theo tia $y = kx$ ($x \to +\infty$): $f(x, kx) = \frac{k^2 x^4}{(1 + k^4)x^4 + (1 + k^2)x^2} \to \frac{k^2}{1 + k^4}$.
> 3. Khi $k$ chạy từ $0$ đến $1$, $\frac{k^2}{1+k^4}$ quét hết đoạn $\left[0, \frac{1}{2}\right]$. Vậy tập giới hạn là $\left[0, \frac{1}{2}\right]$ và giới hạn tại $\infty$ không tồn tại.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Dạng bài toán | Phương pháp giải quyết chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------------|----------------------------|
| **Mẫu số là $x^2 + y^2$ đối xứng** | Tọa độ cực $x = r\cos\theta, y = r\sin\theta$ | Rút gọn $r$, đánh giá $\vert\cos\theta\vert^a \vert\sin\theta\vert^b \le M$ |
| **Mẫu số lệch bậc $x^4 + y^2$** | Đường cong parabol $y = k x^2$ | Kiểm tra tỷ số bậc để chọn đường cong cân bằng |
| **Phân thức cùng bậc thuần nhất** | Chùm đường thẳng $y = mx$ | Rút gọn $x^k$, biểu thức phụ thuộc $m \implies$ Không tồn tại |
| **Biểu thức chứa hàm sơ cấp $\sin, \ln, e$** | Khai triển Maclaurin tương đương | Thay thế VCB tương đương: $\sin t \sim t, \ln(1+t) \sim t$ |
| **Phân thức bậc cao hơn ở tử** | Bất đẳng thức AM-GM | Đánh giá $x^c + y^d \ge 2\sqrt{x^c y^d}$ để kẹp về 0 |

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
| 1 | Thử $y = mx$ bằng 0 rồi kết luận giới hạn bằng 0 | Ngộ nhận đường thẳng đại diện cho mọi đường | BẮT BUỘC thử tiếp đường parabol $y = k x^2$ nếu mẫu có số mũ lệch |
| 2 | Quên chứng minh biểu thức góc bị chặn trong tọa độ cực | Chỉ tính giới hạn khi cố định góc $\theta$ | Phải tìm hằng số $M$ sao cho $\vert g(\theta)\vert \le M$ với mọi $\theta \in [0, 2\pi)$ |
| 3 | Áp dụng AM-GM khi các số hạng có thể âm | Quên đặt dấu giá trị tuyệt đối | Luôn xét trị tuyệt đối $\vert f(x, y)\vert$ trước khi áp dụng AM-GM |
| 4 | Nhầm lẫn giữa giới hạn lặp và giới hạn kép | Coi $\lim_x \lim_y = \lim_{(x, y)}$ | Giới hạn lặp chỉ là điều kiện cần; bằng nhau chưa đủ để suy ra giới hạn kép |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số $f(x, y) = \frac{x^3 y}{x^6 + y^2}$ khi $(x, y) \neq (0, 0)$. Khảo sát sự tồn tại của giới hạn $\lim_{(x, y) \to (0, 0)} f(x, y)$.
> 
> **Lời giải**:
> 1. **Phân tích số mũ và kiểm tra tiêu chuẩn cân bằng bậc**:
>    - Số mũ ở mẫu là $x^6$ và $y^2$. Để hai số hạng ở mẫu có cùng bậc số học, ta cần $(x^3)^2 = y^2$, tức là chọn đường cong $y = k x^3$.
> 
> 2. **Khảo sát dọc theo đường cong $y = k x^3$ ($k \in \mathbb{R}$)**:
>    - Khi $x \to 0$, điểm $(x, k x^3) \to (0, 0)$.
>    - Thay $y = k x^3$ vào biểu thức hàm số:
>      $$ f(x, k x^3) = \frac{x^3 (k x^3)}{x^6 + (k x^3)^2} = \frac{k x^6}{x^6 + k^2 x^6} = \frac{k x^6}{(1 + k^2)x^6} = \frac{k}{1 + k^2} $$
>    - Do đó giới hạn dọc theo đường cong này là:
>      $$ \lim_{x \to 0} f(x, k x^3) = \frac{k}{1 + k^2} $$
> 
> 3. **So sánh giới hạn dọc theo hai đường khác nhau**:
>    - Chọn $k = 1$ (đường $y = x^3$): giới hạn bằng $\frac{1}{1 + 1} = \frac{1}{2}$.
>    - Chọn $k = 0$ (trục hoành $y = 0$): giới hạn bằng $\frac{0}{1} = 0$.
>    - Vì $\frac{1}{2} \neq 0$, giới hạn dọc theo hai đường cong khác nhau cho hai kết quả khác nhau.
> 
> 4. **Kết luận**:
>    - Theo Tiêu chuẩn đường tới (Two-Path Test), giới hạn kép $\lim_{(x, y) \to (0, 0)} \frac{x^3 y}{x^6 + y^2}$ **không tồn tại**.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Multivariable-Limit]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **Chuyên đề Tích phân Kép**: [[Pattern-GT-Double-Integral-Change-Order]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
