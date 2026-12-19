---
title: "[Pattern] Lý thuyết Số trong Đại số - Định lý Thặng dư Trung Hoa, Căn Nguyên thủy, Luật Tương hỗ Bậc hai & Phương trình Pell"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ly-thuyet-so
aliases:
  - "[Pattern] Lý thuyết số"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Number-Theory]]"
  - "[[Pattern-DS-Ring-Theory]]"
  - "[[Pattern-DS-Group-Representation]]"
priority: core
study_status: todo
---

# 📐 LÝ THUYẾT SỐ TRONG ĐẠI SỐ (NUMBER THEORY) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống công cụ số học nâng cao phục vụ giải toán Đại số OLP Sinh viên: Phép đồng dư và Định lý Thặng dư Trung Hoa (CRT) dạng tổng quát, Cấp của phần tử và Điều kiện tồn tại Căn nguyên thủy (Primitive Root), Lý thuyết Thặng dư bậc hai và Luật Tương hỗ Gauss (Quadratic Reciprocity), Tìm căn bậc hai modulo $p$ (Thuật toán Tonelli-Shanks), Bổ đề Nâng lũy thừa (LTE), và Phương pháp giải Phương trình Pell $x^2 - dy^2 = 1$ qua Liên phân số. Pattern **xuất hiện thường xuyên trong các bài toán đại số cấu trúc và số học thi OLP** (Kỷ yếu 2023, 2022, 2019, 2018, DS 2026 Tuần 1).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Đồng dư ($a \equiv b \pmod m$), ước chung lớn nhất ($\gcd(a, b)$), thuật toán Euclid mở rộng, bổ đề Bézout ($ax + by = \gcd(a, b)$), định lý Thặng dư Trung Hoa (CRT), phi hàm Euler ($\phi(n)$), định lý Fermat nhỏ ($a^p \equiv a \pmod p$), định lý Euler ($a^{\phi(n)} \equiv 1 \pmod n$), cấp của phần tử ($\operatorname{ord}_m(a)$), căn nguyên thủy (Primitive Root), ký hiệu Legendre $\left(\frac{a}{p}\right)$, tiêu chuẩn Euler ($a^{(p-1)/2} \equiv \left(\frac{a}{p}\right) \pmod p$), luật tương hỗ bậc hai của Gauss (Quadratic Reciprocity), ký hiệu Jacobi $\left(\frac{a}{n}\right)$, thuật toán Tonelli-Shanks, phương trình Pell loại 1 ($x^2 - dy^2 = 1$) và loại 2 ($x^2 - dy^2 = -1$), nghiệm cơ bản $(x_1, y_1)$, liên phân số (Continued Fractions), bổ đề nâng lũy thừa ($v_p(a^n - b^n)$ - LTE).
- **Dạng toán OLP thường gặp**:
  - Giải hệ phương trình đồng dư bậc nhất một ẩn (CRT) với các modulo nguyên tố cùng nhau hoặc không nguyên tố cùng nhau
  - Tìm cấp của phần tử, tìm căn nguyên thủy modulo $n$ hoặc chứng minh không tồn tại căn nguyên thủy
  - Chứng minh một số là thặng dư bậc hai hoặc bất khả thặng dư bậc hai bằng Luật tương hỗ Gauss
  - Tìm số nghiệm của phương trình đồng dư bậc hai $x^2 \equiv a \pmod p$ hoặc hệ phương trình đa thức trên $\mathbb{Z}_p$
  - Tìm nghiệm nguyên dương của phương trình Diophantus bậc hai không thuần nhất, đặc biệt là phương trình Pell
  - Ứng dụng bổ đề LTE để xác định số mũ đúng của ước nguyên tố trong các bài toán chia hết
  - Khảo sát nhóm nhân các phần tử khả nghịch $\mathbb{Z}_n^\times$ và cấu trúc nhóm cyclic tương ứng

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Phép Đồng dư và Định lý Thặng dư Trung Hoa (CRT)

Cho các số nguyên $a, b$ và $m \in \mathbb{N}^*$. Ta viết $a \equiv b \pmod m$ nếu $m \mid (a - b)$.
- **Thuật toán Euclid Mở rộng & Bổ đề Bézout**:
  Cho $a, b \in \mathbb{Z}$ với $d = \gcd(a, b)$. Luôn tồn tại các số nguyên $x, y \in \mathbb{Z}$ sao cho:
  $$ ax + by = d $$
  Đặc biệt, $ax \equiv 1 \pmod m$ có nghiệm khi và chỉ khi $\gcd(a, m) = 1$. Khi đó nghiệm duy nhất modulo $m$ ký hiệu là $a^{-1} \pmod m$.

> [!theorem] **Định lý Thặng dư Trung Hoa (CRT - Chinese Remainder Theorem)**
> Cho $m_1, m_2, \dots, m_k$ là các số nguyên dương đôi một nguyên tố cùng nhau ($\gcd(m_i, m_j) = 1$ với mọi $i \neq j$).
> Đặt $M = m_1 m_2 \dots m_k$. Với mọi bộ số nguyên dư $a_1, a_2, \dots, a_k \in \mathbb{Z}$, hệ phương trình đồng dư:
> $$ \begin{cases} x \equiv a_1 \pmod{m_1} \\ x \equiv a_2 \pmod{m_2} \\ \vdots \\ x \equiv a_k \pmod{m_k} \end{cases} $$
> **có nghiệm duy nhất modulo $M$**.
> **Công thức nghiệm tường minh**:
> Đặt $M_i = \frac{M}{m_i}$ và tìm nghịch đảo $y_i \equiv M_i^{-1} \pmod{m_i}$ (tức $M_i y_i \equiv 1 \pmod{m_i}$). Khi đó:
> $$ x \equiv \sum_{i=1}^k a_i M_i y_i \pmod M $$

> [!important] **Mở rộng CRT khi các Modulo không đôi một nguyên tố cùng nhau**
> Hệ hai phương trình $x \equiv a_1 \pmod{m_1}$ và $x \equiv a_2 \pmod{m_2}$ có nghiệm khi và chỉ khi:
> $$ a_1 \equiv a_2 \pmod{\gcd(m_1, m_2)} $$
> Khi đó nghiệm là duy nhất modulo $\operatorname{lcm}(m_1, m_2) = \frac{m_1 m_2}{\gcd(m_1, m_2)}$.

---

### 2.2. Phi hàm Euler và Cấp của Phần tử

- **Phi hàm Euler $\phi(n)$**: Đếm số các số nguyên dương $k \le n$ thỏa mãn $\gcd(k, n) = 1$.
  Nếu phân tích tiêu chuẩn của $n$ là $n = p_1^{\alpha_1} p_2^{\alpha_2} \dots p_r^{\alpha_r}$, thì:
  $$ \phi(n) = n \prod_{i=1}^r \left( 1 - \frac{1}{p_i} \right) = \prod_{i=1}^r p_i^{\alpha_i - 1} (p_i - 1) $$
- **Đồng nhất thức Gauss**:
  $$ \sum_{d \mid n} \phi(d) = n $$
- **Định lý Euler & Định lý Fermat nhỏ**:
  Nếu $\gcd(a, n) = 1$, thì $a^{\phi(n)} \equiv 1 \pmod n$.
  Đặc biệt, nếu $p$ là số nguyên tố và $p \nmid a$, thì $a^{p-1} \equiv 1 \pmod p$.
- **Cấp của phần tử (Order)**:
  Cho $\gcd(a, n) = 1$. Số nguyên dương $d$ nhỏ nhất sao cho $a^d \equiv 1 \pmod n$ được gọi là **cấp** của $a$ modulo $n$, ký hiệu là $\operatorname{ord}_n(a)$.
  - **Tính chất cốt lõi**:
    $$ a^k \equiv 1 \pmod n \iff \operatorname{ord}_n(a) \mid k $$
    Đặc biệt: $\operatorname{ord}_n(a) \mid \phi(n)$.
    $$ a^k \equiv a^j \pmod n \iff k \equiv j \pmod{\operatorname{ord}_n(a)} $$
    $$ \operatorname{ord}_n(a^k) = \frac{\operatorname{ord}_n(a)}{\gcd(k, \operatorname{ord}_n(a))} $$

---

### 2.3. Căn Nguyên thủy (Primitive Root)

> **Định nghĩa**: Cho số nguyên dương $n$. Phần tử $g$ được gọi là một **căn nguyên thủy** modulo $n$ nếu $\operatorname{ord}_n(g) = \phi(n)$.
> Khi đó, tập hợp các lũy thừa $\{g^1, g^2, \dots, g^{\phi(n)}\}$ vét cạn tất cả các phần tử của nhóm nhân $\mathbb{Z}_n^\times$, nghĩa là nhóm $\mathbb{Z}_n^\times$ là một **nhóm cyclic**.

> [!theorem] **Định lý Gauss về Sự tồn tại Căn Nguyên thủy**
> Một số nguyên dương $n$ có căn nguyên thủy khi và chỉ khi $n$ có một trong các dạng sau:
> $$ n \in \{1, 2, 4, p^k, 2p^k\} $$
> trong đó $p$ là một **số nguyên tố lẻ** và $k \ge 1$.
> Khi $n$ có căn nguyên thủy, số lượng căn nguyên thủy phân biệt modulo $n$ đúng bằng:
> $$ \phi(\phi(n)) $$

> [!tip] **Thuật toán Kiểm tra Căn Nguyên thủy Modulo $p$**
> Để kiểm tra $g$ có phải là căn nguyên thủy modulo số nguyên tố lẻ $p$ hay không:
> 1. Tìm tất cả các ước nguyên tố phân biệt $q_1, q_2, \dots, q_r$ của $p - 1$.
> 2. Tính $g^{\frac{p-1}{q_i}} \pmod p$ với mọi $i = 1, \dots, r$.
> 3. $g$ là căn nguyên thủy modulo $p$ khi và chỉ khi:
>    $$ g^{\frac{p-1}{q_i}} \not\equiv 1 \pmod p \quad (\forall i = 1, \dots, r) $$

---

### 2.4. Thặng dư Bậc hai & Luật Tương hỗ Gauss (Quadratic Reciprocity)

Cho $p$ là một số nguyên tố lẻ và $a \in \mathbb{Z}$ với $p \nmid a$.
- $a$ được gọi là **thặng dư bậc hai (Quadratic Residue - QR)** modulo $p$ nếu phương trình $x^2 \equiv a \pmod p$ có nghiệm. Ngược lại, $a$ là **bất khả thặng dư bậc hai (Quadratic Non-residue - NR)**.
- **Ký hiệu Legendre $\left(\frac{a}{p}\right)$**:
  $$ \left(\frac{a}{p}\right) = \begin{cases} 1 & \text{nếu } a \text{ là thặng dư bậc hai modulo } p \\ -1 & \text{nếu } a \text{ là bất khả thặng dư bậc hai modulo } p \\ 0 & \text{nếu } p \mid a \end{cases} $$

> [!theorem] **Tiêu chuẩn Euler & Tính chất Nhân tính**
> 1. **Tiêu chuẩn Euler**: $\left(\frac{a}{p}\right) \equiv a^{\frac{p-1}{2}} \pmod p$.
> 2. **Tính nhân tính**: $\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right) \left(\frac{b}{p}\right)$.
> 3. Nếu $a \equiv b \pmod p$, thì $\left(\frac{a}{p}\right) = \left(\frac{b}{p}\right)$.
> 4. $\left(\frac{a^2}{p}\right) = 1$ với mọi $p \nmid a$.

> [!theorem] **Luật Tương hỗ Bậc hai của Gauss (Law of Quadratic Reciprocity)**
> Cho $p$ và $q$ là hai **số nguyên tố lẻ phân biệt**. Khi đó:
> $$ \left(\frac{p}{q}\right) \left(\frac{q}{p}\right) = (-1)^{\frac{p-1}{2} \frac{q-1}{2}} = \begin{cases} -1 & \text{nếu } p \equiv q \equiv 3 \pmod 4 \\ 1 & \text{nếu ít nhất một trong } p, q \equiv 1 \pmod 4 \end{cases} $$
> **Bổ đề Phụ thứ Nhất (First Supplement)**:
> $$ \left(\frac{-1}{p}\right) = (-1)^{\frac{p-1}{2}} = \begin{cases} 1 & \text{nếu } p \equiv 1 \pmod 4 \\ -1 & \text{nếu } p \equiv 3 \pmod 4 \end{cases} $$
> **Bổ đề Phụ thứ Hai (Second Supplement)**:
> $$ \left(\frac{2}{p}\right) = (-1)^{\frac{p^2-1}{8}} = \begin{cases} 1 & \text{nếu } p \equiv \pm 1 \pmod 8 \\ -1 & \text{nếu } p \equiv \pm 3 \pmod 8 \end{cases} $$

---

### 2.5. Tìm Căn Bậc Hai Modulo $p$

Xét phương trình $x^2 \equiv a \pmod p$ với $\left(\frac{a}{p}\right) = 1$:
1. **Trường hợp $p \equiv 3 \pmod 4$**:
   Vì $\frac{p+1}{4}$ là số nguyên, ta có:
   $$ \left( a^{\frac{p+1}{4}} \right)^2 = a^{\frac{p+1}{2}} = a^{\frac{p-1}{2}} \cdot a \equiv \left(\frac{a}{p}\right) a = 1 \cdot a = a \pmod p $$
   Do đó hai nghiệm của phương trình là:
   $$ x \equiv \pm a^{\frac{p+1}{4}} \pmod p $$
2. **Trường hợp $p \equiv 1 \pmod 4$ (Thuật toán Tonelli-Shanks)**:
   - Viết $p - 1 = 2^s \cdot t$ với $t$ lẻ ($s \ge 2$).
   - Tìm một bất khả thặng dư bậc hai $z$ (thỏa $\left(\frac{z}{p}\right) = -1$) và đặt $c \equiv z^t \pmod p$.
   - Đặt $r \equiv a^{\frac{t+1}{2}} \pmod p$ và $v \equiv a^t \pmod p$.
   - Lặp cập nhật để khử dần bậc lũy thừa của 2 trong $v$ cho đến khi $v \equiv 1 \pmod p$.

---

### 2.6. Phương trình Pell ($x^2 - d y^2 = 1$)

Cho $d \in \mathbb{N}^*$ không phải là số chính phương.
> **Phương trình Pell loại 1**:
> $$ x^2 - d y^2 = 1 $$
> 1. **Sự tồn tại**: Phương trình luôn có vô số nghiệm nguyên dương $(x, y)$.
> 2. **Nghiệm cơ bản (Fundamental Solution)**: Tồn tại nghiệm nguyên dương nhỏ nhất $(x_1, y_1)$ (tối thiểu hóa $x_1 + y_1\sqrt{d}$). Nghiệm cơ bản này được tìm từ giản phân của khai triển liên phân số của $\sqrt{d}$:
>    Nếu chu kỳ khai triển liên phân số của $\sqrt{d} = [a_0; \overline{a_1, a_2, \dots, a_k}]$ có độ dài $k$:
>    - Nếu $k$ chẵn: Nghiệm cơ bản là giản phân thứ $k-1$: $\frac{p_{k-1}}{q_{k-1}} = \frac{x_1}{y_1}$.
>    - Nếu $k$ lẻ: Giản phân thứ $k-1$ cho nghiệm của $x^2 - dy^2 = -1$, còn nghiệm cơ bản của $x^2 - dy^2 = 1$ là $\frac{p_{2k-1}}{q_{2k-1}}$.
> 3. **Tất cả các nghiệm**: Mọi nghiệm nguyên dương $(x_n, y_n)$ đều được sinh bởi công thức lũy thừa:
>    $$ x_n + y_n\sqrt{d} = (x_1 + y_1\sqrt{d})^n \quad (n \in \mathbb{N}^*) $$
>    hoặc hệ thức truy hồi tuyến tính:
>    $$ x_{n+1} = x_1 x_n + d y_1 y_n, \qquad y_{n+1} = y_1 x_n + x_1 y_n $$

---

### 2.7. Bổ đề Nâng Lũy thừa (Lifting The Exponent Lemma - LTE)

Cho $p$ là số nguyên tố và $v_p(x)$ là số mũ đúng của $p$ trong phân tích nguyên tố của $x$.
> [!theorem] **Các Hệ thức LTE Cốt lõi**
> Cho hai số nguyên $a, b$ và số nguyên dương $n$:
> 1. **Trường hợp $p$ là số nguyên tố lẻ**:
>    Nếu $p \mid (a - b)$ và $p \nmid a, p \nmid b$, thì:
>    $$ v_p(a^n - b^n) = v_p(a - b) + v_p(n) $$
> 2. **Trường hợp $p$ lẻ và $n$ lẻ**:
>    Nếu $p \mid (a + b)$ và $p \nmid a, p \nmid b$, thì:
>    $$ v_p(a^n + b^n) = v_p(a + b) + v_p(n) $$
> 3. **Trường hợp $p = 2$**:
>    - Nếu $n$ chẵn và $a, b$ lẻ với $4 \mid (a - b)$:
>      $$ v_2(a^n - b^n) = v_2(a - b) + v_2(n) $$
>    - Nếu $n$ chẵn và $a, b$ lẻ (không cần $4 \mid a - b$):
>      $$ v_2(a^n - b^n) = v_2(a - b) + v_2(a + b) + v_2(n) - 1 $$

---

## 3. THUẬT TOÁN & BẢNG PHÂN LOẠI CHIẾN LƯỢC

```mermaid
graph TD
    A["Bài toán Số học OLP"] --> B{"Dạng bài toán là gì?"}
    B -- "Hệ đồng dư tuyến tính" --> C["Áp dụng CRT: M_i = M/m_i, tìm y_i = M_i^-1 mod m_i"]
    B -- "Bậc và Cấp modulo n" --> D["Tính phi(n), kiểm tra ord_n(a) | phi(n)"]
    B -- "Thặng dư bậc hai / Legendre" --> E["Dùng Tiêu chuẩn Euler & Luật Tương hỗ Gauss"]
    B -- "Phương trình Pell x^2 - d y^2 = 1" --> F["Khai triển liên phân số căn d, tìm nghiệm cơ bản"]
    B -- "Số mũ ước nguyên tố trong a^n - b^n" --> G["Áp dụng Bổ đề LTE: v_p(a^n - b^n)"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Giải Hệ Phương trình Đồng dư (CRT)
> **Đề bài**: Giải hệ phương trình đồng dư sau trên tập số nguyên $\mathbb{Z}$:
> $$ \begin{cases} x \equiv 2 \pmod 3 \\ x \equiv 3 \pmod 5 \\ x \equiv 2 \pmod 7 \end{cases} $$
> 
> **Lời giải**:
> 1. Kiểm tra điều kiện nguyên tố cùng nhau:
>    Các modulo là $m_1 = 3, m_2 = 5, m_3 = 7$.
>    Vì $\gcd(3, 5) = \gcd(5, 7) = \gcd(3, 7) = 1$, các modulo đôi một nguyên tố cùng nhau.
> 2. Tính môđun tích:
>    $$ M = m_1 m_2 m_3 = 3 \times 5 \times 7 = 105 $$
> 3. Tính các môđun riêng phần:
>    - $M_1 = \frac{M}{m_1} = \frac{105}{3} = 35$
>    - $M_2 = \frac{M}{m_2} = \frac{105}{5} = 21$
>    - $M_3 = \frac{M}{m_3} = \frac{105}{7} = 15$
> 4. Tìm các phần tử nghịch đảo $y_i \equiv M_i^{-1} \pmod{m_i}$:
>    - $35 y_1 \equiv 1 \pmod 3 \iff 2 y_1 \equiv 1 \pmod 3 \implies y_1 \equiv 2 \pmod 3$.
>    - $21 y_2 \equiv 1 \pmod 5 \iff 1 y_2 \equiv 1 \pmod 5 \implies y_2 \equiv 1 \pmod 5$.
>    - $15 y_3 \equiv 1 \pmod 7 \iff 1 y_3 \equiv 1 \pmod 7 \implies y_3 \equiv 1 \pmod 7$.
> 5. Lắp ráp công thức nghiệm của CRT:
>    $$ x \equiv a_1 M_1 y_1 + a_2 M_2 y_2 + a_3 M_3 y_3 \pmod M $$
>    $$ x \equiv 2 \times 35 \times 2 + 3 \times 21 \times 1 + 2 \times 15 \times 1 \pmod{105} $$
>    $$ x \equiv 140 + 63 + 30 = 233 \pmod{105} $$
>    Thực hiện phép chia lấy dư: $233 = 2 \times 105 + 23$.
>    $$ x \equiv 23 \pmod{105} $$
> 6. Kiểm tra lại:
>    - $23 = 7 \times 3 + 2 \equiv 2 \pmod 3$ (đúng)
>    - $23 = 4 \times 5 + 3 \equiv 3 \pmod 5$ (đúng)
>    - $23 = 3 \times 7 + 2 \equiv 2 \pmod 7$ (đúng)
> 
> **Kết luận**: Nghiệm của hệ là $x \equiv 23 \pmod{105}$, tức $x = 23 + 105k$ ($k \in \mathbb{Z}$).

---

### Ví dụ 2: Tính Ký hiệu Legendre bằng Luật Tương hỗ Gauss
> **Đề bài**: Tính ký hiệu Legendre $\left(\frac{219}{383}\right)$ (biết $383$ là số nguyên tố).
> 
> **Lời giải**:
> 1. Phân tích số ở tử: $219 = 3 \times 73$.
>    Áp dụng tính chất nhân tính của ký hiệu Legendre:
>    $$ \left(\frac{219}{383}\right) = \left(\frac{3}{383}\right) \left(\frac{73}{383}\right) $$
> 2. Tính $\left(\frac{3}{383}\right)$:
>    - Xét số dư modulo 4: $3 \equiv 3 \pmod 4$ và $383 \equiv 3 \pmod 4$.
>    - Vì cả hai số đều đồng dư 3 modulo 4, theo Luật Tương hỗ Gauss:
>      $$ \left(\frac{3}{383}\right) \left(\frac{383}{3}\right) = (-1)^{\frac{3-1}{2} \frac{383-1}{2}} = (-1)^{1 \times 191} = -1 $$
>      $$ \implies \left(\frac{3}{383}\right) = -\left(\frac{383}{3}\right) $$
>    - Vì $383 = 3 \times 127 + 2 \equiv 2 \pmod 3$:
>      $$ \left(\frac{383}{3}\right) = \left(\frac{2}{3}\right) = -1 $$
>    - Do đó: $\left(\frac{3}{383}\right) = -(-1) = 1$.
> 3. Tính $\left(\frac{73}{383}\right)$:
>    - Vì $73$ là số nguyên tố có $73 \equiv 1 \pmod 4$, theo Luật Tương hỗ Gauss:
>      $$ \left(\frac{73}{383}\right) = \left(\frac{383}{73}\right) $$
>    - Chia dư: $383 = 5 \times 73 + 18 \equiv 18 \pmod{73}$:
>      $$ \left(\frac{383}{73}\right) = \left(\frac{18}{73}\right) = \left(\frac{2 \times 3^2}{73}\right) = \left(\frac{2}{73}\right) \left(\frac{3^2}{73}\right) = \left(\frac{2}{73}\right) \cdot 1 = \left(\frac{2}{73}\right) $$
>    - Dùng Bổ đề phụ thứ hai cho 2:
>      Xét $73 \pmod 8$: $73 = 9 \times 8 + 1 \equiv 1 \pmod 8$.
>      Do đó $\left(\frac{2}{73}\right) = 1$.
>    - Suy ra $\left(\frac{73}{383}\right) = 1$.
> 4. Kết hợp lại:
>    $$ \left(\frac{219}{383}\right) = \left(\frac{3}{383}\right) \left(\frac{73}{383}\right) = 1 \times 1 = 1 $$
> 
> **Kết luận**: $\left(\frac{219}{383}\right) = 1$. Phương trình $x^2 \equiv 219 \pmod{383}$ có nghiệm!

---

### Ví dụ 3: Giải Phương trình Pell $x^2 - 3 y^2 = 1$
> **Đề bài**: Tìm tất cả các nghiệm nguyên dương của phương trình Pell:
> $$ x^2 - 3y^2 = 1 $$
> 
> **Lời giải**:
> 1. Khai triển liên phân số của $\sqrt{3}$:
>    - $a_0 = \lfloor\sqrt{3}\rfloor = 1$, $x_1 = \frac{1}{\sqrt{3}-1} = \frac{\sqrt{3}+1}{2}$.
>    - $a_1 = \lfloor \frac{\sqrt{3}+1}{2} \rfloor = 1$, $x_2 = \frac{1}{\frac{\sqrt{3}+1}{2} - 1} = \frac{2}{\sqrt{3}-1} = \sqrt{3}+1$.
>    - $a_2 = \lfloor \sqrt{3}+1 \rfloor = 2$, chu kỳ lặp lại.
>    Do đó khai triển liên phân số của $\sqrt{3}$ là:
>    $$ \sqrt{3} = [1; \overline{1, 2}] $$
>    Độ dài chu kỳ là $k = 2$ (chẵn).
> 2. Tìm nghiệm cơ bản:
>    Nghiệm cơ bản ứng với giản phân thứ $k - 1 = 1$:
>    $$ \frac{p_1}{q_1} = a_0 + \frac{1}{a_1} = 1 + \frac{1}{1} = 2 = \frac{2}{1} $$
>    Thử lại: $x_1^2 - 3y_1^2 = 2^2 - 3(1^2) = 4 - 3 = 1$.
>    Vậy nghiệm cơ bản nhỏ nhất là:
>    $$ (x_1, y_1) = (2, 1) $$
> 3. Họ nghiệm tổng quát:
>    Tất cả các nghiệm nguyên dương $(x_n, y_n)$ thỏa mãn:
>    $$ x_n + y_n\sqrt{3} = (2 + \sqrt{3})^n \quad (n \ge 1) $$
> 4. Hệ thức truy hồi tìm các nghiệm tiếp theo:
>    $$ x_{n+1} + y_{n+1}\sqrt{3} = (x_n + y_n\sqrt{3})(2 + \sqrt{3}) = (2x_n + 3y_n) + (x_n + 2y_n)\sqrt{3} $$
>    Do đó:
>    $$ \begin{cases} x_{n+1} = 2x_n + 3y_n \\ y_{n+1} = x_n + 2y_n \end{cases} $$
>    - Với $n = 1$: $(x_1, y_1) = (2, 1)$.
>    - Với $n = 2$: $x_2 = 2(2) + 3(1) = 7$, $y_2 = 2 + 2(1) = 4 \implies 7^2 - 3(4^2) = 49 - 48 = 1$.
>    - Với $n = 3$: $x_3 = 2(7) + 3(4) = 26$, $y_3 = 7 + 2(4) = 15 \implies 26^2 - 3(15^2) = 676 - 675 = 1$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Lý thuyết Số**
> - ❌ **Áp dụng CRT khi các môđun không nguyên tố cùng nhau**: Công thức $x = \sum a_i M_i y_i$ chỉ đúng khi $\gcd(m_i, m_j) = 1$. Nếu không nguyên tố cùng nhau, phải kiểm tra điều kiện tương thích $a_i \equiv a_j \pmod{\gcd(m_i, m_j)}$ trước.
> - ❌ **Nhầm lẫn điều kiện tồn tại Căn nguyên thủy**: Ngộ nhận rằng mọi số nguyên dương $n$ đều có căn nguyên thủy. Căn nguyên thủy **chỉ tồn tại** với $n \in \{1, 2, 4, p^k, 2p^k\}$ ($p$ nguyên tố lẻ). Ví dụ: $n = 8, 12, 15$ **không bao giờ** có căn nguyên thủy!
> - ❌ **Quên kiểm tra tính nguyên tố khi dùng Luật Tương hỗ Gauss**: Ký hiệu Legendre $\left(\frac{p}{q}\right)$ chỉ xác định khi $p, q$ là số nguyên tố lẻ. Nếu tử hoặc mẫu là hợp số, bắt buộc phải phân tích ra thừa số nguyên tố hoặc chuyển sang ký hiệu Jacobi.
> - ❌ **Sai dấu trong Luật Tương hỗ Gauss**: Nhớ quy tắc: $\left(\frac{p}{q}\right) = -\left(\frac{q}{p}\right)$ khi và chỉ khi $p \equiv q \equiv 3 \pmod 4$. Trong tất cả các trường hợp khác, $\left(\frac{p}{q}\right) = \left(\frac{q}{p}\right)$.
> - ❌ **Áp dụng phương trình Pell khi $d$ là số chính phương**: Nếu $d = k^2$, phương trình $x^2 - k^2 y^2 = (x - ky)(x + ky) = 1$ chỉ có nghiệm tầm thường $(\pm 1, 0)$, hoàn toàn không có nghiệm vô hạn!

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $p$ là số nguyên tố có dạng $p = 4k + 3$.
> 1. Chứng minh rằng nếu $x^2 + y^2$ chia hết cho $p$ thì cả $x$ và $y$ đều chia hết cho $p$.
> 2. Từ đó suy ra phương trình $x^2 - p y^2 = -1$ vô nghiệm nguyên.
> 
> **Lời giải**:
> 1. **Chứng minh $p \mid (x^2 + y^2) \implies p \mid x$ và $p \mid y$**:
>    - Giả sử phản xạ ngược lại: $x$ không chia hết cho $p$ ($p \nmid x$).
>    - Vì $p$ là số nguyên tố và $p \nmid x$, phần tử $x$ khả nghịch modulo $p$, tồn tại số nguyên $x^{-1}$ sao cho $x \cdot x^{-1} \equiv 1 \pmod p$.
>    - Từ giả thiết:
>      $$ x^2 + y^2 \equiv 0 \pmod p \iff y^2 \equiv -x^2 \pmod p $$
>    - Nhân hai vế với $(x^{-1})^2$:
>      $$ (y x^{-1})^2 \equiv -1 \pmod p $$
>    - Đặt $z = y x^{-1} \pmod p$, ta có:
>      $$ z^2 \equiv -1 \pmod p $$
>      Điều này có nghĩa là $-1$ là một thặng dư bậc hai modulo $p$, tức là:
>      $$ \left(\frac{-1}{p}\right) = 1 $$
>    - Tuy nhiên, theo Bổ đề phụ thứ nhất của Ký hiệu Legendre:
>      $$ \left(\frac{-1}{p}\right) = (-1)^{\frac{p-1}{2}} = (-1)^{\frac{4k+3-1}{2}} = (-1)^{2k+1} = -1 $$
>    - Mâu thuẫn giữa $1 = -1$ chứng tỏ giả thiết phản chứng là sai.
>    - Do đó, ta bắt buộc phải có $p \mid x$.
>    - Khi $p \mid x$, ta suy ra $x^2 \equiv 0 \pmod p$, do đó $y^2 = (x^2 + y^2) - x^2 \equiv 0 \pmod p \implies p \mid y$.
>    - Khẳng định 1 được chứng minh trọn vẹn.
> 
> 2. **Chứng minh phương trình $x^2 - p y^2 = -1$ vô nghiệm nguyên**:
>    - Giả sử tồn tại cặp số nguyên $(x, y)$ thỏa mãn:
>      $$ x^2 - p y^2 = -1 \iff x^2 + 1 = p y^2 $$
>    - Lấy đồng dư modulo $p$ hai vế:
>      $$ x^2 + 1 \equiv 0 \pmod p \iff x^2 \equiv -1 \pmod p $$
>    - Theo chứng minh ở câu 1, vì $p = 4k + 3$, đồng dư thức $x^2 \equiv -1 \pmod p$ không thể có nghiệm vì:
>      $$ \left(\frac{-1}{p}\right) = -1 $$
>    - Mâu thuẫn này chứng tỏ phương trình không thể có bất kỳ nghiệm nguyên nào.
> 
> **Kết luận**: Phương trình $x^2 - p y^2 = -1$ vô nghiệm nguyên với mọi số nguyên tố $p \equiv 3 \pmod 4$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Number-Theory]]
- **Chuyên đề Lý thuyết Vành**: [[Pattern-DS-Ring-Theory]]
- **Chuyên đề Biểu diễn Nhóm**: [[Pattern-DS-Group-Representation]]
- **MOC Đại số**: [[02-MOC-Dai-So#4️⃣ NÂNG CAO & CHUYÊN SÂU (Vòng 2, 3 - Khó)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]
