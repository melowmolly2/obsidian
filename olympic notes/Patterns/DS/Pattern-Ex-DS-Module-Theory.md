---
title: "[Pattern-Ex] Lý thuyết Module - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/module
aliases:
  - "[Pattern-Ex] Lý thuyết Module"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Module-Theory]]"
  - "[[Pattern-DS-Ring-Theory]]"
  - "[[Pattern-DS-Jordan-Form]]"
---

# 🎯 LÝ THUYẾT MODULE - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Lý thuyết Module / Dạng chuẩn Smith trong 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | DS 2026 Tuần 3 | Dạng chuẩn tắc Smith trên $\mathbb{Z}$ | *(Chưa có PDF: `Đại trên lớp tuần 3 (Module).pdf`)* | 5 | ⭐⭐⭐ | | | Ma trận quan hệ suy biến hạng 1 |
| 2 | DS 2026 Tuần 3 | Cấu trúc $K[x]$-module của ma trận quay | *(Chưa có PDF: `Đại trên lớp tuần 3 (Module).pdf`)* | 6 | ⭐⭐⭐ | | | Smith form của $xI - A$ trên $\mathbb{R}[x]$ |
| 3 | Kỷ yếu 2023 | ĐS Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=16\|OTSV2023_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Tìm nhân tử bất biến của nhóm thương $\mathbb{Z}^4 / N$ |
| 4 | Kỷ yếu 2022 | ĐS Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=28\|OTSV2022_Ky_yeu.pdf]] | 28 | ⭐⭐⭐ | | | Phân tích module con xoắn và phần tự do |
| 5 | Kỷ yếu 2019 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=16\|OTSV2019_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Smith form của khối Jordan $J_3(\lambda)$ trên $K[x]$ |
| 6 | Kỷ yếu 2018 | ĐS Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=14\|OTSV2018_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Xác định hạng tự do $r = n - \text{rank}(A)$ |
| 7 | Tuyển tập OLP | Module với 1 quan hệ trên $\mathbb{Z}^3$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | $M = \mathbb{Z}^3 / \langle(6, 10, 15)\rangle \cong \mathbb{Z}^2$ |
| 8 | Tuyển tập OLP | Phân loại tất cả nhóm Abel cấp 72 | Tuyển chọn OLP | - | ⭐⭐ | | | 6 nhóm qua nhân tử bất biến |
| 9 | Nâng cao OLP | Phân rã xyclic của toán tử lũy linh | Tuyển tập OLP | - | ⭐⭐⭐ | | | $K[x]$-module của ma trận lũy linh bậc $n$ |
| 10 | Chuyên sâu | Định lý Cayley-Hamilton từ Lý thuyết Module | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Chứng minh $\chi_A(A) = 0$ qua ma trận phụ hợp |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Dạng chuẩn Smith của ma trận số nguyên (DS 2026 Tuần 3)
**Đề bài**: Tìm dạng chuẩn tắc Smith trên $\mathbb{Z}$ của ma trận:
$$ A = \begin{pmatrix} 6 & 9 & 15 \\ 10 & 15 & 25 \\ 14 & 21 & 35 \end{pmatrix} $$

> [!hint]- Hướng dẫn
> 1. Nhận xét cấu trúc ma trận:
>    - Dòng 1: $3 \times (2, 3, 5)$
>    - Dòng 2: $5 \times (2, 3, 5)$
>    - Dòng 3: $7 \times (2, 3, 5)$
>    Do đó $A = \begin{pmatrix} 3 \\ 5 \\ 7 \end{pmatrix} \begin{pmatrix} 2 & 3 & 5 \end{pmatrix}$. Ma trận $A$ có hạng bằng 1.
> 2. Vì $\text{rank}(A) = 1$, dạng chuẩn Smith chỉ có duy nhất một phần tử khác 0 trên đường chéo:
>    $$ D = \begin{pmatrix} d_1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} $$
> 3. Tính $d_1$:
>    $d_1 = \Delta_1(A)$ là ước chung lớn nhất của tất cả các phần tử của $A$.
>    $$ \gcd(6, 9, 15, 10, 15, 25, 14, 21, 35) = \gcd(3, 5, 7) \times \gcd(2, 3, 5) = 1 \times 1 = 1 $$
>    Do đó $d_1 = 1$.
> 4. **Kết luận**:
>    Dạng chuẩn tắc Smith của $A$ là:
>    $$ D = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} $$

### Bài 2: Cấu trúc $K[x]$-module của ma trận trực giao quay (DS 2026 Tuần 3)
**Đề bài**: Cho ma trận $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \in M_2(\mathbb{R})$. Khảo sát cấu trúc $\mathbb{R}[x]$-module của $\mathbb{R}^2$ dưới tác động của $A$.

> [!hint]- Hướng dẫn
> 1. Ma trận đặc trưng liên hệ:
>    $$ B(x) = xI - A = \begin{pmatrix} x & -1 \\ 1 & x \end{pmatrix} \in M_2(\mathbb{R}[x]) $$
> 2. Đưa $B(x)$ về dạng chuẩn Smith bằng các phép biến đổi hàng/cột trên $\mathbb{R}[x]$:
>    - Đổi chỗ dòng 1 và dòng 2:
>      $$ \begin{pmatrix} 1 & x \\ x & -1 \end{pmatrix} $$
>    - Dòng 2 $\leftarrow$ Dòng 2 - $x$(Dòng 1):
>      $$ \begin{pmatrix} 1 & x \\ 0 & -1 - x^2 \end{pmatrix} $$
>    - Cột 2 $\leftarrow$ Cột 2 - $x$(Cột 1):
>      $$ \begin{pmatrix} 1 & 0 \\ 0 & -(x^2 + 1) \end{pmatrix} $$
>    - Nhân dòng 2 với đơn vị $-1 \in \mathbb{R}^\times$:
>      $$ D(x) = \begin{pmatrix} 1 & 0 \\ 0 & x^2 + 1 \end{pmatrix} $$
> 3. Các nhân tử bất biến: $d_1(x) = 1$, $d_2(x) = x^2 + 1$.
> 4. Phân tích cấu trúc module:
>    $$ M \cong \mathbb{R}[x] / (1) \oplus \mathbb{R}[x] / (x^2 + 1) \cong \mathbb{R}[x] / (x^2 + 1) $$
> 5. **Kết luận**:
>    - Module là xyclic sinh bởi một vector duy nhất.
>    - Hạng tự do: $r = 0$ (module xoắn hoàn toàn).
>    - Đa thức tối tiểu trùng đa thức đặc trưng: $\mu_A(x) = \chi_A(x) = x^2 + 1$.

### Bài 3: Tìm nhân tử bất biến của nhóm Abel thương (Kỷ yếu 2023 ĐS Bảng A C3)
**Đề bài**: Tìm các nhân tử bất biến của nhóm Abel $M = \mathbb{Z}^4 / N$, trong đó $N$ là nhóm con sinh bởi các vector:
$$ v_1 = (2, 0, 0, 0), \quad v_2 = (0, 2, 0, 0), \quad v_3 = (0, 0, 4, 0), \quad v_4 = (1, 1, 1, 2) $$

> [!hint]- Hướng dẫn
> 1. Ma trận quan hệ:
>    $$ A = \begin{pmatrix} 2 & 0 & 0 & 0 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 4 & 0 \\ 1 & 1 & 1 & 2 \end{pmatrix} $$
> 2. Tính định thức của $A$:
>    Khai triển theo cột 4 (chỉ có $a_{44} = 2$ khác 0):
>    $$ \det(A) = 2 \cdot \begin{vmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 4 \end{vmatrix} = 2 \cdot (2 \times 2 \times 4) = 32 $$
>    Vì $\det(A) = 32 \neq 0$, ma trận $A$ có hạng 4. Do đó $M$ là nhóm Abel hữu hạn có cấp $|M| = 32$.
> 3. Biến đổi sơ cấp đưa $A$ về dạng chuẩn Smith:
>    - Đổi hàng 4 lên hàng 1:
>      $$ \begin{pmatrix} 1 & 1 & 1 & 2 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 4 & 0 \\ 2 & 0 & 0 & 0 \end{pmatrix} $$
>    - Hàng 4 $\leftarrow$ Hàng 4 - 2(Hàng 1):
>      $$ \begin{pmatrix} 1 & 1 & 1 & 2 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 4 & 0 \\ 0 & -2 & -2 & -4 \end{pmatrix} $$
>    - Khử dòng 1: Cột 2 $\leftarrow$ Cột 2 - Cột 1, Cột 3 $\leftarrow$ Cột 3 - Cột 1, Cột 4 $\leftarrow$ Cột 4 - 2(Cột 1):
>      $$ \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 4 & 0 \\ 0 & -2 & -2 & -4 \end{pmatrix} $$
>    - Khử ma trận con cấp 3 ở góc dưới phải:
>      Hàng 4 $\leftarrow$ Hàng 4 + Hàng 2:
>      $$ \begin{pmatrix} 2 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & -2 & -4 \end{pmatrix} $$
>      Đổi chỗ Hàng 2 và Hàng 3:
>      $$ \begin{pmatrix} 2 & 0 & 0 \\ 0 & -2 & -4 \\ 0 & 4 & 0 \end{pmatrix} $$
>      Cột 3 $\leftarrow$ Cột 3 - 2(Cột 2):
>      $$ \begin{pmatrix} 2 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 4 & -8 \end{pmatrix} $$
>      Hàng 3 $\leftarrow$ Hàng 3 + 2(Hàng 2), sau đó đổi dấu hàng 2:
>      $$ \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -8 \end{pmatrix} \to \text{diag}(2, 2, 8) $$
> 4. Kết hợp lại, dạng chuẩn tắc Smith của $A$ là:
>    $$ D = \text{diag}(1, 2, 2, 8) $$
> 5. Kiểm tra quan hệ chia hết: $1 \mid 2 \mid 2 \mid 8$, tích $1 \times 2 \times 2 \times 8 = 32 = \det(A)$.
> 6. **Kết luận**:
>    Các nhân tử bất biến (bỏ qua 1) là: $d_1 = 2, d_2 = 2, d_3 = 8$.
>    Cấu trúc của nhóm:
>    $$ M \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/8\mathbb{Z} $$

### Bài 4: Phân tích Torsion và Phần tự do (Kỷ yếu 2022)
**Đề bài**: Cho $\mathbb{Z}$-module $M \cong \mathbb{Z}^2 \oplus \mathbb{Z}/6\mathbb{Z} \oplus \mathbb{Z}/10\mathbb{Z}$.
1. Tìm các nhân tử bất biến của module xoắn $T(M)$.
2. Xác định cấu trúc của module thương $M / T(M)$.

> [!hint]- Hướng dẫn
> 1. Phân rã thành phần xoắn $T(M) = \mathbb{Z}/6\mathbb{Z} \oplus \mathbb{Z}/10\mathbb{Z}$.
> 2. Dùng Định lý Thặng dư Trung Hoa để đưa về dạng ước nguyên tố:
>    - $\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/3\mathbb{Z}$
>    - $\mathbb{Z}/10\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/5\mathbb{Z}$
>    Các ước nguyên tố là: $2, 2, 3, 5$.
> 3. Ghép lại thành chuỗi chia hết (dạng nhân tử bất biến $d_1 \mid d_2$):
>    - Số nguyên tố 2 có hai lũy thừa: $2^1, 2^1$.
>    - Số nguyên tố 3 có một lũy thừa: $3^1$.
>    - Số nguyên tố 5 có một lũy thừa: $5^1$.
>    Nhân tử lớn nhất nhận lũy thừa cao nhất của mỗi số nguyên tố:
>    $$ d_2 = 2^1 \times 3^1 \times 5^1 = 30 $$
>    Nhân tử còn lại:
>    $$ d_1 = 2^1 = 2 $$
>    Kiểm tra: $2 \mid 30$ và $2 \times 30 = 60 = 6 \times 10$.
>    Do đó:
>    $$ T(M) \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/30\mathbb{Z} $$
> 4. Module thương:
>    $$ M / T(M) \cong (\mathbb{Z}^2 \oplus T(M)) / T(M) \cong \mathbb{Z}^2 $$
>    Đây là một module tự do có hạng bằng 2.

### Bài 5: Dạng chuẩn Smith của Khối Jordan (Kỷ yếu 2019)
**Đề bài**: Tìm dạng chuẩn Smith của ma trận $xI - J_3(\lambda)$ trên $K[x]$, với $J_3(\lambda) = \begin{pmatrix} \lambda & 1 & 0 \\ 0 & \lambda & 1 \\ 0 & 0 & \lambda \end{pmatrix}$.

> [!hint]- Hướng dẫn
> 1. Ma trận:
>    $$ B(x) = \begin{pmatrix} x-\lambda & -1 & 0 \\ 0 & x-\lambda & -1 \\ 0 & 0 & x-\lambda \end{pmatrix} $$
> 2. Tính các định thức con $\Delta_k(B)$:
>    - Định thức con cấp 1: Chứa phần tử $-1 \in K^\times$ (khả nghịch) $\implies \Delta_1 = 1$.
>    - Định thức con cấp 2: Bỏ hàng 3 và cột 1, ta được ma trận con $\begin{pmatrix} -1 & 0 \\ x-\lambda & -1 \end{pmatrix}$ có định thức $(-1)(-1) - 0 = 1 \in K^\times \implies \Delta_2 = 1$.
>    - Định thức con cấp 3: Toàn bộ ma trận tam giác có định thức $\det(B(x)) = (x-\lambda)^3 \implies \Delta_3 = (x-\lambda)^3$.
> 3. Tính các nhân tử bất biến:
>    $$ d_1(x) = \frac{\Delta_1}{\Delta_0} = 1, \qquad d_2(x) = \frac{\Delta_2}{\Delta_1} = 1, \qquad d_3(x) = \frac{\Delta_3}{\Delta_2} = (x-\lambda)^3 $$
> 4. **Kết luận**:
>    Dạng chuẩn Smith là:
>    $$ D(x) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & (x-\lambda)^3 \end{pmatrix} $$
>    Khối Jordan đơn cấp $n$ chỉ có duy nhất **một** nhân tử bất biến thực sự là $(x-\lambda)^n$.

### Bài 7: Module với 1 quan hệ trên $\mathbb{Z}^3$ (Tuyển tập OLP)
**Đề bài**: Cho module $M = \mathbb{Z}^3 / \langle(6, 10, 15)\rangle$. Xác định cấu trúc của $M$.

> [!hint]- Hướng dẫn
> 1. Ma trận quan hệ $A$ có kích thước $1 \times 3$:
>    $$ A = \begin{pmatrix} 6 & 10 & 15 \end{pmatrix} $$
> 2. Ước chung lớn nhất của các phần tử: $\gcd(6, 10, 15) = 1$.
> 3. Dùng các phép biến đổi cột nguyên (thuật toán Euclid mở rộng):
>    - $15 - 2(6) = 3 \implies \begin{pmatrix} 6 & 10 & 3 \end{pmatrix}$
>    - $6 - 2(3) = 0 \implies \begin{pmatrix} 0 & 10 & 3 \end{pmatrix}$
>    - $10 - 3(3) = 1 \implies \begin{pmatrix} 0 & 1 & 3 \end{pmatrix}$
>    - $3 - 3(1) = 0 \implies \begin{pmatrix} 0 & 1 & 0 \end{pmatrix} \to \begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$
> 4. Dạng chuẩn Smith của $A$ là $\begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$.
> 5. Phân rã cấu trúc:
>    $$ M \cong \mathbb{Z}/(1) \oplus \mathbb{Z} \oplus \mathbb{Z} \cong \{0\} \oplus \mathbb{Z}^2 \cong \mathbb{Z}^2 $$
> 6. **Kết luận**: $M$ là một module tự do không có thành phần xoắn, có hạng bằng 2.

### Bài 8: Phân loại tất cả nhóm Abel cấp 72
**Đề bài**: Liệt kê tất cả các nhóm Abel cấp 72 theo dạng nhân tử bất biến và dạng ước nguyên tố.

> [!hint]- Hướng dẫn
> 1. Phân tích thừa số nguyên tố: $72 = 2^3 \times 3^2$.
> 2. Số phân hoạch của số mũ:
>    - Số 3 (lũy thừa của 2): có 3 phân hoạch là $3$, $2+1$, $1+1+1$.
>    - Số 2 (lũy thừa của 3): có 2 phân hoạch là $2$, $1+1$.
>    Tổng số nhóm Abel không đẳng cấu cấp 72 là $3 \times 2 = 6$ nhóm.
> 3. Bảng 6 nhóm theo dạng nhân tử bất biến (chuỗi chia hết $d_1 \mid d_2 \dots$):
>    1. $\mathbb{Z}/72\mathbb{Z}$ (Nhóm xyclic, chuỗi: $72$)
>    2. $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/36\mathbb{Z}$ (Chuỗi: $2 \mid 36$)
>    3. $\mathbb{Z}/3\mathbb{Z} \oplus \mathbb{Z}/24\mathbb{Z}$ (Chuỗi: $3 \mid 24$)
>    4. $\mathbb{Z}/6\mathbb{Z} \oplus \mathbb{Z}/12\mathbb{Z}$ (Chuỗi: $6 \mid 12$)
>    5. $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/18\mathbb{Z}$ (Chuỗi: $2 \mid 2 \mid 18$)
>    6. $\mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z}$ (Chuỗi: $2 \mid 6 \mid 6$)
>
---

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Dạng chuẩn Smith trên $\mathbb{Z}$** | Biến đổi hàng/cột nguyên sơ cấp | Giảm dần phần tử góc trái bằng phép chia có dư Euclid |
| **Dạng chuẩn Smith trên $K[x]$** | Định thức con $\Delta_k(x)$ | Tính GCD của các định thức con cấp $k$ để tránh biến đổi ma trận dài dòng |
| **Phân tích nhóm Abel** | Phân hoạch số mũ nguyên tố | Lập tích phân hoạch $p(a) \times p(b)$ và xếp chuỗi chia hết |
| **Xác định Hạng tự do** | Hạng của ma trận quan hệ | $r = n - \text{rank}(A)$ |
| **Tách Torsion và Free** | Bổ đề chẻ (Splitting Lemma) cho PID | Phân tích thành tổng trực tiếp $M \cong T(M) \oplus R^r$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |
| Bài 8 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Dùng phép chia dòng cho số nguyên không chia hết | Nhầm lẫn giữa biến đổi trên trường và biến đổi trên PID | Chỉ được cộng trừ bội nguyên, KHÔNG chia |
| 2 | Nhân tử bất biến không thỏa chuỗi chia hết | Ghép nhân tử tùy tiện | Bắt buộc kiểm tra $d_1 \mid d_2 \mid \dots \mid d_k$ |
| 3 | Tính sai hạng tự do | Lấy số hàng trừ rank thay vì số cột trừ rank | Công thức chuẩn: $r = n - \text{rank}(A)$ ($n$ là số cột / số phần tử sinh) |
| 4 | Nhầm dạng chuẩn Smith của khối Jordan | Nghĩ rằng có nhiều nhân tử $(x-\lambda)$ | Khối Jordan đơn chỉ có duy nhất 1 nhân tử bất biến $(x-\lambda)^n$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A \in M_3(\mathbb{Z})$ có dạng $A = \begin{pmatrix} 2 & 4 & 2 \\ 2 & 10 & 2 \\ 4 & 8 & 4 \end{pmatrix}$. Xác định các nhân tử bất biến và phân tích cấu trúc của nhóm thương $G = \mathbb{Z}^3 / \text{Im}(A)$.
> 
> **Lời giải**:
> 1. Ma trận quan hệ của nhóm $G$ là $A = \begin{pmatrix} 2 & 4 & 2 \\ 2 & 10 & 2 \\ 4 & 8 & 4 \end{pmatrix}$.
> 2. Nhận xét: Dòng 3 bằng 2 lần dòng 1: $H_3 = 2 H_1$.
>    Do đó $\det(A) = 0$ và $\text{rank}(A) \le 2$.
> 3. Thực hiện các phép biến đổi nguyên sơ cấp:
>    - Hàng 3 $\leftarrow$ Hàng 3 - 2(Hàng 1):
>      $$ \begin{pmatrix} 2 & 4 & 2 \\ 2 & 10 & 2 \\ 0 & 0 & 0 \end{pmatrix} $$
>    - Hàng 2 $\leftarrow$ Hàng 2 - Hàng 1:
>      $$ \begin{pmatrix} 2 & 4 & 2 \\ 0 & 6 & 0 \\ 0 & 0 & 0 \end{pmatrix} $$
>    - Cột 2 $\leftarrow$ Cột 2 - 2(Cột 1), Cột 3 $\leftarrow$ Cột 3 - Cột 1:
>      $$ \begin{pmatrix} 2 & 0 & 0 \\ 0 & 6 & 0 \\ 0 & 0 & 0 \end{pmatrix} $$
> 4. Kiểm tra điều kiện dạng chuẩn Smith:
>    Hai phần tử khác không trên đường chéo là $2$ và $6$.
>    Vì $2 \mid 6$, điều kiện chia hết được thỏa mãn hoàn toàn.
> 5. Dạng chuẩn tắc Smith của $A$:
>    $$ D = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 6 & 0 \\ 0 & 0 & 0 \end{pmatrix} $$
> 6. Xác định các tham số cấu trúc:
>    - Hạng của ma trận: $\text{rank}(A) = 2$.
>    - Hạng tự do: $r = n - \text{rank}(A) = 3 - 2 = 1$.
>    - Các nhân tử bất biến: $d_1 = 2$, $d_2 = 6$.
> 7. **Kết luận**:
>    Nhóm Abel $G$ phân rã thành:
>    $$ G \cong \mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z} $$

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Module-Theory]]
- **File lý thuyết vành**: [[Pattern-DS-Ring-Theory]]
- **Chuyên đề Dạng chuẩn Jordan**: [[Pattern-DS-Jordan-Form]]
- **Chuyên đề Dạng chuẩn Hữu tỷ**: [[Pattern-DS-Rational-Canonical]]
- **MOC Đại số**: [[02-MOC-Dai-So#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (6 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]