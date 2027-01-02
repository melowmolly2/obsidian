---
tags:
  - xstk/bai-tap
  - xstk/xac-suat
---

# 02 — Bài tập thực tế: Xác suất, BNN và Định lý giới hạn (PS 05–07)

up:: [[Hệ thống bài tập tiêu biểu (PS 01-15) - Xác suất thống kê]] | Trước: [[Bài tập tiêu biểu/01 - EDA, Biểu đồ và Bẫy dữ liệu (PS 01-03)]] | Tiếp theo: [[Bài tập tiêu biểu/03 - Ước lượng, Bootstrap, Hoán vị và Kiểm định (PS 09-11)]]

> **Tỷ trọng:** **84/256 bài (32.8% — nhiều nhất)**. Gồm **5 bài tập gốc tiêu biểu** (4/5 bài trùng thẳng đề `Midterm_Review.pdf`!).

---

## Bài 1 — Xác suất toàn phần & Định lý Bayes *(PS05 — Bài 21 / Midterm — Bài 1)*

Hộp I có **6 bi đỏ, 4 bi xanh**; Hộp II có **7 bi đỏ, 3 bi xanh**. Lấy ngẫu nhiên 1 viên từ Hộp I chuyển sang Hộp II, rồi lấy ngẫu nhiên 1 viên từ Hộp II chuyển về Hộp I.

a. Tính xác suất cả hai lần đều chuyển bi đỏ.  
b. Tính xác suất sau hai lần chuyển, số bi mỗi màu trong Hộp I trở lại như ban đầu.  
c. Biết số bi mỗi màu trong Hộp I trở lại như ban đầu, tính xác suất viên chuyển đi đầu tiên là bi đỏ.

> [!success]- Lời giải chi tiết
> Gọi $D_1, X_1$ là biến cố lần 1 chuyển bi đỏ/xanh; $D_2, X_2$ là biến cố lần 2 chuyển về bi đỏ/xanh.
> - $P(D_1) = 6/10 = 0.6$, $P(X_1) = 4/10 = 0.4$.
> - Nếu $D_1$: Hộp II có 8 đỏ, 3 xanh $\implies P(D_2 \mid D_1) = 8/11$, $P(X_2 \mid D_1) = 3/11$.
> - Nếu $X_1$: Hộp II có 7 đỏ, 4 xanh $\implies P(D_2 \mid X_1) = 7/11$, $P(X_2 \mid X_1) = 4/11$.
>
> **a.** $P(D_1 \cap D_2) = \dfrac{6}{10} \cdot \dfrac{8}{11} = \dfrac{48}{110} = \dfrac{24}{55} \approx \mathbf{0.4364}$.  
> **b.** Số bi Hộp I như ban đầu ($A$) khi 2 lần chuyển cùng màu:
> $$P(A) = P(D_1 D_2) + P(X_1 X_2) = \frac{6}{10}\cdot\frac{8}{11} + \frac{4}{10}\cdot\frac{4}{11} = \frac{48 + 16}{110} = \frac{64}{110} = \frac{32}{55} \approx \mathbf{0.5818}.$$
> **c.** Theo Định lý Bayes:
> $$P(D_1 \mid A) = \frac{P(D_1 \cap D_2)}{P(A)} = \frac{48/110}{64/110} = \frac{48}{64} = \mathbf{0.75}.$$

---

## Bài 2 — Phân phối Nhị thức vs Siêu bội *(PS06 — Bài 20 / Midterm — Bài 2)*

Một lô gồm **40 sản phẩm**, trong đó có **6 sản phẩm lỗi**. Kiểm tra **5 sản phẩm** và gọi $X$ là số sản phẩm lỗi phát hiện được. Nêu tên phân phối, tham số và tính $P(X = 1)$ trong hai trường hợp:

a. Chọn **có hoàn lại**.  
b. Chọn **không hoàn lại**.

> [!success]- Lời giải chi tiết
> **a. Có hoàn lại:** $X \sim \text{Bin}(n = 5,\; p = 6/40 = 0.15)$:
> $$P(X = 1) = \binom{5}{1}(0.15)^1(0.85)^4 = 5 \times 0.15 \times 0.52200625 \approx \mathbf{0.3915}.$$
> **b. Không hoàn lại:** $X \sim \text{Hypergeom}(N = 40,\; K = 6,\; n = 5)$:
> $$P(X = 1) = \frac{\binom{6}{1}\binom{34}{4}}{\binom{40}{5}} = \frac{6 \times 46{,}376}{658{,}008} = \frac{278{,}256}{658{,}008} \approx \mathbf{0.4229}.$$

---

## Bài 3 — Kỳ vọng & Phương sai trong bài toán ra quyết định *(PS07 — Bài 8 / Midterm — Bài 4)*

Thí sinh trò chơi truyền hình đã chắc chắn có **16 triệu** nếu dừng lại. Hai câu 10 và 11 đều có 4 lựa chọn (1 đúng), thí sinh đoán mù ($p=1/4$) nhưng còn 1 quyền trợ giúp 50/50 ($p=1/2$). Nếu sai câu 10 nhận **1 triệu**; đúng câu 10 nhưng sai câu 11 nhận **32 triệu**; đúng cả hai nhận **64 triệu** (2 câu độc lập).

a. Lập phân phối xác suất của tiền thưởng cho 3 chiến lược: (1) Dừng ngay; (2) Dùng 50/50 ở câu 10 rồi đoán câu 11; (3) Đoán câu 10 rồi dùng 50/50 ở câu 11.  
b. Tính kỳ vọng và phương sai cho từng chiến lược. Nên chọn chiến lược nào để tối đa kỳ vọng?

> [!success]- Lời giải chi tiết
> **Chiến lược 1 (Dừng ngay):** $P(16) = 1 \implies E_1 = \mathbf{16}$, $\text{Var}_1 = \mathbf{0}$.
>
> **Chiến lược 2 (50/50 ở câu 10, đoán câu 11):**
> - $P(1) = 1/2$; $P(32) = \frac{1}{2}\cdot\frac{3}{4} = 3/8$; $P(64) = \frac{1}{2}\cdot\frac{1}{4} = 1/8$.
> - $E_2 = 1\cdot\frac{1}{2} + 32\cdot\frac{3}{8} + 64\cdot\frac{1}{8} = 0.5 + 12 + 8 = \mathbf{20.5}$ (triệu).
> - $E(X_2^2) = 1\cdot\frac{1}{2} + 1024\cdot\frac{3}{8} + 4096\cdot\frac{1}{8} = 0.5 + 384 + 512 = 896.5$.
> - $\text{Var}_2 = 896.5 - 20.5^2 = \mathbf{476.25}$ ($\text{SD}_2 \approx 21.82$).
>
> **Chiến lược 3 (Đoán câu 10, 50/50 ở câu 11):**
> - $P(1) = 3/4$; $P(32) = \frac{1}{4}\cdot\frac{1}{2} = 1/8$; $P(64) = \frac{1}{4}\cdot\frac{1}{2} = 1/8$.
> - $E_3 = 1\cdot\frac{3}{4} + 32\cdot\frac{1}{8} + 64\cdot\frac{1}{8} = 0.75 + 4 + 8 = \mathbf{12.75}$ (triệu).
> - $\text{Var}_3 = (0.75 + 128 + 512) - 12.75^2 = 640.75 - 162.5625 = \mathbf{478.1875}$ ($\text{SD}_3 \approx 21.87$).
>
> **Kết luận:** Chiến lược 2 có kỳ vọng lớn nhất ($20.5$ triệu); Chiến lược 1 có phương sai nhỏ nhất ($0$). Nếu tối đa kỳ vọng thì **dùng 50/50 ở câu 10 rồi đoán câu 11**.

---

## Bài 4 — PDF & CDF liên tục bằng tích phân *(PS07 — Bài 18 / Midterm — Bài 5)*

Cho hàm mật độ $f(x) = 12x^2(1 - x)$ với $0 < x < 1$ và bằng $0$ ngoài khoảng này.

a. Kiểm tra $f$ là PDF hợp lệ.  
b. Tìm CDF $F(x)$ trên $\mathbb{R}$ và tính $P(X < 1/2)$.  
c. Tính $E(X)$, $E(X^2)$, $\text{Var}(X)$ và $\text{SD}(X)$.

> [!success]- Lời giải chi tiết
> **a.** Với $x \in (0,1)$, $f(x) = 12x^2(1-x) > 0$, và:
> $$\int_0^1 12(x^2 - x^3)\,dx = 12\left[\frac{x^3}{3} - \frac{x^4}{4}\right]_0^1 = 12\left(\frac{1}{3} - \frac{1}{4}\right) = 1 \quad \checkmark$$
> **b.** Với $0 \le x \le 1$: $F(x) = \int_0^x 12(t^2 - t^3)\,dt = 4x^3 - 3x^4$.
> $$F(x) = \begin{cases} 0, & x < 0 \\ 4x^3 - 3x^4, & 0 \le x \le 1 \\ 1, & x > 1 \end{cases}$$
> $$P(X < 1/2) = F(1/2) = 4\left(\frac{1}{8}\right) - 3\left(\frac{1}{16}\right) = \frac{5}{16} = \mathbf{0.3125}.$$
> **c.**
> - $E(X) = \int_0^1 12(x^3 - x^4)\,dx = 12\left(\frac{1}{4} - \frac{1}{5}\right) = \frac{3}{5} = \mathbf{0.6}$.
> - $E(X^2) = \int_0^1 12(x^4 - x^5)\,dx = 12\left(\frac{1}{5} - \frac{1}{6}\right) = \frac{2}{5} = \mathbf{0.4}$.
> - $\text{Var}(X) = 0.4 - 0.6^2 = \mathbf{0.04} \implies \text{SD}(X) = \sqrt{0.04} = \mathbf{0.2}$.

---

## Bài 5 — Ứng dụng Định lý giới hạn trung tâm (CLT) *(PS07 — Bài 27)*

Một hệ thống dùng lần lượt các linh kiện có tuổi thọ độc lập, cùng phân phối với $\mu = 100$ giờ và $\sigma = 30$ giờ. Khi 1 linh kiện hỏng sẽ thay ngay. Dùng CLT tìm số linh kiện nhỏ nhất $n$ để xác suất hệ thống chạy liên tục **ít nhất 2000 giờ** đạt tối thiểu **95%**.

> [!success]- Lời giải chi tiết
> Gọi $S_n = X_1 + \dots + X_n$ là tổng tuổi thọ của $n$ linh kiện. Theo CLT: $S_n \approx \mathcal{N}(100n,\; 30^2 n)$.
> Ta cần $P(S_n \ge 2000) \ge 0.95$:
> $$P\!\left(Z \ge \frac{2000 - 100n}{30\sqrt{n}}\right) \ge 0.95 \iff \frac{2000 - 100n}{30\sqrt{n}} \le -1.6449$$
> Đặt $t = \sqrt{n} > 0 \implies 100t^2 - 49.346\,t - 2000 \ge 0$:
> $$t \ge \frac{49.346 + \sqrt{49.346^2 + 800{,}000}}{200} \approx 4.725 \implies n \ge 4.725^2 \approx 22.33$$
> *(Kiểm tra trực tiếp: với $n=22$, $z = -1.421 \implies P = 92.24\% < 95\%$; với $n=23$, $z = -2.085 \implies P = 98.15\% \ge 95\%$.)*  
> $\implies$ Cần tối thiểu **$n = 23$ linh kiện**.
