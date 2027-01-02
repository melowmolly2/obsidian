---
tags:
  - xstk/bai-tap
  - xstk/nhan-qua
---

# 04 — Suy luận nhân quả và Thiết kế thí nghiệm (PS 12–13)

up:: [[Hệ thống bài tập tiêu biểu (PS 01-15) - Xác suất thống kê]] | Trước: [[Bài tập tiêu biểu/03 - Ước lượng, Bootstrap, Hoán vị và Kiểm định (PS 09-11)]] | Tiếp theo: [[Bài tập tiêu biểu/05 - Hồi quy, Đánh giá mô hình và Phân loại (PS 04, 14-15)]]

> **Tỷ trọng:** **44/256 bài (17.2%)** — mảng đặc trưng của `UET.MAT1052` (STAT20), rất hay gài bẫy giả định và đơn vị thí nghiệm.

## Dạng 4.1: Kết quả tiềm năng, ATE/ATT/ATC & 3 Giả định *(PS12 B1–B8, B19–B24)*
- **Kết quả tiềm năng:** $\tau_i = Y_i(1) - Y_i(0)$. Với mỗi cá thể, chỉ quan sát được đúng 1 trạng thái; trạng thái còn lại là **counterfactual** (phản thực tế — PS12 B20).
- **Phân rã chênh lệch thô:**
  $$E[Y \mid Z=1] - E[Y \mid Z=0] = \underbrace{\text{ATT}}_{E[Y(1)-Y(0) \mid Z=1]} + \underbrace{\big(E[Y(0) \mid Z=1] - E[Y(0) \mid Z=0]\big)}_{\text{Selection Bias}}$$
  *(Lưu ý PS12 B21: khi hỏi mở rộng chương trình cho nhóm chưa tham gia $Z=0$, tham số cần quan tâm là **ATC**, không phải ATT.)*
- **3 giả định nhận diện nhân quả (PS12 B8, B22–B23):**
  1. **SUTVA:** Không có lan truyền giữa các cá thể (*no interference/spillover* — VD: vắc-xin miễn dịch cộng đồng, học chung app theo nhóm) và can thiệp đồng nhất.
  2. **Ignorability (Unconfoundedness):** $(Y(1), Y(0)) \perp Z \mid X$ (không còn biến nhiễu ẩn).
  3. **Positivity (Overlap):** $0 < P(Z=1 \mid X=x) < 1$ mọi tầng $x$ (VD: tầng $>80$ tuổi không ai dùng thuốc mới $\implies$ vi phạm Positivity).

## Dạng 4.2: Phân tầng (Stratification) tính $\widehat{\text{ATE}}$ *(PS12 B9–B18)*
- **Công thức ước lượng theo tầng:**
  $$\widehat{\text{ATE}}_{\text{strat}} = \sum_{x} \frac{n_x}{N} \cdot \big(\bar{Y}_{1,x} - \bar{Y}_{0,x}\big)$$
- Nếu một tầng thiếu hoàn toàn nhóm $Z=1$ hoặc $Z=0$ (PS12 B13, B15): loại tầng đó khỏi phép tính và chỉ kết luận trên các tầng có đủ 2 nhóm (vùng overlap).

## Dạng 4.3: Thiết kế RCT, Block/Cluster RCT & A/B Testing *(PS13 B1–B14)*
- **Hiệu lực nội tại vs Khái quát (PS13 B1–B2):**
  - **Random assignment** (gán ngẫu nhiên) $\to$ **Internal validity** (suy luận nhân quả).
  - **Random sampling** (chọn mẫu ngẫu nhiên) $\to$ **External validity** (khái quát ra quần thể).
- **Đơn vị thí nghiệm vs Đơn vị quan sát (PS13 B3–B4, B11):** Gán nghiệm thức theo **lớp/nhóm** (VD: 6 lớp, mỗi lớp 25 SV) $\implies$ đơn vị thí nghiệm là **lớp** ($n = 6$), không phải 150 SV! Phân tích ở cấp cá nhân như thể độc lập sẽ làm SE quá nhỏ (*pseudoreplication*).
- **Block RCT (PS13 B9–B10):** Chia khối theo biến nền mạnh trước rồi gán ngẫu nhiên trong từng khối $\to$ giảm nhiễu, tăng độ chính xác ước lượng ATE.
- **A/B Testing (PS13 B12–B14):** Phân biệt chỉ số trung gian (tỷ lệ click) với mục tiêu cuối (tỷ lệ hoàn tất đơn hàng); kiểm định chênh lệch 2 tỷ lệ.

## Dạng 4.4: Thuần tập (Cohort) vs Bệnh–chứng (Case-control) *(PS13 B15–B19)*
- **Cohort (theo dõi từ phơi nhiễm $\to$ bệnh):** Tính được **Relative Risk** $RR = \dfrac{p_1}{p_0}$ và **Risk Difference** $RD = p_1 - p_0$.
- **Case-control (chọn ca bệnh & chứng $\to$ hỏi ngược phơi nhiễm):** Không tính trực tiếp được $RR$, dùng **Odds Ratio** $OR = \dfrac{a \cdot d}{b \cdot c}$ *(khi bệnh hiếm, $OR \approx RR$)*.
- **Bẫy diễn giải (PS13 B19):** Cùng $RR = 2$ nhưng $RD$ có thể khác nhau rất xa tùy tỷ lệ mắc nền (VD: $0.002 - 0.001 = 0.001$ vs $0.4 - 0.2 = 0.2$).
