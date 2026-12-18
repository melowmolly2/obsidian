---
tags:
  - probability-statistics
  - correlation
  - linear-regression
  - ols
  - week-04
---

# Chương 2 - Tương quan và Hồi quy tuyến tính mô tả

Quay lại: [[MOC - Xác suất thống kê]] | Trước: [[Chương 1 - Dữ liệu, Trực quan hóa và Tóm tắt thống kê]] | Tiếp theo: [[Chương 3 - Nền tảng Xác suất và Định lý Bayes]] | Nguồn: `week04.pdf`, `problem_set_04.pdf`

> [!abstract] Mục tiêu chương 2 (Tuần 04)
> Phân tích mối liên hệ giữa hai biến số bằng biểu đồ phân tán, **hệ số tương quan Pearson $r$**, và xây dựng đường hồi quy tuyến tính đơn giản bằng **phương pháp bình phương tối thiểu (OLS)**, đồng thời biết chẩn đoán phần dư và tránh bẫy ngoại suy.

---

## 1. Biểu đồ phân tán & Hệ số tương quan Pearson $r$

![[viz_xstk_correlation_r.png]]
*Bốn dạng biểu đồ phân tán minh họa hệ số tương quan Pearson $r$ — lưu ý bẫy quan hệ phi tuyến mạnh nhưng $r \approx 0$.*

### 1.1. Đọc biểu đồ phân tán (Scatterplot)
Khi mô tả quan hệ giữa biến giải thích $x$ (trục hoành) và biến phản hồi $y$ (trục tung), cần nêu đủ 4 yếu tố:
1. **Chiều hướng**: đồng biến (dương) hay nghịch biến (âm).
2. **Hình dạng**: tuyến tính hay phi tuyến (cong).
3. **Độ mạnh**: các điểm bám sát đường xu hướng hay phân tán rộng.
4. **Điểm bất thường / Cấu trúc nhóm**: ngoại lai, đứt đoạn hoặc phân cụm theo nhóm ẩn.

### 1.2. Hệ số tương quan Pearson $r$
$$r = \frac{1}{n-1}\sum_{i=1}^n \left(\frac{x_i - \bar{x}}{s_x}\right)\left(\frac{y_i - \bar{y}}{s_y}\right)$$

**Các tính chất cốt lõi của $r$**:
- **Giới hạn**: $-1 \le r \le 1$.
  - $r = \pm 1 \iff$ mọi điểm nằm **chính xác** trên một đường thẳng có độ dốc dương/âm.
  - $r \approx 0$: không có liên hệ **tuyến tính** (NHƯNG vẫn có thể có liên hệ **phi tuyến** rất mạnh, ví dụ hình parabol $y = x^2$!).
- **Đối xứng**: $r(X, Y) = r(Y, X)$.
- **Không có đơn vị** và **bất biến dưới biến đổi tuyến tính dương**: Nếu $X' = aX + b$ ($a > 0$) và $Y' = cY + d$ ($c > 0$) thì $r(X', Y') = r(X, Y)$. *(Nếu $a$ và $c$ trái dấu thì $r$ đổi dấu).*
- **Nhạy cảm với ngoại lai**: Chỉ 1 điểm ngoại lai có thể kéo $r$ từ gần $0$ lên rất cao hoặc ngược lại (Bộ tứ Anscombe).

> [!warning] Ba bẫy kinh điển về hệ số tương quan $r$
> 1. **$r$ chỉ đo liên hệ TUYẾN TÍNH**: Thấy $r = 0$ không được kết luận *"hai biến độc lập"*.
> 2. **Tương quan KHÔNG đồng nghĩa Nhân quả** (có thể do biến nhiễu thứ ba gây ra).
> 3. **Dùng $r$ cho biến phân loại**: Vô nghĩa nếu $x$ hoặc $y$ là biến danh nghĩa mã hóa bằng số.

---

## 2. Đường hồi quy tuyến tính đơn giản & Bình phương tối thiểu (OLS)

### 2.1. Mô hình & Phần dư (Residuals)
Đường hồi quy dự đoán $\hat{y}$ từ $x$:
$$\hat{y} = b_0 + b_1 x$$
- **Phần dư (Residual)** của quan sát thứ $i$:
  $$e_i = y_i - \hat{y}_i \quad (\text{Thực tế} - \text{Dự đoán})$$
  - $e_i > 0$: điểm thực tế nằm **phía trên** đường hồi quy (mô hình dự đoán thấp hơn thực tế).
  - $e_i < 0$: điểm thực tế nằm **phía dưới** đường hồi quy.

### 2.2. Hai điều kiện chuẩn & Công thức $b_0, b_1$
Phương pháp **Bình phương tối thiểu (Ordinary Least Squares — OLS)** chọn $(b_0, b_1)$ để cực tiểu hóa tổng bình phương phần dư:
$$S(b_0, b_1) = \sum_{i=1}^n e_i^2 = \sum_{i=1}^n (y_i - b_0 - b_1 x_i)^2$$
Giải điều kiện $\frac{\partial S}{\partial b_0} = 0$ và $\frac{\partial S}{\partial b_1} = 0$ cho ra **hai điều kiện chuẩn**:
$$\sum_{i=1}^n e_i = 0 \quad \text{và} \quad \sum_{i=1}^n x_i e_i = 0$$
Từ đó suy ra công thức vàng tính từ 5 thống kê tóm tắt ($\bar{x}, s_x, \bar{y}, s_y, r$):
$$b_1 = r \frac{s_y}{s_x} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}, \qquad b_0 = \bar{y} - b_1 \bar{x}$$

> [!important] Điểm trọng tâm $(\bar{x}, \bar{y})$ & Diễn giải hệ số
> - Đường hồi quy OLS **luôn đi qua điểm $(\bar{x}, \bar{y})$**.
> - **Hệ số góc $b_1$**: Khi $x$ tăng thêm $1$ đơn vị, giá trị dự đoán $\hat{y}$ thay đổi trung bình $b_1$ đơn vị. *(Dấu của $b_1$ luôn cùng dấu với $r$)*.
> - **Hệ số chặn $b_0$**: Giá trị dự đoán của $y$ khi $x = 0$ (chỉ có ý nghĩa thực tế nếu $x = 0$ nằm trong hoặc gần phạm vi dữ liệu hợp lý).

---

## 3. Chẩn đoán mô hình: Biểu đồ phần dư, Điểm ảnh hưởng & Ngoại suy

1. **Biểu đồ phần dư (Residual Plot: $e_i$ theo $x_i$ hoặc $\hat{y}_i$)**:
   - **Tốt**: Các điểm phân tán ngẫu nhiên quanh đường $e = 0$, không có hình dạng cong hay phễu loe.
   - **Xấu**: Phần dư tạo hình chữ U / parabol $\implies$ mô hình tuyến tính bỏ sót **cấu trúc phi tuyến**; phần dư loe rộng theo $x$ $\implies$ phương sai không đồng nhất.
2. **Độ lệch chuẩn phần dư & $R^2$ (mô tả)**:
   - $R^2 = r^2$ (trong hồi quy đơn biến): tỷ lệ phương sai của $y$ được giải thích bởi mô hình tuyến tính theo $x$.
3. **Điểm đòn bẩy cao (High leverage) & Điểm ảnh hưởng mạnh (Influential point)**:
   - Điểm có $x_i$ nằm rất xa $\bar{x}$ (đòn bẩy cao) và làm thay đổi mạnh độ dốc $b_1$ khi bị loại bỏ $\implies$ điểm ảnh hưởng mạnh.
4. **Bẫy ngoại suy (Extrapolation)**:
   - Thay giá trị $x$ nằm **ngoài xa khoảng dữ liệu quan sát** vào công thức $\hat{y} = b_0 + b_1 x$ tuy hợp lệ về mặt đại số nhưng **không đáng tin cậy về mặt thống kê**, vì xu hướng tuyến tính không có gì đảm bảo tiếp tục đúng ngoài vùng dữ liệu.
