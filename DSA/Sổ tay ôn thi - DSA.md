---
tags:
  - dsa
  - cheat-sheet
  - exam-prep
---

# Sổ tay ôn thi & Phỏng vấn — DSA Cheat Sheet

Quay lại: [[00_DSA_Master_Map]]

> [!abstract] Mục đích tài liệu
> Tài liệu tra cứu nhanh trong 5 phút trước giờ thi hoặc phỏng vấn: bảng độ phức tạp toàn diện, quy tắc ước lượng thuật toán từ ràng buộc $N$, cây quyết định chọn cấu trúc dữ liệu và danh sách các bẫy lập trình kinh điển.

---

## 1. Bảng ước lượng độ phức tạp từ ràng buộc đầu vào ($N$)

Với giới hạn thời gian chuẩn **1 giây** ($\approx 10^8$ phép tính cơ bản trên C++ và $\approx 10^7$ trên Python):

| Kích thước đầu vào $N$ | Độ phức tạp tối đa chấp nhận | Kỹ thuật / Thuật toán gợi ý |
| :--- | :--- | :--- |
| $N \le 10 \dots 12$ | $O(N!)$ hoặc $O(N^2 \cdot 2^N)$ | [[Backtracking]] sinh hoán vị, vét cạn nhánh cận |
| $N \le 20 \dots 22$ | $O(2^N)$ hoặc $O(N \cdot 2^N)$ | Bitmask [[Dynamic_Programming]], Meet-in-the-middle ($N \le 40$) |
| $N \le 100 \dots 500$ | $O(N^3)$ | [[Shortest_Paths_and_MST]] (Floyd-Warshall), Interval DP |
| $N \le 2\,000 \dots 5\,000$ | $O(N^2)$ | DP 2 chiều, duyệt cặp $(i, j)$, Bellman-Ford |
| $N \le 10^5 \dots 2 \cdot 10^5$ | $O(N \log N)$ hoặc $O(N)$ | [[Sorting_Algorithms]], Binary Search, Two Pointers, Sliding Window, Dijkstra, Segment Tree, DSU |
| $N \le 10^7$ | $O(N)$ | Sàng nguyên tố, Prefix Sum, Hashing, [[String_Matching_Algorithms]] (KMP/Z) |
| $N \le 10^{18}$ | $O(\log N)$ hoặc $O(1)$ | Nhân ma trận, Lũy thừa nhị phân, Binary Search trên đáp án, Toán học |

---

## 2. Bảng tổng hợp độ phức tạp Cấu trúc dữ liệu

| Cấu trúc dữ liệu | Truy cập (Access) | Tìm kiếm (Search) | Chèn (Insert) | Xóa (Delete) | Bộ nhớ (Space) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Array (Tĩnh/Động)** | $O(1)$ | $O(N)$ | $O(N)$ *(cuối: $O(1)^*$)* | $O(N)$ *(cuối: $O(1)$)* | $O(N)$ |
| **Singly / Doubly Linked List** | $O(N)$ | $O(N)$ | $O(1)$ *(biết node)* | $O(1)$ *(biết node)* | $O(N)$ |
| **Stack / Queue / Deque** | $O(N)$ | $O(N)$ | $O(1)$ | $O(1)$ | $O(N)$ |
| **Hash Table (Trung bình)** | — | $O(1)$ | $O(1)$ | $O(1)$ | $O(N)$ |
| **Hash Table (Xấu nhất)** | — | $O(N)$ | $O(N)$ | $O(N)$ | $O(N)$ |
| **Binary Search Tree (BST)** | $O(\log N)$ / $O(N)$ | $O(\log N)$ / $O(N)$ | $O(\log N)$ / $O(N)$ | $O(\log N)$ / $O(N)$ | $O(N)$ |
| **AVL / Red-Black Tree** | $O(\log N)$ | $O(\log N)$ | $O(\log N)$ | $O(\log N)$ | $O(N)$ |
| **Binary Heap (Priority Queue)** | $O(1)$ *(min/max)* | $O(N)$ | $O(\log N)$ | $O(\log N)$ | $O(N)$ |
| **Trie (Độ dài chuỗi $L$)** | — | $O(L)$ | $O(L)$ | $O(L)$ | $O(\sum L)$ |
| **Segment Tree / Fenwick Tree** | — | $O(\log N)$ *(query)* | $O(\log N)$ *(update)* | — | $O(N)$ |

*\*Lưu ý: Chèn cuối mảng động đạt $O(1)$ khấu hao (amortized).*

---

## 3. Bảng so sánh các thuật toán Sắp xếp

| Thuật toán | Tốt nhất (Best) | Trung bình (Avg) | Xấu nhất (Worst) | Bộ nhớ phụ | Ổn định (Stable)? |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Selection Sort** | $O(N^2)$ | $O(N^2)$ | $O(N^2)$ | $O(1)$ | Không |
| **Bubble Sort** | $O(N)$ | $O(N^2)$ | $O(N^2)$ | $O(1)$ | Có |
| **Insertion Sort** | $O(N)$ | $O(N^2)$ | $O(N^2)$ | $O(1)$ | Có |
| **Merge Sort** | $O(N \log N)$ | $O(N \log N)$ | $O(N \log N)$ | $O(N)$ | Có |
| **Quick Sort** | $O(N \log N)$ | $O(N \log N)$ | $O(N^2)$ | $O(\log N)$ | Không |
| **Heap Sort** | $O(N \log N)$ | $O(N \log N)$ | $O(N \log N)$ | $O(1)$ | Không |
| **Counting / Radix Sort** | $O(N + K)$ | $O(N + K)$ | $O(N + K)$ | $O(N + K)$ | Có |

---

## 4. Cây quyết định chọn thuật toán nhanh

```mermaid
flowchart TD
    Q["Bài toán thuộc dạng nào?"] --> G["Đồ thị / Mạng lưới"]
    Q --> A["Mảng / Chuỗi / Tối ưu"]

    G --> G1{"Tìm đường đi ngắn nhất?"}
    G1 -- "Không trọng số" --> BFS["[[Graph_Traversals_and_TopoSort]] (BFS)"]
    G1 -- "Trọng số >= 0" --> DIJ["[[Shortest_Paths_and_MST]] (Dijkstra)"]
    G1 -- "Có trọng số âm" --> BF["Bellman-Ford / Floyd-Warshall"]
    G1 -- "Kết nối thành phần / Chu trình" --> DSU["[[Disjoint_Set_Union]] / DFS"]

    A --> A1{"Dữ liệu đã sắp xếp hoặc đơn điệu?"}
    A1 -- "Có" --> BS["[[Binary_Search_Two_Pointers_Sliding_Window]]"]
    A1 -- "Không" --> A2{"Tối ưu min/max hoặc đếm số cách?"}
    A2 -- "Bài toán con gối nhau" --> DP["[[Dynamic_Programming]]"]
    A2 -- "Chọn cục bộ tốt nhất luôn đúng" --> GR["[[Greedy_and_Divide_Conquer]]"]
    A2 -- "Liệt kê mọi cấu hình" --> BT["[[Backtracking]]"]
```

---

## 5. Top 8 bẫy kinh điển khi làm bài thi & Coding

> [!warning] Kiểm tra danh sách này trước khi nộp bài!
> 1. **Tràn số nguyên (Integer Overflow):** Tổng của $10^5$ phần tử cỡ $10^9$ vượt quá `int` 32-bit ($\approx 2.14 \times 10^9$). Luôn dùng `long long` trong C++ cho biến tổng, tích, khoảng cách đường đi ngắn nhất.
> 2. **Vòng lặp vô hạn trong Binary Search:** Khi viết `while (l < r)`, nếu cập nhật `l = mid` thì **bắt buộc** tính `mid = l + (r - l + 1) / 2` (làm tròn lên); nếu cập nhật `r = mid` thì tính `mid = l + (r - l) / 2` (làm tròn xuống).
> 3. **Dùng Dijkstra cho đồ thị có cạnh âm:** Dijkstra giả định đường đi ngắn nhất không giảm khi thêm cạnh. Nếu có cạnh trọng số âm, phải dùng **Bellman-Ford**.
> 4. **Quên đánh dấu `visited` ngay khi đẩy vào Queue (BFS):** Đánh dấu `visited` lúc lấy ra khỏi queue khiến cùng một đỉnh bị đẩy vào hàng đợi nhiều lần $\rightarrow$ TLE/MLE.
> 5. **Đồ thị không liên thông:** Khi duyệt đồ thị bằng DFS/BFS hoặc đếm thành phần liên thông, luôn chạy vòng lặp `for (int i = 1; i <= n; i++) if (!vis[i])` thay vì chỉ gọi từ đỉnh `1`.
> 6. **Tràn bộ nhớ ngăn xếp đệ quy (Stack Overflow):** Với cây lệch hoặc đồ thị chuỗi dài $N = 10^5$, đệ quy DFS sâu $10^5$ tầng có thể gây lỗi Segmentation Fault trên môi trường giới hạn stack $\rightarrow$ Chuyển sang dùng Stack tường minh hoặc BFS.
> 7. **Anti-Hash Test trên `std::unordered_map` (C++):** Bộ test cố tình tạo xung đột băm khiến `unordered_map` thoái hóa từ $O(1)$ xuống $O(N^2)$ $\rightarrow$ Dùng `std::map` ($O(\log N)$) hoặc Custom Hash (`splitmix64`).
> 8. **Mảng rỗng hoặc $N = 1$:** Luôn kiểm tra biên `n == 0`, `n == 1`, tất cả phần tử bằng nhau, hoặc toàn số âm.
