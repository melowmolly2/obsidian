---
tags:
  - probability-statistics
  - probability
  - bayes
  - conditional-probability
  - week-05
---

# Chương 3 - Nền tảng Xác suất và Định lý Bayes

Quay lại: [[MOC - Xác suất thống kê]] | Trước: [[Chương 2 - Tương quan và Hồi quy tuyến tính mô tả]] | Tiếp theo: [[Chương 4 - Biến ngẫu nhiên, Phân phối thông dụng và Định lý giới hạn]] | Nguồn: `week05.pdf`, `problem_set_05.pdf`

> [!abstract] Mục tiêu chương 3 (Tuần 05)
> Xây dựng nền tảng toán học cho xác suất: không gian mẫu $\Omega$, tiên đề Kolmogorov, quy tắc cộng/nhân, xác suất có điều kiện, phân biệt **xung khắc** vs **độc lập**, công thức **xác suất toàn phần** và **Định lý Bayes**.

---

## 1. Không gian mẫu, Biến cố & Các tiên đề xác suất

### 1.1. Không gian mẫu & Biến cố
- **Phép thử ngẫu nhiên**: quá trình cho kết quả không đoán trước chắc chắn được.
- **Không gian mẫu ($\Omega$)**: tập hợp tất cả các kết quả có thể có (outcomes).
- **Biến cố (Event)**: một tập con $A \subseteq \Omega$.
- Các phép toán tập hợp:
  - Phần bù: $\bar{A}$ hoặc $A^c = \Omega \setminus A$ ($A$ không xảy ra).
  - Hợp: $A \cup B$ (ít nhất 1 trong 2 xảy ra).
  - Giao: $A \cap B$ (cả 2 cùng xảy ra).
  - Hiệu: $A \setminus B = A \cap B^c$ ($A$ xảy ra nhưng $B$ không xảy ra).
  - **Xung khắc (Mutually exclusive / Disjoint)**: $A \cap B = \emptyset$ (không thể cùng xảy ra).

### 1.2. Ba tiên đề Kolmogorov & Hệ quả
Hàm xác suất $P$ gán cho mỗi biến cố $A$ một số thực $P(A)$ thỏa:
1. **Không âm**: $P(A) \ge 0$ với mọi $A$.
2. **Chuẩn hóa**: $P(\Omega) = 1$.
3. **Cộng tính**: Nếu $A_1, A_2, \dots$ đôi một xung khắc ($A_i \cap A_j = \emptyset \;\forall i \neq j$) thì:
   $$P\left(\bigcup_i A_i\right) = \sum_i P(A_i)$$

**Hệ quả tính toán nhanh**:
- $P(A^c) = 1 - P(A)$ và $0 \le P(A) \le 1$.
- **Quy tắc cộng tổng quát**:
  $$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$
  *(Cho 3 biến cố: $P(A \cup B \cup C) = P(A)+P(B)+P(C) - P(AB) - P(BC) - P(AC) + P(ABC)$).*
- **Luật De Morgan** (rất hay dùng khi tính *"ít nhất một..."*):
  $$(A \cup B)^c = A^c \cap B^c, \qquad (A \cap B)^c = A^c \cup B^c$$

---

## 2. Xác suất có điều kiện, Quy tắc nhân & Tính độc lập

### 2.1. Xác suất có điều kiện & Quy tắc nhân
Với $P(B) > 0$, xác suất của $A$ biết $B$ đã xảy ra:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$
Từ đó suy ra **Quy tắc nhân (Multiplication Rule)**:
$$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A)$$
Mở rộng (Quy tắc dây chuyền): $P(A \cap B \cap C) = P(A)\,P(B\mid A)\,P(C \mid A \cap B)$.

### 2.2. Tính độc lập (Independence)
Hai biến cố $A, B$ là **độc lập** nếu việc biết $B$ xảy ra không làm thay đổi xác suất của $A$:
$$P(A \cap B) = P(A)\,P(B) \iff P(A \mid B) = P(A) \;\; (\text{với } P(B) > 0)$$

> [!warning] Cạm bẫy lớn nhất Chương 3: Xung khắc $\neq$ Độc lập!
> - **Xung khắc**: $A \cap B = \emptyset \implies P(A \cap B) = 0$. Nếu $P(A) > 0, P(B) > 0$ thì $P(A)P(B) > 0 \neq 0$, do đó **hai biến cố xung khắc (có xác suất $>0$) KHÔNG BAO GIỜ độc lập!**
> - *Giải thích trực giác*: Nếu $A$ và $B$ xung khắc, biết $B$ xảy ra thì chắc chắn $A$ không xảy ra ($P(A \mid B) = 0 \neq P(A)$) — tức là phụ thuộc nhau tuyệt đối!
> - **Lưu ý vụ án Sally Clark**: Áp dụng $P(A \cap B) = P(A)P(B)$ cho hai trường hợp SIDS trong cùng một gia đình là sai lầm nghiêm trọng vì yếu tố di truyền/môi trường chung khiến chúng **không độc lập**!

---

## 3. Công thức Xác suất toàn phần & Định lý Bayes

Giả sử $\{A_1, A_2, \dots, A_k\}$ tạo thành một **phân hoạch (partition)** của $\Omega$ (đôi một xung khắc và $\bigcup_{i=1}^k A_i = \Omega$, $P(A_i) > 0$).

### 3.1. Công thức Xác suất toàn phần (Law of Total Probability)
Với mọi biến cố $B$:
$$P(B) = \sum_{i=1}^k P(B \mid A_i)\,P(A_i)$$

### 3.2. Định lý Bayes (Bayes' Theorem)
Khi đã quan sát thấy $B$ xảy ra ($P(B) > 0$), xác suất hậu nghiệm để nguyên nhân $A_j$ thực sự xảy ra là:
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{P(B)} = \frac{P(B \mid A_j)\,P(A_j)}{\sum_{i=1}^k P(B \mid A_i)\,P(A_i)}$$

> [!tip] Hai cách giải bài toán Bayes cực ít sai sót
> 1. **Cây xác suất (Probability Tree)**: Nhánh 1 viết tiên nghiệm $P(A_i)$, nhánh 2 viết $P(B \mid A_i)$, nhân dọc nhánh để lấy $P(A_i \cap B)$, cộng các nhánh kết thúc ở $B$ để lấy mẫu số $P(B)$.
> 2. **Bảng tần số tự nhiên (10.000 hoặc 1.000 cá thể)**: Rất hiệu quả trong bài toán xét nghiệm y khoa / bộ lọc spam (Base Rate Fallacy — khi tỷ lệ bệnh gốc rất thấp, dù độ nhạy & độ đặc hiệu 95–99%, xác suất dương tính thật $P(\text{Bệnh} \mid \text{Dương tính})$ vẫn có thể khá thấp!).
