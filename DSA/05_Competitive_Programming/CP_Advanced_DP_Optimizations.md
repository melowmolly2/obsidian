---
type: concept
module: "[[MOC_08_Competitive_Programming]]"
status: learning
tags:
  - dsa/cp
  - dp-optimization
  - digit-dp
  - sos-dp
  - cht
  - divide-and-conquer-dp
---

# Quy hoạch động nâng cao & Tối ưu DP (Digit DP, SOS DP, CHT, D&C DP & Rerooting)

Trước: [[CP_Advanced_Data_Structures]] | Quay lại: [[MOC_08_Competitive_Programming]] | Tiếp theo: [[CP_Advanced_Strings_Aho_Suffix]]

> [!abstract] Tóm tắt cốt lõi
> Ở mức Codeforces Div.1 / ICPC, khó khăn không chỉ nằm ở lập công thức DP mà ở **giảm độ phức tạp chuyển trạng thái** từ $O(N^2)$ xuống $O(N \log N)$ hoặc $O(N)$ bằng các kỹ thuật tối ưu đặc thù.

![[viz_dsa_cht_lichao.png]]
*Minh họa Convex Hull Trick (CHT): loại bỏ các đường thẳng thừa nằm trên đường bao dưới để truy vấn $\min_j (a_j x_i + b_j)$ trong $O(1)$ hoặc $O(\log n)$.*

## 1. Bản đồ 6 kỹ thuật DP nâng cao trong CP

| Kỹ thuật | Công thức / Dấu hiệu nhận biết | Độ phức tạp |
| :--- | :--- | :--- |
| **Digit DP** | Đếm số $x \in [L, R]$ ($R \le 10^{18}$) thỏa tính chất về các chữ số (`pos, tight, leading_zero, state`) | $O(\text{digits} \times \text{states} \times 10)$ |
| **SOS DP (Sum over Subsets)** | Tính $F[\text{mask}] = \sum_{s \subseteq \text{mask}} A[s]$ cho mọi $\text{mask} \in [0, 2^N - 1]$ | $O(N \cdot 2^N)$ thay vì $O(3^N)$ |
| **Convex Hull Trick (CHT)** | $dp[i] = \min_{j < i}(a_j \cdot x_i + b_j) + c_i$ | $O(N)$ (đơn điệu) hoặc $O(N \log N)$ (Li Chao) |
| **Divide & Conquer DP** | $dp[k][i] = \min_{j < i}(dp[k-1][j] + C(j+1, i))$ với điểm tối ưu đơn điệu `opt[k][i] <= opt[k][i+1]` | $O(K N \log N)$ thay vì $O(K N^2)$ |
| **Rerooting Tree DP** | Cần tính đáp án DP trên cây khi lần lượt chọn **mọi đỉnh $u = 1 \dots N$ làm gốc** | $O(N)$ (2 lượt DFS: bottom-up + top-down) |
| **Meet-in-the-Middle (MITM)** | $N \approx 34 \text{–} 44$: chia đôi tập thành $N/2$, duyệt $2^{N/2}$ mỗi nửa rồi ghép bằng Binary Search / Two Pointers | $O(2^{N/2} \cdot N)$ |

## 2. C++17 Template chuẩn: SOS DP, Divide & Conquer DP & Digit DP

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

// 1. SOS DP: F[mask] = sum of A[sub] for all submasks of mask in O(N * 2^N)
void sos_dp(vector<ll>& F, int N) {
    for (int i = 0; i < N; ++i)
        for (int mask = 0; mask < (1 << N); ++mask)
            if (mask & (1 << i))
                F[mask] += F[mask ^ (1 << i)];
}

// 2. Divide & Conquer DP Optimization: O(K * N log N)
vector<ll> dp_prev, dp_cur;
// cost(j, i): chi phí phân đoạn [j..i] thỏa bất đẳng thức tứ giác (quadrangle inequality)
void compute_dc(int l, int r, int optl, int optr, auto&& cost) {
    if (l > r) return;
    int mid = (l + r) >> 1;
    pair<ll, int> best = {(ll)4e18, -1};
    for (int k = optl; k <= min(mid, optr); ++k) {
        ll val = (k > 0 ? dp_prev[k - 1] : 0) + cost(k, mid);
        if (val < best.first) best = {val, k};
    }
    dp_cur[mid] = best.first;
    int opt = best.second;
    compute_dc(l, mid - 1, optl, opt, cost);
    compute_dc(mid + 1, r, opt, optr, cost);
}

// 3. Digit DP Skeleton: Đếm số trong [0..S] thỏa điều kiện
string S;
ll memo[20][2][200]; // [pos][tight][state]
ll solve_digit(int pos, bool tight, int sum) {
    if (pos == (int)S.size()) return (sum == 10); // ví dụ: tổng chữ số == 10
    ll& res = memo[pos][tight][sum];
    if (res != -1) return res;
    res = 0;
    int lim = tight ? (S[pos] - '0') : 9;
    for (int d = 0; d <= lim; ++d)
        res += solve_digit(pos + 1, tight && (d == lim), sum + d);
    return res;
}
```
