---
tags:
  - vat-ly-1
  - nhiet-dong-luc-hoc
  - nguyen-ly-1
  - phy1095
---

# Tuần 14 — Định luật thứ nhất của Nhiệt động lực học (Chương 15 / Y&F: Chương 19)

← [[00 - Mục lục Vật lý 1]] | Tuần trước: [[Tuần 12 - Tính chất nhiệt của Vật chất]] | Bài tập trọng tâm (`19.1**..19.62**`): [[vật lý/Bài tập|Bài tập]]

---

## 1. Công trong quá trình nhiệt động lực học (`15.1`, `15.2`, `15.3`)
- **Công do hệ (khối khí) thực hiện** khi thể tích biến đổi từ $V_1$ sang $V_2$:
  $$W = \int_{V_1}^{V_2} p\,dV$$
  - Về mặt hình học, $W$ là **diện tích hình thang cong dưới đường biểu diễn trên đồ thị $p$–$V$**:
    - Giãn nở ($V_2 > V_1$): $W > 0$ (khí **sinh công**).
    - Nén ($V_2 < V_1$): $W < 0$ (khí **nhận công**).
  - **Công phụ thuộc vào quá trình (đường đi)** nối từ trạng thái $1$ sang $2$, KHÔNG phải hàm trạng thái!

## 2. Nội năng & Nguyên lý thứ nhất Nhiệt động lực học (`15.4`, `15.6`)
- **Định luật thứ nhất:**
  $$\Delta U = U_2 - U_1 = Q - W$$
  *(Quy ước chuẩn giáo trình Young & Freedman: $Q > 0$ khi hệ **nhận nhiệt**; $W > 0$ khi hệ **sinh công**).*
- **Nội năng $U$ là HÀM TRẠNG THÁI:** Chỉ phụ thuộc trạng thái đầu và cuối, **không phụ thuộc quá trình** ($\oint dU = 0$ trong một chu trình kín $\implies Q_{\text{chu trình}} = W_{\text{chu trình}}$).
- **Với khí lý tưởng (`15.6`):** Nội năng **chỉ phụ thuộc nhiệt độ tuyệt đối $T$**:
  $$U = nC_V T \implies \Delta U = nC_V \Delta T \quad \text{(Đúng cho MỌI quá trình của khí lý tưởng!)}$$

## 3. Nhiệt dung của khí lý tưởng (`15.7`)
- **Hệ thức Mayer:** $C_p = C_V + R$.
- **Chỉ số đoạn nhiệt (Hệ số Poisson):** $\gamma = \dfrac{C_p}{C_V} = 1 + \dfrac{2}{i}$:
  - Khí đơn nguyên tử ($i=3$): $C_V = \frac{3}{2}R,\; C_p = \frac{5}{2}R \implies \gamma = \frac{5}{3} \approx 1{,}67$.
  - Khí lưỡng nguyên tử ($i=5$): $C_V = \frac{5}{2}R,\; C_p = \frac{7}{2}R \implies \gamma = \frac{7}{5} = 1{,}40$.

## 4. Bốn (4) quá trình nhiệt động lực học cơ bản (`15.5`, `15.8`)

![[viz_vl1_pv_processes.png]]
*Đồ thị $P\text{–}V$ của 4 quá trình cơ bản: Đẳng áp, Đẳng tích, Đẳng nhiệt và Đoạn nhiệt (đường đoạn nhiệt luôn dốc hơn đường đẳng nhiệt).*

| Quá trình | Đặc trưng | Công $W$ | Nhiệt lượng $Q$ | Biến thiên nội năng $\Delta U$ |
| :--- | :--- | :--- | :--- | :--- |
| **1. Đẳng tích** ($V = \text{const}$) | $\frac{p}{T} = \text{const}$ | $W = 0$ | $Q = \Delta U = nC_V\Delta T$ | $\Delta U = nC_V\Delta T$ |
| **2. Đẳng áp** ($p = \text{const}$) | $\frac{V}{T} = \text{const}$ | $W = p(V_2 - V_1) = nR\Delta T$ | $Q = nC_p\Delta T$ | $\Delta U = nC_V\Delta T$ |
| **3. Đẳng nhiệt** ($T = \text{const}$) | $pV = \text{const}$ | $W = nRT\ln\left(\dfrac{V_2}{V_1}\right) = nRT\ln\left(\dfrac{p_1}{p_2}\right)$ | $Q = W$ | $\Delta U = 0$ |
| **4. Đoạn nhiệt** ($Q = 0$) | $pV^\gamma = \text{const}$<br>$TV^{\gamma-1} = \text{const}$ | $W = -\Delta U = \dfrac{p_1V_1 - p_2V_2}{\gamma - 1}$ | $Q = 0$ | $\Delta U = nC_V\Delta T = -W$ |

> [!tip] Bẫy hay gặp ở bài tập Nhiệt động lực học
> - Luôn đổi nhiệt độ sang **Kelvin ($K = ^\circ\text{C} + 273{,}15$)** trong $pV=nRT$, $TV^{\gamma-1}=\text{const}$ và $nRT\ln(V_2/V_1)$!
> - Đường **đoạn nhiệt** trên giản đồ $p$–$V$ luôn **dốc hơn** đường **đẳng nhiệt** đi qua cùng một điểm (vì $\gamma > 1$).
> - Quá trình **giãn nở tự do (vào chân không)** vừa đoạn nhiệt ($Q=0$) vừa không sinh công ($W=0$) $\implies \Delta U = 0 \implies T$ khí lý tưởng không đổi!
