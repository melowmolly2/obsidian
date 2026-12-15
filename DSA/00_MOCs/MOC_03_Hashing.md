---
tags:
  - moc
  - dsa
  - hashing
---

# MOC 03 — Bảng băm & Kỹ thuật băm (Hashing)

Trước: [[MOC_02_Linear_Structures]] | Tổng hợp: [[00_DSA_Master_Map]] | Tiếp theo: [[MOC_04_Trees_Heaps]]

> [!abstract] Trọng tâm chương
> Bảng băm đánh đổi không gian bộ nhớ lấy tốc độ tra cứu trung bình $O(1)$ bằng cách ánh xạ khóa (key) bất kỳ sang chỉ số mảng thông qua **hàm băm (Hash Function)**. Chương này giải thích cách thiết kế hàm băm tốt, hai trường phái xử lý đụng độ (Collision Resolution) và cách phòng tránh bẫy thoái hóa $O(n)$.

---

## 📑 Danh sách Atomic Notes

1. **[[Hash_Tables]]**
   * Nguyên lý hàm băm, tính tất định (Deterministic) và phân phối đều (Uniform Distribution).
   * Xử lý đụng độ:
     * **Separate Chaining** (Dây chuyền — dùng Linked List hoặc Balanced BST khi bucket dài).
     * **Open Addressing** (Địa chỉ mở — Linear Probing, Quadratic Probing, Double Hashing và khái niệm Tombstone khi xóa).
   * Hệ số tải ($\alpha = n / m$) và cơ chế **Rehashing** khi vượt ngưỡng.
   * Ứng dụng thực chiến: Hash Set, Hash Map, Frequency Counting, Two-Sum pattern, Prefix Sum + Hash Map.

---

## ✅ Checklist nắm vững kiến thức
- [ ] Phân tích được ưu/nhược điểm giữa Separate Chaining và Open Addressing (về cache locality và xử lý xóa phần tử).
- [ ] Hiểu nguyên nhân bảng băm rơi vào trường hợp xấu nhất $O(n)$ và cách dùng Custom Hash (`splitmix64`) trong C++.
- [ ] Sử dụng thành thạo Hash Map để giảm độ phức tạp từ $O(n^2)$ xuống $O(n)$ trong các bài toán tìm cặp/đoạn con có tổng bằng $K$.
