---
tags:
  - discrete-math
  - cheat-sheet
  - exam-prep
---

# Sổ tay ôn thi — Toán rời rạc (`MAT1101`)

> [!abstract] Mục đích sổ tay
> Bảng tra cứu công thức cốt lõi `MAT1101`: Phủ định lượng tử, Euclid/CRT, Tính chất Quan hệ & Poset, 4 mô hình Đếm + Bù–Trừ + Truy hồi, Euler/Hamilton/Phẳng, Bìa Karnaugh & Top 8 bẫy thi.

← Quay lại [[MOC - Toán rời rạc]] | Luyện tập → [[Bài tập tiêu biểu - Toán rời rạc]]

---

## 1. Logic, Số học & Quan hệ

- **Kéo theo & Phản đảo:** $p \Rightarrow q \equiv \neg p \lor q \equiv \neg q \Rightarrow \neg p$.
- **Phủ định lượng tử:** $\neg \forall x \, P(x) \equiv \exists x \, \neg P(x)$; $\;\neg \exists x \, P(x) \equiv \forall x \, \neg P(x)$.
- **Nghịch đảo modulo:** giải $sa + tm = 1$ (Euclid mở rộng) $\implies a^{-1} \equiv s \pmod m$.
- **CRT:** $x \equiv \sum a_i M_i y_i \pmod M$ với $M_i = M/m_i$, $y_i = M_i^{-1} \bmod m_i$.
- **Phân biệt 2 loại Quan hệ (đều có Phản xạ + Bắc cầu):**
  - **Tương đương:** thêm **Đối xứng** $\implies$ chia thành các lớp tương đương rời nhau.
  - **Thứ tự bộ phận (Poset):** thêm **Phản đối xứng** $\implies$ vẽ biểu đồ Hasse.

---

## 2. Tổ hợp đếm & Hệ thức truy hồi

- **4 mô hình chọn $k$ từ $n$:**
  - Thứ tự, không lặp: $P(n, k) = \frac{n!}{(n-k)!}$ \| Có lặp: $n^k$.
  - Không thứ tự, không lặp: $\binom{n}{k}$ \| Có lặp (Chia kẹo Euler $\sum x_i = k, x_i \ge 0$): $\binom{n+k-1}{k}$.
- **Mất thứ tự hoàn toàn:** $D_n = n! \sum_{k=0}^n \frac{(-1)^k}{k!} \approx \frac{n!}{e}$ ($D_1=0, D_2=1, D_3=2, D_4=9$).
- **Dirichlet:** $N$ chim, $k$ chuồng $\implies$ có chuồng chứa ít nhất $\lceil N/k \rceil$ chim.
- **Truy hồi thuần nhất:** nghiệm bội $m$ bằng $r$ đóng góp $(\alpha_0 + \alpha_1 n + \dots + \alpha_{m-1} n^{m-1}) r^n$.

---

## 3. Đồ thị & Đại số Boolean

- **Bắt tay:** $\sum \deg(v) = 2|E| \implies$ số đỉnh bậc lẻ luôn **chẵn**.
- **Đồ thị 2 phía $\iff$** không có chu trình độ dài **lẻ**.
- **Euler (mọi cạnh):** Chu trình $\iff$ mọi đỉnh bậc chẵn; Đường đi $\iff$ có $0$ hoặc $2$ đỉnh bậc lẻ.
- **Đồ thị phẳng liên thông:** $v - e + f = 2$; $e \le 3v - 6$; nếu không tam giác thì $e \le 2v - 4$; không phẳng $\iff$ chứa $K_5$ hoặc $K_{3,3}$.
- **Cây $n$ đỉnh:** liên thông + $n-1$ cạnh + không chu trình.
- **Bìa K-map:** cột/hàng theo thứ tự Gray **`00, 01, 11, 10`**, khoanh hình chữ nhật kích thước $2^k$ lớn nhất có thể, nhớ **cuộn 4 mép** và 4 góc!

---

## 4. Top 8 bẫy thi Toán rời rạc

1. **Nhầm `Đối xứng` và `Phản đối xứng` là phủ định của nhau:** quan hệ `=` vừa đối xứng vừa phản đối xứng!
2. **Đổi sai thứ tự lượng tử:** $\forall x \exists y$ không tương đương $\exists y \forall x$.
3. **Nhầm $n$ và $k$ trong Chia kẹo Euler:** số nghiệm không âm của $x_1 + \dots + x_n = k$ là $\binom{n + k - 1}{k}$ (hoặc $\binom{n+k-1}{n-1}$), cẩn thận khi đề yêu cầu $x_i \ge 1$!
4. **Quên điều kiện liên thông khi xét Đồ thị Euler:** đồ thị cô lập vài đỉnh vẫn có bậc chẵn ($0$) nhưng muốn có chu trình Euler đi qua mọi cạnh thì tất cả các cạnh phải nằm trong **cùng 1 thành phần liên thông**!
5. **Dùng nhầm $e \le 3v - 6$ cho đồ thị không có tam giác như $K_{3,3}$:** $K_{3,3}$ có $v=6, e=9 \le 12$ vẫn thỏa $3v-6$, phải dùng $e \le 2v - 4 = 8 < 9$ mới chứng minh được không phẳng!
6. **Quên hệ số đa thức bậc $m-1$ khi PT đặc trưng có nghiệm bội** trong hệ thức truy hồi.
7. **Viết nhầm thứ tự cột `10` trước `11` trong Bìa Karnaugh:** luôn nhớ thứ tự Gray **`00, 01, 11, 10`**.
8. **Nhầm Minterm và Maxterm:** Minterm gán bit `0` thành phủ định $\bar{x}$; Maxterm gán bit `1` thành phủ định $\bar{x}$!
