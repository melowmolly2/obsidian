---
type: concept
module: "[[MOC_07_Advanced_Strings]]"
status: learning
time_avg: "O(n + m)"
time_worst: "O(n + m)"
space: "O(n + m)"
tags:
  - dsa/concept
  - strings
  - kmp
  - z-algorithm
  - rolling-hash
---

# So khớp chuỗi tối ưu: KMP, Z-Algorithm & Rolling Hash

Quay lại: [[MOC_07_Advanced_Strings]]

> [!abstract] Định nghĩa cốt lõi
> Các thuật toán **KMP**, **Z-Algorithm** và **Rabin-Karp (Rolling Hash)** tìm mọi lần xuất hiện của xâu mẫu $P$ (độ dài $m$) trong văn bản $T$ (độ dài $n$) trong thời gian tuyến tính **$O(n + m)$**, tránh quay lui dư thừa như vét cạn $O(n \cdot m)$.

---

## 1. So sánh 3 thuật toán

| Thuật toán | Ý tưởng cốt lõi | Độ phức tạp | Điểm mạnh nhất |
| :--- | :--- | :---: | :--- |
| **KMP (Prefix Function)** | Mảng $\pi[i]$ lưu độ dài tiền tố thực sự dài nhất trùng với hậu tố của $S[0 \dots i]$. | $O(n + m)$ | Xử lý luồng ký tự trực tuyến (streaming), tìm chu kỳ xâu: $n - \pi[n-1]$. |
| **Z-Algorithm** | Mảng $Z[i]$ lưu độ dài tiền tố chung dài nhất giữa $S$ và $S[i \dots n-1]$. | $O(n + m)$ | Code cực ngắn, dễ suy luận cho các bài ghép tiền tố–hậu tố. |
| **Rabin-Karp (Rolling Hash)** | Biểu diễn xâu như số hệ cơ số $B$ modulo $M$, trượt cửa sổ trong $O(1)$. | $O(n + m)$ | So sánh 2 xâu con bất kỳ trong $O(1)$, kết hợp Binary Search tìm LCP. |

---

## 2. Code mẫu chuẩn C++ (Prefix Function KMP & Z-Function)

```cpp
#include <vector>
#include <string>
using namespace std;

// 1. Hàm tiền tố KMP (Prefix Function)
vector<int> prefixFunction(const string& s) {
    int n = s.size();
    vector<int> pi(n, 0);
    for (int i = 1; i < n; i++) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) j++;
        pi[i] = j;
    }
    return pi;
}

// Tìm tất cả vị trí xuất hiện của pattern p trong text t bằng chuỗi gộp p + '#' + t
vector<int> kmpSearch(const string& text, const string& pattern) {
    string combined = pattern + '#' + text;
    vector<int> pi = prefixFunction(combined);
    vector<int> positions;
    int m = pattern.size();
    for (int i = m + 1; i < (int)combined.size(); i++) {
        if (pi[i] == m) positions.push_back(i - 2 * m); // Chỉ số bắt đầu trong text (0-indexed)
    }
    return positions;
}

// 2. Z-Function
vector<int> zFunction(const string& s) {
    int n = s.size();
    vector<int> z(n, 0);
    int l = 0, r = 0;
    for (int i = 1; i < n; i++) {
        if (i < r) z[i] = min(r - i, z[i - l]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] > r) { l = i; r = i + z[i]; }
    }
    return z;
}

// 3. Rabin-Karp Double Rolling Hash (So khớp xâu con [l, r] trong O(1))
struct DoubleHash {
    static const long long M1 = 1000000007LL, M2 = 1000000009LL;
    static const long long B = 311;
    vector<long long> p1, p2, h1, h2;

    DoubleHash(const string& s) {
        int n = s.size();
        p1.assign(n + 1, 1); p2.assign(n + 1, 1);
        h1.assign(n + 1, 0); h2.assign(n + 1, 0);
        for (int i = 0; i < n; i++) {
            p1[i + 1] = (p1[i] * B) % M1;
            p2[i + 1] = (p2[i] * B) % M2;
            h1[i + 1] = (h1[i] * B + (unsigned char)s[i]) % M1;
            h2[i + 1] = (h2[i] * B + (unsigned char)s[i]) % M2;
        }
    }

    // Lấy cặp mã băm của đoạn s[l..r] (0-indexed, inclusive) trong O(1)
    pair<long long, long long> getHash(int l, int r) const {
        long long x1 = (h1[r + 1] - h1[l] * p1[r - l + 1]) % M1;
        long long x2 = (h2[r + 1] - h2[l] * p2[r - l + 1]) % M2;
        if (x1 < 0) x1 += M1;
        if (x2 < 0) x2 += M2;
        return {x1, x2};
    }
};
```
