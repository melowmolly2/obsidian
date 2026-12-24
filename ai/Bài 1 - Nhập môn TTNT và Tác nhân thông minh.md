---
tags:
  - AI
  - Intelligent-Agents
  - PEAS
  - AIMA4e
---

# Bài 1 — Nhập môn Trí tuệ nhân tạo & Tác nhân thông minh

> [!abstract] Mục tiêu bài học
> - Hiểu **4 hướng tiếp cận định nghĩa AI** (Think/Act $\times$ Humanly/Rationally) và mô hình **Tác nhân chuẩn (Standard Model)**.
> - Nắm vững **Thử nghiệm Turing** (Turing Test & Total Turing Test) và phản biện **Phòng Trung Hoa**.
> - Biết đặc tả bài toán tác nhân bằng khung **PEAS**, phân loại **7 thuộc tính môi trường**, chọn đúng **4+1 kiến trúc chương trình tác nhân**, và phân biệt **3 mức biểu diễn trạng thái** (Atomic, Factored, Structured).

← Quay lại [[MOC - Trí tuệ nhân tạo]] | Tiếp theo → [[Bài 2 - Tìm kiếm mù và Đồ thị VÀ-HOẶC]]


<!-- YT_VIDEO_LINKS_START -->
> [!info]+ Video (VI — 08:52): Tập 1: Thế Nào Là Thông Minh? — Tác Nhân Thông Minh, PEAS & 7 Trục Môi Trường
> ![Tập 1: Thế Nào Là Thông Minh? — Tác Nhân Thông Minh, PEAS & 7 Trục Môi Trường](https://www.youtube.com/watch?v=r2BwT184SIk)

> [!info]- Video (EN — 09:17): EP01: What Is Intelligence? — Intelligent Agents, PEAS & 7 Environment Axes
> ![EP01: What Is Intelligence? — Intelligent Agents, PEAS & 7 Environment Axes](https://www.youtube.com/watch?v=L7Fr2Jpkc-Q)

> Trọn bộ 18 tập: [[Video bài giảng - Trí tuệ nhân tạo (3b1b Style)]] | [Playlist VI](https://www.youtube.com/playlist?list=PLT_1Y6ImWzt0) | [Playlist EN](https://www.youtube.com/playlist?list=PLeLQHlDzIN00)
<!-- YT_VIDEO_LINKS_END -->
---

## 1. Bốn hướng tiếp cận định nghĩa Trí tuệ nhân tạo

Russell & Norvig phân loại các định nghĩa AI theo ma trận **2 chiều**: Quá trình tư duy vs Hành vi $\times$ Giống người vs Hợp lý (Rationality).

| Tiêu chí | Giống con người (Humanly) | Hợp lý (Rationally) |
|---|---|---|
| **Suy nghĩ (Thinking)** | **Cognitive Modeling:** mô hình hóa hoạt động nhận thức của não người (tâm lý học nhận thức, khoa học thần kinh). | **Laws of Thought:** dùng logic hình thức (Aristotle) để suy diễn đúng đắn từ tiền đề đúng. |
| **Hành động (Acting)** | **Turing Test (1950):** hành xử sao cho người quan sát không phân biệt được với con người. | **Rational Agent:** hành động để đạt **kết quả kỳ vọng tốt nhất** theo mục tiêu đề ra. |

> [!important] Vì sao AIMA 4e nhấn mạnh hướng Tác nhân hợp lý (Rational Agent)?
> - **Tổng quát hơn "Quy luật tư duy":** suy diễn logic chỉ là *một* công cụ để hành động hợp lý; đôi khi phản xạ nhanh (rút tay khỏi lửa) quan trọng hơn suy nghĩ lâu, và trong môi trường bất định cần xác suất/quyết định chứ không chỉ logic đúng/sai.
> - **Dễ kiểm chứng toán học hơn "Giống người":** thay vì mô phỏng định kiến/lỗi của con người, ta định nghĩa rõ **hàm hiệu năng** và tối đa hóa độ thỏa dụng kỳ vọng (*Expected Utility*).
> - **Cảnh báo của AIMA 4e (Standard Model vs Value Alignment):** mô hình chuẩn giả sử ta biết chính xác hàm mục tiêu $U$; thực tế rất khó chỉ định đúng mục tiêu cho hệ thống AI (xem [[Bài 10 - Đạo đức, An toàn AI và Ứng dụng (NLP - Vision - Robotics)]]).

### Thử nghiệm Turing (Turing Test, 1950)
- **Turing Test chuẩn (giao tiếp văn bản):** máy tính vượt qua bài kiểm tra nếu người hỏi không phân biệt được câu trả lời đến từ người hay máy. Yêu cầu 4 năng lực:
  1. **Xử lý ngôn ngữ tự nhiên (NLP)**
  2. **Biểu diễn tri thức (Knowledge Representation)**
  3. **Suy diễn tự động (Automated Reasoning)**
  4. **Học máy (Machine Learning)**
- **Total Turing Test:** bổ sung tương tác vật lý, đòi hỏi thêm:
  5. **Thị giác máy tính & nhận thức (Computer Vision)**
  6. **Người máy học (Robotics)**

> [!note] Quan hệ bao hàm (Slide INT3401E — [[Lecture 1]])
> $$\text{Artificial Intelligence (AI)} \supset \text{Machine Learning (ML)} \supset \text{Deep Learning (DL)} \supset \text{Generative AI}$$
> Trong giáo trình Đinh Mạnh Tường, trọng tâm cốt lõi của TTNT là **Biểu diễn tri thức (Knowledge Representation)**, **Lập luận (Reasoning)** và **Tìm kiếm giải quyết vấn đề (Search)**.

---

## 2. Tác nhân thông minh (Intelligent Agents) & Khung PEAS

```mermaid
flowchart LR
    E["Môi trường (Environment)"] -->|"Percepts (Tri giác)"| S["Sensors (Cảm biến)"]
    S --> A["Agent Program: f(P*) -> action"]
    A --> Ac["Actuators (Cơ cấu chấp hành)"]
    Ac -->|"Actions (Hành động)"| E
```

### Khái niệm cơ bản
- **Tác nhân (Agent):** bất kỳ thực thể nào cảm nhận môi trường qua **cảm biến (Sensors)** và tác động lên môi trường qua **bộ chấp hành (Actuators)**.
- **Chuỗi tri giác (Percept Sequence $P^*$):** toàn bộ lịch sử những gì tác nhân đã nhận thức cho đến hiện tại.
- **Hàm tác nhân (Agent Function $f: \mathcal{P}^* \to \mathcal{A}$):** ánh xạ toán học trừu tượng từ chuỗi tri giác sang hành động.
- **Chương trình tác nhân (Agent Program):** cài đặt cụ thể của $f$ chạy trên kiến trúc phần cứng (Architecture): $\text{Agent} = \text{Architecture} + \text{Program}$.

### Tính hợp lý (Rationality)
Tác nhân hợp lý là tác nhân chọn hành động **cực đại hóa giá trị kỳ vọng của thước đo hiệu năng (Expected Performance Measure)** dựa trên 4 yếu tố:
1. Thước đo hiệu năng (Performance measure)
2. Tri thức tiên nghiệm về môi trường
3. Tập hành động khả thi của tác nhân
4. Chuỗi tri giác từ trước tới nay

> [!warning] Hợp lý $\neq$ Toàn tri (Omniscience)
> - **Toàn tri:** biết trước kết quả thực sự của hành động (bất khả thi trong thực tế).
> - **Hợp lý:** tối đa hóa kết quả **kỳ vọng** dựa trên thông tin *đang có*, đồng thời biết **thu thập thông tin (information gathering)** và **học hỏi (learning)** để tự chủ (*autonomy*).

### Đặc tả môi trường tác vụ — PEAS
| Thành phần | Ý nghĩa | Ví dụ: Xe tự hành (Automated Taxi) | Ví dụ: Hệ chẩn đoán y khoa |
|---|---|---|---|
| **P**erformance | Thước đo thành công | An toàn, nhanh, đúng luật, tiết kiệm nhiên liệu | Bệnh nhân khỏe, giảm chi phí, tránh sai sót |
| **E**nvironment | Bối cảnh hoạt động | Đường phố, xe khác, người đi bộ, thời tiết | Bệnh nhân, bệnh viện, nhân viên y tế |
| **A**ctuators | Bộ phận hành động | Vô-lăng, chân ga, phanh, xi-nhan, còi | Hiển thị chẩn đoán, yêu cầu xét nghiệm |
| **S**ensors | Cảm biến thu tin | Camera, LiDAR, radar, GPS, công-tơ-mét | Nhập triệu chứng, kết quả xét nghiệm |

---

## 3. Bảy thuộc tính của môi trường tác vụ (Task Environment)

Phân loại môi trường quyết định trực tiếp thuật toán nào có thể sử dụng:

| Cặp thuộc tính | Định nghĩa phân biệt | Ví dụ |
|---|---|---|
| **1. Fully observable vs Partially observable** | Cảm biến có đọc được *toàn bộ* trạng thái môi trường tại mỗi bước hay không (nếu không có sensor nào $\to$ *unobservable*). | Cờ vua (Fully) vs Poker / Lái xe (Partially) |
| **2. Single-agent vs Multiagent** | Có thực thể khác tối ưu hóa hàm mục tiêu ảnh hưởng tới mình hay không (cạnh tranh vs hợp tác). | Giải ô chữ / 8-puzzle (Single) vs Cờ tướng (Competitive) / Xe tự lái (Mixed) |
| **3. Deterministic vs Nondeterministic (Stochastic)** | Trạng thái kế tiếp có được xác định duy nhất bởi `(trạng thái hiện tại, hành động)` hay không. *(Lưu ý: Stochastic gắn xác suất rõ ràng; môi trường quá phức tạp quan sát thiếu thường xử lý như stochastic)*. | 8-puzzle (Deterministic) vs Đổ xúc xắc / Lái xe (Stochastic) |
| **4. Episodic vs Sequential** | Hành động hiện tại có ảnh hưởng tới các quyết định tương lai hay mỗi lượt độc lập nhau. | Phân loại ảnh lỗi sản phẩm (Episodic) vs Cờ vua / Chẩn đoán dài hạn (Sequential) |
| **5. Static vs Dynamic** | Môi trường có tự biến đổi trong lúc tác nhân đang "suy nghĩ" hay không (*Semidynamic*: môi trường đứng yên nhưng điểm thời gian giảm dần). | Giải ô chữ (Static), Cờ tính giờ (Semidynamic), Lái xe (Dynamic) |
| **6. Discrete vs Continuous** | Tập trạng thái, thời gian, tri giác và hành động là hữu hạn/đếm được hay liên tục. | Cờ vua (Discrete) vs Lái xe tự hành (Continuous) |
| **7. Known vs Unknown** | Tác nhân có biết trước "luật chơi" (mô hình chuyển trạng thái và xác suất kết quả) hay phải tự khám phá/học. | Solitaire biết luật (Known) vs Game mới chưa đọc luật (Unknown) |

> [!tip] Trường hợp dễ nhất vs Khó nhất
> - **Dễ nhất:** Fully observable, Single-agent, Deterministic, Episodic, Static, Discrete, Known.
> - **Khó nhất (thế giới thực):** Partially observable, Multiagent, Stochastic, Sequential, Dynamic, Continuous, Unknown.

---

## 4. Các kiến trúc chương trình tác nhân (4 + 1 loại)

```mermaid
flowchart TB
    T1["1. Simple Reflex Agent: Condition -> Action (Hiện tại)"] --> T2["2. Model-based Reflex Agent: Lưu Internal State + Transition/Sensor Model"]
    T2 --> T3["3. Goal-based Agent: Cần biết Goal + Search / Planning"]
    T3 --> T4["4. Utility-based Agent: Hàm Utility U(s) đánh đổi mục tiêu & rủi ro"]
    T4 --> T5["+ Learning Agent: Performance + Learning + Critic + Problem Gen"]
```

| Loại tác nhân | Cơ chế quyết định | Ưu điểm | Hạn chế |
|---|---|---|---|
| **1. Simple Reflex** | Luật điều kiện–hành động: `if condition then action` chỉ dựa trên percept hiện tại | Đơn giản, phản hồi tức thì | Vô dụng khi môi trường *partially observable*; dễ lặp vô hạn nếu thiếu ngẫu nhiên |
| **2. Model-based Reflex** | Duy trì **trạng thái nội bộ (internal state)** cập nhật qua mô hình chuyển $s \to s'$ và mô hình cảm biến | Xử lý được môi trường quan sát một phần | Chưa biết *mục tiêu* dài hạn nên chưa lập kế hoạch được |
| **3. Goal-based** | Kết hợp mô hình thế giới + **thông tin đích (Goals)** để tìm kiếm / lập kế hoạch (*What happens if I do A?*) | Linh hoạt; đổi mục tiêu không cần viết lại toàn bộ luật | Chậm hơn phản xạ; không phân biệt được đường đi "tốt hơn" giữa nhiều đường cùng tới đích |
| **4. Utility-based** | Dùng **hàm lợi ích $U(s) \in \mathbb{R}$** để tối đa hóa **Expected Utility** | Giải quyết xung đột mục tiêu (nhanh vs an toàn) và đánh đổi rủi ro trong môi trường bất định | Thiết kế $U(s)$ khó (nhạy cảm với sai số trọng số) |
| **5. Learning Agent** | 4 thành phần: **Performance element** (chọn hành động), **Critic** (đánh giá theo chuẩn), **Learning element** (cải thiện hiệu năng), **Problem generator** (đề xuất hành động khám phá) | Hoạt động được trong môi trường *Unknown* và tự thích nghi | Tốn dữ liệu/thời gian khám phá ban đầu |

---

## 5. Ba mức biểu diễn trạng thái (State Representation)

Trong AIMA 4e, cách chương trình tác nhân biểu diễn một trạng thái bên trong chia làm **3 cấp độ biểu đạt** (từ đơn giản đến giàu cấu trúc):

| Mức biểu diễn | Cấu trúc trạng thái | Thuật toán tiêu biểu |
|---|---|---|
| **1. Atomic (Nguyên tử)** | Trạng thái là một "hộp đen" không có cấu trúc bên trong, chỉ so sánh bằng/khác nhau (`s1 == s2`). | BFS, DFS, $A^*$, HMM, MDP cơ bản |
| **2. Factored (Phân rã theo thuộc tính)** | Trạng thái là một vector các **biến/thuộc tính** (boolean, rời rạc hoặc liên tục), cho phép chia sẻ cấu trúc giữa các trạng thái. | CSP, Propositional Logic (SAT), Planning, Bayesian Networks, Machine Learning |
| **3. Structured (Có cấu trúc)** | Trạng thái gồm các **đối tượng (objects)**, thuộc tính của chúng và **quan hệ (relations)** giữa các đối tượng. | First-Order Logic (FOL), Relational Databases, Knowledge Graphs, Probabilistic Programming |

> [!tip] Ghi nhớ nhanh
> Sức mạnh biểu đạt tăng dần: **Atomic $\to$ Factored $\to$ Structured** — song chi phí tính toán cho suy diễn thường tăng theo!

---

## Liên kết & Tự kiểm tra

- Ghi chú bài giảng liên quan: [[Lecture 1]], [[Lecture 2 - Solving problems by searching uniformed or blind search strategies]]
- Tài liệu & liên kết slide Bài 1: [AIMA (Russell & Norvig)](http://aima.cs.berkeley.edu/) | [Stanford CS221](https://stanford-cs221.github.io/autumn2023/) | [QĐ 1671/QĐ-TTg (Chiến lược AI đến 2030, tầm nhìn 2045)](https://chinhphu.vn/?pageid=27160&docid=219354) | [Tượng đài Alan Turing (Wikipedia)](https://en.wikipedia.org/wiki/File:Alan_Turing_Memorial_Closer.jpg)
- Tiếp theo: [[Bài 2 - Tìm kiếm mù và Đồ thị VÀ-HOẶC]]

### Câu hỏi tự kiểm tra nhanh
1. Hãy viết đặc tả **PEAS** và xác định 7 thuộc tính môi trường cho: *(a) Robot hút bụi thông minh* và *(b) Bot chơi Cờ tướng trên bàn 9×10*.
2. Phân biệt sự khác nhau giữa **Goal-based Agent** và **Utility-based Agent** trong trường hợp hai lộ trình đều dẫn tới đích nhưng khác nhau về độ rủi ro.
3. Trong môi trường Partially Observable, vì sao **Simple Reflex Agent** dễ rơi vào vòng lặp vô hạn, và thành phần nào ở **Model-based Agent** khắc phục được điều đó?
