---
title: A Collection of Limits - Olympic Mathematics Problems
date: 2026-11-20
tags:
  - OLP/ly-thuyet
  - OLP/giai-tich
  - OLP/gioi-han
  - OLP/day-so
  - OLP/chuoi
  - OLP/bai-tap
related:
  - "[[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]"
  - "[[Ly Thuyet Chuoi]]"
  - "[[Tai Lieu Giai Tich]]"
  - "[[Theory-Day-So-Gioi-Han]]"
source: olympic notes/tong hop bai giang/A collection of limits.pdf
author: Collection compiled March 28, 2011
---

# 📐 A Collection of Limits - Olympic Mathematics Problems

> **Nguồn**: Tổng hợp 82 bài toán giới hạn (dãy số, hàm số, tích phân, chuỗi)
> **Ngày biên soạn**: March 28, 2011
> **Cấu trúc**: Lý thuyết ngắn (Chương 1) + 82 bài tập (Chương 2) + Lời giải chi tiết (Chương 3)
> **Mức độ**: Cơ bản đến Rất khó (chuẩn Olympic Toán SV, IMC, Putnam)

---

## 📖 CHƯƠNG 1: LÝ THUYẾT NGẮN GỌN

### 1.1 Giới Hạn Dãy Số
| Khái niệm | Định nghĩa |
|-----------|------------|
| **Hội tụ** | $\exists l \in \mathbb{R}: \forall \varepsilon > 0, \exists N: \forall n \ge N, \vert a_n - l\vert < \varepsilon$ |
| **Phân kỳ** | Không hội tụ hoặc giới hạn $\pm\infty$ |
| **Độ duy nhất** | Nếu $\lim a_n$ tồn tại $\Rightarrow$ duy nhất |

### 1.2 Các Định Lý Cốt Lõi
| Định lý | Nội dung | Ứng dụng |
|---------|----------|----------|
| **Squeeze (Kẹp)** | $a_n \le b_n \le c_n$, $\lim a_n = \lim c_n = l \Rightarrow \lim b_n = l$ | $\frac{\sin n}{n}$, $\frac{\cos n}{n}$ |
| **Monotone Convergence** | $(a_n)$ đơn điệu & bị chặn $\Rightarrow$ hội tụ | Dãy đệ quy $x_{n+1} = f(x_n)$ |
| **Cauchy Criterion** | $\forall \varepsilon > 0, \exists N: \forall m,n \ge N, \vert a_m - a_n\vert < \varepsilon$ | Chứng minh hội tụ không cần giới hạn |
| **Stolz-Cesàro** | $\lim \frac{a_n}{b_n} = \lim \frac{a_{n+1}-a_n}{b_{n+1}-b_n}$ ($b_n \nearrow \infty$) | Giới hạn dạng $\frac{\infty}{\infty}$ dãy số |
| **Stolz-Cesàro (0/0)** | $\lim \frac{a_n}{b_n} = \lim \frac{a_{n+1}-a_n}{b_{n+1}-b_n}$ ($b_n \searrow 0$) | Giới hạn dạng $\frac{0}{0}$ dãy số |

### 1.3 Giới Hạn Hàm Số
| Kỹ thuật | Khi dùng |
|----------|----------|
| **L'Hospital** | $\frac{0}{0}, \frac{\infty}{\infty}$ hàm liên tục |
| **Taylor/Peano** | $f(x) = f(x_0) + f'(x_0)(x-x_0) + \frac{f''(x_0)}{2}(x-x_0)^2 + o((x-x_0)^2)$ |
| **Biến đổi lượng giác** | $\sin x \sim x, \tan x \sim x, \ln(1+x) \sim x, e^x-1 \sim x$ |
| **Đổi biến** | $t = 1/x, t = \ln x, t = \sqrt{x}$... |

### 1.4 Các Giới Hạn Cơ Bản (Must-memorize)
| Giới hạn | Kết quả |
|----------|---------|
| $\lim_{x\to 0} \frac{\sin x}{x}$ | $1$ |
| $\lim_{x\to 0} \frac{\tan x}{x}$ | $1$ |
| $\lim_{x\to 0} \frac{\ln(1+x)}{x}$ | $1$ |
| $\lim_{x\to 0} \frac{e^x-1}{x}$ | $1$ |
| $\lim_{x\to 0} \frac{(1+x)^\alpha-1}{x}$ | $\alpha$ |
| $\lim_{x\to 0} \frac{\arcsin x}{x}$ | $1$ |
| $\lim_{x\to 0} \frac{\arctan x}{x}$ | $1$ |
| $\lim_{n\to\infty} (1+\frac{1}{n})^n$ | $e$ |
| $\lim_{n\to\infty} \frac{\ln n}{n}$ | $0$ |
| $\lim_{n\to\infty} \frac{n^\alpha}{e^n}$ | $0$ ($\alpha > 0$) |

---

## 📝 CHƯƠNG 2: 82 BÀI TẬP (PHÂN LOẠI)

### 2.1 Giới Hạn Dãy Số - Cấp Số Cộng/Nhân & Đệ Quy (Bài 1-15)
| Bài | Đề bài tóm tắt | Kỹ thuật | Mức độ |
|-----|----------------|----------|--------|
| **1** | $x_1=a, x_{n+1}=\frac{x_n}{1+x_n}$ | Biến đổi $\frac{1}{x_{n+1}} = \frac{1}{x_n} + 1$ | ⭐ |
| **2** | $x_1=a, x_{n+1}=\sqrt{a+x_n}$ | Đơn điệu + bị chặn $\to$ phương trình điểm bất động | ⭐⭐ |
| **3** | $x_1=a>0, x_{n+1}=\frac{1}{2}(x_n+\frac{a}{x_n})$ | Newton-Raphson $\sqrt{a}$, bất đẳng thức AM-GM | ⭐⭐ |
| **4** | $x_1=a, x_{n+1}=x_n(2-ax_n)$ | $1-ax_{n+1} = (1-ax_n)^2$ | ⭐⭐ |
| **5** | $x_1=1, x_{n+1}=\frac{x_n}{1+\sqrt{1+x_n^2}}$ | $\frac{1}{x_{n+1}^2} - \frac{1}{x_n^2} = 1$ | ⭐⭐ |
| **6** | $x_{n+1}=\frac{x_n+y_n}{2}, y_{n+1}=\sqrt{x_ny_n}$ (AGM) | $x_n \ge y_n$, cùng hội tụ $\to$ Gauss AGM | ⭐⭐⭐ |
| **7** | $x_1=2, x_{n+1}=2+\frac{1}{x_n}$ | Liên phân số, điểm bất động $x^2-2x-1=0$ | ⭐⭐ |
| **8** | $x_1=a>0, x_{n+1}=\frac{x_n^2+2}{2x_n}$ | Newton $\sqrt{2}$, $x_n \to \sqrt{2}$ | ⭐⭐ |
| **9** | $x_1=1, x_{n+1}=x_n+\frac{1}{x_n}$ | $x_n^2 \sim 2n$, phân kỳ $+\infty$ | ⭐⭐ |
| **10** | $x_n = \sqrt{n^2+n+1} - n$ | Nhân đồng thức $\frac{n+1}{\sqrt{n^2+n+1}+n} \to \frac12$ | ⭐ |
| **11** | $x_n = \frac{1^k+2^k+\dots+n^k}{n^{k+1}}$ | Riemann sum $\to \int_0^1 x^k dx = \frac1{k+1}$ | ⭐⭐ |
| **12** | $x_n = \sum_{k=1}^n \frac{1}{\sqrt{n^2+k}}$ | Kẹp: $\frac{n}{\sqrt{n^2+n}} \le x_n \le \frac{n}{\sqrt{n^2+1}}$ | ⭐ |
| **13** | $x_n = \frac{1}{n}\sum_{k=1}^n \frac{1}{1+\frac{k}{n}}$ | Riemann $\to \int_0^1 \frac{dx}{1+x} = \ln 2$ | ⭐⭐ |
| **14** | $x_n = \sum_{k=1}^n \frac{k}{n^2+k}$ | $\frac{k}{n^2+n} \le \frac{k}{n^2+k} \le \frac{k}{n^2+1}$, kẹp $\to \frac12$ | ⭐⭐ |
| **15** | $x_n = \frac{1^1+2^2+\dots+n^n}{n^n}$ | $\frac{(n-1)^{n-1}}{n^n} \to 0$, chỉ số hạng cuối $\to 1$ | ⭐⭐ |

---

### 2.2 Giới Hạn Dãy Số - Kỹ Thuật Nâng Cao (Bài 16-35)
| Bài | Đề bài tóm tắt | Kỹ thuật |
|-----|----------------|----------|
| **16** | $\lim_{n\to\infty} \frac{\sqrt[n]{n!}}{n}$ | Stirling hoặc Cesàro-Stolz: $\ln a_n = \frac1n\sum\ln k - \ln n \to -1$ |
| **17** | $\lim_{n\to\infty} \frac{n}{\sqrt[n]{n!}}$ | $e$ (nghịch đảo bài 16) |
| **18** | $\lim_{n\to\infty} \frac{1\cdot3\cdot5\cdots(2n-1)}{2\cdot4\cdot6\cdots(2n)}\sqrt{n}$ | Wallis product $\to \frac1{\sqrt{\pi}}$ |
| **19** | $\lim_{n\to\infty} \frac{(n+1)^n}{n^n}$ | $(1+\frac1n)^n \to e$ |
| **20** | $\lim_{n\to\infty} \left(\frac{n!}{n^n}\right)^{1/n}$ | Cesàro-Stolz hoặc Stirling $\to \frac1e$ |
| **21** | $\lim_{n\to\infty} \frac{\sqrt[n]{n!}}{n}$ | Lặp bài 16 |
| **22** | $\lim_{n\to\infty} \sqrt[n]{a^n+b^n}$ ($a,b>0$) | $= \max(a,b)$ (kẹp) |
| **23** | $\lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^n \frac{k}{n}\ln(1+\frac{k}{n})$ | Riemann $\to \int_0^1 x\ln(1+x)dx$ |
| **24** | $\lim_{n\to\infty} \sum_{k=1}^n \frac{n}{n^2+k^2}$ | Riemann $\to \int_0^1 \frac{dx}{1+x^2} = \frac\pi4$ |
| **25** | $x_1=a, x_{n+1}=\frac{x_n^2+b}{2x_n}$ | Newton $\sqrt{b}$, hội tụ bậc 2 |
| **26** | $\lim_{n\to\infty} \frac{1}{n}\ln\frac{(2n)!}{n!n^n}$ | Stirling hoặc Riemann $\to \ln 2 - 1$ |
| **27** | $\lim_{n\to\infty} \frac{1^p+2^p+\dots+n^p}{n^{p+1}}$ | Riemann $\to \frac1{p+1}$ ($p>-1$) |
| **28** | $\lim_{n\to\infty} \frac{\sum_{k=1}^n k^p}{n^{p+1}}$ | Lặp bài 27 |
| **29** | $\lim_{n\to\infty} \sqrt[n]{\frac{(2n)!}{(n!)^2}}$ | Cesàro-Stolz hoặc Stirling $\to 4$ |
| **30** | $\lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^n \frac{k}{n}\sin\frac{k}{n}$ | Riemann $\to \int_0^1 x\sin x dx$ |
| **31** | $x_n = \sum_{k=1}^n \frac{1}{n+k}$ | Riemann $\to \int_0^1 \frac{dx}{1+x} = \ln 2$ |
| **32** | $x_n = \sum_{k=1}^n \frac{1}{n+k}$ | Lặp bài 31 |
| **33** | $x_n = \frac{1}{n}\sum_{k=1}^n \ln(1+\frac{k}{n})$ | Riemann $\to \int_0^1 \ln(1+x)dx = 2\ln 2 - 1$ |
| **34** | $x_n = \frac{1^2+2^2+\dots+n^2}{n^3}$ | $\frac13$ (Riemann hoặc công thức tổng bình phương) |
| **35** | $x_n = \frac{1^3+2^3+\dots+n^3}{n^4}$ | $\frac14$ |

---

### 2.3 Giới Hạn Hàm Số - L'Hospital & Taylor (Bài 36-55)
| Bài | Đề bài tóm tắt | Kỹ thuật |
|-----|----------------|----------|
| **36** | $\lim_{x\to 0} \frac{\ln(\cos ax)}{\ln(\cos bx)}$ | Taylor: $\ln\cos u \sim -\frac{u^2}{2} \to \frac{a^2}{b^2}$ |
| **37** | $\lim_{x\to 0} \frac{e^{ax}-e^{bx}}{x}$ | L'Hospital hoặc Taylor $\to a-b$ |
| **38** | $x_0=b\in(a,2a), x_{n+1}=x_n(2a-x_n)$ | $\sqrt{a}$ Newton, hoặc $a-x_{n+1} = (a-x_n)^2$ |
| **39** | $\lim_{n\to\infty} \sum_{k=1}^n \arctan\frac{1}{2k^2}$ | $\arctan\frac1{2k^2} = \arctan(2k+1)-\arctan(2k-1)$, telescoping $\to \frac\pi4$ |
| **40** | $\lim_{n\to\infty} \sum_{k=1}^n \frac{k}{4k^4+1}$ | $\frac12(\frac1{2k^2-2k+1}-\frac1{2k^2+2k+1})$, telescoping $\to \frac14$ |
| **41** | $\lim_{n\to\infty} \frac{\sum_{k=1}^n \frac{3^{k+1}-1}{2}}{5^{k+2}}$ | Cấp số nhân, tổng hình học $\to \frac{17}{200}$ |
| **42** | $\lim_{n\to\infty} \frac{n+1-\sum_{i=2}^k \frac{1}{(k-1)!}}{n!}$ | $e$ series, $\to 1$ |
| **43** | $\lim_{n\to\infty} \frac{1^1+2^2+\dots+n^n}{n^n}$ | Chỉ số hạng cuối $\to 1$ |
| **44** | $a_{n-1}-a_n = \frac1{(n+1)!}, a_0=2$ | $a_n = 2 - \sum_{k=1}^n \frac1{(k+1)!} \to 2-(e-2)=4-e$, $(n+1)!\ln a_n \to \dots$ |
| **45** | $x_1=a, x_{n+1}=\frac{x_1+2x_2+\dots+nx_n}{n}$ | Césaro mean, $\lim x_n = \lim$ partial sums... |
| **46** | $\sum_{k=1}^\infty \frac1{(2k-1)^2}$ given $\sum\frac1{k^2}=\frac{\pi^2}6$ | $\sum_{even} = \frac14\frac{\pi^2}6 \to \sum_{odd} = \frac{\pi^2}8$ |
| **47** | $x_1=a, x_2=b, x_n=\frac{x_{n-1}+\lambda x_{n-2}}{1+\lambda}$ | Đặc trưng $\lambda r^2 - r - \lambda = 0$, gốc $1, -\frac{\lambda}{1+\lambda}$ |
| **48** | $\lim_{n\to\infty} \frac{n}{\sqrt[n]{n!}}$ | $e$ (Stirling/Cesàro) |
| **49** | $x_1=1, x_n=\frac1{1+x_{n-1}}$ | Liên phân số $\to \frac{\sqrt5-1}2$ (vàng) |
| **50** | $\lim_{x\to 0} \frac{\ln(\cos ax)}{\ln(\cos bx)}$ | Lặp bài 36 |
| **51** | $f(x)=\begin{cases}\lfloor x\rfloor & x\in\mathbb{Q}\\ x & x\notin\mathbb{Q}\end{cases}$ | Giới hạn tồn tại $\iff \alpha\notin\mathbb{Z}$ |
| **52** | $\lim_{x\to 0} \frac{\tan x - \sin x}{x^3}$ | Taylor $\to \frac12$ |
| **53** | $\lim_{x\to 0} \frac{\arcsin x - \arctan x}{x^3}$ | Taylor $\to \frac12$ |
| **54** | $\lim_{x\to 0} \frac{\sin(\tan x) - \tan(\sin x)}{x^7}$ | Taylor bậc 7 $\to \frac1{30}$ |
| **55** | $\lim_{x\to 0} \frac{\ln(1+\sin x) - \sin x}{x^3}$ | Taylor $\to -\frac16$ |

---

### 2.4 Giới Hạn Hàm Số - Kỹ Thuật Đặc Biệt (Bài 56-82)
| Bài | Đề bài tóm tắt | Kỹ thuật |
|-----|----------------|----------|
| **56** | $\lim_{x\to 1} \frac{x-1}{\sqrt{x}-1}$ | Nhân đồng thức $\to 2$ |
| **57** | $\lim_{x\to 0} \frac{\sqrt{1+x}-1}{x}$ | Taylor $\to \frac12$ |
| **58** | $\lim_{x\to 0} \frac{(1+x)^\alpha-1}{x}$ | $\alpha$ (đạo hàm $x^\alpha$ tại 1) |
| **59** | $\lim_{x\to 1} \frac{\arcsin x - \frac\pi2}{\sqrt{1-x^2}}$ | Đổi biến $x=\cos t$ hoặc L'Hospital $\to -\sqrt2$? |
| **60** | $\lim_{x\to 0} \frac{e^x - e^{-x} - 2x}{x^3}$ | Taylor $\to \frac13$ |
| **61** | $\lim_{x\to 0} \frac{\ln(1+x+x^2) - x}{x^2}$ | Taylor $\to \frac12$ |
| **62** | $\lim_{x\to 0} \frac{\tan x - \sin x}{x^3}$ | Lặp bài 52 |
| **63** | $\lim_{x\to \infty} x(\sqrt{x^2+1} - x)$ | Nhân đồng thức $\to \frac12$ |
| **64** | $\lim_{x\to \infty} x(\ln(x+1) - \ln x)$ | $\ln(1+\frac1x) \sim \frac1x \to 1$ |
| **65** | $\lim_{x\to \infty} \frac{\ln x}{x}$ | L'Hospital $\to 0$ |
| **66** | $\lim_{x\to 0} \frac{\sin x - x\cos x}{x^3}$ | Taylor $\to \frac13$ |
| **67** | $\lim_{x\to 0} \frac{\tan(\sin x) - \sin(\tan x)}{x^7}$ | Taylor bậc 7 $\to \frac1{30}$ |
| **68** | $\lim_{x\to 0} \frac{\arctan(\arcsin x) - \arcsin(\arctan x)}{x^7}$ | Taylor $\to 0$ (hàm lẻ) |
| **69** | $\lim_{x\to 0} \frac{\sqrt{1+x^2} - 1}{x^2}$ | Taylor $\to \frac12$ |
| **70** | $\lim_{x\to 0} \frac{(1+x)^{1/x} - e}{x}$ | Taylor $\ln(1+x)$ $\to -\frac e2$ |
| **71** | $\lim_{x\to 0} \frac{\ln(1+\sin x) - \sin x}{x^3}$ | Lặp bài 55 |
| **72** | $\lim_{x\to 0} \frac{e^{\sin x} - e^x}{x^2}$ | Taylor $\to -\frac12$ |
| **73** | $\lim_{x\to 0} \frac{2\arctan x - 2\arcsin x}{2\tan x - 2\sin x}$ | Taylor $\to 1$ |
| **74** | $\lim_{x\to 0} \frac{\arctan x - \arcsin x}{\tan x - \sin x}$ | Taylor $\to 1$ |
| **75** | $\lim_{x\to 1} \frac{\arcsin x - \frac\pi2}{\sqrt{1-x^2}}$ | Đổi biến $x=\cos t, t\to0$ $\to -\sqrt2$? |
| **76** | $\lim_{x\to 0} \frac{\sqrt{1-x^2}-1}{x^2}$ | Taylor $\to -\frac12$ |
| **77** | $\lim_{x\to 0} \frac{\sqrt{1-x^2}-\cos x}{x^2}$ | Taylor $\to 0$ |
| **78** | $\lim_{x\to 0} \frac{\ln(\cos x)}{\ln(\cos 2x)}$ | Taylor $\to \frac14$ |
| **79** | $\lim_{x\to 0} \frac{\sin(\ln(1+x)) - \ln(1+\sin x)}{x^3}$ | Taylor $\to \frac16$ |
| **80** | $\lim_{x\to 0} \frac{\tan(\ln(1+x)) - \ln(1+\tan x)}{x^3}$ | Taylor $\to \frac12$ |
| **81** | $\lim_{n\to\infty} \sum_{k=2}^n \frac1{k\ln k}$ | Tích phân $\int_2^\infty \frac{dx}{x\ln x} = \ln\ln x\vert_2^\infty = \infty$ |
| **82** | $\lim_{n\to\infty} \lim_{x\to 0} \frac{1+\sum_{k=1}^n \sin^2(kx)}{n^3x^2}$ | $\sin^2(kx) \sim k^2x^2$, $\sum k^2 = \frac{n(n+1)(2n+1)}6 \to \frac13$, $e^{1/3} = \sqrt[3]e$ |

---

## 🎯 TÓM TẮT KỸ THUẬT "MUST-KNOW" TỪ FILE NÀY

### 1. Bộ Công Cụ Giới Hạn Dãy Số
| Kỹ thuật | Khi dùng | Ví dụ |
|----------|----------|-------|
| **Biến đổi đệ quy** | $x_{n+1} = f(x_n)$ | $x_{n+1} = \frac{x_n}{1+x_n} \to \frac1{x_{n+1}} = \frac1{x_n}+1$ |
| **Đơn điệu + Bị chặn** | CMR hội tụ, tìm giới hạn | $x_{n+1} = \sqrt{a+x_n}$ |
| **Telescoping (Tổng lồi)** | $a_n = b_n - b_{n-1}$ | $\arctan\frac1{2k^2} = \arctan(2k+1)-\arctan(2k-1)$ |
| **Riemann Sum** | $\frac1n\sum f(\frac kn)$ | $\sum\frac1{n+k} \to \int_0^1\frac{dx}{1+x}$ |
| **Stolz-Cesàro** | $\frac{\infty}{\infty}$ hoặc $\frac00$ dãy | $\frac{\sqrt[n]{n!}}{n}$, $\frac{\sum k^p}{n^{p+1}}$ |
| **Stirling** | $n! \sim \sqrt{2\pi n}(\frac ne)^n$ | $\frac{n!}{n^n}$, $\frac{(2n)!}{(n!)^2}$ |

---

### 2. Bộ Công Cụ Giới Hạn Hàm Số
| Kỹ thuật | Khi dùng | Ví dụ |
|----------|----------|-------|
| **L'Hospital** | $\frac00, \frac\infty\infty$ | $\frac{\ln\cos ax}{\ln\cos bx}$ |
| **Taylor/Peano** | Mọi dạng, cần bậc đủ | $\frac{\tan x-\sin x}{x^3} \to \frac12$ |
| **Đổi biến** | Đơn giản hóa biểu thức | $x = \cos t$ cho $\arcsin x$ |
| **Nhân đồng thức** | $\sqrt{A}-\sqrt{B}$ | $\sqrt{x^2+1}-x$ |
| **Bất đẳng thức** | Kẹp / So sánh | $\frac{\sin x}{x} \le 1$ |

---

### 3. Các Dạng Tổng Telescoping (Must-memorize)
| Tổng | Phân tích | Kết quả |
|------|-----------|---------|
| $\arctan\frac1{2k^2}$ | $\arctan(2k+1) - \arctan(2k-1)$ | $\frac\pi4$ |
| $\frac1{4k^4+1}$ | $\frac12(\frac1{2k^2-2k+1}-\frac1{2k^2+2k+1})$ | $\frac14$ |
| $\frac1{k(k+1)}$ | $\frac1k - \frac1{k+1}$ | $1$ |
| $\frac1{\sqrt{k}+\sqrt{k+1}}$ | $\sqrt{k+1} - \sqrt{k}$ | $\sqrt{n+1}-1$ |
| $\ln\frac{k+1}{k}$ | $\ln(k+1)-\ln k$ | $\ln(n+1)$ |

---

### 4. Các Chuỗi Taylor Cơ Bản (Must-memorize)
| Hàm | Taylor tại 0 | Bậc cần thiết |
|-----|--------------|---------------|
| $e^x$ | $1+x+\frac{x^2}2+\frac{x^3}6+\frac{x^4}{24}+\dots$ | Tùy bài |
| $\sin x$ | $x-\frac{x^3}6+\frac{x^5}{120}-\dots$ | Lẻ |
| $\cos x$ | $1-\frac{x^2}2+\frac{x^4}{24}-\dots$ | Chẵn |
| $\ln(1+x)$ | $x-\frac{x^2}2+\frac{x^3}3-\frac{x^4}4+\dots$ | $\vert x\vert<1$ |
| $\tan x$ | $x+\frac{x^3}3+\frac{2x^5}{15}+\dots$ | Lẻ |
| $\arcsin x$ | $x+\frac{x^3}6+\frac{3x^5}{40}+\dots$ | Lẻ |
| $\arctan x$ | $x-\frac{x^3}3+\frac{x^5}5-\dots$ | Lẻ |
| $(1+x)^\alpha$ | $1+\alpha x+\frac{\alpha(\alpha-1)}2x^2+\dots$ | Binomial |

---

## 🔗 LIÊN KẾT CHÉO

| MOC / Note | Nội dung liên quan |
|------------|-------------------|
| [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]] | MOC Giải tích - Phần giới hạn |
| [[Ly Thuyet Chuoi]] | Chuỗi số, hàm, lũy thừa |
| [[Tai Lieu Giai Tich]] | Lý thuyết Giải tích 3 chương |
| [[Theory-Day-So-Gioi-Han]] | Kỹ thuật giới hạn dãy/số |
| [[Formula-Cheatsheet-Template]] | Mẫu cheatsheet Giải tích |

---

## 📝 GHI CHÚ CÁ NHÂN (Điền khi ôn)

```
• SỐ BÀI TẬP: 82 bài (PDF ~103k ký tự)
  - Phân loại: 35 bài dãy số, 47 bài hàm số/tích phân
  - Có lời giải chi tiết cho TẤT CẢ 82 bài

• TOP 10 KỸ THUẬT XUẤT HIỆU NHIỀU NHẤT:
  1. Taylor series (bậc 2, 3, 4, 5, 7) - chiếm ~40 bài
  2. Stolz-Cesàro / Cesàro mean - ~10 bài
  3. Riemann sum / Tích phân - ~10 bài
  4. Telescoping (tổng lồi) - 5 bài (arctan, phân thức, căn thức)
  4. L'Hospital rule - ~10 bài
  5. Biến đổi đệ quy $x_{n+1}=f(x_n)$ - 8 bài
  6. Stirling approximation - 4 bài
  7. Đổi biến lượng giác ($x=\cos t, x=\sin t$) - 4 bài
  8. Kẹp (Squeeze theorem) - 5 bài
  9. Wallis product - 1 bài
  10. Newton-Raphson method - 3 bài

• CÁM BẪY THƯỜNG GẶP:
  - Taylor: CẦN ĐÚNG BẬC (sai bậc $\to$ sai kết quả)
  - L'Hospital: CHỈ khi $\frac00$ hoặc $\frac\infty\infty$, CẦN $g'(x)\neq0$ gần $x_0$
  - Stolz-Cesàro: $b_n$ PHẢI đơn điệu VÀ tiến tới $\infty$ (hoặc $0$)
  - Riemann sum: $\frac1n\sum f(\frac kn)$ CHỈ khi chia đều $[0,1]$
  - Telescoping: KIỂM TRA HẠT $b_n$ có triệt tiêu không
  - $\lim_{x\to0} \frac{\ln\cos ax}{\ln\cos bx} = \frac{a^2}{b^2}$ (KHÔNG phải $\frac ab$)
  - $\lim_{n\to\infty} \frac{\sqrt[n]{n!}}{n} = \frac1e$, $\lim \frac{n}{\sqrt[n]{n!}} = e$

• CÔNG THỨC PHẢI THUỘC LÒNG (TỪ FILE NÀY):
  - $\sum_{k=1}^n \arctan\frac1{2k^2} = \arctan(2n+1) - \arctan 1 \to \frac\pi4$
  - $\sum_{k=1}^n \frac{k}{4k^4+1} = \frac12(1 - \frac1{2n^2+2n+1}) \to \frac14$
  - $\lim_{x\to0} \frac{\tan x - \sin x}{x^3} = \frac12$
  - $\lim_{x\to0} \frac{\arcsin x - \arctan x}{x^3} = \frac12$
  - $\lim_{x\to0} \frac{\sin(\tan x) - \tan(\sin x)}{x^7} = \frac1{30}$
  - $\lim_{n\to\infty} \frac{\sqrt[n]{n!}}{n} = \frac1e$
  - $\lim_{n\to\infty} \frac{n}{\sqrt[n]{n!}} = e$
  - $\lim_{n\to\infty} \frac{1^1+2^2+\dots+n^n}{n^n} = 1$
  - $\lim_{n\to\infty} \frac{\sum_{k=1}^n k^p}{n^{p+1}} = \frac1{p+1}$
  - $\sum_{k=1}^\infty \frac1{(2k-1)^2} = \frac{\pi^2}8$

• BÀI "MUST-DO" TRƯỚC KHI THI (chọn 20 bài đại diện):
  1. Bài 1: $x_{n+1} = \frac{x_n}{1+x_n}$ (biến đổi $1/x$)
  2. Bài 3: Newton-Raphson $\sqrt{a}$ ($x_{n+1}=\frac12(x_n+\frac a{x_n})$)
  3. Bài 6: AGM ($x_{n+1}=\frac{x_n+y_n}2, y_{n+1}=\sqrt{x_ny_n}$)
  4. Bài 16: $\frac{\sqrt[n]{n!}}{n} \to \frac1e$ (Stolz/Stirling)
  5. Bài 18: Wallis product $\frac{1\cdot3\cdot5\cdots}{2\cdot4\cdot6\cdots}\sqrt{n} \to \frac1{\sqrt\pi}$
  6. Bài 22: $\sqrt[n]{a^n+b^n} \to \max(a,b)$
  7. Bài 24: $\sum\frac{n}{n^2+k^2} \to \frac\pi4$ (Riemann)
  8. Bài 36: $\frac{\ln\cos ax}{\ln\cos bx} \to \frac{a^2}{b^2}$ (Taylor/L'Hospital)
  9. Bài 39: $\sum\arctan\frac1{2k^2} \to \frac\pi4$ (Telescoping)
  10. Bài 40: $\sum\frac{k}{4k^4+1} \to \frac14$ (Telescoping)
  11. Bài 41: Cấp số nhân $\frac{3^{k+1}-1}2 / 5^{k+2} \to \frac{17}{200}$
  12. Bài 47: Đệ quy bậc 2 $x_n = \frac{x_{n-1}+\lambda x_{n-2}}{1+\lambda}$
  13. Bài 48: $\frac{n}{\sqrt[n]{n!}} \to e$
  14. Bài 49: Liên phân số $x_n=\frac1{1+x_{n-1}} \to \frac{\sqrt5-1}2$
  15. Bài 52: $\frac{\tan x-\sin x}{x^3} \to \frac12$ (Taylor bậc 3)
  16. Bài 54: $\frac{\sin(\tan x)-\tan(\sin x)}{x^7} \to \frac1{30}$ (Taylor bậc 7)
  17. Bài 67: Tương tự bài 54
  18. Bài 73: $\frac{2\arctan x-2\arcsin x}{2\tan x-2\sin x} \to 1$
  19. Bài 81: $\sum\frac1{k\ln k}$ phân kỳ (Tích phân $\int\frac{dx}{x\ln x}$)
  20. Bài 82: Double limit $\lim_n\lim_x \frac{1+\sum\sin^2(kx)}{n^3x^2} \to \sqrt[3]e$

• THỜI GIAN ƯỚC LƯỢNG: 2 tuần (làm chậm, hiểu kỹ Taylor/Stolz), 3-4 ngày (ôn tập nhanh)
```