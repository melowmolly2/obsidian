---
title: "[Pattern-Ex] Hội tụ đều dãy/chuỗi hàm - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/chuoi-ham
aliases:
  - "[Pattern-Ex] Hội tụ đều"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Uniform-Convergence]]"
---

# 🎯 HỘI TỤ ĐỀU DÃY/CHUỖI HÀM - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài → Chấm điểm → Điền cột "Sai/Đúng" → Ghi chú lỗi → Review theo spaced repetition.
> **Mục tiêu**: Giải được trong 20-25 phút không tra tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Bài | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|-----|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Đợt 2 | Bài M-test 1 | [[olympic notes/2026/pdf_sources/lý thuyết chuỗi, dày hàm, chuổi hàm.pdf#page=5|lý thuyết chuỗi, dày hàm, chuổi hàm.pdf]] | 5 | ⭐⭐ | | | $\sum \frac{\sin nx}{n^2}$ |
| 2 | GT 2026 Đợt 2 | Bài M-test 2 | [[olympic notes/2026/pdf_sources/lý thuyết chuỗi, dày hàm, chuổi hàm.pdf#page=6|lý thuyết chuỗi, dày hàm, chuổi hàm.pdf]] | 6 | ⭐⭐ | | | $\sum \frac{x^n}{n^2}$ trên $[0,1]$ |
| 3 | GT 2026 Tuần 6 | Bài limit-int | [[olympic notes/2026/pdf_sources/Giải tích trên lớp tuần 5 (Chuỗi số, dãy hàm và chuối hàm).pdf#page=3|Giải tích trên lớp tuần 5 (Chuỗi số, dãy hàm và chuối hàm).pdf]] | 3 | ⭐⭐⭐ | | | $\int_0^1 \frac{nx}{1+n^2x^2}dx$ |
| 4 | Kỷ yếu 2022 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=20|OTSV2022_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | $\lim \int_0^1 f_n$, $f_n$ liên tục |
| 5 | Kỷ yếu 2019 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=16|OTSV2019_Ky_yeu.pdf]] | 16 | ⭐⭐⭐⭐ | | | $\frac{d}{dx}\sum f_n$, đổi limit-đạo hàm |
| 6 | Kỷ yếu 2018 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=14|OTSV2018_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | $f_n(x)=x^n/(1+x^n)$ |
| 7 | `Ly Thuyet Chuoi.pdf` | Chương 4 | [[olympic notes/tong hop bai giang/pdf_sources/Ly Thuyet Chuoi.pdf#page=50|Ly Thuyet Chuoi.pdf]] | 50 | ⭐⭐ | | | M-test, Dirichlet, Abel test |
| 8 | `lý thuyết chuỗi, dày hàm, chuổi hàm.pdf` | Bài tập 4.1-4.10 | [[olympic notes/2026/pdf_sources/lý thuyết chuỗi, dày hàm, chuổi hàm.pdf|lý thuyết chuỗi, dày hàm, chuổi hàm.pdf]] | - | ⭐⭐ | | | Các bài M-test cơ bản |

---

## 2. GỢI Ý GIẢI CHI TIẾT CHO TỪNG BÀI

### Bài 1: $\sum \frac{\sin nx}{n^2}$ (GT 2026 Đợt 2)
**Phân tích**: Chuỗi lượng giác cơ bản, dùng M-test.
- $|\frac{\sin nx}{n^2}| \le \frac{1}{n^2}$
- $\sum \frac{1}{n^2}$ hội tụ (chuỗi $p$-chuỗi, $p=2>1$)
- Theo Weierstrass M-test $\Rightarrow$ hội tụ đều trên $\mathbb{R}$
- **Kết quả**: Hội tụ đều $\Rightarrow$ có thể đổi limit vào tích phân/đạo hàm.

### Bài 2: $\sum \frac{x^n}{n^2}$ trên $[0,1]$ (GT 2026 Đợt 2)
**Phân tích**: Chuỗi lũy thừa trên đoạn khép.
- $|x| \le 1 \Rightarrow |\frac{x^n}{n^2}| \le \frac{1}{n^2}$
- $\sum \frac{1}{n^2}$ hội tụ
- Theo M-test $\Rightarrow$ hội tụ đều trên $[0,1]$
- **Lưu ý**: Tại $x=1$ trở thành $\sum 1/n^2$ hội tụ.

### Bài 3: $\int_0^1 \frac{nx}{1+n^2x^2}dx$ (GT 2026 Tuần 6)
**Phân tích**: Bài đổi limit - tích phân, KHÔNG hội tụ đều trên $[0,1]$.
- $f_n(x) = \frac{nx}{1+n^2x^2}$, $f_n \to 0$ điểm
- $\sup_{[0,1]} |f_n| = f_n(1/n) = 1/2 \not\to 0$ $\Rightarrow$ KHÔNG hội tụ đều
- **Cách giải**: Tách miền $[0,\delta] \cup [\delta,1]$
  - Trên $[\delta,1]$: $f_n \rightrightarrows 0$ đều $\Rightarrow \int_\delta^1 \to 0$
  - Trên $[0,\delta]$: $|f_n(x)| \le nx \le n\delta$, $\int_0^\delta n\delta dx = n\delta^2/2 \to 0$ nếu $\delta = 1/\sqrt{n}$
- **Kết quả**: $\lim \int_0^1 = 0$

### Bài 4: Kỷ yếu 2022 - GT Bảng A C3
**Phân tích**: Bài chuẩn đổi limit - tích phân với $f_n$ liên tục.
- Yêu cầu: Chứng minh $\lim \int_0^1 f_n = \int_0^1 f$ với điều kiện $f_n$ liên tục, hội tụ đều
- **Định lý dùng**: $f_n$ liên tục trên $[a,b]$, $f_n \rightrightarrows f \Rightarrow \lim \int f_n = \int f$
- **Cách làm**: Chứng minh hội tụ đều (thường dùng M-test hoặc định nghĩa $\sup|f_n-f|\to 0$)

### Bài 5: Kỷ yếu 2019 - GT Bảng B C2
**Phân tích**: Đổi limit - đạo hàm cho chuỗi hàm.
- Yêu cầu: $\frac{d}{dx} \sum f_n(x) = \sum f_n'(x)$
- **Điều kiện đủ**: $\sum f_n$ hội tụ điểm, $\sum f_n'$ hội tụ đều
- **Cách làm**: 
  1. Tìm $f_n'(x)$
  2. Chứng minh $\sum f_n'$ hội tụ đều (M-test)
  3. Áp dụng định lý đổi limit - đạo hàm

### Bài 6: Kỷ yếu 2018 - GT Bảng A C3
**Phân tích**: $f_n(x) = \frac{x^n}{1+x^n}$ - Phân biệt hội tụ điểm vs đều.
- Trên $[0,1)$: $x^n \to 0 \Rightarrow f_n \to 0$
- Tại $x=1$: $f_n(1) = 1/2$
- **Hội tụ điểm**: $f(x) = 0$ trên $[0,1)$, $f(1)=1/2$
- **Hội tụ đều**: 
  - Trên $[0,1)$: $\sup |f_n| \to 0$? Không, $\sup_{[0,1)} f_n(x) \ge f_n(1-1/n) \to 1/2$
  - Trên $[0,a]$ với $0<a<1$: $f_n \rightrightarrows 0$ đều (do $x^n \le a^n \to 0$)
- **Kết luận**: KHÔNG hội tụ đều trên $[0,1]$, nhưng hội tụ đều trên $[0,a]$ ($a<1$)

---

## 3. BẢNG PHÂN LOẠI KIỂU BÀI (ĐỂ NHẬN DIỆN NHANH)

| Kiểu bài | Đặc điểm nhận dạng | Công cụ chính | Mức độ |
|----------|-------------------|---------------|--------|
| **M-test cơ bản** | $\sum \frac{g_n(x)}{n^p}$, $|g_n|\le 1$ | $M_n = 1/n^p$ | ⭐⭐ |
| **M-test tìm max** | $\sup |f_n|$ cần đạo hàm | Tìm cực trị $f_n$ | ⭐⭐⭐ |
| **Đổi limit - tích phân** | Có $\lim \int f_n$ | Chứng minh hội tụ đều | ⭐⭐⭐ |
| **Đổi limit - đạo hàm** | Có $\frac{d}{dx}\sum f_n$ | Chứng minh $\sum f_n'$ hội tụ đều | ⭐⭐⭐⭐ |
| **Phân biệt điểm/đều** | $f_n(x) = x^n, \frac{nx}{1+n^2x^2}, \frac{x^n}{1+x^n}$ | Tìm $\sup |f_n-f|$ | ⭐⭐⭐ |
| **Dirichlet/Abel test** | Chuỗi lượng giác $\sum \frac{\sin nx}{n}, \sum \frac{\cos nx}{n}$ | Tổng phần bị chặn + đơn điệu | ⭐⭐⭐⭐ |
| **Đuôi vô hạn** | Miền $[0,\infty)$ hoặc $(0,1]$ | Tách miền + ước lượng đuôi | ⭐⭐⭐⭐ |

---

## 4. PHÂN TÍCH SAI LẦM (ĐIỀN SAU KHI LÀM BÀI)

### Mẫu điền:
| Bài | Sai lầm | Nguyên nhân | Cách sửa | Ngày review |
|-----|---------|-------------|----------|-------------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

### Danh sách sai lầm điển hình cần tránh:
- [ ] **Quên chứng minh hội tụ đều** trước khi đổi limit
- [ ] **Sai M-test**: Chọn $M_n$ không chặn được $|f_n|$ hoặc $\sum M_n$ phát tán
- [ ] **Nhầm điểm = đều**: Không kiểm tra $\sup |f_n-f| \to 0$
- [ ] **Quên điều kiện liên tục** của $f_n$ khi đổi limit-tích phân
- [ ] **Quên điều kiện $f_n' \rightrightarrows$** khi đổi limit-đạo hàm
- [ ] **Dirichlet test**: Quên kiểm tra "bị chặn đều" (hằng số không phụ thuộc $x$)
- [ ] **Tách miền sai** khi ước lượng đuôi (tail estimate)
- [ ] **Viết lời giải không chặt**: Không nêu tên định lý, không kiểm tra điều kiện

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

> **Tiêu chí "Đạt chuẩn"**: Làm đúng toàn bộ, không tra tài liệu, thời gian 20-25 phút, viết lời giải chặt chẽ theo mẫu OLP.

---

## 6. MẪU GIẢI CHUẨN CHO BÀI TOÁN OLP (COPY ĐỂ DÙNG)

> **Mẫu lời giải hoàn chỉnh**:
> **Bài**: Xét hội tụ đều của dãy hàm/chuỗi hàm... và tính $\lim \int...$ hoặc $\frac{d}{dx}\sum...$
> 
> **Giải**:
> 
> **Bước 1: Xác định giới hạn điểm**
> Với mọi $x \in [a,b]$, ta có $\lim_{n\to\infty} f_n(x) = f(x) = \dots$
> 
> **Bước 2: Chứng minh hội tụ đều**
> Ta ước lượng: $|f_n(x) - f(x)| = \dots \le M_n$ với $M_n = \dots$
> Vì $\sum M_n$ hội tụ / $M_n \to 0$ khi $n\to\infty$, theo định lý Weierstrass / định nghĩa hội tụ đều $\Rightarrow f_n \rightrightarrows f$ trên $[a,b]$.
> (Hoặc: Tính $\sup_{x\in[a,b]} |f_n(x)-f(x)| = \dots \to 0$)
> 
> **Bước 3: Áp dụng định lý đổi limit**
> Do $f_n$ liên tục trên $[a,b]$ và $f_n \rightrightarrows f$, theo định lý đổi giới hạn và tích phân:
> $$ \lim_{n\to\infty} \int_a^b f_n(x) dx = \int_a^b f(x) dx = \dots $$
> (Hoặc: Do $\sum f_n'$ hội tụ đều, theo định lý đổi giới hạn và đạo hàm: $\frac{d}{dx}\sum f_n = \sum f_n'$)
> 
> **Bước 4: Tính kết quả**
> $\int_a^b f(x) dx = \dots$ (hoặc $\sum f_n'(x) = \dots$)
> 
> **Kết luận**: $\lim \int f_n = \dots$ / $\frac{d}{dx}\sum f_n = \dots$

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Uniform-Convergence]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#6️⃣ CHUỖI HÀM & HỘI TỤ]]
- **INDEX Patterns**: [[INDEX-Patterns#🎯 GIẢI TÍCH (GT) - 31 Patterns]]