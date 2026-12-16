---
type: concept
module: "[[MOC_01_Complexity_Math]]"
status: learning
time_avg: "O(n log n) lower bound"
time_worst: "O(n log n)"
space: "O(1)"
tags:
  - dsa/concept
  - proofs
  - loop-invariant
  - amortized
  - decision-tree
---

# Chứng minh đúng đắn, Phân tích khấu hao Thế năng & Cây quyết định

Trước: [[Recursion_and_Bit_Manipulation]] | Quay lại: [[MOC_01_Complexity_Math]]

> [!abstract] Định nghĩa cốt lõi
> Trong các kỳ thi đại học và phỏng vấn chuyên sâu, ngoài việc viết code, bạn cần chứng minh **tính đúng đắn của thuật toán** bằng bất biến vòng lặp, đánh giá **độ phức tạp khấu hao** bằng phương pháp thế năng và chứng minh **cận dưới lý thuyết** $\Omega(n \log n)$ bằng mô hình cây quyết định.

---

## 1. Chứng minh tính đúng đắn bằng Bất biến vòng lặp (Loop Invariant)

Để chứng minh một thuật toán lặp đúng, ta chọn một mệnh đề logic $P$ (bất biến vòng lặp) và chứng minh đủ 3 bước quy nạp:
1. **Khởi tạo (Initialization):** $P$ đúng ngay trước lần lặp đầu tiên.
2. **Duy trì (Maintenance):** Nếu $P$ đúng trước một lần lặp, thì $P$ vẫn đúng sau khi kết thúc lần lặp đó.
3. **Kết thúc (Termination):** Khi vòng lặp dừng lại, điều kiện dừng kết hợp với $P$ suy ra trực tiếp tính đúng đắn của kết quả bài toán.

### Ví dụ chuẩn: Insertion Sort
* **Bất biến $P$:** Tại đầu mỗi bước lặp thứ $i$ ($1 \le i < n$), mảng con $A[0 \dots i-1]$ chứa đúng $i$ phần tử ban đầu nhưng đã được **sắp xếp tăng dần**.
* **Khởi tạo ($i = 1$):** Mảng con $A[0 \dots 0]$ chỉ có 1 phần tử nên hiển nhiên đã sắp xếp.
* **Duy trì:** Vòng lặp trong dịch chuyển các phần tử lớn hơn `key = A[i]` sang phải 1 vị trí và chèn `key` vào đúng chỗ trống $\implies$ $A[0 \dots i]$ giữ nguyên tập phần tử và có thứ tự tăng dần.
* **Kết thúc ($i = n$):** Mảng con $A[0 \dots n-1]$ (toàn bộ mảng) đã được sắp xếp tăng dần.

---

## 2. Phân tích khấu hao bằng Phương pháp Thế năng (Potential Method)

Gọi $D_i$ là trạng thái cấu trúc dữ liệu sau thao tác thứ $i$, và $\Phi(D_i) \ge 0$ là **hàm thế năng** đo lượng "năng lượng tích trữ" (với $\Phi(D_0) = 0$ và $\Phi(D_i) \ge \Phi(D_0)$).

Chi phí khấu hao (Amortized Cost) $\hat{c}_i$ của thao tác thứ $i$ có chi phí thực tế $c_i$ là:
$$\hat{c}_i = c_i + \Phi(D_i) - \Phi(D_{i-1})$$

Tổng chi phí thực tế sau $n$ thao tác bị chặn trên bởi tổng chi phí khấu hao:
$$\sum_{i=1}^{n} c_i = \sum_{i=1}^{n} \hat{c}_i - (\Phi(D_n) - \Phi(D_0)) \le \sum_{i=1}^{n} \hat{c}_i$$

### Ví dụ: Mảng động nhân đôi dung lượng (`std::vector::push_back`)
* Đặt hàm thế năng: $\Phi(D_i) = 2 \cdot \text{size}_i - \text{cap}_i$ (luôn $\ge 0$ vì $\text{size}_i \ge \text{cap}_i / 2$).
* **Trường hợp 1 (Chưa đầy, $\text{size} < \text{cap}$):** $c_i = 1$, $\Delta \Phi = 2(s + 1) - c - (2s - c) = 2 \implies \hat{c}_i = 1 + 2 = 3 = O(1)$.
* **Trường hợp 2 (Mảng đầy, $\text{size} = \text{cap} = k$, nhân đôi lên $2k$):**
  * Chi phí thực tế: $c_i = k + 1$ (sao chép $k$ phần tử cũ + chèn 1 phần tử mới).
  * Biến thiên thế năng: $\Phi(D_i) = 2(k + 1) - 2k = 2$, trong khi $\Phi(D_{i-1}) = 2k - k = k \implies \Delta \Phi = 2 - k$.
  * Chi phí khấu hao: $\hat{c}_i = (k + 1) + (2 - k) = 3 = O(1)$.

---

## 3. Cận dưới $\Omega(n \log n)$ của Sắp xếp so sánh (Decision Tree)

> [!important] Định lý cận dưới (Lower Bound Theorem)
> Mọi thuật toán sắp xếp chỉ dựa trên phép so sánh hai phần tử đều phải thực hiện ít nhất **$\Omega(n \log n)$** phép so sánh trong trường hợp xấu nhất.

* **Chứng minh bằng Cây quyết định:**
  1. Một mảng gồm $n$ phần tử phân biệt có đúng **$n!$ hoán vị** đầu vào khác nhau.
  2. Mỗi phép so sánh $a_i \le a_j$ rẽ cây nhị phân thành 2 nhánh (Đúng / Sai).
  3. Để phân biệt được toàn bộ $n!$ hoán vị, cây quyết định nhị phân chiều cao $h$ phải có ít nhất $n!$ nút lá:
     $$2^h \ge \text{số lá} \ge n! \implies h \ge \log_2(n!)$$
  4. Áp dụng xấp xỉ Stirling $\ln(n!) = n \ln n - n + O(\ln n)$:
     $$h \ge \log_2(n!) = \Omega(n \log n)$$
  5. Chiều cao $h$ chính là số phép so sánh tối đa trên đường đi dài nhất từ gốc tới lá (trường hợp xấu nhất).
