---
type: problem
source: CSES #1649
difficulty: Medium
pattern:
  - "[[Trie_and_Segment_Fenwick_Trees]]"
status: need_review
next_review: 2026-12-20
tags:
  - dsa/problem
  - segment-tree
  - rmq
---

# CSES 1649 — Dynamic Range Minimum Queries (Truy vấn Min đoạn động)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_04_Trees_Heaps]]

* **Link đề bài:** https://cses.fi/problemset/task/1649
* **Ràng buộc (Constraints):** $1 \le n, q \le 2 \cdot 10^5$, $1 \le x_i \le 10^9 \implies$ Cần thuật toán $O((n + q) \log n)$.

---

## 1. Dấu hiệu nhận diện Pattern
* Bài toán yêu cầu vừa **cập nhật giá trị tại vị trí $k$** (`1 k u`), vừa **truy vấn giá trị nhỏ nhất trên đoạn $[a, b]$** (`2 a b`).
* Vì phép lấy `min` không có phép nghịch đảo nên Fenwick Tree cơ bản không xử lý được truy vấn đoạn $[a, b]$ tùy ý, và Sparse Table không hỗ trợ cập nhật động $\implies$ **Segment Tree (Cây phân đoạn)** là lựa chọn chuẩn xác nhất.

---

## 2. Tiến trình tối ưu tư duy
1. **Brute Force ($O(n \cdot q)$):** Cập nhật mất $O(1)$, nhưng mỗi truy vấn `min(a..b)` duyệt tuyến tính mất $O(n) \implies$ $4 \cdot 10^{10}$ phép tính $\implies$ TLE.
2. **Optimal Approach ($O((n + q) \log n)$ thời gian, $O(4n)$ không gian):**
   * Lưu cây nhị phân trên mảng `st[4 * n + 1]`, mỗi nút `id` quản lý đoạn $[l, r]$ và lưu $\min_{l \le i \le r} A[i]$.
   * Khi cập nhật vị trí `pos`, đi từ gốc xuống đúng lá `[pos, pos]` (độ sâu $\lceil \log_2 n \rceil$) và cập nhật ngược giá trị `min` lên các nút tổ tiên.
   * Khi truy vấn $[u, v]$, chỉ tách tối đa $O(\log n)$ nút nằm trọn bên trong $[u, v]$.

---

## 3. Code hoàn chỉnh & Edge Cases

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

const int INF = 1e9 + 7;

struct SegmentTree {
    int n;
    vector<int> st;
    SegmentTree(int n) : n(n), st(4 * n + 1, INF) {}

    void build(int id, int l, int r, const vector<int>& a) {
        if (l == r) {
            st[id] = a[l];
            return;
        }
        int mid = (l + r) / 2;
        build(id * 2, l, mid, a);
        build(id * 2 + 1, mid + 1, r, a);
        st[id] = min(st[id * 2], st[id * 2 + 1]);
    }

    void update(int id, int l, int r, int pos, int val) {
        if (l == r) {
            st[id] = val;
            return;
        }
        int mid = (l + r) / 2;
        if (pos <= mid) update(id * 2, l, mid, pos, val);
        else update(id * 2 + 1, mid + 1, r, pos, val);
        st[id] = min(st[id * 2], st[id * 2 + 1]);
    }

    int query(int id, int l, int r, int u, int v) {
        if (v < l || r < u) return INF;
        if (u <= l && r <= v) return st[id];
        int mid = (l + r) / 2;
        return min(query(id * 2, l, mid, u, v), query(id * 2 + 1, mid + 1, r, u, v));
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<int> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];

    SegmentTree seg(n);
    seg.build(1, 1, n, a);

    while (q--) {
        int type, x, y;
        cin >> type >> x >> y;
        if (type == 1) seg.update(1, 1, n, x, y);
        else cout << seg.query(1, 1, n, x, y) << '\n';
    }
    return 0;
}
```

```python
import sys
input = sys.stdin.readline

class SegmentTree:
    def __init__(self, a: list[int]):
        self.n = len(a)
        self.INF = 10**9 + 7
        self.st = [self.INF] * (4 * self.n + 1)
        self._build(1, 0, self.n - 1, a)

    def _build(self, idx: int, l: int, r: int, a: list[int]) -> None:
        if l == r:
            self.st[idx] = a[l]
            return
        mid = (l + r) // 2
        self._build(idx * 2, l, mid, a)
        self._build(idx * 2 + 1, mid + 1, r, a)
        self.st[idx] = min(self.st[idx * 2], self.st[idx * 2 + 1])

    def update(self, idx: int, l: int, r: int, pos: int, val: int) -> None:
        if l == r:
            self.st[idx] = val
            return
        mid = (l + r) // 2
        if pos <= mid:
            self.update(idx * 2, l, mid, pos, val)
        else:
            self.update(idx * 2 + 1, mid + 1, r, pos, val)
        self.st[idx] = min(self.st[idx * 2], self.st[idx * 2 + 1])

    def query(self, idx: int, l: int, r: int, u: int, v: int) -> int:
        if v < l or r < u:
            return self.INF
        if u <= l and r <= v:
            return self.st[idx]
        mid = (l + r) // 2
        return min(self.query(idx * 2, l, mid, u, v), self.query(idx * 2 + 1, mid + 1, r, u, v))
```

* **Edge cases cần kiểm tra:** Truy vấn đoạn 1 phần tử ($a = b$), giá trị $x_i = 10^9$ (đặt `INF` lớn hơn $10^9$), và bài toán tổng đoạn có số âm (nhớ đổi `INF` thành `0` và kiểu dữ liệu sang `long long`).
