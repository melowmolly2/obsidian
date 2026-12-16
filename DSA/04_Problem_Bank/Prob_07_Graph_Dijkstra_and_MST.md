---
type: problem
source: CSES #1671 / CSES #1675
difficulty: Medium
pattern:
  - "[[Shortest_Paths_and_MST]]"
  - "[[Disjoint_Set_Union]]"
status: need_review
next_review: 2026-12-25
tags:
  - dsa/problem
  - graph
  - dijkstra
  - mst
  - dsu
---

# CSES 1671 & 1675 — Shortest Routes I (Dijkstra) & Road Reparation (Kruskal MST + DSU)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_05_Graphs]]

* **Link đề bài:** https://cses.fi/problemset/task/1671 | https://cses.fi/problemset/task/1675
* **Ràng buộc (Constraints):** $1 \le n \le 10^5$, $1 \le m \le 2 \cdot 10^5$, trọng số $1 \le c \le 10^9 \implies$ Tổng chi phí lên tới $2 \cdot 10^{14}$ (bắt buộc dùng `long long`), độ phức tạp $O((n + m) \log n)$.

---

## 1. Dấu hiệu nhận diện Pattern
* **Bài 1 (Shortest Routes I):** Đồ thị có hướng, trọng số **dương** ($c \ge 1$), tìm đường đi ngắn nhất từ đỉnh nguồn `1` tới mọi đỉnh còn lại $\implies$ **Dijkstra với Min-Heap**.
* **Bài 2 (Road Reparation):** Đồ thị vô hướng có trọng số, tìm tập cạnh có tổng chi phí nhỏ nhất để kết nối toàn bộ $n$ thành phố (hoặc báo `IMPOSSIBLE` nếu đồ thị không liên thông) $\implies$ **Cây khung nhỏ nhất (MST) bằng Kruskal + DSU**.

---

## 2. Tiến trình tối ưu tư duy
1. **Brute Force ($O(V^2)$ với Dijkstra mảng / $O(E \cdot V)$ với Kruskal không DSU):** TLE với $n = 10^5$.
2. **Optimal Approach ($O(E \log V)$):**
   * **Dijkstra:** Dùng `priority_queue` lưu cặp `{dist[u], u}`. Khi lấy `{d, u}` ra, kiểm tra `if (d > dist[u]) continue;` để bỏ qua các bản ghi lỗi thời (lazy deletion).
   * **Kruskal + DSU:** Sắp xếp $m$ cạnh tăng dần theo trọng số $w$. Duyệt từng cạnh $(u, v, w)$, gọi `dsu.unite(u, v)`; nếu hợp nhất thành công thì cộng $w$ vào tổng chi phí và giảm số thành phần liên thông `components--`. Cuối cùng nếu `components > 1` $\implies$ đồ thị không liên thông (`IMPOSSIBLE`).

---

## 3. Code hoàn chỉnh & Edge Cases

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <algorithm>
#include <numeric>
using namespace std;

const long long INF = 1e18;

// 1. CSES 1671: Dijkstra từ đỉnh 1
vector<long long> shortestRoutes(int n, const vector<vector<pair<int, long long>>>& adj) {
    vector<long long> dist(n + 1, INF);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    dist[1] = 0;
    pq.push({0, 1});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}

// 2. CSES 1675: Kruskal MST + DSU
struct Edge {
    int u, v;
    long long w;
    bool operator<(const Edge& other) const { return w < other.w; }
};

struct DSU {
    vector<int> p, sz;
    int comp;
    DSU(int n) : p(n + 1), sz(n + 1, 1), comp(n) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return x == p[x] ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a; sz[a] += sz[b]; comp--;
        return true;
    }
};

long long minimumSpanningTree(int n, vector<Edge>& edges) {
    sort(edges.begin(), edges.end());
    DSU dsu(n);
    long long totalCost = 0;
    for (const auto& e : edges) {
        if (dsu.unite(e.u, e.v)) totalCost += e.w;
    }
    return dsu.comp == 1 ? totalCost : -1; // -1 tương ứng IMPOSSIBLE
}
```

```python
import heapq

def shortest_routes(n: int, adj: list[list[tuple[int, int]]]) -> list[int]:
    INF = 10**18
    dist = [INF] * (n + 1)
    dist[1] = 0
    pq = [(0, 1)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist
```

* **Edge cases cần kiểm tra:** Đa cạnh (nhiều đường nối cùng 2 đỉnh với chi phí khác nhau — Dijkstra & Kruskal đều tự xử lý đúng), đồ thị không liên thông (CSES 1675 phải in `IMPOSSIBLE`), và tràn số `int` vì tổng đường đi/MST lên tới $10^{14}$.
