---
type: concept
module: "[[MOC_04_Trees_Heaps]]"
status: learning
time_avg: "O(1) peek / O(log n) push-pop"
time_worst: "O(log n)"
space: "O(n)"
tags:
  - dsa/concept
  - heap
  - priority-queue
---

# Đống nhị phân (Binary Heap) & Hàng đợi ưu tiên

Trước: [[Balanced_Trees_AVL_RedBlack]] | Quay lại: [[MOC_04_Trees_Heaps]] | Tiếp theo: [[Trie_and_Segment_Fenwick_Trees]]

> [!abstract] Định nghĩa cốt lõi
> **Binary Heap** là một **cây nhị phân hoàn chỉnh (Complete Binary Tree)** thỏa mãn tính chất đống: nút cha luôn lớn hơn hoặc bằng nút con (**Max-Heap**) hoặc nhỏ hơn hoặc bằng nút con (**Min-Heap**). Nhờ tính hoàn chỉnh, Heap được lưu gọn trên **mảng 1 chiều** không cần con trỏ.

---

## 1. Ánh xạ chỉ số trên mảng (0-indexed) & Cơ chế Swim / Sink

![[viz_dsa_minheap_array.png]]
*Biểu diễn song song Min-Heap dưới dạng cây nhị phân đầy đủ và mảng 0-indexed.*

```mermaid
flowchart TD
    subgraph Tree["Biểu diễn logic: Max-Heap (Cây nhị phân hoàn chỉnh)"]
        N0["[0] 90"] --> N1["[1] 75"]
        N0 --> N2["[2] 80"]
        N1 --> N3["[3] 40"]
        N1 --> N4["[4] 60"]
        N2 --> N5["[5] 50"]
        N2 --> N6["[6] 30"]
        N6 -. "swim (đẩy lên khi thêm mới)" .-> N2
        N0 -. "sink (đẩy xuống khi pop đỉnh)" .-> N2
    end
```

Với nút ở chỉ số $i$ trên mảng `heap[]`:
* **Nút cha (Parent):** $\lfloor (i - 1) / 2 \rfloor$
* **Con trái (Left Child):** $2i + 1$
* **Con phải (Right Child):** $2i + 2$

| Thao tác | Độ phức tạp | Cơ chế hoạt động |
| :--- | :---: | :--- |
| Lấy cực trị (`top` / `peek`) | $O(1)$ | Trả về `heap[0]` |
| Thêm phần tử (`push`) | $O(\log n)$ | Đưa vào cuối mảng rồi đẩy lên (`swim` / `sift-up`) |
| Xóa cực trị (`pop`) | $O(\log n)$ | Đưa phần tử cuối lên đỉnh `heap[0]`, giảm size rồi đẩy xuống (`sink` / `sift-down`) |
| Xây dựng Heap từ mảng (`heapify`) | **$O(n)$** | Chạy `sink` từ nút không phải lá cuối cùng ($\lfloor n/2 \\rfloor - 1$) ngược về `0` |

---

## 2. Hai khuôn mẫu phỏng vấn dùng Heap

1. **Top-$K$ phần tử lớn nhất:** Duy trì một **Min-Heap** kích thước đúng bằng $K$. Nếu phần tử mới lớn hơn đỉnh Min-Heap thì `pop` đỉnh và `push` phần tử mới vào $\implies$ $O(n \log K)$ thời gian, $O(K)$ bộ nhớ.
2. **Tìm trung vị (Median) của luồng dữ liệu động:** Dùng 2 Heap: một **Max-Heap** lưu nửa nhỏ hơn và một **Min-Heap** lưu nửa lớn hơn, giữ chênh lệch kích thước tối đa bằng $1$.

---

## 3. Code mẫu C++ & Python

```cpp
#include <queue>
#include <vector>
using namespace std;

// C++ mặc định priority_queue là Max-Heap
priority_queue<int> max_pq;

// Khai báo Min-Heap trong C++
priority_queue<int, vector<int>, greater<int>> min_pq;

// Tự cài đặt hàm sink (sift-down) cho Max-Heap 0-indexed
void sink(vector<int>& a, int n, int i) {
    while (true) {
        int largest = i;
        int l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && a[l] > a[largest]) largest = l;
        if (r < n && a[r] > a[largest]) largest = r;
        if (largest == i) break;
        swap(a[i], a[largest]);
        i = largest;
    }
}
```

```python
import heapq

# Python heapq mặc định là Min-Heap
min_pq = []
heapq.heappush(min_pq, 5)
smallest = heapq.heappop(min_pq)

# Muốn dùng Max-Heap trong Python: đổi dấu giá trị (-x)
max_pq = []
heapq.heappush(max_pq, -5)
largest = -heapq.heappop(max_pq)
```
