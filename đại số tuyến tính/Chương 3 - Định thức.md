---
tags:
  - linear-algebra
  - determinant
  - cramer
  - chapter-3
---

# Chương 3 - Định thức (Determinants)

Quay lại: [[MOC - Đại số tuyến tính]] | Trước: [[Chương 2 - Đại số ma trận]] | Tiếp theo: [[Chương 4 - Không gian vector]] | Slide gốc: [[LAchapter3-2025.pdf]]

> [!abstract] Mục tiêu chương 3
> Nắm vững định nghĩa quy nạp của định thức (Khai triển Laplace), cách tính nhanh $\det(A)$ bằng **khử Gauss kết hợp biến đổi sơ cấp**, các tính chất đại số ($\det(AB)$, $\det(A^T)$, $\det(A^{-1})$), ma trận phụ hợp $\operatorname{adj}(A)$, công thức Cramer và ý nghĩa hình học (diện tích / thể tích).

---

## 1. Khai triển Laplace & Công thức cơ bản (3.1)

### 1.1. Minor và Đối nhân tử (Cofactor)
Cho $A = [a_{ij}]$ là ma trận vuông cấp $n$:
- **Minor** $M_{ij} = \det(A_{ij})$ là định thức của ma trận con cấp $(n-1)$ thu được khi xóa **hàng $i$** và **cột $j$**.
- **Đối nhân tử (Cofactor)** vị trí $(i,j)$:
  $$C_{ij} = (-1)^{i+j} \det(A_{ij})$$
  *(Dấu $(-1)^{i+j}$ tuân theo bàn cờ bắt đầu bằng dấu $+$ ở góc $(1,1)$)*.

### 1.2. Khai triển định thức theo hàng hoặc cột (Định lý 1 - Laplace)
Với mọi $n \ge 2$:
- **Theo hàng $i$**: $\det(A) = a_{i1}C_{i1} + a_{i2}C_{i2} + \dots + a_{in}C_{in}$.
- **Theo cột $j$**: $\det(A) = a_{1j}C_{1j} + a_{2j}C_{2j} + \dots + a_{nj}C_{nj}$.

> [!tip] Mẹo chọn hàng/cột khai triển
> Luôn chọn **hàng hoặc cột có nhiều số $0$ nhất** để giảm tối đa số định thức con cần tính!

### 1.3. Trường hợp đặc biệt tính ngay
1. **Cấp $2 \times 2$**: $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$.
2. **Cấp $3 \times 3$ (Quy tắc Sarrus)**: Viết thêm cột 1 và cột 2 sang phải, tổng tích 3 đường chéo xuôi trừ tổng tích 3 đường chéo ngược. *(Chỉ dùng cho $3\times 3$, KHÔNG dùng cho $4\times 4$ trở lên!)*.
3. **Ma trận tam giác (trên, dưới, hoặc đường chéo)** (Định lý 2):
   $$\det(A) = a_{11} a_{22} \cdots a_{nn} \quad (\text{tích các phần tử trên đường chéo chính})$$

---

## 2. Các tính chất của Định thức (3.2)

### 2.1. Ảnh hưởng của các phép biến đổi sơ cấp theo hàng (và cột) (Định lý 3)
Cho $A$ vuông cấp $n$ biến đổi thành $B$:

| Phép biến đổi sơ cấp (theo hàng hoặc cột) | Ảnh hưởng lên $\det$ | Định thức ma trận sơ cấp $E$ |
|---|---|---|
| **Thay thế**: $R_i + cR_j \to R_i \;(i \neq j)$ | **Không đổi**: $\det(B) = \det(A)$ | $\det(E) = 1$ |
| **Đổi chỗ**: $R_i \leftrightarrow R_j$ | **Đổi dấu**: $\det(B) = -\det(A)$ | $\det(E) = -1$ |
| **Nhân hệ số**: $kR_i \to R_i$ | **Nhân $k$**: $\det(B) = k\det(A)$ | $\det(E) = k$ |

> [!important] Thuật toán vàng tính $\det(A)$ cấp cao ($n \ge 4$)
> Kết hợp phép **thay thế** ($R_i + cR_j \to R_i$, giữ nguyên $\det$) và **đổi chỗ** (nhớ nhân $(-1)^r$ với $r$ là số lần đổi hàng) để đưa $A$ về **ma trận tam giác trên $U$**:
> $$\det(A) = (-1)^r \cdot u_{11} u_{22} \cdots u_{nn}$$
> *(Hoặc đưa về cột/hàng có $n-1$ số $0$ rồi khai triển Laplace hạ bậc).*

### 2.2. Các định lý đại số cốt lõi
1. **Nhân vô hướng toàn ma trận** (Định lý 4):
   $$\det(cA) = c^n \det(A) \quad (\text{với } A \text{ cỡ } n \times n)$$
2. **Tiêu chuẩn khả nghịch** (Định lý 6):
   $$A \text{ khả nghịch} \iff \det(A) \neq 0$$
   *(Suy ra $\det(A) = 0 \iff$ các cột (hoặc hàng) của $A$ phụ thuộc tuyến tính).*
3. **Chuyển vị** (Định lý 7): $\det(A^T) = \det(A)$.
4. **Định thức của tích** (Định lý 8):
   $$\det(AB) = \det(A)\det(B)$$
   Hệ quả: $\det(A^k) = (\det A)^k$.
5. **Định thức nghịch đảo** (Định lý 9):
   $$\det(A^{-1}) = \frac{1}{\det(A)}$$

### 2.3. Dấu hiệu nhận biết ngay $\det(A) = 0$
- Có một hàng hoặc một cột toàn số $0$.
- Có hai hàng hoặc hai cột bằng nhau, hoặc tỷ lệ với nhau.

---

## 3. Ma trận phụ hợp, Quy tắc Cramer & Thể tích (3.3)

### 3.1. Ma trận phụ hợp (Adjugate Matrix) & Công thức $A^{-1}$
Cho $A = [a_{ij}]$ cấp $n$ với các đối nhân tử $C_{ij} = (-1)^{i+j}\det(A_{ij})$.
**Ma trận phụ hợp** $\operatorname{adj}(A)$ là **chuyển vị của ma trận đối nhân tử**:
$$\operatorname{adj}(A) = [C_{ij}]^T = \begin{bmatrix} C_{11} & C_{21} & \dots & C_{n1} \\ C_{12} & C_{22} & \dots & C_{n2} \\ \vdots & \vdots & \ddots & \vdots \\ C_{1n} & C_{2n} & \dots & C_{nn} \end{bmatrix}$$
Nếu $\det(A) \neq 0$ (Định lý 10):
$$A^{-1} = \frac{1}{\det(A)} \operatorname{adj}(A)$$

### 3.2. Công thức Cramer (Cramer's Rule) (Định lý 11)
Cho hệ $A\mathbf{x} = \mathbf{b}$ với $A$ vuông cấp $n$ và $\det(A) \neq 0$. Ký hiệu $A_i(\mathbf{b})$ là ma trận thu được khi **thay cột thứ $i$ của $A$ bằng vector $\mathbf{b}$**. Khi đó nghiệm duy nhất là:
$$x_i = \frac{\det A_i(\mathbf{b})}{\det(A)}, \quad i = 1, 2, \dots, n$$
*(Ưu điểm: rất mạnh khi chứng minh lý thuyết hoặc chỉ cần tìm 1 ẩn $x_i$ của hệ nhỏ $2\times 2, 3\times 3$ hoặc hệ chứa tham số).*

### 3.3. Diện tích, Thể tích & Ánh xạ tuyến tính (Định lý 12 – 13)
1. **Hình bình hành / Hình hộp**:
   - Trong $\mathbb{R}^2$: Diện tích hình bình hành tạo bởi 2 cột của $A_{2\times 2}$ là $|\det(A)|$.
   - Trong $\mathbb{R}^3$: Thể tích hình hộp tạo bởi 3 cột của $A_{3\times 3}$ là $|\det(A)|$.
2. **Độ phóng đại của ánh xạ tuyến tính $T(\mathbf{x}) = A\mathbf{x}$**:
   - Với miền phẳng $S \subset \mathbb{R}^2$: $\operatorname{Area}(T(S)) = |\det(A)| \cdot \operatorname{Area}(S)$.
   - Với khối $S \subset \mathbb{R}^3$: $\operatorname{Volume}(T(S)) = |\det(A)| \cdot \operatorname{Volume}(S)$.
   - *(Ứng dụng kinh điển: Diện tích ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$ là ảnh của hình tròn đơn vị qua $A = \begin{bmatrix} a & 0 \\ 0 & b \end{bmatrix}$, nên $S = |\det A| \cdot \pi(1)^2 = \pi ab$).*

---

## ⚠️ Lỗi thường gặp cần tránh
1. **Nhầm $\det(A + B) = \det(A) + \det(B)$**: **TUYỆT ĐỐI SAI!** Chỉ có phép nhân $\det(AB) = \det(A)\det(B)$, không có tính cộng!
2. **Quên số mũ $n$ trong $\det(cA)$**: $\det(cA) = c^n \det(A)$, không phải $c \det(A)$.
3. **Quên chuyển vị khi lập $\operatorname{adj}(A)$**: Phần tử ở hàng $i$, cột $j$ của $\operatorname{adj}(A)$ là **$C_{ji}$**, không phải $C_{ij}$.
4. **Dùng biến đổi $kR_i \to R_i$ khi tính $\det$ rồi quên chia lại cho $k$**: Nếu rút nhân tử chung $k$ ra ngoài một hàng thì $\det(A) = k \det(A_{\text{mới}})$. Nếu tự nhân thêm $k$ vào hàng thì phải nhân $\frac{1}{k}$ ở ngoài!
5. **Dùng quy tắc Sarrus cho ma trận $4 \times 4$**: Sarrus chỉ đúng với $3 \times 3$.
