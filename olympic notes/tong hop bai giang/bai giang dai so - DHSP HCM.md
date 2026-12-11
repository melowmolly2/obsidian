---
title: Bài Giảng Đại Số Tuyến Tính - PGS.TS Mỵ Vinh Quang (ĐHSP HCM)
date: 2026-11-20
tags:
  - OLP/ly-thuyet
  - OLP/dai-so
  - OLP/ma-tran
  - OLP/dinh-thuc
  - OLP/nghich-dao
  - OLP/he-ptlt
  - OLP/khong-gian-vector
  - OLP/toan-tu-tuyen-tinh
  - OLP/gia-tri-rieng
  - OLP/tich-vo-huong
  - OLP/cheo-hoa
related:
  - "[[../02-MOC-Dai-So]]"
  - "[[tai lieu dai so]]"
  - "[[rank cua ma tran]]"
  - "[[luy thua ma tran]]"
  - "[[BT tong hop ma tran]]"
  - "[[BT khong gian vector]]"
  - "[[bai giang dai so - KTQD]]"
source: obsidian/olpnotes/tong hop bai giang/bai giang dai so - DHSP HCM.pdf
author: PGS.TS Mỵ Vinh Quang
date_created: 2004-2006
---

# 📐 Bài Giảng Đại Số Tuyến Tính - PGS.TS Mỵ Vinh Quang (ĐHSP HCM)

> **Nguồn**: Tài liệu ôn thi tuyển sinh sau Đại học (Thạc sĩ Toán học) - ĐH Sư Phạm HCM
> **Tác giả**: PGS.TS Mỵ Vinh Quang (2004-2006)
> **Nội dung**: 9 bài giảng bao phủ toàn bộ Đại số tuyến tính cơ bản đến nâng cao
> **Mức độ**: Chuẩn ôn thi Thạc sĩ/Olympic SV

---

## 📋 TỔNG QUAN 9 BÀI GIẢNG

| Bài | Chủ đề | Năm | Trang (ước lượng) | Điểm trọng tâm |
|-----|--------|-----|-------------------|----------------|
| **1** | **Định thức** | 2006 | ~60 | Khai triển, Sarrus, n cấp, tính nhanh |
| **2** | **Ma trận khả nghịch** | 2004 | ~40 | Phụ hợp, Gauss-Jordan, phân tích LU |
| **3** | **Hệ PTLT & Hạng** | 2006 | ~30 | Rouché-Capelli, tham số, nghiệm tổng quát |
| **4** | **Không gian vectơ** | 2006 | ~25 | Cơ sở, chiều, giao/tổng không gian con |
| **5** | **Ánh xạ tuyến tính** | 2006 | ~30 | Kernel, Image, Rank, Ma trận chuyển đổi |
| **6** | **Giá trị riêng & Chéo hóa** | 2006 | ~35 | Đa thức đặc trưng, tối thiểu, Jordan |
| **7** | **Tích vô hướng & Euclide** | 2006 | ~20 | Cauchy-Schwarz, trực giao, Gram-Schmidt |
| **8** | **Hình chiếu & Khoảng cách** | 2006 | ~15 | Projection, distance to subspace/affine |
| **9** | **Ánh xạ bảo toàn độ dài** | 2006 | ~10 | Orthogonal/Unitary, đặc trưng |

---

## 🎯 BÀI 1: ĐỊNH THỨC (Chuyên sâu)

### 1.1 Khai Triển Định Thức Cấp 2, 3

> [!info] **Cấp 2**: $\det\begin{pmatrix}a&b\\c&d\end{pmatrix} = ad - bc$

> [!info] **Cấp 3 (Sarrus)**:
$$\det\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{pmatrix} = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33}$$

### 1.2 Định Thức Cấp n (Công thức Leibniz)
$$\det A = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) a_{1\sigma(1)}a_{2\sigma(2)}\dots a_{n\sigma(n)}$$

### 1.3 Các Bài Tập Định Thức Kinh Điển (Có lời giải)

| Bài | Ma trận | Kết quả / Kỹ thuật |
|-----|---------|-------------------|
| **1** | $\det\begin{pmatrix}0&x&x&\dots&x\\x&0&x&\dots&x\\\vdots&\vdots&\vdots&\ddots&\vdots\\x&x&x&\dots&0\end{pmatrix}$ | $(-x)^{n-1}(n-1)x = (-1)^{n-1}(n-1)x^n$ |
| **2** | $\det\begin{pmatrix}1+x&1&\dots&1\\1&1+x&\dots&1\\\vdots&\vdots&\ddots&\vdots\\1&1&\dots&1+x\end{pmatrix}$ | $x^{n-1}(x+n)$ (rank-1 update) |
| **3** | $\det\begin{pmatrix}x&a&a&\dots&a\\a&x&a&\dots&a\\\vdots&\vdots&\vdots&\ddots&\vdots\\a&a&a&\dots&x\end{pmatrix}$ | $(x-a)^{n-1}(x+(n-1)a)$ |
| **4** | $\det\begin{pmatrix}1&a&a^2&\dots&a^{n-1}\\0&1&a&\dots&a^{n-2}\\\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&\dots&1\end{pmatrix}$ | $1$ (tam giác trên) |
| **5** | $\det\begin{pmatrix}1&x&x^2&\dots&x^{n-1}\\x&x^2&x^3&\dots&x^n\\\vdots&\vdots&\vdots&\ddots&\vdots\\x^{n-1}&x^n&\dots&x^{2n-2}\end{pmatrix}$ | $0$ (hạng 1 = $xx^T$) |
| **6** | $\det\begin{pmatrix}0&1&1&\dots&1\\1&0&1&\dots&1\\1&1&0&\dots&1\\\vdots&\vdots&\vdots&\ddots&\vdots\\1&1&1&\dots&0\end{pmatrix}$ | $(-1)^{n-1}(n-1)$ |
| **7** | $\det\begin{pmatrix}5&3&0&\dots&0\\2&5&3&\dots&0\\0&2&5&\dots&0\\\vdots&\vdots&\vdots&\ddots&\vdots\\0&0&0&\dots&5\end{pmatrix}$ | Truy hồi $D_n = 5D_{n-1} - 6D_{n-2}$ |
| **8** | $\det(a_i + x)$ đường chéo, $x$ ngoài đường chéo | $\prod(a_i-x) + x\sum\frac{\prod(a_k-x)}{a_i-x}$ |

---

### 1.4 Kỹ Thuật Tính Định Thức "Thần Thánh"

| Kỹ thuật | Khi dùng | Ví dụ |
|----------|----------|-------|
| **Đưa về tam giác** | Ma trận band, Hessenberg | Bài 4, 7 |
| **Rank-1 update** | $\det(I+uv^T)$ hoặc đường chéo + hằng số | Bài 2, 3, 8 |
| **Phân tích $A = UV$** | Cauchy, Hilbert, Toeplitz | Bài 14-18 (KTQD) |
| **Khai triển theo hàng/cột** | Nhiều phần tử 0 | Bài 4 |
| **Truy hồi** | Ma trận 3 đường chéo (tridiagonal) | Bài 7 |
| **Tách cột/hàng** | Dạng $a_i + x$ | Bài 8 |

---

## 🎯 BÀI 2: MA TRẬN KHẢ NGHỊCH

### 2.1 Điều Kiện & Công Thức
> $A$ khả nghịch $\iff \det A \neq 0$
> $A^{-1} = \frac{1}{\det A} \operatorname{adj}(A)$ (phụ hợp chuyển vị)

### 2.2 Các Phương Pháp Tìm Nghịch Đảo

| Phương pháp | Độ phức tạp | Khi dùng |
|-------------|-------------|----------|
| **Phụ hợp** | $O(n^4)$ | $n \le 3$ |
| **Gauss-Jordan** $[A|I] \to [I|A^{-1}]$ | $O(n^3)$ | $n \ge 3$, tổng quát |
| **Phân tích LU** | $O(n^3)$ | Ma trận đặc biệt |
| **Block inverse** | - | Ma trận khối |
| **Sherman-Morrison** | $O(n^2)$ | $A + uv^T$ rank-1 update |

### 2.3 Công Thức Quan Trọng
- **Sherman-Morrison**: $(A+uv^T)^{-1} = A^{-1} - \frac{A^{-1}uv^TA^{-1}}{1+v^TA^{-1}u}$
- **Woodbury**: $(A+UCV)^{-1} = A^{-1} - A^{-1}U(C^{-1}+VA^{-1}U)^{-1}VA^{-1}$
- **Block $\begin{pmatrix}A&B\\C&D\end{pmatrix}$**: Schur complement $S = D-CA^{-1}B$

### 2.4 Bài Tập Minh Họa
| Bài | Ma trận | Nghịch đảo / Kỹ thuật |
|-----|---------|----------------------|
| **1** | $A = \begin{pmatrix}1&2&1\\0&1&1\\1&2&3\end{pmatrix}$ | $\det=2$, phụ hợp $\to A^{-1} = \frac12\begin{pmatrix}1&4&-1\\1&2&0\\-1&-1&1\end{pmatrix}$ |
| **2** | Ma trận $4\times4$ tham số $m$ | Gauss-Jordan, xét $\det=0$ các trường hợp $m$ |

---

## 🎯 BÀI 3: HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & HẠNG

### 3.1 Định Lý Rouché-Capelli
Hệ $AX = B$ có nghiệm $\iff \operatorname{rank}(A) = \operatorname{rank}(\overline{A})$ (ma trận mở rộng)
- Nghiệm duy nhất $\iff \operatorname{rank}(A) = n$ (số ẩn)
- Vô số nghiệm $\iff \operatorname{rank}(A) = \operatorname{rank}(\overline{A}) < n$ (tham số tự do = $n - r$)

### 3.2 Bất Đẳng Thức Sylvester (Quan trọng!)
| Bất đẳng thức | Điều kiện |
|---------------|-----------|
| $r(AB) \le \min(r(A), r(B))$ | Luôn đúng |
| $r(A) + r(B) - n \le r(AB)$ | $A,B$ vuông cấp $n$ |
| $r(A+B) \le r(A) + r(B)$ | Luôn đúng |
| $r(A) + r(I-A) = n$ | $A^2=A$ (idempotent) |
| $r(A+I) + r(A-I) = n$ | $A^2=I$ (involution) |

### 3.3 Bài Tập Hệ PTLT Có Tham Số
- Xét $\det A = 0$ tìm giá trị tham số đặc biệt
- Với mỗi giá trị, quy nạp ma trận mở rộng tìm hạng
- Viết nghiệm tổng quát theo tham số tự do

---

## 🎯 BÀI 4: KHÔNG GIAN VECTƠ

### 4.1 Định Nghĩa & Tiêu Chuẩn
$U \subset V$ là không gian con $\iff$:
1. $0 \in U$
2. $u,v \in U \Rightarrow u+v \in U$
3. $u \in U, \alpha \in \mathbb{R} \Rightarrow \alpha u \in U$

**Rút gọn**: Chỉ cần kiểm tra $\forall u,v \in U, \forall \alpha,\beta \in \mathbb{R}: \alpha u + \beta v \in U$.

### 4.2 Các Ví Dụ Kinh Điển
| Tập hợp | Là không gian con? | Lý do |
|---------|-------------------|-------|
| $\{0\}$ | ✅ | Tầm thường |
| $V$ | ✅ | Tầm thường |
| $A = \{x \in \mathbb{R}^n \mid \sum x_i = 0\}$ | ✅ | Hyperplane |
| $B = \{x \in \mathbb{R}^n \mid \sum x_i \ge 0\}$ | ❌ | Không đóng dưới nhân $-1$ |
| $R_n[x]$ (đa thức bậc $\le n$) | ✅ | Cơ sở $1,x,\dots,x^n$ |
| Đa thức bậc **chính xác** $n$ | ❌ | Không chứa $0$, không đóng cộng |
| $T_n(\mathbb{R})$ (tam giác trên) | ✅ | Cơ sở $E_{ij} (i\le j)$ |

### 4.3 Số Chiều & Cơ Sở
- $\dim(U \cap V) + \dim(U + V) = \dim U + \dim V$
- **Cơ sở**: Hệ DLTT cực đại / hệ sinh phủ tối thiểu
- **Bổ sung trực giao**: $V = U \oplus U^\perp$ (trong không gian Euclide)

### 4.4 Bài Tập Cơ Sở & Chiều
| Bài | Không gian | Cơ sở / Chiều |
|-----|------------|---------------|
| **15** | $U = \langle(2,0,1,1),(1,1,1,1),(0,-2,-1,-1)\rangle \subset \mathbb{R}^4$ | $\dim U = 2$, cơ sở $\{(2,0,1,1),(1,1,1,1)\}$ |
| **16** | $V = \{x \mid x_1-x_3-x_4=0, x_2-x_3+x_4=0\}$ | $\dim V = 2$, cơ sở $\{(1,1,1,0),(1,-1,0,1)\}$ |
| **16** | $U+V$ | $\dim = 3$, cơ sở $\{\alpha_1,\alpha_2,\beta_1\}$ |
| **16** | $U \cap V$ | Giải hệ $\Rightarrow$ tìm điều kiện |

---

## 🎯 BÀI 5: ÁNH XẠ TUYẾN TÍNH

### 5.1 Định Nghĩa
$f: V \to U$ tuyến tính $\iff$
1. $f(\alpha+\beta) = f(\alpha) + f(\beta)$
2. $f(\alpha\alpha) = \alpha f(\alpha)$

### 5.2 Kernel & Image - Định Lý Cốt Lõi
> **Định lý Rank-Nullity**: $\dim V = \dim\ker f + \dim\operatorname{Im} f$

### 5.3 Ma Trận Của Ánh Xạ Tuyến Tính
- Cho cơ sở $\mathcal{B} = (v_1,\dots,v_n)$ của $V$, $\mathcal{C} = (w_1,\dots,w_m)$ của $U$
- $A = [f]_{\mathcal{B}}^{\mathcal{C}}$ với cột $j$ là tọa độ $f(v_j)$ trong cơ sở $\mathcal{C}$
- **Đổi cơ sở**: $A' = Q^{-1}AP$ ($P$ chuyển $\mathcal{B}' \to \mathcal{B}$, $Q$ chuyển $\mathcal{C}' \to \mathcal{C}$)

### 5.4 Tính Chất Hạng
- $\operatorname{rank} f = \dim\operatorname{Im} f = \operatorname{rank} A$
- $\operatorname{rank}(\psi \circ \phi) \le \min(\operatorname{rank} \phi, \operatorname{rank} \psi)$

### 5.5 Bài Tập Minh Họa
| Bài | Đề bài | Kỹ thuật |
|-----|--------|----------|
| **9** | $\operatorname{rank}(\psi\phi) \le \min(\operatorname{rank}\phi, \operatorname{rank}\psi)$ | $\psi\phi(V) \subset \psi(W)$ và $\psi|_{\operatorname{Im}\phi}$ |
| **10** | $f$ đơn $\iff \ker f = \{0\}$ $\iff \operatorname{rank} f = \dim V$ | Rank-nullity |
| **11** | Ma trận $f$ trong cơ sở $u_1,u_2,u_3$ cho trước | Giải hệ $f(u_j) = \sum a_{ij}u_i$ |

---

## 🎯 BÀI 6: GIÁ TRỊ RIÊNG, VÉCTƠ RIÊNG & CHÉO HÓA

### 6.1 Định Nghĩa
- $\lambda$ trị riêng của $A \iff \det(A-\lambda I) = 0$
- $v \neq 0$ vectơ riêng $\iff Av = \lambda v$
- **Đa thức đặc trưng**: $\chi_A(\lambda) = \det(A-\lambda I)$
- **Đa thức tối thiểu** $\mu_A$: bậc nhỏ nhất $\mu_A(A)=0$, chia $\chi_A$

### 6.2 Điều Kiện Chéo Hóa
$A$ chéo hóa được $\iff$:
1. $\chi_A$ phân tích thành nhân tử bậc 1 (trên $\mathbb{C}$ luôn đúng)
2. Mọi trị riêng $\lambda$: bội số hình học = bội số đại số ($\dim\ker(A-\lambda I) = \mu_\lambda$)
3. $\mu_A$ không có nghiệm bội (square-free)

### 6.3 Dạng Jordan (Khi KHÔNG chéo hóa được)
- Mỗi khối $J(\lambda, k) = \lambda I + N$ ($N$ nilpotent bậc $k$)
- $A = PJP^{-1}$, $J$ dạng Jordan
- **Ứng dụng**: $A^n = PJ^nP^{-1}$, $J(\lambda,k)^n$ tính bằng nhị thức Newton

### 6.4 Bài Tập Chéo Hóa & Jordan
| Bài | Ma trận / Ánh xạ | Kết quả |
|-----|------------------|---------|
| **1** | $f: \mathbb{R}^3 \to \mathbb{R}^3$, cơ sở $u_1,u_2,u_3$ cho trước | Tìm $A_{f}$, trị riêng $1,3,4$, 3 vectơ riêng $\Rightarrow$ chéo hóa được |
| **2** | $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$ | $\lambda=1,3$, chéo hóa $\to A^n = \frac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}$ |
| **3** | $A$ trị riêng $2$ bội 3, tìm cơ sở Jordan | Tùy thuộc $\dim\ker(A-2I)$: 1 khối $3\times3$ hoặc 1 khối $2\times2$ + 1 khối $1\times1$ |

---

## 🎯 BÀI 7: TÍCH VÔ HƯỚNG & KHÔNG GIAN EUCLIDE

### 7.1 Định Nghĩa Tích Vô Hướng
$\langle \cdot, \cdot \rangle: V \times V \to \mathbb{R}$ thỏa:
1. Đối xứng: $\langle \alpha,\beta \rangle = \langle \beta,\alpha \rangle$
2. Tuyến tính: $\langle \sum a_i\alpha_i, \sum b_j\beta_j \rangle = \sum_{i,j} a_i b_j \langle \alpha_i, \beta_j \rangle$
3. Xác định dương: $\langle \alpha,\alpha \rangle > 0$ nếu $\alpha \neq 0$

### 7.2 Các Ví Dụ Cơ Bản
| Không gian | Tích vô hướng | Ký hiệu |
|------------|---------------|---------|
| $\mathbb{R}^n$ | $\sum x_i y_i$ | $\mathbb{E}^n$ |
| $C[a,b]$ | $\int_a^b f(x)g(x)dx$ | $L^2[a,b]$ |
| $M_{m\times n}$ | $\operatorname{tr}(A^TB)$ | Frobenius |

### 7.3 Độ Dài, Góc & Bất Đẳng Thức Cauchy-Schwarz
- $\|\alpha\| = \sqrt{\langle \alpha,\alpha \rangle}$
- $\cos\angle(\alpha,\beta) = \frac{\langle \alpha,\beta \rangle}{\|\alpha\|\|\beta\|}$
- **Cauchy-Schwarz**: $|\langle \alpha,\beta \rangle| \le \|\alpha\|\|\beta\|$

### 7.4 Trực Giao & Gram-Schmidt
- $\alpha \perp \beta \iff \langle \alpha,\beta \rangle = 0$
- **Orthonormal basis**: $\langle e_i, e_j \rangle = \delta_{ij}$
- **Gram-Schmidt**: Từ cơ sở $\{v_i\}$ tạo $\{e_i\}$:
  $$u_1 = v_1, \quad u_k = v_k - \sum_{i=1}^{k-1} \frac{\langle v_k, u_i \rangle}{\langle u_i, u_i \rangle} u_i, \quad e_k = \frac{u_k}{\|u_k\|}$$

---

## 🎯 BÀI 8: HÌNH CHIẾU TRỰC GIAO & KHOẢNG CÁCH

### 8.1 Hình Chiếu Trực Giao Lên Không Gian Con
$L \subset E$ có cơ sở trực chuẩn $\{e_1,\dots,e_k\}$:
$$\operatorname{proj}_L(x) = \sum_{i=1}^k \langle x, e_i \rangle e_i$$

### 8.2 Khoảng Cách Từ Vectơ Đến Không Gian Con
$$d(x, L) = \|x - \operatorname{proj}_L(x)\|$$

### 8.3 Đa Tự Tuyến Tính (Affine Subspace)
$P = L + x_0 = \{x + x_0 \mid x \in L\}$
$$d(\alpha, P) = d(\alpha - x_0, L) = \|\alpha - x_0 - \operatorname{proj}_L(\alpha - x_0)\|$$

### 8.4 Bài Tập Minh Họa
| Bài | Đề bài | Kết quả |
|-----|--------|---------|
| **1** | $L = \langle(1,1,0,0),(0,0,1,1)\rangle \subset \mathbb{R}^4$, $x=(1,2,3,4)$ | $x' = (1.5,1.5,3.5,3.5)$, $d = \sqrt{0.5}$ |
| **2** | $L = \langle(1,0,1),(0,1,1)\rangle$, $x=(2,2,1)$ | $x' = (1.2, 0.8, 1.6)$, $d = \sqrt{1.8}$ |
| **3** | $L = \langle(1,0,1,0),(0,1,0,1)\rangle$, $x=(1,2,3,4)$ | $x' = (1.2, 0.8, 1.6)$... |

---

## 🎯 BÀI 9: ÁNH XẠ BẢO TOÀN ĐỘ DÀI (ORTHOGONAL/UNITARY)

### 9.1 Định Nghĩa
$f: E \to E$ gọi là **bảo toàn độ dài** nếu $\|f(\alpha)\| = \|\alpha\|, \forall \alpha \in E$.

### 9.2 Đặc Trưng
Tương đương:
1. $f$ bảo toàn độ dài
2. $f$ bảo toàn tích vô hướng: $\langle f(\alpha), f(\beta) \rangle = \langle \alpha, \beta \rangle$
3. Ma trận của $f$ trong cơ sở trực chuẩn là **ma trận trực giao** ($A^T A = I$)

### 9.3 Tính Chất
- $\det A = \pm 1$ (trên $\mathbb{R}$), $|\det A| = 1$ (trên $\mathbb{C}$ - unitary)
- Nghịch đảo = chuyển vị: $A^{-1} = A^T$
- Bảo toàn góc và khoảng cách
- Trị riêng có modulus $= 1$

### 9.4 Phân Loại (Thực, chiều 2,3)
| Loại | Ma trận (cơ sở trực chuẩn) | $\det$ | Ý nghĩa hình học |
|------|----------------------------|--------|------------------|
| **Quay (Rotation)** | $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ | $+1$ | Giữ định hướng |
| **Phản chiếu (Reflection)** | $\begin{pmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{pmatrix}$ | $-1$ | Đảo định hướng |
| **Chiều 3** | Quay quanh trục, phản chiếu qua mặt phẳng, lồng ghép | $\pm 1$ | Hình học không gian |

---

## 🔑 TÓM TẮT KỸ THUẬT "MUST-KNOW" TỪ FILE NÀY

### 1. Định Thức - Top 10
| # | Kỹ thuật | Công thức / Mẫu |
|---|----------|-----------------|
| 1 | **Tam giác / Truy hồi** | $D_n = aD_{n-1} + bD_{n-2}$ |
| 2 | **Rank-1 update** | $\det(I+uv^T) = 1+v^Tu$ |
| 3 | **Đường chéo $a$, ngoài $x$** | $\prod(a_i-x) + x\sum\frac{\prod(a_k-x)}{a_i-x}$ |
| 4 | **Vandermonde** | $\prod_{i<j}(x_j-x_i)$ |
| 5 | **Cauchy** | $\frac{\prod(a_j-a_i)(b_j-b_i)}{\prod(a_i+b_j)}$ |
| 6 | **Tách cột/hàng** | $\sum$ $2^n$ định thức, loại dạng 0 |
| 7 | **Sarrus (cấp 3)** | $aei+bfg+cdh-ceg-bdi-afh$ |
| 8 | **Khai triển Leibniz** | $\sum_{\sigma} \operatorname{sgn}(\sigma)\prod a_{i\sigma(i)}$ |
| 9 | **Block matrix** | $\det\begin{pmatrix}A&B\\C&D\end{pmatrix} = \det A \det(D-CA^{-1}B)$ |
| 10 | **Truy hồi 3 đường chéo** | $D_n = aD_{n-1} - b^2 D_{n-2}$ |

---

### 2. Hạng Ma Trận - Bất Đẳng Thức Cốt Lõi
| Bất đẳng thức | Điều kiện | Ghi chú |
|---------------|-----------|---------|
| $r(AB) \le \min(r(A), r(B))$ | Luôn | Dạng yếu |
| $r(A) + r(B) - n \le r(AB)$ | $A,B$ vuông $n$ | Sylvester mạnh |
| $r(A+B) \le r(A) + r(B)$ | Luôn | |
| $r(A) + r(I-A) = n$ | $A^2=A$ | Idempotent |
| $r(A+I) + r(A-I) = n$ | $A^2=I$ | Involution |
| $r(A^TA) = r(AA^T) = r(A)$ | $A$ thực | Gram matrix |

---

### 3. Chéo Hóa & Jordan - Quy Trình
```
Cho A:
    │
    ├─> Tính χ_A(λ) = det(A-λI)
    │       │
    │       ├─> Tìm nghiệm λ_i (trị riêng)
    │       │
    │       ├─> Với mỗi λ_i: giải (A-λ_iI)v = 0
    │       │       ├─> dim ker = bội số hình học
    │       │       ├─> Nếu ∀λ_i: dim ker = bội số đại số
    │       │       │       => CHÉO HÓA ĐƯỢC: A = TDT⁻¹
    │       │       │
    │       │       └─> Ngược lại: DẠNG JORDAN
    │       │               Tìm chuỗi vectơ广义
    │       │               A = PJP⁻¹
    │       │
    │       └─> Tính A^n: D^n hoặc J^n (Newton)
    │
    └─> Ứng dụng: hệ vi phân, giới hạn, Markov...
```

---

### 4. Không Gian Euclide - Công Thức Nhanh
| Vấn đề | Công thức |
|--------|-----------|
| **Hình chiếu** | $\operatorname{proj}_L(x) = \sum \langle x, e_i \rangle e_i$ (cơ sở ONB) |
| **Hình chiếu (cơ sở không ONB)** | $x' = A(A^TA)^{-1}A^Tx$ (cột $A$ là cơ sở $L$) |
| **Khoảng cách** | $d(x, L) = \|x - x'\|$ |
| **Khoảng cách đến đa tạp** | $d(x, P) = d(x-x_0, L)$ với $P = L+x_0$ |
| **Gram-Schmidt** | $u_k = v_k - \sum_{i<k}\frac{\langle v_k,u_i\rangle}{\langle u_i,u_i\rangle}u_i$ |

---

## 🔗 LIÊN KẾT CHÉO

| MOC / Note | Nội dung liên quan |
|------------|-------------------|
| [[../02-MOC-Dai-So]] | MOC Đại số tổng quát |
| [[tai lieu dai so]] | Lý thuyết + Bài tập Đại số |
| [[rank cua ma tran]] | Hạng ma trận chuyên sâu |
| [[luy thua ma tran]] | 7 phương pháp tính $A^n$ |
| [[BT tong hop ma tran]] | 200+ bài tập ma trận |
| [[BT khong gian vector]] | 100+ bài tập không gian vector |
| [[bai giang dai so - KTQD]] | Bài giảng KTQD (định thức, Jordan, Newton) |
| [[tong hop bai giang/dai so 2006-2011]] | 6 đề thi OLP Đại số |
| [[../Templates/Formula-Cheatsheet-Template]] | Mẫu cheatsheet Đại số |

---

## 📝 GHI CHÚ CÁ NHÂN (Điền khi ôn)

```
• SỐ TRANG PDF: ~209k ký tự (rất dày, 9 bài giảng đầy đủ)
  - Bài 1: Định thức (~60 trang) - QUAN TRỌNG NHẤT
  - Bài 2: Ma trận nghịch đảo (~40 trang)
  - Bài 3: Hệ PTLT & Hạng (~30 trang)
  - Bài 4: Không gian vectơ (~25 trang)
  - Bài 5: Ánh xạ tuyến tính (~30 trang)
  - Bài 6: Giá trị riêng & Chéo hóa (~35 trang)
  - Bài 7: Tích vô hướng & Euclide (~20 trang)
  - Bài 8: Hình chiếu & Khoảng cách (~15 trang)
  - Bài 9: Ánh xạ bảo toàn độ dài (~10 trang)

• TOP 10 KỸ THUẬT XUẤT HIỆU NHIỀU NHẤT:
  1. Tính định thức mọi dạng (tam giác, rank-1, tách cột, truy hồi, Vandermonde, Cauchy)
  2. Tìm nghịch đảo Gauss-Jordan / Phụ hợp / Block / Sherman-Morrison
  3. Xét hệ PTLT tham số (Rouché-Capelli, hạng, nghiệm tổng quát)
  4. Cơ sở, chiều, giao/tổng không gian con, bổ sung trực giao
  5. Kernel, Image, Rank, Ma trận chuyển đổi, Rank-nullity
  6. Chéo hóa / Jordan / Min poly / A^n
  6. Tích vô hướng, Cauchy-Schwarz, Gram-Schmidt, trực chuẩn
  7. Hình chiếu trực giao, khoảng cách đến không gian con / đa tạp
  8. Ma trận trực giao / unitary, đặc trưng trị riêng modulus 1

• CÁM BẪY THƯỜNG GẶP (TỪ CÁC BÀI GIẢNG):
  - Định thức: Không nhầm $\det(A+B) \neq \det A + \det B$
  - Nghịch đảo: Chỉ dùng công thức $\frac{1}{\det} \operatorname{adj}$ khi $n\le 3$, $n>3$ dùng Gauss-Jordan
  - Hạng: $r(A)+r(B)-n$ CÓ THỂ ÂM $\Rightarrow$ thực tế $\max(0, r(A)+r(B)-n)$
  - Cơ sở: Hệ DLTT cực đại = hệ sinh phủ tối thiểu (kiểm tra cả 2)
  - Chéo hóa: CẦN bội số hình học = bội số đại số VỚI TỪNG TRỊ RIÊNG
  - Jordan: Chỉ xuất hiện khi KHÔNG chéo hóa được (thiếu vectơ riêng)
  - Gram-Schmidt: LUÔN chuẩn hóa cuối cùng ($e_k = u_k/\|u_k\|$)
  - Hình chiếu: Công thức $A(A^TA)^{-1}A^T$ hoạt động với cơ sở BẤT KỲ (không cần ONB)

• CÔNG THỨC PHẢI THUỘC LÒNG (TỪ FILE NÀY):
  - Tất cả 10 kỹ thuật định thức ở trên
  - Sylvester rank inequalities (6 bất đẳng thức)
  - Rank-nullity: $\dim V = \dim\ker f + \dim\operatorname{Im} f$
  - $\dim(U+V) + \dim(U\cap V) = \dim U + \dim V$
  - $\chi_A(\lambda) = (-1)^n\lambda^n + (-1)^{n-1}\operatorname{tr}(A)\lambda^{n-1} + \dots + \det A$
  - $\mu_A$ chia $\chi_A$, cùng nghiệm, bậc $\le n$
  - $A$ chéo hóa được $\iff \mu_A$ square-free
  - Cauchy-Schwarz: $|\langle x,y\rangle| \le \|x\|\|y\|$
  - $\operatorname{proj}_L(x) = A(A^TA)^{-1}A^Tx$ ($A$ cột là cơ sở $L$)
  - $d(x, L+x_0) = d(x-x_0, L)$

• BÀI "MUST-DO" TRƯỚC KHI THI (từ file này):
  1. Bài 1: Tính 8 định thức kinh điển (tam giác, rank-1, đường chéo $a$, outside $x$, Vandermonde, Cauchy, 3 đường chéo, tách cột)
  2. Bài 2: Tìm nghịch đảo Gauss-Jordan ma trận $4\times4$ có tham số
  3. Bài 2: Sherman-Morrison $(A+uv^T)^{-1}$
  4. Bài 3: Hệ PTLT tham số $m$ (xét $\det=0$, hạng, nghiệm tổng quát)
  5. Bài 3: $A^2=I \Rightarrow r(E+A)+r(E-A)=n$
  6. Bài 4: $U+V$, $U\cap V$ tìm cơ sở/chiều trong $\mathbb{R}^4$
  7. Bài 5: $\operatorname{rank}(\psi\phi) \le \min(\operatorname{rank}\phi, \operatorname{rank}\psi)$
  8. Bài 6: Chéo hóa ma trận $3\times3$ trong cơ sở không chuẩn
  9. Bài 6: Dạng Jordan khi thiếu vectơ riêng
  10. Bài 7: Gram-Schmidt tạo cơ sở trực chuẩn
  11. Bài 8: Hình chiếu & khoảng cách (cơ sở ONB và không ONB)
  12. Bài 8: Khoảng cách đến đa tạp $P = L+x_0$
  13. Bài 9: Đặc trưng ma trận trực giao ($A^TA=I$, $\det=\pm1$, trị riêng $|\lambda|=1$)

• THỜI GIAN ƯỚC LƯỢNG: 3 tuần (học chậm, làm hết bài tập), 1 tuần (ôn tập nhanh - đã nắm vững)
```