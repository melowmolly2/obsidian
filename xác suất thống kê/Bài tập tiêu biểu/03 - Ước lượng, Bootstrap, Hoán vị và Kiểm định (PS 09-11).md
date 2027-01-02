---
tags:
  - xstk/bai-tap
  - xstk/suy-dien
---

# 03 — Ước lượng, Bootstrap, Hoán vị và Kiểm định (PS 09–11)

up:: [[Hệ thống bài tập tiêu biểu (PS 01-15) - Xác suất thống kê]] | Trước: [[Bài tập tiêu biểu/02 - Xác suất, Biến ngẫu nhiên và Định lý giới hạn (PS 05-07)]] | Tiếp theo: [[Bài tập tiêu biểu/04 - Suy luận nhân quả và Thiết kế thí nghiệm (PS 12-13)]]

> **Tỷ trọng:** **57/256 bài (22.3%)** — trụ cột số 1 của đề thi Cuối kỳ.

## Dạng 3.1: Khoảng tin cậy ($Z$, $t$, Tỷ lệ $p$) & Cỡ mẫu $n$ *(PS09 B1–B17)*
- **Công thức KTC $(1-\alpha)$:**
  - Trung bình (biết $\sigma$ — PS09 B5–B8): $\bar{x} \pm z_{\alpha/2}\dfrac{\sigma}{\sqrt{n}}$.
  - Trung bình (không biết $\sigma$ — PS09 B10–B12, B15–B16): $\bar{x} \pm t_{\alpha/2,\,n-1}\dfrac{s}{\sqrt{n}}$.
  - Tỷ lệ $p$ (PS09 B13–B14, B17): $\hat{p} \pm z_{\alpha/2}\sqrt{\dfrac{\hat{p}(1-\hat{p})}{n}}$.
- **Cỡ mẫu tối thiểu $n$ cho biên sai số $E$ (PS09 B2, B6–B8):**
  - Trung bình: $n \ge \left(\dfrac{z_{\alpha/2}\sigma}{E}\right)^2$ | Tỷ lệ (an toàn $\hat{p}=0.5$): $n \ge \left(\dfrac{z_{\alpha/2}}{E}\right)^2 \cdot 0.25$ *(luôn làm tròn lên)*.
- **Đọc ngược KTC (PS09 B9):** Cho $(L, U) \implies \bar{x} = \dfrac{L+U}{2}$, $E = \dfrac{U-L}{2}$.

## Dạng 3.2: Bootstrap & 3 Bẫy kinh điển *(PS10 B1–B4, B10–B12, B17)*
- **Cách làm:** Lấy mẫu lại **có hoàn lại** cỡ $n$ từ mẫu gốc, lặp $B$ lần $\to$ phân phối bootstrap cho $\text{SE}_{\text{boot}}$ và khoảng phân vị $[q_{\alpha/2},\; q_{1-\alpha/2}]$.
- **3 bẫy bắt buộc nhớ:**
  1. **Phép đo lặp (PS10 B11/B12):** 6 máy chủ, mỗi máy đo nhiều lần $\implies$ phải bootstrap theo **máy chủ (cluster)**, không lấy mẫu từng phép đo lẻ.
  2. **Selection bias (PS10 B17/B18):** Bootstrap **không** sửa được sai lệch chọn mẫu của dữ liệu gốc.
  3. **Diễn giải KTC 95% (PS10 B3):** Độ tin cậy 95% gắn với **quy trình tạo khoảng** khi lặp lại lấy mẫu, không phải xác suất để tham số cố định rơi vào 1 khoảng đã tính xong.

## Dạng 3.3: Kiểm định Hoán vị (Permutation Test) & $p$-value *(PS10 B5–B9, B13–B16)*
- **Bootstrap vs Hoán vị (PS10 B15/B16):**
  - **Bootstrap:** lấy mẫu **có hoàn lại** $\to$ ước lượng **SE / KTC**.
  - **Hoán vị:** giữ nguyên giá trị $Y$, **xáo trộn nhãn nhóm không hoàn lại** dưới $H_0$ $\to$ tính **$p$-value**.
- **Tính $p$-value chính xác ở thí nghiệm nhỏ (PS10 B8, B13–B14):**
  - Gán $n_A + n_B$ đơn vị vào 2 nhóm: tổng số cách $= \binom{n_A+n_B}{n_A}$.
  - Ghép cặp $m$ cặp (PS10 B14): mỗi cặp đổi dấu độc lập $\implies$ tổng số cách $= 2^m$.
- **Ý nghĩa thống kê vs Thực tiễn (PS10 B9–B10):** $p$-value nhỏ chỉ cho thấy kết quả khó xảy ra do ngẫu nhiên dưới $H_0$; không tự đồng nghĩa hiệu ứng lớn hay có ích về mặt kỹ thuật.

## Dạng 3.4: Kiểm định $t$ (1 mẫu, 2 mẫu, ghép cặp) & 2 Tỷ lệ *(PS11 B1–B10, B15)*
- **1 mẫu:** $t = \dfrac{\bar{x}-\mu_0}{s/\sqrt{n}}$ ($df = n-1$).
- **Ghép cặp (PS11 B7–B8):** Tính hiệu từng cặp $d_i = x_i - y_i$, làm kiểm định $t$ 1 mẫu trên $\bar{d}, s_d$ ($df = n-1$).
- **2 mẫu độc lập (PS11 B5–B6):** $t = \dfrac{\bar{x}_1 - \bar{x}_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}$.
- **2 tỷ lệ (PS11 B9–B10):** Tỷ lệ gộp $\hat{p} = \dfrac{x_1+x_2}{n_1+n_2}$, $z = \dfrac{\hat{p}_1-\hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})(1/n_1+1/n_2)}}$.

## Dạng 3.5: Kiểm định $\chi^2$ Độ phù hợp & Độc lập *(PS11 B11–B14)*
- **Thống kê:** $\chi^2 = \sum \dfrac{(O - E)^2}{E}$ (điều kiện $E \ge 5$).
  - **Độ phù hợp (GoF — PS11 B11–B12):** $E_i = n p_{i0}$, $df = k - 1$.
  - **Độc lập bảng $r \times c$ (PS11 B13–B14):** $E_{ij} = \dfrac{R_i \cdot C_j}{N}$, $df = (r-1)(c-1)$.
