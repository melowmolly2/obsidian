---
title: "[Pattern] Ma Trận Đặc Biệt, Vết & Phương Trình Ma Trận - Lũy Linh, Lũy Đẳng, Đối Hợp, Giao Hoán Tử & X^2=A"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern] Ma trận đặc biệt và phương trình ma trận"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Special-Matrices-Equations]]"
  - "[[Pattern-DS-Jordan-Form]]"
  - "[[Pattern-DS-Matrix-Power]]"
  - "[[Pattern-DS-Rank-Inequalities]]"
priority: core
study_status: todo
---

# 📐 MA TRẬN ĐẶC BIỆT, VẾT & PHƯƠNG TRÌNH MA TRẬN

> **Mục đích**: Làm chủ nhóm bài **xuất hiện gần như mọi năm trong đề OLP Đại số Toàn quốc**: phân loại và khai thác tính chất của **ma trận lũy linh ($A^k = 0$), lũy đẳng ($A^2 = A$), đối hợp ($A^2 = I$), phản đối xứng ($A^T = -A$)**; kỹ thuật **vết và giao hoán tử** ($\operatorname{tr}(AB - BA) = 0$, $AB - BA = B$); chứng minh **$\det(I + A^2) \ge 0$**; và giải / chứng minh vô nghiệm **phương trình ma trận** ($X^2 = A$, $\sin X = B$, $AX = XB$, $AX + XB = C$).

---

## 1. NHẬN DẠNG (TỪ KHÓA & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: $A^k = 0$ (lũy linh / nilpotent), $A^2 = A$ (lũy đẳng / idempotent), $A^2 = I$ (đối hợp / involutory), $A^T = -A$ (phản đối xứng), $AB - BA = \dots$ (giao hoán tử / commutator), $\operatorname{tr}(A^k) = 0$, $\det(I + A^2) \ge 0$, "tồn tại hay không ma trận $X$ sao cho $X^2 = A$ / $\sin X = B$ / $AX - XA = I$".
- **Dạng toán OLP thường gặp**:
  - Chứng minh $I \pm A$ khả nghịch, $\det(I + A) = 1$, $\operatorname{rank}(A) = \operatorname{rank}(A + A^2 + \dots + A^m)$ khi $A$ lũy linh
  - Liên hệ $\operatorname{rank}(A) = \operatorname{tr}(A)$ khi $A^2 = A$; tách không gian $\mathbb{F}^n = \ker A \oplus \operatorname{Im} A$
  - Dùng vết chứng minh vô nghiệm: $AB - BA = I$, hoặc chứng minh $B$ lũy linh từ $AB - BA = B$
  - Chứng minh bất đẳng thức định thức trên $\mathbb{R}$ bằng cách chuyển sang $\mathbb{C}$: $\det(I + A^2) = |\det(I + iA)|^2 \ge 0$
  - Xét sự tồn tại nghiệm của phương trình $X^2 = A$, $f(X) = B$ thông qua dạng Jordan của $X$ (đặc biệt $2 \times 2$)

---


> [!info] Minh họa trực quan
> ![[viz_olp_gershgorin_disks.png]]
> *Minh họa định lý đĩa Geršgorin: mọi trị riêng đều nằm trong hợp các đĩa tâm $a_{ii}$*

## 2. BẢNG TRA CỨU CÁC LỚP MA TRẬN ĐẶC BIỆT

| Lớp ma trận | Định nghĩa | Giá trị riêng & Chéo hóa | Tính chất "ăn điểm" OLP |
|---|---|---|---|
| **Lũy linh (Nilpotent)** | $A^k = 0$ ($k$ nhỏ nhất $\le n$) | Mọi $\lambda = 0$; chỉ chéo hóa được nếu $A = 0$ | $\det A = 0$, $\operatorname{tr}(A^m) = 0$; $I \pm A$ khả nghịch với $(I - A)^{-1} = \sum_{j=0}^{k-1} A^j$; $\det(I + A) = 1$; nếu $AB=BA$ và $A, B$ lũy linh thì $A + B$ lũy linh |
| **Lũy đẳng (Idempotent)** | $A^2 = A$ | $\lambda \in \{0, 1\}$; **luôn chéo hóa được** | $\operatorname{rank}(A) = \operatorname{tr}(A)$; $\operatorname{rank}(A) + \operatorname{rank}(I - A) = n$; $\mathbb{F}^n = \ker A \oplus \operatorname{Im} A$ |
| **Đối hợp (Involutory)** | $A^2 = I$ | $\lambda \in \{-1, 1\}$; **luôn chéo hóa được** (trên $\text{char} \ne 2$) | $A^{-1} = A$; $\det A = \pm 1$; $P = \frac{I + A}{2}$ là ma trận lũy đẳng; $\operatorname{tr}(A) \equiv n \pmod 2$ |
| **Phản đối xứng (Skew-sym)** | $A^T = -A$ ($A \in M_n(\mathbb{R})$) | Mọi $\lambda$ thuần ảo $i\omega$ (đi theo cặp $\pm i\omega$) | $n$ lẻ $\implies \det A = 0$; $n$ chẵn $\implies \det A \ge 0$ (là bình phương của Pfaffian); $\det(I + A) \ge 1$ |
| **Lũy linh đơn (Unipotent)** | $(A - I)^k = 0$ | Mọi $\lambda = 1$ | $\det A = 1$; $A$ khả nghịch; tích hai ma trận lũy linh đơn giao hoán vẫn lũy linh đơn |
| **Hạng 1 (Rank-1)** | $A = u v^T$ ($u, v \ne 0$) | $0$ (bội $n-1$) và $\operatorname{tr}(A) = v^T u$ | $A^2 = (\operatorname{tr} A) A \implies A^k = (\operatorname{tr} A)^{k-1} A$; $\det(I + A) = 1 + \operatorname{tr}(A)$ |

---

## 3. KỸ THUẬT VẾT (TRACE), GIAO HOÁN TỬ & BĐT ĐỊNH THỨC

### 3.1. Bộ Công Cụ Vết & Giao Hoán Tử
> [!theorem] **Tính chất cốt lõi của vết**
> 1. **Tính tuyến tính & hoán vị vòng**: $\operatorname{tr}(AB) = \operatorname{tr}(BA)$, tổng quát $\operatorname{tr}(ABC) = \operatorname{tr}(BCA) = \operatorname{tr}(CAB)$ *(nhưng $\operatorname{tr}(ABC)$ nói chung $\ne \operatorname{tr}(ACB)$!)*.
> 2. **Vết của giao hoán tử**: $\operatorname{tr}(AB - BA) = 0$.
>    - *Hệ quả tức thì*: Không tồn tại $A, B \in M_n(\mathbb{C})$ sao cho $AB - BA = I_n$ (vì $\operatorname{tr}(I_n) = n \ne 0$).
>    - **Định lý Shoda / Albert–Muckenhoupt**: $M \in M_n(\mathbb{C})$ viết được dưới dạng $AB - BA \iff \operatorname{tr}(M) = 0$.
> 3. **Tiêu chuẩn lũy linh qua vết (trên $\mathbb{C}$ hoặc $\mathbb{R}$)**:
>    $$ \operatorname{tr}(A^k) = 0 \quad (\forall k = 1, 2, \dots, n) \iff A \text{ lũy linh } (A^n = 0). $$
>    *(Chứng minh: dùng hệ Vandermonde / công thức Newton cho các giá trị riêng phân biệt $\lambda_1, \dots, \lambda_r$ khác $0$ với bội $m_i > 0$ dẫn tới mâu thuẫn.)*
> 4. **Kỹ thuật $AB - BA = B$**:
>    - Bằng quy nạp: $A B^k - B^k A = k B^k$ với mọi $k \ge 1$.
>    - Lấy vết hai vế: $k \operatorname{tr}(B^k) = \operatorname{tr}(A B^k - B^k A) = 0 \implies \operatorname{tr}(B^k) = 0 \ (\forall k \ge 1) \implies B$ **lũy linh**!

### 3.2. Thủ Thuật Số Phức Cho Bất Đẳng Thức Định Thức Thực

> [!tip] **Kỹ thuật "Phân tích qua $\mathbb{C}$" cho $\det \ge 0$**
> Khi đề cho ma trận **thực** $A, B \in M_n(\mathbb{R})$ và bắt chứng minh định thức không âm:
> - **Mẫu 1**: $\det(I + A^2) = \det\big((I + iA)(I - iA)\big) = \det(I + iA)\,\overline{\det(I + iA)} = |\det(I + iA)|^2 \ge 0$.
> - **Mẫu 2**: Nếu $AB = BA$ với $A, B \in M_n(\mathbb{R})$:
>   $$ \det(A^2 + B^2) = \det\big((A + iB)(A - iB)\big) = |\det(A + iB)|^2 \ge 0. $$
>   *(Nếu $AB \ne BA$, kết luận có thể SAI! Phải kiểm tra tính giao hoán trước khi phân tích nhân tử.)*
> - **Mẫu 3**: Nếu $A \in M_n(\mathbb{R})$ thỏa $A^2 = -I_n \implies (\det A)^2 = (-1)^n \implies n$ phải **chẵn**.

---

## 4. PHƯƠNG TRÌNH MA TRẬN KINH ĐIỂN TRONG OLP

### 4.1. Phương Trình $X^2 = A$ (Căn Bậc Hai Ma Trận) & $f(X) = B$
- **Công cụ số 1 (Đa thức đặc trưng & Hạng)**:
  - Nếu $X^2 = J_2(0) = \begin{pmatrix}0 & 1\\ 0 & 0\end{pmatrix}$: vì $X^4 = 0$ nên $X$ lũy linh cấp $2 \times 2 \implies X^2 = 0$ (theo Cayley-Hamilton, $\chi_X(\lambda) = \lambda^2 \implies X^2 = 0$), mâu thuẫn với $X^2 = J_2(0) \ne 0$! Vậy **vô nghiệm** trên $\mathbb{C}$.
  - Nếu $A = J_2(\lambda) = \begin{pmatrix}\lambda & 1\\ 0 & \lambda\end{pmatrix}$ với $\lambda \ne 0$: chọn $\mu \in \mathbb{C}$ sao cho $\mu^2 = \lambda$, thử dạng tam giác trên $X = \begin{pmatrix}\mu & t\\ 0 & \mu\end{pmatrix} \implies X^2 = \begin{pmatrix}\mu^2 & 2\mu t\\ 0 & \mu^2\end{pmatrix} \implies t = \frac{1}{2\mu}$ (**luôn có nghiệm!**).
- **Công cụ số 2 (Dạng Jordan cho $f(X) = B$, ví dụ OLP 2023 A.4: $\sin X = \begin{pmatrix}1 & 2023\\ 0 & 1\end{pmatrix}$)**:
  - Đưa $X$ cấp $2 \times 2$ về dạng Jordan $C^{-1} X C = J$:
    - Nếu $J = \operatorname{diag}(\lambda_1, \lambda_2) \implies f(X)$ chéo hóa được, nhưng $\begin{pmatrix}1 & 2023\\ 0 & 1\end{pmatrix}$ không chéo hóa được (loại!).
    - Nếu $J = \begin{pmatrix}\lambda & 1\\ 0 & \lambda\end{pmatrix} \implies C^{-1} f(X) C = \begin{pmatrix}f(\lambda) & f'(\lambda)\\ 0 & f(\lambda)\end{pmatrix}$.
    - Đối chiếu với $\sin X = \begin{pmatrix}1 & 2023\\ 0 & 1\end{pmatrix}$: bắt buộc $\sin \lambda = 1 \implies \cos \lambda = 0 \implies C^{-1} \sin X C = I_2 \implies \sin X = I_2$, mâu thuẫn với $2023 \ne 0$!

### 4.2. Phương Trình Sylvester $AX - XB = C$ & Giao Hoán $AX = XA$
- **Toán tử tuyến tính** $T(X) = AX - XB$ trên $M_{m \times n}(\mathbb{C})$ có các giá trị riêng đúng bằng $\lambda_i(A) - \mu_j(B)$.
- **Hệ quả Sylvester**: Phương trình $AX - XB = C$ có nghiệm duy nhất với mọi $C$ $\iff$ $A$ và $B$ **không có giá trị riêng chung** ($\sigma(A) \cap \sigma(B) = \emptyset$).
  - Đặc biệt: Nếu $\sigma(A) \cap \sigma(B) = \emptyset$ và $AX = XB$ thì $X = 0$.
- **Chiều không gian giao hoán (Centralizer)** $C(A) = \{X : AX = XA\}$: luôn có $\dim C(A) \ge n$, và $\dim C(A) = n \iff$ đa thức tối tiểu của $A$ trùng đa thức đặc trưng (mỗi giá trị riêng chỉ có đúng 1 khối Jordan).

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP

> [!warning] **Lỗi sai kinh điển khi xử lý ma trận**
> - ❌ **Nhân phân phối sai khi $A, B$ không giao hoán**: $(A + B)^2 = A^2 + AB + BA + B^2$ (KHÔNG phải $A^2 + 2AB + B^2$); $A^2 + B^2 = (A + iB)(A - iB)$ chỉ đúng khi $AB = BA$!
> - ❌ **Tưởng tổng hai ma trận lũy linh luôn lũy linh**: Phản ví dụ $A = \begin{pmatrix}0 & 1\\ 0 & 0\end{pmatrix}, B = \begin{pmatrix}0 & 0\\ 1 & 0\end{pmatrix} \implies A + B = \begin{pmatrix}0 & 1\\ 1 & 0\end{pmatrix}$ khả nghịch! Phải có giả thiết $AB = BA$.
> - ❌ **Nhầm $\operatorname{tr}(AB) = \operatorname{tr}(A)\operatorname{tr}(B)$**: Sai! Chỉ có $\det(AB) = \det(A)\det(B)$ và $\operatorname{tr}(AB) = \operatorname{tr}(BA)$.
> - ❌ **Nghĩ $A^2 = A$ luôn suy ra $A = 0$ hoặc $A = I$**: Sai vì ma trận không phải miền nguyên! Ví dụ $A = \operatorname{diag}(1, 0)$.

---

## 6. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Special-Matrices-Equations]]
- **Dạng Jordan & Đa thức tối tiểu**: [[Pattern-DS-Jordan-Form]]
- **Lũy thừa ma trận**: [[Pattern-DS-Matrix-Power]]
- **Bất đẳng thức hạng**: [[Pattern-DS-Rank-Inequalities]]
- **Tài liệu bài giảng**: [[tai lieu dai so]], [[BT khong gian vector]]
- **MOC Đại số**: [[02-MOC-Dai-So]]
- **INDEX Master**: [[INDEX-Patterns]]
