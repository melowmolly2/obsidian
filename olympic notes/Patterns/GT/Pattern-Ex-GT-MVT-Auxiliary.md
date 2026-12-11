---
title: "[Pattern-Ex] Định lý Giá trị Trung bình & Hàm phụ - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern-Ex] MVT & Hàm phụ"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-MVT-Auxiliary]]"
  - "[[Pattern-Ex-GT-Taylor-Remainder]]"
---

# 🎯 ĐỊNH LÝ GIÁ TRỊ TRUNG BÌNH & HÀM PHỤ - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Tự dựng hàm phụ trong 10 phút đầu trước khi mở gợi ý → Ghi lỗi (quên xét biên, quên điều kiện chia $0$) vào bảng phân tích sai lầm.
> **Mục tiêu**: Nhận ra ngay hàm phụ $h(x)$ và trình bày chặt chẽ trong 15–20 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung toán học | Link PDF | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|
| 1 | GT 2026 Tuần 2 (B3) | $f:[-\frac{\pi}{2}, \frac{\pi}{2}] \to [-1,1]$, $f' \ge 0 \Rightarrow \exists x_0: f(x_0)^2 + f'(x_0)^2 \le 1$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf]] | ⭐⭐⭐ | | | Xét riêng trường hợp $|f(x_0)|=1$ |
| 2 | GT 2026 Tuần 2 (B4) | $f \in C^2[0,2], f(0)=2024, f(1)=2025, f(2)=2026 \Rightarrow \exists c: f''(c)=0$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf]] | ⭐⭐ | | | Lagrange 2 đoạn + Rolle |
| 3 | GT 2026 Tuần 3 (B3) | $\sum_{k=0}^n \frac{f^{(k)}(b)(b-a)^k}{k!} = \sum_{k=0}^n \frac{f^{(k)}(a)(b-a)^k}{k!} \Rightarrow \exists c: f^{(n+1)}(c)=0$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf]] | ⭐⭐⭐ | | | Dựng hàm đa thức theo $x$ rồi dùng Rolle |
| 4 | GT 2026 Tuần 6 (B5) | Đa thức $P$ bậc 2025: $P(x) = 2^x$ có tối đa 2026 nghiệm thực | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf]] | ⭐⭐ | | | Rolle lặp 2026 lần + chỉ ra ví dụ đạt 2026 |
| 5 | Kỷ yếu 2022 | $f \in C^2[0,\infty), f(x)\to 0, f''$ bị chặn $\Rightarrow f'(x)\to 0$ + phản ví dụ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf]] | ⭐⭐⭐ | | | Bất đẳng thức Landau & chọn $h=\sqrt{2\varepsilon/M}$ |
| 6 | Kỷ yếu 2015 | $f'(x) \le f(x), f(0)=1 \Rightarrow f(x+1)-f(x) \le e^x$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2015_Ky_yeu.pdf]] | ⭐⭐ | | | Hàm phụ $g(x) = e^{-x}f(x)$ giảm |
| 7 | `bai giang ve ham so.pdf` | Bất đẳng thức Landau $M_1^2 \le 2 M_0 M_2$ trên $\mathbb{R}$ | ![[olympic notes/tong hop bai giang/pdf_sources/bai giang ve ham so.pdf]] | ⭐⭐⭐ | | | Taylor bậc 2 tại $x \pm h$ và tối ưu $h$ |
| 8 | `bai giang ve ham so.pdf` | $f \in C[a,b]$, $f>0$ hoặc $\int_a^b f = 0 \Rightarrow \exists c: \int_a^c f(t)\,dt = \frac{f(c)}{c}$ | ![[olympic notes/tong hop bai giang/pdf_sources/bai giang ve ham so.pdf]] | ⭐⭐⭐ | | | $h(x) = e^{-x^2/2} \int_a^x f(t)\,dt$ |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: $f(x_0)^2 + f'(x_0)^2 \le 1$ (GT 2026 Tuần 2 - Bài 3)
**Đề bài**: Cho hàm số $f: \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \to [-1, 1]$ khả vi trên $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ (hoặc liên tục trên đoạn và khả vi trên khoảng mở) với $f'(x) \ge 0$. Chứng minh tồn tại $x_0 \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ sao cho:
$$ f(x_0)^2 + f'(x_0)^2 \le 1 $$

**Phân tích & Lời giải**:
1. **Xử lý trường hợp biên $|f(x)| = 1$ ở điểm trong**:
   - Nếu tồn tại $x_0 \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ sao cho $f(x_0) = 1$ hoặc $f(x_0) = -1$, vì $-1 \le f(x) \le 1$ với mọi $x$, $x_0$ là điểm cực trị địa phương của $f$.
   - Theo định lý Fermat, $f'(x_0) = 0 \implies f(x_0)^2 + f'(x_0)^2 = 1 + 0 = 1 \le 1$ (đúng).
2. **Trường hợp $|f(x)| < 1$ với mọi $x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$**:
   - Nhận dạng bất đẳng thức cần chứng minh: $f'(x_0) \le \sqrt{1 - f(x_0)^2} \iff \dfrac{f'(x_0)}{\sqrt{1 - f(x_0)^2}} \le 1$.
   - Đây chính là đạo hàm của $g(x) = \arcsin(f(x))$!
   - Hàm $g(x) = \arcsin(f(x))$ liên tục trên $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ và khả vi trên $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.
   - Theo định lý Lagrange, tồn tại $x_0 \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ sao cho:
     $$ g'(x_0) = \frac{\arcsin(f(\pi/2)) - \arcsin(f(-\pi/2))}{\pi/2 - (-\pi/2)} \le \frac{\pi/2 - (-\pi/2)}{\pi} = 1 $$
   - Do $f'(x_0) \ge 0$, ta có $0 \le \dfrac{f'(x_0)}{\sqrt{1 - f(x_0)^2}} \le 1 \implies f(x_0)^2 + f'(x_0)^2 \le 1$.

---

### Bài 2: Ba điểm thẳng hàng suy ra $f''(c) = 0$ (GT 2026 Tuần 2 - Bài 4)
**Đề bài**: Cho $f \in C^2[0, 2]$ thỏa mãn $f(0) = 2024$, $f(1) = 2025$, $f(2) = 2026$. Chứng minh tồn tại $c \in (0, 2)$ sao cho $f''(c) = 0$.

**Phân tích & Lời giải**:
1. Áp dụng định lý Lagrange cho $f$ trên $[0, 1]$: $\exists c_1 \in (0, 1)$ sao cho $f'(c_1) = \frac{f(1) - f(0)}{1 - 0} = 1$.
2. Áp dụng định lý Lagrange cho $f$ trên $[1, 2]$: $\exists c_2 \in (1, 2)$ sao cho $f'(c_2) = \frac{f(2) - f(1)}{2 - 1} = 1$.
3. Vì $f'(c_1) = f'(c_2) = 1$ và $f'$ khả vi trên $[c_1, c_2]$, theo định lý Rolle cho $f'$, tồn tại $c \in (c_1, c_2) \subset (0, 2)$ sao cho $f''(c) = 0$.
4. *Cách 2 (hàm phụ)*: Xét $g(x) = f(x) - x - 2024$. Ta có $g(0) = g(1) = g(2) = 0$. Dùng Rolle 2 lần liên tiếp cho $g$ suy ra $\exists c \in (0, 2): g''(c) = f''(c) = 0$.

---

### Bài 3: Rolle bậc cao với tổng Taylor hai đầu (GT 2026 Tuần 3 - Bài 3)
**Đề bài**: Cho $f \in C^{n+1}[a, b]$ thỏa mãn:
$$ \sum_{k=0}^n \frac{f^{(k)}(b)}{k!} (b-a)^k = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!} (b-a)^k $$
Chứng minh tồn tại $c \in (a, b)$ sao cho $f^{(n+1)}(c) = 0$ (hoặc biến thể tổng đối xứng hai đầu).

**Phân tích & Lời giải**:
1. Với dạng tổng có hệ số $(b-x)^k$, xét hàm phụ:
   $$ F(x) = \sum_{k=0}^n \frac{f^{(k)}(x)}{k!} (b - x)^k $$
   Tính đạo hàm bằng quy tắc tích, các số hạng triệt tiêu kiểu telescoping:
   $$ F'(x) = \sum_{k=0}^n \frac{f^{(k+1)}(x)}{k!}(b-x)^k - \sum_{k=1}^n \frac{f^{(k)}(x)}{(k-1)!}(b-x)^{k-1} = \frac{f^{(n+1)}(x)}{n!}(b-x)^n $$
2. Khi giả thiết cho $F(a) = F(b)$ (ví dụ $f(b) = \sum_{k=0}^n \frac{f^{(k)}(a)}{k!}(b-a)^k$), áp dụng định lý Rolle cho $F$ trên $[a,b]$ thu được $c \in (a,b)$ sao cho $F'(c) = 0 \implies f^{(n+1)}(c) = 0$.
3. Nếu giả thiết đặt hệ số cố định $(b-a)^k$ ở cả hai vế: đặt $G(x) = \sum_{k=0}^n \frac{f^{(k)}(x)}{k!}(b-a)^k$, thì $G(a) = G(b)$ chỉ cho $G'(c) = 0$; để triệt tiêu toàn bộ từ $k=0$ đến $n$ theo Rolle trực tiếp, kiểm tra lại đúng dấu/bậc lũy thừa $(b-x)^k$ trong đề gốc PDF trước khi chọn $F(x)$.

---

### Bài 4: Số nghiệm của $P(x) = 2^x$ (GT 2026 Tuần 6 - Bài 5)
**Đề bài**: Cho đa thức $P(x)$ bậc $2025$. Chứng minh phương trình $P(x) = 2^x$ có nhiều nhất $2026$ nghiệm thực. Có tồn tại đa thức $P$ bậc $2025$ đạt đúng $2026$ nghiệm không?

**Phân tích & Lời giải**:
1. **Chặn trên (tối đa 2026 nghiệm)**:
   - Xét $h(x) = 2^x - P(x)$. Nếu $h$ có ít nhất $2027$ nghiệm thực phân biệt, áp dụng Rolle $2026$ lần suy ra $\exists c \in \mathbb{R}: h^{(2026)}(c) = 0$.
   - Nhưng $h^{(2026)}(x) = (\ln 2)^{2026} 2^x - 0 > 0$ với mọi $x \in \mathbb{R}$, mâu thuẫn.
2. **Xây dựng ví dụ đạt đúng 2026 nghiệm**:
   - Chọn $2026$ điểm phân biệt bất kỳ $x_1 < x_2 < \dots < x_{2026}$ trên $\mathbb{R}$.
   - Theo định lý nội suy Lagrange, tồn tại duy nhất đa thức $P(x)$ bậc $\le 2025$ sao cho $P(x_k) = 2^{x_k}$ với mọi $k = 1, \dots, 2026$.
   - Hệ số bậc $2025$ của $P$ là sai phân chia $2^x[x_1, \dots, x_{2026}] = \frac{(\ln 2)^{2025} 2^\xi}{2025!} > 0$ (theo định lý giá trị trung bình cho sai phân chia), nên $\deg P = 2025$ và $P(x) = 2^x$ có đúng $2026$ nghiệm.

---

### Bài 5: Định lý giới hạn đạo hàm & Phản ví dụ (Kỷ yếu 2022)
**Đề bài**: Cho $f \in C^2[0, +\infty)$ thỏa mãn $\lim_{x \to +\infty} f(x) = 0$ và tồn tại $M > 0$ sao cho $|f''(x)| \le M$ với mọi $x \ge 0$.
1. Chứng minh $\lim_{x \to +\infty} f'(x) = 0$.
2. Nếu bỏ giả thiết $f''$ bị chặn (chỉ giả sử $f'$ bị chặn), kết luận còn đúng không?

**Phân tích & Lời giải**:
1. **Chứng minh bằng khai triển Taylor bậc 2**:
   - Với mọi $x \ge 0$ và $h > 0$, theo Taylor có phần dư Lagrange:
     $$ f(x+h) = f(x) + h f'(x) + \frac{h^2}{2} f''(\xi), \quad \xi \in (x, x+h) $$
   - Rút $f'(x)$:
     $$ |f'(x)| \le \frac{|f(x+h)| + |f(x)|}{h} + \frac{M}{2} h $$
   - Cố định $\varepsilon > 0$. Chọn $h = \dfrac{\varepsilon}{M} > 0$ sao cho $\dfrac{M}{2} h = \dfrac{\varepsilon}{2}$.
   - Vì $f(x) \to 0$ khi $x \to +\infty$, tồn tại $X > 0$ sao cho với mọi $x > X$: $|f(x)| < \dfrac{\varepsilon h}{4}$ và $|f(x+h)| < \dfrac{\varepsilon h}{4}$.
   - Khi đó với mọi $x > X$:
     $$ |f'(x)| < \frac{2 \cdot (\varepsilon h / 4)}{h} + \frac{\varepsilon}{2} = \varepsilon \implies \lim_{x \to +\infty} f'(x) = 0 $$
2. **Phản ví dụ khi chỉ có $f'$ bị chặn**:
   - Xét $f(x) = \dfrac{\sin(x^2)}{x + 1}$? Chú ý $f'(x) \approx 2\cos(x^2)$ bị chặn nhưng dao động không hội tụ về $0$!
   - Kiểm tra cụ thể: $f(x) = \dfrac{\sin(x^2)}{x+1} \to 0$, và $f'(x) = \dfrac{2x\cos(x^2)}{x+1} - \dfrac{\sin(x^2)}{(x+1)^2}$. Ta có $|f'(x)| \le 3$ (bị chặn), nhưng dọc theo $x_k = \sqrt{2k\pi}$ thì $f'(x_k) \to 2 \neq 0$.

---

### Bài 6: Bất đẳng thức vi phân bằng nhân tử $e^{-x}$ (Kỷ yếu 2015)
**Đề bài**: Cho hàm khả vi $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(0) = 1$ và $f'(x) \le f(x)$ với mọi $x \in \mathbb{R}$. Chứng minh $f(x+1) - f(x) \le e^x$ (hoặc biến thể $f(x) \le e^x$ với $x \ge 0$).

**Phân tích & Lời giải**:
1. Xét hàm phụ $g(x) = e^{-x} f(x)$.
2. Đạo hàm: $g'(x) = e^{-x}(f'(x) - f(x)) \le 0$ với mọi $x \in \mathbb{R}$, nên $g$ nghịch biến trên $\mathbb{R}$.
3. Với mọi $x \ge 0$: $g(x) \le g(0) = 1 \implies f(x) \le e^x$.
4. Với mọi $x \in \mathbb{R}$: $g(x+1) \le g(x) \implies e^{-(x+1)}f(x+1) \le e^{-x}f(x) \implies f(x+1) \le e f(x)$. Khi $f \ge 0$ và $x \ge 0$, kết hợp định lý Lagrange hoặc ước lượng $f(x) \le e^x$ để thu bất đẳng thức theo đúng giả thiết bài thi.

---

### Bài 7: Chứng minh Bất đẳng thức Landau trên $\mathbb{R}$ (`bai giang ve ham so.pdf`)
**Đề bài**: Cho $f \in C^2(\mathbb{R})$ có $M_0 = \sup_{\mathbb{R}} |f| < \infty$ và $M_2 = \sup_{\mathbb{R}} |f''| < \infty$. Chứng minh $M_1 = \sup_{\mathbb{R}} |f'| \le \sqrt{2 M_0 M_2}$.

**Phân tích & Lời giải**:
1. Với mọi $x \in \mathbb{R}$ và $h > 0$, khai triển Taylor bậc 2 tại $x+h$ và $x-h$:
   $$ f(x+h) = f(x) + h f'(x) + \frac{h^2}{2} f''(\xi_1), \qquad f(x-h) = f(x) - h f'(x) + \frac{h^2}{2} f''(\xi_2) $$
2. Trừ hai đẳng thức vế theo vế:
   $$ 2h f'(x) = f(x+h) - f(x-h) - \frac{h^2}{2}\big(f''(\xi_1) - f''(\xi_2)\big) $$
3. Lấy trị tuyệt đối và chia $2h$:
   $$ |f'(x)| \le \frac{2M_0}{2h} + \frac{h^2 \cdot 2M_2}{4h} = \frac{M_0}{h} + \frac{M_2}{2} h $$
4. Nếu $M_2 = 0$, cho $h \to +\infty \implies f'(x) = 0$. Nếu $M_2 > 0$, áp dụng AM-GM (chọn $h = \sqrt{2M_0 / M_2}$):
   $$ |f'(x)| \le 2\sqrt{\frac{M_0}{h} \cdot \frac{M_2 h}{2}} = \sqrt{2 M_0 M_2} \implies M_1 \le \sqrt{2 M_0 M_2} $$

---

## 3. PHÂN TÍCH SAI LẦM (MISTAKE PATTERNS)

| Bài | Lỗi sai thường gặp | Nguyên nhân gốc | Cách khắc phục | Đã ôn? |
|---|---|---|---|---|
| 1 | Lấy đạo hàm $\arcsin(f(x))$ trực tiếp mà không loại $|f(x)| = 1$ | Quên miền khả vi của $\arcsin$ là $(-1,1)$ | Luôn tách TH $\exists x_0 \in (a,b): |f(x_0)|=1$ dùng Fermat | ☐ |
| 4 | Chỉ chứng minh $\le 2026$ nghiệm mà không chứng minh $\deg P = 2025$ khi dựng ví dụ | Đa thức nội suy Lagrange có thể suy biến bậc $< 2025$ | Kiểm tra hệ số đầu bằng sai phân chia $> 0$ | ☐ |
| 5 | Viết $h = \sqrt{2\varepsilon/M}$ rồi quên ràng buộc $X$ phụ thuộc $h$ | Thứ tự lượng từ $\forall \varepsilon \exists h \exists X$ bị lộn | Cố định $\varepsilon \to$ chọn $h(\varepsilon) \to$ chọn $X(\varepsilon, h)$ | ☐ |

---

## 4. CHEATSHEET ÔN NHANH

> [!tip] **5 công cụ phản xạ ngay khi gặp bài Đạo hàm OLP**
> 1. Có $f'(c) + p(c) f(c) = 0 \implies$ nhân $e^{\int p(x)\,dx}$.
> 2. Có $f(c)^2 + f'(c)^2 \le 1 \implies$ nghĩ ngay $g(x) = \arcsin(f(x))$ hoặc $\arctan$.
> 3. Đếm nghiệm $P(x) = a^x \implies$ Rolle lặp $\deg P + 1$ lần.
> 4. Cho $f(x) \to 0$ và $f''$ bị chặn $\implies$ Taylor $f(x+h)$ rồi rút $f'(x)$ theo $h$.
> 5. Cho $\int_a^b f = 0$ và phương trình giữa $f(c)$ với $\int_a^c f \implies$ đặt $F(x) = \int_a^x f$ rồi giải PTVP cho $F$.

---

## 5. PROGRESS TRACKING

- [ ] Làm xong tất cả bài ⭐⭐ (Bài 2, 4, 6)
- [ ] Làm xong tất cả bài ⭐⭐⭐ (Bài 1, 3, 5, 7, 8)
- [ ] Review sai lầm lần 1 (sau 1 ngày)
- [ ] Review sai lầm lần 2 (sau 1 tuần)
- [ ] Tự dựng được hàm phụ trong dưới 5 phút không tra tài liệu

---

## 6. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-MVT-Auxiliary]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich]]
- **Kỷ yếu**: [[ky-yeu-olp]]
