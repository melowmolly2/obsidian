---
type: problem
source: LeetCode #322 / CSES #1634
difficulty: Medium
pattern:
  - "[[Dynamic_Programming]]"
status: need_review
next_review: 2026-12-22
tags:
  - dsa/problem
  - dynamic-programming
  - knapsack
---

# LeetCode 322 / CSES 1634 — Coin Change / Minimizing Coins (Đổi tiền tối thiểu)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_06_Algorithm_Paradigms]]

* **Link đề bài:** https://leetcode.com/problems/coin-change/ | https://cses.fi/problemset/task/1634
* **Ràng buộc (Constraints):** $1 \le n \le 100$ mệnh giá tiền, $1 \le x \le 10^6 \implies$ Cần thuật toán $O(n \cdot x)$.

---

## 1. Dấu hiệu nhận diện Pattern
* Đề bài yêu cầu tìm **số đồng xu ít nhất** để tạo thành tổng $x$, mỗi mệnh giá được dùng **vô hạn lần**.
* Tham lam (chọn đồng lớn nhất trước) **SAI** với bộ mệnh giá tùy ý (ví dụ: `coins = [1, 3, 4]`, `x = 6` $\implies$ Greedy ra `4+1+1` = 3 đồng, tối ưu là `3+3` = 2 đồng).
* Bài toán có tính chất **Cấu trúc con tối ưu** và **Bài toán con gối nhau** $\implies$ **Unbounded Knapsack DP (Quy hoạch động cái túi không giới hạn)**.

---

## 2. Tiến trình tối ưu tư duy
1. **Brute Force ($O(n^x)$):** Đệ quy thử trừ từng mệnh giá $c_i$ tại mỗi bước $\implies$ bùng nổ tổ hợp.
2. **Optimal Approach ($O(n \cdot x)$ thời gian, $O(x)$ không gian):**
   * **Định nghĩa trạng thái:** `dp[s]` là số đồng xu ít nhất để tạo thành tổng đúng bằng `s`.
   * **Bài toán cơ sở:** `dp[0] = 0`, tất cả các giá trị khác khởi tạo bằng `INF` ($10^9$).
   * **Công thức chuyển:** Với mỗi tổng `s` từ `1` đến `x` và mỗi mệnh giá `c`:
     $$\text{dp}[s] = \min(\text{dp}[s],\; \text{dp}[s - c] + 1) \quad (\text{nếu } s \ge c)$$
   * **Đáp án:** Nếu `dp[x] >= INF` thì trả về `-1` (không thể đổi được), ngược lại trả về `dp[x]`.

---

## 3. Code hoàn chỉnh & Edge Cases

```cpp
#include <vector>
#include <algorithm>
using namespace std;

int coinChange(const vector<int>& coins, int amount) {
    const int INF = 1e9;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;

    for (int s = 1; s <= amount; s++) {
        for (int c : coins) {
            if (s >= c && dp[s - c] != INF) {
                dp[s] = min(dp[s], dp[s - c] + 1);
            }
        }
    }
    return dp[amount] >= INF ? -1 : dp[amount];
}
```

```python
def coin_change(coins: list[int], amount: int) -> int:
    INF = 10**9
    dp = [INF] * (amount + 1)
    dp[0] = 0

    for c in coins:
        for s in range(c, amount + 1):
            if dp[s - c] + 1 < dp[s]:
                dp[s] = dp[s - c] + 1

    return -1 if dp[amount] >= INF else dp[amount]
```

* **Edge cases cần kiểm tra:** `amount == 0` (trả về `0`), không có tổ hợp nào tạo được `amount` (ví dụ `coins = [2]`, `amount = 3` $\implies$ trả về `-1`), tránh tràn số khi viết `dp[s - c] + 1` nếu dùng `INT_MAX` thay vì `1e9`.
