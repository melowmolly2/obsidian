---
tags: [olp, analysis, series, power-series, taylor-series, convergence, olympiad]
source: "Ly Thuyet Chuoi.pdf"
folder: "tong hop bai giang"
author: "PGS.TS. Lê Hoàn Hóa - Ôn thi cao học 2005"
---

# Lý Thuyết Chuỗi - Ôn Thi Cao Học

> **Nguồn**: `olympic notes/tong hop bai giang/Ly Thuyet Chuoi.pdf`  
> **Tác giả**: PGS.TS. Lê Hoàn Hóa  
> **Chủ đề**: Chuỗi số, Chuỗi hàm, Chuỗi lũy thừa (Taylor), Hội tụ đều, Ứng dụng tính đạo hàm cấp cao  
> **Độ khó**: Cao học / Olympic Sinh viên - Lý thuyết chặt chẽ + bài tập tiêu biểu

---

## 📋 Tổng Quan

| Phần | Chủ đề | Nội dung chính |
|------|--------|----------------|
| **1** | **Chuỗi số** | Định nghĩa, chuỗi không âm, các quy tắc hội tụ, chuỗi tuyệt đối/điều kiện |
| **2** | **Chuỗi hàm** | Hội tụ điểm/đều, định lý Weierstrass, Abel, Dirichlet, tính liên tục/đạo hàm/tích phân |
| **3** | **Chuỗi lũy thừa (Taylor)** | Bán kính hội tụ, phép toán trên chuỗi lũy thừa, khai triển Taylor/Maclaurin |
| **4** | **Bài tập ứng dụng** | Tính đạo hàm cấp cao tại 0, tổng chuỗi, limit dưới dấu tổng |

---

## 🔑 Phần 1: Chuỗi Số

### 1.1 Định Nghĩa & Tính Chất Cơ Bản

**Chuỗi**: $\sum_{n=1}^\infty a_n$ với dãy tổng riêng phần $s_k = \sum_{n=1}^k a_n$.
- **Hội tụ**: $\lim_{k\to\infty} s_k = S$ hữu hạn.
- **Phân kỳ**: limit không tồn tại hoặc $\pm\infty$.

**Tính chất**:
1. Thay đổi hữu hạn số hạng không ảnh hưởng hội tụ/tổng.
2. $\sum_{n=1}^\infty a_n$ và $\sum_{n=n_0}^\infty a_n$ cùng hội tụ/phân kỳ.
3. **Điều kiện cần**: Nếu hội tụ $\Rightarrow \lim a_n = 0$. (Ngược lại SAI: harmonic series).

### 1.2 Chuỗi Không Âm ($a_n \ge 0$)

Dãy $s_k$ tăng $\Rightarrow$ hội tụ $\Leftrightarrow$ chặn trên.

**Các quy tắc hội tụ (chuỗi không âm)**:

| Quy tắc | Điều kiện | Kết luận |
|---------|-----------|----------|
| **So sánh** | $0 \le a_n \le b_n$, $\sum b_n$ hội tụ | $\sum a_n$ hội tụ |
| **Cauchy (Căn)** | $\limsup \sqrt[n]{a_n} = L$ | $L<1$: hội tụ; $L>1$: phân kỳ; $L=1$: ? |
| **D'Alembert (Tỷ số)** | $\lim \frac{a_{n+1}}{a_n} = L$ | Tương tự Cauchy |
| **Raabe** | $n\left(\frac{a_n}{a_{n+1}}-1\right) \to R$ | $R>1$: hội tụ; $R<1$: phân kỳ |
| **Integral** | $a_n = f(n)$, $f$ giảm liên tục | $\sum a_n$ hội tụ $\Leftrightarrow \int_1^\infty f(x)dx$ hội tụ |

### 1.3 Chuỗi Tổng Quát (Điều Kiện Tuyệt Đối/Điều Kiện)

| Khái niệm | Định nghĩa |
|-----------|------------|
| **Hội tụ tuyệt đối** | $\sum \vert a_n\vert$ hội tụ |
| **Hội tụ điều kiện** | $\sum a_n$ hội tụ nhưng $\sum \vert a_n\vert$ phân kỳ |

**Định lý**: Hội tụ tuyệt đối $\Rightarrow$ hội tụ. Ngược lại SAI (vd: $\sum \frac{(-1)^{n+1}}{n}$).

**Quy tắc Leibniz (Chuỗi xen kẽ)**: $a_n \searrow 0 \Rightarrow \sum (-1)^{n-1}a_n$ hội tụ.

**Định lý Dirichlet**: $A_n = \sum_{k=1}^n a_k$ chặn, $b_n \searrow 0 \Rightarrow \sum a_n b_n$ hội tụ.

**Định lý Abel**: $\sum a_n$ hội tụ, $b_n$ đơn điệu chặn $\Rightarrow \sum a_n b_n$ hội tụ.

---

## 🔑 Phần 2: Chuỗi Hàm

### 2.1 Hội tụ Điểm & Hội Tụ Đều

- **Hội tụ điểm**: $\forall x\in E, \sum f_n(x)$ hội tụ.
- **Hội tụ đều**: $\forall \varepsilon>0, \exists N: \forall n\ge N, \forall x\in E, |S_n(x)-S(x)|<\varepsilon$.

### 2.2 Các Định Lý Quan Trọng (Hội Tụ Đều)

| Định lý | Điều kiện | Kết luận |
|---------|-----------|----------|
| **Weierstrass (M-test)** | $\vert f_n(x)\vert \le M_n, \sum M_n$ hội tụ | $\sum f_n$ hội tụ đều |
| **Dirichlet** | $A_n(x)=\sum_{k=1}^n f_k(x)$ chặn đều, $g_n(x)\searrow 0$ đều | $\sum f_n g_n$ hội tụ đều |
| **Abel** | $\sum f_n$ hội tụ đều, $g_n$ đơn điệu chặn đều | $\sum f_n g_n$ hội tụ đều |

### 2.3 Tính Chất Của Tổng Hội Tụ Đều

Nếu $\sum f_n$ hội tụ đều trên $E$ về $S(x)$:
1. **Liên tục**: $f_n$ liên tục $\Rightarrow S$ liên tục.
2. **Đạo hàm**: $f_n \in C^1$, $\sum f_n'$ hội tụ đều $\Rightarrow S' = \sum f_n'$.
3. **Tích phân**: $\int_a^b S(x)dx = \sum \int_a^b f_n(x)dx$.

---

## 🔑 Phần 3: Chuỗi Lũy Thừa (Taylor Series)

### 3.1 Bán Kính Hội Tụ

$\sum_{n=0}^\infty c_n (x-x_0)^n$. Bán kính $R = \frac{1}{\limsup \sqrt[n]{|c_n|}}$ (Cauchy-Hadamard).

**Khu vực hội tụ**: $(x_0-R, x_0+R)$ (có thể kiểm tra đầu mút).

### 3.2 Phép Toán Trên Chuỗi Lũy Thừa

Trong $(x_0-R, x_0+R)$:
- **Cộng/trừ**: $\sum (c_n \pm d_n)(x-x_0)^n$
- **Nhân**: Cauchy product $\sum_{k=0}^n c_k d_{n-k} (x-x_0)^n$
- **Đạo hàm**: $\sum_{n=1}^\infty n c_n (x-x_0)^{n-1}$ (cùng $R$)
- **Tích phân**: $C + \sum_{n=0}^\infty \frac{c_n}{n+1}(x-x_0)^{n+1}$ (cùng $R$)

### 3.3 Các Chuỗi Taylor (Maclaurin) Căn Bản

| Hàm | Chuỗi Taylor tại 0 | Bán kính $R$ |
|-----|-------------------|--------------|
| $e^x$ | $\sum_{n=0}^\infty \frac{x^n}{n!}$ | $\infty$ |
| $\sin x$ | $\sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{(2n+1)!}$ | $\infty$ |
| $\cos x$ | $\sum_{n=0}^\infty \frac{(-1)^n x^{2n}}{(2n)!}$ | $\infty$ |
| $\ln(1+x)$ | $\sum_{n=1}^\infty \frac{(-1)^{n-1} x^n}{n}$ | $1$ |
| $\frac{1}{1-x}$ | $\sum_{n=0}^\infty x^n$ | $1$ |
| $(1+x)^\alpha$ | $\sum_{n=0}^\infty \binom{\alpha}{n} x^n$ | $1$ ($\alpha\notin\mathbb{N}$) |
| $\arctan x$ | $\sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{2n+1}$ | $1$ |

### 3.4 Khai Triển Taylor Cấp $n$ (Phần Dư)

**Peano**: $f(x_0+h) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}h^k + o(h^n)$ (khi $h\to 0$).

**Lagrange**: $f(x) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}(x-x_0)^k + \frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$ ($c$ giữa $x_0$ và $x$).

---

## 🔑 Phần 4: Bài Tập Ứng Dụng (Tính Đạo Hàm Cấp Cao)

### Kỹ Thuật: $f^{(k)}(0) = k! \cdot [x^k] f(x)$

Tìm hệ số của $x^k$ trong chuỗi Taylor của $f$ tại 0.

**Bài 1**: $f(x) = \frac{\sin x}{x} \Rightarrow f^{(19)}(0) = ?$
- $\frac{\sin x}{x} = \sum_{n=0}^\infty \frac{(-1)^n x^{2n}}{(2n+1)!}$
- $x^{19}$: only odd powers, $2n=19$ impossible $\Rightarrow f^{(19)}(0) = 0$.

**Bài 2**: $f(x) = \ln(1+x^2) \Rightarrow f^{(17)}(0) = ?$
- $\ln(1+x^2) = \sum_{n=1}^\infty \frac{(-1)^{n-1} x^{2n}}{n}$
- $x^{17}$: only even powers $\Rightarrow 0$.

**Bài 3**: $f(x) = \frac{x^{2n+1}}{(2n+1)!}$? Wait: $f(x) = \frac{\sin x}{x} \Rightarrow$ tính $f^{(19)}(0)$.
- Degree 19 term: $\frac{(-1)^9 x^{18}}{19!}$? No: $\frac{\sin x}{x} = 1 - \frac{x^2}{3!} + \frac{x^4}{5!} - \cdots$
- $x^{18}$ term: $\frac{(-1)^9 x^{18}}{19!}$ $\Rightarrow$ coefficient of $x^{18}$ is $\frac{(-1)^9}{19!}$.
- $f^{(18)}(0) = 18! \cdot \frac{(-1)^9}{19!} = \frac{(-1)^9}{19}$.
- But question asks $f^{(19)}(0)$: odd derivative of even function = 0. ✓

**Bài 4**: $f(x) = \frac{1}{1+x^4}$. Tính $f^{(17)}(0)$.
- $\frac{1}{1+x^4} = \sum_{n=0}^\infty (-1)^n x^{4n}$.
- Powers: $0, 4, 8, 12, 16, 20, \dots$ $\Rightarrow$ no $x^{17}$ $\Rightarrow$ 0.

**Bài 5**: $f(x) = \sqrt{8+x^3}$. Tính $f^{(17)}(0)$.
- $\sqrt{8+x^3} = \sqrt{8}(1+\frac{x^3}{8})^{1/2} = 2\sqrt{2} \sum_{n=0}^\infty \binom{1/2}{n} \frac{x^{3n}}{8^n}$.
- Powers: $0, 3, 6, 9, 12, 15, 18, \dots$ $\Rightarrow$ no $x^{17}$ $\Rightarrow$ 0.

**Bài 6**: $f(x) = \ln(x + 1 + \sqrt{x^2+1})$. Tính $f^{(17)}(0)$? Or just expand.
- Note: $\ln(x+\sqrt{1+x^2}) = \operatorname{arcsinh} x = \sum_{n=0}^\infty \frac{(-1)^n (2n)!}{4^n (n!)^2 (2n+1)} x^{2n+1}$.
- $f(x) = \ln(1+x+\sqrt{1+x^2}) = \ln(1+x) + \ln(1+\frac{\sqrt{1+x^2}-1}{1+x})$? Hard.
- Better: $f'(x) = \frac{1}{\sqrt{1+x^2}} = (1+x^2)^{-1/2} = \sum_{n=0}^\infty \binom{-1/2}{n} x^{2n}$.
- Integrate: $f(x) = \sum_{n=0}^\infty \binom{-1/2}{n} \frac{x^{2n+1}}{2n+1}$.
- $f^{(17)}(0)$: need $2n+1=17 \Rightarrow n=8$. Coefficient: $\binom{-1/2}{8} \frac{1}{17}$.
- $f^{(17)}(0) = 17! \cdot \binom{-1/2}{8} \frac{1}{17} = 16! \binom{-1/2}{8}$.

**Bài 7**: $f(x) = \int_0^x \frac{\sin t}{t} dt$ (Si function).
- $\frac{\sin t}{t} = \sum_{n=0}^\infty \frac{(-1)^n t^{2n}}{(2n+1)!}$.
- $f(x) = \sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{(2n+1)(2n+1)!}$.
- $f^{(17)}(0)$: $2n+1=17 \Rightarrow n=8$. Coefficient: $\frac{(-1)^8}{17 \cdot 17!}$.
- $f^{(17)}(0) = 17! \cdot \frac{1}{17 \cdot 17!} = \frac{1}{17}$.

---

## 📐 Cheatsheet Công Thức Nhanh (1 Trang A4)

### Chuỗi Số
```
∑aₙ hội tụ  ⇒  aₙ → 0
|aₙ| ≤ bₙ, ∑bₙ hội tụ  ⇒  ∑aₙ hội tụ  (comparison)
limsup |aₙ|^(1/n) = L  ⇒  L<1 hội tụ, L>1 phân kỳ  (Cauchy)
lim |aₙ₊₁/aₙ| = L      ⇒  same  (D'Alembert)
n(|aₙ/aₙ₊₁|-1) → R    ⇒  R>1 hội tụ, R<1 phân kỳ  (Raabe)
∑aₙ alternating, aₙ↘0 ⇒ ∑aₙ hội tụ  (Leibniz)
```

### Chuỗi Hàm
```
|fₙ(x)| ≤ Mₙ, ∑Mₙ hội tụ  ⇒  ∑fₙ hội tụ đều  (Weierstrass M-test)
∑fₙ hội tụ đều, fₙ ∈ C  ⇒  ∑fₙ ∈ C
∑fₙ' hội tụ đều  ⇒  (∑fₙ)' = ∑fₙ'
∫∑fₙ = ∑∫fₙ  (uniform convergence)
```

### Chuỗi Lũy Thừa (Taylor)
```
R = 1/limsup |cₙ|^(1/n)  (Cauchy-Hadamard)
f(x) = ∑cₙ(x-x₀)ⁿ  ⇒  f⁽ᵏ⁾(x₀) = k! cₖ
∑cₙxⁿ · ∑dₙxⁿ = ∑(∑cₖdₙ₋ₖ)xⁿ  (Cauchy product)
d/dx ∑cₙxⁿ = ∑n cₙxⁿ⁻¹  (same R)
∫∑cₙxⁿ dx = C + ∑cₙxⁿ⁺¹/(n+1)  (same R)
```

### Maclaurin Căn Bản
```
eˣ        = ∑ xⁿ/n!
sin x     = ∑ (-1)ⁿ x²ⁿ⁺¹/(2n+1)!
cos x     = ∑ (-1)ⁿ x²ⁿ/(2n)!
ln(1+x)   = ∑ (-1)ⁿ⁻¹ xⁿ/n        (|x|<1)
1/(1-x)   = ∑ xⁿ                  (|x|<1)
(1+x)^α   = ∑ C(α,n) xⁿ           (|x|<1)
arctan x  = ∑ (-1)ⁿ x²ⁿ⁺¹/(2n+1)  (|x|≤1)
```

### Tính Đạo Hàm Cấp Cao Tại 0
```
f⁽ᵏ⁾(0) = k! · [xᵏ] f(x)  (coefficient of xᵏ in Maclaurin series)
Odd function  ⇒  even derivatives = 0 at 0
Even function ⇒  odd derivatives = 0 at 0
```

---

## 🔗 Cross-Links Vault

### Notes Cùng Chủ Đề
- [[bai giang ve ham so]] — Mean value theorems, Taylor, L'Hospital, integrals
- [[A collection of limits]] — 82 bài limit chi tiết
- [[giai tich 2006-2012]] — 35 bài Olympic Giải tích 2006-2012
- [[BDT tich phan 1]] / [[BDT tich phan 2]] — Bất đẳng thức tích phân
- [[Giai Tich Van Phu Quoc Tap 1]] — Chuỗi & dãy số (Chương 1, 5)
- [[Giai Tich Van Phu Quoc Tap 2]] — Chuỗi hàm, limit dưới dấu tích phân
- [[Tai Lieu Giai Tich]] — Chuỗi, giới hạn, liên tục, đạo hàm, tích phân

### Tags Tìm Kiếm
`#olp/analysis` `#olp/series` `#olp/power-series` `#olp/taylor-series` `#olp/convergence` `#olp/uniform-convergence` `#olp/high-order-derivatives` `#study/cheatsheet`

---

## 📝 Personal Study Notes

### Patterns to Recognize Instantly

| Pattern | Action |
|---------|--------|
| $f^{(k)}(0)$ asked | Find $[x^k]$ in Maclaurin series $\times k!$ |
| $\frac{\sin x}{x}$ or $\frac{\sin x^k}{x^m}$ | Only odd/even powers → many derivatives = 0 |
| $\ln(1+x^p)$ | Only powers multiple of $p$ |
| $\frac{1}{1+x^p}$ | Geometric series: $\sum (-1)^n x^{pn}$ |
| $\int_0^x \frac{\sin t}{t} dt$ | Term-by-term integration of $\sin t/t$ series |
| $\operatorname{arcsinh} x = \ln(x+\sqrt{1+x^2})$ | Series: $\sum \frac{(-1)^n (2n)!}{4^n(n!)^2(2n+1)} x^{2n+1}$ |

### Weak Spots to Drill
- [ ] **Cauchy product** of two power series — *convolution of coefficients*
- [ ] **Raabe test** when Cauchy/D'Alembert give $L=1$ — *limit $n(a_n/a_{n+1}-1)$*
- [ ] **Dirichlet/Abel test** for $\sum a_n b_n$ — *partial sums bounded + monotone*
- [ ] **Uniform convergence** distinction: pointwise vs uniform — *Weierstrass M-test is sufficient*
- [ ] **Term-by-term integration** of series — *valid if uniform convergence or monotone*
- [ ] **Derivative of series** — *need $\sum f_n'$ uniform convergent*

### Next Steps
1. **Làm lại 5 bài** tính đạo hàm cấp cao: B1-B7 trong file (30')
2. **Viết cheatsheet** 1 trang A4: Convergence tests + Uniform convergence theorems + Maclaurin basic series + High-order derivative technique
3. **So sánh với [[bai giang ve ham so]]** — Overlap về Taylor Peano/Lagrange, file này chuyên sâu series
4. **So sánh với [[Giai Tich Van Phu Quoc Tap 1]], [[Giai Tich Van Phu Quoc Tap 2]]** — Chương 5 và Câu 36, 37 liên quan series
5. **Tìm thêm bài OLP** tính $f^{(n)}(0)$ bằng chuỗi Taylor — pattern hay gặp

---

## 📂 File Structure
```
olympic notes/tong hop bai giang/
├── Ly Thuyet Chuoi.md               ← THIS FILE
├── Ly Thuyet Chuoi.pdf              ← Source
├── bai giang ve ham so.md           ← Analysis (MVT, Taylor, integrals)
├── A collection limits.md           ← 82 limit problems
├── giai tich 2006-2012.md           ← Olympic Analysis 2006-2012
├── BDT tich phan 1.md               ← Integral inequalities
├── BDT tich phan 2.md               ← More integral inequalities
├── Giai Tich Van Phu Quoc Tap 1.md  ← VPQ Tap 1
├── Giai Tich Van Phu Quoc Tap 2.md  ← VPQ Tap 2
└── Tai Lieu Giai Tich.md            ← General Analysis
```

---

*Created: 2026-11-20 | Source: Ly Thuyet Chuoi.pdf | Format: OLP study notes v1.0*