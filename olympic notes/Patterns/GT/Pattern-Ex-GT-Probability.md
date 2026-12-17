---
title: "[Pattern-Ex] Xác Suất & Thống Kê Trong Giải Tích - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/xac-suat
aliases:
  - "[Pattern-Ex] Xác suất trong giải tích"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Probability]]"
  - "[[Pattern-GT-Measure-Lebesgue]]"
  - "[[Pattern-GT-Measure-Convergence]]"
---

# 🎯 XÁC SUẤT & THỐNG KÊ TRONG GIẢI TÍCH - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài CLT / LLN / Martingale / Phương pháp xác suất trong giải tích trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | Kỷ yếu 2023 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=24\|OTSV2023_Ky_yeu.pdf]] | 24 | ⭐⭐⭐ | | | Ứng dụng CLT tính giới hạn xác suất |
| 2 | Kỷ yếu 2022 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=28\|OTSV2022_Ky_yeu.pdf]] | 28 | ⭐⭐⭐ | | | Martingale và Định lý dừng Doob |
| 3 | Kỷ yếu 2019 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=18\|OTSV2019_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Kỳ vọng có điều kiện $E[X \mid X + Y]$ |
| 4 | Kỷ yếu 2018 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=14\|OTSV2018_Ky_yeu.pdf]] | 14 | ⭐⭐ | | | Luật Số Lớn tính giới hạn tích phân đa biến |
| 5 | `Tai Lieu Giai Tich.pdf` | Bất đẳng thức Chebyshev và luật số lớn yếu | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=110\|Tai Lieu Giai Tich.pdf]] | 110 | ⭐⭐ | | | Đánh giá xác suất độ lệch |
| 6 | Tuyển tập OLP | Giới hạn tiệm cận của giá trị cực đại $\frac{\max X_i}{\ln n} \to 1$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Phân phối cực trị Gumbel |
| 7 | Tuyển tập OLP | Tính $\lim_{n \to \infty} e^{-n} \sum_{k=0}^n \frac{n^k}{k!} = \frac{1}{2}$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | CLT cho chuỗi Poisson |
| 8 | Tuyển tập OLP | Quá trình ngẫu nhiên và thời gian dừng phá sản | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Bước ngẫu nhiên đối xứng |
| 9 | Tuyển tập OLP | Hàm đặc trưng và phân phối chuẩn $\mathcal{N}(\mu, \sigma^2)$ | Tuyển chọn OLP | - | ⭐⭐ | | | $\phi(t) = e^{i\mu t - \sigma^2 t^2/2}$ |
| 10 | Chuyên sâu | Định lý Hội tụ Martingale Doob và ứng dụng | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | Hội tụ $L^1$ và hầu chắc chắn |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Ứng dụng CLT Tính Giới Hạn Xác Suất (Kỷ yếu 2023 GT Bảng A C3)
**Đề bài**: Cho $\{X_n\}_{n=1}^\infty$ là dãy các biến ngẫu nhiên độc lập cùng phân phối có $E[X_1] = 0$ và $\operatorname{Var}(X_1) = 1$. Đặt $S_n = \sum_{i=1}^n X_i$. Tính giới hạn:
$$ L = \lim_{n \to \infty} P(S_n \le \sqrt{n}) $$

> [!hint]- Hướng dẫn
> 1. Chuẩn hóa biến ngẫu nhiên tổng:
>    Vì $E[S_n] = 0$ và $\operatorname{Var}(S_n) = n \cdot 1 = n$, độ lệch chuẩn là $\sigma_{S_n} = \sqrt{n}$.
>    Biến ngẫu nhiên chuẩn hóa là:
>    $$ Z_n = \frac{S_n - 0}{\sqrt{n}} = \frac{S_n}{\sqrt{n}} $$
> 2. Biến đổi biến cố:
>    $$ P(S_n \le \sqrt{n}) = P\left( \frac{S_n}{\sqrt{n}} \le 1 \right) = P(Z_n \le 1) $$
> 3. Áp dụng **Định lý Giới Hạn Trung Tâm (CLT)**:
>    $$ Z_n \xrightarrow{d} Z \sim \mathcal{N}(0, 1) $$
> 4. Giới hạn xác suất là giá trị hàm phân phối tích lũy chuẩn tại 1:
>    $$ L = \lim_{n \to \infty} P(Z_n \le 1) = \Phi(1) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^1 e^{-t^2/2} dt \approx 0.8413 $$
>
---

### Bài 2: Martingale và Định Lý Dừng Doob (Kỷ yếu 2022 GT Bảng B C3)
**Đề bài**: Cho $\{M_n\}_{n=0}^\infty$ là một Martingale đối với lọc $(\mathcal{F}_n)$ và $\tau$ là một thời điểm dừng bị chặn hầu chắc chắn bởi số nguyên dương $N$ ($P(\tau \le N) = 1$). Chứng minh rằng $E[M_\tau] = E[M_0]$.

> [!hint]- Hướng dẫn
> 1. Biểu diễn $M_\tau$ dưới dạng tổng phân tích theo các biến cố dừng:
>    $$ M_\tau = \sum_{k=0}^N M_k \mathbf{1}_{\{\tau = k\}} $$
> 2. Hoặc biểu diễn qua dãy sai phân $\Delta M_k = M_k - M_{k-1}$:
>    $$ M_\tau = M_0 + \sum_{k=1}^N (M_k - M_{k-1}) \mathbf{1}_{\{\tau \ge k\}} $$
> 3. Chú ý rằng biến cố $\{\tau \ge k\} = (\{\tau \le k - 1\})^c$ hoàn toàn đo được đối với $\sigma$-đại số $\mathcal{F}_{k-1}$.
> 4. Lấy kỳ vọng hai vế và dùng tính chất tháp:
>    $$ E[(M_k - M_{k-1}) \mathbf{1}_{\{\tau \ge k\}}] = E\left[ E\left[ (M_k - M_{k-1})\mathbf{1}_{\{\tau \ge k\}} \;\middle|\; \mathcal{F}_{k-1} \right] \right] $$
>    $$ = E\left[ \mathbf{1}_{\{\tau \ge k\}} E[M_k - M_{k-1} \mid \mathcal{F}_{k-1}] \right] $$
> 5. Theo định nghĩa của Martingale: $E[M_k - M_{k-1} \mid \mathcal{F}_{k-1}] = 0$.
>    Do đó kỳ vọng của mỗi số hạng sai phân đều bằng 0:
>    $$ E[(M_k - M_{k-1})\mathbf{1}_{\{\tau \ge k\}}] = 0 \quad (\forall k = 1, \dots, N) $$
> 6. **Kết luận**:
>    $$ E[M_\tau] = E[M_0] + \sum_{k=1}^N 0 = E[M_0] $$
>
---

### Bài 3: Kỳ Vọng Có Điều Kiện $E[X \mid X + Y]$ (Kỷ yếu 2019 GT Bảng A C3)
**Đề bài**: Cho $X$ và $Y$ là hai biến ngẫu nhiên độc lập cùng phân phối có kỳ vọng hữu hạn $E[X] = E[Y]$. Tính kỳ vọng có điều kiện $E[X \mid X + Y]$.

> [!hint]- Hướng dẫn
> 1. Do tính chất đối xứng của hai biến ngẫu nhiên độc lập cùng phân phối $X$ và $Y$:
>    Biến ngẫu nhiên $E[X \mid X + Y]$ và $E[Y \mid X + Y]$ có cùng phân phối và đồng nhất hầu chắc chắn:
>    $$ E[X \mid X + Y] = E[Y \mid X + Y] \quad a.s. $$
> 2. Mặt khác, do tính tuyến tính của kỳ vọng có điều kiện:
>    $$ E[X \mid X + Y] + E[Y \mid X + Y] = E[X + Y \mid X + Y] $$
> 3. Vì $X + Y$ đo được đối với chính $\sigma$-đại số $\sigma(X + Y)$, ta có:
>    $$ E[X + Y \mid X + Y] = X + Y \quad a.s. $$
> 4. Do đó:
>    $$ 2 E[X \mid X + Y] = X + Y \implies E[X \mid X + Y] = \frac{X + Y}{2} \quad a.s. $$
> 5. **Kết luận**: $E[X \mid X + Y] = \frac{X + Y}{2}$.
>
---

### Bài 4: Luật Số Lớn Tính Giới Hạn Tích Phân Đa Biến (Kỷ yếu 2018 GT Bảng B C2)
**Đề bài**: Tính giới hạn:
$$ I = \lim_{n \to \infty} \int_0^1 \int_0^1 \dots \int_0^1 \frac{x_1^2 + x_2^2 + \dots + x_n^2}{x_1 + x_2 + \dots + x_n} dx_1 dx_2 \dots dx_n $$

> [!hint]- Hướng dẫn
> 1. Gọi $X_1, X_2, \dots, X_n$ là các biến ngẫu nhiên i.i.d. tuân theo phân phối đều trên $[0, 1]$ ($X_i \sim \mathcal{U}(0, 1)$).
> 2. Biểu thức tích phân chính là kỳ vọng:
>    $$ I_n = E\left[ \frac{\sum_{i=1}^n X_i^2}{\sum_{i=1}^n X_i} \right] = E\left[ \frac{\frac{1}{n}\sum_{i=1}^n X_i^2}{\frac{1}{n}\sum_{i=1}^n X_i} \right] $$
> 3. Tính các kỳ vọng thành phần:
>    $$ E[X_1] = \int_0^1 x dx = \frac{1}{2} $$
>    $$ E[X_1^2] = \int_0^1 x^2 dx = \frac{1}{3} $$
> 4. Theo **Luật Mạnh Số Lớn**:
>    $$ \frac{1}{n}\sum_{i=1}^n X_i \xrightarrow{a.s.} E[X_1] = \frac{1}{2} $$
>    $$ \frac{1}{n}\sum_{i=1}^n X_i^2 \xrightarrow{a.s.} E[X_1^2] = \frac{1}{3} $$
> 5. Do đó, tỉ số hội tụ hầu chắc chắn:
>    $$ \frac{\frac{1}{n}\sum X_i^2}{\frac{1}{n}\sum X_i} \xrightarrow{a.s.} \frac{1/3}{1/2} = \frac{2}{3} $$
> 6. Áp dụng Định lý Hội tụ Bị chặn Lebesgue (do tỉ số luôn bị chặn trên $[0, 1]$ vì $\sum X_i^2 \le \sum X_i$ với $X_i \in [0, 1]$):
>    $$ I = \lim_{n \to \infty} I_n = \frac{2}{3} $$
>
---

### Bài 7: CLT cho Chuỗi Poisson (Tuyển tập OLP)
**Đề bài**: Tính giới hạn:
$$ L = \lim_{n \to \infty} e^{-n} \sum_{k=0}^n \frac{n^k}{k!} $$

> [!hint]- Hướng dẫn
> 1. Xét $Y_n \sim \operatorname{Poisson}(n)$. Ta có:
>    $$ P(Y_n \le n) = e^{-n} \sum_{k=0}^n \frac{n^k}{k!} $$
> 2. Biểu diễn $Y_n = \sum_{i=1}^n X_i$ với $X_i \sim \operatorname{Poisson}(1)$ i.i.d.
>    Khi đó $E[X_1] = 1$ và $\operatorname{Var}(X_1) = 1$.
> 3. Theo CLT:
>    $$ \frac{Y_n - n}{\sqrt{n}} \xrightarrow{d} \mathcal{N}(0, 1) $$
> 4. Do đó:
>    $$ L = \lim_{n \to \infty} P(Y_n \le n) = \lim_{n \to \infty} P\left( \frac{Y_n - n}{\sqrt{n}} \le 0 \right) = \Phi(0) = \frac{1}{2} $$
>
---

### Bài 8: Bước Ngẫu Nhiên và Thời Gian Dừng Phá Sản (Tuyển tập OLP)
**Đề bài**: Cho bước ngẫu nhiên đối xứng $S_n = \sum_{i=1}^n X_i$ với $P(X_i = 1) = P(X_i = -1) = 1/2$ và $S_0 = 0$. Cho $a, b \in \mathbb{N}^*$. Đặt thời điểm dừng:
$$ \tau = \inf\{n \ge 0 \mid S_n = a \text{ hoặc } S_n = -b\} $$
1. Tính xác suất $P(S_\tau = a)$.
2. Tính kỳ vọng thời gian dừng $E[\tau]$.

> [!hint]- Hướng dẫn
> 1. Dãy $S_n$ là Martingale. Dùng Doob's OST cho $S_n$:
>    $$ E[S_\tau] = S_0 = 0 \iff a \cdot P(S_\tau = a) + (-b) \cdot P(S_\tau = -b) = 0 $$
>    Đặt $p = P(S_\tau = a)$, vì $P(S_\tau = -b) = 1 - p$:
>    $$ a p - b(1 - p) = 0 \implies (a + b)p = b \implies p = \frac{b}{a + b} $$
> 2. Dãy $M_n = S_n^2 - n$ là Martingale. Dùng Doob's OST cho $M_n$:
>    $$ E[S_\tau^2 - \tau] = S_0^2 - 0 = 0 \implies E[\tau] = E[S_\tau^2] $$
> 3. Tính $E[S_\tau^2]$:
>    $$ E[S_\tau^2] = a^2 P(S_\tau = a) + (-b)^2 P(S_\tau = -b) = a^2 \left( \frac{b}{a + b} \right) + b^2 \left( \frac{a}{a + b} \right) = \frac{ab(a + b)}{a + b} = ab $$
> 4. **Kết luận**: $P(S_\tau = a) = \frac{b}{a + b}$ và $E[\tau] = ab$.
>
---

### Bài 9: Hàm Đặc Trưng của Phân Phối Chuẩn (Tuyển tập OLP)
**Đề bài**: Cho $X \sim \mathcal{N}(0, 1)$. Chứng minh rằng hàm đặc trưng của $X$ là $\phi_X(t) = e^{-t^2/2}$.

> [!hint]- Hướng dẫn
> 1. Theo định nghĩa hàm đặc trưng:
>    $$ \phi_X(t) = E[e^{itX}] = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} e^{itx} e^{-x^2/2} dx $$
> 2. Đạo hàm theo tham số $t$ dưới dấu tích phân (hợp lệ do tính khả tích đều):
>    $$ \phi_X'(t) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} (ix) e^{itx - x^2/2} dx $$
> 3. Tích phân từng phần với $u = e^{itx} \implies du = i t e^{itx} dx$ và $dv = x e^{-x^2/2} dx \implies v = -e^{-x^2/2}$:
>    $$ \phi_X'(t) = \frac{i}{\sqrt{2\pi}} \left[ \left. -e^{itx} e^{-x^2/2} \right|_{-\infty}^{+\infty} - \int_{-\infty}^{+\infty} (-e^{-x^2/2})(i t e^{itx}) dx \right] $$
>    $$ = \frac{i}{\sqrt{2\pi}} \left[ 0 + it \int_{-\infty}^{+\infty} e^{itx - x^2/2} dx \right] = -t \cdot \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} e^{itx - x^2/2} dx = -t \phi_X(t) $$
> 4. Giải phương trình vi phân:
>    $$ \frac{\phi_X'(t)}{\phi_X(t)} = -t \implies \ln \phi_X(t) = -\frac{t^2}{2} + C \implies \phi_X(t) = C e^{-t^2/2} $$
> 5. Tại $t = 0$: $\phi_X(0) = E[e^0] = 1 \implies C = 1$.
> 6. **Kết luận**: $\phi_X(t) = e^{-t^2/2}$.
>
---

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Giới hạn tích phân nhiều biến** | Luật Mạnh Số Lớn | Nhận dạng hàm dạng $f\left(\frac{x_1+\dots+x_n}{n}\right)$ với $X_i \sim \mathcal{U}(0, 1)$ |
| **Giới hạn tổng tổ hợp/chuỗi** | CLT Lindeberg-Lévy | Chuẩn hóa $\frac{S_n - n\mu}{\sigma\sqrt{n}}$ rồi đưa về phân phối Gauss $\Phi(x)$ |
| **Bài toán cờ bạc dừng** | Martingale & Doob's OST | Thiết lập hai martingale $S_n$ và $S_n^2 - n$ |
| **Kỳ vọng có điều kiện** | Tính chất tháp & Đối xứng | Khai thác tính bình đẳng $E[X \mid X+Y] = E[Y \mid X+Y]$ |
| **Đánh giá xác suất đuôi** | BĐT Markov & Chebyshev | Dùng $P(\vert X - \mu\vert \ge \epsilon) \le \frac{\sigma^2}{\epsilon^2}$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 7 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Áp dụng CLT khi biến ngẫu nhiên không có phương sai hữu hạn | Quên kiểm tra $\operatorname{Var}(X) < \infty$ | CLT chỉ áp dụng khi $\sigma^2 < \infty$ (phân phối Cauchy không áp dụng được) |
| 2 | Áp dụng Định lý Dừng Doob mà không kiểm tra tính bị chặn | Nhầm tưởng OST luôn đúng | Phải kiểm tra $P(\tau \le N) = 1$ hoặc $\vert M_n\vert$ bị chặn đều |
| 3 | Nhầm thứ tự điều kiện trong tính chất tháp | Viết ngược $E[E[X \mid \mathcal{H}] \mid \mathcal{G}]$ | Quy tắc: "Đại số nhỏ hơn luôn chiến thắng": $E[E[X \mid \mathcal{G}] \mid \mathcal{H}] = E[X \mid \mathcal{H}]$ với $\mathcal{H} \subset \mathcal{G}$ |
| 4 | Đánh giá xác suất đuôi bằng Chebyshev quá lỏng | Không chuyển sang hàm mũ | Dùng kỹ thuật Chernơff / Hoeffding $E[e^{\lambda X}]$ để thu được chặn mũ $\vert\exp(-\epsilon^2)\vert$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $\{X_n\}_{n=1}^\infty$ là dãy các biến ngẫu nhiên độc lập có cùng phân phối Poisson với tham số $\lambda = 1$.
> Chứng minh rằng:
> $$ \lim_{n \to \infty} P\left( n - \sqrt{n} \le \sum_{k=1}^n X_k \le n + \sqrt{n} \right) = \frac{1}{\sqrt{2\pi}} \int_{-1}^1 e^{-t^2/2} dt $$
> 
> **Lời giải**:
> 1. **Khảo sát đặc trưng của các biến ngẫu nhiên thành phần**:
>    - Với mỗi $k \ge 1$, biến ngẫu nhiên $X_k \sim \operatorname{Poisson}(1)$ có:
>      $$ \mu = E[X_k] = 1, \qquad \sigma^2 = \operatorname{Var}(X_k) = 1 $$
>    - Độ lệch chuẩn là $\sigma = \sqrt{1} = 1$.
> 
> 2. **Chuẩn hóa tổng ngẫu nhiên**:
>    - Đặt $S_n = \sum_{k=1}^n X_k$. Khi đó $E[S_n] = n$ và $\operatorname{Var}(S_n) = n$.
>    - Xét biến ngẫu nhiên chuẩn hóa:
>      $$ Z_n = \frac{S_n - E[S_n]}{\sqrt{\operatorname{Var}(S_n)}} = \frac{S_n - n}{\sqrt{n}} $$
> 
> 3. **Biến đổi biến cố xác suất**:
>    - Bất đẳng thức kép trong biến cố:
>      $$ n - \sqrt{n} \le S_n \le n + \sqrt{n} $$
>    - Trừ $n$ cho cả ba vế:
>      $$ -\sqrt{n} \le S_n - n \le \sqrt{n} $$
>    - Chia cả ba vế cho $\sqrt{n} > 0$:
>      $$ -1 \le \frac{S_n - n}{\sqrt{n}} \le 1 \iff -1 \le Z_n \le 1 $$
>    - Do đó:
>      $$ P\left( n - \sqrt{n} \le S_n \le n + \sqrt{n} \right) = P(-1 \le Z_n \le 1) = F_{Z_n}(1) - F_{Z_n}(-1^-) $$
> 
> 4. **Áp dụng Định lý Giới Hạn Trung Tâm (CLT)**:
>    - Vì dãy $\{X_n\}$ là i.i.d. có kỳ vọng hữu hạn và phương sai hữu hạn khác 0, theo **Định lý Giới Hạn Trung Tâm Lindeberg-Lévy**:
>      $$ Z_n \xrightarrow{d} Z \sim \mathcal{N}(0, 1) \quad (n \to \infty) $$
>    - Hàm phân phối tích lũy của phân phối chuẩn tắc $\Phi(x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^x e^{-t^2/2} dt$ liên tục trên toàn bộ $\mathbb{R}$.
>    - Do đó, tính hội tụ theo phân phối đảm bảo:
>      $$ \lim_{n \to \infty} P(-1 \le Z_n \le 1) = \Phi(1) - \Phi(-1) = \frac{1}{\sqrt{2\pi}} \int_{-1}^1 e^{-t^2/2} dt $$
> 
> **Kết luận**: Giới hạn xác suất cần tìm là $\frac{1}{\sqrt{2\pi}} \int_{-1}^1 e^{-t^2/2} dt \approx 0.6827$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Probability]]
- **Chuyên đề Độ đo & Lebesgue**: [[Pattern-GT-Measure-Lebesgue]]
- **Chuyên đề Hội tụ trong Độ đo**: [[Pattern-GT-Measure-Convergence]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]
