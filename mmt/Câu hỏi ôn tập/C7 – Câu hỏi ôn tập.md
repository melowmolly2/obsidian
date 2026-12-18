---
tags:
  - mmt/ôn-tập
  - mmt/câu-hỏi
  - mmt/chương-7
---

# 📝 Chương 7 – Wireless and Mobile Networks

> Dựa trên giáo trình *Computer Networking: A Top-Down Approach* – Kurose & Ross, 8th ed.
> Nguồn ghi chú: [[mmt/C7. Wireless and Mobile Networks/7.1 Introduction, Wireless Links and Network Characteristics]] · [[mmt/C7. Wireless and Mobile Networks/7.2 WiFi - 802.11 Wireless LANs]] · [[mmt/C7. Wireless and Mobile Networks/7.3 Cellular Networks - 4G and 5G]] · [[mmt/C7. Wireless and Mobile Networks/7.4 Mobility Management - Principles]] · [[mmt/C7. Wireless and Mobile Networks/7.5 Mobility Management in Practice - 4G, 5G and Mobile IP]] · [[mmt/C7. Wireless and Mobile Networks/7.6 Wireless and Mobility Impact on Higher-Layer Protocols]]

---

## 🔵 Phần A – Lý thuyết (Tự luận)

> [!question] C7-1. Tại sao WiFi 802.11 dùng CSMA/CA thay vì CSMA/CD và vai trò của RTS/CTS?
> Giải thích 2 nguyên nhân khiến IEEE 802.11 không triển khai phát hiện đụng độ (**CSMA/CD**) như Ethernet có dây. Trình bày cơ chế **`RTS / CTS`** trong việc giải quyết **Hidden Terminal Problem**.

> [!success]- 📌 Đáp án & Giải thích
> - **Hai lý do không dùng CSMA/CD trên mạng không dây:**
>   1. Sức mạnh tín hiệu phát tại bộ thu phát của nút gửi lớn hơn rất nhiều tín hiệu thu từ nút khác trên cùng dải tần $\implies$ phần cứng khó vừa phát vừa phát hiện đụng độ hiệu quả.
>   2. **Hidden Terminal & Fading:** Dù có lắng nghe trước, $A$ và $C$ không nghe thấy nhau nên vẫn gây đụng độ tại $B$ mà không tự phát hiện được tại máy phát.
> - **Cơ chế `RTS / CTS`:** Trước khi gửi frame dữ liệu lớn, trạm $A$ gửi khung **RTS** rất ngắn (kèm tổng thời gian truyền dự kiến) tới AP; AP phát quảng bá **CTS** để mọi trạm trong tầm phủ AP (bao gồm cả trạm ẩn $C$!) nghe thấy và giữ im lặng trong suốt thời lượng truyền frame DATA + ACK tiếp theo.

---

> [!question] C7-2. Ý nghĩa các trường địa chỉ MAC trong khung IEEE 802.11
> Một gói tin IP được gửi từ Web Server qua Router $R_1$, đi qua Switch LAN tới Access Point $AP$, rồi truyền không dây tới laptop $H_1$. Cho biết giá trị của **`Address 1`, `Address 2`, `Address 3`** trong khung 802.11 truyền trên đoạn không dây `AP -> H1`.

> [!success]- 📌 Đáp án & Giải thích
> Trên chặng không dây từ `AP` $\to$ `H1`:
> - **`Address 1`** *(Bên trực tiếp nhận frame vô tuyến)* = **`MAC(H1)`**
> - **`Address 2`** *(Bên trực tiếp gửi frame vô tuyến)* = **`MAC(AP)`**
> - **`Address 3`** *(MAC giao diện Router nối LAN để giữ liên thông L2)* = **`MAC(R1)`** *(cổng Ethernet của $R_1$ nối với mạng LAN chứa AP)*.
> *(Khi `H1` gửi ngược về `R1`: `Addr 1 = MAC(AP)`, `Addr 2 = MAC(H1)`, `Addr 3 = MAC(R1)` để AP biết phải đóng Ethernet frame mới với `Dest MAC = MAC(R1)`!).*

---

> [!question] C7-3. Vai trò các thành phần 4G LTE & So sánh Indirect vs Direct Routing
> Phân biệt chức năng của **MME**, **HSS**, **S-GW** và **P-GW** trong mạng 4G LTE. So sánh **Indirect Routing** (qua Home Network) và **Direct Routing** (qua Care-of-Address) về hiệu năng đường đi và tính trong suốt với bên liên lạc.

> [!success]- 📌 Đáp án & Giải thích
> - **4G LTE:**
>   - **MME (Control Plane):** Xác thực thiết bị, quản lý di động, điều khiển thiết lập đường hầm.
>   - **HSS (Control Plane tại Home Network):** CSDL thuê bao gốc và vị trí hiện tại của thiết bị.
>   - **S-GW & P-GW (Data Plane):** Chuyển tiếp gói tin qua đường hầm **GTP**; **P-GW** là cổng biên nối ra Internet.
> - **Indirect Routing:** Trong suốt với Correspondent (giữ sống kết nối TCP khi chuyển vùng), nhưng gây **Triangle Routing** lãng phí lộ trình vòng qua Home.
> - **Direct Routing:** Đi đường thẳng tối ưu đến mạng khách, hết tam giác định tuyến, nhưng **không trong suốt** (Correspondent phải hỗ trợ hỏi CoA và xử lý khi thiết bị dời sang mạng khách mới).

---

> [!question] C7-4. Vì sao hiệu năng TCP sụt giảm trên đường truyền vô tuyến/di động?
> Mô hình Best-Effort của IP không đổi khi dùng qua WiFi hay 4G, nhưng thông lượng TCP thực tế thường tụt giảm mạnh khi di chuyển. Hãy giải thích cơ chế gây ra hiện tượng này.

> [!success]- 📌 Đáp án & Giải thích
> TCP thiết kế giả định rằng **mất gói = tắc nghẽn router**. Trên liên kết vô tuyến/di động, gói bị rớt thường xuyên do **lỗi bit vật lý (nhiễu, fading)** hoặc **ngắt quãng khi Handover** giữa các trạm gốc. TCP không phân biệt được nguyên nhân nên **tự động thu hẹp cửa sổ tắc nghẽn `cwnd`**, làm tốc độ truyền giảm đột ngột dù mạng lõi không hề tắc nghẽn!

---

## 🟢 Phần B – Trắc nghiệm nhanh

> [!question] C7-5. Trong WiFi 802.11 CSMA/CA, tại sao khoảng chờ **`SIFS`** trước khi gửi khung `ACK` lại ngắn hơn **`DIFS`**?
> A. Để tiết kiệm pin cho điện thoại
> B. Để bên nhận có **quyền ưu tiên tuyệt đối gửi `ACK`** trước khi bất kỳ trạm nào khác kịp bắt đầu truyền frame dữ liệu mới (phải chờ đủ DIFS)
> C. Vì khung `ACK` lớn hơn khung `DATA`
> D. Để bỏ qua kiểm tra CRC

> [!success]- 📌 Đáp án: **B**
> `SIFS < DIFS` bảo đảm ngay sau một frame dữ liệu đúng, trạm nhận lập tức chiếm được kênh truyền gửi `ACK` xác nhận mà không bị trạm thứ ba chen ngang.

> [!question] C7-6. Trong kiến trúc mạng di động, thành phần nào của **Mobile IP** tương ứng với việc kết hợp vai trò của **MME và S-GW** trong 4G LTE?
> A. Home Agent
> B. **Foreign Agent**
> C. eNode-B
> D. P-GW

> [!success]- 📌 Đáp án: **B**
> Trong Mobile IP, **Home Agent** tương ứng gộp `HSS + Home P-GW`, còn **Foreign Agent** tại mạng khách tương ứng gộp `MME + S-GW`.

> [!question] C7-7. Đặc trưng nào thuộc về dải tần **`FR2` (mmWave, 24–52 GHz)** trong 5G NR?
> A. Tầm phủ sóng siêu rộng tới 15 km không bị chắn bởi tường
> B. **Tốc độ truyền cực cao nhưng tầm phủ rất ngắn (pico-cell 10–100 m)**, cần Massive MIMO và trạm gốc mật độ cao
> C. Không tương thích với TCP/IP
> D. Chỉ dùng cho chuẩn Bluetooth cá nhân

> [!success]- 📌 Đáp án: **B**
> Sóng milimet (`FR2`) cho băng thông khổng lồ nhưng suy hao cực nhanh qua không gian và vật cản nên chỉ phủ vùng pico-cell 10–100 m.

> [!question] C7-8. Giao thức nào tạo đường hầm dữ liệu giữa `eNode-B`, `S-GW` và `P-GW` trong mạng lõi gói 4G LTE?
> A. BGP trên TCP
> B. **GTP (GPRS Tunneling Protocol) trên UDP/IP**
> C. OSPF trên IP
> D. ARP trên Ethernet

> [!success]- 📌 Đáp án: **B**
> Mạng lõi LTE bọc datagram của thiết bị di động bằng **GTP** chạy trên UDP/IP qua các tunnel giữa BS, S-GW và P-GW.

---

## 🔴 Phần C – Bài tập Tính toán & Phân tích

### BT1. Mã hóa và Giải mã CDMA (Orthogonal Chipping Sequences)

> [!question] Đề bài
> Hai trạm gửi dùng chung kênh truyền CDMA với độ dài mã $M = 4$ (quy ước bit `1` $\to +1$, bit `0` $\to -1$):
> - Trạm 1 có mã $\mathbf{c}_1 = (+1, +1, +1, +1)$ và muốn gửi bit dữ liệu $d_1 = +1$ (bit `1`).
> - Trạm 2 có mã $\mathbf{c}_2 = (+1, -1, +1, -1)$ và muốn gửi bit dữ liệu $d_2 = -1$ (bit `0`).
>
> 1. Kiểm tra xem hai mã $\mathbf{c}_1$ và $\mathbf{c}_2$ có trực giao nhau không.
> 2. Tính chuỗi tín hiệu tổng $Z^*$ xuất hiện trên kênh truyền khi cả hai gửi đồng thời.
> 3. Trình bày phép tính giải mã tại máy thu để khôi phục đúng bit $d_1$ và $d_2$ từ $Z^*$.

> [!success]- 📌 Lời giải chi tiết
> 1. **Kiểm tra trực giao:** $\mathbf{c}_1 \cdot \mathbf{c}_2 = (+1)(+1) + (+1)(-1) + (+1)(+1) + (+1)(-1) = 1 - 1 + 1 - 1 = \mathbf{0} \implies$ Hai mã hoàn toàn trực giao!
> 2. **Tín hiệu từng trạm và tín hiệu tổng $Z^*$:**
>    - Trạm 1: $\mathbf{Z}_1 = (+1)\cdot(+1, +1, +1, +1) = (+1, +1, +1, +1)$.
>    - Trạm 2: $\mathbf{Z}_2 = (-1)\cdot(+1, -1, +1, -1) = (-1, +1, -1, +1)$.
>    - **Tín hiệu tổng cộng trên kênh:** $Z^* = \mathbf{Z}_1 + \mathbf{Z}_2 = \mathbf{(0, +2, 0, +2)}$.
> 3. **Giải mã tại máy thu:**
>    - Khôi phục Trạm 1 (nhân vô hướng với $\mathbf{c}_1$ rồi chia $M = 4$):
>      $$\hat{d}_1 = \frac{0\cdot(+1) + 2\cdot(+1) + 0\cdot(+1) + 2\cdot(+1)}{4} = \frac{4}{4} = \mathbf{+1}\ (\text{bit } 1)$$
>    - Khôi phục Trạm 2 (nhân vô hướng với $\mathbf{c}_2$ rồi chia $M = 4$):
>      $$\hat{d}_2 = \frac{0\cdot(+1) + 2\cdot(-1) + 0\cdot(+1) + 2\cdot(-1)}{4} = \frac{-4}{4} = \mathbf{-1}\ (\text{bit } 0)$$

---

### BT2. Đánh giá trễ Triangle Routing vs Direct Routing

> [!question] Đề bài
> Một người dùng từ Hà Nội (có **Home Network** đặt máy chủ P-GW tại Hà Nội) bay sang công tác tại Tokyo (**Visited Network** tại Tokyo). Tại Tokyo, người này gọi video tới một đồng nghiệp (**Correspondent**) cũng đang ngồi ngay tại một quán cà phê ở Tokyo!
> Biết RTT giữa Tokyo–Hà Nội là `80 ms`, còn RTT nội vùng tại Tokyo chỉ là `6 ms`.
> 1. Tính **RTT gói dữ liệu** từ máy Correspondent tới Mobile nếu hệ thống dùng **Indirect Routing**.
> 2. Tính **RTT gói dữ liệu** nếu hệ thống dùng **Direct Routing** (bỏ qua bước tìm kiếm lúc thiết lập phiên).

> [!success]- 📌 Lời giải chi tiết
> 1. **Indirect Routing:** Gói từ Correspondent (Tokyo) phải đi tới Home Gateway (Hà Nội) rồi tunnel quay ngược lại Visited Network (Tokyo), và chiều về tương tự (hoặc nửa vòng mỗi chiều):
>    - Thời gian một chiều $\approx \frac{80}{2} + \frac{80}{2} = 80\text{ ms}$ (tổng vòng RTT $\approx \mathbf{160\text{ ms}}$, hoặc nếu chiều về đi thẳng Tokyo $\to$ Tokyo là `3 ms` thì RTT là `80 + 3 = 83 ms` — vẫn cực chậm so với khoảng cách thực tế chỉ `6 ms`!).
> 2. **Direct Routing:** Correspondent gửi thẳng trực tiếp qua mạng tại Tokyo tới CoA của Mobile $\implies$ RTT chỉ là **`6 ms`** (giảm độ trễ hơn 13–25 lần so với Triangle Routing!).

---
📚 *Giáo trình: Computer Networking: A Top-Down Approach, 8th ed. – Kurose & Ross*

---

## Điều hướng
up:: [[Mạng máy tính MOC]]
prev:: [[C6 – Câu hỏi ôn tập]]
next:: [[C8 – Câu hỏi ôn tập]]
