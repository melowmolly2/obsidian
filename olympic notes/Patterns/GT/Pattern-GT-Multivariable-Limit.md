---
title: "[Pattern] Giới Hạn Hàm Nhiều Biến - Kiểm Tra Đường Tới, Tọa Độ Cực, Nguyên Lý Kẹp & Giới Hạn Lặp"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/limit
aliases:
  - "[Pattern] Giới hạn nhiều biến"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Multivariable-Limit]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
  - "[[Pattern-GT-Double-Integral-Change-Order]]"
priority: core
study_status: todo
---

# 📐 GIỚI HẠN HÀM NHIỀU BIẾN (MULTIVARIABLE LIMITS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống phương pháp giải và phân loại giới hạn của hàm số nhiều biến $f(x, y)$ khi $(x, y) \to (x_0, y_0)$: Định nghĩa giới hạn kép $\varepsilon-\delta$, Phân biệt giới hạn kép và giới hạn lặp (Iterated limits), Phương pháp kiểm tra đường cong tới (Path Test: đường thẳng $y = mx$, đường parabol $y = k x^2$, đường tổng quát $y = k x^\alpha$), Phương pháp đổi sang tọa độ cực ($x = r\cos\theta, y = r\sin\theta$) kết hợp đánh giá chặn đều theo góc $\theta$, Nguyên lý kẹp Sandwich và bất đẳng thức đại số (AM-GM, Cauchy-Schwarz), Tiêu chuẩn cân bằng số mũ đồng bậc $\frac{a}{c} + \frac{b}{d} > 1$ cho phân thức $\frac{x^a y^b}{x^c + y^d}$, và Phương pháp khai triển Maclaurin tương đương đa biến. Pattern **xuất hiện đều đặn trong các kỳ thi OLP Sinh viên toàn quốc** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 1).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Giới hạn kép (Double limit $\lim_{(x, y) \to (0, 0)} f(x, y)$), giới hạn lặp (Iterated limit $\lim_{x \to 0} \lim_{y \to 0}$), kiểm tra đường tới (Path test / Two-path test), đường thẳng chùm tia ($y = k x$), đường cong parabol bậc hai ($y = k x^2$), tọa độ cực ($x = r\cos\theta, y = r\sin\theta$), nguyên lý kẹp (Squeeze theorem), đánh giá chặn đều (Uniform bound independent of $\theta$), phân thức đồng bậc, tính liên tục tại gốc tọa độ.
- **Dạng toán OLP thường gặp**:
  - Chứng minh giới hạn **không tồn tại** bằng cách chỉ ra hai đường cong tiến về $(0, 0)$ cho hai giới hạn khác nhau (đặc biệt khi các đường thẳng $y = mx$ đều cho cùng một giá trị 0 nhưng đường parabol $y = x^2$ lại cho giá trị khác 0)
  - Chứng minh giới hạn **tồn tại và bằng $L$** bằng cách đổi biến sang tọa độ cực và chặn hàm theo biến bán kính $r \to 0^+$ độc lập với góc $\theta$
  - Khảo sát sự tồn tại và so sánh giữa giới hạn kép $\lim_{(x, y) \to (0, 0)} f(x, y)$ và hai giới hạn lặp $\lim_{x \to 0} (\lim_{y \to 0} f(x, y))$ và $\lim_{y \to 0} (\lim_{x \to 0} f(x, y))$
  - Biện luận theo các tham số số mũ $a, b, c, d > 0$ điều kiện tồn tại của $\lim_{(x, y) \to (0, 0)} \frac{x^a y^b}{x^c + y^d}$
  - Xét tính liên tục và khả vi của hàm hai biến ghép nhánh tại gốc tọa độ $(0, 0)$

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định Nghĩa Giới Hạn Kép $\varepsilon-\delta$

> [!definition] **Giới Hạn Kép Của Hàm Hai Biến**
> Cho hàm số $f: D \subset \mathbb{R}^2 \to \mathbb{R}$ và $(x_0, y_0)$ là một điểm tụ của tập xác định $D$.
> Ta nói rằng giới hạn của $f(x, y)$ khi $(x, y) \to (x_0, y_0)$ bằng $L$, ký hiệu:
> $$ \lim_{(x, y) \to (x_0, y_0)} f(x, y) = L $$
> nếu với mọi $\varepsilon > 0$, tồn tại $\delta > 0$ sao cho với mọi $(x, y) \in D$:
> $$ 0 < \sqrt{(x - x_0)^2 + (y - y_0)^2} < \delta \implies |f(x, y) - L| < \varepsilon $$

*Ý nghĩa hình học*: Điểm $(x, y)$ có thể tiến về $(x_0, y_0)$ theo **MỌI HƯỚNG VÀ MỌI ĐƯỜNG CONG TÙY Ý** trong mặt phẳng. Giới hạn trên mọi hướng đi đều phải tồn tại và bằng đúng $L$.

---

### 2.2. Phương Pháp Kiểm Tra Đường Tới (Path Test)

> [!theorem] **Tiêu Chuẩn Không Tồn Tại Giới Hạn (Two-Path Test)**
> Nếu tồn tại hai đường cong liên tục $\gamma_1(t)$ và $\gamma_2(t)$ cùng tiến về $(x_0, y_0)$ khi $t \to 0$ sao cho:
> $$ \lim_{t \to 0} f(\gamma_1(t)) \neq \lim_{t \to 0} f(\gamma_2(t)) $$
> (hoặc giới hạn dọc theo một đường cong nào đó phụ thuộc vào tham số chỉ hướng), thì **GIỚI HẠN KÉP KHÔNG TỒN TẠI**.

Các đường cong chuẩn cần kiểm tra theo thứ tự ưu tiên:
1. **Các trục tọa độ**: Trục $Ox$ ($y = 0, x \to 0$) và trục $Oy$ ($x = 0, y \to 0$).
2. **Chùm đường thẳng**: $y = k x$ (với tham số độ dốc $k \in \mathbb{R}$).
3. **Đường cong cân bằng bậc (Parabol / Lũy thừa)**:
   Nếu mẫu số có dạng $x^c + y^d$, ta chọn đường cong cân bằng số mũ $y = k x^{c/d}$ (hoặc $x = k y^{d/c}$) để hai số hạng ở mẫu có cùng bậc lũy thừa!

---

### 2.3. Phương Pháp Tọa Độ Cực & Nguyên Lý Kẹp

Khi điểm tới là gốc tọa độ $(0, 0)$, thực hiện phép đổi biến:
$$ x = r \cos\theta, \qquad y = r \sin\theta \qquad (r \ge 0, \theta \in [0, 2\pi)) $$
Khi đó $(x, y) \to (0, 0) \iff r \to 0^+$.

> [!theorem] **Định Lý Tọa Độ Cực Cho Giới Hạn**
> Cho hàm $f(x, y) = f(r\cos\theta, r\sin\theta) = g(r, \theta)$.
> 1. Nếu tồn tại hàm một biến $h(r)$ sao cho:
>    $$ |g(r, \theta) - L| \le h(r) \quad (\forall \theta \in [0, 2\pi)) \qquad \text{và} \qquad \lim_{r \to 0^+} h(r) = 0 $$
>    thì $\lim_{(x, y) \to (0, 0)} f(x, y) = L$.
> 2. Nếu khi $r \to 0^+$, biểu thức $\lim_{r \to 0^+} g(r, \theta)$ vẫn còn phụ thuộc vào góc $\theta$, thì **giới hạn kép không tồn tại**.

> [!warning] **Cạm bẫy tọa độ cực nguy hiểm**
> Không được kết luận $\lim = L$ nếu chỉ tính $\lim_{r \to 0^+} g(r, \theta) = L$ với $\theta$ cố định! Đánh giá BẮT BUỘC phải **chặn đều độc lập với $\theta$**: $\sup_{\theta \in [0, 2\pi)} |g(r, \theta) - L| \to 0$ khi $r \to 0^+$.

---

### 2.4. Tiêu Chuẩn Đồng Bậc & Bất Đẳng Thức AM-GM

Xét phân thức đại số dạng:
$$ f(x, y) = \frac{x^a y^b}{x^c + y^d} \qquad (a, b, c, d > 0, \text{ với } c, d \text{ là các số chẵn}) $$

> [!theorem] **Quy Tắc Cân Bằng Bậc Số Mũ**
> Giới hạn $\lim_{(x, y) \to (0, 0)} \frac{x^a y^b}{x^c + y^d} = 0$ khi và chỉ khi:
> $$ \frac{a}{c} + \frac{b}{d} > 1 $$
> - Nếu $\frac{a}{c} + \frac{b}{d} \le 1$: Giới hạn **không tồn tại** (chọn đường kiểm tra $y = k x^{c/d}$).
> - Nếu $\frac{a}{c} + \frac{b}{d} > 1$: Giới hạn **tồn tại và bằng $0$** (chứng minh bằng Bất đẳng thức AM-GM có trọng số).

*Ví dụ minh họa quy tắc*:
- $\frac{x^2 y}{x^4 + y^2}$: có $\frac{a}{c} + \frac{b}{d} = \frac{2}{4} + \frac{1}{2} = 1 \le 1 \implies$ **Không tồn tại**.
- $\frac{x^3 y}{x^4 + y^2}$: có $\frac{a}{c} + \frac{b}{d} = \frac{3}{4} + \frac{1}{2} = \frac{5}{4} > 1 \implies$ **Tồn tại = 0**.

---

### 2.5. Phân Biệt Giới Hạn Kép & Giới Hạn Lặp (Iterated Limits)

Cho hàm hai biến $f(x, y)$. Hai giới hạn lặp được định nghĩa là:
$$ L_1 = \lim_{x \to x_0} \left( \lim_{y \to y_0} f(x, y) \right), \qquad L_2 = \lim_{y \to y_0} \left( \lim_{x \to x_0} f(x, y) \right) $$

| Tình huống | Mối quan hệ với Giới hạn kép $L = \lim_{(x, y) \to (x_0, y_0)} f(x, y)$ |
|------------|--------------------------------------------------------------------------|
| **$L_1 \neq L_2$** | Giới hạn kép $L$ **chắc chắn không tồn tại**! |
| **$L_1 = L_2$** | **Chưa thể kết luận gì** về sự tồn tại của giới hạn kép $L$! (Cần kiểm tra thêm đường cong). |
| **$L$ tồn tại** | Nếu các giới hạn một biến bên trong tồn tại, thì bắt buộc $L_1 = L_2 = L$. |

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A["Tìm lim f x,y khi x,y -> 0,0"] --> B{"Thử các đường cơ bản: y = 0, x = 0, y = mx"}
    B -- "Cho các giá trị khác nhau" --> C["Kết luận: Không tồn tại giới hạn (Path test)"]
    B -- "Cùng cho một giá trị L: thường L = 0" --> D{"Cân bằng bậc mẫu số x^c + y^d?"}
    D -- "Bậc x và y lệch nhau: ví dụ x^4 + y^2" --> E["Thử đường cong cân bằng: y = k x^c/d"]
    E -- "Phụ thuộc tham số k" --> C
    E -- "Vẫn bằng L" --> F["Dự đoán giới hạn tồn tại và bằng L"]
    D -- "Bậc x và y đối xứng tròn: x^2 + y^2" --> G["Đổi sang Tọa độ cực: x = r cos, y = r sin"]
    G --> H["Biểu diễn |f - L| <= r^alpha * |g theta|"]
    H -- "g theta bị chặn đều bởi hằng số M" --> I["Dùng Nguyên lý kẹp: 0 <= |f - L| <= M r^alpha -> 0"]
    F --> J["Dùng Bất đẳng thức AM-GM: x^c + y^d >= 2 sqrt x^c y^d để kẹp phân thức"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Phản Ví Dụ Kinh Điển Về Đường Cong Parabol
> **Đề bài**: Xét sự tồn tại của giới hạn:
> $$ L = \lim_{(x, y) \to (0, 0)} \frac{x^2 y}{x^4 + y^2} $$
> 
> **Lời giải**:
> 1. **Kiểm tra dọc theo các đường thẳng chùm tia qua gốc tọa độ**:
>    - Cho $(x, y) \to (0, 0)$ dọc theo đường thẳng $y = m x$ ($m \in \mathbb{R}$):
>      $$ \lim_{x \to 0} \frac{x^2 (m x)}{x^4 + (m x)^2} = \lim_{x \to 0} \frac{m x^3}{x^2 (x^2 + m^2)} = \lim_{x \to 0} \frac{m x}{x^2 + m^2} $$
>    - Với $m \neq 0$: $\lim_{x \to 0} \frac{m x}{x^2 + m^2} = \frac{0}{m^2} = 0$.
>    - Với $m = 0$ (trục $Ox$): $\lim_{x \to 0} \frac{0}{x^4} = 0$.
>    - Dọc theo trục $Oy$ ($x = 0$): $\lim_{y \to 0} \frac{0}{y^2} = 0$.
>    - *Nhận xét*: Giới hạn dọc theo MỌI đường thẳng đều bằng $0$!
> 
> 2. **Kiểm tra dọc theo đường cong cân bằng bậc (Parabol)**:
>    - Nhận xét số mũ ở mẫu: $x^4$ và $y^2$. Để hai số hạng này cùng bậc, ta chọn $y = k x^2$ ($k \neq 0$).
>    - Cho $(x, y) \to (0, 0)$ dọc theo parabol $y = k x^2$:
>      $$ \lim_{x \to 0} \frac{x^2 (k x^2)}{x^4 + (k x^2)^2} = \lim_{x \to 0} \frac{k x^4}{x^4 + k^2 x^4} = \lim_{x \to 0} \frac{k}{1 + k^2} = \frac{k}{1 + k^2} $$
> 
> 3. **Phân tích kết quả**:
>    - Với $k = 1$ (parabol $y = x^2$): giới hạn bằng $\frac{1}{1 + 1} = \frac{1}{2}$.
>    - Với $k = -1$ (parabol $y = -x^2$): giới hạn bằng $\frac{-1}{1 + 1} = -\frac{1}{2}$.
>    - Với $k = 0$ (đường thẳng $y = 0$): giới hạn bằng $0$.
>    - Vì các đường cong khác nhau cho các giá trị giới hạn khác nhau ($\frac{1}{2} \neq -\frac{1}{2} \neq 0$), theo Tiêu chuẩn đường tới (Path Test):
> 
> **Kết luận**: Giới hạn kép đã cho **không tồn tại**.

---

### Ví dụ 2: Phương Pháp Tọa Độ Cực & Đánh Giá Chặn Đều
> **Đề bài**: Tính giới hạn kép:
> $$ L = \lim_{(x, y) \to (0, 0)} \frac{x^3 + y^3}{x^2 + y^2} $$
> 
> **Lời giải**:
> 1. **Nhận dạng**: Mẫu số là $x^2 + y^2$, có cấu trúc đối xứng quay hoàn hảo. Ta áp dụng phương pháp đổi sang tọa độ cực.
> 2. **Đổi sang tọa độ cực**:
>    - Đặt $x = r \cos\theta, y = r \sin\theta$ với $r > 0, \theta \in [0, 2\pi)$.
>    - Khi đó $(x, y) \to (0, 0) \iff r \to 0^+$.
> 3. **Biến đổi biểu thức hàm số**:
>    $$ f(r\cos\theta, r\sin\theta) = \frac{(r\cos\theta)^3 + (r\sin\theta)^3}{(r\cos\theta)^2 + (r\sin\theta)^2} = \frac{r^3(\cos^3\theta + \sin^3\theta)}{r^2(\cos^2\theta + \sin^2\theta)} = r (\cos^3\theta + \sin^3\theta) $$
> 4. **Đánh giá chặn đều độc lập với góc $\theta$**:
>    - Sử dụng bất đẳng thức tam giác:
>      $$ |\cos^3\theta + \sin^3\theta| \le |\cos\theta|^3 + |\sin\theta|^3 \le 1^3 + 1^3 = 2 \quad (\forall \theta \in [0, 2\pi)) $$
>    - Do đó:
>      $$ 0 \le |f(x, y) - 0| = |r (\cos^3\theta + \sin^3\theta)| \le 2r = 2 \sqrt{x^2 + y^2} $$
> 5. **Áp dụng Nguyên lý kẹp Sandwich**:
>    - Khi $(x, y) \to (0, 0)$, ta có $r = \sqrt{x^2 + y^2} \to 0$, kéo theo $2r \to 0$.
>    - Theo Nguyên lý kẹp, ta được:
>      $$ \lim_{(x, y) \to (0, 0)} |f(x, y) - 0| = 0 \iff \lim_{(x, y) \to (0, 0)} \frac{x^3 + y^3}{x^2 + y^2} = 0 $$
> 
> **Kết luận**: $L = 0$.

---

### Ví dụ 3: Ứng Dụng Bất Đẳng Thức AM-GM Cân Bằng Số Mũ
> **Đề bài**: Tính giới hạn:
> $$ L = \lim_{(x, y) \to (0, 0)} \frac{x^3 y}{x^4 + y^2} $$
> 
> **Lời giải**:
> 1. **Kiểm tra tiêu chuẩn số mũ**:
>    - Biểu thức có $a = 3, b = 1, c = 4, d = 2$.
>    - Tổng nghịch đảo: $\frac{a}{c} + \frac{b}{d} = \frac{3}{4} + \frac{1}{2} = \frac{5}{4} > 1$.
>    - Tiêu chuẩn cho thấy giới hạn tồn tại và bằng $0$.
> 2. **Đánh giá bằng Bất đẳng thức Cauchy (AM-GM)**:
>    - Áp dụng AM-GM cho hai số không âm ở mẫu:
>      $$ x^4 + y^2 \ge 2 \sqrt{x^4 \cdot y^2} = 2 x^2 |y| $$
>    - Nghịch đảo hai vế:
>      $$ \frac{1}{x^4 + y^2} \le \frac{1}{2 x^2 |y|} \quad (\text{với mọi } (x, y) \neq (0, 0), x, y \neq 0) $$
> 3. **Kẹp giá trị tuyệt đối của hàm số**:
>    $$ 0 \le \left| \frac{x^3 y}{x^4 + y^2} \right| = \frac{|x|^3 |y|}{x^4 + y^2} \le \frac{|x|^3 |y|}{2 x^2 |y|} = \frac{1}{2} |x| $$
> 4. **Qua giới hạn**:
>    - Khi $(x, y) \to (0, 0)$, ta có $|x| \to 0$, do đó $\frac{1}{2}|x| \to 0$.
>    - Theo Nguyên lý kẹp:
>      $$ \lim_{(x, y) \to (0, 0)} \left| \frac{x^3 y}{x^4 + y^2} \right| = 0 \implies \lim_{(x, y) \to (0, 0)} \frac{x^3 y}{x^4 + y^2} = 0 $$
> 
> **Kết luận**: $L = 0$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Giới Hạn Nhiều Biến**
> - ❌ **Chỉ thử đường thẳng $y = mx$ rồi vội kết luận giới hạn tồn tại**:
>   Đây là sai lầm chết người! Giới hạn trên mọi đường thẳng bằng nhau KHÔNG HỀ chứng minh giới hạn kép tồn tại. Bắt buộc phải thử đường parabol $y = k x^2$ hoặc dùng $\varepsilon-\delta$ / tọa độ cực / kẹp AM-GM!
> - ❌ **Dùng tọa độ cực nhưng không chặn đều theo góc $\theta$**:
>   Ví dụ với $f(x, y) = \frac{x^2 y}{x^4 + y^2} = \frac{r \cos^2\theta \sin\theta}{r^2 \cos^4\theta + \sin^2\theta}$. Nếu cố định $\theta \neq 0, \pi$ rồi cho $r \to 0$, ta được giới hạn 0. Nhưng hàm số này không hội tụ đều theo $\theta$ vì khi $\sin\theta \sim r$, mẫu số tỉ lệ với $r^2$!
> - ❌ **Đánh đồng hai giới hạn lặp với giới hạn kép**:
>   Dù $\lim_{x \to 0}\lim_{y \to 0} f(x, y) = \lim_{y \to 0}\lim_{x \to 0} f(x, y) = 0$, giới hạn kép $\lim_{(x, y) \to (0, 0)} f(x, y)$ vẫn có thể không tồn tại!
> - ❌ **Áp dụng L'Hôpital bừa bãi cho hàm nhiều biến**:
>   Quy tắc L'Hôpital KHÔNG ÁP DỤNG TRỰC TIẾP cho hàm hai biến! Muốn dùng L'Hôpital phải đưa về hàm một biến dọc theo một đường cong cụ thể.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số $f: \mathbb{R}^2 \to \mathbb{R}$ xác định bởi:
> $$ f(x, y) = \begin{cases} \frac{x y^2}{x^2 + y^4} & \text{khi } (x, y) \neq (0, 0) \\ 0 & \text{khi } (x, y) = (0, 0) \end{cases} $$
> 1. Khảo sát sự tồn tại của giới hạn $\lim_{(x, y) \to (0, 0)} f(x, y)$.
> 2. Hàm số $f(x, y)$ có liên tục tại điểm $(0, 0)$ hay không?
> 
> **Lời giải**:
> 1. **Khảo sát giới hạn dọc theo các đường cong tới**:
>    - Xét đường cong tiến về $(0, 0)$ có phương trình $x = k y^2$ (parabol nằm ngang) với $k \in \mathbb{R}$:
>      - Khi $y \to 0$, điểm $(x, y) = (k y^2, y) \to (0, 0)$.
>      - Thay vào biểu thức hàm số:
>        $$ f(k y^2, y) = \frac{(k y^2) y^2}{(k y^2)^2 + y^4} = \frac{k y^4}{k^2 y^4 + y^4} = \frac{k y^4}{(k^2 + 1) y^4} = \frac{k}{k^2 + 1} $$
>      - Giới hạn dọc theo đường cong này khi $y \to 0$ là:
>        $$ \lim_{y \to 0} f(k y^2, y) = \frac{k}{k^2 + 1} $$
> 
> 2. **So sánh giới hạn trên các đường cong khác nhau**:
>    - Chọn $k = 1$ (parabol $x = y^2$):
>      $$ \lim_{y \to 0} f(y^2, y) = \frac{1}{1^2 + 1} = \frac{1}{2} $$
>    - Chọn $k = 0$ (trục tung $x = 0$):
>      $$ \lim_{y \to 0} f(0, y) = \frac{0}{0^2 + 1} = 0 $$
>    - Vì $\frac{1}{2} \neq 0$, giới hạn phụ thuộc vào hướng của đường cong tiến về gốc tọa độ.
>    - Theo Tiêu chuẩn đường tới (Path Test), giới hạn kép $\lim_{(x, y) \to (0, 0)} f(x, y)$ **không tồn tại**.
> 
> 3. **Xét tính liên tục tại gốc tọa độ**:
>    - Theo định nghĩa, hàm số $f(x, y)$ liên tục tại $(0, 0)$ khi và chỉ khi:
>      $$ \lim_{(x, y) \to (0, 0)} f(x, y) = f(0, 0) = 0 $$
>    - Vì giới hạn kép $\lim_{(x, y) \to (0, 0)} f(x, y)$ không tồn tại, hàm số $f(x, y)$ **gián đoạn (không liên tục)** tại $(0, 0)$.
> 
> **Kết luận**: Giới hạn kép không tồn tại và hàm số gián đoạn tại gốc tọa độ $(0, 0)$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Multivariable-Limit]]
- **Chuyên đề Khai triển Taylor**: [[Pattern-GT-Taylor-Remainder]]
- **Chuyên đề Tích phân Kép**: [[Pattern-GT-Double-Integral-Change-Order]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
