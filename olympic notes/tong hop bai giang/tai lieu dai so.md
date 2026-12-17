---
tags: [olp, linear-algebra, nilpotent, eigenvalues, eigenvectors, cayley-hamilton, matrix-powers, determinant, rank, olympiad]
source: "tai lieu dai so.pdf"
folder: "tong hop bai giang"
---

# Tài Liệu Đại Số - Ôn Tập Olympic Toán Sinh Viên

> **Nguồn**: `olympic notes/tong hop bai giang/tai lieu dai so.pdf`  
> **Chủ đề**: Ma trận lũy linh, giá trị riêng/vectơ riêng, Cayley-Hamilton, bài tập Olympic (SV toàn quốc, vòng trường)  
> **Độ khó**: Olympic Sinh viên / ĐHSP - Tập trung vào kỹ thuật cốt lõi, có lời giải chi tiết

---

## 📋 Tổng Quan

Tài liệu **3 phần chính** + **43 bài tập tổng hợp**:

| Phần | Chủ đề | Bài tập trọng tâm |
|------|--------|-------------------|
| **1** | **Ma trận lũy linh (Nilpotent)** | Định nghĩa, tính chất, E±A khả nghịch, A+B nilpotent, AB-E nilpotent |
| **2** | **Giá trị riêng & Vectơ riêng** | Định lý Cayley-Hamilton, ma trận đối xứng, đa thức ma trận f(A), bài OLP 2003, 2004 |
| **3** | **Bài tập tổng hợp 43 bài** | Lũy thừa, định thức, hạng, giá trị riêng, phương trình ma trận, ma trận đặc biệt |

---

## 🔑 Phần 1: Ma Trận Lũy Linh (Nilpotent) — Kỹ Thuật Cốt Lõi

### Định Nghĩa
$A$ vuông cấp $n$ gọi là **lũy linh** nếu $\exists q\in\mathbb{N}^*: A^q = 0$.
- **Cấp lũy linh**: $k$ nhỏ nhất sao cho $A^k=0$ ($A\ne0$).
- **Lũy linh đơn**: $A-E$ nilpotent.

### Tính Chất Bắt Buộc Nhớ
| Tính chất | Chứng minh nhanh |
|-----------|------------------|
| **1.** $A$ nilpotent $\Rightarrow \det A=0$ | $(\det A)^q = \det(A^q)=0$ |
| **2.** $A$ nilpotent $\Rightarrow E-A, E+A$ khả nghịch | $(E-A)^{-1}=E+A+\cdots+A^{q-1}$ |
| **3.** $A,B$ nilpotent, $AB=BA \Rightarrow A+B$ nilpotent | $(A+B)^{2p}=0$ (Newton, $p=\max(\deg A,\deg B)$) |
| **4.** $A,B$ lũy linh đơn, $AB=BA \Rightarrow AB$ lũy linh đơn | $(AB-E)=[(A-E)B+(B-E)]$, khai triển nhị thức |
| **5.** $A$ nilpotent $\Rightarrow$ mọi giá trị riêng $=0$ | $\lambda^q=0 \Rightarrow \lambda=0$ |
| **6.** $A$ lũy linh đơn $\Rightarrow$ mọi giá trị riêng $=1$ | $(\lambda-1)^q=0 \Rightarrow \lambda=1$ |

### Bài Tập Điển Hình (Olympic SV Toán Quốc Gia Lần XI)

**Bài 3**: $A,B$ nilpotent, $AB=BA \Rightarrow E\pm(A+B)$ khả nghịch.
- $(A+B)$ nilpotent $\Rightarrow E-(A+B)$ khả nghịch (tính chất 2).

**Bài 4**: $A^{2003}=0 \Rightarrow \operatorname{rank}A = \operatorname{rank}(A+A^2+\cdots+A^n), \forall n$.
- $\ker A = \ker(A+\cdots+A^n)$: nếu $Ax=0$ thì vế phải $=0$; ngược lại $Ax = -A^2(I+\cdots+A^{n-2})x$, nhân $A^{k-1}\to Ax=0$.

**Bài 5**: $AB=BA$, $(A-E)^p=(B-E)^q=0 \Rightarrow$ eigenvalues của $AB$ đều $=1$.
- $A,B$ lũy linh đơn, $AB$ lũy linh đơn (tính chất 4) $\Rightarrow$ eigenvalues $=1$.

**Bài 6**: $A^k=0 \Rightarrow AX=0$ và $(A+\cdots+A^n)X=0$ tương đương.
- Tương tự Bài 4.

**Bài 7**: $a$ eigenvector của $A$ với $\lambda \Rightarrow a$ eigenvector của $A^n$ với $\lambda^n$.
- $A^na = A^{n-1}(\lambda a) = \cdots = \lambda^n a$.

**Bài 8**: 
1. Chứng minh $A = \begin{pmatrix}-1&0&1\\-1&3&0\\0&1&2\end{pmatrix}$ nilpotent? **Check**: $A^3=0$?
2. $A = \begin{pmatrix}B & 0 \\ I & B\end{pmatrix}$ block $6\times6$, $B$ như trên, tính $A^{100}$.
- Block triangular: $A^{100} = \begin{pmatrix}B^{100} & 0 \\ 100B^{99} & B^{100}\end{pmatrix}$ (nếu $B^3=0$ thì $A^{100}=0$? Need to check).

---

## 🔑 Phần 2: Giá Trị Riêng & Vectơ Riêng

### Các Định Lý Cốt Lõi

**Định lý 1**: Eigenvalues không phụ thuộc basis. $B=S^{-1}AS \Rightarrow \det(B-\lambda I)=\det(A-\lambda I)$.
- **Hệ quả**: Đồng dạng $\Rightarrow$ cùng đa thức đặc trưng. **Ngược lại SAI** ($n\ge2$).

**Định lý 2**: $\chi_A(\lambda) = (-1)^n\lambda^n + a_{n-1}\lambda^{n-1} + \cdots + a_0$.
- $a_{n-1} = \operatorname{tr}A = \sum a_{ii}$
- $a_0 = \det A$

**Định lý 3 (Cayley-Hamilton)**: $\chi_A(A) = 0$.
- **Ứng dụng**: $f(A) = r(A)$ với $r$ dư chia $f$ cho $\chi_A$.

**Định lý 4**: $A$ đối xứng thực $\Rightarrow$ mọi eigenvalues thực.

### Bài Tập Điển Hình

**Bài 1**: $A = \begin{pmatrix}2&-1&1\\-1&2&1\\-1&1&2\end{pmatrix}$.
- $\chi_A(\lambda) = -\lambda(\lambda-3)$: eigenvalues $0, 3$.
- Eigenvectors: $\lambda=0: (a,a,a)$; $\lambda=3: (a,b,b), a^2+b^2\ne0$.

**Bài 2**: $A = \begin{pmatrix}0&1&0\\-4&4&0\\-2&1&2\end{pmatrix}$, $f(x) = -x^8+6x^7-12x^6+8x^5-x^4+6x^3-12x^2+10x+1$.
- $\chi_A = -\lambda^3+2\lambda^2-6\lambda+12+8$? Wait: $\det(A-\lambda I) = -\lambda(\lambda-4)(\lambda-2)+8$? Need to recalc.
- **Trick**: Chia $f(x)$ cho $\chi_A(x)$ lấy dư $r(x) = 2x+1 \Rightarrow f(A) = 2A+E$.

**Bài 3**: $A = \begin{pmatrix}a&-b&-c&-d\\b&a&-d&c\\c&d&a&-b\\d&-c&b&a\end{pmatrix}$ (quaternion-like).
- $AA^T = (a^2+b^2+c^2+d^2)E$.
- $\chi_A(\lambda) = ((a-\lambda)^2+b^2+c^2+d^2)^2$.

**Bài 4**: Hệ phương trình tham số $a,b,c,d$ luôn có nghiệm với $a\ne0$.
- Ma trận hệ số $A$ thỏa $AA^T = cE \Rightarrow \det A = c^2 \ne 0$.

**Bài 5**: $\lambda$ eigenvalue của $A \Rightarrow \lambda^n$ eigenvalue của $A^n$.
- $A^nv = \lambda^n v$.

---

## 🔑 Phần 3: 43 Bài Tập Tổng Hợp (Olympic Style)

### 3.1 Lũy Thừa Ma Trận

| Bài | Ma trận | Phương pháp | Kết quả |
|-----|---------|-------------|---------|
| **10** | $A = \begin{pmatrix}\cos^2 t-b\sin t & (b-a)\cos t\sin t\\ (b-a)\cos t\sin t & \sin^2 t+b\cos t\end{pmatrix}$ | Diagonalization / trig identity | $A^{2004}$ |
| **20** | $A = \begin{pmatrix}1&1&-1\\1&1&-1\\1&1&-1\end{pmatrix}$ | Rank 1: $A^2 = -A$? Check trace | $A^{100}$ |
| **21** | $A = \begin{pmatrix}1&1&-1&1\\1&-1&1&1\\1&1&1&-1\\-1&1&1&1\end{pmatrix}$ | Symmetric, find eigenvalues | $A^{100}$ |
| **28** | $A = \begin{pmatrix}a&0&0\\b&a&0\\0&b&a\end{pmatrix}$ | Jordan block / binomial | $A^n$ |
| **29** | $A = \begin{pmatrix}a&1&0\\0&a&1\\0&0&a\end{pmatrix}$ | $A = aI + N$, $N^3=0$ | $A^{100}$ |
| **30** | $A = \begin{pmatrix}a&0&0\\0&a&0\\b&a&0\end{pmatrix}$ | Block triangular | $A^n$ |
| **31** | $A = \begin{pmatrix}a&1&0\\0&a&1\\0&0&a\end{pmatrix}$ | Same as 29 | $A^{1000}$ |
| **37** | $10\times10$ cyclic shift: $a_{i,i+1}=1, a_{10,1}=1$ | Permutation matrix, $A^{10}=I$ | $A^{10}$ |
| **38** | $10\times10$ reverse cyclic: $a_{i,i-1}=1, a_{1,10}=1$ | $A^{10}=I$ | $A^{10}$ |

### 3.2 Định Thức & Hạng

| Bài | Đề bài | Trick |
|-----|--------|-------|
| **3** | $\begin{pmatrix}2&-2&1&4&3\\-1&1&a&-3&-2\\3&a&0&-1&1\\6&-1&4&4&5\end{pmatrix}$ rank nhỏ nhất | Tìm $a$ làm các $4\times4$ minors = 0 |
| **9** | Max $\det$ $3\times3$ với entries $\pm1$ | Hadamard bound: $\le 3\sqrt{3}\approx5.19$, max = 4 |
| **25** | $a,b,c$ roots of $x^3+px+q=0$, $\det\begin{pmatrix}a&b&c\\c&a&b\\b&c&a\end{pmatrix}$ | Circulant: $\prod f(\omega^k)$, $f(x)=a+bx+cx^2$ |
| **33** | Rank phụ thuộc $m$: $\begin{pmatrix}-1&1&1&1&1\\2&m-1&2&1&1\\1&1&-1&m&1\\2&3&-1&2&1\end{pmatrix}$ | Row reduce, find critical $m$ |
| **34** | $\det$ with $u,v$ roots of $x^2+p=0$ | Substitute $u+v=0, uv=p$ |

### 3.3 Giá Trị Riêng & Phương Trình Ma Trận

| Bài | Đề bài | Kỹ thuật |
|-----|--------|----------|
| **1** | Eigenvalues của $A^3$ cho $A$ có $\lambda_1,\dots,\lambda_n$ | $\lambda_i^3$ |
| **2** | $\exists A,B: AB-BA=E$? | **No**: $\operatorname{tr}(AB-BA)=0 \ne n$ |
| **5** | $AX+XB=C$, solve for $X$ | Vectorize: $(I\otimes A + B^T\otimes I)\operatorname{vec}X = \operatorname{vec}C$ |
| **11** | $\begin{pmatrix}a&-b&b\\b&a&-a\\a&b&1-b\end{pmatrix}X = \begin{pmatrix}1\\2\\1\end{pmatrix}$ | Determinant condition $a^2+b^2\ne0$ |
| **12** | Hệ 4 phương trình 4 ẩn tham số $l$ | Gaussian elimination |
| **13** | Diagonalize $A = \begin{pmatrix}3&0&2\\0&1&2\\2&2&2\end{pmatrix}$ | Find $V$: $V^{-1}AV = \operatorname{diag}$ |
| **14** | Solve $AX=B$ for $X$, find $l$ | Consistency: $\operatorname{rank}A = \operatorname{rank}(A\|B)$ |
| **16** | Real $A$ no real eigenvalues $\Rightarrow \det A > 0$ | Complex conjugate pairs $\Rightarrow \det = \prod\vert\lambda\vert^2 > 0$ |
| **18** | $A$ invertible, $x^TAAx=0 \Leftrightarrow x=0$ | $AA^T$ positive definite |
| **22** | Eigenvalues of $A^2$ = squares of eigenvalues of $A$ | $Av=\lambda v \Rightarrow A^2v=\lambda^2v$ |
| **23** | $\det A < 0 \Rightarrow A$ has real eigenvalue | Odd degree real polynomial has real root |
| **24** | $A^k=0 \Rightarrow (E+A)^n = ?$ | Binomial, terms $A^m=0$ for $m\ge k$ |
| **25** | $A^2=A \Rightarrow (E+A)^n = ?$ | $(E+A)^n = E + (2^n-1)A$ (idempotent) |
| **26** | Eigenvalues of $A^{-1}$ = $1/\lambda_i$ | $Av=\lambda v \Rightarrow A^{-1}v=\lambda^{-1}v$ |
| **27** | $a_k = \cos\frac{2k\pi}{n}+i\sin\frac{2k\pi}{n}$, $S = \sum a_k^m$ | Roots of unity sum |
| **32** | $A^4+E=0 \Rightarrow$ eigenvalues not real | $\lambda^4=-1$, no real roots |
| **35** | Diagonalize $\begin{pmatrix}2&2&1\\1&3&1\\1&2&2\end{pmatrix}$ | Find eigenvalues, eigenvectors |
| **36** | $\left(\frac{2}{2}-i\right)^{2000}$? | Complex number power |
| **39** | Find $3\times3$ $B$, all entries $\ne0$, $\det B=1998$ | Construct triangular or diagonal + adjust |
| **40** | Same with $\det=2000$ | Similar |
| **41** | $2\times2$ $B$, entries $\ne0$, eigenvalues $2,5$ | $\operatorname{tr}=7, \det=10$, e.g. $\begin{pmatrix}2&1\\3&5\end{pmatrix}$? |
| **42** | $2\times2$ $A$, entries $\ne0$, eigenvalues $-3,4$ | $\operatorname{tr}=1, \det=-12$ |
| **43** | Inverse of circulant $\begin{pmatrix}a&a&a&a&b\\a&a&a&b&a\\a&a&b&a&a\\a&b&a&a&a\\b&a&a&a&a\end{pmatrix}$ | Use eigenvalues $4a+b, a-b$ (multiplicity 4) |

---

## 📐 Cheatsheet Công Thức Nhanh

### Nilpotent Matrix
```
A^q = 0              →  det A = 0, all eigenvalues = 0
E ± A invertible     →  (E-A)⁻¹ = E + A + A² + ... + A^{q-1}
A,B nilpotent, AB=BA →  A+B nilpotent
A-E, B-E nilpotent   →  AB-E nilpotent (A,B commute)
```

### Eigenvalues & Eigenvectors
```
χ_A(λ) = det(A-λI) = (-1)ⁿλⁿ + tr(A)(-1)ⁿ⁻¹λⁿ⁻¹ + ... + det A
Cayley-Hamilton: χ_A(A) = 0
f(A) = r(A)   (r = remainder of f ÷ χ_A)
A symmetric real → λ_i ∈ ℝ
λ eigen of A    →  λⁿ eigen of Aⁿ
λ eigen of A    →  f(λ) eigen of f(A)
λ eigen of A    →  1/λ eigen of A⁻¹ (if invertible)
det A = ∏λ_i
tr A = ∑λ_i
```

### Rank & Determinant
```
rank(AB) ≤ min(rank A, rank B)
rank(A+B) ≤ rank A + rank B
Sylvester: rank A + rank B ≤ n + rank(AB)
Frobenius: rank(AB) + rank(BC) ≤ rank B + rank(ABC)
det(AB) = det A det B
det(A^T) = det A
```

### Special Matrix Forms
```
Circulant (a,b,c on diag): eigenvalues f(ωᵏ), f(x)=a+bx+cx²
Permutation matrix: A^k = I where k = order of permutation
Jordan block J_m(λ): (J_m(λ))ⁿ = Σ C(n,i) λ^{n-i} Nⁱ (N = shift matrix)
Rank-1: A = uvᵀ → A² = (vᵀu)A, eigenvalues: vᵀu, 0,...,0
```

---

## 🔗 Cross-Links Vault

### Notes Cùng Chủ Đề
- [[bai giang dai so - DHSP HCM]] — Đại số tuyến tính DHSP (9 bài giảng)
- [[bai giang dai so - KTQD]] — KTQD OLP 2011-2012
- [[bai giang ve ma tran]] — Ma trận Olympic (lũy thừa, hạng, định thức, gt riêng)
- [[BT khong gian vector]] — Không gian vector, Jordan, spectral (sâu hơn)
- [[luy thua ma tran]] — 7 phương pháp $A^n$ + 12 bài OLP
- [[Ung Dung Caley - Hamilton]] — Cayley-Hamilton chuyên sâu

### Tags Tìm Kiếm
`#olp/linear-algebra` `#olp/nilpotent` `#olp/eigenvalues` `#olp/cayley-hamilton` `#olp/matrix-powers` `#olp/determinant` `#olp/rank` `#study/cheatsheet`

---

## 📝 Personal Study Notes

### Patterns to Recognize Instantly

| Pattern | Action |
|---------|--------|
| $A^q=0$ (nilpotent) | $E\pm A$ invertible, $(E-A)^{-1}=\sum_{i=0}^{q-1}A^i$ |
| $AB=BA$ + nilpotent | $A+B$ nilpotent, use binomial $(A+B)^m$ |
| $A-E$ nilpotent | All eigenvalues $=1$ (unipotent) |
| Circulant matrix | Eigenvalues via DFT: $f(\omega^k)$ |
| $\det A < 0$, $A$ real | Must have real eigenvalue (odd degree poly) |
| $AB-BA=E$ | **Impossible** (trace contradiction) |
| $A^2=A$ (idempotent) | Eigenvalues $0,1$, $\operatorname{rank}A=\operatorname{tr}A$ |
| Permutation matrix $P$ | $P^k=I$ where $k$ = LCM of cycle lengths |

### Weak Spots to Drill
- [ ] **Bài 8.2**: Block matrix $A = \begin{pmatrix}B&0\\I&B\end{pmatrix}^{100}$ with $B$ nilpotent
- [ ] **Bài 37, 38**: Permutation matrix powers (cyclic shift vs reverse)
- [ ] **Bài 43**: Inverse of 5×5 circulant — use eigenvalue decomposition
- [ ] **Bài 24, 25**: $(E+A)^n$ for nilpotent vs idempotent $A$
- [ ] **Bài 33**: Rank depending on parameter $m$ — find critical values

### Next Steps
1. **Làm lại 10 bài** không nhìn lời giải: B3, B4, B5, B8, B20, B21, B28, B37, B41, B43 (1h)
2. **Viết cheatsheet** 1 trang A4: Nilpotent tricks + Eigenvalue properties + Circulant/Permutation matrices
3. **So sánh với [[BT khong gian vector]]** — File này tập trung bài tập, BT khong gian vector sâu theory hơn
4. **So sánh với [[luy thua ma tran]]** — 7 phương pháp $A^n$, file này là kho bài tập ứng dụng

---

## 📂 File Structure
```
olympic notes/tong hop bai giang/
├── tai lieu dai so.md              ← THIS FILE
├── tai lieu dai so.pdf             ← Source
├── bai giang ve ham so.md          ← Analysis
├── bai giang dai DHSP HCM.md       ← Linear Algebra DHSP
├── bai giang dai so KTQD.md        ← KTQD OLP 2011-2012
├── bai giang ve ma tran.md         ← Matrix Olympic
├── BT khong gian vector.md         ← Vector spaces, Jordan, spectral
├── luy thua tran.md                ← 7 methods Aⁿ
├── Ung Dung Caley - Hamilton.md    ← Cayley-Hamilton
└── rank cua tran.md                ← Matrix rank
```

---

*Created: 2026-11-20 | Source: tai lieu dai so.pdf | Format: OLP study notes v1.0*