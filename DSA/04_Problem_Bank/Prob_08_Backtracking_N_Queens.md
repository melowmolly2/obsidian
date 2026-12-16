---
type: problem
source: LeetCode #51 / CSES #1624
difficulty: Hard
pattern:
  - "[[Backtracking]]"
status: need_review
next_review: 2026-12-26
tags:
  - dsa/problem
  - backtracking
  - pruning
---

# LeetCode 51 / CSES 1624 — N-Queens & Chessboard and Queens (Quay lui & Cắt tỉa $O(1)$)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_06_Algorithm_Paradigms]]

* **Link đề bài:** https://leetcode.com/problems/n-queens/ | https://cses.fi/problemset/task/1624
* **Ràng buộc (Constraints):** $1 \le n \le 9$ (LeetCode) hoặc $n = 8$ có ô bị khóa `*` (CSES) $\implies$ Độ phức tạp $O(n!)$ với cắt tỉa nhánh cận.

---

## 1. Dấu hiệu nhận diện Pattern
* Đặt $n$ quân hậu lên bàn cờ $n \times n$ sao cho không quân nào ăn nhau (khác hàng, khác cột, khác hai đường chéo) và liệt kê tất cả cấu hình / đếm số cách đặt $\implies$ **Backtracking trên từng hàng `row` từ `0` đến `n - 1`**.

---

## 2. Tiến trình tối ưu tư duy
1. **Brute Force ($O(n^2 \text{ choose } n)$):** Chọn $n$ ô bất kỳ trong $n^2$ ô rồi kiểm tra toàn bàn cờ $\implies$ quá chậm.
2. **Optimal Approach ($O(n!)$ thời gian, $O(n)$ không gian — Kiểm tra xung đột trong $O(1)$):**
   * Mỗi hàng `r` đặt đúng 1 quân hậu $\implies$ thử từng cột `c` từ `0` đến `n - 1`.
   * Dùng 3 mảng đánh dấu `bool` (hoặc 3 biến Bitmask) để kiểm tra hợp lệ trong **$O(1)$**:
     * **Cột:** `col[c]`
     * **Đường chéo chính (`r - c = const`):** `diag1[r - c + n - 1]`
     * **Đường chéo phụ (`r + c = const`):** `diag2[r + c]`
   * Áp dụng đúng khuôn mẫu: **Choose** (đánh dấu 3 mảng) $\to$ **Explore** (`dfs(r + 1)`) $\to$ **Unchoose** (bỏ đánh dấu 3 mảng).

---

## 3. Code hoàn chỉnh & Edge Cases

```cpp
#include <vector>
#include <string>
using namespace std;

// LeetCode 51: Liệt kê tất cả cấu hình N-Queens
vector<vector<string>> solveNQueens(int n) {
    vector<vector<string>> res;
    vector<string> board(n, string(n, '.'));
    vector<bool> col(n, false), diag1(2 * n - 1, false), diag2(2 * n - 1, false);

    auto backtrack = [&](auto& self, int r) -> void {
        if (r == n) {
            res.push_back(board);
            return;
        }
        for (int c = 0; c < n; c++) {
            int d1 = r - c + n - 1;
            int d2 = r + c;
            if (col[c] || diag1[d1] || diag2[d2]) continue;

            // 1. Choose
            board[r][c] = 'Q';
            col[c] = diag1[d1] = diag2[d2] = true;

            // 2. Explore
            self(self, r + 1);

            // 3. Unchoose
            board[r][c] = '.';
            col[c] = diag1[d1] = diag2[d2] = false;
        }
    };

    backtrack(backtrack, 0);
    return res;
}
```

```python
def solve_n_queens(n: int) -> list[list[str]]:
    res = []
    board = [["."] * n for _ in range(n)]
    cols = set()
    diag1 = set()  # r - c
    diag2 = set()  # r + c

    def backtrack(r: int) -> None:
        if r == n:
            res.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2:
                continue
            cols.add(c)
            diag1.add(r - c)
            diag2.add(r + c)
            board[r][c] = "Q"

            backtrack(r + 1)

            board[r][c] = "."
            cols.remove(c)
            diag1.remove(r - c)
            diag2.remove(r + c)

    backtrack(0)
    return res
```

* **Edge cases cần kiểm tra:** $n = 1$ (có 1 nghiệm `[["Q"]]`), $n = 2$ và $n = 3$ (vô nghiệm `[]`), và biến thể CSES 1624 có ô cấm `'*'` (chỉ cần thêm điều kiện `if (grid[r][c] == '*') continue;`).
