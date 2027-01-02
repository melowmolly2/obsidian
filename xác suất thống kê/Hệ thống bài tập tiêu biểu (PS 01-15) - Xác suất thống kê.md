---
tags:
  - xstk/bai-tap
  - xstk/on-thi
---

# 🎯 Hệ thống Bài tập Tiêu biểu & Bản đồ Tần suất (Scan PS 01–15) — `UET.MAT1052`

up:: [[MOC - Xác suất thống kê]] | [[Sổ tay ôn thi - Xác suất thống kê]] | [[Bài tập tiêu biểu - Xác suất thống kê]]

> Tổng hợp và phân tích toàn bộ **256 bài tập** trong 14 Problem Sets (`problem_set_01`–`07`, `09`–`15`; loại bản trùng `10-1.pdf`) cùng **11 bài `Midterm_Review.pdf`** của lớp `UET.MAT1052`.

---

## 📊 1. Thống kê Tần suất theo Mảng kiến thức (Scan 256 bài tập)

| Mảng kiến thức | Nguồn Problem Set | Số bài | Tỷ trọng | Mức độ xuất hiện |
| :--- | :--- | :---: | :---: | :--- |
| **1. Xác suất, BNN & Định lý giới hạn** | PS 05 (28), PS 06 (28), PS 07 (28) | **84** | **32.8%** | **Rất nhiều** (chiếm 8/11 bài Giữa kỳ) |
| **2. Suy diễn: CI, Bootstrap & Kiểm định** | PS 09 (20), PS 10 (19), PS 11 (18) | **57** | **22.3%** | **Rất nhiều** (trụ cột Cuối kỳ) |
| **3. Nhân quả & Thiết kế thí nghiệm** | PS 12 (24), PS 13 (20) | **44** | **17.2%** | **Nhiều** (đặc trưng STAT20, rất dễ gài bẫy) |
| **4. Hồi quy, Đánh giá mô hình & Phân loại** | PS 04 (10), PS 14 (16), PS 15 (15) | **41** | **16.0%** | **Nhiều** (nhiều bài tính tay ngắn, dễ ăn điểm) |
| **5. EDA, Biểu đồ & Bẫy dữ liệu** | PS 01 (10), PS 02 (10), PS 03 (10) | **30** | **11.7%** | **Ít bài nhất** (nhưng hay ra câu nhận định bẫy) |
| **Tổng cộng** | **14 Problem Sets** | **256** | **100%** | Nửa sau (PS 09–15): **132 bài (51.6%)** |

*(Lưu ý: Khoảng 15–18 bài cuối các PS là bài thực hành Python bằng `numpy`/`scipy`/`statsmodels`; hơn **90% bài tập** là tính tay và lập luận thống kê.)*

---

## 🔥 2. Hệ thống 18 Dạng bài Tiêu biểu (Theo thứ tự ưu tiên)

### Nhóm A — Xác suất, Biến ngẫu nhiên & Định lý giới hạn (84 bài — 32.8%)

#### Dạng 1: Quy tắc xác suất, Độc lập vs Xung khắc & Xác suất có điều kiện *(PS05 B5–B19)*
- **Mẫu điển hình:** Cho $P(A)=0.4$, $P(B)=0.5$, độc lập; hoặc bảng chéo 500 cặp vợ chồng (PS05 B15) / hệ thống 5 van an toàn độc lập $p=0.95$ (PS05 B18).
- **Công thức & Bẫy:**
  - $P(A \cup B) = P(A) + P(B) - P(A \cap B)$; **Độc lập** $\iff P(A \cap B) = P(A)P(B)$; **Xung khắc** $\iff P(A \cap B) = 0$.
  - Hai biến cố có xác suất dương **không thể** vừa độc lập vừa xung khắc.
  - Bài toán "ít nhất 1": dùng phần bù $1 - (1 - p)^n$.

#### Dạng 2: Xác suất toàn phần & Định lý Bayes *(PS05 B21–B26, Midterm B1, B9)*
- **Mẫu điển hình:** Chuyển 1 viên bi từ Hộp I (6 đỏ, 4 xanh) sang Hộp II (7 đỏ, 3 xanh), rồi rút 1 bi từ Hộp II (PS05 B21 / Midterm B1); hoặc 3 đồng xu (2 mặt ngửa, cân đối, 75% ngửa — PS05 B24).
- **Quy trình chuẩn:**
  1. Đặt hệ đầy đủ $\{H_1, \dots, H_k\}$ (tổng $P(H_i) = 1$).
  2. Tính $P(A) = \sum P(H_i) P(A \mid H_i)$.
  3. Tính hậu nghiệm: $P(H_j \mid A) = \dfrac{P(H_j) P(A \mid H_j)}{P(A)}$.

#### Dạng 3: PMF/CDF rời rạc & 4 Phân phối rời rạc kinh điển *(PS06 B6–B22, Midterm B2, B3)*
- **Nhận diện nhanh:**
  - **Nhị thức** $\text{Bin}(n, p)$: $n$ phép thử độc lập (có hoàn lại), $P(X=k) = \binom{n}{k}p^k(1-p)^{n-k}$, $E=np$, $\text{Var}=np(1-p)$.
  - **Siêu bội** $\text{Hypergeom}(N, K, n)$: rút $n$ vật **không hoàn lại** từ lô $N$ vật có $K$ lỗi (PS06 B17, B18, B20; Midterm B2): $P(X=k) = \dfrac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$.
  - **Hình học** $\text{Geom}(p)$: số phép thử tới lần thành công đầu tiên: $P(X=k) = (1-p)^{k-1}p$, $E=1/p$.
  - **Poisson** $\text{Pois}(\lambda)$: số sự kiện trong khoảng thời gian/không gian (PS06 B19, B22): $P(X=k) = e^{-\lambda}\frac{\lambda^k}{k!}$, $E=\text{Var}=\lambda$.
- **Mẹo CDF rời rạc (PS06 B7–B8):** $P(X = x_i) = F(x_i) - F(x_{i-1})$ (bước nhảy tại $x_i$).

#### Dạng 4: Kỳ vọng, Phương sai & Biến đổi tuyến tính *(PS07 B1–B10, Midterm B4)*
- **Mẫu điển hình:** Chuyển đổi độ C sang độ F ($Y = 1.8X + 32$ — PS07 B5); bài toán trò chơi truyền hình dừng lại lấy 16 triệu hay chơi tiếp 2 câu trắc nghiệm 4 lựa chọn (PS07 B8 / Midterm B4).
- **Công thức cốt lõi:**
  - $E(aX + b) = aE(X) + b$, $\text{Var}(aX + b) = a^2\text{Var}(X)$, $\text{SD}(aX + b) = |a|\text{SD}(X)$.
  - Tổng độc lập: $\text{Var}(X_1 + \dots + X_n) = \sum \text{Var}(X_i)$; trung bình mẫu i.i.d.: $E(\bar{X}) = \mu$, $\text{SD}(\bar{X}) = \dfrac{\sigma}{\sqrt{n}}$.

#### Dạng 5: PDF/CDF liên tục, Chuẩn, Mũ, Chebyshev & CLT *(PS07 B13–B27, Midterm B5, B6, B10, B11)*
- **PDF/CDF (PS07 B17–B20, Midterm B5):** Tìm hằng số $c$ từ $\int f(x)\,dx = 1$; $F(x) = \int_{-\infty}^x f(t)\,dt$; $E(X) = \int x f(x)\,dx$; $\text{Var}(X) = E(X^2) - [E(X)]^2$.
- **Phân phối Mũ $\text{Exp}(\lambda)$ (PS07 B24–B26):** $f(x)=\lambda e^{-\lambda x}$, $E(X)=1/\lambda$, tính **không nhớ**: $P(X > s + t \mid X > s) = P(X > t)$.
- **Phân phối Chuẩn & CLT (PS07 B22–B23, B27; Midterm B6, B10, B11):** Chuẩn hóa $Z = \dfrac{X - \mu}{\sigma}$ hoặc với tổng/trung bình mẫu lớn ($n \ge 30$): $Z = \dfrac{\bar{X} - \mu}{\sigma/\sqrt{n}} \approx \mathcal{N}(0,1)$.
- **Chebyshev (PS07 B13–B16):** $P(|X - \mu| \ge k\sigma) \le \dfrac{1}{k^2}$ (dùng tìm cỡ mẫu $n$ tối thiểu khi không biết phân phối!).

---

### Nhóm B — Thống kê suy diễn: Ước lượng, Bootstrap, Hoán vị & Kiểm định (57 bài — 22.3%)

#### Dạng 6: Khoảng tin cậy $Z$, Student-$t$, Tỷ lệ $p$ & Chọn cỡ mẫu $n$ *(PS09 B1–B17)*
- **3 công thức KTC $(1-\alpha)$:**
  - Biết $\sigma$: $\bar{x} \pm z_{\alpha/2}\dfrac{\sigma}{\sqrt{n}}$ (PS09 B5–B8).
  - Không biết $\sigma$: $\bar{x} \pm t_{\alpha/2,\,n-1}\dfrac{s}{\sqrt{n}}$ (PS09 B10–B12, B15–B16).
  - Tỷ lệ $p$: $\hat{p} \pm z_{\alpha/2}\sqrt{\dfrac{\hat{p}(1-\hat{p})}{n}}$ (PS09 B13–B14, B17).
- **Tính cỡ mẫu tối thiểu $n$ với biên sai số $E$ (PS09 B2, B6–B8):**
  - Trung bình: $n \ge \left(\dfrac{z_{\alpha/2}\sigma}{E}\right)^2$ | Tỷ lệ (an toàn nhất $\hat{p}=0.5$): $n \ge \left(\dfrac{z_{\alpha/2}}{E}\right)^2 \cdot 0.25$ (luôn làm tròn lên).
- **Mẹo đọc ngược KTC (PS09 B9):** Cho KTC $(L, U) \implies \bar{x} = \dfrac{L+U}{2}$ và $E = \dfrac{U-L}{2}$.

#### Dạng 7: Bootstrap bằng tay, Khoảng phân vị & Giới hạn *(PS10 B1–B4, B10–B11, B17)*
- **Cơ chế:** Lấy mẫu lại **có hoàn lại** cùng cỡ $n$ từ mẫu gốc; lặp $B$ lần $\to$ phân phối bootstrap ước lượng **SE** và **KTC phân vị** $[q_{\alpha/2},\; q_{1-\alpha/2}]$.
- **3 bẫy kinh điển của PS10:**
  1. **Đơn vị lấy mẫu khi có phép đo lặp (PS10 B11/B12):** 6 máy chủ, mỗi máy đo nhiều lần $\implies$ phải bootstrap theo **máy chủ (cluster)**, không bootstrap từng phép đo lẻ.
  2. **Bootstrap không sửa sai lệch chọn mẫu (PS10 B17/B18):** Nếu mẫu gốc đã thiên lệch (selection bias), bootstrap chỉ lặp lại chính thiên lệch đó.
  3. **Diễn giải KTC 95%:** Sai khi nói "xác suất $\mu$ rơi vào khoảng đã tính là 95%"; đúng là "quy trình tạo khoảng này chứa tham số thật ở 95% số mẫu lặp lại".

#### Dạng 8: Kiểm định hoán vị (Permutation Test) & Diễn giải $p$-value *(PS10 B8–B9, B13–B16)*
- **Khác biệt Bootstrap vs Hoán vị (PS10 B15/B16):**
  - **Bootstrap:** Lấy mẫu **có hoàn lại** từ dữ liệu $\to$ ước lượng **SE / KTC**.
  - **Hoán vị (Permutation):** Giữ nguyên giá trị $Y$, **xáo trộn nhãn nhóm A/B không hoàn lại** dưới $H_0$ (không có hiệu ứng) $\to$ tính **$p$-value**.
- **Tính $p$-value chính xác cho thí nghiệm nhỏ (PS10 B8, B13–B14):**
  - Chia $n_A + n_B$ phần tử vào 2 nhóm có $\binom{n_A + n_B}{n_A}$ cách gán nhãn; $p = \dfrac{\text{số cách cho } |T^*| \ge |T_{\text{obs}}|}{\binom{n_A+n_B}{n_A}}$.
  - Ghép cặp $m$ cặp (PS10 B14): mỗi cặp đổi dấu độc lập $\implies 2^m$ cách gán nhãn!
- **Ý nghĩa thống kê vs Ý nghĩa thực tiễn/kỹ thuật (PS10 B9–B10):** $p$-value nhỏ chỉ nói hiệu ứng khó do ngẫu nhiên (cỡ mẫu cực lớn dễ cho $p < 0.01$ dù chênh lệch rất nhỏ không có ý nghĩa thực tế).

#### Dạng 9: Kiểm định $t$ (1 mẫu, 2 mẫu độc lập, ghép cặp) & 2 Tỷ lệ *(PS11 B1–B10, B15)*
- **1 mẫu:** $t = \dfrac{\bar{x} - \mu_0}{s/\sqrt{n}}$ ($df = n-1$).
- **Ghép cặp (PS11 B7–B8 — cùng 12 mặt hàng ở 2 siêu thị / 8 loại vải trước–sau):** Tính hiệu $d_i = x_i - y_i$, đưa về kiểm định $t$ 1 mẫu trên $\bar{d}, s_d$ ($df = n-1$).
- **2 mẫu độc lập (PS11 B5–B6):** $t = \dfrac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}$ (Welch) hoặc dùng $s_p^2$ nếu giả sử phương sai bằng nhau.
- **2 tỷ lệ (PS11 B9–B10):** Dùng tỷ lệ gộp $\hat{p} = \dfrac{x_1+x_2}{n_1+n_2}$, $z = \dfrac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})(1/n_1 + 1/n_2)}}$.

#### Dạng 10: Kiểm định $\chi^2$ Độ phù hợp & Độc lập *(PS11 B11–B14)*
- **Thống kê chung:** $\chi^2 = \sum \dfrac{(O - E)^2}{E}$ (điều kiện: mọi ô $E \ge 5$).
  - **Độ phù hợp (Goodness-of-Fit — xúc xắc 600 lần, nhóm máu 200 người):** $E_i = n p_{i0}$, $df = k - 1$.
  - **Tính độc lập (bảng $r \times c$ — tội phạm × tuổi, email × nhà mạng):** $E_{ij} = \dfrac{\text{Tổng hàng } i \times \text{Tổng cột } j}{N}$, $df = (r-1)(c-1)$.

---

### Nhóm C — Suy luận nhân quả & Thiết kế thí nghiệm (44 bài — 17.2%)

#### Dạng 11: Kết quả tiềm năng, ATE/ATT/ATC & 3 Giả định nhận diện *(PS12 B4–B9, B20–B24)*
- **Hiệu ứng cá nhân:** $\tau_i = Y_i(1) - Y_i(0)$ (không bao giờ quan sát được đồng thời cả hai — *Fundamental Problem of Causal Inference*).
- **Chênh lệch thô = Hiệu ứng nhân quả + Thiên lệch chọn lọc:**
  $$E[Y \mid Z=1] - E[Y \mid Z=0] = \underbrace{E[Y(1)-Y(0) \mid Z=1]}_{\text{ATT}} + \underbrace{\big(E[Y(0) \mid Z=1] - E[Y(0) \mid Z=0]\big)}_{\text{Selection Bias}}$$
- **3 giả định cốt lõi (hay ra câu trắc nghiệm tình huống — PS12 B8, B22–B23):**
  1. **SUTVA:** Không có hiệu ứng lan truyền (*spillover/interference* — ví dụ vắc-xin miễn dịch cộng đồng, học nhóm chung app) và chỉ có 1 phiên bản can thiệp.
  2. **Ignorability (Unconfoundedness):** $(Y(1), Y(0)) \perp Z \mid X$ (không còn biến nhiễu chưa đo).
  3. **Positivity (Overlap):** $0 < P(Z=1 \mid X=x) < 1$ với mọi tầng $x$ (ví dụ tầng $>80$ tuổi không ai dùng thuốc mới $\implies$ vi phạm Positivity!).

#### Dạng 12: Phân tầng (Stratification) tính $\widehat{\text{ATE}}$ *(PS12 B10–B16)*
- **Công thức gán trọng số theo tỷ lệ tầng:**
  $$\widehat{\text{ATE}}_{\text{strat}} = \sum_x \frac{n_x}{N} \cdot \big(\bar{Y}_{1,x} - \bar{Y}_{0,x}\big)$$
- Chú ý: Nếu một tầng thiếu hoàn toàn nhóm $Z=1$ hoặc $Z=0$ (PS12 B13, B15), chỉ tính trên các tầng thỏa Positivity (và kết luận chỉ khái quát cho vùng có overlap).

#### Dạng 13: Thiết kế thí nghiệm RCT, Block/Cluster RCT & A/B Testing *(PS13 B1–B14)*
- **Hiệu lực nội tại vs Khái quát (PS13 B1–B2):** **Random assignment** (gán ngẫu nhiên) $\to$ **Internal validity** (suy luận nhân quả); **Random sampling** (chọn mẫu ngẫu nhiên) $\to$ **External validity** (khái quát ra tổng thể).
- **Đơn vị thí nghiệm vs Đơn vị quan sát (PS13 B3–B4, B11):** Gán phương pháp dạy cho **6 lớp** (mỗi lớp 25 SV) $\implies$ đơn vị thí nghiệm là **lớp** ($n = 6$), không phải 150 SV! Coi 150 SV độc lập sẽ làm SE quá nhỏ và thổi phồng sai lầm loại I (pseudoreplication).
- **Block RCT (PS13 B9–B10):** Phân khối theo biến nền mạnh (VD: GPA, trình độ) rồi gán ngẫu nhiên trong từng khối $\to$ giảm phương sai nhiễu, tính hiệu ứng gộp theo trọng số khối.

#### Dạng 14: Nghiên cứu Thuần tập (Cohort) vs Bệnh–chứng (Case-control) *(PS13 B15–B19)*
- **Cohort (theo dõi từ phơi nhiễm $\to$ bệnh):** Tính được **Relative Risk ($RR = p_1/p_0$)** và **Risk Difference ($RD = p_1 - p_0$)**.
- **Case-control (chọn ca bệnh & ca chứng rồi hỏi ngược phơi nhiễm):** Không tính trực tiếp được $RR$, dùng **Odds Ratio**:
  $$OR = \frac{a \cdot d}{b \cdot c}$$
  *(Khi bệnh hiếm, $OR \approx RR$; lưu ý PS13 B19: cùng $RR = 2$ nhưng $RD$ có thể khác nhau rất xa tùy tỷ lệ nền!)*

---

### Nhóm D — Đánh giá Mô hình, Hồi quy đa biến, Overfitting & Phân loại (41 bài — 16.0%)

#### Dạng 15: Tương quan $r$, OLS bằng tay & Đổi mức tham chiếu *(PS04 B1–B10, Midterm B8)*
- **OLS 1 biến:** $b_1 = r \dfrac{s_y}{s_x}$, $b_0 = \bar{y} - b_1 \bar{x}$ (đường hồi quy luôn đi qua $(\bar{x}, \bar{y})$).
- **3 bẫy kinh điển (PS04 B5, B7–B10):**
  1. Đổi mức tham chiếu biến giả $D \in \{0,1\}$ chỉ dịch chuyển hệ số chặn và đổi dấu hệ số của $D$, **giá trị dự đoán $\hat{y}$ không đổi**.
  2. Hồi quy $y$ theo $x$ **không** phải là đảo ngược đại số của đường hồi quy $x$ theo $y$ (trừ khi $|r|=1$).
  3. **Ecological fallacy (PS04 B8):** Tương quan tính trên dữ liệu gộp cấp bang không suy ngược được cho từng cá nhân.

#### Dạng 16: Kiểm định Hồi quy, $R^2$ hiệu chỉnh, VIF & Biến tương tác *(PS14 B1–B15)*
- **Kiểm định tương quan (PS14 B1, B4):** $T = r\sqrt{\dfrac{n-2}{1-r^2}}$ ($df = n-2$).
- **Kiểm định hệ số góc (PS14 B2–B3):** $T = \dfrac{b_1}{\text{SE}(b_1)}$ ($df = n-2$ với hồi quy đơn).
- **Đánh giá độ khớp (PS14 B5–B7, B10–B12):**
  $$R^2 = 1 - \frac{\text{RSS}}{\text{TSS}}, \qquad \text{RSE} = \sqrt{\frac{\text{RSS}}{n - p - 1}}, \qquad R^2_{\text{adj}} = 1 - \frac{\text{RSS}/(n-p-1)}{\text{TSS}/(n-1)}$$
  *(Thêm biến rác luôn làm $R^2$ tăng nhưng $R^2_{\text{adj}}$ có thể giảm!)*
- **Đa cộng tuyến (PS14 B8–B9):** $\text{VIF}_j = \dfrac{1}{1 - R_j^2}$; kinh nghiệm $\text{VIF} > 5$ (hoặc $>10$) là dấu hiệu đa cộng tuyến nghiêm trọng.
- **Biến tương tác (PS14 B13–B15):** $\hat{y} = b_0 + b_1 x + b_2 D + b_3 (x \cdot D)$ $\implies$ khi $D=0$: $\hat{y}=b_0+b_1 x$; khi $D=1$: $\hat{y}=(b_0+b_2)+(b_1+b_3)x$ (khác cả hệ số chặn lẫn hệ số góc).

#### Dạng 17: Overfitting, CV/RMSE, Logistic Regression & Ma trận nhầm lẫn *(PS15 B1–B14)*
- **RMSE & Overfitting (PS15 B1–B4):** $\text{MSE} = \dfrac{\text{RSS}}{n}$, $\text{RMSE} = \sqrt{\text{MSE}}$. Khi bậc đa thức tăng, $\text{RMSE}_{\text{train}}$ giảm dần nhưng $\text{RMSE}_{\text{test}}$ tạo hình chữ U $\implies$ chọn bậc có $\text{RMSE}_{\text{test}}$ (hoặc trung bình $k$-fold CV) nhỏ nhất.
- **Hồi quy Logistic (PS15 B5–B9):**
  $$\text{log-odds} = \ln\!\left(\frac{\hat{p}}{1-\hat{p}}\right) = b_0 + b_1 x_1 + \dots \implies \text{odds} = e^{\text{log-odds}},\quad \hat{p} = \frac{\text{odds}}{1 + \text{odds}}$$
  - Khi $x_j$ tăng 1 đơn vị (giữ các biến khác cố định), **odds nhân thêm $e^{b_j}$** (tăng $\Delta$ đơn vị $\implies$ nhân $e^{\Delta \cdot b_j}$).
- **Ma trận nhầm lẫn & Dữ liệu mất cân bằng (PS15 B10–B14):**
  - $\text{Accuracy} = \frac{TP+TN}{N}$ (vô nghĩa khi dữ liệu lệch nặng — PS15 B11: 3% lỗi, đoán toàn 0 vẫn đạt 97% Accuracy nhưng Recall = 0!).
  - $\text{Precision} = \dfrac{TP}{TP+FP}$, $\text{Recall} = \dfrac{TP}{TP+FN}$, $F_1 = \dfrac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}$.

---

### Nhóm E — EDA, Biểu đồ & Bẫy dữ liệu (30 bài — 11.7%)

#### Dạng 18: Nghịch lý Simpson, Histogram mật độ, Boxplot & Hàm Loss *(PS01–PS03, Midterm B7)*
- **Nghịch lý Simpson & Bẫy mẫu số (PS01 B1–B2, Midterm B7):** Hệ thống A tốt hơn B trong từng nhóm dễ/khó nhưng lại thua khi gộp do **biến nhiễu (tỷ lệ ca khó khác nhau)**. Luôn so sánh bằng **tỷ lệ**, không so sánh số đếm thô.
- **Histogram mật độ (PS03 B2–B4):** Chiều cao cột là **mật độ** $= \dfrac{\text{tỷ lệ}}{\text{độ rộng khoảng}}$ $\implies$ **diện tích cột = tỷ lệ (tần suất)**, không phải chiều cao!
- **Boxplot 1.5 IQR (PS02 B3):** $\text{IQR} = Q_3 - Q_1$; ngoại lai ngoài $[Q_1 - 1.5\,\text{IQR},\; Q_3 + 1.5\,\text{IQR}]$.
- **Mean vs Median theo hàm Loss (PS02 B4):** **Mean** tối thiểu hóa tổng bình phương sai số $L_2 = \sum (x_i - c)^2$; **Median** tối thiểu hóa tổng trị tuyệt đối $L_1 = \sum |x_i - c|$ (chống ngoại lai tốt hơn).
