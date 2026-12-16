---
type: problem
source: LeetCode #84
difficulty: Hard
pattern:
  - "[[Stacks_Queues_Monotonic]]"
  - "[[Arrays_and_Strings]]"
status: need_review
next_review: 2026-12-19
tags:
  - dsa/problem
  - monotonic-stack
  - array
---

# LeetCode 84 — Largest Rectangle in Histogram (Hình chữ nhật lớn nhất)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_02_Linear_Structures]]

* **Link đề bài:** https://leetcode.com/problems/largest-rectangle-in-histogram/
* **Ràng buộc (Constraints):** $1 \le n \le 10^5$, $0 \le \text{heights}[i] \le 10^4 \implies$ Cần thuật toán $O(n)$.

---

## 1. Dấu hiệu nhận diện Pattern
* Tại mỗi cột $i$ có chiều cao $h_i$, hình chữ nhật tối đa nhận $h_i$ làm chiều cao sẽ mở rộng sang trái tới vị trí `left[i]` (cột gần nhất bên trái có chiều cao $< h_i$) và sang phải tới `right[i]` (cột gần nhất bên phải có chiều cao $< h_i$).
* Bài toán tìm **phần tử nhỏ hơn gần nhất bên trái và bên phải** cho mọi vị trí trong $O(n)$ chính là dấu hiệu kinh điển của **Monotonic Stack (Ngăn xếp đơn điệu tăng)**.

---

## 2. Tiến trình tối ưu tư duy
1. **Brute Force ($O(n^2)$):** Với mỗi cột $i$, dùng hai vòng lặp quét sang trái và phải đến khi gặp cột thấp hơn $\implies$ TLE với $n = 10^5$.
2. **Optimal Approach ($O(n)$ thời gian, $O(n)$ không gian — Một lượt duyệt):**
   * Duy trì stack lưu các chỉ số cột sao cho chiều cao `heights[st]` **tăng dần không nghiêm ngặt**.
   * Thêm một cột lính canh chiều cao `0` vào cuối mảng để ép toàn bộ các cột còn lại trong stack phải bật ra ở bước cuối cùng.
   * Khi gặp cột $i$ có `heights[i] < heights[st.top()]`, cột `mid = st.top()` bị chặn phải tại $i$ và bị chặn trái tại phần tử ngay dưới nó trong stack (`st.top()` sau khi pop, hoặc `-1` nếu stack rỗng) $\implies \text{width} = i - \text{left} - 1$.

---

## 3. Code hoàn chỉnh & Edge Cases

```cpp
#include <vector>
#include <stack>
#include <algorithm>
using namespace std;

int largestRectangleArea(vector<int>& heights) {
    heights.push_back(0); // Lính canh ép pop hết stack ở cuối
    stack<int> st;
    int maxArea = 0;

    for (int i = 0; i < (int)heights.size(); i++) {
        while (!st.empty() && heights[i] < heights[st.top()]) {
            int h = heights[st.top()];
            st.pop();
            int left = st.empty() ? -1 : st.top();
            int width = i - left - 1;
            maxArea = max(maxArea, h * width);
        }
        st.push(i);
    }
    heights.pop_back(); // Khôi phục mảng đầu vào
    return maxArea;
}
```

```python
def largest_rectangle_area(heights: list[int]) -> int:
    arr = heights + [0]
    st = []
    max_area = 0
    for i, cur_h in enumerate(arr):
        while st and cur_h < arr[st[-1]]:
            h = arr[st.pop()]
            left = st[-1] if st else -1
            width = i - left - 1
            max_area = max(max_area, h * width)
        st.append(i)
    return max_area
```

* **Edge cases cần kiểm tra:** Mảng chỉ có 1 cột `[5]`, mảng toàn chiều cao `0` `[0, 0]`, mảng tăng dần hoàn toàn `[1, 2, 3, 4]` (kiểm tra tác dụng của lính canh `0`).
