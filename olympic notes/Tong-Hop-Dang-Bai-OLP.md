---
title: "Tổng Hợp Dạng Bài OLP - Phân Loại Theo Pattern"
date: 2026-11-24
tags:
  - OLP
  - dang-bai
  - tong-hop
  - cheatsheet
  - bai-tap
aliases:
  - Tong Hop Dang Bai OLP
  - OLP Exercise Patterns
related:
  - "[[00-MOC-OLP-Main]]"
  - "[[01-MOC-Giai-Tich]]"
  - "[[02-MOC-Dai-So]]"
  - "[[03-MOC-De-Thi-Ky-Yeu]]"
  - "[[04-MOC-Khoa-2026]]"
  - "[[olp-2026-lectures]]"
  - "[[olympic notes/tong hop bai giang/README]]"
---

# 📊 TỔNG HỢP DẠNG BÀI OLP - PHÂN LOẠI THEO PATTERN

> **Mục đích**: Nhận dạng ngay kiểu bài → chọn công cụ/định lý phù hợp → giải nhanh, đúng.
> **Nguồn**: Khóa 2026 (69 PDF gốc), Bài giảng cũ, Kỷ yếu 2009-2023, Sách tham khảo (Đoàn Chí, Nowak, UIUC, Berkeley...)

---

## 📈 GIẢI TÍCH - DANH SÁCH DẠNG BÀI

### 1️⃣ DÃY SỐ & GIỚI HẠN

| Dạng bài | Nhận dạng (Keywords) | Công cụ/Định lý chính | Nguồn bài tập điển hình |
|----------|---------------------|----------------------|------------------------|
| **Giới hạn cơ bản** | $\lim_{x\to a} \frac{f(x)}{g(x)}$, $\frac{0}{0}$, $\frac{\infty}{\infty}$ | Quy tắc L'Hospital, Taylor, limit cơ bản | GT Tuần 1-2, Đoàn Chí GT1 |
| **Cesàro-Stolz** | $\lim \frac{a_n}{b_n}$, $b_n$ đơn điệu, không chặn | Định lý Cesàro-Stolz (2 thể) | GT Đợt 2: `định lý Cesaro-Stolz (1).pdf`, `một số loại dãy quan trọng (1).pdf` |
| **Dãy đệ quy** | $x_{n+1}=f(x_n)$, tìm giới hạn, chứng minh hội tụ | Đơn điệu + chặn, điểm bất động, Newton-Raphson | GT Tuần 5-6: Bài 7 ($x^3-4x=0$), Bài 6 (Wirtinger) |
| **Dãy đặc biệt** | AGM, $\sqrt{a_n b_n}$, $\frac{a_n+b_n}{2}$, nested radicals | AGM inequality, monotone convergence | GT Đợt 2: `một số loại dãy quan trọng (1).pdf` |
| **Giới hạn tích phân** | $\lim \int f_n$, $\lim_{p\to\infty} \|f\|_p$, $\int_0^1 x^n f(x)$ | Dominated convergence, $L^p$ norm, Riemann-Lebesgue | GT Tuần 6: Bài 2 ($\max\vert f\vert$), Tuần 5: Bài 4 |
| **Dãy hàm / Chuỗi hàm** | $f_n(x)$, hội tụ điểm/đều, đổi limit-đạo hàm/tích phân | Weierstrass M-test, Cauchy criterion, Dini | GT Đợt 2: `lý thuyết chuỗi, dày hàm, chuổi hàm.pdf`, Trên lớp tuần 5 |

### 2️⃣ HÀM SỐ & LIÊN TỤC

| Dạng bài | Nhận dạng | Công cụ chính | Nguồn |
|----------|-----------|---------------|-------|
| **Điểm bất động** | $f(f(x))=x$, $f:[a,b]\to[a,b]$, $\vert f(x)-f(y)\vert>\vert x-y\vert$ | IVT, Banach fixed point, monotonicity | GT Tuần 1: Bài 1-5 |
| **Hàm đơn ánh/đơn điệu** | $f$ liên tục đơn ánh $\Rightarrow$ đơn điệu ngặt | IVT + đơn ánh $\Rightarrow$ strict mono | GT Tuần 1: Bài 2 |
| **Bất đẳng thức hàm** | $f(x)f(2x)\le 0$, $f(x^2)\le f(x)$, $f(x)\le f(\sin x)$ | Iteration, fixed point, constant function | GT Tuần 1: Bài 5 |
| **Phương trình hàm** | $f(x+y)=f(x)f(y)$, $f(y/x)=f(y)-f(x)$ | Cauchy exponential/log, continuity | GT Tuần 5: Bài 4, Tuần 6: Bài 4 |
| **Hàm lạ / đặc biệt** | $x^{2025}\sin(1/x)$, $\arctan x$ ODE, $C^\infty$ bounded | Taylor, product rule, analytic continuation | GT Tuần 3: Bài 1, 2, Tuần 6: Bài 1 |

### 3️⃣ ĐẠO HÀM & VI PHÂN

| Dạng bài | Nhận dạng | Công cụ chính | Nguồn |
|----------|-----------|---------------|-------|
| **MVT / Rolle / Lagrange / Cauchy** | $\exists c: f'(c)=\dots$, $f(a)=f(b)$ | MVT, Rolle, Cauchy, L'Hospital | GT Tuần 2-3, `Tai Lieu Giai Tich.pdf` |
| **L'Hospital nâng cao** | $\frac{0}{0}$ lồng nhau, $\infty-\infty$, $1^\infty$ | Taylor expansion, log transform | GT Tuần 2-3, `A collection of limits.pdf` |
| **Taylor + Peano/Lagrange remainder** | $f(x)=P_n(x)+R_n(x)$, ước lượng dư | Taylor formula, integral remainder | GT Tuần 3: Bài 3, `ly thuyet phan dao ham.pdf` |
| **Cực trị / Vẽ đồ thị / Bất đẳng thức** | max/min, convex/concave, $f''\ge 0$ | $f'=0$, $f''$ test, Jensen, tangent line | GT Tuần 3: Bài 5 (viewing angle), Tuần 2: Bài 5 |
| **Đạo hàm cao cấp / ODE đơn giản** | $f^{(n)}$, $(1+x^2)f^{(n)}+\dots=0$ | Induction, recurrence, Leibniz rule | GT Tuần 3: Bài 2 |
| **Bất đẳng thức tích phân / Landau** | $\int \vert ff'\vert \le \frac12 \int (f')^2$, $\int f \le \dots$ | Cauchy-Schwarz, Wirtinger, Poincaré | GT Tuần 5: Bài 6, `Tai Lieu Giai Tich.pdf` |

### 4️⃣ TÍCH PHÂN

| Dạng bài | Nhận dạng | Công cụ chính | Nguồn |
|----------|-----------|---------------|-------|
| **Riemann / Định nghĩa** | $\sum f(\xi_i)\Delta x_i$, chia đoạn $[0,1]$ thành $n$ | Riemann sums, Darboux, step functions | GT Tuần 4: Bài 1 |
| **Newton-Leibniz / FTC** | $\int_a^b f = F(b)-F(a)$, $F'=f$ | Primitive, FTC I & II | GT Tuần 4, `ly thuyet tich phan (1).pdf` |
| **Kỹ thuật: đổi biến, phân phần, hàm hữu tỉ** | $\int R(x)dx$, $\int \frac{P}{Q}$, $\int f(g)g'$ | Partial fractions, Euler subs, symmetry | GT Đợt 1 Tuần 3, `BDT tich phan 1-2.pdf` |
| **Tích phân rộng / Hội tụ** | $\int_0^\infty$, $\int_a^b$ singular, $\int \vert f\vert^p$ | Comparison, Dirichlet, Abel, $L^p$ | `BDT tich phan 1-2.pdf`, GT Tuần 6: Bài 2 |
| **Ứng dụng: diện tích, thể tích, đường cong** | Area between curves, disk/washer, arc length | Geometry setup, parametric | GT Tuần 5, BTVN tuần 3 |
| **Tích phân tham số / Leibniz rule** | $\frac{d}{dx}\int_a^b f(x,t)dt$, $\int_0^1 x^n f(x)dx$ | Differentiation under integral | GT Tuần 6: Bài 2, Tuần 5: Bài 4 |
| **Mean Value Theorem for Integrals** | $\exists c: \int_a^b f = f(c)(b-a)$ | MVT integrals, continuity | GT Tuần 4: Bài 2 |
| **Taylor với dư tích phân** | $\int_0^1 f = f(0) + \frac12 f'(0) + \frac16 f''(c)$ | Integration by parts, Taylor | GT Tuần 4: Bài 3 |

### 5️⃣ CHUỖI SỐ & CHUỖI HÀM

| Dạng bài | Nhận dạng | Công cụ chính | Nguồn |
|----------|-----------|---------------|-------|
| **Hội tụ / Phân kỳ chuỗi số** | $\sum a_n$, $\sum \frac{1}{n^p}$, $\sum (-1)^n a_n$ | Comparison, Ratio, Root, Dirichlet, Abel, Leibniz | `Ly Thuyet Chuoi.pdf`, `A collection of limits.pdf` |
| **Hội tụ tuyệt đối / điều kiện** | $\sum \vert a_n\vert$, $\sum a_n$ hội tụ nhưng $\sum\vert a_n\vert$ phân kỳ | Riemann rearrangement, Cauchy product | `Ly Thuyet Chuoi.pdf` |
| **Chuỗi lũy thừa / Taylor / Fourier** | $\sum a_n x^n$, $R = 1/\limsup \vert a_n\vert^{1/n}$ | Radius of convergence, term-by-term diff/int | `luy thua ma tran.pdf`, `Ly Thuyet Chuoi.pdf` |
| **Hội tụ điểm / đều chuỗi hàm** | $f_n(x) \to f(x)$, $\sup\vert f_n-f\vert\to 0$ | Weierstrass M-test, Dini, Cauchy uniform | `lý thuyết chuỗi, dày hàm, chuổi hàm.pdf` |
| **Ứng dụng tính limit/integral/derivative** | $\lim \sum$, $\int \sum$, $\frac{d}{dx}\sum$ | Uniform convergence $\Rightarrow$ interchange | `A collection of limits.pdf`, GT Tuần 6 |

### 6️⃣ KHÔNG GIAN METRIC & CẤP TÍNH

| Dạng bài | Nhận dạng | Công cụ chính | Nguồn |
|----------|-----------|---------------|-------|
| **Không gian metric cơ bản** | $(X,d)$, Cauchy, complete, compact | $\epsilon-N$, completion, Heine-Borel | `lý thuyết không gian mêtric (2).pdf`, Trên lớp tuần 6 |
| **Không gian Banach / Hilbert** | Normed space, inner product, orthogonal | Parallelogram law, projection, Riesz | `tai lieu dai so.pdf`, `BT khong gian vector.pdf` |
| **Cấp tính / Compac** | Open cover, sequential compact, totally bounded | Heine-Borel, Arzelà-Ascoli | `BT khong gian vector.pdf` |
| **Ứng dụng PTVP / Tối ưu** | $x'=Ax$, contraction mapping, fixed point | Picard-Lindelöf, Banach fixed point | `Ung Dung Caley - Hamilton.pdf` |

---

## 🔢 ĐẠI SỐ & TUYẾN TÍNH - DANH SÁCH DẠNG BÀI

### 1️⃣ MA TRẬN & HỆ PHƯƠNG TRÌNH TUYẾN TÍNH

| Dạng bài | Nhận dạng | Công cụ chính | Nguồn |
|----------|-----------|---------------|-------|
| **Tính ma trận cơ bản** | $A^{-1}$, $\det A$, $\operatorname{rank} A$, $AX=B$ | Gauss-Jordan, Sarrus, Laplace, Cramer | DS Tuần 1-2, `bai giang dai so - KTQD.pdf` |
| **Ma trận đặc biệt** | Diagonal, Symmetric, Skew-symmetric, Orthogonal, Circulant, Vandermonde, Hessenberg | Spectral theorem, eigenvalues explicit | DS Tuần 1: Bài tập Vandermonde/Cauchy/circulant |
| **Hệ PTLT tham số** | $AX=b$ có nghiệm/vo nghiệm/vo số nghiệm tùy tham số | Rank theorem, Kronecker-Capelli | DS Tuần 2p1: Bài 1 (cyclic $n=2025$) |
| **Ma trận khối / Schur complement** | $\det\begin{pmatrix}A&B\\C&D\end{pmatrix}$, block inverse | Block determinant, $\det(A)\det(D-CA^{-1}B)$ | DS Tuần 2p2, Trên lớp tuần 2p2 |
| **Ứng dụng thực tế** | Markov chain, 7 chú lùn, network flow | Stochastic matrix, eigenvector $\lambda=1$ | DS Tuần 2p1: Bài 2, 3 |

### 2️⃣ KHÔNG GIAN VECTOR & PHÉP TUYẾN TÍNH

| Dạng bài | Nhận dạng | Công cụ chính | Nguồn |
|----------|-----------|---------------|-------|
| **Cơ sở / Chiều / Tổng trực tiếp** | Basis, dim, $V=U\oplus W$, $U\cap W=\{0\}$ | Steinitz exchange, Grassmann | DS Tuần 3, `tai lieu dai so.pdf` |
| **Kernel / Image / Rank-Nullity** | $\ker T$, $\operatorname{im} T$, $\dim\ker+\dim\operatorname{im}=n$ | Matrix representation, row/col space | DS Tuần 3, Trên lớp tuần 3p1 |
| **Ma trận biểu diễn / Đổi cơ sở** | $[T]_{\mathcal{B}}^{\mathcal{C}}$, $P_{\mathcal{B}\to\mathcal{C}}$ | Change of basis, similarity | DS Tuần 4, Trên lớp tuần 3p2 |
| **Giá trị riêng / Vector riêng / Chéo hóa** | $Av=\lambda v$, $P^{-1}AP=D$, $\chi_A(\lambda)$ | Characteristic polynomial, algebraic/geo multiplicity | DS Tuần 4, Trên lớp tuần 3p2, `BT khong gian vector.pdf` |
| **Cayley-Hamilton / Hàm ma trận** | $p(A)=0$, $A^n$, $e^A$, $f(A)$ | Minimal polynomial, Jordan, interpolation | DS Tuần 4-5, `Ung Dung Caley - Hamilton.pdf`, `luy thua ma tran.pdf` |
| **Dạng Jordan** | Jordan blocks, nilpotent, generalized eigenvectors | $A=PJP^{-1}$, $(A-\lambda I)^k v=0$ | `BT khong gian vector.pdf`, DS Đợt 2 Tuần 5 |

### 3️⃣ ĐA THỨC

| Dạng bài | Nhận dạng | Công cụ chính | Nguồn |
|----------|-----------|---------------|-------|
| **Chia dư / Nghiệm / Vieta** | $P(x)=(x-a)Q(x)+r$, $\sum x_i$, $\sum x_ix_j$ | Remainder theorem, Vieta, symmetric sums | DS Tuần 4, Đợt 2 Tuần 4, 6 |
| **Đa thức trên $\mathbb{C}$ / $\mathbb{R}$** | Phân tích, nghiệm phức liên hợp, $\vert z\vert=1$ | Fundamental theorem, conjugate pairs | DS Tuần 6, Đợt 2 Tuần 6 |
| **Đa thức Chebyshev / Đặc biệt** | $T_n(\cos\theta)=\cos n\theta$, $U_n$, interpolation | Recurrence, orthogonality, min-max property | DS Đợt 2 Tuần 6, `BaiGiang_2026-DS-38-41 (1).pdf` |
| **Bất đẳng thức đa thức** | $\vert P(x)\vert\le 1$ trên $[-1,1]$, $P(1)=1 \Rightarrow P'(1)\le n^2$ | Chebyshev, Markov/Bernstein inequalities | `bai giang dai so - KTQD.pdf`, `BaiTap_2026-DS.pdf` |
| **Đa thức đặc trưng / Minimal** | $\chi_A(\lambda)$, $\mu_A(\lambda)$, $\mu_A\mid\chi_A$ | Cayley-Hamilton, rational canonical form | DS Tuần 4-5, `BT khong gian vector.pdf` |

### 4️⃣ TỔ HỢP & XÁC SUẤT

| Dạng bài | Nhận dạng | Công cụ chính | Nguồn |
|----------|-----------|---------------|-------|
| **Hoán vị / Tổ hợp / Nhị thức** | $C_n^k$, $\sum (-1)^k C_n^k$, $\sum k C_n^k$ | Binomial theorem, combinatorial identities | DS Tuần 3, Đợt 2 Tuần 3 |
| **Tạo hàm / Generating functions** | $\sum a_n x^n$, $\frac{1}{1-x}$, convolution | Formal power series, coefficient extraction | `BaiGiang_2026-DS-1-12 (1).pdf`, `BaiTap_2026-DS.pdf` |
| **Xác suất kỳ vọng / Phương sai** | $E[X]$, $Var(X)$, linearity, indicator variables | $E[\sum X_i]=\sum E[X_i]$, $Var(\sum)=\sum Var$ | `bai giang dai so - KTQD.pdf` |

### 5️⃣ NÂNG CAO: TÍCH VÔ HƯỞNG, EUCLID, SVD

| Dạng bài | Nhận dạng | Công cụ chính | Nguồn |
|----------|-----------|---------------|-------|
| **Tích vô hướng / Euclid** | $\langle u,v\rangle$, $\|u\|$, Cauchy-Schwarz, Gram-Schmidt | Orthogonal projection, orthonormal basis | DS Đợt 2 Tuần 3 |
| **Ma trận trực giao / QR / SVD** | $A^T A=I$, $A=QR$, $A=U\Sigma V^T$ | Gram-Schmidt, spectral theorem, singular values | DS Đợt 2 Tuần 4 |
| **Bất đẳng thức ma trận / Giá trị riêng** | $\lambda_{\max}$, $\lambda_{\min}$, $\|A\|_2$, Weyl, Courant-Fischer | Min-max theorem, interlacing | DS Đợt 2 Tuần 6 |
| **Hàm ma trận / $\exp(At)$ / PTVP** | $e^{At}$, $x'=Ax$, Jordan $\Rightarrow$ explicit | Matrix exponential, Putzer, Laplace | DS Đợt 2 Tuần 5, `Ung Dung Caley - Hamilton.pdf` |

---

## 🎯 KỴ YẾU OLP 2009-2023 - PATTERN THƯỜNG XUẤT HIỆN

### Đại Số (Theo tần suất)

| Pattern | Tần suất | Ví dụ năm | Drill tại |
|---------|----------|-----------|-----------|
| **$A^n$ / Jordan / Cayley-Hamilton** | Rất cao (gần như mỗi năm) | 2023, 2022, 2019, 2018, 2017... | `luy thua ma tran.pdf`, `BT khong gian vector.pdf` |
| **Rank inequalities** | Cao | 2023, 2022, 2019, 2016 | `rank cua ma tran.pdf` |
| **Nilpotent / Idempotent / Involutory** | Trung bình | 2022, 2019, 2015 | `BT khong gian vector.pdf` |
| **Giá trị riêng / Chéo hóa / Min poly** | Cao | 2023, 2021, 2019, 2018 | `BT khong gian vector.pdf`, DS Tuần 4-5 |
| **Đa thức: nghiệm, Vieta, bất đẳng thức** | Trung bình | 2023, 2020, 2018, 2014 | DS Đợt 2 Tuần 4, 6, `bai giang dai so - KTQD.pdf` |
| **Tổ hợp / Generating functions** | Thấp-trung bình | 2022, 2017, 2013 | `BaiGiang_2026-DS-1-12 (1).pdf`, `BaiTap_2026-DS.pdf` |
| **Tích vô hướng / QR / SVD** | Thấp (vòng 2, 3) | 2023, 2019 | DS Đợt 2 Tuần 3-4 |

### Giải Tích (Theo tần suất)

| Pattern | Tần suất | Ví dụ năm | Drill tại |
|---------|----------|-----------|-----------|
| **Bất đẳng thức vi phân / Landau** | Rất cao | 2023, 2022, 2019, 2018, 2017 | `bai giang ve ham so.pdf`, `Tai Lieu Giai Tich.pdf` |
| **Limit dưới dấu tích phân / MVT tích phân** | Cao | 2023, 2021, 2019, 2016 | `Tai Lieu Giai Tich.pdf`, GT Tuần 4-5 |
| **Phương trình hàm** | Trung bình | 2022, 2020, 2018, 2015 | GT Tuần 1, 5, 6; `Giai Tich - Van Phu Quoc - Tap 2.pdf` |
| **Dãy đệ quy / Newton / Cực trị** | Cao | 2023, 2021, 2019, 2017 | GT Tuần 5-6, `một số loại dãy quan trọng (1).pdf` |
| **Chuỗi số / Chuỗi hàm / Hội tụ đều** | Trung bình | 2022, 2019, 2018, 2014 | `Ly Thuyet Chuoi.pdf`, `lý thuyết chuỗi, dày hàm, chuổi hàm.pdf` |
| **Không gian metric / Compac / Cauchy** | Thấp (vòng 2, 3) | 2023, 2019 | `lý thuyết không gian mêtric (2).pdf`, `BT khong gian vector.pdf` |
| **Cesàro-Stolz / AGM / Special sequences** | Thấp-trung bình | 2022, 2018 | `định lý Cesaro-Stolz (1).pdf`, `một số loại dãy quan trọng (1).pdf` |

---

## 📋 TEMPLATE PHÂN LOẠI BÀI TẬP CÁ NHÂN

Tạo note cho từng chuyên đề, dùng cấu trúc sau:

```markdown
---
title: "[Dạng bài] - Tên dạng"
tags: [OLP/bai-tap, OLP/[mon], OLP/[chuyen-de], OLP/dang-bai/[ten-dang]]
related: [[Tong-Hop-Dang-Bai-OLP]]
---

# 🎯 [Tên Dạng Bài]

## 1. Nhận Dạng (Keywords)
- Từ khóa nhận diện: ...
- Điều kiện bài toán: ...

## 2. Công Cụ / Định Lý Cốt Lõi
| Định lý | Điều kiện | Kết luận |
|---------|-----------|----------|
| ... | ... | ... |

## 3. Quy Trình Giải (Algorithm)
1. Bước 1: ...
2. Bước 2: ...
3. Bước 3: ...

## 4. Bài Tập Điển Hình (Có Lời Giải)
| STT | Nguồn | Bài | Link PDF | Trang | Ghi chú |
|-----|-------|-----|----------|-------|---------|
| 1 | GT 2026 Tuần 2 | Bài 1 | [[Giải tích tuần 2.pdf#page=3|Giải tích tuần 2.pdf]] | 3 | L'Hospital + Taylor |
| 2 | Kỷ yếu 2022 | Đại số Bảng A Câu 2 | [[OTSV2022_Ky_yeu.pdf#page=15|OTSV2022_Ky_yeu.pdf]] | 15 | $A^n$ Jordan |

## 5. Cạm Bẫy Thường Gặp
- ❌ Sai lầm 1: ...
- ❌ Sai lầm 2: ...

## 6. Mẹo / Shortcut
- 💡 Mẹo 1: ...
- 💡 Mẹo 2: ...

## 7. Ôn Tập Nhanh (Cheatsheet 1 dòng)
> **Công thức phải nhớ**: ...
```

---

## 🔗 LIÊN KẾT NHANH THEO CHUYÊN ĐỀ

### Giải Tích
- **Dãy số & Giới hạn**: [[01-MOC-Giai-Tich#1️⃣ DÃY SỐ & HÀM SỐ (Cơ bản - Bắt buộc)]] | [[olp-2026-lectures#📐 Giải Tích - Tuần 1: Tính Liên Tục]] | [[A collection of limits]]
- **Đạo hàm & Vi phân**: [[01-MOC-Giai-Tich#2️⃣ ĐẠO HÀM & VI PHÂN (Nâng cao - Quan trọng)]] | [[olp-2026-lectures#📐 Giải Tích - Tuần 2: Đạo Hàm]] | [[bai giang ve ham so]]
- **Tích phân**: [[01-MOC-Giai-Tich#3️⃣ TÍCH PHÂN (Nâng cao - Quan trọng)]] | [[olp-2026-lectures#📐 Giải Tích - Tuần 4: Tích Phân]] | [[Tai Lieu Giai Tich]]
- **Chuỗi & Không gian Metric**: [[01-MOC-Giai-Tich#4️⃣ CHUỖI SỐ & CHUỖI HÀM (Chuyên sâu - Tách biệt)]] | [[01-MOC-Giai-Tich#5️⃣ KHÔNG GIAN METRIC & COMPAC (Chuyên sâu - Khó)]] | [[olp-2026-lectures#📐 Giải Tích - Đợt 2: Chuỗi & Cesàro-Stolz]]

### Đại Số
- **Ma trận & Hệ PT**: [[02-MOC-Dai-So#1️⃣ HỆ PHƯƠNG TRÌNH TUYẾN TÍNH & MA TRẬN (Cơ bản - Bắt buộc)]] | [[olp-2026-lectures#📐 Đại Số - Tuần 1: Ma Trận & Định Thức]]
- **Không gian Vector & GT/VT riêng**: [[02-MOC-Dai-So#2️⃣ KHÔNG GIAN VECTOR & BIẾN ĐỔI TUYẾN TÍNH (Nâng cao - Cốt lõi)]] | [[olp-2026-lectures#Đại Số (Tuần 1-7)]]
- **Đa thức & Tổ hợp**: [[02-MOC-Dai-So#3️⃣ ĐA THỨC & TỔ HỢP (Chuyên sâu - Thường xuất hiện)]] | [[olp-2026-lectures#📐 Đại Số - Đa Thức & Tổ Hợp]]
- **Nâng cao (Jordan, SVD, Matrix functions)**: [[02-MOC-Dai-So#4️⃣ NÂNG CAO & CHUYÊN SÂU (Vòng 2, 3 - Khó)]] | [[BT khong gian vector]] | [[Ung Dung Caley - Hamilton]]

### Kỷ Yếu & Sách Tham Khảo
- **Index Kỷ Yếu**: [[ky-yeu-olp]] (cheatsheet pattern trong này)
- **Sách bài tập**: [[sach-de-thi]]
- **Bài giảng cũ tổng hợp**: [[olympic notes/tong hop bai giang/README]]

---

## 📅 LỘ TRÌNH DRILL THEO DẠNG BÀI (GỢI Ý)

### Tuần 1-2: Nền tảng (Drill cơ bản)
```
Giải tích: Limit cơ bản, L'Hospital, Taylor, MVT, FTC, Riemann sums
  → Drill: GT Tuần 1-4 BTVN + `bai giang ve ham so.pdf` + `Tai Lieu Giai Tich.pdf`

Đại số: Determinant, Gauss, Basis/dim, Linear maps, Eigen cơ bản
  → Drill: DS Tuần 1-3 BTVN + `bai giang dai so - KTQD.pdf` + `luy thua ma tran.pdf` (7 phương pháp A^n)
```

### Tuần 3-4: Nâng cao (Drill pattern OLP)
```
Đại số: Jordan, Cayley-Hamilton, Min poly, Matrix functions, Rank inequalities
  → Drill: DS Tuần 4-6 + Trên lớp tuần 3p2, 4, 5, 6 + `BT khong gian vector.pdf` + `Ung Dung Caley - Hamilton.pdf` + `rank cua ma tran.pdf`

Giải tích: Chuỗi số, Dãy hàm, Hội tụ đều, Metric cơ bản, Cesàro-Stolz
  → Drill: `lý thuyết chuỗi, dày hàm, chuổi hàm.pdf` + `lý thuyết không gian mêtric (2).pdf` + `định lý Cesaro-Stolz (1).pdf` + `Ly Thuyet Chuoi.pdf`
```

### Tuần 5: Đa thức & Tổ hợp + Ôn tổng hợp
```
Đa thức: Vieta, Newton sums, Chebyshev, Interpolation, Factorization
Tổ hợp: Binomial identities, Generating functions
  → Drill: DS Đợt 2 Tuần 3, 4, 6 + `BaiGiang_2026-DS-1-12 (1).pdf` + `BaiGiang_2026-DS-13-20 (1).pdf` + `BaiTap_2026-DS.pdf`
```

### Tuần 6-8: Làm đề thực tế (Kỷ yếu)
```
Phase 1: Đề chính thức 2023, 2022, 2019, 2018 (180 phút/đề)
Phase 2: Phân loại sai lầm theo pattern bảng trên → Drill weak spots
Phase 3: Đề chính thức còn lại + Đề xuất hard từ các trường top
  → Tài liệu: [[ky-yeu-olp]] + [[sach-de-thi]]
```

---

## 🏷️ TAG HỆ THỐNG CHO DẠNG BÀI

### Giải Tích
`#OLP/dang-bai/gt/limit-co-ban` `#OLP/dang-bai/gt/cesaro-stolz` `#OLP/dang-bai/gt/day-de-quy`
`#OLP/dang-bai/gt/diem-bat-dong` `#OLP/dang-bai/gt/pt-ham` `#OLP/dang-bai/gt/mvt-roland`
`#OLP/dang-bai/gt/taylor` `#OLP/dang-bai/gt/cuc-tri-bdt` `#OLP/dang-bai/gt/tich-phan-riemann`
`#OLP/dang-bai/gt/tich-phan-rong` `#OLP/dang-bai/gt/chuoi-so` `#OLP/dang-bai/gt/chuoi-ham`
`#OLP/dang-bai/gt/metric-space` `#OLP/dang-bai/gt/agm-special`

### Đại Số
`#OLP/dang-bai/ds/ma-tran-co-ban` `#OLP/dang-bai/ds/ma-tran-dac-biet` `#OLP/dang-bai/ds/he-ptlt-tham-so`
`#OLP/dang-bai/ds/ma-tran-khoi` `#OLP/dang-bai/ds/khoang-gian-vector` `#OLP/dang-bai/ds/kernel-image`
`#OLP/dang-bai/ds/gia-tri-rieng` `#OLP/dang-bai/ds/cheo-hoa` `#OLP/dang-bai/ds/cayley-hamilton`
`#OLP/dang-bai/ds/dang-jordan` `#OLP/dang-bai/ds/ham-ma-tran` `#OLP/dang-bai/ds/da-thuc-nghiem`
`#OLP/dang-bai/ds/da-thuc-bdt` `#OLP/dang-bai/ds/chebyshev` `#OLP/dang-bai/ds/to-hop-gf`
`#OLP/dang-bai/ds/tich-vo-huong` `#OLP/dang-bai/ds/qr-svd` `#OLP/dang-bai/ds/bdt-ma-tran`

---

*Created: 2026-11-24 | Tổng hợp từ: 87 PDF khóa 2026 + Bài giảng cũ + 12 Kỷ yếu + 20+ Sách tham khảo | Cập nhật liên tục khi làm bài*