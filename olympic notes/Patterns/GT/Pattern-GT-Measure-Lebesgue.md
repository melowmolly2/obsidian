---
title: "[Pattern] Đo lường & Lebesgue - MCT, DCT, Fatou, Fubini, L^p spaces"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/do-luong
aliases:
  - "[Pattern] Đo lường & Lebesgue"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Measure-Lebesgue]]"
  - "[[Pattern-GT-Measure-Convergence]]"
priority: advanced
study_status: todo
---

# 📐 ĐO LƯỜNG & LEBESGUE - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Không gian đo, tích phân Lebesgue, các định lý hội tụ (MCT, DCT, Fatou), Fubini-Tonelli, không gian L^p. Pattern **cơ bản-cao** (Kỷ yếu 2023, 2022, GT 2026 Tuần 4-5).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: $\sigma$-đại số, hàm đo, hàm đo được, tích phân Lebesgue, MCT, DCT, Fatou, Fubini, L^p, Hölder, Minkowski
- **Điều kiện**: Không gian đo $(X, \mathcal{F}, \mu)$, hàm đo được $f: X \to [-\infty, \infty]$
- **Dạng toán thường gặp**:
  - Chứng minh hàm đo được / tính tích phân
  - Áp dụng MCT/DCT/Fatou để đổi limit và tích phân
  - Tính tích phân nhiều biến (Fubini)
  - Bất đẳng thức Hölder, Minkowski trong L^p

---

## 2. CÁC KHÁI NIỆM VÀ ĐỊNH LÝ CỐT LÕI (CHEATSHEET ĐẦY ĐỦ)

### 2.1. Không gian đo (Measure Space)
> **Định nghĩa**: Một **không gian đo** là bộ ba $(X, \mathcal{F}, \mu)$ trong đó:
> - $X$ là một tập hợp không rỗng
> - $\mathcal{F}$ là một **$\sigma$-đại số** trên $X$:
>   - $\emptyset \in \mathcal{F}, X \in \mathcal{F}$
>   - $A \in \mathcal{F} \Rightarrow A^c \in \mathcal{F}$ (đóng dưới phần bù)
>   - $A_n \in \mathcal{F} \Rightarrow \bigcup_{n=1}^\infty A_n \in \mathcal{F}$ (đóng dưới hợp đếm được)
> - $\mu: \mathcal{F} \to [0, \infty]$ là một **hàm đo**:
>   - $\mu(\emptyset) = 0$
>   - **Tính cộng đếm được (countable additivity)**: Nếu $(A_n)$ rời nhau đôi một thì $\mu(\bigcup A_n) = \sum \mu(A_n)$

**Ví dụ quan trọng**:
- **Đo Lebesgue trên $\mathbb{R}^n$**: $\mathcal{L}$ là $\sigma$-đại số Lebesgue, $\mu = m$ (thể tích)
- **Đo đếm**: $\mathcal{F} = \mathcal{P}(X)$, $\mu(A) = |A|$ (số phần tử)
- **Đo Dirac**: $\delta_x(A) = 1$ nếu $x \in A$, ngược lại $0$

### 2.2. Hàm đo được (Measurable Function)
> **Định nghĩa**: Hàm $f: X \to [-\infty, \infty]$ gọi là **$\mathcal{F}$-đo được** nếu $\forall a \in \mathbb{R}$:
> $$ f^{-1}((a, \infty]) = \{x \in X: f(x) > a\} \in \mathcal{F} $$
> Tương đương với các điều kiện: $f^{-1}([a, \infty]) \in \mathcal{F}$, $f^{-1}((-\infty, a)) \in \mathcal{F}$, $f^{-1}((-\infty, a]) \in \mathcal{F}$.

**Tính chất**:
- Hàm liên tục trên $\mathbb{R}^n$ là đo được Lebesgue
- Hợp, tích, thương, $\sup$, $\inf$, $\limsup$, $\liminf$ của các hàm đo được là đo được
- Hàm đơn giản (simple function): $s = \sum_{i=1}^n a_i \mathbf{1}_{E_i}$ với $a_i \in \mathbb{R}$, $E_i \in \mathcal{F}$

### 2.3. Tích phân Lebesgue
> **Xây dựng theo thứ bậc**:
> 1. **Hàm đơn giản không âm**: $s = \sum a_i \mathbf{1}_{E_i}$, $a_i \ge 0$:
>    $$ \int_X s \, d\mu = \sum_{i=1}^n a_i \mu(E_i) \quad (\text{với quy ước } 0 \cdot \infty = 0) $$
> 
> 2. **Hàm đo được không âm** $f \ge 0$:
>    $$ \int_X f \, d\mu = \sup \left\{ \int_X s \, d\mu : 0 \le s \le f, s \text{ đơn giản} \right\} $$
> 
> 3. **Hàm đo được chung** $f$:
>    - Phân tích: $f = f^+ - f^-$ với $f^+ = \max(f,0)$, $f^- = \max(-f,0)$
>    - Nếu $\int f^+ < \infty$ **hoặc** $\int f^- < \infty$:
>      $$ \int_X f \, d\mu = \int_X f^+ \, d\mu - \int_X f^- \, d\mu $$
>    - Nếu cả hai đều $= \infty$, tích phân **không xác định** ($\infty - \infty$)
> 
> 4. **Hàm khả tích ($f \in L^1$)**:
>    $$ f \in L^1(\mu) \Leftrightarrow \int_X |f| \, d\mu < \infty $$
>    Khi đó $\int f$ xác định và hữu hạn.

### 2.4. Các định lý hội tụ (CỐT LÕI - PHẢI NHỎ)

| Định lý | Điều kiện | Kết luận | Khi nào dùng |
|---------|-----------|----------|--------------|
| **MCT** (Monotone Convergence Theorem) | $0 \le f_1 \le f_2 \le \dots \uparrow f$ (tăng điểm) | $\int f_n \uparrow \int f$ | Dãy hàm **tăng**, không âm |
| **DCT** (Dominated Convergence Theorem) | $f_n \to f$ điểm, $\exists g \in L^1: \vert f_n\vert \le g$ $\forall n$ | $\int f_n \to \int f$ | Có hàm chặn **khả tích** $g$ |
| **Fatou** | $f_n \ge 0$ | $\int \liminf f_n \le \liminf \int f_n$ | Chỉ cần **không âm**, không cần hội tụ |
| **Fatou ngược** (Reverse Fatou) | $f_n \le g$, $g \in L^1$ | $\int \limsup f_n \ge \limsup \int f_n$ | Hàm bị chặn **trên** bởi $g \in L^1$ |

> [!important] **So sánh nhanh 3 định lý lớn**
> - **MCT**: Dễ dùng nhất khi dãy hàm **tăng dần** ($f_n \uparrow f$). Không cần hàm chặn!
> - **DCT**: Mạnh nhất - **hội tụ điểm + chặn bằng $g \in L^1$** $\Rightarrow$ đổi limit được. **Phải check $g \in L^1$!**
> - **Fatou**: Chỉ cho **bất đẳng thức** (không phải đẳng thức), chỉ cần $f_n \ge 0$. Dùng khi **không thể dùng MCT/DCT**.

### 2.5. Định lý Fubini - Tonelli (Tích phân nhiều biến)

> [!theorem] **Định lý Tonelli** (Hàm không âm)
> Cho $(X, \mathcal{F}, \mu)$ và $(Y, \mathcal{G}, \nu)$ không gian đo $\sigma$-hữu hạn. Nếu $f: X \times Y \to [0, \infty]$ là $\mathcal{F} \otimes \mathcal{G}$-đo được, thì:
> $$ \int_{X \times Y} f \, d(\mu \times \nu) = \int_X \left( \int_Y f(x,y) \, d\nu(y) \right) d\mu(x) = \int_Y \left( \int_X f(x,y) \, d\mu(x) \right) d\nu(y) $$
> (Tích phân lặp **luôn tồn tại**, có thể $= \infty$)

> [!theorem] **Định lý Fubini** (Hàm khả tích)
> Với cùng giả thiết, nếu $f \in L^1(\mu \times \nu)$ (tức $\int |f| d(\mu \times \nu) < \infty$), thì:
> - $f(x, \cdot) \in L^1(\nu)$ cho hầu hết $x$
> - $f(\cdot, y) \in L^1(\mu)$ cho hầu hết $y$
> - Các hàm $x \mapsto \int_Y f(x,y) d\nu(y)$ và $y \mapsto \int_X f(x,y) d\mu(x)$ thuộc $L^1$
> - **Đổi thứ tự tích phân được**:
>   $$ \int_{X \times Y} f \, d(\mu \times \nu) = \int_X \int_Y f \, d\nu d\mu = \int_Y \int_X f \, d\mu d\nu $$

> [!warning] **Phân biệt quan trọng**
> - **Tonelli**: Chỉ cần $f \ge 0$. Luôn đúng (kết quả có thể $\infty$). **Không cần check $f \in L^1$!**
> - **Fubini**: Cần $f \in L^1(\mu \times \nu)$ (tức $\int |f| < \infty$). Nếu chỉ có tích phân lặp tồn tại nhưng $f \notin L^1$ $\Rightarrow$ **KHÔNG được đổi thứ tự** (ví dụ $\frac{x^2-y^2}{(x^2+y^2)^2}$)

### 2.6. Không gian L^p và Bất đẳng thức

> **Định nghĩa**: Với $1 \le p < \infty$:
> $$ L^p(\mu) = \left\{ f \text{ đo được}: \int_X |f|^p \, d\mu < \infty \right\} $$
> $$ \|f\|_p = \left( \int_X |f|^p \, d\mu \right)^{1/p} $$
> Với $p = \infty$: $L^\infty = \{f: |f| \le M \text{ gần khắp nơi}\}$, $\|f\|_\infty = \text{ess sup} |f|$.

**Bất đẳng thức cốt lõi**:

| Bất đẳng thức | Công thức | Điều kiện |
|--------------|-----------|-----------|
| **Hölder** | $\int \vert fg\vert d\mu \le \|f\|_p \|g\|_q$ | $\frac{1}{p} + \frac{1}{q} = 1$, $p,q \in [1,\infty]$ |
| **Minkowski** | $\|f+g\|_p \le \|f\|_p + \|g\|_p$ | $p \in [1,\infty]$ (bất đẳng thức tam giác) |
| **Cauchy-Schwarz** | $\int \vert fg\vert \le \|f\|_2 \|g\|_2$ | Trường hợp $p=q=2$ của Hölder |
| **Jensen** | $\phi(\int f d\mu) \le \int \phi(f) d\mu$ | $\phi$ lồi, $\mu$ xác suất |

**Tính chất L^p**:
- $L^p$ là **không gian Banach** (hoàn chỉnh) $\forall p \in [1,\infty]$
- $L^2$ là **không gian Hilbert** (có tích vô hướng $\langle f,g \rangle = \int fg$)
- Nếu $\mu(X) < \infty$: $L^q \subset L^p$ khi $1 \le p \le q \le \infty$ (ngược với $\mathbb{R}^n$)
- **Hàm đơn giản** trù mật trong $L^p$ ($p < \infty$)
- **Hàm liên tục có giá compact** (compactly supported) trù mật trong $L^p(\mathbb{R}^n)$

### 2.7. Mối liên hệ L^p với các định lý hội tụ

| Định lý | Điều kiện trong ngôn ngữ L^p |
|---------|------------------------------|
| **DCT** | $f_n \to f$ điểm, $\vert f_n\vert \le g \in L^1$ $\Rightarrow$ $f_n \to f$ trong $L^1$ |
| **MCT** | $0 \le f_n \uparrow f$, $f_n \in L^1$ $\Rightarrow$ $f \in L^1$ và $\|f_n - f\|_1 \to 0$ |
| **Fatou** | $f_n \ge 0$, $\liminf \|f_n\|_1 < \infty$ $\Rightarrow$ $\liminf f_n \in L^1$ |

---

## 3. THUẬT TOÁN GIẢI BÀI TẬP (QUY TRÌNH CHUẨN)

| Bước | Hành động | Chi tiết |
|------|-----------|----------|
| 1 | **Xác định không gian đo** | $(X, \mathcal{F}, \mu)$ là gì? ($\mathbb{R}^n$ Lebesgue, đo đếm, etc.) |
| 2 | **Xác định hàm** $f_n, f$ | Viết rõ công thức |
| 3 | **Kiểm tra điều kiện từng định lý** | Theo thứ tự ưu tiên: MCT $\to$ DCT $\to$ Fatou |
| 4 | **MCT**: Check $f_n \ge 0$ VÀ $f_n \uparrow f$ điểm | Nếu đúng $\to$ đổi limit ngay |
| 5 | **DCT**: Tìm $g \in L^1$ chặn $\vert f_n\vert \le g$ | **Quan trọng**: Phải chứng minh $g \in L^1$! |
| 6 | **Fatou**: Chỉ cần $f_n \ge 0$ | Cho bất đẳng thức $\int \liminf f_n \le \liminf \int f_n$ |
| 7 | **Fubini/Tonelli**: Check $f \ge 0$ (Tonelli) hoặc $\vert f\vert \in L^1$ (Fubini) | Tính tích phân lặp theo thứ tự dễ hơn |
| 8 | **L^p**: Dùng Hölder/Minkowski khi có tích phân $\int fg$ hoặc $\|f+g\|_p$ | Xác định $p,q$ liên hợp |

---

## 4. VÍ DỤ MINH HỌA CHI TIẾT

### Ví dụ 1: DCT - Bài OLP kinh điển
> **Đề bài**: Tính $\lim_{n\to\infty} \int_0^1 \frac{n x}{1 + n^2 x^2} dx$.
> 
> **Giải**:
> - $f_n(x) = \frac{n x}{1 + n^2 x^2}$ trên $[0,1]$
> - Giới hạn điểm: $\forall x \in [0,1], f_n(x) \to 0$ (nếu $x=0$ rõ ràng; nếu $x>0$ thì mẫu $\sim n^2 x^2$)
> - Tìm hàm chặn $g \in L^1$: $|f_n(x)| = \frac{n x}{1 + n^2 x^2} \le \frac{1}{2x}$? **SAI** vì $\frac{1}{2x} \notin L^1[0,1]$
> - **Cách đúng**: Tính trực tiếp: $\int_0^1 \frac{n x}{1 + n^2 x^2} dx = \frac{1}{2n} \ln(1+n^2) \to 0$
> - **Hoặc** dùng Fatou: $f_n \ge 0 \Rightarrow 0 = \int 0 = \int \liminf f_n \le \liminf \int f_n \Rightarrow \liminf \int f_n \ge 0$. Cần thêm $\limsup$ để kết luận.

### Ví dụ 2: MCT - Dãy hàm tăng
> **Đề bài**: $\lim_{n\to\infty} \int_0^1 \frac{n x^{n-1}}{1+x} dx$.
> 
> **Giải**:
> - $f_n(x) = \frac{n x^{n-1}}{1+x} \ge 0$
> - Kiểm tra đơn điệu: $f_{n+1}(x) - f_n(x) = \frac{x^{n-1}}{(1+x)} [(n+1)x - n]$. Không phải tăng trên toàn $[0,1]$.
> - **Cách khác**: Thay đổi biến $u = x^n$, $du = n x^{n-1} dx$:
>   $\int_0^1 \frac{n x^{n-1}}{1+x} dx = \int_0^1 \frac{1}{1+u^{1/n}} du$
> - $g_n(u) = \frac{1}{1+u^{1/n}} \uparrow \frac{1}{2}$ (với $u \in (0,1]$), $g_n(0) = 1$
> - $g_n$ tăng dần, không âm $\to$ dùng MCT:
>   $\lim \int_0^1 g_n(u) du = \int_0^1 \lim g_n(u) du = \int_0^1 \frac{1}{2} du = \frac{1}{2}$ (giá trị tại $u=0$ không ảnh hưởng tích phân)

### Ví dụ 3: Fubini - Đổi thứ tự tích phân
> **Đề bài**: Tính $\int_0^\infty \int_0^\infty \frac{e^{-x} - e^{-y}}{x-y} dx dy$ (hiểu theo nghĩa Cauchy principal value).
> 
> **Giải**:
> - Hàm đổi dấu $\to$ cần Fubini, không dùng được Tonelli
> - Kiểm tra $|f| \in L^1(\mathbb{R}^2_+)$: $\left|\frac{e^{-x}-e^{-y}}{x-y}\right| \le \frac{|e^{-x}-e^{-y}|}{|x-y|} \le \max(e^{-x}, e^{-y}) \le e^{-\min(x,y)}$
> - $\int_0^\infty \int_0^\infty e^{-\min(x,y)} dx dy = 2 < \infty$ $\Rightarrow$ $f \in L^1$
> - Áp dụng Fubini đổi thứ tự $\to$ tính được kết quả

### Ví dụ 4: Hölder inequality
> **Đề bài**: Chứng minh $\int_0^1 \frac{f(x)}{1+x} dx \le \left(\int_0^1 f(x)^p dx\right)^{1/p} \left(\int_0^1 \frac{1}{(1+x)^q} dx\right)^{1/q}$ với $\frac{1}{p}+\frac{1}{q}=1$.
> 
> **Giải**:
> - Áp dụng Hölder với $g(x) = f(x)$, $h(x) = \frac{1}{1+x}$
> - $\int_0^1 |f(x) \cdot \frac{1}{1+x}| dx \le \|f\|_p \|\frac{1}{1+x}\|_q$
> - $\|\frac{1}{1+x}\|_q = \left(\int_0^1 (1+x)^{-q} dx\right)^{1/q} = \left(\frac{1 - 2^{1-q}}{q-1}\right)^{1/q}$ (với $q>1$)

### Ví dụ 5: Fatou Lemma - Bất đẳng thức
> **Đề bài**: Cho $f_n \ge 0$ trên $[0,1]$, $\int_0^1 f_n \le 1$ $\forall n$. Chứng minh $\int_0^1 \liminf f_n \le 1$.
> 
> **Giải**:
> - Áp dụng Fatou lemma: $\int \liminf f_n \le \liminf \int f_n \le \liminf 1 = 1$
> - **Lưu ý**: Fatou chỉ cho **bất đẳng thức**, không cho đẳng thức. Không thể kết luận $\int \liminf f_n = \lim \int f_n$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (SAI LẦM HAY MẮC PHẢI)

> [!warning] **Sai lầm thường gặp - CẤN TRỪ**
> - ❌ **DCT**: Quên check $g \in L^1$ (hàm chặn phải khả tích!). Ví dụ $|f_n| \le 1/x$ trên $[0,1]$ - KHÔNG hợp lệ vì $1/x \notin L^1[0,1]$
> - ❌ **MCT**: Cần **CẢ HAI**: $f_n \ge 0$ VÀ $f_n \uparrow f$ (tăng điểm). Thiếu một trong hai là SAI.
> - ❌ **Fatou**: Chỉ áp dụng cho $f_n \ge 0$. Nếu $f_n$ đổi dấu $\to$ **KHÔNG dùng được Fatou**.
> - ❌ **Fubini**: Cần $f \in L^1(\mu \times \nu)$ (tức $\int |f| < \infty$). Chỉ có tích phân lặp tồn tại **KHÔNG ĐỦ**.
> - ❌ **Tonelli vs Fubini**: Tonelli chỉ cần $f \ge 0$ (luôn đúng). Fubini cần $|f| \in L^1$.
> - ❌ **Hölder**: Quên điều kiện $\frac{1}{p} + \frac{1}{q} = 1$. $p=2, q=3$ là SAI.
> - ❌ **$L^p$ embedding**: Trên miền hữu hạn đo ($\mu(X)<\infty$): $L^q \subset L^p$ khi $p \le q$. Trên $\mathbb{R}^n$: KHÔNG có nhúng này.
> - ❌ **Gần khắp nơi (a.e.)**: Phân biệt "hồi tụ điểm" vs "hồi tụ gần khắp nơi". DCT cần hội tụ điểm (hoặc a.e.), MCT cần tăng a.e.

---

## 6. MẪU GIẢI CHUẨN CHO BÀI TOÁN OLP

> **Mẫu lời giải**:
> **Bài**: Tính $\lim_{n\to\infty} \int_X f_n d\mu$ với $f_n(x) = \dots$
> 
> **Giải**:
> 
> **Bước 1: Xác định không gian đo và hàm**
> Không gian đo: $(X, \mathcal{F}, \mu) = \dots$
> Hàm $f_n(x) = \dots$, miền xác định $X = \dots$
> 
> **Bước 2: Tìm giới hạn điểm** $f(x) = \lim_{n\to\infty} f_n(x)$
> Với mọi $x \in X$, $f_n(x) \to f(x) = \dots$
> 
> **Bước 3: Chọn định lý hội tụ phù hợp**
> - Thử **MCT**: $f_n \ge 0$? $f_n \uparrow f$? Nếu có $\to$ dùng MCT.
> - Thử **DCT**: Tìm $g \in L^1$ sao cho $|f_n| \le g$ $\forall n$. Nếu có $\to$ dùng DCT.
> - Nếu không dùng được MCT/DCT $\to$ dùng **Fatou** (chỉ cho bất đẳng thức).
> 
> **Bước 4: Kiểm tra điều kiện định lý đã chọn**
> (Ví dụ DCT: Chứng minh $g \in L^1$, tức là $\int_X g d\mu < \infty$)
> 
> **Bước 5: Áp dụng định lý đổi limit**
> Theo định lý \dots, ta có:
> $$ \lim_{n\to\infty} \int_X f_n d\mu = \int_X f d\mu = \dots $$
> 
> **Bước 6: Tính tích phân giới hạn**
> $\int_X f(x) d\mu = \dots$
> 
> **Kết luận**: $\lim_{n\to\infty} \int_X f_n d\mu = \dots$

---

## 7. LIÊN KẾT

- **File bài tập**: [[Pattern-Ex-GT-Measure-Lebesgue]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **Kỷ yếu liên quan**: 
  - [[ky-yeu-olp#OLP 2023 (Lần 29)|GT 2023 Bảng A C2]] - MCT, DCT, Fatou
  - [[ky-yeu-olp#OLP 2022 (Lần 28)|GT 2022 Bảng B C3]] - Fubini, L^p
  - [[olp-2026-lectures#📐 Giải Tích - Tuần 4: Tích Phân|GT 2026 Tuần 4-5]] - Đo lường Lebesgue cơ bản
- **INDEX Patterns**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]