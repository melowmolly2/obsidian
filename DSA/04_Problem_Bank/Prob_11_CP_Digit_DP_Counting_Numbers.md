---
type: problem
source: CSES #2220
difficulty: Hard
pattern:
  - "[[CP_Advanced_DP_Optimizations]]"
status: need_review
next_review: 2026-12-25
tags:
  - dsa/problem
  - dsa/cp
  - digit-dp
---

# CSES 2220 — Counting Numbers (Digit DP: Không có 2 chữ số kề nhau giống nhau)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_08_Competitive_Programming]]

* **Link đề bài:** https://cses.fi/problemset/task/2220
* **Ràng buộc:** $0 \le a \le b \le 10^{18} \implies$ Không thể duyệt tuyến tính; dùng **Digit DP** tính $f(b) - f(a - 1)$ trong $O(19 \times 11 \times 10)$.

## 1. Dấu hiệu nhận diện Pattern
* Đếm số lượng số nguyên trong đoạn $[a, b]$ cực lớn ($10^{18}$) thỏa ràng buộc giữa các chữ số.
* **Bẫy kinh điển:** Phải theo dõi cờ `leading_zero`! Ví dụ số `0007` (tức số `7`) hoàn toàn hợp lệ dù các số `0` đứng đầu giống nhau — chỉ bắt đầu cấm `d == prev` khi `leading_zero == false`.

## 2. Code C++17 chuẩn thi đấu

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

string S;
ll dp[20][11][2][2]; // [pos][prev_digit (10=none)][tight][leading_zero]

ll dfs(int pos, int prev_d, bool tight, bool lz) {
    if (pos == (int)S.size()) return 1;
    ll& res = dp[pos][prev_d][tight][lz];
    if (res != -1) return res;
    res = 0;
    int lim = tight ? (S[pos] - '0') : 9;
    for (int d = 0; d <= lim; ++d) {
        if (!lz && d == prev_d) continue;
        bool nlz = lz && (d == 0);
        res += dfs(pos + 1, nlz ? 10 : d, tight && (d == lim), nlz);
    }
    return res;
}

ll count_up_to(ll x) {
    if (x < 0) return 0;
    S = to_string(x);
    memset(dp, -1, sizeof(dp));
    return dfs(0, 10, true, true);
}

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    ll a, b; cin >> a >> b;
    cout << count_up_to(b) - count_up_to(a - 1) << '\n';
}
```

* **Edge cases:** $a = 0$ (cần xử lý `count_up_to(-1) = 0`), và $a = b = 0$ (số `0` là 1 số hợp lệ $\implies$ đáp án là `1`).
