---
title: Chương 4 - Lập trình hướng đối tượng (OOP) trong Python
tags:
  - mon-hoc/tu-duy-tinh-toan
  - oop
  - python-class
  - uet-com1050
created: 2026-12-16
---

[[Chương 3 - Cấu trúc dữ liệu Python, Tìm kiếm và Sắp xếp|← Chương trước]] | [[MOC - Tư duy tính toán|MOC]]

# Chương 4 — Lập trình hướng đối tượng (OOP) trong Python

> [!abstract] Trọng tâm (Buổi 8–9 `UET.COM1050` — Ngân hàng `W8A1`–`W8A13`)
> Làm chủ cách mô hình hóa thực thể bằng **`class`**, hàm khởi tạo `__init__`, tham chiếu `self`, nạp chồng biểu diễn `__str__`, tương tác giữa các đối tượng (`Library`–`Book`, `Fraction`, `ComplexNumber`, `ShoppingCart`) và kế thừa cơ bản.

---

## 1. Lớp (`class`), Đối tượng (`object`) & `self`

- **Lớp (Class):** bản thiết kế gom **Thuộc tính (Attributes)** và **Phương thức (Methods)**.
- **`__init__(self, ...)` (Constructor):** tự động chạy khi khởi tạo đối tượng (vd `c = Cylinder(3.0, 5.0)`).
- **`self`:** tham chiếu tới chính thể hiện (instance) đang gọi phương thức; bắt buộc là tham số đầu tiên của mọi phương thức thể hiện.
- **`__str__(self)`:** trả về chuỗi mô tả khi gọi `print(obj)` hoặc `str(obj)` (rất hay gặp ở `W8A7 Fraction`, `W8A8 BankAccount`).

> [!warning] Thuộc tính lớp (Class Attribute) vs Thuộc tính thể hiện (Instance Attribute)
> Luôn khai báo danh sách/dữ liệu riêng của từng đối tượng **bên trong `__init__`** với `self.items = []`! Nếu khai báo `items = []` trực tiếp dưới `class ShoppingCart:`, mọi giỏ hàng sẽ **dùng chung một danh sách**!

---

## 2. Mẫu thiết kế 4 nhóm bài OOP chuẩn `UET.COM1050` (Buổi 8)

### 2.1. Nhóm Hình học & Vật lý (`W8A1 Cylinder`, `W8A3 Point`, `W8A6 Rectangle`, `W8A11`, `W8A13 Triangle`)
- Luôn kiểm tra tính hợp lệ trước khi tính (vd bất đẳng thức tam giác $a + b > c$, $b + c > a$, $a + c > b$ trong `Triangle.getArea()` trả về `-1` nếu sai).
- Tái sử dụng phương thức đã viết (vd tính thể tích hay diện tích toàn phần $2\pi r h + 2\pi r^2$ dùng $\pi = 3.14$ theo đúng yêu cầu đề).
- Phương thức thay đổi trạng thái nội tại như `scale(k)` nhân trực tiếp `self.w *= k; self.h *= k` và không cần `return`.

### 2.2. Nhóm Toán tử & Phép toán đối tượng (`W8A7 Fraction`, `W8A12 ComplexNumber`)
- **Phân số `Fraction(num, den)`:** trong `__init__`, dùng `math.gcd(num, den)` để rút gọn ngay từ đầu và **chuẩn hóa mẫu dương** (`if den < 0: num, den = -num, -den`).
- Phương thức nhận một đối tượng khác cùng lớp (`def add(self, other):`) và **trả về một đối tượng mới** (`return Fraction(...)`) để xâu chuỗi được các phép toán.

### 2.3. Nhóm Quản lý trạng thái & Menu (`W8A4 Calculator`, `W8A5 ShoppingCart`, `W8A8 BankAccount`, `W8A9 Student`)
- Kiểm tra ràng buộc nghiệp vụ trước khi cập nhật trạng thái (vd `BankAccount.withdraw(x)` kiểm tra `if 0 <= x <= self.balance: self.balance -= x`, vượt quá thì bỏ qua).
- Quản lý danh sách rỗng trước khi chia trung bình (`if not self.scores: return 0.0` tránh `ZeroDivisionError`).

### 2.4. Nhóm Quan hệ hợp thành (`W8A10 Book & Library`)
- Lớp chứa (`Library`) giữ một danh sách các đối tượng (`list[Book]`) và cung cấp các phương thức lọc/đếm (`count_by_author`, `find_by_year`).

```python
class Fraction:
    def __init__(self, num: int, den: int):
        if den == 0:
            raise ValueError("Mau so phai khac 0")
        if den < 0:
            num, den = -num, -den
        g = math.gcd(abs(num), den)
        self.num = num // g
        self.den = den // g

    def add(self, other: "Fraction") -> "Fraction":
        return Fraction(self.num * other.den + other.num * self.den, self.den * other.den)

    def __str__(self) -> str:
        return f"{self.num}/{self.den}"
```

---

## 3. Đóng gói & Kế thừa (`Inheritance`)

- **Đóng gói (Encapsulation):** quy ước `_attr` (protected — dùng nội bộ/lớp con) và `__attr` (private — name mangling tránh ghi đè vô tình).
- **Kế thừa (`class Child(Parent):`):** lớp con thừa hưởng thuộc tính & phương thức của lớp cha, dùng `super().__init__(...)` để gọi hàm tạo lớp cha và ghi đè (**Override**) phương thức khi cần hành vi riêng.

---

[[Chương 5 - Đệ quy, Ngoại lệ, Thao tác Tệp và Thư viện|Tiếp theo: Chương 5 - Đệ quy, Ngoại lệ, Thao tác Tệp & Thư viện →]]
