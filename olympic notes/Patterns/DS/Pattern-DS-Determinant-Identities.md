---
title: "[Pattern] Định thức - Đồng nhất thức Cauchy-Binet, Phần bù Schur, Vandermonde & Circulant"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern] Đồng nhất thức định thức"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Determinant-Identities]]"
  - "[[Pattern-DS-Rank-Inequalities]]"
  - "[[Pattern-DS-Spectral-Theorem]]"
priority: core
study_status: todo
---

# 📐 ĐỊNH THỨC (DETERMINANT IDENTITIES) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững toàn bộ các đồng nhất thức định thức kinh điển và nâng cao trong đại số tuyến tính: Bổ đề định thức ma trận (Matrix Determinant Lemma), Định lý Sylvester cho định thức $\det(I_m + AB) = \det(I_n + BA)$, Phần bù Schur cho ma trận khối, Định thức khối khi có tính giao hoán $\det(AD - BC)$, Định lý Cauchy-Binet cho tích ma trận chữ nhật, các định thức đặc biệt (Vandermonde, Cauchy, Circulant, Tridiagonal qua hệ thức truy hồi), và Công thức Jacobi liên hệ giữa định thức và vết $\det(e^A) = e^{\operatorname{tr}(A)}$. Pattern **kinh điển, chiếm tỷ trọng điểm rất lớn trong kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2019, 2018, DS 2026 Tuần 1-3).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Định thức ($\det(A)$), đồng nhất thức Sylvester ($\det(I_m + AB) = \det(I_n + BA)$), Bổ đề định thức ma trận (Matrix Determinant Lemma: $\det(A + uv^T)$), phần bù Schur (Schur complement), ma trận khối giao hoán ($CD = DC$), định lý Cauchy-Binet, định thức Vandermonde ($V(x_1, \dots, x_n)$), định thức Cauchy ($C_{ij} = \frac{1}{x_i + y_j}$), ma trận Circulant (ma trận luân hoàn), ma trận Tridiagonal (ma trận ba đường chéo), hệ thức truy hồi tuyến tính, công thức Jacobi ($\det(e^A) = e^{\operatorname{tr}(A)}$), ma trận phụ hợp ($\operatorname{adj}(A)$).
- **Dạng toán OLP thường gặp**:
  - Tính định thức của ma trận nhiễu hạng 1 ($A + uv^T$) hoặc nhiễu hạng thấp ($A + UV^T$)
  - Tính định thức ma trận khối cấp $2n \times 2n$ thông qua phần bù Schur
  - Chứng minh tính giao hoán kéo theo công thức khối: $CD = DC \implies \det\begin{pmatrix} A & B \\ C & D \end{pmatrix} = \det(AD - BC)$
  - Ứng dụng định lý Cauchy-Binet tính $\det(AB)$ và chứng minh đẳng thức hình học (Lagrange identity)
  - Khảo sát ma trận circulant thông qua phép biến đổi Fourier rời rạc (DFT)
  - Thiết lập và giải phương trình sai phân cho định thức ma trận ba đường chéo
  - Tính đạo hàm của định thức theo biến tham số: $\frac{d}{dt}\det(A(t)) = \operatorname{tr}(\operatorname{adj}(A(t)) A'(t))$

---

## 2. CÁC ĐỒNG NHẤT THỨC VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Bổ đề Định thức Ma trận (Matrix Determinant Lemma)
Cho ma trận khả nghịch $A \in GL_n(F)$ và hai vector cột $u, v \in F^n$.
> [!theorem] **Bổ đề Định thức Ma trận (Hạng 1)**
> $$ \det(A + u v^T) = \det(A) (1 + v^T A^{-1} u) $$
> Trường hợp đặc biệt khi $A = I_n$:
> $$ \det(I_n + u v^T) = 1 + v^T u = 1 + \sum_{i=1}^n u_i v_i $$
> **Dạng tổng quát (Hạng $k$)**: Với $U, V \in M_{n \times k}(F)$:
> $$ \det(A + U V^T) = \det(A) \det(I_k + V^T A^{-1} U) $$

### 2.2. Đồng nhất thức Định thức Sylvester (Sylvester's Determinant Identity)
Cho hai ma trận hình chữ nhật $A \in M_{m \times n}(F)$ và $B \in M_{n \times m}(F)$.
> [!theorem] **Đồng nhất thức Định thức Sylvester**
> $$ \det(I_m + A B) = \det(I_n + B A) $$
> Mở rộng cho đa thức đặc trưng: Với mọi $\lambda \neq 0$:
> $$ \lambda^n \det(\lambda I_m - AB) = \lambda^m \det(\lambda I_n - BA) \iff \lambda^n \chi_{AB}(\lambda) = \lambda^m \chi_{BA}(\lambda) $$
> *Hệ quả*: Hai ma trận $AB$ và $BA$ có cùng tập hợp các giá trị riêng khác 0 (kể cả số bội đại số).

**Chứng minh qua Phân tích Ma trận Khối**:
Xét hai ma trận khối cấp $(m + n) \times (m + n)$:
$$ X = \begin{pmatrix} I_m & -A \\ 0 & I_n \end{pmatrix}, \qquad Y = \begin{pmatrix} I_m & A \\ B & I_n \end{pmatrix} $$
Tính tích $X Y$ và $Y X$:
$$ X Y = \begin{pmatrix} I_m & -A \\ 0 & I_n \end{pmatrix} \begin{pmatrix} I_m & A \\ B & I_n \end{pmatrix} = \begin{pmatrix} I_m - AB & 0 \\ B & I_n \end{pmatrix} \implies \det(XY) = \det(I_m - AB) $$
$$ Y X = \begin{pmatrix} I_m & A \\ B & I_n \end{pmatrix} \begin{pmatrix} I_m & -A \\ 0 & I_n \end{pmatrix} = \begin{pmatrix} I_m & 0 \\ B & I_n - BA \end{pmatrix} \implies \det(YX) = \det(I_n - BA) $$
Vì $\det(XY) = \det(YX)$, thay $B$ bởi $-B$ ta thu được ngay $\det(I_m + AB) = \det(I_n + BA)$.

### 2.3. Phần bù Schur (Schur Complement) cho Ma trận Khối
Xét ma trận khối $M = \begin{pmatrix} A & B \\ C & D \end{pmatrix}$ với $A \in M_m(F), D \in M_n(F), B \in M_{m \times n}(F), C \in M_{n \times m}(F)$.
> [!theorem] **Công thức Phần bù Schur**
> 1. Nếu khối $A$ khả nghịch: Khối $S_A = D - C A^{-1} B$ được gọi là **phần bù Schur của $A$ trong $M$**:
>    $$ \det\begin{pmatrix} A & B \\ C & D \end{pmatrix} = \det(A) \det(D - C A^{-1} B) $$
> 2. Nếu khối $D$ khả nghịch: Khối $S_D = A - B D^{-1} C$ được gọi là **phần bù Schur của $D$ trong $M$**:
>    $$ \det\begin{pmatrix} A & B \\ C & D \end{pmatrix} = \det(D) \det(A - B D^{-1} C) $$
> 3. Ma trận khối tam giác: Nếu $C = 0$ hoặc $B = 0$:
>    $$ \det\begin{pmatrix} A & B \\ 0 & D \end{pmatrix} = \det\begin{pmatrix} A & 0 \\ C & D \end{pmatrix} = \det(A) \det(D) $$

### 2.4. Định thức Ma trận Khối khi các Khối Giao hoán
> [!theorem] **Định lý Định thức Khối Giao hoán**
> Cho ma trận khối vuông $M = \begin{pmatrix} A & B \\ C & D \end{pmatrix}$ trong đó $A, B, C, D \in M_n(F)$ là các ma trận vuông cùng cấp.
> 1. Nếu $C$ và $D$ giao hoán với nhau ($C D = D C$):
>    $$ \det\begin{pmatrix} A & B \\ C & D \end{pmatrix} = \det(A D - B C) $$
> 2. Nếu $A$ và $C$ giao hoán với nhau ($A C = C A$):
>    $$ \det\begin{pmatrix} A & B \\ C & D \end{pmatrix} = \det(D A - C B) $$
> 3. Nếu $A$ và $B$ giao hoán với nhau ($A B = B A$):
>    $$ \det\begin{pmatrix} A & B \\ C & D \end{pmatrix} = \det(D A - B C) $$

### 2.5. Định lý Cauchy-Binet
Cho hai ma trận hình chữ nhật $A \in M_{m \times n}(F)$ và $B \in M_{n \times m}(F)$.
> [!theorem] **Định lý Cauchy-Binet**
> 1. Nếu $m > n$: Ma trận tích $AB \in M_m(F)$ có hạng $\operatorname{rank}(AB) \le n < m$, do đó:
>    $$ \det(AB) = 0 $$
> 2. Nếu $m \le n$:
>    $$ \det(AB) = \sum_{S \subseteq \{1, 2, \dots, n\}, \ |S| = m} \det(A_S) \det(B^S) $$
>    trong đó:
>    - $S = \{j_1 < j_2 < \dots < j_m\}$ là tập con gồm $m$ chỉ số cột.
>    - $A_S \in M_m(F)$ là ma trận con của $A$ tạo bởi các cột có chỉ số thuộc $S$.
>    - $B^S \in M_m(F)$ là ma trận con của $B$ tạo bởi các hàng có chỉ số thuộc $S$.
> 3. **Trường hợp đặc biệt ($B = A^T$)**:
>    $$ \det(A A^T) = \sum_{|S| = m} (\det(A_S))^2 \ge 0 $$
>    (Đẳng thức Lagrange tổng quát!).

### 2.6. Công thức Jacobi cho Định thức và Hàm mũ
> [!theorem] **Công thức Jacobi**
> 1. Cho $A \in M_n(\mathbb{C})$. Khi đó:
>    $$ \det(e^A) = e^{\operatorname{tr}(A)} $$
> 2. Đạo hàm của định thức theo biến phụ thuộc $t$: Cho $A(t)$ khả vi theo $t$. Khi đó:
>    $$ \frac{d}{dt} \det(A(t)) = \operatorname{tr}\left( \operatorname{adj}(A(t)) \cdot \frac{dA(t)}{dt} \right) $$
>    Nếu $A(t)$ khả nghịch:
>    $$ \frac{d}{dt} \det(A(t)) = \det(A(t)) \operatorname{tr}\left( A(t)^{-1} \frac{dA(t)}{dt} \right) $$

---

## 3. BẢNG TRA CỨU CÁC ĐỊNH THỨC ĐẶC BIỆT KINH ĐIỂN

| Loại ma trận | Cấu trúc tường minh | Công thức Định thức thu gọn | Kỹ thuật biến đổi chính |
|--------------|---------------------|-----------------------------|--------------------------|
| **Vandermonde** | $V_n = (x_i^{j-1})_{1 \le i, j \le n}$ | $\det V_n = \prod_{1 \le i < j \le n} (x_j - x_i)$ | Trừ dòng liên tiếp từ dưới lên: $H_k \leftarrow H_k - x_1 H_{k-1}$ |
| **Vandermonde Hợp thức** | Cột cuối là $x_i^{n}$ thay vì $x_i^{n-1}$ | $\det = \left(\prod_{i<j} (x_j - x_i)\right) \left(\sum_{k=1}^n x_k\right)$ | Khai triển đa thức biến phụ $P(x)$ |
| **Định thức Cauchy** | $C_{ij} = \frac{1}{x_i + y_j}$ | $\det C = \frac{\prod_{1 \le i < j \le n} (x_j - x_i)(y_j - y_i)}{\prod_{i=1}^n \prod_{j=1}^n (x_i + y_j)}$ | Trừ dòng $H_i - H_n$ rút nhân tử chung $\frac{x_n - x_i}{x_i + y_j}$ |
| **Định thức Circulant** | $C = \text{circ}(c_0, c_1, \dots, c_{n-1})$ | $\det C = \prod_{k=0}^{n-1} P(\omega^k)$ với $\omega = e^{2\pi i/n}$, $P(x) = \sum_{j=0}^{n-1} c_j x^j$ | Chéo hóa bằng ma trận Fourier rời rạc $F$ |
| **Ma trận Ba đường chéo (Tridiagonal)** | Đường chéo $a$, trên $b$, dưới $c$ | Hệ thức truy hồi: $D_n = a D_{n-1} - bc D_{n-2}$ với $D_1 = a, D_2 = a^2 - bc$ | Khai triển Laplace theo dòng cuối cùng |
| **Ma trận $aI_n + b J_n$** | Đường chéo $a+b$, ngoài chéo $b$ | $\det(aI_n + b J_n) = a^{n-1} (a + nb)$ | Cộng tất cả các cột vào cột 1 rồi rút $(a + nb)$ |

---

## 4. THUẬT TOÁN VÀ CHIẾN LƯỢC TÍNH ĐỊNH THỨC TRONG ĐỀ THI OLP

```mermaid
graph TD
    A["Nhận dạng cấu trúc ma trận"] --> B{"Ma trận có dạng đặc biệt?"}
    B -- "Ma trận aI + bJ hoặc A + uv^T" --> C["Dùng Matrix Determinant Lemma: det A (1 + v^T A^-1 u)"]
    B -- "Ma trận khối 2n x 2n" --> D{"Các khối có giao hoán?"}
    D -- "Có giao hoán CD=DC" --> E["Dùng det(AD - BC)"]
    D -- "Không giao hoán nhưng A khả nghịch" --> F["Dùng Phần bù Schur: det A det(D - C A^-1 B)"]
    B -- "Tích chữ nhật AB m <= n" --> G["Dùng Định lý Cauchy-Binet sum det A_S det B^S"]
    B -- "Ma trận 3 đường chéo" --> H["Khai triển Laplace lập hệ thức sai phân tuyến tính Dn = a Dn-1 - bc Dn-2"]
    B -- "Ma trận luân hoàn Circulant" --> I["Tìm giá trị riêng qua căn đơn vị: det = prod P(omega^k)"]
```

---

## 5. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính Định thức Ma trận Nhiễu Hạng 1 bằng Matrix Determinant Lemma
> **Đề bài**: Tính định thức của ma trận cấp $n$ sau:
> $$ A_n = \begin{pmatrix} 1 + a_1 & 1 & \dots & 1 \\ 1 & 1 + a_2 & \dots & 1 \\ \vdots & \vdots & \ddots & \vdots \\ 1 & 1 & \dots & 1 + a_n \end{pmatrix} $$
> với $a_1, a_2, \dots, a_n > 0$.
> 
> **Lời giải**:
> 1. Phân tích ma trận $A_n$ thành tổng ma trận đường chéo và ma trận hạng 1:
>    $$ A_n = D + u v^T $$
>    trong đó:
>    - $D = \text{diag}(a_1, a_2, \dots, a_n)$ là ma trận đường chéo khả nghịch (do $a_i > 0$).
>    - $u = v = (1, 1, \dots, 1)^T \in \mathbb{R}^n$.
> 2. Tính nghịch đảo của $D$:
>    $$ D^{-1} = \text{diag}\left(\frac{1}{a_1}, \frac{1}{a_2}, \dots, \frac{1}{a_n}\right) $$
> 3. Tính đại lượng vô hướng $v^T D^{-1} u$:
>    $$ v^T D^{-1} u = (1, \dots, 1) \begin{pmatrix} 1/a_1 \\ \vdots \\ 1/a_n \end{pmatrix} = \sum_{i=1}^n \frac{1}{a_i} $$
> 4. Áp dụng Bổ đề Định thức Ma trận (Matrix Determinant Lemma):
>    $$ \det(A_n) = \det(D + u v^T) = \det(D) (1 + v^T D^{-1} u) $$
> 5. Thay $\det(D) = \prod_{i=1}^n a_i$:
>    $$ \det(A_n) = \left( \prod_{i=1}^n a_i \right) \left( 1 + \sum_{i=1}^n \frac{1}{a_i} \right) = \prod_{i=1}^n a_i + \sum_{i=1}^n \prod_{j \neq i} a_j $$
>    Công thức tính toán nhanh gọn, chính xác tuyệt đối mà không cần khử Gauss phức tạp.

### Ví dụ 2: Định thức Ma trận Khối Giao hoán
> **Đề bài**: Cho ma trận khối cấp $2n$: $M = \begin{pmatrix} A & B \\ B & A \end{pmatrix}$ với $A, B \in M_n(\mathbb{R})$.
> 1. Tính $\det(M)$ theo $A$ và $B$.
> 2. Mở rộng cho ma trận phản đối xứng khối $N = \begin{pmatrix} A & -B \\ B & A \end{pmatrix}$ khi $AB = BA$.
> 
> **Lời giải**:
> 1. **Khảo sát ma trận $M = \begin{pmatrix} A & B \\ B & A \end{pmatrix}$**:
>    - Vì hai khối dưới là $C = B$ và $D = A$, ta có $C D = B A$ và $D C = A B$. Nếu $A, B$ chưa chắc giao hoán, ta dùng phép biến đổi khối sơ cấp:
>      Cộng dòng 2 vào dòng 1: $\begin{pmatrix} A + B & A + B \\ B & A \end{pmatrix}$.
>      Trừ cột 1 khỏi cột 2: $\begin{pmatrix} A + B & 0 \\ B & A - B \end{pmatrix}$.
>    - Đây là ma trận khối tam giác dưới! Định thức của ma trận khối tam giác bằng tích định thức các khối trên đường chéo:
>      $$ \det(M) = \det(A + B) \det(A - B) $$
>    - Công thức này đúng với **mọi cặp ma trận vuông $A, B$ bất kỳ** (không cần giả thiết $AB = BA$!).
> 2. **Khảo sát ma trận $N = \begin{pmatrix} A & -B \\ B & A \end{pmatrix}$ với $AB = BA$**:
>    - Các khối là $C = B, D = A$. Vì $AB = BA$, ta có $CD = BA = AB = DC$.
>    - Áp dụng Định lý Định thức Khối Giao hoán:
>      $$ \det(N) = \det(A D - (-B) C) = \det(A^2 + B^2) $$
>    - Cách tiếp cận số phức: Nhân khối dòng 2 với $i$ rồi cộng vào dòng 1:
>      $$ \det(N) = \det(A + iB) \det(A - iB) = |\det(A + iB)|^2 \ge 0 $$
>      Hệ quả: Với $A, B \in M_n(\mathbb{R})$ giao hoán, $\det\begin{pmatrix} A & -B \\ B & A \end{pmatrix} = \det(A^2 + B^2) \ge 0$.

### Ví dụ 3: Định thức Ma trận Luân hoàn (Circulant Matrix)
> **Đề bài**: Tính định thức của ma trận luân hoàn cấp 3:
> $$ C = \begin{pmatrix} a & b & c \\ c & a & b \\ b & c & a \end{pmatrix} $$
> 
> **Lời giải**:
> 1. Đa thức sinh liên kết với ma trận $C$:
>    $$ P(x) = a + b x + c x^2 $$
> 2. Căn bậc 3 của đơn vị: $\omega = e^{2\pi i/3} = -\frac{1}{2} + i \frac{\sqrt{3}}{2}$.
>    Các nghiệm của $x^3 = 1$ là: $1, \omega, \omega^2$.
> 3. Các giá trị riêng của ma trận circulant $C$ là:
>    - $\lambda_1 = P(1) = a + b + c$
>    - $\lambda_2 = P(\omega) = a + b \omega + c \omega^2$
>    - $\lambda_3 = P(\omega^2) = a + b \omega^2 + c \omega^4 = a + b \omega^2 + c \omega$
> 4. Định thức bằng tích các giá trị riêng:
>    $$ \det(C) = \lambda_1 \lambda_2 \lambda_3 = (a + b + c) (a + b \omega + c \omega^2) (a + b \omega^2 + c \omega) $$
> 5. Khai triển tích hai thừa số phức liên hợp:
>    $$ (a + b\omega + c\omega^2)(a + b\omega^2 + c\omega) = a^2 + b^2 + c^2 - ab - bc - ca $$
> 6. Kết hợp lại:
>    $$ \det(C) = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) = a^3 + b^3 + c^3 - 3abc $$
>    Đẳng thức phân tích nhân tử quen thuộc được chứng minh qua lý thuyết định thức circulant!

---

## 6. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển khi tính Định thức**
> - ❌ **Tùy tiện tách $\det(A + B) = \det(A) + \det(B)$**: Định thức KHÔNG có tính cộng tính! Phải dùng Matrix Determinant Lemma hoặc các phép biến đổi hàng/cột.
> - ❌ **Áp dụng công thức $\det\begin{pmatrix} A & B \\ C & D \end{pmatrix} = \det(AD - BC)$ khi các khối KHÔNG giao hoán**:
>   Công thức CHỈ ĐÚNG khi $CD = DC$ (hoặc $AC = CA$, $AB = BA$). Nếu các khối không giao hoán, công thức trên SAI HOÀN TOÀN!
>   *Phản ví dụ*: Chọn các khối ma trận không giao hoán sẽ dẫn đến $\det(AD - BC)$ không xác định được thứ tự nhân $AD$ hay $DA$.
> - ❌ **Quên điều kiện khả nghịch khi dùng Phần bù Schur**:
>   Công thức $\det M = \det(A) \det(D - CA^{-1}B)$ bắt buộc khối $A$ phải khả nghịch. Nếu $\det(A) = 0$, phải dùng biến đổi tương đương hoặc chuyển sang phần bù Schur của $D$.
> - ❌ **Nhầm lẫn trong Định lý Cauchy-Binet khi $m > n$**:
>   Nếu $A \in M_{m \times n}$ và $B \in M_{n \times m}$ với $m > n$, thì $\det(AB) = 0$ ngay lập tức, không cần tính toán tổng các định thức con!

---

## 7. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A \in M_n(\mathbb{R})$ thỏa mãn $A^2 + I_n = 0$. Chứng minh rằng cấp $n$ của ma trận phải là số chẵn ($n = 2k$) và $\det(A) = 1$.
> 
> **Lời giải**:
> 1. Từ giả thiết $A^2 + I_n = 0$, ta có:
>    $$ A^2 = -I_n $$
> 2. Lấy định thức hai vế của đẳng thức ma trận:
>    $$ \det(A^2) = \det(-I_n) $$
> 3. Áp dụng tính chất nhân tính của định thức và tính chất nhân vô hướng với ma trận cấp $n$:
>    - Vế trái: $\det(A^2) = (\det A)^2$.
>    - Vế phải: $\det(-I_n) = (-1)^n \det(I_n) = (-1)^n$.
> 4. Do đó ta có phương trình:
>    $$ (\det A)^2 = (-1)^n $$
> 5. Vì $A$ là ma trận thực ($A \in M_n(\mathbb{R})$), định thức $\det(A)$ phải là một số thực ($\det(A) \in \mathbb{R}$).
>    Bình phương của một số thực luôn không âm:
>    $$ (\det A)^2 \ge 0 $$
> 6. Suy ra:
>    $$ (-1)^n \ge 0 \implies (-1)^n = 1 $$
>    Điều này chứng tỏ $n$ bắt buộc phải là một số nguyên **chẵn**, tức $n = 2k$ với $k \in \mathbb{N}^*$.
> 7. Khi $n = 2k$, phương trình trở thành $(\det A)^2 = 1 \implies \det(A) = \pm 1$.
> 8. Để xác định chính xác dấu của $\det(A)$:
>    - Đa thức $P(x) = x^2 + 1$ triệt tiêu ma trận $A$: $P(A) = 0$.
>    - Do đó mọi giá trị riêng phức của $A$ đều phải là nghiệm của $x^2 + 1 = 0$, tức là chỉ có thể bằng $i$ hoặc $-i$.
>    - Vì $A$ là ma trận thực, các giá trị riêng phức không thực phải xuất hiện theo từng cặp liên hợp phức $(i, -i)$ với cùng số bội đại số $m$.
>    - Do đó, số lượng giá trị riêng bằng $i$ phải đúng bằng số lượng giá trị riêng bằng $-i$.
>    - Vì cấp của ma trận là $n = 2k$, số bội của mỗi giá trị riêng là $m = k$.
>    - Định thức của ma trận bằng tích tất cả các giá trị riêng:
>      $$ \det(A) = i^k \cdot (-i)^k = (i \cdot (-i))^k = (-i^2)^k = 1^k = 1 $$
> 9. **Kết luận**:
>    Cấp $n$ của ma trận phải là số chẵn và $\det(A) = 1$.

---

## 8. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Determinant-Identities]]
- **Chuyên đề Bất đẳng thức Hạng**: [[Pattern-DS-Rank-Inequalities]]
- **Chuyên đề Định lý Phổ**: [[Pattern-DS-Spectral-Theorem]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]