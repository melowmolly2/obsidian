---
title: "MOC Đề Thi & Kỷ Yếu OLP"
date: 2026-11-20
tags:
  - MOC
  - OLP
  - de-thi
  - ky-yeu
aliases:
  - MOC Đề Thi
related:
  - "[[00-MOC-OLP-Main]]"
  - "[[01-MOC-Giai-Tich]]"
  - "[[02-MOC-Dai-So]]"
  - "[[04-MOC-Khoa-2026]]"
---
# MOC ĐỀ THI & KỶ YẾU OLP

**Chiến lược**: Làm đề thật là cách tốt nhất hiểu "phong cách OLP". Kỷ yếu giúp hiểu cách chấm, trọng tâm, cạm bẫy.

---

## 📋 DANH SÁCH CHÍNH THỨC (2009-2023)

Xem chi tiết: [[ky-yeu-olp|Kỷ Yếu OLP Index]]

| Năm | Kỷ yếu chính thức | Trạng thái |
|-----|-------------------|------------|
| 2026 | Đề chính thức Bảng A (ĐS + GT) & Vòng 1 UET → [[olp-2026-2027-portal-updates]] | ✅ Tóm tắt đề |
| 2025 | *(Đã có trên UET Portal — chưa tải PDF về `pdf_sources/`)* | ⏳ Chờ tải |
| 2024 | *(Đã có trên UET Portal — chưa tải PDF về `pdf_sources/`)* | ⏳ Chờ tải |
| 2023 | `OTSV2023_Ky_yeu.pdf` *(BTC chỉ phát hành đáp án)* | ✅ Parsed |
| 2022 | `OTSV2022_Ky_yeu.pdf` | ✅ Parsed |
| 2021 | *(Không thi do COVID)* | — |
| 2020 | *(Không thi do COVID)* | — |
| 2019 | `OTSV2019_Ky_yeu.pdf` | ✅ Parsed |
| 2018 | `OTSV2018_Ky_yeu.pdf` | ✅ Parsed |
| 2017 | `OTSV2017_Ky_Yeu.pdf` | ✅ Parsed |
| 2016 | `OTSV2016_Ky_yeu.pdf` | ✅ Parsed |
| 2015 | `OTSV2015_Ky_yeu.pdf` | ✅ Parsed |
| 2014 | `OTSV2014_Ky_yeu.pdf` | ✅ Parsed |
| 2013 | `OTSV2013_Ky_yeu.pdf` | ✅ Parsed |
| 2012 | `OTSV2012_Ky_yeu.pdf` | ✅ Parsed |
| 2011 | *(Chỉ có bản cứng; một phần đề trong `7 nam de OLP SV 2006-2011.pdf`)* | ✅ Parsed |
| 2010 | `OTSV2010_Ky_yeu.pdf` | ✅ Parsed |
| 2009 | `OTSV2009_Ky_yeu.PDF` | ✅ Parsed |

---

## 📁 CẤU TRÚC MỖI KỶ YẾU

```mermaid
flowchart LR
    ROOT["Cấu trúc 1 file Kỷ yếu OLP"]
    ROOT --> P1["I. ĐỀ THI CHÍNH THỨC"]
    ROOT --> P2["II. ĐỀ ĐỀ XUẤT (Từ các trường)"]
    ROOT --> P3["III. ĐÁP ÁN / LỜI GIẢI CHI TIẾT"]
    P1 --> P1A["Đại số (Bảng A & B)"] & P1B["Giải tích (Bảng A & B)"]
    P2 --> P2A["Đại số: Ma trận, Định thức, Hệ PT, KGV, GT/VT riêng, Đa thức, Tổ hợp"]
    P2 --> P2B["Giải tích: Dãy số, Chuỗi số, Hàm số, Vi phân, Tích phân, PT hàm"]
```

---

## 🎯 LỘ TRÌNH LÀM ĐỀ TỪ KỶ YẾU

### Phase 1: Làm Đề Chính Thức Theo Năm (2 tuần)
```
Week 1: 2023, 2022, 2019, 2018 (4 năm gần nhất - format hiện đại)
Week 2: 2017, 2016, 2015, 2014, 2013, 2012, 2010, 2009 (còn lại)
```
- Làm **chính thức** trước, tính giờ 180 phút
- Sau đó đối chiếu lời giải trong kỷ yếu

### Phase 2: Phân Loại & Drill Theo Chủ Đề (2 tuần)
Dùng cheatsheet trong [[ky-yeu-olp]] để phân loại bài đã làm:
- Ma trận Aⁿ / Jordan / Cayley-Hamilton → drill [[luy thua ma tran]]
- Rank inequalities → drill [[rank cua ma tran]]
- Nilpotent / idempotent / involutory → drill [[BT khong gian vector]]
- Differential inequalities / Landau → drill [[bai giang ve ham so]]
- Limit under integral / MVT integrals → drill [[Tai Lieu Giai Tich]]
- Functional equations → drill [[Giai Tich Van Phu Quoc Tap 2]]
- Polynomial root inequalities → drill [[bai giang dai so - KTQD]]

### Phase 3: Đề Xuất (Proposed Problems) - Chọn Lọc (1 tuần)
- Mỗi kỷ yếu có 50-100 bài đề xuất
- Chỉ làm bài **hard/tricky** (được đánh dấu * hoặc từ trường top: ĐH KHTN, ĐH Bách Khoa, Viện Toán, Học viện KTQS, ĐHSP)
- Bỏ qua bài routine

---

## 📝 TEMPLATE THEO DÕI TIẾN ĐỘ

Tạo note cho từng năm:
```
## OLP {Năm} - Theo dõi
**Ngày làm**: YYYY-MM-DD
**Thời gian**: 180 phút (chính thức) + review

### Điểm số
| Môn | Điểm/10 | Ghi chú |
|-----|---------|---------|
| Đại số |  |  |
| Giải tích |  |  |

### Phân tích sai lầm
| Câu | Sai lầm | Nguyên nhân | Khắc phục |
|-----|---------|-------------|-----------|
|  |  |  |  |

### Kiến thức cần ôn lại
- [ ] Chủ đề 1
- [ ] Chủ đề 2

### Lời giải tham khảo
Link: [[ky yeu + de chinh thuc/ky-yeu-olp#{năm}]]
```

---

## 🔗 CROSS-LINKS

- [[ky-yeu-olp]] — Index chi tiết 12 kỷ yếu + cheatsheet
- [[olp-2026-2027-portal-updates]] — Đề chính thức OLP 2026 (Bảng A) & Đề Vòng 1 UET
- [[sach-de-thi]] — Đề thi 1993-2005 + 2006-2011 (bổ sung)
- [[olp-2026-lectures]] — Bài giảng 2026 để ôn lý thuyết trước khi làm đề
- [[olympic notes/tong hop bai giang/README]] — Lý thuyết cốt lõi

---

## 🏷️ TAG CHO ĐỀ THI

`#OLP/de-thi/2023` (theo năm)
`#OLP/de-thi/vong-1` / `#OLP/de-thi/vong-2` / `#OLP/de-thi/vong-3`
`#OLP/de-thi/giai-tich` / `#OLP/de-thi/dai-so`
`#OLP/de-thi/da-lam` / `#OLP/de-thi/chua-lam` / `#OLP/de-thi/can-review`

---

*Updated: 2026-11-20 | Linked to ky-yeu-olp.md index | 12/15 years available (missing 2011, 2020, 2021)*