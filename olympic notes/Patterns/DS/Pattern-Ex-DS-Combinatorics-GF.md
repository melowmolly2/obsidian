---
title: "[Pattern-Ex] Tổ Hợp & Hàm Sinh - Bài tập & Gợi ý giải"
date: 2026-12-11
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/to-hop
aliases:
  - "[Pattern-Ex] Tổ hợp và hàm sinh"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Combinatorics-GF]]"
  - "[[Pattern-DS-Complex-Numbers]]"
  - "[[Pattern-DS-Matrix-Power]]"
---

# 🎯 TỔ HỢP & HÀM SINH - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Phân biệt ngay bài **không thứ tự** (OGF / Stars & Bars / PIE) với bài **có thứ tự** (EGF / Truy hồi / Ma trận) trước khi viết công thức.
> **Mục tiêu**: Giải gọn và không sai số học các bài Tuần 3, Tuần 6 Đại số 2026 và Kỷ yếu OLP.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | DS 2026 Tuần 6 (Ex 3.1) | Số nghiệm nguyên của $x_1 + x_2 + x_3 + x_4 = 27$ với $3 \le x_i \le 8$ | [[olympic notes/2026/pdf_sources/Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf#page=33|Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf]] | 33 | ⭐⭐ | | | Đổi $y_i = x_i - 3 \in [0, 5]$ + OGF $(1-x^6)^4(1-x)^{-4}$ |
| 2 | DS 2026 Tuần 6 (Ex 3.2) | Giỏ quà $n$ quả: táo chẵn, cam chia hết cho 5, tối đa 4 lê, tối đa 1 đào | [[olympic notes/2026/pdf_sources/Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf#page=33|Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf]] | 33 | ⭐⭐ | | | Nhân 4 OGF rút gọn về $\frac{1 + x^5}{(1 - x)^2}$ |
| 3 | DS 2026 Tuần 6 (Ex 3.3) | Chứng minh $\alpha_n = \beta_n$ (phân hoạch thành số lẻ = phân hoạch thành số phân biệt) | [[olympic notes/2026/pdf_sources/Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf#page=33|Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf]] | 33 | ⭐⭐ | | | Tích vô hạn $\prod (1 + x^k) = \prod \frac{1-x^{2k}}{1-x^k}$ |
| 4 | DS 2026 Tuần 3 Tổ hợp (Bài 1.3) | Số xâu độ dài $n$ trên $\{a, b, c, d\}$ có lẻ chữ $a$ và lẻ chữ $b$ | [[olympic notes/2026/pdf_sources/Đại số tuần 3 (Tổ hợp).pdf#page=1|Đại số tuần 3 (Tổ hợp).pdf]] | 1 | ⭐⭐⭐ | | | EGF $\sinh^2(x) e^{2x}$ hoặc Roots of Unity |
| 5 | DS 2026 Tuần 3 Tổ hợp (Bài 1.2) | Số toàn ánh từ tập $n$ phần tử lên tập $n - 2$ phần tử ($n \ge 3$) | [[olympic notes/2026/pdf_sources/Đại số tuần 3 (Tổ hợp).pdf#page=1|Đại số tuần 3 (Tổ hợp).pdf]] | 1 | ⭐⭐ | | | Phân hoạch tạo ảnh $\{3, 1, \dots\}$ và $\{2, 2, 1, \dots\}$ |
| 6 | DS 2026 Trên lớp Tuần 6 (Bài 5, 6, 8, 9) | Bỏ đúng 1 thư ($7 D_6$); hình vuông trên lưới $13 \times 13$; xâu cấm `00, 11`; lát gạch $2 \times n$ | [[olympic notes/2026/pdf_sources/Đại số trên lớp tuần 6 (Tổ hợp - Đa thức).pdf#page=1|Đại số trên lớp tuần 6 (Tổ hợp - Đa thức).pdf]] | 1 | ⭐⭐⭐ | | | Derangement / Lưới chuẩn cấp $k$ / Truy hồi |
| 7 | DS 2026 BTVN Tuần 6 (Bài 7 & 8) | Tô màu đa giác đều 12 cạnh cấm đa giác đều đơn sắc; phát 5 mã đề cho 24 người bàn tròn | [[olympic notes/2026/pdf_sources/Đại số btvn tuần 6.pdf#page=1|Đại số btvn tuần 6.pdf]] | 1 | ⭐⭐⭐ | | | Đa giác đều nội tiếp 12 đỉnh là tam giác đều & hình vuông! |
| 8 | DS 2026 Tuần 3 Tổ hợp (Bài 2.3, 2.6, 2.7) | Dirichlet: 9 số $\le 50$ có 2 tập con rời nhau cùng tổng; chuỗi chia hết theo phần lẻ | [[olympic notes/2026/pdf_sources/Đại số tuần 3 (Tổ hợp).pdf#page=1|Đại số tuần 3 (Tổ hợp).pdf]] | 1 | ⭐⭐⭐ | | | $2^9 - 1 = 511 > 414$; phân tích $m = 2^s m_1$ |
| 9 | OLP 2016 Tổ hợp (Đề xuất 7.9) | Giỏ trái cây $2016$ quả (chuối chẵn, chia hết cho 5, lê $\le 9$, xoài $\le 1$) | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2016_Ky_yeu.pdf#page=123|OTSV2016_Ky_yeu.pdf]] | 123 | ⭐⭐ | | | OGF $\frac{1 + x^5}{(1 - x)^2} \implies 2017 + 2012 = 4029$ |
| 10 | OLP 2016 / 2012 (Đề xuất) | Số xâu độ dài $n$ trên $\{a, b, c, d\}$ không chứa chuỗi con `"ab"` | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2016_Ky_yeu.pdf#page=20|OTSV2016_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | Truy hồi $u_n = 4u_{n-1} - u_{n-2}$ |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Số nghiệm nguyên $x_1 + x_2 + x_3 + x_4 = 27$ với $3 \le x_i \le 8$ (DS 2026 Tuần 6)
**Hướng dẫn**:
1. Đặt $y_i = x_i - 3 \in \{0, 1, 2, 3, 4, 5\}$. Phương trình trở thành:
   $$ y_1 + y_2 + y_3 + y_4 = 27 - 12 = 15, \qquad 0 \le y_i \le 5. $$
2. Hàm sinh của mỗi biến $y_i$ là $1 + x + x^2 + x^3 + x^4 + x^5 = \frac{1 - x^6}{1 - x}$.
3. Hàm sinh cho tổng 4 biến là:
   $$ G(x) = \left(\frac{1 - x^6}{1 - x}\right)^4 = (1 - x^6)^4 (1 - x)^{-4} = \left(1 - 4x^6 + 6x^{12} - 4x^{18} + x^{24}\right) \sum_{r=0}^\infty \binom{r + 3}{3} x^r. $$
4. Lấy hệ số $[x^{15}] G(x)$:
   $$ [x^{15}] G(x) = \binom{18}{3} - 4 \binom{12}{3} + 6 \binom{6}{3} = 816 - 4 \cdot 220 + 6 \cdot 20 = 816 - 880 + 120 = 56. $$
   *(Mẹo đối xứng: thay $z_i = 5 - y_i \in [0, 5] \implies z_1 + z_2 + z_3 + z_4 = 20 - 15 = 5$, không chạm trần $5$ nên đáp số bằng ngay $\binom{5 + 4 - 1}{3} = \binom{8}{3} = 56$!)*

---

### Bài 2 & Bài 9: Giỏ quà $n$ quả bằng Hàm sinh (DS 2026 Tuần 6 & OLP 2016)
**Hướng dẫn (DS 2026 Ex 3.2 — táo chẵn, cam chia hết cho 5, lê $\le 4$, đào $\le 1$)**:
1. Viết hàm sinh từng loại quả:
   - Táo (số chẵn): $A(x) = 1 + x^2 + x^4 + \dots = \frac{1}{1 - x^2}$.
   - Cam (chia hết cho 5): $B(x) = 1 + x^5 + x^{10} + \dots = \frac{1}{1 - x^5}$.
   - Lê (tối đa 4 quả): $C(x) = 1 + x + x^2 + x^3 + x^4 = \frac{1 - x^5}{1 - x}$.
   - Đào (tối đa 1 quả): $D(x) = 1 + x$.
2. Nhân 4 hàm sinh và rút gọn chéo:
   $$ G(x) = \frac{1}{1 - x^2} \cdot \frac{1}{1 - x^5} \cdot \frac{1 - x^5}{1 - x} \cdot (1 + x) = \frac{1 + x}{(1 - x)(1 + x)(1 - x)} = \frac{1}{(1 - x)^2} = \sum_{n=0}^\infty (n + 1) x^n. $$
3. **Đáp số**: Với mọi $n \ge 0$, có đúng **$n + 1$** cách chọn giỏ quà!
   *(Ở bài OLP 2016 trang 123, lê tối đa 9 quả nên $C(x) = \frac{1 - x^{10}}{1 - x} = \frac{(1 - x^5)(1 + x^5)}{1 - x}$, cho $G(x) = \frac{1 + x^5}{(1 - x)^2} \implies [x^{2016}] G(x) = 2017 + 2012 = 4029$.)*

---

### Bài 4: Số xâu độ dài $n$ trên $\{a, b, c, d\}$ có lẻ chữ $a$ và lẻ chữ $b$ (DS 2026 Tuần 3)
**Hướng dẫn (Dùng Hàm sinh mũ EGF)**:
1. Gọi $u_n$ là số xâu thỏa mãn. Hàm sinh mũ cho từng chữ cái:
   - Chữ $a$ (số lần lẻ): $\sinh x = \frac{e^x - e^{-x}}{2}$.
   - Chữ $b$ (số lần lẻ): $\sinh x = \frac{e^x - e^{-x}}{2}$.
   - Chữ $c$ và $d$ (tùy ý): mỗi chữ là $e^x$.
2. Hàm sinh mũ của dãy $(u_n)$ là:
   $$ \widehat{G}(x) = \sum_{n=0}^\infty u_n \frac{x^n}{n!} = \left(\frac{e^x - e^{-x}}{2}\right)^2 e^{2x} = \frac{1}{4}\left(e^{2x} - 2 + e^{-2x}\right) e^{2x} = \frac{1}{4}\left(e^{4x} - 2e^{2x} + 1\right). $$
3. Đọc hệ số của $\frac{x^n}{n!}$ với $n \ge 1$:
   $$ u_n = \frac{4^n - 2 \cdot 2^n}{4} = 4^{n - 1} - 2^{n - 1}. $$
   *(Kiểm tra với $n = 2$: $4^1 - 2^1 = 2$, khớp ví dụ `ab, ba` trong đề!)*

---

### Bài 5: Số toàn ánh từ tập $n$ phần tử lên tập $n - 2$ phần tử (DS 2026 Tuần 3)
**Hướng dẫn**:
- Vì miền xác định có $n$ phần tử và tập đích có $n - 2$ phần tử, mỗi phần tử tập đích nhận ít nhất 1 tạo ảnh, nên phân hoạch tạo ảnh của $n - 2$ phần tử chỉ có đúng 2 dạng:
  1. **Dạng $(3, 1, 1, \dots, 1)$**: Chọn 3 phần tử chung 1 ảnh ($\binom{n}{3}$ cách), sau đó gán song ánh $n - 2$ khối này vào $n - 2$ phần tử đích ($(n - 2)!$ cách).
  2. **Dạng $(2, 2, 1, \dots, 1)$**: Chọn 2 cặp không phân biệt thứ tự từ $n$ phần tử ($\frac{1}{2}\binom{n}{2}\binom{n-2}{2} = 3\binom{n}{4}$ cách), sau đó gán song ánh $n - 2$ khối vào $n - 2$ phần tử đích ($(n - 2)!$ cách).
- **Tổng số toàn ánh**: $\left[\binom{n}{3} + 3\binom{n}{4}\right](n - 2)! = \frac{n(n-1)(n-2)(3n-5)}{24} (n - 2)!$.

---

### Bài 6: Bốn bài đếm tiêu biểu (DS 2026 Trên lớp Tuần 6)
- **Bài 5 (7 bưu thiếp, đúng 1 lá đúng phong bì)**:
  - Chọn 1 lá bỏ đúng phong bì: $\binom{7}{1} = 7$ cách.
  - 6 lá còn lại bỏ sai hoàn toàn: $D_6 = 6!\left(1 - 1 + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!} + \frac{1}{6!}\right) = 265$ cách.
  - Đáp số: $7 \times 265 = 1855$ cách.
- **Bài 6 (Hình vuông trên lưới $13 \times 13$ điểm)**:
  - Cạnh tối đa của lưới là $N - 1 = 12$. Mỗi hình vuông chuẩn cạnh $s$ ($1 \le s \le 12$) chứa đúng $s$ hình vuông nội tiếp (1 thẳng + $s - 1$ nghiêng) và có $(13 - s)^2$ vị trí.
  - Tổng số hình vuông: $\sum_{s=1}^{12} s(13 - s)^2 = \frac{13^2(13^2 - 1)}{12} = \frac{169 \times 168}{12} = 2366$.
- **Bài 8 (Xâu tam phân trên $\{0, 1, 2\}$ cấm `00` và `11`)**:
  - Đặt $a_n$ là số xâu hợp lệ độ dài $n$ ($a_1 = 3, a_2 = 7$).
  - Xét ký tự cuối: nếu kết thúc bằng `'2'` có $a_{n-1}$ xâu; nếu kết thúc bằng `'0'` hoặc `'1'`, ký tự áp chót không được trùng nó (2 lựa chọn), nên có $2 a_{n-1}$ tổng cộng? **Cẩn thận**: từ mỗi xâu độ dài $n - 1$, ta luôn thêm được `'2'` (1 cách) và thêm được đúng **1** trong hai ký tự `'0'` hoặc `'1'` nếu ký tự cuối là `'0'`/`'1'`, hoặc **2** ký tự nếu ký tự cuối là `'2'`!
  - Chính xác: số xâu kết thúc bằng `'2'` ở độ dài $n - 1$ là $a_{n-2}$, nên:
    $$ a_n = 2 a_{n-1} + a_{n-2} \quad (a_1 = 3, a_2 = 7) \implies a_n = \frac{(1 + \sqrt{2})^{n+1} + (1 - \sqrt{2})^{n+1}}{2}. $$
- **Bài 9 (Lát hình chữ nhật $2 \times n$ bằng gạch $2 \times 1$, $1 \times 2$, $2 \times 2$)**:
  - Xét cột cuối bên phải:
    - Đặt 1 viên đứng $2 \times 1$: còn $R_{n-1}$ cách.
    - Đặt 2 viên ngang $1 \times 2$ chồng nhau: còn $R_{n-2}$ cách.
    - Đặt 1 viên vuông $2 \times 2$: còn $R_{n-2}$ cách.
  - Vậy $R_n = R_{n-1} + 2 R_{n-2}$ với $R_1 = 1, R_2 = 3 \implies R_3 = 5$, và giải phương trình đặc trưng $\lambda^2 - \lambda - 2 = 0 \implies \lambda \in \{2, -1\}$:
    $$ R_n = \frac{2^{n+1} + (-1)^n}{3} \implies R_{2026} = \frac{2^{2027} + 1}{3}. $$

---

### Bài 7: Tô màu 12 đỉnh đa giác đều & Phát đề bàn tròn (DS 2026 BTVN Tuần 6)
- **Bài 7 (12 đỉnh đa giác đều, 2 màu, không có đa giác đều con đơn sắc)**:
  - Các đa giác đều nội tiếp 12 đỉnh chỉ có thể là: **tam giác đều** (4 bộ 3 đỉnh cách đều 4 bước), **hình vuông** (3 bộ 4 đỉnh cách đều 3 bước), **lục giác đều** (2 bộ — nhưng chứa tam giác đều!), **12-giác đều** (1 bộ — cũng chứa tam giác đều!).
  - Do đó điều kiện bài toán tương đương với: **không có tam giác đều đơn sắc VÀ không có hình vuông đơn sắc**!
  - Chia 12 đỉnh thành 4 lớp đồng dư $\pmod 4$ (3 hình vuông $S_1, S_2, S_3$ theo bước $3$) và 3 lớp $\pmod 3$ (4 tam giác đều $T_1, T_2, T_3, T_4$ theo bước $4$). Vì $\gcd(3, 4) = 1$, theo Định lý Thặng dư Trung Hoa (CRT), 12 đỉnh chính là bảng $3 \times 4$ (hàng = 3 hình vuông, cột = 4 tam giác đều)!
  - Ta cần điền $\{0, 1\}$ vào bảng $3 \times 4$ sao cho **không có hàng nào toàn giống nhau** và **không có cột nào toàn giống nhau**:
    - Mỗi cột (4 cột độc lập) chỉ có $2^3 - 2 = 6$ cách điền (vì cột độ dài 3 không toàn 0, không toàn 1: có ba cột loại $(2\text{ số }0, 1\text{ số }1)$ và ba cột loại $(1\text{ số }0, 2\text{ số }1)$).
    - Tổng số cách điền không có cột đơn sắc là $6^4 = 1296$.
    - Dùng PIE trừ đi trường hợp có hàng đơn sắc: không thể có 2 hàng đơn sắc khác màu (vì khi đó cột chỉ có độ dài 3 sẽ không còn đơn sắc nếu hàng 3 ngược lại, thực ra kiểm tra trực tiếp: nếu hàng 1 toàn 0 thì mỗi cột còn 2 vị trí tự do và không được toàn 0 $\implies 3^4 = 81$ cách; nếu 2 hàng cùng toàn 0 thì hàng 3 phải toàn 1 $\implies 1$ cách).
    - Theo PIE (2 màu $\times$ 3 hàng):
      $$ 6^4 - 2\left[\binom{3}{1} 3^4 - \binom{3}{2} 1^4 + 0\right] + 2 \cdot 3 \cdot 1 = 1296 - 2(243 - 3) + 6 = 822 \text{ cách}! $$
- **Bài 8 (24 thí sinh bàn tròn, 5 mã đề)**:
  - Áp dụng trực tiếp công thức đa thức sắc số của đồ thị vòng $C_{24}$ với $k = 5$:
    $$ P_{C_{24}}(5) = (5 - 1)^{24} + (-1)^{24}(5 - 1) = 4^{24} + 4. $$

---

### Bài 8: Hai bài Dirichlet kinh điển (DS 2026 Tuần 3 Tổ hợp)
- **Bài 2.3 (9 số tự nhiên $\le 50 \implies$ 2 tập con rời nhau có tổng bằng nhau)**:
  - Có $2^9 - 1 = 511$ tập con khác rỗng.
  - Tổng của mỗi tập con khác rỗng là số nguyên dương lớn nhất không vượt quá $50 + 49 + \dots + 42 = 414$.
  - Vì $511 > 414$, theo Dirichlet tồn tại 2 tập con khác rỗng $A \ne B$ có cùng tổng. Bỏ đi phần chung $A \cap B$, thu được $A \setminus B$ và $B \setminus A$ là hai tập con **rời nhau** có cùng tổng!
- **Bài 2.7 ($3n + 1$ số nguyên dương $\le 4n \implies \exists a < b < c: a \mid b \mid c$)**:
  - Viết mỗi số $x_i = 2^{s_i} m_i$ với $m_i \in \{1, 3, 5, \dots, 4n - 1\}$ (có đúng $2n$ số lẻ $\le 4n$).
  - Nếu có ít nhất 1 phần lẻ xuất hiện $\ge 3$ lần: $2^{s_1} m < 2^{s_2} m < 2^{s_3} m$ cho ngay chuỗi chia hết độ dài 3!
  - Nếu không, mỗi trong $2n$ phần lẻ xuất hiện tối đa 2 lần, mà có $3n + 1$ số $\implies$ có ít nhất $(3n + 1) - 2n = n + 1$ phần lẻ xuất hiện **đúng 2 lần**!
  - Gọi tập $n + 1$ phần lẻ xuất hiện 2 lần đó là $M \subset \{1, 3, \dots, 4n - 1\}$. Xét tập $M$ gồm $n + 1$ số nguyên dương $\le 4n - 1$: viết mỗi $m \in M$ dưới dạng $m = 3^{t} r$ với $3 \nmid r$? (Chưa đủ vì có $\frac{8}{3}n$ số không chia hết cho 3.) Thay vào đó: lấy mỗi phần lẻ $m \in M$ (có 2 số dạng $2^{s_1} m < 2^{s_2} m$, chú ý $2^{s_2} m \le 4n \implies m \le 2n$!).
  - **Chốt hạ cực đẹp**: Vì $2^{s_2} m \le 4n$ và $s_2 \ge 1$, mọi $m \in M$ đều thỏa **$m \le 2n$**! Mà tập $\{1, 3, 5, \dots, 2n - 1\}$ chỉ có đúng **$n$ số lẻ**, trong khi $|M| = n + 1$ — **mâu thuẫn ngay lập tức**! Vậy bắt buộc phải có một phần lẻ xuất hiện $\ge 3$ lần!

---

## 3. BẢNG PHÂN TÍCH SAI LẦM

| STT | Lỗi sai thường gặp | Nguyên nhân gốc rễ | Cách khắc phục |
|---|---|---|---|
| 1 | Ở Bài 6 (xâu tam phân cấm `00, 11`) viết nhầm $a_n = 3a_{n-1} - 2a_{n-2}$ | Nhầm sang bài chỉ cấm một chuỗi con độ dài 2 (`"ab"`) | Phân loại theo ký tự cuối: kết thúc `'2'` ($a_{n-2}$) vs kết thúc `'0'`/`'1'` ($a_{n-1} - a_{n-2}$) |
| 2 | Ở Bài 7 (12 đỉnh đa giác đều) quên mất ngũ giác/lục giác đều đều chứa tam giác đều | Liệt kê tất cả ước của 12 mà không rút gọn điều kiện tối giản | Chỉ giữ các ước nguyên tố $p \mid 12$ ($p = 2 \to$ hình vuông; $p = 3 \to$ tam giác đều) |
| 3 | Ở Bài 8 (Bài 2.7) tìm chuỗi chia hết giữa các phần lẻ khác nhau | Quên chặn $s_2 \ge 1 \implies m \le 2n$ | Khai thác ngay $2^{s_2} m \le 4n \implies m \le 2n$ để đếm số lẻ $\le 2n$ |

---

## 4. TIẾN ĐỘ LUYỆN TẬP (PROGRESS TRACKING)

- [ ] Giải độc lập Bài 1, 2, 3 (3 bài Hàm sinh & Phân hoạch DS 2026 Tuần 6)
- [ ] Giải độc lập Bài 4 (EGF), Bài 7 (bảng CRT $3 \times 4$) và Bài 8 (Dirichlet $3n+1$ số $\le 4n$)
- [ ] Luyện thêm phần đa thức của DS 2026 Tuần 6 trong [[Pattern-Ex-DS-Polynomial-Roots-Equations]]
