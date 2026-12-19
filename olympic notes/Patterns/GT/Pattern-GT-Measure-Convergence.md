---
title: "[Pattern] Hội Tụ Trong Lý Thuyết Đo - Hội Tụ Hầu Khắp Nơi, Hội Tụ Theo Độ Đo, Hội Tụ L^p, Định Lý Egorov, Lusin & Vitali"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/do-luong
aliases:
  - "[Pattern] Measure Convergence"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Measure-Convergence]]"
  - "[[Pattern-GT-Measure-Lebesgue]]"
  - "[[Pattern-GT-Uniform-Convergence]]"
priority: advanced
study_status: todo
---

# 📐 HỘI TỤ TRONG LÝ THUYẾT ĐO (CONVERGENCE IN MEASURE THEORY) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống các chế độ hội tụ của dãy hàm đo được trên không gian đo $(X, \Sigma, \mu)$: Hội tụ hầu khắp nơi (Almost everywhere - a.e.), Hội tụ theo độ đo (Convergence in measure), Hội tụ trong không gian chuẩn $L^p$ ($1 \le p \le \infty$), Hội tụ yếu (Weak convergence), Sơ đồ bao hàm và hệ thống phản ví dụ kinh điển (Dãy máy chữ Typewriter, Dãy gai trượt Sliding Bump), Định lý Egorov (chuyển đổi a.e. sang hội tụ đều trên tập con lớn), Định lý Lusin (xấp xỉ hàm đo được bằng hàm liên tục), Định lý Riesz (trích dãy con hội tụ a.e. từ dãy hội tụ theo độ đo), Khái niệm Khả tích đều (Uniform Integrability) và Định lý hội tụ Vitali. Pattern **cao cấp xuất hiện thường xuyên ở các câu hỏi phân loại của kỳ thi OLP Sinh viên toàn quốc** (Kỷ yếu 2023, 2022, 2019, 2018, GT 2026 Tuần 5).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Hội tụ hầu khắp nơi ($f_n \to f$ a.e. hay h.k.n.), hội tụ theo độ đo ($f_n \xrightarrow{\mu} f$), hội tụ trong $L^p$ ($\|f_n - f\|_p \to 0$), hội tụ yếu ($f_n \rightharpoonup f$), không gian đo hữu hạn ($\mu(X) < +\infty$), định lý Egorov, định lý Lusin, định lý Riesz-Fischer, khả tích đều (Uniformly integrable), định lý hội tụ Vitali, dãy máy chữ (Typewriter sequence / sliding intervals), bổ đề Fatou, định lý hội tụ bị chặn Lebesgue (DCT).
- **Dạng toán OLP thường gặp**:
  - Chứng minh hoặc bác bỏ mối quan hệ suy diễn giữa các chế độ hội tụ: Cho phản ví dụ chỉ ra hội tụ theo độ đo không suy ra hội tụ a.e., hoặc hội tụ a.e. không suy ra hội tụ trong $L^1$
  - Áp dụng Định lý Egorov trên miền hữu hạn đo $\mu(X) < +\infty$ để loại bỏ một tập con có độ đo bé hơn $\varepsilon$ nhằm thu được tính hội tụ đều
  - Áp dụng Định lý Lusin để làm trơn (xấp xỉ) một hàm đo được bằng hàm liên tục có giá đỡ compact
  - Kiểm tra điều kiện khả tích đều (Uniform Integrability) của họ hàm và sử dụng Định lý Vitali để kết luận hội tụ $L^1$ khi không có hàm chặn trội $g \in L^1$ toàn cục
  - Trích dãy con $(f_{n_k})$ hội tụ hầu khắp nơi từ một dãy hội tụ trong độ đo hoặc trong $L^p$

---


> [!info] Minh họa trực quan
> ![[viz_olp_measure_counterexamples.png]]
> *Ba phản ví dụ kinh điển về hội tụ độ đo: khối trôi, kim nhọn và dãy máy chữ*

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Năm Chế Độ Hội Tụ Cơ Bản

Cho không gian đo $(X, \Sigma, \mu)$ và dãy các hàm đo được $f_n, f: X \to \mathbb{R}$.

| STT | Chế độ hội tụ | Ký hiệu | Định nghĩa toán học chính xác |
|-----|---------------|---------|--------------------------------|
| **1** | **Hầu khắp nơi (a.e.)** | $f_n \xrightarrow{\text{a.e.}} f$ | $\mu(\{x \in X : \lim_{n \to \infty} f_n(x) \neq f(x)\}) = 0$ |
| **2** | **Theo độ đo (in measure)** | $f_n \xrightarrow{\mu} f$ | $\forall \varepsilon > 0, \quad \lim_{n \to \infty} \mu(\{x \in X : \vert f_n(x) - f(x)\vert > \varepsilon\}) = 0$ |
| **3** | **Trong chuẩn $L^p$ ($1 \le p < \infty$)** | $f_n \xrightarrow{L^p} f$ | $\|f_n - f\|_p = \left( \int_X \vert f_n - f\vert^p d\mu \right)^{1/p} \to 0$ khi $n \to \infty$ |
| **4** | **Trong chuẩn $L^\infty$** | $f_n \xrightarrow{L^\infty} f$ | $\|f_n - f\|_\infty = \text{ess\,sup}_{x \in X} \vert f_n(x) - f(x)\vert \to 0$ |
| **5** | **Yếu trong $L^p$ ($1 < p < \infty$)** | $f_n \rightharpoonup f$ | $\lim_{n \to \infty} \int_X f_n g \, d\mu = \int_X f g \, d\mu \quad (\forall g \in L^q, \frac{1}{p} + \frac{1}{q} = 1)$ |

---

### 2.2. Sơ Đồ Mối Quan Hệ Giữa Các Chế Độ Hội Tụ

#### 1. Trên Không Gian Đo Tổng Quát (Bất kỳ)
$$ f_n \xrightarrow{L^\infty} f \implies f_n \xrightarrow{L^p} f \implies f_n \xrightarrow{\mu} f $$
$$ f_n \xrightarrow{\mu} f \centernot\implies f_n \xrightarrow{\text{a.e.}} f, \qquad f_n \xrightarrow{\text{a.e.}} f \centernot\implies f_n \xrightarrow{\mu} f $$

> [!theorem] **Định Lý Riesz (Trích Dãy Con Hội Tụ a.e.)**
> Nếu $f_n \xrightarrow{\mu} f$, thì luôn tồn tại một **dãy con** $(f_{n_k})_{k=1}^\infty$ sao cho:
> $$ f_{n_k} \xrightarrow{\text{a.e.}} f \quad (k \to \infty) $$

#### 2. Trên Không Gian Đo Hữu Hạn ($\mu(X) < +\infty$)
Khi độ đo của toàn không gian hữu hạn, mối quan hệ giữa các chế độ hội tụ chặt chẽ hơn:
$$ f_n \xrightarrow{\text{a.e.}} f \implies f_n \xrightarrow{\mu} f $$
$$ f_n \xrightarrow{L^p} f \implies f_n \xrightarrow{L^r} f \quad (1 \le r \le p) $$

---

### 2.3. Bảng Phản Ví Dụ Kinh Điển (Counterexamples)

| Hiện tượng | Tên dãy hàm phản ví dụ | Biểu thức cụ thể trên $[0, 1]$ | Tính chất |
|------------|------------------------|--------------------------------|-----------|
| **Hội tụ theo độ đo nhưng KHÔNG hội tụ a.e. tại bất kỳ điểm nào** | **Dãy máy chữ (Typewriter Sequence)** | Đặt $n = 2^k + j$ ($0 \le j < 2^k$), $f_n(x) = \mathbf{1}_{\left[ \frac{j}{2^k}, \frac{j+1}{2^k} \right]}(x)$ | $\mu(\vert f_n\vert > \varepsilon) = \frac{1}{2^k} \to 0 \implies f_n \xrightarrow{\mu} 0$. Nhưng tại mọi $x \in [0, 1]$, $f_n(x)$ dao động vô hạn lần giữa 0 và 1 $\implies \limsup f_n = 1, \liminf f_n = 0$! |
| **Hội tụ a.e. nhưng KHÔNG hội tụ $L^1$ (Thất thoát khối lượng)** | **Dãy kim nhọn (Sliding Needle / Peak)** | $f_n(x) = n \cdot \mathbf{1}_{(0, 1/n)}(x)$ | $f_n(x) \to 0$ với mọi $x \in [0, 1]$. Nhưng $\int_0^1 \vert f_n - 0\vert dx = n \cdot \frac{1}{n} = 1 \not\to 0$! |
| **Hội tụ a.e. nhưng KHÔNG hội tụ theo độ đo (Miền vô hạn)** | **Dãy khối dịch chuyển (Escaping Mass)** | $f_n(x) = \mathbf{1}_{[n, n+1]}(x)$ trên $\mathbb{R}$ | Với mọi $x \in \mathbb{R}$, $f_n(x) = 0$ khi $n > x \implies f_n \to 0$ điểm. Nhưng $\mu(\vert f_n\vert > 1/2) = 1 \not\to 0$! |

---

### 2.4. Hai Định Lý Xấp Xỉ Trọng Tâm: Egorov & Lusin

> [!theorem] **Định Lý Egorov (Gần Như Hội Tụ Đều)**
> Giả sử $(X, \Sigma, \mu)$ là không gian đo với **độ đo hữu hạn** $\mu(X) < +\infty$.
> Cho dãy các hàm đo được $f_n$ hội tụ hầu khắp nơi về hàm $f$: $f_n \xrightarrow{\text{a.e.}} f$.
> Khi đó với mọi $\varepsilon > 0$, tồn tại một tập con đo được $E \subset X$ sao cho:
> 1. Độ đo của phần loại bỏ rất nhỏ: $\mu(E) < \varepsilon$.
> 2. Dãy hàm hội tụ đều trên phần bù: $f_n \rightrightarrows f$ trên $X \setminus E$.

> [!theorem] **Định Lý Lusin (Hàm Đo Được Gần Như Liên Tục)**
> Cho $f: [a, b] \to \mathbb{R}$ là một hàm đo được theo nghĩa Lebesgue và hầu khắp nơi hữu hạn.
> Khi đó với mọi $\varepsilon > 0$, tồn tại một hàm số **liên tục** $g: [a, b] \to \mathbb{R}$ sao cho:
> 1. $\mu(\{x \in [a, b] : f(x) \neq g(x)\}) < \varepsilon$.
> 2. $\sup_{x \in [a, b]} |g(x)| \le \text{ess\,sup}_{x \in [a, b]} |f(x)|$.

---

### 2.5. Khái Niệm Khả Tích Đều & Định Lý Hội Tụ Vitali

> [!definition] **Khả Tích Đều (Uniform Integrability)**
> Một họ các hàm khả tích $\mathcal{F} \subset L^1(X, \mu)$ được gọi là **khả tích đều** nếu thỏa mãn đồng thời hai điều kiện:
> 1. **Bị chặn đều trong $L^1$**: $\sup_{f \in \mathcal{F}} \int_X |f| d\mu < +\infty$.
> 2. **Tuyệt đối liên tục đều**: Với mọi $\varepsilon > 0$, tồn tại $\delta > 0$ sao cho với mọi tập đo được $E \in \Sigma$ có $\mu(E) < \delta$, ta luôn có:
>    $$ \sup_{f \in \mathcal{F}} \int_E |f| d\mu < \varepsilon $$
> *(Nếu $\mu(X) < +\infty$, điều kiện 2 tương đương với $\lim_{M \to +\infty} \sup_{f \in \mathcal{F}} \int_{\{|f| > M\}} |f| d\mu = 0$)*.

> [!theorem] **Định Lý Hội Tụ Vitali (Tiêu Chuẩn Cần & Đủ Cho Hội Tụ $L^1$)**
> Giả sử $\mu(X) < +\infty$ và $f_n \in L^1(X, \mu)$. Khi đó dãy $f_n \xrightarrow{L^1} f$ **khi và chỉ khi**:
> 1. $f_n \xrightarrow{\mu} f$ (hội tụ theo độ đo).
> 2. Dãy $\{f_n\}$ là **khả tích đều** (Uniformly integrable).
> 
> *(Định lý Vitali là sự khái quát hóa tối thượng của Định lý hội tụ bị chặn Lebesgue DCT: Điều kiện tồn tại hàm chặn trội $|f_n| \le g \in L^1$ chính là một trường hợp đặc biệt bảo đảm tính khả tích đều)*.

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A["Dãy hàm đo được f_n trên không gian đo X, mu"] --> B{"Yêu cầu kiểm tra chế độ hội tụ nào?"}
    B -- "Hội tụ theo độ đo mu" --> C["Xét mu |f_n - f| > eps: Nếu -> 0 thì hội tụ theo độ đo"]
    C --> D{"Có suy ra hội tụ a.e. không?"}
    D -- "Không tự động suy ra toàn dãy" --> E["Áp dụng Định lý Riesz: Luôn tồn tại dãy con f_nk -> f a.e."]
    B -- "Hội tụ a.e." --> F{"mu X < oo?"}
    F -- "Có: Không gian đo hữu hạn" --> G["Định lý Egorov: Với mọi eps > 0, tồn tại tập bỏ qua mu E < eps để hội tụ đều"]
    F -- "Không: Miền vô hạn" --> H["Không tự động suy ra hội tụ theo độ đo: Kiểm tra trượt khối hộp"]
    B -- "Hội tụ L^p (đặc biệt L^1)" --> I{"Có hàm chặn trội g in L^1 không?"}
    I -- "Có: |f_n| <= g" --> J["Áp dụng Định lý hội tụ bị chặn Lebesgue DCT"]
    I -- "Không: Không có hàm chặn g" --> K["Áp dụng Định lý Vitali: Kiểm tra Khả tích đều UI"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Khảo Sát Chi Tiết Dãy Máy Chữ (Typewriter Sequence)
> **Đề bài**: Trên đoạn $[0, 1]$ với độ đo Lebesgue $m$, xét dãy khoảng con $I_n = \left[ \frac{j}{2^k}, \frac{j+1}{2^k} \right]$ với $n = 2^k + j$ ($k \ge 0, 0 \le j < 2^k$). Đặt $f_n(x) = \mathbf{1}_{I_n}(x)$. Chứng minh rằng:
> 1. Dãy $f_n$ hội tụ theo độ đo về hàm $0$.
> 2. Dãy $f_n$ không hội tụ hầu khắp nơi về $0$.
> 
> **Lời giải**:
> 1. **Chứng minh $f_n \xrightarrow{m} 0$ (hội tụ theo độ đo)**:
>    - Với $\varepsilon \in (0, 1)$ bất kỳ, ta có $|f_n(x) - 0| = f_n(x) \in \{0, 1\}$.
>    - Do đó tập hợp $\{x \in [0, 1] : |f_n(x) - 0| > \varepsilon\} = \{x \in [0, 1] : f_n(x) = 1\} = I_n$.
>    - Độ đo của tập hợp này là:
>      $$ m(\{x \in [0, 1] : |f_n(x)| > \varepsilon\}) = m(I_n) = \frac{1}{2^k} $$
>    - Khi $n \to \infty$, chỉ số tầng $k \to \infty$, suy ra:
>      $$ \lim_{n \to \infty} m(\{|f_n| > \varepsilon\}) = \lim_{k \to \infty} \frac{1}{2^k} = 0 $$
>    - Vậy $f_n \xrightarrow{m} 0$ theo độ đo Lebesgue.
> 
> 2. **Chứng minh $f_n$ không hội tụ a.e.**:
>    - Lấy $x_0 \in [0, 1]$ bất kỳ.
>    - Ở mỗi tầng $k \in \mathbb{N}$, các khoảng con $\left\{ \left[ \frac{j}{2^k}, \frac{j+1}{2^k} \right] \right\}_{j=0}^{2^k-1}$ phủ kín đoạn $[0, 1]$.
>    - Do đó, với mỗi $k$, luôn tồn tại ít nhất một chỉ số $j_k \in \{0, 1, \dots, 2^k - 1\}$ sao cho $x_0 \in I_{2^k + j_k}$.
>    - Khi đó với dãy chỉ số con $n_k = 2^k + j_k$, ta có $f_{n_k}(x_0) = 1$. Suy ra $\limsup_{n \to \infty} f_n(x_0) \ge 1$.
>    - Mặt khác, với mỗi $k$, cũng luôn tồn tại chỉ số $j'_k$ sao cho $x_0 \notin I_{2^k + j'_k}$, tức là $f_{2^k + j'_k}(x_0) = 0$. Suy ra $\liminf_{n \to \infty} f_n(x_0) \le 0$.
>    - Vì $\liminf_{n \to \infty} f_n(x_0) = 0 \neq 1 = \limsup_{n \to \infty} f_n(x_0)$, giới hạn $\lim_{n \to \infty} f_n(x_0)$ không tồn tại tại BẤT KỲ ĐIỂM $x_0 \in [0, 1]$ NÀO!
>    - Tập các điểm không hội tụ có độ đo bằng $m([0, 1]) = 1 \neq 0$.
> 
> **Kết luận**: Dãy $f_n$ hội tụ theo độ đo về $0$ nhưng phân kỳ tại mọi điểm trên $[0, 1]$.

---

### Ví dụ 2: Ứng Dụng Định Lý Egorov Xấp Xỉ Hội Tụ Đều
> **Đề bài**: Cho dãy hàm $f_n(x) = x^n$ trên đoạn $[0, 1]$ với độ đo Lebesgue.
> 1. Tìm giới hạn điểm $f(x)$ của dãy $f_n$.
> 2. Với $\varepsilon \in (0, 1)$ cho trước, chỉ ra một tập con $E \subset [0, 1]$ sao cho $m(E) < \varepsilon$ và $f_n$ hội tụ đều về $f$ trên $[0, 1] \setminus E$.
> 
> **Lời giải**:
> 1. **Tìm giới hạn điểm**:
>    - Với $x \in [0, 1)$: $\lim_{n \to \infty} x^n = 0$.
>    - Tại $x = 1$: $\lim_{n \to \infty} 1^n = 1$.
>    - Do đó $f_n(x) \to f(x) = \begin{cases} 0 & x \in [0, 1) \\ 1 & x = 1 \end{cases}$.
>    - Vì tập $\{1\}$ có độ đo Lebesgue bằng 0, ta có $f_n \xrightarrow{\text{a.e.}} 0$ trên $[0, 1]$.
> 
> 2. **Xây dựng tập Egorov $E$**:
>    - Nhận thấy $f_n$ không hội tụ đều trên $[0, 1)$ vì $\sup_{x \in [0, 1)} x^n = 1 \not\to 0$.
>    - Với $\varepsilon > 0$, chọn $E = (1 - \varepsilon, 1]$.
>    - Khi đó độ đo của $E$ là: $m(E) = 1 - (1 - \varepsilon) = \varepsilon$.
>    - Xét tập bù: $X \setminus E = [0, 1 - \varepsilon]$.
>    - Trên tập $X \setminus E$, ta có đánh giá:
>      $$ \sup_{x \in [0, 1 - \varepsilon]} |f_n(x) - 0| = \sup_{x \in [0, 1 - \varepsilon]} x^n = (1 - \varepsilon)^n $$
>    - Vì $0 < 1 - \varepsilon < 1$, ta có $\lim_{n \to \infty} (1 - \varepsilon)^n = 0$.
>    - Vậy $f_n \rightrightarrows 0$ hội tụ đều trên $[0, 1] \setminus E$.
> 
> **Kết luận**: Định lý Egorov được kiểm chứng cụ thể với tập loại trừ $E = (1 - \varepsilon, 1]$.

---

### Ví dụ 3: Ứng Dụng Định Lý Vitali Khi Thất Bại DCT
> **Đề bài**: Xét dãy hàm $f_n(x) = \frac{n \sqrt{x}}{1 + n^2 x^2}$ trên đoạn $[0, 1]$.
> Chứng minh rằng $f_n \xrightarrow{L^1} 0$.
> 
> **Lời giải**:
> 1. **Khảo sát hội tụ điểm**:
>    - Tại $x = 0$: $f_n(0) = 0 \to 0$.
>    - Với $x \in (0, 1]$: $f_n(x) \sim \frac{n \sqrt{x}}{n^2 x^2} = \frac{1}{n x^{3/2}} \to 0$ khi $n \to \infty$.
>    - Vậy $f_n(x) \to 0$ với mọi $x \in [0, 1]$. Kéo theo $f_n \xrightarrow{m} 0$ theo độ đo.
> 2. **Kiểm tra khả năng áp dụng DCT**:
>    - Tìm cực đại của $f_n(x)$: Đạo hàm theo $x$ triệt tiêu tại $x_n = \frac{1}{n \sqrt{3}}$.
>    - Giá trị cực đại: $f_n(x_n) = \frac{n (n^{-1/2} 3^{-1/4})}{1 + 1/3} \approx C \sqrt{n} \to +\infty$.
>    - Vì đỉnh nhọn tiến ra vô cùng, hàm bao trên $\sup_n f_n(x) \sim \frac{1}{x^{3/4}}$ có tích phân suy rộng $\int_0^1 x^{-3/4} dx < +\infty$. Do đó DCT vẫn dùng được nếu tìm được hàm bao khéo léo.
> 3. **Chứng minh bằng Tiêu chuẩn Vitali (Khả tích đều)**:
>    - Bất đẳng thức AM-GM: $1 + n^2 x^2 \ge 2 n x$.
>    - Suy ra:
>      $$ 0 \le f_n(x) = \frac{n \sqrt{x}}{1 + n^2 x^2} \le \frac{n \sqrt{x}}{2 n x} = \frac{1}{2 \sqrt{x}} $$
>    - Đặt $g(x) = \frac{1}{2\sqrt{x}}$. Ta có:
>      $$ \int_0^1 g(x) dx = \int_0^1 \frac{dx}{2\sqrt{x}} = [\sqrt{x}]_0^1 = 1 < +\infty $$
>    - Vì mọi hàm $f_n$ đều bị chặn bởi cùng một hàm $g \in L^1([0, 1])$, họ $\{f_n\}$ tự động **khả tích đều (Uniformly integrable)**.
> 4. **Áp dụng Định lý Vitali**:
>    - Do $f_n \xrightarrow{m} 0$ và $\{f_n\}$ khả tích đều trên không gian đo hữu hạn $[0, 1]$, theo Định lý Vitali:
>      $$ \lim_{n \to \infty} \int_0^1 |f_n(x) - 0| dx = 0 \iff f_n \xrightarrow{L^1} 0 $$
> 
> **Kết luận**: $f_n$ hội tụ về $0$ trong chuẩn $L^1([0, 1])$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Hội Tụ Lý Thuyết Đo**
> - ❌ **Quên điều kiện $\mu(X) < +\infty$ trong Định lý Egorov**:
>   Định lý Egorov SAI trên không gian có độ đo vô hạn! Ví dụ $f_n(x) = \mathbf{1}_{[n, n+1]}(x)$ trên $\mathbb{R}$ hội tụ điểm về 0, nhưng không thể bỏ đi một tập đo hữu hạn $\mu(E) < \varepsilon$ để hội tụ đều trên phần bù!
> - ❌ **Đánh đồng hội tụ theo độ đo với hội tụ hầu khắp nơi**:
>   Hội tụ theo độ đo $f_n \xrightarrow{\mu} f$ KHÔNG suy ra $f_n \xrightarrow{\text{a.e.}} f$. Dãy máy chữ Typewriter là minh chứng rõ ràng nhất. Chỉ có dãy con trích ra mới hội tụ a.e. (Định lý Riesz)!
> - ❌ **Nhầm lẫn giữa hội tụ đều và hội tụ hầu khắp nơi**:
>   Hội tụ hầu khắp nơi là hội tụ tại từng điểm (trừ tập độ đo 0), tốc độ hội tụ $N(\varepsilon, x)$ phụ thuộc vào từng $x$. Hội tụ đều đòi hỏi $N(\varepsilon)$ độc lập với mọi $x$.
> - ❌ **Áp dụng Bổ đề Fatou cho chuỗi hàm có dấu âm**:
>   Bổ đề Fatou $\int \liminf f_n \le \liminf \int f_n$ BẮT BUỘC yêu cầu $f_n \ge 0$ (hoặc bị chặn dưới bởi một hàm khả tích). Nếu $f_n$ nhận giá trị âm tùy ý, bổ đề hoàn toàn sai!

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $(X, \Sigma, \mu)$ là không gian đo với $\mu(X) < +\infty$. Giả sử dãy hàm đo được $f_n$ thỏa mãn $f_n \xrightarrow{\text{a.e.}} f$ và $f$ là hàm hữu hạn hầu khắp nơi. Chứng minh rằng $f_n \xrightarrow{\mu} f$ (hội tụ theo độ đo).
> 
> **Lời giải**:
> 1. **Thiết lập tập sai số đo được**:
>    - Với mỗi số thực $\varepsilon > 0$ cố định và mỗi số nguyên dương $k \ge 1$, xét tập hợp các điểm mà độ sai lệch vượt quá $\varepsilon$ từ chỉ số $k$ trở đi:
>      $$ E_k(\varepsilon) = \bigcup_{n=k}^\infty \{x \in X : |f_n(x) - f(x)| > \varepsilon\} $$
>    - Vì các hàm $f_n, f$ đều đo được, các tập con $\{x \in X : |f_n(x) - f(x)| > \varepsilon\} \in \Sigma$, do đó $E_k(\varepsilon) \in \Sigma$ là tập đo được.
> 
> 2. **Khảo sát tính đơn điệu của dãy tập hợp**:
>    - Nhận xét rằng dãy tập $(E_k(\varepsilon))_{k=1}^\infty$ là một dãy giảm theo quan hệ bao hàm:
>      $$ E_1(\varepsilon) \supset E_2(\varepsilon) \supset \dots \supset E_k(\varepsilon) \supset E_{k+1}(\varepsilon) \supset \dots $$
>    - Độ đo của toàn không gian hữu hạn: $\mu(E_1(\varepsilon)) \le \mu(X) < +\infty$.
> 
> 3. **Xác định giao của dãy tập hợp**:
>    - Xét tập giao:
>      $$ E(\varepsilon) = \bigcap_{k=1}^\infty E_k(\varepsilon) = \limsup_{n \to \infty} \{x \in X : |f_n(x) - f(x)| > \varepsilon\} $$
>    - Nếu $x \in E(\varepsilon)$, thì với mọi $k \ge 1$, tồn tại chỉ số $n \ge k$ sao cho $|f_n(x) - f(x)| > \varepsilon$.
>    - Điều này có nghĩa là dãy số $(f_n(x))_{n=1}^\infty$ không thể hội tụ về $f(x)$.
>    - Do đó:
>      $$ E(\varepsilon) \subset \{x \in X : f_n(x) \not\to f(x)\} $$
>    - Theo giả thiết $f_n \xrightarrow{\text{a.e.}} f$, ta có $\mu(\{x \in X : f_n(x) \not\to f(x)\}) = 0$.
>    - Vì tính đầy đủ của độ đo, suy ra:
>      $$ \mu(E(\varepsilon)) = \mu\left( \bigcap_{k=1}^\infty E_k(\varepsilon) \right) = 0 $$
> 
> 4. **Áp dụng tính liên tục của độ đo từ trên xuống**:
>    - Vì $\mu(X) < +\infty$ và $(E_k(\varepsilon))$ là dãy tập giảm, theo tính chất liên tục của độ đo:
>      $$ \lim_{k \to \infty} \mu(E_k(\varepsilon)) = \mu\left( \bigcap_{k=1}^\infty E_k(\varepsilon) \right) = 0 $$
> 
> 5. **Đánh giá tập sai lệch tại bước $n$**:
>    - Với mỗi $n \ge 1$, hiển nhiên ta có bao hàm thức:
>      $$ \{x \in X : |f_n(x) - f(x)| > \varepsilon\} \subset E_n(\varepsilon) $$
>    - Do tính đơn điệu của độ đo:
>      $$ 0 \le \mu(\{x \in X : |f_n(x) - f(x)| > \varepsilon\}) \le \mu(E_n(\varepsilon)) $$
>    - Cho $n \to \infty$, áp dụng nguyên lý kẹp ta được:
>      $$ \lim_{n \to \infty} \mu(\{x \in X : |f_n(x) - f(x)| > \varepsilon\}) = 0 $$
>    - Vì đẳng thức trên đúng với mọi $\varepsilon > 0$, theo định nghĩa ta có $f_n \xrightarrow{\mu} f$.
> 
> **Kết luận**: Trên không gian đo hữu hạn, hội tụ hầu khắp nơi luôn kéo theo hội tụ theo độ đo.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Measure-Convergence]]
- **Chuyên đề Độ đo & Tích phân Lebesgue**: [[Pattern-GT-Measure-Lebesgue]]
- **Chuyên đề Hội tụ đều**: [[Pattern-GT-Uniform-Convergence]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]
