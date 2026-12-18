---
tags:
  - discrete-math
  - boolean-algebra
  - karnaugh-map
  - logic-circuits
---

# Chương 5 — Đại số Boolean & Tối thiểu hóa Hàm logic

> [!abstract] Mục tiêu chương 5
> - Nắm các đồng nhất thức Đại số Boolean trên $\{0, 1\}$.
> - Biểu diễn mọi hàm Boolean dưới dạng **DNF chính tắc (Tổng các Minterm)** và **CNF chính tắc (Tích các Maxterm)**.
> - Thành thạo rút gọn hàm Boolean bằng **Bìa Karnaugh (K-map 2–4 biến)** và nắm tư tưởng **Quine–McCluskey**.
> - Nhận biết các cổng logic cơ bản (`AND, OR, NOT, NAND, NOR, XOR`) và tính **Đầy đủ hàm (Functional Completeness)**.

← Trước đó: [[Chương 4 - Lý thuyết Đồ thị và Cây]] | Tiếp theo → [[Chương 6 - Văn phạm, Automat hữu hạn, Tập chính quy và Máy Turing]]

---

## 1. Đại số Boolean & Các đồng nhất thức

Trên tập $\mathbb{B} = \{0, 1\}$ với phép cộng logic $+ \; (\text{OR})$, nhân logic $\cdot \; (\text{AND})$ và bù $\bar{x} \; (\text{NOT})$:
- **Luật Nuốt (Absorption):** $x + x\cdot y = x$ và $x \cdot (x + y) = x$.
- **Luật De Morgan:** $\overline{x + y} = \bar{x} \cdot \bar{y}$ và $\overline{x \cdot y} = \bar{x} + \bar{y}$.
- **Nguyên lý đối ngẫu (Duality):** đổi $+$ thành $\cdot$, $\cdot$ thành $+$, $0$ thành $1$, $1$ thành $0$ luôn giữ nguyên tính đúng của đồng nhất thức.
- **Số lượng hàm Boolean $n$ biến:** $2^{2^n}$ (vd $n = 2 \implies 16$ hàm; $n = 3 \implies 256$ hàm).

---

## 2. Dạng chuẩn chính tắc: Minterm & Maxterm

- **Minterm (Tiểu hạng $m_i$):** tích của tất cả $n$ biến (mỗi biến ở dạng $x_k$ nếu bit là `1`, hoặc $\bar{x}_k$ nếu bit là `0`). Minterm chỉ bằng `1` tại **đúng 1 dòng** trong bảng chân lý.
  - **Tổng các tích chính tắc (SOP / DNF):** lấy **Tổng ($+$)** các Minterm ứng với những dòng có $f = 1$, ký hiệu $\sum m(\dots)$.
- **Maxterm (Đại hạng $M_i$):** tổng của tất cả $n$ biến (bit `0` viết $x_k$, bit `1` viết $\bar{x}_k$). Maxterm chỉ bằng `0` tại **đúng 1 dòng**.
  - **Tích các tổng chính tắc (POS / CNF):** lấy **Tích ($\cdot$)** các Maxterm ứng với dòng có $f = 0$, ký hiệu $\prod M(\dots)$.

---

## 3. Tối thiểu hóa hàm Boolean bằng Bìa Karnaugh (K-map)

![[viz_trr_kmap.png]]
*Minh họa Bìa Karnaugh 4 biến (mã Gray `00-01-11-10`) với kỹ thuật khoanh nhóm 4 ô và nhóm 2 ô để rút gọn hàm Boolean.*

### 3.1. Nguyên tắc đánh chỉ số Gray & Khoanh nhóm
1. Các hàng/cột đánh theo **Mã Gray** (`00, 01, 11, 10`) sao cho hai ô kề nhau (kể cả **cuộn mép trái–phải** và **trên–dưới**) chỉ khác nhau **đúng 1 bit**!
2. Chỉ khoanh các hình chữ nhật gồm **$2^k$ ô số `1`** ($1, 2, 4, 8, 16$ ô) có kích thước **lớn nhất có thể** (**Prime Implicants**).
3. Bắt buộc chọn trước các **Essential Prime Implicants** (nhóm duy nhất bao phủ được một ô `1` nào đó) rồi chọn tối thiểu các nhóm còn lại để phủ hết tất cả ô `1`.
4. **Ô tùy chọn (`d` / Don't Care):** có thể coi là `1` nếu giúp mở rộng nhóm lớn hơn, hoặc `0` nếu không cần.

| K-map 4 biến $f(w,x,y,z)$ | `yz = 00` | `yz = 01` | `yz = 11` | `yz = 10` |
|---|---|---|---|---|
| **`wx = 00`** | $m_0$ | $m_1$ | $m_3$ | $m_2$ |
| **`wx = 01`** | $m_4$ | $m_5$ | $m_7$ | $m_6$ |
| **`wx = 11`** | $m_{12}$ | $m_{13}$ | $m_{15}$ | $m_{14}$ |
| **`wx = 10`** | $m_8$ | $m_9$ | $m_{11}$ | $m_{10}$ |

- **Phương pháp Quine–McCluskey (Tabulation):** dùng khi số biến $n \ge 5$ (thuật toán hóa được trên máy tính bằng cách nhóm Minterm theo số bit `1`, gộp cặp khác 1 bit tìm tất cả Prime Implicants, rồi lập bảng phủ).

---

## 4. Cổng logic, Tập đầy đủ hàm & Thiết kế mạch số (`UET.MAT1057`)

- **Tập đầy đủ hàm (Functionally Complete):** tập cổng đủ để biểu diễn mọi hàm Boolean bất kỳ:
  - `{AND, OR, NOT}` đầy đủ; `{AND, NOT}` và `{OR, NOT}` đều đầy đủ (nhờ De Morgan).
  - **`{NAND}` đứng một mình cũng đầy đủ**! (`NOT(x) = x NAND x`, `AND = NOT(NAND)`).
  - **`{NOR}` đứng một mình cũng đầy đủ**!
- **Các mạch logic tổ hợp kinh điển hay ra thi:**
  - *Mạch biểu quyết đa số 3 người ($x, y, z$):* $F(x, y, z) = xy + yz + zx$.
  - *Bộ bán cộng (Half Adder — cộng 2 bit $x, y$ không có nhớ vào):*
    - Bit tổng (Sum): $S = x \oplus y = x\bar{y} + \bar{x}y$.
    - Bit nhớ ra (Carry): $C = x \cdot y$.
  - *Bộ cộng toàn phần (Full Adder — cộng $x, y$ và nhớ vào $c_i$):*
    - $S = x \oplus y \oplus c_i$;
    - $c_{i+1} = xy + x c_i + y c_i = xy + c_i (x \oplus y)$.

---

## Câu hỏi tự kiểm tra nhanh

1. Cho hàm $f(x, y, z) = \sum m(1, 3, 5, 7)$. Hãy rút gọn $f$ bằng đại số Boolean và kiểm tra lại bằng bìa Karnaugh 3 biến.
2. Cho hàm 4 biến $f(w, x, y, z) = \sum m(0, 2, 5, 7, 8, 10, 13, 15)$. Hãy vẽ bìa K-map 4 biến và tìm dạng SOP tối tiểu.
3. Chứng minh cổng **NAND** có tính đầy đủ hàm bằng cách biểu diễn `NOT(x)`, `AND(x, y)` và `OR(x, y)` chỉ bằng cổng `NAND`.
