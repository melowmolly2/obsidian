---
type: concept
module: "[[MOC_01_Complexity_Math]]"
status: learning
time_avg: "O(n log n)"
time_worst: "O(n log n)"
space: "O(1)"
tags:
  - dsa/concept
  - proofs
  - loop-invariant
  - decision-tree
  - potential-method
---

# Chứng minh đúng đắn, Bất biến vòng lặp & Cây quyết định

Trước: [[Recursion_and_Bit_Manipulation]] | Quay lại: [[MOC_01_Complexity_Math]]

> [!abstract] Định nghĩa cốt lõi
> Để chứng minh một thuật toán luôn đúng và đạt cận độ phức tạp tối ưu trên mọi đầu vào hợp lệ, khoa học máy tính sử dụng ba công cụ chuẩn: **Bất biến vòng lặp (Loop Invariant)** cho tính đúng đắn, **Cây quyết định (Decision Tree)** cho cận dưới lý thuyết, và **Phương pháp Thế năng (Potential Method)** cho độ phức tạp khấu hao.

---

## 1. Chứng minh tính đúng đắn bằng Bất biến vòng lặp (Loop Invariant)

Một mệnh đề $P$ là **bất biến vòng lặp** nếu thỏa mãn đủ 3 bước quy nạp toán học:
1. **Khởi tạo (Initialization):** $P$ đúng ngay trước lần lặp đầu tiên.
2. **Duy trì (Maintenance):** Nếu $P$ đúng trước một lần lặp, thì $P$ vẫn đúng sau khi kết thúc lần lặp đó.
3. **Kết thúc (Termination):** Khi điều kiện dừng xảy ra, tính chất $P$ kết hợp với điều kiện thoát vòng lặp suy ra trực tiếp bài toán đã được giải đúng.

### Ví dụ chuẩn thi tự luận: Binary Search trên đoạn $[l, r]$
* **Mệnh đề bất biến $P$:** Nếu phần tử mục tiêu `target` tồn tại trong mảng `a`, thì chỉ số của nó chắc chắn nằm trong đoạn `[l, r]`.
* **Khởi tạo:** Ban đầu `l = 0, r = n - 1` nên `[0, n - 1]` bao trùm toàn bộ mảng $\implies P$ đúng.
* **Duy trì:** Tại bước tính `mid`:
  * Nếu `a[mid] == target`: trả về `mid` (đúng).
  * Nếu `a[mid] < target`: vì mảng tăng dần, `target` không thể nằm trong `[l, mid]`, nên thu hẹp về `[mid + 1, r]` bảo toàn $P$.
  * Nếu `a[mid] > target`: thu hẹp về `[l, mid - 1]` bảo toàn $P$.
* **Kết thúc:** Vòng lặp dừng khi `l > r`, tức đoạn `[l, r]` rỗng. Theo $P$, `target` không thể tồn tại trong mảng $\implies$ trả về `-1`.

---

## 2. Cận dưới $\Omega(n \log n)$ của Sắp xếp so sánh (Decision Tree)

Mọi thuật toán sắp xếp chỉ dựa trên phép so sánh cặp phần tử (`a[i] < a[j]`) đều có thể biểu diễn dưới dạng một **cây nhị phân quyết định**:
* Mỗi nút trong là một phép so sánh $a_i \le a_j$ (rẽ trái nếu Đúng, rẽ phải nếu Sai).
* Mỗi nút lá tương ứng với một hoán vị đầu ra của $n$ phần tử.
* Để phân biệt được toàn bộ **$n!$ hoán vị** khác nhau của $n$ phần tử phân biệt, cây quyết định phải có ít nhất $L \ge n!$ nút lá.
* Một cây nhị phân chiều cao $h$ có tối đa $2^h$ nút lá:
  $$2^h \ge n! \implies h \ge \log_2(n!)$$
* Áp dụng công thức xấp xỉ Stirling $\ln(n!) = n \ln n - n + O(\ln n)$:
  $$h = \Omega(n \log n)$$
$\implies$ Không tồn tại thuật toán sắp xếp dựa trên phép so sánh nào nhanh hơn $\Omega(n \log n)$ trong trường hợp xấu nhất. Các thuật toán đạt $O(n + k)$ như Counting Sort hay Radix Sort phá vỡ cận này bằng cách không dùng phép so sánh trực tiếp giữa hai phần tử.

---

## 3. Phân tích khấu hao bằng Phương pháp Thế năng (Potential Method)

Định nghĩa một hàm thế năng $\Phi(D_i) \ge 0$ đo "năng lượng tích trữ" của cấu trúc dữ liệu sau thao tác thứ $i$ (với $\Phi(D_0) = 0$). **Chi phí khấu hao (Amortized Cost)** $\hat{c}_i$ được xác định bởi:
$$\hat{c}_i = c_i + \Phi(D_i) - \Phi(D_{i-1})$$
Trong đó $c_i$ là chi phí thực tế. Cộng vế theo vế qua $m$ thao tác:
$$\sum_{i=1}^m \hat{c}_i = \sum_{i=1}^m c_i + \Phi(D_m) - \Phi(D_0) \ge \sum_{i=1}^m c_i$$

### Áp dụng cho mảng động nhân đôi kích thước (`push_back`)
* Đặt $\Phi(D_i) = 2 \cdot \text{size}_i - \text{capacity}_i$ (luôn $\ge 0$ vì $\text{size} \ge \text{capacity}/2$).
* **Trường hợp 1 (Chưa đầy, $\text{size} < \text{capacity}$):** $c_i = 1$, $\Delta \Phi = 2(1) - 0 = 2 \implies \hat{c}_i = 1 + 2 = 3 = O(1)$.
* **Trường hợp 2 (Vừa đầy, $\text{size} = \text{capacity} = k$):** Cấp phát mảng mới kích thước $2k$, sao chép $k$ phần tử và thêm 1 phần tử mới nên $c_i = k + 1$.
  $$\Delta \Phi = [2(k + 1) - 2k] - [2k - k] = 2 - k$$
  $$\implies \hat{c}_i = (k + 1) + (2 - k) = 3 = O(1)$$
* Cả hai trường hợp đều cho chi phí khấu hao đúng bằng $3 = O(1)$.
