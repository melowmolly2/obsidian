---
title: "📝 Đề Thi Thử OLP Đại Số 01 (Trộn Dạng — 180 Phút)"
date: 2026-12-19
tags:
  - OLP/mock-exam
  - OLP/DS
time_limit: 180
---

# 📝 ĐỀ THI THỬ OLP ĐẠI SỐ 01 (180 PHÚT)

> **Quy tắc làm bài:** Không mở callout gợi ý trước khi hết giờ. Tự chẩn đoán dạng bài trước khi đặt bút giải.

### Câu 1 (6 điểm)
Cho hai ma trận thực $A, B \in M_n(\mathbb{R})$ giao hoán nhau ($AB = BA$). Chứng minh rằng $\det(A^2 + B^2) \ge 0$. Nếu bỏ giả thiết $AB = BA$, kết quả có còn đúng không?

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-DS-Determinant-Identities]]
> - **Hướng giải:** Vì $AB = BA$, phân tích trên $\mathbb{C}$: $A^2 + B^2 = (A + iB)(A - iB)$. Do $A, B$ thực nên $\det(A - iB) = \overline{\det(A + iB)}$, suy ra $\det(A^2 + B^2) = |\det(A + iB)|^2 \ge 0$. Nếu không giao hoán, phản ví dụ $A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, B = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ cho $A^2+B^2 = 0$, hoặc $A = \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}, B = \begin{pmatrix} 0 & 0 \\ 2 & 0 \end{pmatrix}$ — thử $A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, B = \begin{pmatrix} 0 & 2 \\ -2 & 0 \end{pmatrix} \implies A^2+B^2 = -3I_2$ (lấy cấp 3: thêm khối $1\times 1$ bằng $1$ cho $\det = -9 < 0$!).

### Câu 2 (6 điểm)
Cho $A \in M_n(\mathbb{C})$ thỏa mãn $\operatorname{rank}(A) + \operatorname{rank}(I_n - A) = n$. Chứng minh $A^2 = A$ và $A$ chéo hóa được trên $\mathbb{C}$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-DS-Rank-Inequalities]] & [[Pattern-DS-Jordan-Form]]
> - **Hướng giải:** Ta có $\operatorname{im}(A) + \operatorname{im}(I - A) = \mathbb{C}^n$ (vì $v = Av + (I-A)v$). Do $\dim\operatorname{im}(A) + \dim\operatorname{im}(I-A) = n$, đây là tổng trực tiếp $\implies \operatorname{im}(A) \cap \operatorname{im}(I-A) = \{0\}$. Với mọi $v$, $A(I-A)v \in \operatorname{im}(A) \cap \operatorname{im}(I-A) = \{0\} \implies A - A^2 = 0 \implies A^2 = A$. Đa thức $x(x-1)$ có nghiệm đơn nên $A$ chéo hóa được.

### Câu 3 (6 điểm)
Cho ma trận đối xứng thực $A \in M_n(\mathbb{R})$ xác định dương ($A \succ 0$) và $B \in M_n(\mathbb{R})$ xác định dương ($B \succ 0$). Chứng minh $0 < \operatorname{tr}(AB) \le \operatorname{tr}(A)\operatorname{tr}(B)$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-DS-Quadratic-Forms]] & [[Pattern-DS-Spectral-Theorem]]
> - **Hướng giải:** Vì $A \succ 0$, tồn tại căn bậc hai đối xứng $A^{1/2} \succ 0$. Ta có $\operatorname{tr}(AB) = \operatorname{tr}(A^{1/2} B A^{1/2}) > 0$ (vì $A^{1/2}BA^{1/2} \succ 0$). Hơn nữa $A \preceq \lambda_{\max}(A) I \preceq \operatorname{tr}(A) I$, nhân hai bên với $B^{1/2}$ rồi lấy vết cho $\operatorname{tr}(AB) = \operatorname{tr}(B^{1/2}AB^{1/2}) \le \operatorname{tr}(A)\operatorname{tr}(B)$.

### Câu 4 (6 điểm)
Cho đa thức thực $P(x) = x^n + a_{n-1}x^{n-1} + \dots + a_0$ bậc $n \ge 1$. Chứng minh tồn tại ít nhất một điểm $x_0 \in [-1, 1]$ sao cho $|P(x_0)| \ge \frac{1}{2^{n-1}}$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-DS-Polynomial-Inequalities]]
> - **Hướng giải:** Phản chứng nếu $\max_{[-1,1]} |P(x)| < 2^{1-n}$, xét $Q(x) = \tilde{T}_n(x) - P(x)$ bậc $\le n - 1$. Tại $n + 1$ điểm cực trị Chebyshev $x_k = \cos(k\pi/n)$, $Q(x_k)$ đổi dấu luân phiên $n$ lần nên có ít nhất $n$ nghiệm $\implies Q \equiv 0$, vô lý!

### Câu 5 (6 điểm)
Cho số nguyên tố lẻ $p$. Tìm số tập con của tập $\{1, 2, \dots, p\}$ có tổng các phần tử chia hết cho $p$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-DS-Combinatorics-GF]] & [[Pattern-DS-Complex-Numbers]]
> - **Hướng giải:** Đặt $P(x) = \prod_{k=1}^p (1 + x^k)$ và $\omega = e^{2\pi i/p}$. Dùng bộ lọc căn đơn vị: $N = \frac{1}{p}\sum_{j=0}^{p-1} P(\omega^j)$. Với $j = 0$: $P(1) = 2^p$. Với $1 \le j \le p-1$: $P(\omega^j) = \prod_{r=0}^{p-1}(1+\omega^r) = 2$. Vậy $N = \frac{2^p - 2}{p} + 2$.
