---
tags:
  - probability-statistics
  - hypothesis-testing
  - p-value
  - permutation-test
  - chi-square
  - week-10-11
---

# Chương 6 - Kiểm định giả thuyết thống kê

Quay lại: [[MOC - Xác suất thống kê]] | Trước: [[Chương 5 - Phân phối mẫu, Ước lượng và Bootstrap]] | Tiếp theo: [[Chương 7 - Quan hệ nhân quả và Thiết kế thí nghiệm]] | Nguồn: `week10.pdf`, `week11.pdf`

> [!abstract] Mục tiêu chương 6 (Tuần 10 phần 2 – Tuần 11)
> Nắm vững logic kiểm định giả thuyết (**$H_0, H_A$, thống kê kiểm định, p-value**), **kiểm định hoán vị** phi tham số, bộ công cụ kiểm định tham số (**$Z$-test, $t$-test 1 mẫu, 2 mẫu độc lập/ghép cặp, tỷ lệ, $\chi^2$ độ phù hợp & độc lập**), cùng **Sai lầm loại I/II** và **Lực kiểm định**.

---

## 1. Khung tư duy Kiểm định giả thuyết & p-value (Tuần 10)

### 1.1. Quy trình 4 bước chuẩn
1. **Đặt giả thuyết**:
   - **Giả thuyết không ($H_0$)**: trạng thái mặc định / "không có khác biệt" / "chỉ do ngẫu nhiên" (luôn chứa dấu $=$).
   - **Giả thuyết đối ($H_A$)**: điều cần tìm bằng chứng ủng hộ (hai phía $\neq$, hoặc một phía $>$, $<$ — phải chọn **trước khi nhìn dữ liệu**!).
2. **Chọn mức ý nghĩa $\alpha$** (thường $0.05$ hoặc $0.01$) và **thống kê kiểm định $T$**.
3. **Tính p-value**: xác suất quan sát được giá trị thống kê **cực đoan bằng hoặc hơn** kết quả mẫu thu được, **DƯỚI GIẢ ĐỊNH $H_0$ ĐÚNG**.
4. **Kết luận**:
   - Nếu $\text{p-value} \le \alpha$: **Bác bỏ $H_0$** — có đủ bằng chứng thống kê ủng hộ $H_A$.
   - Nếu $\text{p-value} > \alpha$: **Không bác bỏ $H_0$** — chưa đủ bằng chứng chống lại $H_0$.

> [!warning] 3 ngộ nhận chết người về p-value & kết luận kiểm định
> 1. **p-value KHÔNG PHẢI xác suất $H_0$ đúng!** Nó là $P(\text{dữ liệu cực đoan như vậy} \mid H_0 \text{ đúng})$, KHÔNG phải $P(H_0 \text{ đúng} \mid \text{dữ liệu})$.
> 2. **"Không bác bỏ $H_0$" KHÔNG CÓ NGHĨA là chứng minh $H_0$ đúng** (chỉ là dữ liệu chưa đủ mạnh để bác bỏ).
> 3. **Ý nghĩa thống kê $\neq$ Ý nghĩa thực tiễn**: Với cỡ mẫu $n$ cực lớn, một khác biệt rất nhỏ (vô nghĩa trong thực tế) vẫn có thể cho $\text{p-value} < 0.001$!

### 1.2. Kiểm định hoán vị (Permutation Test) cho 2 nhóm
Khi so sánh 2 nhóm (như ví dụ y tá *Kristen Gilbert*: ca trực có Gilbert vs không có Gilbert) mà không muốn giả định phân phối chuẩn:
- **Điều kiện nền tảng — Tính hoán đổi được (Exchangeability):** Dưới $H_0$, phân phối đồng thời của dữ liệu bất biến khi hoán vị nhãn nhóm (nhãn nhóm không ảnh hưởng kết quả).
- **Hai chế độ thực hiện:**
  - *Exact Permutation Test:* Liệt kê toàn bộ $\binom{n_1+n_2}{n_1}$ cách chia nhóm khi cỡ mẫu nhỏ $\implies$ ra p-value chính xác tuyệt đối.
  - *Monte Carlo Permutation Test:* Trộn ngẫu nhiên nhãn nhóm giữ nguyên kích thước $(n_1, n_2)$ lặp lại $B$ lần ($B \ge 1000$) $\implies \text{p-value} = \frac{1 + \#\{|\hat{\Delta}^*| \ge |\hat{\Delta}_{\text{obs}}|\}}{1 + B}$.
**So sánh Permutation Test vs Bootstrap:**

| Tiêu chí           | Permutation Test                                         | Bootstrap                                                                              |
| ------------------ | -------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **Cơ chế lấy mẫu** | Trộn nhãn **không hoàn lại**                             | Rút mẫu **có hoàn lại** từ mẫu gốc                                                     |
| **Mục đích chính** | **Kiểm định giả thuyết** (mô phỏng phân phối dưới $H_0$) | **Ước lượng $SE$ & dựng Khoảng tin cậy** (mô phỏng phân phối mẫu quanh $\hat{\theta}$) |
| **Giả định**       | Exchangeability dưới $H_0$                               | Mẫu gốc đại diện, các quan sát độc lập                                                 |

---

## 2. Bảng tổng hợp các Kiểm định Tham số (Tuần 11)

### 2.1. Kiểm định Trung bình (1 mẫu & 2 mẫu)
| Bài toán | Điều kiện | Thống kê kiểm định | Phân phối dưới $H_0$ |
|---|---|---|---|
| **1 trung bình (biết $\sigma$)** | Tổng thể chuẩn hoặc $n$ lớn | $Z = \frac{\bar{X} - \mu_0}{\sigma / \sqrt{n}}$ | $\mathcal{N}(0, 1)$ |
| **1 trung bình (chưa biết $\sigma$)** | Chuẩn (hoặc $n$ đủ lớn, dùng $s$) | $T = \frac{\bar{X} - \mu_0}{S / \sqrt{n}}$ | $t_{n-1}$ |
| **2 trung bình độc lập (biết $\sigma_1,\sigma_2$)** | 2 mẫu độc lập, chuẩn / mẫu lớn | $Z = \frac{(\bar{X}_1 - \bar{X}_2) - \Delta_0}{\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}}$ | $\mathcal{N}(0, 1)$ |
| **2 trung bình độc lập — Pooled $t$** | Độc lập, chuẩn, giả định **$\sigma_1 = \sigma_2$** | $T = \frac{(\bar{X}_1 - \bar{X}_2) - \Delta_0}{S_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}}}$, với $S_p^2 = \frac{(n_1-1)S_1^2 + (n_2-1)S_2^2}{n_1+n_2-2}$ | $t_{n_1+n_2-2}$ |
| **2 trung bình độc lập — Welch $t$** | Độc lập, **không cần $\sigma_1=\sigma_2$** (mặc định thực hành!) | $T = \frac{(\bar{X}_1 - \bar{X}_2) - \Delta_0}{\sqrt{S_1^2/n_1 + S_2^2/n_2}}$ | $t_{df}$, $df = \frac{(v_1+v_2)^2}{\frac{v_1^2}{n_1-1}+\frac{v_2^2}{n_2-1}}$ ($v_i=\frac{S_i^2}{n_i}$) |
| **2 mẫu ghép cặp (Paired $t$)** | Đo trước/sau trên cùng đối tượng: đặt $D_i = X_{1i} - X_{2i}$ | $T = \frac{\bar{D} - \Delta_0}{S_D / \sqrt{n}}$ | $t_{n-1}$ ($n$ là **số cặp**) |

### 2.2. Kiểm định Tỷ lệ (1 mẫu & 2 mẫu)
- **1 tỷ lệ ($H_0: p = p_0$)** (điều kiện $np_0 \ge 5$ và $n(1-p_0) \ge 5$):
  $$Z = \frac{\hat{P} - p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}} \sim \mathcal{N}(0, 1)$$
  *(Lưu ý: Mẫu số kiểm định dùng **$p_0$**, còn mẫu số dựng CI ở Chương 5 dùng **$\hat{p}$**!)*
- **2 tỷ lệ ($H_0: p_1 = p_2$)**: Tính tỷ lệ gộp $\hat{p}_{\text{gộp}} = \frac{x_1 + x_2}{n_1 + n_2}$:
  $$Z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}_{\text{gộp}}(1-\hat{p}_{\text{gộp}})\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}} \sim \mathcal{N}(0, 1)$$

### 2.3. Kiểm định $\chi^2$ (1 phương sai) & Kiểm định $F$ (2 phương sai)
- **Kiểm định $\chi^2$ cho phương sai 1 mẫu ($H_0: \sigma^2 = \sigma_0^2$, tổng thể chuẩn):**
  $$\chi^2 = \frac{(n - 1)S^2}{\sigma_0^2} \;\sim\; \chi^2_{n-1} \quad (\text{khi } H_0 \text{ đúng})$$
  - Hai phía ($H_A: \sigma^2 \neq \sigma_0^2$): bác bỏ $H_0$ nếu $\chi^2 < \chi^2_{1-\alpha/2,\,n-1}$ hoặc $\chi^2 > \chi^2_{\alpha/2,\,n-1}$.
- **Kiểm định $F$ so sánh hai phương sai ($H_0: \sigma_1^2 = \sigma_2^2$, hai tổng thể chuẩn độc lập):**
$$F = \frac{S_1^2}{S_2^2} \;\sim\; F_{n_1 - 1,\, n_2 - 1} \quad (\text{khi } H_0 \text{ đúng})$$
- Với $H_A: \sigma_1^2 \neq \sigma_2^2$: bác bỏ $H_0$ khi $f < f_{1-\alpha/2,\,\nu_1,\nu_2}$ hoặc $f > f_{\alpha/2,\,\nu_1,\nu_2}$, hay $\text{p-value} = 2\min\{P(F \le f), P(F \ge f)\} \le \alpha$.
- *(Cảnh báo: Kiểm định $F$ rất nhạy với việc vi phạm giả định phân phối chuẩn!).*

---

## 3. Kiểm định Khi-bình phương ($\chi^2$) (Tuần 11)

Cả hai kiểm định $\chi^2$ đều chỉ có **miền bác bỏ một phía bên PHẢI** ($Q > \chi^2_{\alpha, df}$), và đòi hỏi mọi tần số kỳ vọng **$E \ge 5$** (và mỗi cá thể chỉ đếm vào đúng 1 ô).

### 3.1. Kiểm định $\chi^2$ về Độ phù hợp (Goodness-of-Fit)
Kiểm tra 1 biến phân loại gồm $k$ nhóm có khớp với phân phối kỳ vọng $H_0: p_i = p_{i0}$ ($i = 1, \dots, k$):
- Tần số kỳ vọng: $E_i = n p_{i0}$.
- Thống kê Pearson:
  $$Q = \sum_{i=1}^k \frac{(O_i - E_i)^2}{E_i} \;\approx\; \chi^2_{k - 1}$$

### 3.2. Kiểm định $\chi^2$ về Tính độc lập (Independence)
Trên 1 mẫu cỡ $n$, xét bảng liên hợp $r$ hàng $\times$ $c$ cột của 2 biến phân loại ($H_0$: hai biến độc lập):
- Tần số kỳ vọng tại ô $(i, j)$:
  $$E_{ij} = \frac{(\text{tổng hàng } i) \times (\text{tổng cột } j)}{n}$$
- Thống kê kiểm định:
  $$Q = \sum_{i=1}^r \sum_{j=1}^c \frac{(O_{ij} - E_{ij})^2}{E_{ij}} \;\approx\; \chi^2_{(r - 1)(c - 1)}$$

---

## 4. Sai lầm Loại I, Loại II & Lực kiểm định (Power)

![[viz_xstk_hypothesis_test.png]]
*Mối quan hệ giữa Sai lầm loại I ($\alpha$), Sai lầm loại II ($\beta$), Lực kiểm định ($1-\beta$) và vùng bác bỏ $H_0$.*

| Thực tế \ Quyết định | Không bác bỏ $H_0$                              | Bác bỏ $H_0$                                       |
| -------------------- | ----------------------------------------------- | -------------------------------------------------- |
| **$H_0$ ĐÚNG**       | Quyết định đúng ($1 - \alpha$)                  | **Sai lầm loại I** (Dương tính giả, XS $= \alpha$) |
| **$H_A$ ĐÚNG**       | **Sai lầm loại II** (Âm tính giả, XS $= \beta$) | Quyết định đúng — **Lực kiểm định** ($1 - \beta$)  |

- **Đánh đổi**: Với $n$ cố định, giảm $\alpha$ (khó bác bỏ $H_0$ hơn) sẽ làm **tăng $\beta$** (giảm Lực kiểm định).
- **Cách tăng Lực kiểm định ($1 - \beta$)**:
  1. **Tăng cỡ mẫu $n$** (cách hiệu quả nhất!).
  2. Chấp nhận $\alpha$ lớn hơn (nếu chi phí sai lầm loại I cho phép).
  3. Độ lớn hiệu ứng thực tế ($|\mu_A - \mu_0|$) lớn hơn hoặc giảm nhiễu đo lường ($\sigma$).
