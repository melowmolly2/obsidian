---
title: "[Pattern] Tích Tensor - Tính chất Phổ dụng, Cơ sở, Phân rã Đối xứng & Phản đối xứng"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/khoang-gian-vector
aliases:
  - "[Pattern] Tích tensor"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Tensor-Product]]"
  - "[[Pattern-DS-Group-Representation]]"
  - "[[Pattern-DS-Module-Theory]]"
priority: advanced
study_status: todo
---

# 📐 TÍCH TENSOR (TENSOR PRODUCT) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững lý thuyết tích tensor của các không gian vector hữu hạn chiều, Tính chất phổ dụng (Universal Property), cơ sở và số chiều của $V \otimes W$, tích tensor của ánh xạ tuyến tính và tích Kronecker của ma trận $A \otimes B$, phân rã không gian tensor bậc 2 thành tổng trực tiếp của lũy thừa đối xứng $\operatorname{Sym}^2(V)$ và lũy thừa phản đối xứng $\wedge^2(V)$, đẳng cấu tự nhiên $V^* \otimes W \cong \operatorname{Hom}(V, W)$, khái niệm hạng tensor (Tensor Rank) và mối liên hệ với phân tích giá trị kỳ dị (SVD). Pattern **trừu tượng cao cấp, kết nối hình học đa tuyến tính và đại số đa tuyến tính trong kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2020, 2018, DS 2026 Tuần 4-5).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Tích tensor ($V \otimes W$), tensor thuần nhất / tensor đơn ($v \otimes w$), tính chất phổ dụng (Universal Property), ánh xạ song tuyến tính (Bilinear map: $B: V \times W \to X$), cơ sở tensor ($\{e_i \otimes f_j\}$), số chiều $\dim(V \otimes W) = \dim V \cdot \dim W$, tích tensor của ánh xạ tuyến tính ($T \otimes S$), tích Kronecker ($A \otimes B$), toán tử hoán vị ($\tau(v \otimes w) = w \otimes v$), lũy thừa đối xứng ($\operatorname{Sym}^2(V) = S^2(V)$), lũy thừa phản đối xứng ($\wedge^2(V) = \operatorname{Alt}^2(V)$), tích nêm ($v \wedge w = v \otimes w - w \otimes v$), không gian đối ngẫu ($V^*$), đẳng cấu chính tắc $V^* \otimes W \cong \operatorname{Hom}(V, W)$, hạng tensor (Tensor Rank / Decomposition Rank).
- **Dạng toán OLP thường gặp**:
  - Chứng minh sự tồn tại và duy nhất của ánh xạ tuyến tính xác định trên $V \otimes W$ thông qua tính chất phổ dụng
  - Biểu diễn một phần tử của $V \otimes W$ qua hệ cơ sở $\{e_i \otimes f_j\}$ và kiểm tra xem một tensor có phải là tensor thuần nhất ($v \otimes w$) hay không
  - Phân rã một tensor $t \in V \otimes V$ thành tổng của thành phần đối xứng $t_{\text{sym}} \in \operatorname{Sym}^2(V)$ và thành phần phản đối xứng $t_{\text{alt}} \in \wedge^2(V)$
  - Tính số chiều, viết cơ sở của $\operatorname{Sym}^2(V)$ và $\wedge^2(V)$
  - Tính vết, định thức và các giá trị riêng của tích Kronecker $A \otimes B$
  - Xác định hạng tensor (Tensor rank) của một tensor cấp 2 thông qua hạng của ma trận liên kết
  - Ứng dụng đẳng cấu $V^* \otimes W \cong \operatorname{Hom}(V, W)$ để chứng minh các định lý về ma trận hạng 1

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Tính chất Phổ dụng và Định nghĩa Tích Tensor
Cho hai không gian vector $V$ và $W$ trên cùng trường số $F$.
> **Định nghĩa thông qua Tính chất Phổ dụng**:
> **Tích tensor** của $V$ và $W$ là một không gian vector trên $F$, ký hiệu là $V \otimes W$, cùng với một ánh xạ song tuyến tính:
> $$ \otimes: V \times W \to V \otimes W, \qquad (v, w) \mapsto v \otimes w $$
> thỏa mãn **tính chất phổ dụng (Universal Property)**:
> Với mọi không gian vector $X$ trên $F$ và mọi ánh xạ song tuyến tính $B: V \times W \to X$, **tồn tại duy nhất** một ánh xạ tuyến tính $\widetilde{B}: V \otimes W \to X$ sao cho:
> $$ \widetilde{B}(v \otimes w) = B(v, w) \quad (\forall v \in V, w \in W) $$
> Tức là biểu đồ sau giao hoán: $\widetilde{B} \circ \otimes = B$.

```mermaid
graph LR
    VW["V x W"] -->|"otimes"| V_otimes_W["V otimes W"]
    VW -->|"B"| X["X"]
    V_otimes_W -->|"tilde B (Duy nhất)"| X
```

> [!important] **Các Quan hệ Song tuyến tính Cốt lõi của Tensor Thuần nhất**
> 1. $(v_1 + v_2) \otimes w = v_1 \otimes w + v_2 \otimes w$
> 2. $v \otimes (w_1 + w_2) = v \otimes w_1 + v \otimes w_2$
> 3. $(c v) \otimes w = v \otimes (c w) = c (v \otimes w) \quad (\forall c \in F)$
> 4. $v \otimes 0 = 0 \otimes w = 0_{V \otimes W}$
> 5. **Điều kiện triệt tiêu của tensor thuần nhất**:
>    $$ v \otimes w = 0 \iff v = 0 \text{ hoặc } w = 0 $$

### 2.2. Cơ sở và Số chiều của Tích Tensor
Cho $V$ và $W$ là hai không gian vector hữu hạn chiều trên $F$:
- Giả sử $\{e_1, e_2, \dots, e_n\}$ là một cơ sở của $V$ ($\dim V = n$).
- Giả sử $\{f_1, f_2, \dots, f_m\}$ là một cơ sở của $W$ ($\dim W = m$).

> [!theorem] **Định lý Cơ sở và Số chiều**
> Tập hợp gồm $n \times m$ phần tử:
> $$ \mathcal{B} = \{e_i \otimes f_j \mid 1 \le i \le n, \ 1 \le j \le m\} $$
> là một **cơ sở** của không gian vector $V \otimes W$.
> Do đó:
> $$ \dim(V \otimes W) = \dim V \cdot \dim W = n \cdot m $$
> Mọi phần tử $t \in V \otimes W$ đều được biểu diễn duy nhất dưới dạng:
> $$ t = \sum_{i=1}^n \sum_{j=1}^m a_{ij} (e_i \otimes f_j) $$
> trong đó $A = (a_{ij})_{n \times m} \in M_{n \times m}(F)$ là ma trận tọa độ của tensor $t$.

### 2.3. Tích Tensor của Ánh xạ Tuyến tính và Tích Kronecker
Cho hai ánh xạ tuyến tính $T: V_1 \to V_2$ và $S: W_1 \to W_2$.
Theo tính chất phổ dụng, ánh xạ song tuyến tính $(v, w) \mapsto T(v) \otimes S(w)$ cảm sinh một ánh xạ tuyến tính duy nhất:
$$ T \otimes S: V_1 \otimes W_1 \to V_2 \otimes W_2, \qquad (T \otimes S)(v \otimes w) = T(v) \otimes S(w) $$

> [!theorem] **Tính chất của Tích Kronecker của Ma trận**
> Nếu trong các cơ sở chọn trước, toán tử $T$ có ma trận $A \in M_{m \times n}(F)$ và toán tử $S$ có ma trận $B \in M_{p \times q}(F)$, thì ma trận của $T \otimes S$ chính là **tích Kronecker** $A \otimes B \in M_{mp \times nq}(F)$:
> $$ A \otimes B = \begin{pmatrix} a_{11} B & a_{12} B & \dots & a_{1n} B \\ a_{21} B & a_{22} B & \dots & a_{2n} B \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} B & a_{m2} B & \dots & a_{mn} B \end{pmatrix} $$
> **Các tính chất đại số quan trọng**:
> 1. **Nhân tính**: $(A \otimes B)(C \otimes D) = (AC) \otimes (BD)$
> 2. **Chuyển vị**: $(A \otimes B)^T = A^T \otimes B^T$
> 3. **Khả nghịch**: $(A \otimes B)^{-1} = A^{-1} \otimes B^{-1}$ (nếu $A, B$ khả nghịch)
> 4. **Hạng**: $\operatorname{rank}(A \otimes B) = \operatorname{rank}(A) \cdot \operatorname{rank}(B)$
> 5. **Vết (Trace)**: $\operatorname{tr}(A \otimes B) = \operatorname{tr}(A) \cdot \operatorname{tr}(B)$
> 6. **Định thức**: Với $A \in M_n, B \in M_m$:
>    $$ \det(A \otimes B) = (\det A)^m \cdot (\det B)^n $$
> 7. **Giá trị riêng**: Nếu $A$ có các giá trị riêng $\lambda_1, \dots, \lambda_n$ và $B$ có các giá trị riêng $\mu_1, \dots, \mu_m$, thì $A \otimes B$ có $n \cdot m$ giá trị riêng là:
>    $$ \{ \lambda_i \mu_j \mid 1 \le i \le n, \\ 1 \le j \le m \} $$

### 2.4. Phân rã Không gian Tensor Bậc 2: Đối xứng & Phản đối xứng
Xét không gian $V \otimes V$ với $\dim V = n$ trên trường $F$ có đặc số khác 2 ($\operatorname{char}(F) \neq 2$).
Xét toán tử hoán vị cơ sở $\tau: V \otimes V \to V \otimes V$ xác định bởi $\tau(v \otimes w) = w \otimes v$.
Rõ ràng $\tau^2 = \operatorname{id}$, nên các giá trị riêng của $\tau$ là $+1$ và $-1$.
- **Không gian con tensor đối xứng**:
  $$ \operatorname{Sym}^2(V) = S^2(V) = \{t \in V \otimes V \mid \tau(t) = t\} $$
  Cơ sở: $\{e_i \otimes e_i\}_{1 \le i \le n} \cup \{e_i \otimes e_j + e_j \otimes e_i\}_{1 \le i < j \le n}$.
  Số chiều:
  $$ \dim \operatorname{Sym}^2(V) = \binom{n+1}{2} = \frac{n(n+1)}{2} $$
- **Không gian con tensor phản đối xứng**:
  $$ \wedge^2(V) = \operatorname{Alt}^2(V) = \{t \in V \otimes V \mid \tau(t) = -t\} $$
  Cơ sở gồm các tích nêm: $\{e_i \wedge e_j = e_i \otimes e_j - e_j \otimes e_i\}_{1 \le i < j \le n}$.
  Số chiều:
  $$ \dim \wedge^2(V) = \binom{n}{2} = \frac{n(n-1)}{2} $$

> [!theorem] **Định lý Phân rã Trực tiếp**
> Khi $\operatorname{char}(F) \neq 2$, ta có phân rã tổng trực tiếp:
> $$ V \otimes V = \operatorname{Sym}^2(V) \oplus \wedge^2(V) $$
> Mọi tensor $t \in V \otimes V$ đều được phân tích duy nhất thành:
> $$ t = t_{\text{sym}} + t_{\text{alt}}, \qquad \text{với } t_{\text{sym}} = \frac{t + \tau(t)}{2}, \quad t_{\text{alt}} = \frac{t - \tau(t)}{2} $$
> Kiểm tra số chiều: $\frac{n(n+1)}{2} + \frac{n(n-1)}{2} = n^2 = \dim(V \otimes V)$.

### 2.5. Đẳng cấu Chính tắc $V^* \otimes W \cong \operatorname{Hom}(V, W)$ và Hạng Tensor
> [!theorem] **Đẳng cấu Tự nhiên giữa Tích Tensor và Ánh xạ Tuyến tính**
> Ánh xạ $\Phi: V^* \otimes W \to \operatorname{Hom}(V, W)$ xác định trên các tensor thuần nhất bởi:
> $$ \Phi(f \otimes w)(v) = f(v) w \quad (\forall f \in V^*, w \in W, v \in V) $$
> là một **đẳng cấu tuyến tính**.
> - Toán tử $\Phi(f \otimes w)$ là một toán tử **hạng 1** (nếu $f \neq 0, w \neq 0$).
> - **Khái niệm Hạng Tensor (Tensor Rank)**:
>   Với một tensor $t \in V \otimes W$, hạng của $t$, ký hiệu $\operatorname{rank}(t)$, là số nguyên dương $r$ nhỏ nhất sao cho $t$ viết được dưới dạng tổng của $r$ tensor thuần nhất:
>   $$ t = \sum_{k=1}^r v_k \otimes w_k $$
>   Dưới đẳng cấu $\Phi$, **hạng tensor của $t$ đúng bằng hạng của ánh xạ tuyến tính (hoặc ma trận) tương ứng**:
>   $$ \operatorname{rank}(t) = \operatorname{rank}(A_t) $$

---

## 3. THUẬT TOÁN & BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ thuật giải quyết mấu chốt |
|---------------|------------------------|----------------------------|
| **Xác định cơ sở và biểu diễn tensor** | Cơ sở tích $\{e_i \otimes f_j\}$ | Biểu diễn dưới dạng ma trận tọa độ $A = (a_{ij})$ |
| **Kiểm tra tensor thuần nhất (Pure tensor)** | Tiêu chuẩn hạng 1 | Tensor $t = \sum a_{ij} e_i \otimes f_j$ là thuần nhất $\iff \operatorname{rank}(A) = 1$ |
| **Phân rã Đối xứng / Phản đối xứng** | Toán tử đảo $\tau$ | Tính $t_{\text{sym}} = \frac{t + \tau(t)}{2}$ và $t_{\text{alt}} = \frac{t - \tau(t)}{2}$ |
| **Tính toán trên tích Kronecker $A \otimes B$** | Định lý phổ tích Kronecker | Giá trị riêng là $\lambda_i \mu_j$, $\operatorname{tr} = \operatorname{tr}(A)\operatorname{tr}(B)$, $\det = (\det A)^m (\det B)^n$ |
| **Xây dựng ánh xạ qua Universal Property** | Tính chất phổ dụng | Định nghĩa ánh xạ song tuyến tính trên $V \times W$, suy ra ánh xạ tuyến tính duy nhất |

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Xác định Cơ sở và Kiểm tra Tensor Thuần nhất
> **Đề bài**: Cho $V = \mathbb{R}^2$ có cơ sở $\{e_1, e_2\}$ và $W = \mathbb{R}^2$ có cơ sở $\{f_1, f_2\}$. Xét các phần tử sau trong $V \otimes W$:
> 1. $t_1 = e_1 \otimes f_1 + e_1 \otimes f_2 + e_2 \otimes f_1 + e_2 \otimes f_2$
> 2. $t_2 = e_1 \otimes f_1 + e_2 \otimes f_2$
> Hỏi phần tử nào là tensor thuần nhất? Tìm hạng tensor của mỗi phần tử.
> 
> **Lời giải**:
> 1. **Khảo sát $t_1$**:
>    - Nhóm các số hạng theo tính phân phối của tích tensor:
>      $$ t_1 = e_1 \otimes (f_1 + f_2) + e_2 \otimes (f_1 + f_2) = (e_1 + e_2) \otimes (f_1 + f_2) $$
>    - Đặt $v = e_1 + e_2 \in V$ và $w = f_1 + f_2 \in W$.
>    - Khi đó $t_1 = v \otimes w$.
>    - Do đó $t_1$ là một **tensor thuần nhất (pure tensor)** và có hạng tensor là $\operatorname{rank}(t_1) = 1$.
> 
> 2. **Khảo sát $t_2$**:
>    - Viết ma trận tọa độ của $t_2$ trong cơ sở $\{e_i \otimes f_j\}$:
>      $$ A_{t_2} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2 $$
>    - Hạng của ma trận tọa độ: $\operatorname{rank}(A_{t_2}) = 2$.
>    - Vì hạng tensor bằng hạng của ma trận liên kết, ta có $\operatorname{rank}(t_2) = 2 > 1$.
>    - Do đó $t_2$ **không thể biểu diễn dưới dạng một tensor thuần nhất** $v \otimes w$.
>    - Số lượng tensor thuần nhất tối thiểu cần để biểu diễn $t_2$ là 2.

### Ví dụ 2: Phân rã Đối xứng và Phản đối xứng của Tensor Bậc 2
> **Đề bài**: Trong không gian $V \otimes V$ với $V = \mathbb{R}^3$ có cơ sở $\{e_1, e_2, e_3\}$, xét tensor:
> $$ t = e_1 \otimes e_2 + 3 e_2 \otimes e_1 + 2 e_3 \otimes e_3 $$
> Tìm phân rã $t = t_{\text{sym}} + t_{\text{alt}}$ với $t_{\text{sym}} \in \operatorname{Sym}^2(V)$ và $t_{\text{alt}} \in \wedge^2(V)$.
> 
> **Lời giải**:
> 1. Áp dụng toán tử hoán vị $\tau(v \otimes w) = w \otimes v$ lên tensor $t$:
>    $$ \tau(t) = \tau(e_1 \otimes e_2) + 3 \tau(e_2 \otimes e_1) + 2 \tau(e_3 \otimes e_3) $$
>    $$ = e_2 \otimes e_1 + 3 e_1 \otimes e_2 + 2 e_3 \otimes e_3 $$
> 2. Thành phần đối xứng:
>    $$ t_{\text{sym}} = \frac{t + \tau(t)}{2} = \frac{1}{2} \left[ (1 + 3)(e_1 \otimes e_2 + e_2 \otimes e_1) + (2 + 2) e_3 \otimes e_3 \right] $$
>    $$ = 2 (e_1 \otimes e_2 + e_2 \otimes e_1) + 2 e_3 \otimes e_3 \in \operatorname{Sym}^2(V) $$
> 3. Thành phần phản đối xứng:
>    $$ t_{\text{alt}} = \frac{t - \tau(t)}{2} = \frac{1}{2} \left[ (1 - 3) e_1 \otimes e_2 + (3 - 1) e_2 \otimes e_1 + (2 - 2) e_3 \otimes e_3 \right] $$
>    $$ = -e_1 \otimes e_2 + e_2 \otimes e_1 = -(e_1 \otimes e_2 - e_2 \otimes e_1) = -e_1 \wedge e_2 \in \wedge^2(V) $$
> 4. Kiểm tra lại:
>    $$ t_{\text{sym}} + t_{\text{alt}} = [2(e_1 \otimes e_2 + e_2 \otimes e_1) + 2 e_3 \otimes e_3] + [e_2 \otimes e_1 - e_1 \otimes e_2] $$
>    $$ = (2 - 1) e_1 \otimes e_2 + (2 + 1) e_2 \otimes e_1 + 2 e_3 \otimes e_3 = e_1 \otimes e_2 + 3 e_2 \otimes e_1 + 2 e_3 \otimes e_3 = t \quad (\text{Chính xác!}) $$

### Ví dụ 3: Tính Vết và Định thức của Tích Kronecker
> **Đề bài**: Cho hai ma trận $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ và $B = \begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}$.
> 1. Tính vết $\operatorname{tr}(A \otimes B)$ và định thức $\det(A \otimes B)$.
> 2. Tìm tất cả các giá trị riêng của ma trận $A \otimes B$.
> 
> **Lời giải**:
> 1. **Tính vết và định thức**:
>    - Ma trận $A \in M_2(\mathbb{R})$ có vết $\operatorname{tr}(A) = 1 + 4 = 5$ và định thức $\det(A) = 1(4) - 2(3) = -2$.
>    - Ma trận $B \in M_2(\mathbb{R})$ có vết $\operatorname{tr}(B) = 2 + 3 = 5$ và định thức $\det(B) = 2(3) - 0(1) = 6$.
>    - Áp dụng các công thức tích Kronecker với $n = 2, m = 2$:
>      $$ \operatorname{tr}(A \otimes B) = \operatorname{tr}(A) \cdot \operatorname{tr}(B) = 5 \times 5 = 25 $$
>      $$ \det(A \otimes B) = (\det A)^2 \cdot (\det B)^2 = (-2)^2 \cdot 6^2 = 4 \times 36 = 144 $$
> 2. **Tìm các giá trị riêng**:
>    - Giá trị riêng của $A$: $\det(\lambda I - A) = \lambda^2 - 5\lambda - 2 = 0 \implies \lambda_{1, 2} = \frac{5 \pm \sqrt{33}}{2}$.
>    - Giá trị riêng của $B$: $B$ là ma trận tam giác dưới, nên các giá trị riêng là các phần tử trên đường chéo: $\mu_1 = 2, \mu_2 = 3$.
>    - Tập hợp 4 giá trị riêng của ma trận $A \otimes B \in M_4(\mathbb{R})$ là:
>      $$ \lambda_1 \mu_1 = 2 \left( \frac{5 + \sqrt{33}}{2} \right) = 5 + \sqrt{33} $$
>      $$ \lambda_1 \mu_2 = 3 \left( \frac{5 + \sqrt{33}}{2} \right) = \frac{15 + 3\sqrt{33}}{2} $$
>      $$ \lambda_2 \mu_1 = 2 \left( \frac{5 - \sqrt{33}}{2} \right) = 5 - \sqrt{33} $$
>      $$ \lambda_2 \mu_2 = 3 \left( \frac{5 - \sqrt{33}}{2} \right) = \frac{15 - 3\sqrt{33}}{2} $$
>    - Thử lại vết: $(5 + \sqrt{33}) + (5 - \sqrt{33}) + \frac{15+3\sqrt{33}}{2} + \frac{15-3\sqrt{33}}{2} = 10 + 15 = 25$ (khớp hoàn toàn!).

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Tích Tensor**
> - ❌ **Đánh đồng tích tensor $V \otimes W$ với tích Descartes $V \times W$**:
>   $V \times W$ có số chiều là $\dim V + \dim W$, trong khi $V \otimes W$ có số chiều là $\dim V \cdot \dim W$. Hai không gian này hoàn toàn khác nhau!
> - ❌ **Cho rằng mọi tensor đều có dạng $v \otimes w$**:
>   Dạng $v \otimes w$ chỉ là **tensor thuần nhất (hạng 1)**. Phần lớn các tensor trong $V \otimes W$ là tổ hợp tuyến tính của nhiều tensor thuần nhất và không thể viết dưới dạng $v \otimes w$.
> - ❌ **Nhầm lẫn tính giao hoán: Viết $v \otimes w = w \otimes v$**:
>   Tích tensor nói chung **không có tính giao hoán**! $v \otimes w \neq w \otimes v$ trừ khi $v, w$ cùng phương hoặc tensor thuộc $\operatorname{Sym}^2(V)$.
> - ❌ **Quên điều kiện đặc số khác 2 trong phân rã $\operatorname{Sym}^2 \oplus \wedge^2$**:
>   Công thức phân tích $t = \frac{t + \tau(t)}{2} + \frac{t - \tau(t)}{2}$ đòi hỏi trường $F$ phải có phần tử $\frac{1}{2}$, tức $\operatorname{char}(F) \neq 2$. Trên trường đặc số 2, phân rã này không tồn tại.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hai không gian vector $V$ và $W$ trên trường $F$. Lấy $v \in V$ và $w \in W$.
> Chứng minh rằng:
> $$ v \otimes w = 0_{V \otimes W} \iff v = 0_V \text{ hoặc } w = 0_W $$
> 
> **Lời giải**:
> 1. **Chiều thuận ($\Longleftarrow$)**:
>    - Giả sử $v = 0_V$.
>      Do tính chất song tuyến tính của phép nhân tensor:
>      $$ 0_V \otimes w = (0 \cdot 0_V) \otimes w = 0 \cdot (0_V \otimes w) = 0_{V \otimes W} $$
>    - Tương tự, nếu $w = 0_W$, ta có $v \otimes 0_W = 0_{V \otimes W}$.
>    - Vậy chiều đảo được chứng minh.
> 
> 2. **Chiều đảo ($\implies$)**:
>    - Ta chứng minh bằng phản chứng: Giả sử $v \neq 0_V$ và $w \neq 0_W$. Ta sẽ chứng minh $v \otimes w \neq 0_{V \otimes W}$.
>    - Vì $v \neq 0_V$, theo định lý cơ sở, tồn tại một dạng tuyến tính $f \in V^*$ sao cho:
>      $$ f(v) = 1 \neq 0 $$
>      (xây dựng bằng cách chọn cơ sở chứa $v$ và định nghĩa $f(v) = 1$, nhận giá trị 0 trên các vector cơ sở khác).
>    - Tương tự, vì $w \neq 0_W$, tồn tại một dạng tuyến tính $g \in W^*$ sao cho:
>      $$ g(w) = 1 \neq 0 $$
>    - Xét ánh xạ:
>      $$ B: V \times W \to F, \qquad B(x, y) = f(x) g(y) $$
>      Dễ thấy $B$ là một dạng song tuyến tính trên $V \times W$.
>    - Theo **Tính chất Phổ dụng của Tích Tensor**, tồn tại duy nhất một ánh xạ tuyến tính $\widetilde{B}: V \otimes W \to F$ sao cho:
>      $$ \widetilde{B}(x \otimes y) = B(x, y) = f(x) g(y) \quad (\forall x \in V, y \in W) $$
>    - Tác động ánh xạ tuyến tính $\widetilde{B}$ lên phần tử $v \otimes w$:
>      $$ \widetilde{B}(v \otimes w) = f(v) g(w) = 1 \cdot 1 = 1 \neq 0 $$
>    - Vì một ánh xạ tuyến tính luôn biến phần tử 0 thành phần tử 0 ($\widetilde{B}(0_{V \otimes W}) = 0$), mà $\widetilde{B}(v \otimes w) = 1 \neq 0$, ta bắt buộc phải có:
>      $$ v \otimes w \neq 0_{V \otimes W} $$
>    - Mâu thuẫn này chứng tỏ giả thiết phản chứng là sai.
> 
> **Kết luận**: $v \otimes w = 0$ khi và chỉ khi $v = 0$ hoặc $w = 0$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Tensor-Product]]
- **Chuyên đề Biểu diễn Nhóm**: [[Pattern-DS-Group-Representation]]
- **Chuyên đề Lý thuyết Module**: [[Pattern-DS-Module-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#2️⃣ KHÔNG GIAN VECTOR & BIẾN ĐỔI TUYẾN TÍNH (Nâng cao - Cốt lõi)]]
- **INDEX Master**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]
