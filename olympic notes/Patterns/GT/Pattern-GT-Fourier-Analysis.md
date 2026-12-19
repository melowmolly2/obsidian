---
title: "[Pattern] Phân tích Fourier - Biến đổi Fourier, Tích chập & Định lý Plancherel"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/fourier
aliases:
  - "[Pattern] Phân tích Fourier"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Fourier-Analysis]]"
  - "[[Pattern-GT-Fourier-Series]]"
priority: advanced
study_status: todo
---

# 📐 PHÂN TÍCH FOURIER (FOURIER ANALYSIS) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững biến đổi Fourier trên không gian $\mathbb{R}^d$, không gian Schwartz $\mathcal{S}(\mathbb{R}^d)$, tích chập (Convolution), đẳng thức Plancherel / Parseval trong $L^2$, giải phương trình vi phân và phương trình đạo hàm riêng (PDE) bằng biến đổi Fourier. Pattern **trọng tâm nâng cao** trong các kỳ thi OLP (GT 2026 Tuần 5-6, Kỷ yếu 2023, 2022, 2019).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Biến đổi Fourier (Fourier Transform), biến đổi ngược (Inverse Fourier Transform), tích chập (Convolution), đẳng cự Plancherel (Plancherel Isometry), đẳng thức Parseval, không gian hàm giảm nhanh Schwartz ($\mathcal{S}$), đạo hàm và biến đổi Fourier, phương trình truyền nhiệt (Heat equation), phương trình sóng (Wave equation), nguyên lý bất định Heisenberg.
- **Không gian hàm áp dụng**: $L^1(\mathbb{R}^d)$, $L^2(\mathbb{R}^d)$, không gian Schwartz $\mathcal{S}(\mathbb{R}^d)$.
- **Dạng toán OLP thường gặp**:
  - Tính biến đổi Fourier của các hàm cơ bản (hàm Gauss $e^{-a x^2}$, hàm Poisson $e^{-a|x|}$, hàm đặc trưng khoảng $\mathbf{1}_{[-a, a]}$)
  - Áp dụng đẳng thức Plancherel để tính các tích phân suy rộng phức tạp: $\int_{-\infty}^\infty |f(x)|^2 dx = \int_{-\infty}^\infty |\hat{f}(\xi)|^2 d\xi$
  - Tính tích phân tích chập $(f * g)(x)$ và áp dụng định lý nhân chập $\widehat{f * g} = \hat{f} \cdot \hat{g}$
  - Khảo sát sự hội tụ và liên tục của ảnh Fourier (Bổ đề Riemann-Lebesgue: $\lim_{|\xi| \to \infty} \hat{f}(\xi) = 0$)
  - Giải phương trình đạo hàm riêng toàn không gian: $\partial_t u = \Delta u$, $\partial_{tt} u = \Delta u$

---


> [!info] Minh họa trực quan
> ![[viz_olp_heisenberg_gauss.png]]
> *Nguyên lý bất định Heisenberg qua cặp hàm Gauss: hẹp trong miền không gian $\Leftrightarrow$ rộng trong miền tần số*

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Biến đổi Fourier trong $L^1(\mathbb{R}^d)$
> **Định nghĩa**: Cho $f \in L^1(\mathbb{R}^d)$. Biến đổi Fourier của $f$, ký hiệu là $\hat{f}$ hoặc $\mathcal{F}(f)$, được xác định bởi:
> $$ \hat{f}(\xi) = \int_{\mathbb{R}^d} f(x) e^{-2\pi i x \cdot \xi} dx \quad (\xi \in \mathbb{R}^d) $$
> *(Ghi chú quy ước tần số: Trong một số giáo trình, biến đổi Fourier dùng nhân $e^{-i x \cdot \xi}$, khi đó chuẩn hóa bằng $\frac{1}{(2\pi)^{d/2}}$. Quy ước $e^{-2\pi i x \cdot \xi}$ giúp hằng số chuẩn hóa ở biến đổi thuận và nghịch đều bằng 1).*

**Định lý Biến đổi Ngược (Fourier Inversion Theorem)**:
Nếu $f \in L^1(\mathbb{R}^d)$ và đồng thời $\hat{f} \in L^1(\mathbb{R}^d)$, thì $f(x)$ liên tục gần khắp nơi và được khôi phục bởi:
$$ f(x) = \int_{\mathbb{R}^d} \hat{f}(\xi) e^{2\pi i x \cdot \xi} d\xi $$

> [!theorem] **Bổ đề Riemann-Lebesgue**
> Nếu $f \in L^1(\mathbb{R}^d)$ thì hàm $\hat{f}$ liên tục đều trên $\mathbb{R}^d$ và triệt tiêu ở vô cực:
> $$ \lim_{|\xi| \to \infty} |\hat{f}(\xi)| = 0 $$
> Do đó $\mathcal{F}: L^1(\mathbb{R}^d) \to C_0(\mathbb{R}^d)$ là một toán tử tuyến tính bị chặn với $\|\hat{f}\|_\infty \le \|f\|_1$.

### 2.2. Tính chất Đại số và Giải tích của Biến đổi Fourier

| Phép toán trên $f(x)$ | Tác động tương ứng lên $\hat{f}(\xi)$ | Công thức toán học |
|----------------------|---------------------------------------|-------------------|
| **Tịnh tiến (Translation)** | Nhân pha (Phase modulation) | $\mathcal{F}[f(x - x_0)](\xi) = e^{-2\pi i x_0 \cdot \xi} \hat{f}(\xi)$ |
| **Điều biến (Modulation)** | Dịch chuyển tần số | $\mathcal{F}[e^{2\pi i \xi_0 \cdot x} f(x)](\xi) = \hat{f}(\xi - \xi_0)$ |
| **Co giãn tỷ lệ (Dilation)** | Co giãn nghịch đảo biên độ | $\mathcal{F}[f(ax)](\xi) = \frac{1}{\vert a\vert^d} \hat{f}\left( \frac{\xi}{a} \right)$ ($a \neq 0$) |
| **Đạo hàm (Differentiation)** | Nhân đa thức đại số | $\mathcal{F}[\partial_{x_j} f](\xi) = 2\pi i \xi_j \hat{f}(\xi)$ |
| **Nhân với biến số ($x_j$)** | Đạo hàm theo tần số | $\mathcal{F}[x_j f(x)](\xi) = -\frac{1}{2\pi i} \partial_{\xi_j} \hat{f}(\xi)$ |
| **Liên hợp phức (Conjugation)** | Đảo dấu biến và liên hợp | $\mathcal{F}[\overline{f(x)}](\xi) = \overline{\hat{f}(-\xi)}$ |

### 2.3. Tích chập (Convolution) và Định lý Nhân chập
> **Định nghĩa**: Tích chập của hai hàm $f, g$ đo được trên $\mathbb{R}^d$ được định nghĩa là:
> $$ (f * g)(x) = \int_{\mathbb{R}^d} f(y) g(x - y) dy = \int_{\mathbb{R}^d} f(x - y) g(y) dy $$

**Bất đẳng thức Young về tích chập**:
Nếu $f \in L^p(\mathbb{R}^d), g \in L^q(\mathbb{R}^d)$ với $1 \le p, q, r \le \infty$ thỏa mãn $\frac{1}{p} + \frac{1}{q} = 1 + \frac{1}{r}$, thì:
$$ \|f * g\|_r \le \|f\|_p \|g\|_q $$
- Đặc biệt ($r = 1, p = 1, q = 1$): $f, g \in L^1 \implies f * g \in L^1$ và $\|f * g\|_1 \le \|f\|_1 \|g\|_1$.
- Đặc biệt ($r = \infty, \frac{1}{p} + \frac{1}{q} = 1$): $f \in L^p, g \in L^q \implies f * g \in C_0(\mathbb{R}^d)$.

> [!theorem] **Định lý Tích chập (Convolution Theorem)**
> Với mọi $f, g \in L^1(\mathbb{R}^d)$:
> $$ \mathcal{F}(f * g)(\xi) = \hat{f}(\xi) \cdot \hat{g}(\xi) $$
> Biến đổi Fourier biến phép tích chập phức tạp thành phép nhân đại số thông thường!

### 2.4. Đẳng cự Plancherel và Biến đổi Fourier trong $L^2(\mathbb{R}^d)$
Vì $L^1 \cap L^2$ trù mật trong $L^2$, toán tử biến đổi Fourier được mở rộng duy nhất thành một đẳng cấu đẳng cự trên $L^2$:

> [!theorem] **Định lý Plancherel (Plancherel's Theorem)**
> Toán tử Fourier $\mathcal{F}: L^2(\mathbb{R}^d) \to L^2(\mathbb{R}^d)$ là một toán tử unita. Với mọi $f, g \in L^2(\mathbb{R}^d)$:
> $$ \int_{\mathbb{R}^d} f(x) \overline{g(x)} dx = \int_{\mathbb{R}^d} \hat{f}(\xi) \overline{\hat{g}(\xi)} d\xi \quad (\text{Đẳng thức Parseval}) $$
> $$ \|f\|_{L^2} = \|\hat{f}\|_{L^2} \iff \int_{\mathbb{R}^d} |f(x)|^2 dx = \int_{\mathbb{R}^d} |\hat{f}(\xi)|^2 d\xi \quad (\text{Đẳng cự Plancherel}) $$

### 2.5. Bảng Biến đổi Fourier của các Hàm Chuẩn (Cần Thuộc Lòng)

| Hàm gốc $f(x)$ ($x \in \mathbb{R}$) | Ảnh Fourier $\hat{f}(\xi)$ | Ghi chú & Ứng dụng |
|-------------------------------------|----------------------------|---------------------|
| $e^{-\pi x^2}$ (Hàm Gauss chuẩn) | $e^{-\pi \xi^2}$ | Hàm riêng của toán tử Fourier với giá trị riêng 1 |
| $e^{-a x^2}$ ($a > 0$) | $\sqrt{\frac{\pi}{a}} e^{-\frac{\pi^2 \xi^2}{a}}$ | Hạt nhân truyền nhiệt Gauss-Weierstrass |
| $e^{-a\vert x\vert}$ ($a > 0$) | $\frac{2a}{a^2 + 4\pi^2 \xi^2}$ | Phân phối Cauchy / Hạt nhân Poisson |
| $\frac{1}{x^2 + a^2}$ ($a > 0$) | $\frac{\pi}{a} e^{-2\pi a \vert\xi\vert}$ | Cặp biến đổi đối ngẫu của hàm Poisson |
| $\mathbf{1}_{[-a, a]}(x)$ (Hàm chữ nhật) | $\frac{\sin(2\pi a \xi)}{\pi \xi} = 2a \, \text{sinc}(2\pi a \xi)$ | Tích phân Dirichlet kinh điển |
| $\frac{\sin(ax)}{\pi x}$ | $\mathbf{1}_{[-a/(2\pi), a/(2\pi)]}(\xi)$ | Bộ lọc thông thấp lý tưởng |

---

## 3. THUẬT TOÁN ỨNG DỤNG BIẾN ĐỔI FOURIER ĐỂ GIẢI PDE

| Bước | Hành động | Chi tiết kỹ thuật |
|------|-----------|-------------------|
| 1 | **Lấy biến đổi Fourier theo biến không gian $x$** | Đặt $\hat{u}(\xi, t) = \mathcal{F}_x[u(x, t)]$. Đạo hàm không gian chuyển thành phép nhân: $\Delta_x u \mapsto -4\pi^2 \vert\xi\vert^2 \hat{u}$. |
| 2 | **Giải phương trình vi phân thường (ODE) theo biến thời gian $t$** | PDE biến thành ODE tuyến tính cấp 1 hoặc cấp 2 theo $t$. Nghiệm tổng quát: $\hat{u}(\xi, t) = \hat{u}(\xi, 0) e^{-4\pi^2 \vert\xi\vert^2 t}$. |
| 3 | **Nhận dạng nghiệm dưới dạng tích của hai ảnh Fourier** | Viết $\hat{u}(\xi, t) = \hat{f}(\xi) \cdot \hat{K}_t(\xi)$, trong đó $K_t(x)$ là nghiệm cơ bản (fundamental solution). |
| 4 | **Áp dụng Định lý Tích chập để lấy biến đổi ngược** | $u(x, t) = (f * K_t)(x) = \int_{\mathbb{R}^d} f(y) K_t(x - y) dy$. |

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính tích phân suy rộng bằng Định lý Plancherel
> **Đề bài**: Tính giá trị của tích phân suy rộng:
> $$ I = \int_{-\infty}^\infty \frac{\sin^2 x}{x^2} dx $$
> 
> **Lời giải**:
> 1. Nhận dạng hàm: Xét hàm xung chữ nhật $f(x) = \mathbf{1}_{[-1, 1]}(x)$.
>    Biến đổi Fourier của $f$ (theo định nghĩa $\hat{f}(\xi) = \int_{-1}^1 e^{-2\pi i x \xi} dx$):
>    $$ \hat{f}(\xi) = \left[ \frac{e^{-2\pi i x \xi}}{-2\pi i \xi} \right]_{-1}^1 = \frac{e^{2\pi i \xi} - e^{-2\pi i \xi}}{2\pi i \xi} = \frac{\sin(2\pi \xi)}{\pi \xi} $$
> 2. Áp dụng đẳng cự Plancherel:
>    $$ \int_{-\infty}^\infty |\hat{f}(\xi)|^2 d\xi = \int_{-\infty}^\infty |f(x)|^2 dx = \int_{-1}^1 1^2 dx = 2 $$
> 3. Khai triển vế trái:
>    $$ \int_{-\infty}^\infty \left( \frac{\sin(2\pi \xi)}{\pi \xi} \right)^2 d\xi = 2 $$
>    Đổi biến số $u = 2\pi \xi \implies d\xi = \frac{du}{2\pi}$:
>    $$ \int_{-\infty}^\infty \frac{\sin^2 u}{\pi^2 (u / 2\pi)^2} \frac{du}{2\pi} = \frac{4\pi^2}{2\pi^3} \int_{-\infty}^\infty \frac{\sin^2 u}{u^2} du = \frac{2}{\pi} \int_{-\infty}^\infty \frac{\sin^2 u}{u^2} du $$
> 4. Do đó:
>    $$ \frac{2}{\pi} I = 2 \implies I = \pi $$

### Ví dụ 2: Giải Phương trình Truyền nhiệt toàn không gian
> **Đề bài**: Tìm nghiệm của bài toán Cauchy cho phương trình truyền nhiệt trên $\mathbb{R}$:
> $$ \begin{cases} \partial_t u(x, t) = \partial_{xx} u(x, t) & (x \in \mathbb{R}, t > 0) \\ u(x, 0) = f(x) & (x \in \mathbb{R}) \end{cases} $$
> với $f \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})$.
> 
> **Lời giải**:
> 1. Lấy biến đổi Fourier hai vế theo biến không gian $x$:
>    $$ \mathcal{F}_x[\partial_t u] = \partial_t \hat{u}(\xi, t) $$
>    $$ \mathcal{F}_x[\partial_{xx} u] = (2\pi i \xi)^2 \hat{u}(\xi, t) = -4\pi^2 \xi^2 \hat{u}(\xi, t) $$
> 2. Thu được phương trình vi phân thường cấp 1 đối với $\hat{u}$ theo $t$:
>    $$ \frac{d}{dt} \hat{u}(\xi, t) = -4\pi^2 \xi^2 \hat{u}(\xi, t) $$
>    Nghiệm có dạng:
>    $$ \hat{u}(\xi, t) = \hat{u}(\xi, 0) e^{-4\pi^2 \xi^2 t} = \hat{f}(\xi) e^{-4\pi^2 \xi^2 t} $$
> 3. Tìm hàm gốc của thừa số Gauss:
>    Ta biết $\mathcal{F}[e^{-a x^2}](\xi) = \sqrt{\frac{\pi}{a}} e^{-\frac{\pi^2 \xi^2}{a}}$.
>    Để số mũ là $-4\pi^2 \xi^2 t$, chọn $\frac{\pi^2}{a} = 4\pi^2 t \implies a = \frac{1}{4t}$.
>    Khi đó:
>    $$ \mathcal{F}\left[ \frac{1}{\sqrt{4\pi t}} e^{-\frac{x^2}{4t}} \right](\xi) = e^{-4\pi^2 \xi^2 t} $$
>    Hàm $K_t(x) = \frac{1}{\sqrt{4\pi t}} e^{-\frac{x^2}{4t}}$ được gọi là hạt nhân nhiệt (Heat kernel).
> 4. Áp dụng định lý nhân chập:
>    $$ \hat{u}(\xi, t) = \hat{f}(\xi) \cdot \hat{K}_t(\xi) \implies u(x, t) = (f * K_t)(x) $$
>    Biểu diễn nghiệm tường minh:
>    $$ u(x, t) = \frac{1}{\sqrt{4\pi t}} \int_{-\infty}^\infty f(y) e^{-\frac{(x - y)^2}{4t}} dy $$

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Phân tích Fourier**
> - ❌ **Lẫn lộn các quy ước định nghĩa**: Quy ước chuẩn hóa $e^{-2\pi i x \xi}$ khác với quy ước $e^{-i x \xi}$ (cần chia thừa số $\sqrt{2\pi}$ hoặc $2\pi$). Lẫn lộn dẫn đến sai hằng số hệ số tích phân!
> - ❌ **Áp dụng trực tiếp Plancherel cho hàm không thuộc $L^2$**: Hàm hằng $f(x) \equiv 1$ hoặc $\sin x$ không thuộc $L^2(\mathbb{R})$, không thể áp dụng Plancherel trực tiếp mà phải thông qua lý thuyết phân bố (distributions).
> - ❌ **Quên giả thiết đạo hàm khi tính Fourier của đạo hàm**: Công thức $\widehat{f'} = 2\pi i \xi \hat{f}$ chỉ đúng khi $f(x) \to 0$ khi $|x| \to \infty$. Nếu có số hạng biên thì phát sinh đóng góp delta!
> - ❌ **Nhầm lẫn biến đổi Fourier của hàm chẵn/lẻ**: Nếu $f$ là hàm thực và chẵn thì $\hat{f}$ là hàm thực và chẵn. Nếu $f$ thực và lẻ thì $\hat{f}$ là hàm thuần ảo và lẻ.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Tính tích phân $J = \int_{-\infty}^\infty \frac{dx}{(x^2+1)(x^2+4)}$ bằng biến đổi Fourier và đẳng thức Parseval.
> 
> **Lời giải**:
> 1. Xét hai hàm $f(x) = \frac{1}{x^2+1}$ và $g(x) = \frac{1}{x^2+4}$. Cả $f, g \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})$.
> 2. Biến đổi Fourier của hàm Poisson:
>    $$ \hat{f}(\xi) = \mathcal{F}\left[ \frac{1}{x^2+1} \right](\xi) = \pi e^{-2\pi |\xi|} $$
>    $$ \hat{g}(\xi) = \mathcal{F}\left[ \frac{1}{x^2+2^2} \right](\xi) = \frac{\pi}{2} e^{-2\pi \cdot 2 |\xi|} = \frac{\pi}{2} e^{-4\pi |\xi|} $$
> 3. Áp dụng đẳng thức Parseval:
>    $$ \int_{-\infty}^\infty f(x) g(x) dx = \int_{-\infty}^\infty \hat{f}(\xi) \overline{\hat{g}(\xi)} d\xi $$
> 4. Tính vế phải:
>    $$ \int_{-\infty}^\infty \pi e^{-2\pi |\xi|} \cdot \frac{\pi}{2} e^{-4\pi |\xi|} d\xi = \frac{\pi^2}{2} \int_{-\infty}^\infty e^{-6\pi |\xi|} d\xi = \pi^2 \int_0^\infty e^{-6\pi \xi} d\xi $$
>    $$ = \pi^2 \left[ \frac{e^{-6\pi \xi}}{-6\pi} \right]_0^\infty = \frac{\pi^2}{6\pi} = \frac{\pi}{6} $$
> 5. Kết luận: $J = \frac{\pi}{6}$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Fourier-Analysis]]
- **File chuỗi Fourier**: [[Pattern-GT-Fourier-Series]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]