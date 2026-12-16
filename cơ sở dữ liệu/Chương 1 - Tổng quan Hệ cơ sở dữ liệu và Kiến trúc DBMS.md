---
tags:
  - database
  - csdl
  - dbms-architecture
  - ansi-sparc
---

# Chương 1 — Tổng quan Hệ cơ sở dữ liệu & Kiến trúc DBMS

> [!abstract] Mục tiêu chương 1
> - Phân biệt **Dữ liệu**, **Cơ sở dữ liệu (CSDL)** và **Hệ quản trị CSDL (DBMS)**.
> - Hiểu nhược điểm của hệ xử lý tập tin truyền thống và lý do ra đời DBMS.
> - Nắm chắc **Kiến trúc 3 mức ANSI-SPARC** và hai cấp độ **Độc lập dữ liệu** (*Logical* & *Physical Data Independence*).
> - Nắm các nhóm ngôn ngữ CSDL (**DDL, DML, DCL, TCL**) và các thành phần cốt lõi bên trong một DBMS.

← Quay lại [[MOC - Cơ sở dữ liệu]] | Tiếp theo → [[Chương 2 - Mô hình Thực thể - Kết hợp (ER và EER)]]

---

## 1. Từ Hệ tập tin truyền thống đến Hệ quản trị CSDL (DBMS)

- **Dữ liệu (Data):** các sự kiện thô được ghi nhận (con số, văn bản, ngày tháng).
- **Thông tin (Information):** dữ liệu đã được xử lý, đặt trong ngữ cảnh mang lại ý nghĩa ra quyết định.
- **Cơ sở dữ liệu (Database):** tập hợp dữ liệu có **tổ chức**, **liên quan logic với nhau**, phản ánh một thế giới thu nhỏ (*miniworld*) và phục vụ nhiều người dùng/ứng dụng.
- **Hệ quản trị CSDL (DBMS):** phần mềm trung gian (PostgreSQL, MySQL, Oracle, SQL Server...) giúp tạo lập, lưu trữ, truy vấn, bảo vệ và điều khiển truy cập đồng thời vào CSDL.

### Vì sao không lưu thẳng bằng file `.txt` / `.csv` riêng lẻ?
1. **Dư thừa & mâu thuẫn dữ liệu (Redundancy & Inconsistency):** thông tin sinh viên lặp lại ở phòng Đào tạo và Thư viện; sửa một nơi gây lệch pha (*update anomaly*).
2. **Khó truy cập linh hoạt:** mỗi câu hỏi mới lại phải viết lại chương trình đọc/lọc file mới.
3. **Cô lập dữ liệu (Data Isolation):** dữ liệu nằm rải rác nhiều định dạng khác nhau.
4. **Ràng buộc toàn vẹn (Integrity Problems):** khó ép các quy tắc nghiệp vụ (ví dụ điểm $\in [0, 10]$) đồng nhất ở mọi ứng dụng.
5. **Thiếu tính nguyên tử & đồng thời:** máy sập giữa lúc chuyển tiền gây mất tiền; hai người đặt cùng 1 vé máy bay dễ ghi đè nhau.
6. **Bảo mật kém:** khó phân quyền chi tiết tới từng bảng, từng cột hoặc từng dòng.

---

## 2. Kiến trúc 3 mức ANSI-SPARC & Độc lập dữ liệu

Mục tiêu tối thượng của kiến trúc 3 mức là **tách biệt góc nhìn người dùng khỏi cách lưu trữ vật lý trên đĩa**.

```mermaid
flowchart TB
    V1["Mức Ngoài (External / View Level): View A Sinh viên | View B Giảng viên"] --> C["Mức Khái niệm (Conceptual / Logical Level): Toàn bộ bảng, thuộc tính, quan hệ & ràng buộc"]
    C --> I["Mức Trong (Internal / Physical Level): Tổ chức tệp, Page/Block, B+ Tree, Hashing"]
```

| Mức kiến trúc | Nội dung mô tả | Ví dụ thực tế |
|---|---|---|
| **1. External Level (Mức ngoài / View)** | Che giấu phần không liên quan, chỉ hiện dữ liệu cần thiết theo vai trò từng nhóm người dùng | Sinh viên xem bảng điểm của riêng mình; Kế toán chỉ thấy học phí |
| **2. Conceptual Level (Mức khái niệm / Logic)** | Mô tả toàn bộ cấu trúc logic của CSDL (các bảng, kiểu dữ liệu, khóa, ràng buộc) mà không quan tâm lưu ở byte nào trên đĩa | Các bảng `Student`, `Course`, `Enrollment` và khóa ngoại |
| **3. Internal Level (Mức trong / Vật lý)** | Cấu trúc lưu trữ thực tế trên đĩa cứng/SSD, định dạng bản ghi, chỉ mục (`B+ Tree`), nén dữ liệu | Heap file, trang 8 KB, chỉ mục trên `student_id` |

> [!important] Hai tính chất Độc lập dữ liệu (Data Independence)
> 1. **Độc lập dữ liệu vật lý (Physical Data Independence):** thay đổi **mức trong** (vd: đổi từ lưu Heap sang thêm chỉ mục B+ Tree, đổi ổ đĩa/phân vùng) **không làm hỏng** lược đồ khái niệm và ứng dụng phía trên. *(Dễ đạt hơn).*
> 2. **Độc lập dữ liệu logic (Logical Data Independence):** thay đổi **mức khái niệm** (vd: thêm cột mới, tách 1 bảng thành 2 bảng rồi nối lại qua `VIEW`) **không làm hỏng** các chương trình ứng dụng đang dùng mức ngoài. *(Khó đạt hơn vì ứng dụng thường phụ thuộc cấu trúc bảng).*

### Lược đồ (Schema) vs Thể hiện (Instance)
- **Database Schema (Lược đồ):** thiết kế khung của CSDL (tên bảng, tên cột, kiểu dữ liệu) — tương tự *khai báo biến/kiểu* trong lập trình, ít thay đổi.
- **Database Instance / State (Thể hiện):** tập dữ liệu thực sự đang chứa trong CSDL tại một thời điểm cụ thể — thay đổi liên tục qua `INSERT`/`UPDATE`/`DELETE`.

---

## 3. Phân loại Mô hình dữ liệu & Ngôn ngữ CSDL

### Các nhóm mô hình dữ liệu chính
- **Mô hình khái niệm (Conceptual):** **ER / EER** (Thực thể – Kết hợp) — dùng giao tiếp với khách hàng và thiết kế ban đầu.
- **Mô hình biểu diễn / cài đặt (Representational):** **Mô hình Quan hệ (Relational)** — nền tảng của đa số RDBMS hiện đại (bảng gồm dòng và cột); ngoài ra có NoSQL (Document, Key-Value, Column-Family, Graph).
- **Mô hình vật lý (Physical):** mô tả khối đĩa, chỉ mục, đường dẫn truy cập.

### Bốn nhóm lệnh của SQL (Ngôn ngữ CSDL)
| Nhóm ngôn ngữ | Tên đầy đủ | Chức năng & Lệnh tiêu biểu |
|---|---|---|
| **DDL** *(Data Definition)* | Định nghĩa cấu trúc & ràng buộc | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` *(lưu siêu dữ liệu vào **Data Dictionary / System Catalog**)* |
| **DML** *(Data Manipulation)* | Đọc & thao tác dữ liệu | `SELECT` (DQL), `INSERT`, `UPDATE`, `DELETE`, `MERGE` |
| **DCL** *(Data Control)* | Phân quyền & bảo mật | `GRANT`, `REVOKE` |
| **TCL** *(Transaction Control)* | Quản lý giao dịch | `BEGIN`, `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

---

## 4. Kiến trúc tổng thể bên trong DBMS

Một DBMS hiện đại gồm hai khối động cơ phối hợp chặt chẽ:

1. **Bộ xử lý truy vấn (Query Processor):**
   - *DDL Interpreter:* ghi định nghĩa bảng/ràng buộc vào **Data Dictionary**.
   - *DML Compiler & Query Optimizer:* phân tích cú pháp SQL, chuyển thành Đại số quan hệ và chọn kế hoạch thực thi có chi phí I/O thấp nhất ([[Chương 6 - Lưu trữ Vật lý, Chỉ mục (B+ Tree, Hashing) và Tối ưu hóa Truy vấn]]).
   - *Query Evaluation Engine:* thực thi kế hoạch truy vấn vật lý.
2. **Bộ quản lý lưu trữ & Giao dịch (Storage & Transaction Manager):**
   - *File & Access Methods Manager:* quản lý cấp phát trang đĩa và chỉ mục.
   - *Buffer Manager:* đưa các trang dữ liệu (Pages) từ đĩa lên RAM và quyết định trang nào được giữ/ghi lại.
   - *Transaction, Lock & Recovery Manager:* đảm bảo tính **ACID**, chống xung đột đồng thời (Lock/MVCC) và phục hồi khi mất điện bằng nhật ký **WAL** ([[Chương 7 - Giao dịch (Transaction), Điều khiển Đồng thời và Phục hồi Sự cố]]).

---

## Câu hỏi tự kiểm tra nhanh

1. Phân biệt sự khác nhau giữa **Database Schema** và **Database Instance** bằng một ví dụ cụ thể trong hệ thống quản lý đào tạo.
2. Nếu quản trị viên CSDL (DBA) thêm một **B+ Tree Index** vào cột `email` để tìm kiếm nhanh hơn, điều này liên quan đến **Độc lập dữ liệu vật lý** hay **logic**? Giải thích.
3. Trong SQL, lệnh `CREATE TABLE` và `GRANT SELECT` lần lượt thuộc nhóm ngôn ngữ nào?
