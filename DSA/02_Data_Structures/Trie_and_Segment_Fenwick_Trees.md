---
type: concept
module: "[[MOC_04_Trees_Heaps]]"
status: learning
time_avg: "O(L) Trie / O(log n) SegTree & BIT"
time_worst: "O(L) / O(log n)"
space: "O(n)"
tags:
  - dsa/concept
  - trie
  - segment-tree
  - fenwick-tree
---

# Trie, Segment Tree & Fenwick Tree (BIT)

Trước: [[Heaps_and_Priority_Queues]] | Quay lại: [[MOC_04_Trees_Heaps]]

> [!abstract] Định nghĩa cốt lõi
> - **Trie (Cây tiền tố):** Cây lưu trữ tập chuỗi theo từng ký tự, cho phép tìm kiếm và đếm tiền tố trong $O(L)$ ($L$ là độ dài từ).
> - **Segment Tree & Fenwick Tree:** Hai cấu trúc dữ liệu hỗ trợ **cập nhật giá trị mảng** và **truy vấn trên đoạn $[L, R]$** (tổng, min, max, gcd) cùng đạt **$O(\log n)$**.

---

## 1. So sánh Segment Tree vs Fenwick Tree (BIT)

| Tiêu chí | Fenwick Tree (BIT) | Segment Tree |
| :--- | :--- | :--- |
| **Bộ nhớ** | $O(n)$ (đúng mảng `bit[n + 1]`) | $O(4n)$ |
| **Tốc độ thực tế & Độ dài code** | Cực nhanh, chỉ ~12 dòng code | Dài hơn, hằng số lớn hơn |
| **Phép toán hỗ trợ** | Các phép có nghịch đảo (Tổng, XOR) hoặc tiền tố Min/Max | Mọi phép toán kết hợp (Min, Max, GCD, Tổng, Đếm...) |
| **Cập nhật đoạn $[L, R]$** | Hạn chế (chỉ dễ với phép cộng) | Mạnh mẽ với **Lazy Propagation** trong $O(\log n)$ |

---

## 2. Code mẫu chuẩn C++ (Trie, Fenwick Tree, Segment Tree)

```cpp
#include <vector>
#include <string>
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

// 3. Segment Tree (Truy vấn tổng đoạn & Cập nhật điểm - 1-indexed)
struct SegmentTree {
    int n;
    vector<long long> st;
    SegmentTree(int n) : n(n), st(4 * n + 1, 0) {}

    void update(int id, int l, int r, int pos, long long val) {
        if (l == r) { st[id] = val; return; }
        int mid = (l + r) / 2;
        if (pos <= mid) update(id * 2, l, mid, pos, val);
        else update(id * 2 + 1, mid + 1, r, pos, val);
        st[id] = st[id * 2] + st[id * 2 + 1];
    }
    long long query(int id, int l, int r, int u, int v) {
        if (v < l || r < u) return 0;
        if (u <= l && r <= v) return st[id];
        int mid = (l + r) / 2;
        return query(id * 2, l, mid, u, v) + query(id * 2 + 1, mid + 1, r, u, v);
    }
};
```
