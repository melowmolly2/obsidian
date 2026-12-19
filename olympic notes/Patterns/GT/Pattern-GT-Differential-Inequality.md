---
title: "[Pattern] Bất Đẳng Thức Vi Phân - Bổ Đề Gronwall, Định Lý So Sánh Sturm & Bihari-LaSalle"
date: 2026-11-24
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/gt
  - OLP/giai-tich/ptvp
aliases:
  - "[Pattern] Bất đẳng thức vi phân"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-GT-Differential-Inequality]]"
  - "[[Pattern-GT-Linear-ODE]]"
  - "[[Pattern-GT-Integral-Inequalities]]"
priority: core
study_status: todo
---

# 📐 BẤT ĐẲNG THỨC VI PHÂN (DIFFERENTIAL INEQUALITIES) - LÝ THUYẾT CHI TIẾT

> **Mục đích**: Nắm vững hệ thống định lý và công cụ giải tích ước lượng nghiệm phương trình vi phân (PTVP): Bổ đề Gronwall dạng vi phân và dạng tích phân (Gronwall-Bellman Inequality), Bổ đề Gronwall phi tuyến Bihari-LaSalle, Định lý so sánh nghiệm Chaplygin, Định lý tách nghiệm và so sánh dao động Sturm-Picone cho PTVP tuyến tính cấp hai, Hiện tượng nổ nghiệm trong thời gian hữu hạn (Finite-time blow-up), và Phương pháp hàm Lyapunov đánh giá độ ổn định tiệm cận. Pattern **cao cấp phân loại học sinh giỏi trong kỳ thi OLP Sinh viên** (Kỷ yếu 2023, 2022, 2020, GT 2026 Tuần 1-2).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT & DẤU HIỆU ĐẶC TRƯNG)

- **Từ khóa**: Bất đẳng thức vi phân ($y' \le p(x)y + q(x)$), bổ đề Gronwall vi phân, bổ đề Gronwall tích phân ($u(t) \le a(t) + \int_0^t b(s)u(s)ds$), nhân tử tích phân (Integrating Factor - $\exp(-\int p)$), Gronwall phi tuyến Bihari-LaSalle ($u' \le p(t) \omega(u)$), nổ nghiệm trong thời gian hữu hạn (Blow-up time $T^* < \infty$), định lý so sánh Sturm (Sturm Separation & Comparison Theorems), đồng nhất thức Picone, dao động nghiệm ($y'' + Q(x)y = 0$), hàm Lyapunov ($V'(t) \le -c V(t)$), ổn định mũ (Exponential stability).
- **Dạng toán OLP thường gặp**:
  - Ước lượng chặn trên và chặn dưới của nghiệm PTVP khi không thể giải ra nghiệm tường minh: chứng minh $|y(x)| \le C e^{K x}$
  - Đánh giá sự phụ thuộc liên tục của nghiệm vào điều kiện ban đầu và chứng minh tính duy nhất nghiệm (Định lý Picard-Lindelöf) qua bổ đề Gronwall
  - Khảo sát các PTVP phi tuyến siêu tuyến tính $y' \ge y^{1+\alpha}$ và chứng minh nghiệm không tồn tại toàn cục (phải nổ vô cùng tại thời điểm hữu hạn $T$)
  - So sánh khoảng cách giữa các điểm không (nghiệm) liên tiếp của PTVP cấp hai dao động $y'' + q(x)y = 0$ với hàm mẫu $\sin(\omega x)$
  - Chứng minh nghiệm hội tụ về 0 theo hàm mũ qua đạo hàm của hàm năng lượng Lyapunov

---

## 2. CÁC ĐỊNH NGHĨA VÀ ĐỊNH LÝ CỐT LÕI (BẢNG TRA CỨU ĐẦY ĐỦ)

### 2.1. Bổ Đề Gronwall-Bellman Dạng Vi Phân (Differential Form)

> [!theorem] **Bổ Đề Gronwall Dạng Vi Phân Tuyến Tính**
> Cho $p(t), q(t)$ là các hàm số liên tục trên khoảng $[t_0, T)$. Giả sử hàm số $y(t)$ khả vi liên tục trên $[t_0, T)$ và thỏa mãn bất đẳng thức vi phân:
> $$ y'(t) \le p(t) y(t) + q(t) \quad (\forall t \in [t_0, T)) $$
> Khi đó, với mọi $t \in [t_0, T)$, ta có đánh giá nghiệm:
> $$ y(t) \le y(t_0) \exp\left( \int_{t_0}^t p(s) ds \right) + \int_{t_0}^t q(s) \exp\left( \int_s^t p(\tau) d\tau \right) ds $$
> 
> *Cơ chế giải tích (Nhân tử tích phân)*:
> Chuyển vế: $y'(t) - p(t) y(t) \le q(t)$.
> Nhân hai vế với nhân tử tích phân dương $\mu(t) = \exp\left( -\int_{t_0}^t p(s) ds \right) > 0$:
> $$ \frac{d}{dt} \left[ y(t) \exp\left( -\int_{t_0}^t p(s) ds \right) \right] \le q(t) \exp\left( -\int_{t_0}^t p(s) ds \right) $$
> Lấy tích phân hai vế từ $t_0$ đến $t$ rồi nhân lại với $\exp\left(\int_{t_0}^t p(s) ds\right)$ ta thu được kết quả trực tiếp!

---

### 2.2. Bổ Đề Gronwall Dạng Tích Phân (Integral Form)

> [!theorem] **Bổ Đề Gronwall-Bellman Dạng Tích Phân**
> Cho $u(t)$ là hàm số liên tục không âm trên $[0, T)$, $a(t)$ là hàm liên tục không âm và $b(t) \ge 0$ là hàm liên tục.
> Nếu:
> $$ u(t) \le a(t) + \int_0^t b(s) u(s) ds \quad (\forall t \in [0, T)) $$
> thì:
> $$ u(t) \le a(t) + \int_0^t a(s) b(s) \exp\left( \int_s^t b(\tau) d\tau \right) ds $$
> 
> *Trường hợp đặc biệt quan trọng (Hằng số $a(t) \equiv C$)*:
> Nếu $a(t) = C \ge 0$ là hằng số:
> $$ u(t) \le C + \int_0^t b(s) u(s) ds \implies u(t) \le C \exp\left( \int_0^t b(s) ds \right) $$
> *Trường hợp $C = 0$*:
> Nếu $u(t) \ge 0$ thỏa mãn $u(t) \le \int_0^t b(s) u(s) ds$ với $b(s) \ge 0$, thì **bắt buộc $u(t) \equiv 0$** trên toàn bộ $[0, T)$. (Đây chính là công cụ chứng minh tính duy nhất nghiệm trong Định lý Picard-Lindelöf).

---

### 2.3. Bổ Đề Gronwall Phi Tuyến Bihari-LaSalle

Dùng khi vế phải chứa hàm phi tuyến của $u(t)$:

> [!theorem] **Định Lý Bihari-LaSalle**
> Cho $u(t) \ge 0$ khả vi và thỏa mãn:
> $$ u'(t) \le p(t) \, \omega(u(t)) $$
> trong đó $p(t) \ge 0$ liên tục, $\omega: [0, +\infty) \to [0, +\infty)$ liên tục và đồng biến ngặt với $\omega(u) > 0$ khi $u > 0$.
> Đặt hàm nguyên:
> $$ \Omega(u) = \int_{u_0}^u \frac{dr}{\omega(r)} \quad (u_0 > 0) $$
> Khi đó:
> $$ u(t) \le \Omega^{-1}\left( \Omega(u_0) + \int_{t_0}^t p(s) ds \right) $$
> trên khoảng mà đối số nằm trong miền xác định của $\Omega^{-1}$.

#### Hiện Tượng Nổ Nghiệm (Blow-up)
Xét bất đẳng thức $y'(t) \ge y(t)^{1+\alpha}$ với $\alpha > 0$ và $y(0) = y_0 > 0$:
$$ \frac{y'}{y^{1+\alpha}} \ge 1 \implies \int_{y_0}^{y(t)} \frac{dy}{y^{1+\alpha}} \ge t \implies \frac{1}{\alpha}\left( \frac{1}{y_0^\alpha} - \frac{1}{y(t)^\alpha} \right) \ge t $$
$$ \implies \frac{1}{y(t)^\alpha} \le \frac{1}{y_0^\alpha} - \alpha t $$
Khi $t \to T^* = \frac{1}{\alpha y_0^\alpha}$, mẫu số tiến về 0, buộc $y(t) \to +\infty$.
Nghiệm bị **nổ vô cùng trong thời gian hữu hạn** $T^* \le \frac{1}{\alpha y_0^\alpha}$.

---

### 2.4. Định Lý So Sánh Nghiệm Sturm Cho PTVP Tuyến Tính Cấp Hai

Xét hai phương trình vi phân dao động tự do tuyến tính cấp hai:
$$ (1): \quad y'' + Q(x) y = 0 $$
$$ (2): \quad z'' + q(x) z = 0 $$
với $Q(x), q(x)$ liên tục trên khoảng $I$.

> [!theorem] **Định Lý So Sánh Sturm (Sturm Comparison Theorem)**
> Giả sử trên khoảng $I$, ta có $Q(x) \ge q(x)$ và $Q(x) \not\equiv q(x)$.
> Nếu $z(x)$ là một nghiệm không tầm thường của $(2)$ có hai điểm không liên tiếp $x_1 < x_2$, thì mọi nghiệm không tầm thường $y(x)$ của $(1)$ **phải có ít nhất một điểm không** nằm trong khoảng mở $(x_1, x_2)$.
> 
> *Ý nghĩa vật lý & trực giác*:
> $Q(x)$ đóng vai trò là "tần số góc bình phương" $\omega^2(x)$. Khi $Q(x) \ge q(x)$, phương trình $(1)$ có tần số dao động cao hơn, do đó sóng $y(x)$ dao động nhanh hơn và các điểm cắt trục hoành (điểm không) dày đặc hơn sóng $z(x)$.

> [!theorem] **Đồng Nhất Thức Picone (Picone Identity)**
> Cho $u, v$ khả vi hai lần, $v(x) \neq 0$. Khi đó:
> $$ \frac{d}{dx} \left[ \frac{u}{v} (u' v - u v') \right] = (u')^2 - \frac{u^2}{v^2} (v')^2 + u^2 \left( -\frac{v''}{v} \right) - u u'' $$

---

### 2.5. Phương Pháp Hàm Năng Lượng Lyapunov Cho Tính Ổn Định

Xét hệ phương trình vi phân $\mathbf{x}'(t) = \mathbf{f}(\mathbf{x}(t))$ với $\mathbf{f}(\mathbf{0}) = \mathbf{0}$.
Hàm $V(\mathbf{x}) \ge 0$ được gọi là hàm Lyapunov nếu $V(\mathbf{x}) = 0 \iff \mathbf{x} = \mathbf{0}$.

> [!theorem] **Bất Đẳng Thức Lyapunov Cho Độ Ổn Định Tiệm Cận Mũ**
> Giả sử tồn tại các hằng số $c_1, c_2, c_3 > 0$ sao cho:
> 1. $c_1 \|\mathbf{x}\|^2 \le V(\mathbf{x}) \le c_2 \|\mathbf{x}\|^2$.
> 2. Đạo hàm theo quỹ đạo nghiệm thỏa mãn bất đẳng thức vi phân:
>    $$ \frac{d}{dt} V(\mathbf{x}(t)) \le -c_3 V(\mathbf{x}(t)) $$
> Khi đó theo bổ đề Gronwall:
> $$ V(\mathbf{x}(t)) \le V(\mathbf{x}(0)) e^{-c_3 t} $$
> Suy ra nghiệm suy giảm về 0 theo tốc độ hàm mũ:
> $$ \|\mathbf{x}(t)\| \le \sqrt{\frac{c_2}{c_1}} \|\mathbf{x}(0)\| e^{-\frac{c_3}{2} t} \quad (\forall t \ge 0) $$

---

## 3. THUẬT TOÁN PHÂN LOẠI & BẢNG QUY TRÌNH GIẢI

```mermaid
graph TD
    A["Bất đẳng thức vi phân cần khảo sát"] --> B{"Là cấp 1 hay cấp 2?"}
    B -- "Cấp 1 tuyến tính y' <= p t y + q t" --> C["Nhân tử tích phân: nhân exp -int p t dt"]
    C --> D["Lấy tích phân hai vế -> Bổ đề Gronwall vi phân"]
    B -- "Cấp 1 tích phân u t <= a t + int b s u s ds" --> E{"Hàm a t là hằng số C hay biến thiên?"}
    E -- "a t = C hằng số" --> F["Công thức Gronwall tích phân: u t <= C exp int b s ds"]
    E -- "a t biến thiên" --> G["Đặt v t = a t + int b u, vi phân v' = b u + a' <= b v + a'"]
    B -- "Cấp 1 phi tuyến y' <= p t omega y" --> H["Bihari-LaSalle: Phân ly biến số dy / omega y"]
    H --> I{"Tích phân phân kỳ hay hội tụ?"}
    I -- "Phân kỳ" --> I1["Nghiệm toàn cục"]
    I -- "Hội tụ" --> I2["Nổ nghiệm blow-up tại thời điểm hữu hạn T*"]
    B -- "Cấp 2 dạng dao động y'' + Q x y = 0" --> J["So sánh Sturm: So sánh với z'' + q x z = 0"]
    J --> K["Q >= q -> Khoảng cách nghiệm của y ngắn hơn của z"]
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Bổ Đề Gronwall Dạng Vi Phân Tuyến Tính
> **Đề bài**: Cho hàm số $y(x)$ khả vi liên tục trên $[0, +\infty)$ thỏa mãn:
> $$ y'(x) \le 2x y(x) + x, \qquad y(0) = 1 $$
> Tìm ước lượng chặn trên tốt nhất cho $y(x)$ với mọi $x \ge 0$.
> 
> **Lời giải**:
> 1. Viết lại bất đẳng thức vi phân dưới dạng chuẩn tắc:
>    $$ y'(x) - 2x y(x) \le x $$
> 2. Tìm nhân tử tích phân:
>    $$ \mu(x) = \exp\left( -\int_0^x 2s ds \right) = e^{-x^2} > 0 $$
> 3. Nhân cả hai vế với $\mu(x) = e^{-x^2}$:
>    $$ e^{-x^2} y'(x) - 2x e^{-x^2} y(x) \le x e^{-x^2} $$
>    Vế trái chính là đạo hàm của một tích:
>    $$ \frac{d}{dx} \left[ y(x) e^{-x^2} \right] \le x e^{-x^2} $$
> 4. Lấy tích phân hai vế từ $0$ đến $x$:
>    $$ \int_0^x \frac{d}{dt} \left[ y(t) e^{-t^2} \right] dt \le \int_0^x t e^{-t^2} dt $$
>    $$ y(x) e^{-x^2} - y(0) e^0 \le \left[ -\frac{1}{2} e^{-t^2} \right]_0^x = -\frac{1}{2} e^{-x^2} - \left(-\frac{1}{2}\right) = \frac{1}{2}(1 - e^{-x^2}) $$
> 5. Thay điều kiện ban đầu $y(0) = 1$:
>    $$ y(x) e^{-x^2} - 1 \le \frac{1}{2} - \frac{1}{2} e^{-x^2} $$
>    $$ y(x) e^{-x^2} \le \frac{3}{2} - \frac{1}{2} e^{-x^2} $$
> 6. Nhân hai vế với $e^{x^2} > 0$:
>    $$ y(x) \le \frac{3}{2} e^{x^2} - \frac{1}{2} \quad (\forall x \ge 0) $$
> 
> **Kết luận**: $y(x) \le \frac{3}{2} e^{x^2} - \frac{1}{2}$ với mọi $x \ge 0$.

---

### Ví dụ 2: Ứng Dụng Định Lý So Sánh Sturm Cho PTVP Cấp Hai
> **Đề bài**: Xét phương trình vi phân $y''(x) + (1 + x^2) y(x) = 0$ trên $[0, +\infty)$. Chứng minh rằng khoảng cách giữa hai điểm không liên tiếp bất kỳ của một nghiệm không tầm thường $y(x)$ luôn nhỏ hơn hoặc bằng $\pi$.
> 
> **Lời giải**:
> 1. Đặt $Q(x) = 1 + x^2$. Phương trình đã cho là:
>    $$ y''(x) + Q(x) y(x) = 0 $$
> 2. Chọn phương trình so sánh mẫu:
>    $$ z''(x) + q(x) z(x) = 0, \qquad \text{với } q(x) \equiv 1 $$
>    Phương trình này có hệ nghiệm cơ bản $z(x) = \sin(x - c)$ với $c \in \mathbb{R}$.
> 3. Các điểm không liên tiếp của $z(x)$:
>    Khoảng cách giữa hai điểm không liên tiếp của hàm sin mẫu là:
>    $$ (c + \pi) - c = \pi $$
> 4. So sánh hai thế số:
>    Với mọi $x \ge 0$, ta có:
>    $$ Q(x) = 1 + x^2 \ge 1 = q(x) $$
>    và $Q(x) > q(x)$ với mọi $x > 0$.
> 5. Áp dụng **Định lý So Sánh Sturm**:
>    Giả sử $x_1 < x_2$ là hai điểm không liên tiếp của $y(x)$.
>    Nếu khoảng cách $x_2 - x_1 \ge \pi$, thì trên khoảng $[x_1, x_2]$ ta có thể dựng một hàm $z(x) = \sin(x - x_1)$ có điểm không tại $x_1$ và điểm không tiếp theo tại $x_1 + \pi \le x_2$.
>    Theo định lý Sturm, giữa hai điểm không $x_1$ và $x_1 + \pi$ của $z(x)$ bắt buộc phải chứa ít nhất một điểm không của $y(x)$. Điều này mâu thuẫn với giả thiết $x_1$ và $x_2$ là hai điểm không liên tiếp của $y(x)$!
> 6. Do đó khoảng cách giữa hai điểm không liên tiếp của $y(x)$ bắt buộc phải thỏa mãn:
>    $$ x_2 - x_1 < \pi $$
> 
> **Kết luận**: Mọi cặp điểm không liên tiếp của nghiệm đều có khoảng cách nhỏ hơn $\pi$.

---

### Ví dụ 3: Đánh Giá Hiện Tượng Nổ Nghiệm (Bihari-LaSalle)
> **Đề bài**: Cho hàm số $u(t) \ge 0$ khả vi trên $[0, T)$ thỏa mãn:
> $$ u'(t) \ge u(t)^2 + 1, \qquad u(0) = 0 $$
> Chứng minh rằng khoảng tồn tại của nghiệm không thể vượt quá $\frac{\pi}{2}$ (nghiệm phải nổ vô cùng tại $T^* \le \pi/2$).
> 
> **Lời giải**:
> 1. Vì $u'(t) \ge u(t)^2 + 1 > 0$ với mọi $t \ge 0$, hàm số $u(t)$ đồng biến ngặt và $u(t)^2 + 1 > 0$.
> 2. Chia hai vế cho $u(t)^2 + 1$:
>    $$ \frac{u'(t)}{u(t)^2 + 1} \ge 1 $$
> 3. Lấy tích phân hai vế từ $0$ đến $t$:
>    $$ \int_0^t \frac{u'(s)}{u(s)^2 + 1} ds \ge \int_0^t 1 \, ds $$
>    $$ [\arctan(u(s))]_0^t \ge t $$
>    $$ \arctan(u(t)) - \arctan(u(0)) \ge t $$
> 4. Do $u(0) = 0 \implies \arctan(0) = 0$, ta có:
>    $$ \arctan(u(t)) \ge t $$
> 5. Vì hàm $\arctan(u) < \frac{\pi}{2}$ với mọi $u \in \mathbb{R}$, ta có ràng buộc:
>    $$ t \le \arctan(u(t)) < \frac{\pi}{2} $$
> 6. Khi $t \to \left(\frac{\pi}{2}\right)^-$, ta buộc phải có $\arctan(u(t)) \to \frac{\pi}{2}$, suy ra $u(t) \to +\infty$.
> 
> **Kết luận**: Nghiệm $u(t)$ không thể tồn tại toàn cục trên $[0, +\infty)$ mà bắt buộc nổ vô cùng trong thời gian hữu hạn $T^* \le \frac{\pi}{2}$.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Lỗi sai kinh điển trong Bất Đẳng Thức Vi Phân**
> - ❌ **Quên dấu âm trong nhân tử tích phân**:
>   Khi phương trình là $y' - p(t)y \le q(t)$, nhân tử tích phân đúng là $e^{-\int p(t)dt}$. Quên dấu trừ sẽ dẫn đến $\frac{d}{dt}(y e^{\int p}) = y' e^{\int p} + p y e^{\int p} \neq (y' - py)e^{\int p}$!
> - ❌ **Quên kiểm tra tính không âm của hàm trong Gronwall tích phân**:
>   Trong bất đẳng thức $u(t) \le a(t) + \int_0^t b(s)u(s)ds$, BẮT BUỘC $b(s) \ge 0$ và $u(s) \ge 0$. Nếu $b(s)$ đổi dấu âm, chiều bất đẳng thức không được bảo toàn!
> - ❌ **Nhầm lẫn chiều dao động trong Định lý So Sánh Sturm**:
>   Thế số $Q(x) \ge q(x)$ nghĩa là hàm $y(x)$ có tần số cao hơn $\implies$ **dao động nhanh hơn** $\implies$ khoảng cách giữa hai nghiệm **NGẮN HƠN** (chứ không phải dài hơn)!
> - ❌ **Áp dụng tích phân cho nghiệm đã nổ vô cùng**:
>   Khi giải các bất đẳng thức phi tuyến siêu tuyến tính, phải luôn xác định khoảng tồn tại hữu hạn $[0, T^*)$ trước khi tích phân. Tích phân vượt quá điểm nổ sẽ dẫn đến mâu thuẫn giải tích.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Bài toán**: Cho hàm số $x(t)$ khả vi liên tục trên $[0, +\infty)$ thỏa mãn điều kiện:
> $$ x'(t) \le -2 x(t) + e^{-t}, \qquad x(0) = 3 $$
> 1. Tìm công thức ước lượng chặn trên của $x(t)$ với mọi $t \ge 0$.
> 2. Chứng minh rằng $\lim_{t \to +\infty} x(t) = 0$ và tính tốc độ suy giảm của $x(t)$.
> 
> **Lời giải**:
> 1. **Tìm ước lượng chặn trên của $x(t)$**:
>    - Chuyển vế phương trình vi phân:
>      $$ x'(t) + 2 x(t) \le e^{-t} $$
>    - Nhân tử tích phân của phương trình là $\mu(t) = e^{\int_0^t 2 ds} = e^{2t} > 0$.
>    - Nhân hai vế với $e^{2t}$:
>      $$ e^{2t} x'(t) + 2 e^{2t} x(t) \le e^{2t} \cdot e^{-t} = e^t $$
>    - Nhận dạng đạo hàm của một tích ở vế trái:
>      $$ \frac{d}{dt} \left[ x(t) e^{2t} \right] \le e^t $$
>    - Lấy tích phân hai vế từ $0$ đến $t$:
>      $$ \int_0^t \frac{d}{ds} \left[ x(s) e^{2s} \right] ds \le \int_0^t e^s ds $$
>      $$ x(t) e^{2t} - x(0) e^0 \le e^t - 1 $$
>    - Thay điều kiện ban đầu $x(0) = 3$:
>      $$ x(t) e^{2t} - 3 \le e^t - 1 \implies x(t) e^{2t} \le e^t + 2 $$
>    - Nhân cả hai vế với $e^{-2t} > 0$:
>      $$ x(t) \le e^{-t} + 2 e^{-2t} \quad (\forall t \ge 0) $$
> 
> 2. **Khảo sát hành vi tiệm cận $\lim_{t \to +\infty} x(t)$**:
>    - Từ kết quả câu 1, ta có cận trên:
>      $$ x(t) \le e^{-t} + 2 e^{-2t} $$
>    - Mặt khác, xét hàm cận dưới nếu $x(t) \ge 0$:
>      Giả sử bài toán có điều kiện nghiệm không âm $x(t) \ge 0$ (hoặc đánh giá hai phía qua $|x(t)|$):
>      $$ 0 \le x(t) \le e^{-t} + 2 e^{-2t} $$
>    - Cho $t \to +\infty$:
>      $$ \lim_{t \to +\infty} (e^{-t} + 2 e^{-2t}) = 0 + 0 = 0 $$
>    - Theo nguyên lý kẹp, ta kết luận:
>      $$ \lim_{t \to +\infty} x(t) = 0 $$
>    - Tốc độ suy giảm bị chặn trên bởi $O(e^{-t})$ khi $t \to +\infty$.
> 
> **Kết luận**: $x(t) \le e^{-t} + 2 e^{-2t}$ với mọi $t \ge 0$ và $\lim_{t \to +\infty} x(t) = 0$.

---

## 7. LIÊN KẾT

- **File bài tập tương ứng**: [[Pattern-Ex-GT-Differential-Inequality]]
- **Chuyên đề PTVP Tuyến tính**: [[Pattern-GT-Linear-ODE]]
- **Chuyên đề Bất đẳng thức tích phân**: [[Pattern-GT-Integral-Inequalities]]
- **MOC Giải tích**: [[01-MOC-Giai-Tich#🟢 Nhóm 1: Trọng tâm OLP Toán SV Việt Nam (22 Patterns)]]
- **INDEX Master**: [[INDEX-Patterns#📈 Giải Tích — Cốt Lõi OLP (22 Patterns)]]
