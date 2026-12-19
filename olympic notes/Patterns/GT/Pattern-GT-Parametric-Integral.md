---
title: "[Pattern] Tích Phân Phụ Thuộc Tham Số - Quy Tắc Leibniz, Kỹ Thuật Feynman & Đổi Thứ Tự Tích Phân Fubini"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern] Tích phân có tham số"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Parametric-Integral]]"
  - "[[Pattern-GT-Improper-Integral]]"
  - "[[Pattern-GT-Double-Integral-Change-Order]]"
priority: core
study_status: todo
---

# 📐 TÍCH PHÂN PHỤ THUỘC THAM SỐ (PARAMETRIC INTEGRALS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống phương pháp giải và tính toán các tích phân xác định và tích phân suy rộng thông qua tham số phụ: Quy tắc đạo hàm dưới dấu tích phân Leibniz (cận hằng số và cận biến thiên $a(t), b(t)$), Tiêu chuẩn hội tụ đều Weierstrass $M$-test cho tích phân suy rộng phụ thuộc tham số, Kỹ thuật tích phân Feynman (Feynman's Technique of Integration / Vi phân hóa dưới dấu tích phân), Định lý Fubini-Tonelli hoán đổi thứ tự lấy tích phân hai lớp, Phương pháp thiết lập phương trình vi phân cho hàm tích phân $I(t)$, và Bộ sưu tập các tích phân giải tích kinh điển (Tích phân Dirichlet $\int_0^\infty \frac{\sin x}{x} dx$, Tích phân Frullani, Tích phân Poisson-Laplace $\int_0^\infty \frac{\cos ax}{1+x^2} dx$, Tích phân mômen Gauss $\int_0^\infty e^{-x^2} \cos(2ax) dx$). Pattern **trọng điểm bậc nhất trong các kỳ thi OLP Sinh viên toàn quốc** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 4-5).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Tích phân phụ thuộc tham số (Parametric integral $I(t) = \int_a^b f(x, t) dx$), đạo hàm dưới dấu tích phân (Differentiating under the integral sign), công thức Leibniz tổng quát, kỹ thuật Feynman (Feynman trick), hội tụ đều của tích phân suy rộng ($\int_a^{+\infty} f(x, t) dx \rightrightarrows$), tiêu chuẩn Weierstrass $M$-test tích phân, tiêu chuẩn Dirichlet-Abel cho tham số, định lý Fubini hoán đổi thứ tự tích phân, phương trình vi phân cho tích phân ($I'(t) + k I(t) = g(t)$ hoặc $I''(t) - I(t) = 0$).
- **Dạng toán OLP thường gặp**:
  - Tính các tích phân xác định chứa mẫu số $\ln x$ khó tìm nguyên hàm trực tiếp: $\int_0^1 \frac{x^a - 1}{\ln x} dx$, $\int_0^1 \frac{x^a - x^b}{\ln x} dx$ bằng cách đạo hàm theo tham số $a$
  - Tính các tích phân suy rộng dao động dạng $\int_0^{+\infty} \frac{\sin x}{x} dx$, $\int_0^{+\infty} \frac{\sin^2 x}{x^2} dx$, $\int_0^{+\infty} \frac{\arctan(ax)}{x(1+x^2)} dx$ bằng cách chèn tham số mũ suy giảm $e^{-tx}$ (Kỹ thuật Feynman)
  - Tính tích phân dao động Gauss $I(a) = \int_0^{+\infty} e^{-x^2} \cos(2ax) dx$ bằng cách đạo hàm theo $a$ và tích phân từng phần đưa về PTVP cấp 1
  - Đạo hàm hàm tích phân có cận biến thiên: $\frac{d}{dt} \int_{u(t)}^{v(t)} f(x, t) dx$
  - Biện luận tính liên tục và khả vi của hàm tích phân suy rộng theo tham số

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Công Thức Leibniz Tổng Quát (Đạo Hàm Dưới Dấu Tích Phân)

Xét hàm tích phân với cả hàm dưới dấu tích phân và hai cận đều phụ thuộc vào tham số $t$:
$$ F(t) = \int_{a(t)}^{b(t)} f(x, t) dx $$

> [!theorem] **Công Thức Leibniz Tổng Quát**
> Giả sử $f(x, t)$ và đạo hàm riêng $\frac{\partial f}{\partial t}(x, t)$ liên tục trên miền $D = \{(x, t) : a(t) \le x \le b(t), t \in [\alpha, \beta]\}$, và các hàm cận $a(t), b(t)$ khả vi liên tục trên $[\alpha, \beta]$. Khi đó hàm $F(t)$ khả vi trên $(\alpha, \beta)$ và:
> $$ \frac{d}{dt} \left( \int_{a(t)}^{b(t)} f(x, t) dx \right) = f(b(t), t) \cdot b'(t) - f(a(t), t) \cdot a'(t) + \int_{a(t)}^{b(t)} \frac{\partial f}{\partial t}(x, t) dx $$

*Trường hợp đặc biệt khi cận là hằng số*: Nếu $a(t) \equiv a, b(t) \equiv b$ (với $a, b$ không phụ thuộc $t$), ta có $a'(t) = b'(t) = 0$, công thức rút gọn thành:
$$ \frac{d}{dt} \int_a^b f(x, t) dx = \int_a^b \frac{\partial f}{\partial t}(x, t) dx $$

---

### 2.2. Tích Phân Suy Rộng Phụ Thuộc Tham Số & Tiêu Chuẩn Weierstrass

Xét tích phân suy rộng loại 1 trên $[a, +\infty)$:
$$ I(t) = \int_a^{+\infty} f(x, t) dx \qquad (t \in [\alpha, \beta]) $$

> [!definition] **Hội Tụ Đều Của Tích Phân Suy Rộng**
> Tích phân $I(t)$ được gọi là **hội tụ đều** trên đoạn $[\alpha, \beta]$ về hàm giới hạn nếu:
> $$ \lim_{A \to +\infty} \sup_{t \in [\alpha, \beta]} \left| \int_A^{+\infty} f(x, t) dx \right| = 0 $$

> [!theorem] **Tiêu Chuẩn Weierstrass $M$-Test Cho Tích Phân**
> Giả sử tồn tại hàm không âm $M(x)$ độc lập với tham số $t$ sao cho:
> 1. $|f(x, t)| \le M(x)$ với mọi $x \ge a$ và mọi $t \in [\alpha, \beta]$.
> 2. Tích phân suy rộng $\int_a^{+\infty} M(x) dx$ hội tụ.
> Khi đó tích phân $\int_a^{+\infty} f(x, t) dx$ **hội tụ đều và tuyệt đối** trên $[\alpha, \beta]$.

> [!theorem] **Định Lý Đạo Hàm Dưới Dấu Tích Phân Suy Rộng**
> Giả sử:
> 1. Tích phân $I(t) = \int_a^{+\infty} f(x, t) dx$ hội tụ với mọi $t \in [\alpha, \beta]$.
> 2. Đạo hàm riêng $\frac{\partial f}{\partial t}(x, t)$ liên tục trên $[a, +\infty) \times [\alpha, \beta]$.
> 3. Tích phân các đạo hàm $\int_a^{+\infty} \frac{\partial f}{\partial t}(x, t) dx$ **hội tụ đều** trên $[\alpha, \beta]$.
> Khi đó $I(t)$ khả vi trên $[\alpha, \beta]$ và:
> $$ I'(t) = \int_a^{+\infty} \frac{\partial f}{\partial t}(x, t) dx $$

---

### 2.3. Kỹ Thuật Tích Phân Feynman (Feynman's Technique)

Quy trình 4 bước chuẩn để tính tích phân khó $J = \int_a^b g(x) dx$:
1. **Bước 1 (Chèn tham số)**: Nhúng tích phân ban đầu vào một họ tích phân phụ thuộc tham số $I(t) = \int_a^b f(x, t) dx$ sao cho $I(t_0) = J$ và tại một điểm đặc biệt $t_1$ (thường là $0$ hoặc $+\infty$), giá trị $I(t_1)$ tính được tức thì (thường bằng 0).
2. **Bước 2 (Đạo hàm)**: Lấy đạo hàm $I'(t) = \int_a^b \frac{\partial f}{\partial t}(x, t) dx$. Đạo hàm riêng $\frac{\partial f}{\partial t}$ triệt tiêu được thành phần phức tạp ở mẫu (như $\ln x$ hoặc $x$).
3. **Bước 3 (Tính tích phân đạo hàm)**: Tính trực tiếp tích phân đơn giản $I'(t) = h(t)$.
4. **Bước 4 (Tích phân ngược & Tìm hằng số)**: Lấy nguyên hàm $I(t) = \int h(t) dt + C$. Dùng giá trị biên $I(t_1)$ để tìm hằng số $C$, sau đó thay $t = t_0$ để thu được kết quả $J$.

---

### 2.4. Bảng Tra Cứu Các Tích Phân Tham Số Kinh Điển Trong OLP

| Tích phân mục tiêu | Biểu thức hàm tham số $I(t)$ | Phương trình vi phân / Đạo hàm | Kết quả cuối cùng |
|--------------------|-------------------------------|--------------------------------|-------------------|
| **Tích phân Dirichlet** $\int_0^\infty \frac{\sin x}{x} dx$ | $I(t) = \int_0^\infty \frac{e^{-tx} \sin x}{x} dx$ | $I'(t) = -\frac{1}{t^2 + 1}, I(+\infty) = 0$ | $\mathbf{\frac{\pi}{2}}$ |
| **Tích phân Frullani** $\int_0^1 \frac{x^a - 1}{\ln x} dx$ | $I(a) = \int_0^1 \frac{x^a - 1}{\ln x} dx$ | $I'(a) = \int_0^1 x^a dx = \frac{1}{a + 1}, I(0) = 0$ | $\mathbf{\ln(a + 1)}$ ($a > -1$) |
| **Tích phân Laplace** $\int_0^\infty \frac{\cos(ax)}{1 + x^2} dx$ | $I(a) = \int_0^\infty \frac{\cos(ax)}{1 + x^2} dx$ | $I''(a) - I(a) = 0, I(0) = \frac{\pi}{2}, I(+\infty) = 0$ | $\mathbf{\frac{\pi}{2} e^{-a}}$ ($a > 0$) |
| **Tích phân Gauss** $\int_0^\infty e^{-x^2} \cos(2ax) dx$ | $I(a) = \int_0^\infty e^{-x^2} \cos(2ax) dx$ | $I'(a) = -2a I(a), I(0) = \frac{\sqrt{\pi}}{2}$ | $\mathbf{\frac{\sqrt{\pi}}{2} e^{-a^2}}$ |
| **Tích phân bình phương Dirichlet** $\int_0^\infty \frac{\sin^2 x}{x^2} dx$ | $I(t) = \int_0^\infty \frac{\sin^2(tx)}{x^2} dx$ | $I'(t) = \int_0^\infty \frac{\sin(2tx)}{x} dx = \frac{\pi}{2}$ | $\mathbf{\frac{\pi}{2}}$ |

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A["Tích phân cần tính I"] --> B{"Biểu thức có sẵn tham số hay cần chèn tham số?"}
    B -- "Có sẵn tham số I(a)" --> C["Áp dụng trực tiếp quy tắc Leibniz tính I'(a)"]
    B -- "Không có tham số: mẫu có ln x hoặc x" --> D["Kỹ thuật Feynman: Chèn tham số t vào lũy thừa hoặc nhân e^-tx"]
    D --> E["Lấy đạo hàm riêng theo t: triệt tiêu mẫu số phức tạp"]
    C --> F["Tính tích phân theo biến x để thu được I'(a) = h(a)"]
    E --> F
    F --> G{"I'(a) là biểu thức giải được ngay hay là PTVP?"}
    G -- "Biểu thức giải được h(a)" --> H["Lấy nguyên hàm I(a) = int h(a) da + C"]
    H --> I["Thay giá trị đặc biệt a_0 tìm hằng số C -> Cho kết quả"]
    G -- "Chứa lại chính I(a) -> PTVP" --> J["Giải PTVP cấp 1 hoặc cấp 2: I' + pI = 0 hoặc I'' - I = 0"]
    J --> K["Dùng điều kiện biên I(0) và I(oo) xác định nghiệm duy nhất"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Kỹ Thuật Feynman Cho Tích Phân Chứa $\ln x$ Ở Mẫu
> **Đề bài**: Cho $a > -1$. Tính tích phân xác định:
> $$ I(a) = \int_0^1 \frac{x^a - 1}{\ln x} dx $$
> 
> **Lời giải**:
> 1. **Khảo sát tính liên tục và xác định**:
>    - Khi $x \to 1^-$, áp dụng quy tắc L'Hôpital: $\lim_{x \to 1^-} \frac{x^a - 1}{\ln x} = a$. Điểm $x = 1$ là điểm gián đoạn bỏ được.
>    - Khi $x \to 0^+$, với $a > -1$, tích phân hội tụ.
>    - Tại $a = 0$: $I(0) = \int_0^1 \frac{x^0 - 1}{\ln x} dx = \int_0^1 0 \, dx = 0$.
> 
> 2. **Áp dụng quy tắc Leibniz lấy đạo hàm theo tham số $a$**:
>    - Đạo hàm riêng của hàm dưới dấu tích phân theo $a$:
>      $$ \frac{\partial}{\partial a} \left( \frac{x^a - 1}{\ln x} \right) = \frac{x^a \ln x}{\ln x} = x^a $$
>    - Rõ ràng hàm $x^a$ liên tục trên $(0, 1] \times (-1, +\infty)$.
>    - Đạo hàm dưới dấu tích phân:
>      $$ I'(a) = \int_0^1 \frac{\partial}{\partial a} \left( \frac{x^a - 1}{\ln x} \right) dx = \int_0^1 x^a dx $$
> 
> 3. **Tính tích phân cơ bản**:
>    $$ I'(a) = \left[ \frac{x^{a + 1}}{a + 1} \right]_0^1 = \frac{1}{a + 1} - 0 = \frac{1}{a + 1} $$
> 
> 4. **Tìm hàm số $I(a)$**:
>    - Lấy nguyên hàm hai vế theo biến $a$:
>      $$ I(a) = \int \frac{1}{a + 1} da = \ln(a + 1) + C $$
>    - Thay điều kiện biên tại $a = 0$:
>      $$ I(0) = \ln(0 + 1) + C = 0 \iff 0 + C = 0 \implies C = 0 $$
>    - Do đó: $I(a) = \ln(a + 1)$.
> 
> **Kết luận**: $I(a) = \ln(a + 1)$ với mọi $a > -1$.

---

### Ví dụ 2: Tính Tích Phân Dirichlet Bằng Nhân Tử Suy Giảm Feynman
> **Đề bài**: Tính tích phân suy rộng Dirichlet:
> $$ J = \int_0^{+\infty} \frac{\sin x}{x} dx $$
> 
> **Lời giải**:
> 1. **Chèn tham số mũ suy giảm (Kỹ thuật Feynman)**:
>    - Xét hàm phụ thuộc tham số $t \ge 0$:
>      $$ I(t) = \int_0^{+\infty} e^{-tx} \frac{\sin x}{x} dx $$
>    - Rõ ràng khi $t = 0$, ta thu được tích phân cần tính: $I(0) = J$.
>    - Khi $t \to +\infty$, do thừa số $e^{-tx}$ tắt dần cực nhanh, ta có $\lim_{t \to +\infty} I(t) = 0$.
> 
> 2. **Lấy đạo hàm theo tham số $t$**:
>    - Với mọi $t > 0$, đạo hàm riêng theo $t$:
>      $$ \frac{\partial}{\partial t} \left( e^{-tx} \frac{\sin x}{x} \right) = -x e^{-tx} \frac{\sin x}{x} = -e^{-tx} \sin x $$
>    - Với mọi $t \ge t_0 > 0$, ta có $|-e^{-tx} \sin x| \le e^{-t_0 x} \in L^1(0, +\infty)$. Theo tiêu chuẩn Weierstrass, tích phân đạo hàm hội tụ đều trên $[t_0, +\infty)$.
>    - Áp dụng định lý đạo hàm dưới dấu tích phân:
>      $$ I'(t) = \int_0^{+\infty} (-e^{-tx} \sin x) dx = - \int_0^{+\infty} e^{-tx} \sin x dx $$
> 
> 3. **Tính tích phân Laplace của hàm sin**:
>    - Sử dụng tích phân từng phần hai lần (hoặc công thức biến đổi Laplace):
>      $$ \int_0^{+\infty} e^{-tx} \sin x dx = \frac{1}{t^2 + 1} $$
>    - Do đó:
>      $$ I'(t) = -\frac{1}{t^2 + 1} $$
> 
> 4. **Tích phân ngược và xác định hằng số**:
>    - Lấy nguyên hàm theo $t$:
>      $$ I(t) = \int -\frac{1}{t^2 + 1} dt = -\arctan t + C $$
>    - Cho $t \to +\infty$:
>      $$ \lim_{t \to +\infty} I(t) = -\frac{\pi}{2} + C = 0 \implies C = \frac{\pi}{2} $$
>    - Vậy biểu thức tường minh là: $I(t) = \frac{\pi}{2} - \arctan t$.
> 
> 5. **Tính giá trị tại $t = 0$**:
>    - Theo tính liên tục của tích phân suy rộng tại $t = 0^+$ (Định lý Abel cho tích phân tham số):
>      $$ J = I(0) = \lim_{t \to 0^+} I(t) = \frac{\pi}{2} - \arctan 0 = \frac{\pi}{2} $$
> 
> **Kết luận**: $\int_0^{+\infty} \frac{\sin x}{x} dx = \frac{\pi}{2}$.

---

### Ví dụ 3: Thiết Lập Phương Trình Vi Phân Cho Tích Phân Mômen Gauss
> **Đề bài**: Cho $a \in \mathbb{R}$. Tính tích phân suy rộng:
> $$ I(a) = \int_0^{+\infty} e^{-x^2} \cos(2ax) dx $$
> biết rằng $\int_0^{+\infty} e^{-x^2} dx = \frac{\sqrt{\pi}}{2}$.
> 
> **Lời giải**:
> 1. **Kiểm tra điều kiện đạo hàm**:
>    - Đạo hàm riêng theo tham số $a$:
>      $$ \frac{\partial}{\partial a} [e^{-x^2} \cos(2ax)] = -2x e^{-x^2} \sin(2ax) $$
>    - Đánh giá chặn: $|-2x e^{-x^2} \sin(2ax)| \le 2x e^{-x^2} = M(x)$.
>    - Tích phân $\int_0^{+\infty} 2x e^{-x^2} dx = [-e^{-x^2}]_0^{+\infty} = 1 < +\infty$.
>    - Theo tiêu chuẩn Weierstrass, tích phân đạo hàm hội tụ đều trên toàn bộ $\mathbb{R}$.
> 
> 2. **Lấy đạo hàm dưới dấu tích phân**:
>    $$ I'(a) = \int_0^{+\infty} -2x e^{-x^2} \sin(2ax) dx $$
> 
> 3. **Tích phân từng phần**:
>    - Nhận thấy $-2x e^{-x^2} dx = d(e^{-x^2})$.
>    - Đặt $u = \sin(2ax) \implies du = 2a \cos(2ax) dx$; $dv = -2x e^{-x^2} dx \implies v = e^{-x^2}$.
>    - Áp dụng công thức tích phân từng phần:
>      $$ I'(a) = [e^{-x^2} \sin(2ax)]_0^{+\infty} - \int_0^{+\infty} e^{-x^2} [2a \cos(2ax)] dx $$
>    - Thế cận: Khi $x \to +\infty$, $e^{-x^2} \sin(2ax) \to 0$; tại $x = 0$, $\sin 0 = 0$.
>    - Số hạng tích phân: $-2a \int_0^{+\infty} e^{-x^2} \cos(2ax) dx = -2a I(a)$.
> 
> 4. **Giải phương trình vi phân**:
>    - Ta thu được PTVP tuyến tính cấp 1 tách biến:
>      $$ I'(a) = -2a I(a) \iff \frac{dI}{I} = -2a da $$
>    - Nghiệm tổng quát:
>      $$ \ln|I(a)| = -a^2 + C_0 \implies I(a) = C e^{-a^2} $$
> 
> 5. **Xác định hằng số $C$**:
>    - Tại $a = 0$:
>      $$ I(0) = \int_0^{+\infty} e^{-x^2} \cos(0) dx = \int_0^{+\infty} e^{-x^2} dx = \frac{\sqrt{\pi}}{2} $$
>    - Suy ra: $C = \frac{\sqrt{\pi}}{2}$.
>    - Do đó: $I(a) = \frac{\sqrt{\pi}}{2} e^{-a^2}$.
> 
> **Kết luận**: $I(a) = \frac{\sqrt{\pi}}{2} e^{-a^2}$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Tích Phân Có Tham Số**
> - ❌ **Quên hai số hạng biên khi cận phụ thuộc $t$**:
>   Khi cận là $a(t), b(t)$, nhiều thí sinh chỉ tính $\int_{a(t)}^{b(t)} \frac{\partial f}{\partial t} dx$ mà QUÊN MẤT hai số hạng $f(b(t), t)b'(t) - f(a(t), t)a'(t)$. Đây là sai lầm mất điểm nặng nhất trong công thức Leibniz!
> - ❌ **Đạo hàm dưới dấu tích phân suy rộng khi chưa kiểm tra hội tụ đều**:
>   Quy tắc Leibniz $\frac{d}{dt}\int_a^{+\infty} f = \int_a^{+\infty} \frac{\partial f}{\partial t}$ KHÔNG TỰ ĐỘNG ĐÚNG trên khoảng vô hạn! Bắt buộc phải có điều kiện hội tụ đều (dùng tiêu chuẩn Weierstrass $M$-test) của tích phân đạo hàm.
> - ❌ **Quên tìm hằng số tích phân $C$**:
>   Sau khi tính được $I'(t) = h(t)$, nhiều bạn quên bước tìm hằng số $C$ từ giá trị đặc biệt $t_0$, dẫn đến kết quả chỉ là một họ hàm chứ chưa phải đáp số bài toán!
> - ❌ **Tự ý đổi thứ tự tích phân $\int\int$ khi hàm không khả tích tuyệt đối**:
>   Định lý Fubini chỉ cho phép hoán đổi thứ tự tích phân $\int_0^\infty \int_0^\infty f(x, y) dx dy$ khi $\int\int |f| dx dy < +\infty$. Nếu tích phân chỉ bán hội tụ, việc đổi thứ tự có thể làm sai lệch giá trị hoặc biến tích phân hội tụ thành phân kỳ!

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tính tích phân suy rộng:
> $$ I = \int_0^{+\infty} \frac{\arctan(\pi x) - \arctan x}{x} dx $$
> 
> **Lời giải**:
> 1. **Biểu diễn hiệu hàm dưới dạng tích phân theo tham số**:
>    - Nhận xét rằng với mọi $x > 0$, hàm số $g(t) = \arctan(t x)$ khả vi theo biến $t$ trên đoạn $[1, \pi]$.
>    - Theo Định lý cơ bản của Giải tích vi tích phân:
>      $$ \arctan(\pi x) - \arctan x = [\arctan(t x)]_{t=1}^{t=\pi} = \int_1^\pi \frac{\partial}{\partial t} [\arctan(t x)] dt $$
>    - Tính đạo hàm riêng theo biến $t$:
>      $$ \frac{\partial}{\partial t} [\arctan(t x)] = \frac{x}{1 + (t x)^2} = \frac{x}{1 + t^2 x^2} $$
>    - Thay vào biểu thức của hàm dưới dấu tích phân:
>      $$ \frac{\arctan(\pi x) - \arctan x}{x} = \frac{1}{x} \int_1^\pi \frac{x}{1 + t^2 x^2} dt = \int_1^\pi \frac{dt}{1 + t^2 x^2} $$
> 
> 2. **Chuyển tích phân đơn thành tích phân hai lớp**:
>    - Thay biểu thức trên vào tích phân ban đầu:
>      $$ I = \int_0^{+\infty} \left( \int_1^\pi \frac{dt}{1 + t^2 x^2} \right) dx $$
> 
> 3. **Kiểm tra điều kiện đổi thứ tự tích phân (Định lý Tonelli-Fubini)**:
>    - Hàm dưới dấu tích phân $F(x, t) = \frac{1}{1 + t^2 x^2} \ge 0$ là hàm số không âm và liên tục trên $[0, +\infty) \times [1, \pi]$.
>    - Theo Định lý Tonelli, ta hoàn toàn được phép hoán đổi thứ tự lấy tích phân:
>      $$ I = \int_1^\pi \left( \int_0^{+\infty} \frac{dx}{1 + t^2 x^2} \right) dt $$
> 
> 4. **Tính tích phân bên trong theo biến $x$**:
>    - Với mỗi $t \in [1, \pi]$ cố định ($t > 0$):
>      $$ \int_0^{+\infty} \frac{dx}{1 + (tx)^2} = \frac{1}{t} \int_0^{+\infty} \frac{d(tx)}{1 + (tx)^2} = \frac{1}{t} [\arctan(tx)]_{x=0}^{x=+\infty} = \frac{1}{t} \left( \frac{\pi}{2} - 0 \right) = \frac{\pi}{2t} $$
> 
> 5. **Tính tích phân ngoài theo biến $t$**:
>    - Thay kết quả vào tích phân ngoài:
>      $$ I = \int_1^\pi \frac{\pi}{2t} dt = \frac{\pi}{2} \int_1^\pi \frac{dt}{t} = \frac{\pi}{2} [\ln t]_1^\pi = \frac{\pi}{2} (\ln \pi - \ln 1) = \frac{\pi}{2} \ln \pi $$
> 
> **Kết luận**: $I = \frac{\pi}{2} \ln \pi$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Parametric-Integral]]
- **Chuyên đề Tích phân Suy rộng**: [[Pattern-GT-Improper-Integral]]
- **Chuyên đề Tích phân Kép**: [[Pattern-GT-Double-Integral-Change-Order]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
