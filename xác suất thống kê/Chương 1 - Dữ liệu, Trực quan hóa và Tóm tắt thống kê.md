---
tags:
  - probability-statistics
  - eda
  - visualization
  - data-summary
  - week-01-03
---

# Chương 1 - Dữ liệu, Trực quan hóa và Tóm tắt thống kê

Quay lại: [[MOC - Xác suất thống kê]] | Tiếp theo: [[Chương 2 - Tương quan và Hồi quy tuyến tính mô tả]] | Nguồn: `week00–03.pdf`, `week03_plotnine.pdf`
>
> [!abstract] Mục tiêu chương 1 (Tuần 01–03)
> Thiết lập tư duy dữ liệu từ **câu hỏi nghiên cứu $\rightarrow$ biến & khung dữ liệu $\rightarrow$ bảng/biểu đồ/đặc trưng số phù hợp**; làm chủ ngữ pháp đồ họa (`plotnine`) và tránh các sai lầm kinh điển về mẫu số, phép đo lặp và thang đo.

---

## 1. Từ câu hỏi đến khẳng định & Cấu trúc dữ liệu (Tuần 01)

### 1.1. Bốn loại khẳng định thống kê
Mỗi phát biểu từ dữ liệu hướng tới 1 trong 4 mục tiêu khác nhau — đòi hỏi **mức bằng chứng** tăng dần:

| Loại khẳng định | Mục tiêu cốt lõi | Ví dụ minh họa |
|---|---|---|
| **Tóm tắt (Summary)** | Mô tả đúng các đơn vị **đã quan sát** | *"Trong 50 thư của `email50`, 20% là thư rác."* |
| **Tổng quát hóa (Generalization)** | Suy rộng từ mẫu ra **quần thể lớn hơn** | *"Tỉ lệ sinh viên VNU dùng AI học tập nằm quanh 72%."* |
| **Nhân quả (Causation)** | Hỏi tác động của **can thiệp / thay đổi** | *"Bỏ kẹo ở quầy thu ngân làm giảm lượng mua đồ ngọt."* |
| **Dự đoán (Prediction)** | Đoán giá trị **chưa biết** cho một cá thể mới | *"Dựa vào từ khóa và dấu `!`, thư mới này có là spam không?"* |

> [!warning] Lầm tưởng phổ biến cần tránh
> 1. *"Nhiều hàng hơn luôn cho bằng chứng mạnh hơn"* $\rightarrow$ **Sai!** Cần biết các hàng có là **đơn vị độc lập** không (100 thiết bị đo 1.000 lần tạo 100.000 hàng là phép đo lặp, không phải $n=100.000$ đơn vị độc lập!).
> 2. *"Cột lưu bằng số nguyên là biến số"* $\rightarrow$ **Sai!** Mã sinh viên, mã vùng, hoặc Likert 1–5 có thể là biến phân loại danh nghĩa/thứ bậc. Phải xét **ý nghĩa định lượng** của độ lớn.

### 1.2. Phân loại biến & Khung dữ liệu (DataFrame)
- **Khung dữ liệu (DataFrame)**: Mỗi **hàng** = 1 đơn vị quan sát (unit of observation); mỗi **cột** = 1 biến (variable); mỗi **ô** = 1 giá trị.
- **Biến số (Numerical)**: Độ lớn và hiệu số có ý nghĩa định lượng:
  - *Liên tục (Continuous)*: nhận giá trị trên khoảng số thực (chiều cao, độ trễ ms, nhiệt độ).
  - *Rời rạc (Discrete)*: giá trị đếm được, có bước nhảy (số con, số kỳ hạn vay).
- **Biến phân loại (Categorical)**: Nhận các mức (levels/categories):
  - *Danh nghĩa (Nominal)*: không có thứ tự tự nhiên (`species`, `spam`: 0/1).
  - *Thứ bậc (Ordinal)*: có thứ tự tự nhiên nhưng khoảng cách giữa các mức không nhất thiết đều (`grade`: A, B, C, D).

---

## 2. Tóm tắt dữ liệu phân loại & Bẫy mẫu số (Tuần 02)

### 2.1. Bảng liên hợp (Contingency Table)
Khi tóm tắt **hai biến phân loại**, phân biệt rõ 3 loại phân phối:
1. **Phân phối kết hợp (Joint)**: tỷ lệ từng ô trên **tổng chung** ($N$).
2. **Phân phối biên (Marginal)**: tỷ lệ theo **hàng tổng** hoặc **cột tổng** của từng biến riêng lẻ.
3. **Phân phối có điều kiện (Conditional)**: tỷ lệ của biến này **bên trong một mức cố định** của biến kia (chia cho tổng hàng hoặc tổng cột!).

> [!important] Bẫy mẫu số kinh điển (Ví dụ Titanic)
> - *"Có 654 người lớn sống sót và 57 trẻ em sống sót $\implies$ người lớn sống sót tốt hơn"* $\rightarrow$ **SAI!** So sánh số đếm thô bỏ qua kích thước nhóm.
> - **Đúng**: Tính phân phối có điều kiện theo nhóm tuổi: người lớn $\frac{654}{2092} \approx 31.3\%$, trẻ em $\frac{57}{109} \approx 52.3\%$.
> - **Phân biệt chiều điều kiện**: *"Trong số người lớn, bao nhiêu phần sống sót?"* ($\frac{654}{2092}$) khác hoàn toàn *"Trong số người sống sót, bao nhiêu phần là người lớn?"* ($\frac{654}{711}$).

---

## 3. Tóm tắt dữ liệu số: Hình dạng, Trung tâm & Độ phân tán (Tuần 02)

![[viz_xstk_boxplot_skewness.png]]
*Giải phẫu Biểu đồ hộp (Boxplot, quy tắc ngoại lai $1.5 \times \mathrm{IQR}$) và thứ tự $\mathrm{Mode} < \mathrm{Median} < \mathrm{Mean}$ trong phân phối lệch phải.*

### 3.1. Mô tả 4 khía cạnh của một phân phối biến số
1. **Hình dạng (Shape)**: đối xứng, **lệch phải** (right-skewed, đuôi kéo về phải $\implies \text{Mean} > \text{Median}$), **lệch trái** (left-skewed $\implies \text{Mean} < \text{Median}$), số đỉnh (đơn đỉnh unimodal, hai đỉnh bimodal, đều uniform).
2. **Trung tâm (Center)**:
   - **Trung bình mẫu (Mean)**: $\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$ — nhạy cảm với ngoại lai và độ lệch.
   - **Trung vị (Median)**: giá trị chia đôi dữ liệu đã sắp xếp — **kháng nhiễu (robust)** với ngoại lai và phân phối lệch!
3. **Độ phân tán (Spread)**:
   - **Phương sai mẫu** $s^2 = \frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x})^2$ và **Độ lệch chuẩn (SD)** $s = \sqrt{s^2}$.
   - **Khoảng tứ phân vị**: $\text{IQR} = Q_3 - Q_1$ (kháng nhiễu; dùng cặp **Median + IQR** khi dữ liệu lệch hoặc có ngoại lai; dùng **Mean + SD** khi phân phối khá đối xứng).
4. **Điểm bất thường (Outliers) & Biểu đồ hộp (Boxplot)**:
   - Quy tắc $1.5 \times \text{IQR}$: Ngoại lai nếu $x < Q_1 - 1.5\cdot\text{IQR}$ hoặc $x > Q_3 + 1.5\cdot\text{IQR}$.

### 3.2. Biến đổi thang đo tuyến tính $Y = aX + b \;(a \neq 0)$
| Đặc trưng | Công thức biến đổi theo $Y = aX + b$ | Lưu ý |
|---|---|---|
| **Mean, Median, $Q_1, Q_3$** | Nhân $a$ và cộng $b$: $\bar{y} = a\bar{x} + b$ | Nếu $a < 0$, thứ tự $Q_1, Q_3$ đảo ngược |
| **SD ($s$), IQR, Range** | Chỉ nhân $\vert a\vert$: $s_Y = \vert a\vert s_X$, $\text{IQR}_Y = \vert a\vert\text{IQR}_X$ | Cộng hằng số $b$ chỉ dịch chuyển vị trí, **không đổi độ phân tán**! |
| **Phương sai ($s^2$)** | Nhân $a^2$: $s_Y^2 = a^2 s_X^2$ | Luôn không âm |

---

## 4. Ngữ pháp đồ họa (`plotnine`) & Điều kiện hóa (Tuần 03)

### 4.1. Cấu trúc phân lớp của Ngữ pháp đồ họa
Mỗi biểu đồ trong `plotnine` (tương đương `ggplot2`) gồm 3 thành phần bắt buộc + lớp điều chỉnh:
1. **Data**: Khung dữ liệu (`df`).
2. **Aesthetics (`aes`)**: Ánh xạ biến vào thuộc tính hình học (`x`, `y`, `color`, `fill`, `size`, `shape`).
3. **Geometries (`geom_*`)**: Đối tượng hình học biểu diễn dữ liệu:

| Loại biến / Mục tiêu | Biểu đồ (`geom_*`) |
|---|---|
| 1 biến phân loại | Biểu đồ cột (`geom_bar`) |
| 1 biến số | `geom_histogram`, `geom_density`, `geom_boxplot` |
| 2 biến số | Biểu đồ phân tán (`geom_point`), Chuỗi thời gian (`geom_line`) |
| 1 biến số + 1 phân loại | Boxplot cạnh nhau (`geom_boxplot`), Histogram/Density phân lớp (`facet_wrap`) |
| 2 biến phân loại | Bar chart chồng theo tỉ lệ (`position="fill"`) hoặc cạnh nhau (`position="dodge"`) |

### 4.2. Điều kiện hóa (Conditioning) & Chuỗi xử lý theo nhóm
- **Chia nhỏ theo nhóm** bằng `facet_wrap(~ var)` / `facet_grid(r ~ c)` hoặc `color`/`fill` giúp phát hiện cấu trúc ẩn giữa các phân nhóm (tránh nhầm lẫn khi gộp dữ liệu — tiền đề cho Nghịch lý Simpson ở [[Chương 7 - Quan hệ nhân quả và Thiết kế thí nghiệm]]).
- Trong bảng tóm tắt theo nhóm (`df.groupby(...).agg(...)`), luôn đối chiếu bảng số liệu với biểu đồ để không bỏ sót tính đa đỉnh hay ngoại lai.
