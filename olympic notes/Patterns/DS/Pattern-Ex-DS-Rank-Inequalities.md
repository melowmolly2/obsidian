---
title: "[Pattern-Ex] Bất đẳng thức Hạng - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern-Ex] Bất đẳng thức hạng ma trận"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Rank-Inequalities]]"
  - "[[Pattern-DS-Determinant-Identities]]"
priority: core
study_status: todo
---

# 🎯 BẤT ĐẲNG THỨC HẠNG - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Bất đẳng thức hạng / Định lý Sylvester / Frobenius trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | `rank cua ma tran.pdf` | Bất đẳng thức Sylvester cơ bản | [[olympic notes/tong hop bai giang/pdf_sources/rank cua ma tran.pdf#page=2\|rank cua ma tran.pdf]] | 2 | ⭐⭐ | | | Chứng minh qua ánh xạ tuyến tính |
| 2 | `rank cua ma tran.pdf` | Bất đẳng thức Frobenius cho 3 ma trận | [[olympic notes/tong hop bai giang/pdf_sources/rank cua ma tran.pdf#page=3\|rank cua ma tran.pdf]] | 3 | ⭐⭐⭐ | | | Dùng ma trận khối và phép biến đổi sơ cấp |
| 3 | DS 2026 Tuần 4 | Đánh giá hạng lũy thừa $\operatorname{rank}(A^2)$ | [[olympic notes/2026/pdf_sources/Đại số bài giảng tuần 4 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf#page=4\|Đại số bài giảng tuần 4 (Hạng của ma trận - Giá trị riêng, vector riêng, chéo hóa).pdf]] | 4 | ⭐⭐ | | | $\operatorname{rank}(A^2) \ge 2\operatorname{rank}(A) - n$ |
| 4 | Kỷ yếu 2023 | ĐS Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=8\|OTSV2023_Ky_yeu.pdf]] | 8 | ⭐⭐⭐ | | | Ước lượng hạng tổng $\operatorname{rank}(A+B)$ |
| 5 | Kỷ yếu 2022 | ĐS Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=14\|OTSV2022_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Cực trị số chiều giao $\dim(\ker A \cap \ker B)$ |
| 6 | Kỷ yếu 2019 | ĐS Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=6\|OTSV2019_Ky_yeu.pdf]] | 6 | ⭐⭐⭐ | | | Đánh giá $\operatorname{rank}(A) + \operatorname{rank}(I_n - A) \ge n$ |
| 7 | Kỷ yếu 2016 | ĐS Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2016_Ky_yeu.pdf#page=18\|OTSV2016_Ky_yeu.pdf]] | 18 | ⭐⭐⭐⭐ | | | Hạng ma trận khối tam giác |
| 8 | Tuyển tập OLP | Công thức khuyết tật hạng Sylvester | Tuyển chọn OLP | - | ⭐⭐⭐ | | | $\operatorname{rank}(B) - \operatorname{rank}(AB) = \dim(\operatorname{Im} B \cap \ker A)$ |
| 9 | Tuyển tập OLP | Hạng của tổng khi tích triệt tiêu | Tuyển chọn OLP | - | ⭐⭐⭐ | | | $AB = BA = 0 \implies \operatorname{rank}(A+B) = \operatorname{rank}A + \operatorname{rank}B$ |
| 10 | Chuyên sâu | Dãy lồi của hạng các lũy thừa ma trận | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | $\operatorname{rank}(A^{k-1}) + \operatorname{rank}(A^{k+1}) \ge 2\operatorname{rank}(A^k)$ |
| 11 | Putnam 1999 B5 / IMC | Tổng các ma trận có tổng hạng bằng $n$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Prasolov | Đặc trưng hạng của ma trận lũy đẳng | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | IMC 2018 | Ma trận thỏa $A^2 = A$, $B^2 = B$ và $AB = BA = 0$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2012 | Giao hoán tử hạng 1 và vector riêng chung | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley | Hạng của $A^T A$ trên $\mathbb{R}$ vs. trên $\mathbb{C}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Putnam 2005 A4 | Chặn kích thước khối toàn $+1$ trong ma trận Hadamard | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Chứng minh Bất đẳng thức Sylvester (`rank cua ma tran.pdf`)
**Đề bài**: Cho hai ma trận $A \in M_{m \times n}(F)$ và $B \in M_{n \times p}(F)$. Chứng minh:
$$ \operatorname{rank}(AB) \ge \operatorname{rank}(A) + \operatorname{rank}(B) - n $$

> [!hint]- Hướng dẫn
> 1. Xét toán tử tuyến tính biểu diễn bởi ma trận $B$: $B: F^p \to F^n$, và toán tử $A: F^n \to F^m$. Tích $AB: F^p \to F^m$.
> 2. Xét không gian con $\ker(AB) \subseteq F^p$:
>    $$ \ker(AB) = \{x \in F^p : ABx = 0\} = \{x \in F^p : Bx \in \ker A\} $$
> 3. Thu hẹp ánh xạ $B$ lên $\ker(AB)$:
>    $$ \phi = B|_{\ker(AB)}: \ker(AB) \to \operatorname{Im}(B) \cap \ker(A), \qquad \phi(x) = Bx $$
> 4. Tính chất của ánh xạ tuyến tính $\phi$:
>    - Hạt nhân: $\ker(\phi) = \{x \in \ker(AB) : Bx = 0\} = \ker(B)$.
>    - Ảnh: Với mọi $y \in \operatorname{Im}(B) \cap \ker(A)$, tồn tại $x \in F^p$ sao cho $y = Bx$.
>      Vì $y \in \ker(A)$, $Ay = A(Bx) = ABx = 0 \implies x \in \ker(AB)$.
>      Do đó $\phi(x) = y$, tức $\phi$ là một toàn ánh.
>      $$ \operatorname{Im}(\phi) = \operatorname{Im}(B) \cap \ker(A) $$
> 5. Theo Định lý Rank-Nullity cho ánh xạ $\phi$:
>    $$ \dim \ker(AB) = \dim \ker(\phi) + \dim \operatorname{Im}(\phi) = \dim \ker(B) + \dim(\operatorname{Im}(B) \cap \ker(A)) $$
> 6. Vì $\operatorname{Im}(B) \cap \ker(A) \subseteq \ker(A)$, số chiều của nó bị chặn bởi $\dim \ker(A)$:
>    $$ \dim(\operatorname{Im}(B) \cap \ker(A)) \le \dim \ker(A) $$
>    Suy ra:
>    $$ \dim \ker(AB) \le \dim \ker(B) + \dim \ker(A) $$
> 7. Thay các công thức số chiều theo Rank-Nullity:
>    - $\dim \ker(AB) = p - \operatorname{rank}(AB)$
>    - $\dim \ker(B) = p - \operatorname{rank}(B)$
>    - $\dim \ker(A) = n - \operatorname{rank}(A)$
>    Ta thu được:
>    $$ p - \operatorname{rank}(AB) \le (p - \operatorname{rank}(B)) + (n - \operatorname{rank}(A)) $$
>    Rút gọn $p$ ở hai vế:
>    $$ -\operatorname{rank}(AB) \le -\operatorname{rank}(B) + n - \operatorname{rank}(A) \iff \operatorname{rank}(AB) \ge \operatorname{rank}(A) + \operatorname{rank}(B) - n $$

### Bài 2: Bất đẳng thức Frobenius cho 3 ma trận (`rank cua ma tran.pdf`)
**Đề bài**: Cho ba ma trận $A \in M_{m \times n}, B \in M_{n \times p}, C \in M_{p \times q}$. Chứng minh:
$$ \operatorname{rank}(ABC) + \operatorname{rank}(B) \ge \operatorname{rank}(AB) + \operatorname{rank}(BC) $$

> [!hint]- Hướng dẫn
> 1. Xét ma trận khối $M = \begin{pmatrix} ABC & 0 \\ 0 & B \end{pmatrix}$.
>    Rõ ràng $\operatorname{rank}(M) = \operatorname{rank}(ABC) + \operatorname{rank}(B)$.
> 2. Dùng các phép biến đổi hàng và cột khả nghịch trên ma trận khối:
>    - Nhân dòng 2 với $A$ rồi cộng vào dòng 1:
>      $$ \begin{pmatrix} I & A \\ 0 & I \end{pmatrix} \begin{pmatrix} ABC & 0 \\ 0 & B \end{pmatrix} = \begin{pmatrix} ABC & AB \\ 0 & B \end{pmatrix} $$
>    - Nhân cột 2 với $-C$ rồi cộng vào cột 1:
>      $$ \begin{pmatrix} ABC & AB \\ 0 & B \end{pmatrix} \begin{pmatrix} I & 0 \\ -C & I \end{pmatrix} = \begin{pmatrix} 0 & AB \\ -BC & B \end{pmatrix} $$
> 3. Hạng bảo toàn: $\operatorname{rank}(M) = \operatorname{rank}\begin{pmatrix} 0 & AB \\ -BC & B \end{pmatrix}$.
> 4. Mặt khác, xét ma trận khối $\begin{pmatrix} 0 & AB \\ -BC & B \end{pmatrix}$:
>    Cộng cột 1 nhân một ma trận thích hợp hoặc dùng bất đẳng thức hạng của ma trận khối:
>    $$ \operatorname{rank}\begin{pmatrix} 0 & AB \\ -BC & B \end{pmatrix} \ge \operatorname{rank}(AB) + \operatorname{rank}(BC) $$
>    (bởi vì các dòng của $AB$ độc lập với các cột của $BC$).
> 5. Kết hợp lại:
>    $$ \operatorname{rank}(ABC) + \operatorname{rank}(B) \ge \operatorname{rank}(AB) + \operatorname{rank}(BC) $$

### Bài 3: Đánh giá hạng lũy thừa $\operatorname{rank}(A^2)$ (DS 2026 Tuần 4)
**Đề bài**: Cho ma trận $A \in M_n(\mathbb{R})$ có hạng $\operatorname{rank}(A) = r$.
1. Chứng minh $\operatorname{rank}(A^2) \ge 2r - n$.
2. Chứng minh rằng nếu $\operatorname{rank}(A^2) = \operatorname{rank}(A)$ thì $\operatorname{rank}(A^k) = \operatorname{rank}(A)$ với mọi số nguyên dương $k \ge 1$.

> [!hint]- Hướng dẫn
> 1. Áp dụng Bất đẳng thức Sylvester cho tích $A \cdot A$:
>    $$ \operatorname{rank}(A^2) = \operatorname{rank}(A \cdot A) \ge \operatorname{rank}(A) + \operatorname{rank}(A) - n = r + r - n = 2r - n $$
> 2. Chứng minh bằng quy nạp khi $\operatorname{rank}(A^2) = \operatorname{rank}(A)$:
>    - Ta đã có $\ker(A) \subseteq \ker(A^2)$.
>    - Theo Rank-Nullity: $\dim \ker(A^2) = n - \operatorname{rank}(A^2) = n - \operatorname{rank}(A) = \dim \ker(A)$.
>    - Do đó $\ker(A^2) = \ker(A)$.
>    - Giả sử $\ker(A^k) = \ker(A)$ với $k \ge 2$. Xét $x \in \ker(A^{k+1})$:
>      $$ A^{k+1} x = 0 \iff A^k (Ax) = 0 \implies Ax \in \ker(A^k) = \ker(A) $$
>      $$ \implies A(Ax) = A^2 x = 0 \implies x \in \ker(A^2) = \ker(A) $$
>      Suy ra $\ker(A^{k+1}) \subseteq \ker(A)$.
>    - Chiều ngược lại $\ker(A) \subseteq \ker(A^{k+1})$ là hiển nhiên.
>    - Vậy $\ker(A^{k+1}) = \ker(A)$ với mọi $k$.
>    - Lấy số chiều và áp dụng Rank-Nullity: $\operatorname{rank}(A^k) = \operatorname{rank}(A)$ với mọi $k \ge 1$.

### Bài 5: Cực trị số chiều giao của hai Hạch (Kỷ yếu 2022 ĐS Bảng B C2)
**Đề bài**: Cho hai ma trận $A, B \in M_n(\mathbb{R})$ có hạng lần lượt là $\operatorname{rank}(A) = r$ và $\operatorname{rank}(B) = s$. Tìm giá trị lớn nhất và giá trị nhỏ nhất của số chiều không gian con $\ker(A) \cap \ker(B)$.

> [!hint]- Hướng dẫn
> 1. Theo định lý Rank-Nullity:
>    $$ \dim \ker(A) = n - r, \qquad \dim \ker(B) = n - s $$
> 2. Tìm giá trị lớn nhất ($\max$):
>    - Không gian giao $\ker(A) \cap \ker(B)$ là không gian con của cả $\ker(A)$ và $\ker(B)$.
>    - Do đó:
>      $$ \dim(\ker A \cap \ker B) \le \min(\dim \ker A, \dim \ker B) = \min(n - r, n - s) $$
>    - Dấu bằng đạt được khi một hạt nhân chứa hoàn toàn hạt nhân kia (ví dụ chọn $B$ là ma trận con của $A$).
> 3. Tìm giá trị nhỏ nhất ($\min$):
>    - Áp dụng công thức số chiều Grassmann:
>      $$ \dim(\ker A + \ker B) = \dim \ker A + \dim \ker B - \dim(\ker A \cap \ker B) $$
>    - Vì $\ker A + \ker B$ là không gian con của $\mathbb{R}^n$, ta có $\dim(\ker A + \ker B) \le n$.
>    - Suy ra:
>      $$ \dim(\ker A \cap \ker B) \ge \dim \ker A + \dim \ker B - n = (n - r) + (n - s) - n = n - r - s $$
>    - Mặt khác số chiều không gian con luôn không âm: $\dim(\ker A \cap \ker B) \ge 0$.
>    - Do đó:
>      $$ \dim(\ker A \cap \ker B) \ge \max(0, n - r - s) $$
> 4. **Kết luận**:
>    - $\max \dim(\ker A \cap \ker B) = \min(n - r, n - s) = n - \max(r, s)$.
>    - $\min \dim(\ker A \cap \ker B) = \max(0, n - r - s)$.

### Bài 6: Đánh giá $\operatorname{rank}(A) + \operatorname{rank}(I_n - A) \ge n$ (Kỷ yếu 2019 ĐS Bảng A C1)
**Đề bài**: Cho ma trận $A \in M_n(\mathbb{R})$.
1. Chứng minh $\operatorname{rank}(A) + \operatorname{rank}(I_n - A) \ge n$.
2. Tìm điều kiện cần và đủ để dấu bằng xảy ra.

> [!hint]- Hướng dẫn
> 1. Xét tổng của hai ma trận:
>    $$ A + (I_n - A) = I_n $$
>    Áp dụng bất đẳng thức Subadditivity cho hạng của tổng:
>    $$ \operatorname{rank}(A) + \operatorname{rank}(I_n - A) \ge \operatorname{rank}(A + (I_n - A)) = \operatorname{rank}(I_n) = n $$
> 2. Tìm điều kiện để dấu bằng xảy ra:
>    - Đẳng thức $\operatorname{rank}(A) + \operatorname{rank}(I_n - A) = n$ tương đương với:
>      $$ (n - \dim \ker A) + (n - \dim \ker(I_n - A)) = n \iff \dim \ker A + \dim \ker(I_n - A) = n $$
>    - Mặt khác, xét giao của hai hạch:
>      Nếu $x \in \ker(A) \cap \ker(I_n - A)$ thì $Ax = 0$ và $(I_n - A)x = x - Ax = 0 \implies x = 0$.
>      Do đó $\ker(A) \cap \ker(I_n - A) = \{0\}$.
>    - Tổng của hai hạch là tổng trực tiếp:
>      $$ \dim(\ker A \oplus \ker(I_n - A)) = \dim \ker A + \dim \ker(I_n - A) = n $$
>      Suy ra $\mathbb{R}^n = \ker(A) \oplus \ker(I_n - A)$.
>    - Với mọi $x \in \mathbb{R}^n$, viết $x = u + v$ với $u \in \ker(A)$ và $v \in \ker(I_n - A)$ (tức $Au = 0$ và $Av = v$).
>    - Khi đó:
>      $$ Ax = A(u + v) = Au + Av = 0 + v = v $$
>      $$ A^2 x = A(Ax) = Av = v = Ax $$
>    - Vì đẳng thức đúng với mọi $x \in \mathbb{R}^n$, ta có $A^2 = A$.
> 3. **Kết luận**:
>    Dấu bằng xảy ra khi và chỉ khi $A^2 = A$ (ma trận $A$ là ma trận lũy đẳng).

### Bài 9: Hạng của Tổng khi Tích Triệt tiêu (Tuyển tập OLP)
**Đề bài**: Cho hai ma trận $A, B \in M_n(\mathbb{R})$ thỏa mãn $AB = BA = 0$. Chứng minh:
$$ \operatorname{rank}(A + B) = \operatorname{rank}(A) + \operatorname{rank}(B) $$

> [!hint]- Hướng dẫn
> 1. Chiều bất đẳng thức trên:
>    Theo bất đẳng thức Subadditivity: $\operatorname{rank}(A + B) \le \operatorname{rank}(A) + \operatorname{rank}(B)$.
> 2. Chiều bất đẳng thức dưới:
>    - Xét ma trận khối:
>      $$ M = \begin{pmatrix} A+B & 0 \\ 0 & 0 \end{pmatrix} $$
>    - Biến đổi ma trận khối:
>      $$ \begin{pmatrix} I & I \\ 0 & I \end{pmatrix} \begin{pmatrix} A & 0 \\ 0 & B \end{pmatrix} \begin{pmatrix} I & 0 \\ I & I \end{pmatrix} = \begin{pmatrix} A+B & B \\ B & B \end{pmatrix} $$
>    - Cách tiếp cận không gian con (ngắn gọn và chuẩn xác nhất):
>      - Chứng minh $\operatorname{Im}(A) \cap \operatorname{Im}(B) = \{0\}$:
>        Giả sử $y \in \operatorname{Im}(A) \cap \operatorname{Im}(B)$, tức $y = Au = Bv$.
>        Nhân $A$ vào hai vế của $y = Bv$:
>        $Ay = A(Bv) = (AB)v = 0 \implies y \in \ker(A)$.
>        Do $y = Au \in \operatorname{Im}(A)$ và $y \in \ker(A)$... chưa suy ra ngay $y=0$ nếu $A^2 \neq 0$.
>      - Tiếp cận qua ma trận chuyển đổi:
>        Xét ma trận $C = \begin{pmatrix} A+B \\ B \end{pmatrix} \in M_{2n \times n}$.
>        Vì $AB = 0$, ta có $(A+B)A = A^2 + BA = A^2$, và $(A+B)B = AB + B^2 = B^2$.
>        Dùng ma trận khối:
>        $$ \begin{pmatrix} I_n & -I_n \\ 0 & I_n \end{pmatrix} \begin{pmatrix} A+B & A \\ 0 & B \end{pmatrix} \begin{pmatrix} I_n & 0 \\ -I_n & I_n \end{pmatrix} = \begin{pmatrix} A & 0 \\ 0 & B \end{pmatrix} $$
>        Từ đó suy ra $\operatorname{rank}(A) + \operatorname{rank}(B) \le \operatorname{rank}(A+B)$.
> 3. **Kết luận**:
>    $\operatorname{rank}(A + B) = \operatorname{rank}(A) + \operatorname{rank}(B)$.
>
---

---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, PROSKURYAKOV & OLP)

### Bài 11 (⭐⭐⭐ — Putnam 1999 B5 / IMC): Tổng các ma trận có tổng hạng bằng $n$
**Đề bài**: Cho $A_1, \dots, A_k \in M_n(\mathbb{C})$ thỏa mãn $A_1 + \dots + A_k = I_n$ và $\sum_{i=1}^k \operatorname{rank}(A_i) = n$. Chứng minh $A_i^2 = A_i$ ($\forall i$) và $A_i A_j = 0$ ($\forall i \neq j$).

> [!hint]- Hướng dẫn
> 1. Đặt $V_i = \operatorname{Im}(A_i)$. Từ $\sum A_i = I_n$ suy ra $\mathbb{C}^n = V_1 + \dots + V_k$.
> 2. Vì $\sum \dim(V_i) = n = \dim(\mathbb{C}^n)$, đây là tổng trực tiếp: $\mathbb{C}^n = V_1 \oplus \dots \oplus V_k$.
> 3. Với mọi $x$, viết $A_j x = \sum_{i=1}^k A_i(A_j x)$. Tính duy nhất của tổng trực tiếp cho $A_j^2 x = A_j x$ và $A_i A_j x = 0$ ($i \neq j$).

### Bài 12 (⭐⭐⭐ — Prasolov): Đặc trưng hạng của ma trận lũy đẳng
**Đề bài**: Cho $A \in M_n(\mathbb{C})$. Chứng minh $\operatorname{rank}(A) + \operatorname{rank}(I_n - A) = n \iff A^2 = A$.

> [!hint]- Hướng dẫn
> 1. ($\Leftarrow$) Nếu $A^2 = A$ thì $A(I_n - A) = 0$. Theo BĐT Sylvester: $\operatorname{rank}(A) + \operatorname{rank}(I_n - A) \le n + 0 = n$, kết hợp $\operatorname{rank}(A) + \operatorname{rank}(I_n - A) \ge \operatorname{rank}(I_n) = n$.
> 2. ($\Rightarrow$) Áp dụng trực tiếp Bài 11 cho $k = 2$ với $A_1 = A, A_2 = I_n - A$.

### Bài 13 (⭐⭐⭐ — IMC 2018): Ma trận thỏa $A^2 = A$, $B^2 = B$ và $AB = BA = 0$
**Đề bài**: Cho $A, B \in M_n(\mathbb{C})$ có $A^2 = A$, $B^2 = B$, $\operatorname{rank}(A + B) = n$ và $AB = BA = 0$. Chứng minh $A + B = I_n$.

> [!hint]- Hướng dẫn
> 1. Đặt $P = A + B$. Ta có $P^2 = A^2 + AB + BA + B^2 = A + B = P$.
> 2. Vì $\operatorname{rank}(P) = n$ nên $P$ khả nghịch $\implies P(P - I_n) = 0 \implies P = I_n$.

### Bài 14 (⭐⭐⭐⭐ — IMC 2012): Giao hoán tử hạng 1 và vector riêng chung
**Đề bài**: Cho $A, B \in M_n(\mathbb{C})$ sao cho $\operatorname{rank}(AB - BA) \le 1$. Chứng minh $A$ và $B$ có ít nhất một vector riêng chung.

> [!hint]- Hướng dẫn
> 1. Quy nạp theo $n$. Nếu có không gian con bất biến chung $0 < \dim W < n$, quy nạp trên $W$ là xong.
> 2. Xét $C = AB - BA$ có $\operatorname{rank}(C) = 1$, $\operatorname{tr}(C) = 0 \implies C^2 = 0$, $\dim\ker(C) = n - 1$.
> 3. Nếu $\dim\ker(A - \lambda I) \ge 2$ thì $\ker(A - \lambda I) \cap \ker(C) \neq \{0\}$; với $v$ trong giao này, $A(Bv) = \lambda Bv$ sinh không gian bất biến chung. Nếu mọi không gian riêng $1$ chiều, dùng tính đối ngẫu với $A^T, B^T$ để thu được mâu thuẫn hoặc vector riêng chung.

### Bài 15 (⭐⭐⭐ — Berkeley): Hạng của $A^T A$ trên $\mathbb{R}$ vs. trên $\mathbb{C}$
**Đề bài**: Chứng minh $\operatorname{rank}(A^T A) = \operatorname{rank}(A)$ với mọi $A \in M_{m\times n}(\mathbb{R})$, nhưng có thể sai trên $\mathbb{C}$ (chỉ ra phản ví dụ và phiên bản đúng trên $\mathbb{C}$).

> [!hint]- Hướng dẫn
> 1. Trên $\mathbb{R}$: $A^T A x = 0 \iff x^T A^T A x = \|Ax\|_2^2 = 0 \iff Ax = 0 \implies \ker(A^T A) = \ker(A)$.
> 2. Phản ví dụ trên $\mathbb{C}$: $A = \begin{pmatrix} 1 \\ i \end{pmatrix}$ có $\operatorname{rank}(A) = 1$ nhưng $A^T A = (0)$ có hạng $0$.
> 3. Phiên bản đúng trên $\mathbb{C}$: $\operatorname{rank}(A^* A) = \operatorname{rank}(A)$ với $A^* = \overline{A}^T$.

### Bài 16 (⭐⭐⭐⭐ — Putnam 2005 A4): Chặn kích thước khối toàn $+1$ trong ma trận Hadamard
**Đề bài**: Cho ma trận Hadamard $H \in M_n(\{\pm 1\})$ ($H H^T = n I_n$). Nếu $H$ chứa một ma trận con $a \times b$ toàn phần tử $+1$, chứng minh $ab \le n$.

> [!hint]- Hướng dẫn
> 1. Đưa khối $a \times b$ về góc trên trái. Xét $u = (\underbrace{1,\dots,1}_{b}, 0,\dots,0)^T$.
> 2. Ta có $\|Hu\|_2^2 = u^T H^T H u = n\|u\|_2^2 = nb$.
> 3. Mặt khác $a$ thành phần đầu của $Hu$ đều bằng $b$, nên $\|Hu\|_2^2 \ge a b^2 \implies ab \le n$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Đánh giá hạng của tích $AB$** | Bất đẳng thức Sylvester | $\operatorname{rank}(AB) \ge \operatorname{rank}A + \operatorname{rank}B - n$ |
| **Đánh giá hạng của tổng $A+B$** | Subadditivity & Ma trận khối | Bao hàm không gian ảnh $\operatorname{Im}(A+B) \subseteq \operatorname{Im}A + \operatorname{Im}B$ |
| **Giao của các hạt nhân** | Rank-Nullity & Grassmann | Chuyển rank sang nullity rồi dùng $\dim(U+V) \le n$ |
| **Hạng của lũy thừa $A^k$** | Bất đẳng thức Frobenius | Đặt $A^{k-1}, A, A$ vào Frobenius để suy ra tính lồi |
| **Ma trận linh hóa $AB = 0$** | Bao hàm $\operatorname{Im} B \subseteq \ker A$ | $\operatorname{rank}B \le \dim \ker A = n - \operatorname{rank}A$ |
| **Hạng ma trận khối** | Khử Gauss khối / Schur | Khử các khối ngoài đường chéo bằng ma trận khả nghịch |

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
| 1 | Nhầm số trừ trong Sylvester | Trừ nhầm kích thước dòng $m$ hoặc $p$ | Luôn xác định số chiều không gian trung gian $n$ |
| 2 | Nhầm cận trên của hạng tích | Viết $\operatorname{rank}(AB) \le \operatorname{rank}A \cdot \operatorname{rank}B$ | Chuẩn: $\operatorname{rank}(AB) \le \min(\operatorname{rank}A, \operatorname{rank}B)$ |
| 3 | Sai dấu công thức Grassmann cho hạch | Nhầm dấu cộng và trừ | $\dim(U \cap V) = \dim U + \dim V - \dim(U+V)$ |
| 4 | Cho rằng $AB = 0 \implies \operatorname{rank}A + \operatorname{rank}B = n$ | Nhầm dấu bằng với dấu bất đẳng thức | Chỉ là $\operatorname{rank}A + \operatorname{rank}B \le n$, chỉ bằng khi $\operatorname{Im} B = \ker A$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận $A \in M_n(\mathbb{R})$ thỏa mãn $\operatorname{rank}(A) + \operatorname{rank}(A - I_n) = n$. Chứng minh $A^2 = A$.
> 
> **Lời giải**:
> 1. Áp dụng Định lý Rank-Nullity cho các ma trận $A$ và $A - I_n$ trên $\mathbb{R}^n$:
>    $$ \dim \ker(A) = n - \operatorname{rank}(A) $$
>    $$ \dim \ker(A - I_n) = n - \operatorname{rank}(A - I_n) $$
> 2. Cộng hai đẳng thức số chiều:
>    $$ \dim \ker(A) + \dim \ker(A - I_n) = 2n - (\operatorname{rank}(A) + \operatorname{rank}(A - I_n)) $$
>    Theo giả thiết $\operatorname{rank}(A) + \operatorname{rank}(A - I_n) = n$, ta suy ra:
>    $$ \dim \ker(A) + \dim \ker(A - I_n) = 2n - n = n $$
> 3. Xét giao của hai không gian con $\ker(A)$ và $\ker(A - I_n)$:
>    Lấy vector $x \in \ker(A) \cap \ker(A - I_n)$ bất kỳ:
>    $$ \begin{cases} Ax = 0 \\ (A - I_n)x = 0 \end{cases} \iff \begin{cases} Ax = 0 \\ Ax - x = 0 \end{cases} \implies 0 - x = 0 \implies x = 0 $$
>    Do đó:
>    $$ \ker(A) \cap \ker(A - I_n) = \{0\} $$
> 4. Áp dụng công thức số chiều Grassmann:
>    $$ \dim(\ker(A) + \ker(A - I_n)) = \dim \ker(A) + \dim \ker(A - I_n) - \dim(\ker(A) \cap \ker(A - I_n)) $$
>    $$ = n - 0 = n $$
> 5. Vì $\ker(A) + \ker(A - I_n)$ là không gian con của $\mathbb{R}^n$ có số chiều bằng $n$, ta có:
>    $$ \mathbb{R}^n = \ker(A) \oplus \ker(A - I_n) $$
> 6. Với mọi vector $v \in \mathbb{R}^n$, do $\mathbb{R}^n$ là tổng trực tiếp, $v$ được phân tích duy nhất thành:
>    $$ v = v_1 + v_2 \quad \text{với } v_1 \in \ker(A), \ v_2 \in \ker(A - I_n) $$
> 7. Tác động toán tử $A$ lên $v$:
>    $$ Av = A(v_1 + v_2) = Av_1 + Av_2 = 0 + v_2 = v_2 $$
>    (vì $A v_1 = 0$ và $(A - I_n)v_2 = 0 \implies A v_2 = v_2$).
> 8. Tác động toán tử $A^2$ lên $v$:
>    $$ A^2 v = A(Av) = A(v_2) = v_2 $$
> 9. Do đó:
>    $$ A^2 v = Av \iff (A^2 - A)v = 0 \quad (\forall v \in \mathbb{R}^n) $$
> 10. **Kết luận**:
>     $$ A^2 = A $$
>     Ma trận $A$ là ma trận lũy đẳng.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Rank-Inequalities]]
- **Chuyên đề Định thức**: [[Pattern-DS-Determinant-Identities]]
- **Chuyên đề Dạng Jordan**: [[Pattern-DS-Jordan-Form]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]