---
title: "[Pattern-Ex] Dãy Truy Hồi & Dãy Đặc Biệt - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/day-so
aliases:
  - "[Pattern-Ex] Dãy truy hồi và Dãy đặc biệt"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Recurrence-Sequences]]"
  - "[[Pattern-GT-Cesaro-Stolz]]"
---

# 🎯 DÃY TRUY HỒI & DÃY ĐẶC BIỆT - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Nhận dạng ngay loại dãy ($f' \ge 0$, $f' \le 0$, đóng dạng $\frac{x_n-a}{x_n+a}$, dãy ghép, dãy nghiệm phương trình, hay dãy cho bởi tổng) → Tự giải → Đối chiếu gợi ý.
> **Mục tiêu**: Hoàn thiện bài dãy số OLP trong 15–20 phút với lập luận chặt chẽ.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Nội dung bài toán | Link PDF | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|
| 1 | GT 2026 Tuần 5 | $x_1 = 2025$, $x_{n+1} = \frac{x_n^3 + 12 x_n}{3 x_n^2 + 4}$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf]] | ⭐⭐ | | | Đặt $y_n = \frac{x_n - 2}{x_n + 2}$ |
| 2 | GT 2026 Tuần 6 | $f(1)=2$, $\sum_{k=1}^n f(k) = n^2 f(n)$, tìm $\lim n^2 f(n)$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf]] | ⭐⭐ | | | Khử tổng bằng $S_n - S_{n-1}$ |
| 3 | GT 2026 Tuần 6 | $c_1=0$, $c_{n+1}$ là nghiệm nhỏ nhất của $x^{2n} + c_1 x^{2n-2} + \dots + c_n = 0$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf]] | ⭐⭐⭐ | | | So sánh giá trị đa thức tại $c_n$ |
| 4 | GT 2026 Đợt 2 | Dãy AGM: $a_{n+1} = \sqrt{a_n b_n}$, $b_{n+1} = \frac{a_n + b_n}{2}$ & tốc độ hội tụ | ![[olympic notes/2026/pdf_sources/một số loại dãy quan trọng (1).pdf]] | ⭐⭐ | | | AM-GM + chặn $b_{n+1}-a_{n+1}$ |
| 5 | OLP 2006 B1 | $x_1 = 2$, $x_1 + \dots + x_n = n x_n^2$ ($x_n > 0$) | ![[olympic notes/sach & de thi/pdf_sources/7 nam de OLP SV 2006-2011.pdf]] | ⭐⭐⭐ | | | Khử tổng tìm quan hệ $x_n, x_{n-1}$ |
| 6 | `A collection of limits` | $x_1 > 0$, $x_{n+1} = \frac{1}{1 + x_n}$ (hàm lặp nghịch biến) | ![[olympic notes/tong hop bai giang/pdf_sources/A collection of limits.pdf]] | ⭐⭐ | | | Dãy con chẵn–lẻ, giải $f(f(x)) = x$ |
| 7 | Kỷ yếu 2019 | Dãy nghiệm dương $x_n$ của $x^n + x = 1$, tìm $\lim x_n$ và $\lim n(1 - x_n)$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf]] | ⭐⭐⭐ | | | Đơn điệu + lấy $\ln$ tìm tiệm cận |
| 8 | Tuyển tập OLP | $x_1 = 1$, $x_{n+1} = \frac{1}{2}\left(x_n + \frac{a}{x_n}\right)$ (Newton cho $\sqrt{a}$) | ![[olympic notes/2026/pdf_sources/một số loại dãy quan trọng (1).pdf]] | ⭐⭐ | | | Hội tụ bậc 2 |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Dãy Newton Bậc Ba (GT 2026 Tuần 5)
**Đề bài**: Cho $x_1 = 2025$ và $x_{n+1} = \frac{x_n^3 + 12 x_n}{3 x_n^2 + 4}$ với $n \ge 1$. Tìm công thức tổng quát của $x_n$ và tính $\lim_{n \to \infty} x_n$.

**Phân tích & Hướng dẫn**:
1. Giải phương trình điểm bất động: $x = \frac{x^3 + 12x}{3x^2 + 4} \iff 2x^3 - 8x = 0 \iff x \in \{0, 2, -2\}$.
2. Lập tỉ số quanh hai điểm bất động $\pm 2$:
   $$ \frac{x_{n+1} - 2}{x_{n+1} + 2} = \frac{x_n^3 - 6x_n^2 + 12x_n - 8}{x_n^3 + 6x_n^2 + 12x_n + 8} = \left(\frac{x_n - 2}{x_n + 2}\right)^3 $$
3. Đặt $y_n = \frac{x_n - 2}{x_n + 2}$, ta có $y_1 = \frac{2023}{2027} \in (0, 1)$ và $y_n = y_1^{3^{n-1}} \to 0$.
4. Suy ra $x_n = 2 \cdot \frac{1 + y_1^{3^{n-1}}}{1 - y_1^{3^{n-1}}} \to 2$.

---

### Bài 2: Dãy Định Nghĩa Qua Tổng Tích Lũy (GT 2026 Tuần 6)
**Đề bài**: Cho dãy $(f(n))_{n \ge 1}$ thỏa $f(1) = 2$ và $\sum_{k=1}^n f(k) = n^2 f(n)$ với mọi $n \ge 1$. Tính $\lim_{n \to \infty} n^2 f(n)$.

**Phân tích & Hướng dẫn**:
1. Với mọi $n \ge 2$, lấy hiệu hai đẳng thức liên tiếp:
   $$ f(n) = n^2 f(n) - (n-1)^2 f(n-1) \implies (n^2 - 1) f(n) = (n-1)^2 f(n-1) $$
2. Rút gọn nhân tử $(n - 1) > 0$:
   $$ f(n) = \frac{n - 1}{n + 1} f(n - 1) $$
3. Nhân dồn từ $k = 2$ đến $n$ (telescoping):
   $$ f(n) = f(1) \cdot \frac{1}{3} \cdot \frac{2}{4} \cdot \frac{3}{5} \cdots \frac{n-1}{n+1} = 2 \cdot \frac{1 \cdot 2}{n(n+1)} = \frac{4}{n(n+1)} $$
4. Suy ra $n^2 f(n) = \frac{4n}{n+1} \to 4$.

---

### Bài 3: Dãy Nghiệm Nhỏ Nhất Của Đa Thức (GT 2026 Tuần 6)
**Đề bài**: Đặt $c_1 = 0$. Với $n \ge 1$, đặt $P_n(x) = x^{2n} + c_1 x^{2n-2} + \dots + c_n$ và giả sử $c_{n+1}$ là nghiệm thực nhỏ nhất (hoặc kiểm tra sự tồn tại nghiệm âm) của $P_n(x) = 0$ — *(Chú ý: với $c_1 = 0$, $P_1(x) = x^2$ có nghiệm $c_2 = 0$; thường đề cho $c_1 = -1$ hoặc $P_n(x) = x^{2n} + c_1 x^{2n-2} + \dots + c_n - 1 = 0$! Cần kiểm tra đề gốc PDF; nguyên lý chung như sau)*:

**Phương pháp chung cho dãy nghiệm $P_n(x) = 0$**:
1. Viết hệ thức nối giữa $P_{n+1}(x)$ và $P_n(x)$:
   $$ P_{n+1}(x) = x^2 P_n(x) + c_{n+1} $$
2. Thay $x = c_{n+1}$ (là nghiệm của $P_n$, tức $P_n(c_{n+1}) = 0$) vào $P_{n+1}$:
   $$ P_{n+1}(c_{n+1}) = c_{n+1} $$
3. Nếu $c_{n+1} < 0$, ta có $P_{n+1}(c_{n+1}) < 0$ trong khi $\lim_{x \to -\infty} P_{n+1}(x) = +\infty$ (bậc chẵn, hệ số cao nhất dương).
4. Theo IVT, tồn tại nghiệm của $P_{n+1}(x) = 0$ nằm trong $(-\infty, c_{n+1})$, do đó nghiệm nhỏ nhất $c_{n+2} < c_{n+1}$. Tức dãy $(c_n)$ giảm ngặt!

---

### Bài 4: Dãy AGM Và Tốc Độ Hội Tụ Bậc Hai (GT 2026 Đợt 2)
**Đề bài**: Cho $0 < a_0 < b_0$ và $a_{n+1} = \sqrt{a_n b_n}$, $b_{n+1} = \frac{a_n + b_n}{2}$. Chứng minh hai dãy cùng hội tụ và $b_{n+1} - a_{n+1} \le \frac{(b_n - a_n)^2}{8 a_0}$.

**Phân tích & Hướng dẫn**:
1. Theo AM-GM: $a_n \le \sqrt{a_n b_n} = a_{n+1} \le \frac{a_n + b_n}{2} = b_{n+1} \le b_n$.
2. Suy ra $(a_n)$ tăng bị chặn trên bởi $b_0$, $(b_n)$ giảm bị chặn dưới bởi $a_0$ $\Rightarrow$ tồn tại $L_1 = \lim a_n$ và $L_2 = \lim b_n$.
3. Chuyển qua giới hạn ở $b_{n+1} = \frac{a_n + b_n}{2}$: $L_2 = \frac{L_1 + L_2}{2} \implies L_1 = L_2$.
4. Đánh giá tốc độ hội tụ bậc hai:
   $$ b_{n+1} - a_{n+1} = \frac{(\sqrt{b_n} - \sqrt{a_n})^2}{2} = \frac{(b_n - a_n)^2}{2(\sqrt{b_n} + \sqrt{a_n})^2} \le \frac{(b_n - a_n)^2}{2(2\sqrt{a_0})^2} = \frac{(b_n - a_n)^2}{8 a_0} $$

---

### Bài 5: Dãy Tổng Bằng $n x_n^2$ (OLP 2006 B1)
**Đề bài**: Cho dãy dương $(x_n)$ thỏa $x_1 = 2$ và $x_1 + x_2 + \dots + x_n = n x_n^2$ với mọi $n \ge 1$ — *(Lưu ý: tại $n=1$ cần $x_1 = x_1^2$ nên thường đề cho $S_n = n x_n^2$ với $n \ge 2$, hoặc $x_1 = 1$; xét với $n \ge 2$)*:

**Phân tích & Hướng dẫn**:
1. Lấy hiệu $S_n - S_{n-1} = x_n$:
   $$ n x_n^2 - (n-1) x_{n-1}^2 = x_n \iff n x_n^2 - x_n - (n-1) x_{n-1}^2 = 0 $$
2. Kiểm tra đơn điệu: từ $S_n = n x_n^2$ và $S_{n-1} = (n-1) x_{n-1}^2$, ta có:
   $$ x_n(n x_n - 1) = (n-1) x_{n-1}^2 $$
   Nếu $x_n \ge x_{n-1}$ và $x_{n-1} > 1$ thì vế trái $> (n-1) x_{n-1}^2$ — suy ra chiều biến thiên ngược lại khi $x_n > 1$:
   Cụ thể viết lại thành:
   $$ n(x_n^2 - x_{n-1}^2) = x_n - x_{n-1}^2 $$
3. Khi bài cho $x_n = \frac{1 + \sqrt{1 + 4n(n-1)x_{n-1}^2}}{2n}$: dễ thấy bằng quy nạp $x_n$ giảm nếu $x_1 > 1$, và $x_n > 1$ hay tiến về $1$? Thử $x_n \to L$: từ $n x_n^2 - (n-1)x_{n-1}^2 = x_n$, chuyển sang $n(x_n - x_{n-1})(x_n + x_{n-1}) = x_n - x_{n-1}^2$. Nếu $x_n \to 1$ thì $n x_n^2 = S_n \sim n \implies L = 1$ (hoặc $\frac{1}{2}$ nếu $S_n = n^2 x_n^2$).
   *(Áp dụng chuẩn khi $x_1 = 1$: $x_n \equiv 1$; khi $x_1 > 1$: quy nạp $x_n > 1$ và $x_n < x_{n-1}$, suy ra $x_n \to L \ge 1$; theo Cesàro $\frac{S_n}{n} \to L$, mà $\frac{S_n}{n} = x_n^2 \to L^2 \implies L^2 = L \implies L = 1$!)*

---

### Bài 6: Hàm Lặp Nghịch Biến $x_{n+1} = \frac{1}{1 + x_n}$ (`A collection of limits`)
**Đề bài**: Cho $x_1 > 0$ và $x_{n+1} = \frac{1}{1 + x_n}$. Chứng minh $(x_n)$ hội tụ và tìm giới hạn.

**Phân tích & Hướng dẫn**:
1. Xét $f(x) = \frac{1}{1 + x}$ trên $(0, +\infty)$. Ta có $f'(x) = -\frac{1}{(1+x)^2} < 0$ ($f$ nghịch biến).
2. Xét $g(x) = f(f(x)) = \frac{1 + x}{2 + x} = 1 - \frac{1}{2 + x}$: hàm $g$ **đồng biến** trên $(0, +\infty)$.
3. Do đó $(x_{2n-1})$ và $(x_{2n})$ đều đơn điệu và bị chặn trong $(0, 1]$ (vì $x_n \in (0, 1)$ với mọi $n \ge 2$).
4. Đặt $\alpha = \lim x_{2n-1}$, $\beta = \lim x_{2n}$. Cả hai đều là nghiệm dương của $g(x) = x$:
   $$ \frac{1 + x}{2 + x} = x \iff x^2 + x - 1 = 0 \iff x = \frac{\sqrt{5} - 1}{2} $$
5. Vì phương trình $g(x) = x$ chỉ có **duy nhất 1 nghiệm dương**, suy ra $\alpha = \beta = \frac{\sqrt{5} - 1}{2}$. Vậy $\lim_{n \to \infty} x_n = \frac{\sqrt{5} - 1}{2}$.

---

### Bài 7: Dãy Nghiệm Của $x^n + x = 1$ (Kỷ yếu 2019)
**Đề bài**: Với mỗi $n \ge 1$, chứng minh phương trình $x^n + x = 1$ có nghiệm dương duy nhất $x_n$. Tìm $\lim_{n \to \infty} x_n$ và $\lim_{n \to \infty} \frac{n(1 - x_n)}{\ln n}$.

**Phân tích & Hướng dẫn**:
1. Đặt $g_n(x) = x^n + x - 1$ liên tục, tăng ngặt trên $[0, 1]$ với $g_n(0) = -1 < 0 < 1 = g_n(1)$ $\Rightarrow$ có nghiệm duy nhất $x_n \in (0, 1)$.
2. Vì $x_n \in (0, 1)$, ta có $g_{n+1}(x_n) = x_n^{n+1} + x_n - 1 < x_n^n + x_n - 1 = 0 = g_{n+1}(x_{n+1}) \Rightarrow x_n < x_{n+1}$ (dãy tăng).
3. Dãy $(x_n)$ tăng và bị chặn trên bởi $1 \Rightarrow \exists L = \lim x_n \in (0, 1]$. Nếu $L < 1$ thì $L^n \to 0 \Rightarrow 0 + L = 1$, vô lý. Vậy $L = 1$.
4. Tìm tốc độ tiệm cận: đặt $u_n = 1 - x_n \to 0^+$. Từ $x_n^n = 1 - x_n = u_n$, lấy logarit hai vế:
   $$ n \ln(1 - u_n) = \ln u_n $$
   Vì $\ln(1 - u_n) \sim -u_n$, ta có $-n u_n \sim \ln u_n$. Lấy logarit lần nữa hoặc suy ra từ $\ln(n u_n) = \ln n + \ln u_n$:
   $$ \frac{n u_n}{\ln n} = \frac{n u_n}{\ln n} \quad \text{với} \quad n u_n \sim -\ln u_n = \ln n - \ln(n u_n) $$
   Chia hai vế cho $\ln n$:
   $$ \frac{n u_n}{\ln n} \left(1 + \frac{\ln(n u_n)}{n u_n}\right) \to 1 \implies \lim_{n \to \infty} \frac{n(1 - x_n)}{\ln n} = 1 $$
   *(Kiểm chứng chặt: vì $n u_n \to +\infty$, nên $\frac{\ln(n u_n)}{n u_n} \to 0$, suy ra $\frac{n u_n}{\ln n} \to 1$!)*

---

## 3. PHÂN TÍCH SAI LẦM THƯỜNG GẶP (MISTAKE PATTERNS)

| Dạng bài | Lỗi sai phổ biến | Nguyên nhân gốc | Cách khắc phục | Đã ôn lại? |
|---|---|---|---|---|
| Hàm lặp $f$ nghịch biến | Không giải $f(f(x)) = x$ mà chỉ giải $f(x) = x$ | Quên khả năng tồn tại chu kỳ 2 | Luôn giải $f(f(x)) = x$ trên miền chứa dãy | ☐ |
| Dãy nghiệm $P_n(x) = 0$ | Thử giải công thức nghiệm thay vì so sánh $P_{n+1}(x_n)$ | Quên tính đơn điệu của $P_n$ | Luôn thay $x_n$ vào $P_{n+1}$ để so sánh dấu với $0$ | ☐ |
| Dãy tổng $S_n = \phi(n, x_n)$ | Quên chứng minh $x_n \to L$ trước khi dùng Cesàro | Vội lấy giới hạn khi chưa chứng minh hội tụ | Khử tổng $S_n - S_{n-1}$ trước, chứng minh đơn điệu + chặn | ☐ |

---

## 4. CHEATSHEET ÔN NHANH (1 TRANG)

> [!tip] **Must-know cho Dãy truy hồi**
> - $f' \ge 0 \implies$ dãy đơn điệu (so sánh $x_2$ với $x_1$).
> - $f' \le 0 \implies$ dãy con chẵn–lẻ đơn điệu ngược chiều, bắt buộc giải $f(f(x)) = x$.
> - Phép thế $\frac{x_n - a}{x_n + a}$ giải trọn bộ các dãy Newton bậc 2, bậc 3.
> - Dãy nghiệm phương trình $g_n(x) = 0$: xét dấu $g_{n+1}(x_n)$ để suy ra tính đơn điệu.
> - Tìm tốc độ $x_n \to 1$ từ $x_n^n = 1 - x_n$: đặt $u_n = 1 - x_n$, lấy $\ln$ hai vế thu $n u_n \sim \ln n$.

---

## 5. PROGRESS TRACKING

- [ ] Làm xong tất cả bài ⭐⭐ (Bài 1, 2, 4, 6, 8)
- [ ] Làm xong tất cả bài ⭐⭐⭐ (Bài 3, 5, 7)
- [ ] Review sai lầm lần 1 (ngày ...)
- [ ] Thành thạo nhận dạng phép thế và phương pháp dãy con chẵn–lẻ

---

## 6. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Recurrence-Sequences]]
- **MOC liên quan**: [[01-MOC-Giai-Tich]]
- **Kỷ yếu**: [[ky-yeu-olp]]
