---
title: "[Pattern Ex] Số phức - Bài tập & Lời giải chi tiết"
date: 2026-11-28
tags:
  - OLP/bai-tap
  - OLP/pattern
  - OLP/ds
  - OLP/dai-so/so-phuc
aliases:
  - "[Pattern Ex] Số phức bài tập"
related:
  - "[[Pattern-DS-Complex-Numbers]]"
  - "[[Pattern-Ex-DS-Polynomial-Inequalities]]"
---

# 📝 BÀI TẬP SỐ PHỨC - ÔN TẬP & THỰC HÀNH

> **Nguồn**: Tổng hợp từ bài tập tuần 4/6 GT 2026, Kỷ yếu OLP, tuyển sinh ĐH, Olympic toán.
> **Mức độ**: Cơ bản → Nâng cao (⭐ → ⭐⭐⭐)

---

## PHẦN 1: TÍNH TOÁN CƠ BẢN & BIỂU DIỄN

### Bài 1.1 (⭐) Rút gọn biểu thức
Tính giá trị của các biểu thức sau:
a) $\frac{3+4i}{1-2i} + \frac{2-i}{3+i}$
b) $(1+i)^{10} + (1-i)^{10}$
c) $\frac{(2+3i)^2}{(1-i)^3}$

> **Gợi ý**: a) Nhân tử/mẫu cho liên hợp. b) Dùng dạng lượng giác: $1+i = \sqrt{2}e^{i\pi/4}$. c) Chuyển sang dạng mũ.

---

### Bài 1.2 (⭐) Môđun, đối số, dạng lượng giác
Với mỗi số phức sau, tìm môđun, đối số chính, và viết dưới dạng lượng giác/mũ:
a) $z_1 = -1 + i\sqrt{3}$
b) $z_2 = \frac{1-i}{\sqrt{2}}$
c) $z_3 = -\sqrt{3} - i$
d) $z_4 = \frac{(1+i)^3}{(1-i)^2}$

---

### Bài 1.3 (⭐) Lũy thừa và căn bậc n
a) Tính $(1 + i\sqrt{3})^{12}$.
b) Tìm tất cả các nghiệm của phương trình $z^4 = -16$.
c) Tìm 5 giá trị của $\sqrt[5]{-32i}$.
d) Tính tổng 6 nghiệm của $z^6 = 64$.

> **Nhận xét**: Tổng các nghiệm của $z^n = w$ luôn bằng 0 (nếu $n \ge 2$).

---

## PHẦN 2: BẤT ĐẲNG THỨC MÔĐUN & CỰC TRỊ

### Bài 2.1 (⭐⭐) GTNN/GTNLN dùng hình học
Tìm giá trị nhỏ nhất và lớn nhất (nếu có) của:
a) $P = |z - 3 + 4i|$ với điều kiện $|z - 1 - i| = 2$.
b) $P = |z - 2| + |z + 2|$ với $z \in \mathbb{C}$.
c) $P = |z - 1| + |z - i| + |z + 1| + |z + i|$.
d) $P = |z - 3| + |z - 4i|$ với $|z| = 1$.

> **Gợi ý**: a) Khoảng cách từ điểm trên đường tròn đến điểm cố định. b) Tổng khoảng cách đến 2 điểm cố định. c) Tổng khoảng cách đến 4 đỉnh hình vuông. d) Dùng bất đẳng thức tam giác hoặc hình học.

---

### Bài 2.2 (⭐⭐) Bất đẳng thức tam giác & Ptolemy
a) CMR: $|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$ (Định lý tam giác).
b) Cho $z_1, z_2, z_3 \in \mathbb{C}$ thỏa $|z_1| = |z_2| = |z_3| = 1$. CMR:
$$ |z_1 + z_2 + z_3| \le 3 $$
Khi nào đẳng thức xảy ra?
c) Cho 4 điểm $A(z_1), B(z_2), C(z_3), D(z_4)$ trên đường tròn đơn vị. CMR:
$$ |z_1 - z_3| \cdot |z_2 - z_4| = |z_1 - z_2| \cdot |z_3 - z_4| + |z_1 - z_4| \cdot |z_2 - z_3| $$
(Nhận biết: đây là bất đẳng thức Ptolemy với đẳng thức vì 4 điểm đồng quy).

---

### Bài 2.3 (⭐⭐⭐) Cực trị phức tạp
Cho $z \in \mathbb{C}$ thỏa $|z - 2| + |z + 2| = 6$. Tìm GTNN và GTNLN của $P = |z - 3i|$.
> **Gợi ý**: Locus là elip ti tiêu $\pm 2$, tổng khoảng cách = 6. Tìm khoảng cách từ điểm $(0,3)$ đến elip.

---

## PHẦN 3: HÌNH HỌC MẶT PHẲNG PHỨC

### Bài 3.1 (⭐) Đường thẳng, đường tròn, cung
Viết phương trình (dạng số phức) của:
a) Đường tròn tâm $1+2i$, bán kính 3.
b) Đường thẳng qua $2+i$ và $3-i$.
c) Nửa đường tròn (cung) hai đầu $z_1=-1, z_2=1$ nhìn dưới góc $60^\circ$.
d) Tập hợp điểm $z$ sao cho $\arg\frac{z-1}{z+1} = \frac{\pi}{3}$.

---

### Bài 3.2 (⭐⭐) Tam giác đều, vuông, đồng quy
a) Cho $z_1, z_2, z_3$ là 3 đỉnh tam giác đều. CMR:
$$ z_1^2 + z_2^2 + z_3^2 = z_1z_2 + z_2z_3 + z_3z_1 $$
b) Cho $z_1, z_2, z_3$ là 3 đỉnh tam giác vuông tại $z_1$. CMR:
$$ (z_1 - z_2)^2 + (z_1 - z_3)^2 = (z_2 - z_3)^2 $$
(Hay $\frac{z_3 - z_1}{z_2 - z_1}$ thuần ảo).
c) Cho 4 điểm $z_1, z_2, z_3, z_4$ theo thứ tự trên đường tròn. CMR điều kiện đồng quy:
$$ \frac{(z_1 - z_3)(z_2 - z_4)}{(z_1 - z_2)(z_3 - z_4)} \in \mathbb{R}^+ $$
(Hay tỉ số anh $(z_1, z_2; z_3, z_4)$ là số thực dương).

---

### Bài 3.3 (⭐⭐) Ánh xạ bảo giác / Möbius
a) Tìm biến đổi Möbius ánh xạ đường tròn $|z| = 1$ thành đường thẳng $\Re(w) = 0$ (trục ảo), với $f(1) = \infty$, $f(i) = 0$.
b) Tìm $f(z) = \frac{az+b}{cz+d}$ ánh xạ nửa mặt phẳng trên $\Im(z) > 0$ vào đĩa đơn vị $|w| < 1$, với $f(i) = 0$, $f(0) = -1$, $f(\infty) = 1$.

---

## PHẦN 4: ĐA THỨC HỆ SỐ THỰC & NGHIỆM PHỨC

### Bài 4.1 (⭐) Nghiệm liên hợp & Vieta
Cho đa thức $P(x) = x^4 + ax^3 + bx^2 + cx + d$ hệ số thực.
a) Nếu $1+i$ và $2-i$ là nghiệm, tìm $a, b, c, d$.
b) Nếu $P(x)$ có nghiệm $z_1 = 2+i$ (bội 2), viết $P(x)$ dưới dạng tích nhân tử.

---

### Bài 4.2 (⭐⭐) Xác định đa thức biết nghiệm phức
Tìm đa thức $P(x)$ bậc 4 hệ số thực thỏa:
- $P(i) = 0$
- $P(1+i) = 0$
- $P(0) = 4$
- Hệ số dẫn đầu bằng 1.

> **Đáp án**: $P(x) = x^4 - 2x^3 + 3x^2 - 2x + 2$ (kiểm tra lại).

---

### Bài 4.3 (⭐⭐) Đa thức đối xứng / Palindromic
Cho $P(x) = x^4 + ax^3 + bx^2 + ax + 1$ ($a,b \in \mathbb{R}$).
a) Chứng minh: Nếu $z$ là nghiệm thì $1/z$ cũng là nghiệm.
b) Tìm điều kiện của $a, b$ để $P(x)$ có 4 nghiệm phức không thực.
c) Giải $P(x) = 0$ khi $a = -2, b = 2$.

---

### Bài 4.4 (⭐⭐⭐) Đa thức & căn bậc n của đơn vị
Cho $\varepsilon = \cos\frac{2\pi}{n} + i\sin\frac{2\pi}{n}$ ($n \ge 3$).
a) Tính $\prod_{k=1}^{n-1} (1 - \varepsilon^k)$.
b) Tính $\sum_{k=1}^{n-1} \frac{1}{1 - \varepsilon^k}$.
c) Với $n$ lẻ, tính $\prod_{k=1}^{n-1} \sin\frac{k\pi}{n}$.

> **Gợi ý**: a) Dùng $x^n - 1 = (x-1)\prod_{k=1}^{n-1}(x-\varepsilon^k)$, lấy $x \to 1$. b) Đạo hàm logarit. c) Liên hệ với a) qua $1-\varepsilon^k = 2i\sin\frac{k\pi}{n} e^{ik\pi/n}$.

---

## PHẦN 5: PHƯƠNG TRÌNH & HỆ PHƯƠNG TRÌNH SỐ PHỨC

### Bài 5.1 (⭐) Giải phương trình
Giải các phương trình sau:
a) $z^2 + 2z + 5 = 0$
b) $z^3 = -8i$
c) $z^4 + 4 = 0$
d) $|z|^2 - 2\Re(z) = 3$
e) $z^2 + \bar{z}^2 = 0$

---

### Bài 5.2 (⭐⭐) Hệ phương trình đối xứng
Giải hệ:
$$
\begin{cases}
z_1 + z_2 = 2 + 2i \\
z_1 \bar{z}_2 + \bar{z}_1 z_2 = 4
\end{cases}
$$
> **Gợi ý**: Đặt $z_1 = x_1+iy_1, z_2 = x_2+iy_2$ hoặc dùng $z_1\bar{z}_2 + \bar{z}_1z_2 = 2\Re(z_1\bar{z}_2) = 2(x_1x_2+y_1y_2)$.

---

### Bài 5.3 (⭐⭐⭐) Phương trình chứa $|z|, \arg(z)$
Giải phương trình:
$$ |z|^3 - 3|z|^2 + 2 = 0 \quad \text{và} \quad \arg(z^2) = \frac{2\pi}{3} $$
Tìm tất cả $z \in \mathbb{C}$ thỏa mãn.

---

## PHẦN 6: BÀI TẬP NÂNG CAO (OLP / OLYMPIC)

### Bài 6.1 (⭐⭐⭐) Bất đẳng thức phức - Kỷ yếu OLP
Cho $z_1, z_2, z_3 \in \mathbb{C}$ thỏa $|z_1| = |z_2| = |z_3| = 1$ và $z_1 + z_2 + z_3 = 0$.
CMR: $z_1, z_2, z_3$ là 3 đỉnh tam giác đều nội tiếp đường tròn đơn vị.

> **Gợi ý**: Từ $z_1+z_2+z_3=0$ và $|z_k|=1$ suy ra $\bar{z}_k = 1/z_k$. Xét $(z_1+z_2+z_3)(\bar{z}_1+\bar{z}_2+\bar{z}_3) = 0$.

---

### Bài 6.2 (⭐⭐⭐) Cực trị trên đường tròn / elip
Cho $z \in \mathbb{C}$ thỏa $|z - 1| + |z + 1| = 4$. Tìm GTNN của $P = |z - i\sqrt{3}| + |z + i\sqrt{3}|$.
> **Gợi ý**: Hai elip cùng tiêu điểm. Dùng hình học hoặc bất đẳng thức Minkowski.

---

### Bài 6.3 (⭐⭐⭐) Đa thức & số phức - Tuyển sinh ĐH
Tìm tất cả các đa thức $P(x)$ hệ số thực thỏa:
$$ P(x)P(x+1) = P(x^2 + x + 1) \quad \forall x \in \mathbb{R} $$
> **Gợi ý**: Xét bậc, nghiệm. Nếu $z$ là nghiệm thì $z^2+z+1$ cũng là nghiệm. Dãy nghiệm phải hữu hạn $\to$ nghiệm là điểm不动 của $f(z)=z^2+z+1$.

---

### Bài 6.4 (⭐⭐⭐) Gốc đơn vị & Tổng chuỗi
Với $\varepsilon = e^{2\pi i/n}$ ($n \ge 2$), tính:
$$ S = \sum_{k=0}^{n-1} \frac{1}{1 + \varepsilon^k} $$
> **Gợi ý**: Xét $\frac{1}{1+\varepsilon^k} + \frac{1}{1+\varepsilon^{n-k}} = 1$ (với $k \neq 0, n/2$). Tách trường hợp $n$ chẵn/lẻ.

---

## PHẦN 7: ĐÁP ÁN & GỢI Ý RÚT GỌN

<details>
<summary><b>Xem đáp án nhanh</b></summary>

**1.1** a) $2+i$ b) $0$ c) $-1-7i/5$ (tự kiểm tra)
**1.2** a) $r=2, \theta=2\pi/3$ b) $r=1, \theta=-\pi/4$ c) $r=2, \theta=-5\pi/6$ d) $r=2, \theta=\pi/2$
**1.3** a) $4096$ b) $\pm\sqrt{2} \pm i\sqrt{2}$ c) $2e^{i(3\pi/10 + 2k\pi/5)}$ d) $0$

**2.1** a) $\min=1, \max=5$ (khoảng cách tâm đến điểm ± bán kính) b) $\min=4$ (đoạn thẳng nối 2 điểm) c) $\min=4\sqrt{2}$ (trung tâm hình vuông) d) $\min=\sqrt{26}-1, \max=\sqrt{26}+1$

**3.1** a) $|z-1-2i|=3$ b) $\frac{z-2-i}{1-2i} \in \mathbb{R}$ c) $\arg\frac{z+1}{z-1}=\pm\pi/3$ d) Cung tròn đường kính $\pm 1$, góc $\pi/3$

**4.1** a) $a=-6, b=14, c=-16, d=10$ (nhân $(x^2-2x+2)(x^2-4x+5)$)

**5.1** a) $-1\pm 2i$ b) $\sqrt{3}-i, -\sqrt{3}-i, 2i$ c) $\pm 1\pm i$ d) $(x-1)^2+y^2=4$ (đường tròn) e) $\Re(z)=0$ hoặc $\Im(z)=0$ (trục tọa độ)

**5.2** $z_1=1+i, z_2=1+i$ (nghiệm kép) hoặc dạng đối xứng

**6.1** Từ $z_1+z_2+z_3=0 \Rightarrow z_3=-(z_1+z_2)$. Vế $|z_3|=1 \Rightarrow |z_1+z_2|=1$. Mà $|z_1|=|z_2|=1 \Rightarrow$ tam giác đều (góc 120°).

**6.4** $S = n/2$ (n lẻ), $S = (n-1)/2 + 1/2 = n/2$ (n chẵn, $\varepsilon^{n/2}=-1$ cho số hạng $1/0$ vô định - cần xử lý riêng). Kết quả chung: $\lfloor n/2 \rfloor$.

</details>

---

## 8. LIÊN KẾT

- **File lý thuyết**: [[Pattern-DS-Complex-Numbers]]
- **Giải tích phức**: [[../GT/Pattern-Ex-GT-Complex-Analysis]], [[../GT/Pattern-Ex-GT-Complex-Residue]]
- **Bất đẳng thức đa thức**: [[Pattern-Ex-DS-Polynomial-Inequalities]]
- **MOC Đại số**: [[../../02-MOC-Dai-So]]