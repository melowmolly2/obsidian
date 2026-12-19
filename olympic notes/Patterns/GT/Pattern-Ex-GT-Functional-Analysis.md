---
title: "[Pattern-Ex] Giải tích hàm - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/giai-tich-ham
aliases:
  - "[Pattern-Ex] Giải tích hàm"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Functional-Analysis]]"
priority: advanced
study_status: todo
---

# 🎯 GIẢI TÍCH HÀM - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Giải tích hàm OLP trong 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | Kỷ yếu 2023 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=24\|OTSV2023_Ky_yeu.pdf]] | 24 | ⭐⭐⭐ | | | Toán tử đường chéo compact & Phổ trên $\ell^2$ |
| 2 | Kỷ yếu 2022 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=26\|OTSV2022_Ky_yeu.pdf]] | 26 | ⭐⭐⭐ | | | Hội tụ yếu của họ hàm lượng giác trong $L^2$ |
| 3 | Kỷ yếu 2019 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=16\|OTSV2019_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Định lý tách Hahn-Banach cho tập lồi |
| 4 | Kỷ yếu 2018 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=18\|OTSV2018_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Tính compact sao yếu Banach-Alaoglu |
| 5 | GT 2026 Tuần 5 | Phiếm hàm tuyến tính liên tục | [[olympic notes/2026/pdf_sources/Giải tích trên lớp tuần 5 (Chuỗi số, dãy hàm và chuối hàm).pdf#page=10\|Giải tích trên lớp tuần 5 (Chuỗi số, dãy hàm và chuối hàm).pdf]] | 10 | ⭐⭐ | | | Tính chuẩn phiếm hàm trên $C([0, 1])$ |
| 6 | Giáo trình OLP | Biểu diễn Riesz & Phương trình biến phân | Tuyển tập OLP | - | ⭐⭐⭐ | | | Bổ đề Lax-Milgram trong không gian Hilbert |
| 7 | Tuyển chọn OLP | Toán tử dịch chuyển (Shift operator) | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Tính phổ của toán tử dịch chuyển phải $S$ |
| 8 | Nâng cao | Định lý đồ thị đóng | Tuyển tập OLP | - | ⭐⭐⭐⭐ | | | Ứng dụng chứng minh toán tử vi phân liên tục |
| 5 | Brezis | Phản ví dụ không gian Banach không đầy đủ & Nguyên lý bị chặn đều | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 6 | Brezis / Berkeley | Định lý Đồ thị Đóng (Closed Graph Theorem) cho toán tử đối xứng | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 7 | Rudin | Bổ đề Riesz & Quả cầu đơn vị compact $\iff$ Hữu hạn chiều | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 8 | Brezis | Tính chuẩn toán tử tích phân Volterra trên $C[0, 1]$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 9 | Berkeley | Không gian đối ngẫu và Định lý Hahn–Banach tách điểm | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 10 | IMC / Hilbert | Định lý biểu diễn Riesz & Phép chiếu trực giao | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Toán tử đường chéo trên $\ell^2$ (Kỷ yếu 2023 Bảng A C3)
**Đề bài**: Xét toán tử $T: \ell^2 \to \ell^2$ cho bởi $T(x_1, x_2, \dots) = \left( \frac{x_1}{1}, \frac{x_2}{2}, \dots, \frac{x_n}{n}, \dots \right)$.
1. Chứng minh $T$ bị chặn, tự liên hợp và compact.
2. Tìm tất cả các giá trị riêng và phổ của $T$.

> [!hint]- Hướng dẫn
> 1. **Tính bị chặn**:
>    $$ \|Tx\|^2 = \sum_{n=1}^\infty \left|\frac{x_n}{n}\right|^2 \le \sum_{n=1}^\infty |x_n|^2 = \|x\|^2 \implies \|T\| \le 1 $$
>    Chọn $x = e_1 = (1, 0, 0, \dots)$, ta có $\|Te_1\| = \|e_1\| = 1 \implies \|T\| = 1$.
> 2. **Tính tự liên hợp**:
>    Với mọi $x, y \in \ell^2$:
>    $$ \langle Tx, y \rangle = \sum_{n=1}^\infty \frac{x_n}{n} \overline{y}_n = \sum_{n=1}^\infty x_n \overline{\left(\frac{y_n}{n}\right)} = \langle x, Ty \rangle \implies T^* = T $$
> 3. **Tính compact**:
>    Xét dãy toán tử hữu hạn chiều $T_N$:
>    $$ T_N(x) = \left( \frac{x_1}{1}, \frac{x_2}{2}, \dots, \frac{x_N}{N}, 0, 0, \dots \right) $$
>    Vì $\text{dim}(\text{Im}(T_N)) = N < \infty$, $T_N$ là toán tử compact.
>    Đánh giá sai số:
>    $$ \|(T - T_N)x\|^2 = \sum_{n=N+1}^\infty \frac{|x_n|^2}{n^2} \le \frac{1}{(N+1)^2} \sum_{n=N+1}^\infty |x_n|^2 \le \frac{1}{(N+1)^2} \|x\|^2 $$
>    Suy ra $\|T - T_N\| \le \frac{1}{N+1} \xrightarrow{N \to \infty} 0$. Giới hạn đều của dãy toán tử compact là toán tử compact $\implies T$ compact.
> 4. **Giá trị riêng và phổ**:
>    - $T e_n = \frac{1}{n} e_n$, do đó các số $\lambda_n = \frac{1}{n}$ ($n \in \mathbb{N}^*$) là các giá trị riêng với vector riêng tương ứng $e_n$.
>    - Điểm $\lambda = 0$: Nếu $Tx = 0$ thì $\frac{x_n}{n} = 0 \implies x_n = 0 \ \forall n \implies x = 0$. Vậy $0$ không phải giá trị riêng (toán tử đơn ánh).
>    - Tuy nhiên, $T$ không phải toàn ánh vì dãy $y = (1/n)_{n=1}^\infty \in \ell^2$ không có tạo ảnh trong $\ell^2$ (tạo ảnh là $(1, 1, 1, \dots) \notin \ell^2$). Do đó $0 \in \sigma(T)$.
>    - Phổ của toán tử: $\sigma(T) = \left\{ \frac{1}{n} : n \in \mathbb{N}^* \right\} \cup \{0\}$.

### Bài 2: Hội tụ yếu trong $L^2([0, \pi])$ (Kỷ yếu 2022 Bảng B C2)
**Đề bài**: Cho dãy hàm $f_n(x) = \sin(nx)$ trên đoạn $[0, \pi]$. Xét sự hội tụ mạnh và hội tụ yếu của dãy trong $L^2([0, \pi])$.

> [!hint]- Hướng dẫn
> 1. **Xét hội tụ mạnh**:
>    $$ \|f_n\|_2^2 = \int_0^\pi \sin^2(nx) dx = \int_0^\pi \frac{1 - \cos(2nx)}{2} dx = \frac{\pi}{2} $$
>    Với $m \neq n$:
>    $$ \|f_n - f_m\|_2^2 = \|f_n\|_2^2 + \|f_m\|_2^2 - 2 \langle f_n, f_m \rangle = \frac{\pi}{2} + \frac{\pi}{2} - 0 = \pi $$
>    Khoảng cách giữa hai phần tử bất kỳ luôn bằng $\sqrt{\pi} \not\to 0$. Do đó $(f_n)$ không phải dãy Cauchy trong $L^2$, nên **không thể hội tụ mạnh** về bất kỳ phần tử nào.
> 2. **Xét hội tụ yếu**:
>    Theo định lý biểu diễn Riesz, mọi phiếm hàm liên tục trên $L^2$ đều có dạng $\phi(f) = \int_0^\pi f(x) g(x) dx$ với $g \in L^2([0, \pi])$.
>    Cần xét: $\lim_{n \to \infty} \int_0^\pi \sin(nx) g(x) dx$.
>    - Theo **Bổ đề Riemann-Lebesgue**, với mọi $g \in L^1([0, \pi])$ (và do đó với mọi $g \in L^2([0, \pi])$ vì $[0, \pi]$ bị chặn):
>      $$ \lim_{n \to \infty} \int_0^\pi g(x) \sin(nx) dx = 0 $$
>    - Điều này chứng minh $\langle f_n, g \rangle \to \langle 0, g \rangle = 0$ với mọi $g \in L^2$.
> 3. **Kết luận**: Dãy $f_n \rightharpoonup 0$ hội tụ yếu về 0 trong $L^2([0, \pi])$, nhưng không hội tụ mạnh.

### Bài 3: Định lý Tách Hahn-Banach (Kỷ yếu 2019 Bảng A C2)
**Đề bài**: Cho $X$ là không gian định chuẩn thực, $A, B \subset X$ là hai tập con lồi, khác rỗng, rời nhau ($A \cap B = \emptyset$). Giả sử $A$ là tập mở. Chứng minh tồn tại phiếm hàm tuyến tính liên tục $f \in X^*$ và hằng số $\alpha \in \mathbb{R}$ sao cho $f(x) < \alpha \le f(y)$ với mọi $x \in A, y \in B$.

> [!hint]- Hướng dẫn
> 1. Xét tập hiệu $C = A - B = \{a - b : a \in A, b \in B\}$.
>    - Vì $A$ mở, $C = \bigcup_{b \in B} (A - b)$ là hợp của các tập mở, nên $C$ là tập mở.
>    - Do $A, B$ lồi, $C$ cũng là tập lồi.
>    - Do $A \cap B = \emptyset$, điểm gốc $0 \notin C$.
> 2. Chọn điểm $x_0 \in C$ và đặt $D = C - x_0$. Khi đó $D$ là lân cận mở lồi của $0$.
> 3. Xét phiếm hàm Minkowski (gauge function) của $D$: $p(x) = \inf \{ t > 0 : x/t \in D \}$.
> 4. Áp dụng dạng giải tích định lý Hahn-Banach để xây dựng phiếm hàm $f \in X^*$ bị chặn bởi $p$.
> 5. Tách thành công siêu phẳng: $f(a - b) < 0 \implies f(a) < f(b)$. Lấy supremum theo $a \in A$ ta được $\alpha = \sup_{a \in A} f(a)$.

### Bài 4: Toán tử dịch chuyển phải (Right Shift Operator)
**Đề bài**: Trên không gian Hilbert $\ell^2$, xét toán tử dịch chuyển phải $S(x_1, x_2, \dots) = (0, x_1, x_2, \dots)$.
1. Tìm toán tử liên hợp $S^*$.
2. Tìm các giá trị riêng của $S$ và $S^*$.
3. Xác định phổ $\sigma(S)$.

> [!hint]- Hướng dẫn
> 1. **Tìm $S^*$**:
>    $$ \langle Sx, y \rangle = \sum_{n=1}^\infty x_n \bar{y}_{n+1} = \langle x, (y_2, y_3, \dots) \rangle \implies S^*(y_1, y_2, \dots) = (y_2, y_3, \dots) $$
>    Toán tử $S^*$ là toán tử dịch chuyển trái (Left Shift).
> 2. **Giá trị riêng**:
>    - Đối với $S$: Phương trình $Sx = \lambda x \iff (0, x_1, x_2, \dots) = (\lambda x_1, \lambda x_2, \dots)$.
>      Từ đó suy ra $\lambda x_1 = 0$, $x_1 = \lambda x_2, \dots$. Nếu $\lambda = 0 \implies x = 0$. Nếu $\lambda \neq 0 \implies x_1 = 0 \implies x_2 = 0 \dots \implies x = 0$.
>      Vậy $S$ **không có bất kỳ giá trị riêng nào** ($\sigma_p(S) = \emptyset$).
>    - Đối với $S^*$: $S^* x = \lambda x \iff x_{n+1} = \lambda x_n \implies x_n = \lambda^{n-1} x_1$.
>      Vector $x = x_1 (1, \lambda, \lambda^2, \dots) \in \ell^2 \iff \sum |\lambda|^{2(n-1)} < \infty \iff |\lambda| < 1$.
>      Vậy mọi số phức $|\lambda| < 1$ đều là giá trị riêng của $S^*$.
> 3. **Phổ của $S$**:
>    Vì $\|S\| = 1$, phổ $\sigma(S) \subset \{\lambda \in \mathbb{C} : |\lambda| \le 1\}$.
>    Vì $\sigma(S^*) = \overline{\sigma(S)}$ và đĩa đơn vị mở $\{|\lambda| < 1\} \subset \sigma(S^*)$, cộng với tính đóng của phổ:
>    $$ \sigma(S) = \{ \lambda \in \mathbb{C} : |\lambda| \le 1 \} $$
>    Phổ của $S$ là toàn bộ đĩa đơn vị đóng.
>
---

---

## 2B. BÀI TẬP MỞ RỘNG (BREZIS, RUDIN, BERKELEY & IMC)

### Bài 5 (⭐⭐⭐ — Brezis): Phản ví dụ không gian Banach không đầy đủ & Nguyên lý bị chặn đều
**Đề bài**: Xét không gian $X = c_{00}$ (các dãy thực chỉ có hữu hạn số hạng khác $0$) với chuẩn $\|x\|_\infty = \sup_n |x_n|$. Xét dãy phiếm hàm $f_n(x) = n x_n$. Chứng minh $\sup_n |f_n(x)| < \infty$ với mọi $x \in X$ nhưng $\sup_n \|f_n\| = \infty$. Tại sao không mâu thuẫn với Nguyên lý Bị chặn đều (Banach–Steinhaus)?

> [!hint]- Hướng dẫn
> 1. Với mỗi $x \in c_{00}$, tồn tại $N$ sao cho $x_n = 0\;\forall n > N$, nên $\sup_n |f_n(x)| = \max_{1\le n\le N} n|x_n| < \infty$.
> 2. Tuy nhiên $\|f_n\| = n \to \infty$ (đạt tại $e_n$).
> 3. Không mâu thuẫn vì $(c_{00}, \|\cdot\|_\infty)$ **không đầy đủ** (không phải không gian Banach — phần bao đóng của nó là $c_0$).

### Bài 6 (⭐⭐⭐ — Brezis / Berkeley): Định lý Đồ thị Đóng (Closed Graph Theorem) cho toán tử đối xứng
**Đề bài**: Cho $H$ là không gian Hilbert và $T: H \to H$ là toán tử tuyến tính thỏa $\langle Tx, y \rangle = \langle x, Ty \rangle$ với mọi $x, y \in H$ (Định lý Hellinger–Toeplitz). Chứng minh $T$ là toán tử **liên tục (bị chặn)**.

> [!hint]- Hướng dẫn
> 1. Kiểm tra đồ thị của $T$ đóng: giả sử $x_n \to x$ và $Tx_n \to z$ trong $H$.
> 2. Với mọi $y \in H$: $\langle z, y \rangle = \lim \langle Tx_n, y \rangle = \lim \langle x_n, Ty \rangle = \langle x, Ty \rangle = \langle Tx, y \rangle$.
> 3. Suy ra $\langle z - Tx, y \rangle = 0\;\forall y \in H \implies z = Tx$. Theo Định lý Đồ thị Đóng, $T$ liên tục!

### Bài 7 (⭐⭐⭐ — Rudin): Bổ đề Riesz & Quả cầu đơn vị compact $\iff$ Hữu hạn chiều
**Đề bài**: Chứng minh rằng quả cầu đơn vị đóng $B_X = \{x \in X : \|x\| \le 1\}$ của không gian định chuẩn $X$ là tập compact khi và chỉ khi $\dim X < \infty$.

> [!hint]- Hướng dẫn
> 1. ($\Leftarrow$) Hữu hạn chiều đẳng cấu tôpô với $\mathbb{R}^n$, áp dụng Heine–Borel.
> 2. ($\Rightarrow$) Giả sử $\dim X = \infty$. Dựng quy nạp dãy $x_n \in B_X$ bằng **Bổ đề Riesz**: với $Y_n = \operatorname{span}\{x_1, \dots, x_n\} \subsetneq X$ (đóng), tồn tại $x_{n+1}$ với $\|x_{n+1}\| = 1$ và $\operatorname{dist}(x_{n+1}, Y_n) \ge 1/2$.
> 3. Khi đó $\|x_m - x_n\| \ge 1/2\;\forall m \neq n$, nên $(x_n)$ không có dãy con hội tụ $\implies B_X$ không compact.

### Bài 8 (⭐⭐⭐ — Brezis): Tính chuẩn toán tử tích phân Volterra trên $C[0, 1]$
**Đề bài**: Cho toán tử $T: C[0, 1] \to C[0, 1]$ xác định bởi $(Tf)(x) = \int_0^x f(t)\,dt$ với chuẩn $\|\cdot\|_\infty$. Tính $\|T\|$, $\|T^n\|$ và bán kính phổ $r(T) = \lim_{n\to\infty} \|T^n\|^{1/n}$.

> [!hint]- Hướng dẫn
> 1. Bằng quy nạp, $(T^n f)(x) = \frac{1}{(n-1)!}\int_0^x (x-t)^{n-1} f(t)\,dt$.
> 2. Chặn trên: $|(T^n f)(x)| \le \frac{x^n}{n!}\|f\|_\infty \le \frac{1}{n!}\|f\|_\infty$. Dấu bằng đạt tại $f \equiv 1$ và $x = 1 \implies \|T^n\| = \frac{1}{n!}$ (đặc biệt $\|T\| = 1$).
> 3. Bán kính phổ $r(T) = \lim (1/n!)^{1/n} = 0$ ($T$ là toán tử tựa lũy linh, phổ $\sigma(T) = \{0\}$).

### Bài 9 (⭐⭐⭐⭐ — Berkeley): Không gian đối ngẫu và Định lý Hahn–Banach tách điểm
**Đề bài**: Cho $M$ là không gian con đóng của không gian Banach $X$ và $x_0 \in X \setminus M$. Chứng minh tồn tại $f \in X^*$ sao cho $f|_M = 0$, $f(x_0) = 1$ và $\|f\| = \frac{1}{d}$ với $d = \operatorname{dist}(x_0, M) > 0$.

> [!hint]- Hướng dẫn
> 1. Xét $Y = M \oplus \mathbb{R} x_0$. Định nghĩa $g(m + \alpha x_0) = \alpha$ trên $Y$.
> 2. Với $\alpha \neq 0$: $\|m + \alpha x_0\| = |\alpha|\cdot\|x_0 + m/\alpha\| \ge |\alpha| d \implies |g(y)| = |\alpha| \le \frac{1}{d}\|y\|$, nên $\|g\|_Y \le 1/d$.
> 3. Chọn dãy $m_n \in M$ sao cho $\|x_0 - m_n\| \to d$: suy ra $\|g\|_Y = 1/d$. Theo Hahn–Banach, thác triển $g$ lên $f \in X^*$ bảo toàn chuẩn $\|f\| = 1/d$.

### Bài 10 (⭐⭐⭐⭐ — IMC / Hilbert): Định lý biểu diễn Riesz & Phép chiếu trực giao
**Đề bài**: Cho $K$ là tập lồi đóng khác rỗng trong không gian Hilbert $H$ và $x \in H$. Chứng minh tồn tại duy nhất $p = P_K(x) \in K$ gần $x$ nhất, và đặc trưng bởi $\operatorname{Re}\langle x - p, y - p \rangle \le 0\;\forall y \in K$.

> [!hint]- Hướng dẫn
> 1. Lấy dãy cực tiểu $y_n \in K$ với $\|x - y_n\| \to d = \operatorname{dist}(x, K)$. Áp dụng đẳng thức hình bình hành cho $x - y_n$ và $x - y_m$ (lưu ý $\frac{y_n+y_m}{2} \in K$ nên $\|x - \frac{y_n+y_m}{2}\| \ge d$): suy ra $(y_n)$ Cauchy $\implies y_n \to p \in K$.
> 2. Với mọi $y \in K$ và $t \in (0, 1)$, $p_t = (1-t)p + ty \in K$, xét hàm $\phi(t) = \|x - p_t\|^2 \ge \phi(0)$ rồi lấy đạo hàm phải tại $t = 0^+$ thu được $\operatorname{Re}\langle x - p, y - p \rangle \le 0$.

## 3. BẢNG PHÂN LOẠI DẠNG TOÁN

| Dạng bài tập | Công cụ định lý chính | Kỹ thuật mấu chốt |
|--------------|------------------------|-------------------|
| **Chứng minh không gian Banach** | Định lý chuỗi hội tụ tuyệt đối | $\sum \|x_n\| < \infty \implies \sum x_n$ hội tụ |
| **Tính chuẩn phiếm hàm/toán tử** | Định nghĩa $\|T\| = \sup_{\|x\|=1} \|Tx\|$ | Đánh giá chặn trên $\le M$, dựng dãy tiệm cận đạt cận |
| **Tính toán tử liên hợp $T^*$** | Đẳng thức $\langle Tx, y \rangle = \langle x, T^* y \rangle$ | Chuyển dịch phép toán qua vế sau của tích vô hướng |
| **Tìm phổ và giá trị riêng** | Giải phương trình $(T - \lambda I)x = 0$ | Xét đơn ánh, toàn ánh, và tính bị chặn của nghịch đảo |
| **Hội tụ yếu vs Hội tụ mạnh** | Bổ đề Riemann-Lebesgue, Biểu diễn Riesz | Trực chuẩn hóa $\implies$ hội tụ yếu về 0, chuẩn giữ nguyên |
| **Tính compact của toán tử** | Tiêu chuẩn Arzelà-Ascoli hoặc giới hạn toán tử hữu hạn chiều | $\|T_N - T\| \to 0$ với $\text{rank}(T_N) < \infty$ |

---

## 4. TIẾN ĐỘ THỰC HÀNH (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |

---

## 5. PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | | | |
| 2 | | | |

---

## 6. MẪU BÀI GIẢI OLP CHUẨN MỰC

> **Bài toán**: Cho $H$ là không gian Hilbert và dãy $(x_n) \subset H$ hội tụ yếu về $x_0 \in H$ ($x_n \rightharpoonup x_0$). Giả sử $\limsup_{n \to \infty} \|x_n\| \le \|x_0\|$. Chứng minh dãy $(x_n)$ hội tụ mạnh về $x_0$ ($\lim_{n \to \infty} \|x_n - x_0\| = 0$).
> 
> **Lời giải**:
> 1. Xét bình phương chuẩn sai số trong không gian Hilbert:
>    $$ \|x_n - x_0\|^2 = \langle x_n - x_0, x_n - x_0 \rangle = \|x_n\|^2 - \langle x_n, x_0 \rangle - \langle x_0, x_n \rangle + \|x_0\|^2 $$
> 2. Do $x_n \rightharpoonup x_0$ hội tụ yếu trong $H$, theo định nghĩa hội tụ yếu với phiếm hàm liên tục $f(x) = \langle x, x_0 \rangle$:
>    $$ \lim_{n \to \infty} \langle x_n, x_0 \rangle = \langle x_0, x_0 \rangle = \|x_0\|^2 $$
>    Tương tự, $\lim_{n \to \infty} \langle x_0, x_n \rangle = \lim_{n \to \infty} \overline{\langle x_n, x_0 \rangle} = \|x_0\|^2$.
> 3. Lấy giới hạn trên ($\limsup$) hai vế của biểu thức chuẩn sai số:
>    $$ \limsup_{n \to \infty} \|x_n - x_0\|^2 = \limsup_{n \to \infty} \left( \|x_n\|^2 - \langle x_n, x_0 \rangle - \langle x_0, x_n \rangle + \|x_0\|^2 \right) $$
>    $$ = \limsup_{n \to \infty} \|x_n\|^2 - \|x_0\|^2 - \|x_0\|^2 + \|x_0\|^2 = \limsup_{n \to \infty} \|x_n\|^2 - \|x_0\|^2 $$
> 4. Theo giả thiết $\limsup_{n \to \infty} \|x_n\| \le \|x_0\|$, ta có:
>    $$ \limsup_{n \to \infty} \|x_n - x_0\|^2 \le \|x_0\|^2 - \|x_0\|^2 = 0 $$
> 5. Vì $\|x_n - x_0\|^2 \ge 0$ với mọi $n$, ta suy ra:
>    $$ \lim_{n \to \infty} \|x_n - x_0\| = 0 $$
>    Dãy $(x_n)$ hội tụ mạnh về $x_0$ trong $H$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Functional-Analysis]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]