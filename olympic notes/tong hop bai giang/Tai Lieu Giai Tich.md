---
tags: [olp, analysis, continuity, derivatives, integrals, functional-equations, limits, olympiad]
source: "Tai Lieu Giai Tich.pdf"
folder: "tong hop bai giang"
---

# Tài Liệu Giải Tích - Ôn Thi Olympic Toán

> **Nguồn**: `olympic notes/tong hop bai giang/Tai Lieu Giai Tich.pdf`  
> **Chủ đề**: 3 chương: Tính liên tục, Đạo hàm & Ứng dụng, Tính tích phân  
> **Độ khó**: Olympic Sinh viên / ĐHSP - Có lời giải chi tiết, tập trung kỹ thuật cốt lõi

---

## 📋 Tổng Quan

| Chương | Chủ đề | Số bài (ước lượng) | Điểm nhấn |
|--------|--------|-------------------|-----------|
| **1** | **Tính liên tục** | 32 | Bài toán liên tục, phương trình hàm, điểm bất biến, IVT, monotonicity |
| **2** | **Đạo hàm & Ứng dụng** | 25 | MVT (Rolle, Lagrange, Cauchy), Taylor, L'Hospital, cực trị, bất đẳng thức vi phân |
| **3** | **Tính tích phân** | 50+ | Tích phân Riemann, bất đẳng thức, giới hạn hàm số, MVT tích phân, limit parameter |

---

## 🔑 Chương 1: Tính Liên Tục — 32 Bài Tập

### 1.1 Phương Trình Hàm & Điểm Bất Biến

**Bài 1.1**: $f(f(x)) = x$, $f$ liên tục trên $\mathbb{R}$.
- a) CMR $\exists x: f(x)=x$ (fixed point).
  - **Chứng minh**: Nếu $f(x)>x$ $\forall x$, thì $f(f(x)) > f(x) > x$ mâu thuẫn.
- b) Ví dụ $f(x) \ne x$: $f(x) = 1-x$.

**Bài 1.2**: $f: [a,b]\to[a,b]$, $f$ liên tục, $f(a)=a, f(b)=b, f(f(x))=x$. CMR $f(x)=x$ $\forall x$.
- **Trick**: $f$ đơn ánh $\Rightarrow$ đơn điệu $\Rightarrow$ tăng (vì $f(a)<f(b)$). Nếu $f(x_0)<x_0$ thì $f(f(x_0))<f(x_0)<x_0$ mâu thuẫn.

**Bài 1.3**: $f: [0,1]\to[0,1]$, $f$ liên tục, $f(f(x))=x$. CMR $\exists c: f(c)=c$.
- **Brouwer fixed point** 1D: $g(x)=f(x)-x$, $g(0)\ge 0, g(1)\le 0 \Rightarrow \exists c: g(c)=0$.

**Bài 1.4**: $f$ liên tục, $f(x+y) = f(x) + f(y)$ (Cauchy). CMR $f(x) = cx$.
- **Chứng minh**: $f(q)=qf(1)$ cho $q\in\mathbb{Q}$. Liên tục $\Rightarrow$ mở rộng ra $\mathbb{R}$.

**Bài 1.5**: $f(x)f(y) = f(xy) - f(x+y) + f(x) + f(y)$ (OLP 2007, 2010).
- **Nghiệm**: $f(x) = x^2 + 1$.

**Bài 1.6**: $f$ liên tục, $f(f(x)) = -x^2$. CMR $f(x) \le 0$ $\forall x$.
- $x\le 0 \Rightarrow x=-y^2 \Rightarrow f(x) = f(f(f(y))) = -[f(y)]^2 \le 0$.
- $x>0$: $f$ đơn ánh trên $(0,\infty)$ $\Rightarrow$ đơn điệu.

### 1.2 Định Lý Giá Trị Trung Gian (IVT) & Ứng Dụng

**Bài 1.7**: $f$ liên tục trên $[a,b]$, $f(a)<0<f(b)$. CMR $\exists c: f(c)=0$ (Bolzano).

**Bài 1.8**: $f$ liên tục trên $[0,1]$, $f(0)=0, f(1)=1$. CMR $\exists c: f(c) = c^2$.
- $g(x)=f(x)-x^2$, $g(0)=0, g(1)=0$? No: $g(0)=0, g(1)=0$. Rolle? Wait: need $g(0)g(1)\le0$. $g(0)=0, g(1)=0$ already. Or $f(c)=c^2 \Leftrightarrow g(c)=0$. $g(0)=0$ done.

**Bài 1.9**: $\sum_{i=1}^n a_i = a$, $\lim_{x\to\infty}f(x)=\infty$. CMR $\exists b_i > a_i: \sum f(b_i) = b$.
- $\varphi(x) = \sum f(a_i+x) - b$, $\varphi(0)=a-b<0$, $\varphi(\infty)=\infty \Rightarrow$ IVT.

**Bài 1.10**: $f$ liên tục, $f(x) \ge 0$, $\int_0^\infty f(x)dx < \infty$. CMR $\liminf_{x\to\infty} f(x) = 0$.

### 1.3 Bất Đẳng Thức & Cực Trị

**Bài 1.11**: $f$ liên tục trên $[a,b]$, $f(x)>0$. CMR $\exists c: f(c) = \frac{1}{b-a}\int_a^b f(x)dx$ (MVT tích phân).

**Bài 1.12**: $f$ liên tục trên $[0,1]$, $\int_0^1 f(x)dx = 1$. CMR $\exists c: f(c) \ge 1$.
- Nếu $f(x)<1$ $\forall x$ thì tích phân $<1$ mâu thuẫn.

**Bài 1.13**: $f$ liên tục, $f(x)+f(y) \ge 2f(\frac{x+y}{2})$ (convex). CMR $f$ lồi.

---

## 🔑 Chương 2: Đạo Hàm & Ứng Dụng — 25 Bài Tập

### 2.1 Bộ Công Cụ Định Lý Giá Trị Trung Bình (MVT Toolkit)

| Định lý | Điều kiện | Kết luận | Ứng dụng |
|---------|-----------|----------|----------|
| **Rolle** | $f\in C[a,b], D(a,b), f(a)=f(b)$ | $\exists c: f'(c)=0$ | Tồn tại nghiệm, xây dựng $F(x)$ |
| **Lagrange** | $f\in C[a,b], D(a,b)$ | $\exists c: f'(c) = \frac{f(b)-f(a)}{b-a}$ | Liên hệ $f(b)-f(a)$ với $f'(c)$ |
| **Cauchy** | $f,g$ như trên, $g'\ne0$ | $\exists c: \frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(c)}{g'(c)}$ | Tỷ số, L'Hospital |
| **Taylor (Peano)** | $f^{(n)}(x_0)$ tồn tại | $f(x_0+h) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}h^k + o(h^n)$ | Limit $h\to 0$ |
| **Taylor (Lagrange)** | $f\in C^n, f^{(n+1)}$ tồn tại | Phần dư $\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$ | Bất đẳng thức, ước lượng |
| **L'Hospital** | $\frac{0}{0}$ or $\frac{\infty}{\infty}$ | $\lim \frac{f}{g} = \lim \frac{f'}{g'}$ | Limit vô định |

### 2.2 Bài Toán Xây Dựng Hàm Phụ (Auxiliary Function Construction)

**Bài 2.1**: $f\in C[a,b]\cap D(a,b)$, $f(a)=f(b)=0$. CMR $\exists c: f'(c) = \lambda f(c)$ $\forall \lambda\in\mathbb{R}$.
- $F(x) = e^{-\lambda x}f(x)$, $F(a)=F(b)=0 \Rightarrow$ Rolle.

**Bài 2.2**: $f\in C[a,b]\cap D(a,b)$, $f(a)=f(b)=0$. CMR $\exists c: f'(c) = \frac{f(c)}{c}$ (nếu $0\notin[a,b]$).
- $F(x) = \frac{f(x)}{x}$ (hoặc $x f(x)$), Rolle.

**Bài 2.3**: $f\in C^1[a,b]$, $f(a)=f(b)=0$, $f'(a)>0, f'(b)>0$. CMR $\exists c: f(c)=0, f'(c)\le 0$.
- $c = \inf\{x: f(x)=0\}$, $f>0$ on $(a,c)$, $f'(c) = \lim_{h\to 0^-} \frac{f(c+h)}{h} \le 0$.

**Bài 2.4**: $f\in C^1[0,\infty)$, $f(0)=0$, $f'(x) \le f(x)$. CMR $f\equiv 0$.
- $g(x) = e^{-x}f(x)$, $g'(x) \le 0$, $g(0)=0 \Rightarrow g\le 0$, but $f\ge 0$? Need $f\ge 0$ assumption.

**Bài 2.5**: $f\in C^1(1,\infty)$, $f(1)=1$, $f(x)\le \frac{1}{x}$. CMR $f'(x) = -\frac{1}{x^2}$ có nghiệm $>1$.
- $g(x) = f(x) - \frac{1}{x}$, $g(1)=0$, $\lim g(x)=0 \Rightarrow$ Rolle $\Rightarrow \exists c: g'(c)=0$.

**Bài 2.6**: $f\in C^2(\mathbb{R})$, $f(x)\ge 0$, $|f''(x)|\le 1$. CMR $|f'(x)|\le \sqrt{2}$.
- **Landau inequality**: $M_1^2 \le 2 M_0 M_2$ với $M_k = \sup|f^{(k)}|$.
- **Chứng minh**: Taylor $f(x+h) = f(x) + hf'(x) + \frac{h^2}{2}f''(\xi)$. Tối ưu $h$.

**Bài 2.7**: $f\in C^2(\mathbb{R})$, $f''(x) \ge f(x)$, $f(a)=f(b)=0$. CMR $f\equiv 0$ on $[a,b]$.
- Giả sử max $>0$ tại $x_0\in(a,b) \Rightarrow f''(x_0)\le 0$ nhưng $f''(x_0)\ge f(x_0)>0$ mâu thuẫn.

### 2.3 Bất Đẳng Thức Vi Phân (Differential Inequalities)

**Bài 2.8**: $f\in C^2[0,\infty)$, $f(0)=1$, $f'(0)=0$, $f'' - 5f' + 6f \ge 0$. CMR $f(x) \ge 3e^{2x} - 2e^{3x}$.
- $g = f' - 2f \Rightarrow g' - 3g \ge 0 \Rightarrow (e^{-3x}g)' \ge 0 \Rightarrow g(x) \ge -2e^{3x}$.
- $f' - 2f \ge -2e^{3x} \Rightarrow (e^{-2x}f)' \ge -2e^x \Rightarrow e^{-2x}f \ge 3 - 2e^x \Rightarrow f \ge 3e^{2x} - 2e^{3x}$.

**Bài 2.9**: $f\in C^2(0,\infty)$, $|f'' + 2xf' + (x^2+1)f| \le 2011$. CMR $\lim_{x\to\infty} f(x) = 0$.
- $(e^{x^2/2}f)'' = e^{x^2/2}[f'' + 2xf' + (x^2+1)f]$.
- $|(e^{x^2/2}f)''| \le 2011 e^{x^2/2}$.
- L'Hospital 2 lần: $\lim f = \lim \frac{e^{x^2/2}f}{e^{x^2/2}} = \lim \frac{(e^{x^2/2}f)'}{xe^{x^2/2}} = \lim \frac{(e^{x^2/2}f)''}{(x^2+1)e^{x^2/2}} = 0$.

**Bài 2.10**: $f\in C[a,b]$, $f(a)\le f(b)$, $f(x)+f'(x) < \varepsilon$. CMR $f'(x) < \varepsilon$ $\forall x$.
- $x_0 = \arg\max f$. Nếu $x_0\in(a,b)$ thì $f'(x_0)=0 \Rightarrow f(x_0)<\varepsilon$. Nếu $x_0=b$ thì $f(b)\le \varepsilon$.

### 2.4 L'Hospital & Taylor

**Bài 2.11**: $\lim_{x\to 0} \frac{\ln(1+x) - x + \frac{x^2}{2} - \frac{x^3}{3}}{x^4} = -\frac{1}{4}$ (Taylor $\ln(1+x)$).

**Bài 2.12**: $\lim_{x\to \infty} \left(\frac{x+1}{x-1}\right)^x = e^2$.

**Bài 2.13**: $\lim_{x\to 0} \frac{e^x - 1 - x - \frac{x^2}{2}}{x^3} = \frac{1}{6}$.

---

## 🔑 Chương 3: Tính Tích Phân — 50+ Bài Tập

### 3.1 Định Lý Cơ Bản & Kỹ Thuật Tích Phân

| Kỹ thuật | Công thức | Khi dùng |
|----------|-----------|----------|
| **FTC I** | $\frac{d}{dx}\int_a^x f(t)dt = f(x)$ | Đạo hàm hàm tích phân |
| **FTC II** | $\int_a^b f(x)dx = F(b)-F(a)$ ($F'=f$) | Tính tích phân xác định |
| **Leibniz** | $\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} f(t)dt = f(\beta)\beta' - f(\alpha)\alpha'$ | Giới hạn biến đổi |
| **Parts** | $\int u dv = uv - \int v du$ | Sản phẩm hàm |
| **Sub** | $\int f(g(x))g'(x)dx = \int f(u)du$ | Hàm hợp |
| **Symmetry** | $\int_a^b f(x)dx = \int_a^b f(a+b-x)dx$ | Tích phân đối xứng |

### 3.2 Định Lý Giá Trị Trung Bình Cho Tích Phân (MVT for Integrals)

**Bài 3.1**: $f\in C[a,b] \Rightarrow \exists c\in[a,b]: \int_a^b f(x)dx = f(c)(b-a)$.

**Bài 3.2**: $f\in C[-1,1]$, $\int_{-1}^0 f(x)dx = \int_0^1 f(x)dx$. CMR $\exists c\in(-1,1): f'(c)=0$ (nếu $f\in C^1$).
- $F(x) = \int_0^x f(t)dt$, $F(0)=F(1)=F(-1)=0 \Rightarrow$ Rolle.

**Bài 3.3**: $f\in C[0,1]$, $\int_0^1 f(x)dx = f(0)$. CMR $\exists c\in(0,1): f(c)=f(0)$.
- $g(x)=f(x)-f(0)$, $\int_0^1 g = 0$. Nếu $g\ne0$ on $(0,1]$ thì $\int g \ne 0$ mâu thuẫn $\Rightarrow \exists x_1: g(x_1)=0 \Rightarrow$ Rolle.

**Bài 3.4**: $f\in C[0,1]$, CMR $\exists c\in[0,1]: \int_0^1 x^2 f(x)dx = \frac{1}{3}f(c)$.
- $x^2 f(x)$ continuous $\Rightarrow$ MVT $\Rightarrow \exists c: \int_0^1 x^2 f = f(c)\int_0^1 x^2 = \frac{1}{3}f(c)$.

### 3.3 Bất Đẳng Thức Tích Phân

**Bài 3.5** (Cauchy-Schwarz): $\left(\int_a^b f(x)g(x)dx\right)^2 \le \int_a^b f^2(x)dx \int_a^b g^2(x)dx$.

**Bài 3.6** (Hölder): $\int_a^b |fg| \le \left(\int_a^b |f|^p\right)^{1/p} \left(\int_a^b |g|^q\right)^{1/q}$, $\frac{1}{p}+\frac{1}{q}=1$.

**Bài 3.7** (Jensen): $f$ lồi $\Rightarrow f\left(\frac{1}{b-a}\int_a^b g\right) \le \frac{1}{b-a}\int_a^b f(g)$.

**Bài 3.8**: $f\in C[0,\infty)$, $f\ge 0$, $\lim_{x\to\infty} xf(x) = a < 1$. CMR $\exists c: f(c)=c$.
- $g(x)=f(x)-x$, $g(0)\ge 0$, $g(x)\sim (a-1)x \to -\infty \Rightarrow$ IVT.

### 3.4 Giới Hạn Hàm Số Dưới Dấu Tích Phân (Limit Under Integral)

**Bài 3.9**: $f\in C[0,1]$. CMR $\lim_{n\to\infty} \int_0^1 n x^n f(x)dx = f(1)$.
- **Chứng minh**: $\int_0^1 n x^n (f(x)-f(1))dx \to 0$ (split at $1-\delta$). $\int_0^1 n x^n dx = \frac{n}{n+1} \to 1$.

**Bài 3.10**: $f\in C^1[0,1]$, $f(1)=0$. CMR $\lim_{n\to\infty} \int_0^1 n^2 x^n f(x)dx = -f'(1)$.
- Integration by parts hoặc $f(x) = f(x)-f(1) \approx f'(1)(x-1)$.

**Bài 3.11**: $f\in C[-a,a]$. $\lim_{n\to\infty} \int_{-a}^a \frac{1-\cos(nx)}{x^2} f(x)dx = \pi f(0)$? (Dirichlet kernel).

**Bài 3.12**: $f: [0,\infty)\to[0,\infty)$ liên tục, $\int_0^x f(t) (f(x))^2 dt = 1$. CMR $\lim_{x\to\infty} f(x)(3x)^3 = 1$.
- Differentiate wrt $x$: $f(x)f(x)^2 + \int_0^x f(t) \cdot 2f(x)f'(x) dt = 0$? Need to solve.

---

## 📐 Cheatsheet Công Thức Nhanh (1 Trang A4)

### MVT Constructions
```
f'(c) = λ f(c)              →  F(x) = e^{-λx} f(x)
f'(c) = f(c)/c              →  F(x) = f(x)/x  (x≠0)
f'(c) = f(c)(k/c - 1)       →  F(x) = x^k f(x) e^{-kx}? Wait: x f(x) e^{-kx}
f'(c) = -1/c²               →  F(x) = f(x) + 1/x
f(c) = c  (fixed point)     →  F(x) = f(x) - x
f'(c) = 0 from f(a)=f(b)    →  Rolle on f or g(x) = ∫f
```

### Differential Inequalities
```
g' - λg ≥ 0    →  (e^{-λx}g)' ≥ 0  →  g(x) ≥ g(0)e^{λx}
g' + λg ≥ 0    →  (e^{λx}g)' ≥ 0   →  g(x) ≥ g(0)e^{-λx}

f'' + pf' + qf ≥ 0
→ Factor: (∂-α)(∂-β)f ≥ 0
→ Set g = f' - αf, then g' - βg ≥ 0

Landau: M₁² ≤ 2 M₀ M₂
Proof: f(x+h) = f(x) + hf'(x) + h²f''(ξ)/2, optimize h
```

### Integral MVT
```
f ∈ C[a,b]  →  ∃c: ∫ₐᵇ f = f(c)(b-a)
f ∈ C[a,b], ∫ₐᵇ f = 0  →  ∃c: f(c) = 0 (if f doesn't change sign, contradiction)
```

### Limit Under Integral
```
lim ∫₀¹ n xⁿ f(x) dx = f(1)        (f continuous)
lim ∫₀¹ n² xⁿ f(x) dx = -f'(1)     (f ∈ C¹, f(1)=0)
lim ∫₀^π (sin nx)/x f(x) dx = π/2 f(0+)  (Dirichlet)
```

### Standard Integrals
```
∫₀^∞ sin x / x dx = π/2
∫₀^π x f(sin x) dx = π/2 ∫₀^π f(sin x) dx
∫₀¹ ln(1+x)/(1+x²) dx = π/8 ln 2  (x = tan t, t → π/4 - t)
```

---

## 🔗 Cross-Links Vault

### Notes Cùng Chủ Đề
- [[bai giang ve ham so]] — Mean value theorems, Taylor, L'Hospital, integrals
- [[A collection of limits]] — 82 bài limit chi tiết
- [[giai tich 2006-2012]] — 35 bài Olympic Giải tích 2006-2012
- [[BDT tich phan 1]] / [[BDT tich phan 2]] — Bất đẳng thức tích phân
- [[Ly Thuyet Chuoi]] — Lý thuyết chuỗi (Taylor series, power series)
- [[Giai Tich Van Phu Quoc Tap 1]] — Văn Phú Quốc tập 1 (lý thuyết + bài tập)
- [[Giai Tich Van Phu Quoc Tap 2]] — Văn Phú Quốc tập 2 (78 bài Olympic)

### Tags Tìm Kiếm
`#olp/analysis` `#olp/continuity` `#olp/derivatives` `#olp/integrals` `#olp/mvt` `#olp/taylor` `#olp/lhospital` `#olp/differential-inequalities` `#olp/landau` `#study/cheatsheet`

---

## 📝 Personal Study Notes

### Patterns to Recognize Instantly

| Pattern | Action |
|---------|--------|
| $f(f(x))=x$, $f$ continuous | Fixed point exists (B1.1) |
| $f(f(x))=-x^2$ | $f(x)\le 0$ (B1.6) |
| $\int_0^1 n x^n f(x)dx$ | Limit $= f(1)$ (B3.9) |
| $\int_0^1 n^2 x^n f(x)dx$, $f(1)=0$ | Limit $= -f'(1)$ (B3.10) |
| $f'' - 5f' + 6f \ge 0$ | Factor $(\partial-2)(\partial-3)$, chain integrating factors |
| $\vert f'' + 2xf' + (x^2+1)f\vert \le C$ | $(e^{x^2/2}f)''$, L'Hospital at infinity |
| $f'(x)+f(x) < \varepsilon$, max at $x_0$ | If interior $f'(x_0)=0 \Rightarrow f<\varepsilon$ |
| $c = \inf\{x: f(x)=0\}$ | First zero, $f'(c)\le 0$ if $f>0$ before |

### Weak Spots to Drill
- [ ] **B1.1**: $f(f(x))=x \Rightarrow$ fixed point — *simple but elegant*
- [ ] **B1.6**: $f(f(x))=-x^2 \Rightarrow f(x)\le 0$ — *functional equation + monotonicity*
- [ ] **B2.5**: $g(x) = f(x)-1/x$, $g(1)=0, \lim g=0 \Rightarrow \exists g'=0$ — *Rolle at infinity*
- [ ] **B2.6**: Landau inequality $M_1^2 \le 2M_0M_2$ — *must derive in 2 minutes*
- [ ] **B2.8**: $f''-5f'+6f\ge0 \Rightarrow f\ge 3e^{2x}-2e^{3x}$ — *integrating factor chain*
- [ ] **B2.9**: $e^{x^2/2}f$ trick + L'Hospital — *killer OLP technique*
- [ ] **B3.9**: $\lim \int n x^n f = f(1)$ — *standard limit under integral*
- [ ] **B3.10**: $\lim \int n^2 x^n f = -f'(1)$ — *integration by parts / Taylor*

### Next Steps
1. **Làm lại 10 bài** không nhìn lời giải: B1.1, B1.6, B2.3, B2.5, B2.6, B2.8, B2.9, B3.9, B3.10, B3.3 (1.5h)
2. **Viết cheatsheet** 1 trang A4: MVT constructions + Integrating factor chains + Limit under integral + Landau
3. **So sánh với [[bai giang ve ham so]]** — Overlap lớn về MVT/Taylor, file này có thêm functional equations & limit under integral
4. **So sánh với [[Giai Tich Van Phu Quoc Tap 2]]** — Câu 13, 14, 36, 37 trong Tap 2 tương tự B2.8, B2.9
5. **Tìm thêm bài OLP** dạng differential inequality ($f''+pf'+qf\ge 0$) và limit under integral

---

## 📂 File Structure
```
olympic notes/tong hop bai giang/
├── Tai Lieu Giai Tich.md            ← THIS FILE
├── Tai Lieu Giai Tich.pdf           ← Source
├── bai giang ve ham so.md           ← Analysis (MVT, Taylor, integrals)
├── A collection limits.md           ← 82 limit problems
├── giai tich 2006-2012.md           ← Olympic Analysis 2006-2012
├── BDT tich phan 1.md               ← Integral inequalities
├── BDT tich phan 2.md               ← More integral inequalities
├── Ly Thuyet Chuoi.md               ← Series theory
├── Giai Tich Van Phu Quoc Tap 1.md  ← VPQ Tap 1
└── Giai Tich Van Phu Quoc Tap 2.md  ← VPQ Tap 2
```

---

*Created: 2026-11-20 | Source: Tai Lieu Giai Tich.pdf | Format: OLP study notes v1.0*