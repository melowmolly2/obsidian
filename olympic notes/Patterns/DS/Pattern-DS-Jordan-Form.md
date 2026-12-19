---
title: "[Pattern] Dạng chuẩn tắc Jordan - Khối Jordan, Đa thức Tối tiểu & Hàm ma trận"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern] Dạng chuẩn tắc Jordan"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Jordan-Form]]"
  - "[[Pattern-DS-Spectral-Theorem]]"
  - "[[Pattern-DS-Rational-Canonical]]"
priority: core
study_status: todo
---

# 📐 DẠNG CHUẨN TẮC JORDAN (JORDAN CANONICAL FORM) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững lý thuyết phân tích ma trận về dạng chuẩn tắc Jordan $A = P J P^{-1}$, xác định số lượng và kích thước các khối Jordan qua dãy số chiều hạch $\dim \ker(A - \lambda I)^k$, mối liên hệ mật thiết với đa thức tối tiểu $\mu_A(x)$ và tiêu chuẩn chéo hóa, thuật toán xây dựng xích vector riêng suy rộng (Jordan chain), và ứng dụng tính lũy thừa $A^n$, khai căn $\sqrt{A}$, logarit $\ln(A)$, mũ ma trận $e^{At}$ để giải hệ phương trình vi phân tuyến tính. Pattern **kinh điển, xuất hiện với tần suất cực cao trong OLP** (Kỷ yếu 2023, 2022, 2019, 2018, DS 2026 Tuần 3-4).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Dạng chuẩn tắc Jordan (Jordan Canonical / Normal Form), khối Jordan ($J_k(\lambda)$), đa thức đặc trưng ($\chi_A(\lambda)$), đa thức tối tiểu ($\mu_A(\lambda)$), bội số đại số (Algebraic Multiplicity - AM), bội số hình học (Geometric Multiplicity - GM), vector riêng suy rộng (Generalized Eigenvector), xích Jordan (Jordan Chain), ma trận chuyển cơ sở $P$, mũ ma trận ($e^{At}$), lũy thừa ma trận ($A^n$), ma trận lũy linh (Nilpotent matrix), phân rã Jordan-Chevalley ($A = D + N$).
- **Điều kiện áp dụng**: Trường cơ sở $K$ đóng đại số (như $\mathbb{C}$) hoặc trường mà đa thức đặc trưng $\chi_A(x)$ phân rã hoàn toàn thành các nhân tử bậc nhất.
- **Dạng toán OLP thường gặp**:
  - Tìm dạng chuẩn tắc Jordan $J$ và ma trận đồng dạng $P$ sao cho $A = P J P^{-1}$
  - Xác định kích thước các khối Jordan dựa vào hiệu số hạng $\text{rank}(A - \lambda I)^{k-1} - \text{rank}(A - \lambda I)^k$
  - Tìm đa thức tối tiểu $\mu_A(x)$ từ dạng Jordan và ngược lại
  - Kiểm tra điều kiện ma trận chéo hóa được qua đa thức tối tiểu (không có nghiệm bội)
  - Tính mũ ma trận $e^{At}$ để giải bài toán Cauchy cho hệ phương trình vi phân $\mathbf{x}'(t) = A \mathbf{x}(t)$
  - Tính lũy thừa tổng quát $A^n$ và hàm giải tích của ma trận $f(A)$
  - Chứng minh hai ma trận đồng dạng khi và chỉ khi chúng có cùng dạng chuẩn tắc Jordan

---

## 2. CÁC ĐỊNH NGHĨA VÀ CÔNG THỨC CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Khối Jordan và Định lý Dạng chuẩn tắc Jordan
> **Định nghĩa**: Một **khối Jordan cấp $k$** ứng với giá trị riêng $\lambda$, ký hiệu là $J_k(\lambda)$, là ma trận vuông cấp $k$ có dạng:
> $$ J_k(\lambda) = \begin{pmatrix} \lambda & 1 & 0 & \dots & 0 \\ 0 & \lambda & 1 & \dots & 0 \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ 0 & 0 & \dots & \lambda & 1 \\ 0 & 0 & \dots & 0 & \lambda \end{pmatrix}_{k \times k} = \lambda I_k + N_k $$
> trong đó $N_k$ là ma trận lũy linh dịch chuyển (nilpotent shift matrix) thỏa mãn $N_k^k = 0$ và $N_k^{k-1} \neq 0$.

> [!theorem] **Định lý Dạng chuẩn tắc Jordan**
> Cho $A \in M_n(\mathbb{C})$. Tồn tại ma trận khả nghịch $P \in GL_n(\mathbb{C})$ sao cho:
> $$ A = P J P^{-1} $$
> trong đó $J$ là ma trận đường chéo khối gồm các khối Jordan:
> $$ J = \text{diag}(J_{k_1}(\lambda_1), J_{k_2}(\lambda_2), \dots, J_{k_m}(\lambda_m)) = \begin{pmatrix} J_{k_1}(\lambda_1) & 0 & \dots & 0 \\ 0 & J_{k_2}(\lambda_2) & \dots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \dots & J_{k_m}(\lambda_m) \end{pmatrix} $$
> Dạng chuẩn Jordan $J$ là **duy nhất** sai khác thứ tự sắp xếp các khối trên đường chéo.

### 2.2. Bội số Đại số, Bội số Hình học và Số lượng Khối Jordan
Cho $\lambda$ là một giá trị riêng của $A \in M_n(\mathbb{C})$.
- **Bội số đại số (Algebraic Multiplicity - $\text{AM}(\lambda)$)**: Số bội của nghiệm $\lambda$ trong đa thức đặc trưng $\chi_A(x) = \det(xI - A)$.
  $$ \text{AM}(\lambda) = \text{Tổng kích thước của tất cả các khối Jordan ứng với } \lambda $$
- **Bội số hình học (Geometric Multiplicity - $\text{GM}(\lambda)$)**: Số chiều của không gian riêng thực sự $\ker(A - \lambda I)$.
  $$ \text{GM}(\lambda) = \dim \ker(A - \lambda I) = n - \text{rank}(A - \lambda I) $$
  $$ \text{GM}(\lambda) = \text{Số lượng khối Jordan ứng với } \lambda $$
- Bất đẳng thức nền tảng:
  $$ 1 \le \text{GM}(\lambda) \le \text{AM}(\lambda) \le n $$
  - Nếu $\text{GM}(\lambda) = \text{AM}(\lambda)$ với mọi giá trị riêng $\lambda$, ma trận $A$ **chéo hóa được** (mọi khối Jordan đều có kích thước $1 \times 1$).
  - Nếu tồn tại $\lambda$ sao cho $\text{GM}(\lambda) < \text{AM}(\lambda)$, ma trận $A$ **không chéo hóa được** (tồn tại ít nhất một khối Jordan có kích thước $\ge 2$).

### 2.3. Công thức Xác định Kích thước Từng Khối Jordan
Đặt $r_k = \text{rank}(A - \lambda I)^k$ và $d_k = \dim \ker(A - \lambda I)^k = n - r_k$ (với quy ước $r_0 = n, d_0 = 0$).
Dãy số $d_k$ là một dãy tăng ngặt rồi dừng: $0 < d_1 < d_2 < \dots < d_p = d_{p+1} = \dots = \text{AM}(\lambda)$.

| Đại lượng | Ý nghĩa hình học | Công thức tính toán |
|-----------|-------------------|---------------------|
| **$d_1 = n - r_1$** | Tổng số khối Jordan ứng với $\lambda$ | $\dim \ker(A - \lambda I)$ |
| **$s_k = d_k - d_{k-1} = r_{k-1} - r_k$** | Số khối Jordan có kích thước $\ge k$ | Bước nhảy số chiều hạch qua lũy thừa cấp $k$ |
| **$n_k = s_k - s_{k+1}$** | **Số khối Jordan có kích thước đúng bằng $k$** | $r_{k-1} - 2r_k + r_{k+1} = -d_{k-1} + 2d_k - d_{k+1}$ |

### 2.4. Mối liên hệ giữa Dạng Jordan và Đa thức Tối tiểu $\mu_A(x)$
> [!theorem] **Đa thức Tối tiểu qua Khối Jordan**
> Cho dạng chuẩn tắc Jordan của $A$ có các giá trị riêng phân biệt $\lambda_1, \dots, \lambda_s$. Khi đó:
> 1. Đa thức đặc trưng:
>    $$ \chi_A(x) = \prod_{i=1}^s (x - \lambda_i)^{\text{AM}(\lambda_i)} $$
> 2. Đa thức tối tiểu:
>    $$ \mu_A(x) = \prod_{i=1}^s (x - \lambda_i)^{m_i} $$
>    trong đó số mũ $m_i$ chính là **kích thước của khối Jordan LỚN NHẤT** ứng với giá trị riêng $\lambda_i$.
> 3. **Tiêu chuẩn chéo hóa**:
>    $$ A \text{ chéo hóa được} \iff \mu_A(x) \text{ không có nghiệm bội (mọi } m_i = 1 \text{)} $$

### 2.5. Hàm của Ma trận và Mũ Ma trận qua Khối Jordan
Nếu $A = P J P^{-1}$, thì với mọi hàm giải tích $f(z)$ xác định trên phổ của $A$:
$$ f(A) = P f(J) P^{-1} = P \, \text{diag}(f(J_{k_1}(\lambda_1)), \dots, f(J_{k_m}(\lambda_m))) \, P^{-1} $$

> [!theorem] **Công thức Hàm của một Khối Jordan**
> Với khối Jordan $J_k(\lambda) = \lambda I_k + N_k$, khai triển Taylor của $f$ quanh $\lambda$ dừng tại cấp $k-1$ (do $N_k^k = 0$):
> $$ f(J_k(\lambda)) = \sum_{j=0}^{k-1} \frac{f^{(j)}(\lambda)}{j!} N_k^j = \begin{pmatrix} f(\lambda) & f'(\lambda) & \frac{f''(\lambda)}{2!} & \dots & \frac{f^{(k-1)}(\lambda)}{(k-1)!} \\ 0 & f(\lambda) & f'(\lambda) & \dots & \frac{f^{(k-2)}(\lambda)}{(k-2)!} \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ 0 & 0 & \dots & f(\lambda) & f'(\lambda) \\ 0 & 0 & \dots & 0 & f(\lambda) \end{pmatrix}_{k \times k} $$

**Các trường hợp áp dụng kinh điển**:
1. **Lũy thừa ma trận $A^n$ ($f(z) = z^n$)**:
   $$ J_k(\lambda)^n = \begin{pmatrix} \lambda^n & n\lambda^{n-1} & \binom{n}{2}\lambda^{n-2} & \dots & \binom{n}{k-1}\lambda^{n-k+1} \\ 0 & \lambda^n & n\lambda^{n-1} & \dots & \binom{n}{k-2}\lambda^{n-k+2} \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ 0 & 0 & \dots & \lambda^n & n\lambda^{n-1} \\ 0 & 0 & \dots & 0 & \lambda^n \end{pmatrix} $$
2. **Mũ ma trận $e^{At}$ ($f(z) = e^{zt}$)**:
   $$ e^{J_k(\lambda)t} = e^{\lambda t} e^{N_k t} = e^{\lambda t} \begin{pmatrix} 1 & t & \frac{t^2}{2!} & \dots & \frac{t^{k-1}}{(k-1)!} \\ 0 & 1 & t & \dots & \frac{t^{k-2}}{(k-2)!} \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ 0 & 0 & \dots & 1 & t \\ 0 & 0 & \dots & 0 & 1 \end{pmatrix} $$

---

## 3. THUẬT TOÁN XÂY DỰNG DẠNG JORDAN VÀ MA TRẬN CHUYỂN CƠ SỞ $P$

```mermaid
graph TD
    A[Tìm đa thức đặc trưng chi_A lambda = det lambda I - A] --> B[Tìm các giá trị riêng lambda_i và bội số đại số]
    B --> C[Với mỗi lambda, tính rank A - lambda I ^k]
    C --> D[Xác định số lượng và kích thước các khối Jordan]
    D --> E[Ghép thành ma trận dạng Jordan J]
    E --> F[Tìm vector riêng suy rộng đầu xích: A - lambda I ^m v_m = 0 nhưng ^m-1 != 0]
    F --> G[Tạo xích Jordan: v_j-1 = A - lambda I v_j lùi dần về vector riêng thực sự]
    G --> H[Ghép các vector xích thành các cột của ma trận P]
    H --> I[Kết luận A = P J P^-1]
```

---

## 4. BẢNG PHÂN LOẠI CẤU TRÚC JORDAN CHO MA TRẬN CẤP NHỎ

| Cấp ma trận | Đa thức đặc trưng $\chi_A(x)$ | Dãy số chiều hạch ($d_1, d_2, \dots$) | Cấu trúc khối Jordan $J$ | Đa thức tối tiểu $\mu_A(x)$ |
|-------------|-------------------------------|---------------------------------------|--------------------------|-----------------------------|
| $2 \times 2$ | $(\lambda - a)^2$ | $d_1 = 2$ | $\begin{pmatrix} a & 0 \\ 0 & a \end{pmatrix}$ (Chéo hóa) | $x - a$ |
| $2 \times 2$ | $(\lambda - a)^2$ | $d_1 = 1, d_2 = 2$ | $\begin{pmatrix} a & 1 \\ 0 & a \end{pmatrix} = J_2(a)$ | $(x - a)^2$ |
| $3 \times 3$ | $(\lambda - a)^3$ | $d_1 = 3$ | $\text{diag}(a, a, a)$ (Chéo hóa) | $x - a$ |
| $3 \times 3$ | $(\lambda - a)^3$ | $d_1 = 2, d_2 = 3$ | $J_2(a) \oplus J_1(a) = \begin{pmatrix} a & 1 & 0 \\ 0 & a & 0 \\ 0 & 0 & a \end{pmatrix}$ | $(x - a)^2$ |
| $3 \times 3$ | $(\lambda - a)^3$ | $d_1 = 1, d_2 = 2, d_3 = 3$ | $J_3(a) = \begin{pmatrix} a & 1 & 0 \\ 0 & a & 1 \\ 0 & 0 & a \end{pmatrix}$ | $(x - a)^3$ |
| $3 \times 3$ | $(\lambda - a)^2(\lambda - b)$ | $d_1(a) = 2$ | $\text{diag}(a, a, b)$ (Chéo hóa) | $(x - a)(x - b)$ |
| $3 \times 3$ | $(\lambda - a)^2(\lambda - b)$ | $d_1(a) = 1$ | $J_2(a) \oplus J_1(b) = \begin{pmatrix} a & 1 & 0 \\ 0 & a & 0 \\ 0 & 0 & b \end{pmatrix}$ | $(x - a)^2(x - b)$ |

---

## 5. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tìm Dạng Jordan và Ma trận Chuyển cơ sở $P$
> **Đề bài**: Cho ma trận thực cấp 3:
> $$ A = \begin{pmatrix} 2 & 1 & 0 \\ -1 & 4 & 0 \\ 1 & -1 & 3 \end{pmatrix} $$
> 1. Tìm dạng chuẩn tắc Jordan $J$ của $A$.
> 2. Tìm ma trận khả nghịch $P$ sao cho $A = P J P^{-1}$.
> 
> **Lời giải**:
> 1. **Tìm đa thức đặc trưng**:
>    $$ \chi_A(\lambda) = \det(\lambda I - A) = \begin{vmatrix} \lambda - 2 & -1 & 0 \\ 1 & \lambda - 4 & 0 \\ -1 & 1 & \lambda - 3 \end{vmatrix} $$
>    Khai triển theo cột 3:
>    $$ \chi_A(\lambda) = (\lambda - 3) [(\lambda - 2)(\lambda - 4) - (-1)(1)] = (\lambda - 3)(\lambda^2 - 6\lambda + 9) = (\lambda - 3)^3 $$
>    Ma trận có duy nhất một giá trị riêng $\lambda = 3$ với bội số đại số $\text{AM}(3) = 3$.
> 
> 2. **Xác định các khối Jordan qua số chiều hạch**:
>    Xét ma trận $A - 3I$:
>    $$ A - 3I = \begin{pmatrix} -1 & 1 & 0 \\ -1 & 1 & 0 \\ 1 & -1 & 0 \end{pmatrix} $$
>    Dễ thấy 3 dòng tỷ lệ với nhau, nên $\text{rank}(A - 3I) = 1$.
>    Bội số hình học:
>    $$ d_1 = \dim \ker(A - 3I) = 3 - \text{rank}(A - 3I) = 3 - 1 = 2 $$
>    Vì $d_1 = 2$, có đúng **2 khối Jordan** ứng với $\lambda = 3$.
>    Tổng kích thước hai khối là 3, do đó kích thước hai khối bắt buộc phải là $2$ và $1$:
>    $$ J = J_2(3) \oplus J_1(3) = \begin{pmatrix} 3 & 1 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{pmatrix} $$
>    Đa thức tối tiểu: $\mu_A(x) = (x - 3)^2$ (bậc bằng kích thước khối lớn nhất).
> 
> 3. **Xây dựng xích Jordan và tìm ma trận $P$**:
>    - Khối $J_2(3)$ ứng với xích Jordan độ dài 2: $(A - 3I)v_2 = v_1$ với $(A - 3I)v_1 = 0$ ($v_1 \neq 0$).
>      Điều này tương đương $(A - 3I)^2 v_2 = 0$. Vì $(A - 3I)^2 = 0$, mọi vector đều thỏa.
>      Chọn $v_2$ sao cho $(A - 3I)v_2 \neq 0$.
>      Chọn $v_2 = (1, 0, 0)^T$. Khi đó:
>      $$ v_1 = (A - 3I)v_2 = \begin{pmatrix} -1 & 1 & 0 \\ -1 & 1 & 0 \\ 1 & -1 & 0 \end{pmatrix} \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} = \begin{pmatrix} -1 \\ -1 \\ 1 \end{pmatrix} $$
>      Kiểm tra: $(A - 3I)v_1 = 0$, $v_1$ là vector riêng thực sự.
>    - Khối $J_1(3)$ ứng với một vector riêng thực sự $v_3$ độc lập tuyến tính với $v_1$:
>      Phương trình $(A - 3I)v_3 = 0 \iff -x_1 + x_2 = 0 \implies x_1 = x_2$.
>      Chọn $x_1 = x_2 = 0, x_3 = 1 \implies v_3 = (0, 0, 1)^T$.
>      Kiểm tra: $v_1, v_2, v_3$ độc lập tuyến tính vì $\det(v_1, v_2, v_3) = \begin{vmatrix} -1 & 1 & 0 \\ -1 & 0 & 0 \\ 1 & 0 & 1 \end{vmatrix} = 1 \neq 0$.
> 4. **Ma trận chuyển cơ sở $P$**:
>    Xếp các vector theo thứ tự $[v_1 \mid v_2 \mid v_3]$:
>    $$ P = \begin{pmatrix} -1 & 1 & 0 \\ -1 & 0 & 0 \\ 1 & 0 & 1 \end{pmatrix} $$
>    Kiểm tra lại: $A P = P J$.

### Ví dụ 2: Giải Hệ Phương trình Vi phân Tuyến tính bằng Mũ Ma trận $e^{At}$
> **Đề bài**: Giải bài toán Cauchy cho hệ phương trình vi phân:
> $$ \mathbf{x}'(t) = A \mathbf{x}(t), \qquad \mathbf{x}(0) = \begin{pmatrix} 1 \\ 2 \end{pmatrix} $$
> với $A = \begin{pmatrix} 4 & 1 \\ -1 & 2 \end{pmatrix}$.
> 
> **Lời giải**:
> 1. Đa thức đặc trưng của $A$:
>    $$ \chi_A(\lambda) = \det(\lambda I - A) = \begin{vmatrix} \lambda - 4 & -1 \\ 1 & \lambda - 2 \end{vmatrix} = (\lambda - 4)(\lambda - 2) + 1 = \lambda^2 - 6\lambda + 9 = (\lambda - 3)^2 $$
>    Giá trị riêng $\lambda = 3$ có bội đại số 2.
> 2. Phân rã ma trận:
>    $$ A = 3I + (A - 3I) = 3I + N $$
>    trong đó:
>    $$ N = A - 3I = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix} $$
>    Kiểm tra tính lũy linh của $N$:
>    $$ N^2 = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = 0 $$
>    Vì $3I$ giao hoán với $N$ ($(3I)N = N(3I)$), ta có thể áp dụng luật số mũ:
>    $$ e^{At} = e^{(3tI + Nt)} = e^{3tI} \cdot e^{Nt} = e^{3t} I \cdot (I + Nt + 0) = e^{3t} (I + Nt) $$
> 3. Tính ma trận mũ $e^{At}$ tường minh:
>    $$ e^{At} = e^{3t} \left[ \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + t \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix} \right] = e^{3t} \begin{pmatrix} 1 + t & t \\ -t & 1 - t \end{pmatrix} $$
> 4. Nghiệm của hệ phương trình vi phân:
>    $$ \mathbf{x}(t) = e^{At} \mathbf{x}(0) = e^{3t} \begin{pmatrix} 1 + t & t \\ -t & 1 - t \end{pmatrix} \begin{pmatrix} 1 \\ 2 \end{pmatrix} $$
>    $$ \mathbf{x}(t) = e^{3t} \begin{pmatrix} (1 + t)(1) + t(2) \\ -t(1) + (1 - t)(2) \end{pmatrix} = e^{3t} \begin{pmatrix} 1 + 3t \\ 2 - 3t \end{pmatrix} $$
> 5. **Kết luận**:
>    $$ \begin{cases} x_1(t) = (1 + 3t) e^{3t} \\ x_2(t) = (2 - 3t) e^{3t} \end{cases} $$

---

## 6. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Dạng chuẩn Jordan**
> - ❌ **Nhầm lẫn giữa Bội đại số và Bội hình học**: Bội hình học $\dim \ker(A - \lambda I)$ quyết định SỐ LƯỢNG KHỐI Jordan, KHÔNG phải kích thước của khối! Tổng kích thước các khối mới bằng bội đại số.
> - ❌ **Xếp sai thứ tự vector trong xích Jordan khi dựng ma trận $P$**: Xích Jordan được định nghĩa là $(A - \lambda I)v_2 = v_1$ (với $v_1$ là vector riêng). Bắt buộc phải xếp $v_1$ trước rồi đến $v_2$, tức là $P = [v_1 \mid v_2]$. Nếu xếp ngược $P = [v_2 \mid v_1]$ thì ma trận thu được sẽ có số 1 nằm ở dưới đường chéo chính thay vì ở trên!
> - ❌ **Quên thừa số $e^{\lambda t}$ khi tính mũ ma trận**: Viết $e^{J_k(\lambda)t} = \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}$ mà bỏ quên thừa số hàm mũ $e^{\lambda t}$ bên ngoài!
> - ❌ **Áp dụng công thức $e^{A+B} = e^A e^B$ khi $A, B$ không giao hoán**: Đẳng thức mũ CHỈ đúng khi $AB = BA$. Nếu $AB \neq BA$, phải dùng công thức Baker-Campbell-Hausdorff.
> - ❌ **Đa thức tối tiểu có bậc bằng cấp của ma trận**: Bậc của đa thức tối tiểu $\mu_A(x)$ bằng kích thước khối Jordan LỚN NHẤT, có thể nhỏ hơn rất nhiều so với bậc của đa thức đặc trưng (ví dụ ma trận đơn vị $I_n$ có $\chi_{I_n}(x) = (x-1)^n$ nhưng $\mu_{I_n}(x) = x - 1$).

---

## 7. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A \in M_n(\mathbb{C})$ thỏa mãn $A^k = A^{k+1}$ với một số nguyên dương $k$ nào đó. Chứng minh ma trận $A$ chéo hóa được khi và chỉ khi $A^2 = A$ (ma trận lũy đẳng).
> 
> **Lời giải**:
> 1. Xét đa thức $P(x) = x^{k+1} - x^k = x^k (x - 1)$.
>    Theo giả thiết $A^{k+1} - A^k = 0$, đa thức $P(x)$ triệt tiêu ma trận $A$: $P(A) = 0$.
> 2. Theo định lý về đa thức tối tiểu, đa thức tối tiểu $\mu_A(x)$ phải là một ước của $P(x)$:
>    $$ \mu_A(x) \mid x^k (x - 1) $$
> 3. Do đó, các nghiệm của $\mu_A(x)$ chỉ có thể nằm trong tập $\{0, 1\}$.
>    Dạng tổng quát của $\mu_A(x)$ là:
>    $$ \mu_A(x) = x^m (x - 1)^s \quad (0 \le m \le k, \ 0 \le s \le 1) $$
> 4. **Chứng minh chiều thuận ($\implies$)**:
>    Giả sử $A$ chéo hóa được.
>    Theo tiêu chuẩn chéo hóa, đa thức tối tiểu $\mu_A(x)$ không có nghiệm bội.
>    Suy ra số mũ $m \le 1$.
>    - Do $m \le 1$ và $s \le 1$, đa thức tối tiểu $\mu_A(x)$ phải là một ước của $x(x - 1) = x^2 - x$.
>    - Vì $\mu_A(x) \mid (x^2 - x)$, ta suy ra:
>      $$ A^2 - A = 0 \iff A^2 = A $$
> 5. **Chứng minh chiều đảo ($\Longleftarrow$)**:
>    Giả sử $A^2 = A \iff A^2 - A = 0$.
>    Khi đó đa thức $Q(x) = x^2 - x = x(x - 1)$ triệt tiêu ma trận $A$.
>    Suy ra $\mu_A(x) \mid x(x - 1)$.
>    Vì $x(x - 1)$ có các nghiệm đơn phân biệt là $0$ và $1$, đa thức tối tiểu $\mu_A(x)$ cũng chỉ có các nghiệm đơn phân biệt (không có nghiệm bội).
>    Theo tiêu chuẩn chéo hóa, ma trận $A$ chéo hóa được.
> 6. **Kết luận**:
>    Ma trận $A$ chéo hóa được khi và chỉ khi $A^2 = A$.

---

## 8. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Jordan-Form]]
- **File dạng chuẩn hữu tỷ**: [[Pattern-DS-Rational-Canonical]]
- **File lý thuyết Module**: [[Pattern-DS-Module-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]