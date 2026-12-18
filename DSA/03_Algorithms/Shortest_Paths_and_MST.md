---
type: concept
module: "[[MOC_05_Graphs]]"
status: learning
time_avg: "O((V + E) log V)"
time_worst: "O(V^3)"
space: "O(V + E)"
tags:
  - dsa/concept
  - shortest-path
  - dijkstra
  - mst
---

# Đường đi ngắn nhất (Shortest Paths) & Cây khung nhỏ nhất (MST)

Trước: [[Graph_Traversals_and_TopoSort]] | Quay lại: [[MOC_05_Graphs]]

> [!abstract] Định nghĩa cốt lõi
> - **Shortest Path:** Tìm đường đi có tổng trọng số cạnh nhỏ nhất từ một nguồn (Single-Source) hoặc giữa mọi cặp đỉnh (All-Pairs).
> - **Minimum Spanning Tree (MST):** Tập con gồm $V - 1$ cạnh kết nối toàn bộ $V$ đỉnh của đồ thị vô hướng liên thông sao cho tổng trọng số nhỏ nhất.

---

## 1. Bảng chọn thuật toán Đường đi ngắn nhất

```mermaid
flowchart TD
    Q1{"Tìm giữa mọi cặp đỉnh?"} -->|Có, V nhỏ <= 400| FW["Floyd-Warshall O(V^3)"]
    Q1 -->|Không, từ 1 nguồn| Q2{"Trọng số cạnh thế nào?"}
    Q2 -->|"Không trọng số (w = 1)"| BFS["BFS O(V + E)"]
    Q2 -->|"Chỉ gồm 0 và 1"| BFS01["0-1 BFS với Deque O(V + E)"]
    Q2 -->|"Không âm (w >= 0)"| DIJ["Dijkstra + Min-Heap O((V+E) log V)"]
    Q2 -->|"Có trọng số âm (w < 0)"| BF["Bellman-Ford O(V * E)<br/>(Phát hiện chu trình âm)"]
```

| Thuật toán | Bài toán | Trọng số âm? | Độ phức tạp | Ghi chú |
| :--- | :--- | :---: | :---: | :--- |
| **BFS** | Single-Source | Không (tất cả = 1) | $O(V + E)$ | Dùng Queue thường |
| **0-1 BFS** | Single-Source | Không (chỉ `0` và `1`) | $O(V + E)$ | Cạnh `0` đẩy `push_front`, cạnh `1` đẩy `push_back` vào Deque |
| **Dijkstra** | Single-Source | **KHÔNG** | $O((V + E) \log V)$ | Dùng Min-Heap `priority_queue` |
| **Bellman-Ford** | Single-Source | **CÓ** | $O(V \cdot E)$ | Chạy $V - 1$ lượt relax; lượt thứ $V$ còn giảm $\implies$ chu trình âm |
| **Floyd-Warshall** | All-Pairs | **CÓ** *(không chu trình âm)* | $O(V^3)$ | Quy hoạch động với đỉnh trung gian $k$ đặt ở vòng lặp ngoài cùng |

---

## 2. Cây khung nhỏ nhất (MST): Kruskal vs Prim

* **Kruskal ($O(E \log E)$):** Sắp xếp toàn bộ cạnh tăng dần theo trọng số; duyệt từng cạnh $(u, v, w)$, nếu `dsu.unite(u, v)` thành công thì cộng $w$ vào kết quả. Tốt nhất cho **đồ thị thưa**.
* **Prim ($O((V + E) \log V)$):** Xuất phát từ 1 đỉnh, mỗi bước dùng Min-Heap chọn cạnh nhỏ nhất nối đỉnh đã thăm với đỉnh chưa thăm. Tốt nhất cho **đồ thị dày**.

---

## 3. Code mẫu chuẩn C++ (Dijkstra & Kruskal)

```cpp
#include <vector>
#include <queue>
#include <algorithm>
using namespace std;

const long long INF = 1e18;

// 1. Dijkstra từ đỉnh nguồn s
vector<long long> dijkstra(int n, int s, const vector<vector<pair<int, int>>>& adj) {
    vector<long long> dist(n + 1, INF);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
    dist[s] = 0;
    pq.push({0, s});

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue; // Bỏ qua bản ghi cũ lỗi thời
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}

// 2. Floyd-Warshall (V <= 500)
void floydWarshall(int n, vector<vector<long long>>& dist) {
    for (int k = 1; k <= n; k++)
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= n; j++)
                if (dist[i][k] < INF && dist[k][j] < INF)
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
}
```
