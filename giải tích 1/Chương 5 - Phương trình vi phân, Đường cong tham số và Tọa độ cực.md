---
tags:
  - calculus-1
  - giai-tich-1
  - differential-equations
  - parametric
  - polar-coordinates
---

# Chương 5 — Phương trình vi phân, Đường cong tham số và Tọa độ cực

> [!abstract] Đối chiếu với UET Portal (`MAT1050`)
> Trong lộ trình giảng dạy **Giải tích 1** trên Portal UET, ngoài 4 chương nền tảng (Giới hạn, Đạo hàm, Tích phân, Chuỗi), học phần còn có **Chương 9 (Phương trình vi phân — Buổi 10–11)** và **Chương 10 (Phương trình tham số & Tọa độ cực — Buổi 12–13)**. Ghi chú này hệ thống hóa trọn vẹn hai mảng đó.

← [[MOC - Giải tích 1]] | Ôn nhanh: [[Sổ tay ôn thi - Giải tích 1]] | Tự luyện: [[Bài tập tiêu biểu - Giải tích 1]]

---

## Phần I: Phương trình vi phân (PTVP — Chương 9 Portal)

### 1. Khái niệm, Cấp PTVP & Bài toán giá trị ban đầu
- **Phương trình vi phân (Differential Equation):** Phương trình chứa hàm chưa biết $y(x)$ cùng một hoặc nhiều đạo hàm $y', y'', \dots, y^{(n)}$.
- **Cấp của PTVP:** Là cấp cao nhất của đạo hàm xuất hiện trong phương trình.
  - Ví dụ: $y' = xy^2$ là PTVP **cấp 1**; $m\dfrac{d^2x}{dt^2} = -kx$ (dao động lò xo) là PTVP **cấp 2**.
- **Nghiệm tổng quát (họ nghiệm):** Chứa hằng số tùy ý $C$ (bậc $n$ thường có $n$ hằng số độc lập).
- **Bài toán giá trị ban đầu (IVP):** Kèm điều kiện ban đầu dạng $y(x_0) = y_0$ để xác định duy nhất một đường cong nghiệm đi qua $(x_0, y_0)$.

### 2. Các mô hình PTVP kinh điển trên lớp
| Mô hình | Phương trình vi phân | Công thức nghiệm & Ghi chú |
| :--- | :--- | :--- |
| **Tăng trưởng lý tưởng / Phóng xạ** | $\dfrac{dP}{dt} = kP$ | $P(t) = Ce^{kt} = P(0)e^{kt}$. ($k > 0$: tăng trưởng; $k < 0$: phân rã). |
| **Tăng trưởng Logistic (giới hạn tài nguyên $M$)** | $\dfrac{dP}{dt} = kP\left(1 - \dfrac{P}{M}\right)$ | $P(t) = \dfrac{M}{1 + Ae^{-kt}}$ với $A = \dfrac{M - P(0)}{P(0)}$. Có **2 nghiệm cân bằng** $P \equiv 0$ và $P \equiv M$. |
| **Dao động điều hòa (lò xo)** | $m\dfrac{d^2x}{dt^2} = -kx$ | PTVP tuyến tính cấp 2 hệ số hằng. |
| **Mạch điện $RL$ nối tiếp** | $L\dfrac{dI}{dt} + RI = E(t)$ | PTVP tuyến tính cấp 1; dòng dừng khi $E(t)=E_0$ là $I_{\infty} = E_0/R$. |

### 3. Trường hướng (Direction Field) & Phương pháp số Euler
- **Trường hướng của $y' = F(x, y)$:** Tại mỗi điểm lưới $(x, y)$, vẽ một đoạn thẳng nhỏ có hệ số góc (độ dốc) đúng bằng $F(x, y)$. Đường nghiệm đi qua $(x_0, y_0)$ phải **tiếp xúc** với các đoạn trường hướng tại mọi điểm nó đi qua.
- **Phương pháp Euler (xấp xỉ số từng bước với bước nhảy $h$):**
  $$x_n = x_{n-1} + h, \qquad y_n = y_{n-1} + h\,F(x_{n-1}, y_{n-1})$$
  - Bước nhảy $h$ càng nhỏ, sai số tích lũy càng bé.

### 4. Giải tích các dạng PTVP cấp 1 thường gặp
1. **PTVP tách biến:**
   $$\frac{dy}{dx} = g(x)f(y) \implies \int \frac{dy}{f(y)} = \int g(x)\,dx \quad (f(y) \neq 0)$$
   - *Mẹo:* Kiểm tra thêm các nghiệm hằng $f(y) = 0$ để không sót nghiệm kỳ dị!
2. **PTVP tuyến tính cấp 1:**
   $$y' + P(x)y = Q(x)$$
   - Nhân hai vế với **thừa số tích phân** $\mu(x) = e^{\int P(x)\,dx}$:
     $$(\mu(x)y)' = \mu(x)Q(x) \implies y = \frac{1}{\mu(x)}\left(\int \mu(x)Q(x)\,dx + C\right)$$
3. **PTVP Bernoulli:**
   $$y' + P(x)y = Q(x)y^\alpha \qquad (\alpha \neq 0, 1)$$
   - Chia hai vế cho $y^\alpha$ rồi đặt $z = y^{1-\alpha} \implies z' = (1-\alpha)y^{-\alpha}y'$, đưa về PTVP tuyến tính cấp 1 theo $z$:
     $$z' + (1-\alpha)P(x)z = (1-\alpha)Q(x)$$
   - *(Lưu ý kiểm tra nghiệm tầm thường $y \equiv 0$ khi $\alpha > 0$).*
4. **PTVP đẳng cấp cấp 1:**
   $$y' = f\!\left(\frac{y}{x}\right)$$
   - Đặt $u = \dfrac{y}{x} \implies y = ux \implies y' = u'x + u$, đưa về PTVP tách biến:
     $$x\frac{du}{dx} = f(u) - u \implies \int \frac{du}{f(u) - u} = \ln|x| + C$$

---

## Phần II: Đường cong tham số & Tọa độ cực (Chương 10 Portal)

![[viz_gt1_riemann_polar.png]]
*Minh họa đường cong Cardioid ($r = 1 + \cos\theta$) và Hoa hồng 4 cánh ($r = 1.5\cos 2\theta$) trong hệ tọa độ cực (bên phải).*

### 1. Đường cong tham số: $x = f(t), \; y = g(t)$ ($a \le t \le b$)
- **Điểm đầu:** $(f(a), g(a))$; **Điểm cuối:** $(f(b), g(b))$.
- **Khử tham số:** Loại bỏ $t$ để tìm hệ thức giữa $x, y$ giúp nhận diện hình dạng, nhưng **làm mất thông tin vị trí theo thời gian $t$ và chiều chuyển động**.
  - Ví dụ: $x = \cos t, y = \sin t$ ($0 \le t \le 2\pi$) là đường tròn đi **ngược chiều kim đồng hồ 1 vòng**; còn $x = \sin 2t, y = \cos 2t$ ($0 \le t \le 2\pi$) quay **cùng chiều kim đồng hồ 2 vòng**.

#### Các công thức Giải tích cho đường cong tham số
| Đại lượng | Công thức | Điều kiện / Lưu ý |
| :--- | :--- | :--- |
| **Độ dốc tiếp tuyến** | $\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt} = \dfrac{g'(t)}{f'(t)}$ | Với $f'(t) \neq 0$. Tiếp tuyến **ngang** khi $g'(t)=0, f'(t)\ne 0$; tiếp tuyến **đứng** khi $f'(t)=0, g'(t)\ne 0$. |
| **Tính lồi – lõm (đạo hàm cấp 2)** | $\dfrac{d^2y}{dx^2} = \dfrac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}$ | Chú ý **còn chia thêm** $\dfrac{dx}{dt}$ ở mẫu! Không lấy $\frac{g''(t)}{f''(t)}$! |
| **Diện tích dưới đường cong** | $A = \int_a^b g(t)f'(t)\,dt$ | Ví dụ một nhịp Cycloid $x = r(\theta-\sin\theta), y = r(1-\cos\theta)$ ($0 \le \theta \le 2\pi$) có $A = 3\pi r^2$. |
| **Độ dài cung** | $L = \int_a^b \sqrt{\left(\dfrac{dx}{dt}\right)^2 + \left(\dfrac{dy}{dt}\right)^2}\,dt$ | Đường cong vẽ **đúng 1 lần** khi $t$ chạy từ $a$ đến $b$. |
| **Diện tích mặt tròn xoay (quanh $Ox$)** | $S = \int_a^b 2\pi y \sqrt{\left(\dfrac{dx}{dt}\right)^2 + \left(\dfrac{dy}{dt}\right)^2}\,dt$ | Với $y(t) \ge 0$ trên $[a, b]$. |

---

### 2. Hệ Tọa độ cực $(r, \theta)$ & Giải tích trong Tọa độ cực

#### Liên hệ với tọa độ Đề-các (Cartesian)
$$x = r\cos\theta, \quad y = r\sin\theta \qquad \Longleftrightarrow \qquad r^2 = x^2 + y^2, \quad \tan\theta = \frac{y}{x}$$

- Quy ước: $\theta > 0$ đo ngược chiều kim đồng hồ từ trục cực $Ox$; điểm $(-r, \theta)$ trùng với $(r, \theta + \pi)$.
- Ví dụ đường cong cực kinh điển: Đường tròn $r = 2\cos\theta \iff (x-1)^2 + y^2 = 1$; Hoa hồng 4 cánh $r = \cos 2\theta$.

#### Công thức Giải tích cho đường cong $r = f(\theta)$ ($\theta \in [a, b]$)
1. **Diện tích miền quạt cực** (giới hạn bởi $r = f(\theta)$ và hai tia $\theta = a, \theta = b$, $0 < b - a \le 2\pi$):
   $$A = \int_a^b \frac{1}{2}\big[f(\theta)\big]^2\,d\theta$$
   *(Giữa hai đường $r_{\text{ngoài}}(\theta)$ và $r_{\text{trong}}(\theta)$: $A = \frac{1}{2}\int_a^b (r_{\text{ngoài}}^2 - r_{\text{trong}}^2)\,d\theta$).*
2. **Độ dài cung cực:**
   $$L = \int_a^b \sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta$$
3. **Độ dốc tiếp tuyến tại $(r, \theta)$:** Coi $\theta$ là tham số $x(\theta) = f(\theta)\cos\theta, \; y(\theta) = f(\theta)\sin\theta$:
   $$\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}$$

---

### 3. Các đường Conic & Phương trình Conic trong Tọa độ cực

Một đường Conic là quỹ tích các điểm $P$ sao cho tỉ số khoảng cách tới tiêu điểm cố định $F$ và đường chuẩn (directrix) $l$ là hằng số **độ lệch tâm $e > 0$**:
$$\frac{|PF|}{|Pl|} = e \implies \begin{cases} e < 1 & \text{Ellipse} \\ e = 1 & \text{Parabol} \\ e > 1 & \text{Hyperbol} \end{cases}$$

- **Phương trình chính tắc Cartesian:**
  - Parabol: $x^2 = 4py$ (tiêu điểm $(0,p)$, đường chuẩn $y = -p$) hoặc $y^2 = 4px$.
  - Ellipse: $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ ($b^2 = a^2 - c^2$, $e = c/a < 1$).
  - Hyperbol: $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ ($b^2 = c^2 - a^2$, tiệm cận $y = \pm \frac{b}{a}x$, $e = c/a > 1$).
- **Phương trình Conic trong tọa độ cực** (đặt tiêu điểm $F$ tại gốc $O$, đường chuẩn cách $O$ một đoạn $d$):
  - Đường chuẩn $x = d$: $\quad r = \dfrac{ed}{1 + e\cos\theta}$
  - Đường chuẩn $x = -d$: $\quad r = \dfrac{ed}{1 - e\cos\theta}$
  - Đường chuẩn $y = d$: $\quad r = \dfrac{ed}{1 + e\sin\theta}$
  - Đường chuẩn $y = -d$: $\quad r = \dfrac{ed}{1 - e\sin\theta}$
