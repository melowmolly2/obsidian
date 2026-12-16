---
tags:
  - discrete-math
  - combinatorics
  - recurrence-relations
  - generating-functions
---

# Chương 3 — Tổ hợp đếm, Nguyên lý Dirichlet & Hàm sinh

> [!abstract] Mục tiêu chương 3
> - Phân biệt chính xác **4 mô hình đếm** (Chỉnh hợp/Tổ hợp có lặp & không lặp — đặc biệt bài toán chia kẹo Euler).
> - Thành thạo **Nguyên lý Bù–Trừ (Inclusion–Exclusion)** và bài toán **Mất thứ tự (Derangement $D_n$)**.
> - Vận dụng **Nguyên lý Chuồng bồ câu (Dirichlet)** tổng quát.
> - Giải **Hệ thức truy hồi tuyến tính hệ số hằng** (thuần nhất & không thuần nhất) và nắm **Hàm sinh (Generating Functions)**.

← Trước đó: [[Chương 2 - Số học và Quan hệ (Relations)]] | Tiếp theo → [[Chương 4 - Lý thuyết Đồ thị và Cây]]

---

## 1. Các quy tắc đếm cơ bản & Bảng 4 mô hình chọn $k$ từ $n$

- **Quy tắc cộng** (phân trường hợp rời nhau), **Quy tắc nhân** (các bước nối tiếp), **Quy tắc trừ** (đếm phần bù).

| Có thứ tự? | Cho phép lặp? | Tên gọi & Công thức | Bài toán điển hình |
|---|---|---|---|
| **Có** | **Không** | **Chỉnh hợp:** $P(n, k) = \dfrac{n!}{(n - k)!}$ (khi $k=n \to n!$) | Xếp $k$ người vào $n$ ghế khác nhau |
| **Có** | **Có** | **Chỉnh hợp lặp:** $n^k$ | Tạo mã PIN dài $k$ chữ số |
| **Không** | **Không** | **Tổ hợp:** $C(n, k) = \binom{n}{k} = \dfrac{n!}{k!(n - k)!}$ | Chọn đội $k$ bạn từ $n$ bạn |
| **Không** | **Có** | **Tổ hợp lặp (Chia kẹo Euler):** $\binom{n + k - 1}{k}$ | Chọn $k$ viên kẹo từ $n$ loại, **hoặc số nghiệm nguyên không âm** của $x_1 + \dots + x_n = k$ |

> [!tip] Mẹo bài toán Chia kẹo Euler có cận dưới
> Tìm số nghiệm nguyên của $x_1 + x_2 + \dots + x_n = k$ với $x_i \ge c_i$: đặt $y_i = x_i - c_i \ge 0$, đưa về $\sum y_i = k - \sum c_i$ rồi áp dụng ngay $\binom{n + (k - \sum c_i) - 1}{k - \sum c_i}$!

- **Hoán vị lặp (Multinomial):** số cách xếp $n$ vật gồm $n_1$ vật loại $1$, ..., $n_m$ vật loại $m$ là $\dfrac{n!}{n_1! \, n_2! \dots n_m!}$.
- **Nhị thức Newton, Tam giác Pascal & Đồng nhất thức Vandermonde:**
  - $(x + y)^n = \sum_{k=0}^n \binom{n}{k} x^{n-k} y^k$; $\;\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$.
  - **Vandermonde:** $\displaystyle \binom{m + n}{r} = \sum_{k=0}^r \binom{m}{r - k} \binom{n}{k}$ (rất hay xuất hiện trong đề thi chứng minh đẳng thức tổ hợp bằng phương pháp đếm hai cách!).

---

## 2. Nguyên lý Chuồng bồ câu (Dirichlet) & Nguyên lý Bù–Trừ

### 2.1. Nguyên lý Chuồng bồ câu (Pigeonhole Principle)
- **Cơ bản:** Nhốt $N$ chim vào $k$ chuồng với $N > k \implies$ có ít nhất 1 chuồng chứa $\ge 2$ chim.
- **Tổng quát:** Nhốt $N$ chim vào $k$ chuồng $\implies$ có ít nhất 1 chuồng chứa tối thiểu **$\lceil N / k \rceil$** chim.

### 2.2. Nguyên lý Bù–Trừ (Inclusion–Exclusion Principle)
- Với 2 tập: $|A \cup B| = |A| + |B| - |A \cap B|$.
- Với $n$ tập:
  $$\left|\bigcup_{i=1}^n A_i\right| = \sum_i |A_i| - \sum_{i<j} |A_i \cap A_j| + \sum_{i<j<l} |A_i \cap A_j \cap A_l| - \dots + (-1)^{n-1}|A_1 \cap \dots \cap A_n|$$
- **Bài toán Mất thứ tự hoàn toàn (Derangement $D_n$):** Số hoán vị của $\{1, \dots, n\}$ sao cho **không phần tử nào đứng đúng vị trí cũ** ($\pi(i) \neq i$ với mọi $i$):
  $$D_n = n! \sum_{k=0}^n \frac{(-1)^k}{k!} = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \dots + \frac{(-1)^n}{n!}\right) \approx \frac{n!}{e}$$
  *(Mẹo nhớ nhanh: $D_1 = 0, D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44$).*
- **Số toàn ánh** từ tập $m$ phần tử lên tập $n$ phần tử ($m \ge n$): $\sum_{k=0}^n (-1)^k \binom{n}{k} (n - k)^m$.

---

## 3. Hệ thức truy hồi & Hàm sinh (Generating Functions)

### 3.1. Giải hệ thức truy hồi tuyến tính hệ số hằng
Xét phương trình thuần nhất bậc $k$: $a_n = c_1 a_{n-1} + c_2 a_{n-2} + \dots + c_k a_{n-k}$.
1. Viết **Phương trình đặc trưng:** $r^k - c_1 r^{k-1} - \dots - c_k = 0$.
2. Viết **Nghiệm tổng quát $a_n^{(h)}$:**
   - Nghiệm thực đơn $r_i \implies \alpha_i r_i^n$.
   - Nghiệm bội $m$ bằng $r \implies (\alpha_0 + \alpha_1 n + \dots + \alpha_{m-1} n^{m-1}) r^n$.
3. Nếu **không thuần nhất** ($a_n = c_1 a_{n-1} + \dots + F(n)$): tìm thêm $1$ **nghiệm riêng $a_n^{(p)}$** cùng dạng với $F(n)$ (nếu $F(n) = P_d(n) s^n$ và $s$ là nghiệm bội $m$ của PT đặc trưng, thử $a_n^{(p)} = n^m Q_d(n) s^n$!), rồi cộng $a_n = a_n^{(h)} + a_n^{(p)}$ và thay điều kiện ban đầu tìm hằng số $\alpha$.

### 3.2. Hàm sinh thường & Các bài toán truy hồi kinh điển
- **Các mô hình truy hồi chuẩn UET:**
  - *Bài toán nuôi thỏ (Fibonacci):* $F_n = F_{n-1} + F_{n-2}$ ($F_1 = F_2 = 1$).
  - *Tháp Hà Nội:* $H_n = 2 H_{n-1} + 1, H_1 = 1 \implies H_n = 2^n - 1$.
  - *Xâu nhị phân độ dài $n$ không có hai số `0` liên tiếp:* $a_n = a_{n-1} + a_{n-2}$ ($a_1 = 2, a_2 = 3$).
  - *Chia để trị (Divide & Conquer):* $f(n) = a f(n/b) + g(n)$ $\implies$ Định lý Thợ (Master Theorem).
- **Hàm sinh (Generating Function):** gắn dãy $(a_0, a_1, a_2, \dots)$ vào chuỗi lũy thừa hình thức $G(x) = \sum_{n=0}^\infty a_n x^n$:
  - $\dfrac{1}{1 - ax} = \sum_{n=0}^\infty a^n x^n$
  - $\dfrac{1}{(1 - x)^k} = \sum_{n=0}^\infty \binom{n + k - 1}{n} x^n$
  - *Hệ số nhị thức mở rộng:* $\binom{u}{k} = \dfrac{u(u-1)\dots(u-k+1)}{k!}$ ($u \in \mathbb{R}$), suy ra $(1 + x)^u = \sum_{k=0}^\infty \binom{u}{k} x^k$ và $(1 - x)^{-n} = \sum_{k=0}^\infty \binom{n+k-1}{k} x^k$ (giải nhanh bài toán đếm nghiệm nguyên có chặn trên/dưới hoặc đổi tiền xu!).

---

## Câu hỏi tự kiểm tra nhanh

1. Có bao nhiêu nghiệm nguyên không âm của phương trình $x_1 + x_2 + x_3 = 12$ thỏa mãn $x_1 \ge 2$, $x_2 \ge 1$ và $x_3 \le 4$?
2. Giải hệ thức truy hồi $a_n = 5 a_{n-1} - 6 a_{n-2}$ với $a_0 = 1, a_1 = 4$.
3. Tìm số lượng các số nguyên dương $\le 100$ không chia hết cho $2$, $3$ và $5$ bằng Nguyên lý Bù–Trừ.
