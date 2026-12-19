---
title: "[Pattern-Ex] Điểm Bất Động - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/ham-so-lien-tuc
aliases:
  - "[Pattern-Ex] Điểm bất động"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Fixed-Point]]"
  - "[[Pattern-GT-Functional-Equation]]"
  - "[[Pattern-GT-Metric-Compact]]"
priority: core
study_status: todo
---

# 🎯 ĐIỂM BẤT ĐỘNG - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Điểm bất động Brouwer 1D / Hàm đối hợp / Bất đẳng thức hàm lặp trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 1 | Điểm bất động của hàm đối hợp liên tục $f(f(x)) = x$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 1 (Tính liên tục của hàm số).pdf#page=2\|Giải tích tuần 1 (Tính liên tục của hàm số).pdf]] | 2 | ⭐⭐ | | | Xét hàm $g(x) = f(x) - x$ |
| 2 | GT 2026 Tuần 1 | Chứng minh đơn ánh liên tục trên khoảng luôn đơn điệu ngặt | [[olympic notes/2026/pdf_sources/Giải tích tuần 1 (Tính liên tục của hàm số).pdf#page=2\|Giải tích tuần 1 (Tính liên tục của hàm số).pdf]] | 2 | ⭐⭐ | | | Phản chứng qua IVT |
| 3 | GT 2026 Tuần 1 | Điểm bất động duy nhất với điều kiện giãn khoảng cách $\vert f(x)-f(y)\vert > \vert x-y\vert$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 1 (Tính liên tục của hàm số).pdf#page=3\|Giải tích tuần 1 (Tính liên tục của hàm số).pdf]] | 3 | ⭐⭐⭐ | | | Brouwer tồn tại, giãn duy nhất |
| 4 | GT 2026 Tuần 1 | Phản ví dụ hàm chu kỳ 3 $f(f(f(x))) = x$ không nhất thiết đồng nhất | [[olympic notes/2026/pdf_sources/Giải tích tuần 1 (Tính liên tục của hàm số).pdf#page=3\|Giải tích tuần 1 (Tính liên tục của hàm số).pdf]] | 3 | ⭐⭐⭐⭐ | | | Phân tuyến tính / phép quay $120^\circ$ |
| 5 | GT 2026 Tuần 1 | Bất đẳng thức tích hàm $f(x)f(2x) \le 0$ và tính triệt tiêu | [[olympic notes/2026/pdf_sources/Giải tích tuần 1 (Tính liên tục của hàm số).pdf#page=4\|Giải tích tuần 1 (Tính liên tục của hàm số).pdf]] | 4 | ⭐⭐⭐ | | | Lặp $x/2^k \to 0$ |
| 6 | GT 2026 Tuần 1 (Trên lớp) | Bất đẳng thức hàm co $f(x) \le f(\sin x)$ suy ra hàm hằng | [[olympic notes/2026/pdf_sources/Giải tích trên lớp tuần 1 (Dãy số và hàm số).pdf#page=2\|Giải tích trên lớp tuần 1 (Dãy số và hàm số).pdf]] | 2 | ⭐⭐ | | | Dãy lặp $\sin^{(n)}(x) \to 0$ |
| 7 | Kỷ yếu 2018 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=8\|OTSV2018_Ky_yeu.pdf]] | 8 | ⭐⭐⭐ | | | Brouwer 1D cho hàm $f: [0, 1] \to [0, 1]$ |
| 8 | Kỷ yếu 2015 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2015_Ky_yeu.pdf#page=12\|OTSV2015_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Chứng minh không tồn tại hàm liên tục $f(f(x)) = -x$ |
| 9 | Kỷ yếu 2022 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=18\|OTSV2022_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Phương trình hàm Cauchy liên tục tại một điểm |
| 10 | `bai giang ve ham so.pdf` | Nguyên lý ánh xạ co Banach trên $\mathbb{R}$ | [[olympic notes/tong hop bai giang/pdf_sources/bai giang ve ham so.pdf#page=15\|bai giang ve ham so.pdf]] | 15 | ⭐⭐ | | | Tốc độ hội tụ cấp số nhân |
| 11 | Putnam / Kaczor–Nowak | Hai hàm giao hoán trên $[0, 1]$? Phản ví dụ & Trường hợp đa thức | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam 1993 / IMC | Định lý dây cung nằm ngang (Universal Chord Theorem của Lévy) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | IMC 2014 | Hàm liên tục thỏa $f(f(x)) = x$ phải đơn điệu hoặc bằng $x$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Putnam 1995 / Berkeley | Ánh xạ co lặp $f^k$ có duy nhất điểm bất động | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC / Kaczor–Nowak | Không tồn tại hàm liên tục $f: [0, 1] \to [0, 1]$ có đúng chu kỳ chẵn? — Định lý Sharkovsky cơ bản (chu kỳ 3 $\implies$ mọi chu kỳ) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Điểm Bất Động Của Hàm Đối Hợp $f(f(x)) = x$ (GT 2026 Tuần 1)
**Đề bài**: Cho hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(f(x)) = x$ với mọi $x \in \mathbb{R}$. Chứng minh rằng tồn tại $x_0 \in \mathbb{R}$ sao cho $f(x_0) = x_0$.

> [!hint]- Hướng dẫn
> 1. Đặt hàm số chênh lệch $g(x) = f(x) - x$ trên $\mathbb{R}$. Rõ ràng $g$ liên tục trên $\mathbb{R}$.
> 2. Giả sử phản chứng rằng không tồn tại $x_0$ để $g(x_0) = 0$.
> 3. Theo định lý giá trị trung gian (IVT), một hàm liên tục không triệt tiêu trên $\mathbb{R}$ thì phải giữ nguyên một dấu trên toàn miền:
>    - **Trường hợp 1**: $g(x) > 0$ với mọi $x \in \mathbb{R} \implies f(x) > x$ với mọi $x$.
>      Lấy một số thực $a$ bất kỳ và đặt $b = f(a)$. Khi đó $b > a$.
>      Áp dụng bất đẳng thức cho biến $b$: $f(b) > b$.
>      Thay $b = f(a)$: $f(f(a)) > f(a)$.
>      Nhưng theo giả thiết $f(f(a)) = a$, suy ra $a > f(a)$, mâu thuẫn với $f(a) > a$!
>    - **Trường hợp 2**: $g(x) < 0$ với mọi $x \in \mathbb{R} \implies f(x) < x$ với mọi $x$.
>      Lấy $a$ và đặt $b = f(a) < a$. Khi đó $f(b) < b \implies f(f(a)) < f(a) \implies a < f(a)$, mâu thuẫn!
> 4. Cả hai khả năng đều dẫn đến mâu thuẫn.
> 5. **Kết luận**: Tồn tại ít nhất một điểm $x_0 \in \mathbb{R}$ thỏa mãn $f(x_0) = x_0$.
>
---

### Bài 2: Đơn Ánh Liên Tục Trên Khoảng Luôn Đơn Điệu Ngặt (GT 2026 Tuần 1)
**Đề bài**: Cho $f: (a, b) \to \mathbb{R}$ liên tục và là một đơn ánh. Chứng minh rằng $f$ đơn điệu ngặt trên $(a, b)$.

> [!hint]- Hướng dẫn
> 1. Giả sử phản chứng rằng $f$ không đơn điệu ngặt trên $(a, b)$.
> 2. Khi đó tồn tại ba điểm $x_1 < x_2 < x_3$ trong $(a, b)$ sao cho $f(x_2)$ không nằm trong khoảng giữa $f(x_1)$ và $f(x_3)$.
> 3. Tức là hoặc $f(x_2) > \max(f(x_1), f(x_3))$, hoặc $f(x_2) < \min(f(x_1), f(x_3))$.
> 4. Xét trường hợp $f(x_2) > \max(f(x_1), f(x_3))$:
>    - Đặt $M = \max(f(x_1), f(x_3))$. Chọn một giá trị thực $y_0$ nằm giữa $M$ và $f(x_2)$:
>      $$ M < y_0 < f(x_2) $$
>    - Vì $f(x_1) \le M < y_0 < f(x_2)$ và $f$ liên tục trên $[x_1, x_2]$, theo Định lý IVT tồn tại $c_1 \in (x_1, x_2)$ sao cho $f(c_1) = y_0$.
>    - Vì $f(x_3) \le M < y_0 < f(x_2)$ và $f$ liên tục trên $[x_2, x_3]$, theo Định lý IVT tồn tại $c_2 \in (x_2, x_3)$ sao cho $f(c_2) = y_0$.
> 5. Rõ ràng $c_1 < x_2 < c_2 \implies c_1 \neq c_2$, nhưng $f(c_1) = f(c_2) = y_0$.
> 6. Điều này mâu thuẫn trực tiếp với giả thiết $f$ là đơn ánh!
> 7. **Kết luận**: Hàm số $f$ bắt buộc phải đơn điệu ngặt trên $(a, b)$.
>
---

### Bài 3: Điểm Bất Động Duy Nhất Với Điều Kiện Giãn (GT 2026 Tuần 1)
**Đề bài**: Cho hàm số liên tục $f: [a, b] \to [a, b]$ thỏa mãn $|f(x) - f(y)| > |x - y|$ với mọi $x \neq y$. Chứng minh $f$ có duy nhất một điểm bất động.

> [!hint]- Hướng dẫn
> 1. **Sự tồn tại**: Vì $f: [a, b] \to [a, b]$ liên tục, đặt $g(x) = f(x) - x$.
>    Ta có $g(a) = f(a) - a \ge 0$ và $g(b) = f(b) - b \le 0$.
>    Theo Định lý IVT, tồn tại $x_0 \in [a, b]$ sao cho $g(x_0) = 0 \iff f(x_0) = x_0$.
> 2. **Tính duy nhất**:
>    Giả sử tồn tại hai điểm bất động phân biệt $x_1 \neq x_2$ trong $[a, b]$.
>    Khi đó $f(x_1) = x_1$ và $f(x_2) = x_2$.
>    Khoảng cách giữa hai ảnh:
>    $$ |f(x_1) - f(x_2)| = |x_1 - x_2| $$
>    Mặt khác theo giả thiết bài toán:
>    $$ |f(x_1) - f(x_2)| > |x_1 - x_2| $$
>    Suy ra $|x_1 - x_2| > |x_1 - x_2|$, mâu thuẫn vô lý!
> 3. **Kết luận**: Điểm bất động $x_0$ là duy nhất.
>
---

### Bài 4: Phản Ví Dụ Hàm Chu Kỳ 3 (GT 2026 Tuần 1)
**Đề bài**: Cho hàm liên tục $f: D \to D$ thỏa mãn $f(f(f(x))) = x$ với mọi $x \in D$. Có nhất thiết $f(x) = x$ không? Hãy tìm một phản ví dụ cụ thể.

> [!hint]- Hướng dẫn
> 1. Khẳng định: **Không nhất thiết** $f(x) = x$.
> 2. **Phản ví dụ 1 (Phép biến đổi phân tuyến tính)**:
>    Xét hàm số $f(x) = \frac{1}{1 - x}$ trên tập xác định $D = \mathbb{R} \setminus \{0, 1\}$.
>    - $f(f(x)) = \frac{1}{1 - \frac{1}{1-x}} = \frac{1 - x}{-x} = 1 - \frac{1}{x}$.
>    - $f(f(f(x))) = \frac{1}{1 - (1 - 1/x)} = \frac{1}{1/x} = x$.
>    Hàm $f(x) = \frac{1}{1-x}$ hoàn toàn khác hàm đồng nhất $f(x) = x$.
> 3. **Phản ví dụ 2 (Hình học đường tròn)**:
>    Xét đường tròn đơn vị $S^1$ trong mặt phẳng phức và ánh xạ $f(z) = e^{i 2\pi/3} z$ (phép quay một góc $120^\circ$).
>    Khi đó $f^3(z) = e^{i 2\pi} z = z$, nhưng $f(z) \neq z$ với mọi $z \in S^1$.
> 4. **Nhận xét bổ sung**: Nếu đề bài yêu cầu $f: \mathbb{R} \to \mathbb{R}$ liên tục trên toàn bộ $\mathbb{R}$ và đồng biến ngặt, thì mới suy ra $f(x) \equiv x$.
>
---

### Bài 5: Bất Đẳng Thức Tích Hàm $f(x)f(2x) \le 0$ (GT 2026 Tuần 1)
**Đề bài**: Cho hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x) f(2x) \le 0$ với mọi $x \in \mathbb{R}$. Chứng minh rằng $f(0) = 0$ và khảo sát tính chất của hàm số.

> [!hint]- Hướng dẫn
> 1. Thay $x = 0$ vào bất đẳng thức:
>    $$ f(0) f(2 \cdot 0) \le 0 \iff [f(0)]^2 \le 0 $$
>    Vì bình phương của một số thực luôn không âm, ta suy ra:
>    $$ f(0) = 0 $$
> 2. Với mọi $x \neq 0$:
>    Giả sử tồn tại $a > 0$ sao cho $f(a) > 0$.
>    Khi đó $f(2a) \le 0$.
>    - Nếu $f(2a) < 0$: Theo IVT, tồn tại $c_1 \in (a, 2a)$ sao cho $f(c_1) = 0$.
>    - Lặp lại cho dãy $a_k = a / 2^k$: Dãy $a_k \to 0$ và trên mỗi đoạn $[a/2^{k+1}, a/2^k]$ luôn tồn tại ít nhất một điểm triệt tiêu của $f$.
> 3. Tập các điểm không của $f$ có điểm tụ là $0$, khẳng định tính chất dao động quanh gốc tọa độ.
>
---

### Bài 6: Bất Đẳng Thức Hàm Co $f(x) \le f(\sin x)$ (GT 2026 Tuần 1 Trên lớp)
**Đề bài**: Cho hàm liên tục $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x) \le f(\sin x)$ với mọi $x \in \mathbb{R}$. Chứng minh $f$ là hàm hằng.

> [!hint]- Hướng dẫn
> 1. Đặt dãy lặp $x_0 = x$ và $x_{n+1} = \sin(x_n)$ với $n \ge 0$.
> 2. Áp dụng liên tiếp bất đẳng thức giả thiết:
>    $$ f(x) \le f(\sin x) \le f(\sin(\sin x)) \le \dots \le f(x_n) $$
> 3. Ta đã biết với mọi điểm xuất phát $x \in \mathbb{R}$, dãy lặp $\sin$ luôn hội tụ về điểm bất động duy nhất $0$:
>    $$ \lim_{n \to \infty} x_n = 0 $$
> 4. Vì $f$ liên tục tại $0$:
>    $$ f(x) \le \lim_{n \to \infty} f(x_n) = f\left(\lim_{n \to \infty} x_n\right) = f(0) \quad (\forall x \in \mathbb{R}) $$
> 5. Vậy $f(0)$ là giá trị lớn nhất của $f$ trên $\mathbb{R}$.
> 6. Với mọi $y \in [-1, 1]$, tồn tại $x \in [-\pi/2, \pi/2]$ sao cho $\sin x = y$.
>    Khi đó $f(x) \le f(\sin x) = f(y)$.
>    Kết hợp với việc $f(y) \le f(0)$ và tính liên tục trên toàn trục, suy ra $f(x) \equiv f(0)$ trên $\mathbb{R}$.
> 7. **Kết luận**: $f$ là hàm hằng.
>
---

### Bài 7: Định Lý Brouwer 1 Chiều Trên Đoạn $[0, 1]$ (Kỷ yếu 2018 GT Bảng A C1)
**Đề bài**: Cho $f: [0, 1] \to [0, 1]$ là hàm số liên tục. Chứng minh rằng tồn tại $c \in [0, 1]$ sao cho $f(c) = c$.

> [!hint]- Hướng dẫn
> 1. Xét hàm số $g(x) = f(x) - x$ trên $[0, 1]$.
> 2. Vì $f$ liên tục trên $[0, 1]$ nên $g$ liên tục trên $[0, 1]$.
> 3. Xét giá trị tại hai mút biên:
>    - Tại $x = 0$: $g(0) = f(0) - 0 = f(0)$. Vì $f([0, 1]) \subseteq [0, 1]$ nên $f(0) \ge 0 \implies g(0) \ge 0$.
>    - Tại $x = 1$: $g(1) = f(1) - 1$. Vì $f(1) \le 1$ nên $g(1) \le 0$.
> 4. Áp dụng Định lý Giá trị Trung gian (IVT):
>    - Nếu $g(0) = 0$ thì chọn $c = 0$.
>    - Nếu $g(1) = 0$ thì chọn $c = 1$.
>    - Nếu $g(0) > 0$ và $g(1) < 0$ thì $g(0) g(1) < 0$. Tồn tại $c \in (0, 1)$ sao cho $g(c) = 0$.
> 5. Trong mọi trường hợp luôn tồn tại $c \in [0, 1]$ sao cho $f(c) = c$.
>
---

### Bài 8: Không Tồn Tại Hàm Liên Tục Thỏa Mãn $f(f(x)) = -x$ (Kỷ yếu 2015 GT Bảng B C2)
**Đề bài**: Chứng minh rằng không tồn tại hàm số liên tục $f: \mathbb{R} \to \mathbb{R}$ sao cho $f(f(x)) = -x$ với mọi $x \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Giả sử tồn tại hàm liên tục $f$ thỏa mãn $f(f(x)) = -x$.
> 2. **Chứng minh $f$ là đơn ánh**:
>    Nếu $f(a) = f(b)$ thì $f(f(a)) = f(f(b)) \implies -a = -b \implies a = b$.
>    Vậy $f$ là đơn ánh trên $\mathbb{R}$.
> 3. **Tính đơn điệu ngặt**:
>    Vì $f$ liên tục và là đơn ánh trên toàn bộ $\mathbb{R}$, $f$ bắt buộc phải là hàm đơn điệu ngặt (đồng biến ngặt hoặc nghịch biến ngặt).
> 4. **Khảo sát hàm hợp $f \circ f$**:
>    - Nếu $f$ đồng biến ngặt: Hợp của hai hàm đồng biến ngặt là một hàm đồng biến ngặt. Do đó $f(f(x))$ phải là hàm đồng biến ngặt trên $\mathbb{R}$.
>    - Nếu $f$ nghịch biến ngặt: Hợp của hai hàm nghịch biến ngặt cũng là một hàm đồng biến ngặt (vì $x < y \implies f(x) > f(y) \implies f(f(x)) < f(f(y))$). Do đó $f(f(x))$ vẫn phải là hàm đồng biến ngặt trên $\mathbb{R}$.
> 5. Trong cả hai trường hợp, hàm $h(x) = f(f(x))$ đều bắt buộc phải là hàm **đồng biến ngặt** trên $\mathbb{R}$.
> 6. Tuy nhiên theo đề bài, $f(f(x)) = -x$ là một hàm **nghịch biến ngặt** trên $\mathbb{R}$!
> 7. Mâu thuẫn chứng tỏ không tồn tại hàm liên tục $f$ nào thỏa mãn.
>
---

### Bài 9: Phương Trình Hàm Cauchy Liên Tục Tại Một Điểm (Kỷ yếu 2022 GT Bảng A C1)
**Đề bài**: Cho hàm số $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $f(x + y) = f(x) + f(y)$ với mọi $x, y \in \mathbb{R}$. Giả sử $f$ liên tục tại điểm $x_0 = 0$. Chứng minh rằng $f(x) = c x$ với mọi $x \in \mathbb{R}$ ($c = f(1)$).

> [!hint]- Hướng dẫn
> 1. Với $x = y = 0 \implies f(0) = 0$.
> 2. Quy nạp: $f(n x) = n f(x)$ với mọi $n \in \mathbb{N}$ và mở rộng cho $m \in \mathbb{Z}$.
> 3. Với số hữu tỉ $r = p/q \in \mathbb{Q}$:
>    $$ f(1) = f\left(q \cdot \frac{1}{q}\right) = q f\left(\frac{1}{q}\right) \implies f\left(\frac{1}{q}\right) = \frac{1}{q} f(1) $$
>    $$ \implies f\left(\frac{p}{q}\right) = p f\left(\frac{1}{q}\right) = \frac{p}{q} f(1) = r f(1) $$
>    Vậy $f(r) = c r$ với mọi $r \in \mathbb{Q}$ ($c = f(1)$).
> 4. Tính liên tục toàn cục:
>    Với mọi $x \in \mathbb{R}$, ta có $\lim_{h \to 0} f(x + h) - f(x) = \lim_{h \to 0} f(h) = f(0) = 0$.
>    Hàm $f$ liên tục tại mọi điểm trên $\mathbb{R}$.
> 5. Do tập số hữu tỉ $\mathbb{Q}$ trù mật trong $\mathbb{R}$, với mọi $x \in \mathbb{R}$ tồn tại dãy số hữu tỉ $r_n \to x$.
>    Lấy giới hạn: $f(x) = \lim_{n \to \infty} f(r_n) = \lim_{n \to \infty} c r_n = c x$.
> 6. **Kết luận**: $f(x) = c x$ với mọi $x \in \mathbb{R}$.
>
---

### Bài 10: Nguyên Lý Ánh Xạ Co Banach (`bai giang ve ham so.pdf`)
**Đề bài**: Cho $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn $|f'(x)| \le \frac{1}{2}$ với mọi $x \in \mathbb{R}$. Chứng minh phương trình $f(x) = x$ có duy nhất một nghiệm thực $x^*$.

> [!hint]- Hướng dẫn
> 1. Theo Định lý Lagrange (Giá trị trung bình), với mọi $x, y \in \mathbb{R}$:
>    $$ |f(x) - f(y)| = |f'(\xi)| |x - y| \le \frac{1}{2} |x - y| $$
> 2. Vì hằng số co $k = 1/2 < 1$ và không gian $(\mathbb{R}, |\cdot|)$ là không gian metric đầy đủ, theo Nguyên lý Ánh xạ Co Banach:
>    - Tồn tại duy nhất điểm $x^* \in \mathbb{R}$ thỏa mãn $f(x^*) = x^*$.
>    - Dãy lặp Picard $x_{n+1} = f(x_n)$ hội tụ về $x^*$ với tốc độ cấp số nhân: $|x_n - x^*| \le \frac{(1/2)^n}{1 - 1/2} |x_1 - x_0| = \frac{1}{2^{n-1}} |x_1 - x_0|$.
> 3. **Kết luận**: Phương trình có nghiệm duy nhất.
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, KACZOR–NOWAK & BERKELEY)

### Bài 11 (⭐⭐⭐ — Putnam / Kaczor–Nowak): Hai hàm giao hoán trên $[0, 1]$? Phản ví dụ & Trường hợp đa thức
**Đề bài**: (a) Cho $f: [0, 1] \to [0, 1]$ liên tục và không giảm. Chứng minh $f$ có ít nhất một điểm bất động (Định lý Knaster–Tarski 1D — không cần liên tục!). (b) Cho $f, g: [0, 1] \to [0, 1]$ liên tục thỏa $f(g(x)) = g(f(x))$ và $f$ đơn điệu tăng; chứng minh tồn tại điểm bất động chung $x_0$ thỏa $f(x_0) = g(x_0) = x_0$? (Kiểm chứng khi $f$ có duy nhất điểm bất động).

> [!hint]- Hướng dẫn
> 1. (a) Đặt $S = \{x \in [0, 1] : f(x) \ge x\}$. Vì $0 \in S$ nên $S \ne \emptyset$; đặt $c = \sup S$. Với mọi $x \in S$, $x \le c \implies x \le f(x) \le f(c) \implies c \le f(c)$. Lại vì $f$ không giảm, $f(c) \le f(f(c)) \implies f(c) \in S \implies f(c) \le c$. Vậy $f(c) = c$ (không cần giả thiết liên tục!).
> 2. (b) Nếu $f$ có **duy nhất** điểm bất động $x_0$, thì $f(g(x_0)) = g(f(x_0)) = g(x_0)$, nên $g(x_0)$ cũng là điểm bất động của $f \implies g(x_0) = x_0$. (Lưu ý: với hai hàm liên tục giao hoán bất kỳ trên $[0, 1]$, định lý Boyce–Huneke 1969 chứng minh có phản ví dụ không có điểm bất động chung!).

### Bài 12 (⭐⭐⭐ — Putnam 1993 / IMC): Định lý dây cung nằm ngang (Universal Chord Theorem của Lévy)
**Đề bài**: Cho $f \in C[0, 1]$ thỏa $f(0) = f(1)$. Chứng minh rằng với mọi số nguyên dương $n$, tồn tại $c \in [0, 1 - 1/n]$ sao cho $f(c + 1/n) = f(c)$.

> [!hint]- Hướng dẫn
> 1. Xét hàm liên tục $g(x) = f(x + 1/n) - f(x)$ trên $[0, 1 - 1/n]$.
> 2. Lấy tổng rút gọn tại $n$ điểm chia đều $x_k = k/n$ ($k = 0, 1, \dots, n - 1$):
> $$\sum_{k=0}^{n-1} g\left(\frac{k}{n}\right) = \sum_{k=0}^{n-1}\left(f\left(\frac{k+1}{n}\right) - f\left(\frac{k}{n}\right)\right) = f(1) - f(0) = 0.$$
> 3. Do tổng bằng $0$, hoặc có $g(k/n) = 0$, hoặc tồn tại hai chỉ số sao cho $g(i/n) < 0 < g(j/n)$. Theo Định lý giá trị trung gian, tồn tại $c$ sao cho $g(c) = 0$.

### Bài 13 (⭐⭐⭐⭐ — IMC 2014): Hàm liên tục thỏa $f(f(x)) = x$ phải đơn điệu hoặc bằng $x$
**Đề bài**: Cho $f: \mathbb{R} \to \mathbb{R}$ liên tục thỏa $f(f(x)) = x$ với mọi $x \in \mathbb{R}$. Chứng minh hoặc $f(x) \equiv x$, hoặc $f$ giảm ngặt và có duy nhất một điểm bất động.

> [!hint]- Hướng dẫn
> 1. Vì $f(f(x)) = x$, $f$ là song ánh liên tục trên $\mathbb{R}$, nên $f$ phải đơn điệu ngặt (tăng ngặt hoặc giảm ngặt).
> 2. **Trường hợp 1 ($f$ tăng ngặt)**: nếu tồn tại $x_0$ có $f(x_0) > x_0$ thì do $f$ tăng ngặt, $x_0 = f(f(x_0)) > f(x_0) > x_0$, vô lý! Tương tự không thể có $f(x_0) < x_0$. Vậy $f(x) \equiv x$.
> 3. **Trường hợp 2 ($f$ giảm ngặt)**: hàm $g(x) = f(x) - x$ giảm ngặt liên tục. Lấy $a \in \mathbb{R}$ bất kỳ và đặt $b = f(a)$: ta có $g(a) = b - a$ và $g(b) = a - b = -g(a)$, nên $g(a)g(b) \le 0$. Theo Định lý giá trị trung gian, $g$ có duy nhất nghiệm $x_0 \implies f(x_0) = x_0$ duy nhất.

### Bài 14 (⭐⭐⭐⭐ — Putnam 1995 / Berkeley): Ánh xạ co lặp $f^k$ có duy nhất điểm bất động
**Đề bài**: Cho $(X, d)$ là không gian metric đầy đủ và $f: X \to X$ sao cho tồn tại số nguyên dương $m$ mà $f^m = f \circ \dots \circ f$ là ánh xạ co ($d(f^m(x), f^m(y)) \le c\,d(x,y)$ với $c < 1$). Chứng minh $f$ vẫn có duy nhất một điểm bất động (ví dụ: áp dụng cho phương trình tích phân Volterra!).

> [!hint]- Hướng dẫn
> 1. Theo nguyên lý ánh xạ co Banach, $f^m$ có duy nhất điểm bất động $x^* \in X$: $f^m(x^*) = x^*$.
> 2. Tác động $f$ vào hai vế: $f^m(f(x^*)) = f(f^m(x^*)) = f(x^*)$, chứng tỏ $f(x^*)$ cũng là điểm bất động của $f^m$.
> 3. Do tính duy nhất điểm bất động của $f^m$, suy ra $f(x^*) = x^*$. Mọi điểm bất động của $f$ hiển nhiên là điểm bất động của $f^m$, nên $x^*$ là duy nhất!

### Bài 15 (⭐⭐⭐⭐ — IMC / Kaczor–Nowak): Không tồn tại hàm liên tục $f: [0, 1] \to [0, 1]$ có đúng chu kỳ chẵn? — Định lý Sharkovsky cơ bản (chu kỳ 3 $\implies$ mọi chu kỳ)
**Đề bài**: Cho $f: \mathbb{R} \to \mathbb{R}$ liên tục có điểm chu kỳ $3$ ($a < b < c$ với $f(a) = b, f(b) = c, f(c) = a$). Chứng minh $f$ có ít nhất một điểm bất động trong $(b, c)$ và một điểm chu kỳ $2$ thực sự.

> [!hint]- Hướng dẫn
> 1. **Điểm bất động**: trên $[b, c]$, $f(b) = c > b$ và $f(c) = a < c$, nên $f(x) - x$ đổi dấu trên $[b, c] \implies \exists x^* \in (b, c)$ với $f(x^*) = x^*$.
> 2. **Chu kỳ $2$**: xét $I_1 = [a, b], I_2 = [b, c]$. Ta có $f(I_1) \supseteq [b, c] = I_2$ và $f(I_2) \supseteq [a, c] \supseteq I_1 \cup I_2$.
> 3. Do $f(I_1) \supseteq I_2$, chọn đoạn con $J_1 \subseteq I_1$ sao cho $f(J_1) = I_2$. Khi đó $f^2(J_1) = f(I_2) \supseteq I_1 \supseteq J_1$, nên $f^2$ có điểm bất động $p \in J_1 \subseteq [a, b]$. Vì $f(p) \in I_2 = [b, c]$ và $p \ne b$ (vì $f(b)=c \ne b$), suy ra $f(p) \ne p$, tức $p$ có chu kỳ đúng bằng $2$!

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Tồn tại điểm bất động trên $[a, b]$** | Định lý Brouwer 1D (IVT) | Đặt $g(x) = f(x) - x$, kiểm tra $g(a) \ge 0, g(b) \le 0$ |
| **Duy nhất điểm bất động** | Ánh xạ co Banach / Giãn khoảng cách | Khảo sát $\vert f(x) - f(y)\vert \le k \vert x - y\vert$ hoặc chứng minh $g$ đơn ánh |
| **Đơn ánh liên tục** | Tính chất hình học IVT | Chứng minh không thể đổi chiều đơn điệu (phản chứng) |
| **Hàm đối hợp $f(f(x)) = x$** | Tính đối hợp & đơn điệu | Đơn ánh liên tục $\implies$ đơn điệu ngặt; đồng biến thì $f(x) \equiv x$ |
| **Phương trình $f(f(x)) = -x$** | Tính chẵn lẻ của phép hợp | $f \circ f$ luôn đồng biến ngặt, mâu thuẫn với $-x$ |
| **Bất đẳng thức hàm lặp $f(x) \le f(g(x))$** | Dãy số điểm bất động hút | Lặp $n$ lần đưa về giới hạn điểm bất động hút $x^*$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |
| Bài 6 | | | | | | |
| Bài 7 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Bỏ qua bước kiểm tra $f([a, b]) \subseteq [a, b]$ | Không để ý miền giá trị của hàm số | Luôn kiểm tra $f(a) \ge a$ và $f(b) \le b$ trước khi dùng IVT |
| 2 | Kết luận vội $f(f(x)) = x \implies f(x) = x$ | Quên trường hợp hàm nghịch biến | Phải xét riêng hai trường hợp hàm tăng và hàm giảm |
| 3 | Nhầm rằng $f(f(f(x))) = x$ buộc $f(x) = x$ | Bỏ qua các phép quay góc $120^\circ$ | Ghi nhớ phản ví dụ $f(x) = \frac{1}{1-x}$ |
| 4 | Dùng Banach khi $k = 1$ | Nhầm lẫn giữa co ngặt và không giãn | Co ngặt bắt buộc $k < 1$ cố định; nếu $k = 1$ không dùng được Banach |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số $f: [a, b] \to [a, b]$ liên tục và thỏa mãn điều kiện:
> $$ |f(x) - f(y)| \le |x - y| \quad (\forall x, y \in [a, b]) $$
> Chứng minh rằng tập các điểm bất động của $f$, ký hiệu $F = \{ x \in [a, b] \mid f(x) = x \}$, là một đoạn đóng không rỗng trong $[a, b]$.
> 
> **Lời giải**:
> 1. **Chứng minh tập $F$ không rỗng ($F \neq \emptyset$)**:
>    - Vì $f: [a, b] \to [a, b]$ là hàm số liên tục trên đoạn đóng $[a, b]$, theo Định lý Điểm Bất Động Brouwer 1 chiều, tồn tại ít nhất một điểm $x_0 \in [a, b]$ sao cho $f(x_0) = x_0$.
>    - Do đó $x_0 \in F$, suy ra $F \neq \emptyset$.
> 
> 2. **Chứng minh tập $F$ là tập đóng**:
>    - Xét hàm số $g(x) = f(x) - x$ trên $[a, b]$.
>    - Vì $f$ liên tục nên $g$ liên tục trên $[a, b]$.
>    - Tập $F$ chính là tạo ảnh của tập đóng $\{0\}$ qua ánh xạ liên tục $g$:
>      $$ F = g^{-1}(\{0\}) $$
>    - Do $\{0\}$ là tập đóng trong $\mathbb{R}$ và $g$ liên tục, $F$ là một tập con đóng của $[a, b]$.
> 
> 3. **Chứng minh tập $F$ là tập lồi (tức là một khoảng)**:
>    - Giả sử $x_1, x_2 \in F$ với $x_1 < x_2$. Ta cần chứng minh với mọi $x \in [x_1, x_2]$, ta đều có $x \in F$.
>    - Thật vậy, vì $x_1, x_2 \in F$, ta có $f(x_1) = x_1$ và $f(x_2) = x_2$.
>    - Với mọi $x \in (x_1, x_2)$, theo giả thiết không giãn của đề bài:
>      $$ |f(x) - f(x_1)| \le |x - x_1| = x - x_1 \implies f(x) - x_1 \le x - x_1 \implies f(x) \le x $$
>      $$ |f(x_2) - f(x)| \le |x_2 - x| = x_2 - x \implies x_2 - f(x) \le x_2 - x \implies f(x) \ge x $$
>    - Kết hợp cả hai bất đẳng thức:
>      $$ x \le f(x) \le x \implies f(x) = x $$
>    - Điều này chứng minh $x \in F$ với mọi $x \in [x_1, x_2]$.
>    - Do đó tập $F$ liên thông và lồi trong $\mathbb{R}$.
> 
> 4. **Kết luận**:
>    - Tập $F$ là tập con đóng, bị chặn và lồi không rỗng của $\mathbb{R}$.
>    - Do đó $F$ là một điểm đơn lẻ $\{x_0\}$ hoặc một đoạn đóng $[c, d] \subseteq [a, b]$.
> 
> **Kết luận**: Tập các điểm bất động của $f$ là một đoạn đóng không rỗng.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Fixed-Point]]
- **Chuyên đề Phương trình hàm**: [[Pattern-GT-Functional-Equation]]
- **Chuyên đề Không gian Metric & Compact**: [[Pattern-GT-Metric-Compact]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
