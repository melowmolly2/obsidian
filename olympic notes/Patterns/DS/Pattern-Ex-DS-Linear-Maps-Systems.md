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
priority: core
study_status: todo
---

# 🎯 HỆ PTLT, KHÔNG GIAN VECTƠ & ÁNH XẠ TUYẾN TÍNH - BÀI TẬP & GỢI Ý GIẢI

> **Cách dùng**: Luyện thật chắc tay các câu OLP 2023 (A.1, A.2, B.2) và bài tập khóa 2026 — đây là những câu dễ ăn trọn 6/6 điểm nhất trong đề thi thật nếu không sai tính toán.
> **Mục tiêu**: Giải chính xác, trình bày sạch và tự kiểm tra lại được kết quả trong 15 phút/bài.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | OLP 2023 ĐS A.1 | $f = \frac{d^2}{dx^2}$ trên $\mathbb{R}[X]_{2023}$, $g = f^{870}$: tìm $\dim \operatorname{Im}(g)$, $\ker(g)$ và cơ sở | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=3\|OTSV2023_Ky_yeu.pdf]] | 3 | ⭐⭐ | | | $g = \frac{d^{1740}}{dx^{1740}}$; nhớ $\dim \mathbb{R}[X]_n = n+1$ |
| 2 | OLP 2023 ĐS A.2=B.3 / DS 2026 | Mô hình Leontief 2 nhà máy (E, W) & tổng quát $A \ge 0$ tổng cột $< 1 \implies (I-A)x=d$ có nghiệm duy nhất | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=4\|OTSV2023_Ky_yeu.pdf]] | 4 | ⭐⭐ | | | Trội đường chéo theo cột (hoặc $A^T$) |
| 3 | OLP 2023 ĐS B.2 | $f: \mathbb{R}^4 \to \mathbb{R}^3$ tham số $\lambda$: tìm cơ sở, số chiều $\ker(f)$ và $\operatorname{Im}(f)$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=21\|OTSV2023_Ky_yeu.pdf]] | 21 | ⭐⭐ | | | Cẩn thận lấy cột gốc của $A$ cho $\operatorname{Im}(f)$ |
| 4 | DS 2026 Trên lớp 3p1 (Bài 2) | $P_1, \dots, P_r$ bậc $n_1, \dots, n_r$ thỏa $\sum n_i < \frac{r(r-1)}{2} \implies$ PTTT | [[olympic notes/2026/pdf_sources/Đại số trên lớp tuần 3 p1 (Không gian vector - Ánh xạ tuyến tính).pdf#page=1\|Đại số trên lớp tuần 3 p1 (Không gian vector - Ánh xạ tuyến tính).pdf]] | 1 | ⭐⭐⭐ | | | Sắp xếp $n_1 \le \dots \le n_r$ + nguyên lý Dirichlet / số chiều |
| 5 | OLP 2019 ĐS A.3 | $B_0, B_1, \dots, B_6$ ĐLTT trong không gian đa thức; bỏ 1 đa thức sao cho các đạo hàm ĐLTT | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=12\|OTSV2019_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Toán tử đạo hàm có $\dim \ker(D) = 1$ |
| 6 | OLP 2019 ĐS A.1 | Biện luận theo $a, b$ ($a + b > 2$) hạng của ma trận $4 \times 4$ đối xứng tuần hoàn | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=11\|OTSV2019_Ky_yeu.pdf]] | 11 | ⭐⭐ | | | Biến đổi hàng/cột đối xứng hoặc giá trị riêng |
| 7 | OLP 2023 ĐS B.1 | Tính định thức & tìm $x$ để $\operatorname{rank}(A) < 3$ với ma trận circulant $3 \times 3$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=20\|OTSV2023_Ky_yeu.pdf]] | 20 | ⭐⭐ | | | Cộng tất cả cột về cột 1 |
| 8 | `BT khong gian vector.pdf` | $\dim(f^{-1}(Z)) = \dim \ker(f) + \dim(\operatorname{Im}(f) \cap Z)$ và $\dim \ker(f^2) \le 2 \dim \ker(f)$ | [[olympic notes/tong hop bai giang/pdf_sources/BT khong gian vector.pdf#page=1\|BT khong gian vector.pdf]] | 1 | ⭐⭐⭐ | | | Rank-Nullity cho ánh xạ hạn chế |
| 11 | Berkeley | Điều kiện $V = \ker(T) \oplus \operatorname{im}(T)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | IMC | Không tồn tại hai toán tử thỏa $AB - BA = I$ trên không gian hữu hạn chiều | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 1988 / Prasolov | Định lý Fitting tách không gian thành phần lũy linh và khả nghịch | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC 2010 | Hệ phương trình tuyến tính đồng nhất với số phương trình ít hơn ẩn | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley | Không gian thương và ánh xạ cảm sinh | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. ĐỀ BÀI ĐẦY ĐỦ & GỢI Ý GIẢI CHI TIẾT

### Bài 1 (OLP 2023 ĐS A.1)
**Đề bài**: Ký hiệu $\mathbb{R}[X]_{2023}$ là $\mathbb{R}$-không gian vectơ các đa thức một biến với bậc nhỏ hơn hoặc bằng $2023$. Cho $f$ là ánh xạ đặt tương ứng mỗi đa thức với đạo hàm cấp hai của nó:
$$ f : \mathbb{R}[X]_{2023} \to \mathbb{R}[X]_{2023}, \qquad p(X) \mapsto p''(X). $$
Đặt $g = \underbrace{f \circ f \circ \dots \circ f}_{870\text{ lần}}$ là ánh xạ hợp của $870$ lần ánh xạ $f$.
- **(a)** Chứng minh rằng $g$ là một ánh xạ tuyến tính từ $\mathbb{R}[X]_{2023}$ vào chính nó.
- **(b)** Tìm số chiều và một cơ sở của không gian ảnh $\operatorname{Im}(g)$ và của không gian hạt nhân $\ker(g)$.

> [!hint]- Hướng dẫn
> 1. **(a)**: Vì đạo hàm cấp hai $f$ là ánh xạ tuyến tính và hợp thành của các ánh xạ tuyến tính là ánh xạ tuyến tính, nên $g$ là ánh xạ tuyến tính.
> 2. **(b)**: Ta có $\dim \mathbb{R}[X]_{2023} = 2024$, và $g(P) = f^{870}(P) = P^{(1740)}(X)$.
>    - **Tìm $\ker(g)$**: $g(P) = 0 \iff \deg P \le 1739$ (hoặc $P = 0$). Do đó $\ker(g) = \mathbb{R}[X]_{1739}$, có cơ sở $\{1, X, X^2, \dots, X^{1739}\}$ và $\dim \ker(g) = 1740$.
>    - **Tìm $\operatorname{Im}(g)$**: Khi $k$ chạy từ $1740$ đến $2023$, bậc của $g(X^k)$ chạy từ $0$ đến $283$, nên $\operatorname{Im}(g) = \mathbb{R}[X]_{283}$, có cơ sở $\{1, X, X^2, \dots, X^{283}\}$ và $\dim \operatorname{Im}(g) = 284$.
>
---

### Bài 2 (OLP 2023 ĐS A.2 = B.3 / DS 2026)
**Đề bài**:
- **(a)** Một thành phố có hai nhà máy: nhà máy điện (E) và nhà máy nước (W). Để sản xuất lượng điện tương đương $1$ đồng, nhà máy (E) cần $0{,}3$ đồng điện và $0{,}1$ đồng nước; để sản xuất lượng nước tương đương $1$ đồng, nhà máy (W) cần $0{,}2$ đồng điện và $0{,}4$ đồng nước. Chính quyền yêu cầu cung cấp cho người dân $12$ tỷ đồng điện và $8$ tỷ đồng nước. Tính tổng sản lượng mỗi nhà máy cần sản xuất.
- **(b)** Cho $A = (a_{ij})_{n \times n}$ là ma trận thỏa mãn $a_{ij} \ge 0$ và tổng các phần tử trên mỗi cột của $A$ đều nhỏ hơn $1$ ($\sum_{i=1}^n a_{ij} < 1 \ \forall j$). Với $d \in \mathbb{R}^n$ là vectơ cột tùy ý, chứng minh rằng hệ phương trình $x = Ax + d$ có nghiệm duy nhất.

> [!hint]- Hướng dẫn
> 1. **(a)**: Giải hệ $(I_2 - A)x = d$ với $A = \begin{pmatrix}0{,}3 & 0{,}2 \\ 0{,}1 & 0{,}4\end{pmatrix}$ và $d = \begin{pmatrix}12 \\ 8\end{pmatrix} \iff \begin{cases}0{,}7 x_1 - 0{,}2 x_2 = 12 \\ -0{,}1 x_1 + 0{,}6 x_2 = 8\end{cases} \implies x_1 = 22$ tỷ đồng, $x_2 = 17$ tỷ đồng.
> 2. **(b)**: Hệ $(I_n - A)x = d$ có nghiệm duy nhất với mọi $d \iff \det(I_n - A) \ne 0 \iff (I_n - A)^T y = 0$ chỉ có nghiệm tầm thường $y = 0$.
>    - Giả sử tồn tại $y = (y_1, \dots, y_n)^T \ne 0$ sao cho $(I_n - A)^T y = 0$. Chọn chỉ số $k$ sao cho $|y_k| = \max_{1 \le i \le n} |y_i| > 0$. Tại hàng $k$:
>      $$ (1 - a_{kk}) |y_k| = \left|\sum_{i \ne k} a_{ik} y_i\right| \le |y_k| \sum_{i \ne k} a_{ik} \implies 1 - a_{kk} \le \sum_{i \ne k} a_{ik} \iff \sum_{i=1}^n a_{ik} \ge 1, $$
>      mâu thuẫn trực tiếp với giả thiết tổng cột thứ $k$ nhỏ hơn $1$.
>
---

### Bài 3 (OLP 2023 ĐS B.2)
**Đề bài**: Giả sử $f : \mathbb{R}^4 \to \mathbb{R}^3$ là ánh xạ tuyến tính cho bởi:
$$ f(x_1, x_2, x_3, x_4) = (x_1 + \lambda x_2 - x_3 + 2x_4,\ 2x_1 - x_2 + \lambda x_3 + 5x_4,\ x_1 + 10x_2 - 6x_3 + x_4), $$
trong đó $\lambda \in \mathbb{R}$ là tham số.
- **(a)** Với $\lambda = 3$, hãy tìm một cơ sở và số chiều của không gian hạt nhân $\ker(f)$ và của không gian ảnh $\operatorname{Im}(f)$.
- **(b)** Tìm số chiều của không gian ảnh $\operatorname{Im}(f)$ như một hàm số của $\lambda$.

> [!hint]- Hướng dẫn
> 1. **(a)** Với $\lambda = 3$, ma trận của $f$ trong cơ sở chính tắc là:
>    $$ A(3) = \begin{pmatrix} 1 & 3 & -1 & 2 \\ 2 & -1 & 3 & 5 \\ 1 & 10 & -6 & 1 \end{pmatrix} \xrightarrow{\text{Gauss hàng}} \begin{pmatrix} 1 & 3 & -1 & 2 \\ 0 & -7 & 5 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}. $$
>    - $\dim \operatorname{Im}(f) = \operatorname{rank} A(3) = 2$, cơ sở của $\operatorname{Im}(f)$ là hai cột trụ đầu tiên của $A(3)$: $\{(1, 2, 1),\ (3, -1, 10)\}$.
>    - $\dim \ker(f) = 4 - 2 = 2$, cơ sở của $\ker(f)$ là $\{(-8, 5, 7, 0),\ (-17, 1, 0, 7)\}$.
> 2. **(b)** Biện luận theo $\lambda$: đưa $A(\lambda)$ về bậc thang cho pivot hàng 3 cột 3 là $\frac{(\lambda + 5)(\lambda - 3)}{21}$ và cột 4 là $\frac{\lambda - 3}{7}$, nên $\dim \operatorname{Im}(f) = 2$ nếu $\lambda = 3$, và $\dim \operatorname{Im}(f) = 3$ nếu $\lambda \ne 3$.
>
---

### Bài 4 (DS 2026 Trên lớp 3p1 — Bài 2)
**Đề bài**: Xét không gian vectơ $V$ gồm tất cả các đa thức một biến $x$. Cho $P_1(x), \dots, P_r(x)$ lần lượt là các đa thức bậc $n_1, \dots, n_r$. Chứng minh rằng nếu:
$$ n_1 + n_2 + \dots + n_r < \frac{r(r - 1)}{2} $$
thì các đa thức $P_1(x), \dots, P_r(x)$ phụ thuộc tuyến tính trong $V$.

> [!hint]- Hướng dẫn
> 1. Không mất tổng quát, sắp xếp lại các đa thức sao cho $0 \le n_1 \le n_2 \le \dots \le n_r$.
> 2. Nếu với mọi $k \in \{1, 2, \dots, r\}$ đều có $n_k \ge k - 1$, thì $n_1 + \dots + n_r \ge 0 + 1 + \dots + (r - 1) = \frac{r(r - 1)}{2}$, mâu thuẫn.
> 3. Do đó tồn tại $k \in \{1, \dots, r\}$ sao cho $n_k \le k - 2$. Khi đó cả $k$ đa thức $P_1, \dots, P_k$ đều thuộc không gian con $\mathbb{R}[x]_{k - 2}$ có số chiều $k - 1 < k$, nên $\{P_1, \dots, P_k\}$ phụ thuộc tuyến tính $\implies \{P_1, \dots, P_r\}$ phụ thuộc tuyến tính.
>
---

### Bài 5 (OLP 2019 ĐS A.3)
**Đề bài**: Trong không gian vectơ $V$ gồm các đa thức hệ số thực có bậc nhỏ hơn $7$, cho các đa thức $B_i = x^i (1 - x)^{6 - i}$ ($i = 0, 1, \dots, 6$). Chứng minh rằng:
- **(a)** Các đa thức $B_0, B_1, \dots, B_6$ độc lập tuyến tính trong $V$.
- **(b)** Có thể bỏ đi một đa thức $B_i$ nào đó sao cho các đạo hàm $B_0', \dots, B_{i-1}', B_{i+1}', \dots, B_6'$ độc lập tuyến tính.

> [!hint]- Hướng dẫn
> 1. **(a)**: Giả sử $\sum_{i=0}^6 c_i x^i(1 - x)^{6-i} = 0$. Với $x \ne 1$, chia hai vế cho $(1 - x)^6$ và đặt $t = \frac{x}{1 - x}$ thu được $\sum_{i=0}^6 c_i t^i = 0$ với mọi $t \ne -1 \implies c_0 = \dots = c_6 = 0$.
> 2. **(b)**: Xét toán tử đạo hàm $D: V \to V$ có $\dim \ker(D) = 1$. Vì $\dim V = 7$, theo định lý Rank–Nullity:
>    $$ \dim \operatorname{Im}(D) = \dim V - \dim \ker(D) = 7 - 1 = 6. $$
>    Vì $\operatorname{Im}(D) = \operatorname{span}\{B_0', B_1', \dots, B_6'\}$ có số chiều $6$, trong $7$ vectơ sinh này luôn chọn ra được một cơ sở gồm $6$ vectơ độc lập tuyến tính (tức bỏ đi đúng $1$ đa thức $B_i'$).
>
---

### Bài 6 (OLP 2019 ĐS A.1)
**Đề bài**: Cho các số thực $a, b$ thỏa mãn $a + b > 2$ và ma trận:
$$ A = \begin{pmatrix} 1 & a & 1 & b \\ a & 1 & b & 1 \\ 1 & b & 1 & a \\ b & 1 & a & 1 \end{pmatrix}. $$
Biện luận theo $a, b$ hạng của ma trận $A$.

> [!hint]- Hướng dẫn
> 1. Đổi chỗ hàng 2 và hàng 3, cột 2 và cột 3 để đưa $A$ về dạng ma trận khối đối xứng $\begin{pmatrix} B & C \\ C & B \end{pmatrix}$ với $B = \begin{pmatrix}1 & 1 \\ 1 & 1\end{pmatrix}$ và $C = \begin{pmatrix}a & b \\ b & a\end{pmatrix}$.
> 2. Cộng hàng khối 2 vào hàng khối 1, rồi trừ cột khối 1 khỏi cột khối 2 thu được ma trận khối chéo $\operatorname{diag}(B + C,\ B - C)$, nên:
>    $$ \operatorname{rank}(A) = \operatorname{rank}\begin{pmatrix}1 + a & 1 + b \\ 1 + b & 1 + a\end{pmatrix} + \operatorname{rank}\begin{pmatrix}1 - a & 1 - b \\ 1 - b & 1 - a\end{pmatrix}. $$
> 3. Vì $a + b > 2$ nên $(1 + a)^2 - (1 + b)^2 = (a - b)(a + b + 2) = 0 \iff a = b$, và $(1 - a)^2 - (1 - b)^2 = (b - a)(2 - a - b) = 0 \iff a = b$:
>    - Nếu $a \ne b$: cả hai khối đều khả nghịch $\implies \operatorname{rank}(A) = 2 + 2 = 4$.
>    - Nếu $a = b > 1$: mỗi khối đều có hai hàng tỉ lệ và khác $0 \implies \operatorname{rank}(A) = 1 + 1 = 2$.
>
---

### Bài 7 (OLP 2023 ĐS B.1)
**Đề bài**:
- **(a)** Cho $x$ là một số thực. Tính định thức của ma trận sau theo $x$:
  $$ A = \begin{pmatrix} x & 2022 & 2023 \\ 2022 & 2023 & x \\ 2023 & x & 2022 \end{pmatrix}. $$
- **(b)** Tìm các số thực $x$ sao cho hạng của ma trận $A$ nhỏ hơn $3$. Tính hạng của ma trận $A$ với $x$ vừa tìm được.

> [!hint]- Hướng dẫn
> 1. **(a)**: Đặt $a = 2022$, cộng hàng 2 và hàng 3 vào hàng 1:
>    $$ \det A = -(x + 2a + 1)\big(x^2 - (2a + 1)x + a^2 + a + 1\big) = -(x + 4045)(x^2 - 4045x + 4090507). $$
> 2. **(b)**: Tam thức bậc hai có $\Delta = (2a + 1)^2 - 4(a^2 + a + 1) = -3 < 0$, nên $\det A = 0 \iff x = -4045$. Khi đó $\operatorname{rank}(A) = 2$.
>
---

### Bài 8 (`BT khong gian vector.pdf`)
**Đề bài**: Cho ánh xạ tuyến tính $f : V \to W$ giữa các không gian vectơ hữu hạn chiều và không gian con $Z \subseteq W$. Chứng minh rằng:
- **(a)** $\dim\big(f^{-1}(Z)\big) = \dim \ker(f) + \dim\big(\operatorname{Im}(f) \cap Z\big)$.
- **(b)** Nếu $W = V$, thì $\dim \ker(f^2) \le 2 \dim \ker(f)$.

> [!hint]- Hướng dẫn
> 1. **(a)**: Xét ánh xạ tuyến tính hạn chế $\varphi : f^{-1}(Z) \to \operatorname{Im}(f) \cap Z$, $\varphi(v) = f(v)$. Dễ thấy $\varphi$ là toàn ánh và $\ker(\varphi) = \ker(f) \subseteq f^{-1}(Z)$. Áp dụng định lý Rank–Nullity cho $\varphi$ thu ngay đẳng thức.
> 2. **(b)**: Thay $Z = \ker(f)$ vào ý (a) (lưu ý $f^{-1}(\ker(f)) = \ker(f^2)$):
>    $$ \dim \ker(f^2) = \dim \ker(f) + \dim\big(\operatorname{Im}(f) \cap \ker(f)\big) \le \dim \ker(f) + \dim \ker(f) = 2 \dim \ker(f). $$
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, BERKELEY & PRASOLOV)

### Bài 11 (⭐⭐⭐ — Berkeley): Điều kiện $V = \ker(T) \oplus \operatorname{im}(T)$
**Đề bài**: Cho toán tử tuyến tính $T: V \to V$ trên không gian hữu hạn chiều $V$. Chứng minh rằng $V = \ker(T) \oplus \operatorname{im}(T)$ khi và chỉ khi $\operatorname{rank}(T^2) = \operatorname{rank}(T)$ (tương đương $\ker(T^2) = \ker(T)$).

> [!hint]- Hướng dẫn
> 1. Vì $\dim \ker(T) + \dim \operatorname{im}(T) = \dim V$, điều kiện $V = \ker(T) \oplus \operatorname{im}(T)$ tương đương với $\ker(T) \cap \operatorname{im}(T) = \{0\}$.
> 2. Xét $v \in \ker(T) \cap \operatorname{im}(T)$: viết $v = T(u)$ với $T(v) = 0 \implies T^2(u) = 0$, tức $u \in \ker(T^2)$.
> 3. Do đó $\ker(T) \cap \operatorname{im}(T) = \{0\} \iff \forall u \in \ker(T^2), T(u) = 0 \iff \ker(T^2) = \ker(T) \iff \operatorname{rank}(T^2) = \operatorname{rank}(T)$.

### Bài 12 (⭐⭐⭐ — IMC): Không tồn tại hai toán tử thỏa $AB - BA = I$ trên không gian hữu hạn chiều
**Đề bài**: Chứng minh không tồn tại hai ma trận $A, B \in M_n(\mathbb{C})$ thỏa mãn $AB - BA = I_n$. Điều này có còn đúng trên trường $\mathbb{F}_p$ không?

> [!hint]- Hướng dẫn
> 1. Trên $\mathbb{C}$ (hay mọi trường đặc số $0$), lấy vết hai vế: $\operatorname{tr}(AB - BA) = \operatorname{tr}(AB) - \operatorname{tr}(BA) = 0$, trong khi $\operatorname{tr}(I_n) = n \ne 0$, mâu thuẫn!
> 2. Trên $\mathbb{F}_p$ với $p \mid n$, **có tồn tại**! Ví dụ với $n = p$, xét toán tử đạo hàm $D$ và toán tử nhân $x$ trên không gian đa thức $\mathbb{F}_p[x]/(x^p)$: $(Dx - xD)(f) = f \implies DX - XD = I_p$.

### Bài 13 (⭐⭐⭐⭐ — Putnam 1988 / Prasolov): Định lý Fitting tách không gian thành phần lũy linh và khả nghịch
**Đề bài**: Cho $T: V \to V$ là toán tử tuyến tính trên không gian $n$ chiều. Chứng minh tồn tại số nguyên $k \le n$ sao cho $V = \ker(T^k) \oplus \operatorname{im}(T^k)$, trong đó $T|_{\ker(T^k)}$ lũy linh còn $T|_{\operatorname{im}(T^k)}$ là đẳng cấu.

> [!hint]- Hướng dẫn
> 1. Xét dãy tăng $\ker(T) \subseteq \ker(T^2) \subseteq \dots \subseteq V$. Vì $\dim V = n$, dãy phải dừng tại một $k \le n$: $\ker(T^k) = \ker(T^{k+1}) = \dots = \ker(T^{2k})$.
> 2. Áp dụng Bài 11 cho toán tử $S = T^k$: vì $\ker(S^2) = \ker(S)$, ta có $V = \ker(T^k) \oplus \operatorname{im}(T^k)$.
> 3. Cả hai không gian con đều $T$-bất biến; $T^k = 0$ trên $\ker(T^k)$ nên $T|_{\ker(T^k)}$ lũy linh; còn trên $\operatorname{im}(T^k)$, $\ker(T) \cap \operatorname{im}(T^k) \subseteq \ker(T^k) \cap \operatorname{im}(T^k) = \{0\}$ nên $T|_{\operatorname{im}(T^k)}$ đơn ánh, do đó là đẳng cấu.

### Bài 14 (⭐⭐⭐⭐ — IMC 2010): Hệ phương trình tuyến tính đồng nhất với số phương trình ít hơn ẩn
**Đề bài**: Cho hệ $m$ phương trình tuyến tính thuần nhất với $n$ ẩn ($m < n$) có các hệ số nguyên $a_{ij}$ thỏa $|a_{ij}| \le M$. Chứng minh hệ có nghiệm nguyên không tầm thường $x \in \mathbb{Z}^n \setminus \{0\}$ với $|x_j| \le (nM)^{m/(n-m)}$ (Bổ đề Siegel).

> [!hint]- Hướng dẫn
> 1. Xét tập các vector nguyên $x \in \{0, 1, \dots, B\}^n$ có $(B+1)^n$ phần tử.
> 2. Với mỗi $x$ như vậy, tọa độ thứ $i$ của $Ax$ nằm trong đoạn $[ -n^- M B, n^+ M B ]$, tổng độ dài $n M B$, tức có tối đa $n M B + 1$ giá trị nguyên khả dĩ.
> 3. Vậy ảnh $Ax$ nhận tối đa $(n M B + 1)^m$ giá trị. Theo nguyên lý Dirichlet, nếu $(B+1)^n > (n M B + 1)^m$ (chọn $B = \lfloor (nM)^{m/(n-m)} \rfloor$), tồn tại $x \ne y$ có $Ax = Ay \implies z = x - y \ne 0$ thỏa $Az = 0$ và $|z_j| \le B$.

### Bài 15 (⭐⭐⭐ — Berkeley): Không gian thương và ánh xạ cảm sinh
**Đề bài**: Cho $T: V \to V$ và không gian con $W \subseteq V$ bất biến dưới $T$ ($T(W) \subseteq W$). Chứng minh $T$ cảm sinh toán tử $\bar{T}: V/W \to V/W$ và $\det(T) = \det(T|_W) \cdot \det(\bar{T})$, $\operatorname{tr}(T) = \operatorname{tr}(T|_W) + \operatorname{tr}(\bar{T})$.

> [!hint]- Hướng dẫn
> 1. Nếu $v_1 - v_2 \in W$ thì $T(v_1) - T(v_2) = T(v_1 - v_2) \in W$, nên $\bar{T}(v + W) = T(v) + W$ định nghĩa tốt và tuyến tính.
> 2. Chọn cơ sở $\{w_1, \dots, w_k\}$ của $W$ và bổ sung thành cơ sở $\{w_1, \dots, w_k, v_1, \dots, v_m\}$ của $V$. Khi đó $\{\bar{v}_1, \dots, \bar{v}_m\}$ là cơ sở của $V/W$.
> 3. Ma trận của $T$ trong cơ sở này có dạng khối tam giác trên $\begin{pmatrix} A & B \\ 0 & C \end{pmatrix}$, trong đó $A = [T|_W]$ và $C = [\bar{T}]$. Từ đó suy ngay ra công thức định thức và vết.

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
