# ⚡ Cheat Sheet: Chương 6 – Tầng Liên kết & Mạng LAN (Link Layer & LANs)

up:: [[Mạng máy tính MOC]]

## 1. Dịch vụ Link Layer & Phát hiện lỗi
- **Vị trí triển khai:** Phần cứng + firmware trên **NIC (Network Interface Card)**.
- **Dịch vụ:** Framing, Link Access (MAC), Reliable delivery chặng đơn (bật trên WiFi, tắt trên Ethernet), Flow control, Error detection & correction.
- **Kỹ thuật phát hiện lỗi:**
  - **Single Parity:** Chỉ phát hiện lỗi số lẻ bit; **2D Parity:** Phát hiện & **sửa lỗi 1 bit**.
  - **Internet Checksum (16-bit 1's complement):** Nhanh nhưng yếu (lỗi triệt tiêu nhau).
  - **CRC (Generator $G$ dài $r+1$ bit):** Thêm $r$ bit `0` vào $D$, chia XOR (modulo-2) lấy dư $R$ ($r$ bit). Bên nhận chia $\langle D,R \rangle$ cho $G$: dư $\ne 0 \implies$ lỗi! Phát hiện 100% lỗi chùm $\le r$ bit.

## 2. Giao thức Đa truy cập (MAC Protocols)
| Nhóm | Giao thức | Công thức / Điểm mấu chốt |
| :--- | :--- | :--- |
| **Channel Partitioning** | TDMA, FDMA, CDMA | Không đụng độ, công bằng tải cao; nhưng lãng phí khi tải thấp |
| **Random Access** | **Slotted ALOHA** | Cần đồng bộ slot; hiệu suất max = **$1/e \approx 37\%$** |
| | **Pure ALOHA** | Không đồng bộ; cửa sổ đụng độ gấp đôi $\implies$ max = **$1/(2e) \approx 18\%$** |
| | **CSMA/CD** (Ethernet) | Nghe trước khi phát + phát hiện đụng độ $\to$ gửi Jam + **Binary Exponential Backoff** $K \in \{0,\dots,2^m-1\}\times 512$ bit time. Hiệu suất = $\frac{1}{1 + 5 t_{\text{prop}}/t_{\text{trans}}}$ |
| **Taking Turns** | Polling, Token Passing | Bluetooth dùng Polling; Token Ring dùng thẻ bài (điểm lỗi đơn) |

## 3. Địa chỉ MAC, ARP, Switch & VLAN
- **MAC (48-bit)** phẳng, gắn vào NIC (Layer 2); **IP (32-bit)** phân cấp theo subnet (Layer 3).
- **ARP (phân giải IP $\to$ MAC cùng subnet):** Query **Broadcast** (`FF:FF:FF:FF:FF:FF`), Reply **Unicast**. Gửi qua Router $\implies$ IP giữ nguyên suốt tuyến, MAC đổi theo từng chặng!
- **Ethernet (802.3):** Connectionless, Unreliable (NIC không ACK), payload 46–1500B, có Preamble 8B và CRC 4B.
- **Switch (Layer 2):** Transparent, **Self-learning** `(MAC, port, TTL)`: cùng cổng thì **Drop**, biết cổng khác thì **Forward**, chưa biết thì **Flood**. Cô lập Collision Domain nhưng **không** cô lập Broadcast Domain.
- **VLAN (802.1Q):** Cô lập Broadcast Domain trên 1 switch hoặc nối nhiều switch qua **Trunk Port** (thêm tag **4 byte**: TPID `0x8100` + 12-bit VLAN ID).

## 4. MPLS, Datacenter & Hành trình Web Request
- **MPLS (Layer 2.5):** Chuyển mạch theo nhãn cố định 20-bit giữa L2 và L3 header; hỗ trợ **Traffic Engineering** và **Fast Reroute**.
- **Datacenter:** Server blades $\to$ **TOR Switch** $\to$ Tier-2 $\to$ Tier-1; có **Load Balancer**, Multipath, RoCE, ECN/DCTCP.
- **A Day in the Life:** **DHCP** (UDP broadcast xin IP/Gateway/DNS) $\to$ **ARP** (lấy MAC Gateway) $\to$ **DNS** (UDP 53 lấy IP Web Server) $\to$ **TCP 3-way handshake** $\to$ **HTTP GET/Reply**.
