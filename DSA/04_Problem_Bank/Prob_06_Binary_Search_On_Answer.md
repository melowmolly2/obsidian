---
type: problem
source: LeetCode #875 / CSES #1620
difficulty: Medium
pattern:
  - "[[Binary_Search_Two_Pointers_Sliding_Window]]"
status: need_review
next_review: 2026-12-24
tags:
  - dsa/problem
  - binary-search
  - binary-search-on-answer
---

# LeetCode 875 / CSES 1620 — Koko Eating Bananas & Factory Machines (Binary Search on Answer)

Quay lại: [[00_DSA_Master_Map]] | Chương: [[MOC_06_Algorithm_Paradigms]]

* **Link đề bài:** https://leetcode.com/problems/koko-eating-bananas/ | https://cses.fi/problemset/task/1620
* **Ràng buộc (Constraints):** $1 \le n \le 2 \cdot 10^5$, $1 \le t, k_i \le 10^9 \implies$ Đáp án có thể lên tới $10^{18}$, cần thuật toán $O(n \log(\text{MAX\_ANS}))$.

---

## 1. Dấu hiệu nhận diện Pattern
* Đề bài yêu cầu tìm **giá trị nhỏ nhất** (tốc độ ăn tối thiểu $k$, hoặc thời gian tối thiểu $T$) để hoàn thành toàn bộ công việc trong giới hạn cho trước.
* Nhận xét tính **đơn điệu**: Nếu tốc độ/thời gian $x$ đủ để hoàn thành công việc (`check(x) == true`), thì mọi giá trị $x' > x$ chắc chắn cũng hoàn thành được (`check(x') == true`). Hàm `check(x)` có dạng `False, False, ..., False, True, True, ...` $\implies$ **Binary Search on Answer**.

---

## 2. Tiến trình tối ưu tư duy
1. **Brute Force ($O(n \cdot \text{MAX})$):** Thử lần lượt từng giá trị đáp án từ `1` tăng dần cho tới khi thỏa mãn $\implies$ TLE vì đáp án lên tới $10^9$ (LeetCode 875) hoặc $10^{18}$ (CSES 1620).
2. **Optimal Approach ($O(n \log(\text{MAX}))$ thời gian, $O(1)$ không gian):**
   * Xác định khoảng tìm kiếm `[lo, hi]`:
     * Với *Koko Eating Bananas*: `lo = 1`, `hi = max(piles)`. Hàm `check(k)` tính tổng $\sum \lceil \text{pile}_i / k \rceil \le h$.
     * Với *Factory Machines*: `lo = 1`, `hi = min(k_i) * t` (lên tới $10^{18}$). Hàm `check(T)` tính tổng $\sum \lfloor T / k_i \rfloor \ge t$ (dừng sớm ngay khi tổng $\ge t$ để tránh tràn `long long`).
   * Mỗi lần `check(mid) == true`, lưu `ans = mid` và thu hẹp `hi = mid - 1` để tìm nghiệm nhỏ hơn.

---

## 3. Code hoàn chỉnh & Edge Cases

```cpp
#include <vector>
#include <algorithm>
using namespace std;

// 1. LeetCode 875: Koko Eating Bananas
int minEatingSpeed(const vector<int>& piles, int h) {
    int lo = 1, hi = *max_element(piles.begin(), piles.end());
    int ans = hi;

    auto canFinish = [&](int k) -> bool {
        long long hours = 0;
        for (int p : piles) {
            hours += (p + k - 1) / k; // Làm tròn lên ceil(p / k)
            if (hours > h) return false;
        }
        return true;
    };

    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (canFinish(mid)) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

// 2. CSES 1620: Factory Machines (Thời gian tối thiểu làm đủ t sản phẩm)
long long minProductionTime(const vector<long long>& machines, long long t) {
    long long lo = 1;
    long long hi = *min_element(machines.begin(), machines.end()) * t;
    long long ans = hi;

    auto canProduce = [&](long long timeLimit) -> bool {
        long long products = 0;
        for (long long k : machines) {
            products += timeLimit / k;
            if (products >= t) return true; // Dừng sớm tránh tràn long long!
        }
        return false;
    };

    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (canProduce(mid)) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}
```

```python
def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)
    ans = hi

    def can_finish(k: int) -> bool:
        return sum((p + k - 1) // k for p in piles) <= h

    while lo <= hi:
        mid = (lo + hi) // 2
        if can_finish(mid):
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans
```

* **Edge cases cần kiểm tra:** Tràn số nguyên khi tính tổng sản phẩm trong `canProduce` (bắt buộc dừng ngay khi `products >= t`), đặt `hi` đủ lớn (`1e18` cho CSES 1620), và chia làm tròn lên `(p + k - 1) / k` thay vì dùng số thực `ceil(p / (double)k)` để tránh sai số dấu phẩy động.
