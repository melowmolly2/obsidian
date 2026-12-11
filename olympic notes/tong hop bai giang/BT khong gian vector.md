---
tags: [olp, linear-algebra, vector-spaces, linear-maps, jordan-form, rank, determinant, eigenvalues, minimal-polynomial, spectral-theorem]
source: "BT khong gian vector.pdf"
folder: "tong hop bai giang"
---

# Bài Tập Không Gian Vector - Olympic Toán Đại Số

> **Nguồn**: `olympic notes/tong hop bai giang/BT khong gian vector.pdf`  
> **Chủ đề**: Không gian vector, ánh xạ tuyến tính, hạng/định thức, dạng chính tắc, giá trị riêng/vectơ riêng, Jordan form, phân tích spectral  
> **Độ khó**: OLP Quốc gia / ĐHSP / Đại số đại cương nâng cao - Rất đầy đủ, có lời giải chi tiết

---

## 📋 Tổng Quan

Tài liệu **7 phần** với **70+ bài tập** từ cơ bản đến nâng cao:

| Phần | Chủ đề | Số bài | Điểm nhấn |
|------|--------|--------|-----------|
| **1** | **Không gian vector** | 26 | C(A), conmutant, dim, basis, Grassmann, linear maps |
| **2** | **Hạng & Định thức** | 30 | Sylvester, Frobenius, Gram, Vandermonde, positive definite |
| **3** | **Dạng chính tắc (Jordan/Rational)** | 20 | Minimal polynomial, nilpotent, idempotent, commuting |
| **4** | **Vector riêng & Giá trị riêng** | 21 | Perron-Frobenius, simultaneous diagonalization, spectral |
| **5** | **Bài bổ sung OLP 2003** | 7 | Positive semidefinite, matrix equations |
| **6** | **Đại số đại cương** | 2 | Ring theory, group theory |
| **7** | **Kết quả nâng cao** | 1 | Spectral resolution theorem |

---

## 🔑 Phần 1: Không Gian Vector — 26 Bài Tập Cốt Lõi

### 1.1 Trung Tâm Hoán (Centralizer) $C(A) = \{B : AB=BA\}$

**Bài 1.1**: $C(A)$ là subspace của $M_{n\times n}$, $\dim C(A) \ge n$.
- **Trick**: $T(B)=AB-BA$, $\ker T = C(A)$. Giả sử $A$ dạng Jordan → mỗi block Jordan cấp $k$ cho $k$ tham số tự do → tổng $\ge n$.

**Bài 1.2**: $S = \operatorname{span}\{AB-BA\}$, $\dim S = n^2-1$.
- **Cơ sở**: $M_{ij}M_{jk}-M_{jk}M_{ij}$ ($i\ne j$, $n^2-n$ ma trận) + $M_{11}-M_{jj}$ ($j\ne 1$, $n-1$ ma trận)
- $\operatorname{tr}(AB-BA)=0 \Rightarrow S \subset \{M: \operatorname{tr} M=0\}$ codim 1 → bằng nhau.

### 1.2 Không Gian Con Bất Biến & Tự Đồng Cấu

**Bài 1.3**: $A+B=V$, $S = \{f \in \operatorname{End}(V): f(A)\subset A, f(B)\subset B\}$
- $\dim S = a^2 + b^2 + n^2 - (a+b)n$ với $a=\dim A, b=\dim B, n=\dim V$
- **Cách làm**: Chọn basis thích hợp cho $A\cap B$, $A_1$, $B_1$ → ma trận block upper triangular.

**Bài 1.4**: $T^m x = 0, T^{m-1}x \ne 0 \Rightarrow x, Tx, \dots, T^{m-1}x$ độc lập tuyến tính.
- **Chứng minh**: Nhân $T^{m-1}$ vào tổ hợp tuyến tính = 0 → $a_0=0$, quy nạp.

**Bài 1.5**: $(a_i), (b_i)$ orthonormal cùng hướng $\Rightarrow (a_i+2b_i)$ basis cùng hướng.
- **Trick**: Ma trận chuyển $I+2P$, $P$ trực giao → eigenvalues $3, -1$ → $\det>0$ & invertible.

**Bài 1.6**: $\exists$ basis của $V$ không chứa vector nào của $W$ ($m<n$).
- **Construction**: $\{v_1+u_1, \dots, v_m+u_1, u_1, \dots, u_{n-m}\}$ với $v_i$ basis $W$, $u_i$ basis phần bù.

### 1.3 Công Thức Hạng & Kernel Của Hợp

**Bài 1.7** (Quan trọng): $\phi: V\to W$, $L\subset V, Z\subset W$
- a) $\dim\phi(L) + \dim(\ker\phi \cap L) = \dim L$
- b) $\dim L - \dim\ker\phi \le \dim\phi(L) \le \dim L$
- c) $\dim Z \le \dim\phi^{-1}(Z) \le \dim Z + \dim\ker\phi$

**Bài 1.8**: $\phi: V\to W, \psi: W\to Z$
- a) $\dim\ker(\psi\phi) = \dim\ker\phi + \dim(\operatorname{Im}\phi \cap \ker\psi)$
- b) $\dim\ker(\psi\phi) \le \dim\ker\phi + \dim\ker\psi$
- c) $\operatorname{rank}(\psi\phi) = \operatorname{rank}\phi - \dim(\ker\psi \cap \operatorname{Im}\phi)$
- d) $\operatorname{rank}(\psi\phi) \ge \operatorname{rank}\phi + \operatorname{rank}\psi - \dim W$

**Bài 1.9** (Frobenius inequality): $\operatorname{rank}(PQ) + \operatorname{rank}(QR) \le \operatorname{rank}Q + \operatorname{rank}(PQR)$
- **Chứng minh**: Áp dụng 1.7c với $\phi=Q, \psi=P, L=\operatorname{Im}R$.

**Bài 1.10**: $\dim T^{-1}(X) \ge \dim V - \dim W + \dim X$, đẳng thức nếu $T$ toàn ánh.
- **Trick**: $F: V/T^{-1}X \to W/X$, $F(x)=T(x)$ đơn ánh.

**Bài 1.11**: $\dim\ker f^2 \le 2\dim\ker f$ (áp dụng 1.10 với $X=\ker f$).

### 1.4 Ma Trận & Hệ Phương Trình

**Bài 1.12**: $\ker AX = \ker BX \Leftrightarrow \exists C$ khả nghịch: $A=CB$.

**Bài 1.13**: $\operatorname{tr}(A^k)=0, k=1..n \Rightarrow A$ nilpotent.
- **Chứng minh**: Dạng Jordan, eigenvalues $\lambda_i$, hệ $\sum m_i \lambda_i^k = 0$ (Vandermonde) $\Rightarrow \lambda_i=0$.

**Bài 1.14**: $AB-BA=B$
- (1) $A^k B = B(A+kI)^k$
- (2) $\det B=0, \operatorname{tr}(B^k)=0$
- (3) $B$ nilpotent

**Bài 1.15**: $AB=BA=0, \operatorname{Im}A\cap\ker A=0, \operatorname{Im}B\cap\ker B=0 \Rightarrow \operatorname{rank}(A+B)=\operatorname{rank}A+\operatorname{rank}B$
- **Trick**: Basis của $\operatorname{Im}A$ và $\operatorname{Im}B$ độc lập tuyến tính.

**Bài 1.16**: $A_i$ đối xứng, $A_iA_j=0 (i\ne j) \Rightarrow \sum \operatorname{rank}A_i \le n$.

**Bài 1.17**: Mọi ma trận là tích của $\le n+1$ pseudoreflection ($\operatorname{rank}(A-I)=1$).

**Bài 1.18**: $\forall A$ phức, $\forall k\in\mathbb{N}, \exists X: X^k=A$.

**Bài 1.19**: $A^n\to B \Rightarrow B^2=B \Rightarrow B$ đồng dạng chéo với diagonal 0,1.

**Bài 1.20**: $U\cap V=0$, $u_i\in U, v_i\in V, k > \dim U+\dim V \Rightarrow \exists \lambda_i$ not all 0: $\sum\lambda_i u_i = \sum\lambda_i v_i = 0$.

**Bài 1.21**: $f$ degree $n$, $p_i$ degree $>0 \Rightarrow \exists a_i$ not all 0: $\sum a_i p_i(x)^i$ chia hết cho $f$.

**Bài 1.22**: $V = \bigcup_{i=1}^n V_i$ over infinite field $\Rightarrow \exists i: V=V_i$.

**Bài 1.23**: $V_0 \xrightarrow{f_1} V_1 \xrightarrow{f_2} \cdots \xrightarrow{f_m} V_m$
- $\sum \dim\ker f_i - \sum \dim(V_i/\operatorname{Im}f_i) = \dim V_0 - \dim V_m$

**Bài 1.24**: $fg=gf$, $g$ nilpotent, $\operatorname{rank}(fg)=\operatorname{rank}f \Rightarrow f=0$.
- a) $\operatorname{Im}f \cap \ker(gf)=0$
- b) $\operatorname{Im}f \cap \ker(g^2f)=0$
- c) $\Rightarrow f=0$

**Bài 1.25**: $f$ isomorphism, $V=L\oplus N, \dim N=m \Rightarrow \exists k\le n^{2m}: V = f^k(L) \oplus N$.

**Bài 1.26** (Primary Decomposition): Minimal polynomial $p(t)=h(t)g(t)$, $(h,g)=1 \Rightarrow V = \ker h(\phi) \oplus \ker g(\phi)$.
- **Chứng minh**: $1=hu+gv \Rightarrow x = h(\phi)u(\phi)x + g(\phi)v(\phi)x$.

---

## 🔑 Phần 2: Hạng & Định Thức — 30 Bài Tập

### 2.1 Tính $A^k$ & Định Thức Đặc Biệt

**Bài 2.1**: $A = (x-y)I + yB$, $B$ ma trận toàn 1 trừ đường chéo 0.
- $B^2 = (n-1)B$? Tính $A^k$ bằng nhị thức.

**Bài 2.2**: $f_i$ degree $\le n-2 \Rightarrow \det(f_i(a_j)) = 0$ (dim $R_{n-2}[x]=n-1 < n$).

**Bài 2.3** (Circulant determinant): $\det\begin{pmatrix}a_1&a_2&\cdots\\a_n&a_1&\cdots\\\vdots\end{pmatrix} = \prod_{k=1}^n f(\varepsilon_k)$, $\varepsilon_k^n=1$, $f(x)=\sum a_i x^{i-1}$.

**Bài 2.4**: $\operatorname{rank}(A^TA) = \operatorname{rank}A$ (real).
- $\ker A^TA = \ker A$ vì $\langle A^TAv,v\rangle = \|Av\|^2$.

**Bài 2.5**: $P^2=P, Q^2=Q, I-P-Q$ invertible $\Rightarrow \operatorname{rank}P=\operatorname{rank}Q$.
- $\operatorname{rank}P = \operatorname{rank}P(I-P-Q) = \operatorname{rank}(-PQ) = \operatorname{rank}PQ$.

**Bài 2.6**: $A^2=A, B^2=B \Rightarrow A\sim B \Leftrightarrow \operatorname{rank}A=\operatorname{rank}B$.

**Bài 2.7**: Tridiagonal symmetric $T$ with $b_i\ne0 \Rightarrow \operatorname{rank}T\ge n-1$, $n$ eigenvalues distinct.

**Bài 2.8**: Integer matrix $A$:
- a) Integer eigenvalue $k \Rightarrow k\mid\det A$
- b) Row sum $= m \Rightarrow m\mid\det A$ ($m$ eigenvalue with eigenvector $(1,\dots,1)$)

**Bài 2.9**: Vandermonde matrix invertible $\Leftrightarrow a_i$ distinct; interpolation polynomial unique.

**Bài 2.10**: Continuous $f:\mathbb{R}\to\mathbb{R}^3$ s.t. $f(v_1),f(v_2),f(v_3)$ basis → $f(t)=(1,t,t^2)$ (Vandermonde).

**Bài 2.11**: Gram determinant $\det\int f_if_j = 0 \Leftrightarrow \{f_i\}$ linearly dependent.

**Bài 2.12**: $L(X)=AXB$ on $M_2(\mathbb{R})$ → trace 24, det $2^6\cdot5^2$ (Kronecker product).

**Bài 2.13**: $L(X)=AX+XA$ on $M_3(\mathbb{R})$, $A=\operatorname{diag}(1,2,3)$ → eigenvalues $\frac{3}{2}(i+j)$, det $= \prod$.

**Bài 2.14**: $A\in M_3(\mathbb{R})$, $\det A=32$, min poly $(\lambda-4)(\lambda-2)$, $L_A(X)=AX$ → trace?

**Bài 2.15**: $A\in M_7(\mathbb{R})$ diagonal, 4 eigenvalues +1, 3 eigenvalues -1, $L_A(X)=AX-XA$ → rank?

**Bài 2.16**: $L(X)=AXB$ on $M_{m\times n}$, $m\ne n \Rightarrow L$ singular (dimension mismatch).

**Bài 2.17**: $n+1$ matrices $n\times n \Rightarrow \exists$ linear combination singular (first column vectors dependent).

**Bài 2.18**: $A^2=I \Rightarrow \operatorname{rank}(A-I)+\operatorname{rank}(A+I)=n$.
- $\mathbb{R}^n = \ker(A-I) \oplus \ker(A+I)$ via $x = \frac{x+Ax}{2} + \frac{x-Ax}{2}$.

**Bài 2.19**: $\det(A^2+I)\ge0$, equality iff $\pm i$ eigenvalues.
- $\det(A^2+I) = |\det(A+iI)|^2 \ge 0$.

**Bài 2.20**: $p(x)=x^2+ax+b\ge0 \Rightarrow \det p(A)\ge0$.
- $p(x)=(x-\lambda)(x-\bar\lambda) \Rightarrow p(A)=(A-\lambda I)(A-\bar\lambda I)^*$, det $\ge0$.

**Bài 2.21**: $f(x)\ge0$, leading coeff 1 $\Rightarrow \det f(A)\ge0$ (factor into quadratics).

**Bài 2.22**: $\det(AA^T+I) > 0$ (positive definite quadratic form).

**Bài 2.23**: $\det(AA^T+BB^T)\ge0$.

**Bài 2.24** (Gram inequality): $G(a_1..a_k,b_1..b_l) \ge G(a_1..a_k)G(b_1..b_l)$.
- Equality iff $\langle a_i,b_j\rangle=0$ or one set dependent.

**Bài 2.25**: $A$ symmetric, principal minors $\ge0$, $A_1$ top-left $k\times k$, $A_2$ bottom-right $(n-k)\times(n-k) \Rightarrow \det A \le \det A_1\det A_2$.

**Bài 2.26**: $A = [B | C]$ ($k$ first cols, $n-k$ last) $\Rightarrow \det A^2 \le \det(B^TB)\det(C^TC)$.

**Bài 2.27**: $\det(A+B), \det(A-B)\ne0 \Rightarrow M=\begin{pmatrix}A&B\\B&A\end{pmatrix}$ invertible.

**Bài 2.28**: $\exists k: V = \operatorname{Im}f^k \oplus \ker f^k$ (Fitting decomposition).

**Bài 2.29**: Solve $AX-XA=0$ for $2\times2$ $A$.

---

## 🔑 Phần 3: Dạng Chính Tắc — 20 Bài Tập

### 3.1 Minimal Polynomial & Inverse as Polynomial

**Bài 3.1**: $A=\begin{pmatrix}1&2\\1&-1\end{pmatrix}$, $A^2=3I \Rightarrow A^{-1}=\frac{1}{3}A$.

**Bài 3.2**: $A_x$ matrix with $x$ on diagonal, 1 elsewhere.
- a) $\det A_x = (x-1)^3(x+3)$
- b) $x\ne1,3 \Rightarrow A_x^{-1} = \frac{1}{(x-1)(x+3)}A_{-x-2}$ (min poly degree 2)

**Bài 3.3**: Compute $A^{10}$ for given $3\times3$ matrix.

**Bài 3.4**: NOT every $2\times2$ complex matrix has a square root.
- Counterexample: $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ (nilpotent Jordan block size 2).

**Bài 3.5**: $A$ nilpotent $4\times4$ with $A^2\ne0, A^3=0$? $X^n=A$ exists for which $n$?

**Bài 3.6**: Real $A$ with $A^2+2A+5I=0$ exists $\Leftrightarrow n$ even (min poly $t^2+2t+5$ irreducible).

**Bài 3.7**: Which matrix equations have real solutions?
- $X^3 = \text{given}$, $2X^5+X=\text{given}$, $X^6+2X^4+10X=\text{given}$, $X^4=\text{given}$.

**Bài 3.8**: $A=VBV^{-1}$ with complex $V \Rightarrow \exists$ real $U: A=UBU^{-1}$.
- **Trick**: $V=X+iY$, $AX=XB, AY=YB$, polynomial $\det(X+tY)$ has real root $t_0$.

**Bài 3.9**: $\exists$ real $2\times2$ $A$ with $A^{2004} = \begin{pmatrix}-x&0\\0&-1\end{pmatrix}$, $x>0$?

**Bài 3.10**: $A$ given, $AB=BA \Rightarrow B = aI+bA+cA^2$ (commutant of nonderogatory matrix).

**Bài 3.11**: $A$ $n$ distinct eigenvalues $\Rightarrow$ commutant = polynomials in $A$ degree $\le n-1$.
- Diagonalize: $B$ diagonal $\Leftrightarrow$ $B=f(A)$ via Vandermonde interpolation.

**Bài 3.12**: $B$ commutes with everything commuting with $A \Rightarrow B=f(A)$ (double centralizer theorem).

**Bài 3.13**: $A$ nilpotent $\Rightarrow X-AX-A=0 \Rightarrow X=(I-A)^{-1}A = A+A^2+\cdots$.

**Bài 3.14**: $A^2=A \Rightarrow AX-XA=0 \Leftrightarrow \exists X_0: X=AX_0+X_0A-X_0$.

**Bài 3.15**: $A^2=A \Rightarrow \chi_A(\lambda) = (1-\lambda)^r(-\lambda)^{n-r}$, $r=\operatorname{rank}A$.

**Bài 3.16**: $A,B$ nilpotent, $AB=BA$:
- a) $A+B$ nilpotent
- b) $I-A$ invertible
- c) $\det(I+A)=1$
- d) $I+A+B$ invertible

**Bài 3.17**: $A$ nilpotent, $f(0)\ne0 \Rightarrow f(A)$ invertible.

**Bài 3.18** (Rank inequality for nilpotent):
- (1) $AB=BA, B\ne0, A$ nilpotent $\Rightarrow \operatorname{rank}(AB) \le \operatorname{rank}B-1$.
- (2) $A_i$ nilpotent commuting pairwise $\Rightarrow \prod A_i = 0$.

**Bài 3.19**: $N$ nilpotent $\Rightarrow \exists A: A^r = I+N$ (binomial series for $(I+N)^{1/r}$).

---

## 🔑 Phần 4: Vector Riêng & Giá Trị Riêng — 21 Bài Tập

### 4.1 Basic Properties

**Bài 4.1**: $M^3=I, M\ne I$ (3×3 real) → eigenvalues: one 1, two complex $\omega,\omega^2$.

**Bài 4.2**: $A^m=0 \Rightarrow A^n=0$ (min poly $x^k, k\le n$).

**Bài 4.3**: $M^p=I, M(x)\ne x \forall x\ne0$ over $\mathbb{Q}$, $p$ prime $\Rightarrow \dim V$ divisible by $p-1$.
- Min poly divides $x^p-1=(x-1)(x^{p-1}+\cdots+1)$, $x^{p-1}+\cdots+1$ irreducible over $\mathbb{Q}$.

**Bài 4.4**: Matrix $\begin{pmatrix}1+m&1&1\\1&1+m&1\\1&1&1+m\end{pmatrix}$, $m>0$ → one positive, one negative eigenvalue.

**Bài 4.5**: Companion matrix $\begin{pmatrix}0&0&a\\1&0&b\\0&1&c\end{pmatrix}$ → min poly = char poly $t^3-ct^2-bt-a$.
- Generalization: companion matrix always nonderogatory.

**Bài 4.6**: 
- (1) Eigenvector of $AB$ = eigenvector of $BA$? **False** ($A=\begin{pmatrix}1&1\\1&1\end{pmatrix}, B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$)
- (2) Eigenvalue of $AB$ = eigenvalue of $BA$? **True** (even 0, since $AB$ singular $\Leftrightarrow$ $BA$ singular).

**Bài 4.7**: $A^2=B^2=I \Rightarrow \exists$ 1 or 2-dim subspace invariant under both.

**Bài 4.8** (Perron-Frobenius for 2×2 positive): $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}, a,b,c,d>0 \Rightarrow \exists$ eigenvector $(x,y)$ with $x,y>0$.

**Bài 4.9**: $\det P(A) = \prod P(\lambda_i)$, eigenvalues of $P(A)$ are $P(\lambda_i)$.

**Bài 4.10**: Real symmetric $A,B$, $AB=BA \Rightarrow$ common eigenvector in $\mathbb{R}^n$.

**Bài 4.11**: Commuting family $S \subset M_n(\mathbb{C}) \Rightarrow$ common eigenvector.

**Bài 4.12**: $AB=BA^2$, $A$ no eigenvalues on unit circle $\Rightarrow$ common eigenvector.

**Bài 4.13**: Diagonalizable $\phi$: $W$ invariant $\Leftrightarrow$ basis of eigenvectors in $W$.

**Bài 4.14**: $A,B$ diagonalizable, $AB=BA \Rightarrow$ simultaneous diagonalization basis.

**Bài 4.15**: $A$ complex, min poly degree $k$:
- (1) $\lambda$ not eigenvalue $\Rightarrow (A-\lambda I)^{-1} = p_\lambda(A)$, $\deg p_\lambda = k-1$.
- (2) $\lambda_i$ distinct, not eigenvalues $\Rightarrow \sum c_i(A-\lambda_i I)^{-1} = I$ solvable.

**Bài 4.16** (Sylvester equation): $A,B$ no common eigenvalues:
- (1) $AX-XB=0 \Rightarrow X=0$
- (2) $AX-XB=C$ has at most one solution.

**Bài 4.17**: $\operatorname{rank}(AB-BA)\le1 \Rightarrow$ common eigenvector.

**Bài 4.18**: $\operatorname{rank}(f+g)=\operatorname{rank}f+\operatorname{rank}g \Leftrightarrow \operatorname{Im}f\cap\operatorname{Im}g=0$ and $\ker f+\ker g=E$.

**Bài 4.19**: $S=\{X: AX=0\}$, $\dim S = ?$ ($A$ $n\times n$, rank $r$).

**Bài 4.20**: Solutions to $AX=0$, $X$ $n\times n$, $\operatorname{rank}A=r \Rightarrow n(n-r)$ independent solutions.

**Bài 4.21**: $AX=B$ solvable $\Leftrightarrow \operatorname{rank}A = \operatorname{rank}(A|B)$.

**Bài 4.22**: $M=\begin{pmatrix}A&B\\C&D\end{pmatrix}$, $AC=CA \Rightarrow \det M = \det(AD-BC)$ (Schur complement).

---

## 🔑 Phần 5: Bài Bổ Sung OLP 2003

**A1**: $4\times4$ symmetric, $a_{ii}=a$, $a_{12}=a_{21}=a_{34}=a_{43}=b$, $a_{23}=a_{32}=-1$, else 0, $a>|b|$ → all eigenvalues positive.

**A2**: $3\times3$ matrix with $b_{ij}=b_{ji}^\text{power}$ → real eigenvalues (symmetric after scaling?).

**A3**: $D_k$ $k\times k$: 0 diag, 1 first row/col, $x$ elsewhere → $\sum_{k=2}^n \det D_k$.

**A4**: $PQ=QP, P^r=Q^s=0 \Rightarrow (I+P+Q)(I-P-Q)=I$.

**A5**: $A^{2003}=0 \Rightarrow \operatorname{rank}A = \operatorname{rank}(A+A^2+\cdots+A^n)$ (same kernel).

**A6**: $A_{ii}=1+x_i$, off-diag 1, $x_i$ roots of $x^4-x+1=0 \Rightarrow \det A = ?$

**A7**: $p(x)$ degree $n$, $m$ real roots $\Rightarrow (x^2+1)p(x)+p'(x)$ has $\ge m$ real roots.

---

## 🔑 Phần 6: Đại Số Đại Cương

**Bài 6.1**: Ring $R= \bigoplus A_i$ (left ideals) $\Rightarrow \exists u_i\in A_i$: $a_i u_i\in A_i, a_i u_j=0 (i\ne j)$.

**Bài 6.2**: $G \cong$ subgroup of $(\mathbb{Q},+) \Leftrightarrow$ countable & every finite subset in infinite cyclic subgroup.

---

## 🔑 Phần 7: Kết Quả Nâng Cao

**Bài 7.1** (Spectral Resolution): $A = \sum_{i=1}^k (\lambda_i P_i + N_i)$
- $\lambda_i$ distinct eigenvalues
- $P_i$ projections ($P_i^2=P_i$)
- $N_i$ nilpotent, $N_i P_i = N_i$, $P_i P_j = N_i P_j = 0 (i\ne j)$
- $\sum P_i = I$

**Construction**: $p(x)$ min poly $=\prod(x-\lambda_i)^{\mu_i}$, $q_i(x) = p(x)/(x-\lambda_i)^{\mu_i}$, $r_i(x)=\prod_{j\ne i}(x-\lambda_j)^{\mu_j}$.
$1 = \sum r_i q_i$, $P_i = r_i(A)q_i(A)$, $N_i = P_i(A-\lambda_i I)$.

---

## 📐 Cheatsheet Công Thức (Vector Spaces & Linear Maps)

### Dimension Formulas
```
dim(U+V) = dim U + dim V - dim(U∩V)
dim ker f + dim Im f = dim V
dim ker(ψφ) = dim ker φ + dim(Im φ ∩ ker ψ)
rank(ψφ) = rank φ - dim(ker ψ ∩ Im φ)
rank(ψφ) ≥ rank φ + rank ψ - dim W
```

### Commutant & Centralizer
```
C(A) = {B: AB=BA}          dim C(A) ≥ n (equality iff nonderogatory)
[AB-BA] span = {M: tr M=0}  dim = n²-1
```

### Nilpotent & Idempotent
```
A nilpotent ⇔ all eigenvalues 0 ⇔ Aⁿ=0
A²=A (idempotent) ⇒ rank A = tr A, eigenvalues 0,1
A nilpotent ⇒ I-A invertible, (I-A)⁻¹ = I+A+...+Aⁿ⁻¹
f(A) invertible if f(0)≠0 and A nilpotent
```

### Jordan / Minimal Polynomial
```
A diagonalizable ⇔ min poly has distinct roots
A nonderogatory ⇔ min poly = char poly ⇔ dim C(A) = n
Commuting diagonalizable ⇒ simultaneously diagonalizable
```

### Rank Inequalities (Must Memorize)
```
r(A+B) ≤ r(A)+r(B)
r(AB) ≤ min(r(A),r(B))
r(A)+r(B) ≤ n + r(AB)              (Sylvester)
r(AB)+r(BC) ≤ r(B)+r(ABC)          (Frobenius)
r(PQ)+r(QR) ≤ r(Q)+r(PQR)          (Frobenius variant)
```

### Determinant Special Forms
```
Vandermonde: ∏_{i<j} (x_j - x_i)
Circulant:   ∏_{k=0}^{n-1} f(ωᵏ)
Gram:        det⟨f_i,f_j⟩ = 0 ⇔ {f_i} dependent
det(A²+I) = |det(A+iI)|² ≥ 0
```

### Eigenvalue Properties
```
tr A = Σλᵢ
det A = Πλᵢ
AB, BA same eigenvalues (including 0)
Real symmetric: all λ ∈ ℝ
Positive matrix (Perron-Frobenius): positive eigenvector
```

---

## 🔗 Cross-Links Vault

### Notes Cùng Chủ Đề
- [[bai giang dai so - DHSP HCM]] — Đại số tuyến tính DHSP (9 bài giảng)
- [[bai giang dai so - KTQD]] — KTQD OLP 2011-2012
- [[bai giang ve ma tran]] — Ma trận Olympic (lũy thừa, hạng, định thức, gt riêng)
- [[luy thua ma tran]] — 7 phương pháp $A^n$ + 12 bài OLP
- [[Ung Dung Caley - Hamilton]] — Cayley-Hamilton chuyên sâu
- [[rank cua ma tran]] — Hạng ma trận (file riêng)

### Tags Tìm Kiếm
`#olp/linear-algebra` `#olp/vector-spaces` `#olp/jordan-form` `#olp/minimal-polynomial` `#olp/spectral-theorem` `#olp/rank-inequalities` `#olp/commutant` `#study/cheatsheet`

---

## 📝 Personal Study Notes

### Patterns to Recognize Instantly

| Pattern | Action |
|---------|--------|
| $AB=BA$ + nilpotent | $\operatorname{rank}(AB) \le \operatorname{rank}B-1$ (B3.18) |
| $A^2=A$ (idempotent) | $\chi_A = (1-\lambda)^r(-\lambda)^{n-r}$, $r=\operatorname{rank}A$ |
| $\operatorname{tr}(A^k)=0, k=1..n$ | $A$ nilpotent (Vandermonde system) |
| $AB-BA=B$ | $B$ nilpotent, $\det B=0$, $A^k B = B(A+kI)^k$ |
| Min poly factors coprime | Primary decomposition $V = \oplus\ker p_i(\phi)$ |
| $AX-XB=C$ (Sylvester) | Unique sol iff $A,B$ no common eigenvalues |
| $\operatorname{rank}(AB-BA)\le1$ | Common eigenvector exists |
| Commuting symmetric | Simultaneously diagonalizable (orthogonal basis) |

### Weak Spots to Drill
- [ ] **B1.3**: $\dim S = a^2+b^2+n^2-(a+b)n$ for endomorphisms preserving two subspaces
- [ ] **B1.8**: Full kernel/rank formulas for composition $\psi\phi$
- [ ] **B1.23**: $\sum\dim\ker f_i - \sum\dim(V_i/\operatorname{Im}f_i) = \dim V_0 - \dim V_m$
- [ ] **B2.24**: Gram inequality proof via orthogonalization
- [ ] **B3.4**: Why $J_2(0)$ has no square root? (If $B^2=J_2(0)$, $B^4=0$ but $B^2\ne0$ → Jordan block size 3 contradiction)
- [ ] **B3.8**: Real similarity from complex similarity via polynomial $\det(X+tY)$
- [ ] **B4.15**: $(A-\lambda I)^{-1}$ as polynomial in $A$ (degree < min poly)
- [ ] **B7.1**: Spectral resolution construction via $P_i = r_i(A)q_i(A)$

### Next Steps
1. **Làm lại 10 bài** không nhìn lời giải: B1.1, B1.2, B1.8, B1.13, B1.14, B2.3, B2.18, B3.11, B4.9, B4.16 (1.5h)
2. **Viết cheatsheet** 1 trang A4: Dimension formulas + Rank inequalities + Minimal polynomial tricks
3. **So sánh với [[bai giang dai so - KTQD]]** — KTQD có phần Ma trận khối & Đa thức đối xứng bổ sung
4. **So sánh với [[bai giang ve ma tran]]** — Overlap lớn, file này sâu hơn về theory (Jordan, spectral)
5. **Tìm thêm bài OLP** dùng Spectral Resolution (B7.1) — rất hiếm nhưng powerful

---

## 📂 File Structure
```
olympic notes/tong hop bai giang/
├── BT khong gian vector.md           ← THIS FILE
├── BT khong gian vector.pdf          ← Source
├── bai giang ve ham so.md            ← Analysis
├── bai giang dai DHSP HCM.md         ← Linear Algebra DHSP
├── bai giang dai so KTQD.md          ← KTQD OLP 2011-2012
├── bai giang ve ma tran.md           ← Matrix Olympic
├── luy thua tran.md                  ← 7 methods Aⁿ
├── Ung Dung Caley - Hamilton.md      ← Cayley-Hamilton
├── rank cua tran.md                  ← Matrix rank
└── dai 2006-2011.md                  ← Algebra exams
```

---

*Created: 2026-11-20 | Source: BT khong gian vector.pdf | Format: OLP study notes v1.0*