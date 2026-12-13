### 1. Engine AI Cờ Tướng dùng 7 kỹ thuật chính

| # | Kỹ thuật | Tác dụng chính | Vị trí trong [src/xiangqi/engine.py](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/engine.py) |
| :-: | :--- | :--- | :--- |
| 1 | **Iterative Deepening** | Tìm sâu dần `depth = 1 → max_depth`, lấy nước tốt tầng trước đặt lên đầu tầng sau & dừng đúng `time_limit` | `find_best_move()` ([L572](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/engine.py#L572)) |
| 2 | **Negamax + Alpha-Beta** | Gộp MAX/MIN thành 1 công thức đối xứng `score = -_search(..., -beta, -alpha)`, cắt nhánh khi `alpha >= beta` | `_search()` ([L496](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/engine.py#L496)) |
| 3 | **Zobrist Hashing + Transposition Table (`tt`)** | Băm thế cờ 64-bit cập nhật $O(1)$ để nhớ tối đa `400.000` thế cờ đã duyệt (với 3 cờ `EXACT`/`LOWER`/`UPPER` + bù `±ply` cho điểm chiếu bí) | `ZOBRIST` ([L63](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/engine.py#L63)), `self.tt` ([L513](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/engine.py#L513)) |
| 4 | **Move Ordering 4 tầng** | Thử nước mạnh trước để cắt tỉa tối đa: **TT move** → **ăn quân MVV-LVA** → **Killer moves** → **History heuristic** | `_order()` ([L444](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/engine.py#L444)) |
| 5 | **Check Extension** | Khi đang bị chiếu (`ply < 30`) tự cộng `depth += 1` để không dừng tính giữa đòn chiếu | `_search()` ([L506](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/engine.py#L506)) |
| 6 | **Quiescence Search** | Khi `depth <= 0`, tiếp tục duyệt riêng các nước **ăn quân** (kèm điểm đứng yên `stand-pat`) để tránh hiệu ứng chân trời | `_quiesce()` ([L466](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/engine.py#L466)) |
| 7 | **Đánh giá gia tăng $O(1)$ & `make`/`unmake`** | Bảng điểm chất quân + vị trí `VAL` và bảng nước đi dựng sẵn, đi/lùi tại chỗ không `clone` bàn cờ | `Position.make()` ([L240](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/engine.py#L240)) |

---

### 2. Luồng hoạt động từng bước khi chọn 1 nước đi

Khi gọi `ai.find_best_move(pos)`:

1. **Khởi tạo & Iterative Deepening (`depth = 1, 2, ..., max_depth`):**
   - Reset `killers`, `history`, `nodes` (nhưng **giữ nguyên `self.tt`** qua các nước đi), đặt mốc `deadline = start + time_limit`.
   - Sinh danh sách nước hợp lệ tại gốc `root_moves`. Ở mỗi tầng `depth`, đưa `best_move` của tầng `depth - 1` lên đầu rồi lần lượt thử từng nước bằng `pos.make(m)` → `-_search(pos, depth - 1, -INF, -alpha, 1)` → `pos.unmake()`.

2. **Bên trong mỗi nút đệ quy `_search(pos, depth, alpha, beta, ply)`:**
   - **Kiểm tra dừng sớm:** cứ `1024` nút kiểm tra hết giờ (`_check_time`); nếu thế cờ đã lặp `>= 2` lần (`pos.rep`) thì trả `0` (hòa).
   - **Gia hạn chiếu & chạm đáy:** nếu đang bị chiếu → `depth += 1`. Nếu `depth <= 0` → chuyển sang **`_quiesce()`** để giải quyết nốt các chuỗi ăn quân (dùng `stand = pos.evaluate()` làm điểm đứng yên, rồi chỉ thử các nước ăn quân theo MVV-LVA).
   - **Tra Transposition Table:** lấy mục `self.tt.get(pos.hash)`. Nếu dữ liệu đã lưu đủ sâu (`e_depth >= depth`) và thỏa cờ `EXACT` / `LOWER (>= beta)` / `UPPER (<= alpha)` thì **trả kết quả ngay** khỏi duyệt nhánh con!
   - **Sinh & sắp xếp nước đi:** sinh nước giả hợp lệ `pos.gen_moves()`, gọi `_order()` xếp ưu tiên 4 tầng (TT → MVV-LVA → Killer → History).
   - **Duyệt từng nước & cắt tỉa:** thử `make(m)`, nếu tự hở Tướng (`king_attacked`) thì `unmake()` bỏ qua; ngược lại đệ quy `-_search(...)`. Cập nhật `best` và `alpha`. Nếu **`alpha >= beta`** thì **cắt nhánh ngay** — nếu đó là nước không ăn quân (`cap == "."`) thì ghi vào `killers[ply]` và cộng `depth²` vào `history[m]`.
   - **Chiếu bí & lưu TT:** nếu không có nước hợp lệ nào (`legal == 0`) → trả `-MATE + ply`. Ngược lại xác định cờ `EXACT`/`LOWER`/`UPPER`, chuẩn hóa điểm chiếu bí theo `ply` và lưu vào `self.tt[pos.hash]`.

3. **Kết thúc ở gốc:**
   - Sau mỗi tầng `depth` hoàn tất, cập nhật `best_move` và `done_depth`. Nếu hết giờ giữa chừng (`self.stopped`), kết quả dở dang của tầng đang chạy sẽ bị bỏ qua để giữ nguyên nước tốt nhất của tầng hoàn chỉnh gần nhất (chỉ dùng `it_best` khi `done_depth == 0`, tức hết giờ ngay ở depth 1). Nếu đã tìm thấy đường chiếu bí (`abs(best_score) >= MATE_BOUND`), vòng lặp dừng ngay và trả về `SearchResult(best_move, best_score, done_depth, nodes, seconds)`.

*(Chính sự kết hợp của **Move Ordering + TT + Iterative Deepening** giúp Engine AI ở depth 3 chỉ duyệt `6.221` nút — giảm **92,4%** so với Minimax thuần `81.630` nút — và thắng **50–0** trước Alpha-Beta thuần depth 2.)*

Chìa khóa nằm ở **Adapter Pattern + Duck Typing**, và lớp wrapper chính là **`XiangqiBoard`** trong [src/xiangqi/board.py](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/board.py#L16-L130).

### 1. Vì sao chạy chung được mà không sửa lõi `Minimax` / `AlphaBeta` / `MCTS`?
Các thuật toán trong `src/minimax/` và `src/mcts/` không bị gắn cứng vào Tic-Tac-Toe, mà chỉ cần bàn cờ có đủ **giao diện 7 hàm/thuộc tính chuẩn**:
- `current_player` (`+1` / `-1` để đảo phe bằng `-player`)
- `clone()`
- `get_legal_moves()` → trả về list tuple 2 phần tử
- `make_move(*move)` (unpack tuple 2 phần tử)
- `is_terminal`, `winner`, `is_draw`

`XiangqiBoard` bọc `Position` của `engine.py` và "dịch" sang đúng giao diện đó (`RED → +1`, `BLACK → -1`, nước đi là tuple `(frm, to)` nên `make_move(*move)` chạy y hệt `(row, col)` của Gomoku).

---

### 2. Hai chỗ "cắm" logic đặc thù Cờ Tướng (Dependency Injection)
Khi khởi tạo agent cho Cờ Tướng (xem ví dụ ở [experiments/run_xiangqi_experiment.py](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/experiments/run_xiangqi_experiment.py#L53-L94)):

1. **Minimax & Alpha-Beta** — truyền `eval_fn=material_eval` ([src/xiangqi/board.py](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/board.py#L133-L142)):
   ```python
   MinimaxAgent(max_depth=3, eval_fn=material_eval)
   AlphaBetaAgent(max_depth=2, eval_fn=material_eval)
   ```
2. **MCTS-UCT** — truyền `rollout_fn` của Cờ Tướng ([src/xiangqi/rollout.py](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/rollout.py)):
   ```python
   MCTSAgent(iterations=100, c=1.4, rollout_fn=xiangqi_heuristic_rollout, uct_variant="progressive_bias")
   ```
   - Riêng khi bật **`progressive_bias`**, `MCTSNode._get_heuristic()` ([src/mcts/node.py](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/mcts/node.py#L42-L43)) tự nhận diện `hasattr(self.board, "evaluate_heuristic")` và gọi sang `XiangqiBoard.evaluate_heuristic()` ([src/xiangqi/board.py](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/board.py#L118-L127)) thay vì gọi hàm `evaluate()` của Gomoku.

---

### 3. Wrapper cho Engine AI chuyên biệt
Cũng ngay trong [src/xiangqi/board.py](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/src/xiangqi/board.py#L145-L158) có thêm lớp **`XiangqiEngineAgent`**: bọc lớp `AI` của `engine.py` theo cùng chuẩn `get_move(board)` và `nodes_visited`, giúp `ui.py`, `main.py` và `run_xiangqi_experiment.py` gọi cả 4 tác tử (`Minimax`, `Alpha-Beta`, `MCTS`, `Engine AI`) theo đúng một kiểu duy nhất.