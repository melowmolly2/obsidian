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


---

## PHẦN 4: PHÉP TÍNH TÍCH PHÂN HÀM MỘT BIẾN

*(Nguồn: Trang 8, 7, 5, 6)*

### Câu 1
Tính tích phân:
$$\int_0^{\pi/2} \frac{\alpha\sin x + \beta\cos x}{\alpha\cos x + \beta\sin x}\,dx \quad \text{với } \alpha \ge \beta > 0.$$

### Câu 2
Cho $f \in C^2[-1, 1]$ (khả vi liên tục đến cấp 2) với $f(0) = 0$. Chứng minh rằng:
$$\int_{-1}^1 \bigl(f''(x)\bigr)^2\,dx \ge 10\left[\int_{-1}^1 f(x)\,dx\right]^2.$$

### Câu 3
Cho $f$ liên tục trên $[0, 1]$ với $\max_{x \in [0, 1]} f(x) = 2$, $\min_{x \in [0, 1]} f(x) = \frac{1}{2}$. Chứng minh rằng:
$$\int_0^1 f(x)\,dx \cdot \int_0^1 \frac{1}{f(x)}\,dx \le \frac{25}{8}.$$
*(Ghi chú: Bản viết tay ghi dấu giữa hai tích phân trông như `-` hoặc `·`; theo bất đẳng thức Kantorovich với $M = 2, m = \frac{1}{2}$ ta có $\int_0^1 f \cdot \int_0^1 \frac{1}{f} \le \frac{(M+m)^2}{4Mm} = \frac{25}{16} < \frac{25}{8}$.)*

### Câu 4
Cho hàm $f \in C^1([a, b])$, $f(a) \ge 0$, $f'(x) \ge (t - 2)(x - a)^{t - 3}$ với mọi $x \in [a, b]$, $t \ge 3$. Chứng minh rằng:
$$\left(\int_a^b f(x)\,dx\right)^{t - 1} \le \int_a^b [f(x)]^t\,dx.$$

### Câu 5
Giả sử $f$ khả vi liên tục trên $[0, 1]$, $f(0) = 0$ và $0 \le f'(x) \le 1$ với mọi $x \in [0, 1]$. Chứng minh rằng:
$$\left(\int_0^1 f(x)\,dx\right)^2 \ge \int_0^1 \bigl(f(x)\bigr)^3\,dx.$$
Cho ví dụ về $f$ mà có đẳng thức xảy ra.

### Câu 6
Cho $f: (-1, 1) \to \mathbb{R}$ khả vi đến cấp 2 sao cho $f(0) = 1$ và $f''(x) + 2f'(x) + f(x) \ge 1$ với mọi $x \in (-1, 1)$. Tìm giá trị nhỏ nhất của:
$$\int_{-1}^1 e^x f(x)\,dx.$$

### Câu 7
Cho $f: [0, 2026] \to (0, +\infty)$ là hàm khả tích và $f(x)f(2026 - x) = 1$ với mọi $x \in [0, 2026]$. Chứng minh rằng:
$$\int_0^{2026} f(x)\,dx \ge 2026.$$

### Câu 8
Tính tích phân:
$$I = \int_{-\pi}^{\pi} \frac{\sin(nx)}{(1 + 2026^x)\sin x}\,dx.$$

### Câu 9
Cho $f: [0, 1] \to \mathbb{R}$ liên tục với $\int_0^1 f(x)\,dx = \int_0^1 x f(x)\,dx$. Chứng minh rằng tồn tại $c \in (0, 1)$ sao cho:
$$c f(c) + 2026\int_0^c f(x)\,dx = 0.$$

### Câu 10
Cho $\mathcal{F}$ là lớp tất cả các hàm $f: [-1, 1] \to [0, +\infty)$ sao cho $f(-1) = f(1) = 1$ và $|f(x) - f(y)| \le 2026|x - y|$ với mọi $x, y \in [-1, 1]$.
1. Chứng minh rằng nếu $f \in \mathcal{F}$ thì $f$ liên tục.
2. Chứng minh rằng nếu $f \in \mathcal{F}$ thì $\int_{-1}^1 f(x)\,dx \ge \frac{1}{2026}$.
3. Dấu bằng trong ý (2) có đạt được hay không?

### Câu 11
Chứng minh rằng:
$$\sin x \cdot \ln\left(\frac{1 + \sin x}{1 - \sin x}\right) > 2x^2 \quad \forall x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \setminus \{0\}.$$

### Câu 12
Cho $f: [0, 1] \to \mathbb{R}$ khả vi sao cho $f'$ liên tục trên $[0, 1]$ và $f(0) = 0$. Chứng minh rằng:
$$\int_0^1 |f'(x)f(x)|\,dx \le \frac{1}{2}\int_0^1 |f'(x)|^2\,dx.$$

### Câu 13
Cho $f: [0, +\infty) \to [0, +\infty)$ liên tục. Biết tồn tại giới hạn:
$$\lim_{x \to +\infty} f(x)\int_0^x \bigl(f(t)\bigr)^2\,dt = a \in (0, +\infty).$$
Tìm $\lim_{x \to +\infty} \sqrt[3]{x}\,f(x)$.

### Câu 14
Cho $f$ xác định và liên tục trên $[0, 1]$ thỏa mãn $x f(y) + y f(x) \le 1$ với mọi $x, y \in [0, 1]$.
1. Chứng minh rằng $f(x) \le \frac{1}{2x}$ với mọi $x \in (0, 1]$.
2. Chứng minh rằng $\int_0^1 f(x)\,dx \le \frac{\pi}{4}$.

### Câu 15
Giả sử $f: [a, b] \to \mathbb{R}$ khả vi liên tục cấp 2 sao cho $f(a) \ne -f(b)$ và $\int_a^b f(x)\,dx = 0$. Tìm giá trị nhỏ nhất của:
$$A = \frac{(b - a)^3}{\bigl(f(a) + f(b)\bigr)^2} \cdot \int_a^b \bigl(f''(x)\bigr)^2\,dx.$$

### Câu 16
Cho $f: \mathbb{R} \to [0, +\infty)$ khả vi liên tục và $f(0) = 0$. Chứng minh rằng:
$$\int_0^1 f^3(x)\,dx \le \left(\max_{0 \le x \le 1} f'(x)\right) \cdot \left(\int_0^1 f(x)\,dx\right)^2.$$

### Câu 17
Cho $f \in C^1([0, 1])$ khả vi liên tục trên $[0, 1]$ với $f(0) = 0$ và $f'(x) > 0$ với mọi $x \in (0, 1)$. Chứng minh rằng:
$$\int_0^1 \frac{\bigl(f(x)\bigr)^3}{\bigl(f'(x)\bigr)^2}\,dx \ge \frac{1}{9}\int_0^1 (1 - x)^2 f(x)\,dx.$$

### Câu 18
Cho $f, g$ cùng đồng biến hoặc cùng nghịch biến trên $[0, 1]$. Chứng minh rằng:
$$\int_0^1 f(x)g(x)\,dx \ge \int_0^1 f(x)\,dx \cdot \int_0^1 g(x)\,dx.$$

---

## PHẦN 5: CHUỖI SỐ, DÃY HÀM VÀ CHUỖI HÀM

*(Nguồn: Trang 13, 12, 11, 9, 10)*

### Câu 1
Nghiên cứu sự hội tụ và hội tụ tuyệt đối của chuỗi:
$$\sum_{n=1}^\infty \frac{(-1)^{[n/3]}}{n}.$$

### Câu 2
Xác định xem chuỗi sau hội tụ tuyệt đối, hội tụ có điều kiện hay phân kỳ:
$$\sum_{n=1}^\infty \frac{(-1)^{[\ln n]}}{n}.$$

### Câu 3
Nghiên cứu sự hội tụ của chuỗi:
$$\sum_{n=1}^\infty (-1)^n \frac{\sqrt{n}}{(-1)^n + \sqrt{n}}\sin\frac{1}{\sqrt{n}}.$$

### Câu 4
Cho $a, b > 0$, xét sự hội tụ của các chuỗi:
1. $\sum_{n=1}^\infty (-1)^n \dfrac{(\ln n)^a}{n^b}$.
2. $\sum_{n=1}^\infty (-1)^n \dfrac{(\ln n)^{\ln n}}{n^b}$.

### Câu 5
Cho dãy $\{a_n\}$ hội tụ về $0$ và các số $a, b, c$ sao cho $a + b + c \ne 0$. Chứng minh rằng hai chuỗi $\sum_{n=1}^\infty a_n$ và $\sum_{n=1}^\infty (a a_n + b a_{n+1} + c a_{n+2})$ cùng hội tụ hoặc cùng phân kỳ.

### Câu 6
Nghiên cứu sự hội tụ của các chuỗi:
1. $\sum_{n=1}^\infty (\cos n)^n$.
2. $\sum_{n=1}^\infty (\sin n)^n$.

### Câu 7
Sử dụng tiêu chuẩn Dirichlet và tiêu chuẩn Abel, nghiên cứu sự hội tụ của các chuỗi:
1. $\sum_{n=1}^\infty (-1)^n \dfrac{\sin^2 n}{n}$.
2. $\sum_{n=1}^\infty \dfrac{\sin n}{n}\left(1 + \dfrac{1}{2} + \dots + \dfrac{1}{n}\right)$.
3. $\sum_{n=2}^\infty \dfrac{1}{\ln^2 n}\cos\left(\pi\dfrac{n^2}{n+1}\right)$.
4. $\sum_{n=1}^\infty \dfrac{\sin\frac{n\pi}{4}}{n^a + \sin\frac{n\pi}{4}}$, với $a > 0$.

> [!info] Nhắc lại trong vở (Trang 12)
> - **Tiêu chuẩn Abel**: Nếu $\sum b_n$ hội tụ và dãy $\{a_n\}$ đơn điệu, bị chặn thì $\sum a_n b_n$ hội tụ.
> - **Tiêu chuẩn Dirichlet**: Nếu dãy tổng riêng $A_n = \sum_{k=1}^n a_k$ bị chặn và dãy $\{b_n\}$ đơn điệu tiến tới $0$ thì $\sum a_n b_n$ hội tụ.

### Câu 8
Chứng minh rằng giới hạn các dãy sau đều thuộc khoảng $(0, 1)$:
1. $1 + \dfrac{1}{2} + \dots + \dfrac{1}{n} - \ln n$.
2. $1 + \dfrac{1}{2^\alpha} + \dots + \dfrac{1}{n^\alpha} - \int_1^n \dfrac{1}{x^\alpha}\,dx$, với $0 < \alpha < 1$.

### Câu 9
Tìm chuỗi Taylor của hàm $f$ tại $0$ khi:
1. $f(x) = \sin(x^3)$, $x \in \mathbb{R}$.
2. $f(x) = (\sin x)^3$, $x \in \mathbb{R}$.
3. $f(x) = \ln(1 + x + x^2)$, $x \in (-1, 1)$.
4. $f(x) = \dfrac{e^x}{1 - x}$, $x \in (-1, 1)$.

### Câu 10
Với $|x| < 1$, thiết lập các đẳng thức:
1. $\arcsin x = x + \sum_{n=1}^\infty \dfrac{(2n-1)!!}{(2n)!!(2n+1)} x^{2n+1}$.
2. $\arctan x = \sum_{n=0}^\infty (-1)^n \dfrac{1}{2n+1} x^{2n+1}$.

Từ đó chỉ ra rằng:
$$\frac{\pi}{6} = \frac{1}{2} + \sum_{n=1}^\infty \frac{(2n-1)!!}{2^{2n+1}(2n)!!(2n+1)} \quad \text{và} \quad \frac{\pi}{4} = \sum_{n=0}^\infty (-1)^n \frac{1}{2n+1}.$$

### Câu 11
Tìm tổng các chuỗi:
1. $\sum_{n=1}^\infty \dfrac{(-1)^{n+1}}{n(n+1)}$.
2. $\sum_{n=0}^\infty \dfrac{(-1)^n n}{(2n+1)!}$.
3. $\sum_{n=2}^\infty \dfrac{(-1)^n}{n^2 + n - 2}$.
4. $\sum_{n=0}^\infty \dfrac{3^n(n+1)}{n!}$.

### Câu 12
Tìm miền hội tụ điểm của các chuỗi hàm:
1. $\sum_{n=1}^\infty \dfrac{1}{1 + x^n}$, $x \ne -1$.
2. $\sum_{n=1}^\infty \dfrac{2^n + x^n}{1 + 3^n x^n}$, $x \ne -\dfrac{1}{3}$.
3. $\sum_{n=2}^\infty \left(\dfrac{\ln n}{n}\right)^x$.
4. $\sum_{n=0}^\infty \sin^2\left(2\pi\sqrt{n^2 + x^2}\right)$.

### Câu 13
Nghiên cứu sự hội tụ đều trên tập $A$:
1. $\sum_{n=1}^\infty \left(\dfrac{\pi}{2} - \arctan\bigl(n^2(1+x^2)\bigr)\right)$, $A = \mathbb{R}$.
2. $\sum_{n=1}^\infty \dfrac{\ln(1+nx)}{n x^n}$, $A = [2, +\infty)$.
3. $\sum_{n=1}^\infty \dfrac{n^2}{\sqrt{n!}}(x^n + x^{-n})$, $A = \left\{x \in \mathbb{R} : \dfrac{1}{2} \le |x| \le 2\right\}$.
4. $\sum_{n=2}^\infty \ln\left(1 + \dfrac{x^2}{n\ln^2 n}\right)$, $A = (-a, a)$, $a > 0$.

### Câu 14
Xác định tính liên tục trên $[0, +\infty)$ của hàm $f$ cho bởi:
$$f(x) = \sum_{n=1}^\infty \frac{x}{\bigl((n-1)x + 1\bigr)(nx + 1)}.$$

---

## PHẦN 6: KHÔNG GIAN MÊTRIC

*(Nguồn: Trang 4, 1, 2, 3)*

### Câu 1
Cho $(X, \rho)$ là một không gian mêtric và $A \subset X$. Với $x \in X$, ký hiệu $\rho(x, A) = \inf_{y \in A} \rho(x, y)$. Chứng minh rằng:
1. Nếu $A$ đóng thì $\rho(x, A) = 0 \iff x \in A$.
2. Với mọi $\varepsilon > 0$, tập $\{x \in X : \rho(x, A) < \varepsilon\}$ là tập mở và tập $\{x \in X : \rho(x, A) \le \varepsilon\}$ là tập đóng.

### Câu 2
Cho $F_1, F_2$ là hai tập đóng, rời nhau trong không gian mêtric $(X, \rho)$. Chứng minh rằng:
1. Tập $G = \{x \in X : \rho(x, F_1) < \rho(x, F_2)\}$ là tập mở thỏa mãn $F_1 \subset G$ và $\overline{G} \cap F_2 = \emptyset$.
2. Tồn tại hai tập mở $G_1, G_2$ sao cho $F_1 \subset G_1$, $F_2 \subset G_2$ và $G_1 \cap G_2 = \emptyset$.

### Câu 3
Xét $X$ là tập các dãy số thực $x = (x_1, x_2, \dots, x_n, \dots)$ sao cho $x_n \to 0$ *(ghi chú: bản viết tay ghi nhầm thành $x_n \to \infty$, nhưng thực chất là không gian $c_0$ để $\max_n |x_n - y_n|$ tồn tại)*. Chứng minh rằng $\rho(x, y) = \max_n |x_n - y_n|$ là một mêtric trong $X$ và với nó $X$ là không gian đủ.

### Câu 4
Cho $X$ là không gian các hàm $f(x)$ liên tục trên $\mathbb{R}$ và $f(x) = 0$ với mọi $x$ nằm ngoài một đoạn hữu hạn nào đó (tùy thuộc vào $f$). Chứng minh rằng với mêtric $\rho(f, g) = \sup_{x \in \mathbb{R}} |f(x) - g(x)|$ thì $X$ không là không gian đủ.

### Câu 5
Xét $C([a, b])$ là không gian các hàm liên tục trên $[a, b]$.
1. Xét $\rho(f, g) = \sup_{x \in [a, b]} |f(x) - g(x)|$ với mọi $f, g \in C([a, b])$. Chứng minh rằng $\rho$ là một mêtric trên $C([a, b])$ và với nó $C([a, b])$ là không gian mêtric đủ.
2. Xét $\hat{\rho}(f, g) = \left(\int_a^b |f(x) - g(x)|^2\,dx\right)^{1/2}$ *(ghi chú: bản viết tay ghi $\int_a^b |f(x) - g(x)|^2\,dx$, thiếu căn bậc hai của chuẩn $L^2$)*. Chứng minh rằng $\hat{\rho}$ là một mêtric trên $C([a, b])$ và với nó $C([a, b])$ không phải là không gian đủ.
3. Xét ánh xạ đồng nhất $\mathrm{id}: (C([a, b]), \rho) \to (C([a, b]), \hat{\rho})$, $f \mapsto f$. Chứng minh rằng $\mathrm{id}$ là một ánh xạ liên tục.

### Câu 6
Cho một ánh xạ liên tục $f: X \to Y$ giữa hai không gian mêtric và $K \subset X$ là tập compact. Chứng minh rằng $f(K) \subset Y$ cũng là tập compact.

- **Câu 6'**: Cho $f: \mathbb{R} \to \mathbb{R}$ liên tục. Chứng minh rằng $f([0, 1])$ là một tập compact trên $\mathbb{R}$.

### Câu 7
Chứng minh rằng nếu $f$ liên tục trên tập $M$ compact thì $f$ liên tục đều trên $M$.

- **Câu 7'**: Cho $f: [0, 1] \to \mathbb{R}$ liên tục. Chứng minh rằng $f$ liên tục đều trên $[0, 1]$.

### Câu 8
Cho $A, B$ là hai tập con khác rỗng của không gian mêtric $(X, d)$. Đặt $f(x) = d(x, A) - d(x, B)$.
1. Chứng minh $f(x)$ là một hàm liên tục trên $X$.
2. Chứng minh tập $E = \{x \in X \mid d(x, A) = d(x, B)\}$ là tập đóng.
3. Giả sử $A \cap \overline{B} = \overline{A} \cap B = \emptyset$. Chứng minh rằng tồn tại hai tập mở $U, V$ thỏa mãn $U \supset A$, $V \supset B$ và $U \cap V = \emptyset$.

### Câu 9
Chứng minh rằng:
1. $\rho(x, y) = |\sin(x - y)|$ là một mêtric trên $[0, 1]$ nhưng không là mêtric trên $\mathbb{R}$.
2. $\rho(x, y) = |\arctan x - \arctan y|$ là một mêtric trên $\mathbb{R}$.

### Câu 10
Cho $\{u_n\}$ là một dãy số thực thỏa mãn $u_n \ge 0$ và $u_n \to 0$. Chứng minh rằng tồn tại vô số chỉ số $n$ sao cho với mọi $m \ge n$ ta có $u_n \ge u_m$.

### Câu 11
Cho $\{x_n\}$ là một dãy trong không gian mêtric $X$. Chứng minh rằng nếu các dãy con $\{x_{2n}\}$, $\{x_{2n+1}\}$, $\{x_{3n}\}$ đều hội tụ thì dãy $\{x_n\}$ cũng hội tụ.

### Câu 12
Trong không gian $\bigl(C([0, 1]), \rho\bigr)$ với $\rho(f, g) = \sup_{x \in [0, 1]} |f(x) - g(x)|$, khảo sát sự hội tụ của các dãy hàm:
1. $x_n(t) = t^n$.
2. $x_n(t) = \dfrac{\sin(nt)}{n}$.

### Câu 13
Trong không gian mêtric $(X, \rho)$:
1. Chứng minh rằng với mỗi tập đóng $F$, luôn tồn tại dãy tập mở $\{G_n\}$ sao cho $F = \bigcap_{n=1}^\infty G_n$.
2. Chứng minh rằng với mỗi tập mở $G$, luôn tồn tại dãy tập đóng $\{F_n\}$ sao cho $G = \bigcup_{n=1}^\infty F_n$.

### Câu 14
Trên $\mathbb{R}$ xét $d_1(x, y) = |\arctan x - \arctan y|$ và $d_2(x, y) = |e^x - e^y|$.
1. Chứng minh rằng $d_1, d_2$ là các mêtric trên $\mathbb{R}$.
2. Chứng minh rằng $(\mathbb{R}, d_1)$ và $(\mathbb{R}, d_2)$ là các không gian mêtric không đầy đủ.

### Câu 15
Cho $f: \mathbb{R} \to \mathbb{R}$ là hàm liên tục đều. Chứng minh rằng tồn tại các hằng số $\alpha, \beta \ge 0$ sao cho với mọi $x \in \mathbb{R}$ ta có:
$$|f(x)| \le \alpha |x| + \beta.$$
