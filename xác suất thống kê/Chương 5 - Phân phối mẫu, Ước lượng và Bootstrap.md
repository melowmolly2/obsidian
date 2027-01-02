---
tags:
  - probability-statistics
  - sampling-distribution
  - confidence-interval
  - bootstrap
  - week-09-10
---

# Chương 5 - Phân phối mẫu, Ước lượng và Bootstrap

Quay lại: [[MOC - Xác suất thống kê]] | Trước: [[Chương 4 - Biến ngẫu nhiên, Phân phối thông dụng và Định lý giới hạn]] | Tiếp theo: [[Chương 6 - Kiểm định giả thuyết thống kê]] | Nguồn: `week09.pdf`, `week10.pdf`

> [!abstract] Mục tiêu chương 5 (Tuần 09 – Tuần 10 phần 1)
> Hiểu sự chuyển dịch từ **mẫu $\rightarrow$ tổng thể**: khái niệm **phân phối mẫu (sampling distribution)**, tiêu chuẩn đánh giá ước lượng điểm, xây dựng **Khoảng tin cậy (CI)** cho trung bình $\mu$ ($Z$ và $t$) và tỷ lệ $p$, cách tính cỡ mẫu $n$, và phương pháp **Bootstrap** không tham số.

---

## 1. Từ Mẫu đến Tổng thể & Phân phối mẫu (Tuần 09)

![[viz_xstk_clt.png]]
*Mô phỏng Định lý Giới hạn Trung tâm (CLT): dù tổng thể gốc lệch phải mạnh ($\mathrm{Exp}(1)$), phân phối trung bình mẫu $\bar{X}$ vẫn hội tụ về phân phối Chuẩn khi $n = 30$.*

### 1.1. Tổng thể, Mẫu, Tham số & Thống kê
| Khái niệm | Tổng thể (Population) | Mẫu (Sample) |
|---|---|---|
| **Bản chất** | Toàn bộ tập đơn vị quan tâm (thường cố định, chưa biết) | Tập con $n$ đơn vị được rút ra từ tổng thể |
| **Đại lượng mô tả** | **Tham số (Parameter)**: $\mu, \sigma, p$ (hằng số chưa biết) | **Thống kê (Statistic)**: $\bar{x}, s, \hat{p}$ (biến ngẫu nhiên!) |

- **Hai nguồn sai số**:
  1. *Sai lệch hệ thống (Bias)*: do cơ chế lấy mẫu thiên lệch (chọn mẫu thuận tiện, thiên lệch không phản hồi, thiên lệch tự chọn). Tăng cỡ mẫu $n$ **KHÔNG** sửa được thiên lệch!
  2. *Biến thiên lấy mẫu (Sampling variability)*: các mẫu ngẫu nhiên khác nhau cho $\bar{x}, \hat{p}$ khác nhau. Tăng cỡ mẫu $n$ làm giảm biến thiên theo quy luật $\frac{1}{\sqrt{n}}$.

### 1.2. Phân phối mẫu & Tiêu chuẩn ước lượng điểm
- **Phân phối mẫu (Sampling distribution)** của một thống kê (như $\bar{X}$ hay $\hat{P}$) là phân phối xác suất của thống kê đó qua **mọi mẫu có thể** cỡ $n$ từ cùng một tổng thể.
- **Độ lệch chuẩn của thống kê** gọi là **Sai số chuẩn (Standard Error — SE)**:
  - Của trung bình mẫu: $\operatorname{SE}(\bar{X}) = \frac{\sigma}{\sqrt{n}} \approx \frac{s}{\sqrt{n}}$.
  - Của tỷ lệ mẫu: $\operatorname{SE}(\hat{P}) = \sqrt{\frac{p(1-p)}{n}} \approx \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$.
- **Ba tiêu chuẩn của ước lượng $\hat{\theta}$ cho tham số $\theta$**:
  1. **Không chệch (Unbiased)**: $E(\hat{\theta}) = \theta$. *(Ví dụ: $\bar{X}$, $\hat{P}$, và $S^2 = \frac{1}{n-1}\sum(X_i-\bar{X})^2$ đều không chệch; chia cho $n$ thì bị chệch!)*.
  2. **Hiệu quả (Efficient)**: Trong các ước lượng không chệch, $\hat{\theta}$ có $\operatorname{Var}(\hat{\theta})$ nhỏ nhất.
  3. **Vững (Consistent)**: Khi $n \to \infty$, $\hat{\theta} \xrightarrow{P} \theta$ (về $0$ cả độ lệch lẫn phương sai).

---

## 2. Khoảng tin cậy (Confidence Intervals — CI)

Cấu trúc chung của khoảng tin cậy đối xứng mức tin cậy $100(1-\alpha)\%$:
$$\text{Ước lượng điểm} \;\pm\; (\text{Hệ số tới hạn}) \times (\text{Sai số chuẩn}) = \text{Ước lượng} \pm ME$$

### 2.1. Khoảng tin cậy cho Trung bình tổng thể $\mu$
| Tình huống                                   | Điều kiện                                  | Công thức CI $100(1-\alpha)\%$                                                                       | Bậc tự do / Ghi chú                            |
| -------------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| **Biết $\sigma$**                            | Tổng thể chuẩn hoặc $n$ lớn (CLT)          | $\bar{x} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$                                                    | $P(Z \le z_{\alpha/2}) = 1 - \frac{\alpha}{2}$ |
| **Chưa biết $\sigma$, mẫu nhỏ**              | Tổng thể xấp xỉ chuẩn, dùng $s$            | $\bar{x} \pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt{n}}$                                                   | Phân phối Student $t$ với $df = n - 1$         |
| **Chưa biết $\sigma$, mẫu lớn ($n \ge 30$)** | CLT (nhiều tài liệu vẫn ưu tiên $t_{n-1}$) | $\bar{x} \pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt{n}}$ hoặc $\bar{x} \pm z_{\alpha/2}\frac{s}{\sqrt{n}}$ | Khi $n$ lớn, $t_{n-1} \approx Z$               |

**Các giá trị $z_{\alpha/2}$ hay dùng**:
- $90\% \implies z_{0.05} \approx 1.645$
- $95\% \implies z_{0.025} \approx 1.960$
- $99\% \implies z_{0.005} \approx 2.576$

### 2.2. Khoảng tin cậy cho Tỷ lệ tổng thể $p$
Khi mẫu ngẫu nhiên độc lập thỏa điều kiện xấp xỉ chuẩn ($n\hat{p} \ge 5$ và $n(1-\hat{p}) \ge 5$, nhiều sách lấy $\ge 10$):
$$\hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$$

### 2.3. Khoảng tin cậy cho 2 mẫu & Phương sai
| Tham số                                                           | Điều kiện                                             | Công thức CI $100(1-\alpha)\%$                                                                                                                            |
| ----------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Hiệu 2 trung bình $\mu_1 - \mu_2$ (biết $\sigma_1, \sigma_2$)** | 2 mẫu độc lập, chuẩn / mẫu lớn                        | $(\bar{x}_1 - \bar{x}_2) \pm z_{\alpha/2}\sqrt{\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}}$                                                        |
| **Hiệu 2 trung bình — Pooled $t$**                                | Độc lập, chuẩn, giả định $\sigma_1 = \sigma_2$        | $(\bar{x}_1 - \bar{x}_2) \pm t_{\alpha/2,\,n_1+n_2-2}\,S_p\sqrt{\dfrac{1}{n_1}+\dfrac{1}{n_2}}$, $\;S_p^2 = \dfrac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$ |
| **Hiệu 2 trung bình — Welch $t$**                                 | Độc lập, không cần $\sigma_1 = \sigma_2$              | $(\bar{x}_1 - \bar{x}_2) \pm t_{\alpha/2,\,\nu}\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}$ ($\nu$: công thức Welch–Satterthwaite)                     |
| **2 mẫu ghép cặp $\mu_D$**                                        | $D_i = X_{1i} - X_{2i}$ chuẩn                         | $\bar{d} \pm t_{\alpha/2,\,n-1}\dfrac{s_D}{\sqrt{n}}$                                                                                                     |
| **Hiệu 2 tỷ lệ $p_1 - p_2$**                                      | 2 mẫu độc lập, $n_i\hat{p}_i, n_i(1-\hat{p}_i) \ge 5$ | $(\hat{p}_1 - \hat{p}_2) \pm z_{\alpha/2}\sqrt{\dfrac{\hat{p}_1(1-\hat{p}_1)}{n_1} + \dfrac{\hat{p}_2(1-\hat{p}_2)}{n_2}}$                                |
| **Phương sai 1 mẫu $\sigma^2$**                                   | Tổng thể chuẩn $\mathcal{N}(\mu, \sigma^2)$           | $\left[\dfrac{(n-1)s^2}{\chi^2_{\alpha/2,\,n-1}}, \; \dfrac{(n-1)s^2}{\chi^2_{1-\alpha/2,\,n-1}}\right]$                                                  |
| **Tỷ số 2 phương sai $\dfrac{\sigma_1^2}{\sigma_2^2}$**           | 2 tổng thể chuẩn độc lập                              | $\left[\dfrac{s_1^2/s_2^2}{F_{\alpha/2,\,n_1-1,\,n_2-1}}, \; \dfrac{s_1^2}{s_2^2}\,F_{\alpha/2,\,n_2-1,\,n_1-1}\right]$                                   |

### 2.4. Chọn cỡ mẫu $n$ để biên sai số không vượt quá $ME$
- Cho trung bình $\mu$ (biết trước ước lượng $\sigma$):
  $$n \ge \left(\frac{z_{\alpha/2}\,\sigma}{ME}\right)^2$$
- Cho tỷ lệ $p$:
  - Khi có ước lượng sơ bộ $\hat{p}$:
    $$n \ge \left(\frac{z_{\alpha/2}}{ME}\right)^2 \hat{p}(1-\hat{p})$$
  - Khi **chưa có** ước lượng sơ bộ $\hat{p}$ (trường hợp bảo thủ nhất $\hat{p} = 0.5$, vì $\hat{p}(1-\hat{p}) \le \frac{1}{4}$):
    $$n \ge \frac{1}{4}\left(\frac{z_{\alpha/2}}{ME}\right)^2 \;\ge\; \left(\frac{z_{\alpha/2}}{ME}\right)^2 \hat{p}(1-\hat{p})$$
*(Luôn **làm tròn LÊN** số nguyên gần nhất!)*

> [!warning] Diễn giải ĐÚNG vs SAI về Khoảng tin cậy 95%
> - **SAI**: *"Có xác suất 95% để tham số thật $\mu$ rơi vào khoảng $[a, b]$ vừa tính."* ($\mu$ là hằng số, $[a, b]$ đã cố định sau khi có mẫu, nên $\mu$ hoặc nằm trong hoặc nằm ngoài!).
> - **ĐÚNG**: *"Ta tin cậy 95% rằng tham số thật $\mu$ nằm trong khoảng $[a, b]$"*; nghĩa là nếu lặp lại quy trình lấy mẫu và dựng CI vô số lần, **khoảng 95% các khoảng dựng được** sẽ chứa giá trị thật $\mu$.

---

## 3. Phương pháp Bootstrapping (Tuần 10)

### 3.1. Ý tưởng cốt lõi
Khi **không biết công thức SE giải tích** (ví dụ ước lượng **trung vị**, IQR, tỷ số, hoặc phân phối lệch với mẫu vừa):
- Thay vì biết cả tổng thể để rút mẫu, ta coi **mẫu gốc cỡ $n$** là "tổng thể giả lập" tốt nhất hiện có.
- **Thuật toán Bootstrap**:
  1. Rút ngẫu nhiên **có hoàn lại** đúng **$n$** phần tử từ mẫu gốc $\rightarrow$ được 1 mẫu bootstrap.
  2. Tính thống kê quan tâm $\hat{\theta}^{*(b)}$ (trung bình, trung vị, hiệu hai trung bình...).
  3. Lặp lại $B$ lần (thường $B = 1.000 \div 10.000$) $\rightarrow$ thu được **phân phối bootstrap**.

### 3.2. Hai cách dựng Khoảng tin cậy Bootstrap $100(1-\alpha)\%$
1. **Khoảng phân vị (Percentile CI)**: Lấy hai phân vị $\frac{\alpha}{2}$ và $1 - \frac{\alpha}{2}$ của tập $\{\hat{\theta}^{*(1)}, \dots, \hat{\theta}^{*(B)}\}$ (ví dụ 95% CI lấy phân vị $2.5\%$ và $97.5\%$).
2. **Khoảng sai số chuẩn (SE Bootstrap CI)** (khi phân phối bootstrap đối xứng hình chuông): $\hat{\theta} \pm z_{\alpha/2}\,\operatorname{SD}(\hat{\theta}^*)$.

> [!important] Điều kiện & Giới hạn của Bootstrap
> - Bootstrap **KHÔNG** tạo thêm dữ liệu mới và **KHÔNG** sửa được lỗi chọn mẫu thiên lệch!
> - Bootstrap có thể **thất bại** khi: (1) cỡ mẫu gốc $n$ quá nhỏ (không đại diện được đuôi tổng thể), (2) các quan sát **không độc lập** (dữ liệu chuỗi thời gian, dữ liệu theo cụm), hoặc (3) thống kê nhạy cảm cực trị như $\max(X)$ / $\min(X)$.
