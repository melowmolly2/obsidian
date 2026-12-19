---
title: "[Pattern-Ex] Định Lý Giá Trị Trung Bình & Hàm Phụ - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern-Ex] Định lý giá trị trung bình và hàm phụ"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-MVT-Auxiliary]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
priority: core
study_status: todo
---

# 🎯 ĐỊNH LÝ GIÁ TRỊ TRUNG BÌNH & HÀM PHỤ - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Tự thử dựng hàm phụ trong 5–10 phút trước khi xem gợi ý → Đối chiếu lời giải → Ghi lại các mẫu hàm phụ hay quên vào bảng sai lầm.
> **Mục tiêu**: Nhìn biểu thức cần chứng minh tại $c$ và đọc ra hàm phụ $g(x)$ trong dưới 2 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | GT 2026 Tuần 2 (Bài 4) | $f$ khả vi cấp 2 trên $[0, 2]$, $f(0)=2024, f(1)=2025, f(2)=2026 \implies \exists c \in (0, 2): f''(c)=0$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf#page=1\|Giải tích tuần 2 (Đạo hàm).pdf]] | 1 | ⭐⭐ | | | Lagrange 2 lần / hàm phụ tuyến tính |
| 2 | GT 2026 Tuần 2 (Bài 3) | $f:[-\frac{\pi}{2}, \frac{\pi}{2}] \to [-1, 1]$ khả vi, $f' \ge 0 \implies \exists x_0: (f(x_0))^2+(f'(x_0))^2 \le 1$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf#page=1\|Giải tích tuần 2 (Đạo hàm).pdf]] | 1 | ⭐⭐⭐ | | | Dựng $g(x) = \arcsin f(x)$ |
| 3 | GT 2026 Tuần 3 (Bài 4) | $f \in C[0, a]$, khả vi trên $(0, a)$, $f(a)=0 \implies \exists c \in (0,a): f'(c)=f(c)(2025-\frac{1}{c})$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf#page=1\|Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]] | 1 | ⭐⭐ | | | Hàm phụ $g(x) = x e^{-2025x} f(x)$ |
| 4 | GT 2026 Tuần 3 (Bài 3) | $\ln\frac{f(b)+f'(b)+\dots+f^{(n)}(b)}{f(a)+f'(a)+\dots+f^{(n)}(a)} = b-a \implies \exists c \in (a, b): f^{(n+1)}(c)=f(c)$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf#page=1\|Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]] | 1 | ⭐⭐⭐ | | | Telescoping $e^{-x}\sum_{k=0}^n f^{(k)}(x)$ |
| 5 | GT 2026 Tuần 4 (Bài 2) | $f \in C[a, b]$, $\int_a^b f(x)\,dx = 0 \implies \exists c \in (a,b): \int_a^c f(x)\,dx = f(c)$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=1\|Giải tích tuần 4 (Tích phân).pdf]] | 1 | ⭐⭐ | | | $g(x) = e^{-x} \int_a^x f(t)\,dt$ |
| 6 | GT 2026 Tuần 6 (Bài 5) | Số nghiệm thực tối đa của $P(x) = 2^x$ ($\deg P = 2025$) & xây dựng đa thức đạt max | [[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1\|Giải tích tuần 6.pdf]] | 1 | ⭐⭐⭐ | | | Rolle lặp 2026 lần + nội suy Lagrange |
| 7 | OLP 2023 GT A.5 | $f \in C[0, 1]$, khả vi trên $(0, 1)$, $f(0)=0$: xét tồn tại $d \in (0, 1)$ để $\|f'(d)\| \le (f(d))^2$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=16\|OTSV2023_Ky_yeu.pdf]] | 16 | ⭐⭐⭐⭐ | | | Phản chứng qua $\left(-\frac{1}{f}\right)'$ |
| 8 | OLP 2022 GT B.3 | $f \in C^2(\mathbb{R})$, $\lim_{x\to+\infty} f(x)=0$, $f''$ bị chặn trên $\mathbb{R} \implies \lim_{x\to+\infty} f'(x)=0$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=26\|OTSV2022_Ky_yeu.pdf]] | 26 | ⭐⭐⭐ | | | Bất đẳng thức Landau nửa trục |
| 9 | OLP 2023 GT B.5 | Hàm $f(x)=\frac{x}{\sqrt{x-1}}$ trên $(1, +\infty)$: chứng tỏ $f'(x)=0$ có nghiệm & tính diện tích | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=17\|OTSV2023_Ky_yeu.pdf]] | 17 | ⭐⭐ | | | Cực trị Fermat / Rolle mở rộng |
| 11 | Putnam / Kaczor–Nowak | Hàm phụ mũ $e^{\alpha x} f(x)$ chứng minh nghiệm của $f'(c) + \alpha f(c) = 0$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Kaczor–Nowak | Định lý giá trị trung bình Cauchy dạng phân thức & nghiệm $f'(c) = \frac{f(c)}{c}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | IMC 2016 / Putnam | Điều kiện $\int_0^1 f(x)\,dx = 0$ dẫn đến nghiệm $c f'(c) + k f(c) = 0$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Putnam 2002 / Berkeley | Định lý Darboux (Tính chất giá trị trung gian của đạo hàm) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC | Tồn tại điểm thỏa $f'(c) = \frac{f(c) - f(a)}{b - c}$ (Tích phân từng phần ngược) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Vở OLP 2026 (P2-C2) | Hàm phụ kết hợp Gudermannian: $f'(c) + \frac{1-c}{c(2-c)}\cosh(f(c)) = 0$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 17 | Vở OLP 2026 (P2-C6b) | Hàm phụ lượng giác: $f'(c) + 2\tan f(c) = 0$ trên $(0, 1)$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 18 | Vở OLP 2026 (P3-C10) | Rolle cho tích phân với thừa số lũy thừa: $2c f(c) = \int_{2026}^c f(x)\,dx$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 19 | Vở OLP 2026 (P4-C9) | Kết hợp tích phân từng phần và Rolle: $c f(c) + 2026\int_0^c f(x)\,dx = 0$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. ĐỀ BÀI ĐẦY ĐỦ & GỢI Ý GIẢI CHI TIẾT

### Bài 1 (GT 2026 Tuần 2 — Bài 4)
**Đề bài**: Cho hàm số $f$ có đạo hàm cấp 2 trên $[0, 2]$ thỏa mãn $f(0) = 2024$, $f(1) = 2025$, $f(2) = 2026$. Chứng minh rằng tồn tại $c \in (0, 2)$ sao cho $f''(c) = 0$.

> [!hint]- Hướng dẫn
> 1. Xét hàm phụ $g(x) = f(x) - (x + 2024)$ trên $[0, 2]$.
> 2. Dễ thấy $g(0) = g(1) = g(2) = 0$.
> 3. Áp dụng Định lý Rolle cho $g$ trên $[0, 1]$ và $[1, 2]$, tồn tại $c_1 \in (0, 1)$ và $c_2 \in (1, 2)$ sao cho $g'(c_1) = g'(c_2) = 0$.
> 4. Áp dụng Định lý Rolle cho $g'$ trên $[c_1, c_2]$, tồn tại $c \in (c_1, c_2) \subset (0, 2)$ sao cho $g''(c) = 0 \implies f''(c) = 0$.

---

### Bài 2 (GT 2026 Tuần 2 — Bài 3)
**Đề bài**: Cho $f : \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \to [-1, 1]$ là một hàm khả vi có đạo hàm liên tục và không âm. Chứng minh rằng tồn tại $x_0 \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ sao cho:
$$ \big(f(x_0)\big)^2 + \big(f'(x_0)\big)^2 \le 1. $$

> [!hint]- Hướng dẫn
> 1. **Xét trường hợp biên trước**: Nếu tồn tại $x_0 \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ sao cho $|f(x_0)| = 1$, thì vì $-1 \le f(x) \le 1$, $x_0$ là điểm cực trị địa phương của $f$, nên $f'(x_0) = 0 \implies (f(x_0))^2 + (f'(x_0))^2 = 1 \le 1$.
> 2. **Trường hợp $|f(x)| < 1$ với mọi $x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$**:
>    - Hàm $g(x) = \arcsin(f(x))$ liên tục trên $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ và khả vi trên $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ với $g'(x) = \frac{f'(x)}{\sqrt{1 - f^2(x)}}$.
>    - Áp dụng **Định lý Lagrange** cho $g$ trên $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$: tồn tại $x_0 \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ sao cho:
>      $$ \frac{f'(x_0)}{\sqrt{1 - f^2(x_0)}} = \frac{\arcsin f(\pi/2) - \arcsin f(-\pi/2)}{\pi} \le \frac{\frac{\pi}{2} - \left(-\frac{\pi}{2}\right)}{\pi} = 1. $$
>    - Vì $f'(x_0) \ge 0$, bình phương hai vế thu ngay $(f'(x_0))^2 \le 1 - f^2(x_0) \iff (f(x_0))^2 + (f'(x_0))^2 \le 1$.

---

### Bài 3 (GT 2026 Tuần 3 — Bài 4)
**Đề bài**: Cho hàm số $f(x)$ liên tục trên $[0, a]$, khả vi trên $(0, a)$ ($a > 0$) và có $f(a) = 0$. Chứng minh rằng tồn tại $c \in (0, a)$ sao cho:
$$ f'(c) = f(c)\left(2025 - \frac{1}{c}\right). $$

> [!hint]- Hướng dẫn
> 1. Viết lại phương trình cần tìm: $f'(c) + \left(\frac{1}{c} - 2025\right) f(c) = 0$, nhân tử tích phân tương ứng là $\exp\left(\int \left(\frac{1}{x} - 2025\right)dx\right) = x e^{-2025x}$.
> 2. Dựng hàm phụ $g(x) = x e^{-2025x} f(x)$ trên $[0, a]$.
> 3. Kiểm tra điều kiện Rolle: $g \in C[0, a]$, khả vi trên $(0, a)$, $g(0) = 0$ và $g(a) = a e^{-2025a} f(a) = 0$.
> 4. Theo Định lý Rolle, tồn tại $c \in (0, a)$ sao cho $g'(c) = e^{-2025c}\big[(1 - 2025c)f(c) + c f'(c)\big] = 0 \implies f'(c) = f(c)\left(2025 - \frac{1}{c}\right)$.

---

### Bài 4 (GT 2026 Tuần 3 — Bài 3)
**Đề bài**: Cho $f$ là một hàm thực khả vi đến cấp $n + 1$ trên $\mathbb{R}$. Chứng minh rằng với mọi số thực $a, b$ mà $a < b$ và thỏa mãn:
$$ \ln\left(\frac{f(b) + f'(b) + \dots + f^{(n)}(b)}{f(a) + f'(a) + \dots + f^{(n)}(a)}\right) = b - a, $$
luôn tồn tại $c \in (a, b)$ sao cho $f^{(n+1)}(c) = f(c)$.

> [!hint]- Hướng dẫn
> 1. Đặt $S(x) = \sum_{k=0}^n f^{(k)}(x)$. Giả thiết viết lại thành $\frac{S(b)}{S(a)} = e^{b - a} \iff e^{-b} S(b) = e^{-a} S(a)$ (với $S(a) \ne 0$).
> 2. Xét hàm phụ $g(x) = e^{-x} S(x) = e^{-x} \sum_{k=0}^n f^{(k)}(x)$ trên $[a, b]$.
> 3. Ta có $g(a) = g(b)$ và $g$ khả vi trên $[a, b]$ với đạo hàm rút gọn lồng nhau (telescoping):
>    $$ g'(x) = e^{-x}\big(S'(x) - S(x)\big) = e^{-x}\big(f^{(n+1)}(x) - f(x)\big). $$
> 4. Theo Định lý Rolle, tồn tại $c \in (a, b)$ sao cho $g'(c) = 0 \implies f^{(n+1)}(c) = f(c)$.

---

### Bài 5 (GT 2026 Tuần 4 — Bài 2)
**Đề bài**: Cho $f$ là một hàm liên tục trên $[a, b]$ và $\int_a^b f(x)\,dx = 0$. Chứng minh rằng tồn tại $c \in (a, b)$ sao cho:
$$ \int_a^c f(x)\,dx = f(c). $$

> [!hint]- Hướng dẫn
> 1. Đặt $F(x) = \int_a^x f(t)\,dt$. Vì $f \in C[a, b]$ nên $F \in C^1[a, b]$ với $F'(x) = f(x)$, đồng thời $F(a) = 0$ và $F(b) = \int_a^b f(x)\,dx = 0$.
> 2. Xét hàm phụ $g(x) = e^{-x} F(x)$ trên $[a, b]$. Ta có $g(a) = g(b) = 0$.
> 3. Theo Định lý Rolle, tồn tại $c \in (a, b)$ sao cho $g'(c) = e^{-c}(F'(c) - F(c)) = 0 \implies f(c) = \int_a^c f(x)\,dx$.

---

### Bài 6 (GT 2026 Tuần 6 — Bài 5)
**Đề bài**: Cho $P(x)$ là đa thức hệ số thực có bậc $2025$. Hỏi phương trình $P(x) = 2^x$ có nhiều nhất bao nhiêu nghiệm thực phân biệt? Tìm một đa thức $P(x)$ bậc $2025$ mà phương trình $P(x) = 2^x$ có số nghiệm nhiều nhất đó.

> [!hint]- Hướng dẫn
> 1. **Chặn trên**: Xét $h(x) = P(x) - 2^x$. Ta có $h^{(2026)}(x) = -(\ln 2)^{2026} 2^x < 0$ với mọi $x \in \mathbb{R}$ (vô nghiệm).
>    - Theo nguyên lý Rolle lặp $2026$ lần, phương trình $h(x) = 0$ có **tối đa $2026$ nghiệm thực phân biệt**.
> 2. **Xây dựng đa thức $P(x)$ đạt đúng $2026$ nghiệm**:
>    - Chọn $2026$ điểm phân biệt bất kỳ $x_1 < x_2 < \dots < x_{2026}$ (chẳng hạn $x_k = k$ với $k = 1, 2, \dots, 2026$).
>    - Dựng đa thức nội suy Lagrange $P(x)$ bậc $\le 2025$ đi qua $(x_k, 2^{x_k})$ với mọi $k = 1, \dots, 2026$.
>    - Kiểm tra đúng bậc $2025$: Nếu $\deg P \le 2024$, thì $h^{(2025)}(x) = -(\ln 2)^{2025} 2^x < 0$ vô nghiệm $\implies h$ chỉ có tối đa $2025$ nghiệm, mâu thuẫn vì $h$ đã có $2026$ nghiệm! Do đó chắc chắn $\deg P = 2025$.

---

### Bài 7 (OLP 2023 GT A.5)
**Đề bài**: Cho hàm số $f : [0, 1] \to \mathbb{R}$ liên tục trên $[0, 1]$, khả vi trên $(0, 1)$ và thỏa mãn $f(0) = 0$.
- **(a)** Có nhất thiết tồn tại $d \in (0, 1)$ sao cho $|f'(d)| \le (f(d))^2$ hay không? Hãy chứng minh hoặc đưa ra phản ví dụ.
- **(b)** Chứng minh rằng nếu $|f'(x)| \le (f(x))^2$ với mọi $x \in (0, 1)$ thì $f \equiv 0$ trên $[0, 1]$.

> [!hint]- Hướng dẫn
> 1. **(a) Không nhất thiết tồn tại**: Xét $f(x) = x$ trên $[0, 1]$. Ta có $f \in C[0, 1]$, $f(0) = 0$ và $|f'(x)| = 1 > x^2 = (f(x))^2$ với mọi $x \in (0, 1)$.
> 2. **(b) Phản chứng**: Giả sử tồn tại $x_0 \in (0, 1)$ sao cho $f(x_0) \ne 0$. Đặt $x_1 = \sup \{x \in [0, x_0] : f(x) = 0\}$. Do $f$ liên tục và $f(0) = 0$, ta có $0 \le x_1 < x_0$, $f(x_1) = 0$ và $f(x) \ne 0$ với mọi $x \in (x_1, x_0]$.
>    - Khi đó $\left|\left(-\frac{1}{f(t)}\right)'\right| = \frac{|f'(t)|}{(f(t))^2} \le 1$ với mọi $t \in (x_1, x_0]$.
>    - Lấy tích phân (hoặc áp dụng Lagrange) trên $[x, x_0] \subset (x_1, x_0]$:
>      $$ \left|\frac{1}{f(x)} - \frac{1}{f(x_0)}\right| \le x_0 - x \le 1 \implies \frac{1}{|f(x)|} \le \frac{1}{|f(x_0)|} + 1. $$
>    - Cho $x \to x_1^+$, vì $f(x) \to f(x_1) = 0$ nên vế trái tiến tới $+\infty$, mâu thuẫn với vế phải hữu hạn! Xem chi tiết tại [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=16|OTSV2023_Ky_yeu.pdf]].

---

### Bài 8 (OLP 2022 GT B.3)
**Đề bài**: Cho $f : \mathbb{R} \to \mathbb{R}$ là một hàm số thuộc lớp $C^2(\mathbb{R})$ và có $\lim_{x \to +\infty} f(x) = 0$.
- **(a)** Chứng minh rằng tồn tại một dãy số $(x_n)_{n=1}^\infty$ dần ra $+\infty$ sao cho $\lim_{n \to +\infty} f'(x_n) = 0$.
- **(b)** Chứng minh rằng nếu $f''$ bị chặn trên $\mathbb{R}$ thì $\lim_{x \to +\infty} f'(x) = 0$.

> [!hint]- Hướng dẫn
> 1. **(a)**: Với mỗi $n \ge 1$, áp dụng Định lý Lagrange cho $f$ trên $[n, n+1]$: tồn tại $x_n \in (n, n+1)$ sao cho $f'(x_n) = f(n+1) - f(n)$. Khi $n \to +\infty$, $x_n \to +\infty$ và $f'(x_n) \to 0 - 0 = 0$.
> 2. **(b)**: Giả sử $|f''(x)| \le M$ với mọi $x \in \mathbb{R}$. Với mỗi $x \in \mathbb{R}$ và $h > 0$, khai triển Taylor cấp 2:
>    $$ f(x + h) = f(x) + h f'(x) + \frac{h^2}{2} f''(\xi) \implies |f'(x)| \le \frac{|f(x + h) - f(x)|}{h} + \frac{M h}{2}. $$
>    - Lấy $\limsup_{x \to +\infty}$ hai vế với $h > 0$ cố định: vì $\lim_{x \to +\infty} f(x) = 0$ nên $\limsup_{x \to +\infty} |f'(x)| \le \frac{M h}{2}$.
>    - Cho $h \to 0^+$ thu ngay $\lim_{x \to +\infty} f'(x) = 0$.

---

### Bài 9 (OLP 2023 GT B.5)
**Đề bài**: Xét hàm số $f(x) = \frac{x}{\sqrt{x - 1}}$ trên $(1, +\infty)$.
- **(a)** Chứng tỏ rằng phương trình $f'(x) = 0$ có nghiệm trên $(1, +\infty)$.
- **(b)** Tìm công thức tính $f'(x)$ theo $x$.
- **(c)** Tính diện tích phần mặt phẳng giới hạn bởi đồ thị $y = f'(x)$, trục hoành và đường thẳng $x = 4$ (với $x \in [2, 4]$).

> [!hint]- Hướng dẫn
> 1. **(a)**: Viết $f(x) = \frac{(x - 1) + 1}{\sqrt{x - 1}} = \sqrt{x - 1} + \frac{1}{\sqrt{x - 1}} \ge 2$ theo AM–GM, dấu bằng tại $x = 2 \in (1, +\infty)$. Theo Định lý Fermat, $f$ đạt cực tiểu nội điểm tại $x = 2$ nên $f'(2) = 0$.
> 2. **(b)**: Tính trực tiếp: $f'(x) = \frac{1}{2\sqrt{x-1}} - \frac{1}{2(x-1)^{3/2}} = \frac{x - 2}{2(x - 1)^{3/2}}$.
> 3. **(c)**: Trên $[2, 4]$ ta có $f'(x) \ge 0$, nên diện tích cần tìm là $\int_2^4 f'(x)\,dx = f(4) - f(2) = \frac{4}{\sqrt{3}} - 2$.

---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, KACZOR–NOWAK & BERKELEY)

### Bài 11 (⭐⭐⭐ — Putnam / Kaczor–Nowak): Hàm phụ mũ $e^{\alpha x} f(x)$ chứng minh nghiệm của $f'(c) + \alpha f(c) = 0$
**Đề bài**: Cho $f \in C^1[a, b]$ thỏa mãn $f(a) = f(b) = 0$. Chứng minh rằng với mọi hằng số thực $\alpha \in \mathbb{R}$, tồn tại $c \in (a, b)$ sao cho $f'(c) + \alpha f(c) = 0$. Tổng quát: nếu $g \in C[a, b]$ thì tồn tại $c \in (a, b)$ sao cho $f'(c) + g(c)f(c) = 0$.

> [!hint]- Hướng dẫn
> 1. Với $\alpha$ hằng số: xét hàm phụ $h(x) = e^{\alpha x} f(x)$. Ta có $h(a) = h(b) = 0$. Theo Định lý Rolle, tồn tại $c \in (a, b)$ sao cho $h'(c) = e^{\alpha c}(f'(c) + \alpha f(c)) = 0 \implies f'(c) + \alpha f(c) = 0$.
> 2. Tổng quát với $g \in C[a, b]$: gọi $G(x) = \int_a^x g(t)\,dt$ là một nguyên hàm của $g$, xét $h(x) = e^{G(x)} f(x)$ và áp dụng Rolle tương tự.

### Bài 12 (⭐⭐⭐ — Kaczor–Nowak): Định lý giá trị trung bình Cauchy dạng phân thức & nghiệm $f'(c) = \frac{f(c)}{c}$
**Đề bài**: Cho $f \in C[0, 1]$ khả vi trên $(0, 1)$ thỏa $f(0) = 0$ và $f(1) = 1$. Chứng minh tồn tại hai điểm phân biệt $c_1, c_2 \in (0, 1)$ sao cho $\frac{1}{f'(c_1)} + \frac{1}{f'(c_2)} = 2$ (giả sử $f'(x) \ne 0$ trên $(0, 1)$).

> [!hint]- Hướng dẫn
> 1. Vì $f$ liên tục trên $[0, 1]$ với $f(0) = 0, f(1) = 1$, theo Định lý giá trị trung gian tồn tại $a \in (0, 1)$ sao cho $f(a) = \frac{1}{2}$.
> 2. Áp dụng Định lý Lagrange trên $[0, a]$ và $[a, 1]$: tồn tại $c_1 \in (0, a)$ và $c_2 \in (a, 1)$ sao cho
> $$f'(c_1) = \frac{f(a) - f(0)}{a - 0} = \frac{1}{2a}, \qquad f'(c_2) = \frac{f(1) - f(a)}{1 - a} = \frac{1}{2(1 - a)}.$$
> 3. Lấy nghịch đảo và cộng lại: $\frac{1}{f'(c_1)} + \frac{1}{f'(c_2)} = 2a + 2(1 - a) = 2$.

### Bài 13 (⭐⭐⭐⭐ — IMC 2016 / Putnam): Điều kiện $\int_0^1 f(x)\,dx = 0$ dẫn đến nghiệm $c f'(c) + k f(c) = 0$
**Đề bài**: Cho $f \in C^1[0, 1]$ thỏa mãn $f(0) = 0$ và $\int_0^1 f(x)\,dx = 0$. Chứng minh tồn tại $c \in (0, 1)$ sao cho $f'(c) = 0$ (hoặc nếu $f(1)=0$ và $\int_0^1 f = 0$, chứng minh tồn tại $c \in (0, 1)$ thỏa $f'(c) = \alpha f(c)$ với mọi $\alpha$, hoặc tồn tại $c$ thỏa $c f'(c) + f(c) = 0$).

> [!hint]- Hướng dẫn
> 1. Xét bài toán kinh điển: cho $f \in C^1[0, 1]$ với $\int_0^1 f(x)\,dx = 0$, chứng minh tồn tại $c \in (0, 1)$ sao cho $f'(c) = f(c)$ khi $f(0) = 0$? Không cần $f(0)=0$ nếu xét tích phân: đặt $F(x) = \int_0^x f(t)\,dt$.
> 2. Ta có $F(0) = 0$ và $F(1) = \int_0^1 f(t)\,dt = 0$. Nếu $f(0) = 0$, xét $h(x) = x f(x)$: chưa đủ, ta xét hàm phụ $G(x) = e^{-x} F(x)$ cho $F'(c) = F(c)$.
> 3. Với bài toán $c f'(c) + f(c) = 0$ khi $f(0) = 0, \int_0^1 f = 0$: vì $F(0) = F(1) = 0$, theo Rolle có $x_1 \in (0, 1)$ sao cho $f(x_1) = F'(x_1) = 0$. Áp dụng Rolle cho $h(x) = x f(x)$ trên $[0, x_1]$ (vì $h(0) = h(x_1) = 0$) suy ra tồn tại $c \in (0, x_1)$ sao cho $h'(c) = c f'(c) + f(c) = 0$!

### Bài 14 (⭐⭐⭐⭐ — Putnam 2002 / Berkeley): Định lý Darboux (Tính chất giá trị trung gian của đạo hàm)
**Đề bài**: Cho $f$ khả vi trên $[a, b]$ (không giả thiết $f'$ liên tục!) với $f'(a) < \gamma < f'(b)$. Chứng minh tồn tại $c \in (a, b)$ sao cho $f'(c) = \gamma$.

> [!hint]- Hướng dẫn
> 1. Đặt hàm phụ $g(x) = f(x) - \gamma x$. Khi đó $g$ liên tục trên $[a, b]$, khả vi với $g'(a) < 0$ và $g'(b) > 0$.
> 2. Do $g$ liên tục trên đoạn compact $[a, b]$, $g$ đạt giá trị nhỏ nhất tại một điểm $c \in [a, b]$.
> 3. Vì $g'(a) < 0$, tồn tại $x > a$ gần $a$ có $g(x) < g(a) \implies c \ne a$. Tương tự, vì $g'(b) > 0$, tồn tại $x < b$ gần $b$ có $g(x) < g(b) \implies c \ne b$.
> 4. Vậy $c \in (a, b)$ là cực tiểu trong, theo định lý Fermat $g'(c) = 0 \implies f'(c) = \gamma$.

### Bài 15 (⭐⭐⭐⭐ — IMC): Tồn tại điểm thỏa $f'(c) = \frac{f(c) - f(a)}{b - c}$ (Tích phân từng phần ngược)
**Đề bài**: Cho $f \in C^1[a, b]$ thỏa mãn $f(a) = f(b) = 0$? Không — tổng quát với mọi $f \in C^1[a, b]$, chứng minh tồn tại $c \in (a, b)$ sao cho $f'(c)(b - c) = f(c) - f(a)$ (hay $(b - c)f'(c) - f(c) + f(a) = 0$).

> [!hint]- Hướng dẫn
> 1. Chuyển vế cần tìm $c$ thỏa $(b - c)f'(c) - (f(c) - f(a)) = 0$.
> 2. Nhận thấy vế trái chính là đạo hàm của hàm phụ $h(x) = (b - x)(f(x) - f(a))$! Thật vậy:
> $$h'(x) = -(f(x) - f(a)) + (b - x)f'(x).$$
> 3. Kiểm tra hai đầu mút: $h(a) = (b - a)(f(a) - f(a)) = 0$ và $h(b) = (b - b)(f(b) - f(a)) = 0$.
> 4. Theo Định lý Rolle, tồn tại $c \in (a, b)$ sao cho $h'(c) = 0$, tức $(b - c)f'(c) = f(c) - f(a)$.


### Bài 16 (⭐⭐⭐⭐ — Vở OLP 2026 (P2-C2)): Hàm phụ kết hợp Gudermannian: $f'(c) + \frac{1-c}{c(2-c)}\cosh(f(c)) = 0$
**Đề bài**: Cho $f$ liên tục trên $[0, 2]$, khả vi trên $(0, 2)$. Chứng minh rằng tồn tại $c \in (0, 2)$ sao cho $f'(c) + \dfrac{1 - c}{c(2 - c)}\cosh\bigl(f(c)\bigr) = 0$.

> [!hint]- Hướng dẫn
> 1. Tách biến phương trình vi phân liên kết: $\frac{f'(x)}{\cosh f(x)} + \frac{1-x}{x(2-x)} = 0$.
> 2. Nguyên hàm của $\frac{1}{\cosh u}$ là $2\arctan(e^u)$, còn nguyên hàm của $\frac{1-x}{x(2-x)}$ là $\frac{1}{2}\ln\bigl(x(2-x)\bigr)$.
> 3. Xây dựng hàm phụ $g(x) = \sqrt{x(2-x)}\,\exp\!\bigl(2\arctan(e^{f(x)})\bigr)$ trên $[0, 2]$. Ta có $g(0) = g(2) = 0$, $g$ liên tục trên $[0, 2]$ và khả vi trên $(0, 2)$.
> 4. Áp dụng định lý Rolle cho $g$ trên $[0, 2]$ thu được $c \in (0, 2)$ thỏa $g'(c) = 0$, rút gọn ra ngay đẳng thức cần chứng minh.

### Bài 17 (⭐⭐⭐ — Vở OLP 2026 (P2-C6b)): Hàm phụ lượng giác: $f'(c) + 2\tan f(c) = 0$ trên $(0, 1)$
**Đề bài**: Cho $f: [0, 1] \to [-1, 1]$ có đạo hàm trên $[0, 1]$ và $f(0) = f(1) = 0$. Chứng minh phương trình $f'(x) + 2\tan f(x) = 0$ có ít nhất một nghiệm thuộc $(0, 1)$.

> [!hint]- Hướng dẫn
> 1. Vì $|f(x)| \le 1 < \frac{\pi}{2}$ nên $\cos f(x) > 0$ trên $[0, 1]$. Phương trình tương đương $f'(x)\cos f(x) + 2\sin f(x) = 0$.
> 2. Nhân với thừa số tích phân $e^{2x}$ và xét hàm phụ $g(x) = e^{2x}\sin f(x)$.
> 3. Ta có $g(0) = g(1) = 0$; theo định lý Rolle tồn tại $c \in (0, 1)$ sao cho $g'(c) = e^{2c}\cos f(c)\bigl(f'(c) + 2\tan f(c)\bigr) = 0 \implies f'(c) + 2\tan f(c) = 0$.

### Bài 18 (⭐⭐⭐ — Vở OLP 2026 (P3-C10)): Rolle cho tích phân với thừa số lũy thừa: $2c f(c) = \int_{2026}^c f(x)\,dx$
**Đề bài**: Cho $f$ liên tục trên $[2026, 2028]$ thỏa mãn $\int_{2026}^{2028} f(x)\,dx = 0$. Chứng minh tồn tại $c \in (2026, 2028)$ sao cho $2c f(c) = \int_{2026}^c f(x)\,dx$.

> [!hint]- Hướng dẫn
> 1. Đặt $F(x) = \int_{2026}^x f(t)\,dt$; khi đó $F(2026) = F(2028) = 0$ và $F'(x) = f(x)$.
> 2. Phương trình viết lại thành $2x F'(x) - F(x) = 0$, gợi ý thừa số tích phân $x^{-1/2}$.
> 3. Xét $g(x) = \frac{F(x)}{\sqrt{x}}$ trên $[2026, 2028]$. Do $g(2026) = g(2028) = 0$, theo Rolle tồn tại $c \in (2026, 2028)$ để $g'(c) = \frac{2c F'(c) - F(c)}{2c\sqrt{c}} = 0$.

### Bài 19 (⭐⭐⭐ — Vở OLP 2026 (P4-C9)): Kết hợp tích phân từng phần và Rolle: $c f(c) + 2026\int_0^c f(x)\,dx = 0$
**Đề bài**: Cho $f \in C[0, 1]$ thỏa mãn $\int_0^1 f(x)\,dx = \int_0^1 x f(x)\,dx$. Chứng minh tồn tại $c \in (0, 1)$ sao cho $c f(c) + 2026\int_0^c f(x)\,dx = 0$.

> [!hint]- Hướng dẫn
> 1. Đặt $F(x) = \int_0^x f(t)\,dt$. Tích phân từng phần: $\int_0^1 x f(x)\,dx = F(1) - \int_0^1 F(x)\,dx$.
> 2. Từ giả thiết $F(1) = \int_0^1 x f(x)\,dx$ suy ra $\int_0^1 F(x)\,dx = 0$. Do $F$ liên tục nên tồn tại $d \in (0, 1)$ sao cho $F(d) = 0$.
> 3. Xét hàm phụ $g(x) = x^{2026} F(x)$ trên $[0, d]$: $g(0) = g(d) = 0$. Áp dụng Rolle cho $g$ trên $[0, d]$ thu được $c \in (0, d) \subset (0, 1)$ thỏa $c f(c) + 2026 F(c) = 0$.

## 3. BẢNG PHÂN TÍCH SAI LẦM

| STT | Lỗi sai thường gặp | Nguyên nhân gốc rễ | Cách khắc phục |
|---|---|---|---|
| 1 | Áp dụng Rolle trên $[a, b]$ khi chỉ biết $f$ khả vi trên $(a, b)$ mà quên kiểm tra liên tục tại mút $a, b$ | Bỏ sót giả thiết liên tục trên đoạn đóng $[a, b]$ | Luôn nêu rõ: "$g$ liên tục trên $[a, b]$ và khả vi trên $(a, b)$" |
| 2 | Ở Bài 2 lấy $\arcsin(f(x))$ trên $[-\frac{\pi}{2}, \frac{\pi}{2}]$ mà quên hàm $\arcsin u$ không khả vi tại $u = \pm 1$ | Chưa tách trường hợp $\vert f(x_0)\vert = 1$ tại điểm trong | Tách riêng trường hợp $\exists x_0 \in (-\frac{\pi}{2}, \frac{\pi}{2}): \vert f(x_0)\vert = 1$ bằng Định lý Fermat trước |
| 3 | Nhầm chiều chặn số nghiệm của Rolle: $f^{(k)}$ có $r$ nghiệm $\implies f$ có $r - k$ nghiệm | Đảo ngược chiều bất đẳng thức của Rolle | Nhớ quy tắc: đạo hàm làm **giảm** tối đa 1 nghiệm mỗi lần ($Z(f) \le Z(f^{(k)}) + k$) |

---

## 4. TIẾN ĐỘ LUYỆN TẬP (PROGRESS TRACKING)

- [ ] Tự dựng được toàn bộ 11 mẫu hàm phụ trong [[Pattern-GT-MVT-Auxiliary]] từ PTVP
- [ ] Giải lại hoàn chỉnh Bài 2, Bài 4, Bài 6 (khóa 2026) dưới 15 phút/bài
- [ ] Làm thuần thục bài OLP 2023 A.5 (Bài 7) và chứng minh bất đẳng thức Landau (Bài 8)
