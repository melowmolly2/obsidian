---
title: "📝 Tổng Hợp Bài Tập Viết Tay — Giải Tích OLP 2026 (6 Chuyên Đề)"
date: 2026-12-19
tags:
  - OLP/2026
  - OLP/GT
  - OLP/exercises
aliases:
  - Bài tập viết tay Giải tích 2026
---

# 📝 TỔNG HỢP BÀI TẬP VIẾT TAY — GIẢI TÍCH OLP 2026

> **Nguồn:** Chuyển thể và sắp xếp lại đúng thứ tự từ 25 trang ghi chép tay đội tuyển OLP Giải tích 2026 (gồm 6 phần: Dãy số & Hàm số, BTVN Hàm số & Vi phân, Phép tính vi phân, Phép tính tích phân hàm 1 biến, Chuỗi số & Chuỗi hàm, Không gian mêtric).

---

## PHẦN 1: DÃY SỐ VÀ HÀM SỐ

### Câu 1
Cho dãy số
$$x_k = \frac{1}{2!} + \frac{2}{3!} + \dots + \frac{k}{(k+1)!}, \quad \forall k = 1, 2, \dots, 2026.$$
Tìm giới hạn:
$$I = \lim_{n \to \infty} \sqrt[n]{x_1^n + x_2^n + \dots + x_{2026}^n}.$$

### Câu 2
a) Tìm giới hạn:
$$\lim_{n \to \infty} \left(\prod_{i=1}^{2n} \frac{i - n + \sqrt{n^2 + (i - n)^2}}{n^{2n}}\right).$$
*(Lưu ý: biểu thức gốc viết $\lim_{n\to\infty} \frac{1}{n^{2n}}\prod_{i=1}^{2n}\left(i - n + \sqrt{n^2 + (i-n)^2}\right)$.)*

b) Cho hai dãy số $\{a_n\}, \{b_n\}$ thỏa mãn:
$$\begin{cases} a_1 = a \\ a_{n+1} = \dfrac{a_n + b_n}{2} \end{cases} \quad \text{và} \quad \begin{cases} b_1 = b \\ b_{n+1} = \dfrac{a_{n+1} + b_n}{2}. \end{cases}$$
Chứng minh rằng $\lim_{n \to \infty} a_n = \lim_{n \to \infty} b_n$.

### Câu 3
Cho dãy $\{x_n\}$ thỏa mãn:
$$\begin{cases} x_1 = -1 \\ x_{n+1} = 2x_n + 3n + 2^n, \quad \forall n = 1, 2, \dots \end{cases}$$
Tìm $x_{2026}$.

### Câu 4
Cho dãy $\{a_n\}$ thỏa mãn $a_{n+1} = \dfrac{a_n^2}{a_n^2 - a_n + 1}$.
1) Chứng minh rằng $a_n$ giảm và tìm $\lim_{n \to \infty} a_n$.
2) Tìm $\lim_{n \to \infty} \sum_{k=1}^n a_k$.

### Câu 5
Cho dãy $\{x_n\}$ thỏa mãn:
$$\begin{cases} x_1 = 1 \\ x_{n+1} = 2025 \ln(x_n^2 + 2026^2) - 2026^2, \quad \forall n \ge 1. \end{cases}$$
Chứng minh rằng $\{x_n\}$ có giới hạn trong khoảng $(-2026^2, 0)$.

### Câu 6
Cho dãy $\{u_n\}$ thỏa mãn:
$$u_1 = 2026, \qquad u_n = \frac{u_{n-1} + 1}{2u_{n-1}}.$$
Tìm $u_n$ và tính $\lim_{n \to \infty} u_n$.

### Câu 7
Tính $\lim_{n \to \infty} \dfrac{1}{1 + \frac{1}{2} + \frac{1}{3} + \dots + \frac{1}{n}}$.

### Câu 8
Cho $a_1, a_2, \dots, a_m \in \mathbb{R}$ thỏa mãn:
$$\sqrt[n]{1} + \sqrt[n]{2} + \dots + \sqrt[n]{2026} = \sqrt[n]{a_1} + \sqrt[n]{a_2} + \dots + \sqrt[n]{a_m}, \quad \forall n \in \mathbb{N}^*.$$
Tính $P = a_1 a_2 \cdots a_m$.

### Câu 9
Cho $x_1, x_2, x_3 > 0$ và $x_{n+3} = \sqrt[3]{x_n x_{n+1} x_{n+2}}$ với mọi $n = 1, 2, \dots$
Dãy có hội tụ không? Tìm $\lim_{n \to \infty} x_n$ nếu nó hội tụ.

### Câu 10
Cho $\{u_n\}$ thỏa mãn:
$$u_1 = u_2 = 1, \qquad u_{n+1} = \frac{u_n^2(u_{n-1} + 1)}{u_{n-1}}, \quad \forall n \ge 2.$$
Tìm:
$$\lim_{n \to \infty} \frac{u_n}{u_{n+1}} \quad \text{và} \quad \lim_{n \to +\infty} \frac{(u_1 + u_2 + \dots + u_n)u_n}{2u_{n+1} + 1}.$$

### Câu 11
Chứng minh rằng hàm số $f(x) = \sin(x^{2026})$ không tuần hoàn trên $\mathbb{R}$.

### Câu 12
a) Giả sử $f(x)$ xác định trên $[0, +\infty)$, $\lim_{x \to +\infty} f(x) = 0$, $g(x)$ là hàm tuần hoàn trên $\mathbb{R}$, và $f(x) + g(x)$ tăng trên $[0, +\infty)$. Chứng minh rằng $g(x)$ là hằng số.

b) Áp dụng: Tìm tất cả các hàm $\varphi(x)$ xác định, tăng trên $[0, +\infty)$, thỏa mãn:
$$\varphi(x + 1) - \varphi(x) = e^{-x}, \quad \forall x \in [0, +\infty).$$

### Câu 13
Cho $f$ liên tục trên $[0, 1]$. Tính giới hạn $\lim_{n \to \infty} \int_0^1 x^n f(x)\,dx$.

### Câu 14
Cho $f$ là hàm số dương, liên tục trên $\mathbb{R}$. Đặt:
$$\varphi(x) = \frac{\int_0^x t f(t)\,dt}{\int_0^x f(t)\,dt} \quad (x > 0).$$
1) Chứng minh rằng $\varphi(x)$ là hàm tăng trên $(0, +\infty)$. Tìm $\lim_{x \to 0^+} \varphi(x)$.
2) Tính $\lim_{n \to \infty} \sum_{i=1}^{2026} \left(\varphi\left(\frac{2025n + i}{n}\right) - \varphi\left(\frac{2025n + i - 1}{n}\right)\right)$.

### Câu 15
Cho $f, g: \mathbb{R} \to \mathbb{R}$ thỏa mãn:
$$(f(x) - f(y))(g(x) - g(y)) = 0, \quad \forall x, y \in \mathbb{R}.$$
Chứng minh rằng $f$ là hàm hằng hoặc $g$ là hàm hằng.

### Câu 16
Cho $f(x) = x\ln(1 + x)$.
a) Chứng minh rằng với mọi $x > 0$, tồn tại duy nhất $c(x) \in (0, x)$ sao cho $f'(c(x)) = \ln(1 + x)$.
b) Tính $\lim_{x \to 0^+} \dfrac{c(x)}{x}$.

### Câu 17 *(có lời giải viết tay)*
Cho $\{b_n\}_{n=0}^\infty$ là dãy số dương xác định bởi:
$$\begin{cases} b_0 = 1 \\ b_n = 2 + \sqrt{b_{n-1}} - 2\sqrt{1 + \sqrt{b_{n-1}}}, \quad \forall n = 1, 2, 3, \dots \end{cases}$$
Đặt $S_n = \sum_{k=0}^n 2^k b_k$. Tính $\lim_{n \to \infty} S_n$.

> [!hint]- Lời giải viết tay
> Ta có:
> $$b_n = 1 + \sqrt{b_{n-1}} - 2\sqrt{1 + \sqrt{b_{n-1}}} + 1 = \left(\sqrt{1 + \sqrt{b_{n-1}}} - 1\right)^2 \implies b_n > 0 \;\forall n.$$
> Suy ra:
> $$1 + \sqrt{b_n} = \left(1 + \sqrt{b_{n-1}}\right)^{1/2} \quad (1)$$
> Bình phương hai vế: $(1 + \sqrt{b_n})^2 = 1 + \sqrt{b_{n-1}} \implies \sqrt{b_{n-1}} = b_n + 2\sqrt{b_n} \implies b_n = \sqrt{b_{n-1}} - 2\sqrt{b_n}$.
> Nhân với $2^n$: $2^n b_n = 2^n\sqrt{b_{n-1}} - 2^{n+1}\sqrt{b_n}$. Lấy tổng rút gọn:
> $$S_n = \sum_{k=0}^n 2^k b_k = \sum_{k=1}^n \left(2^k\sqrt{b_{k-1}} - 2^{k+1}\sqrt{b_k}\right) + 2^0 b_0 = 2\sqrt{b_0} - 2^{n+1}\sqrt{b_n} + b_0 = 3 - 2^{n+1}\sqrt{b_n}.$$
> Từ $(1)$ quy nạp: $1 + \sqrt{b_n} = (1 + \sqrt{b_0})^{1/2^n} = 2^{1/2^n} \implies \sqrt{b_n} = 2^{1/2^n} - 1$.
> Đặt $a_n = \frac{1}{2^n} \to 0$: $2^{n+1}\sqrt{b_n} = 2 \cdot \frac{2^{a_n} - 1}{a_n} \xrightarrow{\text{L'Hôpital}} 2\ln 2$.
> Vậy $\lim_{n \to \infty} S_n = 3 - 2\ln 2$.

### Câu 18 *(có lời giải viết tay)*
Xét $Q(x) = x^2 + 4x + 2026$. Giả sử $P(x) = x^{2026} + a_{2025}x^{2025} + \dots + a_1 x + a_0$ có $2026$ nghiệm thực phân biệt và đa thức $P(Q(x))$ không có nghiệm thực. Chứng minh rằng $P(2026) > 4^{2026}$.

> [!hint]- Lời giải viết tay
> Ta có $Q(x) = (x + 2)^2 + (2026 - 4) \ge 2022$ với mọi $x \in \mathbb{R}$.
> Gọi các nghiệm của $P(x)$ là $z_1, z_2, \dots, z_{2026}$. Vì $P(Q(x))$ vô nghiệm thực nên mọi phương trình $Q(x) = z_k$ ($k = 1, \dots, 2026$) đều vô nghiệm thực.
> Do $Q(x)$ nhận mọi giá trị $\ge 2022$, bắt buộc $z_k < 2022$ với mọi $k$.
> Khi đó $2026 - z_k > 4$, suy ra $P(2026) = \prod_{k=1}^{2026}(2026 - z_k) > 4^{2026}$ (đpcm).

### Câu 19 *(có lời giải viết tay)*
Cho $x_1 = a \in (0, \pi)$, $x_{n+1} = \sin x_n$ với mọi $n \in \mathbb{N}^*$. Tính:
$$\lim_{n \to +\infty} \frac{x_{n+1} + x_n x_{n+1} - x_n}{x_n^2}.$$

> [!hint]- Lời giải viết tay
> Với $0 < x < \pi$ ta có $0 < \sin x < x \implies 0 < x_{n+1} < x_n$. Vậy $\{x_n\}$ giảm và bị chặn dưới bởi $0$, nên tồn tại $l = \lim x_n \in [0, \pi)$ thỏa $l = \sin l \implies l = 0$.
> Đặt $A_n = \frac{\sin x_n + x_n\sin x_n - x_n}{x_n^2}$. Xét $\lim_{x \to 0} \frac{\sin x + x\sin x - x}{x^2}$:
> Áp dụng L'Hôpital 2 lần:
> $$\lim_{x \to 0} \frac{\cos x + \sin x + x\cos x - 1}{2x} = \lim_{x \to 0} \frac{-\sin x + 2\cos x - x\sin x}{2} = 1.$$
> Vậy $\lim_{n \to \infty} A_n = 1$.

---

## PHẦN 2: BÀI TẬP VỀ NHÀ TUẦN TRƯỚC (HÀM SỐ & VI PHÂN)

### Câu 1
Với $|q| < 1$, tìm tất cả các hàm $f: \mathbb{R} \to \mathbb{R}$ liên tục tại $0$ và thỏa mãn:
$$f(x) + f(qx) = 0, \quad \forall x \in \mathbb{R}.$$

### Câu 2
Cho $f$ liên tục trên $[0, 2]$, khả vi trên $(0, 2)$. Chứng minh rằng tồn tại $c \in (0, 2)$ sao cho:
$$f'(c) + \frac{1 - c}{c(2 - c)}\operatorname{ch}(f(c)) = 0, \qquad \text{với } \operatorname{ch}(x) := \frac{e^x + e^{-x}}{2}.$$
*(Trong bản viết tay ký hiệu $\operatorname{sh}(x) := \frac{e^x + e^{-x}}{2}$.)*

### Câu 3
a) Chứng minh rằng không tồn tại hàm số khả vi liên tục $f: \mathbb{R} \to \mathbb{R}$ ($f \in C^1(\mathbb{R})$) sao cho:
$$\begin{cases} f(x) > 0 \\ f'(x) = f(f(x)), \quad \forall x \in \mathbb{R}. \end{cases}$$

b) Cho $f: [0, N] \to \mathbb{R}$ khả vi liên tục đến cấp 2 ($f \in C^2[0, N]$) và với mọi $x \in [0, N]$ ta có $|f'(x)| < 2026$ và $f''(x) > 0$. Với $k$ số tự nhiên $0 \le m_1 < m_2 < \dots < m_k \le N$, đặt $n_i = f(m_i)$, $b_i = n_i - n_{i-1}$, $a_i = m_i - m_{i-1}$ ($\forall i = \overline{1, k}$). Chứng minh rằng:
$$-2026 < \frac{b_1}{a_1} < \frac{b_2}{a_2} < \dots < \frac{b_k}{a_k} < 2026.$$

### Câu 4
Xét $f(x) = x^2 - 2\cdot 2026\,x + 2026\cdot 2027$ ($x \in \mathbb{R}$). Định nghĩa $f^{(n)}(x) = f(f^{(n-1)}(x))$ với mọi $n \in \mathbb{N}^*$, $x \in \mathbb{R}$. Tính tích phân:
$$I = \int_0^1 f^{(2026)}(x)\,dx.$$

### Câu 5
Cho $f \in C^n(0, +\infty)$ ($n \in \mathbb{N}^*$) và tồn tại $\lim_{x \to +\infty} f^{(n)}(x)$. Giả sử $\lim_{x \to +\infty} f(x) = a \in \mathbb{R}$. Tìm $\lim_{x \to +\infty} f^{(n)}(x)$.

### Câu 6
a) Cho $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x) - 2x^4$ và $f(x) - x$ đều đồng biến. Chứng minh rằng hàm $f(x) - x^2$ cũng là hàm đồng biến.

b) Cho $f: [0, 1] \to [-1, 1]$ có đạo hàm trên đoạn $[0, 1]$ và $f(0) = f(1) = 0$. Chứng minh rằng phương trình $f'(x) + 2\tan f(x) = 0$ có ít nhất 1 nghiệm thuộc $(0, 1)$.

---

## PHẦN 3: BÀI TẬP PHÉP TÍNH VI PHÂN

### Câu 1
Cho hàm số $f$ khả vi vô hạn trên $\mathbb{R}$ thỏa mãn $f^{(k)}(0) = 0$ ($k = 0, 1, 2, \dots$) và $f^{(k)}(x) \ge 0$ với mọi $k \in \mathbb{N}$, mọi $x > 0$. Chứng minh rằng $f(x) = 0$ với mọi $x > 0$.

### Câu 2
Cho $f: [0, 1] \to \mathbb{R}$ khả vi liên tục thỏa mãn $f(0) = 0$, $f(1) = 1$. Chứng minh rằng với mọi $n \in \mathbb{N}^*$, tồn tại các số $x_1, x_2, \dots, x_n \in [0, 1]$ sao cho:
$$\frac{1}{f'(x_1)} + \frac{1}{f'(x_2)} + \dots + \frac{1}{f'(x_n)} = n.$$

### Câu 3
Cho $f: [a, b] \to \mathbb{R}$ khả vi cấp 2 và thỏa mãn $f'(a) = f'(b) = 0$. Chứng minh rằng tồn tại $c \in (a, b)$ sao cho:
$$|f''(c)| \ge \frac{4}{(b - a)^2}|f(b) - f(a)|.$$

### Câu 4
Cho $f(x)$ khả vi trên $[0, +\infty)$ và $\lim_{x \to +\infty} f'(x) = 0$. Chứng minh rằng $\lim_{x \to +\infty} \dfrac{f(x)}{x} = 0$.

### Câu 5
Cho $f$ liên tục, khả vi trên $\mathbb{R}$ sao cho $f(1) = 0$. Chứng minh phương trình $x f'(x) = (x - 2026)f(x)$ có nghiệm.

### Câu 6
Chứng minh rằng nếu $f(x)$ khả vi liên tục trên $[0, 2]$ ($f'$ liên tục) và thỏa mãn $f(0) = 1$, $f(2) = 3$, $|f'(x)| \le 2$ với mọi $x \in [0, 2]$ thì:
$$\int_0^2 f(x)\,dx > 2.$$

### Câu 7
Cho $f$ liên tục đều trên $(0, +\infty)$. Trong hai giới hạn sau, giới hạn nào chắc chắn tồn tại hữu hạn: $\lim_{x \to 0^+} f(x)$ và $\lim_{x \to +\infty} f(x)$?

### Câu 8
Cho $f \in C^2[0, 1]$ sao cho $|f(x)| \le 1$ với mọi $x \in [0, 1]$. Chứng minh tồn tại $c \in [0, 1]$ thỏa mãn $|f''(c)| \le 16$.

### Câu 9
Cho $f \in C^1(a, b)$ thỏa $\lim_{x \to a^+} f(x) = +\infty$, $\lim_{x \to b^-} f(x) = -\infty$ và $f^2(x) + f'(x) \ge -1$ với mọi $x \in (a, b)$. Chứng minh rằng $b - a \ge \pi$ và cho ví dụ để có $b - a = \pi$.

### Câu 10
Cho $f$ liên tục trên $[2026, 2028]$ và $\int_{2026}^{2028} f(x)\,dx = 0$. Chứng minh tồn tại $c \in (2026, 2028)$ sao cho:
$$2c f(c) = \int_{2026}^c f(x)\,dx.$$

### Câu 11
Cho $f$ liên tục trên $[0, a]$, khả vi trên $(0, a)$ sao cho $f(a) = 0$. Chứng minh tồn tại $c \in (0, a)$ để $f'(c) = f(c)\left(1 - \frac{1}{c}\right)$.
