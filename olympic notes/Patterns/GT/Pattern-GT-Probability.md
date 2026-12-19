---
title: "[Pattern] Xác Suất & Thống Kê Trong Giải Tích - Bất Đẳng Thức Xác Suất, Luật Số Lớn, Định Lý Giới Hạn Trung Tâm & Martingale"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/xac-suat
aliases:
  - "[Pattern] Xác suất trong giải tích"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Probability]]"
  - "[[Pattern-GT-Measure-Lebesgue]]"
  - "[[Pattern-GT-Measure-Convergence]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
priority: advanced
study_status: todo
---

# 📐 XÁC SUẤT & THỐNG KÊ TRONG GIẢI TÍCH (PROBABILITY) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống công cụ Lý thuyết Xác suất hiện đại trên nền tảng Lý thuyết Độ đo phục vụ giải toán Giải tích OLP Sinh viên: Không gian xác suất Kolmogorov $(\Omega, \mathcal{F}, P)$, Biến ngẫu nhiên và hàm đặc trưng $\phi_X(t) = E[e^{itX}]$, Các bất đẳng thức xác suất kinh điển (Markov, Chebyshev, Jensen, Cauchy-Schwarz, Hoeffding), 4 dạng hội tụ của biến ngẫu nhiên ($a.s., P, L^p, d$), Luật số lớn yếu và mạnh (Khinchin & Kolmogorov), Định lý giới hạn trung tâm (CLT Lindeberg-Lévy), Kỳ vọng có điều kiện $E[X \mid \mathcal{G}]$, Lý thuyết Martingale rời rạc và Định lý dừng tùy ý Doob (Optional Stopping Theorem), cùng Phương pháp xác suất giải các bài toán giới hạn tích phân giải tích. Pattern **đặc sắc kết nối Độ đo và Giải tích tiệm cận trong kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 6-7).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Không gian xác suất ($(\Omega, \mathcal{F}, P)$), $\sigma$-đại số, biến ngẫu nhiên ($X: \Omega \to \mathbb{R}$), hàm phân phối tích lũy ($F(x) = P(X \le x)$), hàm mật độ xác suất ($f(x)$), kỳ vọng toán học ($E[X]$), phương sai ($\operatorname{Var}(X)$), hiệp phương sai ($\operatorname{Cov}(X, Y)$), tính độc lập, hàm đặc trưng ($\phi_X(t) = E[e^{itX}]$), bất đẳng thức Markov, bất đẳng thức Chebyshev, bất đẳng thức Jensen, hội tụ hầu chắc chắn ($X_n \xrightarrow{a.s.} X$), hội tụ theo xác suất ($X_n \xrightarrow{P} X$), hội tụ theo trung bình bậc $p$ ($X_n \xrightarrow{L^p} X$), hội tụ theo phân phối ($X_n \xrightarrow{d} X$), luật số lớn yếu (WLLN), luật số lớn mạnh (SLLN), định lý giới hạn trung tâm (CLT), phân phối chuẩn ($\mathcal{N}(\mu, \sigma^2)$), kỳ vọng có điều kiện ($E[X \mid \mathcal{G}]$), lọc (Filtration - $(\mathcal{F}_n)$), Martingale, Submartingale, Supermartingale, thời điểm dừng (Stopping time - $\tau$), định lý dừng tùy ý Doob (Doob's Optional Stopping Theorem), định lý hội tụ Martingale.
- **Dạng toán OLP thường gặp**:
  - Tính giới hạn của các tổng dạng $e^{-n} \sum_{k=0}^n \frac{n^k}{k!}$ hoặc tích phân phức tạp bằng cách mô hình hóa qua Định lý giới hạn trung tâm (CLT) hoặc Luật số lớn (LLN)
  - Chứng minh các bất đẳng thức giải tích bằng bất đẳng thức Jensen hoặc Chebyshev trong không gian xác suất
  - Khảo sát các chế độ hội tụ của một dãy biến ngẫu nhiên ($a.s.$ vs $P$ vs $L^p$ vs $d$)
  - Tính kỳ vọng có điều kiện $E[X \mid Y]$ và áp dụng tính chất tháp (Tower Property)
  - Thiết lập một dãy Martingale và áp dụng Định lý dừng tùy ý Doob để giải bài toán cờ bạc dừng (Gambler's Ruin) hoặc thời gian chạm biên đầu tiên
  - Sử dụng hàm đặc trưng $\phi_X(t)$ để tìm phân phối của tổng các biến ngẫu nhiên độc lập

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Không Gian Xác Suất và Biến Ngẫu Nhiên

> **Hệ tiên đề Kolmogorov**:
> Không gian xác suất là bộ ba $(\Omega, \mathcal{F}, P)$ trong đó:
> 1. $\Omega$ là không gian các biến cố sơ cấp.
> 2. $\mathcal{F}$ là một $\sigma$-đại số các tập con của $\Omega$.
> 3. $P: \mathcal{F} \to [0, 1]$ là một độ đo xác suất ($P(\Omega) = 1$, tính cộng tính đếm được).
> - **Biến ngẫu nhiên**: Ánh xạ đo được $X: \Omega \to \mathbb{R}$ (tức $X^{-1}(B) \in \mathcal{F}$ với mọi tập Borel $B \in \mathcal{B}(\mathbb{R})$).
> - **Kỳ vọng**: $E[X] = \int_\Omega X(\omega) dP(\omega)$.
>   - Biến ngẫu nhiên rời rạc: $E[X] = \sum_k x_k P(X = x_k)$.
>   - Biến ngẫu nhiên liên tục có mật độ $f(x)$: $E[X] = \int_{-\infty}^{+\infty} x f(x) dx$.
> - **Phương sai**: $\operatorname{Var}(X) = E[(X - E[X])^2] = E[X^2] - (E[X])^2$.
> - **Tính độc lập**: Các biến ngẫu nhiên $X, Y$ độc lập khi và chỉ khi $P(X \in A, Y \in B) = P(X \in A) P(Y \in B)$ với mọi tập Borel $A, B$. Khi đó:
>   $$ E[XY] = E[X] E[Y], \qquad \operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) $$

---

### 2.2. Các Bất Đẳng Thức Xác Suất Kinh Điển

| STT | Tên Bất đẳng thức | Giả thiết | Bất đẳng thức tường minh |
|-----|-------------------|-----------|--------------------------|
| **1** | **Markov** | $X \ge 0$, $\lambda > 0$ | $$ P(X \ge \lambda) \le \frac{E[X]}{\lambda} $$ |
| **2** | **Chebyshev** | $X$ có kỳ vọng $\mu$ và phương sai $\sigma^2$, $\epsilon > 0$ | $$ P(\vert X - \mu\vert \ge \epsilon) \le \frac{\operatorname{Var}(X)}{\epsilon^2} $$ |
| **3** | **Jensen** | $g: \mathbb{R} \to \mathbb{R}$ lồi, $X$ khả tích | $$ g(E[X]) \le E[g(X)] $$ |
| **4** | **Cauchy-Schwarz** | $X, Y \in L^2(P)$ | $$ (E[XY])^2 \le E[X^2] E[Y^2] $$ |
| **5** | **Cantelli (Chebyshev một phía)** | $E[X] = 0, \operatorname{Var}(X) = \sigma^2, \lambda > 0$ | $$ P(X \ge \lambda) \le \frac{\sigma^2}{\sigma^2 + \lambda^2} $$ |

---

### 2.3. Các Dạng Hội Tụ Của Biến Ngẫu Nhiên

Cho dãy biến ngẫu nhiên $\{X_n\}_{n=1}^\infty$ và biến ngẫu nhiên $X$:
1. **Hội tụ hầu chắc chắn (Almost Surely - $a.s.$)**:
   $$ X_n \xrightarrow{a.s.} X \iff P\left( \left\{ \omega \in \Omega \;\middle|\; \lim_{n \to \infty} X_n(\omega) = X(\omega) \right\} \right) = 1 $$
2. **Hội tụ theo xác suất (In Probability - $P$)**:
   $$ X_n \xrightarrow{P} X \iff \forall \epsilon > 0, \quad \lim_{n \to \infty} P(|X_n - X| \ge \epsilon) = 0 $$
3. **Hội tụ theo trung bình bậc $p$ ($L^p$ - $p \ge 1$)**:
   $$ X_n \xrightarrow{L^p} X \iff \lim_{n \to \infty} E\left[ |X_n - X|^p \right] = 0 $$
4. **Hội tụ theo phân phối (In Distribution / Weakly - $d$)**:
   $$ X_n \xrightarrow{d} X \iff \lim_{n \to \infty} F_{X_n}(x) = F_X(x) \quad \text{tại mọi điểm liên tục của } F_X $$
   Tương đương (Định lý Portmanteau): $E[g(X_n)] \to E[g(X)]$ với mọi hàm $g$ liên tục bị chặn.

```mermaid
graph TD
    as[Hoi tu hau chac chan: X_n -> a.s. X] --> P[Hoi tu theo xac suat: X_n -> P X]
    Lp[Hoi tu L^p: X_n -> L^p X] --> P
    P --> d[Hoi tu theo phan phoi: X_n -> d X]
    P -.->|Trich day con n_k| as
```

---

### 2.4. Luật Số Lớn (Laws of Large Numbers)

Cho $\{X_n\}_{n=1}^\infty$ là dãy các biến ngẫu nhiên độc lập cùng phân phối (i.i.d.) có kỳ vọng hữu hạn $E[X_1] = \mu$. Đặt tổng $S_n = \sum_{k=1}^n X_k$.
> [!theorem] **Luật Yếu Số Lớn (Khinchin's Weak Law of Large Numbers)**
> Nếu $\{X_n\}$ i.i.d. có $E[|X_1|] < \infty$, thì trung bình mẫu hội tụ theo xác suất về kỳ vọng:
> $$ \frac{S_n}{n} = \frac{1}{n} \sum_{k=1}^n X_k \xrightarrow{P} \mu \quad (n \to \infty) $$

> [!theorem] **Luật Mạnh Số Lớn (Kolmogorov's Strong Law of Large Numbers)**
> Nếu $\{X_n\}$ i.i.d. có $E[|X_1|] < \infty$, thì trung bình mẫu hội tụ hầu chắc chắn về kỳ vọng:
> $$ \frac{S_n}{n} = \frac{1}{n} \sum_{k=1}^n X_k \xrightarrow{a.s.} \mu \quad (n \to \infty) $$

---

### 2.5. Định Lý Giới Hạn Trung Tâm (CLT) & Hàm Đặc Trưng

> **Hàm đặc trưng**: $\phi_X(t) = E[e^{itX}] = \int_{-\infty}^{+\infty} e^{itx} dF_X(x)$ ($t \in \mathbb{R}$).
> - Tính chất: $\phi_{X+Y}(t) = \phi_X(t) \phi_Y(t)$ nếu $X, Y$ độc lập.
> - Hàm đặc trưng của phân phối chuẩn tắc $\mathcal{N}(0, 1)$ là $\phi(t) = e^{-t^2/2}$.
> - **Định lý Liên tục Lévy**: $X_n \xrightarrow{d} X \iff \phi_{X_n}(t) \to \phi_X(t)$ với mọi $t \in \mathbb{R}$.

> [!theorem] **Định lý Giới Hạn Trung Tâm Lindeberg-Lévy (CLT)**
> Cho $\{X_n\}_{n=1}^\infty$ là dãy các biến ngẫu nhiên i.i.d. có kỳ vọng $E[X_1] = \mu$ và phương sai hữu hạn $\operatorname{Var}(X_1) = \sigma^2 > 0$. Đặt $S_n = \sum_{k=1}^n X_k$.
> Khi đó:
> $$ Z_n = \frac{S_n - n\mu}{\sigma \sqrt{n}} \xrightarrow{d} \mathcal{N}(0, 1) \quad (n \to \infty) $$
> Nghĩa là với mọi $a < b$:
> $$ \lim_{n \to \infty} P\left( a \le \frac{S_n - n\mu}{\sigma \sqrt{n}} \le b \right) = \frac{1}{\sqrt{2\pi}} \int_a^b e^{-t^2/2} dt = \Phi(b) - \Phi(a) $$

---

### 2.6. Kỳ Vọng Có Điều Kiện và Lý Thuyết Martingale

- **Kỳ vọng có điều kiện**: Cho $(\Omega, \mathcal{F}, P)$, $X \in L^1(P)$ và $\mathcal{G} \subseteq \mathcal{F}$ là một $\sigma$-đại số con. Kỳ vọng có điều kiện $E[X \mid \mathcal{G}]$ là biến ngẫu nhiên duy nhất (sai khác một tập độ đo 0) thỏa mãn:
  1. $E[X \mid \mathcal{G}]$ đo được đối với $\mathcal{G}$.
  2. $\int_A E[X \mid \mathcal{G}] dP = \int_A X dP$ với mọi biến cố $A \in \mathcal{G}$.
  - **Tính chất tháp (Tower Property)**: Nếu $\mathcal{H} \subseteq \mathcal{G} \subseteq \mathcal{F}$, thì:
    $$ E[E[X \mid \mathcal{G}] \mid \mathcal{H}] = E[X \mid \mathcal{H}] $$

> **Định nghĩa Martingale**:
> Cho dãy các $\sigma$-đại số tăng dần $\mathcal{F}_0 \subseteq \mathcal{F}_1 \subseteq \mathcal{F}_2 \dots \subseteq \mathcal{F}$ (gọi là một lọc - filtration).
> Dãy biến ngẫu nhiên $\{M_n\}_{n=0}^\infty$ được gọi là một **Martingale** đối với $(\mathcal{F}_n)$ nếu:
> 1. $M_n$ thích nghi với $\mathcal{F}_n$ (tức $M_n$ đo được đối với $\mathcal{F}_n$).
> 2. $E[|M_n|] < \infty$ với mọi $n \ge 0$.
> 3. $E[M_{n+1} \mid \mathcal{F}_n] = M_n$ với mọi $n \ge 0$.
> - Nếu $E[M_{n+1} \mid \mathcal{F}_n] \ge M_n$: $\{M_n\}$ là **Submartingale** (kỳ vọng tăng).
> - Nếu $E[M_{n+1} \mid \mathcal{F}_n] \le M_n$: $\{M_n\}$ là **Supermartingale** (kỳ vọng giảm).

> [!theorem] **Định lý Dừng Tùy Ý Doob (Optional Stopping Theorem)**
> Cho $\{M_n\}$ là một Martingale và $\tau$ là một thời điểm dừng (Stopping Time - biến cố $\{\tau = n\} \in \mathcal{F}_n$).
> Nếu một trong các điều kiện sau được thỏa mãn:
> 1. $\tau$ bị chặn hầu chắc chắn (tức $\exists N < \infty: P(\tau \le N) = 1$).
> 2. $E[\tau] < \infty$ và tồn tại hằng số $c$ sao cho $E[|M_{n+1} - M_n| \mid \mathcal{F}_n] \le c$.
> 3. $\{M_n\}$ bị chặn đều: $|M_n| \le K$ hầu chắc chắn.
> Khi đó:
> $$ E[M_\tau] = E[M_0] $$

---

## 3. THUẬT TOÁN & BẢNG PHÂN LOẠI PHƯƠNG PHÁP XÁC SUẤT TRONG GIẢI TÍCH

| Dạng bài toán giải tích | Mô hình xác suất tương đương | Định lý áp dụng |
|-------------------------|------------------------------|-----------------|
| $\lim_{n \to \infty} \int_0^1 \dots \int_0^1 f\left(\frac{x_1+\dots+x_n}{n}\right) dx_1 \dots dx_n$ | $X_i \sim \mathcal{U}(0, 1)$ độc lập, $E[X_1] = 1/2$ | Luật số lớn: $\frac{S_n}{n} \xrightarrow{P} \frac{1}{2} \implies$ Giới hạn $= f(1/2)$ |
| $\lim_{n \to \infty} e^{-n} \sum_{k=0}^n \frac{n^k}{k!}$ | $S_n \sim \operatorname{Poisson}(n)$, $S_n = \sum_{i=1}^n X_i$ ($X_i \sim \operatorname{Poisson}(1)$) | CLT: $P(S_n \le n) = P\left(\frac{S_n - n}{\sqrt{n}} \le 0\right) \to \Phi(0) = \frac{1}{2}$ |
| Đánh giá tích phân $\int \vert f(x)\vert^p dx$ | Kỳ vọng $E[\vert X\vert^p]$ với độ đo chuẩn hóa | Bất đẳng thức Jensen, Hölder trong không gian xác suất |
| Dãy truy hồi xác suất cờ bạc dừng | Martingale bước ngẫu nhiên $S_n$ hoặc $S_n^2 - n$ | Định lý dừng tùy ý Doob: $E[S_\tau] = S_0$ |

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính Giới Hạn Tích Phân Đa Chiều bằng Luật Số Lớn
> **Đề bài**: Cho hàm số $f: [0, 1] \to \mathbb{R}$ liên tục. Tính giới hạn:
> $$ I = \lim_{n \to \infty} \int_0^1 \int_0^1 \dots \int_0^1 f\left( \frac{x_1 + x_2 + \dots + x_n}{n} \right) dx_1 dx_2 \dots dx_n $$
> 
> **Lời giải**:
> 1. Mô hình hóa bài toán qua lý thuyết xác suất:
>    Xét không gian xác suất $(\Omega, \mathcal{F}, P) = ([0, 1]^\mathbb{N}, \mathcal{B}, \lambda^\infty)$ với độ đo tích Lebesgue.
>    Gọi $X_1, X_2, \dots, X_n$ là các biến ngẫu nhiên độc lập cùng tuân theo phân phối đều trên đoạn $[0, 1]$: $X_i \sim \mathcal{U}(0, 1)$.
> 2. Tính các đặc trưng số của $X_1$:
>    $$ E[X_1] = \int_0^1 x dx = \frac{1}{2} $$
>    $$ \operatorname{Var}(X_1) = \int_0^1 x^2 dx - \left(\frac{1}{2}\right)^2 = \frac{1}{3} - \frac{1}{4} = \frac{1}{12} < \infty $$
> 3. Tích phân nhiều lớp ban đầu chính là kỳ vọng toán học của biến ngẫu nhiên $f\left(\frac{S_n}{n}\right)$:
>    $$ I_n = E\left[ f\left( \frac{S_n}{n} \right) \right], \qquad \text{với } S_n = \sum_{k=1}^n X_k $$
> 4. Theo **Luật Mạnh Số Lớn Kolmogorov**:
>    Vì dãy $\{X_n\}$ là i.i.d. có kỳ vọng hữu hạn bằng $\frac{1}{2}$:
>    $$ \frac{S_n}{n} \xrightarrow{a.s.} \frac{1}{2} \quad (n \to \infty) $$
> 5. Vì hàm $f$ liên tục trên $[0, 1]$, tính hội tụ bảo toàn qua ánh xạ liên tục:
>    $$ f\left( \frac{S_n}{n} \right) \xrightarrow{a.s.} f\left( \frac{1}{2} \right) $$
> 6. Hơn nữa, vì $f$ liên tục trên đoạn compact $[0, 1]$, $f$ bị chặn: tồn tại $M > 0$ sao cho $|f(x)| \le M$ với mọi $x \in [0, 1]$.
>    Do đó biến ngẫu nhiên $\left| f\left( \frac{S_n}{n} \right) \right| \le M$ bị chặn bởi hằng số khả tích $M$.
> 7. Áp dụng **Định lý Hội tụ Bị chặn Lebesgue (DCT)**:
>    $$ I = \lim_{n \to \infty} E\left[ f\left( \frac{S_n}{n} \right) \right] = E\left[ \lim_{n \to \infty} f\left( \frac{S_n}{n} \right) \right] = E\left[ f\left(\frac{1}{2}\right) \right] = f\left(\frac{1}{2}\right) $$
> 
> **Kết luận**: $I = f\left(\frac{1}{2}\right)$.

---

### Ví dụ 2: Ứng dụng Định Lý Giới Hạn Trung Tâm Tính Giới Hạn Chuỗi Số Poisson
> **Đề bài**: Tính giới hạn:
> $$ L = \lim_{n \to \infty} e^{-n} \sum_{k=0}^n \frac{n^k}{k!} $$
> 
> **Lời giải**:
> 1. Nhận dạng xác suất:
>    Xét biến ngẫu nhiên $Y_n$ tuân theo phân phối Poisson với tham số $\lambda = n$: $Y_n \sim \operatorname{Poisson}(n)$.
>    Hàm khối xác suất của $Y_n$ là:
>    $$ P(Y_n = k) = e^{-n} \frac{n^k}{k!} \quad (k = 0, 1, 2, \dots) $$
> 2. Biểu thức cần tính giới hạn chính là xác suất tích lũy:
>    $$ P(Y_n \le n) = \sum_{k=0}^n P(Y_n = k) = e^{-n} \sum_{k=0}^n \frac{n^k}{k!} $$
> 3. Phân tích biến ngẫu nhiên Poisson thành tổng của $n$ biến ngẫu nhiên độc lập:
>    Ta biết rằng tổng của $n$ biến ngẫu nhiên độc lập có cùng phân phối $\operatorname{Poisson}(1)$ là một biến ngẫu nhiên $\operatorname{Poisson}(n)$:
>    $$ Y_n = \sum_{i=1}^n X_i, \qquad \text{với } X_i \sim \operatorname{Poisson}(1) \text{ i.i.d.} $$
> 4. Tính kỳ vọng và phương sai của $X_1$:
>    $$ \mu = E[X_1] = 1, \qquad \sigma^2 = \operatorname{Var}(X_1) = 1 $$
> 5. Biến đổi chuẩn hóa theo CLT:
>    $$ P(Y_n \le n) = P\left( \frac{Y_n - n\mu}{\sigma \sqrt{n}} \le \frac{n - n(1)}{1 \cdot \sqrt{n}} \right) = P\left( \frac{S_n - n}{\sqrt{n}} \le 0 \right) $$
> 6. Áp dụng **Định lý Giới Hạn Trung Tâm Lindeberg-Lévy (CLT)**:
>    Biến ngẫu nhiên chuẩn hóa $Z_n = \frac{S_n - n}{\sqrt{n}}$ hội tụ theo phân phối về phân phối chuẩn tắc $\mathcal{N}(0, 1)$:
>    $$ Z_n \xrightarrow{d} Z \sim \mathcal{N}(0, 1) $$
> 7. Vì hàm phân phối tích lũy của phân phối chuẩn tắc $\Phi(x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^x e^{-t^2/2} dt$ liên tục tại điểm $x = 0$:
>    $$ L = \lim_{n \to \infty} P(Z_n \le 0) = \Phi(0) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^0 e^{-t^2/2} dt = \frac{1}{2} $$
> 
> **Kết luận**: $L = \lim_{n \to \infty} e^{-n} \sum_{k=0}^n \frac{n^k}{k!} = \frac{1}{2}$.

---

### Ví dụ 3: Ứng dụng Martingale và Định Lý Dừng Doob Giải Bài Toán Phá Sản (Gambler's Ruin)
> **Đề bài**: Một người chơi cờ bạc có số vốn ban đầu là $k$ đô la ($0 < k < N$). Ở mỗi ván chơi độc lập, người đó thắng 1 đô la với xác suất $p = 1/2$ và thua 1 đô la với xác suất $q = 1/2$. Trò chơi dừng lại khi người đó đạt được $N$ đô la (thắng) hoặc về 0 đô la (phá sản).
> 1. Tính xác suất người chơi đạt được $N$ đô la trước khi phá sản.
> 2. Tính số ván chơi trung bình cho đến khi trò chơi kết thúc.
> 
> **Lời giải**:
> 1. **Tính xác suất chiến thắng $P(\text{Thắng})$**:
>    - Gọi $X_i \in \{-1, +1\}$ là kết quả của ván chơi thứ $i$ ($P(X_i = 1) = P(X_i = -1) = 1/2$).
>    - Vốn của người chơi sau $n$ ván là: $S_n = k + \sum_{i=1}^n X_i$, với $S_0 = k$.
>    - Dãy $\{S_n\}$ là một **Martingale** vì:
>      $$ E[S_{n+1} \mid \mathcal{F}_n] = E[S_n + X_{n+1} \mid \mathcal{F}_n] = S_n + E[X_{n+1}] = S_n + 0 = S_n $$
>    - Đặt $\tau = \inf\{n \ge 0 \mid S_n = 0 \text{ hoặc } S_n = N\}$ là thời điểm trò chơi kết thúc.
>    - Biến ngẫu nhiên dừng $\tau$ có $E[\tau] < \infty$ và $|S_{n \wedge \tau}| \le N$ bị chặn đều.
>    - Theo **Định lý Dừng Tùy Ý Doob**:
>      $$ E[S_\tau] = E[S_0] = k $$
>    - Mặt khác, tại thời điểm dừng $\tau$, biến ngẫu nhiên $S_\tau$ chỉ nhận một trong hai giá trị: $N$ (với xác suất $p_k$) hoặc $0$ (với xác suất $1 - p_k$):
>      $$ E[S_\tau] = N \cdot p_k + 0 \cdot (1 - p_k) = N p_k $$
>    - Đồng nhất hai biểu thức kỳ vọng:
>      $$ N p_k = k \implies p_k = \frac{k}{N} $$
>    - Vậy xác suất người chơi đạt $N$ đô la là $p_k = \frac{k}{N}$.
> 
> 2. **Tính thời gian dừng trung bình $E[\tau]$**:
>    - Xét dãy biến ngẫu nhiên $M_n = S_n^2 - n$. Ta kiểm tra $\{M_n\}$ là một Martingale:
>      $$ E[M_{n+1} \mid \mathcal{F}_n] = E[(S_n + X_{n+1})^2 - (n + 1) \mid \mathcal{F}_n] = E[S_n^2 + 2S_n X_{n+1} + X_{n+1}^2 - n - 1 \mid \mathcal{F}_n] $$
>      Vì $E[X_{n+1}] = 0$ và $X_{n+1}^2 = 1$ hầu chắc chắn:
>      $$ E[M_{n+1} \mid \mathcal{F}_n] = S_n^2 + 0 + 1 - n - 1 = S_n^2 - n = M_n $$
>      Do đó $\{M_n\}$ là một Martingale.
>    - Áp dụng Định lý Dừng Tùy Ý Doob cho $M_n$:
>      $$ E[M_\tau] = E[M_0] \iff E[S_\tau^2 - \tau] = S_0^2 - 0 = k^2 $$
>      $$ \implies E[\tau] = E[S_\tau^2] - k^2 $$
>    - Tính $E[S_\tau^2]$:
>      $$ E[S_\tau^2] = N^2 \cdot P(S_\tau = N) + 0^2 \cdot P(S_\tau = 0) = N^2 \cdot \frac{k}{N} = k N $$
>    - Do đó:
>      $$ E[\tau] = k N - k^2 = k(N - k) $$
> 
> **Kết luận**: Xác suất thắng là $\frac{k}{N}$ và thời gian chơi trung bình là $k(N - k)$ ván.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Xác Suất & Thống Kê**
> - ❌ **Áp dụng Định lý Dừng Doob khi thời điểm dừng $\tau$ không thỏa mãn điều kiện bị chặn**: Viết $E[M_\tau] = E[M_0]$ cho một thời điểm dừng bất kỳ có thể dẫn đến nghịch lý nghiêm trọng (ví dụ chiến lược martingale nhân đôi tiền cược trong sòng bạc có thể "đảm bảo chắc chắn thắng", nhưng $E[\tau] = \infty$).
> - ❌ **Nhầm lẫn giữa các chế độ hội tụ**:
>   - $X_n \xrightarrow{P} X$ **không suy ra** $X_n \xrightarrow{a.s.} X$ (chỉ trích được dãy con $X_{n_k} \xrightarrow{a.s.} X$).
>   - $X_n \xrightarrow{d} X$ **không suy ra** $E[X_n] \to E[X]$ trừ khi dãy $\{X_n\}$ có tính khả tích đều (Uniform Integrability).
> - ❌ **Quên chuẩn hóa phương sai $\sigma\sqrt{n}$ trong CLT**:
>   Mẫu số của CLT bắt buộc phải là $\sigma\sqrt{n}$, không phải $n$ hay $\sigma n$.
> - ❌ **Đánh đồng tính độc lập và tính không tương quan**:
>   $\operatorname{Cov}(X, Y) = 0$ **không suy ra** $X, Y$ độc lập (trừ trường hợp vector ngẫu nhiên Gaussian liên hợp).

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $\{X_n\}_{n=1}^\infty$ là dãy các biến ngẫu nhiên độc lập cùng phân phối có hàm mật độ xác suất:
> $$ f(x) = \begin{cases} e^{-x} & \text{nếu } x \ge 0 \\ 0 & \text{nếu } x < 0 \end{cases} $$
> (phân phối mũ với tham số $\lambda = 1$: $X_n \sim \operatorname{Exp}(1)$).
> Đặt $M_n = \max(X_1, X_2, \dots, X_n)$.
> 1. Tìm hàm phân phối tích lũy của $M_n$.
> 2. Chứng minh rằng $\frac{M_n}{\ln n} \xrightarrow{P} 1$ khi $n \to \infty$.
> 
> **Lời giải**:
> 1. **Tìm hàm phân phối tích lũy $F_{M_n}(x)$**:
>    - Với $x \le 0$, vì $X_i \ge 0$ hầu chắc chắn, ta có $F_{M_n}(x) = P(M_n \le x) = 0$.
>    - Với $x > 0$:
>      Biến cố $\{M_n \le x\}$ xảy ra khi và chỉ khi tất cả các biến ngẫu nhiên thành phần đều nhỏ hơn hoặc bằng $x$:
>      $$ \{M_n \le x\} = \bigcap_{i=1}^n \{X_i \le x\} $$
>    - Vì các biến ngẫu nhiên $X_1, \dots, X_n$ độc lập và có cùng hàm phân phối $F(x) = \int_0^x e^{-t} dt = 1 - e^{-x}$:
>      $$ F_{M_n}(x) = P\left( \bigcap_{i=1}^n \{X_i \le x\} \right) = \prod_{i=1}^n P(X_i \le x) = [F(x)]^n = (1 - e^{-x})^n $$
>    - Vậy hàm phân phối tích lũy của $M_n$ là:
>      $$ F_{M_n}(x) = \begin{cases} (1 - e^{-x})^n & \text{nếu } x > 0 \\ 0 & \text{nếu } x \le 0 \end{cases} $$
> 
> 2. **Chứng minh $\frac{M_n}{\ln n} \xrightarrow{P} 1$**:
>    - Lấy $\epsilon \in (0, 1)$ bất kỳ. Ta cần chứng minh:
>      $$ \lim_{n \to \infty} P\left( \left| \frac{M_n}{\ln n} - 1 \right| \ge \epsilon \right) = 0 $$
>    - Ta tách xác suất thành hai phần:
>      $$ P\left( \left| \frac{M_n}{\ln n} - 1 \right| \ge \epsilon \right) = P\left( \frac{M_n}{\ln n} \le 1 - \epsilon \right) + P\left( \frac{M_n}{\ln n} \ge 1 + \epsilon \right) $$
>    - **Đánh giá phần thứ nhất**:
>      $$ P\left( \frac{M_n}{\ln n} \le 1 - \epsilon \right) = P(M_n \le (1 - \epsilon)\ln n) = \left( 1 - e^{-(1 - \epsilon)\ln n} \right)^n = \left( 1 - \frac{1}{n^{1 - \epsilon}} \right)^n $$
>      Lấy logarithm:
>      $$ \ln \left[ \left( 1 - \frac{1}{n^{1 - \epsilon}} \right)^n \right] = n \ln \left( 1 - \frac{1}{n^{1 - \epsilon}} \right) \sim n \left( -\frac{1}{n^{1 - \epsilon}} \right) = -n^\epsilon \to -\infty \quad (n \to \infty) $$
>      Do đó:
>      $$ \lim_{n \to \infty} P\left( \frac{M_n}{\ln n} \le 1 - \epsilon \right) = \lim_{n \to \infty} e^{-n^\epsilon} = 0 $$
>    - **Đánh giá phần thứ hai**:
>      $$ P\left( \frac{M_n}{\ln n} \ge 1 + \epsilon \right) = P(M_n \ge (1 + \epsilon)\ln n) = 1 - P(M_n < (1 + \epsilon)\ln n) = 1 - \left( 1 - \frac{1}{n^{1 + \epsilon}} \right)^n $$
>      Sử dụng bất đẳng thức Bernoulli $(1 - u)^n \ge 1 - nu$ với $u = \frac{1}{n^{1+\epsilon}} \in (0, 1)$:
>      $$ \left( 1 - \frac{1}{n^{1 + \epsilon}} \right)^n \ge 1 - n \cdot \frac{1}{n^{1 + \epsilon}} = 1 - \frac{1}{n^\epsilon} $$
>      Do đó:
>      $$ P\left( \frac{M_n}{\ln n} \ge 1 + \epsilon \right) \le 1 - \left( 1 - \frac{1}{n^\epsilon} \right) = \frac{1}{n^\epsilon} \to 0 \quad (n \to \infty) $$
>    - Kết hợp cả hai phần:
>      $$ \lim_{n \to \infty} P\left( \left| \frac{M_n}{\ln n} - 1 \right| \ge \epsilon \right) \le 0 + 0 = 0 $$
> 
> **Kết luận**: Dãy biến ngẫu nhiên $\frac{\max(X_1, \dots, X_n)}{\ln n}$ hội tụ theo xác suất về 1:
> $$ \frac{M_n}{\ln n} \xrightarrow{P} 1 $$

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Probability]]
- **Chuyên đề Độ đo & Lebesgue**: [[Pattern-GT-Measure-Lebesgue]]
- **Chuyên đề Hội tụ trong Độ đo**: [[Pattern-GT-Measure-Convergence]]
- **Chuyên đề Bất đẳng thức Tích phân**: [[Pattern-GT-Integral-Inequalities]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]
