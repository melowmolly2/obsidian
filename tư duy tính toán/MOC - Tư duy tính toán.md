---
title: MOC - Tư duy tính toán
tags:
  - mon-hoc/tu-duy-tinh-toan
  - computational-thinking
  - python
  - moc
  - uet/com1050
course: UET.COM1050 — Tư duy tính toán (Computational Thinking)
created: 2026-12-16
---

# MOC — Tư duy tính toán (`UET.COM1050`)

> [!abstract] Tổng quan học phần `UET.COM1050` (ĐH Công Nghệ, ĐHQGHN)
> Môn **Tư duy tính toán (Computational Thinking)** dùng ngôn ngữ **Python** để rèn 4 năng lực cốt lõi (**Phân rã, Nhận diện quy luật, Trừu tượng hóa, Thiết kế thuật toán**), kiểm soát luồng thực thi (*Program Structure vs Program Flow*), kỹ thuật gỡ lỗi & kiểm thử (**Trace vs Watch**, **Black-Box vs Glass-Box**, **Code Coverage**), cấu trúc dữ liệu chuẩn Python, đệ quy, **Lập trình hướng đối tượng (`class`)**, xử lý ngoại lệ và tệp.

---

## Bản đồ tổng thể học phần (`COM1050`)

```mermaid
flowchart TD
    Root["Tư duy tính toán (COM1050)"] --> C1["[[Chương 1 - Nền tảng Tư duy tính toán, AI & Cú pháp Python|Chương 1: 4 trụ cột CT, AI Prompt & Biểu thức Python]]"]
    C1 --> C2["[[Chương 2 - Rẽ nhánh, Kiểm thử luồng điều khiển, Vòng lặp và Hàm|Chương 2: Rẽ nhánh, Trace/Watch, Coverage, Vòng lặp & Hàm]]"]
    C2 --> C3["[[Chương 3 - Cấu trúc dữ liệu Python, Tìm kiếm và Sắp xếp|Chương 3: List/Tuple/Dict/Set & Tìm kiếm - Sắp xếp]]"]
    C3 --> C4["[[Chương 4 - Lập trình hướng đối tượng (OOP) trong Python|Chương 4: Class, __init__, __str__ & Bộ đề Buổi 8 (W8A)]]"]
    C2 --> C5["[[Chương 5 - Đệ quy, Ngoại lệ, Thao tác Tệp và Thư viện|Chương 5: Đệ quy, Exception, File I/O & Thư viện]]"]
    C4 --> C5

    C2 -.-> ST["[[Sổ tay ôn thi - Tư duy tính toán]]"]
    C3 -.-> ST
    C4 -.-> ST
    C5 -.-> ST
    ST -.-> BT["[[Bài tập tiêu biểu - Tư duy tính toán]]"]
```

---

## Mục lục bài học

| Tài liệu | Nội dung trọng tâm (chuẩn `UET.COM1050`) |
|---|---|
| [[Chương 1 - Nền tảng Tư duy tính toán, AI & Cú pháp Python]] | 4 trụ cột CT (Decomposition, Pattern Recognition, Abstraction, Algorithm), tìm quy luật hình học (số sao $6n(n-1)+1$), **AI-assisted Programming** & kiểm chứng code, Biến, Kiểu dữ liệu, Toán tử (`//`, `%`, `**`), I/O & `f-string` |
| [[Chương 2 - Rẽ nhánh, Kiểm thử luồng điều khiển, Vòng lặp và Hàm]] | `if-elif-else`, **Program Structure vs Program Flow**, biến tạo trong nhánh `if`, **Trace vs Watch prints**, **Code Coverage** (Rule of 1/2/0, Nested `if`), **Black-Box vs Glass-Box Testing**, Vòng lặp `for/while` & Hàm/Module *(từ `lec04`)* |
| [[Chương 3 - Cấu trúc dữ liệu Python, Tìm kiếm và Sắp xếp]] | `list` (slicing, comprehension, aliasing/shallow copy), `tuple`, `dict` (hàm băm $O(1)$), `set`; Tìm kiếm tuần tự/nhị phân; Bubble, Selection, Insertion Sort & `sorted(key=...)` |
| [[Chương 4 - Lập trình hướng đối tượng (OOP) trong Python]] | Lớp (`class`), thuộc tính thể hiện & hàm tạo `__init__`, phương thức (`self`), biểu diễn chuỗi `__str__`, đóng gói, kế thừa cơ bản & phân tích mẫu thiết kế bộ bài **Buổi 8 (`W8A1`–`W8A13`)** |
| [[Chương 5 - Đệ quy, Ngoại lệ, Thao tác Tệp và Thư viện]] | Hàm đệ quy & Call Stack, `try / except / else / finally / raise`, Đọc/ghi tệp `with open(...)`, Thư viện chuẩn (`math`, `random`, `csv`, `json`, `datetime`) |
| [[Sổ tay ôn thi - Tư duy tính toán]] | Tóm tắt Trace vs Watch, Black vs Glass Box, Bẫy aliasing/reference Python, Mẫu OOP chuẩn `W8A` & Top 10 bẫy thi `COM1050` |
| [[Bài tập tiêu biểu - Tư duy tính toán]] | 10 bài chọn lọc gồm tìm quy luật mẫu, Trace Flow/Coverage, xử lý `dict`/`list` và giải chi tiết các bài OOP tiêu biểu trong ngân hàng `UET.COM1050 Buổi 8` |

---

## Kết nối liên môn

- [[MOC - Nhập môn Lập trình|Đối chiếu đa ngôn ngữ: Nhập môn Lập trình (C++ & Python)]]
- [[00_DSA_Master_Map|Môn tiếp theo: Cấu trúc dữ liệu & Giải thuật (DSA)]]
- [[MOC - Toán rời rạc|Môn song hành: Toán học rời rạc (MAT1057)]]
