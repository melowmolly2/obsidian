---
title: "[Pattern] Nghiệm Đa Thức, Bất Khả Quy & Phương Trình Đa Thức - Vieta, Newton, Rolle, Số Học & Quỹ Đạo Nghiệm"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/da-thuc
aliases:
  - "[Pattern] Nghiệm đa thức và phương trình đa thức"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Polynomial-Roots-Equations]]"
  - "[[Pattern-DS-Polynomial-Inequalities]]"
  - "[[Pattern-DS-Complex-Numbers]]"
  - "[[Pattern-DS-Number-Theory]]"
priority: core
study_status: todo
---

# 📐 NGHIỆM ĐA THỨC, BẤT KHẢ QUY & PHƯƠNG TRÌNH ĐA THỨC

> **Mục đích**: Làm chủ toàn bộ kỹ thuật đa thức chuẩn đề thi OLP Đại số Việt Nam (tách biệt với mảng Chebyshev/Markov ở [[Pattern-DS-Polynomial-Inequalities]]): **Định lý Vieta & Tổng lũy thừa Newton**, **Định lý Rolle cho đa thức toàn nghiệm thực** (suy ra bất đẳng thức đạo hàm $(n-1)(P')^2 \ge n P P''$), **đồng dư đa thức hệ số nguyên** ($a - b \mid P(a) - P(b)$), **tiêu chuẩn bất khả quy** (Eisenstein, Perron, Cohn), **biểu diễn đa thức không âm thành tổng bình phương**, và **phương trình hàm đa thức** (dùng nghiệm môđun cực đại, quỹ đạo nghiệm hữu hạn, phân tích nghiệm).

---

## 1. NHẬN DẠNG (TỪ KHÓA & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Tổng lũy thừa nghiệm $S_k = \sum x_i^k$, đa thức có $n$ nghiệm thực phân biệt, $P(x) \in \mathbb{Z}[x]$ ($|P(a)| = |P(b)| = 1$), đa thức nhận giá trị nguyên, $P(x) \ge 0 \ \forall x \in \mathbb{R}$, phương trình đa thức $P(x)P(x+1) = P(x^2 + x + 1)$, $x P(x-1) = (x - n) P(x)$, $P(x)Q(x+1) - P(x+1)Q(x) = 1$, đa thức bất khả quy trên $\mathbb{Q}[x]$.
- **Dạng toán OLP thường gặp**:
  - Tính tổng lũy thừa $S_k = \sum \alpha_i^k$ hoặc chứng minh các lũy thừa $\alpha^3, \beta^3, \gamma^3, \delta^3$ đôi một khác nhau (OLP 2023 A.3)
  - Chứng minh bất đẳng thức giữa $P, P', P''$ khi $P$ chỉ có nghiệm thực (OLP 2013)
  - Chứng minh $P \in \mathbb{Z}[x]$ không có nghiệm nguyên / chứng minh nghiệm hữu tỉ
  - Chứng minh đa thức không âm $P(x) \ge 0$ viết được thành tổng bình phương hai đa thức thực ($P = A^2 + B^2$)
  - Tìm tất cả đa thức thỏa phương trình hàm đa thức qua kỹ thuật **nghiệm cực trị / quỹ đạo nghiệm hữu hạn**

---

## 2. CÁC ĐỊNH LÝ & CÔNG CỤ CỐT LÕI

### 2.1. Vieta, Tổng Lũy Thừa Newton & Phân Tích Nghiệm Bội
Cho $P(x) = x^n + a_1 x^{n-1} + \dots + a_n = \prod_{i=1}^n (x - x_i)$, đặt $S_k = \sum_{i=1}^n x_i^k$ và $e_k = (-1)^k a_k$ (đa thức đối xứng sơ cấp):

> [!theorem] **Đẳng thức Newton (Newton–Girard Identities)**
> - Với $1 \le k \le n$:
>   $$ S_k - e_1 S_{k-1} + e_2 S_{k-2} - \dots + (-1)^{k-1} e_{k-1} S_1 + (-1)^k k e_k = 0. $$
> - Với $k > n$ *(chỉ cần thay $x_i$ vào $P(x_i) = 0$, nhân $x_i^{k-n}$ rồi cộng theo $i$!)*:
>   $$ S_k + a_1 S_{k-1} + a_2 S_{k-2} + \dots + a_n S_{k-n} = 0. $$
> - **Mẹo kiểm tra nghiệm bội**: $P(x)$ có nghiệm phân biệt trên $\mathbb{C}$ $\iff \gcd(P(x), P'(x)) = 1$.

### 2.2. Đa Thức Toàn Nghiệm Thực — Đạo Hàm Logarit & BĐT Newton

> [!theorem] **Bộ Công Cụ Đa Thức Toàn Nghiệm Thực**
> Nếu $P(x) = a \prod_{i=1}^n (x - x_i)$ có đủ $n$ nghiệm thực (kể cả bội):
> 1. **Đạo hàm logarit**:
>    $$ \frac{P'(x)}{P(x)} = \sum_{i=1}^n \frac{1}{x - x_i}, \qquad \left(\frac{P'(x)}{P(x)}\right)' = \frac{P''(x) P(x) - (P'(x))^2}{(P(x))^2} = -\sum_{i=1}^n \frac{1}{(x - x_i)^2} \le 0. $$
> 2. **Bất đẳng thức mạnh hơn (Cauchy–Schwarz cho đạo hàm logarit)**:
>    $$ \left(\sum_{i=1}^n \frac{1}{x - x_i}\right)^2 \le n \sum_{i=1}^n \frac{1}{(x - x_i)^2} \iff (n - 1)\left(P'(x)\right)^2 \ge n P(x) P''(x) \quad (\forall x \in \mathbb{R})! $$
> 3. **Quy tắc dấu Descartes**: Số nghiệm thực dương (kể cả bội) của $P(x)$ không vượt quá số lần đổi dấu của dãy hệ số khác $0$, và chênh lệch một số chẵn.
> 4. **Định lý Rolle mở rộng cho tổ hợp $P'(x) + \lambda P(x)$**: Nếu $P$ toàn nghiệm thực thì với mọi $\lambda \in \mathbb{R}$, đa thức $Q(x) = P'(x) + \lambda P(x)$ (từ $(e^{\lambda x} P(x))'$) cũng **toàn nghiệm thực**!
> 5. **Định lý Gauss–Lucas (trên $\mathbb{C}$)**: Mọi nghiệm của $P'(z)$ đều nằm trong **bao lồi** của tập nghiệm của $P(z)$.

### 2.3. Đa Thức Hệ Số Nguyên $\mathbb{Z}[x]$ & Tiêu Chuẩn Bất Khả Quy

> [!theorem] **Tính chất số học của $P(x) \in \mathbb{Z}[x]$**
> 1. **Định lý đồng dư cơ bản**: Với mọi $a, b \in \mathbb{Z}$:
>    $$ (a - b) \mid \big(P(a) - P(b)\big). $$
> 2. **Nghiệm hữu tỉ**: Nếu $\frac{p}{q}$ (tối giản) là nghiệm của $a_n x^n + \dots + a_0 = 0$, thì $p \mid a_0$, $q \mid a_n$, và hơn nữa $(p - m q) \mid P(m)$ với mọi $m \in \mathbb{Z}$!
> 3. **Tiêu chuẩn Eisenstein**: $P(x) = a_n x^n + \dots + a_0 \in \mathbb{Z}[x]$ bất khả quy trên $\mathbb{Q}[x]$ nếu tồn tại số nguyên tố $p$ sao cho:
>    $$ p \nmid a_n, \quad p \mid a_{n-1}, \dots, a_0, \quad p^2 \nmid a_0. $$
>    *(Mẹo: nếu không dùng trực tiếp được, thử dịch biến $P(x + c)$ hoặc nghịch đảo $x^n P(1/x)$!)*
> 4. **Đa thức nhận giá trị nguyên (Integer-valued polynomials)**: $P(x) \in \mathbb{Q}[x]$ nhận giá trị nguyên tại mọi $n \in \mathbb{Z}$ $\iff$ $P(x)$ là tổ hợp tuyến tính nguyên của các **đa thức nhị thức**:
>    $$ \binom{x}{k} = \frac{x(x - 1)\cdots(x - k + 1)}{k!} \quad (k = 0, 1, \dots, \deg P). $$

### 2.4. Đa Thức Không Âm Trên $\mathbb{R}$ (Tổng Hai Bình Phương)

> [!theorem] **Định lý Biểu Diễn Tổng Bình Phương**
> Mọi đa thức $P(x) \in \mathbb{R}[x]$ thỏa $P(x) \ge 0$ với mọi $x \in \mathbb{R}$ đều viết được dưới dạng:
> $$ P(x) = A(x)^2 + B(x)^2 \quad \text{với } A, B \in \mathbb{R}[x]. $$
> *Chứng minh (3 bước cực gọn)*:
> 1. Hệ số bậc cao nhất $a > 0$, bậc $P$ chẵn, và mọi nghiệm thực của $P$ đều có **bội chẵn**, còn nghiệm phức đi theo cặp liên hợp $(x - z_j)(x - \bar{z}_j)$.
> 2. Tách $P(x) = R(x)^2 \cdot \prod_j (x - z_j)(x - \bar{z}_j) = Q(x) \overline{Q(x)}$ với $Q(x) = \sqrt{a}\, R(x) \prod_j (x - z_j) \in \mathbb{C}[x]$.
> 3. Viết $Q(x) = A(x) + i B(x)$ với $A, B \in \mathbb{R}[x] \implies P(x) = Q(x)\overline{Q(x)} = A(x)^2 + B(x)^2$!

---

## 3. PHƯƠNG PHÁP GIẢI PHƯƠNG TRÌNH HÀM ĐA THỨC

Khi gặp phương trình kiểu $P(f(x)) = P(x) Q(x)$, $P(x)P(x+1) = P(x^2+x+1)$ hay $P(x)Q(x+1) - P(x+1)Q(x) = 1$:

1. **Bước 1 — Xét trường hợp hằng số & So sánh bậc / hệ số bậc cao nhất**:
   - Đừng bỏ sót nghiệm $P \equiv 0$, $P \equiv c$!
2. **Bước 2 — Quỹ đạo nghiệm hữu hạn (Orbit Finiteness)**:
   - Nếu $\alpha$ là nghiệm của $P$ kéo theo $g(\alpha)$ (hoặc $g^{-1}(\alpha)$) cũng là nghiệm của $P$, thì tập nghiệm $Z(P) \subset \mathbb{C}$ là tập **hữu hạn**, nên quỹ đạo $\alpha, g(\alpha), g(g(\alpha)), \dots$ phải rơi vào chu kỳ!
3. **Bước 3 — Chọn nghiệm cực trị (Extremal Root Selection)**:
   - Chọn nghiệm $r \in Z(P)$ có $|r|$ lớn nhất (hoặc $|r - c|$ lớn nhất sau khi dịch biến $Q(x) = P(x + c)$, hoặc phần thực $\operatorname{Re}(r)$ lớn nhất/nhỏ nhất).
   - Dùng bất đẳng thức tam giác để ép $r$ về một số giá trị duy nhất (như $0, \pm 1, \omega = e^{\pm 2\pi i/3}$).
4. **Bước 4 — Khử nghiệm & Quy nạp theo bậc**:
   - Đối với dạng $x P(x - 1) = (x - n) P(x)$: thay lần lượt $x = 0, 1, \dots, n - 1$ để đọc ra các nhân tử $(x - k)$, rồi chia cả hai vế cho $\prod (x - k)$ để giảm về đa thức hằng!
   - Đối với dạng $P(x)Q(x+1) - P(x+1)Q(x) = 1$: trừ hai phương trình liên tiếp hoặc dùng tính tuần hoàn $P(x)Q(x+1) \equiv 1 \pmod{P(x+1)}$ và tính bất biến của $\deg$ khi dùng thuật toán Euclid!

---

## 4. CÁC CẠM BẪY THƯỜNG GẶP

> [!warning] **Lỗi sai kinh điển khi làm bài Đa thức OLP**
> - ❌ **Chỉ xét nghiệm thực khi giải phương trình đa thức trên $\mathbb{R}[x]$**: Nghiệm phức (và cặp liên hợp $z, \bar{z}$) là vũ khí mạnh nhất nhờ Định lý cơ bản của Đại số!
> - ❌ **Chỉ dùng $|r|$ lớn nhất mà bỏ quên dịch tâm $|r - c|$**: Trong nhiều bài (ví dụ $P(x)P(x+1) = P(x^2 + x + 1)$ hoặc $P(x)P(x+1) = P(x(x+1))$), dịch biến $Q(x) = P(x + \frac{1}{2})$ hoặc chọn $|r - 1|$ lớn nhất giải nhanh gấp đôi.
> - ❌ **Quên trường hợp $P(x)$ là đa thức hằng** khi so sánh bậc hoặc giả sử tồn tại nghiệm phức $r$.
> - ❌ **Nhầm dấu trong công thức Newton**: Chú ý $a_k = (-1)^k e_k$; để tránh nhầm dấu hoàn toàn, cứ thay từng nghiệm $x_i$ vào $P(x_i) = 0$ rồi cộng tổng lại!

---

## 5. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Polynomial-Roots-Equations]]
- **Bất đẳng thức đa thức (Chebyshev, Markov, Bernstein)**: [[Pattern-DS-Polynomial-Inequalities]]
- **Số phức & Căn đơn vị**: [[Pattern-DS-Complex-Numbers]]
- **Lý thuyết số bổ trợ**: [[Pattern-DS-Number-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So]]
- **INDEX Master**: [[INDEX-Patterns]]
