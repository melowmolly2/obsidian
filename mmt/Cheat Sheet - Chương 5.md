# ⚡ Cheat Sheet: Chương 5 – Tầng mạng: Control Plane

up:: [[Mạng máy tính MOC]]

## 1. Per-router Control vs SDN Control
- **Per-router:** Từng router tự chạy thuật toán định tuyến (OSPF, BGP) và trao đổi thông điệp xây bảng Forwarding Table.
- **SDN (Logically Centralized):** Remote Controller (Network OS) thu thập trạng thái toàn mạng, chạy ứng dụng điều khiển qua **Northbound API**, đẩy bảng luồng (Flow Table) xuống switch qua **Southbound API (OpenFlow)**.

## 2. Thuật toán Định tuyến: Link-State vs Distance-Vector
| Tiêu chí | Link-State (Dijkstra) | Distance-Vector (Bellman-Ford) |
| :--- | :--- | :--- |
| **Công thức / Ý tưởng** | Toàn đồ thị $G=(N,E)$ qua flooding $\to$ $D(v) = \min(D(v), D(w)+c_{w,v})$ | Cục bộ hàng xóm $\to$ $D_x(y) = \min_v \{c_{x,v} + D_v(y)\}$ |
| **Độ phức tạp** | Thời gian $O(n^2)$ (hoặc $O(n\log n)$); Tin nhắn $O(n^2)$ | Hội tụ không đều; trao đổi không đồng bộ với láng giềng |
| **Nhược điểm riêng** | **Route oscillation** (khi cost phụ thuộc lưu lượng) | **Count-to-infinity / Routing loop** khi link đứt; dễ **black-holing** |
| **Khắc phục DV** | — | **Poisoned Reverse** (báo $\infty$ cho next-hop — hết loop 2 nút, không hết loop $\ge 3$ nút) |

## 3. OSPF vs BGP
- **OSPF (Intra-AS — trong 1 AS):** Link-State (Dijkstra), gửi LSA **trực tiếp trên IP** (protocol `89`), hỗ trợ xác thực và phân cấp 2 tầng (**Backbone Area 0** + Local Areas qua **ABR** & **ASBR**).
- **BGP (Inter-AS — giữa các AS):** Path-Vector qua **TCP cổng `179`** (`OPEN`, `UPDATE`, `KEEPALIVE`, `NOTIFICATION`).
  - **eBGP:** giữa các AS khác nhau | **iBGP:** lan truyền tuyến ngoại vào trong AS.
  - **Thuộc tính chính:** `AS-PATH` (tránh lặp & chọn đường ngắn) + `NEXT-HOP` (IP router biên kế tiếp).
  - **Thứ tự chọn tuyến BGP:** `Local Preference` (policy) $\to$ ngắn nhất `AS-PATH` $\to$ gần nhất `NEXT-HOP` (**Hot-Potato Routing**: đẩy ra cổng có cost OSPF nhỏ nhất) $\to$ BGP ID.

## 4. SDN & OpenFlow
- **3 tầng SDN:** Data-plane switches $\leftrightarrow$ SDN Controller (Communication, State DB, App Interface) $\leftrightarrow$ Control Apps.
- **OpenFlow messages (trên TCP):** Controller $\to$ Switch (`features`, `configure`, `modify-state`, `packet-out`); Switch $\to$ Controller (`packet-in`, `flow-removed`, `port-status`).
- **Controller thực tế:** OpenDaylight (ODL + SAL), ONOS (Intent Framework), Google ORION (Jupiter/B4).

## 5. ICMP & Quản trị mạng
- **ICMP** bọc trong IP datagram (`Protocol = 1`): `8/0` Echo Request, `0/0` Echo Reply (**Ping**); `11/0` TTL Expired + `3/3` Port Unreachable (**Traceroute** dùng `TTL=1,2,3...`).
- **SNMP/MIB (UDP `161/162`):** Giám sát MIB (viết bằng SMI) qua Request/Response và **Trap** cảnh báo.
- **NETCONF/YANG (XML trên TLS/SSH):** Quản trị **cấu hình toàn mạng** dùng **YANG** mô hình hóa dữ liệu và RPC `<edit-config>` hỗ trợ **atomic-commit & rollback**.
