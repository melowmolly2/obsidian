---
title: "[Pattern] Định Lý Giá Trị Trung Bình & Kỹ Thuật Hàm Phụ - Rolle, Lagrange, Cauchy, Darboux & Landau"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern] Định lý giá trị trung bình và hàm phụ"
  - "[Pattern] MVT và Hàm phụ"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-MVT-Auxiliary]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-Differential-Inequality]]"
  - "[[Pattern-GT-Integral-Limits-Moment]]"
priority: core
study_status: todo
---

# 📐 ĐỊNH LÝ GIÁ TRỊ TRUNG BÌNH & KỸ THUẬT HÀM PHỤ (MVT & AUXILIARY FUNCTIONS)

> **Mục đích**: Làm chủ bộ công cụ vi phân xuất hiện dày đặc nhất trong OLP Toán Sinh Viên Việt Nam: **Fermat, Rolle (cổ điển & mở rộng), Lagrange, Cauchy, Darboux**, nghệ thuật **dựng hàm phụ từ phương trình vi phân**, kỹ thuật **đếm nghiệm qua định lý Rolle lặp**, và **bất đẳng thức Landau** ($M_1^2 \le 2 M_0 M_2$). Đây là mảng kỹ năng cốt lõi xuyên suốt GT 2026 Tuần 2–4 và Kỷ yếu OLP 2009–2023.

---

## 1. NHẬN DẠNG (TỪ KHÓA & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: "Chứng minh tồn tại $c \in (a, b)$ sao cho...", hệ thức chứa $f(c), f'(c), f''(c)$ (ví dụ $f'(c) = \lambda f(c)$, $f'(c) = f(c)(k - \frac{1}{c})$, $\int_a^c f = f(c)$), "phương trình có tối đa $k$ nghiệm thực", đạo hàm bị chặn ($|f''| \le M_2$, $f(x) \to 0 \Rightarrow f'(x) \to 0$), không có giả thiết $f'$ liên tục nhưng cần tính chất giá trị trung gian (Darboux).
- **Dạng toán OLP thường gặp**:
  - Chứng minh tồn tại $c \in (a, b)$ thỏa đẳng thức tuyến tính/phi tuyến giữa $f(c), f'(c)$ và $c$
  - Chứng minh tồn tại $c \in (a, b)$ cho $f^{(n)}(c) = 0$ từ điều kiện nội suy hoặc tổng đạo hàm tại hai mút $a, b$
  - Chặn số nghiệm thực của phương trình siêu việt dạng $P(x) = a^x$, $\sum c_k e^{\lambda_k x} = 0$
  - Đánh giá $f'$ qua $f$ và $f''$ (Landau) hoặc chứng minh $f'(x) \to 0$ khi $x \to +\infty$
  - Kết hợp MVT với tích phân: dựng $F(x) = h(x) \int_a^x f(t)\,dt$ rồi dùng Rolle

---

## 2. CÁC ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Bộ 5 Định Lý Giá Trị Trung Bình

| Định lý | Giả thiết tối thiểu | Kết luận | Mục tiêu sử dụng |
|---|---|---|---|
| **Fermat** | $f$ đạt cực trị địa phương tại $c \in (a, b)$ và khả vi tại $c$ | $f'(c) = 0$ | Khai thác cực trị nội điểm; phản chứng cực đại dương |
| **Rolle** | $f \in C[a, b]$, khả vi trên $(a, b)$, $f(a) = f(b)$ | $\exists c \in (a, b): f'(c) = 0$ | Nền tảng cho mọi bài toán dựng hàm phụ |
| **Rolle mở rộng** | $f$ khả vi trên $(a, b)$ (có thể vô hạn), $\lim_{x \to a^+} f(x) = \lim_{x \to b^-} f(x) \in [-\infty, +\infty]$ | $\exists c \in (a, b): f'(c) = 0$ | Bài toán trên $(0, +\infty)$ hoặc khi $f$ không xác định tại mút |
| **Lagrange (MVT)** | $f \in C[a, b]$, khả vi trên $(a, b)$ | $\exists c \in (a, b): f'(c) = \frac{f(b) - f(a)}{b - a}$ | Chặn tốc độ tăng, chứng minh Lipschitz, sai phân |
| **Cauchy** | $f, g \in C[a, b]$, khả vi trên $(a, b)$, $g'(x) \ne 0$ trên $(a, b)$ | $\exists c \in (a, b): \frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)}$ | Tỷ số hai hàm, xuất hiện $c^k f'(c)$, chuẩn bị L'Hospital |
| **Darboux** | $f$ khả vi trên $[a, b]$ (**không cần $f'$ liên tục**) | $f'$ nhận mọi giá trị giữa $f'(a)$ và $f'(b)$ | Chứng minh $f'$ không có gián đoạn loại 1; tìm $c: f'(c) = \alpha$ |

### 2.2. Hệ Quả Rolle Lặp (Đếm Nghiệm)

> [!theorem] **Nguyên lý đếm nghiệm bằng Định lý Rolle**
> - Nếu $f \in C^k(I)$ có ít nhất $m$ nghiệm thực (kể cả bội) trên khoảng $I$, thì $f'$ có ít nhất $m - 1$ nghiệm, và tổng quát $f^{(k)}$ có ít nhất $m - k$ nghiệm trên $I$.
> - **Chiều đảo (chặn trên số nghiệm)**: Nếu $f^{(k)}(x) = 0$ có tối đa $r$ nghiệm trên $I$, thì $f(x) = 0$ có tối đa $r + k$ nghiệm trên $I$.

### 2.3. Bất Đẳng Thức Landau–Kolmogorov Cấp 1

> [!theorem] **Bất đẳng thức Landau**
> Cho $f \in C^2(I)$ với $M_k = \sup_{x \in I} |f^{(k)}(x)| < \infty$ ($k = 0, 2$).
> - Trên toàn trục thực $I = \mathbb{R}$:
>   $$ M_1 \le \sqrt{2 M_0 M_2} $$
> - Trên nửa trục $I = [0, +\infty)$:
>   $$ M_1 \le 2 \sqrt{M_0 M_2} $$
> - **Hệ quả giới hạn (cực hay thi OLP)**: Nếu $f \in C^2[a, +\infty)$ thỏa $\lim_{x \to +\infty} f(x) = L$ (hữu hạn) và $f''$ bị chặn trên $[a, +\infty)$, thì:
>   $$ \lim_{x \to +\infty} f'(x) = 0 $$

---

## 3. NGHỆ THUẬT DỰNG HÀM PHỤ (TỪ PTVP NGƯỢC RA HÀM PHỤ)

> [!tip] **Quy tắc vàng tìm hàm phụ cho Rolle**
> Để chứng minh tồn tại $c \in (a, b)$ sao cho $E(c, f(c), f'(c)) = 0$:
> 1. Thay $c$ bởi $x$, coi phương trình $E(x, y, y') = 0$ là một **phương trình vi phân cấp 1**.
> 2. Giải tìm tích phân tổng quát dạng $\Phi(x, y) = C$.
> 3. Chọn hàm phụ chính là $g(x) = \Phi(x, f(x))$ (hoặc nhân tử tích phân $e^{\int p(x)\,dx} f(x)$). Khi đó $g'(x) = 0 \iff E(x, f(x), f'(x)) = 0$.
> 4. Kiểm tra $g(a) = g(b)$ (hoặc dùng Rolle mở rộng / cực trị trên $[a, b]$).

### Bảng Tra Nhanh Hàm Phụ Kinh Điển

| Đẳng thức cần chứng minh tại $c$ | PTVP tương ứng | Hàm phụ $g(x)$ nên chọn |
|---|---|---|
| $f'(c) = \lambda f(c)$ | $y' - \lambda y = 0$ | $g(x) = e^{-\lambda x} f(x)$ |
| $f'(c) + p(c) f(c) = 0$ | $y' + p(x)y = 0$ | $g(x) = e^{P(x)} f(x)$ với $P'(x) = p(x)$ |
| $f'(c) = f(c)\left(k - \frac{1}{c}\right)$ | $\frac{y'}{y} = k - \frac{1}{x}$ | $g(x) = x e^{-kx} f(x)$ |
| $c f'(c) + k f(c) = 0$ | $x y' + k y = 0$ | $g(x) = x^k f(x)$ |
| $f'(c) g(c) + f(c) g'(c) = 0$ | $(fg)' = 0$ | $h(x) = f(x) g(x)$ |
| $f'(c) g(c) - f(c) g'(c) = 0$ | $(f/g)' = 0$ | $h(x) = \frac{f(x)}{g(x)}$ |
| $f(c) f'(c) = k$ | $(f^2)' = 2k$ | $g(x) = f^2(x) - 2kx$ |
| $f'(c) = 1 + f^2(c)$ | $\frac{y'}{1+y^2} = 1$ | $g(x) = \arctan f(x) - x$ |
| $\frac{f'(c)}{\sqrt{1 - f^2(c)}} = 1$ | $(\arcsin y)' = 1$ | $g(x) = \arcsin f(x) - x$ |
| $\int_a^c f(t)\,dt = \alpha f(c)$ | $F' = \frac{1}{\alpha} F$ với $F(x)=\int_a^x f$ | $g(x) = e^{-x/\alpha} \int_a^x f(t)\,dt$ |
| $f^{(n+1)}(c) = f(c)$ từ tổng $S(x) = \sum_{k=0}^n f^{(k)}(x)$ | $S' - S = f^{(n+1)} - f$ | $g(x) = e^{-x} \sum_{k=0}^n f^{(k)}(x)$ |

---

## 4. KỸ THUẬT NÂNG CAO (CHUYÊN TRỊ CÂU PHÂN LOẠI)

### 4.1. Thủ thuật hàm phụ "kẹp hai đầu" & Rolle 2 lần
- Khi đề cho giá trị tại **3 điểm** $a < m < b$ và hỏi $f''(c) = 0$ hoặc $f''(c) \ge K$:
  - **Cách 1**: Dùng Lagrange trên $[a, m]$ và $[m, b]$ ra $c_1, c_2$, rồi dùng tiếp Lagrange/Rolle trên $[c_1, c_2]$.
  - **Cách 2 (tổng quát hơn)**: Dựng đa thức nội suy $P(x)$ khớp $f$ tại $a, m, b$, xét hiệu $h(x) = f(x) - P(x)$ có 3 nghiệm $\implies$ Rolle 2 lần ra $c: f''(c) = P''(c)$.

### 4.2. Kỹ thuật phản chứng cực trị nội điểm cho BĐT đạo hàm cấp 2
- Khi gặp $f''(x) \ge f(x)$ trên $[a, b]$ với $f(a) = f(b) = 0$:
  - Giả sử $\max_{[a, b]} f = f(x_0) > 0 \implies x_0 \in (a, b) \implies f'(x_0) = 0$ và $f''(x_0) \le 0$, mâu thuẫn với $f''(x_0) \ge f(x_0) > 0$.
  - Kết luận $f(x) \le 0$ trên $[a, b]$.

### 4.3. Chứng minh nhanh Bất đẳng thức Landau (dùng trong phòng thi)
Với $x \in \mathbb{R}$ và mọi $h > 0$, khai triển Taylor bậc 2 tại $x + h$ và $x - h$:
$$ f(x + h) = f(x) + h f'(x) + \frac{h^2}{2} f''(\xi_1), \qquad f(x - h) = f(x) - h f'(x) + \frac{h^2}{2} f''(\xi_2) $$
Trừ hai vế rồi chia cho $2h$:
$$ f'(x) = \frac{f(x + h) - f(x - h)}{2h} - \frac{h}{4}\left(f''(\xi_1) - f''(\xi_2)\right) $$
Lấy trị tuyệt đối:
$$ |f'(x)| \le \frac{M_0}{h} + \frac{h M_2}{2} $$
Tối ưu theo $h = \sqrt{\frac{2 M_0}{M_2}}$ (bất đẳng thức AM-GM) thu ngay $|f'(x)| \le \sqrt{2 M_0 M_2}$.
*(Nếu chỉ trên $[0, +\infty)$, dùng công thức một phía $f(x + h) - f(x) = h f'(x) + \frac{h^2}{2} f''(\xi) \implies |f'(x)| \le \frac{2 M_0}{h} + \frac{h M_2}{2} \ge 2\sqrt{M_0 M_2}$.)*

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP

> [!warning] **Checklist tránh mất điểm oan**
> - ❌ **Quên điều kiện liên tục tại biên $[a, b]$**: Hàm phải liên tục trên đoạn đóng $[a, b]$ và khả vi trên khoảng mở $(a, b)$ mới được gọi Rolle/Lagrange/Cauchy.
> - ❌ **Nhân chia cho hàm có thể triệt tiêu**: Khi dựng $g(x) = \frac{f(x)}{h(x)}$, phải kiểm tra $h(x) \ne 0$ trên $[a, b]$ (nếu $h$ có nghiệm, tách xét nghiệm trước hoặc đổi sang dạng nhân $e^{\dots}$).
> - ❌ **Nhầm định lý Darboux với tính liên tục của $f'$**: Hàm $f(x) = x^2 \sin(1/x)$ khả vi mọi nơi nhưng $f'$ **không liên tục** tại $0$; không được mặc nhiên dùng IVT cho $f'$ mà phải dẫn rõ **Định lý Darboux**.
> - ❌ **Tối ưu Landau trên nửa trục $[0, +\infty)$ dùng $f(x-h)$**: Khi $x$ gần $0$, $x - h$ rơi ra ngoài miền xác định! Bắt buộc dùng công thức tiến $f(x + h) - f(x)$ (hệ số $2\sqrt{M_0 M_2}$).

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán (GT 2026 Tuần 3 — Bài 3)**: Cho $f \in C^{n+1}(\mathbb{R})$ và $a < b$ thỏa mãn
> $$ \ln\left(\frac{f(b) + f'(b) + \dots + f^{(n)}(b)}{f(a) + f'(a) + \dots + f^{(n)}(a)}\right) = b - a. $$
> Chứng minh rằng tồn tại $c \in (a, b)$ sao cho $f^{(n+1)}(c) = f(c)$.
>
> **Lời giải**:
> - Đặt $S(x) = f(x) + f'(x) + \dots + f^{(n)}(x)$. Từ giả thiết logarit có nghĩa và bằng $b - a$, ta có $S(a) \ne 0$, $S(b) \ne 0$ và:
>   $$ \frac{S(b)}{S(a)} = e^{b - a} \iff e^{-b} S(b) = e^{-a} S(a). $$
> - Xét hàm phụ $g(x) = e^{-x} S(x) = e^{-x}\left(f(x) + f'(x) + \dots + f^{(n)}(x)\right)$ trên $[a, b]$.
> - Vì $f \in C^{n+1}(\mathbb{R})$, nên $g$ liên tục trên $[a, b]$, khả vi trên $(a, b)$, và $g(a) = g(b)$.
> - Theo **Định lý Rolle**, tồn tại $c \in (a, b)$ sao cho $g'(c) = 0$.
> - Tính đạo hàm của $g(x)$:
>   $$ g'(x) = e^{-x}\left(S'(x) - S(x)\right) = e^{-x}\left[\left(f'(x) + \dots + f^{(n+1)}(x)\right) - \left(f(x) + \dots + f^{(n)}(x)\right)\right] = e^{-x}\left(f^{(n+1)}(x) - f(x)\right). $$
> - Vì $e^{-c} > 0$, từ $g'(c) = 0$ suy ra $f^{(n+1)}(c) - f(c) = 0$, tức là $f^{(n+1)}(c) = f(c)$. $\blacksquare$

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-MVT-Auxiliary]]
- **Khai triển Taylor & Phần dư**: [[Pattern-GT-Taylor-Remainder]]
- **Bất đẳng thức vi phân (ODE/Gronwall)**: [[Pattern-GT-Differential-Inequality]]
- **Tài liệu bài giảng gốc**: [[bai giang ve ham so]], [[Tai Lieu Giai Tich]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich]]
- **INDEX Master**: [[INDEX-Patterns]]
