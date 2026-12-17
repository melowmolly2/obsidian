---
title: "[Pattern-Ex] Biểu diễn Nhóm - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/nhom
aliases:
  - "[Pattern-Ex] Biểu diễn nhóm"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Group-Representation]]"
  - "[[Pattern-DS-Module-Theory]]"
  - "[[Pattern-DS-Tensor-Product]]"
---

# 🎯 BIỂU DIỄN NHÓM - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Xây dựng bảng đặc trưng / Phân rã tích tensor / Tính biểu diễn cảm sinh trong 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | DS 2026 Tuần 4 | Bảng đặc trưng nhóm đối xứng $S_3$ | *(Chưa có PDF: `Đại trên lớp tuần 4 (Group Rep).pdf`)* | 5 | ⭐⭐⭐ | | | 3 lớp liên hợp, bậc 1, 1, 2 |
| 2 | DS 2026 Tuần 4 | Phân rã tích tensor biểu diễn chuẩn $V \otimes V$ | *(Chưa có PDF: `Đại trên lớp tuần 4 (Group Rep).pdf`)* | 6 | ⭐⭐⭐ | | | Phân tích qua tích vô hướng đặc trưng |
| 3 | Kỷ yếu 2023 | ĐS Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=14\|OTSV2023_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Hệ thức trực giao hàng và cột |
| 4 | Kỷ yếu 2022 | ĐS Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=18\|OTSV2022_Ky_yeu.pdf]] | 18 | ⭐⭐⭐⭐ | | | Định lý Burnside về nhóm cấp $p^a q^b$ |
| 5 | Kỷ yếu 2019 | ĐS Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=14\|OTSV2019_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Bảng đặc trưng nhóm nhị diện $D_8$ |
| 6 | Kỷ yếu 2018 | ĐS Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=10\|OTSV2018_Ky_yeu.pdf]] | 10 | ⭐⭐ | | | Tiêu chuẩn bất khả quy $\langle \chi, \chi \rangle = 1$ |
| 7 | `bai giang dai so - KTQD.pdf` | Bảng đặc trưng nhóm Quaternion $Q_8$ | [[olympic notes/tong hop bai giang/pdf_sources/bai giang dai so - KTQD.pdf#page=35\|bai giang dai so - KTQD.pdf]] | 35 | ⭐⭐⭐ | | | 5 lớp liên hợp, so sánh với $D_8$ |
| 8 | Tuyển tập OLP | Bảng đặc trưng nhóm luân phiên $A_4$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Căn bậc ba đơn vị $\omega = e^{2\pi i/3}$ |
| 9 | Tuyển tập OLP | Biểu diễn cảm sinh $\operatorname{Ind}_H^G$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Định lý tương hỗ Frobenius |
| 10 | Chuyên sâu | Bậc của biểu diễn bất khả quy của $A_5$ | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Nhóm đơn cấp 60, các bậc 1, 3, 3, 4, 5 |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Bảng Đặc trưng Nhóm $S_3$ (DS 2026 Tuần 4)
**Đề bài**: Xây dựng bảng đặc trưng của nhóm đối xứng $S_3$.

> [!hint]- Hướng dẫn
> 1. Phân loại các phần tử theo lớp liên hợp:
>    - $C_1 = \{1\}$: 1 phần tử (đồng nhất).
>    - $C_2 = \{(12), (13), (23)\}$: 3 phép chuyển vị.
>    - $C_3 = \{(123), (132)\}$: 2 chu trình độ dài 3.
>    Số lượng biểu diễn bất khả quy là $k = 3$.
> 2. Bậc của các biểu diễn: $d_1^2 + d_2^2 + d_3^2 = 6 \implies 1^2 + 1^2 + 2^2 = 6$.
>    Có 2 biểu diễn bậc 1 và 1 biểu diễn bậc 2.
> 3. Đặc trưng 1 chiều:
>    - $\chi_1$: Tầm thường, $\chi_1(g) = 1$ với mọi $g$.
>    - $\chi_2$: Dấu hoán vị, $\chi_2(1) = 1, \chi_2(\text{chuyển vị}) = -1, \chi_2(\text{chu trình 3}) = 1$.
> 4. Đặc trưng 2 chiều $\chi_3$:
>    - $\chi_3(1) = 2$.
>    - Dùng tính trực giao hàng với $\chi_1$: $1(2)(1) + 3(x)(1) + 2(y)(1) = 0 \iff 2 + 3x + 2y = 0$.
>    - Trực giao với $\chi_2$: $1(2)(1) + 3(x)(-1) + 2(y)(1) = 0 \iff 2 - 3x + 2y = 0$.
>    - Giải hệ tìm được: $x = 0$ và $y = -1$.
> 5. **Kết quả Bảng Đặc trưng**:
>    - $\chi_1$: $(1, 1, 1)$
>    - $\chi_2$: $(1, -1, 1)$
>    - $\chi_3$: $(2, 0, -1)$

### Bài 2: Phân rã Tích Tensor $V \otimes V$ (DS 2026 Tuần 4)
**Đề bài**: Cho nhóm $G = S_3$ và $V$ là biểu diễn chuẩn 2 chiều có đặc trưng $\chi_3$. Phân rã biểu diễn tích tensor $V \otimes V$ thành các thành phần bất khả quy.

> [!hint]- Hướng dẫn
> 1. Tính đặc trưng của tích tensor:
>    $$ \chi_{V \otimes V}(g) = \chi_3(g)^2 $$
>    - Tại $C_1$: $\chi_{V \otimes V}(1) = 2^2 = 4$.
>    - Tại $C_2$: $\chi_{V \otimes V}((12)) = 0^2 = 0$.
>    - Tại $C_3$: $\chi_{V \otimes V}((123)) = (-1)^2 = 1$.
> 2. Tính hệ số bội số qua tích vô hướng:
>    - $m_1 = \langle \chi_{V \otimes V}, \chi_1 \rangle = \frac{1}{6} [1(4)(1) + 3(0)(1) + 2(1)(1)] = \frac{6}{6} = 1$.
>    - $m_2 = \langle \chi_{V \otimes V}, \chi_2 \rangle = \frac{1}{6} [1(4)(1) + 3(0)(-1) + 2(1)(1)] = \frac{6}{6} = 1$.
>    - $m_3 = \langle \chi_{V \otimes V}, \chi_3 \rangle = \frac{1}{6} [1(4)(2) + 3(0)(0) + 2(1)(-1)] = \frac{8 - 2}{6} = 1$.
> 3. **Kết luận**:
>    $$ V \otimes V \cong V_1 \oplus V_2 \oplus V_3 $$
>    $$ \chi_3^2 = \chi_1 + \chi_2 + \chi_3 $$
>    Tích tensor của biểu diễn 2 chiều với chính nó phân rã thành tổng của biểu diễn tầm thường, biểu diễn dấu, và một bản sao của chính nó.

### Bài 4: Định lý Burnside về Nhóm cấp $p^a q^b$ (Kỷ yếu 2022 ĐS Bảng A C2)
**Đề bài**: Chứng minh rằng mọi nhóm hữu hạn $G$ có cấp $|G| = p^a q^b$ (với $p, q$ là các số nguyên tố) đều là nhóm giải được.

> [!hint]- Hướng dẫn
> 1. Chiến lược phản chứng: Giả sử tồn tại nhóm đơn phi Abel $G$ có cấp $|G| = p^a q^b$ nhỏ nhất.
> 2. Bước 1: Theo lý thuyết p-nhóm (Sylow), tồn tại một phần tử $g \in G \setminus \{1\}$ sao cho lớp liên hợp $C(g)$ có kích thước là lũy thừa của $p$ (do tác động liên hợp trên p-nhóm Sylow không tầm thường): $|C(g)| = p^k$.
> 3. Bước 2: Với mọi biểu diễn bất khả quy $\chi$, ta có $\frac{|C(g)|}{\chi(1)} \chi(g)$ là một số nguyên đại số.
> 4. Bước 3: Áp dụng hệ thức trực giao cột:
>    $$ \sum_{i=1}^k \chi_i(1) \chi_i(g) = 0 \iff 1 + \sum_{i=2}^k \chi_i(1) \chi_i(g) = 0 $$
>    Chia cho $p$: Vì $|C(g)| = p^k$, các số hạng hoặc có $\chi_i(g) = 0$, hoặc $\chi_i(1)$ không chia hết cho $p$, dẫn đến $\frac{\chi_i(g)}{\chi(1)}$ có môđun bằng 1.
> 5. Bước 4: Điều này dẫn đến tồn tại một đặc trưng phi tầm thường mà $\rho(g)$ là một phép nhân vô hướng, suy ra tâm của $\rho(G)$ không tầm thường, mâu thuẫn với tính đơn của $G$.
> 6. **Kết luận**: Không tồn tại nhóm đơn phi Abel có cấp $p^a q^b$. Mọi nhóm cấp $p^a q^b$ đều giải được.

### Bài 5: Bảng Đặc trưng của Nhóm Nhị diện $D_8$ (Kỷ yếu 2019 ĐS Bảng B C1)
**Đề bài**: Xây dựng bảng đặc trưng của nhóm nhị diện $D_8 = \langle r, s \mid r^4 = 1, s^2 = 1, srs = r^{-1} \rangle$.

> [!hint]- Hướng dẫn
> 1. Phân loại 5 lớp liên hợp:
>    - $C_1 = \{1\}$ ($|C_1| = 1$)
>    - $C_2 = \{r^2\}$ ($|C_2| = 1$, phần tử trung tâm)
>    - $C_3 = \{r, r^3\}$ ($|C_3| = 2$, phép quay 90° và 270°)
>    - $C_4 = \{s, sr^2\}$ ($|C_4| = 2$, phép đối xứng qua trục)
>    - $C_5 = \{sr, sr^3\}$ ($|C_5| = 2$, phép đối xứng qua đường chéo)
> 2. Bậc của 5 biểu diễn: $1^2 + 1^2 + 1^2 + 1^2 + 2^2 = 8$.
>    Có 4 đặc trưng bậc 1 và 1 đặc trưng bậc 2.
> 3. 4 đặc trưng bậc 1 xuất phát từ nhóm Abel hóa $D_8 / D_8' \cong \mathbb{Z}_2 \times \mathbb{Z}_2$:
>    - $\chi_1$: $(1, 1, 1, 1, 1)$ (Tầm thường)
>    - $\chi_2$: $(1, 1, 1, -1, -1)$ ($r \mapsto 1, s \mapsto -1$)
>    - $\chi_3$: $(1, 1, -1, 1, -1)$ ($r \mapsto -1, s \mapsto 1$)
>    - $\chi_4$: $(1, 1, -1, -1, 1)$ ($r \mapsto -1, s \mapsto -1$)
> 4. Đặc trưng bậc 2 ($\chi_5$):
>    Biểu diễn hình học trên $\mathbb{R}^2 \subset \mathbb{C}^2$:
>    $r \mapsto \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \implies \operatorname{tr}(r) = 0$, $r^2 \mapsto -I \implies \operatorname{tr}(r^2) = -2$, $s \mapsto \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} \implies \operatorname{tr}(s) = 0$.
>    Do đó:
>    $$ \chi_5 = (2, -2, 0, 0, 0) $$
> 5. Kiểm tra chuẩn:
>    $$ \langle \chi_5, \chi_5 \rangle = \frac{1}{8} [1(2^2) + 1((-2)^2) + 2(0) + 2(0) + 2(0)] = \frac{4 + 4}{8} = 1 $$

### Bài 8: Bảng Đặc trưng Nhóm Luân phiên $A_4$ (Tuyển tập OLP)
**Đề bài**: Xây dựng bảng đặc trưng của nhóm luân phiên $A_4$ (cấp 12).

> [!hint]- Hướng dẫn
> 1. Phân loại 4 lớp liên hợp của $A_4$:
>    - $C_1 = \{()\}$ ($|C_1| = 1$)
>    - $C_2 = \{(12)(34), (13)(24), (14)(23)\}$ ($|C_2| = 3$, tích 2 phép chuyển vị)
>    - $C_3 = \{(123), (142), (134), (243)\}$ ($|C_3| = 4$, chu trình 3 loại 1)
>    - $C_4 = \{(132), (124), (143), (234)\}$ ($|C_4| = 4$, chu trình 3 loại 2)
> 2. Bậc các biểu diễn:
>    Nhóm Klein $V_4 = C_1 \cup C_2$ là nhóm con chuẩn vị, $A_4 / V_4 \cong \mathbb{Z}_3$.
>    Do đó có $|A_4 / V_4| = 3$ đặc trưng bậc 1.
>    Phương trình bậc: $1^2 + 1^2 + 1^2 + d_4^2 = 12 \implies d_4^2 = 9 \implies d_4 = 3$.
> 3. 3 đặc trưng bậc 1 xác định qua căn bậc 3 của đơn vị $\omega = e^{2\pi i/3}$:
>    - $\chi_1 = (1, 1, 1, 1)$
>    - $\chi_2 = (1, 1, \omega, \omega^2)$
>    - $\chi_3 = (1, 1, \omega^2, \omega)$
> 4. Đặc trưng 3 chiều $\chi_4$:
>    - $\chi_4(1) = 3$.
>    - Dùng hệ thức trực giao cột cho cột $C_2$:
>      $1(1) + 1(1) + 1(1) + \chi_4(C_2) \cdot 3 \dots$
>      Dùng trực giao hàng giữa $\chi_4$ và $\chi_1$:
>      $$ 1(3)(1) + 3(\chi_4(C_2))(1) + 4(\chi_4(C_3))(1) + 4(\chi_4(C_4))(1) = 0 $$
>      Mặt khác $\chi_4$ là biểu diễn đối xứng không gian 3 chiều của khối tứ diện:
>      $\chi_4(C_2) = -1$, $\chi_4(C_3) = 0$, $\chi_4(C_4) = 0$.
> 5. **Bảng Đặc trưng Hoàn chỉnh của $A_4$**:
>    - $\chi_1$: $(1, 1, 1, 1)$
>    - $\chi_2$: $(1, 1, \omega, \omega^2)$
>    - $\chi_3$: $(1, 1, \omega^2, \omega)$
>    - $\chi_4$: $(3, -1, 0, 0)$

### Bài 9: Biểu diễn Cảm sinh và Tương hỗ Frobenius (Tuyển tập OLP)
**Đề bài**: Cho nhóm $G = S_3$ và nhóm con $H = \{1, (12)\} \cong \mathbb{Z}_2$. Cho $\psi$ là đặc trưng dấu trên $H$ ($\psi(1) = 1, \psi((12)) = -1$).
1. Tính đặc trưng cảm sinh $\operatorname{Ind}_H^G \psi$.
2. Phân rã $\operatorname{Ind}_H^G \psi$ thành tổng các đặc trưng bất khả quy của $S_3$ bằng Định lý tương hỗ Frobenius.

> [!hint]- Hướng dẫn
> 1. Bậc của biểu diễn cảm sinh:
>    $$ \dim \operatorname{Ind}_H^G \psi = [G : H] \dim \psi = \frac{6}{2} \times 1 = 3 $$
> 2. Tính giá trị đặc trưng cảm sinh:
>    - Với $g = 1$: $\operatorname{Ind}(1) = 3 \times 1 = 3$.
>    - Với $g = (12)$: Các phần tử liên hợp của $(12)$ nằm trong $H$ chỉ có duy nhất $(12)$.
>      Công thức: $\operatorname{Ind}((12)) = \frac{1}{|H|} [C_G((12)) \cap H] \dots$ Tính trực tiếp từ công thức:
>      Trong 6 phần tử $x \in G$, có đúng 2 phần tử thỏa $x^{-1}(12)x = (12)$ (chính là $x \in H$). Khi đó $\psi = -1$.
>      Do đó $\operatorname{Ind}_H^G \psi((12)) = \frac{1}{2} [2 \times (-1)] = -1$.
>    - Với $g = (123)$: Không có phần tử liên hợp nào của chu trình 3 nằm trong $H = \{1, (12)\}$.
>      Do đó $\operatorname{Ind}_H^G \psi((123)) = 0$.
>    Vậy vector đặc trưng cảm sinh là: $\operatorname{Ind}_H^G \psi = (3, -1, 0)$.
> 3. Phân rã qua Định lý tương hỗ Frobenius:
>    $$ \langle \operatorname{Ind}_H^G \psi, \chi_i \rangle_G = \langle \psi, \operatorname{Res}_H^G \chi_i \rangle_H $$
>    - Thu hẹp các đặc trưng của $S_3$ lên $H = \{1, (12)\}$:
>      - $\operatorname{Res}_H^G \chi_1 = (1, 1)$
>      - $\operatorname{Res}_H^G \chi_2 = (1, -1) = \psi$
>      - $\operatorname{Res}_H^G \chi_3 = (2, 0)$
>    - Tính tích vô hướng trên $H$:
>      - $\langle \psi, \operatorname{Res} \chi_1 \rangle_H = \frac{1}{2} [1(1) + (-1)(1)] = 0$.
>      - $\langle \psi, \operatorname{Res} \chi_2 \rangle_H = \langle \psi, \psi \rangle_H = 1$.
>      - $\langle \psi, \operatorname{Res} \chi_3 \rangle_H = \frac{1}{2} [1(2) + (-1)(0)] = 1$.
> 4. **Kết luận**:
>    $$ \operatorname{Ind}_H^G \psi = \chi_2 + \chi_3 $$
>    Biểu diễn cảm sinh 3 chiều phân rã thành biểu diễn dấu $\chi_2$ cộng biểu diễn chuẩn 2 chiều $\chi_3$.
>
---

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Xây dựng bảng đặc trưng** | Hệ thức trực giao hàng/cột | Xác định lớp liên hợp, tính bậc qua $\sum d_i^2 = \vert G\vert$ |
| **Phân rã biểu diễn khả quy** | Tích vô hướng $\langle \chi, \chi_i \rangle$ | Tính $m_i = \frac{1}{\vert G\vert}\sum \vert C_j\vert\chi(g_j)\overline{\chi_i(g_j)}$ |
| **Phân rã tích tensor $V \otimes W$** | $\chi_{V \otimes W} = \chi_V \chi_W$ | Nhân các giá trị đặc trưng rồi chiếu lên từng $\chi_i$ |
| **Kiểm tra tính bất khả quy** | Chuẩn của đặc trưng | Tính $\langle \chi, \chi \rangle$: bằng 1 là BKQ, $>1$ là khả quy |
| **Biểu diễn cảm sinh** | Tương hỗ Frobenius | Chuyển việc tính trên $G$ về tích vô hướng trên nhóm con $H$ |
| **Cấu trúc nhóm và giải được** | Định lý Burnside | Phân tích quan hệ giữa bậc biểu diễn và tính giao hoán |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 5 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Quên nhân kích thước lớp liên hợp $\|C_j\|$ khi lấy tích vô hướng | Chỉ lấy tổng giá trị cột | Công thức chuẩn: $\frac{1}{\|G\|} \sum \|C_j\| \chi(g_j) \overline{\psi(g_j)}$ |
| 2 | Nhầm lẫn giữa $D_8$ và $Q_8$ khi xây dựng bảng đặc trưng | Nghĩ hai nhóm khác nhau phải có bảng đặc trưng khác | Chấp nhận bảng đặc trưng của $D_8$ và $Q_8$ giống hệt nhau |
| 3 | Tách $\chi(gh) = \chi(g)\chi(h)$ cho biểu diễn bậc $> 1$ | Nhầm tính chất đồng cấu vết | Chỉ biểu diễn bậc 1 mới có tính chất nhân tính $\chi(gh) = \chi(g)\chi(h)$ |
| 4 | Quên liên hợp phức $\overline{\chi(g)}$ khi giá trị là số phức $\omega$ | Nhầm rằng đặc trưng luôn là số thực | Nhớ rằng $\overline{\omega} = \omega^2$ đối với căn bậc ba đơn vị |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho nhóm hữu hạn $G$ và một biểu diễn phức $(\rho, V)$ của $G$ có đặc trưng $\chi$. Chứng minh rằng:
> 1. $\ker(\rho) = \{g \in G \mid \chi(g) = \chi(1)\}$.
> 2. Nhóm con $\ker(\rho)$ là một nhóm con chuẩn vị của $G$.
> 
> **Lời giải**:
> 1. **Chứng minh $\ker(\rho) = \{g \in G \mid \chi(g) = \chi(1)\}$**:
>    - Gọi $n = \dim V = \chi(1)$.
>    - **Chiều thuận ($\subseteq$)**:
>      Lấy $g \in \ker(\rho)$ tùy ý.
>      Theo định nghĩa hạt nhân của đồng cấu, $\rho(g) = \operatorname{id}_V = I_n$.
>      Do đó:
>      $$ \chi(g) = \operatorname{tr}(\rho(g)) = \operatorname{tr}(I_n) = n = \chi(1) $$
>      Suy ra $g \in \{x \in G \mid \chi(x) = \chi(1)\}$.
>    - **Chiều đảo ($\supseteq$)**:
>      Lấy $g \in G$ thỏa mãn $\chi(g) = \chi(1) = n$.
>      Vì cấp của phần tử $g$ trong nhóm hữu hạn $G$ là hữu hạn, đặt $m = \operatorname{ord}(g) < \infty$.
>      Khi đó $\rho(g)^m = \rho(g^m) = \rho(1) = I_n$.
>      Do đó toán tử $\rho(g)$ chéo hóa được và mọi giá trị riêng $\lambda_1, \lambda_2, \dots, \lambda_n$ của $\rho(g)$ đều thỏa mãn $\lambda_i^m = 1$.
>      Nghĩa là mọi giá trị riêng $\lambda_i$ đều là các căn bậc $m$ của đơn vị, suy ra $|\lambda_i| = 1$ với mọi $i = 1, \dots, n$.
>      Vết của $\rho(g)$ là tổng các giá trị riêng:
>      $$ \chi(g) = \sum_{i=1}^n \lambda_i $$
>      Theo bất đẳng thức tam giác đối với số phức:
>      $$ |\chi(g)| = \left| \sum_{i=1}^n \lambda_i \right| \le \sum_{i=1}^n |\lambda_i| = \sum_{i=1}^n 1 = n $$
>      Dấu bằng xảy ra khi và chỉ khi tất cả các số phức $\lambda_i$ cùng hướng và cùng pha trên mặt phẳng phức.
>      Vì $\chi(g) = n$ là một số thực dương, tất cả các $\lambda_i$ bắt buộc phải là số thực dương.
>      Kết hợp với $|\lambda_i| = 1$, ta suy ra:
>      $$ \lambda_1 = \lambda_2 = \dots = \lambda_n = 1 $$
>      Vì $\rho(g)$ chéo hóa được và có tất cả các giá trị riêng bằng 1, ma trận của $\rho(g)$ đồng dạng với ma trận đơn vị $I_n$.
>      Do đó:
>      $$ \rho(g) = I_n \iff g \in \ker(\rho) $$
>    - Từ hai chiều bao hàm, ta kết luận:
>      $$ \ker(\rho) = \{g \in G \mid \chi(g) = \chi(1)\} $$
> 
> 2. **Chứng minh $\ker(\rho)$ là nhóm con chuẩn vị**:
>    - Vì $\rho: G \to GL(V)$ là một đồng cấu nhóm, hạt nhân của một đồng cấu nhóm $\ker(\rho)$ luôn luôn là một nhóm con chuẩn vị của $G$ ($\ker(\rho) \trianglelefteq G$).
>    - Ngoài ra, điều này cũng thấy trực tiếp từ phần 1: Vì $\chi$ là hàm lớp ($\chi(hgh^{-1}) = \chi(g)$), điều kiện $\chi(g) = \chi(1)$ bất biến dưới phép liên hợp, tức là $g \in \ker(\rho) \implies hgh^{-1} \in \ker(\rho)$ với mọi $h \in G$.
> 
> **Kết luận**: Hạt nhân của biểu diễn được xác định hoàn toàn qua đặc trưng và là một nhóm con chuẩn vị của $G$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Group-Representation]]
- **Chuyên đề Tích Tensor**: [[Pattern-DS-Tensor-Product]]
- **Chuyên đề Lý thuyết Module**: [[Pattern-DS-Module-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (6 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]
