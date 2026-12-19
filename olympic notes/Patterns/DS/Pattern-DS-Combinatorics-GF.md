---
title: "[Pattern] Tổ Hợp & Hàm Sinh - Chia Kẹo Euler, Bao Hàm-Loại Trừ, Dirichlet, OGF/EGF, Roots of Unity & Phân Hoạch"
date: 2026-12-11
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/to-hop
aliases:
  - "[Pattern] Tổ hợp và hàm sinh"
  - "[Pattern] Hàm sinh và phân hoạch"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Combinatorics-GF]]"
  - "[[Pattern-DS-Complex-Numbers]]"
  - "[[Pattern-DS-Matrix-Power]]"
  - "[[Pattern-GT-Series-Power]]"
priority: core
study_status: todo
---

# 📐 TỔ HỢP & HÀM SINH (COMBINATORICS & GENERATING FUNCTIONS)

> **Mục đích**: Làm chủ toàn bộ mảng **Tổ hợp – Đếm nâng cao – Hàm sinh – Phân hoạch số tự nhiên** trong chương trình Đại số OLP 2026 (Tuần 3 & Tuần 6) và Kỷ yếu OLP Toàn quốc: **(1) Các kỹ thuật đếm tinh xảo** (Stars & Bars có cận dưới/trên, bó & cài khe, đếm hình vuông nghiêng trên lưới, tô màu vòng tròn), **(2) Bao hàm – Loại trừ (PIE) & Derangements ($D_n$)**, **(3) Nguyên lý Dirichlet (tổng tập con, phần lẻ chia hết, tô màu/Ramsey)**, **(4) Hàm sinh thường (OGF), hàm sinh mũ (EGF) & lọc nghiệm đơn vị (Roots of Unity Filter)**, và **(5) Phân hoạch số tự nhiên (Định lý Euler $\alpha_n = \beta_n$)** + **Đếm truy hồi / Lũy thừa ma trận**.

---

## 1. NHẬN DẠNG (TỪ KHÓA & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Số nghiệm nguyên của phương trình $x_1 + \dots + x_k = n$ có ràng buộc $a_i \le x_i \le b_i$, chọn vật có điều kiện chẵn/lẻ/chia hết cho $m$, phân hoạch số tự nhiên $\alpha_n = \beta_n$, hoán vị không điểm bất động $D_n$ (bỏ nhầm thư), toàn ánh, đếm xâu ký tự không chứa chuỗi con cấm (`"ab"`, `"00"`), đếm hình vuông nghiêng trên lưới $N \times N$, tô màu đa giác / bàn tròn, Nguyên lý Dirichlet (chuồng bồ câu).
- **Dạng toán OLP thường gặp**:
  - Đếm số cách chọn giỏ quà / nghiệm nguyên với ràng buộc bội số, chẵn lẻ và cận trên bằng **Hàm sinh thường (OGF)** rút gọn về $\frac{1}{(1-x)^k}$
  - Chứng minh đồng nhất thức phân hoạch số tự nhiên (phân hoạch thành số lẻ = phân hoạch thành số đôi một khác nhau) bằng tích vô hạn
  - Đếm xâu độ dài $n$ thỏa điều kiện chẵn/lẻ số lần xuất hiện ký tự bằng **Hàm sinh mũ (EGF)** hoặc **Lọc nghiệm đơn vị**
  - Thiết lập hệ thức truy hồi tuyến tính cho số cách lát gạch $2 \times n$ hoặc số xâu hợp lệ độ dài $n$, giải bằng phương trình đặc trưng hoặc lũy thừa ma trận
  - Chứng minh tồn tại bằng Dirichlet: tổng 2 tập con bằng nhau, chuỗi chia hết theo phần lẻ $m = 2^s m_1$, tam giác đơn sắc $K_6$

---

## 2. BỘ CÔNG CỤ ĐẾM & NGUYÊN LÝ CỐT LÕI

### 2.1. Chia Kẹo Euler (Stars & Bars), Bó–Cài Khe & Lưới Ô Vuông

| Kỹ thuật | Công thức / Quy tắc | Điều kiện & Mẹo áp dụng |
|---|---|---|
| **Chia kẹo Euler (không âm)** | Số nghiệm nguyên $x_1 + \dots + x_k = n$ ($x_i \ge 0$) là $\binom{n + k - 1}{k - 1}$ | Có cận dưới $x_i \ge c_i$: đổi biến $y_i = x_i - c_i \ge 0$, tổng mới $n - \sum c_i$ |
| **Cài khe (không liền kề)** | Chọn $k$ phần tử không kề nhau từ hàng $n$ phần tử: $\binom{n - k + 1}{k}$ | Nếu bỏ thêm 2 đầu mút: còn $n - 2$ vị trí trong $\implies \binom{n - k - 1}{k}$ |
| **Hình vuông trên lưới $N \times N$ điểm** | Tổng số hình vuông (cả thẳng và nghiêng): $\sum_{s=1}^{N-1} s (N - s)^2 = \frac{N^2(N^2 - 1)}{12}$ | Mỗi hình vuông chuẩn cạnh $s$ ($1 \le s \le N-1$) chứa đúng $s$ hình vuông nội tiếp (1 thẳng + $s-1$ nghiêng) và có $(N-s)^2$ vị trí! |
| **Tô màu vòng tròn $n$ đỉnh bằng $k$ màu** | Số cách tô sao cho 2 đỉnh kề nhau khác màu: $P_{C_n}(k) = (k - 1)^n + (-1)^n(k - 1)$ | Truy hồi $a_n = k(k-1)^{n-1} - a_{n-1}$ với $a_2 = k(k-1)$ |

### 2.2. Bao Hàm – Loại Trừ (PIE), Derangements & Toàn Ánh

> [!theorem] **Công thức Bao hàm – Loại trừ & Ứng dụng chuẩn**
> 1. **PIE tổng quát**:
>    $$ \left|\bigcup_{i=1}^m A_i\right| = \sum_{r=1}^m (-1)^{r-1} \sum_{1 \le i_1 < \dots < i_r \le m} |A_{i_1} \cap \dots \cap A_{i_r}|. $$
> 2. **Hoán vị không điểm bất động (Derangement $D_n$)**: Số hoán vị của $n$ phần tử sao cho không phần tử nào ở đúng vị trí ban đầu:
>    $$ D_n = n! \sum_{k=0}^n \frac{(-1)^k}{k!} = \left\lfloor \frac{n!}{e} + \frac{1}{2} \right\rfloor \quad (n \ge 1), \qquad D_n = (n - 1)(D_{n-1} + D_{n-2}). $$
>    *(Giá trị nhỏ hay dùng: $D_0=1, D_1=0, D_2=1, D_3=2, D_4=9, D_5=44, D_6=265$.)*
> 3. **Số toàn ánh từ tập $n$ phần tử lên tập $k$ phần tử**:
>    $$ \operatorname{Surj}(n, k) = k!\, S(n, k) = \sum_{j=0}^k (-1)^{k - j} \binom{k}{j} j^n. $$
>    *(Mẹo tính nhanh khi $k = n - 2$: một phần tử ảnh nhận 3 tạo ảnh và $n-3$ phần tử nhận 1 tạo ảnh, HOẶC 2 phần tử nhận 2 tạo ảnh và $n-4$ phần tử nhận 1 tạo ảnh $\implies \left[\binom{n}{3} + 3\binom{n}{4}\right](n - 2)!$)*

### 2.3. Nguyên Lý Dirichlet (Pigeonhole Principle) — 4 Khuôn Mẫu Hay Thi

1. **Dạng tổng quát**: Xếp $N$ vật vào $M$ hộp $\implies$ có ít nhất 1 hộp chứa $\ge \left\lceil \frac{N}{M} \right\rceil = \left\lfloor \frac{N - 1}{M} \right\rfloor + 1$ vật.
2. **Khuôn mẫu Phần lẻ (Odd-part Decomposition)**: Mọi số nguyên dương $m \le 2n$ viết duy nhất dưới dạng $m = 2^s m_1$ với $m_1 \in \{1, 3, 5, \dots, 2n-1\}$ (chỉ có đúng $n$ phần lẻ!). Chọn $n + 1$ số $\implies$ có 2 số cùng phần lẻ $\implies$ một số chia hết cho số kia.
3. **Khuôn mẫu So sánh số tập con với số giá trị tổng**: Với tập $S$ gồm $k$ số nguyên dương $\le M$, có $2^k - 1$ tập con khác rỗng nhưng tổng tối đa chỉ từ $1$ đến $kM - \frac{k(k-1)}{2}$. Nếu $2^k - 1 > \text{số tổng có thể}$, tồn tại 2 tập con có tổng bằng nhau (bỏ phần giao nhau được 2 tập con **rời nhau** có tổng bằng nhau!).
4. **Khuôn mẫu Đồ thị & Tô màu ($R(3, 3) = 6$)**: Tại một đỉnh bất kỳ của $K_6$ tô 2 màu có 5 cạnh $\implies$ có $\ge 3$ cạnh cùng màu $\implies$ chắc chắn tạo tam giác đơn sắc.

---

## 3. HÀM SINH (OGF, EGF), LỌC NGHIỆM ĐƠN VỊ & PHÂN HOẠCH

### 3.1. Từ Điển Hàm Sinh Thường (OGF) $G(x) = \sum_{n=0}^\infty a_n x^n$

| Ràng buộc chọn $x_i$ | Đa thức / Chuỗi sinh tương ứng | Dạng rút gọn |
|---|---|---|
| Chọn tùy ý $x_i \ge 0$ | $1 + x + x^2 + x^3 + \dots$ | $\frac{1}{1 - x}$ |
| Chọn số chẵn $x_i \in \{0, 2, 4, \dots\}$ | $1 + x^2 + x^4 + \dots$ | $\frac{1}{1 - x^2}$ |
| Chọn bội của $m$: $x_i \in \{0, m, 2m, \dots\}$ | $1 + x^m + x^{2m} + \dots$ | $\frac{1}{1 - x^m}$ |
| Chọn tối đa $d$ vật: $0 \le x_i \le d$ | $1 + x + x^2 + \dots + x^d$ | $\frac{1 - x^{d+1}}{1 - x}$ |
| Chọn tối thiểu $c$ vật: $x_i \ge c$ | $x^c + x^{c+1} + \dots$ | $\frac{x^c}{1 - x}$ |
| Chọn tối đa $1$ vật: $x_i \in \{0, 1\}$ | $1 + x$ | $1 + x$ |

> [!tip] **Công thức khai triển vàng để đọc hệ số $[x^n] G(x)$**
> $$ \frac{1}{(1 - x)^k} = \sum_{n=0}^\infty \binom{n + k - 1}{k - 1} x^n, \qquad (1 - x^m)^k = \sum_{j=0}^k (-1)^j \binom{k}{j} x^{jm}. $$
> **Chiến thuật OLP**: Nhân các chuỗi sinh từng loại đồ vật lại, triệt tiêu tử và mẫu (như $\frac{1 - x^6}{1 - x^2} \cdot \frac{1 - x^{10}}{1 - x^5} \dots$) để đưa mẫu về đúng $(1 - x)^k$!

### 3.2. Hàm Sinh Mũ (EGF) & Lọc Nghiệm Đơn Vị (Roots of Unity Filter)

- **Khi nào dùng EGF $\widehat{G}(x) = \sum_{n=0}^\infty a_n \frac{x^n}{n!}$?**
  Khi bài toán đếm **xâu ký tự / hoán vị có thứ tự** (vì tích của $\frac{x^a}{a!} \cdot \frac{x^b}{b!}$ tự động nhân thêm hệ số đa thức $\binom{a+b}{a}$!):
  - Ký tự xuất hiện số lần tùy ý: $e^x = \sum_{k \ge 0} \frac{x^k}{k!}$.
  - Ký tự xuất hiện **chẵn** lần: $\cosh x = \frac{e^x + e^{-x}}{2} = \sum_{k \ge 0} \frac{x^{2k}}{(2k)!}$.
  - Ký tự xuất hiện **lẻ** lần: $\sinh x = \frac{e^x - e^{-x}}{2} = \sum_{k \ge 0} \frac{x^{2k+1}}{(2k+1)!}$.
- **Định lý Lọc Nghiệm Đơn Vị (Roots of Unity Filter)**:
  Cho $G(x) = \sum_{n=0}^\infty a_n x^n$ và $\omega = e^{2\pi i / m}$. Khi đó tổng các hệ số có chỉ số $n \equiv r \pmod m$ là:
  $$ \sum_{k=0}^\infty a_{km + r} x^{km + r} = \frac{1}{m} \sum_{j=0}^{m-1} \omega^{-jr} G(\omega^j x). $$

### 3.3. Phân Hoạch Số Tự Nhiên (Integer Partitions)

> [!theorem] **Hàm sinh phân hoạch & Định lý Euler**
> - Hàm sinh số phân hoạch $p(n)$ của $n$ là:
>   $$ P(x) = \sum_{n=0}^\infty p(n) x^n = \prod_{k=1}^\infty \frac{1}{1 - x^k}. $$
> - **Định lý Euler ($\alpha_n = \beta_n$)**: Số cách phân hoạch $n$ thành tổng các số nguyên dương **lẻ** ($\alpha_n$) bằng số cách phân hoạch $n$ thành tổng các số nguyên dương **đôi một khác nhau** ($\beta_n$):
>   $$ \sum_{n=0}^\infty \beta_n x^n = \prod_{k=1}^\infty (1 + x^k) = \prod_{k=1}^\infty \frac{1 - x^{2k}}{1 - x^k} = \frac{(1 - x^2)(1 - x^4)(1 - x^6)\cdots}{(1 - x)(1 - x^2)(1 - x^3)(1 - x^4)\cdots} = \prod_{m=1}^\infty \frac{1}{1 - x^{2m - 1}} = \sum_{n=0}^\infty \alpha_n x^n! $$

---

## 4. CÁC CẠM BẪY THƯỜNG GẶP

> [!warning] **Lỗi sai kinh điển khi làm bài Tổ hợp & Hàm sinh**
> - ❌ **Dùng OGF thay vì EGF cho bài đếm xâu có thứ tự**: OGF đếm **tổ hợp lặp** (không phân biệt thứ tự, ví dụ giỏ trái cây), còn đếm **xâu ký tự độ dài $n$** phải dùng EGF $\frac{x^k}{k!}$ hoặc truy hồi / ma trận!
> - ❌ **Nhầm dấu $\pm 1$ trong đa thức sắc số của đồ thị vòng $C_n$**: Công thức đúng là $(k - 1)^n + (-1)^n (k - 1)$ (với $n$ chẵn thì cộng $(k-1)$, với $n$ lẻ thì trừ $(k-1)$). Luôn thử kiểm tra với $n = 3$ ($k(k-1)(k-2)$) và $n = 4$!
> - ❌ **Ở bài Dirichlet tổng tập con quên loại tập rỗng hoặc quên trừ phần giao**: Nếu hai tập con $A, B$ có cùng tổng nhưng giao nhau $A \cap B \ne \emptyset$, phải xét $A \setminus B$ và $B \setminus A$ mới thu được hai tập con **rời nhau** có cùng tổng!
> - ❌ **Đếm hình vuông nghiêng trên lưới $N \times N$ điểm mà nhầm kích thước cạnh $N$ thành $N - 1$**: Lưới $13 \times 13$ **điểm** chỉ có độ dài cạnh tối đa là $12$ (tức $N - 1 = 12$)!

---

## 5. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Combinatorics-GF]]
- **Số phức & Căn đơn vị**: [[Pattern-DS-Complex-Numbers]]
- **Lũy thừa ma trận (cho đếm truy hồi)**: [[Pattern-DS-Matrix-Power]]
- **Chuỗi lũy thừa**: [[Pattern-GT-Series-Power]]
- **Tài liệu bài giảng**: [[olp-2026-lectures]] (Tuần 3 & Tuần 6 Đại số)
- **MOC Đại số**: [[02-MOC-Dai-So]]
- **INDEX Master**: [[INDEX-Patterns]]
