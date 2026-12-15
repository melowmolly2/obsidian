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
> Trước khi thiết kế giải thuật, cần công cụ toán học để đo lường tốc độ tăng trưởng của thời gian chạy và bộ nhớ. Chương này trang bị ký hiệu tiệm cận ($O, \Omega, \Theta$), cách giải hệ thức truy hồi bằng Định lý thợ (Master Theorem), tư duy đệ quy qua Call Stack và kỹ thuật thao tác Bit.

---

## 📑 Danh sách Atomic Notes

1. **[[Asymptotic_Complexity_Master_Theorem]]**
   * Định nghĩa hình thức và trực quan của Big-$O$, Big-$\Omega$, Big-$\Theta$.
   * Thứ tự tăng trưởng chuẩn: $O(1) < O(\log \log n) < O(\log n) < O(\sqrt{n}) < O(n) < O(n \log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$.
   * Phân tích khấu hao (Amortized Analysis — Aggregate, Accounting, Potential) cho mảng động và DSU.
   * Định lý thợ (Master Theorem) cho hệ thức $T(n) = aT(n/b) + f(n)$ và cây đệ quy.
2. **[[Recursion_and_Bit_Manipulation]]**
   * Cấu trúc ngăn xếp lời gọi (Call Stack), điều kiện dừng (Base Case), bài toán con (Recursive Step) và khử đệ quy.
   * Các phép toán Bitwise cơ bản (`&`, `|`, `^`, `~`, `<<`, `>>`) và các thủ thuật Bitmask kinh điển (`n & (n-1)`, `n & -n`, kiểm tra lũy thừa của 2, hoán đổi không biến tạm).
3. **[[Correctness_and_Lower_Bounds]]**
   * Chứng minh tính đúng đắn bằng **Bất biến vòng lặp (Loop Invariant)** (Khởi tạo – Duy trì – Kết thúc).
   * Chứng minh cận dưới $\Omega(n \log n)$ của sắp xếp so sánh bằng **Cây quyết định (Decision Tree)** và phân tích khấu hao bằng **Phương pháp Thế năng (Potential Method)**.

---

## ✅ Checklist nắm vững kiến thức
- [ ] Tính được độ phức tạp thời gian và không gian của vòng lặp lồng nhau (kể cả bước nhảy nhân/chia đôi).
- [ ] Áp dụng thành thạo Master Theorem cho Merge Sort, Binary Search, Karatsuba, Strassen.
- [ ] Vẽ được cây đệ quy và xác định kích thước bộ nhớ Stack tối đa.
- [ ] Thành thạo 6 phép thao tác bit cơ bản: bật bit, tắt bit, đảo bit, kiểm tra bit thứ $k$, lấy bit 1 thấp nhất (`lowbit`).
