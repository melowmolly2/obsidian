---
tags:
  - probability-statistics
  - cheat-sheet
  - exam-prep
---

# Sổ tay ôn thi - Xác suất thống kê

Quay lại: [[MOC - Xác suất thống kê]] | Thực hành code: [[Cầu nối Python Thực hành (pandas - plotnine - scipy - statsmodels)]]

> [!abstract] Mục đích tài liệu
> Bảng tra cứu thần tốc cho cả kỳ **Giữa kỳ** (Tuần 01–07) và **Cuối kỳ** (Tuần 01–15) môn `UET.MAT1052`: tổng hợp phân phối, cây quyết định chọn kiểm định & khoảng tin cậy, giá trị tới hạn thường gặp và Top bẫy thi kinh điển.

---

## ⚡ 1. Bảng tra cứu nhanh Phân phối Xác suất

| Phân phối | Ký hiệu | $E(X)$ | $\operatorname{Var}(X)$ | Khi nào dùng? |
|---|---|---|---|---|
| **Bernoulli** | $\text{Bern}(p)$ | $p$ | $p(1-p)$ | 1 phép thử Thành công / Thất bại |
| **Nhị thức** | $\text{Binom}(n, p)$ | $np$ | $np(1-p)$ | Số lần thành công trong $n$ thử độc lập (hoặc có hoàn lại) |
| **Siêu bội** | $\text{Hypergeom}(N, K, n)$ | $n\frac{K}{N}$ | $n\frac{K}{N}\left(1-\frac{K}{N}\right)\frac{N-n}{N-1}$ | Rút $n$ vật **không hoàn lại** từ tổng $N$ vật ($K$ thành công) |
| **Poisson** | $\text{Pois}(\lambda)$ | $\lambda$ | $\lambda$ | Số sự kiện hiếm theo khoảng thời gian/không gian; xấp xỉ $\text{Binom}(n,p)$ |
| **Đều liên tục** | $\mathcal{U}(a, b)$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ | Xác suất trải đều trên đoạn $[a, b]$ |
| **Mũ** | $\operatorname{Exp}(\lambda)$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ | Thời gian chờ ($P(X > x) = e^{-\lambda x}$ với $x \ge 0$) |
| **Chuẩn** | $\mathcal{N}(\mu, \sigma^2)$ | $\mu$ | $\sigma^2$ | Quy luật hình chuông; chuẩn hóa $Z = \frac{X-\mu}{\sigma} \sim \mathcal{N}(0,1)$ |

**Giá trị tới hạn $z_{\alpha/2}$ thường gặp (2 phía)**:
- Độ tin cậy $90\%$ ($\alpha = 0.10$): $z_{0.05} \approx 1.645$
- Độ tin cậy $95\%$ ($\alpha = 0.05$): $z_{0.025} \approx 1.960$
- Độ tin cậy $99\%$ ($\alpha = 0.01$): $z_{0.005} \approx 2.576$

---

## 🧭 2. Cây quyết định chọn Khoảng tin cậy & Kiểm định giả thuyết

```mermaid
flowchart TD
    Start["Bài toán suy diễn / kiểm định"] --> Kind{"Loại biến kết quả?"}

    Kind -->|"Biến số (Trung bình)"| Num{"Số nhóm so sánh?"}
    Num -->|"1 mẫu (mu)"| OneMean{"Biết sigma tổng thể?"}
    OneMean -->|"Có"| Z1["Z-test / Z-CI"]
    OneMean -->|"Không (dùng s)"| T1["1-sample t-test / t-CI (df = n - 1)"]

    Num -->|"2 mẫu (mu_1 - mu_2)"| Paired{"Dữ liệu ghép cặp?"}
    Paired -->|"Có (Trước-Sau trên cùng cá thể)"| TPair["Paired t-test trên hiệu D = X_1 - X_2 (df = n - 1)"]
    Paired -->|"Không (2 nhóm độc lập)"| KnownSig{"Biết sigma_1, sigma_2?"}
    KnownSig -->|"Có"| Z2["2-sample Z-test"]
    KnownSig -->|"Không"| EqualVar{"Đề cho sigma_1 = sigma_2?"}
    EqualVar -->|"Có"| TPool["Pooled t-test (df = n1 + n2 - 2)"]
    EqualVar -->|"Không / Mặc định"| TWelch["Welch t-test (không gộp)"]

    Kind -->|"Biến phân loại"| Cat{"Số nhóm & Bài toán?"}
    Cat -->|"1 tỷ lệ nhị phân (p)"| P1["1-proportion Z-test (dùng p0) / Z-CI (dùng p_hat)"]
    Cat -->|"2 tỷ lệ nhị phân (p1 - p2)"| P2["2-proportion Z-test (dùng p_gộp) / Permutation"]
    Cat -->|"1 biến >= 2 mức khớp phân phối"| ChiGOF["Chi-square Goodness-of-Fit (df = k - 1)"]
    Cat -->|"2 biến phân loại (bảng r x c)"| ChiInd["Chi-square Independence (df = (r-1)(c-1))"]
```

---

## 📐 3. Tóm tắt công thức Suy diễn, Nhân quả & Mô hình

### 3.1. Khoảng tin cậy & Kiểm định
- **Cỡ mẫu cho CI** (biên sai số $ME$):
  - Trung bình: $n \ge \left(\frac{z_{\alpha/2}\sigma}{ME}\right)^2$
  - Tỷ lệ: $n \ge \left(\frac{z_{\alpha/2}}{ME}\right)^2 \hat{p}(1-\hat{p})$ *(chưa biết $\hat{p}$, chọn bảo thủ $\hat{p} = 0.5$: $n \ge \frac{1}{4}\left(\frac{z_{\alpha/2}}{ME}\right)^2$)*
- **Kiểm định $\chi^2$**: $Q = \sum \frac{(O - E)^2}{E}$ (điều kiện $E \ge 5$).
  - Độ phù hợp: $E_i = n p_{i0}$, $df = k - 1$.
  - Độc lập: $E_{ij} = \frac{(\text{Tổng hàng } i)(\text{Tổng cột } j)}{n}$, $df = (r-1)(c-1)$.

### 3.2. Nhân quả & Quan sát (Tuần 12–13)
- **Thuần tập (Cohort)**: $R_1 = \frac{a}{a+b}$, $R_0 = \frac{c}{c+d}$, $RD = R_1 - R_0$, $RR = \frac{R_1}{R_0}$.
- **Bệnh–chứng (Case–Control)**: $OR = \frac{ad}{bc}$ *(không tính $RR$ trực tiếp!)*.

### 3.3. Hồi quy & Phân loại (Tuần 4, 14–15)
- **Hồi quy đơn OLS**: $b_1 = r\frac{s_y}{s_x}$, $b_0 = \bar{y} - b_1\bar{x}$, kiểm định $\beta_1 = 0$: $T = \frac{b_1}{\operatorname{SE}(b_1)} = r\sqrt{\frac{n-2}{1-r^2}} \sim t_{n-2}$.
- **Đánh giá khớp**: $R^2 = \frac{\text{SSR}}{\text{SST}}$, $\operatorname{RSE} = \sqrt{\frac{\text{SSE}}{n-p-1}}$, $\operatorname{VIF}_j = \frac{1}{1-R_j^2}$.
- **Hồi quy Logistic**: $\hat{p} = \frac{1}{1 + e^{-(b_0 + b_1 x_1 + \dots)}}$; khi $x_j$ tăng $1$ đơn vị, **odds** nhân $e^{b_j}$.
- **Phân loại**: $\text{Acc} = \frac{TP+TN}{N}$, $P = \frac{TP}{TP+FP}$, $R = \frac{TP}{TP+FN}$, $F_1 = \frac{2PR}{P+R}$.

---

## ⚠️ 4. Top 10 bẫy thi hay mất điểm nhất trong `UET.MAT1052`

1. **Nhầm phương sai $\sigma^2$ với độ lệch chuẩn $\sigma$**: Đề viết $\mathcal{N}(10, 0.04)$ nghĩa là $\sigma^2 = 0.04 \implies \sigma = 0.2$, không phải $0.04$!
2. **Đọc ngược mẫu số ở bảng liên hợp**: *"Trong số $A$, bao nhiêu phần là $B$"* $\implies$ mẫu số là tổng nhóm $A$.
3. **Nhầm Xung khắc với Độc lập**: Hai biến cố xung khắc (có $P > 0$) **không bao giờ độc lập**.
4. **Cộng nhầm hay trừ nhầm Phương sai**: $\operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$ (khi độc lập), **KHÔNG** phải trừ!
5. **Diễn giải sai p-value**: p-value không phải xác suất $H_0$ đúng; "không bác bỏ $H_0$" không phải chứng minh $H_0$ đúng.
6. **Dùng nhầm $\hat{p}$ và $p_0$ trong bài toán 1 tỷ lệ**: Dựng **CI** dùng $\hat{p}(1-\hat{p})$; **Kiểm định** $H_0: p = p_0$ dùng $p_0(1-p_0)$ ở mẫu số!
7. **Tính $RR$ trong nghiên cứu Bệnh–chứng (Case–Control)**: Nghiên cứu bệnh–chứng chỉ tính được **Odds Ratio ($OR$)**, không tính được Risk Ratio ($RR$).
8. **Quên điều kiện $E_{ij} \ge 5$** trước khi kết luận bằng kiểm định $\chi^2$.
9. **Diễn giải sai hệ số Logistic $b_j$**: $e^{b_j}$ là hệ số nhân của **odds**, không phải mức tăng của xác suất $p$!
10. **Tin vào Accuracy trên dữ liệu mất cân bằng**: Nếu $98\%$ lớp $0$, mô hình đoán toàn $0$ vẫn đạt Accuracy $98\%$ nhưng Recall $= 0\%$!

---

## 📊 5. Bảng tra nhanh Phân vị $Z$, Student $t$ & $\chi^2$ thường gặp

### Phân vị chuẩn tắc $z_\alpha$ (sao cho $P(Z > z_\alpha) = \alpha$)
| Mức tin cậy 2 phía ($1-\alpha$) | $80\%$ | $90\%$ | $95\%$ | $98\%$ | $99\%$ |
|---|---|---|---|---|---|
| **$\alpha/2$ (đuôi phải)** | $0.10$ | $0.05$ | $0.025$ | $0.01$ | $0.005$ |
| **$z_{\alpha/2}$** | $1.282$ | $1.645$ | $1.960$ | $2.326$ | $2.576$ |

### Phân vị Student $t_{\alpha/2,\,df}$ & Khi-bình phương $\chi^2_{\alpha,\,df}$ (mốc hay gặp)
| $df$ | $t_{0.05,\,df}$ (90%) | $t_{0.025,\,df}$ (95%) | $t_{0.005,\,df}$ (99%) | $\chi^2_{0.05,\,df}$ (5% phải) | $\chi^2_{0.01,\,df}$ (1% phải) |
|---|---|---|---|---|---|
| $1$ | $6.314$ | $12.706$ | $63.657$ | $3.841$ | $6.635$ |
| $5$ | $2.015$ | $2.571$ | $4.032$ | $11.070$ | $15.086$ |
| $10$ | $1.812$ | $2.228$ | $3.169$ | $18.307$ | $23.209$ |
| $15$ | $1.753$ | $2.131$ | $2.947$ | $24.996$ | $30.578$ |
| $20$ | $1.725$ | $2.086$ | $2.845$ | $31.410$ | $37.566$ |
| $30$ | $1.697$ | $2.042$ | $2.750$ | $43.773$ | $50.892$ |
| $\infty$ | $1.645$ | $1.960$ | $2.576$ | — | — |
