---
type: problem
source: CSES #2195
difficulty: Hard
pattern:
  - "[[CP_Geometry_and_Game_Theory]]"
status: need_review
next_review: 2026-12-25
tags:
  - dsa/problem
  - dsa/cp
  - geometry
  - convex-hull
---

# CSES 2195 — Convex Hull (Bao lồi 2D — Monotone Chain)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_08_Competitive_Programming]]

* **Link đề bài:** https://cses.fi/problemset/task/2195
* **Ràng buộc:** $3 \le n \le 2 \cdot 10^5$, $|x_i|, |y_i| \le 10^9 \implies$ Dùng `long long` cho tích có hướng (tránh tràn `int` vì $2\cdot 10^9 \times 2\cdot 10^9 = 4\cdot 10^{18}$).

## 1. Dấu hiệu nhận diện Pattern & Bẫy đề bài
* Đề CSES 2195 yêu cầu in ra **tất cả các điểm nằm trên biên của bao lồi (kể cả các điểm thẳng hàng trên cạnh)**.
* Do đó, điều kiện `pop` trên stack trong Andrew's Monotone Chain là **`cross(...) < 0`** (chỉ loại điểm rẽ phải, **giữ lại** `cross == 0`), khác với trường hợp bao lồi tối giản chỉ giữ đỉnh góc (`cross(...) <= 0`).

## 2. Code C++17 chuẩn thi đấu

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

struct Pt {
    ll x, y;
    bool operator<(const Pt& o) const { return x != o.x ? x < o.x : y < o.y; }
};

ll cross(const Pt& o, const Pt& a, const Pt& b) {
    return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<Pt> pts(n);
    for (auto& p : pts) cin >> p.x >> p.y;
    sort(pts.begin(), pts.end());

    vector<Pt> hull;
    for (int i = 0; i < n; ++i) {
        while (hull.size() >= 2 && cross(hull[hull.size() - 2], hull.back(), pts[i]) < 0)
            hull.pop_back();
        hull.push_back(pts[i]);
    }
    int lower_sz = hull.size() + 1;
    for (int i = n - 2; i >= 0; --i) {
        while ((int)hull.size() >= lower_sz && cross(hull[hull.size() - 2], hull.back(), pts[i]) < 0)
            hull.pop_back();
        hull.push_back(pts[i]);
    }
    hull.pop_back(); // bỏ điểm đầu bị lặp ở cuối

    cout << hull.size() << '\n';
    for (auto& p : hull) cout << p.x << ' ' << p.y << '\n';
}
```
