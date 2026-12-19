---
title: "[Pattern] Tích Phân Suy Rộng - Tiêu Chuẩn Hội Tụ, Hàm Gamma, Beta & Tích Phân Frullani"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern] Tích phân suy rộng"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Improper-Integral]]"
  - "[[Pattern-GT-Parametric-Integral]]"
  - "[[Pattern-GT-Double-Integral-Change-Order]]"
priority: core
study_status: todo
---

# 📐 TÍCH PHÂN SUY RỘNG (IMPROPER INTEGRALS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững toàn bộ hệ thống lý thuyết giải tích về tích phân suy rộng loại 1 (khoảng vô hạn $[a, +\infty)$) và loại 2 (hàm không bị chặn tại điểm kỳ dị mút khoảng): Định nghĩa giá trị chính Cauchy (Cauchy Principal Value), Tiêu chuẩn so sánh lớn bé (Direct Comparison Test), Tiêu chuẩn so sánh giới hạn (Limit Comparison Test), Chuẩn thang đo $p$-test cơ bản và tích phân Bertrand $\int \frac{dx}{x^p (\ln x)^q}$, Tiêu chuẩn Dirichlet và Abel cho tích phân dao động hội tụ có điều kiện, Các hàm đặc biệt kinh điển (Hàm Euler Gamma $\Gamma(p)$, Hàm Beta $B(p, q)$, Công thức phản xạ Euler $\Gamma(p)\Gamma(1-p) = \frac{\pi}{\sin(\pi p)}$), Tích phân Frullani $\int_0^\infty \frac{f(ax)-f(bx)}{x}dx$, và Tích phân Gauss. Pattern **trọng tâm với tần suất xuất hiện cực lớn trong đề thi OLP Sinh viên toàn quốc** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 4-5).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Tích phân suy rộng (Improper integral), loại 1 (cận vô cực $\int_a^{+\infty} f(x) dx$), loại 2 (điểm kỳ dị $\int_a^b \frac{dx}{(x-a)^p}$), hội tụ tuyệt đối (Absolute convergence - $\int |f| < \infty$), hội tụ có điều kiện (Conditional convergence), tiêu chuẩn $p$-test, tích phân Bertrand ($\int \frac{dx}{x^p \ln^q x}$), tiêu chuẩn so sánh tương đương ($f(x) \sim g(x)$), tiêu chuẩn Dirichlet tích phân, tiêu chuẩn Abel, hàm Euler Gamma ($\Gamma(p)$), hàm Beta ($B(p, q)$), công thức phản xạ Euler, tích phân Frullani, giá trị chính Cauchy (V.P. hay P.V.).
- **Dạng toán OLP thường gặp**:
  - Xét sự hội tụ tuyệt đối và bán hội tụ (hội tụ có điều kiện) của tích phân hàm dao động $\int_1^{+\infty} \frac{\sin x}{x^p} dx$, $\int_0^{+\infty} \frac{\cos(x^2)}{x^p} dx$
  - Biện luận sự hội tụ của tích phân phụ thuộc tham số $p, q$ tại điểm kỳ dị hỗn hợp vừa ở $0$ vừa ở $+\infty$: $\int_0^{+\infty} \frac{x^{p-1}}{1 + x^q} dx$
  - Tính chính xác giá trị tích phân bằng hàm Gamma và Beta: đổi biến đưa về $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$
  - Tính các tích phân phân nhánh dạng tỉ số sai phân qua công thức Frullani: $\int_0^{+\infty} \frac{e^{-ax} - e^{-bx}}{x} dx = \ln(b/a)$
  - Chứng minh sự phân kỳ của tích phân trị tuyệt đối $\int_1^{+\infty} \frac{|\sin x|}{x} dx = +\infty$ bằng đánh giá $\sin^2 x \ge \frac{1 - \cos(2x)}{2}$

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định Nghĩa Tích Phân Suy Rộng Loại 1 và Loại 2

#### 1. Loại 1: Cận Vô Hạn
Cho hàm số $f$ khả tích trên mọi đoạn $[a, A]$ với $A > a$. Tích phân suy rộng của $f$ trên $[a, +\infty)$ được định nghĩa là giới hạn:
$$ \int_a^{+\infty} f(x) dx = \lim_{A \to +\infty} \int_a^A f(x) dx $$
Nếu giới hạn tồn tại hữu hạn, ta nói tích phân **hội tụ**. Ngược lại, tích phân **phân kỳ**.

#### 2. Loại 2: Điểm Kỳ Dị Tại Mút Biên
Cho $f$ khả tích trên $[a, b - \varepsilon]$ với mọi $\varepsilon \in (0, b - a)$, nhưng không bị chặn khi $x \to b^-$:
$$ \int_a^b f(x) dx = \lim_{\varepsilon \to 0^+} \int_a^{b - \varepsilon} f(x) dx $$

> [!warning] **Quy Tắc Tách Điểm Kỳ Dị**
> Nếu tích phân có nhiều điểm kỳ dị (ví dụ cả hai cận là $\pm\infty$ hoặc có điểm kỳ dị ở trong miền lấy tích phân), BẮT BUỘC phải chia tích phân thành các tích phân thành phần sao cho mỗi thành phần **chỉ chứa đúng một điểm kỳ dị duy nhất**. Tích phân ban đầu hội tụ KHI VÀ CHỈ KHI **tất cả** các tích phân thành phần đều hội tụ!

---

### 2.2. Thang Đo Chuẩn $p$-Test & Tích Phân Bertrand

| Thang đo chuẩn | Miền tích phân | Điểm kỳ dị | Điều kiện hội tụ | Điều kiện phân kỳ |
|----------------|----------------|------------|-------------------|-------------------|
| **$p$-test vô hạn** | $\int_a^{+\infty} \frac{dx}{x^p}$ ($a > 0$) | $+\infty$ | **$p > 1$** | $p \le 1$ |
| **$p$-test điểm 0** | $\int_0^b \frac{dx}{x^p}$ ($b > 0$) | $0^+$ | **$p < 1$** | $p \ge 1$ |
| **$p$-test mút $a$** | $\int_a^b \frac{dx}{(x - a)^p}$ | $a^+$ | **$p < 1$** | $p \ge 1$ |
| **Bertrand vô hạn** | $\int_e^{+\infty} \frac{dx}{x^p (\ln x)^q}$ | $+\infty$ | $p > 1$ (mọi $q$) hoặc ($p = 1$ và $q > 1$) | $p < 1$ hoặc ($p = 1$ và $q \le 1$) |
| **Bertrand điểm 0** | $\int_0^{1/e} \frac{dx}{x^p \vert\ln x\vert^q}$ | $0^+$ | $p < 1$ (mọi $q$) hoặc ($p = 1$ và $q > 1$) | $p > 1$ hoặc ($p = 1$ và $q \le 1$) |

---

### 2.3. Các Tiêu Chuẩn Hội Tụ Cho Hàm Số Không Âm ($f(x) \ge 0$)

1. **Tiêu chuẩn So sánh Trực tiếp (Direct Comparison Test)**:
   Giả sử $0 \le f(x) \le g(x)$ với mọi $x \ge a$.
   - Nếu $\int_a^{+\infty} g(x) dx$ hội tụ $\implies \int_a^{+\infty} f(x) dx$ hội tụ.
   - Nếu $\int_a^{+\infty} f(x) dx$ phân kỳ $\implies \int_a^{+\infty} g(x) dx$ phân kỳ.

2. **Tiêu chuẩn So sánh Giới hạn (Limit Comparison Test)**:
   Cho $f(x) \ge 0, g(x) > 0$. Giả sử $\lim_{x \to +\infty} \frac{f(x)}{g(x)} = k$.
   - Nếu $0 < k < +\infty$: $\int_a^{+\infty} f(x) dx$ và $\int_a^{+\infty} g(x) dx$ **cùng hội tụ hoặc cùng phân kỳ**.
   - Nếu $k = 0$: $\int g$ hội tụ $\implies \int f$ hội tụ.
   - Nếu $k = +\infty$: $\int g$ phân kỳ $\implies \int f$ phân kỳ.

---

### 2.4. Tiêu Chuẩn Hội Tụ Hàm Dấu Biến Thiên: Dirichlet & Abel

Dành cho các tích phân dao động không hội tụ tuyệt đối:

> [!theorem] **Tiêu Chuẩn Dirichlet Cho Tích Phân Suy Rộng**
> Tích phân $\int_a^{+\infty} f(x) g(x) dx$ hội tụ nếu thỏa mãn đồng thời hai điều kiện:
> 1. Hàm nguyên $F(x) = \int_a^x f(t) dt$ bị chặn trên $[a, +\infty)$ (tồn tại $M > 0$ sao cho $|F(x)| \le M$ với mọi $x \ge a$).
> 2. Hàm $g(x)$ đơn điệu trên $[a, +\infty)$ và $\lim_{x \to +\infty} g(x) = 0$.
> 
> *Ví dụ kinh điển*: $\int_1^{+\infty} \frac{\sin x}{x^p} dx$ hội tụ với mọi $p > 0$ (chọn $f(x) = \sin x$ có nguyên hàm bị chặn, $g(x) = 1/x^p \searrow 0$).

> [!theorem] **Tiêu Chuẩn Abel Cho Tích Phân Suy Rộng**
> Tích phân $\int_a^{+\infty} f(x) g(x) dx$ hội tụ nếu:
> 1. Tích phân suy rộng $\int_a^{+\infty} f(x) dx$ hội tụ.
> 2. Hàm $g(x)$ đơn điệu và bị chặn trên $[a, +\infty)$.

---

### 2.5. Các Hàm Đặc Biệt Cốt Lõi: Gamma, Beta & Frullani

#### 1. Hàm Euler Gamma
$$ \Gamma(p) = \int_0^{+\infty} x^{p-1} e^{-x} dx \qquad (p > 0) $$
- **Hệ thức truy hồi**: $\Gamma(p + 1) = p \Gamma(p)$.
- **Với số nguyên dương**: $\Gamma(n + 1) = n!$ (với $n \in \mathbb{N}$).
- **Giá trị nửa nguyên**: $\Gamma(1/2) = \sqrt{\pi}$.
- **Công thức phản xạ Euler (Euler's Reflection Formula)**:
  $$ \Gamma(p) \Gamma(1 - p) = \frac{\pi}{\sin(\pi p)} \qquad (\forall p \in (0, 1)) $$

#### 2. Hàm Euler Beta
$$ B(p, q) = \int_0^1 x^{p-1} (1 - x)^{q-1} dx \qquad (p > 0, q > 0) $$
- **Dạng lượng giác**: $B(p, q) = 2 \int_0^{\pi/2} \sin^{2p-1}\theta \cos^{2q-1}\theta d\theta$.
- **Dạng nửa trục vô hạn**: $B(p, q) = \int_0^{+\infty} \frac{t^{p-1}}{(1 + t)^{p+q}} dt$.
- **Hệ thức liên hệ cơ bản**:
  $$ B(p, q) = \frac{\Gamma(p) \Gamma(q)}{\Gamma(p + q)} $$

#### 3. Công Thức Tích Phân Frullani
Cho hàm số $f$ liên tục trên $[0, +\infty)$, tồn tại giới hạn hữu hạn $f(+\infty) = \lim_{x \to +\infty} f(x)$. Với mọi $a, b > 0$:
$$ \int_0^{+\infty} \frac{f(ax) - f(bx)}{x} dx = [f(0) - f(+\infty)] \ln\left( \frac{b}{a} \right) $$

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A["Tích phân suy rộng I = int_a^b f x dx"] --> B{"Xác định vị trí các điểm kỳ dị?"}
    B --> C["Phân chia miền tích phân: mỗi đoạn chỉ chứa 1 điểm kỳ dị duy nhất"]
    C --> D{"f x giữ nguyên dấu (không âm) hay đổi dấu dao động?"}
    D -- "Không âm: f x >= 0" --> E["Tìm VĐTN tương đương tại điểm kỳ dị: f x ~ C / (x-x0)^p hoặc C / x^p"]
    E --> F["So sánh với p-test hoặc Bertrand"]
    F --> G{"p < 1 (tại điểm hữu hạn) hoặc p > 1 (tại vô hạn)?"}
    G -- "Thỏa mãn" --> G1["Hội tụ tuyệt đối"]
    G -- "Không thỏa mãn" --> G2["Phân kỳ"]
    D -- "Đổi dấu dao động (sin x, cos x)" --> H{"Xét tính hội tụ tuyệt đối: int |f| dx"}
    H -- "int |f| < oo" --> H1["Hội tụ tuyệt đối"]
    H -- "int |f| = oo" --> H2["Dùng Dirichlet hoặc Abel để xét Bán hội tụ (Hội tụ có điều kiện)"]
    A -- "Bài toán tính giá trị cụ thể" --> I{"Dạng sai phân Frullani hay Gamma-Beta?"}
    I -- "Dạng [f(ax) - f(bx)]/x" --> I1["Áp dụng công thức Frullani: (f 0 - f oo) ln(b/a)"]
    I -- "Dạng lũy thừa x^(p-1) / (1+x^n)" --> I2["Đổi biến về hàm Beta B(p, q) rồi dùng công thức phản xạ Gamma"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Xét Sự Hội Tụ Tuyệt Đối & Điều Kiện Của Tích Phân Dirichlet
> **Đề bài**: Xét sự hội tụ và hội tụ tuyệt đối của tích phân suy rộng:
> $$ I = \int_1^{+\infty} \frac{\sin x}{x} dx $$
> 
> **Lời giải**:
> 1. **Chứng minh $I$ hội tụ bằng Tiêu chuẩn Dirichlet**:
>    - Đặt $f(x) = \sin x$ và $g(x) = \frac{1}{x}$.
>    - Hàm nguyên của $f(x)$ là $F(x) = \int_1^x \sin t dt = [-\cos t]_1^x = \cos 1 - \cos x$.
>    - Đánh giá độ lớn: $|F(x)| \le |\cos 1| + |\cos x| \le 1 + 1 = 2$ với mọi $x \ge 1$. Do đó hàm nguyên bị chặn.
>    - Hàm $g(x) = \frac{1}{x}$ là hàm đơn điệu giảm ngặt trên $[1, +\infty)$ và $\lim_{x \to +\infty} \frac{1}{x} = 0$.
>    - Theo Tiêu chuẩn Dirichlet, tích phân suy rộng $I = \int_1^{+\infty} \frac{\sin x}{x} dx$ **hội tụ**.
> 2. **Chứng minh $I$ không hội tụ tuyệt đối (phân kỳ tuyệt đối)**:
>    - Ta xét tích phân của giá trị tuyệt đối: $J = \int_1^{+\infty} \frac{|\sin x|}{x} dx$.
>    - Sử dụng bất đẳng thức lượng giác: $|\sin x| \ge \sin^2 x = \frac{1 - \cos(2x)}{2}$.
>    - Khi đó với mọi $A > 1$:
>      $$ \int_1^A \frac{|\sin x|}{x} dx \ge \frac{1}{2} \int_1^A \frac{dx}{x} - \frac{1}{2} \int_1^A \frac{\cos(2x)}{x} dx $$
>    - Xét số hạng thứ hai: Theo Dirichlet, tích phân $\int_1^{+\infty} \frac{\cos(2x)}{x} dx$ hội tụ về một số thực hữu hạn $L$.
>    - Xét số hạng thứ nhất: $\int_1^A \frac{dx}{x} = \ln A \to +\infty$ khi $A \to +\infty$.
>    - Suy ra $\lim_{A \to +\infty} \int_1^A \frac{|\sin x|}{x} dx = +\infty$.
>    - Vậy tích phân không hội tụ tuyệt đối.
> 
> **Kết luận**: Tích phân $I$ **hội tụ có điều kiện (bán hội tụ)**.

---

### Ví dụ 2: Tính Tích Phân Bằng Công Thức Frullani
> **Đề bài**: Cho $a, b > 0$. Tính tích phân suy rộng:
> $$ I = \int_0^{+\infty} \frac{e^{-ax} - e^{-bx}}{x} dx $$
> 
> **Lời giải**:
> 1. Nhận dạng tích phân Frullani: Biểu thức có dạng $\int_0^{+\infty} \frac{f(ax) - f(bx)}{x} dx$ với $f(t) = e^{-t}$.
> 2. Kiểm tra các điều kiện của Định lý Frullani:
>    - Hàm số $f(t) = e^{-t}$ liên tục trên toàn bộ $[0, +\infty)$.
>    - Giá trị tại gốc tọa độ: $f(0) = e^0 = 1$.
>    - Giới hạn tại vô cực: $f(+\infty) = \lim_{t \to +\infty} e^{-t} = 0$ (tồn tại hữu hạn).
> 3. Áp dụng trực tiếp công thức Frullani:
>    $$ I = [f(0) - f(+\infty)] \ln\left( \frac{b}{a} \right) = (1 - 0) \ln\left( \frac{b}{a} \right) = \ln\left( \frac{b}{a} \right) $$
> 
> **Kết luận**: $I = \ln\left( \frac{b}{a} \right)$.

---

### Ví dụ 3: Ứng Dụng Hàm Beta & Công Thức Phản Xạ Euler
> **Đề bài**: Tính tích phân suy rộng:
> $$ I = \int_0^{+\infty} \frac{dx}{1 + x^4} $$
> 
> **Lời giải**:
> 1. Thực hiện phép đổi biến: $x^4 = t \implies x = t^{1/4}, dx = \frac{1}{4} t^{-3/4} dt$.
>    Khi $x = 0 \implies t = 0$; khi $x \to +\infty \implies t \to +\infty$.
> 2. Thay vào tích phân:
>    $$ I = \int_0^{+\infty} \frac{\frac{1}{4} t^{-3/4} dt}{1 + t} = \frac{1}{4} \int_0^{+\infty} \frac{t^{\frac{1}{4} - 1}}{1 + t} dt $$
> 3. Nhận dạng biểu diễn hàm Beta qua nửa trục vô hạn:
>    $$ B(p, 1 - p) = \int_0^{+\infty} \frac{t^{p - 1}}{1 + t} dt \qquad (\text{với } p = 1/4 \in (0, 1)) $$
>    Do đó:
>    $$ I = \frac{1}{4} B\left( \frac{1}{4}, 1 - \frac{1}{4} \right) = \frac{1}{4} B\left( \frac{1}{4}, \frac{3}{4} \right) $$
> 4. Áp dụng hệ thức giữa hàm Beta và Gamma, kết hợp Công thức phản xạ Euler:
>    $$ B(p, 1 - p) = \frac{\Gamma(p) \Gamma(1 - p)}{\Gamma(1)} = \Gamma(p) \Gamma(1 - p) = \frac{\pi}{\sin(\pi p)} $$
>    Với $p = 1/4$:
>    $$ B\left( \frac{1}{4}, \frac{3}{4} \right) = \frac{\pi}{\sin(\pi / 4)} = \frac{\pi}{\frac{\sqrt{2}}{2}} = \pi \sqrt{2} $$
> 5. Nhân với thừa số $\frac{1}{4}$:
>    $$ I = \frac{1}{4} \cdot \pi \sqrt{2} = \frac{\pi \sqrt{2}}{4} $$
> 
> **Kết luận**: $I = \frac{\pi \sqrt{2}}{4}$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Tích Phân Suy Rộng**
> - ❌ **Bỏ quên điểm kỳ dị ở trong khoảng lấy tích phân**:
>   Ví dụ tính $\int_{-1}^1 \frac{dx}{x^2}$. Nếu vội vàng áp dụng Newton-Leibniz: $\left[ -\frac{1}{x} \right]_{-1}^1 = -1 - (1) = -2 < 0$ (sai hoàn toàn vì hàm số dương!). Điểm kỳ dị $x = 0$ nằm giữa khoảng làm tích phân phân kỳ ra $+\infty$!
> - ❌ **Nhầm lẫn điều kiện $p$-test giữa vô cực và điểm hữu hạn**:
>   - Tại $+\infty$: $\int_1^{+\infty} \frac{dx}{x^p}$ hội tụ khi **$p > 1$**.
>   - Tại $0$: $\int_0^1 \frac{dx}{x^p}$ hội tụ khi **$p < 1$**.
>   Hai điều kiện hoàn toàn ngược chiều nhau, tuyệt đối không được nhầm lẫn!
> - ❌ **Áp dụng Dirichlet khi hàm $g(x)$ không đơn điệu**:
>   Tiêu chuẩn Dirichlet yêu cầu $g(x)$ phải **đơn điệu** tiến về 0. Nếu $g(x) \to 0$ nhưng dao động liên tục đổi chiều, định lý không áp dụng được.
> - ❌ **Áp dụng công thức Frullani khi giới hạn tại vô cực không tồn tại**:
>   Nếu $f(+\infty)$ không tồn tại (ví dụ $f(t) = \sin t$), công thức Frullani dạng cơ bản không áp dụng được mà phải dùng bổ đề trung bình tích phân.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Biện luận theo tham số thực $\alpha \in \mathbb{R}$ sự hội tụ của tích phân suy rộng:
> $$ I(\alpha) = \int_0^{+\infty} \frac{x^\alpha}{1 + x^2} dx $$
> và tính giá trị của $I(0)$.
> 
> **Lời giải**:
> 1. **Phân tích các điểm kỳ dị của tích phân**:
>    - Tích phân đã cho có hai điểm kỳ dị tiềm năng: tại mút dưới $x = 0$ (khi $\alpha \le 0$) và tại mút trên $x \to +\infty$.
>    - Ta tách tích phân thành hai tích phân thành phần:
>      $$ I(\alpha) = \int_0^1 \frac{x^\alpha}{1 + x^2} dx + \int_1^{+\infty} \frac{x^\alpha}{1 + x^2} dx = I_1(\alpha) + I_2(\alpha) $$
> 
> 2. **Khảo sát sự hội tụ của $I_1(\alpha) = \int_0^1 \frac{x^\alpha}{1 + x^2} dx$**:
>    - Khi $x \to 0^+$, ta có $1 + x^2 \to 1$, do đó hàm dưới dấu tích phân có vô cùng bé tương đương:
>      $$ f(x) = \frac{x^\alpha}{1 + x^2} \sim x^\alpha = \frac{1}{x^{-\alpha}} $$
>    - Theo Tiêu chuẩn So sánh Giới hạn với thang chuẩn $\int_0^1 \frac{dx}{x^p}$ ($p = -\alpha$):
>      $$ I_1(\alpha) \text{ hội tụ} \iff -\alpha < 1 \iff \alpha > -1 $$
> 
> 3. **Khảo sát sự hội tụ của $I_2(\alpha) = \int_1^{+\infty} \frac{x^\alpha}{1 + x^2} dx$**:
>    - Khi $x \to +\infty$, ta có $1 + x^2 \sim x^2$, do đó:
>      $$ f(x) = \frac{x^\alpha}{1 + x^2} \sim \frac{x^\alpha}{x^2} = \frac{1}{x^{2 - \alpha}} $$
>    - Theo Tiêu chuẩn So sánh Giới hạn với thang chuẩn $\int_1^{+\infty} \frac{dx}{x^p}$ ($p = 2 - \alpha$):
>      $$ I_2(\alpha) \text{ hội tụ} \iff 2 - \alpha > 1 \iff \alpha < 1 $$
> 
> 4. **Kết luận điều kiện hội tụ của $I(\alpha)$**:
>    - Tích phân $I(\alpha)$ hội tụ khi và chỉ khi cả $I_1(\alpha)$ và $I_2(\alpha)$ đồng thời hội tụ:
>      $$ \begin{cases} \alpha > -1 \\ \alpha < 1 \end{cases} \iff -1 < \alpha < 1 $$
>    - Với $\alpha \le -1$ hoặc $\alpha \ge 1$, tích phân $I(\alpha)$ phân kỳ.
> 
> 5. **Tính giá trị $I(0)$**:
>    - Với $\alpha = 0$, ta có $\alpha = 0 \in (-1, 1)$, tích phân hội tụ:
>      $$ I(0) = \int_0^{+\infty} \frac{dx}{1 + x^2} = \lim_{A \to +\infty} [\arctan x]_0^A = \lim_{A \to +\infty} \arctan A - \arctan 0 = \frac{\pi}{2} - 0 = \frac{\pi}{2} $$
> 
> **Kết luận**: Tích phân $I(\alpha)$ hội tụ khi và chỉ khi $\alpha \in (-1, 1)$; tại $\alpha = 0$, giá trị $I(0) = \frac{\pi}{2}$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Improper-Integral]]
- **Chuyên đề Tích phân Phụ thuộc Tham số**: [[Pattern-GT-Parametric-Integral]]
- **Chuyên đề Tích phân Kép**: [[Pattern-GT-Double-Integral-Change-Order]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
