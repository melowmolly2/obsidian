---
title: "[Pattern-Ex] Khai Triển Tiệm Cận - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern-Ex] Khai triển tiệm cận"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Asymptotic-Expansion]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-Improper-Integral]]"
priority: advanced
study_status: todo
---

# 🎯 KHAI TRIỂN TIỆM CẬN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Phương pháp Laplace / Bổ đề Watson / Công thức Stirling trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn                    | Tên bài / Nội dung toán học                                                                  | Link PDF                                                                 | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi                                       |
| --- | ------------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ----- | ------ | ---------- | -------- | ------------------------------------------------- |
| 1   | GT 2026 Tuần 5           | Bổ đề Watson cơ bản cho tích phân lũy thừa                                                   | *(Chưa có PDF: `Giải tích btvn tuần 5.pdf`)* | 5     | ⭐⭐     |            |          | $\int_0^\infty e^{-\lambda x} x^2 dx$             |
| 2   | GT 2026 Tuần 5           | Phương pháp Laplace tại mút biên $x = 0$                                                     | *(Chưa có PDF: `Giải tích btvn tuần 5.pdf`)* | 6     | ⭐⭐⭐    |            |          | Cực tiểu tại biên có $f'(0) = 0$                  |
| 3   | Kỷ yếu 2023              | GT Bảng B C2                                                                                 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=26\|OTSV2023_Ky_yeu.pdf]]                                         | 26    | ⭐⭐⭐    |            |          | Tiệm cận của $\int_0^\infty e^{-\lambda x^p} dx$  |
| 4   | Kỷ yếu 2022              | GT Bảng A C2                                                                                 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=16\|OTSV2022_Ky_yeu.pdf]]                                         | 16    | ⭐⭐⭐⭐   |            |          | Hai cực tiểu đối xứng $f(x) = x^4 - 2x^2$         |
| 5   | Kỷ yếu 2019              | GT Bảng B C3                                                                                 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=18\|OTSV2019_Ky_yeu.pdf]]                                         | 18    | ⭐⭐⭐    |            |          | Chứng minh công thức Stirling qua Laplace         |
| 6   | `Tai Lieu Giai Tich.pdf` | Tích phân hàm mũ tích lũy phân đoạn                                                          | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=80\|Tai Lieu Giai Tich.pdf]] | 80    | ⭐⭐     |            |          | Ước lượng phần đuôi tích phân                     |
| 7   | Tuyển tập OLP            | Khai triển tiệm cận chứa hàm logarit $\int_0^1 e^{-\lambda x} \ln x dx$                      | Tuyển chọn OLP                                                           | -     | ⭐⭐⭐    |            |          | Xuất hiện hằng số Euler-Mascheroni $\gamma$       |
| 8   | Tuyển tập OLP            | Phương pháp Laplace với cực tiểu tịnh tiến                                                   | Tuyển chọn OLP                                                           | -     | ⭐⭐     |            |          | Cực tiểu tại điểm trong $x = 1$                   |
| 9   | Tuyển tập OLP            | Chuỗi tiệm cận của tích phân mũ $E_1(\lambda) = \int_0^\infty \frac{e^{-\lambda x}}{1+x} dx$ | Tuyển chọn OLP                                                           | -     | ⭐⭐⭐    |            |          | Bổ đề Watson cho chuỗi hình học                   |
| 10  | Chuyên sâu               | Phương pháp Pha dừng cho tích phân dao động nhanh                                            | Tuyển chọn OLP                                                           | -     | ⭐⭐⭐⭐   |            |          | Tích phân Airy $\int \cos(\lambda(x^3/3 - x)) dx$ |
| 11 | Bender–Orszag | Tiệm cận hàm sai số bổ sung $\operatorname{erfc}(x)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Berkeley / Putnam | Phương pháp Laplace cho tích phân $\int_0^{\pi/2} (\sin x)^n dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 2005 / IMC | Công thức Euler–Maclaurin cho tổng điều hòa và $\sum \ln k$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Bender–Orszag | Phương pháp Laplace ở cực đại trong $(a, b)$ cho $\int_0^1 e^{\lambda(x - x^3)} dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC / Putnam | Tiệm cận tích phân $\int_0^\infty \frac{dx}{(1 + x^n)^n}$ khi $n \to \infty$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Bổ Đề Watson Cơ Bản (GT 2026 Tuần 5)
**Đề bài**: Tìm khai triển tiệm cận khi $\lambda \to +\infty$ của tích phân:
$$ I(\lambda) = \int_0^\infty e^{-\lambda x} x^2 dx $$

> [!hint]- Hướng dẫn
> 1. Đổi biến $u = \lambda x \implies x = \frac{u}{\lambda}, dx = \frac{du}{\lambda}$.
> 2. Thay vào tích phân:
>    $$ I(\lambda) = \int_0^\infty e^{-u} \left(\frac{u}{\lambda}\right)^2 \frac{du}{\lambda} = \frac{1}{\lambda^3} \int_0^\infty u^2 e^{-u} du $$
> 3. Nhận dạng hàm Gamma:
>    $$ \int_0^\infty u^2 e^{-u} du = \Gamma(3) = 2! = 2 $$
> 4. **Kết luận**:
>    $$ I(\lambda) = \frac{2}{\lambda^3} $$
>    (Trường hợp này tích phân tính được chính xác tuyệt đối với mọi $\lambda > 0$).
>
---

### Bài 2: Phương Pháp Laplace Tại Mút Biên $x = 0$ (GT 2026 Tuần 5)
**Đề bài**: Khai triển tiệm cận khi $\lambda \to +\infty$ của tích phân $I(\lambda) = \int_0^\infty e^{-\lambda x^2} dx$.

> [!hint]- Hướng dẫn
> 1. Hàm số ở số mũ là $f(x) = x^2$ trên $[0, +\infty)$.
> 2. Cực tiểu toàn cục đạt tại mút biên trái $x = 0$ với $f(0) = 0$.
> 3. Tính các đạo hàm tại 0:
>    $$ f'(0) = 0, \qquad f''(0) = 2 > 0 $$
> 4. Vì cực tiểu nằm tại mút biên và $f'(0) = 0$, áp dụng công thức Laplace cho mút biên:
>    $$ I(\lambda) \sim \frac{1}{2} g(0) e^{-\lambda f(0)} \sqrt{\frac{2\pi}{\lambda f''(0)}} = \frac{1}{2} \cdot 1 \cdot e^0 \cdot \sqrt{\frac{2\pi}{2\lambda}} = \frac{1}{2} \sqrt{\frac{\pi}{\lambda}} $$
> 5. Kiểm tra bằng cách đổi biến chính xác:
>    Đặt $t = \lambda x^2 \implies x = \lambda^{-1/2} t^{1/2}, dx = \frac{1}{2} \lambda^{-1/2} t^{-1/2} dt$.
>    $$ I(\lambda) = \frac{1}{2} \lambda^{-1/2} \int_0^\infty e^{-t} t^{-1/2} dt = \frac{1}{2} \lambda^{-1/2} \Gamma(1/2) = \frac{\sqrt{\pi}}{2\sqrt{\lambda}} $$
> 6. **Kết luận**: $I(\lambda) = \frac{\sqrt{\pi}}{2\sqrt{\lambda}}$.
>
---

### Bài 3: Khai Triển Tiệm Cận Của $\int_0^\infty e^{-\lambda x^p} dx$ (Kỷ yếu 2023 GT Bảng B C2)
**Đề bài**: Cho $p > 0$. Tìm khai triển tiệm cận khi $\lambda \to +\infty$ của tích phân:
$$ I(\lambda) = \int_0^\infty e^{-\lambda x^p} dx $$

> [!hint]- Hướng dẫn
> 1. Đổi biến $t = \lambda x^p \implies x = \left(\frac{t}{\lambda}\right)^{1/p} = \lambda^{-1/p} t^{1/p}$.
> 2. Vi phân:
>    $$ dx = \frac{1}{p} \lambda^{-1/p} t^{\frac{1}{p} - 1} dt $$
> 3. Thay vào tích phân:
>    $$ I(\lambda) = \frac{1}{p} \lambda^{-1/p} \int_0^\infty e^{-t} t^{\frac{1}{p} - 1} dt $$
> 4. Nhận dạng tích phân Euler loại 2 (Hàm Gamma):
>    $$ \int_0^\infty e^{-t} t^{\frac{1}{p} - 1} dt = \Gamma\left(\frac{1}{p}\right) $$
> 5. **Kết luận**:
>    $$ I(\lambda) = \frac{1}{p} \Gamma\left(\frac{1}{p}\right) \lambda^{-1/p} = \Gamma\left(1 + \frac{1}{p}\right) \lambda^{-1/p} $$
>
---

### Bài 4: Hai Cực Tiểu Đối Xứng (Kỷ yếu 2022 GT Bảng A C2)
**Đề bài**: Tìm số hạng tiệm cận dẫn đầu khi $\lambda \to +\infty$ của tích phân:
$$ I(\lambda) = \int_{-\infty}^{+\infty} e^{-\lambda (x^4 - 2x^2)} dx $$

> [!hint]- Hướng dẫn
> 1. Khảo sát hàm số $f(x) = x^4 - 2x^2$ trên $\mathbb{R}$:
>    $$ f'(x) = 4x(x^2 - 1) = 0 \iff x \in \{-1, 0, 1\} $$
> 2. Tính giá trị:
>    - Tại $x = 0$: $f(0) = 0$ (cực đại địa phương).
>    - Tại $x = 1$: $f(1) = -1$ (cực tiểu toàn cục).
>    - Tại $x = -1$: $f(-1) = -1$ (cực tiểu toàn cục).
> 3. Vì $f(x)$ đạt cùng giá trị nhỏ nhất toàn cục $f_{min} = -1$ tại hai điểm đối xứng $x = \pm 1$, cả hai điểm đều đóng góp ngang nhau vào tiệm cận của tích phân.
> 4. Tính đạo hàm cấp hai tại hai cực tiểu:
>    $$ f''(x) = 12x^2 - 4 \implies f''(1) = f''(-1) = 12 - 4 = 8 > 0 $$
> 5. Cả hai điểm đều là điểm trong của miền tích phân $(-\infty, +\infty)$.
>    Áp dụng phương pháp Laplace nội tại mỗi điểm:
>    $$ I_1(\lambda) \sim e^{-\lambda f(1)} \sqrt{\frac{2\pi}{\lambda f''(1)}} = e^\lambda \sqrt{\frac{2\pi}{8\lambda}} = e^\lambda \sqrt{\frac{\pi}{4\lambda}} = \frac{\sqrt{\pi}}{2} \frac{e^\lambda}{\sqrt{\lambda}} $$
>    $$ I_2(\lambda) \sim e^{-\lambda f(-1)} \sqrt{\frac{2\pi}{\lambda f''(-1)}} = \frac{\sqrt{\pi}}{2} \frac{e^\lambda}{\sqrt{\lambda}} $$
> 6. Tổng đóng góp tiệm cận:
>    $$ I(\lambda) \sim I_1(\lambda) + I_2(\lambda) = 2 \times \frac{\sqrt{\pi}}{2} \frac{e^\lambda}{\sqrt{\lambda}} = \sqrt{\frac{\pi}{\lambda}} e^\lambda $$
> 7. **Kết luận**: $I(\lambda) \sim \sqrt{\frac{\pi}{\lambda}} e^\lambda$ khi $\lambda \to +\infty$.
>
---

### Bài 5: Chứng Minh Công Thức Tiệm Cận Stirling (Kỷ yếu 2019 GT Bảng B C3)
**Đề bài**: Chứng minh rằng $n! \sim \sqrt{2\pi n} \left(\frac{n}{e}\right)^n$ khi $n \to \infty$.

> [!hint]- Hướng dẫn
> 1. Sử dụng định nghĩa giải tích của giai thừa qua hàm Gamma:
>    $$ n! = \Gamma(n + 1) = \int_0^\infty t^n e^{-t} dt = \int_0^\infty e^{n \ln t - t} dt $$
> 2. Tham số lớn $n$ xuất hiện ở số mũ. Thực hiện phép đổi biến tỉ lệ $t = n x$ ($dt = n dx$):
>    $$ n! = \int_0^\infty e^{n \ln(nx) - nx} n dx = n^{n+1} \int_0^\infty e^{-n(x - \ln x)} dx $$
> 3. Đặt $f(x) = x - \ln x$ trên $(0, +\infty)$.
>    $$ f'(x) = 1 - \frac{1}{x} = 0 \iff x = 1 $$
>    $$ f''(x) = \frac{1}{x^2} \implies f''(1) = 1 > 0 $$
>    Điểm $x = 1$ là điểm cực tiểu toàn cục duy nhất bên trong khoảng $(0, +\infty)$, với $f(1) = 1 - 0 = 1$.
> 4. Áp dụng **Phương pháp Laplace cho cực tiểu nội**:
>    $$ \int_0^\infty e^{-n(x - \ln x)} dx \sim e^{-n f(1)} \sqrt{\frac{2\pi}{n f''(1)}} = e^{-n} \sqrt{\frac{2\pi}{n}} $$
> 5. Thay lại vào biểu thức giai thừa:
>    $$ n! \sim n^{n+1} \cdot e^{-n} \sqrt{\frac{2\pi}{n}} = n \cdot n^n e^{-n} \frac{\sqrt{2\pi}}{\sqrt{n}} = \sqrt{2\pi n} \left(\frac{n}{e}\right)^n $$
> 6. Công thức được chứng minh hoàn toàn chặt chẽ!
>
---

### Bài 7: Khai Triển Tiệm Cận Chứa Hàm Logarit (Tuyển tập OLP)
**Đề bài**: Tìm số hạng tiệm cận dẫn đầu khi $\lambda \to +\infty$ của tích phân:
$$ I(\lambda) = \int_0^1 e^{-\lambda x} \ln x dx $$

> [!hint]- Hướng dẫn
> 1. Tách miền tích phân: $\int_0^1 = \int_0^\infty - \int_1^\infty$.
> 2. Đánh giá phần đuôi tích phân trên $[1, +\infty)$:
>    Với mọi $x \ge 1$, ta có $0 \le \ln x \le x$, do đó:
>    $$ 0 \le \int_1^\infty e^{-\lambda x} \ln x dx \le \int_1^\infty x e^{-\lambda x} dx = e^{-\lambda} \left( \frac{1}{\lambda} + \frac{1}{\lambda^2} \right) = O(e^{-\lambda}) $$
>    Đại lượng này suy giảm theo hàm mũ, nhỏ hơn mọi lũy thừa của $1/\lambda$.
> 3. Khảo sát tích phân trên $[0, +\infty)$:
>    Đổi biến $u = \lambda x \implies x = \frac{u}{\lambda}, dx = \frac{du}{\lambda}$:
>    $$ \int_0^\infty e^{-\lambda x} \ln x dx = \int_0^\infty e^{-u} \ln\left(\frac{u}{\lambda}\right) \frac{du}{\lambda} = \frac{1}{\lambda} \int_0^\infty e^{-u} (\ln u - \ln \lambda) du $$
>    $$ = \frac{1}{\lambda} \left[ \int_0^\infty e^{-u} \ln u du - \ln \lambda \int_0^\infty e^{-u} du \right] $$
> 4. Nhớ lại định nghĩa đạo hàm của hàm Gamma tại 1:
>    $$ \Gamma'(1) = \int_0^\infty e^{-u} \ln u du = -\gamma $$
>    trong đó $\gamma \approx 0.577215...$ là hằng số Euler-Mascheroni.
>    Và $\int_0^\infty e^{-u} du = 1$.
> 5. Do đó:
>    $$ \int_0^\infty e^{-\lambda x} \ln x dx = \frac{-\gamma - \ln \lambda}{\lambda} = -\frac{\ln \lambda + \gamma}{\lambda} $$
> 6. **Kết luận**:
>    $$ I(\lambda) = -\frac{\ln \lambda + \gamma}{\lambda} + O(e^{-\lambda}) \sim -\frac{\ln \lambda}{\lambda} \quad (\lambda \to +\infty) $$
>
---

### Bài 9: Chuỗi Tiệm Cận Của Tích Phân Mũ $E_1(\lambda)$ (Tuyển tập OLP)
**Đề bài**: Cho tích phân $I(\lambda) = \int_0^\infty \frac{e^{-\lambda x}}{1 + x} dx$. Chứng minh rằng:
$$ I(\lambda) \sim \sum_{n=0}^\infty (-1)^n \frac{n!}{\lambda^{n+1}} = \frac{1}{\lambda} - \frac{1}{\lambda^2} + \frac{2}{\lambda^3} - \frac{6}{\lambda^4} + \dots \quad (\lambda \to +\infty) $$

> [!hint]- Hướng dẫn
> 1. Xét hàm $g(x) = \frac{1}{1 + x}$. Tại lân cận $x = 0$, $g(x)$ có chuỗi khai triển Taylor:
>    $$ \frac{1}{1 + x} = \sum_{k=0}^N (-1)^k x^k + R_N(x), \qquad \text{với } R_N(x) = \frac{(-1)^{N+1} x^{N+1}}{1 + x} $$
> 2. Nhân hai vế với $e^{-\lambda x}$ và lấy tích phân từ 0 đến $+\infty$:
>    $$ I(\lambda) = \sum_{k=0}^N (-1)^k \int_0^\infty x^k e^{-\lambda x} dx + \int_0^\infty R_N(x) e^{-\lambda x} dx $$
> 3. Tính tích phân của từng đơn thức:
>    $$ \int_0^\infty x^k e^{-\lambda x} dx = \frac{\Gamma(k+1)}{\lambda^{k+1}} = \frac{k!}{\lambda^{k+1}} $$
> 4. Đánh giá phần dư:
>    Vì $1 + x \ge 1$ trên $[0, +\infty)$, ta có:
>    $$ \left| \int_0^\infty R_N(x) e^{-\lambda x} dx \right| \le \int_0^\infty \frac{x^{N+1}}{1 + x} e^{-\lambda x} dx \le \int_0^\infty x^{N+1} e^{-\lambda x} dx = \frac{(N+1)!}{\lambda^{N+2}} = O\left(\frac{1}{\lambda^{N+2}}\right) $$
> 5. Theo định nghĩa chuỗi tiệm cận Poincaré:
>    $$ I(\lambda) - \sum_{k=0}^N (-1)^k \frac{k!}{\lambda^{k+1}} = O\left(\frac{1}{\lambda^{N+2}}\right) = o\left(\frac{1}{\lambda^{N+1}}\right) $$
> 6. **Kết luận**: $I(\lambda) \sim \sum_{n=0}^\infty (-1)^n \frac{n!}{\lambda^{n+1}}$ khi $\lambda \to +\infty$.
>
---

### Bài 10: Phương Pháp Pha Dừng Cho Tích Phân Dao Động Nhanh (Chuyên sâu)
**Đề bài**: Tìm số hạng tiệm cận dẫn đầu khi $\lambda \to +\infty$ của tích phân:
$$ I(\lambda) = \int_0^\pi \cos(\lambda(x - \sin x)) dx $$

> [!hint]- Hướng dẫn
> 1. Đưa về dạng phần thực: $I(\lambda) = \operatorname{Re} \int_0^\pi e^{i \lambda f(x)} dx$ với $f(x) = x - \sin x$.
> 2. Tìm điểm dừng của pha:
>    $$ f'(x) = 1 - \cos x = 0 \iff x = 0 \quad (\text{trên } [0, \pi]) $$
>    Điểm dừng nằm tại mút biên trái $x = 0$.
> 3. Khảo sát bậc triệt tiêu của đạo hàm tại 0:
>    $$ f(0) = 0, \quad f'(0) = 0, \quad f''(0) = \sin(0) = 0, \quad f'''(0) = \cos(0) = 1 > 0 $$
>    Đây là điểm dừng bậc cao (bậc triệt tiêu 3):
>    $$ f(x) = x - \left(x - \frac{x^3}{6} + O(x^5)\right) = \frac{x^3}{6} + O(x^5) $$
> 4. Đổi biến tiệm cận: Đặt $u = \lambda \frac{x^3}{6} \implies x = \left(\frac{6u}{\lambda}\right)^{1/3} = 6^{1/3} \lambda^{-1/3} u^{1/3}$.
>    Vi phân: $dx = \frac{1}{3} 6^{1/3} \lambda^{-1/3} u^{-2/3} du$.
> 5. Tích phân tiệm cận đưa về:
>    $$ \int_0^\infty e^{i u} \cdot \frac{1}{3} 6^{1/3} \lambda^{-1/3} u^{-2/3} du = \frac{6^{1/3}}{3 \lambda^{1/3}} \int_0^\infty u^{-2/3} e^{i u} du $$
> 6. Tính tích phân Euler phức bằng cách quay trục sang trục ảo ($u = i t$):
>    $$ \int_0^\infty u^{-2/3} e^{i u} du = e^{i \frac{\pi}{2}(1/3)} \Gamma(1/3) = e^{i \pi/6} \Gamma(1/3) $$
> 7. Lấy phần thực:
>    $$ I(\lambda) \sim \frac{6^{1/3}}{3 \lambda^{1/3}} \Gamma(1/3) \cos\left(\frac{\pi}{6}\right) = \frac{6^{1/3}}{3 \lambda^{1/3}} \Gamma(1/3) \frac{\sqrt{3}}{2} $$
> 8. Rút gọn hệ số:
>    $$ \frac{\sqrt{3} \cdot 6^{1/3}}{6 \lambda^{1/3}} \Gamma(1/3) = \frac{3^{1/2} 2^{1/3} 3^{1/3}}{6 \lambda^{1/3}} \Gamma(1/3) = \frac{3^{5/6}}{2^{2/3} 3 \, \lambda^{1/3}} \Gamma(1/3) = \frac{\Gamma(1/3)}{2^{2/3} 3^{1/6} \lambda^{1/3}} $$
> 9. **Kết luận**: $I(\lambda) \sim \frac{\Gamma(1/3)}{2^{2/3} 3^{1/6} \lambda^{1/3}}$ khi $\lambda \to +\infty$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (BENDER–ORSZAG, PUTNAM, BERKELEY & IMC)

### Bài 11 (⭐⭐⭐ — Bender–Orszag): Tiệm cận hàm sai số bổ sung $\operatorname{erfc}(x)$
**Đề bài**: Tìm khai triển tiệm cận khi $x \to +\infty$ của tích phân $I(x) = \int_x^\infty e^{-t^2}\,dt$ đến bậc $O(x^{-5}e^{-x^2})$.

> [!hint]- Hướng dẫn
> 1. Viết $e^{-t^2} = -\frac{1}{2t} \frac{d}{dt}(e^{-t^2})$ và tích phân từng phần liên tiếp:
> $$I(x) = \left[-\frac{e^{-t^2}}{2t}\right]_x^\infty - \frac{1}{2}\int_x^\infty \frac{e^{-t^2}}{t^2}\,dt = \frac{e^{-x^2}}{2x} - \frac{e^{-x^2}}{4x^3} + \frac{3}{4}\int_x^\infty \frac{e^{-t^2}}{t^4}\,dt.$$
> 2. Tiếp tục 1 bước nữa: $I(x) = e^{-x^2}\left(\frac{1}{2x} - \frac{1}{4x^3} + O\left(\frac{1}{x^5}\right)\right)$. Chú ý chuỗi tiệm cận này phân kỳ với mọi $x$ cố định nhưng sai số luôn bị chặn bởi số hạng đầu tiên bỏ đi!

### Bài 12 (⭐⭐⭐ — Berkeley / Putnam): Phương pháp Laplace cho tích phân $\int_0^{\pi/2} (\sin x)^n dx$
**Đề bài**: Tìm giới hạn $\lim_{n \to \infty} \sqrt{n} \int_0^{\pi/2} (\sin x)^n\,dx$ bằng phương pháp Laplace (không dùng công thức Wallis).

> [!hint]- Hướng dẫn
> 1. Đặt $x = \frac{\pi}{2} - t$, tích phân thành $I_n = \int_0^{\pi/2} (\cos t)^n\,dt = \int_0^{\pi/2} e^{n\ln(\cos t)}\,dt$.
> 2. Quanh điểm cực đại $t = 0$: $\ln(\cos t) = -\frac{t^2}{2} + O(t^4)$. Đổi biến $u = \sqrt{n}\,t$:
> $$\sqrt{n}\,I_n = \int_0^{\frac{\pi}{2}\sqrt{n}} \left(\cos\frac{u}{\sqrt{n}}\right)^n du.$$
> 3. Vì $\cos t \le e^{-t^2/2}$ trên $[0, \pi/2]$ (dễ kiểm tra qua đạo hàm của $\ln\cos t + t^2/2$), hàm dưới dấu tích phân bị trội bởi $e^{-u^2/2} \in L^1(0, \infty)$. Theo DCT, giới hạn bằng $\int_0^\infty e^{-u^2/2}\,du = \sqrt{\frac{\pi}{2}}$.

### Bài 13 (⭐⭐⭐⭐ — Putnam 2005 / IMC): Công thức Euler–Maclaurin cho tổng điều hòa và $\sum \ln k$
**Đề bài**: Dùng công thức tổng Euler–Maclaurin chứng minh sự tồn tại của hằng số Euler–Mascheroni $\gamma = \lim_{n \to \infty}\left(H_n - \ln n\right)$ và tìm số hạng hiệu chỉnh bậc tiếp theo: $H_n = \ln n + \gamma + \frac{1}{2n} - \frac{1}{12n^2} + O(n^{-4})$.

> [!hint]- Hướng dẫn
> 1. Với $f(x) = \frac{1}{x}$: Euler–Maclaurin bậc $2$ cho
> $$\sum_{k=1}^n \frac{1}{k} = \int_1^n \frac{dx}{x} + \frac{1}{2}\left(1 + \frac{1}{n}\right) + \frac{B_2}{2!}\left(f'(n) - f'(1)\right) + R_n.$$
> 2. Thay $B_2 = \frac{1}{6}$, $f'(x) = -\frac{1}{x^2}$: các hằng số gom lại thành $\gamma$, còn phần phụ thuộc $n$ là $\ln n + \frac{1}{2n} - \frac{1}{12n^2} + O(n^{-4})$.

### Bài 14 (⭐⭐⭐⭐ — Bender–Orszag): Phương pháp Laplace ở cực đại trong $(a, b)$ cho $\int_0^1 e^{\lambda(x - x^3)} dx$
**Đề bài**: Tìm số hạng tiệm cận dẫn đầu khi $\lambda \to +\infty$ của $I(\lambda) = \int_0^1 e^{\lambda(x - x^3)}\,dx$.

> [!hint]- Hướng dẫn
> 1. Đặt $\phi(x) = x - x^3$ trên $[0, 1]$. Đạo hàm $\phi'(x) = 1 - 3x^2 = 0 \iff x_0 = \frac{1}{\sqrt{3}} \in (0, 1)$.
> 2. Tại $x_0$: $\phi(x_0) = \frac{2}{3\sqrt{3}}$, và $\phi''(x_0) = -6x_0 = -2\sqrt{3} < 0$ (cực đại toàn cục trên $[0, 1]$).
> 3. Áp dụng công thức Laplace cho cực đại trong:
> $$I(\lambda) \sim e^{\lambda \phi(x_0)} \sqrt{\frac{2\pi}{\lambda |\phi''(x_0)|}} = \sqrt{\frac{\pi}{\sqrt{3}\,\lambda}}\, e^{\frac{2\lambda}{3\sqrt{3}}}.$$

### Bài 15 (⭐⭐⭐⭐ — IMC / Putnam): Tiệm cận tích phân $\int_0^\infty \frac{dx}{(1 + x^n)^n}$ khi $n \to \infty$
**Đề bài**: Tìm khai triển tiệm cận bậc $2$ (hoặc $\lim_{n\to\infty} n\left(1 - \int_0^\infty \frac{dx}{(1+x^n)^n}\right)$) cho $I_n = \int_0^\infty \frac{dx}{(1 + x^n)^n}$.

> [!hint]- Hướng dẫn
> 1. Đổi biến $u = x^n \implies x = u^{1/n}, dx = \frac{1}{n}u^{1/n - 1}du$:
> $$I_n = \frac{1}{n} \int_0^\infty \frac{u^{1/n - 1}}{(1+u)^n}\,du = \frac{1}{n} B\left(\frac{1}{n}, n - \frac{1}{n}\right) = \frac{\Gamma(1 + 1/n)\Gamma(n - 1/n)}{\Gamma(n)}.$$
> 2. Dùng tính chất $\Gamma(1 + 1/n) = 1 - \frac{\gamma}{n} + O(n^{-2})$ và $\frac{\Gamma(n - 1/n)}{\Gamma(n)} \sim n^{-1/n} = e^{-\frac{\ln n}{n}} = 1 - \frac{\ln n}{n} + O\left(\frac{\ln^2 n}{n^2}\right)$.
> 3. Suy ra $I_n = 1 - \frac{\ln n + \gamma}{n} + o\left(\frac{1}{n}\right)$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Cực tiểu nội $f'(x_0) = 0$** | Laplace nội | Khai triển Taylor bậc 2 quanh $x_0$, đưa về tích phân Gauss $\sqrt{2\pi/(\lambda f'')}$ |
| **Cực tiểu biên $f'(a) > 0$** | Tiệm cận bậc $\lambda^{-1}$ | Khai triển bậc 1: $e^{-\lambda f(a)} / (\lambda f'(a))$ |
| **Cực tiểu biên $f'(a) = 0$** | Laplace biên | Nhân thêm hệ số $\frac{1}{2}$ vào công thức Laplace chuẩn |
| **Tích phân chuỗi đa thức** | Bổ đề Watson | Khai triển hàm biên độ $g(t) = \sum a_n t^{\beta_n}$, lấy tích phân ra hàm Gamma |
| **Nhiều cực tiểu cùng giá trị** | Nguyên lý chồng chất | Tính riêng đóng góp tại mỗi cực tiểu rồi cộng lại |
| **Pha dao động nhanh** | Phương pháp Pha dừng | Tìm nghiệm $f'(x_0) = 0$, thêm thừa số pha $e^{i \frac{\pi}{4} \operatorname{sgn}(f'')}$ |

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
| Bài 9 | | | | | | |
| Bài 10 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Quên hệ số $1/2$ tại mút biên | Nhầm lẫn cực tiểu biên với cực tiểu nội | Tại biên $x = a$ với $f'(a) = 0$, tích phân Gauss chỉ lấy trên $[0, \infty)$, bắt buộc có hệ số $1/2$ |
| 2 | Bỏ sót cực tiểu thứ hai | Không kiểm tra toàn diện bảng biến thiên | Liệt kê tất cả các điểm cực tiểu toàn cục; nếu có 2 điểm cùng giá trị min thì phải cộng cả 2 |
| 3 | Nhầm dấu góc pha trong Pha dừng | Quên $\operatorname{sgn}(f''(x_0))$ | Dấu của pha phụ thêm góc $\frac{\pi}{4}$ cùng dấu với đạo hàm cấp hai $f''$ |
| 4 | Tưởng chuỗi tiệm cận phải hội tụ | Nhầm lẫn chuỗi tiệm cận với chuỗi Taylor | Chuỗi tiệm cận nói chung có bán kính hội tụ bằng 0, chỉ lấy hữu hạn số hạng |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho tích phân $I(\lambda) = \int_0^{\pi/2} e^{-\lambda \sin^2 x} \cos x dx$ với $\lambda > 0$.
> 1. Tính giá trị chính xác của $I(\lambda)$.
> 2. Tìm số hạng tiệm cận dẫn đầu của $I(\lambda)$ khi $\lambda \to +\infty$ bằng Phương pháp Laplace và so sánh với kết quả chính xác.
> 
> **Lời giải**:
> 1. **Tính giá trị chính xác**:
>    - Đổi biến $u = \sin x \implies du = \cos x dx$.
>    - Khi $x = 0 \implies u = 0$; khi $x = \pi/2 \implies u = 1$.
>    - Tích phân trở thành:
>      $$ I(\lambda) = \int_0^1 e^{-\lambda u^2} du $$
>    - Đổi biến tiếp $t = \sqrt{\lambda} u \implies du = \frac{dt}{\sqrt{\lambda}}$:
>      $$ I(\lambda) = \frac{1}{\sqrt{\lambda}} \int_0^{\sqrt{\lambda}} e^{-t^2} dt = \frac{\sqrt{\pi}}{2\sqrt{\lambda}} \operatorname{erf}(\sqrt{\lambda}) $$
>      trong đó $\operatorname{erf}(z) = \frac{2}{\sqrt{\pi}} \int_0^z e^{-t^2} dt$ là hàm sai số Gauss.
>    - Vì $\lim_{\lambda \to +\infty} \operatorname{erf}(\sqrt{\lambda}) = 1$, ta có ngay giá trị tiệm cận chính xác:
>      $$ I(\lambda) \sim \frac{\sqrt{\pi}}{2\sqrt{\lambda}} \quad (\lambda \to +\infty) $$
> 
> 2. **Tìm số hạng tiệm cận dẫn đầu bằng Phương pháp Laplace**:
>    - Tích phân có dạng $I(\lambda) = \int_0^{\pi/2} g(x) e^{-\lambda f(x)} dx$ với:
>      $$ f(x) = \sin^2 x, \qquad g(x) = \cos x $$
>    - Khảo sát $f(x)$ trên $[0, \pi/2]$:
>      $$ f'(x) = 2 \sin x \cos x = \sin(2x) $$
>      Trên $[0, \pi/2]$, $f'(x) \ge 0$, do đó $f(x)$ đạt cực tiểu duy nhất tại mút biên trái $x = 0$ với giá trị nhỏ nhất $f(0) = 0$.
>    - Tính các đạo hàm tại mút biên $x = 0$:
>      $$ f'(0) = \sin(0) = 0 $$
>      $$ f''(x) = 2\cos(2x) \implies f''(0) = 2 > 0 $$
>    - Giá trị của hàm biên độ tại 0 là: $g(0) = \cos(0) = 1 \neq 0$.
>    - Vì cực tiểu nằm tại mút biên trái $x = 0$ với $f'(0) = 0$ và $f''(0) = 2 > 0$, áp dụng **Công thức Laplace cho mút biên**:
>      $$ I(\lambda) \sim \frac{1}{2} g(0) e^{-\lambda f(0)} \sqrt{\frac{2\pi}{\lambda f''(0)}} $$
>    - Thay các giá trị vào:
>      $$ I(\lambda) \sim \frac{1}{2} \cdot 1 \cdot e^0 \cdot \sqrt{\frac{2\pi}{\lambda \cdot 2}} = \frac{1}{2} \sqrt{\frac{\pi}{\lambda}} = \frac{\sqrt{\pi}}{2\sqrt{\lambda}} \quad (\lambda \to +\infty) $$
>    - Kết quả tìm được từ Phương pháp Laplace hoàn toàn trùng khớp với kết quả từ nghiệm giải tích chính xác.
> 
> **Kết luận**: $I(\lambda) \sim \frac{\sqrt{\pi}}{2\sqrt{\lambda}}$ khi $\lambda \to +\infty$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Asymptotic-Expansion]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **Chuyên đề Tích phân Suy rộng**: [[Pattern-GT-Improper-Integral]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]
