---
title: "📝 Đề Thi Thử OLP Đại Số 02 (Trộn Dạng — 180 Phút)"
date: 2026-12-19
tags:
  - OLP/mock-exam
  - OLP/DS
time_limit: 180
---

# 📝 ĐỀ THI THỬ OLP ĐẠI SỐ 02 (180 PHÚT)

> **Quy tắc làm bài:** 180 phút, tự phân bổ thời gian và nhận diện dạng trước khi mở gợi ý.

### Câu 1 (6 điểm)
Cho $A \in M_m(\mathbb{C})$ và $B \in M_n(\mathbb{C})$ không có trị riêng chung. Chứng minh với mọi $C \in M_{m \times n}(\mathbb{C})$, phương trình $AX - XB = C$ có duy nhất nghiệm $X \in M_{m \times n}(\mathbb{C})$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-DS-Special-Matrices-Equations]]
> - **Hướng giải:** Xét toán tử tuyến tính $L(X) = AX - XB$. Chỉ cần chứng minh $\ker L = \{0\}$. Nếu $AX = XB$ thì $p(A)X = Xp(B)$ với mọi đa thức $p$. Chọn $p = \chi_B$: $\chi_B(A)X = X\chi_B(B) = 0$. Vì $\sigma(A)\cap\sigma(B) = \emptyset$, $\chi_B(A)$ khả nghịch $\implies X = 0$.

### Câu 2 (6 điểm)
Cho ma trận nguyên $A \in M_2(\mathbb{Z})$ thỏa mãn $A^m = I_2$ với $m \ge 1$ là số nguyên dương nhỏ nhất có tính chất này. Tìm tất cả các giá trị có thể của $m$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-DS-Matrix-Power]]
> - **Hướng giải:** Trị riêng $\lambda_1, \lambda_2$ là căn bậc $m$ của đơn vị, nên $|\operatorname{tr}(A)| \le 2$ và $\operatorname{tr}(A) \in \mathbb{Z}$. Xét $\det(A) = -1$ ($m = 2$) và $\det(A) = 1$ với $2\cos\theta \in \{-2, -1, 0, 1, 2\}$, thu được $m \in \{1, 2, 3, 4, 6\}$.

### Câu 3 (6 điểm)
Cho toán tử tuyến tính $T: V \to V$ trên không gian hữu hạn chiều $\dim V = n$. Chứng minh tồn tại $k \le n$ sao cho $V = \ker(T^k) \oplus \operatorname{im}(T^k)$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-DS-Linear-Maps-Systems]]
> - **Hướng giải:** Dãy tăng $\ker T \subseteq \ker T^2 \subseteq \dots$ dừng tại $k \le n$, suy ra $\ker(T^{2k}) = \ker(T^k)$. Đặt $S = T^k$: nếu $v \in \ker S \cap \operatorname{im} S$ thì $v = S(u)$ và $S^2(u) = 0 \implies u \in \ker S^2 = \ker S \implies v = S(u) = 0$. Kết hợp định lý hạng–số chiều suy ra đpcm.

### Câu 4 (6 điểm)
Cho đa thức $P(x) \in \mathbb{R}[x]$ thỏa mãn $P(x) \ge 0$ với mọi $x \in \mathbb{R}$. Chứng minh tồn tại hai đa thức $A(x), B(x) \in \mathbb{R}[x]$ sao cho $P(x) = A(x)^2 + B(x)^2$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-DS-Polynomial-Roots-Equations]]
> - **Hướng giải:** Mọi nghiệm thực của $P$ có bội chẵn, các nghiệm phức đi theo cặp liên hợp $(x-u)^2+v^2$, hệ số đầu dương. Dùng đồng nhất thức $|Z_1 Z_2|^2 = |Z_1|^2|Z_2|^2$ nhân các tổng hai bình phương lại thu được $P = A^2 + B^2$.

### Câu 5 (6 điểm)
Chứng minh rằng với mọi số nguyên tố lẻ $p \equiv 1 \pmod 4$, phương trình $x^2 \equiv -1 \pmod p$ có nghiệm nguyên, và từ đó suy ra tồn tại các số nguyên $a, b$ sao cho $p = a^2 + b^2$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-DS-Number-Theory]]
> - **Hướng giải:** Theo Wilson, $-1 \equiv (p-1)! \equiv [(\frac{p-1}{2})!]^2 \pmod p$ khi $p \equiv 1 \pmod 4$. Gọi $x$ là nghiệm đó. Áp dụng nguyên lý Dirichlet (bổ đề Thue) cho $(u, v) \in \{0, \dots, \lfloor\sqrt{p}\rfloor\}^2$ xét $u + xv \pmod p$ tìm được $a, b$ không đồng thời bằng $0$ thỏa $a^2 + b^2 \equiv 0 \pmod p$ và $0 < a^2 + b^2 < 2p \implies a^2 + b^2 = p$.
