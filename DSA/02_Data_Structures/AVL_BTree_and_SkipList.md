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
  - b-tree
  - skip-list
---

# Cài đặt AVL Tree, B-Tree & Skip List

Trước: [[Balanced_Trees_AVL_RedBlack]] | Quay lại: [[MOC_04_Trees_Heaps]] | Tiếp theo: [[Heaps_and_Priority_Queues]]

> [!abstract] Định nghĩa cốt lõi
> Bổ sung chi tiết cài đặt mã nguồn cho **cây AVL** (4 phép xoay cân bằng chiều cao), cấu trúc phân tách/gộp nút của **B-Tree** (tối ưu truy xuất đĩa/CSDL), và **Skip List** (cấu trúc danh sách liên kết nhiều tầng xác suất đạt $O(\log n)$ trung bình mà không cần xoay cây).

---

## 1. Cài đặt đầy đủ AVL Tree (Chèn & 4 phép xoay C++)

```cpp
#include <algorithm>
using namespace std;

struct AVLNode {
    int key, height;
    AVLNode *left, *right;
    AVLNode(int k) : key(k), height(1), left(nullptr), right(nullptr) {}
};

int getHeight(AVLNode* n) { return n ? n->height : 0; }
int getBalance(AVLNode* n) { return n ? getHeight(n->left) - getHeight(n->right) : 0; }

void updateHeight(AVLNode* n) {
    if (n) n->height = 1 + max(getHeight(n->left), getHeight(n->right));
}

// Xoay phải đơn (Right Rotation)
AVLNode* rotateRight(AVLNode* y) {
    AVLNode* x = y->left;
    AVLNode* T2 = x->right;
    x->right = y;
    y->left = T2;
    updateHeight(y);
    updateHeight(x);
    return x;
}

// Xoay trái đơn (Left Rotation)
AVLNode* rotateLeft(AVLNode* x) {
    AVLNode* y = x->right;
    AVLNode* T2 = y->left;
    y->left = x;
    x->right = T2;
    updateHeight(x);
    updateHeight(y);
    return y;
}

AVLNode* insertAVL(AVLNode* node, int key) {
    if (!node) return new AVLNode(key);
    if (key < node->key) node->left = insertAVL(node->left, key);
    else if (key > node->key) node->right = insertAVL(node->right, key);
    else return node; // Không chèn khóa trùng

    updateHeight(node);
    int bf = getBalance(node);

    // 1. Left-Left (LL)
    if (bf > 1 && key < node->left->key)
        return rotateRight(node);
    // 2. Right-Right (RR)
    if (bf < -1 && key > node->right->key)
        return rotateLeft(node);
    // 3. Left-Right (LR)
    if (bf > 1 && key > node->left->key) {
        node->left = rotateLeft(node->left);
        return rotateRight(node);
    }
    // 4. Right-Left (RL)
    if (bf < -1 && key < node->right->key) {
        node->right = rotateRight(node->right);
        return rotateLeft(node);
    }
    return node;
}
```

---

## 2. B-Tree & B+ Tree (Lý thuyết đề thi CSDL & CTDL)

Một **B-Tree bậc $t$** (minimum degree $t \ge 2$) là cây tìm kiếm nhiều nhánh cân bằng tuyệt đối mọi lá ở cùng một độ sâu:
1. Mỗi nút chứa tối đa **$2t - 1$ khóa** (và có tối đa **$2t$ con**).
2. Mọi nút khác gốc chứa ít nhất **$t - 1$ khóa** (và có ít nhất **$t$ con** nếu là nút trong).
3. Các khóa bên trong một nút được sắp xếp tăng dần $k_1 < k_2 < \dots < k_m$, phân tách các khoảng giá trị của $m + 1$ cây con.
4. **Thao tác Chèn (Split Child):** Khi đi từ gốc xuống gặp một nút đã đầy ($2t - 1$ khóa), ta tách đôi nút đó tại khóa trung vị $k_t$: đẩy khóa trung vị lên nút cha và chia $2t - 2$ khóa còn lại thành hai nút mới mỗi nút $t - 1$ khóa.
5. **Khác biệt B+ Tree:** Trong B+ Tree, toàn bộ bản ghi dữ liệu chỉ nằm ở **tầng lá**, các nút trong chỉ lưu khóa định tuyến, và các nút lá nối với nhau thành **Doubly Linked List** giúp quét khoảng (`SELECT ... WHERE id BETWEEN 10 AND 500`) cực nhanh.

---

## 3. Skip List (Danh sách nhảy xác suất)

* **Ý tưởng:** Xây dựng nhiều tầng danh sách liên kết đã sắp xếp chồng lên nhau. Tầng 0 chứa toàn bộ $n$ phần tử; mỗi phần tử ở tầng $i$ có xác suất $p = 1/2$ được thăng cấp lên tầng $i + 1$ (tạo thành làn cao tốc bỏ qua nhiều nút cùng lúc).
* **Độ phức tạp:** Chiều cao kỳ vọng là $O(\log n)$; tìm kiếm, chèn và xóa đều đạt **$O(\log n)$ trung bình** với bộ nhớ $O(n)$ kỳ vọng.
* **Ứng dụng thực tế:** Dùng làm cấu trúc lõi cho **Sorted Set (`ZSET`) trong Redis** và **MemTable trong LevelDB / RocksDB** vì dễ cài đặt khóa đồng thời (lock-free concurrency) hơn Red-Black Tree.
