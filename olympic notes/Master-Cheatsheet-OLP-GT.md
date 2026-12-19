---
title: "⚡ MASTER CHEATSHEET — GIẢI TÍCH OLP (22 Core Patterns)"
date: 2026-12-19
tags:
  - OLP/cheatsheet
  - OLP/GT
aliases:
  - Master Cheatsheet GT
---

# ⚡ MASTER CHEATSHEET — GIẢI TÍCH OLP (22 CORE PATTERNS)

> **Mục đích:** Tờ tra cứu nhanh 1 trang trước giờ thi, gói gọn 22 dạng trọng tâm Nhóm 1 Giải tích.

## 1. Dãy số, Giới hạn & Chuỗi
- **[[Pattern-GT-Recurrence-Sequences|Dãy truy hồi]]**: Đơn điệu + bị chặn (Weierstrass); chia chẵn–lẻ nếu $f$ nghịch biến; AGM Gauss $a_{n+1}=\frac{a_n+b_n}{2}, b_{n+1}=\sqrt{a_nb_n}$; Bổ đề Fekete $a_{m+n}\le a_m+a_n \implies a_n/n \to \inf a_n/n$.
- **[[Pattern-GT-Cesaro-Stolz|Cesàro–Stolz]]**: Dạng $\frac{*}{\infty}$ (mẫu tăng ngặt ra $\infty$) hoặc $\frac{0}{0}$ (mẫu giảm ngặt về $0$). Với $x_{n+1} = x_n - c x_n^p \to 0$, nâng $x_n^{1-p}$ để lấy sai phân bậc nhất!
- **[[Pattern-GT-Riemann-Sum-Limit|Tổng Riemann]]**: $\frac{1}{n}\sum_{k=1}^n f(k/n) \to \int_0^1 f$. Tích dạng $\sqrt[n]{\prod}$ $\to$ lấy $\ln$. Sai số bậc 1: $n\left(\frac{1}{n}\sum f(k/n) - \int_0^1 f\right) \to \frac{f(1)-f(0)}{2}$.
- **[[Pattern-GT-Series-Convergence|Chuỗi số]]**: So sánh, D'Alembert, Cauchy, Raabe ($n(\frac{a_n}{a_{n+1}}-1)$), ngưng tụ Cauchy ($\sum a_n \sim \sum 2^k a_{2^k}$), Dirichlet/Abel cho chuỗi đan dấu/lượng giác. Olivier: $a_n \downarrow 0, \sum a_n < \infty \implies n a_n \to 0$.
- **[[Pattern-GT-Series-Power|Chuỗi lũy thừa]]**: $R = 1/\limsup |a_n|^{1/n}$. Định lý Abel (liên tục tại biên hội tụ) & Định lý Tauber ($n a_n \to 0$).
- **[[Pattern-GT-Uniform-Convergence|Hội tụ đều]]**: Weierstrass M-test, Dirichlet/Abel cho chuỗi hàm, Định lý Dini (đơn điệu + liên tục trên compact $\implies$ đều), Pólya (đơn điệu hội tụ về hàm liên tục). Chú ý chuyển $\lim$ qua $\int$ (đều trên $[a,b]$) và đạo hàm ($f_n' \rightrightarrows g$).

## 2. Vi phân, Hàm phụ, Khai triển & Bất đẳng thức
- **[[Pattern-GT-MVT-Auxiliary|MVT & Hàm phụ]]**:
  - Cần $f'(c) + \alpha f(c) = 0 \implies$ chọn $h(x) = e^{\alpha x}f(x)$.
  - Cần $f'(c) + g(c)f(c) = 0 \implies h(x) = e^{G(x)}f(x)$; cần $c f'(c) + k f(c) = 0 \implies h(x) = x^k f(x)$.
  - Định lý Darboux: $f'$ luôn có tính chất giá trị trung gian dù không liên tục.
- **[[Pattern-GT-Higher-Derivatives-Leibniz|Đạo hàm cấp cao & Leibniz]]**: $(uv)^{(n)} = \sum \binom{n}{k} u^{(k)}v^{(n-k)}$. Tách phân thức phức cho $\frac{1}{x^2+1}$; lập phương trình vi phân bậc 1–2 rồi lấy đạo hàm cấp $n$ tại $x=0$ để tìm truy hồi $f^{(n)}(0)$.
- **[[Pattern-GT-Taylor-Remainder|Dư Taylor]]**:
  - Peano cho giới hạn; Lagrange/tích phân cho BĐT.
  - BĐT Landau trên $\mathbb{R}$: $\|f'\|_\infty \le \sqrt{2\|f\|_\infty\|f''\|_\infty}$.
  - Trên $[0,1]$ với $f(0)=f(1)=0$: $|f(x)| \le \frac{M_2}{2}x(1-x) \implies \left|\int_0^1 f\right| \le \frac{M_2}{12}$.
- **[[Pattern-GT-Convex-Jensen|Hàm lồi & Jensen]]**: Hermite–Hadamard $f(\frac{a+b}{2}) \le \frac{1}{b-a}\int_a^b f \le \frac{f(a)+f(b)}{2}$; Karamata (trội); Young $ab \le \frac{a^p}{p}+\frac{b^q}{q}$; log-lồi cho $\Gamma(x)$.
- **[[Pattern-GT-Fixed-Point|Điểm bất động]]**: Brouwer 1D ($g(x)=f(x)-x$ đổi dấu), Banach co (và co lặp $f^m$), Knaster–Tarski (đơn điệu trên $[0,1]$), dây cung Lévy ($f(c+1/n)=f(c)$).
- **[[Pattern-GT-Functional-Equation|Phương trình hàm]]**: Cauchy cộng tính ($+$ liên tục tại 1 điểm / đơn điệu / bị chặn 1 phía trên 1 khoảng $\implies cx$), Pexider, Jensen, D'Alembert ($f(x+y)+f(x-y)=2f(x)f(y) \implies 1, \cos ax, \cosh ax$).

## 3. Tích phân, Đa biến & Phương trình vi phân
- **[[Pattern-GT-Change-Variables|Đổi biến tích phân]]**: King's property $x \mapsto a+b-x$; nghịch đảo $x \mapsto 1/x$; phép thế Glasser $\int_{-\infty}^\infty f(x-a/x)dx = \int_{-\infty}^\infty f(u)du$; Euler $\int_0^{\pi/2}\ln\sin x\,dx = -\frac{\pi}{2}\ln 2$.
- **[[Pattern-GT-Improper-Integral|Tích phân suy rộng]]**: Dirichlet/Abel (Fresnel $\sin(x^2)$), Frullani $\int_0^\infty \frac{f(ax)-f(bx)}{x}dx = (f(\infty)-f(0))\ln\frac{a}{b}$, Bổ đề Barbalat (liên tục đều + khả tích $\implies f(\infty)=0$), Raabe $\int_0^1 \ln\Gamma(x)dx = \frac{1}{2}\ln(2\pi)$.
- **[[Pattern-GT-Parametric-Integral|Tích phân tham số (Feynman)]]**: Đạo hàm dưới dấu tích phân (nhớ kiểm tra hàm trội $L^1$!) hoặc tách $\frac{e^{-ax}-e^{-bx}}{x} = \int_a^b e^{-ux}du$ rồi dùng Fubini.
- **[[Pattern-GT-Integral-Limits-Moment|Giới hạn tích phân & Moment]]**: Định lý Moment ($\int_0^1 x^n f = 0 \implies f \equiv 0$ qua Weierstrass); $\|f\|_p \to \|f\|_\infty$; $n\int_0^1 x^n f \to f(1)$; Bổ đề Fejér $\int_0^1 f(x)g(nx)dx \to (\int f)(\bar{g})$.
- **[[Pattern-GT-Integral-Inequalities|Bất đẳng thức tích phân]]**: Cauchy–Schwarz (mẹo dịch hằng số $x - 1/2$ khi $\int f = 0$), Hölder, Minkowski, Wirtinger ($\int_0^\pi y^2 \le \int_0^\pi y'^2$), Opial ($\int_0^a |ff'| \le \frac{a}{2}\int_0^a f'^2$), Grüss, Young tích phân.
- **[[Pattern-GT-Double-Integral-Change-Order|Tích phân kép & Đổi thứ tự]]**: Đổi dải $dy\,dx \leftrightarrow dx\,dy$; tọa độ cực / cực suy rộng ($x=r\cos^3\theta$); công thức lặp Cauchy $\frac{1}{(n-1)!}\int_0^x (x-t)^{n-1}f(t)dt$.
- **[[Pattern-GT-Multivariable-Limit|Giới hạn nhiều biến]]**: Tọa độ cực, AM–GM trọng số để chứng minh tồn tại; chọn đường cong $y = mx^k$ để chứng minh không tồn tại.
- **[[Pattern-GT-Linear-ODE|PTVP tuyến tính]]**: Công thức Abel cho Wronskian, biến thiên hằng số, phương trình Euler–Cauchy ($x = e^t$), năng lượng Lyapunov ($E = \frac{1}{2}(y^2+y'^2)$), tách nghiệm Sturm.
- **[[Pattern-GT-Differential-Inequality|BĐT vi phân & Gronwall]]**: Nhân tử tích phân $e^{\int p}$, Gronwall vi phân/tích phân, so sánh Sturm, phản chứng nổ nghiệm ($y' \ge y^2 + 1$ qua $\arctan y$).
- **[[Pattern-GT-Metric-Compact|Không gian Metric & Compact]]**: Tập đóng lồng nhau Cantor ($\operatorname{diam} \to 0$), Compact $\iff$ đầy đủ + hoàn toàn bị chặn, Arzelà–Ascoli (bị chặn đều + đồng liên tục), Baire Category.
