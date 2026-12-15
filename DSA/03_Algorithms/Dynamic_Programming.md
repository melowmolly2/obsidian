---
type: concept
module: "[[MOC_06_Algorithm_Paradigms]]"
status: learning
time_avg: "O(states * transitions)"
time_worst: "O(states * transitions)"
space: "O(states)"
tags:
  - dsa/concept
  - dynamic-programming
  - dp
---

# Quy hoạch động (Dynamic Programming — Toàn tập)

Trước: [[Backtracking]] | Quay lại: [[MOC_06_Algorithm_Paradigms]]

> [!abstract] Định nghĩa cốt lõi
> **Quy hoạch động (DP)** giải bài toán tối ưu hoặc đếm số cách bằng cách chia nhỏ thành các **bài toán con gối nhau (Overlapping Subproblems)**, lưu kết quả của mỗi trạng thái đúng một lần để tránh tính lại từ đầu, dựa trên **cấu trúc con tối ưu (Optimal Substructure)**.

---

## 1. Quy trình 4 bước giải mọi bài toán DP

1. **Định nghĩa trạng thái (State):** `dp[i]` hoặc `dp[i][j]` mang ý nghĩa chính xác là gì?
2. **Công thức chuyển trạng thái (Transition):** Làm sao tính `dp[state]` từ các trạng thái nhỏ hơn đã biết?
3. **Bài toán cơ sở (Base Cases):** Giá trị khởi tạo tại các trạng thái biên (`dp[0]`, hàng 0, cột 0).
4. **Thứ tự tính & Tối ưu bộ nhớ:** Tính từ nhỏ đến lớn (Bottom-up); nếu `dp[i]` chỉ phụ thuộc `dp[i-1]`, nén mảng 2D xuống 1D.

---

## 2. Sáu họ bài toán DP kinh điển nhất

| Họ bài toán | Trạng thái & Công thức cốt lõi | Độ phức tạp |
| :--- | :--- | :---: |
| **1D Linear DP** *(Climbing Stairs, House Robber)* | `dp[i] = max(dp[i-1], dp[i-2] + a[i])` | $O(n)$ thời gian, $O(1)$ space |
| **0/1 Knapsack** *(Mỗi vật chọn tối đa 1 lần)* | Duyệt ngược trọng lượng `w` từ `W` về `wt[i]`:<br>`dp[w] = max(dp[w], dp[w - wt[i]] + val[i])` | $O(n \cdot W)$ thời gian, $O(W)$ space |
| **Unbounded Knapsack / Coin Change** *(Chọn vô hạn lần)* | Duyệt xuôi trọng lượng `w` từ `wt[i]` đến `W`:<br>`dp[w] = min(dp[w], dp[w - coin] + 1)` | $O(n \cdot W)$ thời gian, $O(W)$ space |
| **LIS (Dãy con tăng dài nhất)** | Cách 1: `dp[i] = max(dp[j] + 1)` với `j < i, a[j] < a[i]` ($O(n^2)$)<br>Cách 2: Duy trì mảng `tails` + `lower_bound` ($O(n \log n)$) | $O(n \log n)$ |
| **LCS & Edit Distance** *(Hai chuỗi $A, B$)* | Nếu `A[i] == B[j]`: `dp[i][j] = 1 + dp[i-1][j-1]`<br>Ngược lại: `max(dp[i-1][j], dp[i][j-1])` (LCS) | $O(n \cdot m)$ |
| **Bitmask DP** *(TSP — Người du lịch, $N \le 20$)* | `dp[mask][u]`: chi phí nhỏ nhất thăm tập đỉnh `mask` và kết thúc tại `u` | $O(n^2 \cdot 2^n)$ |

---

## 3. Code mẫu chuẩn C++ (0/1 Knapsack & LIS $O(n \log n)$)

```cpp
#include <vector>
#include <algorithm>
using namespace std;

// 1. 0/1 Knapsack tối ưu bộ nhớ 1D O(W)
long long knapsack01(int W, const vector<int>& wt, const vector<long long>& val) {
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < (int)wt.size(); i++) {
        // BẮT BUỘC duyệt ngược để mỗi vật chỉ được dùng tối đa 1 lần
        for (int w = W; w >= wt[i]; w--) {
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
        }
    }
    return dp[W];
}

// 2. Longest Increasing Subsequence (LIS) trong O(n log n)
int lengthOfLIS(const vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x); // Đổi thành upper_bound nếu không giảm (<=)
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}
```
