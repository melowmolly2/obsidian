---
title: "[Pattern] Lũy thừa Ma trận $A^n$ & Hàm Ma trận - Định lý Cayley-Hamilton, Dạng Jordan & Nội suy Hermite"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern] Lũy thừa ma trận"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Matrix-Power]]"
  - "[[Pattern-DS-Jordan-Form]]"
  - "[[Pattern-DS-Spectral-Theorem]]"
priority: core
study_status: todo
---

# 📐 LŨY THỪA MA TRẬN $A^n$ & HÀM MA TRẬN - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống 7 phương pháp tính lũy thừa ma trận $A^n$, ma trận mũ $e^{At}$, căn ma trận $\sqrt{A}$ và hàm ma trận tổng quát $f(A)$: Chéo hóa ma trận $A = P D P^{-1}$, Định lý Cayley-Hamilton và phép chia đa thức có dư, Dạng chuẩn tắc Jordan $A = P J P^{-1}$, Phương pháp nội suy đa thức Hermite/Lagrange, Phương pháp dãy số đệ quy cho ma trận có cấu trúc đặc biệt (circulant, tam giác, tridiagonal), Phân rã phổ chiếu (Spectral Decomposition), và Thuật toán Putzer tính $e^{At}$ không cần ma trận chuyển cơ sở. Pattern **cực kỳ quan trọng, xuất hiện hầu như mọi năm trong kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2019, 2018, 2017, DS 2026 Tuần 3-4).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Lũy thừa ma trận ($A^n$), ma trận mũ ($e^{At}$ / $\exp(At)$), hàm của ma trận ($f(A)$, $\sqrt{A}$, $\ln(A)$, $\sin(A)$, $\cos(A)$), giải hệ phương trình vi phân tuyến tính cấp 1 ($\mathbf{x}'(t) = A \mathbf{x}(t)$), đa thức đặc trưng ($\chi_A(x) = \det(xI - A)$), đa thức tối tiểu ($\mu_A(x)$), định lý Cayley-Hamilton ($\chi_A(A) = 0$), khối Jordan lũy thừa ($J_k(\lambda)^n$), ma trận lũy linh ($N^k = 0$), khai triển nhị thức Newton cho ma trận giao hoán ($(D + N)^n$), đa thức nội suy Hermite/Lagrange, ma trận luân hoàn (Circulant), ma trận tam đối xứng (Tridiagonal), thuật toán Putzer.
- **Dạng toán OLP thường gặp**:
  - Tính lũy thừa $A^n$ của ma trận vuông cấp 2 hoặc cấp 3 chứa tham số hoặc số thực cụ thể
  - Tính ma trận mũ $e^{At}$ để giải bài toán Cauchy cho hệ phương trình vi phân $\mathbf{x}'(t) = A \mathbf{x}(t), \mathbf{x}(0) = \mathbf{x}_0$
  - Tìm ma trận căn bậc hai $B^2 = A$ hoặc phương trình ma trận $X^k = A$
  - Tính tổng các chuỗi ma trận vô hạn $\sum_{k=0}^\infty \frac{A^k}{k!} = e^A$ hoặc $\sum_{k=1}^\infty \frac{(-1)^{k-1}}{k} A^k = \ln(I+A)$
  - Chứng minh các đẳng thức đại số liên quan đến lũy thừa: $A^n = \alpha_n A + \beta_n I$ hoặc tìm số hạng tổng quát của các dãy truy hồi vector
  - Khảo sát giới hạn của dãy ma trận $\lim_{n \to \infty} A^n$ (bán kính phổ $\rho(A) < 1$)

---

## 2. CÁC ĐỊNH LÝ & BẢNG TRA CỨU 7 PHƯƠNG PHÁP TÍNH $A^n$

### 2.1. Bảng So sánh 7 Phương pháp Tính Lũy thừa Ma trận

| STT | Tên Phương pháp | Điều kiện áp dụng tối ưu | Bản chất công thức | Độ phức tạp tính toán |
|-----|-----------------|--------------------------|-------------------|-----------------------|
| **1** | **Chéo hóa** ($A = P D P^{-1}$) | $A$ có đủ $n$ vector riêng ĐLTT (ví dụ $n$ GTR phân biệt) | $A^n = P D^n P^{-1} = P \operatorname{diag}(\lambda_1^n, \dots, \lambda_n^n) P^{-1}$ | ⭐⭐ Rất nhanh khi chéo hóa được |
| **2** | **Định lý Cayley-Hamilton & Chia đa thức** | Ma trận cấp 2 hoặc cấp 3 bất kỳ | $x^n = q(x) \chi_A(x) + R(x) \implies A^n = R(A)$ với $\deg R < n$ | ⭐⭐ Cực kỳ mạnh khi không chéo hóa |
| **3** | **Dạng chuẩn Jordan & Khai triển Nhị thức** | Ma trận không chéo hóa được, cần công thức tổng quát | $A^n = P J^n P^{-1}$, mỗi khối $J_k(\lambda)^n$ dùng nhị thức Newton | ⭐⭐⭐ Trung bình đến khó |
| **4** | **Nội suy Hermite / Lagrange** | Tính hàm bất kỳ $f(A)$ ($A^n, e^A, \sqrt{A}$) | Tìm đa thức $P(x)$ cùng giá trị đạo hàm với $f(x)$ trên phổ của $A$ | ⭐⭐⭐ Hệ thống, không cần tìm vector riêng |
| **5** | **Dãy số đệ quy tuyến tính** | Ma trận có cấu trúc đặc biệt (tam giác, khối, tridiagonal) | Thiết lập công thức truy hồi cho từng phần tử $(A^n)_{ij}$ | ⭐⭐ Trực quan, dễ quy nạp |
| **6** | **Phân rã phổ chiếu (Spectral Decomposition)** | Ma trận đối xứng thực hoặc ma trận chuẩn tắc ($A A^* = A^* A$) | $A^n = \sum_{i=1}^k \lambda_i^n P_i$ với $P_i$ là các phép chiếu trực giao | ⭐⭐ Tối ưu cho ma trận đối xứng |
| **7** | **Thuật toán Putzer** | Cần tính $e^{At}$ hoặc $A^n$ cấp cao mà không muốn tìm $P^{-1}$ | $e^{At} = \sum_{k=0}^{n-1} r_{k+1}(t) M_k$ với $M_k = \prod_{j=1}^k (A - \lambda_j I)$ | ⭐⭐⭐ Nâng cao, giải tích hóa |

---

### 2.2. Chi tiết Phương pháp 1: Chéo hóa Ma trận ($A = P D P^{-1}$)
- **Điều kiện**: Ma trận $A \in M_n(F)$ chéo hóa được trên $F$ khi và chỉ khi đa thức đặc trưng $\chi_A(x)$ phân rã hết trên $F$ và với mọi giá trị riêng $\lambda_i$, bội hình học bằng bội đại số: $\dim \ker(A - \lambda_i I) = \operatorname{mult}(\lambda_i)$.
- **Quy trình**:
  1. Tìm các giá trị riêng $\lambda_1, \dots, \lambda_n$ và cơ sở vector riêng tương ứng $v_1, \dots, v_n$.
  2. Lập ma trận chuyển cơ sở $P = [v_1 \mid v_2 \mid \dots \mid v_n]$ và ma trận đường chéo $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$.
  3. Tính ma trận nghịch đảo $P^{-1}$.
  4. Lũy thừa ma trận:
     $$ A^n = P D^n P^{-1} = P \begin{pmatrix} \lambda_1^n & 0 & \dots & 0 \\ 0 & \lambda_2^n & \dots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \dots & \lambda_n^n \end{pmatrix} P^{-1} $$

---

### 2.3. Chi tiết Phương pháp 2: Định lý Cayley-Hamilton và Phép chia Đa thức
- **Định lý Cayley-Hamilton**: Mọi ma trận vuông $A \in M_n(F)$ đều triệt tiêu đa thức đặc trưng của chính nó:
  $$ \chi_A(A) = 0 $$
- **Thuật toán chia đa thức**:
  Để tính $A^n$ (với $n \ge k$ trong đó $k = \deg \mu_A \le n$), thực hiện phép chia đa thức $x^n$ cho đa thức tối tiểu $\mu_A(x)$ (hoặc $\chi_A(x)$):
  $$ x^n = q(x) \mu_A(x) + R(x) $$
  trong đó phần dư $R(x)$ là đa thức có bậc $\deg R < k = \deg \mu_A$:
  $$ R(x) = c_{k-1} x^{k-1} + \dots + c_1 x + c_0 $$
  Thay ma trận $A$ vào hai vế và chú ý $\mu_A(A) = 0$:
  $$ A^n = q(A) \mu_A(A) + R(A) = 0 + R(A) = c_{k-1} A^{k-1} + \dots + c_1 A + c_0 I $$
- **Xác định các hệ số $c_j$**:
  - Nếu các giá trị riêng $\lambda_1, \dots, \lambda_k$ đôi một phân biệt: Thay $x = \lambda_i$ vào đẳng thức $\lambda_i^n = R(\lambda_i)$, giải hệ phương trình tuyến tính $k$ ẩn.
  - Nếu có giá trị riêng $\lambda$ bội $m$: Lấy đạo hàm cấp $1, \dots, m-1$ hai vế tại $x = \lambda$:
    $$ \left. \frac{d^j}{dx^j} (x^n) \right|_{x=\lambda} = \left. \frac{d^j}{dx^j} R(x) \right|_{x=\lambda} \quad (j = 0, 1, \dots, m-1) $$

---

### 2.4. Chi tiết Phương pháp 3: Dạng chuẩn tắc Jordan ($A = P J P^{-1}$)
Mọi ma trận phức $A \in M_n(\mathbb{C})$ đều đồng dạng với dạng chuẩn Jordan $A = P J P^{-1}$ với $J = \operatorname{diag}(J_{k_1}(\lambda_1), \dots, J_{k_m}(\lambda_m))$.
Do đó $A^n = P J^n P^{-1} = P \operatorname{diag}(J_{k_1}(\lambda_1)^n, \dots, J_{k_m}(\lambda_m)^n) P^{-1}$.
- **Công thức Lũy thừa Khối Jordan $J_k(\lambda)$**:
  Tách $J_k(\lambda) = \lambda I_k + N_k$ với $N_k$ là khối lũy linh chuẩn ($N_k^k = 0$).
  Vì $\lambda I_k$ và $N_k$ giao hoán, áp dụng nhị thức Newton hữu hạn:
  $$ J_k(\lambda)^n = (\lambda I_k + N_k)^n = \sum_{j=0}^{k-1} \binom{n}{j} \lambda^{n-j} N_k^j $$
  Dạng ma trận tường minh:
  $$ J_k(\lambda)^n = \begin{pmatrix} \lambda^n & \binom{n}{1}\lambda^{n-1} & \binom{n}{2}\lambda^{n-2} & \dots & \binom{n}{k-1}\lambda^{n-k+1} \\ 0 & \lambda^n & \binom{n}{1}\lambda^{n-1} & \dots & \binom{n}{k-2}\lambda^{n-k+2} \\ 0 & 0 & \lambda^n & \dots & \binom{n}{k-3}\lambda^{n-k+3} \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \dots & \lambda^n \end{pmatrix} $$
- **Hàm ma trận tổng quát trên khối Jordan**:
  Cho hàm giải tích $f(z)$:
  $$ f(J_k(\lambda)) = \begin{pmatrix} f(\lambda) & \frac{f'(\lambda)}{1!} & \frac{f''(\lambda)}{2!} & \dots & \frac{f^{(k-1)}(\lambda)}{(k-1)!} \\ 0 & f(\lambda) & \frac{f'(\lambda)}{1!} & \dots & \frac{f^{(k-2)}(\lambda)}{(k-2)!} \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ 0 & 0 & \dots & f(\lambda) & \frac{f'(\lambda)}{1!} \\ 0 & 0 & \dots & 0 & f(\lambda) \end{pmatrix} $$

---

### 2.5. Chi tiết Phương pháp 4: Nội suy Hermite / Lagrange
> [!theorem] **Định lý Nội suy Đa thức cho Hàm Ma trận**
> Cho ma trận $A \in M_n(\mathbb{C})$ có đa thức tối tiểu $\mu_A(x) = \prod_{i=1}^r (x - \lambda_i)^{m_i}$ với bậc $m = \sum_{i=1}^r m_i \le n$.
> Cho hàm giải tích $f(z)$ xác định trên phổ của $A$.
> Tồn tại duy nhất một đa thức $P(x) \in \mathbb{C}[x]$ có bậc $\deg P < m$ sao cho:
> $$ P^{(j)}(\lambda_i) = f^{(j)}(\lambda_i) \quad (\forall i = 1, \dots, r; \\ j = 0, 1, \dots, m_i - 1) $$
> Khi đó:
> $$ f(A) = P(A) $$
> *Ưu điểm tuyệt đối*: Ta chỉ cần giải một hệ phương trình đại số để tìm hệ số của đa thức $P(x)$, hoàn toàn **không cần tìm vector riêng** hay tính ma trận nghịch đảo $P^{-1}$!

---

### 2.6. Chi tiết Phương pháp 5: Ma trận có Cấu trúc Đặc biệt
1. **Ma trận Lũy linh (Nilpotent, $A^k = 0$)**:
   - $A^n = 0$ với mọi $n \ge k$.
   - $(I + A)^n = \sum_{j=0}^{k-1} \binom{n}{j} A^j$ (chuỗi nhị thức dừng sau $k$ số hạng).
   - $(I + A)^{-1} = I - A + A^2 - \dots + (-1)^{k-1} A^{k-1}$.
   - $e^{At} = I + t A + \frac{t^2}{2!} A^2 + \dots + \frac{t^{k-1}}{(k-1)!} A^{k-1}$.
2. **Ma trận Lũy đẳng (Idempotent, $A^2 = A$)**:
   - $A^n = A$ với mọi $n \ge 1$.
   - $e^{At} = I + (e^t - 1)A$.
3. **Ma trận Đối hợp (Involutory, $A^2 = I$)**:
   - $A^n = I$ nếu $n$ chẵn, và $A^n = A$ nếu $n$ lẻ.
   - $e^{At} = \cosh(t) I + \sinh(t) A$.
4. **Ma trận Khối Tam giác**:
   $$ A = \begin{pmatrix} B & C \\ 0 & D \end{pmatrix} \implies A^n = \begin{pmatrix} B^n & \sum_{k=0}^{n-1} B^k C D^{n-1-k} \\ 0 & D^n \end{pmatrix} $$
   Nếu $B$ và $D$ có phổ rời nhau, có thể tìm ma trận $X$ thỏa $BX - XD = C$ để chéo hóa khối: $\begin{pmatrix} I & X \\ 0 & I \end{pmatrix}^{-1} \begin{pmatrix} B & C \\ 0 & D \end{pmatrix} \begin{pmatrix} I & X \\ 0 & I \end{pmatrix} = \begin{pmatrix} B & 0 \\ 0 & D \end{pmatrix}$.

---

## 3. THUẬT TOÁN & BẢNG PHÂN LOẠI CHIẾN LƯỢC CHỌN PHƯƠNG PHÁP

```mermaid
graph TD
    A[Cần tính A^n hoặc f A] --> B{Ma trận cấp bao nhiêu & có tính chất gì?}
    B -- Ma trận đối xứng thực A = A^T --> C[Dùng Phân rã Phổ Trực giao: A = Q Lambda Q^T]
    B -- Cấp 2x2 hoặc 3x3 --> D{Có đủ vector riêng?}
    D -- Đủ n vector riêng --> E[Dùng Phương pháp 1: Chéo hóa P D P^-1]
    D -- Thiếu vector riêng --> F[Dùng Phương pháp 2: Cayley-Hamilton & Chia đa thức]
    B -- Cấp n >= 4 hoặc Symbolic --> G{Có dạng khối hoặc đặc biệt?}
    G -- Nilpotent / Idempotent --> H[Dùng Khai triển Newton hữu hạn]
    G -- Circulant / Tridiagonal --> I[Dùng Ma trận Fourier hoặc Hệ thức sai phân]
    G -- Tổng quát --> K[Dùng Phương pháp 4: Nội suy Hermite không cần P^-1]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính $A^n$ bằng Phương pháp Cayley-Hamilton (Ma trận Cấp 2 Không Chéo hóa được)
> **Đề bài**: Cho ma trận $A = \begin{pmatrix} 4 & -1 \\ 4 & 0 \end{pmatrix}$. Tính $A^n$ với mọi $n \in \mathbb{N}^*$.
> 
> **Lời giải**:
> 1. Đa thức đặc trưng của ma trận $A$:
>    $$ \chi_A(\lambda) = \det(\lambda I - A) = \begin{vmatrix} \lambda - 4 & 1 \\ -4 & \lambda \end{vmatrix} = \lambda(\lambda - 4) + 4 = \lambda^2 - 4\lambda + 4 = (\lambda - 2)^2 $$
>    Ma trận có một giá trị riêng duy nhất $\lambda = 2$ bội đại số 2.
> 2. Kiểm tra tính chéo hóa:
>    $$ A - 2I = \begin{pmatrix} 2 & -1 \\ 4 & -2 \end{pmatrix} \implies \operatorname{rank}(A - 2I) = 1 \implies \dim \ker(A - 2I) = 1 < 2 $$
>    Ma trận $A$ **không chéo hóa được**.
> 3. Áp dụng phép chia đa thức theo Định lý Cayley-Hamilton:
>    Thực hiện chia $x^n$ cho $(\lambda - 2)^2$:
>    $$ x^n = q(x)(x - 2)^2 + ax + b $$
>    Thay ma trận $A$ vào hai vế và do $(A - 2I)^2 = \chi_A(A) = 0$:
>    $$ A^n = a A + b I $$
> 4. Xác định hai hệ số $a$ và $b$:
>    - Thay $x = 2$ vào phương trình hàm:
>      $$ 2^n = 2a + b \quad (1) $$
>    - Lấy đạo hàm hai vế theo $x$:
>      $$ n x^{n-1} = q'(x)(x - 2)^2 + 2q(x)(x - 2) + a $$
>    - Thay $x = 2$ vào phương trình đạo hàm:
>      $$ n 2^{n-1} = a \quad (2) $$
>    - Từ (1) và (2) suy ra $b$:
>      $$ b = 2^n - 2a = 2^n - 2(n 2^{n-1}) = 2^n - n 2^n = (1 - n)2^n $$
> 5. Thay $a$ và $b$ vào biểu thức $A^n$:
>    $$ A^n = (n 2^{n-1}) A + (1 - n)2^n I $$
>    $$ = n 2^{n-1} \begin{pmatrix} 4 & -1 \\ 4 & 0 \end{pmatrix} + (1 - n)2^n \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} $$
>    $$ = \begin{pmatrix} 4n 2^{n-1} + (1 - n)2^n & -n 2^{n-1} \\ 4n 2^{n-1} & (1 - n)2^n \end{pmatrix} = \begin{pmatrix} 2n 2^n + 2^n - n 2^n & -n 2^{n-1} \\ n 2^{n+1} & (1 - n)2^n \end{pmatrix} = \begin{pmatrix} (n + 1)2^n & -n 2^{n-1} \\ n 2^{n+1} & (1 - n)2^n \end{pmatrix} $$
> 6. Kiểm tra lại với $n = 1$:
>    $$ A^1 = \begin{pmatrix} 2(2) & -1 \\ 1(4) & 0 \end{pmatrix} = \begin{pmatrix} 4 & -1 \\ 4 & 0 \end{pmatrix} = A \quad (\text{Đúng hoàn toàn!}) $$

---

### Ví dụ 2: Tính Ma trận Mũ $e^{At}$ và Giải Hệ Phương trình Vi phân
> **Đề bài**: Cho ma trận $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$.
> 1. Tính tường minh ma trận mũ $e^{At}$.
> 2. Giải hệ phương trình vi phân $\mathbf{x}'(t) = A \mathbf{x}(t)$ với điều kiện ban đầu $\mathbf{x}(0) = (1, 2, 3)^T$.
> 
> **Lời giải**:
> 1. Phân tích ma trận $A$:
>    $$ A = I_3 + N, \qquad N = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix} $$
>    Tính các lũy thừa của $N$:
>    $$ N^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \qquad N^3 = 0 $$
>    Do đó $N$ là ma trận lũy linh với chỉ số lũy linh bằng 3.
> 2. Vì $I_3$ và $N$ giao hoán với nhau, ta có:
>    $$ e^{At} = e^{(tI_3 + tN)} = e^{tI_3} \cdot e^{tN} = e^t I_3 \cdot e^{tN} $$
> 3. Khai triển chuỗi Taylor của $e^{tN}$ dừng chính xác sau bậc 2:
>    $$ e^{tN} = I_3 + t N + \frac{t^2}{2!} N^2 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} + \begin{pmatrix} 0 & t & 0 \\ 0 & 0 & t \\ 0 & 0 & 0 \end{pmatrix} + \begin{pmatrix} 0 & 0 & t^2/2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} = \begin{pmatrix} 1 & t & t^2/2 \\ 0 & 1 & t \\ 0 & 0 & 1 \end{pmatrix} $$
> 4. Nhân với thừa số vô hướng $e^t$:
>    $$ e^{At} = e^t \begin{pmatrix} 1 & t & t^2/2 \\ 0 & 1 & t \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} e^t & t e^t & \frac{t^2}{2} e^t \\ 0 & e^t & t e^t \\ 0 & 0 & e^t \end{pmatrix} $$
> 5. Nghiệm tổng quát của hệ phương trình vi phân:
>    $$ \mathbf{x}(t) = e^{At} \mathbf{x}(0) = e^t \begin{pmatrix} 1 & t & t^2/2 \\ 0 & 1 & t \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix} $$
>    Thực hiện nhân ma trận với vector:
>    $$ \mathbf{x}(t) = e^t \begin{pmatrix} 1 + 2t + \frac{3}{2}t^2 \\ 2 + 3t \\ 3 \end{pmatrix} = \begin{pmatrix} (1 + 2t + \frac{3}{2}t^2)e^t \\ (2 + 3t)e^t \\ 3e^t \end{pmatrix} $$

---

### Ví dụ 3: Tìm Căn Bậc Hai của Ma trận bằng Nội suy Hermite
> **Đề bài**: Cho ma trận $A = \begin{pmatrix} 5 & 4 \\ 1 & 2 \end{pmatrix}$. Tìm một ma trận $B \in M_2(\mathbb{R})$ sao cho $B^2 = A$.
> 
> **Lời giải**:
> 1. Đa thức đặc trưng:
>    $$ \chi_A(\lambda) = \det(\lambda I - A) = \begin{vmatrix} \lambda - 5 & -4 \\ -1 & \lambda - 2 \end{vmatrix} = (\lambda - 5)(\lambda - 2) - 4 = \lambda^2 - 7\lambda + 6 = (\lambda - 1)(\lambda - 6) $$
>    Các giá trị riêng phân biệt: $\lambda_1 = 1, \lambda_2 = 6$.
> 2. Áp dụng phương pháp nội suy Lagrange cho hàm số $f(x) = \sqrt{x}$:
>    Vì đa thức tối tiểu có bậc 2 với hai nghiệm đơn, đa thức nội suy là đa thức bậc nhất:
>    $$ P(x) = ax + b $$
>    thỏa mãn:
>    $$ \begin{cases} P(1) = f(1) = \sqrt{1} = 1 \\ P(6) = f(6) = \sqrt{6} \end{cases} \iff \begin{cases} a + b = 1 \\ 6a + b = \sqrt{6} \end{cases} $$
> 3. Giải hệ phương trình tìm $a, b$:
>    $$ 5a = \sqrt{6} - 1 \implies a = \frac{\sqrt{6} - 1}{5} $$
>    $$ b = 1 - a = 1 - \frac{\sqrt{6} - 1}{5} = \frac{6 - \sqrt{6}}{5} $$
> 4. Tính ma trận căn $B = f(A) = P(A)$:
>    $$ B = a A + b I = \frac{\sqrt{6} - 1}{5} \begin{pmatrix} 5 & 4 \\ 1 & 2 \end{pmatrix} + \frac{6 - \sqrt{6}}{5} \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} $$
>    $$ = \frac{1}{5} \begin{pmatrix} 5(\sqrt{6}-1) + (6-\sqrt{6}) & 4(\sqrt{6}-1) \\ \sqrt{6}-1 & 2(\sqrt{6}-1) + (6-\sqrt{6}) \end{pmatrix} = \frac{1}{5} \begin{pmatrix} 4\sqrt{6} + 1 & 4\sqrt{6} - 4 \\ \sqrt{6} - 1 & \sqrt{6} + 4 \end{pmatrix} $$
> 5. Kiểm tra trực tiếp: $B^2 = A$ (đúng hoàn toàn).

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển khi Tính Lũy thừa và Hàm Ma trận**
> - ❌ **Tự ý áp dụng công thức $A^n = P D^n P^{-1}$ mà chưa kiểm tra ma trận có chéo hóa được không**: Khi có nghiệm bội mà bội hình học nhỏ hơn bội đại số, ma trận KHÔNG chéo hóa được, việc cố ép tìm ma trận chéo $D$ sẽ dẫn đến ma trận $P$ suy biến không khả nghịch.
> - ❌ **Quên thừa số giai thừa ở mẫu số khi tính hàm của khối Jordan**: Phần tử hàng 1 cột $j$ của $f(J_k(\lambda))$ là $\frac{f^{(j-1)}(\lambda)}{(j-1)!}$. Rất nhiều thí sinh quên chia cho $(j-1)!$.
> - ❌ **Nhầm lẫn điều kiện giao hoán khi áp dụng $e^{A+B} = e^A e^B$**: Đẳng thức này CHỈ ĐÚNG khi $AB = BA$. Nếu $A$ và $B$ không giao hoán, công thức trên SAI HOÀN TOÀN (theo công thức Baker-Campbell-Hausdorff).
> - ❌ **Nhầm thứ tự nhân ma trận $P D^n P^{-1}$**: Viết ngược thành $P^{-1} D^n P$ làm đảo lộn kết quả cuối cùng.
> - ❌ **Quên kiểm tra điều kiện giải tích của hàm tại phổ của $A$**: Ví dụ tính $\ln(A)$ hoặc $\sqrt{A}$ nhưng ma trận $A$ có giá trị riêng $\le 0$, dẫn đến hàm không giải tích trên miền thực.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A = \begin{pmatrix} 1 & -1 \\ 2 & 4 \end{pmatrix}$.
> 1. Chứng minh ma trận $A$ triệt tiêu đa thức $P(x) = x^2 - 5x + 6$.
> 2. Bằng phương pháp chia đa thức của Định lý Cayley-Hamilton, tìm công thức tổng quát của $A^n$ ($n \in \mathbb{N}^*$).
> 
> **Lời giải**:
> 1. Tính đa thức đặc trưng của ma trận $A$:
>    $$ \chi_A(x) = \det(xI - A) = \begin{vmatrix} x - 1 & 1 \\ -2 & x - 4 \end{vmatrix} = (x - 1)(x - 4) - (-2)(1) = x^2 - 5x + 4 + 2 = x^2 - 5x + 6 $$
>    Theo **Định lý Cayley-Hamilton**, mọi ma trận vuông đều triệt tiêu đa thức đặc trưng của nó:
>    $$ \chi_A(A) = A^2 - 5A + 6I = 0 $$
>    Do đó ma trận $A$ triệt tiêu đa thức $P(x) = x^2 - 5x + 6$.
> 
> 2. Tìm công thức tổng quát của $A^n$:
>    - Phân tích đa thức đặc trưng thành nhân tử:
>      $$ P(x) = x^2 - 5x + 6 = (x - 2)(x - 3) $$
>      Hai nghiệm đơn của đa thức là $x_1 = 2$ và $x_2 = 3$.
>    - Thực hiện phép chia đa thức $x^n$ cho $P(x)$:
>      Tồn tại duy nhất đa thức thương $Q(x)$ và đa thức dư bậc nhất $R(x) = ax + b$ sao cho:
>      $$ x^n = Q(x)(x - 2)(x - 3) + ax + b \quad (\forall x \in \mathbb{R}) $$
>    - Lần lượt thay các giá trị $x = 2$ và $x = 3$ vào đẳng thức trên:
>      $$ \begin{cases} 2^n = Q(2) \cdot 0 + 2a + b \\ 3^n = Q(3) \cdot 0 + 3a + b \end{cases} \iff \begin{cases} 2a + b = 2^n \\ 3a + b = 3^n \end{cases} $$
>    - Trừ phương trình trên cho phương trình dưới:
>      $$ a = 3^n - 2^n $$
>    - Thay $a$ vào phương trình đầu tìm $b$:
>      $$ b = 2^n - 2a = 2^n - 2(3^n - 2^n) = 3 \cdot 2^n - 2 \cdot 3^n $$
>    - Thay ma trận $A$ vào đẳng thức đa thức và sử dụng $P(A) = 0$:
>      $$ A^n = Q(A) P(A) + a A + b I = 0 + a A + b I = (3^n - 2^n) A + (3 \cdot 2^n - 2 \cdot 3^n) I $$
>    - Thay các ma trận $A$ và $I$ vào:
>      $$ A^n = (3^n - 2^n) \begin{pmatrix} 1 & -1 \\ 2 & 4 \end{pmatrix} + (3 \cdot 2^n - 2 \cdot 3^n) \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} $$
>      $$ = \begin{pmatrix} (3^n - 2^n) + (3 \cdot 2^n - 2 \cdot 3^n) & -(3^n - 2^n) \\ 2(3^n - 2^n) & 4(3^n - 2^n) + (3 \cdot 2^n - 2 \cdot 3^n) \end{pmatrix} $$
>      $$ = \begin{pmatrix} 2^{n+1} - 3^n & 2^n - 3^n \\ 2 \cdot 3^n - 2^{n+1} & 2 \cdot 3^n - 2^n \end{pmatrix} $$
> 3. **Kiểm tra thử lại**:
>    - Với $n = 1$: $A^1 = \begin{pmatrix} 4 - 3 & 2 - 3 \\ 6 - 4 & 6 - 2 \end{pmatrix} = \begin{pmatrix} 1 & -1 \\ 2 & 4 \end{pmatrix} = A$ (chính xác).
>    - Với $n = 0$: $A^0 = \begin{pmatrix} 2 - 1 & 1 - 1 \\ 2 - 2 & 2 - 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I$ (chính xác).
> 
> **Kết luận**: Công thức lũy thừa ma trận cần tìm là:
> $$ A^n = \begin{pmatrix} 2^{n+1} - 3^n & 2^n - 3^n \\ 2 \cdot 3^n - 2^{n+1} & 2 \cdot 3^n - 2^n \end{pmatrix} $$

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Matrix-Power]]
- **Chuyên đề Dạng chuẩn Jordan**: [[Pattern-DS-Jordan-Form]]
- **Chuyên đề Định lý Phổ**: [[Pattern-DS-Spectral-Theorem]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]
