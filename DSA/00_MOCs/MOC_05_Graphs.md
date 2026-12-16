---
tags:
  - moc
  - dsa
  - graphs
---

# MOC 05 — Lý thuyết đồ thị & Thuật toán trên đồ thị

Trước: [[MOC_04_Trees_Heaps]] | Tổng hợp: [[00_DSA_Master_Map]] | Tiếp theo: [[MOC_06_Algorithm_Paradigms]]

> [!abstract] Trọng tâm chương
> Đồ thị mô hình hóa mọi quan hệ mạng lưới phức tạp. Chương này bao quát cách lưu trữ đồ thị tối ưu bộ nhớ, BFS/DFS, sắp xếp Topo, DSU, tìm đường đi ngắn nhất, cây khung nhỏ nhất, cùng các thuật toán cấu trúc nâng cao (Tarjan SCC, Khớp & Cầu, Bipartite, Chu trình Euler).

---

## 📑 Danh sách Atomic Notes

1. **[[Graph_Traversals_and_TopoSort]]**: Biểu diễn đồ thị, BFS, DFS, phát hiện chu trình và Topological Sort (Kahn & DFS).
2. **[[Shortest_Paths_and_MST]]**: Dijkstra, Bellman-Ford, Floyd-Warshall, 0-1 BFS, Kruskal và Prim.
3. **[[Disjoint_Set_Union]]**: Cấu trúc Union-Find với Path Compression và Union by Size/Rank ($O(\alpha(n))$).
4. **[[Advanced_Graph_Algorithms]]**: Thuật toán Tarjan tìm Thành phần liên thông mạnh (SCC), Đỉnh khớp & Cạnh cầu (Bridges & Articulation Points), Đồ thị hai phía (Bipartite) và Chu trình Euler (Hierholzer).

---

## ✅ Checklist nắm vững kiến thức
- [ ] Chọn đúng biểu diễn đồ thị và thuật toán đường đi ngắn nhất dựa trên dấu trọng số và kích thước $(V, E)$.
- [ ] Cài đặt thành thạo DSU, Kahn's Topo Sort, Dijkstra và Tarjan SCC / tìm Khớp & Cầu.
- [ ] Phân biệt được điều kiện tồn tại đường đi/chu trình Euler trên đồ thị vô hướng và có hướng.
