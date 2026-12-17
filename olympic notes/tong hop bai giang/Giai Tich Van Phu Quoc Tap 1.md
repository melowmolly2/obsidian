---
tags: [olp, analysis, sequences, limits, continuity, derivatives, integrals, series, van-phu-quoc, olympiad]
source: "Giai Tich - Van Phu Quoc - Tap 1.pdf"
folder: "tong hop bai giang"
---

# Bài Tập Giải Tích Dành Cho Olympic Toán - Văn Phú Quốc (Tập 1)

> **Nguồn**: `olympic notes/tong hop bai giang/Giai Tich - Van Phu Quoc - Tap 1.pdf`  
> **Tác giả**: Văn Phú Quốc - GV. Trường Đại học Quảng Nam  
> **Nguồn gốc**: MathVN.com  
> **Chủ đề**: 7 chương: Chuỗi & Dãy số, Hàm số & Giới hạn, Tính liên tục & Đạo hàm, Nguyên hàm & Tích phân, Chuỗi số & Chuỗi hàm, Bài tập tổng hợp nâng cao, Đề thi Hội Toán học VN 1993-2011  
> **Độ khó**: Olympic Sinh viên / Học sinh giỏi - Rất đầy đủ, có tóm tắt lý thuyết + lời giải chi tiết

---

## 📋 Tổng Quan Cấu Trúc

| Chương | Chủ đề | Phần |
|--------|--------|------|
| **1** | **Chuỗi & Dãy số** | 1. Lý thuyết, 2. Dạng bài tập, 3. Bài tập đề nghị |
| **2** | **Hàm số & Giới hạn** | Lý thuyết (Định nghĩa, tính chất, Heine, Cauchy), Các dạng bài, Bài tập đề nghị |
| **3** | **Tính liên tục & Đạo hàm** | Định lý Rolle, Lagrange, Cauchy, Taylor, L'Hospital, Ứng dụng đạo hàm |
| **4** | **Nguyên hàm & Tích phân** | Định lý cơ bản, Bài tập tích phân, Ứng dụng |
| **5** | **Chuỗi số & Chuỗi hàm** | Quy tắc Cauchy, D'Alembert, Abel, Dirichlet, Tổng quát hóa |
| **6** | **Bài tập tổng hợp nâng cao** | Kết hợp nhiều chương |
| **7** | **Đề thi Hội Toán học VN** | 1993-2011 |

---

## 🔑 Chương 1: Chuỗi & Dãy Số — Các Dạng Bài Tập Điển Hình

### 1.1 Dãy Số Đệ Quy & Bất Đẳng Thức

**Bài 1.1**: $x_1 = \frac{1}{2}$, $x_{n+1} = \frac{x_n + 1}{2x_n + 1}$. CMR $\frac{1}{\sqrt{2}} < x_n < \sqrt{2}$.
- **Trick**: Chứng minh $\frac{1}{\sqrt{2}} < x_n < \sqrt{2}$ bằng quy nạp. $f(x) = \frac{x+1}{2x+1}$ giảm trên $(0,\infty)$.

**Bài 1.2**: $x_1 = 1$, $x_{n+1} = \sqrt{1 + n x_n}$. CMR $x_n < n+1$.
- **Trick**: Quy nạp mạnh: giả sử $x_k < k+1 \forall k\le n$, thì $x_{n+1} = \sqrt{1 + n x_n} < \sqrt{1 + n(n+1)} < n+2$.

**Bài 1.3**: $u_1 = 1$, $u_{n+1} = u_n + \frac{1}{u_n^2}$. CMR $u_n \to \infty$ và ước lượng $u_n$.
- **Trick**: $u_{n+1}^3 - u_n^3 = 3 + \frac{3}{u_n^3} + \frac{1}{u_n^6} > 3 \Rightarrow u_n^3 > 3n-2 \Rightarrow u_n > \sqrt[3]{3n-2}$.

**Bài 1.4**: $x_1 = 1$, $x_{n+1} = \frac{n x_n}{x_n + n}$. Tìm $\lim x_n$.
- **Trick**: $\frac{1}{x_{n+1}} = \frac{1}{n} + \frac{1}{x_n} \Rightarrow \frac{1}{x_n} = H_{n-1} + 1 \sim \ln n \Rightarrow x_n \sim \frac{1}{\ln n} \to 0$.

**Bài 1.5**: $u_1 = 2$, $u_{n+1} = u_n + \frac{n}{u_n}$. CMR $u_n \sim \sqrt{n^2}$.
- **Trick**: $u_{n+1}^2 - u_n^2 = 2n + \frac{n^2}{u_n^2} \sim 2n \Rightarrow u_n^2 \sim n^2 \Rightarrow u_n \sim n$.

### 1.2 Dãy Số Với Hàm Lũy Thừa & Logarit

**Bài 1.6**: $x_n = \sqrt[n]{a_1 a_2 \cdots a_n}$, $a_n > 0$. CMR $\lim x_n = \lim a_n$ (nếu tồn tại).
- **Trick**: $\ln x_n = \frac{1}{n}\sum \ln a_k \to \ln a$ (Cesàro).

**Bài 1.7**: $u_n = \left(1 + \frac{1}{n}\right)^n$, $v_n = \left(1 + \frac{1}{n}\right)^{n+1}$. CMR $u_n$ tăng, $v_n$ giảm, cùng limit $e$.
- **Trick**: $\frac{u_{n+1}}{u_n} = \frac{(n+1)^{2n+1}}{n^n(n+2)^{n+1}} > 1$ (Bernoulli).

### 1.3 Tổng Dãy & Bất Đẳng Thức Cauchy-Schwarz

**Bài 1.15**: $a_k > 0$, $\sum_{k=1}^n a_k = 1$. CMR $\sum \frac{1}{a_k} \ge n^2$.
- **Cauchy**: $(\sum a_k)(\sum 1/a_k) \ge (\sum 1)^2 = n^2$.

**Bài 1.16**: $x,y > 0$, $x+y=1$. CMR $x^x y^y + x^y y^x \le 1$.
- **Trick**: $x^x y^y \le x^2 + y^2$, $x^y y^x \le 2xy$? Cần Weighted AM-GM.

**Bài 1.17**: $\sum_{k=1}^n \frac{1}{k} > \ln(n+1)$.
- **Integral test**: $\int_1^{n+1} \frac{dx}{x} < \sum_{k=1}^n \frac{1}{k}$.

**Bài 1.18**: $u_n = \frac{1}{\sqrt{n+1}} + \frac{1}{\sqrt{n+2}} + \cdots + \frac{1}{\sqrt{2n}}$. CMR $\lim u_n = 2(\sqrt{2}-1)$.
- **Riemann sum**: $u_n = \frac{1}{n}\sum_{k=1}^n \frac{1}{\sqrt{1+k/n}} \to \int_0^1 \frac{dx}{\sqrt{1+x}} = 2(\sqrt{2}-1)$.

### 1.4 Dãy Số Hệ Thống & Telescoping

**Bài 1.19**: $x_{n+1} = \frac{x_n + 1}{x_n + 2}$, $x_1 > 0$. Tìm $\lim x_n$.
- **Fixed point**: $L = \frac{L+1}{L+2} \Rightarrow L^2+L-1=0 \Rightarrow L = \frac{\sqrt{5}-1}{2}$.
- **Monotonicity**: Check $f(x) = \frac{x+1}{x+2}$ derivative $f'(x) = \frac{1}{(x+2)^2} > 0$.

**Bài 1.20**: $x_1 = 1$, $x_{n+1} = \sqrt{2 + x_n}$. Tìm $\lim x_n$.
- **Trick**: Tăng, chặn trên bởi 2 (nếu $x_n < 2 \Rightarrow x_{n+1} < \sqrt{4} = 2$). Limit $L = \sqrt{2+L} \Rightarrow L=2$.

**Bài 1.21**: $u_n = \frac{1}{1\cdot2} + \frac{1}{2\cdot3} + \cdots + \frac{1}{n(n+1)}$.
- **Telescoping**: $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1} \Rightarrow u_n = 1 - \frac{1}{n+1} \to 1$.

**Bài 1.22**: $u_n = \sqrt{n} \left(\sqrt{1+\frac{1}{n}} + \cdots + \sqrt{1+\frac{n}{n}}\right) - n$.
- **Riemann**: $\frac{1}{n}\sum \sqrt{n+k} - 1$? Rewrite.

**Bài 1.23** (Đặc biệt): $u_n = \frac{f(1)f(3)\cdots f(2n-1)}{f(2)f(4)\cdots f(2n)}$ với $f(x) = x^4+2x^3+3x^2+2x+2$.
- **Key**: $f(k) = (k^2+1)[(k+1)^2+1] \Rightarrow$ massive telescoping!
- $u_n = \frac{(1^2+1)(3^2+1)\cdots((2n-1)^2+1)}{(2^2+1)(4^2+1)\cdots((2n)^2+1)} \cdot \frac{(2^2+1)(4^2+1)\cdots((2n)^2+1)}{(3^2+1)(5^2+1)\cdots((2n+1)^2+1)}$
- $u_n = \frac{2}{2n^2+2n+1} < \frac{1}{n(n+1)} \Rightarrow \sum u_n < 1$.

**Bài 1.24**: $u_0 = \frac{1}{2}$, $u_k = u_{k-1} + \frac{1}{n}u_{k-1}^2$ ($k=1..n$). CMR $1 - \frac{1}{n} < u_n < 1$.
- **Trick**: $\frac{1}{u_{k-1}} - \frac{1}{u_k} = \frac{1}{n+u_{k-1}}$. Sum from 1 to n $\Rightarrow \frac{1}{u_n} - \frac{1}{u_0} = \sum \frac{1}{n+u_{k-1}}$. Bound sum.

---

## 🔑 Chương 2: Giới Hạn Hàm Số

### 2.1 Các Định Lý Cốt Lõi

| Định lý | Nội dung |
|---------|----------|
| **Heine** | $\lim_{x\to x_0} f(x) = L \Leftrightarrow \forall x_n\to x_0, f(x_n)\to L$ |
| **Cauchy** | $\lim_{x\to x_0} f(x)$ tồn tại $\Leftrightarrow \forall \varepsilon>0, \exists \delta>0: \vert x-y\vert<\delta \Rightarrow \vert f(x)-f(y)\vert<\varepsilon$ |
| **Squeeze** | $g(x)\le f(x)\le h(x)$, $g,h\to L \Rightarrow f\to L$ |
| **L'Hospital** | $\frac{0}{0}$ or $\frac{\infty}{\infty}$, $f,g$ khả vi, $g'\ne0$, $\lim f'/g'$ tồn tại $\Rightarrow \lim f/g = \lim f'/g'$ |
| **Taylor** | $f(x_0+h) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}h^k + o(h^n)$ (Peano) / $+ \frac{f^{(n+1)}(c)}{(n+1)!}h^{n+1}$ (Lagrange) |

### 2.2 Các Bài Tập Điển Hình

**Bài 2.1**: $\lim_{x\to 0} x^2 \left(1 + \frac{1}{2} + \cdots + \left[\frac{1}{x}\right]\right)$.
- **Floor function**: $n \le \frac{1}{x} < n+1$ with $n = \left[\frac{1}{x}\right]$.
- Sum $= \frac{n(n+1)}{2} \sim \frac{1}{2x^2} \Rightarrow$ limit $= \frac{1}{2}$.

**Bài 2.2**: $\lim_{x\to 0} \frac{\ln(1+x) - x + \frac{x^2}{2} - \frac{x^3}{3}}{x^4}$.
- **Taylor**: $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + o(x^4)$.
- Numerator $= -\frac{x^4}{4} + o(x^4) \Rightarrow$ limit $= -\frac{1}{4}$.

**Bài 2.3**: $\lim_{x\to 0} \frac{e^x - 1 - x - \frac{x^2}{2}}{x^3}$.
- **Taylor**: $e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + o(x^3) \Rightarrow$ limit $= \frac{1}{6}$.

**Bài 2.4**: $\lim_{x\to \infty} \left(\frac{x+1}{x-1}\right)^x$.
- **Rewrite**: $\left(1 + \frac{2}{x-1}\right)^x = \left[\left(1 + \frac{2}{x-1}\right)^{\frac{x-1}{2}}\right]^{\frac{2x}{x-1}} \to e^2$.

---

## 🔑 Chương 3: Tính Liên Tục & Đạo Hàm

### 3.1 Bộ Công Cụ Định Lý (Must Master)

| Định lý | Điều kiện | Kết luận | Ứng dụng OLP |
|---------|-----------|----------|--------------|
| **Rolle** | $f\in C[a,b], f\in D(a,b), f(a)=f(b)$ | $\exists c\in(a,b): f'(c)=0$ | Tồn tại nghiệm $f'=0$, xây dựng $F(x)$ chứa tích phân |
| **Lagrange** | $f\in C[a,b], f\in D(a,b)$ | $\exists c: f'(c) = \frac{f(b)-f(a)}{b-a}$ | Liên hệ $f(b)-f(a)$ với $f'(c)$, bất đẳng thức |
| **Cauchy** | $f,g$ như trên, $g'\ne0$ | $\exists c: \frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(c)}{g'(c)}$ | Tỷ số đạo hàm, L'Hospital |
| **Taylor (Peano)** | $f^{(n)}(x_0)$ tồn tại | $f(x_0+h) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}h^k + o(h^n)$ | Limit $h\to 0$, so sánh bậc |
| **Taylor (Lagrange)** | $f\in C^n[a,b], f^{(n+1)}$ tồn tại | $f(x) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}(x-x_0)^k + \frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$ | Bất đẳng thức, ước lượng, tồn tại $c$ |
| **L'Hospital** | $\frac{0}{0}$ or $\frac{\infty}{\infty}$ | $\lim \frac{f}{g} = \lim \frac{f'}{g'}$ | Limit vô định |

### 3.2 Ứng Dụng Đạo Hàm (Bài 3.18 - 3.25)

**Bài 3.18**: $f\in C[0,a]\cap D(0,a)$, $f(a)=0$. CMR $\exists c\in(0,a): f'(c) = f(c)\left(\frac{2011}{c} - 1\right)$.
- **Trick**: $g(x) = x f(x) e^{-2011x}$, $g(0)=g(a)=0 \Rightarrow$ Rolle $\Rightarrow g'(c)=0$.

**Bài 3.19**: $f\in C^1(1,\infty)$, $f(1)=1$, $f(x)\le \frac{1}{x}$. CMR $f'(x) = -\frac{1}{x^2}$ có nghiệm $>1$.
- **Trick**: $g(x) = f(x) - \frac{1}{x}$, $g(1)=0$, $\lim_{x\to\infty}g(x)=0$, Rolle $\Rightarrow \exists x_0: g'(x_0)=0$.

**Bài 3.20**: $f\in C^1(0,\infty)$, $\lim_{x\to\infty}f(x)=0$, $|f''(x)|\le M$. CMR $\lim_{x\to\infty}f'(x)=0$.
- **Trick**: Taylor $f(x+h)=f(x)+hf'(x)+\frac{h^2}{2}f''(\xi)$. Chọn $h=\sqrt{2\varepsilon/M}$.

**Bài 3.21**: $f\in C^2(\mathbb{R})$, $f(x)\ge 0$, $|f''(x)|\le 1$. CMR $|f'(x)|\le \sqrt{2}$.
- **Landau inequality**: $M_1^2 \le 2 M_0 M_2$ with $M_k = \sup|f^{(k)}|$.

**Bài 3.22**: $f\in C^2(\mathbb{R})$, $f''(x) \ge f(x)$, $f(a)=f(b)=0$. CMR $f\equiv 0$ on $[a,b]$.
- **Trick**: Assume max $>0$ at $x_0\in(a,b) \Rightarrow f''(x_0)\le 0$ but $f''(x_0)\ge f(x_0)>0$ contradiction.

**Bài 3.23**: $f\in C^1[0,1]$, $f(0)=0$, $f'(x) \le f(x)$. CMR $f\equiv 0$.
- **Trick**: $g(x) = e^{-x}f(x)$, $g'(x) = e^{-x}(f'-f)\le 0 \Rightarrow g\le g(0)=0 \Rightarrow f\le 0$, but $f\ge 0$? Need $f(x)\ge 0$ assumption.

---

## 🔑 Chương 4: Nguyên Hàm & Tích Phân

### 4.1 Định Lý Cơ Bản & Kỹ Thuật

| Kỹ thuật | Công thức | Khi dùng |
|----------|-----------|----------|
| **FTC I** | $\frac{d}{dx}\int_a^x f(t)dt = f(x)$ | Đạo hàm hàm tích phân |
| **FTC II** | $\int_a^b f(x)dx = F(b)-F(a)$ ($F'=f$) | Tính tích phân xác định |
| **Leibniz** | $\frac{d}{dx}\int_{\alpha(x)}^{\beta(x)} f(t)dt = f(\beta)\beta' - f(\alpha)\alpha'$ | Giới hạn biến đổi |
| **Integration by parts** | $\int u dv = uv - \int v du$ | Sản phẩm hàm |
| **Substitution** | $\int f(g(x))g'(x)dx = \int f(u)du$ | Hàm hợp |
| **Symmetry** | $\int_a^b f(x)dx = \int_a^b f(a+b-x)dx$ | Tích phân đối xứng |

### 4.2 Bài Tập Điển Hình

**Bài 4.1**: $\int_0^\pi \frac{x\sin x}{1+\cos^2 x}dx$.
- **Symmetry**: $I = \int_0^\pi \frac{(\pi-x)\sin x}{1+\cos^2 x}dx \Rightarrow 2I = \pi\int_0^\pi \frac{\sin x}{1+\cos^2 x}dx = \frac{\pi^2}{4}$.

**Bài 4.2**: $\int_0^1 \frac{\ln(1+x)}{1+x^2}dx$.
- **Sub**: $x = \tan t$, $I = \int_0^{\pi/4} \ln(1+\tan t)dt$. Symmetry $t\to \frac{\pi}{4}-t \Rightarrow I = \frac{\pi}{8}\ln 2$.

**Bài 4.3**: $\int_0^\infty \frac{\sin x}{x}dx = \frac{\pi}{2}$ (Dirichlet integral).
- **Double integral**: $\int_0^\infty \frac{\sin x}{x}dx = \int_0^\infty \int_0^\infty e^{-xy}\sin x dy dx = \int_0^\infty \frac{1}{1+y^2}dy = \frac{\pi}{2}$.

---

## 🔑 Chương 5: Chuỗi Số & Chuỗi Hàm

### 5.1 Các Quy Tắc Hội Tụ

| Quy tắc | Điều kiện | Kết luận |
|---------|-----------|----------|
| **Cauchy (Root)** | $\limsup \sqrt[n]{\vert a_n\vert} = L$ | $L<1$: hội tụ; $L>1$: phân kỳ; $L=1$: không kết luận |
| **D'Alembert (Ratio)** | $\lim \vert\frac{a_{n+1}}{a_n}\vert = L$ | Tương tự Cauchy |
| **Raabe** | $n(\frac{\vert a_n\vert}{\vert a_{n+1}\vert}-1) \to R$ | $R>1$: hội tụ; $R<1$: phân kỳ |
| **Abel** | $\sum a_n$ hội tụ, $b_n$ đơn điệu chặn | $\sum a_n b_n$ hội tụ |
| **Dirichlet** | Partial sums $A_n$ chặn, $b_n\searrow 0$ | $\sum a_n b_n$ hội tụ |
| **Weierstrass M-test** | $\vert f_n(x)\vert \le M_n$, $\sum M_n$ hội tụ | $\sum f_n$ hội tụ đều |

### 5.2 Chuỗi Hàm & Hàm Lực

**Bài 5.1**: $\sum_{n=1}^\infty \frac{x^n}{n}$ on $(-1,1]$.
- $R=1$, hội tụ tại $x=-1$ (alternating), phân kỳ tại $x=1$ (harmonic).

**Bài 5.2**: $\sum_{n=1}^\infty \frac{\sin(nx)}{n}$.
- Dirichlet: partial sums $\sum \sin(nx)$ bounded, $1/n\searrow 0 \Rightarrow$ hội tụ đều trên mọi $[a,b]\not\ni 2k\pi$.

---

## 🔑 Chương 6: Bài Tập Tổng Hợp Nâng Cao

**Bài 6.1**: $f\in C[0,1]$, $\int_0^1 f(x)dx = 0$. CMR $\exists c\in(0,1): \int_0^c f(x)dx = \frac{f(c)}{c}$.
- **Trick**: $F(x) = e^{-x^2}\int_0^x f(t)dt$, Rolle.

**Bài 6.2**: $f\in C^1[0,\infty)$, $f(0)=0$, $f'(x) \le f(x)$. CMR $f\equiv 0$.
- $g(x)=e^{-x}f(x)$, $g'(x)\le 0$, $g(0)=0 \Rightarrow g\le 0$, but $f\ge 0$? Need $f\ge 0$ assumption.

---

## 🔑 Chương 7: Đề Thi Hội Toán Học VN 1993-2011

*Tóm tắt các năm - xem file gốc để chi tiết từng bài*

---

## 📐 Cheatsheet Công Thức Nhanh (1 Trang A4)

### Limits & Taylor
```
lim x→0 sin x/x = 1
lim x→0 (eˣ-1)/x = 1
lim x→0 ln(1+x)/x = 1
lim x→0 (1+x)^α - 1/x = α
lim x→∞ (1+a/x)^x = e^a

Taylor Peano: f(h) = f(0) + hf'(0) + h²f''(0)/2! + ... + hⁿf⁽ⁿ⁾(0)/n! + o(hⁿ)
Taylor Lagrange: f(x) = Σₖ₌₀ⁿ f⁽ᵏ⁾(x₀)(x-x₀)ᵏ/k! + f⁽ⁿ⁺¹⁾(c)(x-x₀)ⁿ⁺¹/(n+1)!
```

### MVT Toolkit
```
Rolle: f(a)=f(b) → ∃c: f'(c)=0
Lagrange: ∃c: f'(c) = (f(b)-f(a))/(b-a)
Cauchy: ∃c: (f(b)-f(a))g'(c) = (g(b)-g(a))f'(c)
Darboux: f' has intermediate value property
```

### Landau Inequality
```
Mₖ = sup|f⁽ᵏ⁾|
M₁² ≤ 2 M₀ M₂
```

### Integral Tricks
```
∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b-x)dx
∫₀^π x f(sin x)dx = (π/2)∫₀^π f(sin x)dx
Leibniz: d/dx ∫_{α(x)}^{β(x)} f(t)dt = f(β)β' - f(α)α'
```

### Series Convergence
```
Cauchy: limsup |aₙ|^(1/n)
D'Alembert: lim |aₙ₊₁/aₙ|
Raabe: n(|aₙ/aₙ₊₁|-1)
Abel/Dirichlet: for ∑aₙbₙ
Weierstrass M-test: uniform convergence
```

---

## 🔗 Cross-Links Vault

### Notes Cùng Chủ Đề
- [[bai giang ve ham so]] — Mean value theorems, Taylor, L'Hospital, integrals (bản khác)
- [[A collection of limits]] — 82 bài limit chi tiết
- [[giai tich 2006-2012]] — 35 bài Olympic Giải tích 2006-2012
- [[BDT tich phan 1]] / [[BDT tich phan 2]] — Bất đẳng thức tích phân
- [[Ly Thuyet Chuoi]] — Lý thuyết chuỗi (Taylor series, power series)
- [[Giai Tich Van Phu Quoc Tap 2]] — Tập 2 (cần parse)

### Tags Tìm Kiếm
`#olp/analysis` `#olp/sequences` `#olp/limits` `#olp/continuity` `#olp/derivatives` `#olp/integrals` `#olp/series` `#olp/taylor` `#olp/mvt` `#study/cheatsheet`

---

## 📝 Personal Study Notes

### Patterns to Recognize Instantly

| Pattern | Action |
|---------|--------|
| $\lim x^2(1+2+\cdots+[1/x])$ | Floor function → harmonic sum ~ 1/(2x²) → limit 1/2 |
| $u_n = u_{n-1} + 1/n u_{n-1}^2$ | Reciprocal trick: $1/u_{k-1} - 1/u_k = 1/(n+u_{k-1})$ |
| $f(x) = (x^2+1)[(x+1)^2+1]$ | Massive telescoping in products |
| $g(x) = x f(x) e^{-kx}$ | Rolle for $f'(c) = f(c)(k/c - 1)$ |
| $g(x) = f(x) - 1/x$ | Rolle for $f'(c) = -1/c^2$ |
| Landau $M_1^2 \le 2M_0M_2$ | Taylor $f(x+h)=f(x)+hf'(x)+h²f''(ξ)/2$, optimize $h$ |
| $\int_0^\pi x f(\sin x)dx$ | Symmetry $x\to\pi-x \Rightarrow \frac{\pi}{2}\int_0^\pi f(\sin x)dx$ |
| $\int_0^1 \frac{\ln(1+x)}{1+x^2}dx$ | $x=\tan t$, symmetry $t\to\pi/4-t$ |

### Weak Spots to Drill
- [ ] **Bài 1.23**: Telescoping product $f(k) = (k^2+1)[(k+1)^2+1]$ — *pattern recognition key*
- [ ] **Bài 1.24**: Reciprocal sum bound $1 - 1/n < u_n < 1$ — *technique for quadratic recurrence*
- [ ] **Bài 3.18**: $g(x) = x f(x) e^{-2011x}$ — *constructing auxiliary function for Rolle*
- [ ] **Bài 3.20**: $\lim f' = 0$ given $f''$ bounded — *Taylor with optimized $h$*
- [ ] **Bài 3.21**: Landau inequality proof — *must be able to derive in 2 minutes*
- [ ] **Chương 5**: Chuỗi hàm hội tụ đều vs điểm — *Weierstrass M-test, Dirichlet test*

### Next Steps
1. **Làm lại 10 bài** không nhìn lời giải: B1.4, B1.15, B1.18, B1.23, B1.24, B2.2, B3.18, B3.20, B3.21, B4.2 (1.5h)
2. **Viết cheatsheet** 1 trang A4: Taylor forms + MVT constructions + Integral symmetries + Series tests
3. **Parse [[Giai Tich Van Phu Quoc Tap 2]]** — tiếp tục chương 5,6,7 và đề thi
4. **So sánh với [[bai giang ve ham so]]** — overlap về MVT/Taylor, file này có thêm chuỗi/dãy số & đề thi
5. **So sánh với [[A collection of limits]]** — 82 bài limit vs các bài limit trong file này

---

## 📂 File Structure
```
olympic notes/tong hop bai giang/
├── Giai Tich Van Phu Quoc Tap 1.md  ← THIS FILE
├── Giai Tich - Van Phu Quoc - Tap 1.pdf  ← Source
├── bai giang ve ham so.md           ← Analysis (MVT, Taylor, integrals)
├── A collection limits.md           ← 82 limit problems
├── giai tich 2006-2012.md           ← Olympic Analysis 2006-2012
├── BDT tich phan 1.md               ← Integral inequalities
├── BDT tich phan 2.md               ← More integral inequalities
├── Ly Thuyet Chuoi.md               ← Series theory
└── Giai Tich Van Phu Quoc Tap 2.md  ← Need to parse
```

---

*Created: 2026-11-20 | Source: Giai Tich - Van Phu Quoc - Tap 1.pdf | Format: OLP study notes v1.0*