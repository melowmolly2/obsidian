---
title: "[Pattern-Ex] XSTK - Hội tụ, LLN, CLT, Hàm đặc trưng - Bài tập & Gợi ý"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/xstk
  - OLP/xac-suat-thong-ke
aliases:
  - "[Pattern-Ex] Probability Convergence"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-XSTK-Convergence-Modes]]"
---

# 🎯 XSTK - HỘI TỤ - BÀI TẬP & GỢI Ý GIẢI

> **Cách dùng**: Làm bài → Chấm điểm → Điền cột "Sai/Đúng" → Ghi chú lỗi → Review theo spaced repetition.

---

## 1. DANH SÁCH BÀI TẬP (Từ các nguồn)

| STT | Nguồn | Bài | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|-----|----------|-------|--------|------------|----------|-------------|
| 1 | Kỷ yếu 2023 | XSTK Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=30\|OTSV2023_Ky_yeu.pdf]] | 30 | ⭐⭐ | | | In prob vs a.s. |
| 2 | Kỷ yếu 2022 | XSTK Bảng B C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=28\|OTSV2022_Ky_yeu.pdf]] | 28 | ⭐⭐⭐ | | | LLN/CLT |
| 3 | Kỷ yếu 2019 | XSTK Bảng A C1 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=20\|OTSV2019_Ky_yeu.pdf]] | 20 | ⭐⭐⭐ | | | Characteristic function |
| 4 | Kỷ yếu 2018 | XSTK Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=22\|OTSV2018_Ky_yeu.pdf]] | 22 | ⭐⭐⭐ | | | Martingale cơ bản |
| 5 | `Tai Lieu XSTK.pdf` | Chương 4 | *(Chưa có PDF: `Tai Lieu XSTK.pdf`)* | 40 | ⭐⭐ | | | Tổng hợp |
| 6 | Tự tạo | $X_n = \frac{1}{n} \sum_{i=1}^n Y_i$, $Y_i \sim Cauchy$ | | | ⭐⭐⭐ | | | Không có LLN/CLT |
| 7 | Tự tạo | $X_n \xrightarrow{P} X$, $Y_n \xrightarrow{P} Y \Rightarrow X_n+Y_n \xrightarrow{P} X+Y$ | | | ⭐⭐ | | | Slutsky |
| 8 | Tự tạo | $\phi_X(t) = e^{-\vert t\vert}$ tìm phân phối | | | ⭐⭐ | | | Cauchy |
| 9 | Tự tạo | $S_n = \sum_{i=1}^n X_i$, $X_i \sim Bernoulli(p)$ CLT | | | ⭐⭐ | | | De Moivre-Laplace |
| 10 | Tự tạo | Borel-Cantelli lemma ứng dụng | | | ⭐⭐⭐ | | | $\sum P(A_n) < \infty$ |

> **Mức độ**: ⭐ Cơ bản | ⭐⭐ Trung bình | ⭐⭐⭐ Khó (OLP) | ⭐⭐⭐⭐ Rất khó (Vòng 2,3)

---

## 2. GỢI Ý GIẢI CHI TIẾT (Key Steps)

### Bài 1: Kỷ yếu 2023 - In prob vs a.s.
**Đề bài**: $X_n$ độc lập, $P(X_n=1)=1/n$, $P(X_n=0)=1-1/n$. Xét hội tụ của $X_n$.
> [!hint]- Hướng dẫn
> 1. $P(|X_n-0| > \epsilon) = P(X_n=1) = 1/n \to 0 \Rightarrow X_n \xrightarrow{P} 0$.
> 2. $\sum P(X_n=1) = \sum 1/n = \infty$. Borel-Cantelli 2 (độc lập): $P(X_n=1 \text{ i.o.}) = 1$.
> 3. $X_n$ KHÔNG hội tụ a.s. về 0 (vô hạn lần bằng 1).
> 4. Kết luận: In prob có, a.s. không.
>
> **Lời giải tóm tắt**: $X_n \xrightarrow{P} 0$, nhưng $\sum 1/n = \infty$ $\to$ Borel-Cantelli 2 $\to$ KHÔNG a.s.

---

### Bài 2: Kỷ yếu 2022 - LLN/CLT
**Đề bài**: $X_i$ i.i.d. $E[X_1]=2, Var(X_1)=9$. Tìm giới hạn phân phối của $\frac{S_n - 2n}{3\sqrt{n}}$.
> [!hint]- Hướng dẫn
> 1. $S_n = \sum_{i=1}^n X_i$. $E[S_n]=2n, Var(S_n)=9n$.
> 2. Chuẩn hóa: $\frac{S_n - 2n}{3\sqrt{n}} = \frac{S_n - E[S_n]}{\sqrt{Var(S_n)}}$.
> 3. CLT (Lindeberg-Lévy): $\xrightarrow{d} N(0,1)$.
>
> **Lời giải tóm tắt**: Chuẩn hóa $\to N(0,1)$.

---

### Bài 3: Kỷ yếu 2019 - Characteristic function
**Đề bài**: $X \sim N(0,1)$. Tìm hàm đặc trưng của $Y = X^2$.
> [!hint]- Hướng dẫn
> 1. $\phi_X(t) = e^{-t^2/2}$.
> 2. $Y = X^2 \sim \chi^2_1$ (chi-square 1 d.f.).
> 3. $\phi_Y(t) = E[e^{itX^2}] = \int_{-\infty}^\infty e^{itx^2} \frac{e^{-x^2/2}}{\sqrt{2\pi}} dx$.
> 3. Complete the square: $itx^2 - x^2/2 = -x^2(1/2 - it) = -x^2(1-2it)/2$.
> 4. Gaussian integral: $\int e^{-ax^2/2} dx = \sqrt{2\pi/a}$ với $a=1-2it$.
> 5. $\phi_Y(t) = \frac{1}{\sqrt{1-2it}}$.
>
> **Lời giải tóm tắt**: Gaussian integral $\to \phi_Y(t) = (1-2it)^{-1/2}$ (chi-square 1).

---

### Bài 4: Kỷ yếu 2018 - Martingale cơ bản
**Đề bài**: $X_n = \prod_{i=1}^n Y_i$ với $Y_i$ i.i.d., $P(Y_i=2)=P(Y_i=1/2)=1/2$. CMR $(X_n)$ martingale w.r.t. $\mathcal{F}_n = \sigma(Y_1,...,Y_n)$.
> [!hint]- Hướng dẫn
> 1. $E[Y_i] = 1$. $E[|X_n|] = E[X_n] = 1 < \infty$.
> 2. $E[X_{n+1}|\mathcal{F}_n] = X_n E[Y_{n+1}|\mathcal{F}_n] = X_n E[Y_{n+1}] = X_n$ (vì $Y_{n+1}$ độc lập $\mathcal{F}_n$).
> 3. $\Rightarrow$ Martingale.
>
> **Lời giải tóm tắt**: $E[Y]=1$, độc lập $\to E[X_{n+1}|\mathcal{F}_n] = X_n$.

---

### Bài 5: `Tai Lieu XSTK.pdf` - Tổng hợp
**Đề bài**: Chương 4 bài tập.
> [!hint]- Hướng dẫn
> - Borel-Cantelli lemmas
> - LLN weak/strong
> - CLT Lindeberg-Lévy
> - Characteristic function inversion
> - Martingale: Doob inequality, optional stopping
>
> **Lời giải tóm tắt**: Xem chi tiết trong PDF.

---

### Bài 6: Tự tạo - Cauchy không có LLN/CLT
**Đề bài**: $X_i \sim Cauchy(0,1)$ i.i.d. $S_n = \sum_{i=1}^n X_i$. Xét $\frac{S_n}{n}$ và $\frac{S_n}{n}$ chuẩn hóa.
> [!hint]- Hướng dẫn
> 1. $\phi_{Cauchy}(t) = e^{-|t|}$. $\phi_{S_n}(t) = e^{-n|t|}$.
> 2. $\frac{S_n}{n}$ có $\phi(t) = e^{-|t|}$ $\Rightarrow$ $\frac{S_n}{n} \sim Cauchy(0,1)$ (KHÔNG hội tụ về hằng số).
> 3. Không có LLN (vì $E|X|=\infty$).
> 4. CLT cũng không áp dụng (vì $Var=\infty$).
> 5. $\frac{S_n}{n}$ luôn có phân phối Cauchy, không hội tụ về $N(0,1)$.
>
> **Lời giải tóm tắt**: Cauchy: $E|X|=\infty$, $Var=\infty$ $\to$ KHÔNG LLN, KHÔNG CLT, $\frac{S_n}{n} \sim Cauchy$.

---

### Bài 7: Tự tạo - Slutsky theorem
**Đề bài**: $X_n \xrightarrow{P} X$, $Y_n \xrightarrow{P} Y$. CMR $X_n+Y_n \xrightarrow{P} X+Y$ và $X_n Y_n \xrightarrow{P} XY$.
> [!hint]- Hướng dẫn
> 1. $|X_n+Y_n - (X+Y)| \le |X_n-X| + |Y_n-Y|$.
> 2. $\forall \epsilon>0, P(|X_n+Y_n-(X+Y)|>\epsilon) \le P(|X_n-X|>\epsilon/2) + P(|Y_n-Y|>\epsilon/2) \to 0$.
> 3. Product: $|X_n Y_n - XY| \le |X_n||Y_n-Y| + |Y||X_n-X|$. Bounded in prob + convergence $\to 0$.
>
> **Lời giải tóm tắt**: Triangle inequality cho sum, product decomposition.

---

### Bài 8: Tự tạo - $\phi_X(t) = e^{-|t|}$ tìm phân phối
**Đề bài**: Xác định phân phối của $X$ với $\phi_X(t) = e^{-|t|}$.
> [!hint]- Hướng dẫn
> $f_X(x) = \frac{1}{\pi(1+x^2)}$.
>
> **Lời giải tóm tắt**: Cauchy(0,1).

---

### Bài 9: Tự tạo - De Moivre-Laplace (Binomial CLT)
**Đề bài**: $X_i \sim Bernoulli(p)$ i.i.d. $S_n = \sum X_i$. Tìm giới hạn phân phối của $\frac{S_n - np}{\sqrt{np(1-p)}}$.
> [!hint]- Hướng dẫn
> 1. $E[X_1]=p, Var=p(1-p)$.
> 2. CLT: $\frac{S_n - np}{\sqrt{np(1-p)}} \xrightarrow{d} N(0,1)$.
> 3. Đây là định lý De Moivre-Laplace (CLT đặc biệt cho Binomial).
>
> **Lời giải tóm tắt**: Binomial CLT $\to N(0,1)$.

---

### Bài 10: Tự tạo - Borel-Cantelli ứng dụng
**Đề bài**: $A_n$ độc lập, $P(A_n) = 1/n^2$. CMR $P(A_n \text{ i.o.}) = 0$.
> [!hint]- Hướng dẫn
> 1. $\sum P(A_n) = \sum 1/n^2 < \infty$.
> 2. Borel-Cantelli 1: $\sum P(A_n) < \infty \Rightarrow P(A_n \text{ i.o.}) = 0$.
> 3. Nghĩa là gần chắc chỉ có hữu hạn $A_n$ xảy ra.
>
> **Lời giải tóm tắt**: $\sum 1/n^2 < \infty \to$ Borel-Cantelli 1 $\to$ i.o. probability 0.

---

## 3. PHÂN TÍCH SAI LẬM (Mistake Patterns)

| Bài | Lỗi sai | Nguyên nhân gốc | Cách khắc phục | Đã ôn lại? |
|-----|---------|-----------------|----------------|------------|
| 1 | Nhầm in prob $\Rightarrow$ a.s. | Chỉ check in prob | Cần Borel-Cantelli: $\sum P < \infty \Rightarrow$ a.s. | ☐ |
| 2 | Quên chuẩn hóa CLT | Dùng $S_n/n$ thay vì $(S_n-n\mu)/\sigma\sqrt{n}$ | CLT: $\frac{S_n - n\mu}{\sigma\sqrt{n}} \to N(0,1)$ | ☐ |
| 3 | Sai Gaussian integral | Tích phân $\int e^{-ax^2} dx$ | $\int_{-\infty}^\infty e^{-ax^2} dx = \sqrt{\pi/a}$ ($Re(a)>0$) | ☐ |
| 4 | Quên $E[\vert X_n\vert]<\infty$ cho martingale | Chỉ check conditional expectation | Martingale: $E[\vert X_n\vert]<\infty$ VÀ $E[X_{n+1}\mid \mathcal{F}_n]=X_n$ | ☐ |
| 6 | Nghĩ Cauchy có LLN | Không check $E\vert X\vert<\infty$ | Cauchy: $E\vert X\vert=\infty$ $\to$ KHÔNG LLN | ☐ |
| 8 | Không nhận ra Cauchy CF | Chưa nhớ $e^{-\vert t\vert}$ | Cauchy(0,1) $\leftrightarrow e^{-\vert t\vert}$ | ☐ |

---

## 4. CHEATSHEET ÔN NHANH (1 trang)

> [!tip] **Must-know cho XSTK Hội tụ**
> - **Mối quan hệ**: a.s. $\Rightarrow$ in prob $\Rightarrow$ in dist; $L^p \Rightarrow$ in prob
> - **Borel-Cantelli 1**: $\sum P(A_n) < \infty \Rightarrow P(A_n \text{ i.o.}) = 0$
> - **Borel-Cantelli 2**: $A_n$ độc lập, $\sum P(A_n) = \infty \Rightarrow P(A_n \text{ i.o.}) = 1$
> - **Weak LLN**: i.i.d., $E|X|<\infty \Rightarrow \frac{S_n}{n} \xrightarrow{P} E[X]$
> - **Strong LLN**: i.i.d., $E|X|<\infty \Rightarrow \frac{S_n}{n} \xrightarrow{a.s.} E[X]$
> - **CLT**: i.i.d., $E[X]=\mu, Var=\sigma^2 < \infty \Rightarrow \frac{S_n-n\mu}{\sigma\sqrt{n}} \xrightarrow{d} N(0,1)$
> - **Slutsky**: $X_n \xrightarrow{P} X, Y_n \xrightarrow{P} Y \Rightarrow X_n+Y_n \xrightarrow{P} X+Y$, $X_n Y_n \xrightarrow{P} XY$
> - **CF pairs**:
>   - $N(\mu,\sigma^2) \leftrightarrow e^{i\mu t - \sigma^2 t^2/2}$
>   - $Cauchy(0,1) \leftrightarrow e^{-|t|}$
>   - $Poisson(\lambda) \leftrightarrow e^{\lambda(e^{it}-1)}$
>   - $Exp(\lambda) \leftrightarrow \lambda/(\lambda-it)$
> - **Martingale**: $E[|X_n|]<\infty$, $E[X_{n+1}|\mathcal{F}_n] = X_n$
> - **Doob inequality**: $P(\max_{k\le n} |X_k| \ge \lambda) \le E[|X_n|]/\lambda$
> - **Cauchy counterexample**: $E|X|=\infty$, $\frac{S_n}{n} \sim Cauchy$, không LLN/CLT
> - **Cạm bẫy**:
>   - In prob $\nRightarrow$ a.s. (cần $\sum P < \infty$)
>   - CLT cần $Var < \infty$
>   - CF product CHỈ khi độc lập
>   - Martingale cần integrability

---

## 5. PROGRESS TRACKING

- [ ] Làm xong tất cả bài ⭐⭐ (STT 1, 5, 7, 8, 9)
- [ ] Làm xong tất cả bài ⭐⭐⭐ (STT 2, 3, 4, 6, 10)
- [ ] Review sai lầm 1 lần (ngày ...)
- [ ] Review sai lầm 2 lần (ngày ...)
- [ ] Có thể giải dạng này trong 15-20 phút không cần tra tài liệu

---

## 6. LIÊN KẾT

- **File lý thuyết**: [[Pattern-XSTK-Convergence-Modes]]
- **MOC**: [[Pattern-GT-Probability]]
- **Kỷ yếu pattern**: [[ky-yeu-olp#🎯 Bài Toán Điển Hình Theo Năm (Sampling)|Kỷ yếu OLP (XSTK / Hội tụ)]]