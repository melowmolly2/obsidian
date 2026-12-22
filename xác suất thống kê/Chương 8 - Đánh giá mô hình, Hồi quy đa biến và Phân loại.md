---
tags:
  - probability-statistics
  - regression-inference
  - multicollinearity
  - overfitting
  - logistic-regression
  - classification
  - week-14-15
---

# Chương 8 - Đánh giá mô hình, Hồi quy đa biến và Phân loại

Quay lại: [[MOC - Xác suất thống kê]] | Trước: [[Chương 7 - Quan hệ nhân quả và Thiết kế thí nghiệm]] | Nguồn: `week14.pdf`, `week15.pdf`

> [!abstract] Mục tiêu chương 8 (Tuần 14–15)
> Nâng cấp từ hồi quy mô tả sang **suy luận & đánh giá mô hình hồi quy** (kiểm định $\beta_1$, $R^2$, $RSE$, điều kiện LINE, hồi quy đa biến, **VIF** chống đa cộng tuyến, tương tác biến), nhận diện **quá khớp (overfitting)**, và xây dựng + đánh giá mô hình phân loại nhị phân (**Hồi quy Logistic**, Ma trận nhầm lẫn, Precision/Recall/$F_1$).

---

## 1. Đánh giá mô hình hồi quy tuyến tính (Tuần 14)

### 1.1. Kiểm định ý nghĩa của liên hệ tuyến tính ($H_0: \beta_1 = 0$)
Mô hình tổng thể: $y = \beta_0 + \beta_1 x + \varepsilon$.
Để kiểm định xem $x$ có thực sự có liên hệ tuyến tính với $y$ trong tổng thể không ($H_0: \beta_1 = 0$ vs $H_A: \beta_1 \neq 0$):
$$T = \frac{b_1}{\operatorname{SE}(b_1)} = r \frac{\sqrt{n - 2}}{\sqrt{1 - r^2}} \;\sim\; t_{n - 2}$$
- Nếu $\text{p-value} < \alpha$: bác bỏ $H_0$, có bằng chứng về liên hệ tuyến tính giữa $x$ và $y$.
- Khoảng tin cậy $100(1-\alpha)\%$ cho độ dốc: $b_1 \pm t_{\alpha/2,\,n-2}\operatorname{SE}(b_1)$.

### 1.2. Phân rã biến thiên & Chất lượng khớp ($R^2$, $R^2_{\text{adj}}$, $RSE$)
$$\underbrace{\sum_{i=1}^n (y_i - \bar{y})^2}_{\text{SST (hoặc TSS)}} = \underbrace{\sum_{i=1}^n (\hat{y}_i - \bar{y})^2}_{\text{SSR}} + \underbrace{\sum_{i=1}^n (y_i - \hat{y}_i)^2}_{\text{SSE (hoặc RSS)}}$$
- **Hệ số xác định $R^2$**:
  $$R^2 = \frac{\text{SSR}}{\text{SST}} = 1 - \frac{\text{SSE}}{\text{SST}}$$
  *(Tỷ lệ biến thiên của $y$ được mô hình giải thích; trong hồi quy đơn có hệ số chặn, $R^2 = r^2$).*
- **$R^2$ hiệu chỉnh ($R^2_{\text{adj}}$)**: Phạt khi thêm biến dư thừa ($p$ là số biến dự đoán) — dùng để so sánh các mô hình có số biến khác nhau:
  $$R^2_{\text{adj}} = 1 - \frac{\text{SSE}/(n - p - 1)}{\text{SST}/(n - 1)}$$
- **Sai số chuẩn phần dư ($RSE = \hat{\sigma}$)**:
  $$\operatorname{RSE} = \sqrt{\frac{\text{SSE}}{n - p - 1}}$$
  *(Có cùng đơn vị đo với $y$, biểu thị độ phân tán điển hình của quan sát quanh đường hồi quy).*

### 1.3. Bốn điều kiện áp dụng mô hình hồi quy (LINE)
1. **L**inearity: Mối quan hệ giữa $x$ và $y$ là tuyến tính (kiểm tra bằng Residual plot).
2. **I**ndependence: Các sai số $\varepsilon_i$ độc lập nhau (cẩn thận với dữ liệu chuỗi thời gian / đo lặp).
3. **N**ormality: Phần dư xấp xỉ phân phối chuẩn (kiểm tra bằng **Q-Q plot** hoặc histogram phần dư).
4. **E**qual variance (Homoscedasticity): Phương sai phần dư không đổi dọc theo $\hat{y}$ (không bị hình cái phễu).

---

## 2. Hồi quy đa biến, Đa cộng tuyến (VIF) & Biến tương tác (Tuần 14)

### 2.1. Hồi quy đa biến
$$\hat{y} = b_0 + b_1 x_1 + b_2 x_2 + \dots + b_p x_p$$
- **Diễn giải hệ số $b_j$**: Khi $x_j$ tăng 1 đơn vị và **các biến dự đoán khác giữ không đổi**, $\hat{y}$ thay đổi trung bình $b_j$ đơn vị.
- **Biến phân loại ($k$ mức)**: mã hóa thành $k - 1$ biến giả (dummy variables); mức bị lược bỏ là **mức tham chiếu (baseline)**.

### 2.2. Đa cộng tuyến (Multicollinearity) & VIF
Khi các biến dự đoán tương quan rất mạnh với nhau, hệ số $b_j$ trở nên bất ổn và $\operatorname{SE}(b_j)$ phình to (dễ đổi dấu hoặc mất ý nghĩa thống kê giả tạo).
- **Hệ số phóng đại phương sai (Variance Inflation Factor)**:
  $$\operatorname{VIF}_j = \frac{1}{1 - R_j^2}$$
  với $R_j^2$ là $R^2$ khi hồi quy $x_j$ theo tất cả các biến dự đoán còn lại ($\operatorname{SE}(b_j)$ bị phóng đại $\sqrt{\operatorname{VIF}_j}$ lần).
  - Ngưỡng cảnh báo thường dùng: $\operatorname{VIF} > 5$ (hoặc $> 10$) là dấu hiệu đa cộng tuyến nghiêm trọng.

### 2.3. Biến tương tác (Interaction Terms)
Khi tác động của $x_1$ lên $y$ **phụ thuộc vào giá trị của $x_2$**, thêm số hạng tích $x_1 x_2$:
$$\hat{y} = b_0 + b_1 x_1 + b_2 x_2 + b_3 (x_1 x_2) = b_0 + b_2 x_2 + (b_1 + b_3 x_2) x_1$$
*(Hệ số góc của $x_1$ không còn là hằng số mà thay đổi theo $x_2$).*

---

## 3. Dự đoán ngoài mẫu & Quá khớp (Overfitting) (Tuần 15)

- Mục tiêu thực sự của mô hình dự đoán là **sai số ngoài mẫu (out-of-sample error)** thấp trên dữ liệu mới, chứ không phải sai số trên tập đã dùng để khớp!
- **Quá khớp (Overfitting)**: Mô hình quá phức tạp, học cả nhiễu ngẫu nhiên $\implies$ sai số huấn luyện rất nhỏ nhưng sai số ngoài mẫu (validation/test) tăng vọt.
- **Thiếu khớp (Underfitting)**: Mô hình quá đơn giản, bỏ sót quy luật thật $\implies$ sai số cao ở cả tập huấn luyện lẫn ngoài mẫu.
- **Quy trình đánh giá chuẩn**: Chia dữ liệu thành **Train** (khớp tham số) / **Validation** (chọn mô hình, bậc đa thức, ngưỡng) / **Test** (đánh giá cuối cùng duy nhất 1 lần).
- **Thước đo hồi quy ngoài mẫu (RMSE)**:
  $$\operatorname{RMSE} = \sqrt{\frac{1}{m}\sum_{i=1}^m (y_i - \hat{y}_i)^2}$$
- **Đánh đổi Độ chệch – Phương sai (Bias–Variance Tradeoff):**
  $$\mathbb{E}\big[(Y - \hat{f}(x))^2\big] = \big[\operatorname{Bias}(\hat{f}(x))\big]^2 + \operatorname{Var}(\hat{f}(x)) + \sigma_\varepsilon^2$$
  - Mô hình quá đơn giản $\implies$ **Bias cao, Variance thấp** (*Underfitting*). Mô hình quá phức tạp $\implies$ **Bias thấp, Variance cao** (*Overfitting*).
- **Kiểm định chéo $k$-fold Cross-Validation ($k$-fold CV):** Chia tập huấn luyện thành $k$ phần đều nhau (thường $k = 5$ hoặc $10$); lặp $k$ lần lấy $1$ phần làm validation và $k-1$ phần để huấn luyện, rồi lấy trung bình sai số $\text{CV}_{(k)} = \frac{1}{k}\sum_{j=1}^k \text{MSE}_j$.
- **Điều chuẩn (Regularization — chống Overfitting bằng phạt độ lớn hệ số $\lambda \ge 0$):**
  - **Ridge ($L_2$):** tối thiểu hóa $\sum (y_i - \hat{y}_i)^2 + \lambda \sum_{j=1}^p \beta_j^2$ $\implies$ co nhỏ hệ số nhưng **không triệt tiêu về đúng $0$**.
  - **Lasso ($L_1$):** tối thiểu hóa $\sum (y_i - \hat{y}_i)^2 + \lambda \sum_{j=1}^p |\beta_j|$ $\implies$ có thể ép một số $\beta_j = 0$, đồng thời thực hiện **chọn đặc trưng (feature selection)**.

---

## 4. Hồi quy Logistic & Đánh giá mô hình phân loại (Tuần 15)

![[viz_xstk_roc_logistic.png]]
*Hàm Sigmoid trong Hồi quy Logistic (trái) và đường cong ROC–AUC đánh giá chất lượng mô hình phân loại (phải).*

### 4.1. Hồi quy Logistic cho kết quả nhị phân $Y \in \{0, 1\}$
Thay vì dự đoán thẳng $Y$ (dễ vượt ra ngoài $[0,1]$), hồi quy logistic mô hình hóa xác suất $p(\mathbf{x}) = P(Y = 1 \mid \mathbf{x})$ qua hàm **Sigmoid**:
$$\hat{p}(\mathbf{x}) = \frac{1}{1 + e^{-(b_0 + b_1 x_1 + \dots + b_p x_p)}}$$
Biến đổi ngược (**Logit / Log-odds**):
$$\ln\left(\frac{\hat{p}}{1 - \hat{p}}\right) = b_0 + b_1 x_1 + \dots + b_p x_p$$
- **Diễn giải hệ số $b_j$**: Khi $x_j$ tăng 1 đơn vị (giữ các biến khác cố định), log-odds tăng thêm $b_j$, nghĩa là **odds $\frac{\hat{p}}{1-\hat{p}}$ được NHÂN thêm $e^{b_j}$ lần**! *(Lưu ý: $b_j$ không phải mức tăng trực tiếp của xác suất $p$).*
- **Ước lượng tham số bằng Hợp lý cực đại (MLE) / Binary Cross-Entropy (Log-Loss):** Vì hàm mất mát phi tuyến không có nghiệm đóng như OLS, ta tìm $\boldsymbol{\beta}$ cực đại hóa log-likelihood (tương đương cực tiểu hóa hàm mất mát Binary Cross-Entropy bằng Gradient Descent / Newton–Raphson):
  $$\mathcal{L}_{\text{BCE}}(\boldsymbol{\beta}) = -\frac{1}{n}\sum_{i=1}^n \Big[y_i \ln \hat{p}_i + (1 - y_i)\ln(1 - \hat{p}_i)\Big]$$

### 4.2. Ma trận nhầm lẫn (Confusion Matrix) & 4 thước đo phân loại
Khi áp dụng ngưỡng phân loại (ví dụ dự đoán lớp $1$ nếu $\hat{p} \ge \tau$, mặc định $\tau = 0.5$):

| | Dự đoán $0$ | Dự đoán $1$ |
|---|---|---|
| **Thực tế $0$** | $TN$ (True Negative) | $FP$ (False Positive — báo động giả) |
| **Thực tế $1$** | $FN$ (False Negative — bỏ sót) | $TP$ (True Positive) |

- **Accuracy** (Độ chính xác tổng thể — **kém tin cậy khi dữ liệu mất cân bằng lớp!**):
  $$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN}$$
- **Precision** (Độ chuẩn xác — trong các ca dự đoán $1$, có bao nhiêu ca đúng?):
  $$P = \frac{TP}{TP + FP}$$
- **Recall / Sensitivity** (Độ phủ — trong các ca thực tế $1$, bắt được bao nhiêu ca?):
  $$R = \frac{TP}{TP + FN}$$
- **$F_1$-score** (Trung bình điều hòa giữa Precision và Recall):
  $$F_1 = \frac{2 P R}{P + R}$$

> [!tip] Chọn ngưỡng $\tau$ & thước đo theo chi phí sai lầm thực tế
> - Khi **hạ ngưỡng $\tau$** (dễ gán nhãn $1$ hơn): **Recall không giảm** (bắt nhiều dương tính hơn), nhưng $FP$ thường tăng nên **Precision thường giảm**.
> - **Ưu tiên Recall** khi chi phí bỏ sót ($C_{FN}$) rất lớn (sàng lọc ung thư, phát hiện gian lận, lỗi an toàn).
> - **Ưu tiên Precision** khi chi phí báo động giả ($C_{FP}$) đắt đỏ (lọc spam nghiêm ngặt, khóa tài khoản nhầm).
> - **So sánh hai mô hình theo tổng chi phí**: $\text{Total Cost} = C_{FN}\cdot FN + C_{FP}\cdot FP$.
