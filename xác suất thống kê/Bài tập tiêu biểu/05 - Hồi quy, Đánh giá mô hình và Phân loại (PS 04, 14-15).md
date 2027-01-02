---
tags:
  - xstk/bai-tap
  - xstk/hoi-quy
---

# 05 — Hồi quy, Đánh giá mô hình và Phân loại (PS 04, 14–15)

up:: [[Hệ thống bài tập tiêu biểu (PS 01-15) - Xác suất thống kê]] | Trước: [[Bài tập tiêu biểu/04 - Suy luận nhân quả và Thiết kế thí nghiệm (PS 12-13)]]

> **Tỷ trọng:** **41/256 bài (16.0%)** — nhiều câu tính tay ngắn, công thức rõ ràng, rất dễ lấy trọn điểm.

## Dạng 5.1: Tương quan $r$, Hồi quy OLS & Bẫy diễn giải *(PS04 B1–B10; Midterm B8)*
- **Hồi quy đơn OLS:** $b_1 = r\dfrac{s_y}{s_x}$, $b_0 = \bar{y} - b_1\bar{x}$ (đường hồi quy luôn đi qua $(\bar{x}, \bar{y})$).
- **3 bẫy kinh điển:**
  1. **Đổi mức tham chiếu biến giả (PS04 B5):** Chỉ đổi hệ số chặn và đảo dấu hệ số biến giả $D$, **giá trị dự đoán $\hat{y}$ giữ nguyên**.
  2. **Hai đường hồi quy khác nhau (PS04 B9):** Đường hồi quy $y$ theo $x$ **không** phải đảo ngược đại số của đường $x$ theo $y$ (trừ khi $|r|=1$).
  3. **Ecological fallacy (PS04 B8):** Tương quan trên dữ liệu gộp cấp bang/nhóm không suy ngược được cho từng cá nhân.

## Dạng 5.2: Kiểm định Hồi quy, $R^2_{\text{adj}}$, VIF & Biến tương tác *(PS14 B1–B15)*
- **Kiểm định tương quan (PS14 B1, B4):** $T = r\sqrt{\dfrac{n-2}{1-r^2}}$ ($df = n-2$).
- **Kiểm định hệ số góc (PS14 B2–B3):** $T = \dfrac{b_1}{\text{SE}(b_1)}$ ($df = n-2$ với hồi quy đơn).
- **Đánh giá độ khớp (PS14 B5–B7, B10–B12):**
  $$R^2 = 1 - \frac{\text{RSS}}{\text{TSS}}, \qquad \text{RSE} = \sqrt{\frac{\text{RSS}}{n - p - 1}}, \qquad R^2_{\text{adj}} = 1 - \frac{\text{RSS}/(n-p-1)}{\text{TSS}/(n-1)}$$
  *(Thêm biến mới luôn làm $R^2$ tăng nhưng $R^2_{\text{adj}}$ có thể giảm nếu biến không hữu ích.)*
- **Đa cộng tuyến (PS14 B8–B9):** $\text{VIF}_j = \dfrac{1}{1 - R_j^2}$; ngưỡng cảnh báo $\text{VIF} > 5$ (hoặc $>10$).
- **Biến tương tác (PS14 B13–B15):** Với $\hat{y} = b_0 + b_1 x + b_2 D + b_3(x \cdot D)$ ($D \in \{0,1\}$):
  - Khi $D = 0$: $\hat{y} = b_0 + b_1 x$.
  - Khi $D = 1$: $\hat{y} = (b_0 + b_2) + (b_1 + b_3)x$ *(khác cả hệ số chặn lẫn độ dốc)*.

## Dạng 5.3: Overfitting, CV/RMSE, Logistic & Ma trận nhầm lẫn *(PS15 B1–B14)*
- **Overfitting & Cross-Validation (PS15 B1–B4):** $\text{MSE} = \dfrac{\text{RSS}}{n}$, $\text{RMSE} = \sqrt{\text{MSE}}$. Khi độ phức tạp tăng, $\text{RMSE}_{\text{train}}$ giảm liên tục nhưng $\text{RMSE}_{\text{test}}$ tạo hình chữ U $\implies$ chọn mô hình có $\text{RMSE}_{\text{test}}$ (hoặc trung bình $k$-fold CV) thấp nhất.
- **Hồi quy Logistic (PS15 B5–B9):**
  $$\text{log-odds} = \ln\!\left(\frac{\hat{p}}{1-\hat{p}}\right) = b_0 + b_1 x_1 + \dots \implies \text{odds} = e^{\text{log-odds}},\quad \hat{p} = \frac{\text{odds}}{1 + \text{odds}}$$
  - Khi $x_j$ tăng 1 đơn vị (giữ biến khác cố định): **odds nhân với $e^{b_j}$**; tăng $\Delta$ đơn vị $\implies$ nhân với $e^{\Delta \cdot b_j}$.
- **Ma trận nhầm lẫn trên dữ liệu mất cân bằng (PS15 B10–B14):**
  - $\text{Accuracy} = \dfrac{TP+TN}{N}$ *(dễ gây ảo giác khi lớp 1 rất hiếm — VD: 3% lỗi, đoán toàn 0 vẫn đạt 97% Accuracy nhưng Recall = 0)*.
  - $\text{Precision} = \dfrac{TP}{TP+FP}$, $\text{Recall} = \dfrac{TP}{TP+FN}$, $F_1 = \dfrac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}$.
