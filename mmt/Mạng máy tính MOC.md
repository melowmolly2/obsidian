---
tags:
  - mmt/moc
---

# 🌐 Mạng máy tính – Map of Content

Giáo trình: *Computer Networking: A Top-Down Approach* – Kurose & Ross, 8th ed.
Môn: COMPSCI 453

---

## Chương 1 – Computer Networks & the Internet

| # | Note | Nội dung chính |
|---|---|---|
| 1.1 | [[C1. Computer networks and the internet/1.1 Internet là gì, giao thức là gì]] | Internet: nuts & bolts / services; giao thức; RFC, IETF |
| 1.2 | [[C1. Computer networks and the internet/1.2 The Network Edge]] | Host, access networks (DSL, HFC, FTTH), physical media |
| 1.3 | [[C1. Computer networks and the internet/1.3 The Network Core]] | Packet switching, circuit switching, routing vs forwarding |
| 1.4 | [[C1. Computer networks and the internet/1.4 Performance]] | Delay ($d_\text{proc}, d_\text{queue}, d_\text{trans}, d_\text{prop}$), loss, throughput |
| 1.5 | [[C1. Computer networks and the internet/1.5 Protocol layers and Their Service Models]] | Internet stack 5 tầng, encapsulation |
| 1.6 | [[C1. Computer networks and the internet/1.6 Network Security (skip)]] | Sniffing, IP spoofing, DoS/DDoS |
| 1.7 | [[C1. Computer networks and the internet/1.7 Lịch sử Internet (skip)]] | ARPAnet → TCP/IP → Web → hiện đại |
| 1.8 | [[C1. Computer networks and the internet/1.8 Bổ sung (skip)]] | Digital divide, quản trị Internet |

---

## Chương 2 – Application Layer

| # | Note | Nội dung chính |
|---|---|---|
| 2.1 | [[C2. Application layer/2.1 Principles of Network Applications]] | Client-server, P2P, socket, transport services |
| 2.2 | [[C2. Application layer/2.2 The Web and HTTP]] | HTTP, persistent/non-persistent, cookies, HTTP/2, Web cache |
| 2.3 | [[C2. Application layer/2.3 Email]] | SMTP, IMAP, user agent, mail server |
| 2.4 | [[C2. Application layer/2.4 DNS]] | Phân cấp DNS, iterative/recursive query, caching, RR |
| 2.5 | [[C2. Application layer/2.5 Video Streaming + CDNS (skip)]] | DASH, CDN (enter deep / bring home) |
| 2.6 | [[C2. Application layer/2.6 Socket Programming (skip)]] | UDP socket, TCP socket, Python code |
| 2.7 | [[C2. Application layer/2.7 Bổ sung (skip)]] | Third-party cookie, web tracking, GDPR |

---

## Chương 3 – Transport Layer

| # | Note | Nội dung chính |
|---|---|---|
| 3.1 | [[C3. Transport Layer/3.1 Giới thiệu về Transport Layer]] | Dịch vụ tầng giao vận, multiplexing vs demultiplexing, so sánh TCP vs UDP |
| 3.2 | [[C3. Transport Layer/3.2 Multiplexing, Demultiplexing]] | Connectionless (UDP) vs connection-oriented (TCP 4-tuple) demux |
| 3.3 | [[C3. Transport Layer/3.3 UDP]] | UDP segment, checksum 16-bit, best-effort service |
| 3.4 | [[C3. Transport Layer/3.4 RDT]] | Nguyên lý truyền tin cậy: rdt1.0 đến rdt3.0, Go-Back-N, Selective Repeat |
| 3.5 | [[C3. Transport Layer/3.5 TCP]] | TCP segment, Seq/ACK number, RTT/Timeout, Flow control (rwnd) |
| 3.6 | [[C3. Transport Layer/3.6 Congestion Control]] | Nguyên nhân và chi phí tắc nghẽn, kiểm soát tắc nghẽn đầu cuối vs mạng hỗ trợ |
| 3.7 | [[C3. Transport Layer/3.7 TCP Congestion Control]] | AIMD, Slow Start, ssthresh, TCP Tahoe/Reno, CUBIC, BBR |
| 3.8 | [[C3. Transport Layer/3.8 Sự tiến hóa của tầng giao vận (skip)]] | Thách thức của TCP hiện đại, giao thức QUIC (HTTP/3) over UDP |

---

## Chương 4 – Network Layer: Data Plane

| # | Note | Nội dung chính |
|---|---|---|
| 4.1 | [[C4. Network Layer - Data Plane/4.1 Overview of Network Layer]] | Data plane vs Control plane, Forwarding vs Routing, Best-effort service model |
| 4.2 | [[C4. Network Layer - Data Plane/4.2 What's Inside a Router]] | Cổng vào, Longest prefix match, TCAM, Switching fabric, HOL blocking, Buffering, Lập lịch (FIFO, Priority, RR, WFQ), Net neutrality |
| 4.3 | [[C4. Network Layer - Data Plane/4.3 The Internet Protocol (IPv4, DHCP, NAT, IPv6)]] | IPv4 datagram, Phân mảnh (MTU), Địa chỉ IP, Subnets, CIDR, DHCP 4 bước, NAT, IPv6, Tunneling |
| 4.4 | [[C4. Network Layer - Data Plane/4.4 Generalized Forwarding and SDN (skip)]] | Match-plus-action, Bảng luồng (Flow table), OpenFlow 1.0, Thống nhất Router/Switch/Firewall/NAT, P4 |
| 4.5 | [[C4. Network Layer - Data Plane/4.5 Middleboxes (skip)]] | Định nghĩa Middlebox (RFC 3234), NFV & Whitebox, IP Hourglass, Nguyên lý End-to-End, Trí thông minh mạng |

---

## Chương 5 – Network Layer: Control Plane

| # | Note | Nội dung chính |
|---|---|---|
| 5.1 | [[C5. Network Layer - Control Plane/5.1 Introduction to Control Plane]] | Per-router control vs Logically centralized SDN control plane |
| 5.2 | [[C5. Network Layer - Control Plane/5.2 Routing Algorithms (Link-State & Distance-Vector)]] | Graph $G=(N,E)$, Dijkstra ($O(n^2)$ & route oscillation), Bellman-Ford, DV, Count-to-Infinity & Poisoned Reverse |
| 5.3 | [[C5. Network Layer - Control Plane/5.3 Intra-AS Routing in the Internet (OSPF)]] | Autonomous Systems (AS), OSPF LSA flooding/Dijkstra trên IP 89, Hierarchical OSPF (Area 0, ABR, ASBR) |
| 5.4 | [[C5. Network Layer - Control Plane/5.4 Routing Among the ISPs (BGP)]] | eBGP vs iBGP (TCP 179), `AS-PATH` & `NEXT-HOP`, Hot-Potato Routing, BGP route selection & Policy |
| 5.5 | [[C5. Network Layer - Control Plane/5.5 The SDN Control Plane (skip)]] | 3 tầng SDN, Communication / State DB / App Interface, OpenFlow (`modify-state`, `packet-in/out`), ODL, ONOS |
| 5.6 | [[C5. Network Layer - Control Plane/5.6 ICMP (Internet Control Message Protocol) (skip)]] | ICMP `Type/Code` (`0/0`, `8/0`, `11/0`, `3/3`), `ping` & `traceroute` (`TTL=1,2,3...`) |
| 5.7 | [[C5. Network Layer - Control Plane/5.7 Network Management (SNMP, NETCONF, YANG) (skip)]] | Managing server, Managed device, SNMP/MIB (UDP 161/162, Trap), NETCONF/YANG (XML/TLS, Atomic commit) |

---

## Chương 6 – The Link Layer and LANs

| # | Note | Nội dung chính |
|---|---|---|
| 6.1 | [[C6. The Link Layer and LANs/6.1 Introduction to the Link Layer]] | Nodes, links, frame, 5 dịch vụ Link Layer, triển khai phần cứng trên NIC |
| 6.2 | [[C6. The Link Layer and LANs/6.2 Error-Detection and Error-Correction Techniques]] | EDC, Parity 1D/2D (sửa lỗi 1 bit), Internet Checksum, **CRC** (chia XOR modulo-2 với generator $G$) |
| 6.3 | [[C6. The Link Layer and LANs/6.3 Multiple Access Links and Protocols]] | TDMA/FDMA, Slotted ALOHA ($1/e$), Pure ALOHA ($1/2e$), CSMA/CD & Binary Exponential Backoff, Taking Turns, DOCSIS |
| 6.4 | [[C6. The Link Layer and LANs/6.4 Switched Local Area Networks (ARP, Ethernet, Switches, VLANs)]] | MAC 48-bit, ARP broadcast/unicast & qua Router, Ethernet frame, Switch Self-learning, Switch vs Router, VLAN 802.1Q |
| 6.5 | [[C6. The Link Layer and LANs/6.5 Link Virtualization (MPLS) (skip)]] | Layer 2.5 MPLS header (Label 20-bit), LSR, Traffic Engineering & Fast Reroute |
| 6.6 | [[C6. The Link Layer and LANs/6.6 Data Center Networking (skip)]] | Top-of-Rack (TOR), Tier-2/Tier-1, Load Balancer, Multipath (Fat-tree), RoCE & ECN/DCTCP |
| 6.7 | [[C6. The Link Layer and LANs/6.7 Retrospective - A Day in the Life of a Web Page Request]] | Tổng hợp từ đầu tới cuối: DHCP $\to$ ARP $\to$ DNS $\to$ TCP 3-way handshake $\to$ HTTP GET/Reply |

---

## Chương 7 – Wireless and Mobile Networks

| # | Note | Nội dung chính |
|---|---|---|
| 7.1 | [[C7. Wireless and Mobile Networks/7.1 Introduction, Wireless Links and Network Characteristics]] | Wireless vs Mobility, Path loss, Multipath, SNR/BER, Hidden Terminal, **CDMA** mã trực giao |
| 7.2 | [[C7. Wireless and Mobile Networks/7.2 WiFi - 802.11 Wireless LANs]] | BSS, AP, Passive/Active scanning, **CSMA/CA (DIFS, SIFS, ACK)**, `RTS/CTS`, 4 MAC addr, Bluetooth |
| 7.3 | [[C7. Wireless and Mobile Networks/7.3 Cellular Networks - 4G and 5G]] | 4G LTE (UE, eNode-B, MME, HSS, S-GW, P-GW, OFDMA, GTP), 5G (eMBB, URLLC, mMTC, mmWave, SDN) |
| 7.4 | [[C7. Wireless and Mobile Networks/7.4 Mobility Management - Principles]] | Home/Visited Network, Registration, **Indirect Routing (Triangle)** vs **Direct Routing (CoA)** |
| 7.5 | [[C7. Wireless and Mobile Networks/7.5 Mobility Management in Practice - 4G, 5G and Mobile IP]] | Roaming & GTP tunnels trong 4G, quy trình Handover (`Path Switch`), Mobile IP (Home/Foreign Agent) |
| 7.6 | [[C7. Wireless and Mobile Networks/7.6 Wireless and Mobility Impact on Higher-Layer Protocols]] | Ngộ nhận mất gói của TCP làm giảm `cwnd`, ảnh hưởng độ trễ & giải pháp BBR / QUIC Connection ID |

---

## Chương 8 – Security in Computer Networks

| # | Note | Nội dung chính |
|---|---|---|
| 8.1 | [[C8. Security in Computer Networks/8.1 What is Network Security]] | 4 thuộc tính (Confidentiality, Authentication, Integrity, Availability) & mô hình Alice–Bob–Trudy |
| 8.2 | [[C8. Security in Computer Networks/8.2 Principles of Cryptography]] | Ciphertext/Known/Chosen-plaintext attacks, DES/3DES/AES (CBC), **RSA** & Session Key $K_S$ |
| 8.3 | [[C8. Security in Computer Networks/8.3 Message Integrity and End-Point Authentication]] | Xác thực `ap1.0–ap5.0` (**Nonce**), Hash (MD5, SHA-1/256), MAC, Chữ ký số & Chứng thư số **CA** |
| 8.4 | [[C8. Security in Computer Networks/8.4 Securing E-mail]] | Bảo mật E-mail (**PGP**): kết hợp 3 khóa ($K_A^-$, $K_S$, $K_B^+$) cho cả Bí mật, Toàn vẹn & Xác thực |
| 8.5 | [[C8. Security in Computer Networks/8.5 Securing TCP Connections - TLS]] | Mô hình `t-tls` (4 khóa, Record, Seq#, Type chống Truncation) & **TLS 1.3** (`1-RTT`/`0-RTT`, DH, AEAD) |
| 8.6 | [[C8. Security in Computer Networks/8.6 Network Layer Security - IPsec and VPNs]] | AH vs ESP, Transport vs Tunnel mode (VPN), `SPI`/Seq#, SA, SPD/SAD & IKE (PSK/PKI) |
| 8.7 | [[C8. Security in Computer Networks/8.7 Securing Wireless and Mobile Networks (802.11i, 4G, 5G)]] | WiFi WPA3/802.11i (Nonce + EAPoL + RADIUS), 4G MME/HSS & nâng cấp 5G mã hóa IMSI |
| 8.8 | [[C8. Security in Computer Networks/8.8 Operational Security - Firewalls and IDS]] | Stateless vs Stateful ACL, Application Gateway Proxy, IDS (Deep Packet Inspection & DMZ) |

---

## ⚡ Cheat Sheets Ôn nhanh theo Chương

| Chương | Ghi chú tổng hợp |
|---|---|
| Chương 1 | [[Cheat Sheet - Chương 1]] |
| Chương 2 | [[Cheat Sheet - Chương 2]] |
| Chương 3 | [[Cheat Sheet - Chương 3]] |
| Chương 4 | [[Cheat Sheet - Chương 4]] |
| Chương 5 | [[Cheat Sheet - Chương 5]] |
| Chương 6 | [[Cheat Sheet - Chương 6]] |
| Chương 7 | [[Cheat Sheet - Chương 7]] |
| Chương 8 | [[Cheat Sheet - Chương 8]] |

---

## Câu hỏi ôn tập

[[mmt/Câu hỏi ôn tập|Câu hỏi ôn tập]]
[[Bộ câu hỏi ôn tập 3 chương]]

### Bộ câu hỏi theo chương (có đáp án ẩn)

| Chương | Link |
|---|---|
| Index | [[Câu hỏi ôn tập/Index]] |
| Chương 1 | [[Câu hỏi ôn tập/C1 – Câu hỏi ôn tập]] |
| Chương 2 | [[Câu hỏi ôn tập/C2 – Câu hỏi ôn tập]] |
| Chương 3 | [[Câu hỏi ôn tập/C3 – Câu hỏi ôn tập]] |
| Chương 4 | [[Câu hỏi ôn tập/C4 – Câu hỏi ôn tập]] |
| Chương 5 | [[Câu hỏi ôn tập/C5 – Câu hỏi ôn tập]] |
| Chương 6 | [[Câu hỏi ôn tập/C6 – Câu hỏi ôn tập]] |
| Chương 7 | [[Câu hỏi ôn tập/C7 – Câu hỏi ôn tập]] |
| Chương 8 | [[Câu hỏi ôn tập/C8 – Câu hỏi ôn tập]] |
