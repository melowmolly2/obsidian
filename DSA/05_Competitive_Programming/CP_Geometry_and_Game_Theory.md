---
type: concept
module: "[[MOC_08_Competitive_Programming]]"
status: learning
tags:
  - dsa/cp
  - geometry
  - convex-hull
  - game-theory
  - sprague-grundy
---

# Hình học Tính toán & Lý thuyết Trò chơi (Computational Geometry & Game Theory)

Trước: [[CP_Advanced_Strings_Aho_Suffix]] | Quay lại: [[MOC_08_Competitive_Programming]]

> [!abstract] Tóm tắt cốt lõi
> Hai chuyên đề "ăn điểm phân loại" trong các kỳ thi ICPC / Olympic: **Hình học tính toán** (luôn ưu tiên dùng số nguyên `long long` & tích có hướng để tránh sai số dấu phẩy động) và **Lý thuyết trò chơi** (Nim & Định lý Sprague–Grundy).

![[viz_dsa_convex_hull.png]]
*Bao lồi 2D (Convex Hull) dựng bằng thuật toán Andrew's Monotone Chain $O(n \log n)$: tách thành Bao dưới và Bao trên dựa trên phép kiểm tra rẽ trái (CCW).*

## 1. Hình học Tính toán cốt lõi (2D Integer Geometry)

* **Tích có hướng (Cross Product):** Với $\vec{u} = (x_1, y_1), \vec{v} = (x_2, y_2)$, $\vec{u} \times \vec{v} = x_1 y_2 - y_1 x_2$:
  * $> 0$: rẽ trái (CCW — ngược chiều kim đồng hồ).
  * $< 0$: rẽ phải (CW — cùng chiều kim đồng hồ).
  * $= 0$: 3 điểm thẳng hàng.
* **Diện tích đa giác (Công thức Shoelace):** $2S = \left|\sum_{i=0}^{n-1} (x_i y_{i+1} - x_{i+1} y_i)\right|$ (tránh chia 2 cho đến bước in cuối cùng để giữ nguyên chính xác!).
* **Bao lồi (Convex Hull — Andrew's Monotone Chain):** Sắp xếp điểm theo $(x, y)$, quét xuôi dựng Lower Hull và quét ngược dựng Upper Hull trong $O(N \log N)$.

## 2. Lý thuyết Trò chơi (Nim & Định lý Sprague–Grundy)

* **Trò chơi Nim chuẩn:** Có $k$ đống sỏi kích thước $a_1, a_2, \dots, a_k$, mỗi lượt bốc tùy ý $\ge 1$ viên từ 1 đống. Người đi trước **THẮNG** khi và chỉ khi tổng XOR (Nim-sum):
  $$a_1 \oplus a_2 \oplus \dots \oplus a_k \neq 0$$
* **Định lý Sprague–Grundy:** Mọi trò chơi công bằng hữu hạn (impartial game) đều tương đương với một đống Nim có kích thước bằng **giá trị Grundy**:
  $$g(u) = \operatorname{mex}\{ g(v) \mid u \to v \}$$
  *(trong đó $\operatorname{mex}$ là số nguyên không âm nhỏ nhất không xuất hiện trong tập).*
  Khi chơi đồng thời nhiều trò chơi độc lập, trạng thái tổng thắng $\iff g(u_1) \oplus g(u_2) \oplus \dots \oplus g(u_k) \neq 0$.

## 3. C++17 Template chuẩn: Point 2D, Convex Hull & Grundy Mex

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

struct Pt {
    ll x, y;
    Pt operator-(const Pt& o) const { return {x - o.x, y - o.y}; }
    ll cross(const Pt& o) const { return x * o.y - y * o.x; }
    bool operator<(const Pt& o) const { return x != o.x ? x < o.x : y < o.y; }
};

ll cross(const Pt& o, const Pt& a, const Pt& b) { return (a - o).cross(b - o); }

// 1. Andrew's Monotone Chain Convex Hull: O(N log N)
vector<Pt> convex_hull(vector<Pt> pts) {
    sort(pts.begin(), pts.end());
    pts.erase(unique(pts.begin(), pts.end(), [](const Pt& a, const Pt& b) {
        return a.x == b.x && a.y == b.y;
    }), pts.end());
    int n = pts.size();
    if (n <= 2) return pts;
    vector<Pt> h;
    for (int i = 0; i < n; ++i) {
        while (h.size() >= 2 && cross(h[h.size() - 2], h.back(), pts[i]) <= 0) h.pop_back();
        h.push_back(pts[i]);
    }
    int t = h.size() + 1;
    for (int i = n - 2; i >= 0; --i) {
        while ((int)h.size() >= t && cross(h[h.size() - 2], h.back(), pts[i]) <= 0) h.pop_back();
        h.push_back(pts[i]);
    }
    h.pop_back();
    return h;
}

// 2. Diện tích gấp đôi đa giác (2 * Area) bằng Shoelace
ll polygon_area2(const vector<Pt>& p) {
    ll s = 0;
    for (int i = 0; i < (int)p.size(); ++i)
        s += p[i].cross(p[(i + 1) % p.size()]);
    return llabs(s);
}

// 3. Tính Mex cho Sprague-Grundy
int calc_mex(const vector<int>& vals) {
    vector<bool> seen(vals.size() + 1, false);
    for (int v : vals) if (v < (int)seen.size()) seen[v] = true;
    int m = 0;
    while (seen[m]) ++m;
    return m;
}
```
