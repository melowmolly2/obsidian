---
tags:
  - AI
  - MOC
  - VNU-UET
  - AIMA4e
---

# MOC — Trí tuệ nhân tạo (Artificial Intelligence)

> [!abstract] Tổng quan hệ thống kiến thức
> Hệ thống note **Trí tuệ nhân tạo** tổng hợp trọn vẹn và liên thông theo hai trụ cột giáo trình:
> 1. **Giáo trình Trí tuệ nhân tạo — PGS.TS. Đinh Mạnh Tường (VNU-UET)** (`tri_tue_nhan_tao_dinh_manh_tuong (3).pdf`, 11 chương): chuẩn hóa ký hiệu, thuật toán và dạng bài thi truyền thống tại UET (Tìm kiếm mù, Đồ thị VÀ/HOẶC, Branch & Bound, Leo đồi/SA/GA, Minimax/Alpha–Beta, Logic mệnh đề & FOL, Hệ luật `For_chain`/`Rete`/Prolog, Logic mặc định/CWA/Circumscription, Lưới ngữ nghĩa/Frames, Mạng Bayes $\pi/\lambda$ & Likelihood Weighting, Lý thuyết quyết định & Logic mờ Mamdani/Sugeno/Khử mờ).
> 2. **Artificial Intelligence: A Modern Approach, 4th Edition (AIMA 4e — Russell & Norvig)** (29 chương): khung tác nhân thông minh (PEAS, 7 thuộc tính môi trường), IDA*/RBFS/SMA*, CSP (AC-3, MRV/LCV, Min-Conflicts), MCTS/UCT, PDDL/Graphplan, Exact/Approximate Bayesian Inference, HMM/Kalman/DBN, MDP/POMDP, Game Theory, Machine Learning / Deep Learning / Reinforcement Learning, NLP / Vision / Robotics và AI Safety & Alignment.


<!-- YT_VIDEO_LINKS_START -->
> [!info] Video bài giảng hoạt hình toán học (18 Tập | 3b1b Style)
> - Trang tổng hợp 36 video song ngữ: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]]
> - YouTube Playlists: [Tiếng Việt (18 Tập)](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [English (18 Episodes)](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## Bản đồ tổng thể môn học

```mermaid
flowchart TD
    Root["Trí tuệ nhân tạo (AI)"] --> P1["Phần I: Tác nhân & Tìm kiếm"]
    Root --> P2["Phần II: Tri thức, Logic & Bất định"]
    Root --> P3["Phần III: Học máy, An toàn & Ôn thi"]

    P1 --> B1["[[Bài 1 - Nhập môn TTNT và Tác nhân thông minh]]"]
    P1 --> B2["[[Bài 2 - Tìm kiếm mù và Đồ thị VÀ-HOẶC]]"]
    P1 --> B3["[[Bài 3 - Tìm kiếm Heuristic, Tối ưu và Cực trị cục bộ]]"]
    P1 --> B4["[[Bài 4 - Bài toán thỏa mãn ràng buộc (CSP) và Tìm kiếm đối kháng]]"]

    P2 --> B5["[[Bài 5 - Logic mệnh đề và Logic vị từ cấp một (FOL)]]"]
    P2 --> B6["[[Bài 6 - Hệ luật suy diễn, Prolog và Tri thức cấu trúc]]"]
    P2 --> B7["[[Bài 7 - Tri thức không chắc chắn, Mạng Bayes và Lý thuyết quyết định]]"]
    P2 --> B8["[[Bài 8 - Logic mờ và Lập luận xấp xỉ]]"]

    P3 --> B9["[[Bài 9 - Học máy, Học sâu và Học tăng cường]]"]
    P3 --> B10["[[Bài 10 - Đạo đức, An toàn AI và Ứng dụng (NLP - Vision - Robotics)]]"]
    P3 --> B11["[[Sổ tay ôn thi - Trí tuệ nhân tạo]]"]
```

---

## Mục lục chi tiết theo phần

### Phần I — Tác nhân thông minh & Giải quyết vấn đề bằng Tìm kiếm
| Bài | Nội dung cốt lõi | Đối chiếu giáo trình |
|---|---|---|
| [[Bài 1 - Nhập môn TTNT và Tác nhân thông minh]] | 4 cách tiếp cận AI, Turing Test & Total Turing Test, PEAS, 7 thuộc tính môi trường, 4+1 kiến trúc tác nhân, Biểu diễn Atomic/Factored/Structured | ĐMT Nhập môn + AIMA Ch 1–2 |
| [[Bài 2 - Tìm kiếm mù và Đồ thị VÀ-HOẶC]] | Bài toán tìm kiếm 5 thành phần, BFS, UCS, DFS, DLS, IDS, Bidirectional, Graph Search, Quy vấn đề & Đồ thị VÀ/HOẶC (`Solvable`) | ĐMT Ch 1 + AIMA Ch 3 |
| [[Bài 3 - Tìm kiếm Heuristic, Tối ưu và Cực trị cục bộ]] | Hàm $h(n)$, Greedy Best-First, $A^*$, Admissible & Consistent, Dominance, Branch & Bound, IDA*/RBFS/SMA*, Hill Climbing, Simulated Annealing, Beam Search, Genetic Algorithm | ĐMT Ch 2–3 + AIMA Ch 3–4 |
| [[Bài 4 - Bài toán thỏa mãn ràng buộc (CSP) và Tìm kiếm đối kháng]] | CSP (Node/Arc/Path consistency, AC-3, Backtracking MRV/DH/LCV, Forward Checking, Min-Conflicts, Tree-CSP); Game Tree, Minimax, Alpha–Beta, Expectiminimax, MCTS & UCB1 | ĐMT Ch 4 + AIMA Ch 5–6 |

### Phần II — Biểu diễn Tri thức, Lập luận & Tri thức không chắc chắn
| Bài | Nội dung cốt lõi | Đối chiếu giáo trình |
|---|---|---|
| [[Bài 5 - Logic mệnh đề và Logic vị từ cấp một (FOL)]] | Cú pháp/ngữ nghĩa, Tautology/Satisfiable, Dạng chuẩn CNF, Quy tắc suy diễn & Phân giải bác bỏ, DPLL/WalkSAT; FOL, Skolem hóa, Hợp nhất tử MGU (`Unify`), Chiến lược phân giải | ĐMT Ch 5–6 + AIMA Ch 7–9 |
| [[Bài 6 - Hệ luật suy diễn, Prolog và Tri thức cấu trúc]] | Câu Horn & Kowalski, Lập luận tiến `For_chain` & mạng `Rete`, Lập luận lùi & Prolog (`!`, NAF), Hệ số chắc chắn CF; Logic mặc định Reiter, CWA, Bổ sung vị từ, Circumscription; Lưới ngữ nghĩa (`isa`, `ako`) & Frames; Lập kế hoạch PDDL/Graphplan | ĐMT Ch 7–9 + AIMA Ch 10–11 |
| [[Bài 7 - Tri thức không chắc chắn, Mạng Bayes và Lý thuyết quyết định]] | Tiên đề xác suất & Bayes, Mạng Bayes & D-separation, Suy diễn chính xác (Variable Elimination, truyền tin $\pi/\lambda$ trên cây & polytree), Suy diễn xấp xỉ (Rejection, Likelihood Weighting, Gibbs MCMC); HMM/Viterbi/Kalman; Utility, MEU, Cây quyết định, VPI; MDP & Value/Policy Iteration, POMDP; Game Theory | ĐMT Ch 10 + AIMA Ch 12–17 |
| [[Bài 8 - Logic mờ và Lập luận xấp xỉ]] | Tập mờ $\mu_A$, $\alpha$-cut, Số mờ, S-norm/T-norm, Quan hệ mờ & hợp thành $\max\text{-}\min$ / $\max\text{-}\cdot$, Nguyên lý mở rộng, Biến ngôn ngữ, Kéo theo Dienes–Rescher/Lukasiewicz/Zadeh/Mamdani, GMP, Hệ mờ (Mờ hóa $\to$ Suy diễn $\to$ Khử mờ Max/Trọng tâm), Bộ xấp xỉ vạn năng | ĐMT Ch 11 |

### Phần III — Học máy, Đạo đức AI & Sổ tay ôn thi
| Bài | Nội dung cốt lõi | Đối chiếu giáo trình |
|---|---|---|
| [[Bài 9 - Học máy, Học sâu và Học tăng cường]] | Học có giám sát (Decision Tree, Entropy/IG, Overfitting/CV, Linear/Logistic, kNN, **Naive Bayes** Add-$\alpha$/Categorical, **SVM** & SVM $n$ lớp, Boosting/Random Forest), Học thống kê (MLE, MAP, Bayesian, EM), Deep Learning (**MLP thiết kế & Backprop vector hóa**, tuyến tính $f(x)=kx$, **Reverse-mode AD**, CNN, RNN/LSTM, Transformer/Attention), Reinforcement Learning (Passive ADP/TD, Active SARSA/Q-Learning, Function Approx, Policy Gradient, IRL) | AIMA Ch 19–23 |
| [[Bài 10 - Đạo đức, An toàn AI và Ứng dụng (NLP - Vision - Robotics)]] | NLP (n-gram, CFG/CYK, Embeddings, Seq2Seq, LLM/BERT), Computer Vision, Robotics; Đạo đức & An toàn AI (Value Alignment, Gorilla & King Midas problems, Bias, Transparency, Privacy, Lethal Autonomous Weapons, **Chatbot LLM/ChatGPT & khung UET 2026**) | ĐMT Nhập môn + AIMA Ch 24–29 |
| [[Sổ tay ôn thi - Trí tuệ nhân tạo]] | Bảng tra cứu độ phức tạp & tính chất thuật toán, Công thức cốt lõi, Quy trình giải **11 dạng tự luận thi VNU-UET** và bẫy sai kinh điển | Toàn môn |
| [[Bài tập tiêu biểu - Trí tuệ nhân tạo]] | Bộ **21 bài tập tự luận tiêu biểu** kèm lời giải từng bước (PEAS, BFS/UCS/$A^*$, SA/GA, AC-3, Alpha–Beta & Move Ordering, Phân giải Mệnh đề & FOL, MYCIN CF, Mạng Bayes, VPI/MDP, Logic mờ, Naive Bayes, SVM, MLP/Backprop, RL & Đạo đức AI) | Toàn môn |

---

## Kho ghi chú bài giảng, sách & BTL hiện có trong Vault

> [!tip] Tích hợp ghi chú gốc của bạn
> Các file bạn đã ghi chú trước đó vẫn được giữ nguyên vẹn và liên kết trực tiếp tại đây để tiện đối chiếu slide lớp và BTL Cờ tướng:
> - **Slide & Lecture notes (INT3401E — VNU-UET):**
>   - [[Lecture 1]] — Giới thiệu môn học & tổng quan AI
>   - [[Lecture 2 - Solving problems by searching uniformed or blind search strategies]] — Tìm kiếm mù (kèm [[Bai 2-Tim kiem mu (1).pdf]])
>   - [[Lecture 3]] — Tìm kiếm Heuristic & $A^*$
>   - [[Lecture 5]] — Tri thức & Knowledge Graph
>   - [[C4]] — Tóm tắt Chương 4 Tìm kiếm có đối thủ
>   - [[ai ethics]] — Trụ cột ứng dụng AI
> - **Ghi chú giáo trình gốc (`ai/sách/`):**
>   - [[sách/Chương 1|Sách - Chương 1: Tìm kiếm mù]]
>   - [[sách/Chương 2|Sách - Chương 2: Tìm kiếm kinh nghiệm]]
>   - [[sách/Monte Carlo Tree Search + Upper Confidence Bounds|Sách - MCTS + UCT]]
>   - PDF giáo trình: [[sách/tri_tue_nhan_tao_dinh_manh_tuong (3).pdf]]
> - **Ghi chú BTL (Minimax, Alpha–Beta, MCTS & Cờ tướng Xiangqi):**
>   - [[btl/Minimax + Alpha-Beta|BTL - Minimax + Alpha-Beta]]
>   - [[btl/mcts|BTL - MCTS + UCT]]
>   - [[btl/mcts notes|BTL - MCTS Notes (AI 101)]]
>   - [[on tap btl ttnt/engine ai|Ôn tập BTL - Engine AI Cờ tướng]] & [[on tap btl ttnt/on_tap_van_dap|Ôn tập vấn đáp BTL]]

---

## Lộ trình ôn tập đề xuất

1. **Nắm chắc nền tảng & tìm kiếm (Bài 1 $\to$ Bài 4):** Thành thạo trace tay BFS/DFS/IDS/UCS/$A^*$, kiểm tra Admissible vs Consistent, giải CSP bằng AC-3 + Backtracking MRV, và cắt tỉa $\alpha$-$\beta$ (phải vẽ được cây, chỉ rõ giá trị $(\alpha, \beta)$ và nhánh bị cắt).
2. **Làm chủ suy diễn logic & tri thức (Bài 5 $\to$ Bài 6):** Chuẩn hóa CNF + Skolem hóa, chạy tay thuật toán hợp nhất `Unify`, chứng minh bác bỏ bằng phân giải, lập luận tiến/lùi trên luật Horn và quy tắc mặc định Reiter.
3. **Tính toán bất định & logic mờ (Bài 7 $\to$ Bài 8):** Áp dụng D-separation, tính xác suất hậu nghiệm bằng Bayes / Variable Elimination / truyền tin $\pi$-$\lambda$, tính EU/VPI, chạy Value Iteration cho MDP, và giải bài tập quan hệ mờ + Modus Ponens tổng quát + khử mờ trọng tâm.
4. **Tổng hợp Học máy & Thực chiến đề thi (Bài 9 $\to$ Sổ tay ôn thi):** Nắm vững Entropy/Decision Tree, MLE/MAP, Backprop/Attention, cập nhật Q-learning, rồi luyện lại qua [[Sổ tay ôn thi - Trí tuệ nhân tạo]].
