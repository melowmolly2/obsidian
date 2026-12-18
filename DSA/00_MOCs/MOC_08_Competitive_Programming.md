---
type: moc
tags:
  - moc
  - dsa
  - competitive-programming
  - icpc
  - codeforces
---

# MOC 08 — Competitive Programming (Thuật toán Thi đấu ICPC / Codeforces / VNOI)

Quay lại: [[00_DSA_Master_Map]]

> [!abstract] Phạm vi chuyên đề
> Tập hợp đầy đủ 7 trụ cột thuật toán nâng cao thường gặp trong **Codeforces (1600–2400+), ICPC, VNOI và Olympic Tin học Sinh viên** — kèm bảng độ phức tạp, sơ đồ tư duy và **C++17/20 template chuẩn** có thể dùng ngay khi thi đấu.

```mermaid
flowchart TD
    CP["Competitive Programming<br/>(ICPC · Codeforces · VNOI)"] --> NT["[[CP_Number_Theory_and_Combinatorics]]<br/>(Số học, Sàng, CRT, Tổ hợp, Nhân ma trận)"]
    CP --> TR["[[CP_Advanced_Tree_Algorithms]]<br/>(Euler Tour, LCA, HLD, Centroid, DSU on Tree)"]
    CP --> FL["[[CP_Network_Flow_Matching_and_2SAT]]<br/>(Dinic Max Flow, MCMF, Bipartite Matching, 2-SAT)"]
    CP --> DS["[[CP_Advanced_Data_Structures]]<br/>(Persistent SegTree, Mo's Algo, Treap, PBDS, Li Chao)"]
    CP --> DP["[[CP_Advanced_DP_Optimizations]]<br/>(Digit DP, SOS DP, CHT, D&C DP, Rerooting, MITM)"]
    CP --> ST["[[CP_Advanced_Strings_Aho_Suffix]]<br/>(Aho-Corasick, Suffix Array + LCP, Manacher, Binary Trie)"]
    CP --> GM["[[CP_Geometry_and_Game_Theory]]<br/>(Vector/CCW, Convex Hull, Sweep Line, Nim & Sprague-Grundy)"]
```

## 📚 Danh sách 7 ghi chú chuyên sâu (`05_Competitive_Programming/`)

1. **[[CP_Number_Theory_and_Combinatorics]]** — Lũy thừa nhị phân, Nghịch đảo modulo, Sàng nguyên tố / Sàng tuyến tính, Miller–Rabin, Phi hàm Euler, CRT, Tổ hợp $nCr \bmod p$, Bao hàm–Loại trừ, Catalan và Nhân ma trận.
2. **[[CP_Advanced_Tree_Algorithms]]** — Euler Tour (Subtree $\to$ Range), LCA (Binary Lifting & $O(1)$ RMQ), Heavy-Light Decomposition (HLD), Centroid Decomposition và DSU on Tree (Small-to-Large).
3. **[[CP_Network_Flow_Matching_and_2SAT]]** — Luồng cực đại (Dinic), Luồng chi phí cực tiểu (MCMF), Ghép cặp cực đại đồ thị hai phía (Kuhn / Hopcroft–Karp), Định lý König và bài toán 2-SAT.
4. **[[CP_Advanced_Data_Structures]]** — Persistent Segment Tree, Sqrt Decomposition & Mo's Algorithm, Treap, GNU PBDS `ordered_set`, và Li Chao Tree.
5. **[[CP_Advanced_DP_Optimizations]]** — Digit DP, SOS DP, Convex Hull Trick (CHT), Divide & Conquer DP, Knuth Optimization, Rerooting Tree DP và Meet-in-the-Middle.
6. **[[CP_Advanced_Strings_Aho_Suffix]]** — Aho–Corasick Automaton, Suffix Array & Kasai LCP, Manacher ($O(n)$ Palindrome) và Binary Trie cho bài toán XOR.
7. **[[CP_Geometry_and_Game_Theory]]** — Hình học tính toán (CCW, giao đoạn thẳng, diện tích Shoelace, Bao lồi Monotone Chain, Rotating Calipers) & Lý thuyết trò chơi (Nim, Sprague–Grundy / Mex).

## 🎯 Bài mẫu kinh điển (`04_Problem_Bank/`)
* **[[Prob_09_CP_HLD_Path_Queries]]** *(CSES 2134 — HLD + Iterative Segment Tree)*
* **[[Prob_10_CP_Dinic_Max_Flow]]** *(CSES 1694 — Dinic Max Flow)*
* **[[Prob_11_CP_Digit_DP_Counting_Numbers]]** *(CSES 2220 — Digit DP)*
* **[[Prob_12_CP_Convex_Hull_CSES]]** *(CSES 2195 — Convex Hull)*
