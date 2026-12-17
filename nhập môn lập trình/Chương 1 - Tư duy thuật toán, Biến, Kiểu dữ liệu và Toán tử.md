---
title: Chương 1 - Tư duy thuật toán, Biến, Kiểu dữ liệu và Toán tử
tags:
  - mon-hoc/nhap-mon-lap-trinh
  - co-ban
  - bieu-dien-du-lieu
created: 2026-12-16
---

[[MOC - Nhập môn Lập trình|← Quay lại MOC - Nhập môn Lập trình]]

# Chương 1: Tư duy thuật toán, Biến, Kiểu dữ liệu & Toán tử

> [!abstract] Trọng tâm
> Trước khi gõ dòng code đầu tiên, lập trình viên cần hiểu cách máy tính lưu trữ bit trong RAM, giới hạn biểu diễn của số nguyên/số thực, thứ tự ưu tiên toán tử và cơ chế nhập xuất chuẩn.

---

## 1. Tư duy thuật toán & Biểu diễn dữ liệu trong máy tính

### 1.1. Thuật toán (Algorithm) là gì?
Một thuật toán chuẩn phải thỏa mãn 5 tính chất:
1. **Input**: 0 hoặc nhiều đầu vào xác định.
2. **Output**: Ít nhất 1 đầu ra đúng với đặc tả.
3. **Tính xác định (Definiteness)**: Mỗi bước chỉ có một nghĩa duy nhất.
4. **Tính hữu hạn (Finiteness)**: Phải dừng sau hữu hạn bước với mọi input hợp lệ.
5. **Tính hiệu quả (Effectiveness)**: Thực thi được trong thời gian và bộ nhớ chấp nhận được.

### 1.2. Hệ nhị phân & Bù 2 (Two's Complement)
- $1\text{ byte} = 8\text{ bits}$. Với số nguyên có dấu $k$ bit:
  - Bit cao nhất (MSB) là bit dấu (`0` = không âm, `1` = âm).
  - Để lấy biểu diễn **bù 2** của $-x$: đảo toàn bộ bit của $x$ rồi cộng thêm $1$.
  - Miền giá trị chuẩn: $\left[-2^{k-1},\; 2^{k-1} - 1\right]$.

> [!warning] Tại sao miền số âm rộng hơn số dương $1$ đơn vị?
> Với $8$ bit có dấu, số dương lớn nhất là `0111 1111` ($+127$), còn số âm nhỏ nhất là `1000 0000` ($-128$). Chỉ có duy nhất một biểu diễn cho số `0` (`0000 0000`), giúp phần cứng dùng cùng một mạch cộng cho cả số âm và dương.

### 1.3. Số thực dấu phẩy động (IEEE 754) & Bẫy so sánh bằng $\texttt{==}$
- Máy tính lưu số thực theo dạng chuẩn khoa học nhị phân: $(-1)^s \times (1 + f) \times 2^{e - \text{bias}}$.
- `float` ($32$-bit): chính xác khoảng $6$–$7$ chữ số thập phân.
- `double` ($64$-bit): chính xác khoảng $15$–$17$ chữ số thập phân.
- **Hệ quả kinh điển**: Trong hệ nhị phân, $0.1_{10}$ là số vô hạn tuần hoàn, nên `0.1 + 0.2 == 0.3` cho kết quả **False**!

```cpp
// SAI: dễ toang vì sai số dấu phẩy động
if (a == b) { ... }

// ĐÚNG: so sánh sai số tuyệt đối nhỏ hơn epsilon
const double EPS = 1e-9;
if (fabs(a - b) < EPS) { ... }
```

---

## 2. Biến, Kiểu dữ liệu & Giới hạn bộ nhớ

| Kiểu (C++) | Kích thước chuẩn | Miền giá trị / Độ chính xác | Tương đương Python |
| :--- | :--- | :--- | :--- |
| `bool` | $1$ byte | `true` (`1`) / `false` (`0`) | `bool` (`True`/`False`) |
| `char` | $1$ byte | $-128 \dots 127$ (ASCII $0 \dots 127$) | `str` độ dài $1$ |
| `int` | $4$ bytes | $\approx [-2.14 \times 10^9,\; 2.14 \times 10^9]$ | `int` (tự mở rộng vô hạn) |
| `long long` | $8$ bytes | $\approx [-9.22 \times 10^{18},\; 9.22 \times 10^{18}]$ | `int` |
| `float` | $4$ bytes | $\sim 7$ chữ số có nghĩa | — |
| `double` | $8$ bytes | $\sim 15$ chữ số có nghĩa | `float` (thực chất là 64-bit) |

> [!danger] Bẫy tràn số nguyên (Integer Overflow) trong C/C++
> Nếu `int a = 100000, b = 100000;`, biểu thức `long long c = a * b;` **VẪN BỊ TRÀN**!
> Vì `a * b` được tính ở kiểu `int` trước khi gán sang `long long`.
> Cách sửa: `long long c = 1LL * a * b;` hoặc ép kiểu `(long long)a * b`.
> Còn trong **Python**, kiểu `int` tự động cấp phát thêm word nhớ nên không tràn số học, nhưng phép toán trên số hàng triệu chữ số sẽ rất chậm.

---

## 3. Toán tử, Thứ tự ưu tiên & Đánh giá đoản mạch

### 3.1. Chia nguyên & Chia lấy dư
- **C++**: Phép `/` giữa hai số nguyên luôn **chặt phần thập phân hướng về $0$**: `-7 / 2 == -3`, `-7 % 2 == -1` (dấu của `%` cùng dấu số bị chia).
- **Python**: Phép `//` luôn **làm tròn xuống ($-\infty$)**: `-7 // 2 == -4`, `-7 % 2 == 1` (dấu của `%` cùng dấu số chia); phép `/` luôn trả về `float`.

### 3.2. Toán tử tăng/giảm (`++i` vs `i++`) và Short-Circuit
- `++i` (prefix): tăng `i` rồi trả về giá trị **mới**.
- `i++` (postfix): trả về bản sao giá trị **cũ** rồi mới tăng `i`.
- **Đánh giá đoản mạch (Short-Circuit Evaluation)**:
  - Với `A && B` (`A and B`): nếu `A` sai, `B` **không bao giờ được thực thi**.
  - Với `A || B` (`A or B`): nếu `A` đúng, `B` **không bao giờ được thực thi**.
  - Ứng dụng an toàn: `if (n != 0 && sum / n > 5)` hoặc `if (i < n && a[i] == x)` tránh lỗi chia cho `0` và tràn chỉ số mảng!

### 3.3. Toán tử trên bit (Bitwise Operators)
- `&` (AND), `|` (OR), `^` (XOR), `~` (NOT), `<<` (dịch trái: nhân $2^k$), `>>` (dịch phải: chia nguyên $2^k$ với số không âm).
- Mẹo hay dùng:
  - Kiểm tra chẵn lẻ: `(n & 1) == 1` (nhanh và đúng cả với số âm trong bù 2, khác với `n % 2 == 1` bị sai khi `n = -3` trong C++!).
  - Kiểm tra lũy thừa của $2$ ($n > 0$): `(n & (n - 1)) == 0`.
  - Bật bit thứ $k$: `x | (1 << k)`; Tắt bit thứ $k$: `x & ~(1 << k)`.

---

## 4. Nhập xuất chuẩn (I/O) & Bẫy trôi lệnh

### 4.1. C++ Standard I/O vs C I/O
```cpp
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    // Tăng tốc cin/cout trong bài thi thuật toán (không trộn với scanf/printf sau khi bật)
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    double pi = 3.1415926;
    cout << fixed << setprecision(2) << pi << '\n'; // In ra 3.14
    return 0;
}
```
- **Bẫy trôi `getline`**: Sau khi dùng `cin >> n;`, ký tự xuống dòng `\n` vẫn còn nằm trong bộ đệm (input buffer). Nếu gọi ngay `getline(cin, s);`, `s` sẽ đọc phải chuỗi rỗng!
- **Khắc phục**: Gọi `cin.ignore();` (hoặc `getline(cin >> ws, s);`) trước khi đọc chuỗi cả dòng.

### 4.2. Python Standard I/O
```python
# Đọc nhiều số trên một dòng
a, b = map(int, input().split())

# In làm tròn 2 chữ số thập phân (cẩn thận banker's rounding với round())
print(f"{a / b:.2f}")
```

---

[[Chương 2 - Cấu trúc rẽ nhánh, Vòng lặp và Hàm|Chương tiếp theo: Chương 2 - Cấu trúc rẽ nhánh, Vòng lặp & Hàm →]]
