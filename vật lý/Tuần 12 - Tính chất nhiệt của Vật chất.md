---
tags:
  - vat-ly-1
  - khi-ly-tuong
  - thuyet-dong-hoc
  - phy1095
---

# Tuần 12 — Tính chất nhiệt của Vật chất (Chương 14 / Y&F: Chương 18)

← [[00 - Mục lục Vật lý 1]] | Công thức: [[Công thức cần nhớ]] | Bài tập trọng tâm (`18.1*..18.44*`): [[vật lý/Bài tập|Bài tập]]

---

## 1. Phương trình trạng thái khí lý tưởng & Khí thực (`14.1`, `14.2`)
- **Phương trình Clapeyron–Mendeleev (Khí lý tưởng):**
  $$pV = nRT = \frac{m}{M}RT = N k_B T$$
  - $R = 8{,}314\ \text{J}/(\text{mol}\cdot\text{K})$, $k_B = R/N_A = 1{,}381 \times 10^{-23}\ \text{J/K}$, $N_A = 6{,}022 \times 10^{23}\ \text{mol}^{-1}$.
  - Khối lượng riêng khí: $\rho = \dfrac{pM}{RT}$.
  - Biến đổi trạng thái lượng khí không đổi: $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$ ($T$ luôn tính bằng **Kelvin**!).
- **Phương trình Van der Waals (Khí thực):**
  $$\left(p + \frac{an^2}{V^2}\right)(V - nb) = nRT$$
  *(Hằng số $a$ hiệu chỉnh lực hút giữa các phân tử; $b$ hiệu chỉnh thể tích riêng của phân tử).*

## 2. Mô hình Động học – Phân tử của Khí lý tưởng (`14.3`)
Từ giả thiết các phân tử chất điểm chuyển động hỗn loạn và va chạm đàn hồi:
- **Áp suất theo động học phân tử:** $pV = \frac{1}{3}Nm\overline{v^2} = \frac{2}{3}K_{\text{tr}}$.
- **Tổng động năng tịnh tiến của $n$ mol khí lý tưởng:**
  $$K_{\text{tr}} = \frac{3}{2}nRT = \frac{3}{2}pV$$
- **Động năng tịnh tiến trung bình của 1 phân tử:** $\frac{1}{2}m\overline{v^2} = \frac{3}{2}k_B T$ *(chỉ phụ thuộc nhiệt độ tuyệt đối $T$!)*.

## 3. Tốc độ phân tử & Quãng đường tự do trung bình (`14.5`)

![[viz_vl1_maxwell_boltzmann.png]]
*Phân bố tốc độ phân tử Maxwell–Boltzmann theo nhiệt độ $T$ và thứ tự $v_{mp} < v_{avg} < v_{rms}$.*

Theo **Phân bố tốc độ Maxwell–Boltzmann**:
- **Tốc độ căn quân phương (rms):** $v_{\text{rms}} = \sqrt{\dfrac{3k_B T}{m}} = \sqrt{\dfrac{3RT}{M}}$
- **Tốc độ trung bình:** $v_{\text{av}} = \sqrt{\dfrac{8k_B T}{\pi m}} \approx 0{,}921\,v_{\text{rms}}$
- **Tốc độ xác suất lớn nhất:** $v_{\text{mp}} = \sqrt{\dfrac{2k_B T}{m}} \approx 0{,}816\,v_{\text{rms}}$
- **Quãng đường tự do trung bình (Mean free path):**
  $$\lambda = \frac{V}{4\sqrt{2}\pi r^2 N} = \frac{k_B T}{4\sqrt{2}\pi r^2 p}$$
  *(Với $r$ là bán kính phân tử; đường kính va chạm $d = 2r \implies 4\pi r^2 = \pi d^2$).*

## 4. Nhiệt dung của khí lý tưởng & Định luật phân bố đều năng lượng (`14.4`)
Mỗi bậc tự do $i$ đóng góp $\frac{1}{2}k_B T$ cho mỗi phân tử (hay $\frac{1}{2}RT$ cho $1$ mol):
- **Khí đơn nguyên tử** (He, Ne, Ar; $i = 3$): $C_V = \frac{3}{2}R$.
- **Khí lưỡng nguyên tử ở nhiệt độ phòng** ($\text{N}_2, \text{O}_2, \text{H}_2$; $i = 5$: 3 tịnh tiến + 2 quay): $C_V = \frac{5}{2}R$.
- **Khí đa nguyên tử / lưỡng nguyên tử nhiệt độ cao có dao động:** $C_V = \frac{i}{2}R$.

## 5. Các pha của Vật chất & Giản đồ pha $p$–$T$ (`14.6`)
- **Đường cân bằng pha:** Chia mặt phẳng $(p, T)$ thành 3 vùng **Rắn – Lỏng – Khí**.
- **Điểm ba (Triple point):** Trạng thái $(p_3, T_3)$ duy nhất mà 3 pha Rắn – Lỏng – Khí cùng cân bằng tồn tại (với nước: $T_3 = 273{,}16\text{ K}$, $p_3 = 610\text{ Pa}$).
- **Điểm tới hạn (Critical point):** Phía trên $(p_c, T_c)$, ranh giới lỏng – khí biến mất thành **chất lưu siêu tới hạn**.
