---
title: "[Pattern] Chuỗi Lũy Thừa - Bán kính Hội tụ, Định lý Abel, Đạo hàm Tích phân Từng số hạng & Tính Tổng Chuỗi"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/chuoi
aliases:
  - "[Pattern] Chuỗi lũy thừa"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Series-Power]]"
  - "[[Pattern-GT-Series-Convergence]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-Uniform-Convergence]]"
priority: core
study_status: todo
---

# 📐 CHUỖI LŨY THỪA (POWER SERIES) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững toàn diện lý thuyết chuỗi lũy thừa: Công thức Cauchy-Hadamard và D'Alembert xác định bán kính hội tụ $R$, Khảo sát sự hội tụ tại hai mút biên $x = x_0 \pm R$ bằng tiêu chuẩn Dirichlet/Abel, Tính chất hội tụ đều trên các đoạn con compact $[-r, r] \subset (-R, R)$, Định lý Abel về tính liên tục của tổng chuỗi tại mút biên, Tính giải tích và phép đạo hàm/tích phân từng số hạng trong khoảng hội tụ, Khai triển Taylor/Maclaurin các hàm số sơ cấp, và Phương pháp tính tổng chuỗi số thông qua phương trình vi phân và tích phân chuỗi lũy thừa. Pattern **kinh điển, xuất hiện trong mọi đề thi OLP Sinh viên Giải tích** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 1-2).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Chuỗi lũy thừa ($\sum_{n=0}^\infty a_n (x - x_0)^n$), bán kính hội tụ ($R$), công thức Cauchy-Hadamard ($R = \frac{1}{\limsup \sqrt[n]{|a_n|}}$), tiêu chuẩn tỉ số D'Alembert ($R = \lim |\frac{a_n}{a_{n+1}}|$), khoảng hội tụ ($(x_0 - R, x_0 + R)$), đĩa hội tụ trong mặt phẳng phức ($D(z_0, R)$), khảo sát tại biên ($x = x_0 \pm R$), định lý Abel về giới hạn biên ($\lim_{x \to R^-} S(x) = S(R)$), hội tụ đều trên đoạn con compact, đạo hàm từng số hạng ($S'(x) = \sum n a_n x^{n-1}$), tích phân từng số hạng ($\int_0^x S(t)dt = \sum \frac{a_n}{n+1} x^{n+1}$), khai triển Maclaurin, phương pháp phương trình vi phân tìm tổng chuỗi.
- **Dạng toán OLP thường gặp**:
  - Tìm bán kính hội tụ và miền hội tụ hoàn chỉnh (bao gồm việc kiểm tra kỹ lưỡng tại hai mút biên $x = \pm R$)
  - Chứng minh sự hội tụ tại mút biên bằng tiêu chuẩn Dirichlet hoặc tiêu chuẩn đan dấu Leibniz, sau đó áp dụng Định lý Abel để tính tổng chuỗi số
  - Tính tổng chính xác của chuỗi số dạng $\sum_{n=1}^\infty \frac{P(n)}{Q(n)} x^n$ bằng cách biến đổi đạo hàm hoặc tích phân
  - Thiết lập phương trình vi phân thỏa mãn bởi tổng của chuỗi lũy thừa $S(x)$ rồi giải phương trình tìm công thức tường minh
  - Khai triển một hàm giải tích thành chuỗi lũy thừa và ứng dụng để tính đạo hàm cấp cao $f^{(n)}(0)$
  - Đánh giá tiệm cận của tổng chuỗi khi biến số $x$ tiến dần về mút biên $R^-$

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định nghĩa và Bán kính Hội tụ

> **Định nghĩa**: Một **chuỗi lũy thừa** tâm $x_0 \in \mathbb{R}$ (hoặc $z_0 \in \mathbb{C}$) là chuỗi hàm có dạng:
> $$ S(x) = \sum_{n=0}^\infty a_n (x - x_0)^n = a_0 + a_1(x - x_0) + a_2(x - x_0)^2 + \dots $$
> Không mất tính tổng quát, ta thường tịnh tiến tọa độ để xét tâm $x_0 = 0$: $\sum_{n=0}^\infty a_n x^n$.

> [!theorem] **Định lý Cấu trúc Miền Hội tụ của Abel**
> 1. Nếu chuỗi $\sum a_n x^n$ hội tụ tại điểm $x_1 \neq 0$, thì chuỗi hội tụ tuyệt đối tại mọi điểm $x$ thỏa mãn $|x| < |x_1|$.
> 2. Nếu chuỗi $\sum a_n x^n$ phân kỳ tại điểm $x_2$, thì chuỗi phân kỳ tại mọi điểm $x$ thỏa mãn $|x| > |x_2|$.
> *Hệ quả*: Tồn tại một số $R \in [0, +\infty]$ (gọi là **bán kính hội tụ**) sao cho:
> - Chuỗi hội tụ tuyệt đối với mọi $|x| < R$.
> - Chuỗi phân kỳ với mọi $|x| > R$.
> - Tại $|x| = R$, chuỗi có thể hội tụ tuyệt đối, bán hội tụ hoặc phân kỳ (cần khảo sát riêng).

### 2.2. Các Công thức Xác định Bán kính Hội tụ $R$

| STT | Tên Công thức | Công thức tường minh | Điều kiện áp dụng tối ưu |
| :---: | :--- | :--- | :--- |
| **1** | **Cauchy-Hadamard** (Tổng quát nhất) | $R = \frac{1}{\limsup_{n \to \infty} \sqrt[n]{\lvert a_n \rvert}}$ | Luôn đúng với mọi dãy hệ số $a_n$ (quy ước $1/0 = \infty, 1/\infty = 0$) |
| **2** | **D'Alembert (Tỉ số)** | $R = \lim_{n \to \infty} \left\lvert \frac{a_n}{a_{n+1}} \right\rvert$ | Hệ số có chứa giai thừa ($n!$), lũy thừa số mũ $n^n$, tích liên tiếp |
| **3** | **Chuỗi khuyết số hạng** | $\sum a_k x^{m_k} \implies R = \lim_{k \to \infty} \sqrt[m_k]{\frac{1}{\lvert a_k \rvert}}$ | Các chuỗi có số mũ tăng nhanh như $\sum a_n x^{2n}$ hoặc $\sum a_n x^{n^2}$ |

---

### 2.3. Tính chất Giải tích Trong Khoảng Hội tụ $(-R, R)$

Cho chuỗi lũy thừa $S(x) = \sum_{n=0}^\infty a_n x^n$ có bán kính hội tụ $R > 0$.
> [!theorem] **Hội tụ Đều và Tính Khả vi Vô hạn**
> 1. **Hội tụ đều**: Với mọi số thực $0 < r < R$, chuỗi lũy thừa hội tụ đều và hội tụ tuyệt đối trên đoạn compact $[-r, r]$.
> 2. **Tính liên tục**: Hàm tổng $S(x)$ liên tục trên toàn bộ khoảng mở $(-R, R)$.
> 3. **Đạo hàm từng số hạng**: Hàm tổng $S(x)$ khả vi vô hạn trên $(-R, R)$. Chuỗi đạo hàm có cùng bán kính hội tụ $R$ và:
>    $$ S'(x) = \sum_{n=1}^\infty n a_n x^{n-1} \quad (\forall x \in (-R, R)) $$
>    Tổng quát: $S^{(k)}(x) = \sum_{n=k}^\infty n(n-1)\dots(n-k+1) a_n x^{n-k}$ với hệ số $a_k = \frac{S^{(k)}(0)}{k!}$.
> 4. **Tích phân từng số hạng**: Với mọi $x \in (-R, R)$, ta có thể lấy tích phân từng số hạng:
>    $$ \int_0^x S(t) dt = \sum_{n=0}^\infty \frac{a_n}{n+1} x^{n+1} $$
>    Chuỗi tích phân này cũng có cùng bán kính hội tụ $R$.

---

### 2.4. Khảo sát tại Biên và Định lý Giới hạn Abel

Khảo sát sự hội tụ tại hai đầu mút $x = R$ và $x = -R$:
- Thay trực tiếp $x = R$ (thu được chuỗi số $\sum a_n R^n$) và $x = -R$ (thu được chuỗi số $\sum (-1)^n a_n R^n$).
- Áp dụng các tiêu chuẩn chuỗi số:
  - Nếu $a_n R^n \not\to 0$: Phân kỳ ngay lập tức.
  - Tiêu chuẩn so sánh / D'Alembert / Raabe / Gauss / Cauchy condensation cho chuỗi số dương tại $x = R$.
  - Tiêu chuẩn Dirichlet hoặc Leibniz cho chuỗi đan dấu tại $x = -R$.

> [!theorem] **Định lý Giới hạn Abel (Abel's Continuity Theorem)**
> Giả sử chuỗi lũy thừa $S(x) = \sum_{n=0}^\infty a_n x^n$ có bán kính hội tụ $R > 0$.
> 1. Nếu chuỗi hội tụ tại mút bên phải $x = R$, thì chuỗi hội tụ đều trên đoạn $[0, R]$, và hàm tổng $S(x)$ liên tục trái tại $R$:
>    $$ \lim_{x \to R^-} S(x) = \sum_{n=0}^\infty a_n R^n $$
> 2. Nếu chuỗi hội tụ tại mút bên trái $x = -R$, thì chuỗi hội tụ đều trên đoạn $[-R, 0]$, và hàm tổng $S(x)$ liên tục phải tại $-R$:
>    $$ \lim_{x \to (-R)^+} S(x) = \sum_{n=0}^\infty a_n (-R)^n $$
> *Ý nghĩa then chốt*: Định lý Abel cho phép tính tổng của các chuỗi số bán hội tụ bằng cách lấy giới hạn $\lim_{x \to R^-}$ của hàm tổng giải tích $S(x)$!

---

### 2.5. Bảng Khai triển Maclaurin của các Hàm Sơ cấp Chuẩn

| Hàm số $f(x)$ | Chuỗi Maclaurin $\sum a_n x^n$ | Bán kính $R$ | Miền hội tụ hoàn chỉnh |
|---------------|--------------------------------|--------------|------------------------|
| $\frac{1}{1 - x}$ | $\sum_{n=0}^\infty x^n$ | $R = 1$ | $(-1, 1)$ |
| $\frac{1}{1 + x}$ | $\sum_{n=0}^\infty (-1)^n x^n$ | $R = 1$ | $(-1, 1)$ |
| $\ln(1 + x)$ | $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} x^n$ | $R = 1$ | $(-1, 1]$ (hội tụ tại $x = 1$) |
| $\ln(1 - x)$ | $-\sum_{n=1}^\infty \frac{x^n}{n}$ | $R = 1$ | $[-1, 1)$ (hội tụ tại $x = -1$) |
| $\arctan(x)$ | $\sum_{n=0}^\infty \frac{(-1)^n}{2n+1} x^{2n+1}$ | $R = 1$ | $[-1, 1]$ (hội tụ tại cả hai biên) |
| $e^x$ | $\sum_{n=0}^\infty \frac{x^n}{n!}$ | $R = \infty$ | $(-\infty, +\infty)$ |
| $\sin(x)$ | $\sum_{n=0}^\infty \frac{(-1)^n}{(2n+1)!} x^{2n+1}$ | $R = \infty$ | $(-\infty, +\infty)$ |
| $\cos(x)$ | $\sum_{n=0}^\infty \frac{(-1)^n}{(2n)!} x^{2n}$ | $R = \infty$ | $(-\infty, +\infty)$ |
| $\sinh(x)$ | $\sum_{n=0}^\infty \frac{x^{2n+1}}{(2n+1)!}$ | $R = \infty$ | $(-\infty, +\infty)$ |
| $\cosh(x)$ | $\sum_{n=0}^\infty \frac{x^{2n}}{(2n)!}$ | $R = \infty$ | $(-\infty, +\infty)$ |
| $(1 + x)^\alpha$ | $1 + \sum_{n=1}^\infty \frac{\alpha(\alpha-1)\dots(\alpha-n+1)}{n!} x^n$ | $R = 1$ | Phụ thuộc vào $\alpha$ ($\alpha > 0 \implies [-1, 1]$) |

---

## 3. THUẬT TOÁN TÍNH TỔNG CHUỖI BẰNG CHUỖI LŨY THỪA

```mermaid
graph TD
    A[Cần tính tổng chuỗi số S = sum c_n] --> B[Gắn biến x: S x = sum c_n x^n]
    B --> C[Tìm bán kính hội tụ R của chuỗi S x]
    C --> D{Cấu trúc hệ số c_n có dạng gì?}
    D -- Hệ số đa thức tử số: n, n^2, n P(n) --> E[Dùng phép lấy đạo hàm: x d/dx S x]
    D -- Mẫu số chứa n, 2n+1, n(n+1) --> F[Dùng phép lấy tích phân: int S t dt]
    D -- Cấu trúc truy hồi tuyến tính --> G[Thiết lập phương trình vi phân cho S x]
    E --> H[Thu được dạng đóng của hàm tổng S x trên khoảng -R, R]
    F --> H
    G --> H
    H --> I{Điểm cần tính x_0 nằm ở đâu?}
    I -- Bên trong khoảng x_0 in -R, R --> J[Thay trực tiếp x = x_0 vào hàm S x]
    I -- Tại mút biên x_0 = R hoặc -R --> K[Áp dụng Định lý Abel: S = lim x->x_0 S x]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tìm Miền Hội tụ Hoàn chỉnh của Chuỗi Lũy Thừa
> **Đề bài**: Tìm bán kính hội tụ và miền hội tụ hoàn chỉnh của chuỗi lũy thừa:
> $$ S(x) = \sum_{n=1}^\infty \frac{(-1)^n}{n \cdot 2^n} (x - 1)^n $$
> 
> **Lời giải**:
> 1. Đặt $u = x - 1$. Chuỗi trở thành:
>    $$ \sum_{n=1}^\infty a_n u^n, \qquad \text{với } a_n = \frac{(-1)^n}{n \cdot 2^n} $$
> 2. Tìm bán kính hội tụ $R$ theo tiêu chuẩn tỉ số D'Alembert:
>    $$ R = \lim_{n \to \infty} \left| \frac{a_n}{a_{n+1}} \right| = \lim_{n \to \infty} \left| \frac{(-1)^n}{n \cdot 2^n} \cdot \frac{(n+1) \cdot 2^{n+1}}{(-1)^{n+1}} \right| = \lim_{n \to \infty} \frac{2(n+1)}{n} = 2 $$
>    Bán kính hội tụ là $R = 2$.
>    Khoảng hội tụ đối với $u$ là $(-2, 2)$, tức là:
>    $$ -2 < x - 1 < 2 \iff -1 < x < 3 $$
> 3. Khảo sát sự hội tụ tại hai mút biên:
>    - **Tại mút $x = 3$** ($u = 2$):
>      Thay $u = 2$ vào chuỗi:
>      $$ \sum_{n=1}^\infty \frac{(-1)^n}{n \cdot 2^n} \cdot 2^n = \sum_{n=1}^\infty \frac{(-1)^n}{n} $$
>      Đây là chuỗi điều hòa đan dấu. Vì dãy $b_n = \frac{1}{n}$ giảm ngặt và tiến về 0 khi $n \to \infty$, theo **Tiêu chuẩn Leibniz**, chuỗi này **hội tụ** (bán hội tụ).
>    - **Tại mút $x = -1$** ($u = -2$):
>      Thay $u = -2$ vào chuỗi:
>      $$ \sum_{n=1}^\infty \frac{(-1)^n}{n \cdot 2^n} \cdot (-2)^n = \sum_{n=1}^\infty \frac{(-1)^n (-1)^n \cdot 2^n}{n \cdot 2^n} = \sum_{n=1}^\infty \frac{1}{n} $$
>      Đây là chuỗi điều hòa chuẩn ($p$-series với $p = 1$), do đó chuỗi **phân kỳ** về $+\infty$.
> 4. **Kết luận**:
>    - Bán kính hội tụ: $R = 2$.
>    - Khoảng hội tụ: $(-1, 3)$.
>    - Miền hội tụ hoàn chỉnh: $\mathcal{D} = (-1, 3]$.

---

### Ví dụ 2: Tính Tổng Chuỗi Số bằng Đạo hàm và Tích phân Chuỗi Lũy Thừa
> **Đề bài**: Tính tổng chính xác của chuỗi số:
> $$ S = \sum_{n=1}^\infty \frac{n^2}{2^n} $$
> 
> **Lời giải**:
> 1. Gắn biến số $x$ để xét chuỗi lũy thừa:
>    $$ f(x) = \sum_{n=1}^\infty n^2 x^n $$
>    Dễ thấy bán kính hội tụ của chuỗi là $R = 1$. Tổng $S$ cần tính chính là $f\left(\frac{1}{2}\right)$ (vì $\frac{1}{2} \in (-1, 1)$).
> 2. Xuất phát từ chuỗi cấp số nhân chuẩn với $|x| < 1$:
>    $$ \sum_{n=0}^\infty x^n = \frac{1}{1 - x} $$
> 3. Lấy đạo hàm từng số hạng theo $x$:
>    $$ \sum_{n=1}^\infty n x^{n-1} = \frac{d}{dx} \left( \frac{1}{1 - x} \right) = \frac{1}{(1 - x)^2} $$
> 4. Nhân hai vế với $x$:
>    $$ g(x) = \sum_{n=1}^\infty n x^n = \frac{x}{(1 - x)^2} $$
> 5. Tiếp tục lấy đạo hàm từng số hạng của $g(x)$:
>    $$ \sum_{n=1}^\infty n^2 x^{n-1} = \frac{d}{dx} \left[ \frac{x}{(1 - x)^2} \right] = \frac{1(1 - x)^2 - x \cdot 2(1 - x)(-1)}{(1 - x)^4} = \frac{(1 - x) + 2x}{(1 - x)^3} = \frac{1 + x}{(1 - x)^3} $$
> 6. Nhân hai vế với $x$ để thu được hàm tổng $f(x)$:
>    $$ f(x) = \sum_{n=1}^\infty n^2 x^n = \frac{x(1 + x)}{(1 - x)^3} \quad (\forall |x| < 1) $$
> 7. Thay $x = \frac{1}{2}$ vào công thức hàm tổng:
>    $$ S = f\left(\frac{1}{2}\right) = \frac{\frac{1}{2} \left(1 + \frac{1}{2}\right)}{\left(1 - \frac{1}{2}\right)^3} = \frac{\frac{1}{2} \cdot \frac{3}{2}}{\left(\frac{1}{2}\right)^3} = \frac{\frac{3}{4}}{\frac{1}{8}} = \frac{3}{4} \times 8 = 6 $$
> 
> **Kết luận**: Tổng của chuỗi số là $S = 6$.

---

### Ví dụ 3: Ứng dụng Định lý Abel Tính Tổng Chuỗi Bán Hội tụ
> **Đề bài**: Tính tổng của chuỗi số đan dấu Gregory-Leibniz:
> $$ S = \sum_{n=0}^\infty \frac{(-1)^n}{2n + 1} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \dots $$
> 
> **Lời giải**:
> 1. Xét chuỗi lũy thừa:
>    $$ f(x) = \sum_{n=0}^\infty \frac{(-1)^n}{2n + 1} x^{2n+1} $$
>    Chuỗi có bán kính hội tụ $R = 1$.
> 2. Lấy đạo hàm từng số hạng với $|x| < 1$:
>    $$ f'(x) = \sum_{n=0}^\infty (-1)^n x^{2n} = \sum_{n=0}^\infty (-x^2)^n = \frac{1}{1 - (-x^2)} = \frac{1}{1 + x^2} $$
> 3. Lấy tích phân từ 0 đến $x$ và chú ý $f(0) = 0$:
>    $$ f(x) = \int_0^x \frac{dt}{1 + t^2} = \arctan(x) \quad (\forall x \in (-1, 1)) $$
> 4. Kiểm tra sự hội tụ tại mút biên $x = 1$:
>    Tại $x = 1$, chuỗi trở thành $\sum_{n=0}^\infty \frac{(-1)^n}{2n+1}$.
>    Dãy $b_n = \frac{1}{2n+1}$ giảm đơn điệu và tiến về 0 khi $n \to \infty$. Theo Tiêu chuẩn Leibniz, chuỗi số hội tụ.
> 5. Áp dụng **Định lý Giới hạn Abel**:
>    Vì chuỗi lũy thừa hội tụ tại $x = 1$, hàm tổng liên tục trái tại 1:
>    $$ S = \sum_{n=0}^\infty \frac{(-1)^n}{2n+1} = \lim_{x \to 1^-} f(x) = \lim_{x \to 1^-} \arctan(x) = \arctan(1) = \frac{\pi}{4} $$
> 
> **Kết luận**: $S = \sum_{n=0}^\infty \frac{(-1)^n}{2n+1} = \frac{\pi}{4}$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Chuỗi Lũy Thừa**
> - ❌ **Quên kiểm tra hai mút biên $x = \pm R$**: Tìm xong bán kính $R$ liền kết luận khoảng hội tụ là $(-R, R)$ mà không kiểm tra xem tại các mút biên chuỗi có hội tụ hay không. Đây là lỗi trừ điểm phổ biến nhất trong các bài thi OLP.
> - ❌ **Tùy tiện đạo hàm hoặc tích phân từng số hạng tại mút biên**: Phép đạo hàm và tích phân từng số hạng **chỉ được đảm bảo bên trong khoảng mở** $(-R, R)$. Tại mút biên $x = \pm R$, bắt buộc phải dùng Định lý Abel để biện luận giới hạn liên tục!
> - ❌ **Áp dụng sai công thức Cauchy-Hadamard cho chuỗi khuyết số hạng**:
>   Ví dụ với chuỗi $\sum a_n x^{2n}$, nếu dùng trực tiếp $\limsup \sqrt[n]{a_n}$ sẽ ra $1/R^2$ chứ không phải $1/R$. Cách an toàn nhất là đặt $u = x^2$ rồi tìm bán kính $R_u$, sau đó suy ra $R = \sqrt{R_u}$.
> - ❌ **Nhầm lẫn giữa bán kính hội tụ $R$ và miền hội tụ $\mathcal{D}$**:
>   Bán kính hội tụ $R$ là một số thực không âm (hoặc $+\infty$), còn miền hội tụ là một tập hợp (khoảng hoặc đoạn con của $\mathbb{R}$).
> - ❌ **Nhầm số hạng đầu tiên khi lấy đạo hàm**:
>   Khi lấy đạo hàm của chuỗi $\sum_{n=0}^\infty a_n x^n$, số hạng hằng số $a_0$ có đạo hàm bằng 0, do đó chuỗi đạo hàm bắt đầu từ $n = 1$: $\sum_{n=1}^\infty n a_n x^{n-1}$. Quên điều này sẽ dẫn đến các biểu thức có chỉ số âm hoặc chia cho 0.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho chuỗi lũy thừa $f(x) = \sum_{n=1}^\infty \frac{x^n}{n(n+1)}$.
> 1. Tìm bán kính hội tụ và khảo sát sự hội tụ tại các mút biên của chuỗi.
> 2. Tìm công thức tường minh của hàm tổng $f(x)$ trên miền hội tụ của nó.
> 3. Tính tổng của chuỗi số $\sum_{n=1}^\infty \frac{1}{n(n+1) 2^n}$.
> 
> **Lời giải**:
> 1. **Bán kính hội tụ và khảo sát mút biên**:
>    - Hệ số của chuỗi là $a_n = \frac{1}{n(n+1)} > 0$.
>    - Áp dụng tiêu chuẩn D'Alembert tìm bán kính hội tụ:
>      $$ R = \lim_{n \to \infty} \frac{a_n}{a_{n+1}} = \lim_{n \to \infty} \frac{(n+1)(n+2)}{n(n+1)} = \lim_{n \to \infty} \frac{n+2}{n} = 1 $$
>      Vậy bán kính hội tụ là $R = 1$. Khoảng hội tụ là $(-1, 1)$.
>    - **Tại mút $x = 1$**:
>      Chuỗi trở thành $\sum_{n=1}^\infty \frac{1}{n(n+1)}$.
>      Vì $\frac{1}{n(n+1)} \sim \frac{1}{n^2}$ khi $n \to \infty$ và chuỗi $\sum \frac{1}{n^2}$ hội tụ ($p = 2 > 1$), theo tiêu chuẩn so sánh giới hạn, chuỗi hội tụ tại $x = 1$.
>    - **Tại mút $x = -1$**:
>      Chuỗi trở thành $\sum_{n=1}^\infty \frac{(-1)^n}{n(n+1)}$.
>      Chuỗi này hội tụ tuyệt đối vì $\sum \left| \frac{(-1)^n}{n(n+1)} \right| = \sum \frac{1}{n(n+1)}$ hội tụ.
>    - **Kết luận miền hội tụ**: Miền hội tụ hoàn chỉnh là đoạn $[-1, 1]$.
> 
> 2. **Tìm công thức tường minh của $f(x)$**:
>    - Với mọi $x \in (-1, 1) \setminus \{0\}$, ta nhân hai vế với $x$:
>      $$ x f(x) = \sum_{n=1}^\infty \frac{x^{n+1}}{n(n+1)} $$
>    - Lấy đạo hàm từng số hạng theo $x$ (hợp lệ trên $(-1, 1)$):
>      $$ [x f(x)]' = \sum_{n=1}^\infty \frac{(n+1) x^n}{n(n+1)} = \sum_{n=1}^\infty \frac{x^n}{n} = -\ln(1 - x) $$
>    - Lấy tích phân hai vế từ 0 đến $x$ và chú ý $0 \cdot f(0) = 0$:
>      $$ x f(x) = \int_0^x [t f(t)]' dt = -\int_0^x \ln(1 - t) dt $$
>    - Tích phân từng phần với $u = \ln(1 - t) \implies du = -\frac{1}{1 - t} dt$ và $dv = dt \implies v = t - 1$:
>      $$ -\int_0^x \ln(1 - t) dt = - \left[ (t - 1)\ln(1 - t) \Big|_0^x - \int_0^x (t - 1)\left(-\frac{1}{1 - t}\right) dt \right] $$
>      $$ = - \left[ (x - 1)\ln(1 - x) - 0 - \int_0^x 1 dt \right] = (1 - x)\ln(1 - x) + x $$
>    - Chia hai vế cho $x$ ($x \neq 0$):
>      $$ f(x) = \frac{(1 - x)\ln(1 - x) + x}{x} = 1 + \frac{1 - x}{x} \ln(1 - x) $$
>    - Tại $x = 0$, ta có $f(0) = 0 = \lim_{x \to 0} f(x)$.
>    - Áp dụng **Định lý Abel** tại các mút biên:
>      - Tại $x = 1$: $f(1) = \lim_{x \to 1^-} f(x) = 1 + \lim_{x \to 1^-} \frac{1-x}{x}\ln(1-x) = 1 + 0 = 1$.
>      - Tại $x = -1$: $f(-1) = 1 + \frac{2}{-1}\ln(2) = 1 - 2\ln 2$.
> 
> 3. **Tính tổng chuỗi số**:
>    - Chuỗi số cần tính chính là giá trị của hàm $f(x)$ tại điểm $x = \frac{1}{2} \in (-1, 1)$:
>      $$ S = \sum_{n=1}^\infty \frac{1}{n(n+1) 2^n} = f\left(\frac{1}{2}\right) $$
>    - Thay $x = \frac{1}{2}$ vào công thức hàm tổng:
>      $$ S = 1 + \frac{1 - \frac{1}{2}}{\frac{1}{2}} \ln\left(1 - \frac{1}{2}\right) = 1 + 1 \cdot \ln\left(\frac{1}{2}\right) = 1 - \ln 2 $$
> 
> **Kết luận**: Tổng chuỗi số là $S = 1 - \ln 2$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Series-Power]]
- **Chuyên đề Hội tụ Chuỗi số**: [[Pattern-GT-Series-Convergence]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **Chuyên đề Hội tụ đều**: [[Pattern-GT-Uniform-Convergence]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#4️⃣ CHUỖI SỐ & CHUỖI HÀM (Chuyên sâu - Tách biệt)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
