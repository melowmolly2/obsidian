Đúng. Kỹ thuật này gọi là **Move Ordering** (sắp xếp nước đi) và là yếu tố quyết định hiệu năng của thuật toán cắt tỉa Alpha-Beta.

  

Nếu ở mọi nút đều duyệt được nước đi tốt nhất đầu tiên, độ phức tạp giảm từ $O(b^d)$ xuống mức tối ưu lý thuyết $O(b^{d/2})$, giúp thuật toán tìm kiếm sâu gấp đôi trong cùng thời gian.

  

### Tại sao duyệt con tốt nhất trước lại hiệu quả?

- **Ở nút MAX:** Duyệt nước tốt nhất trước sẽ đẩy cận dưới $\alpha$ lên rất cao ngay lập tức. Khi xét các nhánh anh em tiếp theo, các nhánh yếu ở phía đối thủ (MIN) dễ dàng trả về giá trị $\le \alpha$, gây ra cắt tỉa hàng loạt.
    
- **Ở nút MIN:** Duyệt nước tốt nhất cho đối thủ trước sẽ kéo cận trên $\beta$ xuống rất thấp, khiến các nhánh sau ở phía MAX bị cắt bỏ sớm khi vượt ngưỡng $\beta$.
    

### Các kỹ thuật phổ biến để đoán "con tốt nhất"

Vì chưa duyệt hết cây nên không thể biết chắc nước nào tốt nhất, ta phải dùng heuristic để ước lượng và xếp lên đầu danh sách:

1. **Nước đi từ Transposition Table (TT Move / PV Move):** Nếu thế cờ này từng được duyệt ở độ sâu nông hơn (trong Iterative Deepening), nước đi tốt nhất lưu trong bảng băm luôn được ưu tiên số 1.
    
2. **Nước ăn quân (Captures) – MVV-LVA:** Ưu tiên dùng quân giá trị thấp ăn quân giá trị cao của đối phương (Most Valuable Victim - Least Valuable Attacker), ví dụ lấy Tốt ăn Xe trước khi lấy Hậu ăn Mã.
    
3. **Killer Heuristic:** Lưu lại 1–2 nước không ăn quân nhưng vừa gây ra cắt tỉa $\beta$ ở cùng độ sâu tại các nhánh anh em. Các nước này thường mạnh tương tự ở thế cờ hiện tại.
    
4. **History Heuristic:** Cộng điểm thưởng (thường là $depth^2$) cho cặp `(quân, ô đích)` mỗi khi nước đi đó gây cắt tỉa trong quá trình tìm kiếm, dùng để xếp hạng các nước yên tĩnh (quiet moves) còn lại.

`src/xiangqi/engine.py` được chia làm **3 tầng kỹ thuật** liên kết chặt với nhau: tầng biểu diễn bàn cờ và sinh nước đi tốc độ cao (`Position`), tầng lượng giá gia tăng $O(1)$ (`VAL` + `Zobrist`), và tầng tìm kiếm tối ưu (`AI`). Dưới đây là cơ chế chi tiết của từng thành phần trong mã nguồn.

  

## 1. Biểu diễn bàn cờ, Bảng tính sẵn và Sinh nước đi (`Position`)

### Mảng 1 chiều 90 ô và hệ tọa độ

Thay vì dùng ma trận 2 chiều `10x9`, bàn cờ được trải phẳng thành danh sách 1 chiều `self.board` gồm **90 phần tử** (`s = r * 9 + c`, với `r` từ 0 đến 9, `c` từ 0 đến 8).

  

- Quân Đỏ viết hoa (`K, A, B, N, R, C, P`), quân Đen viết thường (`k, a, b, n, r, c, p`), ô trống là `"."`.
    
- Vị trí hai Tướng được lưu riêng trong `self.king = [ô_Tướng_Đỏ, ô_Tướng_Đen]` để kiểm tra chiếu tướng ngay lập tức mà không cần quét 90 ô đi tìm Tướng.
    
- Hỗ trợ đọc/xuất chuỗi **FEN** (`__init__`, `to_fen`) và đổi tọa độ đại số kiểu `h2e2` (`move_to_str`, `str_to_move`).
    

### Bảng tra cứu tính sẵn (Precomputed Tables)

Vì Python thuần chậm khi tính toán cộng trừ tọa độ trong vòng lặp sâu, toàn bộ hình học bàn cờ được tính **một lần duy nhất lúc import file** cho cả 90 ô:

  

|**Bảng tính sẵn**|**Nội dung lưu trữ**|**Tác dụng**|
|---|---|---|
|`KING_MOVES`, `ADVISOR_MOVES`|Danh sách ô đích hợp lệ trong cung 3×3 theo từng bên|Không phải kiểm tra biên cung `_palace()` khi duyệt cây.|
|`ELEPHANT_MOVES`|Cặp `(ô_đích, ô_mắt_Tượng)` đã lọc sẵn không qua sông|Chỉ cần kiểm tra `board[eye] == "."` là biết có bị cản mắt không.|
|`HORSE_MOVES`|Cặp `(ô_đích, ô_cản_chân)` cho 8 hướng chữ Nhật|Kiểm tra `board[leg] == "."` trong $O(1)$.|
|`PAWN_MOVES`|Ô tiến thẳng (và 2 ô ngang nếu đã qua sông)|Không phải tính lại điều kiện qua sông trong lúc tìm kiếm.|
|`RAYS[s]`|4 tia thẳng (trên, dưới, trái, phải) xuất phát từ ô `s`|Dùng chung cho Xe trượt, Pháo nhảy ngòi và kiểm tra mặt Tướng.|
|`HORSE_ATTACK`, `PAWN_ATTACK`|Các vị trí mà Mã/Tốt địch có thể đứng để **tấn công vào ô `s`**|Phục vụ kiểm tra chiếu ngược cực nhanh từ vị trí Tướng.|

### Kiểm tra chiếu ngược (`king_attacked`) và cơ chế `make` / `unmake`

- **Quét ngược từ Tướng:** Để biết Tướng bên `side` có bị chiếu không, engine **không** sinh toàn bộ nước đi của đối thủ. Nó đứng ngay tại ô `k = self.king[side]` rồi nhìn ngược ra ngoài:
    
    1. Quét 4 tia trong `RAYS[k]`: quân đầu tiên gặp mà là Xe hoặc Tướng địch (chưa có quân cản) $\implies$ bị chiếu hoặc vi phạm **luật mặt Tướng**; nếu có đúng 1 quân cản (`screen = True`) và quân thứ hai là Pháo địch $\implies$ bị Pháo chiếu.
        
    2. Kiểm tra `HORSE_ATTACK[k]` xem có Mã địch không bị cản chân không.
        
    3. Kiểm tra `PAWN_ATTACK[side][k]` xem có Tốt địch kề mặt/ngang không.
        
- **Sinh nước giả hợp lệ (Pseudo-legal) + lọc muộn:** `gen_moves(captures_only=...)` sinh tất cả nước đi theo luật từng quân (chưa kiểm tra có tự hở Tướng không). Khi tìm kiếm, engine đi thử bằng `pos.make(m)` rồi gọi `pos.king_attacked(side)`; nếu tự để Tướng bị chiếu thì lập tức `pos.unmake()` và bỏ qua. Nhờ cắt tỉa Alpha-Beta bỏ qua rất nhiều nhánh ở cuối danh sách nước đi, cách lọc muộn này tiết kiệm hàng chục nghìn lần kiểm tra chiếu vô ích.
    
- **Hoàn tác bằng Snapshot Stack (`make` / `unmake`):** Thay vì sao chép toàn bộ bàn cờ ở mỗi nút (như `board.clone()` ở `MinimaxAgent`), `make()` sửa trực tiếp trên `self.board` và đẩy bộ `(move, cap, old_hash, old_score)` vào `self.stack`. Khi quay lui, `unmake()` bật stack ra để khôi phục nguyên trạng bàn cờ, điểm số và mã Zobrist trong thời gian $O(1)$.
    

## 2. Hàm lượng giá & Cập nhật gia tăng $O(1)$

### Chất quân (Material) + Bảng điểm vị trí (Piece-Square Table — PST)

Mỗi loại quân có điểm cơ bản trong `MATERIAL`:

  

- **Xe (`R`):** `900` | **Pháo (`C`):** `450` | **Mã (`N`):** `400` | **Sĩ (`A`), Tượng (`B`):** `200` | **Tốt (`P`):** `100` | **Tướng (`K`):** `0` (chiếu bí xử lý riêng bằng `MATE = 100.000`).
    

Hàm `_bonus(t, r, c)` cộng thêm điểm chiến lược theo vị trí (chuẩn hóa theo góc nhìn Đỏ, rồi lật hàng `9 - r` cho Đen):

  

- **Tốt qua sông (`r` từ 0 đến 4):** Cộng thưởng lớn `80 + center*5 + (4-r)*3`, phản ánh giá trị tăng vọt của Tốt khi sang sân địch và tiến gần trục giữa.
    
- **Mã:** Ưu tiên trung lộ và tiến lên (`center*7 + adv*2`), phạt `-10` nếu đứng ở hai biên (`c = 0` hoặc `c = 8`, "Mã biên kém linh hoạt").
    
- **Pháo & Xe:** Khuyến khích kiểm soát trục giữa (`center`) và chiếm hàng cao (`adv`).
    

Toàn bộ tổng `MATERIAL + _bonus` được tính sẵn vào bảng `VAL[quân][ô]`, với quy ước **Đỏ dương, Đen âm**.

  

### Cập nhật gia tăng $O(1)$ và Điểm Tempo

Trong `make()`, thay vì cộng lại 32 quân ở mỗi nút lá, `self.score` chỉ cần trừ ô cũ, cộng ô mới và trừ quân bị ăn:

  

Python

```python
sc = self.score - VAL[p][frm] + VAL[p][to]
if cap != ".":
    sc -= VAL[cap][to]
```

Khi đánh giá tại nút lá, `pos.evaluate()` quy về góc nhìn bên đang đi và cộng **`+8` điểm tempo** (lợi thế của bên được đi nước tiếp theo):

  

Python

```python
return (self.score if self.side == RED else -self.score) + 8
```

### Khóa Zobrist 64-bit và Bắt lặp thế

Song song với `score`, `make()` cập nhật mã băm `self.hash` bằng phép XOR $O(1)$ và tăng bộ đếm `self.rep[h]`. Điểm tinh tế trong code:

  

- Ở `Position.result()` (luật chơi thực tế): lặp thế từ **3 lần trở lên** mới tính hòa.
    
- Ở `AI._search()` (trong cây tìm kiếm): chỉ cần lặp lại **2 lần** (`pos.rep.get(pos.hash, 0) >= 2`) đã trả về `0` (hòa). Việc cắt sớm ở lần lặp thứ 2 giúp engine tránh rơi vào vòng lặp vô nghĩa khi đang hơn quân, hoặc chủ động lặp nước để cầu hòa khi đang kém quân.
    

## 3. Các kỹ thuật tìm kiếm trong `class AI`

### 3.1. Negamax + Cắt tỉa Alpha-Beta

Trong sơ đồ trên, khi nhánh `E` trả về `3` giúp nút `B` (MIN) có cận trên $\beta \le 3$, sang nhánh `F` (MAX) chỉ cần thấy con trái bằng `5` ($\alpha \ge 5 \ge \beta$) là có thể **cắt bỏ ngay** nhánh con `7` vì `B` chắc chắn không bao giờ chọn `F`. Tương tự, `A` đã đảm bảo $\alpha \ge 3$ nên khi `C` gặp `0` ($\beta \le 0$) và `D` gặp `2` ($\beta \le 2$), toàn bộ cây con `H` và `N` bị cắt bỏ hoàn toàn mà kết quả tối ưu tại gốc vẫn giữ nguyên tuyệt đối.

  

Trong `engine.py`, Minimax + Alpha-Beta được viết lại dưới dạng **Negamax** nhờ tính chất trò chơi tổng bằng không ($\max(a, b) = -\min(-a, -b)$):

  

Python

```python
score = -self._search(pos, depth - 1, -beta, -alpha, ply + 1)
```

Thay vì phải viết hai nhánh `if is_maximizing / else` lặp code như trong `src/minimax/alpha_beta.py`, Negamax luôn tìm giá trị lớn nhất cho bên đang đi bằng cách **đảo dấu và tráo vai trò của khoảng `(-beta, -alpha)`** khi gọi đệ quy sang lượt đối thủ.

  

### 3.2. Iterative Deepening (Tìm kiếm sâu dần theo thời gian)

Trong `find_best_move()`, engine không nhảy thẳng vào tìm độ sâu `max_depth`, mà chạy lần lượt `depth = 1, 2, ..., max_depth`:

  

1. **Kiểm soát thời gian mượt mà:** Nếu hết `time_limit` (`self.stopped = True`), thuật toán bỏ qua kết quả dở dang của tầng đang duyệt giữa chừng và trả về nước tốt nhất của độ sâu gần nhất đã hoàn thành trọn vẹn (`done_depth`, chỉ fallback sang `it_best` nếu `done_depth == 0`). Việc kiểm tra đồng hồ `_check_time()` chỉ gọi `time.time()` mỗi **1.024 nút** bằng phép toán bit `(self.nodes & 1023) == 0` để tránh tốn chi phí lời gọi hệ thống.
    
2. **Tăng hiệu quả cắt tỉa nhờ kết quả độ sâu trước:** Dù tốn thêm công duyệt lại các tầng nông `1, 2, ..., d-1`, chi phí này rất nhỏ so với tầng sâu nhất $b^d$. Đổi lại, nước tốt nhất `best_move` từ tầng `d-1` (cùng toàn bộ bảng TT đã lấp đầy) được đưa lên duyệt **đầu tiên** ở tầng `d`, giúp Alpha-Beta cắt nhánh sớm ngay từ nước đầu tiên nên tổng thời gian thực tế còn **nhanh hơn** tìm thẳng ở tầng `d`.
    
3. **Dừng sớm khi thấy chiếu bí:** Nếu `abs(best_score) >= MATE_BOUND`, engine thoát vòng lặp ngay vì đã tìm thấy đường chiếu bí bắt buộc.
    
4. **Xáo trộn ban đầu:** `random.shuffle(root_moves)` trước khi tìm giúp AI không đi mãi một khai cuộc rập khuôn giữa các nước đồng điểm.
    

### 3.3. Transposition Table (Bảng băm chuyển vị — `self.tt`)

Trong Cờ Tướng, nhiều thứ tự nước đi khác nhau dẫn về cùng một thế cờ. `self.tt` là một từ điển Python ánh xạ `pos.hash` tới bộ 4 giá trị `(depth, flag, stored_score, best_move)` (giới hạn 400.000 mục, vượt quá thì `clear()` để tránh tràn RAM).

  

#### Tại sao phải lưu 3 loại cờ `EXACT`, `LOWER`, `UPPER`?

Trong Alpha-Beta, không phải nút nào cũng trả về điểm chính xác do bị cắt nhánh giữa chừng. Engine so sánh `best` với cận ban đầu `alpha0` và `beta`:

  

|**Cờ (flag)**|**Điều kiện khi lưu**|**Ý nghĩa toán học của giá trị thật V**|**Điều kiện được dùng để cắt nhánh khi tra lại (e_depth ≥ depth)**|
|---|---|---|---|
|`EXACT`|$\alpha_0 < \text{best} < \beta$|$V = \text{e\_score}$ (điểm chính xác)|Trả về ngay `e_score`.|
|`LOWER`|$\text{best} \ge \beta$ (cắt beta / fail-high)|$V \ge \text{e\_score}$ (cận dưới)|Nếu `e_score` $\ge$ `beta` $\implies$ chắc chắn lại cắt beta, trả về `e_score`.|
|`UPPER`|$\text{best} \le \alpha_0$ (fail-low, không nước nào vượt $\alpha_0$)|$V \le \text{e\_score}$ (cận trên)|Nếu `e_score` $\le$ `alpha` $\implies$ chắc chắn không cải thiện được $\alpha$, trả về `e_score`.|

Ngay cả khi `e_depth` nhỏ hơn `depth` (chưa đủ sâu để lấy điểm trực tiếp), engine **vẫn lấy `tt_move`** ra để đưa lên ưu tiên số 1 trong Move Ordering.

  

#### Chuẩn hóa điểm chiếu bí theo khoảng cách `ply` (`MATE_BOUND`)

Khi hết nước đi hợp lệ ở tầng `ply`, engine trả về `-MATE + ply` (thua càng muộn càng tốt, thắng càng sớm điểm càng cao). Tuy nhiên, một thế cờ "chiếu bí trong 2 nước" có điểm phụ thuộc vào việc nó nằm ở `ply = 2` hay `ply = 6`. Để lưu vào TT dùng chung cho mọi độ sâu:

  

- **Khi lưu vào TT:** Cộng thêm `ply` cho điểm thắng (`stored += ply`), trừ `ply` cho điểm thua (`stored -= ply`) $\implies$ đưa về **điểm chiếu bí tương đối tính từ chính nút đó**.
    
- **Khi đọc từ TT:** Làm ngược lại (`e_score -= ply` / `e_score += ply`) $\implies$ khôi phục đúng khoảng cách chiếu bí tính từ nút gốc hiện tại.
    

### 3.4. Sắp xếp nước đi 4 tầng (Move Ordering — `_order`)

Hiệu năng Alpha-Beta phụ thuộc sống còn vào thứ tự duyệt nước: nếu duyệt nước hay nhất đầu tiên, số nút giảm từ $\mathcal{O}(b^d)$ xuống gần $\mathcal{O}(b^{d/2})$. Hàm `_order()` chấm điểm ưu tiên từng nước đi theo 4 tầng rõ ràng:

  

1. **Tầng 1 — Nước từ Transposition Table (`10.000.000`):** Nước `tt_move` từng chứng tỏ là tốt nhất ở lần duyệt nông hơn hoặc nhánh chuyển vị trước.
    
2. **Tầng 2 — Nước ăn quân theo MVV-LVA (`1.000.000 + MVV[quân_bị_ăn]*16 - ATT[quân_đi_ăn]`):** Viết tắt của _Most Valuable Victim – Least Valuable Attacker_ (lấy quân rẻ ăn quân đắt trước). Ví dụ: Tốt ăn Xe (`90*16 - 1 = 1439`) được ưu tiên cao hơn nhiều so với Xe ăn Tốt (`10*16 - 9 = 151`), giúp gây cắt beta sớm nhất.
    
3. **Tầng 3 — Killer Moves (`900.000`):** Mỗi độ sâu `ply` giữ tối đa **2 nước không ăn quân** (`self.killers[ply]`) vừa gây ra cắt tỉa beta ở các nhánh anh em cùng tầng. Ý tưởng là nếu một nước tĩnh (như nước chiếu hoặc đe dọa sát cục) đủ mạnh để bác bỏ nước đi ở nhánh bên cạnh, nhiều khả năng nó cũng bác bỏ được nhánh hiện tại.
    
4. **Tầng 4 — History Heuristic (`history.get(m, 0)`):** Với các nước tĩnh còn lại, mỗi khi một nước `m` gây cắt beta ở độ sâu `depth`, nó được cộng thêm `depth * depth` điểm vào bảng `self.history`. Trọng số bậc hai $d^2$ ưu tiên những nước cắt nhánh ở gần gốc (tiết kiệm được nhiều cây con hơn).
    

### 3.5. Check Extension (Gia hạn độ sâu khi bị chiếu)

Python

```python
if ply < 30 and pos.king_attacked(side):
    depth += 1
```

Khi một bên đang bị chiếu, số nước đối phó rất ít nhưng rủi ro thua ngay lại cực cao. Nếu đúng lúc bị chiếu mà `depth` về `0` và dừng tìm kiếm, AI rất dễ đánh giá sai hoặc bỏ sót chiếu bí. Cộng thêm `depth += 1` buộc engine nhìn xuyên qua chuỗi chiếu bắt buộc. Giới hạn `ply` nhỏ hơn `30` là chốt an toàn ngăn chuỗi chiếu liên hoàn kéo dài gây bùng nổ cây hoặc tràn ngăn xếp đệ quy.

  

### 3.6. Quiescence Search (Tìm kiếm yên tĩnh — `_quiesce`)

Khi `depth == 0`, nếu gọi thẳng `pos.evaluate()` ngay lập tức, engine sẽ dính **Hiệu ứng chân trời (Horizon Effect)**: ví dụ ở nước cuối cùng, Tốt của bạn vừa ăn được Xe đối thủ nên điểm hiện tại vọt lên `+900`, nhưng bạn không nhìn thấy ngay nước sau đối thủ ăn lại Xe của bạn.

  

`_quiesce()` xử lý vấn đề này bằng cách chỉ dừng lại khi thế cờ đã **yên tĩnh** (hết chuỗi ăn quân qua lại):

  

- **Stand-pat (`stand = pos.evaluate()`):** Giả định rằng bên đang đi ít nhất có thể chọn một nước yên tĩnh không tệ hơn thế cờ hiện tại. Nếu `stand` đã lớn hơn hoặc bằng `beta` thì cắt nhánh ngay; nếu `stand` lớn hơn `alpha` thì nâng `alpha = stand`.
    
- **Chỉ sinh nước ăn quân (`gen_moves(captures_only=True)`):** Sắp xếp theo MVV-LVA rồi gọi đệ quy `_quiesce()` cho tới khi không còn nước ăn quân có lợi hoặc chạm trần `MAX_PLY = 96`.
    

## 4. Công cụ kiểm chứng bộ luật (`perft`)

Cuối file có hàm `perft(pos, depth)` đếm chính xác tổng số thế cờ lá hợp lệ ở độ sâu `depth` từ thế khai cuộc. Việc kết quả khớp tuyệt đối với chuẩn Cờ Tướng quốc tế (**44** ở depth 1, **1.920** ở depth 2, **79.666** ở depth 3 và **3.290.240** ở depth 4 — kiểm tra trong `tests/test_xiangqi.py`) là bằng chứng xác nhận toàn bộ các bảng tính sẵn, luật cản Mã/Tượng, Pháo nhảy ngòi, luật mặt Tướng và `make`/`unmake` không bị sót hay dư bất kỳ nước đi nào.