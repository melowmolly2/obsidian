---
tags:
  - AI
  - Fuzzy-Logic
  - Approximate-Reasoning
  - Mamdani
  - Defuzzification
  - VNU-UET
---

# Bài 8 — Logic mờ & Lập luận xấp xỉ (ĐMT Chương 11)

> [!abstract] Mục tiêu bài học
> *(Trọng tâm Chương 11 — Giáo trình Đinh Mạnh Tường, dạng bài tự luận tính ma trận quan hệ mờ và khử mờ rất hay ra trong đề thi UET)*
> - Phân biệt **tập rõ** và **tập mờ** ($\mu_A$), **tính mờ (fuzziness)** vs **tính ngẫu nhiên (randomness)**.
> - Nắm các đặc trưng của tập mờ (**Support**, **Core**, **Boundary**, **$\alpha$-cut**, **Height**, **Convexity**, **Fuzzy Number**).
> - Thành thạo các phép toán tập mờ (**Phần bù**, **T-norm**, **S-norm**), **Quan hệ mờ**, phép **hợp thành $\max\text{-}\min$ / $\max\text{-}\cdot$**, và **Nguyên lý mở rộng Zadeh**.
> - Thuộc lòng công thức **4 phép kéo theo mờ** (**Dienes–Rescher**, **Lukasiewicz**, **Zadeh**, **Mamdani**), luật **Modus Ponens tổng quát (GMP)**, quy trình **Hệ mờ (Mờ hóa $\to$ Suy diễn $\to$ Khử mờ Max/Trọng tâm)** và định lý **Bộ xấp xỉ vạn năng**.

← Trước đó: [[Bài 7 - Tri thức không chắc chắn, Mạng Bayes và Lý thuyết quyết định]] | Tiếp theo → [[Bài 9 - Học máy, Học sâu và Học tăng cường]]


<!-- YT_VIDEO_LINKS_START -->
> [!info]+ Video (VI — 04:52): Tập 12: Logic Mờ — Tập Mờ, T-Norm, Mamdani, GMP & Khử Mờ Trọng Tâm (COG)
> ![Tập 12: Logic Mờ — Tập Mờ, T-Norm, Mamdani, GMP & Khử Mờ Trọng Tâm (COG)](https://www.youtube.com/watch?v=iuGXZwHuRPo)

> [!info]- Video (EN — 04:40): EP12: Fuzzy Logic — Fuzzy Sets, T-Norms, Mamdani, GMP & Center of Gravity
> ![EP12: Fuzzy Logic — Fuzzy Sets, T-Norms, Mamdani, GMP & Center of Gravity](https://www.youtube.com/watch?v=5ooW1xNEIaw)

> Trọn bộ 18 tập: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]] | [Playlist VI](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [Playlist EN](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## 1. Tập mờ (Fuzzy Sets) & Các khái niệm cơ bản

![[viz_ai_fuzzy_membership.png]]
*Hàm thuộc tam giác/hình thang cho biến ngôn ngữ "Nhiệt độ" (trái) và minh họa suy diễn Mamdani kết hợp giải mờ Trọng tâm COG (phải).*

### 1.1. Định nghĩa
Trong vũ trụ đối tượng $U$:
- **Tập rõ (Crisp Set):** hàm đặc trưng nhận giá trị rời rạc $\{0, 1\}$.
- **Tập mờ (Fuzzy Set) $A$ trên $U$:** được hoàn toàn xác định bởi **hàm thuộc (membership function)** $\mu_A : U \to [0, 1]$:
  $$A = \{(x, \mu_A(x)) \mid x \in U\}$$
- **Ký hiệu Zadeh chuẩn:**
  - Nếu $U$ rời rạc hữu hạn $\{x_1, \dots, x_n\}$: $A = \dfrac{\mu_A(x_1)}{x_1} + \dfrac{\mu_A(x_2)}{x_2} + \dots + \dfrac{\mu_A(x_n)}{x_n}$ *(dấu $+$ và gạch ngang là ký hiệu liệt kê, không phải phép cộng hay chia số học!)*.
  - Nếu $U$ liên tục: $A = \int_U \dfrac{\mu_A(x)}{x}$.

> [!important] Tính mờ (Fuzziness) $\neq$ Xác suất (Probability)
> - **Xác suất:** mô tả mức độ *không chắc chắn về việc xảy ra một sự kiện rõ ràng* (tổng xác suất trên toàn không gian mẫu phải $= 1$). Vd: "Xác suất chai nước này có độc là $0.1$".
> - **Tính mờ:** mô tả *sự không sắc nét của ranh giới khái niệm ngôn ngữ tự nhiên* (hàm thuộc của các tập mờ khác nhau tại cùng một $x$ không cần tổng bằng $1$). Vd: "Chai nước có mức thuộc tập *an toàn* là $0.9$" — ta biết chắc thành phần nhưng khái niệm "an toàn" mang tính độ lớn liên tục.

### 1.2. Các khái niệm đặc trưng của tập mờ $A$
- **Giá đỡ (Support):** $\text{Supp}(A) = \{x \in U \mid \mu_A(x) > 0\}$.
- **Nhân (Core):** $\text{Core}(A) = \{x \in U \mid \mu_A(x) = 1\}$.
- **Biên (Boundary):** $\{x \in U \mid 0 < \mu_A(x) < 1\}$.
- **Chiều cao (Height):** $\text{hgt}(A) = \sup_{x \in U} \mu_A(x)$. Nếu $\text{hgt}(A) = 1 \implies$ **Tập mờ chuẩn tắc (Normal fuzzy set)**.
- **Lát cắt mức $\alpha$ ($\alpha$-cut):** là **tập rõ** $A_\alpha = \{x \in U \mid \mu_A(x) \ge \alpha\}$ (và lát cắt chặt $A_{\alpha^+} = \{x \in U \mid \mu_A(x) > \alpha\}$).
- **Tính lồi (Convex):** với mọi $x_1, x_2 \in U$ và $\lambda \in [0, 1]$, $\mu_A(\lambda x_1 + (1-\lambda)x_2) \ge \min(\mu_A(x_1), \mu_A(x_2))$.
- **Số mờ (Fuzzy Number):** tập mờ $A$ trên $\mathbb{R}$ thỏa **chuẩn tắc**, **lồi** và hàm thuộc liên tục từng khúc (thường dùng dạng **Tam giác** hoặc **Hình thang**).

---

## 2. Các phép toán trên Tập mờ (C, T-norm, S-norm)

### 2.1. Phép toán chuẩn Zadeh
- **Phần bù (Complement):** $\mu_{\overline{A}}(x) = 1 - \mu_A(x)$
- **Giao (Intersection):** $\mu_{A \cap B}(x) = \min\big(\mu_A(x), \mu_B(x)\big)$
- **Hợp (Union):** $\mu_{A \cup B}(x) = \max\big(\mu_A(x), \mu_B(x)\big)$

*(Lưu ý: trong logic mờ, luật bài trung $A \cup \overline{A} = U$ và luật mâu thuẫn $A \cap \overline{A} = \emptyset$ **không còn đúng** tuyệt đối! Ví dụ khi $\mu_A(x) = 0.5$ thì $\mu_{A \cap \overline{A}}(x) = \min(0.5, 0.5) = 0.5 > 0$).*

### 2.2. Tổng quát hóa: Toán tử T-norm (Giao mờ) & S-norm / T-conorm (Hợp mờ)

| Loại toán tử | Tiên đề cốt lõi | Công thức phổ biến |
|---|---|---|
| **T-norm $T(a, b)$** *(Giao)* | Giao hoán, kết hợp, đơn điệu tăng, phần tử đơn vị $T(a, 1) = a$ | - **Min:** $\min(a, b)$<br>- **Tích đại số:** $a \cdot b$<br>- **Tích bị chặn (Lukasiewicz):** $\max(0, a + b - 1)$ |
| **S-norm $S(a, b)$** *(Hợp)* | Giao hoán, kết hợp, đơn điệu tăng, phần tử đơn vị $S(a, 0) = a$ | - **Max:** $\max(a, b)$<br>- **Tổng đại số:** $a + b - a \cdot b$<br>- **Tổng bị chặn (Yager $w=1$):** $\min(1, a + b)$ |

---

## 3. Quan hệ mờ & Nguyên lý mở rộng (Extension Principle)

### 3.1. Quan hệ mờ (Fuzzy Relation) & Phép hợp thành
Một quan hệ mờ $R$ trên $U \times V$ là một tập mờ xác định bởi ma trận mức độ thuộc $\mu_R(x, y) \in [0, 1]$.
Cho hai quan hệ mờ $R_1$ trên $U \times V$ và $R_2$ trên $V \times W$, phép **hợp thành (Composition)** $R_1 \circ R_2$ trên $U \times W$:
- **Hợp thành $\max\text{-}\min$ (Zadeh):**
  $$\mu_{R_1 \circ R_2}(x, z) = \max_{y \in V} \min\big(\mu_{R_1}(x, y), \mu_{R_2}(y, z)\big)$$
- **Hợp thành $\max\text{-}\cdot$ (Max–Tích đại số):**
  $$\mu_{R_1 \circ R_2}(x, z) = \max_{y \in V} \big(\mu_{R_1}(x, y) \cdot \mu_{R_2}(y, z)\big)$$
  *(Thủ thuật làm bài thi nhanh: tính giống nhân hai ma trận bình thường, chỉ thay phép cộng bằng $\max$ và phép nhân bằng $\min$ hoặc giữ nguyên $\times$!)*

### 3.2. Nguyên lý mở rộng (Extension Principle)
Cho hàm rõ $f: U \to V$ và tập mờ $A$ trên $U$. Ảnh mờ $B = f(A)$ trên $V$ có hàm thuộc:

$$
\mu_B(y) =
\begin{cases}
\sup_{x \in f^{-1}(y)} \mu_A(x) & \text{nếu } f^{-1}(y) \neq \emptyset \\
0 & \text{nếu } f^{-1}(y) = \emptyset
\end{cases}
$$

*(Nếu là hàm hai biến $z = f(x, y)$ với $A$ trên $U$, $B$ trên $V$: $\mu_{f(A,B)}(z) = \sup_{z = f(x,y)} \min(\mu_A(x), \mu_B(y))$).*

---

## 4. Biến ngôn ngữ, Kéo theo mờ & Modus Ponens tổng quát

### 4.1. Biến ngôn ngữ (Linguistic Variable) & Bộ biến đổi (Hedges)
- **Biến ngôn ngữ:** biến nhận giá trị là các từ/cụm từ ngôn ngữ tự nhiên (như *Nhiệt độ* $\in \{\text{Thấp}, \text{Trung bình}, \text{Cao}\}$) thay vì số, mỗi giá trị gắn với một tập mờ.
- **Bộ biến đổi ngôn ngữ (Hedges):**
  - *Rất (Very):* $\mu_{\text{Very } A}(x) = [\mu_A(x)]^2$ *(tập trung / concentration)*
  - *Hơi / Tương đối (More or less / Fairly):* $\mu_{\text{More or less } A}(x) = [\mu_A(x)]^{1/2}$ *(giãn / dilation)*

### 4.2. Bốn phép kéo theo mờ (Fuzzy Implication) trong ĐMT Ch 11

Xét luật mờ chuẩn: **IF $x$ is $A$ THEN $y$ is $B$** ($P(x) \Rightarrow Q(y)$), minh họa bởi quan hệ mờ $R$ trên $U \times V$:

| Tên phép kéo theo | Công thức $\mu_R(x, y)$ | Tính chất |
|---|---|---|
| **1. Dienes–Rescher** | $\max\big(1 - \mu_A(x), \; \mu_B(y)\big)$ | Toàn cục (tổng quát từ $\neg p \lor q$) |
| **2. Lukasiewicz** | $\min\big(1, \; 1 - \mu_A(x) + \mu_B(y)\big)$ | Toàn cục (tổng bị chặn với phần bù chuẩn) |
| **3. Zadeh** | $\max\Big(1 - \mu_A(x), \; \min\big(\mu_A(x), \mu_B(y)\big)\Big)$ | Toàn cục (tổng quát từ $\neg p \lor (p \land q)$) |
| **4. Mamdani** *(dùng nhiều nhất)* | $\min\big(\mu_A(x), \mu_B(y)\big)$ **hoặc** $\mu_A(x) \cdot \mu_B(y)$ | **Tính địa phương** ($R = A \times B$): khi vế điều kiện $= 0$ thì đóng góp $= 0$ $\implies$ cực kỳ thích hợp trong hệ điều khiển mờ! |

> [!example] Ví dụ đối chiếu nhanh từ SGK ĐMT (tr. 272)
> Cho $A = \frac{1}{1} + \frac{0.7}{2} + \frac{0.1}{3}$ và $B = \frac{0}{a} + \frac{0.3}{b} + \frac{1}{c} + \frac{1}{d}$.
> Với phần tử $(x=2, y=b)$ có $\mu_A(2) = 0.7$, $\mu_B(b) = 0.3$:
> - Dienes–Rescher: $\max(1 - 0.7, 0.3) = \max(0.3, 0.3) = 0.3$
> - Lukasiewicz: $\min(1, 1 - 0.7 + 0.3) = \min(1, 0.6) = 0.6$
> - Zadeh: $\max(1 - 0.7, \min(0.7, 0.3)) = \max(0.3, 0.3) = 0.3$
> - Mamdani (min): $\min(0.7, 0.3) = 0.3$

### 4.3. Luật suy diễn Modus Ponens tổng quát (GMP)
- **Luật IF–THEN mờ:** IF $x$ is $A$ THEN $y$ is $B$ (biểu diễn bởi ma trận quan hệ mờ $R$).
- **Sự kiện đầu vào:** $x$ is $A'$ (không cần khớp y hệt $A$).
- **Kết luận suy ra ($y$ is $B'$):** thực hiện hợp thành $B' = A' \circ R$:

$$
\mu_{B'}(y) = \sup_{x \in U} T\big(\mu_{A'}(x), \; \mu_R(x, y)\big)
$$

*(Thường dùng $T = \min$, tức $\mu_{B'}(y) = \max_{x \in U} \min(\mu_{A'}(x), \mu_R(x, y))$).*

---

## 5. Kiến trúc Hệ điều khiển mờ & Bộ xấp xỉ vạn năng

```mermaid
flowchart LR
    In["Đầu vào rõ x* ∈ U"] --> Fuz["1. Mờ hóa (Fuzzifier): Biến thành tập mờ A'"]
    Fuz --> Inf["2. Bộ suy diễn mờ (Inference Engine): Kết hợp Cơ sở luật mờ (Rule Base)"]
    Inf --> Def["3. Khử mờ (Defuzzifier): Tập mờ B' -> Giá trị rõ y* ∈ V"]
```

### 5.1. Quy trình 4 khối của hệ mờ nhiều đầu vào – một đầu ra ($n$-MISO)
Mỗi luật thứ $k$ ($k = 1, \dots, m$) có dạng chuẩn tắc:
$$\text{IF } (x_1 \text{ is } A_1^k) \text{ AND } \dots \text{ AND } (x_n \text{ is } A_n^k) \text{ THEN } (y \text{ is } B^k)$$

1. **Mờ hóa (Fuzzifier):** biến đổi vector đầu vào rõ $\mathbf{x}^* \in U$ thành tập mờ $A'$:
   - **Mờ hóa đơn điểm (Singleton):** $\mu_{A'}(\mathbf{u}) = 1$ nếu $\mathbf{u} = \mathbf{x}^*$, và $= 0$ nếu ngược lại (đơn giản, tính nhanh nhất).
   - **Mờ hóa Gauss / Tam giác:** dùng khi cảm biến có nhiễu đo đạc.
2. **Suy diễn mờ (Inference Engine):** hai cách tiếp cận:
   - *Suy diễn kết hợp (Composition-based):* gộp toàn bộ $m$ quan hệ $R_k$ thành một quan hệ tổng $R$ (bằng S-norm nếu dùng Mamdani, hoặc T-norm nếu dùng kéo theo toàn cục) rồi tính $B' = A' \circ R$.
   - *Suy diễn cá thể (Individual-rule-based):* tính từng $B'_k = A' \circ R_k$ cho mỗi luật trước, sau đó tổng hợp lại $B' = \bigcup_{k=1}^m B'_k$ (S-norm, thường là $\max$). *(Với Mamdani + max-min thì hai cách cho kết quả y hệt nhau!)*.
3. **Khử mờ (Defuzzifier):** biến tập mờ đầu ra $B'$ thành 1 giá trị rõ $y^* \in V$:
   - **Khử mờ lấy cực đại (Max / Mean of Maxima — MOM):** tìm $H = \{y \in V \mid \mu_{B'}(y) = \sup_{v \in V} \mu_{B'}(v)\}$; lấy điểm đầu, cuối hoặc trung điểm của $H$.
   - **Khử mờ lấy trọng tâm (Centroid / Center of Gravity — COG)** *(chính xác, liên tục nhất)*:
     $$y^* = \frac{\int_V v \, \mu_{B'}(v)\, dv}{\int_V \mu_{B'}(v)\, dv} \qquad \text{(hoặc rời rạc: } y^* = \frac{\sum_j v_j \, \mu_{B'}(v_j)}{\sum_j \mu_{B'}(v_j)} \text{)}$$

> [!important] Định lý Bộ xấp xỉ vạn năng (Universal Approximator — ĐMT tr. 284)
> Với mọi hàm liên tục $f : U \to V$ trên tập compact $U \subset \mathbb{R}^n$ và mọi $\varepsilon > 0$ tùy ý, luôn tồn tại một **hệ mờ** (hàm $F : U \to \mathbb{R}$) sao cho:
> $$\sup_{\mathbf{x} \in U} |F(\mathbf{x}) - f(\mathbf{x})| < \varepsilon$$
> *(Đây là cơ sở toán học lý giải vì sao hệ điều khiển mờ áp dụng thành công rộng rãi trong công nghiệp tương đương mạng nơ-ron!).*

---

## Liên kết & Tự kiểm tra

- Tài liệu nguồn: [[sách/tri_tue_nhan_tao_dinh_manh_tuong (3).pdf]] (Chương 11, tr. 239–284)
- Trước đó: [[Bài 7 - Tri thức không chắc chắn, Mạng Bayes và Lý thuyết quyết định]]
- Tiếp theo: [[Bài 9 - Học máy, Học sâu và Học tăng cường]]

### Câu hỏi tự kiểm tra nhanh
1. Cho $A = \frac{0.5}{1} + \frac{1.0}{2} + \frac{0.3}{3}$ và $B = \frac{0.2}{a} + \frac{0.8}{b} + \frac{1.0}{c}$. Tính ma trận quan hệ mờ $R$ theo **Mamdani (min)** và **Lukasiewicz**, sau đó suy ra $B'$ với đầu vào $A' = \frac{0.8}{1} + \frac{0.4}{2} + \frac{0}{3}$ theo công thức hợp thành $\max\text{-}\min$.
2. Nếu $B' = \frac{0.2}{1} + \frac{0.6}{2} + \frac{0.6}{3} + \frac{0.2}{4}$ trên tập rời rạc $\{1, 2, 3, 4\}$, tính giá trị khử mờ theo **Trung bình cực đại (MOM)** và **Trọng tâm (COG)**.
3. Tại sao kéo theo **Mamdani** lại được sử dụng rộng rãi hơn các phép kéo theo toàn cục trong thực tế điều khiển?
