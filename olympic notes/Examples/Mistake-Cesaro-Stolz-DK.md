---
title: "Sai lầm: Quên điều kiện Cesàro-Stolz - b_n phải tăng chặt"
date: 2026-11-20
tags:
  - OLP/sai-lam
  - OLP/giai-tich
  - OLP/day-so-gioi-han
  - OLP/sai-lam/ly-thuyet
related:
  - "[[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]"
  - "[[Theory-Day-So-Gioi-Han]]"
  - "[[03-MOC-De-Thi-Ky-Yeu]]"
---

# ❌ Sai lầm: Quên điều kiện Cesàro-Stolz - $b_n$ phải tăng chặt

> **Nguồn**: `2026/pdf_sources/định lý Cesaro-Stolz (1).pdf` - Bài tập 3, Trang 4
> **Ngày**: 2026-11-20
> **Loại**: Lý thuyết (Quên điều kiện định lý)

---

## 🎯 MÔ TẢ LỖI

**Đề bài**: Tính $\lim_{n\to\infty} \frac{(-1)^n n}{n^2+1}$

**Làm sai như thế nào**:
- Nhận dạng $\frac{\infty}{\infty}$ → Tự động áp dụng Cesàro-Stolz
- Tính $\Delta a_n = a_{n+1}-a_n = (-1)^{n+1}(n+1) - (-1)^n n = (-1)^{n+1}(2n+1)$
- Tính $\Delta b_n = b_{n+1}-b_n = (n+1)^2+1 - (n^2+1) = 2n+1$
- Kết quả: $\frac{\Delta a_n}{\Delta b_n} = (-1)^{n+1}$ → **Không có giới hạn**
- Kết luận sai: "Dãy không có giới hạn"

**Đáp án đúng / Cách làm đúng**:
- Dãy gốc: $x_n = \frac{(-1)^n n}{n^2+1} = \frac{(-1)^n}{n+1/n}$
- $|x_n| \le \frac{n}{n^2} = \frac{1}{n} \to 0$ → **Kẹp (Squeezing)** $\Rightarrow \lim x_n = 0$
- **Cesàro-Stolz KHÔNG áp dụng được** vì $b_n = n^2+1$ **tăng nhưng không tăng chặt**? Wait...

**Sửa lỗi**: Thực ra $b_n = n^2+1$ **CÓ tăng chặt** ($b_{n+1} - b_n = 2n+1 > 0$). Vấn đề là Cesàro-Stolz cho kết quả **không có giới hạn** ($\Delta a_n/\Delta b_n$ dao động) $\to$ **Không suy ra được gì về limit gốc**. Định lý chỉ nói: **NẾU** limit tỷ số hiệu tồn tại **THÌ** limit gốc bằng nó. Ngược lại **KHÔNG ĐÚNG**.

---

## 🔍 PHÂN TÍCH NGUYÊN NHÂN (Root Cause)

| Yếu tố                     | Có/Không | Chi tiết                                                                           |
| -------------------------- | -------- | ---------------------------------------------------------------------------------- |
| **Quên định lý/Điều kiện** | ✅        | Quên rằng Cesàro-Stolz chỉ cho kết luận **KHI limit tỷ số hiệu TỒN TẠI**           |
| **Hiểu sai khái niệm**     | ✅        | Nghĩ: "Limit tỷ số hiệu không tồn tại $\Rightarrow$ Limit gốc không tồn tại" (SAI) |
| **Tính toán cẩu thả**      | ⬜        | Tính toán đúng                                                                     |
| **Ký hiệu/Trình bày**      | ⬜        | -                                                                                  |
| **Quản lý thời gian**      | ⬜        | -                                                                                  |
| **Đọc hiểu đề bài**        | ⬜        | -                                                                                  |
| **Không kiểm tra lại**     | ✅        | Không verify bằng phương pháp khác (kẹp)                                           |

**Nguyên nhân gốc**: **Hiểu sai tính đơn chiều của định lý Cesàro-Stolz**. Định lý: $P \implies Q$. Ta dùng $Q \implies P$ (Sai logic).

---

## 🛠️ BIỆN PHÁP KHẮC PHỤC (Action Items)

### Ngay lập tức (Hôm nay)
- [x] Làm lại bài này **không nhìn đáp án** → Dùng kẹp: $|x_n| \le 1/n \to 0$
- [x] Đọc lại định lý Cesàro-Stolz chính xác: [[Theory-Day-So-Gioi-Han#2️⃣ ĐỊNH LÝ QUAN TRỌNG (Phải thuộc lòng + Hiểu điều kiện)]]
- [x] Viết ra công thức/quy tắc cần nhớ: **Cesàro-Stolch: Chỉ dùng khi limit $\frac{\Delta a_n}{\Delta b_n}$ TỒN TẠI**

### Trong tuần này
- [ ] Làm thêm **3-5 bài tương tự** từ: `Van Phu Quoc Tap 1` Chương 1 + `A collection of limits.pdf`
- [ ] Tạo flashcard: "Cesàro-Stolz: Chỉ áp dụng khi limit $\frac{a_{n+1}-a_n}{b_{n+1}-b_n}$ TỒN TẠI. Nếu không tồn tại $\to$ KHÔNG kết luận được gì."
- [ ] Viết note tóm tắt: "Cách nhận dạng & Xử lý khi Cesàro-Stolz thất bại" → [[Theory-Day-So-Gioi-Han]]

### Dài hạn
- [ ] Ôn tập lại trước khi thi thử / thi thật
- [ ] Kiểm tra xem pattern này có lặp lại không (tần suất: 1 lần)

---

## 📚 TÀI LIỆU THAM KHIẾU LIÊN QUAN

| Tài liệu | Trang/Phần | Nội dung cần đọc |
|----------|------------|------------------|
| [[Theory-Day-So-Gioi-Han]] | Phần 2, Định lý 3 | Điều kiện & Kết luận Cesàro-Stolz |
| `A collection of limits.pdf` | Section 3 | Ví dụ Cesàro-Stolz thất bại |
| `Van Phu Quoc Tap 1` | Chương 1, §3 | Định lý Cesàro-Stolz chứng minh |

---

## 🔗 LIÊN KẾT CHÉO

- **Chuyên đề**: [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]]
- **Bài tập gốc**: ![[olympic notes/2026/pdf_sources/định lý Cesaro-Stolz (1).pdf#page=4]]
- **Note lý thuyết liên quan**: [[Theory-Day-So-Gioi-Han]]
- **Lần trước gặp lỗi tương tự**: (Chưa có - lần đầu)

---

## 📊 THỐNG KÊ CÁ NHÂN

> [!info] Pattern này đã gặp bao nhiêu lần?
> - Tổng số lần: **1**
> - Lần gần nhất: 2026-11-20
> - Xu hướng: **Lần đầu** → Cần cảnh giác
> - **Đã khắc phục dứt điểm?**: ⬜ Có / ⬜ Chưa (Đang trong tuần khắc phục)

---

## 💡 MẸO NHỚ (Mnemonic / Heuristic)

> **CESARO-STOLZ = "CHỈ DÙNG KHI KẾT QUẢ TỒN TẠI"**
>
> - **C**heck **D**K: $b_n$ tăng chặt, $b_n\to\infty$
> - **C**ompute: $\frac{\Delta a_n}{\Delta b_n}$
> - **C**onclude: **CHỈ KHI NÓ CÓ LIMIT** mới bằng limit gốc
> - Nếu **KHÔNG CÓ LIMIT** $\to$ **BÓ TAY**, đổi phương pháp (Kẹp, định nghĩa, biến đổi...)

> **Logic**: Định lý cho $P \implies Q$. Ta có $Q$ (limit tỷ số hiệu tồn tại) $\Rightarrow$ $P$ (limit gốc = đó). Ngược lại $P$ KHÔNG suy ra $Q$.

---

## 🏷️ TAG MỞ RỘNG

- `#OLP/sai-lam/ly-thuyet`
- `#OLP/sai-lam/lan-1`
- `#OLP/sai-lam/chua-khac-phuc`
- `#OLP/sai-lam/cesaro-stolz`