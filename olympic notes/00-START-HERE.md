---
title: "BẮT ĐẦU TẠI ĐÂY - Hướng dẫn sử dụng hệ thống OLP"
date: 2026-11-20
tags:
  - OLP
  - huong-dan
  - bat-dau
aliases:
  - Start Here
  - Huong dan OLP
---

# 🚀 BẮT ĐẦU HỌC OLP TẠI ĐÂY

Chào bạn! Hệ thống này được xây dựng để bạn **học có lộ trình, ôn có phương pháp, thi có chiến lược**.

---

## 1️⃣ 3 BƯỚC KHỞI ĐỘNG (Làm ngay hôm nay)

### Bước 1: Hiểu cấu trúc (5 phút)
Đọc note chính: [[00-MOC-OLP-Main]] - Xem tổng quan toàn bộ kho tài liệu

### Bước 2: Chọn lộ trình (10 phút)
| Tình trạng | Lộ trình khuyến nghị |
|------------|----------------------|
| **Mới bắt đầu / Yếu nền tảng** | Theo tuần: [[04-MOC-Khoa-2026#GIAI ĐOẠN 1: TRƯỚC ĐỢT 1 (Cơ bản - 12 tuần)]] |
| **Đã có nền tảng, muốn nâng cao** | Nhảy tới: [[04-MOC-Khoa-2026#GIAI ĐOẠN 2: ĐỢT 2 (Chuyên sâu - 12 tuần)]] + [[INDEX-Patterns]] |
| **Gần thi, cần thực chiến** | Làm đề: [[03-MOC-De-Thi-Ky-Yeu]] + Ôn sâu: [[05-MOC-Sach-Tham-Khao]] |

### Bước 3: Tạo note tuần đầu tiên (2 phút)
1. Mở `Templates/Weekly-Study-Template.md`
2. Copy nội dung → Tạo note mới: `Tuần 1 - Dãy số Hàm số - GT`
3. Điền thông tin, bắt đầu học!

---

## 2️⃣ QUY TRÌNH HỌC TUẦN (Standard Operating Procedure)

```mermaid
flowchart TD
    A[📖 Xem bài giảng PDF] --> B[📝 Viết note lý thuyết]
    B --> C[🎯 Làm bài tập BTN]
    C --> D[✅ Chấm điểm & Phân tích sai]
    D --> E[🔄 Làm lại bài sai]
    E --> F[📌 Cập nhật Sai lầm]
    F --> G[🧠 Review Flashcard / Cheatsheet]
    G --> H[🔗 Liên kết ngược MOC chuyên đề]
```

> **Thời gian đề xuất**: 10-12h/tuần (Lý thuyết 3h + Bài tập 5h + Review 2h)

---

## 3️⃣ CÔNG CỤ HỖ TRỢ (Plugins khuyến nghị)

| Plugin | Chức năng | Cài đặt |
|--------|-----------|---------|
| **PDF++** / **Obsidian PDF Annotator** | Highlight, note trên PDF | Community Plugins |
| **Dataview** | Query tự động (đã dùng trong MOC) | Community Plugins |
| **Templater** | Tự động điền date, tên file khi tạo note từ template | Community Plugins |
| **Spaced Repetition** / **Anki** | Flashcard lặp lại ngắt quãng | Community Plugins / App riêng |
| **Calendar** | Xem lịch học, tiến độ | Community Plugins |
| **Kanban** | Board quản lý task tuần | Community Plugins |

---

## 4️⃣ TEMPLATE SẴN CÓ (Click để copy)

| Template | Dùng khi nào | Link |
|----------|--------------|------|
| **Weekly Study** | Mỗi tuần đầu, lập kế hoạch | [[Weekly-Study-Template]] |
| **Theory Note** | Học xong 1 chuyên đề, tổng hợp lý thuyết | [[Theory-Note-Template]] |
| **Mistake Tracking** | Làm sai bài tập/đề thi, cần phân tích gốc | [[Mistake-Tracking-Template]] |
| **Formula Cheatsheet** | Ôn tập nhanh trước thi, in ra mang theo | [[Formula-Cheatsheet-Template]] |

> **Cách dùng**: Mở template → `Ctrl+A` → `Ctrl+C` → Tạo note mới (`Ctrl+N`) → `Ctrl+V` → Điền thông tin

---

## 5️⃣ TAG HỆ THỐNG (Để lọc, tìm kiếm sau này)

| Nhóm tag | Ví dụ | Mục đích |
|----------|-------|----------|
| `#OLP/ly-thuyet` | Note lý thuyết tự viết | Ôn tập, tra cứu |
| `#OLP/bai-tap` | Note bài tập, lời giải | Drill kỹ năng |
| `#OLP/de-thi` | Note phân tích đề thi | Thực chiến |
| `#OLP/sai-lam` | Note lỗi, pattern sai | Tránh lặp lại |
| `#OLP/cong-thuc` | Cheatsheet công thức | Ôn nhanh |
| `#OLP/2026/tuan-X` | Theo dõi tiến độ khóa 2026 | Lịch học |
| `#OLP/giai-tich/day-so` | Phân loại chuyên đề chi tiết | Lọc theo chủ đề |

---

## 6️⃣ MẸO SỬ DỤNG PDF TRONG OBSIDIAN

### Embed trang cụ thể vào note
```markdown
![[olympic notes/2026/pdf_sources/Giải tích tuần 1 (Tính liên tục của hàm số).pdf#page=5]]
```

### Mở PDF song song (2 màn hình)
1. Click chuột phải file PDF trong File Explorer → **Open in new tab**
2. Kéo tab sang cạnh note đang viết
3. Dùng `Ctrl+Click` link trong PDF để nhảy trang

### Highlight & Ghi chú trên PDF
- Cài plugin **PDF++** hoặc **Obsidian PDF Annotator**
- Highlight → Thêm comment → Xuất ra markdown nếu cần

---

## 7️⃣ CHECKLIST HÀNG NGÀY / HÀNG TUẦN

### Hàng ngày (15-30 phút)
- [ ] Review flashcard (Anki/Spaced Repetition)
- [ ] Đọc lại 1 cheatsheet ngẫu nhiên
- [ ] Cập nhật progress vào note tuần

### Hàng tuần (Cuối tuần)
- [ ] Điền `Weekly-Study-Template` cho tuần sau
- [ ] Review tất cả `#OLP/sai-lam` của tuần
- [ ] Cập nhật MOC chuyên đề nếu có insight mới
- [ ] Làm 1 bài tập khó / 1 phần đề thi thử
- [ ] Backup vault (Sync/Google Drive/Git)

---

## 8️⃣ LIÊN KẾT NHANH (Quick Links)

| MOC Chính | Mô tả |
|-----------|-------|
| [[00-MOC-OLP-Main]] | 🏠 Trang chủ - Tổng quan toàn hệ thống |
| [[01-MOC-Giai-Tich]] | 📈 Giải tích - 15 chuyên đề chi tiết |
| [[02-MOC-Dai-So]] | 🔢 Đại số - 12 chuyên đề chi tiết |
| [[03-MOC-De-Thi-Ky-Yeu]] | 📝 Đề thi & Ký yếu 2009-2023 + 2026 |
| [[04-MOC-Khoa-2026]] | 📅 Lộ trình 3 giai đoạn khóa 2026 |
| [[05-MOC-Sach-Tham-Khao]] | 📚 20+ sách chuyên sâu có lộ trình đọc |

---

## 9️⃣ CÂU HỎI THƯỜNG GẶP (FAQ)

> [!faq] **Tôi nên học theo thứ tự nào?**
> Theo khóa 2026: Trước đợt 1 → Đợt 1 → Đợt 2. Mỗi tuần: GT + DS song song.

> [!faq] **Làm bài tập xong sai nhiều, nản lắm?**
> Bình thường! Quan trọng là **phân tích sai** (dùng Mistake-Tracking). Mỗi lần sai = 1 bài học. Đừng bỏ qua bước này.

> [!faq] **Khi nào nên đọc sách tham khảo chuyên sâu?**
> Sau khi hoàn thành khóa 2026 (hoặc ít nhất Đợt 1). Xem lộ trình ở [[05-MOC-Sach-Tham-Khao]].

> [!faq] **PDF không mở được / lỗi font?**
> Cài plugin **PDF++**. Font tiếng Việt trong PDF cũ có thể lỗi → Dùng bản scan OCR hoặc đọc song song file gốc.

> [!faq] **Làm sao nhớ được nhiều định lý?**
> 1. Hiểu điều kiện & ý nghĩa hình học
> 2. Viết cheatsheet 1 trang (Template Formula-Cheatsheet)
> 3. Flashcard lặp lại ngắt quãng (Anki)
> 4. Áp dụng vào bài tập ngay

---

## 🔟 BẮT ĐẦU NGAY BÂY GIỜ!

> [!tip] **Action đầu tiên**
> 1. Mở [[04-MOC-Khoa-2026]] → Xem **Tuần 1**
> 2. Tạo note: `Tuần 1 - Dãy số Hàm số - GT` từ [[Weekly-Study-Template]]
> 3. Mở bài giảng: ![[olympic notes/2026/pdf_sources/Giải tích tuần 1 (Tính liên tục của hàm số).pdf]]
> 4. Bắt đầu học!

---

**Chúc bạn ôn thi hiệu quả, điểm cao OLP! 🎓**

> *Hệ thống này là bộ khung (skeleton) - bạn mới là người xây dựng nội dung. Mỗi note bạn viết, mỗi sai lầm bạn phân tích, mỗi cheatsheet bạn tóm tắt... đều là gạch xây nên thành công.*

---
*Tạo ngày: 2026-11-20 | Cập nhật: Tự động khi bạn dùng*

## 🧩 Mẫu Note & Ví dụ Tham khảo
- Mẫu Pattern: [[Template-Theory|Template Lý thuyết]] | [[Template-Exercise|Template Bài tập]]
- Ví dụ mẫu: [[Cheatsheet-Day-So-Gioi-Han|Cheatsheet Dãy số & Giới hạn]]
