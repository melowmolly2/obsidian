---
title: Bất Đẳng Thức Tích Phân Trong Các Kỳ Thi Olympic Toán Sinh Viên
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
  - "[[BDT tich phan 2]]"
  - "[[bai giang ve ham so]]"
source: olympic notes/tong hop bai giang/BDT tich phan 1.pdf
author: Đào Thị Kim Chi (Trường Đại học Phú Yên)
published: Tạp Chí Khoa Học 18, 2018
---

# 📐 Bất Đẳng Thức Tích Phân Trong Các Kỳ Thi Olympic Toán Sinh Viên

> **Nguồn**: Bài báo khoa học - Tạp Chí Khoa Học 18, 2018
> **Tác giả**: Đào Thị Kim Chi (ĐH Phú Yên)
> **Nội dung**: Phân tích các dạng bất đẳng thức tích phân xuất hiện trong Olympic Toán SV, phương pháp giải, 8 ví dụ minh họa
> **Mức độ**: Nâng cao - Chuyên sâu (chuẩn Olympic QG, IMC)

---

## 📖 1. GIỚI THIỆU

Bất đẳng thức tích phân **không xuất hiện thường xuyên** nhưng luôn là bài toán có nhiều cách giải thông minh, không có cách giải chung - mỗi bài một cách giải đặc trưng riêng, đòi hỏi thủ thuật khéo léo.

### Các phương pháp chứng minh chính:
1. **Bất đẳng thức Cauchy-Schwarz (Bunyakovsky)**: $(\int fg)^2 \le \int f^2 \int g^2$
2. **Bất đẳng thức Hölder**: $\int |fg| \le (\int |f|^p)^{1/p} (\int |g|^q)^{1/q}$ ($1/p+1/q=1$)
3. **Bất đẳng thức Minkowski**: $(\int |f+g|^p)^{1/p} \le (\int |f|^p)^{1/p} + (\int |g|^p)^{1/p}$
4. **Bất đẳng thức Jensen**: $\phi(\int f) \le \int \phi(f)$ ($\phi$ lồi)
5. **Định giá trị trung bình thứ 2 (Cauchy)**: $\frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(\xi)}{g'(\xi)}$
6. **Phương pháp phản chứng**
7. **Mối liên hệ đạo hàm - tích phân** (Leibniz rule, FTC)
8. **Đổi biến thông minh** ($x \to a+b-x$, $x \to 1/x$, lượng giác...)

---

## 🎯 CÁC VÍ DỤ MINH HỌA (TỪ BÀI BÁO)

### Bài 1: Olympic 1998
> **Đề bài**: Cho $f: [0,1] \to \mathbb{R}$ liên tục. CMR: $\int_0^1 f^2(x)dx \ge 4\left(\int_0^1 xf(x)dx\right)^2$.

**Lời giải**: 
- Đặt $g(x) = f(x) - 2\int_0^1 tf(t)dt$.
- $\int_0^1 g(x)dx = 0$.
- $\int_0^1 g^2 \ge 0 \Rightarrow \int f^2 - 4(\int xf)^2 \ge 0$.

---

### Bài 2: Olympic 1999
> **Đề bài**: $f \in C[0,1]$, $f(x) \ge 0$, $\int_0^1 f = 1$. CMR $\int_0^1 xf(x)dx \cdot \int_0^1 \frac{f(x)}{x}dx \ge 1$.

**Lời giải**: Cauchy-Schwarz
$$1 = \left(\int_0^1 f(x)dx\right)^2 = \left(\int_0^1 \sqrt{xf(x)} \cdot \sqrt{\frac{f(x)}{x}} dx\right)^2 \le \left(\int_0^1 xf\right)\left(\int_0^1 \frac{f}{x}\right)$$

---

### Bài 3: Olympic 2000
> **Đề bài**: $f \in C^1[0,1]$, $f(0)=f(1)=0$. CMR $\int_0^1 f^2(x)dx \le \frac1{\pi^2}\int_0^1 f'^2(x)dx$.

**Lời giải**: Bất đẳng thức **Wirtinger** (bản Poincaré).
- Phát triển Fourier sine: $f(x) = \sum_{n=1}^\infty a_n\sin(n\pi x)$.
- Parseval: $\int_0^1 f^2 = \frac12\sum a_n^2$, $\int_0^1 f'^2 = \frac{\pi^2}2\sum n^2 a_n^2 \ge \frac{\pi^2}2\sum a_n^2 = \pi^2\int_0^1 f^2$.

---

### Bài 4: Olympic 2001
> **Đề bài**: $f \in C[0,1]$, $\int_0^1 f = 0$. CMR $\int_0^1 f^2(x)dx \ge \pi^2\left(\int_0^1 xf(x)dx\right)^2$.

**Lời giải**: Fourier sine series.
- $f(x) = \sum a_n\sin(n\pi x)$.
- $\int_0^1 xf(x)dx = \sum a_n\frac{(-1)^{n+1}}{n\pi}$.
- Cauchy-Schwarz: $(\int xf)^2 \le (\sum \frac{a_n^2}{n^2\pi^2})(\sum \frac{1}{n^2}) \le \frac1{\pi^2}\int f^2 \cdot \frac{\pi^2}6$... Cần tinh chỉnh.

---

### Bài 5: Olympic 2002
> **Đề bài**: $f \in C[0,1]$, $f(x) \ge 0$. CMR $\int_0^1 f^2(x)dx \ge 3\left(\int_0^1 xf(x)dx\right)^2$.

**Lời giải**: Dùng Cauchy-Schwarz với trọng số phù hợp.

---

### Bài 6: Olympic 2003
> **Đề bài**: Tìm $\min \int_0^1 (f'(x))^2dx$ với $f(0)=0, f(1)=1$.

**Lời giải**: Bất đẳng thức Cauchy-Schwarz:
$$1 = (f(1)-f(0))^2 = \left(\int_0^1 f'(x)dx\right)^2 \le \int_0^1 1^2dx \cdot \int_0^1 f'^2dx = \int_0^1 f'^2dx$$
Đẳng thức khi $f'(x) = hằng số \Rightarrow f(x) = x$. Min = 1.

---

### Bài 7: Tìm giá trị lớn nhất (Ví 7)
> **Đề bài**: Tìm $\max \int_0^1 f(x)dx$ với $f$ liên tục, dương trên $[0,1]$ thỏa mãn điều kiện nào đó (xem PDF gốc).

**Lời giải**: Dùng **bất đẳng thức Hölder**:
$$\int_0^1 |fg| \le \left(\int_0^1 |f|^p\right)^{1/p} \left(\int_0^1 |g|^q\right)^{1/q}, \quad \frac1p+\frac1q=1$$

---

### Bài 8: Hàm giảm (Ví 8)
> **Đề bài**: Chứng minh bất đẳng thức liên quan đến hàm giảm.

**Lời giải**: Đặt hàm phụ, dùng **định giá trị trung bình thứ 2 (Cauchy)**:
$$\frac{f(b)-f(a)}{g(b)-g(a)} = \frac{f'(\xi)}{g'(\xi)}$$

---

## 🔑 TÓM TẮT CÁC BẤT ĐẲNG THỨC "MUST-MEMORIZE"

| # | Tên | Công thức | Điều kiện | Ứng dụng Olympic |
|---|-----|-----------|-----------|------------------|
| 1 | **Cauchy-Schwarz (Bunyakovsky)** | $(\int fg)^2 \le \int f^2 \int g^2$ | $f,g \in L^2$ | ~80% bài BDT tích phân |
| 2 | **Hölder** | $\int \vert fg\vert \le \|f\|_p \|g\|_q$ | $1/p+1/q=1$ | Lũy thừa $p \neq 2$ |
| 3 | **Minkowski** | $\|f+g\|_p \le \|f\|_p + \|g\|_p$ | $p \ge 1$ | Bất đẳng thức tam giác $L^p$ |
| 4 | **Jensen** | $\phi(\int f) \le \int \phi(f)$ | $\phi$ lồi | Hàm mũ, log, lũy thừa |
| 5 | **Wirtinger / Poincaré** | $\int_0^1 f^2 \le \frac1{\pi^2}\int_0^1 f'^2$ | $f(0)=f(1)=0$ | Bài 3, 4, 2010 B5, 2011 B4 |
| 6 | **Chebyshev** | $\int fg \ge \int f \int g$ | $f,g$ cùng đơn điệu | Sắp xếp, trọng số |
| 7 | **Young** | $ab \le \frac{a^p}p + \frac{b^q}q$ | $1/p+1/q=1$ | Tách tích phân |
| 8 | **Grüss** | $\vert\int fg - \int f \int g\vert \le \frac14(M-m)(N-n)$ | $m\le f\le M, n\le g\le N$ | Ước lượng sai số |

---

## 🎯 KỸ THUẬT GIẢI BÀI TOÁN BDT TÍCH PHÂN (QUY TRÌNH)

```
Cho bất đẳng thức tích phân cần CMR:
    │
    ├─> Xác định dạng: Cauchy-Schwarz? Hölder? Jensen? Wirtinger? Khác?
    │
    ├─> Nếu có đạo hàm (f', f'') → Xét Wirtinger / Poincaré / Tích phân từng phần
    │
    ├─> Nếu có điều kiện $\int f = 0$ hoặc $\int f = 1$ → Chuẩn hóa, dùng Cauchy-Schwarz
    │
    ├─> Nếu hàm lồi/ lõm xuất hiện → Jensen
    │
    ├─> Nếu có $x, 1/x, \sqrt{x}$ trong tích phân → Đổi biến $x \to 1/x$ hoặc Cauchy-Schwarz có trọng số
    │
    ├─> Nếu dạng $\int f^2 \ge C(\int xf)^2$ → Fourier series / Tìm hàm cực trị
    │
    ├─> Nếu cần tìm Min/Max của $\int F(f,f')$ → Biến phân (Euler-Lagrange) hoặc Cauchy-Schwarz
    │
    └─> Thử các phương pháp theo thứ tự ưu tiên:
        1. Cauchy-Schwarz (phổ biến nhất)
        2. Hölder (khi có lũy thừa p,q)
        3. Tích phân từng phần + FTC
        4. Đổi biến đối xứng $x \to a+b-x$
        5. Định giá trị trung bình (Cauchy/Lagrange)
        6. Phân tích Fourier (khi điều kiện biên)
        7. Phản chứng
```

---

## 🔗 LIÊN KẾT CHÉO

| MOC / Note | Nội dung liên quan |
|------------|-------------------|
| [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]] | MOC Giải tích - Phần tích phân |
| [[Tai Lieu Giai Tich]] | Lý thuyết Giải tích 3 chương |
| [[giai tich 2006-2012]] | 35 bài Olympic Giải tích (có BDT tích phân) |
| [[BDT tich phan 2]] | Bất đẳng thức tích phân chuyên đề 2 |
| [[bai giang ve ham so]] | Bài giảng hàm số (Taylor, GTTB) |
| [[bai giang dai so - KTQD]] | Bài giảng Đại số (Cauchy-Schwarz ma trận) |

---

## 📝 GHI CHÚ CÁ NHÂN (Điền khi ôn)

```
• SỐ TRANG PDF: ~15 trang (bài báo khoa học ngắn gọn, súc tích)
  - 8 ví dụ minh họa đầy đủ lời giải
  - Tập trung vào tư duy, phương pháp chứ không phải kho bài tập

• TOP 8 VÍ DỤ OLP TRONG BÀI BÁO:
  1. OLP 1998: $\int f^2 \ge 4(\int xf)^2$ - Cauchy-Schwarz + hàm phụ
  2. OLP 1999: $\int xf \cdot \int f/x \ge 1$ - Cauchy-Schwarz căn thức
  3. OLP 2000: $\int f^2 \le \frac1{\pi^2}\int f'^2$ - Wirtinger (Fourier)
  4. OLP 2001: $\int f^2 \ge \pi^2(\int xf)^2$ - Fourier + Cauchy-Schwarz
  5. OLP 2002: $\int f^2 \ge 3(\int xf)^2$ - Cauchy-Schwarz trọng số
  6. OLP 2003: Min $\int f'^2$ với $f(0)=0,f(1)=1$ - Cauchy-Schwarz cơ bản
  7. Ví 7: Max $\int f$ - Hölder
  8. Ví 8: Hàm giảm - Định GTTB thứ 2 (Cauchy)

• 5 PHƯƠNG PHÁP CHỨNG MINH CHÍNH (THEO THỨ TỰ ƯU TIÊN):
  1. **Cauchy-Schwarz** - Dùng cho 70-80% bài
  2. **Hölder** - Khi có lũy thừa $p \neq 2$
  3. **Tích phân từng phần + FTC** - Khi có đạo hàm
  4. **Đổi biến đối xứng** $x \to a+b-x$ - Bất đẳng thức đối xứng
  5. **Fourier / Wirtinger** - Khi có điều kiện biên $f(0)=f(1)=0$

• CÁM BẪY THƯỜNG GẶP:
  - Cauchy-Schwarz: $\int fg \le \sqrt{\int f^2 \int g^2}$ (KHÔNG có tuyệt đối giá trị nếu $f,g$ cùng dấu)
  - Wirtinger: CHỈ đúng khi $f(0)=f(1)=0$ (hoặc điều kiện biên tương tự)
  - Hölder: CẦN $1/p+1/q=1$, $p,q>1$
  - Jensen: $\phi$ lồi $\Rightarrow \phi(\int f) \le \int \phi(f)$ (dấu ngược nếu lõm)
  - Tích phân từng phần: CẦN $f,g$ khả vi, kiểm tra điều kiện biên
  - Đổi biến $x \to 1/x$: CẦN đổi giới hạn tích phân

• CÔNG THỨC PHẢI THUỘC LÒNG (TỪ BÀI BÁO NÀY):
  - $\int_0^1 f^2 \ge 4(\int_0^1 xf)^2$ (OLP 1998)
  - $\int_0^1 xf \cdot \int_0^1 f/x \ge (\int_0^1 f)^2 = 1$ (OLP 1999)
  - $\int_0^1 f^2 \le \frac1{\pi^2}\int_0^1 f'^2$ ($f(0)=f(1)=0$) - Wirtinger
  - $\int_0^1 f^2 \ge \pi^2(\int_0^1 xf)^2$ ($\int_0^1 f=0$) - OLP 2001
  - $\min_{f(0)=0,f(1)=1} \int_0^1 f'^2 = 1$ (OLP 2003)
  - Cauchy-Schwarz: $(\int fg)^2 \le \int f^2 \int g^2$
  - Hölder: $\int |fg| \le (\int |f|^p)^{1/p}(\int |g|^q)^{1/q}$

• THỜI GIAN ƯỚC LƯỢNG: 2-3 ngày (nắm vững 8 ví dụ + 5 phương pháp), 1 ngày (ôn tập nhanh)
```