---
title: "[Chuyên đề] - Dãy số & Giới hạn"
date: 2026-11-20
tags:
  - OLP/ly-thuyet
  - OLP/giai-tich
  - OLP/day-so-gioi-han
related:
  - "[[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]"
  - "[[04-MOC-Khoa-2026#GIAI ĐOẠN 1: TRƯỚC ĐỢT 1 (Cơ bản - 12 tuần)]]"
---

# 🎯 Dãy số & Giới hạn

> **Nguồn**: `2026/pdf_sources/Giải tích tuần 1 (Tính liên tục của hàm số).pdf` + `Van Phu Quoc Tap 1`
> **Mức độ**: Cơ bản - **Bắt buộc nắm vững 100%**
> **Ưu tiên OLP**: ⭐⭐⭐⭐⭐ / 5 (Xuất hiện mọi đề, nền tảng cho toàn bộ GT)

---

## 1️⃣ ĐỊNH NGHĨA & KHÁI NIỆM CỐT LÕI

> [!info] Định nghĩa: Giới hạn dãy số
> Dãy $(x_n)$ có giới hạn $L$ (ký hiệu $\lim_{n\to\infty} x_n = L$) nếu:
> $$\forall \varepsilon > 0, \exists N \in \mathbb{N}: \forall n \ge N, |x_n - L| < \varepsilon$$

> [!info] Định nghĩa: Dãy Cauchy
> $(x_n)$ là dãy Cauchy nếu $\forall \varepsilon > 0, \exists N: \forall m,n \ge N, |x_m - x_n| < \varepsilon$

> [!info] Định nghĩa: Dãy đơn điệu
> - Tăng: $x_{n+1} \ge x_n, \forall n$
> - Giảm: $x_{n+1} \le x_n, \forall n$

**Ký hiệu quan trọng**: $\limsup x_n = \lim_{n\to\infty} \sup_{k\ge n} x_k$, $\liminf x_n = \lim_{n\to\infty} \inf_{k\ge n} x_k$

---

## 2️⃣ ĐỊNH LÝ QUAN TRỌNG (Phải thuộc lòng + Hiểu điều kiện)

| STT | Định lý | Điều kiện (✓) | Kết luận | Ứng dụng OLP |
|-----|---------|---------------|----------|--------------|
| 1 | **Định lý Weierstrass** | Dãy đơn điệu + Chặn | Hội tụ | Chứng minh hội tụ KHÔNG cần tìm giới hạn |
| 2 | **Định lý Cauchy** | Không gian đầy đủ (R, R^n) | Dãy hội tụ $\iff$ Dãy Cauchy | Chứng minh hội tụ khi không biết giới hạn |
| 3 | **Định lý Cesàro-Stolz** | $(b_n)$ tăng chặt, $b_n \to \infty$ | $\lim \frac{a_n}{b_n} = \lim \frac{a_{n+1}-a_n}{b_{n+1}-b_n}$ | Tính giới hạn dạng $\frac{0}{0}, \frac{\infty}{\infty}$ cho dãy |
| 4 | **Định lý squeezing (Kẹp)** | $x_n \le y_n \le z_n$, $\lim x_n = \lim z_n = L$ | $\lim y_n = L$ | Ước lượng giới hạn khó |
| 5 | **Định lý Heine** | $\lim_{n\to\infty} x_n = L$ | $\forall f$ liên tục tại $L: \lim f(x_n) = f(L)$ | Tính giới hạn qua hàm liên tục |
| 6 | **Giới hạn nổi tiếng** | - | $(1+\frac{1}{n})^n \to e$, $\frac{\ln(1+n)}{n} \to 0$, $\frac{a^n}{n!} \to 0$ ($a>0$) | Dùng trực tiếp, biến đổi về dạng này |

---

## 3️⃣ KỸ THUẬT / QUY TRÌNH TÍNH GIỚI HẠN DÃY

> [!tip] **Quy trình chuẩn**
> 1. **Nhận dạng**: Dãy số / Hàm số / Dạng bất định
> 2. **Thử trực tiếp**: Thay $n\to\infty$, xem có dạng xác định không
> 3. **Nếu dạng bất định** ($\frac{0}{0}, \frac{\infty}{\infty}, 0\cdot\infty, \infty-\infty, 1^\infty, 0^0, \infty^0$):
>    - **Dãy**: Cesàro-Stolz, kẹp, biến đổi về giới hạn nổi tiếng, $\ln$ cho dạng lũy thừa
>    - **Hàm**: L'Hospital, Taylor, biến đổi, kẹp
> 4. **Kiểm tra**: Có thỏa mãn điều kiện định lý không?
> 5. **Kết luận**: Viết rõ $\lim = ...$

### Ví dụ điển hình: Cesàro-Stolz
**Bài**: $\lim_{n\to\infty} \frac{1+2+...+n}{n^2}$
**Lời giải**:
1. Nhận dạng: $\frac{\infty}{\infty}$, tử là tổng $\to$ dùng Cesàro-Stolz
2. $a_n = 1+...+n = \frac{n(n+1)}{2}$, $b_n = n^2$ (tăng chặt, $\to\infty$)
3. $\frac{a_{n+1}-a_n}{b_{n+1}-b_n} = \frac{n+1}{2n+1} \to \frac{1}{2}$
4. Suy ra $\lim = \frac{1}{2}$

---

## 4️⃣ CÁC KIỂU BÀI TẬP ĐIỂN HÌNH

| Kiểu bài | Đặc điểm nhận dạng | Cách làm cốt lõi | Ví dụ | Độ khó |
|----------|-------------------|------------------|-------|--------|
| 1. **Tính limit trực tiếp** | Dãy đơn giản, hàm cơ bản | Thay số, quy tắc đại số limit | $\lim \frac{3n^2+1}{2n^2-5}$ | ⭐ |
| 2. **Cesàro-Stolz** | Tử/mẫu là tổng, hoặc $\frac{a_n}{b_n}$ với $b_n$ tăng | $\frac{\Delta a_n}{\Delta b_n}$ | $\lim \frac{\sum_{k=1}^n k^2}{n^3}$ | ⭐⭐ |
| 3. **Kẹp (Squeezing)** | Dãy khó, có thể chặn trên/dưới | Tìm $x_n, z_n$ đơn giản hơn, cùng limit | $\lim \frac{\sin n}{n}$ | ⭐⭐ |
| 4. **Giới hạn $1^\infty$** | Dạng $(1+u_n)^{v_n}$, $u_n\to 0, v_n\to\infty$ | Viết $e^{v_n \ln(1+u_n)} \sim e^{v_n u_n}$ | $\lim (1+\frac{1}{n})^{n^2}$ | ⭐⭐⭐ |
| 5. **Định nghĩa $\varepsilon-N$** | "Chứng minh theo định nghĩa" | Tìm $N(\varepsilon)$ thỏa mãn | Chứng minh $\lim \frac{1}{n}=0$ | ⭐⭐⭐ |
| 6. **Dãy quy nạp** | $x_{n+1} = f(x_n)$ | Chứng minh đơn điệu + chặn $\to$ có limit $\to$ giải $L=f(L)$ | $x_{n+1}=\sqrt{2+x_n}$ | ⭐⭐⭐⭐ |
| 7. **$\limsup/\liminf$** | "Tìm $\limsup$, $\liminf$" hoặc "Tất cả giá trị limit" | Tìm các dãy con, lấy sup/inf | $x_n = (-1)^n + \frac{1}{n}$ | ⭐⭐⭐ |

---

## 5️⃣ CÁM BẪY & LỖI THƯỜNG GẶP

| Cạm bẫy | Mô tả | Cách tránh | Note sai lầm |
|---------|-------|------------|--------------|
| 1. **Quên DK Cesàro-Stolz** | $b_n$ phải **tăng chặt** VÀ $b_n \to \infty$ | Luôn kiểm tra 2 điều kiện trước khi áp dụng | [[Mistake-Cesaro-Stolz-DK]] |
| 2. **Nhầm $\limsup$ vs $\sup$** | $\limsup$ là limit của sup đuôi, không phải sup toàn dãy | Vẽ đồ thị dãy, hiểu $\limsup$ = limit điểm tích lũy lớn nhất | |
| 3. **Dùng L'Hospital cho dãy** | L'Hospital chỉ cho **hàm số**, không dùng trực tiếp cho dãy | Dãy $\to$ Cesàro-Stolz hoặc biến đổi về hàm | |
| 4. **Quên kiểm tra đơn điệu** | Weierstrass cần đơn điệu + chặn | Luôn chứng minh 2 điều kiện | |
| 5. **Ký hiệu $\lim$ vs $\limsup$** | Dãy không hội tụ vẫn có $\limsup$, $\liminf$ | Phân biệt rõ: hội tụ $\iff \limsup = \liminf$ | |

---

## 6️⃣ CÔNG THỨC / ĐỊNH LÝ PHẢI THUỘC LÒNG

> [!tip] **Must-memorize**
> - $\lim_{n\to\infty} (1+\frac{1}{n})^n = e$
> - $\lim_{n\to\infty} \frac{\ln n}{n} = 0$, $\lim_{n\to\infty} \frac{a^n}{n!} = 0\ (a>0)$
> - $\lim_{n\to\infty} \sqrt[n]{n} = 1$
> - Cesàro-Stolz: $\lim \frac{a_n}{b_n} = \lim \frac{a_{n+1}-a_n}{b_{n+1}-b_n}$ (DK: $b_n\uparrow, b_n\to\infty$)
> - Dãy hội tụ $\implies$ Chặn, Dãy Cauchy $\iff$ Hội tụ (trong $\mathbb{R}$)
> - $\limsup x_n = \lim_{n\to\infty} \sup_{k\ge n} x_k$, $\liminf x_n = \lim_{n\to\infty} \inf_{k\ge n} x_k$

---

## 7️⃣ LIÊN HỆ VỚI CHUYÊN ĐỀ KHÁC

| Chuyên đề liên quan | Mối liên hệ | Note liên kết |
|---------------------|-------------|---------------|
| **Hàm số & Liên tục** | $\lim_{x\to x_0} f(x)$ dùng định nghĩa dãy (Heine) | [[01-MOC-Giai-Tich]] *(Hàm số liên tục)* |
| **Đạo hàm** | $\lim_{h\to 0} \frac{f(x+h)-f(x)}{h}$ - bản chất là limit | [[01-MOC-Giai-Tich]] *(Đạo hàm)* |
| **Tích phân** | Tích phân Riemann = limit tổng Riemann | [[01-MOC-Giai-Tich]] *(Tích phân)* |
| **Chuỗi số** | $\sum a_n$ hội tụ $\iff$ dãy tổng phần $S_n$ hội tụ | [[01-MOC-Giai-Tich]] *(Chuỗi số)* |
| **Không gian metric** | Giới hạn tổng quát hóa trong metric space | [[01-MOC-Giai-Tich]] *(Không gian metric)* |

---

## 8️⃣ BÀI TẬP ĐÃ LÀM (Tracking)

| Bài | Nguồn | Trang | Kết quả | Ghi chú | Ngày |
|-----|-------|-------|---------|---------|------|
| 1-5 | Khóa 2026 Tuần 1 BTN | | ⬜ | | |
| 1.1-1.10 | Van Phu Quoc Tap 1 Chương 1 | | ⬜ | | |
| Cesàro-Stolz | `định lý Cesaro-Stolz (1).pdf` | | ⬜ | | |
| Đề OLP 2010 Câu 1 | `OTSV2010_Ky_yeu.pdf` | | ⬜ | | |

---

## 9️⃣ ÔN TẬP NHANH (Cheat Sheet 1 trang)

> **Copy phần dưới ra file riêng hoặc in A5**
```
DÃY SỐ & GIỚI HẠN - CHEAT SHEET OLP
═══════════════════════════════════════
Định nghĩa: ∀ε>0 ∃N: n≥N ⇒ |x_n-L|<ε
ĐK hội tụ: Đơn điệu + Chặn (Weierstrass)
Cauchy: |x_m-x_n|<ε (m,n≥N) ⟺ Hội tụ (trong R)

LIMIT NỔI TIẾNG:
(1+1/n)^n → e
ln n / n → 0
a^n / n! → 0
ⁿ√n → 1
sin n / n → 0

CÉSÀRO-STOLZ: lim a_n/b_n = lim Δa_n/Δb_n
  DK: b_n TĂNG CHẤT, b_n→∞

KẸP: x_n ≤ y_n ≤ z_n, lim x_n = lim z_n = L ⇒ lim y_n = L

DẠNG 1^∞: (1+u_n)^{v_n} = e^{v_n ln(1+u_n)} ~ e^{v_n u_n}

LIMSUP/LIMINF:
limsup = lim sup_{k≥n} x_k = limit điểm tích lũy lớn nhất
Hội tụ ⟺ limsup = liminf

❌ CẤM BẪY:
- Cesàro-Stolz: KIỂM TRA DK b_n tăng chặt + b_n→∞
- L'Hospital: CHỈ CHO HÀM, KHÔNG DÙNG CHO DÃY
- ĐK Weierstrass: CẢ HAI đơn điệu VÀ chặn
```

---

## 🔟 Ghi chú bổ sung & REVIEW

- [x] Hoàn thiện note này
- [ ] Làm flashcard cho: Cesàro-Stolz DK, Giới hạn nổi tiếng, $\limsup/\liminf$
- [ ] Làm thêm bài: 10 bài Cesàro-Stolz, 5 bài kẹp, 5 bài $1^\infty$ từ VPQ Tap 1
- [ ] Review lần 1: 2026-11-23 (+3 days)
- [ ] Review lần 2: 2026-11-27 (+1 week)
- [ ] Review lần 3: 2026-12-20 (+1 month)