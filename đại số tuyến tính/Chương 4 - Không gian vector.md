---
tags:
  - linear-algebra
  - vector-spaces
  - basis
  - rank
  - chapter-4
---

# Chương 4 - Không gian vector (Vector Spaces)

Quay lại: [[MOC - Đại số tuyến tính]] | Trước: [[Chương 3 - Định thức]] | Tiếp theo: [[Chương 5 - Giá trị riêng và Vector riêng]] | Slide gốc: [[Bài giảng môn Đại số tuyến tính chương 4-full.pdf]]

> [!abstract] Mục tiêu chương 4
> Mở rộng khái niệm vector từ $\mathbb{R}^n$ sang không gian trừu tượng ($\mathbb{P}_n, C[a,b], \mathbb{S}$); làm chủ bộ ba không gian **$\text{Nul } A$, $\text{Col } A$, $\text{Row } A$**, khái niệm **Cơ sở (Basis)**, **Số chiều (Dimension)**, **Định lý Hạng – Số khuyết**, **Chuyển cơ sở** và ứng dụng **Xử lý tín hiệu số (DSP)**.

---

## 1. Không gian vector & Không gian con (4.1)

### 1.1. Không gian vector (10 tiên đề)
Một tập hợp $V \neq \emptyset$ cùng hai phép toán cộng ($\mathbf{u}+\mathbf{v}$) và nhân vô hướng ($c\mathbf{u}$) là một **không gian vector** nếu đóng kín dưới 2 phép toán đó và thỏa mãn 8 tiên đề đại số (giao hoán, kết hợp, phần tử không $\mathbf{0}$, phần tử đối $-\mathbf{u}$, phân phối, đơn vị $1\mathbf{u}=\mathbf{u}$).
- Các ví dụ kinh điển: $\mathbb{R}^n$, $\mathbb{P}_n$ (đa thức bậc $\le n$), $C[a,b]$ (hàm liên tục trên $[a,b]$), $\mathbb{S}$ (tập các dãy vô hạn $\{y_k\}$ — tín hiệu rời rạc), và các họ không gian hàm tổng quát: $\mathcal{F}(S)$ (mọi hàm trên $S$), $\mathcal{P}$ (mọi đa thức), $\mathcal{C}$ (hàm liên tục), $\mathcal{D}$ (hàm khả vi), $\mathcal{B}$ (hàm bị chặn), $\mathcal{J}$ (hàm khả tích).

### 1.2. Không gian con (Subspace) — 3 điều kiện kiểm tra
Tập con $H \subseteq V$ là một **không gian con** của $V$ khi và chỉ khi thỏa mãn **3 điều kiện**:
1. Chứa vector không: $\mathbf{0} \in H$.
2. Đóng với phép cộng: $\forall \mathbf{u}, \mathbf{v} \in H \implies \mathbf{u} + \mathbf{v} \in H$.
3. Đóng với phép nhân vô hướng: $\forall \mathbf{u} \in H, \forall c \in \mathbb{R} \implies c\mathbf{u} \in H$.

### 1.3. Tổng không gian con, Tổng trực tiếp ($M \oplus N$) & Phép chiếu tổng quát
- **Tổng hai không gian con:** $M + N = \{\mathbf{m} + \mathbf{n} \mid \mathbf{m} \in M, \; \mathbf{n} \in N\}$ là không gian con nhỏ nhất chứa cả $M$ và $N$.
- **Công thức số chiều (Grassmann):**
  $$\dim(M + N) = \dim M + \dim N - \dim(M \cap N)$$
- **Tổng trực tiếp ($V = M \oplus N$):** Khi $V = M + N$ và $M \cap N = \{\mathbf{0}\}$. Khi đó mọi $\mathbf{v} \in V$ biểu diễn **duy nhất** dưới dạng $\mathbf{v} = \mathbf{m} + \mathbf{n}$ ($\mathbf{m} \in M, \mathbf{n} \in N$), và $\dim V = \dim M + \dim N$.
- **Phép chiếu tổng quát (Projection / Idempotent Operator):**
  - Toán tử tuyến tính $E: V \to V$ là một **phép chiếu** $\iff$ $E$ **lũy đẳng**: $E^2 = E$.
  - Khi $E^2 = E$, không gian phân rã thành tổng trực tiếp $V = \operatorname{ran}(E) \oplus \ker(E)$, và $I - E$ cũng là phép chiếu (chiếu lên $\ker(E)$ song song với $\operatorname{ran}(E)$).
  - Ký hiệu $E_{MN}$ là phép chiếu lên $M$ dọc theo (song song với) $N$ khi $V = M \oplus N$ (khi $M \perp N$, $E_{MN}$ trở thành **phép chiếu trực giao** ở Chương 6).

> [!tip] Mẹo kiểm tra nhanh không gian con
> - **Cách loại nhanh**: Kiểm tra $\mathbf{0} \in H$ trước! Mặt phẳng/đường thẳng **không đi qua gốc tọa độ** $\implies$ **KHÔNG** phải không gian con.
> - **Cách chứng minh nhanh**: Nếu viết được $H = \text{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$ (Định lý 4.1.1) hoặc $H = \text{Nul } A$ (Định lý 4.2.1), kết luận ngay $H$ là không gian con mà không cần kiểm tra lại 3 tiên đề!

---

## 2. Không gian hạch, Không gian cột, Không gian dòng & Ánh xạ tuyến tính (4.2)

Cho ma trận $A$ cỡ $m \times n$:

| Không gian | Định nghĩa | Nằm trong | Cách tìm cơ sở chuẩn | Số chiều |
|---|---|---|---|---|
| **$\text{Nul } A$** (Hạch) | $\{\mathbf{x} \in \mathbb{R}^n \mid A\mathbf{x} = \mathbf{0}\}$ | $\mathbb{R}^n$ | Giải $A\mathbf{x}=\mathbf{0}$, viết dạng vector tham số; các vector gắn với biến tự do là 1 cơ sở | $\text{nullity}(A) =$ số biến tự do |
| **$\text{Col } A$** (Cột) | $\text{Span}\{\text{các cột của } A\}$ | $\mathbb{R}^m$ | Đưa $A$ về REF/RREF để tìm **chỉ số cột chốt**, rồi lấy **các cột tương ứng của ma trận $A$ BAN ĐẦU** | $\text{rank}(A) =$ số cột chốt |
| **$\text{Row } A$** (Dòng) | $\text{Span}\{\text{các hàng của } A\}$ | $\mathbb{R}^n$ | Đưa $A$ về dạng bậc thang $B$; lấy **các hàng khác $\mathbf{0}$ của $B$** (hoặc của RREF) | $\text{rank}(A) =$ số hàng khác $0$ |

> [!warning] Bẫy kinh điển nhất Chương 4: Cơ sở của $\text{Col } A$ vs $\text{Row } A$
> - Các phép biến đổi sơ cấp theo hàng **KHÔNG** làm thay đổi $\text{Nul } A$ và $\text{Row } A$, nhưng **LÀM THAY ĐỔI $\text{Col } A$**!
> - Vì vậy:
>   - Cơ sở của **$\text{Col } A$**: Lấy từ **ma trận $A$ GỐC** (tại các vị trí cột chốt)! Tuyệt đối không lấy cột của REF/RREF!
>   - Cơ sở của **$\text{Row } A$**: Có thể lấy luôn **các hàng khác $0$ của REF/RREF**.

### 2.1. Ảnh ($\text{Range}$) và Hạt nhân ($\ker$) của ánh xạ tuyến tính $T: V \to W$
- **Hạt nhân (Kernel)**: $\ker(T) = \{\mathbf{v} \in V \mid T(\mathbf{v}) = \mathbf{0}_W\}$ là không gian con của $V$.
  - $T$ là đơn ánh $\iff \ker(T) = \{\mathbf{0}_V\}$.
- **Ảnh (Range)**: $\text{Range}(T) = \{T(\mathbf{v}) \mid \mathbf{v} \in V\}$ là không gian con của $W$.
- Khi $T(\mathbf{x}) = A\mathbf{x}$: $\ker(T) = \text{Nul } A$ và $\text{Range}(T) = \text{Col } A$.

---

## 3. Độc lập tuyến tính, Cơ sở & Số chiều (4.3 & 4.5)

### 3.1. Cơ sở (Basis)
Tập $\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\} \subset H$ là một **cơ sở** của không gian con $H$ nếu:
1. $\mathcal{B}$ **độc lập tuyến tính**.
2. $\text{Span}(\mathcal{B}) = H$.

- **Định lý tập sinh (Spanning Set Theorem - 4.3.2)**: Từ một tập sinh $S$, nếu một vector là tổ hợp tuyến tính của các vector còn lại thì bỏ nó đi $\text{Span}$ không đổi; cứ rút gọn đến khi ĐLTT thì được cơ sở.
- **Định lý cơ sở (4.5.4)**: Cho $\dim V = p \ge 1$:
  - Bất kỳ tập gồm **đúng $p$ vector ĐLTT** đều là cơ sở của $V$.
  - Bất kỳ tập gồm **đúng $p$ vector sinh ra $V$** đều là cơ sở của $V$.
  *(Chỉ cần kiểm tra 1 trong 2 điều kiện khi đã biết đủ $p$ vector!)*

### 3.2. Số chiều & Định lý Hạng – Số khuyết (Rank–Nullity Theorem)
- $\dim V$: số vector trong mọi cơ sở của $V$ (quy ước $\dim\{\mathbf{0}\} = 0$).
  - $\dim \mathbb{R}^n = n$, $\dim \mathbb{P}_n = n + 1$.
- **Định nghĩa**: $\operatorname{rank}(A) = \dim(\text{Col } A) = \dim(\text{Row } A)$; $\operatorname{nullity}(A) = \dim(\text{Nul } A)$.
- **Định lý về hạng (Rank Theorem - 4.5.4)**: Với mọi ma trận $A$ cỡ $m \times n$:
  $$\operatorname{rank}(A) + \operatorname{nullity}(A) = n \quad (\text{số cột của } A)$$

### 3.3. Mở rộng Định lý Ma trận Khả nghịch (IMT - Chương 4)
Với $A$ vuông $n \times n$, các mệnh đề sau tương đương với $A$ khả nghịch:
- **(m)** Các cột của $A$ tạo thành một cơ sở của $\mathbb{R}^n$.
- **(n)** $\text{Col } A = \mathbb{R}^n$.
- **(o)** $\operatorname{rank}(A) = n$.
- **(p)** $\operatorname{nullity}(A) = 0$.
- **(q)** $\text{Nul } A = \{\mathbf{0}\}$.

---

## 4. Hệ tọa độ & Đẳng cấu $V \cong \mathbb{R}^n$ (4.4)

### 4.1. Vector tọa độ $[\mathbf{x}]_{\mathcal{B}}$
Cho cơ sở $\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}$ của $V$. Với mỗi $\mathbf{x} \in V$, tồn tại **duy nhất** các số $c_1, \dots, c_n$ sao cho:
$$\mathbf{x} = c_1\mathbf{b}_1 + c_2\mathbf{b}_2 + \dots + c_n\mathbf{b}_n \implies [\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ c_2 \\ \vdots \\ c_n \end{bmatrix} \in \mathbb{R}^n$$

### 4.2. Chuyển tọa độ trong $\mathbb{R}^n$ & Ánh xạ tọa độ
- Trong $\mathbb{R}^n$, đặt **ma trận chuyển tọa độ** $P_{\mathcal{B}} = [\mathbf{b}_1 \; \mathbf{b}_2 \; \dots \; \mathbf{b}_n]$:
  $$\mathbf{x} = P_{\mathcal{B}} [\mathbf{x}]_{\mathcal{B}} \iff [\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1} \mathbf{x}$$
- **Định lý 4.4.2 (Đẳng cấu)**: Ánh xạ tọa độ $\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}$ là một **song ánh tuyến tính (đẳng cấu)** từ $V$ vào $\mathbb{R}^n$.
  - *Ứng dụng*: Muốn kiểm tra ĐLTT hay tìm tổ hợp tuyến tính của các đa thức trong $\mathbb{P}_n$ (hay ma trận), ta chuyển hết sang vector tọa độ trong $\mathbb{R}^{n+1}$ rồi giải như bài toán $\mathbb{R}^n$ bình thường!

---

## 5. Chuyển cơ sở (Change of Basis) (4.6)

Cho hai cơ sở $\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}$ và $\mathcal{C} = \{\mathbf{c}_1, \dots, \mathbf{c}_n\}$ của $V$.
Tồn tại duy nhất ma trận chuyển cơ sở từ $\mathcal{B}$ sang $\mathcal{C}$, ký hiệu $\underset{\mathcal{C}\leftarrow\mathcal{B}}{P}$, thỏa mãn:
$$[\mathbf{x}]_{\mathcal{C}} = \underset{\mathcal{C}\leftarrow\mathcal{B}}{P} \, [\mathbf{x}]_{\mathcal{B}}$$
trong đó các cột của $\underset{\mathcal{C}\leftarrow\mathcal{B}}{P}$ chính là tọa độ của từng vector cơ sở $\mathcal{B}$ theo cơ sở $\mathcal{C}$:
$$\underset{\mathcal{C}\leftarrow\mathcal{B}}{P} = \big[\; [\mathbf{b}_1]_{\mathcal{C}} \;\; [\mathbf{b}_2]_{\mathcal{C}} \;\; \dots \;\; [\mathbf{b}_n]_{\mathcal{C}} \;\big]$$

### Công thức tính nhanh trong $\mathbb{R}^n$ (Đưa về RREF 1 lần!)
$$[\,\mathbf{c}_1 \; \dots \; \mathbf{c}_n \;\mid\; \mathbf{b}_1 \; \dots \; \mathbf{b}_n\,] \;\sim\; [\,I_n \;\mid\; \underset{\mathcal{C}\leftarrow\mathcal{B}}{P}\,]$$
Và ngược lại:
$$\underset{\mathcal{B}\leftarrow\mathcal{C}}{P} = \left(\underset{\mathcal{C}\leftarrow\mathcal{B}}{P}\right)^{-1}$$

> [!tip] Mẹo nhớ thứ tự không bao giờ nhầm
> Muốn **đổi từ $\mathcal{B}$ sang $\mathcal{C}$** ($\underset{\mathcal{C}\leftarrow\mathcal{B}}{P}$):
> - Trong công thức $[\mathbf{x}]_{\mathcal{C}} = \underset{\mathcal{C}\leftarrow\mathcal{B}}{P}[\mathbf{x}]_{\mathcal{B}}$, chỉ số $\mathcal{B}$ ở dưới kề nhau tự "triệt tiêu", còn lại $\mathcal{C}$!
> - Khi đặt ma trận ghép $[C \mid B] \sim [I \mid ?]$: **Cơ sở đích ($\mathcal{C}$) đứng bên TRÁI**, cơ sở nguồn ($\mathcal{B}$) đứng bên PHẢI!

---

## 6. Ứng dụng: Xử lý tín hiệu số (DSP) (4.7)
- Không gian tín hiệu rời rạc $\mathbb{S}$: các dãy vô hạn $\{y_k\}_{k\in\mathbb{Z}}$.
- **Phép biến đổi tuyến tính bất biến theo thời gian (LTI)**: ví dụ phép dịch chuyển $S(\{x_k\}) = \{x_{k-1}\}$ hoặc bộ lọc trung bình trượt $M_2(\{x_k\}) = \left\{\frac{x_k + x_{k-1}}{2}\right\}$.
- Không gian con $\mathbb{S}_n = \{\{y_k\} : y_k = 0 \text{ khi } k < 0 \text{ hoặc } k > n\} \cong \mathbb{R}^{n+1}$ có cơ sở là các xung đơn vị dịch chuyển $\{\delta, S(\delta), \dots, S^n(\delta)\}$.
- Không gian tín hiệu có giá hữu hạn $\mathbb{S}_f$ có cơ sở vô hạn đếm được $\{S^j(\delta) \mid j \in \mathbb{Z}\}$.
