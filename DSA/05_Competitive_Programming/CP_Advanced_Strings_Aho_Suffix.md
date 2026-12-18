---
type: concept
module: "[[MOC_08_Competitive_Programming]]"
status: learning
tags:
  - dsa/cp
  - strings
  - aho-corasick
  - suffix-array
  - manacher
  - binary-trie
---

# Xử lý Chuỗi nâng cao CP (Aho–Corasick, Suffix Array + LCP, Manacher & Binary Trie)

Trước: [[CP_Advanced_DP_Optimizations]] | Quay lại: [[MOC_08_Competitive_Programming]] | Tiếp theo: [[CP_Geometry_and_Game_Theory]]

> [!abstract] Tóm tắt cốt lõi
> Mở rộng từ [[String_Matching_Algorithms]] (KMP, Z, Rolling Hash), 4 công cụ chuỗi thi đấu này giải quyết triệt để bài toán tìm **nhiều mẫu đồng thời**, **đếm xâu con phân biệt / so sánh hậu tố**, **tìm mọi Palindrome trong $O(n)$** và **tối ưu phép XOR trên bit**.

## 1. Bảng so sánh 4 thuật toán chuỗi CP

| Thuật toán | Bài toán giải quyết | Độ phức tạp |
| :--- | :--- | :--- |
| **Aho–Corasick Automaton** | Tìm đồng thời tập $K$ mẫu $P_1, \dots, P_K$ trong văn bản $T$ (hoặc DP trên Automaton) | $O(\sum |P_i| + |T|)$ |
| **Suffix Array + Kasai LCP** | Sắp xếp mọi hậu tố của $S$; đếm số xâu con phân biệt ($\frac{n(n+1)}{2} - \sum \text{LCP}$); tìm xâu con chung dài nhất | $O(N \log N)$ build, $O(N)$ LCP |
| **Manacher's Algorithm** | Tìm bán kính Palindrome dài nhất tại mọi tâm lẻ & tâm chẵn | $O(N)$ |
| **Binary Trie (Bitwise Trie)** | Tìm phần tử $y$ trong tập sao cho $x \oplus y$ lớn nhất / nhỏ nhất, hoặc đếm cặp có XOR $< K$ | $O(\log(\max A))$ mỗi thao tác |

## 2. C++17 Template chuẩn: Manacher, Suffix Array + LCP & Binary Trie

```cpp
#include <bits/stdc++.h>
using namespace std;

// 1. Manacher's Algorithm: O(N) — trả về độ dài palindrome dài nhất quanh tâm
// Chèn '#' giữa các ký tự: "abba" -> "#a#b#b#a#"
vector<int> manacher(const string& s) {
    string t = "#";
    for (char c : s) { t.push_back(c); t.push_back('#'); }
    int n = t.size();
    vector<int> p(n, 0);
    int l = 0, r = 0;
    for (int i = 0; i < n; ++i) {
        if (i < r) p[i] = min(r - i, p[l + (r - i)]);
        while (i - p[i] - 1 >= 0 && i + p[i] + 1 < n && t[i - p[i] - 1] == t[i + p[i] + 1])
            ++p[i];
        if (i + p[i] > r) { l = i - p[i]; r = i + p[i]; }
    }
    return p; // Độ dài palindrome thực tại tâm i chính là p[i]
}

// 2. Suffix Array O(N log N) + Kasai LCP O(N)
pair<vector<int>, vector<int>> build_sa_lcp(string s) {
    s.push_back(0);
    int n = s.size();
    vector<int> sa(n), rnk(n), tmp(n);
    iota(sa.begin(), sa.end(), 0);
    for (int i = 0; i < n; ++i) rnk[i] = s[i];
    for (int k = 1; k < n; k <<= 1) {
        auto cmp = [&](int i, int j) {
            if (rnk[i] != rnk[j]) return rnk[i] < rnk[j];
            int ri = (i + k < n) ? rnk[i + k] : -1;
            int rj = (j + k < n) ? rnk[j + k] : -1;
            return ri < rj;
        };
        sort(sa.begin(), sa.end(), cmp);
        tmp[sa[0]] = 0;
        for (int i = 1; i < n; ++i) tmp[sa[i]] = tmp[sa[i - 1]] + cmp(sa[i - 1], sa[i]);
        rnk = tmp;
        if (rnk[sa[n - 1]] == n - 1) break;
    }
    sa.erase(sa.begin()); // bỏ ký tự sentinel '\0'
    n--;
    vector<int> pos(n), lcp(max(0, n - 1), 0);
    for (int i = 0; i < n; ++i) pos[sa[i]] = i;
    int k = 0;
    for (int i = 0; i < n; ++i) {
        if (pos[i] == n - 1) { k = 0; continue; }
        int j = sa[pos[i] + 1];
        while (i + k < n && j + k < n && s[i + k] == s[j + k]) ++k;
        lcp[pos[i]] = k;
        if (k) --k;
    }
    return {sa, lcp};
}

// 3. Binary Trie cho Max XOR (30 bits)
struct BinaryTrie {
    struct Node { int nxt[2] = {-1, -1}, cnt = 0; };
    vector<Node> tr = {Node()};
    void insert(int x, int delta = 1) {
        int u = 0;
        for (int b = 29; b >= 0; --b) {
            int bit = (x >> b) & 1;
            if (tr[u].nxt[bit] == -1) { tr[u].nxt[bit] = tr.size(); tr.push_back(Node()); }
            u = tr[u].nxt[bit];
            tr[u].cnt += delta;
        }
    }
    int max_xor(int x) const {
        int u = 0, ans = 0;
        for (int b = 29; b >= 0; --b) {
            int bit = (x >> b) & 1, want = bit ^ 1;
            if (tr[u].nxt[want] != -1 && tr[tr[u].nxt[want]].cnt > 0) {
                ans |= (1 << b); u = tr[u].nxt[want];
            } else u = tr[u].nxt[bit];
        }
        return ans;
    }
};
```
