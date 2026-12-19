---
title: "[Pattern] Bất đẳng thức Hạng - Định lý Sylvester, Frobenius & Rank-Nullity"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/ma-tran
aliases:
  - "[Pattern] Bất đẳng thức hạng ma trận"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Rank-Inequalities]]"
  - "[[Pattern-DS-Determinant-Identities]]"
  - "[[Pattern-DS-Spectral-Theorem]]"
priority: core
study_status: todo
---

# 📐 BẤT ĐẲNG THỨC HẠNG (RANK INEQUALITIES) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững các định lý và bất đẳng thức nền tảng về hạng của ma trận và ánh xạ tuyến tính, Định lý Rank-Nullity (Số chiều Hạch - Hạng), Bất đẳng thức Sylvester cho tích hai ma trận, Bất đẳng thức Frobenius cho tích ba ma trận, bất đẳng thức cộng tính và trừ tính hạng của tổng hai ma trận $\operatorname{rank}(A \pm B)$, công thức số chiều Grassmann áp dụng cho không gian hạch và không gian ảnh, hạng của ma trận khối và phần bù Schur, dãy số hạng của các lũy thừa $\operatorname{rank}(A^k)$, và kỹ thuật chuyển đổi tương đương giữa hạng ma trận và số chiều không gian con. Pattern **cực kỳ quan trọng, xuất hiện liên tục trong đề thi OLP Sinh viên toàn quốc** (Kỷ yếu 2023, 2022, 2019, 2018, 2016, DS 2026 Tuần 4).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Hạng của ma trận ($\operatorname{rank}(A)$), số chiều không gian ảnh ($\dim \operatorname{Im}(A)$), số chiều hạch / hạt nhân ($\dim \ker(A)$ / $\operatorname{nullity}(A)$), định lý Rank-Nullity, bất đẳng thức Sylvester ($\operatorname{rank}(AB) \ge \operatorname{rank}(A) + \operatorname{rank}(B) - n$), bất đẳng thức Frobenius ($\operatorname{rank}(ABC) + \operatorname{rank}(B) \ge \operatorname{rank}(AB) + \operatorname{rank}(BC)$), bất đẳng thức tam giác cho hạng ma trận ($|\operatorname{rank}(A) - \operatorname{rank}(B)| \le \operatorname{rank}(A \pm B) \le \operatorname{rank}(A) + \operatorname{rank}(B)$), công thức số chiều Grassmann ($\dim(U + V) = \dim U + \dim V - \dim(U \cap V)$), ma trận khối (Block matrix), phần bù Schur (Schur complement), ma trận lũy đẳng ($A^2 = A$), ma trận lũy linh ($A^k = 0$).
- **Dấu hiệu đặc trưng trong đề thi**:
  - Đề bài cho các quan hệ ma trận như $AB = 0$, $A^2 = A$, $A^k = 0$, hoặc $A + B = AB$ và yêu cầu đánh giá hoặc tính chính xác hạng của một biểu thức ma trận.
  - Yêu cầu chứng minh bất đẳng thức chứa $\operatorname{rank}(AB)$, $\operatorname{rank}(A+B)$, $\operatorname{rank}(A^k)$.
  - Tìm giá trị lớn nhất, giá trị nhỏ nhất của $\dim(\ker A \cap \ker B)$ hoặc $\dim(\operatorname{Im} A \cap \operatorname{Im} B)$.
  - Đánh giá số chiều không gian nghiệm của hệ phương trình tuyến tính đồng thời.

---

## 2. CÁC ĐỊNH LÝ VÀ BẤT ĐẲNG THỨC CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Định lý Rank-Nullity (Số chiều Hạch - Hạng)
Cho $T: V \to W$ là ánh xạ tuyến tính giữa hai không gian vector hữu hạn chiều trên trường $F$, biểu diễn bởi ma trận $A \in M_{m \times n}(F)$ (với $V = F^n, W = F^m$).
> [!theorem] **Định lý Rank-Nullity**
> $$ \operatorname{rank}(A) + \dim \ker(A) = n $$
> trong đó:
> - $\operatorname{rank}(A) = \dim \operatorname{Im}(A)$: Số chiều của không gian ảnh (số cột độc lập tuyến tính, số dòng độc lập tuyến tính).
> - $\dim \ker(A) = \operatorname{nullity}(A)$: Số chiều của không gian nghiệm của hệ phương trình thuần nhất $Ax = 0$.
> - $n$: Số cột của ma trận $A$ (số chiều không gian nguồn).

### 2.2. Bất đẳng thức Sylvester cho Tích hai Ma trận
Cho hai ma trận $A \in M_{m \times n}(F)$ và $B \in M_{n \times p}(F)$.
> [!theorem] **Bất đẳng thức Sylvester**
> $$ \operatorname{rank}(A) + \operatorname{rank}(B) - n \le \operatorname{rank}(AB) \le \min(\operatorname{rank}(A), \operatorname{rank}(B)) $$

**Bản chất hình học và Công thức Khuyết tật Sylvester**:
Xét ánh xạ thu hẹp $\phi = B|_{\ker(AB)}: \ker(AB) \to \operatorname{Im}(B) \cap \ker(A)$ cho bởi $\phi(x) = Bx$.
- Hạt nhân: $\ker(\phi) = \{x \in \ker(AB) : Bx = 0\} = \ker(B)$.
- Ánh xạ $\phi$ là một toàn ánh lên $\operatorname{Im}(B) \cap \ker(A)$.
- Áp dụng Rank-Nullity cho $\phi$:
  $$ \dim \ker(AB) = \dim \ker(B) + \dim(\operatorname{Im}(B) \cap \ker(A)) $$
- Thay $\dim \ker(AB) = p - \operatorname{rank}(AB)$ và $\dim \ker(B) = p - \operatorname{rank}(B)$, ta thu được:
  $$ \operatorname{rank}(B) - \operatorname{rank}(AB) = \dim(\operatorname{Im}(B) \cap \ker(A)) $$
- Vì $\operatorname{Im}(B) \cap \ker(A) \subseteq \ker(A)$, ta có $\dim(\operatorname{Im}(B) \cap \ker(A)) \le \dim \ker(A) = n - \operatorname{rank}(A)$.
- Suy ra ngay:
  $$ \operatorname{rank}(B) - \operatorname{rank}(AB) \le n - \operatorname{rank}(A) \iff \operatorname{rank}(AB) \ge \operatorname{rank}(A) + \operatorname{rank}(B) - n $$

> [!important] **Điều kiện Đạt Dấu Bằng trong Bất đẳng thức Sylvester**
> 1. $\operatorname{rank}(AB) = \operatorname{rank}(A) + \operatorname{rank}(B) - n \iff \operatorname{Im}(B) + \ker(A) = F^n$.
> 2. Trường hợp đặc biệt $AB = 0$:
>    $$ AB = 0 \iff \operatorname{Im}(B) \subseteq \ker(A) \implies \operatorname{rank}(A) + \operatorname{rank}(B) \le n $$

### 2.3. Bất đẳng thức Frobenius cho Tích ba Ma trận
Cho ba ma trận có kích thước phù hợp để nhân được: $A \in M_{m \times n}(F), B \in M_{n \times p}(F), C \in M_{p \times q}(F)$.
> [!theorem] **Bất đẳng thức Frobenius**
> $$ \operatorname{rank}(ABC) + \operatorname{rank}(B) \ge \operatorname{rank}(AB) + \operatorname{rank}(BC) $$

*Hệ quả*: Khi chọn $B = I_n$, bất đẳng thức Frobenius trở về đúng bất đẳng thức Sylvester:
$$ \operatorname{rank}(AC) + n \ge \operatorname{rank}(A) + \operatorname{rank}(C) \iff \operatorname{rank}(AC) \ge \operatorname{rank}(A) + \operatorname{rank}(C) - n $$

### 2.4. Bất đẳng thức cho Hạng của Tổng hai Ma trận (Subadditivity)
Cho $A, B \in M_{m \times n}(F)$ là hai ma trận cùng kích thước.
> [!theorem] **Bất đẳng thức Hạng của Tổng**
> $$ |\operatorname{rank}(A) - \operatorname{rank}(B)| \le \operatorname{rank}(A \pm B) \le \operatorname{rank}(A) + \operatorname{rank}(B) $$
> - **Chiều trên**: Xuất phát từ $\operatorname{Im}(A + B) \subseteq \operatorname{Im}(A) + \operatorname{Im}(B)$, lấy số chiều hai vế:
>   $$ \operatorname{rank}(A+B) = \dim \operatorname{Im}(A+B) \le \dim(\operatorname{Im}(A) + \operatorname{Im}(B)) \le \dim \operatorname{Im}(A) + \dim \operatorname{Im}(B) = \operatorname{rank}(A) + \operatorname{rank}(B) $$
> - **Điều kiện đạt dấu bằng phía trên**:
>   $$ \operatorname{rank}(A+B) = \operatorname{rank}(A) + \operatorname{rank}(B) \iff \begin{cases} \operatorname{Im}(A) \cap \operatorname{Im}(B) = \{0\} \\ \operatorname{Im}(A^T) \cap \operatorname{Im}(B^T) = \{0\} \end{cases} $$
> - **Chiều dưới**: Áp dụng chiều trên cho $A = (A+B) + (-B)$:
>   $$ \operatorname{rank}(A) \le \operatorname{rank}(A+B) + \operatorname{rank}(B) \implies \operatorname{rank}(A+B) \ge \operatorname{rank}(A) - \operatorname{rank}(B) $$

### 2.5. Công thức Số chiều Grassmann và Không gian Hạch
Cho $A, B \in M_{m \times n}(F)$.
- **Giao của các hạt nhân**:
  $$ \ker(A) \cap \ker(B) = \ker\begin{pmatrix} A \\ B \end{pmatrix} $$
- **Áp dụng công thức Grassmann**:
  $$ \dim(\ker A + \ker B) = \dim \ker A + \dim \ker B - \dim(\ker A \cap \ker B) \le n $$
  Suy ra:
  $$ \dim(\ker A \cap \ker B) \ge \dim \ker A + \dim \ker B - n = (n - \operatorname{rank}A) + (n - \operatorname{rank}B) - n = n - \operatorname{rank}A - \operatorname{rank}B $$
  Kết hợp với cận trên tự nhiên:
  $$ \max(0, n - \operatorname{rank}A - \operatorname{rank}B) \le \dim(\ker A \cap \ker B) \le \min(n - \operatorname{rank}A, n - \operatorname{rank}B) $$

### 2.6. Hạng của Ma trận Khối và Phần bù Schur
Cho ma trận khối $M = \begin{pmatrix} A & B \\ C & D \end{pmatrix}$.
1. **Ma trận khối tam giác**:
   $$ \operatorname{rank}\begin{pmatrix} A & B \\ 0 & D \end{pmatrix} \ge \operatorname{rank}(A) + \operatorname{rank}(D) $$
   Dấu bằng xảy ra nếu $B = 0$, hoặc $A, D$ thỏa mãn điều kiện triệt tiêu ảnh.
2. **Công thức Phần bù Schur (Schur Complement)**:
   - Nếu $A$ khả nghịch:
     $$ \begin{pmatrix} I & 0 \\ -CA^{-1} & I \end{pmatrix} \begin{pmatrix} A & B \\ C & D \end{pmatrix} \begin{pmatrix} I & -A^{-1}B \\ 0 & I \end{pmatrix} = \begin{pmatrix} A & 0 \\ 0 & D - CA^{-1}B \end{pmatrix} $$
     Do hai ma trận nhân thêm là khả nghịch, hạng bảo toàn:
     $$ \operatorname{rank}\begin{pmatrix} A & B \\ C & D \end{pmatrix} = \operatorname{rank}(A) + \operatorname{rank}(D - CA^{-1}B) $$
   - Tương tự nếu $D$ khả nghịch:
     $$ \operatorname{rank}\begin{pmatrix} A & B \\ C & D \end{pmatrix} = \operatorname{rank}(D) + \operatorname{rank}(A - BD^{-1}C) $$

### 2.7. Hạng của Lũy thừa Ma trận và Chỉ số Ổn định
Cho $A \in M_n(F)$. Xét chuỗi không gian con hạch và ảnh:
$$ \{0\} \subseteq \ker(A) \subseteq \ker(A^2) \subseteq \ker(A^3) \subseteq \dots \subseteq \ker(A^n) = \ker(A^{n+1}) = \dots $$
$$ F^n \supseteq \operatorname{Im}(A) \supseteq \operatorname{Im}(A^2) \supseteq \operatorname{Im}(A^3) \supseteq \dots \supseteq \operatorname{Im}(A^n) = \operatorname{Im}(A^{n+1}) = \dots $$
- Dãy hạng tương ứng là **dãy giảm**:
  $$ n \ge \operatorname{rank}(A) \ge \operatorname{rank}(A^2) \ge \dots \ge \operatorname{rank}(A^k) = \operatorname{rank}(A^{k+1}) = \dots $$
- Tồn tại số nguyên $k \le n$ nhỏ nhất sao cho $\operatorname{rank}(A^k) = \operatorname{rank}(A^{k+1})$. Số $k$ này được gọi là **chỉ số (index)** của ma trận $A$.
- Khi đó ta có phân rã không gian Fitting:
  $$ F^n = \ker(A^k) \oplus \operatorname{Im}(A^k) $$
- Dãy bước nhảy là dãy lồi:
  $$ \operatorname{rank}(A^{k-1}) - \operatorname{rank}(A^k) \ge \operatorname{rank}(A^k) - \operatorname{rank}(A^{k+1}) $$
  tức là:
  $$ \operatorname{rank}(A^{k-1}) + \operatorname{rank}(A^{k+1}) \ge 2 \operatorname{rank}(A^k) $$

---

## 3. BẢNG TỔNG HỢP CÁC BẤT ĐẲNG THỨC HẠNG KINH ĐIỂN

| Bất đẳng thức | Biểu thức toán học | Điều kiện ma trận | Dấu bằng xảy ra khi |
|---------------|-------------------|-------------------|---------------------|
| **Rank-Nullity** | $\operatorname{rank}(A) + \dim \ker(A) = n$ | $A \in M_{m \times n}$ | Luôn luôn là đẳng thức |
| **Cộng tính (Subadditivity)** | $\operatorname{rank}(A+B) \le \operatorname{rank}(A) + \operatorname{rank}(B)$ | $A, B$ cùng kích thước | $\operatorname{Im}(A) \cap \operatorname{Im}(B) = \{0\}$ và $\operatorname{Im}(A^T) \cap \operatorname{Im}(B^T) = \{0\}$ |
| **Trừ tính** | $\operatorname{rank}(A - B) \ge \|\operatorname{rank}(A) - \operatorname{rank}(B)\|$ | $A, B$ cùng kích thước | $\operatorname{Im}(B) \subseteq \operatorname{Im}(A)$ hoặc ngược lại |
| **Tích hai ma trận (Chặn trên)** | $\operatorname{rank}(AB) \le \min(\operatorname{rank}A, \operatorname{rank}B)$ | $A \in M_{m \times n}, B \in M_{n \times p}$ | Không gian ảnh không bị triệt tiêu |
| **Sylvester (Chặn dưới)** | $\operatorname{rank}(AB) \ge \operatorname{rank}A + \operatorname{rank}B - n$ | $A \in M_{m \times n}, B \in M_{n \times p}$ | $\operatorname{Im}(B) + \ker(A) = F^n$ |
| **Frobenius** | $\operatorname{rank}(ABC) + \operatorname{rank}(B) \ge \operatorname{rank}(AB) + \operatorname{rank}(BC)$ | $A, B, C$ nhân được | $\operatorname{Im}(BC) \cap \ker(AB) \subseteq \ker(B)$ |
| **Dãy lũy thừa** | $\operatorname{rank}(A^{k-1}) + \operatorname{rank}(A^{k+1}) \ge 2\operatorname{rank}(A^k)$ | $A \in M_n(F)$ | Áp dụng Frobenius cho $A^{k-1}, A, A$ |
| **Ma trận lũy đẳng** | $\operatorname{rank}(A) + \operatorname{rank}(I_n - A) = n$ | $A^2 = A$ | Luôn luôn là đẳng thức |
| **Ma trận linh hóa** | $\operatorname{rank}(A) + \operatorname{rank}(B) \le n$ | $AB = 0$ ($A \in M_{m \times n}, B \in M_{n \times p}$) | $\operatorname{Im}(B) = \ker(A)$ |

---

## 4. THUẬT TOÁN VÀ CHIẾN LƯỢC CHỨNG MINH BẤT ĐẲNG THỨC HẠNG

```mermaid
graph TD
    A["Bài toán Bất đẳng thức Hạng"] --> B{"Dạng biểu thức cần chứng minh?"}
    B -- "Tích AB hoặc A^2" --> C["Áp dụng Bất đẳng thức Sylvester: rank AB >= rank A + rank B - n"]
    B -- "Tích 3 ma trận ABC" --> D["Áp dụng Bất đẳng thức Frobenius hoặc ma trận khối"]
    B -- "Tổng A + B" --> E["Dùng bao hàm không gian ảnh: Im A+B con Im A + Im B"]
    B -- "Giao của các hạt nhân" --> F["Dùng Rank-Nullity chuyển sang dim ker rồi dùng Grassmann"]
    B -- "Ma trận khối M" --> G["Dùng phép khử Gauss ma trận khối / Phần bù Schur"]
```

---

## 5. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Chứng minh Bất đẳng thức Frobenius bằng Ma trận Khối
> **Đề bài**: Cho ba ma trận $A \in M_{m \times n}(F), B \in M_{n \times p}(F), C \in M_{p \times q}(F)$. Chứng minh bất đẳng thức Frobenius:
> $$ \operatorname{rank}(ABC) + \operatorname{rank}(B) \ge \operatorname{rank}(AB) + \operatorname{rank}(BC) $$
> 
> **Lời giải**:
> 1. Xét ma trận khối cấp $(m + n) \times (p + q)$:
>    $$ M = \begin{pmatrix} ABC & 0 \\ 0 & B \end{pmatrix} $$
>    Rõ ràng hạng của ma trận đường chéo khối bằng tổng hạng của các khối:
>    $$ \operatorname{rank}(M) = \operatorname{rank}(ABC) + \operatorname{rank}(B) $$
> 2. Thực hiện các phép biến đổi hàng và cột sơ cấp trên ma trận khối $M$:
>    - Cộng vào dòng 1 dòng 2 nhân với $A$:
>      $$ \begin{pmatrix} I_m & A \\ 0 & I_n \end{pmatrix} \begin{pmatrix} ABC & 0 \\ 0 & B \end{pmatrix} = \begin{pmatrix} ABC & AB \\ 0 & B \end{pmatrix} $$
>    - Trừ khỏi cột 1 cột 2 nhân với $C$:
>      $$ \begin{pmatrix} ABC & AB \\ 0 & B \end{pmatrix} \begin{pmatrix} I_q & 0 \\ -C & I_p \end{pmatrix} = \begin{pmatrix} ABC - ABC & AB \\ -BC & B \end{pmatrix} = \begin{pmatrix} 0 & AB \\ -BC & B \end{pmatrix} $$
> 3. Vì nhân với các ma trận khối tam giác có đường chéo đơn vị không làm thay đổi hạng của ma trận:
>    $$ \operatorname{rank}(M) = \operatorname{rank}\begin{pmatrix} 0 & AB \\ -BC & B \end{pmatrix} = \operatorname{rank}\begin{pmatrix} AB & 0 \\ B & -BC \end{pmatrix} $$
> 4. Xét ma trận khối tam giác:
>    Đổi dấu cột 2: $\operatorname{rank}\begin{pmatrix} AB & 0 \\ B & BC \end{pmatrix}$.
>    Mặt khác, theo tính chất hạng của ma trận khối:
>    $$ \begin{pmatrix} AB & 0 \\ B & BC \end{pmatrix} = \begin{pmatrix} AB \\ B \end{pmatrix} \text{ ghép với } \begin{pmatrix} 0 \\ BC \end{pmatrix} $$
>    Không gian dòng của ma trận khối này chứa không gian dòng của $(AB, 0)$ và không gian cột chứa $(0, BC)^T$.
>    Áp dụng bất đẳng thức ma trận khối tổng quát:
>    $$ \operatorname{rank}\begin{pmatrix} AB & 0 \\ B & BC \end{pmatrix} \ge \operatorname{rank}(AB) + \operatorname{rank}(BC) $$
> 5. Kết hợp lại:
>    $$ \operatorname{rank}(ABC) + \operatorname{rank}(B) = \operatorname{rank}(M) \ge \operatorname{rank}(AB) + \operatorname{rank}(BC) $$
>    Bất đẳng thức Frobenius được chứng minh hoàn toàn.

### Ví dụ 2: Khảo sát Hạng Ma trận Lũy đẳng $A^2 = A$
> **Đề bài**: Cho ma trận $A \in M_n(\mathbb{R})$ thỏa mãn $A^2 = A$ (ma trận lũy đẳng / hình chiếu).
> 1. Chứng minh $\operatorname{rank}(A) + \operatorname{rank}(I_n - A) = n$.
> 2. Chứng minh $\operatorname{rank}(A) = \operatorname{tr}(A)$.
> 
> **Lời giải**:
> 1. Xét đẳng thức:
>    $$ A(I_n - A) = A - A^2 = A - A = 0 $$
>    Theo bất đẳng thức Sylvester cho tích bằng 0:
>    $$ \operatorname{rank}(A) + \operatorname{rank}(I_n - A) \le n $$
> 2. Mặt khác, xét tổng của hai ma trận:
>    $$ A + (I_n - A) = I_n $$
>    Áp dụng bất đẳng thức Subadditivity cho tổng hai ma trận:
>    $$ n = \operatorname{rank}(I_n) = \operatorname{rank}(A + (I_n - A)) \le \operatorname{rank}(A) + \operatorname{rank}(I_n - A) $$
> 3. Kết hợp hai bất đẳng thức ngược chiều:
>    $$ n \le \operatorname{rank}(A) + \operatorname{rank}(I_n - A) \le n \implies \operatorname{rank}(A) + \operatorname{rank}(I_n - A) = n $$
> 4. Chứng minh $\operatorname{rank}(A) = \operatorname{tr}(A)$:
>    - Đa thức $P(x) = x^2 - x = x(x-1)$ triệt tiêu $A$: $P(A) = 0$.
>    - Đa thức tối tiểu $\mu_A(x)$ là ước của $x(x-1)$, nên chỉ có nghiệm đơn thuộc $\{0, 1\}$.
>    - Do đó ma trận $A$ **chéo hóa được**. Dạng đường chéo của $A$ chỉ gồm các số 1 và số 0 trên đường chéo chính:
>      $$ A \sim \text{diag}(\underbrace{1, \dots, 1}_{r \text{ số 1}}, \underbrace{0, \dots, 0}_{n - r \text{ số 0}}) $$
>    - Hạng của ma trận chéo là số phần tử khác không: $\operatorname{rank}(A) = r$.
>    - Vết của ma trận bất biến qua phép đồng dạng: $\operatorname{tr}(A) = \operatorname{tr}(\text{diag}(1, \dots, 1, 0, \dots, 0)) = r \cdot 1 = r$.
>    - Vậy $\operatorname{rank}(A) = \operatorname{tr}(A)$.

---

## 6. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Bất đẳng thức Hạng**
> - ❌ **Nhầm lẫn số chiều không gian trung gian trong Sylvester**:
>   Với $A \in M_{m \times n}$ và $B \in M_{n \times p}$, bất đẳng thức là $\operatorname{rank}(AB) \ge \operatorname{rank}(A) + \operatorname{rank}(B) - n$.
>   Số trừ BẮT BUỘC là số cột của $A$ (cũng là số dòng của $B$), KHÔNG PHẢI $m$ hay $p$!
> - ❌ **Quên điều kiện kích thước khi áp dụng Rank-Nullity**:
>   Công thức $\operatorname{rank}(A) + \dim \ker(A) = n$ luôn luôn dùng số cột $n$ của $A$, bất kể số dòng $m$ lớn hay nhỏ hơn.
> - ❌ **Sai dấu trong công thức Grassmann**:
>   Viết $\dim(U \cap V) = \dim U + \dim V + \dim(U+V)$ (sai dấu!). Dấu đúng là: $\dim(U \cap V) = \dim U + \dim V - \dim(U+V) \ge \dim U + \dim V - n$.
> - ❌ **Đánh đồng hạng của tổng ma trận với tổng các hạng**:
>   Khẳng định $\operatorname{rank}(A+B) = \operatorname{rank}(A) + \operatorname{rank}(B)$ mà không kiểm tra điều kiện độc lập của hai không gian ảnh và hai không gian dòng.

---

## 7. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho ma trận vuông $A \in M_n(\mathbb{R})$ thỏa mãn $\operatorname{rank}(A^2) = \operatorname{rank}(A)$. Chứng minh rằng:
> 1. $\ker(A^2) = \ker(A)$ và $\operatorname{Im}(A^2) = \operatorname{Im}(A)$.
> 2. $\mathbb{R}^n = \ker(A) \oplus \operatorname{Im}(A)$.
> 
> **Lời giải**:
> 1. **Chứng minh $\ker(A^2) = \ker(A)$**:
>    - Với mọi $x \in \ker(A)$, ta có $Ax = 0 \implies A^2 x = A(Ax) = A(0) = 0 \implies x \in \ker(A^2)$.
>      Do đó $\ker(A) \subseteq \ker(A^2)$.
>    - Áp dụng Định lý Rank-Nullity cho $A$ và $A^2$ trên $\mathbb{R}^n$:
>      $$ \dim \ker(A) = n - \operatorname{rank}(A) $$
>      $$ \dim \ker(A^2) = n - \operatorname{rank}(A^2) $$
>    - Theo giả thiết $\operatorname{rank}(A^2) = \operatorname{rank}(A)$, ta suy ra:
>      $$ \dim \ker(A^2) = \dim \ker(A) $$
>    - Vì $\ker(A)$ là không gian con của $\ker(A^2)$ và hai không gian có cùng số chiều hữu hạn, ta kết luận:
>      $$ \ker(A^2) = \ker(A) $$
> 
> 2. **Chứng minh $\operatorname{Im}(A^2) = \operatorname{Im}(A)$**:
>    - Rõ ràng $\operatorname{Im}(A^2) \subseteq \operatorname{Im}(A)$ (vì $A^2 x = A(Ax) \in \operatorname{Im}(A)$).
>    - Lại có $\dim \operatorname{Im}(A^2) = \operatorname{rank}(A^2) = \operatorname{rank}(A) = \dim \operatorname{Im}(A)$.
>    - Suy ra $\operatorname{Im}(A^2) = \operatorname{Im}(A)$.
> 
> 3. **Chứng minh $\mathbb{R}^n = \ker(A) \oplus \operatorname{Im}(A)$**:
>    - **Bước 1: Chứng minh $\ker(A) \cap \operatorname{Im}(A) = \{0\}$**:
>      Lấy $y \in \ker(A) \cap \operatorname{Im}(A)$ tùy ý.
>      - Vì $y \in \operatorname{Im}(A)$, tồn tại $x \in \mathbb{R}^n$ sao cho $y = Ax$.
>      - Vì $y \in \ker(A)$, ta có $Ay = 0 \implies A(Ax) = 0 \implies A^2 x = 0$.
>      - Suy ra $x \in \ker(A^2)$.
>      - Theo chứng minh ở phần 1, $\ker(A^2) = \ker(A)$, do đó $x \in \ker(A)$.
>      - Suy ra $y = Ax = 0$.
>      Vậy $\ker(A) \cap \operatorname{Im}(A) = \{0\}$.
>    - **Bước 2: So sánh số chiều**:
>      Theo công thức số chiều Grassmann:
>      $$ \dim(\ker(A) + \operatorname{Im}(A)) = \dim \ker(A) + \dim \operatorname{Im}(A) - \dim(\ker(A) \cap \operatorname{Im}(A)) $$
>      $$ = \dim \ker(A) + \operatorname{rank}(A) - 0 = n $$
>      (theo Định lý Rank-Nullity).
>    - Vì $\ker(A) + \operatorname{Im}(A)$ là không gian con $n$ chiều của $\mathbb{R}^n$, ta có:
>      $$ \ker(A) + \operatorname{Im}(A) = \mathbb{R}^n $$
>    - Kết hợp với $\ker(A) \cap \operatorname{Im}(A) = \{0\}$, tổng là tổng trực tiếp:
>      $$ \mathbb{R}^n = \ker(A) \oplus \operatorname{Im}(A) $$
>      Đẳng thức được chứng minh hoàn toàn.

---

## 8. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Rank-Inequalities]]
- **Chuyên đề Định thức**: [[Pattern-DS-Determinant-Identities]]
- **Chuyên đề Dạng Jordan**: [[Pattern-DS-Jordan-Form]]
- **MOC Đại số**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]