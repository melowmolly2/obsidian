---
title: Một Phương Pháp Tính Lũy Thừa Ma Trận Vuông
date: 2026-11-20
tags:
  - OLP/ly-thuyet
  - OLP/dai-so
  - OLP/ma-tran
  - OLP/luy-thua
  - OLP/cheo-hoa
  - OLP/cayley-hamilton
  - OLP/gia-tri-rieng
related:
  - "[[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]"
  - "[[02-MOC-Dai-So#2️⃣ KHÔNG GIAN VECTOR & BIẾN ĐỔI TUYẾN TÍNH (Nâng cao - Cốt lõi)]]"
  - "[[tai lieu dai so]]"
  - "[[bai giang ve ma tran]]"
  - "[[Ung Dung Caley - Hamilton]]"
  - "[[BT tong hop ma tran]]"
source: olympic notes/tong hop bai giang/luy thua ma tran.pdf
author: TS. Hoàng Việt Long (ĐH Giao thông Vận tải)
---

# ⚡ Một Phương Pháp Tính Lũy Thừa Ma Trận Vuông

> **Nguồn**: Tài liệu chuyên đề OLP - TS. Hoàng Việt Long (ĐH Giao thông Vận tải)
> **Chủ đề**: 7 phương pháp tính $A^n$ + 10+ bài tập Olympic thực tế
> **Mức độ**: Nâng cao - Chuyên sâu (chuẩn Olympic QG, IMC, ĐHSP)

---

## 📖 7 PHƯƠNG PHÁP TÍNH $A^n$ (TỔNG HỢP)

| # | Phương pháp | Áp dụng khi | Độ phức tạp | Ví dụ điển hình |
|---|-------------|-------------|-------------|-----------------|
| **1** | **Trực tiếp** | Đường chéo, tam giác, khối, quay | $O(n)$ | $D^n$, $T^n$, $J^n$, $R(\theta)^n$ |
| **2** | **Quy nạp toán học** | Nhận diện quy luật $A^2,A^3,A^4$ | $O(n^3)$ | $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$ |
| **3** | **Nhị thức Newton** | $A = \lambda I + N$, $N$ nilpotent/idempotent, $IN=NI$ | $O(n^2)$ | $A = I + \begin{pmatrix}1&1\\1&1\end{pmatrix}$ |
| **4** | **Chéo hóa** | Có $n$ vectơ riêng độc lập | $O(n^3)$ | Hệ dãy tuyến tính, $\lim A^n$ |
| **5** | **Cayley-Hamilton + Taylor** | **KHÔNG** chéo hóa được (trị riêng bội) | $O(n^3)$ | $A = \begin{pmatrix}1&1\\-1&3\end{pmatrix}$ |
| **6** | **Công thức cấp 2** | Biết 2 trị riêng $\lambda_1,\lambda_2$ | $O(1)$ | $A^n = \frac{\lambda_1^n}{\lambda_1-\lambda_2}(A-\lambda_2I) + \dots$ |
| **7** | **Lượng giác / Phân tích khối** | Ma trận đặc biệt (quay, circulant, Jordan) | $O(n^3)$ | $R(\theta)^n = R(n\theta)$ |

---

## 🎯 PHƯƠNG PHÁP 1: TRỰC TIẾP

### 1.1 Ma trận đường chéo
$$D = \operatorname{diag}(d_1,\dots,d_n) \Rightarrow D^k = \operatorname{diag}(d_1^k,\dots,d_n^k)$$

### 1.2 Ma trận tam giác
$$T = \begin{pmatrix}\lambda_1&*&\dots\\0&\lambda_2&\dots\\\vdots&\vdots&\ddots\end{pmatrix} \Rightarrow (T^k)_{ii} = \lambda_i^k$$

### 1.3 Ma trận khối đường chéo
$$M = \begin{pmatrix}A&0\\0&B\end{pmatrix} \Rightarrow M^k = \begin{pmatrix}A^k&0\\0&B^k\end{pmatrix}$$

### 1.4 Ma trận quay (Rotation)
$$R(\theta) = \begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix} \Rightarrow R(\theta)^n = R(n\theta) = \begin{pmatrix}\cos n\theta&-\sin n\theta\\\sin n\theta&\cos n\theta\end{pmatrix}$$

---

## 🎯 PHƯƠNG PHÁP 2: QUY NẠP TOÁN HỌC

**Quy trình**:
1. Tính $A^2, A^3, A^4$
2. Đoán công thức $A^n$
3. Chứng minh bằng quy nạp

> **Ví dụ**: $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$
> - $A^2 = \begin{pmatrix}1&2\\0&1\end{pmatrix}$, $A^3 = \begin{pmatrix}1&3\\0&1\end{pmatrix}$
> - Đoán: $A^n = \begin{pmatrix}1&n\\0&1\end{pmatrix}$
> - CMR: $A^{n+1} = A^n A = \begin{pmatrix}1&n\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix} = \begin{pmatrix}1&n+1\\0&1\end{pmatrix}$ ✓

---

## 🎯 PHƯƠNG PHÁP 3: NHỊ THỨC NEWTON

**Điều kiện**: $A = \lambda I + N$, với $N$ nilpotent ($N^m=O$) hoặc idempotent ($N^2=N$), và $IN=NI$.

**Công thức**:
$$A^n = (\lambda I + N)^n = \sum_{k=0}^{\min(n,m-1)} \binom{n}{k} \lambda^{n-k} N^k$$

> **Ví dụ 1 (Nilpotent)**: $A = \begin{pmatrix}2&1\\1&2\end{pmatrix} = 3I + \begin{pmatrix}-1&1\\1&-1\end{pmatrix}$, $N^2=2N$ (idempotent nhân 2)
> - $A^n = 3^n I + \frac{3^n-1}{2} N$

> **Ví dụ 2 (Khối Jordan)**: $J(\lambda, m) = \lambda I + N$, $N$ nilpotent bậc $m$
> - $J(\lambda,m)^n = \sum_{k=0}^{m-1} \binom{n}{k} \lambda^{n-k} N^k$

---

## 🎯 PHƯƠNG PHÁP 4: CHÉO HÓA

**Điều kiện**: $A$ có $n$ vectơ riêng tuyến tính độc lập.

**Quy trình**:
1. Tìm trị riêng $\lambda_1,\dots,\lambda_n$ (nghiệm của $\det(A-\lambda I)=0$)
2. Tìm vectơ riêng $v_1,\dots,v_n$ ứng với mỗi $\lambda_i$
3. $P = (v_1 \dots v_n)$, $D = \operatorname{diag}(\lambda_1,\dots,\lambda_n)$
4. $A = PDP^{-1} \Rightarrow A^n = PD^nP^{-1}$

> **Ứng dụng**: Hệ dãy tuyến tính, giới hạn $\lim A^n$, Markov chains

---

## 🎯 PHƯƠNG PHÁP 5: CAYLEY-HAMILTON + TAYLOR (QUAN TRỌNG!)

**Khi dùng**: $A$ **KHÔNG** chéo hóa được (thiếu vectơ riêng, trị riêng bội).

**Lý thuyết**: Mọi ma trận thỏa mãn đa thức đặc trưng của chính nó: $\chi_A(A) = O$.
- Cấp 2: $A^2 - \operatorname{tr}(A)A + \det(A)I = O \Rightarrow A^2 = \alpha A + \beta I$
- Cấp $n$: $A^n = c_{n-1}A^{n-1} + \dots + c_1A + c_0I$

**Phương pháp Taylor**: Tìm $A^n = \alpha_n A + \beta_n I$ (cấp 2) bằng cách chia $x^n$ cho $\chi_A(x)$.

> **Ví dụ kinh điển**: $A = \begin{pmatrix}1&1\\-1&3\end{pmatrix}$
> - $\operatorname{tr}(A)=4$, $\det(A)=4 \Rightarrow \chi_A(x) = x^2 - 4x + 4 = (x-2)^2$
> - Trị riêng $\lambda=2$ (bội 2), chỉ 1 vectơ riêng $\Rightarrow$ **KHÔNG** chéo hóa được
> - Chia $x^n$ cho $(x-2)^2$: $x^n = (x-2)^2 Q(x) + ax + b$
> - $\begin{cases} 2^n = 2a + b \\ n2^{n-1} = a \end{cases} \Rightarrow a = n2^{n-1}, b = (2-n)2^n$
> - $A^n = n2^{n-1}A + (2-n)2^n I$

---

## 🎯 PHƯƠNG PHÁP 6: CÔNG THỨC CẤP 2 (NHANH NHẤT)

Cho $A$ cấp 2, có 2 trị riêng $\lambda_1 \neq \lambda_2$:
$$A^n = \frac{\lambda_1^n}{\lambda_1-\lambda_2}(A-\lambda_2 I) + \frac{\lambda_2^n}{\lambda_2-\lambda_1}(A-\lambda_1 I)$$

> **Chứng minh**: $A$ chéo hóa được $\Rightarrow A = T\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}T^{-1}$. Áp dụng Lagrange interpolation.

> **Lưu ý**: Nếu $\lambda_1 = \lambda_2$ (trị riêng kép), dùng phương pháp 5.

---

## 🎯 PHƯƠNG PHÁP 7: LƯỢNG GIÁC / PHÂN TÍCH KHỐI

### 7.1 Ma trận quay
$R(\theta)^n = R(n\theta)$

### 7.2 Ma trận circulant
$C = \text{circ}(c_0,c_1,\dots,c_{n-1})$
- Trị riêng: $\lambda_k = \sum_{j=0}^{n-1} c_j \varepsilon^{jk}$, $\varepsilon = e^{2\pi i/n}$
- $C^n = F^{-1} \operatorname{diag}(\lambda_0^n,\dots,\lambda_{n-1}^n) F$ ($F$: Fourier matrix)

### 7.3 Khối Jordan
$J(\lambda, m)^n = \begin{pmatrix}\lambda^n & \binom{n}{1}\lambda^{n-1} & \dots & \binom{n}{m-1}\lambda^{n-m+1}\\0 & \lambda^n & \dots & \vdots\\\vdots & \vdots & \ddots & \binom{n}{1}\lambda^{n-1}\\0 & 0 & \dots & \lambda^n\end{pmatrix}$

---

## 📝 10+ BÀI TẬP OLP THỰC TẾ (TỪ TÀI LIỆU)

### Bài 1: $A = \begin{pmatrix}3&-7\\8&4\end{pmatrix}$ (OLP 2005)
Tính $A^n$. **Kỹ thuật**: Chéo hóa / Cayley-Hamilton.

---

### Bài 2: $A = \begin{pmatrix}0&0&2&0\\0&0&0&2\\0&0&0&0\\0&0&0&0\end{pmatrix}$ (OLP 2005)
Ma trận nilpotent $A^2 = O$.
$A^n = O$ cho $n \ge 2$.

---

### Bài 3: $A = \begin{pmatrix}1&0\\0&1\end{pmatrix}$ (Trận đơn vị)
$A^n = I$.

---

### Bài 4: $A = \begin{pmatrix}2&2\\-3&-1\end{pmatrix}$ (OLP 2005)
$\chi_A(x) = x^2-x+4$. Trị riêng phức $\lambda = \frac{1\pm i\sqrt{15}}{2}$.
Dùng dạng lượng giác hoặc công thức cấp 2.

---

### Bài 5: $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}$ (Khối Jordan bậc 2)
$A^n = \begin{pmatrix}1&n\\0&1\end{pmatrix}$ (Quy nạp hoặc Newton).

---

### Bài 6: $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$ (OLP 2005)
$\operatorname{tr}=4, \det=3 \Rightarrow \lambda_1=1, \lambda_2=3$.
$A^n = \frac{1}{2}\begin{pmatrix}3^n+1 & 3^n-1\\3^n-1 & 3^n+1\end{pmatrix}$.

---

### Bài 7: $A = \begin{pmatrix}0&1\\-1&0\end{pmatrix}$ (Ma trận quay $\pi/2$)
$A^2 = -I, A^4 = I \Rightarrow A^n$ tuần hoàn chu kỳ 4.

---

### Bài 8: $A = \begin{pmatrix}2&1&0\\0&1&0\\0&0&2\end{pmatrix}$ (OLP 2005 - Bài 4)
Trị riêng: $1$ (đơn), $2$ (bội 2).
Vectơ riêng $\lambda=1$: $(-1,1,0)^T$
Vectơ riêng $\lambda=2$: $(1,0,0)^T, (0,0,1)^T$ (2 vectơ độc lập $\Rightarrow$ **CHÉO HÓA ĐƯỢC**)
$A^n = \begin{pmatrix}2^n&2^n-1&0\\0&1&0\\0&0&2^n\end{pmatrix}$

---

### Bài 9: $A = \begin{pmatrix}2&2\\-3&-1\end{pmatrix}$ (OLP 2005 - Bài 9)
$\chi_A(x) = x^2-x+4 = (x-\frac{1+i\sqrt{15}}{2})(x-\frac{1-i\sqrt{15}}{2})$.
Trị riêng phức $\Rightarrow$ dùng công thức cấp 2.

---

### Bài 10: Tìm $A$ trị riêng dương cho trước (OLP 2005 - Bài 10)
Cho $\lambda_1,\lambda_2 > 0$, xây dựng $A$ có trị riêng đó.

---

### Bài 11: $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}^n$ tìm $S_n = \sum_{i,j} b_{ij}(n)$ (OLP 2005)
$A^n = \frac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}$
$S_n = 2\cdot 3^n$

---

### Bài 12: $A = \begin{pmatrix}2&2\\-1&-1\end{pmatrix}$ (Nilpotent đơn?)
$A^2 = O$ (nilpotent bậc 2).

---

## 🎯 QUY TRÌNH QUYẾT ĐỊNH CHỌN PHƯƠNG PHÁP

```
Cho ma trận A cần tính A^n:
    │
    ├─> Cấu trúc đặc biệt? (đường chéo, tam giác, khối, quay, circulant...)
    │       ├─ Có → PHƯƠNG PHÁP 1 (Trực tiếp)
    │       └─ Không → Tiếp tục
    │
    ├─> Cấp 2?
    │       ├─ Có → Tính tr(A), det(A) → Δ = tr² - 4det
    │       │       ├─ Δ > 0: 2 trị riêng thực phân biệt
    │       │       │       ├─ Có đủ vectơ riêng? → PHƯƠNG PHÁP 4 (Chéo hóa) HOẶC PHƯƠNG PHÁP 6 (Công thức cấp 2)
    │       │       │       └─ Thiếu vectơ riêng → PHƯƠNG PHÁP 5 (Cayley-Hamilton + Taylor)
    │       │       ├─ Δ = 0: Trị riêng kép
    │       │       │       ├─ Chéo hóa được? → PHƯƠNG PHÁP 4
    │       │       │       └─ Không → PHƯƠNG PHÁP 5 (BẮT BUỘC)
    │       │       └─ Δ < 0: Trị riêng phức
    │       │               → PHƯƠNG PHÁP 6 (Công thức cấp 2 với số phức) HOẶC PHƯƠNG PHÁP 7 (Lượng giác)
    │       │
    │       └─ Không (cấp n ≥ 3) → Tiếp tục
    │
    ├─> Tìm trị riêng, vectơ riêng
    │       ├─ Có n vectơ riêng DLTT? → PHƯƠNG PHÁP 4 (Chéo hóa)
    │       └─ Thiếu vectơ riêng? → PHƯƠNG PHÁP 5 (Cayley-Hamilton + Taylor) HOẶC PHƯƠNG PHÁP 7 (Dạng Jordan)
    │
    └─> A = λI + N (N nilpotent/idempotent)? → PHƯƠNG PHÁP 3 (Newton)
```

---

## 🔑 TÓM TẮT CÔNG THỨC "MUST-MEMORIZE"

### 1. Khối Jordan
$$J(\lambda, m)^n = \sum_{k=0}^{m-1} \binom{n}{k} \lambda^{n-k} N^k, \quad N = \begin{pmatrix}0&1&0&\dots\\0&0&1&\dots\\\vdots&\vdots&\vdots&\ddots\\0&0&0&\dots\end{pmatrix}$$

### 2. Cayley-Hamilton cấp 2
$$A^2 - \operatorname{tr}(A)A + \det(A)I = O$$

### 3. Công thức $A^n$ cấp 2 (2 trị riêng phân biệt)
$$A^n = \frac{\lambda_1^n}{\lambda_1-\lambda_2}(A-\lambda_2 I) + \frac{\lambda_2^n}{\lambda_2-\lambda_1}(A-\lambda_1 I)$$

### 4. Cayley-Hamilton + Taylor (trị riêng kép $\lambda$)
$$A^n = n\lambda^{n-1}A + (1-n)\lambda^n I \quad (\text{khi } A^2 = 2\lambda A - \lambda^2 I)$$

### 5. Newton binomial (A = λI + N, N nilpotent/idempotent, IN=NI)
$$(\lambda I + N)^n = \sum_{k=0}^{\min(n,m-1)} \binom{n}{k} \lambda^{n-k} N^k$$

### 6. Ma trận quay
$$R(\theta)^n = R(n\theta) = \begin{pmatrix}\cos n\theta&-\sin n\theta\\\sin n\theta&\cos n\theta\end{pmatrix}$$

### 7. Circulant eigenvalues
$$\lambda_k = \sum_{j=0}^{n-1} c_j \varepsilon^{jk}, \quad \varepsilon = e^{2\pi i/n}$$

### 8. Nilpotent matrix
$A^k = O \Rightarrow (E\pm A)^{-1} = E \mp A + A^2 \mp \dots \pm A^{k-1}$

### 9. Idempotent matrix
$A^2 = A \Rightarrow A^n = A, \forall n \ge 1$

### 10. Involution matrix
$A^2 = I \Rightarrow A^{2k} = I, A^{2k+1} = A$

---

## 🔗 LIÊN KẾT CHÉO

| MOC / Note | Nội dung liên quan |
|------------|-------------------|
| [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]] | Ma trận, Nghịch đảo, Định thức, Hạng |
| [[02-MOC-Dai-So#2️⃣ KHÔNG GIAN VECTOR & BIẾN ĐỔI TUYẾN TÍNH (Nâng cao - Cốt lõi)]] | Trị riêng, Chéo hóa, Jordan |
| [[tai lieu dai so]] | Ma trận lũy linh, Giá trị riêng, Bài tập |
| [[bai giang ve ma tran]] | Bài giảng ma trận (Cayley-Hamilton cấp 2) |
| [[Ung Dung Caley - Hamilton]] | Cayley-Hamilton cấp 2 chi tiết |
| [[BT tong hop ma tran]] | 200+ bài tập ma trận |
| [[bai giang dai so - KTQD]] | Bài giảng KTQD (Jordan, Newton, Circulant) |
| [[Formula-Cheatsheet-Template]] | Mẫu cheatsheet Đại số |

---

## 📝 GHI CHÚ CÁ NHÂN (Điền khi ôn)

```
• SỐ TRANG PDF: ~28k ký tự (rất gọn, tập trung vào phương pháp)
  - 7 phương pháp được trình bày hệ thống
  - 12 bài tập OLP thực tế (2005) có lời giải gợi ý

• TOP 7 PHƯƠNG PHÁP (THEO THỨ TỰ ƯU TIÊN):
  1. Trực tiếp (đường chéo, tam giác, khối, quay) - Nhanh nhất
  2. Công thức cấp 2 (biết 2 trị riêng) - O(1)
  3. Chéo hóa (có n vectơ riêng DLTT) - Chuẩn
  4. Cayley-Hamilton + Taylor (KHÔNG chéo hóa được) - BẮT BUỘC BIẾT
  5. Newton binomial (A = λI + N, N nilpotent/idempotent) - Nhanh cho Jordan
  6. Lượng giác / Phân tích khối (Quay, Circulant, Jordan) - Đặc biệt
  7. Quy nạp toán học (nhận diện quy luật) - Khi không áp dụng được các trên

• CÁM BẪY THƯỜNG GẶP:
  - OLP 2005 Bài 4: Ma trận M trị riêng 2 bội 2 NHƯNG có 2 vectơ riêng DLTT → CHÉO HÓA ĐƯỢC (không phải Jordan!)
  - Số phức: LUÔN chuyển về dạng lượng giác Euler khi tính lũy thừa
  - Δ = tr² - 4det: Δ > 0 (2 thực), Δ = 0 (kép), Δ < 0 (phức)
  - Không chéo hóa được ⇔ min poly có nghiệm bội ⇔ thiếu vectơ riêng
  - Cayley-Hamilton: CHỈ DÙNG CHO MA TRẬN VUÔNG
  - Newton: CẦN IN = NI (giao hoán)

• CÔNG THỨC PHẢI THUỘC LÒNG:
  - $A^2 - \operatorname{tr}(A)A + \det(A)I = O$ (cấp 2)
  - $A^n = \frac{\lambda_1^n}{\lambda_1-\lambda_2}(A-\lambda_2 I) + \dots$ (2 trị riêng)
  - $A^n = n\lambda^{n-1}A + (1-n)\lambda^n I$ (trị riêng kép, không chéo hóa)
  - $J(\lambda,m)^n = \sum_{k=0}^{m-1} \binom{n}{k}\lambda^{n-k}N^k$
  - $R(\theta)^n = R(n\theta)$
  - $A^k=O \Rightarrow (E-A)^{-1} = E+A+\dots+A^{k-1}$
  - $\varepsilon = e^{2\pi i/n}$, $\varepsilon^n=1$

• BÀI "MUST-DO" TRƯỚC KHI THI:
  1. OLP 2005 Bài 4: $M = \begin{pmatrix}2&1&0\\0&1&0\\0&0&2\end{pmatrix}^n$ (Chéo hóa số phức!)
  2. $A = \begin{pmatrix}1&1\\-1&3\end{pmatrix}^{2010}$ (Cayley-Hamilton + Taylor, λ=2 kép)
  3. $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}^n$ (Newton / Chéo hóa / Công thức cấp 2)
  4. $A = \begin{pmatrix}0&1\\-1&0\end{pmatrix}^n$ (Quay góc π/2)
  5. $A = \begin{pmatrix}1&1\\0&1\end{pmatrix}^n$ (Jordan bậc 2 / Newton)
  6. $J(\lambda,3)^{100}$ (Khối Jordan bậc 3)
  7. Circulant matrix eigenvalues $\lambda_k = \sum c_j \varepsilon^{jk}$
  8. $A^{2003}=O \Rightarrow r(A) = r(A+A^2+\dots+A^n)$ (Hạng + nilpotent)

• THỜI GIAN ƯỚC LƯỢNG: 2-3 ngày (làm chậm, hiểu sâu 7 phương pháp), 1 ngày (ôn tập nhanh)
```