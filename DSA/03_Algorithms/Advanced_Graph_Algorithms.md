---
type: concept
module: "[[MOC_05_Graphs]]"
status: learning
time_avg: "O(V + E)"
time_worst: "O(V + E)"
space: "O(V + E)"
tags:
  - dsa/concept
  - tarjan
  - scc
  - bridges
  - bipartite
  - euler-path
---

# Đồ thị nâng cao: Tarjan SCC, Khớp & Cầu, Bipartite & Chu trình Euler

Trước: [[Shortest_Paths_and_MST]] | Quay lại: [[MOC_05_Graphs]]

> [!abstract] Định nghĩa cốt lõi
> Ngoài duyệt cơ bản và đường đi ngắn nhất, lý thuyết đồ thị đại học và thi đấu tập trung vào 4 bài toán cấu trúc trong thời gian tuyến tính **$O(V + E)$**: tìm **Thành phần liên thông mạnh (SCC)**, **Đỉnh khớp & Cạnh cầu (Articulation Points & Bridges)**, kiểm tra **Đồ thị hai phía (Bipartite)** và tìm **Đường đi/Chu trình Euler**.

---

## 1. Tarjan tìm SCC (Đồ thị có hướng) & Khớp/Cầu (Đồ thị vô hướng)

Dùng hai mảng `tin[u]` (thời điểm thăm DFS) và `low[u]` (thời điểm thăm nhỏ nhất của tổ tiên có thể vươn tới từ cây con gốc `u` qua tối đa một cạnh ngược):
* **Cạnh cầu (Bridge) trên đồ thị vô hướng:** Cạnh $(u, v)$ là cầu khi và chỉ khi `low[v] > tin[u]` (từ cây con $v$ không có đường vòng nào quay ngược lên $u$ hoặc tổ tiên của $u$).
* **Đỉnh khớp (Articulation Point):** Đỉnh $u$ (không phải gốc DFS) là khớp nếu tồn tại con $v$ sao cho `low[v] >= tin[u]`. Riêng gốc DFS là khớp khi và chỉ khi nó có $\ge 2$ con trực tiếp trên cây DFS.
* **SCC trên đồ thị có hướng:** Khi kết thúc duyệt $u$, nếu `low[u] == tin[u]`, toàn bộ các đỉnh nằm trên stack từ $u$ trở lên tạo thành một Thành phần liên thông mạnh.

```mermaid
flowchart LR
    subgraph SCC1["SCC #1 (low == tin tại A)"]
        A(("A")) --> B(("B"))
        B --> C(("C"))
        C -. "back-edge" .-> A
    end

    C == "Cạnh cầu (Bridge)" ==> D(("D"))

    subgraph SCC2["SCC #2 (low == tin tại D)"]
        D --> E(("E"))
        E -. "back-edge" .-> D
    end
```

```cpp
#include <vector>
#include <stack>
#include <algorithm>
using namespace std;

// 1. Thuật toán Tarjan tìm Thành phần liên thông mạnh (SCC) trong O(V + E)
struct TarjanSCC {
    int n, timer = 0, scc_count = 0;
    vector<vector<int>> adj;
    vector<int> tin, low, comp;
    vector<bool> in_stack;
    stack<int> st;

    TarjanSCC(int n) : n(n), adj(n + 1), tin(n + 1, -1), low(n + 1, -1), comp(n + 1, -1), in_stack(n + 1, false) {}

    void dfs(int u) {
        tin[u] = low[u] = timer++;
        st.push(u);
        in_stack[u] = true;
        for (int v : adj[u]) {
            if (tin[v] == -1) {
                dfs(v);
                low[u] = min(low[u], low[v]);
            } else if (in_stack[v]) {
                low[u] = min(low[u], tin[v]);
            }
        }
        if (low[u] == tin[u]) {
            scc_count++;
            while (true) {
                int v = st.top(); st.pop();
                in_stack[v] = false;
                comp[v] = scc_count;
                if (v == u) break;
            }
        }
    }
};

// 2. Kiểm tra Đồ thị hai phía (Bipartite Graph) bằng tô 2 màu BFS trong O(V + E)
bool isBipartite(int n, const vector<vector<int>>& adj) {
    vector<int> color(n + 1, -1);
    for (int start = 1; start <= n; start++) {
        if (color[start] != -1) continue;
        color[start] = 0;
        vector<int> q = {start};
        for (int i = 0; i < (int)q.size(); i++) {
            int u = q[i];
            for (int v : adj[u]) {
                if (color[v] == -1) {
                    color[v] = color[u] ^ 1;
                    q.push_back(v);
                } else if (color[v] == color[u]) {
                    return false; // Tồn tại chu trình độ dài lẻ!
                }
            }
        }
    }
    return true;
}
```

---

## 2. Điều kiện tồn tại Đường đi & Chu trình Euler (Thuật toán Hierholzer)

| Loại đồ thị | Chu trình Euler (đi qua mỗi **cạnh** đúng 1 lần, về đỉnh đầu) | Đường đi Euler (không cần về đỉnh đầu) |
| :--- | :--- | :--- |
| **Vô hướng** *(liên thông các đỉnh có cạnh)* | **Mọi đỉnh** đều có bậc chẵn | Có đúng **0 hoặc 2 đỉnh** bậc lẻ |
| **Có hướng** *(liên thông yếu)* | **Mọi đỉnh** có $\text{deg}^+(u) = \text{deg}^-(u)$ | Tối đa 1 đỉnh có $\text{deg}^+ - \text{deg}^- = 1$ (đầu), 1 đỉnh có $\text{deg}^- - \text{deg}^+ = 1$ (cuối), các đỉnh còn lại cân bằng |

> [!tip] Phân biệt Euler vs Hamilton
> * **Euler** (đi qua mọi **cạnh** 1 lần): Có điều kiện bậc chẵn/lẻ rõ ràng, giải được trong thời gian đa thức $O(V + E)$ bằng **thuật toán Hierholzer**.
> * **Hamilton** (đi qua mọi **đỉnh** 1 lần): Là bài toán **NP-Complete**, phải giải bằng Backtracking ($N \le 15$) hoặc Bitmask DP ($N \le 20$).
