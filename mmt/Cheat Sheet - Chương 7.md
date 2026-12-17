# ⚡ Cheat Sheet: Chương 7 – Mạng Không dây & Di động

up:: [[Mạng máy tính MOC]]

## 1. Đặc tính liên kết không dây & CDMA
- **Path loss** (suy hao), **Multipath** (trải xung, coherence time $T_c$), **SNR vs BER** (Rate adaptation hạ tốc độ điều chế khi SNR giảm).
- **Hidden Terminal:** $A$ và $C$ cùng nghe $B$ nhưng **không nghe thấy nhau** $\to$ đụng độ tại $B$.
- **CDMA:** Tất cả dùng chung tần số; bên gửi $Z_{i,m} = d_i c_{i,m}$; bên thu tách tín hiệu người $i$ bằng $d_i = \frac{1}{M}\sum_{m=1}^M Z_m^* c_{i,m}$ (nhờ các mã trực giao nhau).

## 2. WiFi (IEEE 802.11) & Bluetooth
- **Kiến trúc:** Host $\leftrightarrow$ **AP (Access Point)** tạo thành **BSS** (nhận biết qua **Beacon frame** chứa SSID + MAC).
- **CSMA/CA (không dùng CD vì không nghe nổi đụng độ trên sóng & hidden terminal):**
  - Kênh rảnh suốt **`DIFS`** $\to$ phát cả frame (nếu bận thì **backoff** đếm ngược chỉ lúc kênh rảnh).
  - Bên nhận kiểm tra OK $\to$ chờ **`SIFS`** ($< \text{DIFS}$) rồi gửi **`ACK`**.
  - Tránh Hidden Terminal: Bắt tay **`RTS -> CTS`** để các trạm khác đặt bộ hẹn giờ hoãn truyền.
- **4 trường MAC trong khung 802.11 (Chế độ AP):** `Addr 1` = bên nhận chặng vô tuyến; `Addr 2` = bên gửi chặng vô tuyến; `Addr 3` = MAC cổng Router đầu ra nối AP; `Addr 4` = chỉ dùng trong Ad-hoc.
- **Bluetooth:** $<10\text{ m}$, piconet dùng **Polling** + nhảy tần **FHSS** 79 kênh (`625 µs`).

## 3. Mạng Di động 4G LTE & 5G
- **4G LTE:**
  - *RAN:* `UE` $\leftrightarrow$ `eNode-B` (dùng **OFDMA** chia theo khối tài nguyên PRB).
  - *Control Plane:* **MME** (xác thực/điều phối di động) + **HSS** (CSDL nhà mạng gốc).
  - *Data Plane:* **S-GW** $\leftrightarrow$ **P-GW** (cửa ngõ ra Internet) nối bằng **GTP Tunnel** trên UDP/IP.
- **5G:** 3 trụ cột **eMBB** (`10x` bitrate), **URLLC** (độ trễ siêu thấp), **mMTC** (mật độ IoT lớn); tần số **FR1** & **FR2 (mmWave)** phạm vi pico-cell + Massive MIMO + kiến trúc lõi SDN/Cloud.

## 4. Quản lý Di động & Ảnh hưởng Tầng trên
- **Indirect Routing:** Gói qua Home Gateway rồi tunnel sang Visited Network $\to$ **trong suốt** giữ sống TCP, nhưng dính **Triangle Routing**.
- **Direct Routing:** Correspondent hỏi **Care-of-Address (CoA)** từ Home rồi gửi thẳng Visited Network $\to$ hết tam giác nhưng không trong suốt.
- **Handover 4G:** Target BS báo MME đổi đầu mút đường hầm GTP ở S-GW (`Path Switch`).
- **Tác động lên TCP:** TCP ngộ nhận mất gói do lỗi bit không dây / handover là **tắc nghẽn** $\implies$ hạ `cwnd` sai lầm làm sụt thông lượng! (Cải thiện bằng **BBR**, **QUIC Connection ID**).
