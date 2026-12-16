---
title: MOC - Nhập môn Lập trình
tags:
  - mon-hoc/nhap-mon-lap-trinh
  - moc
  - uet/int1008
created: 2026-12-16
---

# MOC - Nhập môn Lập trình (INT1008)

> [!info] Mục tiêu môn học
> Xây dựng tư duy giải quyết vấn đề bằng máy tính thông qua hai ngôn ngữ nền tảng: **C/C++** (hiểu sâu bộ nhớ, kiểu dữ liệu, con trỏ, hiệu năng) và **Python** (viết nhanh, trừu tượng hóa, kiểm chứng thuật toán). Đây là bệ phóng bắt buộc trước khi học **Cấu trúc dữ liệu & Giải thuật**, **Lập trình nâng cao / OOP** và **Toán rời rạc**.

---

## Bản đồ kiến thức cốt lõi

```mermaid
flowchart LR
    C1["Chương 1: Tư duy thuật toán, Biến & Kiểu dữ liệu"] --> C2["Chương 2: Rẽ nhánh, Vòng lặp & Hàm"]
    C2 --> C3["Chương 3: Mảng, Xâu & Thuật toán cơ bản"]
    C3 --> C4["Chương 4: Con trỏ, Bộ nhớ động, Struct & Tệp"]
    C4 --> ON["Sổ tay ôn thi & Mẫu code thi C++/Python"]
    ON --> BT["Bài tập tiêu biểu & Trace code"]
    C3 --> DSA["Cấu trúc dữ liệu & Giải thuật"]
    C2 --> TRR["Toán rời rạc"]
```

---

## Mục lục bài học

1. [[Chương 1 - Tư duy thuật toán, Biến, Kiểu dữ liệu và Toán tử|Chương 1: Tư duy thuật toán, Biến, Kiểu dữ liệu & Toán tử]]
   - Biểu diễn nhị phân, bù 2 (Two's complement), số thực dấu phẩy động IEEE 754 và sai số `1e-9`.
   - Biến, hằng, ép kiểu, tràn số (overflow), short-circuit evaluation, toán tử bit và chuẩn I/O (`cin/cout`, `scanf/printf`, `input/print`).
2. [[Chương 2 - Cấu trúc rẽ nhánh, Vòng lặp và Hàm|Chương 2: Cấu trúc rẽ nhánh, Vòng lặp & Hàm]]
   - `if-else`, `switch-case` (bẫy `fall-through`), vòng lặp `for/while/do-while`, `break/continue`.
   - Độ phức tạp cơ bản ($O(1), O(\log N), O(N), O(N^2)$), Call Stack, truyền tham trị vs tham chiếu (`&`), nạp chồng hàm và Đệ quy.
3. [[Chương 3 - Mảng, Xâu ký tự và Thuật toán cơ bản|Chương 3: Mảng, Xâu ký tự & Thuật toán cơ bản]]
   - Mảng 1D/2D liên tiếp trong RAM, Tìm kiếm tuần tự & Nhị phân, Bubble/Selection/Insertion Sort.
   - Kỹ thuật mảng cộng dồn (Prefix Sum), mảng đánh dấu/tần suất, `std::string` vs C-string (`\0`), bảng mã ASCII, Python `list` & `str`.
4. [[Chương 4 - Con trỏ, Cấp phát động, Struct và Thao tác Tệp|Chương 4: Con trỏ, Cấp phát động, Struct & Thao tác Tệp]]
   - Phân vùng bộ nhớ Stack vs Heap, con trỏ (`*`, `&`), quan hệ mảng-con trỏ, lỗi Dangling Pointer & Memory Leak.
   - `new/delete`, `malloc/free`, `std::vector`, `struct`, đọc/ghi tệp văn bản (`ifstream/ofstream`, `with open(...)`).

---

## Ôn thi & Thực hành

- [[Sổ tay ôn thi - Nhập môn Lập trình|Sổ tay ôn thi - Bẫy tràn số, C++ vs Python & Bộ mẫu Số học]]
- [[Bài tập tiêu biểu - Nhập môn Lập trình|Bài tập tiêu biểu - 10 bài Code & Trace theo từng chương]]

---

## Kết nối liên môn

- [[00_DSA_Master_Map|Tiếp nối trực tiếp: Cấu trúc dữ liệu & Giải thuật (DSA)]]
- [[MOC - Toán rời rạc|Môn song hành: Toán rời rạc (Logic, Số học, Đếm & Đệ quy)]]
