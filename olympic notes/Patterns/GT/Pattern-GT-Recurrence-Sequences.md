---
title: "[Pattern] Dãy Truy Hồi, Dãy Con Chẵn-Lẻ, Newton-Raphson & Dãy AGM"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/day-so
aliases:
  - "[Pattern] Dãy truy hồi và Dãy đặc biệt"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Recurrence-Sequences]]"
  - "[[Pattern-GT-Cesaro-Stolz]]"
  - "[[Pattern-GT-Fixed-Point]]"
---

# 📐 DÃY TRUY HỒI, DÃY CON CHẴN-LẺ, NEWTON-RAPHSON & DÃY AGM - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Hệ thống hóa đầy đủ kỹ thuật khảo sát hội tụ và tìm giới hạn cho các dãy số truy hồi $x_{n+1} = f(x_n)$, dãy ghép cặp (AGM), dãy Newton-Raphson, dãy xác định bởi phương trình ẩn hoặc tổng tích lũy, và định lý Toeplitz. Đây là **một trong những chủ đề xuất hiện nhiều nhất ở đề thi OLP Sinh viên** (GT 2026 Tuần 5–6, `một số loại dãy quan trọng (1).pdf`, Kỷ yếu 2017, 2019, 2023).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Dãy truy hồi ($x_{n+1} = f(x_n)$), hàm lặp đồng biến ($f' \ge 0$), hàm lặp nghịch biến ($f' \le 0$), dãy con chẵn–lẻ ($x_{2n}, x_{2n+1}$), dãy Newton ($x_{n+1} = x_n - \frac{g(x_n)}{g'(x_n)}$), dãy trung bình số học – hình học (AGM), dãy xác định bởi nghiệm phương trình $P_n(x) = 0$, dãy cho bởi hệ thức tổng $\sum_{k=1}^n x_k = \phi(n, x_n)$, biến đổi lượng giác/hyperbolic ($x_n = \cos \theta_n$, $\tan \theta_n$, $\cosh \theta_n$), định lý Toeplitz.
- **Dạng toán OLP thường gặp**:
  - Chứng minh dãy $x_{n+1} = f(x_n)$ hội tụ và tìm giới hạn (cả trường hợp $f$ đồng biến lẫn $f$ nghịch biến).
  - Chứng minh dãy ghép $(a_n, b_n)$ (như AGM, trung bình điều hòa – hình học) cùng hội tụ về một giới hạn chung.
  - Tìm công thức tổng quát của dãy phi tuyến bằng phép đổi biến lượng giác hoặc hyperbolic (ví dụ $x_{n+1} = \frac{x_n^3 + 12 x_n}{3 x_n^2 + 4}$ hoặc $x_{n+1} = 2x_n^2 - 1$).
  - Khảo sát tính đơn điệu và tìm giới hạn của dãy nghiệm $x_n$ của phương trình tham số $n$ (như $x^{2n} + c_1 x^{2n-2} + \dots + c_n = 0$ hoặc $x^n + x = 1$).
  - Tính giới hạn dãy cho bởi hệ thức tổng $\sum_{k=1}^n f(k) = n^2 f(n)$ bằng cách khử tổng lấy sai phân.

---

## 2. CÁC ĐỊNH LÝ VÀ PHƯƠNG PHÁP CỐT LÕI

### 2.1. Quy Tắc Đơn Điệu Cho Dãy $x_{n+1} = f(x_n)$

Giả sử $f: I \to I$ liên tục trên khoảng đóng $I$ và $x_1 \in I$:

> [!theorem] **Trường hợp 1: $f$ đồng biến trên $I$**
> - Nếu $x_2 \ge x_1$ thì $(x_n)$ là dãy **tăng** ($x_{n+1} \ge x_n$).
> - Nếu $x_2 \le x_1$ thì $(x_n)$ là dãy **giảm** ($x_{n+1} \le x_n$).
> - Nếu bị chặn tương ứng, dãy hội tụ về $L \in I$ thỏa $f(L) = L$ (nghiệm gần $x_1$ nhất theo chiều biến thiên).

> [!theorem] **Trường hợp 2: $f$ nghịch biến trên $I$**
> Khi đó $g(x) = f(f(x))$ là hàm **đồng biến** trên $I$, nên hai dãy con $(x_{2n})$ và $(x_{2n+1})$ đơn điệu ngược chiều nhau:
> - Nếu $x_1 \le x_3$ thì $(x_{2n-1})$ tăng và $(x_{2n})$ giảm.
> - Nếu $x_1 \ge x_3$ thì $(x_{2n-1})$ giảm và $(x_{2n})$ tăng.
> - Gọi $\lim x_{2n-1} = \alpha$, $\lim x_{2n} = \beta$. Ta có hệ $f(\alpha) = \beta$ và $f(\beta) = \alpha$ (tức $f(f(\alpha)) = \alpha$).
> - **Mấu chốt**: Chứng minh hệ $f(f(x)) = x$ chỉ có nghiệm duy nhất $x = L$ (với $f(L) = L$) $\Rightarrow \alpha = \beta = L \Rightarrow \lim x_n = L$.

### 2.2. Dãy Newton-Raphson & Đổi Biến Giải Tường Minh

> [!theorem] **Phương pháp Newton cho phương trình $g(x) = 0$**
> Cho $g \in C^2[a, b]$ có nghiệm duy nhất $r \in [a, b]$ với $g'(x) > 0, g''(x) \ge 0$ trên $[r, b]$. Với $x_1 \in (r, b]$, dãy:
> $$ x_{n+1} = x_n - \frac{g(x_n)}{g'(x_n)} $$
> giảm ngặt về $r$ với tốc độ **bậc hai**:
> $$ x_{n+1} - r = \frac{g''(\xi_n)}{2 g'(x_n)} (x_n - r)^2 $$

**Bảng phép thế đóng dạng kinh điển cho dãy phi tuyến**:

| Hệ thức truy hồi | Phép thế | Hệ thức sau đổi biến |
|---|---|---|
| $x_{n+1} = 2x_n^2 - 1$ | $x_n = \cos \theta_n$ (nếu $\|x_1\| \le 1$) hoặc $\cosh \theta_n$ | $\theta_{n+1} = 2\theta_n$ |
| $x_{n+1} = \dfrac{x_n^2 + a^2}{2 x_n}$ | Đặt $y_n = \dfrac{x_n - a}{x_n + a}$ | $y_{n+1} = y_n^2 \implies y_n = y_1^{2^{n-1}}$ |
| $x_{n+1} = \dfrac{x_n^3 + 3a^2 x_n}{3 x_n^2 + a^2}$ | Đặt $y_n = \dfrac{x_n - a}{x_n + a}$ | $y_{n+1} = y_n^3 \implies y_n = y_1^{3^{n-1}}$ |
| $x_{n+1} = \dfrac{2 x_n}{1 - x_n^2}$ | $x_n = \tan \theta_n$ | $\theta_{n+1} = 2\theta_n$ |
| $x_{n+1} = \dfrac{a x_n + b}{c x_n + d}$ (phân tuyến tính) | Tìm điểm bất động $\alpha, \beta$, xét $\dfrac{x_n - \alpha}{x_n - \beta}$ | Cấp số nhân (nếu $\alpha \neq \beta$) hoặc cấp số cộng của $\dfrac{1}{x_n - \alpha}$ |

### 2.3. Dãy Ghép Cặp AGM & Tổng Quát

> [!theorem] **Dãy Trung Bình Số Học – Hình Học (Gauss AGM)**
> Cho $0 < a_0 \le b_0$ và:
> $$ a_{n+1} = \sqrt{a_n b_n}, \qquad b_{n+1} = \frac{a_n + b_n}{2} $$
> Khi đó:
> 1. $a_0 \le a_1 \le \dots \le a_n \le b_n \le \dots \le b_1 \le b_0$.
> 2. $0 \le b_{n+1} - a_{n+1} \le \dfrac{b_n - a_n}{2}$ (thực tế hội tụ bậc hai: $b_{n+1} - a_{n+1} = \dfrac{(b_n - a_n)^2}{2(\sqrt{b_n}+\sqrt{a_n})^2}$).
> 3. Tồn tại giới hạn chung $\lim a_n = \lim b_n = M(a_0, b_0)$ (gọi là $\operatorname{AGM}(a_0, b_0)$).

### 2.4. Định Lý Toeplitz (Tổng Trọng Số Tam Giác)

> [!theorem] **Định lý Toeplitz**
> Cho mảng trọng số thực $p_{n,k} \ge 0$ ($1 \le k \le n$) thỏa mãn:
> 1. $\sum_{k=1}^n p_{n,k} = 1$ với mọi $n$.
> 2. Với mỗi $k$ cố định, $\lim_{n \to \infty} p_{n,k} = 0$.
>
> Khi đó nếu $\lim_{n \to \infty} x_n = L$, thì $\lim_{n \to \infty} \sum_{k=1}^n p_{n,k} x_k = L$.

---

## 3. QUY TRÌNH KHẢO SÁT DÃY TRUY HỒI (CHEATSHEET)

| Bước | Hành động | Công cụ kiểm tra |
|---|---|---|
| 1 | **Tìm điểm bất động** $L = f(L)$ và miền bất biến $I$ ($f(I) \subseteq I$) | Giải $f(x) = x$, kiểm tra $x_n \in I$ bằng quy nạp |
| 2 | **Xét chiều biến thiên của $f$** trên $I$ | Tính $f'(x)$: cùng dấu $+$ (đồng biến), $-$ (nghịch biến), hay $|f'(x)| \le q < 1$ (co) |
| 3 | **Chọn chiến lược chứng minh hội tụ** | $f' \ge 0 \to$ đơn điệu + chặn; $f' \le 0 \to$ dãy con chẵn-lẻ; $|f'| \le q < 1 \to$ ánh xạ co; dạng phân thức đẹp $\to$ đổi biến $\frac{x_n-a}{x_n+a}$ |
| 4 | **Tìm tốc độ tiệm cận** (nếu đề hỏi $\lim n^\alpha (x_n - L)$) | Đặt $y_n = x_n - L \to 0$, tìm $p$ sao cho $y_{n+1}^{-p} - y_n^{-p} \to c \neq 0$, rồi dùng [[Pattern-GT-Cesaro-Stolz]] |

---

## 4. CẠM BẪY THƯỜNG GẶP

> [!warning] **Sai lầm thường gặp**
> - ❌ **Nhầm dấu $x_2 - x_1$ thành tính đơn điệu khi $f$ nghịch biến**: Nếu $f' < 0$ mà $x_2 > x_1$, dãy **không tăng** mà dao động xen kẽ quanh $L$!
> - ❌ **Khi $f' < 0$, chỉ giải $f(L) = L$ rồi kết luận $\lim x_{2n} = \lim x_{2n+1} = L$**: SAI! Phải giải $f(f(x)) = x$ để loại trừ chu kỳ 2 ($f(\alpha) = \beta \neq \alpha$, $f(\beta) = \alpha$). Ví dụ: $f(x) = \frac{1}{x}$ hay $f(x) = 1 - x$ có vô số chu kỳ 2.
> - ❌ **Quên kiểm tra giới hạn có thuộc miền xác định của $f$ không** (ví dụ $x_n > 0$ hội tụ về $L = 0$ nhưng $f(x) = \frac{1}{x}$ không liên tục tại $0$).
> - ❌ **Dãy cho bởi tổng $\sum_{k=1}^n x_k = \phi(n, x_n)$ quên xét chỉ số biên $n = 1$** khi lấy hiệu $S_n - S_{n-1} = x_n$.

---

## 5. VÍ DỤ MINH HỌA NHANH

**Ví dụ 1**: Cho $x_1 = 2025$ và $x_{n+1} = \dfrac{x_n^3 + 12 x_n}{3 x_n^2 + 4}$. Tìm $\lim_{n \to \infty} x_n$.
> **Giải**:
> Đây chính là dạng chuẩn với $a = 2$ (vì $3 a^2 = 12, a^2 = 4$). Đặt $y_n = \frac{x_n - 2}{x_n + 2}$:
> $$ y_{n+1} = \frac{(x_n^3 + 12 x_n) - 2(3x_n^2 + 4)}{(x_n^3 + 12 x_n) + 2(3x_n^2 + 4)} = \frac{(x_n - 2)^3}{(x_n + 2)^3} = y_n^3 $$
> Suy ra $y_n = y_1^{3^{n-1}}$. Vì $x_1 = 2025 > 0 \Rightarrow |y_1| = \frac{2023}{2027} < 1 \Rightarrow y_n \to 0 \Rightarrow x_n = 2\frac{1+y_n}{1-y_n} \to 2$.

---

## 6. LIÊN KẾT

- **File bài tập**: [[Pattern-Ex-GT-Recurrence-Sequences]]
- **MOC liên quan**: [[01-MOC-Giai-Tich]]
- **Pattern bổ trợ**: [[Pattern-GT-Cesaro-Stolz]], [[Pattern-GT-Fixed-Point]]
- **Nguồn PDF**: ![[olympic notes/2026/pdf_sources/một số loại dãy quan trọng (1).pdf]], ![[olympic notes/tong hop bai giang/pdf_sources/A collection of limits.pdf]]
- **Kỷ yếu**: [[ky-yeu-olp]]
