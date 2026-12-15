---
type: concept
module: "[[MOC_02_Linear_Structures]]"
status: learning
time_avg: "O(1) access / O(n) insert-delete"
time_worst: "O(n)"
space: "O(n)"
tags:
  - dsa/concept
  - arrays
  - strings
  - prefix-sum
---

# Mảng (Arrays), Chuỗi (Strings) & Prefix Sum

Quay lại: [[MOC_02_Linear_Structures]] | Tiếp theo: [[Linked_Lists]]

> [!abstract] Định nghĩa cốt lõi
> **Mảng** lưu trữ các phần tử cùng kiểu trên một vùng nhớ **liền kề nhau**, cho phép tính trực tiếp địa chỉ phần tử thứ $i$ theo công thức $\text{base\_addr} + i \times \text{size}$ trong $O(1)$ và tận dụng tối đa CPU Cache Locality.

---

## 1. Bảng độ phức tạp

| Thao tác | Mảng tĩnh (Static) | Mảng động (`vector` / `list`) | Ghi chú |
| :--- | :---: | :---: | :--- |
| Truy cập theo chỉ số `a[i]` | $O(1)$ | $O(1)$ | Tính trực tiếp địa chỉ ô nhớ |
| Tìm kiếm chưa sắp xếp | $O(n)$ | $O(n)$ | Duyệt tuyến tính |
| Chèn / Xóa ở **cuối** | — | $O(1)$ *(amortized)* | Đôi khi nhân đôi dung lượng tốn $O(n)$ |
| Chèn / Xóa ở **đầu hoặc giữa** | $O(n)$ | $O(n)$ | Phải dịch chuyển toàn bộ phần tử phía sau |

---

## 2. Hai kỹ thuật biến đổi mảng cốt lõi

### A. Mảng cộng dồn (Prefix Sum — Truy vấn tổng đoạn $O(1)$)
Cho mảng $A[1 \dots n]$. Xây dựng $P[i] = P[i-1] + A[i]$ (với $P[0] = 0$) trong $O(n)$:
* **Tổng đoạn $[L, R]$:** $\text{sum}(L, R) = P[R] - P[L - 1]$ trong $O(1)$.
* **Mở rộng 2D trên ma trận:**
  $$P[i][j] = A[i][j] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]$$
  $$\text{sum}(r_1, c_1 \to r_2, c_2) = P[r_2][c_2] - P[r_1-1][c_2] - P[r_2][c_1-1] + P[r_1-1][c_1-1]$$

### B. Mảng hiệu (Difference Array — Cập nhật đoạn $O(1)$)
Khi có $Q$ truy vấn yêu cầu cộng thêm giá trị $v$ vào mọi phần tử trong đoạn $[L, R]$ rồi mới hỏi mảng cuối cùng:
1. Khởi tạo $D[i] = A[i] - A[i-1]$.
2. Mỗi lần tăng đoạn $[L, R]$ lên $v$: chỉ cần `D[L] += v` và `D[R + 1] -= v` trong $O(1)$.
3. Cuối cùng, tính mảng cộng dồn của $D$ để khôi phục mảng $A$ sau tất cả truy vấn trong $O(n)$.

---

## 3. Lưu ý quan trọng về Chuỗi (Strings)

* **Python & Java (`str` / `String`):** Chuỗi là **bất biến (Immutable)**. Nối chuỗi trong vòng lặp `s += ch` tạo ra một bản sao mới mỗi lần $\implies$ tốn $O(n^2)$! Luôn gom vào `list` rồi dùng `"".join(parts)` (Python) hoặc `StringBuilder` (Java) để đạt $O(n)$.
* **C++ (`std::string`):** Chuỗi là **khả biến (Mutable)**, thao tác `s.push_back(ch)` hoặc `s += ch` tốn $O(1)$ amortized tương tự `std::vector<char>`.
