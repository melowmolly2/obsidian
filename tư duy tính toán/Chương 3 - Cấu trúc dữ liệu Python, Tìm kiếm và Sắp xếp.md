---
title: Chương 3 - Cấu trúc dữ liệu Python, Tìm kiếm và Sắp xếp
tags:
  - mon-hoc/tu-duy-tinh-toan
  - data-structures
  - searching-sorting
created: 2026-12-16
---

[[Chương 2 - Rẽ nhánh, Kiểm thử luồng điều khiển, Vòng lặp và Hàm|← Chương trước]] | [[MOC - Tư duy tính toán|MOC]]

# Chương 3 — Cấu trúc dữ liệu Python, Tìm kiếm & Sắp xếp

> [!abstract] Trọng tâm (Buổi 7–8 `UET.COM1050`)
> Sử dụng đúng và tối ưu 4 cấu trúc dữ liệu tích hợp trong Python (`list`, `tuple`, `dict`, `set`), tránh bẫy **Aliasing / Mutable**, và cài đặt chuẩn các thuật toán Tìm kiếm & Sắp xếp cơ bản.

---

## 1. Bốn cấu trúc dữ liệu cốt lõi trong Python

| Kiểu | Ký hiệu | Có thứ tự? | Thay đổi được (Mutable)? | Trùng lặp? | Tra cứu `x in c` |
|---|---|---|---|---|---|
| `list` | `[1, 2, 2]` | Có (index `0..n-1`) | **Có** | Có | $O(N)$ |
| `tuple` | `(1, 2, 2)` | Có | **Không (Immutable)** | Có | $O(N)$ |
| `dict` | `{'a': 1}` | Giữ thứ tự chèn | **Có** (Key phải bất biến) | Key **duy nhất** | **$O(1)$ trung bình** |
| `set` | `{1, 2}` | Không | **Có** | **Không** | **$O(1)$ trung bình** |

### 1.1. List Slicing, List Comprehension & Bẫy Aliasing
- **Slicing `a[start:stop:step]`:** `a[::-1]` đảo list; `b = a[:]` tạo **bản sao nông (shallow copy)**.
- **List Comprehension:** `[x * x for x in range(n) if x % 2 == 0]` ngắn gọn và nhanh hơn `append` trong vòng lặp.

> [!danger] Hai bẫy bộ nhớ chết người với `list`
> 1. **Aliasing:** Viết `b = a` **không** copy list mà làm `b` và `a` trỏ chung 1 vùng nhớ! Sửa `b[0] = 99` làm `a[0]` đổi theo. Dùng `b = a.copy()` hoặc `a[:]` để copy.
> 2. **Ma trận `[[0] * m] * n`:** Tạo $n$ tham chiếu trỏ chung **cùng 1 hàng**! Phải viết: `grid = [[0] * m for _ in range(n)]`.
> 3. **Tham số mặc định là đối tượng mutable:** Không viết `def add(item, bag=[]):` (vì `bag` được dùng chung giữa mọi lần gọi hàm!). Viết `bag=None` rồi khởi tạo `if bag is None: bag = []`.

### 1.2. Dictionary & Pattern đếm tần suất
```python
freq = {}
for word in words:
    freq[word] = freq.get(word, 0) + 1
```
- Trong bài `W8A5` (`ShoppingCart`), mỗi sản phẩm được biểu diễn bằng một dictionary `{"name": name, "price": price}` chứa trong một `list`.

---

## 2. Tìm kiếm (Searching)

### 2.1. Tìm kiếm tuần tự (Linear Search) — $O(N)$
- Duyệt từng phần tử từ đầu đến cuối; dùng được trên mọi danh sách chưa sắp xếp.

### 2.2. Tìm kiếm nhị phân (Binary Search) — $O(\log N)$
- **Điều kiện tiên quyết:** danh sách **đã được sắp xếp tăng/giảm dần**.
```python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
```

---

## 3. Sắp xếp (Sorting)

| Thuật toán | Ý tưởng | Độ phức tạp xấu nhất | Ổn định (Stable)? |
|---|---|---|---|
| **Bubble Sort** | So sánh cặp kề nhau, đưa phần tử lớn nhất về cuối mỗi lượt | $O(N^2)$ (có cờ dừng: $O(N)$ khi đã xếp) | Có |
| **Selection Sort** | Mỗi bước tìm `min` của phần còn lại đưa về đầu | $O(N^2)$ | Không |
| **Insertion Sort** | Chèn phần tử tiếp theo vào đúng vị trí trong đoạn đã sắp | $O(N^2)$ ($O(N)$ khi gần như đã xếp) | Có |
| **Merge Sort** | Chia đôi mảng đệ quy rồi trộn (merge) 2 nửa đã sắp | **$O(N \log N)$** | Có |

- **Sắp xếp có sẵn trong Python (Timsort $O(N \log N)$):**
  - `arr.sort()` sửa trực tiếp `arr` (trả về `None`); `sorted(arr)` trả về list mới.
  - Sắp xếp đa tiêu chí bằng `key`:
    ```python
    # Sắp xếp giảm dần theo điểm avg, bằng điểm xếp tăng dần theo tên
    students.sort(key=lambda s: (-s["avg"], s["name"]))
    ```

---

[[Chương 4 - Lập trình hướng đối tượng (OOP) trong Python|Tiếp theo: Chương 4 - Lập trình hướng đối tượng (OOP) trong Python →]]
