---
title: "[Pattern-Ex] Phức biến - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/phuc-bien
aliases:
  - "[Pattern-Ex] Phức biến"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Complex-Analysis]]"
  - "[[Pattern-GT-Complex-Residue]]"
priority: advanced
study_status: todo
---

# 🎯 PHỨC BIẾN - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài → Chấm điểm → Điền cột "Sai/Đúng" → Ghi chú lỗi → Ôn tập ngắt quãng (spaced repetition).
> **Mục tiêu**: Giải được bài OLP phức biến trong 20-25 phút không tra tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|--------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 4 | Tích phân hữu tỷ trên $\mathbb{R}$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=15\|Giải tích tuần 4 (Tích phân).pdf]] | 15 | ⭐⭐ | | | $\int_{-\infty}^\infty \frac{dx}{x^2+1}$ |
| 2 | GT 2026 Tuần 4 | Tích phân lượng giác $[0, 2\pi]$ | [[olympic notes/2026/pdf_sources/Giải tích tuần 4 (Tích phân).pdf#page=16\|Giải tích tuần 4 (Tích phân).pdf]] | 16 | ⭐⭐⭐ | | | $\int_0^{2\pi} \frac{d\theta}{5+4\cos\theta}$ |
| 3 | Kỷ yếu 2023 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=18\|OTSV2023_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Định lý thặng dư hai cực điểm |
| 4 | Kỷ yếu 2022 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=26\|OTSV2022_Ky_yeu.pdf]] | 26 | ⭐⭐⭐ | | | Khai triển chuỗi Laurent đa vùng |
| 5 | Kỷ yếu 2019 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=18\|OTSV2019_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Ánh xạ bảo giác nửa đĩa lên đĩa đơn vị |
| 6 | Kỷ yếu 2018 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=18\|OTSV2018_Ky_yeu.pdf]] | 18 | ⭐⭐⭐ | | | Đếm nghiệm bằng định lý Rouché |
| 7 | `Tai Lieu Giai Tich.pdf` | Bài tập chương 9 | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=90\|Tai Lieu Giai Tich.pdf]] | 90 | ⭐⭐ | | | Tổng hợp thặng dư & ánh xạ |
| 8 | OLP Kinh điển | Tích phân Dirichlet | Tuyển tập OLP | - | ⭐⭐⭐ | | | $\int_0^\infty \frac{\sin x}{x} dx$ (tránh kỳ dị tại 0) |
| 9 | OLP Nâng cao | Tích phân Mellin | Tuyển tập OLP | - | ⭐⭐⭐⭐ | | | $\int_0^\infty \frac{x^{p-1}}{1+x} dx$ (Contour chìa khóa) |
| 10 | Cơ sở | Phân loại điểm kỳ dị | Giáo trình phức | - | ⭐⭐ | | | $e^{1/z}, \frac{\sin z}{z}, \frac{1}{z(z-1)}$ |
| 11 | Berkeley | Định lý Liouville mở rộng cho hàm nguyên tăng đa thức | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Ahlfors / Berkeley | Bổ đề Schwarz và tự đẳng cấu đĩa đơn vị $\mathbb{D}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Stein–Shakarchi | Định lý đồng nhất (Identity Theorem) cho hàm chỉnh hình | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Berkeley | Tính chất hàm điều hòa liên hợp qua Cauchy–Riemann | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam / Ahlfors | Định lý Casorati–Weierstrass cho điểm kỳ dị cốt yếu | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT CHO TỪNG BÀI

### Bài 1: $\int_{-\infty}^\infty \frac{dx}{x^2+1}$ (GT 2026 Tuần 4)
> [!hint]- Hướng dẫn
> - Xét hàm phức $f(z) = \frac{1}{z^2+1} = \frac{1}{(z-i)(z+i)}$.
> - Cực điểm đơn: $z = \pm i$. Nằm ở nửa mặt phẳng trên: $z = i$.
> - Contour: $[-R, R] \cup C_R$ với $C_R = \{Re^{i\theta} : \theta \in [0, \pi]\}$.
> - Tính thặng dư tại $z = i$:
>   $$ \text{Res}(f, i) = \lim_{z \to i} (z - i) \frac{1}{(z-i)(z+i)} = \frac{1}{2i} $$
> - Theo định lý thặng dư:
>   $$ \oint_{\Gamma_R} f(z) dz = 2\pi i \cdot \frac{1}{2i} = \pi $$
> - Đánh giá trên $C_R$: $|f(z)| \le \frac{1}{R^2-1}$, độ dài $\pi R \Rightarrow |\int_{C_R}| \le \frac{\pi R}{R^2-1} \to 0$ khi $R \to \infty$.
> - **Kết luận**: $I = \pi$.

### Bài 2: $\int_0^{2\pi} \frac{d\theta}{5+4\cos\theta}$ (GT 2026 Tuần 4)
> [!hint]- Hướng dẫn
> - Đặt $z = e^{i\theta}$, $dz = i e^{i\theta} d\theta \Rightarrow d\theta = \frac{dz}{iz}$.
> - $\cos\theta = \frac{z + z^{-1}}{2} = \frac{z^2+1}{2z}$.
> - Biến đổi tích phân về đường tròn đơn vị $\gamma: |z|=1$:
>   $$ I = \oint_{|z|=1} \frac{1}{5 + 4\frac{z^2+1}{2z}} \frac{dz}{iz} = \frac{1}{i} \oint_{|z|=1} \frac{dz}{2z^2 + 5z + 2} $$
> - Phân tích mẫu số: $2z^2 + 5z + 2 = (2z + 1)(z + 2)$.
> - Các cực điểm đơn: $z_1 = -1/2$, $z_2 = -2$.
> - Chỉ có $z_1 = -1/2$ nằm bên trong đường tròn $|z|=1$.
> - Tính thặng dư:
>   $$ \text{Res}\left( \frac{1}{2z^2+5z+2}, -\frac{1}{2} \right) = \left. \frac{1}{4z + 5} \right|_{z=-1/2} = \frac{1}{-2 + 5} = \frac{1}{3} $$
> - Tích phân: $I = \frac{1}{i} \cdot 2\pi i \cdot \frac{1}{3} = \frac{2\pi}{3}$.
> - **Kết luận**: $I = \frac{2\pi}{3}$.

### Bài 3: Kỷ yếu 2023 - $\int_{-\infty}^\infty \frac{x^2}{(x^2+1)(x^2+4)} dx$
> [!hint]- Hướng dẫn
> - Hàm $f(z) = \frac{z^2}{(z^2+1)(z^2+4)}$ có bậc mẫu $\ge$ bậc tử $+ 2$ ($4 \ge 2+2$), thỏa mãn bổ đề ước lượng.
> - Các cực điểm trong nửa mặt phẳng trên: $z = i$ và $z = 2i$ (đều là cực điểm đơn).
> - Thặng dư tại $z = i$:
>   $$ \text{Res}(f, i) = \left. \frac{z^2}{2z(z^2+4)} \right|_{z=i} = \frac{i^2}{2i(i^2+4)} = \frac{-1}{6i} = \frac{i}{6} $$
> - Thặng dư tại $z = 2i$:
>   $$ \text{Res}(f, 2i) = \left. \frac{z^2}{(z^2+1) \cdot 2z} \right|_{z=2i} = \frac{(2i)^2}{((2i)^2+1) \cdot 4i} = \frac{-4}{-3 \cdot 4i} = \frac{1}{3i} = -\frac{i}{3} $$
> - Tổng các thặng dư: $\frac{i}{6} - \frac{i}{3} = -\frac{i}{6}$.
> - Tích phân: $I = 2\pi i \left(-\frac{i}{6}\right) = \frac{\pi}{3}$.
> - **Kết luận**: $I = \frac{\pi}{3}$.

### Bài 4: Kỷ yếu 2022 - Chuỗi Laurent của $f(z) = \frac{1}{z(z-2)}$
> [!hint]- Hướng dẫn
> - Phân tích thành phân thức đơn giản: $f(z) = \frac{1}{2}\left( \frac{1}{z-2} - \frac{1}{z} \right)$.
> - **Vùng 1: $0 < |z| < 2$**:
>   - Số hạng $-\frac{1}{2z}$ giữ nguyên (thuộc phần chính).
>   - Khai triển $\frac{1}{z-2} = -\frac{1}{2} \frac{1}{1 - z/2} = -\frac{1}{2} \sum_{n=0}^\infty \left(\frac{z}{2}\right)^n = -\sum_{n=0}^\infty \frac{z^n}{2^{n+1}}$.
>   - Kết hợp: $f(z) = -\frac{1}{2z} - \sum_{n=0}^\infty \frac{z^n}{2^{n+2}}$.
> - **Vùng 2: $|z| > 2$**:
>   - Khai triển theo lũy thừa của $1/z$:
>     $$ \frac{1}{z-2} = \frac{1}{z} \frac{1}{1 - 2/z} = \frac{1}{z} \sum_{n=0}^\infty \left(\frac{2}{z}\right)^n = \sum_{n=0}^\infty \frac{2^n}{z^{n+1}} $$
>   - Kết hợp: $f(z) = \frac{1}{2} \left[ \sum_{n=0}^\infty \frac{2^n}{z^{n+1}} - \frac{1}{z} \right] = \sum_{n=1}^\infty \frac{2^{n-1}}{z^{n+1}} = \frac{1}{z^2} + \frac{2}{z^3} + \frac{4}{z^4} + \dots$

### Bài 5: Kỷ yếu 2019 - Ánh xạ bảo giác nửa đĩa đơn vị
> [!hint]- Hướng dẫn
> - Miền ban đầu: $D^+ = \{z \in \mathbb{C} : |z| < 1, \text{Im}(z) > 0\}$.
> - Bước 1: Ánh xạ $w_1 = \left( \frac{1+z}{1-z} \right)^2$.
>   - Phép biến đổi Möbius $u = \frac{1+z}{1-z}$ biến nửa đĩa đơn vị thành góc phần tư thứ nhất $\{u : \text{Re}(u) > 0, \text{Im}(u) > 0\}$.
>   - Ánh xạ $w_1 = u^2$ mở rộng góc phần tư thứ nhất thành nửa mặt phẳng trên $\mathbb{H} = \{w_1 : \text{Im}(w_1) > 0\}$.
> - Bước 2: Dùng ánh xạ Cayley biến nửa mặt phẳng trên thành đĩa đơn vị:
>   $$ w = \frac{w_1 - i}{w_1 + i} $$
> - Hợp thành hai ánh xạ cho ta kết quả bảo giác mong muốn.

### Bài 6: Kỷ yếu 2018 - Định lý Rouché đếm nghiệm
> [!hint]- Hướng dẫn
> - Phương trình: $z^5 + 3z + 1 = 0$ trong miền $|z| < 1$.
> - Trên đường tròn $|z| = 1$:
>   - Chọn $f(z) = 3z$ (hoặc $3z+1$) và phần còn lại $g(z) = z^5 + 1$ (hoặc $z^5$).
>   - Xét $f(z) = 3z$, $g(z) = z^5 + 1$.
>   - Trên $|z|=1$: $|f(z)| = 3|z| = 3$.
>   - $|g(z)| = |z^5 + 1| \le |z|^5 + 1 = 2$.
>   - Vì $|g(z)| < |f(z)|$ ngặt trên toàn bộ biên $|z|=1$, theo định lý Rouché, hàm $f(z) + g(z) = z^5 + 3z + 1$ có cùng số nghiệm với $f(z) = 3z$ trong $|z| < 1$.
>   - $f(z) = 3z$ có đúng 1 nghiệm là $z = 0$.
> - **Kết luận**: Phương trình có đúng **1 nghiệm** trong đĩa đơn vị $|z| < 1$.

### Bài 8: Tích phân Dirichlet $\int_0^\infty \frac{\sin x}{x} dx$ (Tránh kỳ dị tại 0)
> [!hint]- Hướng dẫn
> - Hàm $\frac{\sin x}{x}$ là hàm chẵn, do đó $\int_0^\infty \frac{\sin x}{x} dx = \frac{1}{2} \int_{-\infty}^\infty \frac{\sin x}{x} dx$.
> - Xét hàm phức $f(z) = \frac{e^{iz}}{z}$. Điểm $z=0$ là cực điểm đơn trên trục thực.
> - Contour thụt lề (Indented contour): Gồm đoạn $[-R, -\epsilon]$, nửa đường tròn nhỏ $C_\epsilon$ đi theo chiều kim đồng hồ quanh 0, đoạn $[\epsilon, R]$, và nửa đường tròn lớn $C_R$ ngược chiều kim đồng hồ.
> - Bên trong contour không có cực điểm nào: $\oint f(z) dz = 0$.
> - Khi $\epsilon \to 0$, tích phân trên nửa đường tròn nhỏ ngược chiều:
>   $$ \lim_{\epsilon \to 0} \int_{C_\epsilon} \frac{e^{iz}}{z} dz = -i\pi \text{Res}(f, 0) = -i\pi \cdot 1 = -i\pi $$
> - Khi $R \to \infty$, theo bổ đề Jordan, tích phân trên $C_R \to 0$.
> - Suy ra: $\text{v.p.} \int_{-\infty}^\infty \frac{e^{ix}}{x} dx - i\pi = 0 \Rightarrow \int_{-\infty}^\infty \frac{\sin x}{x} dx = \pi$.
> - **Kết luận**: $\int_0^\infty \frac{\sin x}{x} dx = \frac{\pi}{2}$.

### Bài 9: Tích phân Mellin $\int_0^\infty \frac{x^{p-1}}{1+x} dx$ (Contour chìa khóa)
> [!hint]- Hướng dẫn
> - Với $0 < p < 1$, xét hàm đa trị $f(z) = \frac{z^{p-1}}{1+z}$ với vết cắt nhánh $[0, \infty)$ và quy ước góc $\arg z \in [0, 2\pi)$.
> - Contour chìa khóa (Keyhole contour):
>   - Nhánh trên vết cắt: $z = x e^{i0} \Rightarrow f(z) = \frac{x^{p-1}}{1+x}$.
>   - Nhánh dưới vết cắt: $z = x e^{i2\pi} \Rightarrow f(z) = \frac{x^{p-1} e^{i2\pi(p-1)}}{1+x} = \frac{x^{p-1} e^{i2\pi p}}{1+x}$.
>   - Tích phân dọc hai mép: $\left( 1 - e^{i2\pi p} \right) \int_0^\infty \frac{x^{p-1}}{1+x} dx$.
> - Cực điểm bên trong: $z = -1 = e^{i\pi}$.
> - Thặng dư tại $z = -1$: $\text{Res}(f, -1) = (e^{i\pi})^{p-1} = e^{i\pi(p-1)} = -e^{i\pi p}$.
> - Định lý thặng dư:
>   $$ \left( 1 - e^{i2\pi p} \right) I = 2\pi i \left( -e^{i\pi p} \right) \Rightarrow I = \frac{2\pi i e^{i\pi p}}{e^{i2\pi p} - 1} = \frac{2\pi i}{e^{i\pi p} - e^{-i\pi p}} = \frac{\pi}{\sin(\pi p)} $$
> - **Kết luận**: $I = \frac{\pi}{\sin(\pi p)}$.
>
---

## 2B. BÀI TẬP MỞ RỘNG (AHLFORS, STEIN–SHAKARCHI, BERKELEY & PUTNAM)

### Bài 11 (⭐⭐⭐ — Berkeley): Định lý Liouville mở rộng cho hàm nguyên tăng đa thức
**Đề bài**: Cho hàm nguyên $f: \mathbb{C} \to \mathbb{C}$ thỏa mãn $|f(z)| \le A + B|z|^k$ với mọi $z \in \mathbb{C}$ ($k \in \mathbb{Z}_{\ge 0}$). Chứng minh $f$ là đa thức bậc không quá $k$.

> [!hint]- Hướng dẫn
> 1. Với mọi $n > k$ và mọi bán kính $R > 0$, theo bất đẳng thức Cauchy cho hệ số Taylor tại $0$:
> $$|a_n| = \frac{|f^{(n)}(0)|}{n!} \le \frac{\max_{|z|=R} |f(z)|}{R^n} \le \frac{A + B R^k}{R^n}.$$
> 2. Cho $R \to +\infty$: vì $n > k$, vế phải tiến về $0$, suy ra $a_n = 0$ với mọi $n > k$. Vậy $f(z) = \sum_{n=0}^k a_n z^n$.

### Bài 12 (⭐⭐⭐ — Ahlfors / Berkeley): Bổ đề Schwarz và tự đẳng cấu đĩa đơn vị $\mathbb{D}$
**Đề bài**: Cho $f: \mathbb{D} \to \mathbb{D}$ chỉnh hình thỏa $f(0) = 0$. Chứng minh $|f(z)| \le |z|$ với mọi $z \in \mathbb{D}$ và $|f'(0)| \le 1$; dấu bằng tại một điểm $z_0 \ne 0$ (hoặc $|f'(0)|=1$) xảy ra $\iff f(z) = e^{i\theta} z$.

> [!hint]- Hướng dẫn
> 1. Đặt $g(z) = f(z)/z$ với $z \ne 0$ và $g(0) = f'(0)$. Vì $f(0) = 0$, $g$ chỉnh hình trên $\mathbb{D}$.
> 2. Với mọi $r \in (0, 1)$, trên đường tròn $|z| = r$ ta có $|g(z)| = \frac{|f(z)|}{r} \le \frac{1}{r}$. Theo Nguyên lý mô-đun cực đại, $|g(z)| \le \frac{1}{r}$ với mọi $|z| \le r$.
> 3. Cho $r \to 1^-$ thu được $|g(z)| \le 1$ trên $\mathbb{D}$, tức $|f(z)| \le |z|$ và $|f'(0)| = |g(0)| \le 1$. Nếu dấu bằng xảy ra tại điểm trong, theo Nguyên lý mô-đun cực đại $g \equiv e^{i\theta}$.

### Bài 13 (⭐⭐⭐⭐ — Stein–Shakarchi): Định lý đồng nhất (Identity Theorem) cho hàm chỉnh hình
**Đề bài**: Cho $f$ chỉnh hình trên đĩa đơn vị $\mathbb{D}$ thỏa mãn $f\left(\frac{1}{n}\right) = \frac{1}{n^2 + 1}$ với mọi $n \ge 2$. Có tồn tại hàm $f$ như vậy không? Nếu có hãy tìm công thức tường minh; nếu thay bằng $f\left(\frac{1}{n}\right) = \frac{(-1)^n}{n}$ thì sao?

> [!hint]- Hướng dẫn
> 1. Trường hợp 1: xét $g(z) = \frac{z^2}{1 + z^2}$ chỉnh hình trên $\mathbb{D}$ (hai cực $\pm i$ nằm trên biên $|z|=1$). Vì $f(1/n) = g(1/n)$ trên tập có điểm tụ $0 \in \mathbb{D}$, theo Định lý đồng nhất ta bắt buộc có $f(z) = \frac{z^2}{1+z^2}$ với mọi $z \in \mathbb{D}$.
> 2. Trường hợp 2: không tồn tại! Vì trên dãy chẵn $f(1/(2k)) = \frac{1}{2k} \implies f(z) \equiv z$, nhưng trên dãy lẻ $f(1/(2k+1)) = -\frac{1}{2k+1} \implies f(z) \equiv -z$, mâu thuẫn!

### Bài 14 (⭐⭐⭐⭐ — Berkeley): Tính chất hàm điều hòa liên hợp qua Cauchy–Riemann
**Đề bài**: Cho $u(x, y) = e^x(x\cos y - y\sin y)$. Chứng minh $u$ điều hòa trên $\mathbb{R}^2$, tìm hàm điều hòa liên hợp $v(x, y)$ với $v(0, 0) = 0$, và biểu diễn $f(z) = u + iv$ theo $z$.

> [!hint]- Hướng dẫn
> 1. Kiểm tra $u_{xx} + u_{yy} = 0$ trực tiếp (hoặc nhận ra $u = \operatorname{Re}(z e^z)$).
> 2. Dùng phương trình Cauchy–Riemann $v_y = u_x = e^x((x+1)\cos y - y\sin y)$, tích phân theo $y$: $v(x, y) = e^x(x\sin y + y\cos y) + h(x)$.
> 3. Đối chiếu $v_x = -u_y$ cho $h'(x) = 0$; từ $v(0, 0) = 0 \implies h \equiv 0$. Vậy $f(z) = u + iv = z e^z$.

### Bài 15 (⭐⭐⭐⭐ — Putnam / Ahlfors): Định lý Casorati–Weierstrass cho điểm kỳ dị cốt yếu
**Đề bài**: Chứng minh nếu $z_0$ là điểm kỳ dị cốt yếu (essential singularity) của $f$ trên $B(z_0, r) \setminus \{z_0\}$, thì với mọi $0 < \delta < r$, ảnh $f(B(z_0, \delta) \setminus \{z_0\})$ trù mật trong $\mathbb{C}$.

> [!hint]- Hướng dẫn
> 1. Giả sử phản chứng tồn tại $w \in \mathbb{C}$ và $\varepsilon > 0$ sao cho $|f(z) - w| \ge \varepsilon$ trên $B(z_0, \delta) \setminus \{z_0\}$.
> 2. Xét $g(z) = \frac{1}{f(z) - w}$: khi đó $g$ chỉnh hình và bị chặn ($|g(z)| \le 1/\varepsilon$) trên $B(z_0, \delta) \setminus \{z_0\}$, nên theo Định lý Riemann $z_0$ là điểm kỳ dị khử được của $g$.
> 3. Do đó $f(z) = w + \frac{1}{g(z)}$ chỉ có thể có điểm kỳ dị khử được (nếu $g(z_0) \ne 0$) hoặc cực điểm (nếu $g(z_0) = 0$), mâu thuẫn giả thiết $z_0$ là kỳ dị cốt yếu!

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Dấu hiệu đặc trưng | Phương pháp giải quyết | Mức độ |
|---------------|-------------------|------------------------|--------|
| **Tích phân lượng giác** | $\int_0^{2\pi} R(\cos\theta, \sin\theta) d\theta$ | Đặt $z = e^{i\theta}$, chuyển thành tích phân trên $\vert z\vert=1$ | ⭐⭐ |
| **Tích phân hữu tỷ trên $\mathbb{R}$** | $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} dx$ ($\deg Q \ge \deg P + 2$) | Semicircle nửa mặt phẳng trên, tính thặng dư tại các cực điểm $\text{Im}(z) > 0$ | ⭐⭐ |
| **Tích phân Fourier** | $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} \cos(ax) dx$ | Xét $e^{iaz}$, áp dụng Bổ đề Jordan, lấy phần thực $\text{Re}$ | ⭐⭐⭐ |
| **Kỳ dị trên trục tích phân** | Cực điểm tại 0 hoặc trên trục thực | Đường cong thụt lề (Indented contour), thặng dư góc nửa chu kỳ $-\pi i \text{Res}$ | ⭐⭐⭐ |
| **Hàm đa trị (lũy thừa vô tỷ)** | $\int_0^\infty x^{\alpha} R(x) dx$ | Contour chìa khóa (Keyhole), tách 2 bờ vết cắt nhánh $[0, \infty)$ | ⭐⭐⭐⭐ |
| **Khai triển chuỗi Laurent** | Khai triển quanh điểm kỳ dị theo từng miền vành khăn | Đưa về chuỗi hình học $\frac{1}{1-w} = \sum w^n$ thỏa $\vert w\vert < 1$ | ⭐⭐⭐ |
| **Đếm số nghiệm** | Số nghiệm đa thức trong miền tròn/vành khăn | Định lý Rouché: chọn hàm trội $\vert f\vert > \vert g\vert$ trên biên | ⭐⭐⭐ |
| **Ánh xạ bảo giác** | Đưa miền hình học này về hình học khác | Phép biến đổi Möbius $\frac{az+b}{cz+d}$, ánh xạ lũy thừa, hàm mũ | ⭐⭐⭐ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT | Tên bài | Lần 1 (Học mới) | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p, không tra sách) |
|-----|---------|-----------------|-----------------|-----------------|------------------|----------------------------------|
| 1 | $\int_{-\infty}^\infty \frac{dx}{x^2+1}$ | | | | | |
| 2 | $\int_0^{2\pi} \frac{d\theta}{5+4\cos\theta}$ | | | | | |
| 3 | Tích phân OLP 2023 | | | | | |
| 4 | Chuỗi Laurent đa vùng | | | | | |
| 5 | Ánh xạ bảo giác nửa đĩa | | | | | |
| 6 | Đếm nghiệm Rouché | | | | | |
| 7 | Tích phân Dirichlet | | | | | |
| 8 | Tích phân Mellin | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT bài | Lỗi sai mắc phải | Nguyên nhân gốc rễ | Cách khắc phục triệt để | Đã sửa xong? |
|---------|------------------|---------------------|--------------------------|--------------|
| | | | | ☐ |
| | | | | ☐ |
| | | | | ☐ |

---

## 6. MẪU TRÌNH BÀY LỜI GIẢI CHUẨN OLP

> **Mẫu trình bày thi OLP**:
> **Bài toán**: Tính tích phân $I = \int_{-\infty}^\infty \frac{P(x)}{Q(x)} dx$.
> 
> **Lời giải**:
> 1. **Xét hàm phức mở rộng**: Đặt $f(z) = \frac{P(z)}{Q(z)}$. Hàm $f(z)$ là hàm phân hình trên $\mathbb{C}$.
> 2. **Chọn contour tích phân**: Xét đường cong kín $\Gamma_R = [-R, R] \cup C_R$ định hướng dương, với $C_R = \{Re^{i\theta} : \theta \in [0, \pi]\}$.
> 3. **Xác định các cực điểm**: Giải phương trình $Q(z) = 0$. Các cực điểm nằm trong nửa mặt phẳng trên ($\text{Im}(z) > 0$) là $z_1, z_2, \dots, z_k$.
> 4. **Tính thặng dư**:
>    - Tại cực điểm đơn $z_j$: $\text{Res}(f, z_j) = \frac{P(z_j)}{Q'(z_j)} = \dots$
>    - Tổng các thặng dư: $\sum_{j=1}^k \text{Res}(f, z_j) = \dots$
> 5. **Áp dụng định lý thặng dư Cauchy**:
>    $$ \oint_{\Gamma_R} f(z) dz = 2\pi i \sum_{j=1}^k \text{Res}(f, z_j) = \dots $$
> 6. **Đánh giá tích phân trên cung $C_R$**:
>    Vì $\deg Q \ge \deg P + 2$, tồn tại hằng số $M > 0$ sao cho $|f(z)| \le \frac{M}{R^2}$ với mọi $z \in C_R$.
>    $$ \left| \int_{C_R} f(z) dz \right| \le \frac{M}{R^2} \cdot \pi R = \frac{\pi M}{R} \xrightarrow{R \to \infty} 0 $$
> 7. **Kết luận**:
>    Cho $R \to \infty$, ta được:
>    $$ I = \int_{-\infty}^\infty \frac{P(x)}{Q(x)} dx = 2\pi i \sum_{j=1}^k \text{Res}(f, z_j) = \dots $$

---

## 7. LIÊN KẾT TÀI LIỆU

- **File lý thuyết**: [[Pattern-GT-Complex-Analysis]]
- **Chuyên đề thặng dư**: [[Pattern-GT-Complex-Residue]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]