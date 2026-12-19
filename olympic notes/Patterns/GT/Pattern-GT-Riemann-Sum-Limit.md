---
title: "[Pattern] Giới Hạn Dạng Tổng Riemann - Chuyển Tổng Thành Tích Phân, Tích Logarit & Khai Triển Euler-Maclaurin"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/tich-phan
aliases:
  - "[Pattern] Giới hạn tổng Riemann"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Riemann-Sum-Limit]]"
  - "[[Pattern-GT-Cesaro-Stolz]]"
  - "[[Pattern-GT-Asymptotic-Expansion]]"
priority: core
study_status: todo
---

# 📐 GIỚI HẠN DẠNG TỔNG RIEMANN (RIEMANN SUM LIMITS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững toàn bộ kỹ thuật chuyển đổi giới hạn của dãy tổng rời rạc sang tích phân xác định Riemann: Định nghĩa tổng Riemann chuẩn trên đoạn $[0, 1]$, Công thức tổng quát trên đoạn $[a, b]$, Các biến thể chọn điểm mẫu (Đầu mút trái, Đầu mút phải, Trung điểm Midpoint), Quy tắc chuyển đổi giới hạn căn bậc $n$ của tích sang tích phân thông qua logarit tự nhiên ($\lim \sqrt[n]{\prod} = \exp(\int \ln)$), Kỹ thuật xử lý tổng mở rộng $k$ chạy từ $1$ đến $m n$ hoặc từ $\lfloor \alpha n \rfloor$ đến $\lfloor \beta n \rfloor$, và Khai triển tiệm cận bậc cao sai số Euler-Maclaurin ($\frac{1}{n}\sum_{k=1}^n f(k/n) - \int_0^1 f(x) dx = \frac{f(1) - f(0)}{2n} + O(1/n^2)$). Pattern **xuất hiện với tần suất cực cao và là câu hỏi "ăn điểm" trong các kỳ thi OLP Sinh viên toàn quốc** (Kỷ yếu 2023, 2022, 2019, 2017, GT 2026 Tuần 4-6).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Giới hạn tổng Riemann (Riemann sum limit), $\lim_{n \to \infty} \sum_{k=1}^n \frac{1}{n} f\left(\frac{k}{n}\right)$, tích phân xác định $\int_0^1 f(x) dx$, nhân tử tỉ lệ vi phân $\frac{1}{n} \to dx$, biến tỉ số $\frac{k}{n} \to x$, trung điểm $\frac{2k-1}{2n}$, tích phân hóa căn bậc $n$ ($\lim \sqrt[n]{P_n}$), công thức tiệm cận Euler-Maclaurin.
- **Dạng toán OLP thường gặp**:
  - Dãy tổng phân thức chứa căn bậc hai: $\lim_{n \to \infty} \sum_{k=1}^n \frac{1}{\sqrt{n^2 + k^2}} = \lim \frac{1}{n} \sum_{k=1}^n \frac{1}{\sqrt{1 + (k/n)^2}} = \int_0^1 \frac{dx}{\sqrt{1 + x^2}}$
  - Dãy tổng hàm mũ và logarit: $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n \frac{k}{n} e^{k/n} = \int_0^1 x e^x dx$
  - Giới hạn căn bậc $n$ của tích lũy thừa: $\lim_{n \to \infty} \frac{1}{n} \sqrt[n]{(n+1)(n+2)\dots(n+n)} = \exp\left( \int_0^1 \ln(1 + x) dx \right)$
  - Tính giới hạn bậc cao của sai số tổng Riemann: $\lim_{n \to \infty} n \left( \sum_{k=1}^n \frac{1}{n + k} - \ln 2 \right) = -\frac{1}{4}$
  - Tổng Riemann hai biến đưa về tích phân kép: $\lim_{n \to \infty} \frac{1}{n^2} \sum_{i=1}^n \sum_{j=1}^n f\left(\frac{i}{n}, \frac{j}{n}\right) = \iint_{[0, 1]^2} f(x, y) dx dy$

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định Lý Tổng Riemann Cơ Bản

Cho hàm số $f: [a, b] \to \mathbb{R}$ khả tích Riemann trên đoạn $[a, b]$ (đặc biệt nếu $f$ liên tục hoặc đơn điệu trên $[a, b]$ thì $f$ tự động khả tích).

Chia đoạn $[a, b]$ thành $n$ đoạn con đều nhau với độ dài mỗi đoạn:
$$ \Delta x = \frac{b - a}{n} $$
Các điểm chia là $x_k = a + k \Delta x = a + \frac{k(b - a)}{n}$ với $k = 0, 1, 2, \dots, n$.

> [!theorem] **Công Thức Tổng Riemann Chuẩn Trên Đoạn $[0, 1]$**
> Khi $a = 0, b = 1$, ta có $\Delta x = \frac{1}{n}$ và $x_k = \frac{k}{n}$:
> $$ \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n f\left( \frac{k}{n} \right) = \int_0^1 f(x) dx $$

> [!theorem] **Công Thức Tổng Riemann Tổng Quát Trên Đoạn $[a, b]$**
> $$ \lim_{n \to \infty} \frac{b - a}{n} \sum_{k=1}^n f\left( a + \frac{k(b - a)}{n} \right) = \int_a^b f(x) dx $$

---

### 2.2. Các Biến Thể Chọn Điểm Mẫu & Cận Chỉ Số

| Dạng biểu thức tổng | Điểm mẫu đại diện | Cận tích phân tương ứng | Kết quả tích phân |
|---------------------|-------------------|--------------------------|-------------------|
| **Đầu mút phải** | $\xi_k = \frac{k}{n}$ ($k = 1 \dots n$) | $[0, 1]$ | $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n f\left(\frac{k}{n}\right) = \int_0^1 f(x) dx$ |
| **Đầu mút trái** | $\xi_k = \frac{k-1}{n}$ ($k = 1 \dots n$) | $[0, 1]$ | $\lim_{n \to \infty} \frac{1}{n} \sum_{k=0}^{n-1} f\left(\frac{k}{n}\right) = \int_0^1 f(x) dx$ |
| **Trung điểm (Midpoint)** | $\xi_k = \frac{2k - 1}{2n}$ | $[0, 1]$ | $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n f\left(\frac{2k - 1}{2n}\right) = \int_0^1 f(x) dx$ |
| **Mở rộng $m n$ số hạng** | $\frac{k}{n}$ với $k = 1 \dots m n$ | $[0, m]$ | $\lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^{mn} f\left(\frac{k}{n}\right) = \int_0^m f(x) dx$ |
| **Cận tịnh tiến $[n+1, 2n]$** | $\frac{n+k}{n} = 1 + \frac{k}{n}$ | $[1, 2]$ | $\lim_{n \to \infty} \sum_{k=1}^n \frac{1}{n + k} = \int_1^2 \frac{dx}{x} = \ln 2$ |
| **Tổng một phần** | $k$ chạy từ $\lfloor \alpha n \rfloor$ đến $\lfloor \beta n \rfloor$ | $[\alpha, \beta]$ | $\lim_{n \to \infty} \frac{1}{n} \sum_{k=\lfloor \alpha n \rfloor}^{\lfloor \beta n \rfloor} f\left(\frac{k}{n}\right) = \int_\alpha^\beta f(x) dx$ |

---

### 2.3. Quy Tắc Tích Phân Hóa Căn Bậc $n$ Của Tích (Product to Integral)

Xét dãy tích dạng:
$$ P_n = \sqrt[n]{A_1 \cdot A_2 \cdots A_n} = \left( \prod_{k=1}^n A_k \right)^{1/n} $$

> [!tip] **Quy Trình Chuyển Đổi Qua Logarit Tự Nhiên**
> 1. Lấy logarit tự nhiên hai vế:
>    $$ \ln P_n = \ln \left( \prod_{k=1}^n A_k \right)^{1/n} = \frac{1}{n} \sum_{k=1}^n \ln A_k $$
> 2. Đưa biểu thức bên trong về dạng $A_k = f\left(\frac{k}{n}\right)$.
> 3. Lấy giới hạn tổng Riemann:
>    $$ L = \lim_{n \to \infty} \ln P_n = \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n \ln f\left(\frac{k}{n}\right) = \int_0^1 \ln f(x) dx $$
> 4. Lấy hàm mũ ngược lại:
>    $$ \lim_{n \to \infty} P_n = e^L = \exp\left( \int_0^1 \ln f(x) dx \right) $$

---

### 2.4. Sai Số Tổng Riemann & Công Thức Euler-Maclaurin

Khi gặp bài toán tính giới hạn bậc cao dạng $\lim_{n \to \infty} n \left( \frac{1}{n}\sum_{k=1}^n f\left(\frac{k}{n}\right) - \int_0^1 f(x) dx \right)$:

> [!theorem] **Định Lý Sai Số Tổng Riemann Bậc 1**
> Giả sử hàm số $f \in C^1([0, 1])$. Khi đó:
> $$ \frac{1}{n} \sum_{k=1}^n f\left( \frac{k}{n} \right) - \int_0^1 f(x) dx = \frac{f(1) - f(0)}{2n} + o\left(\frac{1}{n}\right) $$
> Do đó:
> $$ \lim_{n \to \infty} n \left[ \frac{1}{n} \sum_{k=1}^n f\left( \frac{k}{n} \right) - \int_0^1 f(x) dx \right] = \frac{f(1) - f(0)}{2} $$
> 
> *Đối với tổng trung điểm Midpoint*: Tốc độ hội tụ nhanh hơn đạt cấp 2:
> $$ \frac{1}{n} \sum_{k=1}^n f\left( \frac{2k - 1}{2n} \right) - \int_0^1 f(x) dx = \frac{f'(1) - f'(0)}{24 n^2} + o\left(\frac{1}{n^2}\right) $$

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A[Biểu thức giới hạn cần tính] --> B{Là tổng rời rạc sum hay tích lũy thừa prod?}
    B -- Tích lũy thừa prod hoặc căn bậc n --> C[Lấy ln hai vế: ln P_n = 1/n sum ln A_k]
    C --> D[Quy về bài toán tổng rời rạc sum]
    B -- Tổng rời rạc sum --> E[Rút nhân tử 1/n ra ngoài làm vi phân dx]
    E --> F[Biểu diễn các số hạng bên trong hoàn toàn theo tỉ số k/n]
    F --> G[Xác định hàm f x bằng cách thay k/n = x]
    G --> H{Cận chạy của chỉ số k?}
    H -- k chạy từ 1 đến n --> I[Cận tích phân là từ 0 đến 1]
    H -- k chạy từ 1 đến mn --> J[Cận tích phân là từ 0 đến m]
    H -- k chạy từ n+1 đến 2n --> K[Cận tích phân là từ 1 đến 2]
    I --> L[Tính tích phân giải tích int_0^1 f x dx]
    J --> M[Tính tích phân int_0^m f x dx]
    K --> N[Tính tích phân int_1^2 f x dx]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính Giới Hạn Tổng Chứa Căn Thức Bậc Hai
> **Đề bài**: Tính giới hạn:
> $$ L = \lim_{n \to \infty} \left( \frac{1}{\sqrt{n^2 + 1^2}} + \frac{1}{\sqrt{n^2 + 2^2}} + \dots + \frac{1}{\sqrt{n^2 + n^2}} \right) $$
> 
> **Lời giải**:
> 1. **Biểu diễn lại biểu thức dưới dạng ký hiệu tổng**:
>    $$ S_n = \sum_{k=1}^n \frac{1}{\sqrt{n^2 + k^2}} $$
> 2. **Rút nhân tử $n$ ở mẫu ra ngoài để tạo vi phân $\frac{1}{n}$**:
>    $$ \sqrt{n^2 + k^2} = \sqrt{n^2 \left(1 + \frac{k^2}{n^2}\right)} = n \sqrt{1 + \left(\frac{k}{n}\right)^2} $$
>    Do đó:
>    $$ S_n = \sum_{k=1}^n \frac{1}{n \sqrt{1 + (k/n)^2}} = \frac{1}{n} \sum_{k=1}^n \frac{1}{\sqrt{1 + (k/n)^2}} $$
> 3. **Nhận dạng hàm số và tổng Riemann**:
>    - Đặt $f(x) = \frac{1}{\sqrt{1 + x^2}}$. Hàm $f(x)$ liên tục trên đoạn $[0, 1]$.
>    - Các điểm chia là $x_k = \frac{k}{n}$, bước nhảy $\Delta x = \frac{1}{n}$.
>    - Biểu thức $S_n$ chính là tổng Riemann của $f(x)$ trên đoạn $[0, 1]$.
> 4. **Chuyển sang tích phân xác định**:
>    $$ L = \lim_{n \to \infty} S_n = \int_0^1 \frac{dx}{\sqrt{1 + x^2}} $$
> 5. **Tính tích phân cơ bản**:
>    $$ \int_0^1 \frac{dx}{\sqrt{1 + x^2}} = [\ln(x + \sqrt{1 + x^2})]_0^1 = \ln(1 + \sqrt{2}) - \ln(0 + 1) = \ln(1 + \sqrt{2}) $$
> 
> **Kết luận**: $L = \ln(1 + \sqrt{2})$.

---

### Ví dụ 2: Giới Hạn Căn Bậc $n$ Của Tích Qua Logarit
> **Đề bài**: Tính giới hạn:
> $$ P = \lim_{n \to \infty} \frac{1}{n} \sqrt[n]{(n + 1)(n + 2) \dots (n + n)} $$
> 
> **Lời giải**:
> 1. **Đưa thừa số $\frac{1}{n}$ vào trong căn bậc $n$**:
>    $$ \frac{1}{n} = \sqrt[n]{\frac{1}{n^n}} = \sqrt[n]{\prod_{k=1}^n \frac{1}{n}} $$
>    Do đó:
>    $$ P_n = \sqrt[n]{\frac{n + 1}{n} \cdot \frac{n + 2}{n} \cdots \frac{n + n}{n}} = \sqrt[n]{\prod_{k=1}^n \left(1 + \frac{k}{n}\right)} $$
> 2. **Lấy logarit tự nhiên hai vế**:
>    $$ \ln P_n = \ln \left( \prod_{k=1}^n \left(1 + \frac{k}{n}\right) \right)^{1/n} = \frac{1}{n} \sum_{k=1}^n \ln\left(1 + \frac{k}{n}\right) $$
> 3. **Chuyển sang tích phân Riemann**:
>    - Hàm số $f(x) = \ln(1 + x)$ liên tục trên $[0, 1]$.
>    - Do đó:
>      $$ \lim_{n \to \infty} \ln P_n = \int_0^1 \ln(1 + x) dx $$
> 4. **Tính tích phân từng phần**:
>    - Đặt $u = \ln(1 + x) \implies du = \frac{dx}{1 + x}$; $dv = dx \implies v = 1 + x$:
>      $$ \int_0^1 \ln(1 + x) dx = [(1 + x)\ln(1 + x)]_0^1 - \int_0^1 (1 + x) \frac{dx}{1 + x} $$
>      $$ = 2\ln 2 - 0 - \int_0^1 1 \, dx = 2\ln 2 - 1 = \ln 4 - 1 $$
> 5. **Lấy hàm mũ ngược lại**:
>    $$ P = \lim_{n \to \infty} P_n = e^{\ln 4 - 1} = \frac{e^{\ln 4}}{e^1} = \frac{4}{e} $$
> 
> **Kết luận**: $P = \frac{4}{e}$.

---

### Ví dụ 3: Đánh Giá Sai Số Bậc Cao Tổng Riemann
> **Đề bài**: Tính giới hạn:
> $$ L = \lim_{n \to \infty} n \left( \sum_{k=1}^n \frac{1}{n + k} - \ln 2 \right) $$
> 
> **Lời giải**:
> 1. **Biểu diễn lại tổng và tích phân**:
>    - Ta có: $\sum_{k=1}^n \frac{1}{n + k} = \frac{1}{n} \sum_{k=1}^n \frac{1}{1 + k/n}$.
>    - Tích phân tương ứng: $\int_0^1 \frac{dx}{1 + x} = [\ln(1 + x)]_0^1 = \ln 2$.
>    - Biểu thức cần tính giới hạn có dạng:
>      $$ L = \lim_{n \to \infty} n \left[ \frac{1}{n} \sum_{k=1}^n f\left(\frac{k}{n}\right) - \int_0^1 f(x) dx \right] \qquad \text{với } f(x) = \frac{1}{1 + x} $$
> 2. **Phân tích từng đoạn sai số trên mỗi khoảng con $\left[ \frac{k-1}{n}, \frac{k}{n} \right]$**:
>    $$ \frac{1}{n} f\left(\frac{k}{n}\right) - \int_{\frac{k-1}{n}}^{\frac{k}{n}} f(x) dx = \int_{\frac{k-1}{n}}^{\frac{k}{n}} \left[ f\left(\frac{k}{n}\right) - f(x) \right] dx $$
> 3. **Áp dụng công thức Taylor cấp 1 cho $f(x)$ tại $\frac{k}{n}$**:
>    - Với $x \in \left[ \frac{k-1}{n}, \frac{k}{n} \right]$:
>      $$ f(x) = f\left(\frac{k}{n}\right) + f'\left(\frac{k}{n}\right) \left(x - \frac{k}{n}\right) + O\left(\left(x - \frac{k}{n}\right)^2\right) $$
>      $$ f\left(\frac{k}{n}\right) - f(x) = -f'\left(\frac{k}{n}\right) \left(x - \frac{k}{n}\right) + O\left(\frac{1}{n^2}\right) $$
> 4. **Tích phân sai số**:
>    $$ \int_{\frac{k-1}{n}}^{\frac{k}{n}} -\left(x - \frac{k}{n}\right) dx = \left[ -\frac{(x - k/n)^2}{2} \right]_{\frac{k-1}{n}}^{\frac{k}{n}} = 0 - \left( -\frac{(-1/n)^2}{2} \right) = \frac{1}{2n^2} $$
>    Do đó:
>    $$ \frac{1}{n} f\left(\frac{k}{n}\right) - \int_{\frac{k-1}{n}}^{\frac{k}{n}} f(x) dx = f'\left(\frac{k}{n}\right) \frac{1}{2n^2} + O\left(\frac{1}{n^3}\right) $$
> 5. **Lấy tổng toàn bộ $n$ đoạn con**:
>    $$ \frac{1}{n} \sum_{k=1}^n f\left(\frac{k}{n}\right) - \int_0^1 f(x) dx = \frac{1}{2n} \left[ \frac{1}{n} \sum_{k=1}^n f'\left(\frac{k}{n}\right) \right] + O\left(\frac{1}{n^2}\right) $$
>    - Khi $n \to \infty$, tổng Riemann của $f'$ tiến về:
>      $$ \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n f'\left(\frac{k}{n}\right) = \int_0^1 f'(x) dx = f(1) - f(0) $$
>    - Nhân hai vế với $n$:
>      $$ L = \lim_{n \to \infty} n \left[ \frac{1}{n} \sum_{k=1}^n f\left(\frac{k}{n}\right) - \int_0^1 f(x) dx \right] = \frac{f(1) - f(0)}{2} $$
> 6. **Tính giá trị bằng số**:
>    - Ta có $f(x) = \frac{1}{1 + x} \implies f(1) = \frac{1}{2}, f(0) = 1$.
>    - Thay vào công thức:
>      $$ L = \frac{\frac{1}{2} - 1}{2} = \frac{-\frac{1}{2}}{2} = -\frac{1}{4} $$
> 
> **Kết luận**: $L = -\frac{1}{4}$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Giới Hạn Tổng Riemann**
> - ❌ **Quên rút nhân tử vi phân $\frac{1}{n}$ ra ngoài**:
>   Tổng $\sum_{k=1}^n \frac{n}{n^2 + k^2}$. Nhiều bạn không nhận ra nhân tử $\frac{1}{n}$ để viết thành $\frac{1}{n} \sum_{k=1}^n \frac{1}{1 + (k/n)^2}$, dẫn đến lúng túng không đưa về tích phân được!
> - ❌ **Nhầm cận tích phân khi chỉ số $k$ chạy vượt quá $n$**:
>   Nếu tổng chạy từ $k = 1$ đến $2n$: $\sum_{k=1}^{2n} \frac{1}{n + k} = \frac{1}{n} \sum_{k=1}^{2n} \frac{1}{1 + k/n}$, cận tích phân phải là từ $0$ đến **$2$** ($\int_0^2 \frac{dx}{1 + x}$), KHÔNG PHẢI từ 0 đến 1!
> - ❌ **Áp dụng tổng Riemann cho hàm gián đoạn không khả tích**:
>   Hàm dưới dấu tích phân bắt buộc phải khả tích Riemann (liên tục hoặc chỉ có hữu hạn điểm gián đoạn loại 1). Nếu hàm không bị chặn, tổng Riemann có thể phân kỳ hoặc không tiến về tích phân thông thường.
> - ❌ **Nhầm dấu trong công thức sai số Euler-Maclaurin**:
>   Sai số của tổng điểm mút phải là $+\frac{f(1) - f(0)}{2n}$. Nếu dùng điểm mút trái $\sum_{k=0}^{n-1}$, sai số đổi dấu thành $-\frac{f(1) - f(0)}{2n}$.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tính giới hạn:
> $$ L = \lim_{n \to \infty} \sum_{k=1}^n \frac{k}{n^2 + k^2} $$
> 
> **Lời giải**:
> 1. **Biến đổi đại số để làm xuất hiện biến tỉ số $\frac{k}{n}$ và vi phân $\frac{1}{n}$**:
>    - Chia cả tử và mẫu của mỗi số hạng trong tổng cho $n^2$:
>      $$ \frac{k}{n^2 + k^2} = \frac{\frac{k}{n^2}}{1 + \left(\frac{k}{n}\right)^2} = \frac{1}{n} \cdot \frac{\frac{k}{n}}{1 + \left(\frac{k}{n}\right)^2} $$
>    - Khi đó tổng ban đầu được viết lại dưới dạng:
>      $$ S_n = \sum_{k=1}^n \frac{k}{n^2 + k^2} = \frac{1}{n} \sum_{k=1}^n \frac{\frac{k}{n}}{1 + \left(\frac{k}{n}\right)^2} $$
> 
> 2. **Xác định hàm số và kiểm tra điều kiện khả tích**:
>    - Xét hàm số $f: [0, 1] \to \mathbb{R}$ xác định bởi:
>      $$ f(x) = \frac{x}{1 + x^2} $$
>    - Vì mẫu số $1 + x^2 \ge 1 > 0$ với mọi $x \in [0, 1]$, hàm số $f(x)$ liên tục trên toàn bộ đoạn $[0, 1]$.
>    - Do đó, $f(x)$ khả tích Riemann trên đoạn $[0, 1]$.
> 
> 3. **Nhận dạng tổng Riemann**:
>    - Xét phép phân hoạch đều đoạn $[0, 1]$ thành $n$ đoạn con bởi các điểm chia $x_k = \frac{k}{n}$ với $k = 0, 1, \dots, n$, độ dài mỗi đoạn con là $\Delta x = \frac{1}{n}$.
>    - Chọn các điểm mẫu là các đầu mút bên phải: $\xi_k = x_k = \frac{k}{n} \in [x_{k-1}, x_k]$.
>    - Tổng Riemann tương ứng với phân hoạch này là:
>      $$ \sigma_n = \sum_{k=1}^n f(\xi_k) \Delta x = \frac{1}{n} \sum_{k=1}^n \frac{\frac{k}{n}}{1 + \left(\frac{k}{n}\right)^2} = S_n $$
> 
> 4. **Chuyển qua giới hạn tích phân xác định**:
>    - Theo định nghĩa tích phân Riemann:
>      $$ L = \lim_{n \to \infty} S_n = \lim_{n \to \infty} \sigma_n = \int_0^1 f(x) dx = \int_0^1 \frac{x}{1 + x^2} dx $$
> 
> 5. **Tính giá trị tích phân**:
>    - Thực hiện phép đổi vi phân: $x dx = \frac{1}{2} d(1 + x^2)$:
>      $$ \int_0^1 \frac{x}{1 + x^2} dx = \frac{1}{2} \int_0^1 \frac{d(1 + x^2)}{1 + x^2} = \frac{1}{2} [\ln(1 + x^2)]_0^1 $$
>      $$ = \frac{1}{2} (\ln 2 - \ln 1) = \frac{1}{2} \ln 2 = \ln \sqrt{2} $$
> 
> **Kết luận**: $L = \frac{1}{2} \ln 2$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Riemann-Sum-Limit]]
- **Chuyên đề Định lý Cesàro-Stolz**: [[Pattern-GT-Cesaro-Stolz]]
- **Chuyên đề Khai triển Tiệm cận**: [[Pattern-GT-Asymptotic-Expansion]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
