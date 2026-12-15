---
type: concept
module: "[[MOC_04_Trees_Heaps]]"
status: learning
time_avg: "O(log n)"
time_worst: "O(log n)"
space: "O(n)"
tags:
  - dsa/concept
  - avl-tree
  - red-black-tree
  - balanced-tree
---

# Cây cân bằng tự động: AVL Tree & Red-Black Tree

Trước: [[Binary_Trees_and_BST]] | Quay lại: [[MOC_04_Trees_Heaps]] | Tiếp theo: [[Heaps_and_Priority_Queues]]

> [!abstract] Định nghĩa cốt lõi
> **Cây cân bằng tự động** tự tái cấu trúc thông qua các **phép xoay (Rotations)** sau mỗi lần chèn hoặc xóa để đảm bảo chiều cao cây luôn bị chặn ở mức $h = O(\log n)$, triệt tiêu trường hợp suy biến $O(n)$ của BST thường.

---

## 1. Cây AVL (Adelson-Velsky & Landis)

* **Bất biến cân bằng:** Tại mọi nút $u$, hệ số cân bằng $\text{BF}(u) = \text{height}(u.\text{left}) - \text{height}(u.\text{right}) \in \{-1, 0, +1\}$.
* **4 trường hợp mất cân bằng & cách xoay:**

| Trường hợp | Điều kiện nhận diện tại nút mất cân bằng $z$ | Hành động sửa |
| :--- | :--- | :--- |
| **Left-Left (LL)** | $\text{BF}(z) > 1$ và $\text{BF}(z.\text{left}) \ge 0$ | Xoay phải đơn tại $z$ (`rotateRight(z)`) |
| **Right-Right (RR)** | $\text{BF}(z) < -1$ và $\text{BF}(z.\text{right}) \le 0$ | Xoay trái đơn tại $z$ (`rotateLeft(z)`) |
| **Left-Right (LR)** | $\text{BF}(z) > 1$ và $\text{BF}(z.\text{left}) < 0$ | Xoay trái tại $z.\text{left}$, sau đó xoay phải tại $z$ |
| **Right-Left (RL)** | $\text{BF}(z) < -1$ và $\text{BF}(z.\text{right}) > 0$ | Xoay phải tại $z.\text{right}$, sau đó xoay trái tại $z$ |

---

## 2. Cây Đỏ-Đen (Red-Black Tree) & B-Tree

### 5 bất biến của Red-Black Tree
1. Mỗi nút có màu **Đỏ (Red)** hoặc **Đen (Black)**.
2. Nút gốc (Root) luôn màu **Đen**.
3. Mọi nút lá `NIL` đều màu **Đen**.
4. Nút **Đỏ** không thể có con màu **Đỏ** (không có 2 nút đỏ liên tiếp).
5. Mọi đường đi từ một nút bất kỳ tới các lá `NIL` hậu duệ đều chứa **cùng số lượng nút Đen** (Black-Height).

$\implies$ Đường đi dài nhất (xen kẽ Đen–Đỏ) không bao giờ vượt quá **2 lần** đường đi ngắn nhất (toàn Đen), đảm bảo $h \le 2 \log_2(n + 1) = O(\log n)$.

### So sánh AVL vs Red-Black Tree vs B-Tree

| Tiêu chí | AVL Tree | Red-Black Tree | B-Tree / B+ Tree |
| :--- | :--- | :--- | :--- |
| **Độ cân bằng** | Cân bằng nghiêm ngặt ($h \le 1.44 \log_2 n$) | Cân bằng lỏng hơn ($h \le 2 \log_2 n$) | Cây nhiều nhánh cân bằng tuyệt đối |
| **Tốc độ tìm kiếm** | Nhanh hơn một chút | Nhanh ($O(\log n)$) | Tối ưu cho đọc/ghi đĩa (giảm Disk I/O) |
| **Tốc độ chèn / xóa** | Chậm hơn (nhiều phép xoay hơn) | Nhanh hơn (tối đa 2–3 phép xoay) | Tối ưu theo block bộ nhớ |
| **Ứng dụng thực tế** | Hệ thống đọc nhiều, ít ghi | `std::map`, `std::set` (C++), `TreeMap` (Java) | Hệ quản trị CSDL (MySQL InnoDB, PostgreSQL) |
