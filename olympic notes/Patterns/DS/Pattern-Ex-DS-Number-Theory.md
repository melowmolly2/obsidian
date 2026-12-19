---
title: "[Pattern-Ex] Lý thuyết Số trong Đại số - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ly-thuyet-so
aliases:
  - "[Pattern-Ex] Lý thuyết số"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Number-Theory]]"
  - "[[Pattern-DS-Ring-Theory]]"
  - "[[Pattern-DS-Group-Representation]]"
priority: core
study_status: todo
---

# 🎯 LÝ THUYẾT SỐ TRONG ĐẠI SỐ - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi nhận cạm bẫy vào bảng phân tích → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài Hệ đồng dư CRT / Căn nguyên thủy / Luật tương hỗ Gauss / Phương trình Pell trong 15-20 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Nội dung toán học | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|------------------------------|----------|-------|--------|------------|----------|-------------|
| 1 | DS 2026 Tuần 1 | Giải hệ phương trình đồng dư CRT | *(Chưa có PDF: `Đại trên lớp tuần 1 (Number Theory).pdf`)* | 5 | ⭐⭐ | | | CRT ba modulo nguyên tố cùng nhau |
| 2 | DS 2026 Tuần 1 | Tính ký hiệu Legendre & Luật tương hỗ | *(Chưa có PDF: `Đại trên lớp tuần 1 (Number Theory).pdf`)* | 6 | ⭐⭐⭐ | | | Đảo dấu modulo 4 |
| 3 | Kỷ yếu 2023 | ĐS Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=8\|OTSV2023_Ky_yeu.pdf]] | 8 | ⭐⭐⭐ | | | Căn nguyên thủy modulo số nguyên tố |
| 4 | Kỷ yếu 2022 | ĐS Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=12\|OTSV2022_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Giải phương trình Pell $x^2 - 2y^2 = 1$ |
| 5 | Kỷ yếu 2019 | ĐS Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=6\|OTSV2019_Ky_yeu.pdf]] | 6 | ⭐⭐⭐ | | | Cấp của phần tử và Định lý Euler |
| 6 | Kỷ yếu 2018 | ĐS Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=8\|OTSV2018_Ky_yeu.pdf]] | 8 | ⭐⭐⭐ | | | Điều kiện có nghiệm của $x^2 \equiv -3 \pmod p$ |
| 7 | `Ung Dung Caley - Hamilton.pdf` | Cấu trúc nhóm $\mathbb{Z}_n^\times$ và số căn nguyên thủy | [[olympic notes/tong hop bai giang/pdf_sources/Ung Dung Caley - Hamilton.pdf#page=8\|Ung Dung Caley - Hamilton.pdf]] | 8 | ⭐⭐ | | | $\phi(\phi(n))$ |
| 8 | Tuyển tập OLP | Đặc trưng số nguyên tố dạng $(\frac{3}{p})$ | Tuyển chọn OLP | - | ⭐⭐⭐ | | | Khảo sát modulo 12 |
| 9 | Tuyển tập OLP | Tìm căn bậc hai modulo $p \equiv 3 \pmod 4$ | Tuyển chọn OLP | - | ⭐⭐ | | | Nghiệm $x \equiv \pm a^{(p+1)/4}$ |
| 10 | Tuyển tập OLP | Đồng nhất thức phi hàm Euler $\sum_{d \mid n} \phi(d) = n$ | Tuyển chọn OLP | - | ⭐⭐ | | | Đếm qua các phân số tối giản |
| 11 | Ireland–Rosen | Định lý Wilson mở rộng và tổng các phần tử đơn vị | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Putnam | Bổ đề nâng lũy thừa LTE (Lifting The Exponent) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Putnam 1998 / Ireland–Rosen | Định lý Fermat về tổng hai bình phương | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | IMC | Công thức nghịch đảo Möbius và số đa thức bất khả quy trên $\mathbb{F}_p$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam 2003 | Phương trình đồng dư nâng Hensel (Hensel's Lemma) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: Giải Hệ Phương trình Đồng dư CRT (DS 2026 Tuần 1)
**Đề bài**: Tìm số nguyên dương $x$ nhỏ nhất thỏa mãn:
$$ \begin{cases} x \equiv 1 \pmod 5 \\ x \equiv 2 \pmod 7 \\ x \equiv 3 \pmod{11} \end{cases} $$

> [!hint]- Hướng dẫn
> 1. Các modulo là $m_1 = 5, m_2 = 7, m_3 = 11$ đôi một nguyên tố cùng nhau.
> 2. Môđun tích: $M = 5 \times 7 \times 11 = 385$.
> 3. Các môđun thành phần:
>    - $M_1 = \frac{385}{5} = 77$. Tìm nghịch đảo: $77 y_1 \equiv 1 \pmod 5 \iff 2 y_1 \equiv 1 \pmod 5 \implies y_1 = 3$.
>    - $M_2 = \frac{385}{7} = 55$. Tìm nghịch đảo: $55 y_2 \equiv 1 \pmod 7 \iff 6 y_2 \equiv 1 \pmod 7 \implies y_2 = 6$.
>    - $M_3 = \frac{385}{11} = 35$. Tìm nghịch đảo: $35 y_3 \equiv 1 \pmod{11} \iff 2 y_3 \equiv 1 \pmod{11} \implies y_3 = 6$.
> 4. Lắp ráp công thức nghiệm CRT:
>    $$ x \equiv a_1 M_1 y_1 + a_2 M_2 y_2 + a_3 M_3 y_3 \pmod M $$
>    $$ x \equiv 1(77)(3) + 2(55)(6) + 3(35)(6) = 231 + 660 + 630 = 1521 \pmod{385} $$
> 5. Lấy dư modulo 385:
>    $$ 1521 = 3 \times 385 + 366 \implies x \equiv 366 \pmod{385} $$
>    Số nguyên dương nhỏ nhất là $x = 366$.
> 6. Thử lại:
>    - $366 = 73 \times 5 + 1 \equiv 1 \pmod 5$.
>    - $366 = 52 \times 7 + 2 \equiv 2 \pmod 7$.
>    - $366 = 33 \times 11 + 3 \equiv 3 \pmod{11}$. (Chính xác hoàn toàn).
>
---

### Bài 2: Tính Ký hiệu Legendre và Luật Tương hỗ (DS 2026 Tuần 1)
**Đề bài**: Cho $p = 73$ và $q = 89$ là hai số nguyên tố. Tính ký hiệu Legendre $\left(\frac{73}{89}\right)$.

> [!hint]- Hướng dẫn
> 1. Xét tính chẵn lẻ modulo 4:
>    $73 = 18 \times 4 + 1 \equiv 1 \pmod 4$ và $89 = 22 \times 4 + 1 \equiv 1 \pmod 4$.
> 2. Áp dụng Luật Tương hỗ Bậc hai của Gauss:
>    Vì $73 \equiv 1 \pmod 4$, ta có:
>    $$ \left(\frac{73}{89}\right) = \left(\frac{89}{73}\right) $$
> 3. Giảm trừ modulo 73: $89 = 73 + 16 \equiv 16 \pmod{73}$:
>    $$ \left(\frac{89}{73}\right) = \left(\frac{16}{73}\right) = \left(\frac{4^2}{73}\right) = 1 $$
> 4. **Kết luận**: $\left(\frac{73}{89}\right) = 1$. Phương trình $x^2 \equiv 73 \pmod{89}$ có đúng 2 nghiệm phân biệt!
>
---

### Bài 3: Kiểm tra Căn Nguyên thủy (Kỷ yếu 2023 ĐS Bảng A C1)
**Đề bài**: Chứng minh rằng $g = 2$ là một căn nguyên thủy modulo $p = 19$. Tìm tất cả các căn nguyên thủy modulo 19.

> [!hint]- Hướng dẫn
> 1. Với $p = 19$, ta có $\phi(19) = 18$.
> 2. Phân tích nguyên tố: $18 = 2 \times 3^2$. Các ước nguyên tố của 18 là $q_1 = 2$ và $q_2 = 3$.
> 3. Các lũy thừa cần kiểm tra:
>    - $\frac{18}{2} = 9$: Tính $2^9 \pmod{19}$:
>      $2^4 = 16 \equiv -3 \implies 2^8 \equiv (-3)^2 = 9 \implies 2^9 = 9 \times 2 = 18 \equiv -1 \not\equiv 1 \pmod{19}$.
>    - $\frac{18}{3} = 6$: Tính $2^6 \pmod{19}$:
>      $2^6 = 64 = 3 \times 19 + 7 \equiv 7 \not\equiv 1 \pmod{19}$.
> 4. Vì $2^9 \not\equiv 1$ và $2^6 \not\equiv 1 \pmod{19}$, ta kết luận $g = 2$ có cấp đúng bằng 18, do đó **$g = 2$ là một căn nguyên thủy modulo 19**.
> 5. Số lượng căn nguyên thủy modulo 19 là:
>    $$ \phi(\phi(19)) = \phi(18) = 18 \left(1 - \frac{1}{2}\right)\left(1 - \frac{1}{3}\right) = 18 \times \frac{1}{2} \times \frac{2}{3} = 6 $$
> 6. Các căn nguyên thủy khác có dạng $2^k \pmod{19}$ với $\gcd(k, 18) = 1$, tức $k \in \{1, 5, 7, 11, 13, 17\}$:
>    - $2^1 \equiv 2$
>    - $2^5 = 32 \equiv 13$
>    - $2^7 = 13 \times 4 = 52 \equiv 14$
>    - $2^{11} \equiv 14 \times 16 \equiv 14 \times (-3) = -42 \equiv 15$
>    - $2^{13} = 15 \times 4 = 60 \equiv 3$
>    - $2^{17} = 2^{-1} \equiv 10$
>    Tập hợp 6 căn nguyên thủy là $\{2, 3, 10, 13, 14, 15\}$.
>
---

### Bài 4: Giải Phương trình Pell $x^2 - 2y^2 = 1$ (Kỷ yếu 2022 ĐS Bảng B C1)
**Đề bài**: Tìm công thức tổng quát của tất cả các nghiệm nguyên dương của phương trình Pell:
$$ x^2 - 2y^2 = 1 $$

> [!hint]- Hướng dẫn
> 1. Khai triển liên phân số của $\sqrt{2}$:
>    $$ \sqrt{2} = [1; \overline{2}] $$
>    Độ dài chu kỳ $k = 1$ (lẻ). Giản phân thứ nhất là $\frac{p_0}{q_0} = 1 = \frac{1}{1}$ cho nghiệm của $x^2 - 2y^2 = -1$.
>    Giản phân thứ hai: $\frac{p_1}{q_1} = 1 + \frac{1}{2} = \frac{3}{2}$.
>    Kiểm tra: $3^2 - 2(2^2) = 9 - 8 = 1$.
>    Vậy nghiệm cơ bản nhỏ nhất là $(x_1, y_1) = (3, 2)$.
> 2. Công thức lũy thừa sinh nghiệm:
>    Mọi nghiệm nguyên dương $(x_n, y_n)$ được cho bởi:
>    $$ x_n + y_n\sqrt{2} = (3 + 2\sqrt{2})^n \quad (n \ge 1) $$
> 3. Hệ thức truy hồi tuyến tính:
>    $$ \begin{cases} x_{n+1} = 3x_n + 4y_n \\ y_{n+1} = 2x_n + 3y_n \end{cases} $$
>    với điều kiện ban đầu $(x_1, y_1) = (3, 2)$.
>
---

### Bài 6: Điều kiện Nghiệm của $x^2 \equiv -3 \pmod p$ (Kỷ yếu 2018 ĐS Bảng A C1)
**Đề bài**: Cho $p$ là số nguyên tố lẻ khác 3. Chứng minh rằng phương trình $x^2 \equiv -3 \pmod p$ có nghiệm khi và chỉ khi $p \equiv 1 \pmod 3$.

> [!hint]- Hướng dẫn
> 1. Phương trình có nghiệm $\iff \left(\frac{-3}{p}\right) = 1$.
> 2. Tách theo tính nhân tính:
>    $$ \left(\frac{-3}{p}\right) = \left(\frac{-1}{p}\right) \left(\frac{3}{p}\right) $$
> 3. Áp dụng Luật Tương hỗ Gauss cho $\left(\frac{3}{p}\right)$:
>    $$ \left(\frac{3}{p}\right) = (-1)^{\frac{3-1}{2}\frac{p-1}{2}} \left(\frac{p}{3}\right) = (-1)^{\frac{p-1}{2}} \left(\frac{p}{3}\right) $$
> 4. Thay vào biểu thức ban đầu và chú ý $\left(\frac{-1}{p}\right) = (-1)^{\frac{p-1}{2}}$:
>    $$ \left(\frac{-3}{p}\right) = (-1)^{\frac{p-1}{2}} \cdot (-1)^{\frac{p-1}{2}} \left(\frac{p}{3}\right) = (-1)^{p-1} \left(\frac{p}{3}\right) = \left(\frac{p}{3}\right) $$
>    (vì $p - 1$ luôn là số chẵn).
> 5. Tính $\left(\frac{p}{3}\right)$:
>    - Nếu $p \equiv 1 \pmod 3$: $\left(\frac{p}{3}\right) = \left(\frac{1}{3}\right) = 1$.
>    - Nếu $p \equiv 2 \pmod 3$: $\left(\frac{p}{3}\right) = \left(\frac{2}{3}\right) = -1$.
> 6. **Kết luận**: $\left(\frac{-3}{p}\right) = 1 \iff p \equiv 1 \pmod 3$.
>
---

### Bài 8: Khảo sát $(\frac{3}{p})$ theo Modulo 12 (Tuyển tập OLP)
**Đề bài**: Cho $p > 3$ là số nguyên tố. Chứng minh rằng:
$$ \left(\frac{3}{p}\right) = \begin{cases} 1 & \text{nếu } p \equiv \pm 1 \pmod{12} \\ -1 & \text{nếu } p \equiv \pm 5 \pmod{12} \end{cases} $$

> [!hint]- Hướng dẫn
> 1. Theo Luật Tương hỗ Gauss:
>    $$ \left(\frac{3}{p}\right) = (-1)^{\frac{p-1}{2}} \left(\frac{p}{3}\right) $$
> 2. Vì $\gcd(p, 12) = 1$, số nguyên tố $p$ chỉ có thể thuộc 4 lớp thặng dư modulo 12: $1, 5, 7, 11$:
>    - Trường hợp $p \equiv 1 \pmod{12}$: $p \equiv 1 \pmod 4 \implies (-1)^{\frac{p-1}{2}} = 1$; và $p \equiv 1 \pmod 3 \implies \left(\frac{p}{3}\right) = 1$.
>      Do đó $\left(\frac{3}{p}\right) = 1 \times 1 = 1$.
>    - Trường hợp $p \equiv 11 \equiv -1 \pmod{12}$: $p \equiv 3 \pmod 4 \implies (-1)^{\frac{p-1}{2}} = -1$; và $p \equiv 2 \pmod 3 \implies \left(\frac{p}{3}\right) = -1$.
>      Do đó $\left(\frac{3}{p}\right) = (-1) \times (-1) = 1$.
>    - Trường hợp $p \equiv 5 \pmod{12}$: $p \equiv 1 \pmod 4 \implies 1$; và $p \equiv 2 \pmod 3 \implies -1$.
>      Do đó $\left(\frac{3}{p}\right) = 1 \times (-1) = -1$.
>    - Trường hợp $p \equiv 7 \equiv -5 \pmod{12}$: $p \equiv 3 \pmod 4 \implies -1$; và $p \equiv 1 \pmod 3 \implies 1$.
>      Do đó $\left(\frac{3}{p}\right) = (-1) \times 1 = -1$.
> 3. Tổng hợp lại: $\left(\frac{3}{p}\right) = 1 \iff p \equiv \pm 1 \pmod{12}$.
>
---

### Bài 9: Tìm Căn Bậc Hai Modulo $p \equiv 3 \pmod 4$ (Tuyển tập OLP)
**Đề bài**: Tìm tất cả các nghiệm của phương trình đồng dư $x^2 \equiv 5 \pmod{11}$.

> [!hint]- Hướng dẫn
> 1. Kiểm tra điều kiện có nghiệm qua ký hiệu Legendre:
>    $$ \left(\frac{5}{11}\right) = \left(\frac{11}{5}\right) = \left(\frac{1}{5}\right) = 1 $$
>    Phương trình có nghiệm.
> 2. Vì $p = 11 \equiv 3 \pmod 4$, số mũ $\frac{p+1}{4} = \frac{11+1}{4} = 3$.
> 3. Công thức nghiệm trực tiếp:
>    $$ x \equiv \pm 5^{\frac{11+1}{4}} = \pm 5^3 \pmod{11} $$
> 4. Tính lũy thừa:
>    $$ 5^2 = 25 \equiv 3 \pmod{11} \implies 5^3 = 5 \times 3 = 15 \equiv 4 \pmod{11} $$
> 5. Hai nghiệm của phương trình là:
>    $$ x \equiv 4 \pmod{11} \quad \text{và} \quad x \equiv -4 \equiv 7 \pmod{11} $$
> 6. Thử lại: $4^2 = 16 \equiv 5 \pmod{11}$ và $7^2 = 49 = 4 \times 11 + 5 \equiv 5 \pmod{11}$ (chính xác).
>
---

### Bài 10: Đồng nhất thức Euler $\sum_{d \mid n} \phi(d) = n$ (Tuyển tập OLP)
**Đề bài**: Chứng minh đồng nhất thức số học $\sum_{d \mid n} \phi(d) = n$ với mọi số nguyên dương $n$.

> [!hint]- Hướng dẫn
> 1. Xét tập hợp $n$ phân số:
>    $$ S = \left\{ \frac{1}{n}, \frac{2}{n}, \frac{3}{n}, \dots, \frac{n}{n} \right\} $$
>    Tập $S$ có đúng $n$ phần tử.
> 2. Rút gọn mỗi phân số $\frac{k}{n}$ về dạng tối giản $\frac{a}{d}$ với $\gcd(a, d) = 1$:
>    $$ d = \frac{n}{\gcd(k, n)}, \qquad a = \frac{k}{\gcd(k, n)} $$
>    Rõ ràng $d$ là một ước dương của $n$ ($d \mid n$) và $1 \le a \le d$ với $\gcd(a, d) = 1$.
> 3. Phân hoạch tập $S$ thành các lớp rời nhau theo mẫu số tối giản $d$:
>    $$ S = \bigcup_{d \mid n} S_d, \qquad \text{với } S_d = \left\{ \frac{a}{d} \;\middle|\; 1 \le a \le d, \ \gcd(a, d) = 1 \right\} $$
> 4. Số phần tử của mỗi tập $S_d$ theo định nghĩa phi hàm Euler chính là $|S_d| = \phi(d)$.
> 5. Vì các tập $S_d$ đôi một rời nhau và hợp thành toàn bộ $S$, ta có:
>    $$ |S| = \sum_{d \mid n} |S_d| \iff n = \sum_{d \mid n} \phi(d) $$
>    Đồng nhất thức được chứng minh hoàn toàn và tuyệt đẹp!
>
---

## 2B. BÀI TẬP MỞ RỘNG (PUTNAM, IMC, IRELAND–ROSEN & OLP QUỐC TẾ)

### Bài 11 (⭐⭐⭐ — Ireland–Rosen): Định lý Wilson mở rộng và tổng các phần tử đơn vị
**Đề bài**: Với số nguyên tố $p \ge 3$, chứng minh: (a) $(p-1)! \equiv -1 \pmod p$; (b) nếu $p \equiv 1 \pmod 4$ thì $\left(\frac{p-1}{2}\right)!$ là một nghiệm của $x^2 \equiv -1 \pmod p$.

> [!hint]- Hướng dẫn
> 1. (a) Trong trường $\mathbb{F}_p$, mọi phần tử khác $0, \pm 1$ ghép cặp với nghịch đảo phân biệt của nó, tích bằng $1$. Còn lại $1 \cdot (-1) = -1$.
> 2. (b) Ghép $p - k \equiv -k \pmod p$ cho $k = 1, \dots, \frac{p-1}{2}$:
> $$-1 \equiv (p-1)! \equiv (-1)^{(p-1)/2} \left[\left(\frac{p-1}{2}\right)!\right]^2 \pmod p.$$
> 3. Vì $p \equiv 1 \pmod 4$ nên $\frac{p-1}{2}$ chẵn, suy ra $\left[\left(\frac{p-1}{2}\right)!\right]^2 \equiv -1 \pmod p$.

### Bài 12 (⭐⭐⭐ — Putnam): Bổ đề nâng lũy thừa LTE (Lifting The Exponent)
**Đề bài**: Cho số nguyên tố lẻ $p$ và $a, b \in \mathbb{Z}$ thỏa $p \mid (a - b)$ nhưng $p \nmid a, p \nmid b$. Chứng minh $v_p(a^n - b^n) = v_p(a - b) + v_p(n)$ với mọi $n \ge 1$. Áp dụng tìm số mũ lớn nhất của $3$ chia hết $2^{3^k} + 1$.

> [!hint]- Hướng dẫn
> 1. Chứng minh trước trường hợp $n = p$: viết $b = a + kp$, khai triển nhị thức $\frac{a^p - b^p}{a - b} = \sum_{j=0}^{p-1} a^{p-1-j}b^j \equiv p a^{p-1} \pmod{p^2}$ (vì $b^j \equiv a^j + j a^{j-1} kp \pmod{p^2}$ và $\sum_{j=0}^{p-1} j = \frac{p(p-1)}{2}$ chia hết cho $p$ khi $p$ lẻ). Suy ra $v_p\left(\frac{a^p-b^p}{a-b}\right) = 1$.
> 2. Quy nạp theo $v_p(n)$ và dùng $v_p\left(\frac{a^m - b^m}{a-b}\right) = 0$ khi $p \nmid m$.
> 3. Áp dụng với $a = 2, b = -1, p = 3, n = 3^k$ (lẻ): $v_3(2^{3^k} - (-1)^{3^k}) = v_3(2 - (-1)) + v_3(3^k) = 1 + k$.

### Bài 13 (⭐⭐⭐⭐ — Putnam 1998 / Ireland–Rosen): Định lý Fermat về tổng hai bình phương
**Đề bài**: Chứng minh mọi số nguyên tố $p \equiv 1 \pmod 4$ đều biểu diễn được dưới dạng $p = a^2 + b^2$ ($a, b \in \mathbb{Z}$).

> [!hint]- Hướng dẫn
> 1. Theo Bài 11(b), tồn tại $x \in \mathbb{Z}$ sao cho $x^2 \equiv -1 \pmod p$.
> 2. **Cách Thue (Nguyên lý Dirichlet)**: Đặt $k = \lfloor \sqrt{p} \rfloor$. Có $(k+1)^2 > p$ cặp $(u, v) \in \{0, 1, \dots, k\}^2$, nên tồn tại hai cặp phân biệt $(u_1, v_1) \ne (u_2, v_2)$ sao cho $u_1 + x v_1 \equiv u_2 + x v_2 \pmod p$.
> 3. Đặt $a = u_1 - u_2, b = v_1 - v_2$: khi đó $a \equiv -xb \pmod p \implies a^2 + b^2 \equiv (x^2 + 1)b^2 \equiv 0 \pmod p$.
> 4. Mặt khác $0 < a^2 + b^2 \le k^2 + k^2 < 2p$, nên bắt buộc $a^2 + b^2 = p$.

### Bài 14 (⭐⭐⭐⭐ — IMC): Công thức nghịch đảo Möbius và số đa thức bất khả quy trên $\mathbb{F}_p$
**Đề bài**: Định nghĩa hàm Möbius $\mu(n)$. Chứng minh: (a) $\sum_{d \mid n} \mu(d) = \mathbf{1}_{n=1}$; (b) nếu $g(n) = \sum_{d \mid n} f(d)$ thì $f(n) = \sum_{d \mid n} \mu(d) g(n/d)$; (c) suy ra công thức đếm số đa thức monic bất khả quy bậc $n$ trên $\mathbb{F}_p$: $I_p(n) = \frac{1}{n} \sum_{d \mid n} \mu(d) p^{n/d}$.

> [!hint]- Hướng dẫn
> 1. (a) Nếu $n = p_1^{e_1} \cdots p_k^{e_k}$, chỉ các ước không chứa bình phương góp phần: $\sum_{d \mid n} \mu(d) = \sum_{j=0}^k \binom{k}{j}(-1)^j = (1-1)^k = 0$ với $k \ge 1$.
> 2. (b) Đổi thứ tự tổng: $\sum_{d \mid n} \mu(d) g(n/d) = \sum_{d \mid n} \mu(d) \sum_{e \mid (n/d)} f(e) = \sum_{e \mid n} f(e) \sum_{d \mid (n/e)} \mu(d) = f(n)$.
> 3. (c) Đa thức $x^{p^n} - x$ trên $\mathbb{F}_p$ chính là tích của tất cả các đa thức monic bất khả quy có bậc $d \mid n$, nên so sánh bậc thu được $p^n = \sum_{d \mid n} d \cdot I_p(d)$. Áp dụng nghịch đảo Möbius cho $f(d) = d I_p(d)$ suy ra $I_p(n) = \frac{1}{n}\sum_{d \mid n} \mu(d) p^{n/d}$.

### Bài 15 (⭐⭐⭐⭐ — Putnam 2003): Phương trình đồng dư nâng Hensel (Hensel's Lemma)
**Đề bài**: Cho đa thức nguyên $f(x) \in \mathbb{Z}[x]$ và số nguyên tố $p$. Giả sử $f(a_1) \equiv 0 \pmod p$ và $f'(a_1) \not\equiv 0 \pmod p$. Chứng minh với mọi $k \ge 1$ tồn tại duy nhất $a_k \pmod{p^k}$ sao cho $f(a_k) \equiv 0 \pmod{p^k}$ và $a_k \equiv a_1 \pmod p$.

> [!hint]- Hướng dẫn
> 1. Quy nạp theo $k$: giả sử đã có $a_k$ thỏa $f(a_k) \equiv 0 \pmod{p^k}$. Tìm $a_{k+1} = a_k + t p^k$.
> 2. Khai triển Taylor cho đa thức: $f(a_k + t p^k) \equiv f(a_k) + t p^k f'(a_k) \pmod{p^{k+1}}$.
> 3. Chia hai vế cho $p^k$ ta cần $t f'(a_k) \equiv -\frac{f(a_k)}{p^k} \pmod p$. Vì $f'(a_k) \equiv f'(a_1) \not\equiv 0 \pmod p$, phương trình đồng dư bậc nhất này có duy nhất nghiệm $t \pmod p$.

## 3. BẢNG PHÂN LOẠI DẠNG BÀI

| Kiểu bài toán | Công cụ định lý chính | Kỹ năng biến đổi mấu chốt |
|---------------|------------------------|----------------------------|
| **Hệ đồng dư bậc nhất một ẩn** | Định lý CRT | Tính môđun $M_i = M/m_i$ và nghịch đảo $y_i$ qua Euclid mở rộng |
| **Kiểm tra căn nguyên thủy** | Cấp phần tử $\operatorname{ord}_p(g)$ | Kiểm tra $g^{(p-1)/q} \not\equiv 1 \pmod p$ với mọi ước nguyên tố $q$ của $p-1$ |
| **Thặng dư bậc hai & Legendre** | Luật tương hỗ Gauss | Tách tử ra thừa số nguyên tố, lật ký hiệu theo $\pmod 4$ |
| **Giải phương trình Pell** | Khai triển liên phân số $\sqrt{d}$ | Tìm nghiệm cơ bản $(x_1, y_1)$ rồi dùng lũy thừa $(x_1+y_1\sqrt{d})^n$ |
| **Tìm căn bậc hai modulo $p$** | Công thức $x \equiv \pm a^{(p+1)/4}$ | Kiểm tra $p \equiv 3 \pmod 4$ hoặc dùng thuật toán Tonelli-Shanks |
| **Chứng minh chia hết & số mũ** | Bổ đề LTE | Xác định $v_p(a^n - b^n) = v_p(a-b) + v_p(n)$ |

---

## 4. BẢNG THEO DÕI TIẾN ĐỘ HỌC TẬP (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤15p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 6 | | | | | | |
| Bài 8 | | | | | | |
| Bài 9 | | | | | | |

---

## 5. BẢNG PHÂN TÍCH VÀ ĐIỀU CHỈNH SAI LẦM

| STT | Lỗi sai đã gặp | Nguyên nhân gốc rễ | Biện pháp khắc phục |
|-----|----------------|---------------------|----------------------|
| 1 | Áp dụng CRT khi môđun không nguyên tố cùng nhau | Quên kiểm tra $\gcd(m_i, m_j) = 1$ | Bắt buộc kiểm tra $\gcd$ đôi một trước khi tính $M$ |
| 2 | Nhầm dấu trong Luật Tương hỗ Gauss | Quên điều kiện $p \equiv q \equiv 3 \pmod 4$ | Chỉ đổi dấu âm khi CẢ HAI số nguyên tố đều đồng dư 3 modulo 4 |
| 3 | Chỉ kiểm tra $g^{p-1} \equiv 1$ khi tìm căn nguyên thủy | Nhầm định lý Fermat với điều kiện cấp cực đại | Phải kiểm tra $g^{(p-1)/q} \not\equiv 1$ với TẤT CẢ các ước nguyên tố $q \mid (p-1)$ |
| 4 | Lấy sai giản phân của liên phân số khi giải Pell | Không đếm đúng độ dài chu kỳ $k$ | Nếu $k$ lẻ giản phân $k-1$ cho nghiệm $-1$, cần lấy giản phân $2k-1$ |

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho số nguyên tố $p > 3$. Chứng minh rằng mọi ước nguyên tố $q$ của số $2^p - 1$ đều thỏa mãn $q \equiv 1 \pmod{2p}$.
> 
> **Lời giải**:
> 1. Gọi $q$ là một ước nguyên tố bất kỳ của số $2^p - 1$.
>    Theo giả thiết:
>    $$ 2^p - 1 \equiv 0 \pmod q \iff 2^p \equiv 1 \pmod q $$
> 2. Gọi $d = \operatorname{ord}_q(2)$ là cấp của phần tử 2 modulo $q$.
>    Theo tính chất cơ bản của cấp:
>    $$ 2^p \equiv 1 \pmod q \implies d \mid p $$
> 3. Vì $p$ là số nguyên tố, tập hợp các ước dương của $p$ chỉ gồm $\{1, p\}$.
>    Do đó hoặc $d = 1$, hoặc $d = p$.
>    - Nếu $d = 1$: Ta có $2^1 \equiv 1 \pmod q \implies q \mid (2 - 1) = 1$, điều này vô lý vì $q$ là số nguyên tố ($q \ge 2$).
>    - Do đó, ta bắt buộc phải có:
>      $$ d = \operatorname{ord}_q(2) = p $$
> 4. Mặt khác, vì $q$ là số nguyên tố và $q \nmid 2$ (do $2^p - 1$ lẻ nên $q$ lẻ), theo **Định lý nhỏ Fermat**:
>    $$ 2^{q-1} \equiv 1 \pmod q $$
> 5. Lại theo tính chất của cấp:
>    $$ \operatorname{ord}_q(2) \mid (q - 1) \iff p \mid (q - 1) $$
>    Suy ra tồn tại số nguyên dương $k$ sao cho:
>    $$ q - 1 = k p \iff q = k p + 1 $$
> 6. Xác định tính chẵn của $k$:
>    Vì $q$ là ước nguyên tố của số lẻ $2^p - 1$, số $q$ bắt buộc phải là một số nguyên tố lẻ ($q > 2$).
>    Do đó $q - 1$ là một số chẵn.
>    Mặt khác, $p$ là số nguyên tố lớn hơn 3 nên $p$ là số lẻ.
>    Từ đẳng thức $k p = q - 1$ (tích của $k$ với số lẻ bằng số chẵn), ta suy ra $k$ bắt buộc phải là **số chẵn**.
>    Đặt $k = 2m$ ($m \in \mathbb{N}^*$).
> 7. Khi đó:
>    $$ q = 2m p + 1 \iff q \equiv 1 \pmod{2p} $$
> 
> **Kết luận**: Mọi ước nguyên tố $q$ của $2^p - 1$ đều có dạng $q = 2mp + 1$, tức $q \equiv 1 \pmod{2p}$.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Number-Theory]]
- **Chuyên đề Lý thuyết Vành**: [[Pattern-DS-Ring-Theory]]
- **Chuyên đề Biểu diễn Nhóm**: [[Pattern-DS-Group-Representation]]
- **MOC Đại số**: [[02-MOC-Dai-So#4️⃣ NÂNG CAO & CHUYÊN SÂU (Vòng 2, 3 - Khó)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]
