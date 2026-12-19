---
title: "[Pattern] Đạo Hàm Cấp Cao & Công Thức Leibniz - Truy Hồi PTVP, Phân Thức Hữu Tỉ, Rodrigues & Maclaurin"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern] Đạo hàm cấp cao và công thức Leibniz"
  - "[Pattern] Đạo hàm cấp cao"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Higher-Derivatives-Leibniz]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-MVT-Auxiliary]]"
  - "[[Pattern-GT-Series-Power]]"
priority: core
study_status: todo
---

# 📐 ĐẠO HÀM CẤP CAO & CÔNG THỨC LEIBNIZ

> **Mục đích**: Làm chủ bộ kỹ thuật tính và chứng minh hệ thức cho **đạo hàm cấp $n$** trong đề OLP Giải tích: **(1) Bảng đạo hàm cấp $n$ sơ cấp & tách phân thức hữu tỉ trên $\mathbb{R}, \mathbb{C}$**, **(2) Công thức Leibniz cho tích $u \cdot v$**, **(3) Kỹ thuật lập PTVP chứa đa thức bậc $\le 2$ rồi lấy đạo hàm cấp $n$ bằng Leibniz** (để tìm truy hồi của $\arctan x, \arcsin x, e^{a\arcsin x}$ và giá trị $f^{(n)}(0)$), **(4) Khai thác $f^{(n)}(0) = n! [x^n]f(x)$ theo hai chiều** (đọc đạo hàm từ chuỗi Maclaurin và tính hệ số đa thức bằng Leibniz), và **(5) Công thức Rodrigues / Rolle lặp vô hạn**.

---

## 1. NHẬN DẠNG (TỪ KHÓA & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: $f^{(n)}(x)$, $f^{(n)}(0)$, $(1+x^2)f^{(n)}(x) + 2(n-1)x f^{(n-1)}(x) + (n-1)(n-2)f^{(n-2)}(x) = 0$, công thức Leibniz $(uv)^{(n)}$, đa thức Legendre $P_n(x) = \frac{1}{2^n n!} [(x^2-1)^n]^{(n)}$, hàm $C^\infty$ thỏa $|f^{(n)}(x)| \le M$, dãy nghiệm $f^{(n)}(x_n) = 0$, khả vi cấp cao tại $0$ của $x^\alpha \sin(1/x^\beta)$.
- **Dạng toán OLP thường gặp**:
  - Chứng minh hàm $f(x)$ (như $\arctan x$, $\arcsin x$, $e^{a\arcsin x}$, $(x+\sqrt{1+x^2})^m$) thỏa hệ thức truy hồi đạo hàm cấp $n$ và tính $f^{(n)}(0)$
  - Tính $f^{(n)}(x)$ của hàm hữu tỉ $\frac{P(x)}{Q(x)}$ hoặc tích $P(x)e^{ax}\cos(bx)$ bằng Leibniz / số phức
  - Tính giá trị biên $P_n(1), P_n(-1)$ hoặc hệ số bậc cao nhất của đa thức Rodrigues $[(x^2-1)^n]^{(n)}$
  - Dùng $P^{(k)}(0) = k! [x^k] P(x)$ kết hợp Leibniz để tính hệ số của đa thức tích (OLP 2018)
  - Khảo sát sự tồn tại $f'(0), f''(0), \dots, f^{(k)}(0)$ của hàm dạng $x^\alpha \sin(1/x^\beta)$ (OLP 2018 Bảng B, GT 2026 Tuần 3)

---

## 2. BẢNG TRA CỨU ĐẠO HÀM CẤP $n$ & CÔNG THỨC LEIBNIZ

### 2.1. Bảng Đạo Hàm Cấp $n$ Các Hàm Sơ Cấp Cốt Lõi

| Hàm số $f(x)$ | Đạo hàm cấp $n$ ($n \ge 1$) | Ghi chú áp dụng nhanh |
|---|---|---|
| $x^\alpha$ ($\alpha \in \mathbb{R}$) | $\alpha(\alpha - 1)\cdots(\alpha - n + 1)\, x^{\alpha - n}$ | Nếu $\alpha = m \in \mathbb{N}$: bằng $m!$ khi $n = m$, bằng $0$ khi $n > m$ |
| $e^{ax}$ | $a^n e^{ax}$ | Đặc biệt $(e^{-x})^{(n)} = (-1)^n e^{-x}$ |
| $a^x$ ($a > 0$) | $(\ln a)^n a^x$ | Dùng trong bài đếm nghiệm $P(x) = a^x$ qua Rolle lặp |
| $\ln(ax + b)$ | $(-1)^{n-1} \frac{(n - 1)!\, a^n}{(ax + b)^n}$ | Chú ý dấu $(-1)^{n-1}$ và giai thừa $(n-1)!$ |
| $\frac{1}{ax + b}$ | $(-1)^n \frac{n!\, a^n}{(ax + b)^{n+1}}$ | Mọi phân thức hữu tỉ đều đưa về dạng này trên $\mathbb{C}$ |
| $\frac{1}{(1 - x)^m}$ ($m \in \mathbb{N}^*$) | $\frac{(n + m - 1)!}{(m - 1)!} (1 - x)^{-(n + m)}$ | Cực hay gặp khi kết hợp hàm sinh $\frac{1}{(1-x)^m}$ |
| $\sin(ax + b)$ | $a^n \sin\left(ax + b + \frac{n\pi}{2}\right)$ | Chu kỳ 4 theo $n \pmod 4$ |
| $\cos(ax + b)$ | $a^n \cos\left(ax + b + \frac{n\pi}{2}\right)$ | Chu kỳ 4 theo $n \pmod 4$ |

### 2.2. Công Thức Leibniz (Đạo Hàm Cấp $n$ Của Tích)

> [!theorem] **Công thức Leibniz**
> Nếu $u(x)$ và $v(x)$ khả vi đến cấp $n$ trên khoảng $I$, thì tích $u(x)v(x)$ khả vi đến cấp $n$ trên $I$ và:
> $$ \big(u(x) v(x)\big)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} u^{(k)}(x)\, v^{(n-k)}(x). $$
> **Trường hợp vàng khi $u(x) = P(x)$ là đa thức bậc $d$ ($d \ll n$)**:
> Vì $P^{(k)}(x) \equiv 0$ với mọi $k > d$, tổng Leibniz **cắt cụt chỉ còn đúng $d + 1$ số hạng đầu**:
> - Với $d = 1$ ($P(x) = ax + b$):
>   $$ \big((ax + b) v(x)\big)^{(n)} = (ax + b) v^{(n)}(x) + n a\, v^{(n-1)}(x). $$
> - Với $d = 2$ ($P(x) = ax^2 + bx + c$):
>   $$ \big((ax^2 + bx + c) v(x)\big)^{(n)} = (ax^2 + bx + c) v^{(n)}(x) + n(2ax + b) v^{(n-1)}(x) + n(n - 1)a\, v^{(n-2)}(x). $$

---

## 3. BỐN KỸ THUẬT XỬ LÝ ĐẠO HÀM CẤP CAO TRONG PHÒNG THI

### 3.1. Kỹ Thuật "Lập PTVP Đa Thức + Lấy Đạo Hàm Leibniz"
Đây là kỹ thuật chuẩn để tìm công thức truy hồi cho $f^{(n)}(x)$ và tính $f^{(n)}(0)$ mà không cần tính trực tiếp các đạo hàm bậc trung gian:
1. **Bước 1 (Khử căn / hàm ngược bằng đạo hàm cấp 1–2)**:
   - Ví dụ $y = \arctan x \implies (1 + x^2) y' = 1$.
   - Ví dụ $y = \arcsin x \implies \sqrt{1 - x^2}\, y' = 1 \implies (1 - x^2)(y')^2 = 1$. Lấy đạo hàm hai vế và chia cho $2y'$:
     $$ (1 - x^2) y'' - x y' = 0. $$
   - Ví dụ $y = e^{a \arcsin x} \implies y' = \frac{a y}{\sqrt{1 - x^2}} \implies (1 - x^2)(y')^2 = a^2 y^2$. Lấy đạo hàm hai vế và chia $2y'$:
     $$ (1 - x^2) y'' - x y' - a^2 y = 0. $$
2. **Bước 2 (Lấy đạo hàm cấp $n$ hai vế bằng Leibniz)**:
   - Áp dụng công thức Leibniz cắt cụt cho đa thức bậc 2 $(1 - x^2)$ và bậc 1 $(-x)$:
     $$ \big[(1 - x^2) y''\big]^{(n)} = (1 - x^2) y^{(n+2)} - 2nx\, y^{(n+1)} - n(n - 1) y^{(n)}, $$
     $$ \big[x y'\big]^{(n)} = x y^{(n+1)} + n y^{(n)}. $$
   - Cộng lại thu được hệ thức truy hồi 3 số hạng thuần túy cho $y^{(n+2)}(x)$!
3. **Bước 3 (Thế $x = 0$ để tính $y^{(n)}(0)$)**:
   - Toàn bộ các số hạng nhân với $x$ triệt tiêu ngay lập tức, cho truy hồi bậc 2 cực gọn giữa $y^{(n+2)}(0)$ và $y^{(n)}(0)$!

### 3.2. Kỹ Thuật Tách Phân Thức Trên $\mathbb{C}$ (Complex Partial Fractions)
Khi gặp hàm hữu tỉ mà mẫu có nghiệm phức (như $x^2 + 1$, $x^2 + x + 1$, $(x^2 + a^2)^k$):
- Tách trên $\mathbb{C}$ thành các phân thức đơn giản $\frac{A}{x - z_0}$ rồi dùng $\left(\frac{1}{x - z_0}\right)^{(n)} = \frac{(-1)^n n!}{(x - z_0)^{n+1}}$.
- **Mẫu kinh điển ($\arctan x$)**:
  $$ (\arctan x)' = \frac{1}{x^2 + 1} = \frac{1}{2i}\left(\frac{1}{x - i} - \frac{1}{x + i}\right). $$
  Lấy đạo hàm cấp $n - 1$ ($n \ge 1$) và đặt $x = \cot\theta$ ($\theta \in (0, \pi)$, $x - i = \frac{\cos\theta - i\sin\theta}{\sin\theta} = \frac{e^{-i\theta}}{\sin\theta}$):
  $$ (\arctan x)^{(n)} = \frac{(-1)^{n-1}(n - 1)!}{2i}\left[\frac{1}{(x - i)^n} - \frac{1}{(x + i)^n}\right] = (-1)^{n-1}(n - 1)!\, \sin^n\theta \sin(n\theta). $$

### 3.3. Cầu Nối Hai Chiều: Chuỗi Maclaurin $\leftrightarrow$ Đạo Hàm Cấp $n$ Tại $0$

> [!tip] **Công thức cầu nối**
> Nếu $f(x) = \sum_{n=0}^\infty a_n x^n$ hội tụ trong lân cận $0$, thì:
> $$ f^{(n)}(0) = n!\, a_n \iff a_n = \frac{f^{(n)}(0)}{n!}. $$
> - **Chiều 1 (Chuỗi $\to$ Đạo hàm)**: Muốn tính $f^{(2026)}(0)$ của $f(x) = \frac{x^2}{1 - x^3}$ hay $f(x) = \arctan(x^2)$, chỉ cần khai triển Maclaurin đọc hệ số $a_{2026}$ rồi nhân $2026!$ — **không bao giờ tính đạo hàm trực tiếp**!
> - **Chiều 2 (Leibniz $\to$ Hệ số đa thức)**: Muốn tìm hệ số $[x^m] \big(A(x) B(x)\big)$ khi $A(x)$ thưa số hạng (ví dụ $(1 - x^{10})^6$) còn $B(x)$ là $(1 - x)^{-6}$, dùng $m!\, a_m = (AB)^{(m)}(0)$ và khai triển Leibniz tại $x = 0$!

### 3.4. Khảo Sát Khả Vi Cấp Cao Tại $0$ Của Hàm Dao Động $x^\alpha \sin(1/x^\beta)$

> [!theorem] **Quy tắc đếm số mũ cho $f(x) = x^\alpha \sin(x^{-\beta})$ ($x \ne 0$), $f(0) = 0$ ($\alpha, \beta > 0$)**
> - $f$ liên tục tại $0 \iff \alpha > 0$.
> - $f$ khả vi tại $0 \iff \lim_{x \to 0} \frac{f(x) - f(0)}{x} = \lim_{x \to 0} x^{\alpha - 1} \sin(x^{-\beta}) = 0 \iff \alpha > 1$ (khi đó $f'(0) = 0$).
> - Khi $x \ne 0$, mỗi lần lấy đạo hàm làm giảm số mũ của $x$ ở số hạng dao động đi $\beta + 1$:
>   $$ f'(x) = \alpha x^{\alpha - 1}\sin(x^{-\beta}) - \beta x^{\alpha - \beta - 1}\cos(x^{-\beta}). $$
> - Do đó:
>   - $f'(x)$ **liên tục** tại $0 \iff \alpha > \beta + 1$.
>   - $f''(0)$ **tồn tại** $\iff \lim_{x \to 0} \frac{f'(x) - 0}{x} = 0 \iff \alpha > \beta + 2$.
>   - Tổng quát, $f$ khả vi đến cấp $k$ tại $0 \iff \alpha > (k - 1)\beta + k$.

---

## 4. CÁC CẠM BẪY THƯỜNG GẶP

> [!warning] **Lỗi sai hay gặp ở bài Đạo hàm cấp cao**
> - ❌ **Áp dụng công thức đạo hàm sơ cấp tại $x = 0$ cho hàm rẽ nhánh**: Với $f(x) = x^2 \sin(1/x)$ ($x \ne 0$), $f(0) = 0$, muốn xét $f''(0)$ **bắt buộc dùng định nghĩa** $\lim_{x \to 0} \frac{f'(x) - f'(0)}{x}$, không được thay $x = 0$ vào biểu thức $f''(x)$ (vì $f''$ không liên tục tại $0$)!
> - ❌ **Nhầm chỉ số khi lấy đạo hàm cấp $n$ của phương trình đã đạo hàm sẵn 1 lần**: Nếu $(1 + x^2) f'(x) = 1$, muốn ra $f^{(n)}(x)$ ở số hạng đầu tiên thì chỉ lấy đạo hàm cấp **$n - 1$** hai vế (không phải cấp $n$!).
> - ❌ **Quên kiểm tra hàm hợp không khả vi tại điểm trong**: Nếu $g$ chỉ khả vi tại $0$ (chưa chắc khả vi trên lân cận $0$), không được dùng quy tắc dây chuyền $g'(f(x)) f'(x)$ cho $x \ne 0$; phải tính $(g \circ f)'(0)$ trực tiếp bằng giới hạn $\lim_{x \to 0} \frac{g(f(x)) - g(f(0))}{x}$!

---

## 5. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Higher-Derivatives-Leibniz]]
- **Dư Taylor & Khai triển**: [[Pattern-GT-Taylor-Remainder]]
- **MVT & Kỹ thuật hàm phụ**: [[Pattern-GT-MVT-Auxiliary]]
- **Chuỗi lũy thừa**: [[Pattern-GT-Series-Power]]
- **Tài liệu bài giảng**: [[ly thuyet phan dao ham.pdf]], [[Tai Lieu Giai Tich]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich]]
- **INDEX Master**: [[INDEX-Patterns]]
