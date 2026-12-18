---
title: Chương 4 - Con trỏ, Cấp phát động, Struct và Thao tác Tệp
tags:
  - mon-hoc/nhap-mon-lap-trinh
  - con-tro
  - struct-va-file
created: 2026-12-16
---

[[Chương 3 - Mảng, Xâu ký tự và Thuật toán cơ bản|← Chương trước]] | [[MOC - Nhập môn Lập trình|MOC]]

# Chương 4: Con trỏ, Cấp phát động, Struct & Thao tác Tệp

> [!abstract] Trọng tâm
> Hiểu cơ chế con trỏ và cấp phát động trên **Heap** trong C/C++, cách gom dữ liệu dị kiểu bằng `struct`, và quy trình đọc/ghi tệp văn bản chuẩn chỉnh ở cả C++ lẫn Python.

---

## 1. Phân vùng bộ nhớ tiến trình (Memory Layout)

![[viz_nmlt_memory_layout.png]]
*Phân vùng bộ nhớ tiến trình C/C++ (Text, Data/BSS, Heap, Stack) và minh họa cơ chế con trỏ `int *p = &x`.*

```mermaid
flowchart TB
    CODE["Text / Code Segment: Mã máy câu lệnh"] --> DATA["Data / BSS: Biến toàn cục & static"]
    DATA --> HEAP["Heap: Cấp phát động new/malloc - tăng từ thấp lên cao"]
    HEAP --> STACK["Stack: Biến cục bộ, tham số hàm, Call Frame - tăng ngược lại"]
```

- **Stack**: Tự động cấp phát khi vào hàm và tự giải phóng khi thoát hàm; dung lượng nhỏ (vài MB), tốc độ cực nhanh.
- **Heap**: Dung lượng lớn (tính bằng GB), tồn tại xuyên suốt giữa các hàm cho đến khi lập trình viên tự giải phóng (`delete` / `free`) hoặc chương trình kết thúc.

---

## 2. Con trỏ (Pointers) trong C/C++

### 2.1. Hai toán tử cốt lõi
- `&x` (**Address-of**): Trả về địa chỉ ô nhớ chứa biến `x`.
- `int *p = &x;` (**Pointer declaration**): `p` là biến con trỏ lưu địa chỉ của một `int`.
- `*p` (**Dereference**): Truy cập hoặc sửa giá trị tại ô nhớ mà `p` đang trỏ tới.

### 2.2. Mối liên hệ giữa Mảng và Con trỏ
- Tên mảng tĩnh `a` trong biểu thức thường tự phân rã (decay) thành con trỏ hằng trỏ tới `&a[0]`.
- Các biểu thức sau tương đương hoàn toàn: `a[i] == *(a + i) == *(p + i)`.
- Lưu ý **Pointer Arithmetic**: Nếu `p` là `int*` (4 bytes), thì `p + 1` nhảy thêm **$4$ byte** địa chỉ chứ không phải $1$ byte!

### 2.3. Bốn lỗi con trỏ gây rớt môn nhiều nhất
1. **Uninitialized pointer**: `int *p; *p = 5;` $\rightarrow$ trỏ rác, crash ngay! Luôn khởi tạo `int *p = nullptr;`.
2. **Dereferencing `nullptr`**: Truy cập `*p` khi `p == nullptr` $\rightarrow$ Segmentation Fault.
3. **Dangling pointer**: Trả về địa chỉ biến cục bộ của hàm (`int x = 5; return &x;`) hoặc dùng tiếp con trỏ sau khi đã `delete`.
4. **Memory leak**: Cấp phát bằng `new` / `new[]` trong vòng lặp mà quên `delete` / `delete[]`.

---

## 3. Cấp phát động & `std::vector`

### 3.1. Cấp phát động thủ công (`new` / `delete`)
```cpp
int n;
cin >> n;
int *a = new int[n];     // Cấp phát mảng n phần tử trên Heap
// ... sử dụng như mảng thường a[i] ...
delete[] a;              // Giải phóng mảng PHẢI dùng delete[]
a = nullptr;             // Tránh dangling pointer
```
- Với mảng 2D động `R x C`: cấp phát mảng `int** mat = new int*[R];`, sau đó từng hàng `mat[i] = new int[C];`. Khi giải phóng phải `delete[] mat[i]` cho từng hàng trước rồi mới `delete[] mat;`.

### 3.2. Giải pháp hiện đại trong C++: `std::vector`
- Tự quản lý bộ nhớ Heap (RAII — tự giải phóng khi ra khỏi scope, không lo leak).
- Hỗ trợ thay đổi kích thước động (`push_back`, `resize`), mảng 2D cực gọn: `vector<vector<int>> mat(R, vector<int>(C, 0));`.

---

## 4. Kiểu dữ liệu cấu trúc (`struct`)

- `struct` gom nhiều thuộc tính khác kiểu thành một thực thể logic (ví dụ `SinhVien`, `Diem2D`, `PhanSo`).
- Truy cập thành viên:
  - Qua biến thường / tham chiếu: dùng dấu chấm `sv.gpa`.
  - Qua con trỏ: dùng mũi tên `p->gpa` (viết tắt của `(*p).gpa`).

```cpp
struct SinhVien {
    string maSV;
    string hoTen;
    double gpa;
};

// Sắp xếp danh sách sinh viên theo GPA giảm dần
sort(ds.begin(), ds.end(), [](const SinhVien &a, const SinhVien &b) {
    if (fabs(a.gpa - b.gpa) > 1e-9) return a.gpa > b.gpa;
    return a.maSV < b.maSV; // Nếu GPA bằng nhau, xếp tăng dần theo mã SV
});
```

---

## 5. Thao tác Tệp văn bản (File I/O)

### 5.1. C++ (`<fstream>`)
```cpp
#include <fstream>
#include <string>
using namespace std;

int main() {
    ifstream fin("input.txt");
    ofstream fout("output.txt");
    if (!fin.is_open()) return 1; // Luôn kiểm tra mở tệp thành công

    string line;
    while (getline(fin, line)) {
        fout << line << '\n';
    }
    fin.close();
    fout.close();
    return 0;
}
```
> [!warning] Bẫy `while (!fin.eof())`
> Không dùng `while (!fin.eof())` làm điều kiện đọc tệp! Cờ `eof()` chỉ bật lên **sau khi** một lần đọc thất bại vượt quá cuối tệp, khiến lần lặp cuối xử lý dư 1 phần tử rác. Luôn dùng `while (fin >> x)` hoặc `while (getline(fin, line))`.

### 5.2. Python (`with open`)
```python
with open("input.txt", "r", encoding="utf-8") as fin:
    lines = [line.strip() for line in fin if line.strip()]

with open("output.txt", "w", encoding="utf-8") as fout:
    for item in lines:
        fout.write(f"{item}\n")
```
- Từ khóa `with` (Context Manager) đảm bảo tự động đóng tệp ngay cả khi có ngoại lệ (Exception) xảy ra.

---

[[Sổ tay ôn thi - Nhập môn Lập trình|Tiếp theo: Sổ tay ôn thi - Nhập môn Lập trình →]]
