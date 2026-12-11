---
title: "[Pattern] Định Lý Giá Trị Trung Bình (MVT), Hàm Phụ & Bất Đẳng Thức Landau"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern] MVT và Hàm phụ"
  - "[Pattern] Rolle Lagrange Cauchy Darboux"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-MVT-Auxiliary]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-Differential-Inequality]]"
  - "[[Pattern-GT-Fixed-Point]]"
---

# 📐 ĐỊNH LÝ GIÁ TRỊ TRUNG BÌNH (MVT), HÀM PHỤ & BĐT LANDAU - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững bộ công cụ cốt lõi của Giải tích 1 biến trong OLP Toán Sinh viên: định lý Rolle, Lagrange, Cauchy, Darboux, kỹ thuật dựng hàm phụ $g(x)$ từ phương trình vi phân, định lý đếm số nghiệm và bất đẳng thức Landau liên hệ $M_0, M_1, M_2$. Đây là **dạng toán xuất hiện gần như mọi năm** (GT 2026 Tuần 2–3, `bai giang ve ham so`, Kỷ yếu 2015, 2019, 2022).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Tồn tại $c \in (a, b)$ sao cho $f'(c) = \dots$, $f'(c) + p(c)f(c) = 0$, $f''(c) = 0$, số nghiệm tối đa của phương trình ($P(x) = 2^x$, $\sum a_i e^{\lambda_i x} = 0$), hàm khả vi không có gián đoạn loại 1 của đạo hàm (Darboux), $f \to 0$ và $f''$ bị chặn $\Rightarrow f' \to 0$, bất đẳng thức Landau ($M_1^2 \le 2 M_0 M_2$).
- **Dạng toán OLP thường gặp**:
  - Chứng minh tồn tại $c \in (a, b)$ thỏa mãn đẳng thức chứa $f(c), f'(c), f''(c)$ (ví dụ $f'(c) = k f(c)$, $f'(c) g(c) + f(c) g'(c) = 0$, $f'(c) = \frac{f(b)-f(a)}{g(b)-g(a)}g'(c)$).
  - Chứng minh tồn tại $c$ sao cho $f^{(n)}(c) = 0$ khi biết giá trị của $f$ tại nhiều điểm hoặc điều kiện biên dạng tổ hợp Taylor.
  - Chặn số nghiệm của phương trình kết hợp đa thức và hàm mũ/lượng giác bằng quy nạp theo Rolle.
  - Suy ra tính hội tụ hoặc chặn của $f'(x)$ từ giả thiết trên $f(x)$ và $f''(x)$ (kiểu Landau–Kolmogorov).
  - Chứng minh bất đẳng thức hàm khả vi bằng cách chọn điểm cực trị nội hoặc áp dụng Lagrange trên từng đoạn con.

---

## 2. CÁC ĐỊNH LÝ VÀ HỆ THỐNG CÔNG THỨC CỐT LÕI

### 2.1. Bộ Tứ Định Lý Kinh Điển (Fermat – Rolle – Lagrange – Cauchy)

> [!theorem] **1. Định lý Fermat**
> Nếu $f$ đạt cực trị địa phương tại điểm trong $c \in (a, b)$ và $f$ khả vi tại $c$, thì $f'(c) = 0$.

> [!theorem] **2. Định lý Rolle**
> Cho $f$ liên tục trên $[a, b]$, khả vi trên $(a, b)$ và $f(a) = f(b)$. Khi đó tồn tại $c \in (a, b)$ sao cho $f'(c) = 0$.
>
> **Hệ quả đếm nghiệm**: Nếu $f \in C^n(I)$ có ít nhất $m$ nghiệm phân biệt (tính cả bội) trên khoảng $I$, thì $f^{(k)}$ có ít nhất $m - k$ nghiệm trên $I$ (với $k < m$). Đặc biệt, nếu $f^{(n)}$ có tối đa $r$ nghiệm thì $f$ có tối đa $r + n$ nghiệm.

> [!theorem] **3. Định lý Lagrange (MVT)**
> Cho $f$ liên tục trên $[a, b]$, khả vi trên $(a, b)$. Tồn tại $c \in (a, b)$ sao cho:
> $$ f'(c) = \frac{f(b) - f(a)}{b - a} $$

> [!theorem] **4. Định lý Cauchy (MVT mở rộng)**
> Cho $f, g$ liên tục trên $[a, b]$, khả vi trên $(a, b)$ và $g'(x) \neq 0$ với mọi $x \in (a, b)$. Khi đó tồn tại $c \in (a, b)$ sao cho:
> $$ \frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)} $$

### 2.2. Định Lý Darboux (Tính Chất Giá Trị Trung Gian Của Đạo Hàm)

> [!theorem] **Định lý Darboux**
> Nếu $f$ khả vi trên $[a, b]$ (kể cả khi $f'$ **không liên tục**) và $\gamma$ nằm giữa $f'(a)$ và $f'(b)$, thì tồn tại $c \in (a, b)$ sao cho $f'(c) = \gamma$.
>
> **Hệ quả quan trọng**:
> 1. Đạo hàm $f'$ không thể có điểm gián đoạn loại 1 (bước nhảy).
> 2. Nếu $f'(x) \neq 0$ trên $(a, b)$, thì $f'$ giữ nguyên một dấu trên toàn khoảng $(a, b)$ $\Rightarrow f$ đơn điệu ngặt.

### 2.3. Định Lý Rolle Suy Rộng Cho Đầu Mút Vô Cực & Vô Hạn

> [!lemma] **Rolle tại $\pm \infty$**
> Nếu $f$ khả vi trên $(a, +\infty)$, liên tục phải tại $a$, và $\lim_{x \to +\infty} f(x) = f(a)$, thì tồn tại $c \in (a, +\infty)$ sao cho $f'(c) = 0$.
> *(Chứng minh: đặt $g(t) = f(a + \tan t)$ trên $[0, \pi/2)$ hoặc $x = a + \frac{t}{1-t}$ trên $[0, 1)$, mở rộng liên tục tại mút phải rồi dùng Rolle.)*

### 2.4. Bất Đẳng Thức Landau – Kolmogorov (Bậc 2)

Đặt $M_k = \sup_{x \in I} |f^{(k)}(x)|$.

> [!theorem] **Bất đẳng thức Landau**
> Giả sử $f \in C^2(I)$ có $M_0 < \infty$ và $M_2 < \infty$:
> - **Trên toàn đường thẳng $I = \mathbb{R}$**:
>   $$ M_1 \le \sqrt{2 M_0 M_2} \iff M_1^2 \le 2 M_0 M_2 $$
> - **Trên nửa đường thẳng $I = [0, +\infty)$**:
>   $$ M_1 \le 2\sqrt{M_0 M_2} \iff M_1^2 \le 4 M_0 M_2 $$
> - **Trên đoạn hữu hạn $I = [a, b]$ có độ dài $L = b - a$**:
>   $$ M_1 \le \frac{2}{L} M_0 + \frac{L}{2} M_2 $$

**Ý tưởng chứng minh chuẩn (phải thuộc lòng)**:
Với $x \in \mathbb{R}$ và $h > 0$, khai triển Taylor bậc 2 tại $x$:
$$ f(x + h) = f(x) + h f'(x) + \frac{h^2}{2} f''(\xi_1), \quad f(x - h) = f(x) - h f'(x) + \frac{h^2}{2} f''(\xi_2) $$
Trừ hai đẳng thức:
$$ |f'(x)| = \left|\frac{f(x+h) - f(x-h)}{2h} - \frac{h}{4}(f''(\xi_1) - f''(\xi_2))\right| \le \frac{M_0}{h} + \frac{h}{2} M_2 $$
Chọn tối ưu $h = \sqrt{\frac{2 M_0}{M_2}}$ (khi $M_2 > 0$) thu ngay $|f'(x)| \le \sqrt{2 M_0 M_2}$.
Trên $[0, +\infty)$ dùng $f(x + h) - f(x) = h f'(x) + \frac{h^2}{2} f''(\xi) \Rightarrow |f'(x)| \le \frac{2 M_0}{h} + \frac{h}{2} M_2$, cực tiểu theo $h = 2\sqrt{M_0 / M_2}$ cho $2\sqrt{M_0 M_2}$.

---

## 3. BẢNG DỰNG HÀM PHỤ $g(x)$ (CHEATSHEET)

Cách tìm hàm phụ $g(x)$ để áp dụng Rolle cho đẳng thức cần chứng minh $F(c, f(c), f'(c)) = 0$: **coi $c$ là biến $x$, giải phương trình vi phân $F(x, y, y') = 0$ để tìm tích phân tổng quát $g(x, y) = C$**.

| Đẳng thức cần chứng minh tại $c$ | Phương trình vi phân tương ứng | Hàm phụ $g(x)$ cần xét |
|---|---|---|
| $f'(c) + \alpha f(c) = 0$ | $y' + \alpha y = 0$ | $g(x) = e^{\alpha x} f(x)$ |
| $f'(c) + p(c) f(c) = 0$ | $y' + p(x) y = 0$ | $g(x) = e^{P(x)} f(x)$ với $P' = p$ |
| $c f'(c) + k f(c) = 0$ | $x y' + k y = 0$ | $g(x) = x^k f(x)$ |
| $f'(c) h(c) + f(c) h'(c) = 0$ | $(fh)' = 0$ | $g(x) = f(x) h(x)$ |
| $f'(c) h(c) - f(c) h'(c) = 0$ | $(f/h)' = 0$ | $g(x) = \dfrac{f(x)}{h(x)}$ |
| $f'(c) = \dfrac{f(c)}{c}$ | $\dfrac{y'}{y} = \dfrac{1}{x}$ | $g(x) = \dfrac{f(x)}{x}$ |
| $f'(c) \cos c - f(c) \sin c = 0$ | $(f \cos x)' = 0$ | $g(x) = f(x) \cos x$ |
| $f'(c) + f^2(c) = 0$ | $\dfrac{y'}{y^2} = -1$ | $g(x) = x - \dfrac{1}{f(x)}$ |
| $\dfrac{f'(c)}{1 + f^2(c)} = k$ | $(\arctan y - kx)' = 0$ | $g(x) = \arctan f(x) - k x$ |
| $f'(c) = f(c)^2 + 1$ | $(\arctan y - x)' = 0$ | $g(x) = \arctan f(x) - x$ |
| $\sum_{k=0}^n \frac{f^{(k)}(b)(b-a)^k}{k!} = \sum_{k=0}^n \frac{f^{(k)}(a)(b-a)^k}{k!}$ | Đa thức Taylor hai đầu | Dựng $g(t) = \sum_{k=0}^n \frac{f^{(k)}(t)(b-t)^k}{k!} - \dots$ |

---

## 4. CÁC TRƯỜNG HỢP ĐẶC BIỆT & CẠM BẪY THƯỜNG GẶP

| Trường hợp | Nhận diện | Cách xử lý |
|---|---|---|
| Không cho $f(a)=f(b)$ mà cho điều kiện tích phân $\int_a^b f = 0$ | Cần tìm $c$ với $f'(c)=\dots$ hoặc $f(c)=0$ | Đặt nguyên hàm $F(x) = \int_a^x f(t)\,dt \Rightarrow F(a) = F(b) = 0$, dùng Rolle cho $F$ |
| Cần điểm $c$ thỏa bất đẳng thức ($f'(c) \le \dots$) | Không nhất thiết tìm nghiệm của $g' = 0$ | Dùng Lagrange trên 2 đoạn $[a, m], [m, b]$ rồi lấy trung bình/so sánh, hoặc chứng minh phản chứng |
| Hàm $f$ chỉ khả vi mà không có $f'$ liên tục | Bài có vẻ cần IVT cho $f'$ | **Dùng Darboux**, tuyệt đối không giả sử $f'$ liên tục |
| Đề cho $f(x) \to 0$ khi $x \to +\infty$ và $f''$ bị chặn | Hỏi $\lim_{x \to +\infty} f'(x) = 0$ | Áp dụng Landau trên $[X, +\infty)$: $\sup_{x \ge X} |f'(x)| \le 2\sqrt{M_0(X) M_2} \to 0$ |

> [!warning] **Sai lầm thường gặp**
> - ❌ **Áp dụng Cauchy quên kiểm tra $g'(x) \neq 0$** (và $g(b) \neq g(a)$). Nếu $g'$ có thể bằng $0$, dùng hàm phụ $H(x) = [f(b)-f(a)] g(x) - [g(b)-g(a)] f(x)$ rồi dùng Rolle để thu $[f(b)-f(a)]g'(c) = [g(b)-g(a)]f'(c)$.
> - ❌ **Áp dụng L'Hôpital ngược chiều**: $\lim f'/g'$ không tồn tại không suy ra $\lim f/g$ không tồn tại.
> - ❌ **Nghĩ $f(x) \to 0$ và $f'$ bị chặn kéo theo $f'(x) \to 0$**: SAI! Phản ví dụ kinh điển là $f(x) = \frac{\sin(x^2)}{x}$ ($f \to 0$, $f'$ bị chặn nhưng không tiến về $0$; phải cần $f''$ bị chặn mới suy ra $f' \to 0$).
> - ❌ **Quên xét dấu chia khi đặt $g(x) = f(x)/h(x)$**: Cần kiểm tra $h(x) \neq 0$ trên $[a, b]$ trước khi chia.

---

## 5. VÍ DỤ MINH HỌA NHANH

**Ví dụ 1**: Cho $f \in C^2[0, 2]$ thỏa $f(0) = 2024$, $f(1) = 2025$, $f(2) = 2026$. Chứng minh tồn tại $c \in (0, 2)$ sao cho $f''(c) = 0$.
> **Giải**:
> Áp dụng định lý Lagrange trên $[0, 1]$ và $[1, 2]$:
> - Tồn tại $c_1 \in (0, 1)$ sao cho $f'(c_1) = \frac{f(1)-f(0)}{1-0} = 1$.
> - Tồn tại $c_2 \in (1, 2)$ sao cho $f'(c_2) = \frac{f(2)-f(1)}{2-1} = 1$.
> Vì $f'(c_1) = f'(c_2) = 1$, áp dụng định lý Rolle cho $f'$ trên $[c_1, c_2]$ $\Rightarrow \exists c \in (c_1, c_2) \subset (0, 2)$ sao cho $f''(c) = 0$.

**Ví dụ 2**: Cho $f \in C^1[0, 1]$ thỏa $f(0) = 0$ và $f(1) = 1$. Chứng minh tồn tại $c \in (0, 1)$ sao cho $f'(c) + 2c f(c) = 2c e^{c^2 - 1}$... hay đơn giản hơn: $f'(c) + f(c) = e^c \cdot \frac{e - 0}{...}$ — Xét $g(x) = e^x f(x) - e x$:
$g(0) = 0$, $g(1) = e \cdot 1 - e = 0$. Theo Rolle, tồn tại $c \in (0, 1)$ sao cho $g'(c) = 0 \iff e^c(f'(c) + f(c)) = e \iff f'(c) + f(c) = e^{1-c}$.

---

## 6. LIÊN KẾT

- **File bài tập**: [[Pattern-Ex-GT-MVT-Auxiliary]]
- **MOC liên quan**: [[01-MOC-Giai-Tich]]
- **Bài giảng liên quan**: [[bai giang ve ham so]], [[Tai Lieu Giai Tich]], [[olp-2026-lectures]]
- **Nguồn PDF**: ![[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf]], ![[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]]
- **Kỷ yếu**: [[ky-yeu-olp]]
