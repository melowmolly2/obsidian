---
type: concept
module: "[[MOC_04_Trees_Heaps]]"
status: learning
time_avg: "O(log n)"
time_worst: "O(n)"
space: "O(n)"
tags:
  - dsa/concept
  - binary-tree
  - bst
---

# Cây nhị phân (Binary Tree) & Cây tìm kiếm nhị phân (BST)

Quay lại: [[MOC_04_Trees_Heaps]] | Tiếp theo: [[Balanced_Trees_AVL_RedBlack]]

> [!abstract] Định nghĩa cốt lõi
> - **Cây nhị phân (Binary Tree):** Mỗi nút có tối đa 2 con (trái và phải).
> - **Cây tìm kiếm nhị phân (BST):** Với mọi nút $u$, toàn bộ khóa ở cây con trái đều **nhỏ hơn** $u.\text{val}$, và toàn bộ khóa ở cây con phải đều **lớn hơn** $u.\text{val}$. Phép duyệt **Inorder** trên BST luôn cho dãy tăng dần.

---

## 1. Bốn phép duyệt cây nhị phân

| Phép duyệt | Thứ tự thăm | Ứng dụng điển hình |
| :--- | :--- | :--- |
| **Preorder** | `Root -> Left -> Right` | Sao chép / tuần tự hóa (Serialize) cấu trúc cây |
| **Inorder** | `Left -> Root -> Right` | Trích xuất dữ liệu có thứ tự tăng dần trên BST |
| **Postorder** | `Left -> Right -> Root` | Xóa cây, tính chiều cao, đánh giá cây biểu thức hậu tố |
| **Level-order** | Từng tầng từ trên xuống (BFS) | Tìm đường đi ngắn nhất từ gốc tới lá, duyệt theo lớp |

---

## 2. Các thao tác trên BST ($O(h)$, với $h$ là chiều cao cây)

* **Tìm kiếm & Chèn:** So sánh với gốc để rẽ trái hoặc rẽ phải cho đến khi gặp đích hoặc `nullptr` ($O(\log n)$ nếu cân bằng, $O(n)$ nếu cây suy biến thành đường thẳng).
* **Xóa một nút trên BST (3 trường hợp):**
  1. **Nút lá (0 con):** Xóa trực tiếp.
  2. **Nút có 1 con:** Thay thế nút đó bằng chính nút con duy nhất của nó.
  3. **Nút có 2 con:** Tìm **Inorder Successor** (nút nhỏ nhất ở cây con phải — tức đi sang phải 1 bước rồi đi hết sang trái), chép giá trị sang nút cần xóa, sau đó xóa Inorder Successor (lúc này chỉ có tối đa 1 con phải).

---

## 3. Code mẫu C++ (Duyệt Inorder không đệ quy & Xóa nút trên BST)

```cpp
#include <stack>
#include <vector>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

// Duyệt Inorder khử đệ quy bằng Stack trong O(n)
vector<int> inorderIterative(TreeNode* root) {
    vector<int> res;
    stack<TreeNode*> st;
    TreeNode* curr = root;
    while (curr != nullptr || !st.empty()) {
        while (curr != nullptr) {
            st.push(curr);
            curr = curr->left;
        }
        curr = st.top(); st.pop();
        res.push_back(curr->val);
        curr = curr->right;
    }
    return res;
}

// Xóa nút có khóa key trong BST
TreeNode* deleteBST(TreeNode* root, int key) {
    if (!root) return nullptr;
    if (key < root->val) root->left = deleteBST(root->left, key);
    else if (key > root->val) root->right = deleteBST(root->right, key);
    else {
        if (!root->left) return root->right;
        if (!root->right) return root->left;
        TreeNode* succ = root->right;
        while (succ->left) succ = succ->left;
        root->val = succ->val;
        root->right = deleteBST(root->right, succ->val);
    }
    return root;
}
```
