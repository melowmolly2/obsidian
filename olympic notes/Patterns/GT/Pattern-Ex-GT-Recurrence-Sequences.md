---
title: "[Pattern-Ex] Dãy Truy Hồi & Dãy Đặc Biệt - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/day-so
aliases:
  - "[Pattern-Ex] Dãy truy hồi & Dãy đặc biệt"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Recurrence-Sequences]]"
  - "[[Pattern-Ex-GT-Cesaro-Stolz]]"
---

# 🎯 DÃY TRUY HỒI & DÃY ĐẶC BIỆT - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Phân loại nhanh dãy trước khi làm (đồng biến / nghịch biến / đổi biến tỉ số / khử tổng / nghiệm phương trình) → Kiểm tra chặt chẽ điều kiện hội tụ.
> **Mục tiêu**: Giải trọn vẹn bài dãy truy hồi OLP trong 15–20 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung toán học | Link PDF | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|
| 1 | GT 2026 Tuần 5 (B7) | $x_1 = 2025, x_{n+1} = \dfrac{x_n^3 + 12x_n}{3x_n^2 + 4}$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf]] | ⭐⭐ | | | Đổi biến $\frac{x_n - 2}{x_n + 2}$ lập phương |
| 2 | GT 2026 Tuần 6 (B3) | $f(1)=2$, $\sum_{k=1}^n f(k) = n^2 f(n)$, tìm $\lim n^2 f(n)$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf]] | ⭐⭐⭐ | | | Khử tổng $\to$ tích rút gọn (telescoping) |
| 3 | GT 2026 Tuần 6 (B7) | $c_1 = 0$, $c_{n+1}$ là nghiệm nhỏ nhất của $x^{2n} + c_1 x^{2n-2} + \dots + c_n = 0$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf]] | ⭐⭐⭐⭐ | | | So sánh $P_{n+1}(c_n)$ để chứng minh giảm |
| 4 | GT 2026 Đợt 2 | Dãy AGM: $a_{n+1} = \sqrt{a_n b_n}$, $b_{n+1} = \frac{a_n + b_n}{2}$ | ![[olympic notes/2026/pdf_sources/một số loại dãy quan trọng (1).pdf]] | ⭐⭐ | | | Chứng minh hai dãy kẹp và tốc độ hội tụ |
| 5 | OLP 2006 (B1) | $x_1 = 2$, $x_1 + x_2 + \dots + x_n = n x_n^2$ ($x_n > 0$) | ![[olympic notes/tong hop bai giang/pdf_sources/giai tich 2006-2012.pdf]] | ⭐⭐⭐ | | | Khử tổng đưa về phương trình bậc 2 |
| 6 | OLP 2006 (B2) | $f$ khả vi, $f(x) \le p$, $|f'(x)| \le q < 1 \Rightarrow x_{n+1}=f(x_n)$ hội tụ | ![[olympic notes/tong hop bai giang/pdf_sources/giai tich 2006-2012.pdf]] | ⭐⭐ | | | Lagrange + tiêu chuẩn Cauchy |
| 7 | `A collection of limits.pdf` | $x_1 = 2$, $x_{n+1} = 2 + \dfrac{1}{x_n}$ (dãy nghịch biến / liên phân số) | ![[olympic notes/tong hop bai giang/pdf_sources/A collection of limits.pdf]] | ⭐⭐ | | | Tách dãy con chẵn - lẻ hoặc ánh xạ co |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Dãy hữu tỉ bậc 3 (GT 2026 Tuần 5 - Bài 7)
**Đề bài**: Cho $x_1 = 2025$ và $x_{n+1} = \dfrac{x_n^3 + 12 x_n}{3 x_n^2 + 4}$ với $n \ge 1$. Tìm công thức tổng quát của $x_n$ và $\lim_{n\to\infty} x_n$.

**Phân tích & Lời giải**:
1. Giải phương trình điểm bất động $x = \frac{x^3 + 12x}{3x^2 + 4} \iff 2x^3 - 8x = 0 \implies x \in \{0, 2, -2\}$.
2. Nhận thấy $x_{n+1} - 2 = \dfrac{(x_n - 2)^3}{3x_n^2 + 4}$ và $x_{n+1} + 2 = \dfrac{(x_n + 2)^3}{3x_n^2 + 4}$.
3. Đặt $y_n = \dfrac{x_n - 2}{x_n + 2}$, ta có $y_{n+1} = y_n^3 \implies y_n = y_1^{3^{n-1}} = \left(\dfrac{2023}{2027}\right)^{3^{n-1}}$.
4. Từ đó $x_n = 2 \cdot \dfrac{1 + y_n}{1 - y_n}$. Do $|y_1| < 1$ nên $y_n \to 0$ và $\lim_{n\to\infty} x_n = 2$.

---

### Bài 2: Dãy cho bởi phương trình tổng (GT 2026 Tuần 6 - Bài 3)
**Đề bài**: Cho dãy số $f(n)$ ($n \ge 1$) thỏa mãn $f(1) = 2$ và $\sum_{k=1}^n f(k) = n^2 f(n)$ với mọi $n \ge 1$. Tính $f(n)$ và $\lim_{n\to\infty} n^2 f(n)$.

**Phân tích & Lời giải**:
1. Đặt $S_n = \sum_{k=1}^n f(k) = n^2 f(n)$. Với mọi $n \ge 2$:
   $$ f(n) = S_n - S_{n-1} = n^2 f(n) - (n-1)^2 f(n-1) $$
2. Rút gọn:
   $$ (n^2 - 1) f(n) = (n-1)^2 f(n-1) \implies f(n) = \frac{n-1}{n+1} f(n-1) \quad (\forall n \ge 2) $$
3. Nhân dồn từ $k = 2$ đến $n$ (telescoping):
   $$ f(n) = \frac{1}{3} \cdot \frac{2}{4} \cdot \frac{3}{5} \cdots \frac{n-1}{n+1} \cdot f(1) = \frac{2}{n(n+1)} \cdot 2 = \frac{4}{n(n+1)} $$
4. Suy ra:
   $$ \lim_{n \to \infty} n^2 f(n) = \lim_{n \to \infty} \frac{4n^2}{n(n+1)} = 4 $$

---

### Bài 3: Dãy nghiệm phương trình đa thức (GT 2026 Tuần 6 - Bài 7)
**Đề bài**: Cho dãy $(c_n)$ xác định bởi $c_1 = 0$ (hoặc giá trị khởi đầu thực), với mỗi $n \ge 1$, xét đa thức $P_n(x) = x^{2n} + c_1 x^{2n-2} + \dots + c_n$. Với giả thiết tồn tại nghiệm thực, $c_{n+1}$ là nghiệm nhỏ nhất (hoặc đặc trưng) của $P_n(x) = 0$. Chứng minh dãy $(c_n)$ đơn điệu giảm và tìm giới hạn (tùy phiên bản dấu hệ số trong đề gốc).

**Phân tích & Lời giải (kỹ thuật chuẩn cho dãy nghiệm)**:
1. Khi có họ phương trình truy hồi $P_{n+1}(x) = x^2 P_n(x) + c_{n+1}$ (vì $P_{n+1}(x) = x^{2n+2} + c_1 x^{2n} + \dots + c_n x^2 + c_{n+1} = x^2 P_n(x) + c_{n+1}$):
   - Thay $x = c_{n+1}$ (là nghiệm của $P_n(x) = 0$) vào $P_{n+1}$:
     $$ P_{n+1}(c_{n+1}) = c_{n+1}^2 \cdot 0 + c_{n+1} = c_{n+1} $$
   - Kiểm tra dấu $c_2, c_3$: nếu $c_{n+1} < 0$, ta có $P_{n+1}(c_{n+1}) < 0$ trong khi $\lim_{x \to -\infty} P_{n+1}(x) = +\infty$.
   - Theo định lý giá trị trung gian (IVT), $P_{n+1}$ có ít nhất một nghiệm nhỏ hơn $c_{n+1}$, suy ra nghiệm nhỏ nhất $c_{n+2} < c_{n+1}$!
2. Để chứng minh bị chặn dưới (chẳng hạn $c_n > -M$), đánh giá $P_n(x) > 0$ với mọi $x \le -M$ nhờ tổng cấp số nhân.
3. *Mấu chốt cần nhớ*: Mọi bài dãy nghiệm $P_n(x_n) = 0$ đều bắt đầu bằng việc viết **liên hệ đại số giữa $P_{n+1}(x)$ và $P_n(x)$**, rồi thay $x = x_n$ để xác định dấu của $P_{n+1}(x_n)$.

---

### Bài 4: Dãy AGM (GT 2026 Đợt 2)
**Đề bài**: Cho $0 < a_1 < b_1$, đặt $a_{n+1} = \sqrt{a_n b_n}$ và $b_{n+1} = \dfrac{a_n + b_n}{2}$ ($n \ge 1$). Chứng minh $(a_n)$ và $(b_n)$ cùng hội tụ về một giới hạn hữu hạn.

**Phân tích & Lời giải**:
1. Theo AM-GM: $a_n \le b_n \implies a_{n+1} = \sqrt{a_n b_n} \le \frac{a_n + b_n}{2} = b_{n+1}$.
2. Do đó bằng quy nạp, $a_n \le b_n$ với mọi $n \ge 1$.
3. Suy ra:
   - $a_{n+1} = \sqrt{a_n b_n} \ge \sqrt{a_n^2} = a_n$ và $a_n \le b_1 \implies (a_n)$ tăng và bị chặn trên nên có giới hạn $A$.
   - $b_{n+1} = \frac{a_n + b_n}{2} \le b_n$ và $b_n \ge a_1 \implies (b_n)$ giảm và bị chặn dưới nên có giới hạn $B$.
4. Chuyển qua giới hạn trong $b_{n+1} = \frac{a_n + b_n}{2}$: $B = \frac{A + B}{2} \implies A = B$.

---

### Bài 5: Dãy tổng bình phương (OLP 2006 - Bài 1)
**Đề bài**: Cho dãy số dương $(x_n)$ thỏa $x_1 = 2$ và $x_1 + x_2 + \dots + x_n = n x_n^2$ với mọi $n \ge 1$ (hoặc hệ số chuẩn hóa từ đề 2006). Xác định tính đơn điệu và tìm công thức / ước lượng $x_n$.

**Phân tích & Lời giải**:
1. Khử tổng bằng cách trừ hai đẳng thức tại $n+1$ và $n$:
   $$ x_{n+1} = (n+1) x_{n+1}^2 - n x_n^2 \iff (n+1) x_{n+1}^2 - x_{n+1} - n x_n^2 = 0 $$
2. Giải phương trình bậc hai theo $x_{n+1} > 0$:
   $$ x_{n+1} = \frac{1 + \sqrt{1 + 4n(n+1) x_n^2}}{2(n+1)} $$
3. So sánh với $x_n$: thay $x_{n+1}$ bằng $x_n$ vào vế trái của $(n+1)t^2 - t - n x_n^2$:
   $$ (n+1)x_n^2 - x_n - n x_n^2 = x_n(x_n - 1) $$
   Vì $x_1 = 2 > 1$, bằng quy nạp $x_n > 1 \implies x_{n+1} < x_n$ (dãy giảm ngặt và bị chặn dưới bởi $1$).
4. Lưu ý: Nếu kiểm tra kỹ giới hạn $L \ge 1$, từ $(n+1)x_{n+1}^2 - n x_n^2 = x_{n+1}$ kết hợp Stolz-Cesàro: $\lim \frac{n x_n^2}{n} = \lim x_{n+1} \implies L^2 = L \implies L = 1$ (vì $x_n > 1$).

---

### Bài 6: Dãy lặp với hàm co (OLP 2006 - Bài 2)
**Đề bài**: Cho $f: \mathbb{R} \to \mathbb{R}$ khả vi sao cho $|f'(x)| \le q < 1$ với mọi $x \in \mathbb{R}$. Chứng minh dãy $x_{n+1} = f(x_n)$ hội tụ với mọi giá trị đầu $x_1 \in \mathbb{R}$.

**Phân tích & Lời giải**:
1. Theo định lý Lagrange, với mọi $n \ge 1$:
   $$ |x_{n+2} - x_{n+1}| = |f(x_{n+1}) - f(x_n)| \le q |x_{n+1} - x_n| $$
2. Quy nạp: $|x_{n+1} - x_n| \le q^{n-1} |x_2 - x_1|$.
3. Với mọi $m > n$:
   $$ |x_m - x_n| \le \sum_{k=n}^{m-1} |x_{k+1} - x_k| \le \frac{q^{n-1}}{1 - q} |x_2 - x_1| \to 0 $$
4. Do đó $(x_n)$ là dãy Cauchy trong $\mathbb{R}$ nên hội tụ về điểm bất động duy nhất $L = f(L)$.

---

### Bài 7: Dãy nghịch biến $x_{n+1} = 2 + \frac{1}{x_n}$ (`A collection of limits.pdf`)
**Đề bài**: Cho $x_1 = 2$ và $x_{n+1} = 2 + \dfrac{1}{x_n}$. Chứng minh $(x_n)$ hội tụ và tìm giới hạn.

**Phân tích & Lời giải**:
1. Hàm $f(x) = 2 + \frac{1}{x}$ nghịch biến trên $(0, +\infty)$, và với $x \ge 2$ thì $f(x) \in [2, 2.5] \subset [2, +\infty)$.
2. **Cách 1 (Chẵn - lẻ)**: $h(x) = f(f(x)) = 2 + \frac{x}{2x+1}$ đồng biến trên $[2, 2.5]$.
   - $x_1 = 2 < x_3 = 2.4 \implies (x_{2n-1})$ tăng về $a$; $x_2 = 2.5 > x_4 = 2 + \frac{5}{12} \implies (x_{2n})$ giảm về $b$.
   - Giải $h(L) = L \iff L = 2 + \frac{L}{2L+1} \iff L^2 - 2L - 1 = 0$, nghiệm dương duy nhất $L = 1 + \sqrt{2}$. Do đó $a = b = 1 + \sqrt{2}$.
3. **Cách 2 (Ánh xạ co — nhanh hơn)**: Trên $[2, +\infty)$, $|f'(x)| = \frac{1}{x^2} \le \frac{1}{4} < 1$, suy ra hội tụ ngay theo Bài 6 về $1 + \sqrt{2}$.

---

## 3. PHÂN TÍCH SAI LẦM (MISTAKE PATTERNS)

| Bài | Lỗi sai thường gặp | Nguyên nhân gốc | Cách khắc phục | Đã ôn? |
|---|---|---|---|---|
| 2 | Viết $f(n) = S_n - S_{n-1}$ đúng cho cả $n=1$ | Quên $S_0$ không xác định khi $n=1$ | Ghi rõ $n \ge 2$ và kiểm tra riêng $n=1$ | ☐ |
| 5 | Kết luận $L = 0$ dù $x_n > 1$ | Bỏ qua bước chứng minh chặn dưới $x_n > 1$ | Luôn kẹp rõ cận dưới trước khi loại nghiệm $L$ | ☐ |
| 7 | Cho rằng $f(x)$ nghịch biến nên $x_n$ giảm | Nhầm tính đơn điệu của hàm $f$ với của dãy $(x_n)$ | $f$ nghịch biến $\implies$ xét $x_{2n}, x_{2n+1}$ hoặc $|f'| \le q < 1$ | ☐ |

---

## 4. CHEATSHEET ÔN NHANH

> [!tip] **5 phản xạ cho bài Dãy truy hồi OLP**
> 1. $f$ đồng biến $\implies$ so sánh $x_2$ với $x_1$ để kết luận đơn điệu.
> 2. $f$ nghịch biến $\implies$ thử $|f'(x)| \le q < 1$ trước; nếu không co, tách chẵn-lẻ $f(f(x))=x$.
> 3. Có tổng $\sum_{k=1}^n x_k = \Phi(n, x_n) \implies$ lấy hiệu $S_n - S_{n-1} = x_n$ ($n \ge 2$).
> 4. Dãy nghiệm $P_n(x_n) = 0 \implies$ biểu diễn $P_{n+1}$ qua $P_n$ rồi thay $x = x_n$.
> 5. Phân thức đối xứng bậc 1–3 $\implies$ giải $f(L)=L$ rồi lập tỉ số $\frac{x_{n+1} - L_1}{x_{n+1} - L_2}$.

---

## 5. PROGRESS TRACKING

- [ ] Làm xong tất cả bài ⭐⭐ (Bài 1, 4, 6, 7)
- [ ] Làm xong tất cả bài ⭐⭐⭐–⭐⭐⭐⭐ (Bài 2, 3, 5)
- [ ] Review sai lầm lần 1
- [ ] Review sai lầm lần 2

---

## 6. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Recurrence-Sequences]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich]]
- **Pattern liên quan**: [[Pattern-GT-Cesaro-Stolz]], [[Pattern-GT-Fixed-Point]]
