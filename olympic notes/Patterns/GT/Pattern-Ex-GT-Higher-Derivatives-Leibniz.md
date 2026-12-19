---
title: "[Pattern-Ex] Đạo Hàm Cấp Cao & Công Thức Leibniz - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern-Ex] Đạo hàm cấp cao và công thức Leibniz"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Higher-Derivatives-Leibniz]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-MVT-Auxiliary]]"
priority: core
study_status: todo
---

# 🎯 ĐẠO HÀM CẤP CAO & CÔNG THỨC LEIBNIZ - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Phân loại nhanh trước khi đặt bút: (1) Lập PTVP chứa đa thức bậc $\le 2$ rồi dùng Leibniz, (2) Dùng định nghĩa giới hạn tại $0$ cho hàm dao động, hay (3) Nối với hệ số chuỗi Maclaurin $f^{(n)}(0) = n! a_n$.
> **Mục tiêu**: Trình bày chính xác từng bước chỉ số $n, n-1, n-2$ trong 10–15 phút/bài.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | GT 2026 Tuần 3 (Bài 2) | $f(x)=\arctan x \implies (1+x^2)f^{(n)}+2(n-1)xf^{(n-1)}+(n-1)(n-2)f^{(n-2)}=0$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf#page=1\|Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]] | 1 | ⭐⭐ | | | Đạo hàm cấp $n-1$ của $(1+x^2)f'(x)=1$ |
| 2 | GT 2026 Tuần 3 (Bài 1) | $f(x)=x^{2025}\sin(1/x)$ ($x\ne 0$), $f(0)=0$, $g$ khả vi tại $0 \implies (g\circ f)'(0)=0$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf#page=1\|Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]] | 1 | ⭐⭐ | | | Dùng định nghĩa đạo hàm tại $0$ (không dùng chain rule thô) |
| 3 | GT 2026 Tuần 5 (Bài 3) | Đa thức Legendre $P_n(x)=\frac{1}{2^n n!}[(x^2-1)^n]^{(n)}$: tính $P_n(1)=1$, $P_n(-1)=(-1)^n$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf#page=1\|Giải tích tuần 5.pdf]] | 1 | ⭐⭐ | | | Leibniz cho $(x-1)^n (x+1)^n$ |
| 4 | GT 2026 Tuần 6 (Bài 1) | $f \in C^\infty(\mathbb{R})$, $\vert f^{(n)}(x)\vert \le M$, $f(1/n)=0 \implies f \equiv 0$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1\|Giải tích tuần 6.pdf]] | 1 | ⭐⭐⭐ | | | Khai triển Taylor tại $0$ + tính liên tục của $f^{(k)}$ |
| 5 | OLP 2016 GT Bảng A (Bài 3.4) | $f \in C^\infty(\mathbb{R})$, $f(0)f'(0) \ge 0$, $\lim_{x \to \infty} f(x)=0 \implies \exists (x_n)$ tăng ngặt: $f^{(n)}(x_n)=0$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2016_Ky_yeu.pdf#page=31\|OTSV2016_Ky_yeu.pdf]] | 31 | ⭐⭐⭐⭐ | | | Quy nạp Rolle mở rộng + ví dụ $f(x)=e^{-x^2}$ |
| 6 | OLP 2018 GT (Đề xuất 3.2) | Tìm hệ số $a_{27}$ của $P(x)=(1+x+\dots+x^9)^6$ bằng công thức Leibniz cho $P^{(27)}(0)$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=123\|OTSV2018_Ky_yeu.pdf]] | 123 | ⭐⭐⭐ | | | $27! a_{27} = \big[(1-x^{10})^6 (1-x)^{-6}\big]^{(27)}(0)$ |
| 7 | OLP 2017 GT (Đề xuất 5.22) | $I(x) = \int_0^x e^{-at}[t + \cos(bt)]\,dt$ ($a > 0$): tính đạo hàm cấp $n$ của $I(x)$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2017_Ky_Yeu.pdf#page=71\|OTSV2017_Ky_Yeu.pdf]] | 71 | ⭐⭐ | | | $I'(x) = e^{-ax}[x + \cos(bx)]$, lấy đạo hàm cấp $n-1$ |
| 8 | OLP 2018 GT Bảng B (Bài 2) | $f(x) = x^2\sin(1/x)$ ($x\ne 0$), $f(0)=0$: tính $f'(x), f'(0)$ và xét $f''(0)$ | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=28\|OTSV2018_Ky_yeu.pdf]] | 28 | ⭐⭐ | | | $\lim_{x \to 0} \frac{f'(x)-0}{x}$ dao động không tồn tại |
| 9 | Lý thuyết đạo hàm (`ly thuyet phan dao ham.pdf`) | Tính $y^{(n)}(0)$ với $y = \arcsin x$ và $y = e^{a\arcsin x}$ | [[olympic notes/2026/pdf_sources/ly thuyet phan dao ham.pdf#page=2\|ly thuyet phan dao ham.pdf]] | 2 | ⭐⭐⭐ | | | Lập PTVP $(1-x^2)y'' - xy' - a^2y = 0$ + Leibniz |
| 11 | Kaczor–Nowak | Công thức Rodrigues cho đa thức Legendre qua Leibniz | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam | Đạo hàm cấp $n$ của $\frac{1}{x^2 + 1}$ bằng số phức | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | IMC / Kaczor–Nowak | Hệ thức truy hồi cho $f^{(n)}(0)$ của $f(x) = \arctan x$ và $e^{x^2/2}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Putnam 1994 | Đạo hàm cấp $n$ của $x^{n-1} e^{1/x}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley | Bất đẳng thức đạo hàm cho hàm có $n$ không điểm (Rolle bậc cao) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. ĐỀ BÀI ĐẦY ĐỦ & GỢI Ý GIẢI CHI TIẾT

### Bài 1 (GT 2026 Tuần 3 — Bài 2)
**Đề bài**: Chứng minh rằng hàm số $f(x) = \arctan x$ thỏa mãn phương trình:
$$ (1 + x^2) f^{(n)}(x) + 2(n - 1)x f^{(n-1)}(x) + (n - 1)(n - 2) f^{(n-2)}(x) = 0 $$
với mọi $x \in \mathbb{R}$ và mọi số tự nhiên $n \ge 2$.

> [!hint]- Hướng dẫn
> 1. Với mọi $x \in \mathbb{R}$, ta có $f'(x) = \frac{1}{1 + x^2}$, suy ra đẳng thức bậc 1:
>    $$ (1 + x^2) f'(x) = 1. $$
> 2. Với mọi $n \ge 2$, lấy đạo hàm cấp $n - 1$ hai vế theo **công thức Leibniz** (vế phải $(1)^{(n-1)} = 0$):
>    $$ \big[(1 + x^2) f'(x)\big]^{(n-1)} = \sum_{k=0}^{n-1} \binom{n - 1}{k} (1 + x^2)^{(k)} (f')^{(n - 1 - k)}(x). $$
> 3. Vì $(1 + x^2)' = 2x$, $(1 + x^2)'' = 2$, và $(1 + x^2)^{(k)} = 0$ với mọi $k \ge 3$, tổng chỉ còn lại 3 số hạng ứng với $k = 0, 1, 2$:
>    $$ \binom{n-1}{0}(1 + x^2) f^{(n)}(x) + \binom{n-1}{1}(2x) f^{(n-1)}(x) + \binom{n-1}{2}(2) f^{(n-2)}(x) = 0. $$
> 4. Rút gọn $\binom{n-1}{1} \cdot 2 = 2(n-1)$ và $\binom{n-1}{2} \cdot 2 = (n-1)(n-2)$:
>    $$ (1 + x^2) f^{(n)}(x) + 2(n - 1)x f^{(n-1)}(x) + (n - 1)(n - 2) f^{(n-2)}(x) = 0. \quad \blacksquare $$
>    *(Lưu ý: trong bản PDF đề gốc gõ nhầm hệ số cuối là `(n-1)(n-1)` — công thức chuẩn xác là `(n-1)(n-2)` như chứng minh trên.)*
>
---

### Bài 2 (GT 2026 Tuần 3 — Bài 1)
**Đề bài**: Cho hàm số
$$ f(x) = \begin{cases} x^{2025} \sin(1/x) & \text{nếu } x \ne 0, \\ 0 & \text{nếu } x = 0 \end{cases} $$
và hàm $g(x)$ khả vi tại $x = 0$. Chứng minh rằng $g(f(x))$ có đạo hàm bằng $0$ tại $x = 0$.

> [!hint]- Hướng dẫn
> 1. Chú ý $g$ chỉ được cho khả vi **tại điểm $x = 0$**, nên không dùng quy tắc đạo hàm hàm hợp tại điểm $x \ne 0$, mà tính trực tiếp theo định nghĩa đạo hàm tại $0$:
>    $$ (g \circ f)'(0) = \lim_{x \to 0} \frac{g(f(x)) - g(f(0))}{x} = \lim_{x \to 0} \frac{g(f(x)) - g(0)}{x}. $$
> 2. Vì $g$ khả vi tại $0$, theo định nghĩa vi phân: $g(u) - g(0) = g'(0) u + u \varepsilon(u)$ với $\lim_{u \to 0} \varepsilon(u) = 0$.
> 3. Thay $u = f(x)$ (lưu ý $\lim_{x \to 0} f(x) = 0$ vì $|f(x)| \le |x|^{2025}$):
>    $$ \frac{g(f(x)) - g(0)}{x} = \big(g'(0) + \varepsilon(f(x))\big) \cdot \frac{f(x)}{x}. $$
> 4. Mà với $x \ne 0$: $\left|\frac{f(x)}{x}\right| = |x|^{2024} \left|\sin\frac{1}{x}\right| \le |x|^{2024} \xrightarrow{x \to 0} 0$, còn $g'(0) + \varepsilon(f(x)) \xrightarrow{x \to 0} g'(0)$ hữu hạn.
> 5. Vậy $(g \circ f)'(0) = g'(0) \cdot 0 = 0$.
>
---

### Bài 3 (GT 2026 Tuần 5 — Bài 3)
**Đề bài**: Xét đa thức Legendre $P_n(x) = \frac{1}{2^n n!} \frac{d^n}{dx^n}\left[(x^2 - 1)^n\right]$ ($n \in \mathbb{N}^*$). Chứng minh rằng $P_n(1) = 1$ và $P_n(-1) = (-1)^n$.

> [!hint]- Hướng dẫn
> 1. Viết $(x^2 - 1)^n = (x - 1)^n (x + 1)^n$. Áp dụng công thức Leibniz cho đạo hàm cấp $n$:
>    $$ \big[(x^2 - 1)^n\big]^{(n)} = \sum_{k=0}^n \binom{n}{k} \big[(x - 1)^n\big]^{(k)} \big[(x + 1)^n\big]^{(n-k)}. $$
> 2. Tại $x = 1$: mọi đạo hàm $\big[(x - 1)^n\big]^{(k)}\big|_{x=1}$ đều bằng $0$ trừ khi $k = n$ (khi đó bằng $n!$).
>    - Do đó chỉ còn duy nhất số hạng $k = n$:
>      $$ \big[(x^2 - 1)^n\big]^{(n)}\big|_{x=1} = \binom{n}{n} \cdot n! \cdot (1 + 1)^n = n!\, 2^n \implies P_n(1) = \frac{n!\, 2^n}{2^n n!} = 1. $$
> 3. Tương tự tại $x = -1$: chỉ còn số hạng $k = 0$:
>    $$ \big[(x^2 - 1)^n\big]^{(n)}\big|_{x=-1} = \binom{n}{0} (-1 - 1)^n \cdot n! = (-2)^n n! \implies P_n(-1) = (-1)^n. $$
>
---

### Bài 4 (GT 2026 Tuần 6 — Bài 1)
**Đề bài**: Cho hàm số $f(x)$ khả vi vô hạn trên $\mathbb{R}$ và thỏa mãn đồng thời các điều kiện sau:
- **(a)** Tồn tại hằng số $M > 0$ sao cho $|f^{(n)}(x)| \le M$ với mọi $x \in \mathbb{R}$ và mọi $n \in \mathbb{N}$.
- **(b)** $f\left(\frac{1}{n}\right) = 0$ với mọi $n \in \mathbb{N}^*$.

Chứng minh rằng $f(x) = 0$ với mọi $x \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Vì $f$ liên tục và $f(1/n) = 0 \implies f(0) = \lim_{n \to \infty} f(1/n) = 0$.
> 2. Bằng quy nạp theo $k = 1, 2, \dots$, chứng minh $f^{(k)}(0) = 0$:
>    - Giả sử $f(0) = f'(0) = \dots = f^{(k-1)}(0) = 0$. Theo Định lý Rolle lặp $k$ lần giữa các nghiệm $\frac{1}{n+k} < \dots < \frac{1}{n}$, tồn tại $c_n \in \left(\frac{1}{n+k}, \frac{1}{n}\right)$ sao cho $f^{(k)}(c_n) = 0$.
>    - Cho $n \to \infty \implies c_n \to 0$, do $f^{(k)}$ liên tục nên $f^{(k)}(0) = 0$.
> 3. Với mọi $x \in \mathbb{R}$ cố định và mọi $n \ge 1$, khai triển Taylor tại $0$ với phần dư Lagrange:
>    $$ f(x) = \sum_{k=0}^{n-1} \frac{f^{(k)}(0)}{k!} x^k + \frac{f^{(n)}(\xi_n)}{n!} x^n = \frac{f^{(n)}(\xi_n)}{n!} x^n. $$
> 4. Suy ra $|f(x)| \le \frac{M |x|^n}{n!} \xrightarrow{n \to \infty} 0 \implies f(x) = 0$ với mọi $x \in \mathbb{R}$.
>
---

### Bài 5 (OLP 2016 GT Bảng A — Bài 3.4)
**Đề bài**: Cho $f : \mathbb{R} \to \mathbb{R}$ là một hàm số khả vi vô hạn lần và thỏa mãn đồng thời hai điều kiện:
$$ f(0) f'(0) \ge 0, \qquad \lim_{x \to +\infty} f(x) = 0. $$
- **(1)** Chứng minh rằng tồn tại một dãy số $(x_n)_{n=1}^\infty$ tăng ngặt và không âm sao cho $f^{(n)}(x_n) = 0$ với mọi số nguyên dương $n$ (trong đó $f^{(n)}$ ký hiệu đạo hàm cấp $n$ của $f$).
- **(2)** Tồn tại hay không một hàm số $f$ thỏa mãn mọi yêu cầu của đề bài và không đồng nhất bằng $0$?

> [!hint]- Hướng dẫn
> 1. **(Ý 1)**: Đặt $g(x) = (f(x))^2$. Ta có $g(0) \ge 0$, $g'(0) = 2 f(0) f'(0) \ge 0$, và $\lim_{x \to +\infty} g(x) = 0$.
>    - Nếu $f \equiv 0$ trên $[0, +\infty)$ thì chọn $x_n = n$ xong ngay.
>    - Nếu $f \not\equiv 0$ trên $[0, +\infty)$: vì $g(x) \ge 0$ và $\lim_{x \to +\infty} g(x) = 0$, $g$ phải đạt giá trị lớn nhất dương tại một điểm $c > 0$ (nếu $c = 0$ và $g'(0) > 0$ thì $g(x) > g(0)$ với $x > 0$ nhỏ, vô lý; nếu $g'(0) = 0$ thì chọn $x_1 = 0$ trực tiếp).
>    - Khi $c > 0$ là cực đại địa phương của $g$, $2 f(c) f'(c) = g'(c) = 0$ với $f(c) \ne 0 \implies f'(c) = 0$. Chọn $x_1 = c > 0$.
>    - Tiếp tục quy nạp trên $[x_k, +\infty)$: vì $f^{(k)}(x_k) = 0$ và $\lim_{x \to +\infty} f^{(k)}(x) = 0$ (nếu $f^{(k)}$ không tiến về $0$ thì $f^{(k-1)}$ không bị chặn trên, lặp lại dẫn tới mâu thuẫn với $\lim_{x \to +\infty} f(x) = 0$), theo **Định lý Rolle mở rộng** trên $(x_k, +\infty)$, tồn tại $x_{k+1} > x_k$ sao cho $f^{(k+1)}(x_{k+1}) = 0$.
> 2. **(Ý 2)**: Tồn tại! Chọn ngay $f(x) = e^{-x^2}$: ta có $f(0) = 1$, $f'(0) = 0 \implies f(0)f'(0) = 0 \ge 0$, và $\lim_{x \to +\infty} e^{-x^2} = 0$.
>
---

### Bài 6 (OLP 2018 GT — Đề xuất 3.2)
**Đề bài**: Khai triển đa thức $P(x) = (1 + x + x^2 + \dots + x^9)^6 = \sum_{k=0}^{54} a_k x^k$. Tìm hệ số $a_{27}$ bằng cách áp dụng công thức Leibniz cho đạo hàm cấp cao $P^{(27)}(0)$.

> [!hint]- Hướng dẫn
> 1. Ta có $27!\, a_{27} = P^{(27)}(0)$ và viết $P(x) = u(x) v(x)$ với:
>    $$ u(x) = (1 - x^{10})^6 = 1 - 6x^{10} + 15x^{20} - 20x^{30} + \dots, \qquad v(x) = (1 - x)^{-6}. $$
> 2. Áp dụng công thức Leibniz tại $x = 0$:
>    $$ P^{(27)}(0) = \sum_{k=0}^{27} \binom{27}{k} u^{(27 - k)}(0)\, v^{(k)}(0). $$
> 3. Vì $u(x)$ chỉ có các lũy thừa bội của $10$, $u^{(27 - k)}(0) \ne 0$ chỉ khi $27 - k \in \{0, 10, 20\}$, tức $k \in \{27, 17, 7\}$:
>    - $k = 27$: $\binom{27}{27} \cdot 1 \cdot \frac{32!}{5!}$.
>    - $k = 17$: $\binom{27}{17} \cdot (-6 \cdot 10!) \cdot \frac{22!}{5!}$.
>    - $k = 7$: $\binom{27}{7} \cdot (15 \cdot 20!) \cdot \frac{12!}{5!}$.
> 4. Chia cả hai vế cho $27!$:
>    $$ a_{27} = \binom{32}{5} - 6 \binom{22}{5} + 15 \binom{12}{5} = 201376 - 6 \cdot 26334 + 15 \cdot 792 = 55252. $$
>
---

### Bài 7 (OLP 2017 GT — Đề xuất 5.22)
**Đề bài**: Cho tích phân $I(x) = \int_0^x e^{-at}[t + \cos(bt)]\,dt$ với $x > 0$ và $a > 0$.
- **(a)** Tìm giới hạn $\lim_{x \to +\infty} I(x)$.
- **(b)** Hãy tính đạo hàm cấp $n$ ($n$ nguyên dương) của $I(x)$.

> [!hint]- Hướng dẫn
> 1. **(a)**: Tích phân từng phần cho $\int_0^x t e^{-at}\,dt$ và $\int_0^x e^{-at}\cos(bt)\,dt$, rồi cho $x \to +\infty$ (với $a > 0$) thu được:
>    $$ \lim_{x \to +\infty} I(x) = \frac{1}{a^2} + \frac{a}{a^2 + b^2}. $$
> 2. **(b)**: Theo định lý cơ bản của giải tích: $I'(x) = x e^{-ax} + e^{-ax}\cos(bx)$.
>    - Với $n \ge 1$, lấy đạo hàm cấp $n - 1$ hai vế bằng công thức Leibniz:
>      - Phần 1: $\big(x e^{-ax}\big)^{(n-1)} = x (-a)^{n-1} e^{-ax} + (n - 1)(-a)^{n-2} e^{-ax}$.
>      - Phần 2: đặt $r = \sqrt{a^2 + b^2}$ và $\varphi \in (0, \pi)$ sao cho $\cos\varphi = \frac{-a}{r}$, $\sin\varphi = \frac{b}{r}$, khi đó:
>        $$ \big(e^{-ax}\cos(bx)\big)^{(n-1)} = \operatorname{Re}\Big[\big(e^{(-a + ib)x}\big)^{(n-1)}\Big] = r^{n-1} e^{-ax} \cos\big(bx + (n - 1)\varphi\big). $$
>    - Cộng hai phần thu ngay công thức đóng của $I^{(n)}(x)$.
>
---

### Bài 8 (OLP 2018 GT Bảng B — Bài 2)
**Đề bài**: Cho hàm số
$$ f(x) = \begin{cases} x^2 \sin\frac{1}{x} & \text{nếu } x \ne 0, \\ 0 & \text{nếu } x = 0. \end{cases} $$
- **(1)** Tính $f'(x)$ nếu $x \ne 0$.
- **(2)** Tính $f'(0)$.
- **(3)** Hàm $f$ có đạo hàm cấp hai tại điểm $x = 0$ hay không?

> [!hint]- Hướng dẫn
> 1. **(1)**: Với $x \ne 0$, áp dụng quy tắc đạo hàm tích và hàm hợp:
>    $$ f'(x) = 2x \sin\frac{1}{x} - \cos\frac{1}{x}. $$
> 2. **(2)**: Dùng định nghĩa đạo hàm tại $x = 0$:
>    $$ f'(0) = \lim_{x \to 0} \frac{f(x) - f(0)}{x} = \lim_{x \to 0} x \sin\frac{1}{x} = 0 \quad \left(\text{do } \left|x\sin\frac{1}{x}\right| \le |x| \to 0\right). $$
> 3. **(3)**: Xét giới hạn thương sai phân của $f'$ tại $0$:
>    $$ \frac{f'(x) - f'(0)}{x} = 2\sin\frac{1}{x} - \frac{1}{x}\cos\frac{1}{x}. $$
>    Khi $x_k = \frac{1}{2k\pi} \to 0$, biểu thức trên bằng $-2k\pi \to -\infty$. Do đó giới hạn hữu hạn không tồn tại — **không tồn tại** $f''(0)$.
>
---

### Bài 9 (Lý thuyết đạo hàm — Đạo hàm cấp $n$ tại $0$ của $\arcsin x$ và $e^{a\arcsin x}$)
**Đề bài**: Tính đạo hàm cấp $n$ tại $x = 0$ của các hàm số:
- **(a)** $y = \arcsin x$ ($|x| < 1$).
- **(b)** $y = e^{a\arcsin x}$ ($|x| < 1$, $a \in \mathbb{R}$).

> [!hint]- Hướng dẫn
> 1. **(b)** Với $y = e^{a\arcsin x}$: đạo hàm cấp 1 cho $\sqrt{1 - x^2}\, y' = a y \implies (1 - x^2)(y')^2 = a^2 y^2$.
> 2. Lấy đạo hàm cấp 1 tiếp và rút gọn $2y'$: $(1 - x^2) y'' - x y' - a^2 y = 0$.
> 3. Lấy đạo hàm cấp $n$ hai vế theo công thức Leibniz:
>    $$ (1 - x^2) y^{(n+2)} - (2n + 1)x\, y^{(n+1)} - (n^2 + a^2) y^{(n)} = 0. $$
> 4. Thay $x = 0$: $y^{(n+2)}(0) = (n^2 + a^2) y^{(n)}(0)$ với $y(0) = 1$, $y'(0) = a$.
>    - Với $n = 2k$: $y^{(2k)}(0) = a^2(2^2 + a^2)(4^2 + a^2)\cdots((2k - 2)^2 + a^2)$.
>    - Với $n = 2k + 1$: $y^{(2k+1)}(0) = a(1^2 + a^2)(3^2 + a^2)\cdots((2k - 1)^2 + a^2)$.
> 5. **(a)** Cho $y = \arcsin x$, làm tương tự từ $(1 - x^2)y'' - x y' = 0 \implies y^{(n+2)}(0) = n^2 y^{(n)}(0)$ với $y(0) = 0, y'(0) = 1$, thu được $y^{(2k)}(0) = 0$ và $y^{(2k+1)}(0) = \big[(2k - 1)!!\big]^2$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, KACZOR–NOWAK, BERKELEY & IMC)

### Bài 11 (⭐⭐⭐ — Kaczor–Nowak): Công thức Rodrigues cho đa thức Legendre qua Leibniz
**Đề bài**: Đặt $P_n(x) = \frac{1}{2^n n!} \frac{d^n}{dx^n}\left[(x^2 - 1)^n\right]$. Dùng công thức Leibniz chứng minh: (a) $P_n(1) = 1$, $P_n(-1) = (-1)^n$; (b) $(1 - x^2)P_n'' - 2x P_n' + n(n+1)P_n = 0$.

> [!hint]- Hướng dẫn
> 1. (a) Viết $(x^2 - 1)^n = (x - 1)^n (x + 1)^n$. Áp dụng công thức Leibniz: $\frac{d^n}{dx^n}[(x-1)^n(x+1)^n] = \sum_{k=0}^n \binom{n}{k} \frac{d^k}{dx^k}(x-1)^n \cdot \frac{d^{n-k}}{dx^{n-k}}(x+1)^n$. Tại $x = 1$, chỉ số hạng $k = n$ khác $0$, bằng $n! \cdot 2^n$, suy ra $P_n(1) = 1$. Tương tự $P_n(-1) = (-1)^n$.
> 2. (b) Đặt $u = (x^2 - 1)^n$. Ta có $(x^2 - 1)u' = 2nx u$. Lấy đạo hàm cấp $n + 1$ hai vế bằng công thức Leibniz:
> $$(x^2-1)u^{(n+2)} + (n+1)(2x)u^{(n+1)} + \frac{(n+1)n}{2}(2)u^{(n)} = 2n\left[x u^{(n+1)} + (n+1)u^{(n)}\right].$$
> Rút gọn thu được $(1 - x^2)u^{(n+2)} - 2x u^{(n+1)} + n(n+1)u^{(n)} = 0$, chia $2^n n!$ ra đpcm.

### Bài 12 (⭐⭐⭐ — Putnam): Đạo hàm cấp $n$ của $\frac{1}{x^2 + 1}$ bằng số phức
**Đề bài**: Tính đạo hàm cấp $n$ của $f(x) = \frac{1}{x^2 + 1}$ theo dạng lượng giác, từ đó chứng minh $f^{(n)}(x) = (-1)^n n! \sin^{n+1}\theta \sin((n+1)\theta)$ với $\theta = \operatorname{arccot} x \in (0, \pi)$.

> [!hint]- Hướng dẫn
> 1. Phân tích thành phân thức đơn trên $\mathbb{C}$: $\frac{1}{x^2+1} = \frac{1}{2i}\left(\frac{1}{x - i} - \frac{1}{x + i}\right)$.
> 2. Lấy đạo hàm cấp $n$: $f^{(n)}(x) = \frac{(-1)^n n!}{2i}\left(\frac{1}{(x-i)^{n+1}} - \frac{1}{(x+i)^{n+1}}\right)$.
> 3. Đặt $x = \cot\theta = \frac{\cos\theta}{\sin\theta}$, suy ra $x - i = \frac{e^{-i\theta}}{\sin\theta}$ và $x + i = \frac{e^{i\theta}}{\sin\theta}$. Thay vào được:
> $$f^{(n)}(x) = (-1)^n n! \sin^{n+1}\theta \frac{e^{i(n+1)\theta} - e^{-i(n+1)\theta}}{2i} = (-1)^n n! \sin^{n+1}\theta \sin((n+1)\theta).$$

### Bài 13 (⭐⭐⭐⭐ — IMC / Kaczor–Nowak): Hệ thức truy hồi cho $f^{(n)}(0)$ của $f(x) = \arctan x$ và $e^{x^2/2}$
**Đề bài**: Cho $g(x) = e^{x^2/2}$. Dùng công thức Leibniz thiết lập hệ thức truy hồi cho $g^{(n)}(0)$, từ đó tìm công thức tường minh của $g^{(n)}(0)$ với mọi $n \ge 0$.

> [!hint]- Hướng dẫn
> 1. Ta có $g'(x) = x g(x)$. Lấy đạo hàm cấp $n$ hai vế bằng công thức Leibniz: $g^{(n+1)}(x) = x g^{(n)}(x) + n g^{(n-1)}(x)$.
> 2. Thay $x = 0$: $g^{(n+1)}(0) = n g^{(n-1)}(0)$ với $g(0) = 1, g'(0) = 0$.
> 3. Suy ra với $n$ lẻ thì $g^{(n)}(0) = 0$; với $n = 2m$ chẵn thì $g^{(2m)}(0) = (2m-1)!! = \frac{(2m)!}{2^m m!}$.

### Bài 14 (⭐⭐⭐⭐ — Putnam 1994): Đạo hàm cấp $n$ của $x^{n-1} e^{1/x}$
**Đề bài**: Chứng minh rằng với mọi số nguyên dương $n$ và mọi $x \ne 0$:
$$\frac{d^n}{dx^n}\left(x^{n-1} e^{1/x}\right) = \frac{(-1)^n}{x^{n+1}} e^{1/x}.$$

> [!hint]- Hướng dẫn
> 1. Quy nạp theo $n$. Với $n = 1$: $\frac{d}{dx}(e^{1/x}) = -\frac{1}{x^2}e^{1/x}$, đúng.
> 2. Giả sử đúng với $n$. Xét $\frac{d^{n+1}}{dx^{n+1}}\left(x^n e^{1/x}\right) = \frac{d^n}{dx^n}\left(\frac{d}{dx}(x^n e^{1/x})\right) = \frac{d^n}{dx^n}\left(n x^{n-1} e^{1/x} - x^{n-2} e^{1/x}\right)$.
> 3. Hoặc dùng Leibniz cho $x \cdot (x^{n-1}e^{1/x})$:
> $$\frac{d^{n+1}}{dx^{n+1}}\left[x \cdot (x^{n-1}e^{1/x})\right] = x \frac{d}{dx}\left(\frac{(-1)^n}{x^{n+1}}e^{1/x}\right) + (n+1)\frac{(-1)^n}{x^{n+1}}e^{1/x} = \frac{(-1)^{n+1}}{x^{n+2}}e^{1/x}.$$

### Bài 15 (⭐⭐⭐⭐ — Berkeley): Bất đẳng thức đạo hàm cho hàm có $n$ không điểm (Rolle bậc cao)
**Đề bài**: Cho $f \in C^n[a, b]$ có ít nhất $n + 1$ nghiệm phân biệt trên $[a, b]$. Chứng minh tồn tại $c \in (a, b)$ sao cho $f^{(n)}(c) = 0$. Áp dụng chứng minh sai số nội suy Lagrange: $f(x) - P_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{k=0}^n (x - x_k)$.

> [!hint]- Hướng dẫn
> 1. Áp dụng Định lý Rolle liên tiếp $n$ lần: $f$ có $\ge n+1$ nghiệm $\implies f'$ có $\ge n$ nghiệm $\implies \dots \implies f^{(n)}$ có $\ge 1$ nghiệm $c \in (a, b)$.
> 2. Với sai số nội suy: cố định $x \notin \{x_0, \dots, x_n\}$, đặt $g(t) = f(t) - P_n(t) - C \prod_{k=0}^n (t - x_k)$ trong đó chọn hằng số $C$ sao cho $g(x) = 0$.
> 3. Khi đó $g$ có ít nhất $n + 2$ nghiệm phân biệt ($x_0, \dots, x_n, x$), nên tồn tại $\xi$ sao cho $g^{(n+1)}(\xi) = f^{(n+1)}(\xi) - (n+1)! C = 0 \implies C = \frac{f^{(n+1)}(\xi)}{(n+1)!}$.

## 3. BẢNG PHÂN TÍCH SAI LẦM

| STT | Lỗi sai thường gặp | Nguyên nhân gốc rễ | Cách khắc phục |
|---|---|---|---|
| 1 | Tính $f''(0)$ của $x^2 \sin(1/x)$ bằng cách đạo hàm biểu thức $f'(x)$ rồi thế $x = 0$ | Nhầm giữa $\lim_{x \to 0} f''(x)$ và định nghĩa $f''(0) = \lim_{x \to 0} \frac{f'(x) - f'(0)}{x}$ | Luôn kiểm tra giới hạn thương sai phân của $f'(x)$ tại $0$ trước khi kết luận |
| 2 | Lấy đạo hàm cấp $n$ thay vì $n - 1$ cho phương trình $(1 + x^2)f'(x) = 1$ | Bỏ qua việc $f'$ đã mang sẵn 1 bậc đạo hàm | Kiểm tra bậc cao nhất của $f$ ở số hạng $k = 0$ trước khi viết tổng Leibniz |
| 3 | Quên nhân thừa số $k!$ trong công thức $f^{(k)}(0) = k!\, a_k$ | Nhầm hệ số Taylor $a_k$ với đạo hàm $f^{(k)}(0)$ | Luôn viết khai triển $f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \dots$ ra nháp để đối chiếu |

---

## 4. TIẾN ĐỘ LUYỆN TẬP (PROGRESS TRACKING)

- [ ] Tự viết lại chứng minh hệ thức của $\arctan x$ (Bài 1) và $e^{a\arcsin x}$ (Bài 9) không nhìn tài liệu
- [ ] Làm thuần thục Bài 4 (GT 2026 Tuần 6) và Bài 6 (OLP 2018 Leibniz tính $a_{27}$)
- [ ] Luyện thêm phần khai triển Taylor trong [[Pattern-Ex-GT-Taylor-Remainder]]
