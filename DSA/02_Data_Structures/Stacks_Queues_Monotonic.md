---
type: concept
module: "[[MOC_02_Linear_Structures]]"
status: learning
time_avg: "O(1)"
time_worst: "O(1)"
space: "O(n)"
tags:
  - dsa/concept
  - stack
  - queue
  - monotonic-stack
---

# Stack, Queue, Deque & Cấu trúc đơn điệu (Monotonic)

Trước: [[Linked_Lists]] | Quay lại: [[MOC_02_Linear_Structures]]

> [!abstract] Định nghĩa cốt lõi
> - **Stack (Ngăn xếp — LIFO):** Vào sau ra trước (`push`, `pop`, `top` đều $O(1)$).
> - **Queue (Hàng đợi — FIFO):** Vào trước ra trước (`push`, `pop`, `front` đều $O(1)$).
> - **Monotonic Stack / Queue:** Duy trì các phần tử trong ngăn xếp hoặc hàng đợi hai đầu (Deque) luôn tăng hoặc giảm nghiêm ngặt, giúp giải các bài toán tìm cực trị lân cận trong $O(n)$.

---

## 1. Khi nào dùng cấu trúc nào?

| Cấu trúc | Quy tắc | Ứng dụng điển hình |
| :--- | :--- | :--- |
| **Stack** | LIFO | Kiểm tra ngoặc hợp lệ, tính biểu thức hậu tố, khử đệ quy DFS, lịch sử Undo |
| **Queue** | FIFO | Duyệt theo chiều rộng ([[Graph_Traversals_and_TopoSort]] BFS), lập lịch tác vụ |
| **Deque** | Thêm/xóa 2 đầu $O(1)$ | Sliding Window Maximum/Minimum, 0-1 BFS trên đồ thị |
| **Monotonic Stack** | Giữ thứ tự đơn điệu | Tìm phần tử lớn hơn/nhỏ hơn gần nhất bên trái/phải (**Next Greater Element**) |

---

## 2. Khuôn mẫu Monotonic Stack & Monotonic Queue ($O(n)$)

### A. Next Greater Element (Tìm phần tử lớn hơn đầu tiên bên phải)
Duyệt mảng từ trái sang phải, lưu **chỉ số (index)** vào stack giảm dần giá trị:
* Khi gặp `a[i] > a[st.top()]`, phần tử `a[i]` chính là đáp án của `st.top()`. Pop `st.top()` ra và lặp lại.
* Mỗi chỉ số được `push` đúng 1 lần và `pop` tối đa 1 lần $\implies$ Độ phức tạp tổng là **$O(n)$**.

```cpp
#include <vector>
#include <stack>
#include <deque>
using namespace std;

// 1. Tìm phần tử lớn hơn gần nhất bên phải cho mọi vị trí i trong O(n)
vector<int> nextGreaterElements(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    stack<int> st; // Lưu chỉ số sao cho a[st] giảm dần
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[i] > a[st.top()]) {
            ans[st.top()] = a[i];
            st.pop();
        }
        st.push(i);
    }
    return ans;
}

// 2. Sliding Window Maximum: Giá trị lớn nhất mọi cửa sổ độ dài k trong O(n)
vector<int> maxSlidingWindow(const vector<int>& a, int k) {
    deque<int> dq; // Lưu chỉ số sao cho a[dq] giảm dần từ front -> back
    vector<int> ans;
    for (int i = 0; i < (int)a.size(); i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front(); // Hết hạn khỏi cửa sổ
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back(); // Loại phần tử yếu hơn
        dq.push_back(i);
        if (i >= k - 1) ans.push_back(a[dq.front()]);
    }
    return ans;
}
```

```python
from collections import deque

def next_greater_elements(a: list[int]) -> list[int]:
    ans = [-1] * len(a)
    st = []
    for i, val in enumerate(a):
        while st and val > a[st[-1]]:
            ans[st.pop()] = val
        st.append(i)
    return ans

def max_sliding_window(a: list[int], k: int) -> list[int]:
    dq = deque()
    ans = []
    for i, val in enumerate(a):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and a[dq[-1]] <= val:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            ans.append(a[dq[0]])
    return ans
```
