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
priority: core
study_status: todo
---

# 🎯 TỔ HỢP & HÀM SINH - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Phân biệt ngay bài **không thứ tự** (OGF / Stars & Bars / PIE) với bài **có thứ tự** (EGF / Truy hồi / Ma trận) trước khi viết công thức.
> **Mục tiêu**: Giải gọn và không sai số học các bài Tuần 3, Tuần 6 Đại số 2026 và Kỷ yếu OLP.

---

## 1. DANH SÁCH BÀI TẬP (TỪ KHÓA 2026 & KỶ YẾU OLP)

| STT | Nguồn | Nội dung bài toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|---|---|---|---|---|---|---|---|---|
| 1 | DS 2026 Tuần 6 (Ex 3.1) | Số nghiệm nguyên của $x_1 + x_2 + x_3 + x_4 = 27$ với $3 \le x_i \le 8$ | [[olympic notes/2026/pdf_sources/Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf#page=33\|Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf]] | 33 | ⭐⭐ | | | Đổi $y_i = x_i - 3 \in [0, 5]$ + OGF $(1-x^6)^4(1-x)^{-4}$ |
| 2 | DS 2026 Tuần 6 (Ex 3.2) | Giỏ quà $n$ quả: táo chẵn, cam chia hết cho 5, tối đa 4 lê, tối đa 1 đào | [[olympic notes/2026/pdf_sources/Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf#page=33\|Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf]] | 33 | ⭐⭐ | | | Nhân 4 OGF rút gọn về $\frac{1}{(1 - x)^2}$ |
| 3 | DS 2026 Tuần 6 (Ex 3.3) | Chứng minh $\alpha_n = \beta_n$ (phân hoạch thành số lẻ = phân hoạch thành số phân biệt) | [[olympic notes/2026/pdf_sources/Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf#page=33\|Đại số bài giảng tuần 6 (Tổ hợp - Đa thức).pdf]] | 33 | ⭐⭐ | | | Tích vô hạn $\prod (1 + x^k) = \prod \frac{1-x^{2k}}{1-x^k}$ |
| 4 | DS 2026 Tuần 3 Tổ hợp (Bài 1.3) | Số xâu độ dài $n$ trên $\{a, b, c, d\}$ có lẻ chữ $a$ và lẻ chữ $b$ | [[olympic notes/2026/pdf_sources/Đại số tuần 3 (Tổ hợp).pdf#page=1\|Đại số tuần 3 (Tổ hợp).pdf]] | 1 | ⭐⭐⭐ | | | EGF $\sinh^2(x) e^{2x}$ hoặc Roots of Unity |
| 5 | DS 2026 Tuần 3 Tổ hợp (Bài 1.2) | Số toàn ánh từ tập $n$ phần tử lên tập $n - 2$ phần tử ($n \ge 3$) | [[olympic notes/2026/pdf_sources/Đại số tuần 3 (Tổ hợp).pdf#page=1\|Đại số tuần 3 (Tổ hợp).pdf]] | 1 | ⭐⭐ | | | Phân hoạch tạo ảnh $\{3, 1, \dots\}$ và $\{2, 2, 1, \dots\}$ |
| 6 | DS 2026 Trên lớp Tuần 6 (Bài 5, 6, 8, 9) | Bỏ đúng 1 thư ($7 D_6$); hình vuông trên lưới $13 \times 13$; xâu cấm `00, 11`; lát gạch $2 \times n$ | [[olympic notes/2026/pdf_sources/Đại số trên lớp tuần 6 (Tổ hợp - Đa thức).pdf#page=1\|Đại số trên lớp tuần 6 (Tổ hợp - Đa thức).pdf]] | 1 | ⭐⭐⭐ | | | Derangement / Lưới chuẩn cấp $k$ / Truy hồi |
| 7 | DS 2026 BTVN Tuần 6 (Bài 7 & 8) | Tô màu đa giác đều 12 cạnh cấm đa giác đều đơn sắc; phát 5 mã đề cho 24 người bàn tròn | [[olympic notes/2026/pdf_sources/Đại số btvn tuần 6.pdf#page=1\|Đại số btvn tuần 6.pdf]] | 1 | ⭐⭐⭐ | | | Đa giác đều nội tiếp 12 đỉnh là tam giác đều & hình vuông |
| 8 | DS 2026 Tuần 3 Tổ hợp (Bài 2.3, 2.6, 2.7) | Dirichlet: 9 số $\le 50$ có 2 tập con rời nhau cùng tổng; chuỗi chia hết theo phần lẻ | [[olympic notes/2026/pdf_sources/Đại số tuần 3 (Tổ hợp).pdf#page=1\|Đại số tuần 3 (Tổ hợp).pdf]] | 1 | ⭐⭐⭐ | | | $2^9 - 1 = 511 > 414$; phân tích $m = 2^s m_1$ |
| 9 | OLP 2016 Tổ hợp (Đề xuất 7.9) | Giỏ trái cây $2016$ quả (chuối chẵn, chia hết cho 5, lê $\le 9$, xoài $\le 1$) | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2016_Ky_yeu.pdf#page=123\|OTSV2016_Ky_yeu.pdf]] | 123 | ⭐⭐ | | | OGF $\frac{1 + x^5}{(1 - x)^2} \implies 2017 + 2012 = 4029$ |
| 10 | OLP 2016 / 2012 (Đề xuất) | Số xâu độ dài $n$ trên $\{a, b, c, d\}$ không chứa chuỗi con `"ab"` | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2016_Ky_yeu.pdf#page=20\|OTSV2016_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | Truy hồi $u_n = 4u_{n-1} - u_{n-2}$ |
| 11 | Stanley / Putnam | Hàm sinh số Catalan và công thức $C_n = \frac{1}{n+1}\binom{2n}{n}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Wilf | Hàm sinh mũ (EGF) cho số hoán vị không điểm bất động $D_n$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Euler / Stanley | Định lý phân hoạch Euler (Lẻ = Phân biệt) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Putnam 1996 / IMC | Đếm tổng tập con chia hết cho $p$ bằng căn đơn vị | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Wilf | Đồng nhất thức Chu–Vandermonde và tổng bình phương hệ số nhị thức | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. ĐỀ BÀI ĐẦY ĐỦ & GỢI Ý GIẢI CHI TIẾT

### Bài 1 (DS 2026 Tuần 6 — Exercise 3.1)
**Đề bài**: Tìm số nghiệm nguyên của phương trình:
$$ x_1 + x_2 + x_3 + x_4 = 27 $$
thỏa mãn các điều kiện $3 \le x_i \le 8$ với mọi $i = 1, 2, 3, 4$.

> [!hint]- Hướng dẫn
> 1. Đặt $y_i = x_i - 3 \in \{0, 1, 2, 3, 4, 5\}$. Phương trình trở thành:
>    $$ y_1 + y_2 + y_3 + y_4 = 27 - 12 = 15, \qquad 0 \le y_i \le 5. $$
> 2. Hàm sinh của mỗi biến $y_i$ là $1 + x + x^2 + x^3 + x^4 + x^5 = \frac{1 - x^6}{1 - x}$.
> 3. Hàm sinh cho tổng 4 biến là:
>    $$ G(x) = \left(\frac{1 - x^6}{1 - x}\right)^4 = (1 - x^6)^4 (1 - x)^{-4} = \left(1 - 4x^6 + 6x^{12} - 4x^{18} + x^{24}\right) \sum_{r=0}^\infty \binom{r + 3}{3} x^r. $$
> 4. Lấy hệ số $[x^{15}] G(x)$:
>    $$ [x^{15}] G(x) = \binom{18}{3} - 4 \binom{12}{3} + 6 \binom{6}{3} = 816 - 4 \cdot 220 + 6 \cdot 20 = 816 - 880 + 120 = 56. $$
>
---

### Bài 2 (DS 2026 Tuần 6 — Exercise 3.2)
**Đề bài**: Có bao nhiêu cách xếp một giỏ quà gồm $n$ quả thuộc các loại táo, cam, lê, đào sao cho số quả táo phải là số chẵn, số quả cam phải chia hết cho $5$, có tối đa $4$ quả lê và tối đa $1$ quả đào? *(Không phân biệt thứ tự lựa chọn và không phân biệt từng quả cụ thể, chỉ quan tâm số lượng mỗi loại quả.)*

> [!hint]- Hướng dẫn
> 1. Viết hàm sinh từng loại quả:
>    - Táo (số chẵn): $A(x) = 1 + x^2 + x^4 + \dots = \frac{1}{1 - x^2}$.
>    - Cam (chia hết cho 5): $B(x) = 1 + x^5 + x^{10} + \dots = \frac{1}{1 - x^5}$.
>    - Lê (tối đa 4 quả): $C(x) = 1 + x + x^2 + x^3 + x^4 = \frac{1 - x^5}{1 - x}$.
>    - Đào (tối đa 1 quả): $D(x) = 1 + x$.
> 2. Nhân 4 hàm sinh và rút gọn chéo:
>    $$ G(x) = \frac{1}{1 - x^2} \cdot \frac{1}{1 - x^5} \cdot \frac{1 - x^5}{1 - x} \cdot (1 + x) = \frac{1}{(1 - x)^2} = \sum_{n=0}^\infty (n + 1) x^n. $$
> 3. **Đáp số**: Với mọi $n \ge 0$, có đúng **$n + 1$** cách chọn giỏ quà.
>
---

### Bài 3 (DS 2026 Tuần 6 — Exercise 3.3)
**Đề bài**: Cho số nguyên dương $n$. Gọi $\alpha_n$ là số cách phân hoạch $n$ thành tổng các số tự nhiên lẻ, $\beta_n$ là số cách phân hoạch $n$ thành tổng các số tự nhiên đôi một khác nhau. Chứng minh rằng $\alpha_n = \beta_n$.

> [!hint]- Hướng dẫn
> - Xét hàm sinh của dãy $(\beta_n)$ và biến đổi tích vô hạn:
>   $$ \sum_{n=0}^\infty \beta_n x^n = \prod_{k=1}^\infty (1 + x^k) = \prod_{k=1}^\infty \frac{1 - x^{2k}}{1 - x^k} = \frac{(1 - x^2)(1 - x^4)(1 - x^6)\cdots}{(1 - x)(1 - x^2)(1 - x^3)(1 - x^4)\cdots} = \prod_{m=1}^\infty \frac{1}{1 - x^{2m - 1}} = \sum_{n=0}^\infty \alpha_n x^n. $$
> - Đồng nhất hệ số của $x^n$ hai vế thu ngay $\alpha_n = \beta_n$.
>
---

### Bài 4 (DS 2026 Tuần 3 Tổ hợp — Bài 1.3)
**Đề bài**: Cho $n$ là một số nguyên dương. Đếm số các dãy ký tự $w$ thỏa mãn đồng thời ba điều kiện sau:
1. $w$ bao gồm $n$ ký tự, mỗi ký tự là một trong các chữ cái $\{a, b, c, d\}$;
2. $w$ chứa một số lẻ các chữ cái $a$;
3. $w$ chứa một số lẻ các chữ cái $b$.

> [!hint]- Hướng dẫn
> 1. Hàm sinh mũ cho từng chữ cái: chữ $a$ (số lần lẻ) là $\sinh x = \frac{e^x - e^{-x}}{2}$, chữ $b$ (số lần lẻ) là $\sinh x = \frac{e^x - e^{-x}}{2}$, còn chữ $c$ và $d$ (tùy ý) mỗi chữ là $e^x$.
> 2. Hàm sinh mũ của dãy số xâu hợp lệ $(u_n)$ là:
>    $$ \widehat{G}(x) = \sum_{n=0}^\infty u_n \frac{x^n}{n!} = \left(\frac{e^x - e^{-x}}{2}\right)^2 e^{2x} = \frac{1}{4}\left(e^{4x} - 2e^{2x} + 1\right). $$
> 3. Đọc hệ số của $\frac{x^n}{n!}$ với $n \ge 1$: $u_n = \frac{4^n - 2 \cdot 2^n}{4} = 4^{n - 1} - 2^{n - 1}$.
>
---

### Bài 5 (DS 2026 Tuần 3 Tổ hợp — Bài 1.2)
**Đề bài**: Cho số tự nhiên $n \ge 3$. Có bao nhiêu toàn ánh từ một tập có $n$ phần tử vào một tập có $n - 2$ phần tử?

> [!hint]- Hướng dẫn
> - Mỗi phần tử tập đích nhận ít nhất 1 tạo ảnh, nên phân hoạch tạo ảnh của $n - 2$ phần tử đích chỉ có đúng 2 dạng:
>   1. **Dạng $(3, 1, 1, \dots, 1)$**: Chọn 3 phần tử chung 1 ảnh ($\binom{n}{3}$ cách), sau đó gán song ánh $n - 2$ khối vào $n - 2$ phần tử đích ($(n - 2)!$ cách).
>   2. **Dạng $(2, 2, 1, \dots, 1)$**: Chọn 2 cặp không phân biệt thứ tự từ $n$ phần tử ($\frac{1}{2}\binom{n}{2}\binom{n-2}{2} = 3\binom{n}{4}$ cách), sau đó gán song ánh $n - 2$ khối vào $n - 2$ phần tử đích ($(n - 2)!$ cách).
> - **Đáp số**: $\left[\binom{n}{3} + 3\binom{n}{4}\right](n - 2)! = \frac{n(n-1)(n-2)(3n-5)}{24} (n - 2)!$.
>
---

### Bài 6 (DS 2026 Trên lớp Tuần 6 — Bài 5, 6, 8, 9)
**Đề bài**:
- **(5)** Bạn Minh viết xong $7$ bưu thiếp gửi tới $7$ người bạn với $7$ phong bì ghi địa chỉ khác nhau. Do sơ suất nên chỉ có đúng $1$ lá thư được bỏ đúng phong bì, còn $6$ lá còn lại đều bỏ sai phong bì. Hỏi có bao nhiêu trường hợp như vậy?
- **(6)** Cho một lưới gồm $13 \times 13$ điểm cách đều nhau trên mặt phẳng. Hỏi có bao nhiêu hình vuông sao cho bốn đỉnh là các điểm của lưới (kể cả hình vuông song song trục tọa độ và hình vuông nghiêng)?
- **(8)** Gọi $a_n$ là số các chuỗi tam phân (trên $\{0, 1, 2\}$) độ dài $n$ sao cho không có hai ký tự `'0'` hay hai ký tự `'1'` liền nhau. Tìm công thức truy hồi và công thức tường minh cho $a_n$.
- **(9)** Cho hình chữ nhật $(S)$ kích thước $2 \times n$. Ký hiệu $R_n$ là số cách chia $(S)$ thành các hình chữ nhật kích thước $2 \times 1$, $1 \times 2$ và $2 \times 2$ có cạnh song song cạnh của $(S)$. Hãy tính $R_3$ và $R_{2026}$.

> [!hint]- Hướng dẫn
> - **Ý (5)**: Chọn 1 lá đúng phong bì ($\binom{7}{1} = 7$ cách) và xếp sai hoàn toàn 6 lá còn lại ($D_6 = 265$ cách) $\implies 7 \times 265 = 1855$ cách.
> - **Ý (6)**: Cạnh tối đa là $12$. Mỗi hình vuông chuẩn cạnh $s$ ($1 \le s \le 12$) chứa đúng $s$ hình vuông nội tiếp (1 thẳng + $s - 1$ nghiêng) và có $(13 - s)^2$ vị trí $\implies \sum_{s=1}^{12} s(13 - s)^2 = \frac{13^2(13^2 - 1)}{12} = 2366$.
> - **Ý (8)**: Phân loại theo ký tự cuối thu được $a_n = 2 a_{n-1} + a_{n-2}$ ($a_1 = 3, a_2 = 7$), suy ra $a_n = \frac{(1 + \sqrt{2})^{n+1} + (1 - \sqrt{2})^{n+1}}{2}$.
> - **Ý (9)**: Xét cột cuối bên phải cho $R_n = R_{n-1} + 2 R_{n-2}$ ($R_1 = 1, R_2 = 3 \implies R_3 = 5$), giải phương trình đặc trưng $\lambda^2 - \lambda - 2 = 0 \implies R_n = \frac{2^{n+1} + (-1)^n}{3} \implies R_{2026} = \frac{2^{2027} + 1}{3}$.
>
---

### Bài 7 (DS 2026 BTVN Tuần 6 — Bài 7 & 8)
**Đề bài**:
- **(7)** Tô màu các đỉnh của một đa giác đều $12$ cạnh bằng hai màu khác nhau. Hỏi có bao nhiêu cách tô màu sao cho không có đa giác đều (với các đỉnh nằm trong số các đỉnh của đa giác đều đã cho) có các đỉnh cùng màu?
- **(8)** Trong một phòng thi có $24$ thí sinh xếp ngồi quanh một bàn tròn. Có $5$ mã đề khác nhau (mỗi mã có nhiều bản sao). Một cách phát đề đúng quy chế nếu mỗi thí sinh nhận $1$ đề và hai thí sinh ngồi ngay cạnh nhau nhận hai mã đề khác nhau. Hỏi có bao nhiêu cách phát đề đúng quy chế?

> [!hint]- Hướng dẫn
> - **Ý (7)**: Mọi đa giác đều nội tiếp 12 đỉnh đều chứa một tam giác đều (bước 4) hoặc một hình vuông (bước 3). Theo Định lý Thặng dư Trung Hoa ($\gcd(3, 4) = 1$), 12 đỉnh tương ứng với bảng $3 \times 4$ (3 hàng = 3 hình vuông, 4 cột = 4 tam giác đều). Số cách điền $\{0, 1\}$ không có hàng đơn sắc và không có cột đơn sắc tính bằng PIE là:
>   $$ 6^4 - 2\left[\binom{3}{1} 3^4 - \binom{3}{2} 1^4\right] + 2 \cdot 3 \cdot 1 = 1296 - 480 + 6 = 822 \text{ cách}. $$
> - **Ý (8)**: Áp dụng đa thức sắc số đồ thị vòng $C_{24}$ với $k = 5$ màu: $P_{C_{24}}(5) = (5 - 1)^{24} + (-1)^{24}(5 - 1) = 4^{24} + 4$.
>
---

### Bài 8 (DS 2026 Tuần 3 Tổ hợp — Bài 2.3 & 2.7)
**Đề bài**:
- **(2.3)** Cho $S$ là một tập gồm $9$ số tự nhiên không vượt quá $50$. Chứng minh rằng tồn tại hai tập con rời nhau của $S$ mà có tổng các phần tử bằng nhau.
- **(2.7)** Cho $n \ge 1$ là một số nguyên dương. Chứng minh rằng trong một tập $3n + 1$ số nguyên dương phân biệt không vượt quá $4n$, luôn tồn tại ba số phân biệt $a < b < c$ sao cho $b$ chia hết cho $a$ và $c$ chia hết cho $b$.

> [!hint]- Hướng dẫn
> - **Ý (2.3)**: Có $2^9 - 1 = 511$ tập con khác rỗng, trong khi tổng của mỗi tập con là số nguyên từ $0$ đến $50 + 49 + \dots + 42 = 414$ (có tối đa $415$ giá trị). Theo Dirichlet tồn tại 2 tập con khác rỗng $A \ne B$ có cùng tổng; bỏ đi phần giao $A \cap B$ thu được hai tập con **rời nhau** $A \setminus B$ và $B \setminus A$ có cùng tổng.
> - **Ý (2.7)**: Viết mỗi số $x_i = 2^{s_i} m_i$ với $m_i \in \{1, 3, 5, \dots, 4n - 1\}$ (có đúng $2n$ phần lẻ). Nếu mọi phần lẻ xuất hiện tối đa 2 lần thì có ít nhất $(3n + 1) - 2n = n + 1$ phần lẻ xuất hiện **đúng 2 lần**; với mỗi phần lẻ $m$ như vậy, số lớn hơn có dạng $2^{s_2} m \le 4n$ ($s_2 \ge 1$) kéo theo $m \le 2n$, vô lý vì chỉ có $n$ số lẻ $\le 2n$. Do đó tồn tại một phần lẻ xuất hiện $\ge 3$ lần, tạo thành chuỗi $a \mid b \mid c$.
>
---

### Bài 9 (OLP 2016 Tổ hợp — Đề xuất 7.9)
**Đề bài**: Có bao nhiêu cách xếp một giỏ trái cây gồm $2016$ quả thuộc bốn loại: chuối loại 1 (số quả chẵn), chuối loại 2 (số quả chia hết cho $5$), lê (tối đa $9$ quả) và xoài (tối đa $1$ quả)?

> [!hint]- Hướng dẫn
> - Nhân 4 hàm sinh:
>   $$ G(x) = \frac{1}{1 - x^2} \cdot \frac{1}{1 - x^5} \cdot \frac{1 - x^{10}}{1 - x} \cdot (1 + x) = \frac{1 + x^5}{(1 - x)^2} = (1 + x^5)\sum_{k=0}^\infty (k + 1) x^k. $$
> - Hệ số của $x^{2016}$ là $[x^{2016}] G(x) = 2017 + 2012 = 4029$ cách.
>
---

### Bài 10 (OLP 2016 / 2012 — Đề xuất)
**Đề bài**: Ký hiệu $D_n$ là tập các xâu ký tự độ dài $n$ lập từ bảng chữ cái $\{a, b, c, d\}$ sao cho không chứa chuỗi con `"ab"` liên tiếp. Đặt $u_n = |D_n|$. Thiết lập công thức truy hồi của $(u_n)$ và tính $u_n$.

> [!hint]- Hướng dẫn
> 1. Có $u_1 = 4$, $u_2 = 4^2 - 1 = 15$.
> 2. Với $n \ge 3$, từ mỗi xâu thuộc $D_{n-1}$ thêm 1 ký tự vào cuối được $4 u_{n-1}$ xâu, trừ đi các xâu kết thúc bằng `"ab"` (mà $n - 2$ ký tự đầu là một xâu hợp lệ thuộc $D_{n-2}$, có đúng $u_{n-2}$ xâu):
>    $$ u_n = 4 u_{n-1} - u_{n-2} \quad (n \ge 3). $$
> 3. Giải phương trình đặc trưng $\lambda^2 - 4\lambda + 1 = 0 \implies \lambda_{1,2} = 2 \pm \sqrt{3}$:
>    $$ u_n = \frac{(2 + \sqrt{3})^{n+1} - (2 - \sqrt{3})^{n+1}}{2\sqrt{3}}. $$
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, WILF, STANLEY & IMC)

### Bài 11 (⭐⭐⭐ — Stanley / Putnam): Hàm sinh số Catalan và công thức $C_n = \frac{1}{n+1}\binom{2n}{n}$
**Đề bài**: Cho dãy số Catalan $C_0 = 1$ và $C_{n+1} = \sum_{k=0}^n C_k C_{n-k}$ ($n \ge 0$). Dùng hàm sinh $C(x) = \sum_{n=0}^\infty C_n x^n$ chứng minh $C_n = \frac{1}{n+1}\binom{2n}{n}$.

> [!hint]- Hướng dẫn
> 1. Quan hệ tích chập cho phương trình $C(x) = 1 + x C(x)^2 \implies C(x) = \frac{1 - \sqrt{1 - 4x}}{2x}$ (chọn dấu trừ vì $C(0) = 1$).
> 2. Khai triển nhị thức Newton suy rộng: $\sqrt{1 - 4x} = \sum_{m=0}^\infty \binom{1/2}{m}(-4x)^m = 1 - 2\sum_{n=0}^\infty \frac{1}{n+1}\binom{2n}{n} x^{n+1}$.
> 3. Thay vào $C(x)$ thu được $C_n = \frac{1}{n+1}\binom{2n}{n}$.

### Bài 12 (⭐⭐⭐ — Wilf): Hàm sinh mũ (EGF) cho số hoán vị không điểm bất động $D_n$
**Đề bài**: Gọi $D_n$ là số hoán vị của $\{1, \dots, n\}$ không có điểm bất động (derangement). Dùng hàm sinh mũ $D(x) = \sum_{n=0}^\infty D_n \frac{x^n}{n!}$, chứng minh $D(x) = \frac{e^{-x}}{1 - x}$ và suy ra $D_n = n!\sum_{k=0}^n \frac{(-1)^k}{k!}$.

> [!hint]- Hướng dẫn
> 1. Mỗi hoán vị $\pi \in S_n$ được xác định duy nhất bằng cách chọn $k$ điểm bất động (có $\binom{n}{k}$ cách) và một derangement trên $n - k$ phần tử còn lại ($D_{n-k}$ cách): $n! = \sum_{k=0}^n \binom{n}{k} D_{n-k}$.
> 2. Chia hai vế cho $n!$ và nhân $x^n$ rồi lấy tổng: $\frac{1}{1 - x} = \sum_{n=0}^\infty x^n = \left(\sum_{k=0}^\infty \frac{x^k}{k!}\right)\left(\sum_{m=0}^\infty D_m \frac{x^m}{m!}\right) = e^x D(x)$.
> 3. Suy ra $D(x) = \frac{e^{-x}}{1-x} = \left(\sum_{k=0}^\infty \frac{(-1)^k x^k}{k!}\right)\left(\sum_{j=0}^\infty x^j\right)$, đồng nhất hệ số $\frac{x^n}{n!}$ cho $D_n = n!\sum_{k=0}^n \frac{(-1)^k}{k!}$.

### Bài 13 (⭐⭐⭐⭐ — Euler / Stanley): Định lý phân hoạch Euler (Lẻ = Phân biệt)
**Đề bài**: Chứng minh số cách phân hoạch số nguyên dương $n$ thành tổng các số nguyên dương **lẻ** bằng số cách phân hoạch $n$ thành tổng các số nguyên dương **đôi một phân biệt**.

> [!hint]- Hướng dẫn
> 1. Hàm sinh phân hoạch thành các phần phân biệt là $D(x) = \prod_{k=1}^\infty (1 + x^k)$.
> 2. Hàm sinh phân hoạch thành các phần lẻ là $O(x) = \prod_{m=0}^\infty \frac{1}{1 - x^{2m+1}}$.
> 3. Biến đổi tích vô hạn:
> $$D(x) = \prod_{k=1}^\infty \frac{1 - x^{2k}}{1 - x^k} = \frac{(1-x^2)(1-x^4)(1-x^6)\cdots}{(1-x)(1-x^2)(1-x^3)(1-x^4)\cdots} = \prod_{m=0}^\infty \frac{1}{1 - x^{2m+1}} = O(x).$$

### Bài 14 (⭐⭐⭐⭐ — Putnam 1996 / IMC): Đếm tổng tập con chia hết cho $p$ bằng căn đơn vị
**Đề bài**: Cho số nguyên tố lẻ $p$. Tìm số tập con của $\{1, 2, \dots, p\}$ có tổng các phần tử chia hết cho $p$.

> [!hint]- Hướng dẫn
> 1. Xét hàm sinh $P(x) = \prod_{k=1}^p (1 + x^k)$. Tổng hệ số của các số hạng $x^m$ với $p \mid m$ là $N = \frac{1}{p} \sum_{j=0}^{p-1} P(\omega^j)$ với $\omega = e^{2\pi i/p}$.
> 2. Khi $j = 0$: $P(1) = 2^p$.
> 3. Khi $1 \le j \le p - 1$: vì $p$ nguyên tố, $\{\omega^{jk}\}_{k=1}^p$ là hoán vị của tất cả $p$ căn bậc $p$ của đơn vị, nên $P(\omega^j) = \prod_{r=0}^{p-1} (1 + \omega^r) = (-1)^p ((-1)^p - 1) = 2$ (vì $\prod (x - \omega^r) = x^p - 1$, thay $x = -1$ cho $\prod (-1 - \omega^r) = -2$, nhân $(-1)^p = -1$ được $2$).
> 4. Do đó $N = \frac{2^p + (p-1)\cdot 2}{p} = \frac{2^p - 2}{p} + 2$.

### Bài 15 (⭐⭐⭐⭐ — Wilf): Đồng nhất thức Chu–Vandermonde và tổng bình phương hệ số nhị thức
**Đề bài**: Dùng hàm sinh chứng minh $\sum_{k=0}^r \binom{m}{k}\binom{n}{r-k} = \binom{m+n}{r}$, từ đó suy ra $\sum_{k=0}^n \binom{n}{k}^2 = \binom{2n}{n}$ và tính $\sum_{k=0}^n (-1)^k \binom{n}{k}^2$.

> [!hint]- Hướng dẫn
> 1. So sánh hệ số $x^r$ hai vế của đồng nhất thức $(1+x)^m (1+x)^n = (1+x)^{m+n}$ cho ngay Chu–Vandermonde. Thay $m = n = r$ cho $\sum_{k=0}^n \binom{n}{k}^2 = \binom{2n}{n}$.
> 2. Xét $(1 - x)^n (1 + x)^n = (1 - x^2)^n$: hệ số của $x^n$ ở vế trái là $\sum_{k=0}^n (-1)^k \binom{n}{k}\binom{n}{n-k} = \sum_{k=0}^n (-1)^k \binom{n}{k}^2$.
> 3. Ở vế phải $(1-x^2)^n$, hệ số $x^n$ bằng $0$ nếu $n$ lẻ, và bằng $(-1)^{n/2}\binom{n}{n/2}$ nếu $n$ chẵn.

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
