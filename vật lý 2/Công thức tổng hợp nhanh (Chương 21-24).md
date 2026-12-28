---
tags:
  - vat-ly-2
  - cong-thuc
  - tinh-dien
course: Vật lý đại cương 2
---

# Công thức tổng hợp nhanh (Chương 21–24: Tĩnh điện & Tụ điện)

> ← [[00 - Mục lục Vật lý 2]] | Đề cương cuối kỳ: [[01 - Tổng hợp ôn thi cuối kỳ Vật lý 2 (30 mục)]] | Lý thuyết chi tiết: [[Tuần 1]] · [[Tuần 2]]

---

## Chương 21 & 22: Điện trường, Lực điện & Định luật Gauss

### 1. Điện tích & Định luật Coulomb

$$q = ne,\qquad F = k\frac{|q_1 q_2|}{r^2},\qquad k = \frac{1}{4\pi\varepsilon_0} \approx 8{,}99\times 10^{9}\ \mathrm{N\cdot m^2/C^2}$$

- **Điện tích nguyên tố:** $e = 1{,}602\times 10^{-19}\ \mathrm{C}$; $\varepsilon_0 = 8{,}854\times 10^{-12}\ \mathrm{C^2/(N\cdot m^2)}$.
- **Số electron trong vật:** $N_e = Z \cdot \dfrac{m}{A} \cdot N_A$ ($N_A = 6{,}022\times 10^{23}\ \mathrm{mol^{-1}}$).
- Cùng dấu → **đẩy**, trái dấu → **hút**. Định luật III Newton: $\vec F_{12} = -\vec F_{21}$.
- **Nguyên lý chồng chất:** $\vec F_{\text{tổng}} = \sum \vec F_i$, $\vec E_{\text{tổng}} = \sum \vec E_i$ (chiếu $Ox, Oy$ rồi $E = \sqrt{E_x^2 + E_y^2}$, $\tan\alpha = E_y/E_x$).

### 2. Điện trường của các phân bố đối xứng

$$\vec E = \frac{\vec F}{q},\qquad E_{\text{điểm}} = k\frac{|Q|}{r^2}$$

| Phân bố điện tích | Công thức $E$ | Ghi chú |
| :--- | :--- | :--- |
| Điện tích điểm | $E = k\dfrac{\|q\|}{r^2}$ | Ra xa nếu $q>0$, hướng vào nếu $q<0$ |
| Dây thẳng dài vô hạn | $E = \dfrac{\lambda}{2\pi\varepsilon_0 r}$ | Vuông góc với dây |
| Thanh hữu hạn (cách thanh $d$) | $E = \dfrac{k\lambda}{d}(\sin\theta_2 - \sin\theta_1)$ | $\theta_1, \theta_2$: góc hai đầu thanh so với đường vuông góc |
| Vòng dây tròn bán kính $R$ (trên trục) | $E = \dfrac{kQx}{(x^2 + R^2)^{3/2}}$ | $x$: khoảng cách từ tâm vòng |
| Đĩa tròn bán kính $R$ (trên trục) | $E = \dfrac{\sigma}{2\varepsilon_0}\left(1 - \dfrac{z}{\sqrt{z^2 + R^2}}\right)$ | $\sigma = Q/(\pi R^2)$ |
| Tấm phẳng vô hạn cách điện | $E = \dfrac{\sigma}{2\varepsilon_0}$ | Nhiều tấm: cộng đại số theo hướng |
| Ngay sát mặt vật dẫn | $E = \dfrac{\sigma}{\varepsilon_0}$ | Bên trong vật dẫn cân bằng: $E = 0$ |

- Khi $r \gg$ kích thước vật mang điện → coi như **điện tích điểm**.

### 3. Lưỡng cực điện

$$\vec p = q\vec d\ (-q \to +q),\qquad \vec\tau = \vec p \times \vec E\ (\tau = pE\sin\varphi),\qquad U = -\vec p\cdot\vec E = -pE\cos\varphi$$

- Điện trường trên trục ở xa ($r \gg d$): $E = \dfrac{2kp}{r^3}$ (trên mặt trung trực: $E = \dfrac{kp}{r^3}$).

### 4. Chuyển động & Cân bằng điện tích

- **Hạt trong điện trường đều:** gia tốc $a = \dfrac{qE}{m}$ (song song $\vec E$), vuông góc $\vec E$ chuyển động đều.
  $$v = v_0 + at,\qquad s = v_0 t + \frac{1}{2}at^2,\qquad v^2 = v_0^2 + 2as$$
  *(Bỏ qua trọng lực khi $qE \gg mg$; electron lệch mạnh hơn proton vì $m_p \approx 1836\,m_e$.)*
- **Con lắc tĩnh điện (hai quả cầu treo dây dài $L$):**
  $$\tan\theta = \frac{F_e}{mg} = \frac{kq^2}{mg\,r^2},\qquad r = 2L\sin\theta$$
- **Cân bằng ba điện tích thẳng hàng:** điện tích thứ ba đặt **giữa** hai điện tích cùng dấu, gần điện tích **nhỏ hơn**, **trái dấu** với hai điện tích kia.

### 5. Định luật Gauss

$$\oint \vec E\cdot d\vec A = \frac{Q_{\text{enc}}}{\varepsilon_0},\qquad Q_{\text{enc}} = \int \rho\,dV$$

| Đối xứng | Mặt Gauss | $dV$ | Kết quả |
| :--- | :--- | :--- | :--- |
| Cầu | Mặt cầu | $4\pi r^2\,dr$ | $E = kQ_{\text{enc}}/r^2$ |
| Trụ | Mặt trụ | $2\pi r\,l\,dr$ | $E = \lambda_{\text{enc}}/(2\pi\varepsilon_0 r)$ |
| Phẳng | Hộp / trụ | $A\,dx$ | $E = \sigma/(2\varepsilon_0)$ |

| Đặc điểm | Vật dẫn | Chất cách điện |
| :--- | :--- | :--- |
| $E$ bên trong | **$= 0$** | $\ne 0$ |
| Điện tích phân bố | Chỉ trên **bề mặt** | Trong **thể tích** |
| $E$ sát mặt ngoài | $\sigma/\varepsilon_0$ | $\sigma/(2\varepsilon_0)$ (mỗi mặt) |

---

## Chương 23: Điện thế & Thế năng điện

### 1. Điện thế, thế năng & công của lực điện

$$V = \frac{U}{q},\qquad U = qV,\qquad W_{A\to B} = q(V_A - V_B) = -\Delta U = \Delta K$$

> Công của lực điện **không phụ thuộc đường đi**, chỉ phụ thuộc điểm đầu và điểm cuối.

- **Thế năng hệ nhiều điện tích:** $U = \displaystyle\sum_{i<j}\frac{kq_i q_j}{r_{ij}}$.
- **Bảo toàn cơ năng:** $\dfrac{1}{2}mv_A^2 + qV_A = \dfrac{1}{2}mv_B^2 + qV_B$.
  *(Electron tăng tốc qua $\Delta V$: $v = \sqrt{2e\Delta V/m_e}$.)*

### 2. Điện thế của các hệ hay gặp (vô hướng — giữ nguyên dấu $q_i$)

| Nguồn | Công thức $V$ |
| :--- | :--- |
| Điện tích điểm | $V = \dfrac{kq}{r}$ |
| Nhiều điện tích điểm | $V = \displaystyle\sum \frac{kq_i}{r_i}$ |
| Vỏ cầu ($r \ge R$ / $r < R$) | $V = \dfrac{kQ}{r}$ / $V = \dfrac{kQ}{R} = \text{const}$ |
| Hai vỏ cầu đồng tâm dẫn | $V_a - V_b = kq\left(\dfrac{1}{r_a} - \dfrac{1}{r_b}\right)$ |
| Trên trục vòng tròn bán kính $R$ | $V = \dfrac{kQ}{\sqrt{x^2 + R^2}}$ |
| Trụ dài (bên ngoài) | $V = -\dfrac{\lambda}{2\pi\varepsilon_0}\ln r + \text{const}$ |
| Điện trường đều | $V = -Ex + \text{const}$, $\|E\| = \dfrac{\|\Delta V\|}{d}$ |

### 3. Liên hệ $\vec E$ và $V$ & Mặt đẳng thế

$$E_r = -\frac{dV}{dr},\qquad \vec E = -\nabla V = -\left(\frac{\partial V}{\partial x}\hat x + \frac{\partial V}{\partial y}\hat y + \frac{\partial V}{\partial z}\hat z\right),\qquad V_B - V_A = -\int_A^B \vec E\cdot d\vec l$$

- **Mặt đẳng thế ($V = \text{const}$):** vuông góc với đường sức điện; dày hơn ở nơi $E$ lớn; di chuyển trên mặt đẳng thế tốn **công $= 0$**.
  - Điện tích điểm → mặt **cầu** đồng tâm | Tấm phẳng → mặt **phẳng** song song | Trụ dài → mặt **trụ** đồng trục.

### 4. Quy tắc dấu nhanh

| Tình huống | Kết quả |
| :--- | :--- |
| $q>0$ đi từ $V$ cao → thấp | $W > 0$, tăng tốc |
| $q>0$ đi từ $V$ thấp → cao | $W < 0$, giảm tốc |
| $q<0$ đi từ $V$ cao → thấp | $W < 0$, giảm tốc |
| $q<0$ đi từ $V$ thấp → cao | $W > 0$, tăng tốc |
| Đi **theo** $\vec E$ / **ngược** $\vec E$ | $V$ **giảm** / $V$ **tăng** |

---

## Chương 24: Tụ điện (Capacitance)

### 1. Điện dung theo hình dạng ($C = Q/V$)

| Loại tụ | Điện dung (chân không) | Ghi chú |
| :--- | :--- | :--- |
| Phẳng | $C = \dfrac{\varepsilon_0 A}{d}$ | $E = \sigma/\varepsilon_0 = V/d$ |
| Trụ dài $L$ | $C = \dfrac{2\pi\varepsilon_0 L}{\ln(r_b/r_a)}$ | $r_a < r_b$ |
| Cầu | $C = 4\pi\varepsilon_0\dfrac{r_a r_b}{r_b - r_a}$ | Cầu cô lập ($r_b\to\infty$): $C = 4\pi\varepsilon_0 r_a$ |

### 2. Ghép tụ điện

- **Song song (cùng $V$):** $C_{eq} = \sum C_i$, $Q_{\text{tổng}} = \sum Q_i$.
- **Nối tiếp (cùng $Q$):** $\dfrac{1}{C_{eq}} = \sum \dfrac{1}{C_i}$, $V_{\text{tổng}} = \sum V_i$.
- **Mạch cầu:** dùng định luật bảo toàn điện tích (KCL) tại các nút trung gian với $Q_i = C_i\Delta V_i$.

### 3. Năng lượng & Mật độ năng lượng

$$U = \frac{Q^2}{2C} = \frac{1}{2}CV^2 = \frac{1}{2}QV,\qquad u = \frac{1}{2}\varepsilon_0 E^2\ (\text{chân không}),\qquad u = \frac{1}{2}K\varepsilon_0 E^2\ (\text{điện môi})$$

### 4. Điện môi & Độ bền điện môi

- Hằng số điện môi $K > 1$: $C = KC_0$, $E = E_0/K$, $V = V_0/K$ (khi $Q = \text{const}$).
- Phân cực điện môi tạo điện tích cảm ứng: $\sigma_{\text{ind}} = \sigma\left(1 - \dfrac{1}{K}\right)$.
- Định luật Gauss trong điện môi: $\displaystyle\oint K\vec E\cdot d\vec A = \frac{Q_{\text{free}}}{\varepsilon_0}$.
- Đánh thủng điện môi: $V_{\max} = E_{\max}\,d$, $A_{\min} = \dfrac{C\,d_{\min}}{K\varepsilon_0}$.

| Trường hợp | $Q$ | $V$ | $C$ | $E$ | $U$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Ngắt nguồn ($Q = \text{const}$) | $= Q_0$ | $V_0/K$ ↓ | $KC_0$ ↑ | $E_0/K$ ↓ | **$U_0/K$ ↓** |
| Giữ nguồn ($V = \text{const}$) | $KQ_0$ ↑ | $= V_0$ | $KC_0$ ↑ | $= E_0$ | **$KU_0$ ↑** |

### 5. Sơ đồ tư duy nhanh

```mermaid
flowchart LR
    ROOT["TỤ ĐIỆN (C24)"]
    ROOT --> HD["Hình dạng → C₀ (phẳng / trụ / cầu)"]
    ROOT --> GT["Ghép tụ: song song / nối tiếp / cầu"]
    ROOT --> NL["Năng lượng: U = Q²/(2C) = ½CV² | u = ½ε₀E²"]
    ROOT --> DM["Điện môi K: ngắt nguồn (U/K) | giữ nguồn (KU) | đánh thủng"]
```

### 6. Bảng chỉ mục bài tập Chương 24 đã giải

| Bài | Nội dung | Kết quả nổi bật |
| :---: | :--- | :--- |
| 24.3 | Tụ phẳng cơ bản | $E = 1{,}84\times 10^6\ \mathrm{V/m}$ |
| 24.5 | Thay đổi $d$, nối nguồn | $Q, C$ thay đổi theo $d$ |
| 24.10 | Tụ trụ | $r_b = 3{,}00\ \mathrm{mm}$ |
| 24.11 | Tụ cầu | $r_a = 3{,}09\ \mathrm{cm}$ |
| 24.17 | Ghép hỗn hợp 4 tụ | $Q_4 = 67{,}2\ \mu\mathrm{C}$ |
| 24.20 | Ghép hỗn hợp 3 tụ | $V_{ab} = 28\ \mathrm{V}$ |
| 24.25 | Tụ phẳng + năng lượng | $V_{\max} = 4500\ \mathrm{V}$ |
| 24.26 | Giảm $d$, so sánh $Q/V$ const | $U$ giảm $1/2$ hoặc tăng $\times 2$ |
| 24.32 | Tụ cầu, mật độ năng lượng | $u \propto 1/r^4$ |
| 24.37 | Điện môi, tìm $A_{\min}$ | $A = 135\ \mathrm{cm^2}$ |
| 24.41 | Điện môi vào tụ đang nối nguồn | $K = 1{,}25$ |
| 24.43 | Dẫn xuất $C$ từ Gauss | $C = K\varepsilon_0 A/d$ ✓ |

---

## Bảng hằng số cần nhớ

| Hằng số | Ký hiệu | Giá trị |
| :--- | :---: | :--- |
| Hằng số Coulomb | $k = \dfrac{1}{4\pi\varepsilon_0}$ | $8{,}99\times 10^9\ \mathrm{N\cdot m^2/C^2}$ |
| Hằng số điện môi chân không | $\varepsilon_0$ | $8{,}854\times 10^{-12}\ \mathrm{C^2/(N\cdot m^2)}$ |
| Điện tích nguyên tố | $e$ | $1{,}602\times 10^{-19}\ \mathrm{C}$ |
| Khối lượng electron / proton | $m_e$ / $m_p$ | $9{,}109\times 10^{-31}\ \mathrm{kg}$ / $1{,}673\times 10^{-27}\ \mathrm{kg}$ |
| Số Avogadro | $N_A$ | $6{,}022\times 10^{23}\ \mathrm{mol^{-1}}$ |
| Gia tốc trọng trường | $g$ | $9{,}80\ \mathrm{m/s^2}$ |
