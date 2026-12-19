---
type: concept
module: "[[MOC_04_Trees_Heaps]]"
status: learning
time_avg: "O(log n)"
time_worst: "O(log n)"
space: "O(n)"
tags:
  - dsa/concept
  - avl-tree
  - red-black-tree
  - b-tree
  - balanced-tree
---

# Cây cân bằng tự động: AVL, Red-Black & B-Tree (Full Code)

Trước: [[Binary_Trees_and_BST]] | Quay lại: [[MOC_04_Trees_Heaps]] | Tiếp theo: [[Heaps_and_Priority_Queues]]

> [!abstract] Định nghĩa cốt lõi
> **Cây cân bằng tự động** tự tái cấu trúc thông qua các **phép xoay (Rotations)** hoặc **tách/gộp nút (Split/Merge)** sau mỗi lần chèn hoặc xóa để đảm bảo chiều cao cây luôn bị chặn ở mức $h = O(\log n)$, triệt tiêu trường hợp suy biến $O(n)$ của BST thường.

---

## 1. Cây AVL (Adelson-Velsky & Landis)

![[viz_dsa_avl_rotations.png]]
*Minh họa phép xoay cân bằng cây AVL: xoay đơn phải (LL → Right Rotate) và xoay kép (LR → Left Rotate con trái, rồi Right Rotate gốc).*

```mermaid
flowchart TD
    U["Nút mất cân bằng |BF| > 1"] --> L["Lệch Trái (BF > +1)"]
    U --> R["Lệch Phải (BF < -1)"]
    L --> LL["Case LL: Chèn vào Trái-Trái<br/>-> Xoay Phải đơn"]
    L --> LR["Case LR: Chèn vào Trái-Phải<br/>-> Xoay Trái con, rồi Xoay Phải gốc"]
    R --> RR["Case RR: Chèn vào Phải-Phải<br/>-> Xoay Trái đơn"]
    R --> RL["Case RL: Chèn vào Phải-Trái<br/>-> Xoay Phải con, rồi Xoay Trái gốc"]
```

* **Bất biến cân bằng:** Tại mọi nút $u$, hệ số cân bằng $\text{BF}(u) = \text{height}(u.\text{left}) - \text{height}(u.\text{right}) \in \{-1, 0, +1\}$.
* **4 trường hợp mất cân bằng & cách xoay:**

| Trường hợp | Điều kiện nhận diện tại nút mất cân bằng $z$ | Hành động sửa |
| :--- | :--- | :--- |
| **Left-Left (LL)** | $\text{BF}(z) > 1$ và $\text{BF}(z.\text{left}) \ge 0$ | Xoay phải đơn tại $z$ (`rotateRight(z)`) |
| **Right-Right (RR)** | $\text{BF}(z) < -1$ và $\text{BF}(z.\text{right}) \le 0$ | Xoay trái đơn tại $z$ (`rotateLeft(z)`) |
| **Left-Right (LR)** | $\text{BF}(z) > 1$ và $\text{BF}(z.\text{left}) < 0$ | Xoay trái tại $z.\text{left}$, sau đó xoay phải tại $z$ |
| **Right-Left (RL)** | $\text{BF}(z) < -1$ và $\text{BF}(z.\text{right}) > 0$ | Xoay phải tại $z.\text{right}$, sau đó xoay trái tại $z$ |

### Trực quan hóa phép xoay phải & xoay trái (Chú ý cây con $T_2$ đổi cha)

```mermaid
flowchart LR
    subgraph Before["Trước khi Xoay Phải (LL)"]
        Y1(("y")) --> X1(("x"))
        Y1 --> T3_1["T3"]
        X1 --> T1_1["T1"]
        X1 --> T2_1["T2"]
    end

    Before -- "rotateRight(y) / rotateLeft(x)" --> After

    subgraph After["Sau khi Xoay Phải (Cân bằng)"]
        X2(("x")) --> T1_2["T1"]
        X2 --> Y2(("y"))
        Y2 --> T2_2["T2"]
        Y2 --> T3_2["T3"]
    end
```

### Code cài đặt đầy đủ 4 phép xoay & Chèn AVL (C++)

```cpp
#include <algorithm>
using namespace std;

struct AVLNode {
    int key, height;
    AVLNode *left, *right;
    AVLNode(int k) : key(k), height(1), left(nullptr), right(nullptr) {}
};

int h(AVLNode* n) { return n ? n->height : 0; }
int getBalance(AVLNode* n) { return n ? h(n->left) - h(n->right) : 0; }

// Xoay phải tại nút y
AVLNode* rotateRight(AVLNode* y) {
    AVLNode* x = y->left;
    AVLNode* T2 = x->right;
    x->right = y;
    y->left = T2;
    y->height = 1 + max(h(y->left), h(y->right));
    x->height = 1 + max(h(x->left), h(x->right));
    return x;
}

// Xoay trái tại nút x
AVLNode* rotateLeft(AVLNode* x) {
    AVLNode* y = x->right;
    AVLNode* T2 = y->left;
    y->left = x;
    x->right = T2;
    x->height = 1 + max(h(x->left), h(x->right));
    y->height = 1 + max(h(y->left), h(y->right));
    return y;
}

AVLNode* insertAVL(AVLNode* node, int key) {
    if (!node) return new AVLNode(key);
    if (key < node->key) node->left = insertAVL(node->left, key);
    else if (key > node->key) node->right = insertAVL(node->right, key);
    else return node; // Không chèn khóa trùng

    node->height = 1 + max(h(node->left), h(node->right));
    int bf = getBalance(node);

    // 1. Left-Left
    if (bf > 1 && key < node->left->key) return rotateRight(node);
    // 2. Right-Right
    if (bf < -1 && key > node->right->key) return rotateLeft(node);
    // 3. Left-Right
    if (bf > 1 && key > node->left->key) {
        node->left = rotateLeft(node->left);
        return rotateRight(node);
    }
    // 4. Right-Left
    if (bf < -1 && key < node->right->key) {
        node->right = rotateRight(node->right);
        return rotateLeft(node);
    }
    return node;
}
```

---

## 2. Cây Đỏ-Đen (Red-Black Tree)

### 5 bất biến của Red-Black Tree
1. Mỗi nút có màu **Đỏ (Red)** hoặc **Đen (Black)**.
2. Nút gốc (Root) luôn màu **Đen**.
3. Mọi nút lá `NIL` đều màu **Đen**.
4. Nút **Đỏ** không thể có con màu **Đỏ** (không có 2 nút đỏ liên tiếp).
5. Mọi đường đi từ một nút bất kỳ tới các lá `NIL` hậu duệ đều chứa **cùng số lượng nút Đen** (Black-Height).

$\implies$ Đường đi dài nhất (xen kẽ Đen–Đỏ) không bao giờ vượt quá **2 lần** đường đi ngắn nhất (toàn Đen), đảm bảo $h \le 2 \log_2(n + 1) = O(\log n)$.

---

## 3. Cây B-Tree & B+ Tree (Cấu trúc chỉ mục CSDL)

![[viz_csdl_bplustree.png]]
*Cấu trúc chỉ mục Cây B+ (B+ Tree) với danh sách liên kết hai chiều ở tầng lá giúp duyệt miền (Range Query) hiệu quả.*

* **B-Tree bậc $m$ (hoặc bậc tối thiểu $t$):**
  * Mọi nút lá đều nằm ở **cùng một độ sâu** (cân bằng tuyệt đối).
  * Mỗi nút (trừ gốc) chứa từ $t - 1$ đến $2t - 1$ khóa (đã sắp xếp) và có từ $t$ đến $2t$ con.
  * **Thao tác Chèn (Preemptive Split):** Khi đi từ gốc xuống gặp nút đã đầy ($2t - 1$ khóa), tách đôi nút đó thành hai nút mỗi nút $t - 1$ khóa và đẩy khóa trung vị lên nút cha.
* **Khác biệt của B+ Tree:** Dữ liệu thực sự chỉ nằm ở **tầng lá**, các nút lá nối với nhau thành danh sách liên kết đôi để duyệt phạm vi (`WHERE id BETWEEN 10 AND 500`) cực nhanh mà không cần quay ngược lên cây.

### Bảng so sánh tổng hợp

| Tiêu chí | AVL Tree | Red-Black Tree | B-Tree / B+ Tree |
| :--- | :--- | :--- | :--- |
| **Độ cân bằng** | Cân bằng nghiêm ngặt ($h \le 1.44 \log_2 n$) | Cân bằng lỏng hơn ($h \le 2 \log_2 n$) | Cây nhiều nhánh cân bằng tuyệt đối |
| **Tốc độ tìm kiếm** | Nhanh hơn một chút | Nhanh ($O(\log n)$) | Tối ưu cho đọc/ghi đĩa (giảm Disk I/O) |
| **Tốc độ chèn / xóa** | Chậm hơn (nhiều phép xoay hơn) | Nhanh hơn (tối đa 2–3 phép xoay) | Tối ưu theo block bộ nhớ |
| **Ứng dụng thực tế** | Hệ thống đọc nhiều, ít ghi | `std::map`, `std::set` (C++), `TreeMap` (Java) | Hệ quản trị CSDL (MySQL InnoDB, PostgreSQL) |
