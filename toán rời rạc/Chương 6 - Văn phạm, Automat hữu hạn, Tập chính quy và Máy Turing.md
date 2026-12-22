---
tags:
  - discrete-math
  - formal-languages
  - automata
  - regex
  - turing-machine
  - uet-mat1057
---

# Chương 6 — Văn phạm, Automat hữu hạn, Tập chính quy & Máy Turing

> [!abstract] Mục tiêu chương 6 (`UET.MAT1057` Tuần 12–15 — chiếm 25% cuối kỳ `CLO3`)
> - Hiểu định nghĩa **Văn phạm cấu trúc đoạn $G = (V, T, S, P)$**, dựng **Cây dẫn xuất**, viết dạng **Backus–Naur (BNF)** và phân loại theo **Phân cấp Chomsky (Loại 0, 1, 2, 3)**.
> - Phân tích và thiết kế **Máy hữu hạn trạng thái có đầu ra (Mealy / Moore)** và **Automat hữu hạn (DFA / NFA)** đoán nhận ngôn ngữ.
> - Thành thạo **Biểu thức chính quy (Regex)**, **Định lý Kleene** và chứng minh một tập **không chính quy** (như $\{0^n 1^n\}$).
> - Nắm cấu trúc và hoạt động của **Máy đẩy xuống (PDA)**, **Máy Turing $T = (S, I, f, s_0)$**, **Luận đề Church–Turing**, lớp $P/NP$ và **Bài toán Dừng (Halting Problem)**.

← Trước đó: [[Chương 5 - Đại số Boolean và Tối thiểu hóa hàm logic]] | Tiếp theo → [[Sổ tay ôn thi - Toán rời rạc]]

---

## 1. Văn phạm & Ngôn ngữ hình thức (Tuần 12)

```mermaid
flowchart BT
    T3["Loại 3: Ngôn ngữ Chính quy<br/>(Regular · DFA / NFA / Regex)"] --> T2["Loại 2: Phi ngữ cảnh<br/>(Context-Free · PDA)"]
    T2 --> T1["Loại 1: Nhạy ngữ cảnh<br/>(Context-Sensitive · LBA)"]
    T1 --> T0["Loại 0: Đệ quy đếm được<br/>(Recursively Enumerable · Máy Turing)"]
```

### 1.1. Văn phạm cấu trúc đoạn (Phrase-Structure Grammar)
Một văn phạm gồm bộ bốn $G = (V, T, S, P)$:
- $V$: tập từ vựng (gồm ký hiệu kết thúc $T$ và biến/không kết thúc $N = V \setminus T$).
- $T \subseteq V$: tập **ký hiệu kết thúc (Terminals)** (thường viết chữ thường `a, b, 0, 1`).
- $S \in N$: **ký hiệu bắt đầu (Start symbol)**.
- $P$: tập các **luật sinh (Productions)** dạng $\alpha \to \beta$ (với $\alpha$ chứa ít nhất 1 biến không kết thúc).
- **Ngôn ngữ sinh bởi $G$:** $L(G) = \{ w \in T^* \mid S \Rightarrow^* w \}$ (tập mọi xâu chỉ gồm ký hiệu kết thúc dẫn xuất được từ $S$).

### 1.2. Phân cấp Chomsky (Chomsky Hierarchy)
| Loại | Tên văn phạm & Ngôn ngữ | Ràng buộc luật sinh $\alpha \to \beta$ | Mô hình máy đoán nhận |
|---|---|---|---|
| **Loại 0** | Không hạn chế (Recursively Enumerable) | $\alpha \to \beta$ tự do ($\alpha$ có $\ge 1$ ký hiệu không kết thúc) | **Máy Turing (TM)** |
| **Loại 1** | Nhạy ngữ cảnh (Context-Sensitive) | $\vert\alpha\vert \le \vert\beta\vert$ (trừ $S \to \lambda$ nếu $S$ không ở vế phải) | **Automat giới hạn tuyến tính (LBA)** |
| **Loại 2** | **Phi ngữ cảnh (Context-Free — CFG)** | $\alpha = A \in N$ (vế trái chỉ là **1 biến đơn**) | **Máy đẩy xuống (PDA)** |
| **Loại 3** | **Chính quy (Regular)** | $A \to aB$ hoặc $A \to a$ (tuyến tính phải), hay $A \to Ba$ hoặc $A \to a$ ($A, B \in N, a \in T$ hoặc $S \to \lambda$) | **Automat hữu hạn (DFA / NFA)** |

*(Quan hệ bao hàm: $\text{Loại 3} \subsetneq \text{Loại 2} \subsetneq \text{Loại 1} \subsetneq \text{Loại 0}$. Ngôn ngữ điển hình: $\{0^n 1^n\}$ là Loại 2 nhưng không phải Loại 3; $\{0^n 1^n 2^n\}$ là Loại 1 nhưng không phải Loại 2!).*

### 1.3. Cây dẫn xuất & Dạng Backus–Naur (BNF)
- **Cây dẫn xuất (Derivation Tree / Parse Tree)** của văn phạm phi ngữ cảnh: gốc là $S$, mỗi nút trong là một ký hiệu không kết thúc, các con của nó là vế phải của luật sinh tương ứng, đọc các lá từ trái sang phải thu được xâu dẫn xuất.
- **Dạng Backus–Naur (BNF):** dùng để đặc tả cú pháp ngôn ngữ lập trình:
  - Ký hiệu không kết thúc đặt trong `<...>`, thay `->` bằng `::=`, ghép các lựa chọn cùng vế trái bằng `|`.
  - Ví dụ: `<digit> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9`, `<unsigned> ::= <digit> | <digit><unsigned>`.

---

## 2. Máy hữu hạn trạng thái & Automat hữu hạn (Tuần 13)

### 2.1. Máy hữu hạn trạng thái CÓ đầu ra (Finite-State Machines with Output)
- **Máy Mealy** $M = (S, I, O, f, g, s_0)$: đầu ra phụ thuộc vào **(trạng thái hiện tại, ký tự vào)** $\implies g: S \times I \to O$ (gắn nhãn `input / output` trên **cạnh chuyển**).
  - *Ví dụ chuẩn UET:* Máy trễ $1$ đơn vị thời gian (xuất `0` rồi lặp lại bít vào trước đó), Bộ cộng nối tiếp 2 số nhị phân (nhớ bit `carry` ở trạng thái!).
- **Máy Moore:** đầu ra chỉ phụ thuộc vào **trạng thái hiện tại** (ghi nhãn đầu ra ngay trong vòng tròn trạng thái).

### 2.2. Automat hữu hạn KHÔNG đầu ra — DFA & NFA
- **Automat hữu hạn tất định (DFA):** bộ năm $M = (S, I, f, s_0, F)$:
  - $S$: tập hữu hạn trạng thái; $I$: bảng chữ cái vào; $s_0 \in S$: trạng thái đầu; $F \subseteq S$: tập **trạng thái kết thúc (vẽ 2 vòng tròn)**.
  - Hàm chuyển $f: S \times I \to S$ (tại mỗi trạng thái, ứng với mỗi ký tự vào chỉ đi tới **đúng 1** trạng thái).
  - Xâu $x$ được **đoán nhận (chấp nhận)** bởi $M \iff f(s_0, x) \in F$.
- **Automat hữu hạn không tất định (NFA):** hàm chuyển $f: S \times I \to \mathcal{P}(S)$ (có thể rẽ nhiều nhánh hoặc chuyển rỗng $\lambda / \varepsilon$).
- **Định lý tương đương:** Mọi NFA đều có thể chuyển thành một **DFA tương đương** (nhờ **phương pháp tập con — Subset Construction**: mỗi trạng thái mới của DFA là một tập con thuộc $\mathcal{P}(S)$ của NFA!).

```mermaid
flowchart LR
    S0(("s0")) -->|0| S0
    S0 -->|1| S1(("s1"))
    S1 -->|0| S0
    S1 -->|1| S2((("s2: KẾT THÚC")))
    S2 -->|0, 1| S2
```
*(Ví dụ DFA nhận dạng tập các xâu nhị phân có chứa ít nhất hai ký tự `1` liên tiếp `11`: khi chưa gặp `1` ở `s0`, gặp `1` sang `s1`, gặp tiếp `1` vào trạng thái chấp nhận `s2` và giữ nguyên tại `s2`.)*

---

## 3. Tập chính quy, Biểu thức chính quy & Định lý Kleene (Tuần 14)

### 3.1. Phép toán trên xâu & Tập chính quy (Regular Sets)
- Cho hai tập xâu $A, B \subseteq V^*$:
  - **Tích (Nối — Concatenation):** $AB = \{ xy \mid x \in A, y \in B \}$.
  - **Bao đóng Kleene (Kleene Closure):** $A^* = \bigcup_{k=0}^\infty A^k$ (với $A^0 = \{\lambda\}$).
- **Biểu thức chính quy (Regular Expression — Regex)** trên bộ chữ $I$:
  - $\emptyset$, $\lambda$, và từng ký tự $x \in I$ là biểu thức chính quy.
  - Nếu $A, B$ là biểu thức chính quy thì $(AB)$, $(A \cup B)$ (hay $A + B$), và $A^*$ cũng là biểu thức chính quy.
  - *Ví dụ:* `(0 ∪ 1)* 11 (0 ∪ 1)*` mô tả mọi xâu bit chứa `11`; `0(0 ∪ 1)*` mô tả mọi xâu bit bắt đầu bằng `0`.

### 3.2. Định lý Kleene & Giới hạn của Máy hữu hạn
- **Định lý Kleene:** Một tập xâu được đoán nhận bởi **Automat hữu hạn (DFA/NFA)** $\iff$ nó là **Tập chính quy** (biểu diễn được bằng Regex) $\iff$ nó sinh được bởi **Văn phạm chính quy (Loại 3)**.
- **Tập KHÔNG chính quy kinh điển:** $L = \{0^n 1^n \mid n \ge 0\}$.
  - *Chứng minh bằng nguyên lý Pigeonhole:* Giả sử có DFA với $k$ trạng thái nhận $L$. Xét các xâu $0^1, 0^2, \dots, 0^{k+1}$: có $k+1$ xâu mà chỉ có $k$ trạng thái nên tồn tại $i \neq j$ sao cho khi đọc $0^i$ và $0^j$, máy dừng ở cùng một trạng thái $s$. Đọc tiếp $1^i$ thì cả $0^i 1^i \in L$ và $0^j 1^i \notin L$ đều đi đến cùng 1 trạng thái $\implies$ **Mâu thuẫn**!
- Để nhận dạng $\{0^n 1^n\}$, ta cần sức mạnh bộ nhớ ngăn xếp $\implies$ **Máy đẩy xuống (Pushdown Automaton — PDA)** (nhận dạng Văn phạm phi ngữ cảnh Loại 2).

### 3.3. Automat đẩy xuống (Pushdown Automaton — PDA)
Mở rộng NFA bằng cách gắn thêm một **ngăn xếp (Stack — LIFO)** có dung lượng vô hạn để nhớ số lần xuất hiện hoặc cấu trúc lồng nhau:
- **Định nghĩa hình thức (bộ 7 thành phần):** $M = (Q, \Sigma, \Gamma, \delta, q_0, Z_0, F)$ trong đó:
  - $Q$: tập hữu hạn trạng thái; $q_0 \in Q$: trạng thái khởi đầu; $F \subseteq Q$: tập trạng thái kết thúc.
  - $\Sigma$: bảng chữ cái đầu vào; $\Gamma$: bảng chữ cái ngăn xếp; $Z_0 \in \Gamma$: ký hiệu đáy ngăn xếp ban đầu.
  - $\delta: Q \times (\Sigma \cup \{\lambda\}) \times \Gamma \to \mathcal{P}_{\text{hữu hạn}}(Q \times \Gamma^*)$: hàm chuyển trạng thái. Bước chuyển $(p, \gamma) \in \delta(q, a, X)$ nghĩa là ở trạng thái $q$, đọc ký tự vào $a$ (hoặc $\lambda$-chuyển không đọc), lấy $X$ ở đỉnh stack ra (*pop*), chuyển sang $p$ và đẩy chuỗi $\gamma$ vào đỉnh stack (*push*; nếu $\gamma = \lambda$ thì chỉ pop).
- **Hai tiêu chí chấp nhận chuỗi $w$ (tương đương về sức mạnh ngôn ngữ):**
  1. **Theo trạng thái kết thúc ($N_F$):** sau khi đọc hết $w$, máy dừng ở $q \in F$ (stack bất kỳ).
  2. **Theo ngăn xếp rỗng ($N_\emptyset$):** sau khi đọc hết $w$, stack hoàn toàn rỗng (trạng thái bất kỳ).
- **Ví dụ nhanh — PDA nhận dạng $L = \{0^n 1^n \mid n \ge 0\}$:**
  1. Ở trạng thái $q_0$: mỗi khi đọc `0`, **push** `0` vào stack (giữ nguyên $q_0$).
  2. Gặp ký tự `1` đầu tiên (và đỉnh stack là `0`): **pop** `0` và chuyển sang trạng thái $q_1$.
  3. Ở trạng thái $q_1$: mỗi khi đọc `1` và đỉnh stack là `0`, **pop** `0`.
  4. Khi đọc hết chuỗi và đỉnh stack còn lại đúng $Z_0$: $\lambda$-chuyển sang trạng thái kết thúc $q_f \in F$ (chấp nhận).
- **Mối liên hệ Chomsky:** Lớp ngôn ngữ nhận dạng bởi **NPDA** (PDA không đơn định) trùng khớp hoàn toàn với lớp **Ngôn ngữ phi ngữ cảnh (CFL — Loại 2)**; lưu ý khác với FA, **DPDA yếu hơn hẳn NPDA** (ví dụ ngôn ngữ đối xứng $\{w w^R\}$ cần NPDA để đoán điểm giữa).

---

## 4. Máy Turing & Lý thuyết Khả tính (Tuần 15)

### 4.1. Cấu trúc Máy Turing $T = (S, I, f, s_0)$
Máy Turing có một **băng từ vô hạn hai chiều** chia thành các ô (ban đầu chứa input và các ô trống $B$) cùng một **đầu đọc/ghi** di chuyển Trái (`L`) hoặc Phải (`R`).
- $S$: tập hữu hạn trạng thái (có trạng thái đầu $s_0$).
- $I$: bộ chữ cái băng từ (chứa ký hiệu khoảng trắng $B$).
- Hàm chuyển $f: S \times I \to S \times I \times \{R, L\}$ mô tả bằng các **bộ năm $(s, x, s', y, d)$**:
  > *"Đang ở trạng thái $s$, đọc được ký hiệu $x$ tại đầu đọc $\implies$ chuyển sang trạng thái $s'$, ghi đè $y$ vào ô hiện tại, rồi dịch đầu đọc $1$ bước theo hướng $d \in \{R, L\}$."*
- **Dừng máy (Halt):** Khi cặp $(s, x)$ hiện tại **không có luật chuyển** nào được định nghĩa trong $f$, máy dừng. Nếu dừng ở trạng thái thuộc $F$ (như trạng thái kết thúc không đứng đầu bộ năm nào), xâu được **chấp nhận**.
- *Biểu diễn nhất phân (Unary):* Số nguyên không âm $n$ thường được mã hóa trên băng từ bằng xâu gồm **$n + 1$ chữ số `1`** (để số $0$ tương ứng với `1`).

### 4.2. Luận đề Church–Turing & Bài toán Dừng
- **Luận đề Church–Turing:** *"Mọi bài toán có thể giải được bằng một thuật toán hiệu quả đều tồn tại một Máy Turing giải được bài toán đó."* (Mọi mô hình máy tính hiện đại đều tương đương sức mạnh với Máy Turing đa băng!).
- **Bài toán quyết định (Decision Problem):** câu hỏi trả lời `Có / Không` (decidable nếu có Máy Turing **luôn dừng** cho đúng đáp án).
- **Bài toán Dừng (Halting Problem — Alan Turing, 1936):** *"Cho mô tả máy Turing $T$ và đầu vào $x$, hỏi $T$ có dừng trên $x$ hay không?"*
  - Kết quả nổi tiếng: **Không giải được (Undecidable)** — chứng minh bằng phản chứng (tự áp dụng máy giả định lên chính mã của nó gây mâu thuẫn).
- **Lớp $P$ vs $NP$:**
  - $P$: bài toán quyết định giải được bởi Máy Turing **tất định** trong thời gian đa thức.
  - $NP$: bài toán quyết định kiểm chứng được lời giải (hoặc giải bởi Máy Turing **không tất định**) trong thời gian đa thức. Câu hỏi **$P = NP$ hay $P \neq NP$** vẫn là bài toán mở lớn nhất của Tin học.

---

## Câu hỏi tự kiểm tra nhanh

1. Cho văn phạm $G = (\{S, A, a, b\}, \{a, b\}, S, \{S \to aA, A \to bS \mid \lambda\})$. Văn phạm thuộc loại nào theo phân cấp Chomsky và sinh ra ngôn ngữ nào?
2. Thiết kế một **DFA** trên bộ chữ $\{0, 1\}$ nhận dạng tập các xâu có **số lượng bit `1` là số chẵn**, sau đó viết **Biểu thức chính quy** tương ứng.
3. Mô tả ý nghĩa chuyển trạng thái của bộ năm $(s_1, 1, s_2, 0, L)$ trên băng từ của Máy Turing.
