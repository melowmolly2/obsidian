---
tags:
  - xstk/bai-tap
  - xstk/xac-suat
---

# 02 — Xác suất, Biến ngẫu nhiên và Định lý giới hạn (PS 05–07)

up:: [[Hệ thống bài tập tiêu biểu (PS 01-15) - Xác suất thống kê]] | Trước: [[Bài tập tiêu biểu/01 - EDA, Biểu đồ và Bẫy dữ liệu (PS 01-03)]] | Tiếp theo: [[Bài tập tiêu biểu/03 - Ước lượng, Bootstrap, Hoán vị và Kiểm định (PS 09-11)]]

> **Tỷ trọng:** **84/256 bài (32.8% — nhiều nhất toàn khóa)**; chiếm **8/11 bài** trong `Midterm_Review.pdf`.

## Dạng 2.1: Quy tắc xác suất, Độc lập vs Xung khắc & Điều kiện *(PS05 B1–B20)*
- **Quy tắc cộng:** $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ (mở rộng 3 biến cố bằng nguyên lý bù trừ — PS05 B8).
- **Độc lập vs Xung khắc (PS05 B5, B17):**
  - Độc lập $\iff P(A \cap B) = P(A)P(B)$; Xung khắc $\iff P(A \cap B) = 0$.
  - Hai biến cố có $P(A)>0, P(B)>0$ **không thể** vừa độc lập vừa xung khắc.
- **Hệ thống độc lập & Phần bù (PS05 B4, B18–B19):** "Ít nhất 1 trong $n$ thành phần hoạt động" $= 1 - (1 - p)^n$.

## Dạng 2.2: Xác suất toàn phần & Định lý Bayes *(PS05 B21–B26; Midterm B1, B9)*
- **Bài mẫu kinh điển:** Chuyển 1 bi từ Hộp I (6 đỏ, 4 xanh) sang Hộp II (7 đỏ, 3 xanh) rồi rút 1 bi từ Hộp II (PS05 B21 / Midterm B1); 3 đồng xu (2 mặt ngửa, cân đối, 75% ngửa — PS05 B24); tín hiệu từ 3 vùng A, B, C (Midterm B9).
- **Công thức:**
  $$P(A) = \sum_{i=1}^k P(H_i)P(A \mid H_i), \qquad P(H_j \mid A) = \frac{P(H_j)P(A \mid H_j)}{P(A)}$$

## Dạng 2.3: PMF/CDF rời rạc & 4 Phân phối rời rạc *(PS06 B1–B22; Midterm B2, B3)*
- **CDF rời rạc (PS06 B7–B8):** $P(X = x_i) = F(x_i) - F(x_{i-1})$; kiểm tra PMF hợp lệ (như Định luật Benford — PS06 B21 / Midterm B3): $p_i \ge 0$ và $\sum p_i = 1$.
- **Bảng nhận diện 4 phân phối rời rạc:**

| Phân phối | Dấu hiệu nhận biết | Công thức $P(X=k)$ | $E(X)$ / $\text{Var}(X)$ |
| :--- | :--- | :--- | :--- |
| **Nhị thức** $\text{Bin}(n,p)$ | $n$ phép thử độc lập, có hoàn lại (PS06 B11–B15) | $\binom{n}{k}p^k(1-p)^{n-k}$ | $np$ / $np(1-p)$ |
| **Siêu bội** $\text{Hyp}(N,K,n)$ | Rút $n$ vật **không hoàn lại** (PS06 B17–B20, Midterm B2) | $\dfrac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$ | $n\frac{K}{N}$ |
| **Hình học** $\text{Geom}(p)$ | Số lần thử đến thành công đầu (PS06 B16) | $(1-p)^{k-1}p$ | $1/p$ / $(1-p)/p^2$ |
| **Poisson** $\text{Pois}(\lambda)$ | Số sự kiện trong khoảng thời gian (PS06 B19, B22) | $e^{-\lambda}\dfrac{\lambda^k}{k!}$ | $\lambda$ / $\lambda$ |

## Dạng 2.4: Kỳ vọng, Phương sai & Biến đổi tuyến tính *(PS07 B1–B12; Midterm B4)*
- **Biến đổi tuyến tính (PS07 B5 — °C sang °F):** $E(aX+b) = aE(X)+b$; $\text{Var}(aX+b) = a^2\text{Var}(X)$; $\text{SD}(aX+b) = |a|\text{SD}(X)$.
- **Tổng & Trung bình mẫu i.i.d. (PS07 B10, B12):** $E(\bar{X}) = \mu$, $\text{Var}(\bar{X}) = \dfrac{\sigma^2}{n}$, $\text{SD}(\bar{X}) = \dfrac{\sigma}{\sqrt{n}}$.
- **Quyết định theo kỳ vọng (PS07 B8 / Midterm B4):** So sánh số tiền chắc chắn nhận (16 triệu) với $E(\text{tiền thưởng})$ nếu chơi tiếp.

## Dạng 2.5: PDF/CDF liên tục, Chuẩn, Mũ, Chebyshev & CLT *(PS07 B13–B27; Midterm B5, B6, B10, B11)*
- **PDF/CDF liên tục (PS07 B17–B20, Midterm B5):** Tìm $c$ từ $\int f(x)\,dx = 1$; $F(x) = \int_{-\infty}^x f(t)\,dt$; $P(a < X < b) = F(b) - F(a)$; $\text{Var}(X) = E(X^2) - [E(X)]^2$.
- **Phân phối Mũ $\text{Exp}(\lambda)$ (PS07 B24–B26):** $f(x)=\lambda e^{-\lambda x}$, $E(X) = 1/\lambda$, **tính không nhớ:** $P(X > s+t \mid X > s) = P(X > t)$.
- **Phân phối Chuẩn & CLT (PS07 B22–B23, B27; Midterm B6, B10, B11):**
  - Chuẩn hóa: $Z = \dfrac{X-\mu}{\sigma}$; với trung bình mẫu lớn: $Z = \dfrac{\bar{X}-\mu}{\sigma/\sqrt{n}} \approx \mathcal{N}(0,1)$.
- **Bất đẳng thức Chebyshev (PS07 B13–B16):** $P(|X-\mu| \ge \varepsilon) \le \dfrac{\text{Var}(X)}{\varepsilon^2}$ (dùng tìm cỡ mẫu tối thiểu $n$ khi không biết phân phối của $X$).
