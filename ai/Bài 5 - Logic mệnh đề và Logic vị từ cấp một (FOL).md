---
tags:
  - AI
  - Propositional-Logic
  - First-Order-Logic
  - Resolution
  - Unification
  - VNU-UET
---

# Bài 5 — Logic mệnh đề & Logic vị từ cấp một (FOL)

> [!abstract] Mục tiêu bài học
> - Hiểu khung tác nhân dựa trên tri thức (*Knowledge-Based Agent*): **KB**, **Entailment ($\models$)**, **Inference ($\vdash$)**, **Soundness** và **Completeness**.
> - Thành thạo **Logic mệnh đề**: ngữ nghĩa, dạng chuẩn hội **CNF**, **Luật phân giải (Resolution)**, chứng minh bác bỏ, **DPLL** và **WalkSAT**.
> - Thành thạo **Logic vị từ cấp một (FOL)**: cú pháp (hằng, hàm, vị từ, lượng tử $\forall, \exists$), chuẩn hóa **Skolem hóa + CNF**.
> - Chạy tay chính xác **Thuật toán hợp nhất `Unify` (MGU)** kèm *occur check* và chứng minh bằng **Phân giải FOL** cùng các chiến lược nâng cao.

← Trước đó: [[Bài 4 - Bài toán thỏa mãn ràng buộc (CSP) và Tìm kiếm đối kháng]] | Tiếp theo → [[Bài 6 - Hệ luật suy diễn, Prolog và Tri thức cấu trúc]]


<!-- YT_VIDEO_LINKS_START -->
> [!info]+ Video (VI — 04:43): Tập 7: Cỗ Máy Chứng Minh — Logic Mệnh Đề, Dạng Chuẩn CNF, Phân Giải & DPLL
> ![Tập 7: Cỗ Máy Chứng Minh — Logic Mệnh Đề, Dạng Chuẩn CNF, Phân Giải & DPLL](https://www.youtube.com/watch?v=y6pfFyrJz3U)

> [!info]- Video (EN — 04:54): EP07: The Proof Machine — Propositional Logic, CNF, Resolution, DPLL & WalkSAT
> ![EP07: The Proof Machine — Propositional Logic, CNF, Resolution, DPLL & WalkSAT](https://www.youtube.com/watch?v=cRRtimXc6rw)

> [!info]+ Video (VI — 05:13): Tập 8: Thế Giới Đối Tượng — Logic Vị Từ (FOL), Skolem Hóa, Hợp Nhất MGU & Phân Giải
> ![Tập 8: Thế Giới Đối Tượng — Logic Vị Từ (FOL), Skolem Hóa, Hợp Nhất MGU & Phân Giải](https://www.youtube.com/watch?v=4XepkV9EmL8)

> [!info]- Video (EN — 05:28): EP08: World of Objects — First-Order Logic (FOL), Skolemization, MGU & Resolution
> ![EP08: World of Objects — First-Order Logic (FOL), Skolemization, MGU & Resolution](https://www.youtube.com/watch?v=B_IeXIJRJes)

> Trọn bộ 18 tập: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]] | [Playlist VI](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [Playlist EN](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## 1. Khung tác nhân tri thức & Khái niệm nền tảng

```mermaid
flowchart LR
    KB["Knowledge Base (KB): Tập các câu biểu diễn tri thức"] -->|"ASK (Suy diễn)"| Inf["Inference Engine (Độc lập miền)"]
    Env["Tri giác mới"] -->|"TELL (Nạp tri thức)"| KB
```

- **Entailment (Kéo theo ngữ nghĩa, $KB \models \alpha$):** mọi thế giới khả dĩ (interpretation / model) làm cho $KB$ **đúng** thì cũng đều làm cho $\alpha$ **đúng**: $M(KB) \subseteq M(\alpha)$.
- **Suy diễn cú pháp ($KB \vdash_i \alpha$):** thuật toán $i$ rút ra được $\alpha$ từ $KB$ bằng biến đổi ký hiệu.
- **Hai tiêu chuẩn vàng của thuật toán suy diễn $i$:**
  - **Đúng đắn (Soundness / Truth-preserving):** nếu $KB \vdash_i \alpha$ thì $KB \models \alpha$ (không bịa ra kết luận sai).
  - **Đầy đủ (Completeness):** nếu $KB \models \alpha$ thì $KB \vdash_i \alpha$ (mọi hệ quả đúng đều chứng minh được).

---

## 2. Logic mệnh đề (Propositional Logic — ĐMT Ch 5 + AIMA Ch 7)

### 2.1. Ngữ nghĩa & Các khái niệm cơ bản
- Mỗi câu được định giá chân lý ($\text{True} / \text{False}$) dưới một **minh họa / mô hình (interpretation / model)**.
- **Hằng đúng (Valid / Tautology):** đúng trong *mọi* mô hình (vd: $P \lor \neg P$).
- **Thỏa được (Satisfiable):** đúng trong *ít nhất một* mô hình.
- **Không thỏa được (Unsatisfiable / Mâu thuẫn):** sai trong *mọi* mô hình (vd: $P \land \neg P$).
- **Định lý suy diễn (Deduction Theorem):** $KB \models \alpha \iff (KB \land \neg \alpha)$ **không thỏa được** (nền tảng của *chứng minh bác bỏ*).
- **Tiên đề (Axiom), Lý thuyết (Theory) & Chứng minh (Proof):** Tập các câu khởi đầu được thừa nhận đúng là *Axioms*; tập tất cả hệ quả suy diễn được từ tập tiên đề tạo thành *Theory*; một *Proof* là dãy hữu hạn các câu mà mỗi câu hoặc là tiên đề hoặc rút ra từ các câu trước qua luật suy diễn hợp lệ.

#### Bảng 15 quy tắc suy diễn chuẩn (Mệnh đề & Vị từ)
| Nhóm | Quy tắc | Dạng suy diễn |
|---|---|---|
| **Mệnh đề** | **Modus Ponens (MP)** | $\dfrac{P \Rightarrow Q,\; P}{Q}$ |
| | **Modus Tollens (MT)** | $\dfrac{P \Rightarrow Q,\; \neg Q}{\neg P}$ |
| | **Tam đoạn luận giả định (HS)** | $\dfrac{P \Rightarrow Q,\; Q \Rightarrow R}{P \Rightarrow R}$ |
| | **Tam đoạn luận tuyển (DS)** | $\dfrac{P \lor Q,\; \neg P}{Q}$ |
| | **Cộng (Addition)** / **Rút gọn (Simplification)** | $\dfrac{P}{P \lor Q}$ $\quad/\quad$ $\dfrac{P \land Q}{P}$ |
| | **Hội (Conjunction)** | $\dfrac{P,\; Q}{P \land Q}$ |
| | **Phân giải (Resolution)** | $\dfrac{P \lor Q,\; \neg P \lor R}{Q \lor R}$ |
| | **Song đề xây dựng (CD)** | $\dfrac{(P \Rightarrow Q) \land (R \Rightarrow S),\; P \lor R}{Q \lor S}$ |
| | **Song đề phá hủy (DD)** | $\dfrac{(P \Rightarrow Q) \land (R \Rightarrow S),\; \neg Q \lor \neg S}{\neg P \lor \neg R}$ |
| | **Phản chứng (Reductio ad Absurdum — RAA)** | $\dfrac{P \Rightarrow \text{False}}{\neg P}$ |
| **Vị từ (FOL)** | **Khử lượng từ phổ quát (UI)** / **Tổng quát hóa phổ quát (UG)** | $\dfrac{\forall x\,P(x)}{P(c)}$ $\quad/\quad$ $\dfrac{P(c)\text{ (với }c\text{ tùy ý)}}{\forall x\,P(x)}$ |
| | **Khử lượng từ tồn tại (EI)** / **Tổng quát hóa tồn tại (EG)** | $\dfrac{\exists x\,P(x)}{P(k)\text{ (}k\text{ hằng mới)}}$ $\quad/\quad$ $\dfrac{P(c)}{\exists x\,P(x)}$ |

### 2.2. Dạng chuẩn hội CNF (Conjunctive Normal Form)
Mọi câu mệnh đề đều chuyển tương đương được thành **hội ($\land$) của các câu tuyển (clauses)**, trong đó mỗi câu là tuyển ($\lor$) của các *literal* ($P$ hoặc $\neg P$).

#### Quy trình 5 bước chuẩn hóa về CNF
1. **Khử tương đương ($\Leftrightarrow$):** thay $\alpha \Leftrightarrow \beta$ bởi $(\alpha \Rightarrow \beta) \land (\beta \Rightarrow \alpha)$.
2. **Khử kéo theo ($\Rightarrow$):** thay $\alpha \Rightarrow \beta$ bởi $\neg \alpha \lor \beta$.
3. **Đẩy phép phủ định ($\neg$) vào sát biến mệnh đề:**
   - $\neg(\neg \alpha) \equiv \alpha$
   - $\neg(\alpha \land \beta) \equiv \neg \alpha \lor \neg \beta$ *(De Morgan)*
   - $\neg(\alpha \lor \beta) \equiv \neg \alpha \land \neg \beta$ *(De Morgan)*
4. **Áp dụng luật phân phối $\lor$ qua $\land$:** $\alpha \lor (\beta \land \gamma) \equiv (\alpha \lor \beta) \land (\alpha \lor \gamma)$.
5. Viết thành tập các câu tuyển (bỏ ngoặc thừa, xóa literal trùng trong một câu).

### 2.3. Luật phân giải (Resolution) & Chứng minh bác bỏ
Cho hai câu tuyển chứa một cặp **literal đối ngẫu** ($l_i$ và $\neg l_i$):

$$
\frac{(l_1 \lor \dots \lor l_k) \quad , \quad (m_1 \lor \dots \lor m_n) \quad \text{với } l_i = \neg m_j}{l_1 \lor \dots \lor l_{i-1} \lor l_{i+1} \lor \dots \lor l_k \lor m_1 \lor \dots \lor m_{j-1} \lor m_{j+1} \lor \dots \lor m_n}
$$

> [!important] Quy trình chứng minh bác bỏ (Proof by Refutation)
> Muốn chứng minh $KB \models \alpha$:
> 1. Chuyển toàn bộ $KB$ về tập các câu CNF.
> 2. **Phủ định kết luận $\neg \alpha$**, chuyển $\neg \alpha$ về CNF và **thêm vào tập câu**.
> 3. Áp dụng lặp luật phân giải trên các cặp câu có literal đối ngẫu.
> 4. Nếu suy ra được **câu rỗng $\square$ (False)** $\implies$ mâu thuẫn $\implies$ kết luận **$KB \models \alpha$ đúng!**
>
> *Tính chất:* Phân giải là thuật toán **đúng đắn và đầy đủ bác bỏ (refutation-complete)** cho logic mệnh đề.

### 2.4. Thuật toán kiểm tra thỏa mãn (SAT) — AIMA Ch 7
- **DPLL (Davis–Putnam–Logemann–Loveland):** tìm kiếm quay lui trên tập câu CNF kết hợp 3 tối ưu:
  1. **Early termination:** nếu một câu đều đúng $\to$ bỏ qua; nếu một câu sai hết literal $\to$ quay lui ngay.
  2. **Pure symbol heuristic:** ký hiệu chỉ xuất hiện ở dạng khẳng định (hoặc chỉ phủ định) trên mọi câu còn lại $\implies$ gán ngay để làm các câu đó đúng.
  3. **Unit clause heuristic (Unit Propagation):** câu chỉ còn đúng 1 literal chưa gán $\implies$ bắt buộc gán literal đó bằng `True` (lan truyền dây chuyền).
- **WalkSAT:** tìm kiếm cục bộ cho SAT; tại mỗi bước chọn ngẫu nhiên một câu đang sai và lật giá trị của 1 biến trong câu đó (theo xác suất $p$ chọn ngẫu nhiên, $1-p$ chọn biến làm giảm số câu sai nhiều nhất). Rất nhanh nhưng **không đầy đủ** (không chứng minh được *unsatisfiable*).

---

## 3. Logic vị từ cấp một (First-Order Logic — FOL)

Logic mệnh đề thiếu khái niệm *đối tượng* và *quan hệ* giữa chúng. FOL nâng cấp lên biểu diễn **Structured** ([[Bài 1 - Nhập môn TTNT và Tác nhân thông minh]]).

### 3.1. Cú pháp cơ bản
- **Ký hiệu hằng (Constants):** đối tượng cụ thể (`An`, `2`, `HaNoi`).
- **Biến (Variables):** $x, y, z$.
- **Ký hiệu hàm (Functions):** ánh xạ bộ đối tượng $\to$ đối tượng (`Cha(x)`, `Cong(x, y)`).
- **Ký hiệu vị từ (Predicates):** quan hệ trả về Đúng/Sai (`Nguoi(x)`, `Yeu(x, y)`, `>`).
- **Hạng thức (Term):** biểu thức logic chỉ một *đối tượng* (hằng, biến, hoặc $f(t_1,\dots,t_n)$).
- **Lượng tử (Quantifiers):**
  - Phổ dụng $\forall x \, P(x)$: thường đi với $\Rightarrow$: $\forall x \, (\text{Cho}(x) \Rightarrow \text{CoDuoi}(x))$.
  - Tồn tại $\exists x \, P(x)$: thường đi với $\land$: $\exists x \, (\text{Nguoi}(x) \land \text{ThongMinh}(x))$.
- **Liên hệ lượng tử:** $\neg \forall x \, P(x) \equiv \exists x \, \neg P(x)$ và $\neg \exists x \, P(x) \equiv \forall x \, \neg P(x)$.

> [!warning] Lỗi kinh điển khi viết câu FOL
> - Viết $\forall x \, (\text{Cho}(x) \land \text{ThongMinh}(x))$ là **SAI** vì nó khẳng định *mọi vật trên đời đều là chó*! Phải dùng $\forall x \, (\text{Cho}(x) \Rightarrow \text{ThongMinh}(x))$.
> - Viết $\exists x \, (\text{Cho}(x) \Rightarrow \text{ThongMinh}(x))$ cũng **SAI** vì chỉ cần tồn tại một thứ *không phải chó* (vd: cái bàn) là câu đã đúng một cách tầm thường! Phải dùng $\exists x \, (\text{Cho}(x) \land \text{ThongMinh}(x))$.

---

## 4. Chuẩn hóa FOL về CNF & Skolem hóa (ĐMT Ch 6 + AIMA Ch 9)

Để chạy được phân giải trong FOL, mọi công thức đóng phải qua **7 bước chuẩn hóa**:

1. **Khử $\Leftrightarrow$ và $\Rightarrow$:** giống logic mệnh đề.
2. **Đẩy $\neg$ vào sát vị từ:** áp dụng thêm $\neg \forall x \, P(x) \equiv \exists x \, \neg P(x)$ và $\neg \exists x \, P(x) \equiv \forall x \, \neg P(x)$.
3. **Chuẩn hóa biến (Standardize variables apart):** đổi tên biến để mỗi lượng tử dùng một tên biến riêng duy nhất (tránh trùng tên khi chuyển lượng tử).
4. **Skolem hóa (Khử lượng tử tồn tại $\exists$):**
   - Nếu $\exists y$ **không** nằm trong phạm vi của bất kỳ lượng tử $\forall$ nào phía ngoài $\implies$ thay $y$ bằng **hằng Skolem mới** $c$ chưa từng xuất hiện.
   - Nếu $\exists y$ nằm trong phạm vi của các lượng tử $\forall x_1, \dots, \forall x_k$ bao ngoài nó $\implies$ thay $y$ bằng **hàm Skolem mới** $f(x_1, \dots, x_k)$.
   - *Ví dụ:* $\forall x \, \exists y \, (\text{Nguoi}(x) \Rightarrow \text{Me}(y, x))$ trở thành $\forall x \, (\text{Nguoi}(x) \Rightarrow \text{Me}(f(x), x))$ (mỗi người $x$ có mẹ riêng $f(x)$ phụ thuộc $x$).
5. **Bỏ toàn bộ lượng tử $\forall$** (mặc định mọi biến còn lại đều hiểu là $\forall$, sau khi đã đưa tất cả ra ngoài).
6. **Phân phối $\lor$ qua $\land$** để đưa về tích các tổng (CNF).
7. **Tách từng câu tuyển riêng biệt** và **đổi tên biến giữa các câu** sao cho không câu nào dùng chung tên biến với câu khác!

---

## 5. Thuật toán Hợp nhất `Unify` (MGU) & Phân giải FOL

### 5.1. Phép thế & Hợp nhất tử tổng quát nhất (MGU)
- **Phép thế (Substitution) $\theta = \{v_1 / t_1, \dots, v_k / t_k\}$:** thay đồng thời biến $v_i$ bằng hạng thức $t_i$.
- Hai biểu thức $p, q$ hợp nhất được nếu tồn tại $\theta$ sao cho $p\theta = q\theta$.
- **MGU (Most General Unifier):** phép thế ít ràng buộc nhất sao cho mọi hợp nhất tử $\theta'$ khác đều là hợp thành $\theta' = \theta \circ \sigma$.

#### Thuật toán `Unify(x, y, theta)` (Robinson)
```text
function Unify(x, y, theta = {}):
    if theta == failure: return failure
    if x == y: return theta
    if Var?(x): return Unify-Var(x, y, theta)
    if Var?(y): return Unify-Var(y, x, theta)
    if Compound?(x) and Compound?(y):
        if Op(x) != Op(y) or Len(Args(x)) != Len(Args(y)): return failure
        return Unify(Rest(Args(x)), Rest(Args(y)), Unify(First(Args(x)), First(Args(y)), theta))
    return failure

function Unify-Var(var, x, theta):
    if var đã có ràng buộc var/val trong theta: return Unify(val, x, theta)
    if x là biến đã có ràng buộc x/val trong theta: return Unify(var, val, theta)
    if var xuất hiện bên trong x (Occur-check!): return failure
    return theta ∪ {var / x}
```

> [!warning] Vai trò của **Occur Check**
> Không thể hợp nhất $x$ với $f(x)$ vì không có hạng thức hữu hạn nào thỏa $x = f(x)$! Bỏ *occur check* (như một số bộ diễn dịch Prolog mặc định để tăng tốc) có thể dẫn tới suy diễn sai không đúng đắn.

### 5.2. Luật phân giải nhị phân trong FOL & Thừa số hóa (Factoring)
Cho hai câu tuyển đã **đổi tên biến rời nhau**: $C_1 = l_1 \lor \dots \lor l_k$ và $C_2 = m_1 \lor \dots \lor m_n$.
Nếu tồn tại MGU $\theta = \text{Unify}(l_i, \neg m_j)$:

$$
\text{Resolvent}(C_1, C_2) = (l_1 \lor \dots \lor l_{i-1} \lor l_{i+1} \lor \dots \lor l_k \lor m_1 \lor \dots \lor m_{j-1} \lor m_{j+1} \lor \dots \lor m_n)\theta
$$

- **Lưu ý tính đầy đủ (Factoring):** Để phân giải FOL *đầy đủ bác bỏ hoàn toàn*, ngoài phân giải nhị phân giữa hai câu, cần phép **Factoring** — hợp nhất 2 literal *cùng dấu* bên trong *cùng một câu* (vd: từ $P(x) \lor P(y)$ và $\neg P(u) \lor \neg P(v)$, nếu không factor $P(x) \lor P(y)$ thành $P(x)$ thì sẽ không bao giờ ra được $\square$!).

### 5.3. Các chiến lược hướng dẫn phân giải (ĐMT Ch 6 + AIMA Ch 9)
Không gian tìm kiếm các cặp câu để phân giải bùng nổ tổ hợp rất nhanh $\implies$ dùng heuristic thu hẹp:
1. **Unit Preference (Ưu tiên câu đơn vị):** ưu tiên phân giải với câu chỉ có 1 literal vì câu kết quả luôn ngắn đi. (Riêng trên *Horn clauses*, Unit Resolution là **đầy đủ**!).
2. **Set of Support (Tập hỗ trợ):** bắt đầu tập hỗ trợ gồm $\neg \alpha$ (và các giả thiết cụ thể của bài toán); mọi bước phân giải phải có **ít nhất 1 câu cha thuộc tập hỗ trợ**, câu mới sinh ra lại đưa vào tập hỗ trợ (vẫn bảo toàn tính đầy đủ bác bỏ!).
3. **Input Resolution:** ít nhất 1 câu cha phải là câu gốc trong $KB \cup \{\neg \alpha\}$. (Đầy đủ cho *Horn clauses*, nhưng *không* đầy đủ cho FOL tổng quát).
4. **Subsumption (Bao hàm):** xóa bỏ câu dư thừa tổng quát hơn câu đã có (vd có $P(x)$ thì xóa $P(A)$ và xóa $P(x) \lor Q(y)$).
5. **Xử lý vị từ bằng $\texttt{=}$ (Equality):** dùng **Demodulation** (thế một chiều) hoặc **Paramodulation** (thế hai chiều kèm hợp nhất) để suy diễn với đẳng thức mà không cần nạp quá nhiều tiên đề bắc cầu/đối xứng/thay thế.

---

## Liên kết & Tự kiểm tra

- Tài liệu liên quan: [[Bài 6 - Hệ luật suy diễn, Prolog và Tri thức cấu trúc]]
- Trước đó: [[Bài 4 - Bài toán thỏa mãn ràng buộc (CSP) và Tìm kiếm đối kháng]]

### Câu hỏi tự kiểm tra nhanh
1. Hãy chuyển câu sau về dạng câu (CNF) kèm Skolem hóa: $\forall x \, \big(\exists y \, P(x, y) \Rightarrow \forall z \, Q(x, z)\big)$.
2. Tìm MGU (hoặc chỉ ra thất bại) cho các cặp sau:
   - *(a)* $P(x, f(y), z)$ và $P(g(a), f(g(b)), y)$
   - *(b)* $P(x, f(x))$ và $P(y, y)$
3. Chứng minh bằng phân giải bác bỏ mệnh đề/FOL: *Mọi sinh viên chăm chỉ đều qua môn; An là sinh viên; An chăm chỉ $\vdash$ An qua môn*.
