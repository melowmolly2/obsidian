---
title: "[Pattern] Dãy Truy Hồi & Dãy Đặc Biệt (Đơn điệu, Chẵn-Lẻ, Newton, AGM, Tổng Truy Hồi)"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/day-so
aliases:
  - "[Pattern] Dãy truy hồi & Dãy đặc biệt"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Recurrence-Sequences]]"
  - "[[Pattern-GT-Cesaro-Stolz]]"
  - "[[Pattern-GT-Fixed-Point]]"
  - "[[A collection of limits]]"
---

# 📐 DÃY TRUY HỒI & DÃY ĐẶC BIỆT - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Hệ thống hóa toàn bộ kỹ thuật xử lý dãy số xác định bằng công thức truy hồi $x_{n+1} = f(x_n)$ (cả khi $f$ đồng biến lẫn nghịch biến), dãy hai thành phần AGM, dãy Newton-Raphson, dãy nghiệm phương trình phụ thuộc $n$, và dãy định nghĩa qua tổng $\sum_{k=1}^n x_k = g(n, x_n)$. Đây là nhóm bài kinh điển xuất hiện dày đặc trong đề OLP Toán Sinh Viên.

---

## 1. NHẬN DẠNG (KEYWORDS & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: $x_{n+1} = f(x_n)$, tìm $\lim x_n$, chứng minh dãy hội tụ, dãy lặp Newton $x_{n+1} = x_n - \frac{g(x_n)}{g'(x_n)}$, dãy AGM ($a_{n+1} = \sqrt{a_n b_n}, b_{n+1} = \frac{a_n+b_n}{2}$), dãy xác định bởi nghiệm nhỏ nhất/lớn nhất của phương trình $P_n(x) = 0$, dãy cho bởi tổng $x_1 + \dots + x_n = \Phi(n, x_n)$, tốc độ hội tụ $x_n - L$.
- **Dạng toán OLP thường gặp**:
  - Xét tính đơn điệu và bị chặn của $x_{n+1} = f(x_n)$ khi $f$ đồng biến (một dãy đơn điệu) hoặc $f$ nghịch biến (hai dãy con $x_{2n}, x_{2n+1}$ đơn điệu ngược chiều).
  - Rút ra dạng đóng nhờ đổi biến lượng giác/hyperbolic hoặc phép biến đổi tuyến tính phân thức $y_n = \frac{x_n - \alpha}{x_n - \beta}$.
  - Khảo sát dãy nghiệm phương trình theo $n$ bằng cách thay $x_n$ vào $P_{n+1}$ để so sánh dấu.
  - Khử tổng bằng cách lấy hiệu giữa chỉ số $n+1$ và $n$ để đưa về dãy truy hồi.

---

## 2. CÁC ĐỊNH LÝ & PHƯƠNG PHÁP CỐT LÕI

### 2.1. Phân loại dãy $x_{n+1} = f(x_n)$ theo tính đơn điệu của $f$

> [!theorem] **Tiêu chuẩn đơn điệu cho dãy lặp $x_{n+1} = f(x_n)$**
> Giả sử $f: I \to I$ liên tục trên đoạn đóng $I$:
> 1. **Nếu $f$ đồng biến trên $I$**: Dãy $(x_n)$ **luôn đơn điệu**!
>    - $x_2 \ge x_1 \implies (x_n)$ tăng.
>    - $x_2 \le x_1 \implies (x_n)$ giảm.
>    - Nếu $(x_n)$ bị chặn thì hội tụ về một điểm bất động $L = f(L)$.
> 2. **Nếu $f$ nghịch biến trên $I$**: Khi đó $h(x) = f(f(x))$ **đồng biến** trên $I$!
>    - Hai dãy con $(x_{2n})$ và $(x_{2n+1})$ đơn điệu **ngược chiều nhau** (một tăng, một giảm).
>    - Nếu bị chặn, chúng hội tụ về $a = \lim x_{2n}$ và $b = \lim x_{2n+1}$ thỏa hệ $f(a) = b, f(b) = a$ (tức nghiệm của $f(f(x)) = x$).
>    - **Để chứng minh $(x_n)$ hội tụ**, chỉ cần chứng minh phương trình $f(f(x)) = x$ có **duy nhất nghiệm** $a = b = L$ trên $I$ (không có chu kỳ 2 thực sự).

### 2.2. Đổi biến cho dãy phân thức tuyến tính & dãy Newton

> [!theorem] **Kỹ thuật điểm bất động kép / phân thức hữu tỉ**
> - **Dãy phân thức tuyến tính** $x_{n+1} = \dfrac{a x_n + b}{c x_n + d}$ ($ad - bc \neq 0$):
>   - Giải phương trình điểm bất động $c L^2 + (d-a) L - b = 0$.
>   - Nếu có 2 nghiệm phân biệt $\alpha, \beta$: đặt $y_n = \dfrac{x_n - \alpha}{x_n - \beta} \implies y_{n+1} = q \, y_n$ (cấp số nhân!).
>   - Nếu có nghiệm kép $\alpha$: đặt $y_n = \dfrac{1}{x_n - \alpha} \implies y_{n+1} = y_n + r$ (cấp số cộng!).
> - **Dãy Newton-Raphson** $x_{n+1} = x_n - \dfrac{g(x_n)}{g'(x_n)}$ tìm nghiệm $r$ của $g(x) = 0$:
>   - Nếu $g$ lồi ($g'' > 0$) và tăng ($g' > 0$) với $x_1 > r$, thì $(x_n)$ giảm ngặt về $r$ với tốc độ bậc hai: $x_{n+1} - r \approx \dfrac{g''(r)}{2g'(r)}(x_n - r)^2$.
>   - Với $g(x) = x^2 - A$ ($A > 0$): $x_{n+1} = \frac{1}{2}\left(x_n + \frac{A}{x_n}\right)$ có đồng nhất thức vàng:
>     $$ \frac{x_{n+1} - \sqrt{A}}{x_{n+1} + \sqrt{A}} = \left(\frac{x_n - \sqrt{A}}{x_n + \sqrt{A}}\right)^2 $$

### 2.3. Các dãy đặc biệt kinh điển (AGM, Lượng giác, Nghiệm phương trình)

1. **Dãy Trung bình Cộng - Nhân (AGM)**: $a_1, b_1 > 0$, $a_{n+1} = \sqrt{a_n b_n}$, $b_{n+1} = \dfrac{a_n + b_n}{2}$.
   - Từ $n \ge 2$: $a_n \le a_{n+1} \le b_{n+1} \le b_n$ (AM-GM).
   - Sai số giảm nhanh gấp đôi mỗi bước: $0 \le b_{n+1} - a_{n+1} = \dfrac{(b_n - a_n)^2}{2(\sqrt{b_n} + \sqrt{a_n})^2} \le \dfrac{b_n - a_n}{2}$.
   - Suy ra $\lim a_n = \lim b_n = M(a_1, b_1)$ (hội tụ bậc hai).
2. **Dãy liên hệ với hàm lượng giác / hyperbolic**:
   - $x_{n+1} = 2x_n^2 - 1 \implies$ đặt $x_1 = \cos\theta$ (nếu $|x_1| \le 1$) hoặc $\cosh\theta$ (nếu $x_1 > 1$).
   - $x_{n+1} = \dfrac{x_n^3 + 3a^2 x_n}{3x_n^2 + a^2} \implies$ đặt $y_n = \dfrac{x_n - a}{x_n + a}$ thu được $y_{n+1} = y_n^3$!
3. **Dãy nghiệm của họ phương trình $P_n(x) = 0$**:
   - Để so sánh $x_{n+1}$ với $x_n$: tính trực tiếp $P_{n+1}(x_n)$ nhờ đẳng thức $P_n(x_n) = 0$, sau đó suy ra dấu của $x_{n+1} - x_n$ dựa vào tính đơn điệu của $P_{n+1}$.

---

## 3. QUY TRÌNH GIẢI CHUẨN (CHEATSHEET)

| Bước | Hành động | Công cụ / Kiểm tra |
|---|---|---|
| **1** | Tìm các điểm bất động $L = f(L)$ để đoán giới hạn | Thử 3–4 số hạng đầu xem dãy đơn điệu hay dao động |
| **2** | Xét dấu $f'(x)$ trên miền chứa dãy | $f' \ge 0 \to$ đơn điệu; $f' \le 0 \to$ tách chẵn-lẻ; $|f'| \le q < 1 \to$ ánh xạ co |
| **3** | Tìm miền bất biến $I$ ($f(I) \subseteq I$) để chứng minh bị chặn | Thường là $[L, x_1]$ hoặc $[x_1, L]$ hoặc $[a, b]$ |
| **4** | Chuyển qua giới hạn | Nếu dùng chẵn-lẻ, **bắt buộc** giải $f(f(x)) = x$ để loại nghiệm chu kỳ 2 |
| **5** | Nếu đề hỏi tốc độ hội tụ / $\lim n^\alpha (x_n - L)$ | Chuyển sang [[Pattern-GT-Cesaro-Stolz]] với $y_n = (x_n - L)^{-p}$ |

---

## 4. CÁC CẠM BẪY THƯỜNG GẶP

> [!warning] **Sai lầm cần tránh**
> - ❌ **Chưa chứng minh tồn tại giới hạn đã lấy $\lim$ hai vế**: Bước chuyển qua giới hạn $L = f(L)$ chỉ hợp lệ sau khi đã chứng minh $(x_n)$ hội tụ!
> - ❌ **Gặp $f$ nghịch biến nhưng chỉ giải $f(L) = L$**: Khi $f$ nghịch biến, dãy có thể dao động giữa 2 giá trị $a \neq b$ với $f(a)=b, f(b)=a$. Phải chứng minh $f(f(x))=x$ không có nghiệm ngoài $x=L$.
> - ❌ **Quên kiểm tra dãy không vượt ra khỏi tập xác định**: Đặc biệt với mẫu số hoặc căn bậc hai ($x_{n+1} = \sqrt{a - x_n}$).
> - ❌ **Nhầm hướng bất đẳng thức khi giải dãy định nghĩa qua tổng**: Phải kiểm tra công thức hiệu $S_{n+1} - S_n = x_{n+1}$ đúng từ $n = 1$ hay từ $n = 2$.

---

## 5. VÍ DỤ MINH HỌA NHANH

**Ví dụ (GT 2026 Tuần 5 - Bài 7):** Cho $x_1 = 2025$ và $x_{n+1} = \dfrac{x_n^3 + 12x_n}{3x_n^2 + 4}$. Tìm công thức tổng quát và $\lim x_n$.
> **Giải**: Giải $L = \frac{L^3 + 12L}{3L^2 + 4} \iff 2L(L^2 - 4) = 0 \implies L \in \{0, \pm 2\}$. Thử lập tỉ số:
> $$ \frac{x_{n+1} - 2}{x_{n+1} + 2} = \frac{x_n^3 - 6x_n^2 + 12x_n - 8}{x_n^3 + 6x_n^2 + 12x_n + 8} = \left(\frac{x_n - 2}{x_n + 2}\right)^3 $$
> Quy nạp: $\dfrac{x_n - 2}{x_n + 2} = \left(\dfrac{2023}{2027}\right)^{3^{n-1}} \to 0 \implies \lim_{n \to \infty} x_n = 2$.

---

## 6. LIÊN KẾT

- **File bài tập**: [[Pattern-Ex-GT-Recurrence-Sequences]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich]]
- **Pattern bổ trợ**: [[Pattern-GT-Cesaro-Stolz]], [[Pattern-GT-Fixed-Point]]
- **Tài liệu nguồn**: ![[olympic notes/2026/pdf_sources/một số loại dãy quan trọng (1).pdf]], [[A collection of limits]]
