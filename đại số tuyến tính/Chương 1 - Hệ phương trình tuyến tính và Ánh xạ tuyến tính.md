---
tags:
  - linear-algebra
  - linear-systems
  - linear-transformations
  - chapter-1
---

# Chương 1 - Hệ phương trình tuyến tính và Ánh xạ tuyến tính

Quay lại: [[MOC - Đại số tuyến tính]] | Slide gốc: [[LA-chapter1-updated140925_1.pdf]] | Tiếp theo: [[Chương 2 - Đại số ma trận]]

> [!abstract] Mục tiêu chương 1
> Nắm vững ngôn ngữ cốt lõi của Đại số tuyến tính: chuyển đổi qua lại giữa **Hệ phương trình tuyến tính** $\leftrightarrow$ **Phương trình vector** $\leftrightarrow$ **Phương trình ma trận $A\mathbf{x}=\mathbf{b}$** $\leftrightarrow$ **Ánh xạ tuyến tính $T(\mathbf{x})=A\mathbf{x}$**, cùng kỹ thuật khử Gauss đưa về dạng bậc thang (REF/RREF).

---

## 1. Hệ phương trình tuyến tính & Ma trận bậc thang (1.1 – 1.2)

### 1.1. Ba khả năng nghiệm của một hệ PTTT
Mọi hệ phương trình tuyến tính $A\mathbf{x} = \mathbf{b}$ chỉ có thể rơi vào 1 trong 3 trường hợp:
1. **Vô nghiệm** (inconsistent).
2. **Có nghiệm duy nhất** (consistent).
3. **Có vô số nghiệm** (consistent).

### 1.2. Ba phép biến đổi sơ cấp theo hàng (Elementary Row Operations)
Ký hiệu chuẩn trên ma trận mở rộng $[A \mid \mathbf{b}]$:
1. **Thay thế hàng (Row Replacement)**: $R_i + c R_j \to R_i$ (cộng $c$ lần hàng $j$ vào hàng $i$).
2. **Đổi chỗ hai hàng (Interchange)**: $R_i \leftrightarrow R_j$.
3. **Nhân vô hướng khác 0 (Scaling)**: $c R_i \to R_i \quad (c \neq 0)$.

Hai ma trận $A$ và $B$ gọi là **tương đương theo hàng** (ký hiệu $A \sim B$) nếu $B$ thu được từ $A$ qua hữu hạn phép biến đổi sơ cấp theo hàng. Hai hệ tương đương theo hàng có **cùng tập nghiệm**.

### 1.3. Dạng bậc thang (REF) & Bậc thang rút gọn (RREF)
- **Ma trận bậc thang theo hàng (Row Echelon Form - REF)**:
  1. Mọi hàng khác 0 đều nằm phía trên mọi hàng toàn số 0.
  2. Phần tử khác 0 đầu tiên từ trái sang phải của mỗi hàng (**phần tử dẫn đầu / leading entry**) nằm ở cột bên phải phần tử dẫn đầu của hàng ngay trên nó.
  3. Toàn bộ các phần tử bên dưới một phần tử dẫn đầu đều bằng $0$.
- **Ma trận bậc thang rút gọn (Reduced Row Echelon Form - RREF)**: là REF thỏa mãn thêm:
  4. Mọi phần tử dẫn đầu đều bằng **$1$**.
  5. Mỗi phần tử dẫn đầu $1$ là phần tử khác $0$ **duy nhất** trong cột của nó.

> [!important] Tính duy nhất & Vị trí chốt (Pivot)
> - **RREF của một ma trận là duy nhất** (còn REF thì không duy nhất).
> - **Vị trí chốt (pivot position)** là vị trí tương ứng với số $1$ dẫn đầu trong RREF. Cột chứa vị trí chốt gọi là **cột chốt (pivot column)**.
> - **Biến cơ bản (basic variables)**: ứng với các cột chốt. **Biến tự do (free variables)**: ứng với các cột không có chốt.

### 1.4. Tiêu chuẩn có nghiệm & Tính duy nhất từ $[A \mid \mathbf{b}]$
Đưa ma trận mở rộng $[A \mid \mathbf{b}]$ về dạng bậc thang:
- Hệ **vô nghiệm** $\iff$ cột cuối (cột $\mathbf{b}$) là **cột chốt** (tức xuất hiện hàng dạng $[0 \; 0 \; \dots \; 0 \mid c]$ với $c \neq 0$).
- Nếu hệ **có nghiệm**:
  - **Nghiệm duy nhất** $\iff$ không có biến tự do (mọi cột biến của $A$ đều là cột chốt).
  - **Vô số nghiệm** $\iff$ có ít nhất 1 biến tự do.

---

## 2. Phương trình vector, Tổ hợp tuyến tính & $\text{Span}$ (1.3)

### 2.1. Tổ hợp tuyến tính & $\text{Span}$
- Với các vector $\mathbf{v}_1, \dots, \mathbf{v}_p \in \mathbb{R}^n$ và các vô hướng $c_1, \dots, c_p \in \mathbb{R}$:
  $$\mathbf{y} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \dots + c_p\mathbf{v}_p$$
  là một **tổ hợp tuyến tính** với trọng số $c_1, \dots, c_p$.
- **Tập sinh** $\text{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ là tập hợp **mọi** tổ hợp tuyến tính của $\mathbf{v}_1, \dots, \mathbf{v}_p$.
  - Trong $\mathbb{R}^3$: với $\mathbf{v} \neq \mathbf{0}$, $\text{Span}\{\mathbf{v}\}$ là **đường thẳng** qua gốc $O$; nếu $\mathbf{u}, \mathbf{v}$ không cùng phương thì $\text{Span}\{\mathbf{u}, \mathbf{v}\}$ là **mặt phẳng** qua gốc $O$.

### 2.2. Cầu nối đại số cực quan trọng
Phương trình vector:
$$x_1 \mathbf{a}_1 + x_2 \mathbf{a}_2 + \dots + x_n \mathbf{a}_n = \mathbf{b}$$
có **cùng tập nghiệm** với hệ phương trình tuyến tính có ma trận mở rộng $[\mathbf{a}_1 \; \mathbf{a}_2 \; \dots \; \mathbf{a}_n \mid \mathbf{b}]$.
Do đó:
$$\mathbf{b} \in \text{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_n\} \iff \text{Hệ } [\mathbf{a}_1 \; \dots \; \mathbf{a}_n \mid \mathbf{b}] \text{ có nghiệm.}$$

---

## 3. Phương trình ma trận $A\mathbf{x} = \mathbf{b}$ (1.4)

### 3.1. Định nghĩa tích $A\mathbf{x}$
Cho $A = [\mathbf{a}_1 \; \mathbf{a}_2 \; \dots \; \mathbf{a}_n]$ cỡ $m \times n$ và $\mathbf{x} = \begin{bmatrix} x_1 \\ \vdots \\ x_n \end{bmatrix} \in \mathbb{R}^n$:
$$A\mathbf{x} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \dots + x_n\mathbf{a}_n \in \mathbb{R}^m$$
> **Tính chất tuyến tính**: $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$ và $A(c\mathbf{u}) = c(A\mathbf{u})$.

### 3.2. Định lý 1.4.2 (Điều kiện sinh $\mathbb{R}^m$)
Cho $A$ là ma trận cỡ $m \times n$. Bốn phát biểu sau là **tương đương**:
- **(a)** Với **mỗi** $\mathbf{b} \in \mathbb{R}^m$, phương trình $A\mathbf{x} = \mathbf{b}$ có nghiệm.
- **(b)** Mỗi $\mathbf{b} \in \mathbb{R}^m$ là tổ hợp tuyến tính của các cột của $A$.
- **(c)** Các cột của $A$ **sinh ra** cả $\mathbb{R}^m$ ($\text{Span}\{\mathbf{a}_1,\dots,\mathbf{a}_n\} = \mathbb{R}^m$).
- **(d)** $A$ có **vị trí chốt tại mọi hàng** (tức số chốt $= m$).

> [!warning] Bẫy thi hay gặp ở Định lý 1.4.2
> - Định lý này áp dụng cho **ma trận hệ số $A$**, KHÔNG phải ma trận mở rộng $[A \mid \mathbf{b}]$.
> - Khi đề hỏi *"Với mọi $\mathbf{b} \in \mathbb{R}^m$, hệ $A\mathbf{x}=\mathbf{b}$ có nghiệm không?"*, chỉ cần đưa $A$ về REF và kiểm tra xem **có hàng nào toàn số $0$ không**. Nếu có hàng toàn $0$ thì câu trả lời là **KHÔNG**!

---

## 4. Tập nghiệm thuần nhất & Không thuần nhất (1.5)

### 4.1. Hệ thuần nhất $A\mathbf{x} = \mathbf{0}$
- Luôn có ít nhất **nghiệm tầm thường** $\mathbf{x} = \mathbf{0}$.
- Có **nghiệm không tầm thường** $\iff$ có ít nhất **1 biến tự do** (tức số cột chốt $< n$).
- **Dạng vector tham số (Parametric Vector Form)**:
  Đưa $A$ (hoặc $[A \mid \mathbf{0}]$) về RREF, biểu diễn các biến cơ bản theo biến tự do rồi tách thành:
  $$\mathbf{x} = s\mathbf{u} + t\mathbf{v} + \dots$$
  Tập nghiệm luôn là $\text{Span}\{\mathbf{u}, \mathbf{v}, \dots\}$ (đi qua gốc tọa độ).

### 4.2. Định lý 1.5.1 (Cấu trúc nghiệm hệ không thuần nhất $A\mathbf{x} = \mathbf{b}$)
Giả sử $A\mathbf{x} = \mathbf{b}$ có nghiệm và $\mathbf{p}$ là **một nghiệm riêng** của nó. Khi đó tập nghiệm của $A\mathbf{x} = \mathbf{b}$ là tập mọi vector có dạng:
$$\mathbf{w} = \mathbf{p} + \mathbf{v}_h$$
trong đó $\mathbf{v}_h$ là nghiệm bất kỳ của hệ thuần nhất $A\mathbf{x} = \mathbf{0}$.
- **Ý nghĩa hình học**: Tập nghiệm của $A\mathbf{x} = \mathbf{b}$ là phép **tịnh tiến** tập nghiệm của $A\mathbf{x} = \mathbf{0}$ đi theo vector $\mathbf{p}$.

---

## 5. Sự độc lập tuyến tính (1.6)

### 5.1. Định nghĩa
Tập $\{\mathbf{v}_1, \dots, \mathbf{v}_p\} \subset \mathbb{R}^n$ là **độc lập tuyến tính (ĐLTT)** nếu phương trình vector:
$$x_1\mathbf{v}_1 + x_2\mathbf{v}_2 + \dots + x_p\mathbf{v}_p = \mathbf{0}$$
**chỉ có duy nhất nghiệm tầm thường** ($x_1 = x_2 = \dots = x_p = 0$). Ngược lại là **phụ thuộc tuyến tính (PTTT)**.

> **Các cột của ma trận $A$ là ĐLTT** $\iff$ $A\mathbf{x} = \mathbf{0}$ chỉ có nghiệm tầm thường $\iff$ **mọi cột của $A$ đều là cột chốt** (không có biến tự do).

### 5.2. Các tiêu chuẩn kiểm tra nhanh (Shortcut Theorems)
1. **Tập 1 vector $\{\mathbf{v}\}$**: ĐLTT $\iff \mathbf{v} \neq \mathbf{0}$.
2. **Tập 2 vector $\{\mathbf{u}, \mathbf{v}\}$**: PTTT $\iff$ vector này là bội vô hướng của vector kia.
3. **Định lý 1.6.2 (Tổng quát)**: Tập $S = \{\mathbf{v}_1, \dots, \mathbf{v}_p\}$ ($p \ge 2$) PTTT $\iff$ có ít nhất 1 vector trong $S$ là tổ hợp tuyến tính của các vector còn lại.
4. **Định lý 1.6.3 (Nhiều vector hơn số chiều)**: Nếu $p > n$ thì tập gồm $p$ vector trong $\mathbb{R}^n$ **chắc chắn phụ thuộc tuyến tính**. *(Ví dụ: 4 vector trong $\mathbb{R}^3$ luôn PTTT)*.
5. **Định lý 1.6.4 (Chứa vector không)**: Nếu $S$ chứa $\mathbf{0}$ thì $S$ **chắc chắn phụ thuộc tuyến tính**.

---

## 6. Giới thiệu Ánh xạ tuyến tính (1.7 – 1.8)

### 6.1. Định nghĩa ánh xạ tuyến tính
Ánh xạ $T: \mathbb{R}^n \to \mathbb{R}^m$ là **tuyến tính** nếu với mọi $\mathbf{u}, \mathbf{v} \in \mathbb{R}^n$ và $c \in \mathbb{R}$:
1. $T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v})$.
2. $T(c\mathbf{u}) = c T(\mathbf{u})$.

*(Tương đương với nguyên lý chồng chập: $T(c\mathbf{u} + d\mathbf{v}) = cT(\mathbf{u}) + dT(\mathbf{v})$, và suy ra ngay $T(\mathbf{0}) = \mathbf{0}$).*

### 6.2. Ma trận chuẩn tắc của ánh xạ tuyến tính (Định lý 1.8.1)
Với mọi ánh xạ tuyến tính $T: \mathbb{R}^n \to \mathbb{R}^m$, **tồn tại duy nhất** ma trận $A$ cỡ $m \times n$ sao cho $T(\mathbf{x}) = A\mathbf{x}$ với mọi $\mathbf{x} \in \mathbb{R}^n$, trong đó:
$$A = \big[\; T(\mathbf{e}_1) \;\; T(\mathbf{e}_2) \;\; \dots \;\; T(\mathbf{e}_n) \;\big]$$
với $\mathbf{e}_j$ là cột thứ $j$ của ma trận đơn vị $I_n$.

### 6.3. Một số ánh xạ hình học kinh điển trong $\mathbb{R}^2$
| Phép biến đổi | Ma trận chuẩn tắc $A$ | Tính chất |
|---|---|---|
| **Xoay ngược chiều KĐH góc $\theta$** | $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ | Đơn ánh & Toàn ánh |
| **Phản xạ qua trục $Ox$ / $Oy$** | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ / $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ | Đơn ánh & Toàn ánh |
| **Phản xạ qua $y=x$ / $y=-x$** | $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ / $\begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}$ | Đơn ánh & Toàn ánh |
| **Biến đổi nghiêng (Shear)** ngang / dọc | $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ / $\begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix}$ | Đơn ánh & Toàn ánh |
| **Phép chiếu lên $Ox$ / $Oy$** | $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ / $\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$ | Không đơn ánh, không toàn ánh |

### 6.4. Toàn ánh (Onto / Toàn cấu) & Đơn ánh (One-to-One / Đơn cấu)
Cho $T: \mathbb{R}^n \to \mathbb{R}^m$ với ma trận chuẩn tắc $A_{m\times n}$:

| Tiêu chí | Toàn ánh (**Onto**) | Đơn ánh (**One-to-One**) |
|---|---|---|
| **Định nghĩa** | $\forall \mathbf{b} \in \mathbb{R}^m, \exists \mathbf{x} \in \mathbb{R}^n: T(\mathbf{x})=\mathbf{b}$ | $\forall \mathbf{b} \in \mathbb{R}^m$, có **tối đa 1** $\mathbf{x}$ sao cho $T(\mathbf{x})=\mathbf{b}$ |
| **Tiêu chuẩn hệ PT** | $A\mathbf{x}=\mathbf{b}$ luôn có nghiệm $\forall \mathbf{b}$ | $T(\mathbf{x})=\mathbf{0} \iff \mathbf{x}=\mathbf{0}$ (chỉ có nghiệm tầm thường) |
| **Tiêu chuẩn cột $A$** | Các cột của $A$ **sinh ra $\mathbb{R}^m$** | Các cột của $A$ **độc lập tuyến tính** |
| **Tiêu chuẩn chốt (Pivot)** | Mọi **hàng** của $A$ đều có chốt ($\text{chốt} = m$) | Mọi **cột** của $A$ đều có chốt ($\text{chốt} = n$) |
| **Điều kiện cần về cỡ** | Phải có $n \ge m$ | Phải có $n \le m$ |

> [!tip] Ghi nhớ nhanh (Định lý 1.8.2 & 1.8.3)
> - **Toàn ánh $\leftrightarrow$ Tồn tại nghiệm $\leftrightarrow$ Chốt ở mọi HÀNG**.
> - **Đơn ánh $\leftrightarrow$ Tính duy nhất $\leftrightarrow$ Chốt ở mọi CỘT**.

---

## 7. Ứng dụng thực tế (1.9)
1. **Mô hình cân bằng kinh tế**: Tổng cung bằng tổng cầu cho mỗi ngành dẫn đến hệ thuần nhất $A\mathbf{x} = \mathbf{0}$.
2. **Cân bằng phương trình hóa học**: Đặt hệ số nguyên tử của từng nguyên tố thành vector trong $\mathbb{R}^k$, giải hệ thuần nhất tìm nghiệm nguyên dương nhỏ nhất.
3. **Mạng điện (Định luật Kirchhoff)**: Tổng sụt áp quanh mỗi vòng kín bằng tổng nguồn điện áp ($R\mathbf{i} = \mathbf{v}$).
4. **Phương trình sai phân / Mô hình di cư**: $\mathbf{x}_{k+1} = M\mathbf{x}_k$ dự báo dân số thành phố – ngoại ô qua các năm (tiền đề cho Chuỗi Markov ở [[Chương 5 - Giá trị riêng và Vector riêng]]).
