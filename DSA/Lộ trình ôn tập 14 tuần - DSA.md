---
tags:
  - dsa
  - study-plan
  - roadmap
  - checklist
course: Cấu trúc dữ liệu & Giải thuật (Data Structures & Algorithms)
duration: 14 tuần (5 giai đoạn)
---

# Lộ trình ôn tập DSA chi tiết — 14 Tuần (Daily & Weekly Checklist)

Quay lại: [[00_DSA_Master_Map]] | Tra cứu nhanh: [[Sổ tay ôn thi - DSA]]

> [!abstract] Nguyên tắc vận hành lộ trình 14 tuần
> * **Cấu trúc mỗi tuần:** **Ngày 1–2** đọc lý thuyết & tự code lại cấu trúc từ đầu (không nhìn mẫu); **Ngày 3–4** giải bài tập điển hình & ghi chú vào `04_Problem_Bank/` bằng mẫu [[Tpl_Problem_Note]]; **Ngày 5** ôn lặp ngắt quãng (Spaced Repetition) các bài có trạng thái `need_review` và tổng kết cuối tuần.
> * **Quy tắc 30 phút:** Tự suy nghĩ hướng Brute Force $\to$ tối ưu tối đa 30 phút. Nếu bế tắc, đọc phân tích pattern, đóng lời giải và tự cài đặt lại từ trang trắng bằng C++23 hoặc Python.

---

## Tổng quan 5 Giai đoạn

```mermaid
flowchart LR
    P1["Giai đoạn 1 (Tuần 1–2)\nToán, Big O & Bitwise"] --> P2["Giai đoạn 2 (Tuần 3–4)\nCấu trúc tuyến tính & Hashing"]
    P2 --> P3["Giai đoạn 3 (Tuần 5–7)\nCây, Heap & Segment Tree"]
    P3 --> P4["Giai đoạn 4 (Tuần 8–10)\nĐồ thị & Thuật toán trên đồ thị"]
    P4 --> P5["Giai đoạn 5 (Tuần 11–14)\nKỹ thuật giải thuật, DP & Chuỗi"]
```

---

## Giai đoạn 1: Nền tảng Toán, Độ phức tạp & Tư duy Đệ quy (Tuần 1–2)

### Tuần 1 — Ký hiệu tiệm cận, Master Theorem & Chứng minh đúng đắn
* **Chương:** [[MOC_01_Complexity_Math]]
* [ ] **Ngày 1:** Học & tóm tắt các ký hiệu $O, \Omega, \Theta$, thứ tự tăng trưởng và ước lượng độ phức tạp từ giới hạn $N$ trong [[Asymptotic_Complexity_Master_Theorem]] và [[Sổ tay ôn thi - DSA]].
* [ ] **Ngày 2:** Luyện giải 8 hệ thức truy hồi bằng 3 trường hợp của Định lý thợ (Master Theorem) và vẽ cây đệ quy trong [[Asymptotic_Complexity_Master_Theorem]].
* [ ] **Ngày 3:** Đọc kỹ 3 bước chứng minh bất biến vòng lặp (Loop Invariant) và chứng minh cận dưới $\Omega(n \log n)$ bằng Cây quyết định trong [[Correctness_and_Lower_Bounds]].
* [ ] **Ngày 4:** Tự viết bài chứng minh phân tích khấu hao bằng Phương pháp Thế năng (Potential Method) cho mảng động nhân đôi kích thước ([[Correctness_and_Lower_Bounds]]).
* [ ] **Ngày 5 (Tổng kết):** Đóng tài liệu, tự trình bày lại chứng minh cận dưới sắp xếp so sánh và cập nhật trạng thái `mastered` cho các note đã thuộc.

### Tuần 2 — Cơ chế Call Stack, Đệ quy & Thao tác Bitwise
* **Chương:** [[MOC_01_Complexity_Math]]
* [ ] **Ngày 1:** Phân tích kích thước bộ nhớ Call Stack của các hàm đệ quy tuyến tính vs đệ quy nhị phân trong [[Recursion_and_Bit_Manipulation]].
* [ ] **Ngày 2:** Tự cài đặt lại từ đầu hàm lũy thừa nhị phân `binPow` và hàm đếm bit `1` Brian Kernighan bằng cả C++ và Python ([[Recursion_and_Bit_Manipulation]]).
* [ ] **Ngày 3:** Thực hành 10 phép thao tác bit cơ bản (bật, tắt, đảo, kiểm tra bit $k$, `lowbit = x & -x`, duyệt tập con của `mask`).
* [ ] **Ngày 4:** Giải 3 bài tập Bit Manipulation cơ bản (Single Number, Counting Bits, Subsets bằng Bitmask) và lưu vào `04_Problem_Bank/`.
* [ ] **Ngày 5 (Tổng kết):** Hoàn thành toàn bộ checklist cuối file [[MOC_01_Complexity_Math]].

---

## Giai đoạn 2: Cấu trúc dữ liệu tuyến tính & Bảng băm (Tuần 3–4)

### Tuần 3 — Mảng, Chuỗi, Prefix Sum & Danh sách liên kết
* **Chương:** [[MOC_02_Linear_Structures]]
* [ ] **Ngày 1:** Ôn tập [[Arrays_and_Strings]], tự cài đặt mảng cộng dồn 1D/2D (Prefix Sum) và mảng hiệu (Difference Array) cập nhật đoạn $O(1)$.
* [ ] **Ngày 2:** Ôn tập [[Linked_Lists]], tự cài đặt từ đầu `SinglyLinkedList` và `DoublyLinkedList` hỗ trợ thêm/xóa đầu, cuối và xóa node bất kỳ.
* [ ] **Ngày 3:** Tự code kỹ thuật Dummy Head, đảo ngược danh sách liên kết tại chỗ và thuật toán rùa–thỏ Floyd tìm điểm bắt đầu chu trình ([[Linked_Lists]]).
* [ ] **Ngày 4:** Giải bài toán thiết kế **LRU Cache** (kết hợp Hash Map + Doubly Linked List đạt $O(1)$) và lưu note vào `04_Problem_Bank/`.
* [ ] **Ngày 5 (Tổng kết):** Ôn lại 5 bẫy con trỏ `nullptr` thường gặp khi thao tác Linked List.

### Tuần 4 — Stack, Queue, Monotonic Stack/Queue & Bảng băm
* **Chương:** [[MOC_02_Linear_Structures]] | [[MOC_03_Hashing]]
* [ ] **Ngày 1:** Ôn tập [[Stacks_Queues_Monotonic]], tự cài đặt Circular Queue và thuật toán *Next Greater Element* trong $O(n)$.
* [ ] **Ngày 2:** Nghiên cứu và tự code lại lời giải bài tập kinh điển [[Prob_01_Monotonic_Stack_Histogram]] (*LeetCode 84 — Largest Rectangle in Histogram*).
* [ ] **Ngày 3:** Ôn tập [[Hash_Tables]], vẽ sơ đồ so sánh Separate Chaining vs Open Addressing (Linear/Quadratic Probing, Double Hashing, Tombstone).
* [ ] **Ngày 4:** Cài đặt lại `CustomHash` (`splitmix64`) trong C++ và giải lại bài mẫu [[Sample_Two_Sum_and_Sliding_Window]] (*LeetCode 3*).
* [ ] **Ngày 5 (Tổng kết):** Hoàn thành checklist của [[MOC_02_Linear_Structures]] và [[MOC_03_Hashing]].

---

## Giai đoạn 3: Cây, Đống & Cấu trúc truy vấn đoạn (Tuần 5–7)

### Tuần 5 — Cây nhị phân, BST & Cây cân bằng (AVL, Red-Black, B-Tree)
* **Chương:** [[MOC_04_Trees_Heaps]]
* [ ] **Ngày 1:** Ôn tập [[Binary_Trees_and_BST]], tự cài đặt đủ 4 phép duyệt (Preorder, Inorder, Postorder, Level-order) bằng cả đệ quy lẫn vòng lặp Stack/Queue.
* [ ] **Ngày 2:** Tự cài đặt thao tác tìm kiếm, chèn và xóa nút (đặc biệt trường hợp nút có 2 con dùng Inorder Successor) trên BST ([[Binary_Trees_and_BST]]).
* [ ] **Ngày 3:** Ôn tập [[Balanced_Trees_AVL_RedBlack]], tự code lại 4 phép xoay cân bằng **LL, RR, LR, RL** và hàm `insertAVL`.
* [ ] **Ngày 4:** Nắm vững 5 bất biến của Red-Black Tree và cơ chế tách nút (Preemptive Split) của B-Tree / B+ Tree ([[Balanced_Trees_AVL_RedBlack]]).
* [ ] **Ngày 5 (Tổng kết):** Tự vẽ lại trên giấy biến đổi của cây con $T_2$ trong phép xoay kép LR và RL.

### Tuần 6 — Binary Heap, Priority Queue & Trie
* **Chương:** [[MOC_04_Trees_Heaps]]
* [ ] **Ngày 1:** Ôn tập [[Heaps_and_Priority_Queues]], tự cài đặt Max-Heap 0-indexed trên mảng với hai hàm `swim`, `sink` và thuật toán `heapify` $O(n)$.
* [ ] **Ngày 2:** Luyện 2 khuôn mẫu dùng Heap: tìm Top-$K$ phần tử lớn nhất và tìm trung vị luồng dữ liệu bằng Two Heaps ([[Heaps_and_Priority_Queues]]).
* [ ] **Ngày 3:** Ôn tập phần **Trie** trong [[Trie_and_Segment_Fenwick_Trees]], tự cài đặt `insert`, `search` và `startsWith` cho từ điển chuỗi.
* [ ] **Ngày 4:** Mở rộng sang **Bitwise Trie** để giải bài toán tìm cặp phần tử có phép XOR lớn nhất trong mảng ($O(n \log(\max A))$).
* [ ] **Ngày 5 (Tổng kết):** Ôn lại bài giảng cũ [[ctdl/Heap]] và đối chiếu với cài đặt chuẩn.

### Tuần 7 — Fenwick Tree (BIT), Segment Tree (Lazy) & Sparse Table
* **Chương:** [[MOC_04_Trees_Heaps]]
* [ ] **Ngày 1:** Tự cài đặt **Fenwick Tree (BIT)** với `update` và `query` dùng `idx & -idx` trong [[Trie_and_Segment_Fenwick_Trees]].
* [ ] **Ngày 2:** Tự cài đặt **Segment Tree** cơ bản và giải hoàn chỉnh bài tập [[Prob_02_Segment_Tree_Range_Min]] (*CSES 1649 — Dynamic Range Minimum Queries*).
* [ ] **Ngày 3:** Cài đặt **Lazy Propagation** trên Segment Tree cho bài toán cập nhật cộng đoạn $[u, v]$ và truy vấn tổng đoạn $[u, v]$ ([[Trie_and_Segment_Fenwick_Trees]]).
* [ ] **Ngày 4:** Tự cài đặt **Sparse Table** cho truy vấn RMQ tĩnh trong $O(1)$ và lập bảng chọn giữa BIT, Segment Tree và Sparse Table.
* [ ] **Ngày 5 (Tổng kết):** Hoàn thành checklist cuối file [[MOC_04_Trees_Heaps]].

---

## Giai đoạn 4: Lý thuyết đồ thị & Thuật toán trên đồ thị (Tuần 8–10)

### Tuần 8 — Biểu diễn đồ thị, BFS/DFS, Topological Sort & DSU
* **Chương:** [[MOC_05_Graphs]]
* [ ] **Ngày 1:** Ôn tập [[Graph_Traversals_and_TopoSort]], cài đặt BFS tìm đường đi ngắn nhất trên lưới/đồ thị không trọng số và DFS phát hiện chu trình.
* [ ] **Ngày 2:** Tự cài đặt **Topological Sort** theo cả hai cách: thuật toán Kahn (BFS bậc vào) và DFS Post-order; giải lại [[Prob_03_Graph_TopoSort_Course_Schedule]].
* [ ] **Ngày 3:** Ôn tập [[Disjoint_Set_Union]], tự code cấu trúc DSU với Path Compression + Union by Size.
* [ ] **Ngày 4:** Luyện 2 bài toán ứng dụng DSU (đếm thành phần liên thông động, kiểm tra chu trình đồ thị vô hướng) vào `04_Problem_Bank/`.
* [ ] **Ngày 5 (Tổng kết):** Kiểm tra lại các bẫy đồ thị không liên thông và vị trí đánh dấu `visited` trong BFS ([[Sổ tay ôn thi - DSA]]).

### Tuần 9 — Đường đi ngắn nhất & Cây khung nhỏ nhất (MST)
* **Chương:** [[MOC_05_Graphs]]
* [ ] **Ngày 1:** Ôn tập [[Shortest_Paths_and_MST]], tự cài đặt **Dijkstra** với `priority_queue` và giải bài [[Prob_07_Graph_Dijkstra_and_MST]] (*CSES 1671*).
* [ ] **Ngày 2:** Tự cài đặt **Bellman-Ford** (phát hiện chu trình âm) và **0-1 BFS** (dùng Deque).
* [ ] **Ngày 3:** Tự cài đặt **Floyd-Warshall** (All-Pairs Shortest Path) và nắm vững thứ tự đặt vòng lặp đỉnh trung gian `k` ở ngoài cùng.
* [ ] **Ngày 4:** Tự cài đặt thuật toán **Kruskal** (kết hợp DSU) và **Prim** tìm cây khung nhỏ nhất; giải phần 2 của [[Prob_07_Graph_Dijkstra_and_MST]] (*CSES 1675*).
* [ ] **Ngày 5 (Tổng kết):** Tự vẽ cây quyết định chọn thuật toán đường đi ngắn nhất mà không nhìn [[Sổ tay ôn thi - DSA]].

### Tuần 10 — Đồ thị nâng cao: Tarjan SCC, Khớp & Cầu, Bipartite & Euler
* **Chương:** [[MOC_05_Graphs]]
* [ ] **Ngày 1:** Ôn tập [[Advanced_Graph_Algorithms]], hiểu rõ ý nghĩa hai mảng `tin[u]` và `low[u]` trên cây DFS.
* [ ] **Ngày 2:** Tự cài đặt thuật toán **Tarjan** tìm Thành phần liên thông mạnh (SCC) và thuật toán tìm Đỉnh khớp / Cạnh cầu.
* [ ] **Ngày 3:** Cài đặt hàm kiểm tra **Đồ thị hai phía (Bipartite)** bằng tô 2 màu BFS/DFS.
* [ ] **Ngày 4:** Nắm vững bảng điều kiện tồn tại đường đi/chu trình Euler trên đồ thị vô hướng & có hướng; tự cài đặt thuật toán Hierholzer.
* [ ] **Ngày 5 (Tổng kết):** Hoàn thành checklist cuối file [[MOC_05_Graphs]].

---

## Giai đoạn 5: Các mô hình thiết kế giải thuật, DP & Xử lý chuỗi (Tuần 11–14)

### Tuần 11 — Sorting, Binary Search on Answer, Two Pointers & Sliding Window
* **Chương:** [[MOC_06_Algorithm_Paradigms]]
* [ ] **Ngày 1:** Ôn tập [[Sorting_Algorithms]], tự cài đặt lại **Merge Sort** (ổn định) và **Quick Sort** (Pivot ngẫu nhiên); so sánh với bài giảng cũ [[ctdl/Sorting]].
* [ ] **Ngày 2:** Ôn tập [[Binary_Search_Two_Pointers_Sliding_Window]], nắm vững hai khuôn mẫu tìm biên trái/phải không bao giờ lặp vô hạn.
* [ ] **Ngày 3:** Luyện chuyên sâu **Binary Search on Answer** qua bài tập [[Prob_06_Binary_Search_On_Answer]] (*LeetCode 875 / CSES 1620*).
* [ ] **Ngày 4:** Luyện 3 bài **Two Pointers** & **Sliding Window** (3Sum, Container With Most Water, Subarray Sum Equals K).
* [ ] **Ngày 5 (Tổng kết):** Ôn lại phân biệt khi nào dùng Sliding Window vs Prefix Sum + Hash Map khi mảng có số âm.

### Tuần 12 — Tham lam (Greedy), Chia để trị & Quay lui (Backtracking)
* **Chương:** [[MOC_06_Algorithm_Paradigms]]
* [ ] **Ngày 1:** Ôn tập [[Greedy_and_Divide_Conquer]], luyện kỹ thuật chứng minh Exchange Argument cho bài toán Activity Selection và Interval Scheduling.
* [ ] **Ngày 2:** Luyện Divide & Conquer: đếm số cặp nghịch thế trong mảng bằng Merge Sort trong $O(n \log n)$.
* [ ] **Ngày 3:** Ôn tập [[Backtracking]], tự cài đặt khuôn mẫu `choose -> explore -> unchoose` cho Subsets, Permutations và Combinations có cắt tỉa trùng lặp.
* [ ] **Ngày 4:** Giải hoàn chỉnh bài tập [[Prob_08_Backtracking_N_Queens]] (*LeetCode 51 / CSES 1624*) với kiểm tra đường chéo $O(1)$.
* [ ] **Ngày 5 (Tổng kết):** Ôn lại bảng phân biệt Greedy vs DP trong [[Greedy_and_Divide_Conquer]].

### Tuần 13 — Quy hoạch động toàn tập (1D/2D, Knapsack, LIS, Interval, Tree & Bitmask DP)
* **Chương:** [[MOC_06_Algorithm_Paradigms]]
* [ ] **Ngày 1:** Ôn tập [[Dynamic_Programming]], tự cài đặt **0/1 Knapsack** (duyệt ngược) và **Unbounded Knapsack** (duyệt xuôi); giải lại [[Prob_04_DP_Coin_Change]].
* [ ] **Ngày 2:** Tự cài đặt **LIS** trong $O(n \log n)$ bằng `lower_bound` và **LCS** (Xâu con chung dài nhất).
* [ ] **Ngày 3:** Ôn tập [[Advanced_DP_Interval_and_Tree]], tự cài đặt **Edit Distance (Levenshtein)** và **Interval DP** (Nhân chuỗi ma trận).
* [ ] **Ngày 4:** Tự cài đặt **Tree DP** (Tập độc lập cực đại trên cây) và **Bitmask DP** (Bài toán người du lịch TSP với $N \le 16$).
* [ ] **Ngày 5 (Tổng kết):** Hoàn thành checklist cuối file [[MOC_06_Algorithm_Paradigms]].

### Tuần 14 — Xử lý chuỗi nâng cao & Tổng ôn toàn bộ môn học
* **Chương:** [[MOC_07_Advanced_Strings]] | [[Sổ tay ôn thi - DSA]]
* [ ] **Ngày 1:** Ôn tập [[String_Matching_Algorithms]] và bài giảng cũ [[ctdl/KMP]]; tự tính tay mảng $\pi$ (Prefix Function) cho 5 chuỗi mẫu.
* [ ] **Ngày 2:** Tự cài đặt **KMP** và **Z-Algorithm**; giải hoàn chỉnh bài tập [[Prob_05_String_KMP_Happy_Prefix]] (*LeetCode 1392 / CSES 1753*).
* [ ] **Ngày 3:** Tự cài đặt **Double Rolling Hash** (`MOD1 = 10^9+7`, `MOD2 = 10^9+9`) để so sánh hai xâu con bất kỳ trong $O(1)$.
* [ ] **Ngày 4:** **Tổng ôn đề thi thử #1:** Giải lại ngẫu nhiên 4 bài trong `04_Problem_Bank/` dưới áp lực thời gian 90 phút không mở tài liệu.
* [ ] **Ngày 5:** **Tổng ôn đề thi thử #2 & Rà soát lần cuối:** Đọc trọn vẹn [[Sổ tay ôn thi - DSA]] và hoàn thành mọi ô checklist trong [[00_DSA_Master_Map]].
