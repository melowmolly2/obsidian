import os
import math
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch, Circle, RegularPolygon

OUT_DIR = r"C:\Users\Acer\Documents\obsidian\lolol\obsidian\ai\_pdf_build\figs"
os.makedirs(OUT_DIR, exist_ok=True)

plt.rcParams["font.family"] = "sans-serif"
plt.rcParams["font.sans-serif"] = ["Segoe UI", "DejaVu Sans", "Arial"]
plt.rcParams["mathtext.fontset"] = "dejavusans"
plt.rcParams["axes.unicode_minus"] = False

NAVY = "#14305C"
NAVY_BG = "#EDF2FA"
TEAL = "#0F6666"
TEAL_BG = "#E8F5F5"
EMERALD = "#14683E"
EMERALD_BG = "#EAF6EF"
AMBER = "#A65E0C"
AMBER_BG = "#FDF3E7"
CRIMSON = "#962020"
CRIMSON_BG = "#FBEAEA"
SLATE = "#414E60"
SLATE_BG = "#F4F6F9"
INDIGO = "#373080"
INDIGO_BG = "#EFEFFC"


def new_ax(w, h, xlim=(0, 10), ylim=(0, 5)):
    fig, ax = plt.subplots(figsize=(w, h), dpi=300)
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    ax.axis("off")
    fig.patch.set_facecolor("white")
    return fig, ax


def draw_box(ax, cx, cy, w, h, text, fc=NAVY_BG, ec=NAVY, tc="#111827", fs=8.5, bold=False, lw=1.3):
    box = FancyBboxPatch(
        (cx - w / 2, cy - h / 2), w, h,
        boxstyle="round,pad=0.04,rounding_size=0.14",
        facecolor=fc, edgecolor=ec, linewidth=lw, zorder=3
    )
    ax.add_patch(box)
    ax.text(
        cx, cy, text, ha="center", va="center",
        fontsize=fs, fontweight="bold" if bold else "normal",
        color=tc, zorder=4, linespacing=1.22
    )


def draw_arrow(ax, x1, y1, x2, y2, label="", rad=0.0, color=SLATE, lw=1.3, lx=None, ly=None, fs=7.8, both=False):
    style = "<|-|>" if both else "-|>"
    arr = FancyArrowPatch(
        (x1, y1), (x2, y2),
        arrowstyle=f"{style},head_length=5.5,head_width=3.2",
        connectionstyle=f"arc3,rad={rad}",
        color=color, linewidth=lw, zorder=2
    )
    ax.add_patch(arr)
    if label:
        mx = (x1 + x2) / 2 if lx is None else lx
        my = (y1 + y2) / 2 if ly is None else ly
        ax.text(
            mx, my, label, ha="center", va="center", fontsize=fs,
            color=color, fontweight="bold", zorder=5,
            bbox=dict(boxstyle="round,pad=0.15", facecolor="white", edgecolor="none", alpha=0.92)
        )


def save_fig(fig, name):
    path = os.path.join(OUT_DIR, name)
    fig.savefig(path, dpi=300, bbox_inches="tight", pad_inches=0.08, facecolor="white")
    plt.close(fig)
    print("Saved:", name)


# ==================== GROUP A: 8 MERMAID DIAGRAMS ====================

def make_mermaid_1():
    fig, ax = new_ax(7.6, 2.35, (0, 10), (0, 3.2))
    draw_box(ax, 1.35, 1.6, 2.3, 1.0, "Môi trường\n(Environment)", fc=SLATE_BG, ec=SLATE, bold=True)
    draw_box(ax, 4.35, 2.45, 2.25, 0.78, "Sensors\n(Cảm biến)", fc=TEAL_BG, ec=TEAL, bold=True)
    draw_box(ax, 7.85, 1.6, 3.1, 1.05, "Agent Program\nf(P*) → action", fc=NAVY_BG, ec=NAVY, bold=True)
    draw_box(ax, 4.35, 0.75, 2.25, 0.78, "Actuators\n(Cơ cấu chấp hành)", fc=AMBER_BG, ec=AMBER, bold=True)

    draw_arrow(ax, 2.5, 2.0, 3.2, 2.4, "Percepts\n(Tri giác)", rad=-0.12, color=TEAL, lx=2.65, ly=2.65, fs=7.5)
    draw_arrow(ax, 5.5, 2.45, 6.28, 2.0, "", rad=-0.12, color=NAVY)
    draw_arrow(ax, 6.28, 1.2, 5.5, 0.75, "", rad=-0.12, color=AMBER)
    draw_arrow(ax, 3.2, 0.8, 2.5, 1.2, "Actions\n(Hành động)", rad=-0.12, color=AMBER, lx=2.65, ly=0.52, fs=7.5)
    save_fig(fig, "mermaid_1.png")


def make_mermaid_2():
    fig, ax = new_ax(7.6, 3.7, (0, 10), (0, 5.4))
    items = [
        ("1. Simple Reflex Agent:  Condition → Action (chỉ dựa trên tri giác hiện tại)", SLATE_BG, SLATE),
        ("2. Model-based Reflex Agent:  Lưu Internal State + Transition / Sensor Model", TEAL_BG, TEAL),
        ("3. Goal-based Agent:  Cần biết Goal + Search / Planning để đạt đích", NAVY_BG, NAVY),
        ("4. Utility-based Agent:  Hàm Utility U(s) đánh đổi mục tiêu & rủi ro", INDIGO_BG, INDIGO),
        ("+ Learning Agent:  Performance + Learning Element + Critic + Problem Generator", EMERALD_BG, EMERALD),
    ]
    ys = [4.8, 3.75, 2.7, 1.65, 0.6]
    for (txt, fc, ec), y in zip(items, ys):
        draw_box(ax, 5.0, y, 9.2, 0.68, txt, fc=fc, ec=ec, fs=8.3, bold=False)
    for k in range(4):
        draw_arrow(ax, 5.0, ys[k] - 0.36, 5.0, ys[k + 1] + 0.36, color=NAVY, lw=1.3)
    save_fig(fig, "mermaid_2.png")


def make_mermaid_3():
    fig, ax = new_ax(7.8, 3.1, (0, 11.5), (0, 4.6))
    draw_box(ax, 1.35, 2.3, 2.2, 0.9, "Tìm kiếm mù\n(Uninformed)", fc=NAVY_BG, ec=NAVY, bold=True, fs=8.5)
    draw_box(ax, 5.3, 4.0, 3.4, 0.72, "FIFO Queue → BFS", fc=TEAL_BG, ec=TEAL, fs=8.2)
    draw_box(ax, 5.3, 2.9, 3.4, 0.72, "Priority Queue theo g(n) → UCS", fc=TEAL_BG, ec=TEAL, fs=8.2)
    draw_box(ax, 4.7, 1.75, 2.2, 0.72, "LIFO Stack → DFS", fc=AMBER_BG, ec=AMBER, fs=8.2)
    draw_box(ax, 7.65, 1.75, 2.2, 0.72, "Giới hạn sâu l\n→ DLS", fc=AMBER_BG, ec=AMBER, fs=8.0)
    draw_box(ax, 10.25, 1.75, 2.1, 0.72, "Tăng l = 0,1,2...\n→ IDS", fc=EMERALD_BG, ec=EMERALD, fs=8.0)
    draw_box(ax, 5.3, 0.6, 3.4, 0.72, "Hai phía s₀ ↔ Goal → Bidirectional", fc=INDIGO_BG, ec=INDIGO, fs=8.2)

    draw_arrow(ax, 2.48, 2.65, 3.55, 4.0, color=TEAL)
    draw_arrow(ax, 2.48, 2.45, 3.55, 2.9, color=TEAL)
    draw_arrow(ax, 2.48, 2.15, 3.55, 1.75, color=AMBER)
    draw_arrow(ax, 5.83, 1.75, 6.52, 1.75, color=AMBER)
    draw_arrow(ax, 8.78, 1.75, 9.17, 1.75, color=EMERALD)
    draw_arrow(ax, 2.48, 1.95, 3.55, 0.6, color=INDIGO)
    save_fig(fig, "mermaid_3.png")


def make_mermaid_4():
    fig, ax = new_ax(7.8, 3.0, (0, 11.2), (0, 4.6))
    draw_box(ax, 1.35, 2.3, 2.2, 0.9, "Local Search\n(Tìm kiếm cục bộ)", fc=NAVY_BG, ec=NAVY, bold=True, fs=8.4)
    rows = [
        (3.95, "Hill Climbing: Chỉ đi lên → dễ kẹt cực trị địa phương", AMBER_BG, AMBER),
        (2.85, r"Simulated Annealing: Chấp nhận bước xấu với xác suất $e^{\Delta E / T}$", TEAL_BG, TEAL),
        (1.75, "Local Beam Search: Theo dõi song song k trạng thái tốt nhất", INDIGO_BG, INDIGO),
        (0.65, "Genetic Algorithm: Selection + Crossover + Mutation", EMERALD_BG, EMERALD),
    ]
    for y, txt, fc, ec in rows:
        draw_box(ax, 7.15, y, 7.3, 0.72, txt, fc=fc, ec=ec, fs=8.2)
        draw_arrow(ax, 2.48, 2.3, 3.47, y, color=ec)
    save_fig(fig, "mermaid_4.png")


def make_mermaid_5():
    fig, ax = new_ax(7.8, 2.1, (0, 11.6), (0, 2.8))
    boxes = [
        (1.4, "1. Selection\nDùng UCB1 chọn con\ntừ gốc xuống nút chưa\nmở rộng hết", NAVY_BG, NAVY),
        (4.3, "2. Expansion\nThêm 1 nút con\nmới chưa thử", TEAL_BG, TEAL),
        (7.2, "3. Simulation\n(Rollout): Chơi thử\ntới kết thúc → z", AMBER_BG, AMBER),
        (10.15, "4. Backpropagation\nCập nhật N(v)+=1,\nW(v)+=z ngược lên gốc", EMERALD_BG, EMERALD),
    ]
    for cx, txt, fc, ec in boxes:
        draw_box(ax, cx, 1.55, 2.45, 1.45, txt, fc=fc, ec=ec, fs=7.7)
    draw_arrow(ax, 2.65, 1.55, 3.05, 1.55, color=NAVY)
    draw_arrow(ax, 5.55, 1.55, 5.95, 1.55, color=TEAL)
    draw_arrow(ax, 8.45, 1.55, 8.90, 1.55, color=AMBER)
    draw_arrow(ax, 10.15, 0.78, 1.4, 0.78, "Lặp lại tới khi hết ngân sách thời gian", rad=0.14, color=SLATE, lx=5.8, ly=0.22, fs=7.5)
    save_fig(fig, "mermaid_5.png")


def make_mermaid_6():
    fig, ax = new_ax(7.6, 1.65, (0, 11.0), (0, 2.2))
    draw_box(ax, 1.4, 1.1, 2.2, 0.95, "Tri giác mới\n(Environment)", fc=SLATE_BG, ec=SLATE, bold=True)
    draw_box(ax, 5.5, 1.1, 3.0, 1.05, "Knowledge Base (KB)\nTập các câu biểu diễn tri thức", fc=NAVY_BG, ec=NAVY, bold=True)
    draw_box(ax, 9.55, 1.1, 2.45, 1.05, "Inference Engine\n(Độc lập miền)", fc=TEAL_BG, ec=TEAL, bold=True)
    draw_arrow(ax, 2.53, 1.1, 3.97, 1.1, "TELL\n(Nạp tri thức)", color=NAVY, lx=3.25, ly=1.55, fs=7.5)
    draw_arrow(ax, 7.03, 1.1, 8.30, 1.1, "ASK\n(Suy diễn)", color=TEAL, lx=7.66, ly=1.55, fs=7.5)
    save_fig(fig, "mermaid_6.png")


def make_mermaid_7():
    fig, ax = new_ax(7.8, 2.45, (0, 11.4), (0, 3.4))
    draw_box(ax, 2.15, 2.55, 3.6, 0.85, "Lập luận tiến (Forward Chaining)\nData-driven", fc=TEAL_BG, ec=TEAL, bold=True, fs=8.2)
    draw_box(ax, 9.25, 2.55, 3.6, 0.85, "Tìm ra mọi hệ quả / Đạt đích", fc=EMERALD_BG, ec=EMERALD, fs=8.2)
    draw_arrow(ax, 3.98, 2.55, 7.42, 2.55, "Từ Facts có sẵn → Kích hoạt luật\n→ Thêm Facts mới", color=TEAL, lx=5.7, ly=2.55, fs=7.3)

    draw_box(ax, 2.15, 0.85, 3.6, 0.85, "Mục tiêu cần chứng minh\n(Query — Goal-driven)", fc=AMBER_BG, ec=AMBER, bold=True, fs=8.2)
    draw_box(ax, 9.25, 0.85, 3.6, 0.85, "Tìm luật khớp Query → Quy về\nchứng minh tiền đề con", fc=INDIGO_BG, ec=INDIGO, fs=8.0)
    draw_arrow(ax, 3.98, 0.85, 7.42, 0.85, "Lập luận lùi\n(Backward Chaining)", color=INDIGO, lx=5.7, ly=0.85, fs=7.5)
    save_fig(fig, "mermaid_7.png")


def make_mermaid_8():
    fig, ax = new_ax(7.8, 2.35, (0, 11.6), (0, 3.3))
    draw_box(ax, 1.15, 2.2, 1.85, 0.9, "Đầu vào rõ\n$x^* \\in U$", fc=SLATE_BG, ec=SLATE, bold=True, fs=8.0)
    draw_box(ax, 3.7, 2.2, 2.25, 0.95, "1. Mờ hóa (Fuzzifier)\nBiến thành tập mờ $A'$", fc=TEAL_BG, ec=TEAL, fs=7.9)
    draw_box(ax, 6.75, 2.2, 2.75, 0.95, "2. Bộ suy diễn mờ\n(Inference Engine)", fc=NAVY_BG, ec=NAVY, bold=True, fs=8.0)
    draw_box(ax, 9.95, 2.2, 2.6, 0.95, "3. Khử mờ (Defuzzifier)\nTập mờ $B'$ → $y^* \\in V$", fc=EMERALD_BG, ec=EMERALD, fs=7.9)
    draw_box(ax, 6.75, 0.65, 3.2, 0.78, "Cơ sở luật mờ (Rule Base)\nIF x is A THEN y is B", fc=AMBER_BG, ec=AMBER, fs=7.9)

    draw_arrow(ax, 2.1, 2.2, 2.55, 2.2, color=SLATE)
    draw_arrow(ax, 4.85, 2.2, 5.35, 2.2, color=TEAL)
    draw_arrow(ax, 8.15, 2.2, 8.62, 2.2, color=NAVY)
    draw_arrow(ax, 6.75, 1.07, 6.75, 1.70, color=AMBER)
    save_fig(fig, "mermaid_8.png")


# ==================== GROUP B: 8 EXERCISE GRAPHS ====================

def draw_node(ax, x, y, label, r=0.38, fc=NAVY_BG, ec=NAVY, fs=10, sub=None, sub_dy=-0.62):
    c = Circle((x, y), r, facecolor=fc, edgecolor=ec, linewidth=1.6, zorder=4)
    ax.add_patch(c)
    ax.text(x, y, label, ha="center", va="center", fontsize=fs, fontweight="bold", color="#111827", zorder=5)
    if sub:
        ax.text(x, y + sub_dy, sub, ha="center", va="center", fontsize=8.0, color=CRIMSON, fontweight="bold", zorder=5)


def draw_dir_edge(ax, p1, p2, wlabel, r=0.38, rad=0.0, color=SLATE, lshift=(0, 0)):
    x1, y1 = p1
    x2, y2 = p2
    dx, dy = x2 - x1, y2 - y1
    dist = math.hypot(dx, dy)
    sx, sy = x1 + dx / dist * r, y1 + dy / dist * r
    ex, ey = x2 - dx / dist * r, y2 - dy / dist * r
    arr = FancyArrowPatch(
        (sx, sy), (ex, ey),
        arrowstyle="-|>,head_length=5.5,head_width=3.2",
        connectionstyle=f"arc3,rad={rad}",
        color=color, linewidth=1.4, zorder=2
    )
    ax.add_patch(arr)
    mx, my = (sx + ex) / 2 + lshift[0], (sy + ey) / 2 + lshift[1]
    ax.text(
        mx, my, wlabel, ha="center", va="center", fontsize=8.5, fontweight="bold", color=NAVY,
        bbox=dict(boxstyle="round,pad=0.14", facecolor="white", edgecolor="#CBD5E1", linewidth=0.6), zorder=5
    )


def make_ex_2_3_search_graph():
    fig, ax = new_ax(6.8, 2.75, (0, 10.2), (0, 4.1))
    pos = {
        "S": (1.1, 2.15),
        "A": (3.7, 3.25),
        "B": (3.7, 1.05),
        "C": (6.6, 3.25),
        "D": (6.6, 1.85),
        "G": (9.2, 2.15),
    }
    heur = {"S": "h=7", "A": "h=6", "B": "h=3", "C": "h=6", "D": "h=2", "G": "h=0"}
    sub_dy = {"S": -0.62, "A": 0.62, "B": -0.62, "C": 0.62, "D": -0.60, "G": -0.62}
    for k, (x, y) in pos.items():
        fc = EMERALD_BG if k == "G" else (AMBER_BG if k == "S" else NAVY_BG)
        ec = EMERALD if k == "G" else (AMBER if k == "S" else NAVY)
        draw_node(ax, x, y, k, r=0.38, fc=fc, ec=ec, fs=10.5, sub=heur[k], sub_dy=sub_dy[k])

    edges = [
        ("S", "A", "2", 0.0, (0, 0.14)),
        ("S", "B", "5", 0.0, (0, -0.14)),
        ("A", "C", "2", 0.0, (0, 0.18)),
        ("A", "D", "4", 0.0, (0.12, 0.14)),
        ("B", "D", "1", 0.0, (-0.08, 0.15)),
        ("B", "G", "6", 0.18, (0.1, -0.58)),
        ("C", "G", "8", 0.0, (0.12, 0.16)),
        ("D", "G", "2", 0.0, (0, 0.16)),
    ]
    for u, v, w, rad, sh in edges:
        draw_dir_edge(ax, pos[u], pos[v], w, r=0.39, rad=rad, lshift=sh)
    ax.text(5.1, 0.15, "Đồ thị có hướng có trọng số (Bài 2) & giá trị heuristic h(n) màu đỏ (Bài 3)",
            ha="center", va="center", fontsize=8.0, color=SLATE, style="italic")
    save_fig(fig, "ex_2_3_search_graph.png")


def make_ex_5_csp_graph():
    fig, ax = new_ax(6.2, 2.65, (0, 9.6), (0, 4.1))
    pos = {"A": (2.2, 2.15), "B": (4.8, 3.3), "C": (4.8, 1.0), "D": (7.4, 2.15)}
    edges = [("A", "B"), ("A", "C"), ("B", "C"), ("B", "D"), ("C", "D")]
    for u, v in edges:
        x1, y1 = pos[u]
        x2, y2 = pos[v]
        ax.plot([x1, x2], [y1, y2], color=SLATE, linewidth=1.6, zorder=2)
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        ax.text(mx, my, "≠", ha="center", va="center", fontsize=8.5, color=CRIMSON, fontweight="bold",
                bbox=dict(boxstyle="circle,pad=0.1", facecolor="white", edgecolor="none"), zorder=3)
    for k, (x, y) in pos.items():
        draw_node(ax, x, y, k, r=0.36, fc=NAVY_BG, ec=NAVY, fs=10.5)
    # Domain labels
    draw_box(ax, 0.9, 2.15, 1.45, 0.62, "D_A =\n{Đỏ}", fc=CRIMSON_BG, ec=CRIMSON, fs=7.8)
    draw_box(ax, 4.8, 3.92, 2.4, 0.36, "D_B = {Đỏ, Xanh}", fc=TEAL_BG, ec=TEAL, fs=7.8)
    draw_box(ax, 4.8, 0.32, 3.1, 0.36, "D_C = {Đỏ, Xanh, Vàng}", fc=AMBER_BG, ec=AMBER, fs=7.8)
    draw_box(ax, 8.68, 2.15, 1.65, 0.68, "D_D =\n{Xanh, Vàng}", fc=EMERALD_BG, ec=EMERALD, fs=7.8)
    save_fig(fig, "ex_5_csp_graph.png")


def draw_game_tree(filename, root_lbl, mid_lbls, leaf_groups, subtitle):
    fig, ax = new_ax(7.4, 3.0, (0, 11.4), (0, 4.5))
    root_pos = (5.7, 3.85)
    mid_xs = [2.1, 5.7, 9.3]
    mid_y = 2.35
    leaf_y = 0.85

    # Level labels on left
    ax.text(0.42, 3.85, "MAX", ha="center", va="center", fontsize=8.2, fontweight="bold", color=NAVY)
    ax.text(0.42, 2.35, "MIN", ha="center", va="center", fontsize=8.2, fontweight="bold", color=CRIMSON)
    ax.text(0.42, 0.85, "Lá", ha="center", va="center", fontsize=8.2, fontweight="bold", color=SLATE)

    # Edges root -> mid
    for mx in mid_xs:
        ax.plot([root_pos[0], mx], [root_pos[1] - 0.25, mid_y + 0.25], color=SLATE, linewidth=1.3, zorder=1)

    # Draw root (upward triangle for MAX)
    tri_r = RegularPolygon(root_pos, numVertices=3, radius=0.42, orientation=0,
                           facecolor=NAVY_BG, edgecolor=NAVY, linewidth=1.6, zorder=4)
    ax.add_patch(tri_r)
    ax.text(root_pos[0], root_pos[1] - 0.06, root_lbl, ha="center", va="center", fontsize=9.5, fontweight="bold", color=NAVY, zorder=5)

    # Draw mid nodes (downward triangle for MIN) & leaves
    for idx, (mx, ml, leaves) in enumerate(zip(mid_xs, mid_lbls, leaf_groups)):
        tri_m = RegularPolygon((mx, mid_y), numVertices=3, radius=0.40, orientation=math.pi,
                               facecolor=CRIMSON_BG, edgecolor=CRIMSON, linewidth=1.5, zorder=4)
        ax.add_patch(tri_m)
        ax.text(mx, mid_y + 0.05, ml, ha="center", va="center", fontsize=9.2, fontweight="bold", color=CRIMSON, zorder=5)

        lxs = [mx - 1.05, mx, mx + 1.05]
        for lx, (lname, lval) in zip(lxs, leaves):
            ax.plot([mx, lx], [mid_y - 0.25, leaf_y + 0.28], color=SLATE, linewidth=1.2, zorder=1)
            draw_box(ax, lx, leaf_y, 0.82, 0.52, f"{lval}", fc=SLATE_BG, ec=SLATE, fs=9.5, bold=True, lw=1.2)
            ax.text(lx, leaf_y - 0.42, lname, ha="center", va="center", fontsize=7.6, color=SLATE)

    ax.text(5.7, 0.12, subtitle, ha="center", va="center", fontsize=8.0, color=SLATE, style="italic")
    save_fig(fig, filename)


def make_ex_6_alphabeta():
    draw_game_tree(
        "ex_6_alphabeta_tree.png", "A", ["B", "C", "D"],
        [
            [("B₁", 3), ("B₂", 12), ("B₃", 8)],
            [("C₁", 2), ("C₂", 4), ("C₃", 6)],
            [("D₁", 14), ("D₂", 5), ("D₃", 2)],
        ],
        "Cây trò chơi 2 người (Bài 6 — Minimax & Cắt tỉa Alpha–Beta từ trái sang phải)"
    )


def make_ex_18_move_ordering():
    draw_game_tree(
        "ex_18_move_ordering_tree.png", "R", ["A", "B", "C"],
        [
            [("A₁", 9), ("A₂", 6), ("A₃", 2)],
            [("B₁", 10), ("B₂", 7), ("B₃", 5)],
            [("C₁", 12), ("C₂", 9), ("C₃", 8)],
        ],
        "Cây trò chơi ban đầu (Bài 18 — Cắt tỉa Alpha–Beta & Move Ordering)"
    )


def make_ex_10_bayes_alarm():
    fig, ax = new_ax(6.8, 3.05, (0, 10.6), (0, 4.7))
    pos = {
        "B": (2.0, 3.85),
        "E": (5.2, 3.85),
        "A": (3.6, 2.35),
        "J": (2.0, 0.85),
        "M": (5.2, 0.85),
    }
    labels = {
        "B": "B\n(Trộm)",
        "E": "E\n(Động đất)",
        "A": "A\n(Báo động)",
        "J": "J\n(John gọi)",
        "M": "M\n(Mary gọi)",
    }
    for k, (x, y) in pos.items():
        fc = AMBER_BG if k == "A" else (TEAL_BG if k in ("B", "E") else NAVY_BG)
        ec = AMBER if k == "A" else (TEAL if k in ("B", "E") else NAVY)
        draw_box(ax, x, y, 1.85, 0.82, labels[k], fc=fc, ec=ec, bold=True, fs=8.4)
    draw_arrow(ax, 2.45, 3.42, 3.25, 2.78, color=SLATE, lw=1.5)
    draw_arrow(ax, 4.75, 3.42, 3.95, 2.78, color=SLATE, lw=1.5)
    draw_arrow(ax, 3.25, 1.92, 2.45, 1.28, color=SLATE, lw=1.5)
    draw_arrow(ax, 3.95, 1.92, 4.75, 1.28, color=SLATE, lw=1.5)

    cpt_txt = (
        "CPT tóm tắt:\n"
        "P(+b) = 0,001  |  P(+e) = 0,002\n"
        "P(+a | +b,+e) = 0,95\n"
        "P(+a | +b,-e) = 0,94\n"
        "P(+a | -b,+e) = 0,29\n"
        "P(+a | -b,-e) = 0,001\n"
        "P(+j | +a) = 0,90  |  P(+j | -a) = 0,05"
    )
    draw_box(ax, 8.5, 2.35, 3.7, 3.2, cpt_txt, fc=SLATE_BG, ec=SLATE, fs=7.8)
    save_fig(fig, "ex_10_bayes_alarm.png")


def make_ex_11_mdp_graph():
    fig, ax = new_ax(6.4, 2.2, (0, 10.0), (0, 3.3))
    draw_node(ax, 3.0, 1.55, "s₁\nR = +4", r=0.68, fc=EMERALD_BG, ec=EMERALD, fs=9.0)
    draw_node(ax, 7.2, 1.55, "s₂\nR = -1", r=0.68, fc=CRIMSON_BG, ec=CRIMSON, fs=9.0)

    # Transition s1 -> s2
    draw_dir_edge(ax, (3.0, 1.55), (7.2, 1.55), "a: P = 0,4", r=0.70, color=NAVY, lshift=(0, 0.25))

    # Self-loop s1
    loop1 = FancyArrowPatch(
        (2.45, 2.02), (2.45, 1.08),
        arrowstyle="-|>,head_length=5.5,head_width=3.2",
        connectionstyle="arc3,rad=1.35", color=EMERALD, linewidth=1.4, zorder=2
    )
    ax.add_patch(loop1)
    ax.text(1.05, 1.55, "a: P = 0,6", ha="center", va="center", fontsize=8.3, fontweight="bold", color=EMERALD,
            bbox=dict(boxstyle="round,pad=0.14", facecolor="white", edgecolor="#CBD5E1", lw=0.6))

    # Self-loop s2
    loop2 = FancyArrowPatch(
        (7.75, 2.02), (7.75, 1.08),
        arrowstyle="-|>,head_length=5.5,head_width=3.2",
        connectionstyle="arc3,rad=-1.35", color=CRIMSON, linewidth=1.4, zorder=2
    )
    ax.add_patch(loop2)
    ax.text(9.05, 1.55, "P = 1,0", ha="center", va="center", fontsize=8.3, fontweight="bold", color=CRIMSON,
            bbox=dict(boxstyle="round,pad=0.14", facecolor="white", edgecolor="#CBD5E1", lw=0.6))

    ax.text(5.1, 0.28, "MDP 2 trạng thái (Bài 11.2 — Hệ số chiết khấu γ = 0,5; khởi tạo U₀ = 0)",
            ha="center", va="center", fontsize=8.0, color=SLATE, style="italic")
    save_fig(fig, "ex_11_mdp_graph.png")


def make_ex_13_decision_tree():
    fig, ax = new_ax(5.8, 2.35, (0, 9.0), (0, 3.6))
    draw_box(ax, 4.5, 2.95, 3.2, 0.82, "Nút gốc S (10 mẫu)\n6 dương (+)  |  4 âm (-)", fc=NAVY_BG, ec=NAVY, bold=True, fs=8.5)
    draw_box(ax, 2.2, 0.85, 2.9, 0.82, "Nhánh con S₁ (5 mẫu)\n4 dương (+)  |  1 âm (-)", fc=EMERALD_BG, ec=EMERALD, fs=8.3)
    draw_box(ax, 6.8, 0.85, 2.9, 0.82, "Nhánh con S₂ (5 mẫu)\n2 dương (+)  |  3 âm (-)", fc=AMBER_BG, ec=AMBER, fs=8.3)
    draw_arrow(ax, 3.8, 2.52, 2.5, 1.28, "Thuộc tính A = nhánh 1", color=EMERALD, lx=2.5, ly=1.95, fs=7.6)
    draw_arrow(ax, 5.2, 2.52, 6.5, 1.28, "Thuộc tính A = nhánh 2", color=AMBER, lx=6.5, ly=1.95, fs=7.6)
    save_fig(fig, "ex_13_decision_tree.png")


def make_ex_16_comp_graph():
    fig, ax = new_ax(7.0, 2.65, (0, 10.6), (0, 4.0))
    draw_node(ax, 1.1, 3.0, "x = 2", r=0.48, fc=SLATE_BG, ec=SLATE, fs=9.0)
    draw_node(ax, 1.1, 1.0, "y = 0", r=0.48, fc=SLATE_BG, ec=SLATE, fs=9.0)
    draw_box(ax, 4.5, 3.3, 2.25, 0.72, "v₁ = ln(x)", fc=TEAL_BG, ec=TEAL, bold=True, fs=8.8)
    draw_box(ax, 4.5, 2.0, 2.25, 0.72, "v₂ = x · y", fc=NAVY_BG, ec=NAVY, bold=True, fs=8.8)
    draw_box(ax, 4.5, 0.7, 2.25, 0.72, "v₃ = sin(y)", fc=AMBER_BG, ec=AMBER, bold=True, fs=8.8)
    draw_box(ax, 8.75, 2.0, 2.65, 0.92, "f = v₁ + v₂ - v₃", fc=EMERALD_BG, ec=EMERALD, bold=True, fs=9.0)

    draw_arrow(ax, 1.6, 3.08, 3.35, 3.3, color=TEAL)
    draw_arrow(ax, 1.56, 2.82, 3.35, 2.12, color=NAVY)
    draw_arrow(ax, 1.56, 1.18, 3.35, 1.88, color=NAVY)
    draw_arrow(ax, 1.6, 0.92, 3.35, 0.7, color=AMBER)
    draw_arrow(ax, 5.65, 3.3, 7.4, 2.22, "+", color=EMERALD, lx=6.55, ly=2.92)
    draw_arrow(ax, 5.65, 2.0, 7.4, 2.0, "+", color=EMERALD, lx=6.55, ly=2.16)
    draw_arrow(ax, 5.65, 0.7, 7.4, 1.78, "−", color=CRIMSON, lx=6.55, ly=1.08)
    save_fig(fig, "ex_16_comp_graph.png")


if __name__ == "__main__":
    make_mermaid_1()
    make_mermaid_2()
    make_mermaid_3()
    make_mermaid_4()
    make_mermaid_5()
    make_mermaid_6()
    make_mermaid_7()
    make_mermaid_8()
    make_ex_2_3_search_graph()
    make_ex_5_csp_graph()
    make_ex_6_alphabeta()
    make_ex_10_bayes_alarm()
    make_ex_11_mdp_graph()
    make_ex_13_decision_tree()
    make_ex_16_comp_graph()
    make_ex_18_move_ordering()
    print("ALL 16 DIAGRAMS GENERATED!")
