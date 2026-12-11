---
tags: [olp, linear-algebra, matrix-powers, rank, determinant, eigenvalues, inverse, olympiad]
source: "bai giang ve ma tran.pdf"
folder: "tong hop bai giang"
---

# Bài Giảng Về Ma Trận - Olympic Toán ĐSTT

> **Nguồn**: `olympic notes/tong hop bai giang/bai giang ve ma tran.pdf`  
> **Tác giả**: Th.S. Trần Thị Thúy - ĐH XSTK  
> **Chương trình**: Olympic Toán ĐSTT (Ma trận + Định thức + Hệ phương trình + Giá trị riêng + Đa thức)  
> **Độ khó**: OLP Quốc gia / ĐHSP - Rất đầy đủ, có lời giải chi tiết

---

## 📋 Tổng Quan

Tài liệu **4 phần chính** + bài tập đa dạng:

| Phần | Chủ đề | Bài tập chính |
|------|--------|---------------|
| **I** | **Lũy thừa ma trận** | 11 ví dụ + 5 bài tập OLP (1996, 1999, 2002, 2003, 2006) |
| **II** | **Ma trận nghịch đảo** | 7 bài tập cơ bản + ứng dụng nilpotent |
| **III** | **Hạng của ma trận** | 30+ bài tập (bất đẳng thức Sylvester, Frobenius, ma trận idempotent/nilpotent) |
| **IV** | **Định thức** | 5 phương pháp + 6 bài tập (Vandermonde, Laplace, hồi quy) |
| **V** | **Vectơ riêng - Giá trị riêng** | 27 bài tập (tính chất, ma trận đối xứng, circulant, nilpotent) |

---

## 🔑 Phần I: Lũy Thừa Ma Trận $A^n$ — 2 Phương Pháp Cốt Lõi

### Phương Pháp 1: Định Lý Cayley-Hamilton (Cấp 2 & 3)
**Quy trình**:
1. Tìm đa thức đặc trưng $P_A(x) = \det(xE - A)$
2. Chia đa thức $x^n$ cho $P_A(x)$: $x^n = P_A(x)q(x) + ax + b$ (cấp 2) hoặc $ax^2+bx+c$ (cấp 3)
3. Thay $x \to A$: $A^n = aA + bE$ (vì $P_A(A)=0$)
4. Tìm $a,b$ bằng cách thay $x = \lambda_i$ (giá trị riêng)

**Ví dụ OLP điển hình**:
- **VD2**: $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$, $A^2-4A+3E=0$, $x^n = (x^2-4x+3)q(x) + ax+b$
  - $\lambda=1,3 \Rightarrow a = \frac{3^n-1}{2}, b = \frac{3-3^n}{2}$
  - $A^n = \frac{1}{2}\begin{pmatrix}3^n+1 & 3^n-1 \\ 3^n-1 & 3^n+1\end{pmatrix}$

- **VD3 (OLP 2002)**: $A = \begin{pmatrix}3&5&3\\-3&1&3\\-2&2&2\end{pmatrix}$, $P_A(x) = x^2-3x+1$? No, check: $A^{2002} = -3A+2E$

### Phương Pháp 2: Phân Tích $A = \lambda E + N$ (Nilpotent) + Nhị Thức Newton
**Khi dùng**: Ma trận tam giác, đường chéo bằng nhau, $N^k=0$

**Công thức**: $(E+N)^n = \sum_{k=0}^{m-1} \binom{n}{k} N^k$ (với $N^m=0$)

**Ví dụ OLP**:
- **VD4 (OLP 96)**: $A = \begin{pmatrix}x&1999\\0&x\end{pmatrix}$, $A^n = \begin{pmatrix}x^n & 1999 nx^{n-1}\\0 & x^n\end{pmatrix}$
- **VD8 (OLP 99)**: $A = \begin{pmatrix}1998 & 1999 & x\\0 & x & 1999\\0 & 0 & 2000\end{pmatrix}$ — ma trận tam giác trên
- **VD10**: $A = \begin{pmatrix}1 & x/n\\-x/n & 1\end{pmatrix} = E + \frac{x}{n}\begin{pmatrix}0&1\\-1&0\end{pmatrix} \approx \text{rotation matrix}$
- **VD11**: $A_j = \text{rotation } \frac{2\pi j}{n}$, $S = \sum A_j^p$ — dùng tổng hình học ma trận

### Bảng Tóm Tắt Các Bài OLP Lũy Thừa

| Năm | Ma trận | Phương pháp | Kết quả quan trọng |
|-----|---------|-------------|---------------------|
| 1995 | $\begin{pmatrix}2&1\\1&2\end{pmatrix}^n$ | Cayley-Hamilton | $\frac{1}{2}\begin{pmatrix}3^n+1 & 3^n-1 \\ 3^n-1 & 3^n+1\end{pmatrix}$ |
| 1996 | $\text{diag}(2,3,2)$ + subdiagonal | Block diagonal | Tách block $2\times2$ và $1\times1$ |
| 1998 | $\begin{pmatrix}1&2&1\\0&1&3\\0&0&1\end{pmatrix}^n$ | $E+N$, $N^3=0$ | $E + nN + \frac{n(n-1)}{2}N^2$ |
| 1999 | $\begin{pmatrix}1998&1999&x\\0&x&1999\\0&0&2000\end{pmatrix}^n$ | Tam giác | Limit $n\to\infty, x\to1$ |
| 2002 | $3\times3$ matrix | Cayley-Hamilton bậc 2? | $A^{2002} = -3A+2E$ |
| 2003 | $\begin{pmatrix}-1&-2&1\\-1&1&0\\-2&0&1\end{pmatrix}^{100}$ | $E+N$, $N^3=0$ | $E + 100N + 4950N^2$ |
| 2006 | $A = E+B, B^2=0$ | $A^k = E+kB$ | Tổng $S = 2007E + 1003\cdot2007 B$ |

---

## 🔑 Phần II: Ma Trận Nghịch Đảo — Kỹ Thuật Nilpotent & Polynomial

### Bài Toán Căn Bản: $A^k=0 \Rightarrow E\pm A$ khả nghịch
$$
(E-A)^{-1} = E + A + A^2 + \cdots + A^{k-1}
$$
$$
(E+A)^{-1} = E - A + A^2 - \cdots + (-1)^{k-1}A^{k-1}
$$

### Các Bài Tập Ứng Dụng

| Bài | Điều kiện | Trick | Kết luận |
|-----|-----------|-------|----------|
| **B1** | $AB=BA, A^{1999}=B^{2000}=0$ | $(A+B)^{3999}=0$ (nhị thức) | $E+A+B$ khả nghịch |
| **B2** | $AB=aA+bB, A^{1999}=B^{2000}=0$ | $(A-bE)(A-aE)=abE \Rightarrow AB=BA$ | Quay về B1 |
| **B3** | $\sum a_i b_i = 0$, $A_{ij}=a_i b_j + \delta_{ij}$ | $(A-E)^2=0$ | $A^{-1} = 2E - A$ |
| **B4** | $B$ nilpotent | $A^{-1}BA$ nilpotent | $E + A^{-1}BA$ khả nghịch |
| **B5** | $A$ nilpotent, $f(0)\ne0$ | $f(A)-E = A\cdot(\cdots)$ nilpotent | $f(A)$ khả nghịch |
| **B6** | $E-AB$ khả nghịch | Phân tích $(E-BA)x=0$ | $E-BA$ khả nghịch |
| **B7** | Ma trận skew-symmetric đặc biệt | $AA^T = cE$ | $A^{-1} = \frac{1}{c}A^T$ |

---

## 🔑 Phần III: Hạng Của Ma Trận (Rank) — Vũ Khí Bất Đẳng Thức

### Các Bất Đẳng Thức Cốt Lõi (Phải Thuộc Lòng)

| Tên | Công thức | Điều kiện |
|-----|-----------|-----------|
| **Rank sum** | $r(A+B) \le r(A) + r(B)$ | $A,B$ cùng cấp |
| **Rank product** | $r(AB) \le \min(r(A), r(B))$ | $A_{m\times n}, B_{n\times p}$ |
| **Sylvester** | $r(A) + r(B) \le n + r(AB)$ | $A,B$ vuông cấp $n$ |
| **Frobenius** | $r(AB) + r(BC) \le r(B) + r(ABC)$ | $A_{m\times n}, B_{n\times p}, C_{p\times q}$ |
| **Hạng không đổi** | $r(PAQ) = r(A)$ | $P,Q$ không suy biến |
| **Kernel** | $r(A) = n - \dim\ker A$ | $A_{n\times n}$ |

### Các Bài Tập OLP Điển Hình (Rank)

| Bài | Đề bài | Pattern giải | Kết quả |
|-----|--------|--------------|---------|
| **1 (OLP 95)** | $A^2=E$ | $(E+A)(E-A)=0 \Rightarrow r(E+A)+r(E-A)\le n$ + $r(2E)=n$ | $r(E+A)+r(E-A)=n$ |
| **2** | $P^2=P, Q^2=Q, E-P-Q$ khả nghịch | $r(P)=r(P(E-P-Q))=r(-PQ)=r(Q)$ | $r(P)=r(Q)$ |
| **3** | $r(B)=1$ | $B = \text{cột} \times \text{hàng}$ | $B^2 = mB$, $m$ duy nhất |
| **4** | $A^{2000}=0$ | $\ker A = \ker(A+\cdots+A^n)$ | $r(A)=r(A+\cdots+A^n)$ |
| **5** | Ma trận phản đối xứng | $A=-A^T \Rightarrow A=0$ if $n$ lẻ | Hạng luôn chẵn |
| **6 (OLP 97)** | $A^2=0$ cấp 3 | $r(A)\le1$ và $A^2=\operatorname{tr}(A)A$ | $r(A)\le1, \operatorname{tr}(A)=0$ |
| **7a (Frobenius)** | $A_{m\times n}, B_{n\times p}, C_{p\times q}$ | $\dim\ker(AB) + \dim\ker(BC)$ | $r(AB)+r(BC)\le r(B)+r(ABC)$ |
| **8** | $AB=0$ | $r(A)+r(B)\le n \Rightarrow r(A)<\frac{n}{2}$ hoặc $r(B)<\frac{n}{2}$ | $A+A^T$ hoặc $B+B^T$ suy biến |
| **9** | $A$ khả nghịch, $AB=BA, B\ne0$ | Giả sử $r(AB)=r(B) \Rightarrow BA^k=0$ mâu thuẫn | $r(AB) \le r(B)-1$ |
| **10** | Block diagonal | $\det\begin{pmatrix}A&0\\0&B\end{pmatrix} = \det A \det B$ | $r = r(A)+r(B)$ |
| **11** | $\begin{pmatrix}A&B\\2A&-5B\end{pmatrix}$ | Row ops: $R_2 \leftarrow R_2 - 2R_1$ | $r(A)+r(B)$ |
| **12 (Sylvester)** | $A,B$ vuông cấp $n$ | $r(A)+r(B) \le r(AB) + n$ | Bất đẳng thức chuẩn |
| **13** | $AB=0$ | $r(A)+r(B)\le n \Rightarrow r(A)<\frac{n}{2}$ | $r(A+A^T)<n$ hoặc $r(B+B^T)<n$ |
| **14** | $AB=0$ | a) $r(A)+r(B)\le n$; b) Tìm $C$: $r(A)+r(C)=k$ | Xây dựng $C$ từ kernel |
| **15 (OLP 95)** | Hoán vị cột | $PA$ hoán vị cột của $A$ | $r(PA)=r(A)$ |
| **16** | $P,Q,R$ vuông | $r(PQ)+r(QR) \le r(Q)+r(PQR)$ | Frobenius inequality |
| **17** | $r(B)\le1$ | $\exists X,Y: B=XY^T$ | Tương đương $r\le1$ |
| **18 (OLP 99)** | $B = A A^T$ (hoặc $A^T A$) | $r(B)=r(A)$ | $r(B)=r(A)$ |
| **19 (OLP 2000)** | Đường chéo 0, ngoài 1 hoặc 2002 | $A = J - E$ hoặc $2002J - E$ | $r(A)=n$ hoặc $n-1$ |
| **20** | $A^2=A, r(A)=p$ | Idempotent: giá trị riêng 0,1 | $\operatorname{tr}(A)=p$ |
| **21** | Tìm $B=T^{-1}AT$ | Similarity transform | Cùng giá trị riêng, Jordan form |
| **22** | $A,B$ nghiệm $x^2-x=0, AB+BA=0$ | $(A+B)^2=0$ | $A-B$ tính được |
| **23** | $A^2=0$ | Nilpotent bậc 2 | $r(A)\le\lfloor n/2\rfloor$ |
| **24** | $A^2=E$ | Idempotent biến đổi | $r(E+A)+r(E-A)=n$ |
| **25** | $A = \begin{pmatrix}a&-b\\b&a\end{pmatrix}, A^4=\begin{pmatrix}3&-1\\1&3\end{pmatrix}$ | Complex representation: $a+bi$ | $(a+bi)^4 = 3+i$ |
| **26** | $\operatorname{tr}(AX)=0 \forall X$ | Chọn $X=E_{ij}$ | $A=0$ |
| **27** | $r(A)\le1 \Rightarrow A^2=\operatorname{tr}(A)A$ | $A=uv^T \Rightarrow A^2 = (v^Tu)A$ | Trace trick |
| **28** | $r(B)=r(AB) \Rightarrow r(BC)=r(ABC)$ | Frobenius / kernel argument | Direct corollary |
| **29** | $A$ khả nghịch, $AB=BA, B\ne0$ | Same as B9 | $r(AB)\le r(B)-1$ |
| **30** | Block diagonal $\begin{pmatrix}A&0\\0&B\end{pmatrix}$ | $r = r(A)+r(B)$ | Direct |
| **31** | Circulant-like: $a$ on diag, $b$ elsewhere | $\det = (a-b)^{n-1}(a+(n-1)b)$ | Rank = $n$ if $a\ne b, a\ne -(n-1)b$ |
| **32** | Gram matrix $G_{ij}=\langle a_i,a_j\rangle$ | $G = X^TX \succeq 0$ | Positive semidef, real eigenvalues |
| **33** | $A$ nilpotent $\Rightarrow E-A$ khả nghịch | $(E-A)^{-1}=E+A+\cdots+A^{k-1}$ | Standard |
| **34** | $A$ skew-symmetric, $n$ odd $\Rightarrow aE+A$ singular iff $a=0$ | $\det(aE+A)=a\det(E+\frac{1}{a}A)$ | Only $a=0$ |
| **35** | $\det(A+M)=\det A+\det M \forall M$ | Only $A=0$ works | Trivial solution |
| **36** | Symmetric $2\times2$ fixed eigenvalues | $a_{12}$ range | From discriminant |
| **37** | Skew-symmetric $A,B \Rightarrow AB$ skew-symmetric | $(AB)^T = B^T A^T = (-B)(-A)=BA$ | $AB = -BA$ |
| **38** | Permutation matrix $P$ | $(PA)^n = ?$ | Depends on cycle structure |
| **39** | Real symmetric $\Rightarrow$ all real eigenvalues | Spectral theorem | Standard |

---

## 🔑 Phần IV: Định Thức — 5 Phương Pháp

### 1. Quay Về Ma Trận Tam Giác
- Row/column ops đến dạng tam giác $\Rightarrow$ tích đường chéo

### 2. Phép Nhân Tuyến Tính
- $\det$ là hàm đa tuyến tính theo từng hàng/cột
- Tách hàng: $\det(\cdots, \alpha u + \beta v, \cdots) = \alpha\det(\cdots,u,\cdots) + \beta\det(\cdots,v,\cdots)$

### 3. Quan Hệ Hồi Quy
- Khai triển Laplace $\Rightarrow D_n = p D_{n-1} + q D_{n-2}$
- Giải đặc trưng: $D_n = A\lambda_1^n + B\lambda_2^n$

### 4. Biến Đổi Phần Tử
- $R_i \leftarrow R_i - R_j$, $C_i \leftarrow C_i - C_j$ để tạo nhiều 0

### 5. Biểu Diễn Thành Tổng Các Định Thức
- $\det(A+B)$ không tách được nhưng $\det(\text{row}_i + \text{row}_j)$ có thể tách

### Các Định Thức Điển Hình

| Dạng | Kết quả |
|------|---------|
| **Vandermonde** | $\prod_{1\le i<j\le n} (x_j - x_i)$ |
| **Circulant** | $\prod_{k=0}^{n-1} f(\omega^k)$ với $\omega = e^{2\pi i/n}$ |
| **$a$ đường chéo, $b$ ngoài** | $(a-b)^{n-1}(a+(n-1)b)$ |
| **Block $\begin{pmatrix}A&B\\0&C\end{pmatrix}$** | $\det A \det C$ |
| **$D = \begin{pmatrix}x+a_1 & x & \cdots \\ x & x+a_2 & \cdots\end{pmatrix}$** | $x^n + x^{n-1}\sum a_i + \cdots$ |

### Bài Tập OLP Định Thức
- **B2, B3**: $\det\ne0$ bằng parity argument (chẵn/lẻ) — $\det \equiv 1 \pmod 2$
- **B4**: $\det\begin{pmatrix}A&B\\B&A\end{pmatrix} = \det(A+B)\det(A-B)$
- **MOS 2003**: $A = J + \text{diag}(x_i)$, $x_i$ nghiệm $x^4-x+1=0 \Rightarrow \det A = ?$

---

## 🔑 Phần V: Giá Trị Riêng & Vectơ Riêng

### Các Tính Chất Cốt Lõi

| Tính chất | Công thức |
|-----------|-----------|
| **$A^n$** | $\lambda_i^n$ |
| **$f(A)$** ($f$ đa thức) | $f(\lambda_i)$ |
| **$A^{-1}$** (nếu khả nghịch) | $\lambda_i^{-1}$ |
| **$\det A$** | $\prod \lambda_i$ |
| **$\operatorname{tr} A$** | $\sum \lambda_i$ |
| **$AB$ và $BA$** | Cùng đa thức đặc trưng (cấp $n$) |
| **Ma trận đối xứng thực** | Tất cả $\lambda_i \in \mathbb{R}$ |
| **Ma trận nilpotent** | $\lambda_i = 0 \forall i \Leftrightarrow \exists k: A^k=0$ |

### Các Bài Tập Quan Trọng

| Bài | Đề bài | Kỹ thuật | Kết quả |
|-----|--------|----------|---------|
| **1** | $\lambda$ gt riêng của $A \Rightarrow \lambda^n$ gt riêng của $A^n$ | $A^k v = \lambda^k v$ | Quy nạp |
| **2** | $f(A)$ gt riêng $f(\lambda)$ | $f(A)v = f(\lambda)v$ | Đa thức ma trận |
| **3 (OLP 95)** | $\det(B-\alpha E)=0 \Rightarrow \sum a_k B^k = \sum a_k \alpha^k E$ | Cayley-Hamilton cho $B$ | Polynomial identity |
| **4** | $\lambda\ne0$ gt riêng của $A \Rightarrow 1/\lambda$ gt riêng của $A^{-1}$ | $Av=\lambda v \Rightarrow A^{-1}v=\lambda^{-1}v$ | Direct |
| **5** | Đồng dạng $\Rightarrow$ cùng tập gt riêng | $B=P^{-1}AP \Rightarrow Bv = P^{-1}AP v$ | Similarity invariant |
| **6** | $A$ khả nghịch $\Leftrightarrow \lambda_i\ne0$ | $\det A = \prod\lambda_i$ | Determinant |
| **7** | $\lambda_i=0 \forall i \Leftrightarrow \exists k: A^k=0$ | Nilpotent $\Leftrightarrow$ all eigenvalues 0 | Jordan form / Cayley-Hamilton |
| **8** | $\det A = \prod \lambda_i$ | Product of eigenvalues | Definition |
| **9** | $f(x)=x^{1999}+x^2-1$, $C$ cho trước, $\det f(C)$ | Eigenvalues of $C \to f(\lambda_i)$ | Product $f(\lambda_i)$ |
| **10** | $A$ hoặc $B$ khả nghịch $\Rightarrow AB \sim BA$ | $AB = A(BA)A^{-1}$ | Similarity |
| **11** | $AB, BA$ cùng tập gt riêng | $\det(\lambda E - AB) = \det(\lambda E - BA)$ | Sylvester's identity |
| **12** | $AB-BA=A \Rightarrow A=0$ | $\operatorname{tr}(AB-BA)=0 \ne \operatorname{tr}(A)$ unless $A=0$ | Trace trick |
| **13 (OLP 2001)** | $A$ integer entries, even diagonal $\Rightarrow$ no odd eigenvalue | Mod 2: $\det(\lambda E - A) \equiv \det(\lambda E) \equiv \lambda^n \pmod 2$ | Parity |
| **14** | $X = (a_1,\dots,a_n)^T, A = XX^T$ | Rank 1: $\lambda_1 = \|X\|^2, \lambda_{2..n}=0$ | One non-zero eigenvalue |
| **15** | No real eigenvalues $\Rightarrow n$ even | Complex conjugate pairs | Even dimension |
| **16** | $r(A)\le1$: (1) $A^2=\operatorname{tr}(A)A$, (2) $\det(E+A)=1+\operatorname{tr}(A)$, (3) $(E+A)^{-1}=E-\frac{A}{1+\operatorname{tr}(A)}$ | $A=uv^T$ | Rank-1 matrix formulas |
| **17** | $F=\{E+B : BA=0\}$ multiplicative group | $(E+B_1)(E+B_2)=E+B_1+B_2$, $(E+B)^{-1}=E-B$ | Group structure |
| **18** | $\operatorname{tr}(AA^T)=0 \Rightarrow A=0$ | Sum of squares | Positive definite |
| **19** | $\operatorname{tr}(S^{-1}AS)=\operatorname{tr}(A)$ | Cyclic property of trace | Similarity invariant |
| **20** | $A^{2m}+E=0 \Rightarrow$ no real eigenvalues | $\lambda^{2m}=-1$ no real roots | Polynomial roots |
| **21** | $AB, BA$ same eigenvalues | $\det(\lambda E-AB)=\det(\lambda E-BA)$ | Block matrix det |
| **22** | Symmetric $\Rightarrow$ real eigenvalues; specific $B$ real eigenvalues | Spectral theorem; principal minors | Sylvester's criterion |
| **23** | $p$ multiple of $\lambda_0$, $r(A-\lambda_0 E)=r$ | Jordan blocks: $n-r \le p$ | Geometric vs algebraic multiplicity |
| **24** | $A = aa^T$ (column $\times$ row) | Rank 1: $\lambda = \|a\|^2$ | Same as B14 |
| **25** | Quaternion-like matrix $\begin{pmatrix}a&-b&-c&-d\\b&a&-d&c\\c&d&a&-b\\d&-c&b&a\end{pmatrix}$ | Complex representation | Eigenvalues $a\pm bi\pm cj\pm dk$? |
| **26** | Circulant: $A = \text{circ}(a_1,\dots,a_n)$ | Eigenvalues $f(\omega^k)$, $\omega=e^{2\pi i/n}$ | DFT connection |
| **27** | Shift matrix: subdiagonal 1s | Nilpotent, $\lambda=0$, Jordan block size $n$ | Single Jordan block |

---

## 📐 Cheatsheet Công Thức Nhanh (1 Trang A4)

### Lũy Thừa Ma Trận
```
A = PΛP⁻¹              → Aⁿ = PΛⁿP⁻¹
A = λE + N, Nᵐ=0      → Aⁿ = Σₖ₌₀^{m-1} C(n,k) λ^{n-k} Nᵏ
Cayley-Hamilton:      P_A(A)=0, chia xⁿ cho P_A(x) lấy dư
Rotation:             (cos θ -sin θ; sin θ cos θ)ⁿ = (cos nθ -sin nθ; sin nθ cos nθ)
```

### Hạng (Rank)
```
r(A+B) ≤ r(A)+r(B)
r(AB) ≤ min(r(A),r(B))
r(A)+r(B) ≤ n + r(AB)          (Sylvester, A,B vuông cấp n)
r(AB)+r(BC) ≤ r(B)+r(ABC)      (Frobenius)
r(A) = n - dim ker A
A²=A (idempotent)  →  r(A) = tr(A)
A²=E               →  r(E+A)+r(E-A)=n
A nilpotent        →  r(A^k) ổn định sau k₀
```

### Nghịch Đảo
```
Aᵏ=0        →  (E-A)⁻¹ = E+A+...+A^{k-1}
r(A)=1      →  A=uvᵀ, A²=(vᵀu)A, (E+A)⁻¹=E-A/(1+vᵀu)
Block diag: (A 0; 0 B)⁻¹ = (A⁻¹ 0; 0 B⁻¹)
Block upper: (A C; 0 B)⁻¹ = (A⁻¹ -A⁻¹CB⁻¹; 0 B⁻¹)
```

### Định Thức
```
det(A+B) ≠ det A + det B
det(λE - AB) = det(λE - BA)          (A,B vuông cấp n)
det(A B; C D) = det(A)det(D-CA⁻¹B)   (Schur, det A≠0)
Vandermonde: ∏_{i<j} (x_j - x_i)
Circulant:   ∏_{k=0}^{n-1} f(ωᵏ)
```

### Giá Trị Riêng
```
tr(A) = Σλᵢ
det(A) = Πλᵢ
A symmetric real    →  λᵢ ∈ ℝ
A skew-symmetric    →  λᵢ pure imaginary or 0 (n odd ⇒ 0 eigenvalue)
A nilpotent         →  all λᵢ=0 ⇔ Aᵏ=0 for some k
Rank 1: A=uvᵀ       →  λ₁=vᵀu, λ₂..ₙ=0
Circulant           →  λₖ = Σ aⱼ ω^{jk}
```

---

## 🔗 Cross-Links Vault

### Notes Cùng Chủ Đề
- [[bai giang dai so - DHSP HCM]] — Đại số tuyến tính DHSP (9 bài giảng)
- [[bai giang dai so - KTQD]] — KTQD OLP 2011-2012 (chi tiết hơn)
- [[luy thua ma tran]] — 7 phương pháp $A^n$ + 12 bài OLP
- [[Ung Dung Caley - Hamilton]] — Cayley-Hamilton chuyên sâu
- [[rank cua ma tran]] — Hạng ma trận (file riêng)
- [[dai 2006-2011]] — Đề thi Đại số OLP 2006-2011

### Tags Tìm Kiếm
`#olp/linear-algebra` `#olp/matrix-powers` `#olp/rank` `#olp/determinant` `#olp/eigenvalues` `#olp/nilpotent` `#olp/idempotent` `#olp/circulant` `#study/cheatsheet`

---

## 📝 Personal Study Notes

### Patterns to Recognize Instantly (OLP Linear Algebra)

| Pattern nhận thấy | Action ngay |
|-------------------|-------------|
| $A^2 = A$ hoặc $A^2 = kE$ | **Chéo hóa được ngay** (gt riêng 0,1 hoặc ±√k) — Bài tập Rank 1, 19, 24 |
| Ma trận tam giác đường chéo bằng nhau | **Viết $A = \lambda E + N$, $N$ nilpotent** — $A^n$ bởi nhị thức |
| $AB - BA$ xuất hiện | **Trace = 0** → $M^2 = \det(M)E$ (cấp 2) → $M^{2k} = (\det M)^k E$ |
| Hỏi $r(E+A) + r(E-A)$ với $A^2=E$ | **Kết quả = n** (Rank B1, B24) |
| $r(B)=1$ | **$B = uv^T$, $B^2 = (v^Tu)B$** — Rank B3, B17, B27 |
| Ma trận circulant/Toeplitz | **Eigenvalues qua DFT**: $f(\omega^k)$ — Eigen B26 |
| $\det(A+M)=\det A+\det M \forall M$ | **Chỉ $A=0$** — Det B35 |
| Integer matrix, even diagonal | **Mod 2** $\Rightarrow$ eigenvalues parity — Eigen B13 |

### Weak Spots to Drill
- [ ] **Rank B4**: $A^{2000}=0 \Rightarrow r(A)=r(A+\cdots+A^n)$ — *kernel chain argument*
- [ ] **Rank B7a**: Frobenius inequality $r(AB)+r(BC)\le r(B)+r(ABC)$ — *kernel dimension proof*
- [ ] **Rank B18**: $B=AA^T$, $A A^T\ne0, B^*\ne0 \Rightarrow r(B)=?$ — *pseudoinverse/rank*
- [ ] **Eigen B23**: $p$ bội của $\lambda_0$, $r(A-\lambda_0 E)=r \Rightarrow 1\le n-r\le p$ — *Jordan block multiplicity*
- [ ] **Eigen B25**: Quaternion matrix eigenvalues — *representation theory*
- [ ] **Det B4 (MOS 2003)**: $A = J + \text{diag}(x_i)$, $x_i$ roots of $x^4-x+1=0$ — *resultant/symmetric polynomials*

### Next Steps
1. **Làm lại 5 bài OLP** trong file này không nhìn lời giải: 1995, 1996, 1999, 2002, 2003 (1h)
2. **Viết cheatsheet** 1 trang A4: Rank inequalities + Trace tricks + Nilpotent/Idempotent properties
3. **So sánh với [[bai giang dai so - KTQD]]** — KTQD có phần Ma trận khối & Đa thức đối xứng bổ sung
4. **So sánh với [[luy thua ma tran]]** — 7 phương pháp $A^n$, tìm overlap và gaps
5. **Tìm thêm bài OLP** dùng symmetric polynomials (Newton identities) — ít gặp nhưng "killer"

---

## 📂 File Structure
```
olympic notes/tong hop bai giang/
├── bai giang ve ma tran.md          ← THIS FILE
├── bai giang ve ma tran.pdf         ← Source
├── bai giang dai DHSP HCM.md        ← Linear Algebra DHSP (9 lectures)
├── bai giang dai so KTQD.md         ← KTQD OLP 2011-2012
├── luy thua tran.md                 ← 7 methods for Aⁿ + 12 OLP problems
├── Ung Dung Caley - Hamilton.md     ← Cayley-Hamilton applications
├── rank cua tran.md                 ← Matrix rank (separate file)
├── dai 2006-2011.md                 ← Algebra exams 2006-2011
└── bai giang ve ham so.md           ← Analysis (mean value, Taylor, integrals)
```

---

*Created: 2026-11-20 | Source: bai giang ve ma tran.pdf | Format: OLP study notes v1.0*