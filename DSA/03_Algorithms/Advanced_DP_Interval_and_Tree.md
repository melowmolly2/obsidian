---
type: concept
module: "[[MOC_06_Algorithm_Paradigms]]"
status: learning
time_avg: "O(n^3) Interval DP / O(n) Tree DP"
time_worst: "O(n^3)"
space: "O(n^2) / O(n)"
tags:
  - dsa/concept
  - dynamic-programming
  - interval-dp
  - tree-dp
---

# Quy hoạch động nâng cao: Interval DP, Tree DP & Edit Distance

Trước: [[Dynamic_Programming]] | Quay lại: [[MOC_06_Algorithm_Paradigms]]

> [!abstract] Định nghĩa cốt lõi
> Mở rộng Quy hoạch động sang ba cấu trúc phi tuyến tính quan trọng: **Interval DP** (gộp đoạn con $[l, r]$ bằng điểm chia $k$), **Tree DP** (tổng hợp kết quả từ các cây con lên nút cha qua DFS), và **Edit Distance** (biến đổi hai chuỗi ký tự).

---

## 1. Interval DP (Quy hoạch động trên khoảng — $O(n^3)$)

* **Dấu hiệu nhận diện:** Đề bài yêu cầu gộp hai phần tử liền kề, xóa đoạn con, nhân chuỗi ma trận, hoặc phá bóng bay trên mảng độ dài $n \le 500$.
* **Thứ tự duyệt bắt buộc:** Duyệt theo **độ dài đoạn `len`** tăng dần từ $2 \to n$, sau đó duyệt điểm đầu `l`, tính `r = l + len - 1`, và thử mọi điểm chia `k` nằm giữa `l` và `r`:
  $$dp[l][r] = \min_{l \le k < r} \big(dp[l][k] + dp[k+1][r] + \text{cost}(l, k, r)\big)$$

```cpp
#include <vector>
#include <algorithm>
using namespace std;

// Ví dụ: Nhân chuỗi ma trận (Matrix Chain Multiplication)
// Ma trận i có kích thước dim[i] x dim[i+1] (0 <= i < n)
long long matrixChainOrder(const vector<long long>& dim) {
    int n = (int)dim.size() - 1;
    vector<vector<long long>> dp(n, vector<long long>(n, 0));

    for (int len = 2; len <= n; len++) {
        for (int l = 0; l + len - 1 < n; l++) {
            int r = l + len - 1;
            dp[l][r] = 1e18;
            for (int k = l; k < r; k++) {
                long long cost = dp[l][k] + dp[k + 1][r] + dim[l] * dim[k + 1] * dim[r + 1];
                dp[l][r] = min(dp[l][r], cost);
            }
        }
    }
    return dp[0][n - 1];
}
```

---

## 2. Tree DP (Quy hoạch động trên cây — $O(n)$)

* **Nguyên lý:** Chọn một đỉnh làm gốc (thường là đỉnh `1`), chạy DFS post-order để tính giá trị DP cho các nhánh con `v` trước, sau đó gộp kết quả vào đỉnh cha `u`.
* **Ví dụ kinh điển (House Robber III / Tập độc lập lớn nhất trên cây):**
  * `dp[u][0]`: tổng trọng số lớn nhất trong cây con gốc `u` nếu **KHÔNG chọn** đỉnh `u`.
  * `dp[u][1]`: tổng trọng số lớn nhất trong cây con gốc `u` nếu **CHỌN** đỉnh `u`.
  * Công thức chuyển với mọi con `v` của `u`:
    $$\text{dp}[u][0] += \max(\text{dp}[v][0],\ \text{dp}[v][1]), \qquad \text{dp}[u][1] += \text{dp}[v][0]$$

```cpp
void dfsTreeDP(int u, int parent, const vector<vector<int>>& adj, const vector<long long>& w, vector<vector<long long>>& dp) {
    dp[u][0] = 0;
    dp[u][1] = w[u];
    for (int v : adj[u]) {
        if (v == parent) continue;
        dfsTreeDP(v, u, adj, w, dp);
        dp[u][0] += max(dp[v][0], dp[v][1]);
        dp[u][1] += dp[v][0];
    }
}
```

---

## 3. Edit Distance (Khoảng cách Levenshtein — $O(n \cdot m)$)

Tìm số phép biến đổi ít nhất (**Chèn, Xóa, Thay thế** 1 ký tự) để biến chuỗi $A$ độ dài $n$ thành chuỗi $B$ độ dài $m$:
* **Cơ sở:** `dp[i][0] = i`, `dp[0][j] = j`.
* **Chuyển trạng thái:**
  * Nếu `A[i - 1] == B[j - 1]`: `dp[i][j] = dp[i - 1][j - 1]`
  * Ngược lại: `dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]})` (tương ứng Xóa, Chèn, Thay thế).
