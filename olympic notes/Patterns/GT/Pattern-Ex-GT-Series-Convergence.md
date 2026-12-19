---
title: "[Pattern-Ex] Chuỗi Số Hội Tụ & Phân Kỳ - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/chuoi-so
aliases:
  - "[Pattern-Ex] Series Convergence"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Series-Convergence]]"
  - "[[Pattern-GT-Series-Power]]"
  - "[[Pattern-GT-Uniform-Convergence]]"
priority: core
study_status: todo
---

# 🎯 CHUỖI SỐ HỘI TỤ & PHÂN KỲ - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Phân loại và giải trọn vẹn một bài toán xét hội tụ chuỗi số (D'Alembert / Cauchy / Raabe / Tích phân / Leibniz / Dirichlet) trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | `Ly Thuyet Chuoi.pdf` | Bộ 3 tiêu chuẩn cơ bản: So sánh, D'Alembert tỉ số, Cauchy căn thức | [[olympic notes/tong hop bai giang/pdf_sources/Ly Thuyet Chuoi.pdf#page=10\|Ly Thuyet Chuoi.pdf]] | 10 | ⭐⭐ | | | $\frac{n^2+1}{n^4+1}, \frac{2^n}{n!}, \left(\frac{n}{n+1}\right)^{n^2}$ |
| 2 | `Ly Thuyet Chuoi.pdf` | Tiêu chuẩn tích phân cho chuỗi Bertrand $\sum \frac{1}{n(\ln n)^p}$ | [[olympic notes/tong hop bai giang/pdf_sources/Ly Thuyet Chuoi.pdf#page=12\|Ly Thuyet Chuoi.pdf]] | 12 | ⭐⭐ | | | Hội tụ $\iff p > 1$ |
| 3 | Kỷ yếu 2022 | GT Bảng B C1: Tiêu chuẩn Dirichlet cho chuỗi lượng giác $\sum \frac{\sin n}{n}$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=24\|OTSV2022_Ky_yeu.pdf]] | 24 | ⭐⭐⭐ | | | Tổng riêng $\sin n$ bị chặn |
| 4 | Kỷ yếu 2019 | GT Bảng A C1: Phân loại hội tụ tuyệt đối vs điều kiện của $\sum \frac{(-1)^n}{\sqrt{n}}$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=12\|OTSV2019_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Leibniz hội tụ, trị tuyệt đối phân kỳ |
| 5 | Kỷ yếu 2018 | GT Bảng B C2: Chuỗi đan dấu không thỏa mãn tính đơn điệu $\sum \frac{(-1)^n}{\sqrt{n}+(-1)^n}$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=16\|OTSV2018_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Tách thành chuỗi Leibniz trừ chuỗi điều hòa $\implies$ Phân kỳ |
| 6 | `lý thuyết chuỗi, dày hàm, chuổi hàm.pdf` | Tiêu chuẩn Raabe khi D'Alembert cho $L = 1$: $\sum \frac{(2n-1)!!}{(2n)!!} \frac{1}{2n+1}$ | [[olympic notes/2026/pdf_sources/lý thuyết chuỗi, dày hàm, chuổi hàm.pdf#page=3\|lý thuyết chuỗi, dày hàm, chuổi hàm.pdf]] | 3 | ⭐⭐⭐ | | | $R = \lim n(a_n/a_{n+1}-1) = 3/2 > 1$ |
| 7 | `A collection of limits.pdf` | Chuỗi tiệm cận số mũ ma trận và khai triển Maclaurin $\sum \left(e^{1/n} - 1 - \frac{1}{n}\right)$ | [[olympic notes/tong hop bai giang/pdf_sources/A collection of limits.pdf#page=5\|A collection of limits.pdf]] | 5 | ⭐⭐ | | | Khai triển $a_n \sim \frac{1}{2n^2} \implies$ Hội tụ |
| 8 | Đoàn Chí GT2 | Chuỗi hàm mũ suy biến $a_n = \left(1 - \frac{1}{\sqrt{n}}\right)^n$ | [[olympic notes/sach & de thi/pdf_sources/Bai Tap Giai Tich Tap 2-Doan Chi.pdf#page=15\|Bai Tap Giai Tich Tap 2-Doan Chi.pdf]] | 15 | ⭐⭐⭐ | | | $a_n \le 1/n^2 \implies$ Hội tụ |
| 9 | Đề thi OLP Tuyển chọn | Tích Cauchy của hai chuỗi điều hòa đan dấu (Định lý Mertens) | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Tích của hai chuỗi bán hội tụ |
| 10 | Đề thi OLP Nâng cao | Khảo sát chuỗi tổng quát $\sum_{n=1}^\infty \frac{(-1)^n n^\alpha}{1 + n^\beta}$ theo tham số $\alpha, \beta$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Biện luận tuyệt đối / bán hội tụ / phân kỳ |
| 11 | Rudin / Kaczor–Nowak | Định lý ngưng tụ Cauchy và chuỗi $\sum \frac{1}{n (\ln n)^p}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam / Kaczor–Nowak | Định lý Olivier ($a_n \downarrow 0$ và $\sum a_n < \infty \implies n a_n \to 0$) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 1999 / Kaczor–Nowak | Định lý Abel–Dini cho chuỗi phân kỳ $\sum \frac{a_n}{S_n}$ và $\sum \frac{a_n}{S_n^2}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Rudin | Định lý sắp xếp lại chuỗi của Riemann (Riemann Rearrangement) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC 2012 / Putnam | Chuỗi các số không chứa chữ số 9 (Chuỗi Kempner) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Vở OLP 2026 (P5-C1 & C2) | Chuỗi đổi dấu theo khối $\sum \frac{(-1)^{[n/3]}}{n}$ (hội tụ) vs $\sum \frac{(-1)^{[\ln n]}}{n}$ (phân kỳ) | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 17 | Vở OLP 2026 (P5-C5) | Tổ hợp tuyến tính dịch chỉ số: $\sum a_n$ và $\sum (a a_n + b a_{n+1} + c a_{n+2})$ cùng bản chất | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 18 | Vở OLP 2026 (P5-C6) | Xấp xỉ Diophantine chứng minh $\sum (\cos n)^n$ và $\sum (\sin n)^n$ phân kỳ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Bộ Ba Tiêu Chuẩn Cơ Bản (`Ly Thuyet Chuoi.pdf`)
**Đề bài**: Xét tính hội tụ của ba chuỗi số:
1. $\sum_{n=1}^\infty \frac{n^2 + 1}{n^4 + 2n + 1}$
2. $\sum_{n=1}^\infty \frac{2^n}{n!}$
3. $\sum_{n=1}^\infty \left(\frac{n}{n+1}\right)^{n^2}$

> [!hint]- Hướng dẫn
> 1. **Chuỗi 1**: Xét $a_n = \frac{n^2 + 1}{n^4 + 2n + 1} > 0$.
>    Khi $n \to \infty$, $a_n \sim \frac{n^2}{n^4} = \frac{1}{n^2}$.
>    Chuỗi Riemann $\sum \frac{1}{n^2}$ hội tụ ($p = 2 > 1$).
>    Theo Tiêu chuẩn so sánh giới hạn, chuỗi 1 **hội tụ**.
> 2. **Chuỗi 2**: Xét $a_n = \frac{2^n}{n!} > 0$.
>    Lập tỉ số D'Alembert:
>    $$ \frac{a_{n+1}}{a_n} = \frac{2^{n+1}}{(n+1)!} \cdot \frac{n!}{2^n} = \frac{2}{n+1} \to 0 < 1 \quad (\text{khi } n \to \infty) $$
>    Vì $L = 0 < 1$, theo Tiêu chuẩn D'Alembert, chuỗi 2 **hội tụ**.
> 3. **Chuỗi 3**: Xét $a_n = \left(\frac{n}{n+1}\right)^{n^2} > 0$.
>    Lấy căn bậc $n$ theo Tiêu chuẩn Cauchy:
>    $$ \sqrt[n]{a_n} = \left(\frac{n}{n+1}\right)^n = \left(1 + \frac{1}{n}\right)^{-n} \to e^{-1} = \frac{1}{e} < 1 $$
>    Vì $L = \frac{1}{e} < 1$, theo Tiêu chuẩn Cauchy Root, chuỗi 3 **hội tụ**.
> 4. **Kết luận**: Cả ba chuỗi đều hội tụ.
>
---

### Bài 2: Tiêu Chuẩn Tích Phân Cho Chuỗi Bertrand (`Ly Thuyet Chuoi.pdf`)
**Đề bài**: Cho $p \in \mathbb{R}$. Khảo sát sự hội tụ của chuỗi số $\sum_{n=2}^\infty \frac{1}{n (\ln n)^p}$.

> [!hint]- Hướng dẫn
> 1. Xét hàm số $f(x) = \frac{1}{x (\ln x)^p}$ trên đoạn $[2, +\infty)$.
>    Với $x \ge 2$, $f(x) > 0$ và liên tục. Đạo hàm:
>    $$ f'(x) = -\frac{(\ln x)^p + p(\ln x)^{p-1}}{x^2 (\ln x)^{2p}} = -\frac{\ln x + p}{x^2 (\ln x)^{p+1}} < 0 \quad (\text{với } x \text{ đủ lớn}) $$
>    Vậy $f(x)$ đơn điệu giảm.
> 2. Áp dụng Tiêu chuẩn Tích phân Maclaurin-Cauchy:
>    $$ \int_2^{+\infty} f(x) dx = \int_2^{+\infty} \frac{dx}{x (\ln x)^p} $$
> 3. Đổi biến $u = \ln x \implies du = \frac{dx}{x}$:
>    $$ \int_{\ln 2}^{+\infty} \frac{du}{u^p} $$
>    - Nếu $p > 1$: Tích phân hội tụ về $\frac{(\ln 2)^{1-p}}{p - 1}$.
>    - Nếu $p \le 1$: Tích phân phân kỳ ra $+\infty$.
> 4. **Kết luận**: Chuỗi số hội tụ khi và chỉ khi $p > 1$.
>
---

### Bài 3: Tiêu Chuẩn Dirichlet Cho Chuỗi Lượng Giác (Kỷ yếu 2022 GT Bảng B C1)
**Đề bài**: Chứng minh rằng chuỗi số $\sum_{n=1}^\infty \frac{\sin n}{n}$ hội tụ nhưng không hội tụ tuyệt đối.

> [!hint]- Hướng dẫn
> 1. **Chứng minh hội tụ (Tiêu chuẩn Dirichlet)**:
>    - Dãy $b_n = \frac{1}{n}$ đơn điệu giảm về 0: $b_n \searrow 0$.
>    - Dãy các tổng riêng $A_n = \sum_{k=1}^n \sin k$ bị chặn:
>      $$ A_n = \frac{\cos(1/2) - \cos(n + 1/2)}{2\sin(1/2)} \implies |A_n| \le \frac{1}{\sin(1/2)} $$
>    - Theo Tiêu chuẩn Dirichlet, chuỗi $\sum \frac{\sin n}{n}$ hội tụ.
> 2. **Chứng minh không hội tụ tuyệt đối**:
>    - Sử dụng đánh giá $|\sin n| \ge \sin^2 n = \frac{1 - \cos(2n)}{2}$:
>      $$ \sum_{n=1}^N \frac{|\sin n|}{n} \ge \frac{1}{2} \sum_{n=1}^N \frac{1}{n} - \frac{1}{2} \sum_{n=1}^N \frac{\cos(2n)}{n} $$
>    - Chuỗi $\sum \frac{\cos(2n)}{n}$ hội tụ theo Dirichlet, trong khi $\sum \frac{1}{n}$ phân kỳ.
>    - Do đó $\sum \frac{|\sin n|}{n}$ phân kỳ.
> 3. **Kết luận**: Chuỗi hội tụ có điều kiện (bán hội tụ).
>
---

### Bài 4: Hội Tụ Tuyệt Đối vs Có Điều Kiện (Kỷ yếu 2019 GT Bảng A C1)
**Đề bài**: Xét tính hội tụ của chuỗi số $\sum_{n=1}^\infty \frac{(-1)^n}{\sqrt{n}}$.

> [!hint]- Hướng dẫn
> 1. Đây là chuỗi đan dấu dạng $\sum (-1)^n b_n$ với $b_n = \frac{1}{\sqrt{n}} > 0$.
> 2. Dãy $b_n$ thỏa mãn:
>    - $b_{n+1} = \frac{1}{\sqrt{n+1}} < \frac{1}{\sqrt{n}} = b_n$ (đơn điệu giảm).
>    - $\lim_{n \to \infty} b_n = 0$.
> 3. Theo Tiêu chuẩn Leibniz, chuỗi $\sum \frac{(-1)^n}{\sqrt{n}}$ hội tụ.
> 4. Chuỗi các giá trị tuyệt đối là $\sum \frac{1}{\sqrt{n}} = \sum \frac{1}{n^{1/2}}$, là chuỗi Riemann với $p = 1/2 \le 1$, phân kỳ ra $+\infty$.
> 5. **Kết luận**: Chuỗi hội tụ có điều kiện.
>
---

### Bài 5: Chuỗi Đan Dấu Không Đơn Điệu (Kỷ yếu 2018 GT Bảng B C2)
**Đề bài**: Xét tính hội tụ của chuỗi $\sum_{n=2}^\infty \frac{(-1)^n}{\sqrt{n} + (-1)^n}$.

> [!hint]- Hướng dẫn
> 1. Ta trục căn thức/quy đồng mẫu:
>    $$ \frac{(-1)^n}{\sqrt{n} + (-1)^n} = \frac{(-1)^n [\sqrt{n} - (-1)^n]}{n - 1} = \frac{(-1)^n \sqrt{n}}{n - 1} - \frac{1}{n - 1} $$
> 2. Chuỗi $\sum_{n=2}^\infty \frac{(-1)^n \sqrt{n}}{n - 1}$ hội tụ theo Tiêu chuẩn Leibniz vì hàm $f(x) = \frac{\sqrt{x}}{x - 1}$ giảm về 0.
> 3. Chuỗi $\sum_{n=2}^\infty \frac{1}{n - 1}$ là chuỗi điều hòa phân kỳ.
> 4. Hiệu của một chuỗi hội tụ và một chuỗi phân kỳ là một chuỗi phân kỳ.
> 5. **Kết luận**: Chuỗi phân kỳ.
>
---

### Bài 6: Tiêu Chuẩn Raabe Khi D'Alembert Bất Lực (`lý thuyết chuỗi, dày hàm, chuổi hàm.pdf`)
**Đề bài**: Khảo sát sự hội tụ của $\sum_{n=1}^\infty \frac{(2n-1)!!}{(2n)!!} \frac{1}{2n+1}$.

> [!hint]- Hướng dẫn
> 1. Đã giải chi tiết ở Mục 4 (Ví dụ 1) của file lý thuyết [[Pattern-GT-Series-Convergence]].
> 2. Trọng tâm: Tỉ số $\frac{a_{n+1}}{a_n} = \frac{(2n+1)^2}{(2n+2)(2n+3)} \to 1$.
> 3. Tính đại lượng Raabe: $R = \lim n\left(\frac{a_n}{a_{n+1}} - 1\right) = \frac{3}{2} > 1$.
> 4. **Kết luận**: Chuỗi hội tụ theo Tiêu chuẩn Raabe.
>
---

### Bài 7: Khai Triển Tiệm Cận Maclaurin Cho Số Hạng Tổng Quát (`A collection of limits.pdf`)
**Đề bài**: Xét tính hội tụ của chuỗi $\sum_{n=1}^\infty \left( e^{1/n} - 1 - \frac{1}{n} \right)$.

> [!hint]- Hướng dẫn
> 1. Áp dụng khai triển Maclaurin của $e^x = 1 + x + \frac{x^2}{2} + O(x^3)$ khi $x = \frac{1}{n} \to 0$:
>    $$ e^{1/n} = 1 + \frac{1}{n} + \frac{1}{2n^2} + O\left(\frac{1}{n^3}\right) $$
> 2. Số hạng tổng quát:
>    $$ a_n = e^{1/n} - 1 - \frac{1}{n} = \frac{1}{2n^2} + O\left(\frac{1}{n^3}\right) $$
> 3. Khi $n \to \infty$, ta có $a_n \sim \frac{1}{2n^2} > 0$.
> 4. Chuỗi $\sum \frac{1}{n^2}$ hội tụ ($p = 2 > 1$).
> 5. Theo Tiêu chuẩn so sánh giới hạn, chuỗi đã cho hội tụ.
> 6. **Kết luận**: Chuỗi hội tụ.
>
---

### Bài 8: Chuỗi Hàm Mũ Suy Biến $a_n = (1 - 1/\sqrt{n})^n$ (Đoàn Chí GT2)
**Đề bài**: Khảo sát tính hội tụ của chuỗi $\sum_{n=1}^\infty \left(1 - \frac{1}{\sqrt{n}}\right)^n$.

> [!hint]- Hướng dẫn
> 1. Đã giải mẫu chi tiết ở Mục 6 của file lý thuyết [[Pattern-GT-Series-Convergence]].
> 2. Trọng tâm: $a_n = \exp(n \ln(1 - 1/\sqrt{n})) = \exp(-\sqrt{n} - 1/2 + o(1))$.
> 3. Đánh giá: $n^2 a_n \to 0 \implies a_n \le \frac{1}{n^2}$ với $n$ đủ lớn.
> 4. **Kết luận**: Chuỗi hội tụ theo Tiêu chuẩn so sánh trực tiếp.
>
---

### Bài 9: Tích Cauchy Của Hai Chuỗi (Đề thi OLP Tuyển chọn)
**Đề bài**: Cho $A = \sum_{n=0}^\infty a_n$ và $B = \sum_{n=0}^\infty b_n$. Định nghĩa tích Cauchy $C = \sum_{n=0}^\infty c_n$ với $c_n = \sum_{k=0}^n a_k b_{n-k}$. Phát biểu và chứng minh trường hợp Định lý Mertens: Nếu chuỗi $A$ hội tụ tuyệt đối và chuỗi $B$ hội tụ, thì chuỗi $C$ hội tụ và $C = A \cdot B$.

> [!hint]- Hướng dẫn
> 1. Đặt $A_n = \sum_{k=0}^n a_k, B_n = \sum_{k=0}^n b_k, C_n = \sum_{k=0}^n c_k$.
> 2. Đặt $\beta_n = B_n - B \to 0$. Ta có:
>    $$ C_n = a_0 B_n + a_1 B_{n-1} + \dots + a_n B_0 = a_0(B + \beta_n) + a_1(B + \beta_{n-1}) + \dots + a_n(B + \beta_0) $$
>    $$ C_n = A_n B + \sum_{k=0}^n a_k \beta_{n-k} $$
> 3. Vì $A_n \to A$, ta chỉ cần chứng minh $\lim_{n \to \infty} \sum_{k=0}^n a_k \beta_{n-k} = 0$.
> 4. Đặt $M = \sum_{k=0}^\infty |a_k| < +\infty$. Với $\varepsilon > 0$, chọn $N$ để $|\beta_m| < \frac{\varepsilon}{2M}$ với mọi $m > N$.
> 5. Tách tổng thành hai phần $k \le n - N$ và $k > n - N$, dùng tính bị chặn của dãy $(\beta_m)$ và tính hội tụ đuôi chuỗi $\sum |a_k|$.
> 6. Suy ra $\lim C_n = A \cdot B$.
> 7. **Kết luận**: Tích Cauchy hội tụ về $A \cdot B$.
>
---

### Bài 10: Khảo Sát Chuỗi Tham Số $\sum_{n=1}^\infty \frac{(-1)^n n^\alpha}{1 + n^\beta}$ (Đề thi OLP Nâng cao)
**Đề bài**: Cho $\alpha, \beta \in \mathbb{R}$. Biện luận theo $\alpha, \beta$ tính hội tụ tuyệt đối, hội tụ có điều kiện và phân kỳ của chuỗi.

> [!hint]- Hướng dẫn
> 1. Đặt $u_n = \frac{n^\alpha}{1 + n^\beta}$.
> 2. **Trường hợp $\beta > 0$**: Khi $n \to \infty$, $u_n \sim n^{\alpha - \beta}$.
>    - **Hội tụ tuyệt đối**: $\sum |a_n| = \sum u_n \sim \sum \frac{1}{n^{\beta - \alpha}}$ hội tụ khi $\beta - \alpha > 1 \iff \beta > \alpha + 1$.
>    - **Hội tụ có điều kiện**: Khi $0 < \beta - \alpha \le 1$, dãy $u_n \searrow 0$, theo Leibniz chuỗi hội tụ. Do đó hội tụ có điều kiện khi $\alpha < \beta \le \alpha + 1$.
>    - **Phân kỳ**: Khi $\beta \le \alpha$, $u_n \not\to 0$, số hạng tổng quát không tiến về 0.
> 3. **Trường hợp $\beta \le 0$**: Khi đó $1 + n^\beta$ bị chặn, $u_n \sim C n^\alpha$.
>    - Tương tự xét theo dấu của $\alpha$.
> 4. **Kết luận**: Biện luận hoàn tất theo các miền giá trị của $(\alpha, \beta)$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, RUDIN, KACZOR–NOWAK & IMC)

### Bài 11 (⭐⭐⭐ — Rudin / Kaczor–Nowak): Định lý ngưng tụ Cauchy và chuỗi $\sum \frac{1}{n (\ln n)^p}$
**Đề bài**: Cho dãy dương giảm $\{a_n\}$. Chứng minh $\sum_{n=1}^\infty a_n$ hội tụ khi và chỉ khi $\sum_{k=0}^\infty 2^k a_{2^k}$ hội tụ. Áp dụng khảo sát $\sum_{n=3}^\infty \frac{1}{n \ln n (\ln\ln n)^p}$.

> [!hint]- Hướng dẫn
> 1. Nhóm theo từng khối $[2^k, 2^{k+1} - 1]$ có $2^k$ số hạng, dùng $a_{2^{k+1}} \le a_n \le a_{2^k}$:
> $$\frac{1}{2}\sum_{k=1}^m 2^k a_{2^k} \le \sum_{n=2}^{2^{m+1}-1} a_n \le \sum_{k=0}^m 2^k a_{2^k}.$$
> 2. Áp dụng ngưng tụ lần 1: $2^k \frac{1}{2^k (k\ln 2) (\ln(k\ln 2))^p} \asymp \frac{1}{k (\ln k)^p}$.
> 3. Áp dụng ngưng tụ lần 2: $2^m \frac{1}{2^m (m\ln 2)^p} \asymp \frac{1}{m^p}$. Chuỗi hội tụ $\iff p > 1$.

### Bài 12 (⭐⭐⭐ — Putnam / Kaczor–Nowak): Định lý Olivier ($a_n \downarrow 0$ và $\sum a_n < \infty \implies n a_n \to 0$)
**Đề bài**: Cho dãy dương giảm $\{a_n\}$ sao cho $\sum_{n=1}^\infty a_n$ hội tụ. Chứng minh $\lim_{n \to \infty} n a_n = 0$. Nêu phản ví dụ nếu bỏ giả thiết dãy giảm.

> [!hint]- Hướng dẫn
> 1. Theo tiêu chuẩn Cauchy cho chuỗi hội tụ, với mọi $\varepsilon > 0$ tồn tại $N$ sao cho $\sum_{k=m+1}^{2m} a_k < \varepsilon$ với mọi $m \ge N$.
> 2. Vì $\{a_n\}$ giảm, $m a_{2m} \le \sum_{k=m+1}^{2m} a_k < \varepsilon \implies 2m a_{2m} < 2\varepsilon$. Tương tự $(2m+1)a_{2m+1} \le 3m a_{2m} < 3\varepsilon$. Vậy $n a_n \to 0$.
> 3. **Phản ví dụ khi không giảm**: $a_n = \frac{1}{n}$ nếu $n = k^2$ (số chính phương) và $a_n = 0$ nếu ngược lại. Khi đó $\sum a_n = \sum \frac{1}{k^2} < \infty$, nhưng $n a_n = 1$ với mọi $n = k^2$.

### Bài 13 (⭐⭐⭐⭐ — Putnam 1999 / Kaczor–Nowak): Định lý Abel–Dini cho chuỗi phân kỳ $\sum \frac{a_n}{S_n}$ và $\sum \frac{a_n}{S_n^2}$
**Đề bài**: Cho dãy số dương $a_n > 0$ sao cho $\sum_{n=1}^\infty a_n = +\infty$, và đặt $S_n = a_1 + \dots + a_n$. Chứng minh: (a) $\sum_{n=1}^\infty \frac{a_n}{S_n} = +\infty$; (b) $\sum_{n=1}^\infty \frac{a_n}{S_n^2} < +\infty$.

> [!hint]- Hướng dẫn
> 1. (a) Với mọi $m > n$, $\sum_{k=n+1}^m \frac{a_k}{S_k} \ge \frac{1}{S_m}\sum_{k=n+1}^m a_k = \frac{S_m - S_n}{S_m} = 1 - \frac{S_n}{S_m}$. Do $S_m \to \infty$, với mọi $n$ chọn $m$ đủ lớn để $S_m \ge 2 S_n$, suy ra $\sum_{k=n+1}^m \frac{a_k}{S_k} \ge \frac{1}{2}$, vi phạm tiêu chuẩn Cauchy $\implies$ phân kỳ!
> 2. (b) Với $n \ge 2$, $\frac{a_n}{S_n^2} = \frac{S_n - S_{n-1}}{S_n^2} \le \frac{S_n - S_{n-1}}{S_{n-1} S_n} = \frac{1}{S_{n-1}} - \frac{1}{S_n}$. Tổng rút gọn bị chặn bởi $\frac{1}{S_1}$, nên hội tụ!

### Bài 14 (⭐⭐⭐⭐ — Rudin): Định lý sắp xếp lại chuỗi của Riemann (Riemann Rearrangement)
**Đề bài**: Xét chuỗi điều hòa đan dấu $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} = \ln 2$. Tính tổng mới khi sắp xếp lại theo quy luật cứ $1$ số hạng dương rồi đến $2$ số hạng âm: $1 - \frac{1}{2} - \frac{1}{4} + \frac{1}{3} - \frac{1}{6} - \frac{1}{8} + \dots$

> [!hint]- Hướng dẫn
> 1. Nhóm mỗi bộ $3$ số hạng liên tiếp: $\left(\frac{1}{2k-1} - \frac{1}{4k-2} - \frac{1}{4k}\right) = \frac{1}{2}\left(\frac{1}{2k-1} - \frac{1}{2k}\right)$.
> 2. Tổng riêng $3N$ số hạng đầu chính là:
> $$S_{3N} = \frac{1}{2} \sum_{k=1}^N \left(\frac{1}{2k-1} - \frac{1}{2k}\right) = \frac{1}{2} \sum_{j=1}^{2N} \frac{(-1)^{j-1}}{j} \xrightarrow{N\to\infty} \frac{1}{2}\ln 2.$$
> 3. Vì số hạng tổng quát tiến về $0$, $S_{3N+1}$ và $S_{3N+2}$ cũng cùng hội tụ về $\frac{1}{2}\ln 2$ (bằng đúng một nửa tổng gốc!).

### Bài 15 (⭐⭐⭐⭐ — IMC 2012 / Putnam): Chuỗi các số không chứa chữ số 9 (Chuỗi Kempner)
**Đề bài**: Gọi $A$ là tập tất cả các số nguyên dương không chứa chữ số $9$ trong biểu diễn thập phân. Chứng minh chuỗi $\sum_{n \in A} \frac{1}{n}$ **hội tụ**.

> [!hint]- Hướng dẫn
> 1. Đếm số phần tử của $A$ có đúng $k$ chữ số ($k \ge 1$): chữ số đầu có $8$ cách chọn ($1..8$), mỗi chữ số trong $k-1$ vị trí sau có $9$ cách chọn ($0..8$). Vậy có đúng $8 \cdot 9^{k-1}$ số như vậy.
> 2. Mỗi số có $k$ chữ số đều $\ge 10^{k-1}$, nên nghịch đảo của nó $\le \frac{1}{10^{k-1}}$.
> 3. Do đó $\sum_{n \in A} \frac{1}{n} \le \sum_{k=1}^\infty 8 \cdot 9^{k-1} \cdot \frac{1}{10^{k-1}} = 8 \sum_{k=1}^\infty \left(\frac{9}{10}\right)^{k-1} = 8 \cdot 10 = 80 < \infty$.


### Bài 16 (⭐⭐⭐ — Vở OLP 2026 (P5-C1 & C2)): Chuỗi đổi dấu theo khối $\sum \frac{(-1)^{[n/3]}}{n}$ (hội tụ) vs $\sum \frac{(-1)^{[\ln n]}}{n}$ (phân kỳ)
**Đề bài**: Khảo sát sự hội tụ tuyệt đối và hội tụ có điều kiện của hai chuỗi: a) $\sum_{n=1}^\infty \dfrac{(-1)^{\lfloor n/3 \rfloor}}{n}$; b) $\sum_{n=1}^\infty \dfrac{(-1)^{\lfloor \ln n \rfloor}}{n}$.

> [!hint]- Hướng dẫn
> 1. **Ý a**: Dãy dấu $a_n = (-1)^{\lfloor n/3 \rfloor}$ có tổng riêng bị chặn ($|\sum_{k=1}^N a_k| \le 3$) và $\frac{1}{n} \downarrow 0$, nên chuỗi **hội tụ có điều kiện** theo tiêu chuẩn Dirichlet (không hội tụ tuyệt đối vì $\sum \frac{1}{n} = +\infty$).
> 2. **Ý b**: Xét từng khối $e^k \le n < e^{k+1}$ nơi $\lfloor \ln n \rfloor = k$ không đổi dấu. Tổng trị tuyệt đối trên khối thứ $k$ là:
>    $$\sum_{e^k \le n < e^{k+1}} \frac{1}{n} \approx \ln(e^{k+1}) - \ln(e^k) = 1 \not\to 0.$$
>    Do đó dãy tổng riêng vi phạm tiêu chuẩn Cauchy $\implies$ chuỗi **phân kỳ**.

### Bài 17 (⭐⭐⭐ — Vở OLP 2026 (P5-C5)): Tổ hợp tuyến tính dịch chỉ số: $\sum a_n$ và $\sum (a a_n + b a_{n+1} + c a_{n+2})$ cùng bản chất
**Đề bài**: Cho dãy $\{a_n\}$ hội tụ về $0$ và các hằng số $a, b, c$ thỏa mãn $a + b + c \ne 0$. Chứng minh rằng hai chuỗi $\sum_{n=1}^\infty a_n$ và $\sum_{n=1}^\infty (a a_n + b a_{n+1} + c a_{n+2})$ cùng hội tụ hoặc cùng phân kỳ.

> [!hint]- Hướng dẫn
> 1. Đặt $S_n = \sum_{k=1}^n a_k$ và $T_n = \sum_{k=1}^n (a a_k + b a_{k+1} + c a_{k+2})$.
> 2. Biểu diễn trực tiếp $T_n$ qua $S_n$:
>    $$T_n = (a + b + c)S_n - b a_1 - c(a_1 + a_2) + b a_{n+1} + c(a_{n+1} + a_{n+2}).$$
> 3. Vì $a_n \to 0$ nên phần dư $b a_{n+1} + c(a_{n+1} + a_{n+2}) \to 0$. Với $a + b + c \ne 0$, dãy $\{T_n\}$ có giới hạn hữu hạn khi và chỉ khi $\{S_n\}$ có giới hạn hữu hạn.

### Bài 18 (⭐⭐⭐⭐ — Vở OLP 2026 (P5-C6)): Xấp xỉ Diophantine chứng minh $\sum (\cos n)^n$ và $\sum (\sin n)^n$ phân kỳ
**Đề bài**: Nghiên cứu sự hội tụ của các chuỗi: a) $\sum_{n=1}^\infty (\cos n)^n$; b) $\sum_{n=1}^\infty (\sin n)^n$.

> [!hint]- Hướng dẫn
> 1. Theo định lý Dirichlet về xấp xỉ Diophantine cho số vô tỉ $\pi$, tồn tại vô số cặp số nguyên dương $(n, k)$ sao cho $|n - k\pi| < \frac{1}{n}$.
> 2. Với các chỉ số $n$ như vậy: $|\cos n| = \cos|n - k\pi| \ge 1 - \frac{1}{2n^2}$, suy ra:
>    $$|\cos n|^n \ge \left(1 - \frac{1}{2n^2}\right)^n \xrightarrow{n\to\infty} 1 \ne 0.$$
> 3. Do số hạng tổng quát không tiến về $0$, chuỗi $\sum (\cos n)^n$ **phân kỳ**. Tương tự dùng xấp xỉ $|n - (k + \frac{1}{2})\pi| < \frac{C}{n}$ chứng minh $\sum (\sin n)^n$ cũng **phân kỳ**.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Dấu hiệu đặc trưng | Tiêu chuẩn ưu tiên áp dụng |
|---------------|-------------------|-----------------------------|
| **Chứa giai thừa / lũy thừa** | $n!, (2n)!!, a^n$ | Tiêu chuẩn D'Alembert $\lim \frac{a_{n+1}}{a_n}$ |
| **Lũy thừa bậc $n$** | $u_n^n$ | Tiêu chuẩn căn số Cauchy $\lim \sqrt[n]{a_n}$ |
| **D'Alembert cho giới hạn 1** | Tỉ số $\to 1$ có dạng $1 - R/n$ | Tiêu chuẩn Raabe $R = \lim n(a_n/a_{n+1}-1)$ |
| **Phân thức đa thức** | $P(n)/Q(n)$ | So sánh tương đương với chuỗi Riemann $\frac{1}{n^p}$ |
| **Chứa logarit** | $\frac{1}{n \ln^p n}$ | Tiêu chuẩn Tích phân hoặc Chuỗi Bertrand |
| **Chuỗi đan dấu** | $(-1)^n b_n$ với $b_n \searrow 0$ | Tiêu chuẩn Leibniz (kiểm tra tính đơn điệu) |
| **Chuỗi lượng giác dao động** | $\frac{\sin(nx)}{n^p}, \frac{\cos(nx)}{n^p}$ | Tiêu chuẩn Dirichlet (tổng $\sin$ bị chặn) |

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
| 1 | Kết luận phân kỳ khi $L = 1$ ở D'Alembert | Hiểu nhầm rằng $L = 1$ là phân kỳ | Ghi nhớ: $L = 1$ không cho kết luận; phải dùng Raabe hoặc So sánh |
| 2 | Quên chứng minh đơn điệu trong Leibniz | Chỉ xét $\lim b_n = 0$ | Phải lập đạo hàm $f'(x) < 0$ hoặc xét hiệu $b_{n+1} - b_n < 0$ |
| 3 | Tự ý nhóm số hạng của chuỗi bán hội tụ | Ngộ nhận tính chất kết hợp của tổng hữu hạn | Nhớ Định lý Riemann: Chuỗi bán hội tụ đổi thứ tự sẽ đổi tổng |
| 4 | Nhầm điều kiện hội tụ của chuỗi Bertrand | Nhớ nhầm dấu của $\alpha$ và $\beta$ | Chuỗi $\frac{1}{n^\alpha \ln^\beta n}$ hội tụ khi $\alpha > 1$ hoặc ($\alpha = 1$ và $\beta > 1$) |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Xét tính hội tụ của chuỗi số:
> $$ \sum_{n=1}^\infty \frac{n! \cdot e^n}{n^{n + 1/2}} $$
> 
> **Lời giải**:
> 1. **Xác định số hạng tổng quát**:
>    $$ a_n = \frac{n! e^n}{n^{n + 1/2}} > 0 \quad (\forall n \ge 1) $$
> 
> 2. **Lập tỉ số D'Alembert**:
>    $$ \frac{a_{n+1}}{a_n} = \frac{(n+1)! e^{n+1}}{(n+1)^{n+1 + 1/2}} \cdot \frac{n^{n + 1/2}}{n! e^n} = \frac{(n+1) e \cdot n^{n + 1/2}}{(n+1)^{n + 3/2}} = e \cdot \frac{n^{n + 1/2}}{(n+1)^{n + 1/2}} $$
>    $$ = e \left( \frac{n}{n+1} \right)^{n + 1/2} = e \left( 1 + \frac{1}{n} \right)^{-(n + 1/2)} $$
> 
> 3. **Lấy giới hạn D'Alembert**:
>    $$ \lim_{n \to \infty} \frac{a_{n+1}}{a_n} = e \lim_{n \to \infty} \left( 1 + \frac{1}{n} \right)^{-n} \cdot \left( 1 + \frac{1}{n} \right)^{-1/2} = e \cdot e^{-1} \cdot 1 = 1 $$
>    Vì giới hạn bằng 1, Tiêu chuẩn D'Alembert không đưa ra kết luận.
> 
> 4. **Áp dụng Tiêu chuẩn Raabe bằng khai triển tiệm cận**:
>    - Xét logarit của tỉ số nghịch đảo:
>      $$ \ln\left( \frac{a_n}{a_{n+1}} \right) = (n + 1/2) \ln\left( 1 + \frac{1}{n} \right) - 1 $$
>    - Khai triển Maclaurin của $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} + O(x^4)$ với $x = 1/n$:
>      $$ (n + 1/2) \left( \frac{1}{n} - \frac{1}{2n^2} + \frac{1}{3n^3} + O\left(\frac{1}{n^4}\right) \right) - 1 $$
>      $$ = \left( 1 - \frac{1}{2n} + \frac{1}{3n^2} \right) + \left( \frac{1}{2n} - \frac{1}{4n^2} \right) - 1 + O\left(\frac{1}{n^3}\right) $$
>      $$ = 1 + \left(-\frac{1}{2} + \frac{1}{2}\right)\frac{1}{n} + \left(\frac{1}{3} - \frac{1}{4}\right)\frac{1}{n^2} - 1 + O\left(\frac{1}{n^3}\right) $$
>      $$ = \frac{1}{12 n^2} + O\left(\frac{1}{n^3}\right) $$
>    - Lấy hàm mũ:
>      $$ \frac{a_n}{a_{n+1}} = \exp\left( \frac{1}{12n^2} + O\left(\frac{1}{n^3}\right) \right) = 1 + \frac{1}{12n^2} + O\left(\frac{1}{n^3}\right) $$
> 
> 5. **Tính đại lượng Raabe**:
>    $$ R = \lim_{n \to \infty} n \left( \frac{a_n}{a_{n+1}} - 1 \right) = \lim_{n \to \infty} n \left( \frac{1}{12n^2} + O\left(\frac{1}{n^3}\right) \right) = \lim_{n \to \infty} \left( \frac{1}{12n} \right) = 0 $$
>    Vì $R = 0 < 1$, theo Tiêu chuẩn Raabe-Duhamel, chuỗi số **phân kỳ**.
> 
> **Kết luận**: Chuỗi số đã cho phân kỳ.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Series-Convergence]]
- **Chuyên đề Chuỗi Lũy Thừa**: [[Pattern-GT-Series-Power]]
- **Chuyên đề Hội Tụ Đều**: [[Pattern-GT-Uniform-Convergence]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#4️⃣ CHUỖI SỐ & CHUỖI HÀM (Chuyên sâu - Tách biệt)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
