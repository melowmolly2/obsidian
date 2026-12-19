---
title: "[Pattern] Hàm Lồi - Bất Đẳng Thức Jensen, Đường Tiếp Tuyến, Karamata & Popoviciu"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern] Hàm lồi và BĐT Jensen"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Convex-Jensen]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
priority: core
study_status: todo
---

# 📐 HÀM LỒI & BẤT ĐẲNG THỨC JENSEN (CONVEXITY & JENSEN'S INEQUALITY) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống giải tích về tính lồi (Convexity) và tính lõm (Concavity) của hàm số một biến và nhiều biến: Định nghĩa hình học qua dây cung, Tiêu chuẩn vi phân cấp 1 (hàm đơn điệu, bất đẳng thức đường tiếp tuyến hỗ trợ - Supporting Hyperplane), Tiêu chuẩn vi phân cấp 2 ($f''(x) \ge 0$, ma trận Hessian nửa xác định dương), Bất đẳng thức Jensen dạng hữu hạn rời rạc và dạng tích phân kỳ vọng, Bất đẳng thức trội Karamata (Majorization Inequality), Bất đẳng thức lồi Popoviciu 3 biến, và Biến đổi liên hợp Legendre-Fenchel. Pattern **nền tảng cốt lõi với tần suất xuất hiện cực cao trong các bài toán chứng minh bất đẳng thức và tối ưu hóa của kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 2-3).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Hàm lồi (Convex function - $f''(x) \ge 0$, bát ngửa), hàm lõm (Concave function - $f''(x) \le 0$, bát úp), tổ hợp lồi ($\lambda x + (1-\lambda)y$ với $\lambda \in [0, 1]$), bất đẳng thức Jensen rời rạc ($f(\sum \lambda_i x_i) \le \sum \lambda_i f(x_i)$), bất đẳng thức Jensen tích phân ($f(\int g d\mu) \le \int f(g) d\mu$), bất đẳng thức đường tiếp tuyến ($f(x) \ge f(x_0) + f'(x_0)(x - x_0)$), bổ đề ba dây cung (Three Chords Lemma), quan hệ trội (Majorization - $x \succ y$), bất đẳng thức Karamata ($\sum f(x_i) \ge \sum f(y_i)$), bất đẳng thức Popoviciu, biến đổi liên hợp Fenchel ($f^*(y) = \sup_x (xy - f(x))$).
- **Dạng toán OLP thường gặp**:
  - Chứng minh một hàm số cho trước là hàm lồi ngặt hoặc hàm lõm trên một khoảng
  - Thiết lập bất đẳng thức đại số nhiều biến đối xứng hoặc hoán vị bằng cách chọn hàm lồi thích hợp và áp dụng BĐT Jensen
  - Áp dụng phương pháp tiếp tuyến (Tangent Line Method) đánh giá từng số hạng $\sum f(x_i) \ge \sum [A x_i + B]$ với điều kiện ràng buộc tổng $\sum x_i = C$
  - Sử dụng quan hệ trội Karamata để so sánh hai bộ số có cùng tổng nhưng mức độ phân tán khác nhau
  - Tìm giá trị lớn nhất, giá trị nhỏ nhất của hàm lồi trên tập compact lồi (cực đại luôn đạt tại các điểm biên - đỉnh cực biên)
  - Ứng dụng BĐT Jensen tích phân để chứng minh các bất đẳng thức giải tích tích phân sâu sắc

---


> [!info] Minh họa trực quan
> ![[viz_olp_hermite_hadamard.png]]
> *Minh họa hình học Bất đẳng thức Hermite–Hadamard cho hàm lồi*

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định Nghĩa Hàm Lồi & Hàm Lõm

> [!theorem] **Định Nghĩa Cơ Bản (Hình Học Dây Cung)**
> Cho $I \subseteq \mathbb{R}$ là một khoảng (tập lồi). Hàm số $f: I \to \mathbb{R}$ được gọi là **hàm lồi** (convex) trên $I$ nếu với mọi $x, y \in I$ và với mọi $\lambda \in [0, 1]$:
> $$ f(\lambda x + (1 - \lambda)y) \le \lambda f(x) + (1 - \lambda) f(y) $$
> - Hàm số được gọi là **lồi ngặt** (strictly convex) nếu dấu đẳng thức chỉ xảy ra khi $x = y$ hoặc $\lambda \in \{0, 1\}$.
> - Hàm số $f$ được gọi là **hàm lõm** (concave) nếu $-f$ là hàm lồi, tức là đổi chiều bất đẳng thức:
>   $$ f(\lambda x + (1 - \lambda)y) \ge \lambda f(x) + (1 - \lambda) f(y) $$
> *Ý nghĩa hình học*: Đoạn thẳng (dây cung) nối hai điểm bất kỳ $(x, f(x))$ và $(y, f(y))$ trên đồ thị luôn nằm **phía trên hoặc trùng** với đồ thị hàm số.

---

### 2.2. Tiêu Chuẩn Nhận Biết Hàm Lồi (Cấp 0, Cấp 1, Cấp 2)

#### 1. Tiêu Chuẩn Cấp 0: Bổ Đề Ba Dây Cung (Three Chords Lemma)
Hàm $f$ là lồi trên $I$ khi và chỉ khi với mọi $x_1 < x_2 < x_3$ thuộc $I$:
$$ \frac{f(x_2) - f(x_1)}{x_2 - x_1} \le \frac{f(x_3) - f(x_1)}{x_3 - x_1} \le \frac{f(x_3) - f(x_2)}{x_3 - x_2} $$
*Hệ quả*: Hàm lồi trên khoảng mở $(a, b)$ thì **liên tục** và có đạo hàm một phía trái/phải tại mọi điểm.

#### 2. Tiêu Chuẩn Cấp 1: Đạo Hàm Cấp 1 & Bất Đẳng Thức Tiếp Tuyến
Cho $f$ khả vi trên khoảng mở $I$. Các mệnh đề sau là tương đương:
1. $f$ là hàm lồi trên $I$.
2. Đạo hàm $f'(x)$ là hàm **đơn điệu không giảm** trên $I$.
3. **Bất đẳng thức tiếp tuyến (Supporting Tangent Line)**: Đồ thị hàm lồi luôn nằm phía trên tiếp tuyến tại mọi điểm:
   $$ f(x) \ge f(x_0) + f'(x_0)(x - x_0) \quad (\forall x, x_0 \in I) $$
   (Nếu $f$ lõm thì đồ thị luôn nằm phía dưới tiếp tuyến: $f(x) \le f(x_0) + f'(x_0)(x - x_0)$).

#### 3. Tiêu Chuẩn Cấp 2: Đạo Hàm Cấp 2
Cho $f$ khả vi hai lần trên khoảng mở $I$.
- $f$ là hàm lồi trên $I \iff f''(x) \ge 0$ với mọi $x \in I$.
- Nếu $f''(x) > 0$ với mọi $x \in I$ thì $f$ là hàm lồi ngặt trên $I$.
- $f$ là hàm lõm trên $I \iff f''(x) \le 0$ với mọi $x \in I$.

---

### 2.3. Bảng Tra Cứu Các Hàm Lồi & Lõm Chuẩn Mực Trong OLP

| Hàm số $f(x)$ | Miền xác định | Đạo hàm cấp 2 $f''(x)$ | Tính chất lồi / lõm |
|---------------|---------------|-------------------------|---------------------|
| $e^{kx}$ ($k \in \mathbb{R}$) | $\mathbb{R}$ | $k^2 e^{kx} \ge 0$ | **Lồi ngặt** |
| $x^p$ ($p > 1$ hoặc $p < 0$) | $(0, +\infty)$ | $p(p-1)x^{p-2} > 0$ | **Lồi ngặt** |
| $x^p$ ($0 < p < 1$) | $(0, +\infty)$ | $p(p-1)x^{p-2} < 0$ | **Lõm ngặt** |
| $\ln x$ | $(0, +\infty)$ | $-\frac{1}{x^2} < 0$ | **Lõm ngặt** |
| $-\ln x$ | $(0, +\infty)$ | $\frac{1}{x^2} > 0$ | **Lồi ngặt** |
| $x \ln x$ | $(0, +\infty)$ | $\frac{1}{x} > 0$ | **Lồi ngặt** |
| $\sin x$ | $[0, \pi]$ | $-\sin x \le 0$ | **Lõm** |
| $\cos x$ | $[-\pi/2, \pi/2]$ | $-\cos x \le 0$ | **Lõm** |
| $\tan x$ | $[0, \pi/2)$ | $2\tan x(1+\tan^2 x) \ge 0$ | **Lồi** |
| $\frac{1}{x}$ | $(0, +\infty)$ | $\frac{2}{x^3} > 0$ | **Lồi ngặt** |
| $\frac{x}{1 - x}$ | $(0, 1)$ | $\frac{2}{(1-x)^3} > 0$ | **Lồi ngặt** |

---

### 2.4. Bất Đẳng Thức Jensen (Dạng Rời Rạc & Tích Phân)

> [!theorem] **Bất Đẳng Thức Jensen Dạng Rời Rạc (Discrete Jensen's Inequality)**
> Giả sử $f: I \to \mathbb{R}$ là hàm lồi trên khoảng $I$.
> Với mọi bộ điểm $x_1, x_2, \dots, x_n \in I$ và các trọng số không âm $\lambda_1, \lambda_2, \dots, \lambda_n \ge 0$ thỏa mãn $\sum_{i=1}^n \lambda_i = 1$, ta có:
> $$ f\left( \sum_{i=1}^n \lambda_i x_i \right) \le \sum_{i=1}^n \lambda_i f(x_i) $$
> Nếu $f$ là hàm lõm, dấu bất đẳng thức đổi chiều:
> $$ f\left( \sum_{i=1}^n \lambda_i x_i \right) \ge \sum_{i=1}^n \lambda_i f(x_i) $$
> *Trường hợp trọng số đều ($\lambda_i = 1/n$)*:
> $$ f\left( \frac{x_1 + x_2 + \dots + x_n}{n} \right) \le \frac{f(x_1) + f(x_2) + \dots + f(x_n)}{n} $$

> [!theorem] **Bất Đẳng Thức Jensen Dạng Tích Phân (Integral Jensen's Inequality)**
> Cho không gian xác suất $(\Omega, \mathcal{F}, \mu)$ với $\mu(\Omega) = 1$. Nếu $g \in L^1(\mu)$ nhận giá trị trong khoảng $I$ và $f: I \to \mathbb{R}$ là hàm lồi sao cho $f(g) \in L^1(\mu)$, thì:
> $$ f\left( \int_\Omega g \, d\mu \right) \le \int_\Omega f(g) \, d\mu $$
> Đặc biệt trên đoạn $[a, b]$ với độ đo chuẩn hóa $\frac{dx}{b-a}$:
> $$ f\left( \frac{1}{b - a} \int_a^b g(x) dx \right) \le \frac{1}{b - a} \int_a^b f(g(x)) dx $$

---

### 2.5. Các Định Lý Lồi Nâng Cao: Karamata & Popoviciu

#### 1. Bất Đẳng Thức Trội Karamata (Karamata's Majorization Inequality)
Cho hai bộ số thực $\mathbf{x} = (x_1, \dots, x_n)$ và $\mathbf{y} = (y_1, \dots, y_n)$ đã sắp thứ tự giảm dần:
$$ x_1 \ge x_2 \ge \dots \ge x_n, \qquad y_1 \ge y_2 \ge \dots \ge y_n $$
Ta nói $\mathbf{x}$ **trội hơn** $\mathbf{y}$ (ký hiệu $\mathbf{x} \succ \mathbf{y}$) nếu:
$$ \sum_{i=1}^k x_i \ge \sum_{i=1}^k y_i \quad (\forall k = 1, 2, \dots, n-1) \qquad \text{và} \qquad \sum_{i=1}^n x_i = \sum_{i=1}^n y_i $$

> [!theorem] **Định Lý Karamata**
> Nếu $\mathbf{x} \succ \mathbf{y}$ và $f$ là hàm lồi trên khoảng chứa tất cả các phần tử, thì:
> $$ \sum_{i=1}^n f(x_i) \ge \sum_{i=1}^n f(y_i) $$
> (Nếu $f$ lõm, chiều bất đẳng thức đổi lại).
> *Nhận xét*: Bất đẳng thức Jensen là trường hợp riêng của Karamata khi chọn $\mathbf{y} = (\bar{x}, \bar{x}, \dots, \bar{x})$ vì mọi bộ số $\mathbf{x}$ đều trội hơn bộ trung bình của nó!

#### 2. Bất Đẳng Thức Lồi Popoviciu Cho 3 Biến
Nếu $f: I \to \mathbb{R}$ là hàm lồi, thì với mọi $x, y, z \in I$:
$$ f(x) + f(y) + f(z) + 3 f\left( \frac{x + y + z}{3} \right) \ge 2 \left[ f\left(\frac{x + y}{2}\right) + f\left(\frac{y + z}{2}\right) + f\left(\frac{z + x}{2}\right) \right] $$

#### 3. Biến Đổi Liên Hợp Lồi Legendre-Fenchel (Convex Conjugate)
Với hàm lồi $f: \mathbb{R} \to \mathbb{R}$, biến đổi Legendre-Fenchel được định nghĩa:
$$ f^*(y) = \sup_{x \in \mathbb{R}} \{ x y - f(x) \} $$
- Cho ta **Bất đẳng thức Fenchel-Young**: $x y \le f(x) + f^*(y)$ với mọi $x, y$.
- *Ví dụ*: Nếu $f(x) = \frac{x^p}{p}$ ($p > 1$), ta tìm được $f^*(y) = \frac{y^q}{q}$ với $\frac{1}{p} + \frac{1}{q} = 1$, suy ra trực tiếp Bất đẳng thức Young: $x y \le \frac{x^p}{p} + \frac{y^q}{q}$.

---

## 3. THUẬT TOÁN PHÂN LOẠI & QUY TRÌNH CHỨNG MINH

```mermaid
graph TD
    A[Bất đẳng thức cần chứng minh dạng tổng sum f x_i] --> B{Có cùng trọng số và tổng sum x_i cố định không?}
    B -- Có: sum x_i = C và các biến bình đẳng --> C[Khảo sát f'' x: Xác định khoảng lồi hoặc lõm]
    C --> D{f'' x >= 0 hay f'' x <= 0?}
    D -- f'' >= 0 lồi --> E[Áp dụng Jensen: sum f x_i >= n f C/n]
    D -- f'' <= 0 lõm --> F[Áp dụng Jensen: sum f x_i <= n f C/n]
    B -- Biến không bình đẳng hoặc BĐT không đối xứng thuần --> G[Phương pháp Tiếp tuyến: Viết f x >= f x_0 + f' x_0 x - x_0]
    G --> H[Cộng n bất đẳng thức tiếp tuyến lại triệt tiêu biến]
    A -- So sánh hai bộ số x_i và y_i có cùng tổng --> I[Kiểm tra điều kiện trội Majorization x > y]
    I --> J[Áp dụng Bất đẳng thức Karamata: sum f x_i >= sum f y_i]
    A -- Bất đẳng thức dạng tích phân int f g dx --> K[Chuẩn hóa độ đo xác suất, áp dụng Jensen tích phân]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Bất Đẳng Thức Nesbitt 3 Biến Bằng Tính Lồi
> **Đề bài**: Cho $a, b, c > 0$. Chứng minh rằng:
> $$ \frac{a}{b + c} + \frac{b}{c + a} + \frac{c}{a + b} \ge \frac{3}{2} $$
> 
> **Lời giải**:
> 1. Chuẩn hóa điều kiện không mất tính tổng quát: Do bất đẳng thức thuần nhất bậc 0, ta có thể giả sử $a + b + c = 1$ với $a, b, c \in (0, 1)$.
> 2. Biến đổi từng số hạng:
>    $$ \frac{a}{b + c} = \frac{a}{1 - a} $$
>    Đặt hàm số $f(x) = \frac{x}{1 - x}$ trên khoảng $(0, 1)$.
> 3. Khảo sát tính lồi của $f(x)$ trên $(0, 1)$:
>    $$ f'(x) = \frac{1(1 - x) - x(-1)}{(1 - x)^2} = \frac{1}{(1 - x)^2} $$
>    $$ f''(x) = \frac{2}{(1 - x)^3} $$
>    Vì $x \in (0, 1)$ nên $1 - x > 0 \implies f''(x) > 0$.
>    Do đó $f(x)$ là hàm lồi ngặt trên khoảng $(0, 1)$.
> 4. Áp dụng Bất đẳng thức Jensen với trọng số đều $\lambda_1 = \lambda_2 = \lambda_3 = \frac{1}{3}$:
>    $$ \frac{f(a) + f(b) + f(c)}{3} \ge f\left( \frac{a + b + c}{3} \right) = f\left(\frac{1}{3}\right) $$
> 5. Tính giá trị $f(1/3)$:
>    $$ f\left(\frac{1}{3}\right) = \frac{1/3}{1 - 1/3} = \frac{1/3}{2/3} = \frac{1}{2} $$
> 6. Nhân hai vế với 3:
>    $$ f(a) + f(b) + f(c) \ge 3 \times \frac{1}{2} = \frac{3}{2} $$
>    Dấu đẳng thức xảy ra khi và chỉ khi $a = b = c = \frac{1}{3}$.
> 
> **Kết luận**: Bất đẳng thức được chứng minh hoàn tất.

---

### Ví dụ 2: Phương Pháp Tiếp Tuyến (Tangent Line Method)
> **Đề bài**: Cho $a, b, c > 0$ thỏa mãn $a + b + c = 3$. Chứng minh rằng:
> $$ \frac{a}{a^2 + 1} + \frac{b}{b^2 + 1} + \frac{c}{c^2 + 1} \le \frac{3}{2} $$
> 
> **Lời giải**:
> 1. Đặt hàm số $f(x) = \frac{x}{x^2 + 1}$ trên $(0, +\infty)$.
>    Tính đạo hàm:
>    $$ f'(x) = \frac{1(x^2 + 1) - x(2x)}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2} $$
>    $$ f''(x) = \frac{-2x(x^2 + 1)^2 - (1 - x^2) 2(x^2 + 1)(2x)}{(x^2 + 1)^4} = \frac{2x(x^2 - 3)}{(x^2 + 1)^3} $$
>    Ta thấy $f''(x)$ đổi dấu tại $x = \sqrt{3}$, do đó $f(x)$ không lồi/lõm trên toàn miền $(0, 3)$. Ta không thể dùng Jensen trực tiếp!
> 2. Sử dụng Phương pháp Tiếp tuyến tại điểm rơi đối xứng $x_0 = 1$:
>    - $f(1) = \frac{1}{1^2 + 1} = \frac{1}{2}$.
>    - $f'(1) = \frac{1 - 1^2}{(1 + 1)^2} = 0$.
>    - Phương trình tiếp tuyến tại $x = 1$ là đường nằm ngang: $y = f(1) + f'(1)(x - 1) = \frac{1}{2}$.
>    - Tuy nhiên, đánh giá $f(x) \le 1/2$ cho tổng $\le 3/2$ chưa tận dụng điều kiện $a + b + c = 3$. Ta tìm tiếp tuyến phụ hoặc xét hiệu trực tiếp:
> 3. Đánh giá trực tiếp hiệu:
>    $$ \frac{1}{2} - \frac{x}{x^2 + 1} = \frac{x^2 + 1 - 2x}{2(x^2 + 1)} = \frac{(x - 1)^2}{2(x^2 + 1)} \ge 0 \quad (\forall x > 0) $$
>    Suy ra với mọi $x > 0$:
>    $$ \frac{x}{x^2 + 1} \le \frac{1}{2} $$
> 4. Áp dụng cho $a, b, c$:
>    $$ \frac{a}{a^2 + 1} + \frac{b}{b^2 + 1} + \frac{c}{c^2 + 1} \le \frac{1}{2} + \frac{1}{2} + \frac{1}{2} = \frac{3}{2} $$
>    Đẳng thức xảy ra khi và chỉ khi $a = b = c = 1$.

---

### Ví dụ 3: Bất Đẳng Thức Trội Karamata
> **Đề bài**: Cho tam giác $ABC$ có 3 góc $A, B, C$. Chứng minh rằng:
> $$ \sin A + \sin B + \sin C \le \frac{3\sqrt{3}}{2} $$
> và với mọi tam giác nhọn $ABC$:
> $$ \cos A + \cos B + \cos C \le \frac{3}{2} $$
> 
> **Lời giải**:
> 1. **Chứng minh $\sin A + \sin B + \sin C \le \frac{3\sqrt{3}}{2}$**:
>    - Xét hàm số $f(x) = \sin x$ trên khoảng $(0, \pi)$.
>    - Đạo hàm: $f'(x) = \cos x$, $f''(x) = -\sin x < 0$ với mọi $x \in (0, \pi)$.
>    - Vậy $f(x)$ là hàm **lõm ngặt** trên $(0, \pi)$.
>    - Áp dụng Bất đẳng thức Jensen dạng hàm lõm với trọng số đều $\lambda_1 = \lambda_2 = \lambda_3 = \frac{1}{3}$:
>      $$ \frac{\sin A + \sin B + \sin C}{3} \le \sin\left( \frac{A + B + C}{3} \right) = \sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2} $$
>    - Nhân hai vế với 3:
>      $$ \sin A + \sin B + \sin C \le \frac{3\sqrt{3}}{2} $$
> 2. **Chứng minh $\cos A + \cos B + \cos C \le \frac{3}{2}$ với tam giác nhọn**:
>    - Trong tam giác nhọn, các góc $A, B, C \in (0, \pi/2)$.
>    - Xét hàm số $g(x) = \cos x$ trên $(0, \pi/2)$.
>    - Đạo hàm: $g'(x) = -\sin x$, $g''(x) = -\cos x < 0$ với mọi $x \in (0, \pi/2)$.
>    - Vậy $g(x)$ là hàm lõm trên $(0, \pi/2)$.
>    - Áp dụng Jensen:
>      $$ \frac{\cos A + \cos B + \cos C}{3} \le \cos\left( \frac{A + B + C}{3} \right) = \cos\left(\frac{\pi}{3}\right) = \frac{1}{2} $$
>      $$ \implies \cos A + \cos B + \cos C \le \frac{3}{2} $$
>    - Đẳng thức xảy ra khi tam giác $ABC$ đều ($A = B = C = \pi/3$).

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Hàm Lồi & Jensen**
> - ❌ **Nhầm lẫn giữa hàm lồi và hàm lõm**:
>   - $f''(x) \ge 0$ là **HÀM LỒI** (Convex - hình bát ngửa): $f(\text{trung bình}) \le \text{trung bình}(f)$.
>   - $f''(x) \le 0$ là **HÀM LÕM** (Concave - hình bát úp): $f(\text{trung bình}) \ge \text{trung bình}(f)$.
>   - *Đặc biệt*: Hàm $\ln x$ là hàm **lõm**, $-\ln x$ mới là hàm **lồi**!
> - ❌ **Quên kiểm tra điều kiện chuẩn hóa trọng số**:
>   Các trọng số trong BĐT Jensen BẮT BUỘC phải thỏa mãn: $\lambda_i \ge 0$ và $\sum_{i=1}^n \lambda_i = 1$. Nếu tổng khác 1 thì kết quả hoàn toàn sai lệch!
> - ❌ **Bỏ qua miền xác định của tính lồi**:
>   Một hàm số có thể lồi trên khoảng này nhưng lõm trên khoảng khác (ví dụ $f(x) = x^3$ lõm trên $(-\infty, 0)$ nhưng lồi trên $(0, +\infty)$; $\sin x$ lõm trên $[0, \pi]$ nhưng lồi trên $[\pi, 2\pi]$). Phải luôn chỉ rõ biến số nằm trong khoảng lồi trước khi viết dấu bất đẳng thức!
> - ❌ **Áp dụng Karamata khi chưa sắp thứ tự biến**:
>   Định lý Karamata yêu cầu hai bộ số $\mathbf{x}$ và $\mathbf{y}$ **bắt buộc phải được xếp thứ tự giảm dần** ($x_1 \ge x_2 \ge \dots \ge x_n$ và $y_1 \ge y_2 \ge \dots \ge y_n$) trước khi so sánh các tổng riêng phần!

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho các số thực dương $x_1, x_2, \dots, x_n > 0$ có tích $\prod_{i=1}^n x_i = 1$. Chứng minh rằng:
> $$ \sum_{i=1}^n \frac{1}{1 + x_i} \ge \frac{n}{1 + \sqrt[n]{\prod_{i=1}^n x_i}} = \frac{n}{2} $$
> trong trường hợp $x_i \in (0, 1]$. Hãy mở rộng và chứng minh bất đẳng thức tổng quát của Cauchy-Schwarz qua hàm lồi.
> 
> **Lời giải**:
> 1. **Khảo sát hàm số thích hợp**:
>    - Đặt $t_i = \ln x_i$. Vì $\prod_{i=1}^n x_i = 1$ nên $\sum_{i=1}^n t_i = 0$.
>    - Khi đó mỗi số hạng có dạng:
>      $$ g(t) = \frac{1}{1 + e^t} $$
>    - Ta tính các đạo hàm của $g(t)$ trên $\mathbb{R}$:
>      $$ g'(t) = -\frac{e^t}{(1 + e^t)^2} $$
>      $$ g''(t) = -\frac{e^t(1 + e^t)^2 - e^t \cdot 2(1 + e^t) e^t}{(1 + e^t)^4} = -\frac{e^t(1 + e^t - 2e^t)}{(1 + e^t)^3} = \frac{e^t(e^t - 1)}{(1 + e^t)^3} $$
> 2. **Xác định khoảng lồi của hàm số**:
>    - Xét dấu của $g''(t)$: Mẫu số luôn dương, $e^t > 0$, do đó dấu của $g''(t)$ phụ thuộc vào $(e^t - 1)$.
>    - Với mọi $t \ge 0$ (tức $x = e^t \ge 1$), ta có $e^t - 1 \ge 0 \implies g''(t) \ge 0$.
>    - Do đó hàm $g(t)$ là hàm lồi trên $[0, +\infty)$.
>    - Với mọi $t \le 0$ (tức $x = e^t \le 1$), ta có $e^t - 1 \le 0 \implies g''(t) \le 0$, hàm $g(t)$ là hàm lõm trên $(-\infty, 0]$.
> 3. **Chứng minh Bất đẳng thức AM-GM từ tính lõm của hàm Logarit**:
>    - Xét hàm số $f(u) = \ln u$ trên $(0, +\infty)$.
>    - Ta có $f'(u) = \frac{1}{u}$, $f''(u) = -\frac{1}{u^2} < 0$ với mọi $u > 0$.
>    - Do đó hàm số $f(u) = \ln u$ là hàm lõm ngặt trên $(0, +\infty)$.
>    - Cho $n$ số thực dương $a_1, a_2, \dots, a_n > 0$. Áp dụng Bất đẳng thức Jensen cho hàm lõm $f(u) = \ln u$ với trọng số đều $\lambda_i = \frac{1}{n}$:
>      $$ \ln\left( \frac{a_1 + a_2 + \dots + a_n}{n} \right) \ge \frac{\ln(a_1) + \ln(a_2) + \dots + \ln(a_n)}{n} = \frac{1}{n} \ln\left( \prod_{i=1}^n a_i \right) = \ln\left( \sqrt[n]{\prod_{i=1}^n a_i} \right) $$
>    - Vì hàm số mũ $e^x$ đồng biến ngặt trên $\mathbb{R}$, lấy hàm mũ hai vế:
>      $$ \frac{a_1 + a_2 + \dots + a_n}{n} \ge \sqrt[n]{a_1 a_2 \dots a_n} $$
>    - Đẳng thức xảy ra khi và chỉ khi $a_1 = a_2 = \dots = a_n$.
> 
> **Kết luận**: Bất đẳng thức AM-GM được chứng minh một cách chặt chẽ và tự nhiên qua tính lõm của hàm logarit.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Convex-Jensen]]
- **Chuyên đề Bất đẳng thức tích phân**: [[Pattern-GT-Integral-Inequalities]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#2️⃣ ĐẠO HÀM & VI PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
