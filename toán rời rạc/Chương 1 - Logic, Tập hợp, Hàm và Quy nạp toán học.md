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

### 1.2. Các phương pháp chứng minh & Quy nạp toán học
- **Chứng minh Phản đảo:** muốn chứng minh $p \Rightarrow q$, ta chứng minh $\neg q \Rightarrow \neg p$.
- **Chứng minh Phản chứng (Contradiction):** giả sử $p$ đúng và $\neg q$ đúng, suy ra điều vô lý $r \land \neg r$.
- **Quy nạp yếu (Weak Induction):** chứng minh $P(n)$ đúng với mọi $n \ge n_0$:
  1. *Bước cơ sở:* kiểm tra $P(n_0)$ đúng.
  2. *Bước quy nạp:* giả sử $P(k)$ đúng (với $k \ge n_0$), chứng minh $P(k+1)$ đúng.
- **Quy nạp mạnh (Strong Induction):** giả sử $P(n_0) \land P(n_0+1) \land \dots \land P(k)$ cùng đúng để chứng minh $P(k+1)$ đúng (dùng cho bài toán chia nhỏ hoặc hệ thức truy hồi 2 bước như Fibonacci, chia kẹo/tem thư).

---

## 2. Tập hợp, Hàm ánh xạ & Lực lượng tập hợp

### 2.1. Tập hợp & Tập lũy thừa
- Tập lũy thừa $\mathcal{P}(A)$ là tập mọi tập con của $A$. Nếu $|A| = n$ thì **$|\mathcal{P}(A)| = 2^n$**.
- Tích Đề-các: $|A \times B| = |A| \cdot |B|$.

### 2.2. Hàm ánh xạ $f: A \to B$
| Tính chất | Định nghĩa toán học | Ý nghĩa đếm khi $A, B$ hữu hạn |
|---|---|---|
| **Đơn ánh (Injective / 1–1)** | $f(x_1) = f(x_2) \implies x_1 = x_2$ | $|A| \le |B|$ |
| **Toàn ánh (Surjective / Onto)** | $\forall b \in B, \; \exists a \in A : f(a) = b$ | $|A| \ge |B|$ |
| **Song ánh (Bijective)** | Vừa đơn ánh vừa toàn ánh $\implies$ tồn tại **hàm ngược $f^{-1}$** | $|A| = |B|$ |

- **Lực lượng tập vô hạn (Cardinality):**
  - Tập **đếm được (Countable):** hữu hạn hoặc có song ánh tới $\mathbb{N}$ ($\mathbb{Z}$, $\mathbb{Q}$, tập hợp hữu hạn các xâu bit đều đếm được!).
  - Tập **không đếm được (Uncountable):** $\mathbb{R}$, đoạn $(0, 1)$, $\mathcal{P}(\mathbb{N})$ (chứng minh bằng **Phương pháp đường chéo Cantor**).

---

## Câu hỏi tự kiểm tra nhanh

1. Viết phủ định của câu sau và dịch sang tiếng Việt tự nhiên: $\forall x \in \mathbb{R}, \; \exists y \in \mathbb{R}, \; (x + y = 0)$.
2. Dùng quy nạp toán học chứng minh: $\sum_{k=1}^n k^2 = \dfrac{n(n+1)(2n+1)}{6}$ với mọi $n \ge 1$.
3. Cho $A = \{1, 2, 3\}$ và $B = \{a, b\}$. Có tồn tại hàm đơn ánh từ $A \to B$ không? Có tồn tại hàm toàn ánh từ $A \to B$ không?
