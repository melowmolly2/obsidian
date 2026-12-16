---
tags:
  - discrete-math
  - practice
  - exercises
---

# Bài tập tiêu biểu — Toán học rời rạc (`UET.MAT1057`)

> [!abstract] Hướng dẫn tự luyện
> Bộ **12 bài tập tự luận tiêu biểu** bao phủ trọn 6 chương [[MOC - Toán rời rạc]] theo đề cương `UET.MAT1057` (từ Logic, Số học – RSA, Đếm, Đồ thị – Cây, K-map đến Văn phạm BNF, DFA/Regex & Máy Turing). Giải ra giấy trước khi bấm mở **`> Đáp án & Hướng dẫn giải chi tiết`**.

← Quay lại [[MOC - Toán rời rạc]] | Tra cứu nhanh: [[Sổ tay ôn thi - Toán rời rạc]]

---

### Bài 1 (Chương 1 — Logic vị từ & Chứng minh Quy nạp)
1. Cho vị từ $P(x, y)$ là "$x + 2y = 5$" với $x, y \in \mathbb{Z}$. Xác định chân trị của hai mệnh đề sau và giải thích:
   - *(a)* $\forall x \, \exists y \, P(x, y)$
   - *(b)* $\exists y \, \forall x \, P(x, y)$
2. Dùng quy nạp toán học chứng minh $n^3 - n$ chia hết cho $3$ với mọi số nguyên $n \ge 1$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 1
> 1. - *(a)* **Sai:** Chọn $x = 0$, khi đó $2y = 5 \implies y = 2.5 \notin \mathbb{Z}$ nên không tồn tại $y \in \mathbb{Z}$!
>    - *(b)* **Sai:** Với mọi $y$ cố định, chỉ có đúng 1 giá trị $x = 5 - 2y$ thỏa, không thể đúng với mọi $x \in \mathbb{Z}$.
> 2. - *Cơ sở ($n = 1$):* $1^3 - 1 = 0 \;\vdots\; 3$ (đúng).
>    - *Giả thiết quy nạp:* giả sử $k^3 - k = 3m$ ($m \in \mathbb{Z}$).
>    - *Bước quy nạp ($n = k+1$):*
>      $$(k+1)^3 - (k+1) = (k^3 + 3k^2 + 3k + 1) - (k + 1) = (k^3 - k) + 3(k^2 + k) = 3(m + k^2 + k) \;\vdots\; 3$$

---

### Bài 2 (Chương 2 — Euclid mở rộng & Định lý Phần dư Trung Hoa CRT)
1. Tìm **nghịch đảo modulo** của $19$ theo modulo $47$ ($19 x \equiv 1 \pmod{47}$).
2. Giải hệ đồng dư:
   $$\begin{cases} x \equiv 1 \pmod 3 \\ x \equiv 2 \pmod 5 \\ x \equiv 3 \pmod 7 \end{cases}$$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 2
> 1. Thuật toán Euclid:
>    - $47 = 2 \cdot 19 + 9 \implies 9 = 47 - 2\cdot 19$
>    - $19 = 2 \cdot 9 + 1 \implies 1 = 19 - 2\cdot 9 = 19 - 2(47 - 2\cdot 19) = 5\cdot 19 - 2\cdot 47$
>    Vậy $19^{-1} \equiv \mathbf{5} \pmod{47}$ (kiểm tra: $19 \times 5 = 95 = 2 \times 47 + 1$).
> 2. Đặt $M = 3 \times 5 \times 7 = 105$:
>    - $M_1 = 35 \equiv 2 \pmod 3 \implies y_1 = 2^{-1} \bmod 3 = 2$.
>    - $M_2 = 21 \equiv 1 \pmod 5 \implies y_2 = 1$.
>    - $M_3 = 15 \equiv 1 \pmod 7 \implies y_3 = 1$.
>    Nghiệm: $x \equiv 1(35)(2) + 2(21)(1) + 3(15)(1) = 70 + 42 + 45 = 157 \equiv \mathbf{52} \pmod{105}$.

---

### Bài 3 (Chương 2 — Quan hệ tương đương & Poset Hasse)
1. Trên tập $A = \{1, 2, 3, 4\}$, xét quan hệ $R = \{(1,1), (2,2), (3,3), (4,4), (1,2), (2,1), (3,4), (4,3)\}$. Kiểm tra 4 tính chất của $R$ và tìm các lớp tương đương.
2. Vẽ (hoặc liệt kê các cạnh trực tiếp của) **Biểu đồ Hasse** cho Poset $(D_{12}, \mid)$ với $D_{12} = \{1, 2, 3, 4, 6, 12\}$ là tập các ước dương của $12$ dưới quan hệ chia hết. Tìm phần tử lớn nhất, nhỏ nhất.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 3
> 1. $R$ có đầy đủ $(i, i)$ $\to$ **Phản xạ**; mọi $(a,b)$ đều có $(b,a)$ $\to$ **Đối xứng**; không phản đối xứng (vì có $(1,2)$ và $(2,1)$); không phát sinh cặp bắc cầu mới ngoài $\{1,2\}$ và $\{3,4\}$ $\to$ **Bắc cầu**. Vậy $R$ là **Quan hệ tương đương** với 2 lớp tương đương: $[1] = \{1, 2\}$ và $[3] = \{3, 4\}$.
> 2. Các cạnh trực tiếp đi từ dưới lên trên (bỏ cạnh bắc cầu như $1 \to 4$ hay $2 \to 12$):
>    $1 \to 2$, $\;1 \to 3$, $\;2 \to 4$, $\;2 \to 6$, $\;3 \to 6$, $\;4 \to 12$, $\;6 \to 12$.
>    Phần tử nhỏ nhất: **$1$**; Phần tử lớn nhất: **$12$**.

---

### Bài 4 (Chương 3 — Đếm lặp, Bù–Trừ & Derangement)
1. Có bao nhiêu nghiệm nguyên của phương trình $x_1 + x_2 + x_3 + x_4 = 20$ thỏa mãn $x_1 \ge 2, x_2 \ge 1, x_3 \ge 0, x_4 \ge 3$?
2. Có $4$ lá thư gửi tới $4$ người nhận khác nhau. Có bao nhiêu cách bỏ $4$ lá thư vào $4$ phong bì ghi sẵn tên sao cho **không một ai nhận đúng thư của mình**?

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 4
> 1. Đổi biến $y_1 = x_1 - 2 \ge 0, \; y_2 = x_2 - 1 \ge 0, \; y_3 = x_3 \ge 0, \; y_4 = x_4 - 3 \ge 0$:
>    $$y_1 + y_2 + y_3 + y_4 = 20 - (2 + 1 + 0 + 3) = 14$$
>    Số nghiệm là tổ hợp lặp chọn $14$ từ $4$ loại:
>    $$\binom{4 + 14 - 1}{14} = \binom{17}{14} = \binom{17}{3} = \frac{17 \times 16 \times 15}{6} = 680$$
> 2. Số mất thứ tự hoàn toàn $D_4$:
>    $$D_4 = 4!\left(1 - 1 + \frac{1}{2} - \frac{1}{6} + \frac{1}{24}\right) = 24 \times \frac{9}{24} = 9 \text{ cách}$$

---

### Bài 5 (Chương 3 — Giải Hệ thức truy hồi tuyến tính)
Giải hệ thức truy hồi:
$$a_n = 4 a_{n-1} - 4 a_{n-2} \quad (n \ge 2), \qquad a_0 = 1, \quad a_1 = 6$$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 5
> Phương trình đặc trưng: $r^2 - 4r + 4 = 0 \iff (r - 2)^2 = 0$ (có **nghiệm kép $r = 2$**!).
> Dạng nghiệm tổng quát: $a_n = (\alpha_0 + \alpha_1 n)\, 2^n$.
> Thay điều kiện đầu:
> - $a_0 = (\alpha_0) \cdot 1 = 1 \implies \alpha_0 = 1$.
> - $a_1 = (1 + \alpha_1) \cdot 2 = 6 \implies 1 + \alpha_1 = 3 \implies \alpha_1 = 2$.
> Vậy **$a_n = (1 + 2n) 2^n$**. *(Kiểm tra: $a_2 = 5 \cdot 4 = 20 = 4(6) - 4(1)$ — khớp!)*.

---

### Bài 6 (Chương 4 — Đồ thị Euler, Hamilton & Bổ đề Bắt tay)
Một đồ thị đơn liên thông $G$ có $8$ đỉnh gồm $6$ đỉnh bậc $4$ và $2$ đỉnh bậc $3$.
1. Đồ thị $G$ có bao nhiêu cạnh?
2. $G$ có **Chu trình Euler** hay **Đường đi Euler** không? Nếu có, nêu điểm đầu và điểm cuối.
3. Dùng định lý Ore kiểm tra xem $G$ có chắc chắn có **Chu trình Hamilton** không?

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 6
> 1. Tổng bậc $= 6 \times 4 + 2 \times 3 = 30 \implies |E| = 30 / 2 = 15$ cạnh.
> 2. Vì $G$ liên thông và có **đúng $2$ đỉnh bậc lẻ** (bậc $3$), $G$ **không** có Chu trình Euler nhưng **có Đường đi Euler** đi từ một đỉnh bậc $3$ và kết thúc ở đỉnh bậc $3$ còn lại.
> 3. Với cặp đỉnh không kề có bậc $3$ và $3$, $\deg(u) + \deg(v) = 6 < n = 8$ nên **không** áp dụng được điều kiện đủ Ore/Dirac (cần kiểm tra trực tiếp cấu trúc cụ thể nếu biết cạnh, chứ chưa kết luận được từ bậc).

---

### Bài 7 (Chương 4 — Đồ thị phẳng & Công thức Euler)
Một đơn đồ thị phẳng liên thông $G$ có $12$ đỉnh, mỗi đỉnh đều có bậc $3$. Hỏi khi vẽ phẳng, $G$ chia mặt phẳng thành bao nhiêu miền?

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 7
> - Tổng bậc $= 12 \times 3 = 36 \implies e = 36 / 2 = 18$ cạnh.
> - Áp dụng công thức Euler $v - e + f = 2$:
>   $$12 - 18 + f = 2 \implies f = 8 \text{ miền}$$

---

### Bài 8 (Chương 4 — Cây khung nhỏ nhất Kruskal & Cây Huffman)
1. Cho cây đầy đủ bậc $3$ (mỗi nút trong có đúng $3$ con) có tổng cộng $25$ đỉnh. Cây có bao nhiêu **lá** và bao nhiêu **nút trong**?
2. Cho bảng ký tự với tần suất: `A: 4, B: 8, C: 10, D: 18, E: 25, F: 35`. Xây dựng **Cây mã Huffman** và tính tổng số bit cần dùng để mã hóa 100 ký tự theo tần suất trên.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 8
> 1. Với cây $m$-phân đầy đủ ($m=3, n=25$): $n = mi + 1 \implies 25 = 3i + 1 \implies i = 8$ nút trong, suy ra số lá $l = 25 - 8 = 17$ lá.
> 2. Lặp gộp 2 nút nhỏ nhất:
>    - Gộp `A(4)` + `B(8)` $\to$ `AB(12)` (còn: `10, 12, 18, 25, 35`)
>    - Gộp `C(10)` + `AB(12)` $\to$ `CAB(22)` (còn: `18, 22, 25, 35`)
>    - Gộp `D(18)` + `CAB(22)` $\to$ `DCAB(40)` (còn: `25, 35, 40`)
>    - Gộp `E(25)` + `F(35)` $\to$ `EF(60)` (còn: `40, 60`)
>    - Gộp `DCAB(40)` + `EF(60)` $\to$ `Root(100)`.
>    Độ dài mã: `F(2), E(2), D(2), C(3), A(4), B(4)`.
>    Tổng bit $= 35(2) + 25(2) + 18(2) + 10(3) + 4(4) + 8(4) = 70 + 50 + 36 + 30 + 16 + 32 = 234$ bit ($2.34$ bit/ký tự).

---

### Bài 9 (Chương 5 — Chuẩn hóa DNF/CNF & Rút gọn bằng Bìa Karnaugh)
Cho hàm Boolean 3 biến $f(x, y, z) = \sum m(0, 1, 2, 5, 6, 7)$.
1. Lập bảng chân lý và viết dạng CNF chính tắc ($\prod M(\dots)$).
2. Vẽ bìa Karnaugh 3 biến và tìm biểu thức SOP tối tiểu.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 9
> 1. Các vị trí bằng `0` còn lại trong $\{0..7\}$ là $3$ và $4 \implies$ CNF chính tắc: $\prod M(3, 4) = (x + \bar{y} + \bar{z})(\bar{x} + y + z)$.
> 2. K-map 3 biến (`x` hàng `0, 1`; `yz` cột `00, 01, 11, 10`):
>    - Hàng `x=0`: có `1` ở `00` ($m_0$), `01` ($m_1$), `10` ($m_2$); `0` ở `11` ($m_3$).
>    - Hàng `x=1`: có `0` ở `00` ($m_4$); `1` ở `01` ($m_5$), `11` ($m_7$), `10` ($m_6$).
>    Khoanh các cặp/tứ tối đại:
>    - Nhóm $\{m_0, m_2\}$ (cuộn mép hàng `x=0`) $\to \bar{x}\bar{z}$
>    - Nhóm $\{m_1, m_5\}$ $\to \bar{y}z$
>    - Nhóm $\{m_6, m_7\}$ $\to xy$
>    *(Hoặc xoay vòng 3 cặp khác: $\{m_0, m_1\} = \bar{x}\bar{y}$, $\{m_5, m_7\} = xz$, $\{m_2, m_6\} = y\bar{z}$ — cả hai đều tối tiểu với đúng 3 tích 2 biến!)*.
>    Vậy $f = \bar{x}\bar{y} + xz + y\bar{z}$.

---

### Bài 10 (Chương 5 — K-map 4 biến có Don't Care)
Rút gọn hàm 4 biến $f(w, x, y, z) = \sum m(1, 3, 7, 11, 15) + \sum d(0, 2, 5)$ bằng Bìa Karnaugh.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 10
> - Cột `yz = 11` chứa trọn 4 ô `1`: $\{m_3, m_7, m_{15}, m_{11}\}$ $\implies$ nhóm 4 ô cho **$yz$**.
> - Hàng `wx = 00` có $m_1 = 1, m_3 = 1$ cùng $d_0, d_2$ ở hai đầu $\implies$ gộp cả hàng `wx = 00` thành 4 ô cho **$\bar{w}\bar{x}$**!
>   *(Hoặc gộp khối vuông 4 ô $\{d_0, m_1, d_2, m_3\}$ cũng là $\bar{w}\bar{x}$, không cần dùng tới $d_5$ — hoặc gộp $\{m_1, m_3, d_5, m_7\}$ được $\bar{w}z$, tổng cộng vẫn phủ đủ $\{1,3,7,11,15\}$ với chỉ 2 số hạng!)*.
> Vậy dạng tối tiểu ngắn nhất: **$f = yz + \bar{w}\bar{x}$** (hoặc $yz + \bar{w}z$).

---

### Bài 11 (Chương 2 & 6 — Mật mã RSA, Văn phạm BNF & Biểu thức chính quy)
1. **RSA:** Chọn $p = 5, q = 11$ và số mũ công khai $e = 3$. Tính $n, \varphi(n)$, khóa bí mật $d$, rồi mã hóa thông điệp $M = 4$ và kiểm chứng giải mã lại $M$.
2. **Văn phạm & Regex:** Viết dạng **Backus–Naur (BNF)** và **Biểu thức chính quy (Regex)** mô tả tập các xâu nhị phân **bắt đầu bằng `0` và kết thúc bằng `1`**.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 11
> 1. - $n = 5 \times 11 = 55$; $\;\varphi(n) = (5-1)(11-1) = 40$.
>    - Tìm $d = 3^{-1} \bmod 40$: $40 = 13 \times 3 + 1 \implies 1 = 40 - 13 \times 3 \implies d \equiv -13 \equiv \mathbf{27} \pmod{40}$ (kiểm tra: $3 \times 27 = 81 \equiv 1 \pmod{40}$).
>    - **Mã hóa $M = 4$:** $C = 4^3 \bmod 55 = 64 \bmod 55 = \mathbf{9}$.
>    - **Giải mã $C = 9$:** Tính $9^{27} \bmod 55$ bằng lũy thừa nhanh ($27 = 16 + 8 + 2 + 1$):
>      - $9^1 \equiv 9$; $\;9^2 = 81 \equiv 26$; $\;9^4 \equiv 26^2 = 676 \equiv 16$; $\;9^8 \equiv 16^2 = 256 \equiv 36$; $\;9^{16} \equiv 36^2 \equiv (-19)^2 = 361 \equiv 31 \pmod{55}$.
>      - $9^{27} \equiv 31 \times 36 \times 26 \times 9 \pmod{55}$: $31 \times 36 = 1116 \equiv 16$; $16 \times 26 = 416 \equiv 31$; $31 \times 9 = 279 \equiv \mathbf{4} \pmod{55}$ (khớp $M = 4$!).
> 2. - **Biểu thức chính quy:** `0 (0 ∪ 1)* 1`.
>    - **Dạng BNF:**
>      `<S> ::= 0<M>1`
>      `<M> ::= λ | 0<M> | 1<M>` *(hoặc `<M> ::= 0 | 1 | 0<M> | 1<M>` kèm `<S> ::= 01 | 0<M>1` nếu không dùng xâu rỗng $\lambda$)*.

---

### Bài 12 (Chương 6 — Thiết kế DFA & Trace Máy Turing)
1. Thiết kế một **Automat hữu hạn tất định (DFA)** trên bảng chữ cái $I = \{0, 1\}$ nhận dạng ngôn ngữ $L = \{ w \in \{0,1\}^* \mid w \text{ kết thúc bằng } 01 \}$.
2. Cho Máy Turing $T$ gồm các bộ năm: $(s_0, 0, s_0, 0, R)$, $(s_0, 1, s_1, 1, R)$, $(s_0, B, s_3, B, R)$, $(s_1, 0, s_0, 0, R)$, $(s_1, 1, s_2, 0, L)$, $(s_1, B, s_3, B, R)$, $(s_2, 1, s_3, 0, R)$.
   Chạy máy $T$ với băng đầu vào `... B 0 1 1 0 B ...` (đầu đọc ban đầu ở ký tự `0` đầu tiên, trạng thái $s_0$). Xâu cuối cùng trên băng từ khi máy dừng là gì?

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 12
> 1. Gồm 3 trạng thái: $S = \{s_0, s_1, s_2\}$, đầu $s_0$, kết thúc $F = \{s_2\}$:
>    - $s_0$ *(chưa khớp đuôi `0`)*: đọc `1` $\to s_0$; đọc `0` $\to s_1$.
>    - $s_1$ *(vừa đọc `0` ở cuối)*: đọc `0` $\to s_1$ (vẫn giữ đuôi `0`); đọc `1` $\to s_2$ (khớp `01`!).
>    - $s_2$ *(vừa khớp `01` — trạng thái kết thúc)*: đọc `0` $\to s_1$; đọc `1` $\to s_0$.
> 2. **Truy vết Máy Turing $T$** (dấu `[...]` chỉ vị trí đầu đọc):
>    - Khởi đầu ($s_0$): `[0] 1 1 0 B` $\xrightarrow{(s_0,0,s_0,0,R)}$ giữ `0`, sang phải ở $s_0$: `0 [1] 1 0 B`
>    - Ở $(s_0, 1) \xrightarrow{(s_0,1,s_1,1,R)}$ giữ `1`, sang phải ở $s_1$: `0 1 [1] 0 B`
>    - Ở $(s_1, 1) \xrightarrow{(s_1,1,s_2,0,L)}$ ghi **`0`** thay cho `1`, lùi trái về vị trí `1` ở $s_2$: `0 [1] 0 0 B`
>    - Ở $(s_2, 1) \xrightarrow{(s_2,1,s_3,0,R)}$ ghi **`0`** thay cho `1`, sang phải ở $s_3$: `0 0 [0] 0 B`
>    - Ở $(s_3, 0)$: không có luật chuyển nào xuất phát từ $s_3$ $\implies$ **Máy DỪNG**!
>    Vậy xâu kết quả còn lại trên băng từ là **`0000`** *(máy đã tìm cặp `11` đầu tiên và đổi cả hai thành `00`)*.
