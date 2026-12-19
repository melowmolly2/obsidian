---
title: "[Pattern-Ex] Bất đẳng thức Đa thức - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/da-thuc
aliases:
  - "[Pattern-Ex] Bất đẳng thức đa thức"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Polynomial-Inequalities]]"
  - "[[Pattern-DS-Quadratic-Forms]]"
  - "[[Pattern-GT-Uniform-Convergence]]"
priority: core
study_status: todo
---

# 🎯 BẤT ĐẲNG THỨC ĐA THỨC - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Bất đẳng thức Markov / Bernstein / Đa thức Chebyshev trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | `bai giang dai so - KTQD.pdf` | Bất đẳng thức Markov cơ bản trên đoạn $[-1, 1]$ | [[olympic notes/tong hop bai giang/pdf_sources/bai giang dai so - KTQD.pdf#page=25\|bai giang dai so - KTQD.pdf]] | 25 | ⭐⭐ | | | $\vert P'(1)\vert \le n^2$ |
| 2 | `BaiGiang_2026-DS-38-41 (1).pdf` | Tính chất cực trị của đa thức Chebyshev $T_n(x)$ | [[olympic notes/2026/pdf_sources/BaiGiang_2026-DS-38-41 (1).pdf#page=5\|BaiGiang_2026-DS-38-41 (1).pdf]] | 5 | ⭐⭐⭐ | | | $T_n'(1) = n^2$, hệ số dẫn đầu $2^{n-1}$ |
| 3 | Kỷ yếu 2023 | ĐS Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=14\|OTSV2023_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Cực trị đạo hàm tại biên với $P(1) = 1$ |
| 4 | Kỷ yếu 2020 | ĐS Bảng A C3 | *(Chưa có PDF: `OTSV2020_Ky_yeu.pdf`)* | 12 | ⭐⭐⭐ | | | Bất đẳng thức Bernstein trên khoảng trong $(-1, 1)$ |
| 5 | Kỷ yếu 2018 | ĐS Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=10\|OTSV2018_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Chặn đạo hàm cấp hai $\vert P''(x)\vert \le \frac{n^2(n^2-1)}{3}$ |
| 6 | Kỷ yếu 2014 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2014_Ky_yeu.pdf#page=8\|OTSV2014_Ky_yeu.pdf]] | 8 | ⭐⭐⭐⭐ | | | Bất đẳng thức Bernstein cho đa thức phức trên $\vert z\vert=1$ |
| 7 | `BaiTap_2026-DS.pdf` | Đa thức monic có chuẩn cực đại nhỏ nhất | [[olympic notes/2026/pdf_sources/BaiTap_2026-DS.pdf#page=8\|BaiTap_2026-DS.pdf]] | 8 | ⭐⭐ | | | Định lý Minimax Chebyshev |
| 8 | `BT khong gian vector.pdf` | Chặn hệ số bậc cao nhất $\vert a_n\vert \le 2^{n-1}$ | [[olympic notes/tong hop bai giang/pdf_sources/BT khong gian vector.pdf#page=15\|BT khong gian vector.pdf]] | 15 | ⭐⭐⭐ | | | Đa thức Chebyshev đạt dấu bằng |
| 9 | Tuyển tập OLP | Ước lượng giá trị đa thức ngoài đoạn $\vert x_0\vert > 1$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | $\vert P(x_0)\vert \le \vert T_n(x_0)\vert$ |
| 10 | Tuyển tập OLP | Bất đẳng thức Markov trên đoạn tổng quát $[a, b]$ | Tuyển chọn OLP | - | ⭐⭐ | | | Biến đổi affin tỉ lệ $\frac{2}{b-a}$ |
| 11 | Putnam | Đa thức Chebyshev tối ưu chuẩn đều trên $[-1, 1]$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Prasolov | Bất đẳng thức hệ số đa thức Chebyshev (Markov–Chebyshev) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 1995 / IMC | Định lý Remez / Đánh giá ngoài đoạn $[-1, 1]$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2016 | Bất đẳng thức tích phân $\int_{-1}^1 P(x)^2 dx$ với giá trị tại biên | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley | Định lý Gauss–Lucas về nghiệm của đạo hàm đa thức | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Bất đẳng thức Markov Cơ bản (`bai giang dai so - KTQD.pdf`)
**Đề bài**: Cho đa thức $P \in \mathbb{R}_n[x]$ thỏa mãn $|P(x)| \le 1$ với mọi $x \in [-1, 1]$. Chứng minh rằng $|P'(x)| \le n^2$ với mọi $x \in [-1, 1]$.

> [!hint]- Hướng dẫn
> 1. Chọn hệ $n + 1$ nút Chebyshev cực trị trên đoạn $[-1, 1]$:
>    $$ x_k = \cos\frac{k\pi}{n} \quad (k = 0, 1, \dots, n) $$
> 2. Biểu diễn $P(x)$ qua công thức nội suy Lagrange:
>    $$ P(x) = \sum_{k=0}^n P(x_k) L_k(x), \qquad \text{với } L_k(x) = \prod_{j \neq k} \frac{x - x_j}{x_k - x_j} $$
> 3. Lấy đạo hàm tại $x = 1$:
>    $$ P'(1) = \sum_{k=0}^n P(x_k) L_k'(1) $$
>    Vì $|P(x_k)| \le 1$ với mọi $k$, áp dụng bất đẳng thức tam giác:
>    $$ |P'(1)| \le \sum_{k=0}^n |P(x_k)| |L_k'(1)| \le \sum_{k=0}^n |L_k'(1)| $$
> 4. Đối với đa thức Chebyshev $T_n(x)$, vì $T_n(x_k) = (-1)^k$ và các đạo hàm $L_k'(1)$ có dấu xen kẽ phù hợp, tổng các giá trị tuyệt đối đúng bằng đạo hàm của $T_n(x)$ tại 1:
>    $$ \sum_{k=0}^n |L_k'(1)| = T_n'(1) = n^2 $$
>    Do đó: $|P'(1)| \le n^2$.
> 5. Bằng cách tương tự tại $x = -1$, $|P'(-1)| \le n^2$.
> 6. Vì $P'(x)$ là đa thức bậc $n-1$, theo nguyên lý cực đại đạo hàm của A. A. Markov, giá trị cực đại của $|P'(x)|$ trên toàn đoạn $[-1, 1]$ luôn đạt tại một trong hai mút biên:
>    $$ \max_{x \in [-1, 1]} |P'(x)| = \max(|P'(1)|, |P'(-1)|) \le n^2 $$
>
---

### Bài 2: Đa thức Chebyshev và Đạo hàm tại Mút Biên (`BaiGiang_2026-DS-38-41 (1).pdf`)
**Đề bài**: Cho $T_n(x) = \cos(n \arccos x)$. Chứng minh:
1. $\deg T_n = n$ và hệ số bậc cao nhất là $2^{n-1}$ ($n \ge 1$).
2. $T_n'(1) = n^2$.
3. $|T_n(x)| \le 1$ với mọi $x \in [-1, 1]$.

> [!hint]- Hướng dẫn
> 1. Đặt $x = \cos\theta$. Ta có:
>    $$ \cos((n+1)\theta) + \cos((n-1)\theta) = 2\cos\theta \cos(n\theta) $$
>    Suy ra hệ thức truy hồi:
>    $$ T_{n+1}(x) = 2x T_n(x) - T_{n-1}(x) $$
>    - Với $T_0(x) = 1, T_1(x) = x$, quy nạp suy ra hệ số dẫn đầu của $T_n(x)$ là $2 \cdot 2^{n-2} = 2^{n-1}$.
> 2. Tính $T_n'(1)$:
>    $$ T_n'(\cos\theta) = \frac{n\sin(n\theta)}{\sin\theta} \implies T_n'(1) = \lim_{\theta \to 0} \frac{n\sin(n\theta)}{\sin\theta} = n^2 $$
> 3. Vì $|\cos(n\theta)| \le 1$ với mọi $\theta \in \mathbb{R}$, ta luôn có $|T_n(x)| \le 1$ trên đoạn $[-1, 1]$.
>
---

### Bài 3: Cực trị Đạo hàm tại Biên với $P(1) = 1$ (Kỷ yếu 2023 ĐS Bảng B C2)
**Đề bài**: Cho đa thức $P \in \mathbb{R}_n[x]$ thỏa mãn $P(1) = 1$ và $|P(x)| \le 1$ với mọi $x \in [-1, 1]$. Tìm giá trị lớn nhất của $P'(1)$.

> [!hint]- Hướng dẫn
> 1. Vì $|P(x)| \le 1$ trên toàn đoạn $[-1, 1]$, theo Bất đẳng thức Markov:
>    $$ |P'(1)| \le n^2 \implies P'(1) \le n^2 $$
> 2. Xét đa thức Chebyshev $T_n(x)$:
>    - $T_n(1) = \cos(0) = 1$ (thỏa mãn giả thiết $P(1) = 1$).
>    - $|T_n(x)| \le 1$ với mọi $x \in [-1, 1]$.
>    - Đạo hàm tại 1: $T_n'(1) = n^2$.
> 3. Như vậy, giá trị $n^2$ hoàn toàn đạt được bởi đa thức $T_n(x)$.
> 4. **Kết luận**: Giá trị lớn nhất của $P'(1)$ là $n^2$.
>
---

### Bài 4: Bất đẳng thức Bernstein trên Khoảng Trong (Kỷ yếu 2020 ĐS Bảng A C3)
**Đề bài**: Cho đa thức $P \in \mathbb{R}_n[x]$ thỏa mãn $|P(x)| \le 1$ trên $[-1, 1]$. Chứng minh rằng:
$$ |P'(x)| \le \frac{n}{\sqrt{1 - x^2}} \quad (\forall x \in (-1, 1)) $$

> [!hint]- Hướng dẫn
> 1. Đổi biến $x = \cos\theta$ với $\theta \in (0, \pi)$. Đặt $g(\theta) = P(\cos\theta)$.
> 2. Hàm $g(\theta)$ là một đa thức lượng giác bậc $n$ thỏa mãn $|g(\theta)| \le 1$ với mọi $\theta$.
> 3. Theo Bất đẳng thức Bernstein cho đa thức lượng giác:
>    $$ |g'(\theta)| \le n \max_{\theta} |g(\theta)| \le n $$
> 4. Đạo hàm hàm hợp:
>    $$ g'(\theta) = -P'(\cos\theta)\sin\theta \implies |g'(\theta)| = |P'(\cos\theta)|\sin\theta $$
> 5. Vì $\theta \in (0, \pi)$ nên $\sin\theta = \sqrt{1 - \cos^2\theta} = \sqrt{1 - x^2} > 0$.
> 6. Kết hợp lại:
>    $$ |P'(x)| \sqrt{1 - x^2} \le n \iff |P'(x)| \le \frac{n}{\sqrt{1 - x^2}} $$
>
---

### Bài 5: Chặn Đạo hàm Cấp hai của Đa thức (Kỷ yếu 2018 ĐS Bảng B C1)
**Đề bài**: Cho đa thức $P \in \mathbb{R}_n[x]$ thỏa mãn $|P(x)| \le 1$ trên $[-1, 1]$. Chứng minh rằng:
$$ |P''(x)| \le \frac{n^2(n^2 - 1)}{3} \quad (\forall x \in [-1, 1]) $$

> [!hint]- Hướng dẫn
> 1. Theo Định lý V. A. Markov cho đạo hàm cấp hai, giá trị lớn nhất của $|P''(x)|$ trên $[-1, 1]$ đạt được tại điểm biên $x = 1$ đối với đa thức Chebyshev $T_n(x)$.
> 2. Ta đã tính được trong phần lý thuyết:
>    $$ T_n''(1) = \frac{n^2(n^2 - 1)}{3} $$
> 3. Dùng nội suy đạo hàm hoặc khai triển Taylor tại các nút Chebyshev cực trị, ta chứng minh được:
>    $$ \max_{x \in [-1, 1]} |P''(x)| \le T_n''(1) = \frac{n^2(n^2 - 1)}{3} $$
> 4. Đẳng thức xảy ra khi và chỉ khi $P(x) = \pm T_n(x)$ tại $x = \pm 1$.
>
---

### Bài 6: Bất đẳng thức Bernstein cho Đa thức Phức (Kỷ yếu 2014 ĐS Bảng A C2)
**Đề bài**: Cho đa thức phức $P(z) = \sum_{k=0}^n a_k z^k$ thỏa mãn $|P(z)| \le 1$ với mọi $|z| \le 1$. Chứng minh rằng $|P'(z)| \le n$ với mọi $|z| \le 1$.

> [!hint]- Hướng dẫn
> 1. Theo **Nguyên lý Cực đại Môđun**, giá trị lớn nhất của $|P'(z)|$ trên đĩa đơn vị đóng $\overline{\mathbb{D}}$ đạt được trên biên $|z| = 1$.
> 2. Xét $z = e^{i\theta}$. Đặt $Q(\theta) = P(e^{i\theta})$.
>    Ta có:
>    $$ Q'(\theta) = i e^{i\theta} P'(e^{i\theta}) \implies |Q'(\theta)| = |P'(e^{i\theta})| $$
> 3. Vì $Q(\theta) = \sum_{k=0}^n a_k e^{ik\theta}$ là đa thức lượng giác phức có chuẩn sup không vượt quá 1, theo Bất đẳng thức Bernstein:
>    $$ \max_\theta |Q'(\theta)| \le n \max_\theta |Q(\theta)| \le n \cdot 1 = n $$
> 4. Do đó $|P'(e^{i\theta})| \le n$.
> 5. Áp dụng lại Nguyên lý Cực đại Môđun cho đa thức $P'(z)$, ta suy ra $|P'(z)| \le n$ với mọi $|z| \le 1$.
>
---

### Bài 8: Chặn Hệ số Dẫn đầu của Đa thức (`BT khong gian vector.pdf`)
**Đề bài**: Cho đa thức $P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_0$ với hệ số thực thỏa mãn $|P(x)| \le 1$ với mọi $x \in [-1, 1]$. Chứng minh rằng $|a_n| \le 2^{n-1}$.

> [!hint]- Hướng dẫn
> 1. Giả sử ngược lại rằng $|a_n| > 2^{n-1}$.
> 2. Xét đa thức monic:
>    $$ Q(x) = \frac{P(x)}{a_n} = x^n + \frac{a_{n-1}}{a_n}x^{n-1} + \dots + \frac{a_0}{a_n} $$
> 3. Chuẩn cực đại của $Q(x)$ trên $[-1, 1]$ là:
>    $$ \max_{x \in [-1, 1]} |Q(x)| = \frac{1}{|a_n|} \max_{x \in [-1, 1]} |P(x)| \le \frac{1}{|a_n|} $$
> 4. Vì $|a_n| > 2^{n-1}$, ta có:
>    $$ \max_{x \in [-1, 1]} |Q(x)| < \frac{1}{2^{n-1}} $$
> 5. Điều này mâu thuẫn trực tiếp với **Định lý Cực trị Minimax Chebyshev**, khẳng định rằng mọi đa thức monic bậc $n$ đều có chuẩn cực đại trên $[-1, 1]$ không nhỏ hơn $\frac{1}{2^{n-1}}$.
> 6. Do đó giả thiết phản chứng là sai. Ta bắt buộc phải có $|a_n| \le 2^{n-1}$.
>
---

### Bài 9: Ước lượng Đa thức Ngoài Đoạn (Tuyển tập OLP)
**Đề bài**: Cho đa thức $P \in \mathbb{R}_n[x]$ thỏa mãn $|P(x)| \le 1$ với mọi $x \in [-1, 1]$. Cho $x_0 \in \mathbb{R}$ thỏa mãn $|x_0| > 1$. Chứng minh rằng:
$$ |P(x_0)| \le |T_n(x_0)| $$

> [!hint]- Hướng dẫn
> 1. Không mất tính tổng quát, giả sử $x_0 > 1$ và giả sử phản chứng $|P(x_0)| > T_n(x_0)$.
>    (Chú ý rằng với $x_0 > 1$, $T_n(x_0) = \cosh(n \operatorname{arcosh} x_0) > 1$).
> 2. Giả sử $P(x_0) > T_n(x_0)$ (trường hợp $P(x_0) < -T_n(x_0)$ xét tương tự với $-P$).
> 3. Đặt đa thức hiệu:
>    $$ Q(x) = T_n(x) - \frac{T_n(x_0)}{P(x_0)} P(x) $$
>    Đặt hệ số $\lambda = \frac{T_n(x_0)}{P(x_0)}$. Theo giả thiết phản chứng, $0 < \lambda < 1$.
> 4. Tại $n + 1$ điểm cực trị Chebyshev $x_k = \cos\frac{k\pi}{n}$ ($k = 0, \dots, n$):
>    $$ Q(x_k) = (-1)^k - \lambda P(x_k) $$
>    Vì $\lambda |P(x_k)| \le \lambda < 1$, số hạng $(-1)^k$ chiếm ưu thế tuyệt đối về dấu:
>    $$ \operatorname{sgn}(Q(x_k)) = (-1)^k $$
> 5. Như vậy, $Q(x)$ đổi dấu $n$ lần trên $[-1, 1]$, suy ra $Q(x)$ có ít nhất $n$ nghiệm thực phân biệt trong khoảng $(-1, 1)$.
> 6. Mặt khác, tại điểm $x_0 > 1$:
>    $$ Q(x_0) = T_n(x_0) - \lambda P(x_0) = T_n(x_0) - T_n(x_0) = 0 $$
>    Như vậy $x_0$ là một nghiệm thực thứ $n + 1$ của $Q(x)$ nằm ngoài $[-1, 1]$.
> 7. Tổng số nghiệm thực của $Q(x)$ ít nhất là $n + 1$.
>    Nhưng $\deg Q \le n$. Một đa thức bậc $\le n$ có $\ge n + 1$ nghiệm thì phải đồng nhất bằng 0.
>    Tuy nhiên $Q(x_k) \neq 0$, mâu thuẫn!
> 8. **Kết luận**: $|P(x_0)| \le |T_n(x_0)|$ với mọi $|x_0| > 1$.
>
---

### Bài 10: Bất đẳng thức Markov trên Đoạn Tổng quát $[a, b]$ (Tuyển tập OLP)
**Đề bài**: Cho đa thức $P(x)$ bậc $n$ thỏa mãn $|P(x)| \le M$ với mọi $x \in [a, b]$ ($a < b$). Chứng minh rằng:
$$ \max_{x \in [a, b]} |P'(x)| \le \frac{2 M n^2}{b - a} $$

> [!hint]- Hướng dẫn
> 1. Xét phép đổi biến affin ánh xạ đoạn $[a, b]$ lên đoạn $[-1, 1]$:
>    $$ t = \phi(x) = \frac{2x - (a + b)}{b - a} \in [-1, 1] \iff x = \frac{b - a}{2} t + \frac{a + b}{2} $$
> 2. Đặt đa thức mới theo biến $t$:
>    $$ Q(t) = P\left( \frac{b - a}{2} t + \frac{a + b}{2} \right) $$
> 3. Khi $x \in [a, b]$ thì $t \in [-1, 1]$, do đó:
>    $$ |Q(t)| = |P(x)| \le M \quad (\forall t \in [-1, 1]) $$
> 4. Đa thức $\frac{Q(t)}{M}$ là đa thức bậc $n$ thỏa mãn chuẩn cực đại $\le 1$ trên $[-1, 1]$.
>    Áp dụng Bất đẳng thức Markov chuẩn trên $[-1, 1]$:
>    $$ \max_{t \in [-1, 1]} |Q'(t)| \le M n^2 $$
> 5. Theo công thức đạo hàm hàm hợp:
>    $$ Q'(t) = P'(x) \cdot \frac{dx}{dt} = P'(x) \cdot \frac{b - a}{2} \implies P'(x) = \frac{2}{b - a} Q'(t) $$
> 6. Lấy giá trị tuyệt đối hai vế:
>    $$ |P'(x)| = \frac{2}{b - a} |Q'(t)| \le \frac{2}{b - a} (M n^2) = \frac{2 M n^2}{b - a} $$
>    Bất đẳng thức được chứng minh hoàn toàn!
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, PRASOLOV, BERKELEY & IMC)

### Bài 11 (⭐⭐⭐ — Putnam): Đa thức Chebyshev tối ưu chuẩn đều trên $[-1, 1]$
**Đề bài**: Chứng minh rằng trong tất cả các đa thức monic bậc $n$ hệ số thực $P(x) = x^n + a_{n-1}x^{n-1} + \dots + a_0$, ta luôn có $\max_{x \in [-1, 1]} |P(x)| \ge \frac{1}{2^{n-1}}$, và dấu bằng đạt được duy nhất tại $\tilde{T}_n(x) = \frac{1}{2^{n-1}} T_n(x)$.

> [!hint]- Hướng dẫn
> 1. Giả sử tồn tại đa thức monic bậc $n$ có $\max_{[-1, 1]} |P(x)| < \frac{1}{2^{n-1}}$.
> 2. Xét $Q(x) = \tilde{T}_n(x) - P(x)$ có bậc $\le n - 1$. Tại $n + 1$ điểm cực trị $x_k = \cos\left(\frac{k\pi}{n}\right)$ ($k = 0, 1, \dots, n$), ta có $\tilde{T}_n(x_k) = \frac{(-1)^k}{2^{n-1}}$.
> 3. Vì $|P(x_k)| < \frac{1}{2^{n-1}}$, dấu của $Q(x_k)$ luân phiên đổi dấu tại $n + 1$ điểm $x_0 > x_1 > \dots > x_n$. Theo định lý giá trị trung gian, $Q$ có ít nhất $n$ nghiệm thực, suy ra $Q \equiv 0$, mâu thuẫn!

### Bài 12 (⭐⭐⭐⭐ — Prasolov): Bất đẳng thức hệ số đa thức Chebyshev (Markov–Chebyshev)
**Đề bài**: Cho đa thức thực $P(x) = \sum_{k=0}^n a_k x^k$ thỏa mãn $|P(x)| \le 1$ với mọi $x \in [-1, 1]$. Chứng minh $|a_n| \le 2^{n-1}$ và $|a_{n-1}| \le 2^{n-1}$ (nếu $n \ge 1$).

> [!hint]- Hướng dẫn
> 1. Nếu $a_n \ne 0$, áp dụng Bài 11 cho đa thức monic $P(x)/a_n$: $\frac{1}{|a_n|} \ge \max_{[-1,1]} |P(x)/a_n| \ge \frac{1}{2^{n-1}} \implies |a_n| \le 2^{n-1}$.
> 2. Để chặn $a_{n-1}$, xét đa thức chẵn/lẻ $R(x) = \frac{P(x) + (-1)^{n-1}P(-x)}{2}$. Ta có $|R(x)| \le 1$ trên $[-1, 1]$, và $R(x)$ có bậc $n - 1$ với hệ số dẫn đầu là $a_{n-1}$ (hệ số $x^n$ bị triệt tiêu).
> 3. Áp dụng kết quả vừa chứng minh cho $R(x)$ bậc $n-1$ (khi $n \ge 2$): $|a_{n-1}| \le 2^{n-2} < 2^{n-1}$!

### Bài 13 (⭐⭐⭐⭐ — Putnam 1995 / IMC): Định lý Remez / Đánh giá ngoài đoạn $[-1, 1]$
**Đề bài**: Cho đa thức thực $P(x)$ bậc $n$ thỏa $|P(x)| \le 1$ trên $[-1, 1]$. Chứng minh rằng với mọi $x_0 \in \mathbb{R}$ thỏa $|x_0| \ge 1$, ta có $|P(x_0)| \le |T_n(x_0)|$.

> [!hint]- Hướng dẫn
> 1. Giả sử phản chứng tồn tại $x_0 > 1$ sao cho $|P(x_0)| > T_n(x_0)$ (trường hợp $x_0 < -1$ tương tự). Thay $P$ bằng $-P$ nếu cần để $P(x_0) > T_n(x_0) > 0$.
> 2. Đặt $c = \frac{T_n(x_0)}{P(x_0)} \in (0, 1)$ và xét $Q(x) = T_n(x) - c P(x)$ bậc $\le n$.
> 3. Tại $n + 1$ điểm cực trị $x_k = \cos(k\pi/n)$ trên $[-1, 1]$, vì $|cP(x_k)| < 1 = |T_n(x_k)|$, $Q(x)$ đổi dấu $n$ lần nên có ít nhất $n$ nghiệm trong $(-1, 1)$.
> 4. Mặt khác $Q(x_0) = 0$ cho thêm 1 nghiệm thứ $n + 1$ ngoài $[-1, 1] \implies Q \equiv 0$, vô lý vì $c < 1$.

### Bài 14 (⭐⭐⭐⭐ — IMC 2016): Bất đẳng thức tích phân $\int_{-1}^1 P(x)^2 dx$ với giá trị tại biên
**Đề bài**: Cho $P(x)$ là đa thức thực bậc $\le n$. Chứng minh $P(1)^2 \le \frac{(n+1)^2}{2} \int_{-1}^1 P(x)^2\,dx$.

> [!hint]- Hướng dẫn
> 1. Khai triển $P(x) = \sum_{k=0}^n c_k L_k(x)$ theo hệ đa thức Legendre chuẩn hóa $L_k(1) = 1$, biết tính trực giao $\int_{-1}^1 L_j(x) L_k(x)\,dx = \frac{2}{2k+1} \delta_{jk}$.
> 2. Khi đó $P(1) = \sum_{k=0}^n c_k$ và $\int_{-1}^1 P(x)^2\,dx = \sum_{k=0}^n \frac{2}{2k+1} c_k^2$.
> 3. Áp dụng Cauchy–Schwarz:
> $$P(1)^2 = \left(\sum_{k=0}^n \sqrt{\frac{2k+1}{2}} \cdot \sqrt{\frac{2}{2k+1}} c_k\right)^2 \le \left(\sum_{k=0}^n \frac{2k+1}{2}\right)\left(\sum_{k=0}^n \frac{2}{2k+1} c_k^2\right) = \frac{(n+1)^2}{2} \int_{-1}^1 P(x)^2\,dx.$$

### Bài 15 (⭐⭐⭐ — Berkeley): Định lý Gauss–Lucas về nghiệm của đạo hàm đa thức
**Đề bài**: Cho đa thức $P(z) \in \mathbb{C}[z]$ bậc $n \ge 2$. Chứng minh mọi nghiệm của $P'(z)$ đều nằm trong bao lồi của tập các nghiệm của $P(z)$ trên mặt phẳng phức.

> [!hint]- Hướng dẫn
> 1. Viết $P(z) = c \prod_{k=1}^n (z - z_k)$. Nếu $w$ là nghiệm bội của $P$ thì $w$ nằm sẵn trong tập nghiệm.
> 2. Nếu $P(w) \ne 0$ và $P'(w) = 0$, lấy đạo hàm logarit: $0 = \frac{P'(w)}{P(w)} = \sum_{k=1}^n \frac{1}{w - z_k} = \sum_{k=1}^n \frac{\overline{w} - \overline{z_k}}{|w - z_k|^2}$.
> 3. Lấy liên hợp phức và đặt $t_k = \frac{|w - z_k|^{-2}}{\sum_j |w - z_j|^{-2}} > 0$ ($\sum t_k = 1$), suy ra $w = \sum_{k=1}^n t_k z_k$ là tổ hợp lồi của $\{z_k\}$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Chặn đạo hàm tại mút biên** | BĐT Markov ($n^2$) | Nội suy Lagrange tại nút Chebyshev $x_k = \cos\frac{k\pi}{n}$ |
| **Chặn đạo hàm trong khoảng $(-1, 1)$** | BĐT Bernstein ($\frac{n}{\sqrt{1-x^2}}$) | Đổi biến $x = \cos\theta$, dùng Bernstein lượng giác |
| **Bài toán cực trị monic** | Định lý Minimax Chebyshev | So sánh với $\widetilde{T}_n(x) = 2^{1-n} T_n(x)$ |
| **Chặn hệ số đa thức** | Hệ số của $T_n(x)$ | Chứng minh phản chứng qua tính chất đan dấu |
| **Đạo hàm cấp cao $P^{(k)}$** | BĐT V. A. Markov | So sánh với đạo hàm bậc $k$ của $T_n$ tại 1 |
| **Đoạn bất kỳ $[a, b]$** | Biến đổi affin | Nhân thêm hệ số tỉ lệ $\frac{2}{b-a}$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Dùng chặn Markov $n^2$ khi đề bài hỏi tại điểm $x = 0$ | Không biết BĐT Bernstein | Tại tâm $x = 0$, chặn Bernstein là $n$, chặt hơn $n^2$ rất nhiều |
| 2 | Quên hệ số $\frac{2}{b-a}$ khi đoạn không phải $[-1, 1]$ | Quên đạo hàm hàm hợp khi đổi biến affin | Luôn tính $P'(x) = \frac{2}{b-a} Q'(t)$ khi đổi biến |
| 3 | Tưởng hệ số dẫn đầu của $T_n(x)$ bằng 1 | Nhầm đa thức monic với Chebyshev loại 1 | Hệ số dẫn đầu là $2^{n-1}$; chỉ có $\widetilde{T}_n(x)$ mới có hệ số 1 |
| 4 | Nhầm BĐT Bernstein phức và thực | Áp dụng $\frac{n}{\sqrt{1-x^2}}$ cho số phức | Trên đĩa phức $\vert z\vert \le 1$, chặn đạo hàm là số hằng $n$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho đa thức $P(x) = ax^2 + bx + c$ có bậc không vượt quá 2 và thỏa mãn $|P(x)| \le 1$ với mọi $x \in [-1, 1]$.
> 1. Chứng minh rằng $|P'(x)| \le 4$ với mọi $x \in [-1, 1]$.
> 2. Tìm tất cả các đa thức $P(x)$ để đẳng thức $|P'(1)| = 4$ xảy ra.
> 
> **Lời giải**:
> 1. **Chứng minh $|P'(x)| \le 4$**:
>    - Ta có $P'(x) = 2ax + b$. Vì $P'(x)$ là một hàm bậc nhất theo $x$, giá trị của $P'(x)$ trên đoạn $[-1, 1]$ đạt cực trị tại một trong hai đầu mút $x = 1$ hoặc $x = -1$.
>    - Xét giá trị của $P(x)$ tại 3 điểm $x \in \{-1, 0, 1\}$:
>      $$ P(1) = a + b + c, \qquad P(0) = c, \qquad P(-1) = a - b + c $$
>    - Theo giả thiết: $|P(1)| \le 1, |P(0)| \le 1, |P(-1)| \le 1$.
>    - Biểu diễn đạo hàm tại các mút qua các giá trị tại 3 điểm trên:
>      $$ P'(1) = 2a + b = \frac{3 P(1) - 4 P(0) + P(-1)}{2} $$
>      Thật vậy:
>      $$ \frac{3(a+b+c) - 4c + (a-b+c)}{2} = \frac{4a + 2b}{2} = 2a + b = P'(1) $$
>    - Áp dụng bất đẳng thức tam giác:
>      $$ |P'(1)| \le \frac{3|P(1)| + 4|P(0)| + |P(-1)|}{2} \le \frac{3(1) + 4(1) + 1(1)}{2} = \frac{8}{2} = 4 $$
>    - Tương tự tại $x = -1$:
>      $$ P'(-1) = -2a + b = \frac{-P(1) + 4P(0) - 3P(-1)}{2} \implies |P'(-1)| \le \frac{1 + 4 + 3}{2} = 4 $$
>    - Vì hàm bậc nhất $P'(x)$ đơn điệu trên $[-1, 1]$, ta kết luận:
>      $$ |P'(x)| \le \max(|P'(1)|, |P'(-1)|) \le 4 \quad (\forall x \in [-1, 1]) $$
> 
> 2. **Tìm các đa thức đạt đẳng thức $|P'(1)| = 4$**:
>    - Đẳng thức $|P'(1)| = 4$ xảy ra khi và chỉ khi dấu bằng xảy ra trong đánh giá tam giác:
>      $$ |3P(1) - 4P(0) + P(-1)| = 8 $$
>    - Vì $|P(1)| \le 1, |P(0)| \le 1, |P(-1)| \le 1$, điều này chỉ xảy ra khi:
>      - Trường hợp 1: $P(1) = 1, P(0) = -1, P(-1) = 1$.
>        Giải hệ:
>        $$ \begin{cases} c = -1 \\ a + b - 1 = 1 \\ a - b - 1 = 1 \end{cases} \iff \begin{cases} a = 2 \\ b = 0 \\ c = -1 \end{cases} \implies P(x) = 2x^2 - 1 $$
>        Đây chính là đa thức Chebyshev bậc 2: $T_2(x) = \cos(2\arccos x) = 2x^2 - 1$.
>      - Trường hợp 2: $P(1) = -1, P(0) = 1, P(-1) = -1$.
>        Tương tự, ta thu được: $P(x) = -(2x^2 - 1) = 1 - 2x^2 = -T_2(x)$.
> 
> **Kết luận**:
> Ta luôn có $|P'(x)| \le 4$ với mọi $x \in [-1, 1]$. Đẳng thức $|P'(1)| = 4$ xảy ra khi và chỉ khi $P(x) = \pm (2x^2 - 1) = \pm T_2(x)$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Polynomial-Inequalities]]
- **Chuyên đề Dạng toàn phương**: [[Pattern-DS-Quadratic-Forms]]
- **Chuyên đề Hội tụ đều**: [[Pattern-GT-Uniform-Convergence]]
- **MOC Đại số**: [[02-MOC-Dai-So#3️⃣ ĐA THỨC & TỔ HỢP (Chuyên sâu - Thường xuất hiện)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]
