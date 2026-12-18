---
tags:
  - mmt/ôn-tập
  - mmt/câu-hỏi
  - mmt/chương-8
---

# 📝 Chương 8 – Security in Computer Networks

> Dựa trên giáo trình *Computer Networking: A Top-Down Approach* – Kurose & Ross, 8th ed.
> Nguồn ghi chú: [[mmt/C8. Security in Computer Networks/8.1 What is Network Security]] · [[mmt/C8. Security in Computer Networks/8.2 Principles of Cryptography]] · [[mmt/C8. Security in Computer Networks/8.3 Message Integrity and End-Point Authentication]] · [[mmt/C8. Security in Computer Networks/8.4 Securing E-mail]] · [[mmt/C8. Security in Computer Networks/8.5 Securing TCP Connections - TLS]] · [[mmt/C8. Security in Computer Networks/8.6 Network Layer Security - IPsec and VPNs]] · [[mmt/C8. Security in Computer Networks/8.7 Securing Wireless and Mobile Networks (802.11i, 4G, 5G)]] · [[mmt/C8. Security in Computer Networks/8.8 Operational Security - Firewalls and IDS]]

---

## 🔵 Phần A – Lý thuyết (Tự luận)

> [!question] C8-1. Cơ chế Nonce chống Playback Attack & Vai trò của CA chống MitM
> Tại sao gửi mật khẩu **đã được mã hóa** qua mạng (`ap3.0`) vẫn không an toàn trước **Playback (Replay) Attack**? Trình bày cách giao thức `ap4.0` dùng **Nonce** khắc phục vấn đề này và tại sao đến `ap5.0` (dùng Public Key) lại bắt buộc phải có tổ chức **CA**.

> [!success]- 📌 Đáp án & Giải thích
> - **Lỗi của `ap3.0`:** Kẻ tấn công Trudy không cần giải mã được mật khẩu — chỉ cần **nghe lén và sao chép nguyên vẹn chuỗi bit đã mã hóa**, sau đó gửi lại chính chuỗi bit đó cho Bob để giả làm Alice đăng nhập (**Playback/Replay Attack**).
> - **Khắc phục bằng Nonce (`ap4.0`):** Mỗi phiên Bob sinh một số ngẫu nhiên chỉ dùng **đúng một lần trong đời (Nonce $R$)** gửi cho Alice; Alice mã hóa $R$ bằng khóa bí mật $K_{AB}(R)$ trả về. Vì $R$ thay đổi liên tục mỗi lần đăng nhập nên bản tin cũ của Trudy trở nên vô dụng!
> - **Vai trò của CA (`ap5.0`):** Nếu chỉ dùng khóa công khai mà không có bên thứ ba kiểm chứng, Trudy đứng giữa sẽ gửi khóa công khai giả $K_T^+$ nhận là của Alice (**Man-in-the-Middle Attack**). Tổ chức **CA** phát hành **Chứng thư số** (dùng Private Key của CA ký xác nhận ràng buộc `(Tên thực thể E, Public Key K_E+)`) để mọi người xác minh được đúng khóa công khai thật của đối phương.

---

> [!question] C8-2. Cách TLS giải quyết bài toán Byte Stream, Re-ordering và Truncation Attack trên TCP
> Giải thích tại sao TLS phải chia dữ liệu thành các **Records**, phải đưa **TLS Sequence Number** và **Type byte** vào phép tính **MAC** thay vì chỉ mã hóa dòng byte thẳng trên socket TCP?

> [!success]- 📌 Đáp án & Giải thích
> 1. **TLS Records:** TCP truyền dòng byte liên tục; nếu tính 1 MAC duy nhất ở cuối phiên thì bên nhận không thể kiểm tra toàn vẹn dữ liệu ngay trong khi phiên vẫn đang mở $\to$ phải cắt thành từng Record kèm MAC riêng.
> 2. **TLS Sequence Number trong MAC:** TCP header không được TLS mã hóa nên kẻ tấn công có thể tráo thứ tự các gói TCP hoặc phát lại; đưa `TLS seq#` vào tính MAC khiến mọi sự xáo trộn thứ tự đều bị phát hiện ngay.
> 3. **Type Byte trong MAC (chống Truncation Attack):** Nếu kẻ tấn công giả mạo gửi gói `TCP FIN` ngắt kết nối sớm, bên nhận sẽ tưởng dữ liệu đã kết thúc. Dùng `Type = 0` (data) và `Type = 1` (close) đưa vào phép tính MAC buộc việc đóng phiên an toàn phải có MAC hợp lệ xác nhận!

---

> [!question] C8-3. So sánh IPsec AH vs ESP và Transport Mode vs Tunnel Mode
> So sánh giao thức **AH** và **ESP** trong bộ IPsec. Khi hai văn phòng chi nhánh kết nối VPN qua Internet thông qua hai gateway router $R_1$ và $R_2$, mô hình này dùng chế độ **Transport** hay **Tunnel Mode**? Vì sao?

> [!success]- 📌 Đáp án & Giải thích
> - **AH vs ESP:** **AH** chỉ cung cấp xác thực nguồn và toàn vẹn dữ liệu (*không mã hóa*); **ESP** cung cấp cả xác thực nguồn, toàn vẹn dữ liệu **VÀ mã hóa bảo mật** nội dung $\to$ ESP được dùng phổ biến hơn hẳn.
> - **VPN Gateway ($R_1 - R_2$) dùng ESP Tunnel Mode:** Bởi vì trên đường truyền Internet công cộng giữa $R_1$ và $R_2$, ta cần mã hóa bảo vệ **toàn bộ gói IP gốc** (kể cả địa chỉ IP nội bộ nguồn/đích của hai máy nhân viên bên trong), rồi bọc vào một **IP header mới** mang địa chỉ public của $R_1 \to R_2$ để định tuyến qua Internet.

---

> [!question] C8-4. Phân biệt Stateless Packet Filter, Stateful Packet Filter và IDS
> Tại sao tường lửa **Stateless Packet Filter** có thể cho lọt những gói tin TCP gắn cờ `ACK = 1` từ cổng `80` bên ngoài gửi vào dù bên trong không hề mở kết nối HTTP? **Stateful Firewall** và **IDS** bổ sung khả năng gì?

> [!success]- 📌 Đáp án & Giải thích
> - **Điểm yếu của Stateless:** Luật ACL mở chiều về thường cho phép `Src Port = 80, TCP ACK = 1 -> Dest Port > 1023`. Vì Stateless không nhớ kết nối nào đã thực sự được mở từ trong ra, Trudy chỉ cần tạo một gói giả với `Src Port = 80, ACK = 1` là xuyên qua được tường lửa để quét cổng bên trong!
> - **Stateful Firewall:** Lưu **Connection State Table** ghi nhận các phiên đã khởi tạo từ trong ra (theo dõi `SYN`, `FIN`, timeout); khi thấy gói `ACK = 1` từ ngoài vào, tường lửa tra bảng kết nối — không khớp phiên nào đang mở $\to$ **DROP**.
> - **IDS:** Vượt xa TCP/IP header bằng **Deep Packet Inspection (DPI)** đọc payload tìm chữ ký virus/tấn công và **đối chiếu tương quan giữa nhiều gói/phiên** để phát hiện port scan, network mapping, DoS.

---

## 🟢 Phần B – Trắc nghiệm nhanh

> [!question] C8-5. Khi gửi E-mail đảm bảo **đồng thời Tính bí mật, Toàn vẹn và Xác thực** (PGP), Alice ký số bằng khóa nào và mã hóa khóa phiên $K_S$ bằng khóa nào?
> A. Ký số bằng Public Key của Bob; mã hóa $K_S$ bằng Private Key của Alice
> B. **Ký số bằng Private Key của Alice ($K_A^-$); mã hóa $K_S$ bằng Public Key của Bob ($K_B^+$)**
> C. Dùng cùng 1 khóa $K_S$ cho cả mã hóa và ký số
> D. Ký số bằng Public Key của CA; mã hóa thư bằng Private Key của Bob

> [!success]- 📌 Đáp án: **B**
> Alice dùng Private Key của mình ($K_A^-$) ký lên $H(m)$ để chứng minh nguồn gốc; dùng $K_S$ mã hóa gói tin cho nhanh; và dùng Public Key của Bob ($K_B^+$) mã hóa $K_S$ để chỉ Bob mở được.

> [!question] C8-6. Điểm cải tiến bảo mật đáng chú ý nào được giới thiệu từ **4G lên 5G** liên quan tới mã định danh `IMSI` của thuê bao?
> A. Bỏ hoàn toàn thẻ SIM và xác thực
> B. **Mã hóa IMSI bằng mật mã khóa công khai** ngay khi gửi qua sóng vô tuyến (thay vì gửi dạng bản rõ như 4G)
> C. Chuyển quyền quyết định xác thực cuối về hẳn Access Point WiFi
> D. Dùng DES 56-bit cho toàn bộ kênh vô tuyến

> [!success]- 📌 Đáp án: **B**
> Ở 4G, IMSI truyền dạng cleartext ở bước đầu dễ bị IMSI catcher nghe lén; 5G khắc phục bằng mã hóa khóa công khai bảo vệ IMSI.

> [!question] C8-7. Trong một tổ chức sử dụng IPsec, cơ sở dữ liệu nào cho biết **"gói tin có phải xử lý IPsec hay không (WHAT to do)"** và cơ sở dữ liệu nào giữ **thông số kỹ thuật/khóa mã hóa của SA (HOW to do it)"**?
> A. SAD = What; SPD = How
> B. **SPD (Security Policy Database) = What; SAD (Security Association Database) = How**
> C. MIB = What; YANG = How
> D. ACL = What; BGP = How

> [!success]- 📌 Đáp án: **B**
> `SPD` lưu chính sách phân loại xem lưu lượng nào cần IPsec; `SAD` chứa trạng thái, khóa, thuật toán và `SPI` của từng SA cụ thể.

> [!question] C8-8. Đặc điểm nào là điểm mới bắt buộc của **TLS 1.3** so với TLS 1.2?
> A. Cho phép sử dụng lại khóa RSA tĩnh để trao đổi khóa phiên
> B. Hỗ trợ tới 37 bộ cipher suite cũ bao gồm RC4 và DES
> C. **Bắt buộc sử dụng Diffie-Hellman (DH) trao đổi khóa, tinh gọn còn 5 cipher suites, và hỗ trợ bắt tay `1-RTT` / `0-RTT`**
> D. Chạy trực tiếp trên UDP thay cho TCP

> [!success]- 📌 Đáp án: **C**
> TLS 1.3 (RFC 8846) rút còn 5 cipher suites AEAD, bắt buộc DH/ECDHE và giảm bắt tay xuống 1 RTT (hoặc 0 RTT khi resumption).

---

## 🔴 Phần C – Bài tập Tính toán & Phân tích

### BT1. Thực hành Sinh khóa, Mã hóa & Giải mã RSA

> [!question] Đề bài
> Trong thuật toán RSA, Bob chọn hai số nguyên tố $p = 5$ và $q = 11$, và chọn số mũ công khai $e = 3$.
> 1. Tính mô-đun $n$ và giá trị hàm Euler $z = (p - 1)(q - 1)$. Kiểm tra điều kiện hợp lệ của $e$.
> 2. Tìm số mũ bí mật $d$ sao cho $(e \cdot d) \bmod z = 1$ và viết cặp **Public Key**, **Private Key** của Bob.
> 3. Alice muốn gửi thông điệp số $m = 4$ cho Bob. Hãy tính bản mã $c$ Alice gửi đi, và kiểm tra bước giải mã $m = c^d \bmod n$ tại phía Bob!

> [!success]- 📌 Lời giải chi tiết
> 1. **Tính $n$ và $z$:**
>    - $n = p \cdot q = 5 \times 11 = \mathbf{55}$.
>    - $z = (5 - 1)(11 - 1) = 4 \times 10 = \mathbf{40}$.
>    - Kiểm tra $e = 3$: $3 < 55$ và $\gcd(3, 40) = 1$ (nguyên tố cùng nhau) $\implies$ **hợp lệ**.
> 2. **Tìm $d$ sao cho $3d \equiv 1 \pmod{40}$:**
>    - Thử các bội $40k + 1$: với $k = 2 \implies 40(2) + 1 = 81 = 3 \times 27 \implies \mathbf{d = 27}$ *(kiểm tra: $3 \times 27 = 81 = 2 \times 40 + 1 \implies 81 \bmod 40 = 1$)*.
>    - **Public Key:** `(55, 3)` \| **Private Key:** `(55, 27)`.
> 3. **Mã hóa & Giải mã với $m = 4$:**
>    - **Alice mã hóa:** $c = 4^3 \bmod 55 = 64 \bmod 55 = \mathbf{9}$.
>    - **Bob giải mã:** Tính $9^{27} \bmod 55$ bằng bình phương liên tiếp:
>      - $9^2 \bmod 55 = 81 \bmod 55 = 26$
>      - $9^3 \bmod 55 = (26 \times 9) \bmod 55 = 234 \bmod 55 = 14$
>      - $9^6 \bmod 55 = 14^2 \bmod 55 = 196 \bmod 55 = 31$
>      - $9^{12} \bmod 55 = 31^2 \bmod 55 = 961 \bmod 55 = 26$ *(vì $55 \times 17 = 935$)*
>      - $9^{24} \bmod 55 = 26^2 \bmod 55 = 676 \bmod 55 = 16$ *(vì $55 \times 12 = 660$)*
>      - $9^{27} \bmod 55 = (9^{24} \cdot 9^3) \bmod 55 = (16 \times 14) \bmod 55 = 224 \bmod 55 = \mathbf{4} = m$! *(Khớp hoàn toàn!)*.

---

### BT2. Đọc và Thiết kế Bảng Luật Firewall ACL

> [!question] Đề bài
> Mạng nội bộ `222.22.0.0/16` dùng **Stateful Packet Filter** có bảng ACL (xét từ trên xuống dưới) như sau:
>
> | STT | Action | Source IP | Dest IP | Proto | Src Port | Dest Port | Flag | Check Conn |
> | :-: | :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
> | 1 | `allow` | `222.22/16` | ngoài `222.22/16` | TCP | `> 1023` | `80` | `any` | — |
> | 2 | `allow` | ngoài `222.22/16` | `222.22/16` | TCP | `80` | `> 1023` | `ACK` | `X` |
> | 3 | `allow` | `222.22/16` | ngoài `222.22/16` | UDP | `> 1023` | `53` | — | — |
> | 4 | `allow` | ngoài `222.22/16` | `222.22/16` | UDP | `53` | `> 1023` | — | `X` |
> | 5 | `deny` | `all` | `all` | `all` | `all` | `all` | `all` | — |
>
> Xác định kết quả (`ALLOW` hay `DENY`) cho từng gói tin sau và giải thích ngắn gọn:
> 1. Máy `222.22.1.5` (port `51000`) gửi gói `TCP SYN` ra Web Server `1.2.3.4` (port `80`).
> 2. Kẻ tấn công `9.9.9.9` (port `80`) tự ý gửi gói `TCP ACK=1` tới `222.22.1.5` (port `52000`) khi **không có phiên nào** trong bảng kết nối.
> 3. Máy ngoài Internet gửi gói `TCP SYN` tới cổng `22` (SSH) của máy `222.22.1.5`.

> [!success]- 📌 Lời giải chi tiết
> 1. **`ALLOW`** — Khớp **Luật 1** (`222.22/16` $\to$ ngoài, TCP, `51000 > 1023`, `Dest Port = 80`); đồng thời firewall lưu phiên này vào Connection State Table!
> 2. **`DENY`** — Tuy header khớp **Luật 2** nhưng cột `Check Conn = X` yêu cầu kiểm tra Connection Table; vì không có kết nối nào tương ứng tới `222.22.1.5:52000` đang mở nên gói bị loại (rơi xuống `deny` mặc định).
> 3. **`DENY`** — Không khớp bất kỳ luật `allow` nào từ 1–4 nên chạm **Luật 5 (`deny all`)** ở cuối bảng.

---
📚 *Giáo trình: Computer Networking: A Top-Down Approach, 8th ed. – Kurose & Ross*

---

## Điều hướng
up:: [[Mạng máy tính MOC]]
prev:: [[C7 – Câu hỏi ôn tập]]
