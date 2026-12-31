# ⚡ Cheat Sheet: Chương 1 – Mạng máy tính & Internet (Kurose & Ross)

up:: [[Mạng máy tính MOC]]

## 1. Thành phần mạng (Nuts & Bolts)
- **End systems (Hosts):** Thiết bị chạy ứng dụng (laptop, server, IoT).
- **Packet switches:** Router (tầng mạng), Link-layer switch (tầng liên kết). Chuyển tiếp gói tin.
- **Communication links:** Cáp quang, cáp đồng, sóng vô tuyến. Tốc độ truyền (băng thông) $R$ (bps).
- **ISP:** Nhà cung cấp dịch vụ mạng (Tier 1, regional, access); nối nhau qua IXP và peering links.

## 2. Chuyển mạch gói vs Chuyển mạch kênh
- **Packet switching:** Chia dữ liệu thành packets; dùng **Statistical Multiplexing** (chia sẻ băng thông theo nhu cầu) $\to$ tận dụng tài nguyên tốt, phục vụ được nhiều user hơn, nhưng dễ tắc nghẽn và mất gói.
  - **Store-and-Forward:** Router phải nhận **trọn vẹn** gói tin ($L$ bit) trước khi bắt đầu phát lên link kế tiếp.
  - Truyền **1 gói** qua $N$ chặng cùng tốc độ $R$ (bỏ qua $d_{\text{prop}}, d_{\text{queue}}$): $T = N \cdot \dfrac{L}{R}$.
  - Truyền **$P$ gói nối tiếp (pipelined)** qua $N$ chặng cùng tốc độ $R$: $T = (N + P - 1) \cdot \dfrac{L}{R}$.
- **Circuit switching:** Dự trữ tài nguyên cố định (**dedicated circuit**) suốt phiên $\to$ đảm bảo băng thông/độ trễ nhưng lãng phí khi im lặng. Chia kênh bằng **FDM** (chia băng tần) hoặc **TDM** (chia khe thời gian tuần hoàn).

## 3. Bốn nguồn Delay
$$d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$$
- **Processing ($d_{\text{proc}}$):** Kiểm tra lỗi bit, tra bảng tìm output link ($< \mu\text{s}$).
- **Queueing ($d_{\text{queue}}$):** Chờ trong buffer router. Biến thiên mạnh theo mức tắc nghẽn.
- **Transmission ($d_{\text{trans}}$):** $\dfrac{L}{R}$ ($L$: kích thước gói tính bằng **bit**, $R$: tốc độ link tính bằng **bps**).
- **Propagation ($d_{\text{prop}}$):** $\dfrac{d}{s}$ ($d$: chiều dài vật lý của link, $s \approx 2 \times 10^8\text{ m/s}$ trên cáp quang/đồng).

## 4. Traffic Intensity & Packet Loss

![[viz_mmt_queueing_delay.png]]
*Minh họa độ trễ hàng đợi theo cường độ lưu lượng $I = La/R$.*

- **Traffic Intensity:** $I = \dfrac{La}{R}$ ($a$: tốc độ gói đến trung bình, gói/giây).
  - $I \to 0$: $d_{\text{queue}}$ rất nhỏ.
  - $I \to 1$: $d_{\text{queue}}$ tăng vọt tiệm cận $\infty$.
  - $I > 1$: Tốc độ đến vượt quá khả năng phục vụ $\implies$ hàng đợi bùng nổ, tràn buffer.
- **Packet Loss:** Buffer router hữu hạn $\to$ gói đến khi buffer đầy sẽ bị **drop**.

## 5. Throughput
- **End-to-end throughput:** $\min(R_1, R_2, \dots, R_N)$ — bị giới hạn bởi **bottleneck link** (link chậm nhất trên đường đi).
- Nếu $M$ kết nối cùng chia sẻ đều 1 core link tốc độ $R$: throughput mỗi kết nối $= \min(R_s, R_c, R/M)$.

## 6. Mô hình 5 tầng (Internet Protocol Stack) & Encapsulation
| Tầng | Tên đơn vị dữ liệu (PDU) | Giao thức tiêu biểu | Chức năng chính |
| :--- | :--- | :--- | :--- |
| **5. Application** | **Message** | HTTP, SMTP, IMAP, DNS | Hỗ trợ ứng dụng mạng (`[[C2. Application layer/2.1 Principles of Network Applications|Chương 2]]`) |
| **4. Transport** | **Segment** | TCP, UDP | Truyền dữ liệu giữa các tiến trình (`[[C3. Transport Layer/3.1 Giới thiệu về Transport Layer|Chương 3]]`) |
| **3. Network** | **Datagram** | IP, OSPF, BGP, ICMP | Định tuyến gói từ host nguồn $\to$ host đích (`[[C4. Network Layer - Data Plane/4.1 Overview of Network Layer|Chương 4]]`) |
| **2. Link** | **Frame** | Ethernet, WiFi (802.11), PPP | Truyền dữ liệu giữa các nút láng giềng cùng chặng |
| **1. Physical** | **Bits** | Cáp quang, đồng, sóng vô tuyến | Truyền từng bit trên môi trường vật lý |

- **Encapsulation (Đóng gói):** Đi từ trên xuống, mỗi tầng gắn thêm **Header** riêng vào PDU tầng trên; bên nhận bóc tách ngược lại (Decapsulation).

## 7. An ninh mạng cơ bản (Mục 1.6)
- **DoS / DDoS:** Làm quá tải tài nguyên (băng thông, CPU, bảng kết nối) bằng lưu lượng giả từ 1 nguồn hoặc mạng botnet.
- **Packet Sniffing:** Nghe lén gói tin đi qua môi trường chia sẻ (WiFi, Ethernet broadcast) bằng card mạng ở chế độ *promiscuous*.
- **IP Spoofing:** Giả mạo địa chỉ IP nguồn trong gói tin gửi đi.
