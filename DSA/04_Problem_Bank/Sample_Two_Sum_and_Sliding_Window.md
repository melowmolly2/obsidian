---
type: problem
source: LeetCode #3
difficulty: Medium
pattern:
  - "[[Binary_Search_Two_Pointers_Sliding_Window]]"
  - "[[Hash_Tables]]"
status: need_review
next_review: 2026-12-18
tags:
  - dsa/problem
  - sliding-window
---

# LeetCode 3 — Longest Substring Without Repeating Characters

Quay lại: [[00_DSA_Master_Map]]

* **Link đề bài:** https://leetcode.com/problems/longest-substring-without-repeating-characters/
* **Ràng buộc (Constraints):** $0 \le |s| \le 5 \cdot 10^4 \implies$ Cần thuật toán $O(n)$ hoặc $O(n \log n)$.

---

## 1. Dấu hiệu nhận diện Pattern
* Đề bài yêu cầu tìm **xâu con liên tiếp (substring)** dài nhất thỏa mãn điều kiện không chứa ký tự lặp lại $\implies$ Dấu hiệu kinh điển của **Sliding Window co giãn** kết hợp **Hash Table / Mảng đánh dấu vị trí gần nhất**.

---

## 2. Tiến trình tối ưu tư duy
1. **Brute Force ($O(n^3)$ hoặc $O(n^2)$):** Thử mọi cặp chỉ số $(i, j)$ và kiểm tra xem đoạn $s[i \dots j]$ có ký tự trùng hay không $\implies$ TLE với $n = 5 \cdot 10^4$.
2. **Optimal Approach ($O(n)$ thời gian, $O(1)$ không gian với bảng ASCII 128):**
   * Dùng hai con trỏ `left` và `right` duy trì cửa sổ không chứa ký tự trùng.
   * Mảng `lastSeen[128]` lưu chỉ số xuất hiện gần nhất của từng ký tự.
   * Khi `s[right]` đã xuất hiện bên trong cửa sổ hiện tại (`lastSeen[s[right]] >= left`), nhảy thẳng `left = lastSeen[s[right]] + 1`.

---

## 3. Code hoàn chỉnh & Edge Cases

```cpp
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int lengthOfLongestSubstring(string s) {
    vector<int> lastSeen(128, -1);
    int left = 0, maxLen = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        unsigned char c = s[right];
        if (lastSeen[c] >= left) {
            left = lastSeen[c] + 1;
        }
        lastSeen[c] = right;
        maxLen = max(maxLen, right - left + 1);
    }
    return maxLen;
}
```

```python
def length_of_longest_substring(s: str) -> int:
    last_seen = {}
    left = 0
    max_len = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        max_len = max(max_len, right - left + 1)
    return max_len
```

* **Edge cases cần kiểm tra:** Chuỗi rỗng `""` (trả về `0`), chuỗi toàn ký tự giống nhau `"bbbb"` (trả về `1`), chuỗi chứa dấu cách và ký tự đặc biệt.
