---
title: "[Pattern] Bất Đẳng Thức Tích Phân - Cauchy-Schwarz, Hölder, Minkowski, Chebyshev & Wirtinger"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern] Bất đẳng thức tích phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Integral-Inequalities]]"
  - "[[Pattern-GT-Convex-Jensen]]"
  - "[[Pattern-GT-Improper-Integral]]"
priority: core
study_status: todo
---

# 📐 BẤT ĐẲNG THỨC TÍCH PHÂN (INTEGRAL INEQUALITIES) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống bất đẳng thức giải tích tích phân trong không gian hàm $L^p$: Bất đẳng thức Cauchy-Schwarz tích phân, Bất đẳng thức tổng quát Hölder ($1/p + 1/q = 1$) và Minkowski dạng chuẩn, Bất đẳng thức đơn điệu Chebyshev tích phân, Bất đẳng thức đạo hàm Wirtinger và Poincaré ước lượng hằng số tối ưu, Bất đẳng thức Hardy cho tích phân trung bình lũy thừa, Bất đẳng thức tích phân kép Hilbert với hằng số $\pi$, Bất đẳng thức Carlson, và Bất đẳng thức Jensen tích phân xác suất. Pattern **trọng điểm bậc nhất trong kỳ thi OLP Sinh viên Giải tích** (Kỷ yếu 2023, 2022, 2019, GT 2026 Tuần 4-5).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Bất đẳng thức tích phân (Integral inequality), Cauchy-Schwarz tích phân, Hölder tích phân ($\|fg\|_1 \le \|f\|_p \|g\|_q$), số mũ liên hợp ($1/p + 1/q = 1$), Minkowski ($\|f + g\|_p \le \|f\|_p + \|g\|_p$), Chebyshev tích phân (hàm đồng biến cùng chiều), Wirtinger ($\int_0^1 f^2 \le \frac{1}{\pi^2} \int_0^1 (f')^2$), Poincaré, Hardy ($\int_0^\infty (\frac{1}{x}\int_0^x f)^p \le (\frac{p}{p-1})^p \int_0^\infty f^p$), Hilbert ($\iint \frac{f(x)g(y)}{x+y} dx dy \le \pi \|f\|_2 \|g\|_2$), Carlson ($\int |f| \le \sqrt{\pi} \|f\|_2^{1/2} \|x f\|_2^{1/2}$).
- **Dạng toán OLP thường gặp**:
  - Đánh giá tích phân của tích hai hàm số $(\int_a^b f(x)g(x) dx)^2 \le \int_a^b f^2 dx \int_a^b g^2 dx$, tìm dấu đẳng thức (tỉ lệ tuyến tính $f(x) = k g(x)$)
  - Chọn trọng số phân tích tích phân để áp dụng Hölder: $\int f = \int (f^a g^b) (f^{1-a} g^{-b})$
  - So sánh tích phân tích $\int fg$ với tích các tích phân $\int f \cdot \int g$ bằng tính đơn điệu Chebyshev
  - Đánh giá hàm qua đạo hàm: $f(x) = \int_0^x f'(t) dt \implies \int f^2 \le C \int (f')^2$ (BĐT Wirtinger / Sobolev 1 chiều)
  - Đánh giá toán tử tích phân trung bình Hardy trên nửa trục vô hạn $[0, +\infty)$
  - Chứng minh các bất đẳng thức đối xứng hai biến trên $[0, +\infty) \times [0, +\infty)$ bằng BĐT Hilbert

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Bất Đẳng Thức Cauchy-Schwarz & Bất Đẳng Thức Hölder

> [!theorem] **Bất Đẳng Thức Cauchy-Schwarz Tích Phân**
> Cho $f, g \in L^2([a, b])$. Khi đó:
> $$ \left( \int_a^b f(x) g(x) dx \right)^2 \le \left( \int_a^b f(x)^2 dx \right) \left( \int_a^b g(x)^2 dx \right) $$
> Dấu đẳng thức xảy ra khi và chỉ khi $f$ và $g$ phụ thuộc tuyến tính hầu khắp nơi, tức tồn tại hằng số $k \in \mathbb{R}$ sao cho $f(x) = k g(x)$ (hoặc $g(x) = 0$).

> [!theorem] **Bất Đẳng Thức Hölder Cho Tích Phân**
> Cho $p, q > 1$ thỏa mãn hệ thức liên hợp $\frac{1}{p} + \frac{1}{q} = 1$.
> Nếu $f \in L^p([a, b])$ và $g \in L^q([a, b])$ thì tích $f g \in L^1([a, b])$ và:
> $$ \int_a^b |f(x) g(x)| dx \le \left( \int_a^b |f(x)|^p dx \right)^{1/p} \left( \int_a^b |g(x)|^q dx \right)^{1/q} $$
> Dấu đẳng thức xảy ra khi và chỉ khi tồn tại các hằng số không âm $\alpha, \beta$ không đồng thời bằng 0 sao cho $\alpha |f(x)|^p = \beta |g(x)|^q$ hầu khắp nơi.
> *(Trường hợp đảo ngược Reverse Hölder)*: Khi $p < 1$ ($p \neq 0$), dấu bất đẳng thức đổi chiều: $\int |fg| \ge \|f\|_p \|g\|_q$.

---

### 2.2. Bất Đẳng Thức Minkowski Dạng Tích Phân

> [!theorem] **Bất Đẳng Thức Minkowski (Bất Đẳng Thức Tam Giác Chuẩn $L^p$)**
> Cho $p \ge 1$. Nếu $f, g \in L^p([a, b])$, thì:
> $$ \left( \int_a^b |f(x) + g(x)|^p dx \right)^{1/p} \le \left( \int_a^b |f(x)|^p dx \right)^{1/p} + \left( \int_a^b |g(x)|^p dx \right)^{1/p} $$
> hay viết gọn dưới dạng chuẩn: $\|f + g\|_p \le \|f\|_p + \|g\|_p$.
> 
> *Dạng Minkowski Tích phân Hai lớp (Minkowski's Integral Inequality)*:
> Cho $F(x, y)$ là hàm đo được trên $X \times Y$. Với $p \ge 1$:
> $$ \left( \int_X \left| \int_Y F(x, y) dy \right|^p dx \right)^{1/p} \le \int_Y \left( \int_X |F(x, y)|^p dx \right)^{1/p} dy $$

---

### 2.3. Bất Đẳng Thức Chebyshev Tích Phân

> [!theorem] **Bất Đẳng Thức Chebyshev Cho Tích Phân Đơn Điệu**
> Cho $f, g: [a, b] \to \mathbb{R}$ là các hàm số khả tích trên đoạn $[a, b]$.
> 1. Nếu $f$ và $g$ **cùng đơn điệu** (cùng tăng hoặc cùng giảm) trên $[a, b]$, thì:
>    $$ \frac{1}{b - a} \int_a^b f(x) g(x) dx \ge \left( \frac{1}{b - a} \int_a^b f(x) dx \right) \left( \frac{1}{b - a} \int_a^b g(x) dx \right) $$
> 2. Nếu $f$ và $g$ **ngược chiều đơn điệu** (một hàm tăng, một hàm giảm), thì dấu bất đẳng thức đổi chiều:
>    $$ \frac{1}{b - a} \int_a^b f(x) g(x) dx \le \left( \frac{1}{b - a} \int_a^b f(x) dx \right) \left( \frac{1}{b - a} \int_a^b g(x) dx \right) $$
> 
> *Chứng minh ngắn gọn qua tích phân kép*:
> Do $f, g$ cùng đơn điệu, với mọi $x, y \in [a, b]$ ta luôn có $(f(x) - f(y))(g(x) - g(y)) \ge 0$.
> Lấy tích phân kép trên hình vuông $[a, b] \times [a, b]$:
> $$ \int_a^b \int_a^b (f(x) - f(y))(g(x) - g(y)) dx dy \ge 0 $$
> Khai triển: $2(b - a) \int_a^b f(x)g(x)dx - 2 \left(\int_a^b f(x)dx\right)\left(\int_a^b g(y)dy\right) \ge 0 \implies \text{ĐPCM}$.

---

### 2.4. Bất Đẳng Thức Wirtinger & Poincaré Cho Đạo Hàm

> [!theorem] **Bất Đẳng Thức Wirtinger (Dạng Biên Triệt Tiêu Hai Đầu)**
> Cho hàm số $f \in C^1([0, 1])$ thỏa mãn điều kiện biên Dirichlet $f(0) = f(1) = 0$. Khi đó:
> $$ \int_0^1 f(x)^2 dx \le \frac{1}{\pi^2} \int_0^1 [f'(x)]^2 dx $$
> Hằng số $\frac{1}{\pi^2}$ là tối ưu, đẳng thức đạt được khi và chỉ khi $f(x) = C \sin(\pi x)$.

> [!theorem] **Bất Đẳng Thức Wirtinger Dạng Biên Một Đầu**
> Cho hàm số $f \in C^1([0, 1])$ thỏa mãn $f(0) = 0$. Khi đó:
> $$ \int_0^1 f(x)^2 dx \le \frac{4}{\pi^2} \int_0^1 [f'(x)]^2 dx $$
> và ước lượng cơ bản sơ cấp: $\int_0^1 |f(x) f'(x)| dx \le \frac{1}{2} \int_0^1 [f'(x)]^2 dx$.

---

### 2.5. Các Bất Đẳng Thức Tích Phân Nâng Cao Trong OLP

#### 1. Bất Đẳng Thức Hardy
Cho $p > 1$ và hàm không âm $f \in L^p(0, +\infty)$. Xét hàm trung bình tích phân $F(x) = \frac{1}{x} \int_0^x f(t) dt$. Khi đó:
$$ \int_0^{+\infty} [F(x)]^p dx = \int_0^{+\infty} \left( \frac{1}{x} \int_0^x f(t) dt \right)^p dx \le \left( \frac{p}{p - 1} \right)^p \int_0^{+\infty} f(x)^p dx $$
Hằng số $\left( \frac{p}{p - 1} \right)^p$ là tốt nhất và không thể thay bằng một hằng số nhỏ hơn.

#### 2. Bất Đẳng Thức Tích Phân Kép Hilbert
Cho $p, q > 1$ thỏa mãn $1/p + 1/q = 1$, và $f \in L^p(0, +\infty), g \in L^q(0, +\infty)$. Khi đó:
$$ \int_0^{+\infty} \int_0^{+\infty} \frac{f(x) g(y)}{x + y} dx dy \le \frac{\pi}{\sin(\pi / p)} \left( \int_0^{+\infty} f(x)^p dx \right)^{1/p} \left( \int_0^{+\infty} g(y)^q dy \right)^{1/q} $$
Đặc biệt khi $p = q = 2$:
$$ \int_0^{+\infty} \int_0^{+\infty} \frac{f(x) g(y)}{x + y} dx dy \le \pi \|f\|_2 \|g\|_2 $$
Hằng số $\pi$ là tối ưu.

#### 3. Bất Đẳng Thức Carlson
Với mọi hàm thực $f$ khả tích trên $(0, +\infty)$:
$$ \left( \int_0^{+\infty} |f(x)| dx \right)^4 \le \pi^2 \left( \int_0^{+\infty} f(x)^2 dx \right) \left( \int_0^{+\infty} x^2 f(x)^2 dx \right) $$

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A[Bất đẳng thức tích phân cần chứng minh] --> B{Biểu thức chứa đạo hàm f' x hay chỉ chứa f x?}
    B -- Chứa đạo hàm f' x và điều kiện f 0 = 0 --> C[Biểu diễn f x = int_0^x f' t dt]
    C --> D[Dùng Cauchy-Schwarz hoặc chuỗi Fourier -> Wirtinger / Poincaré]
    B -- Chỉ chứa f x, g x --> E{Có liên quan đến tính đơn điệu không?}
    E -- f, g cùng đơn điệu trên [a, b] --> F[Bất đẳng thức Chebyshev tích phân]
    E -- Dạng tích phân kép nhân chia x+y --> G[Bất đẳng thức Hilbert kép]
    E -- Đánh giá tổng bình phương tích phân --> H{Bậc hai hay bậc tổng quát p, q?}
    H -- Bậc 2: int fg <= sqrt int f^2 sqrt int g^2 --> I[Cauchy-Schwarz tích phân]
    H -- Bậc p, q với 1/p + 1/q = 1 --> J[Hölder tích phân: Phân tích f = f^a g^b * ...]
    A -- Tích phân của trung bình int_0^x f --> K[Bất đẳng thức Hardy]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Ứng Dụng Cauchy-Schwarz Tích Phân & Kỹ Thuật Chọn Hàm
> **Đề bài**: Cho hàm số liên tục $f: [0, 1] \to (0, +\infty)$. Chứng minh rằng:
> $$ \left( \int_0^1 f(x) dx \right) \left( \int_0^1 \frac{1}{f(x)} dx \right) \ge 1 $$
> Dấu đẳng thức xảy ra khi nào?
> 
> **Lời giải**:
> 1. Viết lại tích của hai tích phân dưới dạng tích phân bình phương của hai hàm số:
>    - Đặt $u(x) = \sqrt{f(x)}$ (xác định và liên tục vì $f(x) > 0$).
>    - Đặt $v(x) = \frac{1}{\sqrt{f(x)}}$.
> 2. Áp dụng Bất đẳng thức Cauchy-Schwarz tích phân cho hai hàm $u(x)$ và $v(x)$ trên đoạn $[0, 1]$:
>    $$ \left( \int_0^1 u(x) v(x) dx \right)^2 \le \left( \int_0^1 u(x)^2 dx \right) \left( \int_0^1 v(x)^2 dx \right) $$
> 3. Tính tích hai hàm số trong vế trái:
>    $$ u(x) v(x) = \sqrt{f(x)} \cdot \frac{1}{\sqrt{f(x)}} = 1 \quad (\forall x \in [0, 1]) $$
>    Do đó tích phân vế trái là:
>    $$ \int_0^1 u(x) v(x) dx = \int_0^1 1 \, dx = [x]_0^1 = 1 $$
> 4. Thay $u(x)^2 = f(x)$ và $v(x)^2 = \frac{1}{f(x)}$ vào vế phải:
>    $$ 1^2 \le \left( \int_0^1 f(x) dx \right) \left( \int_0^1 \frac{1}{f(x)} dx \right) $$
> 5. **Khảo sát dấu đẳng thức**:
>    - Đẳng thức trong Cauchy-Schwarz xảy ra khi và chỉ khi tồn tại hằng số $k > 0$ sao cho $u(x) = k v(x)$ hầu khắp nơi trên $[0, 1]$.
>    - Tức là $\sqrt{f(x)} = \frac{k}{\sqrt{f(x)}} \iff f(x) = k$ (hằng số).
> 
> **Kết luận**: Bất đẳng thức được chứng minh. Đẳng thức xảy ra khi và chỉ khi $f(x)$ là hàm hằng trên $[0, 1]$.

---

### Ví dụ 2: Bất Đẳng Thức Wirtinger Sơ Cấp (Ước Lượng $\int |f f'|$)
> **Đề bài**: Cho hàm số $f \in C^1([0, 1])$ thỏa mãn $f(0) = 0$. Chứng minh rằng:
> $$ \int_0^1 |f(x) f'(x)| dx \le \frac{1}{2} \int_0^1 [f'(x)]^2 dx $$
> 
> **Lời giải**:
> 1. Do $f(0) = 0$ và $f'$ liên tục, theo Định lý cơ bản của Giải tích vi tích phân:
>    $$ f(x) = f(x) - f(0) = \int_0^x f'(t) dt $$
> 2. Lấy trị tuyệt đối hai vế:
>    $$ |f(x)| \le \int_0^x |f'(t)| dt $$
> 3. Thay vào tích phân cần đánh giá:
>    $$ \int_0^1 |f(x) f'(x)| dx \le \int_0^1 \left( \int_0^x |f'(t)| dt \right) |f'(x)| dx $$
> 4. Đặt $u(x) = \int_0^x |f'(t)| dt$. Khi đó $u(0) = 0$ và theo công thức đạo hàm theo cận tích phân: $u'(x) = |f'(x)|$.
> 5. Tích phân vế phải trở thành:
>    $$ \int_0^1 u(x) u'(x) dx = \left[ \frac{u(x)^2}{2} \right]_0^1 = \frac{u(1)^2}{2} = \frac{1}{2} \left( \int_0^1 |f'(t)| dt \right)^2 $$
> 6. Áp dụng Bất đẳng thức Cauchy-Schwarz cho hàm $|f'(t)|$ và hàm hằng $1$:
>    $$ \left( \int_0^1 1 \cdot |f'(t)| dt \right)^2 \le \left( \int_0^1 1^2 dt \right) \left( \int_0^1 |f'(t)|^2 dt \right) = 1 \cdot \int_0^1 [f'(t)]^2 dt $$
> 7. Ghép hai đánh giá lại:
>    $$ \int_0^1 |f(x) f'(x)| dx \le \frac{1}{2} \int_0^1 [f'(x)]^2 dx $$
> 
> **Kết luận**: Bất đẳng thức được chứng minh hoàn tất.

---

### Ví dụ 3: Ứng Dụng Bất Đẳng Thức Chebyshev Tích Phân
> **Đề bài**: Cho $f: [0, 1] \to \mathbb{R}$ là hàm số liên tục và không giảm. Chứng minh rằng:
> $$ \int_0^1 x f(x) dx \ge \frac{1}{2} \int_0^1 f(x) dx $$
> 
> **Lời giải**:
> 1. Xét hai hàm số trên đoạn $[0, 1]$:
>    - Hàm $g(x) = x$ là hàm đồng biến ngặt trên $[0, 1]$.
>    - Hàm $f(x)$ là hàm không giảm (đồng biến) trên $[0, 1]$ theo giả thiết.
> 2. Do $f(x)$ và $g(x)$ cùng chiều đơn điệu trên $[0, 1]$, với mọi $x, y \in [0, 1]$ ta có:
>    $$ (x - y)(f(x) - f(y)) \ge 0 $$
> 3. Áp dụng Bất đẳng thức Chebyshev tích phân trên $[0, 1]$:
>    $$ \frac{1}{1 - 0} \int_0^1 x f(x) dx \ge \left( \frac{1}{1 - 0} \int_0^1 x \, dx \right) \left( \frac{1}{1 - 0} \int_0^1 f(x) dx \right) $$
> 4. Tính tích phân cơ bản:
>    $$ \int_0^1 x \, dx = \left[ \frac{x^2}{2} \right]_0^1 = \frac{1}{2} $$
> 5. Thay vào bất đẳng thức:
>    $$ \int_0^1 x f(x) dx \ge \frac{1}{2} \int_0^1 f(x) dx $$
> 6. Đẳng thức xảy ra khi và chỉ khi $f(x)$ là hàm hằng trên $[0, 1]$.
> 
> **Kết luận**: Bất đẳng thức được chứng minh hoàn tất.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Bất Đẳng Thức Tích Phân**
> - ❌ **Quên kiểm tra điều kiện cùng chiều đơn điệu trong Chebyshev**:
>   Bất đẳng thức Chebyshev chỉ đúng chiều $\ge$ khi hai hàm CÙNG TĂNG hoặc CÙNG GIẢM. Nếu một hàm tăng, một hàm giảm thì dấu bất đẳng thức PHẢI ĐỔI CHIỀU thành $\le$!
> - ❌ **Số mũ trong BĐT Hölder không thỏa mãn $1/p + 1/q = 1$**:
>   Nhiều thí sinh chọn ngẫu nhiên $p = 2, q = 3$ và áp dụng Hölder, điều này sai hoàn toàn vì $\frac{1}{2} + \frac{1}{3} = \frac{5}{6} \neq 1$. Phải luôn kiểm tra tổng nghịch đảo bằng 1!
> - ❌ **Quên điều kiện biên triệt tiêu trong Wirtinger**:
>   Hằng số $\frac{1}{\pi^2}$ trong $\int f^2 \le \frac{1}{\pi^2}\int (f')^2$ CHỈ ĐÚNG khi $f(0) = f(1) = 0$. Nếu chỉ có $f(0) = 0$ thì hằng số đúng là $\frac{4}{\pi^2}$!
> - ❌ **Áp dụng Minkowski cho $p < 1$**:
>   Khi $p < 1$, chuẩn $\|\cdot\|_p$ không còn thỏa mãn bất đẳng thức tam giác và chiều của Minkowski bị đảo ngược!

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số $f \in C^1([0, 1])$ thỏa mãn $f(0) = 0$ và $\int_0^1 [f'(x)]^2 dx = 1$. Chứng minh rằng:
> $$ \int_0^1 f(x) dx \le \frac{1}{\sqrt{3}} $$
> và dấu đẳng thức xảy ra khi nào?
> 
> **Lời giải**:
> 1. **Biểu diễn tích phân qua đạo hàm tích phân từng phần**:
>    - Do $f(0) = 0$ và $f'$ liên tục trên $[0, 1]$, ta áp dụng công thức tích phân từng phần cho $\int_0^1 f(x) dx$:
>      Đặt $u = f(x) \implies du = f'(x) dx$; $dv = dx \implies v = x - 1$ (chọn hằng số tích phân triệt tiêu tại biên trên $x = 1$):
>      $$ \int_0^1 f(x) dx = [(x - 1) f(x)]_0^1 - \int_0^1 (x - 1) f'(x) dx $$
>    - Xét giá trị cận:
>      - Tại $x = 1$: $(1 - 1) f(1) = 0$.
>      - Tại $x = 0$: $(0 - 1) f(0) = (-1) \cdot 0 = 0$.
>    - Suy ra:
>      $$ \int_0^1 f(x) dx = \int_0^1 (1 - x) f'(x) dx $$
> 
> 2. **Áp dụng Bất đẳng thức Cauchy-Schwarz tích phân**:
>    - Áp dụng Cauchy-Schwarz cho hai hàm $g(x) = 1 - x$ và $h(x) = f'(x)$ trên $[0, 1]$:
>      $$ \left( \int_0^1 (1 - x) f'(x) dx \right)^2 \le \left( \int_0^1 (1 - x)^2 dx \right) \left( \int_0^1 [f'(x)]^2 dx \right) $$
> 
> 3. **Tính toán các tích phân thành phần**:
>    - Tích phân thứ nhất:
>      $$ \int_0^1 (1 - x)^2 dx = \left[ -\frac{(1 - x)^3}{3} \right]_0^1 = 0 - \left( -\frac{1}{3} \right) = \frac{1}{3} $$
>    - Tích phân thứ hai (theo giả thiết bài toán):
>      $$ \int_0^1 [f'(x)]^2 dx = 1 $$
>    - Thay vào bất đẳng thức:
>      $$ \left( \int_0^1 f(x) dx \right)^2 \le \frac{1}{3} \cdot 1 = \frac{1}{3} $$
>    - Lấy căn bậc hai hai vế:
>      $$ \int_0^1 f(x) dx \le \frac{1}{\sqrt{3}} $$
> 
> 4. **Xác định dấu đẳng thức**:
>    - Dấu đẳng thức xảy ra khi và chỉ khi $f'(x)$ tỉ lệ thuận với $(1 - x)$, tức là:
>      $$ f'(x) = k(1 - x) \quad (k > 0) $$
>    - Do $f(0) = 0$, ta có:
>      $$ f(x) = \int_0^x k(1 - t) dt = k \left( x - \frac{x^2}{2} \right) $$
>    - Tìm $k$ từ điều kiện $\int_0^1 [f'(x)]^2 dx = 1$:
>      $$ \int_0^1 k^2 (1 - x)^2 dx = 1 \iff k^2 \cdot \frac{1}{3} = 1 \iff k = \sqrt{3} $$
>    - Vậy hàm số đạt đẳng thức là $f(x) = \sqrt{3} \left( x - \frac{x^2}{2} \right)$.
> 
> **Kết luận**: Bất đẳng thức được chứng minh. Giá trị lớn nhất là $\frac{1}{\sqrt{3}}$, đạt tại $f(x) = \sqrt{3}\left(x - \frac{x^2}{2}\right)$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Integral-Inequalities]]
- **Chuyên đề Hàm Lồi & BĐT Jensen**: [[Pattern-GT-Convex-Jensen]]
- **Chuyên đề Tích phân Suy rộng**: [[Pattern-GT-Improper-Integral]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
