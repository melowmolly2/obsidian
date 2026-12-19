---
tags:
  - vat-ly-1
  - vat-ran-quay
  - phy1095
---

# Tuần 5 — Vật rắn quay (Chương 9)

← [[00 - Mục lục Vật lý 1]] | Công thức: [[Công thức cần nhớ]] | Bài tập trọng tâm (`9.1*..9.72**`): [[vật lý/Bài tập|Bài tập]]

---

## 1. Tọa độ góc, Vận tốc góc và Gia tốc góc (`9.1`)
- **Độ dịch chuyển góc:** $\Delta \theta = \theta_2 - \theta_1$ (đơn vị chuẩn SI: **radian**, $1\text{ vòng} = 2\pi\text{ rad}$).
- **Vận tốc góc tức thời:** $\omega_z = \dfrac{d\theta}{dt}$ (rad/s; chiều xác định theo quy tắc bàn tay phải).
- **Gia tốc góc tức thời:** $\alpha_z = \dfrac{d\omega_z}{dt} = \dfrac{d^2\theta}{dt^2}$ ($\text{rad/s}^2$).

## 2. Chuyển động quay với gia tốc góc không đổi (`9.2`)
Tương ứng 1–1 với chuyển động thẳng biến đổi đều ($x \leftrightarrow \theta$, $v \leftrightarrow \omega$, $a \leftrightarrow \alpha$):
$$\omega_z = \omega_{0z} + \alpha_z t$$
$$\theta = \theta_0 + \omega_{0z}t + \frac{1}{2}\alpha_z t^2$$
$$\omega_z^2 = \omega_{0z}^2 + 2\alpha_z(\theta - \theta_0)$$
$$\theta - \theta_0 = \frac{1}{2}(\omega_{0z} + \omega_z)t$$

## 3. Liên hệ động học tuyến tính và động học góc (`9.3`)
Xét một điểm trên vật rắn cách trục quay một khoảng $r$:
- **Tốc độ dài (tiếp tuyến):** $v = r\omega$ *(trong đó $\omega$ luôn phải đổi về **rad/s**!)*.
- **Gia tốc tiếp tuyến (đặc trưng sự thay đổi độ lớn vận tốc):** $a_{\text{tan}} = r\alpha$.
- **Gia tốc hướng tâm (đặc trưng sự thay đổi hướng vận tốc):** $a_{\text{rad}} = \dfrac{v^2}{r} = \omega^2 r$.
- **Gia tốc toàn phần:** $a = \sqrt{a_{\text{tan}}^2 + a_{\text{rad}}^2} = r\sqrt{\alpha^2 + \omega^4}$.

## 4. Năng lượng quay & Mômen quán tính (`9.4`, `9.6`)

![[viz_vl1_rolling_inertia.png]]
*Phân bố vận tốc trong chuyển động lăn không trượt (trái) và so sánh gia tốc lăn xuống mặt phẳng nghiêng theo hệ số mômen quán tính $c = I/(mR^2)$ (phải).*
- **Mômen quán tính ($I$):** Đại lượng đo **mức quán tính trong chuyển động quay** (phụ thuộc khối lượng **và sự phân bố khối lượng quanh trục quay**):
  - Hệ chất điểm rời rạc: $I = \sum_i m_i r_i^2$.
  - Vật rắn liên tục: $I = \int r^2\,dm$.
- **Động năng quay quanh trục cố định:**
  $$K = \frac{1}{2}I\omega^2$$
- **Bảng mômen quán tính kinh điển (qua trục đối xứng / khối tâm):**
  - Vành tròn mỏng / vỏ trụ rỗng bán kính $R$: $I = MR^2$
  - Đĩa tròn đặc / hình trụ đặc bán kính $R$: $I = \frac{1}{2}MR^2$
  - Quả cầu đặc bán kính $R$: $I = \frac{2}{5}MR^2$
  - Vỏ cầu rỗng mỏng bán kính $R$: $I = \frac{2}{3}MR^2$
  - Thanh mảnh dài $L$ quay quanh tâm: $I = \frac{1}{12}ML^2$; quay quanh một đầu: $I = \frac{1}{3}ML^2$

## 5. Định lý trục song song — Steiner (`9.5`)
Nếu biết mômen quán tính $I_{\text{cm}}$ đối với trục đi qua **khối tâm** (CM), thì mômen quán tính đối với một trục bất kỳ **song song** với trục đó và cách khối tâm một khoảng $d$ là:
$$I_P = I_{\text{cm}} + Md^2$$
- *Hệ quả:* Trục đi qua khối tâm luôn có mômen quán tính **nhỏ nhất** trong họ các trục song song!
