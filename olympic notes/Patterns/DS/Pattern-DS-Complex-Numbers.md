---
title: "[Pattern] Số phức - Tính chất đại số, hình học, ứng dụng đa thức & phương trình"
date: 2026-11-28
tags:
  - OLP/ly-thuyet
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/so-phuc
aliases:
  - "[Pattern] Số phức đại số"
related:
  - "[[Tong-Hop-Dang-Bai-OLP]]"
  - "[[Pattern-Ex-DS-Complex-Numbers]]"
  - "[[Pattern-GT-Complex-Analysis]]"
  - "[[Pattern-DS-Polynomial-Inequalities]]"
  - "[[Pattern-DS-Number-Theory]]"
---

# 📐 SỐ PHỨC (COMPLEX NUMBERS) - TÍNH CHẤT ĐẠI SỐ & HÌNH HỌC

> **Mục đích**: Các tính chất cơ bản, biểu thức lượng giác/mũ, căn bậc n, bất đẳng thức, hình học mặt phẳng phức, ứng dụng vào đa thức & phương trình. Pattern **cơ bản - xuất hiện liên tục** (Kỳ thi OLP, tuyển sinh ĐH, bài tập tuần 4/6 GT 2026).

---

## 1. NHẬN DẠNG (TỪ KHÓA NHẬN BIẾT)

- **Từ khóa**: Số phức $z = a + bi$, phần thực $\Re(z)$, phần ảo $\Im(z)$, môđun $|z|$, số phức liên hợp $\bar{z}$, lượng giác $r(\cos\theta + i\sin\theta)$, mũ $re^{i\theta}$, căn bậc n, gốc đơn vị $w_n = e^{2\pi i/n}$, bất đẳng thức tam giác, bất đẳng thức Ptolemy, ánh xạ Möbius
- **Điều kiện**: $z \in \mathbb{C}$, $z \neq 0$ khi chia, lấy căn, log
- **Dạng toán thường gặp**:
  - Tính toán cơ bản: cộng, trừ, nhân, chia, môđun, liên hợp
  - Chuyển đổi dạng đại số $\leftrightarrow$ lượng giác $\leftrightarrow$ mũ
  - Tìm căn bậc n của số phức, giải phương trình $z^n = w$
  - Bất đẳng thức môđun: $|z_1 + z_2| \le |z_1| + |z_2|$, $|z_1 - z_2| \ge ||z_1| - |z_2||$
  - Hình học: khoảng cách, góc, tam giác, đường tròn, đường thẳng, biến đổi bảo giác
  - Đa thức hệ số thực: nghiệm phức đi theo cặp liên hợp, định lý Vieta, phân tích thành nhân tử
  - Hệ phương trình/phương trình đối xứng dùng $z + \bar{z}, z\bar{z}$

---

## 2. CÁC CÔNG THỨC CỐT LÕI (CHEATSHEET ĐẦY ĐỦ)

### 2.1. Đại số cơ bản
| Phép toán     | Công thức                                          | Ghi chú                                                                          |                   |                       |
| ------------- | -------------------------------------------------- | -------------------------------------------------------------------------------- | ----------------- | --------------------- |
| Cộng          | $(a+bi) + (c+di) = (a+c) + (b+d)i$                 |                                                                                  |                   |                       |
| Trừ           | $(a+bi) - (c+di) = (a-c) + (b-d)i$                 |                                                                                  |                   |                       |
| Nhân          | $(a+bi)(c+di) = (ac-bd) + (ad+bc)i$                |                                                                                  |                   |                       |
| Chia          | $\frac{a+bi}{c+di} = \frac{(a+bi)(c-di)}{c^2+d^2}$ | Nhân tử & mẫu cho liên hợp mẫu                                                   |                   |                       |
| Môđun         | $                                                  | a+bi                                                                             | = \sqrt{a^2+b^2}$ | Khoảng cách đến gốc   |
| Liên hợp      | $\overline{a+bi} = a-bi$                           | $\overline{z_1+z_2}=\bar{z}_1+\bar{z}_2$, $\overline{z_1z_2}=\bar{z}_1\bar{z}_2$ |                   |                       |
| Tích liên hợp | $z\bar{z} =                                        | z                                                                                | ^2$               | Quan trọng để xóa mẫu |

### 2.2. Biểu diễn lượng giác & Mũ
Cho $z = x + iy \neq 0$:
- **Môđun**: $r = |z| = \sqrt{x^2+y^2} > 0$
- **Đối số (argument)**: $\theta = \arg(z)$ thỏa $\cos\theta = \frac{x}{r}, \sin\theta = \frac{y}{r}$, xác định modulo $2\pi$
- **Chủ đối số**: $\text{Arg}(z) \in (-\pi, \pi]$ (hoặc $[0, 2\pi)$)

$$ z = r(\cos\theta + i\sin\theta) = re^{i\theta} \quad (\text{Công thức Euler}) $$

**Quy tắc De Moivre**:
$$ z^n = r^n (\cos n\theta + i\sin n\theta) = r^n e^{in\theta}, \quad n \in \mathbb{Z} $$

**Căn bậc $n$ của $z$** ($n \in \mathbb{N}^*$):
$$ \sqrt[n]{z} = \sqrt[n]{r} \left( \cos\frac{\theta + 2k\pi}{n} + i\sin\frac{\theta + 2k\pi}{n} \right), \quad k = 0,1,\dots,n-1 $$
Có **đúng $n$ giá trị** phân biệt. Gốc đơn vị bậc $n$: $\varepsilon_k = e^{2k\pi i/n}$ ($k=0,\dots,n-1$).

### 2.3. Các bất đẳng thức kinh điển

> [!theorem] **Bất đẳng thức tam giác**
> $$ |z_1 + z_2| \le |z_1| + |z_2| $$
> **Đẳng thức** khi $z_1, z_2$ cùng chiều (tỉ lệ thực không âm): $\frac{z_1}{z_2} \in [0, +\infty)$.

> [!theorem] **Bất đẳng thức tam giác ngược**
> $$ |z_1 - z_2| \ge \big| |z_1| - |z_2| \big| $$
> **Đẳng thức** khi $z_1, z_2$ cùng chiều.

> [!theorem] **Bất đẳng thức Ptolemy (cho 4 điểm phức)**
> Với $z_1, z_2, z_3, z_4 \in \mathbb{C}$:
> $$ |z_1 - z_3| \cdot |z_2 - z_4| \le |z_1 - z_2| \cdot |z_3 - z_4| + |z_1 - z_4| \cdot |z_2 - z_3| $$
> **Đẳng thức** khi 4 điểm đồng quy (nằm trên một đường tròn hoặc đường thẳng) và theo thứ tự đúng.

> [!theorem] **Bất đẳng thức môđun tổng nhiều số**
> $$ \left| \sum_{k=1}^n z_k \right| \le \sum_{k=1}^n |z_k| $$
> $$ \left| \prod_{k=1}^n z_k \right| = \prod_{k=1}^n |z_k| $$

### 2.4. Hình học mặt phẳng phức (Gauss/Argand)

| Đối tượng                               | Phương trình / Biểu diễn                                                                                                       | Ý nghĩa                                                               |      |     |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- | ---- | --- |
| **Đường thẳng** qua $z_1, z_2$          | $\frac{z - z_1}{z_2 - z_1} \in \mathbb{R}$ hay $\frac{z - z_1}{\bar{z} - \bar{z}_1} = \frac{z_2 - z_1}{\bar{z}_2 - \bar{z}_1}$ | 3 điểm thẳng hàng $\iff$ $\frac{z_3 - z_1}{z_2 - z_1} \in \mathbb{R}$ |      |     |
| **Đường tròn** tâm $z_0$, bán kính $R$  | $                                                                                                                              | z - z_0                                                               | = R$ |     |
| **Đường tròn** đường kính $z_1, z_2$    | $\frac{z - z_1}{z - z_2} \in i\mathbb{R}$ (thuần ảo) hay $\arg\frac{z - z_1}{z - z_2} = \pm\frac{\pi}{2}$                      | Góc nội tiếp chắn nửa đường tròn = $90^\circ$                         |      |     |
| **Nửa đường tròn** (cung)               | $\arg\frac{z - z_1}{z - z_2} = \alpha$ ($0 < \alpha < \pi$)                                                                    | Cung khả thi góc $\alpha$                                             |      |     |
| **Đường phân giác góc** $z_1, z_2, z_3$ | $\arg\frac{z - z_1}{z_2 - z_1} = \frac{1}{2}\arg\frac{z_3 - z_1}{z_2 - z_1}$                                                   |                                                                       |      |     |
| **Khoảng cách** $z_1, z_2$              | $d(z_1, z_2) =                                                                                                                 | z_1 - z_2                                                             | $    |     |
| **Góc** $\angle z_1 z_0 z_2$            | $\arg\frac{z_2 - z_0}{z_1 - z_0}$ (mod $2\pi$)                                                                                 |                                                                       |      |     |

**Tam giác đều**: $z_1, z_2, z_3$ tạo tam giác đều $\iff z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1$  
$\iff \frac{z_1 - z_2}{z_3 - z_2} = e^{\pm i\pi/3}$ (quay $\pm 60^\circ$)

**Tam giác vuông** tại $z_1$: $\frac{z_3 - z_1}{z_2 - z_1} \in i\mathbb{R}$ (thuần ảo)

### 2.5. Đa thức hệ số thực & Nghiệm phức

> [!theorem] **Định lý: Nghiệm phức của đa thức hệ số thực**
> Nếu $P(x) \in \mathbb{R}[x]$ và $z_0 \in \mathbb{C}\setminus\mathbb{R}$ là nghiệm thì $\bar{z}_0$ cũng là nghiệm (cùng bội số).

**Hệ quả**: Đa thức hệ số thực phân tích thành nhân tử bậc 1 (nghiệm thực) và nhân tử bậc 2 (cặp nghiệm phức liên hợp):
$$ (x - z)(x - \bar{z}) = x^2 - 2\Re(z)x + |z|^2 \in \mathbb{R}[x] $$

> [!theorem] **Định lý Vieta mở rộng cho nghiệm phức**
> Với $P(x) = a_n x^n + \dots + a_0 = a_n \prod_{k=1}^n (x - z_k)$:
> - $\sum z_k = -\frac{a_{n-1}}{a_n}$ (tổng nghiệm)
> - $\sum_{i<j} z_i z_j = \frac{a_{n-2}}{a_n}$
> - $\prod z_k = (-1)^n \frac{a_0}{a_n}$
> Nếu hệ số thực: tổng & tích các cặp liên hợp đều là số thực.

> [!theorem] **Định lý cơ bản của Đại số (Gauss)**
> Mọi đa thức $P(z) \in \mathbb{C}[z]$ bậc $n \ge 1$ có đúng $n$ nghiệm phức (tính bội).

### 2.6. Biến đổi Möbius (Linear Fractional Transformation)
$$ f(z) = \frac{az + b}{cz + d}, \quad ad - bc \neq 0, \quad a,b,c,d \in \mathbb{C} $$
- **Tính chất**: Bảo giác (giữ góc), ánh xạ đường tròn/đường thẳng thành đường tròn/đường thẳng.
- **Khử dạng**: Mọi biến đổi Möbius là hợp thành của các phép: tịnh tiến, co giãn-quay ($z \mapsto \lambda z$), nghịch đảo ($z \mapsto 1/z$).
- **Ứng dụng**: Đưa đường tròn/đường thẳng về dạng chuẩn, giải bài toán cực trị hình học.

---

## 3. THUẬT TOÁN GIẢI CÁC DẠNG TOÁN ĐIỂN HÌNH

```mermaid
graph TD
    A[Bài toán số phức] --> B{Dạng toán?}
    B -- Tính toán, rút gọn --> C[Chuyển về dạng a+bi, dùng liên hợp xóa mẫu]
    B -- Tìm môđun, đối số --> D[Dùng công thức r=sqrt(a^2+b^2), tan θ = b/a, chú ý góc phần tư]
    B -- Lũy thừa, căn bậc n --> E[Chuyển sang dạng lượng giác/mũ, dùng De Moivre]
    B -- Giải phương trình z^n = w --> F[Viết w = re^{iθ}, nghiệm z_k = r^{1/n} e^{i(θ+2kπ)/n}]
    B -- Bất đẳng thức môđun --> G[Dùng tam giác, tam giác ngược, Ptolemy, hoặc hình học]
    B -- Hình học (điểm, đường thẳng, đường tròn) --> H[Dùng |z-z0|=R, arg, điều kiện thẳng hàng/cung]
    B -- Đa thức hệ số thực --> I[Dùng nghiệm liên hợp, Vieta, phân tích nhân tử bậc 2]
    B -- Hệ phương trình đối xứng --> J[Đặt z = x+iy hoặc dùng z+bar z, z bar z]
    C --> K[Kiểm tra đáp số]
    D --> K
    E --> K
    F --> K
    G --> K
    H --> K
    I --> K
    J --> K
```

---

## 4. VÍ DỤ MINH HỌA TOÀN DIỆN

### Ví dụ 1: Tính giá trị biểu thức chứa lũy thừa cao
> **Đề bài**: Tính $z = \left( \frac{1+i}{1-i} \right)^{2024}$.
> 
> **Giải**:
> Rút gọn phân số: $\frac{1+i}{1-i} = \frac{(1+i)^2}{1^2+1^2} = \frac{2i}{2} = i$.
> Suy ra $z = i^{2024} = (i^4)^{506} = 1^{506} = \boxed{1}$.

---

### Ví dụ 2: Giải phương trình bậc cao dùng căn bậc n
> **Đề bài**: Giải phương trình $z^6 + 1 = 0$.
> 
> **Giải**:
> $z^6 = -1 = e^{i\pi}$.
> Áp dụng công thức căn bậc 6:
> $$ z_k = e^{i\frac{\pi + 2k\pi}{6}} = e^{i\frac{(2k+1)\pi}{6}}, \quad k = 0,1,\dots,5 $$
> 6 nghiệm: $e^{i\pi/6}, e^{i\pi/2}=i, e^{i5\pi/6}, e^{i7\pi/6}, e^{i3\pi/2}=-i, e^{i11\pi/6}$.
> **Nhận xét**: Các nghiệm đối xứng qua gốc tọa độ (cặp $z$ và $-z$).

---

### Ví dụ 3: Bất đẳng thức môđun - Tìm GTNN/GTNLN
> **Đề bài**: Tìm giá trị nhỏ nhất của $P = |z - 2| + |z + 2|$ với $z \in \mathbb{C}$.
> 
> **Giải**:
> Hình học: $|z - 2|$ là khoảng cách $z$ đến $A(2,0)$, $|z + 2|$ là khoảng cách đến $B(-2,0)$.
> $P = ZA + ZB$. Theo bất đẳng thức tam giác: $ZA + ZB \ge AB = 4$.
> **Đẳng thức** khi $Z$ nằm trên đoạn thẳng $AB$ (phần thực $x \in [-2,2]$, phần ảo $y=0$).
> $\Rightarrow \min P = \boxed{4}$.

---

### Ví dụ 4: Hình học - Tam giác đều / vuông
> **Đề bài**: Cho 3 điểm $z_1, z_2, z_3$ trên mặt phẳng phức. CMR: $z_1, z_2, z_3$ là 3 đỉnh tam giác đều $\iff z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1$.
> 
> **Giải**:
> $\implies$: Tam giác đều $\iff$ quay $60^\circ$ quanh trọng tâm. Dịch chuyển gốc tọa độ về trọng tâm $G = \frac{z_1+z_2+z_3}{3}$. Khi đó $z_1+z_2+z_3=0$.
> Xét $(z_1+z_2+z_3)^2 = z_1^2+z_2^2+z_3^2 + 2(z_1z_2+z_2z_3+z_3z_1) = 0$.
> $\iff z_1^2+z_2^2+z_3^2 = -2(z_1z_2+z_2z_3+z_3z_1)$.
> Mặt khác, tam giác đều $\iff z_1^2+z_2^2+z_3^2 = z_1z_2+z_2z_3+z_3z_1$ (đồng thời hai vế bằng 0).
> 
> $\impliedby$: Giả sử đẳng thức đúng. Khi đó $\sum (z_i - z_j)^2 = 0 \iff |z_1-z_2| = |z_2-z_3| = |z_3-z_1|$.

---

### Ví dụ 5: Đa thức hệ số thực - Tìm đa thức biết nghiệm phức
> **Đề bài**: Tìm đa thức $P(x)$ bậc 4 hệ số thực, biết $P(i) = 0$, $P(1+i) = 0$ và $P(0) = 4$.
> 
> **Giải**:
> Vì hệ số thực, nghiệm $i \Rightarrow -i$ cũng là nghiệm. Nghiệm $1+i \Rightarrow 1-i$ cũng là nghiệm.
> $P(x) = a(x-i)(x+i)(x-(1+i))(x-(1-i)) = a(x^2+1)((x-1)^2+1) = a(x^2+1)(x^2-2x+2)$.
> $P(0) = a(1)(2) = 2a = 4 \Rightarrow a = 2$.
> $\Rightarrow P(x) = 2(x^2+1)(x^2-2x+2) = \boxed{2x^4 - 4x^3 + 6x^2 - 4x + 4}$.

---

### Ví dụ 6: Biến đổi Möbius - Ánh xạ đường tròn
> **Đề bài**: Tìm biến đổi Möbius $f(z)$ ánh xạ đường tròn $|z|=1$ thành đường thẳng $\Re(w) = 1$ và $f(1) = \infty$, $f(i) = 1+i$.
> 
> **Giải**:
> Vì $f(1) = \infty$, mẫu số bằng 0 tại $z=1 \Rightarrow f(z) = \frac{az+b}{z-1}$.
> $f(i) = 1+i \Rightarrow \frac{ai+b}{i-1} = 1+i \Rightarrow ai+b = (1+i)(i-1) = -2$.
> $b = -2, a = 0 \Rightarrow f(z) = \frac{-2}{z-1} = \frac{2}{1-z}$.
> Kiểm tra: $|z|=1 \Rightarrow z = e^{i\theta} \Rightarrow f(z) = \frac{2}{1-e^{i\theta}} = \frac{2}{1-\cos\theta - i\sin\theta} = \dots = 1 + i\cot\frac{\theta}{2}$.
> Phần thực luôn bằng 1 $\Rightarrow$ đúng.

---

## 5. CÁC CẠM BẪY THƯỜNG GẶP (CHECKLIST KIỂM TRA)

> [!warning] **Sai lầm thường gặp - CẦN TRÁNH**
> - ❌ **Nhầm đối số (argument)**: $\arg(z) \neq \arctan(b/a)$ khi $a < 0$. Phải xác định góc phần tư: $x>0,y>0 \to Q1$; $x<0,y>0 \to Q2$; $x<0,y<0 \to Q3$; $x>0,y<0 \to Q4$.
> - ❌ **Quên các nghiệm khi lấy căn bậc n**: $z^n = w$ có **$n$ nghiệm phân biệt**, không chỉ 1 nghiệm chính.
> - ❌ **Sai dấu khi dùng liên hợp**: $\overline{z_1/z_2} = \bar{z}_1/\bar{z}_2$ (không phải $z_1/\bar{z}_2$).
> - ❌ **Dùng bất đẳng thức tam giác sai chiều**: $|z_1 + z_2| \ge |z_1| - |z_2|$ là **sai** (phải dùng $|z_1 - z_2| \ge ||z_1| - |z_2||$).
> - ❌ **Quên điều kiện đẳng thức**: Bất đẳng thức tam giác $\iff$ cùng chiều; Ptolemy $\iff$ 4 điểm đồng quy theo thứ tự.
> - ❌ **Nhầm $z + \bar{z}$ và $z - \bar{z}$**: $z + \bar{z} = 2\Re(z) \in \mathbb{R}$, $z - \bar{z} = 2i\Im(z) \in i\mathbb{R}$.
> - ❌ **Không kiểm tra nghiệm giả khi giải phương trình**: Luôn thay nghiệm vào phương trình gốc nếu có phép bình phương, lấy môđun, biến đổi không tương đương.
> - ❌ **Quên $z \neq 0$ khi chia cho $z$ hoặc lấy $\frac{1}{z}$**: Luôn tách trường hợp $z=0$ riêng.

---

## 6. MẪU TRÌNH BÀY CHUẨN THI OLP

> **Dạng 1: Tìm GTNN/GTNLN biểu thức chứa môđun**
> 1. Viết $z = x+iy$ hoặc dùng hình học (khoảng cách).
> 2. Áp dụng bất đẳng thức tam giác / tam giác ngược / Ptolemy / Cauchy-Schwarz.
> 3. Xác định điều kiện đẳng thức xảy ra (cùng chiều, thẳng hàng, đồng quy...).
> 4. Kết luận giá trị cực trị và tập điểm đạt cực trị.

> **Dạng 2: Giải phương trình / hệ phương trình số phức**
> 1. Chuyển về dạng $z^n = w$ hoặc tách phần thực/ảo ($z=x+iy$).
> 2. Dùng công thức De Moivre / căn bậc n.
> 3. Liệt kê tất cả nghiệm (chú ý $k = 0, 1, \dots, n-1$).
> 4. Kiểm tra nghiệm (nếu có phép biến đổi không tương đương).

> **Dạng 3: Chứng minh tam giác đều / vuông / đồng quy**
> 1. Dùng điều kiện: $\frac{z_3 - z_1}{z_2 - z_1} \in \mathbb{R}$ (thẳng hàng), thuần ảo (vuông), $e^{\pm i\pi/3}$ (đều).
> 2. Hoặc dùng công thức môđun: $|z_1-z_2| = |z_2-z_3| = |z_3-z_1|$.
> 3. Rút gọn biểu thức đại số, dùng $z\bar{z}=|z|^2$.

> **Dạng 4: Đa thức hệ số thực có nghiệm phức**
> 1. Liệt kê các cặp nghiệm liên hợp.
> 2. Viết đa thức dưới dạng tích các nhân tử bậc 1 và bậc 2.
> 3. Dùng điều kiện thêm (giá trị tại một điểm, Vieta) để tìm hệ số.

---

## 7. LIÊN KẾT TÀI LIỆU

- **File bài tập tương ứng**: [[Pattern-Ex-DS-Complex-Numbers]]
- **Giải tích phức (tích phân, thặng dư)**: [[Pattern-GT-Complex-Analysis]], [[Pattern-GT-Complex-Residue]]
- **Bất đẳng thức đa thức**: [[Pattern-DS-Polynomial-Inequalities]]
- **Lý thuyết số (căn nguyên thủy, đồng dư)**: [[Pattern-DS-Number-Theory]]
- **MOC Đại số**: [[02-MOC-Dai-So#3️⃣ ĐA THỨC & TỔ HỢP (Chuyên sâu - Thường xuất hiện)]]
- **INDEX Master**: [[INDEX-Patterns#🔢 Đại Số — Cốt Lõi OLP (13 Patterns)]]