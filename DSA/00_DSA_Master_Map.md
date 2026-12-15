---
tags:
  - moc
  - dsa
  - computer-science
  - uet
course: Cấu trúc dữ liệu & Giải thuật (Data Structures & Algorithms)
---

# 00 — DSA Master Map (Bản đồ tổng hợp Cấu trúc dữ liệu & Giải thuật)

> [!abstract] Tổng quan hệ thống ghi chú DSA
> Hệ thống này tổ chức toàn bộ kiến thức **Cấu trúc dữ liệu & Giải thuật (DSA)** theo kiến trúc **MOC (Map of Content) + Atomic Notes**, bao phủ trọn vẹn giáo trình đại học và kỹ năng phỏng vấn kỹ thuật (LeetCode / CSES / Olympic).
> - **Tra cứu nhanh trước kỳ thi:** [[Sổ tay ôn thi - DSA]]
> - **Templates tạo note mới:** [[Tpl_Concept_Note]] | [[Tpl_Problem_Note]]
> - **Ghi chú bài giảng cũ tham khảo:** [[ctdl/Sorting]] | [[ctdl/Binary Search Tree]] | [[ctdl/Heap]] | [[ctdl/KMP]]

---

## 🗺️ Bản đồ liên kết kiến thức (Knowledge Graph)

```mermaid
flowchart TD
    M1["[[MOC_01_Complexity_Math]]\n(Big O, Master Theorem, Đệ quy, Bit)"] --> M2["[[MOC_02_Linear_Structures]]\n(Array, Linked List, Stack, Queue)"]
    M1 --> M6["[[MOC_06_Algorithm_Paradigms]]\n(Sorting, Binary Search, DP, Greedy)"]

    M2 --> M3["[[MOC_03_Hashing]]\n(Hash Function, Chaining, Open Addressing)"]
    M2 --> M4["[[MOC_04_Trees_Heaps]]\n(Binary Tree, BST, AVL, Heap, Trie, SegTree)"]
    M2 --> M7["[[MOC_07_Advanced_Strings]]\n(KMP, Z-Algorithm, Rabin-Karp)"]

    M3 --> M6
    M4 --> M5["[[MOC_05_Graphs]]\n(BFS/DFS, Topo, DSU, Dijkstra, MST, SCC)"]
    M4 --> M6
    M5 --> M6

    M1 -.-> CHEAT["[[Sổ tay ôn thi - DSA]]"]
    M4 -.-> CHEAT
    M5 -.-> CHEAT
    M6 -.-> CHEAT
```

---

## 📚 7 Chương MOC — Bao quát 100% kiến thức DSA

### 1. [[MOC_01_Complexity_Math]] — Nền tảng Toán & Độ phức tạp
* **[[Asymptotic_Complexity_Master_Theorem]]**: Ký hiệu tiệm cận ($O, \Omega, \Theta$), đánh đổi Thời gian vs Không gian, phân tích khấu hao (Amortized), hệ thức truy hồi & Định lý thợ (Master Theorem).
* **[[Recursion_and_Bit_Manipulation]]**: Cơ chế Call Stack, đệ quy đuôi, khử đệ quy và các phép thao tác bit (`&`, `|`, `^`, `~`, `<<`, `>>`, Bitmask).
* **[[Correctness_and_Lower_Bounds]]**: Chứng minh đúng đắn bằng Bất biến vòng lặp (Loop Invariant), cận dưới $\Omega(n \log n)$ qua Cây quyết định và Phương pháp Thế năng (Potential Method).

### 2. [[MOC_02_Linear_Structures]] — Cấu trúc dữ liệu tuyến tính
* **[[Arrays_and_Strings]]**: Mảng tĩnh, mảng động (`std::vector` / Python `list`), mảng cộng dồn (Prefix Sum), mảng hiệu (Difference Array), chuỗi ký tự.
* **[[Linked_Lists]]**: Danh sách liên kết đơn, đôi, vòng; kỹ thuật con trỏ nhanh/chậm (Floyd's Cycle Detection) và Dummy Node.
* **[[Stacks_Queues_Monotonic]]**: Ngăn xếp (Stack), Hàng đợi (Queue, Circular Queue, Deque), Ngăn xếp đơn điệu (Monotonic Stack) & Hàng đợi đơn điệu (Monotonic Queue).

### 3. [[MOC_03_Hashing]] — Bảng băm & Kỹ thuật băm
* **[[Hash_Tables]]**: Hàm băm (Hash Functions), xử lý đụng độ (Separate Chaining vs Open Addressing: Linear/Quadratic Probing, Double Hashing), hệ số tải (Load Factor) & Rehashing.

### 4. [[MOC_04_Trees_Heaps]] — Cây, Đống & Truy vấn đoạn
* **[[Binary_Trees_and_BST]]**: Các phép duyệt cây (Preorder, Inorder, Postorder, Level-order, Morris Traversal) và Cây tìm kiếm nhị phân (BST).
* **[[Balanced_Trees_AVL_RedBlack]]**: Cây tự cân bằng AVL (4 phép xoay LL, RR, LR, RL), Cây Đỏ-Đen (Red-Black Tree), B-Tree / B+ Tree.
* **[[AVL_BTree_and_SkipList]]**: Code cài đặt đầy đủ 4 phép xoay AVL Tree, thao tác tách/gộp nút trên B-Tree và cấu trúc xác suất Skip List.
* **[[Heaps_and_Priority_Queues]]**: Đống nhị phân (Min-Heap / Max-Heap), thao tác `swim` & `sink`, thuật toán `heapify` $O(n)$, Hàng đợi ưu tiên & bài toán Top-K.
* **[[Trie_and_Segment_Fenwick_Trees]]**: Cây tiền tố (Trie), Cây phân đoạn (Segment Tree) và Cây chỉ số nhị phân (Fenwick Tree / BIT).
* **[[Segment_Tree_Lazy_and_Sparse_Table]]**: Segment Tree kết hợp Lazy Propagation (cập nhật đoạn $O(\log n)$) và Sparse Table (truy vấn RMQ $O(1)$).

### 5. [[MOC_05_Graphs]] — Lý thuyết đồ thị
* **[[Graph_Traversals_and_TopoSort]]**: Biểu diễn đồ thị (Ma trận kề, Danh sách kề, Danh sách cạnh), BFS, DFS, phát hiện chu trình, Sắp xếp Topo (Kahn & DFS).
* **[[Shortest_Paths_and_MST]]**: Đường đi ngắn nhất (Dijkstra, Bellman-Ford, Floyd-Warshall, 0-1 BFS) và Cây khung nhỏ nhất (Kruskal, Prim).
* **[[Advanced_Graphs_Tarjan_Euler]]**: Thuật toán Tarjan tìm Thành phần liên thông mạnh (SCC), Khớp & Cầu, Đồ thị hai phía (Bipartite) và Chu trình Euler.
* **[[Disjoint_Set_Union]]**: Cấu trúc các tập hợp rời nhau (DSU / Union-Find) tối ưu bằng Path Compression và Union by Rank/Size.

### 6. [[MOC_06_Algorithm_Paradigms]] — Các mô hình thiết kế giải thuật
* **[[Sorting_Algorithms]]**: Selection, Bubble, Insertion, Merge Sort, Quick Sort, Heap Sort, Counting/Radix/Bucket Sort.
* **[[Binary_Search_Two_Pointers_Sliding_Window]]**: Tìm kiếm nhị phân chuẩn, Tìm kiếm nhị phân trên tập đáp án (Binary Search on Answer), Hai con trỏ (Two Pointers) và Cửa sổ trượt (Sliding Window).
* **[[Greedy_and_Divide_Conquer]]**: Chia để trị (Divide & Conquer) và Tham lam (Greedy — Exchange Argument, Activity Selection, Huffman).
* **[[Backtracking]]**: Quay lui vét cạn có điều kiện, cắt tỉa nhánh cận (Pruning), sinh hoán vị/tổ hợp/tập con, N-Queens.
* **[[Dynamic_Programming]]**: Quy hoạch động Top-down & Bottom-up, 1D/2D DP, Ba lô (0/1 & Unbounded Knapsack), LIS, LCS, Bitmask DP.
* **[[Advanced_DP_Interval_and_Tree]]**: Quy hoạch động trên khoảng (Interval DP), Quy hoạch động trên cây (Tree DP) và Khoảng cách chỉnh sửa (Edit Distance).

### 7. [[MOC_07_Advanced_Strings]] — Xử lý chuỗi nâng cao
* **[[String_Matching_Algorithms]]**: Thuật toán KMP (Prefix Function), Z-Algorithm và Rabin-Karp (Rolling Hash).

---

## 🔄 Danh sách bài tập cần ôn tập (Spaced Repetition — Dataview)

> [!tip] Ghi chú vận hành
> Bảng dưới đây tự động lọc các bài tập trong thư mục `04_Problem_Bank/` có trạng thái `status: need_review` (yêu cầu plugin **Dataview** được bật).
> - Bài mẫu khởi đầu: [[Sample_Two_Sum_and_Sliding_Window]]

```dataview
TABLE difficulty AS "Độ khó", pattern AS "Kỹ thuật", next_review AS "Ngày ôn lại"
FROM "DSA/04_Problem_Bank"
WHERE status = "need_review"
SORT next_review ASC
```

---

## ✅ Checklist tiến độ làm chủ môn học

- [ ] **Giai đoạn 1 (Tuần 1–2):** Nắm vững Big O, Master Theorem, Đệ quy & Bitwise (`MOC_01`).
- [ ] **Giai đoạn 2 (Tuần 3–4):** Tự cài đặt Array, Linked List, Stack, Queue, Hash Table (`MOC_02`, `MOC_03`).
- [ ] **Giai đoạn 3 (Tuần 5–7):** Thành thạo Binary Tree, BST, AVL, Heap, Trie, Segment/Fenwick Tree (`MOC_04`).
- [ ] **Giai đoạn 4 (Tuần 8–10):** Thành thạo BFS/DFS, Topo Sort, DSU, Dijkstra, Bellman-Ford, MST (`MOC_05`).
- [ ] **Giai đoạn 5 (Tuần 11–14):** Luyện phản xạ nhận diện Pattern: Binary Search, Two Pointers, Sliding Window, Greedy, Backtracking, Dynamic Programming (`MOC_06`, `MOC_07`).
