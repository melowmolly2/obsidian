---
title: "[Pattern-Ex] Lũy thừa Ma trận $A^n$ & Hàm Ma trận - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern-Ex] Lũy thừa ma trận"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Matrix-Power]]"
  - "[[Pattern-DS-Jordan-Form]]"
  - "[[Pattern-DS-Spectral-Theorem]]"
priority: core
study_status: todo
---

# 🎯 LŨY THỪA MA TRẬN $A^n$ & HÀM MA TRẬN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Tính $A^n$ / Ma trận mũ $e^{At}$ / Hàm ma trận $f(A)$ trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | DS 2026 Tuần 4 | Chéo hóa cơ bản tính $A^n$ cấp 2 | [[olympic notes/2026/pdf_sources/Đại số bài giảng tuần 4 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf#page=5\|Đại số bài giảng tuần 4 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf]] | 5 | ⭐⭐ | | | 2 GTR phân biệt, tính $P D^n P^{-1}$ |
| 2 | DS 2026 Tuần 4 | Ma trận không chéo hóa được | [[olympic notes/2026/pdf_sources/Đại số trên lớp tuần 3 p2 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf#page=3\|Đại số trên lớp tuần 3 p2 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf]] | 3 | ⭐⭐⭐ | | | GTR bội, dùng Cayley-Hamilton / Jordan |
| 3 | Kỷ yếu 2023 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=10\|OTSV2023_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | $A^n$ qua chia đa thức đặc trưng |
| 4 | Kỷ yếu 2022 | ĐS Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=15\|OTSV2022_Ky_yeu.pdf]] | 15 | ⭐⭐⭐⭐ | | | Tính ma trận mũ $e^{At}$ giải hệ PTVP |
| 5 | Kỷ yếu 2019 | ĐS Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=8\|OTSV2019_Ky_yeu.pdf]] | 8 | ⭐⭐⭐ | | | Lũy thừa ma trận luân hoàn Circulant |
| 6 | Kỷ yếu 2018 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=12\|OTSV2018_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Ma trận lũy linh và khai triển $(I+A)^n$ |
| 7 | `luy thua ma tran.pdf` | Bài toán 7 phương pháp so sánh | [[olympic notes/tong hop bai giang/pdf_sources/luy thua ma tran.pdf\|luy thua ma tran.pdf]] | - | ⭐⭐⭐⭐ | | | Áp dụng 7 phương pháp trên 1 ma trận |
| 8 | `BT khong gian vector.pdf` | Căn bậc hai ma trận $B^2 = A$ | [[olympic notes/tong hop bai giang/pdf_sources/BT khong gian vector.pdf#page=10\|BT khong gian vector.pdf]] | 10 | ⭐⭐⭐ | | | Phương pháp nội suy Hermite |
| 9 | `Ung Dung Caley - Hamilton.pdf` | Ma trận mũ $e^{At}$ với GTR phức | [[olympic notes/tong hop bai giang/pdf_sources/Ung Dung Caley - Hamilton.pdf#page=5\|Ung Dung Caley - Hamilton.pdf]] | 5 | ⭐⭐⭐ | | | Dao động điều hòa và ma trận quay |
| 10 | Tuyển tập OLP | Dãy truy hồi vector $X_{n+1} = A X_n + B$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Quy về cấp số nhân ma trận |
| 11 | Putnam | Ma trận Fibonacci và đồng nhất thức Cassini | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | IMC / Berkeley | Công thức Jacobi $\det(e^A) = e^{\operatorname{tr}(A)}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam / Prasolov | Định lý hạn chế tinh thể học trên $M_2(\mathbb{Z})$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Berkeley | Công thức Rodrigues cho mũ ma trận phản đối xứng $3 \times 3$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC | Lũy thừa và trạng thái dừng của ma trận Markov $2 \times 2$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Chéo hóa cơ bản tính $A^n$ (DS 2026 Tuần 4)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}$. Tính $A^n$ với mọi $n \in \mathbb{N}^*$.

> [!hint]- Hướng dẫn
> 1. Ma trận tam giác trên có các giá trị riêng trên đường chéo chính: $\lambda_1 = 3, \lambda_2 = 2$.
>    Vì 2 giá trị riêng đôi một phân biệt, ma trận $A$ chéo hóa được.
> 2. Tìm các vector riêng tương ứng:
>    - Với $\lambda_1 = 3$: $(A - 3I)v = 0 \iff \begin{pmatrix} 0 & 1 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = 0 \implies x_2 = 0$. Chọn $v_1 = (1, 0)^T$.
>    - Với $\lambda_2 = 2$: $(A - 2I)v = 0 \iff \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = 0 \implies x_1 + x_2 = 0$. Chọn $v_2 = (1, -1)^T$.
> 3. Lập ma trận chuyển cơ sở $P$ và ma trận nghịch đảo $P^{-1}$:
>    $$ P = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix} \implies P^{-1} = \frac{1}{-1} \begin{pmatrix} -1 & -1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix} = P $$
>    (Ma trận $P$ là ma trận đối hợp, $P = P^{-1}$).
> 4. Tính $A^n$:
>    $$ A^n = P D^n P^{-1} = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix} \begin{pmatrix} 3^n & 0 \\ 0 & 2^n \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix} $$
>    $$ = \begin{pmatrix} 3^n & 2^n \\ 0 & -2^n \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 3^n & 3^n - 2^n \\ 0 & 2^n \end{pmatrix} $$
> 5. Kiểm tra với $n = 1$: $A^1 = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix} = A$ (đúng).

### Bài 2: Ma trận Không Chéo hóa được (DS 2026 Tuần 4)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$. Tính $A^n$ với mọi $n \in \mathbb{N}^*$.

> [!hint]- Hướng dẫn
> 1. Nhận dạng: $A$ là một khối Jordan cấp 2 ứng với giá trị riêng $\lambda = 2$: $A = J_2(2)$.
> 2. Phương pháp tách lũy linh:
>    $$ A = 2 I_2 + N, \qquad N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} $$
>    Kiểm tra: $N^2 = 0$.
> 3. Vì $2I_2$ và $N$ giao hoán với nhau, áp dụng nhị thức Newton:
>    $$ A^n = (2 I_2 + N)^n = \sum_{k=0}^n \binom{n}{k} 2^{n-k} N^k $$
>    Vì $N^k = 0$ với mọi $k \ge 2$, chuỗi chỉ có 2 số hạng đầu tiên:
>    $$ A^n = 2^n I_2 + \binom{n}{1} 2^{n-1} N = 2^n \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + n 2^{n-1} \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 2^n & n 2^{n-1} \\ 0 & 2^n \end{pmatrix} $$

### Bài 3: Chia Đa thức Đặc trưng Tính $A^n$ (Kỷ yếu 2023 ĐS Bảng A C2)
**Đề bài**: Cho ma trận $A \in M_3(\mathbb{R})$ thỏa mãn $A^3 - 3A^2 + 3A - I = 0$. Tính $A^{2023}$.

> [!hint]- Hướng dẫn
> 1. Phương trình đại số:
>    $$ P(x) = x^3 - 3x^2 + 3x - 1 = (x - 1)^3 $$
>    Đa thức triệt tiêu $P(A) = 0$ có nghiệm duy nhất $x = 1$ bội 3.
> 2. Thực hiện chia $x^{2023}$ cho $(x - 1)^3$:
>    $$ x^{2023} = Q(x)(x - 1)^3 + ax^2 + bx + c $$
>    Thay ma trận $A$ vào hai vế và do $(A - I)^3 = 0$:
>    $$ A^{2023} = a A^2 + b A + c I $$
> 3. Đặt $f(x) = x^{2023}$ và $R(x) = ax^2 + bx + c$. Theo điều kiện chia hết cho $(x-1)^3$:
>    - $f(1) = R(1) \implies a + b + c = 1$.
>    - $f'(1) = R'(1) \implies 2a + b = 2023$.
>    - $f''(1) = R''(1) \implies 2a = 2023 \times 2022 = 4090506 \implies a = 2045253$.
> 4. Tính các hệ số:
>    - $a = \frac{2023 \times 2022}{2} = 2045253$.
>    - $b = 2023 - 2a = 2023 - 4090506 = -4088483$.
>    - $c = 1 - a - b = 1 - 2045253 - (-4088483) = 2043231$.
> 5. Biểu diễn qua lũy thừa của $N = A - I$:
>    Cách làm tối ưu hơn: Đặt $N = A - I$, khi đó $N^3 = 0$ và $A = I + N$.
>    $$ A^{2023} = (I + N)^{2023} = I + 2023 N + \frac{2023 \times 2022}{2} N^2 $$
>    $$ = I + 2023(A - I) + 2045253(A - I)^2 $$
>    Cách biểu diễn qua $N$ gọn gàng và tránh sai số tính toán của hệ số bậc hai!

### Bài 4: Tính Ma trận Mũ $e^{At}$ giải PTVP (Kỷ yếu 2022 ĐS Bảng A C3)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$.
1. Tính $e^{At}$.
2. Giải hệ phương trình vi phân $\mathbf{x}'(t) = A \mathbf{x}(t)$ với $\mathbf{x}(0) = (c_1, c_2, c_3)^T$.

> [!hint]- Hướng dẫn
> 1. Ma trận $A$ là ma trận lũy linh cấp 3:
>    $$ A^2 = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \qquad A^3 = 0 $$
> 2. Tính $e^{At}$ bằng chuỗi định nghĩa:
>    $$ e^{At} = \sum_{k=0}^\infty \frac{t^k}{k!} A^k = I_3 + t A + \frac{t^2}{2!} A^2 = \begin{pmatrix} 1 & t & t^2/2 \\ 0 & 1 & t \\ 0 & 0 & 1 \end{pmatrix} $$
> 3. Nghiệm của hệ phương trình vi phân:
>    $$ \mathbf{x}(t) = e^{At} \mathbf{x}(0) = \begin{pmatrix} 1 & t & t^2/2 \\ 0 & 1 & t \\ 0 & 0 & 1 \end{pmatrix} \begin{pmatrix} c_1 \\ c_2 \\ c_3 \end{pmatrix} = \begin{pmatrix} c_1 + c_2 t + \frac{1}{2} c_3 t^2 \\ c_2 + c_3 t \\ c_3 \end{pmatrix} $$

### Bài 5: Lũy thừa Ma trận Luân hoàn Circulant (Kỷ yếu 2019 ĐS Bảng B C1)
**Đề bài**: Cho ma trận luân hoàn $C = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$.
1. Tính các giá trị riêng của $C$.
2. Tính $C^n$ với mọi số nguyên dương $n$.

> [!hint]- Hướng dẫn
> 1. Đa thức đặc trưng:
>    $$ \chi_C(\lambda) = \det(\lambda I - C) = \lambda^3 - 1 = 0 $$
>    Các giá trị riêng là các căn bậc ba của đơn vị:
>    $$ \lambda_k = \omega^k = e^{2k\pi i/3} \quad (k = 0, 1, 2) $$
> 2. Nhận xét đại số:
>    $$ C^2 = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}, \qquad C^3 = I_3 $$
> 3. Do $C^3 = I_3$, chu kỳ lũy thừa là 3. Xét số dư của $n$ khi chia cho 3:
>    - Nếu $n \equiv 0 \pmod 3$: $C^n = I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$.
>    - Nếu $n \equiv 1 \pmod 3$: $C^n = C = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$.
>    - Nếu $n \equiv 2 \pmod 3$: $C^n = C^2 = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$.

### Bài 6: Khai triển Nhị thức cho Ma trận Lũy linh (Kỷ yếu 2018 ĐS Bảng A C2)
**Đề bài**: Cho ma trận $A \in M_n(\mathbb{R})$ thỏa mãn $A^k = 0$ và $A^{k-1} \neq 0$ ($k \le n$).
1. Chứng minh ma trận $I_n + A$ khả nghịch và tìm ma trận nghịch đảo $(I_n + A)^{-1}$.
2. Tính $(I_n + A)^m$ với mọi số nguyên dương $m$.

> [!hint]- Hướng dẫn
> 1. Tìm ma trận nghịch đảo:
>    - Sử dụng hằng đẳng thức hình học hữu hạn:
>      $$ (I_n + A)(I_n - A + A^2 - A^3 + \dots + (-1)^{k-1} A^{k-1}) = I_n + (-1)^{k-1} A^k = I_n + 0 = I_n $$
>    - Vì tích bằng ma trận đơn vị, ma trận $I_n + A$ khả nghịch và:
>      $$ (I_n + A)^{-1} = \sum_{j=0}^{k-1} (-1)^j A^j = I_n - A + A^2 - \dots + (-1)^{k-1} A^{k-1} $$
> 2. Tính lũy thừa $(I_n + A)^m$:
>    - Vì $I_n$ và $A$ giao hoán với nhau, áp dụng công thức nhị thức Newton:
>      $$ (I_n + A)^m = \sum_{j=0}^m \binom{m}{j} I_n^{m-j} A^j $$
>    - Vì $A^j = 0$ với mọi $j \ge k$, chuỗi nhị thức dừng lại ở số hạng thứ $k-1$:
>      $$ (I_n + A)^m = \sum_{j=0}^{\min(m, k-1)} \binom{m}{j} A^j = I_n + m A + \binom{m}{2} A^2 + \dots + \binom{m}{k-1} A^{k-1} $$

### Bài 9: Ma trận Mũ với Giá trị Riêng Phức (`Ung Dung Caley - Hamilton.pdf`)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 0 & -\omega \\ \omega & 0 \end{pmatrix}$ ($\omega \in \mathbb{R}$). Tìm tường minh ma trận mũ $e^{At}$.

> [!hint]- Hướng dẫn
> 1. Đa thức đặc trưng:
>    $$ \chi_A(\lambda) = \det(\lambda I - A) = \begin{vmatrix} \lambda & \omega \\ -\omega & \lambda \end{vmatrix} = \lambda^2 + \omega^2 = 0 \implies \lambda = \pm i\omega $$
> 2. Tính các lũy thừa của ma trận $A$:
>    $$ A^2 = \begin{pmatrix} 0 & -\omega \\ \omega & 0 \end{pmatrix} \begin{pmatrix} 0 & -\omega \\ \omega & 0 \end{pmatrix} = \begin{pmatrix} -\omega^2 & 0 \\ 0 & -\omega^2 \end{pmatrix} = -\omega^2 I_2 $$
>    $$ A^3 = A^2 A = -\omega^2 A, \qquad A^4 = (A^2)^2 = (-\omega^2 I)^2 = \omega^4 I_2 $$
> 3. Tách chuỗi Taylor thành phần chẵn và phần lẻ:
>    $$ e^{At} = \sum_{k=0}^\infty \frac{t^k}{k!} A^k = \sum_{m=0}^\infty \frac{t^{2m}}{(2m)!} A^{2m} + \sum_{m=0}^\infty \frac{t^{2m+1}}{(2m+1)!} A^{2m+1} $$
>    $$ = \left( \sum_{m=0}^\infty \frac{(-1)^m (\omega t)^{2m}}{(2m)!} \right) I_2 + \left( \sum_{m=0}^\infty \frac{(-1)^m (\omega t)^{2m+1}}{(2m+1)!} \right) \frac{1}{\omega} A $$
>    $$ = \cos(\omega t) I_2 + \frac{\sin(\omega t)}{\omega} A $$
> 4. Thay ma trận $I_2$ và $A$ vào:
>    $$ e^{At} = \cos(\omega t) \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + \frac{\sin(\omega t)}{\omega} \begin{pmatrix} 0 & -\omega \\ \omega & 0 \end{pmatrix} = \begin{pmatrix} \cos(\omega t) & -\sin(\omega t) \\ \sin(\omega t) & \cos(\omega t) \end{pmatrix} $$
>    Đây chính là **ma trận quay góc $\omega t$** trong mặt phẳng, mô tả chính xác dao động điều hòa hai chiều.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, BERKELEY & PRASOLOV)

### Bài 11 (⭐⭐⭐ — Putnam): Ma trận Fibonacci và đồng nhất thức Cassini
**Đề bài**: Cho $A = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$. Chứng minh $A^n = \begin{pmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{pmatrix}$ với mọi $n \ge 1$ ($F_0 = 0, F_1 = 1$), từ đó suy ra: (a) $F_{n+1}F_{n-1} - F_n^2 = (-1)^n$; (b) $F_{m+n} = F_m F_{n+1} + F_{m-1} F_n$.

> [!hint]- Hướng dẫn
> 1. Quy nạp theo $n$: với $n=1$ đúng; bước quy nạp $A^{n+1} = A \cdot A^n$ cho đúng công thức truy hồi $F_{n+2} = F_{n+1} + F_n$.
> 2. (a) Lấy định thức hai vế của $A^n$: $\det(A^n) = (\det A)^n = (-1)^n = F_{n+1}F_{n-1} - F_n^2$.
> 3. (b) Đồng nhất phần tử $(1,2)$ của đẳng thức $A^{m+n} = A^m A^n$ (hoặc $A^{m+n-1} = A^m A^{n-1}$).

### Bài 12 (⭐⭐⭐⭐ — IMC / Berkeley): Công thức Jacobi $\det(e^A) = e^{\operatorname{tr}(A)}$
**Đề bài**: Với mọi ma trận $A \in M_n(\mathbb{C})$, định nghĩa $e^A = \sum_{k=0}^\infty \frac{A^k}{k!}$. Chứng minh: (a) chuỗi hội tụ tuyệt đối theo chuẩn ma trận; (b) $\det(e^A) = e^{\operatorname{tr}(A)}$, suy ra $e^A$ luôn khả nghịch.

> [!hint]- Hướng dẫn
> 1. (a) Dùng chuẩn nhân được $\|A^k\| \le \|A\|^k$, suy ra $\sum \frac{\|A^k\|}{k!} \le e^{\|A\|} < \infty$.
> 2. (b) Theo phân rã Schur (hoặc dạng Jordan), tồn tại $P \in \operatorname{GL}_n(\mathbb{C})$ sao cho $T = P^{-1}AP$ là ma trận tam giác trên với đường chéo $(\lambda_1, \dots, \lambda_n)$.
> 3. Khi đó $e^A = P e^T P^{-1}$, và $e^T$ là ma trận tam giác trên có đường chéo $(e^{\lambda_1}, \dots, e^{\lambda_n})$. Do đó $\det(e^A) = \det(e^T) = \prod_{i=1}^n e^{\lambda_i} = e^{\sum \lambda_i} = e^{\operatorname{tr}(A)} \ne 0$.

### Bài 13 (⭐⭐⭐⭐ — Putnam / Prasolov): Định lý hạn chế tinh thể học trên $M_2(\mathbb{Z})$
**Đề bài**: Cho ma trận nguyên $A \in M_2(\mathbb{Z})$ có cấp hữu hạn $m$ (tức $m$ nhỏ nhất sao cho $A^m = I_2$). Chứng minh $m \in \{1, 2, 3, 4, 6\}$.

> [!hint]- Hướng dẫn
> 1. Các trị riêng $\lambda_1, \lambda_2$ của $A$ là căn bậc $m$ của đơn vị, nên $|\lambda_1| = |\lambda_2| = 1$. Vì $A$ nguyên nên $\operatorname{tr}(A) = \lambda_1 + \lambda_2 \in \mathbb{Z}$ và $|\operatorname{tr}(A)| \le 2$.
> 2. Vậy $\operatorname{tr}(A) \in \{-2, -1, 0, 1, 2\}$. Nếu $\det(A) = -1$ thì $\lambda_1, \lambda_2 = \pm 1 \implies A^2 = I_2$ ($m = 2$).
> 3. Nếu $\det(A) = 1$, phương trình đặc trưng là $\lambda^2 - t\lambda + 1 = 0$ với $t \in \{-2, -1, 0, 1, 2\}$, ứng với $2\cos\theta = t \implies \theta \in \{0, \pi/3, \pi/2, 2\pi/3, \pi\}$, cho cấp tương ứng $m \in \{1, 6, 4, 3, 2\}$.

### Bài 14 (⭐⭐⭐ — Berkeley): Công thức Rodrigues cho mũ ma trận phản đối xứng $3 \times 3$
**Đề bài**: Cho vector đơn vị $u = (u_1, u_2, u_3)^T \in \mathbb{R}^3$ ($\|u\| = 1$) và ma trận phản đối xứng $K = \begin{pmatrix} 0 & -u_3 & u_2 \\ u_3 & 0 & -u_1 \\ -u_2 & u_1 & 0 \end{pmatrix}$. Chứng minh $K^3 = -K$, từ đó tính $e^{\theta K}$ theo $I, K, K^2$.

> [!hint]- Hướng dẫn
> 1. Kiểm tra trực tiếp $K v = u \times v$. Áp dụng công thức tích có hướng kép: $K^2 v = u \times (u \times v) = (u \cdot v)u - \|u\|^2 v = (uu^T - I)v$, suy ra $K^3 v = u \times ((u \cdot v)u - v) = -u \times v = -Kv \implies K^3 = -K$.
> 2. Từ $K^{2m+1} = (-1)^m K$ và $K^{2m+2} = (-1)^m K^2$ ($m \ge 0$), tách chuỗi lũy thừa $e^{\theta K}$ thành bậc lẻ và bậc chẵn:
> $$e^{\theta K} = I + \left(\theta - \frac{\theta^3}{3!} + \dots\right) K + \left(\frac{\theta^2}{2!} - \frac{\theta^4}{4!} + \dots\right) K^2 = I + (\sin\theta) K + (1 - \cos\theta) K^2.$$

### Bài 15 (⭐⭐⭐⭐ — IMC): Lũy thừa và trạng thái dừng của ma trận Markov $2 \times 2$
**Đề bài**: Cho ma trận ngẫu nhiên hàng $P = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ với $a, b \in (0, 1)$. Tính công thức tường minh cho $P^n$ và tìm giới hạn $\lim_{n \to \infty} P^n$.

> [!hint]- Hướng dẫn
> 1. Tổng hàng bằng $1$ nên $\lambda_1 = 1$ là trị riêng với vector riêng $v_1 = (1, 1)^T$.
> 2. Từ vết $\operatorname{tr}(P) = 2 - a - b$, trị riêng thứ hai là $\lambda_2 = 1 - a - b \in (-1, 1)$ với vector riêng $v_2 = (a, -b)^T$.
> 3. Phân tích phổ $P = \frac{1}{a+b}\begin{pmatrix} b & a \\ b & a \end{pmatrix} + \frac{1}{a+b}\begin{pmatrix} a & -a \\ -b & b \end{pmatrix} \cdot (1 - a - b)$. Hai ma trận chiếu $E_1, E_2$ thỏa $E_1^2 = E_1, E_2^2 = E_2, E_1 E_2 = 0$.
> 4. Do đó $P^n = E_1 + (1 - a - b)^n E_2 \xrightarrow{n \to \infty} E_1 = \frac{1}{a+b}\begin{pmatrix} b & a \\ b & a \end{pmatrix}$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Phương pháp tối ưu | Kỹ thuật giải quyết mấu chốt |
|---------------|-------------------|------------------------------|
| **$A^n$ với ma trận chéo hóa được** | Phân rã $P D^n P^{-1}$ | Tìm vector riêng, ghép ma trận chuyển cơ sở $P$ |
| **$A^n$ với ma trận không chéo hóa** | Cayley-Hamilton & chia đa thức | Chia $x^n = q(x)\chi_A(x) + ax + b$, lấy đạo hàm xác định hệ số |
| **Ma trận mũ $e^{At}$** | Tách $A = \lambda I + N$ ($N^k=0$) | $e^{At} = e^{\lambda t} (I + tN + \dots + \frac{t^{k-1}}{(k-1)!}N^{k-1})$ |
| **Căn bậc hai $\sqrt{A}$** | Nội suy Lagrange / Hermite | Đa thức $P(x)$ thỏa $P(\lambda_i) = \sqrt{\lambda_i}$, tính $B = P(A)$ |
| **Hệ PTVP $\mathbf{x}'(t) = A\mathbf{x}(t)$** | Ma trận mũ $e^{At}$ | Nghiệm duy nhất $\mathbf{x}(t) = e^{At} \mathbf{x}(0)$ |
| **Ma trận tuần hoàn / Circulant** | Biến đổi Fourier rời rạc | Nhận dạng chu kỳ $A^k = I$ hoặc tính qua căn đơn vị $\omega$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |
| Bài 6 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Cố chéo hóa ma trận có giá trị riêng bội thiếu vector riêng | Quên kiểm tra bội hình học | Tính $\operatorname{rank}(A - \lambda I)$ trước; nếu thiếu chuyển sang Cayley-Hamilton |
| 2 | Quên tính $P^{-1}$ khi viết $A^n = P D^n P^{-1}$ | Nhớ vắn tắt công thức | Luôn tính rõ cả 3 ma trận $P, D^n, P^{-1}$ trước khi nhân |
| 3 | Quên lấy đạo hàm khi nghiệm bội trong phép chia Cayley-Hamilton | Chỉ thay giá trị riêng vào phương trình dư | Nghiệm bội $m$ cần thêm $m-1$ phương trình đạo hàm cấp $1, \dots, m-1$ |
| 4 | Nhầm $\binom{n}{k}$ trong khối Jordan | Quên công thức tổ hợp | $\binom{n}{1} = n, \binom{n}{2} = \frac{n(n-1)}{2}, \binom{n}{3} = \frac{n(n-1)(n-2)}{6}$ |
| 5 | Quên chia giai thừa khi tính $e^{At}$ | Nhầm với công thức lũy thừa ma trận thông thường | Khối lũy linh trong $e^{At}$ có mẫu số là $k!$: $\frac{t^k}{k!} N^k$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A = \begin{pmatrix} 2 & 1 \\ -1 & 4 \end{pmatrix}$.
> 1. Tìm tất cả các giá trị riêng của $A$ và chỉ rõ ma trận $A$ có chéo hóa được không.
> 2. Tính ma trận mũ $e^{At}$ ($t \in \mathbb{R}$).
> 
> **Lời giải**:
> 1. **Khảo sát giá trị riêng và tính chéo hóa**:
>    - Đa thức đặc trưng của ma trận $A$:
>      $$ \chi_A(\lambda) = \det(\lambda I - A) = \begin{vmatrix} \lambda - 2 & -1 \\ 1 & \lambda - 4 \end{vmatrix} = (\lambda - 2)(\lambda - 4) + 1 = \lambda^2 - 6\lambda + 9 = (\lambda - 3)^2 $$
>    - Ma trận $A$ có một giá trị riêng duy nhất là $\lambda = 3$ với số bội đại số bằng 2.
>    - Xét không gian riêng ứng với $\lambda = 3$:
>      $$ A - 3I = \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix} $$
>      Hạng của ma trận: $\operatorname{rank}(A - 3I) = 1$.
>      Bội số hình học của $\lambda = 3$ là:
>      $$ \dim \ker(A - 3I) = 2 - \operatorname{rank}(A - 3I) = 2 - 1 = 1 $$
>    - Vì bội số hình học ($1$) nhỏ hơn bội số đại số ($2$), ma trận $A$ **không chéo hóa được**.
> 
> 2. **Tính ma trận mũ $e^{At}$**:
>    - Phân tích ma trận $A$ thành tổng của ma trận đường chéo vô hướng và ma trận lũy linh:
>      $$ A = 3I_2 + N, \qquad \text{với } N = A - 3I_2 = \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix} $$
>    - Kiểm tra tính lũy linh của ma trận $N$:
>      $$ N^2 = \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 1 - 1 & -1 + 1 \\ 1 - 1 & -1 + 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = 0 $$
>    - Vì ma trận $3I_2$ và $N$ giao hoán với nhau ($(3I_2)N = N(3I_2) = 3N$), ta có:
>      $$ e^{At} = e^{(3tI_2 + tN)} = e^{3tI_2} \cdot e^{tN} = (e^{3t} I_2) \cdot e^{tN} $$
>    - Khai triển chuỗi Taylor của $e^{tN}$ dừng chính xác sau bậc nhất vì $N^2 = 0$:
>      $$ e^{tN} = I_2 + t N + \sum_{k=2}^\infty \frac{t^k}{k!} N^k = I_2 + t N + 0 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} + t \begin{pmatrix} -1 & 1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 1 - t & t \\ -t & 1 + t \end{pmatrix} $$
>    - Nhân với thừa số vô hướng $e^{3t}$:
>      $$ e^{At} = e^{3t} \begin{pmatrix} 1 - t & t \\ -t & 1 + t \end{pmatrix} = \begin{pmatrix} (1 - t)e^{3t} & t e^{3t} \\ -t e^{3t} & (1 + t)e^{3t} \end{pmatrix} $$
> 3. **Kiểm tra thử lại**:
>    - Tại $t = 0$: $e^{A \cdot 0} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2$ (chính xác).
>    - Đạo hàm tại $t = 0$:
>      $$ \left. \frac{d}{dt} e^{At} \right|_{t=0} = \left. \begin{pmatrix} -e^{3t} + 3(1-t)e^{3t} & e^{3t} + 3t e^{3t} \\ -e^{3t} - 3t e^{3t} & e^{3t} + 3(1+t)e^{3t} \end{pmatrix} \right|_{t=0} = \begin{pmatrix} 2 & 1 \\ -1 & 4 \end{pmatrix} = A \quad (\text{Chính xác tuyệt đối!}) $$
> 
> **Kết luận**: Ma trận mũ cần tìm là:
> $$ e^{At} = \begin{pmatrix} (1 - t)e^{3t} & t e^{3t} \\ -t e^{3t} & (1 + t)e^{3t} \end{pmatrix} $$

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Matrix-Power]]
- **Chuyên đề Dạng chuẩn Jordan**: [[Pattern-DS-Jordan-Form]]
- **Chuyên đề Định lý Phổ**: [[Pattern-DS-Spectral-Theorem]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]
