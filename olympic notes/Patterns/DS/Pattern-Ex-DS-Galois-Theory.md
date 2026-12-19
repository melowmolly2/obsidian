---
title: "[Pattern-Ex] Lý thuyết Galois - Bài tập & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/galois
aliases:
  - "[Pattern-Ex] Lý thuyết Galois"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-DS-Galois-Theory]]"
priority: advanced
study_status: todo
---

# 🎯 LÝ THUYẾT GALOIS - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài → Chấm điểm → Điền cột "Sai/Đúng" → Ghi chú lỗi → Review theo spaced repetition.
> **Mục tiêu**: Giải được trong 25-30 phút không tra tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Bài | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|-----|----------|-------|--------|------------|----------|-------------|
| 1 | DS 2026 Tuần 4 | Trường phân rã cơ bản | *(Chưa có PDF: `Đại số trên lớp tuần 4 (Lý thuyết Galois).pdf`)* | 3 | ⭐⭐ | | | $x^3-2$, $x^4-2$ |
| 2 | DS 2026 Tuần 5 | Correspondence cơ bản | *(Chưa có PDF: `Đại số trên lớp tuần 5 (Lý thuyết Galois tiếp).pdf`)* | 4 | ⭐⭐⭐ | | | Tìm trường trung gian |
| 3 | Kỷ yếu 2023 | Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=20\|OTSV2023_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | Nhóm Galois bậc 4 |
| 4 | Kỷ yếu 2022 | Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=24\|OTSV2022_Ky_yeu.pdf]] | 24 | ⭐⭐⭐ | | | Trường cyclo $\mathbb{Q}(\zeta_n)$ |
| 5 | Kỷ yếu 2021 | Bảng A C3 | *(Chưa có PDF: `OTSV2021_Ky_yeu.pdf`)* | 18 | ⭐⭐⭐⭐ | | | Giải được bằng căn thức |
| 6 | `tai lieu dai so.pdf` | Chương Galois | [[olympic notes/tong hop bai giang/pdf_sources/tai lieu dai so.pdf#page=80\|tai lieu dai so.pdf]] | 80 | ⭐⭐ | | | Các bài tính nhóm Galois |
| 11 | Dummit–Foote | Nhóm Galois của $x^3 - 2$ và $x^4 - 2$ trên $\mathbb{Q}$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 12 | Berkeley | Nhóm Galois và trường trung gian của $x^4 + 1$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 13 | Berkeley / Dummit–Foote | Đa thức bậc 5 không giải được bằng căn thức | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 14 | Artin | Nhóm Galois của mở rộng trường hữu hạn | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 15 | Putnam / Dummit–Foote | Phần tử nguyên thủy và đa thức tối tiểu | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 16 | Berkeley | Dựng hình bằng thước và compa (Định lý Gauss–Wantzel) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT CHO TỪNG BÀI

### Bài 1: Trường phân rã cơ bản (DS 2026 Tuần 4)
**Đề bài**:
1. Tìm trường phân rã $E$ và nhóm Galois $\text{Gal}(E/\mathbb{Q})$ của đa thức $f(x) = x^3 - 2$ trên $\mathbb{Q}$.
2. Tìm trường phân rã $E$ và nhóm Galois $\text{Gal}(E/\mathbb{Q})$ của đa thức $f(x) = x^4 - 2$ trên $\mathbb{Q}$.
3. Tìm trường phân rã $E$ của đa thức $f(x) = x^5 - 1$ trên $\mathbb{Q}$ và xác định nhóm Galois.

> [!hint]- Hướng dẫn
> - Bất khả quy (Eisenstein $p=2$)
> - Nghiệm: $\alpha = \sqrt[3]{2}$, $\zeta = e^{2\pi i/3}$, các nghiệm: $\alpha, \zeta\alpha, \zeta^2\alpha$
> - Trường phân rã: $E = \mathbb{Q}(\alpha, \zeta)$
> - $[\mathbb{Q}(\alpha):\mathbb{Q}] = 3$, $[\mathbb{Q}(\zeta):\mathbb{Q}] = 2$, $\gcd(3,2)=1$
> - $[E:\mathbb{Q}] = 6$
> - $|\text{Gal}| = 6$, nhóm con của $S_3$ bậc 6 $\Rightarrow \text{Gal} \cong S_3$
>
> [!hint]- Hướng dẫn
> - Bất khả quy (Eisenstein $p=2$)
> - Nghiệm: $\sqrt[4]{2}, i\sqrt[4]{2}, -\sqrt[4]{2}, -i\sqrt[4]{2}$
> - $E = \mathbb{Q}(\sqrt[4]{2}, i)$
> - $[\mathbb{Q}(\sqrt[4]{2}):\mathbb{Q}] = 4$, $[\mathbb{Q}(i):\mathbb{Q}] = 2$, $[E:\mathbb{Q}] = 8$
> - $|\text{Gal}| = 8$, nhóm con của $S_4$ bậc 8 $\Rightarrow \text{Gal} \cong D_8$
>
> [!hint]- Hướng dẫn
> - Phân tích: $(x-1)(x^4+x^3+x^2+x+1)$, $\Phi_5(x) = x^4+x^3+x^2+x+1$ bất khả quy
> - Nghiệm: $\zeta_5, \zeta_5^2, \zeta_5^3, \zeta_5^4$ với $\zeta_5 = e^{2\pi i/5}$
> - $E = \mathbb{Q}(\zeta_5)$
> - $[E:\mathbb{Q}] = 4$
> - $\text{Gal} \cong (\mathbb{Z}/5\mathbb{Z})^\times \cong \mathbb{Z}/4\mathbb{Z}$ (Abel)

### Bài 2: Correspondence cơ bản (DS 2026 Tuần 5)
**Đề bài**: Cho $E = \mathbb{Q}(\sqrt[3]{2}, \zeta_3)$ là trường phân rã của đa thức $x^3 - 2$ trên $\mathbb{Q}$ (với $\zeta_3 = e^{2\pi i/3}$ là nghiệm nguyên thủy bậc 3 của 1). Xác định tất cả các trường trung gian $K$ thỏa mãn $\mathbb{Q} \subseteq K \subseteq E$ và con nhóm $\text{Gal}(E/K)$ tương ứng của từng trường.

> [!hint]- Hướng dẫn
> - $\text{Gal}(E/\mathbb{Q}) \cong S_3 = \{e, (12), (13), (23), (123), (132)\}$
> - Các con nhóm của $S_3$:
>   1. $\{e\}$ $\leftrightarrow$ $E$
>   2. $S_3$ $\leftrightarrow$ $\mathbb{Q}$
>   3. $A_3 = \{e, (123), (132)\}$ $\leftrightarrow$ $K$ bậc 2 trên $\mathbb{Q}$
>   4. $\{e, (12)\}$ $\leftrightarrow$ $K$ bậc 3 trên $\mathbb{Q}$
>   5. $\{e, (13)\}$ $\leftrightarrow$ $K$ bậc 3 trên $\mathbb{Q}$
>   6. $\{e, (23)\}$ $\leftrightarrow$ $K$ bậc 3 trên $\mathbb{Q}$
>
**Tìm trường trung gian cụ thể**:
- $A_3$ (bậc 3) $\Rightarrow$ $[E:K] = 3 \Rightarrow [K:\mathbb{Q}] = 2$
  - Trường bậc 2: $\mathbb{Q}(\zeta_3)$ hoặc $\mathbb{Q}(\sqrt{-3})$ (vì $\zeta_3 = \frac{-1+\sqrt{-3}}{2}$)
  - Check: $\mathbb{Q}(\zeta_3)/\mathbb{Q}$ Galois (chứa mọi nghiệm của $x^2+x+1$) $\Rightarrow$ tương ứng $A_3 \trianglelefteq S_3$
- Các con nhóm bậc 2 $\Rightarrow$ $[E:K] = 2 \Rightarrow [K:\mathbb{Q}] = 3$
  - Các trường: $\mathbb{Q}(\sqrt[3]{2})$, $\mathbb{Q}(\zeta_3\sqrt[3]{2})$, $\mathbb{Q}(\zeta_3^2\sqrt[3]{2})$
  - KHÔNG Galois trên $\mathbb{Q}$ (không chứa đủ nghiệm) $\Rightarrow$ con nhóm KHÔNG chuẩn tắc

### Bài 3: Nhóm Galois bậc 4 (Kỷ yếu 2023 Bảng A C3)
**Đề bài**: Tìm nhóm Galois $\text{Gal}(E/\mathbb{Q})$ của đa thức $f(x) = x^4 - 4x^2 + 2$ trên $\mathbb{Q}$, trong đó $E$ là trường phân rã của $f$ trên $\mathbb{Q}$.

> [!hint]- Hướng dẫn
> - Đặt $y = x^2$: $y^2 - 4y + 2 = 0 \Rightarrow y = 2 \pm \sqrt{2}$
> - Nghiệm: $\pm\sqrt{2+\sqrt{2}}, \pm\sqrt{2-\sqrt{2}}$
> - Lưu ý: $\sqrt{2-\sqrt{2}} = \frac{\sqrt{2}}{\sqrt{2+\sqrt{2}}}$ (vì $(2+\sqrt{2})(2-\sqrt{2}) = 2$)
> - Trường phân rã: $E = \mathbb{Q}(\sqrt{2+\sqrt{2}})$ (chứa $\sqrt{2}$ và $\sqrt{2-\sqrt{2}}$)
> - $[E:\mathbb{Q}] = 4$ (vì $\sqrt{2+\sqrt{2}}$ có đa thức tối thiểu bậc 4)
> - $|\text{Gal}| = 4$, nhóm con của $S_4$ bậc 4: có thể là $\mathbb{Z}/4\mathbb{Z}$ hoặc $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ (Klein 4)
> - Xét $\Delta$ hoặc reduction mod $p$:
>   - Mod 3: $x^4 - 4x^2 + 2 \equiv x^4 + 2x^2 + 2 \equiv (x^2+1)^2 + 1$... 
>   - Tự đồng cấu: $\sigma: \sqrt{2+\sqrt{2}} \mapsto \sqrt{2-\sqrt{2}}$, $\sigma^2: \sqrt{2+\sqrt{2}} \mapsto -\sqrt{2+\sqrt{2}}$, $\sigma^4 = id$
>   - $\Rightarrow$ Nhóm cyclic bậc 4: $\text{Gal} \cong \mathbb{Z}/4\mathbb{Z}$

### Bài 4: Trường cyclo (Kỷ yếu 2022 Bảng B C2)
**Đề bài**: Cho đa thức $f(x) = x^8 - 1$ trên $\mathbb{Q}$. Tìm trường phân rã $E$ của $f$, xác định nhóm Galois $\text{Gal}(E/\mathbb{Q})$, và liệt kê tất cả các trường trung gian $K$ ($\mathbb{Q} \subseteq K \subseteq E$) kèm theo con nhóm tương ứng.

> [!hint]- Hướng dẫn
> - $x^8 - 1 = (x^4-1)(x^4+1) = (x-1)(x+1)(x^2+1)(x^4+1)$
> - Các nghiệm nguyên thủy bậc 8: $\zeta_8 = e^{2\pi i/8} = \frac{\sqrt{2}}{2} + i\frac{\sqrt{2}}{2}$
> - Trường phân rã: $E = \mathbb{Q}(\zeta_8) = \mathbb{Q}(i, \sqrt{2})$
> - $[E:\mathbb{Q}] = 4$
> - $\text{Gal} \cong (\mathbb{Z}/8\mathbb{Z})^\times = \{1, 3, 5, 7\} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ (Klein 4)
> - Các tự đồng cấu: $\sigma_k: \zeta_8 \mapsto \zeta_8^k$ với $k=1,3,5,7$
> - Các trường trung gian (tương ứng con nhóm của Klein 4):
>   1. $\{1\}$ $\leftrightarrow$ $E$
>   2. $\{1, 3\}$ $\leftrightarrow$ $\mathbb{Q}(i)$ (vì $\sigma_3(\zeta_8) = \zeta_8^3 = i\zeta_8$)
>   3. $\{1, 5\}$ $\leftrightarrow$ $\mathbb{Q}(\sqrt{2})$ (vì $\sigma_5(\zeta_8) = \zeta_8^5 = -\zeta_8$)
>   4. $\{1, 7\}$ $\leftrightarrow$ $\mathbb{Q}(i\sqrt{2})$ (vì $\sigma_7(\zeta_8) = \zeta_8^7 = -\zeta_8^{-1}$)
>   5. $\{1, 3, 5, 7\}$ $\leftrightarrow$ $\mathbb{Q}$

### Bài 5: Giải được bằng căn thức (Kỷ yếu 2021 Bảng A C3)
**Đề bài**: Cho đa thức $f(x) = x^5 - 4x + 2$ trên $\mathbb{Q}$. Chứng minh rằng $f$ **không giải được bằng căn thức** (tức là nghiệm của $f$ không thể biểu diễn bằng các phép toán đại số cơ bản và lấy căn thức).

> [!hint]- Hướng dẫn
> - Bất khả quy (Eisenstein $p=2$)
> - Modulo 3: $f(x) \equiv x^5 - x - 1 \pmod 3$ (bất khả quy trong $\mathbb{F}_3[x]$)
>   - $\Rightarrow$ Nhóm Galois chứa 5-cycle
> - Đạo hàm: $f'(x) = 5x^4 - 4$
> - Điểm cực trị: $x = \pm \sqrt[4]{4/5}$
> - $f(\sqrt[4]{4/5}) < 0$, $f(-\sqrt[4]{4/5}) > 0$, $\lim_{x\to-\infty} f = -\infty$, $\lim_{x\to+\infty} f = +\infty$
> - $\Rightarrow$ $f$ có **3 nghiệm thực** và 2 nghiệm phức phối hợp
> - Phức phối hợp $\Rightarrow$ nhóm Galois chứa **transposition** (đổi 2 nghiệm phức)
> - Nhóm con của $S_5$ chứa 5-cycle VÀ transposition $\Rightarrow$ là $S_5$ (vì $S_5 = \langle (12345), (12) \rangle$)
> - $S_5$ **KHÔNG giải được** ($A_5$ đơn giản, không Abel)
> - $\Rightarrow$ $f(x)$ **KHÔNG giải được bằng căn thức**

### Bài 6: Các bài tính nhóm Galois cơ bản (Tài liệu Đại số)
**Đề bài**: Xác định nhóm Galois của các đa thức sau trên $\mathbb{Q}$:

1. **Bậc 2**: $f(x) = x^2 - a$ với $a \in \mathbb{Q}$ không phải bình phương.  
   $\to$ $E = \mathbb{Q}(\sqrt{a})$, $\text{Gal}(E/\mathbb{Q}) \cong \mathbb{Z}/2\mathbb{Z}$.

2. **Bậc 3 cyclic**: $f(x) = x^3 - 3x - 1$.  
   $\to$ Discriminant $\Delta = 81 = 9^2$ là bình phương $\Rightarrow \text{Gal} \cong A_3 \cong \mathbb{Z}/3\mathbb{Z}$.

3. **Bậc 4 biquadratic**: $f(x) = x^4 - 5x^2 + 6 = (x^2-2)(x^2-3)$.  
   $\to$ $E = \mathbb{Q}(\sqrt{2}, \sqrt{3})$, $\text{Gal} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ (Klein 4).

4. **Đa thức cyclo $\Phi_8$**: $f(x) = x^4 + 1 = \Phi_8(x)$.  
   $\to$ $E = \mathbb{Q}(\zeta_8) = \mathbb{Q}(i, \sqrt{2})$, $\text{Gal} \cong (\mathbb{Z}/8\mathbb{Z})^\times \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$.

5. **Bậc 3 $S_3$**: $f(x) = x^3 - 2$.  
   $\to$ $E = \mathbb{Q}(\sqrt[3]{2}, \zeta_3)$, $[E:\mathbb{Q}] = 6$, $\text{Gal} \cong S_3$.

6. **Bậc 4 $D_8$**: $f(x) = x^4 - 2$.  
   $\to$ $E = \mathbb{Q}(\sqrt[4]{2}, i)$, $[E:\mathbb{Q}] = 8$, $\text{Gal} \cong D_8$ (nhóm diedral bậc 8).

---

## 2B. BÀI TẬP MỞ RỘNG (DUMMIT–FOOTE, BERKELEY, ARTIN & PUTNAM)

### Bài 11 (⭐⭐⭐ — Dummit–Foote): Nhóm Galois của $x^3 - 2$ và $x^4 - 2$ trên $\mathbb{Q}$
**Đề bài**: Xác định trường phân rã và nhóm Galois của (a) $f(x) = x^3 - 2$ và (b) $g(x) = x^4 - 2$ trên $\mathbb{Q}$. Liệt kê toàn bộ các trường trung gian của $x^3 - 2$.

> [!hint]- Hướng dẫn
> 1. (a) Nghiệm của $x^3 - 2$ là $\alpha = \sqrt[3]{2}$, $\alpha\omega$, $\alpha\omega^2$ ($\omega = e^{2\pi i/3}$). Trường phân rã $K = \mathbb{Q}(\alpha, \omega)$ có $[K:\mathbb{Q}] = [K:\mathbb{Q}(\alpha)][\mathbb{Q}(\alpha):\mathbb{Q}] = 2 \cdot 3 = 6$. Vì $\operatorname{Gal}(K/\mathbb{Q}) \hookrightarrow S_3$ và có cấp $6$, nên $\operatorname{Gal}(K/\mathbb{Q}) \cong S_3$.
> 2. Các nhóm con không tầm thường của $S_3$: một nhóm con cấp $3$ ($A_3$, ứng với trường cố định $\mathbb{Q}(\omega)$) và ba nhóm con cấp $2$ (ứng với $\mathbb{Q}(\sqrt[3]{2})$, $\mathbb{Q}(\omega\sqrt[3]{2})$, $\mathbb{Q}(\omega^2\sqrt[3]{2})$).
> 3. (b) Trường phân rã của $x^4 - 2$ là $L = \mathbb{Q}(\sqrt[4]{2}, i)$ có bậc $[L:\mathbb{Q}] = 4 \cdot 2 = 8$. Xét hai tự đẳng cấu $\sigma: \sqrt[4]{2} \mapsto i\sqrt[4]{2}, i \mapsto i$ (cấp 4) và $\tau: \sqrt[4]{2} \mapsto \sqrt[4]{2}, i \mapsto -i$ (cấp 2). Kiểm tra $\tau\sigma\tau^{-1} = \sigma^{-1}$, suy ra $\operatorname{Gal}(L/\mathbb{Q}) \cong D_8$.

### Bài 12 (⭐⭐⭐ — Berkeley): Nhóm Galois và trường trung gian của $x^4 + 1$
**Đề bài**: Tìm trường phân rã $K$, nhóm Galois $\operatorname{Gal}(K/\mathbb{Q})$ và tất cả các trường trung gian của đa thức $f(x) = x^4 + 1$ trên $\mathbb{Q}$.

> [!hint]- Hướng dẫn
> 1. $f(x) = \Phi_8(x)$ bất khả quy trên $\mathbb{Q}$ (đặt $x = y+1$ dùng Eisenstein cho $p=2$). Các nghiệm là $\zeta_8^k$ với $k \in \{1,3,5,7\}$, nên $K = \mathbb{Q}(\zeta_8)$ có bậc $[K:\mathbb{Q}] = \varphi(8) = 4$.
> 2. $\operatorname{Gal}(\mathbb{Q}(\zeta_8)/\mathbb{Q}) \cong (\mathbb{Z}/8\mathbb{Z})^\times = \{1,3,5,7\} \cong V_4 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$.
> 3. $V_4$ có đúng $3$ nhóm con cấp $2$, tương ứng $3$ trường trung gian bậc $2$ trên $\mathbb{Q}$: $\mathbb{Q}(\sqrt{2})$ (cố định bởi $\zeta_8 \mapsto \zeta_8^7$), $\mathbb{Q}(i)$ (cố định bởi $\zeta_8 \mapsto \zeta_8^5$), và $\mathbb{Q}(i\sqrt{2})$ (cố định bởi $\zeta_8 \mapsto \zeta_8^3$).

### Bài 13 (⭐⭐⭐⭐ — Berkeley / Dummit–Foote): Đa thức bậc 5 không giải được bằng căn thức
**Đề bài**: Chứng minh đa thức $f(x) = x^5 - 6x + 3 \in \mathbb{Q}[x]$ không giải được bằng căn thức trên $\mathbb{Q}$.

> [!hint]- Hướng dẫn
> 1. Theo tiêu chuẩn Eisenstein với $p = 3$, $f(x)$ bất khả quy trên $\mathbb{Q}$, nên $5 \mid |\operatorname{Gal}(f/\mathbb{Q})|$. Theo định lý Cauchy, $G = \operatorname{Gal}(f/\mathbb{Q}) \le S_5$ chứa một $5$-chu trình.
> 2. Khảo sát hàm số $f'(x) = 5x^4 - 6 = 0 \iff x = \pm (6/5)^{1/4}$. Ta có $f(-2) = -17 < 0$, $f(-1) = 8 > 0$, $f(1) = -2 < 0$, $f(2) = 23 > 0$, nên $f$ có đúng $3$ nghiệm thực và $2$ nghiệm phức liên hợp.
> 3. Phép liên hợp phức cảm sinh một phép chuyển vị ($2$-chu trình) trong $G$. Một nhóm con của $S_p$ ($p$ nguyên tố) chứa cả $p$-chu trình và $2$-chu trình thì bằng toàn bộ $S_p$. Vậy $G \cong S_5$, không giải được $\implies f$ không giải được bằng căn thức.

### Bài 14 (⭐⭐⭐ — Artin): Nhóm Galois của mở rộng trường hữu hạn
**Đề bài**: Chứng minh $\mathbb{F}_{p^n}/\mathbb{F}_p$ là mở rộng Galois với nhóm Galois xyclic cấp $n$, sinh bởi tự đẳng cấu Frobenius $\phi(x) = x^p$.

> [!hint]- Hướng dẫn
> 1. $\mathbb{F}_{p^n}$ là trường phân rã của đa thức tách được $x^{p^n} - x$ (vì đạo hàm $(x^{p^n} - x)' = -1 \ne 0$) trên $\mathbb{F}_p$, nên $\mathbb{F}_{p^n}/\mathbb{F}_p$ là mở rộng Galois cấp $n$.
> 2. Trong đặc số $p$, $(a+b)^p = a^p + b^p$ và $(ab)^p = a^p b^p$, nên $\phi(x) = x^p$ là một tự đẳng cấu của $\mathbb{F}_{p^n}$ cố định $\mathbb{F}_p$ (theo định lý Fermat nhỏ).
> 3. Nếu $\phi^k = \mathrm{id}$ với $1 \le k < n$, thì mọi phần tử $x \in \mathbb{F}_{p^n}$ là nghiệm của $x^{p^k} - x = 0$, vô lý vì đa thức này có tối đa $p^k < p^n$ nghiệm. Vậy cấp của $\phi$ đúng bằng $n$, nên $\operatorname{Gal}(\mathbb{F}_{p^n}/\mathbb{F}_p) = \langle \phi \rangle \cong \mathbb{Z}_n$.

### Bài 15 (⭐⭐⭐⭐ — Putnam / Dummit–Foote): Phần tử nguyên thủy và đa thức tối tiểu
**Đề bài**: (a) Chứng minh $\mathbb{Q}(\sqrt{2}, \sqrt{3}) = \mathbb{Q}(\sqrt{2} + \sqrt{3})$ và tìm đa thức tối tiểu của $\alpha = \sqrt{2} + \sqrt{3}$ trên $\mathbb{Q}$. (b) Tìm một phần tử nguyên thủy $\beta$ sao cho $\mathbb{Q}(\sqrt{2}, \sqrt[3]{2}) = \mathbb{Q}(\beta)$.

> [!hint]- Hướng dẫn
> 1. (a) Ta có $\alpha^2 = 5 + 2\sqrt{6} \implies \sqrt{6} \in \mathbb{Q}(\alpha)$, lại có $\alpha(\sqrt{6}) = 2\sqrt{3} + 3\sqrt{2}$, kết hợp với $\alpha = \sqrt{2}+\sqrt{3}$ suy ra $\sqrt{2}, \sqrt{3} \in \mathbb{Q}(\alpha)$. Bình phương $\alpha^2 - 5 = 2\sqrt{6}$ được $\alpha^4 - 10\alpha^2 + 1 = 0$. Vì $[\mathbb{Q}(\sqrt{2},\sqrt{3}):\mathbb{Q}] = 4$, đa thức $x^4 - 10x^2 + 1$ là đa thức tối tiểu.
> 2. (b) Đặt $\beta = \sqrt[6]{2}$. Khi đó $\beta^3 = \sqrt{2}$ và $\beta^2 = \sqrt[3]{2}$, nên $\mathbb{Q}(\sqrt{2}, \sqrt[3]{2}) \subseteq \mathbb{Q}(\sqrt[6]{2})$. Ngược lại $\beta = \sqrt{2}/\sqrt[3]{2} \in \mathbb{Q}(\sqrt{2}, \sqrt[3]{2})$. Vậy $\mathbb{Q}(\sqrt{2}, \sqrt[3]{2}) = \mathbb{Q}(\sqrt[6]{2})$.

### Bài 16 (⭐⭐⭐⭐ — Berkeley): Dựng hình bằng thước và compa (Định lý Gauss–Wantzel)
**Đề bài**: Sử dụng lý thuyết Galois, chứng minh không thể chia ba góc $60^\circ$ (hay dựng đều $9$-giác) bằng thước và compa, trong khi $17$-giác đều thì dựng được.

> [!hint]- Hướng dẫn
> 1. Một số thực $\alpha$ dựng được bằng thước và compa chỉ khi $[\mathbb{Q}(\alpha):\mathbb{Q}]$ là lũy thừa của $2$ (và thực chất tương đương với việc trường phân rã có bậc là $2^k$).
> 2. Chia ba góc $60^\circ$ tương đương dựng $\alpha = \cos 20^\circ$. Từ $\cos 60^\circ = 4\cos^3 20^\circ - 3\cos 20^\circ$, đặt $u = 2\cos 20^\circ$ ta được $u^3 - 3u - 1 = 0$. Đa thức này không có nghiệm hữu tỷ ($\pm 1$) nên bất khả quy bậc $3$ trên $\mathbb{Q}$. Vì $3$ không là lũy thừa của $2$, không dựng được.
> 3. Với $17$-giác đều: $[\mathbb{Q}(\zeta_{17}):\mathbb{Q}] = \varphi(17) = 16 = 2^4$, nhóm Galois $\mathbb{Z}_{16}$ là $2$-nhóm Abel nên tồn tại tháp mở rộng bậc $2$: $\mathbb{Q} = K_0 \subset K_1 \subset K_2 \subset K_3 \subset K_4 = \mathbb{Q}(\zeta_{17})$, do đó dựng được.

## 3. BẢNG PHÂN LOẠI KIỂU BÀI (ĐỂ NHẬN DIỆN NHANH)

| Kiểu bài | Đặc điểm nhận dạng | Công cụ chính | Mức độ |
|----------|-------------------|---------------|--------|
| **Bậc 2** | $x^2+bx+c$ | Discriminant, Eisenstein | ⭐ |
| **Bậc 3** | $x^3+px+q$ | $\Delta = -4p^3-27q^2$, reduction mod $p$ | ⭐⭐ |
| **Bậc 4** | $x^4+...$ | Resolvent cubic, reduction mod $p$, discriminant | ⭐⭐⭐ |
| **Trường cyclo** | $x^n-1$, $\Phi_n(x)$ | $(\mathbb{Z}/n\mathbb{Z})^\times$ | ⭐⭐ |
| **$x^n-a$** | $a$ không lũy thừa | Bán trực tích $\mathbb{Z}/n\mathbb{Z} \rtimes (\mathbb{Z}/n\mathbb{Z})^\times$ | ⭐⭐⭐ |
| **Correspondence** | Cho $E/F$ Galois, tìm $K$ trung gian | Con nhóm của $\text{Gal}(E/F)$ | ⭐⭐⭐ |
| **Giải được căn thức** | Bậc $\ge 5$, hoặc nhóm không giải được | Check nhóm giải được (solvable) | ⭐⭐⭐⭐ |
| **Reduction mod $p$** | Bất kỳ bậc nào | Phân tích $f \pmod p$, chu kỳ $\to$ hoán vị | ⭐⭐⭐ |

---

## 4. PHÂN TÍCH SAI LẦM (ĐIỀN SAU KHI LÀM BÀI)

### Mẫu điền:
| Bài | Sai lầm | Nguyên nhân | Cách sửa | Ngày review |
|-----|---------|-------------|----------|-------------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

### Danh sách sai lầm điển hình cần tránh:
- [ ] **Nhầm trường phân rã**: Tính $\mathbb{Q}(\alpha)$ thay vì $\mathbb{Q}(\alpha_1,\dots,\alpha_n)$
- [ ] **Sai bậc mở rộng**: Quên nhân bậc khi gcd = 1, hoặc nhân sai khi không nguyên tố cùng nhau
- [ ] **Quên kiểm tra tách biệt** (đặc tính $p$)
- [ ] **Discriminant**: Quên $\Delta$ bình phương $\Leftrightarrow$ nhóm $\subseteq A_n$
- [ ] **Nhóm Galois ≠ $S_n$/$A_n$**: Luôn là nhóm CON của $S_n$
- [ ] **Reduction mod $p$**: Dùng $p$ chia discriminant (bad reduction)
- [ ] **Giải được bằng căn thức**: Nhầm "có công thức nghiệm" với "nhóm giải được"
- [ ] **Correspondence**: Quên $K/F$ Galois $\Leftrightarrow$ $\text{Gal}(E/K) \trianglelefteq \text{Gal}(E/F)$
- [ ] **Klein 4 vs Cyclic 4**: Không phân biệt được khi bậc 4

---

## 5. PROGRESS TRACKING (THEO DÕI TIẾN ĐỘ)

| Bài | Lần 1 (Ngày) | Đúng/Sai | Lần 2 (Ngày +3) | Lần 3 (Ngày +7) | Lần 4 (Tuần sau) | Đạt chuẩn (25-30p, không tra) |
|-----|--------------|----------|-----------------|-----------------|------------------|-------------------------------|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |

> **Tiêu chí "Đạt chuẩn"**: Làm đúng toàn bộ, không tra tài liệu, thời gian 25-30 phút, viết lời giải chặt chẽ theo mẫu OLP.

---

## 6. MẪU GIẢI CHUẨN CHO BÀI TOÁN OLP (COPY ĐỂ DÙNG)

> **Mẫu lời giải hoàn chỉnh**:
> **Bài**: Tìm nhóm Galois của $f(x) = \dots$ trên $\mathbb{Q}$. Xét $f$ có giải được bằng căn thức không.
> 
> **Giải**:
> 
> **Bước 1: Kiểm tra bất khả quy**
> $f(x)$ bất khả quy trên $\mathbb{Q}$ vì \dots (Eisenstein $p=\dots$ / modulo $p$ / rational root test)
> 
> **Bước 2: Tính discriminant** (nếu bậc $\le 4$)
> $\Delta = \dots$
> - Nếu $\Delta$ là bình phương $\Rightarrow \text{Gal} \subseteq A_n$
> - Nếu $\Delta$ không phải bình phương $\Rightarrow \text{Gal} \not\subseteq A_n$
> 
> **Bước 3: Xác định trường phân rã và bậc mở rộng**
> Các nghiệm: $\dots$
> $E = \mathbb{Q}(\dots)$
> $[E:\mathbb{Q}] = \dots$ (tính bằng tháp mở rộng)
> 
> **Bước 4: Ước lượng nhóm Galois**
> $|\text{Gal}(E/\mathbb{Q})| = [E:\mathbb{Q}] = \dots$
> Nhóm Galois là nhóm con của $S_n$ có bậc $\dots$
> 
> **Bước 5: Dùng reduction modulo $p$** (nếu cần)
> - Mod $p_1$: $f(x) \equiv \dots$ $\Rightarrow$ nhóm chứa \dots
> - Mod $p_2$: $f(x) \equiv \dots$ $\Rightarrow$ nhóm chứa \dots
> 
> **Bước 6: Xác định chính xác nhóm**
> Kết hợp thông tin $\Rightarrow \text{Gal}(E/\mathbb{Q}) \cong \dots$
> 
> **Bước 7: Xét giải được bằng căn thức**
> Nhóm $\dots$ là nhóm giải được / không giải được vì \dots
> $\Rightarrow$ $f(x)$ giải được / không giải được bằng căn thức.

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Galois-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (6 Patterns)]]
- **INDEX Patterns**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]