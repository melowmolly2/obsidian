# ⚡ Cheat Sheet: Chương 2 – Tầng ứng dụng (Application Layer)

up:: [[Mạng máy tính MOC]]

## 1. Kiến trúc ứng dụng & Phân phối File
- **Client-Server:** Server luôn bật, IP cố định; Client chủ động khởi tạo kết nối, các client không giao tiếp trực tiếp với nhau.
- **P2P (Peer-to-Peer):** Không cần server trung tâm luôn bật; các peer tự trao đổi trực tiếp (BitTorrent) $\to$ **tự mở rộng (self-scalability)** vì mỗi peer mới vừa tiêu thụ vừa đóng góp băng thông upload.
- **Thời gian phân phối file kích thước $F$ tới $N$ peer** (tốc độ upload server $u_s$, upload peer $u_i$, download nhỏ nhất $d_{\min}$):
  - **Client-Server:** $D_{\text{CS}} \ge \max\!\left(\dfrac{NF}{u_s},\; \dfrac{F}{d_{\min}}\right)$ (tăng tuyến tính theo $N$).
  - **P2P:** $D_{\text{P2P}} \ge \max\!\left(\dfrac{F}{u_s},\; \dfrac{F}{d_{\min}},\; \dfrac{NF}{u_s + \sum_{i=1}^{N} u_i}\right)$ (chặn trên tốt hơn nhiều khi $N$ lớn).

## 2. Giao thức tầng ứng dụng & Cổng chuẩn (Well-known Ports)
| Giao thức | Tầng giao vận | Cổng chuẩn | Mục đích |
| :--- | :--- | :--- | :--- |
| **HTTP / HTTPS** | TCP | `80` / `443` | Web (phiên bản HTTP/3 dùng **QUIC trên UDP**) |
| **DNS** | UDP (chính) / TCP | `53` | Phân giải tên miền $\leftrightarrow$ IP |
| **SMTP** | TCP | `25` | Đẩy (push) email client $\to$ server & server $\to$ server |
| **IMAP / POP3** | TCP | `143` / `110` | Kéo (pull) email từ mail server về client |

## 3. HTTP (HyperText Transfer Protocol) & Web Caching
- **Stateless:** Server không lưu trạng thái các request trước $\to$ dùng **Cookies** (`Set-Cookie` / `Cookie` header + DB phía server) để duy trì phiên.
- **Thời gian tải trang Web gồm 1 file HTML gốc + $N$ object nhúng** (bỏ qua thời gian truyền file nhỏ, 1 kết nối TCP tốn $1\text{ RTT}$ handshake + $1\text{ RTT}$ request/reply):
  - **Non-persistent HTTP (tuần tự):** Mỗi object mở 1 TCP riêng $\implies \mathbf{2\text{RTT} + 2N\cdot\text{RTT}}$ (nếu mở song song $M$ kết nối thì chia nhóm theo $\lceil N/M \rceil$).
  - **Persistent HTTP (không pipelining):** 1 TCP dùng chung $\implies \mathbf{2\text{RTT} + N\cdot\text{RTT}}$.
  - **Persistent HTTP (có pipelining):** Gửi loạt request cùng lúc $\implies \approx \mathbf{3\text{RTT}}$.
- **Conditional GET:** Client gửi kèm `If-Modified-Since`; nếu đối tượng chưa đổi, server trả `304 Not Modified` (không gửi lại body).
- **Web Caching (Proxy Server):** Giảm thời gian phản hồi và giảm tải **access link** ra Internet.
  - Nếu tỷ lệ trúng cache (hit rate) là $p$: $\text{Tổng delay trung bình} = p \cdot d_{\text{LAN}} + (1 - p) \cdot (d_{\text{access}} + d_{\text{Internet}})$ (và cường độ lưu lượng trên access link giảm chỉ còn $(1 - p) \cdot I$).

## 4. DNS (Domain Name System)
- **Cấu trúc phân cấp:** **Root DNS** $\to$ **TLD servers** (`.com`, `.edu`, `.vn`) $\to$ **Authoritative DNS servers** (của tổ chức). Ngoài ra có **Local DNS server** (ISP) đóng vai trò proxy và cache kết quả theo **TTL**.
- **2 kiểu truy vấn (rất hay hỏi):**
  - **Iterative query (Lặp):** Local DNS tự lần lượt hỏi Root $\to$ TLD $\to$ Authoritative (mỗi cấp trả về địa chỉ cấp kế tiếp). *Thực tế dùng từ Local DNS ra ngoài.*
  - **Recursive query (Đệ quy):** Máy bị hỏi phải chịu trách nhiệm đi hỏi tiếp đến khi có kết quả cuối cùng trả về (gây tải nặng cho Root nếu dùng toàn tuyến). *Thực tế dùng giữa Host $\to$ Local DNS.*
- **Bản ghi DNS (Resource Records):** `(Name, Value, Type, TTL)`
  - `A`: hostname $\to$ IPv4 | `AAAA`: hostname $\to$ IPv6.
  - `NS`: domain $\to$ hostname của Authoritative DNS server cho domain đó (đi kèm bản ghi `A` để lấy IP).
  - `CNAME`: tên bí danh (alias) $\to$ tên chính tắc (canonical name).
  - `MX`: tên miền $\to$ tên mail server tương ứng.

## 5. Email (SMTP, IMAP, POP3)
- **SMTP:** Giao thức **push** (TCP port 25, persistent), truyền văn bản ASCII 7-bit (`HELO`, `MAIL FROM`, `RCPT TO`, `DATA`, `.`, `QUIT`).
- **IMAP vs POP3:** Giao thức **pull** để đọc mail. **IMAP** giữ mail trên server và đồng bộ thư mục/trạng thái giữa nhiều thiết bị; **POP3** thường tải về máy rồi xóa khỏi server (không đồng bộ trạng thái).

## 6. Video Streaming, CDN & Socket Programming
- **DASH:** Video chia thành nhiều chunks ở nhiều mức bitrate + file **manifest**; client tự đo băng thông và chọn chất lượng chunk phù hợp.
- **CDN:** Đặt máy chủ lưu bản sao gần user theo 2 triết lý: **Enter Deep** (đặt sâu trong hàng nghìn access ISP — Akamai) vs **Bring Home** (đặt cụm lớn tại các IXP — Limelight).
- **Socket Programming:**
  - **UDP Socket:** Không bắt tay; mỗi datagram phải gắn tường minh `(dest IP, dest port)` khi gửi (`sendto` / `recvfrom`).
  - **TCP Socket:** Server mở `welcomeSocket` lắng nghe; khi client gọi `connect()` (3-way handshake), server tạo **`connectionSocket` riêng** cho từng client (`accept()`), truyền dữ liệu dạng luồng byte tin cậy.
