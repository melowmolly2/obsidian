---
tags:
  - discrete-math
  - toan-roi-rac
  - moc
  - uet
course: UET.MAT1057 — Toán học rời rạc (Discrete Mathematics — Rosen)
---

# MOC — Toán học rời rạc (`UET.MAT1057`)

> [!abstract] Tổng quan học phần `UET.MAT1057` (3 tín chỉ — ĐH Công Nghệ, ĐHQGHN)
> Môn **Toán học rời rạc** (theo giáo trình *Kenneth H. Rosen* và đề cương 15 tuần `UET.MAT1057`) trang bị tư duy chứng minh logic, đại số Boolean & mạch số, số học mã hóa (Euclid, CRT, **RSA, Diffie–Hellman**), quy nạp & tổ hợp đếm nâng cao, lý thuyết đồ thị–cây và **ngôn ngữ hình thức, Automat hữu hạn & Máy Turing** — là nền móng trực tiếp cho [[00_DSA_Master_Map|Cấu trúc dữ liệu & Giải thuật]], [[MOC - Trí tuệ nhân tạo|Trí tuệ nhân tạo]] và [[MOC - Cơ sở dữ liệu|Cơ sở dữ liệu]].

---

## Bản đồ tổng thể 15 tuần (`UET.MAT1057`)

```mermaid
flowchart TD
    Root["Toán học rời rạc (UET.MAT1057)"] --> C1["[[Chương 1 - Logic, Tập hợp, Hàm và Quy nạp toán học|Chương 1: Logic, Chứng minh & Quy nạp (Tuần 1-2, 5)]]"]
    C1 --> C5["[[Chương 5 - Đại số Boolean và Tối thiểu hóa hàm logic|Chương 5: Đại số Bool & Mạch logic (Tuần 3)]]"]
    C1 --> C2["[[Chương 2 - Số học và Quan hệ (Relations)|Chương 2: Độ phức tạp, Số học, RSA & Quan hệ (Tuần 3-4)]]"]
    C1 --> C3["[[Chương 3 - Tổ hợp đếm, Nguyên lý Dirichlet và Hàm sinh|Chương 3: Phép đếm, Truy hồi & Hàm sinh (Tuần 6-8)]]"]
    C2 --> C4["[[Chương 4 - Lý thuyết Đồ thị và Cây|Chương 4: Đồ thị, Đường đi ngắn nhất, Phẳng & Cây (Tuần 9-11)]]"]
    C3 --> C4
    C4 --> C6["[[Chương 6 - Văn phạm, Automat hữu hạn, Tập chính quy và Máy Turing|Chương 6: Văn phạm, Automat, Regex & Máy Turing (Tuần 12-15)]]"]

    C2 -.-> ST["[[Sổ tay ôn thi - Toán rời rạc]]"]
    C3 -.-> ST
    C4 -.-> ST
    C5 -.-> ST
    C6 -.-> ST
    ST -.-> BT["[[Bài tập tiêu biểu - Toán rời rạc]]"]
```

---

## Mục lục chi tiết

| Tài liệu | Nội dung trọng tâm (chuẩn `UET.MAT1057`) |
|---|---|
| [[Chương 1 - Logic, Tập hợp, Hàm và Quy nạp toán học]] | Logic mệnh đề & vị từ ($\forall, \exists$), Chứng minh chính tắc/rỗng/tầm thường/phản đảo/phản chứng, **Quy nạp yếu/mạnh & Định nghĩa đệ quy**, Tập hợp, Hàm & Lực lượng Cantor *(Tuần 1–2, 5)* |
| [[Chương 2 - Số học và Quan hệ (Relations)]] | Độ tăng hàm ($O, \Omega, \Theta$), $P$ vs $NP$, Euclid mở rộng, Đồng dư tuyến tính & CRT, Fermat/Euler, Căn nguyên thủy & Log rời rạc, **RSA & Diffie–Hellman**; Quan hệ tương đương & Poset Hasse *(Tuần 3–4)* |
| [[Chương 3 - Tổ hợp đếm, Nguyên lý Dirichlet và Hàm sinh]] | 4 mô hình đếm, Đồng nhất thức **Vandermonde**, Bù–Trừ & $D_n$, Dirichlet, Hệ thức truy hồi (Fibonacci, Tháp Hà Nội, Chia để trị) & **Hàm sinh mở rộng** *(Tuần 6–8)* |
| [[Chương 4 - Lý thuyết Đồ thị và Cây]] | Bắt tay, Ma trận kề $A^k$, Đẳng cấu, Khớp/Cầu, Euler & Hamilton, **Dijkstra & Floyd–Warshall**, Phẳng ($v-e+f=2$, Kuratowski), Tô màu, Cây $m$-phân, Duyệt cây & Ba Lan, **Cây quyết định, Huffman, Prim/Kruskal**, Max-Flow *(Tuần 9–11)* |
| [[Chương 5 - Đại số Boolean và Tối thiểu hóa hàm logic]] | Đại số Boolean, Minterm/Maxterm, **Bìa Karnaugh (K-map)**, Quine–McCluskey, Cổng `NAND/NOR` đầy đủ & **Mạch biểu quyết, Half Adder, Full Adder** *(Tuần 3)* |
| [[Chương 6 - Văn phạm, Automat hữu hạn, Tập chính quy và Máy Turing]] | Văn phạm cấu trúc đoạn & **Phân cấp Chomsky**, Cây dẫn xuất, **BNF**, Máy Mealy/Moore, **DFA & NFA**, Biểu thức chính quy & **Định lý Kleene**, PDA, LBA, **Máy Turing, Church–Turing & Halting Problem** *(Tuần 12–15 — 25% đề cuối kỳ)* |
| [[Sổ tay ôn thi - Toán rời rạc]] | Bảng tra nhanh toàn bộ 6 chương `MAT1057`, Phân cấp Chomsky, Quy trình RSA, K-map & Top 10 bẫy thi |
| [[Bài tập tiêu biểu - Toán rời rạc]] | 12 bài tập tự luận tiêu biểu phủ đủ 6 chương (kèm RSA, Văn phạm BNF, DFA/Regex & Máy Turing) có đáp án chi tiết |
