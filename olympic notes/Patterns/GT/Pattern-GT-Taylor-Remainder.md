---
title: "[Pattern] Công Thức Taylor & Các Dạng Phần Dư - Peano, Lagrange, Cauchy, Tích Phân & Khai Triển Tiệm Cận"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern] Khai triển Taylor và số dư"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-Asymptotic-Expansion]]"
  - "[[Pattern-GT-Multivariable-Limit]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
priority: core
study_status: todo
---

# 📐 CÔNG THỨC TAYLOR & CÁC DẠNG PHẦN DƯ (TAYLOR FORMULA & REMAINDERS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững công thức Taylor tổng quát bậc $n$ tại lân cận điểm $x_0 = a$ và 4 dạng phần dư chuẩn mực trong Giải tích: Phần dư Peano vi phân cục bộ ($o((x-a)^n)$), Phần dư Lagrange điểm trung gian ($\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}$), Phần dư Cauchy dạng tham số, Phần dư Tích phân chính xác ($\frac{1}{n!} \int_a^x f^{(n+1)}(t)(x-t)^n dt$), Bảng khai triển Maclaurin của các hàm số sơ cấp cơ bản, Các ứng dụng cốt lõi trong OLP: Tính giới hạn vô định $\frac{0}{0}, \frac{\infty}{\infty}$ cấp cao, Chứng minh bất đẳng thức vi tích phân toàn cục, Định lý Rolle mở rộng, Ước lượng sai số cầu phương hình thang/Simpson, và Đạo hàm cấp cao công thức Leibniz cho tích hàm $(uv)^{(n)}$. Pattern **nền tảng của Giải tích vi phân xuất hiện xuyên suốt mọi đề thi Olympic Sinh viên toàn quốc** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 2-3).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Đa thức Taylor (Taylor polynomial $P_n(x)$), khai triển Maclaurin ($x_0 = 0$), phần dư Peano ($o(x^n)$), phần dư Lagrange ($f^{(n+1)}(\xi)$), phần dư tích phân (Integral remainder), phần dư Cauchy, định lý giá trị trung bình Lagrange mở rộng (Generalized MVT), định lý Rolle mở rộng, công thức Leibniz đạo hàm cấp cao $(uv)^{(n)} = \sum \binom{n}{k} u^{(k)} v^{(n-k)}$, xấp xỉ đa thức, xấp xỉ tiệm cận sai số.
- **Dạng toán OLP thường gặp**:
  - Tính giới hạn hàm số khi triệt tiêu nhiều bậc đạo hàm tại $x \to 0$: $\lim_{x \to 0} \frac{f(x) - P_n(x)}{x^{n+1}}$ hoặc biểu thức chứa hàm hợp $f(\sin x) - \sin(f(x))$
  - Chứng minh sự tồn tại của điểm trung gian $\xi \in (a, b)$ thỏa mãn $f^{(n+1)}(\xi) = 0$ khi hàm số triệt tiêu tại $n+2$ điểm hoặc thỏa mãn đẳng thức liên hệ giữa các đạo hàm tại hai đầu mút
  - Thiết lập bất đẳng thức vi tích phân: Chặn $f(x) \ge P_n(x)$ bằng cách xét dấu của đạo hàm cấp cao nhất $f^{(n+1)}(t) \ge 0$ thông qua phần dư Lagrange hoặc phần dư tích phân
  - Ước lượng sai số tích phân giải tích số: $\int_a^b f(x) dx = (b - a) f\left(\frac{a+b}{2}\right) + \frac{(b - a)^3}{24} f''(\xi)$ (Công thức trung điểm Midpoint rule)
  - Tìm đạo hàm cấp cao $f^{(n)}(0)$ bằng cách đồng nhất hệ số trong khai triển Maclaurin $f(x) = \sum_{k=0}^\infty \frac{f^{(k)}(0)}{k!} x^k$

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Công Thức Taylor Tổng Quát Bậc $n$

Cho hàm số $f: (a - r, a + r) \to \mathbb{R}$ khả vi đến cấp $n$ tại điểm $x = a$.
Đa thức Taylor bậc $n$ của $f$ tại điểm $a$ là:
$$ P_n(x) = f(a) + \frac{f'(a)}{1!} (x - a) + \frac{f''(a)}{2!} (x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!} (x - a)^n = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!} (x - a)^k $$
Khai triển đầy đủ kèm phần dư:
$$ f(x) = P_n(x) + R_n(x) $$

---

### 2.2. Bảng So Sánh 4 Dạng Phần Dư Taylor Chuẩn

| Dạng phần dư | Biểu thức toán học | Điều kiện đòi hỏi | Mục đích & Lĩnh vực áp dụng |
|--------------|-------------------|-------------------|------------------------------|
| **1. Peano** | $R_n(x) = o((x - a)^n)$ khi $x \to a$ | $f$ khả vi đến cấp $n$ tại điểm $a$ | **Tính giới hạn vô định $\frac{0}{0}$**, triệt tiêu VCB |
| **2. Lagrange** | $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!} (x - a)^{n+1}$ với $\xi$ nằm giữa $a$ và $x$ | $f \in C^n([a, x])$ và khả vi cấp $n+1$ trên $(a, x)$ | **Chứng minh tồn tại nghiệm**, Rolle mở rộng, BĐT |
| **3. Cauchy** | $R_n(x) = \frac{f^{(n+1)}(\xi)}{n!} (x - \xi)^n (x - a)$ với $\xi = a + \theta(x - a), \theta \in (0, 1)$ | $f \in C^{n+1}$ | Khảo sát bán kính hội tụ chuỗi nhị thức $(1+x)^\alpha$ |
| **4. Tích phân (Integral)** | $R_n(x) = \frac{1}{n!} \int_a^x f^{(n+1)}(t) (x - t)^n dt$ | $f \in C^{n+1}([a, x])$ | **Ước lượng tích phân, giải PTVP, đánh giá chuẩn $L^p$** |

---

### 2.3. Bảng Khai Triển Maclaurin Của Các Hàm Số Cơ Bản ($x \to 0$)

| Hàm số $f(x)$ | Khai triển Maclaurin chuẩn | Bán kính hội tụ $R$ |
|---------------|----------------------------|---------------------|
| $e^x$ | $1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots + \frac{x^n}{n!} + o(x^n)$ | $R = +\infty$ |
| $\sin x$ | $x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots + (-1)^m \frac{x^{2m+1}}{(2m+1)!} + o(x^{2m+2})$ | $R = +\infty$ |
| $\cos x$ | $1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots + (-1)^m \frac{x^{2m}}{(2m)!} + o(x^{2m+1})$ | $R = +\infty$ |
| $\ln(1 + x)$ | $x - \frac{x^2}{2} + \frac{x^3}{3} - \dots + (-1)^{n-1} \frac{x^n}{n} + o(x^n)$ | $R = 1$ |
| $\frac{1}{1 - x}$ | $1 + x + x^2 + x^3 + \dots + x^n + o(x^n)$ | $R = 1$ |
| $\arctan x$ | $x - \frac{x^3}{3} + \frac{x^5}{5} - \dots + (-1)^m \frac{x^{2m+1}}{2m+1} + o(x^{2m+2})$ | $R = 1$ |
| $(1 + x)^\alpha$ | $1 + \alpha x + \frac{\alpha(\alpha-1)}{2!} x^2 + \dots + \binom{\alpha}{n} x^n + o(x^n)$ | $R = 1$ |
| $\tan x$ | $x + \frac{x^3}{3} + \frac{2x^5}{15} + o(x^5)$ | $R = \pi/2$ |

---

### 2.4. Công Thức Leibniz Cho Đạo Hàm Cấp Cao Của Tích

> [!theorem] **Công Thức Leibniz Cho $(u \cdot v)^{(n)}$**
> Cho hai hàm số $u(x), v(x)$ khả vi đến cấp $n$. Khi đó đạo hàm cấp $n$ của tích $u \cdot v$ được tính theo công thức nhị thức Newton:
> $$ (u \cdot v)^{(n)} = \sum_{k=0}^n \binom{n}{k} u^{(k)} v^{(n-k)} $$
> trong đó $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ và quy ước $u^{(0)} = u$.

*Mẹo tính nhanh*: Khi $v(x)$ là đa thức bậc $m < n$ (ví dụ $v(x) = x^2$), các đạo hàm cấp cao hơn $m$ đều triệt tiêu ($v''' = 0$), tổng Leibniz chỉ còn lại $m+1$ số hạng đầu!

---

### 2.5. Các Định Lý Rolle & Khảo Sát Nghiệm Mở Rộng

> [!theorem] **Định Lý Rolle Mở Rộng Bậc $n$**
> Nếu hàm số $f: [a, b] \to \mathbb{R}$ khả vi đến cấp $n$ trên $[a, b]$, và $f$ có ít nhất $n + 1$ nghiệm phân biệt trên $[a, b]$, thì đạo hàm cấp $n$ là $f^{(n)}$ có **ít nhất một nghiệm** nằm trong khoảng $(a, b)$.

> [!theorem] **Công Thức Khảo Sát Bất Đẳng Thức Qua Phần Dư**
> Giả sử $f \in C^{n+1}([a, b])$ và $f^{(n+1)}(x) \ge 0$ với mọi $x \in [a, b]$.
> Khi đó với mọi $x \in [a, b]$:
> 1. Nếu $n$ là số lẻ: $f(x) \ge P_n(x)$ với mọi $x$.
> 2. Nếu $n$ là số chẵn: $f(x) \ge P_n(x)$ khi $x \ge a$, và $f(x) \le P_n(x)$ khi $x \le a$.

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A["Bài toán Giải tích dùng Taylor"] --> B{"Mục tiêu của bài toán?"}
    B -- "Tính giới hạn x -> a" --> C["Dùng Taylor với phần dư Peano o((x-a)^n)"]
    C --> D["Khai triển tử và mẫu đến cùng bậc vi phân nhỏ nhất không triệt tiêu"]
    B -- "Chứng minh tồn tại điểm xi: f^(n+1)(xi) = 0" --> E["Dùng phần dư Lagrange hoặc lập hàm phụ Rolle"]
    E --> F["Viết Taylor bậc n tại a thế x=b, so sánh hai đầu mút"]
    B -- "Chứng minh Bất đẳng thức f(x) >= P_n(x)" --> G["Dùng phần dư Lagrange hoặc Tích phân"]
    G --> H["Xét dấu của đạo hàm cấp n+1: f^(n+1)(t) >= 0"]
    B -- "Đạo hàm cấp cao f^(n)(x) hoặc f^(n)(0)" --> I{"Có phương trình vi phân hay dạng tích?"}
    I -- "Dạng tích u(x)*v(x)" --> J["Áp dụng Công thức Leibniz: sum C_n^k u^(k) v^(n-k)"]
    I -- "Tính f^(n)(0)" --> K["Khai triển Maclaurin f(x) = sum a_k x^k -> f^(n)(0) = n! * a_n"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính Giới Hạn Bằng Phần Dư Peano
> **Đề bài**: Tính giới hạn:
> $$ L = \lim_{x \to 0} \frac{x - \sin x}{x^2 (\sqrt{1 + x} - 1)} $$
> 
> **Lời giải**:
> 1. **Khai triển Maclaurin của tử số**:
>    $$ \sin x = x - \frac{x^3}{3!} + o(x^3) = x - \frac{x^3}{6} + o(x^3) $$
>    Suy ra tử số là:
>    $$ x - \sin x = x - \left( x - \frac{x^3}{6} + o(x^3) \right) = \frac{x^3}{6} + o(x^3) $$
> 2. **Khai triển Maclaurin của mẫu số**:
>    - Áp dụng khai triển $(1 + x)^{1/2} = 1 + \frac{1}{2} x + o(x)$ khi $x \to 0$:
>      $$ \sqrt{1 + x} - 1 = \frac{1}{2} x + o(x) $$
>    - Nhân với $x^2$:
>      $$ x^2 (\sqrt{1 + x} - 1) = x^2 \left( \frac{1}{2} x + o(x) \right) = \frac{x^3}{2} + o(x^3) $$
> 3. **Lấy giới hạn phân thức**:
>    $$ L = \lim_{x \to 0} \frac{\frac{x^3}{6} + o(x^3)}{\frac{x^3}{2} + o(x^3)} = \lim_{x \to 0} \frac{\frac{1}{6} + o(1)}{\frac{1}{2} + o(1)} = \frac{1/6}{1/2} = \frac{1}{3} $$
> 
> **Kết luận**: $L = \frac{1}{3}$.

---

### Ví dụ 2: Công Thức Leibniz Tìm Đạo Hàm Cấp Cao
> **Đề bài**: Cho hàm số $f(x) = (x^2 + 1) e^{2x}$. Tính đạo hàm cấp $n$ là $f^{(n)}(x)$ và tìm $f^{(n)}(0)$.
> 
> **Lời giải**:
> 1. **Áp dụng công thức Leibniz cho tích $u(x) v(x)$**:
>    - Chọn $u(x) = e^{2x}$ và $v(x) = x^2 + 1$.
>    - Tính các đạo hàm của $u(x)$ và $v(x)$:
>      $$ u^{(k)}(x) = 2^k e^{2x} \quad (\forall k \ge 0) $$
>      $$ v(x) = x^2 + 1, \quad v'(x) = 2x, \quad v''(x) = 2, \quad v^{(k)}(x) = 0 \quad (\forall k \ge 3) $$
> 2. **Triển khai công thức Leibniz**:
>    $$ f^{(n)}(x) = \sum_{k=0}^n \binom{n}{k} v^{(k)}(x) u^{(n-k)}(x) $$
>    Vì $v^{(k)} = 0$ với mọi $k \ge 3$, tổng chỉ còn 3 số hạng đầu ($k = 0, 1, 2$ với điều kiện $n \ge 2$):
>    $$ f^{(n)}(x) = \binom{n}{0} v(x) u^{(n)}(x) + \binom{n}{1} v'(x) u^{(n-1)}(x) + \binom{n}{2} v''(x) u^{(n-2)}(x) $$
>    $$ = 1 \cdot (x^2 + 1) (2^n e^{2x}) + n \cdot (2x) (2^{n-1} e^{2x}) + \frac{n(n - 1)}{2} \cdot 2 \cdot (2^{n-2} e^{2x}) $$
>    $$ = 2^n e^{2x} \left[ (x^2 + 1) + n x + \frac{n(n - 1)}{4} \right] $$
> 3. **Tính giá trị tại $x = 0$**:
>    $$ f^{(n)}(0) = 2^n e^0 \left[ (0 + 1) + 0 + \frac{n(n - 1)}{4} \right] = 2^n \left( 1 + \frac{n^2 - n}{4} \right) = 2^{n-2} (n^2 - n + 4) $$
> 
> **Kết luận**: $f^{(n)}(0) = 2^{n-2}(n^2 - n + 4)$.

---

### Ví dụ 3: Định Lý Rolle Mở Rộng Bằng Khai Triển Taylor Lagrange
> **Đề bài**: Cho hàm số $f \in C^2([0, 1])$ thỏa mãn $f(0) = f(1) = 0$ và $\min_{x \in [0, 1]} f(x) = -1$. Chứng minh rằng tồn tại điểm $\xi \in (0, 1)$ sao cho:
> $$ f''(\xi) \ge 8 $$
> 
> **Lời giải**:
> 1. **Xác định điểm đạt cực tiểu**:
>    - Vì $[0, 1]$ compac và $f$ liên tục, $f$ đạt giá trị nhỏ nhất tại một điểm $x_0 \in [0, 1]$.
>    - Vì $f(0) = f(1) = 0 > -1$, điểm cực tiểu bắt buộc nằm trong khoảng mở: $x_0 \in (0, 1)$.
>    - Do $x_0$ là điểm cực trị trong và $f$ khả vi, theo Định lý Fermat ta có:
>      $$ f(x_0) = -1, \qquad f'(x_0) = 0 $$
> 
> 2. **Khai triển Taylor bậc 1 với phần dư Lagrange tại $x_0$**:
>    - Tại điểm $x = 0$: Tồn tại $\xi_1 \in (0, x_0)$ sao cho:
>      $$ f(0) = f(x_0) + f'(x_0)(0 - x_0) + \frac{f''(\xi_1)}{2} (0 - x_0)^2 $$
>      $$ 0 = -1 + 0 + \frac{f''(\xi_1)}{2} x_0^2 \implies f''(\xi_1) = \frac{2}{x_0^2} $$
>    - Tại điểm $x = 1$: Tồn tại $\xi_2 \in (x_0, 1)$ sao cho:
>      $$ f(1) = f(x_0) + f'(x_0)(1 - x_0) + \frac{f''(\xi_2)}{2} (1 - x_0)^2 $$
>      $$ 0 = -1 + 0 + \frac{f''(\xi_2)}{2} (1 - x_0)^2 \implies f''(\xi_2) = \frac{2}{(1 - x_0)^2} $$
> 
> 3. **Đánh giá giá trị lớn nhất của đạo hàm cấp hai**:
>    - Xét $\max(f''(\xi_1), f''(\xi_2)) = \max\left( \frac{2}{x_0^2}, \frac{2}{(1 - x_0)^2} \right) = \frac{2}{\min(x_0, 1 - x_0)^2}$.
>    - Vì $x_0 + (1 - x_0) = 1$, ta luôn có $\min(x_0, 1 - x_0) \le \frac{1}{2}$.
>    - Do đó:
>      $$ \max(f''(\xi_1), f''(\xi_2)) \ge \frac{2}{(1/2)^2} = \frac{2}{1/4} = 8 $$
>    - Chọn $\xi$ là một trong hai điểm $\xi_1$ hoặc $\xi_2$ cho giá trị lớn hơn, ta thu được:
>      $$ f''(\xi) \ge 8 $$
> 
> **Kết luận**: Tồn tại $\xi \in (0, 1)$ sao cho $f''(\xi) \ge 8$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Công Thức Taylor**
> - ❌ **Dừng khai triển Peano ở các bậc khác nhau giữa tử và mẫu**:
>   Khai triển tử số đến $o(x^2)$ nhưng mẫu số đến $o(x^4)$, hoặc khai triển không đủ bậc khiến hiệu số hạng đầu bị triệt tiêu hết dẫn đến tỉ số $\frac{o(x^2)}{o(x^2)}$ không tính được giới hạn! Bắt buộc phải khai triển đến bậc đầu tiên KHÔNG TRIỆT TIÊU!
> - ❌ **Quên giả thiết độ trơn $f \in C^{n+1}$ khi dùng phần dư Lagrange**:
>   Phần dư Lagrange đòi hỏi đạo hàm cấp $n+1$ tồn tại trên khoảng mở $(a, x)$. Nếu hàm chỉ khả vi cấp $n$, CHỈ ĐƯỢC PHÉP DÙNG PHẦN DƯ PEANO!
> - ❌ **Xem điểm $\xi$ trong phần dư Lagrange là hằng số cố định**:
>   Điểm trung gian $\xi$ PHỤ THUỘC VÀO $x$ ($\xi = \xi(x)$). Không được phép lấy đạo hàm theo $x$ đối với biểu thức phần dư Lagrange mà xem $\xi$ là hằng số! Muốn lấy đạo hàm phần dư, phải dùng Phần dư Tích phân.
> - ❌ **Nhầm hệ số tổ hợp trong công thức Leibniz**:
>   Quên nhân hệ số $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ trong $(uv)^{(n)}$, nhầm lẫn thành đạo hàm tích thông thường $u^{(n)} v + u v^{(n)}$.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số $f: [0, 1] \to \mathbb{R}$ khả vi liên tục hai lần ($f \in C^2([0, 1])$). Chứng minh rằng:
> $$ \int_0^1 f(x) dx = f\left(\frac{1}{2}\right) + \frac{1}{24} f''(\xi) $$
> với một điểm $\xi \in (0, 1)$ nào đó (Công thức cầu phương trung điểm Midpoint Rule).
> 
> **Lời giải**:
> 1. **Khai triển Taylor tại điểm trung tâm $x_0 = \frac{1}{2}$**:
>    - Vì $f \in C^2([0, 1])$, với mỗi $x \in [0, 1]$, áp dụng công thức Taylor bậc 1 với phần dư tích phân tại điểm $c = 1/2$:
>      $$ f(x) = f\left(\frac{1}{2}\right) + f'\left(\frac{1}{2}\right) \left(x - \frac{1}{2}\right) + R_1(x) $$
>      trong đó phần dư tích phân được cho bởi:
>      $$ R_1(x) = \int_{1/2}^x f''(t) (x - t) dt $$
> 
> 2. **Lấy tích phân hai vế trên đoạn $[0, 1]$**:
>    $$ \int_0^1 f(x) dx = \int_0^1 f\left(\frac{1}{2}\right) dx + f'\left(\frac{1}{2}\right) \int_0^1 \left(x - \frac{1}{2}\right) dx + \int_0^1 R_1(x) dx $$
> 
> 3. **Tính tích phân của hai số hạng đầu**:
>    - $\int_0^1 f(1/2) dx = f(1/2) \cdot (1 - 0) = f(1/2)$.
>    - Số hạng bậc 1 triệt tiêu do tính đối xứng của khoảng:
>      $$ \int_0^1 \left(x - \frac{1}{2}\right) dx = \left[ \frac{(x - 1/2)^2}{2} \right]_0^1 = \frac{(1/2)^2}{2} - \frac{(-1/2)^2}{2} = 0 $$
>    - Do đó:
>      $$ \int_0^1 f(x) dx - f\left(\frac{1}{2}\right) = \int_0^1 R_1(x) dx $$
> 
> 4. **Biến đổi phần tích phân sai số**:
>    - Tích phân phần dư chia thành hai miền $[0, 1/2]$ và $[1/2, 1]$:
>      $$ \int_0^1 R_1(x) dx = \int_0^{1/2} \left( \int_{1/2}^x f''(t)(x - t) dt \right) dx + \int_{1/2}^1 \left( \int_{1/2}^x f''(t)(x - t) dt \right) dx $$
>    - Đổi thứ tự tích phân theo Định lý Fubini:
>      - Trên miền $[1/2, 1]$: $1/2 \le t \le x \le 1 \implies \int_{1/2}^1 f''(t) \left( \int_t^1 (x - t) dx \right) dt = \int_{1/2}^1 f''(t) \frac{(1 - t)^2}{2} dt$.
>      - Trên miền $[0, 1/2]$: $0 \le x \le t \le 1/2 \implies \int_0^{1/2} f''(t) \left( \int_0^t (t - x) dx \right) dt = \int_0^{1/2} f''(t) \frac{t^2}{2} dt$.
>    - Định nghĩa hàm trọng số $K(t)$ trên $[0, 1]$:
>      $$ K(t) = \begin{cases} \frac{t^2}{2} & \text{khi } 0 \le t \le 1/2 \\ \frac{(1 - t)^2}{2} & \text{khi } 1/2 < t \le 1 \end{cases} $$
>      Rõ ràng $K(t) \ge 0$ không âm trên toàn bộ đoạn $[0, 1]$.
>    - Do đó:
>      $$ \int_0^1 R_1(x) dx = \int_0^1 f''(t) K(t) dt $$
> 
> 5. **Áp dụng Định lý Giá trị Trung bình Tích phân (Mean Value Theorem for Integrals)**:
>    - Vì $f''(t)$ liên tục trên $[0, 1]$ và hàm trọng số $K(t) \ge 0$, tồn tại điểm $\xi \in (0, 1)$ sao cho:
>      $$ \int_0^1 f''(t) K(t) dt = f''(\xi) \int_0^1 K(t) dt $$
>    - Tính tích phân của hàm trọng số:
>      $$ \int_0^1 K(t) dt = \int_0^{1/2} \frac{t^2}{2} dt + \int_{1/2}^1 \frac{(1 - t)^2}{2} dt = 2 \int_0^{1/2} \frac{t^2}{2} dt = \left[ \frac{t^3}{3} \right]_0^{1/2} = \frac{(1/2)^3}{3} = \frac{1}{24} $$
>    - Do đó:
>      $$ \int_0^1 R_1(x) dx = \frac{1}{24} f''(\xi) $$
> 
> 6. **Kết luận**:
>    $$ \int_0^1 f(x) dx = f\left(\frac{1}{2}\right) + \frac{1}{24} f''(\xi) $$
>    Đẳng thức được chứng minh hoàn tất.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Taylor-Remainder]]
- **Chuyên đề Khai triển Tiệm cận**: [[Pattern-GT-Asymptotic-Expansion]]
- **Chuyên đề Giới hạn Nhiều biến**: [[Pattern-GT-Multivariable-Limit]]
- **Chuyên đề Bất đẳng thức Tích phân**: [[Pattern-GT-Integral-Inequalities]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#2️⃣ ĐẠO HÀM & VI PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
