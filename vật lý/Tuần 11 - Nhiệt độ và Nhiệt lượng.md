---
tags:
  - vat-ly-1
  - nhiet-hoc
  - phy1095
---

# Tuần 11 — Nhiệt độ và Nhiệt lượng (Chương 13 / Y&F: Chương 17)

← [[00 - Mục lục Vật lý 1]] | Công thức: [[Công thức cần nhớ]] | Bài tập trọng tâm (`17.5**..17.87*`): [[vật lý/Bài tập|Bài tập]]

---

## 1. Nhiệt độ, Cân bằng nhiệt & Thang đo (`13.1`, `13.2`)
- **Nguyên lý thứ 0 của Nhiệt động lực học:** Nếu vật $A$ và vật $B$ đều cân bằng nhiệt với vật $C$, thì $A$ và $B$ cũng cân bằng nhiệt với nhau $\implies$ tồn tại đại lượng trạng thái chung là **Nhiệt độ ($T$)**.
- **Quy đổi các thang nhiệt độ:**
  - Kelvin $\leftrightarrow$ Celsius: $T_K = T_C + 273{,}15$ $\implies \Delta T_K = \Delta T_C$.
  - Fahrenheit $\leftrightarrow$ Celsius: $T_F = \frac{9}{5}T_C + 32^\circ$ $\implies \Delta T_F = \frac{9}{5}\Delta T_C$.

## 2. Sự giãn nở nhiệt & Ứng suất nhiệt (`13.3`)
- **Giãn nở dài:** $\Delta L = \alpha L_0 \Delta T$ ($\alpha$: hệ số giãn nở dài, $\text{K}^{-1}$).
- **Giãn nở thể tích:** $\Delta V = \beta V_0 \Delta T$. Với chất rắn đẳng hướng: $\beta = 3\alpha$.
- **Ứng suất nhiệt:** Khi thanh bị ngàm chặt hai đầu không cho thay đổi chiều dài và nhiệt độ đổi $\Delta T$:
  $$\frac{F}{A} = -Y\alpha\Delta T \qquad (Y\text{: mô-đun Young})$$

## 3. Nhiệt lượng, Nhiệt lượng kế & Chuyển pha (`13.4`, `13.5`)
- **Nhiệt lượng làm tăng/giảm nhiệt độ:** $Q = mc\Delta T = nC\Delta T$ ($c$: nhiệt dung riêng $\text{J}/(\text{kg}\cdot\text{K})$, $C$: nhiệt dung mol).
- **Nhiệt lượng chuyển pha (nhiệt độ giữ KHÔNG ĐỔI trong suốt quá trình chuyển pha):**
  $$Q = \pm mL$$
  - $L_f$: nhiệt nóng chảy riêng (nước đá ở $0^\circ\text{C}$: $L_f \approx 3{,}34 \times 10^5\ \text{J/kg}$).
  - $L_v$: nhiệt hóa hơi riêng (nước ở $100^\circ\text{C}$: $L_v \approx 2{,}256 \times 10^6\ \text{J/kg}$).
- **Phương trình cân bằng nhiệt trong hệ cô lập:** $\sum Q_i = 0$ (tổng nhiệt thu vào bằng tổng nhiệt tỏa ra, chú ý kiểm tra xem đá có tan hết hay nước có sôi/bay hơi hết không!).

## 4. Ba cơ chế truyền nhiệt (`13.6`)
1. **Dẫn nhiệt (Conduction — Định luật Fourier):**
   $$H = \frac{dQ}{dt} = kA\frac{T_H - T_C}{L} = \frac{A(T_H - T_C)}{R} \qquad \left(R = \frac{L}{k}\text{: nhiệt trở}\right)$$
   - *Mẹo nối tiếp nhiều lớp tường khác vật liệu:* Các lớp nối tiếp có **cùng dòng nhiệt $H$**, nhiệt trở cộng lại $R_{\text{tổng}} = R_1 + R_2 + \dots \implies H = \dfrac{A(T_H - T_C)}{\sum (L_i/k_i)}$.
   - *Mẹo song song:* Dòng nhiệt cộng lại $H_{\text{tổng}} = H_1 + H_2$.
2. **Đối lưu (Convection):** Truyền nhiệt nhờ sự dịch chuyển dòng chất lưu (tự nhiên hoặc cưỡng bức).
3. **Bức xạ nhiệt (Radiation — Định luật Stefan-Boltzmann):**
   $$H = Ae\sigma T^4 \qquad \left(\sigma = 5{,}67 \times 10^{-8}\ \text{W}/(\text{m}^2\cdot\text{K}^4),\; e \in [0, 1]\right)$$
   - Nhiệt lượng trao đổi ròng giữa vật ở nhiệt độ $T$ và môi trường ở nhiệt độ $T_s$ (tính bằng **Kelvin**!):
     $$H_{\text{ròng}} = Ae\sigma(T^4 - T_s^4)$$
