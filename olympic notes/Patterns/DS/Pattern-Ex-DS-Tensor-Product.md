---
title: "[Pattern-Ex] Tích Tensor - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/khoang-gian-vector
aliases:
  - "[Pattern-Ex] Tích tensor"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Tensor-Product]]"
  - "[[Pattern-DS-Group-Representation]]"
  - "[[Pattern-DS-Module-Theory]]"
priority: advanced
study_status: todo
---

# 🎯 TÍCH TENSOR - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Tích tensor / Tính chất phổ dụng / Phân rã đối xứng & phản đối xứng trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | `bai giang dai so - KTQD.pdf` | Cơ sở của không gian tích tensor $V \otimes W$ | [[olympic notes/tong hop bai giang/pdf_sources/bai giang dai so - KTQD.pdf#page=45\|bai giang dai so - KTQD.pdf]] | 45 | ⭐⭐ | | | Biểu diễn qua cơ sở $e_i \otimes f_j$ |
| 2 | Kỷ yếu 2023 | ĐS Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=16\|OTSV2023_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Ánh xạ cảm sinh qua tính chất phổ dụng |
| 3 | Kỷ yếu 2022 | ĐS Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=18\|OTSV2022_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Phân rã $V \otimes V = \operatorname{Sym}^2(V) \oplus \wedge^2(V)$ |
| 4 | Kỷ yếu 2020 | ĐS Bảng A C2 | *(Chưa có PDF: `OTSV2020_Ky_yeu.pdf`)* | 12 | ⭐⭐⭐ | | | Xác định hạng tensor của biểu thức |
| 5 | Kỷ yếu 2018 | ĐS Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=14\|OTSV2018_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Số chiều và cơ sở của $\operatorname{Sym}^2(V)$ và $\wedge^2(V)$ |
| 6 | Tuyển tập OLP | Điều kiện triệt tiêu $v \otimes w = 0$ | Tuyển chọn OLP | - | ⭐⭐ | | | Xây dựng dạng tuyến tính tách |
| 7 | Tuyển tập OLP | Đẳng cấu $V^* \otimes W \cong \operatorname{Hom}(V, W)$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Ánh xạ $f \otimes w \mapsto (v \mapsto f(v)w)$ |
| 8 | Tuyển tập OLP | Cơ sở và số chiều của tích nêm $\wedge^2(V)$ | Tuyển chọn OLP | - | ⭐⭐ | | | $\{e_i \wedge e_j \mid i < j\}$ |
| 9 | Tuyển tập OLP | Cơ sở của lũy thừa đối xứng $\operatorname{Sym}^2(V)$ | Tuyển chọn OLP | - | ⭐⭐ | | | $\{e_i \odot e_j \mid i \le j\}$ |
| 10 | Chuyên sâu | Hạng tensor và phân tích ma trận (SVD) | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | $\operatorname{rank}(t) = \operatorname{rank}(A)$ |
| 11 | Dummit–Foote | Tích tensor của $\mathbb{Z}$-module hữu hạn và $\mathbb{Q}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Berkeley | Điều kiện để một tensor là tensor thuần (pure tensor) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Dummit–Foote | Mở rộng vô hướng $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \cong \mathbb{C} \times \mathbb{C}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Prasolov / IMC | Vết và định thức của tích Kronecker $A \otimes B$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Fulton–Harris | Hàm tử tích tensor chỉ khớp phải (không khớp trái) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Cơ sở của Tích Tensor (`bai giang dai so - KTQD.pdf`)
**Đề bài**: Cho $V = \mathbb{R}^2$ có cơ sở $\{e_1, e_2\}$ và $W = \mathbb{R}^3$ có cơ sở $\{f_1, f_2, f_3\}$.
1. Viết cơ sở chính tắc của không gian $V \otimes W$.
2. Tính số chiều $\dim(V \otimes W)$.

> [!hint]- Hướng dẫn
> 1. Cơ sở của $V \otimes W$ gồm các tích tensor của các vector cơ sở thành phần:
>    $$ \mathcal{B} = \{e_i \otimes f_j \mid i \in \{1, 2\}, \ j \in \{1, 2, 3\}\} $$
>    Bao gồm 6 phần tử:
>    $$ e_1 \otimes f_1, \quad e_1 \otimes f_2, \quad e_1 \otimes f_3, \quad e_2 \otimes f_1, \quad e_2 \otimes f_2, \quad e_2 \otimes f_3 $$
> 2. Số chiều:
>    $$ \dim(V \otimes W) = \dim V \cdot \dim W = 2 \times 3 = 6 $$

### Bài 2: Ánh xạ Cảm sinh qua Tính chất Phổ dụng (Kỷ yếu 2023 ĐS Bảng A C3)
**Đề bài**: Cho $V, W$ là hai không gian vector. Chứng minh rằng tồn tại duy nhất một ánh xạ tuyến tính $\widetilde{B}: V \otimes W \to F$ sao cho $\widetilde{B}(v \otimes w) = \langle v, w \rangle$ với $\langle \cdot, \cdot \rangle$ là một tích vô hướng trên $V$.

> [!hint]- Hướng dẫn
> 1. Ánh xạ $B(v, w) = \langle v, w \rangle$ là một dạng song tuyến tính trên $V \times V$ vì tích vô hướng có tính tuyến tính theo biến thứ nhất và biến thứ hai.
> 2. Theo **Tính chất Phổ dụng của Tích Tensor**:
>    Với không gian đích là $X = F$, vì $B$ là song tuyến tính, tồn tại duy nhất ánh xạ tuyến tính $\widetilde{B}: V \otimes V \to F$ sao cho $\widetilde{B}(v \otimes w) = B(v, w) = \langle v, w \rangle$.
> 3. Ánh xạ này được gọi là **phép co vết (Trace contraction)** trên không gian tensor.

### Bài 3: Phân rã Đối xứng và Phản đối xứng (Kỷ yếu 2022 ĐS Bảng B C2)
**Đề bài**: Cho $V = \mathbb{R}^2$ có cơ sở $\{e_1, e_2\}$. Xét tensor $t = e_1 \otimes e_2 + 3 e_2 \otimes e_1 \in V \otimes V$. Phân tích $t = t_{\text{sym}} + t_{\text{alt}}$ với $t_{\text{sym}} \in \operatorname{Sym}^2(V)$ và $t_{\text{alt}} \in \wedge^2(V)$.

> [!hint]- Hướng dẫn
> 1. Tác động của toán tử hoán vị $\tau$:
>    $$ \tau(t) = \tau(e_1 \otimes e_2 + 3 e_2 \otimes e_1) = e_2 \otimes e_1 + 3 e_1 \otimes e_2 $$
> 2. Thành phần đối xứng $t_{\text{sym}} = \frac{t + \tau(t)}{2}$:
>    $$ t_{\text{sym}} = \frac{1}{2} \left[ (1 + 3) e_1 \otimes e_2 + (3 + 1) e_2 \otimes e_1 \right] = 2(e_1 \otimes e_2 + e_2 \otimes e_1) $$
> 3. Thành phần phản đối xứng $t_{\text{alt}} = \frac{t - \tau(t)}{2}$:
>    $$ t_{\text{alt}} = \frac{1}{2} \left[ (1 - 3) e_1 \otimes e_2 + (3 - 1) e_2 \otimes e_1 \right] = e_2 \otimes e_1 - e_1 \otimes e_2 = -e_1 \wedge e_2 $$
> 4. Kiểm tra:
>    $t_{\text{sym}} + t_{\text{alt}} = 2(e_1 \otimes e_2 + e_2 \otimes e_1) + (e_2 \otimes e_1 - e_1 \otimes e_2) = e_1 \otimes e_2 + 3 e_2 \otimes e_1 = t$ (đúng).

### Bài 4: Xác định Hạng Tensor (Kỷ yếu 2020 ĐS Bảng A C2)
**Đề bài**: Tìm hạng tensor của $t = e_1 \otimes f_1 + e_1 \otimes f_2 + e_2 \otimes f_1 + e_2 \otimes f_2 \in V \otimes W$.

> [!hint]- Hướng dẫn
> 1. Biến đổi đại số:
>    $$ t = e_1 \otimes (f_1 + f_2) + e_2 \otimes (f_1 + f_2) = (e_1 + e_2) \otimes (f_1 + f_2) $$
> 2. Nhận xét: Tensor $t$ được viết dưới dạng tích của duy nhất một vector $v = e_1 + e_2 \in V$ và một vector $w = f_1 + f_2 \in W$.
> 3. Vì $v \neq 0$ và $w \neq 0$, $t$ là một tensor thuần nhất khác không.
> 4. **Kết luận**: Hạng tensor $\operatorname{rank}(t) = 1$.

### Bài 5: Cơ sở và Số chiều của $\operatorname{Sym}^2(V)$ và $\wedge^2(V)$ (Kỷ yếu 2018 ĐS Bảng B C2)
**Đề bài**: Cho không gian vector $V$ có số chiều $n = 3$. Tìm số chiều và cơ sở của $\operatorname{Sym}^2(V)$ và $\wedge^2(V)$.

> [!hint]- Hướng dẫn
> 1. Cơ sở $\{e_1, e_2, e_3\}$ của $V$.
> 2. Không gian phản đối xứng $\wedge^2(V)$:
>    - Cơ sở gồm các tích nêm $e_i \wedge e_j = e_i \otimes e_j - e_j \otimes e_i$ với $1 \le i < j \le 3$:
>      $$ \{e_1 \wedge e_2, \ e_1 \wedge e_3, \ e_2 \wedge e_3\} $$
>    - Số chiều: $\dim \wedge^2(V) = \binom{3}{2} = 3$.
> 3. Không gian đối xứng $\operatorname{Sym}^2(V)$:
>    - Cơ sở gồm các tích đối xứng:
>      $$ \{e_1 \otimes e_1, \ e_2 \otimes e_2, \ e_3 \otimes e_3, \ e_1 \otimes e_2 + e_2 \otimes e_1, \ e_1 \otimes e_3 + e_3 \otimes e_1, \ e_2 \otimes e_3 + e_3 \otimes e_2\} $$
>    - Số chiều: $\dim \operatorname{Sym}^2(V) = \binom{3+1}{2} = \frac{3 \times 4}{2} = 6$.
> 4. Tổng kiểm tra: $6 + 3 = 9 = 3^2 = \dim(V \otimes V)$ (khớp hoàn toàn).

### Bài 7: Đẳng cấu Tuyến tính $V^* \otimes W \cong \operatorname{Hom}(V, W)$ (Tuyển tập OLP)
**Đề bài**: Chứng minh rằng ánh xạ $\Phi: V^* \otimes W \to \operatorname{Hom}(V, W)$ xác định bởi $\Phi(f \otimes w)(v) = f(v)w$ là một đẳng cấu tuyến tính.

> [!hint]- Hướng dẫn
> 1. Ánh xạ $B: V^* \times W \to \operatorname{Hom}(V, W)$ cho bởi $B(f, w)(v) = f(v)w$ là song tuyến tính.
>    Theo tính chất phổ dụng, tồn tại duy nhất ánh xạ tuyến tính $\Phi: V^* \otimes W \to \operatorname{Hom}(V, W)$ thỏa mãn $\Phi(f \otimes w) = B(f, w)$.
> 2. Chứng minh $\Phi$ là đơn ánh:
>    - Giả sử $\Phi(t) = 0$ với $t = \sum_{j=1}^m f_j \otimes w_j$, trong đó $\{w_1, \dots, w_m\}$ độc lập tuyến tính trong $W$.
>    - Khi đó $\Phi(t)(v) = \sum_{j=1}^m f_j(v) w_j = 0$ với mọi $v \in V$.
>    - Vì $\{w_j\}$ độc lập tuyến tính, ta phải có $f_j(v) = 0$ với mọi $j = 1, \dots, m$ và mọi $v \in V$.
>    - Suy ra $f_j = 0$ trong $V^*$ với mọi $j$, dẫn đến $t = 0$.
>    - Vậy $\ker(\Phi) = \{0\}$, tức $\Phi$ là đơn ánh.
> 3. So sánh số chiều:
>    $$ \dim(V^* \otimes W) = \dim(V^*) \cdot \dim W = n \cdot m = \dim \operatorname{Hom}(V, W) $$
> 4. Vì $\Phi$ là đơn ánh giữa hai không gian vector có cùng số chiều hữu hạn, $\Phi$ là một **đẳng cấu tuyến tính**.

### Bài 10: Hạng Tensor và Hạng Ma trận (Chuyên sâu)
**Đề bài**: Cho tensor $t = \sum_{i=1}^n \sum_{j=1}^m a_{ij} (e_i \otimes f_j) \in V \otimes W$. Gọi $A = (a_{ij}) \in M_{n \times m}(F)$ là ma trận liên kết. Chứng minh rằng hạng tensor của $t$ đúng bằng hạng ma trận của $A$: $\operatorname{rank}(t) = \operatorname{rank}(A)$.

> [!hint]- Hướng dẫn
> 1. Xét phân tích của ma trận $A$ theo các ma trận hạng 1:
>    - Giả sử $\operatorname{rank}(A) = r$.
>    - Khi đó ma trận $A$ phân tích được thành tổng của $r$ ma trận hạng 1 (ví dụ qua SVD hoặc phân rã cột độc lập):
>      $$ A = \sum_{k=1}^r x_k y_k^T $$
>      với $x_k \in F^n$ và $y_k \in F^m$.
> 2. Chuyển sang tensor:
>    $$ t = \sum_{k=1}^r \left( \sum_{i=1}^n x_{ki} e_i \right) \otimes \left( \sum_{j=1}^m y_{kj} f_j \right) = \sum_{k=1}^r v_k \otimes w_k $$
>    Điều này chứng tỏ $t$ viết được dưới dạng tổng của $r$ tensor thuần nhất, do đó:
>    $$ \operatorname{rank}(t) \le r = \operatorname{rank}(A) $$
> 3. Ngược lại, giả sử $\operatorname{rank}(t) = s$, tức là tồn tại phân tích $t = \sum_{k=1}^s u_k \otimes z_k$.
>    Khi đó ma trận tọa độ $A$ tương ứng là tổng của $s$ ma trận hạng 1:
>    $$ A = \sum_{k=1}^s [u_k] [z_k]^T $$
>    Theo bất đẳng thức cộng tính của hạng ma trận:
>    $$ \operatorname{rank}(A) \le \sum_{k=1}^s \operatorname{rank}([u_k][z_k]^T) = \sum_{k=1}^s 1 = s = \operatorname{rank}(t) $$
> 4. Kết hợp hai bất đẳng thức ngược chiều:
>    $$ \operatorname{rank}(t) = \operatorname{rank}(A) $$
>    Đẳng thức được chứng minh hoàn toàn.
>
---

## 2B. BÀI TẬP MỞ RỘNG (DUMMIT–FOOTE, BERKELEY, PRASOLOV & FULTON–HARRIS)

### Bài 11 (⭐⭐⭐ — Dummit–Foote): Tích tensor của $\mathbb{Z}$-module hữu hạn và $\mathbb{Q}$
**Đề bài**: Chứng minh các đẳng cấu $\mathbb{Z}$-module sau: (a) $\mathbb{Z}/m\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}/n\mathbb{Z} \cong \mathbb{Z}/d\mathbb{Z}$ với $d = \gcd(m, n)$; (b) $\mathbb{Q} \otimes_{\mathbb{Z}} (\mathbb{Z}/n\mathbb{Z}) = 0$.

> [!hint]- Hướng dẫn
> 1. (a) Xét song tuyến tính $\phi: \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z} \to \mathbb{Z}/d\mathbb{Z}$ định nghĩa bởi $\phi(\bar{a}, \bar{b}) = \overline{ab} \pmod d$, cảm sinh $\tilde{\phi}: \mathbb{Z}/m\mathbb{Z} \otimes \mathbb{Z}/n\mathbb{Z} \to \mathbb{Z}/d\mathbb{Z}$. Ngược lại, ánh xạ $\psi: \mathbb{Z}/d\mathbb{Z} \to \mathbb{Z}/m\mathbb{Z} \otimes \mathbb{Z}/n\mathbb{Z}$, $\psi(\bar{k}) = \bar{k} \otimes \bar{1}$ định nghĩa tốt vì $d = um + vn \implies d(\bar{1} \otimes \bar{1}) = u(\bar{m}\otimes \bar{1}) + v(\bar{1} \otimes \bar{n}) = 0$. Dễ thấy $\tilde{\phi}$ và $\psi$ là nghịch đảo của nhau.
> 2. (b) Với mọi $q \in \mathbb{Q}$ và $\bar{a} \in \mathbb{Z}/n\mathbb{Z}$, viết $q \otimes \bar{a} = \left(n \cdot \frac{q}{n}\right) \otimes \bar{a} = \frac{q}{n} \otimes \overline{na} = \frac{q}{n} \otimes \bar{0} = 0$.

### Bài 12 (⭐⭐⭐ — Berkeley): Điều kiện để một tensor là tensor thuần (pure tensor)
**Đề bài**: Trong $V \otimes W$ với $V = W = \mathbb{R}^2$ (cơ sở $\{e_1, e_2\}$), chứng minh $t = e_1 \otimes e_1 + e_2 \otimes e_2$ không thể biểu diễn dưới dạng $u \otimes v$. Tổng quát, tìm điều kiện trên $a, b, c, d \in \mathbb{R}$ để $a(e_1\otimes e_1) + b(e_1\otimes e_2) + c(e_2\otimes e_1) + d(e_2\otimes e_2)$ là tensor thuần.

> [!hint]- Hướng dẫn
> 1. Viết $u = x_1 e_1 + x_2 e_2$ và $v = y_1 e_1 + y_2 e_2$. Khi đó $u \otimes v = x_1 y_1 (e_1\otimes e_1) + x_1 y_2 (e_1\otimes e_2) + x_2 y_1 (e_2\otimes e_1) + x_2 y_2 (e_2\otimes e_2)$.
> 2. Đồng nhất hệ số với ma trận $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} \begin{pmatrix} y_1 & y_2 \end{pmatrix}$. Điều kiện cần và đủ để $M$ phân tích được thành tích ngoài của hai vector là $\operatorname{rank}(M) \le 1 \iff ad - bc = 0$.
> 3. Với $t = e_1\otimes e_1 + e_2\otimes e_2$, ma trận hệ số là $I_2$ có $\det(I_2) = 1 \ne 0$, nên không phải tensor thuần.

### Bài 13 (⭐⭐⭐⭐ — Dummit–Foote): Mở rộng vô hướng $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \cong \mathbb{C} \times \mathbb{C}$
**Đề bài**: Chứng minh $\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \cong \mathbb{C} \times \mathbb{C}$ như các $\mathbb{R}$-đại số (từ đó thấy tích tensor của hai trường không nhất thiết là trường).

> [!hint]- Hướng dẫn
> 1. Dùng $\mathbb{C} \cong \mathbb{R}[x]/(x^2 + 1)$ và tính chất phân phối của tích tensor với vành thương:
> $$\mathbb{C} \otimes_{\mathbb{R}} \mathbb{C} \cong \mathbb{C} \otimes_{\mathbb{R}} \mathbb{R}[x]/(x^2+1) \cong \mathbb{C}[x]/(x^2+1).$$
> 2. Trên $\mathbb{C}$, $x^2 + 1 = (x - i)(x + i)$ phân tích thành hai nhân tử nguyên tố cùng nhau. Theo Định lý số dư Trung Hoa (CRT):
> $$\mathbb{C}[x]/(x^2+1) \cong \mathbb{C}[x]/(x-i) \times \mathbb{C}[x]/(x+i) \cong \mathbb{C} \times \mathbb{C}.$$
> 3. Tường minh: đồng cấu $z \otimes w \mapsto (zw, z\bar{w})$ là một đẳng cấu $\mathbb{R}$-đại số (chỉ ra phần tử lũy đẳng $e = \frac{1}{2}(1\otimes 1 - i\otimes i)$ thỏa $e^2 = e$).

### Bài 14 (⭐⭐⭐⭐ — Prasolov / IMC): Vết và định thức của tích Kronecker $A \otimes B$
**Đề bài**: Cho $A \in M_m(\mathbb{C})$ và $B \in M_n(\mathbb{C})$. Chứng minh: (a) $\operatorname{tr}(A \otimes B) = \operatorname{tr}(A)\operatorname{tr}(B)$; (b) $\det(A \otimes B) = (\det A)^n (\det B)^m$.

> [!hint]- Hướng dẫn
> 1. (a) Các phần tử đường chéo của $A \otimes B$ là $a_{ii} b_{jj}$ ($1 \le i \le m, 1 \le j \le n$), nên $\operatorname{tr}(A \otimes B) = \sum_{i,j} a_{ii} b_{jj} = \left(\sum_i a_{ii}\right)\left(\sum_j b_{jj}\right) = \operatorname{tr}(A)\operatorname{tr}(B)$.
> 2. (b) Dùng tính chất $(A \otimes B) = (A \otimes I_n)(I_m \otimes B)$. Ma trận khối đường chéo $I_m \otimes B = \operatorname{diag}(B, \dots, B)$ ($m$ lần) có định thức $(\det B)^m$.
> 3. Tương tự, bằng cách hoán vị đồng thời hàng và cột, $A \otimes I_n$ đồng dạng với $I_n \otimes A$, nên $\det(A \otimes I_n) = (\det A)^n$. Nhân lại thu được $\det(A \otimes B) = (\det A)^n (\det B)^m$. (Hoặc dùng tam giác hóa Schur: trị riêng của $A \otimes B$ là $\lambda_i \mu_j$).

### Bài 15 (⭐⭐⭐⭐ — Fulton–Harris): Hàm tử tích tensor chỉ khớp phải (không khớp trái)
**Đề bài**: Chứng minh hàm tử $- \otimes_{\mathbb{Z}} (\mathbb{Z}/2\mathbb{Z})$ không bảo toàn tính đơn ánh bằng cách tác động nó lên dãy khớp ngắn $0 \to \mathbb{Z} \xrightarrow{\times 2} \mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \to 0$.

> [!hint]- Hướng dẫn
> 1. Tensor hóa dãy khớp ngắn với $\mathbb{Z}/2\mathbb{Z}$ và dùng $\mathbb{Z} \otimes_{\mathbb{Z}} M \cong M$, ta thu được dãy:
> $$\mathbb{Z}/2\mathbb{Z} \xrightarrow{f \otimes \mathrm{id}} \mathbb{Z}/2\mathbb{Z} \to \mathbb{Z}/2\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}/2\mathbb{Z} \to 0.$$
> 2. Ánh xạ đầu tiên $f \otimes \mathrm{id}$ gửi $\bar{a} \mapsto \overline{2a} = \bar{0}$, tức là ánh xạ $0$ trên $\mathbb{Z}/2\mathbb{Z} \ne 0$.
> 3. Vì vậy $f \otimes \mathrm{id}$ không đơn ánh (mặc dù phép nhân $2: \mathbb{Z} \to \mathbb{Z}$ là đơn ánh). Hiện tượng này là động lực định nghĩa hàm tử dẫn xuất $\operatorname{Tor}_1^{\mathbb{Z}}$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Tìm cơ sở và tọa độ tensor** | Cơ sở $\{e_i \otimes f_j\}$ | Lập ma trận tọa độ $A = (a_{ij})$ |
| **Kiểm tra tensor thuần nhất** | Tiêu chuẩn $\operatorname{rank}(A) = 1$ | Kiểm tra tỷ lệ giữa các dòng/cột của ma trận tọa độ |
| **Tách đối xứng / phản đối xứng** | Công thức $\frac{t \pm \tau(t)}{2}$ | Áp dụng toán tử lật $\tau(e_i \otimes e_j) = e_j \otimes e_i$ |
| **Đẳng cấu tự nhiên** | Ánh xạ song tuyến tính cảm sinh | Dùng Universal Property để chứng minh sự tồn tại ánh xạ |
| **Tích Kronecker ma trận** | Phổ và vết tích Kronecker | Dùng $(A \otimes B)(C \otimes D) = (AC) \otimes (BD)$ |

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
| 1 | Nhầm tích tensor với tích Descartes | Cộng số chiều thay vì nhân | $\dim(V \otimes W) = \dim V \cdot \dim W$, KHÔNG PHẢI $\dim V + \dim W$ |
| 2 | Viết $v \otimes w = w \otimes v$ | Tưởng tích tensor có tính giao hoán | Tensor không giao hoán, chỉ đối xứng khi thuộc $\operatorname{Sym}^2(V)$ |
| 3 | Sai công thức phân rã đối xứng / phản đối xứng | Quên chia 2 | $t_{\text{sym}} = \frac{t + \tau(t)}{2}, \ t_{\text{alt}} = \frac{t - \tau(t)}{2}$ |
| 4 | Cho rằng mọi tensor đều có dạng $v \otimes w$ | Quên rằng phần lớn tensor là tổng nhiều tensor thuần nhất | Kiểm tra hạng ma trận; chỉ khi $\operatorname{rank}=1$ mới là $v \otimes w$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $V$ là không gian vector hữu hạn chiều trên trường $\mathbb{R}$.
> 1. Chứng minh rằng ánh xạ tuyến tính $\tau: V \otimes V \to V \otimes V$ thỏa mãn $\tau(v \otimes w) = w \otimes v$ là một tự đẳng cấu thỏa mãn $\tau^2 = \operatorname{id}$.
> 2. Chứng minh rằng $V \otimes V = \operatorname{Sym}^2(V) \oplus \wedge^2(V)$ trong đó $\operatorname{Sym}^2(V) = \ker(\tau - \operatorname{id})$ và $\wedge^2(V) = \ker(\tau + \operatorname{id})$.
> 
> **Lời giải**:
> 1. **Xây dựng toán tử $\tau$**:
>    - Xét ánh xạ song tuyến tính $B: V \times V \to V \otimes V$ xác định bởi $B(v, w) = w \otimes v$.
>    - Dễ dàng kiểm tra $B$ có tính tuyến tính theo cả hai biến $v$ và $w$.
>    - Theo **Tính chất Phổ dụng của Tích Tensor**, tồn tại duy nhất một ánh xạ tuyến tính $\tau: V \otimes V \to V \otimes V$ thỏa mãn:
>      $$ \tau(v \otimes w) = w \otimes v \quad (\forall v, w \in V) $$
>    - Tác động $\tau$ hai lần lên một tensor thuần nhất:
>      $$ \tau^2(v \otimes w) = \tau(w \otimes v) = v \otimes w = \operatorname{id}(v \otimes w) $$
>    - Vì các tensor thuần nhất sinh ra toàn bộ không gian $V \otimes V$, ta suy ra:
>      $$ \tau^2 = \operatorname{id}_{V \otimes V} $$
>    - Do đó $\tau$ là một phép đối hợp khả nghịch với $\tau^{-1} = \tau$.
> 
> 2. **Chứng minh phân rã tổng trực tiếp**:
>    - Đa thức $P(x) = x^2 - 1 = (x - 1)(x + 1)$ triệt tiêu toán tử $\tau$: $P(\tau) = \tau^2 - \operatorname{id} = 0$.
>    - Vì hai nhân tử $x - 1$ và $x + 1$ là nguyên tố cùng nhau trong $\mathbb{R}[x]$, theo **Định lý Phân rã Hạch**:
>      $$ V \otimes V = \ker(\tau - \operatorname{id}) \oplus \ker(\tau + \operatorname{id}) $$
>    - Theo định nghĩa:
>      - $\ker(\tau - \operatorname{id}) = \{t \in V \otimes V \mid \tau(t) = t\} = \operatorname{Sym}^2(V)$.
>      - $\ker(\tau + \operatorname{id}) = \{t \in V \otimes V \mid \tau(t) = -t\} = \wedge^2(V)$.
>    - Phân tích tường minh của mọi tensor $t \in V \otimes V$:
>      $$ t = \frac{t + \tau(t)}{2} + \frac{t - \tau(t)}{2} $$
>      trong đó:
>      - $\tau\left(\frac{t + \tau(t)}{2}\right) = \frac{\tau(t) + \tau^2(t)}{2} = \frac{\tau(t) + t}{2} = \frac{t + \tau(t)}{2} \implies \frac{t + \tau(t)}{2} \in \operatorname{Sym}^2(V)$.
>      - $\tau\left(\frac{t - \tau(t)}{2}\right) = \frac{\tau(t) - \tau^2(t)}{2} = \frac{\tau(t) - t}{2} = -\frac{t - \tau(t)}{2} \implies \frac{t - \tau(t)}{2} \in \wedge^2(V)$.
> 3. **Kết luận**:
>    $$ V \otimes V = \operatorname{Sym}^2(V) \oplus \wedge^2(V) $$
>    Phân rã là duy nhất và được chứng minh trọn vẹn.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Tensor-Product]]
- **Chuyên đề Biểu diễn Nhóm**: [[Pattern-DS-Group-Representation]]
- **Chuyên đề Lý thuyết Module**: [[Pattern-DS-Module-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#2️⃣ KHÔNG GIAN VECTOR & BIẾN ĐỔI TUYẾN TÍNH (Nâng cao - Cốt lõi)]]
- **INDEX Master**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]
