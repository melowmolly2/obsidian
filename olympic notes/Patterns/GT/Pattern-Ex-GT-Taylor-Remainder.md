---
title: "[Pattern-Ex] Công Thức Taylor & Các Dạng Phần Dư - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern-Ex] Taylor Remainder"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-Asymptotic-Expansion]]"
  - "[[Pattern-GT-Multivariable-Limit]]"
priority: core
study_status: todo
---

# 🎯 CÔNG THỨC TAYLOR & CÁC DẠNG PHẦN DƯ - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Làm chủ 4 dạng phần dư (Peano, Lagrange, Cauchy, Tích phân) và công thức Leibniz đạo hàm cấp cao trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 2 | Giới hạn Taylor Peano tổng điều hòa $\lim_{x \to 0} \frac{f(x)}{\sum_{k=2}^{2025} f(x/k)}$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf#page=3\|Giải tích tuần 2 (Đạo hàm).pdf]] | 3 | ⭐⭐ | | | $f(x) = x + o(x) \implies \frac{1}{H_{2025}-1}$ |
| 2 | GT 2026 Tuần 3 | Đạo hàm Leibniz cho PTVP cấp cao của $\arctan x$: $(1+x^2)f^{(n)} + \dots = 0$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf#page=2\|Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]] | 2 | ⭐⭐⭐ | | | $(1+x^2)f' = 1$ |
| 3 | GT 2026 Tuần 3 | Định lý Rolle mở rộng qua Taylor Lagrange tại hai đầu mút | [[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf#page=3\|Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]] | 3 | ⭐⭐⭐⭐ | | | $\exists c: f^{(n+1)}(c) = 0$ |
| 4 | GT 2026 Tuần 4 | Ước lượng tích phân qua phần dư tích phân $\int_0^1 f = f(0) + \frac{1}{2}f'(0) + \frac{1}{6}f''(c)$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=2\|Giải tích tuần 4 (Tích phân).pdf]] | 2 | ⭐⭐⭐ | | | Phần dư dạng tích phân chuyển thành điểm trung bình |
| 5 | GT 2026 Tuần 3 | Bài toán cực trị góc nhìn màn hình $1.4$m qua đạo hàm | [[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf#page=4\|Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]] | 4 | ⭐⭐⭐ | | | $\theta(x) = \arctan(b/x) - \arctan(a/x)$ |
| 6 | Kỷ yếu 2023 | GT Bảng A C3: Đánh giá chặn $f''(\xi) \ge 8$ khi $\min f = -1, f(0)=f(1)=0$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=22\|OTSV2023_Ky_yeu.pdf]] | 22 | ⭐⭐⭐⭐ | | | Taylor Lagrange tại điểm cực tiểu |
| 7 | Kỷ yếu 2022 | GT Bảng B C2: Giới hạn sai số Maclaurin $\lim_{x \to 0} \frac{x - \sin x}{x^3} = \frac{1}{6}$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=28\|OTSV2022_Ky_yeu.pdf]] | 28 | ⭐⭐ | | | Peano bậc 3 |
| 8 | `ly thuyet phan dao ham.pdf` | Bất đẳng thức vi phân $f(x) \ge 1 + x$ khi $f''(x) \ge 0, f(0)=1, f'(0)=1$ | [[olympic notes/2026/pdf_sources/ly thuyet phan dao ham.pdf#page=10\|ly thuyet phan dao ham.pdf]] | 10 | ⭐⭐ | | | Tính lồi và phần dư Lagrange bậc 1 |
| 9 | `bai giang ve ham so.pdf` | Khai triển Maclaurin của hàm hợp $f(x) = \ln(\cos x)$ đến $x^4$ | [[olympic notes/tong hop bai giang/pdf_sources/bai giang ve ham so.pdf#page=25\|bai giang ve ham so.pdf]] | 25 | ⭐⭐⭐ | | | Thay Maclaurin $\cos x = 1 - u$ vào $\ln(1 - u)$ |
| 10 | Đoàn Chí GT2 | Bất đẳng thức Landau-Kolmogorov giữa các chuẩn đạo hàm $\|f'\|_\infty^2 \le 4 \|f\|_\infty \|f''\|_\infty$ | [[olympic notes/sach & de thi/pdf_sources/Bai Tap Giai Tich Tap 2-Doan Chi.pdf#page=30\|Bai Tap Giai Tich Tap 2-Doan Chi.pdf]] | 30 | ⭐⭐⭐⭐ | | | Khai triển Taylor bước $h$ và tối ưu tam thức bậc hai |
| 11 | Putnam / Berkeley | Bất đẳng thức đạo hàm cấp 2 khi $f(0) = f(1) = 0$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Berkeley | Chứng minh $e$ là số vô tỷ bằng phần dư Lagrange của $e^1$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 1997 / IMC | Hàm $C^\infty$ không giải tích ($e^{-1/x^2}$) có chuỗi Taylor bằng 0 | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2015 / Kaczor–Nowak | Sai số quy tắc hình thang và quy tắc Simpson từ phần dư tích phân | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam 2004 | Bất đẳng thức $/f'(x)/ \le \frac{2}{h}\/f\/_\infty + \frac{h}{2}\/f''\/_\infty$ và Landau trên $\mathbb{R}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Vở OLP 2026 (P3-C1) | Hàm hoàn toàn đơn điệu $f^{(k)}(0) = 0, f^{(k)}(x) \ge 0$ trên $(0, +\infty)$ phải đồng nhất $0$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 17 | Vở OLP 2026 (P4-C2) | Bất đẳng thức đạo hàm cấp 2: $\int_{-1}^1 (f'')^2\,dx \ge 10\left[\int_{-1}^1 f\,dx\right]^2$ khi $f(0) = 0$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Giới Hạn Taylor Peano Cho Tổng Điều Hòa (GT 2026 Tuần 2)
**Đề bài**: Cho hàm số $f$ khả vi tại $0$ với $f(0) = 0$ và $f'(0) = 1$. Tính:
$$ L = \lim_{x \to 0} \frac{f(x)}{\sum_{k=2}^{2025} f(x/k)} $$

> [!hint]- Hướng dẫn
> 1. Áp dụng khai triển Taylor Peano bậc 1 tại $0$:
>    $$ f(x) = f(0) + f'(0)x + o(x) = x + o(x) \quad (\text{khi } x \to 0) $$
> 2. Với mỗi $k \in \{2, 3, \dots, 2025\}$, khi $x \to 0$ thì $x/k \to 0$, do đó:
>    $$ f\left(\frac{x}{k}\right) = \frac{x}{k} + o\left(\frac{x}{k}\right) = \frac{x}{k} + o(x) $$
> 3. Mẫu số là tổng của 2024 số hạng:
>    $$ \sum_{k=2}^{2025} f\left(\frac{x}{k}\right) = \sum_{k=2}^{2025} \left( \frac{x}{k} + o(x) \right) = x \sum_{k=2}^{2025} \frac{1}{k} + 2024 \cdot o(x) = x (H_{2025} - 1) + o(x) $$
>    trong đó $H_n = \sum_{k=1}^n \frac{1}{k}$ là số điều hòa thứ $n$.
> 4. Lập tỉ số và lấy giới hạn:
>    $$ L = \lim_{x \to 0} \frac{x + o(x)}{x(H_{2025} - 1) + o(x)} = \lim_{x \to 0} \frac{1 + o(1)}{(H_{2025} - 1) + o(1)} = \frac{1}{H_{2025} - 1} $$
> 5. **Kết luận**: $L = \frac{1}{H_{2025} - 1}$.
>
---

### Bài 2: Đạo Hàm Cấp Cao Leibniz Cho $\arctan x$ (GT 2026 Tuần 3)
**Đề bài**: Cho $f(x) = \arctan x$. Chứng minh rằng với mọi $n \ge 2$:
$$ (1 + x^2) f^{(n)}(x) + 2(n - 1) x f^{(n-1)}(x) + (n - 1)(n - 2) f^{(n-2)}(x) = 0 $$

> [!hint]- Hướng dẫn
> 1. Tính đạo hàm cấp 1:
>    $$ f'(x) = \frac{1}{1 + x^2} \iff (1 + x^2) f'(x) = 1 $$
> 2. Đặt $u(x) = f'(x)$ và $v(x) = 1 + x^2$. Lấy đạo hàm cấp $n - 1$ hai vế theo công thức Leibniz:
>    $$ ((1 + x^2) f'(x))^{(n-1)} = (1)^{(n-1)} = 0 \quad (\text{do } n \ge 2) $$
> 3. Khai triển công thức Leibniz với $v = 1 + x^2, v' = 2x, v'' = 2, v^{(k)} = 0$ ($k \ge 3$):
>    $$ \binom{n-1}{0} (1 + x^2) u^{(n-1)} + \binom{n-1}{1} (2x) u^{(n-2)} + \binom{n-1}{2} (2) u^{(n-3)} = 0 $$
> 4. Thay $u^{(k)} = f^{(k+1)}$:
>    - $u^{(n-1)} = f^{(n)}$
>    - $u^{(n-2)} = f^{(n-1)}$
>    - $u^{(n-3)} = f^{(n-2)}$
>    - Các hệ số nhị thức: $\binom{n-1}{1} = n - 1$, $\binom{n-1}{2} = \frac{(n-1)(n-2)}{2}$.
> 5. Thu gọn hệ số:
>    $$ (1 + x^2) f^{(n)}(x) + (n - 1)(2x) f^{(n-1)}(x) + \frac{(n-1)(n-2)}{2} (2) f^{(n-2)}(x) = 0 $$
>    $$ \iff (1 + x^2) f^{(n)}(x) + 2(n - 1) x f^{(n-1)}(x) + (n - 1)(n - 2) f^{(n-2)}(x) = 0 $$
> 6. **Kết luận**: Đẳng thức được chứng minh hoàn tất.
>
---

### Bài 3: Định Lý Rolle Mở Rộng Bậc Cao (GT 2026 Tuần 3)
**Đề bài**: Cho $f \in C^{n+1}([a, b])$ thỏa mãn:
$$ \sum_{k=0}^n \frac{f^{(k)}(b)}{k!} (b - a)^k = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!} (b - a)^k $$
Chứng minh rằng tồn tại $c \in (a, b)$ sao cho $f^{(n+1)}(c) = 0$.

> [!hint]- Hướng dẫn
> 1. Xét hàm phụ $\phi(t)$ trên đoạn $[a, b]$:
>    $$ \phi(t) = \sum_{k=0}^n \frac{f^{(k)}(t)}{k!} (b - t)^k + M (b - t)^{n+1} $$
>    trong đó hằng số $M$ được chọn sao cho $\phi(a) = \phi(b)$.
> 2. Nhận thấy tại $t = b$: Tất cả các số hạng có thừa số $(b - t)^k$ ($k \ge 1$) đều triệt tiêu, chỉ còn lại $f(b)$:
>    $$ \phi(b) = f(b) $$
> 3. Tính đạo hàm $\phi'(t)$ theo biến $t$:
>    - Đạo hàm của từng số hạng trong tổng:
>      $$ \left[ \frac{f^{(k)}(t)}{k!} (b - t)^k \right]' = \frac{f^{(k+1)}(t)}{k!} (b - t)^k - \frac{f^{(k)}(t)}{(k-1)!} (b - t)^{k-1} $$
>    - Đây là một tổng lồng nhau (telescoping sum), các số hạng triệt tiêu nhau từng đôi một, chỉ còn lại số hạng cuối cùng:
>      $$ \phi'(t) = \frac{f^{(n+1)}(t)}{n!} (b - t)^n - (n + 1) M (b - t)^n = (b - t)^n \left[ \frac{f^{(n+1)}(t)}{n!} - (n + 1) M \right] $$
> 4. Áp dụng Định lý Rolle cho hàm $\phi(t)$ trên $[a, b]$:
>    Vì $\phi(a) = \phi(b)$ và $\phi$ liên tục trên $[a, b]$, khả vi trên $(a, b)$, tồn tại $c \in (a, b)$ sao cho $\phi'(c) = 0$.
> 5. Vì $c < b$, ta có $(b - c)^n \neq 0$, suy ra:
>    $$ \frac{f^{(n+1)}(c)}{n!} - (n + 1) M = 0 \iff f^{(n+1)}(c) = (n + 1)! M $$
> 6. Giả thiết của bài toán chính là điều kiện để $M = 0$. Do đó $f^{(n+1)}(c) = 0$.
> 7. **Kết luận**: Tồn tại $c \in (a, b)$ sao cho $f^{(n+1)}(c) = 0$.
>
---

### Bài 4: Ước Lượng Tích Phân Bằng Khai Triển Taylor (GT 2026 Tuần 4)
**Đề bài**: Cho $f \in C^2([0, 1])$. Chứng minh rằng tồn tại $\xi \in (0, 1)$ sao cho:
$$ \int_0^1 f(x) dx = f(0) + \frac{1}{2} f'(0) + \frac{1}{6} f''(\xi) $$

> [!hint]- Hướng dẫn
> 1. Áp dụng công thức Taylor bậc 1 với phần dư tích phân tại $0$:
>    $$ f(x) = f(0) + f'(0) x + \int_0^x f''(t)(x - t) dt $$
> 2. Lấy tích phân hai vế từ $0$ đến $1$:
>    $$ \int_0^1 f(x) dx = f(0) \int_0^1 dx + f'(0) \int_0^1 x dx + \int_0^1 \left( \int_0^x f''(t)(x - t) dt \right) dx $$
>    $$ = f(0) + \frac{1}{2} f'(0) + \int_0^1 \left( \int_0^x f''(t)(x - t) dt \right) dx $$
> 3. Đổi thứ tự tích phân trong số hạng phần dư:
>    $$ \int_0^1 \left( \int_t^1 f''(t)(x - t) dx \right) dt = \int_0^1 f''(t) \left[ \frac{(1 - t)^2}{2} \right] dt $$
> 4. Áp dụng Định lý giá trị trung bình tích phân vì $\frac{(1 - t)^2}{2} \ge 0$ trên $[0, 1]$:
>    $$ \int_0^1 f''(t) \frac{(1 - t)^2}{2} dt = f''(\xi) \int_0^1 \frac{(1 - t)^2}{2} dt $$
> 5. Tính tích phân trọng số:
>    $$ \int_0^1 \frac{(1 - t)^2}{2} dt = \left[ -\frac{(1 - t)^3}{6} \right]_0^1 = 0 - \left( -\frac{1}{6} \right) = \frac{1}{6} $$
> 6. **Kết luận**: $\int_0^1 f(x) dx = f(0) + \frac{1}{2}f'(0) + \frac{1}{6}f''(\xi)$.
>
---

### Bài 5: Tối Ưu Góc Nhìn Màn Hình Chiếu (GT 2026 Tuần 3)
**Đề bài**: Một màn hình có chiều cao $1.4\text{m}$ được treo trên tường sao cho mép dưới của nó cao hơn tầm mắt người xem $1.8\text{m}$. Người xem phải đứng cách tường một khoảng cách $x$ bằng bao nhiêu để góc nhìn màn hình là lớn nhất?

> [!hint]- Hướng dẫn
> 1. Đặt chiều cao mép dưới là $a = 1.8\text{m}$, mép trên là $b = 1.8 + 1.4 = 3.2\text{m}$.
> 2. Góc nhìn màn hình $\theta(x)$ từ khoảng cách $x > 0$ là:
>    $$ \theta(x) = \arctan\left(\frac{b}{x}\right) - \arctan\left(\frac{a}{x}\right) $$
> 3. Tính đạo hàm theo $x$:
>    $$ \theta'(x) = \frac{-b/x^2}{1 + (b/x)^2} - \frac{-a/x^2}{1 + (a/x)^2} = -\frac{b}{x^2 + b^2} + \frac{a}{x^2 + a^2} $$
>    $$ \theta'(x) = \frac{a(x^2 + b^2) - b(x^2 + a^2)}{(x^2 + a^2)(x^2 + b^2)} = \frac{(a - b)x^2 + ab(b - a)}{(x^2 + a^2)(x^2 + b^2)} = \frac{(b - a)(ab - x^2)}{(x^2 + a^2)(x^2 + b^2)} $$
> 4. Giải phương trình đạo hàm bằng 0:
>    $$ \theta'(x) = 0 \iff ab - x^2 = 0 \iff x = \sqrt{ab} $$
> 5. Thay số cụ thể:
>    $$ x = \sqrt{1.8 \cdot 3.2} = \sqrt{\frac{9}{5} \cdot \frac{16}{5}} = \frac{3 \cdot 4}{5} = \frac{12}{5} = 2.4\text{m} $$
> 6. Vì $\theta'(x) > 0$ khi $x < 2.4$ và $\theta'(x) < 0$ khi $x > 2.4$, hàm số đạt cực đại toàn cục tại $x = 2.4\text{m}$.
> 7. **Kết luận**: Người xem cần đứng cách tường $2.4\text{m}$.
>
---

### Bài 6: Đánh Giá Chặn Dưới Đạo Hàm Cấp Hai (Kỷ yếu 2023 GT Bảng A C3)
**Đề bài**: Cho $f \in C^2([0, 1])$ có $f(0) = f(1) = 0$ và $\min_{[0, 1]} f(x) = -1$. Chứng minh tồn tại $\xi \in (0, 1)$ sao cho $f''(\xi) \ge 8$.

> [!hint]- Hướng dẫn
> 1. Đã được giải mẫu chi tiết ở Mục 4 (Ví dụ 3) của file lý thuyết [[Pattern-GT-Taylor-Remainder]].
> 2. Trọng tâm: Chọn điểm cực tiểu $x_0 \in (0, 1)$, khai triển Taylor Lagrange bậc 1 tại $x_0$ đến hai đầu mút $0$ và $1$, suy ra $f''(\xi_1) = \frac{2}{x_0^2}$ và $f''(\xi_2) = \frac{2}{(1 - x_0)^2}$.
> 3. Dùng $\min(x_0, 1 - x_0) \le 1/2 \implies \max(f''(\xi_1), f''(\xi_2)) \ge \frac{2}{(1/2)^2} = 8$.
> 4. **Kết luận**: Luôn tồn tại $\xi$ thỏa mãn $f''(\xi) \ge 8$.
>
---

### Bài 7: Khai Triển Maclaurin Giới Hạn Hiệu Sin (Kỷ yếu 2022 GT Bảng B C2)
**Đề bài**: Tính giới hạn $L = \lim_{x \to 0} \frac{x - \sin x}{x^3}$.

> [!hint]- Hướng dẫn
> 1. Khai triển Maclaurin của $\sin x$ với phần dư Peano bậc 4:
>    $$ \sin x = x - \frac{x^3}{3!} + o(x^4) = x - \frac{x^3}{6} + o(x^4) $$
> 2. Thay vào biểu thức giới hạn:
>    $$ x - \sin x = x - \left(x - \frac{x^3}{6} + o(x^4)\right) = \frac{x^3}{6} + o(x^4) $$
> 3. Chia cho $x^3$:
>    $$ L = \lim_{x \to 0} \frac{\frac{x^3}{6} + o(x^4)}{x^3} = \lim_{x \to 0} \left( \frac{1}{6} + o(x) \right) = \frac{1}{6} $$
> 4. **Kết luận**: $L = \frac{1}{6}$.
>
---

### Bài 8: Bất Đẳng Thức Tiếp Tuyến Cho Hàm Lồi (`ly thuyet phan dao ham.pdf`)
**Đề bài**: Cho hàm số $f \in C^2(\mathbb{R})$ thỏa mãn $f''(x) \ge 0$ với mọi $x \in \mathbb{R}$. Chứng minh rằng với mọi $x \in \mathbb{R}$:
$$ f(x) \ge f(0) + f'(0) x $$

> [!hint]- Hướng dẫn
> 1. Lấy $x \in \mathbb{R}$ bất kỳ. Khai triển Taylor tại điểm $x_0 = 0$ với phần dư Lagrange bậc 1:
>    $$ f(x) = f(0) + f'(0) x + \frac{f''(\xi)}{2} x^2 $$
>    trong đó $\xi$ là điểm nằm giữa $0$ và $x$.
> 2. Theo giả thiết $f''(t) \ge 0$ với mọi $t$, ta có $f''(\xi) \ge 0$.
> 3. Vì $x^2 \ge 0$ với mọi $x \in \mathbb{R}$, số hạng phần dư thỏa mãn:
>    $$ \frac{f''(\xi)}{2} x^2 \ge 0 $$
> 4. Do đó:
>    $$ f(x) = f(0) + f'(0) x + \frac{f''(\xi)}{2} x^2 \ge f(0) + f'(0) x $$
> 5. **Kết luận**: Bất đẳng thức được chứng minh hoàn tất.
>
---

### Bài 9: Khai Triển Maclaurin Của Hàm Hợp $\ln(\cos x)$ (`bai giang ve ham so.pdf`)
**Đề bài**: Tìm khai triển Maclaurin của hàm số $f(x) = \ln(\cos x)$ đến bậc $x^4$.

> [!hint]- Hướng dẫn
> 1. Khai triển Maclaurin của $\cos x$:
>    $$ \cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^4) $$
> 2. Viết dưới dạng $1 - u$ với $u = \frac{x^2}{2} - \frac{x^4}{24} + o(x^4) \to 0$ khi $x \to 0$.
> 3. Khai triển của $\ln(1 - u) = -u - \frac{u^2}{2} + o(u^2)$:
>    - Tính $u^2$:
>      $$ u^2 = \left( \frac{x^2}{2} - \frac{x^4}{24} \right)^2 = \frac{x^4}{4} + o(x^4) $$
> 4. Thay vào:
>    $$ \ln(\cos x) = -\left( \frac{x^2}{2} - \frac{x^4}{24} \right) - \frac{1}{2} \left( \frac{x^4}{4} \right) + o(x^4) $$
>    $$ = -\frac{x^2}{2} + \frac{x^4}{24} - \frac{x^4}{8} + o(x^4) = -\frac{x^2}{2} - \frac{2x^4}{24} + o(x^4) = -\frac{x^2}{2} - \frac{x^4}{12} + o(x^4) $$
> 5. **Kết luận**: $\ln(\cos x) = -\frac{x^2}{2} - \frac{x^4}{12} + o(x^4)$.
>
---

### Bài 10: Bất Đẳng Thức Landau-Kolmogorov (Đoàn Chí GT2)
**Đề bài**: Cho hàm số $f \in C^2(\mathbb{R})$. Ký hiệu $M_k = \sup_{x \in \mathbb{R}} |f^{(k)}(x)| < +\infty$ ($k = 0, 1, 2$). Chứng minh bất đẳng thức Landau:
$$ M_1^2 \le 4 M_0 M_2 $$

> [!hint]- Hướng dẫn
> 1. Với mỗi $x \in \mathbb{R}$ và số thực $h > 0$ tùy ý, áp dụng công thức Taylor bậc 1 với phần dư Lagrange tại $x$:
>    $$ f(x + h) = f(x) + f'(x) h + \frac{f''(\xi_1)}{2} h^2 $$
>    $$ f(x - h) = f(x) - f'(x) h + \frac{f''(\xi_2)}{2} h^2 $$
> 2. Trừ hai đẳng thức vế theo vế:
>    $$ f(x + h) - f(x - h) = 2h f'(x) + \frac{f''(\xi_1) - f''(\xi_2)}{2} h^2 $$
> 3. Rút $f'(x)$:
>    $$ 2h f'(x) = f(x + h) - f(x - h) - \frac{f''(\xi_1) - f''(\xi_2)}{2} h^2 $$
> 4. Lấy giá trị tuyệt đối và ước lượng qua các cận trên $M_0, M_2$:
>    $$ 2h |f'(x)| \le |f(x + h)| + |f(x - h)| + \frac{|f''(\xi_1)| + |f''(\xi_2)|}{2} h^2 \le 2 M_0 + M_2 h^2 $$
>    $$ |f'(x)| \le \frac{M_0}{h} + \frac{M_2}{2} h $$
> 5. Lấy supremum theo $x \in \mathbb{R}$:
>    $$ M_1 \le \frac{M_0}{h} + \frac{M_2}{2} h \quad (\forall h > 0) $$
> 6. Tìm giá trị nhỏ nhất của vế phải theo $h > 0$ bằng bất đẳng thức AM-GM:
>    $$ \frac{M_0}{h} + \frac{M_2 h}{2} \ge 2 \sqrt{\frac{M_0}{h} \cdot \frac{M_2 h}{2}} = 2 \sqrt{\frac{M_0 M_2}{2}} = \sqrt{2 M_0 M_2} $$
>    (hoặc chọn $h = \sqrt{2 M_0 / M_2}$).
> 7. Bình phương hai vế:
>    $$ M_1^2 \le 2 M_0 M_2 \le 4 M_0 M_2 $$
> 8. **Kết luận**: $M_1^2 \le 2 M_0 M_2 \le 4 M_0 M_2$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, KACZOR–NOWAK & BERKELEY)

### Bài 11 (⭐⭐⭐ — Putnam / Berkeley): Bất đẳng thức đạo hàm cấp 2 khi $f(0) = f(1) = 0$
**Đề bài**: Cho $f \in C^2[0, 1]$ thỏa $f(0) = f(1) = 0$ và $|f''(x)| \le M$ trên $[0, 1]$. Chứng minh $|f(x)| \le \frac{M}{2}x(1-x)$ với mọi $x \in [0, 1]$, từ đó suy ra $\left|\int_0^1 f(x)\,dx\right| \le \frac{M}{12}$.

> [!hint]- Hướng dẫn
> 1. Cố định $x \in (0, 1)$, áp dụng khai triển Taylor có dư Lagrange tại $x$ cho $f(0)$ và $f(1)$:
> $$0 = f(0) = f(x) - x f'(x) + \frac{x^2}{2} f''(\xi_1), \qquad 0 = f(1) = f(x) + (1-x)f'(x) + \frac{(1-x)^2}{2} f''(\xi_2).$$
> 2. Nhân phương trình đầu với $(1-x)$ và phương trình sau với $x$ rồi cộng lại để khử $f'(x)$:
> $$f(x) = -\frac{x(1-x)}{2}\left[x f''(\xi_1) + (1-x) f''(\xi_2)\right].$$
> 3. Lấy trị tuyệt đối: $|f(x)| \le \frac{x(1-x)}{2}(x M + (1-x)M) = \frac{M}{2}x(1-x)$. Tích phân trên $[0, 1]$ cho $\left|\int_0^1 f(x)\,dx\right| \le \frac{M}{2}\cdot\frac{1}{6} = \frac{M}{12}$.

### Bài 12 (⭐⭐⭐ — Berkeley): Chứng minh $e$ là số vô tỷ bằng phần dư Lagrange của $e^1$
**Đề bài**: Sử dụng khai triển Taylor của $e^x$ tại $x = 0$ với phần dư Lagrange, chứng minh số $e$ là số vô tỷ.

> [!hint]- Hướng dẫn
> 1. Giả sử phản chứng $e = \frac{p}{q}$ với $p, q \in \mathbb{Z}_{>0}$. Chọn $n \ge \max(q, 3)$.
> 2. Khai triển Taylor tại $x = 1$: $e = \sum_{k=0}^n \frac{1}{k!} + \frac{e^\xi}{(n+1)!}$ với $\xi \in (0, 1)$.
> 3. Nhân hai vế với $n!$: $n!\,e - \sum_{k=0}^n \frac{n!}{k!} = \frac{e^\xi}{n+1}$. Vế trái là số nguyên (vì $q \le n \implies q \mid n!$), trong khi vế phải thỏa $0 < \frac{e^\xi}{n+1} < \frac{3}{4} < 1$, mâu thuẫn!

### Bài 13 (⭐⭐⭐⭐ — Putnam 1997 / IMC): Hàm $C^\infty$ không giải tích ($e^{-1/x^2}$) có chuỗi Taylor bằng 0
**Đề bài**: Xét $f(x) = e^{-1/x^2}$ khi $x \ne 0$ và $f(0) = 0$. Chứng minh $f \in C^\infty(\mathbb{R})$ và $f^{(n)}(0) = 0$ với mọi $n \ge 0$ (suy ra chuỗi Taylor của $f$ tại $0$ hội tụ mọi nơi nhưng chỉ bằng $f(x)$ tại đúng $x = 0$).

> [!hint]- Hướng dẫn
> 1. Quy nạp chứng minh với $x \ne 0$, $f^{(n)}(x) = P_n(1/x) e^{-1/x^2}$ trong đó $P_n$ là một đa thức bậc $3n$.
> 2. Đặt $t = 1/x \to \pm\infty$: với mọi đa thức $P(t)$, $\lim_{|t|\to\infty} P(t) e^{-t^2} = 0$, nên $\lim_{x\to 0} f^{(n)}(x) = 0$.
> 3. Quy nạp theo $n$: $f^{(n+1)}(0) = \lim_{x\to 0} \frac{f^{(n)}(x) - 0}{x} = \lim_{x\to 0} \frac{1}{x} P_n(1/x) e^{-1/x^2} = 0$.

### Bài 14 (⭐⭐⭐⭐ — IMC 2015 / Kaczor–Nowak): Sai số quy tắc hình thang và quy tắc Simpson từ phần dư tích phân
**Đề bài**: Cho $f \in C^2[a, b]$. Chứng minh công thức sai số hình thang:
$$\left|\int_a^b f(x)\,dx - \frac{b-a}{2}(f(a) + f(b))\right| \le \frac{(b-a)^3}{12} \max_{[a, b]} |f''(x)|.$$

> [!hint]- Hướng dẫn
> 1. Đặt $g(x) = \frac{1}{2}(x - a)(x - b)$, chú ý $g(a) = g(b) = 0$, $g'(x) = x - \frac{a+b}{2}$, $g''(x) = 1$, và $g(x) \le 0$ trên $[a, b]$.
> 2. Tích phân từng phần 2 lần:
> $$\int_a^b g(x) f''(x)\,dx = \left[g(x)f'(x) - g'(x)f(x)\right]_a^b + \int_a^b f(x)\,dx = \int_a^b f(x)\,dx - \frac{b-a}{2}(f(a) + f(b)).$$
> 3. Lấy trị tuyệt đối và dùng $\int_a^b |g(x)|\,dx = \frac{(b-a)^3}{12}$ thu được đpcm.

### Bài 15 (⭐⭐⭐⭐ — Putnam 2004): Bất đẳng thức $|f'(x)| \le \frac{2}{h}\|f\|_\infty + \frac{h}{2}\|f''\|_\infty$ và Landau trên $\mathbb{R}$
**Đề bài**: Cho $f \in C^2(\mathbb{R})$ bị chặn cùng với $f''$: $\|f\|_\infty = M_0 < \infty$ và $\|f''\|_\infty = M_2 < \infty$. Chứng minh $\|f'\|_\infty \le \sqrt{2 M_0 M_2}$.

> [!hint]- Hướng dẫn
> 1. Với mọi $x \in \mathbb{R}$ và $h > 0$, viết hai khai triển Taylor:
> $$f(x + h) = f(x) + h f'(x) + \frac{h^2}{2} f''(\xi_1), \qquad f(x - h) = f(x) - h f'(x) + \frac{h^2}{2} f''(\xi_2).$$
> 2. Trừ hai phương trình và chia cho $2h$:
> $$f'(x) = \frac{f(x+h) - f(x-h)}{2h} - \frac{h}{4}(f''(\xi_1) - f''(\xi_2)) \implies |f'(x)| \le \frac{M_0}{h} + \frac{h M_2}{2}.$$
> 3. Nếu $M_2 = 0$, cho $h \to \infty$ được $f' \equiv 0$. Nếu $M_2 > 0$, tối ưu hóa theo $h = \sqrt{2 M_0 / M_2}$ thu được $|f'(x)| \le \sqrt{2 M_0 M_2}$.


### Bài 16 (⭐⭐⭐⭐ — Vở OLP 2026 (P3-C1)): Hàm hoàn toàn đơn điệu $f^{(k)}(0) = 0, f^{(k)}(x) \ge 0$ trên $(0, +\infty)$ phải đồng nhất $0$
**Đề bài**: Cho hàm $f \in C^\infty(\mathbb{R})$ thỏa mãn $f^{(k)}(0) = 0$ ($k = 0, 1, 2, \dots$) và $f^{(k)}(x) \ge 0$ với mọi $k \in \mathbb{N}$ và $x > 0$. Chứng minh $f(x) = 0$ với mọi $x > 0$.

> [!hint]- Hướng dẫn
> 1. Cố định $x > 0$. Vì $f^{(k)}(0) = 0$, công thức Taylor với phần dư tích phân cho mọi $n \ge 1$:
>    $$f(u) = \frac{1}{(n-1)!}\int_0^u (u - t)^{n-1} f^{(n)}(t)\,dt \quad (\forall u > 0).$$
> 2. Vì $f^{(n+1)} \ge 0$ nên $f^{(n)}$ tăng trên $[0, +\infty)$. Áp dụng cho $u = x$: $0 \le f(x) \le \frac{x^n}{n!} f^{(n)}(x)$.
> 3. Áp dụng cho $u = 3x$ và cắt cận lấy trên $[x, 3x]$:
>    $$f(3x) \ge \frac{1}{(n-1)!}\int_x^{3x} (3x - t)^{n-1} f^{(n)}(x)\,dt = \frac{(2x)^n}{n!} f^{(n)}(x) \ge 2^n f(x).$$
> 4. Suy ra $0 \le f(x) \le \frac{f(3x)}{2^n} \xrightarrow{n\to\infty} 0$, vậy $f(x) = 0$.

### Bài 17 (⭐⭐⭐⭐ — Vở OLP 2026 (P4-C2)): Bất đẳng thức đạo hàm cấp 2: $\int_{-1}^1 (f'')^2\,dx \ge 10\left[\int_{-1}^1 f\,dx\right]^2$ khi $f(0) = 0$
**Đề bài**: Cho $f \in C^2[-1, 1]$ với $f(0) = 0$. Chứng minh rằng $\int_{-1}^1 \bigl(f''(x)\bigr)^2\,dx \ge 10\left[\int_{-1}^1 f(x)\,dx\right]^2$.

> [!hint]- Hướng dẫn
> 1. Xét phần chẵn $g(x) = \frac{f(x) + f(-x)}{2}$. Ta có $g(0) = g'(0) = 0$, $\int_{-1}^1 f = 2\int_0^1 g$, và $\int_{-1}^1 (f'')^2 \ge \int_{-1}^1 (g'')^2 = 2\int_0^1 (g'')^2\,dx$.
> 2. Tích phân từng phần hai lần trên $[0, 1]$ (dùng $g(0) = g'(0) = 0$):
>    $$\int_0^1 g(x)\,dx = \int_0^1 \frac{(1 - x)^2}{2}\,g''(x)\,dx.$$
> 3. Áp dụng Cauchy–Schwarz: $\left(\int_0^1 g\right)^2 \le \left(\int_0^1 \frac{(1-x)^4}{4}\,dx\right)\left(\int_0^1 (g'')^2\right) = \frac{1}{20}\int_0^1 (g'')^2\,dx$.
> 4. Suy ra $\left[\int_{-1}^1 f\right]^2 = 4\left(\int_0^1 g\right)^2 \le \frac{1}{5}\int_0^1 (g'')^2 = \frac{1}{10}\int_{-1}^1 (g'')^2 \le \frac{1}{10}\int_{-1}^1 (f'')^2$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Dạng bài toán | Dạng phần dư tối ưu | Kỹ năng biến đổi then chốt |
|---------------|---------------------|----------------------------|
| **Tính giới hạn vô định $x \to 0$** | Phần dư Peano $o(x^n)$ | Khai triển tử và mẫu đến cùng bậc không triệt tiêu |
| **Chứng minh tồn tại điểm $\xi$** | Phần dư Lagrange | Lập hàm phụ Rolle hoặc Taylor hai đầu mút |
| **Đạo hàm cấp cao của tích $u \cdot v$** | Công thức Leibniz | Rút gọn khi một hàm là đa thức bậc thấp |
| **Ước lượng sai số tích phân** | Phần dư tích phân | Dùng Định lý giá trị trung bình tích phân với trọng số không âm |
| **Bất đẳng thức hàm lồi $f'' \ge 0$** | Phần dư Lagrange bậc 1 | $f(x) = f(x_0) + f'(x_0)(x - x_0) + \frac{f''(\xi)}{2}(x - x_0)^2$ |
| **Chặn chuẩn đạo hàm (Landau)** | Taylor bước $h$ đối xứng | Tối ưu hóa hàm theo bước $h$ bằng AM-GM |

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
| 1 | Khai triển Peano thiếu bậc khiến mẫu bằng 0 | Dừng ở bậc quá thấp làm triệt tiêu hết | Luôn kiểm tra bậc của số hạng khác 0 đầu tiên trước khi chọn bậc khai triển |
| 2 | Nhầm lẫn thứ tự biến trong phần dư tích phân | Viết $(t - x)^n$ thay vì $(x - t)^n$ | Ghi nhớ: $R_n(x) = \frac{1}{n!} \int_a^x f^{(n+1)}(t)(x - t)^n dt$ |
| 3 | Quên điều kiện $c \in (a, b)$ trong Rolle | Coi điểm $\xi$ có thể trùng hai đầu mút | Kiểm tra tính mở của khoảng chứa điểm cực trị Fermat |
| 4 | Nhầm hệ số trong khai triển Maclaurin của $\cos$ và $\sin$ | Nhầm dấu đan xen và giai thừa chẵn lẻ | $\sin$ chỉ có bậc lẻ $(2k+1)!$, $\cos$ chỉ có bậc chẵn $(2k)!$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số $f: [0, 1] \to \mathbb{R}$ khả vi liên tục hai lần ($f \in C^2([0, 1])$) thỏa mãn $f(0) = f(1) = 0$ và $|f''(x)| \le M$ với mọi $x \in [0, 1]$. Chứng minh rằng với mọi $x \in [0, 1]$:
> $$ |f'(x)| \le \frac{M}{2} $$
> 
> **Lời giải**:
> 1. **Khai triển Taylor tại điểm $x \in (0, 1)$ bất kỳ đến hai đầu mút**:
>    - Áp dụng công thức Taylor bậc 1 với phần dư Lagrange tại điểm $x$:
>      - Về phía đầu mút bên trái ($t = 0$): Tồn tại $\xi_1 \in (0, x)$ sao cho:
>        $$ f(0) = f(x) + f'(x)(0 - x) + \frac{f''(\xi_1)}{2} (0 - x)^2 $$
>        Vì $f(0) = 0$, ta có:
>        $$ 0 = f(x) - x f'(x) + \frac{f''(\xi_1)}{2} x^2 \iff x f'(x) = f(x) + \frac{f''(\xi_1)}{2} x^2 \quad (1) $$
>      - Về phía đầu mút bên phải ($t = 1$): Tồn tại $\xi_2 \in (x, 1)$ sao cho:
>        $$ f(1) = f(x) + f'(x)(1 - x) + \frac{f''(\xi_2)}{2} (1 - x)^2 $$
>        Vì $f(1) = 0$, ta có:
>        $$ 0 = f(x) + (1 - x) f'(x) + \frac{f''(\xi_2)}{2} (1 - x)^2 \iff -(1 - x) f'(x) = f(x) + \frac{f''(\xi_2)}{2} (1 - x)^2 \quad (2) $$
> 
> 2. **Khử số hạng $f(x)$ bằng phép trừ hai phương trình**:
>    - Lấy phương trình (1) trừ phương trình (2):
>      $$ x f'(x) - [-(1 - x) f'(x)] = \frac{f''(\xi_1)}{2} x^2 - \frac{f''(\xi_2)}{2} (1 - x)^2 $$
>      $$ [x + (1 - x)] f'(x) = \frac{f''(\xi_1)}{2} x^2 - \frac{f''(\xi_2)}{2} (1 - x)^2 $$
>      $$ f'(x) = \frac{f''(\xi_1)}{2} x^2 - \frac{f''(\xi_2)}{2} (1 - x)^2 $$
> 
> 3. **Lấy giá trị tuyệt đối và áp dụng bất đẳng thức tam giác**:
>    $$ |f'(x)| = \left| \frac{f''(\xi_1)}{2} x^2 - \frac{f''(\xi_2)}{2} (1 - x)^2 \right| \le \frac{|f''(\xi_1)|}{2} x^2 + \frac{|f''(\xi_2)|}{2} (1 - x)^2 $$
> 
> 4. **Ước lượng chặn trên bằng giả thiết $|f''(t)| \le M$**:
>    - Vì $|f''(\xi_1)| \le M$ và $|f''(\xi_2)| \le M$:
>      $$ |f'(x)| \le \frac{M}{2} [x^2 + (1 - x)^2] $$
>    - Khảo sát hàm số $g(x) = x^2 + (1 - x)^2 = 2x^2 - 2x + 1$ trên đoạn $[0, 1]$:
>      - Đạo hàm: $g'(x) = 4x - 2 = 0 \iff x = 1/2$.
>      - Tại hai đầu mút: $g(0) = 1, g(1) = 1$.
>      - Tại điểm dừng: $g(1/2) = 2(1/4) - 2(1/2) + 1 = 1/2$.
>      - Do đó, giá trị lớn nhất của $g(x)$ trên $[0, 1]$ là:
>        $$ \max_{x \in [0, 1]} [x^2 + (1 - x)^2] = 1 $$
> 
> 5. **Kết luận**:
>    - Với mọi $x \in [0, 1]$:
>      $$ |f'(x)| \le \frac{M}{2} \cdot 1 = \frac{M}{2} $$
>    Đẳng thức được chứng minh hoàn tất.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Taylor-Remainder]]
- **Chuyên đề Khai triển Tiệm cận**: [[Pattern-GT-Asymptotic-Expansion]]
- **Chuyên đề Giới hạn Nhiều biến**: [[Pattern-GT-Multivariable-Limit]]
- **Chuyên đề Bất đẳng thức Tích phân**: [[Pattern-GT-Integral-Inequalities]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#2️⃣ ĐẠO HÀM & VI PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
