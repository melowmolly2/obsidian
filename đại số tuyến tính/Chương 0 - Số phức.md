---
tags:
  - linear-algebra
  - complex-numbers
  - chapter-0
---

# Chương 0 - Số phức (Complex Numbers)

Quay lại: [[MOC - Đại số tuyến tính]] | Slide gốc: [[LAchapter0_v2.pdf]]

> [!abstract] Mục tiêu chương 0
> Ôn tập và hệ thống hóa trường số phức $\mathbb{C}$, các phép toán đại số, dạng cực, công thức Euler, lũy thừa De Moivre và căn bậc $n$ — nền tảng trực tiếp để xử lý **giá trị riêng phức** và **vector riêng phức** ở [[Chương 5 - Giá trị riêng và Vector riêng]].

---

## 1. Dạng đại số & Các phép toán cơ bản

### 1.1. Định nghĩa
Một **số phức** có dạng:
$$z = a + bi \quad (a, b \in \mathbb{R},\; i^2 = -1)$$
- Phần thực: $\operatorname{Re}(z) = a$.
- Phần ảo: $\operatorname{Im}(z) = b$ (lưu ý: $\operatorname{Im}(z)$ là **số thực**, không chứa $i$).
- Hai số phức bằng nhau khi và chỉ khi phần thực bằng nhau và phần ảo bằng nhau:
  $$a + bi = c + di \iff a = c \;\text{ và }\; b = d$$

### 1.2. Các phép toán với $z = a + bi,\; w = c + di$
- **Cộng / Trừ**: $(a + bi) \pm (c + di) = (a \pm c) + (b \pm d)i$.
- **Nhân**:
  $$(a + bi)(c + di) = (ac - bd) + (ad + bc)i$$
- **Chia** (với $w \neq 0$): nhân cả tử và mẫu với số phức liên hợp $\bar{w} = c - di$:
  $$\frac{z}{w} = \frac{z\bar{w}}{w\bar{w}} = \frac{(a + bi)(c - di)}{c^2 + d^2}$$

---

## 2. Số phức liên hợp (Conjugate) & Mô-đun (Modulus)

### 2.1. Số phức liên hợp $\bar{z}$
Với $z = a + bi$, liên hợp của $z$ là:
$$\bar{z} = a - bi$$
- Hình học: $\bar{z}$ là điểm đối xứng của $z$ qua trục thực (trục hoành).
- $z\bar{z} = (a + bi)(a - bi) = a^2 + b^2 \in \mathbb{R}_{\ge 0}$.

### 2.2. Mô-đun $|z|$
$$|z| = \sqrt{a^2 + b^2} = \sqrt{z\bar{z}}$$
- Nếu $z = a \in \mathbb{R}$ thì $|z|$ chính là giá trị tuyệt đối $|a|$.

### 2.3. Các tính chất quan trọng (dùng nhiều trong chứng minh đại số tuyến tính)
Với mọi $w, z \in \mathbb{C}$ và $r \in \mathbb{R}$:
1. $\bar{z} = z \iff z \in \mathbb{R}$.
2. $\overline{w + z} = \bar{w} + \bar{z}$ và $\overline{wz} = \bar{w}\bar{z}$ và $\overline{r z} = r\bar{z}$.
3. $\overline{\left(\frac{w}{z}\right)} = \frac{\bar{w}}{\bar{z}}$ (với $z \neq 0$).
4. $|z| = |\bar{z}|$.
5. $|wz| = |w||z|$ và $\left|\frac{w}{z}\right| = \frac{|w|}{|z|}$.
6. Bất đẳng thức tam giác: $|w + z| \le |w| + |z|$.
7. Liên hệ với phần thực/ảo: $\operatorname{Re}(z) = \frac{z + \bar{z}}{2}$ và $\operatorname{Im}(z) = \frac{z - \bar{z}}{2i}$.

> [!tip] Ứng dụng trực tiếp ở Chương 5 & Chương 7
> Tính chất $\overline{A\mathbf{v}} = A\overline{\mathbf{v}}$ (khi $A$ là ma trận **thực**) suy ra ngay: nếu $\lambda$ là giá trị riêng của $A$ với vector riêng $\mathbf{v}$, thì $\bar{\lambda}$ cũng là giá trị riêng với vector riêng $\bar{\mathbf{v}}$!

---

## 3. Dạng cực, Công thức Euler & Ý nghĩa hình học

![[viz_dstt_complex_plane.png]]
*Mặt phẳng phức (Argand) minh họa phép nhân số phức tương ứng với phép quay và co giãn (trái) và 6 căn bậc 6 của đơn vị trên đường tròn đơn vị (phải).*

### 3.1. Biểu diễn trên mặt phẳng phức ($\mathbb{C}$ vs $\mathbb{R}^2$)
- Số phức $z = a + bi$ tương ứng với điểm $(a, b)$ trong mặt phẳng tọa độ (trục hoành là trục thực, trục tung là trục ảo).
- Phép cộng hai số phức tương ứng với phép cộng vector trong $\mathbb{R}^2$.
- **Điểm khác biệt cốt lõi giữa $\mathbb{C}$ và $\mathbb{R}^2$**: $\mathbb{R}^2$ chỉ có phép nhân với vô hướng thực (và tích vô hướng), còn $\mathbb{C}$ có **phép nhân và phép chia hai phần tử với nhau**, biến $\mathbb{C}$ thành một **trường** (field).

### 3.2. Dạng lượng giác (Polar Form) & Công thức Euler
Với $z = a + bi \neq 0$:
- $r = |z| = \sqrt{a^2 + b^2}$ là mô-đun.
- $\varphi = \arg(z)$ là **argument** (góc định hướng từ tia dương trục thực đến tia $Oz$, tính bằng radian; xác định sai khác $2k\pi$).
- Liên hệ tọa độ: $a = r\cos\varphi,\; b = r\sin\varphi$.

$$z = r(\cos\varphi + i\sin\varphi)$$

Sử dụng **Công thức Euler**:
$$e^{i\varphi} = \cos\varphi + i\sin\varphi$$
ta viết gọn được dạng mũ:
$$z = r e^{i\varphi}$$

### 3.3. Phép nhân và chia dưới dạng cực
Cho $z = r_1(\cos\varphi_1 + i\sin\varphi_1) = r_1 e^{i\varphi_1}$ và $w = r_2(\cos\varphi_2 + i\sin\varphi_2) = r_2 e^{i\varphi_2}$:
- **Nhân**: nhân mô-đun, cộng góc:
  $$zw = r_1 r_2 \big(\cos(\varphi_1 + \varphi_2) + i\sin(\varphi_1 + \varphi_2)\big) = r_1 r_2 e^{i(\varphi_1 + \varphi_2)}$$
- **Chia** ($w \neq 0$): chia mô-đun, trừ góc:
  $$\frac{z}{w} = \frac{r_1}{r_2}\big(\cos(\varphi_1 - \varphi_2) + i\sin(\varphi_1 - \varphi_2)\big) = \frac{r_1}{r_2} e^{i(\varphi_1 - \varphi_2)}$$

> [!important] Ý nghĩa hình học của phép nhân số phức
> Nhân một số phức $z$ với $w = r_2(\cos\vartheta + i\sin\vartheta)$ chính là **xoay** $z$ ngược chiều kim đồng hồ một góc $\vartheta$ quanh gốc $O$, rồi **co giãn** độ dài đi $r_2$ lần!
> - Đây chính xác là cơ chế đằng sau **ma trận xoay–co giãn** $\begin{bmatrix} a & -b \\ b & a \end{bmatrix}$ khi chéo hóa thực cho trị riêng phức ở [[Chương 5 - Giá trị riêng và Vector riêng]].

---

## 4. Lũy thừa (De Moivre) & Căn bậc $n$ của số phức

### 4.1. Công thức De Moivre
Với $z = r(\cos\varphi + i\sin\varphi)$ và số nguyên dương $k$:
$$z^k = r^k(\cos k\varphi + i\sin k\varphi) = r^k e^{ik\varphi}$$

### 4.2. Căn bậc $n$ của số phức
Số phức $u$ là một căn bậc $n$ của $z = r(\cos\varphi + i\sin\varphi) \neq 0$ nếu $u^n = z$. Phương trình $u^n - z = 0$ có đúng **$n$ nghiệm phân biệt**:
$$u_k = \sqrt[n]{r}\left(\cos\frac{\varphi + 2k\pi}{n} + i\sin\frac{\varphi + 2k\pi}{n}\right) = \sqrt[n]{r}\,e^{i\frac{\varphi + 2k\pi}{n}}, \quad k = 0, 1, \dots, n-1$$
- Về mặt hình học, $n$ căn bậc $n$ này là $n$ đỉnh của một **đa giác đều $n$ cạnh** nội tiếp đường tròn tâm $O$, bán kính $\sqrt[n]{r}$.

### 4.3. Căn bậc $n$ của đơn vị ($z = 1$)
Khi $z = 1 = 1(\cos 0 + i\sin 0)$, $n$ căn bậc $n$ của $1$ là:
$$\omega_k = \cos\frac{2k\pi}{n} + i\sin\frac{2k\pi}{n} = e^{i\frac{2k\pi}{n}}, \quad k = 0, 1, \dots, n-1$$

> [!example] Ví dụ nhanh
> Tìm căn bậc 4 của $z = -16$.
> - Viết dạng cực: $|-16| = 16$, góc $\varphi = \pi \implies -16 = 16(\cos\pi + i\sin\pi)$.
> - $\sqrt[4]{16} = 2$. Các góc: $\frac{\pi + 2k\pi}{4}$ với $k = 0, 1, 2, 3$, tức $\frac{\pi}{4}, \frac{3\pi}{4}, \frac{5\pi}{4}, \frac{7\pi}{4}$.
> - Kết quả: $u_0 = \sqrt{2}(1+i),\; u_1 = \sqrt{2}(-1+i),\; u_2 = \sqrt{2}(-1-i),\; u_3 = \sqrt{2}(1-i)$.

---

## ⚠️ Lỗi thường gặp cần tránh
1. **Lấy sai góc $\varphi$ khi ở góc phần tư II hoặc III**: Không được dùng máy móc $\varphi = \arctan(b/a)$ mà không xét dấu của $a = \operatorname{Re}(z)$ và $b = \operatorname{Im}(z)$. Ví dụ $z = -1 - i$ có $\frac{b}{a} = 1$, nhưng điểm nằm ở góc phần tư III nên $\varphi = -\frac{3\pi}{4}$ (hoặc $\frac{5\pi}{4}$), **không phải** $\frac{\pi}{4}$.
2. **Định nghĩa $\operatorname{Im}(z)$**: Phần ảo của $3 - 4i$ là $-4$, không phải $-4i$.
3. **Thiếu nghiệm khi khai căn**: Trong $\mathbb{C}$, phương trình $u^n = z \neq 0$ luôn có đủ $n$ nghiệm phân biệt (ứng với $k = 0, 1, \dots, n-1$).
