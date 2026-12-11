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
| 1 | OLP 2023 ĐS A.3 | $x^4 - 2x^3 - 1 = (x-\alpha)(x-\beta)(x-\gamma)(x-\delta)$: nghiệm phân biệt, $\alpha^3,\dots$ phân biệt, tính $\sum \alpha^3$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=6]] | 6 | ⭐⭐ | | | $\gcd(P, P')=1$ + Newton sums |
| 2 | DS 2026 Tuần 4 (Bài 2) | $P, Q$ monic bậc 2026, $P(x)=Q(x)$ vô nghiệm thực $\implies P(x+1)=Q(x-1)$ có nghiệm thực | ![[olympic notes/2026/pdf_sources/Đại số tuần 4 (Đa thức).pdf#page=1]] | 1 | ⭐⭐ | | | Kiểm tra bậc lẻ của $P(x+1)-Q(x-1)$ |
| 3 | DS 2026 Tuần 4 (Bài 4) | $P \in \mathbb{Z}[x]$, $|P(2021)| = |P(2025)| = 1 \implies P$ không có nghiệm nguyên | ![[olympic notes/2026/pdf_sources/Đại số tuần 4 (Đa thức).pdf#page=1]] | 1 | ⭐⭐ | | | Dùng $(m - 2021) \mid 1$ và $(m - 2025) \mid 1$ |
| 4 | DS 2026 Tuần 4 (Bài 6) | Tìm mọi $P \in \mathbb{C}[x]$ thỏa $x P(x - 1) = (x - 2025) P(x)$ | ![[olympic notes/2026/pdf_sources/Đại số tuần 4 (Đa thức).pdf#page=1]] | 1 | ⭐⭐ | | | Thế $x = 0, 1, \dots, 2024$ đọc nghiệm |
| 5 | DS 2026 Tuần 4 (Bài 7) | Tìm mọi $P, Q \in \mathbb{R}[x]$ thỏa $P(x)Q(x+1) - P(x+1)Q(x) = 1$ | ![[olympic notes/2026/pdf_sources/Đại số tuần 4 (Đa thức).pdf#page=1]] | 1 | ⭐⭐⭐⭐ | | | Thuật toán Euclid giảm bậc / nghiệm thực |
| 6 | DS 2026 Tuần 4 (Bài 8) | Tìm mọi $n \in \mathbb{N}$ để tồn tại $P$ bậc $n$ và $Q$ sao cho $P(x^2 + x + 1) = P(x) Q(x)$ | ![[olympic notes/2026/pdf_sources/Đại số tuần 4 (Đa thức).pdf#page=1]] | 1 | ⭐⭐⭐ | | | Quỹ đạo nghiệm của $x^2 + x + 1$ ($n$ chẵn!) |
| 7 | DS 2026 Tuần 6 (Bài 1) | $P(ax + b) + P(cx + d) = P(x) \implies P$ có ít nhất 1 nghiệm thực | ![[olympic notes/2026/pdf_sources/Đại số tuần 6 (Đa thức).pdf#page=1]] | 1 | ⭐⭐⭐ | | | Phản chứng bậc chẵn + so sánh hệ số cao nhất |
| 8 | DS 2026 Tuần 6 (Bài 9) | $a_i > 0 \implies P(x) = x^n - a_1 x^{n-1} - \dots - a_n$ có duy nhất 1 nghiệm dương | ![[olympic notes/2026/pdf_sources/Đại số tuần 6 (Đa thức).pdf#page=1]] | 1 | ⭐⭐ | | | Chia cho $x^n$ xét đơn điệu / Descartes |
| 9 | OLP 2013 ĐS (Đề xuất 75) | $P$ bậc $n$ toàn nghiệm thực $\implies (n - 1)(P'(x))^2 \ge n P(x) P''(x)$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2013_Ky_yeu.pdf#page=1]] | 1 | ⭐⭐⭐ | | | Đạo hàm logarit + Cauchy-Schwarz |
| 10 | OLP 2022 ĐS A.3 | $P \in \mathbb{Z}[x]$ có nghiệm hữu tỉ $\alpha = \frac{2021}{2023}$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=20]] | 20 | ⭐⭐⭐ | | | Đồng dư $(2023x - 2021) \mid P(x)$ trong $\mathbb{Z}[x]$ |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: $P(x) = x^4 - 2x^3 - 1$ (OLP 2023 ĐS A.3)
**Hướng dẫn**:
- **(a) 4 nghiệm $\alpha, \beta, \gamma, \delta$ đôi một khác nhau**:
  - $P'(x) = 4x^3 - 6x^2 = 2x^2(2x - 3)$ có nghiệm $x = 0$ và $x = \frac{3}{2}$.
  - Kiểm tra: $P(0) = -1 \ne 0$, $P\left(\frac{3}{2}\right) = \frac{81}{16} - \frac{27}{4} - 1 = -\frac{43}{16} \ne 0$.
  - Do đó $\gcd(P, P') = 1 \implies P$ không có nghiệm bội $\implies$ 4 nghiệm đôi một khác nhau.
- **(b) $\alpha^3, \beta^3, \gamma^3, \delta^3$ đôi một khác nhau**:
  - Giả sử $\alpha^3 = \beta^3$ với $\alpha \ne \beta$. Từ phương trình gốc $\alpha^4 - 2\alpha^3 = 1 \iff \alpha^3(\alpha - 2) = 1$, và tương tự $\beta^3(\beta - 2) = 1$.
  - Vì $\alpha^3 = \beta^3 \ne 0$ suy ra $\alpha - 2 = \beta - 2 \implies \alpha = \beta$, mâu thuẫn!
- **(c) Tính $S_3 = \alpha^3 + \beta^3 + \gamma^3 + \delta^3$**:
  - Theo Vieta: $e_1 = 2, e_2 = 0, e_3 = 0, e_4 = -1$.
  - Dùng Newton:
    - $S_1 = e_1 = 2$.
    - $S_2 = e_1 S_1 - 2 e_2 = 4$.
    - $S_3 = e_1 S_2 - e_2 S_1 + 3 e_3 = 2 \cdot 4 - 0 + 0 = 8$.

---

### Bài 2: $P(x) = Q(x)$ vô nghiệm thực $\implies P(x+1) = Q(x-1)$ có nghiệm thực (DS 2026 Tuần 4)
**Hướng dẫn**:
1. Vì $P, Q$ đều monic bậc 2026: viết $P(x) = x^{2026} + a x^{2025} + \dots$ và $Q(x) = x^{2026} + b x^{2025} + \dots$.
2. Xét $H(x) = P(x) - Q(x) = (a - b) x^{2025} + \dots$. Vì $H(x) = 0$ **không có nghiệm thực**, bậc của $H$ bắt buộc phải **chẵn** (hoặc $H$ là hằng khác $0$), suy ra $a - b = 0 \iff a = b$!
3. Xét $K(x) = P(x + 1) - Q(x - 1)$:
   - Hệ số của $x^{2026}$ là $1 - 1 = 0$.
   - Hệ số của $x^{2025}$ là:
     $$ (2026 + a) - (-2026 + b) = 4052 + (a - b) = 4052 \ne 0! $$
4. Do đó $K(x)$ là đa thức hệ số thực **bậc lẻ (2025)**, nên chắc chắn có ít nhất một nghiệm thực!

---

### Bài 3: $P \in \mathbb{Z}[x], |P(2021)| = |P(2025)| = 1 \implies$ vô nghiệm nguyên (DS 2026 Tuần 4)
**Hướng dẫn**:
- Giả sử tồn tại $m \in \mathbb{Z}$ sao cho $P(m) = 0$.
- Theo tính chất đồng dư:
  $$ (m - 2021) \mid \big(P(m) - P(2021)\big) = \pm 1 \implies m - 2021 \in \{-1, 1\} \implies m \in \{2020, 2022\}. $$
  $$ (m - 2025) \mid \big(P(m) - P(2025)\big) = \pm 1 \implies m - 2025 \in \{-1, 1\} \implies m \in \{2024, 2026\}. $$
- Hai tập $\{2020, 2022\}$ và $\{2024, 2026\}$ rời nhau $\implies$ mâu thuẫn!

---

### Bài 4: $x P(x - 1) = (x - 2025) P(x)$ (DS 2026 Tuần 4)
**Hướng dẫn**:
1. Thay lần lượt $x = 0, 1, 2, \dots, 2024$:
   - $x = 0 \implies -2025 P(0) = 0 \implies P(0) = 0$.
   - $x = 1 \implies 1\cdot P(0) = -2024 P(1) \implies P(1) = 0$.
   - Quy nạp: $P(0) = P(1) = \dots = P(2024) = 0$.
2. Viết $P(x) = x(x - 1)\cdots(x - 2024) R(x)$ với $R \in \mathbb{C}[x]$. Thay lại vào phương trình gốc và rút gọn nhân tử $x(x - 1)\cdots(x - 2025)$:
   $$ R(x - 1) = R(x) \quad (\forall x \in \mathbb{C}). $$
3. Đa thức tuần hoàn chỉ có thể là hằng số $R(x) \equiv c \in \mathbb{C}$.
4. **Đáp số**: $P(x) = c \prod_{k=0}^{2024} (x - k)$ với $c \in \mathbb{C}$ tùy ý.

---

### Bài 5: $P(x) Q(x + 1) - P(x + 1) Q(x) = 1$ (DS 2026 Tuần 4)
**Hướng dẫn (Thuật toán Euclid trên $\mathbb{R}[x]$)**:
1. Đặt $d(P, Q) = \deg P + \deg Q$. Ta biến đổi cặp $(P, Q)$ mà **giữ nguyên đẳng thức** $P(x)Q(x+1) - P(x+1)Q(x) = 1$:
   - Nếu $\deg P \ge \deg Q \ge 1$: chia đa thức $P(x) = A(x) Q(x) + R(x)$ với $\deg R < \deg Q$. Không giữ nguyên nếu $A(x)$ không phải hằng số! Nhưng thay vào đó, chú ý:
   - Nếu $P(x) \equiv c$ hằng số ($c \ne 0$): $c\big(Q(x+1) - Q(x)\big) = 1 \implies Q(x) = \frac{1}{c} x + d$ (bậc 1).
   - Tổng quát, chứng minh **phải có $\deg P + \deg Q = 1$** hoặc mọi nghiệm đều sinh từ phép biến đổi $SL_2(\mathbb{R})$ trên cặp $(1, x)$? **Kiểm tra cẩn thận!**
   - Thử phép biến đổi tuyến tính hệ số hằng: với bất kỳ $\begin{pmatrix}a & b\\ c & d\end{pmatrix} \in SL_2(\mathbb{R})$ ($ad - bc = 1$), nếu đặt:
     $$ \begin{pmatrix}P(x)\\ Q(x)\end{pmatrix} = \begin{pmatrix}a & b\\ c & d\end{pmatrix}\begin{pmatrix}1\\ x\end{pmatrix} = \begin{pmatrix}a + bx\\ c + dx\end{pmatrix}, $$
     thì $P(x)Q(x+1) - P(x+1)Q(x) = (ad - bc)(1\cdot(x+1) - 1\cdot x) = 1$!
   - **Chứng minh mọi cặp $(P, Q)$ đều có $\deg P, \deg Q \le 1$**:
     - Xét hệ số bậc cao nhất: nếu $\deg P = m \ge 1, \deg Q = n \ge 1$, viết $P(x) = p x^m + \dots$, $Q(x) = q x^n + \dots$.
     - Khi đó $P(x)Q(x+1) - P(x+1)Q(x) = p q (n - m) x^{m + n - 1} + \dots = 1$!
     - Do vế phải có bậc $0$:
       - Nếu $m \ne n \implies m + n - 1 = 0 \implies \{m, n\} = \{0, 1\}$.
       - Nếu $m = n \ge 1$: thay $P_1(x) = P(x) - \frac{p}{q} Q(x)$ (có $\deg P_1 < \deg P$), dễ kiểm tra $P_1(x) Q(x+1) - P_1(x+1) Q(x) = 1$ vẫn giữ nguyên! Lặp lại bước khử bậc cao nhất này cho đến khi bậc hai đa thức khác nhau $\implies$ bắt buộc cặp giảm bậc có bậc $(0, 1)$ hoặc $(1, 0)$!
     - Đảo ngược lại quá trình cộng bội hằng số: cả $P(x)$ và $Q(x)$ đều là tổ hợp tuyến tính hằng của cặp bậc $(0, 1)$, tức **$\deg P \le 1$ và $\deg Q \le 1$**!
2. **Đáp số**: $P(x) = ax + b$, $Q(x) = cx + d$ với $a, b, c, d \in \mathbb{R}$ thỏa $bc - ad = 1$ *(kiểm tra: $(ax+b)(cx+c+d)-(ax+a+b)(cx+d) = bc - ad = 1$)*.

---

### Bài 6: $P(x^2 + x + 1) = P(x) Q(x)$ (DS 2026 Tuần 4)
**Hướng dẫn**:
1. Với mọi số tự nhiên **chẵn** $n = 2k$: chọn $P(x) = (x^2 + x + 1)^k$? Kiểm tra: $P(x^2 + x + 1) = [(x^2+x+1)^2 + (x^2+x+1) + 1]^k$. Vì nghiệm của $x^2 + x + 1 = 0$ là $\omega = e^{\pm 2\pi i/3}$ thỏa $\omega^2 + \omega + 1 = 0 \implies P(\omega^2 + \omega + 1) = P(0) \ne 0$ (không chia hết!).
   - Thử tìm nghiệm $r$ sao cho $r^2 + r + 1$ cũng là nghiệm (nhân tử $P(x) \mid P(x^2+x+1)$):
   - Dễ thấy với $r = i$? $i^2 + i + 1 = i$! Đúng luôn: $f(z) = z^2 + z + 1$ có **hai điểm bất động** $f(z) = z \iff z^2 + 1 = 0 \iff z = \pm i$!
   - Do đó đa thức thực bậc 2: $P_0(x) = x^2 + 1$ thỏa:
     $$ P_0(x^2 + x + 1) = (x^2 + x + 1)^2 + 1 = (x^2 + 1)(x^2 + 2x + 2) = P_0(x)(x^2 + 2x + 2)! $$
   - Nâng lũy thừa lên $k$: $P(x) = (x^2 + 1)^k$ có bậc $n = 2k$ thỏa với mọi $n$ **chẵn**!
2. **Chứng minh $n$ không thể lẻ**:
   - Giả sử $n$ lẻ. Vì $P \in \mathbb{R}[x]$ bậc lẻ nên $P$ có ít nhất một **nghiệm thực** $r \in \mathbb{R}$.
   - Từ $P(x) \mid P(x^2 + x + 1)$, dãy $r_0 = r$, $r_{m+1} = r_m^2 + r_m + 1$ gồm toàn nghiệm thực của $P$.
   - Nhưng với mọi số thực $t \in \mathbb{R}$: $t^2 + t + 1 - t = t^2 + 1 \ge 1 > 0 \implies r_0 < r_1 < r_2 < \dots$, tạo ra **vô số nghiệm thực phân biệt** của $P$ (mâu thuẫn vì $\deg P = n < \infty$)!
3. **Đáp số**: Tất cả các số tự nhiên **chẵn** $n = 2k$ ($k \in \mathbb{N}$).

---

### Bài 7: $P(ax + b) + P(cx + d) = P(x) \implies P$ có nghiệm thực (DS 2026 Tuần 6)
**Hướng dẫn**:
- Giả sử phản chứng $P(x)$ không có nghiệm thực. Khi đó $P$ bậc chẵn $n = 2k \ge 2$ (nếu $n = 0$ thì $2C = C \implies C = 0$, vô lý vì $P \equiv 0$ có nghiệm thực) và giả sử hệ số bậc cao nhất $p_n > 0$ (nên $P(x) > 0 \ \forall x \in \mathbb{R}$ và $P$ đạt cực tiểu dương $m = \min_{x \in \mathbb{R}} P(x) > 0$).
- So sánh hệ số của $x^n$: $p_n(a^n + c^n) = p_n \implies a^{2k} + c^{2k} = 1$.
  - Vì $a^{2k}, c^{2k} \ge 0$, suy ra $|a| \le 1$ và $|c| \le 1$.
- Mặt khác, tại điểm $x_0$ mà $P(x_0) = m = \min P$:
  $$ m = P(x_0) = P(a x_0 + b) + P(c x_0 + d) \ge m + m = 2m \implies m \le 0, $$
  mâu thuẫn trực tiếp với $m > 0$! *(Thậm chí ngắn hơn cả gợi ý trong đề — chỉ 3 dòng!)*

---

### Bài 8: $P(x) = x^n - a_1 x^{n-1} - \dots - a_n$ ($a_i > 0$) có duy nhất 1 nghiệm dương (DS 2026 Tuần 6)
**Hướng dẫn**:
- Với $x > 0$, chia phương trình $P(x) = 0$ cho $x^n$:
  $$ 1 = \frac{a_1}{x} + \frac{a_2}{x^2} + \dots + \frac{a_n}{x^n} =: g(x). $$
- Vì $a_i > 0$, hàm $g(x)$ liên tục, **giảm ngặt** trên $(0, +\infty)$, với $\lim_{x \to 0^+} g(x) = +\infty$ và $\lim_{x \to +\infty} g(x) = 0$.
- Theo IVT và tính đơn điệu ngặt, phương trình $g(x) = 1$ có **duy nhất một nghiệm dương**.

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
