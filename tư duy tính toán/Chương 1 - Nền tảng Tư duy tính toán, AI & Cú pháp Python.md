---
title: Chương 1 - Nền tảng Tư duy tính toán, AI & Cú pháp Python
tags:
  - mon-hoc/tu-duy-tinh-toan
  - computational-thinking
  - python-basics
created: 2026-12-16
---

[[MOC - Tư duy tính toán|← Quay lại MOC - Tư duy tính toán]]

# Chương 1 — Nền tảng Tư duy tính toán, AI & Cú pháp Python

> [!abstract] Trọng tâm (Buổi 1–3 `UET.COM1050`)
> Nắm 4 trụ cột của **Tư duy tính toán**, cách dùng **AI hỗ trợ lập trình** có kiểm chứng, và toàn bộ nền tảng biến, kiểu dữ liệu, toán tử, nhập xuất dữ liệu chuẩn trong Python.

---

## 1. Bốn trụ cột của Tư duy tính toán (Computational Thinking)

```mermaid
flowchart LR
    P["Bài toán phức tạp"] --> D["1. Phân rã<br/>(Decomposition)"]
    D --> R["2. Nhận diện mẫu<br/>(Pattern Recognition)"]
    R --> A["3. Trừu tượng hóa<br/>(Abstraction)"]
    A --> AL["4. Thiết kế thuật toán<br/>(Algorithm Design)"]
```

1. **Phân rã (Decomposition):** Chia bài toán lớn thành các bài toán con nhỏ, độc lập, dễ kiểm thử (vd: bài toán quản lý `Date` tách thành kiểm tra năm nhuận `is_leap`, số ngày trong tháng `days_in_month`, kiểm tra hợp lệ `is_valid`, tìm ngày kế tiếp `next_day`).
2. **Nhận diện mẫu (Pattern Recognition):** Tìm quy luật lặp lại giữa các bước hoặc giữa các bài toán.
   - *Ví dụ kinh điển (`COM1050`):* Đếm số chấm của các ngôi sao sáu cánh kích thước $n = 1, 2, 3$:
     - $n = 1 \to 1$ chấm
     - $n = 2 \to 13$ chấm ($1 + 12$)
     - $n = 3 \to 37$ chấm ($1 + 12 + 24$)
     - Quy luật sai phân: tầng thứ $k$ ($k \ge 2$) cộng thêm $12(k - 1)$ điểm $\implies$ tổng số chấm là:
       $$S(n) = 1 + \sum_{k=2}^{n} 12(k - 1) = 1 + 6n(n - 1)$$
3. **Trừu tượng hóa (Abstraction):** Lược bỏ chi tiết không cần thiết, chỉ giữ lại thuộc tính/tham số cốt lõi (vd: mô hình hóa hình chữ nhật thành 2 số `w, h` với hành vi `area()`, `perimeter()`).
4. **Thiết kế thuật toán (Algorithm Design):** Viết chuỗi bước hữu hạn, xác định, tổng quát để giải cho mọi input hợp lệ.

---

## 2. Lập trình với sự hỗ trợ của AI (AI-Assisted Programming)

- **Vai trò của AI:** gợi ý ý tưởng thuật toán, giải thích thông báo lỗi (`Traceback`), sinh test case biên (edge cases), refactor code sạch hơn.
- **Quy trình 3 bước khi dùng AI đúng chuẩn học thuật:**
  1. *Prompt rõ ràng:* nêu rõ Input/Output, ràng buộc kích thước, định dạng làm tròn (`2` chữ số thập phân) và các trường hợp biên.
  2. *Đọc hiểu & Trace tay:* giải thích được từng dòng code AI tạo ra — **tuyệt đối không copy-paste mù quáng**.
  3. *Verify & Debug:* tự chạy với test thường, test biên (`0`, số âm, rỗng, ngày `29/02`) để phát hiện lỗi logic hoặc sai lệch spec mà AI hay mắc.

---

## 3. Biến, Kiểu dữ liệu & Nhập xuất dữ liệu Python

### 3.1. Bốn kiểu dữ liệu nguyên thủy
| Kiểu | Ý nghĩa | Ví dụ | Lưu ý đặc biệt |
|---|---|---|---|
| `int` | Số nguyên độ chính xác tùy ý | `-5`, `10**50` | Không bị tràn số như C++ |
| `float` | Số thực dấu phẩy động 64-bit | `3.14`, `1e-9` | Sai số nhị phân (`0.1 + 0.2 != 0.3`) |
| `bool` | Giá trị chân lý | `True`, `False` | `bool` là lớp con của `int` (`True == 1`) |
| `str` | Chuỗi ký tự Unicode (bất biến) | `'hello'`, `"UET"` | Không thể gán `s[0] = 'H'` trực tiếp |

### 3.2. Nhập (`input`) & Xuất (`print`, `f-string`)
- `input()` **LUÔN trả về kiểu `str`**, muốn tính toán số học bắt buộc phải ép kiểu (`int(...)`, `float(...)`).
- Đọc nhiều số trên cùng 1 dòng:
  ```python
  r, h = map(float, input().split())
  ```
- In định dạng chuẩn xác $2$ chữ số thập phân (cực hay gặp trong `UET.COM1050`):
  ```python
  area = 2 * 3.14 * r * (r + h)
  print(f"{area:.2f}")
  ```
  *(Chú ý: dùng `f"{x:.2f}"` để luôn in đủ `.00`, vd `6.00`, khác với `round(x, 2)` chỉ in `6.0` hoặc `6`!).*

---

## 4. Toán tử & Thứ tự ưu tiên

- **Số học:** `+`, `-`, `*`, `/` (luôn trả về `float`), `//` (chia nguyên làm tròn xuống $-\infty$: `-7 // 2 == -4`), `%` (chia dư cùng dấu số chia: `-7 % 2 == 1`), `**` (lũy thừa, kết hợp từ **phải sang trái**: `2 ** 3 ** 2 == 2 ** 9 == 512`).
- **So sánh:** $\texttt{==}$, `!=`, `<`, `<=`, `>`, `>=` (Python cho phép so sánh xâu chuỗi: `1 <= x <= 10`).
- **Logic:** `not` $\to$ `and` $\to$ `or` (đánh giá **đoản mạch / short-circuit**).

> [!warning] Bẫy so sánh với $\texttt{=}$ vs $\texttt{==}$ và sai số `float`
> Không được dùng `0.1 + 0.2 == 0.3` để kiểm tra bằng nhau trên số thực; khi cần so sánh chính xác, dùng `abs(a - b) < 1e-9` hoặc `math.isclose(a, b)`.

---

[[Chương 2 - Rẽ nhánh, Kiểm thử luồng điều khiển, Vòng lặp và Hàm|Tiếp theo: Chương 2 - Rẽ nhánh, Kiểm thử luồng điều khiển, Vòng lặp & Hàm →]]
