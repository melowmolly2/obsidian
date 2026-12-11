---
title: "[Pattern] Định lý Giá trị Trung bình & Kỹ thuật Hàm phụ (MVT, Rolle, Darboux, Landau)"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern] MVT & Hàm phụ"
  - "[Pattern] Định lý giá trị trung bình"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-MVT-Auxiliary]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-Differential-Inequality]]"
  - "[[bai giang ve ham so]]"
---

# 📐 ĐỊNH LÝ GIÁ TRỊ TRUNG BÌNH & KỸ THUẬT HÀM PHỤ - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững bộ công cụ kinh điển nhất của Giải tích OLP: Fermat, Rolle, Lagrange, Cauchy, Darboux; kỹ thuật dựng hàm phụ $g(x)$ từ biểu thức mục tiêu (nhân tử tích phân); phương pháp đếm nghiệm phương trình bằng đạo hàm lặp; và bất đẳng thức Landau liên hệ $\|f\|_\infty, \|f'\|_\infty, \|f''\|_\infty$. Xuất hiện gần như mọi năm trong đề OLP Toán Sinh Viên.

---

## 1. NHẬN DẠNG (KEYWORDS & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Tồn tại $c \in (a,b)$ sao cho $f'(c) = \dots$, biểu thức tuyến tính chứa $f(c)$ và $f'(c)$ (như $f'(c) + \alpha f(c) = 0$, $x f'(x) + k f(x) = 0$), đếm số nghiệm thực tối đa của phương trình siêu việt ($P(x) = a^x$), hàm khả vi nhiều lần với $f(x_1) = f(x_2) = \dots = f(x_k)$, $f''$ bị chặn và $f(x) \to 0$, bất đẳng thức Landau ($M_1^2 \le 2 M_0 M_2$).
- **Dạng toán OLP thường gặp**:
  - Chứng minh tồn tại $c \in (a,b)$ thỏa đẳng thức kết hợp $f(c), f'(c), f''(c)$ và $c$.
  - Chứng minh tồn tại $x_1, x_2 \in (a,b)$ thỏa liên hệ giữa $f'(x_1)$ và $f'(x_2)$ (Lagrange + Cauchy).
  - Chứng minh phương trình $P(x) = e^x$ hoặc tổng hàm mũ có không quá $n$ nghiệm thực.
  - Đánh giá chặn trên của $|f'(x)|$ hoặc chứng minh $f'(x) \to 0$ khi $f(x) \to 0$ và $f''$ bị chặn.
  - Bài toán tồn tại $c$ chứa đồng thời tích phân $\int_a^c f(t)\,dt$ và $f(c)$.

---

## 2. CÁC ĐỊNH LÝ CỐT LÕI (BỘ CÔNG CỤ MVT)

### 2.1. Năm định lý nền tảng

| Định lý | Điều kiện | Kết luận | Vai trò chính |
|---|---|---|---|
| **Fermat** | $f$ đạt cực trị địa phương tại $c \in (a,b)$, khả vi tại $c$ | $f'(c) = 0$ | Phản chứng qua điểm đạt cực đại/tiểu |
| **Rolle** | $f \in C[a,b]$, khả vi trên $(a,b)$, $f(a)=f(b)$ | $\exists c \in (a,b): f'(c)=0$ | Cốt lõi cho mọi bài toán dựng hàm phụ |
| **Lagrange** | $f \in C[a,b]$, khả vi trên $(a,b)$ | $\exists c \in (a,b): f'(c) = \frac{f(b)-f(a)}{b-a}$ | Ước lượng sai phân $f(b)-f(a)$, tính đơn điệu |
| **Cauchy** | $f, g \in C[a,b]$, khả vi trên $(a,b)$ | $\exists c \in (a,b): (f(b)-f(a))g'(c) = (g(b)-g(a))f'(c)$ | Liên hệ tỉ số đạo hàm, bài toán hai điểm $x_1, x_2$ |
| **Darboux** | $f$ khả vi trên $[a,b]$ (không cần $f'$ liên tục) | $f'$ nhận mọi giá trị giữa $f'(a)$ và $f'(b)$ | Dùng thay IVT cho đạo hàm $f'$ |

### 2.2. Định lý Rolle mở rộng & Định lý Rolle lặp

> [!theorem] **Rolle mở rộng (trên khoảng vô hạn hoặc hở)**
> Nếu $f$ khả vi trên $(a, b)$ (với $-\infty \le a < b \le +\infty$) và $\lim_{x \to a^+} f(x) = \lim_{x \to b^-} f(x) = L \in \mathbb{R} \cup \{-\infty, +\infty\}$ (cùng hữu hạn, hoặc cùng $+\infty$, hoặc cùng $-\infty$), thì tồn tại $c \in (a,b)$ sao cho $f'(c) = 0$.

> [!theorem] **Hệ quả đếm nghiệm (Rolle lặp)**
> Nếu $f \in C^n(I)$ có ít nhất $n+1$ nghiệm thực phân biệt (hoặc tính cả bội) trên khoảng $I$, thì $f^{(n)}$ có ít nhất $1$ nghiệm thực trên $I$.
> - **Phản đảo (hay dùng nhất)**: Nếu $f^{(n)}(x) \neq 0$ với mọi $x \in I$, thì phương trình $f(x) = 0$ có **nhiều nhất $n$ nghiệm** trên $I$.

### 2.3. Bất đẳng thức Landau-Kolmogorov bậc 2

> [!theorem] **Bất đẳng thức Landau**
> Đặt $M_k = \sup_{x \in I} |f^{(k)}(x)|$ với $f \in C^2(I)$ và $M_0, M_2 < \infty$:
> - Trên toàn trục $I = \mathbb{R}$:
>   $$ M_1 \le \sqrt{2 M_0 M_2} \iff M_1^2 \le 2 M_0 M_2 $$
> - Trên nửa trục $I = [0, +\infty)$:
>   $$ M_1 \le 2\sqrt{M_0 M_2} \iff M_1^2 \le 4 M_0 M_2 $$
> - **Hệ quả giới hạn (OLP 2022)**: Nếu $f \in C^2[0, +\infty)$, $\lim_{x\to+\infty} f(x) = 0$ và $f''$ bị chặn trên $[0, +\infty)$, thì $\lim_{x\to+\infty} f'(x) = 0$.

---

## 3. BẢNG TRA CỨU DỰNG HÀM PHỤ (CHEATSHEET NHÂN TỬ TÍCH PHÂN)

Để chứng minh tồn tại $c$ thỏa phương trình $E(c, f(c), f'(c)) = 0$, ta giải phương trình vi phân tương ứng $E(x, y, y') = 0$ để tìm tích phân tổng quát $g(x, y) = C$, rồi chọn **hàm phụ $h(x) = g(x, f(x))$** sao cho $h'(c) = 0 \iff E(c, f(c), f'(c)) = 0$.

| Biểu thức cần chứng minh $= 0$ tại $c$ | Phương trình vi phân tương ứng | Hàm phụ $h(x)$ cần dựng |
|---|---|---|
| $f'(c) + \alpha f(c) = 0$ | $y' + \alpha y = 0$ | $h(x) = e^{\alpha x} f(x)$ |
| $f'(c) + p(c) f(c) = 0$ | $y' + p(x) y = 0$ | $h(x) = e^{\int p(x)\,dx} f(x)$ |
| $c f'(c) + k f(c) = 0$ | $x y' + k y = 0$ | $h(x) = x^k f(x)$ |
| $c f'(c) - k f(c) = 0$ | $x y' - k y = 0$ | $h(x) = \dfrac{f(x)}{x^k}$ |
| $f'(c) g(c) + f(c) g'(c) = 0$ | $(fg)' = 0$ | $h(x) = f(x) g(x)$ |
| $f'(c) g(c) - f(c) g'(c) = 0$ | $(f/g)' = 0$ | $h(x) = \dfrac{f(x)}{g(x)}$ |
| $f'(c) \tan c + f(c) = 0$ | $y' \sin x + y \cos x = 0$ | $h(x) = f(x) \sin x$ |
| $f'(c) - \alpha \sqrt{1 - f(c)^2} = 0$ | $\dfrac{y'}{\sqrt{1-y^2}} = \alpha$ | $h(x) = \arcsin(f(x)) - \alpha x$ |
| $f(c) = \alpha \int_a^c f(t)\,dt$ | $F' - \alpha F = 0$ ($F = \int_a^x f$) | $h(x) = e^{-\alpha x} \int_a^x f(t)\,dt$ |
| $c f(c) = k \int_a^c f(t)\,dt$ | $x F' - k F = 0$ | $h(x) = x^{-k} \int_a^x f(t)\,dt$ |
| $f''(c) + \lambda f(c) = 0$ | Xem $f(a)=f(b)=0$, xét dấu cực trị | Hoặc nhân với $f'(x)$: $(f')^2 + \lambda f^2$ |

### Quy trình giải chuẩn 4 bước

| Bước | Hành động | Kiểm tra |
|---|---|---|
| **1** | Đưa đẳng thức cần chứng minh về dạng $E(c, f(c), f'(c)) = 0$ | Nếu có 2 điểm $c_1, c_2$, nghĩ đến tách đoạn hoặc Cauchy |
| **2** | Giải nhanh PTVP tách biến/tuyến tính bậc 1 để tìm hàm phụ $h(x)$ | Thử đạo hàm ngược lại xem $h'(c) = 0$ có kéo theo điều phải chứng minh không |
| **3** | Kiểm tra điều kiện Rolle/Lagrange cho $h(x)$ trên $[a,b]$ | Kiểm tra $h$ không chia cho $0$, xác định tại hai đầu mút |
| **4** | Nếu $h(a) \neq h(b)$, kiểm tra $h'(a), h'(b)$ cùng dấu hoặc xét cực trị nội | Dùng Darboux hoặc Fermat tại điểm đạt $\max/\min$ trên $[a,b]$ |

---

## 4. CÁC CẠM BẪY THƯỜNG GẶP

> [!warning] **Sai lầm cần tránh khi trình bày OLP**
> - ❌ **Chia cho $g(x)$ hoặc $x^k$ khi điểm $0$ nằm trong $[a,b]$**: Luôn kiểm tra $g(x) \neq 0$ trên $[a,b]$; nếu $a = 0$ và muốn xét $f(x)/x$, phải tách riêng trường hợp tại $0$ hoặc xét dạng tích $x^k F(x)$.
> - ❌ **Nhầm hằng số bất đẳng thức Landau**: Trên $\mathbb{R}$ là $\sqrt{2 M_0 M_2}$, nhưng trên $[0, +\infty)$ hay đoạn ngắn $[a,b]$ thì phải cẩn thận — trên đoạn $[a,b]$ hẹp, bước $h$ tối ưu $\sqrt{2M_0/M_2}$ có thể vượt quá độ dài đoạn, khi đó $M_1 \le \frac{2M_0}{b-a} + \frac{b-a}{2}M_2$.
> - ❌ **Quên xét trường hợp biên ở bài toán $\arcsin(f(x))$**: Đạo hàm $\arcsin(f(x))$ chỉ tồn tại khi $|f(x)| < 1$; phải xử lý riêng trường hợp tồn tại $x_0 \in (a,b)$ mà $|f(x_0)| = 1$ (khi đó $x_0$ là cực trị nội nên $f'(x_0)=0$).
> - ❌ **Dùng IVT cho $f'$ mà quên $f'$ không nhất thiết liên tục**: Phải trích dẫn **Định lý Darboux**, không viết "vì $f'$ liên tục".

---

## 5. VÍ DỤ MINH HỌA NHANH

**Ví dụ 1 (Đếm nghiệm bằng Rolle lặp):** Chứng minh với mọi đa thức $P(x)$ bậc $n$, phương trình $P(x) = 2^x$ có nhiều nhất $n+1$ nghiệm thực.
> **Giải**: Xét $g(x) = 2^x - P(x) \in C^\infty(\mathbb{R})$. Giả sử $g$ có ít nhất $n+2$ nghiệm thực phân biệt. Áp dụng định lý Rolle $n+1$ lần liên tiếp, tồn tại $c \in \mathbb{R}$ sao cho $g^{(n+1)}(c) = 0$. Nhưng $P^{(n+1)}(x) \equiv 0$, nên $g^{(n+1)}(x) = (\ln 2)^{n+1} 2^x > 0$ với mọi $x \in \mathbb{R}$, mâu thuẫn.

**Ví dụ 2 (Hàm phụ từ tích phân — `bai giang ve ham so.pdf`):** Cho $f \in C[a,b]$, $a \ge 0$, $\int_a^b f(t)\,dt = 0$. Chứng minh với mọi $\alpha \in \mathbb{R}$, tồn tại $c \in (a,b)$ sao cho $\int_a^c f(t)\,dt = \alpha f(c)$ (khi $\alpha \neq 0$).
> **Giải**: Đặt $F(x) = \int_a^x f(t)\,dt$, suy ra $F(a) = F(b) = 0$ và $F'(x) = f(x)$. Xét $h(x) = e^{-x/\alpha} F(x)$. Ta có $h(a) = h(b) = 0$. Theo Rolle, $\exists c \in (a,b)$ sao cho $h'(c) = e^{-c/\alpha}\left(f(c) - \frac{1}{\alpha} F(c)\right) = 0 \implies \int_a^c f(t)\,dt = \alpha f(c)$.

---

## 6. LIÊN KẾT

- **File bài tập**: [[Pattern-Ex-GT-MVT-Auxiliary]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich]]
- **Tài liệu nguồn**: [[bai giang ve ham so]], [[Tai Lieu Giai Tich]], [[olp-2026-lectures]]
- **Kỷ yếu liên quan**: [[ky-yeu-olp]] (2015, 2019, 2022)
