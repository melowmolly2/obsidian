---
title: "[Pattern-Ex] XSTK - Hội tụ, LLN, CLT, Hàm đặc trưng - Bài tập & Gợi ý"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/xstk
  - OLP/xac-suat-thong-ke
aliases:
  - "[Pattern-Ex] Probability Convergence"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-XSTK-Convergence-Modes]]"
priority: advanced
study_status: todo
---

# 🎯 XSTK - HỘI TỤ - BÀI TẬP & GỢI Ý GIẢI

> **Cách dùng**: Làm bài → Chấm điểm → Điền cột "Sai/Đúng" → Ghi chú lỗi → Review theo spaced repetition.

---

## 1. DANH SÁCH BÀI TẬP (Từ các nguồn)

| STT | Nguồn | Bài | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|-----|----------|-------|--------|------------|----------|-------------|
| 1 | Kỷ yếu 2023 | XSTK Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=30\|OTSV2023_Ky_yeu.pdf]] | 30 | ⭐⭐ | | | In prob vs a.s. |
| 2 | Kỷ yếu 2022 | XSTK Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=28\|OTSV2022_Ky_yeu.pdf]] | 28 | ⭐⭐⭐ | | | LLN/CLT |
| 3 | Kỷ yếu 2019 | XSTK Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=20\|OTSV2019_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | Characteristic function |
| 4 | Kỷ yếu 2018 | XSTK Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=22\|OTSV2018_Ky_yeu.pdf]] | 22 | ⭐⭐⭐ | | | Martingale cơ bản |
| 5 | `Tai Lieu XSTK.pdf` | Chương 4 | *(Chưa có PDF: `Tai Lieu XSTK.pdf`)* | 40 | ⭐⭐ | | | Tổng hợp |
| 6 | Tự tạo | $X_n = \frac{1}{n} \sum_{i=1}^n Y_i$, $Y_i \sim Cauchy$ | | | ⭐⭐⭐ | | | Không có LLN/CLT |
| 7 | Tự tạo | $X_n \xrightarrow{P} X$, $Y_n \xrightarrow{P} Y \Rightarrow X_n+Y_n \xrightarrow{P} X+Y$ | | | ⭐⭐ | | | Slutsky |
| 8 | Tự tạo | $\phi_X(t) = e^{-\vert t\vert}$ tìm phân phối | | | ⭐⭐ | | | Cauchy |
| 9 | Tự tạo | $S_n = \sum_{i=1}^n X_i$, $X_i \sim Bernoulli(p)$ CLT | | | ⭐⭐ | | | De Moivre-Laplace |
| 10 | Tự tạo | Borel-Cantelli lemma ứng dụng | | | ⭐⭐⭐ | | | $\sum P(A_n) < \infty$ |
| 11 | Durrett | Hội tụ theo phân phối về hằng số $\iff$ Hội tụ theo xác suất | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Durrett | So sánh hội tụ $L^2$, theo xác suất và hầu chắc chắn | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Billingsley | Định lý liên tục Lévy chứng minh luật Poisson từ Nhị thức | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Durrett / Berkeley | Phương pháp Delta (Delta Method) từ CLT | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC / Durrett | Luật số lớn mạnh (SLLN) với điều kiện moment bậc 4 hữu hạn | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

> **Mức độ**: ⭐ Cơ bản | ⭐⭐ Trung bình | ⭐⭐⭐ Khó (OLP) | ⭐⭐⭐⭐ Rất khó (Vòng 2,3)

---

## 2. GỢI Ý GIẢI CHI TIẾT (Key Steps)

### Bài 1: Kỷ yếu 2023 - In prob vs a.s.
**Đề bài**: $X_n$ độc lập, $P(X_n=1)=1/n$, $P(X_n=0)=1-1/n$. Xét hội tụ của $X_n$.
> [!hint]- Hướng dẫn
> 1. $P(|X_n-0| > \epsilon) = P(X_n=1) = 1/n \to 0 \Rightarrow X_n \xrightarrow{P} 0$.
> 2. $\sum P(X_n=1) = \sum 1/n = \infty$. Borel-Cantelli 2 (độc lập): $P(X_n=1 \text{ i.o.}) = 1$.
> 3. $X_n$ KHÔNG hội tụ a.s. về 0 (vô hạn lần bằng 1).
> 4. Kết luận: In prob có, a.s. không.
>
> **Lời giải tóm tắt**: $X_n \xrightarrow{P} 0$, nhưng $\sum 1/n = \infty$ $\to$ Borel-Cantelli 2 $\to$ KHÔNG a.s.

---

### Bài 2: Kỷ yếu 2022 - LLN/CLT
**Đề bài**: $X_i$ i.i.d. $E[X_1]=2, Var(X_1)=9$. Tìm giới hạn phân phối của $\frac{S_n - 2n}{3\sqrt{n}}$.
> [!hint]- Hướng dẫn
> 1. $S_n = \sum_{i=1}^n X_i$. $E[S_n]=2n, Var(S_n)=9n$.
> 2. Chuẩn hóa: $\frac{S_n - 2n}{3\sqrt{n}} = \frac{S_n - E[S_n]}{\sqrt{Var(S_n)}}$.
> 3. CLT (Lindeberg-Lévy): $\xrightarrow{d} N(0,1)$.
>
> **Lời giải tóm tắt**: Chuẩn hóa $\to N(0,1)$.

---

### Bài 3: Kỷ yếu 2019 - Characteristic function
**Đề bài**: $X \sim N(0,1)$. Tìm hàm đặc trưng của $Y = X^2$.
> [!hint]- Hướng dẫn
> 1. $\phi_X(t) = e^{-t^2/2}$.
> 2. $Y = X^2 \sim \chi^2_1$ (chi-square 1 d.f.).
> 3. $\phi_Y(t) = E[e^{itX^2}] = \int_{-\infty}^\infty e^{itx^2} \frac{e^{-x^2/2}}{\sqrt{2\pi}} dx$.
> 3. Complete the square: $itx^2 - x^2/2 = -x^2(1/2 - it) = -x^2(1-2it)/2$.
> 4. Gaussian integral: $\int e^{-ax^2/2} dx = \sqrt{2\pi/a}$ với $a=1-2it$.
> 5. $\phi_Y(t) = \frac{1}{\sqrt{1-2it}}$.
>
> **Lời giải tóm tắt**: Gaussian integral $\to \phi_Y(t) = (1-2it)^{-1/2}$ (chi-square 1).

---

### Bài 4: Kỷ yếu 2018 - Martingale cơ bản
**Đề bài**: $X_n = \prod_{i=1}^n Y_i$ với $Y_i$ i.i.d., $P(Y_i=2)=P(Y_i=1/2)=1/2$. CMR $(X_n)$ martingale w.r.t. $\mathcal{F}_n = \sigma(Y_1,...,Y_n)$.
> [!hint]- Hướng dẫn
> 1. $E[Y_i] = 1$. $E[|X_n|] = E[X_n] = 1 < \infty$.
> 2. $E[X_{n+1}|\mathcal{F}_n] = X_n E[Y_{n+1}|\mathcal{F}_n] = X_n E[Y_{n+1}] = X_n$ (vì $Y_{n+1}$ độc lập $\mathcal{F}_n$).
> 3. $\Rightarrow$ Martingale.
>
> **Lời giải tóm tắt**: $E[Y]=1$, độc lập $\to E[X_{n+1}|\mathcal{F}_n] = X_n$.

---

### Bài 5: `Tai Lieu XSTK.pdf` - Tổng hợp
**Đề bài**: Chương 4 bài tập.
> [!hint]- Hướng dẫn
> - Borel-Cantelli lemmas
> - LLN weak/strong
> - CLT Lindeberg-Lévy
> - Characteristic function inversion
> - Martingale: Doob inequality, optional stopping
>
> **Lời giải tóm tắt**: Xem chi tiết trong PDF.

---

### Bài 6: Tự tạo - Cauchy không có LLN/CLT
**Đề bài**: $X_i \sim Cauchy(0,1)$ i.i.d. $S_n = \sum_{i=1}^n X_i$. Xét $\frac{S_n}{n}$ và $\frac{S_n}{n}$ chuẩn hóa.
> [!hint]- Hướng dẫn
> 1. $\phi_{Cauchy}(t) = e^{-|t|}$. $\phi_{S_n}(t) = e^{-n|t|}$.
> 2. $\frac{S_n}{n}$ có $\phi(t) = e^{-|t|}$ $\Rightarrow$ $\frac{S_n}{n} \sim Cauchy(0,1)$ (KHÔNG hội tụ về hằng số).
> 3. Không có LLN (vì $E|X|=\infty$).
> 4. CLT cũng không áp dụng (vì $Var=\infty$).
> 5. $\frac{S_n}{n}$ luôn có phân phối Cauchy, không hội tụ về $N(0,1)$.
>
> **Lời giải tóm tắt**: Cauchy: $E|X|=\infty$, $Var=\infty$ $\to$ KHÔNG LLN, KHÔNG CLT, $\frac{S_n}{n} \sim Cauchy$.

---

### Bài 7: Tự tạo - Slutsky theorem
**Đề bài**: $X_n \xrightarrow{P} X$, $Y_n \xrightarrow{P} Y$. CMR $X_n+Y_n \xrightarrow{P} X+Y$ và $X_n Y_n \xrightarrow{P} XY$.
> [!hint]- Hướng dẫn
> 1. $|X_n+Y_n - (X+Y)| \le |X_n-X| + |Y_n-Y|$.
> 2. $\forall \epsilon>0, P(|X_n+Y_n-(X+Y)|>\epsilon) \le P(|X_n-X|>\epsilon/2) + P(|Y_n-Y|>\epsilon/2) \to 0$.
> 3. Product: $|X_n Y_n - XY| \le |X_n||Y_n-Y| + |Y||X_n-X|$. Bounded in prob + convergence $\to 0$.
>
> **Lời giải tóm tắt**: Triangle inequality cho sum, product decomposition.

---

### Bài 8: Tự tạo - $\phi_X(t) = e^{-|t|}$ tìm phân phối
**Đề bài**: Xác định phân phối của $X$ với $\phi_X(t) = e^{-|t|}$.
> [!hint]- Hướng dẫn
> $f_X(x) = \frac{1}{\pi(1+x^2)}$.
>
> **Lời giải tóm tắt**: Cauchy(0,1).

---

### Bài 9: Tự tạo - De Moivre-Laplace (Binomial CLT)
**Đề bài**: $X_i \sim Bernoulli(p)$ i.i.d. $S_n = \sum X_i$. Tìm giới hạn phân phối của $\frac{S_n - np}{\sqrt{np(1-p)}}$.
> [!hint]- Hướng dẫn
> 1. $E[X_1]=p, Var=p(1-p)$.
> 2. CLT: $\frac{S_n - np}{\sqrt{np(1-p)}} \xrightarrow{d} N(0,1)$.
> 3. Đây là định lý De Moivre-Laplace (CLT đặc biệt cho Binomial).
>
> **Lời giải tóm tắt**: Binomial CLT $\to N(0,1)$.

---

### Bài 10: Tự tạo - Borel-Cantelli ứng dụng
**Đề bài**: $A_n$ độc lập, $P(A_n) = 1/n^2$. CMR $P(A_n \text{ i.o.}) = 0$.
> [!hint]- Hướng dẫn
> 1. $\sum P(A_n) = \sum 1/n^2 < \infty$.
> 2. Borel-Cantelli 1: $\sum P(A_n) < \infty \Rightarrow P(A_n \text{ i.o.}) = 0$.
> 3. Nghĩa là gần chắc chỉ có hữu hạn $A_n$ xảy ra.
>
> **Lời giải tóm tắt**: $\sum 1/n^2 < \infty \to$ Borel-Cantelli 1 $\to$ i.o. probability 0.

---

## 2B. BÀI TẬP MỞ RỘNG (DURRETT, BILLINGSLEY, BERKELEY & IMC)

### Bài 11 (⭐⭐⭐ — Durrett): Hội tụ theo phân phối về hằng số $\iff$ Hội tụ theo xác suất
**Đề bài**: Chứng minh nếu $X_n \xrightarrow{d} c$ (trong đó $c \in \mathbb{R}$ là hằng số tất định), thì $X_n \xrightarrow{P} c$. Cho ví dụ chứng tỏ điều này sai nếu giới hạn $X$ không phải hằng số.

> [!hint]- Hướng dẫn
> 1. Với mọi $\varepsilon > 0$, hàm phân phối $F_c(x) = \mathbf{1}_{x \ge c}$ liên tục tại $c - \varepsilon$ và $c + \varepsilon$.
> 2. Theo định nghĩa hội tụ theo phân phối: $F_{X_n}(c - \varepsilon) \to F_c(c - \varepsilon) = 0$ và $F_{X_n}(c + \varepsilon) \to F_c(c + \varepsilon) = 1$.
> 3. Do đó $\mathbb{P}(|X_n - c| > \varepsilon) \le \mathbb{P}(X_n \le c - \varepsilon) + \mathbb{P}(X_n > c + \varepsilon) = F_{X_n}(c-\varepsilon) + (1 - F_{X_n}(c+\varepsilon)) \to 0 \implies X_n \xrightarrow{P} c$.
> 4. **Phản ví dụ**: lấy $X \sim \operatorname{Bernoulli}(1/2)$ và $X_n = 1 - X$ với mọi $n$. Khi đó $X_n \stackrel{d}{=} X$ nên $X_n \xrightarrow{d} X$, nhưng $|X_n - X| = |1 - 2X| \equiv 1$, nên $X_n \not\xrightarrow{P} X$!

### Bài 12 (⭐⭐⭐ — Durrett): So sánh hội tụ $L^2$, theo xác suất và hầu chắc chắn
**Đề bài**: Cho dãy biến ngẫu nhiên độc lập $\{X_n\}$ với $\mathbb{P}(X_n = n) = \frac{1}{n^2}$ và $\mathbb{P}(X_n = 0) = 1 - \frac{1}{n^2}$. Xét sự hội tụ của $X_n$ về $0$ theo bốn chế độ: hầu chắc chắn (a.s.), theo xác suất ($P$), trong $L^1$, và trong $L^2$.

> [!hint]- Hướng dẫn
> 1. **Hầu chắc chắn (a.s.)**: $\sum_{n=1}^\infty \mathbb{P}(X_n \ne 0) = \sum_{n=1}^\infty \frac{1}{n^2} < \infty$. Theo Borel–Cantelli 1, $\mathbb{P}(X_n \ne 0 \text{ i.o.}) = 0 \implies X_n \xrightarrow{\text{a.s.}} 0$ (kéo theo $X_n \xrightarrow{P} 0$).
> 2. **Trong $L^1$**: $\mathbb{E}[|X_n|] = n \cdot \frac{1}{n^2} = \frac{1}{n} \to 0 \implies X_n \xrightarrow{L^1} 0$.
> 3. **Trong $L^2$**: $\mathbb{E}[X_n^2] = n^2 \cdot \frac{1}{n^2} = 1 \not\to 0 \implies X_n$ **không** hội tụ trong $L^2$!

### Bài 13 (⭐⭐⭐⭐ — Billingsley): Định lý liên tục Lévy chứng minh luật Poisson từ Nhị thức
**Đề bài**: Cho $X_n \sim \operatorname{Bin}(n, p_n)$ với $n p_n \to \lambda > 0$. Dùng hàm đặc trưng $\varphi_{X_n}(t)$ và Định lý liên tục Lévy, chứng minh $X_n \xrightarrow{d} \operatorname{Poisson}(\lambda)$.

> [!hint]- Hướng dẫn
> 1. Hàm đặc trưng của $X_n \sim \operatorname{Bin}(n, p_n)$ là $\varphi_{X_n}(t) = \left(1 - p_n + p_n e^{it}\right)^n = \left(1 + \frac{n p_n (e^{it} - 1)}{n}\right)^n$.
> 2. Khi $n \to \infty$, vì $n p_n \to \lambda$, ta có $\varphi_{X_n}(t) \to \exp\left(\lambda(e^{it} - 1)\right)$ với mọi $t \in \mathbb{R}$.
> 3. Nhận ra $\varphi(t) = e^{\lambda(e^{it} - 1)}$ là hàm đặc trưng của phân phối $\operatorname{Poisson}(\lambda)$ (liên tục tại $t = 0$). Theo Định lý liên tục Lévy, $X_n \xrightarrow{d} \operatorname{Poisson}(\lambda)$.

### Bài 14 (⭐⭐⭐⭐ — Durrett / Berkeley): Phương pháp Delta (Delta Method) từ CLT
**Đề bài**: Cho $X_1, X_2, \dots$ i.i.d. có $\mathbb{E}[X_1] = \mu > 0$ và $\operatorname{Var}(X_1) = \sigma^2 \in (0, \infty)$. Đặt $\bar{X}_n = \frac{1}{n}\sum_{i=1}^n X_i$. Tìm phân phối giới hạn của $\sqrt{n}(\bar{X}_n^2 - \mu^2)$ và $\sqrt{n}(\ln \bar{X}_n - \ln \mu)$ khi $n \to \infty$.

> [!hint]- Hướng dẫn
> 1. Theo CLT, $\sqrt{n}(\bar{X}_n - \mu) \xrightarrow{d} \mathcal{N}(0, \sigma^2)$, và theo LLN, $\bar{X}_n \xrightarrow{P} \mu$.
> 2. **Với $g(x) = x^2$**: $\sqrt{n}(\bar{X}_n^2 - \mu^2) = (\bar{X}_n + \mu) \cdot \sqrt{n}(\bar{X}_n - \mu)$. Vì $\bar{X}_n + \mu \xrightarrow{P} 2\mu$, theo Định lý Slutsky, biểu thức hội tụ theo phân phối về $\mathcal{N}(0, 4\mu^2 \sigma^2)$.
> 3. **Với $g(x) = \ln x$** (Delta Method $g'(\mu) = 1/\mu$): dùng Taylor $\ln \bar{X}_n - \ln \mu = \frac{1}{\xi_n}(\bar{X}_n - \mu)$ với $\xi_n$ giữa $\bar{X}_n$ và $\mu \implies \frac{1}{\xi_n} \xrightarrow{P} \frac{1}{\mu}$. Theo Slutsky, $\sqrt{n}(\ln\bar{X}_n - \ln\mu) \xrightarrow{d} \mathcal{N}(0, \sigma^2/\mu^2)$.

### Bài 15 (⭐⭐⭐⭐ — IMC / Durrett): Luật số lớn mạnh (SLLN) với điều kiện moment bậc 4 hữu hạn
**Đề bài**: Cho $X_1, X_2, \dots$ i.i.d. với $\mathbb{E}[X_1] = 0$ và $\mathbb{E}[X_1^4] = C < \infty$. Đặt $S_n = X_1 + \dots + X_n$. Chứng minh $\mathbb{E}[S_n^4] \le K n^2$, rồi dùng BĐT Markov và Borel–Cantelli suy ra $\frac{S_n}{n} \xrightarrow{\text{a.s.}} 0$.

> [!hint]- Hướng dẫn
> 1. Khai triển $S_n^4 = \left(\sum_{i=1}^n X_i\right)^4$: mọi số hạng chứa lũy thừa bậc $1$ của một biến độc lập (dạng $X_i^3 X_j, X_i^2 X_j X_k, X_i X_j X_k X_l$) đều có kỳ vọng bằng $0$ vì $\mathbb{E}[X_i] = 0$.
> 2. Chỉ còn lại $n$ số hạng $X_i^4$ và $3n(n-1)$ số hạng $X_i^2 X_j^2$ ($i \ne j$), nên:
> $$\mathbb{E}[S_n^4] = n \mathbb{E}[X_1^4] + 3n(n-1)(\mathbb{E}[X_1^2])^2 \le 3C n^2$$
> (dùng $(\mathbb{E}[X_1^2])^2 \le \mathbb{E}[X_1^4] = C$).
> 3. Theo BĐT Markov bậc $4$: với mọi $\varepsilon > 0$, $\mathbb{P}(|S_n/n| \ge \varepsilon) \le \frac{\mathbb{E}[S_n^4]}{\varepsilon^4 n^4} \le \frac{3C}{\varepsilon^4 n^2}$. Vì $\sum \frac{1}{n^2} < \infty$, theo Borel–Cantelli 1 suy ra $\frac{S_n}{n} \xrightarrow{\text{a.s.}} 0$.

## 3. PHÂN TÍCH SAI LẬM (Mistake Patterns)

| Bài | Lỗi sai | Nguyên nhân gốc | Cách khắc phục | Đã ôn lại? |
|-----|---------|-----------------|----------------|------------|
| 1 | Nhầm in prob $\Rightarrow$ a.s. | Chỉ check in prob | Cần Borel-Cantelli: $\sum P < \infty \Rightarrow$ a.s. | ☐ |
| 2 | Quên chuẩn hóa CLT | Dùng $S_n/n$ thay vì $(S_n-n\mu)/\sigma\sqrt{n}$ | CLT: $\frac{S_n - n\mu}{\sigma\sqrt{n}} \to N(0,1)$ | ☐ |
| 3 | Sai Gaussian integral | Tích phân $\int e^{-ax^2} dx$ | $\int_{-\infty}^\infty e^{-ax^2} dx = \sqrt{\pi/a}$ ($Re(a)>0$) | ☐ |
| 4 | Quên $E[\vert X_n\vert]<\infty$ cho martingale | Chỉ check conditional expectation | Martingale: $E[\vert X_n\vert]<\infty$ VÀ $E[X_{n+1}\mid \mathcal{F}_n]=X_n$ | ☐ |
| 6 | Nghĩ Cauchy có LLN | Không check $E\vert X\vert<\infty$ | Cauchy: $E\vert X\vert=\infty$ $\to$ KHÔNG LLN | ☐ |
| 8 | Không nhận ra Cauchy CF | Chưa nhớ $e^{-\vert t\vert}$ | Cauchy(0,1) $\leftrightarrow e^{-\vert t\vert}$ | ☐ |

---

## 4. CHEATSHEET ÔN NHANH (1 trang)

> [!tip] **Must-know cho XSTK Hội tụ**
> - **Mối quan hệ**: a.s. $\Rightarrow$ in prob $\Rightarrow$ in dist; $L^p \Rightarrow$ in prob
> - **Borel-Cantelli 1**: $\sum P(A_n) < \infty \Rightarrow P(A_n \text{ i.o.}) = 0$
> - **Borel-Cantelli 2**: $A_n$ độc lập, $\sum P(A_n) = \infty \Rightarrow P(A_n \text{ i.o.}) = 1$
> - **Weak LLN**: i.i.d., $E|X|<\infty \Rightarrow \frac{S_n}{n} \xrightarrow{P} E[X]$
> - **Strong LLN**: i.i.d., $E|X|<\infty \Rightarrow \frac{S_n}{n} \xrightarrow{a.s.} E[X]$
> - **CLT**: i.i.d., $E[X]=\mu, Var=\sigma^2 < \infty \Rightarrow \frac{S_n-n\mu}{\sigma\sqrt{n}} \xrightarrow{d} N(0,1)$
> - **Slutsky**: $X_n \xrightarrow{P} X, Y_n \xrightarrow{P} Y \Rightarrow X_n+Y_n \xrightarrow{P} X+Y$, $X_n Y_n \xrightarrow{P} XY$
> - **CF pairs**:
>   - $N(\mu,\sigma^2) \leftrightarrow e^{i\mu t - \sigma^2 t^2/2}$
>   - $Cauchy(0,1) \leftrightarrow e^{-|t|}$
>   - $Poisson(\lambda) \leftrightarrow e^{\lambda(e^{it}-1)}$
>   - $Exp(\lambda) \leftrightarrow \lambda/(\lambda-it)$
> - **Martingale**: $E[|X_n|]<\infty$, $E[X_{n+1}|\mathcal{F}_n] = X_n$
> - **Doob inequality**: $P(\max_{k\le n} |X_k| \ge \lambda) \le E[|X_n|]/\lambda$
> - **Cauchy counterexample**: $E|X|=\infty$, $\frac{S_n}{n} \sim Cauchy$, không LLN/CLT
> - **Cạm bẫy**:
>   - In prob $\nRightarrow$ a.s. (cần $\sum P < \infty$)
>   - CLT cần $Var < \infty$
>   - CF product CHỈ khi độc lập
>   - Martingale cần integrability

---

## 5. PROGRESS TRACKING

- [ ] Làm xong tất cả bài ⭐⭐ (STT 1, 5, 7, 8, 9)
- [ ] Làm xong tất cả bài ⭐⭐⭐ (STT 2, 3, 4, 6, 10)
- [ ] Review sai lầm 1 lần (ngày ...)
- [ ] Review sai lầm 2 lần (ngày ...)
- [ ] Có thể giải dạng này trong 15-20 phút không cần tra tài liệu

---

## 6. LIÊN KẾT

- **File lý thuyết**: [[Pattern-XSTK-Convergence-Modes]]
- **MOC**: [[Pattern-GT-Probability]]
- **Kỷ yếu pattern**: [[ky-yeu-olp#🎯 Bài Toán Điển Hình Theo Năm (Sampling)|Kỷ yếu OLP (XSTK / Hội tụ)]]