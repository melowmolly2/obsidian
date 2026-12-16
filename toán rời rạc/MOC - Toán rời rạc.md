---
tags:
  - discrete-math
  - toan-roi-rac
  - moc
  - uet
course: MAT1101 — Toán rời rạc (Discrete Mathematics — Rosen)
---

# MOC — Toán rời rạc (Discrete Mathematics)

> [!abstract] Tổng quan học phần `MAT1101`
> Môn **Toán rời rạc** (theo giáo trình Kenneth H. Rosen) trang bị tư duy chứng minh toán học, số học mã hóa, tổ hợp đếm, lý thuyết đồ thị–cây và đại số Boolean — là nền móng trực tiếp cho [[00_DSA_Master_Map|Cấu trúc dữ liệu & Giải thuật]], [[MOC - Trí tuệ nhân tạo|Trí tuệ nhân tạo]] và [[MOC - Cơ sở dữ liệu|Cơ sở dữ liệu]].

---

## Bản đồ tổng thể môn học

```mermaid
flowchart TD
    Root["Toán rời rạc (MAT1101)"] --> C1["[[Chương 1 - Logic, Tập hợp, Hàm và Quy nạp toán học]]"]
    C1 --> C2["[[Chương 2 - Số học và Quan hệ (Relations)]]"]
    C1 --> C3["[[Chương 3 - Tổ hợp đếm, Nguyên lý Dirichlet và Hàm sinh]]"]
    C2 --> C4["[[Chương 4 - Lý thuyết Đồ thị và Cây]]"]
    C3 --> C4
    C1 --> C5["[[Chương 5 - Đại số Boolean và Tối thiểu hóa hàm logic]]"]

    C2 -.-> ST["[[Sổ tay ôn thi - Toán rời rạc]]"]
    C3 -.-> ST
    C4 -.-> ST
    C5 -.-> ST
    ST -.-> BT["[[Bài tập tiêu biểu - Toán rời rạc]]"]
```

---

## Mục lục chi tiết

| Tài liệu | Nội dung trọng tâm |
|---|---|
| [[Chương 1 - Logic, Tập hợp, Hàm và Quy nạp toán học]] | Logic mệnh đề & vị từ ($\forall, \exists$), Luật suy diễn, Phản chứng, Quy nạp yếu/mạnh, Tập hợp, Đơn ánh/Toàn ánh/Song ánh, Lực lượng tập Cantor |
| [[Chương 2 - Số học và Quan hệ (Relations)]] | Chia hết, Euclid & Euclid mở rộng, Đồng dư & Nghịch đảo modulo, Định lý Phần dư Trung Hoa (CRT), Fermat nhỏ; Quan hệ 2 ngôi (Phản xạ/Đối xứng/Phản đối xứng/Bắc cầu), Tương đương, Thứ tự bộ phận (Poset & Hasse) |
| [[Chương 3 - Tổ hợp đếm, Nguyên lý Dirichlet và Hàm sinh]] | Quy tắc cộng/nhân, Chỉnh hợp/Tổ hợp lặp & không lặp, Nhị thức Newton, Nguyên lý Bù–Trừ & Mất thứ tự $D_n$, Nguyên lý Dirichlet, Hệ thức truy hồi & Hàm sinh |
| [[Chương 4 - Lý thuyết Đồ thị và Cây]] | Bậc & Bổ đề bắt tay, Liên thông, Euler & Hamilton, Đồ thị hai phía & Phẳng ($v-e+f=2$, Kuratowski), Tô màu đồ thị, Cây khung Kruskal/Prim, Huffman, Dijkstra & Ford–Fulkerson |
| [[Chương 5 - Đại số Boolean và Tối thiểu hóa hàm logic]] | Tiên đề đại số Boolean, Minterm/Maxterm (DNF/CNF chính tắc), Cổng logic & Mạch cộng, **Bìa Karnaugh (K-map 2–4 biến)** & Quine–McCluskey |
| [[Sổ tay ôn thi - Toán rời rạc]] | Bảng phân biệt 4 công thức Đếm, Bảng kiểm tra tính chất Quan hệ, Quy trình giải Hệ thức truy hồi & K-map, Top bẫy thi `MAT1101` |
| [[Bài tập tiêu biểu - Toán rời rạc]] | 10 bài tập tự luận tiêu biểu phủ đủ 5 chương kèm đáp án chi tiết gấp gọn |
