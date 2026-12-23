---
tags:
  - AI
  - Rule-Based-Systems
  - Prolog
  - Non-monotonic-Logic
  - Semantic-Networks
  - Planning
  - VNU-UET
---

# Bài 6 — Hệ luật suy diễn, Prolog, Tri thức cấu trúc & Lập kế hoạch

> [!abstract] Mục tiêu bài học
> - Nắm chắc **Câu Horn / Kowalski** và hai phương pháp suy diễn cốt lõi: **Lập luận tiến (`For_chain`, thuật toán `Rete`)** và **Lập luận lùi (`Backward_Chaining`, Prolog + Cut `!` + NAF)**.
> - Hiểu cách xử lý độ tin cậy (**Certainty Factor**) và kiến trúc **Hệ chuyên gia (Expert System)**.
> - Làm chủ **Logic không đơn điệu (ĐMT Ch 8)**: **Logic mặc định Reiter**, **Giả thiết thế giới đóng (CWA)**, **Bổ sung vị từ** và **Circumscription**.
> - Thành thạo **Lưới ngữ nghĩa** (`isa`, `ako`, đa kế thừa) & **Hệ khung (Frames)** (ĐMT Ch 9), kèm **Lập kế hoạch tự động PDDL/Graphplan** (AIMA Ch 11).

← Trước đó: [[Bài 5 - Logic mệnh đề và Logic vị từ cấp một (FOL)]] | Tiếp theo → [[Bài 7 - Tri thức không chắc chắn, Mạng Bayes và Lý thuyết quyết định]]


<!-- YT_VIDEO_LINKS_START -->
> [!info]+ Video (VI — 05:24): Tập 9: Hệ Luật & Thế Giới Thực — Mệnh Đề Horn, Rete, Prolog, MYCIN & PDDL
> ![Tập 9: Hệ Luật & Thế Giới Thực — Mệnh Đề Horn, Rete, Prolog, MYCIN & PDDL](https://www.youtube.com/watch?v=z6ZulTzQXZc)

> [!info]- Video (EN — 05:18): EP09: Rules & The Real World — Horn Clauses, Rete, Prolog, MYCIN & PDDL
> ![EP09: Rules & The Real World — Horn Clauses, Rete, Prolog, MYCIN & PDDL](https://www.youtube.com/watch?v=TyxlpjMTep0)

> Trọn bộ 18 tập: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]] | [Playlist VI](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [Playlist EN](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## 1. Câu Horn & Hệ luật Nếu–Thì (ĐMT Ch 5 & Ch 7 + AIMA Ch 9)

### 1.1. Câu Horn và câu Kowalski
- **Câu Horn (Horn Clause):** câu tuyển chứa **tối đa 1 literal khẳng định (dương)**:
  1. **Definite clause (đúng 1 literal dương):** $B_1 \land B_2 \land \dots \land B_m \Rightarrow A$ (tương đương $\neg B_1 \lor \dots \lor \neg B_m \lor A$). Trong hệ luật viết dạng: `IF B1 AND ... AND Bm THEN A`.
  2. **Fact (sự kiện):** $m = 0 \implies A$.
  3. **Goal / Integrity constraint (0 literal dương):** $\neg B_1 \lor \dots \lor \neg B_m$ (tương đương $B_1 \land \dots \land B_m \Rightarrow \text{False}$).
- **Câu Kowalski:** dạng chuẩn trực giác $A_1 \land \dots \land A_m \Rightarrow B_1 \lor \dots \lor B_n$ (giúp viết luật dễ đọc nhưng chỉ câu Horn mới suy diễn cực nhanh theo tuyến tính ở logic mệnh đề).

### 1.2. Lập luận tiến (`For_chain` — Data-driven) vs Lập luận lùi (`Backward_Chaining` — Goal-driven)

```mermaid
flowchart LR
    FC["Lập luận tiến (Forward Chaining)"] -->|"Từ Facts có sẵn -> Kích hoạt luật -> Thêm Facts mới"| Goal["Tìm ra mọi hệ quả / Đạt đích"]
    Goal2["Mục tiêu cần chứng minh (Query)"] -->|"Lập luận lùi (Backward Chaining)"| BC["Tìm luật có kết luận khớp Query -> Quy về chứng minh tiền đề con"]
```

| Đặc điểm | Lập luận tiến (`For_chain`) | Lập luận lùi (`Backward_Chaining`) |
|---|---|---|
| **Hướng đi** | Bottom-up (Dữ kiện $\to$ Kết luận) | Top-down (Mục tiêu $\to$ Dữ kiện) |
| **Thuật toán cốt lõi** | Lặp tìm các luật thỏa mãn *Working Memory* (WM), rút ra sự kiện mới đưa vào WM tới khi gặp đích hoặc đạt điểm bất động (fixed point) | Đệ quy tìm luật có *head* hợp nhất được với mục tiêu hiện tại, chứng minh đệ quy lần lượt các điều kiện vế trái (kiểu DFS / SLD) |
| **Điểm nghẽn hiệu năng** | So khớp lại toàn bộ luật với WM mỗi vòng lặp $\implies$ giải bằng **Thuật toán `Rete`** | Có thể lặp vô hạn khi luật đệ quy trái (`Path(x,z) :- Path(x,y), Edge(y,z)`) hoặc tính lại mục tiêu con nhiều lần |
| **Ứng dụng phù hợp** | Giám sát thời gian thực, điều khiển, hệ hành động (*Production Systems*), suy ra toàn bộ hệ quả | Chẩn đoán, hệ hỏi–đáp, **Prolog**, chứng minh 1 giả thuyết cụ thể |

#### Thuật toán `Rete` (Charles Forgy — tối ưu Lập luận tiến)
Thay vì duyệt lại toàn bộ tập luật mỗi khi Working Memory thay đổi một phần tử nhỏ, `Rete` **biên dịch phần điều kiện (LHS) của các luật thành mạng dữ liệu có hướng không chu trình**:
1. **Alpha Network:** lọc từng điều kiện đơn lẻ của luật và lưu kết quả khớp vào *Alpha Memory*.
2. **Beta Network:** thực hiện phép kết nối (*join*) nhất quán biến giữa nhiều điều kiện và lưu kết quả trung gian vào *Beta Memory*.
3. **Tính gia tăng (Incremental):** khi thêm/xóa 1 fact, chỉ lan truyền token thay đổi qua các nút liên quan — giảm chi phí từ $O(\text{Rules} \times \text{Facts}^k)$ xuống gần hằng số!

#### Hệ hành động (Production System) & Giải quyết xung đột (Conflict Resolution)
Khi nhiều luật cùng có tiền đề thỏa mãn (*Conflict Set*), chọn luật nào để bắn (*fire*) dựa trên:
- **Refractoriness:** không bắn lại cùng 1 luật trên cùng bộ dữ kiện đã kích hoạt.
- **Recency:** ưu tiên luật dùng các dữ kiện mới được thêm vào WM gần nhất.
- **Specificity:** ưu tiên luật có nhiều điều kiện cụ thể hơn (hẹp hơn).

---

## 2. Prolog & Hệ chuyên gia (ĐMT Ch 7)

### 2.1. Ngôn ngữ Prolog
- Chương trình Prolog là tập các **Mệnh đề xác định (Definite Clauses)** viết ngược `Head :- Body1, Body2, ..., Bodyk.` và sự kiện `Fact.`.
- **Chiến lược suy diễn (SLD-Resolution):** Lập luận lùi theo chiều sâu **từ trên xuống dưới** (thứ tự khai báo luật) và chứng minh các mục tiêu con **từ trái sang phải**.
- **Biểu diễn danh sách:** `[H | T]` với `H` là phần tử đầu, `T` là danh sách đuôi.
  - Ví dụ thuộc danh sách: `member(X, [X | _]).` và `member(X, [_ | T]) :- member(X, T).`
- **Toán tử cắt `!` (Cut):** ngăn Prolog quay lui qua điểm `!` để tiết kiệm thời gian/bộ nhớ (tạo cơ chế rẽ nhánh `if-then-else`). *Cảnh báo:* lạm dụng cắt đỏ (*red cut*) làm mất tính khai báo thuần túy và dễ mất nghiệm!
- **Phủ định như thất bại (`not(P)` / `\+ P` — Negation as Failure, NAF):** `not(P)` thành công nếu việc chứng minh `P` **thất bại hoàn toàn** trong cây tìm kiếm hữu hạn (phản ánh *Giả thiết thế giới đóng*).

### 2.2. Hệ số chắc chắn (Certainty Factors — CF, mô hình MYCIN)
Khi tri thức luật mang tính kinh nghiệm không chắc chắn ($CF \in [-1, +1]$: $+1$ chắc chắn đúng, $-1$ chắc chắn sai, $0$ không biết):
- Độ tin cậy của hội/tuyển các điều kiện tiền đề:
  $$CF(E_1 \land E_2) = \min\big(CF(E_1), CF(E_2)\big), \qquad CF(E_1 \lor E_2) = \max\big(CF(E_1), CF(E_2)\big)$$
- Truyền qua luật `IF E THEN H (CF_rule)` khi $CF(E) > 0$:
  $$CF(H, E) = CF(E) \cdot CF_{\text{rule}}$$
- **Kết hợp hai nguồn bằng chứng độc lập cùng kết luận $H$** ($CF_1, CF_2$):

$$
CF_{\text{comb}}(CF_1, CF_2) =
\begin{cases}
CF_1 + CF_2 - CF_1 CF_2 & \text{nếu } CF_1, CF_2 \ge 0 \\
CF_1 + CF_2 + CF_1 CF_2 & \text{nếu } CF_1, CF_2 < 0 \\
\dfrac{CF_1 + CF_2}{1 - \min(|CF_1|, |CF_2|)} & \text{nếu } CF_1, CF_2 \text{ trái dấu}
\end{cases}
$$

---

## 3. Logic không đơn điệu (Non-monotonic Logic — ĐMT Ch 8)

### 3.1. Hạn chế của Logic cổ điển
Logic mệnh đề và FOL có **tính đơn điệu (Monotonicity):** nếu $KB \models \alpha$ thì $KB \cup \{\beta\} \models \alpha$ luôn đúng bất kể $\beta$ là gì.
Trong thực tế con người **rút lại kết luận cũ** khi biết thêm ngoại lệ: *"Tweety là chim $\implies$ Tweety bay được"*; nhưng khi biết thêm *"Tweety là chim cánh cụt"* thì phải rút lại *"Tweety bay được"*.

### 3.2. Bốn cơ chế Logic không đơn điệu trong giáo trình

| Cơ chế | Định nghĩa & Nguyên lý hoạt động | Ví dụ & Ghi chú |
|---|---|---|
| **1. Logic mặc định Reiter (Default Logic)** | Luật mặc định dạng $\dfrac{\alpha : \beta_1, \dots, \beta_n}{\gamma}$ — Đọc: *nếu $\alpha$ chứng minh được và mọi $\beta_i$ đều nhất quán (không mâu thuẫn với tri thức hiện có), thì mặc định suy ra $\gamma$*. | $\dfrac{\text{Chim}(x) : \text{Bay}(x)}{\text{Bay}(x)}$ hoặc tổng quát $\dfrac{\text{Chim}(x) : \neg \text{BatThuong}(x)}{\text{Bay}(x)}$. Tập kết luận thu được gọi là **Mở rộng (Extension)** (một lý thuyết mặc định có thể có 0, 1 hoặc nhiều Extension). |
| **2. Giả thiết thế giới đóng (CWA — Closed World Assumption)** | Mọi sự kiện nguyên tử dương $P(\vec{a})$ không chứng minh được từ $KB$ đều được mặc định là **sai** ($\neg P(\vec{a})$). | Cực kỳ hữu ích cho CSDL (chuyến bay không có trong bảng nghĩa là *không có chuyến*). Kèm thường dùng **DCA** (không còn đối tượng nào ngoài hằng có sẵn) và **UNA** (hai hằng khác tên chỉ hai đối tượng khác nhau). *Lưu ý:* CWA có thể gây mâu thuẫn nếu KB chứa câu tuyển như $P(a) \lor P(b)$. |
| **3. Bổ sung vị từ (Predicate Completion — Clark)** | Chuyển các câu dạng điều kiện đủ $B_i(\vec{x}) \Rightarrow P(\vec{x})$ thành điều kiện **cần và đủ**: $P(\vec{x}) \Leftrightarrow \bigvee_i B_i(\vec{x})$. | Cơ sở lý thuyết toán học cho *Negation as Failure* trong Prolog. |
| **4. Hạn chế phạm vi (Circumscription — McCarthy)** | Công thức hóa quy tắc *"chỉ những thứ bắt buộc phải bất thường mới là bất thường"* bằng cách ưu tiên các mô hình làm **tối thiểu hóa tập đối tượng thỏa vị từ `Abnormal(x)`** ($\text{Circ}(KB; \text{Abnormal})$). | $\forall x \, (\text{Chim}(x) \land \neg \text{Abnormal}(x) \Rightarrow \text{Bay}(x))$. Khi chỉ biết $\text{Chim}(Tweety)$, mô hình tối thiểu gán $\text{Abnormal}(Tweety) = \text{False} \implies$ suy ra $\text{Bay}(Tweety)$. |

---

## 4. Lưới ngữ nghĩa & Hệ khung (Semantic Networks & Frames — ĐMT Ch 9)

### 4.1. Lưới ngữ nghĩa (Semantic Networks)
Đồ thị có hướng gồm các **nút** (đối tượng / lớp / giá trị) và **cung có nhãn**:
- **`isa` (is-a):** quan hệ phần tử thuộc lớp (vd: `Tweety --isa--> Chim`).
- **`ako` (a-kind-of):** quan hệ lớp con $\subseteq$ lớp cha (vd: `ChimCanhCut --ako--> Chim`).
- **Cung thuộc tính (`feature`):** lưu tính chất gắn trên lớp hoặc cá thể (vd: `Chim --diChuyen--> Bay`).
- **Cơ chế kế thừa:** cá thể thừa hưởng thuộc tính từ lớp cha/tổ tiên nếu bản thân không ghi đè (*override*).

#### Xung đột đa kế thừa (Multiple Inheritance) — Kim cương Nixon
Khi một đối tượng kế thừa từ nhiều lớp cha có thuộc tính trái ngược nhau (vd: `Nixon` vừa là `Quaker` $\to$ `HoaBinh = True`, vừa là `Republican` $\to$ `HoaBinh = False`), dùng **Khoảng cách suy diễn (Inferential Distance Ordering)**:
- Lớp $A$ được ưu tiên hơn lớp $B$ nếu tồn tại đường đi kế thừa từ đối tượng qua $A$ rồi mới tới $B$ ($A$ chuyên biệt hơn $B$). Nếu $A$ và $B$ độc lập không ai là lớp con của ai $\implies$ báo nhập nhằng (không suy ra bừa!).

### 4.2. Hệ khung (Frames — Marvin Minsky)
Cấu trúc hóa nút thành các **khung đối tượng** gần giống Lập trình hướng đối tượng:
- Mỗi Frame gồm tập các **Khe (Slots)** mô tả thuộc tính hoặc quan hệ (kèm slot kế thừa `ako` / `isa`).
- Mỗi Slot chứa các **Mặt (Facets):**
  - `value`: giá trị thực của thuộc tính.
  - `default`: giá trị mặc định dùng nếu `value` chưa có.
  - `range / constraint`: miền kiểu hợp lệ.
  - **Thủ tục đính kèm (Attached Procedures / Demons):**
    - **`if-needed`:** hàm tự động chạy để tính giá trị khi có yêu cầu đọc slot mà chưa có `value`.
    - **`if-added` / `if-removed`:** kích hoạt tự động khi giá trị slot được gán/xóa (lan truyền ràng buộc).

---

## 5. Ontologies & Lập kế hoạch tự động (AIMA Ch 10–11)

- **Ontology & Knowledge Graph ([[Lecture 5]]):** tổ chức phạm trù, sự kiện, thời gian (Situation Calculus / Event Calculus — giải quyết *Frame Problem*: điều gì *không* thay đổi sau một hành động?).
- **Lập kế hoạch cổ điển (Classical Planning — PDDL / STRIPS):**
  - Mỗi hành động $a$ mô tả bởi **Precondition** (điều kiện cần thỏa để làm), **Add list** (các literal trở thành đúng) và **Delete list** (các literal bị xóa mất).
  - **Graphplan:** xây dựng **Planning Graph** gồm các tầng trạng thái $S_0, S_1, \dots$ và tầng hành động $A_0, A_1, \dots$ xen kẽ, theo dõi các cặp **Mutex (loại trừ lẫn nhau)** để tạo heuristic admissible cực mạnh và trích xuất kế hoạch song song.
  - **HTN (Hierarchical Task Networks):** phân rã tác vụ cấp cao thành mạng tác vụ sơ cấp (tương tự Đồ thị VÀ/HOẶC).

---

## Liên kết & Tự kiểm tra

- Ghi chú liên quan: [[Lecture 5]], [[Bài 5 - Logic mệnh đề và Logic vị từ cấp một (FOL)]]
- Tiếp theo: [[Bài 7 - Tri thức không chắc chắn, Mạng Bayes và Lý thuyết quyết định]]

### Câu hỏi tự kiểm tra nhanh
1. Nêu 3 tiêu chí giải quyết xung đột tập luật trong **Lập luận tiến** và giải thích cách **Thuật toán `Rete`** giảm độ phức tạp so khớp lặp lại.
2. Cho hai luật cùng kết luận bệnh $H$ với $CF(H, E_1) = 0.6$ và $CF(H, E_2) = 0.5$ (đều đã nhân độ chắc chắn tiền đề). Tính $CF_{\text{comb}}$ tổng hợp. Nếu $CF_2 = -0.5$ thì kết quả là bao nhiêu?
3. Giải thích vì sao một hệ thống dùng luật mặc định Reiter có thể xuất hiện **nhiều Mở rộng (Extensions)** xung đột nhau (ví dụ *Kim cương Nixon*).
