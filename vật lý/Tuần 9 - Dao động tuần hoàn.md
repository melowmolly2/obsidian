---
tags:
  - vat-ly-1
  - dao-dong
  - shm
  - phy1095
---

# Tuần 9 — Dao động tuần hoàn (Chương 12 / Y&F: Chương 14)

← [[00 - Mục lục Vật lý 1]] | Công thức: [[Công thức cần nhớ]] | Bài tập trọng tâm (`14.2*..14.65**`): [[vật lý/Bài tập|Bài tập]]

---

## 1. Dao động điều hòa đơn giản — SHM (`12.1`)

![[viz_vl1_shm_damped.png]]
*Quan hệ pha giữa $x(t), v(t), a(t)$ trong dao động điều hòa (trái) và 3 chế độ dao động tắt dần (phải).*

- **Điều kiện động lực học:** Lực hồi phục tỉ lệ thuận với li độ và luôn hướng về vị trí cân bằng:
  $$F_x = -kx \implies \frac{d^2x}{dt^2} + \omega^2 x = 0 \qquad \left(\omega = \sqrt{\frac{k}{m}}\right)$$
- **Các phương trình động học theo thời gian:**
  - Li độ: $x(t) = A\cos(\omega t + \varphi)$
  - Vận tốc: $v_x(t) = -\omega A\sin(\omega t + \varphi)$ $\implies v_{\max} = \omega A$
  - Gia tốc: $a_x(t) = -\omega^2 A\cos(\omega t + \varphi) = -\omega^2 x$ $\implies a_{\max} = \omega^2 A$
- **Tìm biên độ $A$ và pha ban đầu $\varphi$ từ $(x_0, v_{0x})$ tại $t = 0$:**
  $$A = \sqrt{x_0^2 + \frac{v_{0x}^2}{\omega^2}}, \qquad \tan\varphi = -\frac{v_{0x}}{\omega x_0}$$
- **Năng lượng trong SHM (bảo toàn khi không ma sát):**
  $$E = K + U = \frac{1}{2}mv_x^2 + \frac{1}{2}kx^2 = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2 = \text{const}$$
  - Hệ thức độc lập thời gian cho vận tốc: $v_x = \pm \omega\sqrt{A^2 - x^2}$.

## 2. Con lắc đơn và Con lắc vật lý (`12.2`, `12.3`)

| Hệ dao động | Điều kiện dao động điều hòa | Tần số góc $\omega$ | Chu kỳ $T$ |
| :--- | :--- | :---: | :---: |
| **Con lắc lò xo** | Lò xo lý tưởng tuân theo Hooke | $\omega = \sqrt{\dfrac{k}{m}}$ | $T = 2\pi\sqrt{\dfrac{m}{k}}$ |
| **Con lắc đơn** | Góc lệch nhỏ ($\sin\theta \approx \theta$) | $\omega = \sqrt{\dfrac{g}{L}}$ | $T = 2\pi\sqrt{\dfrac{L}{g}}$ *(không phụ thuộc $m$)* |
| **Con lắc vật lý** | Vật rắn bất kỳ quay quanh trục cách CM đoạn $d$, góc nhỏ | $\omega = \sqrt{\dfrac{mgd}{I}}$ | $T = 2\pi\sqrt{\dfrac{I}{mgd}}$ |
| **Con lắc xoắn** | Hằng số xoắn $\kappa$ ($\tau_z = -\kappa\theta$) | $\omega = \sqrt{\dfrac{\kappa}{I}}$ | $T = 2\pi\sqrt{\dfrac{I}{\kappa}}$ |

## 3. Dao động tắt dần, Cưỡng bức và Cộng hưởng (`12.4`)
- **Dao động tắt dần (lực cản nhớt $F_c = -bv_x$):**
  $$m\frac{d^2x}{dt^2} + b\frac{dx}{dt} + kx = 0$$
  - Khi tắt dần yếu ($b < 2\sqrt{km}$):
    $$x(t) = A e^{-(b/2m)t}\cos(\omega' t + \varphi), \qquad \omega' = \sqrt{\frac{k}{m} - \frac{b^2}{4m^2}}$$
  - *Nhận xét:* Biên độ giảm theo hàm mũ, năng lượng giảm nhanh hơn ($\propto e^{-(b/m)t}$), tần số $\omega'$ nhỏ hơn $\omega_0$.
  - $b = 2\sqrt{km}$: **tắt dần tới hạn** (hồi về VTCB nhanh nhất không dao động).
- **Dao động cưỡng bức & Cộng hưởng:**
  - Khi chịu ngoại lực tuần hoàn $F(t) = F_{\max}\cos(\omega_d t)$, biên độ ổn định đạt cực đại khi tần số cưỡng bức $\omega_d$ xấp xỉ tần số riêng $\omega_0 = \sqrt{k/m}$ (**Hiện tượng cộng hưởng**). Cản nhớt $b$ càng nhỏ, đỉnh cộng hưởng càng cao và nhọn.
