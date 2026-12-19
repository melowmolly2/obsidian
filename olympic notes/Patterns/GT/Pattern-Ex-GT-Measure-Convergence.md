---
title: "[Pattern-Ex] Hội Tụ Trong Lý Thuyết Đo - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/do-luong
aliases:
  - "[Pattern-Ex] Measure Convergence"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Measure-Convergence]]"
  - "[[Pattern-GT-Measure-Lebesgue]]"
  - "[[Pattern-GT-Uniform-Convergence]]"
priority: advanced
study_status: todo
---

# 🎯 HỘI TỤ TRONG LÝ THUYẾT ĐO - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Bổ đề Fatou / Định lý Hội tụ Bị chặn DCT / Định lý Egorov / Khả tích đều Vitali trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 5 | Bổ đề Fatou và dãy kim nhọn $f_n = n \mathbf{1}_{(0, 1/n)}$ | *(Chưa có PDF: `Giải tích btvn tuần 5.pdf`)* | 7 | ⭐⭐ | | | $\int \liminf \le \liminf \int$ |
| 2 | GT 2026 Tuần 6 | Định lý Hội tụ Bị chặn Lebesgue (DCT) với hàm chặn $g(x) = 1/2$ | *(Chưa có PDF: `Giải tích trên lớp tuần 6 (Fourier).pdf`)* | 8 | ⭐⭐⭐ | | | $\vert f_n(x)\vert \le 1/2 \in L^1$ |
| 3 | Kỷ yếu 2023 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=22\|OTSV2023_Ky_yeu.pdf]] | 22 | ⭐⭐⭐ | | | Định lý Hội tụ Đơn điệu Beppo Levi |
| 4 | Kỷ yếu 2022 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=26\|OTSV2022_Ky_yeu.pdf]] | 26 | ⭐⭐⭐ | | | Định lý Egorov xấp xỉ hội tụ đều trên $X \setminus E$ |
| 5 | Kỷ yếu 2019 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=18\|OTSV2019_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Định lý Lusin làm trơn hàm đo được |
| 6 | Kỷ yếu 2018 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=18\|OTSV2018_Ky_yeu.pdf]] | 18 | ⭐⭐⭐⭐ | | | Tiêu chuẩn Khả tích đều Vitali cho hội tụ $L^1$ |
| 7 | `Tai Lieu Giai Tich.pdf` | Định lý Riesz: Trích dãy con hội tụ hầu khắp nơi từ dãy hội tụ theo độ đo | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=90\|Tai Lieu Giai Tich.pdf]] | 90 | ⭐⭐ | | | Borel-Cantelli lemma |
| 8 | Bài toán kinh điển | Dãy máy chữ Typewriter: Hội tụ theo độ đo nhưng phân kỳ a.e. | Tuyển chọn OLP | - | ⭐⭐⭐ | | | $f_n = \mathbf{1}_{I_n}$ dao động vô hạn |
| 9 | Bài toán kinh điển | Thất bại của Định lý Egorov trên miền có độ đo vô hạn $\mathbb{R}$ | Tuyển chọn OLP | - | ⭐⭐ | | | Dãy khối trượt $\mathbf{1}_{[n, n+1]}$ |
| 10 | Đề thi OLP Nâng cao | Khảo sát tính hội tụ yếu trong $L^2$: Dãy Riemann-Lebesgue $\sin(nx) \rightharpoonup 0$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Hội tụ yếu nhưng $\|\sin(nx)\|_2 \not\to 0$ |
| 11 | Folland | Chuỗi hội tụ nhanh theo độ đo $\implies$ hội tụ hầu khắp nơi | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Berkeley | Định lý Scheffé ($f_n \to f$ h.k.n. và $\/f_n\/_1 \to \/f\/_1 \implies \/f_n - f\/_1 \to 0$) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Folland / Rudin | Quan hệ giữa các chế độ hội tụ trong $L^p$ trên miền hữu hạn vs vô hạn | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Berkeley | Hội tụ theo độ đo trên không gian hữu hạn được metric hóa | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC / Folland | Phản ví dụ $f_n \to 0$ trong $L^p$ nhưng không hội tụ tại bất kỳ điểm nào | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Bổ Đề Fatou & Dãy Kim Nhọn (GT 2026 Tuần 5)
**Đề bài**: Trên $\mathbb{R}$ với độ đo Lebesgue, xét dãy hàm $f_n(x) = n \cdot \mathbf{1}_{(0, 1/n)}(x)$.
1. Tính $\liminf_{n \to \infty} f_n(x)$ và $\int_\mathbb{R} \liminf_{n \to \infty} f_n(x) dx$.
2. Tính $\liminf_{n \to \infty} \int_\mathbb{R} f_n(x) dx$.
3. Kiểm tra tính đúng đắn của Bổ đề Fatou.

> [!hint]- Hướng dẫn
> 1. Với mọi $x \le 0$: $f_n(x) = 0$ với mọi $n \implies \lim_{n \to \infty} f_n(x) = 0$.
>    Với mọi $x > 0$: Luôn tồn tại $N \in \mathbb{N}$ sao cho $1/N < x$. Khi đó với mọi $n > N$, ta có $x \notin (0, 1/n) \implies f_n(x) = 0$.
>    Suy ra $f_n(x) \to 0$ với mọi $x \in \mathbb{R}$.
>    Do đó:
>    $$ \liminf_{n \to \infty} f_n(x) = 0 \implies \int_\mathbb{R} \liminf_{n \to \infty} f_n(x) dx = \int_\mathbb{R} 0 \, dx = 0 $$
> 2. Tính tích phân của từng hàm:
>    $$ \int_\mathbb{R} f_n(x) dx = \int_0^{1/n} n \, dx = n \cdot \frac{1}{n} = 1 \quad (\forall n \ge 1) $$
>    Suy ra:
>    $$ \liminf_{n \to \infty} \int_\mathbb{R} f_n(x) dx = \lim_{n \to \infty} 1 = 1 $$
> 3. So sánh hai vế của Bổ đề Fatou:
>    $$ \int_\mathbb{R} \liminf_{n \to \infty} f_n(x) dx = 0 \le 1 = \liminf_{n \to \infty} \int_\mathbb{R} f_n(x) dx $$
>    Bất đẳng thức ngặt $0 < 1$ xảy ra. Bổ đề Fatou hoàn toàn đúng.
> 4. **Nhận xét**: Dãy $f_n$ không thỏa mãn điều kiện của Định lý Hội tụ Bị chặn DCT vì không tồn tại hàm $g \in L^1$ chặn trên dãy này.
>
---

### Bài 2: Định Lý Hội Tụ Bị Chặn Lebesgue DCT (GT 2026 Tuần 6)
**Đề bài**: Xét dãy hàm $f_n(x) = \frac{n x}{1 + n^2 x^2}$ trên đoạn $[0, 1]$. Tính $\lim_{n \to \infty} \int_0^1 f_n(x) dx$.

> [!hint]- Hướng dẫn
> 1. Khảo sát giới hạn điểm của $f_n(x)$:
>    - Tại $x = 0$: $f_n(0) = 0 \to 0$.
>    - Với $x \in (0, 1]$: $f_n(x) = \frac{n x}{1 + n^2 x^2} \le \frac{n x}{n^2 x^2} = \frac{1}{n x} \to 0$ khi $n \to \infty$.
>    - Do đó $f_n(x) \to 0$ hầu khắp nơi trên $[0, 1]$.
> 2. Tìm hàm chặn trội $g(x) \in L^1([0, 1])$:
>    - Theo bất đẳng thức Cauchy (AM-GM): $1 + n^2 x^2 \ge 2 \sqrt{1 \cdot n^2 x^2} = 2 n x$ với mọi $x \ge 0$.
>    - Suy ra với mọi $x \in [0, 1]$ và mọi $n \ge 1$:
>      $$ |f_n(x)| = \frac{n x}{1 + n^2 x^2} \le \frac{n x}{2 n x} = \frac{1}{2} $$
> 3. Đặt $g(x) = \frac{1}{2}$. Rõ ràng $g(x)$ là hàm khả tích Lebesgue trên $[0, 1]$:
>    $$ \int_0^1 g(x) dx = \int_0^1 \frac{1}{2} dx = \frac{1}{2} < +\infty $$
> 4. Áp dụng Định lý Hội tụ Bị chặn Lebesgue (DCT):
>    $$ \lim_{n \to \infty} \int_0^1 f_n(x) dx = \int_0^1 \lim_{n \to \infty} f_n(x) dx = \int_0^1 0 \, dx = 0 $$
> 5. **Kết luận**: Giới hạn bằng $0$.
>
---

### Bài 3: Định Lý Hội Tụ Đơn Điệu Beppo Levi (Kỷ yếu 2023 GT Bảng A C3)
**Đề bài**: Cho $f_n(x) = \sum_{k=1}^n \frac{x^k}{k^2}$ trên đoạn $[0, 1]$. Chứng minh rằng $\int_0^1 \left( \sum_{k=1}^\infty \frac{x^k}{k^2} \right) dx = \sum_{k=1}^\infty \frac{1}{k^2(k + 1)}$.

> [!hint]- Hướng dẫn
> 1. Đặt $u_k(x) = \frac{x^k}{k^2} \ge 0$ trên $[0, 1]$.
> 2. Dãy tổng riêng $f_n(x) = \sum_{k=1}^n u_k(x)$ là dãy hàm không âm và đơn điệu tăng theo $n$:
>    $$ 0 \le f_1(x) \le f_2(x) \le \dots \le f_n(x) \le \dots $$
> 3. Giới hạn điểm của dãy là hàm tổng chuỗi $f(x) = \sum_{k=1}^\infty \frac{x^k}{k^2}$.
> 4. Theo Định lý Hội tụ Đơn điệu Beppo Levi, ta được phép hoán đổi thứ tự giữa tích phân và chuỗi vô hạn:
>    $$ \int_0^1 f(x) dx = \lim_{n \to \infty} \int_0^1 f_n(x) dx = \sum_{k=1}^\infty \int_0^1 \frac{x^k}{k^2} dx $$
> 5. Tính tích phân từng số hạng:
>    $$ \int_0^1 \frac{x^k}{k^2} dx = \frac{1}{k^2} \left[ \frac{x^{k+1}}{k + 1} \right]_0^1 = \frac{1}{k^2 (k + 1)} $$
> 6. Do đó:
>    $$ \int_0^1 \left( \sum_{k=1}^\infty \frac{x^k}{k^2} \right) dx = \sum_{k=1}^\infty \frac{1}{k^2(k + 1)} $$
> 7. **Kết luận**: Đẳng thức được chứng minh hoàn tất.
>
---

### Bài 4: Áp Dụng Định Lý Egorov (Kỷ yếu 2022 GT Bảng B C2)
**Đề bài**: Cho dãy hàm đo được $f_n \to f$ a.e. trên không gian đo có $\mu(X) < +\infty$. Giả sử tồn tại $p > 1$ sao cho $\sup_n \int_X |f_n|^p d\mu < +\infty$. Chứng minh $f_n \xrightarrow{L^1} f$.

> [!hint]- Hướng dẫn
> 1. Đặt $M = \sup_n \|f_n\|_p < +\infty$. Theo Bổ đề Fatou, $\|f\|_p \le M < +\infty$.
> 2. Theo Định lý Egorov: Với mọi $\varepsilon > 0$, tồn tại tập đo được $E \subset X$ sao cho $\mu(E) < \delta$ (với $\delta$ chọn sau) và $f_n \rightrightarrows f$ đều trên $X \setminus E$.
> 3. Phân tách tích phân sai số:
>    $$ \int_X |f_n - f| d\mu = \int_{X \setminus E} |f_n - f| d\mu + \int_E |f_n - f| d\mu $$
> 4. Đánh giá phần trên $X \setminus E$: Do hội tụ đều, với $n$ đủ lớn ta có $|f_n(x) - f(x)| < \frac{\varepsilon}{2\mu(X)}$, suy ra:
>    $$ \int_{X \setminus E} |f_n - f| d\mu < \frac{\varepsilon}{2} $$
> 5. Đánh giá phần trên $E$ bằng BĐT Hölder với số mũ $p$ và $q = \frac{p}{p - 1}$:
>    $$ \int_E |f_n - f| d\mu \le \left( \int_E |f_n - f|^p d\mu \right)^{1/p} \left( \int_E 1^q d\mu \right)^{1/q} \le (\|f_n\|_p + \|f\|_p) \mu(E)^{1/q} \le 2M \mu(E)^{1/q} $$
> 6. Chọn $\delta > 0$ sao cho $2M \delta^{1/q} < \frac{\varepsilon}{2}$.
> 7. Khi đó với $n$ đủ lớn: $\int_X |f_n - f| d\mu < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$.
> 8. **Kết luận**: $f_n \xrightarrow{L^1} f$.
>
---

### Bài 5: Định Lý Lusin Làm Trơn Hàm Đo Được (Kỷ yếu 2019 GT Bảng A C3)
**Đề bài**: Cho $f: [0, 1] \to \mathbb{R}$ là hàm đo được Lebesgue. Chứng minh rằng tồn tại dãy hàm liên tục $g_n \in C([0, 1])$ sao cho $g_n \xrightarrow{\text{a.e.}} f$.

> [!hint]- Hướng dẫn
> 1. Theo Định lý Lusin: Với mỗi số nguyên dương $n \ge 1$, ứng với $\varepsilon_n = \frac{1}{2^n}$, tồn tại hàm liên tục $g_n: [0, 1] \to \mathbb{R}$ sao cho:
>    $$ m(E_n) < \frac{1}{2^n} \qquad \text{với } E_n = \{x \in [0, 1] : g_n(x) \neq f(x)\} $$
> 2. Xét tổng độ đo của các tập sai khác:
>    $$ \sum_{n=1}^\infty m(E_n) < \sum_{n=1}^\infty \frac{1}{2^n} = 1 < +\infty $$
> 3. Áp dụng Bổ đề Borel-Cantelli thứ nhất:
>    $$ m\left( \limsup_{n \to \infty} E_n \right) = m\left( \bigcap_{k=1}^\infty \bigcup_{n=k}^\infty E_n \right) = 0 $$
> 4. Với mọi $x \notin \limsup E_n$, tồn tại chỉ số $k_x$ sao cho $x \notin E_n$ với mọi $n \ge k_x$.
>    Nghĩa là $g_n(x) = f(x)$ với mọi $n \ge k_x$, kéo theo $\lim_{n \to \infty} g_n(x) = f(x)$.
> 5. Vì tập ngoại lệ có độ đo bằng 0, ta có $g_n \xrightarrow{\text{a.e.}} f$.
> 6. **Kết luận**: Mọi hàm đo được đều là giới hạn hầu khắp nơi của một dãy hàm liên tục.
>
---

### Bài 6: Tiêu Chuẩn Khả Tích Đều Vitali (Kỷ yếu 2018 GT Bảng B C3)
**Đề bài**: Cho dãy hàm $f_n(x) = n \mathbf{1}_{(0, 1/n)}(x)$ trên $[0, 1]$.
1. Chứng minh dãy $\{f_n\}$ không khả tích đều.
2. Dùng Định lý Vitali giải thích tại sao $f_n$ không hội tụ trong $L^1([0, 1])$.

> [!hint]- Hướng dẫn
> 1. **Kiểm tra tính khả tích đều**:
>    - Ta xét tập đo được $E_n = (0, 1/n)$.
>    - Độ đo của $E_n$ là $m(E_n) = \frac{1}{n} \to 0$ khi $n \to \infty$.
>    - Tính tích phân trên tập $E_n$:
>      $$ \int_{E_n} |f_n(x)| dx = \int_0^{1/n} n \, dx = 1 $$
>    - Giả sử dãy khả tích đều, thì với $\varepsilon = 1/2$, phải tồn tại $\delta > 0$ sao cho với mọi tập $E$ có $m(E) < \delta$, ta có $\sup_n \int_E |f_n| < 1/2$.
>    - Tuy nhiên, chọn $n$ đủ lớn sao cho $m(E_n) = 1/n < \delta$, ta luôn có $\int_{E_n} |f_n| = 1 > 1/2$ (mâu thuẫn!).
>    - Vậy $\{f_n\}$ **không khả tích đều**.
> 2. **Áp dụng Định lý Vitali**:
>    - Dãy $f_n \to 0$ a.e. nên $f_n \xrightarrow{m} 0$ theo độ đo.
>    - Nhưng theo Định lý Vitali, trên không gian đo hữu hạn, $f_n \xrightarrow{L^1} 0$ khi và chỉ khi $f_n \xrightarrow{m} 0$ VÀ $\{f_n\}$ khả tích đều.
>    - Do tính khả tích đều bị vi phạm, dãy $f_n$ **không thể hội tụ** về $0$ trong chuẩn $L^1$.
> 3. **Kết luận**: Khả tích đều là điều kiện thiết yếu cho hội tụ $L^1$.
>
---

### Bài 7: Định Lý Riesz Về Dãy Con Hội Tụ a.e. (`Tai Lieu Giai Tich.pdf`)
**Đề bài**: Giả sử $f_n \xrightarrow{\mu} f$. Chứng minh rằng tồn tại dãy con $(f_{n_k})$ sao cho $f_{n_k} \xrightarrow{\text{a.e.}} f$.

> [!hint]- Hướng dẫn
> 1. Vì $f_n \xrightarrow{\mu} f$, với mỗi $k \ge 1$, ta có $\lim_{n \to \infty} \mu(\{|f_n - f| > 2^{-k}\}) = 0$.
> 2. Ta chọn dãy chỉ số tăng ngặt $n_1 < n_2 < \dots < n_k < \dots$ sao cho:
>    $$ \mu\left(\left\{x \in X : |f_{n_k}(x) - f(x)| > \frac{1}{2^k}\right\}\right) < \frac{1}{2^k} $$
> 3. Đặt $A_k = \left\{x \in X : |f_{n_k}(x) - f(x)| > \frac{1}{2^k}\right\}$. Ta có $\sum_{k=1}^\infty \mu(A_k) < \sum_{k=1}^\infty \frac{1}{2^k} = 1 < +\infty$.
> 4. Theo Bổ đề Borel-Cantelli, tập $A = \limsup_{k \to \infty} A_k$ có độ đo $\mu(A) = 0$.
> 5. Với mọi $x \notin A$, tồn tại $K$ sao cho với mọi $k \ge K$, $x \notin A_k \implies |f_{n_k}(x) - f(x)| \le \frac{1}{2^k}$.
> 6. Cho $k \to \infty$, ta được $\lim_{k \to \infty} f_{n_k}(x) = f(x)$.
> 7. **Kết luận**: Dãy con $f_{n_k}$ hội tụ a.e. về $f$.
>
---

### Bài 8: Khảo Sát Dãy Máy Chữ Typewriter (Tuyển tập OLP)
**Đề bài**: Cho $f_n$ là dãy máy chữ trên $[0, 1]$. Chứng minh rằng với mọi dãy con $(f_{n_k})$, tồn tại một dãy con con $(f_{n_{k_j}})$ hội tụ a.e. về 0.

> [!hint]- Hướng dẫn
> 1. Ta đã biết $f_n \xrightarrow{m} 0$ theo độ đo.
> 2. Với mọi dãy con $(f_{n_k})$, dãy con này vẫn hội tụ theo độ đo về 0: $f_{n_k} \xrightarrow{m} 0$.
> 3. Áp dụng Định lý Riesz (Bài 7) cho dãy con $(f_{n_k})$: Luôn trích được một dãy con con $(f_{n_{k_j}})$ sao cho $f_{n_{k_j}} \xrightarrow{\text{a.e.}} 0$.
> 4. **Nhận xét sâu sắc**: Một dãy hàm có thể không hội tụ a.e., nhưng mọi dãy con của nó đều chứa một dãy con con hội tụ a.e. khi và chỉ khi dãy đó hội tụ theo độ đo!
>
---

### Bài 9: Thất Bại Của Định Lý Egorov Trên Miền Vô Hạn (Tuyển tập OLP)
**Đề bài**: Xét $f_n(x) = \mathbf{1}_{[n, n+1]}(x)$ trên $\mathbb{R}$. Chứng minh rằng không tồn tại tập $E \subset \mathbb{R}$ có $m(E) < 1$ sao cho $f_n \rightrightarrows 0$ trên $\mathbb{R} \setminus E$.

> [!hint]- Hướng dẫn
> 1. Với mọi $x \in \mathbb{R}$, chọn $N > x \implies f_n(x) = 0$ với mọi $n \ge N$. Do đó $f_n(x) \to 0$ tại mọi điểm $x \in \mathbb{R}$.
> 2. Giả sử phản chứng tồn tại tập $E \subset \mathbb{R}$ với $m(E) < 1$ sao cho $f_n \rightrightarrows 0$ trên $\mathbb{R} \setminus E$.
> 3. Khi đó tồn tại $n_0$ sao cho với mọi $n \ge n_0$:
>    $$ \sup_{x \in \mathbb{R} \setminus E} |f_n(x)| < \frac{1}{2} $$
> 4. Điều này đòi hỏi với mọi $x \in [n, n+1] \setminus E$, ta phải có $f_n(x) < 1/2$.
>    Nhưng trên $[n, n+1]$, $f_n(x) = 1$. Do đó $[n, n+1] \setminus E = \emptyset$, tức là $[n, n+1] \subset E$.
> 5. Suy ra $m(E) \ge m([n, n+1]) = 1$. Điều này mâu thuẫn trực tiếp với giả thiết $m(E) < 1$!
> 6. **Kết luận**: Định lý Egorov không áp dụng được trên miền có độ đo vô hạn.
>
---

### Bài 10: Hội Tụ Yếu Dãy Riemann-Lebesgue (Đề thi OLP Nâng cao)
**Đề bài**: Xét dãy hàm $f_n(x) = \sin(nx)$ trên đoạn $[-\pi, \pi]$.
1. Chứng minh $f_n \rightharpoonup 0$ yếu trong $L^2([-\pi, \pi])$.
2. Chứng minh $f_n$ không hội tụ mạnh trong $L^2([-\pi, \pi])$.

> [!hint]- Hướng dẫn
> 1. **Chứng minh hội tụ yếu**:
>    - Theo định nghĩa, ta cần chứng minh với mọi $g \in L^2([-\pi, \pi])$: $\lim_{n \to \infty} \int_{-\pi}^\pi f_n(x) g(x) dx = 0$.
>    - Biểu thức tích phân chính là hệ số Fourier của hàm $g$:
>      $$ \int_{-\pi}^\pi g(x) \sin(nx) dx = \pi b_n(g) $$
>    - Theo Bổ đề Riemann-Lebesgue (hoặc Bất đẳng thức Bessel $\sum b_n^2 \le \frac{1}{\pi} \|g\|_2^2 < +\infty$), ta luôn có $\lim_{n \to \infty} b_n(g) = 0$.
>    - Vậy $f_n \rightharpoonup 0$ yếu trong $L^2$.
> 2. **Chứng minh không hội tụ mạnh**:
>    - Tính chuẩn $L^2$ của $f_n - 0$:
>      $$ \|f_n - 0\|_2^2 = \int_{-\pi}^\pi \sin^2(nx) dx = \int_{-\pi}^\pi \frac{1 - \cos(2nx)}{2} dx = \pi \neq 0 $$
>    - Vì $\|f_n\|_2 = \sqrt{\pi} \not\to 0$, dãy $f_n$ không hội tụ mạnh về $0$ trong $L^2$.
> 3. **Kết luận**: Dãy $f_n$ hội tụ yếu nhưng không hội tụ mạnh.
>
---

## 2B. BÀI TẬP MỞ RỘNG (FOLLAND, RUDIN, BERKELEY & IMC)

### Bài 11 (⭐⭐⭐ — Folland): Chuỗi hội tụ nhanh theo độ đo $\implies$ hội tụ hầu khắp nơi
**Đề bài**: Cho dãy hàm đo được $\{f_n\}$ trên $(X, \mu)$ sao cho với mọi $\varepsilon > 0$, $\sum_{n=1}^\infty \mu(\{|f_n - f| \ge \varepsilon\}) < \infty$. Chứng minh $f_n \to f$ hầu khắp nơi.

> [!hint]- Hướng dẫn
> 1. Với mỗi $k \in \mathbb{Z}_{>0}$, đặt $A_{n, k} = \{x : |f_n(x) - f(x)| \ge 1/k\}$.
> 2. Vì $\sum_{n=1}^\infty \mu(A_{n, k}) < \infty$, theo Bổ đề Borel–Cantelli 1, tập $E_k = \limsup_{n\to\infty} A_{n, k}$ có $\mu(E_k) = 0$.
> 3. Tập các điểm mà $f_n(x) \not\to f(x)$ chính là $E = \bigcup_{k=1}^\infty E_k$. Vì là hợp đếm được các tập độ đo $0$, $\mu(E) = 0 \implies f_n \to f$ h.k.n.

### Bài 12 (⭐⭐⭐ — Berkeley): Định lý Scheffé ($f_n \to f$ h.k.n. và $\|f_n\|_1 \to \|f\|_1 \implies \|f_n - f\|_1 \to 0$)
**Đề bài**: Cho $f_n, f \in L^1(X, \mu)$ thỏa mãn $f_n \to f$ hầu khắp nơi và $\lim_{n \to \infty} \int_X |f_n|\,d\mu = \int_X |f|\,d\mu$. Chứng minh $\lim_{n \to \infty} \int_X |f_n - f|\,d\mu = 0$.

> [!hint]- Hướng dẫn
> 1. Xét hàm không âm $g_n = |f_n| + |f| - |f_n - f| \ge 0$ (theo BĐT tam giác).
> 2. Ta có $g_n \to 2|f|$ h.k.n. Áp dụng Bổ đề Fatou cho $g_n \ge 0$:
> $$2\int |f| \le \liminf_{n\to\infty} \int (|f_n| + |f| - |f_n - f|) = 2\int |f| - \limsup_{n\to\infty} \int |f_n - f|.$$
> 3. Suy ra $\limsup_{n\to\infty} \int |f_n - f| \le 0 \implies \|f_n - f\|_{L^1} \to 0$.

### Bài 13 (⭐⭐⭐⭐ — Folland / Rudin): Quan hệ giữa các chế độ hội tụ trong $L^p$ trên miền hữu hạn vs vô hạn
**Đề bài**: (a) Nếu $\mu(X) < \infty$ và $1 \le p < q \le \infty$, chứng minh $L^q(X) \subseteq L^p(X)$ và hội tụ trong $L^q \implies$ hội tụ trong $L^p$. (b) Chứng minh trên $\mathbb{R}$ (độ đo vô hạn), không có bao hàm nào giữa $L^1(\mathbb{R})$ và $L^2(\mathbb{R})$.

> [!hint]- Hướng dẫn
> 1. (a) Áp dụng BĐT Hölder cho $|f|^p \cdot 1$ với cặp số mũ liên hợp $r = \frac{q}{p} > 1$ và $r' = \frac{q}{q-p}$:
> $$\int_X |f|^p\,d\mu \le \left(\int_X |f|^q\,d\mu\right)^{p/q} \mu(X)^{1 - p/q} \implies \|f\|_p \le \mu(X)^{\frac{1}{p} - \frac{1}{q}} \|f\|_q.$$
> 2. (b) Trên $\mathbb{R}$: hàm $f(x) = \frac{1}{\sqrt{x}}\mathbf{1}_{(0, 1)}(x)$ thuộc $L^1(\mathbb{R}) \setminus L^2(\mathbb{R})$; ngược lại hàm $g(x) = \frac{1}{x}\mathbf{1}_{[1, \infty)}(x)$ thuộc $L^2(\mathbb{R}) \setminus L^1(\mathbb{R})$.

### Bài 14 (⭐⭐⭐⭐ — Berkeley): Hội tụ theo độ đo trên không gian hữu hạn được metric hóa
**Đề bài**: Cho $\mu(X) < \infty$. Định nghĩa $d(f, g) = \int_X \frac{|f - g|}{1 + |f - g|}\,d\mu$. Chứng minh $f_n \to f$ theo độ đo khi và chỉ khi $d(f_n, f) \to 0$.

> [!hint]- Hướng dẫn
> 1. ($\Rightarrow$) Với mọi $\varepsilon > 0$, tách miền tích phân thành $A_n = \{|f_n - f| \ge \varepsilon\}$ và $X \setminus A_n$:
> $$d(f_n, f) \le \int_{A_n} 1\,d\mu + \int_{X \setminus A_n} \frac{\varepsilon}{1+\varepsilon}\,d\mu \le \mu(A_n) + \varepsilon\mu(X).$$
> Vì $\mu(A_n) \to 0$, $\limsup d(f_n, f) \le \varepsilon\mu(X)$. Cho $\varepsilon \to 0^+$ được $d(f_n, f) \to 0$.
> 2. ($\Leftarrow$) Ngược lại, trên $A_n$ ta có $\frac{|f_n-f|}{1+|f_n-f|} \ge \frac{\varepsilon}{1+\varepsilon}$ (vì $t \mapsto \frac{t}{1+t}$ tăng), nên $\frac{\varepsilon}{1+\varepsilon}\mu(A_n) \le d(f_n, f) \to 0 \implies \mu(A_n) \to 0$.

### Bài 15 (⭐⭐⭐⭐ — IMC / Folland): Phản ví dụ $f_n \to 0$ trong $L^p$ nhưng không hội tụ tại bất kỳ điểm nào
**Đề bài**: Xây dựng dãy hàm $\{f_n\}$ trên $[0, 1]$ sao cho $\|f_n\|_{L^p} \to 0$ với mọi $1 \le p < \infty$, nhưng dãy $\{f_n(x)\}$ **phân kỳ tại mọi $x \in [0, 1]$**.

> [!hint]- Hướng dẫn
> 1. Xét **dãy máy chữ (typewriter sequence)**: với mỗi $k \ge 0$ và $0 \le j < 2^k$, đặt $n = 2^k + j$ và $f_n = \mathbf{1}_{[j/2^k, (j+1)/2^k]}$.
> 2. Ta có $\|f_n\|_{L^p}^p = \frac{1}{2^k} \to 0$ khi $n \to \infty$, nên $f_n \to 0$ trong mọi $L^p$ ($p < \infty$).
> 3. Với mọi $x \in [0, 1]$, ở mỗi tầng $k$ có đúng 1 đoạn chứa $x$ (cho $f_n(x) = 1$) và ít nhất 1 đoạn không chứa $x$ (khi $k \ge 1$, cho $f_m(x) = 0$). Vậy $\liminf f_n(x) = 0 < 1 = \limsup f_n(x)$ tại mọi $x \in [0, 1]$!

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ lý thuyết cốt lõi | Kỹ năng biến đổi mấu chốt |
|---------------|---------------------------|----------------------------|
| **Khảo sát $\lim \int f_n$ khi có chặn trội** | Định lý Hội tụ Bị chặn DCT | Tìm hàm $g \in L^1$ chặn trên $\vert f_n\vert \le g$ bằng AM-GM |
| **Khảo sát $\lim \int f_n$ khi dãy đơn điệu** | Định lý Beppo Levi (MCT) | Kiểm tra tính không âm và tăng ngặt/không giảm |
| **Đánh giá cận dưới tích phân** | Bổ đề Fatou | Khảo sát $\int \liminf \le \liminf \int$ |
| **Xấp xỉ hội tụ đều trên tập con lớn** | Định lý Egorov | Bỏ qua tập $E$ có $\mu(E) < \varepsilon$, dùng $\mu(X) < \infty$ |
| **Làm trơn hàm đo được thành liên tục** | Định lý Lusin | Kết hợp với Bổ đề Borel-Cantelli để trích dãy |
| **Xét tính hội tụ $L^1$ không có hàm chặn** | Định lý Khả tích đều Vitali | Kiểm tra $\sup_n \int_E \vert f_n\vert \to 0$ khi $\mu(E) \to 0$ |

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
| 1 | Áp dụng DCT khi đỉnh nhọn tiến ra vô cùng | Hàm chặn $\sup f_n$ có tích phân phân kỳ | Dùng Định lý Vitali hoặc đổi biến số trước khi qua giới hạn |
| 2 | Quên điều kiện đo hữu hạn trong Egorov | Bỏ qua giả thiết $\mu(X) < +\infty$ | Kiểm tra không gian đo trước khi phát biểu tập $E$ |
| 3 | Đồng nhất hội tụ yếu với hội tụ mạnh | Nghĩ rằng $\int f_n g \to 0 \implies \|f_n\| \to 0$ | Nhớ phản ví dụ dao động nhanh Riemann-Lebesgue $\sin(nx)$ |
| 4 | Nhầm chiều bất đẳng thức Fatou | Viết $\liminf \int \le \int \liminf$ | Ghi nhớ: Tích phân của giới hạn dưới $\le$ giới hạn dưới của tích phân |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $(X, \Sigma, \mu)$ là không gian đo với $\mu(X) < +\infty$. Cho dãy hàm khả tích $f_n \in L^1(X, \mu)$ thỏa mãn $f_n \xrightarrow{\text{a.e.}} f$ và $\lim_{n \to \infty} \int_X |f_n| d\mu = \int_X |f| d\mu < +\infty$. Chứng minh rằng:
> $$ \lim_{n \to \infty} \int_X |f_n - f| d\mu = 0 $$
> (tức là $f_n \xrightarrow{L^1} f$ theo nghĩa mạnh).
> 
> **Lời giải**:
> 1. **Thiết lập hàm chặn phụ thuộc chỉ số $n$**:
>    - Áp dụng bất đẳng thức tam giác cho giá trị tuyệt đối:
>      $$ |f_n(x) - f(x)| \le |f_n(x)| + |f(x)| $$
>    - Chuyển vế để tạo thành dãy hàm không âm:
>      $$ g_n(x) = |f_n(x)| + |f(x)| - |f_n(x) - f(x)| \ge 0 \quad (\forall x \in X, n \ge 1) $$
> 
> 2. **Xác định giới hạn hầu khắp nơi của $g_n(x)$**:
>    - Theo giả thiết $f_n(x) \to f(x)$ a.e., ta có $|f_n(x) - f(x)| \to 0$ a.e. và $|f_n(x)| \to |f(x)|$ a.e.
>    - Do đó:
>      $$ \lim_{n \to \infty} g_n(x) = |f(x)| + |f(x)| - 0 = 2|f(x)| \quad (\text{a.e. trên } X) $$
> 
> 3. **Áp dụng Bổ đề Fatou cho dãy không âm $g_n$**:
>    - Vì $g_n(x) \ge 0$, áp dụng Bổ đề Fatou:
>      $$ \int_X \liminf_{n \to \infty} g_n(x) d\mu \le \liminf_{n \to \infty} \int_X g_n(x) d\mu $$
>    - Vế trái:
>      $$ \int_X 2|f(x)| d\mu = 2 \int_X |f| d\mu $$
>    - Vế phải:
>      $$ \int_X g_n d\mu = \int_X |f_n| d\mu + \int_X |f| d\mu - \int_X |f_n - f| d\mu $$
>      $$ \liminf_{n \to \infty} \int_X g_n d\mu = \lim_{n \to \infty} \int_X |f_n| d\mu + \int_X |f| d\mu - \limsup_{n \to \infty} \int_X |f_n - f| d\mu $$
>    - Sử dụng giả thiết $\lim_{n \to \infty} \int_X |f_n| d\mu = \int_X |f| d\mu$:
>      $$ \liminf_{n \to \infty} \int_X g_n d\mu = 2 \int_X |f| d\mu - \limsup_{n \to \infty} \int_X |f_n - f| d\mu $$
> 
> 4. **Khử số hạng và kết luận**:
>    - Thay vào bất đẳng thức Fatou:
>      $$ 2 \int_X |f| d\mu \le 2 \int_X |f| d\mu - \limsup_{n \to \infty} \int_X |f_n - f| d\mu $$
>    - Vì $\int_X |f| d\mu < +\infty$, trừ $2 \int_X |f| d\mu$ ở cả hai vế:
>      $$ 0 \le - \limsup_{n \to \infty} \int_X |f_n - f| d\mu \iff \limsup_{n \to \infty} \int_X |f_n - f| d\mu \le 0 $$
>    - Mặt khác, hiển nhiên $\int_X |f_n - f| d\mu \ge 0$, do đó:
>      $$ 0 \le \liminf_{n \to \infty} \int_X |f_n - f| d\mu \le \limsup_{n \to \infty} \int_X |f_n - f| d\mu \le 0 $$
>    - Suy ra giới hạn tồn tại và bằng 0:
>      $$ \lim_{n \to \infty} \int_X |f_n - f| d\mu = 0 $$
> 
> **Kết luận**: Định lý Scheffé được chứng minh hoàn tất, $f_n \xrightarrow{L^1} f$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Measure-Convergence]]
- **Chuyên đề Độ đo & Tích phân Lebesgue**: [[Pattern-GT-Measure-Lebesgue]]
- **Chuyên đề Hội tụ đều**: [[Pattern-GT-Uniform-Convergence]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]
