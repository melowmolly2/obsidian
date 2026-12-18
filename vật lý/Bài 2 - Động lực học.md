---
tags:
  - vat-ly-1
  - dong-luc-hoc
  - dinh-luat-newton
  - ma-sat
  - phy1095
---

# Tuần 2 — Các định luật Newton & Động lực học chất điểm (Chương 4–5)

← [[00 - Mục lục Vật lý 1]] | Công thức: [[Công thức cần nhớ]] | Bài tập trọng tâm: [[vật lý/Bài tập|Bài tập]]

---

## 1. Lực và tương tác (`4.1`)
- Lực là sự tương tác giữa hai vật thể hoặc giữa một vật thể và môi trường xung quanh nó.
- Lực là một đại lượng véc-tơ.
- Lực gây ra sự thay đổi về vận tốc khi tổng hợp lực lên vật khác $0$. Khi tổng hợp lực bằng $0$, vật giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều.
![](../Assets/Pasted%20image%2020260610170202.png)
- Lực tiếp xúc (contact forces):
  - Lực pháp tuyến ($\vec{n}$)
  - Lực ma sát ($\vec{f}$)
  - Lực căng dây ($\vec{T}$)
![](../Assets/Pasted%20image%2020260610170239.png)
- Lực tác dụng từ xa (long-range forces):
  - Lực giữa hai nam châm, lực tĩnh điện, lực hấp dẫn
- Tổng hợp lực: $\vec{R} = \vec{F}_1 + \vec{F}_2$
![](../Assets/Pasted%20image%2020260610170430.png)
- Phân tích lực: $\vec{F} = \vec{F}_x + \vec{F}_y$
![](../Assets/Pasted%20image%2020260610170454.png)

## 2. Định luật thứ nhất của Newton (`4.2`)
- Một vật không chịu tác dụng của lực (hoặc tổng hợp lực tác dụng bằng $0$) thì sẽ có vận tốc không đổi (có thể bằng $0$) và gia tốc bằng $0$.
$$\vec{F}_2 = -\vec{F}_1$$
$$\sum \vec{F} = \vec{F}_1 + \vec{F}_2 = 0 \implies \sum \vec{F} = 0$$
![](../Assets/Pasted%20image%2020260618162053.png)
![](../Assets/Pasted%20image%2020260618162100.png)

## 3. Định luật thứ hai của Newton (`4.3`)

![[viz_vl1_free_body_incline.png]]
*Giản đồ phân tích lực (Free-Body Diagram) chuẩn cho bài toán vật trượt trên mặt phẳng nghiêng có ma sát.*

$$\vec{a} = \frac{\sum \vec{F}}{m}$$
- Nếu một lực tổng hợp bên ngoài tác dụng lên một vật, vật đó sẽ gia tốc. Gia tốc của vật tỷ lệ thuận với tổng hợp lực tác dụng, tỷ lệ nghịch với khối lượng của vật.
- Phương trình $\sum \vec{F} = m\vec{a}$ là một phương trình vectơ được phân tích thành phương trình riêng cho từng thành phần của lực và thành phần tương ứng của gia tốc:
$$\sum F_x = m a_x; \quad \sum F_y = m a_y; \quad \sum F_z = m a_z$$
- Định luật II Newton chỉ đề cập đến các **ngoại lực**. Một vật không thể tự tác động lực lên chính nó để làm thay đổi chuyển động của chính nó.
- Phương trình $\sum \vec{F} = m\vec{a}$ chỉ đúng khi khối lượng $m$ không thay đổi. Với các hệ có khối lượng thay đổi (xe bồn rò rỉ, tên lửa đang phóng, toa tàu đang chất than), cần xử lý bằng dạng tổng quát theo động lượng: $\sum \vec{F} = \dfrac{d\vec{p}}{dt}$.
- Định luật II Newton chỉ đúng trong các **hệ quy chiếu quán tính**, tương tự như định luật I.

## 4. Khối lượng và trọng lượng (`4.4`)
- **Khối lượng ($m$)** mô tả quán tính của một vật (đại lượng vô hướng, không phụ thuộc vị trí). Vật có khối lượng càng lớn thì càng cần lực lớn hơn để tạo ra cùng một gia tốc.
- **Trọng lượng ($\vec{w}$)** là **lực do lực hút của Trái Đất tác dụng lên một vật**:
$$\vec{w} = m\vec{g}$$
![](../Assets/Pasted%20image%2020260618201158.png)

## 5. Định luật thứ ba của Newton (`4.5`)
- Nếu vật $A$ tác dụng một lực lên vật $B$ (lực tác dụng), thì vật $B$ cũng sẽ tác dụng một lực trở lại lên vật $A$ (phản lực):
  $$\vec{F}_{A \text{ lên } B} = -\vec{F}_{B \text{ lên } A}$$
- Hai lực này có cùng độ lớn, ngược hướng và **tác dụng lên hai vật khác nhau** $\rightarrow$ **không bao giờ triệt tiêu nhau**.
![](../Assets/Pasted%20image%2020260618201338.png)
![](../Assets/Pasted%20image%2020260618201347.png)

### Tóm tắt Chương 4
![](../Assets/Pasted%20image%2020260618201404.png)
![](../Assets/Pasted%20image%2020260618201428.png)

---

## 6. Sơ đồ vật thể tự do (FBD) & Điều kiện cân bằng (`5.1 – 5.2`)
Quy trình chuẩn khi giải mọi bài toán động lực học:
1. **Cô lập từng vật** và vẽ **Sơ đồ vật thể tự do (Free-Body Diagram — FBD)**: chỉ vẽ các **ngoại lực tác dụng LÊN vật đó** (không vẽ lực mà vật tác dụng lên vật khác, không vẽ $m\vec{a}$ như một lực thực).
2. **Chọn hệ trục tọa độ khôn ngoan:** đặt trục $Ox$ **trùng với phương gia tốc $\vec{a}$** (ví dụ: song song mặt phẳng nghiêng để $a_y = 0$).
3. **Chiếu phương trình Newton lên từng trục:**
   - *Vật cân bằng* ($\vec{a} = 0$): $\sum F_x = 0,\; \sum F_y = 0$.
   - *Vật có gia tốc*: $\sum F_x = ma_x,\; \sum F_y = ma_y$.
4. **Liên hệ hệ nhiều vật (dây không dãn, ròng rọc nhẹ không ma sát):**
   - Độ lớn gia tốc các vật nối trực tiếp bằng nhau ($a_1 = a_2 = a$).
   - Lực căng $T$ như nhau tại mọi điểm trên cùng một sợi dây nhẹ.

### Bài toán mặt phẳng nghiêng góc $\alpha$ (không có ngoại lực khác)
Chọn $Ox$ dọc theo mặt nghiêng hướng xuống, $Oy$ vuông góc mặt nghiêng hướng lên:
- Phân tích trọng lực: $w_x = mg\sin\alpha$, $w_y = -mg\cos\alpha$.
- Phản lực pháp tuyến: $n = mg\cos\alpha$ *(chú ý: **$n \ne mg$** khi có mặt nghiêng hoặc có lực kéo xiên!)*.
- Gia tốc trượt xuống khi có ma sát trượt $\mu_k$: $a_x = g(\sin\alpha - \mu_k\cos\alpha)$.

---

## 7. Lực ma sát và Lực cản chất lưu (`5.3`)

### 7.1. Ma sát nghỉ và Ma sát trượt (Ma sát khô)
| Loại ma sát | Điều kiện xuất hiện | Công thức độ lớn | Phương & Chiều |
| :--- | :--- | :--- | :--- |
| **Ma sát nghỉ ($f_s$)** | Hai bề mặt **chưa trượt** tương đối nhau | $0 \le f_s \le f_{s,\max} = \mu_s n$ | Song song mặt tiếp xúc, ngược chiều xu hướng trượt. Độ lớn tự điều chỉnh đúng bằng lực kéo cho đến ngưỡng $\mu_s n$. |
| **Ma sát trượt ($f_k$)** | Hai bề mặt **đang trượt** lên nhau | $f_k = \mu_k n$ | Song song mặt tiếp xúc, ngược chiều vận tốc trượt tương đối. Thông thường $\mu_k < \mu_s$. |
| **Ma sát lăn ($f_r$)** | Vật lăn trên bề mặt | $f_r = \mu_r n$ | Rất nhỏ so với ma sát trượt ($\mu_r \ll \mu_k$). |

- **Bẫy kinh điển:** Khi đề cho lực kéo ngang $F$ và hệ số $\mu_s, \mu_k$, **phải kiểm tra vật có trượt hay chưa** bằng cách so sánh $F$ với $f_{s,\max} = \mu_s n$:
  - Nếu $F \le \mu_s n$: vật đứng yên, $a = 0$ và $f_s = F$ *(không lấy $f_s = \mu_s n$!)*.
  - Nếu $F > \mu_s n$: vật trượt, dùng $f_k = \mu_k n$ để tính $a$.

### 7.2. Lực cản chất lưu & Vận tốc giới hạn (Terminal Speed)
- **Tốc độ thấp (dòng chảy tầng):** $f = kv \implies$ vận tốc giới hạn khi rơi trong chất lưu ($f = mg$):
  $$v_t = \frac{mg}{k}, \qquad v_y(t) = v_t\left(1 - e^{-(k/m)t}\right)$$
- **Tốc độ cao (khí động học, rơi trong không khí):** $f = Dv^2 \implies$ vận tốc giới hạn:
  $$v_t = \sqrt{\frac{mg}{D}}$$

---

## 8. Động lực học chuyển động tròn (`5.4`)

Để một vật khối lượng $m$ chuyển động trên quỹ đạo tròn bán kính $R$ với tốc độ $v$, hợp lực theo phương hướng tâm (vào tâm quỹ đạo) phải thỏa mãn:
$$\sum F_{\text{rad}} = m a_{\text{rad}} = m\frac{v^2}{R} = m\frac{4\pi^2 R}{T^2}$$
*(Lưu ý: **Lực hướng tâm không phải là một loại lực mới**, mà là tổng hợp các lực thực như lực căng dây, ma sát nghỉ, phản lực, trọng lực chiếu lên phương hướng vào tâm.)*

### 4 mô hình bài tập kinh điển
1. **Xe chạy trên đường vòng phẳng nằm ngang:** lực ma sát nghỉ đóng vai trò lực hướng tâm:
   $$f_s = m\frac{v^2}{R} \le \mu_s mg \implies v_{\max} = \sqrt{\mu_s g R}$$
2. **Đường vòng nghiêng góc $\beta$ (không cần ma sát):** thành phần ngang của phản lực $n\sin\beta$ tạo lực hướng tâm, còn $n\cos\beta = mg$:
   $$\tan\beta = \frac{v^2}{gR} \implies v = \sqrt{gR\tan\beta}$$
3. **Con lắc nón (dây dài $L$, hợp phương đứng góc $\beta$, bán kính $R = L\sin\beta$):**
   $$T\cos\beta = mg, \qquad T\sin\beta = m\frac{v^2}{R} \implies T_{\text{chu kỳ}} = 2\pi\sqrt{\frac{L\cos\beta}{g}}$$
4. **Chuyển động tròn trong mặt phẳng thẳng đứng (đỉnh & đáy vòng lượn):**
   - *Tại đáy vòng:* $n_{\text{đáy}} - mg = m\dfrac{v^2}{R} \implies n_{\text{đáy}} = m\left(g + \dfrac{v^2}{R}\right)$ *(trọng lượng biểu kiến lớn nhất)*.
   - *Tại đỉnh vòng (vật đi bên trong vòng):* $n_{\text{đỉnh}} + mg = m\dfrac{v^2}{R} \implies$ điều kiện không rơi khỏi vòng ($n_{\text{đỉnh}} \ge 0$):
     $$v_{\min} = \sqrt{gR}$$

---

## 9. Hệ quy chiếu phi quán tính & Trọng lượng biểu kiến (Bổ trợ)
Trong hệ quy chiếu chuyển động tịnh tiến có gia tốc $\vec{a}_0$ so với mặt đất, để viết Định luật II Newton cần cộng thêm **lực quán tính** $\vec{F}_{\text{qt}} = -m\vec{a}_0$:
$$\sum \vec{F}_{\text{thực}} + \vec{F}_{\text{qt}} = m\vec{a}'$$
- **Ví dụ thang máy chuyển động thẳng đứng với gia tốc $a_y$ (chiều dương hướng lên):** số chỉ của cân (phản lực $n$ — trọng lượng biểu kiến) là:
  $$n = m(g + a_y)$$
  - Tăng tốc lên hoặc chậm dần xuống ($a_y > 0$): $n > mg$ (cảm giác nặng hơn).
  - Tăng tốc xuống hoặc chậm dần lên ($a_y < 0$): $n < mg$ (cảm giác nhẹ hơn).
  - Rơi tự do ($a_y = -g$): $n = 0$ (trạng thái không trọng lượng).
