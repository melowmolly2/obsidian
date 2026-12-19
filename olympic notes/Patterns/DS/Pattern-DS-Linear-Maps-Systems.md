---
title: "[Pattern] Hệ PTLT, Không Gian Vectơ & Ánh Xạ Tuyến Tính - Kronecker-Capelli, Grassmann, Ker/Im & Mô Hình Leontief"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/khong-gian-vector
aliases:
  - "[Pattern] Hệ PTLT và ánh xạ tuyến tính"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Linear-Maps-Systems]]"
  - "[[Pattern-DS-Rank-Inequalities]]"
  - "[[Pattern-DS-Determinant-Identities]]"
  - "[[Pattern-DS-Jordan-Form]]"
priority: core
study_status: todo
---

# 📐 HỆ PTLT, KHÔNG GIAN VECTƠ & ÁNH XẠ TUYẾN TÍNH

> **Mục đích**: Làm chủ nhóm câu **ăn điểm chắc chắn** (thường là Câu 1–2 trong đề OLP Đại số Bảng A & B): **Hệ phương trình tuyến tính tham số (Kronecker–Capelli)**, **mô hình thực tế Leontief / Markov / trội đường chéo (Gershgorin / Lévy–Desplanques)**, **độc lập tuyến tính trong không gian đa thức & hàm số**, **công thức Grassmann & tổng trực tiếp**, và **tính $\ker(f), \operatorname{Im}(f)$, ma trận biểu diễn của ánh xạ tuyến tính trên $\mathbb{R}^n$ và $\mathbb{R}_n[x]$**.

---

## 1. NHẬN DẠNG (TỪ KHÓA & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Biện luận nghiệm hệ $AX = b$ theo tham số $\lambda$, ma trận không âm tổng cột $< 1$ (mô hình Input–Output Leontief $(I - A)x = d$), ma trận trội đường chéo ngặt, độc lập tuyến tính / phụ thuộc tuyến tính của hệ đa thức $P_1(x), \dots, P_r(x)$ hoặc hàm số ($e^{\lambda_i x}, \sin kx$), tìm cơ sở và số chiều của $\ker(f), \operatorname{Im}(f)$, toán tử đạo hàm $f(P) = P''$ trên $\mathbb{R}_n[x]$, không gian con bất biến ($f(W) \subseteq W$), phân tích tổng trực tiếp $V = U \oplus W$.
- **Dạng toán OLP thường gặp**:
  - Tìm cơ sở, số chiều $\ker(g)$ và $\operatorname{Im}(g)$ với $g = f^k$ trên không gian đa thức $\mathbb{R}[X]_n$ (OLP 2023 A.1)
  - Biện luận $\ker(f), \operatorname{Im}(f)$ của ánh xạ $f: \mathbb{R}^4 \to \mathbb{R}^3$ theo tham số $\lambda$ (OLP 2023 B.2)
  - Chứng minh $(I - A)x = d$ có nghiệm duy nhất (và không âm) với ma trận tiêu thụ Leontief $A$ (OLP 2023 A.2 / B.3)
  - Chứng minh hệ đa thức hoặc hệ hàm số độc lập/phụ thuộc tuyến tính bằng đạo hàm, Wronskian hoặc đếm số chiều
  - Tính số chiều không gian con: $\dim(U + W)$, $\dim \ker(g \circ f)$, $\dim(f^{-1}(Z))$

---

## 2. CÁC ĐỊNH LÝ & CÔNG CỤ CỐT LÕI

### 2.1. Hệ PTLT, Kronecker–Capelli & Ma Trận Trội Đường Chéo

> [!theorem] **Định lý Kronecker–Capelli & Cấu Trúc Nghiệm**
> Xét hệ $AX = b$ với $A \in M_{m \times n}(\mathbb{F})$ và ma trận bổ sung $\overline{A} = [A \mid b]$:
> 1. Hệ có nghiệm $\iff \operatorname{rank}(A) = \operatorname{rank}(\overline{A})$.
> 2. Nghiệm duy nhất $\iff \operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = n$.
> 3. Không gian nghiệm hệ thuần nhất $AX = 0$ có số chiều $\dim \ker(A) = n - \operatorname{rank}(A)$.
> 4. Nghiệm tổng quát của $AX = b$ là $X = X_0 + \ker(A)$.

> [!theorem] **Định lý Trội Đường Chéo (Lévy–Desplanques) & Mô Hình Leontief**
> 1. **Trội đường chéo ngặt theo hàng (hoặc theo cột)**: Nếu $|a_{ii}| > \sum_{j \ne i} |a_{ij}|$ với mọi $i$ (hoặc theo cột $|a_{jj}| > \sum_{i \ne j} |a_{ij}|$), thì $\det(A) \ne 0$ ($A$ **khả nghịch**)!
>    - *Chứng minh (5 dòng cực sạch cho phòng thi)*: Giả sử $Ax = 0$ với $x \ne 0$. Chọn chỉ số $i$ sao cho $|x_i| = \max_k |x_k| > 0$. Từ phương trình hàng $i$:
>      $$ |a_{ii}| |x_i| = \left|-\sum_{j \ne i} a_{ij} x_j\right| \le \sum_{j \ne i} |a_{ij}| |x_j| \le |x_i| \sum_{j \ne i} |a_{ij}| < |a_{ii}| |x_i|, $$
>      mâu thuẫn! *(Nếu trội theo cột, áp dụng cho $A^T$ vì $\det(A^T) = \det(A)$!)*
> 2. **Ứng dụng Leontief (OLP 2023 A.2 / B.3)**: Nếu $A = (a_{ij}) \ge 0$ có tổng mỗi cột $< 1$ (tức $\sum_{i=1}^n a_{ij} < 1 \ \forall j$), thì ma trận $M = I - A$ có:
>    $$ |m_{jj}| = 1 - a_{jj} > \sum_{i \ne j} a_{ij} = \sum_{i \ne j} |m_{ij}|. $$
>    Vậy $I - A$ trội đường chéo ngặt theo cột $\implies$ **khả nghịch** $\implies (I - A)x = d$ có **nghiệm duy nhất**!
>    - Hơn nữa, nếu $d \ge 0$ thì nghiệm $x = (I - A)^{-1} d = \sum_{k=0}^\infty A^k d \ge 0$ (hoặc chứng minh sơ cấp không dùng chuỗi: giả sử có $x_i < 0$, cộng các phương trình ứng với tập chỉ số $I_- = \{i : x_i < 0\}$!).

### 2.2. Công Thức Số Chiều Không Gian Vectơ & Ánh Xạ Tuyến Tính

> [!theorem] **Bộ Công Thức Số Chiều Bắt Buộc Thuộc**
> 1. **Công thức Grassmann**:
>    $$ \dim(U + W) = \dim U + \dim W - \dim(U \cap W). $$
> 2. **Tổng trực tiếp**: $V = U \oplus W \iff \begin{cases} U + W = V \\ U \cap W = \{0\} \end{cases} \iff \begin{cases} \dim U + \dim W = \dim V \\ U \cap W = \{0\} \end{cases}$.
> 3. **Định lý Hạng – Số khuyết (Rank–Nullity)**: Với $f: V \to W$ tuyến tính ($\dim V < \infty$):
>    $$ \dim \ker(f) + \dim \operatorname{Im}(f) = \dim V. $$
> 4. **Định lý cho hợp $g \circ f$** ($V \xrightarrow{f} W \xrightarrow{g} Z$):
>    $$ \dim \ker(g \circ f) = \dim \ker(f) + \dim\big(\operatorname{Im}(f) \cap \ker(g)\big), $$
>    $$ \operatorname{rank}(g \circ f) = \operatorname{rank}(f) - \dim\big(\operatorname{Im}(f) \cap \ker(g)\big). $$
> 5. **Tạo ảnh của không gian con $Z \subseteq W$**:
>    $$ \dim f^{-1}(Z) = \dim \ker(f) + \dim\big(\operatorname{Im}(f) \cap Z\big) \ge \dim V - \dim W + \dim Z. $$
> 6. **Dãy tăng hạt nhân của toán tử $f: V \to V$**:
>    $$ \{0\} \subseteq \ker(f) \subseteq \ker(f^2) \subseteq \dots \subseteq \ker(f^k) = \ker(f^{k+1}) = \dots $$
>    Khi bắt đầu ổn định tại bước $k$ ($\ker(f^k) = \ker(f^{k+1})$), ta có phân tích Fitting: $V = \ker(f^k) \oplus \operatorname{Im}(f^k)$.

### 2.3. Kỹ Thuật Chứng Minh Độc Lập / Phụ Thuộc Tuyến Tính

| Không gian $V$ | Công cụ mạnh nhất | Ví dụ điển hình |
|---|---|---|
| **Đa thức $\mathbb{R}_n[x]$** | So sánh bậc (các đa thức có bậc đôi một khác nhau luôn ĐLTT); thế điểm cụ thể; lấy đạo hàm; đếm số chiều $\dim \mathbb{R}_n[x] = n + 1$ | Nếu $\deg P_i = n_i$ và $\sum_{i=1}^r n_i < \frac{r(r-1)}{2}$ thì $P_1, \dots, P_r$ PTTT (DS 2026 Tuần 3p1) |
| **Hàm số $C^\infty(I)$** | Đạo hàm nhiều lần + xét giới hạn $x \to +\infty$ (so sánh tốc độ tăng); định thức **Wronskian** $W(f_1, \dots, f_n)(x_0) \ne 0$; tính trực giao $\int f_i f_j = 0$ | $\{e^{\lambda_1 x}, \dots, e^{\lambda_m x}\}$ ĐLTT khi $\lambda_i$ phân biệt; $\{1, \cos kx, \sin kx\}$ ĐLTT |
| **Ma trận $M_n(\mathbb{F})$** | Nhân lũy thừa $A^{k-1}$ (nếu lũy linh); dùng vết $\operatorname{tr}(A^T B)$; tách đối xứng + phản đối xứng | $\{I, A, \dots, A^{k-1}\}$ ĐLTT với $A$ lũy linh bậc $k$ |

---

## 3. QUY TRÌNH TÍNH TOÁN NHANH TRONG PHÒNG THI

### Bài toán chuẩn: Cho $f: \mathbb{R}^n \to \mathbb{R}^m$ có tham số $\lambda$, tìm cơ sở $\ker(f)$ và $\operatorname{Im}(f)$
1. Viết ma trận biểu diễn $A$ trong cơ sở chính tắc (cột $j$ là $f(e_j)$!).
2. Đưa $A$ về **dạng bậc thang hàng** bằng biến đổi sơ cấp trên hàng (chú ý ghi rõ điều kiện chia cho biểu thức chứa $\lambda \ne 0$, xét riêng từng giá trị làm triệt tiêu!).
3. **Đọc $\operatorname{Im}(f)$**: Chọn các **cột gốc** của $A$ (KHÔNG lấy cột sau khi biến đổi hàng!) tương ứng với các cột chứa phần tử trụ (pivot). Số cột trụ $= \dim \operatorname{Im}(f) = \operatorname{rank}(A)$.
4. **Đọc $\ker(f)$**: Giải $AX = 0$ từ ma trận bậc thang hàng, gán ẩn tự do lần lượt bằng $(1, 0, \dots), (0, 1, \dots)$. Số vectơ cơ sở $= n - \operatorname{rank}(A)$.
5. **Kiểm tra chéo**: Thay từng vectơ cơ sở của $\ker(f)$ lại vào công thức gốc của $f$ xem có ra đúng $0$ không!

---

## 4. CÁC CẠM BẪY THƯỜNG GẶP

> [!warning] **Lỗi sai cực dễ mất điểm ở câu Hệ PT & Ánh xạ tuyến tính**
> - ❌ **Lấy cột của ma trận bậc thang hàng làm cơ sở cho $\operatorname{Im}(f)$**: Biến đổi sơ cấp trên hàng làm thay đổi không gian cột! Bắt buộc quay về lấy **các cột tương ứng của ma trận $A$ ban đầu**.
> - ❌ **Viết nhầm hàng thành cột khi lập ma trận của $f$**: Với $f(x_1, x_2, x_3, x_4) = (y_1, y_2, y_3)$, hệ số của $y_i$ là **hàng $i$** của ma trận $A$, còn ảnh $f(e_j)$ là **cột $j$** của $A$.
> - ❌ **Chia cho biểu thức chứa tham số $\lambda$ mà quên xét trường hợp bằng $0$**: Luôn tách riêng các nghiệm đặc biệt của mẫu số và kiểm tra hạng cụ thể.
> - ❌ **Quên $\dim \mathbb{R}[X]_n = n + 1$** (không phải $n$!), vì có thêm đa thức hằng $1 = x^0$.

---

## 5. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Linear-Maps-Systems]]
- **Bất đẳng thức hạng**: [[Pattern-DS-Rank-Inequalities]]
- **Định thức & Ma trận khối**: [[Pattern-DS-Determinant-Identities]]
- **Tài liệu bài giảng**: [[BT khong gian vector]], [[bai giang dai so - DHSP HCM]]
- **MOC Đại số**: [[02-MOC-Dai-So]]
- **INDEX Master**: [[INDEX-Patterns]]
