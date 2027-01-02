---
tags:
  - probability-statistics
  - causal-inference
  - experimental-design
  - rct
  - ab-testing
  - week-12-13
---

# Chương 7 - Quan hệ nhân quả và Thiết kế thí nghiệm

Quay lại: [[MOC - Xác suất thống kê]] | Trước: [[Chương 6 - Kiểm định giả thuyết thống kê]] | Tiếp theo: [[Chương 8 - Đánh giá mô hình, Hồi quy đa biến và Phân loại]] | Nguồn: `week12.pdf`, `week13.pdf`

> [!abstract] Mục tiêu chương 7 (Tuần 12–13)
> Phân biệt rạch ròi **tương quan** với **nhân quả**; nắm vững khung **kết quả tiềm năng (Potential Outcomes / Counterfactual)**, các thước đo **ATE / ATT / ATC**, **3 giả định suy luận nhân quả**, thiết kế **RCT & A/B Testing**, và cách phân tích **nghiên cứu quan sát** (Thuần tập, Bệnh–chứng).

---

## 1. Tương quan vs Nhân quả & Khung Kết quả tiềm năng (Tuần 12)

### 1.1. Vì sao Tương quan $\neq$ Nhân quả?
Khi thấy $X$ và $Y$ tương quan, có thể do:
1. $X \to Y$ ($X$ thực sự gây ra $Y$).
2. $Y \to X$ (**nhân quả ngược**).
3. Tồn tại **biến nhiễu (Confounder)** $Z$ tác động đồng thời lên cả $X$ và $Y$.
4. **Nghịch lý Simpson (Simpson's Paradox)**: Xu hướng ở từng phân nhóm nhỏ **đảo ngược hoàn toàn** khi gộp chung dữ liệu, do biến nhiễu phân bố không đều giữa các nhóm.

### 1.2. Kết quả tiềm năng (Potential Outcomes) & Vấn đề cơ bản của suy luận nhân quả
Với mỗi cá thể $i$, xét can thiệp nhị phân $Z_i \in \{0, 1\}$ ($1$: có can thiệp/thuốc mới, $0$: đối chứng):
- $Y_i(1)$: kết quả tiềm năng nếu cá thể $i$ **nhận** can thiệp.
- $Y_i(0)$: kết quả tiềm năng nếu cá thể $i$ **không nhận** can thiệp.
- **Tác động nhân quả cá thể**: $\tau_i = Y_i(1) - Y_i(0)$.
- **Vấn đề cơ bản của suy luận nhân quả**: Tại cùng một thời điểm, mỗi cá thể chỉ có thể nhận $Z_i = 1$ hoặc $Z_i = 0$ — ta **không bao giờ quan sát đồng thời** cả $Y_i(1)$ và $Y_i(0)$! Giá trị không quan sát được gọi là **kết quả phản thực (counterfactual)**.

### 1.3. Ba thước đo hiệu ứng trung bình (ATE, ATT, ATC)
| Thước đo | Công thức | Ý nghĩa |
|---|---|---|
| **ATE** (Average Treatment Effect) | $\operatorname{ATE} = E[Y(1) - Y(0)]$ | Tác động can thiệp trung bình trên **toàn bộ tổng thể** |
| **ATT** (Average Treatment Effect on the Treated) | $\operatorname{ATT} = E[Y(1) - Y(0) \mid Z = 1]$ | Tác động trung bình trên **nhóm thực tế được can thiệp** |
| **ATC** (Average Treatment Effect on the Controls) | $\operatorname{ATC} = E[Y(1) - Y(0) \mid Z = 0]$ | Tác động trung bình trên **nhóm đối chứng** |
| **CATE** (Conditional ATE) | $\operatorname{CATE}(x) = E[Y(1) - Y(0) \mid X = x]$ | Tác động trung bình **theo từng phân nhóm** có đặc trưng $X = x$ *(hiệu ứng không đồng nhất)* |

### 1.4. Ba giả định để suy luận nhân quả từ dữ liệu
Để đồng nhất hiệu ứng nhân quả với số liệu quan sát, cần 3 giả định nền tảng:
1. **Nhất quán & Không giao thoa (SUTVA)**:
   - *Consistency*: Nếu $Z_i = z$ thì $Y_i = Y_i(z)$ (không có nhiều phiên bản can thiệp khác nhau ẩn dưới cùng nhãn $Z_i$).
   - *No interference*: Kết quả của cá thể $i$ chỉ phụ thuộc can thiệp của chính $i$, không bị ảnh hưởng bởi can thiệp của người khác (không có hiệu ứng lan tỏa).
2. **Có thể bỏ qua có điều kiện (Ignorability / Exchangeability)**:
   $$(Y(1), Y(0)) \perp Z \mid X$$
   Trong mỗi tầng biến nền $X$, việc gán $Z$ độc lập với kết quả tiềm năng (tức **không còn biến nhiễu ẩn** chưa kiểm soát!).
3. **Tính dương (Positivity / Overlap)**:
   $$0 < P(Z = 1 \mid X = x) < 1 \quad \forall x$$
   Tại mọi mức đặc trưng $X$, cả hai phương án ($Z=1$ và $Z=0$) đều có cơ hội xảy ra khác $0$.

---

## 2. Thiết kế thí nghiệm & RCT (Tuần 13)

### 2.1. Hiệu lực nội tại vs Hiệu lực khái quát
- **Hiệu lực nội tại (Internal validity)**: Trong phạm vi nhóm và bối cảnh nghiên cứu, kết luận nhân quả có tin cậy không (nhờ kiểm soát tốt nhiễu)?
- **Hiệu lực khái quát (External validity)**: Kết luận có mở rộng được sang quần thể, thời điểm, bối cảnh thực tế rộng hơn không?
- **Đơn vị thí nghiệm (Experimental unit)**: cấp nhỏ nhất được **gán nghiệm thức độc lập** (ví dụ: cả lớp học nếu gán theo lớp). **Đơn vị quan sát**: cấp mà **kết quả được đo** (ví dụ: từng sinh viên). *(Nhầm lẫn hai cấp này dẫn đến ước lượng sai $SE$!)*

### 2.2. Thử nghiệm ngẫu nhiên có đối chứng (RCT) & Ngẫu nhiên hóa
- **RCT (Randomized Controlled Trial)**: gán ngẫu nhiên đơn vị thí nghiệm vào nhóm nghiệm thức (treatment) và nhóm đối chứng (control), đảm bảo **nguyên tắc sai khác duy nhất** và giúp hai nhóm cân bằng cả về **biến nhiễu quan sát được lẫn không quan sát được** (thỏa mãn *Ignorability*!).
- **Bốn nguyên tắc thiết kế thí nghiệm**: Kiểm soát (Control), Ngẫu nhiên hóa (Randomization), Lặp lại (Replication), Chia khối (Blocking).
- **Ngẫu nhiên hóa theo khối (Randomized Block Design)**:
  - Chia các đơn vị vào $K$ khối đồng nhất theo biến nhiễu đã biết (ví dụ: giới tính, độ tuổi), rồi gán ngẫu nhiên $m_k$ vào nhóm mới trong từng khối $n_k$ đơn vị.
  - Tổng số cách gán: $\prod_{k=1}^K \binom{n_k}{m_k}$.
  - Ước lượng tác động trung bình có trọng số: $\hat{\tau}_{\text{khối}} = \sum_{k=1}^K \frac{n_k}{N}\,\hat{\tau}_k$, với $\hat{\tau}_k = \bar{Y}_{1k} - \bar{Y}_{0k}$.
- **A/B Testing**: là RCT áp dụng cho sản phẩm số (tỷ lệ chuyển đổi $\hat{p}_A, \hat{p}_B$, kiểm định 2 tỷ lệ $\hat{\Delta} = \hat{p}_B - \hat{p}_A$ với $\operatorname{SE}(\hat{\Delta}) = \sqrt{\frac{\hat{p}_A(1-\hat{p}_A)}{n_A} + \frac{\hat{p}_B(1-\hat{p}_B)}{n_B}}$).

---

## 3. Nghiên cứu quan sát khi KHÔNG thể RCT (Tuần 13)

Khi không thể can thiệp ngẫu nhiên (vì đạo đức hoặc chi phí, ví dụ hút thuốc & ung thư), ta dùng các thiết kế quan sát kèm bảng $2 \times 2$:

|                              | Có bệnh / Kết quả ($+$) | Không bệnh ($-$) | Tổng  |
| ---------------------------- | ----------------------- | ---------------- | ----- |
| **Có phơi nhiễm ($Z=1$)**    | $a$                     | $b$              | $a+b$ |
| **Không phơi nhiễm ($Z=0$)** | $c$                     | $d$              | $c+d$ |

### 3.1. Nghiên cứu Thuần tập (Cohort Study)
- Chọn nhóm theo **tình trạng phơi nhiễm** ($Z=1$ vs $Z=0$) rồi theo dõi theo thời gian để ghi nhận kết quả.
- Tính được **nguy cơ (Risk)**: $R_1 = \frac{a}{a+b}$, $R_0 = \frac{c}{c+d}$.
- **Chênh lệch nguy cơ (Risk Difference)**: $RD = R_1 - R_0$.
- **Tỉ số nguy cơ (Risk Ratio / Relative Risk)**: $RR = \frac{R_1}{R_0}$.

### 3.2. Nghiên cứu Bệnh–chứng (Case–Control Study)
- Chọn sẵn nhóm **có bệnh** ($a+c$) và nhóm **không bệnh** ($b+d$) rồi nhìn ngược lại quá khứ xem tỷ lệ phơi nhiễm.
- **KHÔNG** tính được $R_1, R_0$ hay $RR$ trực tiếp (vì tỷ lệ bệnh trong mẫu do nhà nghiên cứu tự ấn định)!
- Thay vào đó, tính **Tỉ số chênh (Odds Ratio)**:
  $$OR = \frac{a/b}{c/d} = \frac{ad}{bc}$$
  *(Khi bệnh hiếm, $OR \approx RR$).*

### 3.3. Kỹ thuật khử nhiễu quan sát, Thí nghiệm tự nhiên & Theo thời gian
- **Phân tầng (Stratification / Subclassification):** Chia mẫu thành các tầng đồng nhất theo biến nhiễu $X$, ước lượng hiệu ứng trong từng tầng rồi lấy trung bình có trọng số theo kích thước tầng (khắc phục Nghịch lý Simpson).
- **Ghép cặp (Matching):** Ghép mỗi cá thể được can thiệp ($Z=1$) với một hoặc nhiều cá thể đối chứng ($Z=0$) có đặc trưng nền $X$ (hoặc *Propensity Score* $e(x) = P(Z=1 \mid X=x)$) tương đồng nhất để so sánh trực tiếp.
- **Thí nghiệm tự nhiên (Natural Experiment)**: Tận dụng cú sốc chính sách / quy định ngẫu nhiên tự nhiên tạo nhóm đối chứng hợp lệ.
- **Khác biệt trong khác biệt (Difference-in-Differences — DiD)**: So sánh mức thay đổi trước–sau của nhóm can thiệp trừ đi mức thay đổi trước–sau của nhóm đối chứng (giả định xu hướng song song).
