# UI — Giao diện đồ họa Tkinter

Giao diện desktop hợp nhất chạy bằng `python ui.py` (dùng `tkinter` có sẵn trong Python, không cần cài thêm thư viện), hỗ trợ cả **Cờ Caro / Tic-Tac-Toe** và **Cờ Tướng (Xiangqi)**.

---

## `AgentWrapper`

Bọc các agent (`MinimaxAgent`, `AlphaBetaAgent`, `MCTSAgent`, `XiangqiEngineAgent`) để lưu thống kê sau mỗi nước đi và định dạng nước đi phù hợp (`(r, c)` cho Tic-Tac-Toe hoặc `h2e2` cho Cờ Tướng):

- **Minimax / Alpha-Beta**: lưu `nodes_visited` và nước đã chọn.
- **Xiangqi Engine AI**: lưu `nodes`, `depth`, `score`, `seconds` từ `SearchResult`.
- **MCTS**: đọc `agent.last_root_stats[:3]` (top 3 nước có `N` cao nhất từ chính lần tìm kiếm vừa chạy).

---

## `SetupScreen` — Màn hình cài đặt

Cửa sổ modal mở đầu tiên trước khi vào ván:

- **Chế độ trò chơi**: chọn `Cờ Caro / Tic-Tac-Toe` hoặc `Cờ Tướng (Xiangqi)`.
- **Bàn cờ**:
  - Tic-Tac-Toe: chỉnh `size` (3–19, mặc định 15) và `win_len` (3–9, mặc định 5).
  - Cờ Tướng: chỉnh `max_plies` (giới hạn số nước hòa, mặc định 200) và bật/tắt `Hiển thị chữ Hán`.
- **Hai panel người chơi**: chọn độc lập `Human`, `Engine AI` (riêng Cờ Tướng với mức `Dễ` / `Vừa` / `Khó`), `Minimax`, `Alpha-Beta`, hoặc `MCTS`.
- **Kiểm tra dữ liệu đầu vào (`_build_agent`, `_start`)**: xác thực `depth >= 1`, `iterations >= 1`, `c >= 0` hữu hạn, `size >= 3`, `3 <= win_len <= size` và `max_plies >= 2`; bắt `tk.TclError`/`ValueError` và hiển thị hộp thoại `messagebox.showerror`.
- **Factory tạo agent (`_spawn_agent`, `_stop_agent`)**: `_build_agent` trả về hàm factory thay vì instance dùng chung. Khi bấm `↺ Ván mới` hoặc `⚙ Cài đặt`, `_stop_agent()` đặt `ai.stopped = True` để dừng `XiangqiEngineAgent` đang chạy nền và `_spawn_agent()` tạo instance mới sạch trạng thái.

---

## `GameScreen` (Tic-Tac-Toe) & `XiangqiGameScreen` (Cờ Tướng)

- **Panel trái & co giãn theo màn hình**: lấy chiều cao màn hình qua `winfo_screenheight()` kết hợp `pack_propagate(False)` để cố định khung điều khiển bên trái, hiển thị cấu hình hai bên, trạng thái (`THẮNG`, `HÒA`, `CHIẾU TƯỚNG!`), lượt hiện tại, nước trước và 2 hộp Stats riêng biệt để theo dõi cả hai bên khi chạy AI vs AI.
- **Canvas bàn cờ**:
  - `GameScreen`: lưới `n × n` kèm tọa độ `0..n-1`, highlight nước cuối.
  - `XiangqiGameScreen`: bàn Cờ Tướng $10 \times 9$ bằng gỗ với sông `SỞ HÀ / HÁN GIỚI`, cung Tướng, quân cờ 3D (chữ Hán hoặc chữ cái Latin `K/A/B/N/R/C/P`), chấm xanh nước đi hợp lệ, vòng đỏ nước ăn quân/đang bị chiếu, tự xoay bàn khi người chơi cầm Đen đấu với AI Đỏ, kèm nút **Đi lại (Undo)** và **Chữ Hán**.
- **Chạy AI trên thread riêng & phục hồi lỗi**: dùng `threading.Thread(daemon=True)` + `root.after(0, ...)` và `_game_id` để giao diện luôn mượt và hủy kết quả cũ nếu người dùng bắt đầu ván mới giữa chừng. Hàm `_on_ai_error()` và `_apply_ai_move()` bắt ngoại lệ hoặc nước đi không hợp lệ từ AI, đặt lại `ai_thinking = False` tránh kẹt bàn cờ, ghi `[ERROR]` / `[INVALID_MOVE]` vào log và báo qua `messagebox.showerror`.
- **Ghi log ván đấu**: lưu tự động vào `logs/game_*.log` (Tic-Tac-Toe) hoặc `logs/xiangqi_*.log` (Cờ Tướng).
