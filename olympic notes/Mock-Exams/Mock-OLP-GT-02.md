---
title: "📝 Đề Thi Thử OLP Giải Tích 02 (Trộn Dạng — 180 Phút)"
date: 2026-12-19
tags:
  - OLP/mock-exam
  - OLP/GT
time_limit: 180
---

# 📝 ĐỀ THI THỬ OLP GIẢI TÍCH 02 (180 PHÚT)

> **Quy tắc làm bài:** 180 phút, tự nhận diện dạng bài trước khi xem gợi ý.

### Câu 1 (6 điểm)
Cho $f \in C^1[0, 1]$. Tính giới hạn:
$$L = \lim_{n \to \infty} n\left(\frac{1}{n}\sum_{k=1}^n f\left(\frac{k}{n}\right) - \int_0^1 f(x)\,dx\right).$$

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-GT-Riemann-Sum-Limit]]
> - **Hướng giải:** Tách tích phân trên từng đoạn $\left[\frac{k-1}{n}, \frac{k}{n}\right]$ và tích phân từng phần $\int_{(k-1)/n}^{k/n} (f(k/n) - f(x))\,dx = \int_{(k-1)/n}^{k/n} \left(x - \frac{k-1}{n}\right)f'(x)\,dx$. Do $f'$ liên tục đều, kết quả tiến về $\frac{1}{2}\int_0^1 f'(x)\,dx = \frac{f(1) - f(0)}{2}$.

### Câu 2 (6 điểm)
Tìm tất cả các hàm liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x + y) = f(x) + f(y) + 2xy$ với mọi $x, y \in \mathbb{R}$ và $\lim_{x \to 0} \frac{f(x)}{x} = 1$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-GT-Functional-Equation]]
> - **Hướng giải:** Đặt $g(x) = f(x) - x^2 \implies g(x+y) = g(x) + g(y)$ liên tục, suy ra $g(x) = cx$. Từ giới hạn tại $0$ suy ra $c = 1 \implies f(x) = x^2 + x$.

### Câu 3 (6 điểm)
Cho $f \in C^2[0, 1]$ thỏa $f(0) = f(1) = 0$ và $|f''(x)| \le M$ trên $[0, 1]$. Chứng minh $|f(x)| \le \frac{M}{2}x(1-x)$ với mọi $x \in [0, 1]$ và $\left|\int_0^1 f(x)\,dx\right| \le \frac{M}{12}$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-GT-Taylor-Remainder]]
> - **Hướng giải:** Khai triển Taylor bậc 2 có dư Lagrange tại $x$ cho $f(0)$ và $f(1)$, nhân lần lượt với $(1-x)$ và $x$ rồi cộng lại để khử $f'(x)$: $f(x) = -\frac{x(1-x)}{2}[x f''(\xi_1) + (1-x)f''(\xi_2)]$. Lấy trị tuyệt đối rồi tích phân trên $[0, 1]$.

### Câu 4 (6 điểm)
Cho $f \in C[0, 1]$ dương ($f(x) \ge 0$). Chứng minh:
$$\lim_{p \to +\infty} \left(\int_0^1 f(x)^p\,dx\right)^{1/p} = \max_{x \in [0, 1]} f(x).$$

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-GT-Integral-Limits-Moment]]
> - **Hướng giải:** Chặn trên bởi $M = \max f$. Chặn dưới: với $\varepsilon > 0$, chọn đoạn $[c, d]$ độ dài $\delta > 0$ quanh điểm cực đại nơi $f(x) \ge M - \varepsilon$, suy ra tích phân $\ge \delta^{1/p}(M-\varepsilon) \to M - \varepsilon$. Cho $\varepsilon \to 0^+$.

### Câu 5 (6 điểm)
Cho dãy hàm $\{f_n\}$ liên tục trên $[0, 1]$ hội tụ đơn điệu tăng ($f_1 \le f_2 \le \dots$) từng điểm về một hàm liên tục $f \in C[0, 1]$. Chứng minh $f_n \rightrightarrows f$ đều trên $[0, 1]$.

> [!hint]- Gợi ý & Nhận diện Pattern
> - **Pattern:** [[Pattern-GT-Uniform-Convergence]] & [[Pattern-GT-Metric-Compact]]
> - **Hướng giải:** Định lý Dini: đặt $g_n = f - f_n \downarrow 0$ liên tục. Với $\varepsilon > 0$, họ tập mở $U_n = \{x \in [0,1] : g_n(x) < \varepsilon\}$ tăng dần và phủ tập compact $[0, 1]$, nên tồn tại $N$ sao cho $U_N = [0, 1] \implies 0 \le g_n(x) < \varepsilon$ với mọi $n \ge N, x \in [0, 1]$.
