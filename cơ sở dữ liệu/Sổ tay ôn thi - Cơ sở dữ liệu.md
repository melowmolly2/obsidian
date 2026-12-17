---
tags:
  - database
  - csdl
  - cheat-sheet
  - exam-prep
---

# Sổ tay ôn thi — Cơ sở dữ liệu (`INT2211`)

> [!abstract] Mục đích sổ tay
> Bảng tra cứu thần tốc cho cả bài kiểm tra thiết kế/SQL lẫn phần lõi DBMS: quy tắc chuyển ER $\to$ Quan hệ, 7 phép Đại số quan hệ, Chuẩn hóa 1NF–4NF, Chi phí B+ Tree & Join, Đồ thị ưu tiên, 4 mức cô lập SQL, ARIES 3 pha và Top 10 bẫy thi CSDL kinh điển.

← Quay lại [[MOC - Cơ sở dữ liệu]] | Luyện tập ngay → [[Bài tập tiêu biểu - Cơ sở dữ liệu]]

---

## 1. Bảng chuyển nhanh ER / EER $\to$ Lược đồ Quan hệ

| Cấu trúc ER / EER | Chuyển thành bảng Quan hệ |
|---|---|
| **Thực thể mạnh $E$** | Bảng $R$, lấy thuộc tính lá đơn của thuộc tính phức hợp, chọn `PK`. |
| **Thực thể yếu $W$** | Bảng $R_W$ + `PK` của Thực thể chủ làm `FK`; `PK(R_W) = (PK_Chủ, Partial_Key)`. |
| **Quan hệ `1:1`** | Đặt `PK` một bên làm `FK` (+ `UNIQUE`) sang bên kia — **ưu tiên đặt tại bên Total**. |
| **Quan hệ `1:N`** | Đặt `PK` của bên **`1`** làm `FK` sang bảng bên **`N`** (+ thuộc tính quan hệ). |
| **Quan hệ `M:N`** | **Tạo bảng mới** có `PK = (PK_A, PK_B)` (mỗi phần vừa là `FK`) + thuộc tính quan hệ. |
| **Thuộc tính đa trị $A$** | **Tạo bảng mới** `(PK_Sở_Hữu, Giá_Trị_A)` (cả 2 hợp thành `PK`). |
| **EER Cha–Con** | 4 cách: (1) Giữ Cha + các Con; (2) Chỉ các Con (chỉ khi Disjoint+Total); (3) 1 bảng + `Type`; (4) 1 bảng + các cờ Boolean (Overlapping). |

---

## 2. Đại số Quan hệ & SQL cốt lõi

- **5 phép cơ bản:** $\sigma_P$ (Chọn dòng), $\pi_A$ (Chiếu cột), $\cup$ (Hợp), $-$ (Hiệu), $\times$ (Tích Đề-các), kèm $\rho$ (Đổi tên).
- **Phép chia ($\div$) tìm đối tượng thỏa TẤT CẢ trong $S(B)$:**
  - Đại số quan hệ: $R \div S = \pi_A(R) - \pi_A\big((\pi_A(R) \times S) - R\big)$
  - SQL mẫu chuẩn (`NOT EXISTS` kép):
    ```sql
    SELECT a FROM R_owner o
    WHERE NOT EXISTS (
        SELECT 1 FROM S s
        WHERE NOT EXISTS (
            SELECT 1 FROM R r WHERE r.a = o.a AND r.b = s.b
        )
    );
    ```
- **Thứ tự thực thi logic SQL:** `FROM/JOIN` $\to$ `WHERE` $\to$ `GROUP BY` $\to$ `HAVING` $\to$ `SELECT` $\to$ `DISTINCT` $\to$ `ORDER BY` $\to$ `LIMIT`.
- **Xếp hạng Window Function (điểm `10, 10, 8`):** `ROW_NUMBER` = `1, 2, 3` \| `RANK` = `1, 1, 3` \| `DENSE_RANK` = `1, 1, 2`.

---

## 3. Tóm tắt Chuẩn hóa (1NF $\to$ BCNF $\to$ 4NF)

- **Kiểm tra phân rã 2 bảng $(R_1, R_2)$ có Lossless-Join:** $(R_1 \cap R_2 \to R_1) \in F^+$ hoặc $(R_1 \cap R_2 \to R_2) \in F^+$.
- **Tìm mọi Khóa dự tuyển nhanh (L–R–LR–N):**
  - Mọi khóa bắt buộc chứa **$K_0 = L \cup N$** (chỉ ở vế trái $\cup$ không ở vế nào).
  - Nếu $K_0^+ = R \implies K_0$ là khóa **duy nhất**. Nếu chưa đủ, thử ghép thêm tổ hợp ít phần tử nhất từ nhóm $LR$.
- **Phủ tối thiểu $F_c$ (đúng 3 bước):** (1) Tách vế phải thành 1 thuộc tính $\to$ (2) Bỏ thuộc tính dư ở vế trái $\to$ (3) Bỏ FD suy ra được từ các luật còn lại.

| Dạng chuẩn | Điều kiện (mọi FD/MVD không tầm thường $X \to A$) | Bảo toàn thông tin & FD? |
|---|---|---|
| **1NF** | Mọi ô chứa giá trị đơn, nguyên tử | — |
| **2NF** | Không có thuộc tính không khóa phụ thuộc *bộ phận* vào khóa | — |
| **3NF** | $X$ là Siêu khóa **HOẶC** $A$ là thuộc tính khóa (prime) | **Luôn có** phân rã vừa **Lossless** vừa **Giữ FD** (thuật toán tổng hợp từ $F_c$) |
| **BCNF** | **$X$ phải là Siêu khóa** | **Luôn Lossless**, nhưng **có thể mất** tính Bảo toàn FD |
| **4NF** | Mọi MVD không tầm thường $X \twoheadrightarrow Y$ thì $X$ là Siêu khóa | Luôn Lossless |

---

## 4. Lõi DBMS: Join Cost, Isolation Levels & ARIES

### 4.1. Chi phí I/O các thuật toán Join ($R$ có $M$ trang, $S$ có $N$ trang, $B$ buffer)
- **Block Nested-Loop (BNLJ):** $M + \left\lceil \dfrac{M}{B-2} \right\rceil N$ *(đưa bảng nhỏ hơn làm bảng ngoài $R$!)*.
- **Sort-Merge Join:** $\text{Sort}(R) + \text{Sort}(S) + (M + N)$ *(nếu đã sort sẵn chỉ còn $M + N$)*.
- **Grace Hash Join:** **$3(M + N)$** *(chỉ dùng cho Equi-Join $\texttt{=}$)*.

### 4.2. Bốn mức cô lập SQL vs Bất thường đồng thời
| Mức cô lập | Dirty Read | Non-repeatable Read | Phantom Read |
|---|---|---|---|
| `READ UNCOMMITTED` | Có thể | Có thể | Có thể |
| `READ COMMITTED` | **Không** | Có thể | Có thể |
| `REPEATABLE READ` | **Không** | **Không** | Có thể *(chặn được trong InnoDB nhờ Gap Lock)* |
| `SERIALIZABLE` | **Không** | **Không** | **Không** |

### 4.3. Kiểm tra Giao dịch & Phục hồi ARIES
- **Conflict Serializability:** vẽ **Đồ thị ưu tiên** (cạnh $T_i \to T_j$ khi 2 thao tác xung đột `RW/WR/WW` trên cùng biến). **Không chu trình $\iff$ Khả tuần tự xung đột!**
- **Strict 2PL:** giữ toàn bộ khóa `X` đến khi `COMMIT`/`ABORT` $\implies$ vừa Serializable vừa tránh Cascading Rollback.
- **ARIES (`STEAL / NO-FORCE` + `WAL`):**
  1. **Analysis:** quét xuôi từ Checkpoint dựng *Transaction Table* (tìm Losers) & *Dirty Page Table*.
  2. **Redo:** quét xuôi từ $\min(\text{recLSN})$ lặp lại *mọi* thao tác log (trừ trang đã có `pageLSN >= LSN`).
  3. **Undo:** quét ngược hoàn tác toàn bộ Loser Transactions và ghi **CLR**.

---

## 5. Top 10 bẫy thi CSDL hay mất điểm nhất

1. **Quên bỏ thuộc tính trùng & tách Phức hợp khi chuyển ER:** đưa nhầm nguyên thuộc tính phức hợp hay đa trị vào cùng 1 bảng thay vì tách lá / tách bảng riêng.
2. **So sánh với `NULL` bằng $\texttt{=}$ hoặc `<>`:** luôn ra `UNKNOWN`; bắt buộc dùng `IS NULL` / `IS NOT NULL` — và cực kỳ cẩn thận với `NOT IN` khi subquery có chứa `NULL`!
3. **Dùng hàm tổng hợp (`COUNT`, `SUM`) hoặc Alias ở `SELECT` trong `WHERE`:** vi phạm thứ tự thực thi SQL (phải đưa điều kiện nhóm sang `HAVING`).
4. **Chỉ tìm 1 khóa dự tuyển khi kiểm tra 2NF/3NF:** phải tìm **TẤT CẢ** các khóa dự tuyển trước khi kết luận đâu là thuộc tính khóa (prime)!
5. **Làm sai thứ tự 3 bước tìm Phủ tối thiểu $F_c$:** bỏ FD dư *trước* khi bỏ thuộc tính dư vế trái có thể cho kết quả chưa tối giản.
6. **Tách bảng ở Bước 2 BCNF bị mất thuộc tính:** khi tách $R_i$ theo $X \to Y$, hai bảng là $R_{i1} = X \cup Y$ và $R_{i2} = R_i \setminus (Y \setminus X)$ *(đừng trừ nhầm luôn $X$!)*.
7. **Vẽ thiếu cạnh trong Đồ thị ưu tiên:** quên xét cặp `W-W` hoặc quên rằng `R-R` **không** xung đột!
8. **Nhầm Non-repeatable Read với Phantom Read:** sửa/xóa **dòng cũ đã đọc** là *Non-repeatable*; **chèn dòng mới** làm thay đổi tập kết quả `WHERE` là *Phantom*.
9. **Quên chọn bảng nhỏ làm bảng ngoài trong Block Nested-Loop Join:** công thức $M + \lceil M/(B-2)\rceil N$ chênh lệch rất lớn nếu đổi chỗ $M$ và $N$.
10. **Hiểu nhầm CAP Theorem:** không thể đánh đổi chữ `P` (Partition Tolerance) trong mạng phân tán thực tế — luôn phải chọn giữa `CP` và `AP` khi đứt mạng!
