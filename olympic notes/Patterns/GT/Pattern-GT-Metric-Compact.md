---
title: "[Pattern] Không Gian Metric - Dãy Cauchy, Tính Đầy Đủ, Tập Compac, Lưới Epsilon-Net & Định Lý Arzelà-Ascoli"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/khong-gian-metric
aliases:
  - "[Pattern] Không gian metric compac"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Metric-Compact]]"
  - "[[Pattern-GT-Topology]]"
  - "[[Pattern-GT-Functional-Analysis]]"
  - "[[Pattern-GT-Fixed-Point]]"
priority: core
study_status: todo
---

# 📐 KHÔNG GIAN METRIC - TÍNH ĐẦY ĐỦ & TẬP COMPAC (METRIC SPACES & COMPACTNESS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống cấu trúc topo metric trong Giải tích hiện đại: Định nghĩa khoảng cách metric $(X, d)$, Dãy Cauchy và Không gian metric đầy đủ (Complete metric space / Không gian Banach), Khái niệm tập bị chặn hoàn toàn (Totally bounded) và Lưới hữu hạn $\varepsilon$-net, Các tương đương của Tập Compac (Phủ mở hữu hạn, Compac dãy, Đầy đủ + Bị chặn hoàn toàn), Định lý Heine-Borel trong không gian hữu hạn chiều $\mathbb{R}^n$, Định lý Arzelà-Ascoli xác định tập compac trong không gian hàm $C(K)$, Định lý Điểm bất động Banach cho ánh xạ co, và Định lý Phạm trù Baire (Baire Category Theorem). Pattern **nền tảng của giải tích hiện đại thường xuất hiện ở các kỳ thi OLP Sinh viên vòng toàn quốc** (Kỷ yếu 2023, 2019, 2018, GT 2026 Đợt 2).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Không gian metric $(X, d)$, dãy Cauchy, không gian đầy đủ (hoàn chỉnh - complete), không gian Banach, tập compac (compact set), compac dãy (sequentially compact), bị chặn hoàn toàn (totally bounded / precompact), lưới $\varepsilon$-net hữu hạn, định lý Heine-Borel ($K \subset \mathbb{R}^n$ đóng và bị chặn), định lý Arzelà-Ascoli, đồng liên tục (equicontinuous), chặn đều (uniformly bounded), định lý phạm trù Baire (Baire category), quả cầu đơn vị đóng không compac trong không gian vô hạn chiều (Định lý Riesz).
- **Dạng toán OLP thường gặp**:
  - Chứng minh một không gian metric cụ thể là đầy đủ (ví dụ $l^p, l^\infty, C[a, b]$ với chuẩn sup) hoặc chỉ ra sự không đầy đủ (ví dụ $C[0, 1]$ với chuẩn tích phân $L^1$)
  - Chứng minh một tập con là compac bằng cách kiểm tra hai điều kiện: Đầy đủ và Bị chặn hoàn toàn (xây dựng lưới $\varepsilon$-net)
  - Áp dụng Định lý Arzelà-Ascoli để chứng minh một họ nghiệm của phương trình vi phân / tích phân chứa một dãy con hội tụ đều
  - Bác bỏ tính compac của quả cầu đơn vị đóng trong không gian dãy $l^p$ hoặc không gian hàm vô hạn chiều bằng cách dựng dãy trực chuẩn rời rạc $d(e_n, e_m) = \sqrt{2}$
  - Sử dụng Định lý Phạm trù Baire chứng minh sự tồn tại của các hàm liên tục nhưng không khả vi tại bất kỳ điểm nào (Hàm Weierstrass)

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Không Gian Metric & Tính Đầy Đủ (Completeness)

> [!definition] **Dãy Cauchy & Không Gian Metric Đầy Đủ**
> Cho không gian metric $(X, d)$.
> 1. Dãy điểm $(x_n)_{n=1}^\infty \subset X$ được gọi là **dãy Cauchy** nếu:
>    $$ \forall \varepsilon > 0, \quad \exists N \in \mathbb{N} \quad \text{sao cho} \quad \forall m, n > N \implies d(x_m, x_n) < \varepsilon $$
> 2. Không gian metric $(X, d)$ được gọi là **đầy đủ (hoàn chỉnh)** nếu **mọi dãy Cauchy trong $X$ đều hội tụ** về một điểm thuộc $X$.
> 3. Một không gian véc-tơ định chuẩn đầy đủ đối với metric sinh bởi chuẩn $d(x, y) = \|x - y\|$ được gọi là một **Không gian Banach**.

| Không gian | Metric / Chuẩn sinh ra | Tính đầy đủ (Hoàn chỉnh)? | Giải thích / Ghi chú |
|------------|------------------------|---------------------------|----------------------|
| $\mathbb{R}^n$ | Chuẩn Euclid $\|x\|_2 = \sqrt{\sum x_i^2}$ | **Đầy đủ** | Không gian Banach hữu hạn chiều |
| $\mathbb{Q}$ | Metric Euclid $d(x, y) = \vert x - y\vert$ | **Không đầy đủ** | Dãy số hữu tỉ xấp xỉ $\sqrt{2}$ là Cauchy nhưng không có giới hạn trong $\mathbb{Q}$ |
| $C([a, b])$ | Chuẩn hội tụ đều $\|f\|_\infty = \max \vert f(x)\vert$ | **Đầy đủ** | Giới hạn đều của dãy hàm liên tục là hàm liên tục |
| $C([0, 1])$ | Chuẩn tích phân $\|f\|_1 = \int_0^1 \vert f(t)\vert dt$ | **Không đầy đủ** | Dãy hàm liên tục trơn dốc xấp xỉ hàm bước nhảy gián đoạn |
| $l^p$ ($1 \le p \le \infty$) | Chuẩn dãy số $\|x\|_p = (\sum \vert x_i\vert^p)^{1/p}$ | **Đầy đủ** | Không gian Banach kinh điển |

---

### 2.2. Khái Niệm Tập Bị Chặn Hoàn Toàn & Lưới $\varepsilon$-Net

> [!definition] **Lưới $\varepsilon$-Net & Tập Bị Chặn Hoàn Toàn (Totally Bounded)**
> Cho không gian metric $(X, d)$ và tập con $A \subset X$.
> 1. Với $\varepsilon > 0$, một tập con hữu hạn $S = \{s_1, s_2, \dots, s_k\} \subset X$ được gọi là một **lưới $\varepsilon$-net** của $A$ nếu:
>    $$ A \subset \bigcup_{i=1}^k B(s_i, \varepsilon) \iff \forall x \in A, \quad \exists s_i \in S: d(x, s_i) < \varepsilon $$
> 2. Tập $A$ được gọi là **bị chặn hoàn toàn (totally bounded / precompact)** nếu với mọi $\varepsilon > 0$, luôn tồn tại một lưới $\varepsilon$-net hữu hạn của $A$.

*Phân biệt Bị chặn (Bounded) vs Bị chặn hoàn toàn (Totally Bounded)*:
- Bị chặn: $A \subset B(x_0, R)$ với **một hình cầu bán kính lớn $R$**.
- Bị chặn hoàn toàn: $A$ được phủ bởi **hữu hạn các hình cầu bán kính nhỏ tùy ý $\varepsilon$**.
- Trong $\mathbb{R}^n$: Bị chặn $\iff$ Bị chặn hoàn toàn.
- Trong không gian vô hạn chiều: Bị chặn $\centernot\implies$ Bị chặn hoàn toàn! (Quả cầu đơn vị đóng bị chặn nhưng không bị chặn hoàn toàn).

---

### 2.3. Ba Định Nghĩa Tương Đương Của Tập Compac Trong Không Gian Metric

> [!theorem] **Định Lý Tương Đương Về Tính Compac Trong Metric Space**
> Cho $(X, d)$ là một không gian metric và $K \subset X$. Khi đó ba mệnh đề sau là **hoàn toàn tương đương**:
> 1. **Compac Topo (Phủ mở hữu hạn)**: Mọi phủ mở của $K$ đều có một phủ con hữu hạn. Tức là nếu $K \subset \bigcup_{i \in I} U_i$ với $U_i$ mở, thì tồn tại tập chỉ số con hữu hạn $\{i_1, \dots, i_m\} \subset I$ sao cho $K \subset \bigcup_{k=1}^m U_{i_k}$.
> 2. **Compac Dãy (Sequential Compactness)**: Mọi dãy điểm $(x_n)_{n=1}^\infty \subset K$ đều chứa một dãy con $(x_{n_k})_{k=1}^\infty$ hội tụ về một điểm thuộc $K$.
> 3. **Đầy Đủ và Bị Chặn Hoàn Toàn**: Tập $K$ là đầy đủ (với metric cảm ứng, tương đương $K$ đóng nếu $X$ đầy đủ) VÀ $K$ bị chặn hoàn toàn (tồn tại lưới $\varepsilon$-net hữu hạn với mọi $\varepsilon > 0$).

---

### 2.4. Định Lý Heine-Borel & Định Lý Arzelà-Ascoli

#### 1. Định Lý Heine-Borel trong $\mathbb{R}^n$
> [!theorem] **Định Lý Heine-Borel**
> Trong không gian Euclid hữu hạn chiều $\mathbb{R}^n$ (với metric chuẩn), một tập con $K \subset \mathbb{R}^n$ là **compac** khi và chỉ khi $K$ **đóng và bị chặn**.
> 
> *(Cảnh báo cực đại: Định lý Heine-Borel KHÔNG CÒN ĐÚNG trong không gian định chuẩn vô hạn chiều!)*.

#### 2. Định Lý Quả Cầu Đơn Vị Riesz (Đặc Trưng Chiều Hữu Hạn)
> [!theorem] **Định Lý Riesz**
> Cho $E$ là một không gian định chuẩn. Quả cầu đơn vị đóng $\bar{B}_E = \{x \in E : \|x\| \le 1\}$ là tập compac **khi và chỉ khi** $E$ có **chiều hữu hạn** ($\dim E < \infty$).

#### 3. Định Lý Arzelà-Ascoli Trong Không Gian Hàm $C(K)$
Cho $K$ là một không gian metric compac và không gian Banach $C(K)$ gồm các hàm liên tục $f: K \to \mathbb{R}$ với chuẩn sup $\|f\|_\infty = \max_{x \in K} |f(x)|$.

> [!theorem] **Định Lý Arzelà-Ascoli**
> Một tập con $\mathcal{F} \subset C(K)$ là **tập tương đối compac (precompact - có bao đóng compac)** khi và chỉ khi thỏa mãn đồng thời hai điều kiện:
> 1. **Chặn đều (Uniformly Bounded)**: Tồn tại hằng số $M > 0$ sao cho:
>    $$ |f(x)| \le M \quad (\forall f \in \mathcal{F}, \forall x \in K) $$
> 2. **Đồng liên tục (Equicontinuous)**: Với mọi $\varepsilon > 0$, tồn tại $\delta > 0$ sao cho:
>    $$ \forall x, y \in K, \quad d(x, y) < \delta \implies |f(x) - f(y)| < \varepsilon \quad (\forall f \in \mathcal{F}) $$
>    *(Đặc biệt, nếu mọi hàm $f \in \mathcal{F}$ đều thỏa mãn điều kiện Lipschitz với cùng một hằng số $L$: $|f(x) - f(y)| \le L d(x, y)$ thì họ $\mathcal{F}$ tự động đồng liên tục)*.

---

### 2.5. Định Lý Điểm Bất Động Banach & Định Lý Phạm Trù Baire

> [!theorem] **Định Lý Ánh Xạ Co Banach (Banach Contraction Principle)**
> Cho $(X, d)$ là một không gian metric đầy đủ. Cho ánh xạ $T: X \to X$ là một **ánh xạ co**, tức tồn tại hằng số $k \in [0, 1)$ sao cho:
> $$ d(T(x), T(y)) \le k \cdot d(x, y) \quad (\forall x, y \in X) $$
> Khi đó:
> 1. Tồn tại **duy nhất** một điểm bất động $x^* \in X$ thỏa mãn $T(x^*) = x^*$.
> 2. Với điểm xuất phát $x_0 \in X$ bất kỳ, dãy lặp Picard $x_{n+1} = T(x_n)$ hội tụ về $x^*$ với ước lượng sai số:
>    $$ d(x_n, x^*) \le \frac{k^n}{1 - k} d(x_0, x_1) $$

> [!theorem] **Định Lý Phạm Trù Baire**
> Cho $(X, d)$ là một không gian metric đầy đủ.
> 1. Nếu $(U_n)_{n=1}^\infty$ là một dãy các tập mở và trù mật trong $X$, thì giao của chúng $\bigcap_{n=1}^\infty U_n$ cũng là một tập **trù mật** trong $X$.
> 2. Không gian $X$ không thể biểu diễn thành hợp đếm được của các tập không đâu trù mật (nowhere dense sets).

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A["Bài toán Không gian Metric & Compac"] --> B{"Xác định đối tượng không gian?"}
    B -- "Không gian hữu hạn chiều R^n" --> C["Áp dụng Heine-Borel: Kiểm tra tập K có Đóng và Bị chặn không?"]
    B -- "Không gian hàm liên tục C[a, b]" --> D["Áp dụng Arzelà-Ascoli: Kiểm tra 1. Chặn đều & 2. Đồng liên tục"]
    D --> E["Đồng liên tục: Đạo hàm |f'| <= M -> Lipschitz -> Tự động đồng liên tục"]
    B -- "Không gian vô hạn chiều l^p, l^oo" --> F{"Chứng minh tính đầy đủ hay compac?"}
    F -- "Đầy đủ (Banach)" --> G["Lấy dãy Cauchy -> Hội tụ từng tọa độ -> Fatou/Minkowski để thuộc không gian"]
    F -- "Không compac" --> H["Dựng dãy trực chuẩn rời rạc d(e_n, e_m) = C > 0 -> Không có dãy con hội tụ"]
    A -- "Phương trình f x = x" --> I["Định lý Ánh xạ co Banach: Kiểm tra không gian đầy đủ và k < 1"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Chứng Minh Tính Đầy Đủ Của Không Gian Dãy Số $l^\infty$
> **Đề bài**: Không gian $l^\infty$ gồm tất cả các dãy số thực bị chặn $x = (x_1, x_2, \dots, x_k, \dots)$ với chuẩn $\|x\|_\infty = \sup_{k \ge 1} |x_k|$. Chứng minh $(l^\infty, \|\cdot\|_\infty)$ là một không gian Banach.
> 
> **Lời giải**:
> 1. **Lấy dãy Cauchy bất kỳ**:
>    - Giả sử $(x^{(n)})_{n=1}^\infty$ là một dãy Cauchy trong $l^\infty$, trong đó mỗi phần tử là một dãy số $x^{(n)} = (x_1^{(n)}, x_2^{(n)}, \dots, x_k^{(n)}, \dots)$.
>    - Theo định nghĩa dãy Cauchy: Với mọi $\varepsilon > 0$, tồn tại $N \in \mathbb{N}$ sao cho với mọi $m, n > N$:
>      $$ \|x^{(n)} - x^{(m)}\|_\infty = \sup_{k \ge 1} |x_k^{(n)} - x_k^{(m)}| < \varepsilon $$
> 
> 2. **Chứng minh tính hội tụ từng tọa độ**:
>    - Với mỗi chỉ số tọa độ $k \ge 1$ cố định, ta có:
>      $$ |x_k^{(n)} - x_k^{(m)}| \le \sup_{j \ge 1} |x_j^{(n)} - x_j^{(m)}| < \varepsilon \quad (\forall m, n > N) $$
>    - Điều này chứng tỏ với mỗi $k$, dãy số thực $(x_k^{(n)})_{n=1}^\infty$ là một dãy Cauchy trong $\mathbb{R}$.
>    - Vì trường số thực $\mathbb{R}$ với giá trị tuyệt đối thông thường là đầy đủ, dãy số này có giới hạn hữu hạn:
>      $$ \lim_{n \to \infty} x_k^{(n)} = x_k \in \mathbb{R} \quad (\forall k \ge 1) $$
>    - Đặt $x = (x_1, x_2, \dots, x_k, \dots)$. Ta cần chứng minh $x \in l^\infty$ và $x^{(n)} \to x$ trong chuẩn $\|\cdot\|_\infty$.
> 
> 3. **Chứng minh $x^{(n)} \to x$ trong chuẩn $\|\cdot\|_\infty$**:
>    - Từ bất đẳng thức $|x_k^{(n)} - x_k^{(m)}| < \varepsilon$ (đúng với mọi $m, n > N$ và mọi $k \ge 1$), cho $m \to \infty$:
>      $$ |x_k^{(n)} - x_k| \le \varepsilon \quad (\forall n > N, \forall k \ge 1) $$
>    - Lấy supremum theo $k \ge 1$:
>      $$ \sup_{k \ge 1} |x_k^{(n)} - x_k| \le \varepsilon \quad (\forall n > N) $$
>    - Suy ra $\lim_{n \to \infty} \|x^{(n)} - x\|_\infty = 0$.
> 
> 4. **Chứng minh phần tử giới hạn $x \in l^\infty$**:
>    - Chọn $n_0 > N$ cố định: Theo bất đẳng thức tam giác cho chuẩn:
>      $$ |x_k| \le |x_k - x_k^{(n_0)}| + |x_k^{(n_0)}| \le \varepsilon + \|x^{(n_0)}\|_\infty $$
>    - Lấy supremum theo $k$: $\|x\|_\infty \le \varepsilon + \|x^{(n_0)}\|_\infty < +\infty$. Do đó $x \in l^\infty$.
> 
> **Kết luận**: Mọi dãy Cauchy trong $l^\infty$ đều hội tụ về một phần tử thuộc $l^\infty$. Vậy $l^\infty$ là một không gian Banach hoàn chỉnh.

---

### Ví dụ 2: Ứng Dụng Định Lý Arzelà-Ascoli Cho Họ Hàm Khả Vi
> **Đề bài**: Cho họ hàm số $\mathcal{F} = \{f \in C^1([0, 1]) : |f(0)| \le 2 \text{ và } \int_0^1 [f'(x)]^2 dx \le 1\}$. Chứng minh rằng họ hàm $\mathcal{F}$ là tương đối compac trong không gian Banach $C([0, 1])$ với chuẩn sup.
> 
> **Lời giải**:
> 1. **Biểu diễn hàm số qua tích phân đạo hàm**:
>    - Với mọi $f \in \mathcal{F}$ và với mọi $x, y \in [0, 1]$ (giả sử $x \le y$):
>      $$ f(y) - f(x) = \int_x^y f'(t) dt $$
> 
> 2. **Chứng minh tính đồng liên tục (Equicontinuity)**:
>    - Áp dụng Bất đẳng thức Cauchy-Schwarz tích phân cho hàm $1$ và $f'(t)$:
>      $$ |f(y) - f(x)| \le \int_x^y 1 \cdot |f'(t)| dt \le \left( \int_x^y 1^2 dt \right)^{1/2} \left( \int_x^y [f'(t)]^2 dt \right)^{1/2} $$
>      $$ |f(y) - f(x)| \le \sqrt{y - x} \left( \int_0^1 [f'(t)]^2 dt \right)^{1/2} \le \sqrt{|y - x|} \cdot \sqrt{1} = \sqrt{|x - y|} $$
>    - Bất đẳng thức $|f(x) - f(y)| \le \sqrt{|x - y|}$ đúng với MỌI hàm $f \in \mathcal{F}$ và MỌI $x, y \in [0, 1]$ (điều kiện Hölder bậc $1/2$).
>    - Với mọi $\varepsilon > 0$, chọn $\delta = \varepsilon^2 > 0$. Khi đó với mọi $x, y \in [0, 1]$ thỏa mãn $|x - y| < \delta$:
>      $$ |f(x) - f(y)| \le \sqrt{|x - y|} < \sqrt{\delta} = \varepsilon \quad (\forall f \in \mathcal{F}) $$
>    - Vậy họ $\mathcal{F}$ **đồng liên tục** trên $[0, 1]$.
> 
> 3. **Chứng minh tính bị chặn đều (Uniform Boundedness)**:
>    - Với mọi $x \in [0, 1]$, áp dụng đánh giá trên với $y = 0$:
>      $$ |f(x)| \le |f(0)| + |f(x) - f(0)| \le 2 + \sqrt{|x - 0|} \le 2 + 1 = 3 $$
>    - Suy ra $\|f\|_\infty = \max_{x \in [0, 1]} |f(x)| \le 3$ với mọi $f \in \mathcal{F}$.
>    - Vậy họ $\mathcal{F}$ **bị chặn đều** bởi $M = 3$.
> 
> 4. **Áp dụng Định lý Arzelà-Ascoli**:
>    - Vì đoạn $[0, 1]$ là tập compac trong $\mathbb{R}$, và họ hàm $\mathcal{F} \subset C([0, 1])$ vừa bị chặn đều vừa đồng liên tục, theo Định lý Arzelà-Ascoli, bao đóng của $\mathcal{F}$ là compac trong $C([0, 1])$ (tức $\mathcal{F}$ là tương đối compac).
> 
> **Kết luận**: Mọi dãy hàm $(f_n) \subset \mathcal{F}$ đều chứa một dãy con hội tụ đều trên $[0, 1]$.

---

### Ví dụ 3: Quả Cầu Đơn Vị Đóng Không Compac Trong $l^2$
> **Đề bài**: Trong không gian Hilbert các dãy số bình phương khả tổng $l^2$, xét quả cầu đơn vị đóng $\bar{B} = \{x \in l^2 : \|x\|_2 \le 1\}$. Chứng minh $\bar{B}$ đóng và bị chặn nhưng không compac.
> 
> **Lời giải**:
> 1. Quả cầu $\bar{B}$ hiển nhiên bị chặn (bởi bán kính $R = 1$) và đóng (vì là nghịch ảnh của nửa khoảng đóng $[0, 1]$ qua hàm chuẩn liên tục $\|\cdot\|_2$).
> 2. Xét hệ véc-tơ đơn vị chính tắc trong $l^2$:
>    $$ e_1 = (1, 0, 0, \dots), \quad e_2 = (0, 1, 0, \dots), \quad \dots, \quad e_n = (0, \dots, 0, 1, 0, \dots) $$
> 3. Rõ ràng $\|e_n\|_2 = 1$, do đó toàn bộ dãy $(e_n)_{n=1}^\infty \subset \bar{B}$.
> 4. Tính khoảng cách giữa hai véc-tơ bất kỳ phân biệt $m \neq n$:
>    $$ \|e_n - e_m\|_2 = \sqrt{1^2 + (-1)^2} = \sqrt{2} $$
> 5. Giả sử $\bar{B}$ là tập compac, thì theo tính chất compac dãy, dãy $(e_n)_{n=1}^\infty$ phải chứa một dãy con $(e_{n_k})_{k=1}^\infty$ hội tụ.
> 6. Mọi dãy con hội tụ bắt buộc phải là dãy Cauchy. Nhưng với mọi $j \neq k$:
>    $$ \|e_{n_j} - e_{n_k}\|_2 = \sqrt{2} > 0 $$
>    Khoảng cách không thể nhỏ hơn $\varepsilon = 1$ với bất kỳ chỉ số nào! Điều này mâu thuẫn với định nghĩa dãy Cauchy.
> 
> **Kết luận**: Quả cầu đơn vị đóng $\bar{B}$ không phải là tập compac. Định lý Heine-Borel bị phá vỡ trong không gian vô hạn chiều.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Không Gian Metric & Compac**
> - ❌ **Đánh đồng "Đóng + Bị chặn" với "Compac" trong không gian vô hạn chiều**:
>   Đây là sai lầm phổ biến nhất! Định lý Heine-Borel ($K$ compac $\iff$ $K$ đóng và bị chặn) CHỈ ĐÚNG TRONG $\mathbb{R}^n$ (hữu hạn chiều). Trong $C[0, 1]$ hoặc $l^p$, đóng và bị chặn KHÔNG ĐỦ để suy ra compac!
> - ❌ **Nhầm lẫn giữa Bị chặn (Bounded) và Bị chặn hoàn toàn (Totally Bounded)**:
>   Tập bị chặn chỉ cần nằm trong một quả cầu lớn. Tập bị chặn hoàn toàn đòi hỏi phủ được bởi hữu hạn quả cầu bán kính $\varepsilon$ nhỏ tùy ý.
> - ❌ **Dãy điểm hội tụ từng điểm không suy ra đồng liên tục**:
>   Ví dụ dãy $f_n(x) = x^n$ trên $[0, 1]$ bị chặn đều bởi 1, hội tụ điểm về hàm bước nhảy, nhưng KHÔNG đồng liên tục (độ dốc tại 1 tiến ra vô cùng) nên không chứa dãy con hội tụ đều!
> - ❌ **Áp dụng Ánh xạ co Banach khi $k = 1$**:
>   Nếu $d(T(x), T(y)) < d(x, y)$ với mọi $x \neq y$, định lý Banach KHÔNG ÁP DỤNG ĐƯỢC (cần thêm tính compac của không gian $X$, khi đó mới là Định lý Edelstein).

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho $(X, d)$ là một không gian metric compac và hàm số $f: X \to \mathbb{R}$ liên tục. Chứng minh rằng $f$ liên tục đều trên $X$ (Định lý Cantor về tính liên tục đều).
> 
> **Lời giải**:
> 1. **Thiết lập mục tiêu và định nghĩa liên tục tại từng điểm**:
>    - Cần chứng minh: Với mọi $\varepsilon > 0$, tồn tại $\delta > 0$ sao cho với mọi $x, y \in X$ có $d(x, y) < \delta$, ta luôn có $|f(x) - f(y)| < \varepsilon$.
>    - Cho trước $\varepsilon > 0$ tùy ý.
>    - Vì $f$ liên tục tại mọi điểm $p \in X$, tồn tại một số dương $\delta_p > 0$ sao cho:
>      $$ \forall x \in X, \quad d(x, p) < \delta_p \implies |f(x) - f(p)| < \frac{\varepsilon}{2} $$
> 
> 2. **Xây dựng phủ mở của không gian metric compac $X$**:
>    - Với mỗi điểm $p \in X$, xét quả cầu mở tâm $p$ bán kính một nửa: $B\left(p, \frac{\delta_p}{2}\right) = \left\{ x \in X : d(x, p) < \frac{\delta_p}{2} \right\}$.
>    - Rõ ràng họ tất cả các quả cầu mở này tạo thành một phủ mở của $X$:
>      $$ X = \bigcup_{p \in X} B\left(p, \frac{\delta_p}{2}\right) $$
> 
> 3. **Trích phủ con hữu hạn từ tính chất compac**:
>    - Vì không gian $(X, d)$ là compac theo giả thiết, từ phủ mở trên ta luôn trích ra được một **phủ con hữu hạn**: Tồn tại hữu hạn các điểm $\{p_1, p_2, \dots, p_m\} \subset X$ sao cho:
>      $$ X \subset \bigcup_{i=1}^m B\left(p_i, \frac{\delta_{p_i}}{2}\right) $$
> 
> 4. **Chọn bán kính $\delta$ độc lập với mọi điểm**:
>    - Đặt $\delta = \min \left\{ \frac{\delta_{p_1}}{2}, \frac{\delta_{p_2}}{2}, \dots, \frac{\delta_{p_m}}{2} \right\}$.
>    - Vì đây là giá trị nhỏ nhất của một tập hữu hạn các số thực dương, ta có $\delta > 0$.
> 
> 5. **Kiểm tra tính liên tục đều với hai điểm bất kỳ**:
>    - Lấy hai điểm $x, y \in X$ bất kỳ thỏa mãn $d(x, y) < \delta$.
>    - Do các quả cầu $B\left(p_i, \frac{\delta_{p_i}}{2}\right)$ phủ kín $X$, điểm $x$ phải thuộc vào ít nhất một quả cầu, tức tồn tại chỉ số $k \in \{1, 2, \dots, m\}$ sao cho:
>      $$ d(x, p_k) < \frac{\delta_{p_k}}{2} < \delta_{p_k} \implies |f(x) - f(p_k)| < \frac{\varepsilon}{2} $$
>    - Ước lượng khoảng cách từ $y$ đến tâm $p_k$ bằng bất đẳng thức tam giác:
>      $$ d(y, p_k) \le d(y, x) + d(x, p_k) < \delta + \frac{\delta_{p_k}}{2} \le \frac{\delta_{p_k}}{2} + \frac{\delta_{p_k}}{2} = \delta_{p_k} $$
>    - Vì $d(y, p_k) < \delta_{p_k}$, theo tính liên tục tại $p_k$:
>      $$ |f(y) - f(p_k)| < \frac{\varepsilon}{2} $$
> 
> 6. **Đánh giá sai số $|f(x) - f(y)|$**:
>    - Áp dụng bất đẳng thức tam giác cho giá trị tuyệt đối:
>      $$ |f(x) - f(y)| \le |f(x) - f(p_k)| + |f(p_k) - f(y)| < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon $$
> 
> **Kết luận**: Đẳng thức trên chứng minh rằng hàm số $f$ liên tục đều trên toàn bộ không gian compac $X$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Metric-Compact]]
- **Chuyên đề Topo đại cương**: [[Pattern-GT-Topology]]
- **Chuyên đề Giải tích hàm**: [[Pattern-GT-Functional-Analysis]]
- **Chuyên đề Điểm bất động**: [[Pattern-GT-Fixed-Point]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#5️⃣ KHÔNG GIAN METRIC & COMPAC (Chuyên sâu - Khó)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
