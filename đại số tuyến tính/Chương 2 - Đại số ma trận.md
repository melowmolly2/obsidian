---
tags:
  - linear-algebra
  - matrices
  - inverse
  - lu-decomposition
  - chapter-2
---

# Chương 2 - Đại số ma trận (Matrix Algebra)

Quay lại: [[MOC - Đại số tuyến tính]] | Trước: [[Chương 1 - Hệ phương trình tuyến tính và Ánh xạ tuyến tính]] | Tiếp theo: [[Chương 3 - Định thức]] | Slide gốc: [[LAchapter2-2025-updated.pdf]]

> [!abstract] Mục tiêu chương 2
> Làm chủ phép toán ma trận, ma trận chuyển vị, nghịch đảo $A^{-1}$, ma trận sơ cấp, **Định lý Ma trận Khả nghịch (IMT)**, phép tính ma trận khối, phân tích **$A = LU$** và mô hình kinh tế Leontief.

---

## 1. Các phép toán với ma trận & Tính chất (2.1)

### 1.1. Phép nhân ma trận $AB$
Cho $A = [a_{ij}]$ cỡ $m \times n$ và $B = [b_{ij}]$ cỡ $n \times p$. Tích $C = AB$ có cỡ $m \times p$:
- **Quy tắc hàng–cột**:
  $$c_{ij} = \sum_{k=1}^n a_{ik} b_{kj} = (\text{hàng } i \text{ của } A) \cdot (\text{cột } j \text{ của } B)$$
- **Quy tắc cột**: Nếu $B = [\mathbf{b}_1 \; \mathbf{b}_2 \; \dots \; \mathbf{b}_p]$ thì $AB = [A\mathbf{b}_1 \; A\mathbf{b}_2 \; \dots \; A\mathbf{b}_p]$.

### 1.2. Cảnh báo đại số ma trận (Khác biệt hoàn toàn với số thực!)
> [!warning] 3 điều KHÔNG đúng với ma trận
> 1. **Không giao hoán**: Nói chung $AB \neq BA$ (thậm chí một tích xác định nhưng tích kia không xác định).
> 2. **Không có luật giản ước**: $AB = AC$ (với $A \neq O$) **KHÔNG** suy ra $B = C$ (chỉ suy ra $B=C$ nếu $A$ **khả nghịch**).
> 3. **Có ước của không**: $AB = O$ **KHÔNG** suy ra $A = O$ hoặc $B = O$.

### 1.3. Chuyển vị (Transpose) & Ma trận đối xứng
- Chuyển vị $A^T$ (cỡ $n \times m$): $(A^T)_{ij} = a_{ji}$.
- Tính chất:
  $$(A^T)^T = A, \quad (A+B)^T = A^T + B^T, \quad (cA)^T = cA^T, \quad (AB)^T = B^T A^T$$
  *(Tổng quát: $(A_1 A_2 \dots A_k)^T = A_k^T \dots A_2^T A_1^T$ — **đảo ngược thứ tự!**).*
- **Ma trận đối xứng**: $A$ vuông thỏa $A^T = A$. (Chú ý $A^TA$ và $AA^T$ luôn đối xứng với mọi ma trận $A$).

### 1.4. Vết ma trận ($\operatorname{tr}$) & Giao hoán tử ($[A, B]$)
- **Vết (Trace)** của ma trận vuông $A = [a_{ij}]$ cấp $n$: tổng các phần tử trên đường chéo chính:
  $$\operatorname{tr}(A) = \sum_{i=1}^n a_{ii}$$
  - Tính chất: tuyến tính $\operatorname{tr}(\alpha A + \beta B) = \alpha\operatorname{tr}(A) + \beta\operatorname{tr}(B)$; bất biến hoán vị vòng $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ (suy ra $\operatorname{tr}(P^{-1}AP) = \operatorname{tr}(A)$); $\operatorname{tr}(A^T) = \operatorname{tr}(A)$; tổng các giá trị riêng $\operatorname{tr}(A) = \sum \lambda_i$.
- **Giao hoán tử (Commutator)** của hai ma trận vuông $A, B$:
  $$[A, B] = AB - BA$$
  - Hai ma trận giao hoán $\iff [A, B] = O$.
  - Tính chất: phản đối xứng $[A, B] = -[B, A]$; vết của mọi giao hoán tử luôn bằng $0$: $\operatorname{tr}([A, B]) = 0$ (hệ quả: không tồn tại cặp ma trận hữu hạn chiều nào thỏa $AB - BA = I_n$!).

---

## 2. Ma trận nghịch đảo & Ma trận sơ cấp (2.2)

### 2.1. Định nghĩa
Ma trận vuông $A$ cấp $n$ là **khả nghịch** (invertible / nonsingular) nếu tồn tại ma trận vuông $C$ cấp $n$ sao cho:
$$CA = I_n \;\text{ và }\; AC = I_n$$
Khi đó $C$ là duy nhất và ký hiệu là $A^{-1}$. Ma trận không khả nghịch gọi là **suy biến** (singular).

### 2.2. Công thức nhanh cho ma trận $2 \times 2$
Cho $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Đặt $\det(A) = ad - bc$:
- $A$ khả nghịch $\iff ad - bc \neq 0$, và khi đó:
  $$A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$
  *(Mẹo nhớ: Đổi chỗ đường chéo chính $a \leftrightarrow d$, đổi dấu đường chéo phụ $-b, -c$, chia cho $ad-bc$).*

### 2.3. Các tính chất của ma trận nghịch đảo
1. Nếu $A$ khả nghịch thì hệ $A\mathbf{x} = \mathbf{b}$ có **nghiệm duy nhất** $\mathbf{x} = A^{-1}\mathbf{b}$ với mọi $\mathbf{b} \in \mathbb{R}^n$.
2. $(A^{-1})^{-1} = A$.
3. $(AB)^{-1} = B^{-1}A^{-1}$ *(đảo ngược thứ tự!)*.
4. $(A^T)^{-1} = (A^{-1})^T$.
5. $(cA)^{-1} = \frac{1}{c}A^{-1} \quad (c \neq 0)$.
6. $(A^k)^{-1} = (A^{-1})^k = A^{-k}$.

### 2.4. Ma trận sơ cấp (Elementary Matrices) & Thuật toán $[A \mid I] \sim [I \mid A^{-1}]$
- **Ma trận sơ cấp $E$** là ma trận thu được bằng cách thực hiện **đúng 1 phép biến đổi sơ cấp theo hàng** trên $I_n$.
- Thực hiện phép biến đổi đó lên $A$ tương đương với nhân bên trái: **$EA$**.
- Mọi ma trận sơ cấp $E$ đều **khả nghịch** (vì phép biến đổi hàng nào cũng hoàn tác được):
  - Ngược của $R_i + cR_j \to R_i$ là $R_i - cR_j \to R_i$.
  - Ngược của $R_i \leftrightarrow R_j$ là chính $R_i \leftrightarrow R_j$.
  - Ngược của $cR_i \to R_i$ là $\frac{1}{c}R_i \to R_i$.

> [!important] Thuật toán Gauss–Jordan tìm $A^{-1}$ (Định lý 5)
> $A$ khả nghịch $\iff A \sim I_n$ (là tích của các ma trận sơ cấp).
> Lập ma trận ghép $[A \mid I_n]$ và biến đổi sơ cấp theo hàng để đưa nửa trái về $I_n$:
> $$[A \mid I_n] \;\sim\; [I_n \mid A^{-1}]$$
> Nếu nửa trái xuất hiện hàng toàn $0$ thì $A$ **không khả nghịch**.

---

## 3. Định lý Ma trận Khả nghịch (IMT - Phần 1) & Ánh xạ khả nghịch (2.3)

Cho $A$ là ma trận vuông $n \times n$. Các mệnh đề sau là **tương đương** (hoặc cùng đúng, hoặc cùng sai):
- **(a)** $A$ khả nghịch.
- **(b)** $A$ tương đương theo hàng với $I_n$.
- **(c)** $A$ có $n$ vị trí chốt.
- **(d)** $A\mathbf{x} = \mathbf{0}$ chỉ có nghiệm tầm thường.
- **(e)** Các cột của $A$ độc lập tuyến tính.
- **(f)** Ánh xạ $T(\mathbf{x}) = A\mathbf{x}$ ($\mathbb{R}^n \to \mathbb{R}^n$) là **đơn ánh**.
- **(g)** $A\mathbf{x} = \mathbf{b}$ có ít nhất 1 nghiệm với mọi $\mathbf{b} \in \mathbb{R}^n$.
- **(h)** Các cột của $A$ sinh ra $\mathbb{R}^n$.
- **(i)** Ánh xạ $T(\mathbf{x}) = A\mathbf{x}$ ($\mathbb{R}^n \to \mathbb{R}^n$) là **toàn ánh**.
- **(j)** Tồn tại ma trận $C$ vuông cấp $n$ sao cho $CA = I_n$.
- **(k)** Tồn tại ma trận $D$ vuông cấp $n$ sao cho $AD = I_n$.
- **(l)** $A^T$ khả nghịch.

*(Xem đầy đủ toàn bộ 22 mệnh đề từ **(a)** đến **(v)** tại [[Định lý Ma trận Khả nghịch (IMT) & Bốn không gian con]]).*

> [!tip] Hệ quả vàng cho ma trận vuông
> Với $A, B$ **vuông cùng cấp $n$**: chỉ cần kiểm tra **1 phía** $AB = I_n$ (hoặc $BA = I_n$) là đủ kết luận cả $A$ và $B$ đều khả nghịch và $B = A^{-1}$. Tương tự, một ánh xạ tuyến tính $T: \mathbb{R}^n \to \mathbb{R}^n$ là đơn ánh $\iff$ toàn ánh $\iff$ khả nghịch!

---

## 4. Ma trận khối (Partitioned / Block Matrices) (2.4)

### 4.1. Nhân ma trận khối
Nếu $A = [A_{ik}]$ và $B = [B_{kj}]$ được phân hoạch tương thích (số cột của mỗi khối $A_{ik}$ bằng số hàng của khối $B_{kj}$), thì khối $(i,j)$ của $AB$ tính y như nhân ma trận thông thường:
$$(AB)_{ij} = \sum_k A_{ik} B_{kj}$$

### 4.2. Nghịch đảo của các ma trận khối đặc biệt (Rất hay hỏi thi!)
1. **Ma trận đường chéo khối** $\operatorname{diag}(A_{11}, \dots, A_{kk})$ khả nghịch $\iff$ tất cả $A_{ii}$ khả nghịch, và:
   $$\begin{bmatrix} A_{11} & O \\ O & A_{22} \end{bmatrix}^{-1} = \begin{bmatrix} A_{11}^{-1} & O \\ O & A_{22}^{-1} \end{bmatrix}$$
2. **Ma trận tam giác khối trên** $\begin{bmatrix} A_{11} & A_{12} \\ O & A_{22} \end{bmatrix}$ (với $A_{11}, A_{22}$ vuông khả nghịch):
   $$\begin{bmatrix} A_{11} & A_{12} \\ O & A_{22} \end{bmatrix}^{-1} = \begin{bmatrix} A_{11}^{-1} & -A_{11}^{-1} A_{12} A_{22}^{-1} \\ O & A_{22}^{-1} \end{bmatrix}$$
3. **Ma trận tam giác khối dưới đơn vị**:
   $$\begin{bmatrix} I & O \\ A & I \end{bmatrix}^{-1} = \begin{bmatrix} I & O \\ -A & I \end{bmatrix}$$

---

## 5. Phân tích ma trận $A = LU$ (2.5)

### 5.1. Định nghĩa
Cho $A$ cỡ $m \times n$ có thể đưa về dạng bậc thang $U$ **chỉ bằng các phép biến đổi cộng bội của hàng trên vào hàng dưới** ($R_i - cR_j \to R_i$ với $i > j$, không đổi hàng!). Khi đó:
$$A = LU$$
- $L$ ($m \times m$): ma trận **tam giác dưới** có toàn số $1$ trên đường chéo chính (**unit lower triangular**).
- $U$ ($m \times n$): ma trận dạng bậc thang theo hàng của $A$.

### 5.2. Thuật toán tìm $L$ và $U$ cực nhanh
Nếu quá trình khử Gauss dùng các phép $E_p \dots E_1 A = U$ thì:
$$L = E_1^{-1} E_2^{-1} \dots E_p^{-1}$$
**Mẹo thực hành điền thẳng $L$ không cần nhân ma trận $E_i^{-1}$**:
- Khi khử cột chốt $j$: mỗi phần tử nằm dưới chốt $a_{ij}$ bị triệt tiêu bằng phép $R_i - m_{ij} R_j \to R_i$ (tức $m_{ij} = \frac{\text{phần tử bị khử}}{\text{phần tử chốt}}$) thì đặt đúng số **$m_{ij}$** vào vị trí $(i, j)$ của $L$!
- *(Hoặc theo cách cột của Lay: lấy các vector cột chốt tại mỗi bước khử, chia mỗi vector cho phần tử chốt của chính nó rồi xếp làm các cột của $L$).*

### 5.3. Giải hệ $A\mathbf{x} = \mathbf{b}$ bằng $LU$ (2 bước siêu nhanh)
Khi $A = LU$, giải $LU\mathbf{x} = \mathbf{b}$ bằng cách đặt $\mathbf{y} = U\mathbf{x}$:
1. Giải **$L\mathbf{y} = \mathbf{b}$** bằng **thế xuôi** (forward substitution).
2. Giải **$U\mathbf{x} = \mathbf{y}$** bằng **thế ngược** (backward substitution).

---

## 6. Mô hình đầu vào – đầu ra Leontief (2.6)

- Nền kinh tế gồm $n$ ngành, $\mathbf{x} \in \mathbb{R}^n$ là vector sản lượng, $\mathbf{d} \in \mathbb{R}^n$ là vector nhu cầu cuối cùng, $C$ là **ma trận tiêu dùng** (cột $j$ là lượng đầu vào từ các ngành để ngành $j$ tạo 1 đơn vị đầu ra).
- Phương trình sản xuất:
  $$\mathbf{x} = C\mathbf{x} + \mathbf{d} \iff (I - C)\mathbf{x} = \mathbf{d}$$
- **Định lý Leontief**: Nếu $C, \mathbf{d}$ không âm và **tổng mỗi cột của $C$ đều nhỏ hơn $1$**, thì $(I - C)$ khả nghịch và nghiệm duy nhất $\mathbf{x} = (I - C)^{-1}\mathbf{d}$ có các thành phần không âm (và có thể xấp xỉ bởi chuỗi $\mathbf{x} \approx (I + C + C^2 + \dots + C^k)\mathbf{d}$).

---

## ⚠️ Lỗi thường gặp cần tránh
1. **Quên đảo thứ tự**: Viết $(AB)^{-1} = A^{-1}B^{-1}$ hoặc $(AB)^T = A^T B^T$ $\rightarrow$ **SAI**! Phải là $B^{-1}A^{-1}$ và $B^T A^T$.
2. **Dùng công thức khối sai vị trí**: Trong nghịch đảo $\begin{bmatrix} A_{11} & A_{12} \\ O & A_{22} \end{bmatrix}^{-1}$, góc trên phải là $-A_{11}^{-1} A_{12} A_{22}^{-1}$ — tuyệt đối giữ đúng thứ tự nhân trái/phải!
3. **Trong phân tích $LU$**: Nếu buộc phải đổi hàng ($R_i \leftrightarrow R_j$), dạng chuẩn là $PA = LU$ (với $P$ là ma trận hoán vị) chứ không phải $A = LU$.
