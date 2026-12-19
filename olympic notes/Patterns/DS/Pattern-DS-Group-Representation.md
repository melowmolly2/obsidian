---
title: "[Pattern] Biểu diễn Nhóm - Đặc trưng, Hệ thức Trực giao, Định lý Maschke & Burnside"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/nhom
aliases:
  - "[Pattern] Biểu diễn nhóm"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Group-Representation]]"
  - "[[Pattern-DS-Module-Theory]]"
  - "[[Pattern-DS-Tensor-Product]]"
priority: advanced
study_status: todo
---

# 📐 BIỂU DIỄN NHÓM (GROUP REPRESENTATION) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững lý thuyết biểu diễn nhóm hữu hạn trên trường số phức $\mathbb{C}$, Định lý Maschke về tính hoàn toàn khả quy, Bổ đề Schur, Lý thuyết đặc trưng (Character Theory), Hệ thức trực giao hàng và cột, Bảng đặc trưng (Character Table), Tích tensor và lũy thừa đối xứng/phản đối xứng, Biểu diễn cảm sinh (Induced Representation) và Định lý tương hỗ Frobenius, và Định lý Burnside về tính giải được của nhóm cấp $p^a q^b$. Pattern **đỉnh cao, xuất hiện trong các bài toán đại số trừu tượng nâng cao kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2019, 2018, DS 2026 Tuần 4-5).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Biểu diễn nhóm ($\rho: G \to GL(V)$), không gian biểu diễn ($V$), biểu diễn ma trận, không gian con bất biến ($W \le V$), biểu diễn con, biểu diễn bất khả quy (Irreducible representation / Irrep), định lý Maschke, bổ đề Schur, đặc trưng của biểu diễn ($\chi_\rho(g) = \operatorname{tr}(\rho(g))$), hàm lớp (Class function), lớp liên hợp (Conjugacy class - $C_1, \dots, C_k$), hệ thức trực giao hàng và cột (Orthogonality relations), tích vô hướng đặc trưng ($\langle \chi, \psi \rangle$), bảng đặc trưng (Character Table), biểu diễn chính quy (Regular representation - $\rho_{reg}$), tích tensor của biểu diễn ($\rho \otimes \sigma$), lũy thừa đối xứng $\operatorname{Sym}^2(\rho)$ và phản đối xứng $\wedge^2(\rho)$, biểu diễn cảm sinh ($\operatorname{Ind}_H^G \psi$), thu hẹp biểu diễn ($\operatorname{Res}_H^G \chi$), định lý tương hỗ Frobenius (Frobenius Reciprocity), định lý Burnside $p^a q^b$.
- **Dạng toán OLP thường gặp**:
  - Xây dựng bảng đặc trưng hoàn chỉnh của các nhóm hữu hạn quen thuộc ($S_3, S_4, A_4, D_{2n}, Q_8$)
  - Sử dụng hệ thức trực giao để tìm các đặc trưng bất khả quy còn thiếu
  - Kiểm tra tính bất khả quy của một biểu diễn cho trước thông qua điều kiện $\langle \chi, \chi \rangle = 1$
  - Phân rã một biểu diễn khả quy thành tổng trực tiếp các biểu diễn bất khả quy
  - Phân rã tích tensor của hai biểu diễn bất khả quy: $\chi_V \otimes \chi_W$
  - Tính đặc trưng cảm sinh $\operatorname{Ind}_H^G \psi$ và áp dụng Định lý tương hỗ Frobenius
  - Ứng dụng lý thuyết đặc trưng chứng minh tính giải được hoặc tính giao hoán của nhóm

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Biểu diễn Nhóm và Định lý Maschke
Cho $G$ là một nhóm hữu hạn và $V$ là không gian vector hữu hạn chiều trên trường số phức $\mathbb{C}$.
> **Định nghĩa**: Một **biểu diễn tuyến tính** của nhóm $G$ trên $V$ là một đồng cấu nhóm:
> $$ \rho: G \to GL(V) $$
> Số chiều của $V$, ký hiệu $d_\rho = \dim V$, được gọi là **bậc (degree)** của biểu diễn.
> - **Không gian con bất biến**: Không gian con $W \subseteq V$ được gọi là $G$-bất biến nếu $\rho(g)(w) \in W$ với mọi $g \in G, w \in W$.
> - **Biểu diễn bất khả quy**: Biểu diễn $V$ được gọi là **bất khả quy (irreducible)** nếu $V \neq \{0\}$ và $V$ không có không gian con bất biến nào khác ngoài $\{0\}$ và chính nó.

> [!theorem] **Định lý Maschke**
> Cho $G$ là nhóm hữu hạn và $V$ là một biểu diễn của $G$ trên trường $\mathbb{C}$ (hoặc trường bất kỳ có đặc số không chia hết cấp $|G|$).
> Nếu $W$ là một không gian con $G$-bất biến của $V$, thì luôn tồn tại một không gian con $G$-bất biến $W'$ sao cho:
> $$ V = W \oplus W' $$
> *Hệ quả (Tính hoàn toàn khả quy)*: Mọi biểu diễn hữu hạn chiều của nhóm hữu hạn trên $\mathbb{C}$ đều phân rã được thành tổng trực tiếp của các biểu diễn bất khả quy:
> $$ V \cong V_1^{\oplus m_1} \oplus V_2^{\oplus m_2} \oplus \dots \oplus V_k^{\oplus m_k} $$

### 2.2. Bổ đề Schur (Schur's Lemma)
Cho hai biểu diễn bất khả quy $(\rho, V)$ và $(\sigma, W)$ của nhóm $G$ trên $\mathbb{C}$.
> [!theorem] **Bổ đề Schur**
> Xét ánh xạ tuyến tính $T: V \to W$ giao hoán với tác động của $G$, tức là $T \circ \rho(g) = \sigma(g) \circ T$ với mọi $g \in G$ (gọi là đồng cấu $G$-tuyến tính, ký hiệu $T \in \operatorname{Hom}_G(V, W)$).
> 1. Nếu $V$ và $W$ không tương đương ($V \not\cong W$), thì $T = 0$, tức $\operatorname{Hom}_G(V, W) = \{0\}$.
> 2. Nếu $V = W$, thì $T$ là một phép vị tự: $T = \lambda \operatorname{id}_V$ với $\lambda \in \mathbb{C}$, tức $\operatorname{Hom}_G(V, V) \cong \mathbb{C}$.

### 2.3. Đặc trưng của Biểu diễn (Character)
Cho biểu diễn $\rho: G \to GL(V)$ trên $\mathbb{C}$.
> **Định nghĩa**: **Đặc trưng** của biểu diễn $\rho$ là ánh xạ $\chi_\rho: G \to \mathbb{C}$ xác định bởi:
> $$ \chi_\rho(g) = \operatorname{tr}(\rho(g)) \quad (\forall g \in G) $$

> [!important] **Các Tính chất Cơ bản của Đặc trưng**
> 1. **Bậc của biểu diễn**: $\chi(1) = \operatorname{tr}(I_V) = \dim V = d_\rho$.
> 2. **Hàm lớp (Class function)**: Với mọi $g, h \in G$, do tính chất vết $\operatorname{tr}(AB) = \operatorname{tr}(BA)$:
>    $$ \chi(h g h^{-1}) = \operatorname{tr}(\rho(h)\rho(g)\rho(h)^{-1}) = \operatorname{tr}(\rho(g)) = \chi(g) $$
>    Đặc trưng nhận giá trị **không đổi trên mỗi lớp liên hợp** của $G$.
> 3. **Giá trị trên phần tử nghịch đảo**: Vì $\rho(g)$ chéo hóa được và có các giá trị riêng là các căn của đơn vị (môđun bằng 1):
>    $$ \chi(g^{-1}) = \overline{\chi(g)} $$
> 4. **Tổng trực tiếp và Tích tensor**:
>    $$ \chi_{V \oplus W}(g) = \chi_V(g) + \chi_W(g), \qquad \chi_{V \otimes W}(g) = \chi_V(g) \cdot \chi_W(g) $$
> 5. **Biểu diễn đối ngẫu**: $\chi_{V^*}(g) = \overline{\chi_V(g)}$.
> 6. **Lũy thừa đối xứng và phản đối xứng**:
>    $$ \chi_{\operatorname{Sym}^2(V)}(g) = \frac{1}{2} \left[ \chi_V(g)^2 + \chi_V(g^2) \right] $$
>    $$ \chi_{\wedge^2(V)}(g) = \frac{1}{2} \left[ \chi_V(g)^2 - \chi_V(g^2) \right] $$

### 2.4. Tích Vô hướng và Các Hệ thức Trực giao
Trên không gian các hàm lớp $\mathcal{C}(G) = \{f: G \to \mathbb{C} \mid f(hgh^{-1}) = f(g)\}$, ta trang bị tích vô hướng Hermite:
$$ \langle \phi, \psi \rangle_G = \frac{1}{|G|} \sum_{g \in G} \phi(g) \overline{\psi(g)} = \frac{1}{|G|} \sum_{j=1}^k |C_j| \phi(g_j) \overline{\psi(g_j)} $$
trong đó $C_1, \dots, C_k$ là các lớp liên hợp của $G$, và $g_j \in C_j$ là phần tử đại diện.

> [!theorem] **Hệ thức Trực giao Hàng (First Orthogonality Relation)**
> Các đặc trưng bất khả quy $\chi_1, \chi_2, \dots, \chi_k$ tạo thành một **hệ trực chuẩn** đối với tích vô hướng:
> $$ \langle \chi_i, \chi_j \rangle_G = \frac{1}{|G|} \sum_{g \in G} \chi_i(g) \overline{\chi_j(g)} = \delta_{ij} = \begin{cases} 1 & \text{nếu } i = j \\ 0 & \text{nếu } i \neq j \end{cases} $$

> [!theorem] **Hệ thức Trực giao Cột (Second Orthogonality Relation)**
> Lấy hai phần tử $g, h \in G$:
> $$ \sum_{i=1}^k \chi_i(g) \overline{\chi_i(h)} = \begin{cases} |C_G(g)| = \frac{|G|}{|C(g)|} & \text{nếu } g \text{ liên hợp với } h \\ 0 & \text{nếu } g \text{ không liên hợp với } h \end{cases} $$
> trong đó $C_G(g) = \{x \in G \mid xg = gx\}$ là nhóm định tâm của $g$.

> [!important] **Tiêu chuẩn Bất khả quy và Bội số Phân rã**
> Cho một biểu diễn $V$ có đặc trưng $\chi$:
> 1. Biểu diễn $V$ là **bất khả quy** khi và chỉ khi:
>    $$ \langle \chi, \chi \rangle_G = 1 $$
> 2. Nếu $V \cong \bigoplus_{i=1}^k m_i V_i$ với $V_i$ là các biểu diễn bất khả quy, thì bội số $m_i$ được tính bằng:
>    $$ m_i = \langle \chi, \chi_i \rangle_G $$
> 3. Chuẩn của đặc trưng biểu thị tổng bình phương các bội số: $\langle \chi, \chi \rangle_G = \sum_{i=1}^k m_i^2$.

### 2.5. Bảng Đặc trưng (Character Table) và Các Định lý Số học
Bảng đặc trưng là bảng vuông kích thước $k \times k$, trong đó:
- Các cột tương ứng với các lớp liên hợp $C_1, \dots, C_k$ (kèm kích thước $|C_j|$).
- Các hàng tương ứng với các đặc trưng bất khả quy $\chi_1, \dots, \chi_k$.

> [!theorem] **Các Tính chất Cốt lõi của Bảng Đặc trưng**
> 1. **Số lượng**: Số lượng biểu diễn bất khả quy (không tương đương) đúng bằng **số lượng lớp liên hợp** của nhóm $G$.
> 2. **Tổng bình phương các bậc**:
>    $$ \sum_{i=1}^k d_i^2 = \sum_{i=1}^k (\chi_i(1))^2 = |G| $$
> 3. **Bậc là ước của cấp nhóm**: Với mọi biểu diễn bất khả quy $\chi_i$, bậc $d_i$ là **ước của cấp nhóm** $|G|$, và thậm chí $d_i \mid [G : Z(G)]$ (trong đó $Z(G)$ là tâm của nhóm).
> 4. **Biểu diễn 1 chiều (Đặc trưng tuyến tính)**:
>    - Số lượng đặc trưng 1 chiều đúng bằng cấp của nhóm Abel hóa: $|G / G'|$, trong đó $G' = [G, G]$ là nhóm dẫn xuất của $G$.
>    - Nhóm $G$ là nhóm Abel $\iff$ Mọi biểu diễn bất khả quy đều có bậc 1 ($d_i = 1, \forall i$) $\iff$ Có đúng $|G|$ biểu diễn bất khả quy.

### 2.6. Biểu diễn Cảm sinh và Định lý Tương hỗ Frobenius
Cho $H \le G$ là một nhóm con.
- **Biểu diễn thu hẹp**: Cho biểu diễn $V$ của $G$, hạn chế tác động lên $H$ thu được biểu diễn $\operatorname{Res}_H^G(V)$ của $H$. Đặc trưng: $\operatorname{Res}_H^G(\chi)(h) = \chi(h)$ với $h \in H$.
- **Biểu diễn cảm sinh**: Cho biểu diễn $W$ của $H$ với đặc trưng $\psi$. Biểu diễn cảm sinh $\operatorname{Ind}_H^G(W) = \mathbb{C}[G] \otimes_{\mathbb{C}[H]} W$ là một biểu diễn của $G$ có bậc:
  $$ \dim \operatorname{Ind}_H^G(W) = [G : H] \dim W $$
  Công thức đặc trưng cảm sinh:
  $$ \operatorname{Ind}_H^G(\psi)(g) = \frac{1}{|H|} \sum_{x \in G, \ x^{-1}gx \in H} \psi(x^{-1}gx) $$

> [!theorem] **Định lý Tương hỗ Frobenius (Frobenius Reciprocity)**
> Cho $H \le G$, $\psi$ là đặc trưng của $H$ và $\chi$ là đặc trưng của $G$. Khi đó:
> $$ \langle \operatorname{Ind}_H^G \psi, \ \chi \rangle_G = \langle \psi, \ \operatorname{Res}_H^G \chi \rangle_H $$

### 2.7. Định lý Burnside $p^a q^b$
> [!theorem] **Định lý Burnside**
> Mọi nhóm hữu hạn $G$ có cấp $|G| = p^a q^b$ (với $p, q$ là các số nguyên tố và $a, b \ge 0$) đều là **nhóm giải được (solvable group)**.
> *Ý nghĩa*: Không tồn tại bất kỳ nhóm đơn phi Abel nào có cấp dạng $p^a q^b$. Chứng minh kinh điển của định lý này dựa hoàn toàn vào lý thuyết đặc trưng và tính chất nguyên đại số của $\frac{|C|}{\chi(1)} \chi(g)$.

---

## 3. THUẬT TOÁN XÂY DỰNG BẢNG ĐẶC TRƯNG

```mermaid
graph TD
    A["Nhóm hữu hạn G"] --> B["Xác định các lớp liên hợp C_1,...,C_k và tính kích thước |C_j|"]
    B --> C["Tìm nhóm dẫn xuất G' = G, G và tính nhóm Abel hóa G/G'"]
    C --> D["Xác định |G/G'| đặc trưng 1 chiều đầu tiên: chi_triv,..."]
    D --> E["Sử dụng tổng bình phương bậc: sum d_i^2 = |G| để tìm bậc các biểu diễn còn lại"]
    E --> F["Tìm biểu diễn hình học hoặc cảm sinh từ nhóm con: Ind_H^G"]
    F --> G["Sử dụng hệ thức trực giao hàng/cột để giải các giá trị còn lại của bảng"]
    G --> H["Kiểm tra lại: ⟨chi_i, chi_j⟩ = delta_ij và chuẩn hóa chi_i(1) = d_i"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Xây dựng Hoàn chỉnh Bảng Đặc trưng của Nhóm Đối xứng $S_3$
> **Đề bài**: Nhóm hoán vị $S_3$ gồm 6 phần tử.
> 1. Xác định các lớp liên hợp của $S_3$.
> 2. Xây dựng bảng đặc trưng của $S_3$.
> 3. Cho biểu diễn chuẩn 2 chiều $V$, phân rã biểu diễn tích tensor $V \otimes V$ thành các thành phần bất khả quy.
> 
> **Lời giải**:
> 1. **Các lớp liên hợp của $S_3$** (phân loại theo cấu trúc chu trình):
>    - $C_1 = \{()\}$: Phần tử đồng nhất, $|C_1| = 1$.
>    - $C_2 = \{(12), (13), (23)\}$: Các phép chuyển vị (độ dài 2), $|C_2| = 3$.
>    - $C_3 = \{(123), (132)\}$: Các chu trình độ dài 3, $|C_3| = 2$.
>    Tổng số lớp liên hợp là $k = 3$, do đó $S_3$ có đúng 3 biểu diễn bất khả quy $\chi_1, \chi_2, \chi_3$.
> 2. **Tìm bậc của các biểu diễn**:
>    $$ d_1^2 + d_2^2 + d_3^2 = |S_3| = 6 $$
>    Bộ ba số nguyên dương duy nhất thỏa mãn đẳng thức trên là $1^2 + 1^2 + 2^2 = 6$.
>    Do đó có 2 biểu diễn bậc 1 và 1 biểu diễn bậc 2.
> 3. **Hai đặc trưng bậc 1**:
>    - Đặc trưng tầm thường $\chi_1$: Nhận giá trị 1 trên mọi phần tử: $\chi_1(C_1) = 1, \chi_1(C_2) = 1, \chi_1(C_3) = 1$.
>    - Đặc trưng dấu (Sign character) $\chi_2$: $\chi_2(\sigma) = \operatorname{sgn}(\sigma)$.
>      Chuyển vị là hoán vị lẻ nên mang dấu $-1$; chu trình 3 là hoán vị chẵn mang dấu $+1$:
>      $\chi_2(C_1) = 1, \chi_2(C_2) = -1, \chi_2(C_3) = 1$.
> 4. **Đặc trưng bậc 2 ($\chi_3$)**:
>    - Ta có $\chi_3(C_1) = d_3 = 2$.
>    - Đặt $\chi_3(C_2) = x$ và $\chi_3(C_3) = y$.
>    - Dùng hệ thức trực giao hàng giữa $\chi_3$ và $\chi_1$:
>      $$ \langle \chi_3, \chi_1 \rangle = \frac{1}{6} \left[ 1 \cdot 2 \cdot 1 + 3 \cdot x \cdot 1 + 2 \cdot y \cdot 1 \right] = 0 \iff 2 + 3x + 2y = 0 $$
>    - Dùng hệ thức trực giao hàng giữa $\chi_3$ và $\chi_2$:
>      $$ \langle \chi_3, \chi_2 \rangle = \frac{1}{6} \left[ 1 \cdot 2 \cdot 1 + 3 \cdot x \cdot (-1) + 2 \cdot y \cdot 1 \right] = 0 \iff 2 - 3x + 2y = 0 $$
>    - Trừ hai phương trình: $6x = 0 \implies x = 0$.
>    - Thay $x = 0$ vào phương trình: $2 + 2y = 0 \implies y = -1$.
>    - Kiểm tra chuẩn của $\chi_3$:
>      $$ \langle \chi_3, \chi_3 \rangle = \frac{1}{6} \left[ 1 \cdot 2^2 + 3 \cdot 0^2 + 2 \cdot (-1)^2 \right] = \frac{4 + 0 + 2}{6} = 1 \quad (\text{Thỏa mãn!}) $$
> 
> **Bảng đặc trưng của $S_3$**:
> 
> | Lớp liên hợp | $C_1$ (Kích thước 1) | $C_2$ (Kích thước 3) | $C_3$ (Kích thước 2) |
> |--------------|----------------------|----------------------|----------------------|
> | Phần tử đại diện | $()$ | $(12)$ | $(123)$ |
> | $\chi_1$ (Tầm thường) | $1$ | $1$ | $1$ |
> | $\chi_2$ (Dấu) | $1$ | $-1$ | $1$ |
> | $\chi_3$ (Chuẩn) | $2$ | $0$ | $-1$ |
> 
> 5. **Phân rã Biểu diễn Tích Tensor $V \otimes V$**:
>    - Biểu diễn $V$ có đặc trưng là $\chi_3$.
>    - Đặc trưng của tích tensor là $\chi_{V \otimes V}(g) = \chi_3(g)^2$:
>      $$ \chi_{V \otimes V}(C_1) = 2^2 = 4, \qquad \chi_{V \otimes V}(C_2) = 0^2 = 0, \qquad \chi_{V \otimes V}(C_3) = (-1)^2 = 1 $$
>    - Tính tích vô hướng với từng đặc trưng bất khả quy:
>      $$ \langle \chi_{V \otimes V}, \chi_1 \rangle = \frac{1}{6} [1 \cdot 4 \cdot 1 + 3 \cdot 0 \cdot 1 + 2 \cdot 1 \cdot 1] = \frac{6}{6} = 1 $$
>      $$ \langle \chi_{V \otimes V}, \chi_2 \rangle = \frac{1}{6} [1 \cdot 4 \cdot 1 + 3 \cdot 0 \cdot (-1) + 2 \cdot 1 \cdot 1] = \frac{6}{6} = 1 $$
>      $$ \langle \chi_{V \otimes V}, \chi_3 \rangle = \frac{1}{6} [1 \cdot 4 \cdot 2 + 3 \cdot 0 \cdot 0 + 2 \cdot 1 \cdot (-1)] = \frac{8 - 2}{6} = 1 $$
>    - **Kết luận**:
>      $$ V \otimes V \cong V_{\text{triv}} \oplus V_{\text{sgn}} \oplus V_{\text{std}} \iff \chi_3^2 = \chi_1 + \chi_2 + \chi_3 $$
>      Kiểm tra số chiều: $2 \times 2 = 1 + 1 + 2 = 4$ (khớp hoàn toàn).

---

### Ví dụ 2: Hai Nhóm Không Đẳng Cấu có Cùng Bảng Đặc trưng ($D_8$ và $Q_8$)
> **Đề bài**: Xét nhóm nhị diện $D_8$ (nhóm đối xứng của hình vuông) và nhóm Quaternion $Q_8 = \{\pm 1, \pm i, \pm j, \pm k\}$.
> 1. Chứng minh cả hai nhóm đều có đúng 5 lớp liên hợp và tìm các bậc của biểu diễn bất khả quy.
> 2. So sánh bảng đặc trưng của $D_8$ và $Q_8$.
> 
> **Lời giải**:
> 1. **Khảo sát cấu trúc**:
>    - Cả hai nhóm đều có cấp bằng 8 ($|D_8| = |Q_8| = 8$).
>    - Cả hai nhóm đều có tâm gồm 2 phần tử: $Z(D_8) = \{1, r^2\}$, $Z(Q_8) = \{1, -1\}$.
>    - Nhóm Abel hóa của cả hai nhóm đều đẳng cấu với Klein 4-group:
>      $$ D_8 / D_8' \cong \mathbb{Z}_2 \times \mathbb{Z}_2, \qquad Q_8 / Q_8' \cong \mathbb{Z}_2 \times \mathbb{Z}_2 $$
>      Do đó cả hai nhóm đều có đúng 4 đặc trưng bậc 1 ($d_1 = d_2 = d_3 = d_4 = 1$).
>    - Phương trình tổng bình phương bậc:
>      $$ 1^2 + 1^2 + 1^2 + 1^2 + d_5^2 = 8 \implies d_5^2 = 4 \implies d_5 = 2 $$
>      Cả hai nhóm đều có đúng 5 biểu diễn bất khả quy với các bậc: $1, 1, 1, 1, 2$.
> 2. **Bảng đặc trưng trừu tượng của cả hai nhóm**:
> 
> | Lớp liên hợp | $C_1$ (kích thước 1) | $C_2$ (kích thước 1) | $C_3$ (kích thước 2) | $C_4$ (kích thước 2) | $C_5$ (kích thước 2) |
> |--------------|----------------------|----------------------|----------------------|----------------------|----------------------|
> | Đại diện $D_8$ | $1$ | $r^2$ | $r$ | $s$ | $rs$ |
> | Đại diện $Q_8$ | $1$ | $-1$ | $i$ | $j$ | $k$ |
> | $\chi_1$ | $1$ | $1$ | $1$ | $1$ | $1$ |
> | $\chi_2$ | $1$ | $1$ | $1$ | $-1$ | $-1$ |
> | $\chi_3$ | $1$ | $1$ | $-1$ | $1$ | $-1$ |
> | $\chi_4$ | $1$ | $1$ | $-1$ | $-1$ | $1$ |
> | $\chi_5$ | $2$ | $-2$ | $0$ | $0$ | $0$ |
> 
> 3. **Nhận xét sâu sắc**:
>    Hai nhóm $D_8$ và $Q_8$ **không đẳng cấu với nhau** (vì $D_8$ có 5 phần tử cấp 2, trong khi $Q_8$ chỉ có duy nhất 1 phần tử cấp 2 là $-1$), nhưng chúng có **bảng đặc trưng hoàn toàn trùng nhau**!
>    Điều này chứng minh rằng: *Bảng đặc trưng không xác định duy nhất cấu trúc đẳng cấu của nhóm*.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Biểu diễn Nhóm**
> - ❌ **Quên chia cho $|G|$ trong công thức tích vô hướng**: Viết $\langle \chi, \psi \rangle = \sum \chi(g)\overline{\psi(g)}$ mà quên nhân hệ số chuẩn hóa $\frac{1}{|G|}$.
> - ❌ **Quên nhân kích thước lớp liên hợp $|C_j|$**: Khi tính tổng theo các cột của bảng đặc trưng, bắt buộc phải nhân với số lượng phần tử $|C_j|$ của lớp liên hợp đó: $\frac{1}{|G|} \sum_{j=1}^k |C_j| \chi(g_j) \overline{\psi(g_j)}$.
> - ❌ **Tùy tiện cộng đặc trưng khi tính tích tensor**: Đặc trưng của tích tensor là **tích của hai đặc trưng**: $\chi_{V \otimes W}(g) = \chi_V(g) \cdot \chi_W(g)$, KHÔNG PHẢI tổng!
> - ❌ **Quên lấy liên hợp phức khi tính tích vô hướng**: Với nhóm không giao hoán, đặc trưng có thể nhận giá trị phức (ví dụ $A_4$ có $\omega = e^{2\pi i/3}$). Bắt buộc phải lấy liên hợp $\overline{\psi(g)}$ khi tính $\langle \chi, \psi \rangle$.
> - ❌ **Nhầm lẫn giữa bậc của biểu diễn và số lượng biểu diễn**:
>   - Số lượng biểu diễn bất khả quy = số lớp liên hợp $k$.
>   - Bậc $d_i$ thỏa mãn $\sum d_i^2 = |G|$ và $d_i \mid |G|$.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho biểu diễn chính quy $(\rho_{\text{reg}}, V_{\text{reg}})$ của nhóm hữu hạn $G$ trên $\mathbb{C}$, với không gian $V_{\text{reg}} = \mathbb{C}[G]$ có cơ sở $\{e_g\}_{g \in G}$ và tác động $\rho_{\text{reg}}(h) e_g = e_{hg}$.
> 1. Tính đặc trưng $\chi_{\text{reg}}(g)$ của biểu diễn chính quy với mọi $g \in G$.
> 2. Chứng minh rằng trong phân rã của $V_{\text{reg}}$ thành các biểu diễn bất khả quy, mỗi biểu diễn bất khả quy $V_i$ xuất hiện với bội số đúng bằng bậc $d_i = \dim V_i$ của nó.
> 
> **Lời giải**:
> 1. **Tính đặc trưng $\chi_{\text{reg}}(g)$**:
>    - Ma trận của toán tử $\rho_{\text{reg}}(g)$ trong cơ sở $\{e_h\}_{h \in G}$ là một ma trận hoán vị cấp $|G| \times |G|$.
>    - Phần tử trên đường chéo ứng với vector cơ sở $e_h$ khác 0 khi và chỉ khi $\rho_{\text{reg}}(g) e_h = e_h \iff gh = h \iff g = 1$.
>    - Do đó:
>      - Nếu $g = 1$: $\rho_{\text{reg}}(1) = \operatorname{id}_{V_{\text{reg}}}$, nên:
>        $$ \chi_{\text{reg}}(1) = \operatorname{tr}(\operatorname{id}) = \dim V_{\text{reg}} = |G| $$
>      - Nếu $g \neq 1$: Với mọi $h \in G$, ta có $gh \neq h$, do đó không có bất kỳ phần tử nào trên đường chéo chính bằng 1 (tất cả các phần tử đường chéo đều bằng 0):
>        $$ \chi_{\text{reg}}(g) = 0 \quad (\forall g \neq 1) $$
> 
> 2. **Chứng minh bội số xuất hiện của biểu diễn bất khả quy**:
>    - Giả sử $V_1, V_2, \dots, V_k$ là tất cả các biểu diễn bất khả quy đôi một không tương đương của $G$, với đặc trưng tương ứng là $\chi_1, \dots, \chi_k$ và bậc $d_i = \chi_i(1)$.
>    - Theo Định lý Maschke, biểu diễn chính quy phân rã thành tổng trực tiếp:
>      $$ V_{\text{reg}} \cong \bigoplus_{i=1}^k V_i^{\oplus m_i} $$
>    - Đặc trưng tương ứng là:
>      $$ \chi_{\text{reg}} = \sum_{i=1}^k m_i \chi_i $$
>    - Áp dụng hệ thức trực giao hàng, bội số $m_i$ được tính bằng tích vô hướng:
>      $$ m_i = \langle \chi_{\text{reg}}, \chi_i \rangle_G = \frac{1}{|G|} \sum_{g \in G} \chi_{\text{reg}}(g) \overline{\chi_i(g)} $$
>    - Vì $\chi_{\text{reg}}(g) = 0$ với mọi $g \neq 1$, tổng trên chỉ còn lại duy nhất số hạng ứng với $g = 1$:
>      $$ m_i = \frac{1}{|G|} \left[ \chi_{\text{reg}}(1) \overline{\chi_i(1)} \right] = \frac{1}{|G|} \left[ |G| \cdot d_i \right] = d_i $$
> 3. **Kết luận**:
>    Mỗi biểu diễn bất khả quy $V_i$ xuất hiện trong biểu diễn chính quy với bội số đúng bằng bậc của nó:
>    $$ V_{\text{reg}} \cong \bigoplus_{i=1}^k V_i^{\oplus d_i} $$
>    Lấy số chiều hai vế, ta thu lại đồng nhất thức kinh điển:
>    $$ |G| = \dim V_{\text{reg}} = \sum_{i=1}^k d_i \dim V_i = \sum_{i=1}^k d_i^2 $$
>    Đẳng thức được chứng minh trọn vẹn.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Group-Representation]]
- **Chuyên đề Tích Tensor**: [[Pattern-DS-Tensor-Product]]
- **Chuyên đề Lý thuyết Module**: [[Pattern-DS-Module-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (6 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]
