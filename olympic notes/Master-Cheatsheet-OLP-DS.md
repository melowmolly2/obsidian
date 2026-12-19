---
title: "⚡ MASTER CHEATSHEET — ĐẠI SỐ OLP (13 Core Patterns)"
date: 2026-12-19
tags:
  - OLP/cheatsheet
  - OLP/DS
aliases:
  - Master Cheatsheet DS
---

# ⚡ MASTER CHEATSHEET — ĐẠI SỐ OLP (13 CORE PATTERNS)

> **Mục đích:** Tờ tra cứu nhanh 1 trang trước giờ thi. Mỗi mục gồm dấu hiệu nhận diện → vũ khí cốt lõi → bẫy cần né.

## 1. Ma trận, Định thức & Hạng
- **[[Pattern-DS-Determinant-Identities|Định thức & Đồng nhất thức]]**:
  - $\det(I_m + AB) = \det(I_n + BA)$ (Sylvester); $\det\begin{pmatrix} A & B \\ C & D \end{pmatrix} = \det(A)\det(D - CA^{-1}B)$ (Schur).
  - $\det(A + uv^T) = \det(A)(1 + v^T A^{-1} u)$ (Matrix Determinant Lemma).
  - Ma trận phức/thực: $\det(A^2 + B^2) \ge 0$ khi $AB = BA$ (tách $(A+iB)(A-iB)$); ma trận phản đối xứng cấp lẻ có $\det = 0$.
  - **Cấu trúc kinh điển:** Vandermonde $\prod_{i<j}(x_j-x_i)$, Cauchy $\frac{\prod(x_j-x_i)(y_j-y_i)}{\prod(x_i+y_j)}$, Circulant $\prod_{k=0}^{n-1} P(\omega^k)$, Toeplitz 3 đường chéo (truy hồi bậc 2).
- **[[Pattern-DS-Rank-Inequalities|Bất đẳng thức Hạng]]**:
  - Frobenius: $\operatorname{rank}(AB) + \operatorname{rank}(BC) \le \operatorname{rank}(B) + \operatorname{rank}(ABC)$.
  - Sylvester: $\operatorname{rank}(A) + \operatorname{rank}(B) - n \le \operatorname{rank}(AB) \le \min(\operatorname{rank}(A), \operatorname{rank}(B))$.
  - Cộng tính: $|\operatorname{rank}(A) - \operatorname{rank}(B)| \le \operatorname{rank}(A \pm B) \le \operatorname{rank}(A) + \operatorname{rank}(B)$.
  - Lũy đẳng: $\operatorname{rank}(A) + \operatorname{rank}(I - A) = n \iff A^2 = A$. Trên $\mathbb{R}$: $\operatorname{rank}(A^T A) = \operatorname{rank}(A)$ (sai trên $\mathbb{C}$ nếu không lấy $A^*$).
- **[[Pattern-DS-Linear-Maps-Systems|Ánh xạ tuyến tính & Hệ PTTT]]**:
  - $\dim V = \dim\ker T + \dim\operatorname{im} T$; $V = \ker T \oplus \operatorname{im} T \iff \operatorname{rank}(T^2) = \operatorname{rank}(T)$.
  - Fitting: $\exists k \le n$ sao cho $V = \ker(T^k) \oplus \operatorname{im}(T^k)$. Không tồn tại $AB - BA = I_n$ trên đặc số $0$ (lấy vết $\operatorname{tr}$).
- **[[Pattern-DS-Special-Matrices-Equations|Ma trận đặc biệt & Phương trình ma trận]]**:
  - Sylvester $AX - XB = C$ có nghiệm duy nhất $\iff \sigma(A) \cap \sigma(B) = \emptyset$.
  - Đĩa Geršgorin: mọi trị riêng nằm trong $\bigcup_i \{|z - a_{ii}| \le \sum_{j\ne i}|a_{ij}|\}$; chéo trội chặt $\implies \det(A) \ne 0$.

## 2. Phổ, Dạng chuẩn, Lũy thừa & Dạng toàn phương
- **[[Pattern-DS-Matrix-Power|Lũy thừa $A^n$ & Mũ $e^{At}$]]**:
  - Chia đa thức đặc trưng (Cayley–Hamilton): $x^n = Q(x)\chi_A(x) + R(x) \implies A^n = R(A)$ (thay nghiệm $\lambda_i$, nghiệm bội thì lấy đạo hàm).
  - Hạng $1$ ($A = uv^T$): $A^n = (\operatorname{tr} A)^{n-1} A$. Công thức Jacobi: $\det(e^A) = e^{\operatorname{tr}(A)}$.
- **[[Pattern-DS-Jordan-Form|Dạng chuẩn Jordan]]**:
  - Số khối Jordan trị riêng $\lambda$ có kích thước $\ge k$ bằng $r_{k-1} - r_k$ với $r_k = \operatorname{rank}((A-\lambda I)^k)$.
  - Chéo hóa được $\iff \mu_A(x)$ chỉ có nghiệm đơn. $A^k \to 0 \iff \rho(A) < 1$; $\{A^k\}$ bị chặn $\iff \rho(A) \le 1$ và mọi trị riêng $|\lambda|=1$ có khối cỡ $1$.
- **[[Pattern-DS-Spectral-Theorem|Định lý phổ & Ma trận đối xứng/Chuẩn tắc]]**:
  - Đối xứng thực ($A^T=A$): chéo hóa trực giao, trị riêng thực. Chuẩn tắc ($A^*A=AA^*$): chéo hóa unita.
  - Hai ma trận đối xứng giao hoán ($AB=BA$) $\iff$ chéo hóa trực giao đồng thời. BĐT Schur: $\sum |\lambda_i|^2 \le \|A\|_F^2$.
- **[[Pattern-DS-Quadratic-Forms|Dạng toàn phương & Xác định dương]]**:
  - Tiêu chuẩn Sylvester: $A \succ 0 \iff$ mọi định thức con chính dẫn đầu $\Delta_k > 0$.
  - Tích Hadamard (Schur): $A, B \succeq 0 \implies A \circ B \succeq 0$. Tỷ số Rayleigh: $\lambda_{\min} \le \frac{x^T A x}{x^T x} \le \lambda_{\max}$.

## 3. Đa thức, Số phức, Tổ hợp & Số học
- **[[Pattern-DS-Polynomial-Roots-Equations|Nghiệm & Phương trình đa thức]]**:
  - Định lý Gauss–Lucas: nghiệm $P'$ nằm trong bao lồi nghiệm $P$. Toàn nghiệm thực $\implies a_k^2 \ge a_{k-1}a_{k+1}$ (Newton).
  - Đa thức không âm trên $\mathbb{R} \implies P(x) = A(x)^2 + B(x)^2$. Bất khả quy: Eisenstein (dịch biến $x \mapsto x+1$), tiêu chuẩn Cohn/Perron.
- **[[Pattern-DS-Polynomial-Inequalities|Bất đẳng thức đa thức]]**:
  - Monic bậc $n$: $\max_{[-1,1]} |P(x)| \ge 2^{1-n}$ (đạt tại $\tilde{T}_n$). Markov: $\|P'\|_{[-1,1]} \le n^2 \|P\|_{[-1,1]}$. Bernstein: $|P'(x)| \le \frac{n}{\sqrt{1-x^2}}\|P\|$.
  - Ngoài $[-1, 1]$: $|P(x_0)| \le |T_n(x_0)|$ với $|x_0| \ge 1$.
- **[[Pattern-DS-Complex-Numbers|Số phức & Căn đơn vị]]**:
  - Bộ lọc Multisection: $\frac{1}{m}\sum_{j=0}^{m-1} \omega^{jn} = \mathbf{1}_{m \mid n}$ ($\omega = e^{2\pi i/m}$).
  - $x^n - 1 = \prod_{k=0}^{n-1}(x - \omega^k) \implies \prod_{k=1}^{n-1}(1 - \omega^k) = n$, $\prod_{k=1}^{n-1}\sin\frac{k\pi}{n} = \frac{n}{2^{n-1}}$.
- **[[Pattern-DS-Combinatorics-GF|Tổ hợp & Hàm sinh]]**:
  - Catalan $C(x) = \frac{1-\sqrt{1-4x}}{2x}$; Derangement EGF $D(x) = \frac{e^{-x}}{1-x}$; Phân hoạch Euler $\prod (1+x^k) = \prod (1-x^{2m+1})^{-1}$.
- **[[Pattern-DS-Number-Theory|Số học OLP]]**:
  - LTE ($p$ lẻ, $p \mid a-b, p\nmid ab$): $v_p(a^n - b^n) = v_p(a-b) + v_p(n)$.
  - Wilson: $(p-1)! \equiv -1 \pmod p$; Fermat 2 bình phương: $p \equiv 1 \pmod 4 \iff p = a^2+b^2$; Nghịch đảo Möbius & bổ đề Hensel.
