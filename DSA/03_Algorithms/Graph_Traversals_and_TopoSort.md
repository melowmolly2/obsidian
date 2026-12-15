---
type: concept
module: "[[MOC_05_Graphs]]"
status: learning
time_avg: "O(V + E)"
time_worst: "O(V + E)"
space: "O(V + E)"
tags:
  - dsa/concept
  - graph
  - bfs
  - dfs
  - topological-sort
---

# Duyệt đồ thị (BFS / DFS), Topological Sort & SCC

Trước: [[Disjoint_Set_Union]] | Quay lại: [[MOC_05_Graphs]] | Tiếp theo: [[Shortest_Paths_and_MST]]

> [!abstract] Định nghĩa cốt lõi
> - **BFS (Breadth-First Search):** Loang theo từng lớp khoảng cách bằng Queue, đảm bảo tìm đường đi ngắn nhất (ít cạnh nhất) trên đồ thị **không trọng số** trong $O(V + E)$.
> - **DFS (Depth-First Search):** Đi sâu hết nhánh trước khi quay lui, dùng để kiểm tra liên thông, phát hiện chu trình, sắp xếp Topo và tìm thành phần liên thông mạnh (SCC).

---

## 1. So sánh BFS vs DFS

| Tiêu chí | BFS | DFS |
| :--- | :--- | :--- |
| **Cấu trúc dữ liệu** | Queue (FIFO) | Stack / Đệ quy hệ thống |
| **Đường đi ngắn nhất (unweighted)** | **Có** (tìm được ngay khi chạm đích) | **Không** |
| **Bộ nhớ xấu nhất** | $O(V)$ (khi đồ thị rộng, nhiều nút cùng tầng) | $O(V)$ (khi đồ thị là chuỗi dài sâu) |
| **Ứng dụng đặc trưng** | Shortest path không trọng số, Multi-source BFS | Phát hiện chu trình, Topo Sort, Tarjan / Kosaraju SCC |

---

## 2. Sắp xếp Topo (Topological Sort) — Thuật toán Kahn ($O(V + E)$)

Chỉ tồn tại trên **DAG (Directed Acyclic Graph — Đồ thị có hướng không chu trình)**:
1. Tính bán bậc vào `indegree[u]` của mọi đỉnh $u$.
2. Đưa tất cả đỉnh có `indegree[u] == 0` vào Queue.
3. Lặp: lấy đỉnh $u$ ra khỏi Queue, thêm vào kết quả `topo`, giảm `indegree[v]` của mọi đỉnh kề $v$; nếu `indegree[v] == 0` thì đẩy $v$ vào Queue.
4. Nếu `topo.size() < V` $\implies$ Đồ thị **chứa chu trình có hướng**!

---

## 3. Code mẫu chuẩn C++ (BFS, Phát hiện chu trình có hướng, Kahn's Topo Sort)

```cpp
#include <vector>
#include <queue>
using namespace std;

// 1. Kahn's Algorithm cho Topological Sort + Kiểm tra chu trình
vector<int> kahnTopoSort(int n, const vector<vector<int>>& adj) {
    vector<int> indeg(n + 1, 0), topo;
    for (int u = 1; u <= n; u++)
        for (int v : adj[u]) indeg[v]++;

    queue<int> q;
    for (int i = 1; i <= n; i++)
        if (indeg[i] == 0) q.push(i);

    while (!q.empty()) {
        int u = q.front(); q.pop();
        topo.push_back(u);
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }
    if ((int)topo.size() < n) return {}; // Có chu trình!
    return topo;
}

// 2. Phát hiện chu trình trên đồ thị có hướng bằng DFS 3 trạng thái (0: chưa thăm, 1: đang thăm, 2: đã xong)
bool hasDirectedCycle(int u, const vector<vector<int>>& adj, vector<int>& state) {
    state[u] = 1;
    for (int v : adj[u]) {
        if (state[v] == 1) return true; // Gặp tổ tiên trên stack đệ quy -> Chu trình!
        if (state[v] == 0 && hasDirectedCycle(v, adj, state)) return true;
    }
    state[u] = 2;
    return false;
}
```
