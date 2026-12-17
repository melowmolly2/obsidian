---
title: "Cheatsheet: Dãy số & Giới hạn - Công thức & Định lý cốt lõi"
date: 2026-11-20
tags:
  - OLP/cong-thuc
  - OLP/giai-tich
  - OLP/day-so-gioi-han
related:
  - "[[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]"
  - "[[Theory-Day-So-Gioi-Han]]"
---

# 📐 Cheatsheet: Dãy số & Giới hạn

> **Mục đích**: In ra A5, mang theo ôn tập nhanh
> **Cập nhật**: 2026-11-20

---

## 🔑 KÝ HIỆU & QUY ƯỚC

| Ký hiệu | Ý nghĩa |
|---------|---------|
| $x_n \to L$ | $\lim_{n\to\infty} x_n = L$ |
| $x_n = o(y_n)$ | $x_n/y_n \to 0$ |
| $x_n \sim y_n$ | $x_n/y_n \to 1$ |
| $\limsup x_n$ | $\lim_{n\to\infty} \sup_{k\ge n} x_k$ |
| $\liminf x_n$ | $\lim_{n\to\infty} \inf_{k\ge n} x_k$ |

---

## 📋 DANH SÁCH CÔNG THỨC / ĐỊNH LÝ

### 1. Định nghĩa & Công thức cơ bản (Phải thuộc lòng 100%)
| # | Công thức | Khi nào dùng |
|---|-----------|--------------|
| 1 | $\lim x_n = L \iff \forall \varepsilon>0, \exists N: n\ge N \Rightarrow \vert x_n-L\vert<\varepsilon$ | Chứng minh theo định nghĩa |
| 2 | $x_n \to L \iff x_n - L = o(1)$ | Biến đổi dạng |
| 3 | $x_n \to L \iff \forall$ dãy con $x_{n_k} \to L$ | Chứng minh không hội tụ |

### 2. Định lý quan trọng (Điều kiện ✓ → Kết luận)
| # | Định lý | Điều kiện (✓) | Kết luận | Ứng dụng |
|---|---------|---------------|----------|----------|
| 1 | **Weierstrass** | Đơn điệu + Chặn | Hội tụ | Chứng minh hội tụ không cần limit |
| 2 | **Cauchy** | Trong $\mathbb{R}$ | Cauchy $\iff$ Hội tụ | Chứng minh hội tụ khi không biết limit |
| 3 | **Cesàro-Stolz** | $b_n\uparrow$, $b_n\to\infty$, **$\lim \frac{\Delta a_n}{\Delta b_n}$ TỒN TẠI** | $\lim \frac{a_n}{b_n} = \lim \frac{\Delta a_n}{\Delta b_n}$ | Tính limit dạng $\frac{\infty}{\infty}$ có tổng |
| 4 | **Squeezing (Kẹp)** | $x_n \le y_n \le z_n$, $\lim x_n = \lim z_n = L$ | $\lim y_n = L$ | Ước lượng limit khó |
| 5 | **Heine** | $x_n \to L$, $f$ liên tục tại $L$ | $f(x_n) \to f(L)$ | Tính limit qua hàm liên tục |
| 6 | **$\limsup/\liminf$** | Luôn tồn tại ($\pm\infty$) | Hội tụ $\iff \limsup = \liminf = L$ | Xử lý dãy không hội tụ |

### 3. Kỹ thuật tính toán (Algorithm)
| # | Kỹ thuật | Các bước | Dạng bài |
|---|----------|----------|----------|
| 1 | **Cesàro-Stolz** | 1. Check DK $b_n\uparrow,\to\infty$ 2. Tính $\frac{a_{n+1}-a_n}{b_{n+1}-b_n}$ 3. **Chỉ kết luận khi limit tồn tại** | $\frac{\sum}{n^k}, \frac{\sum a_k}{b_n}$ |
| 2 | **Kẹp** | 1. Tìm $x_n, z_n$ đơn giản 2. Chứng minh $x_n \le y_n \le z_n$ 3. Tính limit 2 bên | $\frac{\sin n}{n}, \frac{(-1)^n}{n}$ |
| 3 | **Dạng $1^\infty$** | $(1+u_n)^{v_n} = e^{v_n\ln(1+u_n)} \sim e^{v_n u_n}$ ($u_n\to 0$) | $(1+\frac{1}{n})^{n^2}$ |
| 4 | **$\ln$ cho lũy thừa** | $x_n = y_n^{z_n} \Rightarrow \ln x_n = z_n \ln y_n$ | $n^{\frac{1}{n}}, (\frac{n}{n+1})^n$ |
| 5 | **Biến đổi về limit nổi tiếng** | Viết lại dạng $(1+1/n)^n$, $\ln n/n$, $a^n/n!$, $\sqrt[n]{n}$ | Các limit phức tạp |

### 4. Giới hạn nổi tiếng (Must-memorize)
| # | Limit | Ký hiệu | Ứng dụng |
|---|-------|---------|----------|
| 1 | $\lim_{n\to\infty} (1+\frac{1}{n})^n = e$ | $e$ | Cơ sở mọi limit $1^\infty$ |
| 2 | $\lim_{n\to\infty} (1+\frac{a}{n})^n = e^a$ | $e^a$ | Biến đổi $1^\infty$ |
| 3 | $\lim_{n\to\infty} \frac{\ln n}{n} = 0$ | log chậm hơn tuyến tính | Kẹp, so sánh |
| 4 | $\lim_{n\to\infty} \frac{a^n}{n!} = 0$ ($a>0$) | giai thừa tăng nhanh nhất | Kẹp, so sánh |
| 5 | $\lim_{n\to\infty} \sqrt[n]{n} = 1$ | căn bậc n | Kẹp, Cauchy/Weierstrass |
| 6 | $\lim_{n\to\infty} \frac{n^k}{a^n} = 0$ ($a>1$) | mũ tăng nhanh hơn đa thức | So sánh dãy |
| 7 | $\lim_{n\to\infty} \frac{\sin n}{n} = 0$ | Kẹp $-\frac{1}{n} \le \dots \le \frac{1}{n}$ | Dãy lượng giác |

### 5. Kết quả điển hình (Corollary - Hay gặp OLP)
| # | Kết quả | Điều kiện | Công thức |
|---|---------|-----------|-----------|
| 1 | Limit trung bình Cesàro | $x_n \to L$ | $\frac{x_1+...+x_n}{n} \to L$ |
| 2 | Limit Stolz dạng $0/0$ | $a_n\to 0, b_n\to 0$, $b_n$ giảm chặt, $b_n>0$ | $\lim \frac{a_n}{b_n} = \lim \frac{\Delta a_n}{\Delta b_n}$ |
| 3 | Dãy quy nạp hội tụ | $x_{n+1}=f(x_n)$, $f$ liên tục, đơn điệu | Giải $L=f(L)$ sau khi chứng minh hội tụ |
| 4 | $\limsup/\liminf$ dãy con | $x_n$ bất kỳ | $\limsup x_n = \sup\{L: \exists n_k, x_{n_k}\to L\}$ |

---

## ⚡ QUY TRÌNH NHẬN DẠNG NHANH

```
Gặp LIMIT DÃY SỐ
    │
    ├─> Thử thay n→∞: Có limit xác định? ──Yes──> XONG
    │           │
    │           No (Dạng bất định)
    │           │
    ├─> Dạng ∑/n^k hoặc ∑a_k/b_n? ──Yes──> CESARO-STOLZ (Check DK!)
    │           │                    │
    │           │                    └─> Limit tồn tại? ──Yes──> XONG
    │           │                                │
    │           │                                No
    │           │
    ├─> Có sin/cos/(-1)^n? ──Yes──> KẸP (Squeezing)
    │           │
    ├─> Dạng (1+u_n)^{v_n} (1^∞)? ──Yes──> e^{v_n u_n} (v_n u_n có limit?)
    │           │
    ├─> Dạng lũy thừa a_n^{b_n}? ──Yes──> ln → b_n ln a_n
    │           │
    ├─> Cần chứng minh hội tụ? ──Yes──> WEIERSTRASS (Đơn điệu + Chặn) hoặc CAUCHY
    │           │
    └─> Mặc định: Biến đổi về LIMIT NỔI TIẾNG + KẸP + LOG
```

---

## 🎯 BÀI TẬP ĐIỂN HÌNH (Must-know patterns)

| Pattern | Đề bài thường có dạng | Giải pháp 1 dòng | File ví dụ |
|---------|----------------------|------------------|------------|
| 1 | $\lim \frac{1^k+2^k+...+n^k}{n^{k+1}}$ | Cesàro-Stolz 1 lần → $\frac{1}{k+1}$ | VPQ Tap 1 |
| 2 | $\lim \frac{\sum_{i=1}^n a_i}{b_n}$ ($b_n\uparrow$) | Cesàro-Stolz | OLP 2015 |
| 3 | $\lim x_n$ với $x_{n+1}=f(x_n)$ | Chứng minh đơn điệu + chặn → $L=f(L)$ | VPQ Tap 1 |
| 4 | $\lim (1+u_n)^{v_n}$ | $e^{\lim v_n u_n}$ | `A collection of limits` |
| 5 | Tìm $\limsup, \liminf$ của $x_n = (-1)^n + 1/n$ | Dãy con chẵn/lẻ → $1, -1$ | OLP 2018 |
| 6 | Chứng minh $\lim x_n = 0$ theo định nghĩa $\varepsilon-N$ | Tìm $N > 1/\varepsilon$ | Cơ bản |

---

## ❌ CÁM BẪY (Traps) - ĐỌC TRƯỚC KHI LÀM BÀI

| ❌ Cạm bẫy | Chi tiết | Cách tránh |
|-----------|----------|------------|
| **Cesàro-Stolz: Quên DK $b_n\uparrow$** | $b_n$ phải **tăng chặt** | Luôn kiểm tra $b_{n+1} > b_n$ |
| **Cesàro-Stolz: Quên "Limit tồn tại"** | Nếu $\frac{\Delta a_n}{\Delta b_n}$ **không có limit** $\to$ **KHÔNG kết luận được** | Nếu thất bại $\to$ đổi phương pháp (Kẹp, log, biến đổi) |
| **L'Hospital cho dãy** | **SAI** - L'Hospital chỉ cho hàm | Dãy $\to$ Cesàro-Stolz hoặc biến đổi $x_n = f(n)$ |
| **$\limsup = \sup$** | $\limsup$ là limit của sup đuôi, **KHÔNG** phải sup toàn dãy | Vẽ đồ thị dãy, hiểu $\limsup$ = điểm tích lũy lớn nhất |
| **Quên DK Weierstrass** | CẢ HAI: Đơn điệu **VÀ** Chặn | Luôn chứng minh 2 điều kiện |
| **Dạng $1^\infty$ quên $\ln$** | $(1+u_n)^{v_n} \ne e^{v_n u_n}$ nếu không dùng $\ln$ | Luôn: $e^{v_n \ln(1+u_n)} \sim e^{v_n u_n}$ |

---

## 🔗 LIÊN KẾT CHÉO

| Chuyên đề khác | Công thức/Định lý liên quan | Note cheatsheet |
|----------------|----------------------------|-----------------|
| Hàm số & Liên tục | $\lim_{x\to x_0} f(x)$ dùng Heine | **[[01-MOC-Giai-Tich]]** *(Chuyên đề Hàm số — chưa tách riêng)* |
| Đạo hàm | $\lim_{h\to 0} \frac{f(x+h)-f(x)}{h}$ | **[[01-MOC-Giai-Tich]]** *(Chuyên đề Đạo hàm — chưa tách riêng)* |
| Chuỗi số | $\sum a_n$ hội tụ $\iff S_n$ hội tụ | **[[01-MOC-Giai-Tich]]** *(Chuyên đề Chuỗi số — chưa tách riêng)* |

---

## 📝 GHI CHÚ CÁ NHÂN

```
• Cesàro-Stolz: Check DK trước, nếu thất bại ngay lập tức đổi kẹp/log
• Dãy quy nạp: Luôn chứng minh đơn điệu TRƯỚC khi tìm limit
• limsup/liminf: Vẽ sơ đồ dãy con, tìm tất cả limit điểm
• 1^∞: Luôn dùng ln, không bao giờ "đoán" là e^something
```

---

## 🖨️ PHIÊN BẢN IN A5 (Copy phần dưới ra file riêng)

```
╔══════════════════════════════════════════════════════════════╗
║  CHEATSHEET: DÃY SỐ & GIỚI HẠN - OLP                        ║
╠══════════════════════════════════════════════════════════════╣
║  WEIERSTRASS: Đơn điệu + Chặn → Hội tụ                      ║
║  CESARO-STOLZ: b_n↑, b_n→∞, LIM Δa/Δb TỒN TẠI → LIM a/b    ║
║    ❌ NẾU LIM Δa/Δb KHÔNG TỒN TẠI → BÓ TAY, ĐỔI PHƯƠNG PHÁP  ║
║  KẸP: x_n ≤ y_n ≤ z_n, lim x=lim z=L → lim y=L             ║
║  1^∞: (1+u)^v = e^{v ln(1+u)} ~ e^{v u}  (u→0)           ║
║  LIMSUP = lim sup_{k≥n} x_k = limit điểm tích lũy lớn nhất  ║
║  LIMSUP = LIMINF ⟺ HỘI TỤ                                    ║
║  LIMIT NỔI TIẾNG: e, e^a, ln n/n→0, a^n/n!→0, ⁿ√n→1        ║
║  ❌: C-S DK, L'Hospital cho dãy, limsup≠sup, Weierstrass 2ĐK ║
╚══════════════════════════════════════════════════════════════╝
```