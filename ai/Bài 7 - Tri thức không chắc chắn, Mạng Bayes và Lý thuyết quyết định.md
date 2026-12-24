---
tags:
  - AI
  - Probability
  - Bayesian-Networks
  - Decision-Theory
  - MDP
  - HMM
  - VNU-UET
---

# Bài 7 — Tri thức không chắc chắn, Mạng Bayes & Lý thuyết quyết định

> [!abstract] Mục tiêu bài học
> - Nắm chắc quy tắc xác suất, độc lập có điều kiện và cấu trúc **Mạng xác suất (Bayesian Network)** cùng quy tắc **D-separation**.
> - Thành thạo **Suy diễn chính xác** trên Mạng Bayes: **Variable Elimination** (AIMA) và **Truyền tin nhân quả – chẩn đoán $\pi/\lambda$** trên Cây & Mạng kết nối đơn Polytree (ĐMT Ch 10).
> - Hiểu **Suy diễn xấp xỉ** trên mạng đa kết nối: **Prior Sampling**, **Rejection Sampling**, **Likelihood Weighting** và **Gibbs Sampling (MCMC)**.
> - Nắm các mô hình theo thời gian (**HMM**: Filtering, Prediction, Smoothing, **Viterbi**; Kalman Filter; DBN).
> - Làm chủ **Lý thuyết quyết định** (**EU / MEU**, Cây quyết định, **Giá trị thông tin VPI**), **MDP** (**Bellman**, **Value Iteration**, **Policy Iteration**, **POMDP**) và **Lý thuyết trò chơi (Nash)**.

← Trước đó: [[Bài 6 - Hệ luật suy diễn, Prolog và Tri thức cấu trúc]] | Tiếp theo → [[Bài 8 - Logic mờ và Lập luận xấp xỉ]]


<!-- YT_VIDEO_LINKS_START -->
> [!info]+ Video (VI — 04:37): Tập 10: Hình Học Xác Suất — Mạng Bayes, D-Separation, Khử Biến & MCMC
> ![Tập 10: Hình Học Xác Suất — Mạng Bayes, D-Separation, Khử Biến & MCMC](https://www.youtube.com/watch?v=mTiIbubpLkc)

> [!info]- Video (EN — 04:17): EP10: Geometry of Uncertainty — Bayesian Networks, D-Separation, VE & MCMC
> ![EP10: Geometry of Uncertainty — Bayesian Networks, D-Separation, VE & MCMC](https://www.youtube.com/watch?v=Muirbr2o2UQ)

> [!info]+ Video (VI — 04:49): Tập 11: Dự Báo & Quyết Định — HMM, Viterbi, VPI, MDP & Phương Trình Bellman
> ![Tập 11: Dự Báo & Quyết Định — HMM, Viterbi, VPI, MDP & Phương Trình Bellman](https://www.youtube.com/watch?v=48ZqMg1zgQY)

> [!info]- Video (EN — 05:01): EP11: Predicting & Deciding — HMM, Viterbi, VPI, MDP & Bellman Equation
> ![EP11: Predicting & Deciding — HMM, Viterbi, VPI, MDP & Bellman Equation](https://www.youtube.com/watch?v=F52IjYJy4Ds)

> Trọn bộ 18 tập: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]] | [Playlist VI](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [Playlist EN](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## 1. Xác suất & Định lý Bayes (ĐMT Ch 10 + AIMA Ch 12)

- **Tiên đề Kolmogorov:** $0 \le P(a) \le 1$; $P(\text{True}) = 1$, $P(\text{False}) = 0$; $P(a \lor b) = P(a) + P(b) - P(a \land b)$.
- **Xác suất có điều kiện & Quy tắc tích:** $P(a \mid b) = \dfrac{P(a \land b)}{P(b)}$ (khi $P(b) > 0$) $\implies P(a \land b) = P(a \mid b) P(b)$.
- **Quy tắc dây chuyền (Chain Rule):**
  $$P(X_1, \dots, X_n) = \prod_{i=1}^n P(X_i \mid X_1, \dots, X_{i-1})$$
- **Công thức Bayes:**
  $$P(Y \mid X) = \frac{P(X \mid Y)\,P(Y)}{P(X)} = \alpha \, P(X \mid Y)\,P(Y)$$
  *(với $\alpha = 1/P(X)$ là hằng số chuẩn hóa sao cho tổng xác suất trên mọi giá trị của $Y$ bằng $1$).*
- **Độc lập có điều kiện ($X \perp Y \mid Z$):** $P(X, Y \mid Z) = P(X \mid Z)\,P(Y \mid Z) \iff P(X \mid Y, Z) = P(X \mid Z)$.

---

## 2. Mạng Bayes (Bayesian Networks) & D-Separation

![[viz_ai_bayes_dsep.png]]
*Ba cấu trúc cơ bản của D-separation trong Mạng Bayes: Chuỗi (Chain), Rẽ nhánh (Fork) và Hội tụ / V-structure (Collider — hiệu ứng Explaining Away).*

### 2.1. Định nghĩa & Phân phối xác suất kết hợp (Joint Distribution)
Mạng Bayes là một **đồ thị có hướng không chu trình (DAG)**:
- Mỗi **nút** là một biến ngẫu nhiên $X_i$.
- Mỗi nút lưu một **Bảng xác suất có điều kiện (CPT):** $P(X_i \mid \text{Parents}(X_i))$.
- **Tính chất Markov cục bộ:** mỗi nút độc lập có điều kiện với mọi nút không phải con cháu của nó khi đã biết tập cha $\text{Parents}(X_i)$.
- **Phân phối kết hợp toàn cục rút gọn:**

$$
P(X_1, \dots, X_n) = \prod_{i=1}^n P\big(X_i \mid \text{Parents}(X_i)\big)
$$

*(Nhờ đó giảm số tham số từ $O(2^n)$ xuống $O(n \cdot 2^k)$ với $k$ là số cha tối đa!)*

### 2.2. Quy tắc Tách hướng — D-Separation (Kiểm tra $X \perp Y \mid E$)
Để kiểm tra hai tập biến $X, Y$ có độc lập có điều kiện khi đã biết tập bằng chứng $E$ hay không, xét **3 cấu trúc bộ ba cơ bản** dọc theo mọi đường đi vô hướng nối từ $X$ sang $Y$:

| Cấu trúc bộ ba | Hình dạng đường đi | Bị **Chặn (Blocked)** khi nào? | Ý nghĩa trực giác |
|---|---|---|---|
| **1. Chuỗi (Causal Chain)** | $A \to B \to C$ | Khi **$B \in E$** (nút giữa được quan sát) | Biết nguyên nhân trung gian $B$ thì $A$ và $C$ độc lập |
| **2. Rẽ nhánh (Common Cause)** | $A \leftarrow B \to C$ | Khi **$B \in E$** (cha chung được quan sát) | Biết nguyên nhân chung $B$ (vd: Mùa) thì hai hệ quả độc lập |
| **3. Hội tụ / Va chạm (V-structure / Common Effect)** | $A \to B \leftarrow C$ | Khi **$B \notin E$ VÀ không có con cháu nào của $B$ thuộc $E$** | **Explaining Away:** Bình thường hai nguyên nhân độc lập; *nếu biết hệ quả $B$ xảy ra* thì biết $A$ đúng sẽ làm giảm xác suất $C$ (bị **thông**)! |

- **Kết luận D-separation:** $X \perp Y \mid E$ nếu **mọi** đường đi vô hướng từ nút bất kỳ trong $X$ tới nút bất kỳ trong $Y$ đều bị chặn tại ít nhất một bộ ba!
- **Markov Blanket của nút $X$:** gồm **Cha của $X$**, **Con của $X$**, và **Cha khác của các con của $X$**. Khi đã biết Markov Blanket, $X$ độc lập hoàn toàn với phần còn lại của mạng.

---

## 3. Suy diễn trong Mạng Bayes (Exact & Approximate Inference)

### 3.1. Suy diễn chính xác (Exact Inference)
1. **Liệt kê & Loại bỏ biến (Variable Elimination — AIMA Ch 13):**
   Tính $P(X \mid \mathbf{e}) = \alpha \sum_{\mathbf{y}} \prod_i P(v_i \mid \text{Parents}(v_i))$. Thay vì tính tổng khổng lồ sau cùng, đẩy phép tổng các biến ẩn vào sát nhân tử chứa chúng bằng các **Factor (nhân tử)** (Sum-Out & Pointwise Product) để tái sử dụng kết quả trung gian.
   - *Độ phức tạp:* tuyến tính trên **Polytree** (mạng kết nối đơn), nhưng **NP-hard** (hàm mũ theo *treewidth*) trên mạng đa kết nối tổng quát.

2. **Thuật toán truyền tin $\pi / \lambda$ trên Cây & Polytree (Pearl — ĐMT Ch 10):**
   Chia bằng chứng $E$ quanh biến hỏi $X$ thành 2 phần độc lập:
   - $E^+$: bằng chứng ở phía **trên** (từ các cha $Z_i$ truyền xuống — **hỗ trợ nguyên nhân** $\pi$).
   - $E^-$: bằng chứng ở phía **dưới** (từ các con $Y_k$ truyền lên — **hỗ trợ chẩn đoán** $\lambda$).

   Khi $X$ không phải bằng chứng trên mạng kết nối đơn:
   - **Hỗ trợ nguyên nhân cho $X$:**
     $$P(X \mid E^+) = \sum_{z_1,\dots,z_m} P(X \mid Z_1=z_1,\dots,Z_m=z_m) \prod_{i=1}^m P(Z_i=z_i \mid E_i^+)$$
   - **Hỗ trợ chẩn đoán cho $X$:**
     $$P(E^- \mid X) = \prod_{k=1}^n P(E_k^- \mid X)$$
   - **Xác suất hậu nghiệm tại $X$:**
     $$P(X \mid E) = \alpha \, P(E^- \mid X) \, P(X \mid E^+)$$
   - Trường hợp biên: gốc không có cha $\implies P(A \mid \emptyset) = P(A)$; lá không có con $\implies P(\emptyset \mid L) = 1$. Thuật toán chạy trong thời gian **tuyến tính theo số đỉnh** trên mạng kết nối đơn!

### 3.2. Suy diễn xấp xỉ trên mạng đa kết nối (Approximate Inference — MCMC & Sampling)

| Thuật toán | Cách lấy mẫu một vòng lặp | Ưu & Nhược điểm |
|---|---|---|
| **Prior Sampling** | Duyệt biến theo thứ tự topo; sinh $x_i \sim P(X_i \mid \text{parents}(X_i))$ | Không điều kiện hóa được theo bằng chứng $\mathbf{e}$ |
| **Rejection Sampling** | Sinh mẫu như Prior Sampling; **vứt bỏ** mẫu không khớp $\mathbf{e}$, rồi đếm tỷ lệ $X$ | **Rất lãng phí** khi xác suất bằng chứng $P(\mathbf{e})$ nhỏ (gần $0$) |
| **Likelihood Weighting (Trọng số khả năng — ĐMT Ch 10)** | **Cố định** các biến bằng chứng $E_j = e_j$; các biến khác lấy mẫu theo CPT; gán trọng số cho mỗi mẫu $w = \prod_{E_j \in \mathbf{e}} P(e_j \mid \text{parents}(E_j))$ | Không bao giờ vứt bỏ mẫu! Hội tụ nhanh hơn nhiều; kém dần nếu có quá nhiều bằng chứng ở lá mà cha là biến ẩn |
| **Gibbs Sampling (MCMC)** | Cố định bằng chứng $\mathbf{e}$; lặp lại lấy mẫu ngẫu nhiên từng biến không phải bằng chứng $X_i$ theo điều kiện **Markov Blanket** của nó: $P(X_i \mid \mathbf{mb}(X_i))$ | Chuỗi Markov hội tụ về phân phối hậu nghiệm đúng $P(X \mid \mathbf{e})$ bất kể mạng phức tạp |

---

## 4. Mô hình xác suất theo thời gian (AIMA Ch 14)

### 4.1. Mô hình Markov ẩn (HMM — Hidden Markov Model)
Trạng thái ẩn $X_t$ chỉ phụ thuộc $X_{t-1}$ (**Giả thiết Markov bậc 1**: $P(X_t \mid X_{0:t-1}) = P(X_t \mid X_{t-1})$) và quan sát $E_t$ chỉ phụ thuộc $X_t$ (**Sensor Model**: $P(E_t \mid X_t)$).

| 4 bài toán suy diễn cốt lõi | Công thức / Ý nghĩa | Thuật toán |
|---|---|---|
| **1. Filtering (Lọc):** $P(X_t \mid e_{1:t})$ | Ước lượng trạng thái *hiện tại* | Forward algorithm: $\mathbf{f}_{1:t} = \alpha \, \mathbf{O}_t \mathbf{T}^\top \mathbf{f}_{1:t-1}$ |
| **2. Prediction (Dự báo):** $P(X_{t+k} \mid e_{1:t})$ | Dự đoán tương lai ($k > 0$) | Chỉ nhân tiếp ma trận chuyển trạng thái $\mathbf{T}^\top$ |
| **3. Smoothing (Làm trơn):** $P(X_k \mid e_{1:t})$ | Ước lượng quá khứ ($0 \le k < t$) | Forward–Backward algorithm: $\alpha \, \mathbf{f}_{1:k} \odot \mathbf{b}_{k+1:t}$ |
| **4. Most Likely Explanation:** $\arg\max_{x_{1:t}} P(x_{1:t} \mid e_{1:t})$ | Tìm **chuỗi trạng thái có xác suất cao nhất** | **Thuật toán Viterbi** (Quy hoạch động: thay $\sum$ bằng $\max$) |

- **Particle Filtering (Lọc hạt — Suy diễn xấp xỉ cho HMM):**
  - Khi không gian trạng thái $|\mathcal{X}|$ rất lớn (ví dụ định vị robot hoặc bài toán *Ghostbusters* trong CS 188), thuật toán Forward chính xác tốn $O(|\mathcal{X}|^2)$ mỗi bước trở nên quá chậm.
  - Thay vì lưu toàn bộ phân phối $P(X_t \mid e_{1:t})$, ta biểu diễn niềm tin bằng một **tập $N$ hạt (particles)** $\{x_t^{(1)}, \dots, x_t^{(N)}\}$ (với $N \ll |\mathcal{X}|$); phân phối xấp xỉ chính là tần suất xuất hiện của các hạt.
  - **Chu trình 3 bước tại mỗi thời điểm $t$:**
    1. **Elapse Time (Lan truyền trạng thái):** đẩy từng hạt sang bước kế tiếp bằng cách lấy mẫu từ mô hình chuyển $x_t^{(i)} \sim P(X_t \mid x_{t-1}^{(i)})$.
    2. **Weight by Observation (Gán trọng số theo bằng chứng $e_t$):** gán trọng số $w^{(i)} = P(e_t \mid x_t^{(i)})$ cho từng hạt *(nếu tổng trọng số bằng $0$, khởi tạo lại tập hạt đều trên không gian trạng thái để tránh suy biến)*.
    3. **Resampling (Lấy mẫu lại):** rút lại đúng $N$ hạt mới (có hoàn lại) từ tập hạt hiện tại với xác suất tỷ lệ thuận với $w^{(i)}$ $\implies$ các hạt ở vùng phù hợp với quan sát $e_t$ được nhân bản, vùng sai bị loại bỏ.
- **Kalman Filter:** tổng quát hóa HMM sang không gian trạng thái **liên tục** với nhiễu phân phối **Gaussian** tuyến tính.
- **Dynamic Bayesian Network (DBN):** tổng quát hóa HMM khi trạng thái ở bước $t$ được biểu diễn *Factored* bằng nhiều biến ngẫu nhiên thay vì 1 biến đơn lẻ.

---

## 5. Lý thuyết quyết định (ĐMT Ch 10 + AIMA Ch 15)

### 5.1. Nguyên lý Lợi ích kỳ vọng tối đa (MEU — Maximum Expected Utility)
Tác nhân hợp lý chọn hành động $a$ tối đa hóa **Lợi ích mong đợi (Expected Utility)**:

$$
EU(a \mid \mathbf{e}) = \sum_{s'} P\big(\text{Result}(a) = s' \mid a, \mathbf{e}\big) \cdot U(s')
$$

$$
\text{action}^* = \arg\max_{a} EU(a \mid \mathbf{e})
$$

### 5.2. Cây quyết định (Decision Tree / Decision Network)
Gồm 3 loại nút:
- **Nút Quyết định (Hình vuông):** chọn nhánh hành động có $EU$ **lớn nhất** ($\max$).
- **Nút Ngẫu nhiên / Cơ hội (Hình tròn):** tính **trung bình có trọng số xác suất** các nhánh con ($\sum P \cdot V$).
- **Nút Lá (Hình tam giác / số):** giá trị lợi ích $U(s)$ (chi phí trừ đi).

### 5.3. Giá trị của thông tin hoàn hảo (VPI — Value of Perfect Information)
Có nên bỏ tiền/thời gian thu thập thêm bằng chứng $E_j$ trước khi ra quyết định?

$$
VPI(E_j) = \left( \sum_{k} P(E_j = e_{jk} \mid \mathbf{e}) \, EU(\alpha_{e_{jk}} \mid \mathbf{e}, E_j = e_{jk}) \right) - EU(\alpha \mid \mathbf{e})
$$

- **Tính chất quan trọng:** $VPI(E_j) \ge 0$ luôn không âm! Thông tin mới *kỳ vọng* không bao giờ làm ta tệ đi (nhưng nếu chi phí mua thông tin $C > VPI(E_j)$ thì **không nên mua**).

---

## 6. Quyết định tuần tự — MDP, POMDP & Lý thuyết trò chơi (AIMA Ch 16–17)

### 6.1. Quá trình quyết định Markov (MDP — UET `2026_MDPs 1 & 2.pdf`)
Môi trường tuần tự, ngẫu nhiên, quan sát đầy đủ đặc tả bởi bộ $\langle S, A, T(s, a, s'), R(s, a, s'), \gamma \rangle$ (trong đó $T(s, a, s') = P(s' \mid s, a)$ là hàm chuyển trạng thái), kèm trạng thái đầu $s_0$ và các trạng thái kết thúc (*terminal states*):
- **Bối cảnh Deep RL hiện đại (2015–2026):** Atari DQN (Mnih et al. 2015) $\to$ AlphaGo (Silver et al. 2016) $\to$ RLHF/ChatGPT (Ouyang et al. 2022) $\to$ **DeepSeek-R1 & RLVR** (Guo et al. 2025).
  - **Giải Turing 2024** trao cho [Andrew Barto](https://awards.acm.org/award-recipients/barto_9471663) và [Richard Sutton](https://awards.acm.org/award-recipients/sutton_0160594) cho nền tảng Học tăng cường với **4 đóng góp trụ cột**: (1) *Temporal Difference (TD) learning*, (2) *Policy-gradient methods*, (3) dùng mạng nơ-ron xấp xỉ hàm giá trị, và (4) kiến trúc kết hợp *learning + planning* (như Dyna). Điểm chuyển bước từ MDP chuẩn sang RL là **không cần biết trước mô hình chuyển $T$ và phần thưởng $R$**; ngược lại, các thuật toán TD/RL còn giúp giải thích cơ chế tín hiệu **dopamine** trong não người.
  - **Đo lường & kiểm soát tốc độ AI biên giới:** Phân tích của Jared Kaplan ([Anthropic, 04/12/2026](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)) chỉ ra 3 hạn chế nếu chỉ dùng *pretraining loss* để đặt ngưỡng kiểm soát: (1) bỏ qua bước nhảy năng lực lớn từ RL (đo bằng chỉ số ECI/AECI), (2) dễ bị *Goodhart* / tối ưu đối phó, và (3) giới hạn pretraining sẽ thúc đẩy các phòng lab đẩy mạnh RL vốn có rủi ro lệch căn chỉnh (*misalignment*) cao hơn. **Đề xuất thay thế:** kết hợp *pretraining loss* với (a) năng lực tổng hợp sau huấn luyện (**ECI/AECI**), (b) kiểm thử trực tiếp khả năng **qua mặt bộ giám sát (*monitor evasion*)** cùng rủi ro **nhận thức đang bị đánh giá (*evaluation awareness*)** / *sandbagging*, và (c) theo dõi tốc độ AI tự tăng tốc R&D kèm khoảng trễ (*delay*) trước khi dùng mô hình biên giới cho R&D nội bộ.
- **Tiện ích của chuỗi & Định lý Ưu tiên dừng (*Stationary Preferences*):** Nếu ưu tiên giữa hai chuỗi phần thưởng không đổi khi dịch thời gian ($[r_0, r_1, \dots] \succ [r'_0, r'_1, \dots] \implies [r, r_0, r_1, \dots] \succ [r, r'_0, r'_1, \dots]$), thì hàm tiện ích chỉ có thể là **cộng tuyến tính** ($\sum R_t$) hoặc **cộng chiết khấu** ($\sum \gamma^t R_t$).
- **3 cách tránh tiện ích vô hạn trong MDP vô hạn bước:**
  1. **Finite horizon (Tầm nhìn hữu hạn $N$ bước):** dừng sau $N$ bước $\implies$ chính sách tối ưu trở thành **không dừng (*nonstationary*)** (phụ thuộc số bước còn lại).
  2. **Discounting ($0 < \gamma < 1$):** đảm bảo chuỗi hội tụ tuyệt đối với cận $|G_t| \le \dfrac{R_{\max}}{1-\gamma}$.
  3. **Absorbing state (Trạng thái hấp thụ):** mọi chính sách đều chắc chắn kết thúc tại một trạng thái terminal có phần thưởng $0$.
- **Hệ số chiết khấu (Discount factor):** $\gamma \in [0, 1)$.
- **Chính sách (Policy):**
  - *Tất định:* $\pi: S \to A$ (ánh xạ mỗi trạng thái sang một hành động; chính sách tối ưu $\pi^*$ định nghĩa một *reflex agent* tối ưu).
  - *Ngẫu nhiên (dừng — stationary stochastic policy):* $\pi(a \mid s) = \mathbb{P}_{\pi}(A_t = a \mid S_t = s)$.
- **Lợi ích chiết khấu (Discounted Return) & Hàm giá trị:**
  - $G_t = \sum_{k=0}^{\infty} \gamma^k R_{t+k+1}$ (khi $|R_t| \le R_{\max}$ và $\gamma \in [0, 1)$, chuỗi hội tụ tuyệt đối và $|G_t| \le \dfrac{R_{\max}}{1 - \gamma}$).
  - **Hàm giá trị trạng thái:** $V^{\pi}(s) = \mathbb{E}_{\pi}[G_t \mid S_t = s]$ (trong AIMA thường ký hiệu là $U^{\pi}(s)$), thỏa mãn $|V^{\pi}(s)| \le \dfrac{R_{\max}}{1 - \gamma}$.
  - **Hàm giá trị hành động:** $Q^{\pi}(s, a) = \mathbb{E}_{\pi}[G_t \mid S_t = s, A_t = a]$.
  - **Phần thưởng kỳ vọng tức thời:** $R(s, a, s') = \mathbb{E}[R_{t+1} \mid S_t = s, A_t = a, S_{t+1} = s']$.

#### Chứng minh phương trình kỳ vọng Bellman cho $V^{\pi}(s)$
Giả thiết MDP dừng, $\mathcal{S}, \mathcal{A}$ rời rạc, $\gamma \in [0, 1)$ và phần thưởng bị chặn. Ta cần chứng minh:
$$V^{\pi}(s) = \sum_{a} \pi(a \mid s) \sum_{s'} P(s' \mid s, a) \big[ R(s, a, s') + \gamma V^{\pi}(s') \big]$$

1. **Tách đệ quy $G_t$:** Tách số hạng $k = 0$, đặt $j = k - 1$ và đưa $\gamma$ ra ngoài:
   $$G_t = R_{t+1} + \sum_{k=1}^{\infty} \gamma^k R_{t+k+1} = R_{t+1} + \gamma \sum_{j=0}^{\infty} \gamma^j R_{(t+1)+j+1} = R_{t+1} + \gamma G_{t+1}$$
2. **Thay vào định nghĩa $V^{\pi}(s)$:**
   $$V^{\pi}(s) = \mathbb{E}_{\pi}[G_t \mid S_t = s] = \mathbb{E}_{\pi}[R_{t+1} + \gamma G_{t+1} \mid S_t = s]$$
3. **Áp dụng quy tắc kỳ vọng toàn phần** theo hành động $A_t = a$ (xác suất $\pi(a \mid s)$) và trạng thái kế tiếp $S_{t+1} = s'$ (xác suất $P(s' \mid s, a)$, xét các $a, s'$ có xác suất dương):
   $$V^{\pi}(s) = \sum_{a} \pi(a \mid s) \sum_{s'} P(s' \mid s, a) \, \mathbb{E}_{\pi}\big[ R_{t+1} + \gamma G_{t+1} \mid S_t = s, A_t = a, S_{t+1} = s' \big]$$
4. **Tách kỳ vọng theo tính tuyến tính** (hợp lệ do chuỗi lợi ích hội tụ tuyệt đối):
   - $\mathbb{E}_{\pi}[R_{t+1} \mid S_t = s, A_t = a, S_{t+1} = s'] = \mathbb{E}[R_{t+1} \mid S_t = s, A_t = a, S_{t+1} = s'] = R(s, a, s')$ (khi đã biết $(s, a, s')$, phần thưởng tức thời không phụ thuộc $\pi$).
   - Do **tính chất Markov** (tương lai $G_{t+1}$ độc lập có điều kiện với $(S_t, A_t)$ khi đã biết $S_{t+1} = s'$) và **tính dừng (stationarity)**:
     $$\mathbb{E}_{\pi}[G_{t+1} \mid S_t = s, A_t = a, S_{t+1} = s'] = \mathbb{E}_{\pi}[G_{t+1} \mid S_{t+1} = s'] = V^{\pi}(s')$$
5. **Kết luận:** Thay ngược hai số hạng vào Bước 3 ta thu được:
   $$V^{\pi}(s) = \sum_{a} \pi(a \mid s) \sum_{s'} P(s' \mid s, a) \big[ R(s, a, s') + \gamma V^{\pi}(s') \big] \quad \blacksquare$$

> [!tip] Hệ quả mở rộng thường gặp trong đề thi
> - **Dạng rút gọn theo $R(s, a)$:** Đặt $R(s, a) = \sum_{s'} P(s' \mid s, a) R(s, a, s')$, suy ra:
>   $$V^{\pi}(s) = \sum_{a} \pi(a \mid s) \left[ R(s, a) + \gamma \sum_{s'} P(s' \mid s, a) V^{\pi}(s') \right]$$
> - **Liên hệ với $Q^{\pi}(s, a)$:** $V^{\pi}(s) = \sum_a \pi(a \mid s) Q^{\pi}(s, a)$ và
>   $$Q^{\pi}(s, a) = \sum_{s'} P(s' \mid s, a) \left[ R(s, a, s') + \gamma \sum_{a'} \pi(a' \mid s') Q^{\pi}(s', a') \right]$$
> - **Tuyến tính vs Phi tuyến:** Phương trình kỳ vọng cho $\pi$ cố định là **hệ tuyến tính**; phương trình tối ưu Bellman bên dưới thay $\sum_a \pi(a \mid s)$ bằng $\max_a$ nên trở thành **phi tuyến**.

#### Phương trình tối ưu Bellman
Giá trị hữu ích (Utility) của trạng thái $s$ dưới chính sách tối ưu $\pi^*$:

$$
U(s) = \max_{a \in A(s)} \sum_{s'} P(s' \mid s, a)\big[ R(s, a, s') + \gamma U(s') \big]
$$

*(Hoặc với phần thưởng chỉ phụ thuộc trạng thái $R(s)$ trong AIMA: $U(s) = R(s) + \gamma \max_{a} \sum_{s'} P(s' \mid s, a) U(s')$).*
Và chính sách tối ưu: $\pi^*(s) = \arg\max_{a} \sum_{s'} P(s' \mid s, a)\big[R(s,a,s') + \gamma U(s')\big]$.

#### Hai thuật toán giải MDP khi đã biết mô hình $(T, R)$ & Trích xuất chính sách
1. **Value Iteration (Lặp giá trị — Time-limited values $V_k$):** khởi tạo $V_0(s) = 0$; lặp cập nhật đồng bộ theo phương trình tối ưu Bellman:
   $$V_{k+1}(s) \leftarrow \max_{a \in A(s)} \sum_{s'} T(s, a, s')\big[ R(s, a, s') + \gamma V_k(s') \big]$$
   - **Độ phức tạp & Hội tụ:** Tốn $O(|S|^2 |A|)$ mỗi vòng lặp (có thể dùng cập nhật *in-place* để hội tụ nhanh hơn). Do toán tử Bellman là ánh xạ co hệ số $\gamma$, sai số giảm mũ: $|V_k(s) - V_{k+1}(s)| \le \gamma^k \max |R| \implies V_k \to V^*$.
   - **3 nhược điểm của Value Iteration:** chậm ($O(|S|^2 |A|)$ mỗi vòng), hành động $\max$ ít thay đổi giữa các vòng, và **chính sách tối ưu $\pi^*$ thường hội tụ rất lâu trước khi giá trị $V_k$ hội tụ**.
2. **Trích xuất chính sách (*Policy Extraction*):**
   - **Từ $V^*(s)$:** phải làm *1-step lookahead* (mini-expectimax) và **cần biết $T, R$**: $\pi^*(s) = \arg\max_a \sum_{s'} T(s, a, s')\big[R(s, a, s') + \gamma V^*(s')\big]$.
   - **Từ $Q^*(s, a)$:** tầm thường, **không cần $T, R$**: $\pi^*(s) = \arg\max_a Q^*(s, a)$ *(đây là lý do Q-Learning học $Q$ thay vì $V$)*.
3. **Policy Iteration (Lặp chính sách):** xen kẽ 2 bước đến khi $\pi_{i+1} = \pi_i$:
   - *Policy Evaluation:* với $\pi_i$ cố định, tính $V^{\pi_i}(s)$ bằng lặp cố định ($O(|S|^2)$ mỗi vòng — không có $\max_a$) hoặc giải hệ phương trình tuyến tính ($O(|S|^3)$).
   - *Policy Improvement:* cập nhật tham lam $\pi_{i+1}(s) \leftarrow \arg\max_a \sum_{s'} T(s, a, s')\big[R(s, a, s') + \gamma V^{\pi_i}(s')\big]$.
   - **Hội tụ:** Cải thiện đơn điệu ($V^{\pi_{i+1}}(s) \ge V^{\pi_i}(s)$ mọi $s$); khi đạt điểm bất động thì thỏa Bellman tối ưu; vì số chính sách hữu hạn ($|A|^{|S|}$) nên dừng sau hữu hạn vòng (thường rất ít vòng so với VI).

#### Hai ví dụ kinh điển của slide MDP 2026 & Lộ trình sang RL
- **Grid World (Lưới $4 \times 3$, ô thưởng $+1$ và phạt $-1$):** Hành động có nhiễu: $80\%$ đi đúng hướng chọn, $10\%$ lệch trái, $10\%$ lệch phải (đụng tường thì đứng yên). Ảnh hưởng của *living reward* $r$: khi $r$ rất âm (vd $-2$) tác nhân chấp nhận lao vào $-1$ để kết thúc sớm; khi $r \approx -0{,}03$ đi an toàn tới $+1$; khi $r > 0$ tác nhân cố tình né cả hai ô terminal để sống mãi.
- **Racing MDP (3 trạng thái: `Cool`, `Warm`, `Overheated`; 2 hành động: `Slow`, `Fast`):** Ở `Cool`, đi `Slow` sang `Cool` ($p=1$, $+1$), đi `Fast` sang `Cool`/`Warm` ($0{,}5/0{,}5$, $+2$); ở `Warm`, đi `Slow` sang `Cool`/`Warm` ($0{,}5/0{,}5$, $+1$), đi `Fast` sang `Overheated` ($p=1$, $-10$). Minh họa rõ Policy Iteration hội tụ chỉ sau vài bước ($\pi_0 \to \pi_1 \to \pi_2 \to \pi_3$) trong khi Value Iteration cần tới hàng chục vòng ($V_{91}$).
- **Lộ trình chuyển sang Học tăng cường (Shiyu Zhao, 2025 — *Mathematical Foundations of RL*):** Khi **không biết $T$ và $R$**, đi từ Bellman / VI / PI $\to$ Monte Carlo $\to$ Stochastic Approximation $\to$ Temporal-Difference (TD) $\to$ Value Function Methods / Deep RL $\to$ Policy Gradient $\to$ Actor-Critic $\to$ **PPO / GRPO** (dùng để huấn luyện LLM suy luận).

### 6.2. POMDP & Multi-Armed Bandits & Game Theory
- **POMDP (Partially Observable MDP):** trạng thái thật bị ẩn $\implies$ tác nhân duy trì **Belief State $b(s)$** (phân phối xác suất trên các trạng thái) và cập nhật $b'$ qua lọc Bayes; thực chất là MDP trên không gian liên tục các belief states.
- **Multi-Armed Bandits & UCB1:** cân bằng thăm dò/khai thác khi chỉ có 1 trạng thái nhưng nhiều hành động chưa biết phần thưởng (nền tảng của MCTS ở [[Bài 4 - Bài toán thỏa mãn ràng buộc (CSP) và Tìm kiếm đối kháng]]).
- **Lý thuyết trò chơi (AIMA Ch 17):** chiến lược thuần túy vs hỗn hợp, chiến lược trội (*Dominant Strategy*), **Cân bằng Nash (Nash Equilibrium)** (không người chơi nào có lợi nếu đơn phương đổi chiến lược), **Thế lưỡng nan của người tù (Prisoner's Dilemma)**, cơ chế đấu giá VCG (Vickrey–Clarke–Groves).

---

## Liên kết & Tự kiểm tra

- Trước đó: [[Bài 6 - Hệ luật suy diễn, Prolog và Tri thức cấu trúc]]
- Tiếp theo: [[Bài 8 - Logic mờ và Lập luận xấp xỉ]]

### Câu hỏi tự kiểm tra nhanh
1. Cho Mạng Bayes $A \to B \leftarrow C$ và $B \to D$: $A$ và $C$ có độc lập biên không? Nếu biết $D = \text{True}$ thì $A$ và $C$ còn độc lập có điều kiện không? Tại sao?
2. So sánh **Rejection Sampling** và **Likelihood Weighting**: thuật toán nào sinh ra mẫu có trọng số bằng chứng, và nhược điểm lớn nhất của Likelihood Weighting là gì?
3. Viết bước cập nhật **Value Iteration** cho một trạng thái $s$ và giải thích điều kiện toán học ($\gamma < 1$) giúp thuật toán luôn hội tụ.
