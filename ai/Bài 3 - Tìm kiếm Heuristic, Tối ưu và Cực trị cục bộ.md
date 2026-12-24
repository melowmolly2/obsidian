---
tags:
  - AI
  - Heuristic-Search
  - A-Star
  - Optimization
  - Local-Search
  - VNU-UET
---

# Bài 3 — Tìm kiếm Heuristic, Tối ưu & Cực trị cục bộ

> [!abstract] Mục tiêu bài học
> - Hiểu hàm đánh giá $h(n)$ và các thuật toán tìm kiếm kinh nghiệm: **Greedy Best-First Search**, **Beam Search**, **$A^*$**, **IDA\***, **RBFS**, **SMA\***.
> - Nắm chắc điều kiện **Admissible** và **Consistent (Monotone)** để chứng minh tính tối ưu của $A^*$; hiểu **Dominance** và kỹ thuật tạo heuristic bằng **Relaxed Problem** / **Pattern Database**.
> - Thành thạo thuật toán **Nhánh và Cận (Branch & Bound)** trong giáo trình Đinh Mạnh Tường.
> - Nắm vững các thuật toán tìm kiếm cục bộ & tối ưu hóa: **Leo đồi (Hill Climbing)**, **Simulated Annealing**, **Local Beam Search**, **Thuật toán di truyền (Genetic Algorithm)** và tìm kiếm trong không gian liên tục.

← Trước đó: [[Bài 2 - Tìm kiếm mù và Đồ thị VÀ-HOẶC]] | Tiếp theo → [[Bài 4 - Bài toán thỏa mãn ràng buộc (CSP) và Tìm kiếm đối kháng]]


<!-- YT_VIDEO_LINKS_START -->
> [!info]+ Video (VI — 07:17): Tập 3: La Bàn A* — Tìm Kiếm Heuristic, Admissible, Consistent, IDA* & Nhánh Cận
> ![Tập 3: La Bàn A* — Tìm Kiếm Heuristic, Admissible, Consistent, IDA* & Nhánh Cận](https://www.youtube.com/watch?v=MsPiWRH699A)

> [!info]- Video (EN — 07:17): EP03: The A* Compass — Heuristic Search, Admissibility, IDA* & Branch & Bound
> ![EP03: The A* Compass — Heuristic Search, Admissibility, IDA* & Branch & Bound](https://www.youtube.com/watch?v=0-Cu6jYigXQ)

> [!info]+ Video (VI — 05:20): Tập 4: Thoát Khỏi Thung Lũng Cục Bộ — Hill Climbing, Simulated Annealing & GA
> ![Tập 4: Thoát Khỏi Thung Lũng Cục Bộ — Hill Climbing, Simulated Annealing & GA](https://www.youtube.com/watch?v=vZku1y0jeG0)

> [!info]- Video (EN — 05:50): EP04: Escaping Local Valleys — Hill Climbing, Simulated Annealing & GA
> ![EP04: Escaping Local Valleys — Hill Climbing, Simulated Annealing & GA](https://www.youtube.com/watch?v=dmMjXJ0Cp74)

> Trọn bộ 18 tập: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]] | [Playlist VI](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [Playlist EN](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## 1. Hàm đánh giá Heuristic & Tìm kiếm tốt nhất-đầu tiên

- **Hàm heuristic $h(n)$:** ước lượng chi phí đường đi rẻ nhất từ trạng thái $n$ tới trạng thái đích; bắt buộc $h(n) \ge 0$ và $h(\text{goal}) = 0$.
- **Quan hệ cấu trúc (Đinh Mạnh Tường Ch 2):**
  - **Best-First Search (Tìm kiếm tốt nhất – đầu tiên):** dùng Priority Queue sắp xếp nút theo $f(n)$ (tổng quát hóa BFS/UCS bằng hàm đánh giá).
  - **Hill Climbing (Leo đồi):** giống DFS nhưng sắp xếp các con vừa sinh theo $h$ trước khi đẩy lên đỉnh Stack.
  - **Beam Search (Tìm kiếm chùm):** giống Best-First / BFS theo tầng, nhưng ở mỗi bước chỉ giữ lại tối đa **$k$ nút tốt nhất** (*beam width* $k$). Giảm mạnh bộ nhớ xuống $O(k)$ nhưng **mất tính đầy đủ và tối ưu**.

### Greedy Best-First Search
- Chọn nút mở rộng có **$f(n) = h(n)$ nhỏ nhất** ("tham lam" hướng thẳng về đích, bỏ qua chi phí đã đi $g(n)$).
- **Completeness:** *Tree Search* **Không** (dễ kẹt chu trình); *Graph Search (không gian hữu hạn)* **Có**.
- **Optimality:** **Không** (có thể đi đường vòng tổng chi phí lớn chỉ vì ban đầu có vẻ gần đích).
- **Độ phức tạp:** Trường hợp xấu nhất $O(b^m)$ thời gian & bộ nhớ, nhưng thực tế nhanh hơn nhiều nếu $h$ tốt.

---

## 2. Thuật toán $A^*$ và Chứng minh tính tối ưu

### 2.1. Hàm đánh giá của $A^*$
$$f(n) = g(n) + h(n)$$
- $g(n)$: chi phí thực tế từ trạng thái đầu $s_0$ đến $n$.
- $h(n)$: chi phí ước lượng từ $n$ đến đích.
- $f(n)$: ước lượng tổng chi phí đường đi rẻ nhất đi qua $n$.

### 2.2. Hai tính chất nền tảng của $h(n)$

> [!important] Admissible vs Consistent (Monotone)
> 1. **Chấp nhận được (Admissible):** với mọi nút $n$, $h(n)$ **không bao giờ đánh giá quá cao** chi phí thật $h^*(n)$ tới đích:
>    $$0 \le h(n) \le h^*(n) \quad \forall n$$
>    *(Hệ quả: $h(\text{goal}) = 0$).*
> 2. **Nhất quán / Đơn điệu (Consistent / Monotonicity):** với mọi nút $n$ và mọi nút kế tiếp $n'$ qua hành động $a$ (bất đẳng thức tam giác):
>    $$h(n) \le c(n, a, n') + h(n')$$

- **Quan hệ:** **Consistent $\implies$ Admissible** (chứng minh bằng quy nạp dọc theo đường đi tối ưu tới đích). Ngược lại không luôn đúng, nhưng hầu hết heuristic tự nhiên đều consistent.
- **Tính chất $f$ tăng đơn điệu khi $h$ consistent:**

$$f(n') = g(n') + h(n') = g(n) + c(n,a,n') + h(n') \ge g(n) + h(n) = f(n)$$

### 2.3. Tính đầy đủ & tối ưu của $A^*$
- **Trên Tree Search:** $A^*$ **tối ưu** nếu $h(n)$ **admissible**.
- **Trên Graph Search (không mở lại nút trong `closed`):** $A^*$ **tối ưu** nếu $h(n)$ **consistent**.
  - Khi một nút $n$ được lấy ra khỏi `frontier` lần đầu tiên, đường đi tới $n$ **chắc chắn đã tối ưu** ($g(n) = g^*(n)$).
  - Nếu $h$ chỉ *admissible* mà *không consistent* trên Graph Search: cần cho phép cập nhật lại cha / đưa nút từ `closed` trở lại `open` nếu tìm được $g(n)$ nhỏ hơn!
- **Tính đầy đủ:** Có, miễn là mọi chi phí bước $\ge \epsilon > 0$ và nhân tố rẽ nhánh hữu hạn (do chỉ có hữu hạn nút có $f(n) \le C^*$).
- **Tối ưu hiệu quả (Optimally Efficient):** Không một thuật toán tối ưu nào khác cùng thông tin $h$ có thể mở rộng ít nút hơn $A^*$ (trừ các nút hòa có $f(n) = C^*$).
- **Phá vỡ hòa (Tie-breaking trong $A^*$):** Khi nhiều nút trong `frontier` có cùng giá trị $f(n)$, ưu tiên mở nút có **$h(n)$ nhỏ hơn** (tức **$g(n)$ lớn hơn**, gần đích hơn) hoặc cộng nhiễu rất nhỏ vào $h(n)$ để tránh mở rộng dàn trải trên vùng đồng mức $f$.

### 2.4. Cách thiết kế & so sánh Heuristic
- **Dominance (Tính trội):** Nếu $h_2(n) \ge h_1(n)$ với mọi $n$ và cả hai đều admissible, thì **$h_2$ trội hơn $h_1$** ($h_2$ *dominates* $h_1$) $\implies A^*$ dùng $h_2$ luôn mở rộng **ít hoặc bằng** số nút so với $h_1$.
  - *Ví dụ 8-puzzle:* $h_2$ (tổng khoảng cách Manhattan) $\ge h_1$ (số ô sai vị trí) $\implies h_2$ trội hơn $h_1$.
- **Lấy cực đại nhiều heuristic admissible:** $h(n) = \max(h_1(n), \dots, h_k(n))$ vẫn admissible và trội hơn tất cả $h_i$.
- **Phương pháp tạo heuristic:**
  - **Relaxed Problem (Bài toán nới lỏng):** bỏ bớt điều kiện ràng buộc của bài toán gốc; chi phí nghiệm tối ưu của bài toán nới lỏng là một heuristic admissible (và consistent!) cho bài toán gốc.
  - **Pattern Databases (PDB):** giải chính xác bài toán con (chỉ xét một tập con quân cờ/ô) rồi lưu vào bảng tra cứu; **Disjoint Pattern Databases** có thể *cộng* lại mà vẫn admissible.
- **Chọn nhanh heuristic trên lưới 2D & đồng nhất thang đo (*scale*):**
  - *4 hướng (lên/xuống/trái/phải):* **Manhattan** $h = D \cdot (|dx| + |dy|)$.
  - *8 hướng (thêm đường chéo chi phí $D_2$):* **Diagonal / Octile** $h = D(|dx| + |dy|) + (D_2 - 2D)\min(|dx|, |dy|)$ (với $D_2 = D$ là *Chebyshev*, $D_2 = \sqrt{2}D$ là *Octile*).
  - *Di chuyển mọi hướng tự do:* **Euclidean** $h = D\sqrt{dx^2 + dy^2}$.
  - *Lưu ý thang đo:* $h(n)$ và $g(n)$ **phải cùng đơn vị/thang đo**; nếu $h$ nhân quá nhỏ ($h \ll h^*$), $A^*$ mở rộng dàn trải gần như Dijkstra; nếu $h$ lớn hơn $h^*$, $A^*$ chạy nhanh hơn nhưng mất tính tối ưu.

---

## 3. Các biến thể tiết kiệm bộ nhớ & Nhánh và Cận

Nhược điểm lớn nhất của $A^*$ chuẩn là **bộ nhớ $O(b^d)$** (lưu toàn bộ nút sinh ra).

| Thuật toán | Ý tưởng cốt lõi | Tối ưu? | Bộ nhớ |
|---|---|---|---|
| **Weighted $A^*$** | Dùng $f(n) = g(n) + W \cdot h(n)$ với $W > 1$ | Không ($C \le W \cdot C^*$) | $O(b^d)$ (nhưng mở ít nút hơn) |
| **IDA\* (Iterative Deepening $A^*$)** | Giống IDS nhưng cắt theo **ngưỡng $f$-cost** (`f-limit`), mỗi vòng tăng ngưỡng bằng $\min f$ vượt ngưỡng ở vòng trước | Có (nếu $h$ admissible) | **$O(bd)$** |
| **RBFS (Recursive Best-First Search)** | Đệ quy kiểu DFS giữ biến `f_limit` là giá trị $f$ tốt nhất của nhánh anh em thay thế; khi quay lui cập nhật $f$ cha bằng giá trị tốt nhất của con | Có (nếu $h$ admissible) | **$O(bd)$** |
| **SMA\* (Simplified Memory-Bounded $A^*$)** | Giới hạn bộ nhớ cố định; khi đầy, **xóa nút lá tệ nhất** (có $f$ lớn nhất) nhưng **nhớ lại giá trị $f$ tốt nhất lên nút cha** | Có (nếu nghiệm vừa bộ nhớ) | Cố định theo RAM |

### Thuật toán Nhánh và Cận (Branch & Bound — Đinh Mạnh Tường Ch 3)
Tìm đường đi chi phí nhỏ nhất (hoặc tối ưu nghiệm) bằng chiến lược **DFS kết hợp cận dưới + kỷ lục tạm thời `cost`**:
1. Khởi tạo cận trên tốt nhất hiện biết: $\text{cost} = +\infty$.
2. Khi phát triển nút $u$, sắp xếp các con $v$ theo thứ tự ưu tiên heuristic $f(v) = g(v) + h(v)$ nhỏ đến lớn.
3. **Cắt tỉa (Pruning):** nếu $f(v) \ge \text{cost}$ (ước lượng đã tệ hơn hoặc bằng kỷ lục tốt nhất hiện tại, với $h$ là cận dưới không đánh giá quá cao), **cắt bỏ ngay nhánh $v$** không cần duyệt sâu hơn!
4. Khi gặp một đỉnh đích mới với chi phí $g < \text{cost}$, cập nhật $\text{cost} \leftarrow g$ và tiếp tục tìm đến khi hết cây để chứng minh tối ưu.

---

## 4. Tìm kiếm cục bộ (Local Search) & Tối ưu hóa

![[viz_ai_local_search_astar.png]]
*Các điểm bẫy trong không gian trạng thái Hill Climbing (cực đại cục bộ, bình nguyên) và xác suất chấp nhận bước xấu $P = e^{\Delta E/T}$ trong Simulated Annealing.*

Khi **chỉ quan tâm trạng thái đích** (như 8-Hậu, lập lịch, thiết kế mạch, TSP) mà không quan tâm đường đi tới nó, ta dùng Local Search với bộ nhớ chỉ $O(1)$.

```mermaid
flowchart LR
    LC["Local Search"] --> HC["Hill Climbing: Chỉ đi lên -> Kẹt cực trị địa phương"]
    LC --> SA["Simulated Annealing: Chấp nhận bước xấu theo xác suất e^(ΔE/T)"]
    LC --> BS["Local Beam Search: Theo dõi song song k trạng thái tốt nhất"]
    LC --> GA["Genetic Algorithm: Selection + Crossover + Mutation"]
```

### 4.1. Leo đồi (Hill Climbing) & Các điểm kẹt
Chọn trạng thái láng giềng làm cải thiện hàm mục tiêu nhiều nhất (`steepest-ascent`).
- **4 bẫy kinh điển khiến Hill Climbing dừng sớm:**
  1. **Cực đại/cực tiểu địa phương (Local Maxima/Minima):** tốt hơn mọi láng giềng nhưng kém hơn cực trị toàn cục.
  2. **Cao nguyên (Plateau / Flat local maximum):** vùng bằng phẳng đạo hàm/chênh lệch $= 0$.
  3. **Sống núi (Ridge):** dãy cực đại hẹp nhưng các bước di chuyển theo trục tọa độ đều đi xuống.
- **Cách khắc phục:**
  - *Sideways moves* (giới hạn số bước đi ngang), *Stochastic Hill Climbing*, *First-choice Hill Climbing*, và đặc biệt **Random-restart Hill Climbing** (khởi động lại ngẫu nhiên nhiều lần — đầy đủ tiệm cận 1).

### 4.2. Luyện kim mô phỏng (Simulated Annealing — SA)
Kết hợp Hill Climbing với bước đi ngẫu nhiên giảm dần "nhiệt độ" $T$:
- Nếu bước chuyển tới $s'$ làm **tốt hơn** ($\Delta E = \text{Value}(s') - \text{Value}(s) > 0$, hoặc $\Delta f < 0$ với bài toán cực tiểu): **luôn chấp nhận**.
- Nếu bước chuyển làm **xấu đi** ($\Delta E < 0$): vẫn chấp nhận với xác suất:

$$P(\text{chấp nhận}) = \exp\left(\frac{\Delta E}{T}\right)$$

- Khi $T$ lớn (giai đoạn đầu): dễ nhảy thoát bẫy cực trị địa phương. Khi $T \to 0$: gần như Hill Climbing thuần túy hội tụ về cực trị. Nếu $T$ giảm đủ chậm ($T_t \ge c / \log t$), SA hội tụ về cực trị toàn cục với xác suất $\to 1$.

### 4.3. Local Beam Search
- Duy trì **$k$ trạng thái** song song; tại mỗi bước sinh toàn bộ láng giềng của cả $k$ trạng thái và chọn **$k$ trạng thái tốt nhất**.
- *Khác với $k$ lần Random-restart độc lập:* các trạng thái có **chia sẻ thông tin** — trạng thái tốt sinh thêm nhánh để cả $k$ tia tập trung vào vùng hứa hẹn.
- *Stochastic Beam Search:* chọn $k$ trạng thái tiếp theo một cách ngẫu nhiên có trọng số theo giá trị thích nghi (giống chọn lọc tự nhiên) để tránh mất đa dạng.

### 4.4. Thuật toán Di truyền (Genetic Algorithm — GA)
Biến thể của Stochastic Beam Search trong đó trạng thái mới được tạo từ **hai cá thể cha mẹ** qua lai ghép và đột biến:
1. **Mã hóa (Representation):** mỗi cá thể (chromosome) là một chuỗi giá trị (vd: chuỗi vị trí 8 quân hậu).
2. **Hàm thích nghi (Fitness Function):** đánh giá độ tốt của cá thể (vd: số cặp hậu không tấn công nhau, tối đa $\binom{8}{2} = 28$).
3. **Chọn lọc (Selection):** xác suất chọn tỷ lệ với fitness (Roulette Wheel / Tournament Selection).
4. **Lai ghép (Crossover):** cắt tại một/nhiều điểm lai và tráo đổi đoạn gen giữa hai cha mẹ.
5. **Đột biến (Mutation):** biến đổi ngẫu nhiên một gen với xác suất nhỏ $p_m$ để duy trì đa dạng quần thể, thoát cực trị địa phương.

### 4.5. Tìm kiếm trong không gian liên tục (AIMA Ch 4)
Khi biến trạng thái $\mathbf{x} \in \mathbb{R}^n$:
- **Gradient Descent / Ascent:** $\mathbf{x} \leftarrow \mathbf{x} \pm \alpha \nabla f(\mathbf{x})$ (với $\alpha$ là *step size* / learning rate).
- **Newton–Raphson:** dùng ma trận Hessian $\mathbf{H}_f$ bậc hai: $\mathbf{x} \leftarrow \mathbf{x} - \mathbf{H}_f^{-1}(\mathbf{x}) \nabla f(\mathbf{x})$ hội tụ bậc hai nhanh quanh cực trị.

---

## Liên kết & Tự kiểm tra

- Ghi chú bài giảng & sách liên quan: [[Lecture 3]], [[sách/Chương 2|Sách - Chương 2: Tìm kiếm kinh nghiệm]]
- Tài liệu & minh họa slide Bài 3: [So sánh A* (Amit Patel — Stanford)](http://theory.stanford.edu/~amitp/GameProgramming/AStarComparison.html) | [GIF minh họa A* (Wikipedia)](https://en.wikipedia.org/wiki/File:Astar_progress_animation.gif) | [GIF minh họa Weighted A* với $\epsilon = 5$ (Wikipedia)](https://en.wikipedia.org/wiki/File:Weighted_A_star_with_eps_5.gif)
- Trước đó: [[Bài 2 - Tìm kiếm mù và Đồ thị VÀ-HOẶC]] | Tiếp theo: [[Bài 4 - Bài toán thỏa mãn ràng buộc (CSP) và Tìm kiếm đối kháng]]

### Câu hỏi tự kiểm tra nhanh
1. Chứng minh rằng nếu $h(n)$ **consistent**, thì với mọi cung $(n, n')$, ta luôn có $f(n') \ge f(n)$, và suy ra $h(n) \le h^*(n)$.
2. Trong Graph Search, nếu dùng một heuristic chỉ *admissible* nhưng **không consistent**, cần sửa đổi bước xử lý tập `closed` trong $A^*$ như thế nào để đảm bảo vẫn tìm ra nghiệm tối ưu?
3. So sánh cơ chế thoát cực trị địa phương của **Simulated Annealing**, **Random-restart Hill Climbing** và **Genetic Algorithm**.
