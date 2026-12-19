---
title: "[Pattern] Lý thuyết Galois - Group, Tự đồng cấu, Giải được bằng căn thức"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/galois
aliases:
  - "[Pattern] Lý thuyết Galois"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Galois-Theory]]"
priority: advanced
study_status: todo
---

# 📐 LÝ THUYẾT GALOIS - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Tìm nhóm Galois của đa thức, trường phân rã, Correspondence cơ bản, xét giải được bằng căn thức. Pattern **cao** (DS 2026 Tuần 4-5, Kỷ yếu 2023, 2022).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Trường phân rã (Splitting field), nhóm Galois, Correspondence cơ bản (Fundamental theorem), tách biệt (separable), chuẩn tắc (normal), giải được bằng căn thức (solvable by radicals), nhóm giải được (solvable group)
- **Điều kiện**: Đa thức trên $\mathbb{Q}$ hoặc trường đặc tính 0, đa thức tách biệt
- **Dạng toán thường gặp**:
  - Tìm nhóm Galois của đa thức $f(x) \in \mathbb{Q}[x]$
  - Xét đa thức có giải được bằng căn thức không
  - Tìm các trường trung gian qua Galois correspondence
  - Các trường cyclo: $\mathbb{Q}(\zeta_n)$, $\mathbb{Q}(\sqrt[n]{a})$
  - Bậc mở rộng, bậc nhóm Galois

---

## 2. CÁC KHÁI NIỆM VÀ ĐỊNH LÝ CỐT LÕI (CHEATSHEET ĐẦY ĐỦ)

### 2.1. Trường phân rã (Splitting Field)
> **Định nghĩa**: Cho $f(x) \in F[x]$. Trường mở rộng $E/F$ gọi là **trường phân rã** của $f$ trên $F$ nếu:
> 1. $f(x)$ phân tích thành nhân tử bậc 1 trong $E[x]$: $f(x) = a(x-\alpha_1)\dots(x-\alpha_n)$
> 2. $E = F(\alpha_1, \dots, \alpha_n)$ (được sinh bởi các nghiệm)

**Tính chất**:
- Trường phân rã tồn tại và duy nhất đồng cấu (cố định $F$)
- $[E:F] \le n!$ với $n = \deg f$
- Nếu $f$ tách biệt $\Rightarrow E/F$ là mở rộng Galois

### 2.2. Nhóm Galois
> **Định nghĩa**: Với mở rộng trường $E/F$, nhóm Galois là:
> $$ \text{Gal}(E/F) = \text{Aut}_F(E) = \{\sigma: E \to E \mid \sigma \text{ tự đồng cấu trường}, \sigma|_F = \text{id}_F \} $$

**Tính chất cơ bản**:
- $|\text{Gal}(E/F)| \le [E:F]$
- Đẳng thức xảy ra $\Leftrightarrow E/F$ là mở rộng Galois (chuẩn tắc + tách biệt)
- Nếu $E$ là trường phân rã của $f$ tách biệt $\Rightarrow E/F$ Galois

### 2.3. Mở rộng Galois (Chuẩn tắc + Tách biệt)
> **Định nghĩa**: Mở rộng $E/F$ gọi là **Galois** nếu thỏa mãn một trong các điều kiện tương đương:
> 1. $E/F$ chuẩn tắc (normal) và tách biệt (separable)
> 2. $E$ là trường phân rã của một đa thức tách biệt trên $F$
> 3. $|\text{Gal}(E/F)| = [E:F]$
> 4. Trường cố định của $\text{Gal}(E/F)$ chính là $F$: $E^{\text{Gal}(E/F)} = F$

**Chuẩn tắc**: Mọi đa thức tối thiểu của phần tử trong $E$ tách hoàn toàn trong $E$.
**Tách biệt**: Mọi đa thức tối thiểu không có nghiệm bội (tự động đúng nếu $\text{char} F = 0$).

### 2.4. Định lý Cơ bản của Lý thuyết Galois (Fundamental Theorem)
> [!theorem] **Định lý Cơ bản**
> Cho $E/F$ là mở rộng Galois, $G = \text{Gal}(E/F)$. Khi đó có **mối tương ứng 1-1** bảo toàn thứ tự ngược:
> $$ \{\text{Trường trung gian } K: F \subseteq K \subseteq E\} \longleftrightarrow \{\text{Con nhóm } H \le G\} $$
> 
> **Tương ứng**:
> - $K \mapsto \text{Gal}(E/K) = \{\sigma \in G \mid \sigma|_K = \text{id}_K\}$
> - $H \mapsto E^H = \{x \in E \mid \sigma(x) = x, \forall \sigma \in H\}$
> 
> **Tính chất**:
> - $[E:K] = |H|$, $[K:F] = [G:H]$
> - $K/F$ là Galois $\Leftrightarrow H \trianglelefteq G$ (con nhóm chuẩn tắc)
> - Nếu $K/F$ Galois: $\text{Gal}(K/F) \cong G/H$

### 2.5. Nhóm Galois của các đa thức phổ biến

| Đa thức | Trường phân rã | Nhóm Galois | Bậc |
|----------|----------------|-------------|-----|
| $x^n - 1$ | $\mathbb{Q}(\zeta_n)$, $\zeta_n = e^{2\pi i/n}$ | $(\mathbb{Z}/n\mathbb{Z})^\times$ | $\varphi(n)$ |
| $x^n - a$ ($a$ không phải lũy thừa) | $\mathbb{Q}(\sqrt[n]{a}, \zeta_n)$ | Bán trực tích $\mathbb{Z}/n\mathbb{Z} \rtimes (\mathbb{Z}/n\mathbb{Z})^\times$ | $n\varphi(n)$ |
| $x^3 - 2$ | $\mathbb{Q}(\sqrt[3]{2}, \zeta_3)$ | $S_3$ (bậc 6) | 6 |
| $x^4 - 2$ | $\mathbb{Q}(\sqrt[4]{2}, i)$ | $D_8$ (nhóm dihedral bậc 8) | 8 |
| $x^5 - 1$ | $\mathbb{Q}(\zeta_5)$ | $(\mathbb{Z}/5\mathbb{Z})^\times \cong \mathbb{Z}/4\mathbb{Z}$ | 4 |
| $(x^2-2)(x^2-3)$ | $\mathbb{Q}(\sqrt{2},\sqrt{3})$ | $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ | 4 |

### 2.6. Giải được bằng căn thức (Solvability by Radicals)
> **Định nghĩa**: Đa thức $f(x) \in F[x]$ gọi là **giải được bằng căn thức** nếu trường phân rã $E$ của $f$ có thể nhúng vào một mở rộng gốc (radical extension): tồn tại chuỗi $F = F_0 \subset F_1 \subset \dots \subset F_k$ sao cho $E \subseteq F_k$ và $F_{i+1} = F_i(\alpha_i)$ với $\alpha_i^{n_i} \in F_i$.

> [!theorem] **Định lý Galois (Điều kiện cần và đủ)**
> Đa thức $f(x) \in F[x]$ ($\text{char} F = 0$) giải được bằng căn thức $\Leftrightarrow$ nhóm Galois $\text{Gal}(E/F)$ là **nhóm giải được (solvable group)**.

**Nhóm giải được**: Nhóm $G$ có chuỗi con nhóm $G = G_0 \triangleright G_1 \triangleright \dots \triangleright G_k = \{e\}$ sao cho các thương $G_i/G_{i+1}$ là **Abel**.

**Hệ quả quan trọng**:
- $\deg f \le 4$: Luôn giải được bằng căn thức (nhóm Galois con của $S_n$, $S_n$ giải được với $n \le 4$)
- $\deg f \ge 5$: Có đa thức KHÔNG giải được (ví dụ $x^5 - x - 1$ có nhóm Galois $S_5$ không giải được)
- $A_n$ đơn giản với $n \ge 5$ $\Rightarrow$ $S_n$ không giải được với $n \ge 5$

### 2.7. Các công cụ tính nhóm Galois thực tế

**1. Đa thức bậc 2**: $x^2 + bx + c$
- $\Delta = b^2 - 4c$
- $\Delta$ là bình phương trong $\mathbb{Q} \Rightarrow \text{Gal} \cong \{e\}$ (trường phân rã là $\mathbb{Q}$)
- $\Delta$ không phải bình phương $\Rightarrow \text{Gal} \cong \mathbb{Z}/2\mathbb{Z}$

**2. Đa thức bậc 3**: $f(x) = x^3 + px + q$ (dạng khử)
- $\Delta = -4p^3 - 27q^2$ (phân biệt)
- $\Delta$ là bình phương trong $\mathbb{Q} \Rightarrow \text{Gal} \cong A_3 \cong \mathbb{Z}/3\mathbb{Z}$
- $\Delta$ không phải bình phương $\Rightarrow \text{Gal} \cong S_3$

**3. Đa thức bậc 4**: Sử dụng đa thức giải (resolvent cubic)
- Tính resolvent cubic $\theta^3 - c_2\theta^2 + (c_1c_3 - 4c_4)\theta - (c_1^2c_4 - 4c_2c_4 + c_3^2) = 0$
- Xét nhóm Galois của resolvent $\to$ suy ra nhóm Galois của đa thức bậc 4

**4. Eisenstein criterion**: Nếu $f(x)$ thỏa Eisenstein tại $p$ $\Rightarrow$ $f$ bất khả quy, nhóm Galois chứa $p$-cycle

**5. Réduction modulo $p$**: Giảm đa thức modulo các số nguyên tố $p$ không chia discriminant $\to$ xem chu kỳ phân tích $\to$ suy ra nhóm Galois chứa các hoán vị tương ứng

---

## 3. THUẬT TOÁN TÌM NHÓM GALOIS (QUY TRÌNH CHUẨN)

| Bước | Hành động | Chi tiết |
|------|-----------|----------|
| 1 | **Kiểm tra bất khả quy** | Eisenstein, modulo $p$, rational root test |
| 2 | **Tính discriminant** $\Delta$ | Nếu $\Delta$ là bình phương $\Rightarrow$ nhóm con của $A_n$ |
| 3 | **Xét trường phân rã** | Tìm các nghiệm, xác định $[E:\mathbb{Q}]$ |
| 4 | **Ước lượng nhóm Galois** | $\vert\text{Gal}\vert = [E:\mathbb{Q}]$, nhóm con của $S_n$ |
| 5 | **Dùng reduction modulo $p$** | Phân tích $f \pmod p$, chu kỳ $\leftrightarrow$ kiểu hoán vị trong nhóm |
| 6 | **Xác định chính xác** | Kết hợp các thông tin: $\Delta$, bậc mở rộng, reduction mod $p$ |
| 7 | **Xét giải được bằng căn thức** | Kiểm tra nhóm có giải được không (solvable) |

---

## 4. VÍ DỤ MINH HỌA CHI TIẾT

### Ví dụ 1: $f(x) = x^3 - 2$ trên $\mathbb{Q}$
> **Giải**:
> - Bất khả quy (Eisenstein $p=2$)
> - Nghiệm: $\sqrt[3]{2}, \zeta_3\sqrt[3]{2}, \zeta_3^2\sqrt[3]{2}$ với $\zeta_3 = e^{2\pi i/3}$
> - Trường phân rã: $E = \mathbb{Q}(\sqrt[3]{2}, \zeta_3)$
> - $[\mathbb{Q}(\sqrt[3]{2}):\mathbb{Q}] = 3$, $[\mathbb{Q}(\zeta_3):\mathbb{Q}] = 2$, $\gcd(3,2)=1$
> - $[E:\mathbb{Q}] = 3 \times 2 = 6$
> - $|\text{Gal}| = 6$, nhóm con của $S_3$ bậc 6 $\Rightarrow$ $\text{Gal} \cong S_3$
> - $S_3$ giải được (chuỗi $S_3 \triangleright A_3 \triangleright \{e\}$) $\Rightarrow$ **giải được bằng căn thức**

### Ví dụ 2: $f(x) = x^4 - 2$ trên $\mathbb{Q}$
> **Giải**:
> - Bất khả quy (Eisenstein $p=2$)
> - Nghiệm: $\sqrt[4]{2}, i\sqrt[4]{2}, -\sqrt[4]{2}, -i\sqrt[4]{2}$
> - $E = \mathbb{Q}(\sqrt[4]{2}, i)$
> - $[\mathbb{Q}(\sqrt[4]{2}):\mathbb{Q}] = 4$, $[\mathbb{Q}(i):\mathbb{Q}] = 2$
> - $[E:\mathbb{Q}] = 8$
> - $|\text{Gal}| = 8$, nhóm con của $S_4$ bậc 8 $\Rightarrow$ $\text{Gal} \cong D_8$
> - $D_8$ giải được $\Rightarrow$ **giải được bằng căn thức**

### Ví dụ 3: $f(x) = x^5 - x - 1$ (Ví dụ không giải được)
> **Giải**:
> - Modulo 2: $x^5 + x + 1 = (x^2 + x + 1)(x^3 + x^2 + 1)$ trong $\mathbb{F}_2[x]$
> - $\Rightarrow$ Nhóm Galois chứa hoán vị dạng $(2)(3)$ (transposition + 3-cycle)
> - Modulo 3: $x^5 - x - 1$ bất khả quy trong $\mathbb{F}_3[x]$
> - $\Rightarrow$ Nhóm Galois chứa 5-cycle
> - Nhóm con của $S_5$ chứa 5-cycle và transposition $\Rightarrow$ là $S_5$ (vì $S_5$ sinh bởi 5-cycle và transposition)
> - $S_5$ **KHÔNG giải được** ($A_5$ đơn giản) $\Rightarrow$ **KHÔNG giải được bằng căn thức**

### Ví dụ 4: Trường cyclo $\mathbb{Q}(\zeta_n)$
> **Định lý**: $\text{Gal}(\mathbb{Q}(\zeta_n)/\mathbb{Q}) \cong (\mathbb{Z}/n\mathbb{Z})^\times$
> - Tự đồng cấu $\sigma_k: \zeta_n \mapsto \zeta_n^k$ với $\gcd(k,n)=1$
> - Nhóm Abel $\Rightarrow$ luôn giải được bằng căn thức
> - Ví dụ: $n=7$, $(\mathbb{Z}/7\mathbb{Z})^\times \cong \mathbb{Z}/6\mathbb{Z}$, $x^6+x^5+x^4+x^3+x^2+x+1$ giải được

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (SAI LẦM HAY MẮC PHẢI)

> [!warning] **Sai lầm thường gặp - CẤN TRỪ**
> - ❌ **Nhầm trường phân rã với trường sinh bởi một nghiệm**: $\mathbb{Q}(\sqrt[3]{2})$ **KHÔNG** là trường phân rã của $x^3-2$ (thiếu $\zeta_3$)
> - ❌ **Quên kiểm tra tách biệt**: Ở đặc tính $p>0$, cần check $f' \neq 0$ hoặc $\gcd(f,f')=1$
> - ❌ **Sai bậc mở rộng**: $[\mathbb{Q}(\sqrt[3]{2}, \zeta_3):\mathbb{Q}] = 6$ chứ **KHÔNG** phải 3
> - ❌ **Nhầm nhóm Galois với nhóm hoán vị**: Nhóm Galois là nhóm con của $S_n$, không nhất thiết là $S_n$ hay $A_n$ toàn bộ
> - ❌ **Discriminant**: Quên rằng $\Delta$ bình phương $\Leftrightarrow$ nhóm Galois $\subseteq A_n$ (chỉ chứa hoán vị chẵn)
> - ❌ **Giải được bằng căn thức**: "Giải được" $\neq$ "có công thức nghiệm". Bậc 5 có thể giải được (nhóm giải được) hoặc không (nhóm không giải được)
> - ❌ **Reduction mod $p$**: Chỉ áp dụng cho $p$ không chia discriminant (good reduction)
> - ❌ **Correspondence**: Quên rằng $K/F$ Galois $\Leftrightarrow$ $\text{Gal}(E/K) \trianglelefteq \text{Gal}(E/F)$

---

## 6. MẪU GIẢI CHUẨN CHO BÀI TOÁN OLP

> **Mẫu lời giải**:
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

- **File bài tập**: [[Pattern-Ex-DS-Galois-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (6 Patterns)]]
- **Kỷ yếu liên quan**: 
  - [[ky-yeu-olp#OLP 2023 (Lần 29)|DS 2023 Bảng A C3]] - Nhóm Galois bậc 4
  - [[ky-yeu-olp#OLP 2022 (Lần 28)|DS 2022 Bảng B C2]] - Trường cyclo
  - [[olp-2026-lectures#Đại Số (Tuần 1-7)|DS 2026 Tuần 4-5]] - Lý thuyết Galois cơ bản
- **INDEX Patterns**: [[INDEX-Patterns#🧩 Đại Số Trừu Tượng & Tuyến Tính Cao Cấp (6 Patterns)]]