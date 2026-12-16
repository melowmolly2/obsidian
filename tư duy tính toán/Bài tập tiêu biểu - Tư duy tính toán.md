---
title: Bài tập tiêu biểu - Tư duy tính toán
tags:
  - mon-hoc/tu-duy-tinh-toan
  - bai-tap
  - uet-com1050
created: 2026-12-16
---

[[MOC - Tư duy tính toán|← Quay lại MOC - Tư duy tính toán]]

# Bài tập tiêu biểu — Tư duy tính toán (`UET.COM1050`)

> [!note] Nguồn bài tập
> Tuyển chọn theo đúng cấu trúc đề và tài liệu thực hành `UET.COM1050` (gồm bài toán nhận diện quy luật từ slide, phân tích `lec04` Trace/Watch/Code Coverage, danh sách/từ điển và ngân hàng OOP Buổi 8 `W8A1`–`W8A13`).

---

### Bài 1: Nhận diện quy luật hình học — Số sao sáu cánh (Pattern Recognition — Chương 1)
Quan sát dãy hình ngôi sao đều sáu cánh (Centered Hexagram / Star Numbers) qua các bước:
- $n = 1$: `1` điểm
- $n = 2$: `13` điểm
- $n = 3$: `37` điểm

1. Hãy tìm công thức tổng quát $S(n)$ tính số điểm ở bước thứ $n \ge 1$.
2. Viết hàm Python `star_dots(n)` kiểm tra kết quả cho $n = 1, 2, 3, 4$.

> [!success]- Đáp án & Hướng dẫn giải
> 1. **Phân tích sai phân:**
>    - $S(1) = 1$
>    - $S(2) - S(1) = 13 - 1 = 12 = 12 \times 1$
>    - $S(3) - S(2) = 37 - 13 = 24 = 12 \times 2$
>    - Tổng quát ở bước $k$, viền ngoài thêm $12(k - 1)$ điểm (mỗi cạnh trong 6 cạnh ngôi sao tăng đều thêm 2 điểm).
>    - Suy ra:
>      $$S(n) = 1 + 12 \sum_{k=1}^{n-1} k = 1 + 12 \cdot \frac{(n-1)n}{2} = \mathbf{6n(n - 1) + 1}$$
>    - Kiểm tra với $n = 4$: $6 \times 4 \times 3 + 1 = 73$ điểm.
> 2. **Code Python:**
> ```python
> def star_dots(n: int) -> int:
>     return 6 * n * (n - 1) + 1
> ```

---

### Bài 2: Program Structure vs Program Flow & Bẫy `if` liên tiếp (`lec04` — Chương 2)
Cho 2 đoạn code sau. Xác định kết quả in ra của từng đoạn và giải thích sự khác biệt:
```python
# Đoạn A
x = 0
if x == 0:
    print("x is 0!")
if x == 0:
    print("still 0!")
if x == 0:
    print("even still 0")

# Đoạn B
x = 0
if x == 0:
    print("x is 0!")
elif x == 0:
    print("still 0!")
elif x == 0:
    print("even still 0")
```

> [!success]- Đáp án & Hướng dẫn giải
> - **Đoạn A in ra cả 3 dòng:**
>   `x is 0!`
>   `still 0!`
>   `even still 0`
>   Vì đây là 3 câu lệnh `if` độc lập nên Python đánh giá cả 3 điều kiện (tất cả đều `True`).
> - **Đoạn B chỉ in ra 1 dòng:**
>   `x is 0!`
>   Vì trong chuỗi `if - elif - else`, ngay khi gặp điều kiện `True` đầu tiên (`if x == 0`), luồng điều khiển (Program Flow) thực thi nhánh đó rồi nhảy ra ngoài, bỏ qua toàn bộ các `elif` bên dưới.

---

### Bài 3: Trace vs Watch & Code Coverage (`lec04` — Chương 2)
Xét hàm kiểm tra trang phục sau:
```python
def what_to_wear(raining, freezing):
    if raining:
        if freezing:
            return "Waterproof coat"
        else:
            return "Umbrella"
    else:
        if freezing:
            return "Warm coat"
        else:
            return "Sweater"
```
1. Cần tối thiểu bao nhiêu test case để đạt **100% độ bao phủ nhánh (Code Coverage)**? Hãy liệt kê bộ test đó.
2. Nếu bạn chỉ biết đặc tả hàm nhận 2 biến `bool` và trả về tên trang phục mà **không nhìn thấy code bên trong**, quá trình viết test lúc đó gọi là **Black-Box** hay **Glass-Box Testing**?

> [!success]- Đáp án & Hướng dẫn giải
> 1. Cần tối thiểu **4 test case** để đi qua mọi nhánh của cấu trúc `nested if`:
>    - `(True, True)` $\to$ `"Waterproof coat"`
>    - `(True, False)` $\to$ `"Umbrella"`
>    - `(False, True)` $\to$ `"Warm coat"`
>    - `(False, False)` $\to$ `"Sweater"`
> 2. Gọi là **Black-Box Testing** (kiểm thử hộp đen: chỉ dựa vào đặc tả Input/Output). Khi mở code ra soi từng nhánh `if/else` để đảm bảo đủ độ phủ nhánh thì gọi là **Glass-Box Testing**.

---

### Bài 4: Bẫy Aliasing, `Mutable Default` & Slicing (Chương 3)
Dự đoán kết quả in ra của đoạn code Python sau:
```python
def add_item(x, lst=[]):
    lst.append(x)
    return lst

a = add_item(1)
b = add_item(2)
c = b
c[0] = 99
print(a, b, c)
```

> [!success]- Đáp án & Hướng dẫn giải
> - **In ra:** `[99, 2] [99, 2] [99, 2]`!
> - **Giải thích 2 bẫy liên tiếp:**
>   1. Tham số mặc định `lst=[]` chỉ được khởi tạo **1 lần duy nhất** lúc định nghĩa hàm `add_item`, nên `a` và `b` thực chất trỏ tới **cùng một đối tượng list** (`[1, 2]`).
>   2. Phép gán `c = b` tạo ra **alias** (cùng trỏ vào list đó), nên `c[0] = 99` thay đổi cả `a`, `b`, và `c`.
> - **Cách sửa chuẩn:** dùng `def add_item(x, lst=None):` và `if lst is None: lst = []`.

---

### Bài 5: `Dict` & Sắp xếp đa tiêu chí (Chương 3)
Cho danh sách sinh viên `students = [("An", 8.5), ("Binh", 9.0), ("Chi", 8.5), ("Dung", 7.0)]`. Hãy viết 1 dòng lệnh Python tạo danh sách mới sắp xếp **giảm dần theo điểm**, nếu bằng điểm thì **tăng dần theo tên**.

> [!success]- Đáp án & Hướng dẫn giải
> ```python
> res = sorted(students, key=lambda x: (-x[1], x[0]))
> # Kết quả: [('Binh', 9.0), ('An', 8.5), ('Chi', 8.5), ('Dung', 7.0)]
> ```
> - Đặt dấu trừ `-x[1]` để đảo chiều điểm thành giảm dần, giữ nguyên `x[0]` để tên tăng dần theo từ điển.

---

### Bài 6: Lớp `Date` & Kiểm tra ngày kế tiếp (`W8A2` — Chương 4)
Xây dựng lớp `Date` (nhận chuỗi `dd/mm/yyyy`) với hai phương thức `is_valid()` kiểm tra ngày tháng năm có tồn tại không và `next_day()` trả về ngày kế tiếp dạng `dd/mm/yyyy` (in `INVALID` nếu sai, vd `29/02/2023` là `INVALID`, `28/02/2024` $\to$ `29/02/2024`).

> [!success]- Đáp án & Hướng dẫn giải
> ```python
> class Date:
>     def __init__(self, d: int, m: int, y: int):
>         self.d, self.m, self.y = d, m, y
> 
>     def is_leap(self) -> bool:
>         return self.y % 400 == 0 or (self.y % 4 == 0 and self.y % 100 != 0)
> 
>     def days_in_month(self) -> int:
>         if self.m in (1, 3, 5, 7, 8, 10, 12):
>             return 31
>         if self.m in (4, 6, 9, 11):
>             return 30
>         if self.m == 2:
>             return 29 if self.is_leap() else 28
>         return 0
> 
>     def is_valid(self) -> bool:
>         return self.y >= 1 and 1 <= self.m <= 12 and 1 <= self.d <= self.days_in_month()
> 
>     def next_day(self) -> str:
>         if not self.is_valid():
>             return "INVALID"
>         d, m, y = self.d + 1, self.m, self.y
>         if d > self.days_in_month():
>             d = 1
>             m += 1
>             if m > 12:
>                 m = 1
>                 y += 1
>         return f"{d:02d}/{m:02d}/{y:04d}"
> 
> d, m, y = map(int, input().strip().split("/"))
> print(Date(d, m, y).next_day())
> ```

---

### Bài 7: Lớp `Fraction` rút gọn & Phép toán (`W8A7` — Chương 4)
Cài đặt lớp `Fraction(num, den)` tự động rút gọn phân số và giữ mẫu số $> 0$ ngay trong `__init__`, hỗ trợ `add`, `sub`, `mul`, `div` và `__str__()` in dạng `a/b`. Đọc `a b op c d` (vd `2 4 - 1 4` $\to$ `1/4`; `-2 3 * 3 5` $\to$ `-2/5`).

> [!success]- Đáp án & Hướng dẫn giải
> ```python
> import math
> 
> class Fraction:
>     def __init__(self, num: int, den: int):
>         if den < 0:
>             num, den = -num, -den
>         g = math.gcd(abs(num), den)
>         self.num = num // g
>         self.den = den // g
> 
>     def add(self, o): return Fraction(self.num * o.den + o.num * self.den, self.den * o.den)
>     def sub(self, o): return Fraction(self.num * o.den - o.num * self.den, self.den * o.den)
>     def mul(self, o): return Fraction(self.num * o.num, self.den * o.den)
>     def div(self, o): return Fraction(self.num * o.den, self.den * o.num)
>     def __str__(self): return f"{self.num}/{self.den}"
> 
> a, b, op, c, d = input().split()
> f1, f2 = Fraction(int(a), int(b)), Fraction(int(c), int(d))
> ops = {"+": f1.add, "-": f1.sub, "*": f1.mul, "/": f1.div}
> print(ops[op](f2))
> ```

---

### Bài 8: Lớp `BankAccount` & Xử lý giao dịch (`W8A8` — Chương 4)
Cài đặt lớp `BankAccount(owner, balance)` với `deposit(x)`, `withdraw(x)` (nếu `x > balance` thì bỏ qua giao dịch) và in số dư cuối cùng với **2 chữ số thập phân** (vd `Bob 0`, `WITHDRAW 10`, `DEPOSIT 10`, `WITHDRAW 5`, `WITHDRAW 10` $\to$ `5.00`).

> [!success]- Đáp án & Hướng dẫn giải
> ```python
> class BankAccount:
>     def __init__(self, owner: str, balance: float):
>         self.owner = owner
>         self.balance = float(balance)
> 
>     def deposit(self, x: float):
>         if x > 0:
>             self.balance += x
> 
>     def withdraw(self, x: float):
>         if 0 < x <= self.balance:
>             self.balance -= x
> 
>     def __str__(self):
>         return f"{self.owner}: {self.balance:.2f}"
> 
> owner, bal = input().split()
> acc = BankAccount(owner, float(bal))
> n = int(input())
> for _ in range(n):
>     cmd, val = input().split()
>     if cmd == "DEPOSIT":
>         acc.deposit(float(val))
>     elif cmd == "WITHDRAW":
>         acc.withdraw(float(val))
> print(f"{acc.balance:.2f}")
> ```

---

### Bài 9: Hình học 3D — Góc giữa hai mặt phẳng (`W8A11` — Chương 4 & 5)
Cho 4 điểm $A, B, C, D$ trong không gian $\mathbb{R}^3$. Viết chương trình tính góc nhọn/không tù $\varphi$ (theo **độ**, làm tròn 2 chữ số thập phân) giữa hai mặt phẳng $(ABC)$ và $(BCD)$.

> [!success]- Đáp án & Hướng dẫn giải
> - Lấy hai vector chỉ phương trên $(ABC)$ là $\overrightarrow{AB}, \overrightarrow{BC}$ $\implies \vec{n}_1 = \overrightarrow{AB} \times \overrightarrow{BC}$.
> - Lấy hai vector chỉ phương trên $(BCD)$ là $\overrightarrow{BC}, \overrightarrow{CD}$ $\implies \vec{n}_2 = \overrightarrow{BC} \times \overrightarrow{CD}$.
> - Góc giữa 2 mặt phẳng thỏa $\cos\varphi = \dfrac{|\vec{n}_1 \cdot \vec{n}_2|}{|\vec{n}_1|\cdot |\vec{n}_2|}$ (lấy trị tuyệt đối để luôn thu được góc $\in [0^\circ, 90^\circ]$).
> ```python
> import math
> 
> def sub(p, q): return (q[0]-p[0], q[1]-p[1], q[2]-p[2])
> def cross(u, v): return (u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0])
> def dot(u, v): return u[0]*v[0] + u[1]*v[1] + u[2]*v[2]
> def norm(u): return math.sqrt(dot(u, u))
> 
> A, B, C, D = [tuple(map(float, input().split())) for _ in range(4)]
> n1 = cross(sub(A, B), sub(B, C))
> n2 = cross(sub(B, C), sub(C, D))
> cos_phi = max(-1.0, min(1.0, abs(dot(n1, n2)) / (norm(n1) * norm(n2))))
> print(f"{math.degrees(math.acos(cos_phi)):.2f}")
> ```

---

### Bài 10: Lớp `Triangle` & Đệ quy kiểm tra hợp lệ (`W8A13` — Chương 4 & 5)
Xây dựng lớp `Triangle(edge1, edge2, edge3)` với phương thức `getArea()` tính diện tích bằng công thức Heron (trả về `-1` nếu 3 cạnh không lập thành tam giác). Đọc 3 số nguyên, in ra diện tích làm tròn 2 chữ số thập phân (hoặc `invalid`).

> [!success]- Đáp án & Hướng dẫn giải
> ```python
> import math
> 
> class Triangle:
>     def __init__(self, e1: int, e2: int, e3: int):
>         self.e1, self.e2, self.e3 = e1, e2, e3
> 
>     def getArea(self) -> float:
>         a, b, c = self.e1, self.e2, self.e3
>         if a <= 0 or b <= 0 or c <= 0 or a + b <= c or a + c <= b or b + c <= a:
>             return -1.0
>         p = (a + b + c) / 2.0
>         return math.sqrt(p * (p - a) * (p - b) * (p - c))
> 
> a, b, c = map(int, input().split())
> area = Triangle(a, b, c).getArea()
> print("invalid" if area < 0 else f"{area:.2f}")
> ```
