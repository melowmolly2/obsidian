---
tags:
  - linear-algebra
  - invertible-matrix-theorem
  - fundamental-subspaces
  - synthesis
---

# Định lý Ma trận Khả nghịch (IMT) & Bốn không gian con

Quay lại: [[MOC - Đại số tuyến tính]] | Tra cứu nhanh: [[Sổ tay ôn thi - Đại số tuyến tính]]

> [!abstract] Xương sống của Đại số tuyến tính
> Toàn bộ 7 chương trong giáo trình của David Lay hội tụ về hai bức tranh lớn nhất:
> 1. **Định lý Ma trận Khả nghịch (Invertible Matrix Theorem — IMT)**: Mọi câu hỏi về ma trận vuông $A_{n\times n}$ (nghiệm hệ, độc lập tuyến tính, cơ sở, định thức, trị riêng, trực giao, giá trị kỳ dị) đều tương đương nhau.
> 2. **Bốn không gian con cơ bản** của ma trận $A_{m\times n}$ bất kỳ và sự phân tích hoàn chỉnh qua **SVD**.

---

## 1. Định lý Ma trận Khả nghịch (Invertible Matrix Theorem)

Cho $A$ là ma trận **vuông cấp $n$**. Khi đó, tất cả các mệnh đề dưới đây là **tương đương** (hoặc **cùng đúng**, hoặc **cùng sai**):

| Ký hiệu | Phát biểu tương đương | Nguồn chương |
|---|---|---|
| **(a)** | $A$ là ma trận **khả nghịch** ($\exists A^{-1}$) | [[Chương 2 - Đại số ma trận]] |
| **(b)** | $A$ tương đương theo hàng với $I_n$ | [[Chương 2 - Đại số ma trận]] |
| **(c)** | $A$ có đủ **$n$ vị trí chốt** | [[Chương 2 - Đại số ma trận]] |
| **(d)** | Phương trình $A\mathbf{x} = \mathbf{0}$ chỉ có **duy nhất nghiệm tầm thường** | [[Chương 2 - Đại số ma trận]] |
| **(e)** | Các cột của $A$ **độc lập tuyến tính** | [[Chương 2 - Đại số ma trận]] |
| **(f)** | Ánh xạ tuyến tính $\mathbf{x} \mapsto A\mathbf{x}$ ($\mathbb{R}^n \to \mathbb{R}^n$) là **đơn ánh** | [[Chương 2 - Đại số ma trận]] |
| **(g)** | Phương trình $A\mathbf{x} = \mathbf{b}$ **có ít nhất 1 nghiệm** với mọi $\mathbf{b} \in \mathbb{R}^n$ | [[Chương 2 - Đại số ma trận]] |
| **(h)** | Các cột của $A$ **sinh ra $\mathbb{R}^n$** | [[Chương 2 - Đại số ma trận]] |
| **(i)** | Ánh xạ tuyến tính $\mathbf{x} \mapsto A\mathbf{x}$ ($\mathbb{R}^n \to \mathbb{R}^n$) là **toàn ánh** | [[Chương 2 - Đại số ma trận]] |
| **(j)** | Tồn tại ma trận $C$ cỡ $n \times n$ sao cho $CA = I_n$ | [[Chương 2 - Đại số ma trận]] |
| **(k)** | Tồn tại ma trận $D$ cỡ $n \times n$ sao cho $AD = I_n$ | [[Chương 2 - Đại số ma trận]] |
| **(l)** | $A^T$ là ma trận **khả nghịch** | [[Chương 2 - Đại số ma trận]] |
| **(m)** | Các cột của $A$ tạo thành một **cơ sở của $\mathbb{R}^n$** | [[Chương 4 - Không gian vector]] |
| **(n)** | $\operatorname{Col} A = \mathbb{R}^n$ | [[Chương 4 - Không gian vector]] |
| **(o)** | $\operatorname{rank}(A) = n$ | [[Chương 4 - Không gian vector]] |
| **(p)** | $\operatorname{nullity}(A) = 0$ | [[Chương 4 - Không gian vector]] |
| **(q)** | $\operatorname{Nul} A = \{\mathbf{0}\}$ | [[Chương 4 - Không gian vector]] |
| **(*)** | $\det(A) \neq 0$ | [[Chương 3 - Định thức]] |
| **(r)** | Số **$0$ không phải là giá trị riêng** của $A$ | [[Chương 5 - Giá trị riêng và Vector riêng]] |
| **(s)** | $(\operatorname{Col} A)^\perp = \{\mathbf{0}\}$ | [[Chương 7 - Ma trận đối xứng và Dạng toàn phương]] |
| **(t)** | $(\operatorname{Nul} A)^\perp = \mathbb{R}^n$ | [[Chương 7 - Ma trận đối xứng và Dạng toàn phương]] |
| **(u)** | $\operatorname{Row} A = \mathbb{R}^n$ | [[Chương 7 - Ma trận đối xứng và Dạng toàn phương]] |
| **(v)** | $A$ có đủ **$n$ giá trị kỳ dị khác $0$** ($\sigma_1 \ge \dots \ge \sigma_n > 0$) | [[Chương 7 - Ma trận đối xứng và Dạng toàn phương]] |

> [!tip] Dùng IMT trong bài thi trắc nghiệm / chứng minh cực nhanh
> Khi gặp bài toán vuông $n \times n$ và thấy **một** trong các dữ kiện trên đúng (ví dụ $\operatorname{Nul} A = \{\mathbf{0}\}$ hoặc $\det(A) \neq 0$ hoặc $\lambda = 0$ không phải trị riêng), bạn có thể **suy ra ngay lập tức toàn bộ 22 tính chất còn lại**!
> *Ví dụ*: Cho $A_{4\times 4}$ có 4 cột ĐLTT $\implies \det(A) \neq 0$, $A\mathbf{x}=\mathbf{b}$ luôn có nghiệm duy nhất, $\operatorname{rank}(A)=4$, và $A$ có 4 giá trị kỳ dị $> 0$.

---

## 2. Sơ đồ Bốn không gian con cơ bản của $A_{m\times n}$

![[viz_dstt_four_subspaces.png]]
*Sơ đồ Bốn không gian con cơ bản của Gilbert Strang: hai cặp bù trực giao $\mathrm{Row}(A) \perp \mathrm{Nul}(A)$ trong $\mathbb{R}^n$ và $\mathrm{Col}(A) \perp \mathrm{Nul}(A^T)$ trong $\mathbb{R}^m$.*

Với một ma trận $A$ cỡ $m \times n$ bất kỳ có $\operatorname{rank}(A) = r$:

```mermaid
flowchart LR
    subgraph Rn["Không gian nguồn R^n (chiều n)"]
        RowA["Row A\n(chiều r)\nCơ sở SVD: v_1, ..., v_r"]
        NulA["Nul A\n(chiều n - r)\nCơ sở SVD: v_{r+1}, ..., v_n"]
        RowA <-->|"Trực giao (Row A)^⊥ = Nul A"| NulA
    end

    subgraph Rm["Không gian đích R^m (chiều m)"]
        ColA["Col A\n(chiều r)\nCơ sở SVD: u_1, ..., u_r"]
        NulAT["Nul A^T\n(chiều m - r)\nCơ sở SVD: u_{r+1}, ..., u_m"]
        ColA <-->|"Trực giao (Col A)^⊥ = Nul A^T"| NulAT
    end

    RowA -->|"T(x) = Ax\n(Đẳng cấu: v_i -> sigma_i u_i)"| ColA
    NulA -->|"T(x) = Ax\n(Ánh xạ về 0)"| Zero["{0}"]
```

### Bảng tổng hợp 4 không gian con (Liên kết Chương 4 + 6 + 7)
| Không gian | Không gian mẹ | Số chiều | Cách tìm bằng Gauss (Chương 4) | Cơ sở trực chuẩn từ SVD $A = U\Sigma V^T$ (Chương 7) |
|---|---|---|---|---|
| **$\operatorname{Row} A$** | $\mathbb{R}^n$ | $r$ | Các hàng khác $\mathbf{0}$ của REF / RREF | $\{\mathbf{v}_1, \dots, \mathbf{v}_r\}$ |
| **$\operatorname{Nul} A$** | $\mathbb{R}^n$ | $n - r$ | Giải $A\mathbf{x}=\mathbf{0}$ (dạng tham số) | $\{\mathbf{v}_{r+1}, \dots, \mathbf{v}_n\}$ |
| **$\operatorname{Col} A$** | $\mathbb{R}^m$ | $r$ | **Các cột chốt của $A$ gốc** | $\{\mathbf{u}_1, \dots, \mathbf{u}_r\}$ |
| **$\operatorname{Nul} A^T$** | $\mathbb{R}^m$ | $m - r$ | Giải $A^T\mathbf{y}=\mathbf{0}$ (dạng tham số) | $\{\mathbf{u}_{r+1}, \dots, \mathbf{u}_m\}$ |

---

## 3. Liên kết các phép phân tích ma trận (Matrix Factorizations)

| Phân tích | Điều kiện áp dụng | Dạng công thức | Ứng dụng chính |
|---|---|---|---|
| **$A = LU$** | $A_{m\times n}$ khử được về $U$ không đổi hàng | $L$ tam giác dưới đơn vị, $U$ bậc thang | Giải nhiều hệ $A\mathbf{x}=\mathbf{b}_k$ nhanh |
| **$A = QR$** | $A_{m\times n}$ có các cột ĐLTT | $Q$ cột trực chuẩn, $R$ tam giác trên ($r_{ii} > 0$) | Bình phương nhỏ nhất ổn định số học |
| **$A = PDP^{-1}$** | $A_{n\times n}$ có đủ $n$ vector riêng ĐLTT | $P$ khả nghịch, $D$ đường chéo | Tính $A^k$, hệ động lực, giải hệ phương trình sai phân |
| **$A = PCP^{-1}$** | $A_{2\times 2}$ thực có trị riêng phức $a \pm bi$ | $C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$ | Quỹ đạo xoắn ốc (xoay + co giãn) |
| **$A = PDP^T$** | $A_{n\times n}$ **đối xứng** ($A^T = A$) | $P$ trực giao ($P^{-1}=P^T$), $D$ thực | Dạng toàn phương, Trục chính, PCA |
| **$A = U\Sigma V^T$** | **MỌI ma trận** $A_{m\times n}$ | $U, V$ trực giao, $\Sigma$ chứa $\sigma_i \ge 0$ | SVD, Giả nghịch đảo $A^+$, 4 không gian con, Nén dữ liệu |
