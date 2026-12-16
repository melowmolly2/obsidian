---
title: Chương 2 - Rẽ nhánh, Kiểm thử luồng điều khiển, Vòng lặp và Hàm
tags:
  - mon-hoc/tu-duy-tinh-toan
  - control-flow
  - debugging
  - testing
  - functions
created: 2026-12-16
---

[[Chương 1 - Nền tảng Tư duy tính toán, AI & Cú pháp Python|← Chương trước]] | [[MOC - Tư duy tính toán|MOC]]

# Chương 2 — Rẽ nhánh, Kiểm thử luồng điều khiển, Vòng lặp & Hàm

> [!abstract] Trọng tâm (Theo slide `lec04` & Buổi 5–6 `UET.COM1050`)
> Phân biệt rạch ròi **Cấu trúc chương trình (Program Structure)** và **Luồng điều khiển (Program Flow)**; nắm kỹ thuật gỡ lỗi **Trace vs Watch**, kiểm thử **Code Coverage** & **Black-Box vs Glass-Box**, vòng lặp và thiết kế **Hàm** mô-đun hóa.

---

## 1. Câu lệnh điều kiện `if - elif - else`

### 1.1. Cấu trúc chương trình vs Luồng thực thi (`lec04`)
| Khái niệm | Program Structure (Cấu trúc) | Program Flow (Luồng điều khiển) |
|---|---|---|
| **Bản chất** | Cách các dòng lệnh được viết và thụt lề (`indentation`) trong tệp `.py` | **Thứ tự thực tế** các dòng lệnh được chạy trong một lần thực thi cụ thể |
| **Đặc điểm** | Định nghĩa mọi khả năng rẽ nhánh có thể xảy ra | Mỗi lần chạy chỉ đi theo **1 nhánh**; một số đoạn lệnh chạy $0$ lần, trong hàm/vòng lặp có thể chạy nhiều lần |

### 1.2. Chuỗi `if` rời rạc vs `if - elif - else` & Biến tạo trong `if`
- Trong `if - elif - else`, Python kiểm tra điều kiện từ trên xuống; **ngay khi gặp điều kiện `True` đầu tiên**, nó chạy khối đó và **bỏ qua toàn bộ các `elif`/`else` còn lại**.
- Ngược lại, chuỗi nhiều `if` nối tiếp nhau sẽ kiểm tra **tất cả** mọi điều kiện độc lập.
- **Biến tạo trong thân `if`:**
  ```python
  a = 0
  if a == 0:
      b = a + 1   # b tồn tại cả sau khối if nếu nhánh này ĐƯỢC thực thi
  print(b)        # Nếu a != 0, lệnh gán không chạy -> NameError!
  ```

---

## 2. Gỡ lỗi (Debugging): Trace Prints vs Watch Prints (`lec04`)

| Kỹ thuật | Mục tiêu trả lời | Đặt `print(...)` ở đâu? | Ví dụ |
|---|---|---|---|
| **Trace prints** | *Luồng chương trình đi vào nhánh nào?* | Ở **đầu** khối lệnh có thể bị bỏ qua (trong `if`, `else`, hàm) | `print("inside if")` |
| **Watch prints** | *Biến đang mang giá trị gì?* | Ngay **sau** các phép gán hoặc cập nhật biến | `print(f"winner = {winner}")` |

---

## 3. Kiểm thử & Độ bao phủ mã (Testing & Code Coverage)

### 3.1. Nguồn tạo bộ test (Test Cases)
1. **Rule of 1, 2, 0:** thử với input kích thước `0` (rỗng), `1` (một phần tử), `2` (hai phần tử) và nhiều phần tử.
2. **Trường hợp biên (Edge Cases):** giá trị ngưỡng (`score == 90`, `50`), số âm, chia `0`, ngày `29/02`.
3. **Code Coverage (Độ phủ nhánh):** thiết kế đủ test case để **mọi thân lệnh của `if - elif - else` (kể cả `nested if`) đều được chạy ít nhất 1 lần**.
   - *Ví dụ:* Với chuỗi phân loại 4 mức `>= 90`, `>= 70`, `>= 50`, `else`, cần ít nhất **4 test case** (vd `91, 80, 55, 40`).
   - Với 2 biến Boolean lồng nhau `raining` và `freezing` (`nested if`), cần đủ **4 tổ hợp** `(True, True)`, `(True, False)`, `(False, True)`, `(False, False)`.

### 3.2. Black-Box Testing vs Glass-Box Testing
```mermaid
flowchart LR
    BB["Black-Box Testing"] --> BB1["Không cần xem code bên trong hàm"]
    BB --> BB2["Tạo test chỉ dựa vào đặc tả Input / Output và biên"]
    GB["Glass-Box (White-Box) Testing"] --> GB1["Nhìn thấy code bên trong hàm"]
    GB --> GB2["Tạo test đảm bảo phủ mọi nhánh if/elif/else và vòng lặp"]
```

---

## 4. Vòng lặp (`for`, `while`) & Hàm (`def`)

### 4.1. Vòng lặp Python
- `for i in range(start, stop, step):` duyệt từ `start` đến **`stop - 1`**.
- `while cond:` lặp khi chưa biết trước số lần lặp (cẩn thận cập nhật biến điều kiện để tránh **vòng lặp vô hạn**).
- `break` (thoát vòng lặp gần nhất) và `continue` (nhảy qua lượt lặp tiếp theo).
- `for/while ... else:`: khối `else` chỉ chạy nếu vòng lặp **kết thúc bình thường** mà không gặp `break`!

### 4.2. Hàm (Function) & Module
- Hàm là các khối xây dựng chương trình: nhận tham số (**arguments**), thực hiện tính toán và trả về kết quả qua `return` (nếu thiếu `return`, hàm mặc định trả về `None`!).
- **Phân biệt `print` trong hàm vs `return`:** Hàm dùng để tính toán tiếp (như `what_to_wear(True, False)`) phải dùng **`return`**, không chỉ `print`, để gán giá trị vào biến khác dùng về sau.
- **Tái sử dụng module:** đặt hàm vào file `sample_functions.py` rồi gọi ở file khác bằng `from sample_functions import what_to_wear`.

---

[[Chương 3 - Cấu trúc dữ liệu Python, Tìm kiếm và Sắp xếp|Tiếp theo: Chương 3 - Cấu trúc dữ liệu Python, Tìm kiếm & Sắp xếp →]]
