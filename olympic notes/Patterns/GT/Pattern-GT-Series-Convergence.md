---
title: "[Pattern] Chuỗi Số Hội Tụ & Phân Kỳ - Các Tiêu Chuẩn So Sánh, D'Alembert, Cauchy, Raabe, Tích Phân, Leibniz, Dirichlet & Abel"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/chuoi-so
aliases:
  - "[Pattern] Chuỗi số hội tụ"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Series-Convergence]]"
  - "[[Pattern-GT-Series-Power]]"
  - "[[Pattern-GT-Uniform-Convergence]]"
  - "[[Pattern-GT-Asymptotic-Expansion]]"
priority: core
study_status: todo
---

# 📐 CHUỖI SỐ HỘI TỤ & PHÂN KỲ (SERIES CONVERGENCE TESTS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững toàn bộ hệ thống các tiêu chuẩn xét tính hội tụ và phân kỳ của chuỗi số thực: Điều kiện cần $\lim a_n = 0$, Chuỗi số dương (Tiêu chuẩn so sánh trực tiếp & qua giới hạn, Tiêu chuẩn D'Alembert tỉ số, Tiêu chuẩn Cauchy căn số, Tiêu chuẩn Raabe-Duhamel cho trường hợp tỉ số bằng 1, Tiêu chuẩn Tích phân Maclaurin-Cauchy, Tiêu chuẩn cô đọng Cauchy $\sum 2^k a_{2^k}$), Chuỗi đan dấu và chuỗi có dấu bất kỳ (Tiêu chuẩn Leibniz, Tiêu chuẩn Dirichlet, Tiêu chuẩn Abel, Khái niệm Hội tụ tuyệt đối vs Hội tụ có điều kiện / Bán hội tụ), Định lý đảo thứ tự Riemann (Riemann Rearrangement Theorem), và Tích Cauchy của hai chuỗi (Định lý Mertens). Pattern **nền tảng cốt lõi luôn có mặt trong mọi kỳ thi Olympic Toán sinh viên** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Đợt 2).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Chuỗi số $\sum_{n=1}^\infty a_n$, tổng riêng $S_n = \sum_{k=1}^n a_k$, hội tụ (Convergent), phân kỳ (Divergent), hội tụ tuyệt đối (Absolutely convergent), hội tụ có điều kiện (Conditionally convergent), tiêu chuẩn so sánh (Comparison test), tiêu chuẩn D'Alembert (Ratio test), tiêu chuẩn căn thức Cauchy (Root test), tiêu chuẩn Raabe, tiêu chuẩn tích phân (Integral test), chuỗi đan dấu (Alternating series), tiêu chuẩn Leibniz, tiêu chuẩn Dirichlet, tiêu chuẩn Abel, chuỗi Riemann $\sum \frac{1}{n^p}$, chuỗi Bertrand $\sum \frac{1}{n^\alpha \ln^\beta n}$.
- **Dạng toán OLP thường gặp**:
  - Xét tính hội tụ / phân kỳ của chuỗi số chứa giai thừa, lũy thừa dạng $\frac{n! x^n}{n^n}$ hoặc $\left(\frac{n-1}{n+1}\right)^{n^2}$ (dùng D'Alembert hoặc Cauchy root)
  - Phân loại ranh giới $p=1$ khi D'Alembert cho tỉ số $L = 1$: Sử dụng khai triển Taylor tiệm cận tỉ số $\frac{a_{n+1}}{a_n} = 1 - \frac{p}{n} + O\left(\frac{1}{n^2}\right)$ kết hợp Tiêu chuẩn Raabe
  - Xét chuỗi dao động $\sum \frac{\sin n}{n^p}$ hoặc $\sum \frac{\cos(nx)}{n}$ bằng Tiêu chuẩn Dirichlet (tổng riêng lượng giác bị chặn)
  - Khảo sát sự hội tụ của chuỗi đan dấu giả $\sum \frac{(-1)^n}{\sqrt{n} + (-1)^n}$ bằng cách tách tiệm cận thành chuỗi Leibniz cộng chuỗi phân kỳ
  - Tính tổng chính xác của chuỗi số bằng phương pháp chuỗi vi phân/tích phân lũy thừa hoặc phân tích phân số tối giản (telescoping sum)

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Điều Kiện Cần Của Sự Hội Tụ

> [!theorem] **Điều Kiện Cần Của Chuỗi Hội Tụ**
> Nếu chuỗi số $\sum_{n=1}^\infty a_n$ hội tụ thì:
> $$ \lim_{n \to \infty} a_n = 0 $$
> - **Tiêu chuẩn phân kỳ**: Nếu $\lim_{n \to \infty} a_n \neq 0$ (hoặc không tồn tại giới hạn), thì chuỗi $\sum a_n$ **chắc chắn phân kỳ**.
> - **Cảnh báo cực đại**: Điều kiện $\lim a_n = 0$ **KHÔNG ĐỦ** để kết luận chuỗi hội tụ! Chuỗi điều hòa $\sum_{n=1}^\infty \frac{1}{n}$ có $\lim \frac{1}{n} = 0$ nhưng phân kỳ ra $+\infty$.

---

### 2.2. Hệ Thống Tiêu Chuẩn Cho Chuỗi Số Dương ($a_n \ge 0$)

| Tên tiêu chuẩn | Điều kiện & Công thức kiểm tra | Kết luận | Khi nào ưu tiên áp dụng |
|----------------|--------------------------------|----------|--------------------------|
| **So sánh trực tiếp (Direct Comparison)** | $0 \le a_n \le b_n$ với mọi $n \ge n_0$ | $\sum b_n$ hội tụ $\implies \sum a_n$ hội tụ<br>$\sum a_n$ phân kỳ $\implies \sum b_n$ phân kỳ | Dễ dàng chặn trên/dưới bởi $C/n^p$ hoặc cấp số nhân $q^n$ |
| **So sánh giới hạn (Limit Comparison)** | $a_n, b_n > 0$, $\lim_{n \to \infty} \frac{a_n}{b_n} = L \in (0, +\infty)$ | $\sum a_n$ và $\sum b_n$ cùng hội tụ hoặc cùng phân kỳ | Biểu thức đại số phân thức, căn thức có tiệm cận tương đương khi $n \to \infty$ |
| **Tỉ số D'Alembert (Ratio Test)** | $\lim_{n \to \infty} \frac{a_{n+1}}{a_n} = L$ | $L < 1$: Hội tụ<br>$L > 1$: Phân kỳ<br>$L = 1$: **Không có kết luận** (Cần tiêu chuẩn khác) | Chứa giai thừa $n!$, tích liên tiếp $(2n)!!$, lũy thừa $c^n$ |
| **Căn thức Cauchy (Root Test)** | $\lim_{n \to \infty} \sqrt[n]{a_n} = L$ (hoặc $\limsup$) | $L < 1$: Hội tụ<br>$L > 1$: Phân kỳ<br>$L = 1$: **Không có kết luận** | Biểu thức có lũy thừa tổng quát $u_n^n$ hoặc $n^n$ |
| **Tiêu chuẩn Raabe-Duhamel** | Khi D'Alembert cho $L = 1$, xét:<br>$\lim_{n \to \infty} n \left( \frac{a_n}{a_{n+1}} - 1 \right) = R$ | $R > 1$: Hội tụ<br>$R < 1$: Phân kỳ<br>$R = 1$: **Không kết luận** (Dùng Bertrand) | Khi D'Alembert bất lực ($L = 1$), tỉ số $\frac{a_{n+1}}{a_n} = 1 - \frac{R}{n} + O(1/n^2)$ |
| **Tiêu chuẩn Tích phân (Integral Test)** | $a_n = f(n)$ với $f(x) > 0$, liên tục và **đơn điệu giảm** trên $[1, +\infty)$ | $\sum_{n=1}^\infty a_n$ hội tụ $\iff \int_1^{+\infty} f(x) dx$ hội tụ | Chứa hàm logarit: $\frac{1}{n \ln^p n}$, $\frac{\ln n}{n^2}$ |
| **Cô đọng Cauchy (Condensation Test)** | Dãy $a_n$ không âm và **đơn điệu giảm** | $\sum_{n=1}^\infty a_n$ hội tụ $\iff \sum_{k=0}^\infty 2^k a_{2^k}$ hội tụ | Chuỗi logarit lũy thừa lặp $\frac{1}{n \ln n \ln(\ln n)}$ |

---

### 2.3. Bảng Chuỗi Chuẩn Mực (Benchmark Series)

1. **Chuỗi Riemann (p-series)**:
   $$ \sum_{n=1}^\infty \frac{1}{n^p} \quad \begin{cases} \text{Hội tụ} & \text{khi } p > 1 \\ \text{Phân kỳ} & \text{khi } p \le 1 \end{cases} $$
2. **Chuỗi Bertrand**:
   $$ \sum_{n=2}^\infty \frac{1}{n^\alpha (\ln n)^\beta} \quad \begin{cases} \text{Hội tụ} & \text{khi } \alpha > 1 \text{ hoặc } (\alpha = 1 \text{ và } \beta > 1) \\ \text{Phân kỳ} & \text{khi } \alpha < 1 \text{ hoặc } (\alpha = 1 \text{ và } \beta \le 1) \end{cases} $$
3. **Cấp số nhân (Geometric series)**:
   $$ \sum_{n=0}^\infty q^n = \frac{1}{1 - q} \quad \text{hội tụ khi và chỉ khi } |q| < 1 $$

---

### 2.4. Chuỗi Có Dấu Bất Kỳ: Hội Tụ Tuyệt Đối & Điều Kiện

> [!definition] **Hội Tụ Tuyệt Đối & Hội Tụ Có Điều Kiện**
> Cho chuỗi số $\sum_{n=1}^\infty a_n$.
> 1. Chuỗi được gọi là **hội tụ tuyệt đối** nếu chuỗi các giá trị tuyệt đối $\sum_{n=1}^\infty |a_n|$ hội tụ.
>    *(Định lý: Hội tụ tuyệt đối luôn kéo theo hội tụ thông thường: $\sum |a_n| < \infty \implies \sum a_n$ hội tụ)*.
> 2. Chuỗi được gọi là **hội tụ có điều kiện (bán hội tụ - conditionally convergent)** nếu bản thân chuỗi $\sum a_n$ hội tụ nhưng chuỗi $\sum |a_n|$ phân kỳ ra $+\infty$.

> [!theorem] **Định Lý Hoán Vị Riemann (Riemann's Rearrangement Theorem)**
> - Nếu chuỗi $\sum a_n$ **hội tụ tuyệt đối**, thì mọi phép hoán vị thứ tự các số hạng đều cho chuỗi hội tụ về cùng một tổng $S$.
> - Nếu chuỗi $\sum a_n$ **hội tụ có điều kiện**, thì với bất kỳ số thực $L \in \mathbb{R}$ nào (kể cả $\pm \infty$), luôn tồn tại một phép hoán vị thứ tự các số hạng để chuỗi mới hội tụ về đúng $L$!

---

### 2.5. Tiêu Chuẩn Leibniz, Dirichlet & Abel Cho Chuỗi Đổi Dấu

> [!theorem] **Tiêu Chuẩn Leibniz Cho Chuỗi Đan Dấu**
> Xét chuỗi đan dấu $\sum_{n=1}^\infty (-1)^{n-1} b_n$ (với $b_n > 0$). Nếu dãy $(b_n)$ thỏa mãn đồng thời:
> 1. **Đơn điệu giảm**: $b_{n+1} \le b_n$ với mọi $n \ge 1$.
> 2. **Tiến về 0**: $\lim_{n \to \infty} b_n = 0$.
> Khi đó chuỗi hội tụ, tổng $S$ thỏa mãn $0 < S < b_1$, và phần dư sau $n$ số hạng được ước lượng bởi:
> $$ |R_n| = \left| \sum_{k=n+1}^\infty (-1)^{k-1} b_k \right| \le b_{n+1} $$

> [!theorem] **Tiêu Chuẩn Dirichlet Cho Tích Hai Dãy**
> Xét chuỗi $\sum_{n=1}^\infty a_n b_n$. Chuỗi hội tụ nếu:
> 1. Dãy các tổng riêng $A_n = \sum_{k=1}^n a_k$ bị chặn: $\exists M > 0, |A_n| \le M$ với mọi $n \ge 1$.
> 2. Dãy số $(b_n)$ **đơn điệu** và $\lim_{n \to \infty} b_n = 0$.
> 
> *(Ứng dụng kinh điển: Các chuỗi lượng giác $\sum_{n=1}^\infty \frac{\sin(nx)}{n^p}$ và $\sum_{n=1}^\infty \frac{\cos(nx)}{n^p}$ với $x \neq 2k\pi, p > 0$)*.

> [!theorem] **Tiêu Chuẩn Abel Cho Tích Hai Dãy**
> Xét chuỗi $\sum_{n=1}^\infty a_n b_n$. Chuỗi hội tụ nếu:
> 1. Chuỗi $\sum_{n=1}^\infty a_n$ hội tụ.
> 2. Dãy số $(b_n)$ là dãy **đơn điệu và bị chặn**.

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A["Xét chuỗi số sum a_n"] --> B{"lim a_n = 0?"}
    B -- "Không: lim a_n != 0 hoặc không tồn tại" --> C["Kết luận: Chuỗi PHÂN KỲ ngay lập tức"]
    B -- "Có: lim a_n = 0" --> D{"Các số hạng có dấu cố định a_n >= 0 không?"}
    D -- "Chuỗi số dương a_n >= 0" --> E{"Cấu trúc số hạng tổng quát a_n?"}
    E -- "Có n!, giai thừa, lũy thừa c^n" --> F["Dùng D'Alembert: L = lim a_n+1 / a_n"]
    F -- "L < 1: Hội tụ | L > 1: Phân kỳ" --> G["Xong"]
    F -- "L = 1: Bất lực" --> H["Dùng Tiêu chuẩn Raabe: R = lim n(a_n/a_n+1 - 1)"]
    E -- "Có dạng lũy thừa bậc n: (...)^n" --> I["Dùng Cauchy Root: L = lim (a_n)^(1/n)"]
    E -- "Phân thức hữu tỉ, căn thức đa thức" --> J["So sánh tương đương a_n ~ C/n^p với chuỗi Riemann"]
    E -- "Có ln n, 1/(n ln n)" --> K["Tiêu chuẩn tích phân int f x dx"]
    D -- "Chuỗi có dấu thay đổi / đan dấu" --> L{"Kiểm tra Hội tụ tuyệt đối: sum |a_n| có hội tụ?"}
    L -- "Có: sum |a_n| hội tụ" --> M["Kết luận: HỘI TỤ TUYỆT ĐỐI"]
    L -- "Không: sum |a_n| phân kỳ" --> N{"Dạng đan dấu (-1)^n b_n?"}
    N -- "Đan dấu và b_n giảm về 0" --> O["Tiêu chuẩn Leibniz: HỘI TỤ CÓ ĐIỀU KIỆN"]
    N -- "Tích a_n b_n lượng giác sin(nx), cos(nx)" --> P["Tiêu chuẩn Dirichlet hoặc Abel"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tiêu Chuẩn Raabe Khi D'Alembert Cho Giới Hạn Bằng 1
> **Đề bài**: Xét tính hội tụ của chuỗi số:
> $$ \sum_{n=1}^\infty \frac{(2n - 1)!!}{(2n)!!} \cdot \frac{1}{2n + 1} $$
> 
> **Lời giải**:
> 1. **Xác định số hạng tổng quát**:
>    $$ a_n = \frac{1 \cdot 3 \cdot 5 \cdots (2n - 1)}{2 \cdot 4 \cdot 6 \cdots (2n)} \cdot \frac{1}{2n + 1} > 0 $$
> 2. **Lập tỉ số D'Alembert**:
>    $$ \frac{a_{n+1}}{a_n} = \frac{(2n+1)!!}{(2n+2)!! (2n+3)} \cdot \frac{(2n)!! (2n+1)}{(2n-1)!!} = \frac{2n + 1}{2n + 2} \cdot \frac{2n + 1}{2n + 3} = \frac{(2n + 1)^2}{(2n + 2)(2n + 3)} $$
>    $$ = \frac{4n^2 + 4n + 1}{4n^2 + 10n + 6} $$
> 3. **Kiểm tra giới hạn D'Alembert**:
>    $$ L = \lim_{n \to \infty} \frac{a_{n+1}}{a_n} = \lim_{n \to \infty} \frac{4 + 4/n + 1/n^2}{4 + 10/n + 6/n^2} = 1 $$
>    Vì $L = 1$, tiêu chuẩn D'Alembert **không kết luận được**.
> 4. **Áp dụng Tiêu chuẩn Raabe-Duhamel**:
>    - Nghịch đảo tỉ số:
>      $$ \frac{a_n}{a_{n+1}} = \frac{4n^2 + 10n + 6}{4n^2 + 4n + 1} $$
>    - Tính đại lượng Raabe:
>      $$ n \left( \frac{a_n}{a_{n+1}} - 1 \right) = n \left( \frac{4n^2 + 10n + 6 - (4n^2 + 4n + 1)}{4n^2 + 4n + 1} \right) = n \cdot \frac{6n + 5}{4n^2 + 4n + 1} = \frac{6n^2 + 5n}{4n^2 + 4n + 1} $$
>    - Lấy giới hạn khi $n \to \infty$:
>      $$ R = \lim_{n \to \infty} \frac{6n^2 + 5n}{4n^2 + 4n + 1} = \frac{6}{4} = \frac{3}{2} $$
> 5. **Kết luận**: Vì $R = \frac{3}{2} > 1$, theo Tiêu chuẩn Raabe, chuỗi số đã cho **hội tụ**.

---

### Ví dụ 2: Tiêu Chuẩn Dirichlet Cho Chuỗi Lượng Giác
> **Đề bài**: Xét tính hội tụ của chuỗi số $\sum_{n=1}^\infty \frac{\sin n}{\sqrt{n}}$. Chuỗi có hội tụ tuyệt đối không?
> 
> **Lời giải**:
> 1. **Kiểm tra tính hội tụ bằng Tiêu chuẩn Dirichlet**:
>    - Đặt $a_n = \sin n$ và $b_n = \frac{1}{\sqrt{n}}$.
>    - Dãy $b_n = \frac{1}{\sqrt{n}}$ là dãy số dương, đơn điệu giảm và $\lim_{n \to \infty} b_n = 0$.
>    - Xét dãy các tổng riêng của $a_n$:
>      $$ A_n = \sum_{k=1}^n \sin k $$
>      Nhân hai vế với $2\sin(1/2)$:
>      $$ 2\sin(1/2) A_n = \sum_{k=1}^n 2\sin(1/2)\sin k = \sum_{k=1}^n [\cos(k - 1/2) - \cos(k + 1/2)] $$
>      $$ = \cos(1/2) - \cos(n + 1/2) $$
>      Do đó:
>      $$ A_n = \frac{\cos(1/2) - \cos(n + 1/2)}{2\sin(1/2)} $$
>    - Ước lượng chặn trên của $|A_n|$:
>      $$ |A_n| \le \frac{|\cos(1/2)| + |\cos(n + 1/2)|}{2\sin(1/2)} \le \frac{1 + 1}{2\sin(1/2)} = \frac{1}{\sin(1/2)} = M $$
>    - Dãy tổng riêng $A_n$ bị chặn bởi hằng số $M$ độc lập với $n$.
>    - Theo Tiêu chuẩn Dirichlet, chuỗi $\sum_{n=1}^\infty \frac{\sin n}{\sqrt{n}}$ **hội tụ**.
> 
> 2. **Kiểm tra tính hội tụ tuyệt đối**:
>    - Xét chuỗi các giá trị tuyệt đối: $\sum_{n=1}^\infty \frac{|\sin n|}{\sqrt{n}}$.
>    - Sử dụng bất đẳng thức $|\sin n| \ge \sin^2 n = \frac{1 - \cos(2n)}{2}$:
>      $$ \frac{|\sin n|}{\sqrt{n}} \ge \frac{1}{2\sqrt{n}} - \frac{\cos(2n)}{2\sqrt{n}} $$
>    - Chuỗi $\sum_{n=1}^\infty \frac{\cos(2n)}{2\sqrt{n}}$ hội tụ theo Tiêu chuẩn Dirichlet (chứng minh tương tự như trên).
>    - Trong khi đó, chuỗi $\sum_{n=1}^\infty \frac{1}{2\sqrt{n}} = \frac{1}{2} \sum \frac{1}{n^{1/2}}$ là chuỗi Riemann với $p = 1/2 \le 1$ nên **phân kỳ ra $+\infty$**.
>    - Do đó, chuỗi $\sum_{n=1}^\infty \frac{|\sin n|}{\sqrt{n}}$ **phân kỳ**.
> 
> **Kết luận**: Chuỗi $\sum_{n=1}^\infty \frac{\sin n}{\sqrt{n}}$ **hội tụ có điều kiện (bán hội tụ)**, không hội tụ tuyệt đối.

---

### Ví dụ 3: Cạm Bẫy Chuỗi Đan Dấu Không Thỏa Đơn Điệu
> **Đề bài**: Xét tính hội tụ của chuỗi số:
> $$ \sum_{n=2}^\infty \frac{(-1)^n}{\sqrt{n} + (-1)^n} $$
> 
> **Lời giải**:
> 1. **Nhận dạng và cảnh báo cạm bẫy**:
>    - Chuỗi có dạng đan dấu $(-1)^n u_n$ với $u_n = \frac{1}{\sqrt{n} + (-1)^n}$.
>    - Dù $\lim_{n \to \infty} u_n = 0$, nhưng dãy $u_n$ **KHÔNG ĐƠN ĐIỆU GIẢM** vì mẫu số xen kẽ giữa $\sqrt{2k} + 1$ và $\sqrt{2k+1} - 1$.
>    - *Do đó, Tiêu chuẩn Leibniz KHÔNG ÁP DỤNG ĐƯỢC TRỰC TIẾP!*
> 
> 2. **Phân tích tiệm cận bằng lượng liên hợp / khai triển Taylor**:
>    - Trục căn thức ở mẫu hoặc quy đồng:
>      $$ \frac{(-1)^n}{\sqrt{n} + (-1)^n} = \frac{(-1)^n [\sqrt{n} - (-1)^n]}{(\sqrt{n} + (-1)^n)(\sqrt{n} - (-1)^n)} = \frac{(-1)^n \sqrt{n} - (-1)^{2n}}{n - (-1)^{2n}} $$
>      $$ = \frac{(-1)^n \sqrt{n} - 1}{n - 1} = \frac{(-1)^n \sqrt{n}}{n - 1} - \frac{1}{n - 1} $$
> 
> 3. **Khảo sát từng chuỗi thành phần**:
>    - Xét chuỗi thứ nhất: $\sum_{n=2}^\infty \frac{(-1)^n \sqrt{n}}{n - 1}$.
>      Hàm $f(x) = \frac{\sqrt{x}}{x - 1}$ có đạo hàm $f'(x) = \frac{\frac{1}{2\sqrt{x}}(x - 1) - \sqrt{x}}{(x - 1)^2} = \frac{-(x + 1)}{2\sqrt{x}(x - 1)^2} < 0$ với mọi $x > 1$.
>      Do đó dãy $\frac{\sqrt{n}}{n - 1}$ đơn điệu giảm về 0. Theo Tiêu chuẩn Leibniz, chuỗi $\sum_{n=2}^\infty \frac{(-1)^n \sqrt{n}}{n - 1}$ **hội tụ**.
>    - Xét chuỗi thứ hai: $\sum_{n=2}^\infty \frac{1}{n - 1} = \sum_{m=1}^\infty \frac{1}{m}$.
>      Đây là chuỗi điều hòa kinh điển, **phân kỳ ra $+\infty$**.
> 
> 4. **Tổng hợp kết luận**:
>    - Chuỗi ban đầu là hiệu của một chuỗi hội tụ và một chuỗi phân kỳ.
>    - Do đó, chuỗi đã cho **phân kỳ**.
> 
> **Kết luận**: Chuỗi số $\sum_{n=2}^\infty \frac{(-1)^n}{\sqrt{n} + (-1)^n}$ **phân kỳ**.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Khảo Sát Chuỗi Số**
> - ❌ **Quên điều kiện đơn điệu trong Tiêu chuẩn Leibniz**:
>   Chỉ kiểm tra $\lim b_n = 0$ mà không chứng minh $b_{n+1} \le b_n$. Như Ví dụ 3 đã chỉ ra, thiếu tính đơn điệu thì chuỗi đan dấu hoàn toàn có thể phân kỳ!
> - ❌ **Kết luận chuỗi phân kỳ khi D'Alembert hoặc Cauchy Root ra $L = 1$**:
>   Khi $L = 1$, tiêu chuẩn HOÀN TOÀN BẤT LỰC (Inconclusive), không được kết luận chuỗi hội tụ hay phân kỳ. Bắt buộc phải chuyển sang Tiêu chuẩn so sánh, Raabe hoặc Tích phân!
> - ❌ **Tự ý hoán vị số hạng của chuỗi bán hội tụ**:
>   Chỉ có chuỗi hội tụ tuyệt đối mới được giao hoán, nhóm số hạng tùy ý. Chuỗi bán hội tụ (như $\sum \frac{(-1)^{n-1}}{n}$) nếu đổi thứ tự có thể làm tổng thay đổi thành bất kỳ số nào (Định lý Riemann)!
> - ❌ **Nhầm lẫn giữa dãy hội tụ và chuỗi hội tụ**:
>   Dãy $(a_n)$ hội tụ về 0 KHÔNG ĐỒNG NGHĨA chuỗi $\sum a_n$ hội tụ. Phải phân biệt rõ giới hạn của số hạng tổng quát $\lim a_n$ và giới hạn của dãy tổng riêng $\lim S_n$.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho chuỗi số $\sum_{n=1}^\infty a_n$ với $a_n = \left( 1 - \frac{1}{\sqrt{n}} \right)^n$. Khảo sát tính hội tụ của chuỗi.
> 
> **Lời giải**:
> 1. **Xác định dạng và chọn tiêu chuẩn phù hợp**:
>    - Số hạng tổng quát $a_n > 0$ với mọi $n \ge 2$, và có cấu trúc lũy thừa bậc $n$.
>    - Áp dụng Tiêu chuẩn căn số Cauchy (Root Test).
> 
> 2. **Tính căn bậc $n$ của số hạng tổng quát**:
>    $$ \sqrt[n]{a_n} = \sqrt[n]{\left( 1 - \frac{1}{\sqrt{n}} \right)^n} = 1 - \frac{1}{\sqrt{n}} $$
> 
> 3. **Tìm giới hạn khi $n \to \infty$**:
>    $$ L = \lim_{n \to \infty} \sqrt[n]{a_n} = \lim_{n \to \infty} \left( 1 - \frac{1}{\sqrt{n}} \right) = 1 - 0 = 1 $$
>    - Vì $L = 1$, Tiêu chuẩn Cauchy không đưa ra kết luận. Cần khảo sát trực tiếp số hạng tổng quát $a_n$.
> 
> 4. **Khảo sát giới hạn của $a_n$ khi $n \to \infty$**:
>    - Biểu diễn $a_n$ dưới dạng hàm mũ:
>      $$ a_n = \exp\left( n \ln\left( 1 - \frac{1}{\sqrt{n}} \right) \right) $$
>    - Sử dụng khai triển Maclaurin của $\ln(1 - x) = -x - \frac{x^2}{2} + o(x^2)$ khi $x = \frac{1}{\sqrt{n}} \to 0$:
>      $$ \ln\left( 1 - \frac{1}{\sqrt{n}} \right) = -\frac{1}{\sqrt{n}} - \frac{1}{2n} + o\left(\frac{1}{n}\right) $$
>    - Nhân với $n$:
>      $$ n \ln\left( 1 - \frac{1}{\sqrt{n}} \right) = n \left( -\frac{1}{\sqrt{n}} - \frac{1}{2n} + o\left(\frac{1}{n}\right) \right) = -\sqrt{n} - \frac{1}{2} + o(1) $$
>    - Khi $n \to \infty$, ta có $-\sqrt{n} \to -\infty$, suy ra:
>      $$ \lim_{n \to \infty} n \ln\left( 1 - \frac{1}{\sqrt{n}} \right) = -\infty $$
>    - Do đó:
>      $$ \lim_{n \to \infty} a_n = \lim_{n \to \infty} e^{-\sqrt{n} - 1/2 + o(1)} = 0 $$
>    - Giới hạn bằng 0, thỏa mãn điều kiện cần nhưng chưa kết luận được hội tụ.
> 
> 5. **Đánh giá so sánh với chuỗi lũy thừa**:
>    - Nhận thấy $-\sqrt{n} \to -\infty$ nhanh hơn mọi hàm logarit. Cụ thể, so sánh với $\frac{1}{n^2}$:
>      $$ \lim_{n \to \infty} \frac{a_n}{1/n^2} = \lim_{n \to \infty} n^2 a_n = \lim_{n \to \infty} \exp(2\ln n - \sqrt{n} - 1/2) $$
>    - Vì $\lim_{n \to \infty} \frac{2\ln n}{\sqrt{n}} = 0$, ta có $2\ln n - \sqrt{n} = \sqrt{n} \left( \frac{2\ln n}{\sqrt{n}} - 1 \right) \to -\infty$.
>    - Do đó:
>      $$ \lim_{n \to \infty} n^2 a_n = 0 $$
>    - Theo định nghĩa giới hạn, tồn tại $n_0 \in \mathbb{N}$ sao cho với mọi $n \ge n_0$:
>      $$ n^2 a_n \le 1 \iff 0 < a_n \le \frac{1}{n^2} $$
> 
> 6. **Kết luận theo Tiêu chuẩn so sánh trực tiếp**:
>    - Chuỗi $\sum_{n=1}^\infty \frac{1}{n^2}$ là chuỗi Riemann với $p = 2 > 1$ nên hội tụ.
>    - Vì $0 < a_n \le \frac{1}{n^2}$ với mọi $n \ge n_0$, theo Tiêu chuẩn so sánh trực tiếp, chuỗi $\sum_{n=1}^\infty a_n$ **hội tụ**.
> 
> **Kết luận**: Chuỗi số đã cho hội tụ.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Series-Convergence]]
- **Chuyên đề Chuỗi Lũy Thừa**: [[Pattern-GT-Series-Power]]
- **Chuyên đề Hội Tụ Đều**: [[Pattern-GT-Uniform-Convergence]]
- **Chuyên đề Khai Triển Tiệm Cận**: [[Pattern-GT-Asymptotic-Expansion]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#4️⃣ CHUỖI SỐ & CHUỖI HÀM (Chuyên sâu - Tách biệt)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
