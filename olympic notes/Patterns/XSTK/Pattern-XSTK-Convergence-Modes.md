---
title: "[Pattern] XSTK - Các chế độ hội tụ, LLN, CLT, Hàm đặc trưng"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/xstk
  - OLP/xac-suat-thong-ke
aliases:
  - "[Pattern] Probability Convergence"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-XSTK-Convergence-Modes]]"
priority: advanced
study_status: todo
---

# 📐 XÁC SUẤT THỐNG KÊ - HỘI TỤ - LÝ THUYẾT

> **Mục đích**: Các chế độ hội tụ (a.s., in prob, in distribution, in $L^p$), LLN, CLT, hàm đặc trưng, martingale cơ bản. Pattern **trung bình** (Kỷ yếu 2023, 2022, 2019... thường có 1-2 bài).

---

## 1. NHẬN DẠNG (KEYWORDS)
- **Từ khóa**: a.s. (almost sure), in probability, in distribution, $L^p$, LLN, CLT, characteristic function $\phi_X(t)$, martingale
- **Điều kiện**: Không gian xác suất $(\Omega, \mathcal{F}, P)$
- **Dạng toán thường gặp**:
  - Chứng minh $X_n \to X$ theo chế độ nào
  - Mối quan hệ giữa các chế độ hội tụ
  - LLN: $\frac{S_n}{n} \to \mu$
  - CLT: $\frac{S_n - n\mu}{\sigma\sqrt{n}} \xrightarrow{d} N(0,1)$
  - Hàm đặc trưng tính phân phối

---

## 2. CÔNG THỨC CỐT LÕI (CHEATSHEET)

### Các chế độ hội tụ
1. **Almost sure (a.s.)**: $P(\lim_{n\to\infty} X_n = X) = 1$ (mạnh nhất)
2. **In probability**: $\forall \epsilon > 0, P(|X_n - X| > \epsilon) \to 0$
3. **In $L^p$**: $E[|X_n - X|^p] \to 0$
4. **In distribution**: $F_{X_n}(x) \to F_X(x)$ tại mọi điểm liên tục của $F_X$ (yếu nhất)

### Mối quan hệ
$$\text{a.s.} \Rightarrow \text{in prob} \Rightarrow \text{in dist}$$
$$L^p \Rightarrow \text{in prob} \Rightarrow \text{in dist}$$
$$\text{a.s.} \nLeftarrow L^p, \quad L^p \nLeftarrow \text{a.s.}$$
**Converse**: In prob + bounded $\Rightarrow$ $L^p$ (dominated convergence)
**Skorokhod**: In dist $\Rightarrow$ tồn tại $Y_n, Y$ trên cùng không gian: $Y_n \xrightarrow{a.s.} Y$

### Laws of Large Numbers (LLN)
- **Weak LLN (Khinchine)**: $X_i$ i.i.d., $E|X_1| < \infty \Rightarrow \frac{S_n}{n} \xrightarrow{P} E[X_1]$
- **Strong LLN (Kolmogorov)**: $X_i$ i.i.d., $E|X_1| < \infty \Rightarrow \frac{S_n}{n} \xrightarrow{a.s.} E[X_1]$
- **Kolmogorov SLLN condition**: $\sum \frac{Var(X_n)}{n^2} < \infty$ (independent, not necessarily identical)

### Central Limit Theorem (CLT)
- **Lindeberg-Lévy**: $X_i$ i.i.d., $E[X_1]=\mu$, $Var(X_1)=\sigma^2 < \infty \Rightarrow \frac{S_n - n\mu}{\sigma\sqrt{n}} \xrightarrow{d} N(0,1)$
- **Lindeberg-Feller**: Independent (not identical), Lindeberg condition $\Rightarrow$ CLT
- **Lyapunov**: $\exists \delta>0: \frac{1}{s_n^{2+\delta}}\sum E[|X_i-\mu_i|^{2+\delta}] \to 0 \Rightarrow$ CLT

### Hàm đặc trưng (Characteristic Function)
$$\phi_X(t) = E[e^{itX}] = \int e^{itx} dF_X(x)$$
- $\phi_X(0)=1$, $|\phi_X(t)| \le 1$, $\phi_X$ liên tục đều
- **Uniqueness**: $\phi_X = \phi_Y \Rightarrow X \overset{d}{=} Y$
- **Inversion**: $F_X(b)-F_X(a) = \lim_{T\to\infty} \frac{1}{2\pi}\int_{-T}^T \frac{e^{-ita}-e^{-itb}}{it} \phi_X(t)dt$
- **Moments**: $E[X^k] = i^{-k} \phi_X^{(k)}(0)$ (nếu tồn tại)
- **Independence**: $\phi_{X+Y} = \phi_X \phi_Y$ (nếu độc lập)
- **Scaling**: $\phi_{aX+b}(t) = e^{itb}\phi_X(at)$

### Các phân phối chuẩn & Hàm đặc trưng

| Phân phối | $\phi_X(t)$ |
|-----------|-------------|
| $N(\mu,\sigma^2)$ | $e^{i\mu t - \sigma^2 t^2/2}$ |
| $Poisson(\lambda)$ | $e^{\lambda(e^{it}-1)}$ |
| $Exp(\lambda)$ | $\frac{\lambda}{\lambda - it}$ |
| $Gamma(\alpha,\lambda)$ | $(\frac{\lambda}{\lambda-it})^\alpha$ |
| $Uniform(a,b)$ | $\frac{e^{itb}-e^{ita}}{it(b-a)}$ |
| $Cauchy(0,1)$ | $e^{-\vert t\vert}$ |

### Martingale (cơ bản)
$(X_n, \mathcal{F}_n)$ martingale $\Leftrightarrow$ $E[|X_n|] < \infty$, $E[X_{n+1}|\mathcal{F}_n] = X_n$.
- **Doob's inequality**: $P(\max_{k\le n} |X_k| \ge \lambda) \le \frac{E[|X_n|]}{\lambda}$ ($X_n$ submartingale)
- **Optional stopping**: $E[X_\tau] = E[X_0]$ nếu $\tau$ bounded hoặc $X_n$ bounded
- **Martingale convergence**: $X_n$ martingale, $\sup_n E[|X_n|] < \infty \Rightarrow X_n \xrightarrow{a.s.} X_\infty$

---

## 3. ALGORITHM GIẢI (CHEATSHEET)

| Bước | Hành động | Check |
|------|-----------|-------|
| 1 | Xác định chế độ hội tụ cần chứng minh | a.s. / prob / dist / $L^p$ |
| 2 | Dùng định nghĩa hoặc định lý đã biết | Borel-Cantelli cho a.s., Chebyshev cho prob |
| 3 | LLN/CLT: check điều kiện i.i.d., moment | $E\vert X\vert<\infty$ cho LLN, $Var<\infty$ cho CLT |
| 4 | Hàm đặc trưng: tính $\phi_X$, nhận dạng phân phối | $\phi_{X+Y}=\phi_X\phi_Y$ nếu độc lập |
| 5 | Martingale: check $E[X_{n+1}\mid \mathcal{F}_n] = X_n$ | Doob inequality, optional stopping |

> [!tip] **Shortcut**
> - a.s.: dùng Borel-Cantelli ($\sum P(|X_n-X|>\epsilon) < \infty \Rightarrow$ a.s.)
> - In prob: Chebyshev $P(|X_n-X|>\epsilon) \le \frac{E|X_n-X|^p}{\epsilon^p}$
> - CLT: chuẩn hóa $\frac{S_n - n\mu}{\sigma\sqrt{n}}$
> - CF: $N(\mu,\sigma^2) \leftrightarrow e^{i\mu t - \sigma^2 t^2/2}$, $Poisson(\lambda) \leftrightarrow e^{\lambda(e^{it}-1)}$
> - Convergence in dist + bounded $\Rightarrow$ convergence of moments

---

## 4. CẠM BẪY THƯỜNG GẶP

> [!warning] **Sai lầm thường gặp**
> - ❌ Nhầm in prob $\Rightarrow$ a.s. (SAI, chỉ có in prob + $\sum P(...) < \infty$ $\Rightarrow$ a.s.)
> - ❌ Quên check $E|X| < \infty$ cho LLN
> - ❌ CLT cần $Var < \infty$, không chỉ $E|X|<\infty$
> - ❌ Hàm đặc trưng: $\phi_{X+Y} = \phi_X \phi_Y$ CHỈ KHI độc lập
> - ❌ Martingale: cần $E[|X_n|] < \infty$ VÀ $E[X_{n+1}|\mathcal{F}_n] = X_n$

---

## 5. VÍ DỤ MINH HỌA (Nhanh)

**Ví dụ 1**: $X_n \sim Uniform(0, \frac{1}{n})$. Xét hội tụ.
> **Giải**: $P(|X_n| > \epsilon) = 0$ với $n > 1/\epsilon \to 0$ $\Rightarrow$ in prob (và a.s. vì $\sum P = \sum 0 < \infty$). $E|X_n| = \frac{1}{2n} \to 0$ $\Rightarrow$ $L^1$.

**Ví dụ 2**: $X_i$ i.i.d. $Exp(1)$. Tìm giới hạn phân phối của $\frac{S_n - n}{\sqrt{n}}$.
> **Giải**: $Exp(1)$: $\mu=1, \sigma^2=1$. CLT: $\frac{S_n - n}{\sqrt{n}} \xrightarrow{d} N(0,1)$.

**Ví dụ 3**: $\phi_X(t) = \frac{1}{1+t^2}$. Tìm phân phối $X$.
> **Giải**: $\phi_{Cauchy}(t) = e^{-|t|}$ không khớp. Nhưng $\phi_{Laplace}(t) = \frac{1}{1+t^2}$ là Laplace(0,1) (double exponential).
> $X \sim f(x) = \frac{1}{2}e^{-|x|}$.

---

## 6. LIÊN KẾT

- **File bài tập**: [[Pattern-Ex-XSTK-Convergence-Modes]]
- **MOC**: [[Pattern-GT-Probability]]
- **Nguồn gốc**: *(Chưa có PDF: `Tai Lieu XSTK.pdf`)*
- **Kỷ yếu**: [[ky-yeu-olp#🎯 Bài Toán Điển Hình Theo Năm (Sampling)|Kỷ yếu OLP (XSTK / Hội tụ)]]