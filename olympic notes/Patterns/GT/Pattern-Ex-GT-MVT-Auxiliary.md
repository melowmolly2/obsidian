---
title: "[Pattern-Ex] MVT, Hàm Phụ & Bất Đẳng Thức Landau - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern-Ex] MVT và Hàm phụ"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-MVT-Auxiliary]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
---

# 🎯 ĐỊNH LÝ GIÁ TRỊ TRUNG BÌNH, HÀM PHỤ & BĐT LANDAU - BÀI TẬP & GỢI Ý GIẢI

> **Cách dùng**: Đọc đề → Tự thử dựng hàm phụ $g(x)$ trong 10 phút → Đối chiếu gợi ý giải → Ghi cạm bẫy vào bảng phân tích sai lầm.
> **Mục tiêu**: Nhận diện ngay hàm phụ hoặc phương pháp MVT/Landau và hoàn thiện chứng minh chặt chẽ trong 15–20 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Nội dung bài toán | Link PDF | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|
| 1 | GT 2026 Tuần 2 | $f:[-\frac{\pi}{2}, \frac{\pi}{2}] \to [-1, 1]$, $f' \ge 0 \Rightarrow \exists x_0: f(x_0)^2 + f'(x_0)^2 \le 1$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf]] | ⭐⭐⭐ | | | Dựng $g(x) = \arcsin f(x) - x$ |
| 2 | GT 2026 Tuần 2 | $\|a_1\sin x + \dots + a_n\sin nx\| \le \|\sin x\| \Rightarrow \|a_1 + 2a_2 + \dots + na_n\| \le 1$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf]] | ⭐⭐ | | | Định nghĩa đạo hàm tại $x=0$ |
| 3 | GT 2026 Tuần 3 | $\sum_{k=0}^n \frac{f^{(k)}(b)(b-a)^k}{k!} = \sum_{k=0}^n \frac{f^{(k)}(a)(b-a)^k}{k!} \Rightarrow \exists c: f^{(n+1)}(c) = 0$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]] | ⭐⭐⭐ | | | Hàm phụ Taylor theo $t$ |
| 4 | GT 2026 Tuần 6 | $P$ bậc $2025 \Rightarrow P(x) = 2^x$ có tối đa $2026$ nghiệm | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf]] | ⭐⭐ | | | Quy nạp định lý Rolle |
| 5 | Kỷ yếu 2022 | $f \in C^2([0,\infty))$, $f(x) \to 0$, $f''$ bị chặn $\Rightarrow f'(x) \to 0$ (và phản ví dụ khi chỉ $f'$ bị chặn) | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf]] | ⭐⭐⭐ | | | Bất đẳng thức Landau |
| 6 | Kỷ yếu 2015 | $f'(x) \le f(x)$, $f(0) = 1 \Rightarrow f(x+1) - f(x)$ và nhân tử tích phân | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2015_Ky_yeu.pdf]] | ⭐⭐ | | | Xét $g(x) = e^{-x} f(x)$ |
| 7 | `bai giang ve ham so` | $f \in C^1[0, 1]$, $f(0) = 0, f(1) = 1 \Rightarrow \exists c_1 \neq c_2: \frac{1}{f'(c_1)} + \frac{1}{f'(c_2)} = 2$ | ![[olympic notes/tong hop bai giang/pdf_sources/bai giang ve ham so.pdf]] | ⭐⭐⭐ | | | Chia đoạn tại điểm $f(x_0) = 1 - x_0$ |
| 8 | Đoàn Chí GT2 | Hàm phụ cho đẳng thức $f'(c) + p(c) f(c) = 0$ với điều kiện $f(a)=f(b)=0$ | ![[olympic notes/sach & de thi/pdf_sources/Bai Tap Giai Tich Tap 2-Doan Chi.pdf]] | ⭐⭐ | | | Nhân tử tích phân $e^{P(x)}f(x)$ |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: $f(x_0)^2 + f'(x_0)^2 \le 1$ (GT 2026 Tuần 2)
**Đề bài**: Cho hàm $f: [-\frac{\pi}{2}, \frac{\pi}{2}] \to [-1, 1]$ khả vi với $f'(x) \ge 0$. Chứng minh tồn tại $x_0 \in (-\frac{\pi}{2}, \frac{\pi}{2})$ sao cho $f(x_0)^2 + f'(x_0)^2 \le 1$.

**Phân tích & Hướng dẫn**:
1. Nếu có $x_0 \in (-\frac{\pi}{2}, \frac{\pi}{2})$ mà $f(x_0) = \pm 1$: vì $|f(x)| \le 1$ nên $x_0$ là điểm cực trị trong $\Rightarrow f'(x_0) = 0$ (Fermat) $\Rightarrow f(x_0)^2 + f'(x_0)^2 = 1 \le 1$, xong.
2. Giả sử $|f(x)| < 1$ với mọi $x \in (-\frac{\pi}{2}, \frac{\pi}{2})$. Ta cần tìm $x_0$ sao cho $f'(x_0) \le \sqrt{1 - f(x_0)^2} \iff \frac{f'(x_0)}{\sqrt{1 - f(x_0)^2}} \le 1 \iff (\arcsin f(x))'|_{x_0} \le 1$.
3. Xét hàm phụ $g(x) = \arcsin(f(x)) - x$ liên tục trên $[-\frac{\pi}{2}, \frac{\pi}{2}]$ và khả vi trên $(-\frac{\pi}{2}, \frac{\pi}{2})$.
4. Vì $f(x) \in [-1, 1]$, ta có $\arcsin(f(x)) \in [-\frac{\pi}{2}, \frac{\pi}{2}]$, suy ra:
   - $g(-\frac{\pi}{2}) = \arcsin(f(-\frac{\pi}{2})) + \frac{\pi}{2} \ge 0$.
   - $g(\frac{\pi}{2}) = \arcsin(f(\frac{\pi}{2})) - \frac{\pi}{2} \le 0$.
5. Theo định lý Lagrange cho $g$ trên $[-\frac{\pi}{2}, \frac{\pi}{2}]$, tồn tại $x_0 \in (-\frac{\pi}{2}, \frac{\pi}{2})$ sao cho:
   $$ g'(x_0) = \frac{g(\pi/2) - g(-\pi/2)}{\pi} \le 0 $$
6. Suy ra $\frac{f'(x_0)}{\sqrt{1 - f(x_0)^2}} - 1 \le 0 \implies 0 \le f'(x_0) \le \sqrt{1 - f(x_0)^2} \implies f(x_0)^2 + f'(x_0)^2 \le 1$.

---

### Bài 2: Chặn Tổ Hợp Hệ Số Lượng Giác (GT 2026 Tuần 2)
**Đề bài**: Cho các số thực $a_1, \dots, a_n$ thỏa $\left|\sum_{k=1}^n a_k \sin(kx)\right| \le |\sin x|$ với mọi $x \in \mathbb{R}$. Chứng minh $\left|\sum_{k=1}^n k a_k\right| \le 1$.

**Phân tích & Hướng dẫn**:
1. Đặt $f(x) = \sum_{k=1}^n a_k \sin(kx)$. Ta có $f(0) = 0$ và $f'(0) = \sum_{k=1}^n k a_k$.
2. Với mọi $x \neq 0$ đủ gần $0$, chia hai vế cho $|x|$:
   $$ \left|\frac{f(x) - f(0)}{x - 0}\right| \le \left|\frac{\sin x}{x}\right| $$
3. Cho $x \to 0$: vế trái tiến tới $|f'(0)| = \left|\sum_{k=1}^n k a_k\right|$, vế phải tiến tới $1$. ĐPCM.

---

### Bài 3: Rolle Bậc Cao Cho Đa Thức Taylor (GT 2026 Tuần 3)
**Đề bài**: Cho $f \in C^{n+1}(\mathbb{R})$ thỏa mãn (viết chính xác dạng tổng Taylor tại $a$ và $b$):
Xét bài toán chuẩn: $f \in C^{n+1}[a, b]$ thỏa mãn $f(a) = f'(a) = \dots = f^{(n)}(a) = 0$ và $f(b) = 0$ (hoặc $\sum_{k=0}^n \frac{f^{(k)}(b)(a-b)^k}{k!} = f(a)$). Chứng minh tồn tại $c \in (a, b)$ sao cho $f^{(n+1)}(c) = 0$.

**Phân tích & Hướng dẫn**:
1. Với trường hợp tổng quát $\sum_{k=0}^n \frac{f^{(k)}(b)(a-b)^k}{k!} = f(a)$:
   Xét hàm phụ theo biến $t \in [a, b]$:
   $$ g(t) = \sum_{k=0}^n \frac{f^{(k)}(t)(a - t)^k}{k!} $$
2. Kiểm tra hai đầu mút:
   - $g(a) = f(a)$ (vì mọi số hạng $k \ge 1$ chứa $(a-a)^k = 0$).
   - $g(b) = \sum_{k=0}^n \frac{f^{(k)}(b)(a-b)^k}{k!} = f(a)$ (theo giả thiết).
3. Tính đạo hàm $g'(t)$ — các số hạng triệt tiêu kiểu telescoping:
   $$ g'(t) = f'(t) + \sum_{k=1}^n \left[ \frac{f^{(k+1)}(t)(a-t)^k}{k!} - \frac{f^{(k)}(t)(a-t)^{k-1}}{(k-1)!} \right] = \frac{f^{(n+1)}(t)(a - t)^n}{n!} $$
4. Vì $g(a) = g(b)$, theo Rolle tồn tại $c \in (a, b)$ sao cho $g'(c) = 0$. Do $a - c \neq 0$, suy ra $f^{(n+1)}(c) = 0$.

---

### Bài 4: Đếm Số Nghiệm Của $P(x) = 2^x$ (GT 2026 Tuần 6)
**Đề bài**: Cho $P(x)$ là đa thức bậc $2025$. Chứng minh phương trình $P(x) = 2^x$ có tối đa $2026$ nghiệm thực.

**Phân tích & Hướng dẫn**:
1. Đặt $g(x) = 2^x - P(x)$. Ta có $g \in C^\infty(\mathbb{R})$.
2. Giả sử phản chứng $g(x) = 0$ có ít nhất $2027$ nghiệm thực phân biệt.
3. Áp dụng định lý Rolle liên tiếp $2026$ lần:
   - $g'(x) = 0$ có ít nhất $2026$ nghiệm;
   - $\dots$
   - $g^{(2026)}(x) = 0$ có ít nhất $2027 - 2026 = 1$ nghiệm thực.
4. Tuy nhiên, vì $\deg P = 2025$ nên $P^{(2026)}(x) \equiv 0$, do đó:
   $$ g^{(2026)}(x) = (\ln 2)^{2026} \cdot 2^x > 0 \quad \forall x \in \mathbb{R} $$
   Vô lý! Vậy $P(x) = 2^x$ có tối đa $2026$ nghiệm thực.

---

### Bài 5: $f(x) \to 0$ Và $f''$ Bị Chặn $\Rightarrow f'(x) \to 0$ (Kỷ yếu 2022)
**Đề bài**:
a) Cho $f \in C^2([0, +\infty))$ thỏa $\lim_{x \to +\infty} f(x) = 0$ và $|f''(x)| \le M$ với mọi $x \ge 0$. Chứng minh $\lim_{x \to +\infty} f'(x) = 0$.
b) Kết luận còn đúng không nếu thay giả thiết "$f''$ bị chặn" bằng "$f'$ bị chặn"?

**Phân tích & Hướng dẫn**:
**Câu a**:
1. Với mỗi $x \ge 0$ và $h > 0$, theo công thức Taylor bậc 2 tồn tại $\xi \in (x, x+h)$ sao cho:
   $$ f(x + h) = f(x) + h f'(x) + \frac{h^2}{2} f''(\xi) $$
2. Suy ra:
   $$ |f'(x)| \le \frac{|f(x+h)| + |f(x)|}{h} + \frac{h}{2} M $$
3. Cho trước $\varepsilon > 0$. Chọn $h > 0$ đủ nhỏ sao cho $\frac{h}{2} M < \frac{\varepsilon}{2}$ (chẳng hạn $h = \frac{\varepsilon}{2(M+1)}$).
4. Vì $\lim_{x \to +\infty} f(x) = 0$, với $h$ cố định ở trên, tồn tại $X > 0$ sao cho với mọi $x \ge X$:
   $$ |f(x)| < \frac{\varepsilon h}{4} \quad \text{và} \quad |f(x+h)| < \frac{\varepsilon h}{4} $$
5. Khi đó với mọi $x \ge X$: $|f'(x)| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$. Vậy $\lim_{x \to +\infty} f'(x) = 0$.

**Câu b**:
- **Không đúng**. Phản ví dụ: xét $f(x) = \frac{\sin(x^2)}{x + 1}$ trên $[0, +\infty)$:
  - $|f(x)| \le \frac{1}{x+1} \to 0$ khi $x \to +\infty$.
  - $f'(x) = \frac{2x \cos(x^2)}{x+1} - \frac{\sin(x^2)}{(x+1)^2}$ bị chặn trên $[0, +\infty)$ (vì $|f'(x)| \le 2 + 1 = 3$), nhưng tại $x_k = \sqrt{2k\pi}$ ta có $f'(x_k) = \frac{2x_k}{x_k+1} \to 2 \neq 0$.

---

### Bài 6: Nhân Tử Tích Phân Cho BĐT Vi Phân (Kỷ yếu 2015)
**Đề bài**: Cho $f \in C^1(\mathbb{R})$ thỏa $f'(x) \le f(x)$ với mọi $x \in \mathbb{R}$ và $f(0) = 1$. Chứng minh $f(x) \le e^x$ với mọi $x \ge 0$, và đánh giá $f(x)$ trên $(-\infty, 0]$.

**Phân tích & Hướng dẫn**:
1. Xét hàm phụ $g(x) = e^{-x} f(x)$.
2. Đạo hàm: $g'(x) = e^{-x}(f'(x) - f(x)) \le 0$ với mọi $x \in \mathbb{R}$.
3. Suy ra $g$ nghịch biến trên $\mathbb{R}$:
   - Với $x \ge 0$: $g(x) \le g(0) = 1 \implies f(x) \le e^x$.
   - Với $x \le 0$: $g(x) \ge g(0) = 1 \implies f(x) \ge e^x$.

---

### Bài 7: Hai Điểm Có Trung Bình Nghịch Đảo Đạo Hàm Bằng 1 (`bai giang ve ham so`)
**Đề bài**: Cho $f \in C^1[0, 1]$ thỏa $f(0) = 0$ và $f(1) = 1$. Chứng minh tồn tại $c_1, c_2 \in (0, 1)$ phân biệt sao cho $\frac{1}{f'(c_1)} + \frac{1}{f'(c_2)} = 2$ (với $f'(c_1), f'(c_2) \neq 0$).

**Phân tích & Hướng dẫn**:
1. Xét hàm liên tục $h(x) = f(x) + x - 1$ trên $[0, 1]$. Ta có $h(0) = -1 < 0$ và $h(1) = 1 > 0$.
2. Theo IVT, tồn tại $x_0 \in (0, 1)$ sao cho $h(x_0) = 0 \iff f(x_0) = 1 - x_0$.
3. Áp dụng định lý Lagrange trên hai đoạn con $[0, x_0]$ và $[x_0, 1]$:
   - $\exists c_1 \in (0, x_0)$: $f'(c_1) = \frac{f(x_0) - f(0)}{x_0 - 0} = \frac{1 - x_0}{x_0} > 0$.
   - $\exists c_2 \in (x_0, 1)$: $f'(c_2) = \frac{f(1) - f(x_0)}{1 - x_0} = \frac{x_0}{1 - x_0} > 0$.
4. Cộng hai nghịch đảo (để ý $c_1 < x_0 < c_2$ nên $c_1 \neq c_2$):
   $$ \frac{1}{f'(c_1)} + \frac{1}{f'(c_2)} = \frac{x_0}{1 - x_0} + \frac{1 - x_0}{x_0} $$
   *(Lưu ý đối chiếu! Với bài này, ta thu $\frac{1}{f'(c_1)} \cdot \frac{1}{f'(c_2)} = 1$, tức $f'(c_1) f'(c_2) = 1$! Để thu $\frac{1}{f'(c_1)} + \frac{1}{f'(c_2)} = 2$, phải chọn $x_0$ thỏa $f(x_0) = \frac{1}{2}$!)*
5. **Chỉnh đúng mốc chia cho $\frac{1}{f'(c_1)} + \frac{1}{f'(c_2)} = 2$**:
   - Vì $f(0) = 0 < \frac{1}{2} < 1 = f(1)$, theo IVT tồn tại $x_0 \in (0, 1)$ sao cho $f(x_0) = \frac{1}{2}$.
   - Lagrange trên $[0, x_0]$: $f'(c_1) = \frac{1/2 - 0}{x_0} = \frac{1}{2x_0} \implies \frac{1}{f'(c_1)} = 2x_0$.
   - Lagrange trên $[x_0, 1]$: $f'(c_2) = \frac{1 - 1/2}{1 - x_0} = \frac{1}{2(1 - x_0)} \implies \frac{1}{f'(c_2)} = 2(1 - x_0)$.
   - Cộng lại: $\frac{1}{f'(c_1)} + \frac{1}{f'(c_2)} = 2x_0 + 2(1 - x_0) = 2$.
   *(Mẹo nhớ: muốn $f'(c_1) f'(c_2) = 1$ thì cắt $f(x_0) = 1 - x_0$; muốn $\sum \frac{1}{f'(c_i)} = n$ thì cắt đều giá trị $f(x_k) = \frac{k}{n}$; muốn $\sum f'(c_i) = n$ thì cắt đều trục $x$ tại $x_k = \frac{k}{n}$!)*

---

## 3. PHÂN TÍCH SAI LẦM THƯỜNG GẶP (MISTAKE PATTERNS)

| Dạng bài | Lỗi sai phổ biến | Nguyên nhân gốc | Cách khắc phục | Đã ôn lại? |
|---|---|---|---|---|
| Chia đoạn tìm $c_1, c_2$ | Cắt sai trục $x$ hay trục $y$ | Không liên hệ mẫu số $x_k - x_{k-1}$ với $f(x_k) - f(x_{k-1})$ | Tổng $\sum f'(c_i)$ cắt đều trục $x$; tổng $\sum \frac{1}{f'(c_i)}$ cắt đều trục $y$ | ☐ |
| BĐT Landau | Dùng $f(x\pm h)$ khi miền là $[0, \infty)$ | $x - h$ có thể âm khi $x$ gần $0$ | Trên $[0, \infty)$ chỉ dùng $f(x + h) - f(x)$, hằng số là $2\sqrt{M_0 M_2}$ | ☐ |
| Hàm phụ $g(x)$ | Quên xử lý biên khi $f(x) = \pm 1$ trong $\arcsin f(x)$ | $\arcsin u$ không khả vi tại $u = \pm 1$ | Xét riêng TH tồn tại điểm trong đạt $\pm 1$ (dùng Fermat) | ☐ |

---

## 4. CHEATSHEET ÔN NHANH (1 TRANG)

> [!tip] **Must-know cho MVT & Hàm phụ**
> - **Tìm hàm phụ**: Coi $c \to x$, giải PTVP để lấy $g(x, f(x)) = C$.
> - **Đếm nghiệm**: $f^{(n)}$ có $\le r$ nghiệm $\Rightarrow f$ có $\le r + n$ nghiệm.
> - **Cắt đoạn tìm nhiều điểm $c_1, \dots, c_n$**:
>   - $\sum_{i=1}^n f'(c_i) = n \dfrac{f(b)-f(a)}{b-a}$: chia đều $[a, b]$.
>   - $\sum_{i=1}^n \dfrac{1}{f'(c_i)} = n \dfrac{b-a}{f(b)-f(a)}$: dùng IVT chia đều miền giá trị $[f(a), f(b)]$.
>   - $f'(c_1) f'(c_2) = 1$ (với $f(0)=0, f(1)=1$): dùng IVT tìm $f(x_0) = 1 - x_0$.
> - **Landau**: $M_1^2 \le 2 M_0 M_2$ trên $\mathbb{R}$; $M_1^2 \le 4 M_0 M_2$ trên $[0, +\infty)$.

---

## 5. PROGRESS TRACKING

- [ ] Làm xong tất cả bài ⭐⭐ (Bài 2, 4, 6, 8)
- [ ] Làm xong tất cả bài ⭐⭐⭐ (Bài 1, 3, 5, 7)
- [ ] Review sai lầm lần 1 (ngày ...)
- [ ] Có thể tự dựng hàm phụ và chứng minh Landau trong 15 phút không tra tài liệu

---

## 6. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-MVT-Auxiliary]]
- **MOC liên quan**: [[01-MOC-Giai-Tich]]
- **Kỷ yếu**: [[ky-yeu-olp]]
