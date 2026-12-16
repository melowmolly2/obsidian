---
title: Chương 5 - Đệ quy, Ngoại lệ, Thao tác Tệp và Thư viện
tags:
  - mon-hoc/tu-duy-tinh-toan
  - recursion
  - exceptions
  - file-io
created: 2026-12-16
---

[[Chương 4 - Lập trình hướng đối tượng (OOP) trong Python|← Chương trước]] | [[MOC - Tư duy tính toán|MOC]]

# Chương 5 — Đệ quy, Ngoại lệ, Thao tác Tệp & Thư viện

> [!abstract] Trọng tâm (Buổi 10–15 `UET.COM1050`)
> Nắm tư duy đệ quy & hàm nâng cao (`lambda`, `map`, `filter`), xử lý ngoại lệ an toàn với `try/except`, thao tác đọc/ghi tệp văn bản & CSV/JSON, và vận dụng các thư viện chuẩn Python.

---

## 1. Đệ quy (Recursion) & Hàm nâng cao

### 1.1. Hai thành phần bắt buộc của Đệ quy
1. **Base case (Điều kiện dừng):** trả về trực tiếp không gọi lại chính nó (thiếu $\to$ `RecursionError: maximum recursion depth exceeded`, mặc định $\approx 1000$ khung Call Stack trong Python).
2. **Recursive case (Bước thu hẹp):** gọi lại chính hàm với đầu vào nhỏ hơn tiến dần tới Base case.

```python
# Ví dụ: Kiểm tra xâu đối xứng (Palindrome) bằng đệ quy
def is_palindrome(s: str) -> bool:
    if len(s) <= 1:
        return True
    if s[0] != s[-1]:
        return False
    return is_palindrome(s[1:-1])
```

- **Hàm nâng cao:**
  - `lambda x: ...`: hàm ẩn danh 1 biểu thức, cực tiện khi truyền vào `sorted(..., key=...)`.
  - `map(func, iterable)` & `filter(pred, iterable)` áp dụng biến đổi hoặc lọc lười (lazy iterator).

---

## 2. Xử lý ngoại lệ & Gỡ lỗi (`Exceptions & Debugging`)

### 2.1. Các ngoại lệ thường gặp trong Python
- `ValueError`: ép kiểu sai (`int("abc")`).
- `TypeError`: phép toán sai kiểu (`"5" + 2`).
- `ZeroDivisionError`: chia cho `0`.
- `IndexError`: truy cập chỉ số `list` vượt biên.
- `KeyError`: truy cập key không tồn tại trong `dict` (`d["missing"]` — khắc phục bằng `d.get("missing")`).
- `FileNotFoundError`: mở tệp không tồn tại.

### 2.2. Khối `try - except - else - finally`
```python
try:
    x = int(input())
    res = 100 / x
except ValueError:
    print("Vui long nhap so nguyen!")
except ZeroDivisionError:
    print("Khong the chia cho 0!")
else:
    print(f"Ket qua: {res:.2f}")   # Chỉ chạy khi KHÔNG có ngoại lệ
finally:
    print("Ket thuc kiem tra.")    # LUÔN chạy dù có lỗi hay không
```

---

## 3. Thao tác Tệp (`File I/O`)

- Luôn dùng **`with open(...) as f:`** (Context Manager) để Python **tự động đóng tệp** ngay cả khi phát sinh lỗi:
  ```python
  # Đọc từng dòng sạch sẽ
  with open("data.txt", "r", encoding="utf-8") as fin:
      lines = [line.strip() for line in fin if line.strip()]

  # Ghi kết quả (chế độ "w" ghi đè, "a" ghi nối thêm)
  with open("output.txt", "w", encoding="utf-8") as fout:
      for line in lines:
          fout.write(line + "\n")
  ```

---

## 4. Các thư viện chuẩn & Thực hành tổng hợp

- **`math`:** `sqrt`, `gcd`, `lcm`, `sin`, `cos`, `acos`, `degrees`, `radians`, `pi`, `isclose`.
  - *Ví dụ `W8A11` (Góc giữa 2 mặt phẳng):* Tính tích có hướng hai vector pháp tuyến $\vec{n}_1 = \overrightarrow{AB} \times \overrightarrow{BC}$, $\vec{n}_2 = \overrightarrow{BC} \times \overrightarrow{CD}$, sau đó tính $\cos\phi = \dfrac{|\vec{n}_1 \cdot \vec{n}_2|}{|\vec{n}_1| |\vec{n}_2|}$ rồi dùng `math.degrees(math.acos(...))` (chú ý kẹp giá trị trong $[-1, 1]$ để tránh lỗi miền `ValueError: math domain error` do sai số dấu phẩy động!).
- **`datetime`:** kiểm tra/tính ngày kế tiếp nhanh (hoặc tự cài bằng hàm kiểm tra năm nhuận `y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)` trong `W8A2`).
- **`csv` & `json`:** đọc/ghi dữ liệu dạng bảng và cấu trúc từ điển.

---

[[Sổ tay ôn thi - Tư duy tính toán|Tiếp theo: Sổ tay ôn thi - Tư duy tính toán →]]
