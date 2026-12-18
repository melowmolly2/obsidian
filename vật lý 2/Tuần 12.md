# Lý thuyết tuần 12 – Chương 15 (Y&F: Chương 36): Nhiễu xạ

> ← [[00 - Mục lục Vật lý 2]] | Bài tập mẫu: [[Bài tập tuần 12]] | Đề bài tập: [[Tuần 12_Bài tập trọng tâm.pdf]]

## 1. Nhiễu xạ qua một khe (Bài 1, 2, 3, 9)

![[viz_vl2_interference_diffraction.png]]
*So sánh cường độ sáng của nhiễu xạ 1 khe đơn và giao thoa 2 khe có bao nhiễu xạ (vân bị khuyết khi cực đại giao thoa trùng cực tiểu nhiễu xạ).*

**Điều kiện cực tiểu** (vân tối), với $a$ là bề rộng khe:

$$a\sin\theta = m\lambda,\qquad m=\pm1,\pm2,\dots$$

**Vị trí trên màn** (góc nhỏ, màn cách khe $R$):

$$y_m \approx \frac{m\lambda R}{a}$$

**Bề rộng vân sáng trung tâm** (khoảng cách giữa hai cực tiểu $m=\pm1$):

$$w_0 = \frac{2\lambda R}{a}$$

**Cường độ sáng:**

$$I=I_0\left[\frac{\sin(\beta/2)}{\beta/2}\right]^2,\qquad \beta=\frac{2\pi a}{\lambda}\sin\theta$$

- Cực đại phụ nằm gần trung điểm hai cực tiểu liền kề. Lấy $\beta/2 \approx (m+\tfrac12)\pi$ thì  
    $$I \approx \frac{I_0}{\pi^2\,(m+\frac12)^2}$$
- Số vân tối tối đa: $|m|<\dfrac{a}{\lambda}$, vì $|\sin\theta|\le 1$.
- Khi $\theta = 90^\circ$: $a=\lambda$ cho cực tiểu đầu tiên.

## 2. Giao thoa hai khe có xét nhiễu xạ (Bài 4, 5)

$$I=I_0\cos^2\!\left(\frac{\phi}{2}\right)\left[\frac{\sin(\beta/2)}{\beta/2}\right]^2$$

$$\phi=\frac{2\pi d}{\lambda}\sin\theta,\qquad \beta=\frac{2\pi a}{\lambda}\sin\theta$$

- **Cực đại giao thoa:** $d\sin\theta = m\lambda$
- **Cực tiểu giao thoa:** $d\sin\theta=\left(m+\tfrac12\right)\lambda$
- **Cực tiểu nhiễu xạ:** $a\sin\theta = m'\lambda$
- **Cực đại bị mất:** xảy ra khi hai điều kiện trùng góc, tức là  
    $$\frac{d}{a}=\frac{m}{m'}$$  
    Với $d=3a$, các cực đại bậc $m=3,\,6,\dots$ bị mất.
- Với góc nhỏ: $\sin\theta\approx \tan\theta \approx y/R$.
- Trong Bài 4, $I_0$ là cường độ tại tâm. Tính $\phi$ và $\beta$ riêng, rồi thay vào công thức.

## 3. Cách tử nhiễu xạ (Bài 6)

$$d\sin\theta = m\lambda,\qquad d=\frac{1}{N}\ (N: \text{số vạch trên một đơn vị dài})$$

- Đổi đơn vị: $N$ vạch/cm thì $d = 1/N$ cm.
- Bậc cực đại cao nhất: $m_{max}<\dfrac{d}{\lambda}$, và chỉ lấy phần nguyên.
- Các vân phụ gồm các bậc $m=0,\pm1,\pm2,\dots$ đến $m_{max}$, trừ hai vân bậc một đã cho.

## 4. Nhiễu xạ tia X, định luật Bragg (Bài 7)

$$2d\sin\theta = m\lambda,\qquad m=1,\,2,\,3,\dots$$

Góc $\theta$ ở đây đo **so với mặt phẳng tinh thể**, không phải so với pháp tuyến.

## 5. Nhiễu xạ qua lỗ tròn, đĩa Airy (Bài 8)

**Cực tiểu đầu tiên:**

$$\sin\theta_1 = 1{,}22\,\frac{\lambda}{D}$$

**Đường kính đĩa Airy** trên màn cách lỗ $R$:

$$d_{Airy}=2R\tan\theta_1\approx \frac{2{,}44\,\lambda R}{D}$$

## 6. Tiêu chuẩn Rayleigh và nhiếp ảnh (Bài 36.44)

**Góc phân giải nhỏ nhất:**

$$\theta_{min}=1{,}22\,\frac{\lambda}{D}$$

**Chi tiết nhỏ nhất phân giải được** trên vật cách ống kính $R$:

$$s=R\,\theta_{min}=1{,}22\,\frac{\lambda R}{D}$$

**Khẩu độ $f/N$:**

$$N=\frac{f}{D}\ \Rightarrow\ D=\frac{f}{N}$$

- $f/4{,}00$ cho $D$ lớn, nên $s$ nhỏ (phân giải tốt).
- $f/22{,}0$ cho $D$ nhỏ, nên $s$ lớn (phân giải kém hơn nhưng độ sâu trường ảnh lớn hơn).

## 7. Nhiễu xạ Fresnel (Đới cầu Fresnel) & So sánh Giao thoa – Nhiễu xạ *(Theo Slide Chương III)*

**Đới cầu Fresnel (Nhiễu xạ sóng cầu qua lỗ tròn & đĩa tròn, Ch3 p.36–41):**
Chia mặt sóng thành các đới cầu sao cho hai đới kề nhau lệch pha $\pi$ (quang lộ chênh $\lambda/2$), nên biên độ tổng hợp tại điểm quan sát $M$:
$$a_M = a_1 - a_2 + a_3 - a_4 + \dots \pm a_n$$
- **Lỗ tròn chứa $n$ đới Fresnel:**
  - $n$ **lẻ**: tâm $M$ là điểm **sáng** (sáng nhất khi $n = 1$: $I_M \approx 4I_0$).
  - $n$ **chẵn**: tâm $M$ là điểm **tối** (tối nhất khi $n = 2$).
  - Lỗ quá lớn ($n \to \infty$): $a_M \approx \dfrac{a_1}{2} \implies I_M \approx \dfrac{I_1}{4}$ (như truyền thẳng không vật cản).
- **Đĩa tròn chắn $k$ đới đầu tiên:** tâm bóng tối hình học $M$ **luôn sáng** (đốm sáng Poisson/Arago) với biên độ $a_M \approx \dfrac{a_{k+1}}{2}$.

**So sánh nhanh Giao thoa vs Nhiễu xạ (Ch3 p.51):**
- **Giao thoa:** 2+ nguồn kết hợp; bề rộng và khoảng vân sáng **đều nhau**, cường độ các vân **như nhau**, tương phản cao.
- **Nhiễu xạ:** chồng chất sóng thứ cấp từ mặt sóng bị chắn; vân trung tâm rộng gấp đôi vân phụ, cường độ giảm nhanh ra biên.

**Công thức dụng cụ quang học bổ trợ (Kính hiển vi & Kính thiên văn — Y&F C34):**
- **Kính hiển vi (ngắm chừng ở vô cực):** $M = m_1 M_2 \approx -\dfrac{L}{f_1}\cdot\dfrac{25\text{ cm}}{f_2}$ *(trong đó $L$ là độ dài quang học giữa tiêu điểm ảnh vật kính và tiêu điểm vật thị kính)*.
- **Kính thiên văn khúc xạ (ngắm chừng ở vô cực):** độ bội giác góc $M = -\dfrac{f_{\text{vật kính}}}{f_{\text{thị kính}}}$ và chiều dài ống kính $d = f_1 + f_2$.

## 8. Lưu ý khi làm bài

- Đổi đơn vị về mét: nm = $10^{-9}$ m, mm = $10^{-3}$ m.
- Chỉ dùng xấp xỉ $\sin\theta\approx\tan\theta\approx\theta$ khi góc nhỏ. Với góc lớn (như $45^\circ$, $90^\circ$), dùng $\sin\theta$ trực tiếp.
- Khi tính $\beta, \phi$ bằng $\sin(\cdot)$ hay $\cos(\cdot)$ của đại lượng này, **máy tính phải để chế độ radian**.
- Phân biệt rõ $a$ (bề rộng khe, quyết định nhiễu xạ) và $d$ (khoảng cách tâm hai khe, quyết định giao thoa).
