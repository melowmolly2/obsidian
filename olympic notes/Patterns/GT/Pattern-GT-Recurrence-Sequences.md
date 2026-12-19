---
title: "[Pattern] Dãy Truy Hồi & Dãy Đặc Biệt - Đơn Điệu, Dãy Con Chẵn-Lẻ, Newton-Raphson, AGM & Dãy Tổng"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/day-so
aliases:
  - "[Pattern] Dãy truy hồi và dãy đặc biệt"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Recurrence-Sequences]]"
  - "[[Pattern-GT-Cesaro-Stolz]]"
  - "[[Pattern-GT-Fixed-Point]]"
  - "[[Pattern-GT-Asymptotic-Expansion]]"
priority: core
study_status: todo
---

# 📐 DÃY TRUY HỒI & DÃY ĐẶC BIỆT (RECURRENCE & SPECIAL SEQUENCES)

> **Mục đích**: Hệ thống hóa toàn bộ kỹ thuật xử lý bài toán dãy số trong OLP Toán Sinh Viên Việt Nam ngoài phạm vi Stolz-Cesàro: **dãy truy hồi tuyến tính**, **dãy phi tuyến $x_{n+1} = f(x_n)$** (cả trường hợp $f$ tăng lẫn $f$ giảm với dãy con chẵn-lẻ), **dãy Newton-Raphson & tốc độ hội tụ bậc 2**, **dãy trung bình cộng-nhân AGM**, **dãy ẩn định nghĩa bởi phương trình hoặc tổng $\sum_{k=1}^n f(k)$**, và **Định lý Toeplitz**.

---

## 1. NHẬN DẠNG (TỪ KHÓA & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: $x_{n+1} = f(x_n)$, tìm $\lim x_n$, xét tính hội tụ, dãy truy hồi tuyến tính cấp 1–2 ($u_{n+2} = a u_{n+1} + b u_n$), dãy dạng Newton ($x_{n+1} = \frac{1}{2}(x_n + \frac{A}{x_n})$ hoặc $x_{n+1} = \frac{x_n^3 + 3a^2 x_n}{3x_n^2 + a^2}$), hai dãy đan xen ($a_{n+1} = \sqrt{a_n b_n}, b_{n+1} = \frac{a_n + b_n}{2}$), $x_n$ là nghiệm của phương trình phụ thuộc $n$ ($\cos x_n = \frac{x_n}{n}$, $P_n(x_n) = 0$), dãy thỏa đẳng thức tổng ($\sum_{k=1}^n f(k) = n^2 f(n)$), dãy trung bình trọng số ($y_n = \sum_{k=1}^n c_{n,k} x_k$).
- **Dạng toán OLP thường gặp**:
  - Chứng minh dãy $x_{n+1} = f(x_n)$ hội tụ và tìm giới hạn (tách 2 nhánh $f$ đồng biến / $f$ nghịch biến)
  - Đánh giá tốc độ hội tụ siêu tuyến tính: tìm $\alpha$ sao cho $\lim n^\alpha (x_n - L)$ hữu hạn khác $0$ (hoặc chứng minh không tồn tại vì hội tụ bậc 2 / bậc 3!)
  - Tìm giới hạn dãy định nghĩa gián tiếp qua tổng tích lũy $S_n = \sum_{k=1}^n x_k$
  - Khảo sát tính đơn điệu của dãy nghiệm $c_n$ của họ đa thức $P_n(x) = 0$
  - Tính giới hạn tổng trọng số kiểu Toeplitz ($y_n = \frac{x_n}{2} + \frac{x_{n-1}}{2^2} + \dots + \frac{x_1}{2^n}$)

---

## 2. PHÂN LOẠI & ĐỊNH LÝ CỐT LÕI

### 2.1. Dãy Truy Hồi Tuyến Tính Hệ Số Hằng
1. **Cấp 1**: $u_{n+1} = a u_n + b$:
   - Nếu $a = 1$: cấp số cộng $u_n = u_0 + nb$.
   - Nếu $a \ne 1$: tìm điểm bất động $c = \frac{b}{1-a} \implies u_n - c = a^n (u_0 - c)$.
2. **Cấp 2**: $u_{n+2} = a u_{n+1} + b u_n$, phương trình đặc trưng $\lambda^2 - a\lambda - b = 0$:
   - Hai nghiệm thực phân biệt $\lambda_1, \lambda_2$: $u_n = A \lambda_1^n + B \lambda_2^n$.
   - Nghiệm kép $\lambda$: $u_n = (A + Bn)\lambda^n$.
   - Nghiệm phức $\lambda = r(\cos\varphi \pm i\sin\varphi)$: $u_n = r^n (A\cos n\varphi + B\sin n\varphi)$.
3. **Phân tuyến tính (Homographic)**: $x_{n+1} = \frac{a x_n + b}{c x_n + d}$ ($c \ne 0$):
   - Giải phương trình điểm bất động $x = \frac{ax + b}{cx + d}$ được 2 nghiệm $r_1, r_2$:
     - Nếu $r_1 \ne r_2$: đặt $y_n = \frac{x_n - r_1}{x_n - r_2} \implies y_{n+1} = q y_n$ (cấp số nhân!).
     - Nếu $r_1 = r_2 = r$: đặt $y_n = \frac{1}{x_n - r} \implies y_{n+1} = y_n + d'$ (cấp số cộng!).

### 2.2. Dãy Truy Hồi Phi Tuyến $x_{n+1} = f(x_n)$

> [!theorem] **Quy trình chuẩn khảo sát $x_{n+1} = f(x_n)$**
> 1. Tìm miền bất biến $I$ sao cho $f(I) \subseteq I$ và $x_1 \in I$ (dùng quy nạp + đạo hàm/AM-GM).
> 2. Giải phương trình điểm bất động $f(L) = L$ trên $\overline{I}$.
> 3. Xét dấu $f'(x)$ trên $I$:
>    - **Trường hợp 1 ($f$ đồng biến trên $I$)**: Dãy $(x_n)$ **đơn điệu hoàn toàn**! Chiều tăng/giảm được quyết định duy nhất bởi dấu của $x_2 - x_1$:
>      - $x_2 \ge x_1 \implies (x_n)$ tăng; $x_2 \le x_1 \implies (x_n)$ giảm.
>      - Kết hợp bị chặn (Weierstrass) $\implies$ hội tụ về một nghiệm của $f(L) = L$.
>    - **Trường hợp 2 ($f$ nghịch biến trên $I$)**: Khi đó $g(x) = f(f(x))$ **đồng biến** trên $I$!
>      - Hai dãy con $(x_{2k})$ và $(x_{2k+1})$ đều **đơn điệu ngược chiều nhau** và bị chặn, nên hội tụ về $L_1 = \lim x_{2k}$, $L_2 = \lim x_{2k+1}$.
>      - Cặp $(L_1, L_2)$ thỏa hệ:
>        $$ \begin{cases} f(L_1) = L_2 \\ f(L_2) = L_1 \end{cases} \quad (\text{hay } f(f(L)) = L). $$
>      - Nếu chứng minh được hệ chỉ có nghiệm $L_1 = L_2 = L$, thì $\lim x_n = L$!
>    - **Trường hợp 3 (Ánh xạ co — không cần $f$ đơn điệu)**: Nếu $|f'(x)| \le q < 1$ trên $I$, theo Lagrange:
>      $$ |x_{n+1} - L| = |f(x_n) - f(L)| \le q |x_n - L| \le q^n |x_1 - L| \to 0. $$

### 2.3. Kỹ Thuật "Đổi Biến Bậc Cao" Cho Dãy Newton–Halley
Khi $x_{n+1} = f(x_n)$ hội tụ về $L$ với $f'(L) = 0$ (ví dụ phương pháp Newton $x_{n+1} = x_n - \frac{g(x_n)}{g'(x_n)}$):
- Khai triển Taylor quanh $L$: $x_{n+1} - L = \frac{f^{(p)}(L)}{p!}(x_n - L)^p + \dots$ với $p \ge 2$.
- **Tốc độ hội tụ siêu lũy thừa**: $|x_n - L| \sim C^{p^n}$, nhanh hơn mọi lũy thừa $n^{-\alpha}$ và mọi cấp số nhân $q^n$!
- **Mẹo phân thức đặc biệt** (như GT 2026 Tuần 5 Bài 7): Với $x_{n+1} = \frac{x_n^3 + 3a^2 x_n}{3x_n^2 + a^2}$, lập ngay tỉ số:
  $$ \frac{x_{n+1} - a}{x_{n+1} + a} = \left(\frac{x_n - a}{x_n + a}\right)^3 \implies \frac{x_n - a}{x_n + a} = \left(\frac{x_1 - a}{x_1 + a}\right)^{3^{n-1}}! $$
  Công thức tường minh ra ngay chỉ trong 2 dòng!

### 2.4. Dãy Trung Bình Cộng – Nhân (AGM)
Cho $0 < a_0 \le b_0$, đặt $a_{n+1} = \sqrt{a_n b_n}$ và $b_{n+1} = \frac{a_n + b_n}{2}$:
1. Theo AM-GM: $a_n \le a_{n+1} \le b_{n+1} \le b_n$ với mọi $n$.
2. Do đó $(a_n)$ tăng bị chặn trên bởi $b_0$, $(b_n)$ giảm bị chặn dưới bởi $a_0$.
3. Khoảng cách giảm gấp đôi mỗi bước (thực tế hội tụ bậc 2!):
   $$ 0 \le b_{n+1} - a_{n+1} = \frac{(\sqrt{b_n} - \sqrt{a_n})^2}{2} \le \frac{b_n - a_n}{2} \implies \lim a_n = \lim b_n = \operatorname{AGM}(a_0, b_0). $$

### 2.5. Định Lý Toeplitz (Giới Hạn Dãy Trọng Số)

> [!theorem] **Định lý Toeplitz (Silverman–Toeplitz)**
> Cho ma trận trọng số $(c_{n, k})_{1 \le k \le n}$ thỏa 3 điều kiện:
> 1. Với mỗi $k$ cố định: $\lim_{n \to \infty} c_{n, k} = 0$.
> 2. $\lim_{n \to \infty} \sum_{k=1}^n c_{n, k} = 1$.
> 3. Tồn tại hằng số $M > 0$ sao cho $\sum_{k=1}^n |c_{n, k}| \le M$ với mọi $n$ *(tự động đúng với $M = 1$ nếu $c_{n, k} \ge 0$ và $\sum c_{n,k} \to 1$)*.
>
> Khi đó, nếu $\lim_{n \to \infty} x_n = L$ thì:
> $$ \lim_{n \to \infty} \sum_{k=1}^n c_{n, k} x_k = L. $$

*(Ứng dụng cực nhanh cho dạng $y_n = \frac{x_n}{2} + \frac{x_{n-1}}{2^2} + \dots + \frac{x_1}{2^n} \to L$ hoặc dùng biến đổi truy hồi $y_n = \frac{1}{2}(x_n + y_{n-1})$!)*

---

## 3. DÃY ĐỊNH NGHĨA QUA TỔNG TÍCH LŨY & PHƯƠNG TRÌNH ẨN

### 3.1. Dãy Định Nghĩa Qua Tổng $S_n = \sum_{k=1}^n x_k$
- **Ý tưởng cốt lõi**: Luôn thay $x_n = S_n - S_{n-1}$ để đưa về hệ thức truy hồi cho $S_n$ (thường ra dạng tích rút gọn **telescoping**!).
- Ví dụ kinh điển (GT 2026 Tuần 6 Bài 3): $S_n = n^2 f(n) \implies S_n = n^2(S_n - S_{n-1}) \implies \frac{S_n}{S_{n-1}} = \frac{n^2}{n^2 - 1} = \frac{n}{n-1}\cdot\frac{n}{n+1}$. Nhân từ $2$ đến $n$ rút gọn còn $S_n = S_1 \cdot \frac{2n}{n+1} \to 2 S_1 = 4$.

### 3.2. Dãy Nghiệm Của Phương Trình $P_n(x_n) = 0$
- Để so sánh $x_{n+1}$ và $x_n$, **đừng giải tường minh $x_n$** — hãy thay $x_n$ trực tiếp vào $P_{n+1}(x)$ và xét dấu $P_{n+1}(x_n)$!
- Nếu $P_{n+1}$ liên tục và đổi dấu trên $(a, x_n)$ (hoặc tăng ngặt và $P_{n+1}(x_n) > 0$), suy ra ngay $x_{n+1} < x_n$.

---

## 4. CÁC CẠM BẪY THƯỜNG GẶP

> [!warning] **Lỗi sai hay gặp trong bài Dãy số OLP**
> - ❌ **Giải $f(L) = L$ trước khi chứng minh dãy hội tụ**: Nếu chỉ lấy giới hạn hai vế mà chưa chứng minh $\lim x_n$ tồn tại, bài làm bị trừ sạch điểm!
> - ❌ **Kết luận dãy $x_{n+1} = f(x_n)$ đơn điệu khi $f$ nghịch biến**: Nếu $f$ nghịch biến, dãy sẽ **dao động quanh $L$** (không đơn điệu); bắt buộc tách $(x_{2k})$ và $(x_{2k+1})$, và **nhớ kiểm tra nghiệm của $f(f(x)) = x$ có thể sinh nghiệm ngoại lai ngoài $f(x) = x$**!
> - ❌ **Quên kiểm tra $f(L) = L$ có nhiều nghiệm**: Phải dùng thêm chặn $x_n \in [a, b]$ để loại các điểm bất động không đạt tới.
> - ❌ **Dùng Định lý Toeplitz mà quên chứng minh định lý nếu giám khảo yêu cầu sơ cấp**: Với tổng dạng $y_n = \frac{x_n}{2} + \dots + \frac{x_1}{2^n}$, chứng minh trực tiếp bằng $\varepsilon - N$ (tách tổng tại $k = N_0$) chỉ mất 5 dòng, an toàn tuyệt đối!

---

## 5. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán (GT 2026 Tuần 5 — Bài 7)**: Cho dãy $(x_n)$ xác định bởi $x_1 = 2025$ và $x_{n+1} = \frac{x_n^3 + 12 x_n}{3 x_n^2 + 4}$ ($\forall n \ge 1$).
> (a) Chứng minh $(x_n)$ hội tụ và tìm giới hạn.
> (b) Có tồn tại số $\alpha > 0$ sao cho $\lim_{n \to \infty} n^\alpha (x_n - 2)$ hữu hạn và khác $0$ không?
> (c) Đặt $y_n = \frac{x_n}{2} + \frac{x_{n-1}}{2^2} + \dots + \frac{x_1}{2^n}$. Tìm $\lim_{n \to \infty} y_n$.
>
> **Lời giải**:
> - **(a)** Ta có nhận xét đại số (với $a = 2$):
>   $$ x_{n+1} - 2 = \frac{(x_n - 2)^3}{3 x_n^2 + 4}, \qquad x_{n+1} + 2 = \frac{(x_n + 2)^3}{3 x_n^2 + 4}. $$
>   Vì $x_1 = 2025 > 2$, quy nạp suy ra $x_n > 2$ với mọi $n \ge 1$. Chia hai đẳng thức:
>   $$ \frac{x_{n+1} - 2}{x_{n+1} + 2} = \left(\frac{x_n - 2}{x_n + 2}\right)^3. $$
>   Đặt $q = \frac{x_1 - 2}{x_1 + 2} = \frac{2023}{2027} \in (0, 1)$. Bằng quy nạp:
>   $$ \frac{x_n - 2}{x_n + 2} = q^{3^{n-1}} \implies x_n = 2 \cdot \frac{1 + q^{3^{n-1}}}{1 - q^{3^{n-1}}}. $$
>   Vì $0 < q < 1$, ta có $q^{3^{n-1}} \to 0$ khi $n \to \infty$, suy ra $\lim_{n \to \infty} x_n = 2$.
> - **(b)** Từ công thức trên, $x_n - 2 = \frac{4 q^{3^{n-1}}}{1 - q^{3^{n-1}}}$.
>   Với mọi $\alpha > 0$, vì $3^{n-1} \ge n$ (với $n \ge 1$) nên:
>   $$ 0 < n^\alpha (x_n - 2) = \frac{4}{1 - q^{3^{n-1}}} \cdot n^\alpha q^{3^{n-1}} \le \frac{4}{1 - q} \cdot n^\alpha q^n \xrightarrow{n \to \infty} 0. $$
>   Do đó $\lim_{n \to \infty} n^\alpha (x_n - 2) = 0$ với mọi $\alpha > 0$: **không tồn tại** $\alpha > 0$ thỏa yêu cầu.
> - **(c)** Với mọi $\varepsilon > 0$, vì $x_n \to 2$, tồn tại $N$ sao cho $|x_k - 2| < \frac{\varepsilon}{2}$ với mọi $k > N$. Đặt $M = \max_{1 \le k \le N} |x_k - 2|$. Ta có $1 - \frac{1}{2^n} = \sum_{k=1}^n \frac{1}{2^k}$, nên với $n > N$:
>   $$ \left|y_n - 2\left(1 - \frac{1}{2^n}\right)\right| \le \sum_{k=1}^N \frac{|x_k - 2|}{2^{n-k+1}} + \sum_{k=N+1}^n \frac{|x_k - 2|}{2^{n-k+1}} \le \frac{M}{2^{n-N}} + \frac{\varepsilon}{2}. $$
>   Khi $n$ đủ lớn, $\frac{M}{2^{n-N}} < \frac{\varepsilon}{2}$ và $\frac{2}{2^n} \to 0$, suy ra $\lim_{n \to \infty} y_n = 2$. $\blacksquare$

---

## 6. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Recurrence-Sequences]]
- **Định lý Stolz-Cesàro**: [[Pattern-GT-Cesaro-Stolz]]
- **Điểm bất động & Ánh xạ co**: [[Pattern-GT-Fixed-Point]]
- **Kho bài tập giới hạn**: [[A collection of limits]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich]]
- **INDEX Master**: [[INDEX-Patterns]]
