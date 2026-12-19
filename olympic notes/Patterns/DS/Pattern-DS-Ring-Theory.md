---
title: "[Pattern] Lý thuyết Vành - PID, UFD, Iđêan Nguyên tố, Tối đại & Bản địa hóa"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/vanh
aliases:
  - "[Pattern] Lý thuyết vành"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Ring-Theory]]"
  - "[[Pattern-DS-Module-Theory]]"
  - "[[Pattern-DS-Galois-Theory]]"
priority: advanced
study_status: todo
---

# 📐 LÝ THUYẾT VÀNH (RING THEORY) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững cấu trúc vành giao hoán có đơn vị, các lớp vành cơ bản (Vành Euclid - ED, Vành Iđêan chính - PID, Vành phân tích nhân tử duy nhất - UFD), phân biệt Iđêan nguyên tố và Iđêan tối đại qua vành thương, Định lý Thặng dư Trung Hoa (CRT), vành Noether và Định lý Cơ sở Hilbert, phép bản địa hóa (Localization) và vành địa phương. Pattern **rất quan trọng trong đại số trừu tượng OLP** (DS 2026 Tuần 2-3, Kỷ yếu 2023, 2022, 2019, 2018).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Vành giao hoán có đơn vị (Commutative ring with unity), miền nguyên (Integral domain), phần tử khả nghịch (Unit), phần tử bất khả quy (Irreducible element), phần tử nguyên tố (Prime element), vành Euclid (Euclidean Domain - ED), vành Iđêan chính (Principal Ideal Domain - PID), vành Gauss / vành nhân tử hóa duy nhất (Unique Factorization Domain - UFD), vành Noether (Noetherian ring), điều kiện dây chuyền tăng (ACC), định lý cơ sở Hilbert, Iđêan nguyên tố (Prime ideal), Iđêan tối đại (Maximal ideal), Định lý Thặng dư Trung Hoa (Chinese Remainder Theorem - CRT), tập nhân tử đóng ($S$), bản địa hóa (Localization: $S^{-1}R$), vành địa phương (Local ring), trường phân thức (Field of fractions).
- **Dạng toán OLP thường gặp**:
  - Chứng minh một vành là miền Euclid, PID, hoặc UFD (xét chuẩn Norm $N(\alpha)$)
  - Phân loại toàn bộ các Iđêan nguyên tố và Iđêan tối đại của vành đa thức $\mathbb{Z}[x], K[x], K[x, y]$
  - Chứng minh một iđêan cụ thể không phải là iđêan chính (ví dụ $(2, x) \subset \mathbb{Z}[x]$, $(x, y) \subset K[x, y]$)
  - Phân tích vành thương qua Định lý Thặng dư Trung Hoa: $R/(I_1 \cap \dots \cap I_n) \cong \prod R/I_k$
  - Khảo sát phép bản địa hóa $S^{-1}R$ và tìm iđêan tối đại duy nhất của vành địa phương $R_\mathfrak{p}$
  - Chứng minh một miền nguyên không phải là UFD bằng cách chỉ ra hai phân tích bất khả quy khác nhau (ví dụ $\mathbb{Z}[\sqrt{-5}]$)

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Phân cấp các Lớp Vành Giao hoán có Đơn vị
Chuỗi chứa bao hàm nghiêm ngặt giữa các lớp miền nguyên:
$$ \text{Trường (Field)} \subsetneq \text{Vành Euclid (ED)} \subsetneq \text{Vành PID} \subsetneq \text{Vành UFD} \subsetneq \text{Miền nguyên (Domain)} $$

| Lớp vành | Định nghĩa toán học chuẩn xác | Ví dụ điển hình | Phản ví dụ không thuộc lớp hẹp hơn |
|----------|-------------------------------|-----------------|-----------------------------------|
| **Trường (Field)** | Mọi phần tử khác 0 đều khả nghịch ($R^\times = R \setminus \{0\}$) | $\mathbb{Q}, \mathbb{R}, \mathbb{C}, \mathbb{F}_p$ | Chỉ có 2 iđêan là $(0)$ và $R$ |
| **Vành Euclid (ED)** | Tồn tại hàm chuẩn Euclid $d: R \setminus \{0\} \to \mathbb{N}$ sao cho $\forall a, b \neq 0, \exists q, r: a = bq + r$ với $r = 0$ hoặc $d(r) < d(b)$ | $\mathbb{Z}$ (với $d(n)=\vert n\vert$), $K[x]$ (với $d(f)=\deg f$), $\mathbb{Z}[i]$ ($d(z)=\vert z\vert^2$) | $\mathbb{Z}\left[\frac{1 + \sqrt{-19}}{2}\right]$ là PID nhưng **không phải** ED |
| **Vành Iđêan chính (PID)** | Mọi iđêan $I \subset R$ đều sinh bởi một phần tử: $I = (a)$ | $\mathbb{Z}, K[x], \mathbb{Z}[i]$ | $\mathbb{Z}[x]$ và $K[x, y]$ là UFD nhưng **không phải** PID |
| **Vành UFD (Gauss)** | Mọi phần tử khác 0, không khả nghịch đều phân tích duy nhất thành tích các phần tử bất khả quy (sai khác thứ tự và nhân tử khả nghịch) | $\mathbb{Z}, K[x_1, \dots, x_n], \mathbb{Z}[x]$ | $\mathbb{Z}[\sqrt{-5}]$ là miền nguyên nhưng **không phải** UFD |
| **Miền nguyên (Domain)** | Giao hoán, $1 \neq 0$, không có ước của không: $ab = 0 \implies a = 0$ hoặc $b = 0$ | $\mathbb{Z}[\sqrt{-5}]$ | $\mathbb{Z}/6\mathbb{Z}, M_n(\mathbb{R})$ ($n \ge 2$) |

> [!important] **Mối liên hệ giữa Phần tử Nguyên tố và Phần tử Bất khả quy**
> - **Bất khả quy (Irreducible)**: $p = ab \implies a$ khả nghịch hoặc $b$ khả nghịch.
> - **Nguyên tố (Prime)**: $p \mid ab \implies p \mid a$ hoặc $p \mid b$.
> - Trong miền nguyên bất kỳ: **Nguyên tố $\implies$ Bất khả quy**. Chiều ngược lại nói chung KHÔNG đúng.
> - Trong vành **UFD (và do đó trong PID, ED)**: **Nguyên tố $\iff$ Bất khả quy**.

### 2.2. Iđêan Nguyên tố và Iđêan Tối đại
Cho $R$ là vành giao hoán có đơn vị, $I \subsetneq R$ là một iđêan chân phương.

> **Định nghĩa**:
> - $I$ là **Iđêan nguyên tố (Prime Ideal)** nếu:
>   $$ ab \in I \implies a \in I \text{ hoặc } b \in I $$
> - $I$ là **Iđêan tối đại (Maximal Ideal)** nếu không tồn tại iđêan chân phương nào chứa thực sự $I$:
>   $$ I \subset J \subset R \implies J = I \text{ hoặc } J = R $$

> [!theorem] **Đặc trưng hóa qua Vành Thương**
> 1. $I$ là **iđêan nguyên tố** khi và chỉ khi vành thương $R/I$ là một **miền nguyên**.
> 2. $I$ là **iđêan tối đại** khi và chỉ khi vành thương $R/I$ là một **trường**.
> 3. Hệ quả trực tiếp: **Mọi iđêan tối đại đều là iđêan nguyên tố** (vì trường luôn là miền nguyên). Chiều ngược lại chỉ đúng trong một số trường hợp đặc biệt.

**Đặc biệt trong Vành PID**:
Trong một vành Iđêan chính (PID) $R$:
- Iđêan $(0)$ luôn là iđêan nguyên tố.
- Với mọi phần tử $p \neq 0$: $(p)$ là **iđêan tối đại $\iff (p)$ là iđêan nguyên tố $\iff p$ là phần tử bất khả quy**.
- Mọi iđêan nguyên tố khác $(0)$ trong PID đều là iđêan tối đại!

### 2.3. Vành Noether và Định lý Cơ sở Hilbert
> **Định nghĩa**: Vành $R$ được gọi là **vành Noether** nếu thỏa mãn một trong các điều kiện tương đương sau:
> 1. **Điều kiện dây chuyền tăng (ACC - Ascending Chain Condition)**: Mọi chuỗi tăng các iđêan $I_1 \subset I_2 \subset I_3 \subset \dots$ đều dừng (tức tồn tại $N$ sao cho $I_n = I_N$ với mọi $n \ge N$).
> 2. **Tính sinh hữu hạn**: Mọi iđêan $I \subset R$ đều hữu hạn sinh (tức tồn tại hữu hạn phần tử $x_1, \dots, x_k \in R$ sao cho $I = (x_1, \dots, x_k)$).

> [!theorem] **Định lý Cơ sở Hilbert (Hilbert's Basis Theorem)**
> Nếu $R$ là vành Noether, thì vành đa thức $R[x]$ cũng là vành Noether.
> Bằng quy nạp: Nếu $R$ Noether thì vành đa thức nhiều biến $R[x_1, \dots, x_n]$ cũng là vành Noether.
> Hệ quả: Với trường $K$, các vành $K[x_1, \dots, x_n]$ và $\mathbb{Z}[x_1, \dots, x_n]$ luôn là vành Noether!

### 2.4. Định lý Thặng dư Trung Hoa (Chinese Remainder Theorem - CRT)
> **Định nghĩa**: Hai iđêan $I, J \subset R$ được gọi là **nguyên tố cùng nhau (coprime / comaximal)** nếu:
> $$ I + J = R \iff \exists x \in I, y \in J \text{ sao cho } x + y = 1 $$

> [!theorem] **Định lý Thặng dư Trung Hoa cho Vành**
> Cho $R$ là vành giao hoán có đơn vị, và $I_1, I_2, \dots, I_k$ là các iđêan đôi một nguyên tố cùng nhau ($I_i + I_j = R$ với mọi $i \neq j$). Khi đó:
> 1. Giao của các iđêan trùng với tích của chúng:
>    $$ I_1 \cap I_2 \cap \dots \cap I_k = I_1 I_2 \dots I_k $$
> 2. Tồn tại một đẳng cấu vành tự nhiên:
>    $$ R / (I_1 \cap \dots \cap I_k) \cong R/I_1 \times R/I_2 \times \dots \times R/I_k $$
>    Hệ phương trình đồng dư: Với mọi $a_1, \dots, a_k \in R$, luôn tồn tại nghiệm $x \in R$ thỏa mãn $x \equiv a_i \pmod{I_i}$ với mọi $i = 1, \dots, k$, và nghiệm là duy nhất sai khác một phần tử thuộc $I_1 \cap \dots \cap I_k$.

### 2.5. Phép Bản địa hóa (Localization) và Vành Địa phương
Cho $R$ là vành giao hoán có đơn vị. Tập con $S \subset R$ được gọi là **hệ nhân tử đóng (multiplicative set)** nếu $1 \in S$ và $\forall a, b \in S \implies ab \in S$. Giả sử $0 \notin S$.

> **Định nghĩa**: Vành phân thức $S^{-1}R$ gồm các lớp tương đương của các cặp $(a, s)$ với $a \in R, s \in S$ (ký hiệu là $\frac{a}{s}$), theo quan hệ tương đương:
> $$ \frac{a}{s} = \frac{b}{t} \iff \exists u \in S \text{ sao cho } u(at - bs) = 0 $$
> Nếu $R$ là miền nguyên, quan hệ rút gọn thành $at - bs = 0$.

**Hai phép bản địa hóa quan trọng nhất**:
1. **Trường phân thức (Field of fractions)**:
   Nếu $R$ là miền nguyên, chọn $S = R \setminus \{0\}$. Khi đó $S^{-1}R = \text{Frac}(R)$ là một trường (ví dụ $\text{Frac}(\mathbb{Z}) = \mathbb{Q}$, $\text{Frac}(K[x]) = K(x)$).
2. **Bản địa hóa tại một Iđêan nguyên tố $\mathfrak{p}$**:
   Vì $\mathfrak{p}$ là iđêan nguyên tố, tập bù $S = R \setminus \mathfrak{p}$ là một hệ nhân tử đóng.
   Vành bản địa hóa $R_\mathfrak{p} = S^{-1}R$ là một **vành địa phương (local ring)**, có duy nhất một iđêan tối đại là:
   $$ \mathfrak{m} = \mathfrak{p} R_\mathfrak{p} = \left\{ \frac{a}{s} : a \in \mathfrak{p}, s \notin \mathfrak{p} \right\} $$
   Trường thặng dư của vành địa phương: $k(\mathfrak{p}) = R_\mathfrak{p} / \mathfrak{m} \cong \text{Frac}(R/\mathfrak{p})$.

---

## 3. BẢNG PHÂN BIỆT CÁC VÀNH ĐA THỨC VÀ SỐ HỌC KINH ĐIỂN

| Vành $R$ | Là Miền nguyên? | Là UFD? | Là PID? | Là ED? | Là Noether? | Cấu trúc Iđêan Tối đại |
|----------|:---------------:|:-------:|:-------:|:------:|:-----------:|------------------------|
| $\mathbb{Z}$ | Có | Có | Có | Có | Có | Mọi $(p)$ với $p$ số nguyên tố |
| $K[x]$ ($K$ trường) | Có | Có | Có | Có | Có | Mọi $(p(x))$ với $p(x)$ bất khả quy trên $K$ |
| $\mathbb{Z}[i]$ (Số nguyên Gauss) | Có | Có | Có | Có ($N(z)=\|z\|^2$) | Có | Các số nguyên Gauss bất khả quy $(\pi)$ |
| $\mathbb{Z}[x]$ | Có | Có (Gauss lemma) | **KHÔNG** ($(2, x)$ không chính) | **KHÔNG** | Có (Hilbert) | Mọi $(p, f(x))$ với $f$ bất khả quy trong $\mathbb{F}_p[x]$ |
| $K[x, y]$ ($K$ trường) | Có | Có | **KHÔNG** ($(x, y)$ không chính) | **KHÔNG** | Có (Hilbert) | Điểm hình học đại số $(x - a, y - b)$ (nếu $K$ đóng đại số) |
| $\mathbb{Z}[\sqrt{-5}]$ | Có | **KHÔNG** ($6 = 2 \cdot 3 = (1+\sqrt{-5})(1-\sqrt{-5})$) | **KHÔNG** | **KHÔNG** | Có | $(2, 1+\sqrt{-5}), (3, 1+\sqrt{-5}), \dots$ |
| $\mathbb{Z}/n\mathbb{Z}$ ($n$ hợp số) | **KHÔNG** | **KHÔNG** | **PID** (mọi iđêan chính nhưng không là miền) | **KHÔNG** | Có | $(p)$ với $p \mid n$ nguyên tố |

---

## 4. THUẬT TOÁN GIẢI CÁC BÀI TOÁN ĐẠI SỐ VÀNH

```mermaid
graph TD
    A["Cho vành R và Iđêan I"] --> B{"Yêu cầu kiểm tra gì?"}
    B -- "Tính chất của I" --> C["Xét vành thương R/I"]
    C --> D{"R/I là trường?"}
    D -- "Đúng" --> E["I là Iđêan Tối đại"]
    D -- "Sai" --> F{"R/I là Miền nguyên?"}
    F -- "Đúng" --> G["I là Iđêan Nguyên tố nhưng không tối đại"]
    F -- "Sai" --> H["I không phải Iđêan nguyên tố"]
    B -- "Chứng minh PID" --> I["Tìm hàm chuẩn Euclid d(a) hoặc chứng minh mọi I = (a)"]
    B -- "Chứng minh không phải UFD" --> J["Tìm phần tử có 2 phân tích bất khả quy khác nhau"]
```

---

## 5. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Chứng minh $\mathbb{Z}[\sqrt{-5}]$ không phải là Vành UFD
> **Đề bài**: Cho vành $\mathbb{Z}[\sqrt{-5}] = \{a + b\sqrt{-5} : a, b \in \mathbb{Z}\}$. Chứng minh vành này không phải là vành phân tích nhân tử duy nhất (UFD).
> 
> **Lời giải**:
> 1. Định nghĩa ánh xạ chuẩn (Norm):
>    $$ N(a + b\sqrt{-5}) = (a + b\sqrt{-5})(a - b\sqrt{-5}) = a^2 + 5b^2 \in \mathbb{N} $$
>    Tính chất nhân tính: $N(\alpha \beta) = N(\alpha) N(\beta)$ với mọi $\alpha, \beta \in \mathbb{Z}[\sqrt{-5}]$.
>    Phần tử $\alpha$ là khả nghịch $\iff N(\alpha) = 1 \iff a^2 + 5b^2 = 1 \iff a = \pm 1, b = 0 \iff \alpha = \pm 1$.
> 
> 2. Xét phần tử $6 \in \mathbb{Z}[\sqrt{-5}]$. Ta có hai cách phân tích:
>    $$ 6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5}) $$
> 
> 3. Kiểm tra tính bất khả quy của từng thừa số:
>    - **Xét phần tử 2**: $N(2) = 2^2 = 4$.
>      Nếu $2 = \alpha \beta$, lấy chuẩn: $N(\alpha) N(\beta) = 4$.
>      Để $\alpha, \beta$ không khả nghịch, ta phải có $N(\alpha) = 2$.
>      Phương trình $a^2 + 5b^2 = 2$ không có nghiệm nguyên $(a, b) \in \mathbb{Z}^2$.
>      Do đó, 2 không thể phân tích thành tích hai phần tử không khả nghịch. Vậy **2 là phần tử bất khả quy**.
>    - **Xét phần tử 3**: $N(3) = 9$.
>      Nếu $3 = \alpha \beta$ không tầm thường, ta phải có $N(\alpha) = 3$.
>      Phương trình $a^2 + 5b^2 = 3$ vô nghiệm nguyên. Vậy **3 là phần tử bất khả quy**.
>    - **Xét $1 \pm \sqrt{-5}$**: $N(1 \pm \sqrt{-5}) = 1^2 + 5(1)^2 = 6$.
>      Nếu $1 + \sqrt{-5} = \alpha \beta$, ta cần $N(\alpha) = 2$ hoặc $3$.
>      Như đã chứng minh ở trên, không tồn tại phần tử nào có chuẩn bằng 2 hoặc 3.
>      Vậy **$1 + \sqrt{-5}$ và $1 - \sqrt{-5}$ là các phần tử bất khả quy**.
> 
> 4. So sánh hai phân tích:
>    2 không liên hợp với $1 + \sqrt{-5}$ hay $1 - \sqrt{-5}$ vì chuẩn khác nhau ($4 \neq 6$).
>    Vậy số 6 có hai phân tích hoàn toàn khác nhau thành các phần tử bất khả quy.
> 
> **Kết luận**: $\mathbb{Z}[\sqrt{-5}]$ không phải là vành UFD.

### Ví dụ 2: Chứng minh Iđêan $(2, x)$ trong $\mathbb{Z}[x]$ không phải là Iđêan chính
> **Đề bài**: Trong vành đa thức $\mathbb{Z}[x]$, xét iđêan $I = (2, x) = \{2f(x) + x g(x) : f, g \in \mathbb{Z}[x]\}$.
> 1. Chứng minh $I$ không phải là iđêan chính (suy ra $\mathbb{Z}[x]$ không là PID).
> 2. Chứng minh $I$ là một iđêan tối đại.
> 
> **Lời giải**:
> 1. **Chứng minh $I$ không chính**:
>    Giả sử phản chứng $I$ là iđêan chính, tức là tồn tại đa thức $d(x) \in \mathbb{Z}[x]$ sao cho $I = (d(x))$.
>    - Vì $2 \in I$, ta có $d(x) \mid 2$ trong $\mathbb{Z}[x]$. Vì 2 là hằng số, $d(x)$ phải là đa thức hằng, và $d(x) \in \{\pm 1, \pm 2\}$.
>    - **Trường hợp 1**: Nếu $d(x) = \pm 1$, thì $I = (1) = \mathbb{Z}[x]$.
>      Tuy nhiên, mọi phần tử của $I$ đều có dạng $2f(x) + x g(x)$, có hệ số tự do là $2f(0) + 0 = 2f(0)$, luôn là một số nguyên chẵn.
>      Vì $1$ có hệ số tự do là 1 (số lẻ), nên $1 \notin I$. Mâu thuẫn!
>    - **Trường hợp 2**: Nếu $d(x) = \pm 2$, thì $I = (2)$.
>      Khi đó $x \in I = (2) \implies x = 2 h(x)$ với $h(x) \in \mathbb{Z}[x]$.
>      So sánh hệ số của bậc 1: $1 = 2 \cdot h_1$, vô nghiệm nguyên. Mâu thuẫn!
>    Vậy không tồn tại đa thức $d(x)$ nào sinh ra $I$. $I$ không phải là iđêan chính.
> 
> 2. **Chứng minh $I$ tối đại**:
>    Xét đồng cấu vành tính giá trị kết hợp phép lấy số dư mod 2:
>    $$ \phi: \mathbb{Z}[x] \to \mathbb{Z}/2\mathbb{Z} = \mathbb{F}_2, \qquad \phi(f(x)) = f(0) \pmod 2 $$
>    - $\phi$ rõ ràng là một toàn ánh vành.
>    - Tìm hạt nhân $\ker(\phi)$:
>      $f(x) \in \ker(\phi) \iff f(0) \equiv 0 \pmod 2 \iff f(0) = 2k$ với $k \in \mathbb{Z}$.
>      Khai triển $f(x) = a_0 + x g(x) = 2k + x g(x) \in (2, x)$.
>      Ngược lại, mọi phần tử của $(2, x)$ đều có $f(0)$ chẵn nên thuộc $\ker(\phi)$.
>      Do đó $\ker(\phi) = (2, x) = I$.
>    - Theo Định lý Đồng cấu Vành thứ nhất:
>      $$ \mathbb{Z}[x] / I = \mathbb{Z}[x] / \ker(\phi) \cong \mathbb{F}_2 $$
>    - Vì $\mathbb{F}_2$ là một trường (chỉ có 2 phần tử $\{0, 1\}$), theo định lý đặc trưng, $I$ là một **iđêan tối đại**.

---

## 6. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Lý thuyết Vành**
> - ❌ **Đánh đồng Iđêan nguyên tố với Iđêan tối đại**: Khẳng định $P$ nguyên tố suy ra $P$ tối đại là SAI. Ví dụ $(0)$ trong $\mathbb{Z}$ là nguyên tố nhưng không tối đại; $(x)$ trong $\mathbb{Z}[x]$ là nguyên tố nhưng không tối đại (vì $(x) \subsetneq (2, x) \subsetneq \mathbb{Z}[x]$).
> - ❌ **Nhầm lẫn giữa UFD và PID**: Vành $\mathbb{Z}[x]$ và $K[x, y]$ là UFD nhưng KHÔNG phải là PID!
> - ❌ **Quên điều kiện nguyên tố cùng nhau trong CRT**: Áp dụng $R/(I \cap J) \cong R/I \times R/J$ mà quên kiểm tra $I + J = R$. Ví dụ trong $\mathbb{Z}$, $I = (2), J = (4)$ thì $I + J = (2) \neq \mathbb{Z}$, nên $\mathbb{Z}/(2 \cap 4) = \mathbb{Z}/4 \not\cong \mathbb{Z}/2 \times \mathbb{Z}/4$!
> - ❌ **Phép bản địa hóa khi $0 \in S$**: Nếu $0 \in S$, vành bản địa hóa $S^{-1}R$ trở thành vành tầm thường $\{0\}$, phép toán mất ý nghĩa!
> - ❌ **Bất khả quy suy ra nguyên tố trong miền nguyên tùy ý**: Chỉ đúng khi vành là UFD. Trong $\mathbb{Z}[\sqrt{-5}]$, phần tử $2$ là bất khả quy nhưng KHÔNG nguyên tố, vì $2 \mid (1+\sqrt{-5})(1-\sqrt{-5}) = 6$ nhưng $2 \nmid (1+\sqrt{-5})$ và $2 \nmid (1-\sqrt{-5})$!

---

## 7. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $R$ là một vành giao hoán có đơn vị, và giả sử mọi iđêan của $R$ đều là iđêan nguyên tố. Chứng minh $R$ là một trường.
> 
> **Lời giải**:
> 1. Xét iđêan không $(0)$ của $R$. Vì theo giả thiết $(0)$ là iđêan nguyên tố, nên vành thương $R/(0) \cong R$ là một miền nguyên.
> 2. Giả sử tồn tại phần tử $x \in R$ sao cho $x \neq 0$ và $x$ không khả nghịch.
> 3. Xét iđêan chính sinh bởi bình phương của $x$: $I = (x^2)$.
> 4. Theo giả thiết, $I = (x^2)$ là một iđêan nguyên tố của $R$.
> 5. Ta có tích $x \cdot x = x^2 \in (x^2)$.
>    Vì $(x^2)$ là iđêan nguyên tố, theo định nghĩa iđêan nguyên tố, ta suy ra:
>    $$ x \in (x^2) $$
> 6. Do $x \in (x^2)$, tồn tại phần tử $y \in R$ sao cho:
>    $$ x = x^2 y \iff x(1 - xy) = 0 $$
> 7. Vì $R$ là miền nguyên và $x \neq 0$, ta có thể giản ước $x$ ở hai vế:
>    $$ 1 - xy = 0 \iff xy = 1 $$
> 8. Đẳng thức $xy = 1$ chứng minh rằng $x$ là một phần tử khả nghịch trong $R$, với nghịch đảo là $x^{-1} = y$.
>    Điều này mâu thuẫn với giả thiết ban đầu rằng $x$ không khả nghịch.
> 9. Do đó, mọi phần tử khác 0 của $R$ đều khả nghịch.
>    **Kết luận**: $R$ là một trường.

---

## 8. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Ring-Theory]]
- **Chuyên đề Module**: [[Pattern-DS-Module-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (6 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]