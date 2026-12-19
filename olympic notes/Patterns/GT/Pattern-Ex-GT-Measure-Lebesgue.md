---
title: "[Pattern-Ex] Đo lường & Lebesgue - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/do-luong
aliases:
  - "[Pattern-Ex] Đo lường & Lebesgue"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Measure-Lebesgue]]"
priority: advanced
study_status: todo
---

# 🎯 ĐO LƯỜNG & LEBESGUE - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài → Chấm điểm → Điền cột "Sai/Đúng" → Ghi chú lỗi → Review theo spaced repetition.
> **Mục tiêu**: Giải được trong 20-25 phút không tra tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Bài | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|-----|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 4 | MCT cơ bản | *(Chưa có PDF: `Giải tích trên lớp tuần 4 (Đo lường Lebesgue).pdf`)* | 3 | ⭐⭐ | | | $\lim \int f_n$, $f_n \uparrow$ |
| 2 | GT 2026 Tuần 5 | DCT cơ bản | *(Chưa có PDF: `Giải tích trên lớp tuần 5 (Đo lường Lebesgue tiếp).pdf`)* | 4 | ⭐⭐⭐ | | | Tìm hàm chặn $g \in L^1$ |
| 3 | GT 2026 Tuần 5 | Fatou lemma | *(Chưa có PDF: `Giải tích trên lớp tuần 5 (Đo lường Lebesgue tiếp).pdf`)* | 6 | ⭐⭐ | | | Bất đẳng thức $\int \liminf \le \liminf \int$ |
| 4 | Kỷ yếu 2023 | Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=16\|OTSV2023_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | DCT + Fubini |
| 5 | Kỷ yếu 2022 | Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=22\|OTSV2022_Ky_yeu.pdf]] | 22 | ⭐⭐⭐⭐ | | | L^p spaces, Hölder, Minkowski |
| 6 | Kỷ yếu 2019 | Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=14\|OTSV2019_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Fubini-Tonelli đổi thứ tự tích phân |
| 7 | `Tai Lieu Giai Tich.pdf` | Chương đo lường | [[olympic notes/tong hop bai giang/pdf_sources/Tai Lieu Giai Tich.pdf#page=90\|Tai Lieu Giai Tich.pdf]] | 90 | ⭐⭐ | | | Các bài tập MCT, DCT, Fatou cơ bản |
| 11 | Rudin / Berkeley | Phản ví dụ Bổ đề Fatou chặt và điều kiện hàm trội DCT | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Folland / Berkeley | Ứng dụng DCT cho hàm Gamma và tích phân chứa $\sin(x/n)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Folland | Phản ví dụ Định lý Fubini khi $f \notin L^1$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Rudin / IMC | Định lý Egorov và điều kiện độ đo hữu hạn | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley | Tính liên tục của phép tịnh tiến trong $L^1(\mathbb{R})$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT CHO TỪNG BÀI

### Bài 1: MCT cơ bản (GT 2026 Tuần 4)
**Đề bài**: Tính giới hạn $\lim_{n\to\infty} \int_0^1 \frac{n x^{n-1}}{1+x} \, dx$.

> [!hint]- Hướng dẫn
> - $f_n(x) = \frac{n x^{n-1}}{1+x}$ trên $[0,1]$
> - Không trực tiếp dùng MCT vì $f_n$ không tăng trên toàn $[0,1]$
> - **Thay đổi biến**: $u = x^n$, $du = n x^{n-1} dx$
> - Khi $x: 0 \to 1$, $u: 0 \to 1$
> - $\int_0^1 \frac{n x^{n-1}}{1+x} dx = \int_0^1 \frac{1}{1+u^{1/n}} du$
> - Gọi $g_n(u) = \frac{1}{1+u^{1/n}}$ trên $[0,1]$
> - $g_n(u) \ge 0$, và $g_n(u)$ **tăng dần** theo $n$ (vì $u^{1/n}$ giảm khi $n$ tăng)
> - Giới hạn: $g_n(u) \to \frac{1}{2}$ với $u \in (0,1]$, $g_n(0) = 1$
> - Áp dụng MCT: $\lim \int_0^1 g_n = \int_0^1 \lim g_n = \int_0^1 \frac{1}{2} du = \frac{1}{2}$
>
**Kết quả**: $\frac{1}{2}$

### Bài 2: DCT cơ bản (GT 2026 Tuần 5)
**Đề bài**: Tính giới hạn $\lim_{n\to\infty} \int_0^n \left(1 - \frac{x}{n}\right)^n e^{x/2} \, dx$.

> [!hint]- Hướng dẫn
> - $f_n(x) = \left(1 - \frac{x}{n}\right)^n e^{x/2} \mathbf{1}_{[0,n]}(x)$
> - Giới hạn điểm: $\left(1 - \frac{x}{n}\right)^n \to e^{-x}$ $\Rightarrow$ $f_n(x) \to e^{-x} e^{x/2} = e^{-x/2}$
> - Tìm hàm chặn $g \in L^1$: Sử dụng bất đẳng thức $\ln(1-t) \le -t$ cho $t \in [0,1)$
>   - $n \ln(1 - x/n) \le -x$ $\Rightarrow$ $(1 - x/n)^n \le e^{-x}$
>   - $|f_n(x)| \le e^{-x} e^{x/2} = e^{-x/2} =: g(x)$
> - Kiểm tra $g \in L^1[0,\infty)$: $\int_0^\infty e^{-x/2} dx = 2 < \infty$ ✓
> - Áp dụng DCT: $\lim \int f_n = \int \lim f_n = \int_0^\infty e^{-x/2} dx = 2$
>
**Kết quả**: $2$

### Bài 3: Fatou Lemma (GT 2026 Tuần 5)
**Đề bài**: Cho dãy hàm $f_n \ge 0$ trên $[0,1]$ thỏa mãn $\int_0^1 f_n(x) \, dx \le 1$ với mọi $n \in \mathbb{N}$. Chứng minh rằng $\int_0^1 \liminf_{n\to\infty} f_n(x) \, dx \le 1$.

> [!hint]- Hướng dẫn
> - Áp dụng trực tiếp Fatou Lemma: Với $f_n \ge 0$,
>   $$ \int_0^1 \liminf_{n\to\infty} f_n(x) dx \le \liminf_{n\to\infty} \int_0^1 f_n(x) dx $$
> - Vì $\int_0^1 f_n \le 1$ $\forall n$ $\Rightarrow$ $\liminf \int f_n \le 1$
> - $\Rightarrow \int \liminf f_n \le 1$
>
**Lưu ý quan trọng**: Fatou chỉ cho **bất đẳng thức**, không cho đẳng thức. Không thể kết luận $\int \liminf f_n = \lim \int f_n$.

### Bài 4: DCT + Fubini (Kỷ yếu 2023 Bảng A C2)
**Đề bài**: Tính giới hạn $\lim_{n\to\infty} \int_0^1 \int_0^1 \frac{x^n y^n}{1 - xy} \, dx \, dy$.

> [!hint]- Hướng dẫn
> - $f_n(x,y) = \frac{x^n y^n}{1-xy}$ trên $[0,1]^2$
> - Giới hạn điểm: $x^n y^n \to 0$ với $(x,y) \in [0,1)^2$, và $=1$ tại $(1,1)$
> - $f_n \to 0$ gần khắp nơi trên $[0,1]^2$ (tập $\{(1,1)\}$ đo 0)
> - Tìm hàm chặn: $\frac{x^n y^n}{1-xy} \le \frac{1}{1-xy}$ trên $[0,1)^2$
> - Kiểm tra $g(x,y) = \frac{1}{1-xy} \in L^1([0,1]^2)$?
>   - $\int_0^1 \int_0^1 \frac{1}{1-xy} dx dy = \sum_{k=0}^\infty \int_0^1 \int_0^1 (xy)^k dx dy = \sum_{k=0}^\infty \frac{1}{(k+1)^2} = \frac{\pi^2}{6} < \infty$
> - Áp dụng DCT: $\lim \int f_n = \int 0 = 0$
>
**Kết quả**: $0$

### Bài 5: L^p spaces, Hölder, Minkowski (Kỷ yếu 2022 Bảng B C3)
**Đề bài**: Cho $f \in L^p[0,1]$, $g \in L^q[0,1]$ với $1 \le p, q \le \infty$ thỏa mãn $\frac{1}{p} + \frac{1}{q} = 1$. Chứng minh rằng tích $fg$ thuộc $L^1[0,1]$ và thiết lập bất đẳng thức Hölder: $\|fg\|_1 \le \|f\|_p \|g\|_q$.

> [!hint]- Hướng dẫn
> - Đây chính là **Bất đẳng thức Hölder** trên không gian đo Lebesgue $[0,1]$
> - Chứng minh chuẩn (dùng Young's inequality): Với $a,b \ge 0$, $\frac{a^p}{p} + \frac{b^q}{q} \ge ab$
> - Đặt $a = \frac{|f(x)|}{\|f\|_p}$, $b = \frac{|g(x)|}{\|g\|_q}$ $\Rightarrow$ tích phân cho $\|fg\|_1 \le \|f\|_p \|g\|_q$
>
**Bài mở rộng**: Chứng minh Minkowski: $\|f+g\|_p \le \|f\|_p + \|g\|_p$
- $|f+g|^p \le (|f|+|g|)^p \le 2^{p-1}(|f|^p + |g|^p)$ (convexity)
- Hoặc dùng Hölder: $\int |f+g|^p = \int |f+g|^{p-1}|f+g| \le \dots$

### Bài 6: Fubini-Tonelli (Kỷ yếu 2019 Bảng A C2)
**Đề bài**: Tính giá trị của tích phân hai chiều $I = \int_0^\infty \int_0^\infty e^{-(x^2 + y^2)} \, dx \, dy$.

> [!hint]- Hướng dẫn
> - $f(x,y) = e^{-(x^2+y^2)} \ge 0$ $\to$ dùng **Tonelli** (không cần check $L^1$)
> - $I = \int_0^\infty \left( \int_0^\infty e^{-x^2} e^{-y^2} dx \right) dy = \left( \int_0^\infty e^{-x^2} dx \right)^2$
> - $\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}$ (Gaussian integral)
> - $I = \frac{\pi}{4}$
>
**Bài mở rộng**: Tính $\int_0^\infty \frac{\sin x}{x} dx$ bằng Fubini
- $\frac{\sin x}{x} = \int_0^1 \cos(tx) dt$
- $\int_0^\infty \frac{\sin x}{x} dx = \int_0^\infty \int_0^1 \cos(tx) dt dx$
- Cần check Fubini: $|\cos(tx)| \le 1$ nhưng $\int_0^\infty 1 dx = \infty$ $\to$ **KHÔNG** dùng Fubini trực tiếp
- Cách làm: $\int_0^A \frac{\sin x}{x} dx = \int_0^1 \frac{\sin(At)}{t} dt \to \frac{\pi}{2}$ khi $A \to \infty$

### Bài 7: Các bài tập cơ bản (Tài liệu Giải tích)
**Đề bài**: Các ví dụ điển hình minh họa điều kiện áp dụng của các định lý hội tụ:

1. **MCT thất bại do dãy không tăng**: $f_n(x) = n \mathbf{1}_{(0,1/n]}(x)$ trên $[0,1]$.  
   $f_n \ge 0$ nhưng $f_{n+1}(x) \not\ge f_n(x)$ (dãy không đơn điệu tăng). MCT **không áp dụng**. $\int f_n = 1$, $\lim f_n = 0$ a.e., DCT cũng **không áp dụng** (không tìm được $g \in L^1$ chặn $|f_n| \le g$).

2. **DCT thất bại khi thiếu hàm chặn**: Cùng dãy $f_n = n \mathbf{1}_{(0,1/n]}$, $\int f_n = 1$, $f_n \to 0$ a.e., nhưng $\lim \int f_n = 1 \neq 0 = \int \lim f_n$. Nguyên nhân: không tồn tại $g \in L^1$ sao cho $|f_n| \le g$.

3. **Fatou lemma đúng**: $f_n = n \mathbf{1}_{(0,1/n]}$, $f_n \ge 0$, $\int \liminf f_n = 0 \le 1 = \liminf \int f_n$. Fatou luôn đúng khi $f_n \ge 0$.

4. **Không gian $L^p$ không hoàn chỉnh**: $C[0,1]$ với norma $L^1$ **không hoàn chỉnh** (cần lấy closure là $L^1[0,1]$).

---

## 2B. BÀI TẬP MỞ RỘNG (RUDIN, FOLLAND, BERKELEY & IMC)

### Bài 11 (⭐⭐⭐ — Rudin / Berkeley): Phản ví dụ Bổ đề Fatou chặt và điều kiện hàm trội DCT
**Đề bài**: Xây dựng các dãy hàm không âm $f_n \in L^1(\mathbb{R})$ sao cho: (a) $f_n(x) \to 0$ với mọi $x \in \mathbb{R}$, nhưng $\int_{\mathbb{R}} f_n = 1$ (cho thấy BĐT Fatou có thể chặt và DCT sai nếu thiếu hàm trội $g \in L^1$); (b) $f_n \to 0$ từng điểm trên $[0, 1]$ với $\int_0^1 f_n = 1$.

> [!hint]- Hướng dẫn
> 1. (a) **Khối trôi ra vô cực (escaping mass)**: $f_n = \mathbf{1}_{[n, n+1]}$, hoặc **khối dàn phẳng**: $f_n = \frac{1}{n}\mathbf{1}_{[0, n]}$. Cả hai đều có $f_n(x) \to 0$ với mọi $x$, $\int f_n = 1 > 0 = \int \liminf f_n$.
> 2. (b) **Khối nhọn tập trung tại $0$**: $f_n = n \mathbf{1}_{(0, 1/n]}$ trên $[0, 1]$. Với mọi $x \in [0, 1]$, khi $n > 1/x$ thì $f_n(x) = 0$ (và $f_n(0) = 0$), nhưng $\int_0^1 f_n = 1$.

### Bài 12 (⭐⭐⭐ — Folland / Berkeley): Ứng dụng DCT cho hàm Gamma và tích phân chứa $\sin(x/n)$
**Đề bài**: Tính các giới hạn sau (chứng minh chặt chẽ bước chuyển giới hạn qua dấu tích phân):
(a) $\lim_{n \to \infty} \int_0^n \left(1 - \frac{x}{n}\right)^n x^{\alpha - 1}\,dx$ ($\alpha > 0$);
(b) $\lim_{n \to \infty} \int_0^\infty \frac{n \sin(x/n)}{x(1 + x^2)}\,dx$.

> [!hint]- Hướng dẫn
> 1. (a) Đặt $f_n(x) = \mathbf{1}_{[0, n]}(x)\left(1 - \frac{x}{n}\right)^n x^{\alpha-1}$. Dùng BĐT $1 - u \le e^{-u}$ ($u \ge 0$), suy ra $0 \le f_n(x) \le e^{-x} x^{\alpha-1} \in L^1(0, \infty)$ vì $\alpha > 0$. Hơn nữa $f_n(x) \to e^{-x} x^{\alpha-1}$ từng điểm. Theo DCT, giới hạn bằng $\int_0^\infty e^{-x}x^{\alpha-1}\,dx = \Gamma(\alpha)$.
> 2. (b) Dùng $|\sin t| \le |t|$, ta có $\left|\frac{n\sin(x/n)}{x(1+x^2)}\right| \le \frac{1}{1+x^2} \in L^1(0, \infty)$. Khi $n \to \infty$, hàm dưới dấu tích phân hội tụ về $\frac{1}{1+x^2}$. Theo DCT, giới hạn bằng $\int_0^\infty \frac{dx}{1+x^2} = \frac{\pi}{2}$.

### Bài 13 (⭐⭐⭐⭐ — Folland): Phản ví dụ Định lý Fubini khi $f \notin L^1$
**Đề bài**: Xét hàm $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$ trên $(0, 1] \times (0, 1]$. Tính hai tích phân lặp $\int_0^1 \left(\int_0^1 f(x, y)\,dy\right)dx$ và $\int_0^1 \left(\int_0^1 f(x, y)\,dx\right)dy$, rồi giải thích vì sao kết quả khác nhau.

> [!hint]- Hướng dẫn
> 1. Nhận xét $\frac{\partial}{\partial y}\left(\frac{y}{x^2+y^2}\right) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$. Do đó:
> $$\int_0^1 \left(\int_0^1 f(x, y)\,dy\right)dx = \int_0^1 \left[\frac{y}{x^2+y^2}\right]_{y=0}^{y=1} dx = \int_0^1 \frac{dx}{x^2+1} = \frac{\pi}{4}.$$
> 2. Vì $f(y, x) = -f(x, y)$, đổi vai trò $x, y$ cho tích phân lặp thứ hai bằng $-\frac{\pi}{4}$.
> 3. Điều này không mâu thuẫn Định lý Fubini vì $\iint_{(0,1]^2} |f(x,y)|\,dx\,dy = +\infty$ (kiểm tra trong tọa độ cực: $\int_0^{\pi/2}\int_0^1 \frac{|\cos 2\theta|}{r^2} r\,dr\,d\theta = \infty$).

### Bài 14 (⭐⭐⭐⭐ — Rudin / IMC): Định lý Egorov và điều kiện độ đo hữu hạn
**Đề bài**: (a) Phát biểu Định lý Egorov trên không gian độ đo hữu hạn $\mu(X) < \infty$. (b) Chứng minh giả thiết $\mu(X) < \infty$ là thiết yếu bằng cách xét $f_n = \mathbf{1}_{[n, n+1]}$ trên $\mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. (a) Nếu $\mu(X) < \infty$ và $f_n \to f$ hầu khắp nơi (với $f_n, f$ đo được hữu hạn h.k.n.), thì với mọi $\varepsilon > 0$ tồn tại tập đo được $E$ với $\mu(E) < \varepsilon$ sao cho $f_n \rightrightarrows f$ đều trên $X \setminus E$.
> 2. (b) Trên $\mathbb{R}$, $f_n = \mathbf{1}_{[n, n+1]} \to 0$ từng điểm. Nếu tồn tại tập $E$ với $m(E) < \frac{1}{2}$ sao cho $f_n \rightrightarrows 0$ trên $\mathbb{R} \setminus E$, thì với $n$ đủ lớn ta phải có $|f_n(x)| < \frac{1}{2}$ trên $\mathbb{R} \setminus E$, tức $[n, n+1] \subseteq E \implies m(E) \ge 1$, mâu thuẫn!

### Bài 15 (⭐⭐⭐⭐ — Berkeley): Tính liên tục của phép tịnh tiến trong $L^1(\mathbb{R})$
**Đề bài**: Cho $f \in L^1(\mathbb{R})$ và đặt $(\tau_h f)(x) = f(x + h)$. Chứng minh $\lim_{h \to 0} \|\tau_h f - f\|_{L^1} = 0$.

> [!hint]- Hướng dẫn
> 1. Với $\varepsilon > 0$ bất kỳ, do $C_c(\mathbb{R})$ (hàm liên tục có giá compact) trù mật trong $L^1(\mathbb{R})$, tồn tại $g \in C_c(\mathbb{R})$ sao cho $\|f - g\|_{L^1} < \varepsilon/3$.
> 2. Vì phép tịnh tiến bảo toàn độ đo Lebesgue, $\|\tau_h f - \tau_h g\|_{L^1} = \|f - g\|_{L^1} < \varepsilon/3$.
> 3. Giả sử $\operatorname{supp}(g) \subseteq [-M, M]$. Với $|h| \le 1$, $\operatorname{supp}(\tau_h g - g) \subseteq [-M-1, M+1]$. Do $g$ liên tục đều trên $[-M-1, M+1]$, tồn tại $\delta \in (0, 1)$ sao cho $|h| < \delta \implies |g(x+h) - g(x)| < \frac{\varepsilon}{6(M+1)}$.
> 4. Khi đó $\|\tau_h g - g\|_{L^1} < \varepsilon/3$, và theo BĐT tam giác $\|\tau_h f - f\|_{L^1} < \varepsilon$.

## 3. BẢNG PHÂN LOẠI KIỂU BÀI (ĐỂ NHẬN DIỆN NHANH)

| Kiểu bài | Đặc điểm nhận dạng | Công cụ chính | Mức độ |
|----------|-------------------|---------------|--------|
| **MCT** | $f_n \ge 0$, $f_n \uparrow f$ (tăng dần) | $\lim \int f_n = \int f$ | ⭐⭐ |
| **DCT** | $f_n \to f$ điểm, tìm $g \in L^1$ chặn $\vert f_n\vert \le g$ | $\lim \int f_n = \int f$ | ⭐⭐⭐ |
| **Fatou** | $f_n \ge 0$, chỉ cần bất đẳng thức | $\int \liminf f_n \le \liminf \int f_n$ | ⭐⭐ |
| **Fatou ngược** | $f_n \le g \in L^1$ | $\int \limsup f_n \ge \limsup \int f_n$ | ⭐⭐⭐ |
| **Tonelli** | $f \ge 0$, tích phân nhiều biến | Đổi thứ tự tự do | ⭐⭐ |
| **Fubini** | $f \in L^1(\mu \times \nu)$ ($\int \vert f\vert < \infty$) | Đổi thứ tự tích phân | ⭐⭐⭐ |
| **Hölder** | Tích phân $\int fg$, biết $\|f\|_p$, $\|g\|_q$ | $\|fg\|_1 \le \|f\|_p \|g\|_q$ | ⭐⭐ |
| **Minkowski** | Norma $\|f+g\|_p$ | $\|f+g\|_p \le \|f\|_p + \|g\|_p$ | ⭐⭐ |
| **L^p embedding** | Miền hữu hạn đo, so sánh $L^p$ vs $L^q$ | $p \le q \Rightarrow L^q \subset L^p$ | ⭐⭐ |

---

## 4. PHÂN TÍCH SAI LẦM (ĐIỀN SAU KHI LÀM BÀI)

### Mẫu điền:
| Bài | Sai lầm | Nguyên nhân | Cách sửa | Ngày review |
|-----|---------|-------------|----------|-------------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

### Danh sách sai lầm điển hình cần tránh:
- [ ] **DCT**: Quên check $g \in L^1$ (hàm chặn phải khả tích!). Ví dụ $|f_n| \le 1/x$ trên $[0,1]$ - SAI
- [ ] **MCT**: Cần **CẢ HAI**: $f_n \ge 0$ VÀ $f_n \uparrow f$. Thiếu một trong hai là SAI.
- [ ] **Fatou**: Chỉ áp dụng cho $f_n \ge 0$. $f_n$ đổi dấu $\to$ KHÔNG dùng được.
- [ ] **Fubini**: Cần $f \in L^1(\mu \times \nu)$ (tức $\int |f| < \infty$). Chỉ có tích phân lặp tồn tại KHÔNG ĐỦ.
- [ ] **Tonelli vs Fubini**: Tonelli chỉ cần $f \ge 0$ (luôn đúng). Fubini cần $|f| \in L^1$.
- [ ] **Hölder**: Quên điều kiện $\frac{1}{p} + \frac{1}{q} = 1$. $p=2, q=3$ là SAI.
- [ ] **$L^p$ embedding**: Trên miền hữu hạn đo: $L^q \subset L^p$ khi $p \le q$. Trên $\mathbb{R}^n$: KHÔNG có nhúng này.
- [ ] **Gần khắp nơi (a.e.)**: Phân biệt "hội tụ điểm" vs "hội tụ gần khắp nơi". DCT cần hội tụ điểm (hoặc a.e.), MCT cần tăng a.e.

---

## 5. PROGRESS TRACKING (THEO DÕI TIẾN ĐỘ)

| Bài | Lần 1 (Ngày) | Đúng/Sai | Lần 2 (Ngày +3) | Lần 3 (Ngày +7) | Lần 4 (Tuần sau) | Đạt chuẩn (20-25p, không tra) |
|-----|--------------|----------|-----------------|-----------------|------------------|-------------------------------|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |
| 7 | | | | | | |

> **Tiêu chí "Đạt chuẩn"**: Làm đúng toàn bộ, không tra tài liệu, thời gian 20-25 phút, viết lời giải chặt chẽ theo mẫu OLP.

---

## 6. MẪU GIẢI CHUẨN CHO BÀI TOÁN OLP (COPY ĐỂ DÙNG)

> **Mẫu lời giải hoàn chỉnh**:
> **Bài**: Tính $\lim_{n\to\infty} \int_X f_n d\mu$ với $f_n(x) = \dots$
> 
> **Giải**:
> 
> **Bước 1: Xác định không gian đo và hàm**
> Không gian đo: $(X, \mathcal{F}, \mu) = \dots$
> Hàm $f_n(x) = \dots$, miền xác định $X = \dots$
> 
> **Bước 2: Tìm giới hạn điểm** $f(x) = \lim_{n\to\infty} f_n(x)$
> Với mọi $x \in X$, $f_n(x) \to f(x) = \dots$
> 
> **Bước 3: Chọn định lý hội tụ phù hợp**
> - Thử **MCT**: $f_n \ge 0$? $f_n \uparrow f$? Nếu có $\to$ dùng MCT.
> - Thử **DCT**: Tìm $g \in L^1$ sao cho $|f_n| \le g$ $\forall n$. Nếu có $\to$ dùng DCT.
> - Nếu không dùng được MCT/DCT $\to$ dùng **Fatou** (chỉ cho bất đẳng thức).
> 
> **Bước 4: Kiểm tra điều kiện định lý đã chọn**
> (Ví dụ DCT: Chứng minh $g \in L^1$, tức là $\int_X g d\mu < \infty$)
> 
> **Bước 5: Áp dụng định lý đổi limit**
> Theo định lý \dots, ta có:
> $$ \lim_{n\to\infty} \int_X f_n d\mu = \int_X f d\mu = \dots $$
> 
> **Bước 6: Tính tích phân giới hạn**
> $\int_X f(x) d\mu = \dots$
> 
> **Kết luận**: $\lim_{n\to\infty} \int_X f_n d\mu = \dots$

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Measure-Lebesgue]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Patterns**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]