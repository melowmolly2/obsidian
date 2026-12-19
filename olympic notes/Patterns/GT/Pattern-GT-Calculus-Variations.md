---
title: "[Pattern] Biến Phân - Phương Trình Euler-Lagrange, Bài Toán Đẳng Chu & Ràng Buộc"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/bien-phan
aliases:
  - "[Pattern] Biến phân"
  - "[Pattern] Phép tính biến phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Calculus-Variations]]"
priority: advanced
study_status: todo
---

# 📐 BIẾN PHÂN (CALCULUS OF VARIATIONS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Tìm cực trị của hàm toán, phương trình Euler-Lagrange, bài toán isoperimetric, điều kiện biên tự do. Pattern **cao** (Kỷ yếu 2023, 2022, GT 2026 Tuần 4).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Hàm toán (Functional), Euler-Lagrange, điểm dừng (stationary point), isoperimetric, điều kiện biên tự do (natural boundary condition), điều kiện xuyên qua (transversality), biến phân bậc 2
- **Điều kiện**: $J[y] = \int_a^b L(x, y, y') dx$, $y \in C^1[a,b]$ (hoặc $C^2$), $L \in C^2$
- **Dạng toán thường gặp**:
  - Tìm cực trị của hàm toán $J[y] = \int_a^b L(x,y,y')dx$ với điều kiện biên cố định/không cố định
  - Bài toán isoperimetric: tối ưu $J[y]$ với ràng buộc $K[y] = \int_a^b M(x,y,y')dx = C$
  - Tìm đường cong ngắn nhất (geodesic), brachistochrone, bề mặt quay diện tích nhỏ nhất

---

## 2. CÁC CÔNG THỨC VÀ ĐỊNH LÝ CỐT LÕI (CHEATSHEET ĐẦY ĐỦ)

### 2.1. Hàm toán và biến phân bậc 1
Hàm toán $J[y] = \int_a^b L(x, y(x), y'(x)) dx$ với $L \in C^2$.
Biến phân bậc 1: $\delta J = \int_a^b \left( \frac{\partial L}{\partial y} \eta + \frac{\partial L}{\partial y'} \eta' \right) dx$ với $\eta(a)=\eta(b)=0$.

Tích phân từng phần vế thứ 2:
$$\delta J = \int_a^b \left[ \frac{\partial L}{\partial y} - \frac{d}{dx}\left(\frac{\partial L}{\partial y'}\right) \right] \eta(x) dx + \left[ \frac{\partial L}{\partial y'} \eta \right]_a^b$$

Với $\eta(a)=\eta(b)=0$, điều kiện cần cực trị: **Phương trình Euler-Lagrange**

### 2.2. Phương trình Euler-Lagrange (Cốt lõi)
> [!theorem] **Định lý Euler-Lagrange**
> Nếu $y_0 \in C^2[a,b]$ cho cực trị của $J[y] = \int_a^b L(x,y,y')dx$ với điều kiện biên $y(a)=A, y(b)=B$, thì $y_0$ thỏa mãn:
> $$ \frac{\partial L}{\partial y} - \frac{d}{dx}\left(\frac{\partial L}{\partial y'}\right) = 0 \quad \text{trên } [a,b] $$
> Hay viết tắt: $L_y - \frac{d}{dx}L_{y'} = 0$.

**Mở rộng**: $\frac{d}{dx}L_{y'} = L_{y'x} + L_{y'y}y' + L_{y'y'}y''$ (tổng quát hơn).

### 2.3. Các trường hợp đặc biệt (Rút gọn E-L)

| Trường hợp | Điều kiện | Phương trình rút gọn | Giải pháp |
|------------|-----------|---------------------|-----------|
| **L không phụ thuộc y** | $\frac{\partial L}{\partial y} = 0$ | $\frac{\partial L}{\partial y'} = C$ (hằng số) | Tích phân trực tiếp |
| **L không phụ thuộc x** | $\frac{\partial L}{\partial x} = 0$ | $L - y'\frac{\partial L}{\partial y'} = C$ (Beltrami identity) | Hành nhất |
| **L không phụ thuộc y'** | $\frac{\partial L}{\partial y'} = 0$ | $\frac{\partial L}{\partial y} = 0$ | $y$ là hằng số hoặc hàm của $x$ |

> [!tip] **Beltrami Identity (Rất quan trọng!)**
> Khi $L = L(y, y')$ **không chứa $x$ tường minh**, thay vì giải E-L bậc 2, dùng:
> $$ L - y' L_{y'} = C $$
> Đây là hệ quả của tính bảo toàn Hamiltonian. Giảm bậc ODE từ 2 xuống 1.

### 2.4. Bài toán Isoperimetric (Ràng buộc tích phân)
> **Đề bài**: Tối ưu $J[y] = \int_a^b L(x,y,y')dx$ với ràng buộc $K[y] = \int_a^b M(x,y,y')dx = C$, $y(a)=A, y(b)=B$.

> [!theorem] **Định lý Lagrange Multiplier cho hàm toán**
> Nếu $y_0$ cho cực trị có ràng buộc, tồn tại hằng số $\lambda \in \mathbb{R}$ (Lagrange multiplier) sao cho $y_0$ là điểm dừng của hàm toán **Augmented**:
> $$ J_\lambda[y] = \int_a^b \left[ L(x,y,y') + \lambda M(x,y,y') \right] dx $$
> Tức là $y_0$ thỏa mãn Euler-Lagrange cho $L + \lambda M$:
> $$ \frac{\partial}{\partial y}(L + \lambda M) - \frac{d}{dx}\frac{\partial}{\partial y'}(L + \lambda M) = 0 $$
> Cùng với ràng buộc $\int_a^b M(x,y,y')dx = C$.

**Quy trình**: Giải hệ 2 phương trình E-L + 1 ràng buộc tích phân $\to$ tìm $y(x), \lambda$.

### 2.5. Điều kiện biên (Boundary Conditions)

| Loại | Mô tả | Điều kiện Toán học |
|------|-------|-------------------|
| **Cố định (Fixed)** | $y(a)=A, y(b)=B$ cho trước | $\eta(a)=\eta(b)=0$ |
| **Tự do một đầu (Free)** | $y(a)=A$ cố định, $y(b)$ tự do | $\frac{\partial L}{\partial y'}\big\vert_{x=b} = 0$ |
| **Tự do cả hai** | $y(a), y(b)$ đều tự do | $\frac{\partial L}{\partial y'}\big\vert_{x=a} = \frac{\partial L}{\partial y'}\big\vert_{x=b} = 0$ |
| **Xuyên qua (Transversality)** | Điểm cuối nằm trên đường cong $\phi(x,y)=0$ | $\left[ L + \frac{\partial \phi/\partial x}{\partial \phi/\partial y} L_{y'} \right]_{x=b} = 0$ |

> [!note] **Derivation điều kiện tự do**:
> Khi $y(b)$ tự do, $\eta(b) \neq 0$. Từ $\delta J = \int (...) \eta dx + [L_{y'} \eta]_a^b = 0$ với $\eta(a)=0$:
> Cần $L_{y'}(b) \eta(b) = 0$ $\forall \eta(b) \Rightarrow L_{y'}(b) = 0$.

### 2.6. Biến phân bậc 2 (Kiểm tra Min/Max - Legendre & Jacobi)
Để phân loại cực trị là Min hay Max, cần biến phân bậc 2:
$$\delta^2 J = \int_a^b \left( P \eta'^2 + Q \eta^2 \right) dx$$
với $P = \frac{\partial^2 L}{\partial y'^2}$, $Q = \frac{\partial^2 L}{\partial y^2} - \frac{d}{dx}\frac{\partial^2 L}{\partial y \partial y'}$.

> [!theorem] **Điều kiện Legendre (Cần)**
> - **Cực tiểu (Min)**: $P(x) \ge 0$ $\forall x \in [a,b]$
> - **Cực đại (Max)**: $P(x) \le 0$ $\forall x \in [a,b]$

> [!theorem] **Điều kiện Jacobi (Đủ - Cùng Legendre)**
> Không có **điểm liên hợp (conjugate point)** của $y_0$ trong $(a,b]$.
> Nghĩa là: Phương trình Jacobi $-(P u')' + Q u = 0$ với $u(a)=0, u'(a)=1$ không nghiệm $u(x)=0$ tại $x \in (a,b]$.

**Tóm tắt quy trình kiểm tra Min/Max**:
1. Tính $P = L_{y'y'}$ $\to$ check Legendre
2. Giải phương trình Jacobi $\to$ check điểm liên hợp
3. Nếu Legendre > 0 VÀ không điểm liên hợp $\to$ **Cực tiểu cục bộ**
4. Nếu Legendre < 0 VÀ không điểm liên hợp $\to$ **Cực đại cục bộ**

---

## 3. CÁC BÀI TOÁN KINH ĐIỂN (VÍ DỤ NHANH)

### Ví dụ 1: Brachistochrone (Đường cong trượt nhanh nhất)
> **Đề bài**: Tìm đường cong từ $(0,0)$ đến $(a,b)$ ($b<0$) sao cho hạt trượt dưới tác dụng trọng lực trong thời gian ngắn nhất.
> 
> **Giải**:
> - Thời gian: $T = \int \frac{ds}{v} = \int_0^a \frac{\sqrt{1+y'^2}}{\sqrt{2g|y|}} dx$
> - $L = \sqrt{\frac{1+y'^2}{-y}}$ (không phụ thuộc $x$) $\to$ dùng Beltrami:
> - $L - y' L_{y'} = \sqrt{\frac{1+y'^2}{-y}} - y' \frac{y'}{\sqrt{-y(1+y'^2)}} = \frac{1}{\sqrt{-y(1+y'^2)}} = C$
> - $\Rightarrow y(1+y'^2) = k$ (hằng số)
> - Giải: $y = k(1-\cos\theta)$, $x = k(\theta - \sin\theta)$ (xích tuyến / cycloid)

### Ví dụ 2: Isoperimetric - Dido's Problem (Hình dạng diện tích lớn nhất chu vi cố định)
> **Đề bài**: Tìm đường cong kín có chu vi $L$ cố định bao diện tích lớn nhất.
> 
> **Giải**:
> - Diện tích: $A = \int y dx$ (dùng công thức Green)
> - Chu vi: $\int \sqrt{1+y'^2} dx = L$
> - Augmented: $L + \lambda M = y + \lambda \sqrt{1+y'^2}$ (không phụ thuộc $x$)
> - Beltrami: $y + \lambda \sqrt{1+y'^2} - y' \cdot \lambda \frac{y'}{\sqrt{1+y'^2}} = C$
> - $\Rightarrow y + \frac{\lambda}{\sqrt{1+y'^2}} = C \Rightarrow \sqrt{1+y'^2} = \frac{\lambda}{C-y}$
> - Giải ra: $(x-x_0)^2 + (y-C)^2 = \lambda^2$ (đường tròn)

### Ví dụ 3: Minimal Surface of Revolution (Bề mặt quay diện tích nhỏ nhất)
> **Đề bài**: Tìm đường cong quay quanh trục $Ox$ cho diện tích bề mặt nhỏ nhất.
> 
> **Giải**:
> - Diện tích: $S = 2\pi \int y \sqrt{1+y'^2} dx$
> - $L = y \sqrt{1+y'^2}$ (không phụ thuộc $x$) $\to$ Beltrami:
> - $y \sqrt{1+y'^2} - y' \cdot \frac{y y'}{\sqrt{1+y'^2}} = \frac{y}{\sqrt{1+y'^2}} = C$
> - $\Rightarrow y = C \sqrt{1+y'^2} \Rightarrow y' = \sqrt{\frac{y^2}{C^2} - 1}$
> - Giải: $y = C \cosh(\frac{x-x_0}{C})$ (catenoid / chuỗi treo)

---

## 4. THUẬT TOÁN GIẢI BÀI TẬP (QUY TRÌNH CHUẨN)

| Bước | Hành động | Chi tiết |
|------|-----------|----------|
| 1 | **Viết hàm toán** $J[y] = \int_a^b L(x,y,y')dx$ | Xác định $L$, miền $[a,b]$, điều kiện biên |
| 2 | **Kiểm tra dạng đặc biệt** | $L$ có chứa $x$ không? Có chứa $y$ không? Có chứa $y'$ không? |
| 3 | **Viết Euler-Lagrange** | $L_y - \frac{d}{dx}L_{y'} = 0$ (hoặc Beltrami nếu $L$ không phụ thuộc $x$) |
| 4 | **Giải ODE thu được** | Tìm nghiệm tổng quát $y(x) = \dots$ chứa hằng số |
| 5 | **Áp dụng điều kiện biên** | Cố định: $y(a)=A, y(b)=B$; Tự do: $L_{y'}=0$ tại đầu tự do |
| 6 | **Nếu Isoperimetric**: Thêm $\lambda$, giải hệ | 2 ODE (E-L cho $L+\lambda M$) + 1 ràng buộc tích phân |
| 7 | **Kiểm tra Min/Max** (nếu đề yêu cầu) | Tính $P = L_{y'y'}$, check Legendre; giải Jacobi check điểm liên hợp |
| 8 | **Viết lời giải hoàn chỉnh** | Theo mẫu chuẩn OLP: định lý $\to$ điều kiện $\to$ áp dụng $\to$ kết luận |

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (SAI LẦM HAY MẮC PHẢI)

> [!warning] **Sai lầm thường gặp - CẤN TRỪ**
> - ❌ **Quên $\frac{d}{dx}$ trong Euler-Lagrange**: Chỉ lấy $\frac{\partial L}{\partial y} - \frac{\partial L}{\partial y'} = 0$ (SAI! Phải có $\frac{d}{dx}$)
> - ❌ **Isoperimetric**: Quên Lagrange multiplier $\lambda$, hoặc quên ràng buộc tích phân
> - ❌ **Điều kiện biên tự do**: Quên $L_{y'} = 0$ tại endpoint tự do
> - ❌ **Beltrami identity**: Áp dụng sai khi $L$ **VẪN chứa $x$ tường minh** (ví dụ $L = x y'^2$)
> - ❌ **Second variation**: Chỉ check Legendre mà quên Jacobi (điểm liên hợp)
> - ❌ **Ký hiệu**: Nhầm $L_y$ (partial derivative) với $\frac{d}{dx}L_{y'}$ (total derivative)
> - ❌ **Tích phân từng phần**: Sai dấu khi chuyển $\int L_{y'} \eta' dx$ sang $-\int \frac{d}{dx}L_{y'} \eta dx$

---

## 6. MẪU GIẢI CHUẨN CHO BÀI TOÁN OLP

> **Mẫu lời giải**:
> **Bài**: Tìm cực trị của $J[y] = \int_a^b L(x,y,y')dx$ với điều kiện $y(a)=A, y(b)=B$.
> 
> **Giải**:
> 
> **Bước 1: Xác định hàm toán và Lagrange function**
> Hàm toán $J[y] = \int_a^b L(x,y,y')dx$ với $L(x,y,y') = \dots$
> $L \in C^2$, $y \in C^2[a,b]$.
> 
> **Bước 2: Viết phương trình Euler-Lagrange**
> Theo định lý Euler-Lagrange, điểm dừng $y_0$ thỏa mãn:
> $$ \frac{\partial L}{\partial y} - \frac{d}{dx}\left(\frac{\partial L}{\partial y'}\right) = 0 $$
> Tính: $\frac{\partial L}{\partial y} = \dots$, $\frac{\partial L}{\partial y'} = \dots$
> $\Rightarrow \frac{d}{dx}\left(\frac{\partial L}{\partial y'}\right) = \dots$
> $\Rightarrow$ Phương trình vi phân: $\dots = 0$
> 
> **Bước 3: Giải phương trình vi phân**
> Nghiệm tổng quát: $y(x) = \dots$ (chứa 2 hằng số $C_1, C_2$)
> 
> **Bước 4: Áp dụng điều kiện biên**
> $y(a)=A \Rightarrow \dots$, $y(b)=B \Rightarrow \dots$
> $\Rightarrow C_1 = \dots, C_2 = \dots$
> $\Rightarrow y_0(x) = \dots$
> 
> **Bước 5: Kiểm tra loại cực trị (nếu cần)**
> $P = L_{y'y'} = \dots$
> - Nếu $P > 0$ và không có điểm liên hợp $\to$ Cực tiểu
> - Nếu $P < 0$ và không có điểm liên hợp $\to$ Cực đại
> 
> **Kết luận**: Hàm $y_0(x) = \dots$ cho cực trị (tiểu/đại) của hàm toán $J$.

---

## 7. LIÊN KẾT

- **File bài tập**: [[Pattern-Ex-GT-Calculus-Variations]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **Kỷ yếu liên quan**: 
  - [[ky-yeu-olp#OLP 2023 (Lần 29)|GT 2023 Bảng A C3]] - Euler-Lagrange
  - [[ky-yeu-olp#OLP 2022 (Lần 28)|GT 2022 Bảng B C2]] - Isoperimetric
  - [[olp-2026-lectures#📐 Giải Tích - Tuần 4: Tích Phân|GT 2026 Tuần 4]] - Biến phân cơ bản