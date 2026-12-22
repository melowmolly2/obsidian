---
tags:
  - discrete-math
  - logic
  - sets
  - functions
  - induction
---

# Chương 1 — Logic, Tập hợp, Hàm & Quy nạp toán học

> [!abstract] Mục tiêu chương 1
> - Thành thạo phép biến đổi tương đương logic mệnh đề, dịch câu tiếng Việt sang **Logic vị từ ($\forall, \exists$)** và phủ định lượng tử.
> - Nắm các **quy tắc suy diễn** và 4 phương pháp chứng minh (Trực tiếp, Phản đảo, Phản chứng, **Quy nạp toán học**).
> - Hiểu **Tập hợp**, **Hàm (Đơn ánh, Toàn ánh, Song ánh, Hàm ngược)** và **Lực lượng tập vô hạn** (đếm được vs không đếm được — Cantor).

← Quay lại [[MOC - Toán rời rạc]] | Tiếp theo → [[Chương 2 - Số học và Quan hệ (Relations)]]

---

## 1. Logic mệnh đề & Logic vị từ

### 1.1. Các phép toán & Tương đương logic cốt lõi
- **Kéo theo $p \Rightarrow q \equiv \neg p \lor q$:** chỉ **Sai** duy nhất khi $p$ Đúng và $q$ Sai.
  - Mệnh đề **Đảo**: $q \Rightarrow p$ *(không tương đương!)*.
  - Mệnh đề **Phản đảo (Contrapositive)**: $\neg q \Rightarrow \neg p$ *(LUÔN tương đương $p \Rightarrow q$!)*.
- **De Morgan:** $\neg(p \land q) \equiv \neg p \lor \neg q$ và $\neg(p \lor q) \equiv \neg p \land \neg q$.
- **Phủ định lượng tử:** $\neg \forall x \, P(x) \equiv \exists x \, \neg P(x)$ và $\neg \exists x \, P(x) \equiv \forall x \, \neg P(x)$.
- **Thứ tự lượng tử khác nhau làm đổi nghĩa!** $\forall x \, \exists y \, P(x, y)$ (*mỗi người $x$ có người bạn $y$ nào đó*) **khác hẳn** $\exists y \, \forall x \, P(x, y)$ (*có một người $y$ là bạn của tất cả mọi người $x$*).

### 1.2. Quy tắc suy diễn, Chứng minh chính tắc & Quy nạp toán học
- **Chứng minh chính tắc (Formal Proof) & Các luật suy diễn cốt lõi:**
  - *Modus Ponens (Khẳng định):* $(p \land (p \Rightarrow q)) \implies q$.
  - *Modus Tollens (Phủ định):* $(\neg q \land (p \Rightarrow q)) \implies \neg p$.
  - *Tam đoạn luận giả thiết (Hypothetical Syllogism):* $((p \Rightarrow q) \land (q \Rightarrow r)) \implies (p \Rightarrow r)$.
  - *Tam đoạn luận tuyển (Disjunctive Syllogism):* $((p \lor q) \land \neg p) \implies q$.
  - *Hợp giải (Resolution):* $((p \lor q) \land (\neg p \lor r)) \implies (q \lor r)$.
- **Các phương pháp chứng minh (không chính tắc):**
  - **Chứng minh trực tiếp:** giả sử $p$ đúng, suy diễn tuần tự ra $q$ đúng.
  - **Chứng minh gián tiếp (Phản đảo):** để chứng minh $p \Rightarrow q$, ta chứng minh $\neg q \Rightarrow \neg p$.
  - **Chứng minh phản chứng (Contradiction):** giả sử $p$ đúng và $\neg q$ đúng, suy ra điều vô lý $r \land \neg r$.
  - **Chứng minh rỗng (Vacuous proof):** chỉ ra $p$ luôn **Sai**, khi đó $p \Rightarrow q$ nghiễm nhiên **Đúng**.
  - **Chứng minh tầm thường (Trivial proof):** chỉ ra $q$ luôn **Đúng**, khi đó $p \Rightarrow q$ luôn **Đúng** bất chấp $p$.
  - **Chứng minh phân trường hợp (Proof by Cases / Exhaustion):** chia giả thiết thành tập hợp đầy đủ các trường hợp $p_1 \lor p_2 \lor \dots \lor p_n$ và chứng minh từng kéo theo $p_i \Rightarrow q$. *(Trường hợp đặc biệt: **Chứng minh vét cạn — Exhaustive proof** khi số trường hợp hữu hạn nhỏ, kiểm tra từng giá trị một).*
  - **Chứng minh tồn tại (Existence proof — $\exists x\, P(x)$):**
    - *Kiến thiết (Constructive):* chỉ ra tường minh một phần tử $a$ thỏa mãn $P(a)$.
    - *Phi kiến thiết (Non-constructive):* chứng minh có tồn tại $a$ mà không chỉ đích danh (ví dụ dùng phản chứng hoặc xét hai khả năng như bài toán $\sqrt{2}^{\sqrt{2}}$ hữu tỷ hay vô tỷ).
  - **Chứng minh duy nhất (Uniqueness proof — $\exists! x\, P(x)$):** gồm 2 bước: (1) *Tồn tại* ít nhất một $x$ thỏa $P(x)$, và (2) *Duy nhất*: giả sử $P(x) \land P(y)$ rồi suy ra $x = y$ (hoặc $y \ne x \Rightarrow \neg P(y)$).
  - **Chứng minh bằng Phản ví dụ (Counterexample):** để bác bỏ mệnh đề lượng từ phổ quát $\forall x\, P(x)$, chỉ cần tìm **đúng một** phần tử $c$ sao cho $P(c)$ sai.
- **Quy nạp yếu (Weak Induction):** chứng minh $P(n)$ đúng với mọi $n \ge n_0$:
  1. *Bước cơ sở:* kiểm tra $P(n_0)$ đúng.
  2. *Bước quy nạp:* giả sử $P(k)$ đúng (với $k \ge n_0$), chứng minh $P(k+1)$ đúng.
- **Quy nạp mạnh (Strong Induction):** giả sử $P(n_0) \land P(n_0+1) \land \dots \land P(k)$ cùng đúng để chứng minh $P(k+1)$ đúng (dùng cho bài toán chia nhỏ hoặc hệ thức truy hồi 2 bước như Fibonacci, định lý cơ bản số học, ghép tem thư).
- **Định nghĩa đệ quy (Recursive Definition) & Quy nạp cấu trúc:**
  - Định nghĩa gồm **Bước cơ sở** (chỉ rõ các phần tử ban đầu) và **Bước đệ quy** (quy tắc sinh phần tử mới từ phần tử đã có), áp dụng cho dãy số ($a_n$), tập hợp (xâu cân bằng ngoặc, cây nhị phân đầy đủ) và xâu ký tự (độ dài $l(\lambda)=0, l(wx)=l(w)+1$).
  - Chứng minh tính chất của đối tượng định nghĩa đệ quy dùng **Quy nạp cấu trúc (Structural Induction)**.

---

## 2. Tập hợp, Hàm ánh xạ & Lực lượng tập hợp

### 2.1. Tập hợp & Tập lũy thừa
- Tập lũy thừa $\mathcal{P}(A)$ là tập mọi tập con của $A$. Nếu $|A| = n$ thì **$|\mathcal{P}(A)| = 2^n$**.
- Tích Đề-các: $|A \times B| = |A| \cdot |B|$.

### 2.2. Hàm ánh xạ $f: A \to B$
| Tính chất | Định nghĩa toán học | Ý nghĩa đếm khi $A, B$ hữu hạn |
|---|---|---|
| **Đơn ánh (Injective / 1–1)** | $f(x_1) = f(x_2) \implies x_1 = x_2$ | $\vert A\vert \le \vert B\vert$ |
| **Toàn ánh (Surjective / Onto)** | $\forall b \in B, \; \exists a \in A : f(a) = b$ | $\vert A\vert \ge \vert B\vert$ |
| **Song ánh (Bijective)** | Vừa đơn ánh vừa toàn ánh $\implies$ tồn tại **hàm ngược $f^{-1}$** | $\vert A\vert = \vert B\vert$ |

- **Lực lượng tập vô hạn (Cardinality):**
  - Tập **đếm được (Countable):** hữu hạn hoặc có song ánh tới $\mathbb{N}$ ($\mathbb{Z}$, $\mathbb{Q}$, tập hợp hữu hạn các xâu bit đều đếm được!).
  - Tập **không đếm được (Uncountable):** $\mathbb{R}$, đoạn $(0, 1)$, $\mathcal{P}(\mathbb{N})$ (chứng minh bằng **Phương pháp đường chéo Cantor**).

---

## Câu hỏi tự kiểm tra nhanh

1. Viết phủ định của câu sau và dịch sang tiếng Việt tự nhiên: $\forall x \in \mathbb{R}, \; \exists y \in \mathbb{R}, \; (x + y = 0)$.
2. Dùng quy nạp toán học chứng minh: $\sum_{k=1}^n k^2 = \dfrac{n(n+1)(2n+1)}{6}$ với mọi $n \ge 1$.
3. Cho $A = \{1, 2, 3\}$ và $B = \{a, b\}$. Có tồn tại hàm đơn ánh từ $A \to B$ không? Có tồn tại hàm toàn ánh từ $A \to B$ không?
