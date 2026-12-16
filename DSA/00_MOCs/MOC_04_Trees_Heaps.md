---
tags:
  - moc
  - dsa
  - trees
  - heaps
---

# MOC 04 — Cây, Đống & Cấu trúc truy vấn đoạn

Trước: [[MOC_03_Hashing]] | Tổng hợp: [[00_DSA_Master_Map]] | Tiếp theo: [[MOC_05_Graphs]]

> [!abstract] Trọng tâm chương
> Cây là cấu trúc phân cấp phi tuyến tính quan trọng nhất trong khoa học máy tính: từ tổ chức dữ liệu có thứ tự động (**BST, AVL, Red-Black, B-Tree**), trích xuất cực trị tức thì (**Binary Heap**), tìm kiếm tiền tố chuỗi (**Trie**) cho đến xử lý truy vấn đoạn trong $O(\log n)$ và $O(1)$ (**Segment Tree Lazy, Fenwick Tree, Sparse Table**).

---

## 📑 Danh sách Atomic Notes

1. **[[Binary_Trees_and_BST]]**: Các phép duyệt cây (Pre/In/Post/Level-order) và Cây tìm kiếm nhị phân (BST).
2. **[[Balanced_Trees_AVL_RedBlack]]**: Cây tự cân bằng AVL (full code 4 phép xoay LL, RR, LR, RL), Red-Black Tree và B-Tree / B+ Tree.
3. **[[Heaps_and_Priority_Queues]]**: Binary Heap (`swim`, `sink`, `heapify` $O(n)$), Priority Queue và bài toán Top-K.
4. **[[Trie_and_Segment_Fenwick_Trees]]**: Trie (Prefix Tree), Fenwick Tree (BIT), Segment Tree + Lazy Propagation và Sparse Table (RMQ $O(1)$).

---

## ✅ Checklist nắm vững kiến thức
- [ ] Viết được cả 4 phép duyệt cây nhị phân theo cả hai cách: đệ quy và dùng Stack/Queue.
- [ ] Cài đặt được thao tác xóa nút 2 con trên BST, 4 phép xoay trên cây AVL và hiểu cơ chế tách nút của B-Tree.
- [ ] Cài đặt được Trie, Fenwick Tree, Segment Tree Lazy Propagation và Sparse Table.
