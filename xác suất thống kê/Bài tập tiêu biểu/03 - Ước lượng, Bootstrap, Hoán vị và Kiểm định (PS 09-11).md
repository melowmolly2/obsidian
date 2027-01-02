---
tags:
  - xstk/bai-tap
  - xstk/suy-dien
---

# 03 — Bài tập thực tế: Ước lượng, Bootstrap, Hoán vị & Kiểm định (PS 09–11)

up:: [[Hệ thống bài tập tiêu biểu (PS 01-15) - Xác suất thống kê]] | Trước: [[Bài tập tiêu biểu/02 - Xác suất, Biến ngẫu nhiên và Định lý giới hạn (PS 05-07)]] | Tiếp theo: [[Bài tập tiêu biểu/04 - Suy luận nhân quả và Thiết kế thí nghiệm (PS 12-13)]]

> **Tỷ trọng:** **57/256 bài (22.3% — trụ cột số 1 của Cuối kỳ)**. Gồm **5 bài tập gốc tiêu biểu** từ `PS 09–11`.

---

## Bài 1 — Đọc ngược KTC & Tính KTC / Cỡ mẫu *(PS09 — Bài 9 & Bài 15)*

1. *(PS09 — Bài 9)* KTC 95% cho $\mu$ từ mẫu $n = 36$ (dùng phân phối $t$) là $(18.985,\; 21.015)$. Tính $\bar{x}$ và độ lệch chuẩn mẫu $s$ (cho $t_{0.025,\,35} \approx 2.0301$).
2. *(PS09 — Bài 15)* Độ bền gãy của $n = 169$ thanh gốm có $\bar{x} = 89.10$ MPa, $s = 3.73$ MPa.
   - a. Tính KTC 95% cho độ bền trung bình thực ($t_{0.025,\,168} \approx 1.9742$).
   - b. Nếu ước lượng trước $\sigma \approx 4$ MPa, cần cỡ mẫu tối thiểu bao nhiêu để biên sai số không quá $0.5$ MPa ở mức tin cậy 95%?

> [!success]- Lời giải chi tiết
> 1. **Bài 9 (Đọc ngược KTC):**
>    - $\bar{x} = \dfrac{18.985 + 21.015}{2} = \mathbf{20.0}$.
>    - Biên sai số $E = 21.015 - 20.0 = \mathbf{1.015}$.
>    - Từ $E = t_{0.025,\,35} \cdot \dfrac{s}{\sqrt{36}} \implies s = \dfrac{1.015 \times 6}{2.0301} \approx \mathbf{3.00}$.
> 2. **Bài 15:**
>    - **a.** $E = 1.9742 \times \dfrac{3.73}{\sqrt{169}} = 1.9742 \times \dfrac{3.73}{13} \approx \mathbf{0.5664}$.
>      KTC 95%: $89.10 \pm 0.566 = \mathbf{(88.534,\; 89.666)}$ MPa (khoảng khá hẹp, độ rộng chỉ $\sim 1.13$ MPa so với mức $89.1$ MPa $\to$ ước lượng khá chính xác).
>    - **b.** $n \ge \left(\dfrac{z_{0.025}\sigma}{E}\right)^2 = \left(\dfrac{1.96 \times 4}{0.5}\right)^2 = 15.68^2 = 245.86 \implies \mathbf{n = 246}$ thanh gốm.

---

## Bài 2 — Bootstrap bằng tay *(PS10 — Bài 1)*

Thời gian khởi động (giây) của 4 bộ điều khiển theo thứ tự thiết bị 1–4: $(8,\; 10,\; 12,\; 14)$. Thực hiện bootstrap lấy lại 4 vị trí độc lập, có hoàn lại.

a. Tính trung bình và trung vị mẫu gốc.  
b. Viết 2 mẫu bootstrap tương ứng với dãy vị trí $(1, 1, 3, 4)$ và $(2, 3, 3, 4)$ và tính trung bình bootstrap của mỗi mẫu.  
c. Tính xác suất một mẫu bootstrap gồm đúng 4 lần rút vị trí 1; và xác suất không rút vị trí 1 lần nào.  
d. Nếu thay bằng rút 4 vị trí **không hoàn lại**, trung bình mẫu có đổi không?

> [!success]- Lời giải chi tiết
> **a.** Mẫu gốc: $\bar{x} = \dfrac{8+10+12+14}{4} = \mathbf{11}$, $\text{Median} = \dfrac{10+12}{2} = \mathbf{11}$.  
> **b.**
> - Vị trí $(1,1,3,4) \to$ mẫu $(8, 8, 12, 14) \implies \bar{x}_1^* = \dfrac{42}{4} = \mathbf{10.5}$.
> - Vị trí $(2,3,3,4) \to$ mẫu $(10, 12, 12, 14) \implies \bar{x}_2^* = \dfrac{48}{4} = \mathbf{12.0}$.
>
> **c.** Mỗi lần rút chọn vị trí 1 với xác suất $1/4$:
> - Cả 4 lần đều là vị trí 1: $(1/4)^4 = \dfrac{1}{256} \approx \mathbf{0.0039}$.
> - Không rút vị trí 1 lần nào: $(3/4)^4 = \dfrac{81}{256} \approx \mathbf{0.3164}$.
>
> **d.** Nếu rút 4 vị trí **không hoàn lại** từ 4 phần tử thì mẫu mới chỉ là một hoán vị của đúng 4 số ban đầu $\implies$ trung bình luôn bằng $11$, **không đổi** (không ước lượng được biến thiên lấy mẫu!).

---

## Bài 3 — Kiểm định Hoán vị (Permutation Test) tính $p$-value chính xác *(PS10 — Bài 8)*

Sáu thiết bị chia ngẫu nhiên thành 2 nhóm đều nhau (mỗi nhóm 3 thiết bị). Nhóm A có **2 thiết bị đạt**, nhóm B có **1 thiết bị đạt** (tổng cộng 3 thiết bị đạt). Dưới $H_0^{\text{sharp}}$, kết quả đạt/không đạt của từng thiết bị không đổi khi tráo nhãn A/B.

a. Tính thống kê quan sát $T_{\text{obs}} = \hat{p}_A - \hat{p}_B$.  
b. Có bao nhiêu cách chia 6 thiết bị vào A (3) và B (3)? Lập phân phối của $K$ (số thiết bị đạt rơi vào A).  
c. Tính $p$-value một phía cho giả thuyết đối "A làm tăng tỷ lệ đạt" ($T \ge T_{\text{obs}}$).  
d. Tại sao không dùng bootstrap (rút có hoàn lại) để tính $p$-value dưới $H_0$ ở câu c?

> [!success]- Lời giải chi tiết
> **a.** $T_{\text{obs}} = \dfrac{2}{3} - \dfrac{1}{3} = \mathbf{\dfrac{1}{3}}$.  
> **b.** Tổng số cách chia đều: $\binom{6}{3} = \mathbf{20}$ cách. Vì cố định có 3 thiết bị đạt và 3 không đạt, $K \sim \text{Hypergeom}(6, 3, 3)$:
> - $K = 0 \implies \hat{p}_A - \hat{p}_B = -1$: $\binom{3}{0}\binom{3}{3} = 1$ cách ($1/20$).
> - $K = 1 \implies \hat{p}_A - \hat{p}_B = -1/3$: $\binom{3}{1}\binom{3}{2} = 9$ cách ($9/20$).
> - $K = 2 \implies \hat{p}_A - \hat{p}_B = +1/3$: $\binom{3}{2}\binom{3}{1} = 9$ cách ($9/20$).
> - $K = 3 \implies \hat{p}_A - \hat{p}_B = +1$: $\binom{3}{3}\binom{3}{0} = 1$ cách ($1/20$).
>
> **c.** $T \ge 1/3 \iff K \in \{2, 3\} \implies p\text{-value} = \dfrac{9 + 1}{20} = \mathbf{0.50}$ (rất lớn, không có bằng chứng bác bỏ $H_0$).  
> **d.** Kiểm định giả thuyết cần mô phỏng **cơ chế gán ngẫu nhiên dưới $H_0$** (xáo trộn nhãn không hoàn lại giữ nguyên tập dữ liệu), còn bootstrap rút có hoàn lại để mô phỏng phân phối chọn mẫu thực tế (không áp đặt $H_0$).

---

## Bài 4 — Kiểm định $t$ ghép cặp (Paired $t$-test) *(PS11 — Bài 7)*

Giá của **cùng 12 mặt hàng** tại 2 siêu thị A và B:

| Mặt hàng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **A** | 0.89 | 0.59 | 1.29 | 1.50 | 2.49 | 0.65 | 2.25 | 0.99 | 1.99 | 0.50 | 1.99 | 1.79 |
| **B** | 0.95 | 0.55 | 1.49 | 1.69 | 2.39 | 0.79 | 2.39 | 0.99 | 1.79 | 0.59 | 2.19 | 1.99 |

Ở mức ý nghĩa $\alpha = 0.02$, giá trung bình tại hai siêu thị có khác nhau không? *(Cho $t_{0.01,\,11} \approx 2.718$.)*

> [!success]- Lời giải chi tiết
> Vì đo trên **cùng 12 mặt hàng** $\implies$ dùng **kiểm định $t$ ghép cặp** ($H_0: \mu_d = 0$, $H_a: \mu_d \ne 0$).
> - Tính hiệu $d_i = A_i - B_i$:
>   $$-0.06,\; +0.04,\; -0.20,\; -0.19,\; +0.10,\; -0.14,\; -0.14,\; 0.00,\; +0.20,\; -0.09,\; -0.20,\; -0.20$$
> - $\sum d_i = -0.88 \implies \bar{d} = \dfrac{-0.88}{12} \approx \mathbf{-0.0733}$.
> - Độ lệch chuẩn mẫu của hiệu: $s_d \approx \mathbf{0.1328}$.
> - Thống kê kiểm định:
>   $$t = \frac{\bar{d} - 0}{s_d/\sqrt{12}} = \frac{-0.0733}{0.1328/\sqrt{12}} \approx \mathbf{-1.913} \qquad (df = 11)$$
> - So sánh: $|t| = 1.913 < t_{0.01,\,11} = 2.718$ ($p\text{-value} \approx 0.082 > 0.02$).
> - **Kết luận:** **Chưa đủ bằng chứng bác bỏ $H_0$** ở mức $\alpha = 0.02$; chưa kết luận được giá trung bình tại hai siêu thị khác nhau.

---

## Bài 5 — Kiểm định $\chi^2$ Tính độc lập *(PS11 — Bài 13)*

Mẫu ngẫu nhiên gồm 100 phạm nhân được phân loại:

| Loại tội phạm | Dưới 25 | Từ 25 đến 50 | Trên 50 | Tổng hàng |
| :--- | :---: | :---: | :---: | :---: |
| **Hình sự** | 15 | 30 | 10 | **55** |
| **Không hình sự** | 5 | 30 | 10 | **45** |
| **Tổng cột** | **20** | **60** | **20** | **100** |

Ở mức ý nghĩa $\alpha = 0.05$, loại tội phạm và nhóm tuổi có độc lập không? *(Cho $\chi^2_{0.05,\,2} \approx 5.991$.)*

> [!success]- Lời giải chi tiết
> - $H_0$: Loại tội phạm và nhóm tuổi **độc lập**; $H_a$: Hai biến **có liên hệ**.
> - Tính tần số kỳ vọng $E_{ij} = \dfrac{R_i C_j}{100}$:
>   - Hàng Hình sự: $E_{11} = 11$, $E_{12} = 33$, $E_{13} = 11$.
>   - Hàng Không hình sự: $E_{21} = 9$, $E_{22} = 27$, $E_{23} = 9$. *(Mọi ô $E_{ij} \ge 5 \implies$ thỏa điều kiện.)*
> - Tính thống kê $\chi^2$:
>   $$\chi^2 = \frac{(15-11)^2}{11} + \frac{(30-33)^2}{33} + \frac{(10-11)^2}{11} + \frac{(5-9)^2}{9} + \frac{(30-27)^2}{27} + \frac{(10-9)^2}{9}$$
>   $$= \frac{16}{11} + \frac{9}{33} + \frac{1}{11} + \frac{16}{9} + \frac{9}{27} + \frac{1}{9} = 1.4545 + 0.2727 + 0.0909 + 1.7778 + 0.3333 + 0.1111 = \mathbf{4.0404}$$
> - Bậc tự do: $df = (2-1)(3-1) = \mathbf{2}$.
> - Vì $\chi^2 = 4.0404 < 5.991$ ($p \approx 0.133 > 0.05$) $\implies$ **Chưa đủ bằng chứng bác bỏ $H_0$**; chưa có cơ sở kết luận loại tội phạm phụ thuộc nhóm tuổi.
