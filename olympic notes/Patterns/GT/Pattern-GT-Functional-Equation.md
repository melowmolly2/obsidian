---
title: "[Pattern] Phương Trình Hàm - 4 Dạng Cauchy Kinh Điển, Phương Trình D'Alembert & Kỹ Thuật Tuyến Tính Hóa"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/ham-so-lien-tuc
aliases:
  - "[Pattern] Phương trình hàm"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Functional-Equation]]"
  - "[[Pattern-GT-Fixed-Point]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
priority: core
study_status: todo
---

# 📐 PHƯƠNG TRÌNH HÀM (FUNCTIONAL EQUATIONS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống phương pháp giải phương trình hàm số trong Giải tích: Bốn phương trình hàm Cauchy kinh điển (Cộng tính, Mũ, Logarit, Lũy thừa), Các điều kiện suy rộng tính chính quy (Liên tục tại một điểm, Đơn điệu, Bị chặn một phía trên một khoảng, Đo được Lebesgue), Phương trình hàm D'Alembert (phương trình sóng và hàm lượng giác/hyperbolic), Phương trình hàm Jensen $f(\frac{x+y}{2}) = \frac{f(x)+f(y)}{2}$, Kỹ thuật triệt tiêu đa thức hỗn hợp $P(x, y)$ qua hàm phụ, và Phương pháp phương trình vi phân hóa khi hàm số khả vi. Pattern **xuất hiện đều đặn trong các kỳ thi OLP Sinh viên toàn quốc** (Kỷ yếu 2022, 2020, 2018, 2015, GT 2026 Tuần 5-6).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Phương trình hàm (Functional equation), phương trình hàm Cauchy cộng tính ($f(x+y) = f(x) + f(y)$), phương trình Cauchy mũ ($f(x+y) = f(x)f(y)$), phương trình Cauchy logarit ($f(xy) = f(x) + f(y)$), phương trình Cauchy lũy thừa ($f(xy) = f(x)f(y)$), phương trình hàm D'Alembert ($f(x+y) + f(x-y) = 2f(x)f(y)$), phương trình hàm Jensen ($f(\frac{x+y}{2}) = \frac{f(x)+f(y)}{2}$), tính tuyến tính trên $\mathbb{Q}$ ($\mathbb{Q}$-linear), tính liên tục tại điểm cô lập $x_0$, hàm bị chặn trên khoảng, tính đo được Lebesgue (Định lý Steinhaus), hàm phụ $g(x) = f(x) - P(x)$.
- **Dạng toán OLP thường gặp**:
  - Tìm tất cả các hàm số $f: \mathbb{R} \to \mathbb{R}$ liên tục thỏa mãn phương trình Cauchy hoặc phương trình sai phân có đa thức hỗn hợp $f(x+y) = f(x) + f(y) + P(x, y)$
  - Chứng minh một hàm số thỏa mãn phương trình Cauchy và chỉ cần giả thiết **liên tục tại một điểm duy nhất** (thường là $x_0 = 0$) thì bắt buộc phải liên tục trên toàn bộ $\mathbb{R}$ và có dạng tuyến tính $f(x) = c x$
  - Giải phương trình hàm mũ $f(x+y) = f(x)f(y)$ kết hợp điều kiện giới hạn tại $0$: $\lim_{x \to 0} \frac{f(x) - 1}{x} = L$ hoặc $\lim_{x \to 0} \frac{f(x)}{x} = 0$
  - Giải phương trình hàm D'Alembert để phân loại các nghiệm $\cos(c x), \cosh(c x), 1, 0$
  - Khảo sát các phương trình tích phân - hàm: $f(x) = g(x) + \int_0^x K(x, t) f(t) dt$ (Phương trình tích phân Volterra) bằng cách đạo hàm đưa về PTVP

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Bốn Phương Trình Hàm Cauchy Kinh Điển

| STT | Tên phương trình hàm | Dạng phương trình | Miền xác định | Nghiệm liên tục tổng quát |
|-----|----------------------|-------------------|---------------|---------------------------|
| **1** | **Cauchy Cộng tính (Additive)** | $f(x+y) = f(x) + f(y)$ | $x, y \in \mathbb{R}$ | $f(x) = c x$ với $c = f(1)$ |
| **2** | **Cauchy Mũ (Exponential)** | $f(x+y) = f(x)f(y)$ | $x, y \in \mathbb{R}$ | $f(x) \equiv 0$ hoặc $f(x) = a^x = e^{cx}$ ($a > 0$) |
| **3** | **Cauchy Logarit (Logarithmic)** | $f(xy) = f(x) + f(y)$ | $x, y \in (0, +\infty)$ | $f(x) = c \ln x$ |
| **4** | **Cauchy Lũy thừa (Multiplicative)** | $f(xy) = f(x)f(y)$ | $x, y \in (0, +\infty)$ | $f(x) \equiv 0$ hoặc $f(x) = x^c$ |

---

### 2.2. Phương Trình Cauchy Cộng Tính & Kỹ Thuật Mở Rộng Tập Hợp

Xét phương trình:
$$ f(x + y) = f(x) + f(y) \quad (\forall x, y \in \mathbb{R}) $$

> [!theorem] **Quy Trình Mở Rộng 4 Tầng $(\mathbb{N} \to \mathbb{Z} \to \mathbb{Q} \to \mathbb{R})$**
> 1. **Tại $x = 0$**: Cho $x = y = 0 \implies f(0) = f(0) + f(0) \implies f(0) = 0$.
> 2. **Tính lẻ**: Cho $y = -x \implies f(0) = f(x) + f(-x) \implies f(-x) = -f(x)$ (hàm lẻ).
> 3. **Tầng $\mathbb{N}$**: Bằng quy nạp toán học, $f(n x) = n f(x)$ với mọi $n \in \mathbb{N}, x \in \mathbb{R}$. Đặt $c = f(1) \implies f(n) = c n$.
> 4. **Tầng $\mathbb{Z}$**: Với $m \in \mathbb{Z}^-$, đặt $m = -n$ ($n \in \mathbb{N}$) $\implies f(m) = f(-n) = -f(n) = -c n = c m$. Do đó $f(m x) = m f(x)$ với mọi $m \in \mathbb{Z}$.
> 5. **Tầng $\mathbb{Q}$**: Với số hữu tỉ $r = \frac{p}{q}$ ($p \in \mathbb{Z}, q \in \mathbb{N}^*$):
>    $$ c p = f(p) = f\left( q \cdot \frac{p}{q} \right) = q f\left( \frac{p}{q} \right) \implies f\left( \frac{p}{q} \right) = \frac{p}{q} c = c r $$
>    Do đó $f(r x) = r f(x)$ với mọi $r \in \mathbb{Q}, x \in \mathbb{R}$. Hàm $f$ là **tuyến tính trên $\mathbb{Q}$** ($\mathbb{Q}$-linear).
> 6. **Tầng $\mathbb{R}$**: Để chuyển từ $\mathbb{Q}$ lên $\mathbb{R}$, ta cần một điều kiện chính quy (Regularity Condition).

---

### 2.3. Các Điều Kiện Chính Quy Đưa Phương Trình Cauchy Về $f(x) = c x$

Chỉ cần hàm $f$ thỏa mãn **MỘT TRONG CÁC ĐIỀU KIỆN SAU** trên $\mathbb{R}$ thì $f(x) = c x$ với mọi $x \in \mathbb{R}$:
1. **Liên tục tại một điểm $x_0$ duy nhất**:
   - Nếu $f$ liên tục tại $x_0$, với mọi $x \in \mathbb{R}$ và dãy $h_n \to 0$:
     $$ f(x + h_n) - f(x) = f(x) + f(h_n) - f(x) = f(h_n) = f(x_0 + h_n) - f(x_0) \to 0 $$
   - Suy ra $f$ liên tục tại mọi điểm trên $\mathbb{R}$. Kết hợp tính trù mật của $\mathbb{Q}$ trong $\mathbb{R}$ $\implies f(x) = c x$.
2. **Đơn điệu trên một khoảng bất kỳ**:
   - Nếu $f$ không giảm trên khoảng $[a, b]$, với mọi số thực $x$, kẹp $x$ giữa hai dãy số hữu tỉ: $r_n \le x \le s_n$ với $r_n, s_n \to x$.
   - Tính đơn điệu kéo theo $c r_n \le f(x) \le c s_n \implies f(x) = c x$.
3. **Bị chặn một phía trên một khoảng bất kỳ**:
   - Nếu tồn tại khoảng $(a, b)$ sao cho $f(x) \le M$ (hoặc $f(x) \ge m$), thì $f(x) = c x$.
4. **Hàm đo được Lebesgue (Lebesgue Measurable)**:
   - Theo Định lý Banach-Kestelman-Steinhaus: Mọi hàm đo được thỏa mãn phương trình Cauchy đều phải liên tục, do đó có dạng $f(x) = c x$.
   *(Nếu không có bất kỳ điều kiện chính quy nào, tồn tại các nghiệm kỳ dị phi tuyến tính không đo được, xây dựng thông qua Cơ sở Hamel của $\mathbb{R}$ trên trường $\mathbb{Q}$ bằng Tiên đề Chọn).*

---

### 2.4. Phương Trình Hàm D'Alembert

> [!theorem] **Định Lý Phương Trình D'Alembert**
> Xét phương trình hàm D'Alembert trên $\mathbb{R}$:
> $$ f(x + y) + f(x - y) = 2 f(x) f(y) \quad (\forall x, y \in \mathbb{R}) $$
> Giả sử $f: \mathbb{R} \to \mathbb{R}$ là hàm số liên tục và $f \not\equiv 0$. Khi đó tập nghiệm gồm:
> 1. $f(x) \equiv 1$.
> 2. $f(x) = \cos(c x)$ với $c > 0$ (nghiệm điều hòa, khi $|f(x)| \le 1$).
> 3. $f(x) = \cosh(c x) = \frac{e^{cx} + e^{-cx}}{2}$ với $c > 0$ (nghiệm hyperbolic, khi $f(x) \ge 1$).

---

### 2.5. Kỹ Thuật Khử Đa Thức Hỗn Hợp $P(x, y)$

Khi gặp phương trình dạng:
$$ f(x + y) = f(x) + f(y) + P(x, y) $$
với $P(x, y)$ là đa thức đối xứng thỏa mãn $P(x, y) = P(y, x)$.

> [!tip] **Quy Tắc Tìm Hàm Phụ $Q(x)$**
> Tìm một đa thức một biến $Q(x)$ sao cho:
> $$ Q(x + y) - Q(x) - Q(y) = P(x, y) $$
> Khi đó đặt hàm phụ $g(x) = f(x) - Q(x)$.
> Ta có ngay:
> $$ g(x + y) = f(x + y) - Q(x + y) = f(x) + f(y) + P(x, y) - [Q(x) + Q(y) + P(x, y)] = g(x) + g(y) $$
> Hàm $g(x)$ trở thành phương trình hàm Cauchy cộng tính chuẩn mực: $g(x) = c x \implies f(x) = Q(x) + c x$.

| Đa thức hỗn hợp $P(x, y)$ | Đa thức triệt tiêu $Q(x)$ | Kiểm tra đẳng thức |
|---------------------------|----------------------------|---------------------|
| $2xy$ | $x^2$ | $(x+y)^2 - x^2 - y^2 = 2xy$ |
| $3xy(x+y) = 3x^2y + 3xy^2$ | $x^3$ | $(x+y)^3 - x^3 - y^3 = 3xy(x+y)$ |
| $x^2y + xy^2$ | $\frac{x^3}{3}$ | $\frac{(x+y)^3 - x^3 - y^3}{3} = x^2y + xy^2$ |
| $k xy$ | $\frac{k}{2} x^2$ | $\frac{k}{2}[(x+y)^2 - x^2 - y^2] = k xy$ |

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A[Phương trình hàm cho trước] --> B{Biểu thức trong ngoặc và ngoài ngoặc?}
    B -- f x+y = f x + f y --> C[Cauchy Cộng tính: Mở rộng Q -> Dùng tính liên tục tại 1 điểm -> f x = cx]
    B -- f x+y = f x f y --> D{f 0 = 0 hay 1?}
    D -- f 0 = 0 --> E[f x = 0 với mọi x]
    D -- f 0 = 1 --> F[f x > 0 -> Đặt g x = ln f x -> Đưa về Cauchy Cộng tính: f x = e^cx]
    B -- f xy = f x + f y (x, y > 0) --> G[Đặt x = e^u, y = e^v, h u = f e^u -> Cauchy Cộng tính -> f x = c ln x]
    B -- f xy = f x f y (x, y > 0) --> H[Lấy ln hai vế -> f x = x^c]
    B -- f x+y = f x + f y + P x,y --> I[Tìm Q x sao cho Q x+y - Q x - Q y = P x,y -> Đặt g = f - Q]
    B -- f x+y + f x-y = 2 f x f y --> J[Phương trình D'Alembert -> f x = cos cx hoặc cosh cx]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Phương Trình Cauchy Cộng Tính Với Điều Kiện Liên Tục Tại 1 Điểm
> **Đề bài**: Tìm tất cả các hàm số $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn:
> $$ f(x + y) = f(x) + f(y) \quad (\forall x, y \in \mathbb{R}) $$
> và $f$ liên tục tại điểm $x_0 = 2$.
> 
> **Lời giải**:
> 1. **Khảo sát tại $0$ và tính lẻ**:
>    - Cho $x = y = 0 \implies f(0) = f(0) + f(0) \implies f(0) = 0$.
>    - Cho $y = -x \implies f(x - x) = f(x) + f(-x) \implies f(-x) = -f(x)$ (hàm lẻ).
> 2. **Chứng minh $f$ liên tục tại điểm $0$**:
>    - Vì $f$ liên tục tại $x_0 = 2$, ta có $\lim_{h \to 0} f(2 + h) = f(2)$.
>    - Mặt khác theo tính cộng tính:
>      $$ f(2 + h) = f(2) + f(h) \implies f(h) = f(2 + h) - f(2) $$
>    - Do đó:
>      $$ \lim_{h \to 0} f(h) = \lim_{h \to 0} [f(2 + h) - f(2)] = f(2) - f(2) = 0 = f(0) $$
>    - Vậy $f$ liên tục tại điểm $0$.
> 3. **Chứng minh $f$ liên tục trên toàn bộ $\mathbb{R}$**:
>    - Với mọi $x \in \mathbb{R}$ bất kỳ:
>      $$ \lim_{h \to 0} [f(x + h) - f(x)] = \lim_{h \to 0} f(h) = f(0) = 0 $$
>    - Suy ra $\lim_{h \to 0} f(x + h) = f(x)$, vậy $f$ liên tục tại mọi điểm $x \in \mathbb{R}$.
> 4. **Xác định nghiệm trên $\mathbb{Q}$**:
>    - Bằng quy nạp trên $\mathbb{N}$ và mở rộng ra $\mathbb{Z}$, ta có $f(m x) = m f(x)$ với mọi $m \in \mathbb{Z}$.
>    - Đặt $c = f(1)$. Với mọi số hữu tỉ $r = p/q \in \mathbb{Q}$ ($p \in \mathbb{Z}, q \in \mathbb{N}^*$):
>      $$ f(p) = f(q \cdot (p/q)) = q f(p/q) \implies f(p/q) = \frac{p}{q} f(1) = c \cdot \frac{p}{q} $$
>      Do đó $f(r) = c r$ với mọi $r \in \mathbb{Q}$.
> 5. **Mở rộng lên $\mathbb{R}$**:
>    - Với mọi số thực $x \in \mathbb{R}$, luôn tồn tại một dãy số hữu tỉ $(r_n) \subset \mathbb{Q}$ sao cho $\lim_{n \to \infty} r_n = x$.
>    - Do $f$ liên tục trên $\mathbb{R}$, ta có:
>      $$ f(x) = f\left( \lim_{n \to \infty} r_n \right) = \lim_{n \to \infty} f(r_n) = \lim_{n \to \infty} (c r_n) = c x $$
> 6. **Thử lại**: Thay $f(x) = c x$ vào phương trình ban đầu:
>    $$ f(x + y) = c(x + y) = cx + cy = f(x) + f(y) \quad (\text{đúng với mọi } x, y) $$
> 
> **Kết luận**: $f(x) = c x$ với $c = f(1) \in \mathbb{R}$.

---

### Ví dụ 2: Phương Trình Cauchy Mũ Kết Hợp Điều Kiện Giới Hạn
> **Đề bài**: Tìm tất cả các hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn:
> $$ f(x + y) = f(x) f(y) \quad (\forall x, y \in \mathbb{R}) $$
> và $\lim_{x \to 0} \frac{f(x)}{x} = 0$.
> 
> **Lời giải**:
> 1. Cho $x = y = 0 \implies f(0) = [f(0)]^2 \implies f(0) = 0$ hoặc $f(0) = 1$.
> 2. **Trường hợp 1**: $f(0) = 0$.
>    - Với mọi $x \in \mathbb{R}$:
>      $$ f(x) = f(x + 0) = f(x) f(0) = f(x) \cdot 0 = 0 $$
>    - Vậy $f(x) \equiv 0$ với mọi $x \in \mathbb{R}$.
>    - Kiểm tra điều kiện giới hạn: $\lim_{x \to 0} \frac{0}{x} = 0$ (thỏa mãn).
> 3. **Trường hợp 2**: $f(0) = 1$.
>    - Chứng minh $f(x) \neq 0$ với mọi $x$: Nếu tồn tại $x_0$ sao cho $f(x_0) = 0$, thì với mọi $x$:
>      $$ f(x) = f(x_0 + (x - x_0)) = f(x_0) f(x - x_0) = 0 \cdot f(x - x_0) = 0 $$
>      Điều này mâu thuẫn với $f(0) = 1$! Do đó $f(x) \neq 0$ với mọi $x \in \mathbb{R}$.
>    - Mặt khác: $f(x) = [f(x/2)]^2 > 0$ với mọi $x \in \mathbb{R}$.
>    - Vì $f(x) > 0$ và liên tục, ta lấy logarit tự nhiên: Đặt $g(x) = \ln f(x)$.
>    - Ta có $g(x + y) = \ln[f(x + y)] = \ln[f(x) f(y)] = \ln f(x) + \ln f(y) = g(x) + g(y)$.
>    - Vì $f$ liên tục và dương nên $g$ liên tục trên $\mathbb{R}$. Theo nghiệm Cauchy cộng tính:
>      $$ g(x) = c x \implies f(x) = e^{cx} \quad (c \in \mathbb{R}) $$
>    - Kiểm tra điều kiện giới hạn:
>      $$ \lim_{x \to 0} \frac{f(x)}{x} = \lim_{x \to 0} \frac{e^{cx}}{x} $$
>      Khi $x \to 0$, tử số $e^{c \cdot 0} = 1 \neq 0$, còn mẫu số tiến về $0$. Do đó giới hạn $\lim_{x \to 0} \frac{e^{cx}}{x} = \infty$, không thể bằng $0$!
>    - Vậy trường hợp $f(0) = 1$ không cho thêm nghiệm nào thỏa mãn.
> 
> **Kết luận**: Hàm số duy nhất thỏa mãn bài toán là $f(x) \equiv 0$.

---

### Ví dụ 3: Phương Trình Sai Phân Có Đa Thức Hỗn Hợp Bậc 2
> **Đề bài**: Tìm tất cả các hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn:
> $$ f(x + y) = f(x) + f(y) + 4xy \quad (\forall x, y \in \mathbb{R}) $$
> 
> **Lời giải**:
> 1. Nhận dạng số hạng hỗn hợp: $P(x, y) = 4xy = 2(2xy)$.
> 2. Tìm đa thức triệt tiêu $Q(x)$:
>    Ta biết $(x + y)^2 - x^2 - y^2 = 2xy$. Nhân hai vế với 2:
>    $$ 2(x + y)^2 - 2x^2 - 2y^2 = 4xy $$
>    Do đó chọn $Q(x) = 2x^2$.
> 3. Đặt hàm phụ $g(x) = f(x) - Q(x) = f(x) - 2x^2$.
> 4. Kiểm tra phương trình của $g(x)$:
>    $$ g(x + y) = f(x + y) - 2(x + y)^2 $$
>    $$ = [f(x) + f(y) + 4xy] - [2x^2 + 4xy + 2y^2] $$
>    $$ = [f(x) - 2x^2] + [f(y) - 2y^2] = g(x) + g(y) $$
> 5. Vì $f(x)$ liên tục và đa thức $2x^2$ liên tục nên $g(x)$ liên tục trên $\mathbb{R}$.
> 6. Theo định lý Cauchy cộng tính, tồn tại hằng số $c \in \mathbb{R}$ sao cho:
>    $$ g(x) = c x \quad (\forall x \in \mathbb{R}) $$
> 7. Suy ra biểu thức của $f(x)$:
>    $$ f(x) = g(x) + 2x^2 = 2x^2 + c x $$
> 8. Thử lại: Với $f(x) = 2x^2 + cx$:
>    $$ f(x + y) = 2(x + y)^2 + c(x + y) = 2x^2 + 4xy + 2y^2 + cx + cy $$
>    $$ f(x) + f(y) + 4xy = (2x^2 + cx) + (2y^2 + cy) + 4xy = 2x^2 + 4xy + 2y^2 + cx + cy $$
>    Đẳng thức thỏa mãn đồng nhất với mọi $x, y \in \mathbb{R}$.
> 
> **Kết luận**: $f(x) = 2x^2 + c x$ với $c$ là hằng số thực tùy ý.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Phương Trình Hàm**
> - ❌ **Bỏ sót nghiệm tầm thường $f(x) \equiv 0$**:
>   Trong các phương trình hàm nhân tích như $f(x+y) = f(x)f(y)$ hoặc $f(xy) = f(x)f(y)$, hàm số $f(x) \equiv 0$ luôn luôn là một nghiệm hợp lệ! Không được vội vã chia cho $f(x)$ khi chưa xét trường hợp $f \equiv 0$.
> - ❌ **Chưa chứng minh $f(x) > 0$ đã vội lấy logarit**:
>   Khi giải $f(x+y) = f(x)f(y)$, muốn đặt $g(x) = \ln f(x)$ BẮT BUỘC phải chứng minh $f(x) > 0$ với mọi $x$ bằng tính liên tục và đẳng thức $f(x) = [f(x/2)]^2 \ge 0$.
> - ❌ **Quên điều kiện xác định của phương trình logarit**:
>   Phương trình $f(xy) = f(x) + f(y)$ chỉ có nghiệm $f(x) = c \ln x$ khi $x, y > 0$. Nếu xác định trên $\mathbb{R}^*$, nghiệm là $f(x) = c \ln|x|$. Tuyệt đối không viết $\ln x$ khi $x < 0$!
> - ❌ **Bỏ qua bước thử lại (Verification)**:
>   Các phép biến đổi trong phương trình hàm thường chỉ là điều kiện cần (hệ quả). Phải luôn có bước thử lại nghiệm vào phương trình ban đầu để loại bỏ nghiệm ngoại lai!

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tìm tất cả các hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn phương trình hàm:
> $$ f(x + y) = f(x) + f(y) + 3xy(x + y) \quad (\forall x, y \in \mathbb{R}) $$
> 
> **Lời giải**:
> 1. **Phân tích cấu trúc đại số và tìm hàm phụ**:
>    - Nhận xét rằng hằng đẳng thức lập phương cho ta:
>      $$ (x + y)^3 = x^3 + y^3 + 3x^2y + 3xy^2 = x^3 + y^3 + 3xy(x + y) $$
>      $$ \implies 3xy(x + y) = (x + y)^3 - x^3 - y^3 $$
>    - Do đó ta có thể viết lại phương trình ban đầu dưới dạng:
>      $$ f(x + y) - (x + y)^3 = [f(x) - x^3] + [f(y) - y^3] $$
> 
> 2. **Đổi biến hàm số**:
>    - Đặt hàm phụ $g: \mathbb{R} \to \mathbb{R}$ bởi:
>      $$ g(x) = f(x) - x^3 \quad (\forall x \in \mathbb{R}) $$
>    - Khi đó phương trình đã cho trở thành phương trình hàm Cauchy cộng tính:
>      $$ g(x + y) = g(x) + g(y) \quad (\forall x, y \in \mathbb{R}) $$
> 
> 3. **Xác định tính chất của hàm phụ $g(x)$**:
>    - Vì $f(x)$ là hàm số liên tục trên $\mathbb{R}$ theo giả thiết và hàm đa thức $x^3$ liên tục trên $\mathbb{R}$, hàm hiệu $g(x) = f(x) - x^3$ là hàm số liên tục trên $\mathbb{R}$.
>    - Áp dụng Định lý Cauchy về phương trình hàm cộng tính cho hàm liên tục, tồn tại duy nhất một hằng số thực $c \in \mathbb{R}$ sao cho:
>      $$ g(x) = c x \quad (\forall x \in \mathbb{R}) $$
> 
> 4. **Tìm hàm số ban đầu $f(x)$**:
>    - Thay ngược trở lại biểu thức của $f(x)$:
>      $$ f(x) = g(x) + x^3 = x^3 + c x \quad (\forall x \in \mathbb{R}) $$
> 
> 5. **Thử lại nghiệm vào phương trình ban đầu**:
>    - Vế trái:
>      $$ f(x + y) = (x + y)^3 + c(x + y) = x^3 + y^3 + 3xy(x + y) + cx + cy $$
>    - Vế phải:
>      $$ f(x) + f(y) + 3xy(x + y) = (x^3 + cx) + (y^3 + cy) + 3xy(x + y) = x^3 + y^3 + 3xy(x + y) + cx + cy $$
>    - Hai vế đồng nhất bằng nhau với mọi $x, y \in \mathbb{R}$.
> 
> **Kết luận**: Tập tất cả các hàm số thỏa mãn bài toán là $f(x) = x^3 + c x$ với $c$ là hằng số thực tùy ý.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Functional-Equation]]
- **Chuyên đề Điểm bất động**: [[Pattern-GT-Fixed-Point]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
