---
tags:
  - xstk/bai-tap
  - xstk/eda
---

# 01 — EDA, Biểu đồ và Bẫy dữ liệu (PS 01–03)

up:: [[Hệ thống bài tập tiêu biểu (PS 01-15) - Xác suất thống kê]] | Tiếp theo: [[Bài tập tiêu biểu/02 - Xác suất, Biến ngẫu nhiên và Định lý giới hạn (PS 05-07)]]

> **Tỷ trọng:** 30/256 bài (**11.7%** — ít bài nhất, nhưng hay ra câu nhận định gài bẫy).

## Dạng 1.1: Bảng liên hợp, Bẫy mẫu số & Nghịch lý Simpson *(PS01 B1–B2, B4; PS02 B1, B8; PS03 B5, B9–B10; Midterm B7)*
- **Bẫy mẫu số:** Hãng có *nhiều chuyến trễ nhất* chưa chắc tệ nhất — phải chia cho tổng số chuyến để so sánh **tỷ lệ** (PS02 B8).
- **Hai hướng điều kiện:** Trong bảng liên hợp 2 chiều, $P(\text{Hàng} \mid \text{Cột}) \ne P(\text{Cột} \mid \text{Hàng})$ (PS02 B1).
- **Nghịch lý Simpson (PS01 B2, Midterm B7):** Hệ thống A có tỷ lệ thành công cao hơn B trong **cả nhóm dễ lẫn nhóm khó**, nhưng khi gộp lại thì B lại cao hơn do **biến nhiễu** (A bị giao nhiều ca khó hơn).

## Dạng 1.2: Histogram mật độ, Boxplot 1.5 IQR & Hàm Loss *(PS02 B2–B4, B9–B10; PS03 B2–B4)*
- **Histogram mật độ (PS03 B2–B4):** Khi các khoảng (bin) có độ rộng không đều, trục tung là **mật độ**:
  $$\text{Chiều cao cột} = \frac{\text{Tỷ lệ quan sát trong khoảng}}{\text{Độ rộng khoảng}} \implies \textbf{Diện tích cột} = \text{Tỷ lệ (tần suất)}$$
- **Boxplot 1.5 IQR (PS02 B3):** Tính $Q_1, \text{Median}, Q_3$, $\text{IQR} = Q_3 - Q_1$; điểm nằm ngoài $[Q_1 - 1.5\,\text{IQR},\; Q_3 + 1.5\,\text{IQR}]$ là **outlier**; râu (whisker) kéo tới quan sát thực tế xa nhất còn nằm trong hàng rào.
- **Mean vs Median theo hàm Loss (PS02 B4):**
  - **Mean** tối thiểu hóa tổng bình phương sai số $L_2(c) = \sum (x_i - c)^2$.
  - **Median** tối thiểu hóa tổng trị tuyệt đối $L_1(c) = \sum |x_i - c|$ (bền vững trước ngoại lai).
- **Hình dạng & Bẫy dữ liệu (PS02 B6–B7, B9–B10; PS03 B7–B8):** Cùng Mean và SD vẫn có thể khác hẳn hình dạng (VD: đa đỉnh do gộp nhiều nhóm); *heaping* (làm tròn chữ số cuối 0/5 hay mốc 40 giờ làm việc) tạo đỉnh giả trên histogram.

## Dạng 1.3: Loại biến, Đơn vị quan sát & Phép đo lặp *(PS01 B3, B5–B10; PS03 B1)*
- **Loại biến (PS01 B8):** Cột lưu bằng số như `student_id` hay mã bưu chính là **biến định danh (nominal)**, không phải biến số liên tục.
- **Đơn vị quan sát & Phép đo lặp (PS01 B3, B9–B10):** Khi mỗi đối tượng có số lần đo khác nhau (VD: pin A đo 2 lần, pin B đo 10 lần), lấy trung bình gộp mọi dòng sẽ khác trung bình của các trung bình từng đối tượng (trọng số không đều).
