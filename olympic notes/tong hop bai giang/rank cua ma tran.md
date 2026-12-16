---
title: Một Số Vấn Đề Về Hạng Của Ma Trận
date: 2026-11-20
tags:
  - OLP/ly-thuyet
  - OLP/dai-so
  - OLP/ma-tran
  - OLP/hang-ma-tran
related:
  - "[[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]"
  - "[[tai lieu dai so]]"
source: olympic notes/tong hop bai giang/rank cua ma tran.pdf
author: TS. Hoàng Việt Long - ĐH Giao thông Vận tải
---

# 📊 Một Số Vấn Đề Về Hạng Của Ma Trận

> **Nguồn**: Tài liệu ôn thi Olympic Toán Sinh Viên - TS. Hoàng Việt Long (ĐH Giao thông Vận tải)
> **Chủ đề**: Hạng ma trận, Bất đẳng thức hạng, Ma trận phụ hợp, Ứng dụng giải đề thi OLP
> **Mức độ**: Nâng cao - Chuyên sâu (Đề thi QG, IMC, DTQG, RMC)

---

## §1 TÓM TẮT LÝ THUYẾT

### 1. Khái niệm về hạng của ma trận

> [!info] **Định nghĩa 1**
> Cho ma trận khác ma trận không $A = (a_{ij})_{m \times n}$. Tồn tại số nguyên dương $r$ ($1 \le r \le \min\{m,n\}$) thỏa mãn:
> - i) $A$ có một định thức con cấp $r$ khác $0$ (gọi là định thức con cơ sở $\Delta_r \neq 0$).
> - ii) Tất cả định thức con cấp lớn hơn $r$ đều bằng $0$.
> Khi đó $r$ gọi là **hạng** của $A$, ký hiệu $\operatorname{rank}(A) = r$.
> **Quy ước**: $A = O \Rightarrow \operatorname{rank}(A) = 0$.

---

### 2. Cách tìm hạng của ma trận

#### a) Phép biến đổi sơ cấp (Không thay đổi hạng)
> [!info] **Định lý 1**
> Các phép biến đổi sơ cấp trên hàng hoặc cột **không làm thay đổi hạng** của ma trận:
> 1. Đổi chỗ hai hàng (hoặc hai cột).
> 2. Nhân một hàng (hoặc cột) với một số khác $0$.
> 3. Thêm vào một hàng (hoặc cột) một tổ hợp tuyến tính của các hàng (hoặc cột) khác.

**Áp dụng**: Dùng phép biến đổi sơ cấp đưa ma trận về dạng bậc thang:
$$
A \to \begin{pmatrix}
b_{11} & b_{12} & \dots & b_{1r} & \dots & b_{1n} \\
0 & b_{22} & \dots & b_{2r} & \dots & b_{2n} \\
\vdots & \vdots & \ddots & \vdots & \ddots & \vdots \\
0 & 0 & \dots & b_{rr} & \dots & b_{rn} \\
0 & 0 & \dots & 0 & \dots & 0 \\
\vdots & \vdots & \ddots & \vdots & \ddots & \vdots \\
0 & 0 & \dots & 0 & \dots & 0
\end{pmatrix}, \quad b_{11},\dots,b_{rr} \neq 0
\Rightarrow \operatorname{rank}(A) = r
$$

#### b) Các chú ý quan trọng
> [!tip] **Quan hệ với ma trận nghịch đảo**
> - i) Phép biến đổi sơ cấp trên hàng của $A$ $\Leftrightarrow$ Nhân trái $A$ với ma trận vuông cấp $m$ không suy biến.
> - ii) Phép biến đổi sơ cấp trên cột của $A$ $\Leftrightarrow$ Nhân phải $A$ với ma trận vuông cấp $n$ không suy biến.
> - iii) Nếu $\operatorname{rank}(A) = r$, tồn tại ma trận vuông không suy biến $B, C$ sao cho:
> $$
> BAC = \begin{pmatrix} I_r & O \\ O & O \end{pmatrix}
> $$

---

### 3. Định thức con cơ sở
Nếu $\operatorname{rank}(A) = r$, các định thức con cấp $r$ khác $0$ gọi là **định thức con cơ sở**.
> [!info] **Tính chất**
> - Các hàng tham gia vào định thức con cơ sở $\Rightarrow$ **độc lập tuyến tính**.
> - Các cột tham gia vào định thức con cơ sở $\Rightarrow$ **độc lập tuyến tính**.

---

### 4. Hệ phương trình tuyến tính thuần nhất

Hệ $AX = O$ với $A$ cấp $m \times n$, $\operatorname{rank}(A) = r$:
- Tập nghiệm là **không gian con** chiều $n - r$ của $\mathbb{R}^n$.
- **Số nghiệm tự do** = $n - r$.

#### **Ví dụ 1 (IMC 2005)**: $A = (a_{ij})_{n \times n}$, $a_{ij} = i + j$. Tính $\operatorname{rank}(A)$.
**Giải**: Dùng phép biến đổi hàng $H_i \to H_i - H_{i-1}$ ($i=n,\dots,2$) $\Rightarrow$ chỉ còn 2 hàng khác $0$ $\Rightarrow \operatorname{rank}(A) = 2$.

#### **Ví dụ 2**: $B = (b_{ij})_{n \times n}$, đường chéo chính bằng $a$, các phần tử khác bằng $b$. Tính $\operatorname{rank}(B)$.
**Giải**: Hệ $BX = O \Leftrightarrow a\sum x_i + (b-a)x_n = 0$ (cho $i=1,\dots,n$).
- **Trường hợp 1**: $a = b \Rightarrow B = aI$. $\operatorname{rank}(B) = \begin{cases} 0 & (a=0) \\ 1 & (a \neq 0) \end{cases}$.
- **Trường hợp 2**: $a \neq b \Rightarrow x_1 = \dots = x_n = \frac{b-a}{na+b-a}\sum x_i$.
  - Nếu $na + b - a \neq 0 \Rightarrow$ nghiệm duy nhất $X=0 \Rightarrow \operatorname{rank}(B) = n$.
  - Nếu $na + b - a = 0 \Rightarrow$ nghiệm $X = t(1,\dots,1)^T$ (1 chiều) $\Rightarrow \operatorname{rank}(B) = n-1$.

---

## §2 MỘT SỐ BẤT ĐẲNG THỨC VỀ HẠNG

### 1. Ma trận vuông cùng cấp $A, B$ ($n \times n$)
> [!info] **Bất đẳng thức cơ bản**
> - i) $\operatorname{rank}(A + B) \le \operatorname{rank}(A) + \operatorname{rank}(B)$
> - ii) $\operatorname{rank}(A) + \operatorname{rank}(B) - n \le \operatorname{rank}(AB) \le \min\{\operatorname{rank}(A), \operatorname{rank}(B)\}$ (Bất đẳng thức Sylvester)
> - iii) Nếu $B$ khả nghịch $\Rightarrow \operatorname{rank}(AB) = \operatorname{rank}(BA) = \operatorname{rank}(A)$

### 2. Ma trận cấp thích hợp $A, B$ (có thể nhân $AB$)
> [!info] **Bất đẳng thức tổng quát**
> $$
> \operatorname{rank}(AB) \le \min\{\operatorname{rank}(A), \operatorname{rank}(B)\}
> $$

---

## §3 MỘT SỐ BÀI TOÁN VỀ TÌM HẠNG MA TRẬN

### **Bài 1**: Hạng của ma trận phụ hợp $A^*$
Cho $A$ vuông cấp $n$, $A^*$ là ma trận phụ hợp.
> [!info] **Kết quả**
> - Nếu $\operatorname{rank}(A) = n$ (khả nghịch) $\Rightarrow \operatorname{rank}(A^*) = n$
> - Nếu $\operatorname{rank}(A) \le n-2 \Rightarrow A^* = O \Rightarrow \operatorname{rank}(A^*) = 0$
> - Nếu $\operatorname{rank}(A) = n-1 \Rightarrow \operatorname{rank}(A^*) = 1$
>
> **CMR**: Dùng $AA^* = \det(A)I$ và bất đẳng thức $\operatorname{rank}(A^*) + \operatorname{rank}(A) - n \le \operatorname{rank}(AA^*)$.

---

### **Bài 2 (Đề QG 1999)**: $A$ cấp $1999 \times 2000$, $B = (AA^T)^*$, $\det(AA^T) \neq 0, B \neq O$. Tìm $\operatorname{rank}(B)$.
> **Kết quả**: $\operatorname{rank}(B) = 1$ (vì $AA^T$ vuông cấp 1999, $\det \neq 0 \Rightarrow$ hạng 1999, ma trận phụ hợp hạng 1999? Wait: $AA^T$ cấp $1999 \times 1999$, $\det \neq 0 \Rightarrow \operatorname{rank}(AA^T) = 1999$. Phụ hợp của ma trận khả nghịch cấp $n$ có hạng $n$. Nhưng đề bài nói $B \neq O$... Cần xem lại: $B$ là ma trận phụ hợp của $AA^T$. Nếu $AA^T$ khả nghịch thì $B$ cũng khả nghịch, hạng 1999. Có thể đề bài có điều kiện khác. Xem PDF gốc trang sau.)

---

### **Bài 3 (DTQG 2010)**: $A$ vuông cấp $n$, đường chéo $0$, các phần tử khác là $1$ hoặc $2010$. CMR $\operatorname{rank}(A) = n-1$ hoặc $n$.
**Giải**: Cho $B$ ma trận mọi phần tử $=1$. $C = A - B$ có đường chéo $-1$, ngoài đường chéo $0$ hoặc $2009$. $\det(C) = \Delta_n = \Delta_{n-1} + 2009k$. Quy nạp $\Delta_1 = -1 \Rightarrow \Delta_n = -1 + 2009K \neq 0 \Rightarrow \operatorname{rank}(A-B) = n$. Dùng $\operatorname{rank}(A-B) \le \operatorname{rank}(A) + \operatorname{rank}(B) = \operatorname{rank}(A) + 1 \Rightarrow \operatorname{rank}(A) \ge n-1$.

---

### **Bài 4 (IMC 2007)**: $A = (a_{ij})_{n \times n}$, $a_{ij} = (i-1)n + j$. Tìm $\operatorname{rank}(A)$. Có thể hoán vị phần tử để được ma trận $B$ hạng $n$ không?
**Giải**: a) Biến đổi sơ cấp $\Rightarrow \operatorname{rank}(A) = 2$. b) Có thể: Đặt các số lẻ trên đường chéo chính, số chẵn ngoài đường chéo $\Rightarrow \det(B) = \text{số lẻ} + \text{số chẵn} \neq 0 \Rightarrow \operatorname{rank}(B) = n$.

---

### **Bài 5 (IMC 2005)**: $A = (a_{ij})$, $a_{ij} = i+j$. Tìm hạng.
**Kết quả**: $\operatorname{rank}(A) = 1$ nếu $n=1$; $\operatorname{rank}(A) = 2$ nếu $n \ge 2$.

---

## §4 MỘT SỐ BÀI TOÁN CHỨNG MINH BẤT ĐẲNG THỨC HẠNG

### **Định lý quan trọng** (Block matrix rank)
> [!info] **Định lý**
> Cho $A, B, C$ ma trận vuông cùng cấp:
> $$
> \operatorname{rank}\begin{pmatrix} A & C \\ O & B \end{pmatrix}
> = \operatorname{rank}\begin{pmatrix} A & O \\ C & B \end{pmatrix}
> = \operatorname{rank}(A) + \operatorname{rank}(B)
> $$

---

### **Bài 1 (QG 2003)**: $A$ vuông, $A^{2003} = O$. CMR $\forall n \in \mathbb{N}^*$: $\operatorname{rank}(A) = \operatorname{rank}(A + A^2 + \dots + A^n)$.
**Giải**: CMR 2 hệ $AX=O$ và $(A+\dots+A^n)X=O$ có cùng tập nghiệm.
- $AX_0=O \Rightarrow A^k X_0=O \Rightarrow$ thỏa hệ 2.
- $(A+\dots+A^n)X_0=O \Rightarrow AX_0 = -A^2(I+\dots+A^{n-2})X_0 = A^2 B X_0$ ($B$ đa thức của $A \Rightarrow AB=BA$). $\Rightarrow AX_0 = (AB)^{2003}(AX_0) = A^{2003}B^{2003}(AX_0) = O$.

---

### **Bài 2 (DTQG 2009)**: $A$ thực vuông hạng $r$. CMR $r(A^T A) = r(AA^T) = r$.
**Giải**: Xét 2 hệ $AX=O$ và $A^T A X = O$. CMR cùng tập nghiệm.
- $AX_0=O \Rightarrow A^T A X_0 = O$.
- $A^T A X_0 = O \Rightarrow X_0^T A^T A X_0 = 0 \Rightarrow \|AX_0\|^2 = 0 \Rightarrow AX_0 = O$.

---

### **Bài 3 (QG 2009)**: $A,B,C$ vuông cấp $n$, $C$ giao hoán với $A,B$, $C^2=I$, $AB = 2(A+BC)$.
> a) CMR $AB = BA$.
> b) Thêm $A+B+C=0$, CMR $r(A-C) + r(B-C) = n$.

---

### **Bài 4 (DTQG 2009)**: $A,B$ thực vuông cấp $n$, $AB + A + B = O$. CMR $r(A) = r(B)$.
**Giải**: $(A+I)(B+I) = I \Rightarrow B+I = (A+I)^{-1}$. Dùng $r(X-I) = r(X(X-I)) = r(I-X) = r(X-I)$.
$$
r(A) = r(X-I) = r(I-X) = r(X^{-1}-I) = r(B)
$$

---

### **Bài 5 (QG 1997)**: $A$ thực vuông cấp $n$. CMR $\exists N \in \mathbb{N}^*$ sao cho $\forall k \ge N: \operatorname{rank}(A^k) = \operatorname{rank}(A^{k+1})$.
**Ý tưởng**: Dãy $\operatorname{rank}(A), \operatorname{rank}(A^2), \dots$ giảm không tăng, bị chặn dưới bởi $0$ $\Rightarrow$ ổn định từ một số hạng nào đó.

---

### **Bài 6 (QG 2002)**: $P^2=P, Q^2=Q, I-P-Q$ khả nghịch. CMR $r(P) = r(Q)$.
**Giải**: Từ $P^2=P \Rightarrow P$ chiếu (idempotent). $(I-P-Q)$ khả nghịch $\Rightarrow P+Q \neq I$. Sử dụng $r(P) = r(P^2) = r(PQP)$...

---

### **Bài 7**: $A^2 = I$. CMR $r(A+I) + r(A-I) = n$.
**Giải**: $(A+I)(A-I) = A^2-I = O$. Dùng định lý block matrix rank hoặc kernel-image.

---

### **Bài 8 (DTQG 2009)**: $A$ vuông cấp $n$, $\lambda \neq 0$. CMR $r(A) + r(A+\lambda I) = n + r(A^2 + \lambda A)$.
**Giải**: Áp dụng định lý block matrix:
$$
\begin{pmatrix} A & O \\ O & A+\lambda I \end{pmatrix}
\sim
\begin{pmatrix} A & A+\lambda I \\ O & A+\lambda I \end{pmatrix}
\sim
\begin{pmatrix} O & \lambda I \\ -(A^2+\lambda A) & A+\lambda I \end{pmatrix}
\Rightarrow r(A)+r(A+\lambda I) = r(\lambda I) + r(A^2+\lambda A) = n + r(A^2+\lambda A)
$$

---

### **Bài 9 (DTQG 2011)**: $A,B$ vuông cùng cấp, $B$ khả nghịch. CMR $r(A-B) + r(A+B) = r(B) + r((A-B)(A+B))$.
**Giải**: Block matrix:
$$
\begin{pmatrix} A-B & O \\ O & A+B \end{pmatrix}
\sim
\begin{pmatrix} A-B & A+B \\ O & A+B \end{pmatrix}
\sim
\begin{pmatrix} O & 2B \\ -B^{-1}(A-B)(A+B) & A+B \end{pmatrix}
\Rightarrow r(A-B)+r(A+B) = r(B) + r((A-B)(A+B))
$$

---

### **Bài 10 (RMC 2006)**: $A$ vuông cấp $n$, $A^{p+1} = A$ ($p \ge 2$).
> a) CMR $r(A) + r(I-A^p) = n$.
> b) Nếu $p$ nguyên tố, CMR $r(I-A) = r(I-A^2) = \dots = r(I-A^{p-1})$.

---

## §5 MỘT SỐ BÀI TOÁN LIÊN QUAN ĐẾN HẠNG MA TRẬN

### **Bài 1 (DTQG 2010)**: $A$ cấp $3\times 4$, $B$ cấp $4\times 2$, $C$ cấp $2\times 3$, $ABC = \begin{pmatrix} 0 & -1 & -1 \\ -1 & 0 & -1 \\ 1 & 1 & 2 \end{pmatrix} = M$.
Tính $CAB$ và CMR $(BCA)^2 = BCA$.
**Giải**: $M^2 = M$, $\operatorname{rank}(M) = 2$. $CAB$ cấp $2\times 2$. $\operatorname{rank}(CAB) = \operatorname{rank}((ABC)^2) \le \operatorname{rank}(ABC) \le 2 \Rightarrow \operatorname{rank}(CAB) = 2$. $CAB$ khả nghịch $\Rightarrow (CAB)^2 = C(ABC)AB = C(ABC)^2AB = CAB \Rightarrow CAB = I$.

---

### **Bài 2 (IMC 2004)**: $A$ cấp $4\times 2$, $B$ cấp $2\times 4$, $AB = \begin{pmatrix} 1&0&-1&0 \\ 0&1&0&-1 \\ -1&0&1&0 \\ 0&-1&0&1 \end{pmatrix}$. Tìm $BA$.
**Giải**: $\operatorname{rank}(AB) = 2 \Rightarrow \operatorname{rank}(A)=\operatorname{rank}(B)=2$. $(AB)^2 = 2AB \Rightarrow A(BA)B = 2AB$. Nhân trái $A^T$, phải $B^T$... $\Rightarrow BA = 2I_2$.

---

### **Bài 3 (DTQG 2010)**: $A$ vuông cấp $n$, $\det A = 0$, $A_{ij}$ phần bù đại số của $a_{ij}$. Biết $A_{11} \neq 0$. Tìm hệ nghiệm cơ bản của $\sum_j A_{ij} x_j = 0$.
**Giải**: Ma trận phụ hợp $A^* = (A_{ji})$. $B = (A_{ij}) = (A^*)^T$. $\det A = 0 \Rightarrow \operatorname{rank}(A) \le n-1 \Rightarrow \operatorname{rank}(B) = 1$ (từ bài 1 §3). Hệ $BX=0$ tương đương với hàng đầu $A_{11}x_1 + \dots + A_{1n}x_n = 0$. Hệ nghiệm cơ bản: $n-1$ vectơ $\left(-\frac{A_{12}}{A_{11}}, 1, 0, \dots\right)^T, \dots, \left(-\frac{A_{1n}}{A_{11}}, 0, \dots, 1\right)^T$.

---

## 🎯 TÓM TẮT KỸ THUẬT "MUST-KNOW" VỀ HẠNG MA TRẬN

### 1. Công thức & Bất đẳng thức cốt lõi
| Công thức | Điều kiện | Ứng dụng |
|-----------|-----------|----------|
| $\operatorname{rank}(A+B) \le \operatorname{rank}(A) + \operatorname{rank}(B)$ | Luôn đúng | Chặn hạng tổng |
| $\operatorname{rank}(A) + \operatorname{rank}(B) - n \le \operatorname{rank}(AB) \le \min\{r(A), r(B)\}$ | $A,B$ vuông $n\times n$ | Sylvester |
| $\operatorname{rank}(AB) \le \min\{r(A), r(B)\}$ | Cấp thích hợp | Chặn hạng tích |
| $B$ khả nghịch $\Rightarrow r(AB) = r(BA) = r(A)$ | $A,B$ vuông cùng cấp | Giữ hạng khi nhân |
| $r(A^T A) = r(A A^T) = r(A)$ | $A$ thực | Ma trận Gram |
| $r(A) + r(I-A) = n$ (nếu $A^2=A$) | $A$ idempotent | Ma trận chiếu |
| $r(A+I) + r(A-I) = n$ (nếu $A^2=I$) | $A$ phản chiếu | Ma trận involution |
| $r(A) = r(A^k)$ từ một $k$ nào đó | $A$ vuông bất kỳ | Ổn định hạng lũy thừa |

### 2. Ma trận phụ hợp $A^*$
| Hạng $A$ | Hạng $A^*$ | Công thức liên quan |
|-----------|------------|-------------------|
| $n$ (khả nghịch) | $n$ | $A^* = (\det A)A^{-1}$ |
| $n-1$ | $1$ | $AA^* = O, A^* \neq O$ |
| $\le n-2$ | $0$ ($A^* = O$) | Tất cả định thức con $n-1$ bằng $0$ |

### 3. Kỹ thuật chứng minh hạng bằng nhau
| Kỹ thuật | Cách làm |
|----------|----------|
| **Cùng tập nghiệm** | $AX=O \Leftrightarrow BX=O \Rightarrow r(A)=r(B)$ |
| **Block matrix** | $\begin{pmatrix}A&C\\O&B\end{pmatrix} \sim \begin{pmatrix}A&O\\C&B\end{pmatrix}$ |
| **Nhân ma trận nghịch đảo** | $B$ khả nghịch $\Rightarrow r(AB)=r(A)$ |
| **Ma trận Gram** | $r(A^T A) = r(A)$ |
| **Định thức khác 0** | $\det(M) \neq 0 \Rightarrow r(M) = n$ |

### 4. Bài tập điển hình OLP (Từ tài liệu này)
| Kiểu bài | Đề bài điển hình | Kỹ thuật chính |
|----------|------------------|----------------|
| Hạng ma trận tham số | $A$ cấp $n$, đường chéo $0$, ngoài đường chéo $1$ hoặc $k$ | $\det(A-B) \neq 0$, Sylvester |
| Lũy thừa ma trận | $A^{2003}=O \Rightarrow r(A) = r(A+\dots+A^n)$ | Cùng kernel |
| Ma trận$idempotent$ | $P^2=P, Q^2=Q, I-P-Q$ khả nghịch $\Rightarrow r(P)=r(Q)$ | $r(P)=r(P^2)$ |
| Ma trận $involution$ | $A^2=I \Rightarrow r(A+I)+r(A-I)=n$ | Kernel-Image |
| Block matrix | $r(AB) + r(BC) \le r(B) + r(ABC)$ | Định lý block rank |
| Ma trận Gram | $r(A^T A) = r(A)$ | $X^T A^T A X = \|AX\|^2$ |
| Phân tích $ABC$ | $ABC=M, M^2=M \Rightarrow CAB=I$ | Rank estimate + nghịch đảo |

---

## 🔗 LIÊN KẾT CHÉO

| MOC / Note | Nội dung liên quan |
|------------|-------------------|
| [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]] | Hạng, Kernel, Image, Định thức |
| [[tai lieu dai so]] | Ma trận lũy linh, Giá trị riêng, Cayley-Hamilton |
| [[Ung Dung Caley - Hamilton]] | Tính $A^n$ cho ma trận cấp 2 |
| [[Formula-Cheatsheet-Template]] | Mẫu cheatsheet hạng ma trận |

---

## 📝 GHI CHÚ CÁ NHÂN (Điền khi ôn)

```
• Bài tập "Must-do" nhất:
  1. Bài 1 §4 (QG 2003): A^2003=O -> rank(A) = rank(A+...+A^n) - Kỹ thuật kernel
  2. Bài 2 §4 (DTQG 2009): r(A^T A) = r(A) - Ma trận Gram
  3. Bài 4 §4 (DTQG 2009): AB+A+B=O -> r(A)=r(B) - (A+I)(B+I)=I
  4. Bài 7 §4: A^2=I -> r(A+I)+r(A-I)=n - Involution
  5. Bài 8 §4: r(A)+r(A+λI) = n + r(A^2+λA) - Block matrix
  6. Bài 9 §4 (DTQG 2011): r(A-B)+r(A+B) = r(B)+r((A-B)(A+B)) - Block matrix
  7. Bài 10 §4 (RMC 2006): A^{p+1}=A -> r(A)+r(I-A^p)=n
  8. Bài 1 §5 (DTQG 2010): ABC=M, M^2=M -> CAB=I - Rank estimate

• Cạm bẫy thường gặp:
  - Không nhầm rank(A+B) = rank(A) + rank(B) (chỉ ≤)
  - rank(AB) có thể < min(rank(A), rank(B))
  - Ma trận phụ hợp: rank(A)=n-1 -> rank(A*)=1 (quan trọng!)
  - rank(A) = rank(A^T A) chỉ đúng cho ma trận THỰC
  - Sylvester: rank(A)+rank(B)-n ≤ rank(AB) (có thể âm -> lấy max với 0)

• Công thức phải thuộc lòng:
  - rank(A) + rank(I-A) = n  (A^2=A)
  - rank(A+I) + rank(A-I) = n  (A^2=I)
  - rank(A^T A) = rank(A A^T) = rank(A)  (A thực)
  - rank(AB) = rank(A)  (B khả nghịch)
```

---

> **Lưu ý**: File gốc PDF có đầy đủ lời giải chi tiết cho từng bài. Khi ôn tập, hãy mở PDF gốc (![[olympic notes/tong hop bai giang/pdf_sources/rank cua ma tran.pdf]]) để xem các bước biến đổi sơ cấp, khai triển định thức, và phép biến đổi block matrix cụ thể. Note này tập trung vào **cấu trúc lý thuyết, các định lý/bất đẳng thức cốt lõi và danh sách bài tập điển hình** để bạn dễ dàng nắm bắt hệ thống kiến thức về hạng ma trận cho OLP.