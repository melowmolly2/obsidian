---
title: "[Pattern-Ex] Chuỗi Lũy Thừa - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/chuoi
aliases:
  - "[Pattern-Ex] Chuỗi lũy thừa"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Series-Power]]"
  - "[[Pattern-GT-Series-Convergence]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
priority: core
study_status: todo
---

# 🎯 CHUỖI LŨY THỪA - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Tìm miền hội tụ / Định lý Abel / Tính tổng chuỗi bằng đạo hàm và tích phân trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 1 | Bán kính hội tụ với hệ số giai thừa lũy thừa $\frac{n^n}{n!}$ | *(Chưa có PDF: `Giải tích tuần 1 (PTVP).pdf`)* | 4 | ⭐⭐ | | | D'Alembert $\lim (1+1/n)^n = e$ |
| 2 | GT 2026 Tuần 1 | Bán kính hội tụ theo tiêu chuẩn căn số Cauchy | *(Chưa có PDF: `Giải tích tuần 1 (PTVP).pdf`)* | 5 | ⭐⭐ | | | $\sqrt[n]{a_n}$ |
| 3 | Kỷ yếu 2023 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=14\|OTSV2023_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Khảo sát biên bằng Tiêu chuẩn Dirichlet/Abel |
| 4 | Kỷ yếu 2022 | GT Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=22\|OTSV2022_Ky_yeu.pdf]] | 22 | ⭐⭐⭐ | | | Khảo sát tại biên và tính tổng bằng Định lý Abel |
| 5 | Kỷ yếu 2019 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=10\|OTSV2019_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Chuỗi khuyết số mũ $\sum a_n x^{n^2}$ |
| 6 | Kỷ yếu 2018 | GT Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=12\|OTSV2018_Ky_yeu.pdf]] | 12 | ⭐⭐ | | | Tính tổng chuỗi số $\sum \frac{n}{3^n}$ |
| 7 | `Tai Lieu Giai Tich.pdf` | Tính tổng chuỗi bằng phương trình vi phân | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=10\|Tai Lieu Giai Tich.pdf]] | 10 | ⭐⭐⭐ | | | $y' + P(x)y = Q(x)$ |
| 8 | Tuyển tập OLP | Tính tổng chuỗi đan dấu $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n(2n-1)}$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Tích phân hàm phân thức hữu tỉ |
| 9 | Tuyển tập OLP | Tính đạo hàm cấp cao $f^{(100)}(0)$ qua khai triển chuỗi | Tuyển chọn OLP | - | ⭐⭐ | | | Hệ số $a_{100} = \frac{f^{(100)}(0)}{100!}$ |
| 10 | Chuyên sâu | Tính liên tục tại biên và Định lý Tauberian | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Đảo của Định lý Abel khi $n a_n \to 0$ |
| 11 | Kaczor–Nowak | Áp dụng Định lý Abel cho chuỗi điều hòa đan dấu và Leibniz | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Berkeley | Hàm sinh chuỗi lũy thừa cho dãy Fibonacci và bán kính hội tụ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam / Kaczor–Nowak | Lọc chỉ số chuỗi lũy thừa bằng căn đơn vị (Multisection) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Rudin / Berkeley | Định lý Tauber (đảo một phần của Định lý Abel) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC / Rudin | Đường biên tự nhiên của chuỗi lỗ hổng $\sum z^{n!}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Bán kính Hội tụ với Hệ số $\frac{n^n}{n!}$ (GT 2026 Tuần 1)
**Đề bài**: Tìm bán kính hội tụ và khảo sát sự hội tụ tại hai mút biên của chuỗi lũy thừa:
$$ \sum_{n=1}^\infty \frac{n^n}{n!} x^n $$

> [!hint]- Hướng dẫn
> 1. Hệ số của chuỗi là $a_n = \frac{n^n}{n!} > 0$.
> 2. Áp dụng tiêu chuẩn tỉ số D'Alembert:
>    $$ \lim_{n \to \infty} \frac{a_{n+1}}{a_n} = \lim_{n \to \infty} \frac{(n+1)^{n+1}}{(n+1)!} \cdot \frac{n!}{n^n} = \lim_{n \to \infty} \frac{(n+1) (n+1)^n}{(n+1) n!} \cdot \frac{n!}{n^n} = \lim_{n \to \infty} \left( 1 + \frac{1}{n} \right)^n = e $$
> 3. Bán kính hội tụ:
>    $$ R = \frac{1}{\lim \frac{a_{n+1}}{a_n}} = \frac{1}{e} $$
>    Khoảng hội tụ là $\left(-\frac{1}{e}, \frac{1}{e}\right)$.
> 4. Khảo sát tại hai mút biên:
>    - Tại $x = \frac{1}{e}$: Số hạng tổng quát là $u_n = \frac{n^n}{n! e^n}$.
>      Theo công thức tiệm cận Stirling: $n! \sim \sqrt{2\pi n} \left(\frac{n}{e}\right)^n$.
>      Do đó:
>      $$ u_n \sim \frac{n^n}{\sqrt{2\pi n} \left(\frac{n}{e}\right)^n e^n} = \frac{1}{\sqrt{2\pi n}} $$
>      Vì $\lim_{n \to \infty} u_n = 0$ nhưng $\sum \frac{1}{\sqrt{n}}$ là $p$-chuỗi với $p = \frac{1}{2} \le 1$ phân kỳ, nên theo tiêu chuẩn so sánh tiệm cận, chuỗi **phân kỳ** tại $x = \frac{1}{e}$.
>    - Tại $x = -\frac{1}{e}$: Chuỗi đan dấu $\sum (-1)^n u_n$.
>      Vì dãy $u_n = \frac{n^n}{n! e^n}$ là dãy giảm ngặt và tiến về 0 (chứng minh qua xét tỉ số $\frac{u_{n+1}}{u_n} = \frac{(1+1/n)^n}{e} < 1$), theo Tiêu chuẩn Leibniz, chuỗi **hội tụ** (bán hội tụ) tại $x = -\frac{1}{e}$.
> 5. **Kết luận**: Miền hội tụ là $\left[ -\frac{1}{e}, \frac{1}{e} \right)$.
>
---

### Bài 3: Khảo sát Biên bằng Tiêu chuẩn Dirichlet (Kỷ yếu 2023 GT Bảng A C1)
**Đề bài**: Tìm miền hội tụ của chuỗi lũy thừa:
$$ \sum_{n=1}^\infty \frac{x^n}{n} $$
và ứng dụng khảo sát sự hội tụ của chuỗi hàm lượng giác $\sum_{n=1}^\infty \frac{\cos(n\theta)}{n}$ trên $[0, 2\pi]$.

> [!hint]- Hướng dẫn
> 1. Chuỗi lũy thừa $\sum_{n=1}^\infty \frac{z^n}{n}$ trên đĩa đơn vị phức có bán kính hội tụ $R = 1$.
> 2. Trên biên $|z| = 1$, đặt $z = e^{i\theta} = \cos\theta + i\sin\theta$.
>    Chuỗi trên biên tách thành phần thực và phần ảo:
>    $$ \sum_{n=1}^\infty \frac{e^{in\theta}}{n} = \sum_{n=1}^\infty \frac{\cos(n\theta)}{n} + i \sum_{n=1}^\infty \frac{\sin(n\theta)}{n} $$
> 3. Xét chuỗi $\sum_{n=1}^\infty \frac{\cos(n\theta)}{n}$:
>    - Nếu $\theta \in 2\pi\mathbb{Z}$ (tức $\theta = 0$ hoặc $\theta = 2\pi$): $\cos(n\theta) = 1$, chuỗi trở thành chuỗi điều hòa $\sum \frac{1}{n}$, **phân kỳ**.
>    - Nếu $\theta \notin 2\pi\mathbb{Z}$:
>      Tổng riêng của dãy $\cos(n\theta)$ bị chặn:
>      $$ \left| \sum_{k=1}^n \cos(k\theta) \right| = \left| \frac{\sin\left(n + \frac{1}{2}\right)\theta - \sin\frac{\theta}{2}}{2\sin\frac{\theta}{2}} \right| \le \frac{1}{\left|\sin\frac{\theta}{2}\right|} = M $$
>      Dãy $b_n = \frac{1}{n}$ giảm đơn điệu về 0.
>      Theo **Tiêu chuẩn Dirichlet**, chuỗi hội tụ với mọi $\theta \in (0, 2\pi)$.
>
---

### Bài 4: Khảo sát Biên và Định lý Abel (Kỷ yếu 2022 GT Bảng B C1)
**Đề bài**: Cho chuỗi lũy thừa $f(x) = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} x^n$.
1. Tìm miền hội tụ của chuỗi.
2. Tìm công thức hàm tổng $f(x)$ và suy ra tổng của chuỗi điều hòa đan dấu $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}$.

> [!hint]- Hướng dẫn
> 1. Bán kính hội tụ: $R = \lim \frac{1/n}{1/(n+1)} = 1$.
>    - Tại $x = 1$: Chuỗi là $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}$, hội tụ theo Leibniz.
>    - Tại $x = -1$: Chuỗi là $\sum_{n=1}^\infty \frac{(-1)^{n-1} (-1)^n}{n} = -\sum \frac{1}{n}$, phân kỳ.
>    Miền hội tụ hoàn chỉnh là $(-1, 1]$.
> 2. Tìm hàm tổng trên $(-1, 1)$:
>    $$ f'(x) = \sum_{n=1}^\infty (-1)^{n-1} x^{n-1} = \sum_{k=0}^\infty (-x)^k = \frac{1}{1 + x} $$
>    Lấy tích phân từ 0 đến $x$:
>    $$ f(x) = \int_0^x \frac{dt}{1 + t} = \ln(1 + x) \quad (\forall x \in (-1, 1)) $$
> 3. Áp dụng Định lý Abel tại mút biên $x = 1$:
>    Vì chuỗi hội tụ tại $x = 1$, hàm tổng liên tục trái tại 1:
>    $$ \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} = \lim_{x \to 1^-} f(x) = \lim_{x \to 1^-} \ln(1 + x) = \ln 2 $$
>
---

### Bài 6: Tính Tổng Chuỗi Số $\sum \frac{n}{3^n}$ (Kỷ yếu 2018 GT Bảng B C1)
**Đề bài**: Tính tổng chính xác của chuỗi số:
$$ S = \sum_{n=1}^\infty \frac{n}{3^n} $$

> [!hint]- Hướng dẫn
> 1. Xét chuỗi lũy thừa $g(x) = \sum_{n=1}^\infty n x^n$. Bán kính hội tụ $R = 1$.
> 2. Xuất phát từ chuỗi hình học:
>    $$ \sum_{n=0}^\infty x^n = \frac{1}{1 - x} \quad (|x| < 1) $$
> 3. Lấy đạo hàm:
>    $$ \sum_{n=1}^\infty n x^{n-1} = \frac{1}{(1 - x)^2} \implies g(x) = \sum_{n=1}^\infty n x^n = \frac{x}{(1 - x)^2} $$
> 4. Thay $x = \frac{1}{3} \in (-1, 1)$:
>    $$ S = g\left(\frac{1}{3}\right) = \frac{\frac{1}{3}}{\left(1 - \frac{1}{3}\right)^2} = \frac{\frac{1}{3}}{\frac{4}{9}} = \frac{1}{3} \times \frac{9}{4} = \frac{3}{4} $$
>
---

### Bài 7: Tính Tổng Chuỗi bằng Phương trình Vi phân (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Tìm hàm tổng của chuỗi lũy thừa:
$$ y(x) = \sum_{n=0}^\infty \frac{x^{2n}}{(2n)!!} = \sum_{n=0}^\infty \frac{x^{2n}}{2^n n!} $$

> [!hint]- Hướng dẫn
> 1. Đặt $u = \frac{x^2}{2}$. Khi đó:
>    $$ y(x) = \sum_{n=0}^\infty \frac{u^n}{n!} = e^u = e^{x^2/2} $$
>    Bán kính hội tụ $R = \infty$.
> 2. Phương pháp phương trình vi phân:
>    Lấy đạo hàm của $y(x)$:
>    $$ y'(x) = \sum_{n=1}^\infty \frac{2n x^{2n-1}}{2^n n!} = \sum_{n=1}^\infty \frac{x \cdot x^{2n-2}}{2^{n-1} (n-1)!} = x \sum_{k=0}^\infty \frac{x^{2k}}{2^k k!} = x y(x) $$
> 3. Giải phương trình vi phân tách biến:
>    $$ \frac{y'}{y} = x \implies \ln|y| = \frac{x^2}{2} + C \implies y(x) = C e^{x^2/2} $$
>    Tại $x = 0$, $y(0) = a_0 = 1 \implies C = 1$.
> 4. **Kết luận**: $y(x) = e^{x^2/2}$.
>
---

### Bài 8: Tính Tổng Chuỗi Bằng Tích Phân Phân Thức (Tuyển tập OLP)
**Đề bài**: Tính tổng của chuỗi số:
$$ S = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n(2n - 1)} $$

> [!hint]- Hướng dẫn
> 1. Phân tích phân thức hệ số:
>    $$ \frac{1}{n(2n - 1)} = \frac{2}{2n - 1} - \frac{1}{n} $$
> 2. Tách chuỗi thành hai chuỗi lũy thừa hoặc biểu diễn qua tích phân:
>    Ta có:
>    $$ \int_0^1 (2 t^{2n-2} - t^{n-1}) dt = \left[ \frac{2 t^{2n-1}}{2n-1} - \frac{t^n}{n} \right]_0^1 = \frac{2}{2n-1} - \frac{1}{n} = \frac{1}{n(2n-1)} $$
> 3. Đổi thứ tự lấy tổng và tích phân (nhờ tính hội tụ đều):
>    $$ S = \sum_{n=1}^\infty (-1)^{n-1} \int_0^1 (2 t^{2n-2} - t^{n-1}) dt = \int_0^1 \sum_{n=1}^\infty (-1)^{n-1} (2 t^{2n-2} - t^{n-1}) dt $$
>    $$ = \int_0^1 \left[ 2 \sum_{k=0}^\infty (-t^2)^k - \sum_{n=1}^\infty (-t)^{n-1} \right] dt = \int_0^1 \left( \frac{2}{1 + t^2} - \frac{1}{1 + t} \right) dt $$
> 4. Tính tích phân:
>    $$ S = \left[ 2\arctan(t) - \ln(1 + t) \right]_0^1 = 2\arctan(1) - \ln 2 = 2 \cdot \frac{\pi}{4} - \ln 2 = \frac{\pi}{2} - \ln 2 $$
> 5. **Kết luận**: $S = \frac{\pi}{2} - \ln 2$.
>
---

### Bài 9: Tính Đạo hàm Cấp cao $f^{(100)}(0)$ (Tuyển tập OLP)
**Đề bài**: Cho hàm số $f(x) = \frac{1}{1 - x + x^2}$. Tính đạo hàm cấp 100 tại điểm $x = 0$: $f^{(100)}(0)$.

> [!hint]- Hướng dẫn
> 1. Khai triển $f(x)$ thành chuỗi Maclaurin:
>    Nhân tử và mẫu với $1 + x$:
>    $$ f(x) = \frac{1 + x}{(1 + x)(1 - x + x^2)} = \frac{1 + x}{1 + x^3} = (1 + x) \sum_{k=0}^\infty (-1)^k x^{3k} = \sum_{k=0}^\infty (-1)^k x^{3k} + \sum_{k=0}^\infty (-1)^k x^{3k+1} $$
> 2. Cấu trúc các số hạng trong chuỗi:
>    - Các lũy thừa dạng $x^{3k}$ có hệ số là $(-1)^k$.
>    - Các lũy thừa dạng $x^{3k+1}$ có hệ số là $(-1)^k$.
>    - Các lũy thừa dạng $x^{3k+2}$ có hệ số là $0$.
> 3. Xét số mũ $n = 100$:
>    $$ 100 = 3 \times 33 + 1 $$
>    Do đó $n = 100$ có dạng $3k + 1$ với $k = 33$.
> 4. Hệ số của $x^{100}$ trong khai triển Maclaurin là:
>    $$ a_{100} = (-1)^{33} = -1 $$
> 5. Mặt khác, theo công thức Taylor: $a_{100} = \frac{f^{(100)}(0)}{100!}$.
> 6. **Kết luận**:
>    $$ f^{(100)}(0) = 100! \cdot a_{100} = -100! $$
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, RUDIN, BERKELEY, KACZOR–NOWAK & IMC)

### Bài 11 (⭐⭐⭐ — Kaczor–Nowak): Áp dụng Định lý Abel cho chuỗi điều hòa đan dấu và Leibniz
**Đề bài**: Chứng minh chặt chẽ (a) $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} = \ln 2$ và (b) $\sum_{n=0}^\infty \frac{(-1)^n}{2n+1} = \frac{\pi}{4}$ từ khai triển chuỗi lũy thừa.

> [!hint]- Hướng dẫn
> 1. Với $|x| < 1$, tích phân chuỗi hình học $\frac{1}{1+t} = \sum_{n=0}^\infty (-1)^n t^n$ trên $[0, x]$ cho $\ln(1+x) = \sum_{n=1}^\infty \frac{(-1)^{n-1} x^n}{n}$ (hội tụ đều trên $[0, r]$ với mọi $r < 1$).
> 2. Tại điểm biên $x = 1$, chuỗi số $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}$ hội tụ theo tiêu chuẩn Leibniz. Theo Định lý giới hạn Abel, hàm tổng liên tục trái tại $x = 1$, nên $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} = \lim_{x \to 1^-} \ln(1+x) = \ln 2$.
> 3. Tương tự, tích phân $\frac{1}{1+t^2} = \sum_{n=0}^\infty (-1)^n t^{2n}$ trên $[0, x]$ ($|x| < 1$) cho $\arctan x = \sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{2n+1}$. Tại $x = 1$ chuỗi hội tụ theo Leibniz, áp dụng Định lý Abel thu được $\lim_{x \to 1^-} \arctan x = \frac{\pi}{4}$.

### Bài 12 (⭐⭐⭐ — Berkeley): Hàm sinh chuỗi lũy thừa cho dãy Fibonacci và bán kính hội tụ
**Đề bài**: Tìm hàm sinh $F(x) = \sum_{n=0}^\infty F_n x^n$ ($F_0 = 0, F_1 = 1, F_{n+2} = F_{n+1} + F_n$), xác định chính xác bán kính hội tụ $R$ và suy ra công thức Binet.

> [!hint]- Hướng dẫn
> 1. Nhân hệ thức truy hồi với $x^{n+2}$ và lấy tổng $n \ge 0$: $F(x) - x = x F(x) + x^2 F(x) \implies F(x) = \frac{x}{1 - x - x^2}$.
> 2. Đặt $\phi = \frac{1+\sqrt{5}}{2}$ và $\psi = \frac{1-\sqrt{5}}{2}$, phân tích phân thức hữu tỷ:
> $$F(x) = \frac{1}{\sqrt{5}}\left(\frac{1}{1 - \phi x} - \frac{1}{1 - \psi x}\right) = \frac{1}{\sqrt{5}} \sum_{n=0}^\infty (\phi^n - \psi^n) x^n.$$
> 3. Điểm kỳ dị gần gốc nhất của $F(x)$ là $x_1 = 1/\phi = \frac{\sqrt{5}-1}{2}$ (vì $|1/\phi| < |1/\psi|$), nên bán kính hội tụ là $R = \frac{\sqrt{5}-1}{2}$. Đồng nhất hệ số thu được $F_n = \frac{\phi^n - \psi^n}{\sqrt{5}}$.

### Bài 13 (⭐⭐⭐⭐ — Putnam / Kaczor–Nowak): Lọc chỉ số chuỗi lũy thừa bằng căn đơn vị (Multisection)
**Đề bài**: Tính chính xác tổng $S = \sum_{k=0}^\infty \frac{1}{(3k)!}$.

> [!hint]- Hướng dẫn
> 1. Gọi $\omega = e^{2\pi i / 3}$ là căn nguyên thủy bậc $3$ của đơn vị. Ta có tính chất lọc:
> $$\frac{1 + \omega^n + \omega^{2n}}{3} = \begin{cases} 1 & \text{nếu } 3 \mid n, \\ 0 & \text{nếu } 3 \nmid n. \end{cases}$$
> 2. Áp dụng cho chuỗi $e^z = \sum_{n=0}^\infty \frac{z^n}{n!}$ tại $z = 1, \omega, \omega^2$:
> $$S = \frac{e^1 + e^\omega + e^{\omega^2}}{3}.$$
> 3. Vì $\omega = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$ và $\omega^2 = \bar{\omega}$, ta có $e^\omega + e^{\omega^2} = 2\operatorname{Re}(e^\omega) = 2 e^{-1/2}\cos\left(\frac{\sqrt{3}}{2}\right)$. Vậy $S = \frac{1}{3}\left(e + 2e^{-1/2}\cos\frac{\sqrt{3}}{2}\right)$.

### Bài 14 (⭐⭐⭐⭐ — Rudin / Berkeley): Định lý Tauber (đảo một phần của Định lý Abel)
**Đề bài**: Giả sử $f(x) = \sum_{n=0}^\infty a_n x^n$ hội tụ trên $(-1, 1)$, $\lim_{x \to 1^-} f(x) = L$, và $n a_n \to 0$ khi $n \to \infty$. Chứng minh chuỗi số $\sum_{n=0}^\infty a_n$ hội tụ về $L$.

> [!hint]- Hướng dẫn
> 1. Đặt $S_N = \sum_{n=0}^N a_n$ và chọn $x_N = 1 - \frac{1}{N}$. Ta đánh giá $|S_N - f(x_N)|$:
> $$|S_N - f(x_N)| \le \sum_{n=0}^N |a_n|(1 - x_N^n) + \sum_{n=N+1}^\infty |a_n| x_N^n.$$
> 2. Với tổng đầu, dùng $1 - x_N^n \le n(1 - x_N) = \frac{n}{N}$, suy ra $\sum_{n=0}^N |a_n|(1 - x_N^n) \le \frac{1}{N}\sum_{n=0}^N n|a_n| \to 0$ (theo định lý trung bình Cesàro vì $n|a_n| \to 0$).
> 3. Với tổng sau, đặt $\varepsilon_N = \sup_{n > N} n|a_n| \to 0$:
> $$\sum_{n=N+1}^\infty |a_n| x_N^n \le \frac{\varepsilon_N}{N} \sum_{n=N+1}^\infty x_N^n \le \frac{\varepsilon_N}{N(1 - x_N)} = \varepsilon_N \to 0.$$
> 4. Kết hợp $f(x_N) \to L$ suy ra $S_N \to L$.

### Bài 15 (⭐⭐⭐⭐ — IMC / Rudin): Đường biên tự nhiên của chuỗi lỗ hổng $\sum z^{n!}$
**Đề bài**: Xét chuỗi lũy thừa $f(z) = \sum_{n=1}^\infty z^{n!}$ trên đĩa đơn vị mở $|z| < 1$. Chứng minh bán kính hội tụ $R = 1$ và $|f(r e^{2\pi i p/q})| \to \infty$ khi $r \to 1^-$ với mọi số hữu tỷ $p/q$ (suy ra $f$ không thể thác triển giải tích vượt qua bất kỳ cung nào của đường tròn $|z| = 1$).

> [!hint]- Hướng dẫn
> 1. Hệ số $a_k \in \{0, 1\}$ và có vô hạn hệ số bằng $1$, nên $\limsup |a_k|^{1/k} = 1 \implies R = 1$.
> 2. Cố định $z_0 = e^{2\pi i p/q}$ ($p \in \mathbb{Z}, q \in \mathbb{Z}_{>0}$). Với mọi $n \ge q$, ta có $q \mid n!$, nên $z_0^{n!} = 1$.
> 3. Với $r \in (0, 1)$, tách tổng thành phần đầu hữu hạn ($n < q$, bị chặn bởi $q$) và phần đuôi:
> $$f(r z_0) = \sum_{n=1}^{q-1} (rz_0)^{n!} + \sum_{n=q}^\infty r^{n!}.$$
> 4. Khi $r \to 1^-$, với mọi $M$ cho trước thì $\sum_{n=q}^{q+M} r^{n!} \to M+1$, nên $\sum_{n=q}^\infty r^{n!} \to +\infty$, kéo theo $|f(r z_0)| \to \infty$. Vì tập $\{e^{2\pi i p/q}\}$ trù mật trên $|z|=1$, mọi điểm biên đều là điểm kỳ dị!

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Tìm bán kính & miền hội tụ** | D'Alembert / Cauchy-Hadamard | Khảo sát riêng hai mút biên $x = \pm R$ bằng Leibniz/Dirichlet |
| **Tính tổng chuỗi dạng $\sum n^k x^n$** | Đạo hàm từng số hạng | Dùng toán tử vi phân $x \frac{d}{dx}$ tác động lên $\frac{1}{1-x}$ |
| **Tính tổng chuỗi dạng $\sum \frac{x^n}{n}$** | Tích phân từng số hạng | Biểu diễn qua $\int_0^x \frac{dt}{1-t} = -\ln(1-x)$ |
| **Tính tổng chuỗi bán hội tụ** | Định lý Giới hạn Abel | Tính hàm tổng $S(x)$ trên $(-R, R)$ rồi lấy giới hạn $\lim_{x \to R^-} S(x)$ |
| **Tìm hàm tổng giải tích** | Phương trình vi phân | Đạo hàm chuỗi, tìm mối liên hệ $y'(x) = f(x, y)$ |
| **Tính đạo hàm cấp $n$ tại 0** | Đồng nhất hệ số Maclaurin | Khai triển hàm thành chuỗi rồi dùng $f^{(n)}(0) = n! a_n$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 6 | | | | | | |
| Bài 7 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Quên xét hai mút biên $x = \pm R$ | Tưởng tìm xong $R$ là xong miền hội tụ | Bắt buộc phải thay $x = R$ và $x = -R$ vào chuỗi ban đầu để khảo sát |
| 2 | Nhầm số hạng đầu khi lấy đạo hàm | Giữ nguyên chỉ số $n = 0$ khi đạo hàm | Đạo hàm làm triệt tiêu hằng số, chuỗi đạo hàm bắt đầu từ $n = 1$ |
| 3 | Tự tiện thay $x = 1$ vào hàm tổng chưa chứng minh hội tụ | Nghĩ hàm tổng luôn bằng giới hạn | Bắt buộc kiểm tra chuỗi số hội tụ tại biên trước khi dùng Định lý Abel |
| 4 | Nhầm bán kính chuỗi khuyết $\sum a_n x^{2n}$ | Dùng $R = \lim a_n/a_{n+1}$ | Đó là bán kính theo biến $u = x^2$; bán kính thật là $\sqrt{R_u}$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho chuỗi hàm $S(x) = \sum_{n=1}^\infty \frac{x^n}{n^2}$.
> 1. Chứng minh rằng chuỗi hội tụ đều trên toàn bộ đoạn $[-1, 1]$.
> 2. Chứng minh đẳng thức sau với mọi $x \in (0, 1)$:
>    $$ S(x) + S(1 - x) = S(1) - \ln(x)\ln(1 - x) $$
> 3. Biết rằng $S(1) = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$, hãy tính tổng của chuỗi số $\sum_{n=1}^\infty \frac{1}{n^2 2^n}$.
> 
> **Lời giải**:
> 1. **Chứng minh hội tụ đều trên $[-1, 1]$**:
>    - Với mọi $x \in [-1, 1]$ và mọi $n \ge 1$, ta có:
>      $$ \left| \frac{x^n}{n^2} \right| \le \frac{1}{n^2} = M_n $$
>    - Chuỗi số dương $\sum_{n=1}^\infty M_n = \sum_{n=1}^\infty \frac{1}{n^2}$ là $p$-chuỗi với $p = 2 > 1$ nên hội tụ.
>    - Theo **Tiêu chuẩn Weierstrass M-test**, chuỗi lũy thừa $S(x)$ hội tụ đều và tuyệt đối trên toàn bộ đoạn $[-1, 1]$.
>    - Do đó hàm tổng $S(x)$ liên tục trên $[-1, 1]$.
> 
> 2. **Chứng minh đẳng thức hàm**:
>    - Với mọi $x \in (0, 1)$, đạo hàm từng số hạng của $S(x)$:
>      $$ S'(x) = \sum_{n=1}^\infty \frac{n x^{n-1}}{n^2} = \sum_{n=1}^\infty \frac{x^{n-1}}{n} = \frac{1}{x} \sum_{n=1}^\infty \frac{x^n}{n} = -\frac{\ln(1 - x)}{x} $$
>    - Tương tự, đạo hàm của $S(1 - x)$ theo $x$:
>      $$ \frac{d}{dx} [S(1 - x)] = S'(1 - x) \cdot (-1) = \left( -\frac{\ln(1 - (1 - x))}{1 - x} \right) (-1) = \frac{\ln x}{1 - x} $$
>    - Xét hàm số $F(x) = S(x) + S(1 - x) + \ln(x)\ln(1 - x)$ trên $(0, 1)$. Lấy đạo hàm của $F(x)$:
>      $$ F'(x) = S'(x) + \frac{d}{dx}[S(1 - x)] + \frac{1}{x}\ln(1 - x) + \ln(x) \left(-\frac{1}{1 - x}\right) $$
>      $$ = -\frac{\ln(1 - x)}{x} + \frac{\ln x}{1 - x} + \frac{\ln(1 - x)}{x} - \frac{\ln x}{1 - x} = 0 $$
>    - Vì $F'(x) = 0$ với mọi $x \in (0, 1)$, hàm số $F(x)$ là một hàm hằng trên $(0, 1)$:
>      $$ F(x) = C \quad (\forall x \in (0, 1)) $$
>    - Để tìm hằng số $C$, lấy giới hạn khi $x \to 0^+$:
>      $$ C = \lim_{x \to 0^+} F(x) = \lim_{x \to 0^+} \left[ S(x) + S(1 - x) + \ln(x)\ln(1 - x) \right] $$
>      Vì $S(x)$ liên tục tại 0 và 1, $\lim_{x \to 0^+} S(x) = S(0) = 0$ và $\lim_{x \to 0^+} S(1 - x) = S(1)$.
>      Mặt khác, khi $x \to 0^+$, $\ln(1 - x) \sim -x$, do đó $\lim_{x \to 0^+} \ln(x)\ln(1 - x) = \lim_{x \to 0^+} (-x \ln x) = 0$.
>      Suy ra $C = 0 + S(1) + 0 = S(1)$.
>    - Do đó:
>      $$ S(x) + S(1 - x) = S(1) - \ln(x)\ln(1 - x) \quad (\forall x \in (0, 1)) $$
> 
> 3. **Tính tổng chuỗi số**:
>    - Thay $x = \frac{1}{2}$ vào đẳng thức vừa chứng minh (chú ý $1 - x = 1 - \frac{1}{2} = \frac{1}{2}$):
>      $$ S\left(\frac{1}{2}\right) + S\left(\frac{1}{2}\right) = S(1) - \ln\left(\frac{1}{2}\right)\ln\left(1 - \frac{1}{2}\right) $$
>      $$ 2 S\left(\frac{1}{2}\right) = \frac{\pi^2}{6} - (-\ln 2)(-\ln 2) = \frac{\pi^2}{6} - (\ln 2)^2 $$
>    - Chia hai vế cho 2:
>      $$ S\left(\frac{1}{2}\right) = \sum_{n=1}^\infty \frac{1}{n^2 2^n} = \frac{\pi^2}{12} - \frac{(\ln 2)^2}{2} $$
> 
> **Kết luận**: Tổng của chuỗi số là $\sum_{n=1}^\infty \frac{1}{n^2 2^n} = \frac{\pi^2}{12} - \frac{(\ln 2)^2}{2}$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Series-Power]]
- **Chuyên đề Hội tụ Chuỗi số**: [[Pattern-GT-Series-Convergence]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#4️⃣ CHUỖI SỐ & CHUỖI HÀM (Chuyên sâu - Tách biệt)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
