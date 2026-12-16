---
title: Chương 2 - Cấu trúc rẽ nhánh, Vòng lặp và Hàm
tags:
  - mon-hoc/nhap-mon-lap-trinh
  - dieu-khien-luong
  - ham-va-de-quy
created: 2026-12-16
---

[[Chương 1 - Tư duy thuật toán, Biến, Kiểu dữ liệu và Toán tử|← Chương trước]] | [[MOC - Nhập môn Lập trình|MOC]]

# Chương 2: Cấu trúc rẽ nhánh, Vòng lặp & Hàm

> [!abstract] Trọng tâm
> Nắm vững cấu trúc điều khiển luồng, cách phân tích sơ bộ chi phí thời gian của vòng lặp, cơ chế bộ nhớ **Call Stack** khi gọi hàm, sự khác biệt giữa truyền tham trị/tham chiếu và tư duy **Đệ quy**.

---

## 1. Cấu trúc rẽ nhánh (Branching)

### 1.1. `if - else if - else` & Toán tử ba ngôi
- Mỗi `else` luôn gắn với `if` **gần nhất** chưa có `else` (dangling else problem) nếu không dùng `{}`.
- Toán tử điều kiện:
  - C++: `int mx = (a > b) ? a : b;`
  - Python: `mx = a if a > b else b`

### 1.2. `switch - case` trong C++ và bẫy `fall-through`
- Chỉ nhận biểu thức kiểu nguyên (`int`, `char`, `enum`). Không dùng cho `float`, `double`, `string`.
- Nếu quên `break;` ở cuối một `case`, chương trình sẽ **trượt xuống (fall-through)** thực thi luôn các `case` bên dưới cho đến khi gặp `break`!

```cpp
switch (grade) {
    case 'A':
    case 'B': // Cố ý gộp A và B dùng chung khối lệnh
        cout << "Dat";
        break;
    default:
        cout << "Chua dat";
}
```

---

## 2. Vòng lặp (Loops) & Phân tích độ phức tạp cơ bản

### 2.1. Ba cấu trúc lặp trong C++ & hai cấu trúc trong Python
- `for`: Biết trước số lần lặp hoặc duyệt theo khoảng/chỉ số.
- `while`: Kiểm tra điều kiện **trước** khi vào thân vòng lặp ($0$ hoặc nhiều lần).
- `do { ... } while (cond);` (C++): Thực thi thân **ít nhất $1$ lần** rồi mới kiểm tra điều kiện (nhớ dấu `;` ở cuối!).
- `break`: Thoát khỏi vòng lặp **gần nhất** chứa nó.
- `continue`: Bỏ qua phần còn lại của lượt lặp hiện tại, nhảy thẳng lên bước cập nhật/kiểm tra điều kiện lượt kế tiếp.

### 2.2. Ước lượng độ phức tạp thời gian (Big-O sơ cấp)
Một máy chấm thông thường thực hiện được khoảng $10^7$–$10^8$ phép toán đơn giản mỗi giây ($1\text{ s}$):

| Cấu trúc vòng lặp tiêu biểu | Độ phức tạp | Giới hạn $N$ chạy kịp $1\text{ s}$ |
| :--- | :--- | :--- |
| Công thức đóng (không lặp) | $O(1)$ | Mọi $N$ vừa kiểu dữ liệu |
| Chia đôi biến lặp mỗi bước (`n /= 2`) | $O(\log N)$ | $N \le 10^{18}$ |
| Một vòng lặp tuyến tính (`for i = 1..n`) | $O(N)$ | $N \le 10^7$ (C++) / $10^6$ (Python) |
| Kiểm tra ước / nguyên tố đến $\sqrt{N}$ | $O(\sqrt{N})$ | $N \le 10^{14}$ |
| Hai vòng lặp lồng nhau (`i = 1..n`, `j = 1..n`) | $O(N^2)$ | $N \le 5000$ |

> [!tip] Cạm bẫy kinh điển ở vòng lặp `for (int i = 0; i < strlen(s); i++)`
> Trong C/C++, `strlen(s)` mất $O(|s|)$ để đếm đến `\0`. Đặt `strlen(s)` trong điều kiện lặp biến vòng lặp $O(|s|)$ thành **$O(|s|^2)$**! Luôn lưu `int len = strlen(s);` trước vòng lặp (hoặc dùng `s.size()` của `std::string` vốn có độ phức tạp $O(1)$).

---

## 3. Hàm (Functions) & Call Stack

### 3.1. Tại sao phải chia hàm?
- Tách bài toán lớn thành các đơn vị nhỏ (Modularity), dễ kiểm thử, tái sử dụng (DRY - Don't Repeat Yourself).
- Trong C++, phải khai báo **Function Prototype** trước `main()` nếu phần định nghĩa hàm nằm phía dưới `main()`.

### 3.2. Truyền tham trị vs Truyền tham chiếu vs Truyền hằng tham chiếu (C++)
| Kiểu truyền | Cú pháp | Hành vi trong bộ nhớ | Khi nào dùng? |
| :--- | :--- | :--- | :--- |
| **Tham trị** (Pass-by-value) | `void f(int x)` | Tạo bản sao mới; sửa `x` không đổi biến gốc | Kiểu nhỏ (`int`, `double`, `char`) khi không cần sửa gốc |
| **Tham chiếu** (Pass-by-reference) | `void f(int &x)` | `x` là bí danh (alias) trỏ cùng ô nhớ biến gốc | Muốn hàm sửa trực tiếp biến gốc (`swap(a, b)`) |
| **Hằng tham chiếu** (`const &`) | `void f(const string &s)` | Không copy (tiết kiệm RAM & thời gian) + cấm sửa | Truyền chuỗi dài, `vector`, `struct` chỉ để đọc |

```python
# Lưu ý riêng với Python: cơ chế Pass-by-object-reference
def modify(num, lst):
    num += 10       # int là immutable -> gán lại tham chiếu cục bộ, ngoài hàm KHÔNG đổi
    lst.append(99)  # list là mutable -> thay đổi trực tiếp đối tượng, ngoài hàm ĐỔI theo
```

### 3.3. Nạp chồng hàm (Function Overloading - C++) & Tham số mặc định
- C++ cho phép nhiều hàm **cùng tên** miễn khác danh sách tham số (số lượng hoặc kiểu). Lưu ý: chỉ khác kiểu trả về thì **không** hợp lệ!
- Tham số mặc định phải đặt ở **cuối** danh sách tham số (ví dụ: `void log(string msg, int level = 1)`).

---

## 4. Đệ quy (Recursion) & Cây đệ quy

Một hàm đệ quy đúng luôn gồm đúng 2 phần:
1. **Base case (Điều kiện neo)**: Trả lời trực tiếp không gọi lại chính nó (thiếu $\rightarrow$ tràn ngăn xếp **Stack Overflow**).
2. **Recursive step (Bước quy nạp)**: Gọi lại chính nó với kích thước bài toán **nhỏ hơn thực sự**, tiến dần về base case.

```mermaid
flowchart TD
    F4["fib(4)"] --> F3["fib(3)"]
    F4 --> F2a["fib(2)"]
    F3 --> F2b["fib(2)"]
    F3 --> F1a["fib(1) = 1"]
    F2a --> F1b["fib(1) = 1"]
    F2a --> F0a["fib(0) = 0"]
    F2b --> F1c["fib(1) = 1"]
    F2b --> F0b["fib(0) = 0"]
```

> [!warning] Khi nào KHÔNG nên dùng đệ quy ngây thơ?
> Như cây ở trên, `fib(n)` ngây thơ tính lặp lại `fib(2)` nhiều lần, dẫn đến độ phức tạp $O(2^n)$!
> Nếu chỉ tính $F_n$, vòng lặp mất $O(n)$ thời gian và $O(1)$ bộ nhớ, nhanh hơn hàng tỷ lần so với đệ quy ngây thơ. Dùng đệ quy chủ yếu khi cấu trúc bài toán có dạng nhánh/cây (chia để trị, Tháp Hà Nội, quay lui).

---

[[Chương 3 - Mảng, Xâu ký tự và Thuật toán cơ bản|Chương tiếp theo: Chương 3 - Mảng, Xâu ký tự & Thuật toán cơ bản →]]
