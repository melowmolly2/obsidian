---
title: "Cheatsheet: {Chuyên đề} - Công thức & Định lý cốt lõi"
date:
  "{ date:YYYY-MM-DD }":
tags:
  - OLP/cong-thuc
  - OLP/{giai-tich|dai-so}
  - OLP/{tag-chuyen-de}
related:
  - "[[../01-MOC-Giai-Tich]]"
---

# 📐 Cheatsheet: {Chuyên đề}

> **Mục đích**: In ra A4/A5, mang theo ôn tập nhanh, tra cứu khi làm bài
> **Cập nhật**: {{date:YYYY-MM-DD}}

---

## 🔑 KÝ HIỆU & QUY ƯỚC

| Ký hiệu | Ý nghĩa |
|---------|---------|
| $f \in C^k$ | Hàm có đạo hàm bậc $k$ liên tục |
| $\| \cdot \|$ | Chuẩn (norm) |
| $\langle \cdot, \cdot \rangle$ | Tích vô hướng |
| $A^T, A^{-1}, A^*$ | Ma trận chuyển vị, nghịch đảo, liên hợp chuyển vị |
| $\sigma(A)$ | Tập giá trị riêng (spectrum) |
| $\rho(A)$ | Bán kính phổ |

---

## 📋 DANH SÁCH CÔNG THỨC / ĐỊNH LÝ (Theo thứ tự ưu tiên)

### 1. Định nghĩa & Công thức cơ bản (Phải thuộc lòng 100%)
| # | Công thức / Định lý | Dạng Toán | Khi nào dùng |
|---|---------------------|-----------|--------------|
| 1 | {Tên} | ${...}$ | {Mô tả} |
| 2 | | | |
| 3 | | | |

### 2. Định lý quan trọng (Phải hiểu điều kiện + kết luận)
| # | Định lý | Điều kiện (✓) | Kết luận | Ứng dụng |
|---|---------|---------------|----------|----------|
| 1 | {Tên} | {DK1, DK2, ...} | {Kết luận} | {Khi thấy từ khóa X} |
| 2 | | | | |

### 3. Kỹ thuật / Thủ tục tính toán (Algorithm)
| # | Kỹ thuật | Các bước | Công thức trung gian | Ví dụ |
|---|----------|----------|---------------------|-------|
| 1 | {Tên} | 1. ... 2. ... 3. ... | ${...}$ | ![[file.pdf#page=N]] |
| 2 | | | | |

### 4. Bất đẳng thức & Ước lượng hữu ích
| # | Bất đẳng thức | Điều kiện | Dạng | Ứng dụng |
|---|---------------|-----------|------|----------|
| 1 | {Tên} | {DK} | ${...}$ | {Chặn giới hạn, chứng minh hội tụ...} |
| 2 | | | | |

### 5. Kết quả điển hình / Corollary (Hay gặp ở OLP)
| # | Kết quả | Điều kiện | Công thức | Ghi chú |
|---|---------|-----------|-----------|---------|
| 1 | {Tên} | {DK} | ${...}$ | {Hay dùng cho bài kiểu...} |
| 2 | | | | |

---

## ⚡ QUY TRÌNH NHẬN DẠNG Nhanh (Decision Tree)

```
Gặp bài toán [Chuyên đề này]
    │
    ├─> Có từ khóa X? ──Yes──> Dùng định lý A (DK: ...) → Kết luận ...
    │           │
    │           No
    │           │
    ├─> Có từ khóa Y? ──Yes──> Dùng kỹ thuật B (Bước: 1,2,3) → Kết quả ...
    │           │
    │           No
    │           │
    └─> Mặc định: Dùng định nghĩa/Công thức cơ bản C
```

---

## 🎯 BÀI TẬP ĐIỂN HÌNH (Must-know patterns)

| Pattern | Đề bài thường có dạng | Giải pháp 1 dòng | File ví dụ |
|---------|----------------------|------------------|------------|
| 1 | "Chứng minh rằng..." / "Tính..." | {Tóm gọn cách làm} | ![[file.pdf#page=N]] |
| 2 | | | |
| 3 | | | |

---

## ❌ CÁM BẪY (Traps) - ĐỌC TRƯỚC KHI LÀM BÀI

- ❌ **Quên điều kiện**: {Điều kiện gì hay bị quên}
- ❌ **Ký hiệu**: {Ký hiệu nào dễ nhầm}
- ❌ **Trường hợp cực trị**: {Biên, rỗng, suy biến...}
- ❌ **Tính toán**: {Phép toán nào dễ sai: dấu, chỉ số, ma trận...}

---

## 🔗 LIÊN KẾT CHÉO (Cross-reference)

| Chuyên đề khác | Công thức/Định lý liên quan | Note cheatsheet |
|----------------|----------------------------|-----------------|
| {Tên} | {Công thức X dùng cho Y} | [[Cheatsheet tên]] |

---

## 📝 GHI CHÚ CÁ NHÂN (Rỗng - tự điền khi ôn)

```
•
•
•
```

---

## 🖨️ PHIÊN BẢN IN (Copy phần dưới này ra file riêng)

```
╔══════════════════════════════════════════════════════════════╗
║  CHEATSHEET: {TÊN CHUYÊN ĐỀ} - OLP                          ║
╠══════════════════════════════════════════════════════════════╣
║  ĐK: ... → KT: ...                                          ║
║  CT1: $...$                                                 ║
║  CT2: $...$                                                 ║
║  QTRÌNH: 1) ... 2) ... 3) ...                               ║
║  ❌: ...  ❌: ...                                           ║
║  PATTERN: 1)... 2)... 3)...                                 ║
╚══════════════════════════════════════════════════════════════╝
```