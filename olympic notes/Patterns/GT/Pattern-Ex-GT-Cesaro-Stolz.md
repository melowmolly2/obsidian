---
title: "[Pattern-Ex] Định Lý Stolz-Cesàro - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/day-so
aliases:
  - "[Pattern-Ex] Định lý Stolz-Cesàro"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Cesaro-Stolz]]"
  - "[[Pattern-GT-Asymptotic-Expansion]]"
  - "[[Pattern-GT-Riemann-Sum-Limit]]"
priority: core
study_status: todo
---

# 🎯 ĐỊNH LÝ STOLZ-CESÀRO - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Giới hạn Stolz-Cesàro / Tiêu chuẩn tỉ số Cauchy / Tiệm cận dãy đệ quy trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Đợt 2 | Định lý Stolz-Cesàro cho tổng lũy thừa $\frac{\sum k^p}{n^{p+1}}$ | [[olympic notes/2026/pdf_sources/định lý Cesaro-Stolz (1).pdf#page=2\|định lý Cesaro-Stolz (1).pdf]] | 2 | ⭐⭐ | | | $b_n = n^{p+1}$ tăng ngặt |
| 2 | GT 2026 Đợt 2 | Giới hạn Stirling yếu $\frac{\ln(n!)}{n \ln n}$ | [[olympic notes/2026/pdf_sources/định lý Cesaro-Stolz (1).pdf#page=3\|định lý Cesaro-Stolz (1).pdf]] | 3 | ⭐⭐ | | | Biến đổi sai phân $\ln(n+1)$ |
| 3 | GT 2026 Đợt 2 | Dãy trung bình cộng số học - hình học (AGM) | [[olympic notes/2026/pdf_sources/một số loại dãy quan trọng (1).pdf#page=1\|một số loại dãy quan trọng (1).pdf]] | 1 | ⭐⭐⭐ | | | Đơn điệu và tốc độ hội tụ |
| 4 | Kỷ yếu 2022 | GT Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=8\|OTSV2022_Ky_yeu.pdf]] | 8 | ⭐⭐⭐ | | | Tổng Riemann vs Stolz-Cesàro |
| 5 | Kỷ yếu 2018 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=12\|OTSV2018_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Dãy đệ quy $x_{n+1} = x_n + \frac{1}{x_n}$ |
| 6 | Đoàn Chí GT2 | Giới hạn tổng căn thức $\frac{\sum_{k=1}^n \frac{1}{\sqrt{k}}}{\sqrt{n}}$ | [[olympic notes/sach & de thi/pdf_sources/Bai Tap Giai Tich Tap 2-Doan Chi.pdf#page=20\|Bai Tap Giai Tich Tap 2-Doan Chi.pdf]] | 20 | ⭐⭐ | | | Trục căn thức ở mẫu |
| 7 | Kỷ yếu 2020 | GT Bảng A C1 | *(Chưa có PDF: `OTSV2020_Ky_yeu.pdf`)* | 6 | ⭐⭐⭐ | | | Tiệm cận của $x_{n+1} = \sin(x_n)$ |
| 8 | Tuyển tập OLP | Tiêu chuẩn Cauchy-D'Alembert cho $\lim \sqrt[n]{(2n)!/n^{2n}}$ | Tuyển chọn OLP | - | ⭐⭐ | | | Chuyển căn số thành tỉ số |
| 9 | Tuyển tập OLP | Dãy đệ quy $x_{n+1} = x_n - x_n^2$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Bậc tiệm cận $\lim n x_n = 1$ |
| 10 | Chuyên sâu | Số hạng tiệm cận bậc hai qua lặp Stolz-Cesàro | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | $\frac{x_n^2 - 2n}{\ln n} \to \frac{1}{2}$ |
| 11 | Kaczor–Nowak | Tiệm cận dãy đệ quy $x_{n+1} = \ln(1 + x_n)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam / Kaczor–Nowak | Trung bình nhân của dãy hội tụ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | IMC 2012 / Kaczor–Nowak | Tiệm cận chính xác cho dãy $x_{n+1} = x_n + \frac{1}{x_n^2}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Putnam 1997 / Kaczor–Nowak | Mở rộng Cesàro cho tích chập (Định lý Cesàro về tích) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | IMC / Kaczor–Nowak | Giới hạn tổng trọng số $\frac{1}{n^{\alpha+1}} \sum_{k=1}^n k^\alpha a_k$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Định Lý Stolz-Cesàro Cho Tổng Lũy Thừa (GT 2026 Đợt 2)
**Đề bài**: Cho $p > -1$. Tính giới hạn:
$$ L = \lim_{n \to \infty} \frac{1^p + 2^p + \dots + n^p}{n^{p+1}} $$

> [!hint]- Hướng dẫn
> 1. Đặt $a_n = \sum_{k=1}^n k^p$ và $b_n = n^{p+1}$.
> 2. Kiểm tra điều kiện:
>    - Vì $p + 1 > 0$, hàm $x^{p+1}$ đồng biến ngặt trên $[1, \infty)$, do đó dãy $(b_n)$ tăng ngặt: $b_{n+1} > b_n$.
>    - $\lim_{n \to \infty} b_n = +\infty$.
> 3. Tính sai phân:
>    $$ a_{n+1} - a_n = (n + 1)^p $$
>    $$ b_{n+1} - b_n = (n + 1)^{p+1} - n^{p+1} = n^{p+1} \left[ \left(1 + \frac{1}{n}\right)^{p+1} - 1 \right] $$
> 4. Áp dụng khai triển nhị thức $(1 + u)^\alpha - 1 = \alpha u + O(u^2)$ với $u = 1/n$:
>    $$ b_{n+1} - b_n = n^{p+1} \left[ \frac{p+1}{n} + O\left(\frac{1}{n^2}\right) \right] = (p + 1) n^p + O(n^{p-1}) $$
> 5. Lập tỉ số sai phân:
>    $$ \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \frac{n^p (1 + 1/n)^p}{(p + 1) n^p + O(n^{p-1})} = \frac{(1 + 1/n)^p}{p + 1 + O(1/n)} \to \frac{1}{p + 1} $$
> 6. Theo Định lý Stolz-Cesàro Thể 1:
>    $$ L = \lim_{n \to \infty} \frac{a_n}{b_n} = \frac{1}{p + 1} $$
>
---

### Bài 2: Giới Hạn Stirling Yếu (GT 2026 Đợt 2)
**Đề bài**: Tính giới hạn:
$$ L = \lim_{n \to \infty} \frac{\ln(n!)}{n \ln n} = \lim_{n \to \infty} \frac{\ln 1 + \ln 2 + \dots + \ln n}{n \ln n} $$

> [!hint]- Hướng dẫn
> 1. Đặt $a_n = \ln(n!) = \sum_{k=1}^n \ln k$ và $b_n = n \ln n$.
> 2. Kiểm tra điều kiện:
>    - Dãy $b_n = n \ln n$ tăng ngặt với $n \ge 1$ và $b_n \to +\infty$.
> 3. Tính các sai phân:
>    $$ a_{n+1} - a_n = \ln(n + 1) $$
>    $$ b_{n+1} - b_n = (n + 1)\ln(n + 1) - n \ln n = n[\ln(n + 1) - \ln n] + \ln(n + 1) = n \ln\left(1 + \frac{1}{n}\right) + \ln(n + 1) $$
> 4. Lập tỉ số sai phân:
>    $$ \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \frac{\ln(n + 1)}{\ln(n + 1) + n \ln(1 + 1/n)} = \frac{1}{1 + \frac{n \ln(1 + 1/n)}{\ln(n + 1)}} $$
> 5. Chú ý rằng $\lim_{n \to \infty} n \ln(1 + 1/n) = 1$ và $\lim_{n \to \infty} \ln(n + 1) = +\infty$.
>    Do đó:
>    $$ \lim_{n \to \infty} \frac{n \ln(1 + 1/n)}{\ln(n + 1)} = \frac{1}{+\infty} = 0 $$
> 6. Giới hạn tỉ số sai phân:
>    $$ \lim_{n \to \infty} \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \frac{1}{1 + 0} = 1 $$
> 7. Theo Định lý Stolz-Cesàro Thể 1:
>    $$ L = \lim_{n \to \infty} \frac{\ln(n!)}{n \ln n} = 1 $$
>
---

### Bài 5: Dãy Đệ Quy $x_{n+1} = x_n + \frac{1}{x_n}$ (Kỷ yếu 2018 GT Bảng B C2)
**Đề bài**: Cho $x_1 = 1$ và $x_{n+1} = x_n + \frac{1}{x_n}$ ($n \ge 1$). Tìm $\lim_{n \to \infty} \frac{x_n}{\sqrt{n}}$.

> [!hint]- Hướng dẫn
> 1. Rõ ràng $x_n > 0$ và $x_{n+1} - x_n = \frac{1}{x_n} > 0$, dãy $(x_n)$ tăng ngặt.
>    Nếu $(x_n)$ bị chặn thì $\lim x_n = L \implies L = L + 1/L$, vô lý. Do đó $x_n \to +\infty$.
> 2. Bình phương hai vế hệ thức truy hồi:
>    $$ x_{n+1}^2 = x_n^2 + 2 + \frac{1}{x_n^2} \implies x_{n+1}^2 - x_n^2 = 2 + \frac{1}{x_n^2} $$
> 3. Áp dụng Stolz-Cesàro cho $a_n = x_n^2$ và $b_n = n$:
>    $$ \lim_{n \to \infty} \frac{x_{n+1}^2 - x_n^2}{(n+1) - n} = \lim_{n \to \infty} \left( 2 + \frac{1}{x_n^2} \right) = 2 + 0 = 2 $$
> 4. Suy ra:
>    $$ \lim_{n \to \infty} \frac{x_n^2}{n} = 2 \implies \lim_{n \to \infty} \frac{x_n}{\sqrt{n}} = \sqrt{2} $$
>
---

### Bài 6: Tổng Căn Thức (Đoàn Chí GT2)
**Đề bài**: Tính giới hạn:
$$ L = \lim_{n \to \infty} \frac{\sum_{k=1}^n \frac{1}{\sqrt{k}}}{\sqrt{n}} $$

> [!hint]- Hướng dẫn
> 1. Đặt $a_n = \sum_{k=1}^n \frac{1}{\sqrt{k}}$ và $b_n = \sqrt{n}$.
> 2. Dãy $b_n = \sqrt{n}$ tăng ngặt ra $+\infty$.
> 3. Sai phân:
>    $$ a_{n+1} - a_n = \frac{1}{\sqrt{n+1}} $$
>    $$ b_{n+1} - b_n = \sqrt{n+1} - \sqrt{n} = \frac{1}{\sqrt{n+1} + \sqrt{n}} $$
> 4. Tỉ số sai phân:
>    $$ \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \frac{\frac{1}{\sqrt{n+1}}}{\frac{1}{\sqrt{n+1} + \sqrt{n}}} = \frac{\sqrt{n+1} + \sqrt{n}}{\sqrt{n+1}} = 1 + \sqrt{\frac{n}{n+1}} \to 1 + 1 = 2 $$
> 5. Theo Stolz-Cesàro Thể 1:
>    $$ L = \lim_{n \to \infty} \frac{a_n}{b_n} = 2 $$
>
---

### Bài 7: Tiệm Cận Của $x_{n+1} = \sin(x_n)$ (Kỷ yếu 2020 GT Bảng A C1)
**Đề bài**: Cho $x_1 \in (0, \pi/2)$ và $x_{n+1} = \sin(x_n)$. Chứng minh $\lim_{n \to \infty} \sqrt{n} x_n = \sqrt{3}$.

> [!hint]- Hướng dẫn
> 1. Dãy $(x_n)$ giảm ngặt và bị chặn dưới bởi 0, do đó $x_n \to 0$.
> 2. Khai triển Taylor: $\sin x = x - \frac{x^3}{6} + O(x^5)$.
>    $$ x_{n+1} = x_n \left( 1 - \frac{x_n^2}{6} + O(x_n^4) \right) $$
> 3. Lấy lũy thừa bậc $-2$:
>    $$ \frac{1}{x_{n+1}^2} = \frac{1}{x_n^2} \left( 1 - \frac{x_n^2}{6} + O(x_n^4) \right)^{-2} = \frac{1}{x_n^2} \left( 1 + \frac{x_n^2}{3} + O(x_n^4) \right) = \frac{1}{x_n^2} + \frac{1}{3} + O(x_n^2) $$
> 4. Hiệu số:
>    $$ \frac{1}{x_{n+1}^2} - \frac{1}{x_n^2} = \frac{1}{3} + O(x_n^2) \to \frac{1}{3} $$
> 5. Áp dụng Stolz-Cesàro với mẫu số $b_n = n$:
>    $$ \lim_{n \to \infty} \frac{1/x_n^2}{n} = \frac{1}{3} \implies \lim_{n \to \infty} n x_n^2 = 3 \implies \lim_{n \to \infty} \sqrt{n} x_n = \sqrt{3} $$
>
---

### Bài 8: Tiêu Chuẩn Cauchy-D'Alembert Cho Căn Bậc $n$ (Tuyển tập OLP)
**Đề bài**: Tính giới hạn:
$$ L = \lim_{n \to \infty} \sqrt[n]{\frac{(2n)!}{(n!)^2}} $$

> [!hint]- Hướng dẫn
> 1. Đặt $u_n = \frac{(2n)!}{(n!)^2} > 0$.
> 2. Lập tỉ số hai số hạng liên tiếp:
>    $$ \frac{u_{n+1}}{u_n} = \frac{(2n+2)!}{[(n+1)!]^2} \cdot \frac{(n!)^2}{(2n)!} = \frac{(2n+2)(2n+1) (2n)!}{(n+1)^2 (n!)^2} \cdot \frac{(n!)^2}{(2n)!} = \frac{(2n+2)(2n+1)}{(n+1)^2} = \frac{2(2n+1)}{n+1} $$
> 3. Tính giới hạn của tỉ số:
>    $$ \lim_{n \to \infty} \frac{u_{n+1}}{u_n} = \lim_{n \to \infty} \frac{4n + 2}{n + 1} = 4 $$
> 4. Theo Tiêu chuẩn Cauchy-D'Alembert:
>    $$ L = \lim_{n \to \infty} \sqrt[n]{u_n} = \lim_{n \to \infty} \frac{u_{n+1}}{u_n} = 4 $$
>
---

### Bài 9: Bậc Tiệm Cận Của $x_{n+1} = x_n - x_n^2$ (Tuyển tập OLP)
**Đề bài**: Cho $x_1 \in (0, 1)$ và $x_{n+1} = x_n - x_n^2$ ($n \ge 1$). Chứng minh $\lim_{n \to \infty} n x_n = 1$.

> [!hint]- Hướng dẫn
> 1. Vì $x_1 \in (0, 1)$, quy nạp suy ra $0 < x_n < 1$ và $x_{n+1} - x_n = -x_n^2 < 0$. Dãy $(x_n)$ giảm ngặt về 0.
> 2. Nghịch đảo hai vế:
>    $$ \frac{1}{x_{n+1}} = \frac{1}{x_n(1 - x_n)} = \frac{1}{x_n} (1 - x_n)^{-1} = \frac{1}{x_n} (1 + x_n + O(x_n^2)) = \frac{1}{x_n} + 1 + O(x_n) $$
> 3. Sai phân:
>    $$ \frac{1}{x_{n+1}} - \frac{1}{x_n} = 1 + O(x_n) \to 1 \quad (n \to \infty) $$
> 4. Áp dụng Stolz-Cesàro với $a_n = \frac{1}{x_n}$ và $b_n = n$:
>    $$ \lim_{n \to \infty} \frac{1/x_n}{n} = 1 \implies \lim_{n \to \infty} n x_n = 1 $$
>
---

### Bài 10: Tiệm Cận Bậc Hai Qua Lặp Stolz-Cesàro (Chuyên sâu)
**Đề bài**: Cho $x_1 = 1, x_{n+1} = x_n + \frac{1}{x_n}$. Ta đã biết $x_n \sim \sqrt{2n}$. Tính giới hạn:
$$ \lim_{n \to \infty} \frac{x_n - \sqrt{2n}}{\frac{\ln n}{\sqrt{n}}} $$

> [!hint]- Hướng dẫn
> 1. Từ Bài 5, ta đã có kết quả bậc hai:
>    $$ \lim_{n \to \infty} \frac{x_n^2 - 2n}{\ln n} = \frac{1}{2} $$
> 2. Biến đổi đại số:
>    $$ x_n - \sqrt{2n} = \frac{x_n^2 - 2n}{x_n + \sqrt{2n}} $$
> 3. Nhân và chia với các đại lượng thích hợp:
>    $$ \frac{x_n - \sqrt{2n}}{\frac{\ln n}{\sqrt{n}}} = \frac{x_n^2 - 2n}{\ln n} \cdot \frac{\sqrt{n}}{x_n + \sqrt{2n}} = \frac{x_n^2 - 2n}{\ln n} \cdot \frac{1}{\frac{x_n}{\sqrt{n}} + \sqrt{2}} $$
> 4. Lấy giới hạn khi $n \to \infty$:
>    - $\lim_{n \to \infty} \frac{x_n^2 - 2n}{\ln n} = \frac{1}{2}$.
>    - $\lim_{n \to \infty} \frac{x_n}{\sqrt{n}} = \sqrt{2}$.
> 5. Do đó:
>    $$ \lim_{n \to \infty} \frac{x_n - \sqrt{2n}}{\frac{\ln n}{\sqrt{n}}} = \frac{1}{2} \cdot \frac{1}{\sqrt{2} + \sqrt{2}} = \frac{1}{2} \cdot \frac{1}{2\sqrt{2}} = \frac{1}{4\sqrt{2}} = \frac{\sqrt{2}}{8} $$
> 6. **Kết luận**: Giới hạn bằng $\frac{\sqrt{2}}{8}$. Khai triển tiệm cận hai số hạng của $x_n$ là:
>    $$ x_n = \sqrt{2n} + \frac{\sqrt{2}}{8} \frac{\ln n}{\sqrt{n}} + o\left(\frac{\ln n}{\sqrt{n}}\right) $$
>
---

## 2B. BÀI TẬP MỞ RỘNG (KACZOR–NOWAK, PUTNAM, IMC & BERKELEY)

### Bài 11 (⭐⭐⭐ — Kaczor–Nowak): Tiệm cận dãy đệ quy $x_{n+1} = \ln(1 + x_n)$
**Đề bài**: Cho $x_1 > 0$ và $x_{n+1} = \ln(1 + x_n)$ với mọi $n \ge 1$. Chứng minh $\lim_{n \to \infty} n x_n = 2$.

> [!hint]- Hướng dẫn
> 1. Dễ thấy $0 < x_{n+1} < x_n$ (vì $\ln(1+x) < x$ với $x > 0$), nên $x_n$ giảm và hội tụ về $L \ge 0$ thỏa $L = \ln(1+L) \implies L = 0$.
> 2. Áp dụng định lý Stolz–Cesàro cho $\frac{1}{x_n}$:
> $$\lim_{n \to \infty} \frac{1/x_{n+1} - 1/x_n}{(n+1) - n} = \lim_{x \to 0^+} \frac{x - \ln(1+x)}{x \ln(1+x)} = \lim_{x \to 0^+} \frac{x^2/2 + O(x^3)}{x^2 + O(x^3)} = \frac{1}{2}.$$
> 3. Suy ra $\lim_{n \to \infty} \frac{1}{n x_n} = \frac{1}{2} \implies \lim_{n \to \infty} n x_n = 2$.

### Bài 12 (⭐⭐⭐ — Putnam / Kaczor–Nowak): Trung bình nhân của dãy hội tụ
**Đề bài**: Cho dãy số dương $a_n$ thỏa $\lim_{n \to \infty} \frac{a_{n+1}}{a_n} = L \in (0, \infty)$. Chứng minh $\lim_{n \to \infty} \sqrt[n]{a_n} = L$, từ đó tính $\lim_{n \to \infty} \frac{1}{n}\sqrt[n]{\frac{(2n)!}{n!}}$.

> [!hint]- Hướng dẫn
> 1. Lấy logarit: $\ln \sqrt[n]{a_n} = \frac{\ln a_n}{n}$. Áp dụng Stolz–Cesàro cho $u_n = \ln a_n, v_n = n$: $\lim \frac{\ln a_{n+1} - \ln a_n}{1} = \lim \ln\frac{a_{n+1}}{a_n} = \ln L \implies \sqrt[n]{a_n} \to L$.
> 2. Với $a_n = \frac{(2n)!}{n! n^n}$, ta có $\frac{a_{n+1}}{a_n} = \frac{(2n+2)(2n+1)}{(n+1) \cdot (n+1)} \cdot \left(\frac{n}{n+1}\right)^n \to 4 \cdot \frac{1}{e} = \frac{4}{e}$. Vậy giới hạn bằng $\frac{4}{e}$.

### Bài 13 (⭐⭐⭐⭐ — IMC 2012 / Kaczor–Nowak): Tiệm cận chính xác cho dãy $x_{n+1} = x_n + \frac{1}{x_n^2}$
**Đề bài**: Cho $x_1 = 1$ và $x_{n+1} = x_n + \frac{1}{x_n^2}$ ($n \ge 1$). Tìm hằng số $\alpha, c > 0$ sao cho $\lim_{n \to \infty} \frac{x_n}{n^\alpha} = c$.

> [!hint]- Hướng dẫn
> 1. Dãy $x_n$ tăng ngặt và không bị chặn trên (nếu $x_n \to L < \infty$ thì $L = L + 1/L^2$, vô lý), nên $x_n \to +\infty$.
> 2. Để khử bậc $x_n^{-2}$, nâng lũy thừa bậc $3$:
> $$x_{n+1}^3 - x_n^3 = \left(x_n + \frac{1}{x_n^2}\right)^3 - x_n^3 = 3 + \frac{3}{x_n^3} + \frac{1}{x_n^6} \xrightarrow{n \to \infty} 3.$$
> 3. Theo định lý Stolz–Cesàro, $\lim_{n \to \infty} \frac{x_n^3}{n} = 3 \implies x_n \sim (3n)^{1/3}$, tức $\alpha = \frac{1}{3}$ và $c = \sqrt[3]{3}$.

### Bài 14 (⭐⭐⭐⭐ — Putnam 1997 / Kaczor–Nowak): Mở rộng Cesàro cho tích chập (Định lý Cesàro về tích)
**Đề bài**: Cho hai dãy thực $a_n \to A$ và $b_n \to B$. Chứng minh $\lim_{n \to \infty} \frac{1}{n}\sum_{k=1}^n a_k b_{n+1-k} = AB$.

> [!hint]- Hướng dẫn
> 1. Tách $a_k b_{n+1-k} - AB = (a_k - A) b_{n+1-k} + A(b_{n+1-k} - B)$.
> 2. Do $b_n$ hội tụ nên bị chặn $|b_n| \le M$. Ta có:
> $$\left|\frac{1}{n}\sum_{k=1}^n (a_k - A)b_{n+1-k}\right| \le M \cdot \frac{1}{n}\sum_{k=1}^n |a_k - A| \to 0$$
> theo định lý trung bình Cesàro vì $|a_k - A| \to 0$.
> 3. Số hạng thứ hai $|A| \cdot \frac{1}{n}\sum_{j=1}^n |b_j - B| \to 0$ cũng theo Cesàro. Suy ra đpcm.

### Bài 15 (⭐⭐⭐⭐ — IMC / Kaczor–Nowak): Giới hạn tổng trọng số $\frac{1}{n^{\alpha+1}} \sum_{k=1}^n k^\alpha a_k$
**Đề bài**: Cho $\alpha > -1$ và dãy $a_n \to L$. Chứng minh $\lim_{n \to \infty} \frac{1}{n^{\alpha+1}} \sum_{k=1}^n k^\alpha a_k = \frac{L}{\alpha + 1}$.

> [!hint]- Hướng dẫn
> 1. Xét $u_n = \sum_{k=1}^n k^\alpha a_k$ và $v_n = n^{\alpha+1}$ (tăng ngặt ra $+\infty$ vì $\alpha + 1 > 0$).
> 2. Áp dụng định lý Stolz–Cesàro:
> $$\frac{u_n - u_{n-1}}{v_n - v_{n-1}} = \frac{n^\alpha a_n}{n^{\alpha+1} - (n-1)^{\alpha+1}} = \frac{a_n}{n\left[1 - \left(1 - \frac{1}{n}\right)^{\alpha+1}\right]}.$$
> 3. Vì $\left(1 - \frac{1}{n}\right)^{\alpha+1} = 1 - \frac{\alpha+1}{n} + o(n^{-1})$, mẫu số tiến về $\alpha + 1$, suy ra giới hạn bằng $\frac{L}{\alpha+1}$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Tổng lũy thừa / tích lũy** | Stolz-Cesàro Thể 1 | Đặt $b_n = n^{p+1}$, khai triển nhị thức $(1 + 1/n)^{p+1} - 1$ |
| **Giới hạn dạng căn số $\sqrt[n]{u_n}$** | Cauchy-D'Alembert | Chuyển sang tính tỉ số liên tiếp $\lim \frac{u_{n+1}}{u_n}$ |
| **Dãy đệ quy $x_{n+1} = f(x_n) \to 0$** | Đổi biến $a_n = x_n^{-p}$ | Khai triển Taylor $f(x)$ để chọn số mũ $p$ triệt tiêu hệ số |
| **Dãy đệ quy $x_{n+1} = x_n + 1/x_n \to \infty$** | Đổi biến $a_n = x_n^2$ | Bình phương để khử căn thức |
| **Số hạng tiệm cận bậc hai** | Lặp Stolz-Cesàro | Trừ số hạng tiệm cận bậc 1 và chia cho tỉ số logarithm |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 5 | | | | | | |
| Bài 6 | | | | | | |
| Bài 7 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |
| Bài 10 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Áp dụng Stolz-Cesàro khi mẫu số không tăng ngặt | Quên kiểm tra $b_{n+1} > b_n$ | Luôn viết rõ bước kiểm tra tính tăng ngặt của dãy mẫu số |
| 2 | Nhầm lẫn chiều suy luận | Tưởng giới hạn tỉ số bằng giới hạn sai phân | Stolz-Cesàro chỉ có chiều: tỉ số sai phân có limit $\implies$ tỉ số ban đầu có limit |
| 3 | Chọn sai số mũ $p$ trong dãy đệ quy | Không khai triển Taylor trước | Viết nháp khai triển Taylor của $f(x)$ quanh 0 để xác định số mũ $p$ chính xác |
| 4 | Nhầm Stolz-Cesàro với tổng Riemann | Áp dụng C-S cho bài $\frac{1}{n} \sum f(k/n)$ dài dòng | Nhận dạng dạng $\frac{1}{n} \sum f(k/n)$ để chuyển ngay thành tích phân Riemann $\int_0^1 f(x) dx$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho dãy số $(x_n)_{n=1}^\infty$ xác định bởi:
> $$ x_1 = \frac{1}{2}, \qquad x_{n+1} = x_n - x_n^2 \quad (\forall n \ge 1) $$
> 1. Chứng minh rằng $\lim_{n \to \infty} x_n = 0$.
> 2. Tìm giới hạn $\lim_{n \to \infty} n x_n$.
> 3. Tính giới hạn $\lim_{n \to \infty} \frac{n(1 - n x_n)}{\ln n}$.
> 
> **Lời giải**:
> 1. **Khảo sát sự hội tụ của $(x_n)$**:
>    - Bằng quy nạp, ta chứng minh $0 < x_n < 1$ với mọi $n \ge 1$:
>      Thật vậy, $x_1 = 1/2 \in (0, 1)$. Nếu $0 < x_n < 1$ thì $x_{n+1} = x_n(1 - x_n) > 0$. Hơn nữa hàm $g(t) = t(1 - t)$ đạt cực đại tại $t = 1/2$ bằng $1/4 < 1$. Do đó $0 < x_{n+1} < 1$.
>    - Xét hiệu $x_{n+1} - x_n = -x_n^2 < 0$, suy ra dãy $(x_n)$ giảm ngặt.
>    - Dãy giảm và bị chặn dưới bởi 0 nên hội tụ về $L = \lim x_n \ge 0$.
>    - Lấy giới hạn: $L = L - L^2 \implies L^2 = 0 \implies L = 0$.
>    - Vậy $\lim_{n \to \infty} x_n = 0$.
> 
> 2. **Tìm $\lim_{n \to \infty} n x_n$**:
>    - Biến đổi nghịch đảo:
>      $$ \frac{1}{x_{n+1}} = \frac{1}{x_n(1 - x_n)} = \frac{1}{x_n} \cdot \frac{1}{1 - x_n} $$
>    - Sử dụng khai triển Taylor $\frac{1}{1 - x_n} = 1 + x_n + x_n^2 + O(x_n^3)$ khi $x_n \to 0$:
>      $$ \frac{1}{x_{n+1}} = \frac{1}{x_n} (1 + x_n + x_n^2 + O(x_n^3)) = \frac{1}{x_n} + 1 + x_n + O(x_n^2) $$
>      $$ \implies \frac{1}{x_{n+1}} - \frac{1}{x_n} = 1 + x_n + O(x_n^2) $$
>    - Vì $\lim_{n \to \infty} x_n = 0$, ta có:
>      $$ \lim_{n \to \infty} \left( \frac{1}{x_{n+1}} - \frac{1}{x_n} \right) = 1 $$
>    - Đặt $a_n = \frac{1}{x_n}$ và $b_n = n$. Dãy $b_n = n$ tăng ngặt ra $+\infty$.
>    - Tỉ số sai phân:
>      $$ \lim_{n \to \infty} \frac{a_{n+1} - a_n}{b_{n+1} - b_n} = \lim_{n \to \infty} \frac{\frac{1}{x_{n+1}} - \frac{1}{x_n}}{(n+1) - n} = 1 $$
>    - Theo **Định lý Stolz-Cesàro Thể 1**:
>      $$ \lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{1}{n x_n} = 1 \implies \lim_{n \to \infty} n x_n = 1 $$
> 
> 3. **Tìm $\lim_{n \to \infty} \frac{n(1 - n x_n)}{\ln n}$**:
>    - Biến đổi biểu thức:
>      $$ n(1 - n x_n) = n \left( 1 - \frac{n}{1/x_n} \right) = n \cdot \frac{\frac{1}{x_n} - n}{\frac{1}{x_n}} = \frac{\frac{1}{x_n} - n}{\frac{1}{n x_n}} $$
>    - Vì $\lim_{n \to \infty} \frac{1}{n x_n} = 1$, ta có:
>      $$ \lim_{n \to \infty} \frac{n(1 - n x_n)}{\ln n} = \lim_{n \to \infty} \frac{\frac{1}{x_n} - n}{\ln n} $$
>    - Đặt $u_n = \frac{1}{x_n} - n$ và $v_n = \ln n$. Dãy $v_n$ tăng ngặt ra $+\infty$.
>    - Tính sai phân:
>      $$ u_{n+1} - u_n = \left(\frac{1}{x_{n+1}} - (n+1)\right) - \left(\frac{1}{x_n} - n\right) = \left(\frac{1}{x_{n+1}} - \frac{1}{x_n}\right) - 1 = x_n + O(x_n^2) $$
>      $$ v_{n+1} - v_n = \ln(n + 1) - \ln n = \ln\left(1 + \frac{1}{n}\right) $$
>    - Lập tỉ số sai phân:
>      $$ \frac{u_{n+1} - u_n}{v_{n+1} - v_n} = \frac{x_n + O(x_n^2)}{\ln(1 + 1/n)} = \frac{n x_n + O(n x_n^2)}{n \ln(1 + 1/n)} $$
>    - Vì $\lim_{n \to \infty} n x_n = 1$, $\lim_{n \to \infty} n x_n^2 = 0$ và $\lim_{n \to \infty} n \ln(1 + 1/n) = 1$:
>      $$ \lim_{n \to \infty} \frac{u_{n+1} - u_n}{v_{n+1} - v_n} = \frac{1 + 0}{1} = 1 $$
>    - Theo **Định lý Stolz-Cesàro Thể 1**:
>      $$ \lim_{n \to \infty} \frac{\frac{1}{x_n} - n}{\ln n} = 1 \implies \lim_{n \to \infty} \frac{n(1 - n x_n)}{\ln n} = 1 $$
> 
> **Kết luận**: $\lim_{n \to \infty} n x_n = 1$ và $\lim_{n \to \infty} \frac{n(1 - n x_n)}{\ln n} = 1$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Cesaro-Stolz]]
- **Chuyên đề Khai triển Tiệm cận**: [[Pattern-GT-Asymptotic-Expansion]]
- **Chuyên đề Tổng Riemann & Giới hạn**: [[Pattern-GT-Riemann-Sum-Limit]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
