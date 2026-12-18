---
tags:
  - vat-ly-1
  - dong-luc-hoc-quay
  - phy1095
---

# Tuần 6 — Động lực học chuyển động quay (Chương 10)

← [[00 - Mục lục Vật lý 1]] | Tuần trước: [[Tuần 5 - Vật rắn quay]] | Bài tập trọng tâm (`10.1*..10.51**`): [[vật lý/Bài tập|Bài tập]]

---

## 1. Mômen xoắn / Mômen lực — Torque (`10.1`)
- **Định nghĩa véctơ:** $\vec{\tau} = \vec{r} \times \vec{F}$.
- **Độ lớn:** $\tau = rF\sin\phi = F_{\text{tan}}r = Fl$, trong đó $l = r\sin\phi$ là **cánh tay đòn** (khoảng cách vuông góc từ trục quay tới giá của lực $\vec{F}$).
- Quy ước dấu: Quay ngược chiều kim đồng hồ ($\circlearrowleft$) thường lấy **dương**; cùng chiều kim đồng hồ ($\circlearrowright$) lấy **âm**.

## 2. Định luật II Newton cho chuyển động quay (`10.2`)
$$\sum \tau_z = I\alpha_z$$
- *Lưu ý ròng rọc có khối lượng:* Khi dây vắt qua ròng rọc thực (có bán kính $R$, mômen quán tính $I$), lực căng dây ở hai nhánh **KHÔNG bằng nhau** ($T_1 \ne T_2$), hiệu mômen $(T_2 - T_1)R = I\alpha$ làm ròng rọc quay!

## 3. Chuyển động kết hợp Tịnh tiến và Quay — Lăn không trượt (`10.3`)
- **Động năng toàn phần của vật rắn:**
  $$K = \frac{1}{2}Mv_{\text{cm}}^2 + \frac{1}{2}I_{\text{cm}}\omega^2$$
- **Điều kiện lăn không trượt** (cho vật tròn bán kính $R$ trên mặt đứng yên):
  $$v_{\text{cm}} = R\omega, \qquad a_{\text{cm},x} = R\alpha_z$$
- **Phương trình động lực học lăn trên mặt phẳng nghiêng góc $\theta$:**
  - Tịnh tiến khối tâm: $Mg\sin\theta - f_s = Ma_{\text{cm}}$
  - Quay quanh khối tâm: $f_s R = I_{\text{cm}}\alpha = I_{\text{cm}}\frac{a_{\text{cm}}}{R}$
  - Giải ra gia tốc lăn:
    $$a_{\text{cm}} = \frac{g\sin\theta}{1 + \frac{I_{\text{cm}}}{MR^2}}$$
  - *Kết luận hay thi:* Vật nào có hệ số $c = \frac{I_{\text{cm}}}{MR^2}$ càng **nhỏ** thì lăn xuống càng **nhanh** (Quả cầu đặc $2/5$ > Đĩa đặc $1/2$ > Vỏ cầu $2/3$ > Vành tròn $1$), **không phụ thuộc khối lượng hay bán kính**!
  - Chú ý: Ma sát nghỉ $f_s$ trong lăn không trượt **không sinh công tiêu hao** (điểm tiếp xúc tức thời có $v = 0$) nên cơ năng được bảo toàn!

## 4. Công và Công suất trong chuyển động quay (`10.4`)
- **Công:** $W = \int_{\theta_1}^{\theta_2} \tau_z\,d\theta$ (khi $\tau_z = \text{const}$: $W = \tau_z\Delta\theta$).
- **Định lý Công – Động năng quay:** $W_{\text{tot}} = \frac{1}{2}I\omega_2^2 - \frac{1}{2}I\omega_1^2$.
- **Công suất tức thời:** $P = \tau_z \omega_z$.

## 5. Mômen động lượng & Định luật bảo toàn (`10.5`, `10.6`)
- **Chất điểm:** $\vec{L} = \vec{r} \times \vec{p} = \vec{r} \times (m\vec{v})$.
- **Vật rắn quay quanh trục đối xứng:** $L_z = I\omega_z$.
- **Phương trình cơ bản:** $\sum \vec{\tau}_{\text{ngoại}} = \dfrac{d\vec{L}}{dt}$.
- **Định luật bảo toàn mômen động lượng:** Khi tổng mômen ngoại lực bằng $0$ ($\sum\vec{\tau} = 0$):
  $$\vec{L} = \text{const} \implies I_1\omega_1 = I_2\omega_2$$
  *(Lưu ý: Trong va chạm mềm quay hay người thu tay lại trên ghế xoay, **mômen động lượng bảo toàn**, còn **động năng thường KHÔNG bảo toàn** vì nội lực sinh công!)*
