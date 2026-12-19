---
title: "[Pattern] Giải tích hàm - Không gian Banach, Hilbert, Toán tử bị chặn & Phổ"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/giai-tich-ham
aliases:
  - "[Pattern] Giải tích hàm"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Functional-Analysis]]"
  - "[[Pattern-GT-Measure-Lebesgue]]"
priority: advanced
study_status: todo
---

# 📐 GIẢI TÍCH HÀM (FUNCTIONAL ANALYSIS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững cấu trúc không gian định chuẩn hoàn chỉnh (Banach), không gian tích vô hướng (Hilbert), tính liên tục/bị chặn của toán tử, biểu diễn Riesz, định lý phổ cho toán tử compact tự liên hợp, 4 định lý trụ cột của giải tích hàm (Hahn-Banach, Bị chặn đều, Ánh xạ mở, Đồ thị đóng) và hội tụ yếu. Pattern **cao cấp trong đề thi OLP** (Kỷ yếu 2023, 2022, 2021, GT 2026 Tuần 5-6).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Không gian Banach, không gian Hilbert, định chuẩn (Norm), tích vô hướng (Inner product), đẳng thức hình bình hành, toán tử tuyến tính bị chặn, chuẩn của toán tử, toán tử liên hợp (Adjoint operator), toán tử tự liên hợp (Self-adjoint), toán tử compact, giá trị riêng và vector riêng, phổ của toán tử (Spectrum), biểu diễn Riesz, không gian đối ngẫu (Dual space), hội tụ yếu (Weak convergence), hội tụ sao yếu (Weak-* convergence), định lý Hahn-Banach, định lý Banach-Steinhaus, định lý Banach-Alaoglu.
- **Điều kiện nền tảng**: Không gian vector tuyến tính trên trường $\mathbb{R}$ hoặc $\mathbb{C}$.
- **Dạng toán thường gặp**:
  - Chứng minh một không gian vector là Banach hoặc Hilbert (kiểm tra tính đầy đủ qua dãy Cauchy)
  - Tính chuẩn của phiếm hàm tuyến tính hoặc toán tử: $\|T\| = \sup_{\|x\|=1} \|Tx\|$
  - Tìm toán tử liên hợp $T^*$ và kiểm tra tính tự liên hợp, unita, chuẩn tắc
  - Chứng minh toán tử là compact (chuyển dãy bị chặn thành dãy có dãy con hội tụ)
  - Tìm phổ và hệ cơ sở trực chuẩn các vector riêng của toán tử compact tự liên hợp
  - Ứng dụng định lý biểu diễn Riesz để giải phương trình biến phân (Lax-Milgram)
  - Xét sự hội tụ yếu và phân biệt với hội tụ mạnh theo chuẩn

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Không gian Banach (Banach Space)
> **Định nghĩa**: Một không gian vector định chuẩn $(X, \|\cdot\|)$ được gọi là **không gian Banach** nếu nó là một không gian metric hoàn chỉnh (mọi dãy Cauchy trong $X$ đều hội tụ về một phần tử thuộc $X$).

**Tiêu chuẩn chuỗi hội tụ tuyệt đối**:
Không gian định chuẩn $X$ là Banach khi và chỉ khi mọi chuỗi hội tụ tuyệt đối đều hội tụ trong $X$:
$$ \sum_{n=1}^\infty \|x_n\| < \infty \implies \sum_{n=1}^\infty x_n \text{ hội tụ trong } X $$

**Các không gian Banach kinh điển**:
- Không gian dãy số: $\ell^p$ ($1 \le p \le \infty$), $c_0$ (dãy dần về 0 với chuẩn sup).
- Không gian hàm số: $C([a, b])$ với chuẩn $\|f\|_\infty = \max_{x \in [a, b]} |f(x)|$.
- Không gian khả tích: $L^p(E, \mu)$ ($1 \le p \le \infty$) với chuẩn $\|f\|_p = \left( \int_E |f|^p d\mu \right)^{1/p}$.

### 2.2. Không gian Hilbert (Hilbert Space)
> **Định nghĩa**: Không gian vector $H$ trang bị tích vô hướng $\langle \cdot, \cdot \rangle$ được gọi là **không gian Hilbert** nếu nó hoàn chỉnh theo chuẩn sinh bởi tích vô hướng: $\|x\| = \sqrt{\langle x, x \rangle}$.

**Đẳng thức hình bình hành (Parallelogram Law)**:
Chuẩn $\|\cdot\|$ trên không gian vector $X$ sinh bởi một tích vô hướng khi và chỉ khi thỏa mãn:
$$ \|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2 \quad \forall x, y \in X $$
Nếu chuẩn thỏa mãn hệ thức này, tích vô hướng được khôi phục qua **đồng nhất thức phân cực**:
$$ \langle x, y \rangle = \frac{1}{4} \left( \|x+y\|^2 - \|x-y\|^2 \right) \quad (\text{trên trường } \mathbb{R}) $$
$$ \langle x, y \rangle = \frac{1}{4} \sum_{k=0}^3 i^k \|x + i^k y\|^2 \quad (\text{trên trường } \mathbb{C}) $$

> [!theorem] **Định lý Phân rã Trực giao (Orthogonal Decomposition)**
> Cho $M$ là một không gian con đóng của không gian Hilbert $H$. Khi đó:
> $$ H = M \oplus M^\perp $$
> Mọi phần tử $x \in H$ biểu diễn duy nhất dưới dạng $x = y + z$ với $y \in M, z \in M^\perp$. Phần tử $y = P_M x$ là hình chiếu trực giao của $x$ lên $M$, và là phần tử duy nhất trong $M$ đạt khoảng cách cực tiểu tới $x$:
> $$ \|x - P_M x\| = \text{dist}(x, M) = \inf_{m \in M} \|x - m\| $$

> [!theorem] **Định lý Biểu diễn Riesz (Riesz Representation Theorem)**
> Với mọi phiếm hàm tuyến tính liên tục $f \in H^*$, tồn tại duy nhất một phần tử $y_f \in H$ sao cho:
> $$ f(x) = \langle x, y_f \rangle \quad \forall x \in H $$
> Hơn nữa, chuẩn được bảo toàn: $\|f\|_{H^*} = \|y_f\|_H$. Ánh xạ $f \mapsto y_f$ là một đẳng cự phản tuyến tính từ $H^*$ lên $H$.

### 2.3. Toán tử Tuyến tính Bị chặn (Bounded Operators)
Cho $X, Y$ là hai không gian định chuẩn. Toán tử tuyến tính $T: X \to Y$ là **liên tục** khi và chỉ khi nó **bị chặn**:
$$ \|T\| = \sup_{x \neq 0} \frac{\|Tx\|_Y}{\|x\|_X} = \sup_{\|x\|_X \le 1} \|Tx\|_Y < \infty $$
Không gian $B(X, Y)$ các toán tử tuyến tính bị chặn là không gian Banach nếu $Y$ là Banach. Không gian đối ngẫu $X^* = B(X, \mathbb{K})$ luôn là không gian Banach.

**Các loại toán tử quan trọng trên không gian Hilbert $H$**:

| Loại toán tử | Định nghĩa toán học | Tính chất then chốt |
|--------------|---------------------|---------------------|
| **Toán tử liên hợp ($T^*$)** | $\langle Tx, y \rangle = \langle x, T^* y \rangle$ $\forall x, y \in H$ | $\|T^*\| = \|T\|$, $\|T^* T\| = \|T\|^2$ (C*-identity) |
| **Tự liên hợp (Self-adjoint)** | $T^* = T$ (tức $\langle Tx, y \rangle = \langle x, Ty \rangle$) | Mọi giá trị riêng đều thực: $\lambda \in \mathbb{R}$. $\|T\| = \sup_{\|x\|=1} \vert\langle Tx, x \rangle\vert$ |
| **Chuẩn tắc (Normal)** | $T T^* = T^* T$ | $\|Tx\| = \|T^* x\|$ $\forall x \in H$ |
| **Unita (Unitary)** | $T^* T = T T^* = I$ | Bảo toàn tích vô hướng và chuẩn: $\|Tx\| = \|x\|$ |
| **Hình chiếu trực giao** | $P^2 = P$ và $P^* = P$ | $\|P\| = 1$ (nếu $P \neq 0$), $\text{Im}(P) \perp \text{Ker}(P)$ |

### 2.4. Toán tử Compact và Định lý Phổ
> **Định nghĩa**: Toán tử $T: X \to Y$ được gọi là **compact** (hoặc hoàn toàn liên tục) nếu với mọi tập bị chặn $B \subset X$, ảnh $T(B)$ là tiền compact trong $Y$ (tức bao đóng $\overline{T(B)}$ là compact).
> Tương đương: Với mọi dãy bị chặn $(x_n) \subset X$, dãy ảnh $(Tx_n)$ có một dãy con hội tụ trong $Y$.

> [!theorem] **Định lý Phổ Hilbert-Schmidt (Cho Toán tử Compact Tự liên hợp)**
> Cho $H$ là không gian Hilbert khả ly và $T: H \to H$ là một toán tử compact, tự liên hợp. Khi đó:
> 1. Tồn tại một hệ cơ sở trực chuẩn $\{e_n\}_{n=1}^\infty$ của $H$ gồm các vector riêng của $T$:
>    $$ T e_n = \lambda_n e_n $$
> 2. Các giá trị riêng $\lambda_n \in \mathbb{R}$, và nếu số giá trị riêng là vô hạn thì $\lim_{n \to \infty} \lambda_n = 0$.
> 3. Khai triển phổ: Với mọi $x \in H$:
>    $$ x = \sum_{n=1}^\infty \langle x, e_n \rangle e_n, \qquad T x = \sum_{n=1}^\infty \lambda_n \langle x, e_n \rangle e_n $$
> 4. Chuẩn của toán tử: $\|T\| = \max_n |\lambda_n|$.

### 2.5. Bốn Định lý Trụ cột của Giải tích hàm

| Định lý | Phát biểu tóm tắt | Ý nghĩa thực hành |
|---------|-------------------|-------------------|
| **Hahn-Banach** | Mọi phiếm hàm tuyến tính bị chặn xác định trên không gian con đều có thể thác triển lên toàn không gian mà vẫn bảo toàn chuẩn. Có thể tách hai tập lồi rời nhau. | Đảm bảo không gian đối ngẫu $X^*$ đủ lớn để phân biệt các điểm của $X$. |
| **Banach-Steinhaus (Bị chặn đều)** | Cho họ toán tử $\{T_\alpha\} \subset B(X, Y)$ với $X$ Banach. Nếu họ này bị chặn điểm ($\sup_\alpha \|T_\alpha x\| < \infty \ \forall x$), thì nó bị chặn đều: $\sup_\alpha \|T_\alpha\| < \infty$. | Chuyển chặn cục bộ từng điểm thành chặn toàn cục theo chuẩn. |
| **Ánh xạ mở (Open Mapping)** | Toàn ánh tuyến tính bị chặn giữa hai không gian Banach là ánh xạ mở (biến tập mở thành tập mở). | Nếu song ánh liên tục giữa hai Banach thì ánh xạ ngược cũng liên tục. |
| **Đồ thị đóng (Closed Graph)** | Toán tử tuyến tính $T: X \to Y$ giữa hai không gian Banach là liên tục $\Leftrightarrow$ đồ thị $\text{Gr}(T) = \{(x, Tx)\}$ đóng trong $X \times Y$. | Để chứng minh liên tục, chỉ cần kiểm tra: $x_n \to 0$ và $Tx_n \to y \implies y = 0$. |

### 2.6. Hội tụ yếu và Định lý Banach-Alaoglu
- **Hội tụ mạnh**: $x_n \to x$ trong $X$ $\Leftrightarrow \|x_n - x\| \to 0$.
- **Hội tụ yếu**: $x_n \rightharpoonup x$ trong $X$ $\Leftrightarrow f(x_n) \to f(x)$ với mọi $f \in X^*$.
- **Hội tụ sao yếu (Weak-*)**: $f_n \overset{*}{\rightharpoonup} f$ trong $X^*$ $\Leftrightarrow f_n(x) \to f(x)$ với mọi $x \in X$.

> [!theorem] **Định lý Banach-Alaoglu**
> Hình cầu đơn vị đóng $B_{X^*} = \{f \in X^* : \|f\| \le 1\}$ trong không gian đối ngẫu $X^*$ là **compact trong topo sao yếu (weak-*)**.
> Hệ quả: Mọi dãy bị chặn trong không gian Hilbert luôn trích ra được một dãy con **hội tụ yếu**.

---

## 3. THUẬT TOÁN GIẢI TOÁN GIẢI TÍCH HÀM (QUY TRÌNH CHUẨN)

| Dạng bài | Quy trình các bước thực hiện |
|----------|-------------------------------|
| **Chứng minh không gian Banach** | 1. Lấy dãy Cauchy bất kỳ $(x_n)$: $\forall \epsilon > 0, \exists N, \forall m, n > N, \|x_m - x_n\| < \epsilon$<br>2. Tìm ứng viên phần tử giới hạn $x(t)$ bằng hội tụ điểm<br>3. Chứng minh $x$ thuộc không gian đang xét<br>4. Chứng minh $\|x_n - x\| \to 0$ khi $n \to \infty$ |
| **Tính chuẩn toán tử $\|T\|$** | 1. Đánh giá chặn trên: Biến đổi $\|Tx\| \le M \|x\| \implies \|T\| \le M$<br>2. Tìm phần tử đạt dấu bằng: Chọn $x_0 \neq 0$ sao cho $\|Tx_0\| = M \|x_0\|$, hoặc dãy xấp xỉ $(x_k)$ sao cho $\frac{\|Tx_k\|}{\|x_k\|} \to M$<br>3. Kết luận: $\|T\| = M$ |
| **Tìm toán tử liên hợp $T^*$** | 1. Viết biểu thức tích vô hướng $\langle Tx, y \rangle$<br>2. Dùng tích phân từng phần / biến đổi đại số để chuyển tác động sang biến $y$: $\langle Tx, y \rangle = \langle x, g(y) \rangle$<br>3. Nhận dạng $T^* y = g(y)$ |
| **Chứng minh toán tử compact** | 1. Cách 1 (Dãy xấp xỉ): Xấp xỉ $T$ bởi dãy toán tử hữu hạn chiều $T_n$ sao cho $\|T_n - T\| \to 0$<br>2. Cách 2 (Arzelà-Ascoli): Trong $C([a, b])$, chứng minh ảnh của quả cầu đơn vị bị chặn đều và đồng liên tục |

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính chuẩn của phiếm hàm tích phân
> **Đề bài**: Trong không gian $C([0, 1])$ với chuẩn $\|f\|_\infty = \max_{t \in [0, 1]} |f(t)|$, xét phiếm hàm:
> $$ \phi(f) = \int_0^1 t f(t) dt - 2 f(0) $$
> Chứng minh $\phi$ liên tục và tính chuẩn $\|\phi\|$.
> 
> **Lời giải**:
> 1. **Đánh giá chặn trên**:
>    $$ |\phi(f)| = \left| \int_0^1 t f(t) dt - 2 f(0) \right| \le \int_0^1 t |f(t)| dt + 2 |f(0)| $$
>    Vì $|f(t)| \le \|f\|_\infty$ với mọi $t \in [0, 1]$:
>    $$ |\phi(f)| \le \|f\|_\infty \int_0^1 t dt + 2 \|f\|_\infty = \left( \frac{1}{2} + 2 \right) \|f\|_\infty = \frac{5}{2} \|f\|_\infty $$
>    Suy ra $\phi$ bị chặn (liên tục) và $\|\phi\| \le \frac{5}{2}$.
> 
> 2. **Tìm cận dưới để đạt dấu bằng**:
>    Cần hàm $f$ sao cho $f(0) = -1$ và $f(t) \approx 1$ trên $(0, 1]$ với $\|f\|_\infty = 1$.
>    Xét dãy hàm $(f_n)_{n \ge 2}$ liên tục trên $[0, 1]$:
>    $$ f_n(t) = \begin{cases} -1 + 2nt & \text{với } 0 \le t \le \frac{1}{n} \\ 1 & \text{với } \frac{1}{n} < t \le 1 \end{cases} $$
>    Rõ ràng $f_n \in C([0, 1])$ và $\|f_n\|_\infty = 1$. Ta tính:
>    $$ \phi(f_n) = \int_0^{1/n} t(-1 + 2nt) dt + \int_{1/n}^1 t(1) dt - 2(-1) $$
>    $$ = \left[ -\frac{t^2}{2} + \frac{2nt^3}{3} \right]_0^{1/n} + \left[ \frac{t^2}{2} \right]_{1/n}^1 + 2 = \left( -\frac{1}{2n^2} + \frac{2}{3n^2} \right) + \left( \frac{1}{2} - \frac{1}{2n^2} \right) + 2 = \frac{5}{2} - \frac{1}{3n^2} $$
>    Khi $n \to \infty$, $|\phi(f_n)| \to \frac{5}{2}$. Do đó $\|\phi\| \ge \frac{5}{2}$.
> 
> **Kết luận**: $\|\phi\| = \frac{5}{2}$.

### Ví dụ 2: Toán tử tích phân Volterra không có giá trị riêng khác 0
> **Đề bài**: Trên $L^2([0, 1])$, xét toán tử Volterra:
> $$ (Tf)(x) = \int_0^x f(t) dt $$
> 1. Chứng minh $T$ là toán tử compact.
> 2. Tìm tất cả các giá trị riêng của $T$.
> 
> **Lời giải**:
> 1. **Tính compact**:
>    $T$ là toán tử tích phân kiểu Hilbert-Schmidt với hạt nhân $K(x, t) = \mathbf{1}_{\{t \le x\}}$.
>    $$ \int_0^1 \int_0^1 |K(x, t)|^2 dt dx = \int_0^1 x dx = \frac{1}{2} < \infty $$
>    Mọi toán tử Hilbert-Schmidt đều là toán tử compact, suy ra $T$ compact.
> 
> 2. **Tìm giá trị riêng**:
>    Xét phương trình $Tf = \lambda f$ với $\lambda \neq 0$:
>    $$ \int_0^x f(t) dt = \lambda f(x) $$
>    - Tại $x = 0$: $\lambda f(0) = 0 \implies f(0) = 0$.
>    - Vì vế trái là hàm liên tục và khả vi theo $x$, nên $f(x)$ khả vi. Đạo hàm hai vế theo $x$:
>      $$ f(x) = \lambda f'(x) \implies f'(x) - \frac{1}{\lambda} f(x) = 0 $$
>    - Phương trình vi phân có nghiệm: $f(x) = C e^{x/\lambda}$.
>    - Áp dụng điều kiện $f(0) = 0 \implies C e^0 = 0 \implies C = 0$.
>    - Do đó $f(x) \equiv 0$, không tồn tại hàm riêng khác không.
> 
> **Kết luận**: $T$ không có bất kỳ giá trị riêng nào khác $0$ ($\sigma_p(T) = \emptyset$). Phổ của $T$ chỉ gồm duy nhất điểm $\{0\}$: $\sigma(T) = \{0\}$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Giải tích hàm**
> - ❌ **Quên kiểm tra tính hoàn chỉnh khi chứng minh Banach**: Chỉ kiểm tra các tiên đề chuẩn mà quên chứng minh mọi dãy Cauchy đều hội tụ!
> - ❌ **Nhầm lẫn hội tụ yếu với hội tụ mạnh**: Trong không gian vô hạn chiều, hệ trực chuẩn $\{e_n\}$ có $e_n \rightharpoonup 0$ (hội tụ yếu về 0) nhưng $\|e_n - 0\| = 1 \not\to 0$ (không hội tụ mạnh)!
> - ❌ **Áp dụng định lý phổ cho toán tử không tự liên hợp**: Toán tử compact thông thường chỉ có phân tích Jordan hoặc kỳ dị, định lý Hilbert-Schmidt BẮT BUỘC toán tử phải tự liên hợp ($T^* = T$).
> - ❌ **Nhầm lẫn khi tính chuẩn phiếm hàm trên $C([a, b])$**: Đạt supremum tại hàm gián đoạn (như hàm bước nhảy signum) nhưng không gian chỉ chứa hàm liên tục $\implies$ phải xây dựng dãy hàm liên tục xấp xỉ tiệm cận đến cận trên!
> - ❌ **Không phân biệt $L^p$ và $\ell^p$**: Không gian $L^p([0, 1])$ có nhúng $L^q \subset L^p$ khi $q \ge p$, nhưng không gian dãy $\ell^p$ thì chiều nhúng lại NGƯỢC LẠI: $\ell^p \subset \ell^q$ khi $p \le q$!

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Lời giải mẫu**:
> **Bài toán**: Cho $H$ là không gian Hilbert và $T \in B(H)$ thỏa mãn $T^2 = T$ và $T^* = T$. Chứng minh $T$ là hình chiếu trực giao lên không gian con đóng $M = \text{Im}(T)$.
> 
> **Lời giải**:
> 1. **Chứng minh $M = \text{Im}(T)$ là không gian con đóng**:
>    Giả sử $y_n \in M$ và $y_n \to y$ trong $H$.
>    Vì $y_n \in \text{Im}(T)$, tồn tại $x_n$ sao cho $y_n = T x_n$.
>    Do $T^2 = T$, ta có $T y_n = T^2 x_n = T x_n = y_n$.
>    Do $T$ liên tục, lấy giới hạn hai vế: $T y = \lim_{n \to \infty} T y_n = \lim_{n \to \infty} y_n = y$.
>    Suy ra $y \in \text{Im}(T) = M$. Do đó $M$ là tập đóng.
> 
> 2. **Chứng minh phân rã trực giao $x = Tx + (I-T)x$**:
>    Với mọi $x \in H$, ta có phân tích: $x = Tx + (x - Tx)$.
>    Rõ ràng $Tx \in M$. Ta cần chứng minh $(x - Tx) \in M^\perp$.
>    Lấy phần tử tùy ý $m \in M$, tồn tại $u \in H$ sao cho $m = Tu$.
>    Xét tích vô hướng:
>    $$ \langle x - Tx, m \rangle = \langle x - Tx, Tu \rangle = \langle T^*(x - Tx), u \rangle $$
>    Vì $T^* = T$ và $T^2 = T$:
>    $$ T^*(x - Tx) = T(x - Tx) = Tx - T^2x = Tx - Tx = 0 $$
>    Suy ra $\langle x - Tx, m \rangle = \langle 0, u \rangle = 0$ với mọi $m \in M$.
>    Do đó $(x - Tx) \in M^\perp$.
> 
> 3. **Kết luận**:
>    Phần tử $Tx \in M$ và $(x - Tx) \perp M$, theo tính duy nhất của hình chiếu trực giao, $T = P_M$ là hình chiếu trực giao lên $M$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Functional-Analysis]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]