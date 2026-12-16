---
tags:
  - database
  - csdl
  - moc
  - sql
  - vnu-uet
course: INT2211 — Cơ sở dữ liệu (Database Systems)
references:
  - Silberschatz, Korth, Sudarshan — Database System Concepts (7th Ed.)
  - Elmasri, Navathe — Fundamentals of Database Systems (7th Ed.)
  - Ramakrishnan, Gehrke — Database Management Systems (3rd Ed.)
---

# MOC — Cơ sở dữ liệu (Database Systems)

> [!abstract] Tổng quan hệ thống kiến thức
> Hệ thống ghi chú **Cơ sở dữ liệu** bao phủ trọn vẹn cả **nền tảng lý thuyết thiết kế**, **thực hành ngôn ngữ SQL**, **kiến trúc lõi bên trong Hệ quản trị CSDL (DBMS Internals)** lẫn **các mô hình dữ liệu hiện đại (OLAP, NoSQL, CSDL Phân tán)** — bám sát chương trình Đại học (`INT2211` VNU-UET) và bộ 3 giáo trình kinh điển (Silberschatz–Korth, Elmasri–Navathe, Ramakrishnan–Gehrke).

---

## Bản đồ tổng thể môn học

```mermaid
flowchart TD
    Root["Cơ sở dữ liệu (Database Systems)"] --> P1["Phần I: Thiết kế & Mô hình hóa"]
    Root --> P2["Phần II: Ngôn ngữ & Chuẩn hóa"]
    Root --> P3["Phần III: Lõi DBMS Internals"]
    Root --> P4["Phần IV: Mở rộng & Thực chiến"]

    P1 --> C1["[[Chương 1 - Tổng quan Hệ cơ sở dữ liệu và Kiến trúc DBMS]]"]
    P1 --> C2["[[Chương 2 - Mô hình Thực thể - Kết hợp (ER và EER)]]"]
    P1 --> C3["[[Chương 3 - Mô hình Quan hệ, Đại số Quan hệ và Phép tính Quan hệ]]"]

    P2 --> C4["[[Chương 4 - Ngôn ngữ SQL Toàn diện (DDL, DML, Truy vấn và Lập trình DB)]]"]
    P2 --> C5["[[Chương 5 - Phụ thuộc hàm, Bao đóng và Chuẩn hóa Dữ liệu (1NF - BCNF - 4NF)]]"]

    P3 --> C6["[[Chương 6 - Lưu trữ Vật lý, Chỉ mục (B+ Tree, Hashing) và Tối ưu hóa Truy vấn]]"]
    P3 --> C7["[[Chương 7 - Giao dịch (Transaction), Điều khiển Đồng thời và Phục hồi Sự cố]]"]

    P4 --> C8["[[Chương 8 - Bảo mật CSDL, NoSQL, Kho dữ liệu và CSDL Phân tán]]"]
    P4 --> ST["[[Sổ tay ôn thi - Cơ sở dữ liệu]]"]
    P4 --> BT["[[Bài tập tiêu biểu - Cơ sở dữ liệu]]"]
```

---

## Mục lục chi tiết theo phần

### Phần I — Tổng quan, Mô hình hóa Khái niệm & Nền tảng Quan hệ
| Chương | Trọng tâm kiến thức |
|---|---|
| [[Chương 1 - Tổng quan Hệ cơ sở dữ liệu và Kiến trúc DBMS]] | Dữ liệu vs DBMS, Kiến trúc 3 mức ANSI-SPARC, Độc lập dữ liệu logic/vật lý, Mô hình dữ liệu, DDL/DML/DCL/TCL, Kiến trúc bên trong DBMS |
| [[Chương 2 - Mô hình Thực thể - Kết hợp (ER và EER)]] | Thực thể mạnh/yếu, Thuộc tính, Mối kết hợp (Bản số, Tham gia), EER (Kế thừa, Disjoint/Overlapping, Total/Partial, Aggregation), Quy tắc chuyển ER/EER sang Quan hệ |
| [[Chương 3 - Mô hình Quan hệ, Đại số Quan hệ và Phép tính Quan hệ]] | Khóa (Superkey, Candidate, PK, FK), Ràng buộc toàn vẹn, 5 phép Đại số quan hệ cơ bản + Join + **Phép chia ($\div$)**, Logic 3 giá trị `NULL`, Phép tính Quan hệ (TRC & DRC) |

### Phần II — Ngôn ngữ SQL & Lý thuyết Thiết kế CSDL Quan hệ
| Chương | Trọng tâm kiến thức |
|---|---|
| [[Chương 4 - Ngôn ngữ SQL Toàn diện (DDL, DML, Truy vấn và Lập trình DB)]] | DDL/DML, Thứ tự thực thi `SELECT`, `JOIN`s, `GROUP BY`/`HAVING`, Subqueries (`EXISTS`/`NOT EXISTS` viết phép chia), CTE đệ quy, Window Functions, View, Procedure/Cursor, Trigger, ORM & N+1, JSONB/GIN, DCL & SQL Injection |
| [[Chương 5 - Phụ thuộc hàm, Bao đóng và Chuẩn hóa Dữ liệu (1NF - BCNF - 4NF)]] | Bất thường dữ liệu, Tiên đề Armstrong, Bao đóng $X^+$, Tìm mọi Khóa dự tuyển, Phủ tối thiểu $F_c$, Bảo toàn thông tin (Chase) & Bảo toàn phụ thuộc, 1NF $\to$ 2NF $\to$ 3NF $\to$ BCNF $\to$ 4NF/5NF, Denormalization |

### Phần III — Lưu trữ, Tối ưu hóa Truy vấn & Giao dịch (DBMS Internals)
| Chương | Trọng tâm kiến thức |
|---|---|
| [[Chương 6 - Lưu trữ Vật lý, Chỉ mục (B+ Tree, Hashing) và Tối ưu hóa Truy vấn]] | Page/Buffer Manager, **RAID (0, 1, 5, 10)**, Primary vs Secondary Index, **B+ Tree** (tách/trộn), Hashing, **Bitmap & R-Tree**, External Merge-Sort, Join Algorithms, Cost-based Query Optimization |
| [[Chương 7 - Giao dịch (Transaction), Điều khiển Đồng thời và Phục hồi Sự cố]] | **ACID**, Conflict vs View Serializability, Đồ thị ưu tiên, Dirty/Non-repeatable/Phantom Read, 4 mức cô lập SQL, 2PL/Strict 2PL/Deadlock, **Khóa đa cấp `IS/IX/SIX`**, **Timestamp/OCC/MVCC**, WAL & **ARIES** |

### Phần IV — Bảo mật, CSDL Hiện đại & Ôn thi Thực chiến
| Tài liệu | Trọng tâm kiến thức |
|---|---|
| [[Chương 8 - Bảo mật CSDL, NoSQL, Kho dữ liệu và CSDL Phân tán]] | DAC/MAC/RBAC, OLTP vs OLAP, Star/Snowflake Schema, 4 dòng NoSQL (Key-Value, Document, Wide-Column, Graph), Phân mảnh & Nhân bản, **Định lý CAP**, PACELC & **2PC** |
| [[Sổ tay ôn thi - Cơ sở dữ liệu]] | Bảng tổng hợp quy tắc chuyển ER $\to$ Quan hệ, Phép chia $\div$, Chuẩn hóa 1NF–4NF, Chi phí Join, Isolation Levels, ACID/ARIES và Top 10 bẫy thi kinh điển |
| [[Bài tập tiêu biểu - Cơ sở dữ liệu]] | 12 bài tập tự luận & SQL tiêu biểu phủ trọn các dạng bài thiết kế, truy vấn, chuẩn hóa, B+ Tree, Join cost, Giao dịch & ARIES (kèm đáp án gấp gọn) |

---

## Lộ trình học & Ôn tập đề xuất

1. **Chặng 1 — Thiết kế & Truy vấn (Chương 1 $\to$ Chương 4):** Vẽ thạo sơ đồ ER/EER $\to$ ánh xạ thành bảng chuẩn có khóa ngoại $\to$ viết thành thạo Đại số quan hệ (đặc biệt là Join & Phép chia $\div$) và SQL (`GROUP BY`, `HAVING`, `NOT EXISTS`, Window Functions).
2. **Chặng 2 — Lý thuyết Chuẩn hóa (Chương 5):** Luyện tay nhuần nhuyễn: tìm $X^+$, tìm tất cả Candidate Keys (phương pháp L–R–LR–N), rút gọn Phủ tối thiểu $F_c$, tách bảng về 3NF (đủ cả lossless & dependency preserving) và BCNF (lossless).
3. **Chặng 3 — Lõi DBMS & Mở rộng (Chương 6 $\to$ Chương 8):** Nắm cấu trúc B+ Tree, tính I/O cho Sort-Merge/Hash Join, vẽ Đồ thị ưu tiên kiểm tra Conflict Serializability, hiểu 2PL/MVCC/ARIES, OLAP/CAP/NoSQL — sau đó giải trọn 12 bài trong [[Bài tập tiêu biểu - Cơ sở dữ liệu]].
