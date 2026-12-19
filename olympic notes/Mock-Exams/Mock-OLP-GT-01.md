---
title: "📝 Đề Thi Thử OLP Giải Tích 01 (Trộn Dạng — 180 Phút)"
date: 2026-12-19
tags:
  - OLP/mock-exam
  - OLP/GT
time_limit: 180
---

# 📝 ĐỀ THI THỬ OLP GIẢI TÍCH 01 (180 PHÚT)

> **Quy tắc làm bài:** 180 phút, làm kín không mở gợi ý trước khi hoàn thành.

### Câu 1 (6 điểm)
Cho dãy số $\{x_n\}$ xác định bởi $x_1 = 1$ và $x_{n+1} = x_n + \frac{1}{x_n^2}$ với mọi $n \ge 1$. Tìm hai hằng số $\alpha, c > 0$ sao cho $\lim_{n \to \infty} \frac{x_n}{n^\alpha} = c$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-GT-Cesaro-Stolz]] & [[Pattern-GT-Recurrence-Sequences]]
> - **Hướng giải:** Chứng minh $x_n \to +\infty$. Tính $x_{n+1}^3 - x_n^3 = 3 + \frac{3}{x_n^3} + \frac{1}{x_n^6} \to 3$. Áp dụng định lý Stolz–Cesàro: $\frac{x_n^3}{n} \to 3 \implies \alpha = \frac{1}{3}, c = \sqrt[3]{3}$.

### Câu 2 (6 điểm)
Cho hàm $f \in C^1[0, 1]$ thỏa mãn $f(0) = 0$ và $\int_0^1 f(x)\,dx = 0$. Chứng minh tồn tại $c \in (0, 1)$ sao cho $c f'(c) + f(c) = 0$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-GT-MVT-Auxiliary]]
> - **Hướng giải:** Đặt $F(x) = \int_0^x f(t)\,dt$. Ta có $F(0) = F(1) = 0 \implies \exists x_1 \in (0, 1)$ sao cho $f(x_1) = F'(x_1) = 0$. Xét hàm phụ $h(x) = x f(x)$ trên $[0, x_1]$: $h(0) = h(x_1) = 0$. Theo Rolle, $\exists c \in (0, x_1)$ sao cho $h'(c) = c f'(c) + f(c) = 0$.

### Câu 3 (6 điểm)
Tính chính xác hai tích phân:
(a) $I_1 = \int_0^1 \frac{\ln(1 + x)}{1 + x^2}\,dx$; \quad (b) $I_2 = \int_0^\infty e^{-a x^2 - \frac{b}{x^2}}\,dx$ ($a, b > 0$).

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-GT-Change-Variables]] & [[Pattern-GT-Parametric-Integral]]
> - **Hướng giải:** (a) Đặt $x = \tan\theta$ rồi đổi $\theta \mapsto \frac{\pi}{4} - \theta$ thu được $I_1 = \frac{\pi}{8}\ln 2$. (b) Đổi $u = \sqrt{a}x$ đưa về $F(c) = \int_0^\infty e^{-u^2 - c^2/u^2}du$ với $c = \sqrt{ab}$; lấy đạo hàm theo $c$ rồi đổi $v = c/u$ cho $F'(c) = -2F(c) \implies I_2 = \frac{1}{2}\sqrt{\frac{\pi}{a}}e^{-2\sqrt{ab}}$.

### Câu 4 (6 điểm)
Cho $f \in C[0, 1]$ thỏa mãn $\int_0^1 f(x)\,dx = 0$. Chứng minh $\int_0^1 f(x)^2\,dx \ge 12\left(\int_0^1 x f(x)\,dx\right)^2$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-GT-Integral-Inequalities]]
> - **Hướng giải:** Dịch hằng số: $\int_0^1 x f(x)\,dx = \int_0^1 \left(x - \frac{1}{2}\right)f(x)\,dx$. Áp dụng Cauchy–Schwarz với $\int_0^1 (x - 1/2)^2\,dx = \frac{1}{12}$ suy ra đpcm.

### Câu 5 (6 điểm)
Cho $f \in C^2[0, \infty)$ bị chặn trên $[0, \infty)$ thỏa mãn $f(x) \ge 0$ và $f''(x) \ge f(x)$ với mọi $x \ge 0$. Chứng minh $f(x) \le f(0)e^{-x}$ với mọi $x \ge 0$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-GT-Differential-Inequality]]
> - **Hướng giải:** Xét $g(x) = e^{-x}(f'(x) + f(x)) \implies g'(x) = e^{-x}(f''-f) \ge 0$. Nếu $\exists x_0$ sao cho $g(x_0) > 0$ thì $(e^x f)' \ge c e^{2x} \implies f(x) \to \infty$, vô lý. Do đó $f'+f \le 0 \implies (e^x f)' \le 0 \implies f(x) \le f(0)e^{-x}$.
