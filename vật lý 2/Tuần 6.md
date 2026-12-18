# Lý thuyết tuần 6 – Chương 9 & 10 (Y&F: Chương 29 & 30)

> ← [[00 - Mục lục Vật lý 2]] | Bài tập mẫu: [[Bài tập tuần 6]] | Đề bài tập: [[Tuần 6_Bài tập trọng tâm.pdf]]

## Chương 9 (Y&F: Chương 29): Cảm ứng điện từ và phương trình Maxwell

**0. Thí nghiệm cảm ứng điện từ của Faraday *(Bổ sung — Thi CK: 9.1 — Lý thuyết)***

Các thí nghiệm kinh điển chứng tỏ **dòng điện cảm ứng chỉ xuất hiện khi từ thông qua mạch kín biến thiên theo thời gian**:
1. **Di chuyển nam châm lại gần hoặc ra xa cuộn dây kín:** Kim điện kế lệch khi nam châm chuyển động (chuyển động càng nhanh kim lệch càng mạnh; đổi chiều chuyển động thì đổi chiều dòng điện); nam châm đứng yên thì dòng điện bằng $0$.
2. **Đóng/ngắt khóa $K$ hoặc thay đổi biến trở trong mạch sơ cấp** đặt gần mạch thứ cấp: Trong mạch thứ cấp chỉ xuất hiện xung dòng điện cảm ứng **trong khoảng thời gian dòng sơ cấp đang tăng hoặc giảm**; khi dòng sơ cấp ổn định thì dòng cảm ứng tắt.
3. **Thay đổi diện tích hoặc quay khung dây trong từ trường đều:** Dù $\vec B$ không đổi, việc kéo giãn/thu hẹp diện tích $A$ hoặc xoay góc $\varphi$ giữa $\vec B$ và pháp tuyến $\hat n$ vẫn làm biến thiên $\Phi_B$ và sinh ra dòng điện cảm ứng.

**1. Từ thông**

$$\Phi_B=\int \vec B\cdot d\vec A=\int B\cos\varphi dA \qquad (1\ \text{Wb}=1\ \text{T·m}^2)$$

Với từ trường đều và mặt phẳng: $\Phi_B = BA\cos\varphi$.

**2. Định luật Faraday [Thi CK: 9.2 — Lý thuyết] và Định luật Lenz [Thi CK: 9.3 — Lý thuyết]**

$$\mathcal E=-N\frac{d\Phi_B}{dt},\qquad i=\frac{|\mathcal E|}{R}$$

- **Phát biểu Định luật Faraday *(Bổ sung)*:** Suất điện động cảm ứng xuất hiện trong một mạch kín có độ lớn tỉ lệ thuận với **tốc độ biến thiên của từ thông** gửi qua diện tích giới hạn bởi mạch đó. Ba cách làm thay đổi $\Phi_B = BA\cos\varphi$: thay đổi độ lớn $B(t)$, thay đổi diện tích $A(t)$ nằm trong từ trường, hoặc thay đổi góc định hướng $\varphi(t)$.
- **Phát biểu Định luật Lenz (dấu trừ):** Dòng điện cảm ứng (hoặc suất điện động cảm ứng) luôn có chiều sao cho từ trường do nó sinh ra **chống lại nguyên nhân (sự biến thiên từ thông)** đã sinh ra nó *(hệ quả của định luật bảo toàn năng lượng)*.
- Cách xác định chiều:
    1. Xem $\Phi_B$ đang tăng hay giảm.
    2. Từ trường cảm ứng ngược chiều $\vec B$ nếu $\Phi_B$ tăng, cùng chiều nếu $\Phi_B$ giảm.
    3. Dùng quy tắc nắm tay phải để suy ra chiều dòng.

**3. Suất điện động cảm ứng / chuyển động [Thi CK: 9.4 — Lý thuyết]**

- **Bản chất vi mô *(Bổ sung)*:** Khi một thanh dẫn chuyển động với vận tốc $\vec v$ trong từ trường $\vec B$, mỗi điện tích tự do $q$ trong thanh chịu lực từ $\vec F_B = q(\vec v \times \vec B)$, đẩy điện tích dồn về hai đầu thanh cho đến khi lực điện tĩnh $q\vec E$ cân bằng với lực từ ($E = vB$), tạo ra hiệu điện thế giữa hai đầu thanh.
- **Công thức tổng quát cho đoạn dây bất kỳ chuyển động trong $\vec B$:**
  $$\mathcal E = \int_a^b (\vec v \times \vec B)\cdot d\vec l,\qquad \text{mạch kín: } \mathcal E = \oint (\vec v \times \vec B)\cdot d\vec l$$
- Thanh (hoặc cạnh khung) dài $L$ chuyển động với vận tốc $v$ vuông góc với $\vec B$ (trường hợp góc $\theta$ bất kỳ giữa $\vec v$ và $\vec B$: $\mathcal E = vBL\sin\theta$):

$$\mathcal E=vBL,\qquad i=\frac{vBL}{R}$$

- **Khung dây quay đều** với tốc độ góc $\omega$ trong từ trường đều $B$ (máy phát xoay chiều): $\Phi_B(t) = BA\cos(\omega t) \implies \mathcal E(t) = N B A \omega \sin(\omega t)$.

Khung chữ nhật (Bài 3):

- Khi **đi vào** từ trường, chỉ có cạnh vuông góc với vận tốc cắt từ trường, nên $\mathcal E = vBL$.
- Khi **nằm hoàn toàn trong** từ trường, $\Phi_B$ không đổi nên $\mathcal E = 0$ và $i = 0$.
- Khi **đi ra**, $\mathcal E$ có độ lớn như lúc vào nhưng **chiều dòng điện ngược lại**.

**4. Điện trường cảm ứng (điện trường xoáy — không bảo toàn) [Thi CK: 9.5 — Lý thuyết]**

$$\oint \vec E\cdot d\vec l=-\frac{d\Phi_B}{dt}$$

- **Bản chất *(Bổ sung)*:** Bất kỳ từ trường nào biến thiên theo thời gian đều sinh ra trong không gian xung quanh một **điện trường xoáy** $\vec E_{\text{cảm ứng}}$ (tồn tại ngay cả trong chân không, không cần có dây dẫn).
- **So sánh Điện trường tĩnh vs Điện trường cảm ứng (xoáy):**

| Đặc điểm | Điện trường tĩnh ($\vec E_t$) | Điện trường cảm ứng / xoáy ($\vec E_c$) |
| :--- | :--- | :--- |
| Nguồn gốc | Điện tích tĩnh | **Từ trường biến thiên theo thời gian** ($d\vec B/dt \ne 0$) |
| Đường sức | Đường cong **hở** (từ $+$ sang $-$) | Đường cong **khép kín** (không đầu không cuối) |
| Lưu số kín $\oint \vec E\cdot d\vec l$ | $= 0$ (**trường bảo toàn / trường thế**) | $= -\dfrac{d\Phi_B}{dt} \ne 0$ (**không bảo toàn**) |
| Điện thế $V$ | Định nghĩa được ($E = -\nabla V$) | **Không định nghĩa được** hàm điện thế vô hướng $V$ |

Với cuộn dây solenoid bán kính $R$, $\dfrac{dB}{dt}=\mu_0 n\dfrac{di}{dt}$:

$$E=\frac{r}{2}\left|\frac{dB}{dt}\right|\quad(r<R),\qquad E=\frac{R^2}{2r}\left|\frac{dB}{dt}\right|\quad(r>R)$$

Dùng cho Bài 4 và Bài 5, trong đó $n$ là số vòng trên mỗi mét.

**4b. Dòng điện xoáy (Dòng Foucault) *(Bổ sung — Thi CK: 9.6 — Lý thuyết)***

- **Định nghĩa & Cơ chế:** Khi một **khối kim loại** chuyển động trong từ trường không đều hoặc đặt trong từ trường biến thiên theo thời gian, điện trường cảm ứng làm các electron tự do trong toàn bộ khối kim loại chuyển động thành những **dòng điện cảm ứng khép kín** gọi là **dòng điện xoáy (dòng Foucault)**.
- **Tính chất:**
  1. Theo định luật Lenz, dòng xoáy tạo ra **lực từ hãm chuyển động** của khối kim loại.
  2. Do khối kim loại có điện trở nhỏ, cường độ dòng xoáy có thể rất lớn, gây **tỏa nhiệt Joule ($Q = I^2Rt$)** rất mạnh.
- **Tác hại & Cách khắc phục:** Gây hao phí năng lượng và nóng lõi sắt trong máy biến áp, động cơ điện. **Khắc phục:** Chế tạo lõi từ bằng **nhiều lá thép silic mỏng ghép cách điện** với nhau (song song mặt phẳng chứa $\vec B$) để tăng điện trở và bẻ nhỏ các vòng dòng xoáy.
- **Ứng dụng có ích:** Phanh điện từ (tàu cao tốc, cân điện từ — không mài mòn cơ khí), bếp từ / lò nấu chảy kim loại cảm ứng, máy dò kim loại.

**5. Từ trường của dây dẫn thẳng dài** (Bài 1)

$$B=\frac{\mu_0 i}{2\pi r}$$

Chia khung thành dải hẹp rộng $dr$, dài $L$:

$$d\Phi_B=B\,L\,dr ;\Rightarrow; \Phi_B=\frac{\mu_0 iL}{2\pi}\ln\frac{b}{a},\qquad \mathcal E=\frac{\mu_0 L}{2\pi}\ln\frac{b}{a}\,\frac{di}{dt}$$

**6. Dòng điện dịch và định luật Ampère–Maxwell [Thi CK: 9.7 — Lý thuyết]** (Bài 6)

$$\oint \vec B\cdot d\vec l=\mu_0\left(i_C+i_D\right)_{\text{enc}},\qquad i_D=\varepsilon_0\frac{d\Phi_E}{dt},\qquad j_D=\varepsilon_0\frac{dE}{dt}$$

- **Bản chất dòng điện dịch *(Bổ sung theo Slide Ch2 tr. 13)*:**
  - Để giải quyết mâu thuẫn của định luật Ampère khi áp dụng cho hai mặt kín khác nhau bao quanh dây dẫn nối tụ điện đang nạp/xả, Maxwell bổ sung số hạng **dòng điện dịch** $i_D = \varepsilon_0 \dfrac{d\Phi_E}{dt}$ (trong điện môi: $i_D = \varepsilon\varepsilon_0\dfrac{d\Phi_E}{dt}$).
  - Dòng điện dịch **không phải dòng chuyển dời của các hạt mang điện**, không cần môi trường dẫn điện nên **tồn tại cả trong điện môi lẫn chân không** (trong chân không, dòng điện dịch **không tỏa nhiệt Joule**, nhưng vẫn sinh ra từ trường xoáy hệt như dòng điện dẫn $i_C$).
  - Trong tụ phẳng đang nạp/xả, dòng toàn phần $i_{\text{toàn phần}} = i_C + i_D$ luôn **liên tục** (khép kín) dọc theo mạch điện.

Với tụ điện phẳng diện tích $A$, khoảng cách $d$:

$$E=\frac{q}{\varepsilon_0 A},\qquad V=Ed,\qquad q=i_Ct\ (\text{khi } i_C \text{ không đổi})$$

$$\frac{dE}{dt}=\frac{i_C}{\varepsilon_0A},\qquad i_D=j_DA=i_C$$

Dòng điện dịch giữa hai bản bằng dòng điện dẫn $i_C$ ở dây nối, nên dòng điện luôn liên tục.

---

## Chương 10 (Y&F: Chương 30): Độ tự cảm

![[viz_vl2_rc_rl_transients.png]]
*Đồ thị tăng và giảm dòng điện trong mạch RL (bên phải) với hằng số thời gian $\tau_L = L/R$.*

**1. Hỗ cảm**

$$M=\frac{N_2\Phi_{B2}}{i_1}=\frac{N_1\Phi_{B1}}{i_2},\qquad \mathcal E_2=-M\frac{di_1}{dt}$$

Hai cuộn toroid chồng lên nhau, cùng $A$ và $r$ (Bài 1): từ trường cuộn 1 là $B=\dfrac{\mu_0N_1 i_1}{2\pi r}$, suy ra

$$M=\frac{\mu_0N_1N_2A}{2\pi r}$$

**2. Tự cảm**

$$L=\frac{N\Phi_B}{i},\qquad \mathcal E=-L\frac{di}{dt}$$

|Loại cuộn cảm|Từ trường|Độ tự cảm|
|---|---|---|
|Solenoid dài $\ell$|$B=\mu_0\dfrac{N}{\ell}i$|$L=\dfrac{\mu_0N^2A}{\ell}$|
|Toroid|$B=\dfrac{\mu_0Ni}{2\pi r}$|$L=\dfrac{\mu_0N^2A}{2\pi r}$|

Bài 2: từ $\mathcal E=L\dfrac{di}{dt}$ tính $L$, rồi dùng $L=\dfrac{N\Phi_B}{i}$ để tìm $N$.

**3. Năng lượng từ trường**

$$U=\frac12Li^2,\qquad u=\frac{B^2}{2\mu_0},\qquad U=u\cdot V_{\text{thể tích}}$$

Bài 3: tính $B$ trong solenoid, rồi $u$, rồi $U=u\cdot A\ell$, rồi kiểm tra bằng $L=\dfrac{\mu_0N^2A}{\ell}$ và $U=\dfrac12Li^2$.

**4. Mạch LC** (Bài 4)

Tụ điện nạp đến $V$ rồi nối với cuộn cảm, nên lúc $t=0$ có $q=Q=CV$ và $i=0$.

$$\omega=\frac{1}{\sqrt{LC}},\qquad T=2\pi\sqrt{LC}$$

$$q(t)=Q\cos\omega t,\qquad i(t)=-\omega Q\sin\omega t,\qquad I_{\max}=\omega Q=V\sqrt{\frac{C}{L}}$$

Bảo toàn năng lượng:

$$\frac{Q^2}{2C}=\frac12LI_{\max}^2$$

- Khi $i=I_{\max}$ thì $q=0$.
- Tụ xả hết **lần đầu** tại $t=\dfrac T4$, **lần thứ hai** tại $t=\dfrac{3T}{4}$.
- Đồ thị: $q$ có dạng cosin, $i$ có dạng sin (lệch pha $90^\circ$ so với $q$), cả hai đều dao động điều hòa với chu kỳ $T$.

**5. Mạch RL (Bổ sung theo Y&F Chương 30)**

Hằng số thời gian của mạch RL: $\tau = \dfrac{L}{R}$ (thời gian dòng điện biến thiên được $1 - e^{-1} \approx 63{,}2\%$ chênh lệch).
- **Khi đóng nguồn suất điện động $\mathcal{E}$ (dòng tăng):**
  $$i(t) = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right)$$
- **Khi ngắt nguồn (xả năng lượng từ trường qua $R$, dòng giảm từ $I_0$):**
  $$i(t) = I_0 e^{-t/\tau}$$
*(Lưu ý: ngay khi đóng khóa lúc $t = 0^+$, cuộn cảm chống lại sự tăng dòng đột ngột nên $i(0^+) = 0$; ở trạng thái dừng $t \to \infty$, cuộn cảm lý tưởng coi như **dây nối tắt**).*

**6. Hệ 4 Phương trình Maxwell (Tổng kết Phần I — Dạng tích phân trong chân không)**

| Định luật | Phương trình Maxwell | Ý nghĩa vật lý |
|---|---|---|
| **1. Gauss cho điện trường** | $\oint \vec{E}\cdot d\vec{A} = \dfrac{Q_{\text{trong}}}{\varepsilon_0}$ | Điện tích là nguồn gốc của điện trường tĩnh |
| **2. Gauss cho từ trường** | $\oint \vec{B}\cdot d\vec{A} = 0$ | Không tồn tại đơn cực từ; đường sức từ luôn khép kín |
| **3. Faraday** | $\oint \vec{E}\cdot d\vec{l} = -\dfrac{d\Phi_B}{dt}$ | Từ trường biến thiên sinh ra điện trường xoáy |
| **4. Ampère–Maxwell** | $\oint \vec{B}\cdot d\vec{l} = \mu_0\left(i_C + \varepsilon_0\dfrac{d\Phi_E}{dt}\right)_{\text{enc}}$ | Dòng điện hoặc điện trường biến thiên sinh ra từ trường |

---

## Mẹo làm bài

- Đổi đơn vị trước khi tính: cm → m, $\mu$s → s, mH → H, $\mu$F → F, cm² → m².
- Hằng số: $\mu_0=4\pi\times10^{-7}\ \text{T·m/A}$, $\varepsilon_0=8{,}85\times10^{-12}\ \text{F/m}$.
- Bài về chiều dòng điện: luôn xét $\Phi_B$ tăng hay giảm trước, rồi mới áp dụng Lenz.
