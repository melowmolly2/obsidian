---
tags:
  - AI
  - Search
  - Uninformed-Search
  - AND-OR-Graph
  - VNU-UET
---

# Bài 2 — Tìm kiếm mù (Uninformed Search) & Đồ thị VÀ/HOẶC

> [!abstract] Mục tiêu bài học
> - Mô hình hóa bài toán tìm kiếm theo cả hai chuẩn: **Đinh Mạnh Tường** $(U, u_0, R, T)$ và **AIMA 4e** (5 thành phần).
> - Phân biệt **Tree Search** và **Graph Search** (xử lý trạng thái lặp / `explored` set).
> - Nắm chắc nguyên lý, điều kiện tối ưu/đầy đủ và độ phức tạp ($b, d, m, C^*, \epsilon$) của **6 chiến thuật tìm kiếm mù**: BFS, UCS/Dijkstra, DFS, DLS, IDS, Bidirectional Search.
> - Hiểu phương pháp **quy vấn đề về các vấn đề con** và thuật toán giải **Đồ thị VÀ/HOẶC (AND/OR Graph)**.

← Trước đó: [[Bài 1 - Nhập môn TTNT và Tác nhân thông minh]] | Tiếp theo → [[Bài 3 - Tìm kiếm Heuristic, Tối ưu và Cực trị cục bộ]]


<!-- YT_VIDEO_LINKS_START -->
> [!info]+ Video (VI — 08:15): Tập 2: Đi Trong Bóng Tối — Tìm Kiếm Mù (BFS, UCS, DFS, IDS, 2 Chiều & AND/OR)
> ![Tập 2: Đi Trong Bóng Tối — Tìm Kiếm Mù (BFS, UCS, DFS, IDS, 2 Chiều & AND/OR)](https://www.youtube.com/watch?v=uzhnezMqqro)

> [!info]- Video (EN — 08:11): EP02: Walking in the Dark — Uninformed Search (BFS, UCS, DFS, IDS & AND/OR)
> ![EP02: Walking in the Dark — Uninformed Search (BFS, UCS, DFS, IDS & AND/OR)](https://www.youtube.com/watch?v=s1du4WXFdO0)

> Trọn bộ 18 tập: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]] | [Playlist VI](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [Playlist EN](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## 1. Mô hình hóa bài toán tìm kiếm

### Hai cách phát biểu tương đương
- **Giáo trình Đinh Mạnh Tường:** bộ bốn $(U, u_0, R, T)$
  - $U$: tập trạng thái (không gian trạng thái)
  - $u_0 \in U$: trạng thái ban đầu
  - $R$: tập toán tử (hàm chuyển trạng thái)
  - $T \subseteq U$: tập trạng thái kết thúc (đích)
- **AIMA 4e:** bộ 5 thành phần
  1. **Initial state ($s_0$)**
  2. **Actions($s$):** tập hành động hợp lệ tại $s$
  3. **Transition model Result($s, a$):** trả về trạng thái mới $s'$
  4. **Goal test Is-Goal($s$):** kiểm tra $s$ có phải đích không
  5. **Path cost $c(s, a, s') \ge 0$:** chi phí bước đi; tổng chi phí đường đi là $g(n)$

> [!important] 4 tiêu chí đánh giá thuật toán tìm kiếm
> 1. **Completeness (Tính đầy đủ):** có chắc chắn tìm được nghiệm nếu tồn tại nghiệm không?
> 2. **Optimality (Tính tối ưu):** có chắc tìm được nghiệm có chi phí đường đi $g$ nhỏ nhất (hoặc ít bước nhất nếu chi phí bước đều $= 1$) không?
> 3. **Time Complexity:** số nút được sinh/duyệt theo nhân tố rẽ nhánh $b$ (branching factor), độ sâu nghiệm nông nhất $d$, độ sâu tối đa cây $m$.
> 4. **Space Complexity:** số nút tối đa lưu trong bộ nhớ (`frontier` + `explored`).

### Phân biệt Search Node và State, Tree Search và Graph Search
- **State:** cấu hình của thế giới thực; hai đường đi khác nhau có thể dẫn tới *cùng một state*.
- **Search Node:** cấu trúc dữ liệu trong cây tìm kiếm gồm `(state, parent, action, path_cost g, depth)`.
- **Tree Search:** không kiểm tra trạng thái đã thăm $\to$ có thể lặp vô hạn khi đồ thị có chu trình.
- **Graph Search:** dùng thêm tập `explored` (closed list) để bỏ qua các trạng thái đã phát triển.
  - **BFS / DFS dùng `explored`:** kiểm tra đích **khi sinh nút con** (early goal test) hay **khi lấy ra khỏi `frontier`** (late goal test)?
  - **Cảnh báo:** với **UCS** và **$A^*$**, chỉ được kiểm tra đích **khi lấy nút ra khỏi Priority Queue**, tuyệt đối không kết luận ngay lúc sinh nút con vì có thể còn đường đi khác rẻ hơn!

---

## 2. Sáu chiến lược tìm kiếm mù (Uninformed / Blind Search)

Tìm kiếm mù không có thông tin đánh giá khoảng cách tới đích, chỉ phân biệt được đích với không phải đích.

```mermaid
flowchart LR
    Uninf["Tìm kiếm mù"] --> Q["FIFO Queue -> BFS"]
    Uninf --> PQ["Priority Queue theo g(n) -> UCS / Dijkstra"]
    Uninf --> ST["LIFO Stack -> DFS"]
    ST --> DLS["Giới hạn độ sâu l -> DLS"]
    DLS --> IDS["Tăng dần l = 0,1,2... -> IDS"]
    Uninf --> Bi["Hai phía s0 ↔ Goal -> Bidirectional"]
```

### 2.1. Tìm kiếm theo chiều rộng (BFS — Breadth-First Search)
- **Cấu trúc `frontier`:** Hàng đợi **FIFO** (mở rộng tất cả các nút ở độ sâu $k$ trước khi sang $k+1$).
- **Đầy đủ:** Có (nếu $b$ hữu hạn và $d$ hữu hạn).
- **Tối ưu:** Chỉ tối ưu khi **chi phí mọi bước bằng nhau** (vd: đều $= 1$).
- **Độ phức tạp:**
  - Tổng số nút sinh tới độ sâu $d$: $1 + b + b^2 + \dots + b^d = O(b^d)$ (nếu kiểm tra đích muộn ở tầng $d+1$ là $O(b^{d+1})$).
  - **Bộ nhớ:** $O(b^d)$ — **điểm nghẽn lớn nhất của BFS** (hết RAM rất nhanh trước khi hết thời gian!).

### 2.2. Tìm kiếm giá thành đồng nhất (UCS — Uniform-Cost Search)
- Mở rộng nút có **chi phí đường đi tích lũy $g(n)$ nhỏ nhất** bằng **Hàng đợi ưu tiên (Min-Heap)**.
- Khi tìm được đường tới nút đã nằm trong `frontier` với chi phí $g$ lớn hơn, cần **cập nhật giảm khóa (decrease-key)**.
- **Đầy đủ & Tối ưu:** Có, nếu mọi chi phí bước $c(s, a, s') \ge \epsilon > 0$ (tránh chu trình tổng chi phí $0$ lặp vô hạn).
- **Độ phức tạp thời gian & bộ nhớ:**

$$O\left(b^{1 + \lfloor C^* / \epsilon \rfloor}\right)$$

với $C^*$ là chi phí nghiệm tối ưu và $\epsilon$ là chi phí bước nhỏ nhất dương. Khi mọi bước có chi phí $= 1$, UCS suy biến thành BFS.

### 2.3. Tìm kiếm theo chiều sâu (DFS — Depth-First Search)
- **Cấu trúc `frontier`:** Ngăn xếp **LIFO** (hoặc đệ quy).
- **Đầy đủ:**
  - *Tree Search:* **Không** (lặp vô hạn trên đồ thị có chu trình hoặc nhánh vô hạn).
  - *Graph Search (không gian hữu hạn):* **Có**.
- **Tối ưu:** **Không** (trả về nghiệm đầu tiên gặp ở nhánh trái nhất, dù sâu và đắt hơn).
- **Độ phức tạp:**
  - Thời gian: $O(b^m)$ (rất tệ nếu $m \gg d$ hoặc $m = \infty$).
  - **Bộ nhớ:** chỉ $O(bm)$ (Tree Search) — cực kỳ tiết kiệm RAM!

### 2.4. Tìm kiếm giới hạn độ sâu (DLS) & Sâu dần (IDS — Iterative Deepening Search)
- **DLS (Depth-Limited Search):** chạy DFS với giới hạn độ sâu $l$; dừng phát triển nếu $\text{depth}(n) = l$.
  - Nhược điểm: không đầy đủ nếu chọn $l < d$, không tối ưu nếu $l > d$. Trả về `cutoff` (chạm giới hạn) để phân biệt với `failure` (hết đường thật).
- **IDS (Iterative Deepening Depth-First Search):** lặp $l = 0, 1, 2, \dots$ và gọi DLS($l$) đến khi thấy đích (hoặc không còn nút nào bị `cutoff`).
- **Tại sao lặp lại từ đầu mà IDS không tốn nhiều thời gian hơn BFS?**
  Vì phần lớn số nút nằm ở tầng sâu nhất! Tổng số nút sinh:

$$N(\text{IDS}) = (d)b + (d-1)b^2 + \dots + (1)b^d = O(b^d)$$

  Ví dụ với $b=10, d=5$: $N(\text{BFS}) \approx 111{,}110$ còn $N(\text{IDS}) \approx 123{,}456$ (chỉ dư $\approx 11\%$), trong khi bộ nhớ giảm từ $O(b^d)$ xuống **$O(bd)$**!

> [!tip] Kết luận vàng AIMA
> **IDS là chiến lược tìm kiếm mù ưu việt nhất** khi không gian tìm kiếm lớn, không biết trước độ sâu nghiệm $d$, và chi phí bước đồng nhất.

### 2.5. Tìm kiếm hai chiều (Bidirectional Search)
- Chạy đồng thời hai tìm kiếm: **thuận** từ $u_0$ và **ngược** từ $T$, dừng khi hai `frontier` giao nhau.
- Độ phức tạp giảm từ $O(b^d)$ xuống **$O(b^{d/2})$** cả thời gian lẫn bộ nhớ!
- *Điều kiện khó:* phải định nghĩa được **hàm sinh tiền nhiệm (predecessors)** đi ngược từ đích (khó trong bài toán đích chỉ cho bởi điều kiện trừu tượng như 8-Hậu).

### Bảng tổng hợp so sánh 6 thuật toán tìm kiếm mù

| Tiêu chí | BFS | UCS | DFS (Tree / Graph) | DLS | IDS | Bidirectional |
|---|---|---|---|---|---|---|
| **Completeness** | Có$^a$ | Có$^{a,b}$ | Không / Có$^c$ | Nếu $l \ge d$ | Có$^a$ | Có$^{a,d}$ |
| **Optimality** | Có$^e$ | Có$^{b}$ | Không | Không | Có$^e$ | Có$^{d,e}$ |
| **Time** | $O(b^d)$ | $O(b^{1+\lfloor C^*/\epsilon\rfloor})$ | $O(b^m)$ | $O(b^l)$ | $O(b^d)$ | $O(b^{d/2})$ |
| **Space** | $O(b^d)$ | $O(b^{1+\lfloor C^*/\epsilon\rfloor})$ | $O(bm)$ / $O(\|V\|)$ | $O(bl)$ | $O(bd)$ | $O(b^{d/2})$ |

*Ghi chú điều kiện:* $^a$ $b$ hữu hạn; $^b$ chi phí bước $\ge \epsilon > 0$; $^c$ không gian trạng thái hữu hạn (Graph Search); $^d$ cả hai phía đều dùng BFS; $^e$ chi phí bước bằng nhau (hoặc là hàm không giảm theo độ sâu).

---

## 3. Quy vấn đề về vấn đề con & Đồ thị VÀ/HOẶC (AND/OR Graph)

*(Trọng tâm Chương 1 — Giáo trình Đinh Mạnh Tường; cũng xuất hiện trong AIMA Ch 4 với môi trường bất định Nondeterministic)*

### 3.1. Tư tưởng quy vấn đề (Problem Reduction)
- Thay vì chỉ chọn *một* hành động nối tiếp nhau (đồ thị HOẶC thuần túy), nhiều bài toán lớn (như Tháp Hà Nội, tính tích phân hình thức, lập kế hoạch, chứng minh định lý) được **phân rã thành các bài toán con độc lập**.
- **Đỉnh HOẶC (OR node):** chỉ cần giải được **ít nhất 1** đỉnh con (chọn phương án).
- **Đỉnh VÀ (AND node — vẽ cung nối có vòng cung ngang):** phải giải được **tất cả** các đỉnh con (phân rã bài toán thành các bài toán con phải cùng giải).
- **Đỉnh kết thúc (Terminal / Primitive solved node):** bài toán sơ cấp đã có lời giải ngay.

### 3.2. Nghiệm trên đồ thị VÀ/HOẶC (Solution Subgraph / Contingency Plan)
Nghiệm không còn là một *đường đi thẳng*, mà là một **cây con nghiệm (hoặc kế hoạch điều kiện)** thỏa:
1. Chứa gốc $u_0$.
2. Mọi nút **HOẶC** không phải lá trong nghiệm chọn **đúng 1** nút con.
3. Mọi nút **VÀ** trong nghiệm chứa **tất cả** các nút con của nó.
4. Mọi nút lá đều là nút giải được (terminal solved) và không chứa chu trình.

### 3.3. Thuật toán đánh giá tính giải được `Solvable(u)` (khi đồ thị không chu trình)
```text
function Solvable(u):
    if u là đỉnh kết thúc giải được: return True
    if u là lá không có con (bế tắc): return False
    if u là đỉnh HOẶC:
        for each con v của u:
            if Solvable(v) == True: return True
        return False
    if u là đỉnh VÀ:
        for each con v của u:
            if Solvable(v) == False: return False
        return True
```

> [!example] Ví dụ kinh điển: Tháp Hà Nội 3 đĩa ($A \to C$ dùng $B$)
> Để chuyển $n$ đĩa từ $A \to C$ (`Move(n, A, C, B)`), ta phân rã **đỉnh VÀ** thành 3 bài toán con phải giải đủ:
> 1. `Move(n-1, A, B, C)`
> 2. `Move(1, A, C, B)` *(đỉnh sơ cấp — giải ngay)*
> 3. `Move(n-1, B, C, A)`

---

## Liên kết & Tự kiểm tra

- Ghi chú bài giảng & sách liên quan: [[Lecture 2 - Solving problems by searching uniformed or blind search strategies]], [[sách/Chương 1|Sách - Chương 1: Tìm kiếm mù]]
- Tài liệu & minh họa slide Bài 2: [OpenAI — Learning to Reason with LLMs (o1)](https://openai.com/index/learning-to-reason-with-llms/) | [GIF minh họa thuật toán Dijkstra (Wikipedia)](https://en.wikipedia.org/wiki/File:Dijkstras_progress_animation.gif)
- Tiếp theo: [[Bài 3 - Tìm kiếm Heuristic, Tối ưu và Cực trị cục bộ]]

### Câu hỏi tự kiểm tra nhanh
1. Cho một đồ thị có trọng số cạnh dương không đều: BFS, IDS hay UCS tìm được đường đi chi phí nhỏ nhất? Tại sao?
2. Giải thích vì sao với **Graph Search + UCS**, nếu đặt goal test lúc sinh nút con (thay vì lúc `pop` khỏi Priority Queue) có thể trả về nghiệm sai.
3. Sự khác biệt căn bản giữa **nghiệm của bài toán tìm kiếm thường** và **nghiệm trên đồ thị VÀ/HOẶC** là gì?
