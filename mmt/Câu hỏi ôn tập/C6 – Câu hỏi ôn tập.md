---
tags:
  - mmt/ôn-tập
  - mmt/câu-hỏi
  - mmt/chương-6
---

# 📝 Chương 6 – The Link Layer and LANs

> Dựa trên giáo trình *Computer Networking: A Top-Down Approach* – Kurose & Ross, 8th ed.
> Nguồn ghi chú: [[mmt/C6. The Link Layer and LANs/6.1 Introduction to the Link Layer]] · [[mmt/C6. The Link Layer and LANs/6.2 Error-Detection and Error-Correction Techniques]] · [[mmt/C6. The Link Layer and LANs/6.3 Multiple Access Links and Protocols]] · [[mmt/C6. The Link Layer and LANs/6.4 Switched Local Area Networks (ARP, Ethernet, Switches, VLANs)]] · [[../C6. The Link Layer and LANs/6.5 Link Virtualization (MPLS) (skip)]] · [[../C6. The Link Layer and LANs/6.6 Data Center Networking (skip)]] · [[mmt/C6. The Link Layer and LANs/6.7 Retrospective - A Day in the Life of a Web Page Request]]

---

## 🔵 Phần A – Lý thuyết (Tự luận)

> [!question] C6-1. Khác biệt giữa địa chỉ IP và địa chỉ MAC; thay đổi khi đi qua Router
> So sánh bản chất của **địa chỉ MAC** và **địa chỉ IP**. Khi host $A$ gửi một datagram qua Router $R$ tới host $B$ ở một subnet khác, các trường **Src/Dest IP** và **Src/Dest MAC** thay đổi như thế nào qua từng chặng?

> [!success]- 📌 Đáp án & Giải thích
> - **Địa chỉ MAC (48-bit):** Địa chỉ phẳng gắn cố định vào card mạng (NIC), mang tính **di động (portable)**, dùng ở Tầng 2 để truyền frame giữa hai giao diện kết nối vật lý trong cùng LAN.
> - **Địa chỉ IP (32-bit/128-bit):** Địa chỉ phân cấp gắn với cấu trúc **subnet** nơi nút kết nối, dùng ở Tầng 3 để định tuyến từ nguồn tới đích cuối.
> - **Diễn biến qua Router $R$ ($A \to R \to B$):**
>   - **Chặng 1 ($A \to R$):** `Src IP = IP_A`, `Dest IP = IP_B`; **`Src MAC = MAC_A`**, **`Dest MAC = MAC_R_in`** (cổng vào của $R$, tìm qua ARP).
>   - **Chặng 2 ($R \to B$):** **`Src IP = IP_A`, `Dest IP = IP_B` (giữ nguyên!)**; **`Src MAC = MAC_R_out`**, **`Dest MAC = MAC_B`**.

---

> [!question] C6-2. Cơ chế tự học (Self-learning) của Switch & So sánh với Router
> Trình bày 3 bước xử lý của một **Ethernet Switch** khi nhận một frame có địa chỉ nguồn $S$ và đích $D$ trên cổng $I$. So sánh Switch và Router về **Collision Domain** và **Broadcast Domain**.

> [!success]- 📌 Đáp án & Giải thích
> - **3 bước xử lý tại Switch:**
>   1. Ghi nhận/cập nhật `(S, I, timestamp)` vào Switch Table.
>   2. Tra cứu địa chỉ đích $D$ trong bảng:
>      - Nếu không thấy $D$: **Flood** frame ra tất cả cổng trừ cổng $I$.
>      - Nếu thấy `(D, J)`: nếu $J = I$ thì **Drop (Filtering)**; nếu $J \ne I$ thì **Forward** riêng ra cổng $J$.
> - **Collision Domain vs Broadcast Domain:**
>   - Cả **Switch** và **Router** đều chia nhỏ và cô lập **Collision Domain** (mỗi cổng switch là 1 collision domain riêng).
>   - **Switch KHÔNG cô lập Broadcast Domain** (gói ARP/DHCP broadcast `FF:FF:FF:FF:FF:FF` sẽ tràn toàn bộ mạng LAN — trừ khi dùng VLAN); ngược lại **Router cô lập Broadcast Domain** (không forward gói broadcast tầng 2 giữa các subnet).

---

> [!question] C6-3. Tại sao cần VLAN và chuẩn IEEE 802.1Q hoạt động ra sao?
> Giải thích 2 nhược điểm của một mạng LAN phẳng lớn chỉ dùng Switch thường và cách **VLAN (802.1Q)** giải quyết khi một VLAN trải dài trên nhiều switch vật lý.

> [!success]- 📌 Đáp án & Giải thích
> - **Nhược điểm LAN phẳng:** (1) Lưu lượng broadcast (ARP, DHCP, unknown MAC) tràn qua toàn mạng gây tốn băng thông; (2) Hạn chế về bảo mật/cô lập phòng ban và khó quản trị khi người dùng di chuyển vị trí vật lý.
> - **IEEE 802.1Q Trunking:** Khi hai switch nối nhau qua **Trunk Port** để chở frame thuộc nhiều VLAN, switch gửi chèn thêm **4-byte VLAN Tag** (gồm 2-byte `TPID = 0x8100` và 2-byte `TCI` chứa **12-bit VLAN ID**) vào Ethernet header và tính lại CRC; switch nhận đọc VLAN ID để chỉ chuyển tới các cổng thuộc đúng VLAN đó rồi gỡ tag ra trước khi giao tới máy cuối.

---

> [!question] C6-4. Thứ tự các giao thức trong "Một ngày của Yêu cầu Trang Web"
> Một sinh viên vừa cắm dây Ethernet kết nối laptop vào mạng trường (chưa có IP, bảng ARP trống, chưa có DNS cache) và mở `www.google.com`. Liệt kê đúng **thứ tự các giao thức** được kích hoạt từ đầu đến khi nhận được nội dung HTML.

> [!success]- 📌 Đáp án & Giải thích
> 1. **DHCP** *(trên UDP `68->67`, broadcast Ethernet)*: xin IP của laptop, subnet mask, IP Default Gateway, IP Local DNS Server.
> 2. **ARP** *(broadcast trong LAN)*: phân giải IP của Default Gateway $\to$ lấy MAC của Gateway.
> 3. **DNS** *(trên UDP `53`)*: gửi qua Gateway lên DNS Server để phân giải `www.google.com` $\to$ lấy IP Web Server.
> 4. **TCP 3-way Handshake** (`SYN` $\to$ `SYNACK` $\to$ `ACK`): mở kết nối tới cổng `80`/`443` của Web Server *(+ TLS handshake nếu HTTPS)*.
> 5. **HTTP** (`GET` $\to$ `200 OK`): gửi yêu cầu và nhận mã trang web.

---

## 🟢 Phần B – Trắc nghiệm nhanh

> [!question] C6-5. Hiệu suất cực đại của **Slotted ALOHA** và **Pure ALOHA** lần lượt là bao nhiêu?
> A. `50%` và `25%`
> B. **`37%` ($1/e$) và `18%` ($1/(2e)$)**
> C. `75%` và `37%`
> D. `100%` và `50%`

> [!success]- 📌 Đáp án: **B**
> Với số lượng nút $N \to \infty$, Slotted ALOHA đạt tối đa $1/e \approx 0.368$ (`37%`), còn Pure ALOHA có vùng đụng độ rộng gấp đôi nên giảm một nửa còn $1/(2e) \approx 0.184$ (`18%`).

> [!question] C6-6. Trong thuật toán Ethernet CSMA/CD, sau lần đụng độ thứ `m = 3` (trên cùng một frame), card mạng chọn ngẫu nhiên $K$ từ tập nào để chờ $K \times 512$ bit times?
> A. `{0, 1, 2}`
> B. `{0, 1, 2, 3}`
> C. **`{0, 1, 2, 3, 4, 5, 6, 7}`**
> D. `{1, 2, 4, 8}`

> [!success]- 📌 Đáp án: **C**
> Theo công thức Binary Exponential Backoff, sau lần đụng độ thứ $m$, chọn $K \in \{0, 1, \dots, 2^m - 1\}$. Với $m = 3 \implies \{0, \dots, 7\}$.

> [!question] C6-7. Phát biểu nào ĐÚNG về gói tin **ARP Query** và **ARP Response**?
> A. Cả hai đều gửi Broadcast tới `FF-FF-FF-FF-FF-FF`
> B. Query gửi **Broadcast**, còn Response gửi **Unicast** thẳng tới MAC người hỏi
> C. Query gửi **Unicast**, còn Response gửi **Broadcast**
> D. ARP chạy trên giao vận TCP cổng 67

> [!success]- 📌 Đáp án: **B**
> Bên hỏi chưa biết MAC đích nên phải gửi ARP Query dưới dạng Broadcast; bên trả lời đã đọc được `Src MAC` của bên hỏi trong gói Query nên gửi ARP Response trực tiếp bằng Unicast.

> [!question] C6-8. Trong mô hình **MPLS**, nhãn MPLS dài bao nhiêu bit và MPLS header được đặt ở đâu?
> A. 16-bit, đặt sau TCP header
> B. **20-bit** (trong MPLS header 4 byte), đặt **giữa Link-layer header và IP header**
> C. 48-bit, thay thế luôn địa chỉ IP đích
> D. 12-bit, nằm trong trường VLAN ID của Ethernet

> [!success]- 📌 Đáp án: **B**
> MPLS thường gọi là giao thức "Layer 2.5" vì kẹp header 4 byte (chứa Label 20 bit, Exp 3 bit, S 1 bit, TTL 8 bit) giữa Link header và IP header.

---

## 🔴 Phần C – Bài tập Tính toán & Phân tích

### BT1. Tính chuỗi bit kiểm tra CRC

> [!question] Đề bài
> Cho chuỗi dữ liệu $D = 101110_2$ ($d = 6$ bit) và đa thức sinh $G = 1001_2$ ($r = 3$, tức $G$ dài $4$ bit).
> 1. Hãy tính $3$ bit dư $R$ bằng phép chia modulo-2 (XOR).
> 2. Chuỗi bit đầy đủ $\langle D, R \rangle$ được truyền đi là gì? Kiểm tra lại bằng cách chia $\langle D, R \rangle$ cho $G$.

> [!success]- 📌 Lời giải chi tiết
> 1. **Gắn $r = 3$ bit `0` vào sau $D$:** Ta được $D \cdot 2^3 = 101110000_2$.
>    Thực hiện chia modulo-2 cho $G = 1001$ (mỗi bước lấy `XOR` khi bit đầu là `1`):
>    - `1011` $\oplus$ `1001` = `0010` $\to$ hạ 2 bit tiếp theo (`10`) được `1010`
>    - `1010` $\oplus$ `1001` = `0011` $\to$ hạ 2 bit `00` được `1100`
>    - `1100` $\oplus$ `1001` = `0101` $\to$ hạ bit `0` cuối cùng được `1010`
>    - `1010` $\oplus$ `1001` = `0011` $\implies$ phần dư 3 bit là **$R = 011_2$**.
> 2. **Khung truyền đi:** $\langle D, R \rangle = \mathbf{101110011_2}$.
>    *(Kiểm tra lại: thực hiện chia `101110011` cho `1001` theo XOR sẽ cho dư `000` $\implies$ hợp lệ!)*.

---

### BT2. Tính hiệu suất Ethernet CSMA/CD

> [!question] Đề bài
> Một mạng Ethernet sử dụng CSMA/CD hoạt động ở tốc độ $R = 100\text{ Mbps}$. Khoảng cách lớn nhất giữa hai nút trong mạng LAN là $L = 500\text{ m}$ với tốc độ lan truyền tín hiệu $v = 2 \times 10^8\text{ m/s}$. Kích thước mỗi frame là $1500\text{ bytes}$.
> Hãy tính thời gian truyền frame $t_{\text{trans}}$, độ trễ lan truyền cực đại $t_{\text{prop}}$ và hiệu suất ước lượng $\eta = \dfrac{1}{1 + 5\,t_{\text{prop}}/t_{\text{trans}}}$.

> [!success]- 📌 Lời giải chi tiết
> - **Thời gian truyền 1 frame ($t_{\text{trans}}$):**
>   $$t_{\text{trans}} = \frac{1500 \times 8\text{ bits}}{100 \times 10^6\text{ bps}} = \frac{12000}{10^8} = 1{,}2 \times 10^{-4}\text{ s} = 120\ \mu\text{s}$$
> - **Độ trễ lan truyền cực đại ($t_{\text{prop}}$):**
>   $$t_{\text{prop}} = \frac{500\text{ m}}{2 \times 10^8\text{ m/s}} = 2{,}5 \times 10^{-6}\text{ s} = 2{,}5\ \mu\text{s}$$
> - **Hiệu suất CSMA/CD:**
>   $$\eta = \frac{1}{1 + 5 \cdot \frac{2{,}5}{120}} = \frac{1}{1 + 0{,}1042} \approx \mathbf{0{,}906\ (90{,}6\%)}$$

---

### BT3. Mô phỏng Switch Tự học (Self-learning)

> [!question] Đề bài
> Một Ethernet Switch có 4 cổng (`1, 2, 3, 4`) mới khởi động nên **Switch Table ban đầu rỗng**. Nối vào cổng `1` là máy $A$, cổng `2` là máy $B$, cổng `3` là máy $C$, cổng `4` là máy $D$. Xét chuỗi 4 sự kiện liên tiếp sau — với mỗi sự kiện, cho biết **bảng Switch cập nhật thêm gì** và **frame được đẩy ra những cổng nào**:
> 1. $A$ gửi frame tới $C$.
> 2. $C$ gửi frame trả lời tới $A$.
> 3. $D$ gửi frame tới $B$.
> 4. Một máy $A'$ nối chung Hub trên cổng `1` cùng với $A$ gửi frame tới $A$.

> [!success]- 📌 Lời giải chi tiết
> 1. **$A \to C$:** Switch học `(A, port 1)`. Chưa biết $C$ $\implies$ **Flood** ra các cổng `{2, 3, 4}`.
> 2. **$C \to A$:** Switch học `(C, port 3)`. Đã biết `(A, port 1)` $\implies$ **Forward** duy nhất ra cổng `{1}`.
> 3. **$D \to B$:** Switch học `(D, port 4)`. Chưa biết $B$ $\implies$ **Flood** ra các cổng `{1, 2, 3}`.
> 4. **$A' \to A$ (trên cổng `1`):** Switch học `(A', port 1)`. Tra $A$ thấy `(A, port 1)` nằm trên **chính cổng đến (`1`)** $\implies$ **DROP (Filtering)**, không đẩy ra bất kỳ cổng nào!

---
📚 *Giáo trình: Computer Networking: A Top-Down Approach, 8th ed. – Kurose & Ross*

---

## Điều hướng
up:: [[Mạng máy tính MOC]]
prev:: [[C5 – Câu hỏi ôn tập]]
next:: [[C7 – Câu hỏi ôn tập]]
