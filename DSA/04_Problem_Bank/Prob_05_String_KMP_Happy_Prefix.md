---
type: problem
source: LeetCode #1392 / CSES #1753
difficulty: Hard
pattern:
  - "[[String_Matching_Algorithms]]"
status: need_review
next_review: 2026-12-23
tags:
  - dsa/problem
  - strings
  - kmp
  - z-algorithm
---

# LeetCode 1392 / CSES 1753 — Longest Happy Prefix & String Matching (KMP)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_07_Advanced_Strings]]

* **Link đề bài:** https://leetcode.com/problems/longest-happy-prefix/ | https://cses.fi/problemset/task/1753
* **Ràng buộc (Constraints):** $1 \le |s|, |p| \le 10^6 \implies$ Cần thuật toán tuyến tính $O(n + m)$.

---

## 1. Dấu hiệu nhận diện Pattern
* Đề bài yêu cầu tìm **tiền tố thực sự dài nhất cũng đồng thời là hậu tố** của chuỗi $s$ (Longest Happy Prefix), hoặc đếm số lần xuất hiện của xâu mẫu $p$ trong văn bản $t$ với độ dài lên tới $10^6$.
* Vét cạn so sánh từng vị trí tốn $O(n^2)$ hoặc $O(n \cdot m)$ (TLE) $\implies$ Áp dụng trực tiếp **Hàm tiền tố KMP (Prefix Function $\pi$)**.

---

## 2. Tiến trình tối ưu tư duy
1. **Brute Force ($O(n^2)$):** Thử mọi độ dài $L$ từ $n - 1$ về $1$ và so sánh từng ký tự của `s.substr(0, L)` với `s.substr(n - L, L)` $\implies$ TLE với $n = 10^6$.
2. **Optimal Approach ($O(n)$ thời gian, $O(n)$ không gian):**
   * Xây dựng mảng $\pi[0 \dots n-1]$, trong đó $\pi[i]$ là độ dài tiền tố thực sự dài nhất trùng với hậu tố của đoạn con $s[0 \dots i]$.
   * Với bài **Longest Happy Prefix**, đáp án chính là `s.substr(0, pi[n - 1])`.
   * Với bài **String Matching (CSES 1753)**, ghép chuỗi `combined = p + '#' + t`, số vị trí $i > |p|$ có $\pi[i] == |p|$ chính là số lần $p$ xuất hiện trong $t$.

---

## 3. Code hoàn chỉnh & Edge Cases

```cpp
#include <string>
#include <vector>
using namespace std;

vector<int> buildPrefixFunction(const string& s) {
    int n = s.size();
    vector<int> pi(n, 0);
    for (int i = 1; i < n; i++) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) {
            j = pi[j - 1];
        }
        if (s[i] == s[j]) j++;
        pi[i] = j;
    }
    return pi;
}

// Bài 1: Longest Happy Prefix (LeetCode 1392)
string longestPrefix(const string& s) {
    vector<int> pi = buildPrefixFunction(s);
    return s.substr(0, pi.back());
}

// Bài 2: Đếm số lần xuất hiện của pattern p trong text t (CSES 1753)
int countOccurrences(const string& text, const string& pattern) {
    string combined = pattern + '#' + text;
    vector<int> pi = buildPrefixFunction(combined);
    int m = pattern.size(), count = 0;
    for (int i = m + 1; i < (int)combined.size(); i++) {
        if (pi[i] == m) count++;
    }
    return count;
}
```

```python
def build_prefix_function(s: str) -> list[int]:
    n = len(s)
    pi = [0] * n
    for i in range(1, n):
        j = pi[i - 1]
        while j > 0 and s[i] != s[j]:
            j = pi[j - 1]
        if s[i] == s[j]:
            j += 1
        pi[i] = j
    return pi

def longest_prefix(s: str) -> str:
    pi = build_prefix_function(s)
    return s[:pi[-1]]

def count_occurrences(text: str, pattern: str) -> int:
    combined = pattern + "#" + text
    pi = build_prefix_function(combined)
    m = len(pattern)
    return sum(1 for val in pi[m + 1:] if val == m)
```

* **Edge cases cần kiểm tra:** Chuỗi độ dài $1$ (phải trả về chuỗi rỗng `""` vì yêu cầu *tiền tố thực sự* có độ dài $< n$), chuỗi toàn ký tự giống nhau `"aaaa"` (trả về `"aaa"`), ký tự phân cách `'#'` không được xuất hiện trong bảng chữ cái của đầu vào.
