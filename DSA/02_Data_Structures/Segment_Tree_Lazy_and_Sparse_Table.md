---
type: concept
module: "[[MOC_04_Trees_Heaps]]"
status: learning
time_avg: "O(log n) / O(1) RMQ"
time_worst: "O(log n)"
space: "O(n log n) / O(n)"
tags:
  - dsa/concept
  - segment-tree
  - lazy-propagation
  - sparse-table
---

# Segment Tree Lazy Propagation & Sparse Table (RMQ)

Trước: [[Trie_and_Segment_Fenwick_Trees]] | Quay lại: [[MOC_04_Trees_Heaps]]

> [!abstract] Định nghĩa cốt lõi
> - **Lazy Propagation** mở rộng Segment Tree để thực hiện **cập nhật trên cả đoạn $[L, R]$** trong **$O(\log n)$** bằng cách trì hoãn việc đẩy giá trị cập nhật xuống các nút con cho đến khi thực sự cần truy cập chúng.
> - **Sparse Table (Bảng thưa)** tiền xử lý mảng tĩnh trong $O(n \log n)$ để trả lời mọi truy vấn **Min / Max / GCD trên đoạn $[L, R]$** trong thời gian hằng số **$O(1)$**.

---

## 1. Segment Tree với Lazy Propagation ($O(\log n)$ Range Update)

Khi tăng mọi phần tử trong đoạn $[u, v]$ lên `val`:
* Nếu đoạn $[l, r]$ của nút hiện tại nằm trọn bên trong $[u, v]$: cập nhật ngay `st[id] += val * (r - l + 1)`, lưu phần dư vào `lazy[id] += val` và dừng lại không đi xuống con.
* Trước khi đi xuống 2 con ở bất kỳ hàm `update` hay `query` nào, gọi hàm `push(id, l, r)` để đẩy `lazy[id]` xuống `id * 2` và `id * 2 + 1`.

```cpp
#include <vector>
using namespace std;

struct LazySegTree {
    int n;
    vector<long long> st, lazy;
    LazySegTree(int n) : n(n), st(4 * n + 1, 0), lazy(4 * n + 1, 0) {}

    void push(int id, int l, int r) {
        if (lazy[id] == 0) return;
        int mid = (l + r) / 2;
        long long v = lazy[id];
        st[id * 2] += v * (mid - l + 1);
        lazy[id * 2] += v;
        st[id * 2 + 1] += v * (r - mid);
        lazy[id * 2 + 1] += v;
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
```

---

## 2. Sparse Table — Truy vấn RMQ $O(1)$ trên mảng tĩnh

* **Điều kiện áp dụng:** Mảng **không thay đổi (static)** và phép toán có tính **lũy đẳng (Idempotent)**: $\min(x, x) = x$, $\max(x, x) = x$, $\gcd(x, x) = x$ (không dùng cho phép cộng!).
* **Định nghĩa:** `sp[j][i]` lưu giá trị nhỏ nhất của đoạn độ dài $2^j$ bắt đầu từ chỉ số $i$: $[i, i + 2^j - 1]$.
* **Truy vấn đoạn $[L, R]$:** Đặt $k = \lfloor \log_2(R - L + 1) \rfloor$. Hai đoạn $[L, L + 2^k - 1]$ và $[R - 2^k + 1, R]$ phủ kín $[L, R]$ (phần giao nhau không làm sai kết quả của `min`):
  $$\text{RMQ}(L, R) = \min\big(\text{sp}[k][L],\ \text{sp}[k][R - 2^k + 1]\big)$$

```cpp
#include <vector>
#include <algorithm>
using namespace std;

struct SparseTable {
    vector<vector<int>> sp;
    vector<int> lg;

    SparseTable(const vector<int>& a) {
        int n = a.size();
        lg.assign(n + 1, 0);
        for (int i = 2; i <= n; i++) lg[i] = lg[i / 2] + 1;
        int K = lg[n] + 1;
        sp.assign(K, vector<int>(n));
        sp[0] = a;
        for (int j = 1; j < K; j++) {
            for (int i = 0; i + (1 << j) <= n; i++) {
                sp[j][i] = min(sp[j - 1][i], sp[j - 1][i + (1 << (j - 1))]);
            }
        }
    }

    int queryMin(int l, int r) { // 0-indexed, bao gồm cả l và r
        int k = lg[r - l + 1];
        return min(sp[k][l], sp[k][r - (1 << k) + 1]);
    }
};
```
