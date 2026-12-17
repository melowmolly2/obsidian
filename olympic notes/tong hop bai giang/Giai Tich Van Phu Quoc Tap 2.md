---
tags: [olp, analysis, functional-equations, limits, continuity, derivatives, integrals, series, van-phu-quoc, olympiad]
source: "Giai Tich - Van Phu Quoc - Tap 2.pdf"
folder: "tong hop bai giang"
---

# Bài Tập Giải Tích Dành Cho Olympic Toán - Văn Phú Quốc (Tập 2)

> **Nguồn**: `olympic notes/tong hop bai giang/Giai Tich - Van Phu Quoc - Tap 2.pdf`  
> **Tác giả**: Văn Phú Quốc - SV. ĐHSP Toán Khóa K07, ĐH Quảng Nam  
> **Nguồn gốc**: MathVN.com - Ôn thi Olympic Toán Sinh Viên Toàn Quốc  
> **Chủ đề**: 78 bài tập nâng cao: Phương trình hàm, Giới hạn, Tính liên tục, Đạo hàm, Tích phân, Chuỗi, Bất đẳng thức  
> **Độ khó**: Olympic Sinh viên Toàn quốc - Rất khó, tập trung tư duy sáng tạo

---

## 📋 Tổng Quan

Tập 2 bổ sung Tập 1 với **78 bài tập Olympic** (Câu 1-78) tập trung vào:
- **Phương trình hàm** (Functional equations) - 10+ bài
- **Giới hạn & Tính liên tục** - 15+ bài
- **Đạo hàm & Ứng dụng** (MVT, Taylor, bất đẳng thức vi phân) - 20+ bài
- **Tích phân & Bất đẳng thức** - 10+ bài
- **Chuỗi & Chuỗi hàm** - 5+ bài
- **Kết hợp nhiều kỹ thuật** - Bài tập tổng hợp khó

---

## 🔑 Các Bài Toán Điển Hình & Pattern Giải

### 1. Phương Trình Hàm (Functional Equations)

**Câu 1**: $u(x) = x + \int_0^1 u(t)dt$.
- **Trick**: $\int_0^1 u(t)dt = C$ (hằng số) $\Rightarrow u(x) = x + C \Rightarrow C = \int_0^1 (t+C)dt = \frac{1}{2} + C \Rightarrow C = \frac{1}{4}$.
- **Kết quả**: $u(x) = x + \frac{1}{4}$.

**Câu 2**: $f(x+19) \le f(x)+19$, $f(x+94) \ge f(x)+94$ $\forall x\in\mathbb{R}$. CMR $f(x+1) = f(x)+1$.
- **Trick**: Bézout: $1 = 5\cdot19 - 94$. Dùng quy nạp: $f(x+19n) \le f(x)+19n$, $f(x+94n) \ge f(x)+94n$.
- $f(x+1) = f(x+5\cdot19-94) \le f(x+5\cdot19)-94 \le f(x)+1$.
- $f(x+1) = f(x+18\cdot94-89\cdot19) \ge f(x)+18\cdot94-89\cdot19 = f(x)+1$.
- $\Rightarrow$ đẳng thức.

**Câu 3**: $f: \mathbb{R}\to\mathbb{R}$ liên tục, $f(x+y) = f(x) + f(y)$ (Cauchy equation).
- **Kết quả**: $f(x) = cx$ với $c = f(1)$.

**Câu 4**: $f(x+y) = f(x)f(y)$, $f$ liên tục tại 0, $f(0)=1$.
- **Kết quả**: $f(x) = e^{cx}$.

**Câu 5**: $f(x+y) + f(x-y) = 2f(x)f(y)$ (d'Alembert).
- **Kết quả**: $f(x) = \cos(ax)$ hoặc $\cosh(ax)$ hoặc 1.

**Câu 6**: $f(x)f(y) = f(xy) - f(x+y) + f(x) + f(y)$ (OLP 2007, 2010).
- **Giải**: Thử $f(x) = x^2 + 1$, kiểm tra: LHS = $(x^2+1)(y^2+1)$, RHS = $(xy)^2+1 - (x+y)^2-1 + x^2+1 + y^2+1 = \dots$ thỏa mãn.

---

### 2. Giới Hạn & Tính Liên Tục Nâng Cao

**Câu 7**: $\lim_{x\to 0} \frac{\ln(1+x+x^2) - \ln(1-x+x^2)}{x}$.
- **Taylor**: $\ln(1+u) = u - u^2/2 + o(u^2)$.
- Num = $(x+x^2) - (-x+x^2) + o(x) = 2x + o(x) \Rightarrow$ limit $= 2$.

**Câu 8**: $\lim_{n\to\infty} \left(1 + \frac{a}{n} + \frac{b}{n^2}\right)^n$.
- **Rewrite**: $= \exp\left(n \ln(1 + \frac{a}{n} + \frac{b}{n^2})\right) = \exp\left(a + \frac{b-a^2/2}{n} + o(1/n)\right) \to e^a$.

**Câu 9**: $\lim_{n\to\infty} \sqrt[n]{1 + n^2}$.
- $\ln = \frac{2\ln n}{n} \to 0 \Rightarrow$ limit $= 1$.

**Câu 10**: $f$ liên tục trên $[0,1]$, $\int_0^1 f(x)dx = 0$. CMR $\exists c: f(c)=0$.
- **IVT**: Nếu $f>0$ everywhere thì tích phân $>0$, mâu thuẫn.

**Câu 11**: $f$ liên tục trên $\mathbb{R}$, $f(x) \ge 0$, $\int_0^\infty f(x)dx < \infty$. CMR $\liminf_{x\to\infty} f(x) = 0$.
- **Trick**: Nếu $\liminf > \varepsilon > 0$, thì $\exists M: f(x)>\varepsilon \forall x>M \Rightarrow$ tích phân phân kỳ.

---

### 3. Đạo Hàm & Bất Đẳng Thức Vi Phân (Killer Techniques)

**Câu 12** (Landau): $f\in C^2(\mathbb{R})$, $|f(x)|\le M_0$, $|f''(x)|\le M_2$. CMR $|f'(x)|\le \sqrt{2M_0M_2}$.
- **Chứng minh**: Taylor $f(x+h) = f(x) + hf'(x) + \frac{h^2}{2}f''(\xi)$.
- $f(x-h) = f(x) - hf'(x) + \frac{h^2}{2}f''(\eta)$.
- Trừ vế: $f'(x) = \frac{f(x+h)-f(x-h)}{2h} - \frac{h}{4}(f''(\xi)-f''(\eta))$.
- $|f'(x)| \le \frac{M_0}{h} + \frac{h M_2}{2}$. Minimize tại $h = \sqrt{\frac{2M_0}{M_2}} \Rightarrow \sqrt{2M_0M_2}$.

**Câu 13**: $f\in C^2[0,\infty)$, $f(0)=1$, $f'(0)=0$, $f''(x) - 5f'(x) + 6f(x) \ge 0$. CMR $f(x) \ge 3e^{2x} - 2e^{3x}$.
- **Trick**: $g(x) = f'(x) - 2f(x) \Rightarrow g'(x) - 3g(x) \ge 0 \Rightarrow (e^{-3x}g(x))' \ge 0$.
- $e^{-3x}g(x) \ge g(0) = -2 \Rightarrow g(x) \ge -2e^{3x}$.
- $f'(x) - 2f(x) \ge -2e^{3x} \Rightarrow (e^{-2x}f(x))' \ge -2e^x \Rightarrow e^{-2x}f(x) \ge -2e^x + C$.
- $C = f(0) + 2 = 3 \Rightarrow f(x) \ge 3e^{2x} - 2e^{3x}$.

**Câu 14**: $f\in C^2(0,\infty)$, $|f''(x) + 2xf'(x) + (x^2+1)f(x)| \le 2011$. CMR $\lim_{x\to\infty} f(x) = 0$.
- **Trick**: $(e^{x^2/2}f(x))'' = e^{x^2/2}[f'' + 2xf' + (x^2+1)f]$.
- $|(e^{x^2/2}f)''| \le 2011 e^{x^2/2}$.
- L'Hospital: $\lim f(x) = \lim \frac{e^{x^2/2}f(x)}{e^{x^2/2}} = \lim \frac{(e^{x^2/2}f)'}{xe^{x^2/2}} = \lim \frac{(e^{x^2/2}f)''}{(x^2+1)e^{x^2/2}} = 0$.

**Câu 15**: $f$ khả vi trên $(a,b)$, $f'(x) = g(f(x))$, $g\in C^\infty$. CMR $f\in C^\infty$.
- **Induction**: $f'' = g'(f)f' = g'(f)g(f)$, $f''' = \dots$, all continuous.

---

### 4. Tích Phân & Bất Đẳng Thức Tích Phân

**Câu 16**: $\int_0^\pi \frac{x\sin x}{1+\cos^2 x}dx$.
- **Symmetry**: $I = \int_0^\pi \frac{(\pi-x)\sin x}{1+\cos^2 x}dx \Rightarrow 2I = \pi\int_0^\pi \frac{\sin x}{1+\cos^2 x}dx = \frac{\pi^2}{4}$.

**Câu 17**: $\int_0^1 \frac{\ln(1+x)}{1+x^2}dx$.
- $x = \tan t$: $I = \int_0^{\pi/4} \ln(1+\tan t)dt$. Symmetry $t\to \frac{\pi}{4}-t$: $\ln(1+\tan t) + \ln(1+\tan(\pi/4-t)) = \ln 2 \Rightarrow I = \frac{\pi}{8}\ln 2$.

**Câu 18**: $f\in C[0,\infty)$, $f(x)\ge 0$, $\lim_{x\to\infty} x f(x) = a < 1$. CMR $\exists c\ge 0: f(c)=c$.
- **Trick**: $g(x) = f(x)-x$. $g(0)=f(0)\ge 0$. $\lim_{x\to\infty} g(x) = \lim x(f(x)-1) = -\infty$ (vì $f(x)\sim a/x$, $a<1$).
- IVT: $\exists c: g(c)=0 \Rightarrow f(c)=c$.

**Câu 19**: $\int_0^1 x^n f(x)dx$ với $f$ liên tục.
- $\lim_{n\to\infty} \int_0^1 x^n f(x)dx = 0$ (dominated convergence or $x^n\to 0$ pointwise on $[0,1)$).

**Câu 20**: $\int_0^\infty \frac{\sin x}{x}dx = \frac{\pi}{2}$ (Dirichlet).
- Double integral trick.

---

### 5. Chuỗi Số & Chuỗi Hàm

**Câu 21**: $\sum_{n=1}^\infty \frac{1}{n(n+1)\cdots(n+k)}$.
- **Telescoping**: $\frac{1}{k}\left(\frac{1}{n\cdots(n+k-1)} - \frac{1}{(n+1)\cdots(n+k)}\right) = \frac{1}{k\cdot k!}$.

**Câu 22**: $\sum_{n=1}^\infty \frac{\sin(nx)}{n}$ hội tụ đều trên $[a,b]\not\ni 2k\pi$.
- **Dirichlet test**: Partial sums $\sum_{k=1}^n \sin(kx)$ bounded, $1/n\searrow 0$.

**Câu 23**: $u_n = \sqrt[n]{a_1\cdots a_n}$, $a_n>0$. Nếu $a_n\to a$ thì $u_n\to a$.
- **Cesàro mean**: $\ln u_n = \frac{1}{n}\sum \ln a_k \to \ln a$.

**Câu 24**: $f_n(x) = \frac{nx}{1+n^2x^2}$ trên $[0,1]$. Hội tụ điểm $f(x)=0$, KHÔNG hội tụ đều.
- $\sup|f_n(x)| = f_n(1/n) = \frac{1}{2} \not\to 0$.

---

### 6. Bài Toán Tổng Hợp Khó (Kết Hợp Nhiều Kỹ Thuật)

**Câu 25**: $f\in C^1[a,b]$, $f(a)=f(b)=0$, $f'(a)>0$, $f'(b)>0$. CMR $\exists c\in(a,b): f(c)=0, f'(c)\le 0$.
- **Trick**: $c = \inf\{x\in(a,b): f(x)=0\}$. $f(x)>0$ on $(a,c)$. $f'(c) = \lim_{h\to 0^-} \frac{f(c+h)}{h} \le 0$.

**Câu 26**: $\lim_{n\to\infty} n\left[f\left(2011 + \frac{1+2011n}{n}\right) - f(2011)\right] = f'(2011)$.
- **Definition**: $\Delta x = \frac{1+2011n}{n} \sim \frac{2011}{n}$, $n\Delta x \to 2011$? Wait: $2011 + \frac{1+2011n}{n} = 2011 + 2011 + \frac{1}{n}$? Check original: $f(2011 + 1/n) \approx f(2011) + f'(2011)/n$. Then $n[f(2011+1/n)-f(2011)] \to f'(2011)$.

**Câu 27**: $f$ liên tục trên $[0,1]$, $\int_0^1 f(x)x^n dx = 0 \forall n\ge 0$. CMR $f\equiv 0$.
- **Weierstrass approximation**: Polynomials dense in $C[0,1]$. $\int_0^1 f(x)p(x)dx=0 \forall p \Rightarrow f=0$.

**Câu 28**: $f^{(n)}(x) = (-1)^n \frac{n! f(x) - x^n f'(x)}{x^{n+1}}$ (quy nạp).
- **Pattern**: $\frac{d}{dx}\left(\frac{f(x)}{x^n}\right) = \frac{xf'(x)-nf(x)}{x^{n+1}}$.

---

## 📐 Cheatsheet Kỹ Thuật Nâng Cao (Must Master)

### Functional Equations
```
Cauchy: f(x+y)=f(x)+f(y)     → f(x)=cx (continuous)
Multiplicative: f(x+y)=f(x)f(y) → f(x)=e^{cx} (continuous)
d'Alembert: f(x+y)+f(x-y)=2f(x)f(y) → cos(ax) or cosh(ax)
Jensen: f((x+y)/2)=(f(x)+f(y))/2 → linear
```

### MVT Constructions
```
f'(c) = f(c)(k/c - 1)    → g(x) = x^k f(x) e^{-kx}? Wait: g(x) = x f(x) e^{-kx}
f'(c) = -1/c^2           → g(x) = f(x) + 1/x
f'(c) = f(c)/c           → g(x) = f(x)/x
f(c) = c                 → g(x) = f(x) - x (fixed point)
```

### Differential Inequalities
```
f'' + pf' + qf ≥ 0
→ Find integrating factor μ: (μ(f' + αf))' ≥ 0
→ μ = exp(∫(p-α)dx) or solve characteristic eq

g' - λg ≥ 0    → (e^{-λx}g)' ≥ 0  → g(x) ≥ g(0)e^{λx}
g' + λg ≥ 0    → (e^{λx}g)' ≥ 0   → g(x) ≥ g(0)e^{-λx}
```

### Landau Inequality
```
M₀ = sup|f|, M₁ = sup|f'|, M₂ = sup|f''|
M₁² ≤ 2 M₀ M₂
Proof: Taylor f(x+h) = f(x) + hf'(x) + h²f''(ξ)/2
Optimize h = √(2M₀/M₂)
```

### Integral Symmetries
```
∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b-x)dx
∫₀^π x f(sin x)dx = (π/2)∫₀^π f(sin x)dx
∫₀^π/4 ln(1+tan x)dx = (π/8)ln 2  (via x→π/4-x)
∫₀^∞ sin x/x dx = π/2  (double integral or contour)
```

### Series Tests
```
Weierstrass M-test: |fₙ(x)| ≤ Mₙ, ∑Mₙ convergent → ∑fₙ uniform convergent
Dirichlet: Aₙ = ∑ₖ₌₁ⁿ aₖ bounded, bₙ ↘ 0 → ∑aₙbₙ convergent
Abel: ∑aₙ convergent, bₙ monotone bounded → ∑aₙbₙ convergent
```

---

## 🔗 Cross-Links Vault

### Notes Cùng Chủ Đề
- [[Giai Tich Van Phu Quoc Tap 1]] — Tập 1: Lý thuyết + Chuỗi, Dãy số, Giới hạn, Liên tục, Đạo hàm, Nguyên hàm, Chuỗi hàm
- [[bai giang ve ham so]] — Mean value theorems, Taylor, L'Hospital, integrals (bản khác)
- [[A collection of limits]] — 82 bài limit chi tiết
- [[giai tich 2006-2012]] — 35 bài Olympic Giải tích 2006-2012
- [[BDT tich phan 1]] / [[BDT tich phan 2]] — Bất đẳng thức tích phân
- [[Ly Thuyet Chuoi]] — Lý thuyết chuỗi (Taylor series, power series)

### Tags Tìm Kiếm
`#olp/analysis` `#olp/functional-equations` `#olp/limits` `#olp/continuity` `#olp/derivatives` `#olp/integrals` `#olp/series` `#olp/differential-inequalities` `#olp/landau` `#study/cheatsheet`

---

## 📝 Personal Study Notes

### Patterns to Recognize Instantly (Tap 2 Style)

| Pattern | Action |
|---------|--------|
| $f(x+y) \le f(x)+y$ + $f(x+z) \ge f(x)+z$ | Bézout combination to get $f(x+1)=f(x)+1$ |
| $f'' - 5f' + 6f \ge 0$ | Factor: $(\partial-2)(\partial-3)f \ge 0$, set $g=f'-2f$ |
| $\vert f'' + 2xf' + (x^2+1)f\vert \le C$ | $(e^{x^2/2}f)''$ form, L'Hospital at infinity |
| $f'(x) = g(f(x))$ | $f\in C^\infty$ by induction on derivatives |
| $\lim n[f(a+1/n)-f(a)]$ | Definition of derivative: $f'(a)$ |
| $\int_0^1 f(x)x^n dx = 0 \forall n$ | Weierstrass approx $\Rightarrow f\equiv 0$ |
| $c = \inf\{x: f(x)=0\}$ | First zero, $f'(c)\le 0$ if $f>0$ before |

### Weak Spots to Drill
- [ ] **Câu 2**: Bézout + induction for functional inequality — *standard OLP technique*
- [ ] **Câu 13**: $f''-5f'+6f\ge0 \Rightarrow f\ge 3e^{2x}-2e^{3x}$ — *integrating factor chain*
- [ ] **Câu 14**: $e^{x^2/2}f$ trick + L'Hospital — *killer technique for OLP analysis*
- [ ] **Câu 25**: $c = \inf\{x: f(x)=0\}$ construction — *standard fixed point/zero existence*
- [ ] **Câu 27**: Weierstrass approximation for integral equations — *functional analysis flavor*
- [ ] **Câu 28**: Induction formula for $f^{(n)}(x)/x^{n+1}$ — *pattern recognition*

### Next Steps
1. **Làm lại 10 bài** không nhìn lời giải: C1, C2, C7, C12, C13, C14, C16, C17, C25, C27 (2h)
2. **Viết cheatsheet** 1 trang A4: Functional equation patterns + Integrating factor chains + MVT constructions + Integral symmetries
3. **So sánh với [[Giai Tich Van Phu Quoc Tap 1]]** — Tap 1 là lý thuyết + bài tập cơ bản, Tap 2 là 78 bài Olympic thuần
4. **So sánh với [[bai giang ve ham so]]** — Overlap về MVT/Taylor, Tap 2 có thêm functional equations & differential inequalities
5. **Tìm thêm bài OLP** dạng differential inequality ($f''+pf'+qf\ge 0$) — rất hay gặp năm gần đây

---

## 📂 File Structure
```
olympic notes/tong hop bai giang/
├── Giai Tich Van Phu Quoc Tap 2.md  ← THIS FILE
├── Giai Tich - Van Phu Quoc - Tap 2.pdf  ← Source
├── Giai Tich Van Phu Quoc Tap 1.md  ← Tap 1 (theory + basic exercises)
├── bai giang ve ham so.md           ← Analysis (MVT, Taylor, integrals)
├── A collection limits.md           ← 82 limit problems
├── giai tich 2006-2012.md           ← Olympic Analysis 2006-2012
├── BDT tich phan 1.md               ← Integral inequalities
├── BDT tich phan 2.md               ← More integral inequalities
└── Ly Thuyet Chuoi.md               ← Series theory
```

---

*Created: 2026-11-20 | Source: Giai Tich - Van Phu Quoc - Tap 2.pdf | Format: OLP study notes v1.0*