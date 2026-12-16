---
tags:
  - calculus-1
  - giai-tich-1
  - moc
  - math
  - uet
course: MAT1041 — Giải tích 1 (VNU-UET)
---

# MOC — Giải tích 1 (Calculus I)

> [!abstract] Tổng quan học phần `MAT1041`
> Môn **Giải tích 1** xây dựng nền tảng phép tính vi tích phân của **hàm một biến số thực** và lý thuyết **chuỗi**, làm cầu nối trực tiếp sang [[MOC - Giải tích 2|Giải tích 2 (hàm nhiều biến)]] và [[MOC - Xác suất thống kê|Xác suất thống kê]].

---

## Bản đồ tổng thể môn học

```mermaid
flowchart TD
    Root["Giải tích 1 (MAT1041)"] --> C1["[[Chương 1 - Giới hạn và Tính liên tục của hàm số]]"]
    C1 --> C2["[[Chương 2 - Đạo hàm, Vi phân và Các định lý giá trị trung bình]]"]
    C2 --> C3["[[Chương 3 - Tích phân bất định và Tích phân xác định]]"]
    C3 --> C4["[[Chương 4 - Tích phân suy rộng và Chuỗi số - Chuỗi hàm]]"]
    C4 --> C5["[[Chương 5 - Phương trình vi phân, Đường cong tham số và Tọa độ cực]]"]
    C5 --> Next["[[MOC - Giải tích 2|Tiếp nối: Giải tích 2]]"]

    C2 -.-> ST["[[Sổ tay ôn thi - Giải tích 1]]"]
    C3 -.-> ST
    C4 -.-> ST
    C5 -.-> ST
    ST -.-> BT["[[Bài tập tiêu biểu - Giải tích 1]]"]
```

---

## Mục lục chi tiết

| Tài liệu | Nội dung trọng tâm |
|---|---|
| [[Chương 1 - Giới hạn và Tính liên tục của hàm số]] | Cận trên/dưới đúng ($\sup/\inf$), Dãy số & Định lý kẹp, Giới hạn hàm ($\varepsilon$-$\delta$), VCB/VCL tương đương, Hàm liên tục, Bolzano–Cauchy & Điểm gián đoạn |
| [[Chương 2 - Đạo hàm, Vi phân và Các định lý giá trị trung bình]] | Đạo hàm & Vi phân cấp cao, Quy tắc Leibniz, Rolle/Lagrange/Cauchy, L'Hôpital, **Khai triển Taylor–Maclaurin**, Khảo sát hàm & Cực trị |
| [[Chương 3 - Tích phân bất định và Tích phân xác định]] | Nguyên hàm cơ bản, Đổi biến & Từng phần, Tích phân hữu tỷ/lượng giác/vô tỷ, Tổng Riemann, Newton–Leibniz, Diện tích/Thể tích/Độ dài cung |
| [[Chương 4 - Tích phân suy rộng và Chuỗi số - Chuỗi hàm]] | Tích phân suy rộng loại 1 & 2, Chuỗi số dương (D'Alembert, Cauchy, Tích phân, So sánh), Chuỗi đan dấu Leibniz, Hội tụ tuyệt đối, **Chuỗi lũy thừa & Chuỗi Taylor** |
| [[Chương 5 - Phương trình vi phân, Đường cong tham số và Tọa độ cực]] | **Bổ sung theo UET Portal (`Chương 9–10`):** PTVP mô hình hóa & Logistic, Trường hướng & **Euler**, PTVP tách biến/tuyến tính cấp 1; Đường cong tham số, Tọa độ cực ($A, L, dy/dx$) & Conic cực |
| [[Sổ tay ôn thi - Giải tích 1]] | Bảng VCB tương đương, 10 khai triển Maclaurin, Công thức nguyên hàm, 7 tiêu chuẩn hội tụ chuỗi, PTVP/Cực & Top bẫy thi `MAT1041` |
| [[Bài tập tiêu biểu - Giải tích 1]] | 12 bài tập tự luận kinh điển phủ trọn 5 chương (gồm PTVP & Tọa độ cực, kèm đáp án chi tiết gấp gọn) |

---

## Lộ trình ôn tập đề xuất

1. **Chặng 1 — Giới hạn & Vi phân (Chương 1–2):** Thuộc 6 giới hạn cơ bản + bảng VCB tương đương + 7 khai triển Maclaurin hay dùng nhất để tính nhanh $\lim$ dạng $0/0$ và $1^\infty$.
2. **Chặng 2 — Tích phân (Chương 3 & đầu Chương 4):** Thành thạo phân tích hữu tỷ + từng phần + xét sự hội tụ của tích phân suy rộng bằng tiêu chuẩn so sánh tương đương.
3. **Chặng 3 — Chuỗi, PTVP, Cực & Tổng ôn (Chương 4–5 + Sổ tay + Bài tập):** Phân biệt rành mạch 7 tiêu chuẩn chuỗi số, tìm miền hội tụ chuỗi lũy thừa (nhớ kiểm tra 2 đầu mút!), thành thạo PTVP tách biến / Euler và tích phân trong tọa độ cực ($r = f(\theta)$), rồi giải trọn 12 bài trong [[Bài tập tiêu biểu - Giải tích 1]].
