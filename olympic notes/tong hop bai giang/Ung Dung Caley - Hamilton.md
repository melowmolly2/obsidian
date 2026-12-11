---
tags: [olp, linear-algebra, cayley-hamilton, matrix-powers, inverse, 2x2-matrix, olympiad]
source: "Ung Dung Caley - Hamilton.pdf"
folder: "tong hop bai giang"
author: "ThS. Nguyễn Hữu Học - ĐH Đông Á"
---

# Ứng Dụng Định Lý Cayley-Hamilton Cho Ma Trận Vuông Cấp 2

> **Nguồn**: `olympic notes/tong hop bai giang/Ung Dung Caley - Hamilton.pdf`  
> **Tác giả**: ThS. Nguyễn Hữu Học - Phòng Khoa Học, Đại Học Đông Á  
> **Chủ đề**: Ứng dụng Cayley-Hamilton tính $A^n$ và $A^{-1}$ cho ma trận $2\times2$  
> **Độ khó**: Cơ bản đến trung bình - Phù hợp ôn tập nhanh, kỹ thuật cốt lõi

---

## 📋 Tổng Quan

Tài liệu ngắn gọn tập trung **2 ứng dụng chính** của định lý Cayley-Hamilton cho ma trận $2\times2$:
1. **Tính lũy thừa $A^n$**
2. **Tìm ma trận nghịch đảo $A^{-1}$**

---

## 🔑 Định Lý Cayley-Hamilton (Cấp 2)

Cho $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$.

**Đa thức đặc trưng**: $\varphi_A(\lambda) = \lambda^2 - (a+d)\lambda + (ad-bc)$

**Định lý**: $\varphi_A(A) = A^2 - \operatorname{tr}(A)A + \det(A)E = O$

$$\boxed{A^2 = \operatorname{tr}(A)A - \det(A)E}$$

---

## 🔑 Ứng Dụng 1: Tính Lũy Thừa $A^n$

### Phương Pháp: Chia Đa Thức

**Quy trình**:
1. Chia $\lambda^n$ cho $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A)$:
   $$\lambda^n = (\lambda^2 - \operatorname{tr}(A)\lambda + \det(A))Q(\lambda) + \alpha\lambda + \beta$$
2. Thay $\lambda = A$: $A^n = \alpha A + \beta E$ (vì $\varphi_A(A)=O$)
3. Tìm $\alpha, \beta$ bằng cách thay $\lambda = \lambda_1, \lambda_2$ (giá trị riêng):
   $$\begin{cases}
   \lambda_1^n = \alpha\lambda_1 + \beta \\
   \lambda_2^n = \alpha\lambda_2 + \beta
   \end{cases}$$

### Các Trường Hợp

| Trường hợp | $\lambda_1, \lambda_2$ | $\alpha, \beta$ | $A^n$ |
|------------|------------------------|-----------------|-------|
| **2 gt riêng phân biệt** | $\lambda_1 \ne \lambda_2$ | $\alpha = \frac{\lambda_1^n-\lambda_2^n}{\lambda_1-\lambda_2}$, $\beta = \frac{\lambda_1\lambda_2^n - \lambda_1^n\lambda_2}{\lambda_1-\lambda_2}$ | $\alpha A + \beta E$ |
| **Gt riêng bội** | $\lambda_1 = \lambda_2 = \lambda$ | $\alpha = n\lambda^{n-1}$, $\beta = (1-n)\lambda^n$ | $n\lambda^{n-1}A + (1-n)\lambda^n E$ |
| **Gt riêng phức** | $\lambda = \rho e^{\pm i\theta}$ | Dùng công thức trên hoặc chuyển cực | $\rho^n\begin{pmatrix}\cos n\theta & \pm\sin n\theta \\ \mp\sin n\theta & \cos n\theta\end{pmatrix}$ |

### Ví Dụ Điển Hình

**VD 1**: $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ (rotation $90^\circ$)
- $\lambda = \pm i$, $A^2 = -E$
- $A^n = \begin{cases} (-1)^{n/2}E & n \text{ chẵn} \\ (-1)^{(n-1)/2}A & n \text{ lẻ} \end{cases}$

**VD 2**: $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ (shear)
- $\lambda = 1$ (bội 2), $\operatorname{tr}=2, \det=1$
- $A^2 = 2A - E$
- $A^n = n A + (1-n)E = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$

**VD 3**: $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$
- $\lambda_1=3, \lambda_2=1$, $\operatorname{tr}=4, \det=3$
- $\alpha = \frac{3^n-1}{2}$, $\beta = \frac{3-3^n}{2}$
- $A^n = \frac{1}{2}\begin{pmatrix} 3^n+1 & 3^n-1 \\ 3^n-1 & 3^n+1 \end{pmatrix}$

---

## 🔑 Ứng Dụng 2: Tìm Ma Trận Nghịch Đảo $A^{-1}$

### Phương Pháp

Từ $A^2 - \operatorname{tr}(A)A + \det(A)E = O$:

**Nếu $\det(A) \ne 0$** (A khả nghịch):
1. Nhân hai vế với $A^{-1}$:
   $$A - \operatorname{tr}(A)E + \det(A)A^{-1} = O$$
2. $\Rightarrow \det(A)A^{-1} = \operatorname{tr}(A)E - A$
3. $\boxed{A^{-1} = \frac{1}{\det(A)}(\operatorname{tr}(A)E - A)}$

### Công Thức Nhanh (2×2)
$$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \Rightarrow A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
(Khớp với công thức adjoint chuẩn)

### Ví Dụ

**VD 4**: $A = \begin{pmatrix} 1 & 4 \\ 2 & 3 \end{pmatrix}$
- $\det = 3-8 = -5$, $\operatorname{tr} = 4$
- $A^{-1} = \frac{1}{-5}(4E - A) = \frac{1}{-5}\begin{pmatrix} 3 & -4 \\ -2 & 1 \end{pmatrix} = \begin{pmatrix} -3/5 & 4/5 \\ 2/5 & -1/5 \end{pmatrix}$

---

## 🔑 Mở Rộng: Ma Trận Cấp $n$ (Ý Tưởng)

Đối với $A$ cấp $n$:
1. Tìm đa thức đặc trưng $\varphi_A(\lambda)$ bậc $n$
2. Chia $\lambda^k$ cho $\varphi_A(\lambda)$ lấy dư $r(\lambda)$ bậc $< n$
3. $A^k = r(A)$

**Ưu điểm**: Tính $A^k$ với $k$ lớn nhanh hơn nhân trực tiếp.

**Nhược điểm**: Cần tìm $\varphi_A(\lambda)$ và chia đa thức (phức tạp hơn cấp 2).

---

## 📐 Cheatsheet Cayley-Hamilton (Cấp 2)

```
A = [a b; c d]
tr(A) = a+d
det(A) = ad-bc
φ(λ) = λ² - tr(A)λ + det(A)
φ(A) = A² - tr(A)A + det(A)E = O
→ A² = tr(A)A - det(A)E

Aⁿ = αA + βE
λ₁ⁿ = αλ₁ + β
λ₂ⁿ = αλ₂ + β

If λ₁≠λ₂: α = (λ₁ⁿ-λ₂ⁿ)/(λ₁-λ₂), β = (λ₁λ₂ⁿ-λ₁ⁿλ₂)/(λ₁-λ₂)
If λ₁=λ₂=λ: α = nλⁿ⁻¹, β = (1-n)λⁿ

A⁻¹ = (1/det(A))(tr(A)E - A)   (if det(A)≠0)
```

---

## 🔗 Cross-Links Vault

### Notes Cùng Chủ Đề
- [[bai giang dai so - DHSP HCM]] — Đại số tuyến tính DHSP (9 bài giảng)
- [[bai giang dai so - KTQD]] — KTQD OLP 2011-2012 (Cayley-Hamilton trong phần lũy thừa)
- [[bai giang ve ma tran]] — Ma trận Olympic (có ứng dụng Cayley-Hamilton)
- [[luy thua ma tran]] — 7 phương pháp $A^n$ + 12 bài OLP
- [[BT tong hop ma tran]] — 270+ bài tập ma trận
- [[tai lieu dai so]] — Nilpotent, eigenvalues, bài tập Olympic SV

### Tags Tìm Kiếm
`#olp/linear-algebra` `#olp/cayley-hamilton` `#olp/matrix-powers` `#olp/inverse` `#olp/2x2-matrix` `#study/cheatsheet`

---

## 📝 Personal Study Notes

### Patterns to Recognize Instantly

| Pattern | Cayley-Hamilton Action |
|---------|------------------------|
| Compute $A^n$ for $2\times2$ | Find $\lambda_1,\lambda_2$, use $\alpha,\beta$ formulas |
| $A^{-1}$ for $2\times2$ | $A^{-1} = \frac{1}{\det A}(\operatorname{tr}A\cdot E - A)$ |
| $A^2 = \operatorname{tr}A\cdot A - \det A\cdot E$ | Use to reduce higher powers |
| Nilpotent $2\times2$ ($\det=0, \operatorname{tr}=0$) | $A^2=0 \Rightarrow A^n=0$ for $n\ge2$ |
| Idempotent $2\times2$ ($A^2=A$) | $\det A=0$ or $1$, $\operatorname{tr}A=1$ or $2$ |

### Weak Spots to Drill
- [ ] **Cấp 3+**: Chia đa thức bậc cao — *cần luyện chia đa thức nhanh*
- [ ] **Gt riêng phức**: $A = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}$ → rotation+scaling — *eigenvalues $a\pm bi$*
- [ ] **Kết hợp với Jordan**: $A$ không chéo hóa được ($A \ne PDP^{-1}$) — *Cayley-Hamilton vẫn đúng*

### Next Steps
1. **Làm lại 5 ví dụ** trong file không nhìn: VD1, VD2, VD3, VD4, và một ma trận nilpotent (15')
2. **Viết cheatsheet** 1 nửa trang A4: Công thức $\alpha,\beta$ cho 3 trường hợp gt riêng
3. **So sánh với [[luy thua ma tran]]** — 7 phương pháp $A^n$, Cayley-Hamilton là phương pháp 2
4. **So sánh với [[bai giang dai so - KTQD]]** — KTQD có phần "Tính lũy thừa ma trận" dùng Cayley-Hamilton chi tiết hơn
5. **Áp dụng cho bài OLP**: Bài thường gặp $A^n$ với $n$ lớn (2006, 2008, 2011...)

---

## 📂 File Structure
```
olympic notes/tong hop bai giang/
├── Ung Dung Caley - Hamilton.md     ← THIS FILE
├── Ung Dung Caley - Hamilton.pdf    ← Source
├── bai giang ve ham so.md           ← Analysis
├── bai giang dai DHSP HCM.md        ← Linear Algebra DHSP
├── bai giang dai so KTQD.md         ← KTQD OLP 2011-2012
├── bai giang ve ma tran.md          ← Matrix Olympic
├── BT khong gian vector.md          ← Vector spaces, Jordan, spectral
├── BT tong hop ma tran.md           ← 270+ bài tập ma trận
├── tai lieu dai so.md               ← Nilpotent, eigenvalues
├── luy thua tran.md                 ← 7 methods Aⁿ
└── rank cua tran.md                 ← Matrix rank
```

---

*Created: 2026-11-20 | Source: Ung Dung Caley - Hamilton.pdf | Format: OLP study notes v1.0*