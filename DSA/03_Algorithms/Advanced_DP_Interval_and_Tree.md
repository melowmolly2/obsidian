---
type: concept
module: "[[MOC_06_Algorithm_Paradigms]]"
status: learning
time_avg: "O(n^3) Interval DP / O(n) Tree DP"
time_worst: "O(n^3)"
space: "O(n^2)"
tags:
  - dsa/concept
  - interval-dp
  - tree-dp
  - edit-distance
---

# Quy hoạch động nâng cao: Interval DP, Tree DP & Edit Distance

Trước: [[Dynamic_Programming]] | Quay lại: [[MOC_06_Algorithm_Paradigms]]

> [!abstract] Định nghĩa cốt lõi
> Mở rộng từ DP 1D/2D cơ bản sang các miền cấu trúc phức tạp:
> - **Edit Distance (Levenshtein):** Biến đổi xâu $A$ thành xâu $B$ với số thao tác chèn, xóa, thay thế ít nhất.
> - **Interval DP:** Tính kết quả tối ưu trên đoạn $[l, r]$ bằng cách thử mọi điểm chia $k \in [l, r-1]$, lặp theo **độ dài đoạn tăng dần**.
> - **Tree DP:** Tính trạng thái của nút cha `u` bằng cách tổng hợp kết quả từ các cây con `v` thông qua duyệt **DFS Post-order**.

---

## 1. Edit Distance (Khoảng cách Levenshtein — $O(n \cdot m)$)

Gọi `dp[i][j]` là số phép biến đổi ít nhất để chuyển tiền tố $A[0 \dots i-1]$ thành $B[0 \dots j-1]$:
* Nếu $A[i-1] == B[j-1]$: `dp[i][j] = dp[i-1][j-1]`.
* Nếu khác nhau:
  $$\text{dp}[i][j] = 1 + \min\Big(\underbrace{\text{dp}[i-1][j]}_{\text{Xóa } A[i-1]},\; \underbrace{\text{dp}[i][j-1]}_{\text{Chèn } B[j-1]},\; \underbrace{\text{dp}[i-1][j-1]}_{\text{Thay thế}}\Big)$$

---

## 2. Interval DP (Quy hoạch động trên khoảng — $O(n^3)$)

```mermaid
flowchart TD
    Seg["Đoạn lớn dp[l][r]"] --> Left["Nửa trái dp[l][k]"]
    Seg --> Right["Nửa phải dp[k+1][r]"]
    Seg --> Merge["Chi phí gộp tại điểm chia k: cost(l, k, r)"]
```

**Quy tắc vàng về thứ tự vòng lặp:** Luôn đặt vòng lặp **độ dài đoạn `len`** ở ngoài cùng, sau đó mới duyệt điểm đầu `l` và điểm chia `k`:

```cpp
#include <vector>
#include <algorithm>
using namespace std;

// Ví dụ kinh điển: Nhân chuỗi ma trận (Matrix Chain Multiplication)
// Ma trận thứ i có kích thước dim[i] x dim[i+1] (0 <= i < n)
long long matrixChainMultiplication(const vector<long long>& dim) {
    int n = (int)dim.size() - 1;
    const long long INF = 1e18;
    vector<vector<long long>> dp(n, vector<long long>(n, 0));

    for (int len = 2; len <= n; len++) {
        for (int l = 0; l + len - 1 < n; l++) {
            int r = l + len - 1;
            dp[l][r] = INF;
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

## 3. Tree DP (Quy hoạch động trên cây — $O(V)$)

**Ví dụ kinh điển (House Robber III / Tập độc lập cực đại trên cây):** Chọn tập đỉnh không có 2 đỉnh nào kề nhau sao cho tổng trọng số lớn nhất:
* `dp[u][0]`: Tổng lớn nhất trong cây con gốc $u$ khi **KHÔNG chọn** $u$ $\implies \sum_{v \in \text{child}(u)} \max(\text{dp}[v][0], \text{dp}[v][1])$.
* `dp[u][1]`: Tổng lớn nhất trong cây con gốc $u$ khi **CÓ chọn** $u$ $\implies w[u] + \sum_{v \in \text{child}(u)} \text{dp}[v][0]$.

```cpp
void dfsTreeDP(int u, int p, const vector<vector<int>>& adj, const vector<long long>& w, vector<vector<long long>>& dp) {
    dp[u][0] = 0;
    dp[u][1] = w[u];
    for (int v : adj[u]) {
        if (v == p) continue;
        dfsTreeDP(v, u, adj, w, dp);
        dp[u][0] += max(dp[v][0], dp[v][1]);
        dp[u][1] += dp[v][0];
    }
}
```
