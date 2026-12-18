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
> - **Lộ trình học theo ngày/tuần:** [[Lộ trình ôn tập 14 tuần - DSA]]
> - **Tra cứu nhanh trước kỳ thi:** [[Sổ tay ôn thi - DSA]]
> - **Templates tạo note mới:** [[Tpl_Concept_Note]] | [[Tpl_Problem_Note]]
> - **Các ghi chú chuyên sâu thay thế bài giảng cũ:** [[Sorting_Algorithms]] | [[Binary_Trees_and_BST]] | [[Heaps_and_Priority_Queues]] | [[String_Matching_Algorithms]]

---

## 🗺️ Bản đồ liên kết kiến thức (Knowledge Graph)

```mermaid
flowchart TD
    M1["[[MOC_01_Complexity_Math]]\n(Big O, Master Theorem, Đệ quy, Bit, Chứng minh)"] --> M2["[[MOC_02_Linear_Structures]]\n(Array, Linked List, Stack, Queue)"]
    M1 --> M6["[[MOC_06_Algorithm_Paradigms]]\n(Sorting, Binary Search, DP, Greedy)"]

    M2 --> M3["[[MOC_03_Hashing]]\n(Hash Function, Chaining, Open Addressing)"]
    M2 --> M4["[[MOC_04_Trees_Heaps]]\n(Binary Tree, BST, AVL, B-Tree, Heap, SegTree, Sparse Table)"]
    M2 --> M7["[[MOC_07_Advanced_Strings]]\n(KMP, Z-Algorithm, Double Rolling Hash)"]

    M3 --> M6
    M4 --> M5["[[MOC_05_Graphs]]\n(BFS/DFS, Topo, DSU, Dijkstra, MST, Tarjan SCC, Euler)"]
    M4 --> M6
    M5 --> M6
    M5 --> M8["[[MOC_08_Competitive_Programming]]\n(Number Theory, HLD/LCA, Flow/2-SAT, CHT/SOS DP, Geometry, Game Theory)"]
    M6 --> M8
    M7 --> M8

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
* **[[Correctness_and_Lower_Bounds]]**: Chứng minh tính đúng đắn bằng Bất biến vòng lặp (Loop Invariant), phân tích khấu hao Thế năng (Potential Method) và chứng minh cận dưới $\Omega(n \log n)$ bằng Cây quyết định.

### 2. [[MOC_02_Linear_Structures]] — Cấu trúc dữ liệu tuyến tính
* **[[Arrays_and_Strings]]**: Mảng tĩnh, mảng động (`std::vector` / Python `list`), mảng cộng dồn (Prefix Sum), mảng hiệu (Difference Array), chuỗi ký tự.
* **[[Linked_Lists]]**: Danh sách liên kết đơn, đôi, vòng; kỹ thuật con trỏ nhanh/chậm (Floyd's Cycle Detection) và Dummy Node.
* **[[Stacks_Queues_Monotonic]]**: Ngăn xếp (Stack), Hàng đợi (Queue, Circular Queue, Deque), Ngăn xếp đơn điệu (Monotonic Stack) & Hàng đợi đơn điệu (Monotonic Queue).

### 3. [[MOC_03_Hashing]] — Bảng băm & Kỹ thuật băm
* **[[Hash_Tables]]**: Hàm băm (Hash Functions), xử lý đụng độ (Separate Chaining & Open Addressing: Linear/Quadratic Probing, Double Hashing), hệ số tải (Load Factor) & Rehashing.

### 4. [[MOC_04_Trees_Heaps]] — Cây, Đống & Truy vấn đoạn
* **[[Binary_Trees_and_BST]]**: Các phép duyệt cây (Preorder, Inorder, Postorder, Level-order) và Cây tìm kiếm nhị phân (BST).
* **[[Balanced_Trees_AVL_RedBlack]]**: Cây tự cân bằng AVL (full code 4 phép xoay LL, RR, LR, RL), Cây Đỏ-Đen (Red-Black Tree), B-Tree / B+ Tree.
* **[[Heaps_and_Priority_Queues]]**: Đống nhị phân (Min-Heap / Max-Heap), thao tác `swim` & `sink`, thuật toán `heapify` $O(n)$, Hàng đợi ưu tiên & bài toán Top-K.
* **[[Trie_and_Segment_Fenwick_Trees]]**: Cây tiền tố (Trie), Cây phân đoạn (Segment Tree + Lazy Propagation), Fenwick Tree (BIT) và Sparse Table (RMQ $O(1)$).

### 5. [[MOC_05_Graphs]] — Lý thuyết đồ thị
* **[[Graph_Traversals_and_TopoSort]]**: Biểu diễn đồ thị (Ma trận kề, Danh sách kề, Danh sách cạnh), BFS, DFS, phát hiện chu trình, Sắp xếp Topo (Kahn & DFS).
* **[[Shortest_Paths_and_MST]]**: Đường đi ngắn nhất (Dijkstra, Bellman-Ford, Floyd-Warshall, 0-1 BFS) và Cây khung nhỏ nhất (Kruskal, Prim).
* **[[Disjoint_Set_Union]]**: Cấu trúc các tập hợp rời nhau (DSU / Union-Find) tối ưu bằng Path Compression và Union by Rank/Size.
* **[[Advanced_Graph_Algorithms]]**: Thuật toán Tarjan tìm Thành phần liên thông mạnh (SCC), Đỉnh khớp & Cạnh cầu, Đồ thị hai phía (Bipartite) và Chu trình Euler.

### 6. [[MOC_06_Algorithm_Paradigms]] — Các mô hình thiết kế giải thuật
* **[[Sorting_Algorithms]]**: Selection, Bubble, Insertion, Merge Sort, Quick Sort, Heap Sort, Counting/Radix/Bucket Sort.
* **[[Binary_Search_Two_Pointers_Sliding_Window]]**: Tìm kiếm nhị phân chuẩn, Tìm kiếm nhị phân trên tập đáp án (Binary Search on Answer), Hai con trỏ (Two Pointers) và Cửa sổ trượt (Sliding Window).
* **[[Greedy_and_Divide_Conquer]]**: Chia để trị (Divide & Conquer) và Tham lam (Greedy — Exchange Argument, Activity Selection, Huffman).
* **[[Backtracking]]**: Quay lui vét cạn có điều kiện, cắt tỉa nhánh cận (Pruning), sinh hoán vị/tổ hợp/tập con, N-Queens.
* **[[Dynamic_Programming]]**: Quy hoạch động Top-down & Bottom-up, 1D/2D DP, Ba lô (0/1 & Unbounded Knapsack), LIS, LCS, Bitmask DP.
* **[[Advanced_DP_Interval_and_Tree]]**: Edit Distance (Levenshtein), Interval DP (Nhân chuỗi ma trận) và Tree DP (Quy hoạch động trên cây).

### 7. [[MOC_07_Advanced_Strings]] — Xử lý chuỗi nâng cao
* **[[String_Matching_Algorithms]]**: Thuật toán KMP (Prefix Function), Z-Algorithm và Rabin-Karp (Double Rolling Hash).

### 8. [[MOC_08_Competitive_Programming]] — Competitive Programming (ICPC / Codeforces / VNOI)
* **[[CP_Number_Theory_and_Combinatorics]]**: Lũy thừa nhị phân, Nghịch đảo modulo, Sàng tuyến tính, Miller–Rabin, Phi hàm Euler, CRT, Tổ hợp $nCr \bmod p$, Bao hàm–Loại trừ, Catalan & Nhân ma trận.
* **[[CP_Advanced_Tree_Algorithms]]**: Euler Tour (Subtree $\to$ Range), Binary Lifting LCA, Heavy-Light Decomposition (HLD), DSU on Tree (Small-to-Large) & Centroid Decomposition.
* **[[CP_Network_Flow_Matching_and_2SAT]]**: Dinic Max Flow / Min Cut, Min-Cost Max-Flow (MCMF), Ghép cặp hai phía (König) & 2-SAT (Tarjan SCC).
* **[[CP_Advanced_Data_Structures]]**: GNU PBDS (`ordered_set`), Mo's Algorithm (Sqrt), Persistent Segment Tree, Implicit Treap & Li Chao Tree.
* **[[CP_Advanced_DP_Optimizations]]**: Digit DP, SOS DP, Convex Hull Trick (CHT), Divide & Conquer DP Optimization, Rerooting Tree DP & Meet-in-the-Middle.
* **[[CP_Advanced_Strings_Aho_Suffix]]**: Aho–Corasick Automaton, Suffix Array + Kasai LCP, Manacher ($O(n)$ Palindrome) & Binary Trie (Max XOR).
* **[[CP_Geometry_and_Game_Theory]]**: Hình học tính toán 2D (CCW, Shoelace, Bao lồi Monotone Chain) & Lý thuyết trò chơi (Nim, Định lý Sprague–Grundy / Mex).

---

## 🔄 Bộ bài tập tiêu biểu & Danh sách ôn tập (Spaced Repetition)

### Bộ bài tập mẫu theo chuyên đề (`04_Problem_Bank/`)
* **Mảng / Chuỗi & Sliding Window:** [[Sample_Two_Sum_and_Sliding_Window]] *(LeetCode 3)*
* **Monotonic Stack:** [[Prob_01_Monotonic_Stack_Histogram]] *(LeetCode 84 — Largest Rectangle in Histogram)*
* **Cây / Segment Tree:** [[Prob_02_Segment_Tree_Range_Min]] *(CSES 1649 — Dynamic Range Minimum Queries)*
* **Đồ thị & Topological Sort:** [[Prob_03_Graph_TopoSort_Course_Schedule]] *(LeetCode 207 / CSES 1679)*
* **Quy hoạch động (Knapsack DP):** [[Prob_04_DP_Coin_Change]] *(LeetCode 322 / CSES 1634)*
* **Xử lý chuỗi nâng cao (KMP):** [[Prob_05_String_KMP_Happy_Prefix]] *(LeetCode 1392 / CSES 1753)*
* **Binary Search on Answer:** [[Prob_06_Binary_Search_On_Answer]] *(LeetCode 875 / CSES 1620)*
* **Đồ thị Dijkstra & Kruskal MST:** [[Prob_07_Graph_Dijkstra_and_MST]] *(CSES 1671 & CSES 1675)*
* **Quay lui & Cắt tỉa (Backtracking):** [[Prob_08_Backtracking_N_Queens]] *(LeetCode 51 / CSES 1624)*
* **CP — HLD trên cây:** [[Prob_09_CP_HLD_Path_Queries]] *(CSES 2134 — Path Queries II)*
* **CP — Dinic Max Flow:** [[Prob_10_CP_Dinic_Max_Flow]] *(CSES 1694 — Download Speed)*
* **CP — Digit DP:** [[Prob_11_CP_Digit_DP_Counting_Numbers]] *(CSES 2220 — Counting Numbers)*
* **CP — Convex Hull 2D:** [[Prob_12_CP_Convex_Hull_CSES]] *(CSES 2195 — Convex Hull)*

### Bảng Dataview tự động lọc bài cần ôn (`status: need_review`)

```dataview
TABLE difficulty AS "Độ khó", pattern AS "Kỹ thuật", next_review AS "Ngày ôn lại"
FROM "obsidian/DSA/04_Problem_Bank"
WHERE status = "need_review"
SORT next_review ASC
```

---

## ✅ Checklist tiến độ làm chủ môn học

- [ ] **Giai đoạn 1 (Tuần 1–2):** Nắm vững Big O, Master Theorem, Đệ quy, Bitwise & Chứng minh bất biến/cận dưới (`MOC_01`).
- [ ] **Giai đoạn 2 (Tuần 3–4):** Tự cài đặt Array, Linked List, Stack, Queue, Hash Table (`MOC_02`, `MOC_03`).
- [ ] **Giai đoạn 3 (Tuần 5–7):** Thành thạo Binary Tree, BST, AVL, B-Tree, Heap, Trie, Segment Tree Lazy, BIT, Sparse Table (`MOC_04`).
- [ ] **Giai đoạn 4 (Tuần 8–10):** Thành thạo BFS/DFS, Topo Sort, DSU, Dijkstra, Bellman-Ford, MST, Tarjan SCC/Cầu-Khớp, Euler (`MOC_05`).
- [ ] **Giai đoạn 5 (Tuần 11–14):** Luyện phản xạ nhận diện Pattern: Binary Search, Two Pointers, Sliding Window, Greedy, Backtracking, 1D/2D/Interval/Tree/Bitmask DP & String Matching (`MOC_06`, `MOC_07`).
