---
tags:
  - AI
  - CSP
  - Adversarial-Search
  - Minimax
  - Alpha-Beta
  - MCTS
  - VNU-UET
---

# Bài 4 — Bài toán thỏa mãn ràng buộc (CSP) & Tìm kiếm đối kháng

> [!abstract] Mục tiêu bài học
> - Biểu diễn bài toán dạng **Factored** bằng **CSP** $(X, D, C)$ và hiểu đồ thị ràng buộc.
> - Thành thạo suy luận lan truyền ràng buộc (**Node/Arc/Path consistency**, thuật toán **AC-3**).
> - Nắm chắc **Backtracking Search** kết hợp **MRV, Degree Heuristic, LCV**, **Forward Checking / MAC** và **Min-Conflicts** / **Tree-CSP**.
> - Làm chủ **Tìm kiếm có đối thủ (Adversarial Search)**: cây trò chơi, **Minimax**, **Cắt tỉa Alpha–Beta ($\alpha$-$\beta$)**, trò chơi có yếu tố ngẫu nhiên (**Expectiminimax**) và **Monte Carlo Tree Search (MCTS / UCT)**.

← Trước đó: [[Bài 3 - Tìm kiếm Heuristic, Tối ưu và Cực trị cục bộ]] | Tiếp theo → [[Bài 5 - Logic mệnh đề và Logic vị từ cấp một (FOL)]]


<!-- YT_VIDEO_LINKS_START -->
> [!info]+ Video (VI — 05:11): Tập 5: Nghệ Thuật Loại Trừ — CSP, Lan Truyền Ràng Buộc AC-3 & Backtracking
> ![Tập 5: Nghệ Thuật Loại Trừ — CSP, Lan Truyền Ràng Buộc AC-3 & Backtracking](https://www.youtube.com/watch?v=-AoZveBql_Q)

> [!info]- Video (EN — 05:18): EP05: The Art of Elimination — CSP, AC-3 Arc Consistency & Backtracking
> ![EP05: The Art of Elimination — CSP, AC-3 Arc Consistency & Backtracking](https://www.youtube.com/watch?v=VWQlUDUS4R0)

> [!info]+ Video (VI — 05:10): Tập 6: Đọc Vị Đối Thủ — Minimax, Cắt Tỉa Alpha-Beta, Expectiminimax & MCTS
> ![Tập 6: Đọc Vị Đối Thủ — Minimax, Cắt Tỉa Alpha-Beta, Expectiminimax & MCTS](https://www.youtube.com/watch?v=uzpRz0SE_ME)

> [!info]- Video (EN — 05:09): EP06: Reading the Opponent — Minimax, Alpha-Beta Pruning, Expectiminimax & MCTS
> ![EP06: Reading the Opponent — Minimax, Alpha-Beta Pruning, Expectiminimax & MCTS](https://www.youtube.com/watch?v=6QHeCYRdmQ0)

> Trọn bộ 18 tập: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]] | [Playlist VI](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [Playlist EN](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## Phần A — Bài toán thỏa mãn ràng buộc (CSP — AIMA Ch 5)

### 1. Định nghĩa bài toán CSP
Một bài toán CSP gồm bộ ba $\langle X, D, C \rangle$:
- $X = \{X_1, \dots, X_n\}$: tập các **biến** (variables).
- $D = \{D_1, \dots, D_n\}$: tập **miền giá trị** (domains) khả dĩ cho từng biến.
- $C$: tập các **ràng buộc** (constraints), mỗi ràng buộc là cặp $\langle \text{scope}, \text{rel} \rangle$ chỉ định tổ hợp giá trị hợp lệ giữa các biến.

**Nghiệm (Solution):** phép gán đầy đủ (*complete*) và nhất quán (*consistent*, không vi phạm bất kỳ ràng buộc nào).
- **Ví dụ kinh điển:** Tô màu bản đồ (Map Coloring), $n$-Hậu ($N$-Queens), Sudoku, Lập thời khóa biểu.
- **Lợi thế so với tìm kiếm thường (Atomic):** biết cấu trúc bên trong trạng thái $\implies$ cắt bỏ ngay hàng loạt biến/giá trị bất hợp lệ bằng **suy luận ràng buộc** trước khi phải thử!

### 2. Lan truyền ràng buộc (Constraint Propagation) & AC-3

| Mức nhất quán | Điều kiện | Ý nghĩa |
|---|---|---|
| **Node Consistency** | Mọi giá trị trong $D_i$ thỏa mọi ràng buộc đơn ngôi (unary) trên $X_i$ | Xóa ngay giá trị vi phạm ràng buộc 1 biến |
| **Arc Consistency (2-consistency)** | Với mọi $x \in D_i$, tồn tại ít nhất một $y \in D_j$ thỏa ràng buộc nhị phân $(X_i, X_j)$ | Cung $(X_i \to X_j)$ nhất quán cung |
| **Path Consistency (3-consistency)** | Mọi cặp giá trị nhất quán của $\{X_i, X_j\}$ đều mở rộng được sang biến thứ ba $X_m$ | Mạnh hơn AC, phát hiện mâu thuẫn tam giác (vd tô 3 đỉnh tam giác bằng 2 màu) |
| **$k$-Consistency** | Mọi phép gán nhất quán cho $k-1$ biến luôn mở rộng được cho biến thứ $k$ | Nếu *strongly $n$-consistent*: giải không cần quay lui! |

#### Thuật toán AC-3 (Arc Consistency #3)
1. Đưa mọi cung có hướng $(X_i, X_j)$ trong đồ thị ràng buộc vào hàng đợi `queue`.
2. Lấy ra cung $(X_i, X_j)$ và gọi `Revise(Xi, Xj)`:
   - Với mỗi $x \in D_i$: nếu **không tồn tại** $y \in D_j$ thỏa ràng buộc $(X_i, X_j)$, xóa $x$ khỏi $D_i$.
3. Nếu $D_i$ bị thu hẹp:
   - Nếu $D_i = \emptyset \implies$ **vô nghiệm (return False)**.
   - Ngược lại, thêm lại **mọi cung $(X_k, X_i)$ với $X_k \in \text{Neighbors}(X_i) \setminus \{X_j\}$** vào `queue`.
- **Độ phức tạp AC-3:** Với $c$ ràng buộc nhị phân và kích thước miền tối đa $d$: **$O(c \cdot d^3)$** (vì mỗi cung vào hàng đợi tối đa $d$ lần, mỗi lần kiểm tra mất $O(d^2)$).

### 3. Tìm kiếm quay lui (Backtracking Search) cho CSP
Do phép gán biến trong CSP có tính **giao hoán** (thứ tự gán không làm thay đổi nghiệm cuối), tại mỗi nút chỉ cần chọn **1 biến chưa gán** để phân nhánh (thay vì phân nhánh cho tất cả $n$ biến $\implies$ giảm nhân tố rẽ nhánh từ $nd$ xuống $d$).

#### Ba heuristic tăng tốc Backtracking
1. **Chọn biến tiếp theo — MRV (Minimum Remaining Values / Fail-First):** chọn biến có **ít giá trị hợp lệ còn lại nhất** trong miền. (*Nếu có biến còn 0 giá trị, phát hiện thất bại ngay!*).
2. **Phá vỡ thế hòa — Degree Heuristic:** trong các biến cùng MRV, chọn biến tham gia **nhiều ràng buộc nhất** với các biến *chưa gán* còn lại.
3. **Chọn thứ tự giá trị — LCV (Least Constraining Value):** với biến đã chọn, thử giá trị làm **mất ít lựa chọn nhất** ở các biến láng giềng chưa gán (*để dễ tìm ra ít nhất 1 nghiệm*).

#### Kết hợp tìm kiếm & suy luận
- **Forward Checking (FC):** khi gán $X_i = v$, chỉ kiểm tra các láng giềng $X_j$ chưa gán và xóa khỏi $D_j$ các giá trị xung đột với $v$.
- **MAC (Maintaining Arc Consistency):** sau khi gán $X_i = v$, chạy **AC-3** bắt đầu từ các cung $(X_j, X_i)$ của những láng giềng chưa gán — mạnh hơn hẳn Forward Checking vì lan truyền dây chuyền!
- **Intelligent Backtracking (Conflict-Directed Backjumping):** thay vì quay lui tuần tự lên biến ngay trước đó (chronological), nhảy thẳng về biến trong **conflict set** thực sự gây ra ngõ cụt.

### 4. Local Search & Cấu trúc đồ thị cho CSP
- **Min-Conflicts Heuristic:** xuất phát từ phép gán ngẫu nhiên *đầy đủ* tất cả các biến; mỗi bước chọn ngẫu nhiên một biến đang bị xung đột và đổi sang giá trị gây **ít xung đột nhất** (giải $N$-Hậu với $N = 10^6$ chỉ trong thời gian gần $O(1)$ số bước!).
- **Tree-Structured CSP:** nếu đồ thị ràng buộc là **cây**, giải được trong thời gian tuyến tính **$O(n d^2)$** bằng 2 lượt quét (Directed Arc Consistency từ lá về gốc + gán thuận từ gốc xuống lá) mà **không cần quay lui**. Nếu đồ thị gần cây, dùng **Cutset Conditioning** (gán cố định tập cắt $S$ kích thước $c$ để phần còn lại thành cây: $O(d^c \cdot (n-c) d^2)$).

---

## Phần B — Tìm kiếm đối kháng (Adversarial Search & Games — ĐMT Ch 4 + AIMA Ch 6)

![[viz_ai_alphabeta_tree.png]]
*Cây trò chơi Minimax với cắt tỉa Alpha–Beta: nhánh lá 9 bị bỏ qua hoàn toàn vì nút MIN đã có $\beta = 2 \leq \alpha = 3$.*

### 1. Mô hình cây trò chơi
Xét trò chơi **2 người, thay phiên, tổng bằng 0 (zero-sum), tất định, thông tin đầy đủ** (Cờ vua, Cờ tướng, Caro, Tic-Tac-Toe):
- **MAX** muốn **tối đa hóa** điểm số $U(s)$.
- **MIN** (đối thủ chơi tối ưu) muốn **tối thiểu hóa** điểm số của MAX.
- **Hàm kết cuộc (Utility / Payoff):** với $s$ là trạng thái kết thúc, chẳng hạn $+1$ (MAX thắng), $0$ (hòa), $-1$ (MAX thua).

### 2. Thuật toán Minimax
Giả định đối thủ luôn chọn nước đi tối ưu nhất gây bất lợi nhất cho ta:

$$
\text{Minimax}(s) =
\begin{cases}
\text{Utility}(s) & \text{nếu } \text{Terminal}(s) \\
\max\limits_{a \in \text{Actions}(s)} \text{Minimax}(\text{Result}(s, a)) & \text{nếu lượt MAX} \\
\min\limits_{a \in \text{Actions}(s)} \text{Minimax}(\text{Result}(s, a)) & \text{nếu lượt MIN}
\end{cases}
$$

- **Tính chất:** Đầy đủ (cây hữu hạn) và Tối ưu (trước đối thủ chơi tối ưu).
- **Độ phức tạp:** Thời gian **$O(b^m)$**, bộ nhớ **$O(bm)$** (duyệt sâu DFS). Trong Cờ vua ($b \approx 35, m \approx 100$) hoặc Cờ tướng ($b \approx 40$), $b^m$ là bất khả thi nếu không cắt sâu + hàm lượng giá tĩnh $\text{Eval}(s)$ + cắt tỉa!

### 3. Cắt tỉa Alpha–Beta ($\alpha$-$\beta$ Pruning)

> [!important] Quy tắc vàng Alpha–Beta
> Duy trì 2 cận trong khi duyệt DFS:
> - **$\alpha$**: giá trị tốt nhất (lớn nhất) mà **MAX** chắc chắn đạt được ở dọc đường đi từ gốc xuống hiện tại (khởi tạo $-\infty$). Chỉ cập nhật tại nút **MAX**: $\alpha \leftarrow \max(\alpha, v)$.
> - **$\beta$**: giá trị tốt nhất (nhỏ nhất) mà **MIN** chắc chắn ép được ở dọc đường đi từ gốc xuống hiện tại (khởi tạo $+\infty$). Chỉ cập nhật tại nút **MIN**: $\beta \leftarrow \min(\beta, v)$.
>
> **Điều kiện cắt tỉa ($\alpha \ge \beta$):**
> - Tại nút **MAX**: nếu giá trị $v \ge \beta \implies$ nút cha MIN phía trên chắc chắn *không bao giờ chọn* nhánh này $\implies$ **cắt ($\beta$-cutoff)** phần con còn lại của nút MAX!
> - Tại nút **MIN**: nếu giá trị $v \le \alpha \implies$ nút cha MAX phía trên chắc chắn *không bao giờ chọn* nhánh này $\implies$ **cắt ($\alpha$-cutoff)** phần con còn lại của nút MIN!

- **Kết quả:** Luôn trả về **chính xác cùng nước đi và giá trị** như Minimax chuẩn!
- **Hiệu quả phụ thuộc vào thứ tự duyệt nước đi (*Move Ordering*):**
  - Xấu nhất (thứ tự tệ nhất): vẫn tốn $O(b^m)$.
  - **Lý tưởng (tốt nhất — duyệt nước mạnh nhất trước):** giảm độ phức tạp từ $O(b^m)$ xuống **$O(b^{m/2})$** $\implies$ **tăng gấp đôi độ sâu tìm kiếm** với cùng chi phí tính toán!
  - **Nguyên tắc sắp xếp nhánh con để cắt tỉa tối đa (dạng bài thi):**
    - Tại nút **MAX**: sắp các nhánh con theo giá trị Minimax **giảm dần** (duyệt nhánh có giá trị *lớn nhất* trước để nâng cận $\alpha$ lên cao nhất ngay từ đầu).
    - Tại nút **MIN**: sắp các nhánh con theo giá trị Minimax **tăng dần** (duyệt nhánh có giá trị *nhỏ nhất* trước để hạ cận $\beta$ xuống thấp nhất ngay từ đầu).
    - *Cách làm trên đề thi cho sẵn cây:* tính trước giá trị Minimax của mọi nút trung gian, sau đó hoán đổi thứ tự trái–phải các nhánh con ở mỗi tầng theo quy tắc trên (**MAX giảm dần, MIN tăng dần**) — giá trị gốc không đổi nhưng số nút lá bị cắt đạt tối đa.
- **Cải tiến thực tế cho Game Engine (như BTL Cờ tướng):**
  - *Iterative Deepening + Transposition Table* (Zobrist Hashing lưu trạng thái đã tính).
  - *Move Ordering* (ăn quân MVV-LVA, Killer Move, History Heuristic).
  - *Quiescence Search* (tìm kiếm yên tĩnh — giải quyết *Horizon Effect* bằng cách không dừng ở thế đang ăn quân dở).
  - *Forward Pruning & Null-Move Pruning:* cắt tỉa sớm các nhánh có vẻ quá yếu ngay từ đầu; với *Null-Move*, giả sử ta "bỏ lượt" (không đi) rồi tìm kiếm nông hơn — nếu đối thủ đi hai nước liên tiếp vẫn không thể kéo giá trị xuống dưới $\beta$, ta cắt tỉa nhánh hiện tại *(lưu ý tránh dùng trong thế cờ tàn dễ dính Zugzwang)*.

### 4. Trò chơi ngẫu nhiên (Expectimax / Expectiminimax) & Trò chơi tổng quát (General Games)
- **Expectimax & Expectiminimax:** Với trò chơi có yếu tố ngẫu nhiên (xúc xắc trong Backgammon) hoặc đối thủ không tối ưu/hành động theo phân phối xác suất (Expectimax — chỉ gồm nút MAX và CHANCE): thêm **nút Ngẫu nhiên (CHANCE)** xen giữa các lượt. Giá trị nút CHANCE là **kỳ vọng**:

$$
\text{Expectiminimax}(s) = \sum_{r} P(r) \cdot \text{Expectiminimax}(\text{Result}(s, r))
$$

*(Lưu ý: $\alpha$-$\beta$ chuẩn không cắt trực tiếp được qua nút CHANCE trừ khi biết trước giới hạn chặt $[U_{\min}, U_{\max}]$ của hàm utility; ngoài ra Expectimax **nhạy cảm với biến đổi phi tuyến của hàm utility**, khác với Minimax chỉ cần thứ tự tương đối).*
- **Trò chơi tổng quát nhiều người chơi (General Games — Non-zero-sum / Multi-agent):**
  - Tổng quát hóa Minimax khi có $k \ge 2$ người chơi và tổng điểm **không nhất thiết bằng 0** (không còn thuần đối kháng).
  - Mỗi trạng thái lá lưu một **vector lợi ích** $\mathbf{u} = (u_1, u_2, \dots, u_k)$ thay vì một số vô hướng.
  - Tại lượt của người chơi $i$, tác nhân chọn nhánh con tối đa hóa thành phần $u_i$ của chính mình (cả vector của nhánh đó được truyền ngược lên trên).
  - *Hệ quả:* có thể tự nhiên xuất hiện hành vi **hợp tác hoặc liên minh tạm thời** giữa các tác nhân; và **không áp dụng được cắt tỉa $\alpha$-$\beta$** vì lợi ích của người chơi này tăng không đồng nghĩa lợi ích của người kia giảm.

### 5. Monte Carlo Tree Search (MCTS) & UCT
Giải pháp thay thế Minimax cho trò chơi có **nhân tố rẽ nhánh cực lớn** (Cờ vây Go $b \approx 250$) hoặc khó viết hàm đánh giá tĩnh $\text{Eval}(s)$:
- Xây dựng **cây tìm kiếm bất đối xứng** (tập trung vào nhánh hứa hẹn) dựa trên mô phỏng ngẫu nhiên (*rollout/playout*).
- Mỗi nút $v$ lưu số lần thăm $N(v)$ và tổng phần thưởng tích lũy $W(v)$.

```mermaid
flowchart LR
    S["1. Selection: Dùng UCB1 chọn con từ gốc xuống nút chưa mở rộng hết"] --> E["2. Expansion: Thêm 1 nút con mới chưa thử"]
    E --> Sim["3. Simulation (Rollout): Chơi thử tới trạng thái kết thúc -> kết quả z"]
    Sim --> B["4. Backpropagation: Cập nhật N(v) += 1, W(v) += z ngược lên gốc"]
```

#### Công thức chọn con UCB1 (Upper Confidence Bound for Trees — UCT)
Tại bước Selection, chọn con $v_i$ của nút cha $v$ tối đa hóa:

$$
\text{UCB1}(v_i) = \frac{W(v_i)}{N(v_i)} + C \sqrt{\frac{\ln N(v)}{N(v_i)}}
$$

- **Thành phần 1 ($\frac{W(v_i)}{N(v_i)}$ — Exploitation / Khai thác):** ưu tiên nhánh có tỷ lệ thắng trung bình cao.
- **Thành phần 2 ($C \sqrt{\frac{\ln N(v)}{N(v_i)}}$ — Exploration / Khám phá):** ưu tiên nhánh ít được thăm để không bỏ sót nước hay ($C$ thường chọn $\sqrt{2}$ hoặc điều chỉnh theo thực nghiệm).
- **Quyết định cuối cùng tại gốc:** thường chọn nước đi có **số lần thăm $N$ lớn nhất** (*robust child*) hoặc điểm trung bình cao nhất.

---

## Liên kết & Tự kiểm tra

- Ghi chú sách & BTL trong vault: [[C4]], [[btl/Minimax + Alpha-Beta|BTL - Minimax + Alpha-Beta]], [[btl/mcts|BTL - MCTS + UCT]], [[sách/Monte Carlo Tree Search + Upper Confidence Bounds|Sách - MCTS + UCT]], [[on tap btl ttnt/engine ai|Engine AI Cờ tướng]]
- Trước đó: [[Bài 3 - Tìm kiếm Heuristic, Tối ưu và Cực trị cục bộ]] | Tiếp theo: [[Bài 5 - Logic mệnh đề và Logic vị từ cấp một (FOL)]]

### Câu hỏi tự kiểm tra nhanh
1. Trong CSP, phân biệt **AC-3** và **Forward Checking**; sau khi thu hẹp miền $D_i$ của biến $X_i$, tại sao AC-3 phải đưa lại các cung $(X_k, X_i)$ với $X_k \neq X_j$ vào hàng đợi?
2. Tại sao thứ tự duyệt các nút con lại ảnh hưởng quyết định đến số nhánh bị cắt trong thuật toán **Alpha–Beta**, và tốc độ tăng sâu tối đa đạt được là bao nhiêu?
3. Giải thích ý nghĩa cân bằng **Exploitation vs Exploration** của hai số hạng trong công thức **UCB1** của MCTS.
