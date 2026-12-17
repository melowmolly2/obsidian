---
tags:
  - AI
  - Machine-Learning
  - Deep-Learning
  - Reinforcement-Learning
  - Q-Learning
  - AIMA4e
---

# Bài 9 — Học máy, Học sâu & Học tăng cường (AIMA Ch 19–23)

> [!abstract] Mục tiêu bài học
> - Phân biệt **3 hình thái học máy** (*Supervised, Unsupervised, Reinforcement Learning*), đánh đổi **Bias–Variance**, **Regularization** và **Cross-Validation**.
> - Thành thạo thuật toán **Cây quyết định (Entropy & Information Gain)**, **Hồi quy tuyến tính / Logistic**, **k-NN**, **SVM** và **Ensemble (Bagging, Random Forest, Boosting)**.
> - Hiểu **Học thống kê (MLE, MAP, Bayesian Learning, Thuật toán EM)**.
> - Nắm kiến trúc **Học sâu (MLP, Backpropagation, CNN, RNN/LSTM, Transformer / Self-Attention)**.
> - Làm chủ **Học tăng cường (Passive ADP/TD, Active SARSA vs Q-Learning, Function Approximation, Policy Search & IRL)**.

← Trước đó: [[Bài 8 - Logic mờ và Lập luận xấp xỉ]] | Tiếp theo → [[Bài 10 - Đạo đức, An toàn AI và Ứng dụng (NLP - Vision - Robotics)]]

---

## 1. Phân loại Học máy & Khung lý thuyết đánh giá (AIMA Ch 19)

| Hình thái học | Dữ liệu đầu vào | Mục tiêu | Bài toán điển hình |
|---|---|---|---|
| **Supervised Learning** *(Có giám sát)* | Cặp $(\mathbf{x}_i, y_i)$ đã gán nhãn | Học ánh xạ $h: \mathcal{X} \to \mathcal{Y}$ khái quát hóa tốt | Phân lớp (Classification), Hồi quy (Regression) |
| **Unsupervised Learning** *(Không giám sát)* | Chỉ có $\mathbf{x}_i$, không nhãn | Tìm cấu trúc ẩn trong dữ liệu | Phân cụm ($k$-means), Giảm chiều (PCA), Phát hiện bất thường |
| **Reinforcement Learning** *(Học tăng cường)* | Trạng thái $s_t$, hành động $a_t$, phần thưởng $r_t$ | Học chính sách $\pi^*(s)$ tối đa hóa tổng thưởng chiết khấu | Chơi game (AlphaGo), Điều khiển robot, Xe tự hành |

### 1.1. Định nghĩa chuẩn & Khung rủi ro thống kê (UET `2026_Slides7_ML_basic.pdf`)
- **Định nghĩa Tom Mitchell (1997):** Một chương trình học từ **kinh nghiệm $E$** đối với **lớp tác vụ $T$** và **thước đo hiệu năng $P$**, nếu hiệu năng tại $T$ (đo bằng $P$) tăng lên theo $E$.
- **Expected Risk vs Empirical Risk Minimization (ERM):**
  - Mục tiêu lý tưởng là cực tiểu hóa **lỗi tổng quát hóa (Expected Risk)** trên phân phối thực chưa biết $p(x, y)$.
  - Do không tính trực tiếp được $p(x, y)$, pha huấn luyện dùng **ERM**: cực tiểu hóa mất mát trung bình trên tập dữ liệu hữu hạn, chọn hàm $f \in \mathcal{F}$ (trong đó độ giàu biểu diễn của $\mathcal{F}$ gọi là **Capacity**).
- **4 tính chất toán học của MLE:** *Tính nhất quán (Consistency)*, *Tính chuẩn tiệm cận*, *Tính hiệu quả*, và **Tính bất biến (Invariance)** — chính tính bất biến giúp Deep Learning xếp chồng hàng trăm lớp phi tuyến mà mục tiêu MLE vẫn giữ nguyên ý nghĩa như một phép tái tham số hóa phân phối đầu ra.
- **Double Descent & No Free Lunch:**
  - Học máy cổ điển tuân theo đường cong đánh đổi **Bias–Variance** hình chữ U; còn **Deep Learning** thể hiện đường cong **Double Descent** (khi qua ngưỡng quá tham số hóa *over-parameterization*, sai số test lại giảm bền vững!).
  - **Định lý No Free Lunch:** Không tồn tại một thuật toán học máy đơn lẻ nào vượt trội mọi thuật toán khác trên tất cả mọi bài toán.

### Đánh đổi Bias–Variance, Overfitting & Model Selection
- **Underfitting (High Bias):** mô hình quá đơn giản $\implies$ sai số cao trên cả tập huấn luyện lẫn tập kiểm thử.
- **Overfitting (High Variance):** mô hình quá phức tạp, học thuộc nhiễu $\implies$ lỗi Train rất thấp nhưng lỗi Test rất cao.
- **Kỹ thuật chống Overfitting:**
  - **Train / Validation / Test split** và **$k$-Fold Cross-Validation** (chọn siêu tham số trên Validation, tuyệt đối không "nhìn lén" tập Test).
  - **Regularization ($L_1$ / Lasso & $L_2$ / Ridge):** cộng phạt độ lớn trọng số vào hàm mất mát:
    $$\text{Cost}(h) = \text{Loss}(h) + \lambda \, \Omega(\mathbf{w})$$
    *(với $L_2$: $\lambda \|\mathbf{w}\|_2^2$ giữ trọng số nhỏ đều; $L_1$: $\lambda \|\mathbf{w}\|_1$ tạo vector thưa / chọn lọc đặc trưng).*

---

## 2. Các mô hình Học có giám sát kinh điển (AIMA Ch 19)

### 2.1. Cây quyết định (Decision Trees — ID3 / CART)
Xây dựng cây theo chiến lược tham lam **chia để trị**: chọn thuộc tính phân tách làm **giảm bất thuần khiết (impurity)** nhiều nhất.
- **Entropy** đo độ hỗn loạn của tập $S$ với phân phối nhãn $\{p_k\}$:
  $$H(S) = -\sum_{k=1}^K p_k \log_2 p_k \qquad (\text{quy ước } 0\log_2 0 = 0)$$
- **Information Gain** khi tách tập $S$ theo thuộc tính $A$:
  $$IG(S, A) = H(S) - \sum_{v \in \text{Values}(A)} \frac{|S_v|}{|S|} H(S_v)$$
- **Chống Overfitting cho cây:** **$\chi^2$-Pruning / Cost-complexity pruning** (cắt tỉa cành không đóng góp ý nghĩa thống kê), giới hạn độ sâu `max_depth`.

### 2.2. Mô hình tuyến tính, k-NN, SVM & Ensemble
- **Linear Regression:** $\hat{y} = \mathbf{w}^\top \mathbf{x} + b$, tối thiểu hóa MSE $\sum (y_i - \hat{y}_i)^2$ (nghiệm giải tích Normal Equation hoặc **Gradient Descent**: $\mathbf{w} \leftarrow \mathbf{w} - \eta \nabla_{\mathbf{w}} \text{Loss}$).
- **Logistic Regression (Phân lớp nhị phân):** $\hat{p} = \sigma(\mathbf{w}^\top \mathbf{x} + b) = \dfrac{1}{1 + e^{-(\mathbf{w}^\top \mathbf{x} + b)}}$, tối thiểu hóa **Binary Cross-Entropy**.
- **$k$-Nearest Neighbors ($k$-NN):** học lười (*non-parametric / lazy learning*), phân lớp theo đa số $k$ điểm gần nhất (nhạy cảm với thang đo $\to$ cần chuẩn hóa đặc trưng và chịu lời nguyền số chiều *Curse of Dimensionality*).
- **Support Vector Machine (SVM):** tìm siêu phẳng tối đa hóa **biên (margin)** $\dfrac{2}{\|\mathbf{w}\|}$ giữa các lớp; kết hợp **Kernel Trick** ($K(\mathbf{x}_i, \mathbf{x}_j) = \phi(\mathbf{x}_i)^\top \phi(\mathbf{x}_j)$, như RBF / Polynomial) để phân tách phi tuyến.
- **Ensemble Learning (Học kết hợp):**
  - **Bagging & Random Forest:** huấn luyện nhiều cây độc lập trên các mẫu Bootstrap + chọn ngẫu nhiên tập con đặc trưng tại mỗi nút tách $\implies$ **giảm Variance**.
  - **Boosting (AdaBoost / Gradient Boosting / XGBoost):** huấn luyện tuần tự, mô hình sau tập trung sửa lỗi của mô hình trước $\implies$ **giảm Bias**.

---

## 3. Học thống kê & Mô hình xác suất (AIMA Ch 21)

Từ góc nhìn dữ liệu $\mathbf{d}$, ta muốn ước lượng tham số $\theta$ hoặc dự đoán cho dữ liệu mới:

| Phương pháp | Công thức / Mục tiêu | Đặc điểm |
|---|---|---|
| **MLE (Maximum Likelihood Estimation)** | $\hat{\theta}_{\text{MLE}} = \arg\max_\theta P(\mathbf{d} \mid \theta)$ | Dễ tính, không cần prior; dễ bị *overfit* khi dữ liệu ít (vd: tung đồng xu 3 lần đều ra sấp $\to$ gán $P(\text{ngửa})=0$) |
| **MAP (Maximum A Posteriori)** | $\hat{\theta}_{\text{MAP}} = \arg\max_\theta P(\mathbf{d} \mid \theta)\,P(\theta)$ | Đưa tiên nghiệm $P(\theta)$ vào $\implies$ tương đương thêm **Regularization** (Gaussian prior $\leftrightarrow L_2$; Laplace prior $\leftrightarrow L_1$)! |
| **Full Bayesian Learning** | $P(X_{\text{new}} \mid \mathbf{d}) = \int P(X_{\text{new}} \mid \theta)\, P(\theta \mid \mathbf{d})\, d\theta$ | Dự đoán trung bình trên mọi giả thuyết có trọng số hậu nghiệm $\implies$ chuẩn mực nhất, tránh overfit |
| **Thuật toán EM (Expectation–Maximization)** | Dùng khi có **biến ẩn $Z$** (vd Gaussian Mixture Models — GMM):<br>1. **E-step:** tính kỳ vọng biến ẩn $P(Z \mid \mathbf{x}, \theta^{(t)})$<br>2. **M-step:** tối ưu $\theta^{(t+1)}$ cực đại hóa log-likelihood kỳ vọng | Hội tụ đơn điệu đến cực trị địa phương của likelihood |

---

## 4. Học sâu — Deep Learning (AIMA Ch 22)

### 4.1. Mạng đa tầng (MLP) & Backpropagation
- Mỗi tầng tính $\mathbf{z}^{(l)} = \mathbf{W}^{(l)} \mathbf{a}^{(l-1)} + \mathbf{b}^{(l)}$ và kích hoạt phi tuyến $\mathbf{a}^{(l)} = g(\mathbf{z}^{(l)})$.
- **Hàm kích hoạt phổ biến:**
  - **ReLU:** $\max(0, z)$ (giảm mạnh triệt tiêu đạo hàm *vanishing gradient*, tính nhanh).
  - **Sigmoid / Tanh:** dễ bão hòa hai đầu.
  - **Softmax (tầng ra đa lớp):** $\text{softmax}(z_k) = \dfrac{e^{z_k}}{\sum_j e^{z_j}}$.
- **Lan truyền ngược (Backpropagation):** ứng dụng **Chain Rule** truyền gradient từ tầng mất mát ngược về các tầng đầu; tối ưu bằng SGD / Momentum / **Adam**; chống overfit bằng **Dropout**, **BatchNorm / LayerNorm**, **Residual Connections (ResNet)** $\mathbf{y} = F(\mathbf{x}) + \mathbf{x}$.

#### Hệ quả khi tất cả các tầng ẩn dùng hàm kích hoạt tuyến tính $f(x) = k \cdot x$
**Kết luận:** Dù chồng thêm bao nhiêu tầng ẩn hay tăng số nơ-ron, toàn bộ mạng nhiều tầng đều **suy biến về tương đương một mạng tuyến tính/affine đơn tầng** và **không thể học quan hệ phi tuyến** (ví dụ không thể giải bài toán XOR).

- **Chứng minh gộp $L$ tầng:** Với $\mathbf{a}^{(0)} = \mathbf{x}$ và $\mathbf{a}^{(l)} = k(\mathbf{W}^{(l)} \mathbf{a}^{(l-1)} + \mathbf{b}^{(l)})$:
  - Sau 2 tầng ẩn:
    $$\mathbf{a}^{(2)} = k\Big(\mathbf{W}^{(2)}\big(k \mathbf{W}^{(1)}\mathbf{x} + k \mathbf{b}^{(1)}\big) + \mathbf{b}^{(2)}\Big) = \underbrace{\big(k^2 \mathbf{W}^{(2)}\mathbf{W}^{(1)}\big)}_{\mathbf{W}'}\mathbf{x} + \underbrace{\big(k^2 \mathbf{W}^{(2)}\mathbf{b}^{(1)} + k \mathbf{b}^{(2)}\big)}_{\mathbf{b}'}$$
  - Quy nạp sau $L$ tầng ẩn (kể cả khi mỗi tầng dùng $k_l$ hoặc độ dịch $c_l$ riêng): $\mathbf{a}^{(L)} = \mathbf{W}_{\text{eff}}\mathbf{x} + \mathbf{b}_{\text{eff}}$ với $\mathbf{W}_{\text{eff}} = k^L \mathbf{W}^{(L)}\mathbf{W}^{(L-1)}\cdots\mathbf{W}^{(1)}$.
  - Nếu tầng ra có hàm kích hoạt $g$, toàn mạng chỉ còn $\hat{\mathbf{y}} = g(\tilde{\mathbf{W}}\mathbf{x} + \tilde{\mathbf{b}})$ (tương đương hồi quy tuyến tính nếu $g$ tuyến tính, hoặc hồi quy logistic/softmax đơn tầng nếu $g$ là sigmoid/softmax).
- **Các hệ quả đặc biệt cần nhớ:**
  - **Suy biến khi $k = 0$:** Toàn bộ đầu ra tầng ẩn bằng $\mathbf{0}$, mạng bỏ qua hoàn toàn đầu vào $\mathbf{x}$ và chỉ trả về hằng số từ bias tầng ra.
  - **Giới hạn hạng (*low-rank bottleneck*):** $\operatorname{rank}(\mathbf{W}_{\text{eff}}) \le \min_l \operatorname{rank}(\mathbf{W}^{(l)}) \le \min_l \dim(\mathbf{a}^{(l)})$. Nếu một tầng ẩn hẹp hơn chiều vào/ra, mạng không thể biểu diễn phép biến đổi tuyến tính đầy đủ hạng (ví dụ $\mathbf{I}_4$ đi qua tầng ẩn $2$ nơ-ron).
  - **Lãng phí tham số:** Tối ưu nhiều ma trận dư thừa mà không tăng năng lực biểu diễn.
  - **Lưu ý Vanishing Gradient & Dying ReLU:** Sigmoid có $\sigma'(z) = \sigma(z)(1-\sigma(z)) \le 0{,}25$, nên sau nhiều tầng tích đạo hàm tiến rất nhanh về $0$; ReLU giữ đạo hàm bằng $1$ trên vùng $z > 0$ nhưng dễ gặp *dying ReLU* nếu $z \le 0$ liên tục.

#### Vì sao Backpropagation dựa trên Reverse-mode Automatic Differentiation hiệu quả?
*(Phân biệt với "Backpropagation" trong MCTS ở [[Bài 4 - Bài toán thỏa mãn ràng buộc (CSP) và Tìm kiếm đối kháng]] — đó là cập nhật thống kê thắng/thăm trên cây trò chơi, còn đây là tính gradient trên đồ thị tính toán).*

Trong huấn luyện mạng nơ-ron, hàm mất mát $\mathcal{L}: \mathbb{R}^n \to \mathbb{R}^m$ có **số tham số đầu vào rất lớn** ($n$ trọng số/bias) nhưng **chỉ có một đầu ra vô hướng** ($m = 1$). *Reverse-mode AD* khai thác đúng tính chất $n \gg m$ nhờ:
1. **Độ phức tạp $O(m) = O(1)$ lượt truyền:** Mỗi lượt truyền ngược tính được đạo hàm của **một đầu ra** theo **tất cả $n$ tham số**. Vì $m = 1$, chỉ cần **1 forward pass + 1 backward pass** để thu toàn bộ $\nabla_{\theta}\mathcal{L}$ (chi phí chỉ gấp vài lần 1 forward pass, thay vì nhân $n$ lần).
2. **Tái sử dụng kết quả trung gian (quy hoạch động trên computational graph):** Forward pass lưu giá trị trung gian tại mỗi nút; backward pass tính tín hiệu lỗi $\delta^{(l)} = \frac{\partial \mathcal{L}}{\partial \mathbf{z}^{(l)}}$ đúng **một lần** rồi tái sử dụng cho mọi trọng số cùng tầng và lan ngược tiếp (tránh tính lặp và bùng nổ biểu thức).
3. **Tích vector–Jacobian (VJP: $\mathbf{v}^\top \mathbf{J}$):** Không cần dựng và nhân tường minh các ma trận Jacobian khổng lồ giữa từng tầng, tiết kiệm cả bộ nhớ lẫn phép tính.
4. **Độ chính xác *machine precision*:** Áp dụng quy tắc đạo hàm sơ cấp chính xác trên từng nút đồ thị (không chịu sai số cắt cụt/làm tròn như sai phân hữu hạn).
5. **Đánh đổi bộ nhớ:** Reverse-mode AD phải giữ các activation trung gian từ forward pass để dùng khi backward (*gradient checkpointing* đánh đổi tính lại một phần activation để giảm bộ nhớ).

| Phương pháp tính $\nabla_\theta \mathcal{L}$ ($n$ đầu vào, $m = 1$ đầu ra) | Số lượt tính ($\approx$ 1 forward pass) | Độ chính xác | Nhận xét |
|---|---|---|---|
| **Reverse-mode AD (Backpropagation)** | **$O(m) = O(1)$** (1 xuôi + 1 ngược) | Chính xác (*machine precision*) | Tối ưu khi **$n \gg m$** (Deep Learning); tốn bộ nhớ lưu activation |
| **Forward-mode AD** | $O(n)$ lượt xuôi | Chính xác (*machine precision*) | Tối ưu khi **$n \ll m$** (ít đầu vào, nhiều đầu ra) |
| **Sai phân hữu hạn (Numerical)** | $O(n)$ lượt tính hàm | Xấp xỉ (sai số cắt cụt & làm tròn) | Chậm, chỉ phù hợp kiểm thử (*gradient checking*) |
| **Đạo hàm ký hiệu (Symbolic)** | Phụ thuộc kích thước biểu thức | Chính xác giải tích | Dễ phình to biểu thức (*expression swell*) |

### 4.2. Các kiến trúc chủ chốt
- **CNN (Convolutional Neural Networks):** dùng phép tích chập cục bộ (*shared weights / filters*), Pooling $\to$ bất biến tịnh tiến, chuẩn mực cho ảnh/Video.
- **RNN / LSTM / GRU:** giữ trạng thái ẩn $\mathbf{h}_t = f(\mathbf{h}_{t-1}, \mathbf{x}_t)$ cho dữ liệu chuỗi; LSTM dùng các cổng (*Forget, Input, Output*) giải quyết quên phụ thuộc xa.
- **Transformer & Self-Attention:** xử lý song song toàn chuỗi bằng cơ chế chú ý tỷ lệ tích vô hướng:

$$
\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right) V
$$

*(Cộng **Positional Encoding** và **Multi-Head Attention** — nền tảng của BERT, GPT và toàn bộ LLM hiện đại).*

---

## 5. Học tăng cường — Reinforcement Learning (AIMA Ch 23)

Khác với giải MDP bằng Value/Policy Iteration ở [[Bài 7 - Tri thức không chắc chắn, Mạng Bayes và Lý thuyết quyết định]], trong **RL** tác nhân **chưa biết** mô hình chuyển $P(s' \mid s, a)$ và/hoặc hàm thưởng $R(s)$ $\implies$ phải tự tương tác môi trường để học!

### 5.1. Passive RL (Đánh giá một chính sách $\pi$ cố định)
- **ADP (Adaptive Dynamic Programming — Model-based):** học ước lượng $P(s' \mid s, a)$ và $R(s)$ từ trải nghiệm, rồi giải phương trình Bellman.
- **TD Learning (Temporal-Difference — Model-free):** không cần học $P$, cập nhật trực tiếp $U^\pi(s)$ mỗi khi chuyển từ $s \xrightarrow{r} s'$:

$$
U^\pi(s) \leftarrow U^\pi(s) + \alpha \Big( r + \gamma U^\pi(s') - U^\pi(s) \Big)
$$

*(trong đó $\delta_t = r + \gamma U^\pi(s') - U^\pi(s)$ gọi là **TD Error**).*

### 5.2. Active RL (Học chính sách tối ưu $\pi^*$) — SARSA vs Q-Learning

Định nghĩa **Action-Value Function $Q(s, a)$:** tổng phần thưởng kỳ vọng nếu tại $s$ chọn $a$ rồi sau đó đi tối ưu (chỉ cần biết $Q$ là chọn được hành động $\arg\max_a Q(s, a)$ mà **không cần mô hình $P$**!).

| Thuật toán | Loại | Công thức cập nhật $Q(s, a)$ | Đặc điểm |
|---|---|---|---|
| **Q-Learning** | **Off-policy** | $Q(s, a) \leftarrow Q(s, a) + \alpha \Big( r + \gamma \max\limits_{a'} Q(s', a') - Q(s, a) \Big)$ | Học giá trị của **chính sách tối ưu** bất chấp tác nhân đang thăm dò theo $\varepsilon$-greedy |
| **SARSA** | **On-policy** | $Q(s, a) \leftarrow Q(s, a) + \alpha \Big( r + \gamma Q(s', a') - Q(s, a) \Big)$ | Cập nhật theo chính hành động $a'$ mà tác nhân **thực sự chọn** ở bước sau (an toàn hơn khi gần vực thẳm!) |

- **Cân bằng Khám phá / Khai thác:**
  - **$\varepsilon$-greedy:** xác suất $\varepsilon$ chọn ngẫu nhiên, $1-\varepsilon$ chọn $\arg\max_a Q(s, a)$.
  - **Exploration function $f(u, n)$:** cộng thưởng khám phá cho cặp $(s, a)$ ít lần thử $n < N_e$.
- **Mở rộng quy mô lớn:**
  - **Function Approximation & Deep Q-Network (DQN):** xấp xỉ $Q_\theta(s, a)$ bằng mạng nơ-ron (kèm Experience Replay & Target Network).
  - **Policy Search / Policy Gradient (REINFORCE / PPO):** tối ưu trực tiếp tham số $\theta$ của chính sách $\pi_\theta(a \mid s)$ theo kỳ vọng thưởng (xử lý được không gian hành động liên tục).
  - **Inverse Reinforcement Learning (IRL):** quan sát chuyên gia hành động để *suy ngược ra hàm phần thưởng $R$* mà chuyên gia đang tối ưu!

---

## Liên kết & Tự kiểm tra

- Trước đó: [[Bài 8 - Logic mờ và Lập luận xấp xỉ]]
- Tiếp theo: [[Bài 10 - Đạo đức, An toàn AI và Ứng dụng (NLP - Vision - Robotics)]]

### Câu hỏi tự kiểm tra nhanh
1. Cho một nút chứa 6 mẫu dương (`+`) và 4 mẫu âm (`-`); nếu tách theo thuộc tính $A$ chia thành 2 nhánh gồm `(4+, 1-)` và `(2+, 3-)`, hãy viết biểu thức tính **Information Gain** $IG(S, A)$.
2. Phân biệt sự khác nhau căn bản trong công thức cập nhật giữa **Q-Learning (Off-policy)** và **SARSA (On-policy)**; trong bài toán *Cliff Walking*, thuật toán nào có xu hướng đi đường an toàn cách xa mép vực?
3. Giải thích mối liên hệ giữa **MAP Estimation** với hàm mất mát có **Regularization $L_2$**.
