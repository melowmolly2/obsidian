---
tags:
  - moc
  - probability-statistics
  - xstk
  - uet
course: UET.MAT1052 — Xác suất thống kê (VNU-UET)
reference: UC Berkeley STAT 20 (Bản dịch tiếng Việt) & OpenIntro Statistics
---

# MOC - Xác suất thống kê (Probability & Statistics)

> [!abstract] Tổng quan học phần `UET.MAT1052`
> Học phần **Xác suất thống kê** (VNU-UET, theo chương trình **STAT 20 — UC Berkeley** kết hợp thực hành **Python**) rèn luyện chuỗi tư duy dữ liệu hiện đại: **Câu hỏi nghiên cứu $\rightarrow$ Mô tả & Trực quan hóa dữ liệu $\rightarrow$ Mô hình Xác suất & Phân phối $\rightarrow$ Suy diễn thống kê (CI, Bootstrap, Kiểm định) $\rightarrow$ Suy luận Nhân quả & Thiết kế thí nghiệm $\rightarrow$ Dự đoán, Hồi quy & Phân loại**.

---

## 🗺️ Bản đồ liên kết kiến thức (Knowledge Graph)

```mermaid
flowchart TD
    C1["[[Chương 1 - Dữ liệu, Trực quan hóa và Tóm tắt thống kê]]\n(Tuần 01-03: Biến, DataFrame, EDA, Ngữ pháp đồ họa)"] --> C2["[[Chương 2 - Tương quan và Hồi quy tuyến tính mô tả]]\n(Tuần 04: Pearson r, OLS, Phần dư, Ngoại suy)"]
    C1 --> C3["[[Chương 3 - Nền tảng Xác suất và Định lý Bayes]]\n(Tuần 05: Tiên đề, Độc lập, Xác suất toàn phần, Bayes)"]
    C3 --> C4["[[Chương 4 - Biến ngẫu nhiên, Phân phối thông dụng và Định lý giới hạn]]\n(Tuần 06-07: PMF/PDF, Binom/Poisson/Normal, Chebyshev, CLT)"]

    C4 --> C5["[[Chương 5 - Phân phối mẫu, Ước lượng và Bootstrap]]\n(Tuần 09-10: Sampling Distribution, CI Z/t/p, Bootstrap)"]
    C5 --> C6["[[Chương 6 - Kiểm định giả thuyết thống kê]]\n(Tuần 10-11: p-value, Permutation, Z/t-test, Chi-square, Sai lầm I/II)"]

    C1 --> C7["[[Chương 7 - Quan hệ nhân quả và Thiết kế thí nghiệm]]\n(Tuần 12-13: Counterfactual, ATE/ATT, RCT, A/B Testing, Cohort/Case-Control)"]
    C6 --> C7

    C2 --> C8["[[Chương 8 - Đánh giá mô hình, Hồi quy đa biến và Phân loại]]\n(Tuần 14-15: Kiểm định beta, VIF, Overfitting, Logistic, Precision/Recall)"]
    C6 --> C8

    C1 -.-> PY["[[Cầu nối Python Thực hành (pandas - plotnine - scipy - statsmodels)]]"]
    C2 -.-> PY
    C5 -.-> PY
    C6 -.-> PY
    C8 -.-> PY

    C3 -.-> CHEAT["[[Sổ tay ôn thi - Xác suất thống kê]]"]
    C4 -.-> CHEAT
    C5 -.-> CHEAT
    C6 -.-> CHEAT
    C7 -.-> CHEAT
    C8 -.-> CHEAT
```

---

## 📚 Hệ thống ghi chú theo chương & Lộ trình 15 tuần

### Phần 1: Phân tích dữ liệu khám phá (EDA) & Mô tả (Tuần 00–04)
1. **[[Chương 1 - Dữ liệu, Trực quan hóa và Tóm tắt thống kê]]** *(Tuần 00–03 | `week00–03.pdf`, `problem_set_01–03`)*
   - 4 loại khẳng định (Tóm tắt, Tổng quát hóa, Nhân quả, Dự đoán), phân loại biến, cấu trúc khung dữ liệu.
   - Bảng liên hợp, phân phối biên vs có điều kiện, chọn đúng mẫu số; hình dạng/trung tâm/độ phân tán, biến đổi tuyến tính $Y = aX + b$.
   - Ngữ pháp đồ họa (`plotnine`), điều kiện hóa & các phép toán nhóm (`groupby`).
2. **[[Chương 2 - Tương quan và Hồi quy tuyến tính mô tả]]** *(Tuần 04 | `week04.pdf`, `problem_set_04`)*
   - Biểu đồ phân tán, hệ số tương quan $r$, đường hồi quy $\hat{y} = b_0 + b_1 x$ ($b_1 = r\frac{s_y}{s_x}$).
   - Phần dư $e_i = y_i - \hat{y}_i$, hai điều kiện chuẩn, chẩn đoán biểu đồ phần dư, điểm ảnh hưởng & bẫy ngoại suy.

### Phần 2: Lý thuyết Xác suất, Biến ngẫu nhiên & Định lý giới hạn (Tuần 05–07)
3. **[[Chương 3 - Nền tảng Xác suất và Định lý Bayes]]** *(Tuần 05 | `week05.pdf`, `problem_set_05`)*
   - Không gian mẫu $\Omega$, tiên đề xác suất, quy tắc cộng/nhân, xác suất có điều kiện, độc lập vs xung khắc.
   - Công thức xác suất toàn phần & Định lý Bayes (nghịch lý De Méré, vụ án Sally Clark).
4. **[[Chương 4 - Biến ngẫu nhiên, Phân phối thông dụng và Định lý giới hạn]]** *(Tuần 06–07 | `week06–07.pdf`, `problem_set_06–07`)*
   - BNN rời rạc & liên tục (PMF, PDF, CDF), Kỳ vọng $E(X)$, Phương sai $\operatorname{Var}(X)$ và các tính chất tuyến tính.
   - Phân phối rời rạc: Đều, Bernoulli, Nhị thức, Siêu bội, Poisson. Phân phối liên tục: Đều, Chuẩn $\mathcal{N}(\mu,\sigma^2)$.
   - Bất đẳng thức Chebyshev, Luật số lớn yếu (WLLN) và **Định lý giới hạn trung tâm (CLT)**.

### Phần 3: Thống kê suy diễn, Bootstrap & Kiểm định giả thuyết (Tuần 09–11)
5. **[[Chương 5 - Phân phối mẫu, Ước lượng và Bootstrap]]** *(Tuần 09–10 | `week09–10.pdf`, `problem_set_09–10`)*
   - Tổng thể vs Mẫu, phân phối mẫu của $\bar{X}$ và $\hat{p}$, các tính chất ước lượng điểm.
   - Khoảng tin cậy (CI) $Z$, $t$ cho $\mu$ và CI cho tỷ lệ $p$, công thức chọn cỡ mẫu $n$.
   - Phương pháp **Bootstrap** (percentile CI, SE CI) và giới hạn áp dụng.
6. **[[Chương 6 - Kiểm định giả thuyết thống kê]]** *(Tuần 10–11 | `week10–11.pdf`, `problem_set_10–11`)*
   - Khung kiểm định giả thuyết ($H_0, H_A$, p-value), kiểm định hoán vị (Permutation Test).
   - Kiểm định $Z$ và $t$ cho 1 trung bình, 2 trung bình (độc lập Welch/Pooled & ghép cặp), kiểm định 1 và 2 tỷ lệ.
   - Kiểm định $\chi^2$ (độ phù hợp & tính độc lập), Sai lầm loại I ($\alpha$), loại II ($\beta$) và Lực kiểm định.

### Phần 4: Suy luận nhân quả, Thiết kế thí nghiệm & Mô hình dự đoán (Tuần 12–15)
7. **[[Chương 7 - Quan hệ nhân quả và Thiết kế thí nghiệm]]** *(Tuần 12–13 | `week12–13.pdf`, `problem_set_12–13`)*
   - Kết quả tiềm năng (Counterfactual), ATE, ATT, ATC và 3 giả định nhân quả (SUTVA, Ignorability, Positivity).
   - Hiệu lực nội tại vs khái quát, **RCT**, ngẫu nhiên hóa theo khối, **A/B Testing**, nghiên cứu Thuần tập ($RR, RD$) & Bệnh–chứng ($OR$).
8. **[[Chương 8 - Đánh giá mô hình, Hồi quy đa biến và Phân loại]]** *(Tuần 14–15 | `week14–15.pdf`, `problem_set_14–15`)*
   - Kiểm định $\beta_1 = 0$, $R^2$, $R^2_{\text{adj}}$, $RSE$, điều kiện LINE, hồi quy đa biến, đa cộng tuyến (**VIF**) và biến tương tác.
   - Dự đoán ngoài mẫu, **Quá khớp (Overfitting)**, Train/Validation/Test, RMSE.
   - Hồi quy **Logistic** ($\hat{p}$, log-odds $e^{b_j}$), Ma trận nhầm lẫn, Accuracy, Precision, Recall, $F_1$-score.

---

## 🧠 Sổ tay ôn thi, Bài tập & Thực hành Python

- **[[Bài tập tiêu biểu - Xác suất thống kê]]** — 14 bài tập tự luận tiêu biểu phủ trọn 8 chương (kèm đáp án gấp gọn để tự luyện và rà bẫy thi `UET.MAT1052`).
- **[[Sổ tay ôn thi - Xác suất thống kê]]** — Bảng tra cứu tất cả phân phối, cây quyết định chọn kiểm định & khoảng tin cậy, giá trị tới hạn thường gặp và Top bẫy thi kinh điển.
- **[[Cầu nối Python Thực hành (pandas - plotnine - scipy - statsmodels)]]** — Tổng hợp cú pháp chuẩn trong bài tập thực hành (`pandas`, `plotnine`, `scipy.stats`, `statsmodels`, bootstrap/permutation).

---

## 🎯 Lộ trình ôn tập & Checklist tiến độ

| Giai đoạn | Phạm vi tuần | Ghi chú trọng tâm | Tiến độ |
|---|---|---|---|
| **Giai đoạn 1: Giữa kỳ (Midterm)** | Tuần 01–07 (`Midterm_Review.pdf`) | [[Chương 1 - Dữ liệu, Trực quan hóa và Tóm tắt thống kê]], [[Chương 2 - Tương quan và Hồi quy tuyến tính mô tả]], [[Chương 3 - Nền tảng Xác suất và Định lý Bayes]], [[Chương 4 - Biến ngẫu nhiên, Phân phối thông dụng và Định lý giới hạn]] | - [ ] Hoàn thành |
| **Giai đoạn 2: Suy diễn & Kiểm định** | Tuần 09–11 | [[Chương 5 - Phân phối mẫu, Ước lượng và Bootstrap]], [[Chương 6 - Kiểm định giả thuyết thống kê]] | - [ ] Hoàn thành |
| **Giai đoạn 3: Nhân quả, Dự đoán & Tổng ôn** | Tuần 12–15 | [[Chương 7 - Quan hệ nhân quả và Thiết kế thí nghiệm]], [[Chương 8 - Đánh giá mô hình, Hồi quy đa biến và Phân loại]], [[Sổ tay ôn thi - Xác suất thống kê]], [[Cầu nối Python Thực hành (pandas - plotnine - scipy - statsmodels)]] | - [ ] Hoàn thành |
