---
tags:
  - linear-algebra
  - cheat-sheet
  - exam-prep
---

# Sổ tay ôn thi - Đại số tuyến tính (Công thức và Thuật toán giải nhanh)

Quay lại: [[MOC - Đại số tuyến tính]] | Luyện tập: [[Bài tập tiêu biểu - Đại số tuyến tính]] | Xem thêm: [[Định lý Ma trận Khả nghịch (IMT) & Bốn không gian con]]

> [!abstract] Mục đích tài liệu
> Sổ tay tra cứu thần tốc trước giờ thi môn **Đại số tuyến tính**: tổng hợp công thức cốt lõi theo từng chương, cây quyết định chọn thuật toán giải bài tập tự luận/trắc nghiệm và danh sách bẫy thi kinh điển.

---

## ⚡ Bảng tra cứu công thức vàng (Cheat Sheet)

### 1. Số phức & Hệ PTTT ([[Chương 0 - Số phức]], [[Chương 1 - Hệ phương trình tuyến tính và Ánh xạ tuyến tính]])
| Khái niệm | Công thức / Quy tắc nhớ nhanh |
|---|---|
| **Dạng cực & Euler** | $z = a + bi = r(\cos\varphi + i\sin\varphi) = r e^{i\varphi}$, với $r = \sqrt{a^2+b^2}$ |
| **De Moivre & Căn bậc $n$** | $z^k = r^k e^{ik\varphi}$; $u_k = \sqrt[n]{r}\,e^{i\frac{\varphi + 2k\pi}{n}}$ ($k = 0,\dots,n-1$) |
| **Nghiệm $A\mathbf{x}=\mathbf{b}$** | $\mathbf{w} = \mathbf{p} + \mathbf{v}_h$ ($\mathbf{p}$ là 1 nghiệm riêng, $\mathbf{v}_h \in \operatorname{Nul} A$) |
| **Ma trận chuẩn tắc $T$** | $A = [T(\mathbf{e}_1) \;\; T(\mathbf{e}_2) \;\dots\; T(\mathbf{e}_n)]$ |
| **Xoay góc $\theta$ (2D)** | $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ |
| **Đơn ánh vs Toàn ánh** | Đơn ánh $\iff$ chốt ở **mọi cột** ($T(\mathbf{x})=\mathbf{0} \Rightarrow \mathbf{x}=\mathbf{0}$). Toàn ánh $\iff$ chốt ở **mọi hàng**. |

### 2. Ma trận & Định thức ([[Chương 2 - Đại số ma trận]], [[Chương 3 - Định thức]])
| Khái niệm | Công thức / Quy tắc nhớ nhanh |
|---|---|
| **Chuyển vị & Nghịch đảo tích** | $(AB)^T = B^T A^T$, $\quad (AB)^{-1} = B^{-1} A^{-1}$, $\quad (A^T)^{-1} = (A^{-1})^T$ |
| **Nghịch đảo $2 \times 2$** | $\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad-bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$ |
| **Tìm $A^{-1}$ tổng quát** | $[A \mid I_n] \xrightarrow{\text{RREF}} [I_n \mid A^{-1}]$ hoặc $A^{-1} = \frac{1}{\det A}\operatorname{adj}(A)$ với $\operatorname{adj}(A) = [C_{ij}]^T$ |
| **Nghịch đảo khối tam giác trên** | $\begin{bmatrix} A_{11} & A_{12} \\ O & A_{22} \end{bmatrix}^{-1} = \begin{bmatrix} A_{11}^{-1} & -A_{11}^{-1} A_{12} A_{22}^{-1} \\ O & A_{22}^{-1} \end{bmatrix}$ |
| **Tính chất Định thức ($n\times n$)** | $\det(cA) = c^n\det A$; $\det(AB) = \det A \det B$; $\det(A^T) = \det A$; $\det(A^{-1}) = \frac{1}{\det A}$ |
| **Quy tắc Cramer** | $x_i = \frac{\det A_i(\mathbf{b})}{\det A}$ (thay cột $i$ của $A$ bằng $\mathbf{b}$) |
| **Diện tích / Thể tích** | $\operatorname{Vol}(T(S)) = \vert\det A\vert \cdot \operatorname{Vol}(S)$ |

### 3. Không gian vector & Trị riêng ([[Chương 4 - Không gian vector]], [[Chương 5 - Giá trị riêng và Vector riêng]])
| Khái niệm | Công thức / Quy tắc nhớ nhanh |
|---|---|
| **Rank–Nullity ($A_{m\times n}$)** | $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, với $\operatorname{rank}(A) = \dim\operatorname{Col} A = \dim\operatorname{Row} A =$ số cột chốt |
| **Tọa độ & Chuyển cơ sở** | $\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}$; $\quad [\mathbf{x}]_{\mathcal{C}} = \underset{\mathcal{C}\leftarrow\mathcal{B}}{P}[\mathbf{x}]_{\mathcal{B}}$ |
| **Tìm $\underset{\mathcal{C}\leftarrow\mathcal{B}}{P}$ trong $\mathbb{R}^n$** | $[\,\mathcal{C} \mid \mathcal{B}\,] \xrightarrow{\text{RREF}} [\,I_n \mid \underset{\mathcal{C}\leftarrow\mathcal{B}}{P}\,]$ |
| **Trị riêng & Chéo hóa** | $\det(A - \lambda I) = 0$; $\quad A = PDP^{-1} \implies A^k = PD^k P^{-1}$ |
| **Trị riêng phức ($2\times 2$)** | $\lambda = a - bi$, $\mathbf{v}$ riêng $\implies A = PCP^{-1}$ với $P = [\operatorname{Re}\mathbf{v} \;\; \operatorname{Im}\mathbf{v}]$, $C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$ |
| **Chuỗi Markov** | $P$ ngẫu nhiên (cột $\ge 0$, tổng cột $=1$); Trạng thái dừng: $(P-I)\mathbf{q} = \mathbf{0}$ và $\sum q_i = 1$ |

### 4. Trực giao, Bình phương nhỏ nhất & SVD ([[Chương 6 - Tính trực giao và Bài toán bình phương nhỏ nhất]], [[Chương 7 - Ma trận đối xứng và Dạng toàn phương]])
| Khái niệm | Công thức / Quy tắc nhớ nhanh |
|---|---|
| **4 không gian con** | $(\operatorname{Row} A)^\perp = \operatorname{Nul} A$ (trong $\mathbb{R}^n$); $\quad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T$ (trong $\mathbb{R}^m$) |
| **Hình chiếu trực giao** | Cơ sở trực giao $\{\mathbf{u}_i\}$: $\operatorname{proj}_W \mathbf{y} = \sum \frac{\mathbf{y}\cdot\mathbf{u}_i}{\mathbf{u}_i\cdot\mathbf{u}_i}\mathbf{u}_i$. Cơ sở trực chuẩn $U$: $\operatorname{proj}_W \mathbf{y} = U U^T \mathbf{y}$ |
| **Gram–Schmidt** | $\mathbf{v}_k = \mathbf{x}_k - \sum_{j=1}^{k-1} \frac{\mathbf{x}_k\cdot\mathbf{v}_j}{\mathbf{v}_j\cdot\mathbf{v}_j}\mathbf{v}_j$, rồi $\mathbf{u}_k = \frac{\mathbf{v}_k}{\|\mathbf{v}_k\|}$ |
| **Phân tích $A = QR$** | $Q$ có các cột từ Gram–Schmidt; $\quad R = Q^T A$ (tam giác trên, $r_{ii} > 0$) |
| **Bình phương nhỏ nhất** | Hệ chuẩn: $A^T A \hat{\mathbf{x}} = A^T \mathbf{b}$. Nếu $A=QR$: $R\hat{\mathbf{x}} = Q^T \mathbf{b}$ |
| **Chéo hóa trực giao** | $A^T = A \iff A = PDP^T$ ($P$ trực giao: $P^{-1} = P^T$) |
| **Dạng toàn phương** | $Q(\mathbf{x}) = \mathbf{x}^T A \mathbf{x} \xrightarrow{\mathbf{x}=P\mathbf{y}} \sum \lambda_i y_i^2$ (phân loại qua dấu của $\lambda_i$) |
| **SVD** | $A_{m\times n} = U_{m\times m}\Sigma_{m\times n}V_{n\times n}^T$: $\sigma_i = \sqrt{\lambda_i(A^T A)}$, $\mathbf{u}_i = \frac{1}{\sigma_i}A\mathbf{v}_i$ ($i \le r$) |

---

## 🧭 Cây quyết định chọn thuật toán giải bài thi

```mermaid
flowchart TD
    Start["Đọc đề bài"] --> Type{"Dạng bài gì?"}

    Type -->|"Tìm cơ sở Nul / Col / Row A"| Basis["Đưa A về REF hoặc RREF"]
    Basis -->|"Nul A"| Nul["Giải Ax=0, tách theo biến tự do"]
    Basis -->|"Col A"| Col["Lấy cột chốt từ A GỐC"]
    Basis -->|"Row A"| Row["Lấy hàng khác 0 từ REF/RREF"]

    Type -->|"Tính A^(-1) hoặc giải Ax=b"| Inv{"Cỡ ma trận & Mục đích?"}
    Inv -->|"2x2"| Inv2["Dùng công thức ad-bc"]
    Inv -->|"Giải 1 hệ / Nghịch đảo tổng quát"| Gauss["Gauss-Jordan: [A|b] hoặc [A|I]"]
    Inv -->|"Giải nhiều hệ cùng A"| LU["Phân tích A = LU"]
    Inv -->|"Chỉ tìm 1 ẩn x_i / Tham số"| Cramer["Quy tắc Cramer"]

    Type -->|"Chéo hóa A"| Diag{"A đối xứng (A^T = A)?"}
    Diag -->|"Không đối xứng"| DiagGen["Tìm trị riêng -> Tìm E_lambda -> Đủ n vector ĐLTT? -> A = PDP^(-1)"]
    Diag -->|"Đối xứng"| DiagSym["Định lý Phổ: Gram-Schmidt từng E_lambda (nếu bội >= 2) + Chuẩn hóa -> A = PDP^T"]

    Type -->|"Ax = b vô nghiệm (Xấp xỉ)"| LS{"Cho sẵn A=QR?"}
    LS -->|"Chưa có QR"| NormEq["Giải hệ chuẩn: A^T A x_hat = A^T b"]
    LS -->|"Có QR hoặc yêu cầu QR"| QRSolve["Giải R x_hat = Q^T b"]
```

---

## ⚠️ Top 8 bẫy thi dễ mất điểm nhất (Kiểm tra trước khi nộp bài)

1. **Lấy cột của REF làm cơ sở cho $\operatorname{Col} A$**:
   - *Sai*: Lấy các cột chốt của ma trận sau khi đã biến đổi sơ cấp.
   - *Đúng*: Chỉ dùng REF để **biết vị trí cột chốt**, sau đó **quay lại ma trận $A$ ban đầu** lấy các cột ở vị trí đó!
2. **Đổi chỗ thứ tự khi lập ma trận chuyển cơ sở $\underset{\mathcal{C}\leftarrow\mathcal{B}}{P}$**:
   - *Đúng*: $[\,\mathcal{C} \mid \mathcal{B}\,] \sim [\,I \mid \underset{\mathcal{C}\leftarrow\mathcal{B}}{P}\,]$ (**đích trái, nguồn phải**).
3. **Biến đổi sơ cấp trên $A$ để tìm trị riêng**:
   - Phép biến đổi sơ cấp theo hàng làm **thay đổi hoàn toàn trị riêng**! Chỉ được tính thẳng $\det(A - \lambda I) = 0$.
4. **Dùng công thức hình chiếu trực giao khi cơ sở chưa trực giao**:
   - $\sum \frac{\mathbf{y}\cdot\mathbf{u}_i}{\mathbf{u}_i\cdot\mathbf{u}_i}\mathbf{u}_i$ **chỉ đúng** khi các $\mathbf{u}_i$ đôi một trực giao!
5. **Quên chuẩn hóa cột $P$ trong chéo hóa trực giao / dạng toàn phương**:
   - Trong $A = PDP^T$, các cột của $P$ **bắt buộc có độ dài $1$** (và trực giao nếu cùng trị riêng bội).
6. **Quên chia $2$ hệ số tích chéo $x_i x_j$ khi viết ma trận dạng toàn phương**:
   - $Q = a x_1^2 + 2b x_1 x_2 + c x_2^2 \implies A = \begin{bmatrix} a & b \\ b & c \end{bmatrix}$.
7. **Chuỗi Markov quên chuẩn hóa theo tổng $= 1$**:
   - Vector trạng thái dừng $\mathbf{q}$ phải có **tổng các phần tử bằng $1$**, KHÔNG phải $\|\mathbf{q}\|_2 = 1$!
8. **Tính $\det(cA)$ hoặc $\det(A+B)$ sai**:
   - $\det(cA) = c^n \det(A)$ (lũy thừa theo cấp ma trận $n$).
   - $\det(A+B) \neq \det(A) + \det(B)$.
