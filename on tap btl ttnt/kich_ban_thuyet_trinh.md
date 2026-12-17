# Kịch bản Thuyết trình — Phân tích So sánh Minimax Alpha-Beta và MCTS-UCT

Tài liệu này đi kèm trực tiếp với bộ 17 slide trong [slides.pdf](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/slides/slides.pdf) ([slides.tex](file:///c:/Users/Acer/Documents/GitHub/btl-ttnt/slides/slides.tex)), tổng thời lượng dự kiến **12,5 phút trình bày + 2–3 phút Demo trực tiếp** (tổng ~15 phút).

---

## 1. Tổng quan & Phân bổ người nói

### Bảng phân công thuyết trình theo từng Slide

| Slide | Tiêu đề trên Slide | Người nói | Thời lượng | Trọng tâm cần truyền đạt |
|---:|---|---|---:|---|
| 1 | Trang bìa | **Minh** | 15s | Chào thầy/cô, giới thiệu tên đề tài & thành viên |
| 2 | Nội dung trình bày | **Minh** | 25s | Lộ trình 5 phần & các sản phẩm bàn giao |
| 3 | Phân chia công việc thành viên | **Minh** | 35s | Minh làm lõi TTT/Gomoku, toán UCT, hệ thống & báo cáo; Bảo làm Cờ Tướng & thực nghiệm Cờ Tướng; Trọng nghỉ học tạm thời |
| 4 | Phát biểu bài toán & Câu hỏi nghiên cứu (RQ1–RQ7) | **Minh** | 45s | 3 bài toán từ nhỏ đến lớn ($3\times 3 \to 15\times 15 \to 10\times 9$) & 7 câu hỏi nghiên cứu |
| 5 | Phương pháp 1: Minimax & Cắt tỉa Alpha-Beta | **Minh** | 50s | Điều kiện cắt $\alpha \ge \beta$, giảm $\mathcal{O}(b^d) \to \mathcal{O}(b^{d/2})$, lọc bán kính Chebyshev 2 |
| 6 | Hàm lượng giá Heuristic trên Gomoku $15\times 15$ | **Minh** | 45s | 3 nguyên tắc: phi tuyến, mở 2 đầu gấp $10\times$, loại chuỗi chết |
| 7 | Phương pháp 2: Tìm kiếm Cây Monte Carlo (MCTS + UCT) | **Minh** | 50s | 4 pha Selection–Expansion–Simulation–Backprop, công thức UCT, đảo $r \leftarrow 1-r$ |
| 8 | Cơ sở Toán học UCT & Chọn nước theo $N$ (RQ5) | **Minh** | 55s | Hoeffding $\to N_{\mathrm{parent}}^{-4} \to$ UCB1/Lai–Robbins; chọn theo $N$ & phá hòa $(N, W)$ |
| 9 | Cải tiến MCTS (Bonus): Rollout Heuristic & Progressive Bias | **Minh** | 50s | Lọc 1 bước tại chỗ `MAX_ROLLOUT_STEPS = 30`; 4 biến thể UCT & Progressive Bias |
| 10 | Mở rộng (Bonus): Tích hợp Cờ Tướng $10\times 9$ | **Bảo** | 55s | Luật chuẩn `perft`, Engine AI chuyên biệt, `XiangqiBoard`, rollout `max_steps=12` & nén $[0{,}05; 0{,}95]$ |
| 11 | Thiết lập Thực nghiệm | **Minh** | 30s | Python 3.14, CPU 12 nhân `ProcessPoolExecutor`, seed cố định, đổi lượt X/O & Đỏ/Đen luân phiên, 50–100 ván/cấu hình |
| 12 | Kết quả 1: Hiệu quả Cắt tỉa Alpha-Beta trên 3 bài toán | **Minh + Bảo** | 50s | Minh nói $3\times 3$ (`-71,8%`), $15\times 15$ (`-88,0%`); Bảo tiếp Cờ Tướng (`-81,8%` & Engine AI `-92,4%`) |
| 13 | Kết quả 2: Không thua trên $3\times 3$ & Ảnh hưởng của $c$ | **Minh** | 50s | Từ $\ge 1000$ iters thua $0/50$; $15\times 15$ ở $200$ iters $c=0,5$ đạt $100\%$, ở $500$ iters $c=1,0/1,4$ đạt $100\%$ |
| 14 | Kết quả 3: Rollout Heuristic & Biến thể UCT | **Minh** | 50s | Heuristic $+16,0\%$ ($15\times 15$); bỏ `ln`/tuyến tính tụt thê thảm; Progressive Bias đạt $98,0\%$ |
| 15 | Kết quả 4: Thực nghiệm Cờ Tướng $10\times 9$ (RQ7) | **Bảo** | 55s | MCTS thắng $90$–$100\%$ Random; đối đầu Engine AI $50$–$0$, giải thích trung thực thiếu SEE |
| 16 | Kiến trúc Hệ thống & Kịch bản Demo (`ui.py`) | **Minh** | 30s | Giới thiệu cấu trúc `src/`, `tests/` ($22/22$ pass) & mời chuyển sang Demo trực tiếp |
| — | **Demo trực tiếp trên màn hình (`python ui.py`)** | **Minh + Bảo** | 2–3p | Minh demo Gomoku $15\times 15$ / $3\times 3$; Bảo demo Cờ Tướng $10\times 9$ (Top-3 $N, W/N$, Engine AI) |
| 17 | Kết luận, Hạn chế & Hướng phát triển | **Minh** | 45s | Chốt 3 đóng góp chính, so sánh khi nào chọn AB vs MCTS, 3 hạn chế, cảm ơn & mời hỏi đáp |

### Phương án điều chỉnh thời gian tại chỗ
- **Nếu thầy/cô yêu cầu trình bày nhanh (7–8 phút):**
  - Lướt nhanh Slide 2 (10s), Slide 11 (15s), gộp ý Slide 5–6 gọn trong 50s, ở Slide 8 chỉ nêu ý nghĩa Hoeffding + lý do chọn $N$ (không đọc từng ký hiệu phương trình), ở Slide 12–15 mỗi biểu đồ đọc đúng 1 con số đinh, giữ trọn 2 phút Demo cuối giờ.
- **Nếu một bạn phải trình bày thay cả bài:**
  - Phần của Bảo (Slide 10, nửa cuối Slide 12, Slide 15 và phần Demo Cờ Tướng) giữ nguyên nội dung kịch bản bên dưới, chỉ bỏ câu chuyển lời giữa hai người.

---

## 2. Kịch bản chi tiết từng Slide

### Slide 1 — Trang bìa *(Minh — ~15s)*
> **Lời thoại:**  
> "Em xin kính chào thầy/cô ạ. Em là Phạm Thiên Minh, cùng với bạn Lục Gia Bảo, đại diện nhóm trình bày Bài tập lớn môn Trí Tuệ Nhân Tạo với đề tài: **Phân tích so sánh Minimax cắt tỉa Alpha-Beta và MCTS-UCT cho Tic-Tac-Toe, Gomoku và Cờ Tướng**."
- *Lưu ý:* Nhìn bao quát thầy/cô, nói rõ tên đề tài rồi chuyển ngay sang Slide 2.

---

### Slide 2 — Nội dung trình bày *(Minh — ~25s)*
> **Lời thoại:**  
> "Bài trình bày của nhóm em gồm 5 phần chính: đầu tiên là phân chia công việc và phát biểu bài toán với 7 câu hỏi nghiên cứu; tiếp theo là cơ sở thuật toán của Minimax Alpha-Beta và MCTS-UCT; phần ba là các cải tiến bonus gồm Rollout Heuristic, Progressive Bias và mở rộng sang Cờ Tướng $10\times 9$; phần bốn là kết quả thực nghiệm và thảo luận; cuối cùng là kiến trúc hệ thống, demo trực tiếp trên giao diện Tkinter và kết luận."
- *Chỉ tay:* Quét nhanh sang cột phải "Sản phẩm bàn giao" (Báo cáo IEEE Anh/Việt, mã nguồn `src/` & `tests/`, GUI `ui.py` & CLI `main.py`, thực nghiệm song song).

---

### Slide 3 — Phân chia công việc thành viên *(Minh — ~35s)*
> **Lời thoại:**  
> "Về phân công nhiệm vụ trong nhóm:  
> - **Em — Phạm Thiên Minh** — phụ trách toàn bộ phần lõi Tic-Tac-Toe $3\times 3$ và Gomoku $15\times 15$ (`Board`, hàm lượng giá `evaluate`, `Minimax`, `Alpha-Beta`, `MCTS-UCT`), chứng minh cơ sở toán học MAB/Hoeffding, xây dựng Rollout Heuristic, khảo sát 4 biến thể UCT cùng cải tiến **Progressive Bias**, chạy thực nghiệm và trực quan hóa cho Tic-Tac-Toe, xây dựng giao diện `ui.py`, CLI `main.py`, tích hợp Cờ Tướng vào hệ thống chung, đồng thời viết báo cáo IEEE (Anh/Việt) và Slide.  
> - **Bạn Lục Gia Bảo** phụ trách phần mở rộng **Cờ Tướng $10\times 9$** trong `src/xiangqi/`, bao gồm bộ sinh nước đi chuẩn `perft`, `XiangqiEngineAgent` chuyên biệt, lớp adapter `XiangqiBoard`, bộ kiểm thử `test_xiangqi.py` và bộ thực nghiệm `run_xiangqi_experiment.py`.  
> - Thành viên **Nguyễn Khắc Trọng** hiện đang nghỉ học tạm thời nên không tham gia dự án này."

---

### Slide 4 — Phát biểu bài toán & Câu hỏi nghiên cứu (RQ1–RQ7) *(Minh — ~45s)*
> **Lời thoại:**  
> "Nhóm em khảo sát các thuật toán trên một thang độ phức tạp tăng dần gồm 3 bài toán đối kháng hai người, tổng bằng không, thông tin đầy đủ:  
> 1. **Tic-Tac-Toe $3\times 3$**: không gian nhỏ ($\le 9!$), dùng để kiểm chứng tính hội tụ lý thuyết của thuật toán.  
> 2. **Gomoku $15\times 15$**: $225$ ô, bùng nổ tổ hợp nên tìm kiếm vét cạn bất khả thi; sau khi lọc bán kính $2$, hệ số phân nhánh $b$ khoảng $20$ đến $40$.  
> 3. **Cờ Tướng $10\times 9$** (mở rộng bonus): $90$ ô, $7$ loại quân mỗi bên, hệ số phân nhánh khai cuộc $b = 44$ theo `perft`, mang tính chiến thuật bất đối xứng cao.  
>
> Từ đó, chúng em đặt ra **5 câu hỏi nghiên cứu chính (RQ1–RQ5)** về tỷ lệ cắt tỉa của Alpha-Beta, độ nhạy hằng số $c$, ngưỡng không thua trên $3\times 3$, lợi ích của Rollout Heuristic và lý do chọn nước đi theo $N$; cùng **2 câu hỏi mở rộng (RQ6–RQ7)** về việc lược bỏ thành phần công thức UCT, đề xuất Progressive Bias và đánh giá hiệu năng khi mang sang Cờ Tướng."
- *Nhấn giọng:* Chỉ bảng so sánh 3 miền bài toán trước, sau đó điểm nhanh khối RQ1–RQ5 và RQ6–RQ7.

---

### Slide 5 — Phương pháp 1: Minimax & Cắt tỉa Alpha-Beta *(Minh — ~50s)*
> **Lời thoại:**  
> "Thuật toán thứ nhất là **Minimax** kết hợp **cắt tỉa Alpha-Beta**. Minimax duyệt sâu tới `max_depth` dưới giả định hai bên chơi tối ưu: lượt MAX chọn `max`, lượt MIN chọn `min`, chạm lá hoặc hết độ sâu thì gọi hàm lượng giá `eval`.  
> Để tránh duyệt lại các nhánh chắc chắn không cải thiện kết quả, Alpha-Beta duy trì hai cận: $\alpha$ là điểm tốt nhất đảm bảo cho MAX, $\beta$ là điểm thấp nhất ép được cho MIN; hễ xảy ra $\alpha \ge \beta$ thì cắt nhánh ngay. Với thứ tự duyệt tốt, độ phức tạp giảm từ $\mathcal{O}(b^d)$ xuống còn $\mathcal{O}(b^{d/2})$, tức cùng một quỹ thời gian có thể nhìn sâu gấp đôi.  
> Riêng trên bàn **$15\times 15$**, nếu bàn trống thì đánh luôn tâm $(7,7)$; khi đã có quân, nhóm em chỉ sinh các ô trống trong khoảng cách Chebyshev $\text{radius} = 2$ quanh các quân đã đặt. Lý do chọn bán kính $2$ thay vì $1$ là để không bỏ sót các nước đe dọa cách một ô kiểu `_ O _ O _`, trong khi vẫn kéo hệ số phân nhánh $b$ từ khoảng $200$ xuống còn $20$–$40$."

---

### Slide 6 — Hàm lượng giá Heuristic trên Gomoku $15\times 15$ *(Minh — ~45s)*
> **Lời thoại:**  
> "Khi cắt ở độ sâu $2$ hoặc $3$ trên Gomoku, chất lượng của Minimax phụ thuộc vào hàm lượng giá `evaluate()`. Chúng em quét bàn cờ theo đủ 4 hướng (ngang, dọc, chéo chính, chéo phụ) và thiết kế bảng điểm dựa trên 3 nguyên tắc:  
> 1. **Tăng phi tuyến theo cấp số nhân:** Chuỗi $4$ mở $2$ đầu có $50.000$ điểm, áp đảo hoàn toàn tổng nhiều chuỗi $2$ rời rạc để AI không bỏ lỡ nguy cơ thua ngay.  
> 2. **Mở 2 đầu gấp $10\times$ mở 1 đầu:** Ví dụ chuỗi $4$ mở $2$ đầu (`_ X X X X _`) ép thắng vì đối thủ chỉ bịt được tối đa một phía trong lượt của họ, tương tự chuỗi $3$ mở $2$ đầu ($2.000$ vs $200$).  
> 3. **Loại bỏ chuỗi chết:** Nếu độ dài chuỗi cộng khoảng trống hai phía nhỏ hơn `win_len = 5` thì trả thẳng $0$ điểm vì không thể tạo thành chuỗi thắng. Cuối cùng lấy tổng điểm phe mình trừ đối thủ."

---

### Slide 7 — Phương pháp 2: Tìm kiếm Cây Monte Carlo (MCTS + UCT) *(Minh — ~50s)*
> **Lời thoại:**  
> "Khác với Minimax tìm kiếm theo chiều sâu dựa vào heuristic, **MCTS-UCT** là thuật toán tìm kiếm bất đối xứng theo ngân sách vòng lặp gồm 4 bước lặp đi lặp lại:  
> 1. **Selection:** Từ gốc đi xuống theo con có điểm UCT lớn nhất tới nút lá chưa mở rộng hết.  
> 2. **Expansion:** Chọn một nước hợp lệ chưa thử để tạo nút con mới.  
> 3. **Simulation (Rollout):** Chơi mô phỏng tới khi kết thúc hoặc chạm ngưỡng bước để thu phần thưởng $r \in [0, 1]$ (chẳng hạn $\{0, 0{,}5, 1\}$ với Tic-Tac-Toe hay điểm chuẩn hóa với Cờ Tướng).  
> 4. **Backpropagation:** Cập nhật ngược lên gốc: tăng $N \leftarrow N + 1$, cộng $W \leftarrow W + r$, và đặc biệt là **đảo góc nhìn $r \leftarrow 1 - r$** qua mỗi tầng vì cha và con là hai đối thủ trái dấu.  
>
> Công thức UCT gồm hai vế cân bằng giữa **Khai thác** ($W_i / N_i$) và **Khám phá** ($c\sqrt{\ln N_{\mathrm{parent}} / N_i}$), trong đó nút chưa thăm ($N_i = 0$) được gán $+\infty$ để mọi nước đều được thử tối thiểu một lần."

---

### Slide 8 — Cơ sở Toán học UCT & Chọn nước theo $N$ (RQ5) *(Minh — ~55s)*
> **Lời thoại:**  
> "Về mặt toán học, tại mỗi nút trong cây, chọn giữa $K$ nước đi tương đương bài toán **Multi-Armed Bandit (MAB)**. Từ **bất đẳng thức Hoeffding**, sai lệch giữa trung bình mẫu và kỳ vọng thực bị chặn bởi đuôi hàm mũ $e^{-2N_i\epsilon^2}$. Khi chọn xác suất đuôi bằng $N_{\mathrm{parent}}^{-4}$ — số mũ nguyên nhỏ nhất làm chuỗi sai số $\sum t^2 \cdot t^{-4} = \pi^2 / 6$ hội tụ — ta thu được chính xác bán kính tin cậy $\sqrt{2\ln N_{\mathrm{parent}} / N_i}$ của thuật toán **UCB1**. Auer và cộng sự chứng minh UCB1 đạt hối tiếc bậc logarit khớp cận dưới Lai–Robbins, và Kocsis–Szepesvári (2006) mở rộng lên cây trò chơi để chứng minh UCT hội tụ về nước tối ưu Minimax khi $N \to \infty$.  
>
> Điều này cũng trả lời trực tiếp cho **RQ5**: vì sao kết thúc tìm kiếm phải chọn nước có **số lần thăm $N$ lớn nhất** thay vì $W/N$ lớn nhất? Bởi một nhánh mới thử $1$–$2$ ván thắng may mắn sẽ có $W/N = 1{,}0$ nhưng **phương sai rất cao**. Do UCT dồn lượt thăm tiệm cận về nhánh tốt nhất, nhánh có $N$ lớn nhất chính là nhánh ổn định và tin cậy nhất. Trên Cờ Tướng với $b=44$ dễ hòa số lượt $N$ ở ngân sách thấp, nhóm em còn phá hòa theo cặp **$(N, W)$** để không bỏ lỡ nước chiếu bí."

---

### Slide 9 — Cải tiến MCTS (Bonus): Rollout Heuristic & Progressive Bias *(Minh — ~50s)*
> **Lời thoại:**  
> "Để khắc phục nhược điểm của MCTS thuần trên bàn $15\times 15$ khi đánh ngẫu nhiên hiếm khi tạo thành 5 quân thẳng hàng, nhóm em cài đặt hai hướng cải tiến:  
> - Thứ nhất là **Rollout Heuristic** (bên trái): giữ giới hạn `MAX_ROLLOUT_STEPS = 30`, thay vì đi bừa thì ưu tiên (1) đánh ngay nếu thắng, (2) chặn ngay nếu đối thủ sắp thắng, (3) mới chọn ngẫu nhiên; đặc biệt kiểm tra tại chỗ không `clone` bàn cờ để giảm chi phí. Có thể xem bộ lọc chiến thuật 1 bước này là tiền thân trực giác của Policy/Value Network trong AlphaGo.  
> - Thứ hai là **khảo sát biến thể UCT và Progressive Bias** (bên phải): chúng em thử lần lượt bỏ căn (`no_sqrt`), bỏ `ln` (`no_ln`), hoặc bỏ cả hai (`linear`), đồng thời đề xuất công thức **Progressive Bias**: cộng thêm số hạng $H_i / (N_i + 1)$ với $H_i \in (0, 1)$ chuẩn hóa từ `evaluate()`. Khi $N_i$ nhỏ, heuristic dẫn đường rất nhanh; khi $N_i \to \infty$, số hạng này tiến về $0$ nên **bảo toàn nguyên vẹn tính tối ưu tiệm cận** của UCT.  
>
> Tiếp theo, bạn Bảo sẽ trình bày phần mở rộng sang Cờ Tướng $10\times 9$."

---

### Slide 10 — Mở rộng (Bonus): Tích hợp Cờ Tướng $10\times 9$ *(Bảo — ~55s)*
> **Lời thoại:**  
> "Cảm ơn bạn Minh. Em là Lục Gia Bảo, xin trình bày phần mở rộng sang **Cờ Tướng $10\times 9$** trong package `src/xiangqi/`.  
> Ở khối bên trái, em xây dựng bộ máy luật Cờ Tướng đầy đủ gồm giới hạn cung–sông, cản chân Mã, cản mắt Tượng, Pháo nhảy ngòi, chống hai Tướng đối mặt và hòa khi lặp thế $3$ lần. Bộ sinh nước đi đã được kiểm chứng khớp hoàn toàn với chuẩn **perft** quốc tế qua $4$ tầng độ sâu: $44$, $1.920$, $79.666$ và $3.290.240$ nút. Song song đó là **Engine AI chuyên biệt** dùng Negamax + Alpha-Beta + Iterative Deepening + bảng băm Zobrist 64-bit ($400.000$ mục) + Quiescence Search xử lý chuỗi ăn quân + Check Extension và sắp xếp nước đi (TT $\rightarrow$ MVV-LVA $\rightarrow$ Killer $\rightarrow$ History).  
> Ở khối bên phải, thông qua lớp adapter `XiangqiBoard`, toàn bộ các agent `MinimaxAgent`, `AlphaBetaAgent` và `MCTSAgent` dùng chung nguyên vẹn không cần sửa lõi tìm kiếm. Với MCTS trên Cờ Tướng, em giới hạn rollout `max_steps = 12`, ưu tiên ăn quân không lỗ chất kết hợp chọn tốt nhất trong $k=3$ nước yên tĩnh, và đặc biệt là nén điểm đánh giá cuối rollout vào đoạn $[0{,}05;\ 0{,}95]$ để luôn giữ khoảng cách rõ rệt cho chiếu bí thực sự ($1{,}0$). Sau đây bạn Minh sẽ giới thiệu nhanh thiết lập thực nghiệm chung của nhóm."

---

### Slide 11 — Thiết lập Thực nghiệm *(Minh — ~30s)*
> **Lời thoại:**  
> "Trước khi vào số liệu, nhóm em tóm tắt quy trình thực nghiệm để bảo đảm tính công bằng và khả năng tái lập. Toàn bộ thí nghiệm chạy trên Python 3.14 với CPU 12 nhân, dùng `ProcessPoolExecutor` để chạy song song nhiều ván cùng lúc. Mỗi ván đều gắn **seed cố định** và **đổi lượt đi trước luân phiên** — `X` hoặc Đỏ đi trước ở ván chẵn, `O` hoặc Đen đi trước ở ván lẻ — nhằm triệt tiêu lợi thế đi tiên. Bảng bên phải tổng hợp 6 nhóm thực nghiệm với quy mô **50 đến 100 ván cho mỗi cấu hình**."

---

### Slide 12 — Kết quả 1: Hiệu quả Cắt tỉa Alpha-Beta trên 3 bài toán *(Minh + Bảo — ~50s)*
> **Lời thoại (Minh nói phần đầu, ~25s):**  
> "Bước sang kết quả thực nghiệm đầu tiên, bảng bên trái và hai biểu đồ logarit bên phải trả lời cho **RQ1**. Khi độ sâu tăng, tỷ lệ cắt tỉa của Alpha-Beta tăng rất mạnh: trên $3\times 3$ ở depth $4$ giảm **$71{,}8\%$** ($979 \rightarrow 276$ nút); trên $15\times 15$ ở depth $3$ giảm tới **$88{,}0\%$** ($85.290 \rightarrow 10.257$ nút), khẳng định Minimax thuần hầu như không dùng nổi ngoài độ sâu $2$ trên Gomoku."  
>
> **Lời thoại (Bảo tiếp phần Cờ Tướng, ~25s):**  
> "Tương tự trên **Cờ Tướng** ở depth $3$, Alpha-Beta thuần giảm **$81{,}8\%$** số nút từ $81.630$ xuống $14.880$. Đặc biệt, khi bật đầy đủ **Engine AI** (Zobrist TT, sắp xếp nước đi và Quiescence Search), tổng số nút giảm tới **$92{,}4\%$** chỉ còn **$6.221$ nút**, dù con số này đã bao gồm cả chi phí Iterative Deepening từ depth $1$ đến $3$ và tìm kiếm yên tĩnh."

---

### Slide 13 — Kết quả 2: Không thua trên $3\times 3$ & Ảnh hưởng của $c$ *(Minh — ~50s)*
> **Lời thoại:**  
> "Slide 13 trả lời **RQ2 và RQ3**. Ở khối trên bên trái, khi cho MCTS đấu $50$ ván luân phiên đi trước–sau với **Alpha-Beta tối ưu (depth $9$)** và đối thủ **Random**: ở $100$ iterations MCTS vẫn thua $11/50$ ván ($c=1{,}0$) vì cây còn nông; ở $500$ iterations chỉ còn thua $2/50$ trước Alpha-Beta và đã bất bại trước Random; và từ ngưỡng **$\ge 1000$ iterations** (nhóm em kiểm chứng tới $5000$), MCTS đạt **$0/50$ ván thua** ($50$ ván hòa trước Alpha-Beta). Đây là bằng chứng thực nghiệm rõ ràng cho tính hội tụ không thua của UCT trên $3\times 3$.  
>
> Với **hằng số khám phá $c$** trên $15\times 15$ ở khối dưới và biểu đồ bên phải: khi ngân sách eo hẹp ($200$ iterations), **$c = 0{,}5$ hội tụ nhanh nhất và đạt $100\%$**, trong khi $c = 1{,}4$ mới đạt $58\%$ vì còn bận tỏa rộng; nhưng khi đủ $500$ iterations thì $c = 1{,}0$ và $1{,}4$ đều đạt $100\%$ ($50/50$). Như vậy $c$ nhỏ hợp ngân sách ít, còn $c \in [1{,}0;\ 1{,}4]$ ổn định khi đủ ngân sách."

---

### Slide 14 — Kết quả 3: Rollout Heuristic & Biến thể UCT *(Minh — ~50s)*
> **Lời thoại:**  
> "Slide 14 tổng hợp **RQ4 và RQ6**. Về **Rollout Heuristic**, chỉ bằng lọc thắng–chặn $1$ bước, tỷ lệ thắng tăng **$+6{,}0\%$** trên $3\times 3$ ($84{,}0\% \rightarrow 90{,}0\%$) và nhảy vọt **$+16{,}0\%$** trên $15\times 15$ ($76{,}0\% \rightarrow 92{,}0\%$) trong khi thời gian mỗi nước chỉ tăng $1{,}52$ lần.  
>
> Ở bảng biến thể UCT phía dưới, khi bỏ $\ln$ (`no_ln`) hoặc dùng công thức tuyến tính (`linear`), thành phần khám phá tăng đa thức theo $N_{\mathrm{parent}}$ khiến cây không tập trung được vào nước mạnh: tỷ lệ không thua trên $3\times 3$ tụt từ $96{,}0\%$ xuống còn $76{,}0\%$ và $65{,}0\%$, còn thắng trên $15\times 15$ rơi từ $52{,}0\%$ xuống $34{,}0\%$. Ngược lại, **Progressive Bias** do nhóm đề xuất — với giá trị $H_i / (N_i+1)$ — nâng tỷ lệ thắng trên $15\times 15$ ở mức $150$ iterations từ **$52{,}0\%$ lên $98{,}0\%$** ($49/50$ ván), đồng thời thời gian trung bình còn **giảm từ $2{,}71$s xuống $2{,}39$s** vì AI kết thúc ván sớm hơn."

---

### Slide 15 — Kết quả 4: Thực nghiệm Cờ Tướng $10\times 9$ (RQ7) *(Bảo — ~55s)*
> **Lời thoại:**  
> "Trên **Cờ Tướng $10\times 9$**, với $50$ ván mỗi cấu hình (biểu đồ bên trái), sau khi bổ sung phá hòa $(N, W)$ và nén điểm rollout về $[0{,}05;\ 0{,}95]$, MCTS-UCT thắng từ **$90\%$ đến $100\%$** trước đối thủ ngẫu nhiên ở các mức $50$–$200$ iterations (riêng $c=1{,}4$ đạt $98\%$ ở $50$ iters và $100\%$ ở $100$–$200$ iters).  
>
> Tuy nhiên, bảng đối đầu trực tiếp bên phải cho thấy rõ bản chất hai họ thuật toán: **Engine AI (depth $3$)** áp đảo tuyệt đối Alpha-Beta thuần (depth $2$) với tỷ số **$50$–$0$** trong $55{,}7$~ms/nước. Trong khi đó, MCTS ở mức $100$ iterations ($b = 44$ nên mỗi nhánh gốc chỉ được khoảng $2{,}3$ lượt thăm) thua Alpha-Beta $2$ tầng với tỷ số $1$–$49$, và biến thể rollout heuristic đẩy quân ăn điểm nhanh lại thua rollout ngẫu nhiên ($17$–$31$). Nguyên nhân là do chưa có tìm kiếm ăn lại (Static Exchange Evaluation — SEE) nên các nước tiến quân theo điểm vị trí dễ bị thí quân oan. Điều này giải thích vì sao các trò chơi dạng cờ vua/cờ tướng muốn dùng MCTS cạnh tranh được đều cần mạng neural định hướng như AlphaZero."

---

### Slide 16 — Kiến trúc Hệ thống & Kịch bản Demo (`ui.py`) *(Minh — ~30s, rồi chuyển sang Demo)*
> **Lời thoại:**  
> "Về tổ chức mã nguồn, toàn bộ thuật toán dùng chung (`src/minimax/`, `src/mcts/`) hoạt động thống nhất trên cả bàn cờ `src/game/` và `src/xiangqi/`. Toàn bộ $22$ test đơn vị và tích hợp trong `tests/` ($8/8$ test Tic-Tac-Toe và $14/14$ test Cờ Tướng) đều chạy pass, còn bộ thực nghiệm chạy song song đa tiến trình bằng `ProcessPoolExecutor`.  
> Sau đây, em và bạn Bảo xin phép mở giao diện `python ui.py` để **Demo trực tiếp** cả hai chế độ Tic-Tac-Toe/Gomoku và Cờ Tướng."

---

## 3. Kịch bản Demo trực tiếp (`python ui.py`, 2–3 phút)

Mở sẵn terminal ở thư mục gốc dự án để chạy nhanh `python ui.py` (không gõ chậm lúc đang trình chiếu):

1. **Phần 1 — Gomoku $15\times 15$ (Minh, ~1 phút):**
   - Tại `SetupScreen`: chọn **Cờ Caro / Tic-Tac-Toe**, kích thước **15×15**, một bên **Human** (hoặc cả hai AI nếu muốn chạy tự động nhanh), bên kia chọn **MCTS** (bật **Heuristic rollout**, mục `UCT:` chọn `progressive_bias`, `150`–`200` iters) rồi bấm **▶ Bắt đầu**.
   - Đi vài nước rồi chỉ cho thầy/cô bảng **Stats ở cột bên trái**: thời gian xử lý và **Top-3 nước đi kèm giá trị `N` và `W/N`** tại nút gốc (chứng minh chọn nước theo `N`).
   - Nhấn nút **⚙ Cài đặt** để mở lại `SetupScreen` và đổi sang **Cờ Tướng (Xiangqi)** chuyển cho Bảo.

2. **Phần 2 — Cờ Tướng $10\times 9$ (Bảo, ~1–1,5 phút):**
   - Tại `SetupScreen`: chọn **Cờ Tướng (Xiangqi)**, ví dụ Đỏ là **Human** (hoặc **MCTS**), Đen là **Engine AI** (mức độ **Vừa** hoặc **Khó**), rồi bấm **▶ Bắt đầu**.
   - Thực hiện 2–3 nước: chỉ các chấm nước đi hợp lệ đúng luật (cản Mã/Tượng, Pháo nhảy ngòi, chống Tướng đối mặt), thử bật/tắt nút **Chữ Hán** và nút **↶ Đi lại** ở panel bên trái.
   - Nhắc nhẹ hệ thống tự động ghi lại lịch sử từng nước và thông số thống kê vào thư mục `logs/`.

3. **Dự phòng nếu máy chiếu lag / thầy cô muốn kiểm tra nhanh code & test:**
   - Chạy `python tests/test_ttt.py` và `python tests/test_xiangqi.py` ngay trên terminal cho thấy $22/22$ test (gồm cả `perft`) pass trong tích tắc.

---

### Slide 17 — Kết luận, Hạn chế & Hướng phát triển *(Minh — ~45s)*
> **Lời thoại:**  
> "Để khép lại phần trình bày, nhóm em xin tổng kết 3 đóng góp chính:  
> 1. Cài đặt và so sánh có hệ thống **Minimax + Alpha-Beta** và **MCTS-UCT** trên cả 3 bài toán từ $3\times 3$, $15\times 15$ đến Cờ Tướng $10\times 9$.  
> 2. Chứng minh thực nghiệm ngưỡng không thua của MCTS trên $3\times 3$ ($\ge 1000$ iterations) cũng như vai trò không thể thiếu của cả $\sqrt{\cdot}$ và $\ln$ trong công thức UCT.  
> 3. Đề xuất **Progressive Bias** nâng tỷ lệ thắng $15\times 15$ từ $52{,}0\%$ lên **$98{,}0\%$**, và tích hợp **Engine AI Cờ Tướng** giảm **$92{,}4\%$** số nút và thắng tuyệt đối **$50$–$0$**.  
>
> Từ toàn bộ kết quả trên, thông điệp rút ra khi lựa chọn thuật toán là: **Minimax-AB** (kèm bảng băm và Quiescence Search) vượt trội ở các trò chơi chiến thuật sắc bén cần tính sâu khi có hàm lượng giá tốt như Cờ Tướng hay $3\times 3$; còn **MCTS-UCT** phù hợp hơn với không gian phân nhánh rộng, cần khả năng tìm kiếm *anytime* linh hoạt theo thời gian và dễ ghép tri thức định hướng như Progressive Bias hay mạng neural.  
>
> Về mặt hạn chế và hướng mở rộng trong tương lai: nhóm dự kiến bổ sung **tái sử dụng cây MCTS (Tree Reuse)** qua từng lượt đi, thay giá trị hòa `0.5` khi rollout cắt bước trên $15\times 15$ bằng điểm `evaluate()` chuẩn hóa, và ở Cờ Tướng sẽ thêm luật chiếu/đuổi liên tục, sách khai cuộc cũng như thay rollout ngẫu nhiên bằng mạng neural Policy/Value nhẹ.  
>
> Em xin trân trọng cảm ơn thầy/cô đã lắng nghe ạ! Nhóm em rất mong nhận được câu hỏi và góp ý của thầy/cô."

---

## 4. Nhắc nhanh trước khi lên trình bày

- **Tốc độ nói:** Đừng đọc nguyên văn từng chữ như học thuộc lòng; nhìn vào công thức/biểu đồ trên slide và nói theo luồng *"Vấn đề $\to$ Cách làm $\to$ Con số chứng minh $\to$ Kết luận"*.
- **Khi nhắc kết quả không như kỳ vọng (Slide 15 — MCTS thua `AB d=2` `1–49`):** Nói tự tin và thẳng thắn — thầy cô môn AI rất đánh giá cao việc phân tích đúng nguyên nhân khoa học ($b=44$, ngân sách `100` iters quá mỏng, thiếu SEE) thay vì tô hồng số liệu.
- **Ôn đáp câu hỏi phản biện:** Xem trước 33 câu hỏi – trả lời chi tiết kèm vị trí hàm/dòng code trong [on_tap_van_dap.md](on_tap_van_dap.md).
