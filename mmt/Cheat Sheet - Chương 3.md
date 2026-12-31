# ⚡ Cheat Sheet: Chương 3 – Tầng giao vận (Transport Layer)

up:: [[Mạng máy tính MOC]]

## 1. Multiplexing & Demultiplexing
- **Multiplexing (Sender):** Gom dữ liệu từ nhiều socket, gắn header tầng giao vận (port nguồn/đích).
- **Demultiplexing (Receiver):** Dựa vào header để chuyển segment về đúng socket:
  - **UDP (Connectionless):** Xác định bằng **2-tuple** `(dest IP, dest port)` $\implies$ các gói từ nguồn khác nhau cùng gửi tới 1 `(dest IP, dest port)` đi vào **cùng 1 socket**.
  - **TCP (Connection-oriented):** Xác định bằng **4-tuple** `(src IP, src port, dest IP, dest port)` $\implies$ mỗi kết nối client có 1 socket riêng trên server.

## 2. UDP (User Datagram Protocol) & Checksum 16-bit
- **Đặc điểm:** Connectionless, unreliable, best-effort, header nhỏ cố định **8 bytes** (`src port`, `dest port`, `length`, `checksum`), không handshake, không congestion control. Dùng cho DNS, streaming, gaming, QUIC.
- **Cách tính Internet Checksum 16-bit:**
  1. Cộng các từ 16-bit lại với nhau; nếu có bit nhớ (carry) tràn khỏi bit 16 thì **cộng vòng xuống bit thấp nhất (wrap-around)**.
  2. Lấy **bù 1 (đảo toàn bộ bit `0` $\leftrightarrow$ `1`)** của tổng để ra trường `Checksum`.
  3. Bên nhận cộng tất cả các từ 16-bit **kể cả Checksum**: nếu ra `1111111111111111` (toàn bit `1`) $\implies$ không phát hiện lỗi; có bất kỳ bit `0` nào $\implies$ chắc chắn lỗi.

## 3. Reliable Data Transfer (RDT) & Pipelining
- **Tiến hóa RDT:** `rdt1.0` (kênh hoàn hảo) $\to$ `rdt2.0` (ACK/NAK chống lỗi bit) $\to$ `rdt2.1` (thêm số thứ tự `0, 1` chống lỗi ACK/NAK) $\to$ `rdt2.2` (bỏ NAK, dùng ACK trùng) $\to$ **`rdt3.0`** (Stop-and-Wait: thêm **countdown timer** xử lý mất gói).
- **Hiệu suất sử dụng kênh truyền ($U_{\text{sender}}$):**
  - **Stop-and-Wait (`rdt3.0`):** $U_{\text{sender}} = \dfrac{L/R}{\text{RTT} + L/R}$ (rất thấp khi băng thông lớn / RTT dài).
  - **Pipelined (cửa sổ $N$ gói):** $U_{\text{sender}} = \min\!\left(1,\; \dfrac{N \cdot L/R}{\text{RTT} + L/R}\right)$.
- **So sánh Go-Back-N (GBN) vs Selective Repeat (SR) với số thứ tự $k$ bit:**

| Tiêu chí | Go-Back-N (GBN) | Selective Repeat (SR) |
| :--- | :--- | :--- |
| **Cửa sổ gửi / nhận** | Gửi: $N$ \| Nhận: **$1$** (không buffer gói đến sớm) | Gửi: $N$ \| Nhận: **$N$** (có buffer gói ngoài thứ tự) |
| **Kiểu ACK** | **Cumulative ACK** (`ACK(n)` xác nhận tới gói $n$) | **Individual ACK** (xác nhận riêng từng gói) |
| **Timer & Gửi lại** | 1 timer cho gói cũ nhất chưa ACK; timeout $\to$ **gửi lại cả cửa sổ** từ `base` | Timer riêng cho từng gói; timeout $\to$ **chỉ gửi lại gói bị mất** |
| **Điều kiện kích thước cửa sổ** | $\mathbf{N \le 2^k - 1}$ | $\mathbf{N \le 2^{k-1}}$ (không gian số thứ tự $\ge 2N$, tránh nhầm gói mới/cũ!) |

## 4. TCP (Transmission Control Protocol)
- **Đặc điểm:** Connection-oriented, reliable, **byte-stream**, full-duplex, point-to-point, có Flow Control & Congestion Control. Header tối thiểu **20 bytes**.
- **Quy tắc Seq & ACK (theo byte, không theo gói):**
  - **`Seq#`:** Số thứ tự của **byte đầu tiên** trong phần dữ liệu của segment.
  - **`ACK#`:** Số thứ tự của **byte kế tiếp** mà bên nhận mong đợi (Cumulative ACK). Ví dụ: nhận segment `Seq=100`, dài `40` byte $\implies$ trả `ACK=140`.
- **Thiết lập & Đóng kết nối:**
  - **3-way Handshake (Mở):** (1) `SYN=1, seq=x` $\to$ (2) `SYN=1, ACK=1, seq=y, ack=x+1` $\to$ (3) `ACK=1, ack=y+1` (có thể kèm dữ liệu).
  - **4-way Handshake (Đóng):** Client gửi `FIN` $\to$ Server trả `ACK` $\to$ Server gửi `FIN` $\to$ Client trả `ACK` và chờ `TIME_WAIT` ($2\text{MSL}$).
- **Flow Control:** Bên nhận thông báo vùng trống bộ đệm qua trường **`rwnd`** trong header $\implies$ bên gửi giữ $\text{LastByteSent} - \text{LastByteAcked} \le \text{rwnd}$.
- **Ước lượng RTT & Timeout ($\alpha = 0.125,\; \beta = 0.25$):**
  $$\text{EstimatedRTT} = (1 - \alpha)\,\text{EstimatedRTT} + \alpha\,\text{SampleRTT}$$
  $$\text{DevRTT} = (1 - \beta)\,\text{DevRTT} + \beta\,|\text{SampleRTT} - \text{EstimatedRTT}|$$
  $$\text{TimeoutInterval} = \text{EstimatedRTT} + 4 \times \text{DevRTT}$$

## 5. TCP Congestion Control

![[viz_mmt_tcp_congestion.png]]
*Cơ chế kiểm soát tắc nghẽn TCP (Slow Start, AIMD, Fast Recovery vs. Timeout).*

- **Ràng buộc tốc độ gửi:** $\text{LastByteSent} - \text{LastByteAcked} \le \min(\text{cwnd}, \text{rwnd})$, tốc độ $\approx \dfrac{\text{cwnd}}{\text{RTT}}$.
- **3 pha chính:**
  - **Slow Start (`cwnd < ssthresh`):** Bắt đầu `cwnd = 1 MSS`, mỗi ACK tăng `+1 MSS` $\implies$ tăng **gấp đôi ($\times 2$)** mỗi RTT.
  - **Congestion Avoidance (`cwnd >= ssthresh`):** Tăng tuyến tính **+1 MSS mỗi RTT** (AIMD).
  - **Fast Retransmit:** Nhận **3 duplicate ACKs** $\to$ gửi lại ngay segment bị mất trước khi hết timer.
- **Khác biệt TCP Tahoe vs TCP Reno (cực hay ra vẽ đồ thị `cwnd`):**
  - **Khi Timeout (cả Tahoe & Reno):** `ssthresh = cwnd / 2`, **`cwnd = 1 MSS`** $\to$ quay lại Slow Start.
  - **Khi gặp 3 duplicate ACKs:**
    - **TCP Tahoe:** `ssthresh = cwnd / 2`, **`cwnd = 1 MSS`** (giống Timeout).
    - **TCP Reno:** `ssthresh = cwnd / 2`, **`cwnd = ssthresh`** (hoặc `ssthresh + 3 MSS` trong Fast Recovery) $\to$ vào thẳng Congestion Avoidance.
- **Thông lượng trung bình TCP (AIMD steady-state):**
  - Theo cửa sổ cực đại $W$: $\text{Throughput} \approx \dfrac{0.75\,W}{\text{RTT}}$.
  - Theo tỷ lệ mất gói $L$: $\text{Throughput} \approx \dfrac{1.22\,\text{MSS}}{\text{RTT}\sqrt{L}}$.
- **Tiến hóa hiện đại:** **TCP CUBIC** (hàm bậc 3 theo thời gian từ lần mất gói gần nhất), **BBR** (đo băng thông & min-RTT thay vì chờ mất gói), **QUIC / HTTP/3** (chạy trên UDP, gộp handshake + TLS, đa luồng không bị HOL blocking).
