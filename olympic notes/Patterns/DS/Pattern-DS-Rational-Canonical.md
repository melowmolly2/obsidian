---
title: "[Pattern] Dạng chuẩn tắc Hữu tỷ - Ma trận Bạn đồng hành, Nhân tử Bất biến & Dạng chuẩn Smith"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern] Dạng chuẩn hữu tỷ"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Rational-Canonical]]"
  - "[[Pattern-DS-Jordan-Form]]"
  - "[[Pattern-DS-Module-Theory]]"
priority: advanced
study_status: todo
---

# 📐 DẠNG CHUẨN TẮC HỮU TỶ (RATIONAL CANONICAL FORM) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững lý thuyết phân tích ma trận trên trường bất kỳ $F$ (kể cả khi không đóng đại số, ví dụ $\mathbb{Q}$ hoặc $\mathbb{R}$), cấu trúc $F[x]$-module của không gian vector, ma trận bạn đồng hành (Companion Matrix), dạng chuẩn tắc hữu tỷ Frobenius (RCF), tính toán nhân tử bất biến qua dạng chuẩn tắc Smith của $xI - A$, vector xyclic, và ứng dụng tối quan trọng: tiêu chuẩn hai ma trận đồng dạng và định lý bảo toàn đồng dạng khi mở rộng trường (đồng dạng trên $\mathbb{C} \iff$ đồng dạng trên $\mathbb{R}$). Pattern **cao cấp, cốt lõi trong đại số tuyến tính nâng cao OLP** (DS 2026 Tuần 2-3, Kỷ yếu 2023, 2022, 2019, 2018).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Dạng chuẩn tắc hữu tỷ (Rational Canonical Form - RCF / Frobenius Normal Form), ma trận bạn đồng hành (Companion Matrix - $C(p)$), nhân tử bất biến (Invariant Factors: $d_1(x) \mid d_2(x) \mid \dots \mid d_k(x)$), ước nguyên tố (Elementary Divisors), đa thức đặc trưng ($\chi_A(x)$), đa thức tối tiểu ($\mu_A(x)$), dạng chuẩn tắc Smith (Smith Normal Form trên $F[x]$), vector xyclic (Cyclic Vector), không gian con xyclic, mở rộng trường và tính tương đương đại số.
- **Ưu thế vượt trội so với Dạng chuẩn Jordan**:
  - Dạng chuẩn Jordan **đòi hỏi** trường $F$ phải chứa toàn bộ giá trị riêng (phải đóng đại số như $\mathbb{C}$). Nếu ma trận có giá trị riêng vô tỷ hoặc phức mà xét trên $\mathbb{Q}$ hay $\mathbb{R}$, dạng chuẩn Jordan **không tồn tại**.
  - Dạng chuẩn tắc hữu tỷ **luôn tồn tại và duy nhất trên MỌI trường $F$**, không yêu cầu tìm nghiệm hay mở rộng trường!
- **Dạng toán OLP thường gặp**:
  - Tìm các nhân tử bất biến của ma trận $A$ bằng dạng chuẩn Smith của $xI - A$ trên $F[x]$
  - Viết dạng chuẩn tắc hữu tỷ Frobenius gồm các khối ma trận bạn đồng hành
  - Xác định điều kiện tồn tại vector xyclic (khi và chỉ khi $\mu_A(x) = \chi_A(x)$)
  - Chứng minh hai ma trận đồng dạng trên trường $F$
  - Chứng minh định lý: Nếu $A, B \in M_n(F)$ đồng dạng trên trường mở rộng $E \supset F$ (ví dụ $\mathbb{C} \supset \mathbb{R}$) thì $A, B$ đồng dạng ngay trên trường cơ sở $F$
  - Chuyển đổi qua lại giữa Dạng chuẩn tắc Hữu tỷ và Dạng chuẩn tắc Jordan trên $\mathbb{C}$

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Cấu trúc $F[x]$-Module và Phân rã Xyclic
Cho không gian vector hữu hạn chiều $V = F^n$ và toán tử tuyến tính $T: V \to V$ (biểu diễn bởi ma trận $A \in M_n(F)$).
Không gian $V$ trở thành một $F[x]$-module thông qua phép nhân vô hướng:
$$ p(x) \cdot v = p(T)(v) = p(A) v \quad (\forall p(x) \in F[x], v \in V) $$
Vì $F[x]$ là một vành Iđêan chính (PID) và $V$ là $F[x]$-module hữu hạn sinh, theo **Định lý cấu trúc cho Module trên PID**:
$$ V \cong F[x]/(d_1(x)) \oplus F[x]/(d_2(x)) \oplus \dots \oplus F[x]/(d_k(x)) $$
trong đó $d_1(x), \dots, d_k(x) \in F[x]$ là các đa thức monic (hệ số bậc cao nhất bằng 1), thỏa mãn **chuỗi chia hết**:
$$ d_1(x) \mid d_2(x) \mid \dots \mid d_k(x) $$
Các đa thức $d_1(x), \dots, d_k(x)$ (bỏ qua các đa thức bậc 0 bằng 1) được gọi là **các nhân tử bất biến (Invariant Factors)** của ma trận $A$.

> [!important] **Mối liên hệ giữa Nhân tử Bất biến, Đa thức Tối tiểu và Đa thức Đặc trưng**
> 1. **Đa thức tối tiểu**:
>    $$ \mu_A(x) = d_k(x) $$
>    (Đa thức tối tiểu chính là nhân tử bất biến lớn nhất!).
> 2. **Đa thức đặc trưng**:
>    $$ \chi_A(x) = \det(xI - A) = \prod_{i=1}^k d_i(x) = d_1(x) d_2(x) \dots d_k(x) $$
> 3. Tổng bậc của các nhân tử bất biến bằng cấp của ma trận:
>    $$ \sum_{i=1}^k \deg(d_i) = n $$

### 2.2. Ma trận Bạn đồng hành (Companion Matrix)
Cho đa thức monic bậc $d \ge 1$:
$$ p(x) = x^d + c_{d-1} x^{d-1} + \dots + c_1 x + c_0 \in F[x] $$

> **Định nghĩa**: **Ma trận bạn đồng hành** của $p(x)$, ký hiệu là $C(p)$, là ma trận vuông cấp $d$ có dạng chuẩn:
> $$ C(p) = \begin{pmatrix} 0 & 0 & \dots & 0 & -c_0 \\ 1 & 0 & \dots & 0 & -c_1 \\ 0 & 1 & \dots & 0 & -c_2 \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ 0 & 0 & \dots & 1 & -c_{d-1} \end{pmatrix}_{d \times d} $$
> (Đường chéo phụ dưới chứa toàn số 1, cột cuối cùng chứa các hệ số đổi dấu $-c_0, -c_1, \dots, -c_{d-1}$, các vị trí khác bằng 0).

> [!theorem] **Tính chất Đặc trưng của Ma trận Bạn đồng hành**
> 1. Đa thức đặc trưng và đa thức tối tiểu của $C(p)$ **trùng nhau** và đúng bằng $p(x)$:
>    $$ \chi_{C(p)}(x) = \mu_{C(p)}(x) = p(x) $$
> 2. Không gian $F^d$ dưới tác động của $C(p)$ là một **không gian con xyclic** sinh bởi vector cơ sở $e_1 = (1, 0, \dots, 0)^T$:
>    $$ \{e_1, C(p)e_1, C(p)^2 e_1, \dots, C(p)^{d-1} e_1\} = \{e_1, e_2, \dots, e_d\} $$
> 3. Ma trận $C(p)$ chỉ có duy nhất **một** nhân tử bất biến là $p(x)$.

### 2.3. Dạng Chuẩn tắc Hữu tỷ (Rational Canonical Form - RCF)
> [!theorem] **Định lý Tồn tại và Duy nhất Dạng chuẩn tắc Hữu tỷ**
> Cho $A \in M_n(F)$ với $F$ là trường bất kỳ. Tồn tại ma trận khả nghịch $P \in GL_n(F)$ sao cho:
> $$ P^{-1} A P = R = \begin{pmatrix} C(d_1) & 0 & \dots & 0 \\ 0 & C(d_2) & \dots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \dots & C(d_k) \end{pmatrix} = \text{diag}(C(d_1(x)), C(d_2(x)), \dots, C(d_k(x))) $$
> trong đó $d_1(x) \mid d_2(x) \mid \dots \mid d_k(x)$ là các nhân tử bất biến monic (bậc $\ge 1$) của $A$.
> Ma trận $R$ được gọi là **Dạng chuẩn tắc Hữu tỷ (Frobenius)** của $A$.
> Dạng chuẩn tắc hữu tỷ là **duy nhất** trên trường $F$.

### 2.4. Tính toán Nhân tử Bất biến qua Định thức con của $xI - A$
Xét ma trận đặc trưng $B(x) = xI - A \in M_n(F[x])$.
Gọi $\Delta_j(x)$ là ước chung lớn nhất (GCD chuẩn hóa monic) của tất cả các định thức con cấp $j \times j$ của $B(x)$ (quy ước $\Delta_0(x) = 1$).
Theo lý thuyết dạng chuẩn Smith trên vành PID $F[x]$:
$$ \Delta_j(x) = s_1(x) s_2(x) \dots s_j(x) \quad (j = 1, \dots, n) $$
trong đó $s_1(x) \mid s_2(x) \mid \dots \mid s_n(x)$ là các phần tử trên đường chéo của dạng chuẩn Smith.
Do đó:
$$ s_j(x) = \frac{\Delta_j(x)}{\Delta_{j-1}(x)} \quad (j = 1, \dots, n) $$
Tập hợp các đa thức $s_j(x)$ có bậc $\ge 1$ chính là **tập hợp các nhân tử bất biến $d_1(x), \dots, d_k(x)$** của $A$.

### 2.5. Vector Xyclic và Tiêu chuẩn Tồn tại
> **Định nghĩa**: Vector $v \in V$ được gọi là một **vector xyclic** đối với toán tử $T$ (hoặc ma trận $A$) nếu tập hợp:
> $$ \{v, Av, A^2 v, \dots, A^{n-1} v\} $$
> tạo thành một cơ sở của không gian vector $V = F^n$.

> [!theorem] **Tiêu chuẩn Tồn tại Vector Xyclic**
> Các mệnh đề sau là hoàn toàn tương đương:
> 1. Ma trận $A$ có một vector xyclic.
> 2. Đa thức tối tiểu trùng với đa thức đặc trưng: $\mu_A(x) = \chi_A(x)$.
> 3. Ma trận $A$ chỉ có duy nhất **một** nhân tử bất biến khác 1 (tức $d_1(x) = \dots = d_{n-1}(x) = 1$ và $d_n(x) = \chi_A(x)$).
> 4. Dạng chuẩn tắc hữu tỷ của $A$ chỉ gồm **một khối ma trận bạn đồng hành duy nhất**: $R = C(\chi_A)$.
> 5. Mọi giá trị riêng $\lambda$ của $A$ đều có bội hình học bằng 1: $\dim \ker(A - \lambda I) = 1$.

### 2.6. Định lý Đồng dạng Ma trận và Mở rộng Trường
> [!theorem] **Tiêu chuẩn Hai Ma trận Đồng dạng**
> Cho hai ma trận $A, B \in M_n(F)$. Hai ma trận $A$ và $B$ đồng dạng trên trường $F$ khi và chỉ khi chúng có **cùng tập hợp các nhân tử bất biến** (tương đương có cùng Dạng chuẩn tắc Hữu tỷ).

> [!theorem] **Định lý Bảo toàn Đồng dạng khi Mở rộng Trường (Field Extension Invariance)**
> Cho trường $F$ và một trường mở rộng $E \supset F$ (ví dụ $\mathbb{R} \subset \mathbb{C}$ hoặc $\mathbb{Q} \subset \mathbb{R}$).
> Cho hai ma trận $A, B \in M_n(F)$. Khi đó:
> $$ A \sim B \text{ trên trường } E \iff A \sim B \text{ trên trường } F $$
> *Ý nghĩa*: Nếu hai ma trận thực đồng dạng trên trường số phức $\mathbb{C}$, thì chúng **chắc chắn đồng dạng ngay trên trường số thực $\mathbb{R}$**!

---

## 3. BẢNG SO SÁNH: DẠNG CHUẨN TẮC HỮU TỶ VS DẠNG CHUẨN TẮC JORDAN

| Tiêu chí so sánh | Dạng chuẩn tắc Hữu tỷ (Frobenius / RCF) | Dạng chuẩn tắc Jordan (JNF) |
|------------------|-----------------------------------------|------------------------------|
| **Yêu cầu đối với trường $F$** | **Mọi trường bất kỳ** ($\mathbb{Q}, \mathbb{R}, \mathbb{C}, \mathbb{F}_p$) | Phải đóng đại số (hoặc $\chi_A$ phân rã hết trên $F$) |
| **Phân tích cơ sở** | Dạng nhân tử bất biến: $d_1 \mid d_2 \mid \dots \mid d_k$ | Dạng ước nguyên tố: $(x - \lambda_i)^{m_{ij}}$ |
| **Các khối cơ bản** | Khối ma trận bạn đồng hành $C(d_i(x))$ | Khối Jordan $J_k(\lambda) = \lambda I + N$ |
| **Đường chéo ma trận** | Toàn số 0 (chỉ có số 1 ở đường chéo phụ) | Chứa các giá trị riêng $\lambda_i$ |
| **Đa thức tối tiểu $\mu_A(x)$** | Nhân tử bất biến lớn nhất $d_k(x)$ | $\prod (x - \lambda_i)^{\max(m_{ij})}$ |
| **Đa thức đặc trưng $\chi_A(x)$** | Tích tất cả các nhân tử $\prod d_i(x)$ | $\prod (x - \lambda_i)^{\sum m_{ij}}$ |
| **Tính xyclic** | Chỉ có 1 khối bạn đồng hành $C(\chi_A)$ | Mỗi giá trị riêng chỉ có đúng 1 khối Jordan |
| **Độ phức tạp tính toán** | Chỉ cần biến đổi đại số / tìm GCD trong $F[x]$ | Bắt buộc phải giải nghiệm phương trình đặc trưng |

---

## 4. THUẬT TOÁN TÌM DẠNG CHUẨN TẮC HỮU TỶ

```mermaid
graph TD
    A["Cho ma trận A trong M_n F"] --> B["Lập ma trận đặc trưng B x = xI - A trong F x"]
    B --> C["Tính các định thức con Delta_j x = GCD các định thức cấp j x j"]
    C --> D["Tính s_j x = Delta_j x / Delta_j-1 x"]
    D --> E["Lấy các s_j x có bậc >= 1 làm các nhân tử bất biến d_1 | ... | d_k"]
    E --> F["Với mỗi d_i x = x^d + c_d-1 x^d-1 + ... + c_0, viết ma trận C d_i"]
    F --> G["Ghép các khối C d_i trên đường chéo chính thu được RCF"]
```

---

## 5. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tìm Nhân tử Bất biến và RCF của Ma trận Cấp 3
> **Đề bài**: Cho ma trận $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix} \in M_3(\mathbb{Q})$.
> 1. Tìm các nhân tử bất biến của $A$ trên $\mathbb{Q}[x]$.
> 2. Viết dạng chuẩn tắc hữu tỷ của $A$.
> 
> **Lời giải**:
> 1. Lập ma trận đặc trưng:
>    $$ B(x) = xI - A = \begin{pmatrix} x - 1 & -1 & 0 \\ 0 & x - 1 & 0 \\ 0 & 0 & x - 2 \end{pmatrix} $$
> 2. Tính các định thức con $\Delta_j(x)$ monic:
>    - Cấp 1: Các phần tử của $B(x)$ gồm có $-1 \in \mathbb{Q}^\times$.
>      Do đó $\Delta_1(x) = \gcd(\text{tất cả các phần tử}) = 1$.
>    - Cấp 2: Xét các định thức con $2 \times 2$:
>      - Hàng 1,2 và Cột 1,2: $(x - 1)^2 - 0 = (x - 1)^2$.
>      - Hàng 1,3 và Cột 1,3: $(x - 1)(x - 2)$.
>      - Hàng 2,3 và Cột 2,3: $(x - 1)(x - 2)$.
>      - Hàng 1,3 và Cột 2,3: $-1(x - 2) - 0 = -(x - 2)$.
>      Khoan! Xét định thức con của Hàng 1,2 và Cột 2,3: $\begin{vmatrix} -1 & 0 \\ x-1 & 0 \end{vmatrix} = 0$.
>      Xét định thức con của Hàng 1,3 và Cột 2,3: $\begin{vmatrix} -1 & 0 \\ 0 & x-2 \end{vmatrix} = -(x-2)$.
>      Xét định thức con của Hàng 2,3 và Cột 1,2: $\begin{vmatrix} 0 & x-1 \\ 0 & 0 \end{vmatrix} = 0$.
>      Tất cả các định thức con cấp 2 là: $(x-1)^2$, $(x-1)(x-2)$, và $-(x-2)$?
>      Kiểm tra lại: Cột 2 có $-1$, Cột 3 có $x-2$. Hàng 1 là $(-1, 0)$, Hàng 3 là $(0, x-2)$.
>      Định thức: $(-1)(x-2) - 0 = -(x-2)$.
>      Như vậy ta có hai định thức con là $(x-1)^2$ và $-(x-2)$.
>      Ước chung lớn nhất monic: $\gcd((x-1)^2, x-2) = 1$!
>      Khoan, kiểm tra lại ma trận $B(x)$:
>      $$ B(x) = \begin{pmatrix} x-1 & -1 & 0 \\ 0 & x-1 & 0 \\ 0 & 0 & x-2 \end{pmatrix} $$
>      - Hàng 1 là $(x-1, -1, 0)$.
>      - Hàng 2 là $(0, x-1, 0)$.
>      - Hàng 3 là $(0, 0, x-2)$.
>      Xét các định thức con cấp 2:
>      - Hàng 1, 2:
>        - Cột 1, 2: $(x-1)^2$.
>        - Cột 1, 3: $0$.
>        - Cột 2, 3: $0$.
>      - Hàng 1, 3:
>        - Cột 1, 2: $(x-1) \cdot 0 - (-1) \cdot 0 = 0$.
>        - Cột 1, 3: $(x-1)(x-2)$.
>        - Cột 2, 3: $-1(x-2) - 0 = -(x-2)$.
>      - Hàng 2, 3:
>        - Cột 1, 2: $0$.
>        - Cột 1, 3: $0$.
>        - Cột 2, 3: $(x-1)(x-2)$.
>      Các định thức con cấp 2 khác 0 là: $(x-1)^2, (x-1)(x-2), -(x-2)$.
>      Ước chung lớn nhất của $(x-1)^2$ và $x-2$ là $\gcd((x-1)^2, x-2) = 1$!
>      Nếu $\Delta_2(x) = 1$, thì $s_1 = 1, s_2 = 1, s_3 = \det(B(x)) = (x-1)^2(x-2)$.
>      Điều này có nghĩa là ma trận chỉ có DUY NHẤT 1 nhân tử bất biến $(x-1)^2(x-2)$?
>      Hãy kiểm tra lại: Nếu chỉ có 1 nhân tử bất biến thì $\mu_A(x) = (x-1)^2(x-2)$.
>      Tính $(A - I)^2(A - 2I)$:
>      $A - I = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, $(A - I)^2 = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} \neq 0$.
>      $(A - I)^2(A - 2I) = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} -1 & 1 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix} = 0$.
>      Vậy $\mu_A(x) = (x-1)^2(x-2) = \chi_A(x)$!
>      Chính xác! Ma trận này xyclic!
> 3. Các phần tử trên đường chéo Smith:
>    $$ s_1(x) = 1, \qquad s_2(x) = 1, \qquad s_3(x) = (x-1)^2(x-2) = x^3 - 4x^2 + 5x - 2 $$
> 4. Nhân tử bất biến duy nhất:
>    $$ d_1(x) = x^3 - 4x^2 + 5x - 2 $$
>    Hệ số: $c_0 = -2, c_1 = 5, c_2 = -4$.
> 5. Ma trận bạn đồng hành $C(d_1)$:
>    $$ R = C(d_1) = \begin{pmatrix} 0 & 0 & -c_0 \\ 1 & 0 & -c_1 \\ 0 & 1 & -c_2 \end{pmatrix} = \begin{pmatrix} 0 & 0 & 2 \\ 1 & 0 & -5 \\ 0 & 1 & 4 \end{pmatrix} $$
>    Đây chính là Dạng chuẩn tắc Hữu tỷ của $A$.

### Ví dụ 2: Phân biệt hai Ma trận Không Đồng dạng qua Nhân tử Bất biến
> **Đề bài**: Cho hai ma trận thực cấp 4:
> $$ A = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix} $$
> 1. Tìm các nhân tử bất biến của $A$ và $B$.
> 2. Viết dạng chuẩn tắc hữu tỷ của mỗi ma trận và kết luận tính đồng dạng.
> 
> **Lời giải**:
> 1. **Khảo sát ma trận $A$**:
>    - $A$ gồm hai khối Jordan lũy linh $J_2(0) \oplus J_2(0)$.
>    - Đa thức đặc trưng: $\chi_A(x) = x^4$.
>    - Đa thức tối tiểu: $\mu_A(x) = x^2$ (vì $A^2 = 0$ và $A \neq 0$).
>    - Hai khối có kích thước bằng nhau: các nhân tử bất biến là $d_1(x) = x^2$ và $d_2(x) = x^2$ (thỏa mãn $x^2 \mid x^2$ và $x^2 \cdot x^2 = x^4$).
>    - Ma trận bạn đồng hành của $x^2$: $C(x^2) = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$.
>    - Dạng chuẩn tắc hữu tỷ của $A$:
>      $$ R_A = \text{diag}(C(x^2), C(x^2)) = \begin{pmatrix} 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix} $$
> 2. **Khảo sát ma trận $B$**:
>    - $B$ gồm một khối $J_2(0)$ và hai khối $J_1(0)$.
>    - Đa thức đặc trưng: $\chi_B(x) = x^4$.
>    - Đa thức tối tiểu: $\mu_B(x) = x^2$.
>    - Các nhân tử bất biến phải thỏa mãn $d_1 \mid d_2 \mid d_3$ với $d_3 = x^2$ và $d_1 d_2 d_3 = x^4$:
>      Suy ra $d_1(x) = x, d_2(x) = x, d_3(x) = x^2$ (thỏa $x \mid x \mid x^2$ và $x \cdot x \cdot x^2 = x^4$).
>    - Dạng chuẩn tắc hữu tỷ của $B$:
>      $$ R_B = \text{diag}(C(x), C(x), C(x^2)) = \begin{pmatrix} 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix} $$
> 3. **Kết luận về tính đồng dạng**:
>    Mặc dù $A$ và $B$ có cùng đa thức đặc trưng $\chi(x) = x^4$ và cùng đa thức tối tiểu $\mu(x) = x^2$, nhưng tập hợp các nhân tử bất biến của chúng hoàn toàn khác nhau:
>    - $A$ có các nhân tử: $\{x^2, x^2\}$.
>    - $B$ có các nhân tử: $\{x, x, x^2\}$.
>    Theo định lý đồng dạng ma trận, $A$ và $B$ **không đồng dạng với nhau** trên bất kỳ trường nào!

---

## 6. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Dạng chuẩn tắc Hữu tỷ**
> - ❌ **Nhầm lẫn vị trí và dấu trong Ma trận Bạn đồng hành**: Với $p(x) = x^d + c_{d-1}x^{d-1} + \dots + c_0$, các phần tử cột cuối BẮT BUỘC mang dấu âm: $-c_0, -c_1, \dots, -c_{d-1}$. Quên dấu âm là sai toàn bộ ma trận!
> - ❌ **Quên chuẩn hóa Monic khi tìm dạng chuẩn Smith**: Trên $F[x]$, các nhân tử bất biến $d_i(x)$ bắt buộc phải có hệ số bậc cao nhất bằng 1 (monic). Không được để hệ số tự do như $2x^2 + 4x$.
> - ❌ **Nhầm lẫn giữa Nhân tử Bất biến và Ước nguyên tố**:
>   - Nhân tử bất biến: Thỏa mãn chuỗi chia hết $d_1 \mid d_2 \mid \dots \mid d_k$.
>   - Ước nguyên tố: Là các lũy thừa của đa thức bất khả quy $p(x)^e$.
> - ❌ **Cho rằng ma trận bạn đồng hành là dạng Jordan**: Khối bạn đồng hành $C(x^2+1) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ là ma trận hữu tỷ trên $\mathbb{R}$. Dạng Jordan của nó trên $\mathbb{C}$ là $\begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix}$. Không được đánh đồng hai dạng chuẩn tắc này!
> - ❌ **Nghĩ rằng $A \sim B$ trên $\mathbb{C}$ chưa chắc kéo theo $A \sim B$ trên $\mathbb{R}$**: Định lý bảo toàn mở rộng trường khẳng định chắc chắn chúng đồng dạng trên $\mathbb{R}$ vì các phép biến đổi Smith trên $\mathbb{R}[x]$ cho cùng kết quả như trên $\mathbb{C}[x]$.

---

## 7. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hai ma trận thực $A, B \in M_n(\mathbb{R})$. Giả sử tồn tại ma trận khả nghịch phức $P \in GL_n(\mathbb{C})$ sao cho $A = P B P^{-1}$ (tức $A$ và $B$ đồng dạng trên $\mathbb{C}$). Chứng minh rằng tồn tại ma trận khả nghịch thực $Q \in GL_n(\mathbb{R})$ sao cho $A = Q B Q^{-1}$ (tức $A$ và $B$ đồng dạng ngay trên $\mathbb{R}$).
> 
> **Lời giải (Cách 1: Tiếp cận qua Dạng chuẩn tắc Hữu tỷ)**:
> 1. Vì $A, B \in M_n(\mathbb{R})$, ta xét hai ma trận đặc trưng $xI - A$ và $xI - B$ trên vành đa thức hệ số thực $\mathbb{R}[x]$.
> 2. Các phép biến đổi hàng và cột sơ cấp đưa ma trận về dạng chuẩn tắc Smith chỉ sử dụng các phép toán số học (cộng, trừ, nhân, chia có dư) trên trường các hệ số.
> 3. Vì $\mathbb{R} \subset \mathbb{C}$, các ước chung lớn nhất monic $\Delta_j(x)$ của các định thức con cấp $j \times j$ tính trên $\mathbb{R}[x]$ trùng hoàn toàn với các ước chung lớn nhất tính trên $\mathbb{C}[x]$ (theo tính chất của thuật toán Euclid).
> 4. Do đó, các nhân tử bất biến $d_1(x) \mid d_2(x) \mid \dots \mid d_k(x)$ của ma trận $A$ trên $\mathbb{R}[x]$ và trên $\mathbb{C}[x]$ là hoàn toàn như nhau. Tương tự đối với ma trận $B$.
> 5. Theo giả thiết, $A$ và $B$ đồng dạng trên $\mathbb{C}$, nên chúng có cùng tập hợp các nhân tử bất biến trên $\mathbb{C}[x]$.
> 6. Từ đó suy ra $A$ và $B$ có cùng tập hợp các nhân tử bất biến trên $\mathbb{R}[x]$.
> 7. Do đó, $A$ và $B$ có cùng dạng chuẩn tắc hữu tỷ trên $\mathbb{R}$.
> 8. Vì cả $A$ và $B$ đều đồng dạng trên $\mathbb{R}$ với cùng một dạng chuẩn tắc hữu tỷ, theo tính chất bắc cầu, tồn tại ma trận khả nghịch thực $Q \in GL_n(\mathbb{R})$ sao cho $A = Q B Q^{-1}$.
> 
> *(Cách 2: Tách phần thực và ảo của ma trận $P = P_1 + i P_2$)*:
> 1. Ta có $A P = P B \iff A(P_1 + i P_2) = (P_1 + i P_2) B$.
> 2. Vì $A, B, P_1, P_2$ đều là các ma trận thực, đồng nhất phần thực và phần ảo:
>    $$ A P_1 = P_1 B \quad \text{và} \quad A P_2 = P_2 B $$
> 3. Với mọi số thực $t \in \mathbb{R}$, ta có:
>    $$ A (P_1 + t P_2) = (P_1 + t P_2) B $$
> 4. Xét đa thức biến thực: $g(t) = \det(P_1 + t P_2)$.
>    Vì $g(i) = \det(P_1 + i P_2) = \det(P) \neq 0$ (do $P$ khả nghịch), đa thức $g(t)$ không phải là đa thức không triệt tiêu.
> 5. Vì một đa thức khác không chỉ có hữu hạn nghiệm, tồn tại vô số số thực $t_0 \in \mathbb{R}$ sao cho $g(t_0) \neq 0$.
> 6. Đặt $Q = P_1 + t_0 P_2 \in M_n(\mathbb{R})$. Khi đó $\det(Q) \neq 0$, tức $Q \in GL_n(\mathbb{R})$ khả nghịch và thỏa mãn:
>    $$ A Q = Q B \iff A = Q B Q^{-1} $$
>    Bài toán được chứng minh hoàn toàn.

---

## 8. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Rational-Canonical]]
- **Chuyên đề Dạng chuẩn Jordan**: [[Pattern-DS-Jordan-Form]]
- **Chuyên đề Lý thuyết Module**: [[Pattern-DS-Module-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]