---
tags:
  - moc
  - dsa
  - complexity
  - math
---

# MOC 01 — Nền tảng Toán & Phân tích độ phức tạp

Quay lại: [[00_DSA_Master_Map]] | Tiếp theo: [[MOC_02_Linear_Structures]]

> [!abstract] Trọng tâm chương
> Trước khi thiết kế giải thuật, cần công cụ toán học để đo lường tốc độ tăng trưởng của thời gian chạy và bộ nhớ, đồng thời chứng minh tính đúng đắn và cận dưới của thuật toán.

---

## 📑 Danh sách Atomic Notes

1. **[[Asymptotic_Complexity_Master_Theorem]]**
   * Định nghĩa hình thức và trực quan của Big-$O$, Big-$\Omega$, Big-$\Theta$.
   * Thứ tự tăng trưởng chuẩn, phân tích khấu hao (Amortized) và Định lý thợ (Master Theorem).
2. **[[Recursion_and_Bit_Manipulation]]**
   * Cấu trúc ngăn xếp lời gọi (Call Stack), khử đệ quy và các phép thao tác Bitwise (`&`, `|`, `^`, `~`, `<<`, `>>`, Bitmask).
3. **[[Correctness_and_Lower_Bounds]]**
   * Chứng minh tính đúng đắn bằng Bất biến vòng lặp (Loop Invariant).
   * Phân tích khấu hao bằng phương pháp Thế năng (Potential Method).
   * Chứng minh cận dưới $\Omega(n \log n)$ của sắp xếp so sánh bằng Cây quyết định (Decision Tree).

---

## ✅ Checklist nắm vững kiến thức
- [ ] Tính được độ phức tạp thời gian và không gian của vòng lặp lồng nhau và hệ thức truy hồi.
- [ ] Chứng minh được tính đúng đắn của thuật toán bằng 3 bước Loop Invariant và cận dưới $\Omega(n \log n)$ bằng Decision Tree.
- [ ] Thành thạo các phép thao tác bit cơ bản: bật/tắt/đảo bit, kiểm tra bit thứ $k$ và lấy `lowbit`.
