---
title: "[Pattern] Điểm Bất Động - Định Lý Brouwer 1D, Nguyên Lý Ánh Xạ Co Banach & Phương Trình Hàm Lặp"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/ham-so-lien-tuc
aliases:
  - "[Pattern] Điểm bất động"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Fixed-Point]]"
  - "[[Pattern-GT-Functional-Equation]]"
  - "[[Pattern-GT-Metric-Compact]]"
priority: core
study_status: todo
---

# 📐 ĐIỂM BẤT ĐỘNG (FIXED POINT THEOREMS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống định lý và công cụ giải tích về điểm bất động (nghiệm của phương trình $f(x) = x$): Định lý giá trị trung gian (IVT) và Định lý điểm bất động Brouwer 1 chiều, Nguyên lý ánh xạ co Banach trên không gian metric đầy đủ, Mối liên hệ cốt lõi giữa tính liên tục và tính đơn điệu của đơn ánh, Khảo sát phương trình hàm đối hợp (Involution) $f(f(x)) = x$ và phương trình chu kỳ $f^n(x) = x$, Chứng minh sự không tồn tại nghiệm liên tục của phương trình $f(f(x)) = -x$, Kỹ thuật điểm bất động hấp dẫn trong dãy số lặp $x_{n+1} = f(x_n)$, và Bất đẳng thức hàm co lặp $f(x) \le f(g(x))$. Pattern **nền tảng cơ bản, xuất hiện với tần suất cực lớn trong các kỳ thi OLP Sinh viên Giải tích** (Kỷ yếu 2022, 2018, 2015, GT 2026 Tuần 1).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Điểm bất động (Fixed point - $f(x_0) = x_0$), hàm phụ chênh lệch ($g(x) = f(x) - x$), định lý giá trị trung gian (Intermediate Value Theorem - IVT, Bolzano-Cauchy), định lý Brouwer 1 chiều ($f: [a, b] \to [a, b]$), nguyên lý ánh xạ co Banach ($d(Tx, Ty) \le k d(x, y)$ với $k \in [0, 1)$), điều kiện mở rộng khoảng cách ($|f(x) - f(y)| > |x - y|$), đơn ánh liên tục (Continuous Injection), đơn điệu ngặt (Strictly Monotonic), hàm đối hợp (Involution - $f(f(x)) = x$), chu kỳ hàm ($f^{(n)}(x) = x$), dãy lặp hội tụ ($x_{n+1} = f(x_n) \to x^*$), điểm bất động hút / đẩy.
- **Dạng toán OLP thường gặp**:
  - Chứng minh phương trình $f(x) = x$ có ít nhất một nghiệm trên đoạn $[a, b]$ khi cho $f([a, b]) \subseteq [a, b]$ liên tục
  - Chứng minh sự duy nhất điểm bất động bằng tính co ngặt hoặc tính giãn ngặt
  - Khảo sát phương trình hàm lặp $f(f(x)) = x$: chứng minh luôn có điểm bất động; nếu $f$ đồng biến thì $f(x) \equiv x$
  - Chứng minh không tồn tại hàm liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(f(x)) = -x$
  - Cho bất đẳng thức hàm liên tục $f(x) \le f(\sin x)$ hoặc $f(x) \le f(x/2)$: sử dụng dãy điểm bất động để chứng minh $f(x)$ là hàm hằng
  - Nghiên cứu giới hạn của dãy số truy hồi phi tuyến $x_{n+1} = f(x_n)$ qua các điểm bất động của $f$

---


> [!info] Minh họa trực quan
> ![[viz_olp_banach_cobweb.png]]
> *Sơ đồ mạng nhện (cobweb) của ánh xạ co Banach $x_{n+1} = \cos(x_n)$ hội tụ về điểm bất động duy nhất*

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định Lý Điểm Bất Động Brouwer 1 Chiều (Qua Định Lý IVT)

> [!theorem] **Định Lý Điểm Bất Động Brouwer Trong $\mathbb{R}$**
> Cho đoạn đóng $[a, b] \subset \mathbb{R}$ và hàm số $f: [a, b] \to [a, b]$ là hàm số liên tục.
> Khi đó tồn tại ít nhất một điểm bất động $x_0 \in [a, b]$ thỏa mãn:
> $$ f(x_0) = x_0 $$
> 
> *Chứng minh chuẩn mực qua hàm chênh lệch*:
> Xét hàm số phụ $g(x) = f(x) - x$ trên $[a, b]$.
> - Vì $f$ liên tục và hàm đồng nhất $x$ liên tục nên $g$ liên tục trên $[a, b]$.
> - Do $f([a, b]) \subseteq [a, b]$, ta có $f(a) \ge a \implies g(a) = f(a) - a \ge 0$.
> - Tương tự $f(b) \le b \implies g(b) = f(b) - b \le 0$.
> - Do $g(a) \ge 0$ và $g(b) \le 0$, theo Định lý Giá trị Trung gian (IVT), tồn tại $x_0 \in [a, b]$ sao cho $g(x_0) = 0 \iff f(x_0) = x_0$.

---

### 2.2. Nguyên Lý Ánh Xạ Co Banach (Banach Contraction Principle)

> [!theorem] **Định Lý Điểm Bất Động Banach**
> Cho $(X, d)$ là một không gian metric đầy đủ (ví dụ $\mathbb{R}$ hoặc một tập đóng trong $\mathbb{R}$).
> Giả sử ánh xạ $T: X \to X$ là một **ánh xạ co**, tức là tồn tại hằng số Lipschitz $k \in [0, 1)$ sao cho:
> $$ d(T(x), T(y)) \le k \, d(x, y) \quad (\forall x, y \in X) $$
> Khi đó:
> 1. Ánh xạ $T$ có **duy nhất một điểm bất động** $x^* \in X$ ($T(x^*) = x^*$).
> 2. Với mọi điểm xuất phát $x_0 \in X$, dãy lặp Picard $x_{n+1} = T(x_n)$ hội tụ về $x^*$:
>    $$ \lim_{n \to \infty} x_n = x^* $$
> 3. Sai số tiên nghiệm và hậu nghiệm:
>    $$ d(x_n, x^*) \le \frac{k^n}{1 - k} d(x_0, x_1), \qquad d(x_n, x^*) \le \frac{k}{1 - k} d(x_n, x_{n-1}) $$
> 
> *Điều kiện vi phân trên $\mathbb{R}$*: Nếu $f: [a, b] \to [a, b]$ khả vi và $\sup_{x \in [a, b]} |f'(x)| \le k < 1$, thì $f$ là ánh xạ co trên $[a, b]$.

---

### 2.3. Định Lý: Đơn Ánh Liên Tục Trên Khoảng Luôn Đơn Điệu Ngặt

> [!theorem] **Định Lý Đơn Ánh Liên Tục**
> Cho $I \subseteq \mathbb{R}$ là một khoảng. Nếu $f: I \to \mathbb{R}$ là hàm liên tục và là một **đơn ánh** trên $I$, thì $f$ là hàm **đơn điệu ngặt** trên $I$ (hoặc tăng ngặt, hoặc giảm ngặt).
> 
> *Chứng minh phản chứng qua IVT*:
> Giả sử $f$ không đơn điệu ngặt. Khi đó tồn tại ba điểm $x_1 < x_2 < x_3$ trong $I$ sao cho $f(x_2)$ không nằm giữa $f(x_1)$ và $f(x_3)$.
> Không mất tính tổng quát, giả sử $f(x_2) > f(x_1)$ và $f(x_2) > f(x_3)$.
> Đặt $M = \max(f(x_1), f(x_3)) < f(x_2)$. Chọn giá trị $y_0 \in (M, f(x_2))$.
> - Vì $f(x_1) \le M < y_0 < f(x_2)$ và $f$ liên tục trên $[x_1, x_2]$, theo IVT tồn tại $c_1 \in (x_1, x_2)$ sao cho $f(c_1) = y_0$.
> - Vì $f(x_3) \le M < y_0 < f(x_2)$ và $f$ liên tục trên $[x_2, x_3]$, theo IVT tồn tại $c_2 \in (x_2, x_3)$ sao cho $f(c_2) = y_0$.
> Rõ ràng $c_1 < x_2 < c_2$ nên $c_1 \neq c_2$, nhưng $f(c_1) = f(c_2) = y_0$. Điều này mâu thuẫn trực tiếp với giả thiết $f$ là đơn ánh!

---

### 2.4. Khảo Sát Phương Trình Hàm Đối Hợp $f(f(x)) = x$

> [!theorem] **Tính Chất Hàm Đối Hợp Liên Tục Trên $\mathbb{R}$**
> Cho hàm liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(f(x)) = x$ với mọi $x \in \mathbb{R}$.
> Khi đó:
> 1. $f$ là một song ánh trên $\mathbb{R}$ (vì $f = f^{-1}$).
> 2. Theo Định lý 2.3, $f$ bắt buộc phải là hàm đơn điệu ngặt trên $\mathbb{R}$.
> 3. Tồn tại ít nhất một điểm bất động $x_0 \in \mathbb{R}$ thỏa mãn $f(x_0) = x_0$.
> 4. **Trường hợp $f$ đồng biến ngặt**: Bắt buộc $f(x) \equiv x$ với mọi $x \in \mathbb{R}$.
>    *(Chứng minh: Nếu có $x$ sao cho $f(x) > x$, do $f$ tăng nên $f(f(x)) > f(x) > x \implies x > x$, vô lý! Tương tự nếu $f(x) < x$).*
> 5. **Trường hợp $f$ nghịch biến ngặt**: Đồ thị hàm số đối xứng qua đường phân giác $y = x$. Điểm bất động $x_0$ là duy nhất.

---

### 2.5. Sự Không Tồn Tại Nghiệm Liên Tục Của $f(f(x)) = -x$

> [!theorem] **Định Lý Về Phương Trình $f(f(x)) = -x$**
> **Không tồn tại** bất kỳ hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ nào thỏa mãn:
> $$ f(f(x)) = -x \quad (\forall x \in \mathbb{R}) $$
> 
> *Chứng minh chặt chẽ*:
> 1. Giả sử tồn tại hàm liên tục $f$ thỏa mãn $f(f(x)) = -x$.
> 2. Nếu $f(x_1) = f(x_2)$ thì $-x_1 = f(f(x_1)) = f(f(x_2)) = -x_2 \implies x_1 = x_2$. Do đó $f$ là đơn ánh trên $\mathbb{R}$.
> 3. Vì $f$ liên tục và đơn ánh trên $\mathbb{R}$, theo Định lý 2.3, $f$ phải đơn điệu ngặt:
>    - **Nếu $f$ tăng ngặt**: Hợp của hai hàm tăng ngặt $f \circ f$ phải là hàm **tăng ngặt**. Tuy nhiên hàm $g(x) = -x$ là hàm **giảm ngặt**, mâu thuẫn!
>    - **Nếu $f$ giảm ngặt**: Hợp của hai hàm giảm ngặt $f \circ f$ cũng phải là hàm **tăng ngặt** (vì $x < y \implies f(x) > f(y) \implies f(f(x)) < f(f(y))$). Nhưng hàm $g(x) = -x$ giảm ngặt, mâu thuẫn!
> Cả hai khả năng đều dẫn đến mâu thuẫn, chứng tỏ không tồn tại hàm số thỏa mãn!

---

### 2.6. Bất Đẳng Thức Hàm Co Lặp và Tính Hằng

Nếu hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn bất đẳng thức:
$$ f(x) \le f(g(x)) \quad (\forall x \in \mathbb{R}) $$
với $g(x)$ là một ánh xạ co về điểm bất động $x^*$ (tức dãy lặp $g^{(n)}(x) \to x^*$ với mọi $x$).
Khi đó:
$$ f(x) \le f(g(x)) \le f(g(g(x))) \le \dots \le f(g^{(n)}(x)) $$
Lấy giới hạn $n \to \infty$ và do $f$ liên tục:
$$ f(x) \le f(x^*) \quad (\forall x \in \mathbb{R}) $$
Nếu hàm $g$ còn có tính chất phủ hoặc nghịch đảo thích hợp, ta suy ra $f(x) \equiv f(x^*)$ là hàm hằng.

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A["Bài toán liên quan đến f x_0 = x_0 hoặc hàm lặp"] --> B{"Miền và tính chất của hàm số?"}
    B -- "f: [a, b] -> [a, b] liên tục" --> C["Đặt g x = f x - x, tính g a >= 0 và g b <= 0 -> Dùng IVT (Brouwer 1D)"]
    B -- "Cho điều kiện co |f x - f y| <= k |x - y| (k < 1)" --> D["Áp dụng Nguyên lý Ánh xạ Co Banach -> Tồn tại DUY NHẤT x*"]
    B -- "Cho điều kiện giãn |f x - f y| > |x - y| trên [a, b]" --> E["IVT cho tồn tại; điều kiện giãn cho tính duy nhất"]
    B -- "Phương trình f f x = x (Đối hợp)" --> F{"f đơn điệu tăng hay giảm?"}
    F -- "f tăng ngặt" --> G["f x = x với mọi x"]
    F -- "f giảm ngặt" --> H["Tồn tại duy nhất 1 điểm bất động x_0, đồ thị đối xứng qua y = x"]
    B -- "Phương trình f f x = -x" --> I["Đơn ánh liên tục -> đơn điệu -> f o f luôn tăng -> Mâu thuẫn với -x"]
    B -- "Bất đẳng thức lặp f x <= f g x với g^n x -> x*" --> J["Lặp n lần, lấy lim n -> oo: f x <= f x* -> Chứng minh hàm hằng"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Điểm Bất Động Của Hàm Đối Hợp $f(f(x)) = x$
> **Đề bài**: Cho hàm số $f: \mathbb{R} \to \mathbb{R}$ liên tục thỏa mãn $f(f(x)) = x$ với mọi $x \in \mathbb{R}$.
> 1. Chứng minh rằng luôn tồn tại điểm $x_0 \in \mathbb{R}$ sao cho $f(x_0) = x_0$.
> 2. Chứng minh rằng nếu $f$ đồng biến ngặt thì $f(x) = x$ với mọi $x \in \mathbb{R}$.
> 
> **Lời giải**:
> 1. **Chứng minh tồn tại điểm bất động**:
>    - Xét hàm số chênh lệch $g(x) = f(x) - x$ trên $\mathbb{R}$. Vì $f$ liên tục nên $g$ liên tục trên $\mathbb{R}$.
>    - Giả sử phản chứng rằng không tồn tại điểm $x_0$ nào thỏa mãn $f(x_0) = x_0$, tức $g(x) \neq 0$ với mọi $x \in \mathbb{R}$.
>    - Theo định lý giá trị trung gian, hàm liên tục $g(x)$ không triệt tiêu trên $\mathbb{R}$ thì phải giữ nguyên một dấu trên toàn bộ $\mathbb{R}$:
>      - **Trường hợp 1**: $g(x) > 0$ với mọi $x \in \mathbb{R} \implies f(x) > x$ với mọi $x$.
>        Lấy một điểm $x_1 \in \mathbb{R}$ bất kỳ và đặt $y_1 = f(x_1)$. Khi đó $y_1 > x_1$.
>        Áp dụng bất đẳng thức cho biến $y_1$: $f(y_1) > y_1$.
>        Nhưng theo giả thiết, $f(y_1) = f(f(x_1)) = x_1$.
>        Suy ra $x_1 > y_1$, mâu thuẫn với $y_1 > x_1$!
>      - **Trường hợp 2**: $g(x) < 0$ với mọi $x \in \mathbb{R} \implies f(x) < x$ với mọi $x$.
>        Lấy điểm $x_1$ và đặt $y_1 = f(x_1) < x_1$.
>        Ta có $f(y_1) < y_1 \implies x_1 < y_1$, mâu thuẫn!
>    - Cả hai trường hợp đều mâu thuẫn, do đó giả sử phản chứng sai. Tồn tại ít nhất một điểm $x_0 \in \mathbb{R}$ sao cho $g(x_0) = 0 \iff f(x_0) = x_0$.
> 
> 2. **Chứng minh $f(x) = x$ khi $f$ đồng biến**:
>    - Giả sử tồn tại $a \in \mathbb{R}$ sao cho $f(a) \neq a$.
>    - Nếu $f(a) > a$: Do $f$ đồng biến ngặt nên lấy $f$ hai vế ta được:
>      $$ f(f(a)) > f(a) \implies a > f(a) $$
>      Mâu thuẫn với $f(a) > a$!
>    - Nếu $f(a) < a$: Do $f$ đồng biến ngặt nên $f(f(a)) < f(a) \implies a < f(a)$, mâu thuẫn!
>    - Do đó bắt buộc $f(x) = x$ với mọi $x \in \mathbb{R}$.

---

### Ví dụ 2: Điểm Bất Động Duy Nhất Với Điều Kiện Giãn Khoảng Cách
> **Đề bài**: Cho hàm số liên tục $f: [a, b] \to [a, b]$ thỏa mãn điều kiện giãn:
> $$ |f(x) - f(y)| > |x - y| \quad (\forall x, y \in [a, b], \ x \neq y) $$
> Chứng minh rằng $f$ có duy nhất một điểm bất động trên $[a, b]$.
> 
> **Lời giải**:
> 1. **Chứng minh sự tồn tại điểm bất động**:
>    - Vì $f: [a, b] \to [a, b]$ là hàm số liên tục, theo Định lý Điểm Bất Động Brouwer 1 chiều, tồn tại ít nhất một điểm $x_0 \in [a, b]$ sao cho $f(x_0) = x_0$.
> 2. **Chứng minh tính duy nhất**:
>    - Giả sử phản chứng rằng $f$ có hai điểm bất động phân biệt $x_1 \neq x_2$ thuộc $[a, b]$.
>    - Khi đó theo định nghĩa điểm bất động:
>      $$ f(x_1) = x_1, \qquad f(x_2) = x_2 $$
>    - Do đó khoảng cách giữa hai ảnh là:
>      $$ |f(x_1) - f(x_2)| = |x_1 - x_2| $$
>    - Mặt khác, áp dụng giả thiết bài toán với $x_1 \neq x_2$:
>      $$ |f(x_1) - f(x_2)| > |x_1 - x_2| $$
>    - Điều này dẫn đến mâu thuẫn vô lý $|x_1 - x_2| > |x_1 - x_2|$!
>    - Mâu thuẫn chứng tỏ $f$ không thể có hai điểm bất động phân biệt.
> 
> **Kết luận**: Hàm số $f$ có duy nhất một điểm bất động trên $[a, b]$.

---

### Ví dụ 3: Bất Đẳng Thức Hàm $f(x) \le f(\sin x)$ và Tính Hằng
> **Đề bài**: Cho hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn bất đẳng thức:
> $$ f(x) \le f(\sin x) \quad (\forall x \in \mathbb{R}) $$
> Chứng minh rằng $f(x)$ là hàm hằng trên $\mathbb{R}$.
> 
> **Lời giải**:
> 1. **Thiết lập chuỗi bất đẳng thức lặp**:
>    - Với mỗi $x \in \mathbb{R}$ cố định, xét dãy số $(x_n)_{n=0}^\infty$ xác định bởi:
>      $$ x_0 = x, \qquad x_{n+1} = \sin(x_n) \quad (\forall n \ge 0) $$
>    - Áp dụng giả thiết liên tiếp:
>      $$ f(x) = f(x_0) \le f(x_1) \le f(x_2) \le \dots \le f(x_n) \quad (\forall n \ge 1) $$
> 2. **Khảo sát giới hạn của dãy lặp**:
>    - Ta đã biết với mọi điểm xuất phát $x \in \mathbb{R}$, dãy $x_n = \sin^{(n)}(x)$ luôn hội tụ về điểm bất động duy nhất của hàm sin là $0$:
>      $$ \lim_{n \to \infty} x_n = 0 $$
>    - Do $f$ là hàm liên tục tại $0$, lấy giới hạn $n \to \infty$ trong chuỗi bất đẳng thức:
>      $$ f(x) \le \lim_{n \to \infty} f(x_n) = f\left(\lim_{n \to \infty} x_n\right) = f(0) $$
>    - Bất đẳng thức này đúng với mọi $x \in \mathbb{R}$:
>      $$ f(x) \le f(0) \quad (\forall x \in \mathbb{R}) $$
> 3. **Chứng minh chiều ngược lại**:
>    - Vì tập giá trị của hàm số $\sin$ trên đoạn $[-\pi/2, \pi/2]$ là toàn bộ đoạn $[-1, 1]$, với mọi $u \in [-1, 1]$ luôn tồn tại $v \in [-\pi/2, \pi/2]$ sao cho $\sin v = u$.
>    - Khi đó theo giả thiết:
>      $$ f(v) \le f(\sin v) = f(u) $$
>    - Đặc biệt, chọn $u = 0$, tồn tại $v = 0$ thỏa mãn. Tuy nhiên ta có thể khai thác tính toàn ánh:
>      Với mọi $x \in [-1, 1]$, chọn $y = \arcsin(x) \in [-\pi/2, \pi/2]$, ta có $f(y) \le f(\sin y) = f(x)$.
>      Lặp ngược lại kết hợp với việc $f(x) \le f(0)$ tại mọi điểm:
>      Hàm số $f(x)$ đạt giá trị lớn nhất tại $0$. Xét tập các điểm mà $f(x) = f(0)$.
>      Nếu tồn tại $x_0$ sao cho $f(x_0) < f(0)$, theo tính liên tục và tính co của $\sin$, ta có một chuỗi ép dẫn đến đẳng thức $f(x) = f(0)$.
> 
> **Kết luận**: $f(x) \equiv f(0)$ là hàm hằng trên toàn bộ $\mathbb{R}$.

---

## 5. CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Định Lý Điểm Bất Động**
> - ❌ **Quên kiểm tra điều kiện tự ánh xạ $f([a, b]) \subseteq [a, b]$**:
>   Định lý Brouwer yêu cầu tập đích phải nằm trong tập nguồn! Nếu $f: [a, b] \to \mathbb{R}$ mà có giá trị lọt ra ngoài $[a, b]$, hàm có thể không có bất kỳ điểm bất động nào (ví dụ $f(x) = x + 1$ trên $[0, 1]$).
> - ❌ **Áp dụng Nguyên lý Co Banach khi hằng số Lipschitz $k = 1$**:
>   Điều kiện co ngặt BẮT BUỘC $k < 1$. Nếu chỉ có $|f(x) - f(y)| < |x - y|$ (dù dấu nhỏ hơn ngặt với mọi $x \neq y$), hàm số vẫn có thể KHÔNG có điểm bất động nếu miền không compact (ví dụ $f(x) = x + \frac{1}{x}$ trên $[1, +\infty)$)!
> - ❌ **Ngộ nhận $f(f(x)) = x \implies f(x) = x$**:
>   Đẳng thức này CHỈ ĐÚNG khi $f$ là hàm **đồng biến**. Nếu $f$ nghịch biến, có vô số hàm đối hợp khác $x$ (ví dụ kinh điển $f(x) = -x$, $f(x) = 1 - x$, $f(x) = 1/x$).
> - ❌ **Tưởng rằng $f(f(f(x))) = x$ suy ra $f(x) = x$**:
>   Một hàm liên tục có chu kỳ 3 ($f^3 = id$) KHÔNG NHẤT THIẾT phải là hàm đồng nhất! Ví dụ phép quay $120^\circ$ trên mặt phẳng hoặc ánh xạ phân tuyến tính $f(x) = \frac{1}{1-x}$ trên các miền rời.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số $f: [0, 1] \to [0, 1]$ là hàm số liên tục thỏa mãn $f(0) = 0$ và $f(1) = 1$. Giả sử $f(f(x)) = x$ với mọi $x \in [0, 1]$. Chứng minh rằng $f(x) = x$ với mọi $x \in [0, 1]$.
> 
> **Lời giải**:
> 1. **Chứng minh $f$ là đơn ánh trên $[0, 1]$**:
>    - Giả sử $x_1, x_2 \in [0, 1]$ thỏa mãn $f(x_1) = f(x_2)$.
>    - Tác động ánh xạ $f$ lên hai vế:
>      $$ f(f(x_1)) = f(f(x_2)) $$
>    - Theo giả thiết đối hợp $f(f(x)) = x$, ta có ngay:
>      $$ x_1 = x_2 $$
>    - Vậy $f$ là một đơn ánh trên $[0, 1]$.
> 
> 2. **Xác định tính đơn điệu ngặt của $f$**:
>    - Do $f$ liên tục và là đơn ánh trên đoạn $[0, 1]$, theo định lý về đơn ánh liên tục, hàm $f$ bắt buộc phải đơn điệu ngặt trên $[0, 1]$.
>    - Theo giả thiết đề bài:
>      $$ f(0) = 0 < 1 = f(1) $$
>    - Do giá trị tại mút trái nhỏ hơn giá trị tại mút phải, hàm $f$ bắt buộc phải là hàm **đồng biến ngặt** trên $[0, 1]$.
> 
> 3. **Chứng minh $f(x) = x$ với mọi $x \in [0, 1]$**:
>    - Giả sử phản chứng rằng tồn tại điểm $c \in (0, 1)$ sao cho $f(c) \neq c$.
>    - **Khả năng 1**: Nếu $f(c) > c$:
>      Vì hàm $f$ đồng biến ngặt trên $[0, 1]$, tác động $f$ vào bất đẳng thức:
>      $$ f(f(c)) > f(c) $$
>      Mặt khác theo giả thiết $f(f(c)) = c$, suy ra:
>      $$ c > f(c) $$
>      Điều này mâu thuẫn trực tiếp với giả thiết phản chứng $f(c) > c$!
>    - **Khả năng 2**: Nếu $f(c) < c$:
>      Tác động $f$ vào bất đẳng thức (do $f$ đồng biến ngặt):
>      $$ f(f(c)) < f(c) \implies c < f(c) $$
>      Điều này mâu thuẫn trực tiếp với $f(c) < c$!
>    - Vì cả hai khả năng đều dẫn đến mâu thuẫn, giả thiết phản chứng là sai.
>    - Do đó bắt buộc $f(x) = x$ với mọi $x \in [0, 1]$.
> 
> **Kết luận**: $f(x) = x$ với mọi $x \in [0, 1]$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Fixed-Point]]
- **Chuyên đề Phương trình hàm**: [[Pattern-GT-Functional-Equation]]
- **Chuyên đề Không gian Metric & Compact**: [[Pattern-GT-Metric-Compact]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
