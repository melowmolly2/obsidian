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
| 1 | OLP 2022 ĐS B.4 | $B^2 = \begin{pmatrix}\lambda & 1\\ 0 & \lambda\end{pmatrix}$: tồn tại nghiệm khi $\lambda \ne 0$, vô nghiệm khi $\lambda = 0$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=23|OTSV2022_Ky_yeu.pdf]] | 23 | ⭐⭐ | | | Cayley-Hamilton cho $B^4 = 0$ |
| 2 | OLP 2023 ĐS A.4 | Phương trình $\sin A = \begin{pmatrix}1 & 2023\\ 0 & 1\end{pmatrix}$ trên $M_2(\mathbb{C})$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=7|OTSV2023_Ky_yeu.pdf]] | 7 | ⭐⭐⭐ | | | Dạng Jordan 2×2 + $\sin\lambda=1 \Rightarrow \cos\lambda=0$ |
| 3 | OLP 2019 ĐS (Đề xuất 2.9) | $\det(I + A^2) \ge 0$ và $AB=0 \implies \det(I + A^{2p} + B^{2q}) \ge 0$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=11|OTSV2019_Ky_yeu.pdf]] | 11 | ⭐⭐⭐ | | | Nhân tử $(I + iA^p + iB^q)$ (kiểm tra $AB=0$!) |
| 4 | DS 2026 Đợt 1 BTVN 1 (Bài 2) | $A \pm B$ khả nghịch, $C = (A-B)^{-1}+(A+B)^{-1}$: CMR $ACA-ACB+BCA-BCB=2A$ | [[olympic notes/2026/pdf_sources/Đại số btvn tuần 1 (Ma trận - Định thức).pdf#page=1|Đại số btvn tuần 1 (Ma trận - Định thức).pdf]] | 1 | ⭐⭐ | | | Viết lại $(A+B)C(A-B)$ |
| 5 | DS 2026 Trên lớp 3p1 (Bài 1) | $A$ lũy linh bậc $k \implies \{I_n, A, \dots, A^{k-1}\}$ độc lập tuyến tính | [[olympic notes/2026/pdf_sources/Đại số trên lớp tuần 3 p1 (Không gian vector - Ánh xạ tuyến tính).pdf#page=1|Đại số trên lớp tuần 3 p1 (Không gian vector - Ánh xạ tuyến tính).pdf]] | 1 | ⭐⭐ | | | Nhân lần lượt với $A^{k-1}, A^{k-2}, \dots$ |
| 6 | OLP 2010 / `tai lieu dai so.pdf` | $A^k = 0 \implies I \pm A$ khả nghịch và $\operatorname{rank}(A) = \operatorname{rank}(A + A^2 + \dots + A^m)$ | [[olympic notes/tong hop bai giang/pdf_sources/tai lieu dai so.pdf#page=1|tai lieu dai so.pdf]] | 1 | ⭐⭐ | | | Factor $A(I + A + \dots + A^{m-1})$ |
| 7 | `BT khong gian vector.pdf` | $AB - BA = B \implies B$ là ma trận lũy linh | [[olympic notes/tong hop bai giang/pdf_sources/BT khong gian vector.pdf#page=1|BT khong gian vector.pdf]] | 1 | ⭐⭐⭐ | | | Quy nạp $AB^k - B^k A = k B^k$ rồi lấy vết |
| 8 | OLP 2010 / `BT khong gian vector.pdf` | $\operatorname{tr}(A^k) = 0$ ($\forall k = 1..n$) $\implies A$ lũy linh | [[olympic notes/tong hop bai giang/pdf_sources/BT khong gian vector.pdf#page=1|BT khong gian vector.pdf]] | 1 | ⭐⭐⭐ | | | Hệ Vandermonde cho các giá trị riêng $\ne 0$ |
| 9 | OLP 2023 ĐS A.5 | Tập $P_n$ các ma trận khả nghịch $0$-$1$ sao cho $A^{-1}$ cũng chỉ gồm $0, 1$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=10|OTSV2023_Ky_yeu.pdf]] | 10 | ⭐⭐⭐ | | | Chính là nhóm ma trận hoán vị! |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: $B^2 = \begin{pmatrix}\lambda & 1\\ 0 & \lambda\end{pmatrix}$ (OLP 2022 ĐS B.4)
**Hướng dẫn**:
- **(a) Với $\lambda \ne 0$**: Tồn tại $\mu \in \mathbb{C} \setminus \{0\}$ sao cho $\mu^2 = \lambda$. Chọn:
  $$ B = \begin{pmatrix}\mu & \frac{1}{2\mu} \\ 0 & \mu\end{pmatrix} \implies B^2 = \begin{pmatrix}\mu^2 & 2\mu \cdot \frac{1}{2\mu} \\ 0 & \mu^2\end{pmatrix} = \begin{pmatrix}\lambda & 1 \\ 0 & \lambda\end{pmatrix}. $$
- **(b) Với $\lambda = 0$**: Giả sử tồn tại $B \in M_2(\mathbb{C})$ sao cho $B^2 = N = \begin{pmatrix}0 & 1 \\ 0 & 0\end{pmatrix}$.
  - Khi đó $B^4 = N^2 = 0$, nên mọi giá trị riêng của $B$ đều bằng $0$.
  - Vì $B$ cấp $2 \times 2$, đa thức đặc trưng của $B$ là $\chi_B(x) = x^2$.
  - Theo **Định lý Cayley–Hamilton**, $B^2 = 0$, mâu thuẫn với $B^2 = N \ne 0$.
  - Vậy **không tồn tại** ma trận $B$ thỏa mãn.

---

### Bài 2: $\sin A = \begin{pmatrix}1 & 2023\\ 0 & 1\end{pmatrix}$ trên $M_2(\mathbb{C})$ (OLP 2023 ĐS A.4)
**Hướng dẫn**:
1. Giả sử tồn tại $A \in M_2(\mathbb{C})$ thỏa mãn. Đưa $A$ về dạng chuẩn Jordan $C^{-1} A C = J$ (có đúng 2 khả năng trên $\mathbb{C}$):
   - **Trường hợp 1**: $J = \begin{pmatrix}\lambda_1 & 0 \\ 0 & \lambda_2\end{pmatrix}$. Khi đó $C^{-1} (\sin A) C = \sin J = \begin{pmatrix}\sin\lambda_1 & 0 \\ 0 & \sin\lambda_2\end{pmatrix}$ chéo hóa được.
     Mặt khác, ma trận $M = \begin{pmatrix}1 & 2023 \\ 0 & 1\end{pmatrix}$ có duy nhất giá trị riêng $1$ nhưng $M \ne I_2$, nên **không chéo hóa được** (loại!).
   - **Trường hợp 2**: $J = \begin{pmatrix}\lambda & 1 \\ 0 & \lambda\end{pmatrix}$. Bằng quy nạp $J^k = \begin{pmatrix}\lambda^k & k\lambda^{k-1} \\ 0 & \lambda^k\end{pmatrix}$, thay vào chuỗi lũy thừa của $\sin$:
     $$ C^{-1} (\sin A) C = \sin J = \begin{pmatrix}\sin\lambda & \cos\lambda \\ 0 & \sin\lambda\end{pmatrix}. $$
2. Vì $C^{-1} M C = \sin J$ có cùng giá trị riêng với $M$, bắt buộc $\sin\lambda = 1$.
3. Suy ra $\cos^2\lambda = 1 - \sin^2\lambda = 0 \implies \cos\lambda = 0$.
4. Khi đó $C^{-1} M C = \begin{pmatrix}1 & 0 \\ 0 & 1\end{pmatrix} = I_2 \implies M = I_2$, vô lý vì $2023 \ne 0$.
5. **Kết luận**: Phương trình **vô nghiệm**.

---

### Bài 3: $\det(I + A^2) \ge 0$ và $AB = 0 \implies \det(I + A^{2p} + B^{2q}) \ge 0$ (OLP 2019)
**Hướng dẫn**:
1. Với $\det(I + A^2)$ ($A \in M_n(\mathbb{R})$):
   $$ \det(I + A^2) = \det(I + iA)\det(I - iA) = \det(I + iA)\,\overline{\det(I + iA)} = |\det(I + iA)|^2 \ge 0. $$
2. Với $AB = 0$ ($A, B \in M_n(\mathbb{R})$):
   - Lưu ý ta có $A^p B^q = 0$, nhưng chưa chắc $B^q A^p = 0$! Do đó dùng phân tích **nhân hai khối** thay vì $(I + iA^p + iB^q)$:
     $$ (I + A^{2p})(I + B^{2q}) = I + A^{2p} + B^{2q} + A^{2p} B^{2q} = I + A^{2p} + B^{2q} \quad (\text{vì } AB = 0 \implies A^{2p} B^{2q} = 0)! $$
   - Lấy định thức hai vế:
     $$ \det(I + A^{2p} + B^{2q}) = \det(I + (A^p)^2)\cdot \det(I + (B^q)^2) \ge 0 \cdot 0 = 0! $$
   *(Cực đẹp — tránh hoàn toàn lỗi ngộ nhận $AB = BA$!)*

---

### Bài 4: $C = (A - B)^{-1} + (A + B)^{-1} \implies ACA - ACB + BCA - BCB = 2A$ (DS 2026 BTVN 1)
**Hướng dẫn**:
1. Nhóm nhân tử vế trái (giữ đúng thứ tự trái-phải!):
   $$ ACA - ACB + BCA - BCB = (A + B) C (A - B). $$
2. Thay $C = (A - B)^{-1} + (A + B)^{-1}$ vào:
   $$ (A + B)\left[(A - B)^{-1} + (A + B)^{-1}\right](A - B) = (A + B)(A - B)^{-1}(A - B) + (A + B)(A + B)^{-1}(A - B) $$
   $$ = (A + B) + (A - B) = 2A. \quad \blacksquare $$

---

### Bài 5 & 6: Ma trận lũy linh $A^k = 0$ (DS 2026 & `tai lieu dai so.pdf`)
- **Bài 5**: Giả sử $c_0 I_n + c_1 A + \dots + c_{k-1} A^{k-1} = 0$.
  - Nhân hai vế với $A^{k-1}$ (dùng $A^j = 0$ với $j \ge k$): $c_0 A^{k-1} = 0$. Vì bậc lũy linh đúng bằng $k$ nên $A^{k-1} \ne 0 \implies c_0 = 0$.
  - Tiếp tục nhân với $A^{k-2}, \dots, A, I$ suy ra lần lượt $c_1 = c_2 = \dots = c_{k-1} = 0$. Vậy hệ độc lập tuyến tính.
- **Bài 6**: Ta có $A + A^2 + \dots + A^m = A \cdot M$ với $M = I + A + \dots + A^{m-1}$.
  - Đặt $N = A + \dots + A^{m-1}$. Vì $N$ là đa thức bậc $\ge 1$ của $A$ lũy linh, nên $N$ cũng lũy linh $\implies M = I + N$ **khả nghịch**.
  - Nhân ma trận với ma trận khả nghịch $M$ không làm đổi hạng: $\operatorname{rank}(AM) = \operatorname{rank}(A)$.

---

### Bài 7: $AB - BA = B \implies B$ lũy linh
**Hướng dẫn**:
1. Quy nạp chứng minh $A B^k - B^k A = k B^k$ với mọi $k \ge 1$:
   - $k = 1$: đúng theo giả thiết.
   - Bước quy nạp:
     $$ A B^{k+1} - B^{k+1} A = (A B^k - B^k A) B + B^k (AB - BA) = k B^{k+1} + B^{k+1} = (k + 1) B^{k+1}. $$
2. Lấy vết hai vế: $k \operatorname{tr}(B^k) = \operatorname{tr}(A B^k) - \operatorname{tr}(B^k A) = 0 \implies \operatorname{tr}(B^k) = 0$ với mọi $k \ge 1$.
3. Áp dụng tiêu chuẩn vết (Bài 8): $B$ là ma trận **lũy linh**!
*(Cách khác không dùng vết: xét toán tử $T(X) = AX - XA$ trên $M_n(\mathbb{C})$. Nếu $B^k \ne 0$ với mọi $k$, thì các $B^k$ là các vectơ riêng ứng với các giá trị riêng phân biệt $k = 1, 2, 3, \dots$ của $T$ — vô lý vì $\dim M_n(\mathbb{C}) = n^2 < \infty$!)*

---

### Bài 9: Ma trận $0$-$1$ có nghịch đảo cũng là ma trận $0$-$1$ (OLP 2023 ĐS A.5)
**Hướng dẫn**:
- Giả sử $A, B = A^{-1}$ đều chỉ có phần tử $0, 1$. Từ $AB = I_n$:
  - Xét phần tử đường chéo $(AB)_{ii} = \sum_{k=1}^n a_{ik} b_{ki} = 1$. Vì $a_{ik}, b_{ki} \in \{0, 1\}$, tồn tại duy nhất $k_i$ sao cho $a_{i, k_i} = b_{k_i, i} = 1$.
  - Với mọi $j \ne i$: $(AB)_{ji} = \sum_{k=1}^n a_{jk} b_{ki} = 0$. Vì mọi số hạng $\ge 0$ và $b_{k_i, i} = 1$, bắt buộc $a_{j, k_i} = 0$ với mọi $j \ne i$!
  - Tức cột $k_i$ của $A$ có đúng một số $1$ ở hàng $i$. Làm tương tự suy ra $A$ là **ma trận hoán vị** (có đúng $n!$ ma trận trong $P_n$).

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
