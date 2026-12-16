---
type: concept
module: "[[MOC_02_Linear_Structures]]"
status: learning
time_avg: "O(1) insert/delete at known node"
time_worst: "O(n) search/access"
space: "O(n)"
tags:
  - dsa/concept
  - linked-list
---

# Danh sách liên kết (Linked Lists)

Trước: [[Arrays_and_Strings]] | Quay lại: [[MOC_02_Linear_Structures]] | Tiếp theo: [[Stacks_Queues_Monotonic]]

> [!abstract] Định nghĩa cốt lõi
> **Danh sách liên kết** gồm các nút (Node) nằm rải rác trong bộ nhớ, kết nối với nhau thông qua con trỏ (`next`, và `prev` với danh sách đôi). Cấu trúc này loại bỏ chi phí dịch chuyển phần tử khi chèn/xóa nhưng đánh đổi quyền truy cập ngẫu nhiên $O(1)$.

---

## 1. Bảng độ phức tạp & So sánh với Mảng

| Thao tác | Singly Linked List | Doubly Linked List | Dynamic Array |
| :--- | :---: | :---: | :---: |
| Truy cập phần tử thứ $k$ | $O(n)$ | $O(n)$ | $O(1)$ |
| Chèn / Xóa tại **đầu** | $O(1)$ | $O(1)$ | $O(n)$ |
| Chèn / Xóa tại **cuối** (có con trỏ `tail`) | Chèn $O(1)$, Xóa $O(n)$ | Chèn $O(1)$, Xóa $O(1)$ | $O(1)$ *(amortized)* |
| Xóa khi đã có con trỏ tới nút `node` | $O(n)$ *(cần nút trước)* | $O(1)$ | $O(n)$ |
| Chi phí bộ nhớ phụ | 1 con trỏ / nút | 2 con trỏ / nút | Dung lượng dư chưa dùng |

---

## 2. Ba kỹ thuật xử lý Linked List kinh điển

```mermaid
flowchart LR
    subgraph Reverse["1. Đảo chiều tại chỗ (In-place Reversal)"]
        direction LR
        P["prev = NULL"]
        N1["1"] --> N2["2"] --> N3["3"] --> NU["NULL"]
        N1 -. "curr->next = prev" .-> P
    end

    subgraph Floyd["2. Floyd's Cycle Detection (Rùa & Thỏ)"]
        direction LR
        A["1"] --> B["2"] --> C["3 (Start Cycle)"] --> D["4"] --> E["5"]
        E -- "chu trình" --> C
    end
```

1. **Dummy Head (Nút giả Sentinel):** Tạo một nút `dummy` trỏ vào `head` (`dummy->next = head`). Mọi thao tác xóa hoặc chèn ở đầu danh sách đều quy về thao tác sau một nút bình thường, loại bỏ hoàn toàn câu lệnh `if (head == nullptr)`.
2. **Fast & Slow Pointers (Rùa và Thỏ):**
   * *Tìm điểm giữa danh sách:* `slow` đi 1 bước, `fast` đi 2 bước; khi `fast` tới cuối thì `slow` ở chính giữa.
   * *Phát hiện chu trình (Floyd's Cycle Detection):* Nếu `fast` gặp lại `slow`, danh sách có chu trình. Để tìm **điểm bắt đầu chu trình**, đưa một con trỏ về `head`, cho cả hai đi từng bước 1 cho tới khi gặp nhau.
3. **Đảo ngược danh sách tại chỗ (In-place Reversal):** Dùng 3 con trỏ `prev = nullptr`, `curr = head`, `nxt`.

---

## 3. Code mẫu C++ & Python (Đảo ngược & Phát hiện chu trình)

```cpp
struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

// Đảo ngược danh sách liên kết đơn trong O(n) thời gian, O(1) bộ nhớ
ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}

// Phát hiện chu trình Floyd
bool hasCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}
```

```python
class ListNode:
    def __init__(self, val: int = 0, next=None):
        self.val = val
        self.next = next

def reverse_list(head: ListNode) -> ListNode:
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev
```

> [!tip] Ứng dụng thực tế: LRU Cache
> Kết hợp **Hash Map** (`key -> Node*`) với **Doubly Linked List** cho phép thực hiện cả hai thao tác `get(key)` và `put(key, value)` của bộ nhớ đệm LRU trong thời gian đúng $O(1)$.
