---
tags: [olp, linear-algebra, matrices, determinants, rank, eigenvalues, polynomials, olympiad]
source: "BT tong hop ma tran.pdf"
folder: "tong hop bai giang"
---

# Bài Tập Tổng Hợp Ma Trận - Olympic Toán

> **Nguồn**: `olympic notes/tong hop bai giang/BT tong hop ma tran.pdf`  
> **Nội dung**: 270+ bài tập từ các kỳ thi Olympic Toán (1993-2011+) bao gồm: Ma trận, Định thức, Hạng, Giá trị riêng, Đa thức, Không gian vector  
> **Độ khó**: Olympic Sinh viên / Học sinh giỏi / ĐHSP - Rất đầy đủ, có hướng dẫn giải chi tiết

---

## 📋 Tổng Quan Cấu Trúc

| Phần | Chủ đề | Số bài (ước lượng) |
|------|--------|-------------------|
| **1** | **Ma trận & Phép toán** | 30 |
| **2** | **Định thức** | 80 |
| **3** | **Hạng của ma trận** | 40 |
| **4** | **Giá trị riêng & Vectơ riêng** | 30 |
| **5** | **Phương pháp nhân tường hóa** | 20 |
| **6** | **Đa thức & Ứng dụng** | 30 |
| **7** | **Bài tập tổng hợp nâng cao** | 40 |

---

## 🔑 Phần 1: Ma Trận & Phép Toán (Bài 1-30)

### Bài Điển Hình

**Bài 1 (OLP 1993 V1)**: 
- a) Tìm $X$: $X^2 = \begin{pmatrix}0&1\\0&0\end{pmatrix}$.
  - **Kết quả**: Vô nghiệm (nilpotent Jordan block size 2 không có căn bậc 2).
- b) $a_i b_i$ thỏa $\sum a_i b_i = 0$, $A_{ij} = a_i b_j + \delta_{ij}$. Tính $|\det A|$.
  - **Trick**: $A = I + AB^T$? No, $A = I + \text{diag}(a) B$? Wait: $A = I + u v^T$ with $u_i=a_i, v_j=b_j$. $\det(I+uv^T) = 1+v^T u = 1+\sum a_i b_i = 1$.

**Bài 2 (OLP 1993 V1)**: Tích phân $\int \frac{2\arctan x}{x^2+1}dx$, $\int_0^{\pi/2} \sqrt{1+\tan^2 x}dx$.

**Bài 3 (OLP 1993 V1)**: 
- a) $f\in C^2(\mathbb{R})$, đồ thị $y=f(x)$ cắt $ax+by+c=0$ tại 3 điểm phân biệt. CMR $\exists x_0: f''(x_0)=0$ và $f''$ đổi dấu qua $x_0$.
  - **Rolle 2 lần** trên $f(x) - (\text{line})$.
- b) $f: P_3 \to P_2$, $f(p) = p(x+a)-p(x+b)$. $f$ toàn ánh? $f^{-1}(0)$?
  - $f(p)=0 \iff p(x+a)=p(x+b) \iff p$ hằng số. $\ker f = \mathbb{R}$, $\dim=1$. $\dim P_3=4$, $\dim P_2=3$ ⇒ không toàn ánh.

**Bài 4 (OLP 1993 V2)**: Ma trận $A_{ij} = \begin{cases} a_i & i=j \\ 1 & i\ne j \end{cases}$. Tính $\det A$.
- **Trick**: Cộng cột $2..n$ vào cột 1 $\to$ cột 1 toàn $S = \sum a_i$. Rút gọn $\to$ tam giác.
- **Kết quả**: $(a_1+a_2+\cdots+a_n)(a_1-1)\cdots(a_n-1)$? Wait: $\prod(a_i-1) + \sum \prod_{j\ne i}(a_j-1)$? Cần tính lại.

**Bài 5**: $A$ vuông cấp $n$, $A^k=0$. CMR $I-A$ khả nghịch, $(I-A)^{-1}=I+A+\cdots+A^{k-1}$.

**Bài 6**: $A^2=I$. Tìm $A^{2011}$.
- $A^{2m}=I$, $A^{2m+1}=A$.

**Bài 7**: $A$ đối xứng thực. CMR $A$ chéo hóa được trực giao (Spectral theorem).

**Bài 8**: $A,B$ khả nghịch, $A+B$ khả nghịch. CMR $A^{-1}+B^{-1}$ khả nghịch.
- $(A^{-1}+B^{-1}) = A^{-1}(A+B)B^{-1}$.

**Bài 9**: $A$ nilpotent $\Rightarrow \operatorname{tr}(A^k)=0 \forall k$.

**Bài 10**: $A,B$ giao hoán, $A$ khả nghịch. CMR $A^{-1}B = BA^{-1}$.

---

## 🔑 Phần 2: Định Thức (Bài 11-90) — Các Dạng Quan Trọng

### 2.1 Định Thức Có Cấu Trúc Đặc Biệt

**Bài 11**: Vandermonde $\det\begin{pmatrix}1 & x_1 & \cdots & x_1^{n-1} \\ \vdots & \vdots & & \vdots \\ 1 & x_n & \cdots & x_n^{n-1}\end{pmatrix} = \prod_{i<j} (x_j-x_i)$.

**Bài 12**: Circulant $\det\begin{pmatrix}a_1 & a_2 & \cdots & a_n \\ a_n & a_1 & \cdots & a_{n-1} \\ \vdots & \vdots & & \vdots\end{pmatrix} = \prod_{k=0}^{n-1} f(\omega^k)$, $\omega=e^{2\pi i/n}$, $f(x)=\sum a_i x^{i-1}$.

**Bài 13**: $A_{ij} = x_i^{j-1}$ hoặc $a_i^{j-1}$ — Vandermonde.

**Bài 14**: $A = \begin{pmatrix}a & b & \cdots & b \\ b & a & \cdots & b \\ \vdots & \vdots & & \vdots\end{pmatrix}$ (đường chéo $a$, ngoài $b$).
- $\det = (a-b)^{n-1}(a+(n-1)b)$.

**Bài 15**: $A_{ij} = \frac{1}{x_i+y_j}$ (Cauchy matrix).
- $\det = \frac{\prod_{i<j}(x_i-x_j)(y_j-y_i)}{\prod_{i,j}(x_i+y_j)}$.

**Bài 16**: $A_{ij} = \binom{a_i}{j}$ hoặc $a_i^j$ — Column operations.

**Bài 17**: $A = \begin{pmatrix}1 & 1 & \cdots & 1 \\ a_1 & a_2 & \cdots & a_n \\ \vdots & \vdots & & \vdots \\ a_1^{n-1} & a_2^{n-1} & \cdots & a_n^{n-1}\end{pmatrix}$ — Transpose Vandermonde.

**Bài 18**: Block matrix $\det\begin{pmatrix}A & B \\ C & D\end{pmatrix} = \det(A)\det(D-CA^{-1}B)$ (Schur, $A$ khả nghịch).

**Bài 19**: $\det(A+B)$ không tách được nhưng $\det(A+uv^T) = \det A(1+v^TA^{-1}u)$ (Matrix determinant lemma).

### 2.2 Các Bài Olympic Điển Hình

**Bài 20 (OLP 2003)**: $A$ cấp 4 đối xứng, đường chéo $a$, $a_{12}=b$, $a_{23}=-1$, tìm điều kiện $a,b$ để eigenvalues > 0.

**Bài 21 (OLP 2004)**: $\det\begin{pmatrix}x & 1 & 0 & \cdots \\ 1 & x & 1 & \cdots \\ 0 & 1 & x & \cdots \\ \vdots & \vdots & \vdots & \ddots\end{pmatrix}$ — Tridiagonal determinant, recursion $D_n = x D_{n-1} - D_{n-2}$.

**Bài 22 (OLP 2005)**: $\det$ ma trận $a_{ij} = i+j-1$ (Hilbert-like). $\det = 0$ for $n\ge 3$? Rank $\le 2$.

**Bài 23 (OLP 2006)**: $\det$ ma trận với $a_{ii}=1$, $a_{ij}=x$ ($i<j$), $a_{ij}=y$ ($i>j$).
- Row ops: $R_i \leftarrow R_i - R_{i-1}$ $\to$ tam giác.

**Bài 24**: $\det\begin{pmatrix}1 & 1 & \cdots & 1 \\ C_n^1 & C_{n+1}^1 & \cdots \\ C_n^2 & C_{n+1}^2 & \cdots\end{pmatrix}$ — Binomial coefficient matrix.

**Bài 25**: $D = \begin{pmatrix}1 & 1 & \cdots & 1 \\ a_1 & a_2 & \cdots & a_n \\ \vdots & \vdots & & \vdots \\ a_1^n & a_2^n & \cdots & a_n^n\end{pmatrix}$ — $\det = \prod_{i<j}(a_j-a_i) \cdot \sum a_i$? No, extended Vandermonde.

---

## 🔑 Phần 3: Hạng Của Ma Trận (Bài 91-130)

### Các Bất Đẳng Thức Cốt Lõi (Must Memorize)
```
r(A+B) ≤ r(A) + r(B)
r(AB) ≤ min(r(A), r(B))
r(A) + r(B) ≤ n + r(AB)              (Sylvester, A,B vuông cấp n)
r(AB) + r(BC) ≤ r(B) + r(ABC)        (Frobenius)
r(P A Q) = r(A)                      (P,Q khả nghịch)
r(A) = n - dim ker A
```

### Bài Tập Quan Trọng

**Bài 91**: $A^2=I \Rightarrow r(I+A)+r(I-A)=n$.
- $(I+A)(I-A)=0 \Rightarrow \operatorname{Im}(I+A) \subset \ker(I-A) \Rightarrow r(I+A) \le n-r(I-A)$.
- $r(I+A)+r(I-A) \ge r(2I)=n$.

**Bài 92**: $P^2=P, Q^2=Q, I-P-Q$ khả nghịch $\Rightarrow r(P)=r(Q)$.
- $P(I-P-Q) = -PQ \Rightarrow r(P) = r(PQ) \le r(Q)$. Symmetry $\Rightarrow r(P)=r(Q)$.

**Bài 93**: $r(B)=1 \Rightarrow B = uv^T \Rightarrow B^2 = (v^Tu)B$.

**Bài 94**: $A^{2000}=0 \Rightarrow r(A) = r(A+A^2+\cdots+A^n)$.
- $\ker A = \ker(A+\cdots+A^n)$.

**Bài 95**: $A$ phản đối xứng ($A=-A^T$), $n$ lẻ $\Rightarrow r(A)$ chẵn (vì $\det A=0$).

**Bài 96**: $A^2=0$ cấp 3 $\Rightarrow r(A)\le 1$ và $\operatorname{tr}(A)=0$.

**Bài 97**: $A,B$ khả nghịch, $AB=BA, B\ne0 \Rightarrow r(AB) \le r(B)-1$.
- Giả sử $r(AB)=r(B) \Rightarrow \ker B \subset \ker AB = B^{-1}\ker A \Rightarrow \dots$ contradiction.

**Bài 98**: $AB=0 \Rightarrow r(A)+r(B)\le n \Rightarrow r(A)<\frac{n}{2}$ hoặc $r(B)<\frac{n}{2}$.
- $\Rightarrow A+A^T$ hoặc $B+B^T$ suy biến.

**Bài 99**: $\begin{pmatrix}A & 0 \\ 0 & B\end{pmatrix}$: $r = r(A)+r(B)$.

**Bài 100**: $\begin{pmatrix}A & B \\ 2A & -5B\end{pmatrix}$: $r = r(A)+r(B)$ (row ops).

---

## 🔑 Phần 4: Giá Trị Riêng & Vectơ Riêng (Bài 131-160)

**Bài 131**: $A$ thực đối xứng $\Rightarrow$ mọi eigenvalues thực, chéo hóa được trực giao.

**Bài 132**: $A$ khả nghịch $\Leftrightarrow 0$ không phải eigenvalue.

**Bài 133**: $AB$ và $BA$ cùng đa thức đặc trưng (cấp $n$).

**Bài 134**: $A$ nilpotent $\Leftrightarrow$ mọi $\lambda_i=0 \Leftrightarrow A^n=0$.

**Bài 135**: $r(A)=1 \Rightarrow A=uv^T$, eigenvalues: $v^Tu$ (đơn), $0$ (bội $n-1$).

**Bài 136**: Circulant: eigenvalues $f(\omega^k)$, $\omega=e^{2\pi i/n}$.

**Bài 137**: $A^2=A$ (idempotent) $\Rightarrow$ eigenvalues $0,1$, $r(A)=\operatorname{tr}A$.

**Bài 138**: $A^2=E$ $\Rightarrow$ eigenvalues $\pm 1$.

**Bài 139**: $A$ đối xứng dương $\Rightarrow$ $\lambda_i > 0$.

**Bài 140**: $A$ giao hoán với mọi ma trận $\Rightarrow A = \lambda I$.

---

## 🔑 Phần 5: Phương Pháp Nhân Tường Hóa (Bài 161-180)

### Kỹ Thuật Rút Gọn Định Thức

**Bài 161**: Rút gọn hàng/cột tạo nhiều 0, lấy nhân tử chung.

**Bài 162**: $D = \begin{pmatrix}1 & 1 & \cdots & 1 \\ x+a_1 & x+a_2 & \cdots \\ \vdots & \vdots & & \vdots\end{pmatrix}$.
- $C_i \leftarrow C_i - C_1$, rút $x$, trừ hàng.

**Bài 163**: $D = \begin{pmatrix}1+a_1b_1 & a_1b_2 & \cdots \\ a_2b_1 & 1+a_2b_2 & \cdots \\ \vdots & \vdots & & \vdots\end{pmatrix}$.
- $C_i \leftarrow C_i - b_i C_1$? Or use $\det(I+uv^T) = 1+v^Tu$.

**Bài 164**: $\det$ với $a_{ij} = x_i + y_j$.
- Row/col ops $\to$ rank $\le 2$, $\det=0$ for $n\ge 3$.

**Bài 165**: $\det$ ma trận cosin: $a_{ij} = \cos(\phi_i-\phi_j)$.
- $= \det(\cos\phi_i\cos\phi_j + \sin\phi_i\sin\phi_j) = \det(u u^T + v v^T)$ rank $\le 2$.

**Bài 166**: $\det$ với căn thức: $a_{ij} = \sqrt{a_i+b_j}$.
- Rationalize: multiply conjugate.

**Bài 167**: $\det$ Vandermonde mở rộng: $x_i^{j-1}$ và $x_i^n$.

**Bài 168**: $D = \begin{pmatrix}C_1^1 & C_2^1 & \cdots \\ C_2^2 & C_3^2 & \cdots\end{pmatrix}$ — Pascal matrix, $\det=1$.

---

## 🔑 Phần 6: Đa Thức & Ứng Dụng (Bài 181-210)

**Bài 181**: $P(x)$ bậc $n$, $P(k)=k$ cho $k=0..n$. Tìm $P(n+1)$.
- $Q(x) = P(x)-x$ có nghiệm $0,1,\dots,n \Rightarrow Q(x) = c x(x-1)\cdots(x-n)$.
- $P(x) = x + c x(x-1)\cdots(x-n)$. Degree $n \Rightarrow c=0 \Rightarrow P(x)=x \Rightarrow P(n+1)=n+1$.

**Bài 182**: $P(k) = \frac{1}{k+1}$ cho $k=0..n$. Tìm $P(n+1)$.
- $(x+1)P(x)-1$ có nghiệm $0..n \Rightarrow (x+1)P(x)-1 = c x(x-1)\cdots(x-n)$.
- $x=-1 \Rightarrow -1 = c(-1)(-2)\cdots(-n-1) = c(-1)^{n+1}(n+1)! \Rightarrow c = \frac{(-1)^n}{(n+1)!}$.
- $P(n+1) = \frac{1+ c(n+1)!}{n+2} = \frac{1+(-1)^n}{n+2}$.

**Bài 183**: $P(x)$ integer coefficients, $|P(x)|\le 1$ trên $[-1,1]$. CMR $|a| \le \text{something}$ (Chebyshev).

**Bài 184**: Tìm $P(x)$ bậc 3 thỏa $|P(x)|\le 1$ trên $[-1,1]$, max $|a|$.
- Chebyshev $T_3(x) = 4x^3-3x \Rightarrow a=4$.

**Bài 185**: $P(x)$ bậc $n$, $P(k) = \frac{1}{\binom{n+1}{k}}$. Tìm $P(n+1)$.
- $Q(x) = P(x)\binom{n+1}{x} - 1$? Use Lagrange interpolation.

---

## 🔑 Phần 7: Bài Tập Tổng Hợp Nâng Cao (Bài 211-270)

**Bài 211**: $f,g,h: E\to E$ tuyến tính. $\dim\operatorname{Im}(fgh) = \dim\operatorname{Im}(gh) - \dim[\operatorname{Im}(gh)\cap\ker f]$.

**Bài 212**: $r(AB)=r(BA)$ đúng hay sai?
- **Sai**: $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}, B=\begin{pmatrix}0&1\\0&0\end{pmatrix}$: $AB=\begin{pmatrix}0&1\\0&0\end{pmatrix}, BA=0$.

**Bài 213**: $A$ khả nghịch $\Rightarrow r(AB)=r(B)$.
- **Đúng**: $B \mapsto AB$ là isomorphism.

**Bài 214**: Ma trận $M$ $n$ hàng $n$ cột các phần tử $\pm 1$ thỏa điều kiện?
- Hadamard matrix: $M M^T = n I \Rightarrow |\det M| = n^{n/2}$.

**Bài 215**: $M$ cực giao (permutation matrix) các phần tử nguyên. Hàng $i$ có đúng 1 phần tử $\ne 0$.
- $\det M = \pm 1$ (sign of permutation).

**Bài 216**: $u_1,\dots,u_{2004} \in \mathbb{R}^n$, $\forall i,j \exists k: u_k = 3u_i-2u_j$. CMR all equal.
- **Trick**: $M = \max\|u_i\|$. If $M>m=\min\|u_i\|$, take $i,j$ with $\|u_i\|=M, \|u_j\|=m$. Then $u_k = 3u_i-2u_j \Rightarrow \|u_k\| \ge 3M-2m > M$ contradiction.

**Bài 217**: Euclidean space, any $n+1$ vectors $\Rightarrow \exists 2$ with angle $\le \frac{1}{3}$ sum of all 3? (Van der Waerden type).

**Bài 218**: $P$ polynomials degree $\le 3$, $|P(x)|\le 1$ on $[-1,1]$. Min $k$ such that $|a| \le k$ for all $P$.
- Chebyshev $T_3(x)=4x^3-3x \Rightarrow k=4$ (actually $54$ in problem 264? Need check).

**Bài 219**: $P(x)$ integer coeff, $|P(x)-p/q| \le 1/q^2$ on interval $I$.
- Diophantine approximation, Liouville/Roth.

**Bài 220**: $P,Q$ degree 3, values in $\{0,1\}$ at $x=1,2,3,4$ with logic conditions.
- Truth table, interpolation.

**Bài 221**: $P(x)$ degree $n$, $P(k)=k$ for $k=0..n$. $P(n+1)=n+1$.
- $P(x)-x$ has $n+1$ roots $\Rightarrow \equiv 0$.

**Bài 222**: $P(x)$ degree $n$, $P(k)=\frac{1}{k+1}$ for $k=0..n$. $P(n+1) = \frac{1+(-1)^n}{n+2}$.
- Lagrange or $Q(x)=(x+1)P(x)-1$.

**Bài 223**: $x_0<\cdots<x_n$ integers, $x^n+a_{n-1}x^{n-1}+\cdots+a_0$ at these points $\Rightarrow$ some value $\ge n!/2$ mod.
- Vandermonde determinant argument.

**Bài 224**: $P(x)$ degree $\le 2n$, $|P(k)|\le 1$ for $k\in[-n,n] \cap \mathbb{Z}$. CMR $|P(x)|\le 2^{2n}$ on $[-n,n]$.
- Markov/Chebyshev inequality for polynomials.

---

## 📐 Cheatsheet Công Thức Nhanh (1 Trang A4)

### Ma Trận & Định Thức
```
det(I + uvᵀ) = 1 + vᵀu
det(A B; C D) = det(A)det(D - CA⁻¹B)   (det A ≠ 0)
det(adj A) = (det A)ⁿ⁻¹
A nilpotent  →  all λ = 0  →  Aⁿ = 0
A idempotent  →  λ ∈ {0,1},  r(A) = tr A
A involutory (A²=I)  →  λ ∈ {1,-1}
Circulant A  →  λₖ = Σ aⱼ ω^{jk}, ω = e^{2πi/n}
```

### Hạng (Rank)
```
r(A+B) ≤ r(A)+r(B)
r(AB) ≤ min(r(A),r(B))
r(A)+r(B) ≤ n + r(AB)              (Sylvester)
r(AB)+r(BC) ≤ r(B)+r(ABC)          (Frobenius)
r(A) = n - dim ker A
A²=I  →  r(I+A)+r(I-A)=n
P²=P, Q²=Q, I-P-Q invertible  →  r(P)=r(Q)
```

### Giá Trị Riêng
```
tr A = Σ λᵢ
det A = Π λᵢ
AB, BA same eigenvalues
Real symmetric: λᵢ ∈ ℝ, orthogonal diagonalizable
Rank 1: A=uvᵀ → λ₁=vᵀu, λ₂..ₙ=0
```

### Đa Thức & Nội Suy
```
P(k)=yₖ, k=0..n  →  P(x) = Σ yₖ Lₖ(x)
Lₖ(x) = ∏_{j≠k} (x-j)/(k-j)

P(k)=k/(k+1)  →  P(x)=x/(x+1)  (degree n?)
P(k)=1/(k+1)  →  (x+1)P(x)-1 = c x(x-1)...(x-n)
```

### Chebyshev & Inequalities
> [!info] Đa thức Chebyshev & Bất đẳng thức Markov
> - $T_n(x) = \cos(n \arccos x)$, hệ thức truy hồi: $T_n(x) = 2x\,T_{n-1}(x) - T_{n-2}(x)$.
> - $|P(x)| \le 1$ trên $[-1, 1]$ với $\deg P = n \ge 1 \implies |\text{hệ số bậc cao nhất}| \le 2^{n-1}$.
> - **Bất đẳng thức Markov:** $|P(x)| \le 1$ trên $[-1, 1] \implies |P'(x)| \le n^2$ trên $[-1, 1]$. 

---

## 🔗 Cross-Links Vault

### Notes Cùng Chủ Đề
- [[bai giang dai so - DHSP HCM]] — Đại số tuyến tính DHSP (9 bài giảng)
- [[bai giang dai so - KTQD]] — KTQD OLP 2011-2012
- [[bai giang ve ma tran]] — Ma trận Olympic
- [[BT khong gian vector]] — Vector spaces, Jordan, spectral
- [[tai lieu dai so]] — Nilpotent, eigenvalues, bài tập Olympic SV
- [[luy thua ma tran]] — 7 phương pháp $A^n$ + 12 bài OLP
- [[rank cua ma tran]] — Hạng ma trận (file riêng)
- [[Ung Dung Caley - Hamilton]] — Cayley-Hamilton chuyên sâu

### Tags Tìm Kiếm
`#olp/linear-algebra` `#olp/matrices` `#olp/determinants` `#olp/rank` `#olp/eigenvalues` `#olp/polynomials` `#olp/chebyshev` `#olp/olympiad` `#study/cheatsheet`

---

## 📝 Personal Study Notes

### Patterns to Recognize Instantly (BT Tổng Hợp)

| Pattern | Action |
|---------|--------|
| $A = I + uv^T$ | $\det = 1 + v^Tu$, rank update |
| $a_{ij} = x_i + y_j$ or $x_i y_j$ | Rank $\le 2$, $\det=0$ for $n\ge 3$ |
| $A^2=I$ | $r(I+A)+r(I-A)=n$ |
| $P^2=P, Q^2=Q, I-P-Q$ invertible | $r(P)=r(Q)$ |
| $A^{k}=0$ | $I\pm A$ invertible, $(I-A)^{-1}=\sum A^i$ |
| $r(B)=1$ | $B=uv^T$, $B^2=(v^Tu)B$ |
| $\det$ tridiagonal | Recursion $D_n = a D_{n-1} + b D_{n-2}$ |
| $P(k)=y_k, k=0..n$ | Lagrange or finite differences |
| Chebyshev $T_n$ | Max leading coeff for $\vert P\vert\le 1$ on $[-1,1]$ |
| $u_k = 3u_i-2u_j$ | Max norm contradiction |

### Weak Spots to Drill
- [ ] **Bài 1a**: $X^2 = J_2(0)$ impossible — *nilpotent Jordan block square root*
- [ ] **Bài 4**: $\det(a_{ij}=a_i\delta_{ij}+(1-\delta_{ij}))$ — *row/col ops to triangular*
- [ ] **Bài 23**: $\det$ with upper $x$, lower $y$, diag 1 — *row ops $R_i \leftarrow R_i - R_{i-1}$*
- [ ] **Bài 94**: $A^{2000}=0 \Rightarrow r(A)=r(A+\cdots+A^n)$ — *kernel equality*
- [ ] **Bài 97**: $A,B$ invertible, $AB=BA, B\ne0 \Rightarrow r(AB)\le r(B)-1$ — *kernel chain*
- [ ] **Bài 181-182**: $P(k)=k/(k+1)$ interpolation — *Lagrange with factor $(x+1)$*
- [ ] **Bài 214**: Hadamard matrix $\det = n^{n/2}$ — *orthogonal rows*
- [ ] **Bài 218**: Chebyshev $T_3$, max $|a|=4$ (or 54?) — *check problem 264*
- [ ] **Bài 224**: $|P(k)|\le 1$ on integer points $\Rightarrow |P(x)|\le 2^{2n}$ — *Markov inequality*

### Next Steps
1. **Làm lại 15 bài** không nhìn lời giải: B1, B4, B20, B23, B91, B94, B97, B135, B161, B165, B181, B182, B214, B216, B224 (2h)
2. **Viết cheatsheet** 1 trang A4: Rank inequalities + Determinant special forms + Eigenvalue patterns + Polynomial interpolation + Chebyshev
3. **So sánh với [[bai giang ve ma tran]]** — Overlap lớn, file này là kho bài tập, file kia có lý thuyết
4. **So sánh với [[luy thua ma tran]]** — 7 phương pháp $A^n$, file này có bài tập lũy thừa trong phần 1
5. **Tìm thêm bài OLP** dùng Chebyshev/Markov inequalities — nâng cao nhưng powerful

---

## 📂 File Structure
- **`olympic notes/tong hop bai giang/`**
  - `BT tong hop ma tran.md` — *THIS FILE*
  - `BT tong hop ma tran.pdf` — *Source*
  - `bai giang ve ham so.md` — *Analysis*
  - `bai giang dai DHSP HCM.md` — *Linear Algebra DHSP*
  - `bai giang dai so KTQD.md` — *KTQD OLP 2011-2012*
  - `bai giang ve ma tran.md` — *Matrix Olympic*
  - `BT khong gian vector.md` — *Vector spaces, Jordan, spectral*
  - `tai lieu dai so.md` — *Nilpotent, eigenvalues*
  - `luy thua tran.md` — *7 methods Aⁿ*
  - `Ung Dung Caley - Hamilton.md` — *Cayley-Hamilton*
  - `rank cua tran.md` — *Matrix rank*
  - `dai 2006-2011.md` — *Algebra exams*

---

*Created: 2026-11-20 | Source: BT tong hop ma tran.pdf | Format: OLP study notes v1.0*
*Lưu ý: File 123KB, 270+ bài, OCR có lỗi một số công thức. Cần đối chiếu đề gốc khi ôn tập.*