---
title: "[Pattern-Ex] Định thức - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern-Ex] Đồng nhất thức định thức"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Determinant-Identities]]"
  - "[[Pattern-DS-Rank-Inequalities]]"
priority: core
study_status: todo
---

# 🎯 ĐỊNH THỨC - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Tính định thức / Đồng nhất thức Cauchy-Binet / Phần bù Schur trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | `bai giang dai so - KTQD.pdf` | Phần bù Schur tính định thức khối | [[olympic notes/tong hop bai giang/pdf_sources/bai giang dai so - KTQD.pdf#page=15\|bai giang dai so - KTQD.pdf]] | 15 | ⭐⭐ | | | Khử ma trận khối tam giác |
| 2 | `BaiGiang_2026-DS-38-41 (1).pdf` | Định lý Cauchy-Binet cho ma trận chữ nhật | [[olympic notes/2026/pdf_sources/BaiGiang_2026-DS-38-41 (1).pdf#page=8\|BaiGiang_2026-DS-38-41 (1).pdf]] | 8 | ⭐⭐⭐ | | | Tích $A B$ với $A \in M_{2 \times 3}, B \in M_{3 \times 2}$ |
| 3 | Kỷ yếu 2023 | ĐS Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=6\|OTSV2023_Ky_yeu.pdf]] | 6 | ⭐⭐⭐ | | | Bổ đề Định thức Ma trận $\det(D + uv^T)$ |
| 4 | Kỷ yếu 2022 | ĐS Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=12\|OTSV2022_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Định thức khối giao hoán $\det(AD - BC)$ |
| 5 | Kỷ yếu 2019 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=8\|OTSV2019_Ky_yeu.pdf]] | 8 | ⭐⭐⭐ | | | Định thức Cauchy $C_{ij} = \frac{1}{x_i + y_j}$ |
| 6 | Kỷ yếu 2018 | ĐS Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=12\|OTSV2018_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Chứng minh $\det(I_m + AB) = \det(I_n + BA)$ |
| 7 | Tuyển tập OLP | Định thức ma trận ba đường chéo | Tuyển chọn OLP | - | ⭐⭐ | | | Phương trình sai phân bậc hai |
| 8 | Tuyển tập OLP | Định thức ma trận luân hoàn Circulant | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Phân tích qua căn đơn vị $e^{2\pi i/n}$ |
| 9 | Tuyển tập OLP | Công thức Jacobi $\det(e^A) = e^{\operatorname{tr}(A)}$ | Tuyển chọn OLP | - | ⭐⭐ | | | Dạng Jordan và hàm mũ ma trận |
| 10 | Chuyên sâu | Đồng nhất thức Desnanot-Jacobi | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Liên hệ giữa định thức và các định thức con |
| 11 | IMC | Định thức ma trận Hilbert $\det\left(\frac{1}{i+j-1}\right)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam 1992 B5 | Định thức Smith $\det(\gcd(i, j))$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam / IMC | Tính không âm của $\det(A^2 + B^2)$ khi $AB = BA$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2016 | Định thức $\det(A^2 + AB + B^2) \ge 0$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Prasolov | Định thức ma trận Pascal $\det\binom{i+j-2}{i-1} = 1$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Berkeley | Bất đẳng thức định thức Fischer & Hadamard | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Tính Định thức Khối bằng Phần bù Schur (`bai giang dai so - KTQD.pdf`)
**Đề bài**: Tính định thức của ma trận khối cấp 4 sau:
$$ M = \begin{pmatrix} 2 & 1 & 1 & 0 \\ 1 & 2 & 0 & 1 \\ 1 & 1 & 3 & 1 \\ 0 & 1 & 1 & 3 \end{pmatrix} $$

> [!hint]- Hướng dẫn
> 1. Phân chia ma trận thành các khối $2 \times 2$:
>    $$ A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \quad B = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I_2, \quad C = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \quad D = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix} $$
> 2. Tính định thức và nghịch đảo của khối $A$:
>    $$ \det(A) = 2(2) - 1(1) = 3 \neq 0 \implies A \text{ khả nghịch} $$
>    $$ A^{-1} = \frac{1}{3} \begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix} $$
> 3. Tính phần bù Schur $S_A = D - C A^{-1} B$:
>    Vì $B = I_2$, ta có:
>    $$ C A^{-1} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} \frac{1}{3} \begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix} = \frac{1}{3} \begin{pmatrix} 1 & 1 \\ -1 & 2 \end{pmatrix} $$
>    $$ S_A = D - C A^{-1} = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix} - \begin{pmatrix} 1/3 & 1/3 \\ -1/3 & 2/3 \end{pmatrix} = \begin{pmatrix} 8/3 & 2/3 \\ 4/3 & 7/3 \end{pmatrix} $$
> 4. Tính định thức của phần bù Schur:
>    $$ \det(S_A) = \left(\frac{8}{3}\right)\left(\frac{7}{3}\right) - \left(\frac{2}{3}\right)\left(\frac{4}{3}\right) = \frac{56 - 8}{9} = \frac{48}{9} = \frac{16}{3} $$
> 5. Theo công thức phần bù Schur:
>    $$ \det(M) = \det(A) \det(S_A) = 3 \times \frac{16}{3} = 16 $$

### Bài 2: Định lý Cauchy-Binet cho Ma trận Chữ nhật (`BaiGiang_2026-DS-38-41 (1).pdf`)
**Đề bài**: Cho hai ma trận $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 2 \end{pmatrix}$ và $B = \begin{pmatrix} 1 & 0 \\ 2 & 1 \\ 1 & 2 \end{pmatrix}$. Tính $\det(AB)$ bằng định lý Cauchy-Binet.

> [!hint]- Hướng dẫn
> 1. Kích thước ma trận: $A \in M_{2 \times 3}, B \in M_{3 \times 2}$. Tích $AB \in M_2$.
>    Số cột của $A$ là $n = 3$, số hàng của $A$ là $m = 2$.
> 2. Các tập con 2 phần tử của $\{1, 2, 3\}$ gồm $\binom{3}{2} = 3$ tập:
>    - $S_1 = \{1, 2\}$:
>      $$ A_{\{1, 2\}} = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} \implies \det(A_{\{1, 2\}}) = 1 $$
>      $$ B^{\{1, 2\}} = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix} \implies \det(B^{\{1, 2\}}) = 1 $$
>    - $S_2 = \{1, 3\}$:
>      $$ A_{\{1, 3\}} = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix} \implies \det(A_{\{1, 3\}}) = 2 $$
>      $$ B^{\{1, 3\}} = \begin{pmatrix} 1 & 0 \\ 1 & 2 \end{pmatrix} \implies \det(B^{\{1, 3\}}) = 2 $$
>    - $S_3 = \{2, 3\}$:
>      $$ A_{\{2, 3\}} = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} \implies \det(A_{\{2, 3\}}) = 4 - 1 = 3 $$
>      $$ B^{\{2, 3\}} = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} \implies \det(B^{\{2, 3\}}) = 4 - 1 = 3 $$
> 3. Áp dụng định lý Cauchy-Binet:
>    $$ \det(AB) = \sum_{k=1}^3 \det(A_{S_k}) \det(B^{S_k}) = (1)(1) + (2)(2) + (3)(3) = 1 + 4 + 9 = 14 $$
> 4. Kiểm tra lại bằng cách nhân trực tiếp:
>    $$ AB = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 2 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 2 & 1 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 1+4+1 & 0+2+2 \\ 0+2+2 & 0+1+4 \end{pmatrix} = \begin{pmatrix} 6 & 4 \\ 4 & 5 \end{pmatrix} $$
>    $$ \det(AB) = 6(5) - 4(4) = 30 - 16 = 14 \quad (\text{Khớp hoàn toàn!}) $$

### Bài 3: Bổ đề Định thức Ma trận $\det(D + uv^T)$ (Kỷ yếu 2023 ĐS Bảng A C1)
**Đề bài**: Tính định thức của ma trận cấp $n$:
$$ M_n = \begin{pmatrix} x + 1 & 1 & \dots & 1 \\ 1 & x + 1 & \dots & 1 \\ \vdots & \vdots & \ddots & \vdots \\ 1 & 1 & \dots & x + 1 \end{pmatrix} $$

> [!hint]- Hướng dẫn
> 1. Phân tích ma trận:
>    $$ M_n = x I_n + J_n = x I_n + u u^T $$
>    với $u = (1, 1, \dots, 1)^T \in \mathbb{R}^n$.
> 2. Giả sử $x \neq 0$. Khi đó $A = x I_n$ là ma trận khả nghịch với $A^{-1} = \frac{1}{x} I_n$.
> 3. Tính đại lượng vô hướng:
>    $$ u^T A^{-1} u = u^T \left(\frac{1}{x} I_n\right) u = \frac{1}{x} \|u\|^2 = \frac{n}{x} $$
> 4. Áp dụng Matrix Determinant Lemma:
>    $$ \det(M_n) = \det(x I_n + u u^T) = \det(x I_n) (1 + u^T A^{-1} u) $$
>    $$ = x^n \left( 1 + \frac{n}{x} \right) = x^n \left( \frac{x + n}{x} \right) = x^{n-1} (x + n) $$
> 5. Với $x = 0$, $M_n = J_n$ có hạng 1 (với $n \ge 2$), định thức bằng 0, công thức $0^{n-1}(0 + n) = 0$ vẫn đúng hoàn toàn.
> 6. **Kết luận**: $\det(M_n) = x^{n-1} (x + n)$.

### Bài 4: Định thức Khối Giao hoán (Kỷ yếu 2022 ĐS Bảng B C1)
**Đề bài**: Cho ma trận khối cấp $2n$: $M = \begin{pmatrix} A & B \\ C & D \end{pmatrix}$ thỏa mãn $CD = DC$ và $D$ khả nghịch. Chứng minh $\det(M) = \det(AD - BC)$.

> [!hint]- Hướng dẫn
> 1. Áp dụng công thức phần bù Schur của khối $D$ (vì $D$ khả nghịch):
>    $$ \det(M) = \det(D) \det(A - B D^{-1} C) $$
> 2. Vì $CD = DC$, nhân hai vế với $D^{-1}$ ở trước và sau:
>    $$ D^{-1}(CD)D^{-1} = D^{-1}(DC)D^{-1} \iff D^{-1} C = C D^{-1} $$
>    Do đó $C$ và $D^{-1}$ cũng giao hoán với nhau!
> 3. Thay vào biểu thức phần bù Schur:
>    $$ B D^{-1} C = B (D^{-1} C) = B (C D^{-1}) = B C D^{-1} $$
> 4. Khi đó:
>    $$ A - B D^{-1} C = A - B C D^{-1} = (A D - B C) D^{-1} $$
> 5. Lấy định thức:
>    $$ \det(A - B D^{-1} C) = \det((AD - BC) D^{-1}) = \det(AD - BC) \det(D^{-1}) = \frac{\det(AD - BC)}{\det(D)} $$
> 6. Thay lại vào công thức:
>    $$ \det(M) = \det(D) \cdot \frac{\det(AD - BC)}{\det(D)} = \det(AD - BC) $$
>    Đẳng thức được chứng minh hoàn toàn.

### Bài 5: Định thức Cauchy $C_{ij} = \frac{1}{x_i + y_j}$ (Kỷ yếu 2019 ĐS Bảng A C2)
**Đề bài**: Cho các số thực phân biệt $x_1, \dots, x_n$ và $y_1, \dots, y_n$ sao cho $x_i + y_j \neq 0$ với mọi $i, j$. Tính định thức của ma trận Cauchy $C_n = \left( \frac{1}{x_i + y_j} \right)_{1 \le i, j \le n}$.

> [!hint]- Hướng dẫn
> 1. Trừ dòng cuối cùng $H_n$ khỏi các dòng $H_i$ ($i = 1, \dots, n-1$):
>    Phần tử ở vị trí $(i, j)$ trở thành:
>    $$ \frac{1}{x_i + y_j} - \frac{1}{x_n + y_j} = \frac{x_n - x_i}{(x_i + y_j)(x_n + y_j)} $$
> 2. Đặt nhân tử $(x_n - x_i)$ ra ngoài dòng $i$ (với $i = 1, \dots, n-1$):
>    $$ \det(C_n) = \left( \prod_{i=1}^{n-1} (x_n - x_i) \right) \det(C') $$
>    trong đó dòng $i$ của $C'$ có phần tử là $\frac{1}{(x_i + y_j)(x_n + y_j)}$.
> 3. Đặt nhân tử $\frac{1}{x_n + y_j}$ ra ngoài mỗi cột $j$ ($j = 1, \dots, n$):
>    $$ \det(C_n) = \frac{\prod_{i=1}^{n-1} (x_n - x_i)}{\prod_{j=1}^n (x_n + y_j)} \det(C'') $$
> 4. Tiếp tục trừ cột cuối khỏi các cột trước và đặt nhân tử $(y_n - y_j)$ ra ngoài.
>    Bằng quy nạp toán học theo cấp $n$, ta thu được công thức đóng:
>    $$ \det(C_n) = \frac{\prod_{1 \le i < j \le n} (x_j - x_i) (y_j - y_i)}{\prod_{i=1}^n \prod_{j=1}^n (x_i + y_j)} $$

### Bài 7: Định thức Ma trận Ba đường chéo (Tuyển tập OLP)
**Đề bài**: Tính định thức cấp $n$:
$$ D_n = \begin{vmatrix} 5 & 2 & 0 & \dots & 0 \\ 2 & 5 & 2 & \dots & 0 \\ 0 & 2 & 5 & \dots & 0 \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ 0 & 0 & \dots & 2 & 5 \end{vmatrix} $$

> [!hint]- Hướng dẫn
> 1. Khai triển Laplace theo dòng cuối cùng:
>    $$ D_n = 5 D_{n-1} - 2 \begin{vmatrix} 5 & 2 & \dots & 0 \\ \vdots & \ddots & \ddots & \vdots \\ 0 & \dots & 5 & 2 \\ 0 & \dots & 0 & 2 \end{vmatrix} = 5 D_{n-1} - 2(2 D_{n-2}) = 5 D_{n-1} - 4 D_{n-2} $$
> 2. Phương trình sai phân tuyến tính thuần nhất:
>    $$ D_n - 5 D_{n-1} + 4 D_{n-2} = 0 $$
>    Phương trình đặc trưng:
>    $$ r^2 - 5r + 4 = 0 \iff (r - 1)(r - 4) = 0 \implies r_1 = 1, \quad r_2 = 4 $$
> 3. Nghiệm tổng quát có dạng:
>    $$ D_n = c_1 \cdot 1^n + c_2 \cdot 4^n = c_1 + c_2 \cdot 4^n $$
> 4. Xác định hằng số từ các giá trị ban đầu:
>    - $D_1 = 5$
>    - $D_2 = \begin{vmatrix} 5 & 2 \\ 2 & 5 \end{vmatrix} = 25 - 4 = 21$
>    Hệ phương trình:
>    $$ \begin{cases} c_1 + 4 c_2 = 5 \\ c_1 + 16 c_2 = 21 \end{cases} \iff \begin{cases} 12 c_2 = 16 \implies c_2 = 4/3 \\ c_1 = 5 - 4(4/3) = -1/3 \end{cases} $$
> 5. Biểu thức tường minh:
>    $$ D_n = -\frac{1}{3} + \frac{4}{3} \cdot 4^n = \frac{4^{n+1} - 1}{3} $$
>
---

---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, PRASOLOV & TUYỂN TẬP KINH ĐIỂN)

### Bài 11 (⭐⭐⭐ — IMC): Định thức ma trận Hilbert $\det\left(\frac{1}{i+j-1}\right)$
**Đề bài**: Tính định thức của ma trận Hilbert cấp $n$: $H_n = \left( \frac{1}{i + j - 1} \right)_{1 \le i, j \le n}$.

> [!hint]- Hướng dẫn
> 1. Nhận dạng: $H_n$ là ma trận Cauchy $C_{ij} = \frac{1}{x_i + y_j}$ với $x_i = i$ và $y_j = j - 1$.
> 2. Áp dụng công thức định thức Cauchy: $\det(H_n) = \frac{\prod_{1 \le i < j \le n} (j - i)^2}{\prod_{i=1}^n \prod_{j=1}^n (i + j - 1)}$.
> 3. Đặt $c_n = \prod_{k=1}^{n-1} k!$. Tử số bằng $c_n^2$, mẫu số bằng $\frac{c_{2n}}{c_n^2}$.
> 4. **Kết luận**: $\det(H_n) = \frac{c_n^4}{c_{2n}}$.

### Bài 12 (⭐⭐⭐ — Putnam 1992 B5): Định thức Smith $\det(\gcd(i, j))$
**Đề bài**: Cho ma trận $A_n = (\gcd(i, j))_{1 \le i, j \le n}$. Chứng minh rằng $\det(A_n) = \prod_{k=1}^n \varphi(k)$, trong đó $\varphi$ là hàm phi Euler.

> [!hint]- Hướng dẫn
> 1. Dùng đồng nhất thức số học: $\gcd(i, j) = \sum_{d \mid i,\, d \mid j} \varphi(d)$.
> 2. Xét ma trận tam giác dưới $L = (l_{id})$ với $l_{id} = 1$ nếu $d \mid i$ và $0$ nếu ngược lại ($\det L = 1$), và $D = \operatorname{diag}(\varphi(1), \dots, \varphi(n))$.
> 3. Khi đó $(L D L^T)_{ij} = \sum_{d \mid i,\, d \mid j} \varphi(d) = \gcd(i, j) \implies A_n = L D L^T$.
> 4. Suy ra $\det(A_n) = (\det L)^2 \det(D) = \prod_{k=1}^n \varphi(k)$.

### Bài 13 (⭐⭐⭐ — Putnam / IMC): Tính không âm của $\det(A^2 + B^2)$ khi $AB = BA$
**Đề bài**: Cho $A, B \in M_n(\mathbb{R})$ thỏa mãn $AB = BA$. Chứng minh rằng $\det(A^2 + B^2) \ge 0$.

> [!hint]- Hướng dẫn
> 1. Do $AB = BA$, ta nhân tử hóa trên $\mathbb{C}$: $(A + iB)(A - iB) = A^2 + B^2$.
> 2. Lấy định thức: $\det(A^2 + B^2) = \det(A + iB)\overline{\det(A + iB)} = |\det(A + iB)|^2 \ge 0$.

### Bài 14 (⭐⭐⭐⭐ — IMC 2016): Định thức $\det(A^2 + AB + B^2) \ge 0$
**Đề bài**: Cho $A, B \in M_n(\mathbb{R})$ thỏa mãn $AB = BA$. Chứng minh $\det(A^2 + AB + B^2) \ge 0$.

> [!hint]- Hướng dẫn
> 1. Đặt $\omega = e^{2\pi i/3}$ ($\overline{\omega} = \omega^2$, $\omega + \omega^2 = -1$).
> 2. Vì $AB = BA$: $A^2 + AB + B^2 = (A - \omega B)(A - \overline{\omega} B)$.
> 3. Suy ra $\det(A^2 + AB + B^2) = |\det(A - \omega B)|^2 \ge 0$.

### Bài 15 (⭐⭐⭐ — Prasolov): Định thức ma trận Pascal $\det\binom{i+j-2}{i-1} = 1$
**Đề bài**: Chứng minh rằng ma trận Pascal cấp $n$ với $P_{ij} = \binom{i+j-2}{i-1}$ ($1 \le i, j \le n$) có $\det(P) = 1$.

> [!hint]- Hướng dẫn
> 1. Xét ma trận tam giác dưới $L_{ik} = \binom{i-1}{k-1}$ ($\det L = 1$).
> 2. Theo đồng nhất thức Vandermonde: $(L L^T)_{ij} = \sum_{k=1}^n \binom{i-1}{k-1}\binom{j-1}{k-1} = \binom{i+j-2}{i-1} = P_{ij}$.
> 3. Vậy $P = L L^T \implies \det(P) = (\det L)^2 = 1$.

### Bài 16 (⭐⭐⭐⭐ — Berkeley): Bất đẳng thức định thức Fischer & Hadamard
**Đề bài**: Cho ma trận thực đối xứng xác định dương $M = \begin{pmatrix} A & B \\ B^T & C \end{pmatrix}$. Chứng minh $\det(M) \le \det(A)\det(C)$ và suy ra $\det(M) \le \prod_{i=1}^n m_{ii}$.

> [!hint]- Hướng dẫn
> 1. Phần bù Schur $S = C - B^T A^{-1} B$ thỏa mãn $0 \prec S \preceq C$ (do $B^T A^{-1} B \succeq 0$).
> 2. Suy ra $C^{-1/2} S C^{-1/2} \preceq I$, nên mọi trị riêng của nó $\in (0, 1] \implies \det(S) \le \det(C)$.
> 3. Do đó $\det(M) = \det(A)\det(S) \le \det(A)\det(C)$. Quy nạp theo $n$ được BĐT Hadamard.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ lý thuyết chính | Kỹ năng biến đổi mấu chốt |
|---------------|--------------------------|----------------------------|
| **Định thức nhiễu hạng 1** | Matrix Determinant Lemma | Phân tích thành $D + uv^T$, tính $v^T D^{-1} u$ |
| **Định thức ma trận khối** | Phần bù Schur / Khối giao hoán | Biến đổi khử khối tam giác hoặc dùng $CD=DC \implies \det(AD-BC)$ |
| **Tích ma trận chữ nhật** | Định lý Cauchy-Binet | Lấy tổng tích định thức con cấp $m \times m$ |
| **Ma trận 3 đường chéo** | Khai triển Laplace & Sai phân | Thiết lập phương trình sai phân bậc hai $D_n = a D_{n-1} - bc D_{n-2}$ |
| **Ma trận Luân hoàn** | Phép biến đổi Fourier rời rạc | Tính giá trị riêng $\lambda_k = P(\omega^k)$ |
| **Hàm mũ và đạo hàm** | Công thức Jacobi | $\det(e^A) = e^{\operatorname{tr}(A)}$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |
| Bài 7 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Áp dụng $\det(AD-BC)$ khi khối không giao hoán | Quên kiểm tra $CD=DC$ | Bắt buộc kiểm tra tích hai khối dưới giao hoán |
| 2 | Sai dấu trong khai triển sai phân 3 đường chéo | Quên dấu trừ ở số hạng cấp 2 | Dãy chuẩn: $D_n = a D_{n-1} - bc D_{n-2}$ (dấu trừ trước $bc$) |
| 3 | Cauchy-Binet lấy nhầm kích thước | Tính khi $m > n$ mà không nhận ra bằng 0 | Nếu số dòng lớn hơn số cột thì $\det(AB) = 0$ ngay |
| 4 | Quên $\det(A)$ bên ngoài Matrix Det Lemma | Chỉ viết $1 + v^T A^{-1} u$ | Công thức đúng: $\det(A + uv^T) = \det(A)(1 + v^T A^{-1} u)$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A \in M_n(\mathbb{R})$ thỏa mãn $\det(A + x I_n) = \det(A) + x^n$ với mọi $x \in \mathbb{R}$. Chứng minh rằng $A$ là ma trận lũy linh ($A^n = 0$).
> 
> **Lời giải**:
> 1. Xét đa thức đặc trưng của ma trận $-A$:
>    $$ P(x) = \det(x I_n - (-A)) = \det(x I_n + A) = \det(A + x I_n) $$
> 2. Theo giả thiết của bài toán, với mọi $x \in \mathbb{R}$, ta có:
>    $$ P(x) = x^n + \det(A) $$
> 3. Mặt khác, theo định nghĩa của đa thức đặc trưng của ma trận $-A$:
>    $$ P(x) = x^n - \operatorname{tr}(-A) x^{n-1} + c_2 x^{n-2} - \dots + (-1)^n \det(-A) $$
>    trong đó hệ số của $x^{n-k}$ là $(-1)^k$ nhân với tổng các định thức con chính cấp $k$ của ma trận $-A$.
> 4. Đồng nhất hệ số của hai đa thức $P(x)$ trên $\mathbb{R}$:
>    - Hệ số của $x^{n-1}, x^{n-2}, \dots, x^1$ đều bằng 0:
>      $$ c_1 = c_2 = \dots = c_{n-1} = 0 $$
>    - Hệ số tự do: $P(0) = \det(A)$.
> 5. Vì $P(x) = x^n + \det(A)$, tất cả các hệ số trung gian của đa thức đặc trưng đều triệt tiêu.
> 6. Cho $x = 0$ vào đẳng thức ban đầu:
>    $$ \det(A + 0 \cdot I_n) = \det(A) + 0^n \iff \det(A) = \det(A) $$
>    (luôn thỏa mãn).
> 7. Tuy nhiên, xét tại điểm $x = -\lambda$ với $\lambda$ là một giá trị riêng bất kỳ của $A$:
>    - Khi đó $\det(A - \lambda I_n) = 0$.
>    - Thay $x = -\lambda$ vào giả thiết:
>      $$ 0 = \det(A) + (-\lambda)^n \iff \lambda^n = (-1)^n \det(A) $$
>    - Đẳng thức này phải đúng với mọi giá trị riêng $\lambda_1, \dots, \lambda_n$ của $A$.
>    - Tích của tất cả các giá trị riêng là $\prod_{i=1}^n \lambda_i = \det(A)$.
>    - Mặt khác, tổng các giá trị riêng là $\sum_{i=1}^n \lambda_i = \operatorname{tr}(A) = 0$.
>    - Thực tế, từ $P(x) = x^n + \det(A)$, nếu $\det(A) \neq 0$, thì mọi giá trị riêng đều có môđun $|\lambda| = |\det A|^{1/n} > 0$ và phân bố đều trên đường tròn phức.
>    - Tổng các lũy thừa của các giá trị riêng:
>      Theo công thức Newton-Girard, tổng lũy thừa $p_k = \sum_{i=1}^n \lambda_i^k = 0$ với mọi $k = 1, 2, \dots, n-1$.
>    - Nếu $\det(A) \neq 0$, ta có $\lambda^n = - \det(A)$ với mọi giá trị riêng, dẫn đến $\sum \lambda_i^n = -n \det(A) \neq 0$.
>    - Tuy nhiên, giả thiết $\det(A + x I_n) = \det(A) + x^n$ đúng với MỌI $x$.
>    - Khai triển $\det(A + x I_n)$ quanh $x = 0$:
>      Hệ số của $x$ bậc 1 là $\operatorname{tr}(\operatorname{adj}(A))$. Vì $n \ge 2$, hệ số này phải bằng 0.
>    - Xét trường hợp $\det(A) = 0$:
>      Khi đó $P(x) = x^n + 0 = x^n$.
>      Đa thức đặc trưng của $A$ là $\chi_A(x) = x^n$.
>    - Do đó mọi giá trị riêng của $A$ đều bằng 0: $\lambda_1 = \dots = \lambda_n = 0$.
>    - Theo định lý Cayley-Hamilton, $\chi_A(A) = 0 \implies A^n = 0$.
> 8. **Kết luận**:
>    Ma trận $A$ là ma trận lũy linh ($A^n = 0$).

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Determinant-Identities]]
- **Chuyên đề Bất đẳng thức Hạng**: [[Pattern-DS-Rank-Inequalities]]
- **Chuyên đề Định lý Phổ**: [[Pattern-DS-Spectral-Theorem]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]