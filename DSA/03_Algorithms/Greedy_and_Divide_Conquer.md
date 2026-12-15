---
type: concept
module: "[[MOC_06_Algorithm_Paradigms]]"
status: learning
time_avg: "O(n log n)"
time_worst: "O(n log n)"
space: "O(1) - O(n)"
tags:
  - dsa/concept
  - greedy
  - divide-and-conquer
---

# Tham lam (Greedy) & Chia để trị (Divide & Conquer)

Trước: [[Binary_Search_Two_Pointers_Sliding_Window]] | Quay lại: [[MOC_06_Algorithm_Paradigms]] | Tiếp theo: [[Backtracking]]

> [!abstract] Định nghĩa cốt lõi
> - **Chia để trị (Divide & Conquer):** Chia bài toán lớn thành các bài toán con **độc lập không giao nhau**, giải đệ quy từng phần rồi gộp kết quả (Merge Sort, Quick Sort, Đếm cặp nghịch thế).
> - **Tham lam (Greedy):** Ở mỗi bước luôn chọn phương án **tối ưu cục bộ** với kỳ vọng dẫn đến tối ưu toàn cục mà không bao giờ quay lui xét lại.

---

## 1. Phân biệt Tham lam (Greedy) vs Quy hoạch động (DP)

| Tiêu chí | Tham lam (Greedy) | Quy hoạch động ([[Dynamic_Programming]]) |
| :--- | :--- | :--- |
| **Cách ra quyết định** | Chọn 1 lựa chọn tốt nhất ngay tại bước hiện tại, không xét hậu quả tương lai. | Xét **mọi** lựa chọn khả dĩ dựa trên kết quả tối ưu đã lưu của các bài toán con. |
| **Quay lui / Xét lại** | Không bao giờ sửa quyết định cũ. | Tổng hợp từ nhiều trạng thái trước đó. |
| **Ví dụ đổi tiền (Coin Change)** | Hệ tiền chuẩn `[1, 5, 10, 20, 50]`: chọn đồng lớn nhất trước $\implies$ **Đúng**. | Hệ tiền bất kỳ `[1, 3, 4]` đổi `6`: Greedy chọn `4 + 1 + 1` (3 tờ) $\implies$ **SAI**, DP chọn `3 + 3` (2 tờ) $\implies$ **Đúng**. |

---

## 2. Các bài toán Tham lam kinh điển

1. **Activity Selection / Non-overlapping Intervals:** Chọn nhiều cuộc họp không trùng giờ nhất $\implies$ Sắp xếp tăng dần theo **thời điểm kết thúc (`end`)** và luôn chọn cuộc họp kết thúc sớm nhất.
2. **Fractional Knapsack (Ba lô phân số):** Được phép chia nhỏ vật phẩm $\implies$ Sắp xếp giảm dần theo đơn giá $\frac{\text{value}}{\text{weight}}$.
3. **Huffman Coding:** Nén dữ liệu không mất mát bằng cách luôn gộp 2 nút có tần suất nhỏ nhất (dùng Min-Heap).
4. **Jump Game / Gas Station:** Duy trì tầm với xa nhất `maxReach` hoặc kiểm tra tổng thặng dư nhiên liệu.
