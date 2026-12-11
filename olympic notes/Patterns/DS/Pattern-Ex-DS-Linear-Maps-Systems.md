---
title: "[Pattern-Ex] Hệ PTLT, Không Gian Vectơ & Ánh Xạ Tuyến Tính - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/khong-gian-vector
aliases:
  - "[Pattern-Ex] Hệ PTLT và ánh xạ tuyến tính"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Linear-Maps-Systems]]"
  - "[[Pattern-DS-Rank-Inequalities]]"
---

# 🎯 HỆ PTLT, KHÔNG GIAN VECTƠ & ÁNH XẠ TUYẾN TÍNH - BÀI TẬP & GỢI Ý GIẢI

> **Cách dùng**: Luyện thật chắc tay các câu OLP 2023 (A.1, A.2, B.2) và bài tập khóa 2026 — đây là những câu dễ ăn trọn 6/6 điểm nhất trong đề thi thật nếu không sai tính toán.
> **Mục tiêu**: Giải chính xác, trình bày sạch và tự kiểm tra lại được kết quả trong 15 phút/bài.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | OLP 2023 ĐS A.1 | $f = \frac{d^2}{dx^2}$ trên $\mathbb{R}[X]_{2023}$, $g = f^{870}$: tìm $\dim \operatorname{Im}(g)$, $\ker(g)$ và cơ sở | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=3|OTSV2023_Ky_yeu.pdf]] | 3 | ⭐⭐ | | | $g = \frac{d^{1740}}{dx^{1740}}$; nhớ $\dim \mathbb{R}[X]_n = n+1$ |
| 2 | OLP 2023 ĐS A.2=B.3 / DS 2026 | Mô hình Leontief 2 nhà máy (E, W) & tổng quát $A \ge 0$ tổng cột $< 1 \implies (I-A)x=d$ có nghiệm duy nhất | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=4|OTSV2023_Ky_yeu.pdf]] | 4 | ⭐⭐ | | | Trội đường chéo theo cột (hoặc $A^T$) |
| 3 | OLP 2023 ĐS B.2 | $f: \mathbb{R}^4 \to \mathbb{R}^3$ tham số $\lambda$: tìm cơ sở, số chiều $\ker(f)$ và $\operatorname{Im}(f)$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=21|OTSV2023_Ky_yeu.pdf]] | 21 | ⭐⭐ | | | Cẩn thận lấy cột gốc của $A$ cho $\operatorname{Im}(f)$ |
| 4 | DS 2026 Trên lớp 3p1 (Bài 2) | $P_1, \dots, P_r$ bậc $n_1, \dots, n_r$ thỏa $\sum n_i < \frac{r(r-1)}{2} \implies$ PTTT | [[olympic notes/2026/pdf_sources/Đại số trên lớp tuần 3 p1 (Không gian vector - Ánh xạ tuyến tính).pdf#page=1|Đại số trên lớp tuần 3 p1 (Không gian vector - Ánh xạ tuyến tính).pdf]] | 1 | ⭐⭐⭐ | | | Sắp xếp $n_1 \le \dots \le n_r$ + nguyên lý Dirichlet / số chiều |
| 5 | OLP 2019 ĐS A.3 | $B_0, B_1, \dots, B_6$ ĐLTT trong không gian đa thức; bỏ 1 đa thức sao cho các đạo hàm ĐLTT | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=12|OTSV2019_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Toán tử đạo hàm có $\dim \ker(D) = 1$ |
| 6 | OLP 2019 ĐS A.1 | Biện luận theo $a, b$ ($a + b > 2$) hạng của ma trận $4 \times 4$ đối xứng tuần hoàn | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=11|OTSV2019_Ky_yeu.pdf]] | 11 | ⭐⭐ | | | Biến đổi hàng/cột đối xứng hoặc giá trị riêng |
| 7 | OLP 2023 ĐS B.1 | Tính định thức & tìm $x$ để $\operatorname{rank}(A) < 3$ với ma trận circulant $3 \times 3$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=20|OTSV2023_Ky_yeu.pdf]] | 20 | ⭐⭐ | | | Cộng tất cả cột về cột 1 |
| 8 | `BT khong gian vector.pdf` | $\dim(f^{-1}(Z)) = \dim \ker(f) + \dim(\operatorname{Im}(f) \cap Z)$ và $\dim \ker(f^2) \le 2 \dim \ker(f)$ | [[olympic notes/tong hop bai giang/pdf_sources/BT khong gian vector.pdf#page=1|BT khong gian vector.pdf]] | 1 | ⭐⭐⭐ | | | Rank-Nullity cho ánh xạ hạn chế |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Toán tử $g = f^{870}$ với $f(P) = P''$ trên $\mathbb{R}[X]_{2023}$ (OLP 2023 ĐS A.1)
**Hướng dẫn**:
1. Ta có $\dim \mathbb{R}[X]_{2023} = 2024$, và $g(P) = f^{870}(P) = P^{(1740)}(x)$ (đạo hàm cấp $1740$).
2. Với mọi đa thức $P(x) = \sum_{k=0}^{2023} a_k x^k$:
   $$ g(P) = \sum_{k=1740}^{2023} a_k \frac{k!}{(k - 1740)!} x^{k - 1740}. $$
3. **Tìm $\ker(g)$**: $g(P) = 0 \iff a_k = 0$ với mọi $k \ge 1740 \iff \deg P \le 1739$ (hoặc $P = 0$).
   - Do đó $\ker(g) = \mathbb{R}[X]_{1739}$, có cơ sở $\{1, x, x^2, \dots, x^{1739}\}$ và $\dim \ker(g) = 1740$.
4. **Tìm $\operatorname{Im}(g)$**: Khi $k$ chạy từ $1740$ đến $2023$, bậc $k - 1740$ chạy từ $0$ đến $283$, hệ số $\frac{k!}{(k-1740)!} \ne 0$.
   - Do đó $\operatorname{Im}(g) = \mathbb{R}[X]_{283}$, có cơ sở $\{1, x, x^2, \dots, x^{283}\}$ và $\dim \operatorname{Im}(g) = 284$.
5. **Kiểm tra chéo Rank–Nullity**: $1740 + 284 = 2024 = \dim \mathbb{R}[X]_{2023}$ (khớp!).

---

### Bài 2: Mô hình Leontief — $(I - A)x = d$ có nghiệm duy nhất (OLP 2023 ĐS A.2 = B.3)
**Đề bài phần tổng quát**: Cho $A = (a_{ij})_{n \times n}$ có $a_{ij} \ge 0$ và tổng mỗi cột $< 1$ ($\sum_{i=1}^n a_{ij} < 1 \ \forall j$). Chứng minh với mọi vectơ cột $d \in \mathbb{R}^n$, phương trình $x = Ax + d$ có nghiệm duy nhất.

**Hướng dẫn**:
1. Viết lại hệ: $(I - A)x = d$. Hệ có nghiệm duy nhất với mọi $d$ $\iff \det(I - A) \ne 0 \iff (I - A)^T y = 0$ chỉ có nghiệm tầm thường $y = 0$.
2. Giả sử tồn tại $y = (y_1, \dots, y_n)^T \ne 0$ sao cho $(I - A)^T y = 0$, tức với mọi $j = 1, \dots, n$:
   $$ (1 - a_{jj}) y_j = \sum_{i \ne j} a_{ij} y_i. $$
3. Chọn chỉ số $k$ sao cho $|y_k| = \max_{1 \le i \le n} |y_i| > 0$. Tại $j = k$, lấy trị tuyệt đối hai vế:
   $$ (1 - a_{kk}) |y_k| \le \sum_{i \ne k} a_{ik} |y_i| \le |y_k| \sum_{i \ne k} a_{ik}. $$
4. Chia hai vế cho $|y_k| > 0$:
   $$ 1 - a_{kk} \le \sum_{i \ne k} a_{ik} \iff \sum_{i=1}^n a_{ik} \ge 1, $$
   mâu thuẫn trực tiếp với giả thiết tổng cột thứ $k$ nhỏ hơn $1$!
5. Vậy $\det(I - A) \ne 0 \implies$ hệ $x = Ax + d$ có **nghiệm duy nhất** $x = (I - A)^{-1} d$.

---

### Bài 3: Ánh xạ tuyến tính tham số $f: \mathbb{R}^4 \to \mathbb{R}^3$ (OLP 2023 ĐS B.2)
**Đề bài**: $f(x_1, x_2, x_3, x_4) = (x_1 + \lambda x_2 - x_3 + 2x_4,\ 2x_1 - x_2 + \lambda x_3 + 5x_4,\ x_1 + 10x_2 - 6x_3 + x_4)$. Tìm cơ sở và số chiều $\ker(f)$ với $\lambda = 3$.

**Hướng dẫn**:
1. Với $\lambda = 3$, ma trận của $f$ trong cơ sở chính tắc là:
   $$ A = \begin{pmatrix} 1 & 3 & -1 & 2 \\ 2 & -1 & 3 & 5 \\ 1 & 10 & -6 & 1 \end{pmatrix}. $$
2. Khử Gauss trên hàng ($h_2 \leftarrow h_2 - 2h_1$, $h_3 \leftarrow h_3 - h_1$):
   $$ \to \begin{pmatrix} 1 & 3 & -1 & 2 \\ 0 & -7 & 5 & 1 \\ 0 & 7 & -5 & -1 \end{pmatrix} \xrightarrow{h_3 \leftarrow h_3 + h_2} \begin{pmatrix} 1 & 3 & -1 & 2 \\ 0 & -7 & 5 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}. $$
3. Ta có $\operatorname{rank}(A) = 2 \implies \dim \operatorname{Im}(f) = 2$ và $\dim \ker(f) = 4 - 2 = 2$.
4. **Giải $\ker(f)$**: Đặt $x_3 = 7s, x_4 = 7t$ (chọn bội của $7$ cho đẹp mẫu):
   - Từ hàng 2: $-7x_2 + 35s + 7t = 0 \implies x_2 = 5s + t$.
   - Từ hàng 1: $x_1 = -3(5s + t) + 7s - 14t = -8s - 17t$.
   - Cơ sở của $\ker(f)$ là $\{(-8, 5, 7, 0),\ (-17, 1, 0, 7)\}$.
   - **Kiểm tra nhanh** với $v_1 = (-8, 5, 7, 0)$: $y_1 = -8 + 15 - 7 = 0$, $y_2 = -16 - 5 + 21 = 0$, $y_3 = -8 + 50 - 42 = 0$ (chính xác!).

---

### Bài 4: $n_1 + \dots + n_r < \frac{r(r - 1)}{2} \implies P_1, \dots, P_r$ PTTT (DS 2026 Trên lớp 3p1)
**Hướng dẫn**:
1. Không mất tổng quát, sắp xếp lại các đa thức sao cho $0 \le n_1 \le n_2 \le \dots \le n_r$.
2. Nếu với mọi $k \in \{1, 2, \dots, r\}$ đều có $n_k \ge k - 1$, thì cộng theo $k$:
   $$ n_1 + n_2 + \dots + n_r \ge 0 + 1 + 2 + \dots + (r - 1) = \frac{r(r - 1)}{2}, $$
   mâu thuẫn với giả thiết!
3. Do đó, phải tồn tại một chỉ số $k \in \{1, \dots, r\}$ sao cho $n_k \le k - 2$.
4. Khi đó cả $k$ đa thức $P_1, P_2, \dots, P_k$ đều có bậc $\le n_k \le k - 2$, tức đều nằm trong không gian con $\mathbb{R}[x]_{k - 2}$ có số chiều:
   $$ \dim \mathbb{R}[x]_{k - 2} = k - 1 < k! $$
5. Vì có $k$ vectơ nằm trong không gian chiều $k - 1$, tập $\{P_1, \dots, P_k\}$ phụ thuộc tuyến tính $\implies$ tập lớn hơn $\{P_1, \dots, P_r\}$ cũng phụ thuộc tuyến tính!

---

### Bài 5: Bỏ 1 đa thức trong hệ ĐLTT $\{B_0, \dots, B_6\}$ sao cho các đạo hàm ĐLTT (OLP 2019 ĐS A.3)
**Hướng dẫn (Kỹ thuật tổng quát cho mọi ánh xạ có $\dim \ker = 1$)**:
1. Xét ánh xạ tuyến tính đạo hàm $D: V \to V$, $D(P) = P'$. Hạt nhân $\ker(D) = \operatorname{span}\{1\}$ có $\dim \ker(D) = 1$.
2. Đặt $W = \operatorname{span}\{B_0, B_1, \dots, B_6\}$. Vì hệ $\{B_0, \dots, B_6\}$ độc lập tuyến tính nên $\dim W = 7$.
3. Xét hạn chế $D|_W : W \to V$. Ta có $\ker(D|_W) = W \cap \ker(D)$, nên $\dim \ker(D|_W) \le 1$.
4. Theo định lý Rank–Nullity:
   $$ \dim D(W) = \dim W - \dim \ker(D|_W) \ge 7 - 1 = 6. $$
5. Mà $D(W) = \operatorname{span}\{B_0', B_1', \dots, B_6'\}$ được sinh bởi $7$ vectơ nhưng có số chiều $\ge 6$:
   - Trong mọi tập sinh $7$ vectơ của không gian chiều $\ge 6$, luôn trích ra được một hệ con gồm $6$ vectơ độc lập tuyến tính (tức bỏ đi đúng $1$ vectơ $B_i'$)!

---

### Bài 8: $\dim \ker(f^2) \le 2 \dim \ker(f)$ (`BT khong gian vector.pdf`)
**Hướng dẫn**:
1. Áp dụng công thức hợp cho $f \circ f$:
   $$ \dim \ker(f^2) = \dim \ker(f) + \dim\big(\operatorname{Im}(f) \cap \ker(f)\big). $$
2. Vì $\operatorname{Im}(f) \cap \ker(f) \subseteq \ker(f)$, suy ra $\dim\big(\operatorname{Im}(f) \cap \ker(f)\big) \le \dim \ker(f)$.
3. Thay vào thu ngay $\dim \ker(f^2) \le \dim \ker(f) + \dim \ker(f) = 2 \dim \ker(f)$.
*(Mở rộng: bằng quy nạp, $\dim \ker(f^k) \le k \dim \ker(f)$ với mọi $k \ge 1$!)*

---

## 3. BẢNG PHÂN TÍCH SAI LẦM

| STT | Lỗi sai thường gặp | Nguyên nhân gốc rễ | Cách khắc phục |
|---|---|---|---|
| 1 | Ở Bài 1 kết luận $\dim \ker(g) = 1739$ thay vì $1740$ | Quên đa thức hằng $x^0 = 1$ | Luôn nhớ $\dim \mathbb{R}[X]_m = m + 1$ và cộng kiểm tra $\dim \ker + \dim \operatorname{Im} = \dim V$ |
| 2 | Ở Bài 3 đọc nhầm cơ sở $\operatorname{Im}(f)$ từ ma trận bậc thang | Quên biến đổi hàng làm thay đổi không gian cột | Lấy cột của ma trận $A$ ban đầu tại các vị trí có trụ (pivot) |
| 3 | Ở Bài 2 áp dụng trội đường chéo cho hàng thay vì cột | Đề cho tổng **cột** $< 1$, nhưng phương trình $Ax=x$ là theo hàng | Chuyển sang xét $(I - A)^T y = 0$ vì $\det(M) = \det(M^T)$ |

---

## 4. TIẾN ĐỘ LUYỆN TẬP (PROGRESS TRACKING)

- [ ] Giải trọn vẹn 3 câu OLP 2023 thật (Bài 1, 2, 3) không nhìn đáp án
- [ ] Làm thuần thục bài tập chứng minh PTTT/ĐLTT bằng đếm chiều (Bài 4, 5)
- [ ] Ôn thêm Phần 1 trong [[BT khong gian vector]]
