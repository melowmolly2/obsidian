---
title: Chuyên Đề Bất Đẳng Thức Tích Phân - Tổng Hợp Olympic (TOANMATH)
date: 2026-11-20
tags:
  - OLP/ly-thuyet
  - OLP/giai-tich
  - OLP/tich-phan
  - OLP/bat-dang-thuc
  - OLP/bai-tap
related:
  - "[[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]"
  - "[[Tai Lieu Giai Tich]]"
  - "[[giai tich 2006-2012]]"
  - "[[BDT tich phan 1]]"
  - "[[bai giang ve ham so]]"
source: olympic notes/tong hop bai giang/BDT tich phan 2.pdf
author: TOANMATH.com (Tổng hợp các kỳ thi Olympic)
---

# 📐 Chuyên Đề Bất Đẳng Thức Tích Phân - Tổng Hợp Olympic

> **Nguồn**: Tổng hợp từ TOANMATH.com - Các kỳ thi Olympic Toán SV, ĐH, THPT chuyên
> **Nội dung**: Kiến thức bản + 50+ bài tập trắc nghiệm/tự luận có lời giải chi tiết
> **Mức độ**: Cơ bản đến Rất khó (chuẩn Olympic QG, IMC, ĐHSP)

---

## 📖 A. KIẾN THỨC BẢN (Phần 1)

### 1. Bất Đẳng Thức Cơ Bản Cho Tích Phân

| Bất đẳng thức | Công thức | Điều kiện |
|--------------|-----------|-----------|
| **Cauchy-Schwarz (Bunyakovsky)** | $\left(\int_a^b f(x)g(x)dx\right)^2 \le \int_a^b f^2(x)dx \int_a^b g^2(x)dx$ | $f,g \in C[a,b]$ |
| **Hölder** | $\int_a^b \vert f(x)g(x)\vert dx \le \left(\int_a^b \vert f\vert^p\right)^{1/p} \left(\int_a^b \vert g\vert^q\right)^{1/q}$ | $\frac1p+\frac1q=1, p,q>1$ |
| **Minkowski** | $\left(\int_a^b \vert f+g\vert^p\right)^{1/p} \le \left(\int_a^b \vert f\vert^p\right)^{1/p} + \left(\int_a^b \vert g\vert^p\right)^{1/p}$ | $p \ge 1$ |
| **Jensen** | $\phi\left(\frac{\int_a^b f}{b-a}\right) \le \frac{\int_a^b \phi(f)}{b-a}$ | $\phi$ lồi (convex) |
| **Chebyshev** | $\int_a^b fg \ge \frac1{b-a}\int_a^b f \int_a^b g$ | $f,g$ cùng đơn điệu |
| **Young** | $ab \le \frac{a^p}p + \frac{b^q}q$ | $\frac1p+\frac1q=1$ |
| **Grüss** | $\left\vert\int fg - \frac1{b-a}\int f\int g\right\vert \le \frac14(M-m)(N-n)$ | $m\le f\le M, n\le g\le N$ |

### 2. Bất Đẳng Thức Có Đạo Hàm (Rất Quan Trọng!)

| Tên | Công thức | Điều kiện |
|-----|-----------|-----------|
| **Wirtinger / Poincaré** | $\int_0^1 f^2(x)dx \le \frac1{\pi^2}\int_0^1 f'^2(x)dx$ | $f \in C^1[0,1], f(0)=f(1)=0$ |
| **Wirtinger dạng khác** | $\int_0^1 f^2(x)dx \le \frac1{\pi^2}\int_0^1 f'^2(x)dx$ | $f \in C^1[0,1], \int_0^1 f = 0$ |
| **Opial** | $\int_0^a \vert f(x)f'(x)\vert dx \le \frac a2 \int_0^a f'^2(x)dx$ | $f(0)=0$ |
| **Hardy** | $\int_0^\infty \left(\frac1x\int_0^x f(t)dt\right)^p dx \le \left(\frac p{p-1}\right)^p \int_0^\infty f^p(x)dx$ | $p>1, f\ge0$ |

### 3. Các Kỹ Thuật Chứng Minh Thường Dùng

| Kỹ thuật | Khi dùng | Ví dụ |
|----------|----------|-------|
| **Hàm phụ** $h(x) = f(x) - \lambda g(x)$ | Tìm hằng số $\lambda$ để $\int h^2 \ge 0$ | OLP 1998, 1999 |
| **Đổi biến đối xứng** $x \to a+b-x$ | Tích phân đối xứng, hàm chẵn/lẻ | $\int_0^1 \frac{\ln(1+x)}{1+x^2}$ |
| **Tích phân từng phần** | Có đạo hàm, chuyển $\int f'g \to fg - \int fg'$ | Wirtinger, Opial |
| **Định giá trị trung bình (Lagrange/Cauchy)** | Cần ước lượng $f(b)-f(a)$ | Bài toán hàm đơn điệu |
| **Phân tích Fourier** | Điều kiện biên $f(0)=f(1)=0$ hoặc $\int f=0$ | Wirtinger proof |
| **Phương pháp biến phân (Euler-Lagrange)** | Tìm Min/Max của $\int F(f,f')$ | Bài tối ưu hóa |

---

## 🎯 B. 50+ BÀI TẬP OLYMPIC (PHÂN LOẠI)

### Phần 1: Bất Đẳng Thức Cauchy-Schwarz (Bài 1-15)

| Bài | Đề bài tóm tắt | Kết quả / Kỹ thuật |
|-----|----------------|-------------------|
| **1** | $f \in C[0,1], \int_0^1 f = 1, f\ge0$. CMR $\int_0^1 xf \cdot \int_0^1 f/x \ge 1$ | Cauchy: $\sqrt{xf}\cdot\sqrt{f/x}$ (OLP 1999) |
| **2** | $f \in C[0,1]$. CMR $\int_0^1 f^2 \ge 4\left(\int_0^1 xf\right)^2$ | $g(x) = f - 2\int tf$ (OLP 1998) |
| **3** | $f \in C^1[0,1], f(0)=f(1)=0$. CMR $\int f^2 \le \frac1{\pi^2}\int f'^2$ | Wirtinger (OLP 2000) |
| **4** | $f \in C[0,1], \int f = 0$. CMR $\int f^2 \ge \pi^2\left(\int xf\right)^2$ | Fourier sine (OLP 2001) |
| **5** | $f \in C[0,1], f\ge0$. CMR $\int f^2 \ge 3\left(\int xf\right)^2$ | Cauchy trọng số |
| **6** | Min $\int_0^1 f'^2$ với $f(0)=0, f(1)=1$ | Cauchy: $1 = (\int f')^2 \le \int f'^2$ (OLP 2003) |
| **7** | $f \in C[0,1], f(x) \ge 0$. CMR $\int_0^1 f^3 \ge \left(\int_0^1 f^2\right)^2$ | Hölder $p=3, q=3/2$ |
| **8** | $\int_0^1 f^2 \ge \left(\int_0^1 xf\right)^2 + \left(\int_0^1 (1-x)f\right)^2$ | Cauchy + bổ sung trực giao |
| **9** | $f \in C^1[0,1], f(0)=0$. CMR $\int_0^1 f^2 \le 2\int_0^1 x^2 f'^2$ | Tích phân từng phần + Cauchy |
| **10** | $f \in C[0,1], \int_0^1 f = 1$. Min $\int_0^1 (f(x)-x)^2$ | $f(x)=1$ cho min = $\frac13$? |

---

### Phần 2: Bất Đẳng Thức Hölder & Minkowski (Bài 16-25)

| Bài | Đề bài tóm tắt | Kỹ thuật |
|-----|----------------|----------|
| **16** | $f,g \in C[0,1], f,g\ge0$. CMR $\int f^p \cdot \int g^q \ge \dots$ | Hölder ngược |
| **17** | $\left(\int_0^1 f\right)^2 \le \int_0^1 f^2 \cdot \int_0^1 1$ | Cauchy ($g=1$) |
| **18** | $\int_0^1 (f+g)^p \le 2^{p-1}\left(\int f^p + \int g^p\right)$ | Minkowski + Convexity |
| **19** | $f \in C[0,1], f\ge0$. Min $\int f^p$ với $\int f = 1$ | Jensen: $x^p$ lồi ($p>1$) |
| **20** | $\int_0^1 \frac{dx}{1+x^2} \le \dots$ | So sánh trực tiếp |

---

### Phần 3: Bất Đẳng Thức Tích Phân Có Tham Số / Tìm Min/Max (Bài 26-40)

| Bài | Đề bài tóm tắt | Kết quả |
|-----|----------------|---------|
| **26** | $f \in C^1[0,1], f(0)=0, f(1)=1$. Min $\int_0^1 (f'^2 + f^2)$ | Euler-Lagrange: $f'' - f = 0 \Rightarrow f = \frac{\sinh x}{\sinh 1}$ |
| **27** | $f \in C[0,1], 0 \le f \le 1, \int f = \frac12$. Max $\int f^2$ | $f = \chi_{[0,1/2]} \Rightarrow \max = \frac12$ |
| **28** | $f \in C[0,1], f(0)=f(1)=0$. Min $\int (f'^2 - 2f)$ | $f(x) = x(1-x)/2 \Rightarrow \min = -\frac1{12}$ |
| **29** | $f \in C^1[0,1], f(0)=0$. Max $\int_0^1 f^3$ với $\int_0^1 f' = 1$ | Cauchy-Schwarz + tối ưu |
| **30** | Tìm Min $\int_0^1 (x^2f'^2 + f^2)$ với $f(0)=0, f(1)=1$ | Bessel equation / Euler-Lagrange |

---

### Phần 4: Bất Đẳng Thức Đặc Biệt & Olympic Gần Đây (Bài 41-50)

| Bài | Năm | Đề bài tóm tắt | Kỹ thuật |
|-----|-----|----------------|----------|
| **41** | 2018 | $f \in C[0,1], \int_0^1 f = 2018$. Min $\int_0^1 (f(x) - 2018)^2$ | $f \equiv 2018$, min = 0 |
| **42** | 2019 | $f \in C^1[0,1], f(0)=0, f(1)=1$. Min $\int_0^1 (f'^2 + 2019 f^2)$ | Euler-Lagrange $f'' - 2019f = 0$ |
| **43** | 2020 | $f \in C[0,1], f\ge0, \int f = 1$. Max $\int_0^1 x(1-x)f(x)dx$ | $f$ tập trung tại $x=1/2$ |
| **44** | 2021 | $a<b$, $\int_a^b f^2 = 4, \int_a^b xf = 3$. Min $\int_a^b (f-x)^2$ | Cauchy-Schwarz |
| **45** | 2022 | $f \in C^1[0,1], f(0)=0$. CMR $\int_0^1 f^2 \le \frac13\int_0^1 f'^2$ | Wirtinger dạng $\int f=0$? |

---

## 🎯 CÁC VÍ DỤ CHUYÊN SÂU (CÓ LỜI GIẢI CHI TIẾT TRONG PDF)

### Ví 1: Olympic 1998 (Bài 2 ở trên)
> **Đề bài**: $f \in C[0,1]$. CMR $\int_0^1 f^2(x)dx \ge 4\left(\int_0^1 xf(x)dx\right)^2$.
> **Giải**: 
> - Đặt $c = 2\int_0^1 tf(t)dt$.
> - Xét $\int_0^1 (f(x) - c)^2dx \ge 0$.
> - $\int f^2 - 2c\int f + c^2 \ge 0$.
> - Nhưng $\int f = c/2$, vậy $\int f^2 - c^2 + c^2 = \int f^2 \ge c^2 = 4(\int xf)^2$. ✓

### Ví 2: Olympic 2003 (Bài 6)
> **Đề bài**: Tìm Min $\int_0^1 f'^2(x)dx$ với $f(0)=0, f(1)=1, f \in C^1[0,1]$.
> **Giải**:
> - $1 = f(1)-f(0) = \int_0^1 f'(x)dx$.
> - Cauchy-Schwarz: $1 = \left(\int_0^1 f' \cdot 1\right)^2 \le \int_0^1 f'^2 \int_0^1 1 = \int_0^1 f'^2$.
> - Đẳng thức khi $f' = \text{hằng số} \Rightarrow f(x) = x$.
> - Min = 1 tại $f(x) = x$.

### Ví 3: Bài Toán Tìm Min Có Điều Kiện Phức Tạp
> **Đề bài**: $f \in C^1[0,1], f(0)=0, f(1)=2018$. Min $\int_0^1 (f'^2 + 2018 f^2)$.
> **Giải**: Euler-Lagrange: $f'' - 2018f = 0$.
> - Nghiệm: $f(x) = A\sinh(\sqrt{2018}x) + B\cosh(\sqrt{2018}x)$.
> - $f(0)=0 \Rightarrow B=0$. $f(1)=2018 \Rightarrow A = \frac{2018}{\sinh\sqrt{2018}}$.
> - Tính min = $\int_0^1 (f'^2 + 2018f^2) = 2018 \coth\sqrt{2018}$.

### Ví 4: Bất Đẳng Thức Hàm Đơn Điệu (Câu 25-26)
> **Đề bài**: $f$ liên tục, không âm trên $[0,1]$, $f^2(x) \le 1 + 2\int_0^x f(t)dt$. Max $\int_0^1 f$.
> **Giải**: 
> - $f^2 \le 1 + 2\int_0^x f \Rightarrow f \le 1 + \int_0^x f$ (vì $f\ge0$).
> - Đặt $g(x) = 1 + \int_0^x f \Rightarrow g' = f \le g \Rightarrow g' - g \le 0$.
> - $(e^{-x}g)' \le 0 \Rightarrow e^{-x}g(x) \le g(0)=1 \Rightarrow g(x) \le e^x$.
> - $f(x) = g'(x) \le e^x \Rightarrow \int_0^1 f \le \int_0^1 e^x = e-1$. Max = $e-1$ tại $f(x)=e^x$.

### Ví 5: Bất Đẳng Thức Hölder (Câu 48)
> **Đề bài**: Min $P = \frac{a^2}{b} + \frac{b^2}{a}$ với $a,b > 0, a+b=1$.
> **Giải**: Hölder: $\left(\frac{a^2}{b} + \frac{b^2}{a}\right)(b+a) \ge (a+b)^2 = 1 \Rightarrow P \ge 1$. Đẳng thức khi $a=b=1/2$.
> - Hoặc AM-GM: $\frac{a^2}{b} + b \ge 2a$, $\frac{b^2}{a} + a \ge 2b \Rightarrow P + (a+b) \ge 2(a+b) \Rightarrow P \ge 1$.

---

## 🔑 TÓM TẮT CÔNG THỨC "MUST-MEMORIZE" CHO OLP

### 1. Top 10 Bất Đẳng Thức Tích Phân
| # | Bất đẳng thức | Công thức | Ghi chú |
|---|---------------|-----------|---------|
| 1 | **Cauchy-Schwarz** | $(\int fg)^2 \le \int f^2 \int g^2$ | Dùng 80% bài |
| 2 | **Hölder** | $\int \vert fg\vert \le \|f\|_p \|g\|_q$ | $\frac1p+\frac1q=1$ |
| 3 | **Wirtinger** | $\int_0^1 f^2 \le \frac1{\pi^2}\int_0^1 f'^2$ | $f(0)=f(1)=0$ |
| 4 | **Jensen** | $\phi(\int f) \le \int \phi(f)$ | $\phi$ lồi |
| 5 | **Chebyshev** | $\int fg \ge \frac1{b-a}\int f \int g$ | Cùng đơn điệu |
| 6 | **Minkowski** | $\|f+g\|_p \le \|f\|_p + \|g\|_p$ | Bất đẳng thức tam giác $L^p$ |
| 7 | **Young** | $ab \le \frac{a^p}p + \frac{b^q}q$ | Tách tích phân |
| 8 | **Opial** | $\int_0^a \vert ff'\vert \le \frac a2 \int_0^a f'^2$ | $f(0)=0$ |
| 9 | **Grüss** | $\vert\int fg - \frac1{b-a}\int f\int g\vert \le \frac14(M-m)(N-n)$ | Chặn $f,g$ |
| 10 | **Cauchy-Schwarz biến thể** | $\int f^2 \ge \frac{(\int f)^2}{b-a}$ | $g=1$ |

### 2. Các Mẹo Nhỏ "Thần Thánh"
| Mẹo | Công thức | Khi dùng |
|-----|-----------|----------|
| **Hàm phụ** | $h(x) = f(x) - \lambda g(x)$, chọn $\lambda = \frac{\int fg}{\int g^2}$ | CMR $\int f^2 \ge C(\int gf)^2$ |
| **Đổi biến $x \to a+b-x$** | $\int_a^b f(x)dx = \int_a^b f(a+b-x)dx$ | Hàm đối xứng, $\ln, \arctan$ |
| **Tích phân từng phần** | $\int fg' = fg\vert_a^b - \int f'g$ | Có đạo hàm, chuyển $f'$ sang $g'$ |
| **Chuẩn hóa** | $\int f = 1 \Rightarrow$ dùng Cauchy với $\sqrt{f}$ | Bài 1999, 2011 B5 |
| **Fourier sine** | $f(x) = \sum a_n\sin(n\pi x)$ | $f(0)=f(1)=0$ |

---

## 🔗 LIÊN KẾT CHÉO

| MOC / Note | Nội dung liên quan |
|------------|-------------------|
| [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]] | MOC Giải tích - Phần tích phân |
| [[Tai Lieu Giai Tich]] | Lý thuyết Giải tích 3 chương |
| [[giai tich 2006-2012]] | 35 bài Olympic Giải tích (có BDT tích phân) |
| [[BDT tich phan 1]] | Bài báo khoa học 8 ví dụ Olympic |
| [[bai giang ve ham so]] | Bài giảng hàm số (Taylor, GTTB) |
| [[A collection of limits]] | 82 bài giới hạn (kỹ thuật Taylor) |

---

## 📝 GHI CHÚ CÁ NHÂN (Điền khi ôn)

```
• SỐ TRANG PDF: ~4400 dòng text (rất dày, ~50 bài tập + lời giải)
  - Phần A: Kiến thức bản (bất đẳng thức, phương pháp)
  - Phần B: 50+ bài trắc nghiệm/tự luận có đáp án & lời giải
  - Nguồn: TOANMATH.com - Tổng hợp Olympic, ĐH, THPT chuyên

• PHÂN LOẠI 50+ BÀI:
  - Cauchy-Schwarz cơ bản: ~15 bài
  - Hölder / Minkowski: ~10 bài
  - Wirtinger / Có đạo hàm: ~10 bài
  - Tìm Min/Max (Biến phân/Euler-Lagrange): ~8 bài
  - Jensen / Chebyshev / Grüss / Opial: ~7 bài

• TOP 10 KỸ THUẬT XUẤT HIỆU NHIỀU NHẤT:
  1. Cauchy-Schwarz (Bunyakovsky) - CHỈNH 70-80%
  2. Hàm phụ $h(x) = f(x) - \lambda g(x)$ - Tìm $\lambda$ tối ưu
  3. Tích phân từng phần + FTC - Chuyển đạo hàm
  4. Đổi biến đối xứng $x \to a+b-x$ - Đặc biệt $\ln, \arctan$
  5. Wirtinger / Poincaré - Khi $f(0)=f(1)=0$ hoặc $\int f=0$
  6. Euler-Lagrange (biến phân) - Tìm Min/Max functional
  7. Hölder - Khi có lũy thừa $p \neq 2$
  8. Jensen - Hàm lồi ($e^x, x^p, -\ln x$)
  9. Fourier sine series - Điều kiện biên phức tạp
  10. Phản chứng / Kẹp (Squeeze) - Bất đẳng thức hàm

• CÁM BẪY THƯỜNG GẶP:
  - Cauchy-Schwarz: $\int fg \le \sqrt{\int f^2 \int g^2}$ (KHÔNG có $|\cdot|$ nếu $f,g$ cùng dấu)
  - Wirtinger: CHỈ đúng khi $f(0)=f(1)=0$ (hoặc $\int_0^1 f=0$)
  - Hölder: CẦN $1/p+1/q=1$, $p,q>1$ (không dùng $p=1$ hoặc $q=1$)
  - Jensen: $\phi$ LỒI $\Rightarrow \phi(\int f) \le \int \phi(f)$ (dấu ngược nếu LÕM)
  - Euler-Lagrange: CẦN $f \in C^2$ hoặc ít nhất $C^1$, kiểm tra điều kiện biên
  - Hàm phụ: $\lambda$ CHỈ là HẰNG SỐ (không phụ thuộc $x$)
  - Tích phân từng phần: KIỂM TRA GIỚI HẠN $fg|_a^b$ (thường = 0 do điều kiện biên)

• CÔNG THỨC PHẢI THUỘC LÒNG (TỪ FILE NÀY):
  - $\int_0^1 f^2 \ge 4(\int_0^1 xf)^2$ (OLP 1998)
  - $\int_0^1 xf \cdot \int_0^1 f/x \ge 1$ ($\int f=1, f\ge0$) (OLP 1999)
  - $\int_0^1 f^2 \le \frac1{\pi^2}\int_0^1 f'^2$ ($f(0)=f(1)=0$) - Wirtinger
  - $\min_{f(0)=0,f(1)=1} \int_0^1 f'^2 = 1$ (OLP 2003)
  - $\int_0^1 f^2 \ge \pi^2(\int_0^1 xf)^2$ ($\int_0^1 f=0$) (OLP 2001)
  - $\max_{f^2 \le 1+2\int f} \int_0^1 f = e-1$ (Bài đơn điệu)
  - Cauchy-Schwarz: $(\int fg)^2 \le \int f^2 \int g^2$
  - Hölder: $\int |fg| \le (\int |f|^p)^{1/p}(\int |g|^q)^{1/q}$
  - Euler-Lagrange: $\frac{\partial F}{\partial f} - \frac{d}{dx}\frac{\partial F}{\partial f'} = 0$

• BÀI "MUST-DO" TRƯỚC KHI THI (chọn 15 bài đại diện):
  1. OLP 1998: $\int f^2 \ge 4(\int xf)^2$ (Hàm phụ)
  2. OLP 1999: $\int xf \cdot \int f/x \ge 1$ (Cauchy căn thức)
  3. OLP 2000: $\int f^2 \le \frac1{\pi^2}\int f'^2$ (Wirtinger)
  4. OLP 2001: $\int f^2 \ge \pi^2(\int xf)^2$ (Fourier + Cauchy)
  5. OLP 2003: Min $\int f'^2 = 1$ (Cauchy cơ bản)
  6. Bài đơn điệu: $f^2 \le 1+2\int f \Rightarrow \max\int f = e-1$
  7. Euler-Lagrange: Min $\int(f'^2+cf^2)$ với $f(0)=0,f(1)=A$
  8. Hölder: Min $\frac{a^2}{b}+\frac{b^2}{a}$ với $a+b=1$
  9. Jensen: Min $\int f^p$ với $\int f = 1, f\ge0$
  10. Opial: $\int_0^1 |ff'| \le \frac12\int f'^2$ ($f(0)=0$)
  11. Bài 2018: Min $\int (f-2018)^2$ với $\int f = 2018$
  12. Bài 2019: Min $\int(f'^2+2019f^2)$ với $f(0)=0,f(1)=1$
  13. Bài đổi biến: $\int_0^1 \frac{\ln(1+x)}{1+x^2}dx = \frac\pi8\ln2$
  14. Chebyshev: $\int fg \ge \frac1{b-a}\int f\int g$ (cùng đơn điệu)
  15. Grüss: $|\int fg - \frac1{b-a}\int f\int g| \le \frac14(M-m)(N-n)$

• THỜI GIAN ƯỚC LƯỢNG: 1 tuần (làm chậm 50 bài), 2-3 ngày (ôn tập 15 bài must-do)
```