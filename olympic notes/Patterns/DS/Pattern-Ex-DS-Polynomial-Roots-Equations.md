---
title: "[Pattern-Ex] Nghiệm Đa Thức, Bất Khả Quy & Phương Trình Đa Thức - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/da-thuc
aliases:
  - "[Pattern-Ex] Nghiệm đa thức và phương trình đa thức"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Polynomial-Roots-Equations]]"
  - "[[Pattern-DS-Complex-Numbers]]"
---

# 🎯 NGHIỆM ĐA THỨC, BẤT KHẢ QUY & PHƯƠNG TRÌNH ĐA THỨC - BÀI TẬP & GỢI Ý GIẢI

> **Cách dùng**: Tự chọn vũ khí trước khi nháp: Vieta/Newton, đồng dư $\mathbb{Z}[x]$, Rolle đạo hàm logarit, hay quỹ đạo nghiệm trên $\mathbb{C}$.
> **Mục tiêu**: Giải trọn vẹn các bài đa thức tuần 4, tuần 6 khóa 2026 và đề chính thức OLP 2013, 2022, 2023.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | OLP 2023 ĐS A.3 | $x^4 - 2x^3 - 1 = (x-\alpha)(x-\beta)(x-\gamma)(x-\delta)$: nghiệm phân biệt, $\alpha^3,\dots$ phân biệt, tính $\sum \alpha^3$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=6\|OTSV2023_Ky_yeu.pdf]] | 6 | ⭐⭐ | | | $\gcd(P, P')=1$ + Newton sums |
| 2 | DS 2026 Tuần 4 (Bài 2) | $P, Q$ monic bậc 2026, $P(x)=Q(x)$ vô nghiệm thực $\implies P(x+1)=Q(x-1)$ có nghiệm thực | [[olympic notes/2026/pdf_sources/Đại số tuần 4 (Đa thức).pdf#page=1\|Đại số tuần 4 (Đa thức).pdf]] | 1 | ⭐⭐ | | | Kiểm tra bậc lẻ của $P(x+1)-Q(x-1)$ |
| 3 | DS 2026 Tuần 4 (Bài 4) | $P \in \mathbb{Z}[x]$, $\vert P(2021)\vert = \vert P(2025)\vert = 1 \implies P$ không có nghiệm nguyên | [[olympic notes/2026/pdf_sources/Đại số tuần 4 (Đa thức).pdf#page=1\|Đại số tuần 4 (Đa thức).pdf]] | 1 | ⭐⭐ | | | Dùng $(m - 2021) \mid 1$ và $(m - 2025) \mid 1$ |
| 4 | DS 2026 Tuần 4 (Bài 6) | Tìm mọi $P \in \mathbb{C}[x]$ thỏa $x P(x - 1) = (x - 2025) P(x)$ | [[olympic notes/2026/pdf_sources/Đại số tuần 4 (Đa thức).pdf#page=1\|Đại số tuần 4 (Đa thức).pdf]] | 1 | ⭐⭐ | | | Thế $x = 0, 1, \dots, 2024$ đọc nghiệm |
| 5 | DS 2026 Tuần 4 (Bài 7) | Tìm mọi $P, Q \in \mathbb{R}[x]$ thỏa $P(x)Q(x+1) - P(x+1)Q(x) = 1$ | [[olympic notes/2026/pdf_sources/Đại số tuần 4 (Đa thức).pdf#page=1\|Đại số tuần 4 (Đa thức).pdf]] | 1 | ⭐⭐⭐⭐ | | | Khử bậc cao nhất giữ bất biến định thức |
| 6 | DS 2026 Tuần 4 (Bài 8) | Tìm mọi $n \in \mathbb{N}$ để tồn tại $P$ bậc $n$ và $Q$ sao cho $P(x^2 + x + 1) = P(x) Q(x)$ | [[olympic notes/2026/pdf_sources/Đại số tuần 4 (Đa thức).pdf#page=1\|Đại số tuần 4 (Đa thức).pdf]] | 1 | ⭐⭐⭐ | | | Quỹ đạo nghiệm của $x^2 + x + 1$ ($n$ chẵn!) |
| 7 | DS 2026 Tuần 6 (Bài 1) | $P(ax + b) + P(cx + d) = P(x) \implies P$ có ít nhất 1 nghiệm thực | [[olympic notes/2026/pdf_sources/Đại số tuần 6 (Đa thức).pdf#page=1\|Đại số tuần 6 (Đa thức).pdf]] | 1 | ⭐⭐⭐ | | | Phản chứng bậc chẵn + cực tiểu dương $m$ |
| 8 | DS 2026 Tuần 6 (Bài 9) | $a_i > 0 \implies P(x) = x^n - a_1 x^{n-1} - \dots - a_n$ có duy nhất 1 nghiệm dương | [[olympic notes/2026/pdf_sources/Đại số tuần 6 (Đa thức).pdf#page=1\|Đại số tuần 6 (Đa thức).pdf]] | 1 | ⭐⭐ | | | Chia cho $x^n$ xét đơn điệu / Descartes |
| 9 | OLP 2013 ĐS (Đề xuất 75) | $P$ bậc $n$ toàn nghiệm thực $\implies (n - 1)(P'(x))^2 \ge n P(x) P''(x)$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2013_Ky_yeu.pdf#page=1\|OTSV2013_Ky_yeu.pdf]] | 1 | ⭐⭐⭐ | | | Đạo hàm logarit + Cauchy-Schwarz |
| 10 | OLP 2022 ĐS A.3 | $P \in \mathbb{Z}[x]$ có nghiệm hữu tỉ $\alpha = \frac{2021}{2023}$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=20\|OTSV2022_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | Đồng dư $(2023x - 2021) \mid P(x)$ trong $\mathbb{Z}[x]$ |

---

## 2. ĐỀ BÀI ĐẦY ĐỦ & GỢI Ý GIẢI CHI TIẾT

### Bài 1 (OLP 2023 ĐS A.3)
**Đề bài**: Cho $\alpha, \beta, \gamma, \delta$ là các số phức thỏa mãn đa thức $x^4 - 2x^3 - 1$ bằng $(x - \alpha)(x - \beta)(x - \gamma)(x - \delta)$.
- **(a)** Chứng minh rằng các số $\alpha, \beta, \gamma, \delta$ đôi một khác nhau.
- **(b)** Chứng minh rằng các số $\alpha^3, \beta^3, \gamma^3, \delta^3$ cũng đôi một khác nhau.
- **(c)** Tính giá trị của biểu thức $\alpha^3 + \beta^3 + \gamma^3 + \delta^3$.

> [!hint]- Hướng dẫn
> - **(a)**: $P'(x) = 4x^3 - 6x^2 = 2x^2(2x - 3)$ có nghiệm $x = 0$ và $x = \frac{3}{2}$. Kiểm tra $P(0) = -1 \ne 0$ và $P\left(\frac{3}{2}\right) = -\frac{43}{16} \ne 0 \implies \gcd(P, P') = 1 \implies$ 4 nghiệm đôi một khác nhau.
> - **(b)**: Giả sử $\alpha^3 = \beta^3$ với $\alpha \ne \beta$. Từ phương trình gốc $\alpha^4 - 2\alpha^3 = 1 \iff \alpha^3(\alpha - 2) = 1$, và tương tự $\beta^3(\beta - 2) = 1$. Vì $\alpha^3 = \beta^3 \ne 0$ suy ra $\alpha - 2 = \beta - 2 \implies \alpha = \beta$, mâu thuẫn.
> - **(c)**: Theo Vieta: $e_1 = 2, e_2 = 0, e_3 = 0, e_4 = -1$. Dùng Newton: $S_1 = e_1 = 2$, $S_2 = e_1 S_1 - 2e_2 = 4$, $S_3 = e_1 S_2 - e_2 S_1 + 3e_3 = 8$.
>
---

### Bài 2 (DS 2026 Tuần 4 — Bài 2)
**Đề bài**: Cho $P(x), Q(x)$ là các đa thức với các hệ số thực, có bậc bằng $2026$, trong đó hệ số của $x^{2026}$ trong hai đa thức $P(x), Q(x)$ đều bằng $1$. Giả sử phương trình $P(x) = Q(x)$ không có nghiệm thực. Chứng minh rằng phương trình $P(x + 1) = Q(x - 1)$ có ít nhất một nghiệm thực.

> [!hint]- Hướng dẫn
> 1. Viết $P(x) = x^{2026} + a x^{2025} + \dots$ và $Q(x) = x^{2026} + b x^{2025} + \dots$.
> 2. Xét $H(x) = P(x) - Q(x) = (a - b) x^{2025} + \dots$. Vì $H(x) = 0$ **không có nghiệm thực**, bậc của $H$ bắt buộc phải **chẵn** (hoặc $H$ là hằng khác $0$), suy ra $a - b = 0 \iff a = b$.
> 3. Xét $K(x) = P(x + 1) - Q(x - 1)$:
>    - Hệ số của $x^{2026}$ là $1 - 1 = 0$.
>    - Hệ số của $x^{2025}$ là $(2026 + a) - (-2026 + b) = 4052 + (a - b) = 4052 \ne 0$.
> 4. Do đó $K(x)$ là đa thức hệ số thực **bậc lẻ (2025)**, nên chắc chắn có ít nhất một nghiệm thực.
>
---

### Bài 3 (DS 2026 Tuần 4 — Bài 4)
**Đề bài**: Cho $P(x)$ là một đa thức với các hệ số nguyên sao cho $|P(2021)| = |P(2025)| = 1$. Chứng minh rằng $P(x)$ không có nghiệm nguyên.

> [!hint]- Hướng dẫn
> - Giả sử tồn tại $m \in \mathbb{Z}$ sao cho $P(m) = 0$.
> - Theo tính chất đồng dư:
>   $$ (m - 2021) \mid \big(P(m) - P(2021)\big) = \pm 1 \implies m - 2021 \in \{-1, 1\} \implies m \in \{2020, 2022\}. $$
>   $$ (m - 2025) \mid \big(P(m) - P(2025)\big) = \pm 1 \implies m - 2025 \in \{-1, 1\} \implies m \in \{2024, 2026\}. $$
> - Hai tập $\{2020, 2022\}$ và $\{2024, 2026\}$ rời nhau $\implies$ mâu thuẫn.
>
---

### Bài 4 (DS 2026 Tuần 4 — Bài 6)
**Đề bài**: Tìm tất cả các đa thức $P(x)$ với hệ số phức sao cho:
$$ x P(x - 1) = (x - 2025) P(x) \quad (\forall x \in \mathbb{C}). $$

> [!hint]- Hướng dẫn
> 1. Thay lần lượt $x = 0, 1, 2, \dots, 2024$ suy ra $P(0) = P(1) = \dots = P(2024) = 0$.
> 2. Viết $P(x) = x(x - 1)\cdots(x - 2024) R(x)$ với $R \in \mathbb{C}[x]$. Thay lại vào phương trình gốc và rút gọn nhân tử $x(x - 1)\cdots(x - 2025)$:
>    $$ R(x - 1) = R(x) \quad (\forall x \in \mathbb{C}). $$
> 3. Đa thức tuần hoàn chỉ có thể là hằng số $R(x) \equiv c \in \mathbb{C}$.
> 4. **Đáp số**: $P(x) = c \prod_{k=0}^{2024} (x - k)$ với $c \in \mathbb{C}$ tùy ý.
>
---

### Bài 5 (DS 2026 Tuần 4 — Bài 7)
**Đề bài**: Tìm tất cả các đa thức $P(x), Q(x)$ với hệ số thực sao cho:
$$ P(x) Q(x + 1) - P(x + 1) Q(x) = 1 \quad (\forall x \in \mathbb{R}). $$

> [!hint]- Hướng dẫn
> 1. Xét bậc của hai đa thức $P(x) = p x^m + \dots$ ($m = \deg P$) và $Q(x) = q x^n + \dots$ ($n = \deg Q$).
> 2. Kiểm tra hạng tử bậc cao nhất của $P(x)Q(x+1) - P(x+1)Q(x)$: hạng tử bậc $m + n$ triệt tiêu ($pq - pq = 0$), còn hệ số của $x^{m + n - 1}$ đúng bằng $pq(n - m)$.
> 3. **Trường hợp 1 ($m \ne n$)**: Vì $pq(n - m) \ne 0$ mà vế phải là hằng số bậc $0$, bắt buộc $m + n - 1 = 0 \implies \{m, n\} = \{0, 1\}$.
> 4. **Trường hợp 2 ($m = n \ge 1$)**: Đặt $P_1(x) = P(x) - \frac{p}{q} Q(x)$. Khi đó $\deg P_1 < m$, và phép biến đổi tuyến tính này **bảo toàn nguyên vẹn** phương trình:
>    $$ P_1(x) Q(x + 1) - P_1(x + 1) Q(x) = P(x) Q(x + 1) - P(x + 1) Q(x) = 1. $$
>    Lặp lại quá trình trừ bội hằng số trong hữu hạn bước phải rơi vào Trường hợp 1, tức cặp giảm bậc có bậc $\{0, 1\}$ (đều có bậc $\le 1$).
> 5. Đảo ngược quá trình cộng tổ hợp tuyến tính với hệ số hằng: cả $P(x)$ và $Q(x)$ đều phải có bậc $\le 1$.
> 6. **Đáp số**: $P(x) = ax + b$, $Q(x) = cx + d$ với $a, b, c, d \in \mathbb{R}$ thỏa $bc - ad = 1$.
>
---

### Bài 6 (DS 2026 Tuần 4 — Bài 8)
**Đề bài**: Tìm tất cả các số tự nhiên $n$ sao cho tồn tại một đa thức $P(x)$ bậc $n$ với hệ số thực và một đa thức $Q(x)$ sao cho:
$$ P(x^2 + x + 1) = P(x) Q(x). $$

> [!hint]- Hướng dẫn
> 1. **Với mọi số tự nhiên chẵn $n = 2k$ ($k \in \mathbb{N}$)**:
>    - Xét các điểm bất động phức của $f(z) = z^2 + z + 1$: $f(z) = z \iff z^2 + 1 = 0 \iff z = \pm i$.
>    - Với đa thức thực bậc 2 là $P_0(x) = x^2 + 1$, ta có đồng nhất thức:
>      $$ P_0(x^2 + x + 1) = (x^2 + x + 1)^2 + 1 = (x^2 + 1)(x^2 + 2x + 2) = P_0(x)(x^2 + 2x + 2). $$
>    - Chọn $P(x) = (x^2 + 1)^k$ (bậc $n = 2k$) và $Q(x) = (x^2 + 2x + 2)^k$ thì thỏa mãn với mọi $n$ chẵn.
> 2. **Chứng minh $n$ không thể lẻ**:
>    - Giả sử $n$ lẻ. Vì $P \in \mathbb{R}[x]$ bậc lẻ nên $P$ có ít nhất một **nghiệm thực** $r_0 \in \mathbb{R}$.
>    - Nếu $r$ là nghiệm của $P(x)$ thì $P(r^2 + r + 1) = P(r)Q(r) = 0$, nên dãy $r_{m+1} = r_m^2 + r_m + 1$ gồm toàn nghiệm thực của $P$.
>    - Mặt khác, với mọi $t \in \mathbb{R}$: $t^2 + t + 1 - t = t^2 + 1 \ge 1 > 0 \implies r_0 < r_1 < r_2 < \dots$, sinh ra **vô số nghiệm thực phân biệt** của $P$ (mâu thuẫn vì $\deg P = n < \infty$).
> 3. **Đáp số**: Tất cả các số tự nhiên **chẵn** $n = 2k$ ($k \in \mathbb{N}$).
>
---

### Bài 7 (DS 2026 Tuần 6 — Bài 1)
**Đề bài**: Cho đa thức $P(x)$ hệ số thực và các số thực $a, b, c, d$. Giả sử với mọi số thực $x$ ta đều có:
$$ P(ax + b) + P(cx + d) = P(x). $$
Chứng minh rằng $P(x)$ có ít nhất một nghiệm thực.

> [!hint]- Hướng dẫn
> - Giả sử phản chứng $P(x)$ không có nghiệm thực. Khi đó $P$ bậc chẵn $n = 2k \ge 2$ (nếu $n = 0$ thì $2C = C \implies C = 0$, vô lý vì $P \equiv 0$ có nghiệm thực) và giả sử hệ số bậc cao nhất $p_n > 0$ (nên $P(x) > 0 \ \forall x \in \mathbb{R}$ và $P$ đạt cực tiểu dương $m = \min_{x \in \mathbb{R}} P(x) > 0$).
> - Tại điểm $x_0$ mà $P(x_0) = m = \min P$:
>   $$ m = P(x_0) = P(a x_0 + b) + P(c x_0 + d) \ge m + m = 2m \implies m \le 0, $$
>   mâu thuẫn trực tiếp với $m > 0$!
>
---

### Bài 8 (DS 2026 Tuần 6 — Bài 9)
**Đề bài**: Cho các số thực dương $a_1, a_2, \dots, a_n > 0$. Chứng minh rằng đa thức:
$$ P(x) = x^n - a_1 x^{n-1} - a_2 x^{n-2} - \dots - a_n $$
có duy nhất một nghiệm thực dương.

> [!hint]- Hướng dẫn
> - Với $x > 0$, chia phương trình $P(x) = 0$ cho $x^n$:
>   $$ 1 = \frac{a_1}{x} + \frac{a_2}{x^2} + \dots + \frac{a_n}{x^n} =: g(x). $$
> - Vì $a_i > 0$, hàm $g(x)$ liên tục, **giảm ngặt** trên $(0, +\infty)$, với $\lim_{x \to 0^+} g(x) = +\infty$ và $\lim_{x \to +\infty} g(x) = 0$.
> - Theo IVT và tính đơn điệu ngặt, phương trình $g(x) = 1$ có **duy nhất một nghiệm dương**.
>
---

### Bài 9 (OLP 2013 ĐS — Đề xuất 75)
**Đề bài**: Cho $P(x)$ là đa thức bậc $n \ge 2$ với hệ số thực và có đủ $n$ nghiệm thực (kể cả bội). Chứng minh rằng với mọi $x \in \mathbb{R}$:
$$ (n - 1)\big(P'(x)\big)^2 \ge n P(x) P''(x). $$

> [!hint]- Hướng dẫn
> 1. Với $x$ không phải nghiệm của $P(x)$, viết $P(x) = a \prod_{i=1}^n (x - x_i)$ và lấy đạo hàm logarit hai lần:
>    $$ \frac{P'(x)}{P(x)} = \sum_{i=1}^n \frac{1}{x - x_i}, \qquad \frac{P''(x) P(x) - (P'(x))^2}{(P(x))^2} = -\sum_{i=1}^n \frac{1}{(x - x_i)^2}. $$
> 2. Áp dụng bất đẳng thức Cauchy–Schwarz:
>    $$ \left(\frac{P'(x)}{P(x)}\right)^2 = \left(\sum_{i=1}^n \frac{1}{x - x_i}\right)^2 \le n \sum_{i=1}^n \frac{1}{(x - x_i)^2} = n \cdot \frac{(P'(x))^2 - P(x)P''(x)}{(P(x))^2}. $$
> 3. Nhân hai vế với $(P(x))^2 > 0$ và rút gọn thu được $(n - 1)(P'(x))^2 \ge n P(x) P''(x)$. Tại các nghiệm của $P(x)$, bất đẳng thức hiển nhiên đúng vì vế phải bằng $0$ còn vế trái $\ge 0$.
>
---

### Bài 10 (OLP 2022 ĐS A.3)
**Đề bài**: Giả sử $P(x)$ là một đa thức với hệ số nguyên.
- **(a)** Biết rằng $\alpha = \frac{2021}{2023}$ là một nghiệm của đa thức $P(x)$, hỏi tổng các hệ số của $P(x)$ có thể bằng $2023$ hay không? Tại sao?
- **(b)** Trả lời câu hỏi tương tự cho $\alpha = \frac{2021}{2022}$: tổng các hệ số của $P(x)$ có thể bằng $2023$ hay không? Tại sao?

> [!hint]- Hướng dẫn
> 1. Tổng các hệ số của $P(x)$ chính là $P(1)$.
> 2. **(a)**: Vì $\gcd(2021, 2023) = 1$ và $P\left(\frac{2021}{2023}\right) = 0$, theo Bổ đề Gauss trong $\mathbb{Z}[x]$ tồn tại $Q(x) \in \mathbb{Z}[x]$ sao cho $P(x) = (2023x - 2021) Q(x)$.
>    - Thay $x = 1$: $P(1) = (2023 - 2021) Q(1) = 2 Q(1)$ là số **chẵn**, nên **không thể** bằng $2023$ (lẻ).
> 3. **(b)**: Tương tự $P(x) = (2022x - 2021) Q(x) \implies P(1) = 1 \cdot Q(1) = Q(1)$. Hoàn toàn **có thể** bằng $2023$, chẳng hạn chọn $P(x) = 2023(2022x - 2021)$.
>
---

## 3. BẢNG PHÂN TÍCH SAI LẦM

| STT | Lỗi sai thường gặp | Nguyên nhân gốc rễ | Cách khắc phục |
|---|---|---|---|
| 1 | Ở Bài 5 quên xét bước giảm bậc khi $\deg P = \deg Q$ | Chỉ so sánh hệ số bậc cao nhất $p q (n - m)$ mà bỏ qua trường hợp $m = n$ | Khử hạng tử cao nhất $P_1 = P - \frac{p}{q} Q$ để giữ nguyên phương trình |
| 2 | Ở Bài 6 chọn nhầm $P(x) = x^2 + x + 1$ làm ví dụ bậc chẵn | Không kiểm tra $P(f(\omega)) = P(0) \ne 0$ | Tìm nghiệm là **điểm bất động** của $f(z) = z^2 + z + 1 \implies z = \pm i \implies x^2 + 1$ |
| 3 | Nhầm công thức Newton khi hệ số $a_k$ có dấu âm/dương | Nhầm giữa $a_k$ và $e_k = (-1)^k a_k$ | Tự kiểm lại $S_1 = -a_1$, $S_2 = a_1^2 - 2a_2$ trước khi tính $S_3$ |

---

## 4. TIẾN ĐỘ LUYỆN TẬP (PROGRESS TRACKING)

- [ ] Giải độc lập Bài 1 (OLP 2023 A.3) và Bài 9 (OLP 2013)
- [ ] Giải độc lập các bài phương trình đa thức DS 2026 Tuần 4 (Bài 4, 5, 6)
- [ ] Luyện thêm phần đa thức nhận giá trị nguyên trong DS 2026 Tuần 6 (Bài 2, 3, 5)
