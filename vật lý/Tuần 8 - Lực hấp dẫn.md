---
tags:
  - vat-ly-1
  - luc-hap-dan
  - kepler
  - phy1095
---

# Tuần 8 — Lực hấp dẫn (Chương 11 / Y&F: Chương 13)

← [[00 - Mục lục Vật lý 1]] | Công thức: [[Công thức cần nhớ]] | Bài tập trọng tâm (`13.3*..13.69***`): [[vật lý/Bài tập|Bài tập]]

---

## 1. Định luật vạn vật hấp dẫn của Newton (`11.1`, `11.6`)
Mọi cặp chất điểm có khối lượng $m_1, m_2$ cách nhau khoảng $r$ đều hút nhau với lực:
$$F_g = \frac{Gm_1m_2}{r^2}, \qquad G = 6{,}674 \times 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$$
- **Phân bố khối lượng hình cầu (`11.6`):**
  - Bên ngoài một vỏ cầu hay quả cầu đối xứng cầu bán kính $R$: lực hấp dẫn tác dụng **như thể toàn bộ khối lượng $M$ tập trung tại tâm** ($r \ge R$).
  - Bên trong một **vỏ cầu rỗng đều**: lực hấp dẫn bằng **$0$**.
  - Bên trong một **quả cầu đặc đồng chất** ở khoảng cách $r < R$: chỉ phần khối lượng nằm trong bán kính $r$ gây lực $\implies F_g \propto r$.

## 2. Trọng lượng và Trọng lượng biểu kiến (`11.2`, `11.7`)
- Gia tốc trọng trường ở độ cao $h$ (cách tâm Trái Đất $r = R_E + h$):
  $$g(r) = \frac{GM_E}{r^2} = g_0 \left(\frac{R_E}{R_E + h}\right)^2$$
- **Ảnh hưởng của sự tự quay của Trái Đất (`11.7`):** Do Trái Đất tự quay với tốc độ góc $\omega$, trọng lượng biểu kiến $w_{\text{bk}}$ tại xích đạo **nhỏ hơn** trọng lực thật $F_g$: $w_{\text{bk}} = mg_0 - m\omega^2 R_E$.

## 3. Thế năng hấp dẫn & Tốc độ thoát (`11.3`)
Chọn mốc thế năng bằng $0$ ở **vô cực** ($r \to \infty$):
$$U(r) = -\frac{GMm}{r}$$
- *Dấu trừ cực kỳ quan trọng:* Càng ra xa ($r$ tăng), $U$ tăng (tiến gần về $0$).
- **Tốc độ thoát (Escape speed):** Vận tốc tối thiểu để vật phóng từ bán kính $R$ thoát ra vô cực với $v_\infty = 0$ ($K + U = 0$):
  $$\frac{1}{2}mv_{\text{esc}}^2 - \frac{GMm}{R} = 0 \implies v_{\text{esc}} = \sqrt{\frac{2GM}{R}}$$

## 4. Chuyển động của Vệ tinh trên quỹ đạo tròn (`11.4`)
Lực hấp dẫn đóng vai trò lực hướng tâm $\frac{GM_Em}{r^2} = \frac{mv^2}{r}$:
- **Tốc độ quỹ đạo tròn:** $v = \sqrt{\dfrac{GM_E}{r}}$.
- **Chu kỳ quỹ đạo:** $T = \dfrac{2\pi r}{v} = \dfrac{2\pi r^{3/2}}{\sqrt{GM_E}}$.
- **Năng lượng cơ học toàn phần:**
  $$K = \frac{GM_Em}{2r}, \qquad U = -\frac{GM_Em}{r} \implies E = K + U = -\frac{GM_Em}{2r} = -K$$
  *(Nhận xét hay thi: Vệ tinh chuyển sang quỹ đạo cao hơn thì $r$ tăng $\implies$ $v$ giảm, $K$ giảm, nhưng tổng cơ năng $E$ lại tăng lên ít âm hơn!)*

## 5. Ba Định luật Kepler về chuyển động hành tinh (`11.5`)
1. **Định luật I (Quỹ đạo):** Mọi hành tinh chuyển động theo quỹ đạo **elip** mà Mặt Trời nằm tại một **tiêu điểm**.
2. **Định luật II (Diện tích):** Véctơ bán kính nối Mặt Trời với hành tinh quét những diện tích bằng nhau trong những khoảng thời gian bằng nhau:
   $$\frac{dA}{dt} = \frac{1}{2}rv\sin\phi = \frac{L}{2m} = \text{const} \iff r_1 v_1 = r_2 v_2 \text{ (tại cận nhật & viễn nhật)}$$
   *(Đây chính là hệ quả trực tiếp của định luật **bảo toàn mômen động lượng**).*
3. **Định luật III (Chu kỳ):** Bình phương chu kỳ quay tỉ lệ với lập phương bán trục lớn $a$ của elip:
   $$T^2 = \frac{4\pi^2}{GM_{\text{Sun}}}a^3$$
   *(Cũng như quỹ đạo tròn: $E = -\dfrac{GMm}{2a}$).*
