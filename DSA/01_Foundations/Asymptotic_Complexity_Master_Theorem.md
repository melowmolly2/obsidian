---
type: concept
module: "[[MOC_01_Complexity_Math]]"
status: learning
time_avg: "O(...)"
time_worst: "O(...)"
space: "O(...)"
tags:
  - dsa/concept
  - complexity
  - master-theorem
---

# Phân tích độ phức tạp tiệm cận & Định lý thợ (Master Theorem)

Quay lại: [[MOC_01_Complexity_Math]] | Tiếp theo: [[Recursion_and_Bit_Manipulation]]

> [!abstract] Định nghĩa cốt lõi
> Độ phức tạp thuật toán đo lường tốc độ tăng trưởng của **số phép tính cơ bản (Time)** và **dung lượng bộ nhớ phụ (Space)** khi kích thước đầu vào $n \to \infty$, bỏ qua hằng số nhân và các số hạng bậc thấp.

---

## 1. Ba ký hiệu tiệm cận ($O, \Omega, \Theta$)

![[viz_dsa_complexity_growth.png]]
*So sánh tốc độ tăng trưởng của các lớp độ phức tạp thời gian phổ biến từ $O(1)$ đến $O(2^n)$.*

Cho hai hàm không âm $f(n)$ và $g(n)$:

| Ký hiệu | Tên gọi | Định nghĩa toán học ($\exists c > 0, n_0 > 0, \forall n \ge n_0$) | Ý nghĩa trực quan |
| :--- | :--- | :--- | :--- |
| **$f(n) = O(g(n))$** | Big-O | $0 \le f(n) \le c \cdot g(n)$ | **Cận trên**: thuật toán chạy chậm nhất không vượt quá bậc của $g(n)$. |
| **$f(n) = \Omega(g(n))$** | Big-Omega | $0 \le c \cdot g(n) \le f(n)$ | **Cận dưới**: thuật toán cần ít nhất bậc của $g(n)$ để hoàn thành. |
| **$f(n) = \Theta(g(n))$** | Big-Theta | $c_1 \cdot g(n) \le f(n) \le c_2 \cdot g(n)$ | **Cận chặt**: tốc độ tăng trưởng của $f(n)$ tương đương chính xác với $g(n)$. |

### Thứ tự tăng trưởng chuẩn (từ nhanh đến chậm)
$$O(1) < O(\log \log n) < O(\log n) < O(\sqrt{n}) < O(n) < O(n \log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$$

---

## 2. Phân tích khấu hao (Amortized Analysis)

Một số thao tác thỉnh thoảng rất tốn kém ($O(n)$) nhưng xảy ra hiếm đến mức chi phí trung bình trên một chuỗi $m$ thao tác liên tiếp chỉ là $O(1)$.
* **Ví dụ kinh điển (`std::vector::push_back`):** Bắt đầu với dung lượng $1$, mỗi lần đầy thì nhân đôi kích thước ($1 \to 2 \to 4 \to 8 \dots \to n$). Tổng số phần tử phải sao chép sau $n$ lần thêm là:
  $$1 + 2 + 4 + \dots + \frac{n}{2} < n \implies \text{Chi phí trung bình mỗi lần thêm} = \frac{n + n}{n} = O(1)$$
* **Ứng dụng khác:** [[Disjoint_Set_Union]] (Path Compression) và [[Stacks_Queues_Monotonic]] (mỗi phần tử vào và ra khỏi stack tối đa 1 lần $\implies$ tổng vòng lặp `while` qua toàn bộ mảng chỉ tốn $O(n)$).

---

## 3. Định lý thợ (Master Theorem)

Áp dụng cho hệ thức truy hồi dạng chia để trị:
$$T(n) = a \cdot T\left(\frac{n}{b}\right) + f(n) \quad (a \ge 1, b > 1)$$

Đặt **số mũ tới hạn** $c_{\text{crit}} = \log_b a$. So sánh $f(n)$ với $n^{\log_b a}$:

| Trường hợp | Điều kiện | Nghiệm tiệm cận $T(n)$ | Ví dụ điển hình |
| :--- | :--- | :--- | :--- |
| **Case 1** | $f(n) = O\left(n^{\log_b a - \varepsilon}\right)$ với $\varepsilon > 0$ | $\Theta\left(n^{\log_b a}\right)$ | Cây phân đoạn: $T(n) = 2T(n/2) + O(1) \implies \Theta(n)$ |
| **Case 2** | $f(n) = \Theta\left(n^{\log_b a} \log^k n\right)$ ($k \ge 0$) | $\Theta\left(n^{\log_b a} \log^{k+1} n\right)$ | Merge Sort: $T(n) = 2T(n/2) + \Theta(n) \implies \Theta(n \log n)$<br>Binary Search: $T(n) = T(n/2) + \Theta(1) \implies \Theta(\log n)$ |
| **Case 3** | $f(n) = \Omega\left(n^{\log_b a + \varepsilon}\right)$ và $a f(n/b) \le c f(n)$ | $\Theta(f(n))$ | $T(n) = 2T(n/2) + \Theta(n^2) \implies \Theta(n^2)$ |

> [!warning] Khi nào Master Theorem KHÔNG áp dụng được?
> - Số bài toán con không giảm theo tỷ lệ chia đều, ví dụ $T(n) = T(n - 1) + O(1) \implies O(n)$ hoặc $T(n) = T(n-1) + T(n-2) \implies O(2^n)$.
> - Khi đó, hãy vẽ **cây đệ quy (Recursion Tree)** và cộng chi phí trên từng tầng.
