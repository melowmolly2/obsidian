---
title: "[Pattern] Hội tụ đều dãy/chuỗi hàm - Weierstrass M-test, Đổi limit-đạo hàm-tích phân"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/chuoi-ham
aliases:
  - "[Pattern] Hội tụ đều"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Uniform-Convergence]]"
priority: core
study_status: todo
---

# 📐 HỘI TỤ ĐỀU DÃY/CHUỖI HÀM - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Chứng minh đổi giới hạn và tích phân, giới hạn và đạo hàm, giới hạn và tổng chuỗi hàm. Pattern **trung bình-cao** (Kỷ yếu 2022, 2019, 2018, GT 2026 Đợt 2).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: $f_n \rightrightarrows f$, $\sup|f_n-f|\to 0$, $M_n$-test, $\sum M_n$ hội tụ, đổi limit-tích phân, đổi limit-đạo hàm, đổi limit-tổng
- **Điều kiện**: $f_n$ liên tục, $|f_n(x)| \le M_n$, $\sum M_n$ hội tụ
- **Dạng toán thường gặp**:
  - Chứng minh $f_n \rightrightarrows f$ trên đoạn $[a,b]$
  - Tính $\lim \int_0^1 f_n(x)dx$ bằng cách đổi limit vào trong tích phân
  - Tính $\frac{d}{dx} \sum f_n(x)$ bằng cách đổi limit vào trong đạo hàm
  - Chuỗi hàm $\sum f_n(x)$ với ước lượng $|f_n(x)| \le M_n$

---

## 2. CÁC ĐỊNH LÝ CỐT LÕI (CHEATSHEET ĐẦY ĐỦ)

### 2.1. Hội tụ điểm vs Hội tụ đều

| Loại | Định nghĩa | Ký hiệu | Đặc điểm |
|------|------------|---------|----------|
| **Hội tụ điểm** (Pointwise) | $\forall x \in E, \forall \epsilon > 0, \exists N(x,\epsilon): n > N \Rightarrow \vert f_n(x) - f(x)\vert < \epsilon$ | $f_n \to f$ | $N$ phụ thuộc vào $x$ và $\epsilon$ |
| **Hội tụ đều** (Uniform) | $\forall \epsilon > 0, \exists N(\epsilon): n > N \Rightarrow \sup_{x \in E} \vert f_n(x) - f(x)\vert < \epsilon$ | $f_n \rightrightarrows f$ | $N$ chỉ phụ thuộc vào $\epsilon$, **không phụ thuộc $x$** |

> [!important] **Mối quan hệ quan trọng**
> - Hội tụ đều $\Rightarrow$ Hội tụ điểm (luôn đúng)
> - Hội tụ điểm $\Rightarrow$ Hội tụ đều (**KHÔNG đúng** nói chung)
> - Ví dụ phản: $f_n(x) = x^n$ trên $[0,1)$ hội tụ điểm về $0$ nhưng KHÔNG hội tụ đều

### 2.2. Criterion Cauchy cho hội tụ đều
Dãy $(f_n)$ hội tụ đều trên $E$ $\Leftrightarrow$ $\forall \epsilon > 0, \exists N: m,n > N \Rightarrow \sup_{x \in E} |f_m(x) - f_n(x)| < \epsilon$

### 2.3. Weierstrass M-test (Định lý Weierstrass - Chuỗi hàm)
> [!theorem] **Định lý Weierstrass M-test**
> Cho chuỗi hàm $\sum_{n=1}^\infty f_n(x)$ xác định trên tập $E$. Nếu tồn tại dãy số không âm $(M_n)$ sao cho:
> 1. $|f_n(x)| \le M_n$ $\forall x \in E$, $\forall n \in \mathbb{N}$
> 2. Chuỗi số $\sum_{n=1}^\infty M_n$ hội tụ
> 
> Khi đó chuỗi hàm $\sum_{n=1}^\infty f_n(x)$ **hội tụ đều** trên $E$.

**Cách dùng thực tế**: Tìm $M_n$ là giá trị lớn nhất của $|f_n(x)|$ trên $E$ (thường dùng đạo hàm để tìm max).

### 2.4. Dirichlet Test và Abel Test (Khi M-test thất bại)
> [!theorem] **Định lý Dirichlet**
> Cho $\sum a_n(x) b_n(x)$ trên $E$. Nếu:
> 1. Các tổng phần $A_n(x) = \sum_{k=1}^n a_k(x)$ bị chặn đều: $|A_n(x)| \le M$ $\forall x \in E, \forall n$
> 2. $b_n(x)$ đơn điệu giảm theo $n$ cho mỗi $x$ và $b_n \rightrightarrows 0$
> Khi đó $\sum a_n(x) b_n(x)$ hội tụ đều.

> [!theorem] **Định lý Abel**
> Cho $\sum a_n(x) b_n(x)$ trên $E$. Nếu:
> 1. $\sum a_n(x)$ hội tụ đều trên $E$
> 2. $b_n(x)$ đơn điệu theo $n$ và bị chặn đều
> Khi đó $\sum a_n(x) b_n(x)$ hội tụ đều.

### 2.5. Đổi giới hạn - Tích phân (Định lý Fubini cho dãy hàm)
> [!theorem] **Định lý đổi limit và tích phân**
> Cho $f_n: [a,b] \to \mathbb{R}$ hội tụ đều về $f$ trên $[a,b]$. Nếu $f_n$ khả tích Riemann (hoặc Lebesgue) thì:
> $$ \lim_{n \to \infty} \int_a^b f_n(x) dx = \int_a^b \left( \lim_{n \to \infty} f_n(x) \right) dx = \int_a^b f(x) dx $$
> Ngoài ra, hàm giới hạn $f$ cũng khả tích.

**Lưu ý**: Chỉ cần $f_n$ liên tục trên $[a,b]$ và hội tụ đều thì đủ điều kiện.

### 2.6. Đổi giới hạn - Đạo hàm
> [!theorem] **Định lý đổi limit và đạo hàm**
> Cho $f_n \in C^1([a,b])$. Nếu:
> 1. $f_n \to f$ điểm trên $[a,b]$
> 2. $f_n' \rightrightarrows g$ đều trên $[a,b]$
> Khi đó $f \in C^1([a,b])$, $f' = g$ và $f_n \rightrightarrows f$ đều.

**Hệ quả cho chuỗi hàm**: Nếu $\sum f_n(x)$ hội tụ điểm về $S(x)$, và $\sum f_n'(x)$ hội tụ đều, thì $S'(x) = \sum f_n'(x)$.

### 2.7. Tính liên tục của hàm giới hạn
> [!theorem] **Định lý**
> Nếu $f_n$ liên tục trên $E$ và $f_n \rightrightarrows f$ trên $E$, thì $f$ liên tục trên $E$.

### 2.8. Đổi giới hạn - Tổng chuỗi
> [!theorem] **Định lý**
> Nếu $\sum f_n(x)$ hội tụ đều trên $E$ thành $S(x)$, và mỗi $f_n$ liên tục/khả tích/khả vi, thì có thể đổi limit vào tổng khi lấy tích phân/đạo hàm.

---

## 3. THUẬT TOÁN GIẢI BÀI TẬP (QUY TRÌNH BƯỚC THEO BƯỚC)

| Bước | Hành động | Công cụ/Kiểm tra |
|------|-----------|------------------|
| 1 | **Xác định tập xác định** $E$ của dãy/chuỗi hàm | $[a,b]$, $(a,b)$, $\mathbb{R}$... |
| 2 | **Tìm hàm giới hạn điểm** $f(x) = \lim f_n(x)$ | Tính $\lim_{n\to\infty} f_n(x)$ cố định $x$ |
| 3 | **Kiểm tra hội tụ đều** | $\sup_{x \in E} \vert f_n(x) - f(x)\vert \to 0$? |
| 4 | **Nếu chuỗi hàm**: Dùng M-test | Tìm $M_n \ge \sup\vert f_n\vert$, kiểm tra $\sum M_n$ hội tụ |
| 5 | **Nếu M-test thất bại**: Dùng Dirichlet/Abel test | Kiểm tra tổng phần bị chặn, $b_n$ đơn điệu |
| 6 | **Đổi limit - tích phân**: Kiểm tra điều kiện đủ | $f_n$ liên tục + hội tụ đều $\Rightarrow$ đổi được |
| 7 | **Đổi limit - đạo hàm**: Kiểm tra điều kiện đủ | $f_n'$ hội tụ đều $\Rightarrow$ đổi được |
| 8 | **Viết lời giải chặt chẽ**: Nêu định lý → Kiểm tra điều kiện → Kết luận | Theo mẫu chuẩn OLP |

---

## 4. CÁC CẠM BẪY THƯỜNG GẶP (SAI LẦM HAY MẮC PHẢI)

> [!warning] **Sai lầm thường gặp - CẤN TRỪ**
> - ❌ **Quên kiểm tra điều kiện đổi limit**: Viết $\lim \int = \int \lim$ mà không chứng minh hội tụ đều hoặc không nêu định lý
> - ❌ **Nhầm hội tụ điểm là hội tụ đều**: $f_n(x) = x^n$ trên $[0,1)$ hội tụ điểm về $0$ nhưng $\sup |x^n - 0| = 1 \not\to 0$
> - ❌ **M-test**: Chọn $M_n$ sai (ví dụ $M_n = 1/n$ cho $\sum \frac{\sin nx}{n}$ - KHÔNG đúng vì $\sum 1/n$ phát tán)
> - ❌ **Quên kiểm tra $f_n'$ liên tục** khi đổi limit-đạo hàm
> - ❌ **Dirichlet/Abel test**: Quên kiểm tra "bị chặn đều" (hằng số $M$ không phụ thuộc $x$)
> - ❌ **Tích phân trên miền không hữu hạn**: Cần ước lượng đuôi (tail estimate) để đổi limit

---

## 5. VÍ DỤ MINH HỌA CHI TIẾT

### Ví dụ 1: Weierstrass M-test cơ bản
> **Đề bài**: Chứng minh $\sum_{n=1}^\infty \frac{\sin(nx)}{n^2}$ hội tụ đều trên $\mathbb{R}$.
> 
> **Giải**:
> - Với mọi $x \in \mathbb{R}$, $|\frac{\sin(nx)}{n^2}| \le \frac{1}{n^2} =: M_n$
> - Chuỗi số $\sum_{n=1}^\infty \frac{1}{n^2}$ hội tụ (chuỗi $p$-chuỗi với $p=2>1$)
> - Theo định lý Weierstrass M-test, chuỗi hàm hội tụ đều trên $\mathbb{R}$.
> - Do đó có thể đổi limit vào tích phân/đạo hàm.

### Ví dụ 2: Phân biệt hội tụ điểm và đều
> **Đề bài**: Xét hội tụ đều của $f_n(x) = \frac{nx}{1+n^2x^2}$ trên $[0,1]$.
> 
> **Giải**:
> - Giới hạn điểm: $\forall x \in [0,1], f_n(x) \to 0$ (nếu $x=0$ rõ ràng, nếu $x>0$ thì mẫu số $\sim n^2x^2$)
> - Tìm $\sup_{x\in[0,1]} |f_n(x)|$: Đạo hàm $f_n'(x) = \frac{n(1-n^2x^2)}{(1+n^2x^2)^2} = 0 \Rightarrow x = 1/n$
> - $f_n(1/n) = \frac{n(1/n)}{1+n^2(1/n)^2} = \frac{1}{2}$
> - $\sup |f_n - 0| = 1/2 \not\to 0$ $\Rightarrow$ **KHÔNG hội tụ đều**

### Ví dụ 3: Đổi limit - tích phân (Bài OLP điển hình)
> **Đề bài**: Tính $\lim_{n\to\infty} \int_0^1 \frac{nx}{1+n^2x^2} dx$.
> 
> **Giải**:
> - Cách 1: Tính trực tiếp: $\int_0^1 \frac{nx}{1+n^2x^2} dx = \frac{1}{2n} \ln(1+n^2) \to 0$
> - Cách 2: Dùng định lý đổi limit (cần cẩn thận vì $f_n$ KHÔNG hội tụ đều trên $[0,1]$!)
>   - Trên $[0,\delta]$: $|f_n(x)| \le n\delta \to 0$ nếu $\delta$ nhỏ đủ
>   - Trên $[\delta,1]$: $f_n \rightrightarrows 0$ đều (do $x \ge \delta > 0$)
>   - Cần ước lượng thêm đuôi tại $0$ hoặc dùng DCT (Lebesgue)

### Ví dụ 4: Dirichlet test cho chuỗi lượng giác
> **Đề bài**: Chứng minh $\sum_{n=1}^\infty \frac{\sin(nx)}{n}$ hội tụ đều trên $[\delta, 2\pi-\delta]$ với $\delta > 0$.
> 
> **Giải**:
> - Tổng phần $\sum_{k=1}^n \sin(kx) = \frac{\cos(x/2) - \cos((n+1/2)x)}{2\sin(x/2)}$ bị chặn bằng $\frac{1}{|\sin(x/2)|} \le \frac{1}{\sin(\delta/2)} = M$
> - $b_n = 1/n$ đơn điệu giảm và $b_n \rightrightarrows 0$
> - Theo Dirichlet test $\Rightarrow$ hội tụ đều trên $[\delta, 2\pi-\delta]$

---

## 6. LIÊN KẾT VÀ TÀI LIỆU THAM KHẢO

- **File bài tập**: [[Pattern-Ex-GT-Uniform-Convergence]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#4️⃣ CHUỖI SỐ & CHUỖI HÀM (Chuyên sâu - Tách biệt)]]
- **Kỷ yếu liên quan**: 
  - [[ky-yeu-olp#OLP 2022 (Lần 28)|GT 2022 Bảng A C3]] - Đổi limit tích phân
  - [[ky-yeu-olp#OLP 2019 (Lần 27)|GT 2019 Bảng B C2]] - Đổi limit đạo hàm
  - [[ky-yeu-olp#OLP 2018 (Lần 26)|GT 2018 Bảng A C3]] - $f_n(x)=x^n/(1+x^n)$
- **Giảng đường 2026**: ![[olympic notes/2026/pdf_sources/Giải tích trên lớp tuần 5 (Chuỗi số, dãy hàm và chuối hàm).pdf]]

---

## 7. MẪU GIẢI CHUẨN CHO BÀI TOÁN OLP

> **Mẫu lời giải**:
> 1. **Xác định giới hạn điểm**: $f(x) = \lim_{n\to\infty} f_n(x) = \dots$
> 2. **Chứng minh hội tụ đều**: Ta có $|f_n(x) - f(x)| = \dots \le \dots = M_n$. Vì $\sum M_n$ hội tụ / $\sup M_n \to 0$, theo định lý Weierstrass / định nghĩa $\Rightarrow f_n \rightrightarrows f$.
> 3. **Áp dụng đổi limit**: Do $f_n$ liên tục và $f_n \rightrightarrows f$ trên $[a,b]$, theo định lý đổi limit - tích phân ta có $\lim \int_a^b f_n = \int_a^b f$.
> 4. **Tính kết quả**: $\int_a^b f(x) dx = \dots$