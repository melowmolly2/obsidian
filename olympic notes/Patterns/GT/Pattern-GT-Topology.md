---
title: "[Pattern] Tô-pô Đại Cương & Giải Tích - Không Gian Hausdorff, Tính Compact, Tính Liên Thông & Bổ Đề Urysohn"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/topology
aliases:
  - "[Pattern] Tô-pô đại cương"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Topology]]"
  - "[[Pattern-GT-Metric-Compact]]"
  - "[[Pattern-GT-Functional-Analysis]]"
  - "[[Pattern-GT-Fixed-Point]]"
priority: advanced
study_status: todo
---

# 📐 TÔ-PÔ ĐẠI CƯƠNG & GIẢI TÍCH (TOPOLOGY) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững nền tảng tô-pô trừu tượng cho giải tích hiện đại: Cấu trúc không gian tô-pô $(X, \tau)$, cơ sở và tiền cơ sở, ánh xạ liên tục và phép đồng phôi, các tiên đề tách ($T_1, T_2$ Hausdorff, $T_4$ chuẩn tắc), Bổ đề Urysohn và Định lý thác triển Tietze, Không gian compact và đặc trưng giao hữu hạn (FIP), Định lý Tychonoff, Tính liên thông và liên thông đường, Tô-pô tích và tô-pô thương, Khái niệm đồng luân và nhóm cơ bản $\pi_1(X)$, cùng Định lý điểm bất động Brouwer. Pattern **trừu tượng cao cấp, thường xuyên xuất hiện ở các câu hình học tô-pô và giải tích trừu tượng trong kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 6).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Không gian tô-pô ($(X, \tau)$), tập mở, tập đóng, phần trong ($\operatorname{Int}(A)$), bao đóng ($\overline{A}$), điểm tụ, biên ($\partial A$), cơ sở tô-pô ($\mathcal{B}$), tiền cơ sở, ánh xạ liên tục ($f^{-1}(U)$ mở với mọi $U$ mở), phép đồng phôi (Homeomorphism), không gian con cảm sinh, tô-pô tích (Product Topology), tô-pô thương (Quotient Topology), không gian Hausdorff ($T_2$), không gian chính quy ($T_3$), không gian chuẩn tắc ($T_4$), bổ đề Urysohn, định lý thác triển Tietze, tính compact (mọi phủ mở có phủ con hữu hạn), tính chất giao hữu hạn (Finite Intersection Property - FIP), compact hóa Stone-Čech, định lý Tychonoff, tính liên thông (Connectedness), tính liên thông đường (Path-connectedness), thành phần liên thông, đồng luân (Homotopy), nhóm cơ bản ($\pi_1(X, x_0)$), không gian đơn liên, định lý điểm bất động Brouwer.
- **Dạng toán OLP thường gặp**:
  - Chứng minh một họ tập con là cơ sở của một tô-pô, khảo sát các tính chất tô-pô cảm sinh hoặc tô-pô tích
  - Chứng minh một không gian thỏa mãn tiên đề tách Hausdorff hoặc không gian chuẩn tắc
  - Chứng minh tính compact của một tập hợp thông qua định nghĩa phủ mở hoặc tính chất giao hữu hạn
  - Khảo sát tính liên thông: chứng minh ảnh của một không gian liên thông qua hàm liên tục là một khoảng trên $\mathbb{R}$
  - Chứng minh hai không gian không đồng phôi với nhau bằng cách tìm một bất biến tô-pô phân biệt (như số thành phần liên thông sau khi bỏ 1 điểm, tính compact, nhóm cơ bản)
  - Ứng dụng Bổ đề Urysohn xây dựng hàm số liên tục tách các tập đóng rời nhau
  - Ứng dụng Định lý điểm bất động Brouwer hoặc tính chất liên thông đường để giải các phương trình phi tuyến

---


> [!info] Minh họa trực quan
> ![[viz_olp_topologist_sine.png]]
> *Đường cong sin nhà tô-pô: ví dụ kinh điển liên thông nhưng không liên thông đường*

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Không Gian Tô-pô và Ánh Xạ Liên Tục

> **Định nghĩa**: Một **tô-pô** trên tập hợp $X$ là một họ $\tau$ các tập con của $X$ thỏa mãn 3 tiên đề:
> 1. $\emptyset \in \tau$ và $X \in \tau$.
> 2. Hợp của một họ tùy ý các tập thuộc $\tau$ cũng thuộc $\tau$: $\bigcup_{i \in I} U_i \in \tau$.
> 3. Giao của một họ hữu hạn các tập thuộc $\tau$ cũng thuộc $\tau$: $\bigcap_{i=1}^n U_i \in \tau$.
> Cặp $(X, \tau)$ được gọi là một **không gian tô-pô**. Các phần tử của $\tau$ được gọi là **tập mở**. Phần bù $X \setminus U$ của tập mở gọi là **tập đóng**.

> [!theorem] **Đặc trưng Ánh Xạ Liên Tục và Phép Đồng Phôi**
> Cho ánh xạ $f: X \to Y$ giữa hai không gian tô-pô. Các mệnh đề sau là tương đương:
> 1. $f$ liên tục (tức $f^{-1}(V)$ mở trong $X$ với mọi $V$ mở trong $Y$).
> 2. $f^{-1}(F)$ đóng trong $X$ với mọi $F$ đóng trong $Y$.
> 3. $f(\overline{A}) \subseteq \overline{f(A)}$ với mọi tập con $A \subseteq X$.
> - **Phép đồng phôi (Homeomorphism)**: Một song ánh $f: X \to Y$ sao cho cả $f$ và $f^{-1}$ đều liên tục được gọi là một phép đồng phôi. Hai không gian $X, Y$ được gọi là đồng phôi ($X \cong Y$) nếu tồn tại một phép đồng phôi giữa chúng. Mọi tính chất tô-pô (compact, liên thông, Hausdorff...) đều là **bất biến dưới phép đồng phôi**.

---

### 2.2. Các Tiên Đề Tách ($T_0, T_1, T_2, T_3, T_4$)

| Tiên đề | Tên gọi chuẩn | Định nghĩa toán học tường minh | Ý nghĩa và Mối quan hệ |
|---------|---------------|--------------------------------|------------------------|
| **$T_0$** | Kolmogorov | $\forall x \neq y$, tồn tại tập mở chứa đúng một trong hai điểm | Mức phân biệt yếu nhất |
| **$T_1$** | Fréchet | $\forall x \neq y$, $\exists U$ mở chứa $x$ không chứa $y$, và $\exists V$ mở chứa $y$ không chứa $x$ | Tương đương: Mọi tập đơn tử $\{x\}$ là tập đóng |
| **$T_2$** | **Hausdorff** | $\forall x \neq y$, tồn tại hai tập mở rời nhau $U, V$ sao cho $x \in U, y \in V$ ($U \cap V = \emptyset$) | Dãy hội tụ có giới hạn duy nhất! Mọi không gian metric đều là Hausdorff |
| **$T_3$** | Regular ($T_1 + T_3$) | $T_1$ và với mọi tập đóng $F$ cùng điểm $x \notin F$, tồn tại 2 tập mở rời nhau $U, V$ chứa $x$ và $F$ | Tách điểm khỏi tập đóng |
| **$T_4$** | **Chuẩn tắc (Normal)** | $T_1$ và với mọi cặp tập đóng rời nhau $A \cap B = \emptyset$, tồn tại 2 tập mở rời nhau $U \cap V = \emptyset$ chứa $A \subseteq U$ và $B \subseteq V$ | Nền tảng của giải tích hàm. Mọi không gian metric đều là chuẩn tắc ($T_4$) |

> [!important] **Thứ bậc chặt chẽ**:
> $$ \text{Không gian Metric} \implies T_4 \text{ (Chuẩn tắc)} \implies T_3 \implies T_2 \text{ (Hausdorff)} \implies T_1 \implies T_0 $$

---

### 2.3. Bổ Đề Urysohn và Định Lý Thác Triển Tietze

> [!theorem] **Bổ đề Urysohn (Urysohn's Lemma)**
> Cho $X$ là một không gian tô-pô chuẩn tắc ($T_4$).
> Với mọi cặp tập con đóng rời nhau $A, B \subseteq X$ ($A \cap B = \emptyset$), luôn **tồn tại một hàm số liên tục**:
> $$ f: X \to [0, 1] $$
> sao cho:
> $$ f(x) = 0 \quad (\forall x \in A), \qquad \text{và} \qquad f(x) = 1 \quad (\forall x \in B) $$

> [!theorem] **Định lý Thác triển Tietze (Tietze Extension Theorem)**
> Cho $X$ là không gian tô-pô chuẩn tắc ($T_4$) và $A \subseteq X$ là một tập con đóng.
> Mọi hàm số liên tục $f: A \to \mathbb{R}$ (hoặc $f: A \to [a, b]$) đều **có thể thác triển liên tục** lên toàn bộ không gian $X$, tức tồn tại hàm số liên tục $F: X \to \mathbb{R}$ sao cho:
> $$ F(x) = f(x) \quad (\forall x \in A) $$
> Hơn nữa, nếu $f$ bị chặn bởi $M$ trên $A$, thì $F$ cũng bị chặn bởi $M$ trên toàn bộ $X$: $\sup_{x \in X} |F(x)| = \sup_{a \in A} |f(a)|$.

---

### 2.4. Tính Compact trong Không Gian Tô-pô

> **Định nghĩa**: Một không gian tô-pô $X$ được gọi là **compact** nếu từ mọi phủ mở $\mathcal{U} = \{U_i\}_{i \in I}$ của $X$ ($X = \bigcup_{i \in I} U_i$), luôn trích ra được một **phủ con hữu hạn**:
> $$ X = U_{i_1} \cup U_{i_2} \cup \dots \cup U_{i_k} $$

> [!theorem] **Các Định lý Cốt lõi về Tính Compact**
> 1. **Đặc trưng Giao hữu hạn (Finite Intersection Property - FIP)**:
>    Không gian $X$ là compact khi và chỉ khi mọi họ các tập đóng $\{F_i\}_{i \in I}$ có tính chất giao hữu hạn (mọi giao hữu hạn $\bigcap_{j=1}^m F_{i_j} \neq \emptyset$) thì có giao toàn thể khác rỗng: $\bigcap_{i \in I} F_i \neq \emptyset$.
> 2. **Tập con compact trong Hausdorff**:
>    Nếu $X$ là không gian Hausdorff và $K \subseteq X$ compact, thì $K$ là **tập đóng** trong $X$.
> 3. **Compact và Chuẩn tắc**:
>    Mọi không gian Hausdorff compact đều là **không gian chuẩn tắc ($T_4$)**.
> 4. **Bảo toàn qua ánh xạ liên tục**:
>    Nếu $f: X \to Y$ liên tục và $X$ compact thì ảnh $f(X)$ là compact trong $Y$.
> 5. **Định lý Đồng phôi Tự động**:
>    Nếu $f: X \to Y$ là một song ánh liên tục từ không gian **compact** $X$ vào không gian **Hausdorff** $Y$, thì $f$ tự động là một **phép đồng phôi** ($f^{-1}$ tự động liên tục)!
> 6. **Định lý Tychonoff**:
>    Tích tô-pô của một họ tùy ý (kể cả vô hạn không đếm được) các không gian tô-pô compact là một không gian compact.

---

### 2.5. Tính Liên Thông và Liên Thông Đường

- **Không gian liên thông (Connected space)**: Không gian $X$ được gọi là **liên thông** nếu không thể phân tích $X$ thành hợp của hai tập mở rời nhau và khác rỗng:
  $$ X = U \cup V, \quad U \cap V = \emptyset, \quad U \neq \emptyset, V \neq \emptyset \quad (\text{Vô nghiệm}) $$
  Tương đương: Các tập con duy nhất của $X$ vừa đóng vừa mở (clopen) chỉ là $\emptyset$ và chính $X$.
- **Không gian liên thông đường (Path-connected space)**: Không gian $X$ được gọi là **liên thông đường** nếu với mọi cặp điểm $x, y \in X$, tồn tại một ánh xạ liên tục (đường đi) $\gamma: [0, 1] \to X$ sao cho $\gamma(0) = x$ và $\gamma(1) = y$.
- **Mối quan hệ**:
  $$ \text{Liên thông đường} \implies \text{Liên thông} $$
  (Chiều ngược lại nói chung không đúng, ví dụ đường cong sin của nhà tô-pô học: $S = \{(x, \sin(1/x)) \mid x \in (0, 1]\} \cup \{(0, y) \mid y \in [-1, 1]\}$ liên thông nhưng không liên thông đường).

> [!theorem] **Định lý Giá trị Trung gian Tổng quát**
> Nếu $X$ là không gian liên thông và $f: X \to \mathbb{R}$ là ánh xạ liên tục, thì ảnh $f(X)$ là một **khoảng** trên đường thẳng thực $\mathbb{R}$.
> Do đó, nếu $a, b \in f(X)$ và $a < c < b$, thì luôn tồn tại điểm $x_0 \in X$ sao cho $f(x_0) = c$.

---

### 2.6. Đồng Luân, Nhóm Cơ Bản và Định Lý Brouwer

- **Đồng luân (Homotopy)**: Hai đường đi $\gamma_0, \gamma_1: [0, 1] \to X$ có cùng điểm đầu $x$ và điểm cuối $y$ được gọi là đồng luân với nhau (ký hiệu $\gamma_0 \simeq \gamma_1$) nếu tồn tại ánh xạ liên tục $H: [0, 1] \times [0, 1] \to X$ sao cho $H(s, 0) = \gamma_0(s)$, $H(s, 1) = \gamma_1(s)$, $H(0, t) = x$, $H(1, t) = y$.
- **Nhóm cơ bản (Fundamental Group)**: Tập hợp các lớp đồng luân của các đường vòng (loop) xuất phát và kết thúc tại điểm gốc $x_0$, trang bị phép nhân ghép đường đi, tạo thành một nhóm ký hiệu là $\pi_1(X, x_0)$.
  - Đường tròn đơn vị: $\pi_1(S^1) \cong \mathbb{Z}$.
  - Mặt cầu hai chiều: $\pi_1(S^2) \cong \{0\}$ (đơn liên).
  - Hình xuyến: $\pi_1(T^2) \cong \mathbb{Z} \times \mathbb{Z}$.
  - Không gian Euclid $\mathbb{R}^n$: $\pi_1(\mathbb{R}^n) \cong \{0\}$.

> [!theorem] **Định lý Điểm Bất Động Brouwer (Brouwer Fixed Point Theorem)**
> Cho $\mathbb{D}^n = \{x \in \mathbb{R}^n \mid \|x\| \le 1\}$ là quả cầu đóng đơn vị trong $\mathbb{R}^n$.
> Mọi ánh xạ liên tục $f: \mathbb{D}^n \to \mathbb{D}^n$ đều có **ít nhất một điểm bất động**:
> $$ \exists x_0 \in \mathbb{D}^n: \quad f(x_0) = x_0 $$
> *Chứng minh tô-pô*: Dựa vào tính chất không tồn tại phép co rút liên tục từ hình đĩa $\mathbb{D}^2$ lên biên đường tròn $S^1$ ($\pi_1(S^1) \cong \mathbb{Z} \neq \{0\}$).

---

## 3. THUẬT TOÁN PHÂN LOẠI VÀ CHỨNG MINH TÔ-PÔ

```mermaid
graph TD
    A[Bài toán Tô-pô OLP] --> B{Mục tiêu chứng minh là gì?}
    B -- Chứng minh hai không gian không đồng phôi X != Y --> C[Tìm bất biến tô-pô phân biệt: Compact, Liên thông, Bỏ 1 điểm, pi_1]
    B -- Chứng minh hàm f là đồng phôi --> D[Kiểm tra: f là song ánh liên tục, X compact và Y Hausdorff]
    B -- Tồn tại hàm liên tục tách tập --> E[Áp dụng Bổ đề Urysohn hoặc Thác triển Tietze trên T_4]
    B -- Tồn tại điểm nghiệm f x = x --> F[Dùng Định lý Brouwer trên tập lồi compact hoặc tính liên thông]
    B -- Chứng minh tập con là tập đóng --> G[Chứng minh tập đó là compact trong không gian Hausdorff]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Chứng minh Đường Tròn $S^1$ Không Đồng Phôi với Đoạn Thẳng $[0, 1]$ và Đường Thẳng $\mathbb{R}$
> **Đề bài**: Chứng minh rằng:
> 1. Đường tròn đơn vị $S^1 = \{(x, y) \in \mathbb{R}^2 \mid x^2 + y^2 = 1\}$ không đồng phôi với đường thẳng thực $\mathbb{R}$.
> 2. Đường tròn $S^1$ không đồng phôi với đoạn thẳng đóng $[0, 1]$.
> 
> **Lời giải**:
> 1. **Chứng minh $S^1 \not\cong \mathbb{R}$ bằng Bất biến Compact**:
>    - Trong không gian $\mathbb{R}^2$, tập $S^1$ là tập đóng (nghịch ảnh của $\{1\}$ qua hàm đa thức liên tục $x^2 + y^2$) và bị chặn (bán kính bằng 1). Theo **Định lý Heine-Borel**, $S^1$ là một không gian **compact**.
>    - Ngược lại, tập $\mathbb{R}$ không bị chặn, do đó $\mathbb{R}$ **không compact** (phủ mở $\{(-n, n)\}_{n=1}^\infty$ không có phủ con hữu hạn).
>    - Vì tính compact là một **bất biến tô-pô** (ảnh liên tục của một không gian compact bắt buộc phải compact), nên không thể tồn tại bất kỳ phép đồng phôi nào giữa $S^1$ và $\mathbb{R}$.
>    - Vậy $S^1 \not\cong \mathbb{R}$.
> 
> 2. **Chứng minh $S^1 \not\cong [0, 1]$ bằng Phương pháp Cắt Điểm (Cut-point)**:
>    - Cả $S^1$ và $[0, 1]$ đều là các không gian compact và liên thông, nên không thể dùng tính compact để phân biệt.
>    - Ta sử dụng bất biến tô-pô: **Tính liên thông sau khi bỏ đi một điểm**.
>    - Giả sử phản chứng rằng tồn tại một phép đồng phôi $f: S^1 \to [0, 1]$.
>    - Chọn điểm $p = \frac{1}{2} \in (0, 1)$. Khi đó tập $[0, 1] \setminus \{p\} = [0, 1/2) \cup (1/2, 1]$ là hợp của hai khoảng mở rời nhau và khác rỗng trong không gian con, do đó $[0, 1] \setminus \{p\}$ **không liên thông** (bị tách thành đúng 2 thành phần liên thông).
>    - Đặt $q = f^{-1}(p) \in S^1$.
>    - Khi đó thu hẹp ánh xạ $f|_{S^1 \setminus \{q\}}: S^1 \setminus \{q\} \to [0, 1] \setminus \{p\}$ cũng là một phép đồng phôi.
>    - Tuy nhiên, đường tròn $S^1$ bỏ đi một điểm $q$ là một cung tròn mở đồng phôi với khoảng mở $(0, 1)$, do đó $S^1 \setminus \{q\}$ là một không gian **liên thông**!
>    - Phép đồng phôi biến một không gian liên thông ($S^1 \setminus \{q\}$) thành một không gian không liên thông ($[0, 1] \setminus \{p\}$) là điều vô lý!
> 
> **Kết luận**: $S^1$ không đồng phôi với $\mathbb{R}$ và cũng không đồng phôi với $[0, 1]$.

---

### Ví dụ 2: Định lý Đồng phôi Tự động giữa Compact và Hausdorff
> **Đề bài**: Cho $X$ là một không gian tô-pô compact và $Y$ là một không gian tô-pô Hausdorff. Cho $f: X \to Y$ là một song ánh liên tục. Chứng minh rằng $f$ là một phép đồng phôi.
> 
> **Lời giải**:
> 1. Vì $f$ là song ánh liên tục, ta chỉ cần chứng minh rằng ánh xạ ngược $f^{-1}: Y \to X$ là liên tục.
> 2. Theo định lý đặc trưng của ánh xạ liên tục, $f^{-1}$ liên tục khi và chỉ khi nghịch ảnh của mọi tập đóng qua $f^{-1}$ là tập đóng trong $Y$.
>    Mà $(f^{-1})^{-1}(F) = f(F)$.
>    Do đó, ta cần chứng minh rằng: *Với mọi tập đóng $F \subseteq X$, ảnh $f(F)$ là tập đóng trong $Y$* (tức $f$ là một **ánh xạ đóng**).
> 3. Lấy $F \subseteq X$ là một tập con đóng bất kỳ của $X$:
>    - Vì $X$ là không gian compact và $F$ là tập con đóng của không gian compact, nên $F$ là **compact**.
>    - Vì $f: X \to Y$ là ánh xạ liên tục, ảnh của một tập compact qua hàm liên tục là compact. Do đó $f(F)$ là một tập con **compact** trong $Y$.
>    - Mặt khác, theo giả thiết $Y$ là một không gian **Hausdorff**. Ta biết rằng: *Mọi tập con compact trong không gian Hausdorff đều là tập đóng*.
>    - Do đó, $f(F)$ là một **tập đóng** trong $Y$.
> 4. Vì ảnh của mọi tập đóng $F$ đều là tập đóng, ánh xạ $f$ là ánh xạ đóng.
>    Điều này kéo theo $f^{-1}$ liên tục.
> 
> **Kết luận**: Song ánh liên tục $f$ có ánh xạ ngược $f^{-1}$ liên tục, do đó $f$ là một phép đồng phôi.

---

### Ví dụ 3: Ứng dụng Bổ đề Urysohn Tách Tập Đóng trong Không Gian Metric
> **Đề bài**: Cho $(X, d)$ là một không gian metric và $A, B$ là hai tập con đóng rời nhau trong $X$ ($A \cap B = \emptyset$). Hãy xây dựng tường minh một hàm số liên tục $f: X \to [0, 1]$ thỏa mãn $f(x) = 0$ với mọi $x \in A$ và $f(x) = 1$ với mọi $x \in B$.
> 
> **Lời giải**:
> 1. Với mỗi tập con $S \subseteq X$ và điểm $x \in X$, khoảng cách từ $x$ đến $S$ được định nghĩa bởi:
>    $$ d(x, S) = \inf_{s \in S} d(x, s) $$
> 2. Hàm khoảng cách $x \mapsto d(x, S)$ là một hàm liên tục Lipschitz (với hằng số Lipschitz bằng 1):
>    $$ |d(x, S) - d(y, S)| \le d(x, y) \quad (\forall x, y \in X) $$
> 3. Vì $A$ và $B$ là các tập đóng:
>    - $d(x, A) = 0 \iff x \in \overline{A} = A$.
>    - $d(x, B) = 0 \iff x \in \overline{B} = B$.
> 4. Vì $A \cap B = \emptyset$, với mọi $x \in X$, điểm $x$ không thể vừa thuộc $A$ vừa thuộc $B$.
>    Do đó:
>    $$ d(x, A) + d(x, B) > 0 \quad (\forall x \in X) $$
> 5. Xây dựng hàm số:
>    $$ f(x) = \frac{d(x, A)}{d(x, A) + d(x, B)} $$
> 6. Kiểm tra các điều kiện:
>    - Mẫu số liên tục và luôn dương ngặt trên $X$, tử số liên tục, do đó $f: X \to \mathbb{R}$ là hàm số **liên tục**.
>    - Rõ ràng $0 \le d(x, A) \le d(x, A) + d(x, B)$, do đó $0 \le f(x) \le 1$ với mọi $x \in X$.
>    - Nếu $x \in A$: $d(x, A) = 0$ và $d(x, B) > 0 \implies f(x) = \frac{0}{0 + d(x, B)} = 0$.
>    - Nếu $x \in B$: $d(x, B) = 0$ và $d(x, A) > 0 \implies f(x) = \frac{d(x, A)}{d(x, A) + 0} = 1$.
> 
> **Kết luận**: Hàm số $f(x) = \frac{d(x, A)}{d(x, A) + d(x, B)}$ là hàm liên tục cần tìm, chứng minh trực tiếp tính chất $T_4$ của mọi không gian metric.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Tô-pô**
> - ❌ **Ngộ nhận rằng song ánh liên tục luôn là đồng phôi**:
>   Song ánh liên tục $f: X \to Y$ nói chung **không phải** là đồng phôi! Ví dụ ánh xạ $f: [0, 2\pi) \to S^1, t \mapsto e^{it}$ là song ánh liên tục nhưng ánh xạ ngược không liên tục tại $1$. Chỉ khi $X$ compact và $Y$ Hausdorff thì điều này mới tự động đúng!
> - ❌ **Đánh đồng tập đóng + bị chặn với tập compact**:
>   Mệnh đề "Compact $\iff$ Đóng và Bị chặn" (Heine-Borel) **chỉ đúng trong $\mathbb{R}^n$ hữu hạn chiều**! Trong không gian metric vô hạn chiều (như $\ell^2$ hoặc $C[0, 1]$), quả cầu đóng đơn vị bị chặn nhưng KHÔNG compact!
> - ❌ **Cho rằng tập con compact luôn đóng**:
>   Tập con compact chỉ được đảm bảo là tập đóng khi không gian chứa nó là **Hausdorff** ($T_2$). Trong không gian không Hausdorff, tập compact hoàn toàn có thể không đóng!
> - ❌ **Nhầm lẫn giữa liên thông và liên thông đường**:
>   Liên thông đường luôn kéo theo liên thông, nhưng liên thông **không suy ra** liên thông đường (phản ví dụ đường cong sin của nhà tô-pô học).

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $X$ là một không gian tô-pô compact và $f: X \to X$ là một ánh xạ liên tục.
> Đặt $X_1 = f(X)$ và định nghĩa quy nạp $X_{n+1} = f(X_n)$ với mọi $n \ge 1$.
> 1. Chứng minh rằng mỗi tập $X_n$ là một tập con compact khác rỗng của $X$ và $X_1 \supseteq X_2 \supseteq X_3 \supseteq \dots$
> 2. Đặt $A = \bigcap_{n=1}^\infty X_n$. Chứng minh rằng $A$ là một tập compact khác rỗng và thỏa mãn $f(A) = A$.
> 
> **Lời giải**:
> 1. **Khảo sát dãy tập $\{X_n\}$**:
>    - Vì $X \neq \emptyset$ và compact, ảnh liên tục $X_1 = f(X)$ là tập con compact khác rỗng của $X$.
>    - Bằng quy nạp, nếu $X_n$ compact khác rỗng thì $X_{n+1} = f(X_n)$ cũng là tập compact khác rỗng (ảnh liên tục của tập compact).
>    - Mặt khác, vì $X_1 = f(X) \subseteq X$, ta có:
>      $$ X_2 = f(X_1) \subseteq f(X) = X_1 $$
>    - Tác động lặp ánh xạ $f$, ta thu được dãy các tập con lồng nhau:
>      $$ X \supseteq X_1 \supseteq X_2 \supseteq X_3 \supseteq \dots \supseteq X_n \supseteq X_{n+1} \supseteq \dots $$
> 
> 2. **Chứng minh $A \neq \emptyset$ và $A$ compact**:
>    - Xét họ các tập con compact $\{X_n\}_{n=1}^\infty$.
>    - Lấy một họ con hữu hạn bất kỳ $\{X_{n_1}, X_{n_2}, \dots, X_{n_k}\}$ với $n_1 < n_2 < \dots < n_k$.
>      Do tính chất lồng nhau:
>      $$ \bigcap_{j=1}^k X_{n_j} = X_{n_k} \neq \emptyset $$
>    - Như vậy họ $\{X_n\}_{n=1}^\infty$ có **tính chất giao hữu hạn (FIP)**.
>    - Vì không gian $X$ compact và mỗi $X_n$ là tập đóng trong $X$ (nếu $X$ Hausdorff; trong trường hợp tổng quát không gian con $X_1$ compact thì giao lồng nhau của các tập compact luôn khác rỗng), theo **Đặc trưng Giao hữu hạn của Không gian Compact**:
>      $$ A = \bigcap_{n=1}^\infty X_n \neq \emptyset $$
>    - Giao của một họ tùy ý các tập đóng là tập đóng, và tập con đóng của không gian compact là compact. Do đó $A$ là một tập compact khác rỗng.
> 
> 3. **Chứng minh $f(A) = A$**:
>    - **Chiều thuận ($f(A) \subseteq A$)**:
>      Lấy $y \in f(A)$, tồn tại $x \in A$ sao cho $y = f(x)$.
>      Vì $x \in A = \bigcap_{n=1}^\infty X_n$, ta có $x \in X_n$ với mọi $n \ge 1$.
>      Do đó $y = f(x) \in f(X_n) = X_{n+1}$ với mọi $n \ge 1$.
>      Mặt khác $y = f(x) \in f(X) = X_1$.
>      Suy ra $y \in X_n$ với mọi $n \ge 1$, tức $y \in \bigcap_{n=1}^\infty X_n = A$.
>      Vậy $f(A) \subseteq A$.
>    - **Chiều đảo ($A \subseteq f(A)$)**:
>      Lấy $y \in A$ tùy ý. Ta cần chứng minh tồn tại $x \in A$ sao cho $f(x) = y$.
>      Với mỗi $n \ge 1$, vì $y \in A \subseteq X_{n+1} = f(X_n)$, tập nghịch ảnh:
>      $$ F_n = X_n \cap f^{-1}(\{y\}) $$
>      là khác rỗng ($F_n \neq \emptyset$).
>      Vì $f$ liên tục và $\{y\}$ đóng (nếu $X$ Hausdorff) hoặc $f^{-1}(\{y\})$ đóng trong $X_n$, $F_n$ là tập con compact khác rỗng của $X$.
>      Hơn nữa, vì $X_n \supseteq X_{n+1}$, ta có $F_n \supseteq F_{n+1}$.
>      Dãy $\{F_n\}_{n=1}^\infty$ là một dãy các tập compact khác rỗng lồng nhau.
>      Áp dụng lại tính chất giao hữu hạn, ta có:
>      $$ \bigcap_{n=1}^\infty F_n \neq \emptyset $$
>      Lấy $x \in \bigcap_{n=1}^\infty F_n$. Khi đó:
>      - $x \in X_n$ với mọi $n \implies x \in \bigcap X_n = A$.
>      - $x \in f^{-1}(\{y\}) \implies f(x) = y$.
>      Do đó $y = f(x) \in f(A)$.
>      Vậy $A \subseteq f(A)$.
> 
> **Kết luận**: $A$ là tập compact khác rỗng thỏa mãn $f(A) = A$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Topology]]
- **Chuyên đề Không gian Metric & Tính Compact**: [[Pattern-GT-Metric-Compact]]
- **Chuyên đề Giải tích Hàm**: [[Pattern-GT-Functional-Analysis]]
- **Chuyên đề Điểm Bất Động**: [[Pattern-GT-Fixed-Point]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#5️⃣ KHÔNG GIAN METRIC & COMPAC (Chuyên sâu - Khó)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]
