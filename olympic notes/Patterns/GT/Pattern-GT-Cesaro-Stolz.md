---
title: "[Pattern] Định Lý Stolz-Cesàro - Giới Hạn Dãy Phân Thức, Trung Bình Cesàro & Tiệm Cận Dãy Đệ Quy"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/day-so
aliases:
  - "[Pattern] Định lý Stolz-Cesàro"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Cesaro-Stolz]]"
  - "[[Pattern-GT-Asymptotic-Expansion]]"
  - "[[Pattern-GT-Riemann-Sum-Limit]]"
  - "[[Pattern-GT-Fixed-Point]]"
priority: core
study_status: todo
---

# 📐 ĐỊNH LÝ STOLZ-CESÀRO (STOLZ-CESÀRO THEOREM) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững công cụ vi phân rời rạc tối thượng cho giới hạn dãy số dạng phân thức $\lim \frac{a_n}{b_n}$ (tương đương với quy tắc L'Hôpital trong hàm số liên tục): Định lý Stolz-Cesàro Thể 1 (dạng $\frac{\bullet}{\infty}$) và Thể 2 (dạng $\frac{0}{0}$), Bổ đề Trung bình Cesàro và Trung bình nhân Cauchy, Tiêu chuẩn Cauchy-D'Alembert liên hệ $\lim \sqrt[n]{x_n}$ và $\lim \frac{x_{n+1}}{x_n}$, và Kỹ thuật chuẩn hóa số mũ tiệm cận cho các dãy số đệ quy phi tuyến $x_{n+1} = f(x_n)$. Pattern **nền tảng cốt lõi, xuất hiện liên tục trong đề thi OLP Sinh viên Giải tích** (Kỷ yếu 2022, 2020, 2018, 2015, GT 2026 Đợt 2).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Định lý Stolz-Cesàro, sai phân rời rạc ($a_{n+1} - a_n$), dãy mẫu số đơn điệu ngặt ($b_{n+1} > b_n$ hoặc $b_{n+1} < b_n$), dạng vô định $\frac{\infty}{\infty}$, dạng vô định $\frac{0}{0}$, trung bình Cesàro (Cesàro Mean - $\frac{1}{n} \sum_{k=1}^n x_k$), trung bình nhân Cauchy ($\sqrt[n]{\prod_{k=1}^n x_k}$), giới hạn căn bậc $n$ ($\lim_{n \to \infty} \sqrt[n]{x_n}$), dãy truy hồi phi tuyến ($x_{n+1} = f(x_n)$), tốc độ tiệm cận ($x_n \sim c \, n^{-\alpha}$), phương pháp đổi biến tiệm cận ($y_n = x_n^{-p}$).
- **Dạng toán OLP thường gặp**:
  - Tính giới hạn phân thức của các tổng lũy thừa, tổng tích lũy: $\lim_{n \to \infty} \frac{\sum_{k=1}^n k^p}{n^{p+1}}$, $\lim_{n \to \infty} \frac{\sum_{k=1}^n \frac{1}{\sqrt{k}}}{\sqrt{n}}$, $\lim_{n \to \infty} \frac{\ln(n!)}{n \ln n}$
  - Tính giới hạn của dãy trung bình cộng, trung bình nhân hoặc trung bình trọng số
  - Tìm giới hạn dạng căn số: $\lim_{n \to \infty} \sqrt[n]{\frac{(2n)!}{(n!)^2}}$ bằng tiêu chuẩn tỉ số Cauchy
  - Xác định bậc tiệm cận và hằng số tiệm cận của dãy số xác định bởi công thức đệ quy $x_{n+1} = \sin(x_n)$, $x_{n+1} = x_n - x_n^2$, $x_{n+1} = x_n + \frac{1}{x_n}$
  - Tìm số hạng tiệm cận thứ hai qua hai lần áp dụng Stolz-Cesàro

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định Lý Stolz-Cesàro Thể 1 (Dạng $\frac{\bullet}{\infty}$)

> [!theorem] **Định Lý Stolz-Cesàro Thể 1 (Dạng $\frac{\bullet}{\infty}$)**
> Cho $(a_n)_{n=1}^\infty$ và $(b_n)_{n=1}^\infty$ là hai dãy số thực thỏa mãn các điều kiện:
> 1. Dãy $(b_n)$ là dãy **tăng ngặt** kể từ một chỉ số nào đó (tức $b_{n+1} > b_n$ với mọi $n \ge N_0$).
> 2. $\lim_{n \to \infty} b_n = +\infty$.
> 3. Tồn tại giới hạn hữu hạn hoặc vô hạn:
>    $$ \lim_{n \to \infty} \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = L \in [-\infty, +\infty] $$
> Khi đó, giới hạn của tỉ số ban đầu tồn tại và bằng đúng $L$:
> $$ \lim_{n \to \infty} \frac{a_n}{b_n} = L $$
> 
> *Điểm đặc biệt quan trọng*: Định lý **hoàn toàn không yêu cầu** dãy tử số $a_n \to +\infty$! Dãy $(a_n)$ có thể dao động, bị chặn, hoặc tiến về bất kỳ giới hạn nào.

---

### 2.2. Định Lý Stolz-Cesàro Thể 2 (Dạng $\frac{0}{0}$)

> [!theorem] **Định Lý Stolz-Cesàro Thể 2 (Dạng $\frac{0}{0}$)**
> Cho $(a_n)_{n=1}^\infty$ và $(b_n)_{n=1}^\infty$ là hai dãy số thực thỏa mãn các điều kiện:
> 1. $\lim_{n \to \infty} a_n = 0$ và $\lim_{n \to \infty} b_n = 0$.
> 2. Dãy $(b_n)$ là dãy **giảm ngặt** kể từ một chỉ số nào đó ($b_{n+1} < b_n$ với mọi $n \ge N_0$).
> 3. Tồn tại giới hạn:
>    $$ \lim_{n \to \infty} \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = L \in [-\infty, +\infty] $$
> Khi đó:
> $$ \lim_{n \to \infty} \frac{a_n}{b_n} = L $$

---

### 2.3. Các Hệ Quả Kinh Điển Của Định Lý Stolz-Cesàro

#### Hệ Quả 1: Bổ Đề Trung Bình Cesàro (Cesàro Mean)
Nếu dãy số thực $(x_n)$ hội tụ về $L$ ($\lim_{n \to \infty} x_n = L$), thì dãy trung bình cộng của nó cũng hội tụ về $L$:
$$ \lim_{n \to \infty} \frac{x_1 + x_2 + \dots + x_n}{n} = L $$
*Chứng minh qua Stolz-Cesàro*: Đặt $a_n = \sum_{k=1}^n x_k$ và $b_n = n$. Khi đó $b_n$ tăng ngặt ra $+\infty$, và:
$$ \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \frac{x_{n+1}}{(n+1) - n} = x_{n+1} \to L \implies \lim_{n \to \infty} \frac{a_n}{b_n} = L $$

#### Hệ Quả 2: Trung Bình Trọng Số Cesàro
Cho dãy số dương $(\alpha_n)$ thỏa mãn $\sum_{k=1}^\infty \alpha_k = +\infty$. Đặt $A_n = \sum_{k=1}^n \alpha_k$.
Nếu $\lim_{n \to \infty} x_n = L$, thì trung bình trọng số:
$$ \lim_{n \to \infty} \frac{\alpha_1 x_1 + \alpha_2 x_2 + \dots + \alpha_n x_n}{\alpha_1 + \alpha_2 + \dots + \alpha_n} = L $$

#### Hệ Quả 3: Bổ Đề Trung Bình Nhân Cauchy
Nếu dãy số thực dương $(x_n)$ hội tụ về $L > 0$ ($\lim_{n \to \infty} x_n = L$), thì dãy trung bình nhân cũng hội tụ về $L$:
$$ \lim_{n \to \infty} \sqrt[n]{x_1 x_2 \dots x_n} = L $$
*Chứng minh*: Lấy logarithm chuyển về trung bình Cesàro: $\ln\sqrt[n]{\prod_{k=1}^n x_k} = \frac{1}{n} \sum_{k=1}^n \ln(x_k) \to \ln L$.

#### Hệ Quả 4: Tiêu Chuẩn Tỉ Số - Căn Số Cauchy (Cauchy-D'Alembert Criterion)
Cho dãy số dương $(u_n)_{n=1}^\infty$. Nếu tồn tại giới hạn của tỉ số hai số hạng liên tiếp:
$$ \lim_{n \to \infty} \frac{u_{n+1}}{u_n} = L \in [0, +\infty] $$
thì giới hạn của căn bậc $n$ cũng tồn tại và bằng đúng $L$:
$$ \lim_{n \to \infty} \sqrt[n]{u_n} = L $$
*Ý nghĩa*: Cho phép tính giới hạn căn số phức tạp bằng cách lấy tỉ số hai số hạng liên tiếp (rút gọn giai thừa cực nhanh).

---

### 2.4. Kỹ Thuật Tìm Bậc Tiệm Cận Của Dãy Đệ Quy Phi Tuyến

Cho dãy số $(x_n)$ xác định bởi $x_1 > 0$ và $x_{n+1} = f(x_n)$ với $x_n \to 0^+$ khi $n \to \infty$.
Giả sử $f(x)$ có khai triển Taylor tại $x = 0$:
$$ f(x) = x - c x^{p+1} + o(x^{p+1}) \quad (c > 0, p > 0) $$
Để tìm tốc độ tiệm cận của $x_n$, ta tìm số mũ $\alpha$ sao cho $\frac{1}{x_{n+1}^\alpha} - \frac{1}{x_n^\alpha}$ tiến về một hằng số khác không.

> [!theorem] **Định Lý Tiệm Cận Dãy Đệ Quy (De Bruijn)**
> Cho dãy số $(x_n)$ thỏa mãn $x_n > 0$, $x_n \to 0$ và:
> $$ x_{n+1} = x_n - c x_n^{p+1} + O(x_n^{p+2}) \quad (c > 0, p > 0) $$
> Khi đó:
> $$ \lim_{n \to \infty} n^{1/p} x_n = \left( \frac{1}{c p} \right)^{1/p} $$
> Nghĩa là:
> $$ x_n \sim \left( \frac{1}{c p \, n} \right)^{1/p} \quad (n \to \infty) $$
> *Chứng minh qua Stolz-Cesàro*: Đặt $a_n = x_n^{-p}$ và $b_n = n$. Khi đó:
> $$ a_{n+1} - a_n = x_{n+1}^{-p} - x_n^{-p} = (x_n - c x_n^{p+1} + \dots)^{-p} - x_n^{-p} = x_n^{-p} \left[ (1 - c x_n^p)^{-p} - 1 \right] $$
> Khai triển nhị thức $(1 - u)^{-p} = 1 + p u + O(u^2)$:
> $$ a_{n+1} - a_n = x_n^{-p} \left[ 1 + p c x_n^p + O(x_n^{2p}) - 1 \right] = p c + O(x_n^p) \to p c $$
> Áp dụng Stolz-Cesàro Thể 1: $\lim_{n \to \infty} \frac{x_n^{-p}}{n} = p c \implies \lim_{n \to \infty} n x_n^p = \frac{1}{p c}$.

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A[Giới hạn dãy số phân thức L = lim a_n / b_n] --> B{Dạng vô định là gì?}
    B -- Mẫu số b_n tiến ra vô cùng: dạng */oo --> C[Kiểm tra: b_n tăng ngặt và b_n -> +oo]
    C --> D[Tính tỉ số sai phân: Delta a_n / Delta b_n = a_n+1 - a_n / b_n+1 - b_n]
    B -- Cả a_n, b_n cùng tiến về 0: dạng 0/0 --> E[Kiểm tra: b_n giảm ngặt về 0]
    E --> D
    D --> F{Tỉ số sai phân có giới hạn L không?}
    F -- Có giới hạn L --> G[Kết luận: lim a_n / b_n = L]
    F -- Vẫn còn dạng vô định */oo --> H[Áp dụng Stolz-Cesàro lần 2 hoặc dùng Taylor]
    A -- Dãy căn bậc n: lim căn_n u_n --> I[Chuyển sang tỉ số: tính lim u_n+1 / u_n = L]
    A -- Dãy đệ quy phi tuyến x_n+1 = f x_n --> J[Khai triển Taylor f x quanh 0, chọn số mũ p cho a_n = x_n^-p]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tổng Lũy Thừa Bậc Cao (Thể 1)
> **Đề bài**: Cho số thực $p > -1$. Tính giới hạn:
> $$ L = \lim_{n \to \infty} \frac{1^p + 2^p + \dots + n^p}{n^{p+1}} $$
> 
> **Lời giải**:
> 1. Đặt dãy số ở tử số và mẫu số:
>    $$ a_n = \sum_{k=1}^n k^p, \qquad b_n = n^{p+1} $$
> 2. Kiểm tra điều kiện áp dụng Định lý Stolz-Cesàro:
>    - Vì $p + 1 > 0$, hàm số $x \mapsto x^{p+1}$ đồng biến ngặt trên $[1, +\infty)$, do đó dãy $(b_n)$ là dãy tăng ngặt: $b_{n+1} > b_n$ với mọi $n \ge 1$.
>    - Hơn nữa $\lim_{n \to \infty} b_n = \lim_{n \to \infty} n^{p+1} = +\infty$.
>    - Điều kiện Thể 1 được thỏa mãn trọn vẹn.
> 3. Lập tỉ số các sai phân:
>    $$ a_{n+1} - a_n = (n + 1)^p $$
>    $$ b_{n+1} - b_n = (n + 1)^{p+1} - n^{p+1} $$
> 4. Rút gọn và tính giới hạn của tỉ số sai phân:
>    $$ \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \frac{(n + 1)^p}{(n + 1)^{p+1} - n^{p+1}} = \frac{(n + 1)^p}{n^{p+1} \left[ \left(1 + \frac{1}{n}\right)^{p+1} - 1 \right]} $$
>    Sử dụng khai triển tiệm cận $\left(1 + \frac{1}{n}\right)^{p+1} - 1 = (p + 1)\frac{1}{n} + O\left(\frac{1}{n^2}\right)$:
>    $$ (n + 1)^{p+1} - n^{p+1} = n^{p+1} \left[ \frac{p+1}{n} + O\left(\frac{1}{n^2}\right) \right] = (p + 1) n^p + O(n^{p-1}) $$
>    Do đó:
>    $$ \lim_{n \to \infty} \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \lim_{n \to \infty} \frac{n^p \left(1 + \frac{1}{n}\right)^p}{(p + 1) n^p + O(n^{p-1})} = \frac{1}{p + 1} $$
> 5. Áp dụng Định lý Stolz-Cesàro:
>    $$ L = \lim_{n \to \infty} \frac{a_n}{b_n} = \frac{1}{p + 1} $$
> 
> **Kết luận**: $L = \frac{1}{p + 1}$.

---

### Ví dụ 2: Ứng Dụng Tiêu Chuẩn Cauchy-D'Alembert Cho Căn Bậc $n$
> **Đề bài**: Tính giới hạn:
> $$ L = \lim_{n \to \infty} \frac{\sqrt[n]{(2n)!}}{n^2} $$
> 
> **Lời giải**:
> 1. Đưa toàn bộ biểu thức vào bên trong căn bậc $n$:
>    $$ \frac{\sqrt[n]{(2n)!}}{n^2} = \sqrt[n]{\frac{(2n)!}{(n^2)^n}} = \sqrt[n]{\frac{(2n)!}{n^{2n}}} $$
>    Đặt $u_n = \frac{(2n)!}{n^{2n}} > 0$.
> 2. Tính tỉ số hai số hạng liên tiếp $\frac{u_{n+1}}{u_n}$:
>    $$ \frac{u_{n+1}}{u_n} = \frac{(2n + 2)!}{(n + 1)^{2n + 2}} \cdot \frac{n^{2n}}{(2n)!} = \frac{(2n + 2)(2n + 1) (2n)!}{(2n)!} \cdot \frac{n^{2n}}{(n + 1)^2 (n + 1)^{2n}} $$
>    $$ = \frac{2(n + 1)(2n + 1)}{(n + 1)^2} \cdot \left( \frac{n}{n + 1} \right)^{2n} = \frac{2(2n + 1)}{n + 1} \cdot \frac{1}{\left(1 + \frac{1}{n}\right)^{2n}} $$
> 3. Lấy giới hạn khi $n \to \infty$:
>    - $\lim_{n \to \infty} \frac{2(2n + 1)}{n + 1} = 4$.
>    - $\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^{2n} = \left[ \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n \right]^2 = e^2$.
>    Do đó:
>    $$ \lim_{n \to \infty} \frac{u_{n+1}}{u_n} = \frac{4}{e^2} $$
> 4. Áp dụng **Tiêu Chuẩn Tỉ Số - Căn Số Cauchy**:
>    $$ L = \lim_{n \to \infty} \sqrt[n]{u_n} = \lim_{n \to \infty} \frac{u_{n+1}}{u_n} = \frac{4}{e^2} $$
> 
> **Kết luận**: $L = \frac{4}{e^2}$.

---

### Ví dụ 3: Xác Định Tốc Độ Tiệm Cận Của Dãy Đệ Quy Phi Tuyến
> **Đề bài**: Cho dãy số $(x_n)_{n=1}^\infty$ xác định bởi:
> $$ x_1 = 1, \qquad x_{n+1} = \sin(x_n) \quad (\forall n \ge 1) $$
> 1. Chứng minh rằng $\lim_{n \to \infty} x_n = 0$.
> 2. Tính giới hạn $\lim_{n \to \infty} \sqrt{n} \, x_n$.
> 
> **Lời giải**:
> 1. **Khảo sát sự hội tụ của $(x_n)$**:
>    - Vì $x_1 = 1 \in (0, \pi/2)$ và với mọi $x \in (0, 1]$, ta luôn có $0 < \sin x < x$.
>    - Bằng quy nạp, $0 < x_n \le 1$ với mọi $n \ge 1$.
>    - Vì $x_{n+1} = \sin(x_n) < x_n$, dãy $(x_n)$ giảm ngặt và bị chặn dưới bởi 0.
>    - Theo định lý Weierstrass, tồn tại giới hạn hữu hạn $L = \lim_{n \to \infty} x_n$.
>    - Lấy giới hạn hai vế của hệ thức truy hồi: $L = \sin L$.
>    - Phương trình $L = \sin L$ chỉ có nghiệm duy nhất $L = 0$ trên $[0, 1]$. Vậy $\lim_{n \to \infty} x_n = 0$.
> 
> 2. **Tìm bậc tiệm cận bằng Định lý Stolz-Cesàro**:
>    - Khai triển Taylor của $\sin x$ tại $x = 0$:
>      $$ x_{n+1} = \sin(x_n) = x_n - \frac{x_n^3}{6} + O(x_n^5) $$
>      Ở đây $c = 1/6$ và $p = 2$.
>    - Xét dãy $a_n = \frac{1}{x_n^2}$ và $b_n = n$.
>    - Rõ ràng dãy $b_n = n$ tăng ngặt và $b_n \to +\infty$.
>    - Tính sai phân $a_{n+1} - a_n$:
>      $$ a_{n+1} - a_n = \frac{1}{x_{n+1}^2} - \frac{1}{x_n^2} = \frac{1}{\left(x_n - \frac{x_n^3}{6} + O(x_n^5)\right)^2} - \frac{1}{x_n^2} $$
>      $$ = \frac{1}{x_n^2 \left(1 - \frac{x_n^2}{6} + O(x_n^4)\right)^2} - \frac{1}{x_n^2} = \frac{1}{x_n^2} \left[ \left(1 - \frac{x_n^2}{6} + O(x_n^4)\right)^{-2} - 1 \right] $$
>    - Áp dụng khai triển $(1 - u)^{-2} = 1 + 2u + O(u^2)$ với $u = \frac{x_n^2}{6}$:
>      $$ \left(1 - \frac{x_n^2}{6}\right)^{-2} = 1 + 2\left(\frac{x_n^2}{6}\right) + O(x_n^4) = 1 + \frac{x_n^2}{3} + O(x_n^4) $$
>    - Thay vào biểu thức sai phân:
>      $$ a_{n+1} - a_n = \frac{1}{x_n^2} \left[ 1 + \frac{x_n^2}{3} + O(x_n^4) - 1 \right] = \frac{1}{x_n^2} \left[ \frac{x_n^2}{3} + O(x_n^4) \right] = \frac{1}{3} + O(x_n^2) $$
>    - Lấy giới hạn khi $n \to \infty$ (do $x_n \to 0$):
>      $$ \lim_{n \to \infty} (a_{n+1} - a_n) = \frac{1}{3} $$
>    - Vì $b_{n+1} - b_n = (n + 1) - n = 1$, ta có:
>      $$ \lim_{n \to \infty} \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \frac{1/3}{1} = \frac{1}{3} $$
>    - Theo **Định lý Stolz-Cesàro Thể 1**:
>      $$ \lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{\frac{1}{x_n^2}}{n} = \frac{1}{3} \iff \lim_{n \to \infty} n x_n^2 = 3 $$
>    - Lấy căn bậc hai hai vế (vì $x_n > 0$):
>      $$ \lim_{n \to \infty} \sqrt{n} \, x_n = \sqrt{3} $$
> 
> **Kết luận**: $\lim_{n \to \infty} \sqrt{n} \, x_n = \sqrt{3}$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Định lý Stolz-Cesàro**
> - ❌ **Áp dụng Stolz-Cesàro khi mẫu số $(b_n)$ không đơn điệu ngặt**:
>   Đây là lỗi sai phổ biến nhất! Ví dụ với $b_n = n + (-1)^n$, dãy $(b_n)$ tăng về $+\infty$ nhưng KHÔNG tăng ngặt ($b_{2k} = 2k + 1, b_{2k+1} = 2k$, bị tụt lùi). Khi đó định lý Stolz-Cesàro KHÔNG được phép sử dụng.
> - ❌ **Áp dụng chiều ngược lại (Đảo của Stolz-Cesàro)**:
>   Biết $\lim \frac{a_n}{b_n} = L$ **KHÔNG SUY RA** $\lim \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = L$!
>   *Phản ví dụ*: Xét $a_n = n + (-1)^n$ và $b_n = n$. Rõ ràng $\lim \frac{a_n}{b_n} = 1$. Tuy nhiên $\frac{a_{n+1} - a_n}{b_{n+1} - b_n} = 1 + 2(-1)^{n+1}$ dao động vĩnh viễn và không có giới hạn!
> - ❌ **Nhầm lẫn giữa Thể 1 ($\frac{\bullet}{\infty}$) và Thể 2 ($\frac{0}{0}$)**:
>   Ở Thể 2 ($\frac{0}{0}$), BẮT BUỘC cả $a_n \to 0$ VÀ $b_n \to 0$. Nếu chỉ có $b_n \to 0$ mà $a_n \not\to 0$ thì không được dùng Thể 2.
> - ❌ **Chọn sai số mũ tiệm cận cho dãy đệ quy**:
>   Nếu chọn sai số mũ $p$ (ví dụ chọn $a_n = x_n^{-1}$ thay vì $x_n^{-2}$ cho bài $x_{n+1} = \sin x_n$), hiệu $a_{n+1} - a_n$ sẽ tiến về 0 hoặc $\infty$, không áp dụng được Stolz-Cesàro. Phải luôn khai triển Taylor để tìm đúng số mũ triệt tiêu hệ số!

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho dãy số $(x_n)_{n=1}^\infty$ xác định bởi:
> $$ x_1 = 1, \qquad x_{n+1} = x_n + \frac{1}{x_n} \quad (\forall n \ge 1) $$
> 1. Chứng minh rằng $\lim_{n \to \infty} x_n = +\infty$.
> 2. Tìm giới hạn $\lim_{n \to \infty} \frac{x_n}{\sqrt{n}}$.
> 3. Tìm số hạng tiệm cận thứ hai: tính $\lim_{n \to \infty} \frac{x_n^2 - 2n}{\ln n}$.
> 
> **Lời giải**:
> 1. **Chứng minh $\lim_{n \to \infty} x_n = +\infty$**:
>    - Bằng quy nạp, ta có $x_n > 0$ với mọi $n \ge 1$.
>    - Xét hiệu: $x_{n+1} - x_n = \frac{1}{x_n} > 0$, suy ra $(x_n)$ là dãy số tăng ngặt.
>    - Giả sử phản chứng rằng $(x_n)$ bị chặn trên. Khi đó tồn tại giới hạn hữu hạn $L = \lim x_n$ ($L > 0$).
>    - Lấy giới hạn hai vế: $L = L + \frac{1}{L} \implies \frac{1}{L} = 0$ (vô nghiệm).
>    - Mâu thuẫn chứng tỏ $(x_n)$ không bị chặn trên.
>    - Vì dãy tăng ngặt và không bị chặn trên, ta kết luận: $\lim_{n \to \infty} x_n = +\infty$.
> 
> 2. **Tìm $\lim_{n \to \infty} \frac{x_n}{\sqrt{n}}$**:
>    - Bình phương hai vế của hệ thức truy hồi:
>      $$ x_{n+1}^2 = \left(x_n + \frac{1}{x_n}\right)^2 = x_n^2 + 2 + \frac{1}{x_n^2} $$
>      $$ \implies x_{n+1}^2 - x_n^2 = 2 + \frac{1}{x_n^2} $$
>    - Đặt $a_n = x_n^2$ và $b_n = n$.
>    - Rõ ràng dãy $b_n = n$ tăng ngặt và $\lim_{n \to \infty} b_n = +\infty$.
>    - Xét tỉ số các sai phân:
>      $$ \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \frac{x_{n+1}^2 - x_n^2}{(n+1) - n} = 2 + \frac{1}{x_n^2} $$
>    - Vì $\lim_{n \to \infty} x_n = +\infty$, ta có $\lim_{n \to \infty} \frac{1}{x_n^2} = 0$. Do đó:
>      $$ \lim_{n \to \infty} \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = 2 + 0 = 2 $$
>    - Theo **Định lý Stolz-Cesàro Thể 1**:
>      $$ \lim_{n \to \infty} \frac{x_n^2}{n} = 2 $$
>    - Lấy căn bậc hai hai vế (vì $x_n > 0$):
>      $$ \lim_{n \to \infty} \frac{x_n}{\sqrt{n}} = \sqrt{2} $$
> 
> 3. **Tìm $\lim_{n \to \infty} \frac{x_n^2 - 2n}{\ln n}$**:
>    - Đặt $u_n = x_n^2 - 2n$ và $v_n = \ln n$.
>    - Dãy $v_n = \ln n$ tăng ngặt ra $+\infty$.
>    - Tính sai phân tử số:
>      $$ u_{n+1} - u_n = (x_{n+1}^2 - 2(n + 1)) - (x_n^2 - 2n) = (x_{n+1}^2 - x_n^2) - 2 = \left(2 + \frac{1}{x_n^2}\right) - 2 = \frac{1}{x_n^2} $$
>    - Tính sai phân mẫu số:
>      $$ v_{n+1} - v_n = \ln(n + 1) - \ln n = \ln\left(1 + \frac{1}{n}\right) $$
>    - Lập tỉ số sai phân:
>      $$ \frac{u_{n+1} - u_n}{v_{n+1} - v_n} = \frac{\frac{1}{x_n^2}}{\ln\left(1 + \frac{1}{n}\right)} = \frac{n}{x_n^2} \cdot \frac{1/n}{\ln(1 + 1/n)} $$
>    - Từ kết quả câu 2: $\lim_{n \to \infty} \frac{x_n^2}{n} = 2 \implies \lim_{n \to \infty} \frac{n}{x_n^2} = \frac{1}{2}$.
>    - Giới hạn cơ bản: $\lim_{n \to \infty} \frac{1/n}{\ln(1 + 1/n)} = 1$.
>    - Do đó:
>      $$ \lim_{n \to \infty} \frac{u_{n+1} - u_n}{v_{n+1} - v_n} = \frac{1}{2} \times 1 = \frac{1}{2} $$
>    - Áp dụng lại **Định lý Stolz-Cesàro Thể 1**:
>      $$ \lim_{n \to \infty} \frac{x_n^2 - 2n}{\ln n} = \frac{1}{2} $$
> 
> **Kết luận**: $\lim_{n \to \infty} \frac{x_n}{\sqrt{n}} = \sqrt{2}$ và $\lim_{n \to \infty} \frac{x_n^2 - 2n}{\ln n} = \frac{1}{2}$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Cesaro-Stolz]]
- **Chuyên đề Khai triển Tiệm cận**: [[Pattern-GT-Asymptotic-Expansion]]
- **Chuyên đề Tổng Riemann & Giới hạn**: [[Pattern-GT-Riemann-Sum-Limit]]
- **Chuyên đề Điểm Bất Động**: [[Pattern-GT-Fixed-Point]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
