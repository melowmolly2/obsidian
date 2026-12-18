---
type: problem
source: CSES #2134
difficulty: Hard
pattern:
  - "[[CP_Advanced_Tree_Algorithms]]"
status: need_review
next_review: 2026-12-25
tags:
  - dsa/problem
  - dsa/cp
  - hld
  - segment-tree
---

# CSES 2134 — Path Queries II (HLD: Cập nhật điểm & Max trên đường đi)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_08_Competitive_Programming]]

* **Link đề bài:** https://cses.fi/problemset/task/2134
* **Ràng buộc:** $1 \le n, q \le 2 \cdot 10^5$, $1 \le v_i \le 10^9 \implies$ Cần $O(q \log^2 n)$ với hằng số nhỏ (dùng Iterative Segment Tree).

## 1. Dấu hiệu nhận diện Pattern
* Đề bài cho một **cây** và yêu cầu 2 thao tác: cập nhật giá trị tại 1 đỉnh (`1 s x`) và tìm **giá trị lớn nhất trên đường đi từ $a$ đến $b$** (`2 a b`).
* Vì phép `max` không có nghịch đảo (không thể lấy tổng từ gốc rồi trừ LCA như phép cộng), cần **Heavy-Light Decomposition (HLD)** để phân rã đường đi thành tối đa $O(\log n)$ đoạn liên tiếp trên mảng, rồi dùng **Segment Tree** truy vấn từng đoạn.

## 2. Code C++17 chuẩn thi đấu (HLD + Iterative Segment Tree)

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 200005;
vector<int> adj[MAXN];
int val[MAXN], sz[MAXN], parent_node[MAXN], dep[MAXN], heavy[MAXN];
int head[MAXN], pos[MAXN], cur_pos = 0, n, q;
int seg[2 * MAXN];

void seg_update(int p, int v) {
    for (seg[p += n] = v; p > 1; p >>= 1) seg[p >> 1] = max(seg[p], seg[p ^ 1]);
}
int seg_query(int l, int r) { // [l, r] inclusive, 0-indexed
    int res = 0;
    for (l += n, r += n + 1; l < r; l >>= 1, r >>= 1) {
        if (l & 1) res = max(res, seg[l++]);
        if (r & 1) res = max(res, seg[--r]);
    }
    return res;
}

int dfs_sz(int u, int p) {
    sz[u] = 1; parent_node[u] = p; heavy[u] = -1;
    int best = 0;
    for (int v : adj[u]) if (v != p) {
        dep[v] = dep[u] + 1;
        int c = dfs_sz(v, u);
        sz[u] += c;
        if (c > best) { best = c; heavy[u] = v; }
    }
    return sz[u];
}

void dfs_hld(int u, int h) {
    head[u] = h; pos[u] = cur_pos++;
    if (heavy[u] != -1) dfs_hld(heavy[u], h);
    for (int v : adj[u]) if (v != parent_node[u] && v != heavy[u])
        dfs_hld(v, v);
}

int query_path(int a, int b) {
    int ans = 0;
    while (head[a] != head[b]) {
        if (dep[head[a]] < dep[head[b]]) swap(a, b);
        ans = max(ans, seg_query(pos[head[a]], pos[a]));
        a = parent_node[head[a]];
    }
    if (dep[a] > dep[b]) swap(a, b);
    ans = max(ans, seg_query(pos[a], pos[b]));
    return ans;
}

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n >> q;
    for (int i = 1; i <= n; ++i) cin >> val[i];
    for (int i = 1; i < n; ++i) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs_sz(1, 0);
    dfs_hld(1, 1);
    for (int i = 1; i <= n; ++i) seg_update(pos[i], val[i]);
    while (q--) {
        int t, a, b; cin >> t >> a >> b;
        if (t == 1) seg_update(pos[a], b);
        else cout << query_path(a, b) << ' ';
    }
}
```

* **Lưu ý thi đấu:** CSES 2134 có Time Limit chặt — dùng **Iterative Segment Tree** (không đệ quy) giúp chạy nhanh gấp 3–4 lần so với Segment Tree đệ quy.
