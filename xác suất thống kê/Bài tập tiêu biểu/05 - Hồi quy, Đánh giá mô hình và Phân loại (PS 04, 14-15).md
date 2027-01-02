---
tags:
  - xstk/bai-tap
  - xstk/hoi-quy
---

# 05 — Bài tập thực tế: Hồi quy, Đánh giá mô hình & Phân loại (PS 04, 14–15)

up:: [[Hệ thống bài tập tiêu biểu (PS 01-15) - Xác suất thống kê]] | Trước: [[Bài tập tiêu biểu/04 - Suy luận nhân quả và Thiết kế thí nghiệm (PS 12-13)]]

> **Tỷ trọng:** **41/256 bài (16.0%)**. Gồm **5 bài tập gốc tiêu biểu** từ `PS 04, 14, 15`.

---

## Bài 1 — Dựng đường OLS bằng tay & Đổi thang đo *(PS04 — Bài 2)*

Cho 4 nhà hàng Zagat với $x = \text{food}$ (thang 0–30) và $y = \text{price}$ (USD):

| Nhà hàng | Daniella | Tello's | Pasticcio | Belluno |
| :--- | :---: | :---: | :---: | :---: |
| $x$ (`food`) | 22 | 20 | 20 | 22 |
| $y$ (`price`) | 43 | 32 | 34 | 39 |

1. Tính $\bar{x}, \bar{y}, b_1, b_0$ của đường $\hat{y} = b_0 + b_1 x$.
2. Tính $\hat{y}_i$, phần dư $e_i = y_i - \hat{y}_i$, kiểm tra $\sum e_i = 0$ và tính $\text{SSE} = \sum e_i^2$.
3. Đổi thang $x^* = \frac{100}{30} x$: viết lại phương trình theo $x^*$ và cho biết Pearson $r$ đổi thế nào.

> [!success]- Lời giải chi tiết
> 1. $\bar{x} = 21$, $\bar{y} = \dfrac{43+32+34+39}{4} = 37$.
>    - $x_i - \bar{x} = (+1,\; -1,\; -1,\; +1) \implies \sum (x_i-\bar{x})^2 = 4$.
>    - $y_i - \bar{y} = (+6,\; -5,\; -3,\; +2) \implies \sum (x_i-\bar{x})(y_i-\bar{y}) = 6 + 5 + 3 + 2 = 16$.
>    - $b_1 = \dfrac{16}{4} = \mathbf{4.0}$, $b_0 = 37 - 4(21) = \mathbf{-47.0} \implies \widehat{\text{price}} = \mathbf{-47 + 4\,\text{food}}$.
> 2. **Phần dư & SSE:**
>    - $\hat{y} = (41,\; 33,\; 33,\; 41) \implies e = (+2,\; -1,\; +1,\; -2)$.
>    - Kiểm tra: $\sum e_i = 2 - 1 + 1 - 2 = 0$; $\sum x_i e_i = 22(2) + 20(-1) + 20(1) + 22(-2) = 0$ $\checkmark$
>    - $\text{SSE} = 2^2 + (-1)^2 + 1^2 + (-2)^2 = \mathbf{10}$.
> 3. **Đổi thang $x = \frac{30}{100}x^* = 0.3x^*$:**
>    - $\hat{y} = -47 + 4(0.3x^*) = \mathbf{-47 + 1.2\,x^*}$.
>    - **Pearson $r$ không đổi** (bất biến dưới biến đổi tuyến tính hệ số dương).

---

## Bài 2 — Kiểm định hệ số góc, $R^2$, RSE & VIF *(PS14 — Bài 2, Bài 5, Bài 8)*

1. *(PS14 — Bài 2)* Hồi quy đơn trên $n = 22$ quan sát cho $b_0 = 5.1$, $b_1 = 2.4$, $\text{SE}(b_1) = 0.75$. Kiểm định $H_0: \beta_1 = 0$ ở mức $\alpha = 0.05$ (cho $t_{0.025,\,20} \approx 2.086$) và tính $\hat{y}$ tại $x = 8$.
2. *(PS14 — Bài 5)* Một mô hình hồi quy đơn có $\text{RSS} = 60$, $\text{TSS} = 300$ trên $n = 32$ quan sát. Tính $R^2$ và $\text{RSE}$.
3. *(PS14 — Bài 8)* Khi hồi quy $x_1$ theo các biến dự đoán còn lại thu được $R_1^2 = 0.84$. Tính $\text{VIF}_1$ và kết luận về đa cộng tuyến (ngưỡng $\text{VIF} > 5$).

> [!success]- Lời giải chi tiết
> 1. **Bài 2:**
>    - $T = \dfrac{b_1}{\text{SE}(b_1)} = \dfrac{2.4}{0.75} = \mathbf{3.20}$ ($df = n - 2 = 20$).
>    - Vì $|T| = 3.20 > 2.086 \implies$ **Bác bỏ $H_0$** (hệ số góc có ý nghĩa thống kê ở mức 5%).
>    - Tại $x = 8$: $\hat{y} = 5.1 + 2.4(8) = \mathbf{24.3}$.
> 2. **Bài 5:**
>    - $R^2 = 1 - \dfrac{60}{300} = \mathbf{0.80}$ (mô hình giải thích 80% phương sai của $y$).
>    - $\text{RSE} = \sqrt{\dfrac{\text{RSS}}{n - 2}} = \sqrt{\dfrac{60}{30}} = \sqrt{2} \approx \mathbf{1.414}$.
> 3. **Bài 8:**
>    - $\text{VIF}_1 = \dfrac{1}{1 - 0.84} = \dfrac{1}{0.16} = \mathbf{6.25} > 5 \implies$ **Vượt ngưỡng**, có dấu hiệu **đa cộng tuyến đáng lo ngại**.

---

## Bài 3 — Tách phương trình Hồi quy có Biến tương tác *(PS14 — Bài 14)*

Cho mô hình có tương tác: $\hat{y} = 20 + 4.0\,x + 6.0\,D + 1.5\,(x \cdot D)$, với $D \in \{0, 1\}$.

a. Viết phương trình đường dự đoán cho từng nhóm $D = 0$ và $D = 1$.  
b. Tính $\hat{y}$ tại $x = 10$ cho mỗi nhóm.  
c. Độ dốc của nhóm $D = 1$ lớn hơn nhóm $D = 0$ bao nhiêu?

> [!success]- Lời giải chi tiết
> **a.**
> - Nhóm $D = 0$: $\hat{y} = \mathbf{20 + 4.0\,x}$ (hệ số chặn $20$, độ dốc $4.0$).
> - Nhóm $D = 1$: $\hat{y} = (20 + 6.0) + (4.0 + 1.5)x = \mathbf{26 + 5.5\,x}$ (hệ số chặn $26$, độ dốc $5.5$).
>
> **b.** Tại $x = 10$: nhóm $D=0 \implies \hat{y} = \mathbf{60}$; nhóm $D=1 \implies \hat{y} = 26 + 55 = \mathbf{81}$.  
> **c.** Độ dốc nhóm $D=1$ lớn hơn nhóm $D=0$ đúng bằng hệ số tương tác: $5.5 - 4.0 = \mathbf{1.5}$.

---

## Bài 4 — Hồi quy Logistic: Log-odds, Odds & Xác suất *(PS15 — Bài 5)*

Cho mô hình logistic: $\text{log-odds} = -4.0 + 0.08\,x$.

a. Tính `log-odds` tại $x = 50$ và $x = 60$.  
b. Tính `odds` $= e^{\text{log-odds}}$ tại hai giá trị trên.  
c. Tính xác suất dự đoán $\hat{p} = \dfrac{1}{1 + e^{-\text{log-odds}}}$ tại $x = 50$ và $x = 60$.

> [!success]- Lời giải chi tiết
> - **Tại $x = 50$:**
>   - $\text{log-odds} = -4.0 + 0.08(50) = \mathbf{0}$.
>   - $\text{odds} = e^0 = \mathbf{1.0}$.
>   - $\hat{p} = \dfrac{1}{1 + e^0} = \mathbf{0.50}$ ($50\%$).
> - **Tại $x = 60$:**
>   - $\text{log-odds} = -4.0 + 0.08(60) = \mathbf{0.80}$.
>   - $\text{odds} = e^{0.80} \approx \mathbf{2.2255}$.
>   - $\hat{p} = \dfrac{2.2255}{1 + 2.2255} \approx \mathbf{0.6900}$ ($69\%$).
> *(Nhận xét: khi $x$ tăng 10 đơn vị, odds nhân thêm đúng $e^{10 \times 0.08} = e^{0.8} \approx 2.2255$ lần.)*

---

## Bài 5 — Ma trận nhầm lẫn: Accuracy, Precision, Recall & $F_1$ *(PS15 — Bài 10)*

Một mô hình phân loại cho ma trận nhầm lẫn (lớp `1` là lớp cần phát hiện):

| | Dự đoán `0` | Dự đoán `1` |
| :--- | :---: | :---: |
| **Thực tế `0`** | 45 | 5 |
| **Thực tế `1`** | 10 | 40 |

a. Xác định $TP, TN, FP, FN$.  
b. Tính Accuracy, Precision và Recall.  
c. Tính $F_1$.

> [!success]- Lời giải chi tiết
> **a.** $TP = \mathbf{40}$, $TN = \mathbf{45}$, $FP = \mathbf{5}$, $FN = \mathbf{10}$ (tổng $N = 100$).  
> **b.**
> - $\text{Accuracy} = \dfrac{40 + 45}{100} = \mathbf{0.85}$ ($85\%$).
> - $\text{Precision} = \dfrac{TP}{TP + FP} = \dfrac{40}{40 + 5} = \dfrac{8}{9} \approx \mathbf{0.8889}$ ($88.9\%$).
> - $\text{Recall} = \dfrac{TP}{TP + FN} = \dfrac{40}{40 + 10} = \mathbf{0.80}$ ($80\%$).
>
> **c.**
> $$F_1 = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}} = \frac{2 \cdot (8/9) \cdot 0.8}{8/9 + 0.8} = \frac{1.4222}{1.6889} \approx \mathbf{0.8421}.$$
