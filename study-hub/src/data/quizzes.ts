import type { QuizQuestion } from '../types';

export const CURATED_QUIZZES: QuizQuestion[] = [
  // ================= ĐẠI SỐ TUYẾN TÍNH =================
  {
    id: 'dstt-1',
    courseId: 'dai-so-tuyen-tinh',
    topic: 'Định thức & Ma trận khả nghịch',
    difficulty: 'Cơ bản',
    question:
      'Cho ma trận vuông $A$ cấp $3$ có $\\det(A) = 2$. Giá trị của $\\det(3A^{-1})$ bằng bao nhiêu?',
    options: ['$1.5$', '$6.0$', '$\\frac{27}{2}$', '$\\frac{3}{2}$'],
    correctIndex: 2,
    explanation:
      'Với ma trận vuông cấp $n = 3$, ta có $\\det(kB) = k^n \\det(B)$ và $\\det(A^{-1}) = \\frac{1}{\\det(A)}$. Do đó $\\det(3A^{-1}) = 3^3 \\cdot \\frac{1}{2} = \\frac{27}{2} = 13.5$ (cẩn thận bẫy quên nâng $3$ lên lũy thừa cấp ma trận $n=3$!).',
  },
  {
    id: 'dstt-2',
    courseId: 'dai-so-tuyen-tinh',
    topic: 'Không gian con & Định lý Hạng–Số chiều',
    difficulty: 'Trung bình',
    question:
      'Cho ánh xạ tuyến tính $T: \\mathbb{R}^5 \\to \\mathbb{R}^3$ có $\\operatorname{rank}(T) = 3$. Chiều của hạt nhân $\\dim(\\ker T)$ là bao nhiêu?',
    options: ['$0$', '$2$', '$3$', '$5$'],
    correctIndex: 1,
    explanation:
      'Theo Định lý Hạng–Số chiều (Rank–Nullity Theorem): $\\dim(\\ker T) + \\operatorname{rank}(T) = \\dim(\\mathbb{R}^5) = 5 \\implies \\dim(\\ker T) = 5 - 3 = 2$.',
  },
  {
    id: 'dstt-3',
    courseId: 'dai-so-tuyen-tinh',
    topic: 'Trị riêng & Chéo hóa',
    difficulty: 'Trung bình',
    question:
      'Ma trận vuông $A$ cấp $n$ **chéo hóa được** trên $\\mathbb{R}$ khi và chỉ khi điều kiện nào sau đây thỏa mãn?',
    options: [
      '$\\det(A) \\neq 0$',
      '$A$ có đúng $n$ trị riêng thực phân biệt',
      'Tổng số chiều các không gian riêng bằng $n$ (mọi bội hình học bằng bội đại số và mọi trị riêng đều thực)',
      '$A$ là ma trận đối xứng',
    ],
    correctIndex: 2,
    explanation:
      'Có $n$ trị riêng phân biệt hoặc $A$ đối xứng thực chỉ là **điều kiện đủ**, không phải điều kiện cần (ma trận đơn vị $I_n$ chỉ có 1 trị riêng nhưng vẫn chéo hóa được; $A$ suy biến $\\det(A)=0$ vẫn có thể chéo hóa được). Điều kiện cần và đủ là tồn tại cơ sở gồm $n$ vector riêng.',
  },
  {
    id: 'dstt-4',
    courseId: 'dai-so-tuyen-tinh',
    topic: 'Trực giao & Bình phương tối thiểu',
    difficulty: 'Vận dụng',
    question:
      'Nghiệm bình phương tối thiểu $\\hat{x}$ của hệ vô nghiệm $Ax = b$ (với $A$ có các cột độc lập tuyến tính) là nghiệm của hệ phương trình chuẩn nào?',
    options: [
      '$A x = A^T b$',
      '$A^T A \\hat{x} = A^T b$',
      '$A A^T \\hat{x} = b$',
      '$(A^T A)\\hat{x} = b$',
    ],
    correctIndex: 1,
    explanation:
      'Vector phần dư $b - A\\hat{x}$ phải trực giao với không gian cột $\\operatorname{Col}(A)$, tương đương $A^T(b - A\\hat{x}) = 0 \\iff A^T A \\hat{x} = A^T b$.',
  },
  {
    id: 'dstt-5',
    courseId: 'dai-so-tuyen-tinh',
    topic: 'Dạng toàn phương',
    difficulty: 'Trung bình',
    question:
      'Theo tiêu chuẩn Sylvester, dạng toàn phương thực $Q(x) = x^T A x$ ($A$ đối xứng cấp $3$) là **xác định dương** khi và chỉ khi các định thức con chính góc trên bên trái $\\Delta_1, \\Delta_2, \\Delta_3$ thỏa mãn:',
    options: [
      '$\\Delta_1 > 0, \\; \\Delta_2 < 0, \\; \\Delta_3 > 0$',
      '$\\Delta_1 < 0, \\; \\Delta_2 > 0, \\; \\Delta_3 < 0$',
      '$\\Delta_1 > 0, \\; \\Delta_2 > 0, \\; \\Delta_3 > 0$',
      '$\\Delta_1 \\ge 0, \\; \\Delta_2 \\ge 0, \\; \\Delta_3 \\ge 0$',
    ],
    correctIndex: 2,
    explanation:
      'Tiêu chuẩn Sylvester: $Q$ xác định dương $\\iff$ mọi định thức con chính dẫn đầu $\\Delta_k > 0$ với mọi $k=1,\\dots,n$. Đan dấu $(-, +, -)$ ứng với **xác định âm**.',
  },

  // ================= GIẢI TÍCH 2 =================
  {
    id: 'gt2-1',
    courseId: 'giai-tich-2',
    topic: 'Đạo hàm theo hướng & Gradient',
    difficulty: 'Cơ bản',
    question:
      'Tại điểm $P_0$, hàm khả vi $f(x, y, z)$ tăng **nhanh nhất** theo hướng của vector nào?',
    options: [
      'Hướng vuông góc với $\\nabla f(P_0)$',
      'Hướng của vector $\\nabla f(P_0)$',
      'Hướng của vector $-\\nabla f(P_0)$',
      'Hướng của đường mức $f(x, y, z) = c$',
    ],
    correctIndex: 1,
    explanation:
      'Đạo hàm theo hướng $D_{\\mathbf{u}}f = \\nabla f \\cdot \\mathbf{u} = \\|\\nabla f\\| \\cos\\theta$ đạt cực đại bằng $\\|\\nabla f\\|$ khi $\\mathbf{u}$ cùng hướng với $\\nabla f(P_0)$.',
  },
  {
    id: 'gt2-2',
    courseId: 'giai-tich-2',
    topic: 'Tích phân bội trong tọa độ cực',
    difficulty: 'Trung bình',
    question:
      'Khi chuyển tích phân kép $\\iint_D f(x, y)\\,dx\\,dy$ sang tọa độ cực $x = r\\cos\\theta, \\; y = r\\sin\\theta$, phần tử diện tích $dx\\,dy$ trở thành:',
    options: ['$dr\\,d\\theta$', '$r\\,dr\\,d\\theta$', '$r^2\\,dr\\,d\\theta$', '$\\frac{1}{r}\\,dr\\,d\\theta$'],
    correctIndex: 1,
    explanation:
      'Định thức Jacobian của phép đổi biến sang tọa độ cực là $J = \\det \\begin{pmatrix} \\cos\\theta & -r\\sin\\theta \\\\ \\sin\\theta & r\\cos\\theta \\end{pmatrix} = r(\\cos^2\\theta + \\sin^2\\theta) = r$. Do đó $dx\\,dy = r\\,dr\\,d\\theta$.',
  },
  {
    id: 'gt2-3',
    courseId: 'giai-tich-2',
    topic: 'Định lý Stokes & Green',
    difficulty: 'Vận dụng',
    question:
      'Nếu trường vector $\\mathbf{F}(x, y) = P\\mathbf{i} + Q\\mathbf{j}$ trên miền đơn liên $\\mathbb{R}^2$ thỏa điều kiện $P, Q \\in C^1$ và $\\frac{\\partial Q}{\\partial x} = \\frac{\\partial P}{\\partial y}$, kết luận nào đúng?',
    options: [
      'Tích phân đường $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r}$ luôn khác $0$',
      '$\\mathbf{F}$ là **trường bảo toàn** và $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = 0$ trên mọi đường cong kín $C$',
      'Thông lượng qua đường cong kín luôn bằng $1$',
      'Độ xoáy $\\operatorname{curl}(\\mathbf{F}) \\neq \\mathbf{0}$',
    ],
    correctIndex: 1,
    explanation:
      'Trên miền đơn liên, $\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = 0$ suy ra trường là bảo toàn (tồn tại hàm thế $f$ sao cho $\\mathbf{F} = \\nabla f$), nên công trên mọi chu trình kín bằng $0$.',
  },
  {
    id: 'gt2-4',
    courseId: 'giai-tich-2',
    topic: 'Phương trình vi phân cấp 2',
    difficulty: 'Cơ bản',
    question:
      'Phương trình đặc trưng $r^2 - 4r + 4 = 0$ của PTVP thuần nhất $y\'\' - 4y\' + 4y = 0$ có nghiệm kép $r = 2$. Nghiệm tổng quát là:',
    options: [
      '$y = C_1 e^{2x} + C_2 e^{-2x}$',
      '$y = (C_1 + C_2 x) e^{2x}$',
      '$y = e^{2x}(C_1 \\cos 2x + C_2 \\sin 2x)$',
      '$y = C_1 e^{2x}$',
    ],
    correctIndex: 1,
    explanation:
      'Khi phương trình đặc trưng có nghiệm thực kép $r$, hai nghiệm cơ bản độc lập tuyến tính là $e^{rx}$ và $x e^{rx}$, cho nghiệm tổng quát $y = (C_1 + C_2 x)e^{rx}$.',
  },

  // ================= XÁC SUẤT THỐNG KÊ =================
  {
    id: 'xstk-1',
    courseId: 'xac-suat-thong-ke',
    topic: 'Biến đổi tuyến tính Phương sai',
    difficulty: 'Cơ bản',
    question:
      'Cho hai biến ngẫu nhiên độc lập $X, Y$ có $\\operatorname{Var}(X) = 4$ và $\\operatorname{Var}(Y) = 3$. Giá trị của $\\operatorname{Var}(2X - Y + 5)$ là:',
    options: ['$13$', '$19$', '$10$', '$24$'],
    correctIndex: 1,
    explanation:
      'Cẩn thận bẫy dấu trừ và hằng số! Với $X, Y$ độc lập: $\\operatorname{Var}(2X - Y + 5) = 2^2\\operatorname{Var}(X) + (-1)^2\\operatorname{Var}(Y) = 4(4) + 1(3) = 19$. Hằng số $+5$ không làm thay đổi phương sai.',
  },
  {
    id: 'xstk-2',
    courseId: 'xac-suat-thong-ke',
    topic: 'Độc lập vs Xung khắc',
    difficulty: 'Cơ bản',
    question:
      'Cho hai biến cố $A$ và $B$ đều có xác suất dương ($P(A) > 0, P(B) > 0$). Khẳng định nào đúng?',
    options: [
      'Nếu $A$ và $B$ xung khắc thì chúng độc lập',
      'Nếu $A$ và $B$ độc lập thì chúng xung khắc',
      'Nếu $A$ và $B$ xung khắc thì chúng **không thể** độc lập',
      'Xung khắc và độc lập luôn đi đôi với nhau',
    ],
    correctIndex: 2,
    explanation:
      'Nếu $A, B$ xung khắc thì $P(A \\cap B) = 0$. Nếu độc lập thì $P(A \\cap B) = P(A)P(B) > 0$ (vì $P(A), P(B) > 0$). Hai điều này mâu thuẫn nhau hoàn toàn.',
  },
  {
    id: 'xstk-3',
    courseId: 'xac-suat-thong-ke',
    topic: 'Ký hiệu phân phối Chuẩn & CLT',
    difficulty: 'Trung bình',
    question:
      'Một bài thi có điểm $X \\sim \\mathcal{N}(7.0, \\; 0.64)$. Lấy mẫu ngẫu nhiên $n = 16$ sinh viên (độc lập). Độ lệch chuẩn của trung bình mẫu $\\operatorname{SD}(\\bar{X})$ là:',
    options: ['$0.04$', '$0.16$', '$0.20$', '$0.80$'],
    correctIndex: 2,
    explanation:
      'Bẫy ký hiệu kinh điển: trong $\\mathcal{N}(\\mu, \\sigma^2)$, số $0.64$ là phương sai $\\sigma^2 \\implies \\sigma = \\sqrt{0.64} = 0.8$. Do đó $\\operatorname{SD}(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}} = \\frac{0.8}{\\sqrt{16}} = \\frac{0.8}{4} = 0.20$.',
  },
  {
    id: 'xstk-4',
    courseId: 'xac-suat-thong-ke',
    topic: 'Kiểm định 1 tỷ lệ (Z-test vs CI)',
    difficulty: 'Trung bình',
    question:
      'Khi thực hiện **kiểm định giả thuyết** $H_0: p = p_0$ (cỡ mẫu $n$, tỷ lệ mẫu $\\hat{p}$), công thức sai số chuẩn $\\operatorname{SE}_0$ ở mẫu số của thống kê $Z$ dùng giá trị nào?',
    options: [
      '$\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$',
      '$\\sqrt{\\frac{p_0(1-p_0)}{n}}$',
      '$\\frac{s}{\\sqrt{n}}$',
      '$\\sqrt{\\frac{0.25}{n}}$',
    ],
    correctIndex: 1,
    explanation:
      'Khi xây dựng **Khoảng tin cậy (CI)** ta không có $p_0$ nên dùng $\\hat{p}$. Ngược lại, khi **Kiểm định giả thuyết** ta giả sử $H_0$ đúng ($p = p_0$), nên bắt buộc phải dùng $p_0(1-p_0)$ trong $\\operatorname{SE}_0$.',
  },
  {
    id: 'xstk-5',
    courseId: 'xac-suat-thong-ke',
    topic: 'Nghiên cứu quan sát & Nhân quả',
    difficulty: 'Trung bình',
    question:
      'Trong một nghiên cứu **Bệnh–chứng (Case–Control)** chọn $100$ bệnh nhân mắc bệnh và $200$ người khỏe mạnh để hỏi về tiền sử phơi nhiễm, thước đo hiệp hội phù hợp để tính toán là:',
    options: [
      'Nguy cơ tương đối $RR = R_1 / R_0$',
      'Hiệu nguy cơ $RD = R_1 - R_0$',
      'Tỷ số chênh **Odds Ratio** $OR = \\frac{ad}{bc}$',
      'Hiệu ứng điều trị trung bình trên nhóm chứng $ATC$',
    ],
    correctIndex: 2,
    explanation:
      'Vì tỷ lệ người bệnh trong mẫu ($100/300$) do nhà nghiên cứu tự chọn nên không phản ánh tỷ lệ mắc thực trong dân số $\\implies$ không tính được trực tiếp $R_1, R_0, RR$ hay $RD$. Với bệnh hiếm, $OR$ xấp xỉ tốt cho $RR$.',
  },
  {
    id: 'xstk-6',
    courseId: 'xac-suat-thong-ke',
    topic: 'Hồi quy Logistic & Đánh giá phân loại',
    difficulty: 'Vận dụng',
    question:
      'Trong mô hình Hồi quy Logistic $\\ln\\left(\\frac{\\hat{p}}{1-\\hat{p}}\\right) = b_0 + b_1 x_1$, nếu $b_1 = 0.7$, khi $x_1$ tăng thêm $1$ đơn vị thì đại lượng nào thay đổi ra sao?',
    options: [
      'Xác suất $\\hat{p}$ tăng thêm đúng $0.7$',
      'Xác suất $\\hat{p}$ nhân thêm $e^{0.7}$ lần',
      '**Odds** $\\frac{\\hat{p}}{1-\\hat{p}}$ được **nhân thêm** $e^{0.7} \\approx 2.01$ lần',
      'Log-odds nhân thêm $0.7$ lần',
    ],
    correctIndex: 2,
    explanation:
      'Tăng $x_1$ thêm $1$ đơn vị làm **log-odds** cộng thêm $b_1 = 0.7$, tương đương làm **odds** $\\frac{\\hat{p}}{1-\\hat{p}}$ nhân lên $e^{b_1} = e^{0.7} \\approx 2.014$ lần (không phải xác suất $\\hat{p}$ tăng tuyến tính!).',
  },

  // ================= TRÍ TUỆ NHÂN TẠO =================
  {
    id: 'ai-1',
    courseId: 'tri-tue-nhan-tao',
    topic: 'Tìm kiếm mù — IDS vs BFS',
    difficulty: 'Cơ bản',
    question:
      'Tại sao Tìm kiếm sâu dần (**IDS**) lại là chiến lược tìm kiếm mù ưu việt nhất cho không gian trạng thái lớn với chi phí bước đồng nhất?',
    options: [
      'Vì IDS chỉ tốn độ phức tạp thời gian $O(bd)$',
      'Vì IDS đảm bảo đầy đủ, tối ưu như BFS (chi phí đều $=1$) nhưng bộ nhớ chỉ tốn **$O(bd)$** thay vì $O(b^d)$',
      'Vì IDS không bao giờ thăm lại bất kỳ nút nào ở tầng trên',
      'Vì IDS có thể xử lý đồ thị trọng số bất kỳ tốt hơn UCS',
    ],
    correctIndex: 1,
    explanation:
      'Phần lớn nút nằm ở tầng sâu nhất $d$, nên tổng số nút sinh của IDS vẫn cùng bậc $O(b^d)$ với BFS (chỉ dư khoảng $11\\%$ khi $b=10$), trong khi bộ nhớ giảm từ hàm mũ $O(b^d)$ xuống tuyến tính $O(bd)$.',
  },
  {
    id: 'ai-2',
    courseId: 'tri-tue-nhan-tao',
    topic: 'Thuật toán A* & Tính chất Heuristic',
    difficulty: 'Trung bình',
    question:
      'Khi dùng **Graph Search** (không mở lại các nút đã đưa vào tập `closed`), thuật toán $A^*$ chắc chắn tìm được nghiệm tối ưu khi hàm $h(n)$ thỏa điều kiện nào?',
    options: [
      'Chỉ cần $h(n) \\ge 0$ với mọi $n$',
      '$h(n)$ chỉ cần Admissible ($h(n) \\le h^*(n)$)',
      '$h(n)$ **Consistent / Monotone** ($h(n) \\le c(n,a,n\') + h(n\')$)',
      '$h(n)$ phải lớn hơn hoặc bằng chi phí thật $h^*(n)$',
    ],
    correctIndex: 2,
    explanation:
      'Trên **Tree Search**, $h$ Admissible là đủ. Nhưng trên **Graph Search** (nếu không cho mở lại nút trong `closed`), $h$ chỉ Admissible có thể bị bỏ qua đường tối ưu nếu gặp đường đắt hơn tới một nút trung gian trước; tính **Consistent** đảm bảo $f(n)$ không giảm dọc đường đi và nút vừa pop ra khỏi `frontier` luôn đã có $g(n)$ tối ưu.',
  },
  {
    id: 'ai-3',
    courseId: 'tri-tue-nhan-tao',
    topic: 'Cắt tỉa Alpha–Beta',
    difficulty: 'Trung bình',
    question:
      'Trong cắt tỉa Alpha–Beta, khi đang xét một nút **MIN**, phát hiện giá trị tạm thời $v \\le \\alpha$. Điều gì xảy ra tiếp theo?',
    options: [
      'Cập nhật $\\alpha \\leftarrow v$ và tiếp tục duyệt hết mọi con của nút MIN này',
      'Thực hiện **cắt tỉa ($\\alpha$-cutoff)** — bỏ qua các nhánh con còn lại của nút MIN đang xét',
      'Thực hiện cắt tỉa nhánh anh em của nút cha MAX phía trên',
      'Đổi lượt MAX và MIN cho tầng kế tiếp',
    ],
    correctIndex: 1,
    explanation:
      'Cha phía trên là nút **MAX** đã có ít nhất một lựa chọn đảm bảo điểm $\\alpha$. Nút **MIN** hiện tại có thể ép kết quả xuống $v \\le \\alpha$, nên cha MAX chắc chắn không bao giờ chọn đi vào nút MIN này $\\implies$ cắt ngay các con còn lại của nút MIN đang xét!',
  },
  {
    id: 'ai-4',
    courseId: 'tri-tue-nhan-tao',
    topic: 'Logic vị từ — Skolem hóa',
    difficulty: 'Vận dụng',
    question:
      'Khi chuẩn hóa công thức $\\forall x \\, \\exists y \\, P(x, y)$ về dạng câu (Skolem hóa), kết quả đúng là:',
    options: [
      '$P(x, c)$ với $c$ là hằng Skolem mới',
      '$P(x, f(x))$ với $f$ là hàm Skolem mới',
      '$P(f(y), y)$',
      '$P(x, y)$',
    ],
    correctIndex: 1,
    explanation:
      'Vì lượng tử tồn tại $\\exists y$ nằm **trong phạm vi** của lượng tử phổ dụng $\\forall x$ phía ngoài, giá trị của $y$ phụ thuộc vào $x$. Do đó phải thay $y$ bằng hàm Skolem $f(x)$ chứ không phải hằng $c$.',
  },
  {
    id: 'ai-5',
    courseId: 'tri-tue-nhan-tao',
    topic: 'Mạng Bayes & D-Separation',
    difficulty: 'Trung bình',
    question:
      'Cho Mạng Bayes có cấu trúc hội tụ (V-structure) $A \\to B \\leftarrow C$. Khẳng định nào đúng về độc lập giữa $A$ và $C$?',
    options: [
      '$A$ và $C$ luôn phụ thuộc nhau dù biết hay không biết $B$',
      '$A$ và $C$ độc lập biên, nhưng khi **biết giá trị của $B$** (hoặc con cháu của $B$), chúng trở nên **phụ thuộc** (*Explaining Away*)',
      '$A$ và $C$ chỉ độc lập khi đã quan sát được $B$',
      '$A$ và $C$ luôn độc lập có điều kiện với mọi bằng chứng',
    ],
    correctIndex: 1,
    explanation:
      'Trong bộ ba hội tụ $A \\to B \\leftarrow C$, đường đi bình thường bị **chặn** (hai nguyên nhân độc lập trước khi biết hậu quả). Khi quan sát $B$ (hoặc con cháu của $B$), đường đi mở thông vì biết nguyên nhân $A$ làm thay đổi xác suất nguyên nhân kia $C$.',
  },
  {
    id: 'ai-6',
    courseId: 'tri-tue-nhan-tao',
    topic: 'Học tăng cường — Q-Learning vs SARSA',
    difficulty: 'Vận dụng',
    question:
      'Điểm khác biệt cốt lõi giữa **Q-Learning** và **SARSA** là gì?',
    options: [
      'Q-Learning cần biết trước mô hình chuyển $P(s\'\\mid s, a)$, SARSA thì không',
      'Q-Learning là **off-policy** (cập nhật theo $\\max_{a\'} Q(s\', a\')$), còn SARSA là **on-policy** (cập nhật theo đúng $a\'$ sẽ chọn)',
      'SARSA luôn hội tụ về chính sách tham lam nhanh hơn và đi sát mép vực hơn',
      'Chỉ SARSA mới dùng hàm phần thưởng chiết khấu $\\gamma$',
    ],
    correctIndex: 1,
    explanation:
      'Cả hai đều là thuật toán Model-free (không cần biết $P$). Q-Learning dùng $\\max_{a\'} Q(s\',a\')$ nên học giá trị chính sách tối ưu bất chấp hành động thăm dò $\\varepsilon$-greedy (*off-policy*). SARSA dùng chính $a\'$ được chọn bởi chính sách hiện tại (*on-policy*) nên có xu hướng chọn đường an toàn hơn khi có rủi ro thăm dò.',
  },

  // ================= MẠNG MÁY TÍNH =================
  {
    id: 'mmt-1',
    courseId: 'mang-may-tinh',
    topic: 'Đóng gói dữ liệu & Tầng giao thức',
    difficulty: 'Cơ bản',
    question:
      'Thứ tự tên gọi đơn vị dữ liệu giao thức (**PDU**) từ Tầng Ứng dụng xuống Tầng Liên kết lần lượt là:',
    options: [
      'Frame $\\to$ Datagram $\\to$ Segment $\\to$ Message',
      'Message $\\to$ Segment $\\to$ Datagram $\\to$ Frame',
      'Segment $\\to$ Message $\\to$ Frame $\\to$ Datagram',
      'Datagram $\\to$ Segment $\\to$ Message $\\to$ Frame',
    ],
    correctIndex: 1,
    explanation:
      'Trong mô hình Internet 5 tầng: Application tạo **Message** $\\to$ Transport bọc thành **Segment** $\\to$ Network bọc thành **Datagram** $\\to$ Link bọc thành **Frame** $\\to$ Physical truyền bit.',
  },
  {
    id: 'mmt-2',
    courseId: 'mang-may-tinh',
    topic: 'Hiệu năng mạng — Trễ truyền vs Trễ lan truyền',
    difficulty: 'Trung bình',
    question:
      'Một gói tin kích thước $L = 12{,}000\\text{ bits}$ đi qua liên kết tốc độ $R = 6\\text{ Mbps}$ dài $d = 2{,}000\\text{ km}$ với tốc độ truyền sóng $s = 2\\times 10^8\\text{ m/s}$. Tổng $d_{\\text{trans}} + d_{\\text{prop}}$ là:',
    options: ['$2\\text{ ms}$', '$10\\text{ ms}$', '$12\\text{ ms}$', '$20\\text{ ms}$'],
    correctIndex: 2,
    explanation:
      '$d_{\\text{trans}} = \\frac{L}{R} = \\frac{12{,}000}{6 \\times 10^6} = 2\\text{ ms}$. Trễ lan truyền $d_{\\text{prop}} = \\frac{d}{s} = \\frac{2\\times 10^6\\text{ m}}{2\\times 10^8\\text{ m/s}} = 10\\text{ ms}$. Tổng $= 2 + 10 = 12\\text{ ms}$.',
  },
  {
    id: 'mmt-3',
    courseId: 'mang-may-tinh',
    topic: 'TCP Congestion Control',
    difficulty: 'Trung bình',
    question:
      'Khi TCP Reno đang ở trạng thái **Congestion Avoidance** ($cwnd = 16\\text{ MSS}$) và nhận **3 Duplicate ACKs** (không phải timeout), cơ chế Fast Recovery xử lý ra sao?',
    options: [
      '$ssthresh \\leftarrow 8$, đặt lại $cwnd \\leftarrow 1$ và vào Slow Start',
      '$ssthresh \\leftarrow 8$, $cwnd \\leftarrow 8$ (hoặc $ssthresh + 3$) và chuyển sang Congestion Avoidance',
      'Giữ nguyên $cwnd = 16$ và chỉ gửi lại gói mất',
      'Tăng gấp đôi $cwnd = 32$',
    ],
    correctIndex: 1,
    explanation:
      'TCP phân biệt 2 mức mất gói: **3 Duplicate ACKs** báo hiệu mạng vẫn còn chuyển tiếp được gói nên TCP Reno chỉ giảm một nửa ($ssthresh = cwnd/2 = 8$, $cwnd$ hạ xuống quanh ngưỡng đó); chỉ khi **Timeout** mới cắt mạnh về $cwnd = 1$ (Slow Start).',
  },
  {
    id: 'mmt-4',
    courseId: 'mang-may-tinh',
    topic: 'Địa chỉ IPv4 & CIDR',
    difficulty: 'Cơ bản',
    question:
      'Mạng con `192.168.10.0/26` có mặt nạ mạng (subnet mask) và số địa chỉ host khả dụng (gán được cho máy) lần lượt là:',
    options: [
      '`255.255.255.128` và `126` host',
      '`255.255.255.192` và `62` host',
      '`255.255.255.192` và `64` host',
      '`255.255.255.224` và `30` host',
    ],
    correctIndex: 1,
    explanation:
      'Prefix `/26` dành $32 - 26 = 6$ bit cho phần host. Octet cuối có 2 bit mượn ($128 + 64 = 192$). Tổng số địa chỉ là $2^6 = 64$, trừ 1 địa chỉ mạng và 1 địa chỉ broadcast còn **$64 - 2 = 62$ host**.',
  },
  {
    id: 'mmt-5',
    courseId: 'mang-may-tinh',
    topic: 'Tầng Liên kết — ARP',
    difficulty: 'Cơ bản',
    question:
      'Giao thức **ARP (Address Resolution Protocol)** dùng để làm gì và phạm vi hoạt động của gói ARP Request là:',
    options: [
      'Phân giải tên miền sang IP; gửi khắp toàn cầu',
      'Ánh xạ địa chỉ **IP $\\to$ MAC** trong **cùng một mạng con (LAN / broadcast domain)**',
      'Cấp phát địa chỉ IP động cho host mới kết nối',
      'Ánh xạ địa chỉ MAC $\\to$ Port switch xuyên qua Router',
    ],
    correctIndex: 1,
    explanation:
      'ARP broadcast trong phạm vi LAN (không đi qua Router!) để hỏi xem thiết bị nào sở hữu địa chỉ IP đích và lấy địa chỉ MAC tương ứng phục vụ đóng gói Frame.',
  },

  // ================= LẬP TRÌNH NÂNG CAO & CTDL =================
  {
    id: 'ltnc-1',
    courseId: 'lap-trinh-nang-cao',
    topic: 'Java OOP — Đa hình vs Static Method',
    difficulty: 'Trung bình',
    question:
      'Cho `class Employee` có phương thức `static String policy()` trả về `"standard"` và `String role()` trả về `"Employee"`. Lớp con `Manager extends Employee` khai báo lại cả hai hàm trả về `"management"` và `"Manager"`. Khi chạy `Employee e = new Manager();`, kết quả của `e.policy() + "-" + e.role()` là:',
    options: [
      '"management-Manager"',
      '"standard-Manager"',
      '"standard-Employee"',
      'Lỗi biên dịch vì không thể override hàm static',
    ],
    correctIndex: 1,
    explanation:
      'Phương thức **static** không tham gia đa hình động (*method hiding*): Java gọi theo **kiểu khai báo (compile-time)** của biến `e` là `Employee` $\\to$ `"standard"`. Phương thức thể hiện `role()` được **override** nên gọi theo **kiểu thực tế (runtime)** `Manager` $\\to$ `"Manager"`.',
  },
  {
    id: 'ltnc-2',
    courseId: 'lap-trinh-nang-cao',
    topic: 'Java Collections — equals & hashCode',
    difficulty: 'Trung bình',
    question:
      'Nếu bạn tự override `equals(Object o)` cho một lớp dùng làm **Key trong `HashMap`** nhưng **quên override `hashCode()`**, lỗi gì dễ xảy ra?',
    options: [
      'Chương trình báo lỗi biên dịch ngay lập tức',
      'Hai đối tượng bằng nhau theo `equals()` có thể có `hashCode()` khác nhau nên `HashMap.get()` không tìm thấy key',
      '`HashMap` tự động chuyển sang so sánh theo địa chỉ bộ nhớ và luôn hoạt động đúng',
      'Mọi phần tử bị ép vào cùng một bucket nên chương trình luôn đúng',
    ],
    correctIndex: 1,
    explanation:
      'Hợp đồng `hashCode–equals` trong Java bắt buộc: nếu `a.equals(b) == true` thì `a.hashCode() == b.hashCode()`. Nếu quên override `hashCode()`, `HashMap` băm vào 2 bucket khác nhau nên không bao giờ tìm thấy đối tượng đã lưu.',
  },
  {
    id: 'ltnc-3',
    courseId: 'lap-trinh-nang-cao',
    topic: 'Design Patterns',
    difficulty: 'Cơ bản',
    question:
      'Mẫu thiết kế nào đảm bảo một lớp chỉ có **duy nhất một thể hiện (instance)** và cung cấp điểm truy cập toàn cục tới thể hiện đó?',
    options: ['Observer', 'Strategy', 'Singleton', 'Decorator'],
    correctIndex: 2,
    explanation:
      '**Singleton** giấu constructor (`private`), giữ một biến static lưu thực thể duy nhất và cung cấp phương thức tĩnh `getInstance()`.',
  },
  {
    id: 'ctdl-1',
    courseId: 'ctdl-giai-thuat',
    topic: 'Thuật toán sắp xếp & Heap',
    difficulty: 'Cơ bản',
    question:
      'Độ phức tạp thời gian của thao tác **Build-Heap** từ mảng $n$ phần tử (phương pháp bottom-up Floyd) và độ phức tạp **xấu nhất** của **HeapSort** lần lượt là:',
    options: [
      '$O(n \\log n)$ và $O(n^2)$',
      '$O(n)$ và $O(n \\log n)$',
      '$O(n \\log n)$ và $O(n \\log n)$',
      '$O(n)$ và $O(n^2)$',
    ],
    correctIndex: 1,
    explanation:
      'Xây dựng Heap từ dưới lên (*bottom-up heapify*) chỉ tốn **$O(n)$** vì phần lớn các nút nằm gần lá có chiều cao nhỏ. Sau đó rút cực đại $n$ lần mỗi lần $O(\\log n)$ cho tổng HeapSort luôn là **$O(n \\log n)$** ngay cả trường hợp xấu nhất.',
  },
  {
    id: 'ctdl-2',
    courseId: 'ctdl-giai-thuat',
    topic: 'Khớp xâu KMP',
    difficulty: 'Trung bình',
    question:
      'Với văn bản độ dài $N$ và mẫu độ dài $M$, thuật toán **KMP (Knuth–Morris–Pratt)** chạy trong thời gian:',
    options: ['$O(N \\cdot M)$', '$O(N + M)$', '$O(M \\log N)$', '$O(N^2)$'],
    correctIndex: 1,
    explanation:
      'KMP tiền xử lý bảng LPS (Longest Proper Prefix which is also Suffix) mất $O(M)$ và quét văn bản một lượt không quay lui con trỏ văn bản mất $O(N)$, tổng cộng **$O(N + M)$**.',
  },
  {
    id: 'ctdl-3',
    courseId: 'ctdl-giai-thuat',
    topic: 'Monotonic Stack',
    difficulty: 'Trung bình',
    question:
      'Bài toán **Largest Rectangle in Histogram** (tìm phần tử nhỏ hơn gần nhất bên trái và phải của mọi cột) giải tối ưu trong độ phức tạp nào bằng Ngăn xếp đơn điệu (*Monotonic Stack*)?',
    options: ['$O(n^2)$', '$O(n \\log n)$', '$O(n)$', '$O(\\log n)$'],
    correctIndex: 2,
    explanation:
      'Mỗi phần tử được đẩy (`push`) vào stack đúng $1$ lần và lấy (`pop`) ra khỏi stack tối đa $1$ lần $\\implies$ tổng thời gian tuyến tính **$O(n)$**.',
  },
  {
    id: 'ctdl-4',
    courseId: 'ctdl-giai-thuat',
    topic: 'Thuật toán đường đi ngắn nhất',
    difficulty: 'Trung bình',
    question:
      'Với đồ thị có **trọng số cạnh âm** (nhưng không có chu trình âm), thuật toán nào đảm bảo tìm đúng đường đi ngắn nhất từ một đỉnh nguồn?',
    options: ['Dijkstra', 'Bellman–Ford', 'BFS', 'Kruskal'],
    correctIndex: 1,
    explanation:
      'Thuật toán **Dijkstra** tham lam giả định mọi cạnh đều không âm ($w \\ge 0$) nên có thể cho kết quả sai khi gặp cạnh âm. **Bellman–Ford** thư giãn tất cả $|E|$ cạnh trong $|V|-1$ vòng nên xử lý đúng cạnh âm và phát hiện được chu trình âm.',
  },
  {
    id: 'ctdl-5',
    courseId: 'ctdl-giai-thuat',
    topic: 'Disjoint Set Union (DSU)',
    difficulty: 'Vận dụng',
    question:
      'Khi cài đặt DSU kết hợp cả **Path Compression** và **Union by Rank/Size**, thời gian trung bình cho $m$ thao tác trên $n$ phần tử đạt mức nào?',
    options: ['$O(m \\log n)$', '$O(m \\cdot \\alpha(n))$ gần như hằng số', '$O(m n)$', '$O(m \\sqrt{n})$'],
    correctIndex: 1,
    explanation:
      'Với hai tối ưu Path Compression + Union by Rank/Size, chi phí khấu hao mỗi thao tác là $O(\\alpha(n))$ với $\\alpha$ là hàm Ackermann nghịch đảo ($\\alpha(n) \\le 4$ với mọi $n$ thực tế).',
  },

  // ================= TOÁN OLYMPIC SINH VIÊN =================
  {
    id: 'olp-1',
    courseId: 'toan-olympic',
    topic: 'Giới hạn dãy số — Stolz–Cesàro',
    difficulty: 'Trung bình',
    question:
      'Khi áp dụng định lý **Stolz–Cesàro** dạng $\\frac{*}{\\infty}$ để tính $\\lim \\frac{x_n}{y_n} = \\lim \\frac{x_{n+1} - x_n}{y_{n+1} - y_n}$, điều kiện bắt buộc nào của dãy mẫu $(y_n)$ không được phép bỏ qua?',
    options: [
      '$(y_n)$ chỉ cần có giới hạn bằng $0$',
      '$(y_n)$ phải **tăng (hoặc giảm) ngặt** kể từ một chỉ số nào đó và $\\lim y_n = +\\infty$ (hoặc $-\\infty$)',
      '$(x_n)$ phải bị chặn trên',
      '$(y_n)$ phải là cấp số nhân',
    ],
    correctIndex: 1,
    explanation:
      'Lỗi OLP kinh điển là quên kiểm tra tính **đơn điệu ngặt** của $(y_n)$ và $\\lim |y_n| = +\\infty$ (với dạng $\\frac{*}{\\infty}$). Nếu $y_{n+1} - y_n$ đổi dấu hoặc triệt tiêu vô hạn lần thì định lý Stolz–Cesàro không áp dụng được.',
  },
  {
    id: 'olp-2',
    courseId: 'toan-olympic',
    topic: 'Giải tích — Định lý Rolle & Số nghiệm',
    difficulty: 'Trung bình',
    question:
      'Nếu hàm $f$ khả vi liên tục trên $\\mathbb{R}$ và phương trình $f\'(x) = 0$ có tối đa $k$ nghiệm thực phân biệt, thì phương trình $f(x) = 0$ có tối đa bao nhiêu nghiệm thực phân biệt?',
    options: ['$k - 1$', '$k$', '$k + 1$', '$2k$'],
    correctIndex: 2,
    explanation:
      'Theo Định lý Rolle, giữa hai nghiệm phân biệt bất kỳ của $f(x) = 0$ luôn tồn tại ít nhất một nghiệm của $f\'(x) = 0$. Do đó số nghiệm của $f$ nhiều hơn số nghiệm của $f\'$ tối đa $1$ đơn vị ($\\le k + 1$).',
  },
  {
    id: 'olp-3',
    courseId: 'toan-olympic',
    topic: 'Đại số OLP — Hạng tích ma trận',
    difficulty: 'Vận dụng',
    question:
      'Cho hai ma trận vuông $A, B$ cấp $n$. Theo **Bất đẳng thức Sylvester** về hạng ma trận, chặn dưới của $\\operatorname{rank}(AB)$ bằng bao nhiêu?',
    options: [
      '$\\operatorname{rank}(A) + \\operatorname{rank}(B)$',
      '$\\operatorname{rank}(A) + \\operatorname{rank}(B) - n$',
      '$\\min(\\operatorname{rank}(A), \\operatorname{rank}(B))$',
      '$|\\operatorname{rank}(A) - \\operatorname{rank}(B)|$',
    ],
    correctIndex: 1,
    explanation:
      'Bất đẳng thức hạng kinh điển trong OLP Đại số: $\\operatorname{rank}(A) + \\operatorname{rank}(B) - n \\le \\operatorname{rank}(AB) \\le \\min(\\operatorname{rank}(A), \\operatorname{rank}(B))$.',
  },
  {
    id: 'olp-4',
    courseId: 'toan-olympic',
    topic: 'Tích phân OLP — Bổ đề Watson / Hàm Gamma',
    difficulty: 'Vận dụng',
    question:
      'Giá trị của tích phân suy rộng $\\int_0^{+\\infty} u^3 e^{-u}\\,du$ (tức $\\Gamma(4)$) bằng:',
    options: ['$3$', '$6$', '$24$', '$12$'],
    correctIndex: 1,
    explanation:
      'Với số nguyên dương $n$, hàm Gamma thỏa $\\Gamma(n) = (n-1)!$. Do đó $\\int_0^\\infty u^3 e^{-u}\\,du = \\Gamma(4) = 3! = 6$.',
  },

  // ================= VẬT LÝ ĐẠI CƯƠNG =================
  {
    id: 'vl-1',
    courseId: 'vat-ly-dai-cuong',
    topic: 'Động học chuyển động tròn',
    difficulty: 'Cơ bản',
    question:
      'Một chất điểm chuyển động tròn với tốc độ dài **đang tăng dần**. Gia tốc toàn phần $\\vec{a}$ của chất điểm gồm những thành phần nào?',
    options: [
      'Chỉ có gia tốc hướng tâm $a_n = \\frac{v^2}{R}$',
      'Chỉ có gia tốc tiếp tuyến $a_t = \\frac{dv}{dt}$',
      'Gồm cả gia tốc tiếp tuyến $a_t$ (đổi độ lớn vận tốc) và gia tốc pháp tuyến $a_n$ (đổi hướng vận tốc)',
      'Gia tốc toàn phần bằng $\\vec{0}$',
    ],
    correctIndex: 2,
    explanation:
      'Trong chuyển động cong bất kỳ: $\\vec{a} = \\vec{a}_t + \\vec{a}_n$, trong đó $a_t = \\frac{dv}{dt}$ đặc trưng cho sự biến đổi **độ lớn** vận tốc, còn $a_n = \\frac{v^2}{R}$ đặc trưng cho sự biến đổi **hướng**.',
  },
  {
    id: 'vl-2',
    courseId: 'vat-ly-dai-cuong',
    topic: 'Định luật Gauss & Điện trường',
    difficulty: 'Trung bình',
    question:
      'Theo Định luật Gauss $\\Phi_E = \\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$, nếu giữ nguyên điện tích điểm $+q$ bên trong một mặt cầu kín nhưng tăng bán kính mặt cầu lên gấp đôi thì thông lượng điện $\\Phi_E$ qua mặt cầu thay đổi thế nào?',
    options: [
      'Giảm đi $4$ lần',
      'Tăng lên $4$ lần',
      '**Không đổi**',
      'Giảm đi $2$ lần',
    ],
    correctIndex: 2,
    explanation:
      'Thông lượng điện qua bất kỳ mặt kín nào chỉ phụ thuộc vào **tổng điện tích $q_{\\text{in}}$ nằm bên trong mặt kín**, hoàn toàn không phụ thuộc kích thước hay hình dạng mặt Gauss (cường độ $E$ giảm $4$ lần nhưng diện tích mặt cầu tăng $4$ lần nên tích triệt tiêu vừa khít!).',
  },
  {
    id: 'vl-3',
    courseId: 'vat-ly-dai-cuong',
    topic: 'Cảm ứng điện từ (Faraday–Lenz)',
    difficulty: 'Trung bình',
    question:
      'Theo Định luật Lenz, dòng điện cảm ứng xuất hiện trong một mạch kín luôn có chiều sao cho:',
    options: [
      'Cùng chiều với chiều từ trường ngoài ban đầu',
      'Từ trường do nó sinh ra **chống lại sự biến thiên** của từ thông ban đầu qua mạch',
      'Luôn chạy theo chiều kim đồng hồ khi nhìn từ phía cực Bắc nam châm',
      'Làm tăng tốc chuyển động của nam châm rơi vào ống dây',
    ],
    correctIndex: 1,
    explanation:
      'Dấu trừ trong $\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$ biểu thị Định luật Lenz: tự nhiên chống lại sự thay đổi từ thông (nếu từ thông ngoài đang tăng, từ trường cảm ứng ngược chiều để cản lại; nếu đang giảm, từ trường cảm ứng cùng chiều để níu lại).',
  },
  {
    id: 'vl-4',
    courseId: 'vat-ly-dai-cuong',
    topic: 'Tụ điện & Năng lượng điện trường',
    difficulty: 'Vận dụng',
    question:
      'Một tụ điện phẳng tích điện $Q$ rồi **ngắt khỏi nguồn**, sau đó kéo giãn khoảng cách hai bản tụ ra gấp đôi. Năng lượng tích trữ trong tụ thay đổi thế nào?',
    options: [
      'Giảm một nửa',
      'Không đổi',
      '**Tăng gấp đôi**',
      'Tăng gấp $4$ lần',
    ],
    correctIndex: 2,
    explanation:
      'Vì đã ngắt nguồn nên **điện tích $Q$ không đổi**. Khi khoảng cách $d$ tăng gấp đôi, điện dung $C = \\frac{\\varepsilon_0 A}{d}$ giảm một nửa. Dùng công thức $U = \\frac{Q^2}{2C}$ thấy $C$ giảm $2$ lần $\\implies U$ **tăng gấp đôi** (chính tay ta phải tốn công dương kéo 2 bản tụ hút nhau ra xa!).',
  },
];
