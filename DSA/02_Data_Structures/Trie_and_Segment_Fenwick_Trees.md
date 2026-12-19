---
type: concept
module: "[[MOC_04_Trees_Heaps]]"
status: learning
time_avg: "O(L) Trie / O(log n) SegTree / O(1) SparseTable"
time_worst: "O(L) / O(log n) / O(1)"
space: "O(n) - O(n log n)"
tags:
  - dsa/concept
  - trie
  - segment-tree
  - lazy-propagation
  - fenwick-tree
  - sparse-table
---

# Trie, Segment Tree (Lazy), Fenwick Tree & Sparse Table

Trước: [[Heaps_and_Priority_Queues]] | Quay lại: [[MOC_04_Trees_Heaps]]

> [!abstract] Định nghĩa cốt lõi
> - **Trie (Cây tiền tố):** Lưu trữ tập chuỗi theo từng ký tự, tìm kiếm và đếm tiền tố trong $O(L)$.
> - **Fenwick Tree (BIT) & Segment Tree (+ Lazy Propagation):** Hỗ trợ cập nhật điểm/đoạn và truy vấn trên đoạn $[L, R]$ động trong **$O(\log n)$**.
> - **Sparse Table:** Tiền xử lý $O(n \log n)$ để trả lời truy vấn Min/Max/GCD trên mảng **tĩnh** trong thời gian hằng số **$O(1)$**.

---

## 1. So sánh 4 cấu trúc truy vấn đoạn

![[viz_dsa_segment_tree.png]]
*Minh họa Cây phân đoạn (Segment Tree) thực hiện truy vấn tổng đoạn $[2..5]$ trong $O(\log N)$ bằng cách chỉ lấy các nút khớp hoàn toàn.*

| Tiêu chí | Fenwick Tree (BIT) | Segment Tree + Lazy | Sparse Table (RMQ) |
| :--- | :--- | :--- | :--- |
| **Cập nhật mảng** | Cập nhật điểm $O(\log n)$ | Cập nhật điểm & đoạn $[L, R]$ trong $O(\log n)$ | **Không hỗ trợ** (mảng tĩnh) |
| **Truy vấn đoạn $[L, R]$** | $O(\log n)$ (Tổng, XOR) | $O(\log n)$ (Mọi phép kết hợp) | **$O(1)$** (Min, Max, GCD, AND, OR) |
| **Bộ nhớ** | $O(n)$ | $O(4n)$ | $O(n \log n)$ |

### Cấu trúc phân chia đoạn của Segment Tree ($N = 4$)

```mermaid
flowchart TD
    R["id=1: [1..4]"] --> L["id=2: [1..2]"]
    R --> RI["id=3: [3..4]"]
    L --> LL["id=4: [1..1]"]
    L --> LR["id=5: [2..2]"]
    RI --> RL["id=6: [3..3]"]
    RI --> RR["id=7: [4..4]"]
```

---

## 2. Code mẫu chuẩn C++ (Trie, Fenwick, Segment Tree Lazy, Sparse Table)

```cpp
#include <vector>
#include <string>
#include <algorithm>
#include <cmath>
using namespace std;

// 1. Trie (Cây tiền tố chữ cái thường a-z)
struct TrieNode {
    TrieNode* child[26] = {};
    bool isEnd = false;
};

void insertTrie(TrieNode* root, const string& word) {
    TrieNode* cur = root;
    for (char c : word) {
        int idx = c - 'a';
        if (!cur->child[idx]) cur->child[idx] = new TrieNode();
        cur = cur->child[idx];
    }
    cur->isEnd = true;
}

// 2. Fenwick Tree (Binary Indexed Tree - 1-indexed)
struct FenwickTree {
    int n;
    vector<long long> bit;
    FenwickTree(int n) : n(n), bit(n + 1, 0) {}

    void update(int idx, long long delta) {
        for (; idx <= n; idx += idx & -idx) bit[idx] += delta;
    }
    long long query(int idx) {
        long long sum = 0;
        for (; idx > 0; idx -= idx & -idx) sum += bit[idx];
        return sum;
    }
    long long rangeQuery(int l, int r) { return query(r) - query(l - 1); }
};

// 3. Segment Tree với Lazy Propagation (Cộng val vào đoạn [u, v] & Truy vấn tổng đoạn [u, v])
struct LazySegmentTree {
    int n;
    vector<long long> st, lazy;
    LazySegmentTree(int n) : n(n), st(4 * n + 1, 0), lazy(4 * n + 1, 0) {}

    void push(int id, int l, int r) {
        if (lazy[id] == 0) return;
        int mid = (l + r) / 2;
        st[id * 2] += lazy[id] * (mid - l + 1);
        lazy[id * 2] += lazy[id];
        st[id * 2 + 1] += lazy[id] * (r - mid);
        lazy[id * 2 + 1] += lazy[id];
        lazy[id] = 0;
    }

    void updateRange(int id, int l, int r, int u, int v, long long val) {
        if (v < l || r < u) return;
        if (u <= l && r <= v) {
            st[id] += val * (r - l + 1);
            lazy[id] += val;
            return;
        }
        push(id, l, r);
        int mid = (l + r) / 2;
        updateRange(id * 2, l, mid, u, v, val);
        updateRange(id * 2 + 1, mid + 1, r, u, v, val);
        st[id] = st[id * 2] + st[id * 2 + 1];
    }

    long long queryRange(int id, int l, int r, int u, int v) {
        if (v < l || r < u) return 0;
        if (u <= l && r <= v) return st[id];
        push(id, l, r);
        int mid = (l + r) / 2;
        return queryRange(id * 2, l, mid, u, v) + queryRange(id * 2 + 1, mid + 1, r, u, v);
    }
};

// 4. Sparse Table cho Range Minimum Query (RMQ) tĩnh trong O(1) (0-indexed)
struct SparseTable {
    vector<vector<int>> up;
    vector<int> lg;
    SparseTable(const vector<int>& a) {
        int n = a.size();
        lg.assign(n + 1, 0);
        for (int i = 2; i <= n; i++) lg[i] = lg[i / 2] + 1;
        int K = lg[n] + 1;
        up.assign(K, vector<int>(n));
        up[0] = a;
        for (int j = 1; j < K; j++)
            for (int i = 0; i + (1 << j) <= n; i++)
                up[j][i] = min(up[j - 1][i], up[j - 1][i + (1 << (j - 1))]);
    }
    int queryMin(int l, int r) {
        int j = lg[r - l + 1];
        return min(up[j][l], up[j][r - (1 << j) + 1]);
    }
};
```
