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


<!-- YT_VIDEO_LINKS_START -->
> [!info]- Video (VI — 04:39): Tập 13: Nền Tảng Học Máy — ERM, MLE, Bias-Variance, Cây Quyết Định & MAP = L2
> ![Tập 13: Nền Tảng Học Máy — ERM, MLE, Bias-Variance, Cây Quyết Định & MAP = L2](https://www.youtube.com/watch?v=KEyge5_5NOs)

> [!info]- Video (EN — 04:39): EP13: Machine Learning Foundations — ERM, MLE, Bias-Variance, Trees & MAP = L2
> ![EP13: Machine Learning Foundations — ERM, MLE, Bias-Variance, Trees & MAP = L2](https://www.youtube.com/watch?v=X5MKwKM3vxw)

> [!info]- Video (VI — 04:04): Tập 14: Naive Bayes vs SVM — Bẫy Xác Suất 0, Làm Trơn Add-α, Lề Cực Đại & Kernel
> ![Tập 14: Naive Bayes vs SVM — Bẫy Xác Suất 0, Làm Trơn Add-α, Lề Cực Đại & Kernel](https://www.youtube.com/watch?v=dgeYb1e5RKk)

> [!info]- Video (EN — 04:17): EP14: Naive Bayes vs. SVM — Zero-Prob Trap, Add-α Smoothing, Max Margin & Kernels
> ![EP14: Naive Bayes vs. SVM — Zero-Prob Trap, Add-α Smoothing, Max Margin & Kernels](https://www.youtube.com/watch?v=HIQtx8eqrrw)

> [!info]- Video (VI — 04:12): Tập 15: Mạng Nơ-ron & Backprop — Suy Biến Tuyến Tính, Reverse-Mode AD & MLP
> ![Tập 15: Mạng Nơ-ron & Backprop — Suy Biến Tuyến Tính, Reverse-Mode AD & MLP](https://www.youtube.com/watch?v=5PpkPi_ELzM)

> [!info]- Video (EN — 04:34): EP15: Neural Nets & Backprop — Linear Collapse, Reverse-Mode AD & MLP
> ![EP15: Neural Nets & Backprop — Linear Collapse, Reverse-Mode AD & MLP](https://www.youtube.com/watch?v=Utjh1viDmyU)

> [!info]- Video (VI — 03:54): Tập 16: Kiến Trúc Học Sâu — CNN, RNN/LSTM, Transformer, Self-Attention & BERT/GPT
> ![Tập 16: Kiến Trúc Học Sâu — CNN, RNN/LSTM, Transformer, Self-Attention & BERT/GPT](https://www.youtube.com/watch?v=NfCDNl3VFW0)

> [!info]- Video (EN — 04:16): EP16: Deep Learning Architectures — CNN, LSTM, Transformer, Attention & BERT/GPT
> ![EP16: Deep Learning Architectures — CNN, LSTM, Transformer, Attention & BERT/GPT](https://www.youtube.com/watch?v=iWADn5NUVUw)

> [!info]- Video (VI — 04:21): Tập 17: Học Tăng Cường — TD, Q-Learning vs SARSA (Cliff Walking), DQN & IRL
> ![Tập 17: Học Tăng Cường — TD, Q-Learning vs SARSA (Cliff Walking), DQN & IRL](https://www.youtube.com/watch?v=v9ChZw-yQOA)

> [!info]- Video (EN — 04:18): EP17: Reinforcement Learning — TD, Q-Learning vs. SARSA (Cliff Walking) & DQN
> ![EP17: Reinforcement Learning — TD, Q-Learning vs. SARSA (Cliff Walking) & DQN](https://www.youtube.com/watch?v=s6qMZrUhZh8)

> Trọn bộ 18 tập: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]] | [Playlist VI](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [Playlist EN](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## 1. Phân loại Học máy & Khung lý thuyết đánh giá (AIMA Ch 19)

![[viz_ai_overfitting_gd.png]]
*Đánh đổi Bias–Variance (Underfitting vs. Overfitting) và ảnh hưởng của tốc độ học $\eta$ trong Gradient Descent.*

| Hình thái học | Dữ liệu đầu vào | Mục tiêu | Bài toán điển hình |
|---|---|---|---|
| **Supervised Learning** *(Có giám sát)* | Cặp $(\mathbf{x}_i, y_i)$ đã gán nhãn | Học ánh xạ $h: \mathcal{X} \to \mathcal{Y}$ khái quát hóa tốt | Phân lớp (Classification), Hồi quy (Regression) |
| **Unsupervised Learning** *(Không giám sát)* | Chỉ có $\mathbf{x}_i$, không nhãn | Tìm cấu trúc ẩn trong dữ liệu | Phân cụm ($k$-means), Giảm chiều (PCA), Phát hiện bất thường |
| **Reinforcement Learning** *(Học tăng cường)* | Trạng thái $s_t$, hành động $a_t$, phần thưởng $r_t$ | Học chính sách $\pi^*(s)$ tối đa hóa tổng thưởng chiết khấu | Chơi game (AlphaGo), Điều khiển robot, Xe tự hành |

### 1.1. Định nghĩa chuẩn, Kiến trúc ML & Khung rủi ro thống kê (UET `2026_Slides7_ML_basic.pdf`)
- **Định nghĩa Tom Mitchell (1997):** Một chương trình học từ **kinh nghiệm $E$** đối với **lớp tác vụ $T$** và **thước đo hiệu năng $P$**, nếu hiệu năng tại $T$ (đo bằng $P$) tăng lên theo $E$.
- **Kiến trúc hệ thống ML & Biểu diễn dữ liệu:** Gồm 2 pha tách biệt: **Learning** (tập huấn luyện $\to$ thuật toán học $\to$ mô hình $f$) và **Inference** (dữ liệu mới $\to$ mô hình $f \to$ dự đoán). Ma trận dữ liệu có kích thước $n \times (d+1)$ (1 đầu ra) hoặc $n \times (d+m)$ ($m$ đầu ra), với $n$ mẫu và $d$ đặc trưng (*raw*, *preprocessed* hoặc *hand-engineered* như **BoW**, **HoG**).
- **3 thành phần của thuật toán ML:** (1) **Họ hàm giả thuyết $\mathcal{F}$** (độ giàu biểu diễn gọi là **Capacity**, vd phân cấp $F_{\text{const}} \subset F_{\text{linear}} \subset F_{\text{polynomial}}$), (2) **Hàm mất mát $L$**, (3) **Thuật toán tối ưu hóa**.
- **Expected Risk vs Empirical Risk Minimization (ERM):**
  - Mục tiêu lý tưởng là cực tiểu hóa **lỗi tổng quát hóa (Expected Risk)** $R(f) = \mathbb{E}_{(x,y)\sim p}[L(f(x), y)]$ trên phân phối thực chưa biết $p(x, y)$.
  - Do không biết $p(x, y)$, pha huấn luyện dùng **ERM**: cực tiểu hóa mất mát trung bình $\hat{R}(f, D) = \frac{1}{n}\sum_{i=1}^n L(f(x_i), y_i)$ trên tập dữ liệu hữu hạn.
- **Liên hệ KL Divergence $\leftrightarrow$ NLL $\leftrightarrow$ MLE:**
  $$D_{\text{KL}}\big(p_{\text{data}} \| p_{\text{model}}\big) = \mathbb{E}_{x \sim p_{\text{data}}}\!\left[\log \frac{p_{\text{data}}(x)}{p_{\text{model}}(x)}\right] = -H(p_{\text{data}}) - \mathbb{E}_{x \sim p_{\text{data}}}\big[\log p_{\text{model}}(x)\big]$$
  Vì $-H(p_{\text{data}})$ là hằng số theo tham số mô hình, cực tiểu hóa KL Divergence tương đương cực tiểu hóa **Negative Log-Likelihood (NLL)** (ERM với log-loss), và tương đương **Maximum Likelihood Estimation (MLE)**.
- **4 tính chất toán học của MLE:** *Tính nhất quán (Consistency)*, *Tính chuẩn tiệm cận (Asymptotic Normality)*, *Tính hiệu quả (Efficiency)* (**đạt cận dưới Cramér–Rao** về phương sai nhỏ nhất trong lớp ước lượng không chệch tiệm cận), và **Tính bất biến (Invariance)** — tính chất quan trọng nhất cho Deep Learning vì cho phép xếp chồng nhiều lớp phi tuyến mà mục tiêu MLE vẫn bảo toàn ý nghĩa như một phép tái tham số hóa phân phối đầu ra.
- **Bảng phân biệt Siêu tham số (*Hyperparameters*) vs Tham số học được (*Learned Parameters*):**

| Mô hình | Siêu tham số (chọn trước khi học) | Tham số học được (từ dữ liệu) |
|---|---|---|
| **Logistic Regression** | Độ mạnh điều chuẩn $\lambda$, learning rate $\eta$ | Vector trọng số $\mathbf{w}$, hệ số chệch $b$ |
| **Linear / Kernel SVM** | Hệ số phạt $C$, loại kernel & tham số kernel ($\gamma$, bậc $d$) | Trọng số $\mathbf{w}, b$ (hoặc hệ số Lagrange $\alpha_i$, support vectors) |
| **Neural Network (MLP)** | Số tầng ẩn, số nơ-ron, hàm kích hoạt, $\eta$, batch size, dropout | Ma trận trọng số $\mathbf{W}^{(l)}$, vector bias $\mathbf{b}^{(l)}$ |
| **Decision Tree** | Độ sâu tối đa `max_depth`, số mẫu tối thiểu để tách, tiêu chí tách | Thuộc tính tách & ngưỡng chia tại từng nút trong cây |
| **$k$-NN** | Số láng giềng $k$, độ đo khoảng cách (Euclid, Manhattan...) | Không có tham số học tường minh (*non-parametric / lazy*) |

- **Double Descent, No Free Lunch & Dao cạo Occam:**
  - Học máy cổ điển tuân theo đường cong đánh đổi **Bias–Variance** hình chữ U; còn **Deep Learning** thể hiện đường cong **Double Descent** (khi vượt ngưỡng nội suy sang vùng quá tham số hóa *over-parameterization*, sai số test lại giảm bền vững).
  - **Định lý No Free Lunch:** Không tồn tại một thuật toán học máy đơn lẻ nào vượt trội mọi thuật toán khác trên tất cả mọi bài toán.
  - **Nguyên lý Dao cạo Occam (Occam's Razor):** Giữa các giả thuyết giải thích dữ liệu tốt ngang nhau, ưu tiên giả thuyết **đơn giản nhất** (ít tham số / capacity thấp hơn) để tăng khả năng tổng quát hóa.
- **Vòng đời dự án ML & Tài nguyên:** Theo Chip Huyen (*Designing Machine Learning Systems*): Xác định bài toán $\to$ Kỹ thuật dữ liệu $\to$ Phát triển mô hình $\to$ Triển khai $\to$ Giám sát & học liên tục $\to$ Đánh giá tác động kinh doanh. Nguồn dữ liệu chuẩn: UCI ML Repository, LDC, PennTree Bank, [Kaggle](https://www.kaggle.com/). Tham khảo thêm: [Machine Learning cơ bản](http://machinelearningcoban.com/), [Thống kê dữ liệu sinh ra mỗi ngày](https://explodingtopics.com/blog/data-generated-per-day) *(~363 triệu TB/ngày $\approx 0{,}36$ ZB/ngày theo tốc độ IDC 2023, dự báo lên ~1,08 ZB/ngày năm 2028; **92,9% là dữ liệu phi cấu trúc**; các trung tâm dữ liệu tiêu thụ ~415 TWh điện năm 2024 và dự báo tăng lên ~945 TWh năm 2030)*.

### 1.2. Đánh giá hiệu năng học máy (UET `2023_Slide3-Danh_gia_hieu_nang.pdf`)
- **Phân loại đánh giá:** **Đánh giá thực nghiệm (*Experimental*)** (chạy trên tập dữ liệu thực — phổ biến nhất) vs **Đánh giá phân tích (*Analytical*)** (chứng minh lý thuyết). Phân biệt rõ **Phương pháp đánh giá** (cách chia/lấy mẫu dữ liệu) và **Độ đo đánh giá** (công thức tính điểm).
- **Các yếu tố ảnh hưởng đến hiệu năng:** phân bố lớp (cân bằng vs mất cân bằng), chi phí phân loại sai (*misclassification cost*), kích thước tập huấn luyện (*train*), tập tối ưu (*validation*) và tập kiểm thử (*test*).
- **6 phương pháp lấy mẫu đánh giá:**

| Phương pháp | Cơ chế chia tập | Đặc điểm & Khi nào dùng |
|---|---|---|
| **Hold-out** | Chia cố định (vd $2/3$ train, $1/3$ test) | Nhanh, dùng khi tập dữ liệu $D$ **lớn** |
| **Stratified sampling** | Chia giữ nguyên tỷ lệ phân bố các lớp | Dùng khi dữ liệu **mất cân bằng hoặc nhỏ**; **không áp dụng cho hồi quy** |
| **Repeated hold-out** | Lặp hold-out nhiều lần rồi lấy trung bình | Giảm phương sai so với 1 lần, nhưng các tập test vẫn giao nhau |
| **$k$-fold Cross-Validation** | Chia $D$ thành $k$ phần bằng nhau ($k=5$ hoặc $10$), mỗi lần giữ 1 phần làm test (thường kết hợp *stratified*) | Mọi mẫu đều được kiểm thử đúng 1 lần; phù hợp dữ liệu **vừa và nhỏ** |
| **Leave-One-Out CV (LOOCV)** | $k = |D|$ (mỗi lần chừa đúng 1 mẫu làm test) | Không ngẫu nhiên hóa, **không phân tầng được**, chi phí tính toán rất cao; dùng khi $D$ **rất nhỏ** |
| **Bootstrap sampling** | Rút ngẫu nhiên **có hoàn lại** $n$ lần từ $n$ mẫu làm train; phần còn lại làm test | Xác suất một mẫu không được chọn vào train là $(1 - 1/n)^n \approx e^{-1} \approx \mathbf{36{,}8\%}$ (tập train chứa $\approx \mathbf{63{,}2\%}$ mẫu phân biệt); dùng khi $D$ **rất nhỏ** |

- **6 tiêu chí đánh giá mô hình:** (1) **Accuracy** (Phân lớp dùng hàm chỉ thị đúng/sai; Hồi quy dùng **MAE** $= \dfrac{1}{|D_{\text{test}}|}\sum_{x \in D_{\text{test}}} |d(x) - o(x)|$), (2) **Efficiency** (tốc độ huấn luyện & suy luận), (3) **Robustness** (ổn định trước nhiễu/dữ liệu thiếu), (4) **Scalability** (khả năng mở rộng với dữ liệu lớn), (5) **Interpretability** (khả năng giải thích), (6) **Complexity** (độ phức tạp mô hình — gắn với Dao cạo Occam).
- **Ma trận nhầm lẫn (*Confusion Matrix / Contingency Table*) & Các độ đo phân lớp:**
  Với từng lớp $i$, đếm 4 đại lượng: $TP_i$ (dương đúng), $FP_i$ (dương giả), $TN_i$ (âm đúng), $FN_i$ (âm giả):
  $$\text{Precision}_i = \frac{TP_i}{TP_i + FP_i}, \qquad \text{Recall}_i = \frac{TP_i}{TP_i + FN_i}, \qquad F_{1,i} = \frac{2 \cdot \text{Precision}_i \cdot \text{Recall}_i}{\text{Precision}_i + \text{Recall}_i}$$
  - **Macro-averaging** (trung bình đều theo số lớp $K$ — coi trọng ngang nhau cả lớp hiếm):
    $$P_{\text{macro}} = \frac{1}{K}\sum_{i=1}^K P_i, \qquad R_{\text{macro}} = \frac{1}{K}\sum_{i=1}^K R_i$$
  - **Micro-averaging** (gộp tổng $TP, FP, FN$ toàn cục trước khi chia — bị chi phối bởi lớp nhiều mẫu):
    $$P_{\text{micro}} = \frac{\sum_{i=1}^K TP_i}{\sum_{i=1}^K (TP_i + FP_i)}, \qquad R_{\text{micro}} = \frac{\sum_{i=1}^K TP_i}{\sum_{i=1}^K (TP_i + FN_i)}$$
  - *Xử lý mất cân bằng & độ đo mở rộng:* Undersampling, Oversampling, **SMOTE** (nội suy tuyến tính giữa $k$-NN lớp thiểu số); ưu tiên **PR-AUC** hơn ROC-AUC khi lớp dương rất hiếm; có thể dùng **Weighted-average** (trọng số theo kích thước lớp).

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

![[viz_ai_svm_margin_mlp.png]]
*Siêu phẳng phân tách lề cực đại của SVM cùng các Support Vectors (trái) và kiến trúc mạng nơ-ron MLP với chiều Lan truyền xuôi / Lan truyền ngược (phải).*

### 2.1. Cây quyết định (Decision Trees — ID3 / CART)
Xây dựng cây theo chiến lược tham lam **chia để trị**: chọn thuộc tính phân tách làm **giảm bất thuần khiết (impurity)** nhiều nhất.
- **Entropy** đo độ hỗn loạn của tập $S$ với phân phối nhãn $\{p_k\}$:
  $$H(S) = -\sum_{k=1}^K p_k \log_2 p_k \qquad (\text{quy ước } 0\log_2 0 = 0)$$
- **Information Gain** khi tách tập $S$ theo thuộc tính $A$:
  $$IG(S, A) = H(S) - \sum_{v \in \text{Values}(A)} \frac{|S_v|}{|S|} H(S_v)$$
- **Chống Overfitting cho cây:** **$\chi^2$-Pruning / Cost-complexity pruning** (cắt tỉa cành không đóng góp ý nghĩa thống kê), giới hạn độ sâu `max_depth`.

### 2.2. Mô hình tuyến tính, k-NN, SVM & Ensemble
- **Perceptron (Phân lớp tuyến tính trực tuyến — Binary & Multi-Class):**
  - *Binary Perceptron ($y \in \{-1, +1\}$):* dự đoán $\hat{y} = \operatorname{sign}(\mathbf{w}^\top \mathbf{f}(x))$. Nếu đoán đúng thì giữ nguyên; nếu đoán sai ($\hat{y} \ne y^*$), cập nhật trọng số:
    $$\mathbf{w} \leftarrow \mathbf{w} + y^* \, \mathbf{f}(x)$$
  - *Multi-Class Perceptron:* mỗi lớp $y$ giữ một vector trọng số $\mathbf{w}_y$; dự đoán $\hat{y} = \arg\max_y \mathbf{w}_y^\top \mathbf{f}(x)$. Khi đoán sai ($\hat{y} \ne y^*$), cộng đặc trưng cho lớp đúng và trừ ở lớp đoán nhầm:
    $$\mathbf{w}_{y^*} \leftarrow \mathbf{w}_{y^*} + \mathbf{f}(x), \qquad \mathbf{w}_{\hat{y}} \leftarrow \mathbf{w}_{\hat{y}} - \mathbf{f}(x)$$
  - *Tính chất & hạn chế:* chắc chắn hội tụ sau hữu hạn bước nếu dữ liệu **tách được tuyến tính** (*linearly separable*); nhưng sẽ dao động không dừng (*thrashing*) nếu dữ liệu nhiễu/không tách tuyến tính và chỉ dừng ở biên bất kỳ (không tối ưu hóa margin như SVM, không trả về xác suất như Logistic Regression).
- **Linear Regression:** $\hat{y} = \mathbf{w}^\top \mathbf{x} + b$, tối thiểu hóa MSE $\sum (y_i - \hat{y}_i)^2$ (nghiệm giải tích Normal Equation hoặc **Gradient Descent**: $\mathbf{w} \leftarrow \mathbf{w} - \eta \nabla_{\mathbf{w}} \text{Loss}$).
- **Logistic Regression (Nhị phân & Đa lớp Softmax):**
  - *Nhị phân:* $\hat{p} = \sigma(\mathbf{w}^\top \mathbf{x} + b) = \dfrac{1}{1 + e^{-(\mathbf{w}^\top \mathbf{x} + b)}}$, tối thiểu hóa **Binary Cross-Entropy**.
  - *Đa lớp (Multi-Class / Softmax Regression):* $P(y = k \mid \mathbf{x}) = \dfrac{e^{\mathbf{w}_k^\top \mathbf{x}}}{\sum_j e^{\mathbf{w}_j^\top \mathbf{x}}}$, tối thiểu hóa **Categorical Cross-Entropy** (vừa trả về phân phối xác suất chuẩn hóa vừa có bài toán tối ưu lồi).
- **$k$-Nearest Neighbors ($k$-NN):** học lười (*non-parametric / lazy learning*), phân lớp theo đa số $k$ điểm gần nhất (nhạy cảm với thang đo $\to$ cần chuẩn hóa đặc trưng và chịu lời nguyền số chiều *Curse of Dimensionality*).
- **Support Vector Machine (SVM):** tìm siêu phẳng tối đa hóa **biên (margin)** $\dfrac{2}{\|\mathbf{w}\|}$ giữa các lớp; kết hợp **Kernel Trick** ($K(\mathbf{x}_i, \mathbf{x}_j) = \phi(\mathbf{x}_i)^\top \phi(\mathbf{x}_j)$, như RBF / Polynomial) để phân tách phi tuyến.
- **Ensemble Learning (Học kết hợp):**
  - **Bagging & Random Forest:** huấn luyện nhiều cây độc lập trên các mẫu Bootstrap + chọn ngẫu nhiên tập con đặc trưng tại mỗi nút tách $\implies$ **giảm Variance**.
  - **Boosting (AdaBoost / Gradient Boosting / XGBoost):** huấn luyện tuần tự, mô hình sau tập trung sửa lỗi của mô hình trước $\implies$ **giảm Bias**.

### 2.3. Học Bayes, Phân lớp Naive Bayes & So sánh với SVM (UET `2026_Slide2_BayesML.pdf`)

#### Lý thuyết quyết định Bayes (*Bayesian Decision Theory*) & MAP vs ML
- **Định lý Bayes:** $P(h \mid d) = \dfrac{P(d \mid h)\,P(h)}{P(d)}$ (gồm *prior* $P(h)$, *likelihood* $P(d \mid h)$, *evidence* $P(d)$, *posterior* $P(h \mid d)$).
  - *Ví dụ xét nghiệm ung thư kinh điển:* $P(\text{cancer}) = 0{,}008$, $P(\oplus \mid \text{cancer}) = 0{,}98$ (TP), $P(\ominus \mid \neg\text{cancer}) = 0{,}97$ (TN). Khi có kết quả dương tính $\oplus$: $P(\text{cancer} \mid \oplus) \propto 0{,}98 \times 0{,}008 = 0{,}00784$, còn $P(\neg\text{cancer} \mid \oplus) \propto 0{,}03 \times 0{,}992 = 0{,}02976 \implies h_{\text{MAP}} = \neg\text{cancer}$ (chỉ $\approx 20{,}8\%$ mắc bệnh dù test chính xác $98\%$!).
- **Tối ưu theo hàm mất mát 0–1:** Tổn thất kỳ vọng khi chọn $x$ là $\sum_{x^*} L(x, x^*) P(x^* \mid e)$. Với hàm mất mát $0\text{–}1$ ($L(x, x^*)=0$ nếu $x=x^*$, ngược lại $=1$), tổn thất kỳ vọng bằng $1 - P(x \mid e)$ $\implies$ chọn giả thuyết **MAP** ($h_{\text{MAP}} = \arg\max_h P(h \mid d)$) là tối ưu về mặt lý thuyết quyết định. Nếu các giả thuyết đồng xác suất tiên nghiệm thì MAP suy về **ML** ($h_{\text{ML}} = \arg\max_h P(d \mid h)$).

#### Phân lớp Naive Bayes (Categorical & Multinomial)
Dựa trên định lý Bayes và **giả thiết độc lập có điều kiện ("ngây thơ")** giữa các đặc trưng khi biết nhãn lớp $c$:
$$P(c \mid \mathbf{x}) = \frac{P(c) P(\mathbf{x} \mid c)}{P(\mathbf{x})} \propto P(c) \prod_{j} P(x_j \mid c)$$
*(Do $P(\mathbf{x})$ giống nhau với mọi lớp $c$, khi phân lớp chỉ cần so sánh tử số. Các ví dụ bảng kinh điển trong slide: **Play Tennis** 14 ngày và **Buys Computer** 14 dòng).*

1. **Categorical Naive Bayes** *(dữ liệu bảng thuộc tính rời rạc — vd: Play Tennis, Buys Computer, chẩn đoán bệnh)*:
   - Tiên nghiệm: $P(c) = \dfrac{\text{count}(c)}{N}$.
   - **Làm trơn Laplace tổng quát ($P_{\text{LAP}, k}$):** Với $k$ là độ mạnh của tiên nghiệm đều ($k = 0$ là ước lượng ML; $k = 1$ là Add-1 Laplace):
     $$P_{\text{LAP}, k}(x) = \frac{c(x) + k}{N + k|X|}, \qquad P_{\text{LAP}, k}(x_j = v \mid c) = \frac{\text{count}(x_j = v, c) + k}{\text{count}(c) + k |V_j|}$$
     *(Nếu không làm trơn $k = 0$, chỉ một cặp $(x_j = v, c)$ xuất hiện $0$ lần sẽ kéo cả tích xác suất về $0$).*
2. **Multinomial Naive Bayes** *(phân loại văn bản: Spam/Ham, phân tích cảm xúc)*:
   - Biểu diễn văn bản theo **túi từ (*Bag-of-Words*)** (ngoài ra NLP còn dùng **TF-IDF / m-idf**, **n-grams**, nhãn từ loại **POS**): $\mathbf{x} = [x_1, x_2, \dots, x_V]$ với $V$ là kích thước từ điển (*vocabulary*) và $x_i$ là số lần từ $w_i$ xuất hiện trong văn bản.
   - **Làm trơn Laplace / Add-$\alpha$ Smoothing** (tránh xác suất $0$ cho từ chưa thấy trong lớp $c$):
     $$P(w_i \mid c) = \frac{\text{count}(w_i, c) + \alpha}{\sum_{w \in V} \text{count}(w, c) + \alpha V}$$
     *(Add-1 Laplace Smoothing ứng với $\alpha = 1$; chú ý mẫu số cộng $\alpha \cdot V$ chứ không phải $\alpha$).*
   - **Chống tràn dưới (*Numerical Underflow*) bằng Log-xác suất:** Khi văn bản dài, tích nhiều xác suất nhỏ dễ tràn về $0$ trên dấu phẩy động $\implies$ lấy $\log$ hai vế (đồng biến):
     $$\hat{c} = \arg\max_{c} \left( \log P(c) + \sum_{i=1}^{V} x_i \log P(w_i \mid c) \right)$$
   - *Lưu ý cài đặt & tối ưu thực nghiệm (Julian Stier — 20 Newsgroups):*
     - Bỏ qua mẫu số $P(\mathbf{x})$ chỉ hợp lệ khi lấy $\arg\max$ để chọn nhãn; nếu cần **phân phối xác suất hậu nghiệm chuẩn hóa** thực sự thì phải chia lại cho tổng $P(\mathbf{x}) = \sum_c P(c) P(\mathbf{x} \mid c)$.
     - Khởi tạo ma trận đếm cần truyền tuple kích thước `np.zeros((len(X), len(word_idx)), dtype=np.int32)` (tránh lỗi `np.zeros(m, n)` hiểu nhầm `n` là `dtype`) và ưu tiên ma trận thưa khi $V$ lớn.
     - Trên tập 20 Newsgroups, `MultinomialNB` cơ bản đạt ~77,28%; khi kết hợp **TF-IDF + bigram `(1, 2)` + giảm hệ số làm trơn $\alpha = 0{,}1$**, độ chính xác tăng lên **81,78%**.
3. **Gaussian Naive Bayes (GNB)** *(đặc trưng liên tục $x_j \in \mathbb{R}$)*:
   - Giả sử mỗi đặc trưng $x_j$ trong lớp $c$ tuân theo phân phối chuẩn $P(x_j \mid c) = \mathcal{N}(x_j \mid \mu_{jc}, \sigma_{jc}^2)$, với $\mu_{jc}, \sigma_{jc}^2$ ước lượng bằng trung bình và phương sai mẫu của lớp $c$.
   - **Liên hệ Generative (Naive Bayes) vs Discriminative (Logistic Regression) *(Tom Mitchell)*:**
     - Khi GNB dùng chung phương sai giữa các lớp ($\sigma_{j0} = \sigma_{j1}$), xác suất hậu nghiệm $P(c \mid \mathbf{x})$ có **cùng dạng hàm logistic** tuyến tính với Logistic Regression.
     - **Đánh đổi hội tụ vs sai số tiệm cận (Ng & Jordan):** Naive Bayes (Generative) hội tụ nhanh hơn rất nhiều khi **dữ liệu ít** ($O(\log d)$ mẫu) nhưng có **sai số tiệm cận lớn hơn** nếu giả thiết độc lập có điều kiện bị vi phạm; ngược lại, Logistic Regression (Discriminative) cần nhiều mẫu hơn ($O(d)$ mẫu) để hội tụ nhưng đạt **sai số tiệm cận thấp hơn** khi dữ liệu lớn.
   - *Tài liệu & Đường link tham khảo (Slide BayesML):* [Tom Mitchell — Generative & Discriminative Classifiers: Naive Bayes & Logistic Regression](https://www.cs.cmu.edu/~tom/mlbook/NBayesLogReg.pdf), [Text Classification with Naive Bayes in NumPy](https://julianstier.com/posts/2021/01/text-classification-with-naive-bayes-in-numpy/), [CMU Naive Bayes](http://www-2.cs.cmu.edu/afs/cs/project/theo-11/www/naive-bayes.html), [Demo BoW Tag Cloud (PrezTags)](http://chir.ag/projects/preztags/).

#### So sánh SVM vs Naive Bayes & Mở rộng SVM cho $n$ lớp

| Tiêu chí | **SVM (Support Vector Machine)** | **Naive Bayes** |
|---|---|---|
| **Bản chất mô hình** | **Discriminative** (học trực tiếp siêu phẳng biên cực đại) | **Generative** (học $P(c)$ và $P(\mathbf{x} \mid c)$) |
| **Ưu điểm** | Độ chính xác cao, xử lý tốt dữ liệu phi tuyến (qua **Kernel Trick**) và không gian nhiều chiều; ít bị overfit nhờ tối đa hóa lề (*margin*) | Huấn luyện và suy luận **cực nhanh** ($O(Nd)$), cài đặt đơn giản, hoạt động tốt ngay cả khi dữ liệu ít, xử lý tự nhiên bài toán nhiều lớp & văn bản thưa |
| **Nhược điểm** | Huấn luyện chậm khi số mẫu $N$ rất lớn; nhạy cảm với thang đo đặc trưng (bắt buộc chuẩn hóa) và siêu tham số ($C$, kernel); khó giải thích trực tiếp | Giả thiết độc lập có điều kiện thường bị vi phạm trong thực tế; ước lượng xác suất hậu nghiệm kém chính xác (*overconfident*); ranh giới quyết định yếu với quan hệ phi tuyến phức tạp |

- **Tại sao SVM suy luận (và dự đoán) nhanh?**
  - Hàm quyết định chỉ tính tổng trên tập con nhỏ các **Support Vectors** ($\alpha_i > 0$):
    $$f(\mathbf{x}) = \operatorname{sign}\!\left( \sum_{i \in SV} \alpha_i y_i K(\mathbf{x}_i, \mathbf{x}) + b \right)$$
    Toàn bộ các điểm nằm ngoài lề đều có $\alpha_i = 0$ nên **bị loại bỏ hoàn toàn** khi dự đoán (với Linear SVM còn rút về đúng 1 tích vô hướng $\mathbf{w}^\top \mathbf{x} + b$). Ngoài ra, bài toán tối ưu là **lồi bậc hai (convex QP)** nên đảm bảo nghiệm toàn cục duy nhất (và giải nhanh bằng thuật toán SMO).
- **Mở rộng SVM nhị phân cho bài toán phân $n$ lớp ($n > 2$):**
  1. **One-vs-Rest (OvR / One-vs-All):** Huấn luyện **$n$ bộ phân lớp nhị phân** (bộ thứ $k$ phân biệt lớp $k$ với $n-1$ lớp còn lại). Khi dự đoán, chọn lớp có giá trị hàm quyết định $f_k(\mathbf{x})$ (khoảng cách có dấu tới siêu phẳng) **lớn nhất**. *Ưu:* ít mô hình; *Nhược:* mất cân bằng lớp ($1$ đấu $n-1$).
  2. **One-vs-One (OvO):** Huấn luyện **$\binom{n}{2} = \dfrac{n(n-1)}{2}$ bộ phân lớp** cho mọi cặp lớp $(i, j)$. Khi dự đoán, đưa $\mathbf{x}$ qua toàn bộ các bộ và chọn lớp thắng bằng **bỏ phiếu đa số (*majority voting*)**. *Ưu:* mỗi bộ học trên tập nhỏ cân bằng hơn; *Nhược:* số mô hình tăng bậc hai $O(n^2)$ khi $n$ lớn.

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

#### Thiết kế kiến trúc MLP & Thuật toán Backpropagation hiệu quả (Vector hóa)
**Bài toán mẫu kinh điển:** Nhận diện chữ số viết tay ($0 \to 9$) từ ảnh xám kích thước $8 \times 8$ bằng mạng *feed-forward fully-connected* (MLP) có **1 tầng ẩn gồm 10 nơ-ron**.

1. **Thiết kế kiến trúc & Đếm tham số:**
   - **Tầng đầu vào (Input Layer):** Trải phẳng (*flatten*) ảnh $8 \times 8$ thành vector $\mathbf{x} \in \mathbb{R}^{64}$ (chuẩn hóa giá trị pixel về $[0, 1]$ hoặc chuẩn hóa $z$-score).
   - **Tầng ẩn (Hidden Layer):** $10$ nơ-ron, hàm kích hoạt phi tuyến **ReLU** $g(z) = \max(0, z)$ (khởi tạo trọng số He $\mathbf{W}^{(1)} \in \mathbb{R}^{10 \times 64}$, $\mathbf{b}^{(1)} \in \mathbb{R}^{10}$).
   - **Tầng đầu ra (Output Layer):** $10$ nơ-ron ứng với 10 lớp chữ số ($0 \dots 9$), hàm kích hoạt **Softmax** $\hat{y}_k = \dfrac{e^{z_k}}{\sum_{j=0}^9 e^{z_j}}$ (trọng số $\mathbf{W}^{(2)} \in \mathbb{R}^{10 \times 10}$, $\mathbf{b}^{(2)} \in \mathbb{R}^{10}$).
   - **Hàm mất mát:** **Categorical Cross-Entropy** trên nhãn one-hot $\mathbf{y} \in \{0, 1\}^{10}$:
     $$\mathcal{L} = -\frac{1}{m} \sum_{i=1}^{m} \sum_{k=0}^{9} y_{i,k} \log \hat{y}_{i,k}$$
   - **Tổng số tham số huấn luyện:** $(64 \times 10 + 10) + (10 \times 10 + 10) = 650 + 110 = \mathbf{760}$ tham số.

2. **Thuật toán Backpropagation hiệu quả (Mini-batch vector hóa, kích thước lô $m$):**
   Với $\mathbf{X} \in \mathbb{R}^{64 \times m}$, nhãn one-hot $\mathbf{Y} \in \mathbb{R}^{10 \times m}$, tốc độ học $\eta$, lặp qua các epoch & mini-batch:
   - **Bước 1 — Forward pass** *(lưu các giá trị trung gian $\mathbf{Z}^{(1)}, \mathbf{A}^{(1)}, \hat{\mathbf{Y}}$ để tái sử dụng)*:
     $$\mathbf{Z}^{(1)} = \mathbf{W}^{(1)} \mathbf{X} + \mathbf{b}^{(1)}, \qquad \mathbf{A}^{(1)} = \operatorname{ReLU}(\mathbf{Z}^{(1)})$$
     $$\mathbf{Z}^{(2)} = \mathbf{W}^{(2)} \mathbf{A}^{(1)} + \mathbf{b}^{(2)}, \qquad \hat{\mathbf{Y}} = \operatorname{softmax}(\mathbf{Z}^{(2)})$$
   - **Bước 2 — Backward pass** *(Reverse-mode AD — tránh vòng lặp từng nơ-ron bằng phép nhân ma trận BLAS/GPU)*:
     - Đạo hàm tầng ra (kết hợp **Softmax + Cross-Entropy** rút gọn trực tiếp):
       $$\boldsymbol{\delta}^{(2)} = \frac{\partial \mathcal{L}_{\text{sum}}}{\partial \mathbf{Z}^{(2)}} = \hat{\mathbf{Y}} - \mathbf{Y} \in \mathbb{R}^{10 \times m}$$
     - Gradient tham số tầng 2:
       $$\nabla_{\mathbf{W}^{(2)}} = \frac{1}{m} \boldsymbol{\delta}^{(2)} \mathbf{A}^{(1)\top}, \qquad \nabla_{\mathbf{b}^{(2)}} = \frac{1}{m} \sum_{i=1}^{m} \boldsymbol{\delta}^{(2)}_{:,i}$$
     - Lan truyền tín hiệu lỗi ngược về tầng ẩn ($\odot$ là nhân từng phần tử):
       $$\boldsymbol{\delta}^{(1)} = \big(\mathbf{W}^{(2)\top} \boldsymbol{\delta}^{(2)}\big) \odot \mathbb{I}\!\left(\mathbf{Z}^{(1)} > 0\right) \in \mathbb{R}^{10 \times m}$$
     - Gradient tham số tầng 1:
       $$\nabla_{\mathbf{W}^{(1)}} = \frac{1}{m} \boldsymbol{\delta}^{(1)} \mathbf{X}^\top, \qquad \nabla_{\mathbf{b}^{(1)}} = \frac{1}{m} \sum_{i=1}^{m} \boldsymbol{\delta}^{(1)}_{:,i}$$
   - **Bước 3 — Cập nhật tham số** *(SGD / Momentum / Adam; có thể thêm $L_2$ weight decay $\lambda \mathbf{W}^{(l)}$)*:
     $$\mathbf{W}^{(l)} \leftarrow \mathbf{W}^{(l)} - \eta \nabla_{\mathbf{W}^{(l)}}, \qquad \mathbf{b}^{(l)} \leftarrow \mathbf{b}^{(l)} - \eta \nabla_{\mathbf{b}^{(l)}} \qquad (l = 1, 2)$$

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
  - **Feature-Based Approximate Q-Learning (Xấp xỉ tuyến tính theo đặc trưng):** Thay vì lưu bảng $Q(s, a)$ cho từng trạng thái, biểu diễn $Q$ là tổ hợp tuyến tính của $n$ hàm đặc trưng $f_i(s, a)$:
    $$Q_{\mathbf{w}}(s, a) = \sum_{i=1}^n w_i f_i(s, a)$$
    Với mỗi trải nghiệm $(s, a, r, s')$, tính sai số TD và cập nhật từng trọng số (bản chất là bước Gradient Descent trên $\frac{1}{2}\text{difference}^2$):
    $$\text{difference} = \Big(r + \gamma \max_{a'} Q_{\mathbf{w}}(s', a')\Big) - Q_{\mathbf{w}}(s, a), \qquad w_i \leftarrow w_i + \alpha \cdot \text{difference} \cdot f_i(s, a)$$
    *(Giúp tổng quát hóa kiến thức sang các trạng thái chưa từng gặp chỉ với vài chục trọng số thay vì hàng triệu trạng thái!)*
  - **Deep Q-Network (DQN):** thay xấp xỉ tuyến tính bằng mạng nơ-ron $Q_\theta(s, a)$ (kèm Experience Replay & Target Network).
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
