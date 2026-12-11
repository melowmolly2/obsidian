---
title: Bài Giảng Đại Số - ĐH Kinh Tế Quốc Dân (OLP 2011-2012)
date: 2026-11-20
tags:
  - OLP/ly-thuyet
  - OLP/dai-so
  - OLP/ma-tran
  - OLP/dinh-thuc
  - OLP/hang-ma-tran
  - OLP/gia-tri-rieng
  - OLP/cheo-hoa
  - OLP/da-thuc-doi-xung
related:
  - "[[../02-MOC-Dai-So]]"
  - "[[tai lieu dai so]]"
  - "[[luy thua ma tran]]"
  - "[[rank cua ma tran]]"
  - "[[BT tong hop ma tran]]"
  - "[[tong hop bai giang/dai so 2006-2011]]"
source: obsidian/olpnotes/tong hop bai giang/bai giang dai so - KTQD.pdf
author: Tài liệu hướng dẫn đội tuyển OLP 2011-2012 - ĐH Kinh Tế Quốc Dân
---

# 📐 Bài Giảng Đại Số - ĐH Kinh Tế Quốc Dân (OLP 2011-2012)

> **Nguồn**: Tài liệu hướng dẫn đội tuyển OLP 2011-2012, ĐH Kinh Tế Quốc Dân
> **Nội dung**: Tính định thức, Lũy thừa ma trận, Hạng ma trận, Đa thức đối xứng, Các bài OLP
> **Mức độ**: Nâng cao - Chuyên sâu (chuẩn Olympic QG, IMC, ĐHSP)

---

## 📋 TỔNG QUAN CÁC CHỦ ĐỀ

| Chương | Chủ đề | Số trang (ước lượng) | Điểm trọng tâm |
|--------|--------|---------------------|----------------|
| **1** | **Tính định thức** | ~100 | Dạng tam giác, Phân tích tích, Đa thức đối xứng |
| **2** | **Lũy thừa ma trận & Giá trị riêng** | ~50 | Chéo hóa, Số phức, Jordan, Ứng dụng OLP |
| **3** | **Hạng ma trận** | ~30 | Sylvester, Rank-nullity, Ma trận khối |
| **4** | **Đa thức đối xứng & Newton** | ~20 | $s_k$, $p_k$, Vieta, Hệ phương trình |
| **5** | **Bài tập OLP thực tế** | ~30 | 2005, 2011, MOS, IMC |

---

## 🎯 CHƯƠNG 1: TÍNH ĐỊNH THỨC (Chuyên sâu)

### 1.1 Phương Pháp Đưa Về Dạng Tam Giác

**Kỹ thuật**: Biến đổi sơ cấp hàng/cột để tạo ma trận tam giác trên/dưới.
- Cộng cột $2,3,\dots,n+1$ vào cột $1$
- Rút gọn số chung cột $1$
- Trừ hàng $2,3,\dots,n$ cho hàng $1$ lần lượt
- Khai triển theo cột $1$

> **Ví dụ điển hình**: $\det\begin{pmatrix}1&1&\dots&1\\0&C_1^1&C_2^1&\dots\\ \vdots&\vdots&\ddots&\vdots\\0&C_n^1&\dots&C_n^n\end{pmatrix} = 1$

---

### 1.2 Các Định Thức Đặc Biệt (Phải thuộc lòng)

| Loại | Ma trận | Kết quả | Kỹ thuật |
|------|---------|---------|----------|
| **Vandermonde** | $\det(x_i^{j-1})$ | $\prod_{1\le i<j\le n}(x_j-x_i)$ | Phân tích/$x_j-x_i$ |
| **Cauchy** | $\det\left(\frac1{a_i+b_j}\right)$ | $\frac{\prod_{i<j}(a_j-a_i)(b_j-b_i)}{\prod_{i,j}(a_i+b_j)}$ | Nhân hàng/cột |
| **Circulant** | $\det(a_{j-i})$ | $\prod_{k=0}^{n-1}\sum_j a_j \omega^{kj}$ | Fourier matrix |
| **$\min(i,j)$** | $A_{ij} = \min(i,j)$ | $1$ | Hoán vị/tam giác |
| **$\max(i,j)$** | $A_{ij} = \max(i,j)$ | $(-1)^{n-1}(n-1)$ | Hoán vị |
| **Hankel/Toeplitz** | $A_{ij} = c_{i+j}$ | Đặc biệt | Đa thức đối xứng |
| **Gram** | $G_{ij} = \langle v_i,v_j \rangle$ | $\ge 0$ | $\det>0 \iff$ độc lập |
| **Rank-1 update** | $\det(I+uv^T)$ | $1+v^Tu$ | Sherman-Morrison |

---

### 1.3 Phân Tích Thành Tích Các Định Thức

**Kỹ thuật**: Ma trận $M = UV$ hoặc $M = U + V$ với $U,V$ có định thức dễ tính.

| Bài | Ma trận | Phân tích | Kết quả |
|-----|---------|-----------|---------|
| **14** | $\det(1+x_iy_j)$ | $M = J + X Y^T$ ($J$ toàn 1, $X$ đường chéo $x_i$, $Y$ đường chéo $y_j$) | $\prod(1+x_i)\cdot(1+\sum\frac{x_iy_i}{1+x_i})$ |
| **15** | $\det\cos(\alpha_i-\beta_j)$ | $\cos(\alpha-\beta) = \cos\alpha\cos\beta+\sin\alpha\sin\beta \Rightarrow M = CC^T+SS^T$ | Phân tích tích |
| **16** | $\det\cos(\alpha_i-\alpha_j)$ | Tương tự 15 với $\beta=\alpha$ | $\det = 0$ (nếu $n\ge 3$) |
| **17** | $\det\sin(\alpha_i+\alpha_j)$ | $\sin(\alpha+\beta) = \sin\alpha\cos\beta+\cos\alpha\sin\beta$ | Tương tự |
| **18** | $\det(1-a_ib_j^n)$ | Phân tích đa thức | Newton identities |

---

### 1.4 Đa Thức Đối Xứng & Newton Identities

> **Định nghĩa**: $s_k = \sum_{i=1}^n x_i^k$ (tổng lũy thừa), $p_k = e_k$ (đa thức đối xứng cơ bản).

**Công thức Newton**:
$$k e_k = \sum_{i=1}^k (-1)^{i-1} e_{k-i} s_i$$

**Ma trận Newton** (hệ tuyến tính):
$$\begin{pmatrix}
s_1 & 1 & 0 & \dots & 0 \\
s_2 & s_1 & 2 & \dots & 0 \\
\vdots & \vdots & \vdots & \ddots & \vdots \\
s_{k-1} & s_{k-2} & \dots & s_1 & k-1 \\
s_k & s_{k-1} & \dots & s_2 & s_1
\end{pmatrix}
\begin{pmatrix} e_1 \\ e_2 \\ \vdots \\ e_k \end{pmatrix}
= \begin{pmatrix} s_1 \\ s_2 \\ \vdots \\ s_k \end{pmatrix}$$

**Ứng dụng**: Tính $s_k$ từ $e_k$ hoặc ngược lại, giải hệ phương trình đối xứng.

---

## 🎯 CHƯƠNG 2: LŨY THỪA MA TRẬN & GIÁ TRỊ RIÊNG

### 2.1 Ví dụ 4 (OLP 2005) - Ma trận khối $M = \begin{pmatrix}2&1&0\\0&1&0\\0&0&2\end{pmatrix}$

**Trị riêng**: $\lambda_1=1$ (đơn), $\lambda_2=\lambda_3=2$ (bội 2)

**Vectơ riêng**:
- $\lambda=1$: $X_1 = (-1,1,0)^T$
- $\lambda=2$: $X_2 = (1,0,0)^T$, $X_3 = (0,0,1)^T$ (2 vectơ độc lập $\Rightarrow$ **CHÉO HÓA ĐƯỢC**)

**Ma trận chuyển đổi**: $P = \begin{pmatrix}-1&1&0\\1&0&0\\0&0&1\end{pmatrix}$, $P^{-1} = \begin{pmatrix}0&1&0\\1&1&0\\0&0&1\end{pmatrix}$

**Tính $M^n$**: $M^n = P \begin{pmatrix}1^n&0&0\\0&2^n&0\\0&0&2^n\end{pmatrix} P^{-1} = \begin{pmatrix}2^n&2^n-1&0\\0&1&0\\0&0&2^n\end{pmatrix}$

**Tính $S_n = \sum_{i,j} b_{ij}(n)$**:
$$S_n = 2^n + (2^n-1) + 1 + 2^n = 3\cdot 2^n \quad \text{(cho ví dụ này cần kiểm tra lại phép tính)}$$

> **Lưu ý**: Đây là bài OLP 2005 thực tế - phải thuộc lòng quy trình.

---

### 2.2 Ma Trận Với Số Phức (Quan trọng!)

**Kỹ thuật bắt buộc**: Chuyển sang dạng lượng giác Euler.
- $z = r(\cos\theta + i\sin\theta) = re^{i\theta}$
- $z^n = r^n(\cos n\theta + i\sin n\theta)$
- $\varepsilon = e^{2\pi i/n}$ là căn bậc $n$ của 1

**Ví dụ**: Ma trận quay $R(\theta) = \begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$, $R(\theta)^n = R(n\theta)$

---

### 2.3 Các Dạng Bài Toán Lũy Thừa Ma Trận

| Dạng | Kỹ thuật | Ví dụ OLP |
|------|----------|-----------|
| **Chéo hóa được** | $A = TDT^{-1}$, $A^n = TD^nT^{-1}$ | OLP 2005 (M trên) |
| **Khối Jordan** | $A = PJP^{-1}$, $J$ có $\lambda$ trên đường chéo, 1 trên đường chéo phụ | $J(\lambda,m)^n$ |
| **Cayley-Hamilton** | $A^2 - \operatorname{tr}A\cdot A + \det A\cdot I = O$ (cấp 2) | $A^{2006}$ nhanh |
| **Nilpotent** | $A^k=O \Rightarrow (E\pm A)^n$ bằng nhị thức Newton | $A^{2003}=O$ |
| **Idempotent** | $A^2=A \Rightarrow A^n=A$ | Chiếu |
| **Involution** | $A^2=I \Rightarrow A^{2k}=I, A^{2k+1}=A$ | Phản chiếu |

---

## 🎯 CHƯƠNG 3: HẠNG MA TRẬN (Sylvester & Ứng dụng)

### 3.1 Định Lý Cơ Bản

> **Định lý 1 (Sylvester - dạng yếu)**: $r(AB) \le \min(r(A), r(B))$

> **Định lý 2 (Sylvester - dạng mạnh)**: $r(A) + r(B) - n \le r(AB) \le \min(r(A), r(B))$ (với $A,B$ vuông cấp $n$)

> **Định lý 3 (Rank additivity)**: Nếu $A$ khả nghịch, $r(AB) = r(BA) = r(B)$

> **Định lý 4 (Kernel-Image)**: $r(A) + r(I-A) = n$ khi $A^2=A$ (idempotent)
> $r(A+I) + r(A-I) = n$ khi $A^2=I$ (involution)

---

### 3.2 Kỹ Thuật Chứng Minh Hạng

| Kỹ thuật | Cách làm | Ví dụ |
|----------|----------|-------|
| **Cùng kernel** | $\ker A = \ker B \Rightarrow r(A)=r(B)$ | $A^{2003}=O \Rightarrow r(A)=r(A+\dots+A^n)$ |
| **Block matrix** | $\begin{pmatrix}A&C\\O&B\end{pmatrix} \sim \begin{pmatrix}A&O\\C&B\end{pmatrix}$ | $r(A)+r(B)$ |
| **Nhân khả nghịch** | $B$ khả nghịch $\Rightarrow r(AB)=r(A)$ | Rút gọn bài toán |
| **Ma trận Gram** | $r(A^TA) = r(AA^T) = r(A)$ ($A$ thực) | Bất đẳng thức |
| **Định thức khác 0** | $\det M \neq 0 \Rightarrow r(M)=n$ | Xác định hạng tối đa |

---

### 3.3 Bài Tập OLP Hạng Ma Trận (Trong tài liệu)

| Bài | Đề bài | Kỹ thuật |
|-----|--------|----------|
| **Ví dụ 3** | $A^2=E \Rightarrow r(E+A)+r(E-A)=n$ | $r(X)+r(Y) \ge r(X+Y)$ + trực giao |
| **Bài 13** | $A^k=O \Rightarrow E\pm A, E\pm(A+\dots+A^p)$ không suy biến | $(E-A)(E+A+\dots+A^{k-1})=E$ |
| **Bài 14** | $A,B$ giao hoán, $A$ hoặc $B$ khả nghịch $\Rightarrow AB$ đồng dạng $BA$ | $BA = A^{-1}ABA$ |
| **Bài 15** | $AB, BA$ cùng tập trị riêng | $\det(AB-\lambda E) = \det(BA-\lambda E)$ |
| **Bài 16** | $AB-BA=A \Rightarrow A=O$ | $\operatorname{tr}(A)=0$, quy nạp $\operatorname{tr}(A^k)=0$ |
| **Bài 17** | $A$ phần tử chẵn $\Rightarrow$ không có trị riêng lẻ | $\chi_A(x)$ hệ số chẵn, nghiệm nguyên $\Rightarrow$ chẵn |

---

## 🎯 CHƯƠNG 4: PHƯƠNG TRÌNH MA TRẬN & BÀI TOÁN NÂNG CAO

### 4.1 Phương Trình $X^2 = A$

**Kỹ thuật**: Chéo hóa $A = TDT^{-1}$ (cần $A$ có trị riêng $\ge 0$), thì $X = T\sqrt{D}T^{-1}$.

**Bài tập**: $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$, tìm mọi $X$: $X^2=A$.

---

### 4.2 Ma Trận Vô Hướng & Hạng 1

> $A = \lambda J$ (vô hướng) hoặc $A = uv^T$ (hạng 1).

**Tính chất**:
- $A^2 = \operatorname{tr}(A)A$
- $\det(E+A) = 1+\operatorname{tr}(A)$
- $(E+A)^{-1} = E - \frac{A}{1+\operatorname{tr}(A)}$ (nếu $\operatorname{tr}(A)\neq-1$)

---

### 4.3 Bài 26-27: Ma Trận Circulant & Permutation

**Circulant**: $A_{ij} = c_{(j-i)\bmod n}$.
- Trị riêng: $\lambda_k = \sum_{j=1}^n c_j \varepsilon^{(j-1)k}$, $\varepsilon = e^{2\pi i/n}$
- $\det A = \prod_{k=0}^{n-1}\lambda_k$

**Permutation (cyclic shift)**: $A_{i,i+1}=1, A_{n,1}=1$, còn lại $0$.
- Trị riêng: $\varepsilon^k$ ($k=0,\dots,n-1$)
- $A^n = I$

---

## 🎯 CHƯƠNG 5: CÁC BÀI OLP THỰC TẾ (TỪ TÀI LIỆU)

### OLP 2005 (Bài 4) - Đã phân tích ở Chương 2
Ma trận $M = \begin{pmatrix}2&1&0\\0&1&0\\0&0&2\end{pmatrix}$, tính $S_n = \sum b_{ij}(n)$.

### MOS 1999
Cho $f(x)=x^{1999}+x^2-1$, $C$ ma trận $4\times4$ cho trước. Tính $\det f(C)$.
- $C$ tam giác dưới $\Rightarrow$ trị riêng là đường chéo: $4, 3, -1, 2$
- $\det f(C) = f(4)f(3)f(-1)f(2) = (4^{1999}+15)(3^{1999}+8)(-1)(2^{1999}+3)$

### OLP 2011 (Đội tuyển ĐH Kinh Tế Quốc Dân)
Các bài về:
- Ma trận giao hoán, Nilpotent
- Chéo hóa số phức
- Hạng ma trận
- Định thức đặc biệt

### Bài 13 (Ngoài danh sách): $A^k=O$ CMR các ma trận không suy biến
- $E \pm A$ (nilpotent $\Rightarrow (E-A)(E+A+\dots+A^{k-1})=E$)
- $E \pm (A+A^2+\dots+A^p)$ (tương tự, dùng $A^k=O$)

---

## 🔑 TÓM TẮT KỸ THUẬT "MUST-KNOW" TỪ FILE NÀY

### 1. Định Thức - Top 10 Công Thức
| # | Loại | Công thức/Kỹ thuật |
|---|------|-------------------|
| 1 | **Vandermonde** | $\prod_{i<j}(x_j-x_i)$ |
| 2 | **Cauchy** | $\frac{\prod(a_j-a_i)(b_j-b_i)}{\prod(a_i+b_j)}$ |
| 3 | **Circulant** | $\prod_k \sum c_j \omega^{kj}$ |
| 4 | **$\min(i,j)$** | $1$ (hoán vị) |
| 5 | **Rank-1 update** | $\det(I+uv^T) = 1+v^Tu$ |
| 6 | **Phân tích $J+XY^T$** | Sherman-Morrison-Woodbury |
| 7 | **Cosine matrix** | $\det(\cos(\alpha_i-\beta_j)) = 0$ ($n\ge 3$) |
| 8 | **Newton identities** | $k e_k = \sum (-1)^{i-1} e_{k-i} s_i$ |
| 9 | **Tam giác khối** | $\det\begin{pmatrix}A&B\\0&D\end{pmatrix} = \det A \det D$ |
| 10 | **Schur complement** | $\det\begin{pmatrix}A&B\\C&D\end{pmatrix} = \det A \det(D-CA^{-1}B)$ |

---

### 2. Lũy Thừa Ma Trận - 7 Phương Pháp
| # | Phương pháp | Khi dùng |
|---|-------------|----------|
| 1 | **Trực tiếp** | Đường chéo, tam giác, khối, quay |
| 2 | **Quy nạp** | Nhận diện quy luật $A^2,A^3,A^4$ |
| 3 | **Newton** | $A = \lambda I + N$, $N$ nilpotent/idempotent |
| 4 | **Chéo hóa** | Có $n$ vectơ riêng độc lập |
| 5 | **Cayley-Hamilton + Taylor** | KHÔNG chéo hóa được (trị riêng bội) |
| 6 | **Công thức cấp 2** | Biết 2 trị riêng $\lambda_{1,2}$ |
| 7 | **Lượng giác/Jordan** | Ma trận đặc biệt (quay, circulant, Jordan) |

---

### 3. Hạng Ma Trận - Bất Đẳng Thức Cốt Lõi
| Bất đẳng thức | Điều kiện | Ghi chú |
|---------------|-----------|---------|
| $r(AB) \le \min(r(A), r(B))$ | Luôn đúng | Dạng yếu |
| $r(A) + r(B) - n \le r(AB)$ | $A,B$ vuông $n$ | Dạng mạnh (Sylvester) |
| $r(A) = r(AB)$ | $B$ khả nghịch | Giữ hạng |
| $r(A^T A) = r(A)$ | $A$ thực | Ma trận Gram |
| $r(A) + r(I-A) = n$ | $A^2=A$ | Idempotent |
| $r(A+I) + r(A-I) = n$ | $A^2=I$ | Involution |

---

### 4. Số Phức Trong Đại Số
| Kỹ thuật | Công thức | Ứng dụng |
|----------|-----------|----------|
| **Euler** | $e^{i\theta} = \cos\theta + i\sin\theta$ | Lũy thừa, trị riêng phức |
| **Căn đơn vị** | $\varepsilon = e^{2\pi i/n}$, $\varepsilon^n=1$ | Circulant, Fourier |
| **Trị riêng phức** | Luôn đi cặp $\lambda, \bar{\lambda}$ (ma trận thực) | $\det A > 0$ nếu không trị riêng thực |
| **Dạng lượng giác** | $re^{i\theta} \to r^n e^{in\theta}$ | Ma trận quay $R(\theta)^n = R(n\theta)$ |

---

## 🔗 LIÊN KẾT CHÉO

| MOC / Note | Nội dung liên quan |
|------------|-------------------|
| [[../02-MOC-Dai-So]] | MOC Đại số tổng quát |
| [[tai lieu dai so]] | Lý thuyết + Bài tập Đại số |
| [[luy thua ma tran]] | 7 phương pháp tính $A^n$ |
| [[rank cua ma tran]] | Hạng ma trận chuyên sâu |
| [[BT tong hop ma tran]] | 200+ bài tập ma trận |
| [[tong hop bai giang/dai so 2006-2011]] | 6 đề thi OLP Đại số |
| [[bai giang ve ma tran]] | Bài giảng ma trận khác |
| [[../Templates/Formula-Cheatsheet-Template]] | Mẫu cheatsheet Đại số |

---

## 📝 GHI CHÚ CÁ NHÂN (Điền khi ôn)

```
• SỐ TRANG PDF: ~9000 dòng text (rất dày, bao gồm nhiều bài tập)
  - Đã tóm tắt các kỹ thuật cốt lõi, không ghi hết tất cả bài tập

• TOP 10 KỸ THUẬT XUẤT HIỆU NHIỀU NHẤT TRONG FILE NÀY:
  1. Đưa định thức về tam giác / Phân tích tích (Chương 1)
  2. Đa thức đối xứng & Newton identities (Chương 1)
  3. Chéo hóa ma trận với số phức (Chương 2 - OLP 2005)
  4. Sylvester rank inequalities (Chương 3)
  5. Ma trận hạng 1 ($A=uv^T$) properties (Chương 4)
  6. Circulant / Permutation matrices (Chương 4)
  7. $A^k=O \Rightarrow E\pm A$ không suy biến (Bài 13)
  8. $AB-BA=A \Rightarrow A=O$ (Bài 16)
  9. $A$ phần tử chẵn $\Rightarrow$ không trị riêng lẻ (Bài 17)
  10. $f(C)$ với $C$ tam giác $\Rightarrow$ trị riêng là đường chéo (MOS 1999)

• CÁM BẪY THƯỜNG GẶP (TỪ CÁC BÀI OLP TRONG FILE):
  - OLP 2005: Ma trận $M$ trị riêng 2 bội 2 NHƯNG có 2 vectơ riêng $\Rightarrow$ CHÉO HÓA ĐƯỢC (không phải Jordan!)
  - Số phức: LUÔN chuyển về dạng lượng giác Euler khi tính lũy thừa
  - Hạng: $r(A)+r(B)-n$ CÓ THỂ ÂM $\Rightarrow$ lấy max với 0
  - Định thức $\cos(\alpha_i-\alpha_j)$: bằng 0 khi $n\ge 3$ (hạng $\le 2$)
  - Newton identities: $s_k$ tính đệ quy từ $e_k$, ngược cũng được

• CÔNG THỨC PHẢI THUỘC LÒNG (TỪ FILE NÀY):
  - Vandermonde, Cauchy, Circulant determinant
  - $A^2 - \operatorname{tr}(A)A + \det(A)I = O$ (cấp 2)
  - $r(AB) \ge r(A) + r(B) - n$
  - $r(A) + r(I-A) = n$ ($A^2=A$)
  - $r(A+I) + r(A-I) = n$ ($A^2=I$)
  - $\det(E+uv^T) = 1+v^Tu$
  - $(E+uv^T)^{-1} = E - \frac{uv^T}{1+v^Tu}$
  - Trị riêng circulant: $\lambda_k = \sum c_j \varepsilon^{(j-1)k}$
  - Newton: $k e_k = \sum_{i=1}^k (-1)^{i-1} e_{k-i} s_i$

• BÀI "MUST-DO" TRƯỚC KHI THI (từ file này):
  1. OLP 2005 Bài 4: $M = \begin{pmatrix}2&1&0\\0&1&0\\0&0&2\end{pmatrix}^n$ (Chéo hóa số phức!)
  2. MOS 1999: $\det f(C)$ với $C$ tam giác, $f(x)=x^{1999}+x^2-1$
  3. Chương 1: Tính định thức Vandermonde, Cauchy, Circulant, $\min(i,j)$
  4. Chương 1: Phân tích $\det(1+x_iy_j)$, $\det\cos(\alpha_i-\beta_j)$
  5. Chương 3: $A^2=E \Rightarrow r(E+A)+r(E-A)=n$
  6. Chương 3: $A^k=O \Rightarrow E\pm A, E\pm(A+\dots+A^p)$ khả nghịch
  7. Chương 4: Ma trận circulant & permutation eigenvalues
  8. Bài 16: $AB-BA=A \Rightarrow A=O$ (trace + nilpotent)
  9. Bài 17: Ma trận số nguyên chẵn không có trị riêng lẻ
  10. Các dạng Newton identities / đa thức đối xứng

• THỜI GIAN ƯỚC LƯỢNG: 2 tuần (học chậm, làm bài tập), 3-4 ngày (ôn tập nhanh)
```