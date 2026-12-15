---
type: concept
module: "[[MOC_06_Algorithm_Paradigms]]"
status: learning
time_avg: "O(2^n) / O(n!)"
time_worst: "O(2^n) / O(n!)"
space: "O(n)"
tags:
  - dsa/concept
  - backtracking
---

# Quay lui & Nhánh cận (Backtracking & Pruning)

Trước: [[Greedy_and_Divide_Conquer]] | Quay lại: [[MOC_06_Algorithm_Paradigms]] | Tiếp theo: [[Dynamic_Programming]]

> [!abstract] Định nghĩa cốt lõi
> **Quay lui (Backtracking)** là kỹ thuật duyệt cây không gian trạng thái theo chiều sâu (DFS): thử từng lựa chọn khả dĩ, đi sâu xuống nhánh con, và **hoàn trả trạng thái (undo)** ngay khi nhánh đó chạm đích hoặc vi phạm điều kiện (**cắt tỉa — Pruning**).

---

## 1. Khuôn mẫu chuẩn 3 bước (`Choose -> Explore -> Unchoose`)

```cpp
#include <vector>
#include <algorithm>
using namespace std;

// Ví dụ 1: Sinh tất cả tập con không trùng lặp (Subsets II - mảng có phần tử giống nhau)
void backtrackSubsets(int start, const vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path);
    for (int i = start; i < (int)nums.size(); i++) {
        // Cắt tỉa nhánh trùng tại cùng một tầng đệ quy
        if (i > start && nums[i] == nums[i - 1]) continue;

        path.push_back(nums[i]);                    // 1. Choose
        backtrackSubsets(i + 1, nums, path, res);   // 2. Explore
        path.pop_back();                            // 3. Unchoose
    }
}

// Ví dụ 2: Sinh tất cả hoán vị của mảng phân biệt
void backtrackPermute(const vector<int>& nums, vector<bool>& used, vector<int>& path, vector<vector<int>>& res) {
    if (path.size() == nums.size()) {
        res.push_back(path);
        return;
    }
    for (int i = 0; i < (int)nums.size(); i++) {
        if (used[i]) continue;
        used[i] = true;
        path.push_back(nums[i]);
        backtrackPermute(nums, used, path, res);
        path.pop_back();
        used[i] = false;
    }
}
```

---

## 2. Ba kỹ thuật cắt tỉa (Pruning) tăng tốc độ thực tế
1. **Sắp xếp mảng đầu vào trước:** Giúp nhóm các phần tử trùng nhau lại gần nhau (`if (i > start && nums[i] == nums[i-1]) continue;`) và dừng sớm vòng lặp khi vượt ngưỡng (`if (sum + nums[i] > target) break;`).
2. **Đánh dấu bằng mảng `bool` hoặc Bitmask trong $O(1)$:** Thay vì tìm kiếm tuyến tính trên `path` hiện tại (ví dụ: kiểm tra cột, đường chéo chính `r - c + n`, đường chéo phụ `r + c` trong bài toán **N-Queens**).
3. **Nhánh cận (Branch and Bound):** Nếu giá trị tốt nhất lý tưởng còn lại của nhánh hiện tại vẫn tệ hơn kỷ lục `best` đã tìm được $\implies$ cắt bỏ ngay lập tức.
