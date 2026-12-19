---
title: "[Pattern] Lý thuyết Module - Module trên PID, Phân rã Cấu trúc & Dạng chuẩn tắc Smith"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/module
aliases:
  - "[Pattern] Lý thuyết Module"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Module-Theory]]"
  - "[[Pattern-DS-Ring-Theory]]"
  - "[[Pattern-DS-Jordan-Form]]"
  - "[[Pattern-DS-Rational-Canonical]]"
priority: advanced
study_status: todo
---

# 📐 LÝ THUYẾT MODULE - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững cấu trúc module trên vành Iđêan chính (PID), định lý cấu trúc của module hữu hạn sinh (dạng nhân tử bất biến và dạng ước nguyên tố), ma trận biểu diễn quan hệ, thuật toán đưa về Dạng chuẩn tắc Smith (Smith Normal Form - SNF) qua các phép biến đổi sơ cấp trên PID, phân loại nhóm Abel hữu hạn sinh ($\mathbb{Z}$-module), và cầu nối giữa $K[x]$-module với dạng chuẩn tắc hữu tỷ và dạng Jordan của ma trận. Pattern **cao cấp, cốt lõi của đại số trừu tượng OLP** (DS 2026 Tuần 3-4, Kỷ yếu 2023, 2022, 2019).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: $R$-module, module tự do (Free module), hạng tự do (Free rank), phần tử xoắn (Torsion element), module xoắn (Torsion module), module hữu hạn sinh (Finitely generated module), vành Iđêan chính (PID), nhân tử bất biến (Invariant factors: $d_1 \mid d_2 \mid \dots \mid d_k$), ước nguyên tố (Elementary divisors: $p^e$), dạng chuẩn tắc Smith (Smith Normal Form - SNF), ma trận biểu diễn quan hệ (Relations / Presentation matrix), đa thức tối tiểu ($\mu_T(x)$), đa thức đặc trưng ($\chi_T(x)$), phân rã xyclic (Cyclic decomposition).
- **Vành cơ sở thường gặp**:
  - $R = \mathbb{Z}$: Module chính là **nhóm Abel**.
  - $R = K[x]$ ($K$ là trường): Module chính là **không gian vector $V$ cùng với một toán tử tuyến tính $T: V \to V$**.
- **Dạng toán OLP thường gặp**:
  - Tìm dạng chuẩn tắc Smith của ma trận số nguyên hoặc ma trận đa thức $xI - A$ trên $K[x]$
  - Phân tích cấu trúc của nhóm Abel hữu hạn sinh cho bởi các phần tử sinh và hệ thức liên hệ
  - Tìm các nhân tử bất biến $d_1 \mid d_2 \mid \dots \mid d_k$ và các ước nguyên tố của module
  - Phân tích module xoắn thành tổng trực tiếp các module con xyclic: $M \cong \bigoplus R/(d_i)$
  - Ứng dụng lý thuyết $K[x]$-module để tìm dạng chuẩn tắc hữu tỷ (Frobenius) và dạng chuẩn tắc Jordan

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định nghĩa Module và Module con Xoắn
Cho $R$ là vành giao hoán có đơn vị.
> **Định nghĩa**: Một **$R$-module** $M$ là một nhóm Abel $(M, +)$ cùng với một phép nhân vô hướng $R \times M \to M, (r, m) \mapsto rm$ thỏa mãn các tiên đề phân phối và kết hợp giống như không gian vector.

- **Module tự do (Free module)**: $M \cong R^n$, tồn tại cơ sở gồm các phần tử độc lập tuyến tính trên $R$.
- **Phần tử xoắn (Torsion element)**: Phần tử $m \in M$ được gọi là xoắn nếu tồn tại $r \in R \setminus \{0\}$ sao cho $rm = 0$.
- **Iđêan linh hóa (Annihilator)**: $\text{Ann}(m) = \{r \in R : rm = 0\}$. Với toàn bộ module: $\text{Ann}(M) = \{r \in R : rm = 0 \ \forall m \in M\}$.
- **Module con xoắn**: Tập hợp $T(M) = \{m \in M : \exists r \neq 0, rm = 0\}$ tạo thành một module con của $M$.
  - Nếu $T(M) = M$, ta nói $M$ là **module xoắn**.
  - Nếu $T(M) = \{0\}$, ta nói $M$ là **module không xoắn (torsion-free)**.
  - Vành thương $M / T(M)$ luôn là một module không xoắn.

### 2.2. Định lý Cấu trúc cho Module Hữu hạn sinh trên Vành PID
Cho $R$ là một vành Iđêan chính (PID) (như $\mathbb{Z}$ hoặc $K[x]$).

> [!theorem] **Định lý Cấu trúc - Dạng Nhân tử Bất biến (Invariant Factor Form)**
> Mọi $R$-module hữu hạn sinh $M$ đều phân rã duy nhất (sai khác đẳng cấu) thành tổng trực tiếp:
> $$ M \cong R^r \oplus R/(d_1) \oplus R/(d_2) \oplus \dots \oplus R/(d_k) $$
> trong đó:
> - $r \ge 0$ là một số nguyên không âm, được gọi là **hạng tự do (free rank)** của $M$.
> - $d_1, d_2, \dots, d_k$ là các phần tử khác 0, không khả nghịch trong $R$, thỏa mãn **chuỗi quan hệ chia hết nghiêm ngặt**:
>   $$ d_1 \mid d_2 \mid d_3 \mid \dots \mid d_k $$
> Các phần tử $d_1, \dots, d_k$ được gọi là **các nhân tử bất biến (Invariant Factors)** của $M$, và được xác định duy nhất sai khác các phần tử khả nghịch trong $R$.
> Thành phần xoắn: $T(M) \cong R/(d_1) \oplus \dots \oplus R/(d_k)$.
> Iđêan linh hóa của $M$: $\text{Ann}(M) = (d_k)$.

> [!theorem] **Định lý Cấu trúc - Dạng Ước Nguyên tố (Elementary Divisor Form)**
> Phân tích mỗi nhân tử bất biến $d_i$ thành tích các lũy thừa của các phần tử nguyên tố phân biệt trong vành PID:
> $$ d_i = u_i \cdot p_1^{e_{i1}} p_2^{e_{i2}} \dots p_s^{e_{is}} $$
> Khi đó theo Định lý Thặng dư Trung Hoa:
> $$ R/(d_i) \cong R/(p_1^{e_{i1}}) \oplus R/(p_2^{e_{i2}}) \oplus \dots \oplus R/(p_s^{e_{is}}) $$
> Từ đó module $M$ phân rã thành:
> $$ M \cong R^r \oplus \bigoplus_{j=1}^m R/(p_j^{e_j}) $$
> Các lũy thừa nguyên tố $p_j^{e_j}$ được gọi là **các ước nguyên tố (Elementary Divisors)** của $M$.

### 2.3. Dạng Chuẩn tắc Smith (Smith Normal Form - SNF)
Cho $R$ là vành PID. Xét ma trận $A \in M_{m \times n}(R)$.

> [!theorem] **Định lý Tồn tại Dạng chuẩn Smith**
> Tồn tại hai ma trận khả nghịch $P \in GL_m(R)$ và $Q \in GL_n(R)$ (tức $\det(P), \det(Q) \in R^\times$) sao cho:
> $$ P A Q = D = \begin{pmatrix} d_1 & 0 & 0 & \dots & 0 & 0 & \dots & 0 \\ 0 & d_2 & 0 & \dots & 0 & 0 & \dots & 0 \\ \vdots & \vdots & \ddots & \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \dots & d_k & 0 & 0 & \dots & 0 \\ 0 & 0 & \dots & 0 & 0 & 0 & \dots & 0 \\ \vdots & \vdots & \ddots & \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \dots & 0 & 0 & 0 & \dots & 0 \end{pmatrix}_{m \times n} $$
> với $d_1 \mid d_2 \mid \dots \mid d_k \neq 0$.
> Ma trận $D$ được gọi là **Dạng chuẩn tắc Smith** của $A$.

**Công thức Định thức con (Determinantal Divisors)**:
Gọi $\Delta_j(A)$ là ước chung lớn nhất (GCD) của tất cả các định thức con cấp $j \times j$ của ma trận $A$ (với $\Delta_0 = 1$). Khi đó:
$$ \Delta_j(A) = d_1 d_2 \dots d_j \quad (j = 1, \dots, k) $$
Do đó các nhân tử bất biến trên đường chéo của dạng chuẩn Smith được tính trực tiếp bởi:
$$ d_j = \frac{\Delta_j(A)}{\Delta_{j-1}(A)} \quad (j = 1, \dots, k) $$

### 2.4. Ma trận Biểu diễn Quan hệ (Presentation Matrix)
Giả sử $M$ là module hữu hạn sinh bởi $n$ phần tử $x_1, \dots, x_n$ trên vành PID $R$.
Tồn tại một đồng cấu toàn ánh $\pi: R^n \to M, e_j \mapsto x_j$.
Theo Định lý đồng cấu, $M \cong R^n / \ker(\pi)$.
Vì $R$ là PID (nên là vành Noether), submodule $\ker(\pi)$ cũng hữu hạn sinh bởi $m$ vector quan hệ $r_1, \dots, r_m \in R^n$.
Xếp các vector quan hệ thành các dòng (hoặc các cột) của ma trận quan hệ $A \in M_{m \times n}(R)$:
$$ M \cong \text{Coker}(A) = R^n / \text{Im}(A) $$
Nếu dạng chuẩn tắc Smith của $A$ có các phần tử khác không là $d_1, \dots, d_k$ (với $k = \text{rank}(A)$), thì:
$$ M \cong R^{n - k} \oplus R/(d_1) \oplus R/(d_2) \oplus \dots \oplus R/(d_k) $$
- Hạng tự do: $r = n - k = n - \text{rank}(A)$.
- Các thành phần có $d_i$ là đơn vị ($d_i \in R^\times$) thì $R/(d_i) \cong \{0\}$, bị triệt tiêu khỏi phân rã.

### 2.5. Hai Ứng dụng Trụ cột của Lý thuyết Module
1. **Phân loại Nhóm Abel Hữu hạn sinh ($R = \mathbb{Z}$)**:
   Mọi nhóm Abel hữu hạn sinh $G$ đều biểu diễn duy nhất dưới dạng:
   $$ G \cong \mathbb{Z}^r \oplus \mathbb{Z}/d_1\mathbb{Z} \oplus \mathbb{Z}/d_2\mathbb{Z} \oplus \dots \oplus \mathbb{Z}/d_k\mathbb{Z} \quad (d_1 \mid d_2 \mid \dots \mid d_k) $$
2. **Cấu trúc Không gian Vector qua $K[x]$-module ($R = K[x]$)**:
   Cho $T: V \to V$ là toán tử tuyến tính trên không gian vector $V$ hữu hạn chiều qua trường $K$.
   $V$ trở thành một $K[x]$-module qua phép nhân: $p(x) \cdot v = p(T)(v)$.
   - Ma trận quan hệ của $V$ dưới dạng $K[x]$-module chính là ma trận đặc trưng $xI - A$.
   - Dạng chuẩn Smith của $xI - A$ trên $K[x]$ là $\text{diag}(1, \dots, 1, d_1(x), \dots, d_k(x))$ với $d_1(x) \mid \dots \mid d_k(x)$.
   - Đa thức tối tiểu: $\mu_A(x) = d_k(x)$ (nhân tử bất biến lớn nhất).
   - Đa thức đặc trưng: $\chi_A(x) = \prod_{i=1}^k d_i(x)$.
   - Dạng chuẩn tắc hữu tỷ Frobenius: Ghép các khối ma trận bạn đồng hành (companion matrices) $C(d_i(x))$.

---

## 3. BẢNG SO SÁNH VÀ CHUYỂN ĐỔI: NHÂN TỬ BẤT BIẾN VS ƯỚC NGUYÊN TỐ

| Tiêu chí | Dạng Nhân tử Bất biến (Invariant Factors) | Dạng Ước nguyên tố (Elementary Divisors) |
|----------|------------------------------------------|-----------------------------------------|
| **Điều kiện đặc trưng** | $d_1 \mid d_2 \mid \dots \mid d_k$ (chuỗi chia hết) | Các lũy thừa nguyên tố $p_i^{a_i}$ |
| **Tính duy nhất** | Duy nhất hoàn toàn sai khác phần tử khả nghịch | Duy nhất hoàn toàn sai khác thứ tự |
| **Ứng dụng chính** | Dạng chuẩn tắc Smith, Dạng chuẩn tắc hữu tỷ | Dạng chuẩn tắc Jordan |
| **Quy tắc chuyển đổi: Ước nguyên tố $\to$ Nhân tử bất biến** | Với mỗi số nguyên tố $p$, sắp xếp các số mũ giảm dần. $d_k$ nhận lũy thừa cao nhất của mỗi $p$, $d_{k-1}$ nhận lũy thừa cao nhì,... | |
| **Quy tắc chuyển đổi: Nhân tử bất biến $\to$ Ước nguyên tố** | Phân tích mỗi $d_i$ thành tích lũy thừa các số nguyên tố phân biệt | |

---

## 4. THUẬT TOÁN ĐƯA MA TRẬN VỀ DẠNG CHUẨN TẮC SMITH

```mermaid
graph TD
    A[Cho ma trận A trên PID] --> B[Tìm phần tử khác 0 có độ đo chuẩn Euclid nhỏ nhất]
    B --> C[Đưa phần tử đó về vị trí 1,1 bằng đổi hàng và đổi cột]
    C --> D[Dùng phép chia có dư khử các phần tử cùng cột 1 và cùng hàng 1]
    D --> E{Còn phần tử nào trong ma trận không chia hết cho a_11?}
    E -- Còn --> F[Cộng cột chứa phần tử đó vào cột 1 rồi chia có dư lặp lại]
    E -- Hết --> G[Đã thu được a_11 chia hết toàn bộ ma trận con]
    G --> H[Đệ quy thực hiện trên ma trận con cấp nhỏ hơn]
```

---

## 5. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tìm Dạng chuẩn tắc Smith và Cấu trúc Nhóm Abel
> **Đề bài**: Cho nhóm Abel $G$ sinh bởi 3 phần tử $x_1, x_2, x_3$ thỏa mãn hệ phương trình liên hệ:
> $$ \begin{cases} 2x_1 + 4x_2 = 0 \\ 2x_2 + 2x_3 = 0 \\ 4x_1 + 2x_3 = 0 \end{cases} $$
> 1. Tìm ma trận biểu diễn quan hệ $A$ và đưa $A$ về dạng chuẩn tắc Smith.
> 2. Xác định các nhân tử bất biến và phân tích cấu trúc của nhóm $G$.
> 
> **Lời giải**:
> 1. Ma trận quan hệ $A \in M_{3 \times 3}(\mathbb{Z})$:
>    $$ A = \begin{pmatrix} 2 & 4 & 0 \\ 0 & 2 & 2 \\ 4 & 0 & 2 \end{pmatrix} $$
> 2. Thực hiện các phép biến đổi hàng và cột nguyên sơ cấp trên $\mathbb{Z}$:
>    - Hàng 3 $\leftarrow$ Hàng 3 - 2(Hàng 1):
>      $$ \begin{pmatrix} 2 & 4 & 0 \\ 0 & 2 & 2 \\ 0 & -8 & 2 \end{pmatrix} $$
>    - Cột 2 $\leftarrow$ Cột 2 - 2(Cột 1):
>      $$ \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 2 \\ 0 & -8 & 2 \end{pmatrix} $$
>    - Trên ma trận con cấp 2 ở góc dưới phải:
>      Cột 3 $\leftarrow$ Cột 3 - Cột 2:
>      $$ \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & -8 & 10 \end{pmatrix} $$
>    - Hàng 3 $\leftarrow$ Hàng 3 + 4(Hàng 2):
>      $$ \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 10 \end{pmatrix} $$
>    - Kiểm tra quan hệ chia hết: $d_1 = 2 \mid d_2 = 2 \mid d_3 = 10$.
>      Chuỗi chia hết $2 \mid 2 \mid 10$ hoàn toàn thỏa mãn!
> 
> 3. Ma trận chuẩn Smith:
>    $$ D = \text{diag}(2, 2, 10) $$
> 
> 4. Cấu trúc nhóm Abel:
>    - Hạng tự do: $r = n - \text{rank}(A) = 3 - 3 = 0$ (nhóm hữu hạn).
>    - Các nhân tử bất biến: $d_1 = 2, d_2 = 2, d_3 = 10$.
>    $$ G \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/10\mathbb{Z} $$
>    - Cấp của nhóm: $|G| = 2 \times 2 \times 10 = 40$.
>    - Dạng ước nguyên tố: Vì $10 = 2 \times 5$, theo CRT:
>      $$ G \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/5\mathbb{Z} $$

### Ví dụ 2: Dạng chuẩn Smith trên vành đa thức $K[x]$
> **Đề bài**: Cho ma trận $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix} \in M_3(\mathbb{Q})$.
> Tìm dạng chuẩn Smith của ma trận đặc trưng $xI - A$ trên vành $\mathbb{Q}[x]$.
> 
> **Lời giải**:
> 1. Ma trận đặc trưng:
>    $$ B(x) = xI - A = \begin{pmatrix} x-1 & -1 & 0 \\ 0 & x-1 & -1 \\ 0 & 0 & x-1 \end{pmatrix} $$
> 2. Tính các định thức con $\Delta_j(B)$:
>    - Cấp 1: Các phần tử của $B(x)$ chứa $-1 \in \mathbb{Q}^\times$.
>      Do $-1$ là một đơn vị (khả nghịch) trong $\mathbb{Q}[x]$, ước chung lớn nhất của mọi phần tử là $\Delta_1 = 1$.
>    - Cấp 2: Xét định thức con tạo bởi 2 hàng đầu và 2 cột cuối:
>      $$ \begin{vmatrix} -1 & 0 \\ x-1 & -1 \end{vmatrix} = (-1)(-1) - 0 = 1 \in \mathbb{Q}^\times $$
>      Vì tồn tại một định thức con cấp 2 bằng 1, ước chung lớn nhất của tất cả các định thức con cấp 2 là $\Delta_2 = 1$.
>    - Cấp 3: Định thức của toàn bộ ma trận tam giác trên:
>      $$ \Delta_3 = \det(B(x)) = (x-1)^3 $$
> 3. Tính các nhân tử bất biến theo công thức tỉ số định thức con:
>    $$ d_1(x) = \frac{\Delta_1}{\Delta_0} = \frac{1}{1} = 1 $$
>    $$ d_2(x) = \frac{\Delta_2}{\Delta_1} = \frac{1}{1} = 1 $$
>    $$ d_3(x) = \frac{\Delta_3}{\Delta_2} = \frac{(x-1)^3}{1} = (x-1)^3 $$
> 4. Kiểm tra chuỗi chia hết: $1 \mid 1 \mid (x-1)^3$.
>    Dạng chuẩn tắc Smith của $xI - A$:
>    $$ D(x) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & (x-1)^3 \end{pmatrix} $$
> 5. Ý nghĩa đại số:
>    - Module $\mathbb{Q}^3$ dưới tác động của $A$ chỉ có duy nhất một nhân tử bất biến thực sự là $d_3(x) = (x-1)^3$.
>    - Không gian là xyclic: $\mathbb{Q}^3 \cong \mathbb{Q}[x] / ((x-1)^3)$.
>    - Đa thức tối tiểu bằng đa thức đặc trưng: $\mu_A(x) = \chi_A(x) = (x-1)^3$.
>    - Khối Jordan cấp 3 duy nhất ứng với giá trị riêng 1: $J_3(1)$.

---

## 6. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Lý thuyết Module**
> - ❌ **Dùng phép chia trên trường khi biến đổi ma trận trên PID**: Trên $\mathbb{Z}$ hoặc $K[x]$, KHÔNG ĐƯỢC phép chia cho phần tử không khả nghịch! Chỉ được phép cộng bội nguyên (hoặc bội đa thức), hoán vị, hoặc nhân với đơn vị ($\pm 1$ trên $\mathbb{Z}$, hằng số khác không trên $K[x]$).
> - ❌ **Quên điều kiện chuỗi chia hết $d_1 \mid d_2 \mid \dots \mid d_k$**: Đưa ma trận về dạng đường chéo $\text{diag}(2, 3)$ là SAI dạng chuẩn Smith vì $2 \nmid 3$! Dạng chuẩn Smith đúng phải là $\text{diag}(1, 6)$ vì $\gcd(2, 3) = 1$ và $2 \times 3 = 6$.
> - ❌ **Nhầm lẫn giữa Hạng tự do và Kích thước ma trận**: Hạng tự do bằng $n - \text{rank}(A)$, trong đó $n$ là số phần tử sinh (số cột), không phải số hàng $m$!
> - ❌ **Nhầm lẫn các nhân tử bất biến của khối Jordan**: Nghĩ rằng ma trận $xI - J_n(\lambda)$ có các nhân tử bất biến là $(x-\lambda), (x-\lambda), \dots$ là hoàn toàn SAI! Khối Jordan $n \times n$ chỉ có DUY NHẤT một nhân tử bất biến khác 1 là $(x-\lambda)^n$, các nhân tử trước đó đều bằng 1.

---

## 7. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $M$ là một module hữu hạn sinh trên vành Iđêan chính $R$. Giả sử $M$ là module không xoắn ($T(M) = \{0\}$). Chứng minh $M$ là một module tự do ($M \cong R^r$).
> 
> **Lời giải**:
> 1. Vì $R$ là vành Iđêan chính (PID) và $M$ là $R$-module hữu hạn sinh, theo **Định lý Cấu trúc cho Module hữu hạn sinh trên PID**, tồn tại số nguyên không âm $r \ge 0$ và các phần tử khác không, không khả nghịch $d_1, \dots, d_k \in R$ thỏa mãn $d_1 \mid d_2 \mid \dots \mid d_k$ sao cho:
>    $$ M \cong R^r \oplus R/(d_1) \oplus R/(d_2) \oplus \dots \oplus R/(d_k) $$
> 2. Xét thành phần xoắn $T(M)$ của $M$:
>    Với mỗi thành phần $R/(d_i)$, xét phần tử $e_i = 1 + (d_i) \in R/(d_i)$.
>    Rõ ràng $e_i \neq 0$ trong $R/(d_i)$ vì $d_i$ không khả nghịch ($d_i \notin R^\times$).
>    Mặt khác, ta có:
>    $$ d_i \cdot e_i = d_i (1 + (d_i)) = d_i + (d_i) = 0 \in R/(d_i) $$
>    Vì $d_i \neq 0$, phần tử $e_i$ là một phần tử xoắn khác không của $M$.
> 3. Do đó, nếu $k \ge 1$ (tồn tại ít nhất một nhân tử bất biến $d_i$), thì thành phần xoắn $T(M) \neq \{0\}$.
> 4. Tuy nhiên, theo giả thiết của bài toán, $M$ là module không xoắn, tức là $T(M) = \{0\}$.
> 5. Mâu thuẫn này chứng tỏ $k = 0$, nghĩa là không tồn tại bất kỳ số hạng xoắn nào trong phân rã cấu trúc.
> 6. Khi đó đẳng thức phân rã rút gọn thành:
>    $$ M \cong R^r $$
>    với $r$ là số nguyên không âm.
> 7. **Kết luận**: $M$ là một module tự do có hạng bằng $r$.

---

## 8. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Module-Theory]]
- **File lý thuyết vành**: [[Pattern-DS-Ring-Theory]]
- **Chuyên đề Dạng chuẩn Jordan**: [[Pattern-DS-Jordan-Form]]
- **Chuyên đề Dạng chuẩn Hữu tỷ**: [[Pattern-DS-Rational-Canonical]]
- **MOC Đại số**: [[02-MOC-Dai-So#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (6 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]