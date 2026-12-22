---
tags:
  - discrete-math
  - number-theory
  - relations
  - poset
---

# Chương 2 — Số học Modulo & Quan hệ (Relations)

> [!abstract] Mục tiêu chương 2
> - Thành thạo phép chia nguyên, **Thuật toán Euclid** & **Euclid mở rộng** tìm $ax + by = \gcd(a, b)$ và **Nghịch đảo modulo**.
> - Giải hệ phương trình đồng dư bằng **Định lý Phần dư Trung Hoa (CRT)** và vận dụng **Định lý Fermat nhỏ / Euler**.
> - Kiểm tra 4 tính chất **Quan hệ hai ngôi** (*Phản xạ, Đối xứng, Phản đối xứng, Bắc cầu*), bao đóng quan hệ.
> - Phân biệt **Quan hệ tương đương** (lớp tương đương) và **Quan hệ thứ tự bộ phận (Poset, Biểu đồ Hasse)**.

← Trước đó: [[Chương 1 - Logic, Tập hợp, Hàm và Quy nạp toán học]] | Tiếp theo → [[Chương 3 - Tổ hợp đếm, Nguyên lý Dirichlet và Hàm sinh]]

---

## 1. Số học & Đồng dư thức (Modular Arithmetic)

### 1.1. Ước chung lớn nhất & Euclid mở rộng
- $\gcd(a, b) = \gcd(b, a \bmod b)$; $\;\text{lcm}(a, b) = \dfrac{|a b|}{\gcd(a, b)}$.
- **Định lý Bézout:** Tồn tại $s, t \in \mathbb{Z}$ sao cho $s a + t b = \gcd(a, b)$ (tìm bằng **Euclid mở rộng** đi ngược từ các phép chia có dư).
- **Nghịch đảo modulo ($a^{-1} \bmod m$):** tồn tại khi và chỉ khi **$\gcd(a, m) = 1$**. Nếu $sa + tm = 1 \implies s \bmod m$ chính là $a^{-1} \bmod m$!

### 1.2. Các định lý số học, Độ phức tạp & Mật mã RSA (`UET.MAT1057`)
1. **Định lý Fermat nhỏ & Euler:** Nếu $p$ nguyên tố và $p \nmid a$, thì:
   $$a^{p - 1} \equiv 1 \pmod p \qquad (\text{tổng quát: } a^p \equiv a \pmod p)$$
   *(Mở rộng Euler: nếu $\gcd(a, m) = 1$ thì $a^{\varphi(m)} \equiv 1 \pmod m$).*
2. **Định lý Wilson (Điều kiện cần và đủ cho số nguyên tố):** Số nguyên $p > 1$ là số nguyên tố khi và chỉ khi:
   $$(p - 1)! \equiv -1 \pmod p$$
   *(Hệ quả thực dụng: rút gọn nhanh $(p - 2)! \equiv 1 \pmod p$ và $(p - 3)! \equiv \frac{p - 1}{2} \pmod p$ với $p$ nguyên tố lẻ).*
3. **Phương trình đồng dư tuyến tính & Định lý Phần dư Trung Hoa (CRT):**
   - Phương trình $ax \equiv b \pmod m$ có nghiệm khi và chỉ khi $d = \gcd(a, m) \mid b$ (lúc đó có đúng $d$ nghiệm phân biệt theo modulo $m$).
   - **CRT:** Cho hệ đồng dư $x \equiv a_i \pmod{m_i}$ ($i = 1, \dots, k$) với các $m_i$ **đôi một nguyên tố cùng nhau**. Đặt $M = m_1 m_2 \dots m_k$ và $M_i = M / m_i$. Nghiệm duy nhất theo modulo $M$ là:
     $$x \equiv \sum_{i=1}^k a_i M_i y_i \pmod M \qquad \text{với } y_i = M_i^{-1} \bmod m_i$$
4. **Căn nguyên thủy & Lô-ga-rít rời rạc:**
   - Số $r$ là **căn nguyên thủy** modulo $p$ ($p$ nguyên tố) nếu mọi phần tử khác $0$ trong $\mathbb{Z}_p$ đều viết được dưới dạng lũy thừa $r^k \bmod p$.
   - **Lô-ga-rít rời rạc:** cho $r^e \equiv a \pmod p$, tìm $e = \log_r a \pmod p$ rất khó tính trong thời gian đa thức $\implies$ cơ sở an toàn cho **Giao thức trao đổi khóa Diffie–Hellman** (Alice gửi $g^a \bmod p$, Bob gửi $g^b \bmod p$, khóa chung là $g^{ab} \bmod p$).
5. **Hệ mật mã khóa công khai RSA:**
   - *Sinh khóa:* Chọn 2 số nguyên tố lớn $p, q$; đặt $n = pq$, $\varphi(n) = (p-1)(q-1)$; chọn $e$ sao cho $\gcd(e, \varphi(n)) = 1$; tính khóa bí mật $d = e^{-1} \bmod \varphi(n)$. **Khóa công khai:** $(n, e)$; **Khóa bí mật:** $(n, d)$.
   - *Mã hóa thông điệp $M \in [0, n-1]$:* $C = M^e \bmod n$.
   - *Giải mã:* $M = C^d \bmod n$ (nhờ $M^{ed} \equiv M \pmod n$; tính nhanh bằng **lũy thừa nhị phân modulo**).
6. **Ứng dụng đồng dư & Độ tăng hàm ($O, \Omega, \Theta$):**
   - *Hàm băm:* $h(k) = k \bmod m$; *Bộ sinh số giả ngẫu nhiên đồng dư tuyến tính:* $x_{n+1} = (a x_n + c) \bmod m$.
   - *Ký hiệu tiệm cận:* $O(g)$ (chặn trên), $\Omega(g)$ (chặn dưới), $\Theta(g)$ (chặt hai phía: $O \cap \Omega$); phân biệt lớp bài toán giải được trong thời gian đa thức (**P**) và kiểm chứng được trong thời gian đa thức (**NP**).

---

## 2. Quan hệ Hai ngôi (Binary Relations)

Một quan hệ $R$ trên tập $A$ là một tập con $R \subseteq A \times A$ (biểu diễn được bằng tập cặp, ma trận 0–1 $M_R$, hoặc đồ thị có hướng).

### 2.1. Bốn tính chất cốt lõi của quan hệ $R$ trên tập $A$
| Tính chất | Điều kiện định nghĩa | Dấu hiệu trên Ma trận $M_R$ |
|---|---|---|
| **Phản xạ (Reflexive)** | $\forall a \in A, \; (a, a) \in R$ | Đường chéo chính toàn số **`1`** |
| **Đối xứng (Symmetric)** | $(a, b) \in R \implies (b, a) \in R$ | Ma trận đối xứng: $M_R = M_R^T$ |
| **Phản đối xứng (Antisymmetric)** | $(a, b) \in R \land (b, a) \in R \implies a = b$ | Với $i \neq j$, nếu $m_{ij} = 1$ thì $m_{ji} = 0$ *(chú ý: vẫn được phép có vòng khuyên trên đường chéo!)* |
| **Bắc cầu (Transitive)** | $(a, b) \in R \land (b, c) \in R \implies (a, c) \in R$ | $(M_R \odot M_R) \le M_R$ (mọi ô $1$ trong $M_R^{[2]}$ đều có $1$ ở $M_R$) |

*(Lưu ý: "Đối xứng" và "Phản đối xứng" **KHÔNG** đối lập nhau — quan hệ rỗng hoặc quan hệ bằng $\texttt{=}$ vừa đối xứng vừa phản đối xứng!)*.

- **Bao đóng quan hệ:**
  - Bao đóng phản xạ: $R \cup \Delta$ (thêm tất cả $(a, a)$).
  - Bao đóng đối xứng: $R \cup R^{-1}$.
  - **Bao đóng bắc cầu ($R^+$):** tìm bằng **Thuật toán Warshall** ($O(n^3)$).

### 2.2. Quan hệ Tương đương vs Quan hệ Thứ tự (Poset)
1. **Quan hệ Tương đương (Equivalence Relation):** thỏa **Phản xạ + Đối xứng + Bắc cầu** (vd: đồng dư $\equiv \pmod m$).
   - **Lớp tương đương $[a]_R = \{b \in A \mid (a, b) \in R\}$:** tạo thành một **phân hoạch (partition)** chia tập $A$ thành các khối rời nhau phủ kín $A$.
2. **Quan hệ Thứ tự bộ phận (Partial Order — Poset $(A, \preceq)$):** thỏa **Phản xạ + Phản đối xứng + Bắc cầu** (vd: quan hệ $\le$, quan hệ chia hết $|$ trên $\mathbb{Z}^+$, quan hệ $\subseteq$).
   - **Biểu đồ Hasse:** vẽ sơ đồ bỏ toàn bộ vòng khuyên phản xạ, bỏ cạnh bắc cầu thừa, và hướng cạnh đi từ dưới lên trên.
   - **Phần tử tối đại / tối tiểu (Maximal / Minimal):** không có phần tử nào đứng hẳn trên (hoặc dưới) nó; có thể có nhiều.
   - **Phần tử lớn nhất / nhỏ nhất (Greatest / Least):** so sánh được và vượt trội hơn *tất cả* phần tử khác (nếu có thì duy nhất!).
   - **Dàn (Lattice):** Poset mà mọi cặp $\{a, b\}$ đều có cả **Cận trên nhỏ nhất ($\text{lub} / \sup$)** và **Cận dưới lớn nhất ($\text{glb} / \inf$)**.

---

## Câu hỏi tự kiểm tra nhanh

1. Dùng Thuật toán Euclid mở rộng tìm nghịch đảo modulo của $17 \bmod 43$.
2. Giải hệ đồng dư: $x \equiv 2 \pmod 3$, $\;x \equiv 3 \pmod 5$, $\;x \equiv 2 \pmod 7$.
3. Xét quan hệ $R = \{(1,1), (2,2), (3,3), (1,2), (2,1)\}$ trên $A = \{1, 2, 3\}$. $R$ là quan hệ tương đương hay thứ tự? Tìm các lớp tương đương của nó.
