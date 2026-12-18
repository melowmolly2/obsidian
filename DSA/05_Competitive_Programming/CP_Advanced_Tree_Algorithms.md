---
type: concept
module: "[[MOC_08_Competitive_Programming]]"
status: learning
tags:
  - dsa/cp
  - trees
  - lca
  - hld
  - euler-tour
  - centroid
---

# Thuật toán Cây nâng cao (Euler Tour, LCA, HLD, Centroid & DSU on Tree)

Trước: [[CP_Number_Theory_and_Combinatorics]] | Quay lại: [[MOC_08_Competitive_Programming]] | Tiếp theo: [[CP_Network_Flow_Matching_and_2SAT]]

> [!abstract] Tóm tắt cốt lõi
> Trong Competitive Programming, gần như mọi truy vấn khó trên cây đều quy về 5 kỹ thuật kinh điển: **Euler Tour** (biến cây con thành đoạn liên tiếp), **Binary Lifting LCA**, **Heavy-Light Decomposition (HLD)** cho truy vấn đường đi, **DSU on Tree** cho truy vấn thống kê cây con offline và **Centroid Decomposition** cho bài toán khoảng cách cặp đỉnh.

```mermaid
flowchart TD
    Q{"Loại truy vấn trên Cây?"} -->|"Truy vấn / Cập nhật Cây con (Subtree)"| ET["Euler Tour + BIT / Segment Tree<br/>O(log N) mỗi truy vấn"]
    Q -->|"Tìm Tổ tiên chung gần nhất / Khoảng cách 2 đỉnh"| LCA["Binary Lifting LCA<br/>O(N log N) build, O(log N) query"]
    Q -->|"Truy vấn / Cập nhật trên Đường đi (Path u -> v)"| HLD["Heavy-Light Decomposition (HLD)<br/>O(log^2 N) mỗi truy vấn"]
    Q -->|"Đếm màu / Tần suất trong Cây con (Offline)"| DSU["DSU on Tree (Small-to-Large)<br/>O(N log N) tổng"]
    Q -->|"Đếm cặp đỉnh có khoảng cách k / Cập nhật điểm gần nhất"| CD["Centroid Decomposition<br/>Chiều cao cây trọng tâm <= log N"]
```

## 1. Bảng so sánh 5 kỹ thuật cây CP

| Kỹ thuật | Ý tưởng chính | Độ phức tạp |
| :--- | :--- | :--- |
| **Euler Tour** | Gán `tin[u], tout[u]` theo DFS $\implies$ cây con $u$ là đoạn `[tin[u], tout[u]]` | $O(N)$ build, $O(\log N)$ query |
| **Binary Lifting LCA** | Lưu tổ tiên thứ $2^k$ của $u$ trong `up[k][u]` | $O(N \log N)$ build, $O(\log N)$ query |
| **HLD** | Chọn con có kích thước lớn nhất làm *Heavy Child* $\implies$ mọi đường đi qua $\le \log_2 N$ chuỗi nặng | $O(\log^2 N)$ / query |
| **DSU on Tree (Sack)** | Luôn gộp tập nhỏ vào tập lớn (`swap` nếu `a.size() < b.size()`) | $O(N \log N)$ hoặc $O(N \log^2 N)$ |
| **Centroid Decomposition** | Liên tục cắt bỏ trọng tâm (đỉnh mà mọi nhánh con $\le N/2$) | $O(N \log N)$ |

## 2. C++17 Template chuẩn: Euler Tour + Binary Lifting LCA + HLD

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 200005, LOG = 18;
vector<int> adj[MAXN];
int up[LOG][MAXN], depth_arr[MAXN], tin[MAXN], tout[MAXN], timer = 0;

// 1. Euler Tour + Binary Lifting LCA
void dfs_lca(int u, int p) {
    tin[u] = ++timer;
    up[0][u] = p;
    for (int k = 1; k < LOG; ++k) up[k][u] = up[k - 1][up[k - 1][u]];
    for (int v : adj[u]) if (v != p) {
        depth_arr[v] = depth_arr[u] + 1;
        dfs_lca(v, u);
    }
    tout[u] = timer;
}

bool is_ancestor(int u, int v) { return tin[u] <= tin[v] && tout[v] <= tout[u]; }

int lca(int u, int v) {
    if (is_ancestor(u, v)) return u;
    if (is_ancestor(v, u)) return v;
    for (int k = LOG - 1; k >= 0; --k)
        if (!is_ancestor(up[k][u], v)) u = up[k][u];
    return up[0][u];
}

// 2. Heavy-Light Decomposition (HLD) Skeleton
int sz[MAXN], heavy[MAXN], parent_hld[MAXN], head[MAXN], pos[MAXN], cur_pos = 0;

int dfs_sz(int u, int p) {
    sz[u] = 1; parent_hld[u] = p; heavy[u] = -1;
    int max_c = 0;
    for (int v : adj[u]) if (v != p) {
        depth_arr[v] = depth_arr[u] + 1;
        int c = dfs_sz(v, u);
        sz[u] += c;
        if (c > max_c) { max_c = c; heavy[u] = v; }
    }
    return sz[u];
}

void dfs_hld(int u, int h) {
    head[u] = h; pos[u] = ++cur_pos;
    if (heavy[u] != -1) dfs_hld(heavy[u], h);
    for (int v : adj[u]) if (v != parent_hld[u] && v != heavy[u])
        dfs_hld(v, v);
}

// Query path (u, v) using any Segment Tree query_seg(l, r)
int query_path(int u, int v, auto&& query_seg) {
    int ans = 0;
    while (head[u] != head[v]) {
        if (depth_arr[head[u]] < depth_arr[head[v]]) swap(u, v);
        ans = max(ans, query_seg(pos[head[u]], pos[u]));
        u = parent_hld[head[u]];
    }
    if (depth_arr[u] > depth_arr[v]) swap(u, v);
    ans = max(ans, query_seg(pos[u], pos[v]));
    return ans;
}
```
