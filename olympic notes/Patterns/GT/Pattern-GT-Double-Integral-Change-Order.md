---
title: "[Pattern] Tích Phân Kép - Kỹ Thuật Đổi Thứ Tự Lấy Tích Phân, Tọa Độ Cực & Định Thức Jacobi"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern] Tích phân kép và đổi thứ tự tích phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Double-Integral-Change-Order]]"
  - "[[Pattern-GT-Change-Variables]]"
  - "[[Pattern-GT-Improper-Integral]]"
priority: core
study_status: todo
---

# 📐 TÍCH PHÂN KÉP & ĐỔI THỨ TỰ TÍCH PHÂN (DOUBLE INTEGRALS & CHANGE OF ORDER) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống phương pháp giải tích cho tích phân hai lớp trên mặt phẳng $\mathbb{R}^2$: Định lý Fubini và Định lý Tonelli về hoán vị thứ tự lấy tích phân lặp, Kỹ thuật dựng miền phẳng và chuyển đổi cận tích phân giữa miền loại I ($x$-simple) và miền loại II ($y$-simple), Tọa độ cực phẳng và tọa độ cực suy rộng (tọa độ elip), Định lý đổi biến hai biến tổng quát với ma trận Jacobi (Jacobian), Phép đổi biến đối xứng $u = x + y, v = x - y$, và Kỹ thuật chứng minh hệ thức liên hệ cơ bản giữa hàm Gamma và hàm Beta $\Gamma(p)\Gamma(q) = \Gamma(p+q)B(p, q)$. Pattern **xuất hiện liên tục trong đề thi OLP Sinh viên Giải tích** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 4).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Tích phân kép ($\iint_D f(x, y) dx dy$), tích phân lặp ($\int_a^b \left[\int_{g_1(x)}^{g_2(x)} f(x, y) dy\right] dx$), định lý Fubini-Tonelli, đổi thứ tự lấy tích phân ($\int dy \int dx \leftrightarrow \int dx \int dy$), hàm không có nguyên hàm sơ cấp ($e^{y^2}, \frac{\sin x}{x}, e^{-x^2}, \frac{1}{\ln y}$), miền loại I ($a \le x \le b, g_1(x) \le y \le g_2(x)$), miền loại II ($c \le y \le d, h_1(y) \le x \le h_2(y)$), tọa độ cực ($x = r\cos\theta, y = r\sin\theta, dx dy = r dr d\theta$), tọa độ elip ($x = a r\cos\theta, y = b r\sin\theta, dx dy = ab r dr d\theta$), định thức Jacobi ($J = \frac{\partial(x, y)}{\partial(u, v)}$), tích phân Dirichlet, liên hệ Beta-Gamma.
- **Dạng toán OLP thường gặp**:
  - Tính các tích phân lặp không thể lấy nguyên hàm trực tiếp theo thứ tự ban đầu (ví dụ $\int_0^1 \int_x^1 e^{y^2} dy dx$, $\int_0^\pi \int_y^\pi \frac{\sin x}{x} dx dy$) bằng cách đổi thứ tự lấy tích phân
  - Tính tích phân trên các miền tròn, hình vành khăn, góc phần tư hoặc miền giới hạn bởi các đường tròn lệch tâm bằng tọa độ cực
  - Tính diện tích hoặc tích phân hàm mật độ trên miền elip $\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$ bằng phép đổi biến elip
  - Đổi biến sang hệ tọa độ cong $u = x+y, v = x-y$ hoặc $u = xy, v = y/x$ để làm phẳng miền lấy tích phân cong
  - Tính tích phân suy rộng Gauss hai chiều $\iint_{\mathbb{R}^2} e^{-(x^2+y^2)} dx dy = \pi$ và suy ra $\int_{-\infty}^{+\infty} e^{-x^2} dx = \sqrt{\pi}$
  - Chứng minh công thức tích phân phân rã Euler: $\int_0^1 x^{p-1} (1-x)^{q-1} dx = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$

---


> [!info] Minh họa trực quan
> ![[viz_olp_double_integral_order.png]]
> *Minh họa đổi thứ tự tích phân kép giữa dải dọc ($dy\,dx$) và dải ngang ($dx\,dy$)*

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định Lý Fubini và Định Lý Tonelli

> [!theorem] **Định Lý Tonelli (Cho Hàm Không Âm)**
> Cho $f(x, y) \ge 0$ là hàm đo được không âm trên $X \times Y$. Khi đó:
> $$ \iint_{X \times Y} f(x, y) d\mu_1 d\mu_2 = \int_X \left( \int_Y f(x, y) d\mu_2 \right) d\mu_1 = \int_Y \left( \int_X f(x, y) d\mu_1 \right) d\mu_2 $$
> Các tích phân lặp luôn tồn tại (có thể bằng $+\infty$) và có cùng một giá trị. Không cần kiểm tra điều kiện hội tụ trước!

> [!theorem] **Định Lý Fubini (Cho Hàm Khả Tích Tuyệt Đối)**
> Cho $f(x, y)$ là hàm đo được trên $X \times Y$. Nếu tích phân của giá trị tuyệt đối hữu hạn:
> $$ \iint_{X \times Y} |f(x, y)| dx dy < +\infty $$
> thì $f$ khả tích trên $X \times Y$, các tích phân một lớp tồn tại hầu khắp nơi, và hai tích phân lặp có thể hoán vị tự do cho nhau:
> $$ \int_a^b \left( \int_c^d f(x, y) dy \right) dx = \int_c^d \left( \int_a^b f(x, y) dx \right) dy $$
> 
> *Cảnh báo mâu thuẫn khi thiếu điều kiện*: Nếu $\iint |f| = +\infty$, việc đổi thứ tự tích phân có thể dẫn đến hai kết quả hoàn toàn khác nhau (ví dụ cổ điển: $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$ trên $[0, 1] \times [0, 1]$).

---

### 2.2. Kỹ Thuật Chuyển Đổi Giữa Miền Loại I và Miền Loại II

| Miền loại I ($x$-simple) | Miền loại II ($y$-simple) |
| :--- | :--- |
| $D = \{ (x, y) : a \le x \le b,\; g_1(x) \le y \le g_2(x) \}$ | $D = \{ (x, y) : c \le y \le d,\; h_1(y) \le x \le h_2(y) \}$ |
| Quét theo **dọc** (trục $y$ từ đường dưới $g_1(x)$ lên đường trên $g_2(x)$), sau đó lấy $x \in [a, b]$ | Quét theo **ngang** (trục $x$ từ đường trái $h_1(y)$ sang đường phải $h_2(y)$), sau đó lấy $y \in [c, d]$ |
| $\displaystyle \int_a^b \left(\int_{g_1(x)}^{g_2(x)} f(x,y)\,dy\right)dx$ | $\displaystyle \int_c^d \left(\int_{h_1(y)}^{h_2(y)} f(x,y)\,dx\right)dy$ |

Quy trình 3 bước chuẩn đổi thứ tự tích phân:
1. **Trích xuất bất đẳng thức mô tả miền**: Từ $\int_a^b dx \int_{g_1(x)}^{g_2(x)} dy$, viết hệ:
   $$ \begin{cases} a \le x \le b \\ g_1(x) \le y \le g_2(x) \end{cases} $$
2. **Vẽ phác họa hình học miền $D$**: Xác định các giao điểm của các đường biên $y = g_1(x), y = g_2(x), x = a, x = b$.
3. **Chiếu miền $D$ lên trục tung $Oy$**:
   - Tìm giá trị nhỏ nhất và lớn nhất của $y$ trên miền $D$: $c = \min_D y, d = \max_D y$.
   - Với mỗi giá trị $y \in [c, d]$ cố định, kẻ một đường nằm ngang cắt miền $D$ từ trái qua phải: đường vào là biên trái $x = h_1(y)$, đường ra là biên phải $x = h_2(y)$.
   - Viết lại tích phân: $\int_c^d dy \int_{h_1(y)}^{h_2(y)} f(x, y) dx$.

---

### 2.3. Tọa Độ Cực và Tọa Độ Elip Trong Mặt Phẳng

#### 1. Hệ Tọa Độ Cực Phẳng (Polar Coordinates)
- Công thức chuyển đổi:
  $$ \begin{cases} x = r\cos\theta \\ y = r\sin\theta \end{cases} \qquad (r \ge 0, \ \theta \in [0, 2\pi]) $$
- Phần tử diện tích và ma trận Jacobi:
  $$ J = \det \begin{pmatrix} \frac{\partial x}{\partial r} & \frac{\partial x}{\partial \theta} \\ \frac{\partial y}{\partial r} & \frac{\partial y}{\partial \theta} \end{pmatrix} = \det \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix} = r(\cos^2\theta + \sin^2\theta) = r $$
  $$ dx dy = r \, dr d\theta $$

#### 2. Hệ Tọa Độ Cực Suy Rộng (Tọa Độ Elip)
- Dành cho miền elip $\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$:
  $$ \begin{cases} x = a r \cos\theta \\ y = b r \sin\theta \end{cases} \qquad (r \in [0, 1], \ \theta \in [0, 2\pi]) $$
- Ma trận Jacobi:
  $$ J = \det \begin{pmatrix} a\cos\theta & -a r\sin\theta \\ b\sin\theta & b r\cos\theta \end{pmatrix} = ab r $$
  $$ dx dy = ab r \, dr d\theta $$

---

### 2.4. Định Lý Đổi Biến Tích Phân Kép Tổng Quát

> [!theorem] **Định Lý Đổi Biến Trong $\mathbb{R}^2$**
> Cho $U, D$ là các tập mở bị chặn trong $\mathbb{R}^2$ và $\Phi: U \to D$ với $(x, y) = \Phi(u, v) = (x(u, v), y(u, v))$ là một phép vi phôi lớp $C^1$ (song ánh, các đạo hàm riêng liên tục và định thức Jacobi không triệt tiêu trên $U$).
> Khi đó với mọi hàm khả tích $f$ trên $D$:
> $$ \iint_D f(x, y) dx dy = \iint_U f(x(u, v), y(u, v)) |J(u, v)| du dv $$
> trong đó:
> $$ J(u, v) = \frac{\partial(x, y)}{\partial(u, v)} = \det \begin{pmatrix} \frac{\partial x}{\partial u} & \frac{\partial x}{\partial v} \\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v} \end{pmatrix} = \frac{\partial x}{\partial u}\frac{\partial y}{\partial v} - \frac{\partial x}{\partial v}\frac{\partial y}{\partial u} $$
> *Quy tắc nghịch đảo Jacobian*: Nếu việc biểu diễn $(u, v)$ theo $(x, y)$ dễ hơn, ta tính:
> $$ J(u, v) = \frac{1}{\frac{\partial(u, v)}{\partial(x, y)}} $$

---

### 2.5. Các Phép Biến Đổi Mặt Phẳng Kinh Điển Trong OLP

| STT | Phép đổi biến | Công thức nghịch đảo | Định thức Jacobi $\vert J\vert$ | Ứng dụng tiêu biểu |
|-----|---------------|----------------------|------------------------|---------------------|
| **1** | **Xoay trục $45^\circ$** | $u = x + y, \ v = x - y$ | $x = \frac{u+v}{2}, y = \frac{u-v}{2} \implies \vert J\vert = \frac{1}{2}$ | Tích phân trên hình vuông quay $[0, 1]^2$, hàm chứa $(x+y)$ |
| **2** | **Cắt tỉa tam giác** | $u = x + y, \ v = x$ | $x = v, y = u - v \implies \vert J\vert = 1$ | Miền tam giác $x, y \ge 0, x+y \le 1$, hàm phân thức $\frac{f(x+y)}{x+y}$ |
| **3** | **Biến đổi Hyperbolic** | $u = xy, \ v = \frac{y}{x}$ | $x = \sqrt{u/v}, y = \sqrt{uv} \implies \vert J\vert = \frac{1}{2v}$ | Miền giới hạn bởi các nhánh hypebol $xy = c_1, xy = c_2$ và tia $y = k x$ |
| **4** | **Phân rã Beta-Gamma** | $x = u v, \ y = u(1 - v)$ | $u = x + y, \ v = \frac{x}{x+y} \implies \vert J\vert = u$ | Chứng minh đẳng thức $\Gamma(p)\Gamma(q) = \Gamma(p+q)B(p, q)$ |

---

## 3. THUẬT TOÁN PHÂN LOẠI & QUY TRÌNH GIẢI

```mermaid
graph TD
    A[Tích phân kép cần tính: I = int int_D f x,y dx dy] --> B{Biểu thức dưới dấu tích phân có nguyên hàm sơ cấp không?}
    B -- Không: chứa e^y^2, sin x / x, v.v. --> C[Đổi thứ tự lấy tích phân: Fubini]
    C --> D[Vẽ phác họa miền D, tìm biên h_1 y <= x <= h_2 y]
    D --> E[Lấy tích phân biến x trước -> làm xuất hiện thừa số vi phân cho biến y]
    B -- Có hoặc tính trực tiếp khó khăn --> F{Biên miền D và hàm f x,y có tính đối xứng gì?}
    F -- Miền tròn x^2+y^2 <= R^2 hoặc f chứa x^2+y^2 --> G[Tọa độ cực: x = r cos theta, y = r sin theta, J = r]
    F -- Miền elip x^2/a^2 + y^2/b^2 <= 1 --> H[Tọa độ elip: x = ar cos theta, y = br sin theta, J = abr]
    F -- Miền giới hạn bởi các đường song song x+y, x-y --> I[Đổi biến afin: u = x+y, v = x-y, J = 1/2]
    F -- Tích riêng hai biến trên 0, vô cùng --> J[Ghép thành tích phân kép, chuyển tọa độ cực -> Gauss, Beta-Gamma]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Đổi Thứ Tự Tích Phân Hàm Không Có Nguyên Hàm Sơ Cấp
> **Đề bài**: Tính tích phân:
> $$ I = \int_0^1 \left( \int_x^1 e^{y^2} dy \right) dx $$
> 
> **Lời giải**:
> 1. Nhận xét: Hàm $e^{y^2}$ không có nguyên hàm sơ cấp theo biến $y$, do đó không thể tính tích phân trong trước theo thứ tự $dy dx$. Ta cần đổi thứ tự lấy tích phân.
> 2. Xác định miền phẳng $D$ từ các cận tích phân:
>    $$ D = \{ (x, y) \in \mathbb{R}^2 \mid 0 \le x \le 1, \ x \le y \le 1 \} $$
>    Đây là miền tam giác vuông giới hạn bởi các đường thẳng $x = 0$, $y = 1$ và đường chéo $y = x$.
> 3. Đổi góc nhìn sang miền loại II ($y$-simple):
>    - Chiếu miền $D$ lên trục $Oy$: tung độ $y$ biến thiên từ $0$ đến $1$ ($0 \le y \le 1$).
>    - Với mỗi $y \in [0, 1]$ cố định, hoành độ $x$ chạy từ biên trái $x = 0$ đến biên phải (đường chéo) $x = y$:
>      $$ 0 \le x \le y $$
> 4. Viết lại tích phân theo thứ tự $dx dy$:
>    $$ I = \int_0^1 \left( \int_0^y e^{y^2} dx \right) dy $$
> 5. Thực hiện tính toán:
>    - Tích phân trong theo biến $x$ (khi đó $e^{y^2}$ là hằng số):
>      $$ \int_0^y e^{y^2} dx = e^{y^2} [x]_0^y = y e^{y^2} $$
>    - Thay vào tích phân ngoài theo biến $y$:
>      $$ I = \int_0^1 y e^{y^2} dy = \frac{1}{2} \int_0^1 e^{y^2} d(y^2) = \frac{1}{2} \left[ e^{y^2} \right]_0^1 = \frac{1}{2}(e^1 - e^0) = \frac{e - 1}{2} $$
> 
> **Kết luận**: $I = \frac{e - 1}{2}$.

---

### Ví dụ 2: Đổi Biến Cắt Tỉa Tam Giác Cho Hàm Phân Thức
> **Đề bài**: Tính tích phân:
> $$ I = \iint_D \frac{\sin(x + y)}{x + y} dx dy $$
> trong đó $D$ là miền tam giác giới hạn bởi $x \ge 0, y \ge 0$ và $x + y \le 1$.
> 
> **Lời giải**:
> 1. Biểu thức dưới dấu tích phân chứa cụm $(x + y)$. Thực hiện phép đổi biến:
>    $$ \begin{cases} u = x + y \\ v = x \end{cases} \iff \begin{cases} x = v \\ y = u - v \end{cases} $$
> 2. Tính ma trận Jacobi và định thức Jacobi:
>    $$ J = \det \begin{pmatrix} \frac{\partial x}{\partial u} & \frac{\partial x}{\partial v} \\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v} \end{pmatrix} = \det \begin{pmatrix} 0 & 1 \\ 1 & -1 \end{pmatrix} = 0(-1) - 1(1) = -1 \implies |J| = 1 $$
> 3. Xác định miền biến thiên mới $D'$ trong mặt phẳng $(u, v)$:
>    - $x \ge 0 \iff v \ge 0$.
>    - $y \ge 0 \iff u - v \ge 0 \iff v \le u$.
>    - $x + y \le 1 \iff u \le 1$.
>    - Kết hợp lại: $0 \le u \le 1$ và với mỗi $u$ cố định, $0 \le v \le u$.
> 4. Thay vào tích phân:
>    $$ I = \int_0^1 du \int_0^u \frac{\sin u}{u} \cdot 1 \, dv $$
> 5. Tính tích phân trong theo $v$:
>    $$ \int_0^u \frac{\sin u}{u} dv = \frac{\sin u}{u} [v]_0^u = \frac{\sin u}{u} \cdot u = \sin u $$
>    (Thừa số $u$ ở mẫu bị triệt tiêu hoàn toàn một cách kỳ diệu!).
> 6. Tính tích phân ngoài theo $u$:
>    $$ I = \int_0^1 \sin u \, du = [-\cos u]_0^1 = -\cos 1 - (-\cos 0) = 1 - \cos 1 $$
> 
> **Kết luận**: $I = 1 - \cos 1$.

---

### Ví dụ 3: Chứng Minh Hệ Thức Liên Hệ Beta - Gamma Qua Tích Phân Kép
> **Đề bài**: Chứng minh rằng với mọi $p > 0, q > 0$:
> $$ \Gamma(p) \Gamma(q) = \Gamma(p + q) B(p, q) $$
> trong đó $\Gamma(z) = \int_0^\infty t^{z-1} e^{-t} dt$ và $B(p, q) = \int_0^1 x^{p-1} (1 - x)^{q-1} dx$.
> 
> **Lời giải**:
> 1. Viết tích hai hàm Gamma dưới dạng tích phân hai biến trên góc phần tư thứ nhất $\mathbb{R}_+^2$:
>    $$ \Gamma(p) \Gamma(q) = \left( \int_0^\infty x^{p-1} e^{-x} dx \right) \left( \int_0^\infty y^{q-1} e^{-y} dy \right) = \iint_{\mathbb{R}_+^2} x^{p-1} y^{q-1} e^{-(x + y)} dx dy $$
> 2. Thực hiện phép đổi biến phân rã Beta:
>    $$ \begin{cases} x = u v \\ y = u(1 - v) \end{cases} \qquad \text{với } u \in (0, +\infty), \ v \in (0, 1) $$
>    Nghịch đảo: $u = x + y$ và $v = \frac{x}{x + y}$.
> 3. Tính ma trận Jacobi:
>    $$ J = \det \begin{pmatrix} \frac{\partial x}{\partial u} & \frac{\partial x}{\partial v} \\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v} \end{pmatrix} = \det \begin{pmatrix} v & u \\ 1 - v & -u \end{pmatrix} = -u v - u(1 - v) = -u $$
>    Do $u > 0$ nên $|J| = u$.
> 4. Biến đổi biểu thức dưới dấu tích phân:
>    $$ x^{p-1} y^{q-1} e^{-(x+y)} |J| = (u v)^{p-1} [u(1 - v)]^{q-1} e^{-u} \cdot u $$
>    $$ = u^{p - 1 + q - 1 + 1} e^{-u} \cdot v^{p-1} (1 - v)^{q-1} = u^{p+q-1} e^{-u} \cdot v^{p-1} (1 - v)^{q-1} $$
> 5. Phân rã thành tích hai tích phân độc lập:
>    $$ \Gamma(p) \Gamma(q) = \left( \int_0^\infty u^{p+q-1} e^{-u} du \right) \left( \int_0^1 v^{p-1} (1 - v)^{q-1} dv \right) $$
> 6. Nhận dạng lại định nghĩa hàm Gamma và hàm Beta:
>    - Tích phân theo biến $u$: $\int_0^\infty u^{(p+q)-1} e^{-u} du = \Gamma(p + q)$.
>    - Tích phân theo biến $v$: $\int_0^1 v^{p-1} (1 - v)^{q-1} dv = B(p, q)$.
>    Do đó:
>    $$ \Gamma(p) \Gamma(q) = \Gamma(p + q) B(p, q) $$
> 
> **Kết luận**: Hệ thức được chứng minh hoàn toàn chặt chẽ và chuẩn mực.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Tích Phân Kép & Đổi Thứ Tự**
> - ❌ **Quên vẽ phác họa miền $D$ trước khi đổi thứ tự**:
>   Tuyệt đối không bao giờ đảo cận một cách cơ học kiểu $\int_a^b dx \int_{g_1}^{g_2} dy \to \int_{g_1}^{g_2} dy \int_a^b dx$! Cận của tích phân ngoài cùng LUÔN LUÔN phải là các hằng số độc lập, không được chứa bất kỳ biến số nào!
> - ❌ **Quên thừa số Jacobi $|J|$ khi đổi biến**:
>   - Trong tọa độ cực: Luôn có $r$ ($dx dy = r dr d\theta$).
>   - Trong tọa độ elip: Luôn có $ab r$ ($dx dy = ab r dr d\theta$).
>   - Trong biến đổi $u = x+y, v = x-y$: Quên hệ số $|J| = 1/2$.
> - ❌ **Xác định sai góc $\theta$ trong tọa độ cực**:
>   Nếu miền lấy tích phân là hình tròn lệch tâm đi qua gốc tọa độ $x^2 + y^2 \le 2a x \iff r \le 2a\cos\theta$, góc $\theta$ chỉ biến thiên trong $[-\pi/2, \pi/2]$ chứ KHÔNG PHẢI $[0, 2\pi]$!
> - ❌ **Áp dụng Fubini khi tích phân không hội tụ tuyệt đối**:
>   Nếu tích phân suy rộng có phần âm và phần dương triệt tiêu lẫn nhau dạng dao động, việc đổi thứ tự tích phân có thể cho ra kết quả sai lệch nếu không thỏa mãn điều kiện tích phân tuyệt đối $\iint |f| < \infty$.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tính tích phân kép:
> $$ I = \int_0^2 \left( \int_{y/2}^1 e^{x^2} dx \right) dy $$
> 
> **Lời giải**:
> 1. **Khảo sát và xác định miền lấy tích phân $D$**:
>    - Tích phân lặp đã cho được lấy trên miền phẳng $D$ mô tả bởi:
>      $$ D = \left\{ (x, y) \in \mathbb{R}^2 \ \middle|\ 0 \le y \le 2, \ \frac{y}{2} \le x \le 1 \right\} $$
>    - Biên của miền $D$ gồm:
>      - Đường thẳng $y = 0$ (trục hoành).
>      - Đường thẳng $x = 1$.
>      - Đường thẳng $x = \frac{y}{2} \iff y = 2x$.
>    - Đây là một miền tam giác vuông có các đỉnh tại $(0, 0)$, $(1, 0)$ và $(1, 2)$.
> 
> 2. **Chuyển đổi thứ tự lấy tích phân sang miền loại I ($x$-simple)**:
>    - Chiếu miền $D$ lên trục hoành $Ox$: Hoành độ $x$ biến thiên từ $0$ đến $1$, tức $0 \le x \le 1$.
>    - Với mỗi giá trị $x \in [0, 1]$ cố định, tung độ $y$ biến thiên từ trục hoành $y = 0$ đến đường thẳng $y = 2x$:
>      $$ 0 \le y \le 2x $$
>    - Theo Định lý Fubini, ta có thể đổi thứ tự lấy tích phân:
>      $$ I = \int_0^1 \left( \int_0^{2x} e^{x^2} dy \right) dx $$
> 
> 3. **Thực hiện tính tích phân**:
>    - Tính tích phân trong theo biến $y$:
>      $$ \int_0^{2x} e^{x^2} dy = e^{x^2} [y]_0^{2x} = 2x e^{x^2} $$
>    - Thay vào tích phân ngoài theo biến $x$:
>      $$ I = \int_0^1 2x e^{x^2} dx $$
>    - Đổi biến vi phân $d(x^2) = 2x dx$:
>      $$ I = \int_0^1 e^{x^2} d(x^2) = \left[ e^{x^2} \right]_0^1 = e^{1^2} - e^{0^2} = e - 1 $$
> 
> **Kết luận**: $I = e - 1$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Double-Integral-Change-Order]]
- **Chuyên đề Đổi biến tích phân**: [[Pattern-GT-Change-Variables]]
- **Chuyên đề Tích phân Suy rộng**: [[Pattern-GT-Improper-Integral]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
