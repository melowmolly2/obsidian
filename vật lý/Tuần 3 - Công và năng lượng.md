---
tags:
  - vat-ly-1
  - cong-nang-luong
  - dong-luong
  - va-cham
  - phy1095
---

# Tuần 3 — Công, Năng lượng, Động lượng & Va chạm (Chương 6–8)

← [[00 - Mục lục Vật lý 1]] | Công thức: [[Công thức cần nhớ]] | Bài tập trọng tâm: [[vật lý/Bài tập|Bài tập]]

---

# Phần I — Công và Năng lượng (Chương 6–7)

## Công
- Công là một đại lượng vô hướng.
- Có thể dương, âm hoặc bằng $0$: với lực không đổi $\vec{F}$ và độ dịch chuyển $\vec{s}$, $W = \vec{F}\cdot\vec{s} = Fs\cos\phi$.
- Để tìm tổng công thực hiện lên một vật thể đang chuyển động, hãy tính tổng các lượng công được thực hiện bởi mỗi lực tác dụng lên vật. Tổng công cũng bằng công do hợp lực thực hiện lên vật.

---

## Động năng và định lý Công - Động năng
- Ý nghĩa:
  - Động năng của một vật có tốc độ $v$ bằng công đã thực hiện để tăng tốc nó từ trạng thái nghỉ đến tốc độ $v$.
  $$K = \frac{1}{2}mv^2$$
- **Định lý Công – Động năng:** Tổng công thực hiện lên chất điểm bằng độ biến thiên động năng của nó:
  $$W_{\text{tot}} = \Delta K = K_2 - K_1 = \frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2$$

---

- Chúng ta chỉ áp dụng định lý công - động năng cho vật coi là chất điểm (nghĩa là vật nhỏ, chuyển động đơn giản, không quay, và không biến dạng).
- Với các hệ phức tạp hơn (vật lớn, vật quay, hoặc hệ nhiều vật liên kết), thì sẽ xuất hiện những vấn đề sau:
  - Mỗi phần của vật có thể chuyển động khác nhau
  - Vật có thể vừa trượt vừa quay
  - Có thể có lực tác dụng giữa các phần tử bên trong hệ

---

- Khi đó, ta cần phân tích kỹ từng phần, hoặc chia nhỏ vật thành nhiều chất điểm để áp dụng định lý.

## Công và động năng khi lực thay đổi
- Hình (a) trình bày chuyển động thẳng của một vật theo trục $x$ chịu tác dụng của lực $F_x$ thay đổi khi chuyển động. Giả sử vật chuyển từ điểm $x_1$ đến $x_2$, (b) là đồ thị của thành phần $x$ của lực theo hướng $x$. Công do lực thực hiện khi dịch chuyển từ $x_1$ sang $x_2$ xấp xỉ bằng: $W = F_{ax}\Delta x_a + F_{bx}\Delta x_b + \cdots$ (xem hình c).
![](../Assets/Pasted%20image%2020260618211942.png)
- Khi số đoạn rất lớn và chiều rộng của mỗi đoạn rất nhỏ, tổng này trở thành tích phân của $F_x$ từ $x_1$ đến $x_2$ như dưới đây:
![](../Assets/Pasted%20image%2020260618212047.png)
- Trường hợp đặc biệt khi $F_x$ là không đổi, chúng ta có thể đưa nó ra ngoài dấu tích phân như sau:
$$W = \int_{x_1}^{x_2} F_x\,dx = F_x \int_{x_1}^{x_2} dx = F_x(x_2 - x_1)$$
- Đặt $s = x_2 - x_1$ là tổng độ dịch chuyển của vật. Như vậy, khi lực không đổi $F$, (6.7) trở thành $W = Fs$.
- $\rightarrow$ Công là diện tích dưới đường cong của $F_x$ là một hàm của $x$.
- Khi kéo dãn lò xo vượt quá chiều dài tự nhiên của nó một lượng $x$, ta cần tác dụng một lực có cùng độ lớn ở mỗi đầu (6.18). Nếu độ giãn $x$ nhỏ, lực tác dụng vào đầu bên phải là:
$$F_x = kx \qquad (6.8)$$
![](../Assets/Pasted%20image%2020260618212428.png)
- Để kéo dãn một lò xo, ta phải thực hiện công. Nghĩa là, ta cần tác dụng lực ngược chiều vào hai đầu của lò xo.
- Nếu giữ đầu bên trái cố định (lực chúng ta tác dụng vào đầu này không thực hiện công), thì lực ở đầu kia di chuyển từ $0$ đến cực đại $X$ thực hiện công:
$$W = \int_0^X F_x\,dx = \int_0^X kx\,dx = \frac{1}{2}kX^2 \qquad (6.9)$$
- Phương trình (6.9) giả thiết rằng lò xo ban đầu không bị kéo giãn. Nếu ban đầu lò xo đã được kéo giãn một khoảng cách $x_1$, thì công thực hiện để kéo giãn nó đến một khoảng lớn hơn $x_2$ (6.20a) là:
$$W = \int_{x_1}^{x_2} F_x\,dx = \int_{x_1}^{x_2} kx\,dx = \frac{1}{2}kx_2^2 - \frac{1}{2}kx_1^2 \qquad (6.10)$$
![](../Assets/Pasted%20image%2020260618212753.png)

### Định lý công - năng lượng cho chuyển động thẳng, lực biến đổi
Đây là một cách phát biểu khác của định lý công - năng lượng khi một lực biến đổi theo vị trí. Lưu ý rằng gia tốc $a$ của hạt có thể được biểu diễn theo nhiều cách khác nhau, sử dụng $a_x = \dfrac{dv_x}{dt}$, $v_x = \dfrac{dx}{dt}$ và quy tắc chuỗi cho đạo hàm:
$$a_x = \frac{dv_x}{dt} = \frac{dv_x}{dx}\cdot\frac{dx}{dt} = v_x\frac{dv_x}{dx} \qquad (6.11)$$
- Từ kết quả (6.7), tổng công thực hiện bởi lực $F_x$ là:
$$W_{\text{tot}} = \int_{x_1}^{x_2} F_x\,dx = \int_{x_1}^{x_2} ma_x\,dx = \int_{x_1}^{x_2} mv_x\frac{dv_x}{dx}\,dx \qquad (6.12)$$
- Bây giờ $\dfrac{dv_x}{dx}\,dx$ là sự thay đổi vận tốc $dv_x$ trong quá trình dịch chuyển $dx$. Đổi biến tích phân từ $x$ sang $v_x$ và đổi cận từ $x_1, x_2$ thành các vận tốc tương ứng $v_1, v_2$:
$$W_{\text{tot}} = \int_{v_1}^{v_2} mv_x\,dv_x$$
- Nguyên hàm của $v_x\,dv_x$ là $\dfrac{v_x^2}{2}$. Thay các cận trên và dưới, ta thu được:
$$W_{\text{tot}} = \frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2 \qquad (6.13)$$
  Đây là phương trình giống như phương trình (6.6).
  $\rightarrow$ Vì vậy định lý công - động năng vẫn đúng ngay cả khi hợp lực biến đổi theo vị trí.

### Định lý công - động năng cho chuyển động dọc theo một đường cong

--- start-multi-column: ID_pt3y
```column-settings
Number of Columns: 2
Largest Column: left
Border: disabled
Shadow: disabled
```

- Hình 6.23a cho thấy một vật chuyển động từ $P_1$ đến $P_2$ dọc theo một đường cong. Gọi $\vec{F}$ là lực tại một điểm điển hình dọc theo quỹ đạo, và gọi $\phi$ là góc giữa $\vec{F}$ và $d\vec{l}$ tại điểm này. Khi đó, yếu tố công nhỏ $dW$ thực hiện lên hạt trong quá trình dịch chuyển $d\vec{l}$ có thể được viết là:
$$dW = \vec{F}\cdot d\vec{l} = F\cos\phi\,dl = F_{\parallel}\,dl$$
- Trong đó $F_{\parallel} = F\cos\phi$ là thành phần của $\vec{F}$ theo phương song song với $d\vec{l}$ (Hình 6.23b). Công do $\vec{F}$ thực hiện để hạt di chuyển từ $P_1$ đến $P_2$ là:
$$W = \int_{P_1}^{P_2}\vec{F}\cdot d\vec{l} = \int_{P_1}^{P_2}F\cos\phi\,dl = \int_{P_1}^{P_2}F_{\parallel}\,dl \qquad (6.14)$$
- Tích phân (6.14) được gọi là tích phân đường.

--- end-column ---

![](../Assets/Pasted%20image%2020260618215351.png)

--- multi-column-end
<u>Lưu ý:</u> Chỉ có thành phần của hợp lực tịnh tiến song song với quỹ đạo, $F_{\parallel}$, mới sinh công lên vật. Do đó, chỉ thành phần này mới có thể làm thay đổi tốc độ và động năng của hạt. Thành phần vuông góc với quỹ đạo, $F_{\perp} = F\sin\phi$, không làm thay đổi tốc độ, nó chỉ tác dụng để thay đổi hướng chuyển động của vật.

## Công suất
- Công suất là tốc độ biến thiên của công theo thời gian. Tương tự như công và động năng, công suất là một đại lượng vô hướng.
- Công thực hiện trung bình trên một đơn vị thời gian, hay công suất trung bình $P_{\text{tb}}$ được định nghĩa là:
$$P_{\text{tb}} = \frac{\Delta W}{\Delta t} \qquad (6.15)$$
- Tốc độ thực hiện công có thể không phải là hằng số. Công suất tức thời $P$ là giới hạn của tỉ số (6.15) khi $\Delta t$ tiến đến $0$:
$$P = \lim_{\Delta t \to 0}\frac{\Delta W}{\Delta t} = \frac{dW}{dt}$$
- Đơn vị SI của công suất là watt ($\text{W}$). Một watt bằng $1\text{ joule}$ trên giây: $1\text{ W} = 1\text{ J/s}$. Kilowatt ($1\text{ kW} = 10^3\text{ W}$) và megawatt ($1\text{ MW} = 10^6\text{ W}$) cũng thường được sử dụng.
- Biểu diễn công suất theo lực và vận tốc: giả sử lực $\vec{F}$ tác dụng lên vật trong độ dịch chuyển $\Delta\vec{s}$. Nếu $F_{\parallel}$ là thành phần của $\vec{F}$ tiếp tuyến với quỹ đạo, thì $\Delta W = F_{\parallel}\Delta s$:
$$P_{\text{tb}} = \frac{F_{\parallel}\Delta s}{\Delta t} = F_{\parallel}\frac{\Delta s}{\Delta t} = F_{\parallel}v_{\text{av}} \qquad (6.17)$$
- Công suất tức thời $P$ là giới hạn khi $\Delta t \to 0$:
$$P = F_{\parallel}v = \vec{F}\cdot\vec{v} \qquad (6.18\text{–}6.19)$$

## Thế năng trường hấp dẫn
- Giả sử một vật có khối lượng $m$ di chuyển dọc theo trục $y$, chịu trọng lực $w = mg$, và có thể một số lực khác $\vec{F}_{\text{khác}}$. Giả thiết vật ở gần mặt đất nên trọng lực không đổi. Công mà trọng lực thực hiện khi vật di chuyển từ độ cao $y_1$ xuống độ cao thấp hơn $y_2$:
- Trọng lực và độ dịch chuyển cùng hướng nên công $W_{\text{hấp dẫn}}$ là dương:
$$W_{\text{hấp dẫn}} = F\cdot s = w(y_1 - y_2) = mgy_1 - mgy_2 \qquad (7.1)$$
![](../Assets/Pasted%20image%2020260619152433.png)
- Khi vật chuyển động lên trên ($y_2 > y_1$, Hình 7.2b), $y_1 - y_2 < 0$ nên $W_{\text{hấp dẫn}} < 0$ vì trọng lực và độ dịch chuyển ngược chiều nhau. Đại lượng $mgy$ được gọi là **thế năng (trường) hấp dẫn**, $U_{\text{hấp dẫn}}$:
![](../Assets/Pasted%20image%2020260619152629.png)
![](../Assets/Pasted%20image%2020260619152646.png)
- Giá trị ban đầu là $U_{\text{hd}1} = mgy_1$ và giá trị cuối là $U_{\text{hd}2} = mgy_2$. Sự thay đổi $\Delta U_{\text{hd}} = U_{\text{hd}2} - U_{\text{hd}1}$. Viết lại (7.1):
$$W_{\text{hd}} = U_{\text{hd}1} - U_{\text{hd}2} = -(U_{\text{hd}2} - U_{\text{hd}1}) = -\Delta U_{\text{hd}} \qquad (7.3)$$
  *Lưu ý:* Khi vật chuyển động lên, $y$ tăng, công của lực hấp dẫn âm và thế năng tăng ($\Delta U_{\text{hd}} > 0$). Khi vật chuyển động xuống, $y$ giảm, lực hấp dẫn thực hiện công dương và thế năng giảm ($\Delta U_{\text{hd}} < 0$).

### Bảo toàn cơ năng
- Giả sử trọng lực là lực duy nhất sinh công lên vật ($W_{\text{khác}} = 0$). Theo định lý công - động năng:
  $$W_{\text{tot}} = \Delta K = K_2 - K_1$$
  Mà $W_{\text{tot}} = W_{\text{hd}} = U_{\text{hd}1} - U_{\text{hd}2} = -\Delta U_{\text{hd}}$.
- Kết hợp hai phương trình trên, ta có:
![](../Assets/Pasted%20image%2020260619155541.png)
- Tổng $E = K + U_{\text{hd}}$ được gọi là **tổng cơ năng** của hệ.
- $E = K + U_{\text{hd}} = \text{const}$ (khi chỉ có trọng lực thực hiện công).
  **Chú ý:** trọng lực còn gọi là lực trọng trường.
- Khi có thêm các lực không bảo toàn (như ma sát, lực kéo, lực cản), phương trình bảo toàn năng lượng tổng quát có dạng:
  $$K_1 + U_1 + W_{\text{khác}} = K_2 + U_2$$
![](../Assets/Pasted%20image%2020260619155745.png)
  *Lưu ý:* Có thể chọn mốc thế năng ($y = 0$) tại độ cao bất kỳ; việc dịch mốc chỉ thay đổi $U_1, U_2$ một hằng số nhưng không làm đổi hiệu $U_2 - U_1$.

### Các vấn đề sử dụng cơ năng I
- Xác định trạng thái ban đầu (chỉ số 1) và trạng thái cuối cùng (chỉ số 2): vị trí và vận tốc của từng vật. Vẽ hình phác thảo.
- Định nghĩa hệ tọa độ, chọn mốc $y = 0$ và chiều dương trục $y$ hướng lên.
- Xác định mọi lực thực hiện công mà không biểu diễn được dưới dạng thế năng ($W_{\text{khác}}$). Vẽ sơ đồ vật thể tự do (FBD).
- Liệt kê các đại lượng đã biết, chưa biết và lập phương trình $K_1 + U_1 + W_{\text{khác}} = K_2 + U_2$.

### Thế năng trọng trường cho chuyển động dọc theo một quỹ đạo cong

--- start-multi-column: ID_sccm
```column-settings
Number of Columns: 2
Largest Column: left
Border: disabled
Shadow: disabled
```
Trong hai ví dụ ở trên, vật thể di chuyển dọc theo một đường thẳng đứng. Điều gì sẽ xảy ra khi quỹ đạo nghiêng hoặc cong (7.7a)? Vật thể chịu tác dụng của trọng lực $\vec{w} = m\vec{g}$ và có thể cả các lực khác $\vec{F}_{\text{khác}}$.

--- column-end ---

![](../Assets/Pasted%20image%2020260620102445.png)
--- end-multi-column
- Để tìm công $W_{\text{hd}}$ thực hiện bởi trọng lực trên đoạn nhỏ $\Delta\vec{s} = \Delta x\hat{i} + \Delta y\hat{j}$ với $\vec{w} = m\vec{g} = -mg\hat{j}$:
$$W_{\text{hd}} = \vec{w}\cdot\Delta\vec{s} = (-mg\hat{j})\cdot(\Delta x\hat{i} + \Delta y\hat{j}) = -mg\Delta y$$
- Công thực hiện bởi trọng lực chỉ phụ thuộc vào độ chênh lệch độ cao $\Delta y$, không phụ thuộc hình dạng quỹ đạo:
$$W_{\text{hd}} = -mg(y_2 - y_1) = mgy_1 - mgy_2 = U_{\text{hd}1} - U_{\text{hd}2}$$

## Thế năng đàn hồi
- Công mà ta thực hiện để kéo dài lò xo từ $x_1$ đến $x_2$ là:
$$W = \frac{1}{2}kx_2^2 - \frac{1}{2}kx_1^2 \qquad (7.8)$$
- Đổi dấu (7.8), công do lực đàn hồi của lò xo thực hiện là:
$$W_{\text{el}} = \frac{1}{2}kx_1^2 - \frac{1}{2}kx_2^2 = U_{\text{el}1} - U_{\text{el}2} \qquad (7.9)$$
- Thế năng đàn hồi ($U_{\text{el}} = \dfrac{1}{2}kx^2$):
![](../Assets/Pasted%20image%2020260620103350.png)
- Công $W_{\text{el}}$ thực hiện bởi lò xo:
![](../Assets/Pasted%20image%2020260620103404.png)
- Nếu lực đàn hồi là lực *duy nhất* thực hiện công lên vật thì:
$$W_{\text{tot}} = W_{\text{el}} = U_{\text{el}1} - U_{\text{el}2} = K_2 - K_1 \implies K_1 + U_{\text{el}1} = K_2 + U_{\text{el}2}$$
![](../Assets/Pasted%20image%2020260620103459.png)

## Lực thế và công của trường lực thế
**Lực bảo toàn (Lực thế):** Một lực cho phép chuyển đổi hai chiều giữa động năng và thế năng được gọi là lực bảo toàn (trọng lực, lực đàn hồi, lực hấp dẫn, lực tĩnh điện).
- Công thực hiện bởi một lực bảo toàn có bốn tính chất tương đương:
  1. Công có thể biểu thị dưới dạng hiệu giữa giá trị đầu và giá trị cuối của một hàm thế năng: $W = U_1 - U_2 = -\Delta U$.
  2. Công có tính thuận nghịch.
  3. Công không phụ thuộc vào đường đi của vật mà ==chỉ phụ thuộc== vào điểm bắt đầu và điểm kết thúc.
  4. Trên mọi quỹ đạo khép kín, tổng công bằng không ($\oint \vec{F}\cdot d\vec{l} = 0$). Khi chỉ có các lực bảo toàn thực hiện công, tổng cơ năng $E = K + U$ không đổi.

**Định luật bảo toàn năng lượng:** Năng lượng không tự sinh ra hay mất đi, mà chỉ biến đổi từ dạng này sang dạng khác (ví dụ khi có ma sát trượt, công ma sát $W_f = -f_k s = -\Delta U_{\text{int}}$ chuyển thành nội năng / nhiệt năng):
$$\Delta K + \Delta U + \Delta U_{\text{int}} = 0$$
![](../Assets/Pasted%20image%2020260620103816.png)

## Biểu đồ năng lượng & Quan hệ giữa Lực và Thế năng (`7.4 – 7.5`)
- Xét chuyển động 1 chiều chịu tác dụng của lực bảo toàn $F_x(x)$. Trong dịch chuyển nhỏ $\Delta x$, công thực hiện bởi lực xấp xỉ là $W = F_x(x)\Delta x = -\Delta U \implies F_x(x) \approx -\dfrac{\Delta U}{\Delta x}$.
- Cho $\Delta x \to 0$, ta thu được mối liên hệ vi phân giữa **lực bảo toàn** và **hàm thế năng**:
  $$F_x(x) = -\frac{dU(x)}{dx}$$
  Trong không gian 3 chiều:
  $$\vec{F} = -\left(\frac{\partial U}{\partial x}\hat{i} + \frac{\partial U}{\partial y}\hat{j} + \frac{\partial U}{\partial z}\hat{k}\right) = -\nabla U$$
- **Đọc biểu đồ thế năng $U(x)$ với tổng cơ năng $E = K + U(x) = \text{const}$:**
  - *Miền chuyển động khả dĩ:* $K = E - U(x) \ge 0 \iff U(x) \le E$.
  - *Điểm quay đầu (Turning Points):* các vị trí mà $U(x) = E \implies K = 0, v = 0$; tại đó lực $F_x$ kéo vật quay ngược lại.
  - *Vị trí cân bằng ($F_x = 0 \iff \dfrac{dU}{dx} = 0$):*
    - **Cân bằng bền:** cực tiểu địa phương của $U(x)$ ($\dfrac{d^2U}{dx^2} > 0$). Lệch nhẹ sẽ xuất hiện lực kéo về vị trí cân bằng.
    - **Cân bằng không bền:** cực đại địa phương của $U(x)$ ($\dfrac{d^2U}{dx^2} < 0$). Lệch nhẹ sẽ bị đẩy ra xa.
    - **Cân bằng phiếm định:** $U(x) = \text{const}$ trong một khoảng.

---

# Phần II — Động lượng, Xung lượng và Va chạm (Chương 8)

## 1. Động lượng và Xung lượng (`8.1`)
- **Động lượng (Momentum)** của chất điểm khối lượng $m$, vận tốc $\vec{v}$ là đại lượng vectơ:
  $$\vec{p} = m\vec{v} \qquad (\text{đơn vị SI: kg}\cdot\text{m/s} = \text{N}\cdot\text{s})$$
- **Dạng tổng quát của Định luật II Newton:**
  $$\sum\vec{F} = \frac{d\vec{p}}{dt}$$
  *(Đúng ngay cả khi khối lượng $m$ thay đổi theo thời gian!)*
- **Xung lượng của lực (Impulse — $\vec{J}$):**
  $$\vec{J} = \int_{t_1}^{t_2}\sum\vec{F}\,dt = \vec{F}_{\text{av}}\Delta t$$
  *(Về hình học: $J_x$ là diện tích dưới đường cong đồ thị $F_x(t)$.)*
- **Định lý Xung lượng – Động lượng:**
  $$\vec{J} = \vec{p}_2 - \vec{p}_1 = \Delta\vec{p} = m\vec{v}_2 - m\vec{v}_1$$
  *(Chiếu lên từng trục $x, y, z$: chú ý dấu của vận tốc khi vật bật ngược chiều sau va chạm!)*

## 2. Định luật bảo toàn động lượng (`8.2`)
Xét hệ nhiều chất điểm $A, B, \dots$: các nội lực triệt tiêu nhau từng đôi một theo Định luật III Newton ($\vec{F}_{A\text{ lên }B} + \vec{F}_{B\text{ lên }A} = \vec{0}$). Do đó:
$$\sum\vec{F}_{\text{ext}} = \frac{d\vec{P}}{dt}, \qquad \vec{P} = \vec{p}_A + \vec{p}_B + \cdots = \sum_i m_i\vec{v}_i$$
- **Định luật bảo toàn động lượng:** Nếu tổng **ngoại lực** tác dụng lên hệ bằng không ($\sum\vec{F}_{\text{ext}} = \vec{0}$, hệ cô lập), thì tổng động lượng của hệ không đổi:
  $$\vec{P}_{\text{trước}} = \vec{P}_{\text{sau}} \iff m_A\vec{v}_{A1} + m_B\vec{v}_{B1} = m_A\vec{v}_{A2} + m_B\vec{v}_{B2}$$
- *Lưu ý quan trọng:*
  - Có thể chỉ bảo toàn động lượng theo **một phương** (ví dụ phương ngang $Ox$ khi $\sum F_{\text{ext},x} = 0$, dù theo phương đứng có trọng lực).
  - Trong thời gian va chạm rất ngắn ($\Delta t \to 0$), nội lực tương tác cực lớn so với các ngoại lực hữu hạn (như trọng lực, ma sát) nên coi gần đúng $\vec{P}$ được bảo toàn ngay trước và ngay sau va chạm.

## 3. Phân loại va chạm & Công thức giải nhanh (`8.3 – 8.4`)

| Loại va chạm | Động lượng $\vec{P}$ | Động năng $K$ | Đặc điểm & Hệ thức cốt lõi |
| :--- | :---: | :---: | :--- |
| **Va chạm đàn hồi** *(Elastic)* | Bảo toàn | **Bảo toàn** ($K_1 = K_2$) | Không mất cơ năng sang nhiệt/biến dạng. 1D có hệ thức vận tốc tương đối cực tiện lợi (bên dưới). |
| **Va chạm không đàn hồi** *(Inelastic)* | Bảo toàn | Không bảo toàn ($K_2 < K_1$) | Một phần động năng chuyển thành nhiệt năng, âm thanh, công biến dạng. |
| **Va chạm mềm hoàn toàn** *(Completely Inelastic)* | Bảo toàn | Giảm nhiều nhất | Hai vật **dính chặt vào nhau** và chuyển động cùng vận tốc chung $\vec{v}_2 = \dfrac{m_A\vec{v}_{A1} + m_B\vec{v}_{B1}}{m_A + m_B}$. |

### 3.1. Công thức va chạm đàn hồi 1 chiều (trục $Ox$)
Kết hợp bảo toàn động lượng $m_A v_{A1x} + m_B v_{B1x} = m_A v_{A2x} + m_B v_{B2x}$ và bảo toàn động năng cho ra hệ thức bậc nhất cực dễ giải:
$$v_{B2x} - v_{A2x} = -(v_{B1x} - v_{A1x})$$
*(Tốc độ tách ra sau va chạm bằng tốc độ tiến lại gần trước va chạm.)*

- **Trường hợp đặc biệt — vật $B$ ban đầu đứng yên ($v_{B1x} = 0$):**
  $$v_{A2x} = \frac{m_A - m_B}{m_A + m_B}\,v_{A1x}, \qquad v_{B2x} = \frac{2m_A}{m_A + m_B}\,v_{A1x}$$
  - Nếu $m_A = m_B$: hai vật **trao đổi vận tốc** ($v_{A2x} = 0,\; v_{B2x} = v_{A1x}$).
  - Nếu $m_A \ll m_B$ (bóng đập tường): $v_{A2x} \approx -v_{A1x},\; v_{B2x} \approx 0$.
  - Nếu $m_A \gg m_B$: $v_{A2x} \approx v_{A1x},\; v_{B2x} \approx 2v_{A1x}$.

### 3.2. Bài toán kinh điển: Con lắc thử đạn (Ballistic Pendulum)
Đạn khối lượng $m$ bay vận tốc $v_1$ cắm vào khối gỗ $M$ treo đứng yên, sau đó cả hệ văng lên độ cao cực đại $h$:
- **Giai đoạn 1 (Va chạm mềm):** chỉ bảo toàn **động lượng** *(KHÔNG bảo toàn cơ năng!)* $\implies V = \dfrac{m}{m + M}v_1$.
- **Giai đoạn 2 (Đu lên độ cao $h$):** bảo toàn **cơ năng** *(KHÔNG bảo toàn động lượng vì có trọng lực & lực căng dây!)* $\implies \dfrac{1}{2}(m+M)V^2 = (m+M)gh \implies v_1 = \dfrac{m+M}{m}\sqrt{2gh}$.

### 3.3. Va chạm 2 chiều
Tách bảo toàn động lượng thành 2 phương trình độc lập theo trục $Ox$ và $Oy$:
$$m_A v_{A1x} + m_B v_{B1x} = m_A v_{A2x} + m_B v_{B2x}$$
$$m_A v_{A1y} + m_B v_{B1y} = m_A v_{A2y} + m_B v_{B2y}$$
*(Nếu va chạm đàn hồi 2D của hai vật cùng khối lượng $m_A = m_B$ với vật $B$ đứng yên: góc giữa hai hướng vận tốc sau va chạm luôn bằng $90^\circ$!)*

## 4. Khối tâm & Chuyển động phản lực (`8.5 – 8.6`)

### 4.1. Khối tâm (Center of Mass — CM)
- **Tọa độ khối tâm:**
  - Hệ chất điểm rời rạc ($M = \sum m_i$):
    $$\vec{r}_{\text{cm}} = \frac{\sum_i m_i\vec{r}_i}{\sum_i m_i} \iff x_{\text{cm}} = \frac{\sum m_i x_i}{M},\; y_{\text{cm}} = \frac{\sum m_i y_i}{M},\; z_{\text{cm}} = \frac{\sum m_i z_i}{M}$$
  - Vật rắn liên tục: $\vec{r}_{\text{cm}} = \dfrac{1}{M}\int \vec{r}\,dm$.
- **Vận tốc và Gia tốc khối tâm:**
  $$\vec{v}_{\text{cm}} = \frac{\sum m_i\vec{v}_i}{M} = \frac{\vec{P}}{M} \implies \vec{P} = M\vec{v}_{\text{cm}}$$
  $$\sum\vec{F}_{\text{ext}} = M\vec{a}_{\text{cm}}$$
  *(Ý nghĩa: Khối tâm của một hệ chất điểm chuyển động hệt như một chất điểm có khối lượng bằng tổng khối lượng $M$ của hệ, chịu tác dụng của tổng ngoại lực — ví dụ mảnh pháo hoa nổ trên không nhưng khối tâm vẫn tiếp tục đi theo quỹ đạo parabol ban đầu.)*

### 4.2. Chuyển động phản lực (Tên lửa — Rocket Propulsion)
Tên lửa khối lượng $m$ phụt khí ra sau với tốc độ tương đối không đổi $v_{\text{ex}}$ so với tên lửa (tốc độ giảm khối lượng $-\dfrac{dm}{dt} > 0$):
- **Lực đẩy (Thrust):** $F_{\text{đẩy}} = -v_{\text{ex}}\dfrac{dm}{dt}$.
- **Phương trình chuyển động trong không gian không trọng lực:** $m\dfrac{dv}{dt} = -v_{\text{ex}}\dfrac{dm}{dt}$.
- **Công thức tên lửa Tsiolkovsky:**
  $$v - v_0 = v_{\text{ex}}\ln\left(\frac{m_0}{m}\right)$$
