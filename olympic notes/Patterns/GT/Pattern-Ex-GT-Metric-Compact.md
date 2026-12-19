---
title: "[Pattern-Ex] Không Gian Metric - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/khong-gian-metric
aliases:
  - "[Pattern-Ex] Metric Compact"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Metric-Compact]]"
  - "[[Pattern-GT-Topology]]"
  - "[[Pattern-GT-Functional-Analysis]]"
priority: core
study_status: todo
---

# 🎯 KHÔNG GIAN METRIC - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Chứng minh tính hoàn chỉnh / Xây dựng lưới $\varepsilon$-net / Tiêu chuẩn Arzelà-Ascoli / Phản ví dụ compac trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | `lý thuyết không gian mêtric (2).pdf` | Chứng minh tính hoàn chỉnh (Banach) của không gian $l^p$ ($1 \le p < \infty$) | [[olympic notes/2026/pdf_sources/lý thuyết không gian mêtric (2).pdf#page=5\|lý thuyết không gian mêtric (2).pdf]] | 5 | ⭐⭐ | | | Dãy Cauchy tọa độ + Fatou |
| 2 | `lý thuyết không gian mêtric (2).pdf` | Định lý Heine-Borel trong $\mathbb{R}^n$: $K$ compac $\iff$ Đóng và Bị chặn | [[olympic notes/2026/pdf_sources/lý thuyết không gian mêtric (2).pdf#page=8\|lý thuyết không gian mêtric (2).pdf]] | 8 | ⭐⭐⭐ | | | Lưới hữu hạn $\varepsilon$-net |
| 3 | GT 2026 Đợt 2 | Tiêu chuẩn Arzelà-Ascoli cho họ hàm có đạo hàm bị chặn $\vert f'(x)\vert \le 1$ | *(Chưa có PDF: `Giải tích trên lớp tuần 6 (Fourier).pdf`)* | 4 | ⭐⭐⭐ | | | Đồng liên tục Lipschitz |
| 4 | Kỷ yếu 2023 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=24\|OTSV2023_Ky_yeu.pdf]] | 24 | ⭐⭐⭐⭐ | | | Tính đầy đủ của không gian $L^p$ (Định lý Riesz-Fischer) |
| 5 | Kỷ yếu 2019 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=14\|OTSV2019_Ky_yeu.pdf]] | 14 | ⭐⭐⭐ | | | Định lý Phạm trù Baire & Hàm không đâu khả vi |
| 6 | `BT khong gian vector.pdf` | Sự không hoàn chỉnh của $(C[0, 1], \|\cdot\|_1)$ | [[olympic notes/tong hop bai giang/pdf_sources/BT khong gian vector.pdf#page=20\|BT khong gian vector.pdf]] | 20 | ⭐⭐⭐ | | | Dãy hàm trơn hội tụ về hàm bước nhảy |
| 7 | Bài toán kinh điển | Quả cầu đơn vị đóng không compac trong $l^2$ | Tuyển chọn OLP | - | ⭐⭐ | | | Hệ trực chuẩn $d(e_n, e_m) = \sqrt{2}$ |
| 8 | Bài toán kinh điển | Định lý Cantor: Hàm liên tục trên metric compac thì liên tục đều | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Trích phủ con hữu hạn $B(p_i, \delta/2)$ |
| 9 | Đề thi OLP Nâng cao | Ánh xạ co suy rộng Edelstein: $d(Tx, Ty) < d(x, y)$ trên không gian compac | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Cực tiểu hóa hàm khoảng cách $d(x, Tx)$ |
| 10 | Đề thi OLP Nâng cao | Đặc trưng tập compac trong $l^2$: Dãy số bị chặn đều đuôi chuỗi | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | $\sum_{k=N}^\infty x_k^2 < \varepsilon$ đều |
| 11 | Rudin / Berkeley | Định lý các tập đóng lồng nhau Cantor và phản ví dụ thiếu giả thiết | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Rudin | Tập compact $\iff$ Đầy đủ và hoàn toàn bị chặn (Totally Bounded) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Berkeley | Ứng dụng Arzelà–Ascoli chứng minh tập tích phân $T(f)(x) = \int_0^x K(x, t) f(t)\,dt$ tương đối compact | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC / Rudin | Ánh xạ không co giãn toàn ánh trên không gian metric compact là đẳng cự | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Berkeley | Không tồn tại ánh xạ đẳng cự từ không gian compact vào tập con thực sự của nó | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Vở OLP 2026 (P6-C14) | Hai mêtric tương đương tôpô nhưng làm mất tính đầy đủ trên $\mathbb{R}$ | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 17 | Vở OLP 2026 (P6-C15) | Hàm liên tục đều trên $\mathbb{R}$ có tốc độ tăng không quá tuyến tính | [[Bai-Tap-Viet-Tay-Giai-Tich-OLP-2026]] | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Tính Đầy Đủ Của Không Gian $l^p$ (`lý thuyết không gian mêtric (2).pdf`)
**Đề bài**: Cho $1 \le p < \infty$. Chứng minh rằng không gian các dãy số $l^p = \{x = (x_k) : \sum_{k=1}^\infty |x_k|^p < \infty\}$ với chuẩn $\|x\|_p = (\sum_{k=1}^\infty |x_k|^p)^{1/p}$ là một không gian Banach hoàn chỉnh.

> [!hint]- Hướng dẫn
> 1. Lấy dãy Cauchy bất kỳ $(x^{(n)})_{n=1}^\infty \subset l^p$:
>    Với mọi $\varepsilon > 0$, tồn tại $N$ sao cho $\|x^{(n)} - x^{(m)}\|_p < \varepsilon$ với mọi $m, n > N$.
> 2. Với mỗi chỉ số $k \ge 1$ cố định:
>    $$ |x_k^{(n)} - x_k^{(m)}| \le \left( \sum_{j=1}^\infty |x_j^{(n)} - x_j^{(m)}|^p \right)^{1/p} = \|x^{(n)} - x^{(m)}\|_p < \varepsilon $$
>    Do đó dãy số thực $(x_k^{(n)})_{n=1}^\infty$ là dãy Cauchy trong $\mathbb{R} \implies \lim_{n \to \infty} x_k^{(n)} = x_k \in \mathbb{R}$.
> 3. Đặt $x = (x_1, x_2, \dots, x_k, \dots)$. Với mỗi số nguyên dương $K$ cố định:
>    $$ \left( \sum_{k=1}^K |x_k^{(n)} - x_k^{(m)}|^p \right)^{1/p} \le \|x^{(n)} - x^{(m)}\|_p < \varepsilon \quad (\forall m, n > N) $$
> 4. Cho $m \to \infty$, do tổng hữu hạn $K$ số hạng liên tục:
>    $$ \left( \sum_{k=1}^K |x_k^{(n)} - x_k|^p \right)^{1/p} \le \varepsilon \quad (\forall n > N) $$
> 5. Cho $K \to \infty$:
>    $$ \|x^{(n)} - x\|_p = \left( \sum_{k=1}^\infty |x_k^{(n)} - x_k|^p \right)^{1/p} \le \varepsilon \quad (\forall n > N) $$
>    Suy ra $x^{(n)} \to x$ trong chuẩn $l^p$.
> 6. Theo BĐT Minkowski: $\|x\|_p \le \|x - x^{(N+1)}\|_p + \|x^{(N+1)}\|_p \le \varepsilon + \|x^{(N+1)}\|_p < +\infty \implies x \in l^p$.
> 7. **Kết luận**: $l^p$ là không gian Banach hoàn chỉnh.
>
---

### Bài 2: Định Lý Heine-Borel Trong $\mathbb{R}^n$ (`lý thuyết không gian mêtric (2).pdf`)
**Đề bài**: Chứng minh rằng tập con $K \subset \mathbb{R}^n$ là compac khi và chỉ khi $K$ đóng và bị chặn.

> [!hint]- Hướng dẫn
> 1. **Chiều thuận ($\implies$)**:
>    - Giả sử $K$ compac. Xét phủ mở $K \subset \bigcup_{m=1}^\infty B(0, m)$. Tồn tại phủ con hữu hạn $K \subset B(0, M)$, vậy $K$ bị chặn.
>    - Lấy $x_0 \notin K$. Với mỗi $y \in K$, chọn hai hình cầu mở rời nhau $B(x_0, r_y)$ và $B(y, r_y)$ với $r_y = \frac{1}{2}d(x_0, y)$.
>    - Phủ mở $K \subset \bigcup_{y \in K} B(y, r_y)$ có phủ con hữu hạn. Giao các hình cầu tương ứng quanh $x_0$ tạo thành lân cận mở của $x_0$ không giao với $K$. Suy ra $\mathbb{R}^n \setminus K$ mở, vậy $K$ đóng.
> 2. **Chiều đảo ($\impliedby$)**:
>    - $K$ đóng và bị chặn. Vì $K$ bị chặn, $K$ nằm trong một khối hộp đóng $I = [-M, M]^n$.
>    - Mỗi khối hộp $I$ là bị chặn hoàn toàn (với mọi $\varepsilon > 0$, chia $I$ thành các khối hộp con kích thước $\varepsilon/\sqrt{n}$).
>    - Theo Định lý Bolzano-Weierstrass, mọi dãy trong khối hộp đóng bị chặn đều có dãy con hội tụ.
>    - Do $K$ là tập con đóng của không gian đầy đủ, $K$ là compac dãy.
> 3. **Kết luận**: Định lý Heine-Borel được chứng minh.
>
---

### Bài 3: Tiêu Chuẩn Arzelà-Ascoli Cho Họ Hàm Lipschitz (GT 2026 Đợt 2)
**Đề bài**: Cho họ hàm $\mathcal{F} = \{f \in C([0, 1]) : |f(0)| \le 1 \text{ và } |f(x) - f(y)| \le 2|x - y| \text{ với mọi } x, y \in [0, 1]\}$. Chứng minh $\mathcal{F}$ là tương đối compac trong $(C[0, 1], \|\cdot\|_\infty)$.

> [!hint]- Hướng dẫn
> 1. **Kiểm tra tính đồng liên tục**:
>    - Với mọi $\varepsilon > 0$, chọn $\delta = \frac{\varepsilon}{2} > 0$.
>    - Khi đó với mọi $x, y \in [0, 1]$ thỏa mãn $|x - y| < \delta$:
>      $$ |f(x) - f(y)| \le 2|x - y| < 2\delta = \varepsilon \quad (\forall f \in \mathcal{F}) $$
>    - Vì $\delta$ độc lập với hàm $f \in \mathcal{F}$, họ hàm $\mathcal{F}$ đồng liên tục.
> 2. **Kiểm tra tính bị chặn đều**:
>    - Với mọi $x \in [0, 1]$ và mọi $f \in \mathcal{F}$:
>      $$ |f(x)| \le |f(0)| + |f(x) - f(0)| \le 1 + 2|x - 0| \le 1 + 2(1) = 3 $$
>    - Do đó $\sup_{f \in \mathcal{F}} \|f\|_\infty \le 3 < +\infty$. Họ hàm bị chặn đều.
> 3. **Áp dụng Định lý Arzelà-Ascoli**:
>    - Do $[0, 1]$ compac và $\mathcal{F}$ thỏa mãn cả hai điều kiện bị chặn đều và đồng liên tục, bao đóng $\overline{\mathcal{F}}$ là tập compac trong $(C[0, 1], \|\cdot\|_\infty)$.
> 4. **Kết luận**: Họ $\mathcal{F}$ tương đối compac.
>
---

### Bài 4: Tính Đầy Đủ Của Không Gian $L^p$ (Kỷ yếu 2023 GT Bảng B C3)
**Đề bài**: Cho không gian đo $(X, \Sigma, \mu)$ và $1 \le p < \infty$. Chứng minh rằng không gian $L^p(X, \mu)$ là đầy đủ (Định lý Riesz-Fischer).

> [!hint]- Hướng dẫn
> 1. Cho dãy Cauchy $(f_n)$ trong $L^p$. Trích dãy con $(f_{n_k})$ sao cho $\|f_{n_{k+1}} - f_{n_k}\|_p < \frac{1}{2^k}$.
> 2. Đặt $g_K(x) = \sum_{k=1}^K |f_{n_{k+1}}(x) - f_{n_k}(x)|$.
>    Theo BĐT Minkowski: $\|g_K\|_p \le \sum_{k=1}^K \frac{1}{2^k} < 1$.
> 3. Đặt $g(x) = \lim_{K \to \infty} g_K(x) = \sum_{k=1}^\infty |f_{n_{k+1}}(x) - f_{n_k}(x)|$.
>    Theo Bổ đề Fatou: $\int_X |g|^p d\mu \le \liminf_{K \to \infty} \int_X |g_K|^p d\mu \le 1 \implies g \in L^p$.
> 4. Suy ra $g(x) < +\infty$ a.e. Do đó chuỗi $\sum_{k=1}^\infty (f_{n_{k+1}}(x) - f_{n_k}(x))$ hội tụ tuyệt đối a.e.
> 5. Đặt $f(x) = f_{n_1}(x) + \sum_{k=1}^\infty (f_{n_{k+1}}(x) - f_{n_k}(x)) = \lim_{k \to \infty} f_{n_k}(x)$ a.e.
> 6. Sử dụng Định lý Hội tụ Bị chặn Lebesgue (hoặc Bổ đề Fatou) chứng minh $\|f_{n_k} - f\|_p \to 0$.
> 7. Vì dãy Cauchy ban đầu có dãy con hội tụ, toàn bộ dãy $(f_n)$ hội tụ về $f \in L^p$.
> 8. **Kết luận**: $L^p$ là không gian Banach.
>
---

### Bài 5: Ứng Dụng Định Lý Phạm Trù Baire (Kỷ yếu 2019 GT Bảng A C2)
**Đề bài**: Chứng minh rằng tập các hàm liên tục trên $[0, 1]$ không có đạo hàm tại bất kỳ điểm nào là một tập trù mật loại $G_\delta$ trong không gian Banach $(C[0, 1], \|\cdot\|_\infty)$.

> [!hint]- Hướng dẫn
> 1. Với mỗi $n \in \mathbb{N}^*$, xét tập hợp các hàm $E_n$:
>    $$ E_n = \left\{ f \in C[0, 1] : \exists x \in [0, 1], \forall y \in [0, 1], \left| \frac{f(y) - f(x)}{y - x} \right| \le n \right\} $$
> 2. Nếu $f$ khả vi tại ít nhất một điểm $x_0 \in [0, 1]$, thì $f \in \bigcup_{n=1}^\infty E_n$.
> 3. Chứng minh mỗi tập $E_n$ là tập đóng trong $(C[0, 1], \|\cdot\|_\infty)$ (dùng Arzelà-Ascoli).
> 4. Chứng minh phần trong của $E_n$ là rỗng: $\text{int}(E_n) = \emptyset$ bằng cách làm nhiễu hàm bằng các hàm răng cưa có độ dốc lớn hơn $n$.
> 5. Do đó mỗi $E_n$ là một tập không đâu trù mật (nowhere dense).
> 6. Theo Định lý Phạm trù Baire: Hợp đếm được $\bigcup_{n=1}^\infty E_n$ là tập phạm trù thứ nhất (tập gầy).
> 7. Phần bù $C[0, 1] \setminus \bigcup_{n=1}^\infty E_n$ (tập các hàm không đâu khả vi) là tập trù mật phạm trù thứ hai (tập dày $G_\delta$).
> 8. **Kết luận**: Hàm không đâu khả vi chiếm đại đa số (theo nghĩa topo) trong $C[0, 1]$.
>
---

### Bài 6: Sự Không Hoàn Chỉnh Của $(C[0, 1], \|\cdot\|_1)$ (`BT khong gian vector.pdf`)
**Đề bài**: Xét không gian $C[0, 1]$ với chuẩn tích phân $\|f\|_1 = \int_0^1 |f(t)| dt$. Chứng minh rằng không gian này không đầy đủ.

> [!hint]- Hướng dẫn
> 1. Xét dãy hàm liên tục hình thang trơn dốc $(f_n)_{n=2}^\infty$:
>    $$ f_n(x) = \begin{cases} 0 & \text{với } 0 \le x \le \frac{1}{2} - \frac{1}{n} \\ n\left(x - \frac{1}{2} + \frac{1}{n}\right) & \text{với } \frac{1}{2} - \frac{1}{n} < x < \frac{1}{2} \\ 1 & \text{với } \frac{1}{2} \le x \le 1 \end{cases} $$
> 2. Rõ ràng $f_n \in C[0, 1]$ với mọi $n \ge 2$.
> 3. Với $m > n$: Hiệu hai hàm $|f_n(x) - f_m(x)|$ chỉ khác 0 trên đoạn nhỏ $\left[ \frac{1}{2} - \frac{1}{n}, \frac{1}{2} \right]$ và có giá trị trong $[0, 1]$.
>    Do đó:
>    $$ \|f_n - f_m\|_1 = \int_0^1 |f_n(x) - f_m(x)| dx \le \frac{1}{n} \to 0 \quad (\text{khi } n \to \infty) $$
>    Vậy $(f_n)$ là một dãy Cauchy trong $(C[0, 1], \|\cdot\|_1)$.
> 4. Giả sử tồn tại hàm liên tục $g \in C[0, 1]$ sao cho $\|f_n - g\|_1 \to 0$.
>    Khi đó $g(x) = 0$ trên $[0, 1/2)$ và $g(x) = 1$ trên $(1/2, 1]$.
> 5. Một hàm như vậy bắt buộc phải gián đoạn tại điểm $x = 1/2$, mâu thuẫn với giả thiết $g \in C[0, 1]$!
> 6. **Kết luận**: $(C[0, 1], \|\cdot\|_1)$ không phải là không gian đầy đủ.
>
---

### Bài 7: Dãy Trực Chuẩn Rời Rạc Trong $l^2$ (Tuyển chọn OLP)
**Đề bài**: Chứng minh rằng quả cầu đơn vị đóng $\bar{B} = \{x \in l^2 : \|x\|_2 \le 1\}$ không phải là tập bị chặn hoàn toàn (totally bounded).

> [!hint]- Hướng dẫn
> 1. Xét hệ các véc-tơ đơn vị cơ sở: $e_n = (0, \dots, 0, 1, 0, \dots)$ với số 1 ở vị trí thứ $n$.
> 2. Với mọi $n \in \mathbb{N}^*$, $\|e_n\|_2 = 1 \implies e_n \in \bar{B}$.
> 3. Với mọi $m \neq n$:
>    $$ \|e_n - e_m\|_2 = \sqrt{1^2 + (-1)^2} = \sqrt{2} $$
> 4. Chọn $\varepsilon_0 = \frac{\sqrt{2}}{2} < \sqrt{2}$.
> 5. Giả sử $\bar{B}$ bị chặn hoàn toàn, thì phải tồn tại một lưới hữu hạn $\varepsilon_0$-net $S = \{s_1, s_2, \dots, s_k\}$.
>    Khi đó mọi phần tử của tập vô hạn $\{e_n\}_{n=1}^\infty$ phải nằm trong hợp của $k$ quả cầu $B(s_i, \varepsilon_0)$.
> 6. Theo nguyên lý Dirichlet, tồn tại ít nhất một quả cầu $B(s_j, \varepsilon_0)$ chứa ít nhất hai véc-tơ khác nhau $e_m, e_n$ ($m \neq n$).
> 7. Khi đó theo bất đẳng thức tam giác:
>    $$ \|e_n - e_m\|_2 \le \|e_n - s_j\|_2 + \|s_j - e_m\|_2 < \varepsilon_0 + \varepsilon_0 = 2 \cdot \frac{\sqrt{2}}{2} = \sqrt{2} $$
>    Điều này mâu thuẫn trực tiếp với $\|e_n - e_m\|_2 = \sqrt{2}$!
> 8. **Kết luận**: $\bar{B}$ không bị chặn hoàn toàn, do đó không compac.
>
---

### Bài 8: Định Lý Cantor Về Tính Liên Tục Đều (Tuyển chọn OLP)
**Đề bài**: Cho $(X, d)$ là không gian metric compac và $f: X \to Y$ liên tục. Chứng minh $f$ liên tục đều.

> [!hint]- Hướng dẫn
> 1. Đã được giải mẫu chi tiết ở Mục 6 của file lý thuyết [[Pattern-GT-Metric-Compact]].
> 2. Trọng tâm: Dùng tính liên tục tại từng điểm xây dựng các quả cầu mở $B(p, \delta_p/2)$, trích phủ con hữu hạn nhờ tính compac, và chọn $\delta = \min \delta_{p_i}/2 > 0$.
>
---

### Bài 9: Ánh Xạ Co Suy Rộng Edelstein (Đề thi OLP Nâng cao)
**Đề bài**: Cho $(X, d)$ là không gian metric compac. Giả sử ánh xạ $T: X \to X$ thỏa mãn $d(Tx, Ty) < d(x, y)$ với mọi $x \neq y$. Chứng minh $T$ có duy nhất một điểm bất động.

> [!hint]- Hướng dẫn
> 1. Xét hàm số thực $\phi: X \to [0, +\infty)$ định bởi $\phi(x) = d(x, Tx)$.
> 2. Vì khoảng cách metric $d$ và ánh xạ $T$ đều liên tục, hàm $\phi(x)$ liên tục trên $X$.
> 3. Vì $X$ là không gian metric compac, theo Định lý Weierstrass, hàm liên tục $\phi$ đạt giá trị nhỏ nhất tại một điểm $x^* \in X$:
>    $$ \phi(x^*) = \inf_{x \in X} \phi(x) $$
> 4. Giả sử phản chứng $x^* \neq Tx^*$. Khi đó do tính chất co suy rộng:
>    $$ \phi(Tx^*) = d(Tx^*, T(Tx^*)) < d(x^*, Tx^*) = \phi(x^*) $$
>    Điều này mâu thuẫn với tính chất $x^*$ là điểm cực tiểu toàn cục của $\phi$!
> 5. Bắt buộc ta phải có $\phi(x^*) = 0 \iff d(x^*, Tx^*) = 0 \iff Tx^* = x^*$.
> 6. Tính duy nhất: Nếu có $y^* = Ty^*$ với $y^* \neq x^*$, thì $d(x^*, y^*) = d(Tx^*, Ty^*) < d(x^*, y^*)$ (vô lý).
> 7. **Kết luận**: $T$ có duy nhất một điểm bất động.
>
---

### Bài 10: Đặc Trưng Tập Compac Trong $l^2$ (Đề thi OLP Nâng cao)
**Đề bài**: Chứng minh rằng tập con đóng $K \subset l^2$ là compac khi và chỉ khi $K$ bị chặn và phần đuôi của chuỗi triệt tiêu đều:
$$ \lim_{N \to \infty} \sup_{x \in K} \sum_{k=N}^\infty x_k^2 = 0 $$

> [!hint]- Hướng dẫn
> 1. **Chiều thuận ($\implies$)**:
>    - Nếu $K$ compac, $K$ bị chặn hoàn toàn. Với $\varepsilon > 0$, tồn tại lưới hữu hạn $\varepsilon/2$-net $\{s_1, \dots, s_m\} \subset K$.
>    - Mỗi chuỗi $\sum_{k=1}^\infty (s_i)_k^2$ hội tụ, nên tồn tại $N$ để $\sum_{k=N}^\infty (s_i)_k^2 < \varepsilon^2/4$ với mọi $i=1, \dots, m$.
>    - Dùng BĐT tam giác suy ra đuôi của mọi $x \in K$ đều nhỏ hơn $\varepsilon^2$.
> 2. **Chiều đảo ($\impliedby$)**:
>    - Chặn phần đuôi sau $N$ bởi $\varepsilon/2$, phần đầu từ $1$ đến $N-1$ là tập bị chặn trong không gian hữu hạn chiều $\mathbb{R}^{N-1}$.
>    - Theo Heine-Borel, phần đầu phủ được bởi hữu hạn quả cầu bán kính $\varepsilon/2$.
>    - Ghép lại thu được lưới hữu hạn $\varepsilon$-net của $K$ trong $l^2$.
> 3. **Kết luận**: Tiêu chuẩn compac trong $l^2$ được chứng minh.
>
---

## 2B. BÀI TẬP MỞ RỘNG (RUDIN, MUNKRES, BERKELEY & IMC)

### Bài 11 (⭐⭐⭐ — Rudin / Berkeley): Định lý các tập đóng lồng nhau Cantor và phản ví dụ thiếu giả thiết
**Đề bài**: Cho $(X, d)$ là không gian metric đầy đủ và $F_1 \supseteq F_2 \supseteq \dots$ là dãy tập đóng khác rỗng có $\operatorname{diam}(F_n) \to 0$. Chứng minh $\bigcap_{n=1}^\infty F_n$ gồm đúng $1$ điểm. Nêu phản ví dụ khi bỏ giả thiết $\operatorname{diam}(F_n) \to 0$.

> [!hint]- Hướng dẫn
> 1. Chọn $x_n \in F_n$. Với $m > n$, $x_m, x_n \in F_n \implies d(x_m, x_n) \le \operatorname{diam}(F_n) \to 0$, nên $\{x_n\}$ là dãy Cauchy.
> 2. Do $X$ đầy đủ, $x_n \to x^*$. Vì $F_n$ đóng và chứa đuôi $\{x_m\}_{m \ge n}$, ta có $x^* \in F_n$ với mọi $n \implies x^* \in \bigcap F_n$. Nếu $y^* \in \bigcap F_n$ thì $d(x^*, y^*) \le \operatorname{diam}(F_n) \to 0 \implies y^* = x^*$.
> 3. **Phản ví dụ**: trên $\mathbb{R}$, $F_n = [n, +\infty)$ đóng, khác rỗng, lồng nhau nhưng $\operatorname{diam}(F_n) = \infty$ và $\bigcap_{n=1}^\infty F_n = \emptyset$.

### Bài 12 (⭐⭐⭐ — Rudin): Tập compact $\iff$ Đầy đủ và hoàn toàn bị chặn (Totally Bounded)
**Đề bài**: Chứng minh không gian metric $(X, d)$ là compact khi và chỉ khi $X$ đầy đủ và hoàn toàn bị chặn (mọi $\varepsilon > 0$ đều phủ được bởi hữu hạn hình cầu bán kính $\varepsilon$).

> [!hint]- Hướng dẫn
> 1. ($\Rightarrow$) Nếu $X$ compact, mọi dãy Cauchy có dãy con hội tụ nên cả dãy hội tụ ($X$ đầy đủ); phủ mở $\{B(x, \varepsilon)\}_{x \in X}$ có phủ con hữu hạn ($X$ hoàn toàn bị chặn).
> 2. ($\Leftarrow$) Dùng tương đương compact dãy trong không gian metric: lấy dãy $\{x_n\}$ bất kỳ. Phủ $X$ bằng hữu hạn cầu bán kính $1 \implies$ có 1 cầu $B_1$ chứa vô hạn số hạng (trích dãy con 1). Tiếp tục phủ bằng cầu bán kính $1/2, 1/3, \dots$ rồi trích dãy đường chéo Cantor thu được dãy con Cauchy. Do $X$ đầy đủ, dãy con này hội tụ!

### Bài 13 (⭐⭐⭐⭐ — Berkeley): Ứng dụng Arzelà–Ascoli chứng minh tập tích phân $T(f)(x) = \int_0^x K(x, t) f(t)\,dt$ tương đối compact
**Đề bài**: Cho $K \in C([0, 1]^2)$ và tập $B = \{f \in C[0, 1] : \|f\|_\infty \le 1\}$. Chứng minh tập ảnh $T(B) = \{Tf : f \in B\}$ với $(Tf)(x) = \int_0^1 K(x, t) f(t)\,dt$ có bao đóng compact trong $(C[0, 1], \|\cdot\|_\infty)$.

> [!hint]- Hướng dẫn
> 1. **Bị chặn đều**: đặt $M = \max_{[0,1]^2} |K(x, t)|$, khi đó $|(Tf)(x)| \le \int_0^1 M \cdot 1\,dt = M$ với mọi $f \in B, x \in [0, 1]$.
> 2. **Đồng liên tục (Equicontinuous)**: vì $K$ liên tục trên tập compact $[0, 1]^2$ nên $K$ liên tục đều. Với mọi $\varepsilon > 0$, tồn tại $\delta > 0$ sao cho $|x - y| < \delta \implies |K(x, t) - K(y, t)| < \varepsilon$ với mọi $t \in [0, 1]$.
> 3. Khi đó $|(Tf)(x) - (Tf)(y)| \le \int_0^1 |K(x, t) - K(y, t)| |f(t)|\,dt < \varepsilon$ với mọi $f \in B$. Theo Định lý Arzelà–Ascoli, $\overline{T(B)}$ compact trong $C[0, 1]$.

### Bài 14 (⭐⭐⭐⭐ — IMC / Rudin): Ánh xạ không co giãn toàn ánh trên không gian metric compact là đẳng cự
**Đề bài**: Cho $(X, d)$ là không gian metric compact và $f: X \to X$ thỏa mãn $d(f(x), f(y)) \ge d(x, y)$ với mọi $x, y \in X$. Chứng minh $f$ là một phép đẳng cự toàn ánh (tức $d(f(x), f(y)) = d(x, y)$ và $f(X) = X$).

> [!hint]- Hướng dẫn
> 1. Cố định $x, y \in X$, xét dãy $x_n = f^n(x), y_n = f^n(y)$ và dãy điểm $(x_n, y_n)$ trong không gian compact $X \times X$.
> 2. Trích dãy con $(x_{n_k}, y_{n_k})$ hội tụ, suy ra với mọi $\varepsilon > 0$ tồn tại $m > n$ sao cho $d(x_m, x_n) < \varepsilon$ và $d(y_m, y_n) < \varepsilon$. Đặt $k = m - n \ge 1$.
> 3. Do $f$ không giảm khoảng cách, $d(x_k, x_0) \le d(x_m, x_n) < \varepsilon$ và $d(y_k, y_0) < \varepsilon$.
> 4. Ta có $d(x, y) \le d(f(x), f(y)) \le d(x_k, y_k) \le d(x_k, x) + d(x, y) + d(y, y_k) < d(x, y) + 2\varepsilon$. Cho $\varepsilon \to 0^+$ suy ra $d(f(x), f(y)) = d(x, y)$. Hơn nữa $x_k \in f(X)$ tiến tùy ý gần $x$ mà $f(X)$ compact (đóng), nên $x \in f(X) \implies f$ toàn ánh!

### Bài 15 (⭐⭐⭐⭐ — Berkeley): Không tồn tại ánh xạ đẳng cự từ không gian compact vào tập con thực sự của nó
**Đề bài**: Cho $(X, d)$ compact và $K \subsetneq X$ là tập con thực sự. Có tồn tại ánh xạ liên tục $f: X \to K$ thỏa $d(f(x), f(y)) \ge d(x, y)$ không? (Hệ quả trực tiếp từ Bài 14, kèm bài toán chuẩn bị cho hình học metric).

> [!hint]- Hướng dẫn
> 1. Theo Bài 14, mọi ánh xạ $f: X \to X$ thỏa $d(f(x), f(y)) \ge d(x, y)$ trên không gian metric compact đều bắt buộc phải toàn ánh ($f(X) = X$).
> 2. Do đó không thể có $f(X) \subseteq K \subsetneq X$. (Chú ý: điều này sai nếu $X$ không compact, ví dụ phép dịch $f(x) = x + 1$ đưa $[0, \infty)$ đẳng cự vào $[1, \infty) \subsetneq [0, \infty)$).


### Bài 16 (⭐⭐⭐ — Vở OLP 2026 (P6-C14)): Hai mêtric tương đương tôpô nhưng làm mất tính đầy đủ trên $\mathbb{R}$
**Đề bài**: Trên $\mathbb{R}$ xét $d_1(x, y) = |\arctan x - \arctan y|$ và $d_2(x, y) = |e^x - e^y|$. Chứng minh $d_1, d_2$ là các mêtric trên $\mathbb{R}$ nhưng $(\mathbb{R}, d_1)$ và $(\mathbb{R}, d_2)$ không đầy đủ.

> [!hint]- Hướng dẫn
> 1. Vì $\varphi_1(x) = \arctan x$ và $\varphi_2(x) = e^x$ đều là đơn ánh liên tục trên $\mathbb{R}$, $d_i(x, y) = |\varphi_i(x) - \varphi_i(y)|$ thỏa mãn ngay cả 3 tiên đề mêtric.
> 2. Trong $(\mathbb{R}, d_1)$, dãy $x_n = n$ là dãy Cauchy vì $\arctan n \to \frac{\pi}{2}$, nhưng không có $x \in \mathbb{R}$ nào để $\arctan x = \frac{\pi}{2}$.
> 3. Trong $(\mathbb{R}, d_2)$, dãy $x_n = -n$ là dãy Cauchy vì $e^{-n} \to 0$, nhưng không có $x \in \mathbb{R}$ nào để $e^x = 0$. Do đó cả hai không gian đều không đầy đủ.

### Bài 17 (⭐⭐⭐ — Vở OLP 2026 (P6-C15)): Hàm liên tục đều trên $\mathbb{R}$ có tốc độ tăng không quá tuyến tính
**Đề bài**: Cho $f: \mathbb{R} \to \mathbb{R}$ là hàm liên tục đều. Chứng minh rằng tồn tại các hằng số $\alpha, \beta \ge 0$ sao cho $|f(x)| \le \alpha|x| + \beta$ với mọi $x \in \mathbb{R}$.

> [!hint]- Hướng dẫn
> 1. Từ định nghĩa liên tục đều ứng với $\varepsilon = 1$, tồn tại $\delta > 0$ sao cho $|u - v| \le \delta \implies |f(u) - f(v)| \le 1$.
> 2. Với $x \in \mathbb{R}$ bất kỳ, đặt $k = \lfloor |x|/\delta \rfloor$ và chia đoạn nối $0$ với $x$ thành $k$ đoạn dài $\delta$ cộng một đoạn dư có độ dài $< \delta$.
> 3. Áp dụng bất đẳng thức tam giác qua $k + 1$ đoạn: $|f(x) - f(0)| \le k + 1 \le \frac{|x|}{\delta} + 1$. Suy ra $|f(x)| \le \frac{1}{\delta}|x| + \bigl(|f(0)| + 1\bigr)$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Định lý / Công cụ áp dụng | Kỹ năng biến đổi mấu chốt |
|---------------|---------------------------|----------------------------|
| **Chứng minh không gian Banach** | Dãy Cauchy + Hội tụ tọa độ | Đánh giá qua BĐT Minkowski và lấy $\lim$ số hạng |
| **Xét tập compac trong $\mathbb{R}^n$** | Định lý Heine-Borel | Kiểm tra tính đóng (chứa điểm giới hạn) và bị chặn |
| **Xét tập compac trong $C[a, b]$** | Định lý Arzelà-Ascoli | Kiểm tra 1. Chặn đều và 2. Đồng liên tục (Lipschitz) |
| **Chứng minh không gian không đầy đủ** | Dãy Cauchy gián đoạn | Dựng dãy hàm liên tục hội tụ trong $L^1$ về hàm bước nhảy |
| **Bác bỏ tính compac vô hạn chiều** | Dãy trực chuẩn rời rạc | Dựng hệ véc-tơ đơn vị có khoảng cách cố định $d(e_n, e_m) = \sqrt{2}$ |
| **Phương trình điểm bất động** | Ánh xạ co Banach / Edelstein | Kiểm tra hệ số $k < 1$ hoặc tính compac của không gian |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |
| Bài 6 | | | | | | |
| Bài 7 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |
| Bài 10 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Dùng Heine-Borel cho $C[0, 1]$ hoặc $l^p$ | Quên rằng Heine-Borel chỉ đúng cho số chiều hữu hạn | Với không gian hàm BẮT BUỘC dùng Arzelà-Ascoli hoặc lưới $\varepsilon$-net |
| 2 | Nhầm lẫn giữa liên tục từng hàm và đồng liên tục | Chọn $\delta$ phụ thuộc vào hàm $f$ | $\delta$ trong đồng liên tục PHẢI độc lập với mọi hàm $f \in \mathcal{F}$ |
| 3 | Quên kiểm tra tính đầy đủ trước khi dùng Banach | Áp dụng co dãn trên không gian chưa hoàn chỉnh | Phải chứng minh không gian đóng hoặc đã là không gian Banach |
| 4 | Nhầm bán kính trong phủ mở hữu hạn | Dùng $B(p, \delta_p)$ thay vì $B(p, \delta_p/2)$ | Luôn chia đôi bán kính để áp dụng BĐT tam giác giữa $x, y$ và tâm |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $(X, d)$ là không gian metric đầy đủ và $A \subset X$. Chứng minh rằng bao đóng $\bar{A}$ là compac khi và chỉ khi $A$ bị chặn hoàn toàn (totally bounded).
> 
> **Lời giải**:
> 1. **Chiều thuận ($\implies$)**:
>    - Giả sử $\bar{A}$ là compac trong $(X, d)$.
>    - Theo định lý đặc trưng của tập compac trong không gian metric, mọi tập compac đều bị chặn hoàn toàn.
>    - Do đó $\bar{A}$ bị chặn hoàn toàn: Với mọi $\varepsilon > 0$, tồn tại lưới hữu hạn $\varepsilon$-net cho $\bar{A}$.
>    - Vì $A \subset \bar{A}$, lưới $\varepsilon$-net của $\bar{A}$ cũng tự động phủ $A$.
>    - Vậy $A$ bị chặn hoàn toàn.
> 
> 2. **Chiều đảo ($\impliedby$)**:
>    - Giả sử $A$ bị chặn hoàn toàn. Ta cần chứng minh $\bar{A}$ là tập compac trong $X$.
>    - Vì $(X, d)$ là không gian metric đầy đủ và $\bar{A}$ là tập đóng trong $X$, bản thân $\bar{A}$ là một không gian metric đầy đủ (với metric cảm ứng).
>    - Do đó, để chứng minh $\bar{A}$ compac, ta chỉ cần chứng minh $\bar{A}$ cũng **bị chặn hoàn toàn**.
> 
> 3. **Xây dựng lưới hữu hạn $\varepsilon$-net cho $\bar{A}$**:
>    - Cho trước $\varepsilon > 0$ tùy ý. Xét $\varepsilon' = \frac{\varepsilon}{2} > 0$.
>    - Vì $A$ bị chặn hoàn toàn, tồn tại một lưới hữu hạn $\frac{\varepsilon}{2}$-net của $A$: Tồn tại tập hữu hạn $S = \{s_1, s_2, \dots, s_m\} \subset X$ sao cho:
>      $$ A \subset \bigcup_{i=1}^m B\left(s_i, \frac{\varepsilon}{2}\right) $$
> 
> 4. **Chứng minh lưới $S$ phủ toàn bộ bao đóng $\bar{A}$**:
>    - Lấy điểm $x \in \bar{A}$ bất kỳ.
>    - Theo định nghĩa bao đóng, quả cầu mở $B\left(x, \frac{\varepsilon}{2}\right)$ luôn chứa ít nhất một điểm $a \in A$:
>      $$ d(x, a) < \frac{\varepsilon}{2} $$
>    - Vì $a \in A$, điểm $a$ phải thuộc vào một quả cầu của lưới $S$, tức tồn tại chỉ số $k \in \{1, 2, \dots, m\}$ sao cho:
>      $$ d(a, s_k) < \frac{\varepsilon}{2} $$
>    - Áp dụng bất đẳng thức tam giác cho metric $d$:
>      $$ d(x, s_k) \le d(x, a) + d(a, s_k) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon $$
>    - Điều này chứng tỏ $x \in B(s_k, \varepsilon)$.
>    - Vì $x \in \bar{A}$ tùy ý, ta có:
>      $$ \bar{A} \subset \bigcup_{i=1}^m B(s_i, \varepsilon) $$
>    - Vậy $S$ là một lưới hữu hạn $\varepsilon$-net của $\bar{A}$.
> 
> 5. **Kết luận**:
>    - Tập đóng $\bar{A}$ vừa đầy đủ vừa bị chặn hoàn toàn.
>    - Theo định lý tương đương, $\bar{A}$ là tập compac.
> 
> **Kết luận**: Định lý được chứng minh hoàn tất.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Metric-Compact]]
- **Chuyên đề Topo đại cương**: [[Pattern-GT-Topology]]
- **Chuyên đề Giải tích hàm**: [[Pattern-GT-Functional-Analysis]]
- **Chuyên đề Điểm bất động**: [[Pattern-GT-Fixed-Point]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#5️⃣ KHÔNG GIAN METRIC & COMPAC (Chuyên sâu - Khó)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
