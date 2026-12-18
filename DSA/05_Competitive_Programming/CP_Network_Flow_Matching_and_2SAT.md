---
type: concept
module: "[[MOC_08_Competitive_Programming]]"
status: learning
tags:
  - dsa/cp
  - max-flow
  - dinic
  - bipartite-matching
  - 2-sat
---

# Luồng cực đại, Ghép cặp hai phía & 2-SAT (Network Flow, Matching & 2-SAT)

Trước: [[CP_Advanced_Tree_Algorithms]] | Quay lại: [[MOC_08_Competitive_Programming]] | Tiếp theo: [[CP_Advanced_Data_Structures]]

> [!abstract] Tóm tắt cốt lõi
> Nhóm bài toán phân bổ tài nguyên, cắt đồ thị, ghép cặp và ràng buộc Boolean trong thi đấu đều quy về 3 công cụ cực mạnh: **Dinic Max Flow**, **Min-Cost Max-Flow (MCMF)** và **2-SAT** (dựa trên Tarjan SCC).

## 1. Bảng ánh xạ bài toán sang Luồng & 2-SAT

| Bài toán thực tế | Mô hình hóa | Thuật toán & Độ phức tạp |
| :--- | :--- | :--- |
| **Max Flow / Min Cut** | Định lý Max-Flow = Min-Cut (các đỉnh còn đi tới được từ $S$ trên đồ thị thặng dư thuộc phía $S$) | Dinic: $O(V^2 E)$ tổng quát; $O(E\sqrt{V})$ với cạnh đơn vị |
| **Ghép cặp cực đại (Bipartite Matching)** | Nối $S \to$ tập trái $\to$ tập phải $\to T$, mọi cạnh có capacity = 1 | Dinic / Hopcroft–Karp: $O(E\sqrt{V})$ |
| **Min Vertex Cover / Max Independent Set** (Đồ thị hai phía) | **Định lý König**: $\text{Min Vertex Cover} = \text{Max Matching}$, $\text{Max Independent Set} = V - \text{Max Matching}$ | Dinic: $O(E\sqrt{V})$ |
| **Min-Cost Max-Flow (MCMF)** | Mỗi cạnh có thêm `cost`, lặp tìm đường tăng ngắn nhất từ $S$ đến $T$ | SPFA / Dijkstra + Potential: $O(F \cdot E \log V)$ |
| **2-SAT** | Mệnh đề $(a \lor b) \iff (\neg a \to b) \land (\neg b \to a)$; vô nghiệm nếu $x$ và $\neg x$ cùng 1 SCC | Tarjan SCC: $O(V + E)$ |

## 2. C++17 Template chuẩn: Dinic Max Flow & 2-SAT

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
const ll INF = 4e18;

// 1. Dinic Max Flow (O(V^2 E), O(E sqrt(V)) on unit networks)
struct Dinic {
    struct Edge { int to, rev; ll cap; };
    int n;
    vector<vector<Edge>> adj;
    vector<int> lvl, ptr;
    Dinic(int n) : n(n), adj(n), lvl(n), ptr(n) {}

    void add_edge(int u, int v, ll cap) {
        adj[u].push_back({v, (int)adj[v].size(), cap});
        adj[v].push_back({u, (int)adj[u].size() - 1, 0});
    }

    bool bfs(int s, int t) {
        fill(lvl.begin(), lvl.end(), -1);
        queue<int> q; q.push(s); lvl[s] = 0;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (auto& e : adj[u])
                if (e.cap > 0 && lvl[e.to] == -1) {
                    lvl[e.to] = lvl[u] + 1;
                    q.push(e.to);
                }
        }
        return lvl[t] != -1;
    }

    ll dfs(int u, int t, ll pushed) {
        if (pushed == 0 || u == t) return pushed;
        for (int& cid = ptr[u]; cid < (int)adj[u].size(); ++cid) {
            auto& e = adj[u][cid];
            if (e.cap > 0 && lvl[e.to] == lvl[u] + 1) {
                ll tr = dfs(e.to, t, min(pushed, e.cap));
                if (tr > 0) {
                    e.cap -= tr;
                    adj[e.to][e.rev].cap += tr;
                    return tr;
                }
            }
        }
        return 0;
    }

    ll max_flow(int s, int t) {
        ll flow = 0;
        while (bfs(s, t)) {
            fill(ptr.begin(), ptr.end(), 0);
            while (ll pushed = dfs(s, t, INF)) flow += pushed;
        }
        return flow;
    }
};

// 2. 2-SAT using Tarjan SCC: node 2*i = true, 2*i+1 = false
struct TwoSAT {
    int n, timer = 0, scc_cnt = 0;
    vector<vector<int>> adj;
    vector<int> tin, low, comp, st;
    vector<bool> in_st, assignment;

    TwoSAT(int n) : n(n), adj(2 * n), tin(2 * n, 0), low(2 * n), comp(2 * n, -1), in_st(2 * n), assignment(n) {}

    // Add clause (u == val_u OR v == val_v)
    void add_or(int u, bool val_u, int v, bool val_v) {
        int a = 2 * u + (val_u ? 0 : 1);
        int b = 2 * v + (val_v ? 0 : 1);
        adj[a ^ 1].push_back(b);
        adj[b ^ 1].push_back(a);
    }

    void dfs(int u) {
        tin[u] = low[u] = ++timer;
        st.push_back(u); in_st[u] = true;
        for (int v : adj[u]) {
            if (!tin[v]) { dfs(v); low[u] = min(low[u], low[v]); }
            else if (in_st[v]) low[u] = min(low[u], tin[v]);
        }
        if (low[u] == tin[u]) {
            while (true) {
                int v = st.back(); st.pop_back(); in_st[v] = false;
                comp[v] = scc_cnt;
                if (v == u) break;
            }
            ++scc_cnt;
        }
    }

    bool solve() {
        for (int i = 0; i < 2 * n; ++i) if (!tin[i]) dfs(i);
        for (int i = 0; i < n; ++i) {
            if (comp[2 * i] == comp[2 * i + 1]) return false;
            // Tarjan assigns reverse topological order -> smaller comp is later in topo
            assignment[i] = comp[2 * i] < comp[2 * i + 1];
        }
        return true;
    }
};
```
