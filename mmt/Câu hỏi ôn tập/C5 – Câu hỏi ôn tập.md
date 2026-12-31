---
tags:
  - mmt/ôn-tập
  - mmt/câu-hỏi
  - mmt/chương-5
---

# 📝 Chương 5 – Network Layer: Control Plane

> Dựa trên giáo trình *Computer Networking: A Top-Down Approach* – Kurose & Ross, 8th ed.
> Nguồn ghi chú: [[mmt/C5. Network Layer - Control Plane/5.1 Introduction to Control Plane]] · [[mmt/C5. Network Layer - Control Plane/5.2 Routing Algorithms (Link-State & Distance-Vector)]] · [[mmt/C5. Network Layer - Control Plane/5.3 Intra-AS Routing in the Internet (OSPF)]] · [[mmt/C5. Network Layer - Control Plane/5.4 Routing Among the ISPs (BGP)]] · [[../C5. Network Layer - Control Plane/5.5 The SDN Control Plane (skip)]] · [[../C5. Network Layer - Control Plane/5.6 ICMP (Internet Control Message Protocol) (skip)]] · [[../C5. Network Layer - Control Plane/5.7 Network Management (SNMP, NETCONF, YANG) (skip)]]

---

## 🔵 Phần A – Lý thuyết (Tự luận)

> [!question] C5-1. Phân biệt Per-router Control Plane và SDN Control Plane
> So sánh hai kiến trúc thiết kế Control Plane của Tầng mạng: truyền thống (**Per-router**) và **SDN (Logically Centralized)**. Nêu 3 nhược điểm của định tuyến truyền thống trong bài toán *Traffic Engineering* mà SDN khắc phục được.

> [!success]- 📌 Đáp án & Giải thích
> - **Per-router Control:** Mỗi router tự chạy thuật toán định tuyến phân tán trên CPU cục bộ và trao đổi gói điều khiển với nhau để dựng bảng chuyển tiếp.
> - **SDN Control:** Tách biệt Data Plane (switch phần cứng làm *match-plus-action*) khỏi Control Plane; Remote Controller tập trung hợp lý tính toán toàn mạng rồi cài bảng luồng xuống switch qua Southbound API (**OpenFlow**).
> - **3 điểm yếu của định tuyến truyền thống được SDN khắc phục:**
>   1. Khó ép luồng $u \to z$ đi đường mong muốn mà chỉ chỉnh được bằng cách thay đổi thủ công trọng số liên kết (*link weights*).
>   2. Không dễ chia tải (*load balancing*) một luồng sang hai nhánh đồng thời.
>   3. Không thể định tuyến khác nhau cho hai loại lưu lượng (đỏ/xanh) có cùng địa chỉ IP đích vì bảng truyền thống chỉ định tuyến theo đích (*destination-based*).

---

> [!question] C5-2. Hiện tượng Count-to-Infinity và giới hạn của Poisoned Reverse
> Giải thích hiện tượng **"bad news travels slow" (Count-to-Infinity)** trong thuật toán Distance-Vector và cơ chế khắc phục của **Poisoned Reverse**. Tại sao Poisoned Reverse không giải quyết được vòng lặp có từ 3 nút trở lên?

> [!success]- 📌 Đáp án & Giải thích
> - **Count-to-Infinity:** Khi một liên kết tăng chi phí đột biến hoặc đứt, nút đầu cuối có thể hiểu nhầm rằng hàng xóm của mình đang có đường đi ngắn qua một lộ trình khác — dù thực chất lộ trình đó lại đi vòng qua chính nó! Hai nút liên tục cập nhật chi phí tăng dần lên từng đơn vị qua mỗi vòng trao đổi DV cho tới khi chạm giá trị lớn (hoặc vô cực).
> - **Poisoned Reverse:** Nếu nút $z$ đi tới đích $x$ thông qua hàng xóm $y$, $z$ báo cáo ngược cho $y$ chi phí $D_z(x) = \infty$, triệt tiêu vòng lặp trực tiếp giữa $y$ và $z$.
> - **Giới hạn:** Khi vòng lặp liên quan $\ge 3$ nút (ví dụ $x \leftarrow y \leftarrow z \leftarrow w$ rồi $w$ vòng lại $y$), $z$ không dùng trực tiếp $y$ làm next-hop (hoặc thông tin sai truyền gián tiếp qua nút trung gian) nên cơ chế báo $\infty$ cho duy nhất next-hop trực tiếp không phát hiện được vòng lặp lớn.

---

> [!question] C5-3. Vai trò eBGP, iBGP, `AS-PATH`, `NEXT-HOP` và Hot-Potato Routing
> Phân biệt chức năng của **eBGP** và **iBGP**. Một router nằm sâu bên trong một AS không kết nối trực tiếp với router biên cần thông tin gì từ OSPF và BGP để điền bảng chuyển tiếp? Giải thích **Hot-Potato Routing**.

> [!success]- 📌 Đáp án & Giải thích
> - **eBGP:** Phiên BGP giữa hai router biên thuộc **hai AS khác nhau**, dùng nhận/quảng bá thông tin khả năng tiếp cận tiền tố mạng liên miền.
> - **iBGP:** Phiên BGP giữa các router **cùng một AS**, dùng lan truyền các tuyến ngoại mạng học qua eBGP tới mọi router nội bộ.
> - **Phối hợp BGP + OSPF ở router nội bộ:** Từ iBGP, router học được tuyến `Prefix X` đi qua `NEXT-HOP` (IP router biên `G`); từ **OSPF**, router biết cổng vật lý nội bộ ngắn nhất để tới `G` $\implies$ điền `(X -> outgoing_port_to_G)` vào forwarding table.
> - **Hot-Potato Routing:** Khi có nhiều router biên cùng tới được `X`, router nội bộ chọn cửa ra có **chi phí đường đi nội miền OSPF nhỏ nhất** nhằm tống gói tin ra khỏi AS càng sớm càng tốt, bỏ qua tổng số bước AS phía ngoài.

---

> [!question] C5-4. Cơ chế hoạt động của `traceroute` bằng ICMP
> Trình bày nguyên lý hoạt động từng bước của công cụ **`traceroute`**, nêu rõ các giá trị `TTL`, loại thông điệp `ICMP (Type, Code)` nhận được dọc đường và **điều kiện dừng** khi tới đích.

> [!success]- 📌 Đáp án & Giải thích
> 1. Máy nguồn gửi lần lượt các nhóm (thường 3 gói) thăm dò (gói UDP tới cổng cao không dùng đến) với **`TTL = 1, 2, 3, ...`**.
> 2. Gói `TTL = n` tới router thứ $n$, TTL giảm về `0` $\implies$ router loại bỏ gói và trả về **`ICMP Time Exceeded (Type 11, Code 0)`** chứa IP router đó; máy nguồn tính được RTT đến hop $n$.
> 3. Khi gói tới đích cuối với cổng UDP đóng, máy đích trả **`ICMP Destination Port Unreachable (Type 3, Code 3)`** $\implies$ `traceroute` dừng.

---

## 🟢 Phần B – Trắc nghiệm nhanh

> [!question] C5-5. Bản tin nào thuộc nhóm Switch $\to$ Controller trong OpenFlow?
> A. `modify-state` và `packet-out`
> B. `packet-in` và `port-status`
> C. `features` và `configure`
> D. `OPEN` và `UPDATE`

> [!success]- 📌 Đáp án: **B**
> `packet-in`, `port-status` và `flow-removed` là các bản tin bất đồng bộ từ **Switch gửi lên Controller**; `modify-state`, `packet-out`, `features`, `configure` do Controller gửi xuống Switch (`OPEN`/`UPDATE` thuộc BGP).

> [!question] C5-6. Khi một router BGP nhận nhiều tuyến tới cùng tiền tố đích, yếu tố nào được xét ĐẦU TIÊN theo quy tắc chọn tuyến chuẩn?
> A. Độ dài `AS-PATH` ngắn nhất
> B. Router `NEXT-HOP` có chi phí OSPF nhỏ nhất (Hot-Potato)
> C. Thuộc tính **`Local Preference`** cao nhất (chính sách AS)
> D. BGP Router ID nhỏ nhất

> [!success]- 📌 Đáp án: **C**
> Thứ tự ưu tiên chuẩn: `Local Preference` (policy) $\to$ ngắn nhất `AS-PATH` $\to$ gần nhất `NEXT-HOP` (Hot-Potato) $\to$ các tiêu chí phụ (MED, BGP ID).

> [!question] C5-7. Phát biểu nào ĐÚNG về giao thức OSPF?
> A. Gửi bản tin LSA qua kết nối TCP cổng 179
> B. Dùng thuật toán Distance-Vector theo số hop tối đa 15
> C. Chạy trực tiếp trên IP (Protocol 89), sử dụng thuật toán Link-State (Dijkstra)
> D. Chỉ chạy được giữa các Autonomous Systems khác nhau

> [!success]- 📌 Đáp án: **C**
> OSPF là giao thức Intra-AS dùng Link-State (Dijkstra), gửi LSA trực tiếp trên IP không qua TCP/UDP.

> [!question] C5-8. So sánh SNMP và NETCONF/YANG, điểm khác biệt lớn nhất là gì?
> A. SNMP chạy trên XML/TLS, còn NETCONF chạy trên UDP
> B. NETCONF sử dụng ngôn ngữ mô hình dữ liệu YANG và hỗ trợ giao dịch cấu hình **atomic-commit / rollback** đa thiết bị
> C. SNMP chỉ dùng để cấu hình, không dùng để đọc thông số MIB
> D. YANG là giao thức thay thế cho TCP ở tầng giao vận

> [!success]- 📌 Đáp án: **B**
> NETCONF/YANG ra đời để giải quyết bài toán quản lý cấu hình đồng bộ đa thiết bị qua RPC XML trên TLS/SSH với mô hình dữ liệu YANG.

---

## 🔴 Phần C – Bài tập Tính toán & Phân tích

### BT1. Chạy tay thuật toán Dijkstra (Link-State)

> [!question] Đề bài
> Cho đồ thị mạng gồm 6 nút $\{u, v, w, x, y, z\}$ với chi phí các liên kết trực tiếp:
> - $(u, v)=2,\; (u, w)=5,\; (u, x)=1$
> - $(v, w)=3,\; (v, x)=2$
> - $(w, x)=3,\; (w, y)=1,\; (w, z)=5$
> - $(x, y)=1,\; (y, z)=2$
>
> Hãy lập bảng các bước chạy thuật toán **Dijkstra** từ nút nguồn $u$ để tìm đường đi ngắn nhất và dựng **bảng chuyển tiếp (Forwarding Table)** tại nút $u$.

> [!success]- 📌 Lời giải chi tiết
>
> | Bước | $N'$ | $D(v),p(v)$ | $D(w),p(w)$ | $D(x),p(x)$ | $D(y),p(y)$ | $D(z),p(z)$ |
> | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
> | `0` | $u$ | $2,u$ | $5,u$ | **$1,u$** | $\infty$ | $\infty$ |
> | `1` | $ux$ | $2,u$ | $4,x$ | — | **$2,x$** | $\infty$ |
> | `2` | $uxy$ | **$2,u$** | $3,y$ | — | — | $4,y$ |
> | `3` | $uxyv$ | — | **$3,y$** | — | — | $4,y$ |
> | `4` | $uxyvw$ | — | — | — | — | **$4,y$** |
> | `5` | $uxyvwz$ | — | — | — | — | — |
>
> *(Giải thích bước 1: chọn $x$ vì $D(x)=1$ min; cập nhật $D(w)=\min(5, 1+3)=4,x$, $D(v)=\min(2, 1+2)=2,u$, $D(y)=\min(\infty, 1+1)=2,x$. Bước 2: chọn $y$ (hoặc $v$ tùy quy ước hòa), cập nhật $D(w)=\min(4, 2+1)=3,y$, $D(z)=2+2=4,y$).*
>
> **Bảng chuyển tiếp tại $u$:**
> - Đích $v \to$ cổng nối $(u, v)$ (chi phí `2`)
> - Đích $x \to$ cổng nối $(u, x)$ (chi phí `1`)
> - Đích $y \to$ cổng nối $(u, x)$ (qua $x$, chi phí `2`)
> - Đích $w \to$ cổng nối $(u, x)$ (qua $x \to y \to w$, chi phí `3`)
> - Đích $z \to$ cổng nối $(u, x)$ (qua $x \to y \to z$, chi phí `4`)

---

### BT2. Cập nhật Distance-Vector & Poisoned Reverse

> [!question] Đề bài
> Xét tam giác 3 nút $x, y, z$ với chi phí ban đầu $c_{x,y} = 4$, $c_{y,z} = 1$, $c_{x,z} = 50$.
> 1. Xác định đường đi ngắn nhất từ $y$ và $z$ tới $x$ ở trạng thái hội tụ ban đầu.
> 2. Giả sử liên kết $(x, y)$ bị đứt hoàn toàn ($c_{x,y} = \infty$). Mô tả quá trình xảy ra ở $y$ và $z$ **khi KHÔNG dùng** Poisoned Reverse và **khi CÓ dùng** Poisoned Reverse!

> [!success]- 📌 Lời giải chi tiết
> 1. **Trạng thái hội tụ ban đầu:**
>    - $D_y(x) = 4$ (đi trực tiếp $y \to x$), $D_z(x) = \min(50, 1 + 4) = 5$ (đi qua $y$).
> 2. **Khi $c_{x,y} \to \infty$:**
>    - **KHÔNG dùng Poisoned Reverse:** Trước khi đứt link, $y$ nhớ rằng $z$ từng báo $D_z(x) = 5$. Khi thấy $c_{x,y}=\infty$, $y$ tính lại $D_y(x) = \min(\infty, 1 + 5) = 6$ (tưởng đi vòng qua $z$!) và báo $D_y(x)=6$ cho $z$. Tiếp theo $z$ thấy $y$ tăng từ $4$ lên $6$ $\implies z$ sửa $D_z(x) = \min(50, 1 + 6) = 7$ và báo lại cho $y$... Cứ thế lặp tăng dần đến `50` (**Count-to-Infinity** mất hơn 40 bước!).
>    - **CÓ dùng Poisoned Reverse:** Vì trước đó $z$ đi tới $x$ qua $y$, nên $z$ đã báo cho $y$ giá trị giả $D_z(x) = \infty$. Khi link $(x, y)$ đứt, $y$ tính $D_y(x) = \min(\infty, 1 + \infty) = \infty$ ngay lập tức và báo cho $z$ rằng $D_y(x) = \infty$. $z$ nhận tin liền chuyển ngay sang đường trực tiếp $c_{z,x} = 50$ và báo lại (chỉ tốn vài bước)!

---

### BT3. Quyết định tuyến BGP & Hot-Potato Routing

> [!question] Đề bài
> Router `2d` nằm trong `AS2` nhận qua `iBGP` thông tin có 2 cửa ra cùng tới được mạng đích `X`:
> - Tuyến 1 qua gateway `2a`: `AS-PATH = [AS1, AS4, AS5]`, `LocalPref = 100`, chi phí nội bộ OSPF từ `2d` tới `2a` là `15`.
> - Tuyến 2 qua gateway `2c`: `AS-PATH = [AS3, AS5]`, `LocalPref = 100`, chi phí nội bộ OSPF từ `2d` tới `2c` là `40`.
>
> 1. Trong trường hợp trên, `2d` chọn tuyến nào? Tại sao?
> 2. Nếu tuyến 2 thực chất có `AS-PATH = [AS1, AS3, AS5]` (cùng độ dài `AS-PATH = 3` như Tuyến 1), `2d` sẽ chọn tuyến nào theo cơ chế **Hot-Potato Routing**?

> [!success]- 📌 Lời giải chi tiết
> 1. Cả hai tuyến có cùng `LocalPref = 100`. Bước kiểm tra kế tiếp là độ dài `AS-PATH`: Tuyến 2 có `2` bước AS (`AS3, AS5`), ngắn hơn Tuyến 1 (`3` bước AS). Vì vậy **`2d` chọn Tuyến 2 qua `2c`** (bất chấp chi phí nội bộ `40 > 15`).
> 2. Khi cả `LocalPref` (`100`) và độ dài `AS-PATH` (`3` bước) đều **bằng nhau**, BGP áp dụng **Hot-Potato Routing**: chọn `NEXT-HOP` có chi phí OSPF nội bộ nhỏ hơn. Vì `cost(2d -> 2a) = 15 < cost(2d -> 2c) = 40`, **`2d` sẽ chọn Tuyến 1 qua `2a`**.

---
📚 *Giáo trình: Computer Networking: A Top-Down Approach, 8th ed. – Kurose & Ross*

---

## Điều hướng
up:: [[Mạng máy tính MOC]]
prev:: [[C4 – Câu hỏi ôn tập]]
next:: [[C6 – Câu hỏi ôn tập]]
