---
tags:
  - linear-algebra
  - eigenvalues
  - eigenvectors
  - diagonalization
  - markov-chains
  - chapter-5
---

# Chương 5 - Giá trị riêng và Vector riêng (Eigenvalues & Eigenvectors)

Quay lại: [[MOC - Đại số tuyến tính]] | Trước: [[Chương 4 - Không gian vector]] | Tiếp theo: [[Chương 6 - Tính trực giao và Bài toán bình phương nhỏ nhất]] | Slide gốc: [[LAchapter5-2025-1_1.pdf]]

> [!abstract] Mục tiêu chương 5
> Hiểu bản chất hình học và đại số của **trị riêng $\lambda$** và **vector riêng $\mathbf{v}$**; nắm vững thuật toán **chéo hóa $A = PDP^{-1}$**, **trị riêng phức** và dạng chuẩn thực $A = PCP^{-1}$, **ma trận của ánh xạ tuyến tính** theo cơ sở bất kỳ, **hệ động lực rời rạc** và **Chuỗi Markov**.

---

## 1. Giá trị riêng, Vector riêng & Phương trình đặc trưng (5.1 – 5.2)

![[viz_dstt_eigen_transform.png]]
*Ý nghĩa hình học của giá trị riêng và vector riêng: phép biến đổi $A$ kéo giãn đường tròn đơn vị thành elip dọc theo 2 phương bất biến $\mathbf{v}_1, \mathbf{v}_2$.*

### 1.1. Định nghĩa
Cho $A$ là ma trận vuông $n \times n$:
- Vector $\mathbf{x} \in \mathbb{R}^n$ (**BẮT BUỘC $\mathbf{x} \neq \mathbf{0}$**) là một **vector riêng** của $A$ nếu tồn tại vô hướng $\lambda$ sao cho:
  $$A\mathbf{x} = \lambda\mathbf{x}$$
- Khi đó $\lambda$ là **giá trị riêng** tương ứng.
- **Không gian riêng (Eigenspace)** ứng với $\lambda$:
  $$E_\lambda = \text{Nul}(A - \lambda I) = \{\mathbf{x} \mid (A - \lambda I)\mathbf{x} = \mathbf{0}\}$$

> [!warning] Ghi nhớ quan trọng
> - **$\mathbf{0}$ KHÔNG BAO GIỜ là vector riêng** (nhưng $\mathbf{0}$ thuộc không gian riêng $E_\lambda$).
> - **$\lambda = 0$ CÓ THỂ là giá trị riêng**! $\lambda = 0$ là giá trị riêng của $A \iff A\mathbf{x} = \mathbf{0}$ có nghiệm khác $\mathbf{0} \iff$ **$A$ KHÔNG khả nghịch**!

### 1.2. Cách tìm trị riêng & vector riêng
1. Giải **phương trình đặc trưng**:
   $$\det(A - \lambda I) = 0$$
   Đa thức $p(\lambda) = \det(A - \lambda I)$ bậc $n$ gọi là **đa thức đặc trưng**.
2. Với mỗi nghiệm $\lambda$, giải hệ thuần nhất $(A - \lambda I)\mathbf{x} = \mathbf{0}$ để tìm cơ sở của $E_\lambda$.

### 1.3. Các định lý nền tảng (5.1 – 5.2)
- **Ma trận tam giác / đường chéo** (Định lý 1): Các giá trị riêng chính là **các phần tử trên đường chéo chính**.
- **Định lý 2**: Các vector riêng $\mathbf{v}_1, \dots, \mathbf{v}_r$ tương ứng với **các giá trị riêng phân biệt** $\lambda_1, \dots, \lambda_r$ thì **độc lập tuyến tính**.
- **Bội đại số vs Bội hình học**:
  - **Bội đại số (Algebraic Multiplicity)**: số lần $\lambda$ là nghiệm của đa thức đặc trưng.
  - **Bội hình học (Geometric Multiplicity)**: $\dim(E_\lambda) = \text{nullity}(A - \lambda I)$.
  - Luôn có: $1 \le \dim(E_\lambda) \le \text{bội đại số của } \lambda$.
- **Ma trận đồng dạng (Similar Matrices)**: $A$ đồng dạng với $B$ nếu tồn tại $P$ khả nghịch sao cho $B = P^{-1}AP$ (hay $A = PBP^{-1}$).
  - Nếu $A$ và $B$ đồng dạng thì chúng có **cùng đa thức đặc trưng** $\implies$ **cùng các giá trị riêng** (kể cả bội), cùng $\det$, cùng $\text{rank}$, cùng $\text{tr}$. *(Chiều ngược lại KHÔNG đúng!)*

> [!warning] Bẫy phép biến đổi sơ cấp khi tìm trị riêng
> Các phép biến đổi sơ cấp theo hàng **LÀM THAY ĐỔI** giá trị riêng!
> - Được phép biến đổi sơ cấp để tính $\det(A - \lambda I)$ (nhớ quy tắc đổi dấu khi đổi hàng), hoặc khi đã có $\lambda$ rồi giải $(A - \lambda I)\mathbf{x} = \mathbf{0}$.
> - **KHÔNG ĐƯỢC** đưa $A$ về REF trước rồi mới lấy đường chéo chính làm trị riêng!

---

## 2. Chéo hóa ma trận $A = PDP^{-1}$ (5.3)

### 2.1. Tiêu chuẩn chéo hóa (Định lý 5 – 7)
Ma trận $A$ cỡ $n \times n$ **chéo hóa được** (tức $A = PDP^{-1}$ với $D$ đường chéo, $P$ khả nghịch) khi và chỉ khi:
- $A$ có **đủ $n$ vector riêng độc lập tuyến tính**, $\iff$
- Với mọi trị riêng $\lambda_i$: **bội hình học $=$ bội đại số**, tức $\sum_i \dim(E_{\lambda_i}) = n$.
- **Điều kiện đủ nhanh**: Nếu $A$ có **$n$ giá trị riêng phân biệt** thì $A$ **chắc chắn chéo hóa được**. *(Nếu có nghiệm bội, chưa chắc! Phải kiểm tra $\dim E_\lambda$)*.

### 2.2. Thuật toán chéo hóa 4 bước
1. Tìm các trị riêng $\lambda$ từ $\det(A - \lambda I) = 0$.
2. Với mỗi $\lambda$, tìm một cơ sở cho $E_\lambda = \text{Nul}(A - \lambda I)$.
3. Gom tất cả các vector cơ sở vừa tìm được. Nếu tổng số vector $< n \implies$ **không chéo hóa được**. Nếu đủ $n$ vector $\mathbf{v}_1, \dots, \mathbf{v}_n$:
4. Lập:
   $$P = [\mathbf{v}_1 \; \mathbf{v}_2 \; \dots \; \mathbf{v}_n], \quad D = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$$
   *(Lưu ý: Thứ tự $\lambda_i$ trên đường chéo của $D$ phải khớp đúng với thứ tự cột $\mathbf{v}_i$ trong $P$!)*

### 2.3. Ứng dụng tính lũy thừa $A^k$
$$A = PDP^{-1} \implies A^k = P D^k P^{-1} = P \begin{bmatrix} \lambda_1^k & & 0 \\ & \ddots & \\ 0 & & \lambda_n^k \end{bmatrix} P^{-1}$$

---

## 3. Ánh xạ tuyến tính trên cơ sở tổng quát (5.4)

### 3.1. Ma trận của $T: V \to W$ đối với cặp cơ sở $(\mathcal{B}, \mathcal{B}')$ (Định lý 8)
Cho $\mathcal{B} = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ là cơ sở của $V$ và $\mathcal{B}'$ là cơ sở của $W$. Ma trận $M$ của $T$ thỏa mãn $[T(\mathbf{v})]_{\mathcal{B}'} = M [\mathbf{v}]_{\mathcal{B}}$ là:
$$M = \big[\; [T(\mathbf{v}_1)]_{\mathcal{B}'} \;\; [T(\mathbf{v}_2)]_{\mathcal{B}'} \;\; \dots \;\; [T(\mathbf{v}_n)]_{\mathcal{B}'} \;\big]$$

### 3.2. Trường hợp $T: V \to V$ (cùng một cơ sở $\mathcal{B}$ ở cả hai phía)
Ký hiệu $[T]_{\mathcal{B}}$ là ma trận của $T$ theo cơ sở $\mathcal{B}$. Nếu $T(\mathbf{x}) = A\mathbf{x}$ trên $\mathbb{R}^n$ và $A = PDP^{-1}$ với các cột của $P$ tạo thành cơ sở $\mathcal{B}$, thì:
$$[T]_{\mathcal{B}} = P^{-1} A P = D$$
*(Ý nghĩa: Chéo hóa chính là tìm một cơ sở gồm toàn vector riêng sao cho phép biến đổi $T$ trở thành phép co giãn độc lập dọc theo các trục cơ sở đó!)*

---

## 4. Giá trị riêng phức & Dạng chuẩn thực (5.5)

Cho $A$ là ma trận **thực** $n \times n$.
- Nếu $\lambda = a + bi$ ($b \neq 0$) là trị riêng phức với vector riêng $\mathbf{v} \in \mathbb{C}^n$, thì $\bar{\lambda} = a - bi$ cũng là trị riêng với vector riêng $\bar{\mathbf{v}}$.
- **Với ma trận $2 \times 2$ có trị riêng phức $\lambda = a - bi$ ($b \neq 0$) và vector riêng $\mathbf{v}$**:
  Đặt $P = [\operatorname{Re}(\mathbf{v}) \;\; \operatorname{Im}(\mathbf{v})]$ (lưu ý thứ tự cột theo chuẩn Lay: phần thực trước, phần ảo sau). Khi đó:
  $$A = P C P^{-1}, \quad C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix} = r\begin{bmatrix} \cos\varphi & -\sin\varphi \\ \sin\varphi & \cos\varphi \end{bmatrix}$$
  trong đó $r = \sqrt{a^2 + b^2} = |\lambda|$ và $\varphi = \arg(a + bi)$.
  - **Ý nghĩa hình học**: Trong hệ tọa độ $P$, phép biến đổi $\mathbf{x} \mapsto A\mathbf{x}$ là phép **xoay** kết hợp **co giãn** (tạo quỹ đạo xoắn ốc)!

---

## 5. Hệ động lực rời rạc & Chuỗi Markov (5.6 – 5.7)

### 5.1. Hệ động lực rời rạc $\mathbf{x}_{k+1} = A\mathbf{x}_k$
Nếu $A$ có cơ sở vector riêng $\{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ ứng với $\lambda_1, \dots, \lambda_n$, phân tích $\mathbf{x}_0 = c_1\mathbf{v}_1 + \dots + c_n\mathbf{v}_n$:
$$\mathbf{x}_k = c_1 \lambda_1^k \mathbf{v}_1 + c_2 \lambda_2^k \mathbf{v}_2 + \dots + c_n \lambda_n^k \mathbf{v}_n$$
**Phân loại điểm cân bằng $\mathbf{0}$ (trong $\mathbb{R}^2$ với $\lambda_1, \lambda_2$ thực)**:
- **Hút (Attractor)**: $|\lambda_1| < 1$ và $|\lambda_2| < 1 \implies \mathbf{x}_k \to \mathbf{0}$.
- **Đẩy (Repeller)**: $|\lambda_1| > 1$ và $|\lambda_2| > 1 \implies \|\mathbf{x}_k\| \to \infty$.
- **Yên ngựa (Saddle point)**: $|\lambda_1| > 1$ và $|\lambda_2| < 1$ (hút theo phương $\mathbf{v}_2$, đẩy theo phương $\mathbf{v}_1$).

### 5.2. Chuỗi Markov (Markov Chains)
- **Vector xác suất**: các thành phần không âm và có tổng bằng $1$.
- **Ma trận ngẫu nhiên (Stochastic Matrix)** $P$: ma trận vuông mà **mỗi cột** đều là một vector xác suất (cột $\ge 0$, tổng mỗi cột $= 1$).
- Chuỗi Markov: $\mathbf{x}_{k+1} = P\mathbf{x}_k$.
- **Định lý 12**: Mọi ma trận ngẫu nhiên $P$ luôn có **$\lambda = 1$ là một giá trị riêng**.
- **Vector trạng thái dừng (Steady-State Vector)** $\mathbf{q}$ là vector xác suất thỏa mãn:
  $$P\mathbf{q} = \mathbf{q} \iff (P - I)\mathbf{q} = \mathbf{0} \quad (\text{với } \sum q_i = 1)$$
- **Ma trận ngẫu nhiên chính quy (Regular)**: tồn tại $k \ge 1$ sao cho $P^k$ có **mọi phần tử đều dương hẳn** ($> 0$). Khi đó:
  - $P$ có **duy nhất** vector trạng thái dừng $\mathbf{q}$ (với các thành phần $> 0$).
  - Với mọi trạng thái ban đầu $\mathbf{x}_0$, chuỗi luôn hội tụ: $\lim_{k\to\infty} \mathbf{x}_k = \mathbf{q}$.

---

## 6. Lý thuyết phổ tổng quát & Hệ PTVP tuyến tính (Mở rộng — Erdman Ch.11–15)

### 6.1. Định lý Ánh xạ Phổ, Đa thức cực tiểu & Cayley–Hamilton
- **Định lý Ánh xạ Phổ (Spectral Mapping Theorem):** Với mọi đa thức $p(x)$ và phổ $\sigma(T)$ (tập các giá trị riêng của toán tử $T$):
  $$\sigma\big(p(T)\big) = p\big(\sigma(T)\big) = \{p(\lambda) \mid \lambda \in \sigma(T)\}$$
- **Định lý Cayley–Hamilton:** Mọi ma trận vuông $A$ (hoặc toán tử $T$) đều là nghiệm của chính đa thức đặc trưng $p_A(\lambda) = \det(A - \lambda I)$ của nó:
  $$p_A(A) = O$$
- **Đa thức cực tiểu (Minimal Polynomial) $m_T(\lambda)$:** Là đa thức monic (hệ số bậc cao nhất $= 1$) bậc nhỏ nhất sao cho $m_T(T) = O$.
  - $m_T(\lambda)$ luôn là ước của $p_T(\lambda)$ và có cùng tập nghiệm (trị riêng) với $p_T(\lambda)$.
  - **Tiêu chuẩn chéo hóa qua $m_T$:** $T$ chéo hóa được (trên $\mathbb{C}$ hoặc trường chứa đủ nghiệm) $\iff m_T(\lambda)$ phân tích thành tích các nhân tử bậc nhất **phân biệt** (không có nghiệm bội).

### 6.2. Tam giác hóa, Toán tử lũy linh & Phân tích $T = D + N$
- **Tam giác hóa (Triangularization):** Trên $\mathbb{C}$ (hoặc khi $p_T(\lambda)$ có đủ nghiệm thực), mọi toán tử $T$ đều đồng dạng với một ma trận tam giác trên.
- **Toán tử lũy linh (Nilpotent):** $N$ là lũy linh nếu tồn tại $k \ge 1$ sao cho $N^k = O$. Mọi giá trị riêng của toán tử lũy linh đều bằng $0$.
- **Không gian riêng tổng quát & Phân tích Jordan–Chevalley ($T = D + N$):**
  - Với mỗi trị riêng phân biệt $\lambda_j$ (bội đại số $r_j$), **không gian riêng tổng quát** là $W_j = \ker(T - \lambda_j I)^{r_j}$, và $V = W_1 \oplus \dots \oplus W_k$.
  - **Định lý phân tích $T = D + N$:** Mọi toán tử $T$ trên không gian phức hữu hạn chiều đều phân tích **duy nhất** thành $T = D + N$, trong đó $D$ **chéo hóa được** ($D = \sum \lambda_j E_j$ với $E_j$ là phép chiếu lên $W_j$), $N$ **lũy linh**, và **$DN = ND$**.

### 6.3. Hệ phương trình vi phân $\dfrac{d\mathbf{u}}{dt} = A\mathbf{u}$ & Hàm mũ ma trận $e^{At}$
- **Hàm mũ ma trận:** $e^{At} = \sum_{k=0}^\infty \dfrac{t^k}{k!}A^k$. Nghiệm duy nhất của bài toán giá trị ban đầu $\mathbf{u}'(t) = A\mathbf{u}(t), \; \mathbf{u}(0) = \mathbf{u}_0$ là:
  $$\mathbf{u}(t) = e^{At}\mathbf{u}_0$$
- **Cách tính $e^{At}$:**
  - Nếu $A = PDP^{-1}$ chéo hóa được: $e^{At} = P\,\operatorname{diag}(e^{\lambda_1 t}, \dots, e^{\lambda_n t})\,P^{-1}$.
  - Tổng quát với $A = D + N$ ($DN = ND$): $e^{At} = e^{Dt} e^{Nt}$, trong đó $e^{Nt} = I + tN + \dots + \frac{t^{k-1}}{(k-1)!}N^{k-1}$ là **tổng hữu hạn** vì $N^k = O$.

---

## ⚠️ Lỗi thường gặp cần tránh
1. **Lấy nhầm cột của $P$ theo thứ tự không khớp với đường chéo $D$**: Cột $j$ của $P$ phải là vector riêng ứng với phần tử $d_{jj}$ của $D$.
2. **Dấu trong $(P-I)\mathbf{q} = \mathbf{0}$**: Khi tìm trạng thái dừng cho Chuỗi Markov, sau khi giải được vector riêng $\mathbf{v}$ của $\lambda = 1$, **phải chia cho tổng các thành phần** để tổng bằng $1$ (không phải chia cho độ dài Euclid $\|\mathbf{v}\|$!).
3. **Kết luận vội một ma trận không chéo hóa được khi có nghiệm kép**: Nghiệm bội chỉ là *dấu hiệu cảnh báo* — chỉ kết luận không chéo hóa được khi $\dim(E_\lambda) < \text{bội đại số}$.
