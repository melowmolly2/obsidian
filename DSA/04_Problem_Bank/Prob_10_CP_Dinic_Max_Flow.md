---
type: problem
source: CSES #1694
difficulty: Hard
pattern:
  - "[[CP_Network_Flow_Matching_and_2SAT]]"
status: need_review
next_review: 2026-12-25
tags:
  - dsa/problem
  - dsa/cp
  - max-flow
  - dinic
---

# CSES 1694 — Download Speed (Luồng cực đại Dinic)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_08_Competitive_Programming]]

* **Link đề bài:** https://cses.fi/problemset/task/1694
* **Ràng buộc:** $1 \le n \le 500$, $1 \le m \le 1000$, $1 \le c_i \le 10^9 \implies$ **Dinic** $O(V^2 E)$ chạy dưới 10ms (lưu ý tổng luồng có thể vượt `int` $\implies$ bắt buộc dùng `long long`).

## 1. Dấu hiệu nhận diện Pattern
* Tìm băng thông tối đa có thể truyền đồng thời từ đỉnh nguồn $1$ đến đỉnh đích $n$ trên đồ thị có hướng có giới hạn dung lượng cạnh (có thể có nhiều cạnh song song giữa 2 đỉnh).
* **Dinic** xây dựng đồ thị phân tầng (Level Graph) bằng BFS, sau đó đẩy luồng chặn (Blocking Flow) bằng DFS kèm con trỏ `ptr[u]` để không duyệt lại cạnh chết.

## 2. Code C++17 chuẩn thi đấu

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
const ll INF = 4e18;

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
        if (!pushed || u == t) return pushed;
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
        ll ans = 0;
        while (bfs(s, t)) {
            fill(ptr.begin(), ptr.end(), 0);
            while (ll p = dfs(s, t, INF)) ans += p;
        }
        return ans;
    }
};

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; cin >> n >> m;
    Dinic dinic(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v; ll c; cin >> u >> v >> c;
        dinic.add_edge(u, v, c);
    }
    cout << dinic.max_flow(1, n) << '\n';
}
```

* **Edge cases:** Cạnh song song (Dinic tự động xử lý được mà không cần gộp trước), đồ thị không liên thông từ $1$ đến $n$ (trả về `0`), tràn số `int` khi cộng luồng.
