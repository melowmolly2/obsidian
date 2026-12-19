---
title: "[Pattern-Ex] Phương Trình Hàm - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/ham-so-lien-tuc
aliases:
  - "[Pattern-Ex] Phương trình hàm"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Functional-Equation]]"
  - "[[Pattern-GT-Fixed-Point]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
priority: core
study_status: todo
---

# 🎯 PHƯƠNG TRÌNH HÀM - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Phương trình hàm Cauchy / Mũ / Logarit / Triệt tiêu đa thức hỗn hợp trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 5 | Cauchy Mũ kết hợp điều kiện giới hạn $\lim_{x\to 0} f(x)/x = 0$ | *(Chưa có PDF: `Giải tích btvn tuần 5.pdf`)* | 2 | ⭐⭐⭐ | | | $f(0)\in\{0, 1\}$, nghiệm $f\equiv 0$ |
| 2 | GT 2026 Tuần 6 | Phương trình Cauchy Logarit $f(y/x) = f(y) - f(x)$ trên $\mathbb{R}^*$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=3\|Giải tích tuần 6.pdf]] | 3 | ⭐⭐⭐ | | | Nghiệm $f(x) = c\ln\|x\|$ |
| 3 | Kỷ yếu 2022 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=18\|OTSV2022_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Cauchy cộng tính liên tục tại $x_0 = 1$ |
| 4 | Kỷ yếu 2020 | GT Bảng B C2 | *(Chưa có PDF: `OTSV2020_Ky_yeu.pdf`)* | 20 | ⭐⭐⭐ | | | $f(x)f(y) = f(x+y)$, $f\not\equiv 0 \implies f(x) = a^x$ |
| 5 | Kỷ yếu 2018 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=10\|OTSV2018_Ky_yeu.pdf]] | 10 | ⭐⭐⭐⭐ | | | $f(x^2 + y^2) = f(x^2) + f(y^2)$ |
| 6 | Kỷ yếu 2015 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2015_Ky_yeu.pdf#page=14\|OTSV2015_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | $f(x+y) = f(x) + f(y) + 2xy$ |
| 7 | `Giai Tich - Van Phu Quoc - Tap 2.pdf` | Phương trình hàm D'Alembert $f(x+y)+f(x-y)=2f(x)f(y)$ | [[olympic notes/tong hop bai giang/pdf_sources/Giai Tich - Van Phu Quoc - Tap 2.pdf#page=80\|Giai Tich - Van Phu Quoc - Tap 2.pdf]] | 80 | ⭐⭐⭐⭐ | | | Nghiệm lượng giác & Hyperbolic |
| 8 | `bai giang ve ham so.pdf` | Phương trình hàm Jensen $f(\frac{x+y}{2}) = \frac{f(x)+f(y)}{2}$ | [[olympic notes/tong hop bai giang/pdf_sources/bai giang ve ham so.pdf#page=35\|bai giang ve ham so.pdf]] | 35 | ⭐⭐ | | | Nghiệm afin $f(x) = ax + b$ |
| 9 | Đoàn Chí GT2 | Phương trình tích phân Volterra đạo hàm đưa về PTVP | [[olympic notes/sach & de thi/pdf_sources/Bai Tap Giai Tich Tap 2-Doan Chi.pdf#page=40\|Bai Tap Giai Tich Tap 2-Doan Chi.pdf]] | 40 | ⭐⭐⭐ | | | $f(x) = x + \int_0^x f(t) dt$ |
| 10 | Tuyển tập OLP | Khử đa thức hỗn hợp bậc 3: $f(x+y) = f(x) + f(y) + x^2y + xy^2$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Đặt $g(x) = f(x) - x^3/3$ |
| 11 | Aczél / Kaczor–Nowak | Phương trình hàm Cauchy cộng tính trên $\mathbb{R}$ khi bị chặn một phía trên một khoảng | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam / Aczél | Phương trình hàm nhân tính $f(xy) = f(x)f(y)$ liên tục | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | IMC 2013 / Putnam | Phương trình hàm Pexider $f(x + y) = g(x) + h(y)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Putnam 1996 / Aczél | Phương trình hàm lượng giác $f(x + y) + f(x - y) = 2f(x)f(y)$ (D'Alembert mở rộng) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC | Phương trình hàm với giới hạn $\lim_{x \to 0} \frac{f(x)}{x} = 1$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Vở OLP 2026 (P1-C12) | Hàm tăng phân tích thành tổng hàm tiến về $0$ và hàm tuần hoàn ($\varphi(x+1)-\varphi(x)=e^{-x}$) | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 17 | Vở OLP 2026 (P2-C1) | Phương trình hàm co $f(x) + f(qx) = 0$ với $\vert q\vert  < 1$ và liên tục tại $0$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐ | ⬜ Chưa làm |  |  |
| 18 | Vở OLP 2026 (P2-C3a) | Vô nghiệm của phương trình hàm–vi phân $f'(x) = f(f(x))$ với $f > 0$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Cauchy Mũ Kết Hợp Giới Hạn (GT 2026 Tuần 5)
**Đề bài**: Tìm tất cả các hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x+y) = f(x)f(y)$ với mọi $x, y \in \mathbb{R}$ và $\lim_{x \to 0} \frac{f(x)}{x} = 0$.

> [!hint]- Hướng dẫn
> 1. Cho $x = y = 0 \implies f(0) = [f(0)]^2 \implies f(0) \in \{0, 1\}$.
> 2. **Nếu $f(0) = 0$**:
>    $$ f(x) = f(x + 0) = f(x)f(0) = 0 \quad (\forall x \in \mathbb{R}) $$
>    Hàm $f(x) \equiv 0$ thỏa mãn $\lim_{x \to 0} \frac{0}{x} = 0$. Đây là một nghiệm hợp lệ!
> 3. **Nếu $f(0) = 1$**:
>    - Nếu có $x_0$ sao cho $f(x_0) = 0 \implies f(x) = f(x_0 + (x - x_0)) = 0$, mâu thuẫn với $f(0) = 1$. Vậy $f(x) \neq 0$ mọi nơi.
>    - Do $f(x) = [f(x/2)]^2 \ge 0$, ta có $f(x) > 0$ với mọi $x \in \mathbb{R}$.
>    - Đặt $g(x) = \ln f(x)$, ta có $g(x+y) = g(x) + g(y)$ và $g$ liên tục $\implies g(x) = cx \implies f(x) = e^{cx}$.
>    - Xét điều kiện giới hạn:
>      $$ \lim_{x \to 0} \frac{f(x)}{x} = \lim_{x \to 0} \frac{e^{cx}}{x} $$
>      Vì $\lim_{x \to 0} e^{cx} = 1 \neq 0$ trong khi mẫu số tiến về 0, giới hạn này luôn tiến ra vô cực, không thể bằng 0 với bất kỳ $c \in \mathbb{R}$ nào!
> 4. **Kết luận**: Hàm số duy nhất thỏa mãn bài toán là $f(x) \equiv 0$.
>
---

### Bài 2: Cauchy Logarit Trên $\mathbb{R}^*$ (GT 2026 Tuần 6)
**Đề bài**: Tìm tất cả các hàm số liên tục $f: \mathbb{R}^* \to \mathbb{R}$ thỏa mãn $f(y/x) = f(y) - f(x)$ với mọi $x, y \neq 0$.

> [!hint]- Hướng dẫn
> 1. Cho $x = y \implies f(1) = f(x) - f(x) = 0$.
> 2. Cho $y = 1 \implies f(1/x) = f(1) - f(x) = -f(x)$.
> 3. Biến đổi tích:
>    $$ f(x y) = f\left( \frac{x}{1/y} \right) = f(x) - f(1/y) = f(x) - (-f(y)) = f(x) + f(y) $$
> 4. **Khảo sát trên miền $x > 0$**:
>    - Với mọi $u, v \in \mathbb{R}$, đặt $x = e^u, y = e^v > 0$.
>    - Đặt hàm phụ $h(u) = f(e^u)$. Ta có:
>      $$ h(u + v) = f(e^{u+v}) = f(e^u e^v) = f(e^u) + f(e^v) = h(u) + h(v) $$
>    - Vì $f$ liên tục nên $h$ liên tục trên $\mathbb{R} \implies h(u) = c u \implies f(x) = c \ln x$ ($x > 0$).
> 5. **Mở rộng cho $x < 0$**:
>    - Cho $x = y = -1 \implies f(1) = f(-1) + f(-1) \implies 2 f(-1) = 0 \implies f(-1) = 0$.
>    - Với mọi $x < 0$, ta viết $x = (-1) \cdot (-x)$ với $-x > 0$:
>      $$ f(x) = f(-1) + f(-x) = 0 + c \ln(-x) = c \ln|x| $$
> 6. Kết hợp lại: $f(x) = c \ln|x|$ với mọi $x \neq 0$.
> 7. Thử lại: $f(y/x) = c \ln|y/x| = c \ln|y| - c \ln|x| = f(y) - f(x)$ (thỏa mãn).
> 8. **Kết luận**: $f(x) = c \ln|x|$ với $c \in \mathbb{R}$.
>
---

### Bài 3: Cauchy Cộng Tính Liên Tục Tại 1 Điểm (Kỷ yếu 2022 GT Bảng A C1)
**Đề bài**: Cho $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x+y) = f(x) + f(y)$ với mọi $x, y \in \mathbb{R}$. Biết $f$ liên tục tại $x_0 = 1$. Chứng minh $f(x) = c x$ với mọi $x \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Đặt $c = f(1)$.
> 2. Cho $x = y = 0 \implies f(0) = 0$; cho $y = -x \implies f(-x) = -f(x)$.
> 3. Quy nạp: $f(nx) = nf(x)$ với mọi $n \in \mathbb{N}$ và mở rộng cho $m \in \mathbb{Z}$.
> 4. Với số hữu tỉ $r = p/q \in \mathbb{Q}$:
>    $$ f(p) = f(q \cdot (p/q)) = q f(p/q) \implies f(p/q) = \frac{p}{q} f(1) = c r $$
>    Vậy $f(r) = c r$ với mọi $r \in \mathbb{Q}$.
> 5. Chứng minh $f$ liên tục tại $0$:
>    $$ \lim_{h \to 0} f(h) = \lim_{h \to 0} [f(1 + h) - f(1)] = f(1) - f(1) = 0 = f(0) $$
> 6. Chứng minh $f$ liên tục tại mọi $x \in \mathbb{R}$:
>    $$ \lim_{h \to 0} [f(x + h) - f(x)] = \lim_{h \to 0} f(h) = 0 \implies \lim_{h \to 0} f(x + h) = f(x) $$
> 7. Do $\mathbb{Q}$ trù mật trong $\mathbb{R}$, với mọi $x \in \mathbb{R}$ tồn tại dãy $r_n \in \mathbb{Q} \to x$:
>    $$ f(x) = \lim_{n \to \infty} f(r_n) = \lim_{n \to \infty} (c r_n) = c x $$
> 8. **Kết luận**: $f(x) = c x$ với mọi $x \in \mathbb{R}$.
>
---

### Bài 4: Phương Trình Hàm Mũ (Kỷ yếu 2020 GT Bảng B C2)
**Đề bài**: Tìm tất cả các hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x+y) = f(x)f(y)$ và $f \not\equiv 0$.

> [!hint]- Hướng dẫn
> 1. Vì $f \not\equiv 0$, tồn tại $x_0$ để $f(x_0) \neq 0$.
>    $$ f(x_0) = f(x_0 + 0) = f(x_0)f(0) \implies f(0) = 1 $$
> 2. $f(x) = [f(x/2)]^2 \ge 0$. Nếu có $a$ để $f(a) = 0 \implies f(x) = f(a + x - a) = 0$ (vô lý). Do đó $f(x) > 0$ với mọi $x \in \mathbb{R}$.
> 3. Đặt $g(x) = \ln f(x)$. Ta có $g(x+y) = g(x) + g(y)$ và $g$ liên tục trên $\mathbb{R}$.
> 4. Theo định lý Cauchy cộng tính: $g(x) = c x$ với $c = g(1) \in \mathbb{R}$.
> 5. Lấy hàm mũ hai vế:
>    $$ f(x) = e^{cx} = (e^c)^x = a^x \quad (\text{với } a = e^c > 0) $$
> 6. **Kết luận**: $f(x) = a^x$ với $a > 0$ tùy ý.
>
---

### Bài 5: Phương Trình Bậc Hai $f(x^2 + y^2) = f(x^2) + f(y^2)$ (Kỷ yếu 2018 GT Bảng A C2)
**Đề bài**: Tìm tất cả các hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x^2 + y^2) = f(x^2) + f(y^2)$ với mọi $x, y \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Với mọi $u, v \ge 0$, tồn tại $x, y \in \mathbb{R}$ sao cho $x^2 = u, y^2 = v$.
> 2. Khi đó phương trình trở thành:
>    $$ f(u + v) = f(u) + f(v) \quad (\forall u, v \ge 0) $$
> 3. Đây là phương trình hàm Cauchy cộng tính trên nửa khoảng không âm $[0, +\infty)$.
> 4. Vì $f$ liên tục trên $[0, +\infty)$, tương tự quy trình Bài 3, ta có:
>    $$ f(u) = c u \quad (\forall u \ge 0, \text{ với } c = f(1)) $$
> 5. Mặt khác, với mọi $x \in \mathbb{R}$, ta luôn có $x^2 \ge 0$. Do đó:
>    $$ f(x^2) = c x^2 $$
> 6. Cho $y = 0 \implies f(x^2) = f(x^2) + f(0) \implies f(0) = 0$.
> 7. Để tìm $f(t)$ khi $t < 0$, đề bài gốc thường có thêm điều kiện chẵn/lẻ hoặc xác định trên $\mathbb{R}$. Nếu $f$ là hàm lẻ hoặc đề bài xét trên $\mathbb{R}_+$, ta có $f(x) = c x$. Nếu chỉ có điều kiện trên, ta có $f(t) = c t$ với mọi $t \ge 0$.
>
---

### Bài 6: Khử Đa Thức Hỗn Hợp Bậc 2 (Kỷ yếu 2015 GT Bảng A C3)
**Đề bài**: Tìm tất cả các hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x+y) = f(x) + f(y) + 2xy$ với mọi $x, y \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Nhận xét: $(x + y)^2 - x^2 - y^2 = 2xy$.
> 2. Biến đổi phương trình:
>    $$ f(x + y) - (x + y)^2 = [f(x) - x^2] + [f(y) - y^2] $$
> 3. Đặt hàm phụ $g(x) = f(x) - x^2$.
> 4. Hàm $g(x)$ liên tục và thỏa mãn phương trình Cauchy cộng tính:
>    $$ g(x + y) = g(x) + g(y) \implies g(x) = c x \quad (c \in \mathbb{R}) $$
> 5. Suy ra $f(x) = x^2 + c x$.
> 6. Thử lại: Thỏa mãn đồng nhất.
> 7. **Kết luận**: $f(x) = x^2 + c x$ với $c \in \mathbb{R}$.
>
---

### Bài 7: Phương Trình D'Alembert (`Giai Tich - Van Phu Quoc - Tap 2.pdf`)
**Đề bài**: Cho hàm liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x+y) + f(x-y) = 2f(x)f(y)$ với mọi $x, y$ và $f \not\equiv 0$. Tìm $f(x)$.

> [!hint]- Hướng dẫn
> 1. Cho $x = 0, y = 0 \implies 2f(0) = 2[f(0)]^2 \implies f(0) \in \{0, 1\}$.
>    Nếu $f(0) = 0 \implies 2f(x)f(0) = 0 \implies f(x+y)+f(x-y)=0$, cho $y=0 \implies 2f(x)=0 \implies f \equiv 0$ (loại).
>    Do đó $f(0) = 1$.
> 2. Cho $x = 0 \implies f(y) + f(-y) = 2f(0)f(y) = 2f(y) \implies f(-y) = f(y)$ (hàm chẵn).
> 3. **Trường hợp 1**: Tồn tại $c > 0$ sao cho $|f(x)| \le 1$ với mọi $x$.
>    Tồn tại $x_0$ để $f(x_0) = \cos(c x_0)$, bằng công thức nhân đôi ta suy ra $f(x) = \cos(c x)$.
> 4. **Trường hợp 2**: Tồn tại $x$ sao cho $f(x) > 1$.
>    Khi đó hàm số tăng theo hàm mũ dạng Hyperbolic: $f(x) = \cosh(c x) = \frac{e^{cx} + e^{-cx}}{2}$.
> 5. **Trường hợp 3**: $f(x) \equiv 1$ (ứng với $c = 0$).
> 6. **Kết luận**: $f(x) \in \{1, \cos(cx), \cosh(cx)\}$ với $c > 0$.
>
---

### Bài 8: Phương Trình Hàm Jensen (`bai giang ve ham so.pdf`)
**Đề bài**: Tìm tất cả các hàm liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f\left(\frac{x+y}{2}\right) = \frac{f(x)+f(y)}{2}$ với mọi $x, y \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Cho $y = 0 \implies f(x/2) = \frac{f(x) + f(0)}{2} \implies f(x) = 2f(x/2) - f(0)$.
> 2. Đặt $g(x) = f(x) - f(0)$. Khi đó $g(0) = 0$ và $g$ liên tục.
> 3. Biểu diễn lại phương trình theo $g$:
>    $$ g\left(\frac{x+y}{2}\right) + f(0) = \frac{g(x) + g(y) + 2f(0)}{2} \implies g\left(\frac{x+y}{2}\right) = \frac{g(x) + g(y)}{2} $$
> 4. Với $y = 0$, ta có $g(x/2) = \frac{g(x)}{2}$.
> 5. Thay vào phương trình ban đầu:
>    $$ g\left(\frac{x+y}{2}\right) = \frac{g(x+y)}{2} \implies \frac{g(x+y)}{2} = \frac{g(x) + g(y)}{2} \implies g(x+y) = g(x) + g(y) $$
> 6. Hàm $g$ liên tục và cộng tính, do đó $g(x) = a x$ với $a \in \mathbb{R}$.
> 7. Suy ra $f(x) = g(x) + f(0) = a x + b$ (với $b = f(0)$).
> 8. **Kết luận**: $f(x) = a x + b$ với $a, b \in \mathbb{R}$.
>
---

### Bài 9: Phương Trình Tích Phân Volterra Đạo Hàm Hóa (Đoàn Chí GT2)
**Đề bài**: Tìm hàm số liên tục $f: [0, +\infty) \to \mathbb{R}$ thỏa mãn $f(x) = x + \int_0^x f(t) dt$.

> [!hint]- Hướng dẫn
> 1. Do $f$ liên tục, hàm tích phân $F(x) = \int_0^x f(t) dt$ khả vi liên tục trên $[0, +\infty)$.
> 2. Suy ra $f(x) = x + F(x)$ khả vi trên $[0, +\infty)$.
> 3. Điều kiện ban đầu tại $x = 0$: $f(0) = 0 + \int_0^0 f(t) dt = 0$.
> 4. Lấy đạo hàm hai vế theo $x$:
>    $$ f'(x) = 1 + f(x) \iff f'(x) - f(x) = 1 $$
> 5. Đây là PTVP tuyến tính cấp 1. Nhân tử tích phân $e^{-x}$:
>    $$ \frac{d}{dx}[f(x) e^{-x}] = e^{-x} $$
> 6. Tích phân từ $0$ đến $x$:
>    $$ f(x) e^{-x} - f(0) = \int_0^x e^{-t} dt = 1 - e^{-x} $$
> 7. Thay $f(0) = 0$:
>    $$ f(x) e^{-x} = 1 - e^{-x} \implies f(x) = e^x - 1 $$
> 8. Thử lại: $x + \int_0^x (e^t - 1) dt = x + (e^x - 1 - x) = e^x - 1 = f(x)$ (thỏa mãn).
> 9. **Kết luận**: $f(x) = e^x - 1$.
>
---

### Bài 10: Khử Đa Thức Hỗn Hợp Bậc 3 (Tuyển tập OLP)
**Đề bài**: Tìm tất cả các hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn:
$$ f(x + y) = f(x) + f(y) + x^2y + xy^2 \quad (\forall x, y \in \mathbb{R}) $$

> [!hint]- Hướng dẫn
> 1. Ta biết hằng đẳng thức: $(x + y)^3 - x^3 - y^3 = 3(x^2y + xy^2)$.
>    $$ \implies x^2y + xy^2 = \frac{(x + y)^3}{3} - \frac{x^3}{3} - \frac{y^3}{3} $$
> 2. Viết lại phương trình:
>    $$ f(x + y) - \frac{(x + y)^3}{3} = \left[ f(x) - \frac{x^3}{3} \right] + \left[ f(y) - \frac{y^3}{3} \right] $$
> 3. Đặt hàm phụ $g(x) = f(x) - \frac{x^3}{3}$.
> 4. Ta có $g(x+y) = g(x) + g(y)$ và $g$ liên tục $\implies g(x) = c x$.
> 5. Suy ra $f(x) = \frac{x^3}{3} + c x$.
> 6. **Kết luận**: $f(x) = \frac{x^3}{3} + c x$ với $c \in \mathbb{R}$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, KACZOR–NOWAK & ACZÉL)

### Bài 11 (⭐⭐⭐ — Aczél / Kaczor–Nowak): Phương trình hàm Cauchy cộng tính trên $\mathbb{R}$ khi bị chặn một phía trên một khoảng
**Đề bài**: Cho $f: \mathbb{R} \to \mathbb{R}$ thỏa $f(x + y) = f(x) + f(y)$ với mọi $x, y \in \mathbb{R}$ và $f(x) \ge 0$ với mọi $x \in [a, b]$ ($a < b$). Chứng minh $f(x) = c x$ với mọi $x \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Đặt $g(x) = f(x) - f(1)x$: $g$ vẫn cộng tính và $g(q) = 0$ với mọi $q \in \mathbb{Q}$.
> 2. Mọi $x \in \mathbb{R}$ đều có thể cộng thêm một số hữu tỷ $q$ để $x + q \in [a, b]$. Khi đó $g(x) = g(x + q) = f(x+q) - f(1)(x+q) \ge -|f(1)|\max(|a|, |b|) =: -M$.
> 3. Vậy $g$ bị chặn dưới trên toàn bộ $\mathbb{R}$. Nếu tồn tại $x_0$ có $g(x_0) \ne 0$, chọn số nguyên $k$ sao cho $k g(x_0) < -M$, thì $g(k x_0) = k g(x_0) < -M$, vô lý! Suy ra $g \equiv 0 \implies f(x) = f(1)x$.

### Bài 12 (⭐⭐⭐ — Putnam / Aczél): Phương trình hàm nhân tính $f(xy) = f(x)f(y)$ liên tục
**Đề bài**: Tìm tất cả các hàm liên tục $f: (0, \infty) \to \mathbb{R}$ thỏa mãn $f(xy) = f(x)f(y)$ với mọi $x, y > 0$.

> [!hint]- Hướng dẫn
> 1. Với mọi $x > 0$: $f(x) = f(\sqrt{x})^2 \ge 0$. Nếu tồn tại $x_0 > 0$ sao cho $f(x_0) = 0$, thì với mọi $x > 0$: $f(x) = f(x_0) f(x/x_0) = 0 \implies f \equiv 0$.
> 2. Nếu $f(x) > 0$ với mọi $x > 0$: đặt $g(t) = \ln f(e^t)$ ($t \in \mathbb{R}$). Khi đó $g$ liên tục trên $\mathbb{R}$ và $g(t + s) = g(t) + g(s)$.
> 3. Theo phương trình Cauchy liên tục, $g(t) = c t \implies f(x) = x^c$ ($c \in \mathbb{R}$). Kết luận: $f \equiv 0$ hoặc $f(x) = x^c$.

### Bài 13 (⭐⭐⭐⭐ — IMC 2013 / Putnam): Phương trình hàm Pexider $f(x + y) = g(x) + h(y)$
**Đề bài**: Tìm tất cả các bộ ba hàm liên tục $f, g, h: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x + y) = g(x) + h(y)$ với mọi $x, y \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Đặt $y = 0$: $f(x) = g(x) + h(0) \implies g(x) = f(x) - h(0)$.
> 2. Đặt $x = 0$: $f(y) = g(0) + h(y) \implies h(y) = f(y) - g(0)$.
> 3. Thay vào phương trình ban đầu: $f(x + y) = f(x) + f(y) - (g(0) + h(0))$. Đặt $\tilde{f}(x) = f(x) - f(0)$ (với $f(0) = g(0) + h(0)$), ta được $\tilde{f}(x + y) = \tilde{f}(x) + \tilde{f}(y)$.
> 4. Do liên tục, $\tilde{f}(x) = cx$. Vậy $g(x) = cx + a$, $h(y) = cy + b$, $f(x) = cx + a + b$ ($a, b, c \in \mathbb{R}$).

### Bài 14 (⭐⭐⭐⭐ — Putnam 1996 / Aczél): Phương trình hàm lượng giác $f(x + y) + f(x - y) = 2f(x)f(y)$ (D'Alembert mở rộng)
**Đề bài**: Tìm tất cả các hàm $f \in C^2(\mathbb{R})$ thỏa $f(x + y) + f(x - y) = 2f(x)f(y)$ với mọi $x, y \in \mathbb{R}$ và $f$ không đồng nhất bằng $0$.

> [!hint]- Hướng dẫn
> 1. Thay $y = 0$: $2f(x) = 2f(x)f(0) \implies f(0) = 1$ (vì $f \not\equiv 0$). Thay $x = 0$: $f(y) + f(-y) = 2f(y) \implies f$ là hàm chẵn $\implies f'(0) = 0$.
> 2. Lấy đạo hàm cấp $2$ hai vế theo $y$: $f''(x + y) + f''(x - y) = 2f(x)f''(y)$.
> 3. Thay $y = 0$: $2f''(x) = 2f''(0)f(x) \implies f''(x) = \lambda f(x)$ với $\lambda = f''(0)$.
> 4. Giải ODE với $f(0) = 1, f'(0) = 0$:
> - $\lambda = 0 \implies f(x) \equiv 1$;
> - $\lambda = -a^2 < 0 \implies f(x) = \cos(ax)$;
> - $\lambda = a^2 > 0 \implies f(x) = \cosh(ax)$.

### Bài 15 (⭐⭐⭐⭐ — IMC): Phương trình hàm với giới hạn $\lim_{x \to 0} \frac{f(x)}{x} = 1$
**Đề bài**: Tìm tất cả các hàm $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x + y) = f(x) + f(y) + 2xy$ với mọi $x, y \in \mathbb{R}$ và $\lim_{x \to 0} \frac{f(x)}{x} = 1$.

> [!hint]- Hướng dẫn
> 1. Nhận xét $(x + y)^2 = x^2 + y^2 + 2xy$, nên đặt hàm phụ $g(x) = f(x) - x^2$.
> 2. Khi đó $g(x + y) = g(x) + g(y)$ với mọi $x, y \in \mathbb{R}$, và $\lim_{x \to 0} \frac{g(x)}{x} = \lim_{x \to 0} \left(\frac{f(x)}{x} - x\right) = 1$.
> 3. Đặc biệt $g$ liên tục tại $0$ (với $g(0) = 0$), nên $g$ liên tục trên toàn $\mathbb{R} \implies g(x) = cx$. Từ $\lim_{x \to 0} \frac{g(x)}{x} = 1 \implies c = 1$. Vậy $f(x) = x^2 + x$.


### Bài 16 (⭐⭐⭐ — Vở OLP 2026 (P1-C12)): Hàm tăng phân tích thành tổng hàm tiến về $0$ và hàm tuần hoàn ($\varphi(x+1)-\varphi(x)=e^{-x}$)
**Đề bài**: a) Giả sử $f(x) \to 0$ khi $x \to +\infty$, $g$ tuần hoàn trên $\mathbb{R}$ và $f + g$ tăng trên $[0, +\infty)$. Chứng minh $g$ là hằng số. b) Tìm mọi hàm $\varphi$ tăng trên $[0, +\infty)$ thỏa mãn $\varphi(x + 1) - \varphi(x) = e^{-x}$ với mọi $x \ge 0$.

> [!hint]- Hướng dẫn
> 1. **Ý a**: Gọi $T > 0$ là chu kỳ của $g$. Với mọi $x < y$ trên $[0, +\infty)$ và $n \in \mathbb{N}$, ta có $f(x+nT) + g(x) \le f(y+nT) + g(y)$ (vì $f+g$ tăng). Cho $n \to \infty$ được $g(x) \le g(y)$, nên $g$ tăng; kết hợp tính tuần hoàn $g(x) = g(x+T)$ suy ra $g$ là hằng số.
> 2. **Ý b**: Đặt $g(x) = \varphi(x) + \frac{e^{-x}}{1 - e^{-1}}$ và $f(x) = -\frac{e^{-x}}{1 - e^{-1}}$. Khi đó $g(x+1) - g(x) = e^{-x} - e^{-x} = 0$ (tuần hoàn chu kỳ $1$), $f(x) \to 0$ và $f + g = \varphi$ tăng.
> 3. Theo ý a, $g(x) \equiv C \implies \varphi(x) = C - \frac{e^{-x}}{1 - e^{-1}}$ ($C \in \mathbb{R}$ tùy ý).

### Bài 17 (⭐⭐ — Vở OLP 2026 (P2-C1)): Phương trình hàm co $f(x) + f(qx) = 0$ với $|q| < 1$ và liên tục tại $0$
**Đề bài**: Với $|q| < 1$, tìm tất cả các hàm $f: \mathbb{R} \to \mathbb{R}$ liên tục tại $0$ và thỏa mãn $f(x) + f(qx) = 0$ với mọi $x \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Thay $x = 0$ thu được $2f(0) = 0 \implies f(0) = 0$.
> 2. Lặp lại hệ thức $n$ lần: $f(x) = -f(qx) = (-1)^n f(q^n x)$, suy ra $|f(x)| = |f(q^n x)|$.
> 3. Vì $|q| < 1$ nên $q^n x \to 0$ khi $n \to \infty$; do $f$ liên tục tại $0$ nên $|f(x)| = \lim_{n\to\infty} |f(q^n x)| = |f(0)| = 0$. Vậy $f(x) \equiv 0$.

### Bài 18 (⭐⭐⭐⭐ — Vở OLP 2026 (P2-C3a)): Vô nghiệm của phương trình hàm–vi phân $f'(x) = f(f(x))$ với $f > 0$
**Đề bài**: Chứng minh rằng không tồn tại hàm số $f \in C^1(\mathbb{R})$ sao cho $f(x) > 0$ và $f'(x) = f(f(x))$ với mọi $x \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Giả sử tồn tại $f$ như vậy. Vì $f > 0$ nên $f'(x) = f(f(x)) > 0$, suy ra $f$ đồng biến ngặt trên $\mathbb{R}$.
> 2. Do $f$ tăng và bị chặn dưới bởi $0$, tồn tại giới hạn hữu hạn $L = \lim_{x\to-\infty} f(x) \ge 0$.
> 3. Nếu $\lim_{x\to-\infty} f'(x) = c > 0$, thì theo Lagrange sẽ có $f(x) \to -\infty$ khi $x \to -\infty$, vô lý. Nhưng mặt khác, vì $f$ liên tục tại $L$ nên:
>    $$\lim_{x\to-\infty} f'(x) = \lim_{x\to-\infty} f(f(x)) = f(L) > 0,$$
>    mâu thuẫn! Vậy không tồn tại hàm $f$ thỏa mãn.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ biến đổi chính | Kỹ năng biến đổi mấu chốt |
|---------------|-------------------------|----------------------------|
| **$f(x+y) = f(x) + f(y)$** | Cauchy Cộng tính | Quy nạp $\mathbb{N} \to \mathbb{Z} \to \mathbb{Q}$, dùng tính liên tục tại 1 điểm |
| **$f(x+y) = f(x)f(y)$** | Cauchy Mũ | Tách $f(0) \in \{0, 1\}$; chứng minh $f > 0$ rồi đặt $g = \ln f$ |
| **$f(xy) = f(x) + f(y)$** | Cauchy Logarit | Đặt $x = e^u, y = e^v$, chuyển về cộng tính $h(u) = f(e^u)$ |
| **$f(xy) = f(x)f(y)$** | Cauchy Lũy thừa | Lấy $\ln$ hai vế đưa về hàm lũy thừa $f(x) = x^c$ |
| **$f(x+y) = f(x) + f(y) + P(x, y)$** | Triệt tiêu đa thức | Tìm $Q(x)$ sao cho $Q(x+y)-Q(x)-Q(y)=P(x,y)$, xét $g=f-Q$ |
| **$f(x+y)+f(x-y)=2f(x)f(y)$** | D'Alembert | Xét tính chẵn, phân loại nghiệm $\vert f\vert \le 1$ ($\cos$) và $f \ge 1$ ($\cosh$) |
| **Phương trình tích phân Volterra** | Vi phân hóa | Đạo hàm hai vế đưa về PTVP tuyến tính giải bằng nhân tử tích phân |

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
| 1 | Quên nghiệm $f(x) \equiv 0$ | Chỉ xét $f(0) = 1$ | Luôn kiểm tra trường hợp $f(0) = 0$ đầu tiên |
| 2 | Bỏ sót điều kiện $x < 0$ trong hàm logarit | Viết $f(x) = c\ln x$ cho mọi $x \neq 0$ | Viết chuẩn $f(x) = c\ln\|x\|$ và kiểm tra kỹ giá trị $f(-1)$ |
| 3 | Chưa chứng minh liên tục toàn cục | Nghĩ rằng liên tục tại 1 điểm chưa đủ | Dùng phép tịnh tiến $f(x+h) - f(x) = f(h) \to 0$ để chứng minh |
| 4 | Nhầm hệ số trong đa thức triệt tiêu | Không phân tích hằng đẳng thức $(x+y)^n$ | Khai triển nhị thức Newton $(x+y)^n - x^n - y^n$ để tìm đúng mẫu số |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tìm tất cả các hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn:
> $$ f(x + y) = f(x) + f(y) + 6xy(x + y) \quad (\forall x, y \in \mathbb{R}) $$
> 
> **Lời giải**:
> 1. **Tìm hàm số phụ để tuyến tính hóa**:
>    - Ta có hằng đẳng thức lập phương:
>      $$ (x + y)^3 - x^3 - y^3 = 3xy(x + y) $$
>    - Nhân hai vế với 2:
>      $$ 2(x + y)^3 - 2x^3 - 2y^3 = 6xy(x + y) $$
>    - Biến đổi phương trình đề bài:
>      $$ f(x + y) - 2(x + y)^3 = [f(x) - 2x^3] + [f(y) - 2y^3] $$
> 2. **Đổi biến hàm số**:
>    - Đặt $g(x) = f(x) - 2x^3$ với mọi $x \in \mathbb{R}$.
>    - Phương trình trở thành:
>      $$ g(x + y) = g(x) + g(y) \quad (\forall x, y \in \mathbb{R}) $$
> 3. **Giải phương trình Cauchy cho $g(x)$**:
>    - Do $f$ liên tục và $2x^3$ liên tục trên $\mathbb{R}$, hàm số $g$ liên tục trên $\mathbb{R}$.
>    - Theo định lý nghiệm phương trình hàm Cauchy cộng tính, tồn tại hằng số $c \in \mathbb{R}$ sao cho:
>      $$ g(x) = c x \quad (\forall x \in \mathbb{R}) $$
> 4. **Xác định hàm $f(x)$ và thử lại**:
>    - Ta có: $f(x) = 2x^3 + c x$.
>    - Thử lại:
>      $$ f(x + y) = 2(x + y)^3 + c(x + y) = 2x^3 + 2y^3 + 6xy(x + y) + cx + cy $$
>      $$ f(x) + f(y) + 6xy(x + y) = 2x^3 + cx + 2y^3 + cy + 6xy(x + y) $$
>      Hai vế đồng nhất với mọi $x, y \in \mathbb{R}$.
> 
> **Kết luận**: Các hàm số cần tìm là $f(x) = 2x^3 + c x$ với $c \in \mathbb{R}$ tùy ý.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Functional-Equation]]
- **Chuyên đề Điểm bất động**: [[Pattern-GT-Fixed-Point]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
