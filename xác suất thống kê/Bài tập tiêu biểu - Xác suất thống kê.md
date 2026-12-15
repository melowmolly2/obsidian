---
tags:
  - probability-statistics
  - xstk
  - practice
  - exercises
  - uet
---

# Bài tập tiêu biểu — Xác suất thống kê (`UET.MAT1052`)

> [!abstract] Cách sử dụng bộ bài tập này
> Bộ gồm **14 bài tập tiêu biểu** phủ trọn **8 chương / 4 phần** của hệ thống ghi chú [[MOC - Xác suất thống kê]], được thiết kế sát đề thi giữa kỳ & cuối kỳ `UET.MAT1052` (STAT 20), cài sẵn các "bẫy" kinh điển để bạn rà soát kiến thức.
> - **Mẹo tự học:** Tự giải ra giấy trước, sau đó bấm mở hộp **`> Đáp án & Lời giải tóm tắt`** ở dưới mỗi bài để đối chiếu!

Quay lại: [[MOC - Xác suất thống kê]] | Tra công thức nhanh: [[Sổ tay ôn thi - Xác suất thống kê]]

---

## Phần 1 — Phân tích dữ liệu khám phá (EDA), Tương quan & Hồi quy mô tả (Chương 1–2)

*(Tham khảo lý thuyết: [[Chương 1 - Dữ liệu, Trực quan hóa và Tóm tắt thống kê]], [[Chương 2 - Tương quan và Hồi quy tuyến tính mô tả]])*

### Bài 1 (Chương 1 — Phân loại biến, Trung tâm/Phân tán, Outlier & Biến đổi tuyến tính)
Một nhóm $7$ sinh viên có điểm kiểm tra giữa kỳ là:
$$5, \quad 6, \quad 7, \quad 7, \quad 8, \quad 9, \quad 14$$
*(giả sử điểm $14$ xuất hiện do nhập nhầm dấu chấm).*

1. Phân loại hai biến: `Điểm thi` và `Xếp loại (Kém / Trung bình / Khá / Giỏi)`.
2. Tính **Trung bình ($\bar{x}$)**, **Trung vị ($\text{Med}$)**, **$Q_1, Q_3, \text{IQR}$** (theo quy tắc chia nửa tại trung vị) và kiểm tra xem $14$ có phải **giá trị ngoại lai (Outlier)** theo quy tắc $1.5 \times \text{IQR}$ không?
3. Sau khi sửa dữ liệu sạch $X$ có $\bar{X} = 7.0$, $\operatorname{Med}(X) = 7.0$, $s_X = 1.5$, $\text{IQR}_X = 2.0$. Giảng viên quy đổi sang thang 100 theo công thức $Y = 10X + 5$. Hãy tính $\bar{Y}$, $\operatorname{Med}(Y)$, $s_Y$, $s_Y^2$ và $\text{IQR}_Y$.

> [!success]- Đáp án & Lời giải tóm tắt — Bài 1
> 1. `Điểm thi`: biến **số liên tục** (hoặc số rời rạc nếu làm tròn tới $0.5$). `Xếp loại`: biến **phân loại có thứ tự** (Ordinal).
> 2. Dữ liệu đã sắp xếp có $n = 7$:
>    - $\bar{x} = \dfrac{5+6+7+7+8+9+14}{7} = \dfrac{56}{7} = 8.0$.
>    - $\text{Med} = x_{(4)} = 7$.
>    - Nửa dưới $\{5, 6, 7\} \implies Q_1 = 6$; nửa trên $\{8, 9, 14\} \implies Q_3 = 9 \implies \text{IQR} = 9 - 6 = 3$.
>    - Ngưỡng trên: $Q_3 + 1.5 \times \text{IQR} = 9 + 1.5 \times 3 = 13.5$. Vì $14 > 13.5 \implies$ **$14$ là Outlier** *(chú ý trung bình bị kéo lên $8.0$ trong khi trung vị vẫn giữ vững ở $7$!)*.
> 3. Với phép biến đổi $Y = 10X + 5$ ($a = 10, b = 5$):
>    - Trung tâm dịch chuyển & nhân tỷ lệ: $\bar{Y} = 10(7.0) + 5 = 75.0$; $\operatorname{Med}(Y) = 10(7.0) + 5 = 75.0$.
>    - Độ phân tán chỉ nhân $|a|$ (không cộng $b$): $s_Y = |10| \cdot 1.5 = 15.0$; $s_Y^2 = 10^2 \cdot 1.5^2 = 225.0$; $\text{IQR}_Y = |10| \cdot 2.0 = 20.0$.

---

### Bài 2 (Chương 1 — Bảng liên hợp & Bẫy mẫu số)
Thống kê kết quả thực hành của $200$ sinh viên ở hai lớp A và B:

| Lớp \ Kết quả | Đỗ (Pass) | Trượt (Fail) | Tổng |
|---|---|---|---|
| **Lớp A** | $48$ | $12$ | $60$ |
| **Lớp B** | $98$ | $42$ | $140$ |
| **Tổng** | $146$ | $54$ | $200$ |

1. Tính **tỷ lệ biên** sinh viên Đỗ trong toàn bộ $200$ sinh viên.
2. Trả lời câu hỏi: *"Trong số những sinh viên bị Trượt, có bao nhiêu phần trăm thuộc Lớp A?"* *(chú ý chọn đúng mẫu số!)*.
3. Tính **phân phối có điều kiện** tỷ lệ Đỗ của riêng Lớp A và riêng Lớp B. Nếu muốn vẽ biểu đồ cột xếp chồng chuẩn hóa (`geom_bar(position="fill")`) để so sánh chất lượng hai lớp, biến nào đặt trên trục hoành $x$?

> [!success]- Đáp án & Lời giải tóm tắt — Bài 2
> 1. Tỷ lệ biên Đỗ chung: $\dfrac{146}{200} = 73\%$.
> 2. Mẫu số là nhóm *"sinh viên bị Trượt"* ($54$ người): $\dfrac{12}{54} = \dfrac{2}{9} \approx 22.22\%$. *(Bẫy thường gặp: chia nhầm cho $60$ hoặc $200$)*.
> 3. Tỷ lệ Đỗ theo từng lớp: Lớp A $= \dfrac{48}{60} = 80\%$; Lớp B $= \dfrac{98}{140} = 70\%$. Đặt biến giải thích **`Lớp`** lên trục $x$, biến kết quả **`Kết quả`** làm màu tô (`fill`).

---

### Bài 3 (Chương 2 — Tương quan Pearson & Hồi quy tuyến tính OLS)
Khảo sát mối liên hệ giữa nhiệt độ ban ngày $X$ ($^\circ\text{C}$, trong khoảng $[18, 36]$) và số ly trà sữa bán được $Y$ trong ngày tại một cửa hàng, thu được:
$$\bar{x} = 28, \quad s_x = 4, \quad \bar{y} = 120, \quad s_y = 20, \quad r = 0.85$$

1. Viết phương trình đường hồi quy tuyến tính bình phương tối thiểu $\hat{y} = b_0 + b_1 x$ và diễn giải ý nghĩa của $b_1$ (không cần kiểm định suy luận).
2. Tính hệ số xác định $R^2$ và nêu ý nghĩa của nó.
3. Vào một ngày có nhiệt độ $30^\circ\text{C}$, cửa hàng bán thực tế $135$ ly. Tính **phần dư (residual)** $e_i$ của ngày này. Có nên dùng phương trình trên để dự đoán lượng trà sữa bán được ở nhiệt độ $-5^\circ\text{C}$ không? Tại sao?

> [!success]- Đáp án & Lời giải tóm tắt — Bài 3
> 1. Độ dốc: $b_1 = r \dfrac{s_y}{s_x} = 0.85 \times \dfrac{20}{4} = 4.25$.
>    Hệ số chặn: $b_0 = \bar{y} - b_1 \bar{x} = 120 - 4.25 \times 28 = 120 - 119 = 1.0$.
>    Vậy $\hat{y} = 1.0 + 4.25x$. *Diễn giải:* Trung bình khi nhiệt độ tăng thêm $1^\circ\text{C}$, số ly trà sữa dự đoán tăng thêm $4.25$ ly.
> 2. $R^2 = r^2 = 0.85^2 = 0.7225$ ($72.25\%$): khoảng $72.25\%$ sự biến thiên của số ly bán được được giải thích bởi mô hình tuyến tính theo nhiệt độ $X$.
> 3. Tại $x = 30$: $\hat{y} = 1.0 + 4.25 \times 30 = 128.5$ ly. Phần dư: $e = y - \hat{y} = 135 - 128.5 = +6.5$ ly (bán thực tế cao hơn dự đoán $6.5$ ly).
>    **Không** nên dự đoán tại $-5^\circ\text{C}$ vì đây là **ngoại suy (extrapolation)** nằm ngoài rất xa khoảng dữ liệu quan sát $[18, 36]^\circ\text{C}$ (và tại $-5^\circ\text{C}$ mô hình thậm chí dự đoán số ly âm!).

---

## Phần 2 — Lý thuyết Xác suất, Biến ngẫu nhiên & Định lý giới hạn (Chương 3–4)

*(Tham khảo lý thuyết: [[Chương 3 - Nền tảng Xác suất và Định lý Bayes]], [[Chương 4 - Biến ngẫu nhiên, Phân phối thông dụng và Định lý giới hạn]])*

### Bài 4 (Chương 3 — Quy tắc xác suất & Phân biệt Độc lập vs Xung khắc)
Một hệ thống web chạy trên hai máy chủ A và B hoạt động **độc lập** nhau. Trong một ngày, xác suất máy A gặp sự cố là $P(A) = 0.08$ và xác suất máy B gặp sự cố là $P(B) = 0.05$.

1. Tính xác suất trong ngày có **ít nhất một** máy gặp sự cố.
2. Tính xác suất trong ngày có **đúng một** máy gặp sự cố.
3. Hai biến cố $A$ và $B$ có **xung khắc** nhau không? Tại sao hai biến cố có xác suất dương không thể vừa độc lập vừa xung khắc?

> [!success]- Đáp án & Lời giải tóm tắt — Bài 4
> 1. Dùng biến cố đối (cả 2 đều không sự cố):
>    $$P(A \cup B) = 1 - P(\overline{A} \cap \overline{B}) = 1 - (1 - 0.08)(1 - 0.05) = 1 - 0.92 \times 0.95 = 1 - 0.874 = 0.126$$
>    *(Hoặc dùng quy tắc cộng: $0.08 + 0.05 - 0.08 \times 0.05 = 0.126$).*
> 2. Đúng 1 máy sự cố:
>    $$P(A \cap \overline{B}) + P(\overline{A} \cap B) = 0.08 \times 0.95 + 0.92 \times 0.05 = 0.076 + 0.046 = 0.122$$
> 3. **Không xung khắc** vì $P(A \cap B) = P(A)P(B) = 0.004 > 0$. Nếu hai biến cố có $P(A)>0, P(B)>0$ mà vừa xung khắc thì $P(A \cap B) = 0 \neq P(A)P(B) > 0$, nên không thể đồng thời độc lập!

---

### Bài 5 (Chương 3 — Xác suất toàn phần & Định lý Bayes)
Một xét nghiệm tầm soát căn bệnh hiếm gặp $D$ (tỷ lệ mắc trong dân số là $P(D) = 1\%$) có thông số kỹ thuật:
- **Độ nhạy (Sensitivity):** $P(+ \mid D) = 0.95$
- **Độ đặc hiệu (Specificity):** $P(- \mid \overline{D}) = 0.90$

1. Chọn ngẫu nhiên một người đi xét nghiệm, tính xác suất người đó có kết quả **dương tính ($+$)**.
2. Nếu người đó nhận kết quả dương tính ($+$), xác suất người đó **thực sự mắc bệnh** $P(D \mid +)$ là bao nhiêu? Tại sao tỷ lệ này vẫn khá thấp dù độ nhạy $95\%$ và độ đặc hiệu $90\%$?

> [!success]- Đáp án & Lời giải tóm tắt — Bài 5
> Từ độ đặc hiệu suy ra tỷ lệ dương tính giả: $P(+ \mid \overline{D}) = 1 - 0.90 = 0.10$.
> 1. Theo công thức xác suất toàn phần:
>    $$P(+) = P(+ \mid D)P(D) + P(+ \mid \overline{D})P(\overline{D}) = 0.95 \times 0.01 + 0.10 \times 0.99 = 0.0095 + 0.099 = 0.1085$$
> 2. Theo Định lý Bayes:
>    $$P(D \mid +) = \frac{P(+ \mid D)P(D)}{P(+)} = \frac{0.0095}{0.1085} \approx 0.0876 \text{ (tức khoảng } 8.76\%\text{)}$$
>    *Trực giác:* Vì tỷ lệ nền (*base rate*) người khỏe mạnh quá áp đảo ($99\%$), nên $10\%$ dương tính giả trên $99\%$ dân số tạo ra lượng lớn ca dương tính giả lấn át số ca bệnh thật!

---

### Bài 6 (Chương 4 — Biến ngẫu nhiên, Kỳ vọng & Phương sai tổng hợp)
Cho biến ngẫu nhiên rời rạc $X$ có bảng phân phối xác suất:

| $x$ | $0$ | $2$ | $5$ |
|---|---|---|---|
| $P(X = x)$ | $0.2$ | $0.5$ | $0.3$ |

và biến ngẫu nhiên liên tục $Y \sim \mathcal{U}(1, 5)$ độc lập với $X$.

1. Tính $E(X)$, $\operatorname{Var}(X)$ và $\sigma_X$.
2. Tính $E(2X - Y + 3)$ và $\operatorname{Var}(2X - Y + 3)$ *(chú ý dấu của $Y$ trong phương sai!)*.
3. Xét thêm BNN liên tục $W$ có hàm mật độ $f(w) = c w^2$ khi $w \in [0, 3]$ và $f(w) = 0$ khi $w \notin [0, 3]$. Tìm hằng số $c$, tính $P(W > 1)$ và $E(W)$.

> [!success]- Đáp án & Lời giải tóm tắt — Bài 6
> 1. $E(X) = 0(0.2) + 2(0.5) + 5(0.3) = 2.5$.
>    $E(X^2) = 0^2(0.2) + 2^2(0.5) + 5^2(0.3) = 2 + 7.5 = 9.5$.
>    $\operatorname{Var}(X) = E(X^2) - [E(X)]^2 = 9.5 - 2.5^2 = 3.25 \implies \sigma_X = \sqrt{3.25} \approx 1.803$.
> 2. Với $Y \sim \mathcal{U}(1, 5)$: $E(Y) = \dfrac{1+5}{2} = 3$, $\operatorname{Var}(Y) = \dfrac{(5-1)^2}{12} = \dfrac{16}{12} = \dfrac{4}{3}$.
>    - $E(2X - Y + 3) = 2E(X) - E(Y) + 3 = 2(2.5) - 3 + 3 = 5.0$.
>    - Vì $X, Y$ độc lập: $\operatorname{Var}(2X - Y + 3) = 2^2\operatorname{Var}(X) + (-1)^2\operatorname{Var}(Y) = 4(3.25) + \dfrac{4}{3} = 13 + \dfrac{4}{3} = \dfrac{43}{3} \approx 14.333$ *(tuyệt đối KHÔNG trừ $\operatorname{Var}(Y)$!)*.
> 3. $\int_0^3 c w^2\, dw = c \left[\dfrac{w^3}{3}\right]_0^3 = 9c = 1 \implies c = \dfrac{1}{9}$.
>    - $P(W > 1) = 1 - P(W \le 1) = 1 - \int_0^1 \dfrac{w^2}{9}\,dw = 1 - \dfrac{1}{27} = \dfrac{26}{27} \approx 0.963$.
>    - $E(W) = \int_0^3 w \cdot \dfrac{w^2}{9}\, dw = \dfrac{1}{9}\left[\dfrac{w^4}{4}\right]_0^3 = \dfrac{81}{36} = \dfrac{9}{4} = 2.25$.

---

### Bài 7 (Chương 4 — Poisson, Chuẩn, Chebyshev & Định lý giới hạn trung tâm CLT)
Giải 4 ý ngắn độc lập sau (cho $\Phi(1) \approx 0.8413, \; \Phi(2) \approx 0.9772$):

1. **(Poisson):** Một tổng đài hỗ trợ kỹ thuật nhận trung bình $3$ cuộc gọi mỗi phút (tuân theo phân phối Poisson). Tính xác suất trong $1$ phút bất kỳ tổng đài nhận **tối đa $1$ cuộc gọi**.
2. **(Chuẩn & bẫy $\sigma^2$):** Thời gian làm bài kiểm tra tuân theo phân phối chuẩn $\mathcal{N}(45, 25)$ phút. Tính xác suất một sinh viên làm bài mất từ $40$ đến $55$ phút.
3. **(CLT):** Điểm thi môn học có $\mu = 6.8$ và độ lệch chuẩn $\sigma = 1.2$ (không biết dạng phân phối). Lấy ngẫu nhiên một lớp gồm $n = 36$ sinh viên, tính xác suất gần đúng để điểm trung bình mẫu $\bar{X} > 7.2$.
4. **(Chebyshev):** Một phân phối bất kỳ có $\mu = 50, \sigma = 4$. Tìm **cận dưới** cho $P(42 < X < 58)$.

> [!success]- Đáp án & Lời giải tóm tắt — Bài 7
> 1. $X \sim \text{Pois}(3)$: $P(X \le 1) = P(X=0) + P(X=1) = e^{-3}\dfrac{3^0}{0!} + e^{-3}\dfrac{3^1}{1!} = 4e^{-3} \approx 0.1991$.
> 2. **Bẫy ký hiệu:** $\sigma^2 = 25 \implies \sigma = 5$ (không phải $25$!).
>    $$P(40 \le X \le 55) = P\left(\frac{40-45}{5} \le Z \le \frac{55-45}{5}\right) = P(-1 \le Z \le 2) = \Phi(2) - \big(1 - \Phi(1)\big) = 0.9772 - 0.1587 = 0.8185$$
> 3. Theo CLT ($n = 36 \ge 30$): $\bar{X} \approx \mathcal{N}\left(6.8, \left(\dfrac{1.2}{\sqrt{36}}\right)^2\right) = \mathcal{N}(6.8, \; 0.2^2)$.
>    $$P(\bar{X} > 7.2) \approx P\left(Z > \frac{7.2 - 6.8}{0.2}\right) = P(Z > 2) = 1 - \Phi(2) \approx 0.0228$$
> 4. Ta có $P(42 < X < 58) = P(|X - 50| < 8) = P(|X - \mu| < 2\sigma)$ (với $k = 2$).
>    Theo bất đẳng thức Chebyshev: $P(|X - \mu| < k\sigma) \ge 1 - \dfrac{1}{k^2} = 1 - \dfrac{1}{4} = 0.75$ (tối thiểu $75\%$).

---

## Phần 3 — Phân phối mẫu, Khoảng tin cậy, Bootstrap & Kiểm định giả thuyết (Chương 5–6)

*(Tham khảo lý thuyết: [[Chương 5 - Phân phối mẫu, Ước lượng và Bootstrap]], [[Chương 6 - Kiểm định giả thuyết thống kê]])*

### Bài 8 (Chương 5 — Khoảng tin cậy $t$, Tỷ lệ $p$, Chọn cỡ mẫu $n$ & Bootstrap)
1. **(CI cho $\mu$):** Khảo sát thời gian tự học mỗi tuần của $n = 25$ sinh viên thu được $\bar{x} = 18.4$ giờ và độ lệch chuẩn mẫu $s = 4.0$ giờ (giả sử tổng thể xấp xỉ chuẩn). Dựng **khoảng tin cậy $95\%$** cho trung bình $\mu$ toàn trường (biết $t_{0.025,\,24} \approx 2.064$).
2. **(CI cho $p$ & chọn cỡ mẫu):** Trong $400$ người dùng thử giao diện mới có $240$ người hài lòng. Dựng khoảng tin cậy $95\%$ cho tỷ lệ hài lòng thực $p$ ($z_{0.025} = 1.96$). Nếu muốn thiết kế khảo sát mới sao cho biên sai số $ME \le 0.02$ ở độ tin cậy $95\%$ (chọn phương án an toàn nhất không cần đoán trước $p$), cần hỏi tối thiểu bao nhiêu người?
3. **(Bootstrap):** Mô tả ngắn gọn cách dựng Bootstrap Percentile CI $95\%$ từ $B = 2000$ mẫu lặp lại, và nêu một tình huống Bootstrap hoạt động kém tin cậy.

> [!success]- Đáp án & Lời giải tóm tắt — Bài 8
> 1. Vì chưa biết $\sigma$ tổng thể, dùng phân phối $t$ với $df = 25 - 1 = 24$:
>    $$ME = t_{0.025,\,24} \frac{s}{\sqrt{n}} = 2.064 \times \frac{4.0}{\sqrt{25}} = 2.064 \times 0.8 = 1.6512$$
>    Khoảng tin cậy $95\%$: $18.4 \pm 1.6512 = (16.75; \; 20.05)$ giờ.
> 2. Có $\hat{p} = \dfrac{240}{400} = 0.6$ (kiểm tra $n\hat{p} = 240 \ge 10$ và $n(1-\hat{p}) = 160 \ge 10$ — thỏa điều kiện!).
>    $$ME = 1.96 \sqrt{\frac{0.6 \times 0.4}{400}} = 1.96 \times 0.024495 \approx 0.0480$$
>    CI $95\%$ cho $p$: $0.6 \pm 0.048 = (0.552; \; 0.648)$.
>    Chọn cỡ mẫu an toàn ($\hat{p} = 0.5$):
>    $$n \ge \frac{1}{4}\left(\frac{1.96}{0.02}\right)^2 = 0.25 \times 98^2 = 2401 \text{ người}$$
> 3. *Bootstrap Percentile CI:* Lấy mẫu **có hoàn lại** $n$ phần tử từ mẫu gốc lặp lại $B = 2000$ lần; với mỗi mẫu bootstrap tính thống kê $\hat{\theta}_b^*$; lấy phân vị thứ $2.5\%$ và $97.5\%$ của $2000$ giá trị đó. *Hạn chế:* Hoạt động kém khi cỡ mẫu gốc $n$ quá nhỏ, mẫu gốc không đại diện, hoặc ước lượng giá trị cực biên ($\min, \max$).

---

### Bài 9 (Chương 6 — Kiểm định $t$ 1 mẫu & Kiểm định ghép cặp)
1. **(1-sample t-test):** Một hãng sản xuất pin khẳng định dung lượng trung bình đạt $\mu_0 = 5000\text{ mAh}$. Kiểm tra $16$ viên pin ngẫu nhiên thu được $\bar{x} = 4850\text{ mAh}$ và $s = 240\text{ mAh}$. Ở mức ý nghĩa $\alpha = 0.05$, có đủ bằng chứng kết luận dung lượng pin thực tế **thấp hơn** mức cam kết không? (Cho $t_{0.05,\,15} \approx 1.753$, $t_{0.025,\,15} \approx 2.131$).
2. **(Paired vs Independent):** Để đánh giá hiệu quả một khóa luyện thi TOEIC, trung tâm ghi nhận điểm *Trước* và *Sau* khóa học của **cùng $30$ học viên**, tính hiệu $d_i = \text{Sau}_i - \text{Trước}_i$ được $\bar{d} = +45$ điểm và $s_d = 60$ điểm. Cần dùng loại kiểm định nào? Tính giá trị thống kê $T$ cho $H_0: \mu_d = 0$ vs $H_A: \mu_d > 0$.

> [!success]- Đáp án & Lời giải tóm tắt — Bài 9
> 1. Thiết lập giả thuyết 1 phía trái: $H_0: \mu = 5000$ vs $H_A: \mu < 5000$.
>    $$T = \frac{4850 - 5000}{240 / \sqrt{16}} = \frac{-150}{60} = -2.5$$
>    Với kiểm định 1 phía trái ($df = 15$, $\alpha = 0.05$), miền bác bỏ là $T < -t_{0.05,\,15} = -1.753$. Vì $-2.5 < -1.753$ ($\text{p-value} < 0.05$) $\implies$ **Bác bỏ $H_0$**, có đủ bằng chứng dung lượng pin thấp hơn $5000\text{ mAh}$.
> 2. Dữ liệu đo 2 lần trên cùng cá thể $\implies$ dùng **Kiểm định $t$ ghép cặp (Paired t-test)** ($df = 30 - 1 = 29$):
>    $$T = \frac{\bar{d} - 0}{s_d / \sqrt{n}} = \frac{45}{60 / \sqrt{30}} = \frac{45 \sqrt{30}}{60} = \frac{3\sqrt{30}}{4} \approx 4.108$$
>    Giá trị $T$ rất lớn ($\text{p-value} \ll 0.001$) $\implies$ bằng chứng rất mạnh rằng khóa học giúp tăng điểm trung bình.

---

### Bài 10 (Chương 6 — Kiểm định Tỷ lệ & Kiểm định $\chi^2$ Độc lập)
1. **(1-proportion Z-test — Bẫy $p_0$ vs $\hat{p}$):** Năm trước tỷ lệ sinh viên đi xe buýt đến trường là $30\%$. Năm nay khảo sát ngẫu nhiên $200$ sinh viên thì có $74$ bạn đi xe buýt ($\hat{p} = 0.37$). Với $\alpha = 0.05$ ($z_{0.025} = 1.96$), tỷ lệ năm nay có **khác** $30\%$ không?
2. **(2-proportion Z-test):** Trong thử nghiệm A/B nút *Mua hàng*, phiên bản A thu được $120/1000$ lượt nhấp; phiên bản B thu được $150/1000$ lượt nhấp. Hãy tính tỷ lệ gộp $\hat{p}_{\text{pool}}$ và thống kê kiểm định $Z$ cho $H_0: p_A = p_B$.
3. **($\chi^2$ Independence):** Khảo sát $200$ sinh viên về Giới tính và Nhóm ngành:

| Giới tính \ Ngành | CNTT | Kinh tế | Tổng |
|---|---|---|---|
| **Nam** | $70$ | $30$ | $100$ |
| **Nữ** | $50$ | $50$ | $100$ |
| **Tổng** | $120$ | $80$ | $200$ |

Tính các tần số kỳ vọng $E_{ij}$, kiểm tra điều kiện áp dụng $\chi^2$, tính $Q$ và kết luận ở mức $\alpha = 0.05$ (biết $\chi^2_{0.05,\,1} \approx 3.841$).

> [!success]- Đáp án & Lời giải tóm tắt — Bài 10
> 1. **Bẫy cốt lõi:** Khi kiểm định $H_0: p = 0.30$ vs $H_A: p \neq 0.30$, mẫu số của $Z$ phải dùng **$p_0 = 0.30$** (chứ không phải $\hat{p} = 0.37$!):
>    $$Z = \frac{0.37 - 0.30}{\sqrt{\dfrac{0.30 \times 0.70}{200}}} = \frac{0.07}{\sqrt{0.00105}} \approx \frac{0.07}{0.03240} \approx 2.160$$
>    Vì $|2.160| > 1.96$ $\implies$ **Bác bỏ $H_0$**, tỷ lệ sinh viên đi xe buýt có thay đổi có ý nghĩa thống kê ở mức $5\%$.
> 2. Tỷ lệ gộp: $\hat{p}_{\text{pool}} = \dfrac{120 + 150}{1000 + 1000} = \dfrac{270}{2000} = 0.135$.
>    $$Z = \frac{0.12 - 0.15}{\sqrt{0.135 \times 0.865 \left(\frac{1}{1000} + \frac{1}{1000}\right)}} \approx \frac{-0.03}{0.01528} \approx -1.963$$
>    *(Với $|Z| \approx 1.963 > 1.96$, vừa đủ bác bỏ $H_0$ ở mức $\alpha = 0.05$ 2 phía!).*
> 3. Tần số kỳ vọng $E_{ij} = \dfrac{\text{Tổng hàng } i \times \text{Tổng cột } j}{200}$:
>    - $E_{\text{Nam, CNTT}} = E_{\text{Nữ, CNTT}} = \dfrac{100 \times 120}{200} = 60 \ge 5$
>    - $E_{\text{Nam, KT}} = E_{\text{Nữ, KT}} = \dfrac{100 \times 80}{200} = 40 \ge 5$ (Thỏa điều kiện $E_{ij} \ge 5$).
>    Thống kê kiểm định:
>    $$Q = \frac{(70-60)^2}{60} + \frac{(30-40)^2}{40} + \frac{(50-60)^2}{60} + \frac{(50-40)^2}{40} = \frac{100}{60} + \frac{100}{40} + \frac{100}{60} + \frac{100}{40} = \frac{25}{3} \approx 8.333$$
>    Bậc tự do $df = (2-1)(2-1) = 1$. Vì $8.333 > 3.841$ $\implies$ **Bác bỏ $H_0$**: có mối liên hệ có ý nghĩa giữa Giới tính và Ngành chọn.

---

## Phần 4 — Quan hệ nhân quả, Thiết kế thí nghiệm & Hồi quy / Phân loại (Chương 7–8)

*(Tham khảo lý thuyết: [[Chương 7 - Quan hệ nhân quả và Thiết kế thí nghiệm]], [[Chương 8 - Đánh giá mô hình, Hồi quy đa biến và Phân loại]])*

### Bài 11 (Chương 7 — Kết quả tiềm năng, ATE/ATT/ATC & Thiên lệch chọn lọc)
Giả sử một "bảng thần thông" biết đồng thời hai kết quả tiềm năng điểm thi $(Y_i(1), Y_i(0))$ (có / không tham gia phụ đạo) của $4$ sinh viên, cùng quyết định tự đăng ký thực tế $W_i \in \{0, 1\}$:

| Sinh viên | $Y_i(1)$ (Có phụ đạo) | $Y_i(0)$ (Không phụ đạo) | Thực tế chọn $W_i$ | Kết quả quan sát được $Y_i^{\text{obs}}$ |
|---|---|---|---|---|
| SV 1 | $85$ | $75$ | $1$ | $85$ |
| SV 2 | $90$ | $82$ | $1$ | $90$ |
| SV 3 | $78$ | $70$ | $0$ | $70$ |
| SV 4 | $72$ | $68$ | $0$ | $68$ |

1. Tính hiệu ứng nhân quả cá thể $\tau_i = Y_i(1) - Y_i(0)$ cho từng người, rồi tính giá trị thật của **ATE**, **ATT** và **ATC**.
2. Trong thực tế nghiên cứu quan sát, người ta chỉ thấy cột cuối $Y_i^{\text{obs}}$. Nếu tính hiệu trung bình thô $\bar{Y}_{\text{treated}} - \bar{Y}_{\text{control}}$ thì ra bao nhiêu? Vì sao kết quả này bị lệch rất lớn so với ATE thật, và **RCT (Ngẫu nhiên hóa)** khắc phục điều đó bằng cơ chế nào?

> [!success]- Đáp án & Lời giải tóm tắt — Bài 11
> 1. $\tau_1 = 10,\; \tau_2 = 8,\; \tau_3 = 8,\; \tau_4 = 4$.
>    - $\text{ATE} = \dfrac{10 + 8 + 8 + 4}{4} = 7.5$ điểm.
>    - $\text{ATT}$ (nhóm $W=1$: SV1, SV2) $= \dfrac{10 + 8}{2} = 9.0$ điểm.
>    - $\text{ATC}$ (nhóm $W=0$: SV3, SV4) $= \dfrac{8 + 4}{2} = 6.0$ điểm.
> 2. Hiệu trung bình thô từ dữ liệu quan sát:
>    $$\bar{Y}_{W=1} - \bar{Y}_{W=0} = \frac{85+90}{2} - \frac{70+68}{2} = 87.5 - 69.0 = 18.5 \text{ điểm}$$
>    Con số $18.5$ bị **thổi phồng quá gấp đôi** so với ATE thật ($7.5$) vì **thiên lệch chọn lọc (Selection Bias)**: SV1 và SV2 vốn đã có nền tảng giỏi hơn ngay cả khi không phụ đạo ($Y(0) = 75, 82$ so với $70, 68$) lại chủ động đi học phụ đạo nhiều hơn! **RCT** dùng bốc thăm ngẫu nhiên gán $W \perp (Y(1), Y(0))$ giúp hai nhóm cân bằng cả về yếu tố quan sát lẫn không quan sát được.

---

### Bài 12 (Chương 7 — Nghiên cứu Thuần tập vs Bệnh–chứng: $RR, RD, OR$)
Xét hai nghiên cứu độc lập:
1. **(Cohort Study):** Theo dõi $1000$ người trong $10$ năm gồm $500$ người hút thuốc ($100$ người mắc bệnh phổi) và $500$ người không hút ($20$ người mắc bệnh phổi). Tính nguy cơ $R_1, R_0$, hiệu nguy cơ **$RD$**, tỷ số nguy cơ **$RR$** và diễn giải ngắn gọn.
2. **(Case–Control Study):** Một nghiên cứu tuyển $100$ bệnh nhân mắc bệnh hiếm $X$ (trong đó $60$ người từng tiếp xúc hóa chất) và chọn riêng $200$ người khỏe mạnh làm nhóm chứng (trong đó $40$ người từng tiếp xúc hóa chất). Có được phép tính trực tiếp $RR$ không? Hãy tính đúng thước đo phù hợp (**$OR$**) và diễn giải.

> [!success]- Đáp án & Lời giải tóm tắt — Bài 12
> 1. Ở nghiên cứu Thuần tập:
>    - $R_1 = \dfrac{100}{500} = 0.20$ ($20\%$); $\; R_0 = \dfrac{20}{500} = 0.04$ ($4\%$).
>    - $RD = R_1 - R_0 = 0.20 - 0.04 = 0.16$ (nhóm hút thuốc có nguy cơ mắc cao hơn $16$ điểm phần trăm).
>    - $RR = \dfrac{R_1}{R_0} = \dfrac{0.20}{0.04} = 5.0$ (người hút thuốc có nguy cơ mắc bệnh gấp $5$ lần người không hút).
> 2. **Tuyệt đối KHÔNG được tính $RR$** ở nghiên cứu Bệnh–chứng vì tỷ lệ Ca bệnh / Chứng ($100 : 200$) là do nhà nghiên cứu tự chọn, không phản ánh tỷ lệ mắc thực trong dân số! Ta phải tính **Odds Ratio ($OR$)**:
>    - Bảng $2\times 2$: Tiếp xúc có bệnh $a = 60$, Tiếp xúc khỏe $b = 40$; Không tiếp xúc có bệnh $c = 40$, Không tiếp xúc khỏe $d = 160$.
>    $$OR = \frac{ad}{bc} = \frac{60 \times 160}{40 \times 40} = \frac{9600}{1600} = 6.0$$
>    *Diễn giải:* Odds mắc bệnh $X$ ở nhóm có tiếp xúc hóa chất cao gấp $6.0$ lần nhóm không tiếp xúc.

---

### Bài 13 (Chương 8 — Đánh giá Hồi quy đơn, Đa cộng tuyến VIF & Biến tương tác)
1. Một mô hình hồi quy tuyến tính đơn trên $n = 27$ quan sát thu được $\text{SST} = 200$, $\text{SSE} = 40$ và $r = \sqrt{0.8} > 0$. Tính **$R^2$**, **$\operatorname{RSE}$** và kiểm định giả thuyết $H_0: \beta_1 = 0$ bằng thống kê $T$ (biết $t_{0.025,\,25} \approx 2.060$).
2. Xét một mô hình hồi quy đa biến dự đoán lương khởi điểm $Y$ (triệu VND/tháng) theo số năm kinh nghiệm ($x_1$), điểm GPA ($x_2$) và biến giả giới tính `is_male` $\in \{0, 1\}$:
   $$\hat{y} = 4.0 + 2.5 x_1 + 3.0 x_2 + 1.2(\text{is\_male}) + 0.5(x_1 \cdot \text{is\_male})$$
   - Nếu hồi quy $x_1$ theo các biến dự đoán còn lại cho $R_1^2 = 0.84$, hãy tính **$\operatorname{VIF}_1$**. Biến $x_1$ có dấu hiệu đa cộng tuyến nghiêm trọng (ngưỡng $> 5$) không, và sai số chuẩn $\operatorname{SE}(b_1)$ bị phóng đại lên bao nhiêu lần?
   - Theo phương trình trên, khi tăng $1$ năm kinh nghiệm ($x_1$), lương dự đoán tăng trung bình bao nhiêu triệu nếu `is_male = 0` và bao nhiêu triệu nếu `is_male = 1`?

> [!success]- Đáp án & Lời giải tóm tắt — Bài 13
> 1. - $R^2 = 1 - \dfrac{\text{SSE}}{\text{SST}} = 1 - \dfrac{40}{200} = 0.80$ ($80\%$).
>    - $\operatorname{RSE} = \sqrt{\dfrac{\text{SSE}}{n - p - 1}} = \sqrt{\dfrac{40}{27 - 1 - 1}} = \sqrt{\dfrac{40}{25}} = \sqrt{1.6} \approx 1.265$.
>    - Kiểm định $\beta_1 = 0$: $T = r \sqrt{\dfrac{n-2}{1-r^2}} = \sqrt{0.8} \sqrt{\dfrac{25}{0.2}} = \sqrt{100} = 10.0$. Vì $|10.0| > 2.060$ $\implies$ bác bỏ $H_0$, mối liên hệ tuyến tính có ý nghĩa thống kê rất cao.
> 2. - $\operatorname{VIF}_1 = \dfrac{1}{1 - R_1^2} = \dfrac{1}{1 - 0.84} = \dfrac{1}{0.16} = 6.25 > 5$ $\implies$ **có dấu hiệu đa cộng tuyến đáng chú ý**, làm $\operatorname{SE}(b_1)$ bị phóng đại lên $\sqrt{6.25} = 2.5$ lần!
>    - Gom hệ số theo $x_1$: độ dốc của $x_1$ là $(2.5 + 0.5 \cdot \text{is\_male})$:
>      - Với `is_male = 0`: tăng $2.5$ triệu/năm.
>      - Với `is_male = 1`: tăng $2.5 + 0.5 = 3.0$ triệu/năm.

---

### Bài 14 (Chương 8 — Hồi quy Logistic & Ma trận nhầm lẫn trên dữ liệu mất cân bằng)
1. **(Hồi quy Logistic):** Mô hình dự đoán xác suất vỡ nợ ($Y=1$) theo tỷ lệ nợ/thu nhập $x$ là:
   $$\ln\left(\frac{\hat{p}}{1 - \hat{p}}\right) = -4.0 + 0.8x$$
   Tính xác suất dự đoán $\hat{p}$ tại $x = 5$ và $x = 6$. Khi $x$ tăng $1$ đơn vị, **odds** vỡ nợ tăng lên gấp bao nhiêu lần? *(Lưu ý không nhầm với mức tăng xác suất $\hat{p}$!)*.
2. **(Confusion Matrix):** Kiểm thử một mô hình phát hiện gian lận thẻ trên $1000$ giao dịch ($20$ gian lận thật, $980$ bình thường) thu được: $TP = 15$, $FN = 5$, $FP = 35$, $TN = 945$. Tính **Accuracy**, **Precision**, **Recall** và **$F_1$-score**. Vì sao nếu dùng một mô hình vô dụng luôn đoán "không gian lận ($0$)" lại đạt Accuracy tới $98\%$?

> [!success]- Đáp án & Lời giải tóm tắt — Bài 14
> 1. - Tại $x = 5$: $\text{logit} = -4.0 + 0.8(5) = 0 \implies \hat{p} = \dfrac{1}{1 + e^0} = 0.50$.
>    - Tại $x = 6$: $\text{logit} = -4.0 + 0.8(6) = 0.8 \implies \hat{p} = \dfrac{1}{1 + e^{-0.8}} \approx 0.690$.
>    - Khi $x$ tăng $1$ đơn vị, **odds** nhân lên **$e^{0.8} \approx 2.226$ lần** (tăng khoảng $122.6\%$), trong khi xác suất chỉ đổi từ $0.50$ lên $0.69$ (tùy vị trí trên đường cong Sigmoid).
> 2. - $\text{Accuracy} = \dfrac{15 + 945}{1000} = 0.96$ ($96\%$).
>    - $\text{Precision} = \dfrac{TP}{TP + FP} = \dfrac{15}{15 + 35} = \dfrac{15}{50} = 0.30$ ($30\%$).
>    - $\text{Recall} = \dfrac{TP}{TP + FN} = \dfrac{15}{15 + 5} = \dfrac{15}{20} = 0.75$ ($75\%$).
>    - $F_1 = \dfrac{2 \times 0.30 \times 0.75}{0.30 + 0.75} = \dfrac{0.45}{1.05} = \dfrac{3}{7} \approx 0.429$.
>    - Mô hình "lười biếng" đoán toàn $0$ đúng được hết $980$ ca bình thường $\implies \text{Accuracy} = 98\%$ cao hơn cả mô hình thật ($96\%$), nhưng bỏ sót $100\%$ giao dịch gian lận (**Recall $= 0\%$**)! Đây là lý do tuyệt đối không dùng Accuracy làm thước đo chính trên dữ liệu mất cân bằng lớp.
