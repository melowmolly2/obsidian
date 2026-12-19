---
title: "[Pattern-Ex] Giải tích phức - Bài tập Định lý Thặng dư & Gợi ý giải"
date: 2026-11-24
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/phuc-bien
aliases:
  - "[Pattern-Ex] Thặng dư phức"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-GT-Complex-Residue]]"
  - "[[Pattern-GT-Complex-Analysis]]"
priority: advanced
study_status: todo
---

# 🎯 GIẢI TÍCH PHỨC (THẶNG DƯ) - BÀI TẬP & GỢI Ý GIẢI CHI TIẾT

> **Cách dùng**: Làm bài độc lập → Đối chiếu gợi ý giải → Ghi chép sai sót vào bảng cạm bẫy → Ôn tập ngắt quãng theo bảng tiến độ.
> **Mục tiêu**: Giải trọn vẹn một bài tích phân phức OLP trong thời gian 20-25 phút không tra cứu tài liệu.

---

## 1. DANH SÁCH BÀI TẬP (TỪ CÁC NGUỒN CHÍNH THỨC)

| STT | Nguồn | Tên bài / Dạng toán | Link PDF | Trang | Mức độ | Trạng thái | Ngày làm | Ghi chú lỗi |
|-----|-------|---------------------|----------|-------|--------|------------|----------|-------------|
| 1 | GT 2026 Tuần 6 | Tích phân hữu tỷ bậc 4 | *(Chưa có PDF: `Giải tích trên lớp tuần 6 (Fourier).pdf`)* | 5 | ⭐⭐ | | | $\int_{-\infty}^\infty \frac{dx}{1+x^4}$ |
| 2 | GT 2026 Tuần 6 | Tích phân lượng giác tổng quát | *(Chưa có PDF: `Giải tích trên lớp tuần 6 (Fourier).pdf`)* | 6 | ⭐⭐⭐ | | | $\int_0^{2\pi} \frac{d\theta}{a+b\cos\theta}$ |
| 3 | Kỷ yếu 2023 | GT Bảng B C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2023_Ky_yeu.pdf#page=24\|OTSV2023_Ky_yeu.pdf]] | 24 | ⭐⭐⭐ | | | $\int_{-\infty}^\infty \frac{\cos(ax)}{x^4+1} dx$ |
| 4 | Kỷ yếu 2022 | GT Bảng A C3 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2022_Ky_yeu.pdf#page=20\|OTSV2022_Ky_yeu.pdf]] | 20 | ⭐⭐⭐⭐ | | | $\int_0^\infty \frac{x^{p-1}}{1+x^q} dx$ |
| 5 | Kỷ yếu 2019 | GT Bảng B C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2019_Ky_yeu.pdf#page=16\|OTSV2019_Ky_yeu.pdf]] | 16 | ⭐⭐⭐ | | | $\int_{-\infty}^\infty \frac{\sin x}{x(x^2+1)} dx$ |
| 6 | Kỷ yếu 2018 | GT Bảng A C2 | [[olympic notes/ky yeu + de chinh thuc/pdf_sources/OTSV2018_Ky_yeu.pdf#page=12\|OTSV2018_Ky_yeu.pdf]] | 12 | ⭐⭐⭐ | | | Contour thụt lề cho $\frac{\sin x}{x}$ |
| 7 | Tuyển tập OLP | Tích phân hữu tỷ có nghiệm bội | Tuyển chọn OLP | - | ⭐⭐⭐ | | | $\int_{-\infty}^\infty \frac{x^2}{(x^2+1)^2} dx$ |
| 8 | Tuyển tập OLP | Tích phân chứa hàm Logarit | Tuyển chọn OLP | - | ⭐⭐⭐⭐ | | | $\int_0^\infty \frac{\ln x}{(x^2+1)^2} dx$ |
| 6 | Ahlfors / Berkeley | Tích phân lượng giác $\int_0^{2\pi} \frac{d\theta}{a + b\cos\theta}$ ($a > /b/ > 0$) | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 7 | Berkeley | Tích phân Fresnel / Bổ đề Jordan $\int_0^\infty \frac{\cos(ax)}{x^2 + b^2}\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 8 | Ahlfors | Tích phân có điểm rẽ nhánh $\int_0^\infty \frac{x^{\alpha - 1}}{1 + x}\,dx$ ($0 < \alpha < 1$) | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 9 | Berkeley / Putnam | Tính tổng chuỗi vô hạn bằng hàm $\pi \cot(\pi z)$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 10 | Berkeley | Định lý Rouché đếm nghiệm trong đĩa đơn vị | Mục 2B (Mở rộng) | — | ⭐⭐⭐ | ⬜ Chưa làm |  |  |
| 11 | IMC | Tích phân có cực trên trục thực (Principal Value) $\int_0^\infty \frac{\sin x}{x}\,dx$ | Mục 2B (Mở rộng) | — | ⭐⭐⭐⭐ | ⬜ Chưa làm |  |  |

---

## 2. GỢI Ý GIẢI CHI TIẾT TỪNG BÀI

### Bài 1: $\int_{-\infty}^\infty \frac{dx}{1+x^4}$ (GT 2026 Tuần 6)
> [!hint]- Hướng dẫn
> - Hàm phức: $f(z) = \frac{1}{z^4+1}$.
> - Nghiệm của mẫu: $z^4 = -1 = e^{i(\pi + 2k\pi)} \implies z_k = e^{i(\pi/4 + k\pi/2)}$ với $k = 0, 1, 2, 3$.
> - Nằm trong nửa mặt phẳng trên ($\text{Im}(z) > 0$):
>   - $z_0 = e^{i\pi/4} = \frac{1+i}{\sqrt{2}}$
>   - $z_1 = e^{i3\pi/4} = \frac{-1+i}{\sqrt{2}}$
> - Công thức thặng dư nhanh cho cực điểm đơn: $\text{Res}(f, z_k) = \frac{1}{(z^4+1)'}\big|_{z_k} = \frac{1}{4z_k^3} = \frac{z_k}{4z_k^4} = -\frac{z_k}{4}$ (do $z_k^4 = -1$).
> - Tính thặng dư:
>   - $\text{Res}(f, z_0) = -\frac{1+i}{4\sqrt{2}}$
>   - $\text{Res}(f, z_1) = -\frac{-1+i}{4\sqrt{2}}$
> - Tổng thặng dư: $\sum \text{Res} = -\frac{2i}{4\sqrt{2}} = -\frac{i}{2\sqrt{2}}$.
> - Áp dụng định lý thặng dư:
>   $$ I = 2\pi i \left( -\frac{i}{2\sqrt{2}} \right) = \frac{2\pi}{2\sqrt{2}} = \frac{\pi}{\sqrt{2}} $$

### Bài 2: $\int_0^{2\pi} \frac{d\theta}{a+b\cos\theta}$ ($a > |b| > 0$) (GT 2026 Tuần 6)
> [!hint]- Hướng dẫn
> - Đặt $z = e^{i\theta} \implies \cos\theta = \frac{z+z^{-1}}{2}$, $d\theta = \frac{dz}{iz}$. Đường lấy tích phân là $|z| = 1$.
> - Biến đổi tích phân:
>   $$ I = \oint_{|z|=1} \frac{1}{a + b\frac{z^2+1}{2z}} \frac{dz}{iz} = \frac{2}{i} \oint_{|z|=1} \frac{dz}{bz^2 + 2az + b} $$
> - Nghiệm phương trình mẫu số $bz^2 + 2az + b = 0$:
>   $$ z_{1,2} = \frac{-a \pm \sqrt{a^2 - b^2}}{b} $$
> - Vì tích $z_1 z_2 = 1$ và $a > |b| > 0$, nghiệm $z_1 = \frac{-a + \sqrt{a^2 - b^2}}{b}$ thỏa mãn $|z_1| < 1$, còn $|z_2| > 1$.
> - Tính thặng dư tại cực điểm đơn $z_1$:
>   $$ \text{Res}\left( \frac{1}{bz^2+2az+b}, z_1 \right) = \left. \frac{1}{2bz + 2a} \right|_{z_1} = \frac{1}{2(bz_1 + a)} = \frac{1}{2\sqrt{a^2 - b^2}} $$
> - Kết quả tích phân:
>   $$ I = \frac{2}{i} \cdot 2\pi i \cdot \frac{1}{2\sqrt{a^2 - b^2}} = \frac{2\pi}{\sqrt{a^2 - b^2}} $$

### Bài 3: $\int_{-\infty}^\infty \frac{\cos(ax)}{x^4+1} dx$ ($a > 0$) (Kỷ yếu 2023 Bảng B C3)
> [!hint]- Hướng dẫn
> - Xét hàm $F(z) = \frac{e^{iaz}}{z^4+1}$.
> - Các cực điểm trong nửa mặt phẳng trên vẫn là $z_0 = e^{i\pi/4} = \frac{1+i}{\sqrt{2}}$ và $z_1 = e^{i3\pi/4} = \frac{-1+i}{\sqrt{2}}$.
> - Thặng dư tại $z_k$:
>   $$ \text{Res}(F, z_k) = \frac{e^{iaz_k}}{4z_k^3} = -\frac{z_k e^{iaz_k}}{4} $$
> - Với $z_0 = \frac{1}{\sqrt{2}} + i\frac{1}{\sqrt{2}}$:
>   $$ e^{iaz_0} = e^{ia/\sqrt{2}} e^{-a/\sqrt{2}} $$
>   $$ \text{Res}(F, z_0) = -\frac{e^{-a/\sqrt{2}}}{4\sqrt{2}} (1+i) e^{ia/\sqrt{2}} $$
> - Tương tự với $z_1 = -\frac{1}{\sqrt{2}} + i\frac{1}{\sqrt{2}}$:
>   $$ \text{Res}(F, z_1) = -\frac{e^{-a/\sqrt{2}}}{4\sqrt{2}} (-1+i) e^{-ia/\sqrt{2}} $$
> - Cộng hai thặng dư và nhân $2\pi i$:
>   $$ I = \frac{\pi}{\sqrt{2}} e^{-a/\sqrt{2}} \left( \cos\frac{a}{\sqrt{2}} + \sin\frac{a}{\sqrt{2}} \right) $$

### Bài 4: $\int_0^\infty \frac{x^{p-1}}{1+x^q} dx$ ($0 < p < q$) (Kỷ yếu 2022 Bảng A C3)
> [!hint]- Hướng dẫn
> - Tích phân này có thể giải bằng hình quạt (Sector contour) với góc mở $\theta = \frac{2\pi}{q}$.
> - Contour $\Gamma$ gồm:
>   1. Đoạn thực: $[0, R]$
>   2. Cung tròn $C_R$: $z = R e^{i\theta}, \theta \in [0, 2\pi/q]$
>   3. Đoạn quay về: tia $z = r e^{i 2\pi/q}$ khi $r$ đi từ $R$ về $0$
> - Trên tia quay về: $z^q = (r e^{i 2\pi/q})^q = r^q e^{i 2\pi} = r^q$.
> - $dz = e^{i 2\pi/q} dr$, $z^{p-1} = r^{p-1} e^{i 2\pi(p-1)/q}$.
> - Tích phân dọc theo mép về:
>   $$ \int_{\text{tia về}} \frac{z^{p-1}}{1+z^q} dz = - e^{i 2\pi p/q} \int_0^R \frac{r^{p-1}}{1+r^q} dr $$
> - Tổng tích phân trên hai mép: $(1 - e^{i 2\pi p/q}) I$.
> - Cực điểm duy nhất bên trong hình quạt: $z_0 = e^{i\pi/q}$.
> - Thặng dư tại $z_0$:
>   $$ \text{Res} = \frac{z_0^{p-1}}{q z_0^{q-1}} = -\frac{z_0^p}{q} = -\frac{e^{i\pi p/q}}{q} $$
> - Áp dụng định lý thặng dư:
>   $$ (1 - e^{i 2\pi p/q}) I = 2\pi i \left( -\frac{e^{i\pi p/q}}{q} \right) \implies I = \frac{\pi}{q \sin(\frac{\pi p}{q})} $$

### Bài 5: $\int_{-\infty}^\infty \frac{\sin x}{x(x^2+1)} dx$ (Kỷ yếu 2019 Bảng B C2)
> [!hint]- Hướng dẫn
> - Hàm $f(z) = \frac{e^{iz}}{z(z^2+1)}$ có cực điểm tại $z = 0$ (trên trục thực) và $z = i$ (trong nửa mặt phẳng trên).
> - Chọn contour nửa mặt phẳng trên khoét cực điểm 0 bằng cung tròn nhỏ $C_\epsilon$ chạy cùng chiều kim đồng hồ (góc $\pi \to 0$).
> - Cực điểm trong contour: $z = i$.
>   $$ \text{Res}(f, i) = \left. \frac{e^{iz}}{z(2z)} \right|_{z=i} = \frac{e^{-1}}{2i^2} = -\frac{1}{2e} $$
> - Tích phân trên cung nhỏ $C_\epsilon$:
>   $$ \lim_{\epsilon \to 0} \int_{C_\epsilon} f(z) dz = -i\pi \text{Res}(f, 0) = -i\pi \left. \frac{e^{iz}}{z^2+1} \right|_{z=0} = -i\pi \cdot 1 = -i\pi $$
> - Phương trình contour:
>   $$ \text{v.p.} \int_{-\infty}^\infty \frac{e^{ix}}{x(x^2+1)} dx - i\pi = 2\pi i \left(-\frac{1}{2e}\right) = -\frac{\pi i}{e} $$
> - Suy ra:
>   $$ \text{v.p.} \int_{-\infty}^\infty \frac{e^{ix}}{x(x^2+1)} dx = i\pi \left(1 - \frac{1}{e}\right) $$
> - Lấy phần ảo hai vế:
>   $$ \int_{-\infty}^\infty \frac{\sin x}{x(x^2+1)} dx = \pi \left(1 - \frac{1}{e}\right) $$
>
---

---

## 2B. BÀI TẬP MỞ RỘNG (AHLFORS, BERKELEY, PUTNAM & IMC)

### Bài 6 (⭐⭐⭐ — Ahlfors / Berkeley): Tích phân lượng giác $\int_0^{2\pi} \frac{d\theta}{a + b\cos\theta}$ ($a > |b| > 0$)
**Đề bài**: Dùng định lý thặng dư chứng minh $\int_0^{2\pi} \frac{d\theta}{a + b\cos\theta} = \frac{2\pi}{\sqrt{a^2 - b^2}}$ với $a > b > 0$.

> [!hint]- Hướng dẫn
> 1. Đặt $z = e^{i\theta}$ ($|z| = 1$), $\cos\theta = \frac{z + z^{-1}}{2}$, $d\theta = \frac{dz}{iz}$.
> 2. Tích phân thành $\frac{2}{bi} \oint_{|z|=1} \frac{dz}{z^2 + \frac{2a}{b}z + 1}$.
> 3. Mẫu có 2 nghiệm $z_\pm = \frac{-a \pm \sqrt{a^2-b^2}}{b}$, trong đó chỉ có $z_+ = \frac{-a + \sqrt{a^2-b^2}}{b}$ nằm trong đĩa đơn vị $|z| < 1$.
> 4. Tính $\operatorname{Res}(f, z_+) = \frac{1}{z_+ - z_-} = \frac{b}{2\sqrt{a^2-b^2}} \implies I = 2\pi i \cdot \frac{2}{bi} \cdot \frac{b}{2\sqrt{a^2-b^2}} = \frac{2\pi}{\sqrt{a^2-b^2}}$.

### Bài 7 (⭐⭐⭐ — Berkeley): Tích phân Fresnel / Bổ đề Jordan $\int_0^\infty \frac{\cos(ax)}{x^2 + b^2}\,dx$
**Đề bài**: Tính $I = \int_{-\infty}^{\infty} \frac{\cos(ax)}{x^2 + b^2}\,dx$ với $a > 0, b > 0$.

> [!hint]- Hướng dẫn
> 1. Xét $f(z) = \frac{e^{iaz}}{z^2 + b^2}$ trên nửa đường tròn trên $C_R$ bán kính $R > b$.
> 2. Cực đơn duy nhất trong nửa mặt phẳng trên là $z = ib$ với $\operatorname{Res}(f, ib) = \frac{e^{-ab}}{2ib}$.
> 3. Theo Bổ đề Jordan, tích phân trên cung tròn $\to 0$ khi $R \to \infty$.
> 4. Lấy phần thực: $I = \operatorname{Re}\left(2\pi i \cdot \frac{e^{-ab}}{2ib}\right) = \frac{\pi e^{-ab}}{b}$.

### Bài 8 (⭐⭐⭐⭐ — Ahlfors): Tích phân có điểm rẽ nhánh $\int_0^\infty \frac{x^{\alpha - 1}}{1 + x}\,dx$ ($0 < \alpha < 1$)
**Đề bài**: Bằng đường cong lỗ khóa (Keyhole Contour), chứng minh công thức phản xạ Euler:
$$ \int_0^\infty \frac{x^{\alpha - 1}}{1 + x}\,dx = \frac{\pi}{\sin(\pi\alpha)} \quad (0 < \alpha < 1) $$

> [!hint]- Hướng dẫn
> 1. Chọn nhánh cắt dọc tia dương $[0, \infty)$ với $\arg z \in (0, 2\pi)$, xét $f(z) = \frac{z^{\alpha-1}}{1+z}$.
> 2. Cực đơn duy nhất tại $z = -1 = e^{i\pi}$ có $\operatorname{Res}(f, -1) = e^{i\pi(\alpha-1)} = -e^{i\pi\alpha}$.
> 3. Khi $R \to \infty, \varepsilon \to 0$, tích phân trên hai đường tròn tiến về $0$, còn hai bờ nhánh cắt cho $(1 - e^{2\pi i \alpha}) I$.
> 4. Do đó $(1 - e^{2\pi i \alpha}) I = -2\pi i e^{i\pi\alpha} \implies I = \frac{2\pi i}{e^{i\pi\alpha} - e^{-i\pi\alpha}} = \frac{\pi}{\sin(\pi\alpha)}$.

### Bài 9 (⭐⭐⭐⭐ — Berkeley / Putnam): Tính tổng chuỗi vô hạn bằng hàm $\pi \cot(\pi z)$
**Đề bài**: Dùng định lý thặng dư cho $g(z) = \frac{\pi \cot(\pi z)}{z^2}$ trên hình vuông $C_N$ cạnh $2N+1$, chứng minh $\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$.

> [!hint]- Hướng dẫn
> 1. Trên biên $C_N$, $|\cot(\pi z)|$ bị chặn đều bởi hằng số $M$, nên $\left|\oint_{C_N} g(z)\,dz\right| \le \frac{8\pi M (2N+1)}{(N+1/2)^2} \to 0$.
> 2. Tại $z = n \in \mathbb{Z}\setminus\{0\}$: $\operatorname{Res}(g, n) = \frac{1}{n^2}$.
> 3. Tại $z = 0$: $\pi \cot(\pi z) = \frac{1}{z} - \frac{\pi^2}{3}z + O(z^3) \implies \operatorname{Res}(g, 0) = -\frac{\pi^2}{3}$.
> 4. Tổng thặng dư bằng $0 \implies -\frac{\pi^2}{3} + 2\sum_{n=1}^\infty \frac{1}{n^2} = 0 \implies \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$.

### Bài 10 (⭐⭐⭐ — Berkeley): Định lý Rouché đếm nghiệm trong đĩa đơn vị
**Đề bài**: Tìm số nghiệm của phương trình $z^5 + 4z^2 + z + 1 = 0$ nằm trong hình vành khăn $1 < |z| < 2$.

> [!hint]- Hướng dẫn
> 1. Trên $|z| = 1$: chọn $f(z) = 4z^2$ và $g(z) = z^5 + z + 1$. Ta có $|g(z)| \le 3 < 4 = |f(z)| \implies$ có đúng **2 nghiệm** trong $|z| < 1$.
> 2. Trên $|z| = 2$: chọn $f(z) = z^5$ ($|f| = 32$) và $g(z) = 4z^2 + z + 1$ ($|g| \le 16 + 2 + 1 = 19 < 32$) $\implies$ có đủ **5 nghiệm** trong $|z| < 2$.
> 3. Không có nghiệm trên $|z| = 1$ (vì $|f| > |g|$). Vậy có $5 - 2 = 3$ nghiệm trong $1 < |z| < 2$.

### Bài 11 (⭐⭐⭐⭐ — IMC): Tích phân có cực trên trục thực (Principal Value) $\int_0^\infty \frac{\sin x}{x}\,dx$
**Đề bài**: Dùng nửa đường tròn có vết lõm quanh $z = 0$ (Indented Contour), chứng minh $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$.

> [!hint]- Hướng dẫn
> 1. Xét $f(z) = \frac{e^{iz}}{z}$ trên nửa đường tròn lớn $C_R$ khoét nửa đường tròn nhỏ $\gamma_\varepsilon$ (chạy cùng chiều kim đồng hồ) quanh $0$.
> 2. Trong miền không có cực nào nên tổng tích phân bằng $0$. Khi $R \to \infty$, $\int_{C_R} \to 0$ (Bổ đề Jordan).
> 3. Khi $\varepsilon \to 0$: $\int_{\gamma_\varepsilon} \frac{e^{iz}}{z}\,dz \to -\pi i \operatorname{Res}(f, 0) = -\pi i$.
> 4. Lấy phần ảo: $2\int_0^\infty \frac{\sin x}{x}\,dx - \pi = 0 \implies \int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$.

## 3. BẢNG PHÂN LOẠI DẠNG TOÁN VÀ CHIẾN LƯỢC TỐI ƯU

| STT | Dạng toán | Contour nhận diện | Biểu thức thặng dư cần tính |
|-----|-----------|-------------------|-----------------------------|
| 1 | $\int_0^{2\pi} R(\cos, \sin) d\theta$ | Đường tròn đơn vị $\|z\|=1$ | Nghiệm mẫu thỏa $\|z_k\| < 1$ |
| 2 | $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} dx$ | Nửa đường tròn trên bán kính $R$ | Cực điểm thỏa $\text{Im}(z_k) > 0$ |
| 3 | $\int_{-\infty}^\infty \frac{P(x)}{Q(x)} e^{iax} dx$ | Bán nguyệt trên ($a>0$) hoặc dưới ($a<0$) | Dùng Bổ đề Jordan để triệt tiêu cung tròn lớn |
| 4 | Có kỳ dị trên trục thực | Bán nguyệt trên khoét cung nhỏ $C_\epsilon$ quanh kỳ dị | Đóng góp cung nhỏ: $-\pi i \text{Res}$ |
| 5 | Hàm vô tỷ $x^\alpha$ | Hình quạt góc $2\pi/n$ hoặc Contour chìa khóa | Tận dụng bước nhảy pha qua vết cắt |

---

## 4. TIẾN ĐỘ THỰC HÀNH (SPACED REPETITION)

| STT bài | Lần 1 (Tự giải) | Kết quả | Lần 2 (+3 ngày) | Lần 3 (+7 ngày) | Lần 4 (+14 ngày) | Đạt chuẩn (≤20p) |
|---------|-----------------|---------|-----------------|-----------------|------------------|------------------|
| Bài 1 | | | | | | |
| Bài 2 | | | | | | |
| Bài 3 | | | | | | |
| Bài 4 | | | | | | |
| Bài 5 | | | | | | |

---

## 5. PHÂN TÍCH VÀ SỬA CHỮA SAI LẦM

| STT | Lỗi đã gặp trong khi làm | Nguyên nhân | Hướng khắc phục |
|-----|--------------------------|-------------|-----------------|
| 1 | | | |
| 2 | | | |

---

## 6. MẪU BÀI GIẢI OLP HOÀN CHỈNH

> **Đề thi**: Tính tích phân $I = \int_{-\infty}^\infty \frac{x \sin x}{x^2 + 4} dx$.
> 
> **Bài giải**:
> 1. Hàm dưới dấu tích phân là hàm chẵn. Ta xét hàm phức $f(z) = \frac{z e^{iz}}{z^2 + 4}$. Trên trục thực ($z=x$), $\text{Im}(f(x)) = \frac{x\sin x}{x^2+4}$.
> 2. Chọn đường tích phân kín $\Gamma_R = [-R, R] \cup C_R$ với $C_R = \{ Re^{i\theta} : \theta \in [0, \pi] \}$ và $R > 2$.
> 3. Hàm $f(z)$ có hai cực điểm đơn $z = \pm 2i$. Cực điểm nằm trong nửa mặt phẳng trên là $z_0 = 2i$.
> 4. Thặng dư tại $z_0 = 2i$:
>    $$ \text{Res}(f, 2i) = \left. \frac{z e^{iz}}{2z} \right|_{z=2i} = \frac{e^{i(2i)}}{2} = \frac{e^{-2}}{2} $$
> 5. Theo định lý thặng dư:
>    $$ \oint_{\Gamma_R} f(z) dz = 2\pi i \cdot \text{Res}(f, 2i) = 2\pi i \cdot \frac{e^{-2}}{2} = i\pi e^{-2} $$
> 6. Trên cung tròn $C_R$: Vì hàm $g(z) = \frac{z}{z^2+4}$ thỏa $\lim_{R \to \infty} \max_{z \in C_R} |g(z)| \le \lim_{R \to \infty} \frac{R}{R^2-4} = 0$, theo Bổ đề Jordan với $a=1>0$, ta có:
>    $$ \lim_{R \to \infty} \int_{C_R} \frac{z e^{iz}}{z^2+4} dz = 0 $$
> 7. Cho $R \to \infty$ và lấy phần ảo hai vế:
>    $$ I = \int_{-\infty}^\infty \frac{x \sin x}{x^2 + 4} dx = \pi e^{-2} = \frac{\pi}{e^2} $$

---

## 7. LIÊN KẾT

- **File lý thuyết**: [[Pattern-GT-Complex-Residue]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🔵 Nhóm 2: Chuyên đề nâng cao / Cao học / Quốc tế (13 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#🔬 Giải Tích Nâng Cao & Giải Tích Thực/Phức (13 Patterns)]]