---
type: concept
module: "[[MOC_05_Graphs]]"
status: learning
time_avg: "O(alpha(n))"
time_worst: "O(alpha(n))"
space: "O(n)"
tags:
  - dsa/concept
  - dsu
  - union-find
---

# Disjoint Set Union (DSU / Union-Find)

Quay lại: [[MOC_05_Graphs]] | Tiếp theo: [[Graph_Traversals_and_TopoSort]]

> [!abstract] Định nghĩa cốt lõi
> **DSU (Union-Find)** quản lý một tập các phần tử được phân hoạch thành nhiều tập hợp rời nhau, hỗ trợ hai thao tác cực nhanh: kiểm tra hai phần tử có cùng nhóm không (`find`) và gộp hai nhóm lại (`unite`) trong thời gian gần như hằng số **$O(\alpha(n))$** ($\alpha(n) \le 4$ với mọi $n$ thực tế).

---

## 1. Hai kỹ thuật tối ưu bắt buộc

1. **Path Compression (Nén đường đi):** Khi gọi `find(u)`, gán trực tiếp `parent[u] = find(parent[u])` để mọi nút dọc đường đi trỏ thẳng lên gốc đại diện.
2. **Union by Size / Rank:** Khi gộp hai cây, luôn nối gốc của cây có kích thước (hoặc chiều cao) nhỏ hơn vào gốc của cây lớn hơn để tránh làm tăng chiều cao cây.

---

## 2. Code mẫu chuẩn C++ & Python

```cpp
#include <vector>
#include <numeric>
using namespace std;

struct DSU {
    vector<int> parent, sz;
    int components;

    DSU(int n) : parent(n + 1), sz(n + 1, 1), components(n) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int v) {
        if (v == parent[v]) return v;
        return parent[v] = find(parent[v]); // Path compression
    }

    bool unite(int a, int b) {
        a = find(a);
        b = find(b);
        if (a == b) return false; // Đã cùng thành phần liên thông (có chu trình nếu thêm cạnh)
        if (sz[a] < sz[b]) swap(a, b); // Union by size
        parent[b] = a;
        sz[a] += sz[b];
        components--;
        return true;
    }
};
```

```python
class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n + 1))
        self.sz = [1] * (n + 1)
        self.components = n

    def find(self, v: int) -> int:
        if v != self.parent[v]:
            self.parent[v] = self.find(self.parent[v])
        return self.parent[v]

    def unite(self, a: int, b: int) -> bool:
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.sz[a] < self.sz[b]:
            a, b = b, a
        self.parent[b] = a
        self.sz[a] += self.sz[b]
        self.components -= 1
        return True
```

---

## 3. Ứng dụng tiêu biểu
* Thuật toán **Kruskal** tìm cây khung nhỏ nhất ([[Shortest_Paths_and_MST]]).
* Kiểm tra tính liên thông động (Dynamic Connectivity) khi thêm cạnh dần vào đồ thị.
* Phát hiện chu trình trên đồ thị vô hướng.
