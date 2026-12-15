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
> Cây là cấu trúc phân cấp phi tuyến tính quan trọng nhất trong khoa học máy tính: từ tổ chức dữ liệu có thứ tự động (**BST, AVL, Red-Black Tree**), trích xuất cực trị tức thì (**Binary Heap**), tìm kiếm tiền tố chuỗi (**Trie**) cho đến xử lý truy vấn và cập nhật trên đoạn trong $O(\log n)$ (**Segment Tree, Fenwick Tree**).

---

## 📑 Danh sách Atomic Notes

1. **[[Binary_Trees_and_BST]]**
   * Thuật ngữ cây (Root, Leaf, Depth, Height, Subtree), các dạng cây nhị phân (Full, Complete, Perfect).
   * Các phép duyệt: Preorder, Inorder, Postorder (đệ quy & khử đệ quy bằng Stack), Level-order (BFS) và Morris Traversal ($O(1)$ space).
   * Cây tìm kiếm nhị phân (BST): tìm kiếm, chèn, xóa (3 trường hợp: lá, 1 con, 2 con với Inorder Successor) và bài toán LCA.
   * *Tham khảo bài giảng cũ:* [[ctdl/Binary Search Tree]]
2. **[[Balanced_Trees_AVL_RedBlack]]**
   * Vấn đề cây BST suy biến thành danh sách liên kết ($O(n)$).
   * **AVL Tree**: Hệ số cân bằng ($|h_L - h_R| \le 1$) và 4 phép xoay cân bằng (LL, RR, LR, RL).
   * **Red-Black Tree**: 5 bất biến màu sắc, lý do `std::map` / `std::set` chọn Red-Black thay vì AVL, và khái niệm B-Tree / B+ Tree trong cơ sở dữ liệu.
3. **[[AVL_BTree_and_SkipList]]**
   * Code cài đặt đầy đủ 4 phép xoay AVL Tree (C++), quy tắc tách nút trên B-Tree / B+ Tree và cấu trúc danh sách nhảy xác suất Skip List.
4. **[[Heaps_and_Priority_Queues]]**
   * Biểu diễn cây nhị phân hoàn chỉnh trên mảng 1 chiều (`parent = i/2`, `left = 2i`, `right = 2i+1`).
   * Hai phép toán cốt lõi `swim` (sift-up) và `sink` (sift-down) trong $O(\log n)$, xây dựng Heap (Floyd's `heapify`) trong $O(n)$.
   * Ứng dụng: Priority Queue, Heap Sort, bài toán Top-$K$ phần tử và Tìm trung vị luồng dữ liệu (Two Heaps).
   * *Tham khảo bài giảng cũ:* [[ctdl/Heap]]
5. **[[Trie_and_Segment_Fenwick_Trees]]**
   * **Trie (Prefix Tree)**: Lưu trữ và tra cứu từ điển theo tiền tố trong $O(L)$, ứng dụng Bitwise Trie cho bài toán Maximum XOR.
   * **Segment Tree**: Chia đôi đoạn $[L, R]$ để truy vấn tổng/min/max và cập nhật điểm trong $O(\log n)$.
   * **Fenwick Tree (Binary Indexed Tree — BIT)**: Cấu trúc gọn nhẹ dựa trên `lowbit` (`i & -i`) cho truy vấn tổng tiền tố trong $O(\log n)$.
6. **[[Segment_Tree_Lazy_and_Sparse_Table]]**
   * **Segment Tree Lazy Propagation**: Cập nhật đoạn $[L, R]$ trong $O(\log n)$.
   * **Sparse Table (RMQ)**: Tiền xử lý $O(n \log n)$ và truy vấn Min/Max/GCD đoạn tĩnh trong $O(1)$.

---

## ✅ Checklist nắm vững kiến thức
- [ ] Viết được cả 4 phép duyệt cây nhị phân theo cả hai cách: đệ quy và dùng Stack/Queue.
- [ ] Thực hiện được thao tác xóa nút 2 con trên BST và 4 phép xoay trên cây AVL.
- [ ] Chứng minh được tại sao xây dựng Heap từ mảng ban đầu chỉ mất $O(n)$ thay vì $O(n \log n)$.
- [ ] Cài đặt được Trie, Fenwick Tree (BIT) và Segment Tree cơ bản.
