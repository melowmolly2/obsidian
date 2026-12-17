---
tags:
  - database
  - csdl
  - er-diagram
  - eer
  - conceptual-design
---

# Chương 2 — Mô hình Thực thể – Kết hợp (ER & EER)

> [!abstract] Mục tiêu chương 2
> - Thiết kế được sơ đồ **ER** chuẩn: Thực thể mạnh/yếu, các loại Thuộc tính, Mối kết hợp (**Bậc, Bản số 1:1 / 1:N / M:N, Tham gia toàn phần / bộ phận**).
> - Hiểu **EER (Enhanced ER)**: Tổng quát hóa / Chuyên biệt hóa, Kế thừa, Ràng buộc **Disjoint (`d`) / Overlapping (`o`)**, **Total / Partial**, và **Aggregation**.
> - Thành thạo **Quy trình ánh xạ (Mapping) từ ER/EER sang Lược đồ Quan hệ** — dạng bài tự luận bắt buộc trong mọi đề thi CSDL.

← Trước đó: [[Chương 1 - Tổng quan Hệ cơ sở dữ liệu và Kiến trúc DBMS]] | Tiếp theo → [[Chương 3 - Mô hình Quan hệ, Đại số Quan hệ và Phép tính Quan hệ]]

---

## 1. Các thành phần cơ bản của Mô hình ER

### 1.1. Thực thể (Entity) & Tập thực thể (Entity Set)
- **Thực thể mạnh (Strong Entity):** tồn tại độc lập, có **Khóa chính (Key attribute)** riêng phân biệt duy nhất từng thực thể (ví dụ `SinhVien` có `MaSV`).
- **Thực thể yếu (Weak Entity — vẽ khung chữ nhật nét đôi):** sự tồn tại phụ thuộc hoàn toàn vào một **Thực thể chủ (Identifying/Owner Entity)** qua mối kết hợp xác định (*Identifying Relationship* — hình thoi nét đôi).
  - Thực thể yếu không có khóa chính đầy đủ mà chỉ có **Khóa bộ phận / Phân biệt (Partial Key / Discriminator — gạch chân nét đứt)**; khóa chính của nó = `(PK của Thực thể chủ, Partial Key)`.
  - *Ví dụ:* `PhongHoc(SoPhong)` phụ thuộc vào `ToaNha(MaToaNha)` $\implies$ khóa chính thực sự là `(MaToaNha, SoPhong)`.

### 1.2. Phân loại Thuộc tính (Attributes)
| Loại thuộc tính | Ý nghĩa & Ký hiệu ER | Ví dụ |
|---|---|---|
| **Đơn (Simple) vs Phức hợp (Composite)** | Đơn không chia nhỏ được; Phức hợp gồm nhiều thành phần con | `Tuoi` (đơn) vs `HoTen(Ho, TenDem, Ten)` (phức hợp) |
| **Đơn trị (Single-valued) vs Đa trị (Multivalued)** | Đa trị (elip nét đôi) cho phép 1 thực thể mang nhiều giá trị cùng lúc | `NgaySinh` (đơn trị) vs `SoDienThoai` (đa trị) |
| **Lưu trữ (Stored) vs Suy dẫn (Derived)** | Suy dẫn (elip nét đứt) tính được từ thuộc tính khác | `NgaySinh` (stored) $\to$ `Tuoi` (derived) |
| **Khóa (Key)** | Giá trị duy nhất cho mỗi thực thể (gạch chân nét liền) | `MaSV`, `CCCD` |

---

## 2. Mối kết hợp (Relationships) & Các ràng buộc

### 2.1. Bậc của mối kết hợp (Degree)
- **Bậc 1 (Unary / Recursive):** thực thể liên kết với chính tập thực thể đó (ví dụ `NhanVien --QuanLy--> NhanVien`, cần ghi rõ **Vai trò (Role)**: *người quản lý* vs *nhân viên*).
- **Bậc 2 (Binary):** phổ biến nhất, giữa 2 tập thực thể (ví dụ `SinhVien` — `DangKy` — `LopHocPhan`).
- **Bậc 3+ (Ternary):** 3 thực thể đồng thời tham gia một sự kiện không tách rời được (ví dụ `NhaCungCap` — `CungCap(SoLuong)` — `DuAn` — `VatTu`).

### 2.2. Bản số (Cardinality Ratio) & Ràng buộc tham gia (Participation)
Với mối kết hợp nhị phân giữa $A$ và $B$:
- **1 : 1 (Một–Một):** một thực thể $A$ liên kết tối đa 1 thực thể $B$ và ngược lại (vd: `NhanVien` — `QuanLy` — `PhongBan`).
- **1 : N (Một–Nhiều):** một $A$ liên kết nhiều $B$, nhưng một $B$ chỉ thuộc về tối đa một $A$ (vd: `Khoa` $1$ — $N$ `SinhVien`).
- **M : N (Nhiều–Nhiều):** một $A$ liên kết nhiều $B$ và ngược lại (vd: `SinhVien` $M$ — $N$ `MonHoc`, kèm thuộc tính mối kết hợp `Diem`).
- **Tham gia Toàn phần (Total / Mandatory — nét đôi $\texttt{==}$ hoặc `(1, ...)`):** *mọi* thực thể trong $A$ bắt buộc phải tham gia ít nhất 1 liên kết (vd: mọi `DonHang` đều phải thuộc về 1 `KhachHang`).
- **Tham gia Bộ phận (Partial / Optional — nét đơn `---` hoặc `(0, ...)`):** thực thể có thể tồn tại mà không tham gia liên kết (vd: một `NhanVien` có thể chưa làm trưởng phòng nào).

```mermaid
erDiagram
    KHOA ||--|{ SINH_VIEN : "co"
    SINH_VIEN ||--o{ DANG_KY : "thuc hien"
    MON_HOC ||--o{ DANG_KY : "duoc dang ky"
    NHAN_VIEN ||--o{ THAN_NHAN : "nuoi duong (yeu)"

    KHOA {
        string MaKhoa PK
        string TenKhoa
    }
    SINH_VIEN {
        string MaSV PK
        string HoTen
        string MaKhoa FK
    }
    DANG_KY {
        string MaSV PK,FK
        string MaMH PK,FK
        float Diem
    }
    MON_HOC {
        string MaMH PK
        string TenMH
        int SoTinChi
    }
    THAN_NHAN {
        string MaNV PK,FK
        string TenTN PK
        string QuanHe
    }
```

---

## 3. Mô hình ER Mở rộng (EER — Enhanced ER)

Khi hệ thống có các nhóm đối tượng chia sẻ thuộc tính chung nhưng vẫn có đặc thù riêng, EER bổ sung **Siêu lớp / Lớp con (Superclass / Subclass)**:

- **Chuyên biệt hóa (Specialization — Top-down):** chia lớp cha thành các lớp con dựa trên tính chất riêng (vd: `NhanVien` $\to$ `KySu`, `KeToan`, `ThuKy`).
- **Tổng quát hóa (Generalization — Bottom-up):** gom các thực thể giống nhau thành lớp cha chung (vd: `XeHoi`, `XeTai` $\to$ `PhuongTien`).
- **Tính kế thừa:** mọi thực thể lớp con tự động có toàn bộ thuộc tính và mối kết hợp của lớp cha.

### Hai cặp ràng buộc của phân cấp cha–con
1. **Ràng buộc rời rạc (Disjointness):**
   - **Disjoint (`d`):** một thực thể cha chỉ thuộc **tối đa 1** lớp con (vd: `HoaDon` chỉ là `TienMat` hoặc `ChuyenKhoan`).
   - **Overlapping (`o`):** một thực thể cha có thể đồng thời thuộc **nhiều** lớp con (vd: `NhanSu` vừa là `GiangVien` vừa là `NghienCuuVien`).
2. **Ràng buộc đầy đủ (Completeness):**
   - **Total (nét đôi):** *mọi* thực thể cha bắt buộc phải thuộc ít nhất 1 lớp con.
   - **Partial (nét đơn):** có thể tồn tại thực thể cha không thuộc lớp con nào.

- **Aggregation (Kết tập):** coi một mối kết hợp (cùng các thực thể tham gia nó) như một thực thể trừu tượng cấp cao để tiếp tục liên kết với thực thể khác (tránh vẽ mối kết hợp nối thẳng vào mối kết hợp khác).

---

## 4. Quy tắc Ánh xạ ER / EER sang Lược đồ Quan hệ (Chuẩn Elmasri–Navathe)

> [!important] Quy trình 7 bước chuẩn + 4 chiến lược EER (Rất hay ra thi!)

| Bước | Đối tượng ER / EER | Quy tắc chuyển thành Bảng (Quan hệ) |
|---|---|---|
| **B1** | **Thực thể mạnh $E$** | Tạo bảng $R$ chứa toàn bộ thuộc tính đơn (với thuộc tính phức hợp chỉ lấy các thuộc tính lá đơn thành phần). Chọn 1 khóa làm `PK`. |
| **B2** | **Thực thể yếu $W$** | Tạo bảng $R_W$ chứa thuộc tính của $W$ + **lấy `PK` của Thực thể chủ làm `FK`**. Khóa chính của $R_W$ là `(PK của Chủ, Partial Key của W)`. |
| **B3** | **Mối kết hợp `1:1`** | Không tạo bảng mới (trừ khi rất thưa). Đưa `PK` của bên này sang làm `FK` (kèm `UNIQUE`) ở bên kia — **ưu tiên đặt `FK` tại bên có tham gia Toàn phần (Total)** để tránh `NULL`. *(Nếu có thuộc tính của quan hệ thì chuyển sang bên chứa `FK`)*. |
| **B4** | **Mối kết hợp `1:N`** | Đưa `PK` của bên **`1`** sang làm `FK` ở bảng bên **`N`** (kèm các thuộc tính của mối kết hợp nếu có). |
| **B5** | **Mối kết hợp `M:N`** | **Bắt buộc tạo bảng trung gian mới** gồm `PK` của cả 2 bên (vừa là `FK`, vừa hợp thành **khóa chính phức hợp `(PK_A, PK_B)`**) + các thuộc tính riêng của mối kết hợp (vd `DangKy(MaSV, MaMH, Diem)`). |
| **B6** | **Thuộc tính đa trị $A$** | **Tạo bảng mới** gồm `(PK của thực thể sở hữu, Giá trị thuộc tính A)`, cả hai hợp thành khóa chính (vd `SinhVien_SDT(MaSV, SoDT)`). |
| **B7** | **Mối kết hợp bậc $n \ge 3$** | **Tạo bảng mới** chứa `PK` của cả $n$ thực thể tham gia làm `FK` + thuộc tính quan hệ. Khóa chính thường là tổ hợp các `FK` (trừ khi có nhánh mang bản số `1`). |

### Bốn chiến lược ánh xạ lớp cha–con EER (Chọn tùy bài toán!)
Giả sử có lớp cha $C(k, a_1, a_2)$ và các lớp con $S_1(b_1), S_2(b_2)$:
- **Cách 8A (Nhiều bảng — Cha & các Con):** tạo bảng $C(k, a_1, a_2)$, $S_1(\underline{k}, b_1)$ và $S_2(\underline{k}, b_2)$ với `k` là `FK` trỏ về `C`. *(Dùng được cho mọi trường hợp `d/o`, `Total/Partial` — sạch sẽ nhất khi lớp con có nhiều thuộc tính/quan hệ riêng).*
- **Cách 8B (Chỉ các bảng Con — Push-down):** chỉ tạo $S_1(\underline{k}, a_1, a_2, b_1)$ và $S_2(\underline{k}, a_1, a_2, b_2)$. *(Chỉ nên dùng khi **Disjoint + Total** để không bị mất thực thể hoặc lặp dữ liệu!).*
- **Cách 8C (Một bảng duy nhất + Cột loại):** gộp thành $C(\underline{k}, a_1, a_2, \text{Type}, b_1, b_2)$. *(Chỉ phù hợp cho **Disjoint**, chấp nhận nhiều `NULL` ở các cột riêng).*
- **Cách 8D (Một bảng duy nhất + Các cờ Boolean):** $C(\underline{k}, a_1, a_2, \text{Flag}_1, b_1, \text{Flag}_2, b_2)$ — xử lý được cả **Overlapping** trên 1 bảng.

---

## Câu hỏi tự kiểm tra nhanh

1. Tại sao ở **Bước 3 (quan hệ `1:1`)**, ta ưu tiên đặt khóa ngoại tại phía có ràng buộc **tham gia toàn phần (Total)**?
2. Khi ánh xạ phân cấp EER, nếu ràng buộc là **Overlapping (`o`)**, chiến lược **8B** (chỉ giữ các bảng lớp con) gặp vấn đề gì nghiêm trọng?
3. Phân biệt cách chuyển **Thuộc tính phức hợp** (như `DiaChi(SoNha, Duong, Quan)`) và **Thuộc tính đa trị** (như `KyNang`) khi biến từ ER sang bảng quan hệ.
