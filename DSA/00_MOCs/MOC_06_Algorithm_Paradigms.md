---
tags:
  - moc
  - dsa
  - algorithms
  - paradigms
---

# MOC 06 — Các mô hình thiết kế giải thuật (Algorithm Paradigms)

Trước: [[MOC_05_Graphs]] | Tổng hợp: [[00_DSA_Master_Map]] | Tiếp theo: [[MOC_07_Advanced_Strings]]

> [!abstract] Trọng tâm chương
> Đây là chương quyết định khả năng giải quyết bài toán mới: thay vì học thuộc code từng bài, bạn làm chủ các **khuôn mẫu tư duy giải thuật** từ sắp xếp, tìm kiếm nhị phân trên tập đáp án, hai con trỏ, cửa sổ trượt, tham lam, quay lui cho đến quy hoạch động (Dynamic Programming).

---

## 📑 Danh sách Atomic Notes

1. **[[Sorting_Algorithms]]**
   * Nhóm $O(n^2)$: Selection Sort, Bubble Sort, Insertion Sort (nhanh nhất trên mảng nhỏ hoặc gần như đã sắp xếp).
   * Nhóm $O(n \log n)$: Merge Sort (ổn định, chia để trị), Quick Sort (phân hoạch Lomuto & Hoare, chọn Pivot ngẫu nhiên), Heap Sort (tại chỗ $O(1)$ bộ nhớ).
   * Nhóm tuyến tính $O(n + k)$ không so sánh: Counting Sort, Radix Sort, Bucket Sort.
   * *Tham khảo bài giảng cũ:* [[ctdl/Sorting]]
2. **[[Binary_Search_Two_Pointers_Sliding_Window]]**
   * **Binary Search**: Tìm biên trái (`lower_bound`), biên phải (`upper_bound`), tìm kiếm trên mảng xoay vòng và **Binary Search on Answer** (tìm giá trị tối ưu thỏa mãn hàm đơn điệu `check(mid)`).
   * **Two Pointers**: Hai đầu thu hẹp vào giữa (mảng đã sắp xếp) và hai con trỏ cùng chiều (nén mảng, loại bỏ trùng lặp).
   * **Sliding Window**: Cửa sổ kích thước cố định $K$ và cửa sổ co giãn động tìm đoạn con ngắn nhất/dài nhất thỏa mãn điều kiện.
3. **[[Greedy_and_Divide_Conquer]]**
   * **Divide & Conquer**: Chia bài toán thành các bài toán con độc lập, giải và gộp kết quả (Merge Sort, Quick Sort, Đếm cặp nghịch thế, Lũy thừa nhị phân).
   * **Greedy**: Phương pháp chứng minh tính đúng đắn bằng **Exchange Argument** (lập luận tráo đổi), bài toán lập lịch (Activity Selection), xếp khoảng (Intervals) và cây mã hóa Huffman.
4. **[[Backtracking]]**
   * Khuôn mẫu `choose -> explore -> unchoose` trên cây quyết định trạng thái.
   * Kỹ thuật sắp xếp trước & cắt tỉa nhánh cận (Pruning) để tránh lặp trùng và giảm không gian tìm kiếm.
   * Các bài toán kinh điển: Sinh tập con (Subsets), Hoán vị (Permutations), Tổ hợp (Combinations), N-Queens, Sudoku Solver.
5. **[[Dynamic_Programming]]**
   * Hai điều kiện bắt buộc: **Cấu trúc con tối ưu (Optimal Substructure)** và **Bài toán con gối nhau (Overlapping Subproblems)**.
   * Hai cách tiếp cận: Top-down (Đệ quy có nhớ — Memoization) vs Bottom-up (Bảng phương án — Tabulation) và tối ưu không gian bộ nhớ.
   * Các họ bài toán DP cốt lõi: 1D DP, Grid 2D DP, Ba lô (0/1 & Unbounded Knapsack), Dãy con tăng dài nhất (LIS $O(n^2)$ & $O(n \log n)$), Xâu con chung dài nhất (LCS) và Bitmask DP.
6. **[[Advanced_DP_Interval_and_Tree]]**
   * **Interval DP**: Quy hoạch động gộp đoạn $[l, r]$ theo độ dài tăng dần (nhân chuỗi ma trận) trong $O(n^3)$.
   * **Tree DP**: Quy hoạch động trên cây qua DFS post-order trong $O(n)$ và **Edit Distance (Levenshtein)** trong $O(n \cdot m)$.

---

## ✅ Checklist nắm vững kiến thức
- [ ] Phân tích được tính ổn định (Stability) và bộ nhớ phụ của từng thuật toán sắp xếp.
- [ ] Nhận diện ngay dấu hiệu bài toán *Binary Search on Answer* ("tìm giá trị nhỏ nhất của giá trị lớn nhất...").
- [ ] Phân biệt được khi nào Tham lam (Greedy) sai và bắt buộc phải chuyển sang Quy hoạch động (DP).
- [ ] Xây dựng được công thức truy hồi DP qua 4 bước: Định nghĩa trạng thái $\rightarrow$ Công thức chuyển $\rightarrow$ Bài toán cơ sở $\rightarrow$ Thứ tự tính.
