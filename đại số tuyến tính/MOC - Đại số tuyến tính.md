---
tags:
  - moc
  - linear-algebra
  - dai-so-tuyen-tinh
  - uet
course: Đại số tuyến tính cho kỹ thuật (VNU-UET)
textbook: David Lay, Steven Lay, Judi McDonald - Linear Algebra and Its Applications (6th Ed.)
---

# MOC - Đại số tuyến tính (Linear Algebra)

> [!abstract] Tổng quan môn học
> Môn **Đại số tuyến tính cho kỹ thuật** (VNU-UET, theo giáo trình *Linear Algebra and Its Applications* — David Lay 6th Ed.) xây dựng tư duy đại số và hình học trong không gian nhiều chiều ($\mathbb{R}^n, \mathbb{C}^n$ và không gian vector trừu tượng), xoay quanh trục xương sống: **Hệ $A\mathbf{x} = \mathbf{b}$ $\rightarrow$ Không gian vector & Ánh xạ tuyến tính $\rightarrow$ Định thức $\rightarrow$ Trị riêng & Chéo hóa $\rightarrow$ Trực giao & Bình phương nhỏ nhất $\rightarrow$ Ma trận đối xứng & Phân tích SVD**.

---

## 🗺️ Bản đồ liên kết kiến thức (Knowledge Graph)

```mermaid
flowchart TD
    C0["[[Chương 0 - Số phức]]\n(Dạng đại số, Euler, De Moivre, Căn đơn vị)"] -.->|"Trị riêng phức"| C5

    C1["[[Chương 1 - Hệ phương trình tuyến tính và Ánh xạ tuyến tính]]\n(REF/RREF, Span, Ax=b, ĐLTT, Ánh xạ tuyến tính)"] --> C2["[[Chương 2 - Đại số ma trận]]\n(Nghịch đảo, Ma trận khối, Phân tích LU, Leontief)"]
    C1 --> C3["[[Chương 3 - Định thức]]\n(Laplace, Tính chất det, Cramer, Thể tích)"]
    C2 --> C3

    C1 --> C4["[[Chương 4 - Không gian vector]]\n(Nul A, Col A, Row A, Cơ sở, Số chiều, Chuyển cơ sở)"]
    C2 --> C4

    C3 --> C5["[[Chương 5 - Giá trị riêng và Vector riêng]]\n(PT đặc trưng, Chéo hóa, Đổi biến, Hệ động lực, Markov)"]
    C4 --> C5

    C4 --> C6["[[Chương 6 - Tính trực giao và Bài toán bình phương nhỏ nhất]]\n(Trực giao, Hình chiếu, Gram-Schmidt, QR, Least Squares)"]
    C5 --> C7["[[Chương 7 - Ma trận đối xứng và Dạng toàn phương]]\n(Định lý Phổ, Trục chính, SVD, PCA & Eigenfaces)"]
    C6 --> C7

    C2 -.-> IMT["[[Định lý Ma trận Khả nghịch (IMT) & Bốn không gian con]]"]
    C3 -.-> IMT
    C4 -.-> IMT
    C5 -.-> IMT
    C7 -.-> IMT

    C1 -.-> CHEAT["[[Sổ tay ôn thi - Đại số tuyến tính]]"]
    C2 -.-> CHEAT
    C3 -.-> CHEAT
    C4 -.-> CHEAT
    C5 -.-> CHEAT
    C6 -.-> CHEAT
    C7 -.-> CHEAT
```

---

## 📚 Hệ thống ghi chú theo chương

### Phần 1: Nền tảng tính toán & Cấu trúc ma trận
1. **[[Chương 0 - Số phức]]** — Slide gốc: [[LAchapter0_v2.pdf]]
   - Số phức $z = a + bi$, liên hợp $\bar{z}$, mô-đun $|z|$, biểu diễn cực $z = r(\cos\varphi + i\sin\varphi) = re^{i\varphi}$.
   - Lũy thừa De Moivre, khai căn bậc $n$, căn của đơn vị, nền tảng cho trị riêng phức ở Chương 5.
2. **[[Chương 1 - Hệ phương trình tuyến tính và Ánh xạ tuyến tính]]** — Slide gốc: [[LA-chapter1-updated140925_1.pdf]]
   - Phép biến đổi sơ cấp theo hàng, dạng bậc thang (REF) & bậc thang rút gọn (RREF), vị trí chốt (pivot).
   - Tổ hợp tuyến tính, $\text{Span}\{\mathbf{v}_1,\dots,\mathbf{v}_p\}$, phương trình ma trận $A\mathbf{x}=\mathbf{b}$, dạng vector tham số $\mathbf{w}=\mathbf{p}+\mathbf{v}_h$.
   - Độc lập tuyến tính, ánh xạ tuyến tính $T(\mathbf{x})=A\mathbf{x}$, ma trận chuẩn tắc, đơn ánh / toàn ánh, mô hình cân bằng & sai phân.
3. **[[Chương 2 - Đại số ma trận]]** — Slide gốc: [[LAchapter2-2025-updated.pdf]]
   - Phép toán ma trận, chuyển vị $A^T$, ma trận đối xứng, các cái bẫy đại số ma trận ($AB \neq BA$, không có luật giản ước).
   - Ma trận nghịch đảo $A^{-1}$, ma trận sơ cấp $E$, thuật toán $[A \mid I] \sim [I \mid A^{-1}]$, Định lý Ma trận Khả nghịch (IMT).
   - Ma trận khối, phân tích $A = LU$, mô hình đầu vào–đầu ra Leontief $(I - C)\mathbf{x} = \mathbf{d}$.
4. **[[Chương 3 - Định thức]]** — Slide gốc: [[LAchapter3-2025.pdf]]
   - Minor, đối nhân tử (cofactor), khai triển Laplace, quy tắc Sarrus cấp 3, định thức ma trận tam giác.
   - Ảnh hưởng phép biến đổi sơ cấp lên $\det(A)$, $\det(AB)=\det(A)\det(B)$, $\det(A^{-1})=1/\det(A)$.
   - Ma trận phụ hợp $\text{adj}(A)$, quy tắc Cramer, diện tích hình bình hành / thể tích hình hộp & độ phóng đại thể tích $|\det A|$.

### Phần 2: Không gian trừu tượng & Phổ của ma trận
5. **[[Chương 4 - Không gian vector]]** — Slide gốc: [[Bài giảng môn Đại số tuyến tính chương 4-full.pdf]]
   - Không gian vector (10 tiên đề), không gian con (3 điều kiện), không gian hạch $\text{Nul } A$, không gian cột $\text{Col } A$, không gian dòng $\text{Row } A$.
   - Tập độc lập tuyến tính, cơ sở, định lý tập sinh, hệ tọa độ $[\mathbf{x}]_{\mathcal{B}}$, ánh xạ tọa độ (đẳng cấu $V \cong \mathbb{R}^n$).
   - Số chiều $\dim V$, Định lý Hạng – Số khuyết ($\text{rank}(A)+\text{nullity}(A)=n$), ma trận chuyển cơ sở $\underset{\mathcal{C}\leftarrow\mathcal{B}}{P}$, ứng dụng Xử lý tín hiệu số (DSP / LTI).
6. **[[Chương 5 - Giá trị riêng và Vector riêng]]** — Slide gốc: [[LAchapter5-2025-1_1.pdf]]
   - Giá trị riêng $\lambda$, vector riêng $\mathbf{v} \neq \mathbf{0}$, không gian riêng $E_\lambda = \text{Nul}(A-\lambda I)$, phương trình đặc trưng $\det(A-\lambda I)=0$.
   - Chéo hóa $A = PDP^{-1}$, bội đại số vs bội hình học, ma trận đồng dạng, ma trận của ánh xạ tuyến tính theo cặp cơ sở.
   - Giá trị riêng phức ($A = PCP^{-1}$), hệ động lực rời rạc $\mathbf{x}_{k+1}=A\mathbf{x}_k$, Chuỗi Markov & vector trạng thái dừng.

### Phần 3: Hình học Euclid, Tối ưu bình phương nhỏ nhất & Phân tích dữ liệu
7. **[[Chương 6 - Tính trực giao và Bài toán bình phương nhỏ nhất]]** — Slide gốc: [[LAchapter6-2025-full-1.pdf]]
   - Tích trong, chuẩn, góc, Định lý Pythagoras, phần bù trực giao $W^\perp$, $(\text{Row } A)^\perp = \text{Nul } A$ & $(\text{Col } A)^\perp = \text{Nul } A^T$.
   - Tập trực giao/trực chuẩn, ma trận trực giao $U$, hình chiếu trực giao $\text{proj}_W \mathbf{y}$, Định lý xấp xỉ tốt nhất.
   - Không gian tích trong tổng quát, quá trình Gram–Schmidt, phân tích $A = QR$.
   - Bài toán bình phương nhỏ nhất (hệ chuẩn $A^TA\hat{\mathbf{x}}=A^T\mathbf{b}$ & qua $QR$), ứng dụng Học máy & Hồi quy tuyến tính.
8. **[[Chương 7 - Ma trận đối xứng và Dạng toàn phương]]** — Slide gốc: [[LA-chapter7-full_1.pdf]]
   - Ma trận đối xứng thực, Định lý Phổ ($A = PDP^T$ với $P$ trực giao), phân tích phổ hạng 1.
   - Dạng toàn phương $Q(\mathbf{x})=\mathbf{x}^T A \mathbf{x}$, Định lý các trục chính, phân loại xác định dương/âm/không xác định dấu.
   - Phân tích giá trị kỳ dị (**SVD**): $A = U\Sigma V^T$, giả nghịch đảo $A^+$, liên hệ 4 không gian con, ứng dụng PCA & Eigenfaces.

---

## 🧠 Ghi chú tổng hợp & Ôn thi trọng tâm

1. **[[Định lý Ma trận Khả nghịch (IMT) & Bốn không gian con]]**
   - Bảng tổng hợp đầy đủ các mệnh đề tương đương (a) $\leftrightarrow$ (v) xuyên suốt Chương 2–7.
   - Sơ đồ hình học 4 không gian con cơ bản của ma trận $A_{m\times n}$ và liên kết với SVD.
2. **[[Sổ tay ôn thi - Đại số tuyến tính]]**
   - Bảng tra cứu công thức bỏ túi trước giờ thi.
   - Cây quyết định chọn phương pháp giải cho từng dạng bài thi tự luận / trắc nghiệm.
   - Danh sách các bẫy mất điểm kinh điển (cột chốt của $A$ vs $U$, thứ tự nhân ma trận chuyển cơ sở, chuẩn hóa vector riêng trực giao, v.v.).
3. **[[Bài tập tiêu biểu - Đại số tuyến tính]]**
   - Bộ **12 bài tập tự luận có lời giải chi tiết** phủ trọn 8 chương (Số phức, RREF tham số, Ánh xạ tuyến tính, $LU$, Định thức cấp 4, 4 không gian con, Chuyển cơ sở, Chéo hóa, Markov, Gram–Schmidt & $QR$, Least Squares, Dạng toàn phương & SVD).

---

## 📖 Tài liệu gốc trong thư mục

- Giáo trình chính: [[David Lay, Steven Lay, Judi McDonald - Linear Algebra and Its Applications, Global Edition-Pearson (2021).pdf]]
- Slide bài giảng:
  - [[LAchapter0_v2.pdf]]
  - [[LA-chapter1-updated140925_1.pdf]]
  - [[LAchapter2-2025-updated.pdf]]
  - [[LAchapter3-2025.pdf]]
  - [[Bài giảng môn Đại số tuyến tính chương 4-full.pdf]]
  - [[LAchapter5-2025-1_1.pdf]]
  - [[LAchapter6-2025-full-1.pdf]]
  - [[LA-chapter7-full_1.pdf]]

---

## 🎯 Lộ trình ôn tập & Checklist tiến độ

| Giai đoạn | Trọng tâm kiến thức | Ghi chú liên quan | Tiến độ |
|---|---|---|---|
| **Giai đoạn 1: Giải hệ & Ma trận** | Khử Gauss/RREF, $A^{-1}$, $LU$, Định thức, Cramer | [[Chương 0 - Số phức]], [[Chương 1 - Hệ phương trình tuyến tính và Ánh xạ tuyến tính]], [[Chương 2 - Đại số ma trận]], [[Chương 3 - Định thức]] | - [ ] Hoàn thành |
| **Giai đoạn 2: Không gian & Trị riêng** | $\text{Nul } A$, $\text{Col } A$, Cơ sở, Rank-Nullity, Chuyển cơ sở, Chéo hóa, Markov | [[Chương 4 - Không gian vector]], [[Chương 5 - Giá trị riêng và Vector riêng]] | - [ ] Hoàn thành |
| **Giai đoạn 3: Trực giao, SVD & Tổng ôn** | Gram–Schmidt, $QR$, Least Squares, Chéo hóa trực giao, Dạng toàn phương, SVD, IMT | [[Chương 6 - Tính trực giao và Bài toán bình phương nhỏ nhất]], [[Chương 7 - Ma trận đối xứng và Dạng toàn phương]], [[Định lý Ma trận Khả nghịch (IMT) & Bốn không gian con]], [[Sổ tay ôn thi - Đại số tuyến tính]] | - [ ] Hoàn thành |
