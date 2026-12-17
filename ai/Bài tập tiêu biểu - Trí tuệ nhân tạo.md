---
tags:
  - AI
  - tri-tue-nhan-tao
  - practice
  - exercises
  - VNU-UET
  - AIMA4e
---

# Bài tập tiêu biểu — Trí tuệ nhân tạo (`INT3401E`)

> [!abstract] Hướng dẫn tự luyện
> Bộ **21 bài tập tự luận tiêu biểu** bao phủ trọn vẹn chương trình **Trí tuệ nhân tạo** (VNU-UET — PGS.TS. Đinh Mạnh Tường & *AIMA 4e*): từ PEAS, Trace thuật toán Tìm kiếm mù & $A^*$, Tìm kiếm cục bộ/GA, CSP (`AC-3` + Backtracking), Cắt tỉa Alpha–Beta & **Move Ordering**, Phân giải Logic mệnh đề (gồm kết luận dạng hội) & FOL (`Skolem` + `Unify`), Hệ luật `For_chain` & Độ tin cậy `MYCIN CF`, Mạng Bayes (`D-separation` & Suy diễn chính xác), Lý thuyết quyết định (`VPI` & `MDP Value Iteration`), Logic mờ (`GMP` & Khử mờ trọng tâm) đến **Học máy / Học sâu / Học tăng cường** (`Entropy/IG`, `Naive Bayes` Add-1 & Categorical, `SVM` vs NB / $n$ lớp, `MAP–L2`, `Q-Learning/SARSA`, thiết kế `MLP` & `Backpropagation` vector hóa, `Reverse-mode AD`) và **Đạo đức AI** (UET 2026: `AAI`, `ART`, *King Midas* & pháp lý Việt Nam). Tự giải ra giấy trước khi bấm mở **`> Đáp án & Hướng dẫn giải chi tiết`**.

← Quay lại [[MOC - Trí tuệ nhân tạo]] | Tra cứu nhanh: [[Sổ tay ôn thi - Trí tuệ nhân tạo]]

---

### Bài 1 (Bài 1 — Thiết kế PEAS & Phân loại 7 thuộc tính môi trường)
Xét bài toán thiết kế **Tác nhân xe taxi tự hành (Autonomous Taxi)** hoạt động trong đô thị hỗn hợp.
1. Hãy đặc tả đầy đủ khung **PEAS** (*Performance, Environment, Actuators, Sensors*).
2. Phân loại **7 thuộc tính môi trường** theo *AIMA 4e* và giải thích ngắn gọn từng thuộc tính.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 1
> 1. **Đặc tả PEAS:**
>    - **P (Performance Measure):** An toàn tuyệt đối (không va chạm, tuân thủ luật giao thông), đến đúng điểm đón/trả khách, tối thiểu hóa thời gian di chuyển & tiêu thụ nhiên liệu, tạo sự êm ái cho hành khách.
>    - **E (Environment):** Đường phố đô thị, ngã tư, đèn tín hiệu, các phương tiện khác, người đi bộ, thời tiết (mưa, sương mù), công trường thi công.
>    - **A (Actuators):** Vô-lăng đánh lái, chân ga, hệ thống phanh, đèn xi-nhan, còi, màn hình/loa giao tiếp hành khách.
>    - **S (Sensors):** Camera đa góc, LiDAR, Radar, GPS, cảm biến quán tính IMU, công-tơ-mét, micro/cảm biến trong cabin.
> 2. **7 thuộc tính môi trường:**
>    - **Quan sát không đầy đủ (*Partially Observable*):** Cảm biến không thể nhìn xuyên vật cản hoặc biết trước ý định người đi bộ.
>    - **Ngẫu nhiên (*Stochastic*):** Diễn biến giao thông, thời tiết, hành vi xe khác không thể dự đoán tất định 100%.
>    - **Tuần tự (*Sequential*):** Quyết định rẽ hay phanh hiện tại ảnh hưởng trực tiếp tới vị trí và trạng thái tiếp theo.
>    - **Động (*Dynamic*):** Trong lúc xe đang tính toán, các phương tiện khác vẫn liên tục di chuyển.
>    - **Liên tục (*Continuous*):** Tọa độ, vận tốc, góc lái và thời gian biến thiên liên tục.
>    - **Đa tác nhân (*Multi-agent*):** Tương tác cả hợp tác (nhường đường, giữ làn) lẫn cạnh tranh (tranh làn ở ngã tư) với các tài xế khác.
>    - **Chưa biết trước hoàn toàn (*Partially Known*):** Luật giao thông là biết trước (*Known*), nhưng điều kiện mặt đường đột xuất hay tắc đường cục bộ chưa biết trước.

---

### Bài 2 (Bài 2 — Trace thuật toán Tìm kiếm mù: BFS & UCS)
Cho đồ thị có hướng, có trọng số với đỉnh xuất phát **$S$**, đỉnh đích **$G$**, và danh sách cung có hướng (thứ tự sinh kề theo bảng chữ cái):
- $S \to A \;(2), \quad S \to B \;(5)$
- $A \to C \;(2), \quad A \to D \;(4)$
- $B \to D \;(1), \quad B \to G \;(6)$
- $C \to G \;(8), \quad D \to G \;(2)$

Hãy thực hiện **Graph Search** (có tập `CLOSED`) từ $S$ đến $G$ theo:
1. **BFS (Tìm kiếm theo chiều rộng)**.
2. **UCS (Tìm kiếm chi phí đều)**.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 2
> 1. **BFS (Graph Search — dừng ngay khi lấy đích ra hoặc kiểm tra đích khi sinh; xét theo chuẩn pop khỏi hàng đợi FIFO `OPEN`):**
>    - Bước 0: `OPEN = [S]`, `CLOSED = {}`.
>    - Bước 1: Pop `S` $\to$ sinh `A, B`. `OPEN = [A, B]`, `CLOSED = {S}`.
>    - Bước 2: Pop `A` $\to$ sinh `C, D`. `OPEN = [B, C, D]`, `CLOSED = {S, A}`.
>    - Bước 3: Pop `B` $\to$ `D` đã có trong `OPEN`, sinh `G`. `OPEN = [C, D, G]`, `CLOSED = {S, A, B}`.
>    - Bước 4: Pop `C` $\to$ `G` đã có trong `OPEN`. `OPEN = [D, G]`, `CLOSED = {S, A, B, C}`.
>    - Bước 5: Pop `D` $\to$ `G` đã có trong `OPEN`. `OPEN = [G]`, `CLOSED = {S, A, B, C, D}`.
>    - Bước 6: Pop `G` $\implies$ **Đạt đích!** Đường đi tìm được: $S \to B \to G$ (số bước ít nhất = $2$, tổng chi phí = $5 + 6 = 11$, **không tối ưu về chi phí**).
> 2. **UCS (Graph Search — Min-Heap theo $g(n)$, chỉ dừng khi *pop* $G$):**
>    - Bước 0: `OPEN = [(S, g=0)]`, `CLOSED = {}`.
>    - Bước 1: Pop `(S, 0)` $\to$ đẩy `(A, 2), (B, 5)`. `OPEN = [(A, 2), (B, 5)]`, `CLOSED = {S}`.
>    - Bước 2: Pop `(A, 2)` $\to$ đẩy `(C, 4), (D, 6)`. `OPEN = [(C, 4), (B, 5), (D, 6)]`, `CLOSED = {S, A}`.
>    - Bước 3: Pop `(C, 4)` $\to$ đẩy `(G, 12)`. `OPEN = [(B, 5), (D, 6), (G, 12)]`, `CLOSED = {S, A, C}`.
>    - Bước 4: Pop `(B, 5)` $\to$ đường tới `D` qua `B` có $g = 5 + 1 = 6$ (không tốt hơn $6$ hiện có, giữ nguyên); đường tới `G` qua `B` có $g = 5 + 6 = 11 < 12 \implies$ cập nhật `(G, 11)`. `OPEN = [(D, 6), (G, 11)]`, `CLOSED = {S, A, C, B}`.
>    - Bước 5: Pop `(D, 6)` $\to$ đường tới `G` qua `D` có $g = 6 + 2 = 8 < 11 \implies$ cập nhật `(G, 8)`. `OPEN = [(G, 8)]`, `CLOSED = {S, A, C, B, D}`.
>    - Bước 6: Pop `(G, 8)` $\implies$ **Đạt đích tối ưu!** Đường đi tối ưu: **$S \to A \to D \to G$** với tổng chi phí **$C^* = 8$**.

---

### Bài 3 (Bài 3 — Thuật toán $A^*$, Tính chấp nhận được & Tính nhất quán)
Dùng lại đồ thị ở Bài 2 với hàm đánh giá heuristic:
$$h(S) = 7, \quad h(A) = 6, \quad h(B) = 3, \quad h(C) = 6, \quad h(D) = 2, \quad h(G) = 0$$
1. Kiểm tra xem $h(n)$ có **chấp nhận được (*admissible*)** và **nhất quán (*consistent / monotone*)** không?
2. Chạy từng bước thuật toán **$A^*$ (Graph Search)** từ $S$ đến $G$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 3
> 1. **Kiểm tra Admissible & Consistent:**
>    - Chi phí thực tối ưu $h^*(n)$ tới $G$: $h^*(G)=0, \; h^*(D)=2, \; h^*(B)=3, \; h^*(C)=8, \; h^*(A)=6, \; h^*(S)=8$.
>      So sánh thấy $0 \le h(n) \le h^*(n)$ với mọi đỉnh $\implies$ **$h$ chấp nhận được**.
>    - Kiểm tra bất đẳng thức tam giác $h(u) \le c(u, v) + h(v)$ trên mọi cung $(u, v)$:
>      - $(S, A): 7 \le 2 + 6 = 8$ (đúng); $(S, B): 7 \le 5 + 3 = 8$ (đúng)
>      - $(A, C): 6 \le 2 + 6 = 8$ (đúng); $(A, D): 6 \le 4 + 2 = 6$ (đúng)
>      - $(B, D): 3 \le 1 + 2 = 3$ (đúng); $(B, G): 3 \le 6 + 0 = 6$ (đúng)
>      - $(C, G): 6 \le 8 + 0 = 8$ (đúng); $(D, G): 2 \le 2 + 0 = 2$ (đúng)
>      $\implies$ **$h$ nhất quán (consistent)**.
> 2. **Trace $A^*$ ($f(n) = g(n) + h(n)$):**
>    - Bước 0: `OPEN = [(S, g=0, h=7, f=7)]`, `CLOSED = {}`.
>    - Bước 1: Pop `S (f=7)` $\to$ sinh `A (g=2, h=6, f=8)`, `B (g=5, h=3, f=8)`.
>      `OPEN = [(A, 8), (B, 8)]`, `CLOSED = {S}`.
>    - Bước 2: Hòa $f=8$, ưu tiên `A` theo bảng chữ cái: Pop `A (f=8)` $\to$ sinh `C (g=4, h=6, f=10)`, `D (g=6, h=2, f=8)`.
>      `OPEN = [(B, 8), (D, 8), (C, 10)]`, `CLOSED = {S, A}`.
>    - Bước 3: Hòa $f=8$, ưu tiên `B`: Pop `B (f=8)` $\to$ sinh `G (g=11, h=0, f=11)` (`D` đã có $g=6$ bằng $5+1$ nên giữ nguyên).
>      `OPEN = [(D, 8), (C, 10), (G, 11)]`, `CLOSED = {S, A, B}`.
>    - Bước 4: Pop `D (f=8)` $\to$ cập nhật `G (g=6+2=8, h=0, f=8 < 11)`.
>      `OPEN = [(G, 8), (C, 10)]`, `CLOSED = {S, A, B, D}`.
>    - Bước 5: Pop `G (f=8)` $\implies$ **Dừng!** Đường đi tối ưu: **$S \to A \to D \to G$** ($f = g = 8$).

---

### Bài 4 (Bài 3 — Tôi luyện mô phỏng Simulated Annealing & Giải thuật di truyền GA)
1. Trong thuật toán **Simulated Annealing** tìm **cực tiểu** hàm mục tiêu $E(s)$, trạng thái hiện tại có $E(s) = 12$ và láng giềng ngẫu nhiên được chọn có $E(s') = 15$. Nếu nhiệt độ hiện tại là $T = 4{,}33$, tính xác suất chấp nhận bước di chuyển sang $s'$.
2. Cho 2 cá thể nhị phân dài $6$ bit trong **Giải thuật di truyền (GA)**: $P_1 = \texttt{101100}$ và $P_2 = \texttt{011011}$. Thực hiện lai ghép 1 điểm cắt sau bit thứ 2, sau đó đột biến bit thứ 5 (tính từ trái sang, bắt đầu từ 1) của cá thể con thứ nhất.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 4
> 1. Vì bài toán là tìm **cực tiểu**, $E(s') = 15 > E(s) = 12$ là bước đi xấu đi với độ chênh lệch năng lượng:
>    $$\Delta E = E(s) - E(s') = 12 - 15 = -3 < 0$$
>    Xác suất chấp nhận trạng thái $s'$ theo phân phối Boltzmann:
>    $$P = \exp\left(\frac{\Delta E}{T}\right) = e^{-3 / 4{,}33} \approx e^{-0{,}6928} \approx 0{,}500 \quad (50\%)$$
> 2. - Cắt sau bit thứ 2: $P_1 = \texttt{10 | 1100}$, $P_2 = \texttt{01 | 1011}$.
>    - Hai cá thể con sau lai ghép:
>      $$C_1 = \texttt{101011}, \qquad C_2 = \texttt{011100}$$
>    - Đột biến (đảo bit) tại vị trí thứ 5 của $C_1 = \texttt{1010\underline{1}1}$ cho kết quả: **$C_1' = \texttt{101001}$**.

---

### Bài 5 (Bài 4 — Bài toán thỏa mãn ràng buộc CSP: Thuật toán AC-3 & MRV)
Xét bài toán CSP tô màu 4 vùng $A, B, C, D$ với miền giá trị ban đầu:
$$D_A = \{\text{Đỏ}\}, \quad D_B = \{\text{Đỏ, Xanh}\}, \quad D_C = \{\text{Đỏ, Xanh, Vàng}\}, \quad D_D = \{\text{Xanh, Vàng}\}$$
và các ràng buộc khác màu: $A \neq B$, $A \neq C$, $B \neq C$, $B \neq D$, $C \neq D$.
Hãy chạy thuật toán **AC-3** (nhất quán cung) để thu gọn miền giá trị của tất cả các biến và kết luận nghiệm duy nhất.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 5
> Theo dõi các bước rút gọn cung quan trọng trong hàng đợi `AC-3`:
> 1. Xét cung $(B, A)$ với ràng buộc $B \neq A$: vì $D_A = \{\text{Đỏ}\}$ chỉ có 1 giá trị nên phải xóa $\text{Đỏ}$ khỏi $D_B \implies D_B = \{\text{Xanh}\}$ *(đẩy lại các cung $(C, B), (D, B)$)*.
> 2. Xét cung $(C, A)$ với $C \neq A$: xóa $\text{Đỏ}$ khỏi $D_C \implies D_C = \{\text{Xanh, Vàng}\}$.
> 3. Xét cung $(C, B)$ với $C \neq B$: vì $D_B = \{\text{Xanh}\}$, xóa $\text{Xanh}$ khỏi $D_C \implies D_C = \{\text{Vàng}\}$ *(đẩy lại cung $(D, C)$)*.
> 4. Xét cung $(D, B)$ với $D \neq B$: vì $D_B = \{\text{Xanh}\}$, xóa $\text{Xanh}$ khỏi $D_D \implies D_D = \{\text{Vàng}\}$.
> 5. Xét cung $(D, C)$ với $D \neq C$: vì $D_C = \{\text{Vàng}\}$, xóa $\text{Vàng}$ khỏi $D_D \implies D_D = \emptyset$!
> - **Kết luận:** Miền giá trị $D_D$ bị rút về rỗng ($\emptyset$), thuật toán `AC-3` phát hiện ngay **bài toán vô nghiệm** mà không cần chạy Backtracking! *(Giải thích trực quan: đồ thị $A, B, C, D$ tạo thành đồ thị đầy đủ $K_4$ nhưng chỉ dùng tối đa $3$ màu nên không tồn tại cách tô hợp lệ).*

---

### Bài 6 (Bài 4 — Tìm kiếm đối kháng: Minimax & Cắt tỉa Alpha–Beta)
Xét cây trò chơi 2 người (gốc $A$ là nút **MAX**, tầng 1 gồm $B, C, D$ là nút **MIN**, tầng 2 là các nút lá từ trái sang phải có giá trị):
- Con của $B$: $B_1 = 3, \; B_2 = 12, \; B_3 = 8$
- Con của $C$: $C_1 = 2, \; C_2 = 4, \; C_3 = 6$
- Con của $D$: $D_1 = 14, \; D_2 = 5, \; D_3 = 2$

Hãy chạy thuật toán **Cắt tỉa Alpha–Beta** từ trái sang phải, ghi rõ giá trị $(\alpha, \beta)$ tại từng nút và chỉ rõ những lá nào bị cắt tỉa.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 6
> Khởi tạo tại gốc MAX $A$: $(\alpha = -\infty, \beta = +\infty)$:
> 1. **Duyệt nhánh trái $B$ (MIN)** nhận $(\alpha = -\infty, \beta = +\infty)$:
>    - $B_1 = 3 \implies v_B = 3, \; \beta_B = \min(+\infty, 3) = 3$.
>    - $B_2 = 12 \implies v_B = \min(3, 12) = 3, \; \beta_B = 3$.
>    - $B_3 = 8 \implies v_B = \min(3, 8) = 3$.
>    - $B$ trả $3$ lên $A$ (MAX): $v_A = 3, \; \alpha_A = \max(-\infty, 3) = 3$.
> 2. **Duyệt nhánh giữa $C$ (MIN)** nhận từ $A$: $(\alpha = 3, \beta = +\infty)$:
>    - $C_1 = 2 \implies v_C = 2, \; \beta_C = \min(+\infty, 2) = 2$.
>    - Kiểm tra điều kiện cắt tại $C$: **$\alpha = 3 \ge \beta_C = 2 \implies$ XẢY RA CẮT $\alpha$ ($\alpha$-cut)!**
>    - **Cắt bỏ $C_2$ và $C_3$** (không cần duyệt vì $C \le 2$ trong khi $A$ đã chắc chắn có ít nhất $3$).
>    - $C$ trả $2$ lên $A$: $v_A = \max(3, 2) = 3, \; \alpha_A = 3$.
> 3. **Duyệt nhánh phải $D$ (MIN)** nhận từ $A$: $(\alpha = 3, \beta = +\infty)$:
>    - $D_1 = 14 \implies v_D = 14, \; \beta_D = \min(+\infty, 14) = 14$ (chưa cắt vì $3 < 14$).
>    - $D_2 = 5 \implies v_D = \min(14, 5) = 5, \; \beta_D = 5$ (chưa cắt vì $3 < 5$).
>    - $D_3 = 2 \implies v_D = \min(5, 2) = 2, \; \beta_D = 2$.
>    - $D$ trả $2$ lên $A$: $v_A = \max(3, 2) = 3$.
> - **Kết quả:** Giá trị Minimax tại gốc $A$ là **$3$** (MAX chọn nước đi sang $B$); **2 nút lá bị cắt tỉa là $C_2$ và $C_3$**.

---

### Bài 7 (Bài 5 — Logic mệnh đề & Chứng minh Phân giải bác bỏ)
Cho cơ sở tri thức mệnh đề $KB$ gồm 3 phát biểu:
1. *"Nếu trời mưa ($R$) và tôi quên mang ô ($U$), thì tôi sẽ bị ướt ($W$)."*
2. *"Trời đang mưa ($R$)."*
3. *"Tôi không bị ướt ($\neg W$)."*

Hãy biểu diễn $KB$ bằng công thức logic mệnh đề, chuyển sang **dạng chuẩn hội (CNF)** và dùng **thuật toán phân giải bác bỏ (Resolution Refutation)** để chứng minh kết luận: *"Tôi có mang ô ($\neg U$)"*.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 7
> 1. **Biểu diễn logic & Chuyển sang CNF:**
>    - Câu 1: $(R \land U) \Rightarrow W \equiv \neg(R \land U) \lor W \equiv (\neg R \lor \neg U \lor W)$ $\implies$ C1: $\{\neg R, \neg U, W\}$.
>    - Câu 2: $R$ $\implies$ C2: $\{R\}$.
>    - Câu 3: $\neg W$ $\implies$ C3: $\{\neg W\}$.
>    - **Phủ định kết luận cần chứng minh:** $\neg(\neg U) \equiv U$ $\implies$ C4: $\{U\}$.
> 2. **Các bước phân giải bác bỏ:**
>    - Phân giải C1 $\{\neg R, \neg U, W\}$ với C2 $\{R\}$ (khử $R$) $\implies$ **C5:** $\{\neg U, W\}$.
>    - Phân giải C5 $\{\neg U, W\}$ với C3 $\{\neg W\}$ (khử $W$) $\implies$ **C6:** $\{\neg U\}$.
>    - Phân giải C6 $\{\neg U\}$ với C4 $\{U\}$ (khử $U$) $\implies$ **$\square$ (Câu rỗng — mâu thuẫn)**.
> - **Kết luận:** $KB \models \neg U$ được chứng minh.

---

### Bài 8 (Bài 5 — Logic vị từ cấp một FOL: Skolem hóa & Hợp nhất MGU)
1. Tìm **Hợp nhất tử tổng quát nhất (MGU — $\theta$)** cho hai biểu thức nguyên tử sau (hoặc chỉ ra lý do không hợp nhất được):
   - *(a)* $P(x, \; f(y), \; B)$ và $P(A, \; f(g(z)), \; z)$
   - *(b)* $Q(x, \; f(x))$ và $Q(g(y), \; y)$
2. Chuyển câu FOL sau sang **dạng chuẩn hội (CNF)** (thực hiện đầy đủ bước loại bỏ lượng từ tồn tại bằng **Skolem hóa**):
   $$\forall x \, \Big( \text{Nguoi}(x) \Rightarrow \exists y \, \big(\text{Tim}(y) \land \text{Co}(x, y)\big) \Big)$$

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 8
> 1. **Tìm MGU:**
>    - *(a)* Khớp từng đối số từ trái sang phải:
>      - $x \mapsto A$
>      - $f(y)$ khớp $f(g(z)) \implies y \mapsto g(z)$
>      - $B$ khớp $z \implies z \mapsto B$ (thế ngược vào $y$ được $y \mapsto g(B)$).
>      - **Kết quả:** $\theta = \{x / A, \; y / g(B), \; z / B\}$.
>    - *(b)* Từ đối số 1: $x \mapsto g(y)$. Thay vào đối số 2 cần hợp nhất $f(g(y))$ với $y \implies$ yêu cầu phép thế $y / f(g(y))$, vi phạm **kiểm tra xuất hiện (*Occur Check*)** vì biến $y$ xuất hiện bên trong hạng thức $f(g(y))$ $\implies$ **Không thể hợp nhất (`FAIL`)**.
> 2. **Chuẩn hóa FOL sang CNF:**
>    - Bước 1 (Bỏ kéo theo $\Rightarrow$): $\forall x \, \big( \neg\text{Nguoi}(x) \lor \exists y \, (\text{Tim}(y) \land \text{Co}(x, y)) \big)$.
>    - Bước 2 (Skolem hóa $\exists y$ nằm trong phạm vi $\forall x$): thay $y$ bằng **hàm Skolem phụ thuộc $x$**, ký hiệu $h(x)$:
>      $$\forall x \, \Big( \neg\text{Nguoi}(x) \lor \big(\text{Tim}(h(x)) \land \text{Co}(x, h(x))\big) \Big)$$
>    - Bước 3 (Bỏ $\forall x$ và phân phối $\lor$ qua $\land$):
>      $$\big(\neg\text{Nguoi}(x) \lor \text{Tim}(h(x))\big) \;\land\; \big(\neg\text{Nguoi}(x) \lor \text{Co}(x, h(x))\big)$$
>      Thu được 2 câu tuyển chuẩn CNF:
>      - $C_1: \neg\text{Nguoi}(x_1) \lor \text{Tim}(h(x_1))$
>      - $C_2: \neg\text{Nguoi}(x_2) \lor \text{Co}(x_2, h(x_2))$ *(đổi tên biến riêng biệt giữa các câu tuyển)*.

---

### Bài 9 (Bài 6 — Hệ luật suy diễn tiến `For_chain` & Độ tin cậy MYCIN CF)
1. Cho cơ sở sự kiện ban đầu $Facts = \{A, B\}$ và tập luật Horn:
   - $R_1: A \land B \to C$
   - $R_2: C \land D \to E$
   - $R_3: B \to D$
   - $R_4: C \land E \to G$
   Hãy chạy thuật toán **suy diễn tiến (`For_chain`)** để chứng minh $G$.
2. Trong hệ chuyên gia MYCIN, hai luật độc lập cùng kết luận giả thiết $H$:
   - Luật 1 cho kết quả $CF_1(H) = 0{,}6$.
   - Luật 2 cho kết quả $CF_2(H) = 0{,}5$.
   - Sau đó có thêm bằng chứng thứ 3 phản bác $H$ với $CF_3(H) = -0{,}4$.
   Tính độ tin cậy tổng hợp cuối cùng $CF(H)$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 9
> 1. **Trace suy diễn tiến (`For_chain`):**
>    - Khởi tạo: $Facts = \{A, B\}$, tập luật đã dùng $Used = \emptyset$.
>    - Vòng 1: $R_1$ thỏa ($A, B \in Facts$) $\implies$ kích hoạt $R_1$, thêm $C \implies Facts = \{A, B, C\}$.
>    - Vòng 2: $R_3$ thỏa ($B \in Facts$) $\implies$ kích hoạt $R_3$, thêm $D \implies Facts = \{A, B, C, D\}$.
>    - Vòng 3: $R_2$ thỏa ($C, D \in Facts$) $\implies$ kích hoạt $R_2$, thêm $E \implies Facts = \{A, B, C, D, E\}$.
>    - Vòng 4: $R_4$ thỏa ($C, E \in Facts$) $\implies$ kích hoạt $R_4$, thêm $G \implies$ **Đạt mục tiêu $G$!**
> 2. **Tổ hợp hệ số chắc chắn MYCIN:**
>    - Tổ hợp $CF_1 = 0{,}6 > 0$ và $CF_2 = 0{,}5 > 0$ (cùng dương):
>      $$CF_{12} = CF_1 + CF_2 - CF_1 \cdot CF_2 = 0{,}6 + 0{,}5 - 0{,}6 \times 0{,}5 = 1{,}1 - 0{,}3 = 0{,}8$$
>    - Tổ hợp $CF_{12} = 0{,}8 > 0$ và $CF_3 = -0{,}4 < 0$ (trái dấu):
>      $$CF_{\text{cuối}} = \frac{CF_{12} + CF_3}{1 - \min(|CF_{12}|, |CF_3|)} = \frac{0{,}8 + (-0{,}4)}{1 - \min(0{,}8, 0{,}4)} = \frac{0{,}4}{1 - 0{,}4} = \frac{0{,}4}{0{,}6} = \frac{2}{3} \approx 0{,}667$$

---

### Bài 10 (Bài 7 — Mạng Bayes: D-separation & Tính xác suất hậu nghiệm)
Xét mạng Bayes **Alarm** kinh điển (Pearl):
- Hai nguyên nhân độc lập tiên nghiệm: *Trộm* ($B$) và *Động đất* ($E$) cùng trỏ vào *Báo động* ($A$): $B \to A \leftarrow E$.
- *Báo động* ($A$) trỏ vào hai người hàng xóm gọi điện: $J \leftarrow A \to M$.
- Bảng xác suất điều kiện (CPT):
  - $P(+b) = 0{,}001$, $\quad P(+e) = 0{,}002$.
  - $P(+a \mid +b, +e) = 0{,}95$, $\quad P(+a \mid +b, -e) = 0{,}94$, $\quad P(+a \mid -b, +e) = 0{,}29$, $\quad P(+a \mid -b, -e) = 0{,}001$.
  - $P(+j \mid +a) = 0{,}90$, $\quad P(+j \mid -a) = 0{,}05$.

1. Áp dụng tiêu chuẩn **D-separation** để xét hai khẳng định sau đúng hay sai:
   - *(a)* $B \perp E \mid \emptyset$ (khi chưa biết bằng chứng gì).
   - *(b)* $B \perp E \mid \{J\}$ (khi biết hàng xóm $J$ gọi điện).
2. Tính xác suất $P(+b \mid +a, -e)$ bằng quy tắc Bayes.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 10
> 1. **Xét D-separation trên đường đi duy nhất $B \to A \leftarrow E$ (cấu trúc hội tụ V-structure tại $A$):**
>    - *(a)* **ĐÚNG ($B \perp E \mid \emptyset$):** Nút hội tụ $A$ và con cháu của nó ($J, M$) đều **không** nằm trong tập bằng chứng $\emptyset$, nên V-structure **chặn** đường đi (hiện tượng *Explaining Away* chưa kích hoạt).
>    - *(b)* **SAI ($B \not\perp E \mid \{J\}$):** Mặc dù $A \notin \{J\}$, nhưng **$J$ là con (con cháu) của nút hội tụ $A$** và $J$ đã được quan sát! Theo quy tắc D-separation, quan sát con cháu của nút hội tụ sẽ **mở khóa** đường đi $B \to A \leftarrow E$.
> 2. **Tính $P(+b \mid +a, -e)$:**
>    Vì $B$ và $E$ độc lập tiên nghiệm ($P(+b \mid -e) = P(+b) = 0{,}001$):
>    $$P(+b \mid +a, -e) = \frac{P(+a \mid +b, -e) P(+b)}{P(+a \mid +b, -e) P(+b) + P(+a \mid -b, -e) P(-b)}$$
>    $$= \frac{0{,}94 \times 0{,}001}{0{,}94 \times 0{,}001 + 0{,}001 \times 0{,}999} = \frac{0{,}00094}{0{,}00094 + 0{,}000999} = \frac{940}{1939} \approx 0{,}4848$$

---

### Bài 11 (Bài 7 — Lý thuyết quyết định VPI & Quy hoạch động MDP Value Iteration)
1. Một nhà đầu tư chọn giữa hai phương án: $a_1$ *(Đầu tư)* và $a_2$ *(Gửi tiết kiệm)*. Thị trường có 2 trạng thái: *Tốt* ($+s$, xác suất $0{,}4$) và *Xấu* ($-s$, xác suất $0{,}6$). Hàm lợi ích:
   - $U(a_1, +s) = 100$, $\quad U(a_1, -s) = -40$.
   - $U(a_2, +s) = 20$, $\quad U(a_2, -s) = 20$.
   Tính lợi ích kỳ vọng tối ưu ban đầu $EU(\alpha)$ và **Giá trị của thông tin hoàn hảo $VPI(S)$** nếu có thể mua báo cáo dự báo chính xác 100% trạng thái thị trường $S$.
2. Cho một MDP nhỏ gồm 2 trạng thái $s_1, s_2$ với phần thưởng $R(s_1) = 4, \; R(s_2) = -1$ và hệ số chiết khấu $\gamma = 0{,}5$. Tại $s_1$ có hành động $a$ đưa sang $s_1$ với xác suất $0{,}6$ và sang $s_2$ với xác suất $0{,}4$; tại $s_2$ chỉ có hành động tự lặp lại $s_2$ với xác suất $1{,}0$. Khởi tạo $U_0(s_1) = 0, \; U_0(s_2) = 0$. Tính $U_1$ và $U_2$ theo thuật toán **Value Iteration**.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 11
> 1. **Tính $EU$ và $VPI(S)$:**
>    - Khi **chưa có thông tin**:
>      - $EU(a_1) = 0{,}4(100) + 0{,}6(-40) = 40 - 24 = 16$.
>      - $EU(a_2) = 0{,}4(20) + 0{,}6(20) = 20$.
>      - Hành động tối ưu ban đầu là $a_2$ với **$EU(\alpha) = 20$**.
>    - Khi **biết trước trạng thái thị trường $S$**:
>      - Nếu biết $+s$ (xác suất $0{,}4$): chọn $\max(100, 20) = 100$ (chọn $a_1$).
>      - Nếu biết $-s$ (xác suất $0{,}6$): chọn $\max(-40, 20) = 20$ (chọn $a_2$).
>      - Lợi ích kỳ vọng khi có thông tin hoàn hảo: $EU_{\text{info}} = 0{,}4(100) + 0{,}6(20) = 52$.
>    - **Giá trị thông tin hoàn hảo:**
>      $$VPI(S) = 52 - 20 = 32$$
> 2. **Chạy 2 bước Value Iteration** ($U_{k+1}(s) = R(s) + \gamma \max_a \sum_{s'} P(s' \mid s, a) U_k(s')$):
>    - **Vòng 1 ($k = 1$):**
>      - $U_1(s_1) = 4 + 0{,}5\big[0{,}6(0) + 0{,}4(0)\big] = 4$.
>      - $U_1(s_2) = -1 + 0{,}5\big[1{,}0(0)\big] = -1$.
>    - **Vòng 2 ($k = 2$):**
>      - $U_2(s_1) = 4 + 0{,}5\big[0{,}6(4) + 0{,}4(-1)\big] = 4 + 0{,}5(2{,}4 - 0{,}4) = 4 + 1 = 5$.
>      - $U_2(s_2) = -1 + 0{,}5\big[1{,}0(-1)\big] = -1{,}5$.

---

### Bài 12 (Bài 8 — Logic mờ: Quan hệ kéo theo, Modus Ponens tổng quát & Khử mờ Trọng tâm)
Cho hai không gian nền rời rạc $U = \{x_1, x_2\}$ và $V = \{10, 20, 30\}$ cùng hai tập mờ:
- Tiền đề luật: $A = \dfrac{0{,}8}{x_1} + \dfrac{0{,}4}{x_2}$
- Kết luận luật: $B = \dfrac{0{,}2}{10} + \dfrac{0{,}7}{20} + \dfrac{1{,}0}{30}$

Xét luật mờ *"NẾU $x$ là $A$ THÌ $y$ là $B$"*:
1. Lập ma trận quan hệ mờ $R$ theo phép kéo theo **Mamdani** ($\mu_R(x, y) = \min(\mu_A(x), \mu_B(y))$).
2. Cho đầu vào thực tế $A' = \dfrac{0{,}5}{x_1} + \dfrac{0{,}9}{x_2}$. Tính tập mờ kết quả $B' = A' \circ R$ theo quy tắc hợp thành **$\max\text{-}\min$**.
3. Tính giá trị rõ đầu ra $y^*$ bằng phương pháp **Khử mờ Trọng tâm (COG — Center of Gravity)**.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 12
> 1. **Ma trận quan hệ mờ Mamdani $R$** (kích thước $2 \times 3$, với $\mu_R(x_i, v_j) = \min(\mu_A(x_i), \mu_B(v_j))$):
>    $$R = \begin{bmatrix}
>    \min(0{,}8;\; 0{,}2) & \min(0{,}8;\; 0{,}7) & \min(0{,}8;\; 1{,}0) \\
>    \min(0{,}4;\; 0{,}2) & \min(0{,}4;\; 0{,}7) & \min(0{,}4;\; 1{,}0)
>    \end{bmatrix} = \begin{bmatrix}
>    0{,}2 & 0{,}7 & 0{,}8 \\
>    0{,}2 & 0{,}4 & 0{,}4
>    \end{bmatrix}$$
> 2. **Suy diễn Modus Ponens tổng quát $B' = A' \circ R$ ($\max\text{-}\min$):**
>    Với vector hàng $A' = [0{,}5, \; 0{,}9]$:
>    - $\mu_{B'}(10) = \max\big(\min(0{,}5;\; 0{,}2), \; \min(0{,}9;\; 0{,}2)\big) = \max(0{,}2;\; 0{,}2) = 0{,}2$.
>    - $\mu_{B'}(20) = \max\big(\min(0{,}5;\; 0{,}7), \; \min(0{,}9;\; 0{,}4)\big) = \max(0{,}5;\; 0{,}4) = 0{,}5$.
>    - $\mu_{B'}(30) = \max\big(\min(0{,}5;\; 0{,}8), \; \min(0{,}9;\; 0{,}4)\big) = \max(0{,}5;\; 0{,}4) = 0{,}5$.
>    Vậy $B' = \dfrac{0{,}2}{10} + \dfrac{0{,}5}{20} + \dfrac{0{,}5}{30}$.
> 3. **Khử mờ Trọng tâm (COG):**
>    $$y^* = \frac{10 \times 0{,}2 + 20 \times 0{,}5 + 30 \times 0{,}5}{0{,}2 + 0{,}5 + 0{,}5} = \frac{2 + 10 + 15}{1{,}2} = \frac{27}{1{,}2} = 22{,}5$$

---

### Bài 13 (Bài 9 — Cây quyết định: Entropy & Information Gain)
Một nút gốc $S$ chứa **6 mẫu dương (`+`)** và **4 mẫu âm (`-`)**. Nếu tách theo thuộc tính $A$, ta thu được hai nhánh con:
- $S_1$: `4+`, `1-`
- $S_2$: `2+`, `3-`

Hãy tính $H(S)$, $H(S_1)$, $H(S_2)$ và **Information Gain** $IG(S, A)$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 13
> 1. **Entropy tại nút gốc $S$** ($|S| = 10$, $p_+ = 0{,}6$, $p_- = 0{,}4$):
>    $$H(S) = -0{,}6 \log_2 0{,}6 - 0{,}4 \log_2 0{,}4 \approx 0{,}4422 + 0{,}5288 = 0{,}9710$$
> 2. **Entropy hai nhánh con** ($|S_1| = 5$, $|S_2| = 5$):
>    - $H(S_1) = -0{,}8 \log_2 0{,}8 - 0{,}2 \log_2 0{,}2 \approx 0{,}2575 + 0{,}4644 = 0{,}7219$.
>    - $H(S_2) = -0{,}4 \log_2 0{,}4 - 0{,}6 \log_2 0{,}6 = H(S) \approx 0{,}9710$.
> 3. **Information Gain khi tách theo $A$:**
>    $$IG(S, A) = H(S) - \left(\frac{5}{10} H(S_1) + \frac{5}{10} H(S_2)\right) = 0{,}5\big(0{,}9710 - 0{,}7219\big) \approx 0{,}1245$$

---

### Bài 14 (Bài 9 — Liên hệ giữa MAP Estimation & Regularization $L_2$)
Xét bài toán hồi quy tuyến tính $y_i = \mathbf{w}^\top \mathbf{x}_i + \epsilon_i$ ($i = 1, \dots, N$), trong đó nhiễu $\epsilon_i \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(0, \sigma^2)$ và tiên nghiệm trọng số $\mathbf{w} \sim \mathcal{N}(\mathbf{0}, \tau^2 \mathbf{I}_d)$.
Chứng minh rằng bài toán cực đại hậu nghiệm $\hat{\mathbf{w}}_{\text{MAP}} = \arg\max_{\mathbf{w}} P(\mathbf{w} \mid \mathbf{y}, \mathbf{X})$ tương đương với tối thiểu hóa hàm mất mát bình phương có **Regularization $L_2$ (Ridge)**, và tìm hệ số phạt $\lambda$ theo $\sigma, \tau$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 14
> 1. **Áp dụng định lý Bayes & logarit hóa:**
>    $$\hat{\mathbf{w}}_{\text{MAP}} = \arg\max_{\mathbf{w}} \Big( \ln P(\mathbf{y} \mid \mathbf{X}, \mathbf{w}) + \ln P(\mathbf{w}) \Big)$$
> 2. **Thay phân phối chuẩn:**
>    - Likelihood: $\ln P(\mathbf{y} \mid \mathbf{X}, \mathbf{w}) = -\dfrac{1}{2\sigma^2} \sum_{i=1}^N (y_i - \mathbf{w}^\top \mathbf{x}_i)^2 + C_1$.
>    - Prior: $\ln P(\mathbf{w}) = -\dfrac{1}{2\tau^2} \|\mathbf{w}\|_2^2 + C_2$.
>    *(trong đó $C_1, C_2$ là các hằng số không phụ thuộc $\mathbf{w}$).*
> 3. **Quy về bài toán cực tiểu:** Bỏ hằng số và nhân cả biểu thức với $-2\sigma^2 < 0$ (đổi $\max \to \min$):
>    $$\hat{\mathbf{w}}_{\text{MAP}} = \arg\min_{\mathbf{w}} \left( \sum_{i=1}^N (y_i - \mathbf{w}^\top \mathbf{x}_i)^2 + \frac{\sigma^2}{\tau^2} \|\mathbf{w}\|_2^2 \right)$$
> - **Kết luận:** Tối ưu MAP với Gaussian prior tương đương hồi quy Ridge ($L_2$) với hệ số phạt **$\lambda = \dfrac{\sigma^2}{\tau^2}$** *(nếu chia tổng sai số bình phương cho $N$ để lấy MSE thì $\lambda_{\text{MSE}} = \dfrac{\sigma^2}{N\tau^2}$)*.

---

### Bài 15 (Bài 9 — Học tăng cường: Cập nhật tay Q-Learning vs SARSA)
Xét bài toán *Cliff Walking* với tốc độ học $\alpha = 0{,}5$, hệ số chiết khấu $\gamma = 1$. Hiện tại $Q(s, a) = -1$. Tác nhân thực hiện hành động $a$ tại $s$, nhận phần thưởng $r = -1$ và chuyển sang $s'$. Tại $s'$ có hai hành động:
- $a_{\text{safe}}$ với $Q(s', a_{\text{safe}}) = -2$
- $a_{\text{risk}}$ với $Q(s', a_{\text{risk}}) = -1$

Do chính sách thăm dò $\varepsilon$-greedy, ở bước tiếp theo tại $s'$, tác nhân **thực sự chọn** $a' = a_{\text{safe}}$.
1. Tính giá trị cập nhật mới $Q_{\text{new}}(s, a)$ theo **Q-Learning** (*off-policy*).
2. Tính giá trị cập nhật mới $Q_{\text{new}}(s, a)$ theo **SARSA** (*on-policy*).
3. Giải thích ngắn gọn vì sao SARSA thường chọn đường xa mép vực hơn Q-Learning.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 15
> 1. **Q-Learning** (*off-policy*, dùng $\max_{a'} Q(s', a') = \max(-2, -1) = -1$):
>    $$Q_{\text{new}}(s, a) = -1 + 0{,}5\Big( -1 + 1 \cdot (-1) - (-1) \Big) = -1 + 0{,}5(-1) = -1{,}5$$
> 2. **SARSA** (*on-policy*, dùng đúng hành động thực chọn $a' = a_{\text{safe}}$ có $Q(s', a') = -2$):
>    $$Q_{\text{new}}(s, a) = -1 + 0{,}5\Big( -1 + 1 \cdot (-2) - (-1) \Big) = -1 + 0{,}5(-2) = -2{,}0$$
> 3. **Giải thích:** Q-Learning luôn cập nhật dựa trên giả định bước sau đi hành động tối ưu ($\max$), còn SARSA phản ánh cả hệ quả của hành động thăm dò thực tế (bao gồm rủi ro trượt xuống vực khi đi sát mép). Do đó, SARSA hạ giá trị các trạng thái sát mép vực mạnh hơn và học được lộ trình an toàn hơn.

---

### Bài 16 (Bài 9 — Reverse-mode AD & Nút thắt hạng ma trận tuyến tính)
1. Cho hàm vô hướng $f(x, y) = \ln(x) + xy - \sin(y)$ tại $(x, y) = (2, 0)$. Đặt các nút trung gian $v_1 = \ln x$, $v_2 = xy$, $v_3 = \sin y$, $f = v_1 + v_2 - v_3$. Thực hiện **1 lượt forward pass** và **1 lượt reverse-mode AD** ($\bar{v} = \partial f / \partial v$) để tính $\nabla f(2, 0)$.
2. Xét mạng tuyến tính không có bias $\mathbf{y} = \mathbf{W}_2 \mathbf{W}_1 \mathbf{x}$ với $\mathbf{x} \in \mathbb{R}^4$, $\mathbf{W}_1 \in \mathbb{R}^{2 \times 4}$, $\mathbf{W}_2 \in \mathbb{R}^{4 \times 2}$. Xác định **hạng (rank) tối đa** của ma trận hiệu dụng $\mathbf{W}_{\text{eff}} = \mathbf{W}_2 \mathbf{W}_1$ và cho biết mạng có thể biểu diễn mọi phép biến đổi tuyến tính từ $\mathbb{R}^4$ sang $\mathbb{R}^4$ (chẳng hạn $\mathbf{I}_4$) hay không.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 16
> 1. **Tính tay Reverse-mode AD tại $(x, y) = (2, 0)$:**
>    - **Forward pass:**
>      $$v_1 = \ln 2 \approx 0{,}6931, \quad v_2 = 2 \cdot 0 = 0, \quad v_3 = \sin 0 = 0, \quad f = v_1 + v_2 - v_3 = \ln 2$$
>    - **Reverse pass** (lan truyền ngược từ $\bar{f} = 1$):
>      - $\bar{v}_1 = \bar{f} \cdot \dfrac{\partial f}{\partial v_1} = 1 \cdot 1 = 1$.
>      - $\bar{v}_2 = \bar{f} \cdot \dfrac{\partial f}{\partial v_2} = 1 \cdot 1 = 1$.
>      - $\bar{v}_3 = \bar{f} \cdot \dfrac{\partial f}{\partial v_3} = 1 \cdot (-1) = -1$.
>      - *Cộng dồn adjoint cho $x$ và $y$ từ các nhánh đi ra:*
>        $$\bar{x} = \bar{v}_1 \cdot \frac{1}{x} + \bar{v}_2 \cdot y = 1 \cdot \frac{1}{2} + 1 \cdot 0 = 0{,}5$$
>        $$\bar{y} = \bar{v}_2 \cdot x + \bar{v}_3 \cdot \cos y = 1 \cdot 2 + (-1) \cdot \cos 0 = 2 - 1 = 1$$
>    - **Kết quả:** $\nabla f(2, 0) = (0{,}5,\; 1)$.
> 2. **Giới hạn hạng (Low-rank bottleneck):**
>    - $\operatorname{rank}(\mathbf{W}_2 \mathbf{W}_1) \le \min\big(\operatorname{rank}(\mathbf{W}_2),\, \operatorname{rank}(\mathbf{W}_1)\big) \le 2 < 4$.
>    - Do đó, mạng **không thể** biểu diễn các phép biến đổi tuyến tính có hạng $3$ hoặc $4$ (ví dụ ma trận đơn vị $\mathbf{I}_4$ có hạng $4$).

---

### Bài 17 (Bài 10 — Đạo đức AI UET 2026: AAI, ART, King Midas & Pháp lý Việt Nam)
Một trường đại học triển khai **AI Agent tự động xếp hạng và phân bổ học bổng** cho sinh viên dựa trên hồ sơ học tập, điểm rèn luyện, thu nhập gia đình và lịch sử câu hỏi của sinh viên với hệ thống hỗ trợ.
1. Phân tích rủi ro và yêu cầu thiết kế theo **3 đặc tính AAI** (*Autonomy $\to$ Responsible AI*, *Adaptability $\to$ Secure AI*, *Interaction $\to$ Well-being AI*) và **bộ nguyên lý ART** (*Accountability – Responsibility – Transparency*).
2. Đưa ra 1 ví dụ cụ thể của **King Midas Problem / Reward Hacking** nếu nhà trường đặt hàm mục tiêu duy nhất là *"tối đa hóa điểm GPA trung bình sau 1 năm của nhóm nhận học bổng"*.
3. Nêu đúng **3 đạo luật Việt Nam** (giai đoạn hiệu lực 2025–2026 trong [[Bài 10 - Đạo đức, An toàn AI và Ứng dụng (NLP - Vision - Robotics)]]) điều chỉnh việc vận hành và xử lý dữ liệu của hệ thống này.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 17
> 1. **Phân tích theo khung AAI & ART:**
>    - **AAI:**
>      - *Autonomy $\to$ Responsible AI:* AI không được tự động cắt/cấp học bổng hoàn toàn mà phải có con người duyệt cuối (*human-in-the-loop*), nhất là với hồ sơ biên hoặc diện ưu tiên.
>      - *Adaptability $\to$ Secure AI:* Giám sát *AI Model Drift* khi phổ điểm/học phí biến động; phòng chống dữ liệu nhiễm bẩn (*Data Poisoning*) hoặc sinh viên cố tình "lách" lịch sử câu hỏi để thao túng xếp hạng.
>      - *Interaction $\to$ Well-being AI:* Không tiết lộ thông tin tài chính/thu nhập gia đình gây mặc cảm tâm lý, giữ kênh hỗ trợ và giải thích trực tiếp từ cán bộ công tác sinh viên.
>    - **ART:**
>      - *Accountability (Giải trình):* Lưu nhật ký kiểm toán (*audit logs*) để truy vết quyết định xếp hạng và xác định rõ hội đồng/đơn vị chịu trách nhiệm khi có khiếu nại.
>      - *Responsibility (Trách nhiệm):* Đảm bảo công bằng (không phân biệt vùng miền, giới tính, hoàn cảnh), tuân thủ pháp luật và bảo mật dữ liệu nhạy cảm.
>      - *Transparency (Minh bạch):* Công khai tiêu chí, trọng số đánh giá và giải thích được (XAI: SHAP/LIME/bảng điểm rõ ràng) vì sao một sinh viên được hoặc không được nhận học bổng.
> 2. **Ví dụ King Midas Problem / Reward Hacking:**
>    Hệ thống chỉ tối ưu GPA trung bình có thể dồn học bổng cho nhóm sinh viên thuộc các ngành dễ lấy điểm cao hoặc đã có sẵn điều kiện học tập tốt, đồng thời gạt bỏ sinh viên khó khăn hoặc học các ngành kỹ thuật nặng/có đóng góp nghiên cứu và hoạt động xã hội xuất sắc — đi ngược mục tiêu công bằng và khuyến khích tài năng thực chất của quỹ học bổng.
> 3. **3 đạo luật Việt Nam điều chỉnh (theo [[Bài 10 - Đạo đức, An toàn AI và Ứng dụng (NLP - Vision - Robotics)]]):**
>    - **Luật Dữ liệu** (ban hành `30/11/2024`, hiệu lực `01/07/2025`).
>    - **Luật Bảo vệ dữ liệu cá nhân** (ban hành `26/06/2025`, hiệu lực `01/01/2026`).
>    - **Luật Trí tuệ nhân tạo** (ban hành `10/12/2025`, hiệu lực `01/03/2026`).

---

### Bài 18 (Bài 4 — Move Ordering tối ưu cho Cắt tỉa Alpha–Beta)
Xét cây trò chơi 2 người có gốc $R$ (**MAX**), tầng 1 gồm 3 nút **MIN** ($A, B, C$), mỗi nút có 3 nút lá từ trái sang phải:
- Con của $A$: $A_1 = 9, \; A_2 = 6, \; A_3 = 2$
- Con của $B$: $B_1 = 10, \; B_2 = 7, \; B_3 = 5$
- Con của $C$: $C_1 = 12, \; C_2 = 9, \; C_3 = 8$

1. Chạy **Cắt tỉa Alpha–Beta** theo thứ tự cây ban đầu từ trái sang phải; tìm giá trị tại $R$ và số nút lá bị cắt.
2. Đề xuất **cách sắp xếp lại thứ tự các nhánh con (Move Ordering)** tại tầng MAX và tầng MIN để cắt tỉa được nhiều nút lá nhất; chạy lại Alpha–Beta trên cây đã sắp xếp và liệt kê các lá bị cắt kèm giá trị $(\alpha, \beta)$.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 18
> 1. **Chạy trên cây ban đầu** (gốc $R$: $\alpha = -\infty, \beta = +\infty$):
>    - $A$ (MIN): duyệt $9, 6, 2 \implies v_A = 2$. Cập nhật tại $R$: $\alpha_R = 2$.
>    - $B$ (MIN) nhận $(\alpha = 2, \beta = +\infty)$: duyệt $10, 7, 5$ (mọi giá trị đều $> 2$, không cắt) $\implies v_B = 5$. Cập nhật tại $R$: $\alpha_R = 5$.
>    - $C$ (MIN) nhận $(\alpha = 5, \beta = +\infty)$: duyệt $12, 9, 8$ (mọi giá trị đều $> 5$, không cắt) $\implies v_C = 8$. Cập nhật tại $R$: $v_R = \mathbf{8}$.
>    - **Nhận xét:** Giá trị tại gốc $R$ là **$8$**, **0 nút lá nào bị cắt** (thứ tự xấu nhất).
> 2. **Sắp xếp lại theo quy tắc Move Ordering tối ưu** (*MAX xếp con giảm dần, MIN xếp con tăng dần*):
>    - Giá trị Minimax các nhánh tầng 1: $C = 8$, $B = 5$, $A = 2 \implies$ tại $R$ (MAX) xếp thứ tự **$C \to B \to A$**.
>    - Trong từng nút MIN, xếp các lá tăng dần: $C: [8, 9, 12]$, $B: [5, 7, 10]$, $A: [2, 6, 9]$.
>    - **Chạy lại Alpha–Beta trên cây mới:**
>      - Duyệt $C$ (MIN) với $(\alpha = -\infty, \beta = +\infty)$: xét $8, 9, 12 \implies v_C = 8$. Cập nhật tại $R$: **$\alpha_R = 8$**.
>      - Duyệt $B$ (MIN) với $(\alpha = 8, \beta = +\infty)$: xét lá đầu $5 \implies \beta_B = 5$. Vì **$\alpha = 8 \ge \beta_B = 5$ $\implies$ cắt $\alpha$**, bỏ qua **2 lá $(7, 10)$**.
>      - Duyệt $A$ (MIN) với $(\alpha = 8, \beta = +\infty)$: xét lá đầu $2 \implies \beta_A = 2$. Vì **$\alpha = 8 \ge \beta_A = 2$ $\implies$ cắt $\alpha$**, bỏ qua **2 lá $(6, 9)$**.
>    - **Kết luận:** Giá trị tại gốc vẫn là **$8$**, nhưng đã cắt tỉa được **4/9 nút lá** ($7, 10, 6, 9$).

---

### Bài 19 (Bài 9 — Phân lớp Naive Bayes: Multinomial Add-1 & Categorical)
1. **Multinomial Naive Bayes (Add-1 Laplace Smoothing):** Cho tập huấn luyện phân loại thư rác gồm 5 văn bản:
   - `"free money offer now"` $\to$ **Spam**
   - `"win free cash prize"` $\to$ **Spam**
   - `"meeting schedule tomorrow morning"` $\to$ **Ham**
   - `"project report review meeting"` $\to$ **Ham**
   - `"cheap offer win now"` $\to$ **Spam**

   Dùng **Multinomial Naive Bayes** với làm trơn **Add-1 ($\alpha = 1$)** để phân loại văn bản kiểm thử: `"free meeting offer"`. Tính cả xác suất chưa chuẩn hóa và log-xác suất tự nhiên ($\ln$).
2. **Categorical Naive Bayes & bẫy xác suất $0$:** Cho bảng 8 mẫu dự đoán *Đi chơi* (`Có` / `Không`):
   - `(Nắng, Nhẹ) -> Có`, `(Nắng, Mạnh) -> Không`, `(Mưa, Nhẹ) -> Có`, `(Mưa, Mạnh) -> Không`,
   - `(Râm, Nhẹ) -> Có`, `(Râm, Mạnh) -> Có`, `(Nắng, Nhẹ) -> Có`, `(Mưa, Mạnh) -> Không`.

   Dự đoán nhãn cho mẫu mới **`(Trời = Mưa, Gió = Nhẹ)`** trong 2 trường hợp: *(a)* không làm trơn và *(b)* có làm trơn Laplace $\alpha = 1$ (biết $|V_{\text{Trời}}| = 3,\; |V_{\text{Gió}}| = 2$).

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 19
> 1. **Multinomial Naive Bayes (Add-1):**
>    - Tập từ điển gồm **$V = 15$ từ phân biệt**: `{cash, cheap, free, meeting, money, morning, now, offer, prize, project, report, review, schedule, tomorrow, win}`.
>    - Tiên nghiệm: $P(\text{Spam}) = \dfrac{3}{5} = 0{,}6$, $\; P(\text{Ham}) = \dfrac{2}{5} = 0{,}4$.
>    - Tổng số lượt từ theo lớp: $\text{total}_{\text{Spam}} = 12$, $\; \text{total}_{\text{Ham}} = 8$.
>    - Với văn bản `"free meeting offer"` (mẫu số Spam là $12 + 15 = 27$, mẫu số Ham là $8 + 15 = 23$):
>      - **Lớp Spam:**
>        - $P(\text{free} \mid \text{Spam}) = \dfrac{2 + 1}{27} = \dfrac{3}{27}$, $\; P(\text{meeting} \mid \text{Spam}) = \dfrac{0 + 1}{27} = \dfrac{1}{27}$, $\; P(\text{offer} \mid \text{Spam}) = \dfrac{2 + 1}{27} = \dfrac{3}{27}$.
>        - $P(\text{Spam} \mid X) \propto \dfrac{3}{5} \cdot \dfrac{3}{27} \cdot \dfrac{1}{27} \cdot \dfrac{3}{27} = \dfrac{27}{5 \cdot 27^3} \approx 2{,}743 \times 10^{-4}$ ($\ln \approx -8{,}2011$).
>      - **Lớp Ham:**
>        - $P(\text{free} \mid \text{Ham}) = \dfrac{0 + 1}{23} = \dfrac{1}{23}$, $\; P(\text{meeting} \mid \text{Ham}) = \dfrac{2 + 1}{23} = \dfrac{3}{23}$, $\; P(\text{offer} \mid \text{Ham}) = \dfrac{0 + 1}{23} = \dfrac{1}{23}$.
>        - $P(\text{Ham} \mid X) \propto \dfrac{2}{5} \cdot \dfrac{1}{23} \cdot \dfrac{3}{23} \cdot \dfrac{1}{23} = \dfrac{6}{5 \cdot 23^3} \approx 9{,}863 \times 10^{-5}$ ($\ln \approx -9{,}2242$).
>    - **Kết luận:** Vì $2{,}743 \times 10^{-4} > 9{,}863 \times 10^{-5}$ (tương đương $-8{,}2011 > -9{,}2242$), phân loại văn bản là **Spam**.
> 2. **Categorical Naive Bayes cho `(Mưa, Nhẹ)`:**
>    - Trong 8 mẫu có $5$ `Có` (gồm $1$ `Mưa`, $4$ `Nhẹ`) và $3$ `Không` (gồm $2$ `Mưa`, $0$ `Nhẹ`).
>    - *(a) Không làm trơn:*
>      - $P(\text{Có} \mid X) \propto \dfrac{5}{8} \cdot \dfrac{1}{5} \cdot \dfrac{4}{5} = 0{,}1000$.
>      - $P(\text{Không} \mid X) \propto \dfrac{3}{8} \cdot \dfrac{2}{3} \cdot \dfrac{0}{3} = 0$ *(bị kéo về $0$ do `Nhẹ` chưa xuất hiện trong lớp `Không`)*.
>    - *(b) Làm trơn Laplace ($\alpha = 1$, $|V_{\text{Trời}}| = 3,\; |V_{\text{Gió}}| = 2$):*
>      - $P(\text{Có} \mid X) \propto \dfrac{5}{8} \cdot \dfrac{1+1}{5+3} \cdot \dfrac{4+1}{5+2} = \dfrac{5}{8} \cdot \dfrac{2}{8} \cdot \dfrac{5}{7} \approx 0{,}1116$.
>      - $P(\text{Không} \mid X) \propto \dfrac{3}{8} \cdot \dfrac{2+1}{3+3} \cdot \dfrac{0+1}{3+2} = \dfrac{3}{8} \cdot \dfrac{3}{6} \cdot \dfrac{1}{5} = 0{,}0375$.
>    - **Kết luận:** Cả hai cách đều dự đoán **Có** (đi chơi), nhưng làm trơn Laplace tránh được hiện tượng triệt tiêu xác suất về $0$.

---

### Bài 20 (Bài 9 — Thiết kế MLP + Backpropagation & SVM đa lớp)
1. Thiết kế một mạng *feed-forward fully-connected* (MLP) có **1 tầng ẩn gồm 10 nơ-ron** để nhận diện chữ số viết tay ($0 \to 9$) từ ảnh xám kích thước $8 \times 8$. Chỉ rõ số nút từng tầng, hàm kích hoạt, hàm mất mát, **tổng số tham số** và viết **thuật toán Backpropagation vector hóa** hiệu quả cho mạng trên.
2. Tại sao **SVM** suy luận nhanh dù tập huấn luyện có nhiều điểm dữ liệu? Nếu cần dùng SVM cho bài toán nhận diện $10$ chữ số ($0 \to 9$), hãy trình bày 2 chiến lược mở rộng SVM nhị phân sang $n = 10$ lớp và tính số lượng bộ phân lớp nhị phân cần huấn luyện của mỗi chiến lược.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 20
> 1. **Thiết kế MLP ($64\text{-}10\text{-}10$) & Backpropagation vector hóa:**
>    - **Kiến trúc:** Input $64$ nút (trải phẳng ảnh $8 \times 8$, chuẩn hóa về $[0, 1]$) $\to$ Hidden $10$ nơ-ron kích hoạt **ReLU** ($\mathbf{W}^{(1)} \in \mathbb{R}^{10 \times 64}, \mathbf{b}^{(1)} \in \mathbb{R}^{10}$) $\to$ Output $10$ nơ-ron kích hoạt **Softmax** ($\mathbf{W}^{(2)} \in \mathbb{R}^{10 \times 10}, \mathbf{b}^{(2)} \in \mathbb{R}^{10}$); hàm mất mát **Categorical Cross-Entropy**.
>    - **Tổng số tham số:** $(64 \times 10 + 10) + (10 \times 10 + 10) = 650 + 110 = \mathbf{760}$.
>    - **Thuật toán Backpropagation theo mini-batch kích thước $m$** ($\mathbf{X} \in \mathbb{R}^{64 \times m}$, $\mathbf{Y} \in \mathbb{R}^{10 \times m}$ one-hot):
>      1. *Forward:* $\mathbf{Z}^{(1)} = \mathbf{W}^{(1)}\mathbf{X} + \mathbf{b}^{(1)}$, $\mathbf{A}^{(1)} = \operatorname{ReLU}(\mathbf{Z}^{(1)})$, $\mathbf{Z}^{(2)} = \mathbf{W}^{(2)}\mathbf{A}^{(1)} + \mathbf{b}^{(2)}$, $\hat{\mathbf{Y}} = \operatorname{softmax}(\mathbf{Z}^{(2)})$.
>      2. *Backward:*
>         - $\boldsymbol{\delta}^{(2)} = \hat{\mathbf{Y}} - \mathbf{Y}$; $\quad \nabla_{\mathbf{W}^{(2)}} = \dfrac{1}{m}\boldsymbol{\delta}^{(2)}\mathbf{A}^{(1)\top}$; $\quad \nabla_{\mathbf{b}^{(2)}} = \dfrac{1}{m}\sum_{i=1}^m \boldsymbol{\delta}^{(2)}_{:,i}$.
>         - $\boldsymbol{\delta}^{(1)} = (\mathbf{W}^{(2)\top}\boldsymbol{\delta}^{(2)}) \odot \mathbb{I}(\mathbf{Z}^{(1)} > 0)$; $\quad \nabla_{\mathbf{W}^{(1)}} = \dfrac{1}{m}\boldsymbol{\delta}^{(1)}\mathbf{X}^\top$; $\quad \nabla_{\mathbf{b}^{(1)}} = \dfrac{1}{m}\sum_{i=1}^m \boldsymbol{\delta}^{(1)}_{:,i}$.
>      3. *Update:* $\mathbf{W}^{(l)} \leftarrow \mathbf{W}^{(l)} - \eta \nabla_{\mathbf{W}^{(l)}}$, $\; \mathbf{b}^{(l)} \leftarrow \mathbf{b}^{(l)} - \eta \nabla_{\mathbf{b}^{(l)}}$ ($l = 1, 2$).
> 2. **SVM suy luận nhanh & mở rộng sang $n = 10$ lớp:**
>    - **Lý do nhanh:** Hàm quyết định $f(\mathbf{x}) = \operatorname{sign}\!\big(\sum_{i \in SV} \alpha_i y_i K(\mathbf{x}_i, \mathbf{x}) + b\big)$ chỉ tính trên tập con rất nhỏ các **Support Vectors** ($\alpha_i > 0$), bỏ qua toàn bộ các mẫu có $\alpha_i = 0$ (và với Linear SVM chỉ cần đúng một tích vô hướng $\mathbf{w}^\top \mathbf{x} + b$).
>    - **Mở rộng cho $n = 10$ lớp:**
>      - **One-vs-Rest (OvR):** cần **$n = 10$** bộ phân lớp nhị phân (mỗi bộ tách 1 chữ số với 9 chữ số còn lại), chọn lớp có điểm quyết định $f_k(\mathbf{x})$ lớn nhất.
>      - **One-vs-One (OvO):** cần **$\dfrac{n(n-1)}{2} = \dfrac{10 \times 9}{2} = 45$** bộ phân lớp cho từng cặp chữ số, quyết định bằng bỏ phiếu đa số (*majority voting*).

---

### Bài 21 (Bài 5 — Phân giải mệnh đề với kết luận dạng hội & Bẫy phủ định)
Cho cơ sở tri thức mệnh đề $KB$:
1. $A \Rightarrow B$
2. $(C \lor D) \Rightarrow T$
3. $\neg(\neg C \land \neg D)$
4. $A$
5. $B \Rightarrow U$

Hãy chuẩn hóa $KB$ sang tập các câu tuyển (CNF) và dùng **phân giải bác bỏ** để chứng minh kết luận dạng hội **$(T \land U)$**.

> [!success]- Đáp án & Hướng dẫn giải chi tiết — Bài 21
> 1. **Chuẩn hóa $KB$ sang CNF:**
>    - (1) $A \Rightarrow B \equiv \neg A \lor B \implies$ **C1:** $\{\neg A, B\}$.
>    - (2) $(C \lor D) \Rightarrow T \equiv \neg(C \lor D) \lor T \equiv (\neg C \land \neg D) \lor T \equiv (\neg C \lor T) \land (\neg D \lor T) \implies$ tách thành 2 câu tuyển:
>      - **C2a:** $\{\neg C, T\}$
>      - **C2b:** $\{\neg D, T\}$
>    - (3) $\neg(\neg C \land \neg D) \equiv C \lor D$ *(luật De Morgan)* $\implies$ **C3:** $\{C, D\}$.
>    - (4) **C4:** $\{A\}$.
>    - (5) $B \Rightarrow U \equiv \neg B \lor U \implies$ **C5:** $\{\neg B, U\}$.
>    - **Phủ định kết luận cần chứng minh (CHÚ Ý BẪY):**
>      $$\neg(T \land U) \equiv \neg T \lor \neg U \implies \textbf{C6: } \{\neg T, \neg U\}$$
>      *(Đây là **1 câu tuyển duy nhất**, tuyệt đối KHÔNG tách thành $\{\neg T\}$ và $\{\neg U\}$!)*
> 2. **Các bước phân giải bác bỏ:**
>    - Từ C1 $\{\neg A, B\}$ và C4 $\{A\}$ $\implies$ **C7:** $\{B\}$.
>    - Từ C5 $\{\neg B, U\}$ và C7 $\{B\}$ $\implies$ **C8:** $\{U\}$.
>    - Từ C6 $\{\neg T, \neg U\}$ và C8 $\{U\}$ $\implies$ **C9:** $\{\neg T\}$.
>    - Từ C2a $\{\neg C, T\}$ và C9 $\{\neg T\}$ $\implies$ **C10:** $\{\neg C\}$.
>    - Từ C2b $\{\neg D, T\}$ và C9 $\{\neg T\}$ $\implies$ **C11:** $\{\neg D\}$.
>    - Từ C3 $\{C, D\}$ và C10 $\{\neg C\}$ $\implies$ **C12:** $\{D\}$.
>    - Từ C12 $\{D\}$ và C11 $\{\neg D\}$ $\implies$ **$\square$ (Câu rỗng — mâu thuẫn)**.
> - **Kết luận:** $KB \models (T \land U)$ được chứng minh.
