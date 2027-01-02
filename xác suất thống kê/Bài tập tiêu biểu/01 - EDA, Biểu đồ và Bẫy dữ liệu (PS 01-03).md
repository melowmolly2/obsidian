---
tags:
  - xstk/bai-tap
  - xstk/eda
---

# 01 — Bài tập thực tế: EDA, Biểu đồ và Bẫy dữ liệu (PS 01–03)

up:: [[Hệ thống bài tập tiêu biểu (PS 01-15) - Xác suất thống kê]] | Tiếp theo: [[Bài tập tiêu biểu/02 - Xác suất, Biến ngẫu nhiên và Định lý giới hạn (PS 05-07)]]

> **Tỷ trọng:** 30/256 bài (**11.7%**). Gồm **4 bài tập gốc tiêu biểu** trích từ `PS 01–03` (bấm mở callout để xem lời giải).

---

## Bài 1 — Nghịch lý Simpson: Tốt hơn trong từng nhóm, tệ hơn khi gộp *(PS01 — Bài 2)*

Hai hệ thống A và B được dùng để xử lý hai loại tác vụ: dễ và khó. Kết quả:

| Loại tác vụ | Hệ thống A | Hệ thống B |
| :--- | :--- | :--- |
| **Dễ** | 9 thành công / 10 | 80 thành công / 100 |
| **Khó** | 20 thành công / 100 | 1 thành công / 10 |

1. Tính tỷ lệ thành công của A và B trong từng nhóm (dễ và khó). Hệ thống nào tốt hơn trong từng nhóm?
2. Gộp hai loại tác vụ lại, tính tỷ lệ thành công chung của mỗi hệ thống. Kết luận có bị đảo chiều không?
3. Giải thích vì sao xảy ra hiện tượng đảo chiều này.

> [!success]- Lời giải chi tiết
> 1. **Trong từng nhóm:**
>    - Nhóm **Dễ**: A đạt $9/10 = \mathbf{90\%}$ $>$ B đạt $80/100 = \mathbf{80\%}$.
>    - Nhóm **Khó**: A đạt $20/100 = \mathbf{20\%}$ $>$ B đạt $1/10 = \mathbf{10\%}$.
>    - $\implies$ Trong **cả hai nhóm**, **A đều tốt hơn B**.
> 2. **Khi gộp chung:**
>    - Tổng của A: $(9 + 20)/(10 + 100) = 29/110 \approx \mathbf{26.36\%}$.
>    - Tổng của B: $(80 + 1)/(100 + 10) = 81/110 \approx \mathbf{73.64\%}$.
>    - $\implies$ Khi gộp, **B lại cao hơn A rất nhiều** (đảo chiều hoàn toàn — **Nghịch lý Simpson**).
> 3. **Nguyên nhân:** Trọng số của hai loại tác vụ (biến nhiễu *độ khó*) phân bố ngược nhau: $90.9\%$ tác vụ của A là tác vụ **khó**, trong khi $90.9\%$ tác vụ của B là tác vụ **dễ**. Khi gộp bảng, thông tin về cơ cấu độ khó đã bị xóa mất.

---

## Bài 2 — Tự dựng Boxplot 1.5 IQR & Đổi thang đo *(PS02 — Bài 3)*

Cho 20 điểm thi OpenIntro đã sắp tăng dần:
$$57,\; 66,\; 69,\; 71,\; 72,\; 73,\; 74,\; 77,\; 78,\; 78,\; 79,\; 79,\; 81,\; 81,\; 82,\; 83,\; 83,\; 88,\; 89,\; 94$$

*(Quy ước: $n=20 \implies$ Median là trung bình 2 giá trị giữa; $Q_1, Q_3$ là median của 10 giá trị nửa dưới và 10 giá trị nửa trên.)*

1. Tìm 5 số tóm tắt ($\min, Q_1, \text{Median}, Q_3, \max$) và $\text{IQR}$.
2. Tính 2 hàng rào $Q_1 - 1.5\,\text{IQR}$ và $Q_3 + 1.5\,\text{IQR}$; xác định ngoại lai và vị trí 2 đầu râu.
3. Đổi thang $y = x/10$ và $z = x + 5$: đại lượng nào đổi, đại lượng nào giữ nguyên?

> [!success]- Lời giải chi tiết
> 1. **Năm số tóm tắt:**
>    - $\min = \mathbf{57}$, $\max = \mathbf{94}$.
>    - $\text{Median} = \dfrac{x_{10} + x_{11}}{2} = \dfrac{78 + 79}{2} = \mathbf{78.5}$.
>    - $Q_1 = \dfrac{x_5 + x_6}{2} = \dfrac{72 + 73}{2} = \mathbf{72.5}$.
>    - $Q_3 = \dfrac{x_{15} + x_{16}}{2} = \dfrac{82 + 83}{2} = \mathbf{82.5}$.
>    - $\text{IQR} = Q_3 - Q_1 = 82.5 - 72.5 = \mathbf{10}$.
> 2. **Hàng rào & Râu:**
>    - Hàng rào dưới: $72.5 - 1.5(10) = \mathbf{57.5}$; Hàng rào trên: $82.5 + 1.5(10) = \mathbf{97.5}$.
>    - Vì $57 < 57.5$, điểm **$57$ là ngoại lai (outlier)** (vẽ chấm riêng).
>    - Đầu râu dưới là quan sát nhỏ nhất còn nằm trong hàng rào $\implies \mathbf{66}$ (không phải min!).
>    - Đầu râu trên là $\mathbf{94}$ (không có ngoại lai trên).
> 3. **Đổi thang đo:**
>    - $y = x/10$: **mọi** chỉ số vị trí, IQR, hàng rào và đầu râu đều chia 10 ($Q_1=7.25, \text{Med}=7.85, Q_3=8.25, \text{IQR}=1.0$, râu $[6.6, 9.4]$, ngoại lai $5.7$).
>    - $z = x + 5$: các chỉ số **vị trí** ($\min, Q_1, \text{Med}, Q_3, \max$, hàng rào, râu) đều **tăng 5**; chỉ số **độ phân tán** ($\text{IQR} = 10$) **giữ nguyên**.

---

## Bài 3 — Mean hay Median: Tính tay hàm Loss $L_1$ và $L_2$ *(PS02 — Bài 4)*

Lấy 5 lãi suất đầu tiên của `loan50` (%): $10.90,\; 9.92,\; 26.30,\; 9.92,\; 9.43$.
Xét $L_1(c) = \sum |x_i - c|$ và $L_2(c) = \sum (x_i - c)^2$.

1. Tính Median và Mean $\bar{x}$.
2. Tính $L_1(c)$ và $L_2(c)$ tại $c = \text{Median}$ và $c = \bar{x}$.
3. Giá trị nào tối thiểu hóa $L_1$, giá trị nào tối thiểu hóa $L_2$? Giải thích ảnh hưởng của giá trị $26.30$.

> [!success]- Lời giải chi tiết
> 1. Sắp tăng dần: $9.43,\; 9.92,\; 9.92,\; 10.90,\; 26.30$.
>    - $\text{Median} = \mathbf{9.92}$.
>    - $\bar{x} = \dfrac{9.43 + 9.92 + 9.92 + 10.90 + 26.30}{5} = \dfrac{66.47}{5} = \mathbf{13.294}$.
> 2. **Tính Loss:**
>    - Tại $c = \text{Median} = 9.92$:
>      - $L_1(9.92) = 0.49 + 0 + 0 + 0.98 + 16.38 = \mathbf{17.85}$.
>      - $L_2(9.92) = 0.49^2 + 0 + 0 + 0.98^2 + 16.38^2 = \mathbf{269.5049}$.
>    - Tại $c = \bar{x} = 13.294$:
>      - $L_1(13.294) = 3.864 + 3.374 + 3.374 + 2.394 + 13.006 = \mathbf{26.012}$.
>      - $L_2(13.294) = 3.864^2 + 2(3.374^2) + 2.394^2 + 13.006^2 = \mathbf{212.5855}$.
> 3. **Kết luận:**
>    - **Median** cho $L_1$ nhỏ hơn ($17.85 < 26.012$); **Mean** cho $L_2$ nhỏ hơn ($212.59 < 269.50$, luôn đúng do $\sum(x_i-c)^2 = \sum(x_i-\bar{x})^2 + n(c-\bar{x})^2 \ge \sum(x_i-\bar{x})^2$).
>    - Vì $L_2$ bình phương độ lệch nên điểm ngoại lai $26.30$ kéo $\bar{x}$ lệch mạnh về phía nó; không thể nói mean hay median là "tâm đúng" nếu chưa chỉ rõ **hàm mất mát (loss function)**.

---

## Bài 4 — Histogram mật độ bằng tay trên khoảng không đều *(PS03 — Bài 2)*

Trong 342 cá thể `penguins`, số quan sát khối lượng trong 4 khoảng là:

| Khối lượng (kg) | $[2.7, 3.5)$ | $[3.5, 4.0)$ | $[4.0, 5.0)$ | $[5.0, 6.4]$ |
| :--- | :---: | :---: | :---: | :---: |
| **Số cá thể** | 71 | 94 | 110 | 67 |

1. Tính phần trăm cá thể và chiều cao cột theo thang **mật độ (% trên mỗi kg)** cho từng khoảng.
2. Khoảng nào có **nhiều cá thể nhất**? Khoảng nào **dày đặc nhất** (cột cao nhất)? Tại sao một bạn kết luận "có nhiều chim $3.5\text{–}4.0\text{ kg}$ hơn $4.0\text{–}5.0\text{ kg}$" khi nhìn chiều cao cột là sai?

> [!success]- Lời giải chi tiết
> 1. **Bảng tính mật độ** ($\text{Mật độ} = \text{Phần trăm} / \text{Chiều rộng}$):
>
> | Khoảng (kg) | Độ rộng | Số cá thể | Phần trăm (%) | Mật độ (%/kg) |
> | :--- | :---: | :---: | :---: | :---: |
> | $[2.7, 3.5)$ | 0.8 | 71 | $20.76\%$ | $\mathbf{25.95}$ |
> | $[3.5, 4.0)$ | 0.5 | 94 | $27.49\%$ | $\mathbf{54.97}$ |
> | $[4.0, 5.0)$ | 1.0 | 110 | $\mathbf{32.16\%}$ | $\mathbf{32.16}$ |
> | $[5.0, 6.4]$ | 1.4 | 67 | $19.59\%$ | $\mathbf{13.99}$ |
>
>    *(Kiểm tra tổng diện tích: $0.8(25.95)+0.5(54.97)+1.0(32.16)+1.4(13.99) \approx 100\%$.)*
> 2. **Kết luận:**
>    - Nhiều cá thể nhất là **$[4.0, 5.0)$** ($110$ con $= 32.16\%$).
>    - Dày đặc nhất (cột cao nhất) là **$[3.5, 4.0)$** ($54.97\%/\text{kg}$).
>    - **Lỗi sai:** Trên histogram mật độ, **diện tích** (chứ không phải chiều cao) mới biểu diễn tỷ lệ/số lượng quan sát; khoảng $[3.5, 4.0)$ hẹp bằng một nửa khoảng $[4.0, 5.0)$ nên cột cao hơn dù tổng số cá thể ít hơn ($94 < 110$).
