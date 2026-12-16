---
tags:
  - database
  - csdl
  - security
  - nosql
  - olap
  - distributed-db
  - cap-theorem
---

# Chương 8 — Bảo mật CSDL, Kho dữ liệu (OLAP), NoSQL & CSDL Phân tán

> [!abstract] Mục tiêu chương 8
> - Nắm các mô hình kiểm soát truy cập CSDL (**DAC, MAC, RBAC**), mã hóa dữ liệu và bảo vệ toàn vẹn.
> - Phân biệt **OLTP** vs **OLAP**, thiết kế **Star Schema** vs **Snowflake Schema** và các phép phân tích đa chiều (*Roll-up, Drill-down, Slice, Dice*).
> - Hiểu **4 dòng CSDL NoSQL** (*Key-Value, Document, Wide-Column, Graph*) và tiêu chí chọn SQL vs NoSQL.
> - Nắm kiến trúc **CSDL Phân tán** (Phân mảnh, Nhân bản), **Định lý CAP**, **PACELC**, **BASE vs ACID**, và giao thức **Two-Phase Commit (2PC)**.

← Trước đó: [[Chương 7 - Giao dịch (Transaction), Điều khiển Đồng thời và Phục hồi Sự cố]] | Tiếp theo → [[Sổ tay ôn thi - Cơ sở dữ liệu]]

---

## 1. Bảo mật & Kiểm soát Truy cập CSDL (Database Security)

| Cơ chế kiểm soát | Nguyên tắc hoạt động | Ứng dụng trong DBMS |
|---|---|---|
| **DAC** *(Discretionary Access Control)* | Chủ sở hữu đối tượng tự quyết định cấp/thu hồi quyền cho người khác (`GRANT` / `REVOKE`, kèm `WITH GRANT OPTION`). | Chuẩn SQL thông thường trên bảng, cột, view |
| **RBAC** *(Role-Based Access Control)* | Gán quyền vào **Vai trò (Role)** (vd `role_giangvien`, `role_ketoan`) rồi gán User vào Role $\to$ dễ quản trị hàng nghìn user. | Hệ thống doanh nghiệp hiện đại (PostgreSQL, Oracle) |
| **MAC** *(Mandatory Access Control)* | Dựa trên nhãn bảo mật phân cấp (*Top Secret > Secret > Confidential > Unclassified*) theo mô hình **Bell–LaPadula** (*No Read Up, No Write Down*). | Chính phủ, quân đội, dữ liệu tuyệt mật |
| **Row-Level Security (RLS)** | Gắn chính sách lọc tự động ở cấp từng dòng (vd `WHERE MaSV = current_user_id()`). | Hệ thống SaaS đa khách hàng (*Multi-tenant*) |

- **Các lớp bảo vệ bổ sung:** Mã hóa khi lưu trữ (*TDE — Transparent Data Encryption*), mã hóa đường truyền (TLS), băm mật khẩu người dùng bằng `Argon2id` / `bcrypt` + Salt, ghi vết **Database Auditing**, và phòng chống SQL Injection bằng **Prepared Statements**.

---

## 2. Kho dữ liệu (Data Warehouse) & Phân tích OLAP

| Tiêu chí | OLTP *(Online Transaction Processing)* | OLAP *(Online Analytical Processing)* |
|---|---|---|
| **Mục đích** | Xử lý giao dịch nghiệp vụ hàng ngày (mua hàng, chuyển khoản) | Phân tích dữ liệu lịch sử, ra quyết định kinh doanh (BI) |
| **Đặc điểm truy vấn** | Ngắn, chạm ít dòng (`SELECT/INSERT/UPDATE` theo `PK`), đồng thời cực cao | Quét hàng triệu dòng, nhiều `JOIN`, `GROUP BY`, hàm tổng hợp |
| **Chuẩn hóa** | Chuẩn hóa cao (**3NF / BCNF**) để tránh bất thường ghi | Phi chuẩn hóa có chủ đích (**Star / Snowflake Schema**) để đọc nhanh |
| **Lưu trữ tối ưu** | Row-oriented (InnoDB, PostgreSQL) | Columnar / Column-oriented (ClickHouse, BigQuery, Redshift) |

### Mô hình Đa chiều (Multidimensional Data Model)
- **Fact Table (Bảng sự kiện):** nằm ở trung tâm, chứa các **số đo (Measures)** (vd `SoLuong`, `DoanhThu`) và các khóa ngoại trỏ ra các chiều.
- **Dimension Tables (Bảng chiều):** mô tả ngữ cảnh (vd `Dim_Time`, `Dim_Product`, `Dim_Store`, `Dim_Customer`).
- **Star Schema vs Snowflake Schema:**
  - **Star Schema:** các bảng chiều để phẳng (không chuẩn hóa hết $\implies$ ít `JOIN`, truy vấn nhanh nhất).
  - **Snowflake Schema:** chuẩn hóa tiếp các bảng chiều thành nhánh phụ $\to$ tiết kiệm dung lượng nhưng nhiều `JOIN` hơn.
- **Phép toán OLAP Cube:** **Roll-up** (gộp lên cấp cao hơn, vd Ngày $\to$ Tháng $\to$ Năm), **Drill-down** (chi tiết xuống cấp thấp hơn), **Slice** (cắt 1 lát theo 1 chiều), **Dice** (lọc hình hộp con theo nhiều chiều), **Pivot** (xoay trục hiển thị).

---

## 3. Cơ sở dữ liệu NoSQL (Not Only SQL)

Khi dữ liệu phi cấu trúc/thay đổi liên tục (*schema-less*) hoặc cần mở rộng ngang (*horizontal scaling*) khổng lồ (trong khi RDBMS hiện đại vẫn xử lý tốt bán cấu trúc cục bộ bằng `JSONB` + `GIN` xem ở [[Chương 4 - Ngôn ngữ SQL Toàn diện (DDL, DML, Truy vấn và Lập trình DB)]]):

| Dòng NoSQL | Mô hình lưu trữ | Hệ CSDL tiêu biểu | Khi nào nên dùng? |
|---|---|---|---|
| **1. Key–Value** | Từ điển cực nhanh `Key -> Value` (blob/JSON) | Redis, DynamoDB (KV mode) | Cache phiên đăng nhập, giỏ hàng, bảng xếp hạng real-time |
| **2. Document** | Tài liệu tự mô tả dạng JSON / BSON lồng nhau | MongoDB, CouchDB | Catalog sản phẩm đa thuộc tính, CMS, hồ sơ người dùng linh hoạt |
| **3. Wide-Column** | Nhóm cột động theo hàng (`RowKey -> Column Families`) | Apache Cassandra, HBase | Dữ liệu chuỗi thời gian IoT, log ghi tốc độ cực cao |
| **4. Graph** | Đỉnh (Nodes) + Cạnh có hướng/thuộc tính (Edges) | Neo4j | Mạng xã hội, gợi ý bạn bè, phát hiện gian lận vòng tròn |

---

## 4. CSDL Phân tán, Định lý CAP & Giao thức 2PC

### 4.1. Phân mảnh (Fragmentation / Sharding) & Nhân bản (Replication)
- **Horizontal Fragmentation (Sharding):** chia các **dòng** sang nhiều máy chủ khác nhau (vd khách miền Bắc $\to$ Shard 1, miền Nam $\to$ Shard 2).
- **Vertical Fragmentation:** chia các **cột** (cần giữ `PK` ở mọi mảnh để nối lại).
- **Replication:** sao chép dữ liệu sang nhiều nút (*Leader–Follower* hoặc *Multi-Leader*) để tăng khả năng chịu lỗi và tốc độ đọc.

### 4.2. Định lý CAP (Brewer) & PACELC

```mermaid
flowchart TB
    P["Khi xảy ra Partition (P — Đứt mạng giữa các node)"] --> C["Chọn CP (Consistency): Từ chối phục vụ tạm thời nếu node không đồng bộ"]
    P --> A["Chọn AP (Availability): Mọi node vẫn trả lời (có thể đọc dữ liệu hơi cũ)"]
```

- **Định lý CAP:** Một hệ thống dữ liệu phân tán khi xảy ra **chia cắt mạng (P — Partition Tolerance)** chỉ có thể đảm bảo tối đa một trong hai tính chất còn lại:
  - **C (Consistency — Tính nhất quán tuyến tính):** mọi phép đọc luôn nhận được dữ liệu ghi mới nhất.
  - **A (Availability — Tính sẵn sàng):** mọi yêu cầu tới nút còn sống đều nhận được phản hồi hợp lệ.
  - *(Vì lỗi mạng P chắc chắn xảy ra trong thực tế phân tán $\implies$ hệ thống buộc chọn giữa **CP** hoặc **AP**).*
- **PACELC (mở rộng CAP):** Nếu có Partition (`P`), chọn `A` hay `C`; **Else (`E`)** khi mạng bình thường, đánh đổi giữa **Latency (`L`)** và **Consistency (`C`)**.
- **Mô hình BASE (thường ở hệ AP):** *Basically Available, Soft state, Eventual consistency* (nhất quán cuối cùng — trái ngược **ACID** chặt chẽ).

### 4.3. Giao thức Cam kết Hai Pha (2PC — Two-Phase Commit)
Để đảm bảo tính nguyên tử (Atomicity) cho một giao dịch phân tán trải dài trên nhiều máy (*Participants* do 1 *Coordinator* điều phối):
1. **Pha 1 — Prepare / Voting:** Coordinator hỏi mọi Participant *"Sẵn sàng commit chưa?"*. Mỗi nút ghi log cục bộ rồi trả lời `YES` hoặc `NO`.
2. **Pha 2 — Commit / Abort:**
   - Nếu **100% trả lời `YES`**: Coordinator ghi log `COMMIT`, gửi lệnh `COMMIT` tới tất cả các nút.
   - Nếu **chỉ cần 1 nút trả lời `NO` (hoặc timeout)**: Coordinator gửi lệnh `ABORT` tới toàn bộ các nút để rollback đồng loạt.
- *Nhược điểm kinh điển của 2PC:* là giao thức **Blocking** — nếu Coordinator bị sập sau khi các Participant đã vote `YES`, các Participant phải giữ khóa và chờ vô thời hạn cho đến khi Coordinator sống lại! (Giải quyết bằng các giao thức đồng thuận **Paxos / Raft**).

---

## Câu hỏi tự kiểm tra nhanh

1. Vì sao trong kho dữ liệu **OLAP** người ta thường thiết kế **Star Schema** (chấp nhận dư thừa ở bảng chiều) thay vì chuẩn hóa triệt để lên BCNF như hệ **OLTP**?
2. Giải thích vì sao một hệ thống CSDL phân tán qua nhiều trung tâm dữ liệu không thể đạt đồng thời cả 3 chữ cái **C, A, P** khi mạng giữa các trung tâm bị đứt.
3. Trong giao thức **2PC**, điều gì xảy ra nếu 1 trong 3 nút tham gia trả lời `NO` ở Pha 1?
