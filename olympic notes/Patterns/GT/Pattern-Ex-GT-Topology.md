---
title: "[Pattern-Ex] Tô-pô Đại Cương & Giải Tích - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/topology
aliases:
  - "[Pattern-Ex] Tô-pô đại cương"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Topology]]"
  - "[[Pattern-GT-Metric-Compact]]"
  - "[[Pattern-GT-Functional-Analysis]]"
priority: advanced
study_status: todo
---

# 🎯 TÔ-PÔ ĐẠI CƯƠNG & GIẢI TÍCH - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Không gian Hausdorff / Tính Compact / Tính Liên thông / Bổ đề Urysohn trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | Kỷ yếu 2023 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=28\|OTSV2023_Ky_yeu.pdf]] | 28 | ⭐⭐⭐ | | | Song ánh liên tục từ Compact vào Hausdorff là đồng phôi |
| 2 | Kỷ yếu 2022 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=16\|OTSV2022_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | Tính liên thông và Định lý giá trị trung gian tổng quát |
| 3 | Kỷ yếu 2019 | GT Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=14\|OTSV2019_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Tô-pô thương: Dán hai đầu mút của $[0, 1]$ thành $S^1$ |
| 4 | Kỷ yếu 2018 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=12\|OTSV2018_Ky_yeu.pdf]] | 12 | ⭐⭐ | | | Bất biến tô-pô phân biệt $S^1$ và $[0, 1]$ qua cắt điểm |
| 5 | `Tai Lieu Giai Tich.pdf` | Giao lồng nhau của các tập compact khác rỗng | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=100\|Tai Lieu Giai Tich.pdf]] | 100 | ⭐⭐ | | | Tính chất giao hữu hạn (FIP) |
| 6 | Tuyển tập OLP | Chứng minh $\mathbb{R}^n$ không đồng phôi với $\mathbb{R}^m$ ($n \neq m$) | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Trường hợp $n=1, m>1$ qua cắt điểm |
| 7 | Tuyển tập OLP | Xây dựng hàm tách Urysohn trong không gian metric | Tuyển chọn OLP | - | ⭐⭐ | | | $f(x) = \frac{d(x, A)}{d(x, A) + d(x, B)}$ |
| 8 | Tuyển tập OLP | Điểm bất động trên tập compact liên thông | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Định lý điểm bất động Brouwer |
| 9 | Tuyển tập OLP | Đặc trưng Hausdorff qua đường chéo $\Delta$ đóng | Tuyển chọn OLP | - | ⭐⭐ | | | $\Delta = \{(x, x)\} \subset X \times X$ đóng |
| 10 | Chuyên sâu | Định lý Tychonoff cho tích hai không gian compact | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Kỹ thuật lát cắt (Tube Lemma) |
| 11 | Munkres | Đường cong sin của nhà tô-pô (Liên thông nhưng không liên thông đường) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Munkres / Berkeley | Định lý điểm bất động Banach và phản ví dụ co yếu | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Munkres / Berkeley | Định lý phạm trù Baire và $\mathbb{Q}$ không là tập $G_\delta$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Munkres | Bổ đề số Lebesgue và Định lý Heine–Cantor | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley / IMC | Tính chất tô-pô của $\operatorname{GL}_n(\mathbb{R})$ và $O(n)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Song ánh Liên tục từ Compact vào Hausdorff (Kỷ yếu 2023 GT Bảng B C3)
**Đề bài**: Cho $f: X \to Y$ là một song ánh liên tục. Giả sử $X$ là không gian compact và $Y$ là không gian Hausdorff. Chứng minh rằng $f$ là một phép đồng phôi.

> [!hint]- Hướng dẫn
> 1. Để chứng minh $f$ là đồng phôi, ta cần chứng minh $f^{-1}$ liên tục, tương đương với việc chứng minh $f$ là một **ánh xạ đóng** (ảnh của mọi tập đóng là tập đóng).
> 2. Lấy $F \subseteq X$ là một tập đóng bất kỳ.
> 3. Vì $X$ compact và $F$ đóng, $F$ là tập con **compact** của $X$.
> 4. Do $f$ liên tục, ảnh $f(F)$ là tập con **compact** trong $Y$.
> 5. Vì $Y$ là không gian **Hausdorff**, mọi tập con compact của $Y$ đều là **tập đóng**. Do đó $f(F)$ đóng trong $Y$.
> 6. Vì $f$ là ánh xạ đóng và là song ánh, ánh xạ ngược $f^{-1}$ liên tục.
> 7. **Kết luận**: $f$ là một phép đồng phôi.
>
---

### Bài 2: Tính Liên thông và Định lý Giá trị Trung gian (Kỷ yếu 2022 GT Bảng A C3)
**Đề bài**: Cho $X$ là không gian liên thông và $f: X \to \mathbb{R}$ là hàm số liên tục. Chứng minh rằng nếu tồn tại $x_1, x_2 \in X$ sao cho $f(x_1) < 0$ và $f(x_2) > 0$, thì tồn tại $x_0 \in X$ sao cho $f(x_0) = 0$.

> [!hint]- Hướng dẫn
> 1. Vì $X$ là không gian liên thông và $f$ liên tục, tập ảnh $f(X)$ là một tập con **liên thông** của $\mathbb{R}$.
> 2. Các tập con liên thông duy nhất của $\mathbb{R}$ là các **khoảng** (đoạn, nửa khoảng, khoảng mở).
> 3. Do $f(x_1) < 0$ và $f(x_2) > 0$, cả hai số $f(x_1)$ và $f(x_2)$ đều thuộc khoảng $f(X)$.
> 4. Vì một khoảng chứa hai điểm thì chứa toàn bộ đoạn thẳng nối hai điểm đó:
>    $$ [f(x_1), f(x_2)] \subseteq f(X) $$
> 5. Vì $0 \in [f(x_1), f(x_2)]$, suy ra $0 \in f(X)$.
> 6. Do đó tồn tại điểm $x_0 \in X$ sao cho $f(x_0) = 0$.
>
---

### Bài 3: Tô-pô Thương Tạo Thành Đường Tròn (Kỷ yếu 2019 GT Bảng B C1)
**Đề bài**: Trên đoạn $I = [0, 1]$, xét quan hệ tương đương $\sim$ xác định bởi: $0 \sim 1$ và $x \sim x$ với mọi $x \in (0, 1)$. Chứng minh rằng không gian thương $I / \sim$ đồng phôi với đường tròn đơn vị $S^1 = \{z \in \mathbb{C} \mid |z| = 1\}$.

> [!hint]- Hướng dẫn
> 1. Xét ánh xạ $g: [0, 1] \to S^1$ xác định bởi $g(t) = e^{2\pi i t}$.
> 2. Hàm $g$ rõ ràng là một toàn ánh liên tục từ $[0, 1]$ lên $S^1$.
> 3. Xét quan hệ tương đương cảm sinh bởi $g$:
>    $g(t_1) = g(t_2) \iff e^{2\pi i t_1} = e^{2\pi i t_2} \iff t_1 - t_2 \in \mathbb{Z}$.
>    Trên $[0, 1]$, điều này chỉ xảy ra khi $t_1 = t_2$ hoặc $\{t_1, t_2\} = \{0, 1\}$.
>    Do đó các lớp tương đương của $\sim$ trùng khớp hoàn toàn với các thớ (fibers) của $g$.
> 4. Theo tính chất phổ dụng của tô-pô thương, $g$ cảm sinh một song ánh liên tục duy nhất:
>    $$ \bar{g}: I / \sim \ \to S^1 $$
> 5. Kiểm tra điều kiện đồng phôi tự động:
>    - Không gian thương $I / \sim$ là ảnh liên tục của không gian compact $[0, 1]$ qua phép chiếu chính tắc $\pi$, nên $I / \sim$ là **compact**.
>    - Đường tròn $S^1 \subset \mathbb{C}$ là không gian metric nên là **Hausdorff**.
> 6. Theo định lý ở Bài 1, song ánh liên tục $\bar{g}$ từ không gian compact vào không gian Hausdorff là một **phép đồng phôi**.
> 7. **Kết luận**: $I / \sim \ \cong S^1$.
>
---

### Bài 4: Phân biệt Tô-pô qua Cắt Điểm (Kỷ yếu 2018 GT Bảng A C2)
**Đề bài**: Chứng minh rằng đoạn thẳng $[0, 1]$ không đồng phôi với hình tròn đóng $\mathbb{D}^2 = \{(x, y) \in \mathbb{R}^2 \mid x^2 + y^2 \le 1\}$.

> [!hint]- Hướng dẫn
> 1. Cả hai không gian đều là compact và liên thông, không thể phân biệt bằng hai tính chất này.
> 2. Dùng phương pháp cắt điểm:
>    - Trong không gian $[0, 1]$, chọn điểm $p = \frac{1}{2}$. Khi đó tập $[0, 1] \setminus \{p\} = [0, 1/2) \cup (1/2, 1]$ là **không liên thông**.
>    - Trong không gian hình tròn đóng $\mathbb{D}^2$, lấy bất kỳ điểm $q \in \mathbb{D}^2$.
>      Tập $\mathbb{D}^2 \setminus \{q\}$ luôn là một không gian **liên thông đường**, do đó luôn **liên thông**!
> 3. Nếu tồn tại một phép đồng phôi $f: [0, 1] \to \mathbb{D}^2$, thì $f$ sẽ cảm sinh một phép đồng phôi giữa $[0, 1] \setminus \{1/2\}$ (không liên thông) và $\mathbb{D}^2 \setminus \{f(1/2)\}$ (liên thông), mâu thuẫn!
> 4. **Kết luận**: $[0, 1] \not\cong \mathbb{D}^2$.
>
---

### Bài 6: $\mathbb{R}$ Không Đồng Phôi với $\mathbb{R}^n$ ($n \ge 2$) (Tuyển tập OLP)
**Đề bài**: Chứng minh rằng đường thẳng thực $\mathbb{R}$ không đồng phôi với mặt phẳng $\mathbb{R}^2$.

> [!hint]- Hướng dẫn
> 1. Giả sử phản chứng tồn tại phép đồng phôi $f: \mathbb{R} \to \mathbb{R}^2$.
> 2. Chọn một điểm tùy ý $x_0 \in \mathbb{R}$ (chẳng hạn $x_0 = 0$).
>    Đặt $y_0 = f(x_0) \in \mathbb{R}^2$.
> 3. Khi đó ánh xạ thu hẹp:
>    $$ f|_{\mathbb{R} \setminus \{x_0\}}: \mathbb{R} \setminus \{x_0\} \to \mathbb{R}^2 \setminus \{y_0\} $$
>    cũng là một phép đồng phôi.
> 4. Tuy nhiên:
>    - $\mathbb{R} \setminus \{x_0\} = (-\infty, x_0) \cup (x_0, +\infty)$ gồm hai thành phần liên thông rời nhau, nên **không liên thông**.
>    - Mặt phẳng bỏ đi một điểm $\mathbb{R}^2 \setminus \{y_0\}$ là một không gian **liên thông đường**, do đó **liên thông** (với mọi hai điểm $A, B$, nếu đoạn thẳng nối $A, B$ đi qua $y_0$, ta luôn có thể đi vòng qua một đường gấp khúc tránh $y_0$).
> 5. Mâu thuẫn này chứng minh rằng $\mathbb{R} \not\cong \mathbb{R}^2$.
>    Tổng quát: $\mathbb{R} \not\cong \mathbb{R}^n$ với mọi $n \ge 2$.
>
---

### Bài 9: Đặc trưng Hausdorff qua Đường Chéo Đóng (Tuyển tập OLP)
**Đề bài**: Cho $X$ là một không gian tô-pô. Xét tập đường chéo $\Delta = \{(x, x) \in X \times X \mid x \in X\}$ trong không gian tích $X \times X$. Chứng minh rằng $X$ là không gian Hausdorff khi và chỉ khi $\Delta$ là tập đóng trong $X \times X$.

> [!hint]- Hướng dẫn
> 1. **Chiều thuận ($\implies$)**:
>    - Giả sử $X$ là Hausdorff. Ta chứng minh phần bù $(X \times X) \setminus \Delta$ là tập mở.
>    - Lấy $(x, y) \in (X \times X) \setminus \Delta$, suy ra $x \neq y$.
>    - Vì $X$ là Hausdorff, tồn tại hai tập mở rời nhau $U, V \subseteq X$ sao cho $x \in U, y \in V$ và $U \cap V = \emptyset$.
>    - Xét tập mở $U \times V$ trong tô-pô tích $X \times X$:
>      Rõ ràng $(x, y) \in U \times V$.
>      Nếu tồn tại $(z, z) \in (U \times V) \cap \Delta$, thì $z \in U$ và $z \in V$, suy ra $z \in U \cap V = \emptyset$, vô lý!
>      Do đó $(U \times V) \cap \Delta = \emptyset \implies U \times V \subseteq (X \times X) \setminus \Delta$.
>    - Vì quanh mỗi điểm $(x, y)$ tồn tại một lân cận mở nằm trọn trong $(X \times X) \setminus \Delta$, tập này là mở, do đó $\Delta$ là tập đóng.
> 2. **Chiều đảo ($\Longleftarrow$)**:
>    - Giả sử $\Delta$ đóng trong $X \times X$. Khi đó $(X \times X) \setminus \Delta$ là tập mở.
>    - Lấy $x, y \in X$ với $x \neq y$. Khi đó $(x, y) \in (X \times X) \setminus \Delta$.
>    - Theo định nghĩa cơ sở tô-pô tích, tồn tại tập mở cơ sở $U \times V$ sao cho:
>      $$ (x, y) \in U \times V \subseteq (X \times X) \setminus \Delta $$
>    - Vì $U \times V \cap \Delta = \emptyset$, ta bắt buộc phải có $U \cap V = \emptyset$ (nếu có $z \in U \cap V$ thì $(z, z) \in (U \times V) \cap \Delta$).
>    - Như vậy tồn tại hai tập mở rời nhau $U, V$ chứa $x$ và $y$. Do đó $X$ là Hausdorff.
> 3. **Kết luận**: $X$ là Hausdorff $\iff \Delta$ đóng trong $X \times X$.
>
---

### Bài 10: Định lý Tychonoff cho Tích Hai Không Gian Compact (Chuyên sâu)
**Đề bài**: Cho $X$ và $Y$ là hai không gian tô-pô compact. Chứng minh rằng không gian tích $X \times Y$ với tô-pô tích cũng là một không gian compact (Bổ đề Lát cắt - Tube Lemma).

> [!hint]- Hướng dẫn
> 1. **Bổ đề Lát cắt (Tube Lemma)**:
>    Cho $Y$ là không gian compact, $x_0 \in X$ và $N$ là tập mở trong $X \times Y$ chứa lát cắt $\{x_0\} \times Y$.
>    Khi đó tồn tại một tập mở $W \subseteq X$ chứa $x_0$ sao cho:
>    $$ W \times Y \subseteq N $$
>    *Chứng minh bổ đề*: Với mỗi $y \in Y$, vì $(x_0, y) \in N$ mở, tồn tại các tập mở cơ sở $U_y \subseteq X, V_y \subseteq Y$ sao cho $(x_0, y) \in U_y \times V_y \subseteq N$. Họ $\{V_y\}_{y \in Y}$ là một phủ mở của không gian compact $Y$, nên có phủ con hữu hạn $Y = V_{y_1} \cup \dots \cup V_{y_k}$. Đặt $W = \bigcap_{j=1}^k U_{y_j}$, ta có $W$ mở chứa $x_0$ và $W \times Y \subseteq N$.
> 2. **Chứng minh $X \times Y$ compact**:
>    - Giả sử $\mathcal{U} = \{U_i\}_{i \in I}$ là một phủ mở bất kỳ của $X \times Y$.
>    - Với mỗi điểm $x \in X$, lát cắt $\{x\} \times Y$ được phủ bởi $\mathcal{U}$. Vì $\{x\} \times Y \cong Y$ là compact, tồn tại một họ con hữu hạn $\mathcal{U}_x \subset \mathcal{U}$ phủ $\{x\} \times Y$.
>    - Đặt $N_x = \bigcup_{U \in \mathcal{U}_x} U$. Áp dụng Tube Lemma, tồn tại tập mở $W_x \subseteq X$ chứa $x$ sao cho $W_x \times Y \subseteq N_x$.
>    - Họ $\{W_x\}_{x \in X}$ là một phủ mở của không gian compact $X$, do đó tồn tại hữu hạn điểm $x_1, \dots, x_m$ sao cho $X = \bigcup_{j=1}^m W_{x_j}$.
>    - Khi đó họ con hữu hạn $\bigcup_{j=1}^m \mathcal{U}_{x_j}$ phủ toàn bộ $X \times Y$.
> 3. **Kết luận**: $X \times Y$ là một không gian compact.
>
---

## 2B. BÀI TẬP MỞ RỘNG (MUNKRES, BERKELEY & IMC)

### Bài 11 (⭐⭐⭐ — Munkres): Đường cong sin của nhà tô-pô (Liên thông nhưng không liên thông đường)
**Đề bài**: Xét tập $S = A \cup B \subset \mathbb{R}^2$ với $A = \{(x, \sin(1/x)) : x \in (0, 1]\}$ và $B = \{0\} \times [-1, 1]$. Chứng minh $S$ liên thông nhưng **không** liên thông đường.

> [!hint]- Hướng dẫn
> 1. **Liên thông**: $A$ là ảnh liên tục của $(0, 1]$ nên $A$ liên thông. Hơn nữa $A \subset S = \overline{A}$ (mọi điểm $(0, y)$ với $y \in [-1, 1]$ đều là giới hạn của dãy $(x_n, \sin(1/x_n))$). Bao đóng của một tập liên thông luôn liên thông, nên $S$ liên thông.
> 2. **Không liên thông đường**: Giả sử tồn tại đường đi liên tục $\gamma(t) = (x(t), y(t))$ từ $B$ sang $A$ với $\gamma(0) \in B$ và $\gamma(1) \in A$.
> 3. Đặt $t_0 = \sup\{t \in [0, 1] : x(t) = 0\}$. Do tính liên tục, $x(t_0) = 0$ và $x(t) > 0$ với mọi $t > t_0$. Khi $t \to t_0^+$, $x(t) \to 0^+$ nên theo Định lý giá trị trung gian $x(t)$ quét qua mọi giá trị trong $(0, \delta)$, làm $y(t) = \sin(1/x(t))$ dao động vô hạn lần giữa $-1$ và $1$, mâu thuẫn tính liên tục của $y(t)$ tại $t_0$.

### Bài 12 (⭐⭐⭐ — Munkres / Berkeley): Định lý điểm bất động Banach và phản ví dụ co yếu
**Đề bài**: (a) Cho không gian metric đầy đủ $(X, d)$ và ánh xạ $f: X \to X$ thỏa $d(f(x), f(y)) \le k\,d(x, y)$ với $0 \le k < 1$. Chứng minh $f$ có duy nhất điểm bất động. (b) Chỉ ra ví dụ trên $X = \mathbb{R}$ (đầy đủ) với $d(f(x), f(y)) < d(x, y)$ ($\forall x \ne y$) nhưng $f$ không có điểm bất động.

> [!hint]- Hướng dẫn
> 1. (a) **Duy nhất**: nếu $f(x)=x, f(y)=y$ thì $d(x,y) \le k\,d(x,y) \implies d(x,y)=0$. **Tồn tại**: chọn $x_0 \in X$, đặt $x_{n+1} = f(x_n)$. Quy nạp được $d(x_{n+1}, x_n) \le k^n d(x_1, x_0)$. Với $m > n$, $d(x_m, x_n) \le \frac{k^n}{1-k}d(x_1, x_0) \to 0$, nên $\{x_n\}$ là dãy Cauchy. Do $X$ đầy đủ, $x_n \to x^*$; do $f$ liên tục, $f(x^*) = \lim f(x_n) = x^*$.
> 2. (b) Chọn $f(x) = x + \frac{1}{1 + e^x}$ (hoặc $f(x) = \sqrt{x^2 + 1}$ trên $[0, \infty)$). Với $f(x) = \sqrt{x^2+1}$, $f'(x) = \frac{x}{\sqrt{x^2+1}} \in [0, 1)$, nên theo Lagrange $|f(x) - f(y)| < |x - y|$, nhưng $\sqrt{x^2+1} = x$ vô nghiệm! (Nếu $X$ compact thì hàm $x \mapsto d(x, f(x))$ đạt min $= 0$, nên có điểm bất động).

### Bài 13 (⭐⭐⭐⭐ — Munkres / Berkeley): Định lý phạm trù Baire và $\mathbb{Q}$ không là tập $G_\delta$
**Đề bài**: Sử dụng Định lý phạm trù Baire trên $\mathbb{R}$, chứng minh $\mathbb{Q}$ không thể biểu diễn thành giao đếm được các tập mở (tức $\mathbb{Q}$ không phải là tập $G_\delta$).

> [!hint]- Hướng dẫn
> 1. Giả sử phản chứng $\mathbb{Q} = \bigcap_{n=1}^\infty U_n$ với $U_n$ mở trong $\mathbb{R}$. Vì $\mathbb{Q} \subseteq U_n$ và $\mathbb{Q}$ trù mật trong $\mathbb{R}$, mỗi $U_n$ là tập mở trù mật trong $\mathbb{R}$.
> 2. Liệt kê $\mathbb{Q} = \{q_1, q_2, \dots\}$. Với mỗi $k$, tập $V_k = \mathbb{R} \setminus \{q_k\}$ cũng là tập mở trù mật trong $\mathbb{R}$.
> 3. Khi đó họ đếm được các tập mở trù mật $\{U_n\}_{n \ge 1} \cup \{V_k\}_{k \ge 1}$ có giao là:
> $$\left(\bigcap_{n=1}^\infty U_n\right) \cap \left(\bigcap_{k=1}^\infty V_k\right) = \mathbb{Q} \cap (\mathbb{R} \setminus \mathbb{Q}) = \emptyset.$$
> 4. Điều này mâu thuẫn với Định lý phạm trù Baire (giao đếm được các tập mở trù mật trong không gian metric đầy đủ $\mathbb{R}$ phải trù mật, đặc biệt khác rỗng).

### Bài 14 (⭐⭐⭐⭐ — Munkres): Bổ đề số Lebesgue và Định lý Heine–Cantor
**Đề bài**: Cho $(X, d)$ là không gian metric compact và $\mathcal{U}$ là một phủ mở của $X$. Chứng minh tồn tại $\delta > 0$ (số Lebesgue) sao cho mọi tập con $A \subset X$ có $\operatorname{diam}(A) < \delta$ đều nằm gọn trong ít nhất một tập $U \in \mathcal{U}$. Từ đó suy ra mọi hàm liên tục $f: X \to Y$ đều liên tục đều.

> [!hint]- Hướng dẫn
> 1. Lấy phủ con hữu hạn $\{U_1, \dots, U_m\}$ của $\mathcal{U}$. Nếu $X \in \mathcal{U}$ thì $\delta > 0$ bất kỳ đều thỏa. Ngược lại, các tập $C_i = X \setminus U_i$ đều đóng khác rỗng.
> 2. Định nghĩa hàm liên tục $g(x) = \frac{1}{m} \sum_{i=1}^m d(x, C_i)$. Với mỗi $x \in X$, tồn tại $i$ sao cho $x \in U_i$, nên $d(x, C_i) > 0 \implies g(x) > 0$.
> 3. Vì $X$ compact, $g$ đạt giá trị nhỏ nhất $\delta = \min_{x \in X} g(x) > 0$. Nếu $\operatorname{diam}(A) < \delta$ và $x_0 \in A$, tồn tại $i$ sao cho $d(x_0, C_i) \ge g(x_0) \ge \delta$, suy ra $A \subseteq B(x_0, \delta) \subseteq U_i$.
> 4. **Heine–Cantor**: với $\varepsilon > 0$, xét phủ mở $\{f^{-1}(B_Y(y, \varepsilon/2))\}_{y \in Y}$ của $X$; số Lebesgue $\delta > 0$ của phủ này chính là $\delta$ của tính liên tục đều.

### Bài 15 (⭐⭐⭐⭐ — Berkeley / IMC): Tính chất tô-pô của $\operatorname{GL}_n(\mathbb{R})$ và $O(n)$
**Đề bài**: Trang bị cho $M_n(\mathbb{R}) \cong \mathbb{R}^{n^2}$ tô-pô Euclid. Chứng minh: (a) $\operatorname{GL}_n(\mathbb{R})$ mở và trù mật trong $M_n(\mathbb{R})$, nhưng không liên thông; (b) Nhóm trực giao $O(n) = \{A \in M_n(\mathbb{R}) : A^T A = I_n\}$ là tập compact.

> [!hint]- Hướng dẫn
> 1. (a) **Mở**: $\operatorname{GL}_n(\mathbb{R}) = \det^{-1}(\mathbb{R} \setminus \{0\})$ là tạo ảnh của tập mở qua hàm đa thức (liên tục) $\det$. **Trù mật**: với mọi $A \in M_n(\mathbb{R})$, đa thức $p(\varepsilon) = \det(A + \varepsilon I)$ khác $0$ (bậc $n$) nên chỉ có hữu hạn nghiệm; chọn $\varepsilon_k \to 0$ ngoài tập nghiệm được $A + \varepsilon_k I \in \operatorname{GL}_n(\mathbb{R}) \to A$. **Không liên thông**: ảnh liên tục $\det(\operatorname{GL}_n(\mathbb{R})) = \mathbb{R} \setminus \{0\}$ không liên thông.
> 2. (b) **Đóng**: $O(n) = \Phi^{-1}(\{I_n\})$ với ánh xạ liên tục $\Phi(A) = A^T A$. **Bị chặn**: với $A \in O(n)$, mỗi cột $a_j$ là vector đơn vị, nên chuẩn Frobenius $\|A\|_F^2 = \sum_{i,j} a_{ij}^2 = \operatorname{tr}(A^T A) = n$. Theo Định lý Heine–Borel trong $\mathbb{R}^{n^2}$, $O(n)$ compact.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Chứng minh không đồng phôi** | Bất biến tô-pô | Dùng tính compact, tính liên thông hoặc cắt 1 điểm phân biệt |
| **Chứng minh ánh xạ là đồng phôi** | Định lý Compact $\to$ Hausdorff | Chứng minh $f$ là song ánh liên tục và áp dụng tính đóng của compact |
| **Tách tập con rời nhau** | Bổ đề Urysohn | Xây dựng hàm khoảng cách $d(x, A) / [d(x, A) + d(x, B)]$ |
| **Đặc trưng Hausdorff** | Tô-pô tích | Chứng minh đường chéo $\Delta = \{(x, x)\}$ là tập đóng |
| **Giao lồng nhau khác rỗng** | Tính chất FIP | Chứng minh dãy tập đóng có giao con hữu hạn khác rỗng |
| **Tô-pô thương** | Universal property | Kiểm tra tính bất biến trên các lớp tương đương |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 6 | | | | | | |
| Bài 9 | | | | | | |
| Bài 10 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Nhầm lẫn giữa tính compact và tính đóng + bị chặn | Áp dụng Heine-Borel ngoài $\mathbb{R}^n$ | Trong không gian tô-pô tổng quát, bắt buộc dùng định nghĩa phủ mở hoặc FIP |
| 2 | Quên điều kiện $Y$ là Hausdorff khi chứng minh $f$ đồng phôi | Tưởng ảnh của compact luôn đóng | Ảnh của compact chỉ đóng khi không gian đích là Hausdorff! |
| 3 | Cắt điểm nhầm đầu mút của đoạn $[0, 1]$ | Bỏ điểm 0 thì $[0, 1] \setminus \{0\} = (0, 1]$ vẫn liên thông | Phải chọn điểm trong $(0, 1)$ để tách đoạn thành hai khoảng rời nhau |
| 4 | Nhầm cơ sở tô-pô tích | Tưởng mọi tập mở trong $X \times Y$ đều có dạng $U \times V$ | Dạng $U \times V$ chỉ là tập mở cơ sở; tập mở tổng quát là hợp của các $U_i \times V_i$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $X$ là một không gian tô-pô compact và $Y$ là một không gian tô-pô Hausdorff. Cho $f: X \to Y$ là một ánh xạ liên tục.
> Đặt đồ thị của ánh xạ $f$ là $\Gamma(f) = \{(x, f(x)) \in X \times Y \mid x \in X\}$.
> 1. Chứng minh rằng $\Gamma(f)$ là một tập con compact trong không gian tích $X \times Y$.
> 2. Chứng minh rằng $\Gamma(f)$ là một tập con đóng trong $X \times Y$.
> 
> **Lời giải**:
> 1. **Chứng minh $\Gamma(f)$ là tập compact**:
>    - Xét ánh xạ: $\phi: X \to X \times Y$ xác định bởi $\phi(x) = (x, f(x))$ với mọi $x \in X$.
>    - Ta kiểm tra tính liên tục của $\phi$:
>      Theo tính chất của tô-pô tích, ánh xạ $\phi$ liên tục khi và chỉ khi các hàm thành phần $\pi_X \circ \phi$ và $\pi_Y \circ \phi$ liên tục.
>      Ta có:
>      $$ (\pi_X \circ \phi)(x) = x = \operatorname{id}_X(x) \quad (\text{liên tục}) $$
>      $$ (\pi_Y \circ \phi)(x) = f(x) \quad (\text{liên tục theo giả thiết}) $$
>      Do đó ánh xạ $\phi: X \to X \times Y$ là liên tục.
>    - Mặt khác, tập ảnh của $\phi$ chính là đồ thị $\Gamma(f)$:
>      $$ \phi(X) = \{(x, f(x)) \mid x \in X\} = \Gamma(f) $$
>    - Vì $X$ là không gian compact và $\phi$ là ánh xạ liên tục, ảnh của một tập compact qua hàm liên tục là compact.
>    - Do đó $\Gamma(f)$ là một tập con **compact** trong $X \times Y$.
> 
> 2. **Chứng minh $\Gamma(f)$ là tập đóng**:
>    - **Cách 1 (Dựa vào tính chất Hausdorff)**:
>      Vì $Y$ là không gian Hausdorff, ta chứng minh phần bù $(X \times Y) \setminus \Gamma(f)$ là tập mở.
>      Lấy $(x_0, y_0) \in (X \times Y) \setminus \Gamma(f)$, suy ra $y_0 \neq f(x_0)$.
>      Vì $Y$ là không gian Hausdorff, tồn tại hai tập mở rời nhau $V_1, V_2$ trong $Y$ sao cho:
>      $$ f(x_0) \in V_1, \qquad y_0 \in V_2, \qquad V_1 \cap V_2 = \emptyset $$
>      Vì $f$ liên tục và $V_1$ mở trong $Y$, tập $U = f^{-1}(V_1)$ là một tập mở trong $X$ chứa $x_0$.
>      Xét tập mở cơ sở $U \times V_2$ trong $X \times Y$. Rõ ràng $(x_0, y_0) \in U \times V_2$.
>      Ta chứng minh $(U \times V_2) \cap \Gamma(f) = \emptyset$:
>      Thật vậy, nếu tồn tại $(x, f(x)) \in (U \times V_2) \cap \Gamma(f)$, thì $x \in U \implies f(x) \in V_1$, và đồng thời $f(x) \in V_2$, dẫn đến $f(x) \in V_1 \cap V_2 = \emptyset$, vô lý!
>      Do đó $U \times V_2 \subseteq (X \times Y) \setminus \Gamma(f)$.
>      Vì quanh mọi điểm của phần bù đều tồn tại một lân cận mở nằm trong phần bù, tập $(X \times Y) \setminus \Gamma(f)$ là mở.
>      Vậy đồ thị $\Gamma(f)$ là một **tập đóng** trong $X \times Y$.
> 
> **Kết luận**: Đồ thị $\Gamma(f)$ vừa compact vừa đóng trong không gian tích $X \times Y$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Topology]]
- **Chuyên đề Không gian Metric & Tính Compact**: [[Pattern-GT-Metric-Compact]]
- **Chuyên đề Giải tích Hàm**: [[Pattern-GT-Functional-Analysis]]
- **Chuyên đề Điểm Bất Động**: [[Pattern-GT-Fixed-Point]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#5️⃣ KHÔNG GIAN METRIC & COMPAC (Chuyên sâu - Khó)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]
