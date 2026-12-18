---
type: concept
module: "[[MOC_08_Competitive_Programming]]"
status: learning
tags:
  - dsa/cp
  - persistent-segtree
  - mos-algorithm
  - treap
  - pbds
  - li-chao-tree
---

# Cấu trúc dữ liệu nâng cao cho CP (Persistent SegTree, Mo's, Treap, PBDS & Li Chao)

Trước: [[CP_Network_Flow_Matching_and_2SAT]] | Quay lại: [[MOC_08_Competitive_Programming]] | Tiếp theo: [[CP_Advanced_DP_Optimizations]]

> [!abstract] Tóm tắt cốt lõi
> Khi Segment Tree thường hay `std::set` không đủ (cần tìm phần tử nhỏ thứ $k$ trên đoạn $[l, r]$, truy vấn offline khó gộp, chèn/cắt đoạn dãy động, hoặc tìm min tập đường thẳng), 5 cấu trúc dữ liệu này là "vũ khí hạng nặng" trong mọi kỳ thi CP.

## 1. Khi nào dùng cấu trúc nào?

| Cấu trúc dữ liệu | Dấu hiệu nhận biết bài toán | Độ phức tạp |
| :--- | :--- | :--- |
| **GNU PBDS (`ordered_set`)** | Cần `std::set` nhưng thêm 2 hàm: `order_of_key(x)` (đếm phần tử $< x$) và `find_by_order(k)` (phần tử thứ $k$) | $O(\log N)$ — viết trong 5 dòng C++ |
| **Mo's Algorithm (Sqrt)** | Truy vấn đoạn $[L, R]$ **offline**, không cập nhật, biết cách `add(idx)` / `remove(idx)` trong $O(1)$ (vd: đếm số giá trị phân biệt) | $O((N + Q)\sqrt{N})$ |
| **Persistent Segment Tree** | Cần giữ mọi phiên bản lịch sử của mảng hoặc tìm **phần tử nhỏ thứ $k$ trong đoạn $[L, R]$** (online) | $O((N + Q)\log N)$ time & memory |
| **Treap (Implicit Treap)** | Cần cắt (split), ghép (merge), đảo ngược (reverse) một đoạn con của mảng động | $O(\log N)$ kỳ vọng |
| **Li Chao Tree** | Thêm đường thẳng $y = ax + b$ tùy ý (không cần đơn điệu hệ số góc) và truy vấn $\min/\max$ tại $x$ | $O(\log X)$ mỗi thao tác |

## 2. C++17 Template chuẩn: PBDS, Mo's Algorithm & Li Chao Tree

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

// 1. GNU PBDS ordered_set (GCC / Codeforces / VNOI)
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/tree_policy.hpp>
using namespace __gnu_pbds;
template <typename T>
using ordered_set = tree<T, null_type, less<T>, rb_tree_tag, tree_order_statistics_node_update>;
// Usage: s.order_of_key(x), *s.find_by_order(k)

// 2. Mo's Algorithm Skeleton
struct Query {
    int l, r, idx, blk;
    bool operator<(const Query& o) const {
        if (blk != o.blk) return blk < o.blk;
        return (blk & 1) ? (r < o.r) : (r > o.r); // Hilbert/odd-even trick giảm 2x hằng số
    }
};

// 3. Li Chao Tree (Minimum of lines y = m*x + c on [L, R])
struct LiChao {
    struct Line {
        ll m, c;
        ll eval(ll x) const { return m * x + c; }
    };
    int L, R;
    struct Node {
        Line ln = {0, (ll)4e18};
        int lc = -1, rc = -1;
    };
    vector<Node> tr;
    LiChao(int L, int R) : L(L), R(R) { tr.reserve(400000); tr.push_back(Node()); }

    void add_line(Line nw, int v, int l, int r) {
        int m = l + (r - l) / 2;
        bool lef = nw.eval(l) < tr[v].ln.eval(l);
        bool mid = nw.eval(m) < tr[v].ln.eval(m);
        if (mid) swap(tr[v].ln, nw);
        if (r - l == 0) return;
        if (lef != mid) {
            if (tr[v].lc == -1) { tr[v].lc = tr.size(); tr.push_back(Node()); }
            add_line(nw, tr[v].lc, l, m);
        } else {
            if (tr[v].rc == -1) { tr[v].rc = tr.size(); tr.push_back(Node()); }
            add_line(nw, tr[v].rc, m + 1, r);
        }
    }
    void add_line(ll m, ll c) { add_line({m, c}, 0, L, R); }

    ll query(ll x, int v, int l, int r) const {
        ll res = tr[v].ln.eval(x);
        if (l == r) return res;
        int m = l + (r - l) / 2;
        if (x <= m && tr[v].lc != -1) res = min(res, query(x, tr[v].lc, l, m));
        if (x > m && tr[v].rc != -1) res = min(res, query(x, tr[v].rc, m + 1, r));
        return res;
    }
    ll query(ll x) const { return query(x, 0, L, R); }
};
```
