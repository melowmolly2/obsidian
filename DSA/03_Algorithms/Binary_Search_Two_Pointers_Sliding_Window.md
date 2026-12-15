---
type: concept
module: "[[MOC_06_Algorithm_Paradigms]]"
status: learning
time_avg: "O(log n) / O(n)"
time_worst: "O(log n) / O(n)"
space: "O(1)"
tags:
  - dsa/concept
  - binary-search
  - two-pointers
  - sliding-window
---

# Binary Search, Two Pointers & Sliding Window

Trước: [[Sorting_Algorithms]] | Quay lại: [[MOC_06_Algorithm_Paradigms]] | Tiếp theo: [[Greedy_and_Divide_Conquer]]

> [!abstract] Định nghĩa cốt lõi
> Ba kỹ thuật tối ưu hàng đầu giúp hạ độ phức tạp từ vét cạn $O(n^2)$ xuống **$O(n \log n)$** hoặc **$O(n)$** bằng cách loại bỏ một nửa không gian tìm kiếm mỗi bước hoặc duy trì hai biên di chuyển đơn điệu.

---

## 1. Binary Search & Binary Search on Answer

* **Điều kiện áp dụng:** Không gian tìm kiếm có tính **đơn điệu** (`False, False, ..., False, True, True, ..., True`).
* **Dấu hiệu nhận diện *Binary Search on Answer*:** Đề bài hỏi *"Tìm giá trị nhỏ nhất của giá trị lớn nhất..."* hoặc *"Tìm tốc độ/sức chứa tối thiểu để hoàn thành trong $\le H$ giờ"*.

```cpp
// Khuôn mẫu chuẩn tìm giá trị x nhỏ nhất trong [lo, hi] thỏa mãn check(x) == true
long long binarySearchAnswer(long long lo, long long hi) {
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (check(mid)) {
            ans = mid;
            hi = mid - 1; // Thử tìm giá trị tốt hơn (nhỏ hơn)
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}
```

---

## 2. Two Pointers & Sliding Window

| Kỹ thuật | Khi nào dùng? | Cách vận hành |
| :--- | :--- | :--- |
| **Two Pointers (Đối đầu)** | Mảng **đã sắp xếp**, tìm cặp/bộ ba có tổng bằng $K$ (Two Sum II, 3Sum, Container With Most Water). | `l = 0, r = n - 1`: tổng nhỏ quá thì `l++`, lớn quá thì `r--`. |
| **Sliding Window (Co giãn)** | Mảng số **không âm** hoặc chuỗi, tìm **đoạn con liên tiếp** dài nhất/ngắn nhất thỏa mãn điều kiện. | Mở rộng biên phải `r`; khi vi phạm điều kiện thì thu hẹp biên trái `l` bằng vòng `while`. |

```cpp
// Khuôn mẫu Sliding Window tìm độ dài đoạn con dài nhất có tổng <= S (mảng số không âm)
int longestSubarrayAtMostS(const vector<int>& a, long long S) {
    int l = 0, best = 0;
    long long sum = 0;
    for (int r = 0; r < (int)a.size(); r++) {
        sum += a[r];
        while (sum > S) {
            sum -= a[l++];
        }
        best = max(best, r - l + 1);
    }
    return best;
}
```

> [!warning] Bẫy Sliding Window với số âm!
> Nếu mảng chứa **số âm**, tổng đoạn không còn đơn điệu khi mở rộng/thu hẹp cửa sổ $\implies$ Sliding Window sẽ **SAI**. Khi đó phải dùng **Prefix Sum + Hash Map** (tổng bằng $K$) hoặc **Prefix Sum + Monotonic Deque** (tổng $\ge K$ ngắn nhất).
