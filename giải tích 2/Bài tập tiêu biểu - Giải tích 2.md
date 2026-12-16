---
tags:
  - calculus-2
  - giai-tich-2
  - practice
  - exercises
  - uet
---

# Bài tập tiêu biểu — Giải tích 2 (`MAT1042`)

> [!abstract] Hướng dẫn tự luyện
> Bộ **12 bài tập tự luận tiêu biểu** bao phủ trọn vẹn 6 chương [[MOC - Giải tích 2]]: Hình học không gian, Hàm véc-tơ & Khung Frenet, Vi phân & Cực trị hàm nhiều biến (Hessian & Lagrange), Tích phân bội (cực, trụ, cầu), Bộ ba định lý tích phân lớn (**Green – Stokes – Gauss**) và Phương trình vi phân cấp 2. Tự giải ra giấy trước khi bấm mở **`> Đáp án & Hướng dẫn giải chi tiết`**.

← Quay lại [[MOC - Giải tích 2]] | Tra cứu nhanh: [[Sổ tay ôn thi - Giải tích 2]]

---

### Bài 1 (Chương 1 — Đường thẳng, Mặt phẳng & Mặt bậc hai trong $\mathbb{R}^3$)
1. Viết phương trình mặt phẳng $(P)$ đi qua ba điểm $A(1, 0, -1)$, $B(2, 1, 0)$ và $C(0, 2, 1)$, rồi tính khoảng cách từ điểm $M(3, 5, -2)$ đến mặt phẳng $(P)$.
2. Đưa phương trình mặt bậc hai $4x^2 - y^2 + 4z^2 - 8x + 4y + 4 = 0$ về dạng chính tắc và gọi tên mặt đó.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 1
> 1. Ta có $\vec{AB} = \langle 1, 1, 1\rangle$ và $\vec{AC} = \langle -1, 2, 2\rangle$. Véc-tơ pháp tuyến của $(P)$ là:
>    $$\mathbf{n} = \vec{AB} \times \vec{AC} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 1 & 1 & 1 \\ -1 & 2 & 2 \end{vmatrix} = \langle 0, -3, 3\rangle = -3\langle 0, 1, -1\rangle$$
>    - Phương trình mặt phẳng $(P)$: $0(x - 1) + 1(y - 0) - 1(z + 1) = 0 \iff y - z - 1 = 0$.
>    - Khoảng cách từ $M(3, 5, -2)$ đến $(P)$:
>      $$d(M, (P)) = \frac{|5 - (-2) - 1|}{\sqrt{0^2 + 1^2 + (-1)^2}} = \frac{6}{\sqrt{2}} = 3\sqrt{2}$$
> 2. Nhóm bình phương đầy đủ:
>    $$4(x^2 - 2x + 1) - (y^2 - 4y + 4) + 4z^2 + 4 - 4 + 4 = 0 \iff \frac{(y - 2)^2}{4} - (x - 1)^2 - z^2 = 1$$
>    Đây là mặt **Hyperboloid hai tầng** (*hyperboloid of two sheets*) tâm $(1, 2, 0)$, trục đối xứng song song trục $Oy$.

---

### Bài 2 (Chương 2 — Hàm véc-tơ, Độ dài cung, Độ cong & Thành phần gia tốc)
Cho đường xoắn ốc trụ $\mathbf{r}(t) = \langle 3\cos t, \; 3\sin t, \; 4t \rangle$ với $0 \le t \le 2\pi$.
Tính độ dài cung $L$, độ cong $\kappa(t)$, gia tốc tiếp tuyến $a_T$ và gia tốc pháp tuyến $a_N$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 2
> - Tính đạo hàm bậc nhất và bậc hai:
>   $$\mathbf{r}'(t) = \langle -3\sin t, \; 3\cos t, \; 4 \rangle, \qquad \mathbf{r}''(t) = \langle -3\cos t, \; -3\sin t, \; 0 \rangle$$
> - Tốc độ: $\|\mathbf{r}'(t)\| = \sqrt{(-3\sin t)^2 + (3\cos t)^2 + 4^2} = \sqrt{9 + 16} = 5$.
> - **Độ dài cung:**
>   $$L = \int_0^{2\pi} \|\mathbf{r}'(t)\|\,dt = \int_0^{2\pi} 5\,dt = 10\pi$$
> - Tính tích có hướng:
>   $$\mathbf{r}'(t) \times \mathbf{r}''(t) = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ -3\sin t & 3\cos t & 4 \\ -3\cos t & -3\sin t & 0 \end{vmatrix} = \langle 12\sin t, \; -12\cos t, \; 9\sin^2 t + 9\cos^2 t \rangle = \langle 12\sin t, \; -12\cos t, \; 9 \rangle$$
>   $\implies \|\mathbf{r}'(t) \times \mathbf{r}''(t)\| = \sqrt{144(\sin^2 t + \cos^2 t) + 81} = \sqrt{225} = 15$.
> - **Độ cong:** $\kappa(t) = \dfrac{\|\mathbf{r}' \times \mathbf{r}''\|}{\|\mathbf{r}'\|^3} = \dfrac{15}{5^3} = \dfrac{3}{25}$.
> - **Gia tốc tiếp tuyến & pháp tuyến:**
>   $$a_T = \frac{\mathbf{r}' \cdot \mathbf{r}''}{\|\mathbf{r}'\|} = \frac{9\sin t\cos t - 9\sin t\cos t + 0}{5} = 0, \qquad a_N = \frac{\|\mathbf{r}' \times \mathbf{r}''\|}{\|\mathbf{r}'\|} = \frac{15}{5} = 3$$

---

### Bài 3 (Chương 3 — Giới hạn 2 biến, Mặt phẳng tiếp xúc & Quy tắc chuỗi)
1. Chứng minh giới hạn $\lim_{(x,y) \to (0,0)} \dfrac{xy}{x^2 + y^2}$ **không tồn tại**.
2. Viết phương trình mặt phẳng tiếp xúc của mặt $z = x^2 y + y^3$ tại điểm $P(1, 2, 10)$.
3. Với $z = x^2 y + y^3$, trong đó $x = t^2$ và $y = e^{2t}$, tính $\dfrac{dz}{dt}$ tại $t = 0$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 3
> 1. Xét giới hạn khi $(x, y) \to (0, 0)$ dọc theo các đường thẳng $y = mx$:
>    $$\lim_{x \to 0} \frac{x(mx)}{x^2 + (mx)^2} = \lim_{x \to 0} \frac{m}{1 + m^2} = \frac{m}{1 + m^2}$$
>    Với $m = 0$ giới hạn bằng $0$; với $m = 1$ giới hạn bằng $\frac{1}{2} \neq 0$. Do đó giới hạn không tồn tại.
> 2. Ta có $z_x = 2xy \implies z_x(1, 2) = 4$; $z_y = x^2 + 3y^2 \implies z_y(1, 2) = 1 + 12 = 13$.
>    - Mặt phẳng tiếp xúc tại $(1, 2, 10)$:
>      $$z - 10 = 4(x - 1) + 13(y - 2) \iff 4x + 13y - z = 20$$
> 3. Tại $t = 0$: $x(0) = 0, \; y(0) = 1$; $\frac{dx}{dt}\big|_{t=0} = 2t\big|_{t=0} = 0$, $\frac{dy}{dt}\big|_{t=0} = 2e^0 = 2$.
>    Áp dụng quy tắc chuỗi:
>    $$\frac{dz}{dt}\Big|_{t=0} = z_x(0, 1)\frac{dx}{dt}\Big|_{t=0} + z_y(0, 1)\frac{dy}{dt}\Big|_{t=0} = 0\cdot 0 + (0 + 3\cdot 1^2)\cdot 2 = 6$$

---

### Bài 4 (Chương 3 — Đạo hàm theo hướng & Véc-tơ Gradient)
Cho hàm số $f(x, y, z) = x^2 y + e^{yz}$ và điểm $P(1, 2, 0)$.
1. Tính đạo hàm của $f$ tại $P$ theo hướng của véc-tơ $\mathbf{v} = \langle 2, -1, 2\rangle$.
2. Tìm hướng và tốc độ tăng nhanh nhất của $f$ tại $P$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 4
> 1. Tính véc-tơ Gradient tại $P(1, 2, 0)$:
>    $$\nabla f(x, y, z) = \langle 2xy, \; x^2 + z e^{yz}, \; y e^{yz} \rangle \implies \nabla f(1, 2, 0) = \langle 4, \; 1, \; 2 \rangle$$
>    **Chuẩn hóa** véc-tơ hướng $\mathbf{v}$ (bước bắt buộc!):
>    $$\|\mathbf{v}\| = \sqrt{2^2 + (-1)^2 + 2^2} = 3 \implies \mathbf{u} = \frac{\mathbf{v}}{\|\mathbf{v}\|} = \left\langle \frac{2}{3}, \; -\frac{1}{3}, \; \frac{2}{3} \right\rangle$$
>    Đạo hàm theo hướng:
>    $$D_{\mathbf{u}}f(1, 2, 0) = \nabla f(1, 2, 0) \cdot \mathbf{u} = 4\left(\frac{2}{3}\right) + 1\left(-\frac{1}{3}\right) + 2\left(\frac{2}{3}\right) = \frac{11}{3}$$
> 2. Hàm $f$ tăng nhanh nhất theo hướng của $\nabla f(1, 2, 0) = \langle 4, 1, 2\rangle$ (hoặc véc-tơ đơn vị $\frac{1}{\sqrt{21}}\langle 4, 1, 2\rangle$) với tốc độ cực đại:
>    $$\max D_{\mathbf{u}}f(1, 2, 0) = \|\nabla f(1, 2, 0)\| = \sqrt{4^2 + 1^2 + 2^2} = \sqrt{21}$$

---

### Bài 5 (Chương 3 — Cực trị tự do hàm hai biến & Tiêu chuẩn Hessian)
Tìm tất cả các điểm cực đại địa phương, cực tiểu địa phương và điểm yên ngựa của hàm số:
$$f(x, y) = x^3 + y^3 - 3xy$$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 5
> 1. **Tìm điểm dừng:** giải hệ $\nabla f = \mathbf{0}$:
>    $$\begin{cases} f_x = 3x^2 - 3y = 0 \implies y = x^2 \\ f_y = 3y^2 - 3x = 0 \implies x^4 - x = 0 \iff x(x^3 - 1) = 0 \end{cases}$$
>    Ta được hai điểm dừng: $M_1(0, 0)$ và $M_2(1, 1)$.
> 2. **Phân loại bằng biệt thức Hessian $D = f_{xx} f_{yy} - (f_{xy})^2$:**
>    Ta có $f_{xx} = 6x$, $f_{yy} = 6y$, $f_{xy} = -3 \implies D(x, y) = 36xy - 9$.
>    - Tại $M_1(0, 0)$: $D(0, 0) = -9 < 0 \implies$ **$(0, 0)$ là điểm yên ngựa**.
>    - Tại $M_2(1, 1)$: $D(1, 1) = 36 - 9 = 27 > 0$ và $f_{xx}(1, 1) = 6 > 0 \implies$ **$(1, 1)$ là điểm cực tiểu địa phương**, giá trị cực tiểu $f(1, 1) = 1 + 1 - 3 = -1$.

---

### Bài 6 (Chương 3 — Cực trị có điều kiện bằng Nhân tử Lagrange)
Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x, y) = x + 2y$ trên đường tròn $x^2 + y^2 = 5$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 6
> Đặt hàm ràng buộc $g(x, y) = x^2 + y^2 = 5$. Lập hệ phương trình nhân tử Lagrange $\nabla f = \lambda \nabla g$:
> $$\begin{cases} 1 = 2\lambda x \\ 2 = 2\lambda y \\ x^2 + y^2 = 5 \end{cases}$$
> Rõ ràng $\lambda \neq 0$, chia vế theo vế hai phương trình đầu được $\frac{y}{x} = 2 \implies y = 2x$.
> Thay vào điều kiện ràng buộc:
> $$x^2 + (2x)^2 = 5 \iff 5x^2 = 5 \iff x = \pm 1$$
> Ta thu được hai điểm tới hạn trên đường tròn đóng và bị chặn: $(1, 2)$ và $(-1, -2)$.
> - $f(1, 2) = 1 + 2(2) = 5 \implies$ **GTLN bằng $5$** tại $(1, 2)$.
> - $f(-1, -2) = -1 + 2(-2) = -5 \implies$ **GTNN bằng $-5$** tại $(-1, -2)$.

---

### Bài 7 (Chương 4 — Đổi thứ tự lấy tích phân 2 lớp & Tọa độ cực)
1. Đổi thứ tự lấy tích phân và tính giá trị của:
   $$I_1 = \int_0^1 \int_y^1 e^{x^2}\,dx\,dy$$
2. Tính tích phân hai lớp $I_2 = \iint_D \cos(x^2 + y^2)\,dA$, trong đó $D$ là miền nằm trong góc phần tư thứ nhất giới hạn bởi đường tròn $x^2 + y^2 = 9$ và hai trục tọa độ.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 7
> 1. **Đổi thứ tự lấy tích phân:**
>    Miền lấy tích phân $D: \{0 \le y \le 1, \; y \le x \le 1\}$ là tam giác vuông giới hạn bởi $x = 0, y = x, x = 1$. Mô tả lại theo chiều dọc: $\{0 \le x \le 1, \; 0 \le y \le x\}$:
>    $$I_1 = \int_0^1 \left(\int_0^x e^{x^2}\,dy\right)dx = \int_0^1 x e^{x^2}\,dx = \left[\frac{1}{2}e^{x^2}\right]_0^1 = \frac{e - 1}{2}$$
> 2. **Chuyển sang tọa độ cực** ($x = r\cos\theta, y = r\sin\theta, dA = r\,dr\,d\theta$, với $0 \le r \le 3$ và $0 \le \theta \le \frac{\pi}{2}$):
>    $$I_2 = \int_0^{\pi/2} d\theta \int_0^3 \cos(r^2)\,r\,dr = \frac{\pi}{2}\left[\frac{1}{2}\sin(r^2)\right]_0^3 = \frac{\pi}{4}\sin 9$$

---

### Bài 8 (Chương 4 — Tích phân 3 lớp trong Tọa độ cầu)
Tính tích phân ba lớp:
$$I = \iiint_E e^{(x^2 + y^2 + z^2)^{3/2}}\,dV$$
trong đó $E = \{(x, y, z) \in \mathbb{R}^3 \mid x^2 + y^2 + z^2 \le 1\}$ là hình cầu đơn vị.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 8
> Chuyển sang **tọa độ cầu** ($x^2 + y^2 + z^2 = \rho^2$, yếu tố thể tích $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$):
> - $0 \le \rho \le 1$, $\quad 0 \le \phi \le \pi$, $\quad 0 \le \theta \le 2\pi$.
>
> Tách tích phân ba lớp thành tích ba tích phân độc lập:
> $$I = \int_0^{2\pi} d\theta \int_0^\pi \sin\phi\,d\phi \int_0^1 e^{\rho^3}\rho^2\,d\rho = (2\pi) \cdot \big[-\cos\phi\big]_0^\pi \cdot \left[\frac{1}{3}e^{\rho^3}\right]_0^1 = 2\pi \cdot 2 \cdot \frac{e - 1}{3} = \frac{4\pi(e - 1)}{3}$$

---

### Bài 9 (Chương 5 — Trường bảo toàn & Định lý Green)
1. Chứng minh trường véc-tơ $\mathbf{F}(x, y) = \langle 2xy + 3, \; x^2 - 4y\rangle$ là trường bảo toàn trên $\mathbb{R}^2$, tìm hàm thế vị $f(x, y)$ và tính $\int_C \mathbf{F}\cdot d\mathbf{r}$ với $C$ là đường cong bất kỳ từ $A(1, 0)$ đến $B(2, 3)$.
2. Dùng **Định lý Green** để tính tích phân đường:
   $$I = \oint_C y^2\,dx + 3xy\,dy$$
   trong đó $C$ là biên kín định hướng ngược chiều kim đồng hồ của miền nửa hình vành khăn trên $D = \{(x, y) \mid 1 \le x^2 + y^2 \le 4, \; y \ge 0\}$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 9
> 1. Với $P = 2xy + 3$ và $Q = x^2 - 4y$: $\frac{\partial Q}{\partial x} = 2x = \frac{\partial P}{\partial y}$ trên toàn mặt phẳng đơn liên $\mathbb{R}^2 \implies \mathbf{F}$ là **trường bảo toàn**.
>    - Tìm hàm thế vị $f$:
>      $$f(x, y) = \int (2xy + 3)\,dx = x^2 y + 3x + g(y) \implies f_y = x^2 + g'(y) = x^2 - 4y \implies g(y) = -2y^2$$
>      Chọn $f(x, y) = x^2 y + 3x - 2y^2$.
>    - Áp dụng Định lý cơ bản của tích phân đường:
>      $$\int_C \mathbf{F}\cdot d\mathbf{r} = f(2, 3) - f(1, 0) = (12 + 6 - 18) - (0 + 3 - 0) = -3$$
> 2. Áp dụng Định lý Green ($P = y^2, Q = 3xy \implies Q_x - P_y = 3y - 2y = y$):
>    $$I = \iint_D y\,dA = \int_0^\pi \sin\theta\,d\theta \int_1^2 r\cdot r\,dr = \big[-\cos\theta\big]_0^\pi \cdot \left[\frac{r^3}{3}\right]_1^2 = 2 \cdot \frac{8 - 1}{3} = \frac{14}{3}$$

---

### Bài 10 (Chương 5 — Định lý Stokes)
Dùng **Định lý Stokes** để tính công $\oint_C \mathbf{F} \cdot d\mathbf{r}$ của trường véc-tơ $\mathbf{F}(x, y, z) = \langle -y^2, \; x, \; z^2 \rangle$, trong đó $C$ là đường giao tuyến của mặt phẳng $y + z = 2$ và mặt trụ $x^2 + y^2 = 1$, định hướng ngược chiều kim đồng hồ khi nhìn từ trên xuống.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 10
> 1. Tính $\operatorname{curl}\mathbf{F}$:
>    $$\operatorname{curl}\mathbf{F} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ \partial_x & \partial_y & \partial_z \\ -y^2 & x & z^2 \end{vmatrix} = \langle 0 - 0, \; -(0 - 0), \; 1 - (-2y) \rangle = \langle 0, \; 0, \; 1 + 2y \rangle$$
> 2. Chọn mặt $S$ là phần mặt phẳng $z = g(x, y) = 2 - y$ nằm bên trong trụ $D: x^2 + y^2 \le 1$, pháp tuyến hướng lên trên phù hợp quy tắc bàn tay phải với chiều của $C$:
>    $$d\mathbf{S} = \langle -g_x, -g_y, 1 \rangle\,dA = \langle 0, 1, 1 \rangle\,dA$$
> 3. Áp dụng Định lý Stokes:
>    $$\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_S (\operatorname{curl}\mathbf{F})\cdot d\mathbf{S} = \iint_D (1 + 2y)\,dA = \iint_D 1\,dA + 2\iint_D y\,dA = \pi(1)^2 + 0 = \pi$$
>    *(Vì hàm $y$ lẻ đối với biến $y$ trên đĩa tròn đối xứng $D$ nên tích phân thứ hai bằng $0$.)*

---

### Bài 11 (Chương 5 — Định lý Gauss / Divergence Theorem với mặt hở)
Tính thông lượng $\iint_S \mathbf{F} \cdot d\mathbf{S}$ của trường véc-tơ $\mathbf{F}(x, y, z) = \langle x^3, \; y^3, \; z^2 \rangle$ qua **mặt bán cầu trên hở** $S: x^2 + y^2 + z^2 = 4, \; z \ge 0$, định hướng pháp tuyến hướng lên trên (ra ngoài).

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 11
> Mặt $S$ bị hở ở đáy $z = 0$. Ta **đậy nắp** bằng đĩa tròn $S_1: x^2 + y^2 \le 4, \; z = 0$ với pháp tuyến hướng **xuống dưới** $\mathbf{n}_1 = \langle 0, 0, -1\rangle$ để tạo thành mặt kín $\partial E = S \cup S_1$ bao quanh nửa khối cầu đặc $E$:
> 1. **Tính thông lượng qua nắp đáy $S_1$:**
>    Trên $S_1$ ta có $z = 0 \implies \mathbf{F}\cdot\mathbf{n}_1 = -z^2 = 0 \implies \iint_{S_1} \mathbf{F}\cdot d\mathbf{S}_1 = 0$.
> 2. **Áp dụng Định lý Gauss cho khối $E$:**
>    $$\operatorname{div}\mathbf{F} = \frac{\partial(x^3)}{\partial x} + \frac{\partial(y^3)}{\partial y} + \frac{\partial(z^2)}{\partial z} = 3(x^2 + y^2) + 2z$$
>    Chuyển sang tọa độ cầu ($0 \le \rho \le 2,\; 0 \le \phi \le \frac{\pi}{2},\; 0 \le \theta \le 2\pi$):
>    $$\iiint_E \operatorname{div}\mathbf{F}\,dV = \int_0^{2\pi} d\theta \int_0^{\pi/2} \sin\phi\,d\phi \int_0^2 \big(3\rho^2\sin^2\phi + 2\rho\cos\phi\big)\rho^2\,d\rho$$
>    $$= 2\pi \left[ 3\left(\int_0^{\pi/2}\sin^3\phi\,d\phi\right)\left[\frac{\rho^5}{5}\right]_0^2 + 2\left(\int_0^{\pi/2}\sin\phi\cos\phi\,d\phi\right)\left[\frac{\rho^4}{4}\right]_0^2 \right]$$
>    Với $\int_0^{\pi/2}\sin^3\phi\,d\phi = \frac{2}{3}$ và $\int_0^{\pi/2}\sin\phi\cos\phi\,d\phi = \frac{1}{2}$:
>    $$\iiint_E \operatorname{div}\mathbf{F}\,dV = 2\pi\left(3\cdot\frac{2}{3}\cdot\frac{32}{5} + 2\cdot\frac{1}{2}\cdot 4\right) = 2\pi\left(\frac{64}{5} + 4\right) = \frac{168\pi}{5}$$
> 3. **Kết luận:** $\iint_S \mathbf{F}\cdot d\mathbf{S} = \frac{168\pi}{5} - 0 = \frac{168\pi}{5}$.

---

### Bài 12 (Chương 6 — Phương trình vi phân tuyến tính cấp 2 hệ số hằng)
Giải bài toán giá trị ban đầu (*Initial Value Problem*):
$$y'' - 4y' + 4y = 6e^{2x}, \qquad y(0) = 1, \quad y'(0) = 5$$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 12
> 1. **Nghiệm thuần nhất $y_h$:** Phương trình đặc trưng $r^2 - 4r + 4 = 0 \iff (r - 2)^2 = 0$ có **nghiệm kép** $r = 2$:
>    $$y_h = (c_1 + c_2 x)e^{2x}$$
> 2. **Nghiệm riêng $y_p$ (Hệ số bất định):** Vì số mũ $\alpha = 2$ trùng với nghiệm đặc trưng bội $s = 2$, phải nhân thêm $x^2$:
>    $$y_p = A x^2 e^{2x}$$
>    Tính đạo hàm:
>    $$y_p' = A(2x + 2x^2)e^{2x}, \qquad y_p'' = A(2 + 8x + 4x^2)e^{2x}$$
>    Thay vào phương trình gốc:
>    $$y_p'' - 4y_p' + 4y_p = A\big[(2 + 8x + 4x^2) - 4(2x + 2x^2) + 4x^2\big]e^{2x} = 2A e^{2x} = 6e^{2x} \implies A = 3$$
> 3. **Nghiệm tổng quát & Áp điều kiện đầu:**
>    $$y(x) = (c_1 + c_2 x + 3x^2)e^{2x}$$
>    - $y(0) = c_1 = 1$.
>    - $y'(x) = (2c_1 + c_2 + (2c_2 + 6)x + 6x^2)e^{2x} \implies y'(0) = 2(1) + c_2 = 5 \implies c_2 = 3$.
>    - **Nghiệm cần tìm:** $y(x) = (1 + 3x + 3x^2)e^{2x}$.
