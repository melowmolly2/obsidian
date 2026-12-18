---
tags:
  - database
  - csdl
  - sql
  - window-functions
  - trigger
  - view
---

# Chương 4 — Ngôn ngữ SQL Toàn diện (DDL, DML, Truy vấn & Lập trình DB)

> [!abstract] Mục tiêu chương 4
> - Viết chuẩn xác các lệnh **DDL** (tạo bảng, khóa ngoại `ON DELETE`/`ON UPDATE`, `CHECK`) và **DML** (`INSERT`, `UPDATE`, `DELETE`).
> - Hiểu đúng **Thứ tự thực thi logic** của câu truy vấn `SELECT` (khác hoàn toàn thứ tự gõ câu lệnh!).
> - Thành thạo **JOIN**, **`GROUP BY` / `HAVING`**, **Subquery**, **`EXISTS` / `NOT EXISTS` (cài đặt Phép chia $\div$ trong SQL)**, **CTE đệ quy**, và **Window Functions**.
> - Nắm cách tạo & bẫy sử dụng **`VIEW`**, **`STORED PROCEDURE`**, **`TRIGGER`**, **`DCL`** và phòng chống **SQL Injection**.

← Trước đó: [[Chương 3 - Mô hình Quan hệ, Đại số Quan hệ và Phép tính Quan hệ]] | Tiếp theo → [[Chương 5 - Phụ thuộc hàm, Bao đóng và Chuẩn hóa Dữ liệu (1NF - BCNF - 4NF)]]

---

## 1. DDL & Ràng buộc Toàn vẹn (Data Definition Language)

```sql
CREATE TABLE Khoa (
    MaKhoa  VARCHAR(10) PRIMARY KEY,
    TenKhoa NVARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE SinhVien (
    MaSV     CHAR(8) PRIMARY KEY,
    HoTen    NVARCHAR(100) NOT NULL,
    NgaySinh DATE,
    GPA      DECIMAL(3, 2) CHECK (GPA >= 0.0 AND GPA <= 4.0),
    MaKhoa   VARCHAR(10) NOT NULL,
    CONSTRAINT fk_sv_khoa FOREIGN KEY (MaKhoa)
        REFERENCES Khoa(MaKhoa)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);
```

- **Các hành động tham chiếu trên `FOREIGN KEY`:**
  - `RESTRICT` / `NO ACTION`: chặn xóa/sửa bản ghi cha nếu vẫn còn con trỏ tới.
  - `CASCADE`: xóa/cập nhật cha sẽ tự động xóa/cập nhật toàn bộ dòng con tương ứng.
  - `SET NULL` / `SET DEFAULT`: gán `FK` ở bảng con về `NULL` hoặc giá trị mặc định.
- **Sửa/xóa bảng:** `ALTER TABLE ... ADD/DROP/MODIFY COLUMN ...`, `DROP TABLE` (xóa cả cấu trúc), `TRUNCATE TABLE` (xóa sạch dữ liệu nhanh, giữ nguyên cấu trúc bảng).

---

## 2. DML & Thứ tự Thực thi Logic của `SELECT`

### 2.1. Thao tác dữ liệu (DML)
```sql
INSERT INTO Khoa (MaKhoa, TenKhoa) VALUES ('CNTT', N'Công nghệ thông tin');
UPDATE SinhVien SET GPA = GPA + 0.1 WHERE MaKhoa = 'CNTT' AND GPA <= 3.9;
DELETE FROM SinhVien WHERE MaSV = '23020001';
```

### 2.2. Thứ tự gõ lệnh vs Thứ tự thực thi logic bên trong SQL Engine

> [!important] Quy tắc vàng viết SQL không sai phạm vi biến!
> Thứ tự gõ: `SELECT` $\to$ `FROM` $\to$ `WHERE` $\to$ `GROUP BY` $\to$ `HAVING` $\to$ `ORDER BY` $\to$ `LIMIT`  
> **Thứ tự thực thi thực tế của hệ quản trị CSDL:**
> 1. **`FROM` / `JOIN`:** lấy tích Đề-các và lọc điều kiện ghép `ON`.
> 2. **`WHERE`:** lọc từng dòng thô *(chưa tồn tại alias ở `SELECT` và **chưa được dùng** hàm tổng hợp `SUM`/`COUNT`!)*.
> 3. **`GROUP BY`:** gom nhóm các dòng còn lại.
> 4. **`HAVING`:** lọc trên từng **nhóm** *(dùng được hàm tổng hợp như `HAVING COUNT(*) >= 3`)*.
> 5. **`SELECT` & Window Functions:** tính biểu thức cột, gán alias; sau đó **`DISTINCT`** khử trùng.
> 6. **`ORDER BY`:** sắp xếp kết quả cuối cùng *(dùng được alias vừa đặt ở `SELECT`)*.
> 7. **`LIMIT / OFFSET` (hoặc `FETCH FIRST`):** cắt số dòng trả về.

> [!warning] Ba lỗi SQL kinh điển do quên thứ tự thực thi
> 1. Dùng `WHERE COUNT(*) > 2` thay vì `HAVING COUNT(*) > 2`.
> 2. Dùng alias đặt ở `SELECT` bên trong `WHERE` (ví dụ `SELECT GPA * 2.5 AS Diem10 ... WHERE Diem10 >= 8` $\to$ Lỗi!).
> 3. Kiểm tra NULL bằng `WHERE NgaySinh = NULL` (luôn trả về `UNKNOWN` $\to$ rỗng!). Phải viết `IS NULL` / `IS NOT NULL`.

---

## 3. JOIN, Phép Tập hợp & Truy vấn Lồng (Subqueries)

![[viz_csdl_sql_joins.png]]
*Sơ đồ Venn trực quan hóa 6 phép SQL JOIN thường gặp nhất.*

### 3.1. Các phép JOIN chuẩn ANSI SQL
- **`INNER JOIN`:** chỉ giữ các cặp dòng khớp điều kiện `ON`.
- **`LEFT [OUTER] JOIN`:** giữ *toàn bộ* dòng bảng trái; bên phải không khớp điền `NULL` *(Mẹo tìm "những ai KHÔNG tham gia": `LEFT JOIN ... WHERE B.PK IS NULL`)*.
- **`RIGHT [OUTER] JOIN` / `FULL [OUTER] JOIN`:** giữ bên phải / cả hai bên.
- **`CROSS JOIN`:** tích Đề-các $R \times S$.
- **`SELF JOIN`:** nối bảng với chính nó (bắt buộc dùng alias khác nhau, vd `NhanVien e JOIN NhanVien ql ON e.MaQL = ql.MaNV`).

### 3.2. Phép tập hợp & Subqueries
- `UNION` (gộp và khử trùng) vs **`UNION ALL`** (gộp giữ cả dòng trùng — nhanh hơn nhiều vì không sort/hash!), `INTERSECT`, `EXCEPT` (hoặc `MINUS` ở Oracle).
- **Subquery tương quan (Correlated) vs Không tương quan:**
  - *Không tương quan:* subquery chạy 1 lần độc lập (`WHERE GPA > (SELECT AVG(GPA) FROM SinhVien)`).
  - *Tương quan:* subquery tham chiếu cột của bảng ngoài (`WHERE EXISTS (...)`), chạy khái niệm cho từng dòng ngoài.
- **`IN` vs `EXISTS`:** cẩn thận với **`NOT IN`**! Nếu subquery của `NOT IN (...)` trả về dù chỉ **1 giá trị `NULL`**, toàn bộ biểu thức `x NOT IN (1, 2, NULL)` đánh giá thành `UNKNOWN` $\implies$ **trả về 0 dòng**! Luôn ưu tiên **`NOT EXISTS`** (an toàn với `NULL`).

### 3.3. Cài đặt Phép chia ($\div$) trong SQL bằng 2 lần `NOT EXISTS`

> [!tip] Mẫu câu SQL chuẩn giải bài toán "TẤT CẢ"
> **Đề bài:** Tìm `MaSV, HoTen` của sinh viên đã đăng ký **tất cả** các môn học do khoa `'CNTT'` mở.
>
> *Diễn giải logic:* Sinh viên $s$ học mọi môn CNTT $\iff$ **KHÔNG TỒN TẠI** môn CNTT $m$ nào mà sinh viên $s$ **KHÔNG** đăng ký!
> ```sql
> SELECT s.MaSV, s.HoTen
> FROM SinhVien s
> WHERE NOT EXISTS (
>     SELECT 1
>     FROM MonHoc m
>     WHERE m.MaKhoa = 'CNTT'
>       AND NOT EXISTS (
>           SELECT 1
>           FROM DangKy d
>           WHERE d.MaSV = s.MaSV AND d.MaMH = m.MaMH
>       )
> );
> ```
> *(Cách 2 dùng đếm: `GROUP BY` rồi `HAVING COUNT(DISTINCT d.MaMH) = (SELECT COUNT(*) FROM MonHoc WHERE MaKhoa = 'CNTT')` — ngắn gọn nhưng cẩn thận điều kiện lọc đúng tập môn CNTT ở bảng `DangKy` trước khi đếm!).*

---

## 4. SQL Hiện đại: CTE, Đệ quy & Window Functions

### 4.1. CTE (`WITH`) & CTE Đệ quy (Recursive CTE)
CTE giúp chia câu truy vấn phức tạp thành từng bước dễ đọc; **Recursive CTE** duyệt cây/đồ thị phân cấp (như cây nhân viên–sếp, đường đi đồ thị):
```sql
WITH RECURSIVE CayNhanSu AS (
    -- Anchor member (gốc)
    SELECT MaNV, HoTen, MaQL, 1 AS CapDo
    FROM NhanVien WHERE MaQL IS NULL
    UNION ALL
    -- Recursive member
    SELECT n.MaNV, n.HoTen, n.MaQL, c.CapDo + 1
    FROM NhanVien n
    JOIN CayNhanSu c ON n.MaQL = c.MaNV
)
SELECT * FROM CayNhanSu;
```

### 4.2. Window Functions (`OVER (...)`)
Khác `GROUP BY` (gộp nhiều dòng thành 1 dòng), **Window Function tính toán trên cửa sổ các dòng liên quan nhưng VẪN GIỮ NGUYÊN từng dòng chi tiết!**

```sql
SELECT
    MaKhoa, MaSV, HoTen, GPA,
    ROW_NUMBER() OVER (PARTITION BY MaKhoa ORDER BY GPA DESC) AS HangDuyNhat,
    RANK()       OVER (PARTITION BY MaKhoa ORDER BY GPA DESC) AS HangNhayCoc,
    DENSE_RANK() OVER (PARTITION BY MaKhoa ORDER BY GPA DESC) AS HangLienTuc,
    AVG(GPA)     OVER (PARTITION BY MaKhoa)                   AS DiemTB_Khoa
FROM SinhVien;
```
- **So sánh 3 hàm xếp hạng** cho dãy điểm `3.9, 3.9, 3.7`:
  - `ROW_NUMBER()`: `1, 2, 3`
  - `RANK()`: `1, 1, 3` *(nhảy qua số 2)*
  - `DENSE_RANK()`: `1, 1, 2` *(không nhảy số)*
- **`LAG(col, 1)` / `LEAD(col, 1)`:** lấy giá trị dòng trước / dòng sau trong cùng phân vùng (cực hữu ích tính tăng trưởng theo tháng).
- **Khung cửa sổ (Frame):** `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` (tính trung bình trượt 3 kỳ).

---

## 5. View, Stored Procedure, Trigger & Bảo mật SQL

### 5.1. `VIEW` & `MATERIALIZED VIEW`
- **Virtual View (`CREATE VIEW`):** chỉ lưu câu lệnh `SELECT` (như bảng ảo); giúp **bảo mật** (ẩn cột nhạy cảm) và **độc lập dữ liệu logic**. Không phải View nào cũng cập nhật (`INSERT/UPDATE`) được — chỉ cập nhật được khi ánh xạ 1-1 tới 1 bảng gốc không có `GROUP BY`, `DISTINCT`, hàm tổng hợp.
- **Materialized View:** lưu **dữ liệu thật** đã tính sẵn xuống đĩa để truy vấn báo cáo cực nhanh, nhưng cần làm mới (`REFRESH`) khi dữ liệu gốc đổi.

### 5.2. Stored Procedure, Function & Cursor
- **Stored Procedure (`CREATE PROCEDURE`):** khối lệnh SQL biên dịch sẵn lưu trong DBMS, nhận tham số `IN`, `OUT`, `INOUT`, hỗ trợ rẽ nhánh/vòng lặp/transaction (`COMMIT`/`ROLLBACK`) để gom nghiệp vụ phức tạp giảm số vòng gọi mạng (*round-trips*).
- **User-Defined Function (`CREATE FUNCTION`):** bắt buộc trả về 1 giá trị (hoặc bảng) và có thể gọi trực tiếp trong `SELECT` / `WHERE`.
- **Cursor (Con trỏ duyệt từng dòng):** khi logic bắt buộc xử lý tuần tự từng bản ghi thay vì theo tập hợp (`DECLARE cur CURSOR FOR SELECT ...; OPEN cur; FETCH ...; CLOSE cur;`). *(Lưu ý: Cursor chậm hơn xử lý tập hợp thuần SQL $\implies$ chỉ dùng khi thực sự cần!).*

```sql
CREATE PROCEDURE TangLuongPhong(IN p_MaPB VARCHAR(10), IN p_TyLe DECIMAL(4,2), OUT p_SoNV INT)
BEGIN
    UPDATE NhanVien SET Luong = Luong * (1 + p_TyLe) WHERE MaPB = p_MaPB;
    SELECT ROW_COUNT() INTO p_SoNV;
END;
```

### 5.3. `TRIGGER` (Hành động tự động theo sự kiện)
Kích hoạt tự động `BEFORE` hoặc `AFTER` các thao tác `INSERT`, `UPDATE`, `DELETE` ở cấp từng dòng (`FOR EACH ROW`, truy cập bản ghi **`OLD`** và **`NEW`**) hoặc cấp câu lệnh (`FOR EACH STATEMENT`).
- *Công dụng:* kiểm tra ràng buộc nghiệp vụ phức tạp vượt quá `CHECK`, tự động cập nhật cột tổng/tồn kho, ghi nhật ký kiểm toán (`Audit Log`). *(Cẩn thận vòng lặp trigger kích hoạt chéo vô hạn!)*.

### 5.4. Kết nối Ứng dụng (JDBC / ODBC / ORM) & Lỗi N+1 Queries
- **Driver chuẩn (JDBC / ODBC / psycopg2):** luồng chuẩn gồm *Mở Connection* (nên dùng **Connection Pool** như HikariCP để tái sử dụng kết nối đắt đỏ) $\to$ *PreparedStatement* $\to$ *ResultSet* $\to$ *Đóng tài nguyên*.
- **ORM (Hibernate, JPA, SQLAlchemy, Prisma) & Lỗi N+1 Queries:**
  - Nếu lấy $N$ phòng ban bằng $1$ truy vấn, rồi trong vòng lặp mỗi phòng ban ORM lại bắn thêm $1$ truy vấn `SELECT * FROM NhanVien WHERE MaPB = ?` (*Lazy Loading*) $\implies$ tổng **$N + 1$ truy vấn** làm sập hiệu năng!
  - **Cách khắc phục:** dùng **Eager Fetching (`JOIN FETCH`)** hoặc gom lô bằng `WHERE MaPB IN (...)`.

### 5.5. Dữ liệu Bán cấu trúc (`JSON` / `JSONB` & Chỉ mục `GIN`)
Các RDBMS hiện đại (PostgreSQL, MySQL 8) hỗ trợ lưu trường bán cấu trúc ngay trong cột quan hệ:
- **`JSON` vs `JSONB` (PostgreSQL):** `JSON` lưu nguyên văn bản text (chậm khi đọc), còn **`JSONB`** lưu dạng nhị phân đã phân tích sẵn $\implies$ hỗ trợ trích xuất nhanh (`data->>'email'`) và đánh **Chỉ mục đảo ngược `GIN`** (`CREATE INDEX idx_meta ON SanPham USING GIN (thuoc_tinh);`) giúp tìm kiếm thuộc tính lồng nhau cực nhanh!

### 5.6. Phân quyền (`DCL`) & Phòng chống SQL Injection
- **DCL:** `GRANT SELECT, UPDATE(GPA) ON SinhVien TO role_giangvien;`, thu hồi bằng `REVOKE ... FROM ...`.
- **SQL Injection:** xảy ra khi nối chuỗi trực tiếp input người dùng vào câu SQL (vd `' OR '1'='1`).
  - **Cách phòng chống triệt để:** luôn dùng **Parameterized Queries / Prepared Statements** (tách biệt mã lệnh SQL và tham số dữ liệu), kết hợp nguyên tắc quyền tối thiểu (*Least Privilege*).

---

## Câu hỏi tự kiểm tra nhanh

1. Viết 2 cách bằng SQL (`NOT EXISTS` và `GROUP BY / HAVING`) để tìm **khách hàng đã mua tất cả các sản phẩm thuộc danh mục `'Laptop'`**.
2. Giải thích vì sao `WHERE x NOT IN (SELECT y FROM T)` có thể trả về **rỗng hoàn toàn** nếu bảng `T` chứa dù chỉ 1 dòng có `y IS NULL`.
3. Khi cần xếp hạng top 3 sinh viên có điểm cao nhất **mỗi khoa** (nếu đồng hạng điểm thì cùng nhận danh hiệu), nên dùng `ROW_NUMBER()`, `RANK()` hay `DENSE_RANK()`? Tại sao?
