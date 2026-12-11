---
title: "[Pattern-Ex] Dãy Truy Hồi & Dãy Đặc Biệt - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/day-so
aliases:
  - "[Pattern-Ex] Dãy truy hồi và dãy đặc biệt"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Recurrence-Sequences]]"
  - "[[Pattern-GT-Cesaro-Stolz]]"
---

# 🎯 DÃY TRUY HỒI & DÃY ĐẶC BIỆT - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Nhận dạng nhanh kiểu dãy (tuyến tính / đồng biến / nghịch biến / biến đổi phân thức / tổng tích lũy / nghiệm ẩn) trước khi tính toán.
> **Mục tiêu**: Xử lý trọn vẹn 1 bài dãy số OLP (chứng minh hội tụ + tìm giới hạn + tốc độ hội tụ) trong 15–20 phút.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | GT 2026 Đợt 2 | Dãy truy hồi tuyến tính cấp 1 & cấp 2 hệ số hằng | ![[olympic notes/2026/pdf_sources/một số loại dãy quan trọng (1).pdf#page=1]] | 1 | ⭐⭐ | | | Nghiệm đặc trưng thực/kép/phức |
| 2 | GT 2026 Tuần 5 (Bài 7) | $x_1=2025, x_{n+1}=\frac{x_n^3+12x_n}{3x_n^2+4}$ + $y_n = \sum \frac{x_k}{2^{n-k+1}}$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf#page=1]] | 1 | ⭐⭐⭐ | | | Tỉ số $\frac{x_n-2}{x_n+2}$ + Toeplitz |
| 3 | GT 2026 Tuần 6 (Bài 3) | $f(1)=2, \sum_{k=1}^n f(k)=n^2 f(n) \implies \lim n^2 f(n)$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1]] | 1 | ⭐⭐ | | | Đưa về $S_n$ rồi telescoping |
| 4 | GT 2026 Tuần 5 (Bài 5) | Dãy $(a_n)$ thỏa $\cos a_n = \frac{a_n}{n}$, tìm giới hạn | ![[olympic notes/2026/pdf_sources/Giải tích tuần 5.pdf#page=1]] | 1 | ⭐⭐ | | | IVT tồn tại nghiệm + kẹp |
| 5 | GT 2026 Tuần 6 (Bài 7) | $c_1<0$, $c_{n+1}$ là nghiệm thực nhỏ nhất của $P_n(x)=x^{2n}+\sum c_k x^{2n-2k}$ | ![[olympic notes/2026/pdf_sources/Giải tích tuần 6.pdf#page=1]] | 1 | ⭐⭐⭐⭐ | | | Thế $c_n$ vào $P_n(x)$ xét dấu |
| 6 | OLP 2022 GT A.1 / B.1 | $u_n = \sum_{k=1}^n \frac{1}{k!}$: điều kiện $u_n > \frac{3}{2}$, hội tụ & tính vô tỉ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=24]] | 24 | ⭐⭐ | | | Chặn đuôi chuỗi + phản chứng |
| 7 | OLP 2023 GT A.1 / B.1 | Khảo sát dãy $(u_n)$ và tìm $n$ sao cho $u_n > \frac{5}{4}$ | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=11]] | 11 | ⭐⭐⭐ | | | Đơn điệu + đánh giá sai phân |
| 8 | OLP 2019 GT A.1 | Chứng minh dãy truy hồi hội tụ và tìm giới hạn | ![[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=14]] | 14 | ⭐⭐⭐ | | | Xem đề & hướng dẫn trong Kỷ yếu |
| 9 | Tuyển chọn OLP | Dãy phân tuyến tính nghịch biến $x_1=2, x_{n+1}=\frac{2}{1+x_n}$ | ![[olympic notes/tong hop bai giang/pdf_sources/A collection of limits.pdf#page=1]] | 1 | ⭐⭐ | | | Dãy con chẵn-lẻ vs đổi biến $y_n$ |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 3: $f(1) = 2$, $f(1) + f(2) + \dots + f(n) = n^2 f(n)$ (GT 2026 Tuần 6)
**Đề bài**: Tính $\lim_{n \to \infty} n^2 f(n)$.

**Phân tích & Hướng dẫn**:
1. Đặt $S_n = \sum_{k=1}^n f(k) = n^2 f(n)$. Khi đó $S_1 = f(1) = 2$ và với $n \ge 2$:
   $$ f(n) = S_n - S_{n-1}. $$
2. Thay vào giả thiết:
   $$ S_n = n^2 (S_n - S_{n-1}) \iff (n^2 - 1) S_n = n^2 S_{n-1} \iff S_n = \frac{n^2}{(n-1)(n+1)} S_{n-1}. $$
3. Nhân dồn từ $k = 2$ đến $n$ (telescoping):
   $$ S_n = S_1 \prod_{k=2}^n \frac{k^2}{(k-1)(k+1)} = 2 \cdot \frac{2 \cdot 3 \cdots n}{1 \cdot 2 \cdots (n-1)} \cdot \frac{2 \cdot 3 \cdots n}{3 \cdot 4 \cdots (n+1)} = 2 \cdot \frac{n}{1} \cdot \frac{2}{n+1} = \frac{4n}{n+1}. $$
4. Lấy giới hạn: $\lim_{n \to \infty} n^2 f(n) = \lim_{n \to \infty} S_n = 4$.

---

### Bài 4: Dãy nghiệm $\cos a_n = \frac{a_n}{n}$ (GT 2026 Tuần 5)
**Đề bài**: Chứng minh tồn tại dãy số thực $(a_n)$ thỏa $\cos a_n = \frac{a_n}{n}$ ($\forall n \in \mathbb{N}^*$) và tìm giới hạn (với $a_n \in [0, \frac{\pi}{2}]$).

**Phân tích & Hướng dẫn**:
1. Xét $g_n(x) = \cos x - \frac{x}{n}$ trên $\left[0, \frac{\pi}{2}\right]$.
2. $g_n$ liên tục, $g_n'(x) = -\sin x - \frac{1}{n} < 0$ (giảm ngặt), $g_n(0) = 1 > 0$, $g_n(\frac{\pi}{2}) = -\frac{\pi}{2n} < 0$.
3. Do đó với mỗi $n \ge 1$ tồn tại duy nhất $a_n \in \left(0, \frac{\pi}{2}\right)$ sao cho $\cos a_n = \frac{a_n}{n}$.
4. Từ $0 < \cos a_n = \frac{a_n}{n} < \frac{\pi}{2n} \to 0$, suy ra $\lim_{n \to \infty} \cos a_n = 0$.
5. Vì $a_n \in \left(0, \frac{\pi}{2}\right)$ và hàm $\arccos$ liên tục trên $[0, 1]$, ta kết luận $\lim_{n \to \infty} a_n = \frac{\pi}{2}$.
*(Lưu ý: Nếu đề chỉ yêu cầu tồn tại một dãy $(a_n)$ bất kỳ trên $\mathbb{R}$, cách chọn $a_n \in (0, \frac{\pi}{2})$ cho lời giải ngắn và chặt nhất; còn nếu mở rộng tìm $a_n$ sao cho $a_n$ lớn nhất thì $\frac{a_n}{n} \to 1$ tùy nhánh.)*

---

### Bài 5: Dãy nghiệm nhỏ nhất $c_{n+1}$ của $P_n(x) = x^{2n} + c_1 x^{2n-2} + \dots + c_{n-1} x^2 + c_n$ (GT 2026 Tuần 6)
**Phân tích & Hướng dẫn**:
1. Với $n = 1$: $P_1(x) = x^2 + c_1$. Vì $c_1 < 0$, $P_1$ có hai nghiệm $\pm \sqrt{-c_1}$, nên nghiệm nhỏ nhất $c_2 = -\sqrt{-c_1} < 0$.
2. Quy nạp chứng minh $c_n < 0$ với mọi $n \ge 1$ và $c_{n+1} < c_n$ với mọi $n \ge 2$:
   - Giả sử $c_1, \dots, c_n$ xác định và $c_k < 0$. Khi đó $P_n(0) = c_n < 0$ và $\lim_{x \to -\infty} P_n(x) = +\infty$.
   - Theo IVT, $P_n$ luôn có ít nhất một nghiệm âm (và vì là đa thức nên tập nghiệm hữu hạn, suy ra nghiệm thực nhỏ nhất $c_{n+1} < 0$ luôn xác định!).
3. So sánh $c_{n+1}$ với $c_n$ ($n \ge 2$):
   - Viết hệ thức nối giữa $P_n$ và $P_{n-1}$:
     $$ P_n(x) = x^2 P_{n-1}(x) + c_n. $$
   - Thay $x = c_n$ (vốn là nghiệm của $P_{n-1}$, tức $P_{n-1}(c_n) = 0$):
     $$ P_n(c_n) = c_n^2 \cdot 0 + c_n = c_n < 0. $$
   - Mặt khác $\lim_{x \to -\infty} P_n(x) = +\infty$, nên theo IVT tồn tại nghiệm $r < c_n$ của $P_n$.
   - Vì $c_{n+1}$ là nghiệm **nhỏ nhất** của $P_n$, suy ra $c_{n+1} \le r < c_n$. Vậy $(c_n)_{n \ge 2}$ là dãy **giảm ngặt**!

---

### Bài 6: $u_n = \sum_{k=1}^n \frac{1}{k!}$ (OLP 2022 GT A.1)
**Phân tích & Hướng dẫn**:
1. Tính trực tiếp: $u_1 = 1$, $u_2 = \frac{3}{2}$, $u_3 = \frac{5}{3} > \frac{3}{2}$. Vì $u_n$ tăng ngặt, $u_n > \frac{3}{2} \iff n \ge 3$.
2. Chặn trên: với $k \ge 2$, $k! \ge 2^{k-1}$, nên $u_n \le 1 + \sum_{k=2}^n \frac{1}{2^{k-1}} < 3$. Dãy tăng bị chặn trên nên hội tụ về $L = e - 1$.
3. Chứng minh $L$ vô tỉ (nếu câu c yêu cầu): giả sử $L = \frac{p}{q}$ ($q \ge 1$), nhân $q!$ vào $0 < L - u_q = \sum_{k=q+1}^\infty \frac{1}{k!} < \frac{1}{q! \cdot q}$ thu được một số nguyên nằm strictly giữa $0$ và $1$ (mâu thuẫn!).

---

### Bài 9: Dãy nghịch biến $x_1 = 2$, $x_{n+1} = \frac{2}{1 + x_n}$
**Hai cách giải kinh điển**:
- **Cách 1 (Dãy con chẵn-lẻ)**:
  - Dễ thấy $x_n > 0$ và $f(x) = \frac{2}{1 + x}$ nghịch biến trên $(0, +\infty)$, nên $g(x) = f(f(x)) = \frac{2(1+x)}{3+x}$ đồng biến trên $(0, +\infty)$.
  - Tính vài số hạng đầu: $x_1 = 2, x_2 = \frac{2}{3}, x_3 = \frac{6}{5}, x_4 = \frac{10}{11}$.
  - Vì $x_3 < x_1$, dãy con lẻ $(x_{2k-1})$ giảm bị chặn dưới bởi $0$ nên hội tụ về $L_1 \ge 0$; vì $x_4 > x_2$, dãy con chẵn $(x_{2k})$ tăng bị chặn trên bởi $2$ nên hội tụ về $L_2 > 0$.
  - Cả $L_1, L_2$ đều là nghiệm không âm của $g(L) = L \iff \frac{2(1+L)}{3+L} = L \iff L^2 + L - 2 = 0 \implies L = 1$. Do đó $L_1 = L_2 = 1 \implies \lim x_n = 1$.
- **Cách 2 (Phân tuyến tính — cực nhanh)**:
  - Hai nghiệm của $x = \frac{2}{1+x}$ là $r_1 = 1, r_2 = -2$.
  - Đặt $y_n = \frac{x_n - 1}{x_n + 2} \implies y_{n+1} = \frac{\frac{2}{1+x_n} - 1}{\frac{2}{1+x_n} + 2} = \frac{1 - x_n}{2 x_n + 4} = -\frac{1}{2} y_n$.
  - Suy ra $y_n = \left(-\frac{1}{2}\right)^{n-1} y_1 \to 0 \implies x_n \to 1$.

---

## 3. BẢNG PHÂN TÍCH SAI LẦM

| STT | Lỗi sai thường gặp | Nguyên nhân gốc rễ | Cách khắc phục |
|---|---|---|---|
| 1 | Chỉ kiểm tra $x_2 < x_1$ rồi kết luận dãy giảm dù $f$ nghịch biến | Không xét dấu $f'(x)$ | Luôn tính $f'(x)$ trước: $f' \ge 0$ mới dùng $x_2 - x_1$; $f' \le 0$ phải tách chẵn-lẻ |
| 2 | Giải $f(f(L)) = L$ nhưng bỏ sót chu kỳ bậc 2 ($L_1 \ne L_2$) | Tưởng $f(f(x))=x$ luôn tương đương $f(x)=x$ | Bắt buộc giải đầy đủ $f(f(x)) - x = 0$ và chia cho đa thức/nhân tử $f(x) - x$ |
| 3 | Ở bài dãy nghiệm $P_n(x_n)=0$, cố tìm nghiệm tường minh | Quên dùng định lý IVT so sánh $P_{n+1}(x_n)$ | Thay ngay $x_n$ vào $P_{n+1}$ nhờ quan hệ đệ quy giữa $P_n$ và $P_{n-1}$ |

---

## 4. TIẾN ĐỘ LUYỆN TẬP (PROGRESS TRACKING)

- [ ] Làm trơn tru bài truy hồi bậc 3 (Bài 2) và bài tổng tích lũy (Bài 3)
- [ ] Làm độc lập bài dãy nghiệm đa thức (Bài 5)
- [ ] Đối chiếu lời giải chính thức OLP 2022 & OLP 2023 trong Kỷ yếu
