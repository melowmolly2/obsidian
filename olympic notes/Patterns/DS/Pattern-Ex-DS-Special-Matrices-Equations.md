---
title: "[Pattern-Ex] Ma Trận Đặc Biệt, Vết & Phương Trình Ma Trận - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern-Ex] Ma trận đặc biệt và phương trình ma trận"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Special-Matrices-Equations]]"
  - "[[Pattern-DS-Jordan-Form]]"
---

# 🎯 MA TRẬN ĐẶC BIỆT, VẾT & PHƯƠNG TRÌNH MA TRẬN - BÀI TẬP & GỢI Ý GIẢI

> **Cách dùng**: Đọc đề → Kiểm tra ngay 3 vũ khí: **(1) Vết $\operatorname{tr}$, (2) Đa thức đặc trưng / Jordan, (3) Phân tích qua $\mathbb{C}$**.
> **Mục tiêu**: Giải gọn mỗi bài trong 10–20 phút, trình bày sạch không trượt giả thiết giao hoán.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | OLP 2022 ĐS B.4 | $B^2 = \begin{pmatrix}\lambda & 1\\ 0 & \lambda\end{pmatrix}$: tồn tại nghiệm khi $\lambda \ne 0$, vô nghiệm khi $\lambda = 0$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=23\|OTSV2022_Ky_yeu.pdf]] | 23 | ⭐⭐ | | | Cayley-Hamilton cho $B^4 = 0$ |
| 2 | OLP 2023 ĐS A.4 | Phương trình $\sin A = \begin{pmatrix}1 & 2023\\ 0 & 1\end{pmatrix}$ trên $M_2(\mathbb{C})$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=7\|OTSV2023_Ky_yeu.pdf]] | 7 | ⭐⭐⭐ | | | Dạng Jordan 2×2 + $\sin\lambda=1 \Rightarrow \cos\lambda=0$ |
| 3 | OLP 2019 ĐS (Đề xuất 2.9) | $\det(I + A^2) \ge 0$ và $AB=0 \implies \det(I + A^{2p} + B^{2q}) \ge 0$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=11\|OTSV2019_Ky_yeu.pdf]] | 11 | ⭐⭐⭐ | | | Nhân tử $(I + iA^p + iB^q)$ (kiểm tra $AB=0$!) |
| 4 | DS 2026 Đợt 1 BTVN 1 (Bài 2) | $A \pm B$ khả nghịch, $C = (A-B)^{-1}+(A+B)^{-1}$: CMR $ACA-ACB+BCA-BCB=2A$ | [[olympic notes/2026/pdf_sources/Đại số btvn tuần 1 (Ma trận - Định thức).pdf#page=1\|Đại số btvn tuần 1 (Ma trận - Định thức).pdf]] | 1 | ⭐⭐ | | | Viết lại $(A+B)C(A-B)$ |
| 5 | DS 2026 Trên lớp 3p1 (Bài 1) | $A$ lũy linh bậc $k \implies \{I_n, A, \dots, A^{k-1}\}$ độc lập tuyến tính | [[olympic notes/2026/pdf_sources/Đại số trên lớp tuần 3 p1 (Không gian vector - Ánh xạ tuyến tính).pdf#page=1\|Đại số trên lớp tuần 3 p1 (Không gian vector - Ánh xạ tuyến tính).pdf]] | 1 | ⭐⭐ | | | Nhân lần lượt với $A^{k-1}, A^{k-2}, \dots$ |
| 6 | OLP 2010 / `tai lieu dai so.pdf` | $A^k = 0 \implies I \pm A$ khả nghịch và $\operatorname{rank}(A) = \operatorname{rank}(A + A^2 + \dots + A^m)$ | [[olympic notes/tong hop bai giang/pdf_sources/tai lieu dai so.pdf#page=1\|tai lieu dai so.pdf]] | 1 | ⭐⭐ | | | Factor $A(I + A + \dots + A^{m-1})$ |
| 7 | `BT khong gian vector.pdf` | $AB - BA = B \implies B$ là ma trận lũy linh | [[olympic notes/tong hop bai giang/pdf_sources/BT khong gian vector.pdf#page=1\|BT khong gian vector.pdf]] | 1 | ⭐⭐⭐ | | | Quy nạp $AB^k - B^k A = k B^k$ rồi lấy vết |
| 8 | OLP 2010 / `BT khong gian vector.pdf` | $\operatorname{tr}(A^k) = 0$ ($\forall k = 1..n$) $\implies A$ lũy linh | [[olympic notes/tong hop bai giang/pdf_sources/BT khong gian vector.pdf#page=1\|BT khong gian vector.pdf]] | 1 | ⭐⭐⭐ | | | Hệ Vandermonde cho các giá trị riêng $\ne 0$ |
| 9 | OLP 2023 ĐS A.5 | Tập $P_n$ các ma trận khả nghịch $0$-$1$ sao cho $A^{-1}$ cũng chỉ gồm $0, 1$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=10\|OTSV2023_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Chính là nhóm ma trận hoán vị! |

---

## 2. ĐỀ BÀI ĐẦY ĐỦ & GỢI Ý GIẢI CHI TIẾT

### Bài 1 (OLP 2022 ĐS B.4)
**Đề bài**:
- **(a)** Với $\lambda$ là một số phức khác $0$, cho $A = \begin{pmatrix}\lambda & 1 \\ 0 & \lambda\end{pmatrix}$. Chứng minh rằng tồn tại một ma trận $B$ vuông cấp $2$ với hệ số phức sao cho $B^2 = A$.
- **(b)** Tồn tại hay không một ma trận $B$ vuông cấp $2$ với hệ số phức sao cho $B^2 = \begin{pmatrix}0 & 1 \\ 0 & 0\end{pmatrix}$?

> [!hint]- Hướng dẫn
> - **(a) Với $\lambda \ne 0$**: Tồn tại $\mu \in \mathbb{C} \setminus \{0\}$ sao cho $\mu^2 = \lambda$. Chọn:
>   $$ B = \begin{pmatrix}\mu & \frac{1}{2\mu} \\ 0 & \mu\end{pmatrix} \implies B^2 = \begin{pmatrix}\mu^2 & 2\mu \cdot \frac{1}{2\mu} \\ 0 & \mu^2\end{pmatrix} = \begin{pmatrix}\lambda & 1 \\ 0 & \lambda\end{pmatrix}. $$
> - **(b) Với $\lambda = 0$**: Giả sử tồn tại $B \in M_2(\mathbb{C})$ sao cho $B^2 = N = \begin{pmatrix}0 & 1 \\ 0 & 0\end{pmatrix}$.
>   - Khi đó $B^4 = N^2 = 0$, nên mọi giá trị riêng của $B$ đều bằng $0$.
>   - Vì $B$ cấp $2 \times 2$, đa thức đặc trưng của $B$ là $\chi_B(x) = x^2$.
>   - Theo **Định lý Cayley–Hamilton**, $B^2 = 0$, mâu thuẫn với $B^2 = N \ne 0$.
>   - Vậy **không tồn tại** ma trận $B$ thỏa mãn.
>
---

### Bài 2 (OLP 2023 ĐS A.4)
**Đề bài**: Với mỗi ma trận vuông $A$ có phần tử là các số phức, ta định nghĩa:
$$ \sin A = \lim_{k \to \infty} \sum_{n=0}^k \frac{(-1)^n}{(2n + 1)!} A^{2n + 1}. $$
- **(a)** Tìm các phần tử của ma trận $\sin A$ với $A = \begin{pmatrix}1 & -1 \\ 0 & 2\end{pmatrix}$.
- **(b)** Cho $x, y$ là hai số thực bất kỳ, hãy tìm các phần tử của ma trận $\sin A$ với $A = \begin{pmatrix}x & y \\ 0 & x\end{pmatrix}$ theo $x, y$.
- **(c)** Tồn tại hay không một ma trận vuông $A$ cấp $2$ với phần tử là các số thực sao cho $\sin A = \begin{pmatrix}1 & 2023 \\ 0 & 1\end{pmatrix}$?

> [!hint]- Hướng dẫn
> 1. **(a)**: Chéo hóa $A = C \operatorname{diag}(1, 2) C^{-1}$ với $C = \begin{pmatrix}1 & -1 \\ 0 & 1\end{pmatrix}$, suy ra:
>    $$ \sin A = \begin{pmatrix}1 & -1 \\ 0 & 1\end{pmatrix}\begin{pmatrix}\sin 1 & 0 \\ 0 & \sin 2\end{pmatrix}\begin{pmatrix}1 & 1 \\ 0 & 1\end{pmatrix} = \begin{pmatrix}\sin 1 & \sin 1 - \sin 2 \\ 0 & \sin 2\end{pmatrix}. $$
> 2. **(b)**: Bằng quy nạp $A^n = \begin{pmatrix}x^n & n x^{n-1} y \\ 0 & x^n\end{pmatrix}$, thay vào chuỗi lũy thừa của $\sin$:
>    $$ \sin\begin{pmatrix}x & y \\ 0 & x\end{pmatrix} = \begin{pmatrix}\sin x & y\cos x \\ 0 & \sin x\end{pmatrix}. $$
> 3. **(c)**: Giả sử tồn tại $A \in M_2(\mathbb{R}) \subset M_2(\mathbb{C})$ thỏa mãn. Đưa $A$ về dạng chuẩn Jordan $C^{-1} A C = J$ trên $\mathbb{C}$:
>    - **Trường hợp 1**: $J = \begin{pmatrix}\lambda_1 & 0 \\ 0 & \lambda_2\end{pmatrix} \implies C^{-1}(\sin A)C = \operatorname{diag}(\sin\lambda_1, \sin\lambda_2)$ chéo hóa được, nhưng $M = \begin{pmatrix}1 & 2023 \\ 0 & 1\end{pmatrix}$ không chéo hóa được (loại).
>    - **Trường hợp 2**: $J = \begin{pmatrix}\lambda & 1 \\ 0 & \lambda\end{pmatrix} \implies C^{-1}(\sin A)C = \begin{pmatrix}\sin\lambda & \cos\lambda \\ 0 & \sin\lambda\end{pmatrix}$. So sánh giá trị riêng với $M$ cho $\sin\lambda = 1 \implies \cos\lambda = 0 \implies C^{-1} M C = I_2 \implies M = I_2$, vô lý vì $2023 \ne 0$.
>    - **Kết luận**: Phương trình **vô nghiệm**.
>
---

### Bài 3 (OLP 2019 ĐS — Đề xuất 2.9)
**Đề bài**:
- **(a)** Chứng minh rằng $\det(I_n + A^2) \ge 0$ với mọi ma trận vuông thực $A \in M_n(\mathbb{R})$.
- **(b)** Cho hai ma trận vuông thực $A, B \in M_n(\mathbb{R})$ thỏa mãn $AB = 0$, và hai số nguyên dương $p, q$. Chứng minh rằng:
  $$ \det(I_n + A^{2p} + B^{2q}) \ge 0. $$

> [!hint]- Hướng dẫn
> 1. **(a)**: Với $A \in M_n(\mathbb{R})$:
>    $$ \det(I_n + A^2) = \det(I_n + iA)\det(I_n - iA) = \det(I_n + iA)\,\overline{\det(I_n + iA)} = |\det(I_n + iA)|^2 \ge 0. $$
> 2. **(b)**: Lưu ý ta có $A^{2p} B^{2q} = 0$, nhưng chưa chắc $B^{2q} A^{2p} = 0$. Do đó dùng phân tích nhân hai khối:
>    $$ (I_n + A^{2p})(I_n + B^{2q}) = I_n + A^{2p} + B^{2q} + A^{2p} B^{2q} = I_n + A^{2p} + B^{2q}. $$
>    Lấy định thức hai vế và áp dụng ý (a) cho $A^p$ và $B^q$:
>    $$ \det(I_n + A^{2p} + B^{2q}) = \det\big(I_n + (A^p)^2\big)\cdot \det\big(I_n + (B^q)^2\big) \ge 0 \cdot 0 = 0. $$
>
---

### Bài 4 (DS 2026 Đợt 1 BTVN 1 — Bài 2)
**Đề bài**: Cho $A, B$ là các ma trận vuông cấp $n$ sao cho các ma trận $A - B$ và $A + B$ khả nghịch. Đặt:
$$ C = (A - B)^{-1} + (A + B)^{-1}. $$
Chứng minh rằng $ACA - ACB + BCA - BCB = 2A$.

> [!hint]- Hướng dẫn
> 1. Nhóm nhân tử vế trái (giữ đúng thứ tự trái-phải):
>    $$ ACA - ACB + BCA - BCB = (A + B) C (A - B). $$
> 2. Thay $C = (A - B)^{-1} + (A + B)^{-1}$ vào:
>    $$ (A + B)\left[(A - B)^{-1} + (A + B)^{-1}\right](A - B) = (A + B)(A - B)^{-1}(A - B) + (A + B)(A + B)^{-1}(A - B) = (A + B) + (A - B) = 2A. \quad \blacksquare $$
>
---

### Bài 5 (DS 2026 Trên lớp 3p1 — Bài 1)
**Đề bài**: Cho $A$ là ma trận thực vuông cấp $n$ và có bậc lũy linh là $k$ (tức $A^k = 0$ và $A^{k-1} \ne 0$). Chứng minh rằng tập $\{I_n, A, A^2, \dots, A^{k-1}\}$ độc lập tuyến tính trong $M_n(\mathbb{R})$.

> [!hint]- Hướng dẫn
> 1. Giả sử $c_0 I_n + c_1 A + \dots + c_{k-1} A^{k-1} = 0$ với $c_0, c_1, \dots, c_{k-1} \in \mathbb{R}$.
> 2. Nhân hai vế với $A^{k-1}$ (dùng $A^j = 0$ với $j \ge k$): $c_0 A^{k-1} = 0$. Vì $A^{k-1} \ne 0$ suy ra $c_0 = 0$.
> 3. Tiếp tục nhân lần lượt với $A^{k-2}, \dots, A, I_n$ suy ra $c_1 = c_2 = \dots = c_{k-1} = 0$. Vậy hệ độc lập tuyến tính.
>
---

### Bài 6 (OLP 2010 / `tai lieu dai so.pdf`)
**Đề bài**: Cho $A$ là ma trận vuông cấp $n$ lũy linh ($A^k = 0$). Chứng minh rằng với mọi số nguyên dương $m \ge 1$:
- **(a)** $I_n \pm A$ khả nghịch.
- **(b)** $\operatorname{rank}(A) = \operatorname{rank}(A + A^2 + \dots + A^m)$.

> [!hint]- Hướng dẫn
> 1. **(a)**: Vì $A^k = 0$, ta có $(I_n - A)(I_n + A + \dots + A^{k-1}) = I_n - A^k = I_n$ và $(I_n + A)(I_n - A + \dots + (-1)^{k-1} A^{k-1}) = I_n$, nên $I_n \pm A$ khả nghịch.
> 2. **(b)**: Viết $A + A^2 + \dots + A^m = A \cdot M$ với $M = I_n + N$, trong đó $N = A + \dots + A^{m-1}$. Vì $N$ là đa thức bậc $\ge 1$ của $A$ lũy linh nên $N^k = 0$ ($N$ cũng lũy linh), suy ra $M = I_n + N$ **khả nghịch**. Nhân với ma trận khả nghịch không làm đổi hạng: $\operatorname{rank}(AM) = \operatorname{rank}(A)$.
>
---

### Bài 7 (`BT khong gian vector.pdf`)
**Đề bài**: Cho hai ma trận vuông $A, B \in M_n(\mathbb{C})$ thỏa mãn $AB - BA = B$. Chứng minh rằng $B$ là ma trận lũy linh.

> [!hint]- Hướng dẫn
> 1. Quy nạp chứng minh $A B^k - B^k A = k B^k$ với mọi $k \ge 1$:
>    - $k = 1$: đúng theo giả thiết.
>    - Bước quy nạp:
>      $$ A B^{k+1} - B^{k+1} A = (A B^k - B^k A) B + B^k (AB - BA) = k B^{k+1} + B^{k+1} = (k + 1) B^{k+1}. $$
> 2. Lấy vết hai vế: $k \operatorname{tr}(B^k) = \operatorname{tr}(A B^k) - \operatorname{tr}(B^k A) = 0 \implies \operatorname{tr}(B^k) = 0$ với mọi $k \ge 1$.
> 3. Áp dụng tiêu chuẩn vết (Bài 8): $B$ là ma trận **lũy linh**.
>
---

### Bài 8 (OLP 2010 / `BT khong gian vector.pdf`)
**Đề bài**: Cho ma trận vuông $A \in M_n(\mathbb{C})$ thỏa mãn $\operatorname{tr}(A^k) = 0$ với mọi $k = 1, 2, \dots, n$. Chứng minh rằng $A$ là ma trận lũy linh ($A^n = 0$).

> [!hint]- Hướng dẫn
> 1. Giả sử phản chứng $A$ có các giá trị riêng khác $0$ đôi một phân biệt là $\lambda_1, \dots, \lambda_r$ ($1 \le r \le n$) với bội đại số tương ứng $m_1, \dots, m_r \ge 1$.
> 2. Khi đó $\operatorname{tr}(A^k) = \sum_{j=1}^r m_j \lambda_j^k = 0$ với mọi $k = 1, 2, \dots, r$.
> 3. Hệ phương trình tuyến tính thuần nhất ẩn $(m_1, \dots, m_r)$ có định thức ma trận hệ số bằng $\lambda_1 \cdots \lambda_r \prod_{1 \le i < j \le r} (\lambda_j - \lambda_i) \ne 0$ (Vandermonde), nên $m_1 = \dots = m_r = 0$, mâu thuẫn! Vậy mọi giá trị riêng của $A$ đều bằng $0 \implies A^n = 0$.
>
---

### Bài 9 (OLP 2023 ĐS A.5)
**Đề bài**: Ký hiệu $P_n$ là tập hợp tất cả các ma trận khả nghịch $A$ cấp $n$ sao cho các phần tử của $A$ và $A^{-1}$ đều bằng $0$ hoặc $1$.
- **(a)** Với $n = 3$, hãy tìm tất cả các ma trận thuộc $P_3$.
- **(b)** Tính số phần tử của $P_n$ với $n$ là số nguyên dương tùy ý.

> [!hint]- Hướng dẫn
> - Giả sử $A, B = A^{-1}$ đều chỉ có phần tử $0, 1$. Từ $AB = I_n$:
>   - Xét phần tử đường chéo $(AB)_{ii} = \sum_{k=1}^n a_{ik} b_{ki} = 1$. Vì $a_{ik}, b_{ki} \in \{0, 1\}$, tồn tại duy nhất $k_i$ sao cho $a_{i, k_i} = b_{k_i, i} = 1$.
>   - Với mọi $j \ne i$: $(AB)_{ji} = \sum_{k=1}^n a_{jk} b_{ki} = 0$. Vì mọi số hạng $\ge 0$ và $b_{k_i, i} = 1$, bắt buộc $a_{j, k_i} = 0$ với mọi $j \ne i$.
>   - Tức cột $k_i$ của $A$ có đúng một số $1$ ở hàng $i$. Làm tương tự suy ra $A$ là **ma trận hoán vị**: $|P_3| = 6$ và tổng quát $|P_n| = n!$.
>
---

## 3. BẢNG PHÂN TÍCH SAI LẦM

| STT | Lỗi sai thường gặp | Nguyên nhân gốc rễ | Cách khắc phục |
|---|---|---|---|
| 1 | Ở Bài 3 viết $I + A^{2p} + B^{2q} = (I + iA^p + iB^q)(I - iA^p - iB^q)$ | Quên mất $A^p B^q = 0$ không kéo theo $B^q A^p = 0$ | Dùng tích $(I + A^{2p})(I + B^{2q}) = I + A^{2p} + B^{2q}$ vì chỉ cần $A^{2p}B^{2q} = 0$ |
| 2 | Ở Bài 2 chỉ xét $A$ chéo hóa được | Quên trường hợp $A$ có khối Jordan cấp 2 | Luôn liệt kê đủ 2 dạng Jordan của ma trận $2 \times 2$ trên $\mathbb{C}$ |
| 3 | Khi rút gọn $(A+B)C(A-B)$, tự ý đổi vị trí $(A-B)(A-B)^{-1}$ | Bỏ quên tính không giao hoán của phép nhân ma trận | Giữ chặt thứ tự nhân trái/phải ở từng bước |

---

## 4. TIẾN ĐỘ LUYỆN TẬP (PROGRESS TRACKING)

- [ ] Thuộc lòng bảng 6 lớp ma trận đặc biệt trong [[Pattern-DS-Special-Matrices-Equations]]
- [ ] Giải độc lập Bài 1, 2, 3 (3 bài OLP thật 2019–2023) không xem gợi ý
- [ ] Luyện thêm 43 bài tổng hợp trong [[tai lieu dai so]]
