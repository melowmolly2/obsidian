---
tags:
  - AI
  - NLP
  - Computer-Vision
  - Robotics
  - AI-Ethics
  - AI-Safety
  - AIMA4e
---

# Bài 10 — Ứng dụng AI (NLP – Vision – Robotics) & Đạo đức, An toàn AI

> [!abstract] Mục tiêu bài học
> - Nắm bức tranh tổng quan các miền ứng dụng lớn trong AIMA 4e Ch 24–27: **Xử lý ngôn ngữ tự nhiên (NLP)**, **Thị giác máy tính (Computer Vision)** và **Người máy học (Robotics)**.
> - Hiểu sâu vấn đề **Triết học, Đạo đức & An toàn AI (AIMA Ch 28–29)**: **Value Alignment** (*King Midas* & *Gorilla Problem*), **AI Fairness / Bias**, **Transparency**, **Privacy**, **Lethal Autonomous Weapons**, **Phòng Trung Hoa** và **3 trụ cột ứng dụng AI**.

← Trước đó: [[Bài 9 - Học máy, Học sâu và Học tăng cường]] | Tiếp theo → [[Sổ tay ôn thi - Trí tuệ nhân tạo]]


<!-- YT_VIDEO_LINKS_START -->
> [!info]+ Video (VI — 03:54): Tập 16: Kiến Trúc Học Sâu — CNN, RNN/LSTM, Transformer, Self-Attention & BERT/GPT
> ![Tập 16: Kiến Trúc Học Sâu — CNN, RNN/LSTM, Transformer, Self-Attention & BERT/GPT](https://www.youtube.com/watch?v=NfCDNl3VFW0)

> [!info]- Video (EN — 04:16): EP16: Deep Learning Architectures — CNN, LSTM, Transformer, Attention & BERT/GPT
> ![EP16: Deep Learning Architectures — CNN, LSTM, Transformer, Attention & BERT/GPT](https://www.youtube.com/watch?v=iWADn5NUVUw)

> [!info]+ Video (VI — 04:27): Tập 18 (Tập Kết): Robotics, Triết Học, Đạo Đức AI & Bản Đồ Toàn Khóa
> ![Tập 18 (Tập Kết): Robotics, Triết Học, Đạo Đức AI & Bản Đồ Toàn Khóa](https://www.youtube.com/watch?v=oc2KO6i9wSw)

> [!info]- Video (EN — 04:27): EP18 (Finale): Robotics, AI Philosophy, Ethics, Safety & Full Course Map
> ![EP18 (Finale): Robotics, AI Philosophy, Ethics, Safety & Full Course Map](https://www.youtube.com/watch?v=IkC5K93ry8Y)

> Trọn bộ 18 tập: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]] | [Playlist VI](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [Playlist EN](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## 1. Các miền ứng dụng AI chủ lực (AIMA Ch 24–27)

### 1.1. Xử lý ngôn ngữ tự nhiên (NLP — Ch 24–25)
- **Mô hình ngôn ngữ thống kê ($n$-gram):** xấp xỉ xác suất chuỗi từ bằng cửa sổ $n-1$ từ trước: $P(w_t \mid w_1^{t-1}) \approx P(w_t \mid w_{t-n+1}^{t-1})$, kết hợp làm trơn (*Smoothing*).
- **Văn phạm phi ngữ cảnh (CFG) & Phân tích cú pháp:** thuật toán **CYK** (quy hoạch động, đưa về dạng chuẩn Chomsky CNF, $O(|w|^3)$).
- **Biểu diễn từ phân tán (Word Embeddings):** Word2Vec, GloVe mã hóa ngữ nghĩa thành vector dày đặc (*vua - đàn ông + phụ nữ $\approx$ nữ hoàng*).
- **Deep Learning cho NLP:** Seq2Seq + Attention, **BERT** (Masked Language Modeling hai chiều) và **GPT / LLMs** (Autoregressive Transformer quy mô lớn, In-context learning, RLHF).

### 1.2. Thị giác máy tính (Computer Vision — Ch 27)
- **Từ pixel đến ngữ nghĩa:** lọc ảnh (Edge detection / Sobel), trích xuất đặc trưng, tái tạo 3D (Stereo vision, Structure from Motion).
- **Bài toán chính:** Phân loại ảnh (*Classification*), Phát hiện vật thể (*Object Detection* — R-CNN, YOLO), Phân đoạn ngữ nghĩa (*Semantic/Instance Segmentation*), Khôi phục/Tạo sinh ảnh (Diffusion Models).

### 1.3. Người máy học (Robotics — Ch 26)
- **Cảm biến & Cơ cấu chấp hành:** LiDAR, IMU, Encoder; động học thuận/ngược (*Forward/Inverse Kinematics*).
- **Định vị & Lập bản đồ đồng thời (SLAM):** lọc hạt (*Particle Filter* / Monte Carlo Localization) và *EKF-SLAM* để robot vừa biết mình đang ở đâu vừa vẽ bản đồ môi trường.
- **Lập kế hoạch chuyển động (Motion Planning):** không gian cấu hình (*Configuration Space*), **PRM (Probabilistic Roadmap)** và **RRT (Rapidly-exploring Random Trees)**.

---

## 2. Triết học AI (AIMA Ch 28)

### 2.1. Weak AI vs Strong AI
- **Weak AI:** giả thuyết cho rằng máy móc có thể *hành xử như thể* chúng thông minh (công cụ giải quyết bài toán cụ thể).
- **Strong AI:** giả thuyết cho rằng máy móc có thể thực sự *tư duy có ý thức* và trải nghiệm tinh thần như con người.

### 2.2. Phản biện Phòng Trung Hoa (Chinese Room — John Searle)
- *Lập luận:* Một người không biết tiếng Trung ngồi trong phòng kín, nhận ký tự tiếng Trung qua khe cửa, tra quyển sách quy tắc bằng tiếng Anh để ghép ký tự trả ra ngoài. Bên ngoài tưởng người đó hiểu tiếng Trung, nhưng bên trong chỉ thao tác **cú pháp (syntax)** mà không có **ngữ nghĩa (semantics) / ý thức**.
- *Phản hồi từ AI:* Hệ thống tổng thể (căn phòng + sách quy tắc + người) *là* thứ hiểu; hiểu biết không nằm ở từng nơ-ron/CPU đơn lẻ mà là tính chất trồi lên (*emergent*) ở cấp hệ thống.

---

## 3. Đạo đức & An toàn AI (AIMA Ch 29 & Slide UET 2026)

> [!note] Ba trụ cột ứng dụng AI (Slide bài giảng Đạo đức AI)
> Một hệ thống AI bền vững và có trách nhiệm phải đứng trên 3 trụ cột cân bằng:
> 1. **Technology** (Công nghệ — chính xác, hiệu quả)
> 2. **Ethics** (Đạo đức — công bằng, minh bạch, tôn trọng quyền riêng tư & an toàn)
> 3. **Value** (Giá trị — mang lại lợi ích thực cho con người và xã hội)

### 3.1. Vấn đề Căn chỉnh giá trị (Value Alignment) — Nguy cơ lớn nhất
Trong mô hình chuẩn (*Standard Model*), tác nhân tối ưu hóa **một hàm mục tiêu cố định** do con người viết ra. Nhưng nếu mục tiêu chỉ định thiếu dù chỉ một chi tiết nhỏ, AI càng thông minh càng gây thảm họa:
- **Bài toán Vua Midas (King Midas Problem):** chỉ định sai mục tiêu (mọi thứ chạm vào hóa vàng $\implies$ con cái, thức ăn đều hóa vàng!). AI tối ưu tuyệt đối hàm phần thưởng sai lệch (*Reward Hacking / Specification Gaming*) mà bỏ qua các giá trị ngầm hiểu của con người.
- **Bài toán Khỉ đột (Gorilla Problem):** tương tự việc loài khỉ đột hiện tại mất quyền kiểm soát tương lai vì tạo ra loài thông minh hơn hẳn (con người); nếu AI siêu việt không có mục tiêu gắn chặt với lợi ích nhân loại, nhân loại có thể mất quyền kiểm soát (*Loss of Control*).
- **Giải pháp hướng tiếp cận mới của AIMA 4e (Provably Beneficial AI):** thiết kế tác nhân **khiêm tốn (uncertain)** về hàm mục tiêu của con người, luôn sẵn sàng hỏi ý kiến, học sở thích từ hành vi người dùng (IRL), và **chấp nhận bị tắt nguồn (corrigibility / off-switch problem)**.

### 3.2. Các nguyên tắc Đạo đức AI thực tiễn
| Trụ cột rủi ro | Biểu hiện thực tế | Hướng khắc phục |
|---|---|---|
| **Fairness & Bias (Thiên kiến)** | Mô hình tuyển dụng/tín dụng/tư pháp phân biệt đối xử do dữ liệu lịch sử thiên lệch hoặc dùng biến đại diện (*proxy variables*) | Kiểm toán công bằng (*Fairness audits*), cân bằng dữ liệu, ràng buộc công bằng thống kê |
| **Transparency & Explainability (XAI)** | "Hộp đen" Deep Learning không giải thích được lý do từ chối khoản vay hay chẩn đoán bệnh | LIME, SHAP, trích xuất luật giải thích, **Model Cards / Datasheets** |
| **Accountability (Trách nhiệm)** | Khi xe tự hành gây tai nạn, ai chịu trách nhiệm (lập trình viên, hãng xe hay chủ xe)? | Khung pháp lý rõ ràng, nhật ký kiểm toán (*audit logs*) |
| **Privacy & Security** | Rò rỉ dữ liệu cá nhân từ mô hình sinh; tấn công đối kháng (*Adversarial Examples*), Data Poisoning | **Differential Privacy**, Federated Learning, kiểm thử an ninh mô hình |
| **Autonomy & Weapons** | Vũ khí tự hành sát thương (**LAWS**), thao túng dư luận bằng Deepfake / thuật toán gợi ý | Quy ước cấm vũ khí tự hành không có giám sát con người (*Human-in-the-loop*), gắn nhãn nội dung AI |

### 3.3. Cập nhật theo bài giảng Đạo đức AI UET 2026 (TS. Nguyễn Văn Vinh — `Enthics AI 2026_ver3.pdf`)
- **Nguyên tắc sử dụng AI an toàn theo tiêu chuẩn 3C:** **Clarity** (rõ ràng) — **Control** (kiểm soát) — **Critical thinking** (tư duy phản biện); dùng AI có hiểu biết (tiết kiệm điện/nước/chi phí tính toán — vd: [nói "cảm ơn" với ChatGPT tốn hàng triệu USD tiền điện](https://thanhnien.vn/nguoi-dung-noi-cam-on-chatgpt-openai-ton-10-trieu-usd-tien-dien-185250422085417497.htm)) và coi AI là công cụ hỗ trợ, không quyết định thay con người.
- **Khung pháp lý & nguyên tắc tại Việt Nam (2024–2026):**
  - *Các nguyên tắc sử dụng AI có trách nhiệm* (2024).
  - **[Luật Dữ liệu](https://vanban.chinhphu.vn/?pageid=27160&docid=212488&classid=1&orggroupid=1)** (ban hành `30/11/2024`, hiệu lực `01/07/2025`).
  - **[Luật Bảo vệ dữ liệu cá nhân](https://chinhphu.vn/?pageid=27160&docid=214590&classid=1&typegroupid=3)** (ban hành `26/06/2025`, hiệu lực `01/01/2026`).
  - **[Luật Trí tuệ nhân tạo số 134/2025/QH15](https://vanban.chinhphu.vn/?pageid=27160&docid=216334&classid=1&typegroupid=3)** (ban hành `10/12/2025`, hiệu lực `01/03/2026`; gồm 8 chương, 35 điều, lấy con người làm trung tâm):
    - *Phân loại theo 3 mức rủi ro (Điều 10 & 13):* **Rủi ro cao** bắt buộc đánh giá sự phù hợp trước khi đưa vào sử dụng (hoặc khi thay đổi đáng kể) và chịu kiểm tra định kỳ; **rủi ro trung bình** phải lập hồ sơ phân loại, giám sát qua báo cáo/chọn mẫu/đánh giá độc lập; **rủi ro thấp** khuyến khích công khai thông tin minh bạch.
    - *Các hành vi bị nghiêm cấm (Điều 7):* dùng AI/deepfake lừa dối, thao túng nhận thức có chủ đích gây tổn hại nghiêm trọng; lợi dụng điểm yếu nhóm dễ bị tổn thương (trẻ em, người cao tuổi, người khuyết tật...); thu thập/huấn luyện dữ liệu trái luật dữ liệu, bảo vệ dữ liệu cá nhân, SHTT, an ninh mạng; **cản trở hoặc vô hiệu hóa cơ chế giám sát, kiểm soát của con người**; che giấu hoặc tẩy xóa nhãn, cảnh báo bắt buộc.
- **3 đặc tính AAI của AI Agents & Tự cải thiện đệ quy (RSI):**
  - **AAI:** **Autonomy** (tự trị $\to$ *Responsible AI*), **Adaptability** (thích nghi $\to$ *Secure AI*), **Interaction** (tương tác $\to$ *Well-being AI*).
  - **Recursive Self-Improvement (RSI):** Vòng lặp 6 bước AI tự đánh giá, tự thiết kế kiến trúc/thuật toán mới và tự huấn luyện thế hệ mạnh hơn liên tục — tạo rủi ro mất kiểm soát nếu thiếu giám sát và căn chỉnh.
- **AI Ethics vs Responsible AI & Nguyên lý ART:**
  - **AI Ethics:** Chuẩn mực giá trị (*"Cái gì đúng/sai?"* — Code of Ethics). **Responsible AI:** Thực thi kỹ thuật & quản trị vòng đời SDLC/MLOps (*"Đo lường, kiểm thử, vận hành an toàn thế nào?"* — XAI, Bias Testing, Audit).
  - Tiếp cận **RRI** (*Responsible Research and Innovation*) gắn với **Responsible by Design** theo bộ **Nguyên lý ART**: **A**ccountability (giải trình) — **R**esponsibility (trách nhiệm đạo đức & pháp lý) — **T**ransparency (minh bạch & khả năng giải thích).
- **4 lớp quản trị tồn tại song song:** (1) Nguyên tắc đạo đức tự nguyện (*OECD AI Principles 05/2024, UNESCO 2021*, [Asilomar AI Principles](https://futureoflife.org/ai-principles/), danh mục toàn cầu [AlgorithmWatch](https://inventory.algorithmwatch.org/)) $\to$ (2) Khung rủi ro vận hành (*NIST AI RMF 1.0 + GenAI Profile*) $\to$ (3) Tiêu chuẩn chứng nhận (*ISO/IEC 42001:2023 AIMS*) $\to$ (4) Luật bắt buộc (*EU AI Act, Luật Trí tuệ nhân tạo VN*).
  - *Cấu trúc 23 Nguyên tắc Asilomar AI (2017):* chia 3 nhóm — **(1) Research Issues** (5 nguyên tắc: mục tiêu AI có lợi, tài trợ nghiên cứu an toàn, gắn kết khoa học–chính sách, văn hóa hợp tác, **Race Avoidance** không cắt xén chuẩn an toàn vì chạy đua); **(2) Ethics & Values** (13 nguyên tắc: an toàn kiểm chứng được, **Failure Transparency**, **Judicial Transparency**, trách nhiệm nhà thiết kế, căn chỉnh giá trị, quyền riêng tư/tự do, chia sẻ thịnh vượng, **Human Control**, **Non-subversion**, tránh chạy đua vũ khí tự hành **AI Arms Race**); **(3) Longer-term Issues** (5 nguyên tắc: **Capability Caution**, quản trị rủi ro thảm họa/tồn vong, kiểm soát chặt **Recursive Self-Improvement**, phát triển siêu trí tuệ vì **Common Good**).
- **Vận hành, Căn chỉnh & Sáng kiến mở:**
  - Theo dõi **AI Model Drift** (dữ liệu thực tế trôi lệch làm suy giảm chất lượng mô hình).
  - **Constitutional AI (CAI)** ([Anthropic arXiv:2212.08073](https://arxiv.org/abs/2212.08073) | [Tổng quan Ultralytics](https://www.ultralytics.com/blog/constitutional-ai-aims-to-align-ai-models-with-human-values)) gồm 2 pha: *(1) Pha Supervised Learning (SL)* — mô hình tự phê bình & chỉnh sửa câu trả lời theo bộ nguyên tắc "hiến pháp" rồi fine-tune trên bản đã sửa; *(2) Pha RLAIF* — dùng chính AI đánh giá cặp phản hồi dựa trên hiến pháp để huấn luyện Preference Model và tối ưu bằng RL thay cho nhãn thủ công. Mục tiêu là tạo trợ lý **vô hại nhưng không né tránh (*harmless but non-evasive*)** (giải thích rõ lý do phản đối thay vì từ chối cụt) và tận dụng **Chain-of-Thought** trong cả hai pha để tăng tính minh bạch khi ra quyết định.
  - **An toàn suy luận & Giám sát CoT (*CoT Safety & Monitoring* — OpenAI o1):** tích hợp quy tắc an toàn vào chuỗi suy nghĩ giúp mô hình chống *jailbreak* bền vững hơn và giảm từ chối nhầm (*over-refusal*); các phòng lab thường **ẩn CoT thô** (chỉ hiện bản tóm tắt) để giữ chuỗi suy nghĩ trung thực, phục vụ giám sát phát hiện lệch căn chỉnh hoặc *reward hacking* (tránh ép CoT tuân thủ bề mặt khiến nó che giấu ý định thật).
  - **Liên minh & công cụ an toàn mở:** **AI Alliance** (12/2023, có FPT Software tham gia) và **Meta Purple Llama** (07/12/2023).
- **7 nhóm nguyên tắc đạo đức AI tổng hợp (M. Ryan & B.C. Stahl, 2020):**
  1. **Transparency** *(Transparency, Explainability, Explicability, Understandability, Interpretability, Communication, Disclosure, Showing)*.
  2. **Justice & Fairness** *(Justice, Fairness, Consistency, Inclusion, Equality, Equity, Non-bias, Non-discrimination, Diversity, Accessibility, Reversibility, Remedy, Redress)*.
  3. **Non-maleficence** *(Non-maleficence, Security, Safety, Harm, Protection, Precaution, Prevention, Integrity, Non-subversion)*.
  4. **Responsibility** *(Responsibility, Accountability, Liability, Acting with integrity)*.
  5. **Privacy** *(Privacy, GDPR 2018, Privacy-by-design, Personal/Private Info)*.
  6. **Beneficence** *(Benefits, Beneficence, Well-being, Peace, Social Good, Common Good)*.
  7. **Solidarity** *(Solidarity, Social Security, Cohesion — đoàn kết và an sinh xã hội)*.
- **Các sự cố thực tế điển hình cần nhớ để dẫn chứng:**
  - *Gender Shades (2018, Joy Buolamwini & Timnit Gebru):* Hệ thống nhận diện khuôn mặt thương mại có tỷ lệ sai lệch dưới $1\%$ với nam da sáng nhưng lên tới $20\%\text{–}34\%$ với nữ da sẫm do thiên kiến tập dữ liệu huấn luyện.
  - *[Nhận dạng giọng nói (ASR) thiên kiến chủng tộc](https://thanhnien.vn/cong-nghe-nhan-dang-giong-noi-bi-to-phan-biet-chung-toc-post939058.html):* Các hệ thống ASR thương mại lớn có tỷ lệ lỗi cao gấp đôi với người nói da màu so với người da trắng.
  - *[Xe tự hành Uber (2018)](https://www.nytimes.com/2018/03/19/technology/uber-driverless-fatality.html):* Hệ thống phân loại đối tượng liên tục đổi nhãn (người đi bộ $\leftrightarrow$ xe đạp $\leftrightarrow$ vật thể lạ) dẫn đến tai nạn chết người tại Arizona — bài học về độ tin cậy & giám sát con người.
  - *[IBM Watson for Oncology (2017–2019)](https://paulvanderlaken.com/2017/09/12/ibms-watson-for-oncology-a-biased-and-unproven-recommendation-system-in-cancer-treatment/):* Gợi ý phác đồ điều trị ung thư không an toàn do huấn luyện chủ yếu trên ca giả lập thay vì dữ liệu bệnh nhân thực tế đa dạng.
  - *Tài liệu đọc thêm:* [AI Ethics Introduction (Business of Data)](https://business-of-data.com/long-reads/ai-ethics-introduction/).

### 3.4. Đạo đức AI cho Chatbot LLM & Tư vấn (Ví dụ: Chatbot tuyển sinh đại học)
Với hệ thống hỏi đáp dùng mô hình ngôn ngữ lớn (LLM) trong bối cảnh nhạy cảm như tuyển sinh/giáo dục, cần phân tích sát **5 khía cạnh cốt lõi**:
1. **Quyền riêng tư & Bảo mật dữ liệu:** Người dùng thường cung cấp dữ liệu nhạy cảm (họ tên, SĐT, CCCD, bảng điểm, diện ưu tiên). Cần xin đồng ý rõ ràng, mã hóa/ẩn danh hóa, giới hạn thời gian lưu trữ và **không** tự động tái huấn luyện mô hình bên thứ ba từ dữ liệu người dùng.
2. **Độ tin cậy, Chính xác & Ngăn ngừa "ảo giác" (*Hallucination*):** LLM có thể bịa đặt hoặc trả lời bằng dữ liệu cũ (mã ngành, chỉ tiêu, tổ hợp, hạn nộp hồ sơ), khiến thí sinh lỡ cơ hội trúng tuyển. **Hướng khắc phục:** dùng **RAG (Retrieval-Augmented Generation)** truy xuất từ đề án/quy chế chính thức đã kiểm duyệt, cập nhật định kỳ, thiết lập ngưỡng từ chối trả lời khi độ tin cậy thấp và nhắc đối chiếu thông báo gốc.
3. **Tính công bằng & Không thiên vị:** Dễ phát sinh định kiến giới (gợi ý ít ngành kỹ thuật hơn cho thí sinh nữ), bất bình đẳng ngôn ngữ/phương ngữ vùng miền, hoặc thiên lệch quảng bá chương trình học phí cao hơn chương trình chuẩn và chính sách ưu tiên. **Hướng khắc phục:** làm sạch dữ liệu và kiểm thử công bằng trên nhiều nhóm người dùng.
4. **Tính minh bạch & Khả năng giải thích:** Không được giả danh cán bộ tư vấn hoặc hoạt động kiểu "hộp đen" khẳng định chắc chắn "đỗ/trượt". Phải công bố rõ đây là trợ lý AI tự động và **trích dẫn nguồn tài liệu chính thức** cho từng quy định, mốc điểm hay gợi ý.
5. **Trách nhiệm giải trình & Giám sát con người (*Human-in-the-loop*):** Xác định rõ đơn vị chủ quản chịu trách nhiệm (nhà trường), lưu nhật ký kiểm toán (*audit logs*) để xử lý khiếu nại, và luôn có kênh **chuyển tiếp sang cán bộ tư vấn thật** cho các trường hợp ngoại lệ, phức tạp hoặc nhạy cảm.

#### Mở rộng cho hệ thống LLM tổng quát (như ChatGPT)
Ngoài 5 khía cạnh trên (đặc biệt là *ảo giác*, *quyền riêng tư prompt*, *thiên kiến văn hóa/ngôn ngữ* và *minh bạch hộp đen*), với các hệ thống AI tạo sinh đa dụng quy mô lớn cần phân tích thêm **3 khía cạnh đặc thù**:
- **Bản quyền & Sở hữu trí tuệ (*Copyright & IP*):** Nguy cơ thu thập dữ liệu huấn luyện có bản quyền mà chưa xin phép tác giả, tranh chấp quyền sở hữu đối với nội dung do AI tạo ra.
- **Lạm dụng tạo sinh & An toàn nội dung (*Misuse*):** Nguy cơ dùng để đạo văn/gian lận học thuật, tạo tin giả (*disinformation*) hàng loạt, lừa đảo (*phishing*) hoặc sinh mã độc $\implies$ cần bộ lọc an toàn, RLHF / Constitutional AI và gắn nhãn nguồn gốc nội dung.
- **Tác động kinh tế – xã hội & Môi trường:** Nguy cơ thay thế/dịch chuyển lao động tri thức, sự phụ thuộc nhận thức (*over-reliance* làm giảm tư duy phản biện của người học) và mức tiêu thụ năng lượng/nước lớn của các trung tâm dữ liệu huấn luyện và suy luận LLM.

---

## Liên kết & Tự kiểm tra

- Ghi chú liên quan: [[Lecture 1]]
- Tiếp theo → [[Sổ tay ôn thi - Trí tuệ nhân tạo]]

### Câu hỏi tự kiểm tra nhanh
1. **King Midas Problem** minh họa lỗi gì trong thiết kế hàm mục tiêu của tác nhân hợp lý? Tại sao thiết kế tác nhân *có độ bất định về hàm phần thưởng của con người* lại giúp giải quyết *Off-switch problem*?
2. Phân biệt **Weak AI** và **Strong AI**, và nêu phản biện chính chống lại lập luận **Phòng Trung Hoa**.
3. Ba trụ cột khi triển khai ứng dụng AI thực tế gồm những yếu tố nào? Cho ví dụ một hệ thống đạt điểm Technology cao nhưng vi phạm Ethics.
