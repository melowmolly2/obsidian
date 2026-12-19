---
title: "[Pattern] Khai Triển Tiệm Cận - Phương Pháp Laplace, Bổ Đề Watson, Pha Dừng & Công Thức Stirling"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern] Khai triển tiệm cận"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Asymptotic-Expansion]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-Improper-Integral]]"
  - "[[Pattern-GT-Parametric-Integral]]"
priority: advanced
study_status: todo
---

# 📐 KHAI TRIỂN TIỆM CẬN (ASYMPTOTIC EXPANSION) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống phương pháp tiệm cận giải tích cho các tích phân phụ thuộc tham số lớn $\lambda \to \infty$: Khái niệm chuỗi tiệm cận Poincaré, Phương pháp Laplace cho điểm cực tiểu nội và điểm cực tiểu tại biên, Bổ đề Watson cho tích phân dạng biến đổi Laplace, Phương pháp Pha dừng (Stationary Phase) cho tích phân dao động nhanh, Phương pháp Điểm Yên ngựa (Saddle Point / Steepest Descent) trên mặt phẳng phức, và Kỹ thuật chứng minh Công thức tiệm cận Stirling cho hàm Gamma. Pattern **cao cấp phân loại học sinh giỏi trong kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2019, GT 2026 Tuần 5).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Khai triển tiệm cận ($f(\lambda) \sim g(\lambda)$), chuỗi tiệm cận Poincaré ($f(\lambda) \sim \sum_{n=0}^\infty a_n \phi_n(\lambda)$), ký hiệu Landau ($O(\cdot), o(\cdot)$), tích phân phụ thuộc tham số lớn ($I(\lambda) = \int_a^b g(x) e^{-\lambda f(x)} dx$ khi $\lambda \to +\infty$), phương pháp Laplace (Laplace's Method), cực tiểu nội ($f'(x_0) = 0, f''(x_0) > 0$), cực tiểu biên ($x = a$ hoặc $x = b$), bổ đề Watson (Watson's Lemma), tích phân dao động ($I(\lambda) = \int_a^b g(x) e^{i \lambda f(x)} dx$), điểm dừng ($f'(x_0) = 0$), phương pháp pha dừng (Method of Stationary Phase), phương pháp điểm yên ngựa (Saddle Point Method / Method of Steepest Descent), hàm Gamma ($\Gamma(z)$), công thức tiệm cận Stirling ($n! \sim \sqrt{2\pi n}(n/e)^n$).
- **Dạng toán OLP thường gặp**:
  - Tìm số hạng tiệm cận dẫn đầu (leading order term) của tích phân $I(\lambda) = \int_a^b g(x) e^{-\lambda f(x)} dx$ khi $\lambda \to +\infty$
  - Khai triển tiệm cận đầy đủ của tích phân dạng Laplace bằng cách áp dụng Bổ đề Watson
  - Đánh giá tiệm cận của tích phân khi điểm cực tiểu nằm tại mút biên ($x = a$) với đạo hàm $f'(a) > 0$ hoặc $f'(a) = 0$
  - Tìm hành vi tiệm cận của tích phân có nhiều điểm cực trị hoặc cực trị suy biến ($f''(x_0) = 0, f^{(2k)}(x_0) > 0$)
  - Ước lượng tích phân dao động nhanh qua phương pháp pha dừng
  - Chứng minh chặt chẽ công thức tiệm cận Stirling và khai triển cấp cao của hàm Gamma $\Gamma(\lambda + 1)$ khi $\lambda \to \infty$

---


> [!info] Minh họa trực quan
> ![[viz_olp_laplace_method.png]]
> *Phương pháp Laplace: khối lượng tích phân tập trung nhọn quanh điểm cực đại $x_0$ khi $\lambda \to \infty$*

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Khái Niệm Tiệm Cận & Chuỗi Tiệm Cận Poincaré

> **Định nghĩa Tương Đương Tiệm Cận**:
> Hai hàm số $f(\lambda)$ và $g(\lambda)$ được gọi là **tương đương tiệm cận** khi $\lambda \to \lambda_0$ (thường là $\lambda \to +\infty$), ký hiệu $f(\lambda) \sim g(\lambda)$, nếu:
> $$ \lim_{\lambda \to \lambda_0} \frac{f(\lambda)}{g(\lambda)} = 1 $$

> **Định nghĩa Chuỗi Tiệm Cận (Poincaré Asymptotic Series)**:
> Cho dãy thang tiệm cận $\{\phi_n(\lambda)\}$ thỏa mãn $\phi_{n+1}(\lambda) = o(\phi_n(\lambda))$ khi $\lambda \to \infty$ (thường là $\phi_n(\lambda) = \lambda^{-n}$).
> Chuỗi hình thức $\sum_{n=0}^\infty a_n \phi_n(\lambda)$ được gọi là **khai triển tiệm cận** của $f(\lambda)$, ký hiệu:
> $$ f(\lambda) \sim \sum_{n=0}^\infty a_n \phi_n(\lambda) \quad (\lambda \to \infty) $$
> nếu với mọi số nguyên $N \ge 0$, sai số thỏa mãn:
> $$ f(\lambda) - \sum_{n=0}^N a_n \phi_n(\lambda) = O(\phi_{N+1}(\lambda)) = o(\phi_N(\lambda)) \quad (\lambda \to \infty) $$
> *Chú ý cốt lõi*: Chuỗi tiệm cận **không nhất thiết phải hội tụ** với bất kỳ $\lambda$ cố định nào! Với $\lambda$ đủ lớn, tổng của một vài số hạng đầu tiên cho độ xấp xỉ cực kỳ chính xác.

---

### 2.2. Phương Pháp Laplace (Laplace's Method)

Xét tích phân dạng Laplace với tham số lớn $\lambda > 0$:
$$ I(\lambda) = \int_a^b g(x) e^{-\lambda f(x)} dx $$
trong đó $f, g$ là các hàm số thực khả vi liên tục trên $[a, b]$ và $f(x)$ đạt giá trị nhỏ nhất toàn cục duy nhất trên $[a, b]$.

> [!theorem] **Trường Hợp 1: Cực Tiểu Toàn Cục Nằm Bên Trong Khoảng $(a, b)$**
> Giả sử $f(x)$ đạt cực tiểu duy nhất tại điểm trong $x_0 \in (a, b)$ với:
> $$ f'(x_0) = 0, \qquad f''(x_0) > 0, \qquad g(x_0) \neq 0 $$
> Khi đó:
> $$ I(\lambda) \sim g(x_0) e^{-\lambda f(x_0)} \sqrt{\frac{2\pi}{\lambda f''(x_0)}} \quad (\lambda \to +\infty) $$
> *Cơ chế giải tích*: Khi $\lambda \to \infty$, thừa số $e^{-\lambda f(x)}$ tập trung hầu hết khối lượng diện tích trong một lân cận cực nhỏ $|x - x_0| \le \lambda^{-1/2 + \delta}$. Khai triển Taylor:
> $$ f(x) \approx f(x_0) + \frac{1}{2} f''(x_0)(x - x_0)^2, \qquad g(x) \approx g(x_0) $$
> Tích phân đưa về tích phân chuẩn tắc Gauss: $\int_{-\infty}^{+\infty} e^{-\frac{1}{2} \lambda f''(x_0) u^2} du = \sqrt{\frac{2\pi}{\lambda f''(x_0)}}$.

> [!theorem] **Trường Hợp 2: Cực Tiểu Nằm Tại Mút Biên với Đạo Hàm Cấp 1 Không Triệt Tiêu**
> Giả sử $f(x)$ đạt cực tiểu duy nhất tại mút trái $x = a$ và:
> $$ f'(a) > 0, \qquad g(a) \neq 0 $$
> Khi đó:
> $$ I(\lambda) \sim \frac{g(a) e^{-\lambda f(a)}}{\lambda f'(a)} \quad (\lambda \to +\infty) $$
> *Cơ chế*: $f(x) \approx f(a) + f'(a)(x - a)$, tích phân đưa về $\int_0^\infty e^{-\lambda f'(a) u} du = \frac{1}{\lambda f'(a)}$.

> [!theorem] **Trường Hợp 3: Cực Tiểu Nằm Tại Mút Biên với Đạo Hàm Cấp 1 Triệt Tiêu**
> Giả sử $f(x)$ đạt cực tiểu duy nhất tại mút trái $x = a$ với:
> $$ f'(a) = 0, \qquad f''(a) > 0, \qquad g(a) \neq 0 $$
> Khi đó:
> $$ I(\lambda) \sim \frac{1}{2} g(a) e^{-\lambda f(a)} \sqrt{\frac{2\pi}{\lambda f''(a)}} \quad (\lambda \to +\infty) $$
> *Hệ số $1/2$*: Vì tích phân chỉ lấy trên nửa khoảng $[a, b]$, tích phân Gauss chỉ lấy một nửa từ $0$ đến $+\infty$.

> [!theorem] **Trường Hợp 4: Cực Tiểu Bậc Cao $2k$**
> Nếu tại điểm trong $x_0 \in (a, b)$, các đạo hàm triệt tiêu đến cấp $2k - 1$:
> $$ f'(x_0) = f''(x_0) = \dots = f^{(2k-1)}(x_0) = 0, \qquad f^{(2k)}(x_0) > 0 $$
> Khi đó:
> $$ I(\lambda) \sim \frac{2 \, \Gamma(1 + 1/2k)}{\left( \frac{\lambda f^{(2k)}(x_0)}{(2k)!} \right)^{1/2k}} g(x_0) e^{-\lambda f(x_0)} \quad (\lambda \to +\infty) $$

---

### 2.3. Bổ Đề Watson (Watson's Lemma)

Bổ đề Watson là công cụ vạn năng cung cấp toàn bộ chuỗi khai triển tiệm cận cho các tích phân dạng biến đổi Laplace.

> [!theorem] **Bổ Đề Watson (Watson's Lemma)**
> Xét tích phân:
> $$ I(\lambda) = \int_0^\infty t^\alpha g(t) e^{-\lambda t} dt \quad (\lambda > 0) $$
> Giả sử:
> 1. $\alpha > -1$.
> 2. Tích phân hội tụ tuyệt đối với $\lambda$ đủ lớn (tức $|g(t)| \le M e^{c t}$ khi $t \to \infty$).
> 3. Hàm $g(t)$ có khai triển chuỗi lũy thừa (hoặc chuỗi tiệm cận) khi $t \to 0^+$:
>    $$ g(t) \sim \sum_{n=0}^\infty a_n t^{\beta_n}, \qquad \text{với } 0 \le \beta_0 < \beta_1 < \beta_2 < \dots $$
> Khi đó, tích phân $I(\lambda)$ có khai triển tiệm cận đầy đủ khi $\lambda \to +\infty$:
> $$ I(\lambda) \sim \sum_{n=0}^\infty a_n \frac{\Gamma(\alpha + \beta_n + 1)}{\lambda^{\alpha + \beta_n + 1}} $$
> Đặc biệt, khi $g(t) = \sum_{n=0}^\infty a_n t^n$ và $\alpha = 0$:
> $$ \int_0^\infty g(t) e^{-\lambda t} dt \sim \sum_{n=0}^\infty a_n \frac{n!}{\lambda^{n+1}} = \frac{a_0}{\lambda} + \frac{a_1}{\lambda^2} + \frac{2! a_2}{\lambda^3} + \dots $$

---

### 2.4. Phương Pháp Pha Dừng (Method of Stationary Phase)

Dùng cho các tích phân dao động nhanh phát sinh trong giải tích Fourier và cơ học sóng:
$$ I(\lambda) = \int_a^b g(x) e^{i \lambda f(x)} dx \quad (\lambda \to +\infty) $$
với $f, g$ thực và $f$ trơn.
- **Nguyên lý Riemann-Lebesgue**: Nếu $f'(x) \neq 0$ trên toàn đoạn $[a, b]$, dao động nhanh khử lẫn nhau và:
  $$ I(\lambda) = O\left(\frac{1}{\lambda}\right) $$
- **Đóng góp từ Điểm dừng (Stationary Point)**: Điểm mà tại đó pha không đổi, tức $f'(x_0) = 0$.

> [!theorem] **Công Thức Pha Dừng (Kelvin)**
> Giả sử $f(x)$ có đúng một điểm dừng duy nhất $x_0 \in (a, b)$ thỏa mãn $f'(x_0) = 0$ và $f''(x_0) \neq 0$. Khi đó:
> $$ I(\lambda) = g(x_0) e^{i \lambda f(x_0)} e^{i \frac{\pi}{4} \operatorname{sgn}(f''(x_0))} \sqrt{\frac{2\pi}{\lambda |f''(x_0)|}} + O\left(\frac{1}{\lambda}\right) \quad (\lambda \to +\infty) $$

---

### 2.5. Công Thức Tiệm Cận Stirling Cho Hàm Gamma

Hàm Gamma được xác định bởi:
$$ \Gamma(\lambda + 1) = \int_0^\infty t^\lambda e^{-t} dt = \int_0^\infty e^{\lambda \ln t - t} dt $$
Đổi biến $t = \lambda x$:
$$ \Gamma(\lambda + 1) = \lambda^{\lambda + 1} \int_0^\infty e^{-\lambda (x - \ln x)} dx $$
Hàm số $f(x) = x - \ln x$ có cực tiểu duy nhất tại $x_0 = 1$ với $f(1) = 1, f'(1) = 0, f''(1) = 1$.
Áp dụng Phương pháp Laplace:
$$ \int_0^\infty e^{-\lambda (x - \ln x)} dx \sim e^{-\lambda} \sqrt{\frac{2\pi}{\lambda \cdot 1}} = \sqrt{\frac{2\pi}{\lambda}} e^{-\lambda} $$
Do đó:
$$ \Gamma(\lambda + 1) \sim \lambda^{\lambda + 1} \sqrt{\frac{2\pi}{\lambda}} e^{-\lambda} = \sqrt{2\pi \lambda} \left(\frac{\lambda}{e}\right)^\lambda $$

> [!theorem] **Công Thức Khai Triển Stirling Bậc Cao**
> Khi $\lambda \to +\infty$:
> $$ \Gamma(\lambda + 1) = \sqrt{2\pi \lambda} \left(\frac{\lambda}{e}\right)^\lambda \left( 1 + \frac{1}{12\lambda} + \frac{1}{288\lambda^2} - \frac{139}{51840\lambda^3} + O\left(\frac{1}{\lambda^4}\right) \right) $$

---

## 3. THUẬT TOÁN PHÂN LOẠI & QUY TRÌNH GIẢI

```mermaid
graph TD
    A[Tích phân tham số lớn I lambda khi lambda -> vô cùng] --> B{Hàm mũ là thực e^-lambda f hay phức e^i lambda f?}
    B -- Dao động phức e^i lambda f --> C[Phương pháp Pha dừng: Tìm f' x_0 = 0]
    B -- Hàm suy giảm thực e^-lambda f --> D{Cực tiểu toàn cục của f x nằm ở đâu?}
    D -- Cực tiểu nội x_0 in a, b --> E[f' x_0 = 0, f'' x_0 > 0: Laplace nội sqrt 2pi / lambda f'']
    D -- Cực tiểu tại biên x = a --> F{Đạo hàm tại biên f' a như thế nào?}
    F -- f' a > 0 --> G[Tiệm cận bậc 1/lambda: g a e^-lambda f a / lambda f' a]
    F -- f' a = 0, f'' a > 0 --> H[Laplace biên: 1/2 nhân công thức Laplace nội]
    D -- Tích phân có dạng chuẩn int t^alpha g t e^-lambda t dt --> I[Bổ đề Watson: Khai triển g t tại 0, tích phân ra Gamma]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Phương Pháp Laplace cho Cực Tiểu Nội
> **Đề bài**: Tìm số hạng tiệm cận dẫn đầu khi $\lambda \to +\infty$ của tích phân:
> $$ I(\lambda) = \int_{-1}^2 \cos(x) e^{-\lambda (x^4 - 2x^2)} dx $$
> 
> **Lời giải**:
> 1. Xác định hàm số ở số mũ: $f(x) = x^4 - 2x^2$ và hàm biên độ: $g(x) = \cos(x)$.
> 2. Tìm các điểm cực tiểu của $f(x)$ trên đoạn $[-1, 2]$:
>    $$ f'(x) = 4x^3 - 4x = 4x(x^2 - 1) = 0 \iff x \in \{-1, 0, 1\} $$
>    Tính giá trị của $f(x)$ tại các điểm dừng và mút biên:
>    - $f(0) = 0$ (cực đại địa phương).
>    - $f(-1) = 1 - 2 = -1$ (mút biên trái).
>    - $f(1) = 1 - 2 = -1$ (cực tiểu địa phương nội).
>    - $f(2) = 16 - 8 = 8$ (mút biên phải).
> 3. Điểm cực tiểu toàn cục:
>    Hàm $f(x)$ đạt giá trị nhỏ nhất bằng $-1$ tại hai điểm: $x_1 = -1$ (mút biên) và $x_2 = 1$ (điểm trong).
>    - **Tại điểm trong $x_2 = 1$**:
>      $f'(1) = 0$, $f''(x) = 12x^2 - 4 \implies f''(1) = 8 > 0$.
>      Đóng góp Laplace nội:
>      $$ I_1(\lambda) \sim g(1) e^{-\lambda f(1)} \sqrt{\frac{2\pi}{\lambda f''(1)}} = \cos(1) e^\lambda \sqrt{\frac{2\pi}{8\lambda}} = \cos(1) e^\lambda \sqrt{\frac{\pi}{4\lambda}} $$
>    - **Tại mút biên $x_1 = -1$**:
>      Chú ý rằng $f'(-1) = 0$ và $f''(-1) = 8 > 0$.
>      Vì $-1$ là mút biên trái và $f'(-1) = 0$, đóng góp tại $-1$ là trường hợp Laplace mút biên (nhận hệ số $1/2$):
>      $$ I_2(\lambda) \sim \frac{1}{2} g(-1) e^{-\lambda f(-1)} \sqrt{\frac{2\pi}{\lambda f''(-1)}} = \frac{1}{2} \cos(-1) e^\lambda \sqrt{\frac{\pi}{4\lambda}} = \frac{1}{2} \cos(1) e^\lambda \sqrt{\frac{\pi}{4\lambda}} $$
> 4. Tổng đóng góp tiệm cận từ cả hai điểm:
>    $$ I(\lambda) \sim I_1(\lambda) + I_2(\lambda) = \left( 1 + \frac{1}{2} \right) \cos(1) e^\lambda \sqrt{\frac{\pi}{4\lambda}} = \frac{3}{2} \cos(1) e^\lambda \cdot \frac{\sqrt{\pi}}{2\sqrt{\lambda}} = \frac{3\sqrt{\pi} \cos(1)}{4} \frac{e^\lambda}{\sqrt{\lambda}} $$
> 
> **Kết luận**: $I(\lambda) \sim \frac{3\sqrt{\pi} \cos(1)}{4} \frac{e^\lambda}{\sqrt{\lambda}}$ khi $\lambda \to +\infty$.

---

### Ví dụ 2: Ứng Dụng Bổ Đề Watson Khai Triển Tiệm Cận Đầy Đủ
> **Đề bài**: Tìm khai triển tiệm cận đến cấp $O(\lambda^{-3})$ của tích phân:
> $$ I(\lambda) = \int_0^\infty \frac{e^{-\lambda t}}{1 + t^2} dt \quad (\lambda \to +\infty) $$
> 
> **Lời giải**:
> 1. Đưa về dạng chuẩn của Bổ đề Watson:
>    $$ I(\lambda) = \int_0^\infty g(t) e^{-\lambda t} dt, \qquad \text{với } g(t) = \frac{1}{1 + t^2}, \ \alpha = 0 $$
> 2. Khai triển Maclaurin của hàm biên độ $g(t)$ khi $t \to 0^+$:
>    $$ g(t) = \frac{1}{1 + t^2} = 1 - t^2 + t^4 - t^6 + \dots = \sum_{n=0}^\infty (-1)^n t^{2n} $$
> 3. Tích phân từng số hạng theo Bổ đề Watson:
>    - Số hạng $n = 0$: $a_0 = 1, \beta_0 = 0 \implies \int_0^\infty 1 \cdot e^{-\lambda t} dt = \frac{\Gamma(1)}{\lambda} = \frac{1}{\lambda}$.
>    - Số hạng $n = 1$: $a_1 = -1, \beta_1 = 2 \implies \int_0^\infty (-t^2) e^{-\lambda t} dt = -\frac{\Gamma(3)}{\lambda^3} = -\frac{2!}{\lambda^3} = -\frac{2}{\lambda^3}$.
>    - Số hạng $n = 2$: $a_2 = 1, \beta_2 = 4 \implies \int_0^\infty t^4 e^{-\lambda t} dt = \frac{\Gamma(5)}{\lambda^5} = \frac{4!}{\lambda^5} = \frac{24}{\lambda^5}$.
> 4. Tổng hợp chuỗi tiệm cận:
>    $$ I(\lambda) \sim \frac{1}{\lambda} - \frac{2}{\lambda^3} + \frac{24}{\lambda^5} - \dots + (-1)^n \frac{(2n)!}{\lambda^{2n+1}} + \dots $$
> 
> **Kết luận**: Khai triển tiệm cận đến cấp $O(\lambda^{-3})$ là:
> $$ I(\lambda) = \frac{1}{\lambda} - \frac{2}{\lambda^3} + O\left(\frac{1}{\lambda^5}\right) \quad (\lambda \to +\infty) $$

---

### Ví dụ 3: Phương Pháp Pha Dừng cho Tích Phân Dao Động
> **Đề bài**: Tìm số hạng tiệm cận dẫn đầu của tích phân Airy dao động:
> $$ I(\lambda) = \int_{-\infty}^{+\infty} \cos\left( \lambda \left( \frac{x^3}{3} - x \right) \right) dx \quad (\lambda \to +\infty) $$
> 
> **Lời giải**:
> 1. Chuyển sang phần thực của tích phân phức:
>    $$ I(\lambda) = \operatorname{Re} \left[ \int_{-\infty}^{+\infty} e^{i \lambda f(x)} dx \right], \qquad \text{với } f(x) = \frac{x^3}{3} - x $$
> 2. Tìm các điểm dừng của pha $f(x)$:
>    $$ f'(x) = x^2 - 1 = 0 \iff x_1 = 1, \quad x_2 = -1 $$
> 3. Tính các đạo hàm cấp hai tại hai điểm dừng:
>    - Tại $x_1 = 1$: $f(1) = \frac{1}{3} - 1 = -\frac{2}{3}$; $f''(x) = 2x \implies f''(1) = 2 > 0$ ($\operatorname{sgn}(f''(1)) = +1$).
>    - Tại $x_2 = -1$: $f(-1) = -\frac{1}{3} + 1 = \frac{2}{3}$; $f''(-1) = -2 < 0$ ($\operatorname{sgn}(f''(-1)) = -1$).
> 4. Áp dụng công thức Pha Dừng tại từng điểm:
>    - Đóng góp từ $x_1 = 1$:
>      $$ J_1(\lambda) \sim e^{i \lambda (-2/3)} e^{i \pi/4} \sqrt{\frac{2\pi}{2\lambda}} = \sqrt{\frac{\pi}{\lambda}} e^{i \left( -\frac{2\lambda}{3} + \frac{\pi}{4} \right)} $$
>    - Đóng góp từ $x_2 = -1$:
>      $$ J_2(\lambda) \sim e^{i \lambda (2/3)} e^{-i \pi/4} \sqrt{\frac{2\pi}{2\lambda}} = \sqrt{\frac{\pi}{\lambda}} e^{i \left( \frac{2\lambda}{3} - \frac{\pi}{4} \right)} $$
> 5. Cộng hai đóng góp và lấy phần thực:
>    $$ J(\lambda) \sim \sqrt{\frac{\pi}{\lambda}} \left[ e^{i \left( \frac{2\lambda}{3} - \frac{\pi}{4} \right)} + e^{-i \left( \frac{2\lambda}{3} - \frac{\pi}{4} \right)} \right] = 2\sqrt{\frac{\pi}{\lambda}} \cos\left( \frac{2\lambda}{3} - \frac{\pi}{4} \right) $$
> 
> **Kết luận**: $I(\lambda) \sim 2\sqrt{\frac{\pi}{\lambda}} \cos\left( \frac{2\lambda}{3} - \frac{\pi}{4} \right)$ khi $\lambda \to +\infty$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Khai Triển Tiệm Cận**
> - ❌ **Quên kiểm tra tính duy nhất của điểm cực tiểu**: Nếu $f(x)$ đạt cực tiểu tại nhiều điểm phân biệt, phải cộng đóng góp của TẤT CẢ các điểm cực tiểu đó lại.
> - ❌ **Quên hệ số $1/2$ khi cực tiểu nằm tại mút biên**: Nếu cực tiểu ở mút biên $a$ và $f'(a) = 0, f''(a) > 0$, tích phân chỉ lấy nửa bên phải của phân phối Gauss, do đó công thức phải nhân thêm hệ số $1/2$!
> - ❌ **Nhầm lẫn giữa trường hợp $f'(a) > 0$ và $f'(a) = 0$ tại biên**:
>   - Nếu $f'(a) > 0$: Tiệm cận giảm theo cấp $\frac{1}{\lambda}$.
>   - Nếu $f'(a) = 0, f''(a) > 0$: Tiệm cận giảm theo cấp $\frac{1}{\sqrt{\lambda}}$.
> - ❌ **Đồng nhất chuỗi tiệm cận với chuỗi hội tụ**: Chuỗi tiệm cận $\sum a_n \lambda^{-n}$ hầu như luôn phân kỳ với mọi $\lambda$ cố định (bán kính hội tụ bằng 0). Đừng cố tính tổng vô hạn bằng tiêu chuẩn chuỗi số!
> - ❌ **Sai dấu trong pha dừng**: Pha phụ thêm là $e^{i \frac{\pi}{4} \operatorname{sgn}(f''(x_0))}$, nếu $f'' < 0$ thì góc pha là $-\pi/4$.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho tích phân $I(\lambda) = \int_0^1 (1 - x^2)^\lambda dx$ với $\lambda > 0$.
> 1. Đưa tích phân về dạng Laplace.
> 2. Tìm số hạng tiệm cận dẫn đầu của $I(\lambda)$ khi $\lambda \to +\infty$.
> 3. So sánh kết quả tiệm cận với giá trị chính xác qua hàm Beta $B(p, q)$.
> 
> **Lời giải**:
> 1. **Đưa về dạng chuẩn Laplace**:
>    - Ta viết lại hàm dưới dấu tích phân dưới dạng hàm số mũ:
>      $$ (1 - x^2)^\lambda = e^{\lambda \ln(1 - x^2)} = e^{-\lambda [-\ln(1 - x^2)]} $$
>    - Đặt $f(x) = -\ln(1 - x^2)$ trên $[0, 1)$ và $g(x) = 1$.
>    - Khi đó tích phân có dạng Laplace:
>      $$ I(\lambda) = \int_0^1 e^{-\lambda f(x)} dx $$
> 
> 2. **Tìm số hạng tiệm cận dẫn đầu**:
>    - Khảo sát hàm số $f(x) = -\ln(1 - x^2)$ trên $[0, 1)$:
>      $$ f'(x) = \frac{2x}{1 - x^2} > 0 \quad (\forall x \in (0, 1)) $$
>      Hàm $f(x)$ đồng biến ngặt trên $[0, 1)$, do đó $f(x)$ đạt cực tiểu duy nhất trên $[0, 1)$ tại mút biên trái $x = 0$ với giá trị nhỏ nhất $f(0) = -\ln(1) = 0$.
>    - Tính các đạo hàm tại mút biên $x = 0$:
>      $$ f'(0) = 0 $$
>      $$ f''(x) = \frac{2(1 - x^2) - 2x(-2x)}{(1 - x^2)^2} = \frac{2 + 2x^2}{(1 - x^2)^2} \implies f''(0) = 2 > 0 $$
>    - Vì cực tiểu nằm tại mút biên trái với $f'(0) = 0$ và $f''(0) = 2 > 0$, áp dụng **Công thức Laplace cho mút biên**:
>      $$ I(\lambda) \sim \frac{1}{2} g(0) e^{-\lambda f(0)} \sqrt{\frac{2\pi}{\lambda f''(0)}} $$
>      Thay các giá trị $g(0) = 1, f(0) = 0, f''(0) = 2$:
>      $$ I(\lambda) \sim \frac{1}{2} \cdot 1 \cdot e^0 \cdot \sqrt{\frac{2\pi}{\lambda \cdot 2}} = \frac{1}{2} \sqrt{\frac{\pi}{\lambda}} = \frac{\sqrt{\pi}}{2\sqrt{\lambda}} \quad (\lambda \to +\infty) $$
> 
> 3. **Kiểm tra và so sánh với giá trị chính xác qua hàm Beta**:
>    - Đổi biến $u = x^2 \implies x = u^{1/2}, dx = \frac{1}{2} u^{-1/2} du$:
>      $$ I(\lambda) = \int_0^1 (1 - u)^\lambda \cdot \frac{1}{2} u^{-1/2} du = \frac{1}{2} \int_0^1 u^{\frac{1}{2} - 1} (1 - u)^{(\lambda + 1) - 1} du = \frac{1}{2} B\left(\frac{1}{2}, \lambda + 1\right) $$
>    - Biểu diễn qua hàm Gamma:
>      $$ I(\lambda) = \frac{1}{2} \frac{\Gamma(1/2) \Gamma(\lambda + 1)}{\Gamma(\lambda + 3/2)} = \frac{\sqrt{\pi}}{2} \frac{\Gamma(\lambda + 1)}{\Gamma(\lambda + 3/2)} $$
>    - Áp dụng hệ quả của công thức tiệm cận Stirling: $\frac{\Gamma(\lambda + a)}{\Gamma(\lambda + b)} \sim \lambda^{a - b}$ khi $\lambda \to \infty$.
>      Ở đây $a = 1, b = 3/2 \implies a - b = -1/2$:
>      $$ \frac{\Gamma(\lambda + 1)}{\Gamma(\lambda + 3/2)} \sim \lambda^{-1/2} = \frac{1}{\sqrt{\lambda}} $$
>    - Do đó:
>      $$ I(\lambda) = \frac{\sqrt{\pi}}{2} \frac{\Gamma(\lambda + 1)}{\Gamma(\lambda + 3/2)} \sim \frac{\sqrt{\pi}}{2\sqrt{\lambda}} $$
>      Kết quả hoàn toàn trùng khớp tuyệt đối!
> 
> **Kết luận**: $I(\lambda) \sim \frac{\sqrt{\pi}}{2\sqrt{\lambda}}$ khi $\lambda \to +\infty$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Asymptotic-Expansion]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **Chuyên đề Tích phân Suy rộng**: [[Pattern-GT-Improper-Integral]]
- **Chuyên đề Tích phân Phụ thuộc Tham số**: [[Pattern-GT-Parametric-Integral]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]
