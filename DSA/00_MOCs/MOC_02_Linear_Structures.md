---
tags:
  - moc
  - dsa
  - linear-structures
---

# MOC 02 — Cấu trúc dữ liệu tuyến tính (Linear Structures)

Trước: [[MOC_01_Complexity_Math]] | Tổng hợp: [[00_DSA_Master_Map]] | Tiếp theo: [[MOC_03_Hashing]]

> [!abstract] Trọng tâm chương
> Cấu trúc dữ liệu tuyến tính sắp xếp các phần tử theo một trình tự trước–sau duy nhất. Điểm cốt lõi của chương là phân biệt **bộ nhớ liền kề** (Array — truy cập ngẫu nhiên $O(1)$, thân thiện cache) với **bộ nhớ phân mảnh qua con trỏ** (Linked List — chèn/xóa $O(1)$ tại vị trí đã biết), cùng hai cấu trúc ràng buộc thứ tự LIFO/FIFO (Stack, Queue) và biến thể đơn điệu (Monotonic Stack/Queue).

---

## 📑 Danh sách Atomic Notes

1. **[[Arrays_and_Strings]]**
   * Mảng tĩnh vs Mảng động (`std::vector` / Python `list`), cơ chế nhân đôi dung lượng (Doubling) và độ phức tạp $O(1)$ khấu hao.
   * Kỹ thuật **Prefix Sum** (1D & 2D) và **Difference Array** (Mảng hiệu cập nhật đoạn $O(1)$).
   * Chuỗi ký tự: bất biến (Immutable) trong Python/Java vs khả biến (Mutable) trong C++.
2. **[[Linked_Lists]]**
   * Danh sách liên kết đơn (Singly), đôi (Doubly — nền tảng của LRU Cache) và vòng (Circular).
   * Kỹ thuật **Dummy Head (Sentinel Node)** giúp loại bỏ các trường hợp biên khi xóa/chèn đầu danh sách.
   * Kỹ thuật **Fast & Slow Pointers** (tìm điểm giữa, phát hiện chu trình Floyd và tìm điểm bắt đầu chu trình).
3. **[[Stacks_Queues_Monotonic]]**
   * Stack (LIFO): kiểm tra ngoặc hợp lệ, tính biểu thức hậu tố (RPN), khử đệ quy DFS.
   * Queue (FIFO), Circular Queue và Deque (hàng đợi hai đầu).
   * **Monotonic Stack** (tìm phần tử lớn hơn/nhỏ hơn gần nhất bên trái/phải trong $O(n)$) và **Monotonic Queue** (Sliding Window Maximum $O(n)$).

---

## ✅ Checklist nắm vững kiến thức
- [ ] Tự cài đặt được Singly/Doubly Linked List, Stack và Queue bằng mảng lẫn danh sách liên kết.
- [ ] Giải thích được tại sao `std::vector::push_back` tốn $O(1)$ amortized dù thỉnh thoảng phải cấp phát lại $O(n)$.
- [ ] Nhận diện và áp dụng được Monotonic Stack cho bài toán *Next Greater Element* và *Largest Rectangle in Histogram*.
