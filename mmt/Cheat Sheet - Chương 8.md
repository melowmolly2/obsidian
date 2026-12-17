# ⚡ Cheat Sheet: Chương 8 – An ninh Mạng Máy tính (Network Security)

up:: [[Mạng máy tính MOC]]

## 1. Mục tiêu An ninh & Mật mã học
- **4 trụ cột:** Confidentiality (bí mật), Authentication (xác thực), Message Integrity (toàn vẹn), Access & Availability (sẵn sàng).
- **Đối xứng:** DES (56-bit, phá trong < 1 ngày; dùng CBC), 3DES, **AES** (khối 128-bit; khóa 128/192/256-bit — cực an toàn).
- **Công khai (RSA):** Chọn $p, q$ nguyên tố $\to n = pq, z = (p-1)(q-1)$, chọn $e$ nguyên tố cùng nhau với $z$, tìm $d$ sao cho $(ed)\bmod z = 1$.
  - Mã hóa: $c = m^e \bmod n$ \| Giải mã: $m = c^d \bmod n$.
  - Đặc biệt: $K^+(K^-(m)) = K^-(K^+(m)) = m$. Trong thực tế dùng RSA/DH chỉ để trao đổi **Session Key $K_S$**, sau đó mã hóa dữ liệu bằng AES!

## 2. Xác thực, Băm, Chữ ký số & CA
- **Tiến hóa xác thực `ap1.0..ap5.0`:**
  - `ap1.0` ("I am Alice") $\to$ bị mạo danh. `ap2.0` (Source IP) $\to$ bị IP spoofing. `ap3.0` (gửi mật khẩu kể cả đã mã hóa) $\to$ bị **Playback/Replay attack**.
  - **`ap4.0` (Nonce $R$ + Shared key):** Chống replay!
  - **`ap5.0` (Nonce + Public key):** Vẫn bị **Man-in-the-Middle** $\implies$ phải nhờ **CA (Certification Authority)** ký chứng thư số gắn kết `(Identity, Public Key)`.
- **Hash mật mã (MD5 128-bit, SHA-1 160-bit, SHA-256):** Nhiều-về-1, độ dài cố định, không thể tìm ngược/va chạm (*Internet Checksum không đạt chuẩn này*).
- **Chữ ký số:** Bên gửi ký **lên giá trị băm $K^-(H(m))$** bằng **Private Key** của mình.
- **E-mail an toàn (PGP):** Kết hợp **3 khóa**: ký băm bằng `PrivateKey(gửi)`, mã hóa `[thư + chữ ký]` bằng `SessionKey K_S`, rồi mã hóa `K_S` bằng `PublicKey(nhận)`.

## 3. Bảo mật theo Tầng: TLS (L4), IPsec (L3), WiFi/4G/5G (L2), Firewall/IDS
- **TLS 1.3 (trên TCP, RFC 8846):** Dùng **4 khóa tách biệt** ($K_c, M_c, K_s, M_s$ từ `Master Secret` qua KDF); chia dòng thành **Record + MAC**; đưa **TLS Seq#** và **Record Type** vào MAC (chống đảo thứ tự & cắt cụt). TLS 1.3 chỉ còn 5 cipher suites, bắt buộc **Diffie-Hellman**, bắt tay **`1-RTT`** (và **`0-RTT`** khi nối lại nhưng dễ bị replay).
- **IPsec (L3, VPN):** **ESP** (mã hóa + xác thực, phổ biến) vs **AH** (chỉ xác thực); **Tunnel Mode** (VPN router-router, bọc cả IP header gốc trong IP header mới) vs **Transport Mode**. Quản lý bằng **SA** (hướng 1 chiều, `SPI`, `Seq#` chống replay), **SPD** (*What*), **SAD** (*How*), trao đổi khóa tự động qua **IKE** (`PSK` hoặc `PKI`).
- **WiFi WPA3/802.11i & 4G/5G:** WiFi bắt tay 2 Nonce giữa Mobile và AS qua **EAPoL / RADIUS** đẩy khóa phiên về AP. 4G dùng SIM (`IMSI` + $K_{\text{HSS-M}}$) qua MME + HSS; **5G** mã hóa IMSI bằng khóa công khai & Home Network nắm quyền quyết định xác thực cuối cùng.
- **Firewall & IDS:** **Stateless ACL** (dễ lọt gói `ACK=1` giả) $\to$ **Stateful** (có bảng kết nối *Connection Table*) $\to$ **Application Gateway** (soi payload app). **IDS** đọc sâu nội dung (**DPI**) và tương quan nhiều phiên (chống port scan, DoS).
