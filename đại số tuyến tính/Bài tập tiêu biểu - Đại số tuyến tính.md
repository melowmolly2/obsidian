---
tags:
  - linear-algebra
  - dai-so-tuyen-tinh
  - practice
  - exercises
  - uet
---

# Bài tập tiêu biểu — Đại số tuyến tính (`MAT1093`)

> [!abstract] Hướng dẫn tự luyện
> Bộ **12 bài tập tự luận tiêu biểu** phủ trọn 8 chương [[MOC - Đại số tuyến tính]] (từ Số phức, Hệ $A\mathbf{x}=\mathbf{b}$, Ánh xạ tuyến tính, $LU$, Định thức, Bốn không gian con, Chuyển cơ sở, Chéo hóa, Chuỗi Markov đến Gram–Schmidt, Bình phương nhỏ nhất, Dạng toàn phương và SVD). Tự giải ra giấy trước khi mở **`> Đáp án & Hướng dẫn giải chi tiết`**.

← Quay lại [[MOC - Đại số tuyến tính]] | Tra cứu nhanh: [[Sổ tay ôn thi - Đại số tuyến tính]] | Tổng hợp lý thuyết: [[Định lý Ma trận Khả nghịch (IMT) & Bốn không gian con]]

---

### Bài 1 (Chương 0 — Số phức, Dạng cực & Khai căn)
1. Đưa số phức $z = -1 + i\sqrt{3}$ về dạng lượng giác và tính $z^{12}$.
2. Giải phương trình $z^4 + 16 = 0$ trên trường số phức $\mathbb{C}$ và biểu diễn các nghiệm dưới dạng đại số $a + bi$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 1
> 1. Với $z = -1 + i\sqrt{3}$: mô-đun $r = \sqrt{(-1)^2 + (\sqrt{3})^2} = 2$; điểm $(-1, \sqrt{3})$ thuộc góc phần tư II nên $\varphi = \frac{2\pi}{3}$.
>    - Dạng lượng giác / Euler: $z = 2\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right) = 2e^{i\frac{2\pi}{3}}$.
>    - Áp dụng công thức De Moivre:
>      $$z^{12} = 2^{12}\left(\cos 8\pi + i\sin 8\pi\right) = 4096$$
> 2. Ta có $z^4 = -16 = 16(\cos\pi + i\sin\pi)$. Bốn căn bậc $4$ của $-16$ là:
>    $$z_k = \sqrt[4]{16}\left(\cos\frac{\pi + 2k\pi}{4} + i\sin\frac{\pi + 2k\pi}{4}\right), \quad k \in \{0, 1, 2, 3\}$$
>    - $k = 0$: $z_0 = 2\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right) = \sqrt{2} + i\sqrt{2}$
>    - $k = 1$: $z_1 = 2\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right) = -\sqrt{2} + i\sqrt{2}$
>    - $k = 2$: $z_2 = 2\left(\cos\frac{5\pi}{4} + i\sin\frac{5\pi}{4}\right) = -\sqrt{2} - i\sqrt{2}$
>    - $k = 3$: $z_3 = 2\left(\cos\frac{7\pi}{4} + i\sin\frac{7\pi}{4}\right) = \sqrt{2} - i\sqrt{2}$

---

### Bài 2 (Chương 1 — Khử Gauss–Jordan & Nghiệm dạng vector tham số)
Giải hệ phương trình tuyến tính sau bằng phép khử Gauss–Jordan và viết tập nghiệm dưới dạng vector tham số $\mathbf{x} = \mathbf{p} + \mathbf{v}_h$:
$$\begin{cases}
x_1 + 2x_2 - x_3 + 3x_4 = 1 \\
2x_1 + 4x_2 - x_3 + 8x_4 = 3 \\
-x_1 - 2x_2 + 2x_3 - x_4 = 0
\end{cases}$$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 2
> Lập ma trận bổ sung $[A \mid \mathbf{b}]$ và đưa về dạng bậc thang rút gọn (RREF):
> $$\left[\begin{array}{cccc|c} 1 & 2 & -1 & 3 & 1 \\ 2 & 4 & -1 & 8 & 3 \\ -1 & -2 & 2 & -1 & 0 \end{array}\right]
> \xrightarrow{\substack{R_2 \leftarrow R_2 - 2R_1 \\ R_3 \leftarrow R_3 + R_1}}
> \left[\begin{array}{cccc|c} 1 & 2 & -1 & 3 & 1 \\ 0 & 0 & 1 & 2 & 1 \\ 0 & 0 & 1 & 2 & 1 \end{array}\right]
> \xrightarrow{\substack{R_3 \leftarrow R_3 - R_2 \\ R_1 \leftarrow R_1 + R_2}}
> \left[\begin{array}{cccc|c} 1 & 2 & 0 & 5 & 2 \\ 0 & 0 & 1 & 2 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right]$$
> - Hai biến cơ sở là $x_1, x_3$; hai biến tự do là $x_2, x_4$:
>   $$x_1 = 2 - 2x_2 - 5x_4, \qquad x_3 = 1 - 2x_4$$
> - Viết dưới dạng vector tham số ($x_2, x_4 \in \mathbb{R}$):
>   $$\mathbf{x} = \begin{bmatrix} 2 \\ 0 \\ 1 \\ 0 \end{bmatrix} + x_2 \begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + x_4 \begin{bmatrix} -5 \\ 0 \\ -2 \\ 1 \end{bmatrix}$$

---

### Bài 3 (Chương 1 — Ma trận chuẩn tắc của Ánh xạ tuyến tính, Đơn ánh & Toàn ánh)
Cho ánh xạ tuyến tính $T: \mathbb{R}^3 \to \mathbb{R}^3$ xác định bởi:
$$T(x_1, x_2, x_3) = (x_1 + 2x_2 - x_3, \; 2x_1 + 5x_2 + x_3, \; x_1 + 3x_2 + 2x_3)$$
1. Tìm ma trận chuẩn tắc $A$ của $T$.
2. Xét xem $T$ có là **đơn ánh** (*one-to-one*) hay **toàn ánh** (*onto*) không? Tìm một cơ sở của hạt nhân $\ker(T)$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 3
> 1. Tính ảnh của cơ sở chính tắc $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$:
>    $$A = \big[T(\mathbf{e}_1) \;\; T(\mathbf{e}_2) \;\; T(\mathbf{e}_3)\big] = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 5 & 1 \\ 1 & 3 & 2 \end{bmatrix}$$
> 2. Đưa $A$ về RREF:
>    $$\begin{bmatrix} 1 & 2 & -1 \\ 2 & 5 & 1 \\ 1 & 3 & 2 \end{bmatrix}
>    \xrightarrow{\substack{R_2 - 2R_1 \\ R_3 - R_1}}
>    \begin{bmatrix} 1 & 2 & -1 \\ 0 & 1 & 3 \\ 0 & 1 & 3 \end{bmatrix}
>    \xrightarrow{\substack{R_3 - R_2 \\ R_1 - 2R_2}}
>    \begin{bmatrix} 1 & 0 & -7 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{bmatrix}$$
>    - Ma trận $A$ chỉ có **$2$ vị trí chốt** (cột 1 và cột 2):
>      - Cột 3 không có chốt $\implies T$ **không đơn ánh**.
>      - Hàng 3 không có chốt $\implies T$ **không toàn ánh** lên $\mathbb{R}^3$.
>    - Giải $A\mathbf{x} = \mathbf{0}$: $x_1 = 7x_3,\; x_2 = -3x_3$ ($x_3$ tự do) $\implies$ cơ sở của $\ker(T)$ là $\left\{\begin{bmatrix} 7 \\ -3 \\ 1 \end{bmatrix}\right\}$.

---

### Bài 4 (Chương 2 — Phân tích $A = LU$ và Giải hệ phương trình)
Tìm phân tích $A = LU$ ($L$ tam giác dưới đơn vị, $U$ tam giác trên) của ma trận:
$$A = \begin{bmatrix} 2 & 4 & -2 \\ 4 & 9 & -3 \\ -2 & -3 & 7 \end{bmatrix}$$
Sau đó sử dụng $L$ và $U$ vừa tìm để giải hệ $A\mathbf{x} = \mathbf{b}$ với $\mathbf{b} = \begin{bmatrix} 2 \\ 8 \\ 10 \end{bmatrix}$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 4
> 1. **Tìm $L$ và $U$:** Khử thuận về dạng bậc thang trên $U$ và lưu các hệ số nhân vào cột tương ứng của $L$:
>    - Bước 1: $R_2 \leftarrow R_2 - (2)R_1$, $R_3 \leftarrow R_3 - (-1)R_1 \implies \begin{bmatrix} 2 & 4 & -2 \\ 0 & 1 & 1 \\ 0 & 1 & 5 \end{bmatrix}$.
>    - Bước 2: $R_3 \leftarrow R_3 - (1)R_2 \implies U = \begin{bmatrix} 2 & 4 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 4 \end{bmatrix}$, và $L = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & 1 & 1 \end{bmatrix}$.
> 2. **Giải $L\mathbf{y} = \mathbf{b}$ (thế xuôi):**
>    $$\begin{cases} y_1 = 2 \\ 2y_1 + y_2 = 8 \implies y_2 = 4 \\ -y_1 + y_2 + y_3 = 10 \implies y_3 = 8 \end{cases} \implies \mathbf{y} = \begin{bmatrix} 2 \\ 4 \\ 8 \end{bmatrix}$$
> 3. **Giải $U\mathbf{x} = \mathbf{y}$ (thế ngược):**
>    $$\begin{cases} 4x_3 = 8 \implies x_3 = 2 \\ x_2 + x_3 = 4 \implies x_2 = 2 \\ 2x_1 + 4x_2 - 2x_3 = 2 \implies x_1 = -1 \end{cases} \implies \mathbf{x} = \begin{bmatrix} -1 \\ 2 \\ 2 \end{bmatrix}$$

---

### Bài 5 (Chương 3 — Tính Định thức cấp 4 kết hợp Biến đổi sơ cấp & Khai triển Laplace)
Tính định thức của ma trận sau và cho biết hệ $A\mathbf{x} = \mathbf{b}$ có nghiệm duy nhất với mọi $\mathbf{b} \in \mathbb{R}^4$ hay không:
$$\det(A) = \begin{vmatrix}
1 & 2 & -1 & 0 \\
2 & 5 & 0 & 1 \\
-1 & 0 & 3 & 2 \\
0 & 1 & 2 & 4
\end{vmatrix}$$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 5
> Dùng phép biến đổi cộng bội của hàng 1 vào các hàng dưới (không làm đổi giá trị định thức) để tạo cột 1 nhiều số $0$:
> $$\det(A) \xrightarrow{\substack{R_2 \leftarrow R_2 - 2R_1 \\ R_3 \leftarrow R_3 + R_1}}
> \begin{vmatrix}
1 & 2 & -1 & 0 \\
0 & 1 & 2 & 1 \\
0 & 2 & 2 & 2 \\
0 & 1 & 2 & 4
\end{vmatrix}
> = 1 \cdot \begin{vmatrix}
1 & 2 & 1 \\
2 & 2 & 2 \\
1 & 2 & 4
\end{vmatrix}$$
> Đưa thừa số chung $2$ ở hàng 2 ra ngoài, rồi tiếp tục khử theo cột 1:
> $$\det(A) = 2 \begin{vmatrix} 1 & 2 & 1 \\ 1 & 1 & 1 \\ 1 & 2 & 4 \end{vmatrix}
> \xrightarrow{\substack{R_2 \leftarrow R_2 - R_1 \\ R_3 \leftarrow R_3 - R_1}}
> 2 \begin{vmatrix} 1 & 2 & 1 \\ 0 & -1 & 0 \\ 0 & 0 & 3 \end{vmatrix} = 2 \cdot 1 \cdot (-1) \cdot 3 = -6$$
> Vì $\det(A) = -6 \neq 0$, ma trận $A$ khả nghịch nên hệ $A\mathbf{x} = \mathbf{b}$ có nghiệm duy nhất với mọi $\mathbf{b} \in \mathbb{R}^4$.

---

### Bài 6 (Chương 4 — Bốn không gian con & Định lý Hạng – Số khuyết)
Cho ma trận $A = \begin{bmatrix} 1 & -2 & 0 & 3 & -4 \\ 3 & -6 & 1 & 8 & -10 \\ 2 & -4 & 1 & 5 & -6 \end{bmatrix}$.
Tìm một cơ sở và số chiều của cả **4 không gian con cơ bản**: $\operatorname{Col} A$, $\operatorname{Row} A$, $\operatorname{Nul} A$, và $\operatorname{Nul} A^T$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 6
> Đưa $A$ về dạng bậc thang rút gọn (RREF):
> $$A \xrightarrow{\substack{R_2 - 3R_1 \\ R_3 - 2R_1}}
> \begin{bmatrix} 1 & -2 & 0 & 3 & -4 \\ 0 & 0 & 1 & -1 & 2 \\ 0 & 0 & 1 & -1 & 2 \end{bmatrix}
> \xrightarrow{R_3 - R_2}
> \begin{bmatrix} 1 & -2 & 0 & 3 & -4 \\ 0 & 0 & 1 & -1 & 2 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$
> - Vị trí chốt nằm ở **cột 1 và cột 3** $\implies \operatorname{rank}(A) = 2$.
> 1. **$\operatorname{Col} A$:** lấy cột 1 và cột 3 từ **ma trận $A$ ban đầu**:
>    $$\text{Cơ sở } \operatorname{Col} A = \left\{\begin{bmatrix} 1 \\ 3 \\ 2 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}\right\}, \qquad \dim\operatorname{Col} A = 2$$
> 2. **$\operatorname{Row} A$:** lấy các hàng khác $0$ của RREF:
>    $$\text{Cơ sở } \operatorname{Row} A = \big\{[1, -2, 0, 3, -4], \; [0, 0, 1, -1, 2]\big\}, \qquad \dim\operatorname{Row} A = 2$$
> 3. **$\operatorname{Nul} A$:** từ $A\mathbf{x} = \mathbf{0} \implies x_1 = 2x_2 - 3x_4 + 4x_5,\; x_3 = x_4 - 2x_5$ (với $x_2, x_4, x_5$ tự do):
>    $$\text{Cơ sở } \operatorname{Nul} A = \left\{\begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} -3 \\ 0 \\ 1 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 4 \\ 0 \\ -2 \\ 0 \\ 1 \end{bmatrix}\right\}, \qquad \dim\operatorname{Nul} A = 5 - 2 = 3$$
> 4. **$\operatorname{Nul} A^T$:** giải $A^T\mathbf{y} = \mathbf{0} \iff \begin{cases} y_1 + 3y_2 + 2y_3 = 0 \\ y_2 + y_3 = 0 \end{cases} \implies y_2 = -y_3,\; y_1 = y_3$:
>    $$\text{Cơ sở } \operatorname{Nul} A^T = \left\{\begin{bmatrix} 1 \\ -1 \\ 1 \end{bmatrix}\right\}, \qquad \dim\operatorname{Nul} A^T = 3 - 2 = 1$$

---

### Bài 7 (Chương 4 — Ma trận chuyển cơ sở & Tọa độ vector)
Trong $\mathbb{R}^2$, cho hai cơ sở $\mathcal{B} = \left\{\mathbf{b}_1 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \mathbf{b}_2 = \begin{bmatrix} 2 \\ 5 \end{bmatrix}\right\}$ và $\mathcal{C} = \left\{\mathbf{c}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}, \mathbf{c}_2 = \begin{bmatrix} 1 \\ 3 \end{bmatrix}\right\}$.
1. Tìm ma trận chuyển cơ sở $\underset{\mathcal{C}\leftarrow\mathcal{B}}{P}$.
2. Cho $[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} 4 \\ -2 \end{bmatrix}$. Tìm $[\mathbf{x}]_{\mathcal{C}}$ và vector $\mathbf{x}$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 7
> 1. Thiết lập ma trận ghép $[\,\mathcal{C} \mid \mathcal{B}\,]$ và khử về $[\,I_2 \mid \underset{\mathcal{C}\leftarrow\mathcal{B}}{P}\,]$:
>    $$\left[\begin{array}{cc|cc} 1 & 1 & 1 & 2 \\ 1 & 3 & 2 & 5 \end{array}\right]
>    \xrightarrow{R_2 - R_1}
>    \left[\begin{array}{cc|cc} 1 & 1 & 1 & 2 \\ 0 & 2 & 1 & 3 \end{array}\right]
>    \xrightarrow{\substack{R_2 \leftarrow \frac{1}{2}R_2 \\ R_1 \leftarrow R_1 - R_2}}
>    \left[\begin{array}{cc|cc} 1 & 0 & 1/2 & 1/2 \\ 0 & 1 & 1/2 & 3/2 \end{array}\right]$$
>    Vậy $\underset{\mathcal{C}\leftarrow\mathcal{B}}{P} = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & 3/2 \end{bmatrix}$.
> 2. Tính tọa độ trong cơ sở $\mathcal{C}$:
>    $$[\mathbf{x}]_{\mathcal{C}} = \underset{\mathcal{C}\leftarrow\mathcal{B}}{P}[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & 3/2 \end{bmatrix}\begin{bmatrix} 4 \\ -2 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$$
>    Kiểm tra lại vector $\mathbf{x}$: $\mathbf{x} = 4\mathbf{b}_1 - 2\mathbf{b}_2 = \begin{bmatrix} 0 \\ -2 \end{bmatrix}$, và $1\mathbf{c}_1 - 1\mathbf{c}_2 = \begin{bmatrix} 0 \\ -2 \end{bmatrix}$ (khớp hoàn toàn).

---

### Bài 8 (Chương 5 — Giá trị riêng, Vector riêng & Chéo hóa lũy thừa ma trận)
Cho ma trận $A = \begin{bmatrix} 4 & -2 \\ 1 & 1 \end{bmatrix}$.
1. Tìm tất cả giá trị riêng và một cơ sở cho mỗi không gian riêng của $A$.
2. Chéo hóa $A = PDP^{-1}$ và tính công thức tổng quát của $A^k$ với $k \in \mathbb{N}^*$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 8
> 1. Phương trình đặc trưng:
>    $$\det(A - \lambda I) = \begin{vmatrix} 4 - \lambda & -2 \\ 1 & 1 - \lambda \end{vmatrix} = \lambda^2 - 5\lambda + 6 = (\lambda - 2)(\lambda - 3) = 0 \implies \lambda_1 = 2, \; \lambda_2 = 3$$
>    - Với $\lambda_1 = 2$: $(A - 2I)\mathbf{v} = \begin{bmatrix} 2 & -2 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \mathbf{0} \implies v_1 = v_2 \implies \mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$.
>    - Với $\lambda_2 = 3$: $(A - 3I)\mathbf{v} = \begin{bmatrix} 1 & -2 \\ 1 & -2 \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \mathbf{0} \implies v_1 = 2v_2 \implies \mathbf{v}_2 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$.
> 2. Chọn $P = \begin{bmatrix} 1 & 2 \\ 1 & 1 \end{bmatrix}$ và $D = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}$. Ta có $\det P = -1 \implies P^{-1} = \begin{bmatrix} -1 & 2 \\ 1 & -1 \end{bmatrix}$.
>    $$A^k = P D^k P^{-1} = \begin{bmatrix} 1 & 2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 2^k & 0 \\ 0 & 3^k \end{bmatrix}\begin{bmatrix} -1 & 2 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 2\cdot 3^k - 2^k & 2\cdot 2^k - 2\cdot 3^k \\ 3^k - 2^k & 2\cdot 2^k - 3^k \end{bmatrix}$$

---

### Bài 9 (Chương 5 — Chuỗi Markov & Vector trạng thái dừng)
Thị phần hàng tháng giữa hai hãng dịch vụ $A$ và $B$ được mô hình hóa bởi ma trận chuyển Markov:
$$P = \begin{bmatrix} 0{,}8 & 0{,}3 \\ 0{,}2 & 0{,}7 \end{bmatrix}$$
(trong đó cột 1 là tỷ lệ khách hàng của $A$ ở lại $A$ hoặc chuyển sang $B$; cột 2 tương tự cho $B$).
Tìm **vector trạng thái dừng (steady-state vector)** $\mathbf{q}$ của chuỗi Markov này.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 9
> Vì mọi phần tử của $P$ đều dương nên $P$ chính quy (*regular*), tồn tại duy nhất vector trạng thái dừng $\mathbf{q} = \begin{bmatrix} q_1 \\ q_2 \end{bmatrix}$ thỏa $P\mathbf{q} = \mathbf{q}$ và $q_1 + q_2 = 1$:
> $$(P - I)\mathbf{q} = \mathbf{0} \iff \begin{bmatrix} -0{,}2 & 0{,}3 \\ 0{,}2 & -0{,}3 \end{bmatrix}\begin{bmatrix} q_1 \\ q_2 \end{bmatrix} = \mathbf{0} \iff 0{,}2q_1 = 0{,}3q_2 \iff q_1 = 1{,}5q_2$$
> Kết hợp điều kiện chuẩn hóa xác suất $q_1 + q_2 = 1$:
> $$1{,}5q_2 + q_2 = 1 \implies 2{,}5q_2 = 1 \implies q_2 = 0{,}4, \quad q_1 = 0{,}6$$
> Vậy về dài hạn, thị phần ổn định tại $\mathbf{q} = \begin{bmatrix} 0{,}6 \\ 0{,}4 \end{bmatrix}$ ($60\%$ cho $A$ và $40\%$ cho $B$).

---

### Bài 10 (Chương 6 — Quá trình trực chuẩn hóa Gram–Schmidt & Phân tích $A = QR$)
Áp dụng quá trình **Gram–Schmidt** cho các cột của ma trận:
$$A = \begin{bmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}$$
để tìm phân tích $A = QR$ (với $Q$ có các cột trực chuẩn và $R$ là ma trận tam giác trên có các phần tử đường chéo dương).

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 10
> Gọi các cột của $A$ là $\mathbf{x}_1, \mathbf{x}_2, \mathbf{x}_3$:
> 1. **Tìm các vector trực giao $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$:**
>    - $\mathbf{v}_1 = \mathbf{x}_1 = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}$, với $\mathbf{v}_1 \cdot \mathbf{v}_1 = 2$.
>    - $\mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} - \frac{1}{2}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 1/2 \\ -1/2 \\ 1 \end{bmatrix}$, với $\mathbf{v}_2 \cdot \mathbf{v}_2 = \frac{3}{2}$.
>    - $\mathbf{v}_3 = \mathbf{x}_3 - \frac{\mathbf{x}_3 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 - \frac{\mathbf{x}_3 \cdot \mathbf{v}_2}{\mathbf{v}_2 \cdot \mathbf{v}_2}\mathbf{v}_2 = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} - \frac{1}{2}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} - \frac{1/2}{3/2}\begin{bmatrix} 1/2 \\ -1/2 \\ 1 \end{bmatrix} = \begin{bmatrix} -2/3 \\ 2/3 \\ 2/3 \end{bmatrix}$.
> 2. **Chuẩn hóa để lập $Q$:** $\|\mathbf{v}_1\| = \sqrt{2}$, $\|\mathbf{v}_2\| = \frac{\sqrt{6}}{2}$, $\|\mathbf{v}_3\| = \frac{2\sqrt{3}}{3}$:
>    $$Q = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{6}} & -\frac{1}{\sqrt{3}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} \\ 0 & \frac{2}{\sqrt{6}} & \frac{1}{\sqrt{3}} \end{bmatrix}$$
> 3. **Tính $R = Q^T A$:**
>    $$R = Q^T A = \begin{bmatrix} \sqrt{2} & \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} \\ 0 & \frac{\sqrt{6}}{2} & \frac{\sqrt{6}}{6} \\ 0 & 0 & \frac{2\sqrt{3}}{3} \end{bmatrix}$$

---

### Bài 11 (Chương 6 — Bài toán Bình phương nhỏ nhất / Hồi quy tuyến tính)
Tìm đường thẳng bình phương nhỏ nhất $y = \beta_0 + \beta_1 x$ khớp tốt nhất với 4 điểm dữ liệu:
$$(0, 1), \quad (1, 3), \quad (2, 4), \quad (3, 4)$$
và tính sai số bình phương nhỏ nhất $\|\mathbf{y} - X\hat{\boldsymbol{\beta}}\|^2$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 11
> Lập ma trận thiết kế $X$ và vector quan sát $\mathbf{y}$:
> $$X = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \\ 1 & 3 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 1 \\ 3 \\ 4 \\ 4 \end{bmatrix}$$
> Lập hệ phương trình chuẩn (*Normal Equations*) $X^T X \hat{\boldsymbol{\beta}} = X^T \mathbf{y}$:
> $$X^T X = \begin{bmatrix} 4 & 6 \\ 6 & 14 \end{bmatrix}, \qquad X^T \mathbf{y} = \begin{bmatrix} 12 \\ 23 \end{bmatrix}$$
> Giải hệ:
> $$\hat{\boldsymbol{\beta}} = (X^T X)^{-1} X^T \mathbf{y} = \frac{1}{4\cdot 14 - 36}\begin{bmatrix} 14 & -6 \\ -6 & 4 \end{bmatrix}\begin{bmatrix} 12 \\ 23 \end{bmatrix} = \frac{1}{20}\begin{bmatrix} 30 \\ 20 \end{bmatrix} = \begin{bmatrix} 1{,}5 \\ 1 \end{bmatrix}$$
> - Đường thẳng hồi quy tốt nhất là: **$\hat{y} = 1{,}5 + x$**.
> - Giá trị dự đoán $\hat{\mathbf{y}} = X\hat{\boldsymbol{\beta}} = [1{,}5;\; 2{,}5;\; 3{,}5;\; 4{,}5]^T \implies$ sai số bình phương nhỏ nhất:
>   $$\|\mathbf{y} - \hat{\mathbf{y}}\|^2 = (-0{,}5)^2 + (0{,}5)^2 + (0{,}5)^2 + (-0{,}5)^2 = 1$$

---

### Bài 12 (Chương 7 — Chéo hóa trực giao, Dạng toàn phương & Phân tích SVD)
1. Đưa dạng toàn phương $Q(x_1, x_2) = 5x_1^2 + 4x_1 x_2 + 2x_2^2$ về dạng chính tắc bằng phép biến đổi trực giao $\mathbf{x} = P\mathbf{y}$ và phân loại tính xác định dấu của $Q$.
2. Tìm phân tích giá trị kỳ dị đầy đủ (**SVD**) $B = U\Sigma V^T$ của ma trận $B = \begin{bmatrix} 2 & 2 \\ -1 & 1 \end{bmatrix}$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 12
> 1. **Chéo hóa trực giao & Dạng toàn phương:**
>    - Ma trận đối xứng của $Q$ là $A = \begin{bmatrix} 5 & 2 \\ 2 & 2 \end{bmatrix}$ *(lưu ý chia $2$ hệ số tích chéo $4x_1 x_2$)*.
>    - $\det(A - \lambda I) = (5-\lambda)(2-\lambda) - 4 = \lambda^2 - 7\lambda + 6 = 0 \implies \lambda_1 = 6,\; \lambda_2 = 1$.
>    - Tìm và **chuẩn hóa** vector riêng:
>      - $\lambda_1 = 6 \implies \mathbf{v}_1 = [2, 1]^T \implies \mathbf{u}_1 = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \end{bmatrix}$.
>      - $\lambda_2 = 1 \implies \mathbf{v}_2 = [-1, 2]^T \implies \mathbf{u}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} -1 \\ 2 \end{bmatrix}$.
>    - Ma trận trực giao $P = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & -1 \\ 1 & 2 \end{bmatrix}$ đưa $Q$ về dạng chính tắc:
>      $$Q = 6y_1^2 + y_2^2$$
>      Vì $\lambda_1 = 6 > 0$ và $\lambda_2 = 1 > 0$, dạng toàn phương $Q$ **xác định dương** (*positive definite*).
> 2. **Phân tích SVD của $B = \begin{bmatrix} 2 & 2 \\ -1 & 1 \end{bmatrix}$:**
>    - Tính $B^T B = \begin{bmatrix} 2 & -1 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 2 & 2 \\ -1 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 3 \\ 3 & 5 \end{bmatrix}$.
>    - Trị riêng của $B^T B$: $\lambda_1 = 8 \implies \sigma_1 = \sqrt{8} = 2\sqrt{2}$; $\lambda_2 = 2 \implies \sigma_2 = \sqrt{2}$.
>    - Vector kỳ dị phải trực chuẩn: $\mathbf{v}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \end{bmatrix}, \quad \mathbf{v}_2 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \end{bmatrix}$.
>    - Vector kỳ dị trái:
>      $$\mathbf{u}_1 = \frac{1}{\sigma_1}B\mathbf{v}_1 = \frac{1}{2\sqrt{2}}\cdot\frac{1}{\sqrt{2}}\begin{bmatrix} 4 \\ 0 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{1}{\sigma_2}B\mathbf{v}_2 = \frac{1}{\sqrt{2}}\cdot\frac{1}{\sqrt{2}}\begin{bmatrix} 0 \\ 2 \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$$
>    - Kết luận:
>      $$B = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 2\sqrt{2} & 0 \\ 0 & \sqrt{2} \end{bmatrix}\begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}$$
