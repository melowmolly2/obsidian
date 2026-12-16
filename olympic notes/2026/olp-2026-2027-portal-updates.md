---
title: "OLP 2026–2027: Đề thi chính thức 2026, Vòng 1 UET & Tài liệu mới"
date: 2026-12-16
tags:
  - OLP
  - de-thi
  - khoa-2026
  - uet-portal
---

# OLP 2026–2027 — Tài liệu mới & Đề thi cập nhật từ UET Portal

> [!abstract] Nguồn đồng bộ
> Tổng hợp các tài liệu mới cập nhật trên khóa học **Đội tuyển Olympic Toán (`olympic_math`) — UET Portal**, bao gồm **Đề thi Olympic Sinh viên Toàn quốc 2026 (Bảng A)**, **Đề thi vòng 1 UET**, **Tài liệu ôn tập Đợt 1 năm học 2026–2027** và danh mục Kỷ yếu 2024–2025 / chuỗi *Math Odyssey*.

← Quay lại [[00-MOC-OLP-Main]] | Lộ trình 2026: [[04-MOC-Khoa-2026]]

---

## 1. Đề thi chính thức Olympic Toán Sinh viên Toàn quốc 2026 — Bảng A

### 1.1. Môn Đại số — Bảng A (`2026`, 180 phút)

1. **Bài A.1 (Hệ phương trình lưu lượng giao thông):** 4 giao lộ $A, B, C, D$ với lưu lượng $x_1, x_2, x_3, x_4, x_5$ (lượng xe vào = lượng xe ra tại mỗi nút; lưu lượng biên $200, 40, 100, 60$).
   - (a) Biểu diễn $x_1, x_2, x_4$ theo $x_3, x_5$.
   - (b) Tìm $\max x_3$ để tồn tại phương án lưu thông không âm.
   - (c) Cấm đoạn $AD$: tìm tất cả bộ nghiệm và $\min x_1$.
2. **Bài A.2 (Cực trị định thức ma trận $\{1, 2\}^{3\times 3}$):** $A = (a_{ij})_{3\times 3}$ với $a_{ij} \in \{1, 2\}$.
   - (a) Nếu $a = b = c = 1$, chứng minh $\det A \le 2$.
   - (b) Đếm số ma trận thỏa $a = b = c = 1$ và $\det A = 2$.
   - (c) Chứng minh với mọi ma trận $A$ như trên thì $|\det A| \le 5$; chỉ ra khi nào dấu bằng xảy ra.
3. **Bài A.3 (Giá trị riêng trên không gian đa thức $\mathbb{R}[X]$):** Ánh xạ $\phi(q(X)) = q(X^2 + X) - q(X^2)$.
   - (a) Chứng minh $\phi$ là ánh xạ tuyến tính.
   - (b) Tìm tất cả các giá trị riêng $\lambda$ của $\phi$.
   - (c) Tìm các vectơ riêng ứng với mỗi $\lambda$.
4. **Bài A.4 (Giao hoán tử cấp 2 thỏa $(AB - BA)^n = I_2$):**
   - (a) Cho $A = \begin{pmatrix} a+1 & b \\ b & a \end{pmatrix}$, $B = \begin{pmatrix} c & x \\ x & c \end{pmatrix}$; tìm $x$ theo $(a,b,c)$ để tồn tại $n \in \mathbb{N}^*$ sao cho $(AB-BA)^n = I_2$.
   - (b) Với $A, B \in M_2(\mathbb{R})$ tùy ý thỏa $(AB-BA)^n = I_2$: chứng minh $n$ chẵn và $(AB-BA)^4 = I_2$; chỉ ra họ vô hạn cặp $(A,B)$ có $\det B = 1$ mà $n = 4$ là số nguyên dương nhỏ nhất.
5. **Bài A.5 (Đại số tuyến tính trên $\mathbb{F}_2$ / Tổ hợp đồ thị 2025 học sinh):**
   - (a) Song ánh $\sigma: \{1,\dots,2025\} \to \{1,\dots,2025\}$ thỏa $\sigma(\sigma(i)) = i \implies$ tồn tại điểm bất động $\sigma(i_0) = i_0$.
   - (b) Chứng minh tồn tại tập con $S \ne \emptyset$ sao cho mọi học sinh $C$ đều quen **đúng một số chẵn** bạn khác $C$ thuộc $S$.
   - (c) Kết luận (b) còn đúng với $2026$ học sinh hay không? *(Gợi ý: xét tính khả nghịch / không gian hạt nhân của ma trận kề $A$ trên $\mathbb{F}_2$ và bổ sung đường chéo $A + I$ — kích thước lẻ $2025$ vs chẵn $2026$!).*

---

### 1.2. Môn Giải tích — Bảng A (`2026`, 180 phút)

1. **Bài A.1 (Tích vô hạn):** Xét $a_n(x) = \displaystyle\prod_{k=1}^n \left(1 + \frac{x}{k}\right)^{\frac{1}{k+1}}$ ($x > 0$).
   - (a) Chứng minh $(a_n(x))$ hội tụ với mọi $x > 0$.
   - (b) Đặt $A(x) = \lim_{n\to\infty} a_n(x)$. Chứng minh $e^{x - \frac{x^2}{2}} < A(x) < e^x$ với mọi $x > 0$.
2. **Bài A.2 (Tiệm cận nghiệm phương trình $xe^{-x} = \frac{1}{n}$):** Với $f(x) = xe^{-x}$:
   - (a) Chứng minh $\forall \lambda \in (0, 1/e)$, $f(x) = \lambda$ có đúng 2 nghiệm thực phân biệt.
   - (b) Với $n \ge 3$, gọi $x_n < y_n$ là hai nghiệm của $f(x) = \frac{1}{n}$. Tính:
     $$\lim_{n\to\infty} n^3\left(x_n - \frac{1}{n} - \frac{1}{n^2}\right) \qquad \text{và} \qquad \lim_{n\to\infty} \frac{\ln n}{\ln\ln n}(y_n - \ln n - \ln\ln n)$$
3. **Bài A.3 (Đường dây xích Catenary):** Cáp có phương trình $y = a\cosh(x/a)$ ($a > 0$) nối hai điểm $x = \pm 50$; độ dài $L$, độ võng $S$.
   - (a) Chứng minh $L = 2a\sinh\left(\frac{50}{a}\right)$ và $S = a\cosh\left(\frac{50}{a}\right) - a$.
   - (b) Chứng minh với mỗi $L > 100$ tồn tại duy nhất một $a > 0$.
   - (c) Chứng minh chặt chẽ rằng khi $L$ tăng thì độ võng $S$ cũng tăng.
4. **Bài A.4 (Cực trị tích phân trên lớp hàm lõm/đơn điệu $H$):** Lớp $H$ gồm các hàm $f \in C([0, 2026]) \cap D((0, 2026))$ thỏa $f(0) = 0, f(2025) = 1, f(2026) = 0$; $f$ đồng biến trên $(0, 2025)$, nghịch biến trên $(2025, 2026)$ và $f'$ giảm trên $(0, 2026)$.
   - (a) Cho một ví dụ hàm thuộc $H$.
   - (b) Xác định tường minh $m(x) = \inf_{f\in H} f(x)$ và $M(x) = \sup_{f\in H} f(x)$.
   - (c) Chứng minh $\sup_{f\in H} \int_0^{2026} f(x)\,dx = 2026$ và xét xem có tồn tại $f \in H$ đạt cận trên đó không.
5. **Bài A.5 (Tích phân lượng giác & Định lý Weierstrass / Giải tích thực):** Cho $u \in C([0, 1])$, đặt $f(t) = \int_0^1 u(x)\cos(tx)\,dx$ và $g(t) = \int_0^1 u(x)\sin(tx)\,dx$.
   - (a) Chứng minh $f, g \in C^\infty(\mathbb{R})$.
   - (b) Cho $\lambda_n > 0 \to 0$. Nếu $f(\lambda_n) = g(\lambda_n) = 0$ $\forall n \ge 1$, chứng minh $u \equiv 0$. *(Gợi ý: $f, g$ giải tích thực có tập không điểm có điểm tụ $0 \implies f \equiv 0, g \equiv 0 \implies$ tích phân với $x^k$ bằng $0$, dùng Weierstrass!).*
   - (c) Nếu chỉ giữ **một trong hai** điều kiện $f(\lambda_n)=0$ hoặc $g(\lambda_n)=0$, có còn suy ra $u \equiv 0$ được không?

---

## 2. Đề thi vòng 1 OLP cấp trường ĐH Công nghệ (UET)

### 2.1. Vòng 1 Đại số (`2025–2026`, 120 phút)
- **Bài 1:** Xích Markov 3 quán ăn $A, B, C$ với trạng thái đầu $(0, 0, 100\%)$ $\to$ tính phân phối ở tuần thứ 3.
- **Bài 2:** Định thức ma trận Toeplitz đối xứng $A_{ij} = a_{|i-j|}$ với cấp số cộng $a_k = a_0 + kd$ ($n \ge 3$).
- **Bài 3:** Đếm số đường đi độ dài đúng $12$ bước từ $A$ đến $B$ trên lưới $4 \times 6$.
- **Bài 4:** Chứng minh $\text{Tr}(A+B) = \text{Tr}(A)+\text{Tr}(B)$, $\text{Tr}(AB)=\text{Tr}(BA)$, $\text{Tr}(AA^T)=0 \iff A=0$, và $\text{Tr}(AA^T + BB^T) = \text{Tr}(AB + A^T B^T) \implies A = B^T$.
- **Bài 5:** Hai đa thức nguyên bậc $n$ có $a_n - b_n$ nguyên tố và $a_{n-1} = b_{n-1} \implies$ mọi nghiệm hữu tỷ chung đều nguyên.
- **Bài 6:** Chứng minh $\{1, x-a, \dots, (x-a)^n\}$ là cơ sở của $P_n[x]$ và tìm tọa độ của $p(x) = \sum a_k x^k$ (khai triển Taylor!).

### 2.2. Vòng 1 Giải tích (`2024–2025`, 120 phút)
- **Bài 1:** Hàm phân nhánh $f(x) = -x^2$ ($x \in \mathbb{Q}$), $f(x) = x$ ($x \notin \mathbb{Q}$) trên $[-1, 1]$: xét liên tục tại $0$, khả vi tại $0$, và tồn tại GTLN trên $[-1, 1]$.
- **Bài 2 (Bổ đề Grönwall):** $|f'(x)| \le M|f(x)|$ trên $(0,1)$ và $f(c) = 0 \implies f \equiv 0$ trên $[0, 1]$.
- **Bài 3:** Tính $I = \int_0^{2\pi} \ln(\sin x + \sqrt{1 + \sin^2 x})\,dx$ *(hàm lẻ với phép đổi $\sin(x+\pi) = -\sin x$!)*.
- **Bài 4:** Phương trình hàm liên tục $f(f(f(x))) + f(x) = 2x$ trên $\mathbb{R}$.
- **Bài 5 (Định lý Caristi / Điểm bất động):** $f, g$ liên tục, $g \ge 0$, $|f(x)-x| \le g(x) - g(f(x)) \implies f(x) = x$ có nghiệm.
- **Bài 6 (Định lý dây cung phổ quát):** $f \in C([0, 2025])$, $f(0) = f(2025) \implies \exists x_0 \in [0, 1980]: f(x_0) = f(x_0 + 45)$ *(chú ý $2025 = 45 \times 45$!)*.

---

## 3. Tài liệu Ôn tập Đợt 1 năm học 2026–2027 (Mới trên Portal)

### 3.1. Đại số: `01-slide-beamer.pdf` (Cô Nguyễn Bích Vân — IAI-UET-VNU)
Lộ trình bài giảng 150 phút chuyên đề **Ma trận & Định thức**:
- **Phút 0–20 (Ma trận):** Cấu trúc ma trận tam giác/đường chéo, ảnh $\operatorname{Im} A$ và hạt nhân $\ker A$, lũy thừa ma trận $A^k$, liên hệ $\operatorname{Tr}(A)$ và $\det A$ với giá trị riêng.
- **Phút 20–40 (Định thức):** Biến đổi sơ cấp tạo số $0$, nhận diện **cột đa thức & định thức Vandermonde**, lập công thức **truy hồi định thức** từ 2 phần tử cuối của hàng $n$.
- **Bài luyện:** Các nhóm bài ma trận (`M01–M10`), định thức (`D01–D07`) và bài thi **IMC** (`I01`).

### 3.2. Giải tích: `Tuyển tập 20 bài toán Dãy số và Hàm số Cập nhật 2027`
Gồm **10 bài Dãy số** (dãy co $\ln(1+x)-2x^2+x$, truy hồi bậc 3, nghiệm $x^n - x - 2027 = 0$, tổng chuỗi nghiệm $u_{n+1} = u_n^{2028} + 2026u_n^{2027} + u_n$, ước lượng $u_{n} = u_{n-1} + 1/u_{n-1}$, $\lim y_n$ và $\lim x_n/n$) và **10 bài Hàm số** (hàm Lipschitz/khử trị tuyệt đối, khả vi hàm $x^k|\cos(\pi/x)|$, $f'(x) - 2027(1+f(x)) \ge 0$, bất đẳng thức hàm $3f(x) \ge 2f(f(x)) + x$, giới hạn tích phân $\int_x^{x^2} \frac{\ln t}{(t-1)^2}\,dt$).

### 3.3. Danh mục Kỷ yếu & Chuyên đề mới trên Portal
- **Kỷ yếu mới bổ sung trên Portal:** `Kỷ yếu năm 2024`, `Kỷ yếu năm 2025` *(vault hiện đã có sẵn 2009–2023 ở [[ky-yeu-olp]])*.
- **Văn bản thi:** `OLP2026_Thong_bao_so_1.pdf`.
- **Chuỗi chuyên đề *Math Odyssey: From History to Olympiad and AI*:** Bài giảng kết nối lịch sử toán học tới Olympic và AI (*Từ Cayley đến ChatGPT: Bí mật của ma trận và định thức*, *Từ đàn thỏ Fibonacci đến dãy số vô hạn*, *Gauss & hệ phương trình*, *Newton–Leibniz & Đạo hàm*, kèm 6 tuần bài tập chuẩn bị).
