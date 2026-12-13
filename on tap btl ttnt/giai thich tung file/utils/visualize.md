# Visualize — Vẽ đồ thị kết quả thực nghiệm

Module tạo và lưu đồ thị so sánh các thuật toán bằng `matplotlib` ở chế độ headless (`matplotlib.use("Agg")`, mặc định `show=False` để lưu thẳng file ảnh mà không bật cửa sổ GUI). Ảnh lưu vào `assets/figures/` (tạo tự động nếu chưa tồn tại).

---

## `plot_winrate_vs_iterations(data, save=True, filename="winrate_vs_iterations.png", title_suffix="", show=False)`

**Mục đích**: So sánh tỷ lệ thắng của MCTS theo số iterations với nhiều giá trị `c` khác nhau.

**Input**: `data = {c_value: {iterations: winrate}}`

Mỗi giá trị `c` vẽ một đường trên đồ thị (trục X: iterations, trục Y: tỷ lệ thắng %).

**Output**: Lưu file vào `assets/figures/` (`winrate_vs_iterations_3x3.png`, `winrate_vs_iterations_15x15.png`).

---

## `plot_nodes_comparison(minimax_nodes, ab_nodes, save=True, filename="nodes_minimax_vs_ab.png", title_suffix="", show=False)`

**Mục đích**: So sánh số nút phải duyệt giữa Minimax và Alpha-Beta theo từng depth.

**Input**:
- `minimax_nodes = {depth: số_nút}`
- `ab_nodes = {depth: số_nút}`

Vẽ **biểu đồ cột đôi** (grouped bar chart) — mỗi depth một cặp cột song song.

**Output**: Lưu file vào `assets/figures/` (`nodes_minimax_vs_ab_3x3.png`, `nodes_minimax_vs_ab_15x15.png`, `nodes_minimax_vs_ab_xiangqi.png`).

---

## `plot_uct_variants(results_3x3_ab, results_15x15_rand, save=True, filename="uct_variants_comparison.png", show=False)`

**Mục đích**: Vẽ biểu đồ cột 2 khung so sánh 5 biến thể UCT (`standard`, `no_sqrt`, `no_ln`, `linear`, `progressive_bias`) trên $3 \times 3$ (tỷ lệ không thua trước Alpha-Beta tối ưu) và $15 \times 15$ (tỷ lệ thắng trước Random).

---

## `plot_xiangqi_mcts_summary(c_vs_iters, ablation_rates, save=True, filename="xiangqi_mcts_comparison.png", show=False)`

**Mục đích**: Vẽ biểu đồ tổng hợp 2 khung cho MCTS trên Cờ Tướng: đường cong tỷ lệ thắng theo `iterations` và `c` (trái) cùng biểu đồ cột so sánh `Random Rollout`, `Heuristic Rollout` và `Heuristic + Progressive Bias` (phải).

---

## `FIGURES_DIR`

```
src/utils/visualize.py  →  ../../assets/figures/
                        =  assets/figures/  (từ gốc project)
```

Thư mục được tạo tự động bằng `os.makedirs(..., exist_ok=True)` nếu chưa tồn tại.
