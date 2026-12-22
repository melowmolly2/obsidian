---
tags:
  - discrete-math
  - graph-theory
  - trees
  - euler-hamilton
---

# Chương 4 — Lý thuyết Đồ thị & Cây

> [!abstract] Mục tiêu chương 4
> - Nắm định nghĩa đồ thị vô hướng/có hướng/có trọng số, bậc đỉnh và **Bổ đề Bắt tay**.
> - Phân biệt **Đồ thị Euler** và **Đồ thị Hamilton** cùng các điều kiện cần & đủ.
> - Hiểu **Đồ thị hai phía (Bipartite)**, **Đồ thị phẳng (Công thức Euler $v - e + f = 2$, Kuratowski)** và **Tô màu đồ thị**.
> - Thành thạo thuật toán **Cây khung nhỏ nhất (Kruskal, Prim)**, **Mã Huffman**, **Đường đi ngắn nhất Dijkstra** và **Luồng cực đại (Ford–Fulkerson)**.

← Trước đó: [[Chương 3 - Tổ hợp đếm, Nguyên lý Dirichlet và Hàm sinh]] | Tiếp theo → [[Chương 5 - Đại số Boolean và Tối thiểu hóa hàm logic]]

---

## 1. Khái niệm cơ bản, Bậc đỉnh & Đồ thị đặc biệt

- **Đồ thị $G = (V, E)$:** $|V| = v$ đỉnh, $|E| = e$ cạnh.
- **Bổ đề bắt tay (Handshaking Theorem):**
  - Vô hướng: $\sum_{u \in V} \deg(u) = 2|E| \implies$ **Số đỉnh bậc lẻ luôn là một số CHẴN**.
  - Có hướng: $\sum \deg^-(u) = \sum \deg^+(u) = |E|$.
- **Đồ thị hai phía (Bipartite Graph):** tập đỉnh chia được thành $V_1 \sqcup V_2$ sao cho mọi cạnh chỉ nối từ $V_1$ sang $V_2$.
  - *Định lý đặc trưng:* Đồ thị là hai phía $\iff$ **KHÔNG chứa chu trình độ dài LẺ**.
- **Đẳng cấu đồ thị (Graph Isomorphism):** cùng số đỉnh, cùng số cạnh, cùng dãy bậc đỉnh, cùng số chu trình độ dài $k$ và bảo toàn quan hệ kề qua một song ánh.
- **Đếm đường đi bằng Ma trận kề $A$:** phần tử hàng $i$, cột $j$ của ma trận lũy thừa **$A^k$** chính là **số đường đi có độ dài đúng bằng $k$** từ đỉnh $i$ tới đỉnh $j$.
- **Đỉnh khớp (Cut vertex / Articulation point) & Cầu (Bridge / Cut edge):** đỉnh (hoặc cạnh) mà khi xóa đi sẽ làm **tăng số thành phần liên thông** của đồ thị. Đồ thị có hướng chia thành **Liên thông mạnh** (mọi cặp $u, v$ đi tới được nhau) và **Liên thông yếu** (đồ thị vô hướng nền liên thông).
- **Nhát cắt & Độ liên thông (Vertex/Edge Connectivity — Định lý Whitney):**
  - **Độ liên thông đỉnh $\kappa(G)$:** số đỉnh ít nhất cần xóa để $G$ mất liên thông (hoặc còn 1 đỉnh; quy ước $\kappa(K_n) = n - 1$). Đồ thị gọi là **$k$-liên thông** nếu $\kappa(G) \ge k$.
  - **Độ liên thông cạnh $\lambda(G)$:** số cạnh ít nhất cần xóa để $G$ mất liên thông (kích thước nhát cắt cạnh nhỏ nhất).
  - **Bất đẳng thức Whitney:** với mọi đồ thị đơn không tầm thường $G$ có bậc nhỏ nhất $\delta(G)$:
    $$\kappa(G) \le \lambda(G) \le \delta(G)$$

---

## 2. Chu trình Euler vs Chu trình Hamilton

| Tiêu chí | Euler (Qua mọi **CẠNH** đúng 1 lần) | Hamilton (Qua mọi **ĐỈNH** đúng 1 lần) |
|---|---|---|
| **Chu trình (về lại điểm đầu)** | *(Đồ thị liên thông)* $\iff$ **Mọi đỉnh đều có bậc CHẴN** ($\deg^+(v)=\deg^-(v)$ với có hướng) | Chưa có điều kiện cần & đủ đơn giản (NP-complete!) |
| **Đường đi (không cần khép kín)** | *(Đồ thị liên thông)* $\iff$ Có **đúng 0 hoặc 2 đỉnh bậc lẻ** (bắt đầu và kết thúc ở 2 đỉnh lẻ đó) | Các điều kiện **ĐỦ** (đồ thị đơn $n \ge 3$):<br>• **Dirac:** $\deg(v) \ge n/2$ với mọi $v$<br>• **Ore:** $\deg(u)+\deg(v) \ge n$ với mọi cặp không kề $u, v$ |
| **Thuật toán tìm** | **Thuật toán Fleury** hoặc **Hierholzer** $O(\vert E\vert)$ | Quay lui / Quy hoạch động bitmask $O(n^2 2^n)$ |

---

## 3. Đồ thị phẳng (Planar Graphs) & Tô màu đồ thị

![[viz_trr_euler_hamilton_planar.png]]
*So sánh đồ thị phẳng $K_4$ ($V - E + F = 2$) và đồ thị không phẳng $K_{3,3}$ theo Định lý Kuratowski.*

### 3.1. Đồ thị phẳng & Công thức Euler
Đồ thị phẳng là đồ thị vẽ được trên mặt phẳng sao cho **không có hai cạnh nào cắt nhau** ngoài các đỉnh chung.
- **Công thức Euler** (cho đồ thị phẳng liên thông $v$ đỉnh, $e$ cạnh, chia mặt phẳng thành $f$ miền/mặt kể cả miền ngoài):
  $$v - e + f = 2$$
- **Hệ quả chặn số cạnh** (cho đơn đồ thị phẳng liên thông $v \ge 3$):
  - Tổng quát: **$e \le 3v - 6$**.
  - Nếu **không có tam giác** (chu trình ngắn nhất $\ge 4$, vd $K_{3,3}$): **$e \le 2v - 4$**.
- **Định lý Kuratowski:** Một đồ thị là **không phẳng** $\iff$ nó chứa một đồ thị con đồng phôi (subdivision) với **$K_5$** hoặc **$K_{3,3}$**.

### 3.2. Tô màu đồ thị (Graph Coloring)
Gán màu cho mỗi đỉnh sao cho hai đỉnh kề nhau luôn khác màu; số màu ít nhất cần dùng là **Sắc số $\chi(G)$**:
- Đồ thị 2 phía không rỗng: $\chi(G) = 2$; Chu trình lẻ $C_{2k+1}$: $\chi = 3$; Đồ thị đầy đủ $K_n$: $\chi = n$.
- **Định lý 4 màu (Four Color Theorem):** Mọi đồ thị phẳng đều tô được bằng **tối đa 4 màu** ($\chi(G) \le 4$).
- **Định lý Brooks (Chặn trên theo bậc lớn nhất $\Delta(G)$):** Với mọi đồ thị đơn liên thông $G$, luôn có $\chi(G) \le \Delta(G) + 1$. Đặc biệt, nếu $G$ **không phải** đồ thị đầy đủ $K_n$ và **không phải** chu trình lẻ $C_{2k+1}$, thì:
  $$\chi(G) \le \Delta(G)$$
- **Đồ thị đối ngẫu (Dual Graph $G^*$):** Cho biểu diễn phẳng của đồ thị $G$ chia mặt phẳng thành các miền (kể cả miền ngoài). Đặt **mỗi miền thành 1 đỉnh** của $G^*$, nối 2 đỉnh của $G^*$ bằng 1 cạnh nếu 2 miền tương ứng chung một cạnh biên.
  - *Ứng dụng:* Bài toán **tô màu bản đồ** (hai nước chung biên giới khác màu) quy về đúng bài toán **tô màu đỉnh** trên đồ thị đối ngẫu $G^*$ (vốn cũng là một đồ thị phẳng).

---

## 4. Cây (Trees) & Các thuật toán Tối ưu trên Đồ thị

### 4.1. Tính chất đặc trưng của Cây
Đồ thị vô hướng $T$ gồm $n$ đỉnh là một **Cây** (tương đương 4 phát biểu sau):
1. Liên thông và không có chu trình.
2. Liên thông và có đúng **$n - 1$ cạnh**.
3. Không có chu trình và có đúng **$n - 1$ cạnh**.
4. Giữa hai đỉnh bất kỳ tồn tại **duy nhất 1 đường đi đơn**.
- *Cây $m$-phân đầy đủ* có $n$ đỉnh, $i$ đỉnh trong, $l$ lá: $n = mi + 1$ và $l = (m-1)i + 1$.

### 4.2. Duyệt cây, Biểu thức Ba Lan, Cây quyết định & Thuật toán tối ưu
- **Duyệt cây có gốc & Ký pháp Ba Lan:**
  - *Tiền tự (Preorder: Gốc $\to$ Trái $\to$ Phải)* cho **Ký pháp tiền tố (Polish / Prefix)**;
  - *Trung tự (Inorder: Trái $\to$ Gốc $\to$ Phải)* cho **Biểu thức trung tố (Infix)** (cần ngoặc);
  - *Hậu tự (Postorder: Trái $\to$ Phải $\to$ Gốc)* cho **Ký pháp Ba Lan ngược (RPN / Postfix)** — tính nhanh giá trị biểu thức bằng **Stack**!
- **Cây quyết định (Decision Tree):** cây $m$-phân có $l$ lá mô tả mọi nhánh so sánh $\implies$ chiều cao tối thiểu $h \ge \lceil \log_m l \rceil$. Áp dụng cho thuật toán sắp xếp dựa trên so sánh $n$ phần tử ($l = n! \implies h \ge \lceil \log_2(n!) \rceil = \Omega(n \log n)$).
- **Cây trong thuật toán quay lui & Cây trò chơi:** duyệt DFS có cắt tỉa (như bài toán **$n$-con hậu**) và cây trò chơi (Minimax).
- **Kruskal ($O(E \log E)$):** sắp xếp cạnh tăng dần, lần lượt chọn cạnh nhỏ nhất không tạo chu trình (kiểm tra bằng DSU).
- **Prim ($O(E \log V)$):** xuất phát từ 1 đỉnh gốc, mỗi bước nối thêm cạnh nhỏ nhất nối cây hiện tại với 1 đỉnh ngoài cây.
- **Mã tiền tố Huffman (Huffman Coding):** cây nhị phân tối ưu nén dữ liệu; mỗi bước gộp **2 nút có tần suất nhỏ nhất** làm con của một nút mới (chiều dài mã trung bình nhỏ nhất).
- **Đường đi ngắn nhất:**
  - **Dijkstra ($O((V+E)\log V)$):** từ một đỉnh nguồn tới mọi đỉnh khi trọng số **không âm**.
  - **Floyd–Warshall ($O(V^3)$):** tìm đường đi ngắn nhất giữa **mọi cặp đỉnh** $(i, j)$ qua đỉnh trung gian $k$: $d[i][j] = \min(d[i][j],\; d[i][k] + d[k][j])$.
- **Luồng cực đại (Ford–Fulkerson & Định lý Max-Flow Min-Cut):** Giá trị luồng cực đại từ nguồn $s$ đến đích $t$ **luôn bằng dung lượng lát cắt hẹp nhất (Minimum Cut)** ngăn cách $s$ và $t$!

---

## Câu hỏi tự kiểm tra nhanh

1. Một đơn đồ thị $G$ có $10$ đỉnh, mỗi đỉnh đều có bậc $3$. Đồ thị này có bao nhiêu cạnh? Có Chu trình Euler hay Đường đi Euler không?
2. Chứng minh bằng công thức Euler rằng đồ thị hai phía đầy đủ **$K_{3,3}$ không phải đồ thị phẳng**.
3. Với bộ ký tự có tần suất `A: 5, B: 9, C: 12, D: 13, E: 16, F: 45`, hãy dựng cây **Huffman** và tính độ dài trung bình mỗi ký tự.
