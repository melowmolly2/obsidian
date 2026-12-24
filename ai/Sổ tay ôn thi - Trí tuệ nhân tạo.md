---
tags:
  - AI
  - CheatSheet
  - Exam-Prep
  - VNU-UET
---

# Sổ tay ôn thi — Trí tuệ nhân tạo (Cheat Sheet & Quy trình giải nhanh)

> [!abstract] Mục đích sổ tay
> Tổng hợp toàn bộ **bảng tra cứu thuật toán**, **công thức bắt buộc nhớ**, **quy trình giải các dạng bài tự luận điển hình** trong đề thi Trí tuệ nhân tạo (VNU-UET — Đinh Mạnh Tường & AIMA 4e) và **bẫy sai kinh điển**.

← Quay lại [[MOC - Trí tuệ nhân tạo]] | Luyện tập: [[Bài tập tiêu biểu - Trí tuệ nhân tạo]]

---

## 1. Bảng tra cứu độ phức tạp & tính chất các thuật toán Tìm kiếm

Ký hiệu: $b$ = nhân tố rẽ nhánh, $d$ = độ sâu nghiệm nông nhất, $m$ = độ sâu tối đa cây, $C^*$ = chi phí nghiệm tối ưu, $\epsilon > 0$ = chi phí bước dương nhỏ nhất.

| Thuật toán | Hàm / Cấu trúc | Completeness | Optimality | Time | Space |
|---|---|---|---|---|---|
| **BFS** | FIFO Queue | Có$^a$ | Có (chi phí $= 1$) | $O(b^d)$ | $O(b^d)$ |
| **UCS** | Min-Heap theo $g(n)$ | Có$^{a,b}$ | Có$^b$ | $O(b^{1+\lfloor C^*/\epsilon\rfloor})$ | $O(b^{1+\lfloor C^*/\epsilon\rfloor})$ |
| **DFS** *(Tree / Graph)* | LIFO Stack | Không / Có$^c$ | Không | $O(b^m)$ | $O(bm)$ / $O(\|V\|)$ |
| **DLS** | Stack + giới hạn $l$ | Nếu $l \ge d$ | Không | $O(b^l)$ | $O(bl)$ |
| **IDS** | Lặp DLS $l=0,1,\dots$ | Có$^a$ | Có (chi phí $= 1$) | $O(b^d)$ | **$O(bd)$** |
| **Bidirectional** | 2 BFS gặp nhau | Có$^a$ | Có (chi phí $= 1$) | $O(b^{d/2})$ | $O(b^{d/2})$ |
| **Greedy Best-First** | $f(n) = h(n)$ | Không / Có$^c$ | Không | $O(b^m)$ | $O(b^m)$ |
| **$A^*$** | $f(n) = g(n) + h(n)$ | Có$^{a,b}$ | **Tree:** $h$ admissible<br>**Graph:** $h$ consistent | Hàm mũ theo sai số $h$ | $O(b^d)$ |
| **IDA\*** / **RBFS** | Cắt theo ngưỡng $f$ | Có$^{a,b}$ | Có ($h$ admissible) | Khác nhau tùy phân bố $f$ | **$O(bd)$** |
| **Minimax** | Cây 2 người MAX/MIN | Có (cây hữu hạn) | Có (đối thủ tối ưu) | $O(b^m)$ | $O(bm)$ |
| **Alpha–Beta** | Minimax + $(\alpha, \beta)$ | Có | Có | **Xấu:** $O(b^m)$<br>**Tốt:** **$O(b^{m/2})$** | $O(bm)$ |

*$^a b$ hữu hạn; $^b$ chi phí bước $\ge \epsilon > 0$; $^c$ không gian hữu hạn.*

---

## 2. Công thức cốt lõi bắt buộc thuộc

| Chủ đề | Công thức then chốt |
|---|---|
| **$A^*$ Heuristic** | **Admissible:** $0 \le h(n) \le h^*(n)$. **Consistent:** $h(n) \le c(n, a, n') + h(n')$. |
| **Simulated Annealing** | Chấp nhận bước xấu ($\Delta E < 0$) với xác suất $P = \exp(\Delta E / T)$. |
| **MCTS (UCB1)** | $\text{UCB1}(v_i) = \dfrac{W(v_i)}{N(v_i)} + C \sqrt{\dfrac{\ln N(v)}{N(v_i)}}$ |
| **Độ tin cậy (MYCIN CF)** | Cùng dương: $CF_1 + CF_2 - CF_1 CF_2$; Cùng âm: $CF_1 + CF_2 + CF_1 CF_2$; Trái dấu: $\dfrac{CF_1 + CF_2}{1 - \min(\|CF_1\|, \|CF_2\|)}$. |
| **Mạng Bayes** | $P(X_1,\dots,X_n) = \prod_i P(X_i \mid \text{Parents}(X_i))$. Trên polytree: $P(X \mid E) = \alpha P(E^- \mid X) P(X \mid E^+)$. |
| **Quyết định & VPI** | $EU(a \mid \mathbf{e}) = \sum_{s'} P(s' \mid a, \mathbf{e}) U(s')$; $VPI(E_j) = \sum_k P(e_{jk} \mid \mathbf{e}) EU(\alpha_{e_{jk}} \mid \mathbf{e}, e_{jk}) - EU(\alpha \mid \mathbf{e}) \ge 0$. |
| **MDP Bellman** | **Kỳ vọng:** $V^\pi(s) = \sum_a \pi(a \mid s) \sum_{s'} P(s' \mid s, a)\big[R(s,a,s') + \gamma V^\pi(s')\big]$; $\|V^\pi(s)\| \le \dfrac{R_{\max}}{1-\gamma}$<br>**Tối ưu:** $U(s) = R(s) + \gamma \max_a \sum_{s'} P(s' \mid s, a) U(s')$ |
| **Alpha–Beta Ordering** | **MAX:** sắp con theo giá trị **giảm dần**; **MIN:** sắp con **tăng dần** $\implies O(b^{m/2})$ |
| **Naive Bayes (Add-$\alpha$)** | $P(w_i \mid c) = \dfrac{\text{count}_i + \alpha}{\text{total}_c + \alpha V}$; chọn $\arg\max_c\big(\log P(c) + \sum x_i \log P(w_i \mid c)\big)$ |
| **SVM $n$ lớp** | **OvR:** $n$ bộ (chọn $\max_k f_k(x)$); **OvO:** $\dfrac{n(n-1)}{2}$ bộ (bỏ phiếu đa số); nhanh vì chỉ dùng **Support Vectors** ($\alpha_i > 0$) |
| **MLP Softmax + CE Backprop** | $\delta^{(2)} = \hat{\mathbf{Y}} - \mathbf{Y}$; $\nabla_{\mathbf{W}^{(2)}} = \frac{1}{m}\delta^{(2)}\mathbf{A}^{(1)\top}$; $\delta^{(1)} = (\mathbf{W}^{(2)\top}\delta^{(2)}) \odot g'(\mathbf{Z}^{(1)})$ |
| **Mạng tuyến tính ($f(x)=kx$)** | $a^{(L)} = W_{\text{eff}} x + b_{\text{eff}}$ với $W_{\text{eff}} = k^L W^{(L)}\cdots W^{(1)}$; $\operatorname{rank}(W_{\text{eff}}) \le \min_l \dim(a^{(l)})$ |
| **Reverse-mode AD** | $\mathcal{L}:\mathbb{R}^n \to \mathbb{R}^m$ ($n \gg m = 1$): **$O(m) = O(1)$** lượt (1 xuôi + 1 ngược), tính VJP $\mathbf{v}^\top J$; *Forward-mode:* $O(n)$ |
| **MAP & $L_2$ (Ridge)** | Gaussian prior $\mathbf{w} \sim \mathcal{N}(\mathbf{0}, \tau^2 I)$, nhiễu $\sigma^2 \implies \lambda_{\text{SSE}} = \sigma^2/\tau^2$ ($\lambda_{\text{MSE}} = \sigma^2/(N\tau^2)$) |
| **KL Divergence & MLE** | $D_{\text{KL}}(p_{\text{data}} \| p_{\text{model}}) = -H(p_{\text{data}}) - \mathbb{E}[\log p_{\text{model}}]$ $\implies \min D_{\text{KL}} \iff \min \text{NLL} \iff \text{MLE}$ |
| **Đánh giá hiệu năng ML** | **Bootstrap:** $(1-1/n)^n \approx 36{,}8\%$ test, $63{,}2\%$ train \| **MAE:** $\frac{1}{\|D\|}\sum\|d(x)-o(x)\|$ \| $P=\frac{TP}{TP+FP}$, $R=\frac{TP}{TP+FN}$, $F_1=\frac{2PR}{P+R}$ |
| **Đạo đức AI (UET 2026)** | **3C:** Clarity–Control–Critical \| **AAI:** Autonomy–Adaptability–Interaction \| **ART:** Accountability–Responsibility–Transparency \| **Luật AI:** 134/2025/QH15 |
| **Kéo theo mờ** | **Dienes–Rescher:** $\max(1-\mu_A, \mu_B)$ \| **Lukasiewicz:** $\min(1, 1-\mu_A+\mu_B)$ \| **Zadeh:** $\max(1-\mu_A, \min(\mu_A,\mu_B))$ \| **Mamdani:** $\min(\mu_A, \mu_B)$ |
| **Modus Ponens mờ** | $\mu_{B'}(y) = \max_{x \in U} \min\big(\mu_{A'}(x), \mu_R(x, y)\big)$ |
| **Khử mờ Trọng tâm** | $y^* = \dfrac{\sum_j v_j \mu_{B'}(v_j)}{\sum_j \mu_{B'}(v_j)}$ |
| **Decision Tree** | $H(S) = -\sum_k p_k \log_2 p_k$, $\; IG(S, A) = H(S) - \sum_v \dfrac{\|S_v\|}{\|S\|} H(S_v)$ |
| **Q-Learning vs SARSA** | **Q-Learning:** $Q(s,a) \leftarrow Q(s,a) + \alpha(r + \gamma \max_{a'} Q(s',a') - Q(s,a))$<br>**SARSA:** $Q(s,a) \leftarrow Q(s,a) + \alpha(r + \gamma Q(s',a') - Q(s,a))$ |

---

## 3. Quy trình giải nhanh 11 dạng bài tự luận kinh điển

### Dạng 1: Trace thuật toán Tìm kiếm (BFS / DFS / UCS / Greedy / $A^*$ / Branch & Bound)
1. Vẽ bảng gồm các cột: **Bước | Đỉnh đang xét (`pop`) | Đỉnh kề sinh mới | Hàng đợi `OPEN` (kèm $g, h, f$) | Tập `CLOSED`**.
2. Kiểm tra kỹ yêu cầu đề: **Tree Search** hay **Graph Search**; thứ tự đẩy vào `OPEN` (thường theo bảng chữ cái nếu hòa).
3. **Bẫy chết người:** Với **UCS / $A^*$**, tuyệt đối **không** dừng ngay khi vừa sinh ra nút đích đưa vào `OPEN` — chỉ dừng khi **đỉnh đích được lấy ra (`pop`) khỏi `OPEN`**!
4. **Kiểm tra & sửa $h(n)$ khi vi phạm Admissible / Consistent:** Tính khoảng cách thực ngắn nhất $h^*(u)$ từ từng đỉnh đến đích (chạy ngược từ đích); nếu đỉnh $u$ có $h(u) > h^*(u)$ thì **không admissible** (và cũng không consistent), chỉ cần hạ $h(u) \le h^*(u)$ (chẳng hạn $h(u) = h^*(u)$) rồi kiểm tra lại bất đẳng thức tam giác $h(u) \le c(u, v) + h(v)$ trên các cạnh kề trước khi chạy $A^*$.

### Dạng 2: Giải CSP bằng AC-3 + Backtracking (MRV, Degree, LCV)
1. Liệt kê miền ban đầu $D_i$ của mọi biến; đẩy mọi cung có hướng $(X_i, X_j)$ vào hàng đợi `AC-3`.
2. Mỗi lần `Revise(Xi, Xj)` xóa bớt giá trị khỏi $D_i$, nhớ đẩy lại mọi cung $(X_k, X_i)$ với $X_k \neq X_j$.
3. Nếu còn biến chưa đơn trị: chọn biến ít giá trị nhất (**MRV**), hòa thì xét nhiều ràng buộc nhất (**Degree**), thử giá trị ít làm hẹp miền láng giềng nhất (**LCV**), rồi chạy **Forward Checking**.

### Dạng 3: Cắt tỉa Alpha–Beta ($\alpha$-$\beta$) & Sắp xếp nhánh (Move Ordering)
1. Ghi rõ loại tầng (**MAX** / **MIN**) và khởi tạo gốc $(\alpha = -\infty, \beta = +\infty)$.
2. Khi đi **xuống** con: truyền nguyên $(\alpha, \beta)$ hiện tại của cha xuống con.
3. Khi con **trả giá trị $v$ lên** cha:
   - Nếu cha là **MAX**: cập nhật $v_{\text{node}} = \max(v_{\text{node}}, v)$, rồi $\alpha \leftarrow \max(\alpha, v_{\text{node}})$. Nếu **$\alpha \ge \beta$** $\implies$ **Cắt ($\beta$-cut)** các con còn lại của nút MAX này!
   - Nếu cha là **MIN**: cập nhật $v_{\text{node}} = \min(v_{\text{node}}, v)$, rồi $\beta \leftarrow \min(\beta, v_{\text{node}})$. Nếu **$\alpha \ge \beta$** $\implies$ **Cắt ($\alpha$-cut)** các con còn lại của nút MIN này!
4. Gạch chéo rõ ràng trên hình những nhánh không duyệt tới và ghi nhãn `cắt α` / `cắt β`.
5. **Nếu đề hỏi sắp xếp lại thứ tự nút để cắt tỉa nhiều hơn (*Move Ordering*):** tính giá trị Minimax của từng nút con, rồi xếp lại từ trái sang phải theo quy tắc **nút MAX xếp con giảm dần, nút MIN xếp con tăng dần**.

### Dạng 4: Chuẩn hóa FOL sang CNF & Chứng minh Phân giải bác bỏ
1. Viết KB thành tập câu FOL chuẩn; **nhớ phủ định $\neg(\text{Kết luận})$** trước khi đưa vào chuẩn hóa! *(Cẩn thận bẫy kết luận dạng hội: phủ định của $T \land U$ là **1 câu tuyển duy nhất** $\neg T \lor \neg U$, tuyệt đối KHÔNG tách thành 2 câu riêng lẻ $\neg T$ và $\neg U$).*
2. Đổi $\Leftrightarrow, \Rightarrow$, đẩy $\neg$ vào sát vị từ, chuẩn hóa biến riêng từng câu.
3. **Skolem hóa cẩn thận:** $\exists y$ không nằm trong $\forall \to$ hằng mới $c$; $\exists y$ nằm trong phạm vi $\forall x_1,\dots,x_k \to$ hàm mới $f(x_1,\dots,x_k)$.
4. Bỏ $\forall$, phân phối $\lor$ qua $\land$, tách thành các câu tuyển độc lập và **đổi tên biến giữa các câu để không trùng tên**.
5. Phân giải từng cặp, **ghi rõ phép thế MGU $\theta$** ở mỗi bước cho đến khi ra **$\square$ (câu rỗng)**.

### Dạng 5: Suy diễn trên Mạng Bayes (D-separation & Truyền tin / Variable Elimination)
1. Kiểm tra độc lập ($X \perp Y \mid E$): liệt kê **tất cả** đường đi vô hướng nối $X$ và $Y$; lưu ý bộ ba **V-structure ($A \to B \leftarrow C$)** chỉ **chặn** khi *cả $B$ lẫn mọi con cháu của $B$ đều KHÔNG nằm trong $E$*!
2. Tính $P(X \mid E)$:
   - Trên mạng nhỏ/đa kết nối: dùng tích các CPT (đã thay giá trị bằng chứng) và **loại bỏ dần biến ẩn** (Variable Elimination), chuẩn hóa $\alpha$ ở bước cuối cùng!
   - Trên cây/polytree (ĐMT Ch 10): tách bằng chứng $E = E^+ \cup E^-$, tính hỗ trợ nguyên nhân từ gốc xuống và hỗ trợ chẩn đoán từ lá lên rồi nhân $\alpha P(E^- \mid X) P(X \mid E^+)$.

### Dạng 6: Lý thuyết quyết định & MDP
1. **Cây quyết định & VPI:** Tính $EU$ tại mỗi nhánh quyết định, chọn $\max$; để tính $VPI(E_j)$, giả định quan sát được từng giá trị $e_{jk}$, tính $EU$ tối ưu mới cho từng nhánh $e_{jk}$, lấy trung bình có trọng số $P(e_{jk})$, rồi trừ đi $EU$ ban đầu (không thông tin).
2. **Value Iteration (MDP):** lập bảng giá trị $U_0(s), U_1(s), U_2(s), \dots$ theo từng vòng lặp; ở mỗi trạng thái $s$ tính tổng $\sum P(s' \mid s, a) U_k(s')$ cho *từng* hành động $a$, lấy $\max_a$, nhân $\gamma$ rồi cộng $R(s)$.

### Dạng 7: Bài tập Logic mờ & Hệ mờ
1. Lập **ma trận quan hệ mờ $R$** kích thước $|U| \times |V|$ theo đúng công thức đề hỏi (Mamdani / Zadeh / Lukasiewicz / Dienes–Rescher).
2. Tính $B' = A' \circ R$: nhân dòng $A'$ với từng cột của $R$ theo quy tắc **$\max_x \min(\mu_{A'}(x), \mu_R(x, y))$**.
3. Nếu đề yêu cầu **Khử mờ**: áp dụng **COG** ($y^* = \frac{\sum v_j \mu_{B'}(v_j)}{\sum \mu_{B'}(v_j)}$) hoặc **MOM** (trung bình các $v$ đạt $\max \mu_{B'}$).

### Dạng 8: Chứng minh phương trình Bellman cho $V^\pi(s)$ & $Q^\pi(s, a)$
1. Nêu giả thiết MDP dừng, $\mathcal{S}, \mathcal{A}$ rời rạc, $\gamma \in [0, 1)$, phần thưởng bị chặn (chuỗi $G_t$ hội tụ tuyệt đối) và định nghĩa $V^\pi(s) = \mathbb{E}_\pi[G_t \mid S_t = s]$, $R(s, a, s') = \mathbb{E}[R_{t+1} \mid S_t = s, A_t = a, S_{t+1} = s']$.
2. Tách đệ quy $G_t = R_{t+1} + \gamma G_{t+1}$ bằng cách đổi chỉ số $j = k - 1$.
3. Áp dụng quy tắc kỳ vọng toàn phần theo hành động $A_t = a$ (trọng số $\pi(a \mid s)$) và trạng thái kế tiếp $S_{t+1} = s'$ (trọng số $P(s' \mid s, a)$).
4. Tách kỳ vọng theo tính tuyến tính; rút gọn số hạng đầu thành $R(s, a, s')$ và số hạng sau thành $\gamma V^\pi(s')$ nhờ **tính chất Markov** và **tính dừng** (*stationarity*).

### Dạng 9: Thiết kế MLP, Mạng tuyến tính & Reverse-mode Automatic Differentiation
1. **Chứng minh suy biến tuyến tính ($f(x) = kx$):** Biểu diễn tường minh 2 tầng đầu $a^{(2)} = k^2 W^{(2)} W^{(1)} x + (k^2 W^{(2)} b^{(1)} + k b^{(2)})$, quy nạp cho $L$ tầng; nhớ nêu 3 hệ quả: mất phi tuyến (không giải được XOR), suy biến $k = 0$ và **low-rank bottleneck** ($\operatorname{rank}(W_{\text{eff}}) \le \min_l \dim(a^{(l)})$).
2. **Thiết kế MLP & Backpropagation vector hóa:** Xác định rõ kích thước từng tầng (flatten ảnh $H \times W \to H \cdot W$ nút vào, tầng ẩn dùng **ReLU**, tầng ra đa lớp dùng **Softmax + Cross-Entropy**), đếm tổng tham số $\sum (n_{\text{in}} \cdot n_{\text{out}} + n_{\text{out}})$, rồi viết 3 bước Forward $\to$ Backward ($\delta^{(2)} = \hat{\mathbf{Y}} - \mathbf{Y}$, $\delta^{(1)} = (\mathbf{W}^{(2)\top}\delta^{(2)}) \odot \mathbb{I}(\mathbf{Z}^{(1)} > 0)$) $\to$ Update SGD/Adam.
3. **Giải thích & tính tay Reverse-mode AD:** Nêu rõ $n \gg m = 1$ nên số lượt truyền là $O(m) = O(1)$ (1 forward + 1 backward), tái sử dụng nút trung gian theo quy hoạch động, dùng VJP ($\mathbf{v}^\top J$), chính xác *machine precision*, và so sánh nhanh với Forward-mode / Numerical / Symbolic AD. Khi tính tay: ghi giá trị từng nút từ trái sang phải (*forward*), rồi lan ngược $\bar{v} = \partial L / \partial v$ từ $\bar{L} = 1$ và **cộng dồn** nếu một biến rẽ ra nhiều nhánh.

### Dạng 10: Phân tích tình huống Đạo đức AI (Chatbot LLM / ChatGPT / AI Agent)
1. Bám sát khung 3 bước cho từng khía cạnh: **(a) Rủi ro cụ thể gắn với loại dữ liệu của bài** $\to$ **(b) Đối tượng chịu ảnh hưởng** $\to$ **(c) Biện pháp kỹ thuật + quy trình con người**.
2. Với **Chatbot hỏi đáp LLM** (vd: tuyển sinh): ưu tiên 5 ý **Quyền riêng tư**, **Độ tin cậy / chống ảo giác bằng RAG trích nguồn**, **Công bằng / không thiên vị**, **Minh bạch (khai báo là AI)** và **Trách nhiệm giải trình + *human-in-the-loop***. Với **ChatGPT / LLM tổng quát**: bổ sung **bản quyền dữ liệu (IP)**, **lạm dụng tạo sinh** (đạo văn, tin giả, mã độc) và **tác động việc làm/môi trường**.
3. Với **AI Agent tự động xếp hạng/quyết định**: lồng ghép khung UET 2026 (**3C**, **AAI**, **ART**), ví dụ *King Midas / Model Drift* và **3 luật Việt Nam (2024–2026)**: *Luật Dữ liệu*, *Luật Bảo vệ dữ liệu cá nhân*, *Luật Trí tuệ nhân tạo*.

### Dạng 11: Phân lớp Naive Bayes (Multinomial Add-$\alpha$ & Categorical) & SVM đa lớp
1. **Multinomial Naive Bayes (văn bản):** Lập từ điển và đếm chính xác **$V$ (số từ phân biệt trên toàn tập huấn luyện)**; tính tiên nghiệm $P(c) = N_c / N$ và tổng số lượt từ $\text{total}_c$ của từng lớp. Tính $P(w_i \mid c) = \dfrac{\text{count}(w_i, c) + \alpha}{\text{total}_c + \alpha V}$, rồi nhân hoặc cộng $\log$ để so sánh (bỏ qua $P(X)$ ở mẫu số).
2. **Categorical Naive Bayes (bảng rời rạc):** Đếm $P(c)$ và từng xác suất điều kiện $P(x_j = v \mid c) = \text{count}(x_j = v, c) / \text{count}(c)$; nếu có ô bằng $0$ hoặc đề yêu cầu làm trơn thì cộng $\alpha$ ở tử và $\alpha |V_j|$ ở mẫu.
3. **So sánh SVM vs Naive Bayes & SVM $n$ lớp:** Nêu rõ *Discriminative* vs *Generative*, giải thích SVM suy luận nhanh do chỉ tổng trên **Support Vectors** ($\alpha_i > 0$), và phân biệt **OvR** ($n$ bộ, chọn $\max f_k$) với **OvO** ($\frac{n(n-1)}{2}$ bộ, bỏ phiếu đa số).

---

## 4. Checklist bẫy sai kinh điển trước giờ nộp bài

- [ ] **UCS / $A^*$:** Đã kiểm tra đích lúc *pop khỏi Priority Queue* chưa, hay lỡ dừng lúc vừa push vào? Nếu đề bảo sửa $h(n)$, đã kiểm tra lại $h(u) \le h^*(u)$ cho **mọi đỉnh** chưa?
- [ ] **Alpha–Beta & Move Ordering:** Có lỡ cập nhật $\alpha$ ở nút MIN hoặc cập nhật $\beta$ ở nút MAX không? (Nhớ: **MAX cập nhật $\alpha$, MIN cập nhật $\beta$**, cắt khi $\alpha \ge \beta$). Khi sắp lại cây để cắt tối đa: **MAX giảm dần, MIN tăng dần**.
- [ ] **Phủ định kết luận hội trong Phân giải:** $\neg(T \land U) \equiv \neg T \lor \neg U$ là **1 câu tuyển duy nhất** — tuyệt đối không tách thành 2 câu riêng lẻ!
- [ ] **Skolem hóa:** Nếu $\exists y$ nằm sau $\forall x$, có quên đưa biến $x$ vào đối số của hàm Skolem $f(x)$ không?
- [ ] **FOL Phân giải:** Đã đổi tên biến rời nhau giữa hai câu tuyển trước khi hợp nhất chưa? Có vi phạm **Occur Check** ($x = f(x)$) không?
- [ ] **Logic câu chữ:** Có viết nhầm $\forall x (P(x) \land Q(x))$ thay vì $\forall x (P(x) \Rightarrow Q(x))$ không?
- [ ] **Mạng Bayes D-separation:** Đã kiểm tra *con cháu* của nút hội tụ V-structure có nằm trong tập bằng chứng $E$ hay không chưa?
- [ ] **Logic mờ:** Phân biệt kỹ dấu $+$ trong ký hiệu Zadeh (liệt kê phần tử tập mờ) với phép cộng đại số!
- [ ] **MDP Bellman:** Đề hỏi $R(s, a, s')$ hay $R(s)$? Khi chứng minh $V^\pi(s)$ đã ghi rõ điều kiện hội tụ ($\gamma \in [0, 1)$, phần thưởng bị chặn), **tính chất Markov** và **tính dừng** chưa?
- [ ] **Naive Bayes (Add-$\alpha$):** Đã đếm đúng số từ phân biệt **$V$** (tính chung cả hai lớp) và cộng **$\alpha V$** ở mẫu số chưa? Với văn bản dài nhớ dùng **$\log$** để tránh *underflow*!
- [ ] **Mạng tuyến tính ($f(x)=kx$) & MLP:** Đã nhắc cả trường hợp biên $k = 0$ và **low-rank bottleneck** chưa? Khi đếm tham số MLP đã cộng đủ **bias** của cả tầng ẩn lẫn tầng ra chưa?
- [ ] **Reverse-mode AD:** Đừng nhầm với *backpropagation* của MCTS! Khi tính tay nhớ **cộng dồn đạo hàm** từ tất cả các nhánh đi ra khỏi cùng một biến ($\bar{x} = \sum \bar{v}_i \frac{\partial v_i}{\partial x}$).
- [ ] **Đạo đức AI (Chatbot/LLM):** Đã nêu rõ rủi ro **ảo giác (*hallucination*) / dữ liệu lỗi thời**, giải pháp **RAG trích nguồn gốc** và kênh **chuyển sang con người thật** thay vì trả lời chung chung chưa?
