---
type: concept
module: "[[MOC_01_Complexity_Math]]"
status: learning
time_avg: "O(1)"
time_worst: "O(1)"
space: "O(depth)"
tags:
  - dsa/concept
  - recursion
  - bit-manipulation
---

# Đệ quy (Recursion) & Thao tác Bit (Bit Manipulation)

Trước: [[Asymptotic_Complexity_Master_Theorem]] | Quay lại: [[MOC_01_Complexity_Math]]

> [!abstract] Định nghĩa cốt lõi
> - **Đệ quy** giải bài toán lớn bằng cách quy về chính bài toán đó với kích thước nhỏ hơn cho đến khi chạm **điều kiện dừng (Base Case)**, quản lý trạng thái thông qua **Call Stack**.
> - **Thao tác Bit** xử lý trực tiếp trên biểu diễn nhị phân 32/64-bit của số nguyên với tốc độ phần cứng $O(1)$, là nền tảng của Fenwick Tree và Bitmask DP.

---

## 1. Cấu trúc giải phẫu của hàm Đệ quy

Mọi hàm đệ quy đúng đều gồm 3 thành phần bắt buộc:
1. **Base Case (Điểm dừng):** Trường hợp nhỏ nhất trả về kết quả trực tiếp (thiếu phần này gây `Stack Overflow`).
2. **Recursive Relation (Bước quy nạp):** Chia nhỏ đầu vào tiến gần về Base Case.
3. **State Restoration (Nếu có quay lui):** Hoàn trả trạng thái sau lời gọi đệ quy (xem [[Backtracking]]).

* **Độ phức tạp không gian của đệ quy:** Bằng **độ sâu tối đa của cây đệ quy** $\times$ bộ nhớ mỗi Stack Frame (không phải tổng số lời gọi hàm!). Ví dụ: Duyệt cây nhị phân cân bằng có $N$ nút mất $O(N)$ thời gian nhưng chỉ tốn $O(\log N)$ bộ nhớ Stack.

---

## 2. Bảng công thức Bit Manipulation thường dùng

Giả sử chỉ số bit tính từ phải sang trái, bắt đầu từ `0`:

| Mục tiêu thao tác | Biểu thức Bitwise | Giải thích nhanh |
| :--- | :--- | :--- |
| Kiểm tra số lẻ / chẵn | `x & 1` | Bằng `1` nếu lẻ, `0` nếu chẵn |
| Kiểm tra bit thứ $k$ có bật không | `(x >> k) & 1` | Dịch bit thứ $k$ về vị trí `0` rồi AND với `1` |
| Bật bit thứ $k$ (Set bit) | `x \| (1LL << k)` | Dùng `1LL` để tránh tràn 32-bit khi $k \ge 31$ |
| Tắt bit thứ $k$ (Clear bit) | `x & ~(1LL << k)` | Mặt nạ toàn `1` trừ vị trí $k$ bằng `0` |
| Đảo bit thứ $k$ (Toggle bit) | `x ^ (1LL << k)` | XOR với `1` sẽ lật `0 <-> 1` |
| Xóa bit `1` ngoài cùng bên phải | `x & (x - 1)` | Dùng để đếm số bit `1` (Brian Kernighan) |
| Lấy giá trị bit `1` thấp nhất (`lowbit`) | `x & -x` | Cốt lõi của Fenwick Tree ([[Trie_and_Segment_Fenwick_Trees]]) |
| Kiểm tra $x > 0$ là lũy thừa của $2$ | `(x > 0) && ((x & (x - 1)) == 0)` | Lũy thừa của 2 chỉ có duy nhất một bit `1` |
| Duyệt mọi tập con khác rỗng của `mask` | `for (int sub = mask; sub > 0; sub = (sub - 1) & mask)` | Tổng số lần lặp qua mọi `mask` là $O(3^n)$ |

---

## 3. Code mẫu C++ & Python

```cpp
#include <iostream>
using namespace std;

// Đếm số bit 1 trong số nguyên dương x bằng Brian Kernighan
int countSetBits(long long x) {
    int cnt = 0;
    while (x > 0) {
        x &= (x - 1); // Tắt bit 1 thấp nhất
        cnt++;
    }
    return cnt;
}

// Lũy thừa nhị phân (Binary Exponentiation): tính (a^b) % mod trong O(log b)
long long binPow(long long a, long long b, long long mod) {
    long long res = 1;
    a %= mod;
    while (b > 0) {
        if (b & 1) res = (res * a) % mod;
        a = (a * a) % mod;
        b >>= 1;
    }
    return res;
}
```

```python
def bin_pow(a: int, b: int, mod: int) -> int:
    res = 1
    a %= mod
    while b > 0:
        if b & 1:
            res = (res * a) % mod
        a = (a * a) % mod
        b >>= 1
    return res
```

> [!warning] Cạm bẫy độ ưu tiên toán tử Bitwise
> Toán tử so sánh ($\texttt{==}$, `!=`, `<`, `>`) có độ ưu tiên **CAO HƠN** toán tử bitwise (`&`, `|`, `^`).
> - Viết `if (x & 1 == 0)` sẽ được hiểu là `if (x & (1 == 0))` $\implies$ **SAI!**
> - Luôn đóng ngoặc tường minh: `if ((x & 1) == 0)`.
