---
tags:
  - xstk/bai-tap
  - xstk/nhan-qua
---

# 04 — Bài tập thực tế: Suy luận nhân quả & Thiết kế thí nghiệm (PS 12–13)

up:: [[Hệ thống bài tập tiêu biểu (PS 01-15) - Xác suất thống kê]] | Trước: [[Bài tập tiêu biểu/03 - Ước lượng, Bootstrap, Hoán vị và Kiểm định (PS 09-11)]] | Tiếp theo: [[Bài tập tiêu biểu/05 - Hồi quy, Đánh giá mô hình và Phân loại (PS 04, 14-15)]]

> **Tỷ trọng:** **44/256 bài (17.2%)**. Gồm **4 bài tập gốc tiêu biểu** từ `PS 12–13`.

---

## Bài 1 — Bảng Kết quả tiềm năng: Tính ATE, ATT, ATC *(PS12 — Bài 5)*

Cho bảng kết quả tiềm năng $Y_i(1), Y_i(0)$ và tình trạng can thiệp $Z_i$:

| $i$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| $Z_i$ | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 1 |
| $Y_i(1)$ | 72 | 71 | 75 | 74 | 78 | 72 | 69 | 79 |
| $Y_i(0)$ | 70 | 75 | 72 | 80 | 76 | 68 | 73 | 71 |

a. Tính $\tau_i = Y_i(1) - Y_i(0)$ cho từng cá thể và tính $\text{ATE}$.  
b. Tính $\text{ATT}$ (trên nhóm $Z=1$) và $\text{ATC}$ (trên nhóm $Z=0$).  
c. Kiểm tra đẳng thức $\text{ATE} = P(Z=1)\,\text{ATT} + P(Z=0)\,\text{ATC}$.

> [!success]- Lời giải chi tiết
> **a.** Hiệu ứng cá nhân $\tau_i = Y_i(1) - Y_i(0)$:
> $$\tau = (+2,\; -4,\; +3,\; -6,\; +2,\; +4,\; -4,\; +8)$$
> $$\text{ATE} = \frac{2 - 4 + 3 - 6 + 2 + 4 - 4 + 8}{8} = \frac{5}{8} = \mathbf{0.625}.$$
> **b.**
> - Nhóm $Z=1$ ($i \in \{1,3,5,8\}$): $\text{ATT} = \dfrac{2 + 3 + 2 + 8}{4} = \dfrac{15}{4} = \mathbf{3.75}$.
> - Nhóm $Z=0$ ($i \in \{2,4,6,7\}$): $\text{ATC} = \dfrac{-4 - 6 + 4 - 4}{4} = \dfrac{-10}{4} = \mathbf{-2.50}$.
>
> **c.** $P(Z=1) = 4/8 = 0.5$, $P(Z=0) = 0.5$:
> $$0.5(3.75) + 0.5(-2.50) = 1.875 - 1.250 = \mathbf{0.625} = \text{ATE} \quad \checkmark$$

---

## Bài 2 — Phân tầng (Stratification) & Thiên lệch chọn lọc *(PS12 — Bài 10)*

Nghiên cứu quan sát so sánh phương pháp học mới và cũ theo trình độ ban đầu $X$ (tổng $N = 120$ học viên):

| Trình độ $X$ | Mới: $n_1$ | $\bar{Y}_1$ | Cũ: $n_0$ | $\bar{Y}_0$ |
| :--- | :---: | :---: | :---: | :---: |
| **Cao** | 30 | 85 | 10 | 80 |
| **Trung bình** | 20 | 70 | 20 | 68 |
| **Thấp** | 10 | 55 | 30 | 65 |

a. Tính chênh lệch trung bình thô giữa hai phương pháp.  
b. Tính chênh lệch trong từng tầng và chuẩn hóa theo cơ cấu chung của 120 học viên.  
c. Tính thiên lệch $\hat{B} = \text{(chênh lệch thô)} - \text{(chênh lệch chuẩn hóa)}$.  
d. Tính chênh lệch chuẩn hóa theo 2 tổng thể đích: Tổng thể A $(50\%, 30\%, 20\%)$ và Tổng thể B $(20\%, 30\%, 50\%)$.

> [!success]- Lời giải chi tiết
> **a. Chênh lệch thô:**
> - $\bar{Y}_{1,\text{thô}} = \dfrac{30(85) + 20(70) + 10(55)}{60} = \dfrac{4500}{60} = \mathbf{75.0}$.
> - $\bar{Y}_{0,\text{thô}} = \dfrac{10(80) + 20(68) + 30(65)}{60} = \dfrac{4110}{60} = \mathbf{68.5}$.
> - Chênh lệch thô $= 75.0 - 68.5 = \mathbf{+6.5}$ điểm.
>
> **b. Từng tầng & Chuẩn hóa:**
> - Chênh lệch từng tầng $\Delta_x = \bar{Y}_{1,x} - \bar{Y}_{0,x}$: Cao $= \mathbf{+5}$, Trung bình $= \mathbf{+2}$, Thấp $= \mathbf{-10}$.
> - Cỡ mỗi tầng: $n_{\text{Cao}} = n_{\text{TB}} = n_{\text{Thấp}} = 40$ (mỗi tầng chiếm $40/120 = 1/3$):
>   $$\widehat{\text{ATE}}_{\text{strat}} = \frac{1}{3}(5) + \frac{1}{3}(2) + \frac{1}{3}(-10) = \frac{-3}{3} = \mathbf{-1.0}\text{ điểm}$$
> *(Đảo dấu hoàn toàn so với $+6.5$ thô!)*
>
> **c.** $\hat{B} = 6.5 - (-1.0) = \mathbf{+7.5}$ điểm (do nhóm Mới có quá nhiều học viên trình độ Cao).  
> **d.**
> - Tổng thể A: $0.5(5) + 0.3(2) + 0.2(-10) = 2.5 + 0.6 - 2.0 = \mathbf{+1.1}$.
> - Tổng thể B: $0.2(5) + 0.3(2) + 0.5(-10) = 1.0 + 0.6 - 5.0 = \mathbf{-3.4}$.

---

## Bài 3 — Block RCT (Phân khối theo trình độ) *(PS13 — Bài 10)*

Thí nghiệm chia 100 sinh viên thành 3 khối theo trình độ ban đầu:

| Khối | Mới: $n_1$ | $\bar{Y}_1$ | Cũ: $n_0$ | $\bar{Y}_0$ |
| :--- | :---: | :---: | :---: | :---: |
| **Cao** | 20 | 78 | 10 | 72 |
| **Trung bình** | 20 | 72 | 30 | 68 |
| **Thấp** | 10 | 60 | 10 | 62 |

a. Tính chênh lệch trong từng khối.  
b. Tính tác động chung theo trọng số quy mô khối $\hat{\tau}_{\text{khối}} = \sum (n_k/N)(\bar{Y}_{1k} - \bar{Y}_{0k})$.  
c. So sánh với chênh lệch trung bình thô.

> [!success]- Lời giải chi tiết
> **a.** Chênh lệch từng khối: Cao $= 78 - 72 = \mathbf{+6}$; Trung bình $= 72 - 68 = \mathbf{+4}$; Thấp $= 60 - 62 = \mathbf{-2}$.  
> **b.** Quy mô 3 khối lần lượt là $30, 50, 20$ trên tổng $N = 100$:
> $$\hat{\tau}_{\text{khối}} = 0.30(6) + 0.50(4) + 0.20(-2) = 1.8 + 2.0 - 0.4 = \mathbf{+3.40}\text{ điểm}.$$
> **c.** Chênh lệch thô:
> - $\bar{Y}_{1,\text{thô}} = \dfrac{20(78) + 20(72) + 10(60)}{50} = \dfrac{3600}{50} = 72.0$.
> - $\bar{Y}_{0,\text{thô}} = \dfrac{10(72) + 30(68) + 10(62)}{50} = \dfrac{3380}{50} = 67.6$.
> - Thô $= 72.0 - 67.6 = \mathbf{+4.40}$ (lệch $+1.00$ điểm so với $\hat{\tau}_{\text{khối}}$ do tỷ lệ gán vào nhóm mới khác nhau giữa các khối: $2/3$ ở khối Cao vs $2/5$ ở khối Trung bình).

---

## Bài 4 — Nghiên cứu Thuần tập ($RR, RD$) vs Bệnh–chứng ($OR$) *(PS13 — Bài 17 & Bài 18)*

1. *(Thuần tập — PS13 Bài 17)*
   - Nghiên cứu A (hóa chất): Tiếp xúc có **48/600** mắc mới; Không tiếp xúc có **16/400** mắc mới.
   - Nghiên cứu B (vắc-xin): Đã tiêm có **10/200** mắc mới; Chưa tiêm có **30/300** mắc mới.
   - Tính $RD$, $RR$ cho mỗi nghiên cứu và hiệu quả giảm nguy cơ tương đối $1 - RR$ cho B.
2. *(Bệnh–chứng — PS13 Bài 18)*
   - Nghiên cứu A: 100 ca bệnh (60 đã phơi nhiễm); 150 người chứng (45 đã phơi nhiễm).
   - Tính $OR$ của phơi nhiễm và $OR$ khi đổi thành không phơi nhiễm.

> [!success]- Lời giải chi tiết
> 1. **Thuần tập (Cohort):**
>    - **Nghiên cứu A:** $p_1 = 48/600 = 0.08$, $p_0 = 16/400 = 0.04$:
>      $$RD_A = 0.08 - 0.04 = \mathbf{+0.04}\; (+4\%), \qquad RR_A = \frac{0.08}{0.04} = \mathbf{2.0}.$$
>    - **Nghiên cứu B:** $p_1 = 10/200 = 0.05$, $p_0 = 30/300 = 0.10$:
>      $$RD_B = 0.05 - 0.10 = \mathbf{-0.05}\; (-5\%), \qquad RR_B = \frac{0.05}{0.10} = \mathbf{0.5}.$$
>      Mức giảm nguy cơ tương đối (hiệu lực vắc-xin): $1 - RR_B = 1 - 0.5 = \mathbf{50\%}$.
> 2. **Bệnh–chứng (Case-control — Nghiên cứu A):**
>    - Bảng $2 \times 2$: Bệnh & Phơi nhiễm $a = 60$, Bệnh & Không phơi nhiễm $c = 40$; Chứng & Phơi nhiễm $b = 45$, Chứng & Không phơi nhiễm $d = 105$.
>    - $OR_{\text{phơi nhiễm}} = \dfrac{a \cdot d}{b \cdot c} = \dfrac{60 \times 105}{45 \times 40} = \dfrac{6300}{1800} = \mathbf{3.5}$.
>    - Đổi sang không phơi nhiễm: $OR_{\text{không}} = \dfrac{40 \times 45}{105 \times 60} = \dfrac{1}{3.5} \approx \mathbf{0.2857}$ (tích $3.5 \times \frac{1}{3.5} = 1$).
