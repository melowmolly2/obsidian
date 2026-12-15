---
tags:
  - moc
  - dsa
  - graphs
---

# MOC 05 — Lý thuyết đồ thị & Thuật toán trên đồ thị

Trước: [[MOC_04_Trees_Heaps]] | Tổng hợp: [[00_DSA_Master_Map]] | Tiếp theo: [[MOC_06_Algorithm_Paradigms]]

> [!abstract] Trọng tâm chương
> Đồ thị mô hình hóa mọi quan hệ mạng lưới phức tạp (đường giao thông, mạng xã hội, phụ thuộc công việc). Chương này bao quát cách lưu trữ đồ thị tối ưu bộ nhớ, hai chiến lược duyệt nền tảng (**BFS/DFS**), sắp xếp thứ tự phụ thuộc (**Topological Sort**), quản lý tập rời nhau (**DSU**), tìm đường đi ngắn nhất và cây khung nhỏ nhất.

---

## 📑 Danh sách Atomic Notes

1. **[[Graph_Traversals_and_TopoSort]]**
   * Cách biểu diễn: Ma trận kề ($O(V^2)$), Danh sách kề ($O(V+E)$ — chuẩn mặc định), Danh sách cạnh ($O(E)$).
   * **BFS** (tìm đường đi ngắn nhất trên đồ thị không trọng số, duyệt theo lớp) và **DFS** (kiểm tra liên thông, phát hiện chu trình trên đồ thị vô hướng & có hướng bằng 3 màu White/Gray/Black).
   * **Topological Sort** trên DAG (Đồ thị có hướng không chu trình): Thuật toán Kahn (xóa dần đỉnh bậc vào 0) và DFS Post-order đảo ngược.
   * **Thành phần liên thông mạnh (SCC)**: Thuật toán Kosaraju và Tarjan (tìm khớp và cầu).
2. **[[Shortest_Paths_and_MST]]**
   * **Đường đi ngắn nhất (Shortest Paths)**:
     * **Dijkstra**: Đồ thị trọng số không âm, dùng Min-Heap $O((V + E) \log V)$.
     * **Bellman-Ford**: Xử lý được cạnh âm và phát hiện chu trình âm trong $O(V \cdot E)$.
     * **Floyd-Warshall**: Đường đi ngắn nhất mọi cặp đỉnh (All-Pairs) trong $O(V^3)$.
     * **0-1 BFS**: Đồ thị trọng số chỉ gồm `0` và `1` dùng Deque trong $O(V + E)$.
   * **Cây khung nhỏ nhất (Minimum Spanning Tree — MST)**:
     * **Kruskal**: Sắp xếp cạnh + DSU, tối ưu cho đồ thị thưa $O(E \log E)$.
     * **Prim**: Mở rộng từ 1 đỉnh bằng Priority Queue, tối ưu cho đồ thị dày.
3. **[[Disjoint_Set_Union]]**
   * Cấu trúc Union-Find quản lý phân hoạch các tập hợp rời nhau.
   * Hai kỹ thuật tối ưu kinh điển: **Path Compression** (nén đường) và **Union by Rank / Size**, đưa độ phức tạp trung bình mỗi thao tác về $O(\alpha(n)) \approx O(1)$.
4. **[[Advanced_Graphs_Tarjan_Euler]]**
   * **Tarjan SCC & Bridges/Articulation Points**: Phân rã thành phần liên thông mạnh, tìm khớp và cầu trong $O(V + E)$.
   * **Đồ thị hai phía (Bipartite)** và **Chu trình/Đường đi Euler** (định lý bậc đỉnh và thuật toán Hierholzer).

---

## ✅ Checklist nắm vững kiến thức
- [ ] Chọn đúng biểu diễn đồ thị và thuật toán đường đi ngắn nhất dựa trên dấu của trọng số và số lượng đỉnh/cạnh.
- [ ] Phát hiện được chu trình trên cả đồ thị vô hướng lẫn đồ thị có hướng.
- [ ] Cài đặt thành thạo DSU với Path Compression + Union by Size và áp dụng vào thuật toán Kruskal.
- [ ] Phân biệt được thuật toán Kahn (BFS) và DFS để tìm thứ tự Topo (cũng như phát hiện chu trình trên DAG).
