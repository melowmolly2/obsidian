---
tags:
  - probability-statistics
  - random-variables
  - distributions
  - clt
  - week-06-07
---

# Chương 4 - Biến ngẫu nhiên, Phân phối thông dụng và Định lý giới hạn

Quay lại: [[MOC - Xác suất thống kê]] | Trước: [[Chương 3 - Nền tảng Xác suất và Định lý Bayes]] | Tiếp theo: [[Chương 5 - Phân phối mẫu, Ước lượng và Bootstrap]] | Nguồn: `week06.pdf`, `week07.pdf`

> [!abstract] Mục tiêu chương 4 (Tuần 06–07)
> Định lượng hóa kết quả ngẫu nhiên qua **Biến ngẫu nhiên (rời rạc & liên tục)**, thành thạo tính **Kỳ vọng, Phương sai**, nhận diện chính xác mô hình từ các **phân phối xác suất kinh điển**, và vận dụng **Bất đẳng thức Chebyshev**, **Luật số lớn yếu** và **Định lý giới hạn trung tâm (CLT)**.

---

## 1. Biến ngẫu nhiên rời rạc & Liên tục (PMF, PDF, CDF)

### 1.1. Biến ngẫu nhiên rời rạc (Discrete RV)
- **Biến ngẫu nhiên**: hàm $X: \Omega \to \mathbb{R}$.
- **Hàm khối xác suất (PMF)**: $p_X(x) = P(X = x)$ thỏa mãn:
  1. $p_X(x) \ge 0 \;\forall x$.
  2. $\sum_{x} p_X(x) = 1$.
- **Hàm phân phối tích lũy (CDF)**: $F_X(x) = P(X \le x) = \sum_{t \le x} p_X(t)$ (hàm bậc thang không giảm từ $0$ đến $1$).

### 1.2. Biến ngẫu nhiên liên tục (Continuous RV)
- **Hàm mật độ xác suất (PDF)** $f_X(x)$ thỏa:
  1. $f_X(x) \ge 0 \;\forall x \in \mathbb{R}$.
  2. $\int_{-\infty}^{+\infty} f_X(x)\,dx = 1$.
- Xác suất trên đoạn: $P(a \le X \le b) = \int_a^b f_X(x)\,dx$.
- **Lưu ý quan trọng**: Với biến liên tục, **$P(X = c) = 0$** tại mọi điểm đơn lẻ $c$, nên $P(a \le X \le b) = P(a < X < b)$!
- **CDF liên tục**: $F_X(x) = P(X \le x) = \int_{-\infty}^x f_X(t)\,dt \implies f_X(x) = F_X'(x)$ (tại điểm khả vi) và $P(a \le X \le b) = F_X(b) - F_X(a)$.

---

## 2. Kỳ vọng, Phương sai & Tính chất (Tuần 07)

### 2.1. Định nghĩa & Công thức tính nhanh
- **Kỳ vọng (Mean / Expectation)** $\mu = E(X)$:
  - Rời rạc: $E(X) = \sum_x x \, p_X(x)$ (Tổng quát: $E[g(X)] = \sum_x g(x)\,p_X(x)$).
  - Liên tục: $E(X) = \int_{-\infty}^{+\infty} x \, f_X(x)\,dx$ (Tổng quát: $E[g(X)] = \int_{-\infty}^{+\infty} g(x)\,f_X(x)\,dx$).
- **Phương sai (Variance)**:
  $$\operatorname{Var}(X) = E\big[(X - \mu)^2\big] = E(X^2) - \big[E(X)\big]^2$$
- **Độ lệch chuẩn (Standard Deviation)**: $\sigma = \operatorname{SD}(X) = \sqrt{\operatorname{Var}(X)}$.

### 2.2. Các tính chất vàng của Kỳ vọng & Phương sai
Với mọi hằng số $a, b, c$ và biến ngẫu nhiên $X, Y$:
1. **Tính tuyến tính của Kỳ vọng (KHÔNG cần độc lập!)**:
   $$E(aX + b) = aE(X) + b, \qquad E(X + Y) = E(X) + E(Y)$$
2. **Biến đổi Phương sai & SD**:
   $$\operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X), \qquad \operatorname{SD}(aX + b) = |a|\operatorname{SD}(X)$$
3. **Phương sai của tổng/hiệu KHI $X, Y$ ĐỘC LẬP**:
   $$\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y), \qquad \operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$$
   *(Cảnh báo: Dù là hiệu $X - Y$, phương sai VẪN CỘNG chứ không trừ vì $\operatorname{Var}(-Y) = (-1)^2\operatorname{Var}(Y) = +\operatorname{Var}(Y)$!)*
4. **Với $n$ BNN độc lập cùng phân phối (i.i.d.)** $X_1, \dots, X_n$ có trung bình $\mu$, phương sai $\sigma^2$:
   - Tổng $S_n = \sum_{i=1}^n X_i$: $E(S_n) = n\mu$, $\operatorname{Var}(S_n) = n\sigma^2$, $\operatorname{SD}(S_n) = \sqrt{n}\,\sigma$.
   - Trung bình mẫu $\bar{X}_n = \frac{1}{n}S_n$: $E(\bar{X}_n) = \mu$, $\operatorname{Var}(\bar{X}_n) = \frac{\sigma^2}{n}$, $\operatorname{SD}(\bar{X}_n) = \frac{\sigma}{\sqrt{n}}$.

---

## 3. Các phân phối xác suất thông dụng

![[viz_xstk_distributions.png]]
*Hình dạng 4 phân phối xác suất cốt lõi: Nhị thức, Poisson, Chuẩn (với quy tắc 68–95–99.7%) và Mũ.*

### 3.1. Bảng phân phối Rời rạc (Tuần 06)
| Phân phối | Ký hiệu | Hàm khối xác suất $P(X = k)$ | $E(X)$ | $\operatorname{Var}(X)$ | Tình huống nhận dạng |
|---|---|---|---|---|---|
| **Đều rời rạc** | $\text{Unif}\{1,\dots,m\}$ | $\frac{1}{m}$ ($k=1,\dots,m$) | $\frac{m+1}{2}$ | $\frac{m^2-1}{12}$ | Gieo 1 xúc xắc cân đối |
| **Bernoulli** | $\text{Bern}(p)$ | $p^k(1-p)^{1-k}$ ($k\in\{0,1\}$) | $p$ | $p(1-p)$ | 1 phép thử Thành công / Thất bại |
| **Nhị thức** | $\text{Binom}(n, p)$ | $\binom{n}{k} p^k (1-p)^{n-k}$ ($0 \le k \le n$) | $np$ | $np(1-p)$ | Số lần thành công trong $n$ phép thử **độc lập** (hoặc rút **có hoàn lại**) |
| **Hình học** | $\text{Geom}(p)$ | $(1-p)^{k-1} p$ ($k = 1, 2, \dots$) | $\frac{1}{p}$ | $\frac{1-p}{p^2}$ | Số phép thử Bernoulli độc lập cho tới lần **thành công đầu tiên** *(không nhớ)* |
| **Siêu bội** | $\text{Hypergeom}(N, K, n)$ | $\frac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$ | $n\frac{K}{N}$ | $n\frac{K}{N}\left(1-\frac{K}{N}\right)\frac{N-n}{N-1}$ | Rút $n$ vật **KHÔNG hoàn lại** từ tổng $N$ vật ($K$ vật loại 1) |
| **Poisson** | $\text{Pois}(\lambda)$ | $\frac{e^{-\lambda}\lambda^k}{k!}$ ($k = 0, 1, 2, \dots$) | $\lambda$ | $\lambda$ | Số sự kiện hiếm xảy ra trong một khoảng thời gian/không gian cố định |

> [!tip] Nhị thức vs Siêu bội & Xấp xỉ Poisson
> - **Rút có hoàn lại** (hoặc tổng thể $N$ rất lớn so với mẫu $n$, thường $n \le 0.05 N$) $\implies$ **Nhị thức**. **Rút không hoàn lại** từ tổng thể hữu hạn nhỏ $\implies$ **Siêu bội**.
> - Khi $n$ lớn, $p$ nhỏ (thường $n \ge 20, p \le 0.05$): $\text{Binom}(n, p) \approx \text{Pois}(\lambda = np)$.

### 3.2. Phân phối Liên tục (Tuần 07)
| Phân phối | Ký hiệu | Hàm mật độ $f_X(x)$ | $E(X)$ | $\operatorname{Var}(X)$ |
|---|---|---|---|---|
| **Đều liên tục** | $\mathcal{U}(a, b)$ | $\frac{1}{b-a}$ trên $(a, b)$, ngoài bằng $0$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ |
| **Mũ** | $\operatorname{Exp}(\lambda)$ ($\lambda > 0$) | $\lambda e^{-\lambda x}$ với $x \ge 0$ (ngoài bằng $0$) | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ |
| **Chuẩn (Normal)** | $\mathcal{N}(\mu, \sigma^2)$ | $\frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$ | $\mu$ | $\sigma^2$ |

- **Phân phối Mũ $\operatorname{Exp}(\lambda)$**: Mô hình hóa **thời gian chờ** giữa các sự kiện Poisson (tốc độ $\lambda > 0$). Hàm phân phối tích lũy $F_X(x) = 1 - e^{-\lambda x}$ ($x \ge 0$), suy ra xác suất đuôi phải rất gọn: $P(X > x) = e^{-\lambda x}$, và độ lệch chuẩn $\operatorname{SD}(X) = \frac{1}{\lambda} = E(X)$. *(Lưu ý: `np.random.default_rng().exponential(scale)` và `scipy.stats.expon(scale=1/lambda)` dùng tham số `scale` $= \frac{1}{\lambda}$ là kỳ vọng, không phải $\lambda$!)*.
  - *Mối liên hệ Poisson – Mũ:* Nếu số sự kiện trong khoảng $[0, t]$ tuân theo $N(t) \sim \operatorname{Pois}(\lambda t)$, thì thời gian chờ $T$ tới sự kiện đầu tiên thỏa $P(T > t) = P(N(t) = 0) = e^{-\lambda t} \implies F_T(t) = 1 - e^{-\lambda t} \implies T \sim \operatorname{Exp}(\lambda)$ (và có tính chất **không nhớ**: $P(T > s + t \mid T > s) = P(T > t)$).
- **Tổng hai BNN độc lập — Phép tích chập (Convolution):** Cho $X, Y$ độc lập và $Z = X + Y$:
  - *Rời rạc:* $P(Z = z) = \sum_{x} P(X = x)\,P(Y = z - x)$.
  - *Liên tục:* $f_Z(z) = (f_X * f_Y)(z) = \int_{-\infty}^{\infty} f_X(x)\,f_Y(z - x)\,dx$.
- **Giới thiệu phân phối $\chi^2_k$ và $t_k$**: Dùng làm phân phối tham chiếu cho thống kê mẫu trong suy diễn ở Chương 5–6 ($\chi^2_k$ lệch phải trên $(0, \infty)$ là tổng bình phương $k$ biến chuẩn tắc độc lập; $t_k$ đối xứng quanh $0$ với đuôi dày hơn chuẩn tắc, hội tụ về $\mathcal{N}(0,1)$ khi $k \to \infty$).

- **Chuẩn hóa (Standardization)**: Nếu $X \sim \mathcal{N}(\mu, \sigma^2)$ thì:
  $$Z = \frac{X - \mu}{\sigma} \sim \mathcal{N}(0, 1)$$
  Tính xác suất: $P(X \le x) = \Phi\left(\frac{x-\mu}{\sigma}\right)$ với $\Phi(-z) = 1 - \Phi(z)$.
- **Quy tắc thực nghiệm 68 – 95 – 99.7**:
  - $P(|X - \mu| \le 1\sigma) \approx 68\%$; $\quad P(|X - \mu| \le 2\sigma) \approx 95\%$; $\quad P(|X - \mu| \le 3\sigma) \approx 99.7\%$.

> [!warning] Chú ý ký hiệu tham số thứ hai của $\mathcal{N}(\mu, \sigma^2)$
> Trong slide `UET.MAT1052` (và `Midterm_Review.pdf` Bài 6): $\mathcal{N}(\mu, \sigma^2)$ ghi **tham số thứ hai là PHƯƠNG SAI $\sigma^2$** (nên phải lấy căn $\sqrt{\sigma^2}$ mới ra độ lệch chuẩn $\sigma$!). Trong khi `scipy.stats.norm(loc=mu, scale=sigma)` lại nhận **độ lệch chuẩn `scale = sigma`**!

---

## 4. Bất đẳng thức & Các định lý giới hạn (Tuần 07)

### 4.1. Bất đẳng thức Markov & Chebyshev (Không cần biết dạng phân phối!)
- **Markov** (cho $X \ge 0$, $a > 0$): $P(X \ge a) \le \frac{E(X)}{a}$.
- **Chebyshev** (cho $X$ bất kỳ có $\mu, \sigma^2$ hữu hạn, $k > 0$):
  $$P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2} \iff P(|X - \mu| < k\sigma) \ge 1 - \frac{1}{k^2}$$

### 4.2. Luật số lớn yếu (WLLN) & Luật số lớn mạnh (SLLN)
Với $X_1, \dots, X_n$ i.i.d. có $E(X_i) = \mu$, $\operatorname{Var}(X_i) = \sigma^2 < \infty$:
- **Luật số lớn yếu (WLLN — Hội tụ theo xác suất):**
  $$\forall \varepsilon > 0, \quad \lim_{n \to \infty} P(|\bar{X}_n - \mu| \ge \varepsilon) = 0$$
- **Luật số lớn mạnh (SLLN — Hội tụ hầu chắc chắn):**
  $$P\!\left(\lim_{n \to \infty} \bar{X}_n = \mu\right) = 1$$
  *(SLLN mạnh hơn WLLN: khẳng định với xác suất $1$, bản thân dãy $\bar{X}_n$ hội tụ điểm về $\mu$).*

### 4.3. Định lý giới hạn trung tâm (Central Limit Theorem — CLT)
Với $X_1, \dots, X_n$ i.i.d. có $E(X_i) = \mu$ và $\operatorname{Var}(X_i) = \sigma^2 \in (0, \infty)$ (bất kể phân phối gốc $X_i$ là gì, miễn $n$ đủ lớn, thường $n \ge 30$):
$$\frac{\bar{X}_n - \mu}{\sigma / \sqrt{n}} = \frac{S_n - n\mu}{\sigma\sqrt{n}} \;\xrightarrow{d}\; \mathcal{N}(0, 1)$$
Tức xấp xỉ thực hành:
$$\bar{X}_n \approx \mathcal{N}\left(\mu,\; \frac{\sigma^2}{n}\right), \qquad S_n \approx \mathcal{N}(n\mu,\; n\sigma^2)$$
- **Hệ quả cho tổng/tỷ lệ Bernoulli**: Nếu $X \sim \text{Binom}(n, p)$ với $np \ge 10$ và $n(1-p) \ge 10$, thì $\hat{p} = \frac{X}{n} \approx \mathcal{N}\left(p,\; \frac{p(1-p)}{n}\right)$.
