# Lý thuyết tuần 9 – Chương 12 (Y&F: Chương 32): Sóng điện từ

> ← [[00 - Mục lục Vật lý 2]] | Bài tập mẫu: [[Bài tập tuần 9]] | Đề bài tập: [[Tuần 9_Bài tập trọng tâm.pdf]]

## 0. Phương trình Maxwell và Sóng điện từ *(Bổ sung theo Slide Ch2 tr. 12–19 — Thi CK: 12.1 — Lý thuyết)*

### Hai luận điểm cơ bản của Maxwell
1. **Luận điểm 1 (Faraday – Maxwell):** Bất kỳ một **từ trường nào biến đổi theo thời gian** đều sinh ra một **điện trường xoáy** ($\oint \vec E\cdot d\vec l = -\dfrac{d\Phi_B}{dt}$).
2. **Luận điểm 2 (Ampère – Maxwell):** Bất kỳ một **điện trường nào biến đổi theo thời gian** đều sinh ra một **từ trường** (tương đương dòng điện dịch $\vec j_D = \varepsilon_0\dfrac{\partial \vec E}{\partial t}$, tồn tại cả trong điện môi và chân không).

### Hệ 4 phương trình Maxwell trong chân không (không nguồn: $Q=0,\; i_C=0$)
- **Dạng tích phân:** Xem bảng đầy đủ tại [[Tuần 6]] (mục 6). Trong không gian tự do không có điện tích và dòng dẫn:
  $$\oint\vec E\cdot d\vec A=0,\quad \oint\vec B\cdot d\vec A=0,\quad \oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt},\quad \oint\vec B\cdot d\vec l=\varepsilon_0\mu_0\frac{d\Phi_E}{dt}$$
- **Dạng vi phân (toán tử $\nabla$):**
  $$\nabla\cdot\vec E = 0,\quad \nabla\cdot\vec B = 0,\quad \nabla\times\vec E = -\frac{\partial\vec B}{\partial t},\quad \nabla\times\vec B = \varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}$$

### Sự hình thành & Phương trình sóng điện từ
- Khi một điện tích **chuyển động có gia tốc** (hoặc mạch dao động LC cao tần), tại điểm phát tạo ra $\vec E$ biến thiên $\to$ sinh ra $\vec B$ biến thiên ở lân cận $\to$ lại sinh ra $\vec E$ biến thiên tiếp theo... Hai trường tự duy trì và lan truyền trong không gian thành **sóng điện từ** (được Hertz kiểm chứng bằng thực nghiệm năm 1887).
- Từ phương trình Faraday và Ampère–Maxwell rút ra **phương trình sóng điện từ 1D trong chân không**:
  $$\frac{\partial^2 E_y}{\partial x^2} = \varepsilon_0\mu_0\frac{\partial^2 E_y}{\partial t^2} = \frac{1}{c^2}\frac{\partial^2 E_y}{\partial t^2},\qquad \frac{\partial^2 B_z}{\partial x^2} = \frac{1}{c^2}\frac{\partial^2 B_z}{\partial t^2}$$
- **Ý nghĩa của hệ phương trình Maxwell:**
  1. **Thống nhất** điện trường và từ trường thành một thực thể duy nhất là **trường điện từ**.
  2. **Dự đoán** sự tồn tại của sóng điện từ truyền trong chân không với tốc độ $c = \dfrac{1}{\sqrt{\varepsilon_0\mu_0}} \approx 3{,}00\times 10^8\ \mathrm{m/s}$, từ đó **chứng minh ánh sáng có bản chất là sóng điện từ**.

## 1. Tính chất cơ bản của sóng điện từ & Sóng điện từ phẳng [Thi CK: 12.2 — Lý thuyết]

![[viz_vl2_em_wave.png]]
*Sóng điện từ phẳng truyền theo trục $x$: $\vec{E} \perp \vec{B} \perp \vec{k}$, dao động cùng pha và tạo tam diện thuận với chiều truyền sóng.*

- Tồn tại cả trong môi trường vật chất lẫn **chân không** (không cần môi trường đàn hồi để truyền).
- Sóng ngang: $\vec{E} \perp \vec{B} \perp$ phương truyền sóng ($\vec v$), tạo thành **tam diện thuận** sao cho $\vec{E}\times\vec{B}$ cùng hướng truyền sóng.
- $\vec{E}$ và $\vec{B}$ luôn dao động **cùng pha** theo thời gian và không gian.
- **Đặc tính của sóng điện từ phẳng đơn sắc *(Bổ sung theo Slide Ch2 tr. 22)*:**
  1. Các **mặt sóng** (tập hợp điểm cùng pha) là những **mặt phẳng song song** nhau, vuông góc với phương truyền sóng.
  2. Các vectơ $\vec E, \vec B$ có phương không đổi (sóng phân cực thẳng) và biến thiên theo thời gian theo quy luật hình sin/cosin cùng tần số $f$.
  3. Trong một môi trường đồng chất, đẳng hướng, sóng có bước sóng xác định $\lambda = vT = \dfrac{v}{f}$.
- Trong chân không:  
    $$c=\frac{1}{\sqrt{\varepsilon_0\mu_0}}\approx 3{,}00\times10^{8}\ \text{m/s},\qquad E_{max}=cB_{max}$$

**Trong vật liệu** (Bài 1):  
$$v=\frac{1}{\sqrt{\varepsilon_{\text{tđ}}\mu_{\text{tđ}}}}=\frac{c}{\sqrt{K\,K_m}}=\frac{c}{n},\qquad E_{max}=vB_{max}$$  
trong đó $K$ (slide gọi là $\varepsilon$) là hằng số điện môi tương đối, $K_m$ (slide gọi là $\mu$) là độ từ thẩm tương đối, và $n = \sqrt{KK_m}$ (slide viết $n=\sqrt{\varepsilon\mu} \ge 1$) là **chiết suất tuyệt đối** của môi trường.

## 2. Sóng hình sin (Bài 1, 2)

$$v=\lambda f,\qquad k=\frac{2\pi}{\lambda},\qquad \omega=2\pi f=vk$$

Sóng truyền theo $+x$, điện trường theo $\hat{j}$, từ trường theo $\hat{k}$:  
$$\vec{E}=E_{max}\cos(kx-\omega t)\,\hat{j},\qquad \vec{B}=B_{max}\cos(kx-\omega t)\,\hat{k}$$

## 3. Năng lượng và cường độ sóng (Bài 3 đến 7, 9)

**Mật độ năng lượng:**  
$$u=\frac{1}{2}\varepsilon_0E^2+\frac{B^2}{2\mu_0}=\varepsilon_0E^2$$

**Vectơ Poynting:**  
$$\vec{S}=\frac{1}{\mu_0}\vec{E}\times\vec{B}$$

**Cường độ sóng** (giá trị trung bình theo thời gian của $S$):  
$$I=S_{av}=\frac{E_{max}B_{max}}{2\mu_0}=\frac{E_{max}^2}{2\mu_0c}=\frac{1}{2}\varepsilon_0cE_{max}^2=\varepsilon_0 c\,E_{rms}^2$$  
$$E_{rms}=\frac{E_{max}}{\sqrt2}$$

Nhớ thêm $I=u_{av}\,c$.

## 4. Công suất và năng lượng

- Nguồn điểm phát đều mọi hướng (Bài 3, 5, 9):  
    $$I=\frac{P}{4\pi r^2}\ \Rightarrow\ P=4\pi r^2 I$$
- Công suất qua diện tích vuông góc với phương truyền (Bài 4, 6, 9c): $P=IA$
- Năng lượng qua diện tích $A$ trong thời gian $t$ (Bài 4): $U=IAt$
- Bài 3: chỉ $5\%$ công suất là ánh sáng nhìn thấy, nên $I_{vis}=\dfrac{0{,}05\,P}{4\pi R^2}$ với $R$ là bán kính bóng đèn.

## 5. Sóng dừng, lò vi sóng (Bài 8)

- Thành kim loại là nút của điện trường.
- Khoảng cách giữa hai nút liên tiếp, hoặc giữa hai mặt phẳng bụng liên tiếp, là $\dfrac{\lambda}{2}$.
- Với lò dài $L$ có $n$ mặt phẳng bụng:  
    $$L=n\frac{\lambda}{2}\ \Rightarrow\ \lambda=\frac{2L}{n},\qquad f=\frac{c}{\lambda}$$
- Phần (c): giữ $n=5$, thay $L\to L+5{,}0\ \text{cm}$ rồi tính lại $\lambda$ và $f$.

## 6. Sóng điện từ trong dây dẫn (Bài 10)

Phương trình sóng trong dây dẫn tốt:  
$$\frac{\partial^2E_y}{\partial x^2}=\frac{\mu}{\rho}\frac{\partial E_y}{\partial t}$$

**Kiểm tra nghiệm** $E_y=E_{max}e^{-k_Cx}\cos(k_Cx-\omega t)$:  
$$\frac{\partial^2E_y}{\partial x^2}=2k_C^2E_{max}e^{-k_Cx}\sin(k_Cx-\omega t),\qquad \frac{\partial E_y}{\partial t}=\omega E_{max}e^{-k_Cx}\sin(k_Cx-\omega t)$$  
So sánh hai vế:  
$$2k_C^2=\frac{\mu\omega}{\rho}\ \Rightarrow\ k_C=\sqrt{\frac{\omega\mu}{2\rho}}$$

**Ý nghĩa vật lý:**

- Thừa số $e^{-k_Cx}$ làm biên độ giảm dần theo hàm mũ.
- Điện trường làm các điện tích tự do chuyển động, tạo dòng điện gây nhiệt $i^2R$. Năng lượng này lấy từ chính sóng, nên sóng bị suy giảm.
- Biên độ giảm còn $1/e$ tại độ sâu thấm (skin depth):  
    $$\delta=\frac{1}{k_C}=\sqrt{\frac{2\rho}{\omega\mu}}$$
- Với đồng, $f=1{,}0$ MHz, $\rho=1{,}72\times10^{-8}\ \Omega\cdot\text{m}$, $\mu=\mu_0$:  
    $$\delta=\sqrt{\frac{2(1{,}72\times10^{-8})}{(2\pi\times10^{6})(4\pi\times10^{-7})}}\approx 6{,}6\times10^{-5}\ \text{m}\approx 0{,}066\ \text{mm}$$  
    Khoảng này rất nhỏ nên sóng gần như không xuyên qua được kim loại mà bị phản xạ ở bề mặt.

## 7. Áp suất bức xạ, Thí nghiệm Hertz & Thang sóng điện từ *(Theo Slide Chương II)*

**Áp suất bức xạ & Lực tác dụng (Ch2 p.36–37):**
Sóng điện từ mang động lượng $p = \dfrac{U}{c}$, nên khi chiếu vuông góc lên diện tích $A$ với cường độ $I$:
- **Bề mặt hấp thụ hoàn toàn:**
  $$F = \frac{I A}{c},\qquad p_{\text{rad}} = \frac{I}{c}$$
- **Bề mặt phản xạ hoàn toàn:**
  $$F = \frac{2 I A}{c},\qquad p_{\text{rad}} = \frac{2I}{c}$$

**Sự phát sóng & Thí nghiệm Hertz (Ch2 p.17–32):**
- Thí nghiệm Hertz dùng hai thanh kim loại nối cuộn tự cảm và nguồn xoay chiều cao tần tạo phóng điện giữa hai quả cầu $A, B$, chứng minh trường điện từ biến thiên lan truyền trong không gian.
- **Lưỡng cực dao động (Anten):** hai điện cực cách nhau $l \ll \lambda$ phát sóng có cường độ cực đại theo phương vuông góc với trục lưỡng cực ($\theta = \pi/2$) và bằng $0$ dọc theo trục lưỡng cực ($\theta = 0$).

**Thang sóng điện từ (tăng dần tần số $f$, giảm dần bước sóng $\lambda$):**
$$\text{Sóng vô tuyến} \to \text{Vi ba} \to \text{Hồng ngoại (IR)} \to \text{Ánh sáng nhìn thấy (}380\text{–}760\text{ nm)} \to \text{Tử ngoại (UV)} \to \text{Tia X} \to \text{Tia }\gamma$$

## 8. Mẹo làm bài

- Đổi đơn vị trước: $\mu\text{T}=10^{-6}$ T, nm $=10^{-9}$ m, $1{,}4\ \text{kW/m}^2=1400\ \text{W/m}^2$.
- Từ $I$, tìm $E_{max}$ bằng $E_{max}=\sqrt{2\mu_0cI}$, rồi tìm $B_{max}=E_{max}/c$.
- Phân biệt biên độ ($E_{max}$) với giá trị hiệu dụng ($E_{rms}$) khi đề nói "hiệu dụng" (Bài 6b).
- Bài 7 (c): mật độ năng lượng trung bình $u_{av}=\dfrac{1}{2}\varepsilon_0E_{max}^2$, bao gồm cả phần điện và phần từ.
