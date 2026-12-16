---
title: Sổ tay ôn thi - Tư duy tính toán
tags:
  - mon-hoc/tu-duy-tinh-toan
  - on-thi
  - cheat-sheet
created: 2026-12-16
---

[[MOC - Tư duy tính toán|← Quay lại MOC - Tư duy tính toán]]

# Sổ tay ôn thi — Tư duy tính toán (`UET.COM1050`)

> [!tip] Dùng tờ này khi ôn thi Trắc nghiệm, Trace Code & Lập trình OOP (`COM1050`)
> Tóm tắt nhanh: Structure vs Flow, Trace vs Watch, Black-Box vs Glass-Box, Code Coverage, mẫu OOP Buổi 8 (`W8A`) và Top 10 bẫy thi trắc nghiệm + tự luận Python.

---

## 1. Bảng phân biệt khái niệm hay hỏi thi (`lec04` & kiểm thử)

| Cặp khái niệm | Bản chất phân biệt |
|---|---|
| **Program Structure vs Program Flow** | Structure là cách viết & thụt lề trong file; Flow là đường đi thực tế trong một lần chạy |
| **Trace prints vs Watch prints** | **Trace** đặt đầu khối lệnh kiểm tra *luồng chạy*; **Watch** đặt sau phép gán kiểm tra *giá trị biến* |
| **Black-Box vs Glass-Box Testing** | **Black-Box** chỉ nhìn đặc tả Input/Output; **Glass-Box** nhìn thẳng vào code để phủ mọi nhánh |
| **Code Coverage (`if-elif-else`)** | Chuỗi $k$ nhánh cần $\ge k$ test; 2 `if` lồng nhau (2 điều kiện Boolean) cần đủ $4$ tổ hợp |
| **`/` vs `//` với số âm** | `-7 / 2 == -3.5`; `-7 // 2 == -4` (làm tròn xuống $-\infty$); `-7 % 2 == 1` |
| **`list.sort()` vs `sorted(list)`** | `arr.sort()` sửa tại chỗ và **trả về `None`**; `sorted(arr)` trả về list mới |

---

## 2. Mẫu khung bài OOP chuẩn `W8A` (`UET.COM1050`)

```python
class MyClass:
    def __init__(self, ...):
        # Lưu toàn bộ dữ liệu riêng của từng đối tượng bằng self.
        ...

    def __str__(self) -> str:
        # Dùng khi đề yêu cầu print(obj) hoặc in theo format chuẩn
        return f"{...}"
```
- **Làm tròn đúng $2$ chữ số thập phân:** luôn dùng `f"{val:.2f}"` thay vì `round(val, 2)` (vì `round(6.0, 2)` in ra `6.0` thay vì `6.00`).
- **Kẹp miền `acos` (khi tính góc vector 3D như `W8A11`):**
  ```python
  cos_phi = max(-1.0, min(1.0, dot / (norm1 * norm2)))
  phi_deg = math.degrees(math.acos(cos_phi))
  ```

---

## 3. Top 10 bẫy thi trắc nghiệm & code Python (`COM1050`)

1. **Viết `x = a.sort()`:** `a` bị mất thành `None` vì `.sort()` trả về `None`!
2. **Dùng `if` liên tiếp thay vì `elif`:** các nhánh sau vẫn chạy tiếp nếu cùng thỏa mãn (hay gài trong câu hỏi Trace Output!).
3. **Aliasing `b = a` trên `list`:** sửa `b` làm `a` bị đổi theo; ma trận `[[0]*C]*R` làm mọi hàng dùng chung bộ nhớ!
4. **Tham số mặc định mutable `def f(a, lst=[]):`** giữ nguyên giá trị tích lũy từ lần gọi trước!
5. **Quên `return` trong hàm:** Python mặc định trả về `None`, ghép chuỗi hay cộng số tiếp sẽ gây `TypeError`.
6. **Gọi `round(x, 2)` khi đề yêu cầu in 2 chữ số sau dấu phẩy:** mất số `0` tận cùng (`5.0` thay vì `5.00`) + bẫy Banker's rounding (`round(2.5) == 2`).
7. **Không ép kiểu `input()`:** `input()` trả về `str`, nên `"5" + "3" == "53"` và `"2" * 3 == "222"`.
8. **Quên xử lý mẫu số âm hoặc chưa rút gọn trong `Fraction`:** phải đưa dấu `-` lên tử và chia cả tử, mẫu cho `math.gcd`.
9. **Sửa thuộc tính của biến tạo trong nhánh `if` không chạy:** dẫn đến `NameError` khi chạy test rơi vào nhánh `else`.
10. **Tạo `Triangle` kiểm tra sai điều kiện hợp lệ:** thiếu một trong 3 bất đẳng thức hoặc quên trường hợp cạnh $\le 0$ hoặc suy biến ($a + b == c$ không tạo thành tam giác có diện tích dương!).

---

[[Bài tập tiêu biểu - Tư duy tính toán|Chuyển sang: Bộ 10 bài tập tiêu biểu UET.COM1050 →]]
