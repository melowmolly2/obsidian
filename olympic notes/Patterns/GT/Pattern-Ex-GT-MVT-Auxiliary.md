---
title: "[Pattern-Ex] Định Lý Giá Trị Trung Bình & Hàm Phụ - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/dao-ham
aliases:
  - "[Pattern-Ex] Định lý giá trị trung bình và hàm phụ"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-MVT-Auxiliary]]"
  - "[[Pattern-GT-Taylor-Remainder]]"
---

# 🎯 ĐỊNH LÝ GIÁ TRỊ TRUNG BÌNH & HÀM PHỤ - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Tự thử dựng hàm phụ trong 5–10 phút trước khi xem gợi ý → Đối chiếu lời giải → Ghi lại các mẫu hàm phụ hay quên vào bảng sai lầm.
> **Mục tiêu**: Nhìn biểu thức cần chứng minh tại $c$ và đọc ra hàm phụ $g(x)$ trong dưới 2 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn                       | Nội dung bài toán                                                                                        | Link PDF                                                                              | Trang         | Mức độ                                                                            | Trạng thái | Ngày làm | Ghi chú lỗi                         |     |                                            |
| --- | --------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------- | --------------------------------------------------------------------------------- | ---------- | -------- | ----------------------------------- | --- | ------------------------------------------ |
| 1   | GT 2026 Tuần 2 (Bài 4)      | $f(0)=2024, f(1)=2025, f(2)=2026 \implies \exists c: f''(c)=0$                                           | ![[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf#page=1]]             | 1             | ⭐⭐                                                                                |            |          | Lagrange 2 lần / hàm phụ tuyến tính |     |                                            |
| 2   | GT 2026 Tuần 2 (Bài 3)      | $f:[-\frac{\pi}{2}, \frac{\pi}{2}] \to [-1, 1], f' \ge 0 \implies \exists x_0: f^2+(f')^2 \le 1$         | ![[olympic notes/2026/pdf_sources/Giải tích tuần 2 (Đạo hàm).pdf#page=1]]             | 1             | ⭐⭐⭐                                                                               |            |          | Dựng $g(x) = \arcsin f(x)$          |     |                                            |
| 3   | GT 2026 Tuần 3 (Bài 4)      | $f \in C[0, a], f(a)=0 \implies \exists c \in (0,a): f'(c)=f(c)(2025-\frac{1}{c})$                       | ![[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf#page=1]] | 1             | ⭐⭐                                                                                |            |          | Hàm phụ $g(x) = x e^{-2025x} f(x)$  |     |                                            |
| 4   | GT 2026 Tuần 3 (Bài 3)      | $\ln\frac{\sum_{k=0}^n f^{(k)}(b)}{\sum_{k=0}^n f^{(k)}(a)} = b-a \implies \exists c: f^{(n+1)}(c)=f(c)$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 3 (Đạo hàm (tiếp theo)).pdf#page=1]] | 1             | ⭐⭐⭐                                                                               |            |          | Telescoping $e^{-x}\sum f^{(k)}$    |     |                                            |
| 5   | GT 2026 Tuần 4 (Bài 2)      | $\int_a^b f(x)\,dx = 0 \implies \exists c \in (a,b): \int_a^c f(x)\,dx = f(c)$                           | ![[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=1]]           | 1             | ⭐⭐                                                                                |            |          | $g(x) = e^{-x} \int_a^x f(t)\,dt$   |     |                                            |
| 6   | GT 2026 Tuần 6 (Bài 5)      | Số nghiệm tối đa của $P(x) = 2^x$ với $\deg P = 2025$                                                    | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1]]                       | 1             | ⭐⭐⭐                                                                               |            |          | Rolle lặp 2026 lần + xây dựng ví dụ |     |                                            |
| 7   | OLP 2023 GT A.5             | Tồn tại hay không $d \in (0, 1)$ sao cho $                                                               | f'(d)                                                                                 | \le (f(d))^2$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=16]] | 16         | ⭐⭐⭐⭐     |                                     |     | Phản chứng qua $\left(\frac{1}{f}\right)'$ |
| 8   | OLP 2022 / Bài giảng hàm số | $f \in C^2[0,\infty), \lim_{x\to\infty} f(x)=0$, $f''$ bị chặn $\implies \lim f'(x)=0$                   | ![[olympic notes/tong hop bai giang/pdf_sources/bai giang ve ham so.pdf#page=1]]      | 1             | ⭐⭐⭐                                                                               |            |          | Bất đẳng thức Landau nửa trục       |     |                                            |
| 9   | OLP 2023 GT B.5             | Chứng tỏ $f'(x)=0$ có nghiệm trên $(1, +\infty)$                                                         | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=17]]     | 17            | ⭐⭐⭐                                                                               |            |          | Rolle mở rộng / xét dấu đạo hàm     |     |                                            |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: $f(0)=2024, f(1)=2025, f(2)=2026 \implies \exists c \in (0,2): f''(c)=0$ (GT 2026 Tuần 2)
**Hướng dẫn**:
1. Xét hàm phụ $g(x) = f(x) - (x + 2024)$ trên $[0, 2]$.
2. Dễ thấy $g(0) = g(1) = g(2) = 0$.
3. Áp dụng Định lý Rolle cho $g$ trên $[0, 1]$ và $[1, 2]$, tồn tại $c_1 \in (0, 1)$ và $c_2 \in (1, 2)$ sao cho $g'(c_1) = g'(c_2) = 0$.
4. Áp dụng Định lý Rolle cho $g'$ trên $[c_1, c_2]$, tồn tại $c \in (c_1, c_2) \subset (0, 2)$ sao cho $g''(c) = 0$.
5. Vì $g''(x) = f''(x)$, ta kết luận $f''(c) = 0$.

---

### Bài 2: $f:[-\frac{\pi}{2}, \frac{\pi}{2}] \to [-1, 1], f' \ge 0 \implies \exists x_0: f^2(x_0) + (f'(x_0))^2 \le 1$ (GT 2026 Tuần 2)
**Hướng dẫn**:
1. Xét trường hợp biên trước: nếu tồn tại $x_0 \in (-\frac{\pi}{2}, \frac{\pi}{2})$ sao cho $|f(x_0)| = 1$, thì vì $-1 \le f(x) \le 1$, $x_0$ là điểm cực trị địa phương nên $f'(x_0) = 0 \implies f^2(x_0) + (f'(x_0))^2 = 1 \le 1$ (xong).
2. Giả sử $|f(x)| < 1$ với mọi $x \in (-\frac{\pi}{2}, \frac{\pi}{2})$. Khi đó với mọi $\varepsilon \in (0, \frac{\pi}{2})$, hàm $g(x) = \arcsin(f(x))$ liên tục trên $[-\frac{\pi}{2}+\varepsilon, \frac{\pi}{2}-\varepsilon]$ và khả vi trên khoảng mở tương ứng.
3. Tuy nhiên, để tránh vấn đề hai mút (nếu $|f(\pm \frac{\pi}{2})|=1$ vẫn có $\arcsin$ liên tục trên $[-\frac{\pi}{2}, \frac{\pi}{2}]$!), ta chỉ cần:
   - $g(x) = \arcsin(f(x))$ liên tục trên $[-\frac{\pi}{2}, \frac{\pi}{2}]$ và khả vi trên $(-\frac{\pi}{2}, \frac{\pi}{2})$ với $g'(x) = \frac{f'(x)}{\sqrt{1 - f^2(x)}}$.
4. Áp dụng **Định lý Lagrange** cho $g$ trên $[-\frac{\pi}{2}, \frac{\pi}{2}]$: tồn tại $x_0 \in (-\frac{\pi}{2}, \frac{\pi}{2})$ sao cho:
   $$ \frac{f'(x_0)}{\sqrt{1 - f^2(x_0)}} = \frac{\arcsin f(\pi/2) - \arcsin f(-\pi/2)}{\pi} \le \frac{\frac{\pi}{2} - (-\frac{\pi}{2})}{\pi} = 1. $$
5. Vì $f'(x_0) \ge 0$, bình phương hai vế thu ngay $(f'(x_0))^2 \le 1 - f^2(x_0) \iff f^2(x_0) + (f'(x_0))^2 \le 1$.

---

### Bài 3: $f(a)=0 \implies \exists c \in (0, a): f'(c) = f(c)\left(2025 - \frac{1}{c}\right)$ (GT 2026 Tuần 3)
**Hướng dẫn**:
1. Viết lại phương trình cần tìm: $f'(c) + \left(\frac{1}{c} - 2025\right) f(c) = 0$.
2. Nhân tử tích phân là $\exp\left(\int \left(\frac{1}{x} - 2025\right)dx\right) = x e^{-2025x}$.
3. Dựng hàm phụ $g(x) = x e^{-2025x} f(x)$ trên $[0, a]$.
4. Kiểm tra điều kiện Rolle: $g \in C[0, a]$, khả vi trên $(0, a)$, $g(0) = 0 \cdot f(0) = 0$, và $g(a) = a e^{-2025a} f(a) = 0$.
5. Theo Rolle, tồn tại $c \in (0, a)$ sao cho:
   $$ g'(c) = e^{-2025c}\left[ (1 - 2025c) f(c) + c f'(c) \right] = 0 \implies f'(c) = f(c)\left(2025 - \frac{1}{c}\right). $$

---

### Bài 5: $\int_a^b f(x)\,dx = 0 \implies \exists c \in (a, b): \int_a^c f(x)\,dx = f(c)$ (GT 2026 Tuần 4)
**Hướng dẫn**:
1. Đặt $F(x) = \int_a^x f(t)\,dt$. Vì $f \in C[a, b]$ nên $F \in C^1[a, b]$ với $F'(x) = f(x)$, đồng thời $F(a) = 0$ và $F(b) = \int_a^b f(x)\,dx = 0$.
2. Đẳng thức cần chứng minh trở thành $F'(c) - F(c) = 0$.
3. Xét hàm phụ $g(x) = e^{-x} F(x)$. Ta có $g(a) = g(b) = 0$.
4. Theo Rolle, tồn tại $c \in (a, b)$ sao cho $g'(c) = e^{-c}(F'(c) - F(c)) = 0 \implies f(c) = \int_a^c f(x)\,dx$.

---

### Bài 6: Số nghiệm tối đa của $P(x) = 2^x$ với $\deg P = 2025$ (GT 2026 Tuần 6)
**Hướng dẫn**:
1. **Chặn trên**: Xét $h(x) = P(x) - 2^x$. Ta có $h^{(2026)}(x) = -(\ln 2)^{2026} 2^x < 0$ với mọi $x \in \mathbb{R}$ (vô nghiệm).
   - Theo nguyên lý Rolle lặp 2026 lần, $h(x) = 0$ có **tối đa 2026 nghiệm thực phân biệt**.
2. **Xây dựng ví dụ đạt đúng 2026 nghiệm**:
   - Chọn 2026 điểm phân biệt bất kỳ $x_1 < x_2 < \dots < x_{2026}$ (ví dụ $x_k = k$ với $k = 1, 2, \dots, 2026$).
   - Dựng đa thức nội suy Lagrange $P(x)$ bậc $\le 2025$ đi qua $(x_k, 2^{x_k})$ với mọi $k = 1, \dots, 2026$.
   - Kiểm tra đúng bậc 2025: Nếu $\deg P \le 2024$, thì $h^{(2025)}(x) = -(\ln 2)^{2025} 2^x < 0$ vô nghiệm $\implies h$ chỉ có tối đa 2025 nghiệm, mâu thuẫn vì $h$ đã có 2026 nghiệm! Do đó chắc chắn $\deg P = 2025$.

---

### Bài 7: Ý tưởng bài OLP 2023 GT A.5 — $|f'(d)| \le (f(d))^2$
**Hướng dẫn tổng quát kỹ thuật phản chứng**:
- Khi giả sử ngược lại $|f'(x)| > (f(x))^2$ trên một khoảng (và $f$ không đổi dấu, giả sử $f > 0$ và $f' > f^2$):
  - Chia hai vế cho $f^2(x)$: $\left(-\frac{1}{f(x)}\right)' = \frac{f'(x)}{f^2(x)} > 1$.
  - Lấy tích phân hoặc áp dụng Lagrange trên $[u, v]$ thu được $\frac{1}{f(u)} - \frac{1}{f(v)} > v - u$, dẫn tới mâu thuẫn với giả thiết biên tại $0$ và $1$.
- Xem chi tiết đầy đủ các bước và đáp án chính thức tại ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=16]].

---

### Bài 8: $f \in C^2[0, +\infty)$, $\lim_{x \to +\infty} f(x) = 0$ và $|f''(x)| \le M \implies \lim_{x \to +\infty} f'(x) = 0$
**Hướng dẫn**:
1. Với mọi $x \ge 0$ và $h > 0$, theo công thức Taylor bậc 2 có dư Lagrange:
   $$ f(x + h) = f(x) + h f'(x) + \frac{h^2}{2} f''(\xi) \implies |f'(x)| \le \frac{|f(x + h) - f(x)|}{h} + \frac{h M}{2}. $$
2. Cho trước $\varepsilon > 0$ tùy ý. Chọn cố định $h > 0$ đủ nhỏ sao cho $\frac{h M}{2} < \frac{\varepsilon}{2}$ (chẳng hạn $h = \frac{\varepsilon}{2(M + 1)}$).
3. Vì $\lim_{x \to +\infty} f(x) = 0$, tồn tại $X_0 > 0$ sao cho với mọi $x > X_0$ thì $|f(x)| < \frac{h \varepsilon}{4}$ và $|f(x + h)| < \frac{h \varepsilon}{4}$.
4. Khi đó với mọi $x > X_0$:
   $$ |f'(x)| \le \frac{\frac{h\varepsilon}{4} + \frac{h\varepsilon}{4}}{h} + \frac{\varepsilon}{2} = \varepsilon. $$
5. Vậy $\lim_{x \to +\infty} f'(x) = 0$. *(Phản ví dụ khi không có giả thiết $f''$ bị chặn: $f(x) = \frac{\sin(x^3)}{x} \to 0$ nhưng $f'(x) \approx 3x \cos(x^3)$ không tiến về $0$.)*

---

## 3. BẢNG PHÂN TÍCH SAI LẦM

| STT | Lỗi sai thường gặp | Nguyên nhân gốc rễ | Cách khắc phục |
|---|---|---|---|
| 1 | Chia cho $f(x)$ để dựng $\ln|f(x)|$ khi $f$ có thể bằng 0 | Giải PTVP cơ học mà không xét nghiệm của $f$ | Luôn viết lại dưới dạng nhân $e^{P(x)} f(x)$ thay vì lấy $\ln|f(x)|$ |
| 2 | Quên xét trường hợp $|f(x_0)| = 1$ ở Bài 2 | Dùng đạo hàm $\arcsin(f(x))$ trực tiếp ở nơi $1 - f^2 = 0$ | Tách riêng trường hợp $\exists x_0 \in (-\frac{\pi}{2}, \frac{\pi}{2}): |f(x_0)| = 1$ dùng Fermat |
| 3 | Chỉ chứng minh chặn trên 2026 nghiệm mà quên kiểm tra $\deg P = 2025$ | Dùng nội suy Lagrange chỉ đảm bảo $\deg P \le 2025$ | Dùng ngược lại định lý Rolle để chứng minh $\deg P$ không thể $\le 2024$ |
| 4 | Dùng $f(x - h)$ khi $x \in [0, +\infty)$ | Nhầm với chứng minh Landau trên $\mathbb{R}$ | Luôn dùng bước tiến $f(x + h) - f(x)$ khi miền là $[a, +\infty)$ |

---

## 4. TIẾN ĐỘ LUYỆN TẬP (PROGRESS TRACKING)

- [ ] Nắm vững 11 mẫu hàm phụ cơ bản trong [[Pattern-GT-MVT-Auxiliary]]
- [ ] Giải độc lập Bài 1, 2, 3, 4, 5 (mỗi bài dưới 15 phút)
- [ ] Giải độc lập Bài 6, 7, 8, 9 (không xem gợi ý)
- [ ] Làm thêm phần MVT trong [[bai giang ve ham so]] và [[Tai Lieu Giai Tich]]
