---
tags:
  - vat-ly-1
  - dong-hoc
  - vecto
  - sai-so
  - phy1095
---

# Tuần 1 — Sai số phép đo, Vectơ và Động học chất điểm (Chương 1–3)

← [[00 - Mục lục Vật lý 1]] | Công thức: [[Công thức cần nhớ]] | Bài tập trọng tâm: [[vật lý/Bài tập|Bài tập]]

---

## 1. Đơn vị, Sai số phép đo & Chữ số có nghĩa (`1.1 – 1.6`)

### 1.1. Sai số của phép đo trực tiếp
- **Giá trị trung bình:**
  $$\bar{A} = \frac{A_1 + A_2 + \cdots + A_n}{n} = \frac{1}{n}\sum_{i=1}^n A_i$$
- **Sai số tuyệt đối của lần đo thứ $i$:** $\Delta A_i = |A_i - \bar{A}|$.
- **Sai số tuyệt đối trung bình (sai số ngẫu nhiên):**
  $$\overline{\Delta A} = \frac{\Delta A_1 + \Delta A_2 + \cdots + \Delta A_n}{n} = \frac{1}{n}\sum_{i=1}^n \Delta A_i$$
- **Sai số tuyệt đối của phép đo:** $\Delta A = \overline{\Delta A} + \Delta A_{\text{dc}}$ (trong đó $\Delta A_{\text{dc}}$ là sai số dụng cụ).

### 1.2. Sai số của phép đo gián tiếp
Giả sử đại lượng cần đo $F$ liên hệ với các đại lượng đo trực tiếp $x, y, z$ theo hàm số $F = f(x, y, z)$:
- **Sai số tuyệt đối** xác định qua vi phân toàn phần:
  $$dF = \frac{\partial F}{\partial x}dx + \frac{\partial F}{\partial y}dy + \frac{\partial F}{\partial z}dz \implies \Delta F = \left|\frac{\partial F}{\partial x}\right|\Delta x + \left|\frac{\partial F}{\partial y}\right|\Delta y + \left|\frac{\partial F}{\partial z}\right|\Delta z$$
- **Sai số tương đối ($\delta F = \dfrac{\Delta F}{\bar{F}}$)** — hữu ích khi $F$ là tích/thương/lũy thừa:
  1. Lấy logarit tự nhiên hai vế: $\ln F = \ln f(x, y, z)$.
  2. Lấy vi phân toàn phần: $d(\ln F) = \dfrac{dF}{F}$.
  3. Lấy trị tuyệt đối từng số hạng và thay dấu vi phân $d$ bằng dấu sai số $\Delta$.
- **Biểu diễn kết quả đo:** $A = \bar{A} \pm \Delta A$ (ví dụ: $56{,}47 \pm 0{,}02\text{ mm}$).
- **Sai số phần trăm:** $\delta A (\%) = \dfrac{\Delta A}{\bar{A}} \times 100\%$.

### 1.3. Chữ số có nghĩa & Ký hiệu khoa học
- **Chữ số có nghĩa (Significant Figures):** cho biết mức độ tin cậy của kết quả đo (ví dụ: $2{,}91$ có $3$ chữ số có nghĩa; $0{,}250$ có $3$ chữ số có nghĩa).
- **Quy tắc tính toán:**
  - *Nhân / Chia:* kết quả giữ theo số chữ số có nghĩa **ít nhất** của các thừa số.
  - *Cộng / Trừ:* kết quả giữ theo hàng thập phân **kém chi tiết nhất** (ít chữ số sau dấu phẩy nhất).
  - Làm tròn ở bước cuối, không giữ thừa chữ số.
- **Ký hiệu khoa học:** viết dạng $a \times 10^n$ với $1 \le |a| < 10$ (ví dụ: $384\,000\,000\text{ m} = 3{,}84 \times 10^8\text{ m}$ — $3$ chữ số có nghĩa).
- **Chính xác (Accuracy) $\ne$ Chuẩn xác (Precision):**
  - *Chính xác:* giá trị đo gần với giá trị thực.
  - *Chuẩn xác:* các lần đo lặp lại cho kết quả sát nhau, chi tiết.
  - Kết quả đo tốt cần đạt cả hai tiêu chí và ghi đúng chữ số có nghĩa.

---

## 2. Vectơ và Các phép toán Vectơ (`1.7 – 1.10`)

- **Đại lượng vô hướng (Scalar):** chỉ có độ lớn (thời gian, khối lượng, nhiệt độ, công, năng lượng).
- **Đại lượng vectơ (Vector):** có cả độ lớn và phương, chiều (độ dịch chuyển, vận tốc, gia tốc, lực, động lượng).

### 2.1. Biểu diễn theo thành phần & Vectơ đơn vị
Trong hệ tọa độ Descartes $Oxyz$ với các vectơ đơn vị $\hat{i}, \hat{j}, \hat{k}$:
$$\vec{A} = A_x\hat{i} + A_y\hat{j} + A_z\hat{k}, \qquad |\vec{A}| = A = \sqrt{A_x^2 + A_y^2 + A_z^2}$$
Trong mặt phẳng $Oxy$ với góc $\theta$ hợp bởi $\vec{A}$ và chiều dương trục $Ox$:
$$A_x = A\cos\theta, \qquad A_y = A\sin\theta, \qquad \tan\theta = \frac{A_y}{A_x}$$
*(Lưu ý kiểm tra góc phần tư của $(A_x, A_y)$ khi dùng $\arctan$ vì $\tan(\theta + 180^\circ) = \tan\theta$.)*

- **Tổng / hiệu vectơ:** $\vec{R} = \vec{A} \pm \vec{B} \implies R_x = A_x \pm B_x,\; R_y = A_y \pm B_y,\; R_z = A_z \pm B_z$.

### 2.2. Tích vô hướng (Dot Product) & Tích có hướng (Cross Product)
| Phép toán | Biểu thức hình học | Biểu thức tọa độ | Tính chất cốt lõi |
| :--- | :--- | :--- | :--- |
| **Tích vô hướng** $\vec{A}\cdot\vec{B}$ *(ra số)* | $AB\cos\phi$ | $A_x B_x + A_y B_y + A_z B_z$ | Giao hoán; $\vec{A}\perp\vec{B} \Leftrightarrow \vec{A}\cdot\vec{B} = 0$. Dùng tính góc $\cos\phi$ và công $W = \vec{F}\cdot\vec{s}$. |
| **Tích có hướng** $\vec{C} = \vec{A}\times\vec{B}$ *(ra vectơ)* | Độ lớn $C = AB\sin\phi$; phương $\perp (\vec{A},\vec{B})$; chiều theo **quy tắc bàn tay phải** | $\begin{vmatrix}\hat{i} & \hat{j} & \hat{k}\\ A_x & A_y & A_z\\ B_x & B_y & B_z\end{vmatrix}$ | **Phản giao hoán:** $\vec{A}\times\vec{B} = -\vec{B}\times\vec{A}$. Cùng phương $\Leftrightarrow \vec{A}\times\vec{B} = \vec{0}$. Dùng cho mômen lực $\vec{\tau} = \vec{r}\times\vec{F}$ và mômen động lượng $\vec{L} = \vec{r}\times\vec{p}$. |

---

## 3. Chuyển động thẳng 1 chiều (`Chương 2`)

### 3.1. Độ dịch chuyển, Vận tốc và Gia tốc
- **Độ dịch chuyển:** $\Delta x = x_2 - x_1$ *(phụ thuộc điểm đầu và cuối, có thể âm/bằng 0; khác với quãng đường $s \ge 0$)*.
- **Vận tốc trung bình & tức thời:**
  $$v_{\text{av}-x} = \frac{\Delta x}{\Delta t} = \frac{x_2 - x_1}{t_2 - t_1}, \qquad v_x = \lim_{\Delta t \to 0}\frac{\Delta x}{\Delta t} = \frac{dx}{dt}$$
  *(Về hình học: $v_x$ là độ dốc tiếp tuyến của đồ thị $x(t)$.)*
- **Gia tốc trung bình & tức thời:**
  $$a_{\text{av}-x} = \frac{\Delta v_x}{\Delta t}, \qquad a_x = \frac{dv_x}{dt} = \frac{d^2 x}{dt^2}$$
  *(Vật tăng tốc khi $v_x$ và $a_x$ **cùng dấu**; chậm dần khi $v_x$ và $a_x$ **trái dấu**.)*

### 3.2. Bộ 4 phương trình chuyển động thẳng biến đổi đều ($a_x = \text{const}$)
| Phương trình | Đại lượng vắng mặt |
| :--- | :---: |
| $v_x = v_{0x} + a_x t$ | $x - x_0$ |
| $x = x_0 + v_{0x}t + \dfrac{1}{2}a_x t^2$ | $v_x$ |
| $v_x^2 = v_{0x}^2 + 2a_x(x - x_0)$ | $t$ |
| $x - x_0 = \dfrac{v_{0x} + v_x}{2}\,t$ | $a_x$ |

- **Rơi tự do (bỏ qua sức cản không khí):** chọn trục $Oy$ hướng lên $\implies a_y = -g$ ($g \approx 9{,}80\text{ m/s}^2$). Tại đỉnh cao nhất: $v_y = 0$ nhưng gia tốc vẫn là $a_y = -g \ne 0$.

### 3.3. Trường hợp gia tốc biến thiên theo thời gian $a_x(t)$
**Không được dùng** bộ 4 công thức $a_x = \text{const}$; phải lấy tích phân trực tiếp:
$$v_x(t) = v_{0x} + \int_0^t a_x(t')\,dt', \qquad x(t) = x_0 + \int_0^t v_x(t')\,dt'$$

---

## 4. Chuyển động trong mặt phẳng và không gian (`Chương 3`)

![[viz_vl1_projectile_motion.png]]
*Quỹ đạo chuyển động ném xiên theo các góc bắn: tầm xa đạt cực đại tại $\theta = 45^\circ$, các cặp góc phụ nhau có cùng tầm xa $R$.*

### 4.1. Vectơ vị trí, Vận tốc và Gia tốc tổng quát
$$\vec{r}(t) = x(t)\hat{i} + y(t)\hat{j} + z(t)\hat{k}, \qquad \vec{v} = \frac{d\vec{r}}{dt}, \qquad \vec{a} = \frac{d\vec{v}}{dt} = \vec{a}_{\text{tan}} + \vec{a}_{\text{rad}}$$
- $\vec{v}$ luôn **tiếp tuyến** với quỹ đạo theo chiều chuyển động.
- **Gia tốc tiếp tuyến** $a_{\text{tan}} = \dfrac{dv}{dt}$: làm thay đổi **độ lớn** vận tốc (tốc độ).
- **Gia tốc pháp tuyến / hướng tâm** $a_{\text{rad}} = \dfrac{v^2}{R}$: hướng về tâm cong, làm thay đổi **hướng** chuyển động.

### 4.2. Chuyển động ném (Projectile Motion)
Bỏ qua sức cản không khí, chọn gốc tại điểm ném $(x_0 = 0, y_0 = 0)$, trục $Oy$ hướng lên, vận tốc ban đầu $v_0$ hợp với phương ngang góc $\alpha_0$:
- **Gia tốc:** $a_x = 0$ (thẳng đều theo phương ngang), $a_y = -g$ (biến đổi đều theo phương đứng).
- **Vận tốc theo thời gian:**
  $$v_x = v_0\cos\alpha_0 = \text{const}, \qquad v_y = v_0\sin\alpha_0 - gt, \qquad v = \sqrt{v_x^2 + v_y^2}$$
- **Tọa độ theo thời gian:**
  $$x = (v_0\cos\alpha_0)t, \qquad y = (v_0\sin\alpha_0)t - \frac{1}{2}gt^2$$
- **Phương trình quỹ đạo (Parabol):**
  $$y = (\tan\alpha_0)x - \frac{g}{2v_0^2\cos^2\alpha_0}x^2$$
- **Các đại lượng đặc trưng (khi điểm rơi cùng độ cao với điểm ném $y = 0$):**
  - Thời gian đạt độ cao cực đại: $t_{\text{đỉnh}} = \dfrac{v_0\sin\alpha_0}{g}$.
  - Độ cao cực đại: $H_{\max} = \dfrac{v_0^2\sin^2\alpha_0}{2g}$.
  - Thời gian bay: $t_{\text{bay}} = \dfrac{2v_0\sin\alpha_0}{g}$.
  - Tầm bay xa: $R = \dfrac{v_0^2\sin(2\alpha_0)}{g}$ *(cực đại tại $\alpha_0 = 45^\circ$; hai góc phụ nhau $\alpha_0$ và $90^\circ - \alpha_0$ cho cùng tầm bay xa)*.
  - *Trường hợp ném ngang từ độ cao $h$:* đặt $\alpha_0 = 0, y_0 = h \implies t_{\text{chạm đất}} = \sqrt{\dfrac{2h}{g}}$ và $R = v_0\sqrt{\dfrac{2h}{g}}$.

### 4.3. Chuyển động tròn đều & không đều
- **Chuyển động tròn đều ($v = \text{const}$):** $a_{\text{tan}} = 0$, gia tốc toàn phần chính là gia tốc hướng tâm:
  $$a_{\text{rad}} = \frac{v^2}{R} = \frac{4\pi^2 R}{T^2} = \omega^2 R, \qquad v = \frac{2\pi R}{T} = \omega R$$
- **Chuyển động tròn không đều ($v$ biến thiên):** có cả $a_{\text{tan}} = \dfrac{dv}{dt}$ và $a_{\text{rad}} = \dfrac{v^2}{R}$, độ lớn gia tốc toàn phần $a = \sqrt{a_{\text{tan}}^2 + a_{\text{rad}}^2}$.

### 4.4. Vận tốc tương đối — Phép biến đổi Galile
Xét vật $P$ chuyển động so với hai hệ quy chiếu $A$ và $B$ (không quay, tốc độ nhỏ hơn rất nhiều tốc độ ánh sáng):
$$\vec{r}_{P/A} = \vec{r}_{P/B} + \vec{r}_{B/A} \implies \vec{v}_{P/A} = \vec{v}_{P/B} + \vec{v}_{B/A}$$
- Quy tắc đảo chỉ số: $\vec{v}_{A/B} = -\vec{v}_{B/A}$.
- Nếu $B$ chuyển động thẳng đều so với $A$ ($\vec{v}_{B/A} = \text{const}$) thì $\vec{a}_{P/A} = \vec{a}_{P/B}$ *(hai hệ quy chiếu quán tính có cùng gia tốc của vật)*.

---

## ⚠️ Lỗi thường gặp cần tránh
1. **Dùng công thức $R = \dfrac{v_0^2\sin 2\alpha_0}{g}$ khi điểm ném và điểm rơi không cùng độ cao:** công thức này **chỉ đúng khi $y_{\text{đầu}} = y_{\text{cuối}}$**; nếu ném từ vách đá cao $h$, bắt buộc giải phương trình bậc hai $y(t) = -h$.
2. **Dùng $v_x = v_{0x} + a_x t$ khi $a_x$ phụ thuộc $t$ hoặc $x$:** phải tích phân trực tiếp.
3. **Nhầm chậm dần với $a_x < 0$:** vật đi theo chiều âm ($v_x < 0$) và có $a_x < 0$ thì tốc độ đang **tăng** (nhanh dần theo chiều âm).
4. **Tính sai góc $\theta = \arctan(A_y/A_x)$:** khi $A_x < 0$ (góc phần tư II hoặc III), phải cộng thêm $180^\circ$ vào kết quả máy tính.
