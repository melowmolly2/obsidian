---
title: "[Pattern] Bất đẳng thức Đa thức - Đa thức Chebyshev, Bất đẳng thức Markov, Bernstein & Nội suy Lagrange"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/da-thuc
aliases:
  - "[Pattern] Bất đẳng thức đa thức"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Polynomial-Inequalities]]"
  - "[[Pattern-DS-Quadratic-Forms]]"
  - "[[Pattern-GT-Uniform-Convergence]]"
priority: core
study_status: todo
---

# 📐 BẤT ĐẲNG THỨC ĐA THỨC (POLYNOMIAL INEQUALITIES) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống định lý và kỹ thuật ước lượng giải tích - đại số trên không gian đa thức: Đa thức Chebyshev loại 1 và loại 2, Tính chất Minimax cực trị của đa thức Chebyshev, Bất đẳng thức Markov về đạo hàm trên đoạn biên $[-1, 1]$, Bất đẳng thức Bernstein trên khoảng trong $(-1, 1)$ và trên đường tròn phức, Bất đẳng thức Markov cho đạo hàm cấp cao $P^{(k)}(x)$, Bất đẳng thức chặn hệ số của đa thức, Phương pháp nội suy Lagrange tại các nút cực trị Chebyshev, và Bất đẳng thức Remez. Pattern **đỉnh cao kết nối Đại số và Giải tích, thường xuyên xuất hiện ở các câu phân loại cao trong kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2020, 2018, 2014, DS 2026 Đợt 2).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Đa thức một biến ($P \in \mathbb{R}_n[x]$), chuẩn cực đại trên đoạn ($\|P\|_{[-1, 1]} = \max_{x \in [-1, 1]} |P(x)| \le 1$), đa thức Chebyshev loại 1 ($T_n(x) = \cos(n \arccos x)$), đa thức monic chuẩn hóa ($\widetilde{T}_n(x) = 2^{1-n} T_n(x)$), các điểm cực trị Chebyshev ($x_k = \cos\frac{k\pi}{n}$), đạo hàm tại mút biên ($T_n'(1) = n^2$), bất đẳng thức Markov ($|P'(x)| \le n^2$), bất đẳng thức Bernstein ($|P'(x)| \le \frac{n}{\sqrt{1-x^2}}$), bất đẳng thức Markov cho đạo hàm cấp $k$ ($|P^{(k)}(x)| \le T_n^{(k)}(1)$), bất đẳng thức Bernstein cho đa thức lượng giác ($|T'(\theta)| \le n \max |T(\theta)|$), đa thức giải tích phức trên đĩa đơn vị ($|P'(z)| \le n$), bất đẳng thức hệ số ($|a_n| \le 2^{n-1}$), nội suy Lagrange (Lagrange Interpolation), bất đẳng thức Remez.
- **Dạng toán OLP thường gặp**:
  - Cho đa thức $P(x)$ bậc $n$ thỏa mãn $|P(x)| \le 1$ với mọi $x \in [-1, 1]$. Tìm giá trị lớn nhất của $|P'(x)|$, $|P'(1)|$ hoặc $|P''(x)|$
  - Tìm đa thức monic $P(x) = x^n + a_{n-1}x^{n-1} + \dots + a_0$ có chuẩn cực đại $\|P\|_{[-1, 1]}$ nhỏ nhất (Định lý Minimax Chebyshev)
  - Ước lượng các hệ số $|a_k|$ của đa thức bị chặn trên $[-1, 1]$
  - Chứng minh bất đẳng thức chứa giá trị của đa thức tại một điểm ngoài đoạn: $|P(x_0)| \le |T_n(x_0)|$ khi $|x_0| > 1$
  - Bài toán cực trị biên với điều kiện cố định một điểm: ví dụ $P(1) = 1$ và $|P(x)| \le 1$ trên $[-1, 1]$, tìm $\max P'(1)$
  - Ứng dụng nội suy Lagrange tại các nghiệm hoặc cực trị của đa thức Chebyshev để chặn tổng các đạo hàm

---


> [!info] Minh họa trực quan
> ![[viz_olp_chebyshev_oscillation.png]]
> *Minh họa tính dao động đều (equioscillation) của đa thức Chebyshev chuẩn hóa trên $[-1, 1]$*

## 2. CÁC ĐỊNH LÝ VÀ HỆ THỐNG CÔNG THỨC CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Đa thức Chebyshev Loại 1 ($T_n(x)$)

> **Định nghĩa**: Với mọi số nguyên $n \ge 0$ và $x \in [-1, 1]$, đặt $x = \cos\theta$ ($\theta \in [0, \pi]$). Đa thức Chebyshev loại 1 bậc $n$ được xác định bởi:
> $$ T_n(x) = \cos(n \theta) = \cos(n \arccos x) $$
> Khi mở rộng ra ngoài đoạn $[-1, 1]$ ($|x| \ge 1$):
> $$ T_n(x) = \cosh(n \operatorname{arcosh} x) = \frac{1}{2} \left[ (x + \sqrt{x^2 - 1})^n + (x - \sqrt{x^2 - 1})^n \right] $$

> [!theorem] **Các Tính chất Cơ bản của Đa thức Chebyshev $T_n(x)$**
> 1. **Hệ thức truy hồi 3 số hạng**:
>    $$ T_0(x) = 1, \qquad T_1(x) = x, \qquad T_{n+1}(x) = 2x T_n(x) - T_{n-1}(x) \quad (n \ge 1) $$
> 2. **Hệ số bậc cao nhất**: Hệ số dẫn đầu của $T_n(x)$ là:
>    $$ a_n = 2^{n-1} \quad (n \ge 1) $$
> 3. **Miền giá trị**: Trên đoạn $[-1, 1]$, ta luôn có:
>    $$ |T_n(x)| \le 1 \quad (\forall x \in [-1, 1]) $$
> 4. **Các điểm cực trị (Alternation / Equioscillation points)**:
>    $T_n(x)$ đạt giá trị $\pm 1$ tại đúng $n + 1$ điểm đan dấu:
>    $$ x_k = \cos\frac{k\pi}{n}, \qquad T_n(x_k) = (-1)^k \quad (k = 0, 1, 2, \dots, n) $$
> 5. **Các nghiệm của $T_n(x)$**:
>    $T_n(x) = 0$ tại $n$ nghiệm đơn thực trong khoảng $(-1, 1)$:
>    $$ x_k' = \cos\frac{(2k - 1)\pi}{2n} \quad (k = 1, 2, \dots, n) $$
> 6. **Giá trị và Đạo hàm tại các mút biên**:
>    - $T_n(1) = 1, \qquad T_n(-1) = (-1)^n$
>    - $T_n'(1) = n^2, \qquad T_n'(-1) = (-1)^{n-1} n^2$
>    - $T_n''(1) = \frac{n^2(n^2 - 1)}{3}, \qquad T_n''(-1) = (-1)^n \frac{n^2(n^2 - 1)}{3}$
>    - Tổng quát tại $x = 1$: $T_n^{(k)}(1) = \frac{n^2(n^2 - 1^2)(n^2 - 2^2) \dots (n^2 - (k-1)^2)}{1 \cdot 3 \cdot 5 \dots (2k - 1)}$

---

### 2.2. Tính chất Minimax Cực trị của Đa thức Chebyshev

> [!theorem] **Định lý Cực trị Chebyshev (Chebyshev Alternation Theorem)**
> Trong tất cả các đa thức monic (hệ số bậc cao nhất bằng 1) bậc $n$ trên trường số thực $\mathbb{R}[x]$:
> $$ P(x) = x^n + a_{n-1}x^{n-1} + \dots + a_0 $$
> đa thức monic có chuẩn cực đại trên $[-1, 1]$ nhỏ nhất chính là đa thức Chebyshev chuẩn hóa:
> $$ \widetilde{T}_n(x) = \frac{1}{2^{n-1}} T_n(x) $$
> Do đó, với mọi đa thức monic $P(x)$ bậc $n$, ta luôn có bất đẳng thức:
> $$ \max_{x \in [-1, 1]} |P(x)| \ge \frac{1}{2^{n-1}} $$
> Đẳng thức xảy ra khi và chỉ khi $P(x) = \widetilde{T}_n(x)$.

---

### 2.3. Bất đẳng thức Markov (A. A. Markov, 1889)

> [!theorem] **Bất đẳng thức Đạo hàm Markov**
> Cho $P(x)$ là đa thức bậc $n$ với hệ số thực ($P \in \mathbb{R}_n[x]$) thỏa mãn:
> $$ |P(x)| \le 1 \quad (\forall x \in [-1, 1]) $$
> Khi đó, đạo hàm của $P(x)$ bị chặn trên toàn đoạn $[-1, 1]$ bởi:
> $$ |P'(x)| \le n^2 \quad (\forall x \in [-1, 1]) $$
> **Điều kiện đạt cực trị**:
> Đẳng thức $|P'(x)| = n^2$ xảy ra khi và chỉ khi:
> 1. $x = 1$ và $P(x) = \pm T_n(x)$
> 2. hoặc $x = -1$ và $P(x) = \pm T_n(x)$

> [!theorem] **Bất đẳng thức Markov cho Đạo hàm Cấp cao (V. A. Markov, 1892)**
> Dưới cùng điều kiện $|P(x)| \le 1$ trên $[-1, 1]$, với mọi cấp đạo hàm $k \in \{1, 2, \dots, n\}$:
> $$ \max_{x \in [-1, 1]} |P^{(k)}(x)| \le T_n^{(k)}(1) = \frac{n^2(n^2 - 1^2)(n^2 - 2^2) \dots (n^2 - (k-1)^2)}{1 \cdot 3 \cdot 5 \dots (2k - 1)} $$
> Đặc biệt với đạo hàm cấp hai ($k = 2$):
> $$ |P''(x)| \le \frac{n^2(n^2 - 1)}{3} \quad (\forall x \in [-1, 1]) $$

---

### 2.4. Bất đẳng thức Bernstein (S. N. Bernstein, 1912)

Trong khi bất đẳng thức Markov đạt chặn tối ưu $n^2$ tại hai đầu mút $x = \pm 1$, thì ở bên trong khoảng $(-1, 1)$, đạo hàm của đa thức tăng trưởng chậm hơn rất nhiều và được kiểm soát bởi Bất đẳng thức Bernstein.

> [!theorem] **Bất đẳng thức Bernstein cho Đa thức Thực trên $(-1, 1)$**
> Cho $P \in \mathbb{R}_n[x]$ thỏa mãn $|P(x)| \le 1$ với mọi $x \in [-1, 1]$. Khi đó:
> $$ |P'(x)| \le \frac{n}{\sqrt{1 - x^2}} \quad (\forall x \in (-1, 1)) $$
> *So sánh*:
> - Tại $x = 0$: Bernstein cho $|P'(0)| \le n$, tốt hơn rất nhiều so với chặn Markov $n^2$!
> - Khi $x \to \pm 1$: Chặn $\frac{n}{\sqrt{1-x^2}} \to \infty$, khi đó chặn Markov $|P'(x)| \le n^2$ sẽ thế chỗ để tạo thành chặn hữu hạn tại biên.

> [!theorem] **Bất đẳng thức Bernstein cho Đa thức Lượng giác**
> Cho đa thức lượng giác bậc $n$:
> $$ T(\theta) = a_0 + \sum_{k=1}^n (a_k \cos k\theta + b_k \sin k\theta) $$
> Khi đó:
> $$ \max_{\theta \in [0, 2\pi]} |T'(\theta)| \le n \max_{\theta \in [0, 2\pi]} |T(\theta)| $$
> Đẳng thức xảy ra khi $T(\theta) = \sin(n\theta + \phi)$.

> [!theorem] **Bất đẳng thức Bernstein cho Đa thức Phức trên Đĩa Đơn vị**
> Cho đa thức phức $P(z) = a_n z^n + \dots + a_0$ thỏa mãn $|P(z)| \le 1$ với mọi $|z| \le 1$. Khi đó:
> $$ |P'(z)| \le n \quad (\forall |z| \le 1) $$
> Đẳng thức xảy ra khi và chỉ khi $P(z) = e^{i\alpha} z^n$.

---

### 2.5. Bất đẳng thức Chặn Hệ số của Đa thức

> [!theorem] **Bất đẳng thức Hệ số theo Chuẩn trên Đoạn**
> Cho đa thức $P(x) = \sum_{k=0}^n a_k x^k \in \mathbb{R}_n[x]$ thỏa mãn $|P(x)| \le 1$ với mọi $x \in [-1, 1]$.
> 1. **Hệ số bậc cao nhất**:
>    $$ |a_n| \le 2^{n-1} $$
>    Đẳng thức xảy ra khi và chỉ khi $P(x) = \pm T_n(x)$.
> 2. **Hệ số bậc kế tiếp**:
>    $$ |a_{n-1}| \le n 2^{n-2} $$
> 3. **Tổng quát mọi hệ số**:
>    Với mọi $k \in \{0, 1, \dots, n\}$, hệ số $|a_k|$ luôn bị chặn bởi giá trị tuyệt đối của hệ số bậc $k$ của đa thức Chebyshev $T_n(x)$ (nếu $n - k$ chẵn) hoặc $T_{n-1}(x)$ (nếu $n - k$ lẻ).

---

### 2.6. Phương pháp Nội suy Lagrange tại các Nút Chebyshev

Cho $n + 1$ nút Chebyshev cực trị: $x_k = \cos\frac{k\pi}{n}$ ($k = 0, 1, \dots, n$).
Mọi đa thức $P \in \mathbb{R}_n[x]$ đều được biểu diễn duy nhất qua công thức nội suy Lagrange:
$$ P(x) = \sum_{k=0}^n P(x_k) L_k(x), \qquad \text{với } L_k(x) = \prod_{j \neq k} \frac{x - x_j}{x_k - x_j} $$
Lấy đạo hàm hai vế:
$$ P'(x) = \sum_{k=0}^n P(x_k) L_k'(x) \implies |P'(x)| \le \sum_{k=0}^n |P(x_k)| |L_k'(x)| \le \left( \max_{t \in [-1, 1]} |P(t)| \right) \sum_{k=0}^n |L_k'(x)| $$
Tại mút $x = 1$, ta tính được chính xác:
$$ \sum_{k=0}^n |L_k'(1)| = T_n'(1) = n^2 $$
Đây chính là con đường chứng minh chặt chẽ và kinh điển nhất của **Bất đẳng thức Markov**!

---

## 3. BẢNG PHÂN LOẠI & THUẬT TOÁN CHỌN PHƯƠNG PHÁP

```mermaid
graph TD
    A["Bất đẳng thức Đa thức: |P(x)| <= 1 trên -1, 1"] --> B{"Yêu cầu đánh giá đại lượng nào?"}
    B -- "Đạo hàm tại mút biên x = 1 hoặc -1" --> C["Dùng BĐT Markov: |P'(1)| <= n^2, cực trị T_n"]
    B -- "Đạo hàm bên trong khoảng (-1, 1)" --> D["Dùng BĐT Bernstein: |P'(x)| <= n / sqrt(1-x^2)"]
    B -- "Đạo hàm cấp k >= 2" --> E["Dùng BĐT Markov bậc k: |P^(k)(x)| <= T_n^(k)(1)"]
    B -- "Hệ số dẫn đầu a_n hoặc monic" --> F["Dùng Tính chất Minimax Chebyshev: ||P|| >= 1/2^(n-1)"]
    B -- "Điểm ngoài đoạn |x_0| > 1" --> G["Dùng So sánh Chebyshev: |P(x_0)| <= |T_n(x_0)|"]
    B -- "Đa thức lượng giác hoặc biến phức" --> H["Đổi biến x = cos theta hoặc dùng Giải tích phức"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính Đạo hàm của Đa thức Chebyshev tại Mút Biên
> **Đề bài**: Cho đa thức Chebyshev loại 1 $T_n(x) = \cos(n \arccos x)$ với $x \in [-1, 1]$.
> 1. Chứng minh rằng $T_n'(1) = n^2$.
> 2. Tính đạo hàm cấp hai $T_n''(1)$.
> 
> **Lời giải**:
> 1. **Tính $T_n'(1)$**:
>    - Đổi biến $x = \cos\theta$ với $\theta \in [0, \pi]$. Khi đó $T_n(\cos\theta) = \cos(n\theta)$.
>    - Lấy đạo hàm hai vế theo biến $\theta$:
>      $$ \frac{d}{d\theta} \left[ T_n(\cos\theta) \right] = T_n'(\cos\theta) \cdot (-\sin\theta) $$
>      Mặt khác:
>      $$ \frac{d}{d\theta} \left[ \cos(n\theta) \right] = -n \sin(n\theta) $$
>    - Do đó, với mọi $\theta \in (0, \pi)$:
>      $$ T_n'(\cos\theta) = \frac{n \sin(n\theta)}{\sin\theta} $$
>    - Khi $x \to 1^-$, ta có $\theta \to 0^+$. Lấy giới hạn:
>      $$ T_n'(1) = \lim_{\theta \to 0^+} \frac{n \sin(n\theta)}{\sin\theta} = n \lim_{\theta \to 0^+} \frac{\sin(n\theta)}{n\theta} \cdot \frac{\theta}{\sin\theta} \cdot n = n \cdot 1 \cdot 1 \cdot n = n^2 $$
> 
> 2. **Tính $T_n''(1)$**:
>    - Lấy khai triển Taylor của $\sin(n\theta)$ và $\sin\theta$ khi $\theta \to 0$:
>      $$ \sin(n\theta) = n\theta - \frac{n^3\theta^3}{6} + O(\theta^5) $$
>      $$ \sin\theta = \theta - \frac{\theta^3}{6} + O(\theta^5) $$
>    - Do đó:
>      $$ T_n'(\cos\theta) = \frac{n\theta \left( 1 - \frac{n^2\theta^2}{6} + O(\theta^4) \right)}{\theta \left( 1 - \frac{\theta^2}{6} + O(\theta^4) \right)} = n \left( 1 - \frac{n^2\theta^2}{6} \right) \left( 1 + \frac{\theta^2}{6} \right) + O(\theta^4) $$
>      $$ = n \left[ 1 - \frac{n^2 - 1}{6} \theta^2 + O(\theta^4) \right] = n^2 - \frac{n^2(n^2 - 1)}{6} \theta^2 + O(\theta^4) $$
>    - Mặt khác, khai triển theo $x = \cos\theta = 1 - \frac{\theta^2}{2} + O(\theta^4)$:
>      $$ T_n'(x) = T_n'(1) + T_n''(1)(x - 1) + O((x - 1)^2) = n^2 + T_n''(1) \left( -\frac{\theta^2}{2} \right) + O(\theta^4) $$
>    - Đồng nhất hệ số của $\theta^2$:
>      $$ -\frac{1}{2} T_n''(1) = -\frac{n^2(n^2 - 1)}{6} \implies T_n''(1) = \frac{n^2(n^2 - 1)}{3} $$
> 
> **Kết luận**: $T_n'(1) = n^2$ và $T_n''(1) = \frac{n^2(n^2 - 1)}{3}$.

---

### Ví dụ 2: Chứng minh Bất đẳng thức Bernstein qua Chuỗi Fourier
> **Đề bài**: Cho đa thức $P \in \mathbb{R}_n[x]$ thỏa mãn $|P(x)| \le 1$ với mọi $x \in [-1, 1]$. Chứng minh rằng:
> $$ |P'(x)| \le \frac{n}{\sqrt{1 - x^2}} \quad (\forall x \in (-1, 1)) $$
> 
> **Lời giải**:
> 1. Đặt $x = \cos\theta$ với $\theta \in (0, \pi)$.
>    Xét hàm số lượng giác $f(\theta) = P(\cos\theta)$.
> 2. Vì $P(x)$ là đa thức bậc $n$ theo $x$, hàm $f(\theta)$ là một đa thức lượng giác chẵn bậc $n$:
>    $$ f(\theta) = \sum_{k=0}^n a_k \cos(k\theta) $$
> 3. Do giả thiết $|P(x)| \le 1$ với mọi $x \in [-1, 1]$, ta có:
>    $$ |f(\theta)| = |P(\cos\theta)| \le 1 \quad (\forall \theta \in \mathbb{R}) $$
> 4. Áp dụng **Bất đẳng thức Bernstein cho đa thức lượng giác**:
>    $$ \max_{\theta \in \mathbb{R}} |f'(\theta)| \le n \max_{\theta \in \mathbb{R}} |f(\theta)| \le n \cdot 1 = n $$
> 5. Mặt khác, theo công thức đạo hàm hàm hợp:
>    $$ f'(\theta) = \frac{d}{d\theta} \left[ P(\cos\theta) \right] = P'(\cos\theta) \cdot (-\sin\theta) $$
>    Do đó:
>    $$ |f'(\theta)| = |P'(\cos\theta)| \cdot \sin\theta \quad (\text{vì } \sin\theta > 0 \text{ trên } (0, \pi)) $$
> 6. Kết hợp với đánh giá $|f'(\theta)| \le n$:
>    $$ |P'(\cos\theta)| \cdot \sin\theta \le n \implies |P'(\cos\theta)| \le \frac{n}{\sin\theta} $$
> 7. Thay lại $\cos\theta = x$ và $\sin\theta = \sqrt{1 - \cos^2\theta} = \sqrt{1 - x^2}$:
>    $$ |P'(x)| \le \frac{n}{\sqrt{1 - x^2}} \quad (\forall x \in (-1, 1)) $$
>    Bất đẳng thức được chứng minh hoàn toàn!

---

### Ví dụ 3: Cực trị Biên với Điều kiện $P(1) = 1$ (Kỷ yếu OLP)
> **Đề bài**: Cho $P(x)$ là đa thức bậc $n$ với hệ số thực thỏa mãn:
> 1. $P(1) = 1$
> 2. $|P(x)| \le 1$ với mọi $x \in [-1, 1]$
> Tìm giá trị lớn nhất có thể của $P'(1)$.
> 
> **Lời giải**:
> 1. Xét đa thức Chebyshev loại 1: $T_n(x)$. Ta có $T_n(1) = 1$ và $|T_n(x)| \le 1$ với mọi $x \in [-1, 1]$.
>    Đạo hàm tại 1 là:
>    $$ T_n'(1) = n^2 $$
> 2. Ta sẽ chứng minh rằng với mọi đa thức $P(x)$ thỏa mãn giả thiết đề bài:
>    $$ P'(1) \le n^2 $$
> 3. Chứng minh:
>    - Theo Bất đẳng thức Markov: với mọi đa thức $P \in \mathbb{R}_n[x]$ thỏa mãn $|P(x)| \le 1$ trên $[-1, 1]$, ta luôn có:
>      $$ |P'(1)| \le n^2 \implies -n^2 \le P'(1) \le n^2 $$
>    - Đẳng thức $P'(1) = n^2$ đạt được khi $P(x) = T_n(x)$.
>    - Kiểm tra lại điều kiện của $T_n(x)$:
>      $T_n(1) = 1$ (thỏa mãn điều kiện 1) và $|T_n(x)| \le 1$ trên $[-1, 1]$ (thỏa mãn điều kiện 2).
> 
> **Kết luận**: Giá trị lớn nhất của $P'(1)$ là $n^2$, đạt được khi và chỉ khi $P(x) = T_n(x)$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Bất đẳng thức Đa thức**
> - ❌ **Nhầm lẫn phạm vi áp dụng giữa Markov và Bernstein**:
>   - Bất đẳng thức Markov $|P'(x)| \le n^2$ áp dụng cho **toàn bộ đoạn đóng $[-1, 1]$** (đạt dấu bằng tại biên $x = \pm 1$).
>   - Bất đẳng thức Bernstein $|P'(x)| \le \frac{n}{\sqrt{1-x^2}}$ chỉ áp dụng cho **khoảng mở $(-1, 1)$** (tại biên mẫu số bằng 0).
> - ❌ **Áp dụng công thức Chebyshev khi miền xét không phải $[-1, 1]$**:
>   Nếu đa thức bị chặn trên đoạn $[a, b]$, bắt buộc phải thực hiện phép đổi biến affin:
>   $$ u(x) = \frac{2x - (a + b)}{b - a} \in [-1, 1] $$
>   Khi đó đạo hàm bị nhân thêm thừa số $\frac{2}{b-a}$:
>   $$ |P'(x)| \le n^2 \cdot \frac{2}{b - a} \max_{t \in [a, b]} |P(t)| $$
> - ❌ **Quên hệ số dẫn đầu của $T_n(x)$**:
>   Hệ số bậc cao nhất của $T_n(x)$ là $2^{n-1}$ (với $n \ge 1$), **không phải** bằng 1 hay $2^n$.
> - ❌ **Nhầm lẫn bất đẳng thức Bernstein thực và phức**:
>   - Trên đường tròn phức $|z| \le 1$: $|P'(z)| \le n \max |P(z)|$.
>   - Trên đoạn thực $[-1, 1]$: $|P'(x)| \le \frac{n}{\sqrt{1-x^2}}$.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $P(x)$ là đa thức monic bậc $n$ với hệ số thực ($P(x) = x^n + a_{n-1}x^{n-1} + \dots + a_0$).
> Chứng minh rằng:
> $$ \max_{x \in [-1, 1]} |P(x)| \ge \frac{1}{2^{n-1}} $$
> Dấu bằng xảy ra khi nào?
> 
> **Lời giải**:
> 1. Xét đa thức Chebyshev chuẩn hóa bậc $n$:
>    $$ \widetilde{T}_n(x) = \frac{1}{2^{n-1}} T_n(x) $$
>    Vì hệ số dẫn đầu của $T_n(x)$ là $2^{n-1}$, nên $\widetilde{T}_n(x)$ là một đa thức monic bậc $n$.
> 2. Đa thức $\widetilde{T}_n(x)$ đạt cực trị tại $n + 1$ điểm đan dấu trên đoạn $[-1, 1]$:
>    $$ x_k = \cos\frac{k\pi}{n} \quad (k = 0, 1, 2, \dots, n) $$
>    với giá trị tương ứng:
>    $$ \widetilde{T}_n(x_k) = \frac{1}{2^{n-1}} T_n(x_k) = \frac{(-1)^k}{2^{n-1}} $$
>    Chuẩn cực đại của $\widetilde{T}_n(x)$ trên $[-1, 1]$ là:
>    $$ \|\widetilde{T}_n\|_{[-1, 1]} = \max_{x \in [-1, 1]} |\widetilde{T}_n(x)| = \frac{1}{2^{n-1}} $$
> 3. Giả sử phản chứng rằng tồn tại một đa thức monic $P(x)$ bậc $n$ thỏa mãn:
>    $$ \max_{x \in [-1, 1]} |P(x)| < \frac{1}{2^{n-1}} $$
>    Điều này có nghĩa là với mọi $x \in [-1, 1]$:
>    $$ -\frac{1}{2^{n-1}} < P(x) < \frac{1}{2^{n-1}} $$
> 4. Xét đa thức hiệu:
>    $$ Q(x) = \widetilde{T}_n(x) - P(x) $$
>    - Vì cả $\widetilde{T}_n(x)$ và $P(x)$ đều là các đa thức monic bậc $n$, nên số hạng $x^n$ bị triệt tiêu:
>      $$ \deg Q \le n - 1 $$
> 5. Xét giá trị của $Q(x)$ tại $n + 1$ điểm cực trị $x_k$ ($k = 0, 1, \dots, n$):
>    - Với $k$ chẵn: $\widetilde{T}_n(x_k) = \frac{1}{2^{n-1}}$. Do $P(x_k) < \frac{1}{2^{n-1}}$, ta có:
>      $$ Q(x_k) = \widetilde{T}_n(x_k) - P(x_k) = \frac{1}{2^{n-1}} - P(x_k) > 0 $$
>    - Với $k$ lẻ: $\widetilde{T}_n(x_k) = -\frac{1}{2^{n-1}}$. Do $P(x_k) > -\frac{1}{2^{n-1}}$, ta có:
>      $$ Q(x_k) = \widetilde{T}_n(x_k) - P(x_k) = -\frac{1}{2^{n-1}} - P(x_k) < 0 $$
> 6. Do đó, dãy giá trị $\{Q(x_0), Q(x_1), Q(x_2), \dots, Q(x_n)\}$ luân phiên đổi dấu $n$ lần.
>    Theo **Định lý giá trị trung gian**, trên mỗi khoảng mở $(x_{k+1}, x_k)$ ($k = 0, 1, \dots, n - 1$), đa thức liên tục $Q(x)$ có ít nhất một nghiệm thực.
>    Vì có $n$ khoảng mở rời nhau như vậy, đa thức $Q(x)$ có ít nhất $n$ nghiệm thực phân biệt.
> 7. Mặt khác, ta đã chỉ ra ở bước 4 rằng $\deg Q \le n - 1$.
>    Một đa thức có bậc không vượt quá $n - 1$ mà có ít nhất $n$ nghiệm phân biệt thì bắt buộc phải là **đa thức không**:
>    $$ Q(x) \equiv 0 \implies P(x) \equiv \widetilde{T}_n(x) $$
>    Nhưng khi $P(x) \equiv \widetilde{T}_n(x)$ thì $\max |P(x)| = \frac{1}{2^{n-1}}$, mâu thuẫn với giả thiết phản chứng $\max |P(x)| < \frac{1}{2^{n-1}}$.
> 
> **Kết luận**:
> Với mọi đa thức monic $P(x)$ bậc $n$, ta luôn có:
> $$ \max_{x \in [-1, 1]} |P(x)| \ge \frac{1}{2^{n-1}} $$
> Đẳng thức xảy ra khi và chỉ khi $P(x) = \widetilde{T}_n(x) = \frac{1}{2^{n-1}} T_n(x)$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Polynomial-Inequalities]]
- **Chuyên đề Dạng toàn phương**: [[Pattern-DS-Quadratic-Forms]]
- **Chuyên đề Hội tụ đều**: [[Pattern-GT-Uniform-Convergence]]
- **MOC Đại số**: [[02-MOC-Dai-So#3️⃣ ĐA THỨC & TỔ HỢP (Chuyên sâu - Thường xuất hiện)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]
