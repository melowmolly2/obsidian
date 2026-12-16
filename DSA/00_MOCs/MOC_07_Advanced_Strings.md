---
tags:
  - moc
  - dsa
  - strings
---

# MOC 07 — Xử lý chuỗi nâng cao (Advanced Strings)

Trước: [[MOC_06_Algorithm_Paradigms]] | Tổng hợp: [[00_DSA_Master_Map]]

> [!abstract] Trọng tâm chương
> Thuật toán vét cạn tìm mẫu chuỗi con $P$ độ dài $m$ trong văn bản $T$ độ dài $n$ tốn $O(n \cdot m)$ vì mỗi lần không khớp phải quay lui con trỏ từ đầu. Chương này tổng hợp 3 thuật toán kinh điển đạt thời gian tuyến tính $O(n + m)$ bằng cách tái sử dụng thông tin tiền tố hoặc mã băm trượt.

---

## 📑 Danh sách Atomic Notes

1. **[[String_Matching_Algorithms]]**
   * **KMP (Knuth-Morris-Pratt)**: Mảng tiền tố dài nhất trùng hậu tố (`LPS` / `Prefix Function` $\pi$), ứng dụng tìm chu kỳ nhỏ nhất của chuỗi.
   * **Z-Algorithm**: Mảng $Z[i]$ lưu độ dài tiền tố chung dài nhất giữa chuỗi $S$ và hậu tố bắt đầu tại $i$ trong $O(n)$.
   * **Rabin-Karp (Rolling Hash)**: Băm đa thức trượt trên cửa sổ độ dài $m$ để so sánh chuỗi trong $O(1)$ (dùng Double Modulo để triệt tiêu xung đột).
   * *Thực hành khớp mẫu KMP:* [[Prob_05_String_KMP_Happy_Prefix]]

---

## ✅ Checklist nắm vững kiến thức
- [ ] Tính tay được mảng `LPS` (Prefix Function) cho một chuỗi mẫu bất kỳ.
- [ ] Cài đặt được KMP hoặc Z-Algorithm để tìm tất cả vị trí xuất hiện của mẫu trong thời gian $O(n + m)$.
- [ ] Hiểu cách tính Rolling Hash của một đoạn con $[L, R]$ bất kỳ trong $O(1)$ sau bước tiền xử lý $O(n)$.
