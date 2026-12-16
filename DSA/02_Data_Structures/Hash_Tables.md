---
type: concept
module: "[[MOC_03_Hashing]]"
status: learning
time_avg: "O(1)"
time_worst: "O(n)"
space: "O(n)"
tags:
  - dsa/concept
  - hashing
  - hash-table
---

# Bảng băm (Hash Tables) & Xử lý đụng độ

Quay lại: [[MOC_03_Hashing]]

> [!abstract] Định nghĩa cốt lõi
> **Bảng băm (Hash Table)** lưu các cặp `(key, value)` bằng cách dùng **hàm băm $h(\text{key})$** ánh xạ khóa thành chỉ số ô nhớ trong mảng kích thước $m$, đạt độ phức tạp tìm kiếm, chèn và xóa trung bình **$O(1)$**.

---

## 1. Bảng độ phức tạp

| Thao tác | Trung bình (Average) | Xấu nhất (Worst — Mọi khóa trùng bucket) | Bộ nhớ |
| :--- | :---: | :---: | :---: |
| Tìm kiếm (`find` / `contains`) | $O(1)$ | $O(n)$ | $O(n)$ |
| Chèn (`insert`) | $O(1)$ | $O(n)$ | $O(n)$ |
| Xóa (`erase`) | $O(1)$ | $O(n)$ | $O(n)$ |

---

## 2. Hai chiến lược xử lý đụng độ (Collision Resolution)

```mermaid
flowchart LR
    subgraph Chaining["1. Separate Chaining (Dây chuyền)"]
        B0["Bucket 0"] --> N0["k1"] --> N1["k4 (trùng h=0)"]
        B1["Bucket 1"] --> N2["k2"]
    end

    subgraph OpenAddr["2. Open Addressing (Địa chỉ mở)"]
        S0["[0] k1"] --- S1["[1] k4 (dò sang ô kế)"] --- S2["[2] TOMBSTONE (đã xóa)"] --- S3["[3] k2"]
    end
```

Khi hai khóa khác nhau $k_1 \neq k_2$ cho cùng chỉ số $h(k_1) = h(k_2)$:

| Tiêu chí | Separate Chaining (Dây chuyền) | Open Addressing (Địa chỉ mở) |
| :--- | :--- | :--- |
| **Cơ chế** | Mỗi ô mảng là một danh sách liên kết (hoặc cây cân bằng) chứa các phần tử cùng chỉ số băm. | Toàn bộ phần tử nằm trực tiếp trong mảng; khi trùng thì dò tìm ô trống tiếp theo. |
| **Các biến thể dò** | Linked List / Red-Black Tree (Java `HashMap` chuyển sang cây khi bucket $\ge 8$). | **Linear Probing** $(h + i) \bmod m$, **Quadratic Probing** $(h + c_1 i + c_2 i^2) \bmod m$, **Double Hashing** $(h_1 + i \cdot h_2) \bmod m$. |
| **Thao tác Xóa** | Xóa trực tiếp nút khỏi danh sách. | Phải đánh dấu ô đã xóa bằng cờ đặc biệt (**Tombstone / Deleted**) để không làm đứt chuỗi dò tìm của phần tử phía sau. |
| **Ưu & Nhược điểm** | Không nhạy cảm lắm với hệ số tải cao; tốn bộ nhớ cho con trỏ. | Tận dụng CPU Cache cực tốt; dễ gặp hiện tượng cụm (Primary Clustering) nếu hệ số tải $\alpha > 0.7$. |

---

## 3. Hệ số tải (Load Factor) & Rehashing

* **Hệ số tải:** $\alpha = \frac{n}{m}$ (tỷ lệ số phần tử $n$ trên tổng số bucket $m$).
* Khi $\alpha$ vượt ngưỡng (thường là `0.75` với Chaining hoặc `0.5–0.7` với Open Addressing), bảng băm cấp phát mảng mới kích thước khoảng $2m$ (thường chọn số nguyên tố) và băm lại toàn bộ phần tử (**Rehashing**). Chi phí khấu hao mỗi lần chèn vẫn là $O(1)$.

---

## 4. Custom Hash chống Anti-Hash Test trong C++

> [!warning] Bẫy bảo mật trên Codeforces / LeetCode
> `std::unordered_map` trong GCC dùng hàm băm đồng nhất cho số nguyên, dễ bị bộ test cố tình tạo xung đột đẩy độ phức tạp lên $O(n^2)$. Hãy gắn bộ băm ngẫu nhiên `splitmix64`:

```cpp
#include <chrono>
#include <unordered_map>
using namespace std;

struct CustomHash {
    static uint64_t splitmix64(uint64_t x) {
        x += 0x9e3779b97f4a7c15;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9;
        x = (x ^ (x >> 27)) * 0x94d049bb133111eb;
        return x ^ (x >> 31);
    }
    size_t operator()(uint64_t x) const {
        static const uint64_t FIXED_RANDOM =
            chrono::steady_clock::now().time_since_epoch().count();
        return splitmix64(x + FIXED_RANDOM);
    }
};

// Cách dùng: unordered_map<long long, int, CustomHash> safe_map;
```
