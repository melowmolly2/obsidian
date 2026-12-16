---
type: problem
source: LeetCode #207 / CSES #1679
difficulty: Medium
pattern:
  - "[[Graph_Traversals_and_TopoSort]]"
status: need_review
next_review: 2026-12-21
tags:
  - dsa/problem
  - graph
  - topological-sort
  - kahn
---

# LeetCode 207 / CSES 1679 — Course Schedule (Sắp xếp Topo & Kiểm tra chu trình)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_05_Graphs]]

* **Link đề bài:** https://leetcode.com/problems/course-schedule/ | https://cses.fi/problemset/task/1679
* **Ràng buộc (Constraints):** $1 \le n \le 10^5$, $0 \le m \le 2 \cdot 10^5 \implies$ Cần thuật toán $O(V + E)$.

---

## 1. Dấu hiệu nhận diện Pattern
* Đề bài cho các cặp điều kiện tiên quyết *"phải học môn $a$ trước khi học môn $b$"* ($a \to b$) và yêu cầu tìm một thứ tự hoàn thành tất cả các môn (hoặc báo `IMPOSSIBLE` nếu mâu thuẫn).
* Đây chính là bài toán **Topological Sort trên đồ thị có hướng**: thứ tự hợp lệ tồn tại khi và chỉ khi đồ thị là **DAG (không có chu trình có hướng)**.

---

## 2. Tiến trình tối ưu tư duy
1. **Brute Force ($O(V^2)$):** Mỗi bước quét toàn bộ $V$ đỉnh để tìm đỉnh có bậc vào bằng 0 rồi xóa dần $\implies$ TLE với $V = 10^5$.
2. **Optimal Approach ($O(V + E)$ thời gian, $O(V + E)$ không gian — Thuật toán Kahn):**
   * Xây dựng danh sách kề `adj[a].push_back(b)` và đếm bán bậc vào `indeg[b]++`.
   * Đẩy toàn bộ các môn không có điều kiện tiên quyết (`indeg[i] == 0`) vào `queue`.
   * Lần lượt lấy đỉnh `u` ra, ghi vào danh sách kết quả `order`, và giảm `indeg[v]` của các môn phụ thuộc `v`. Khi `indeg[v] == 0`, đẩy `v` vào `queue`.
   * Nếu `order.size() < n` $\implies$ tồn tại chu trình phụ thuộc vòng tròn (`IMPOSSIBLE`).

---

## 3. Code hoàn chỉnh & Edge Cases

```cpp
#include <iostream>
#include <vector>
#include <queue>
using namespace std;

vector<int> findCourseOrder(int n, const vector<pair<int, int>>& prerequisites) {
    vector<vector<int>> adj(n + 1);
    vector<int> indeg(n + 1, 0);

    for (auto [a, b] : prerequisites) { // Học a trước b (a -> b)
        adj[a].push_back(b);
        indeg[b]++;
    }

    queue<int> q;
    for (int i = 1; i <= n; i++) {
        if (indeg[i] == 0) q.push(i);
    }

    vector<int> order;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }

    if ((int)order.size() < n) return {}; // Có chu trình
    return order;
}
```

```python
from collections import deque

def find_course_order(n: int, prerequisites: list[tuple[int, int]]) -> list[int]:
    adj = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)

    for a, b in prerequisites:
        adj[a].append(b)
        indeg[b] += 1

    q = deque([i for i in range(1, n + 1) if indeg[i] == 0])
    order = []

    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)

    return order if len(order) == n else []
```

* **Edge cases cần kiểm tra:** Đồ thị không có cạnh nào ($m = 0 \implies$ in ra `1 2 ... n`), đồ thị gồm nhiều thành phần liên thông rời rạc, và chu trình tự thân ($a \to a$).
