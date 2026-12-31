# ⚡ Cheat Sheet: Chương 4 – Tầng mạng: Data Plane (Network Layer)

up:: [[Mạng máy tính MOC]]

## 1. Chức năng chính tầng mạng
- **Forwarding (Chuyển tiếp — Data Plane):** Chuyển gói tin từ input link sang output link phù hợp trên **1 router** (cục bộ, phần cứng, nanosecond).
- **Routing (Định tuyến — Control Plane):** Tính toán đường đi từ source $\to$ dest trên **toàn mạng** (toàn cục, phần mềm, millisecond–second).
- **Service model của Internet:** **Best-effort** (không đảm bảo băng thông, không đảm bảo mất gói, không đảm bảo thứ tự hay độ trễ).

## 2. Cấu trúc Router (Router Architecture)
- **Input ports:** Line termination $\to$ Link layer $\to$ Lookup (Forwarding Table dùng **TCAM**) $\to$ Switching fabric.
  - **Longest Prefix Match (LPM):** Khi địa chỉ IP đích khớp nhiều dòng trong bảng chuyển tiếp, **chọn dòng có prefix dài nhất** (nhiều bit khớp nhất từ trái sang).
  - **HOL Blocking (Head-of-the-Line):** Tại input queue, gói đứng đầu bị chặn (vì output port bận) làm kẹt cả gói đứng sau dù output port của gói sau đang rảnh.
- **Switching fabrics:** Qua **Memory** (chậm nhất, phụ thuộc bus bộ nhớ), **Bus** (chia sẻ 1 bus chung), hoặc **Crossbar / Interconnection network** (song song nhiều luồng, nhanh nhất).
- **Output ports:** Buffer + lập lịch (**FIFO**, **Priority**, **Round Robin**, **WFQ — Weighted Fair Queueing**).
  - **Quy tắc kích thước bộ đệm (Buffer sizing):** Chuẩn cổ điển $B = \text{RTT} \cdot C$; khi có $N$ luồng TCP độc lập: $B = \dfrac{\text{RTT} \cdot C}{\sqrt{N}}$.

## 3. IPv4 Datagram & Phân mảnh (Fragmentation)
- **Header IPv4:** Tối thiểu **20 bytes** (không options). Các trường quan trọng: `Length` (tổng byte header + data), `ID` (16-bit), `Flags` (`MF`: More Fragments), `Fragment Offset` (13-bit), `TTL` (giảm 1 mỗi hop, về 0 thì drop + gửi ICMP), `Protocol` (`ICMP=1`, `TCP=6`, `UDP=17`), `Header Checksum`, `Source/Dest IP`.
- **Quy tắc Phân mảnh IPv4 theo MTU (rất hay ra bài tập):**
  1. Mỗi mảnh cần `20 byte` header $\implies$ phần dữ liệu tối đa mỗi mảnh không vượt quá $\text{MTU} - 20$ và **bắt buộc chia hết cho 8 byte** (trừ mảnh cuối):
     $$\text{Payload}_{\max} = \left\lfloor \frac{\text{MTU} - 20}{8} \right\rfloor \times 8.$$
  2. Mọi mảnh giữ **cùng `ID`** với gói gốc.
  3. Cờ **`MF = 1`** ở tất cả các mảnh trừ mảnh cuối cùng (`MF = 0`).
  4. **`Offset` = (vị trí byte dữ liệu đầu tiên của mảnh) $/ 8$**.
  5. **Tái lắp ghép (Reassembly)** chỉ thực hiện tại **host đích**, không làm ở router trung gian.

## 4. Địa chỉ IPv4, Subnetting, CIDR, DHCP & NAT
- **CIDR (`a.b.c.d/x`):** $x$ bit đầu là **Subnet prefix**, $(32 - x)$ bit sau là **Host ID**.
  - Số địa chỉ tổng cộng trong subnet: $2^{32 - x}$.
  - Số **host khả dụng**: $\mathbf{2^{32 - x} - 2}$ (trừ địa chỉ mạng — toàn bit `0` phần host — và địa chỉ broadcast — toàn bit `1` phần host).
  - **Route Aggregation:** Gộp nhiều subnet liền kề chung prefix thành 1 mục tuyến ngắn hơn để thu gọn bảng định tuyến.
- **3 dải Private IP (RFC 1918 — không định tuyến trên Internet công cộng):**
  - `10.0.0.0/8` | `172.16.0.0/12` | `192.168.0.0/16`.
- **DHCP (Dynamic Host Configuration Protocol — UDP port `67/68`):** Cấp tự động IP, Subnet mask, Default Gateway và DNS server qua 4 bước **DORA** (Broadcast ở bước Discover):
  1. **Discover** (Client broadcast `255.255.255.255`) $\to$ 2. **Offer** (Server đề xuất IP) $\to$ 3. **Request** (Client chọn IP) $\to$ 4. **ACK** (Server xác nhận + cấp lease time).
- **NAT (Network Address Translation):** Router dùng **NAT Translation Table** ánh xạ `(WAN IP, WAN Port)` $\leftrightarrow$ `(LAN IP, LAN Port)`:
  - **Gói đi ra:** Đổi `(src IP, src port)` nội bộ thành `(WAN IP, WAN port mới)`.
  - **Gói đi vào:** Tra bảng theo `(WAN IP, WAN port)` để đổi lại `(dest IP, dest port)` nội bộ.
  - *Tranh cãi:* Vi phạm nguyên lý End-to-End (router tầng 3 can thiệp port tầng 4) và gây khó cho kết nối P2P.

## 5. IPv6 & Chuyển đổi từ IPv4
- **IPv6 (128-bit):** Giải quyết cạn kiệt IPv4; header **cố định 40 bytes**; **bỏ Header Checksum** (tăng tốc xử lý router); **không phân mảnh tại router** (nếu gói quá lớn, router drop và gửi ICMPv6 *Packet Too Big* về nguồn).
- **Chuyển đổi IPv4 $\to$ IPv6 bằng Tunneling:** Bọc toàn bộ gói IPv6 làm **payload bên trong gói IPv4** (`Protocol = 41`) để đi qua vùng mạng chỉ hỗ trợ IPv4, tới đầu kia bóc ra thành IPv6 lại.

## 6. Generalized Forwarding, SDN & Middleboxes
- **Match-plus-Action (OpenFlow 1.0):** Thay vì chỉ match IP đích, Flow Table có thể match đồng thời header L2/L3/L4 (MAC, VLAN, IP, Port) $\to$ thực hiện Action (`forward`, `drop`, `modify-field`, gửi lên controller) $\implies$ thống nhất chức năng Router, Switch, Firewall, NAT.
- **Middleboxes (RFC 3234):** Thiết bị trung gian thực hiện chức năng ngoài định tuyến IP chuẩn (NAT, Firewall, Load Balancer, IDS, Proxy) $\to$ xu hướng ảo hóa thành **NFV** trên phần cứng phổ thông (Whitebox).
