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

  // ================= VẬT LÝ ĐẠI CƯƠNG 1 =================
  {
    id: 'vl-1',
    courseId: 'vat-ly-dai-cuong-1',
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
    id: 'vl1-2',
    courseId: 'vat-ly-dai-cuong-1',
    topic: 'Động lực học vật rắn quay',
    difficulty: 'Trung bình',
    question:
      'Một đĩa tròn đặc đồng chất và một vành tròn mảnh cùng khối lượng $M$, cùng bán kính $R$ được thả lăn không trượt từ cùng độ cao $h$ trên mặt phẳng nghiêng. Vật nào xuống tới chân dốc trước?',
    options: [
      'Vành tròn mảnh ($I = MR^2$)',
      '**Đĩa tròn đặc** ($I = \\frac{1}{2}MR^2$)',
      'Hai vật xuống tới chân dốc cùng lúc vì cùng khối lượng $M$',
      'Phụ thuộc vào góc nghiêng của mặt phẳng nghiêng',
    ],
    correctIndex: 1,
    explanation:
      'Từ bảo toàn cơ năng $Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2 = \\frac{1}{2}Mv^2\\left(1 + \\frac{I}{MR^2}\\right)$, hệ số mômen quán tính $\\frac{I}{MR^2}$ càng nhỏ thì tốc độ tịnh tiến $v$ càng lớn. Đĩa đặc có $\\frac{1}{2} < 1$ nên xuống trước.',
  },
  {
    id: 'vl1-3',
    courseId: 'vat-ly-dai-cuong-1',
    topic: 'Định luật I Nhiệt động lực học',
    difficulty: 'Trung bình',
    question:
      'Trong quá trình **đẳng tích** ($V = \\text{const}$) của một khối khí lý tưởng, toàn bộ nhiệt lượng $Q$ mà khí nhận vào được dùng để:',
    options: [
      'Sinh công giãn nở $A = Q$ và nội năng không đổi',
      '**Làm tăng nội năng** $\\Delta U = Q$ (vì công $A = \\int P\\,dV = 0$)',
      'Chia đều một nửa cho công $A$ và một nửa cho $\\Delta U$',
      'Giảm áp suất khí theo tỉ lệ nghịch với nhiệt độ',
    ],
    correctIndex: 1,
    explanation:
      'Theo Định luật I Nhiệt động lực học $\\Delta U = Q - A$. Khi thể tích không đổi ($dV = 0$), khí không sinh công ($A = 0$), nên $\\Delta U = Q = n C_V \\Delta T$.',
  },

  // ================= VẬT LÝ ĐẠI CƯƠNG 2 =================
  {
    id: 'vl-2',
    courseId: 'vat-ly-dai-cuong-2',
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
    courseId: 'vat-ly-dai-cuong-2',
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
    courseId: 'vat-ly-dai-cuong-2',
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

  // ================= GIẢI TÍCH 1 =================
  {
    id: 'gt1-1',
    courseId: 'giai-tich-1',
    topic: 'Giới hạn & Vô cùng bé tương đương',
    difficulty: 'Cơ bản',
    question:
      'Khi tính giới hạn $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$, vì sao **không được** thay trực tiếp $\\tan x \\sim x$ và $\\sin x \\sim x$ ở tử số?',
    options: [
      'Vì $\\tan x$ không liên tục tại $x = 0$',
      'Vì thay VCB tương đương trong **hiệu bị triệt tiêu bậc chính** ($x - x = 0$) sẽ làm mất số hạng bậc $x^3$ thực sự',
      'Vì $\\sin x$ không phải vô cùng bé khi $x \\to 0$',
      'Vì quy tắc VCB chỉ áp dụng cho giới hạn khi $x \\to \\infty$',
    ],
    correctIndex: 1,
    explanation:
      'VCB tương đương chỉ thay an toàn trong **tích/thương**. Với hiệu bị triệt tiêu bậc chính phải khai triển Taylor đến bậc $3$: $\\tan x = x + \\frac{x^3}{3} + o(x^3)$, $\\sin x = x - \\frac{x^3}{6} + o(x^3) \\implies L = \\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$.',
  },
  {
    id: 'gt1-2',
    courseId: 'giai-tich-1',
    topic: 'Tích phân suy rộng loại 1',
    difficulty: 'Trung bình',
    question:
      'Tích phân suy rộng $\\int_1^{+\\infty} \\frac{dx}{x^p}$ hội tụ khi và chỉ khi:',
    options: ['$p > 0$', '$p \\ge 1$', '$p > 1$', '$p < 1$'],
    correctIndex: 2,
    explanation:
      'Với $p = 1$, $\\int_1^\\infty \\frac{dx}{x} = [\\ln x]_1^\\infty = +\\infty$ (phân kỳ). Tích phân loại 1 trên $[1, +\\infty)$ hội tụ khi và chỉ khi **$p > 1$** (ngược với tích phân suy rộng loại 2 trên $(0, 1]$ hội tụ khi $p < 1$).',
  },
  {
    id: 'gt1-3',
    courseId: 'giai-tich-1',
    topic: 'Chuỗi số dương — Điều kiện cần',
    difficulty: 'Cơ bản',
    question:
      'Cho chuỗi số $\\sum_{n=1}^{\\infty} u_n$. Nếu $\\lim_{n \\to \\infty} u_n = 0$ thì ta có thể kết luận gì?',
    options: [
      'Chuỗi chắc chắn hội tụ',
      'Chuỗi chắc chắn phân kỳ',
      '**Chưa đủ kết luận** — cần kiểm tra thêm tiêu chuẩn hội tụ (ví dụ $\\sum \\frac{1}{n}$ phân kỳ dù $\\frac{1}{n} \\to 0$)',
      'Chuỗi hội tụ tuyệt đối',
    ],
    correctIndex: 2,
    explanation:
      '$\\lim u_n = 0$ chỉ là **điều kiện cần**, không phải điều kiện đủ để chuỗi hội tụ. Chuỗi điều hòa $\\sum \\frac{1}{n}$ là phản ví dụ kinh điển.',
  },
  {
    id: 'gt1-4',
    courseId: 'giai-tich-1',
    topic: 'Chuỗi lũy thừa & Bán kính hội tụ',
    difficulty: 'Vận dụng',
    question:
      'Bán kính hội tụ $R$ của chuỗi lũy thừa $\\sum_{n=1}^{\\infty} \\frac{x^n}{n \\cdot 2^n}$ bằng bao nhiêu?',
    options: ['$R = \\frac{1}{2}$', '$R = 1$', '$R = 2$', '$R = +\\infty$'],
    correctIndex: 2,
    explanation:
      'Áp dụng công thức D\'Alembert: $R = \\lim_{n\\to\\infty} \\left|\\frac{a_n}{a_{n+1}}\\right| = \\lim_{n\\to\\infty} \\frac{(n+1)2^{n+1}}{n \\cdot 2^n} = 2$.',
  },

  // ================= TOÁN HỌC RỜI RẠC =================
  {
    id: 'trr-1',
    courseId: 'toan-roi-rac',
    topic: 'Logic mệnh đề — Phép kéo theo',
    difficulty: 'Cơ bản',
    question:
      'Mệnh đề kéo theo $p \\to q$ **tương đương logic** với biểu thức nào dưới đây?',
    options: ['$\\neg p \\land q$', '$\\neg p \\lor q$', '$p \\lor \\neg q$', '$\\neg q \\land p$'],
    correctIndex: 1,
    explanation:
      '$p \\to q$ chỉ sai khi $p$ đúng và $q$ sai — hoàn toàn trùng bảng chân trị với **$\\neg p \\lor q$** (và cũng tương đương mệnh đề phản đảo $\\neg q \\to \\neg p$).',
  },
  {
    id: 'trr-2',
    courseId: 'toan-roi-rac',
    topic: 'Tổ hợp — Chia kẹo Euler (Stars & Bars)',
    difficulty: 'Trung bình',
    question:
      'Số nghiệm **nguyên không âm** của phương trình $x_1 + x_2 + x_3 = 10$ bằng:',
    options: ['$C(10, 3) = 120$', '$C(12, 2) = 66$', '$C(9, 2) = 36$', '$3^{10}$'],
    correctIndex: 1,
    explanation:
      'Theo bài toán chia kẹo Euler, số nghiệm nguyên không âm của $x_1 + \\dots + x_k = n$ là $C(n + k - 1, k - 1) = C(10 + 3 - 1, 2) = C(12, 2) = 66$.',
  },
  {
    id: 'trr-3',
    courseId: 'toan-roi-rac',
    topic: 'Lý thuyết đồ thị — Chu trình Euler',
    difficulty: 'Trung bình',
    question:
      'Một đa đồ thị **vô hướng liên thông** có **chu trình Euler** (đi qua mỗi cạnh đúng $1$ lần và quay về đỉnh xuất phát) khi và chỉ khi:',
    options: [
      'Mọi đỉnh đều có bậc lẻ',
      'Mọi đỉnh đều có **bậc chẵn**',
      'Có đúng $2$ đỉnh bậc lẻ',
      'Số cạnh bằng số đỉnh trừ $1$',
    ],
    correctIndex: 1,
    explanation:
      'Định lý Euler: Đồ thị vô hướng liên thông có **chu trình Euler** $\\iff$ mọi đỉnh có bậc chẵn; có **đường đi Euler** (không khép kín) $\\iff$ có đúng $2$ đỉnh bậc lẻ.',
  },
  {
    id: 'trr-4',
    courseId: 'toan-roi-rac',
    topic: 'Định lý nhỏ Fermat & Đồng dư',
    difficulty: 'Vận dụng',
    question:
      'Số dư của $2^{100}$ khi chia cho số nguyên tố $11$ là bao nhiêu?',
    options: ['$1$', '$2$', '$4$', '$10$'],
    correctIndex: 0,
    explanation:
      'Vì $11$ là số nguyên tố và $\\gcd(2, 11) = 1$, theo Định lý nhỏ Fermat ta có $2^{10} \\equiv 1 \\pmod{11}$. Suy ra $2^{100} = (2^{10})^{10} \\equiv 1^{10} = 1 \\pmod{11}$.',
  },

  // ================= TƯ DUY TÍNH TOÁN (PYTHON) =================
  {
    id: 'tdtt-1',
    courseId: 'tu-duy-tinh-toan',
    topic: 'Mutable vs Immutable trong Python',
    difficulty: 'Cơ bản',
    question:
      'Kiểu dữ liệu nào sau đây trong Python là **bất biến (immutable)** và có thể làm khóa (`key`) trong `dict`?',
    options: ['`list`', '`dict`', '`tuple` (chỉ chứa phần tử bất biến)', '`set`'],
    correctIndex: 2,
    explanation:
      '`list`, `dict`, `set` là kiểu khả biến (mutable) nên không hashable. `tuple` (khi mọi phần tử bên trong đều bất biến như `int`, `str`) là **immutable** và dùng được làm khóa trong `dict`.',
  },
  {
    id: 'tdtt-2',
    courseId: 'tu-duy-tinh-toan',
    topic: 'Tham chiếu & Sao chép List',
    difficulty: 'Trung bình',
    question:
      'Kết quả in ra của đoạn mã Python `a = [1, 2]; b = a; b.append(3); print(a)` là gì?',
    options: ['`[1, 2]`', '`[1, 2, 3]`', '`[3, 1, 2]`', 'Báo lỗi `TypeError`'],
    correctIndex: 1,
    explanation:
      'Phép gán `b = a` chỉ tạo thêm một **tham chiếu** trỏ cùng đối tượng `list` trong bộ nhớ (aliasing). Muốn sao chép độc lập phải dùng `a.copy()` hoặc `a[:]`.',
  },
  {
    id: 'tdtt-3',
    courseId: 'tu-duy-tinh-toan',
    topic: 'Độ phức tạp tra cứu `in`',
    difficulty: 'Trung bình',
    question:
      'Kiểm tra phần tử `x in container` với kích thước $n$ có độ phức tạp trung bình trên `list` so với `set`/`dict` lần lượt là:',
    options: [
      '$O(1)$ và $O(n)$',
      '$O(\\log n)$ và $O(1)$',
      '$O(n)$ và $O(1)$',
      '$O(n)$ và $O(n)$',
    ],
    correctIndex: 2,
    explanation:
      '`list` phải duyệt tuần tự $O(n)$, trong khi `set` và `dict` dùng **bảng băm (hash table)** nên kiểm tra thành viên trung bình chỉ tốn **$O(1)$**.',
  },
  {
    id: 'tdtt-4',
    courseId: 'tu-duy-tinh-toan',
    topic: 'Chia để trị — Tìm kiếm nhị phân',
    difficulty: 'Cơ bản',
    question:
      'Điều kiện tiên quyết để áp dụng **Tìm kiếm nhị phân (Binary Search)** trên một danh sách Python là gì?',
    options: [
      'Danh sách có độ dài là lũy thừa của $2$',
      'Danh sách đã được **sắp xếp có thứ tự** (tăng hoặc giảm)',
      'Danh sách không chứa số âm',
      'Danh sách chỉ chứa kiểu `int`',
    ],
    correctIndex: 1,
    explanation:
      'Binary Search loại bỏ một nửa không gian tìm kiếm sau mỗi lần so sánh ở phần tử giữa, do đó danh sách bắt buộc phải có **tính đơn điệu (đã sắp xếp)**.',
  },

  // ================= NHẬP MÔN LẬP TRÌNH (C++/PYTHON) =================
  {
    id: 'nmlt-1',
    courseId: 'nhap-mon-lap-trinh',
    topic: 'Truyền tham trị vs Truyền tham chiếu (C++)',
    difficulty: 'Cơ bản',
    question:
      'Trong C++, để hàm `void swapVal(int &a, int &b)` có thể **thay đổi trực tiếp** giá trị của hai biến truyền vào từ `main()`, ký hiệu `&` mang ý nghĩa gì?',
    options: [
      'Truyền tham trị (pass by value)',
      'Truyền tham chiếu (pass by reference)',
      'Phép toán AND theo bit',
      'Khai báo mảng tĩnh',
    ],
    correctIndex: 1,
    explanation:
      'Dấu `&` trong danh sách tham số C++ khai báo **tham chiếu (reference)**, giúp hàm thao tác trực tiếp trên vùng nhớ của biến gốc thay vì bản sao.',
  },
  {
    id: 'nmlt-2',
    courseId: 'nhap-mon-lap-trinh',
    topic: 'Tràn số nguyên (Integer Overflow)',
    difficulty: 'Trung bình',
    question:
      'Với `int a = 100000, b = 100000;` (kiểu `int` 32-bit có dấu), vì sao `long long c = a * b;` vẫn cho kết quả sai?',
    options: [
      'Vì `long long` không chứa được $10^{10}$',
      'Vì phép nhân `a * b` được thực hiện ở kiểu **`int` 32-bit bị tràn trước**, rồi mới ép sang `long long`',
      'Vì C++ không hỗ trợ nhân hai biến `int`',
      'Vì thiếu thư viện `<cmath>`',
    ],
    correctIndex: 1,
    explanation:
      'Kiểu `int` 32-bit tối đa chỉ đạt $\\approx 2.14 \\times 10^9 < 10^{10}$. Cần ép kiểu trước khi nhân: `1LL * a * b` hoặc `(long long)a * b`.',
  },
  {
    id: 'nmlt-3',
    courseId: 'nhap-mon-lap-trinh',
    topic: 'Đệ quy & Base Case',
    difficulty: 'Cơ bản',
    question:
      'Điều gì xảy ra nếu một hàm đệ quy trong C++ **thiếu điều kiện dừng (base case)** hợp lệ?',
    options: [
      'Trình biên dịch tự động thêm `return 0;`',
      'Hàm chạy đúng 1 lần rồi thoát',
      'Gây tràn bộ nhớ ngăn xếp (**Stack Overflow**) và chương trình bị crash',
      'Chương trình chuyển sang chạy vòng lặp `while`',
    ],
    correctIndex: 2,
    explanation:
      'Mỗi lời gọi đệ quy cấp phát một stack frame mới trên Call Stack. Không có base case (hoặc không tiến về base case) sẽ làm cạn bộ nhớ stack dẫn đến **Stack Overflow**.',
  },
  {
    id: 'nmlt-4',
    courseId: 'nhap-mon-lap-trinh',
    topic: 'Con trỏ & Bộ nhớ động C++',
    difficulty: 'Trung bình',
    question:
      'Nếu cấp phát mảng động bằng `int* p = new int[100];` trong C++, câu lệnh giải phóng bộ nhớ đúng chuẩn là:',
    options: ['`free(p);`', '`delete p;`', '`delete[] p;`', '`p = nullptr;`'],
    correctIndex: 2,
    explanation:
      'Bộ nhớ cấp phát bằng `new[]` bắt buộc phải giải phóng tương ứng bằng **`delete[] p;`** (dùng `delete p` là Undefined Behavior; chỉ gán `nullptr` mà không `delete[]` gây memory leak).',
  },

  // ================= CƠ SỞ DỮ LIỆU =================
  {
    id: 'csdl-1',
    courseId: 'co-so-du-lieu',
    topic: 'SQL — WHERE vs HAVING',
    difficulty: 'Cơ bản',
    question:
      'Trong truy vấn SQL có `GROUP BY`, điểm khác biệt cốt lõi giữa mệnh đề `WHERE` và `HAVING` là gì?',
    options: [
      '`WHERE` và `HAVING` hoàn toàn giống nhau',
      '`WHERE` lọc **từng bản ghi trước khi gom nhóm**; `HAVING` lọc **trên các nhóm sau `GROUP BY`** (dùng được hàm gộp `COUNT`, `SUM`, `AVG`...)',
      '`HAVING` luôn chạy trước `FROM`',
      '`WHERE` chỉ dùng cho kiểu số còn `HAVING` dùng cho chuỗi',
    ],
    correctIndex: 1,
    explanation:
      'Thứ tự thực thi logic SQL: `FROM` → `WHERE` (lọc dòng) → `GROUP BY` → `HAVING` (lọc nhóm theo điều kiện hàm gộp) → `SELECT` → `ORDER BY`.',
  },
  {
    id: 'csdl-2',
    courseId: 'co-so-du-lieu',
    topic: 'Chuẩn hóa lược đồ (2NF / 3NF / BCNF)',
    difficulty: 'Trung bình',
    question:
      'Một lược đồ quan hệ ở dạng chuẩn **BCNF (Boyce–Codd Normal Form)** yêu cầu mọi phụ thuộc hàm không tầm thường $X \\to Y$ phải thỏa mãn điều kiện nào?',
    options: [
      '$Y$ là thuộc tính khóa',
      '$X$ phải là một **siêu khóa (superkey)** của lược đồ',
      'Lược đồ chỉ có đúng $1$ khóa dự tuyển',
      'Không có thuộc tính nào nhận giá trị `NULL`',
    ],
    correctIndex: 1,
    explanation:
      'BCNF chặt hơn 3NF: với mọi phụ thuộc hàm không tầm thường $X \\to Y$, vế trái **$X$ bắt buộc là siêu khóa** (loại bỏ triệt để dị thường cập nhật do phụ thuộc hàm gây ra).',
  },
  {
    id: 'csdl-3',
    courseId: 'co-so-du-lieu',
    topic: 'Giao dịch & Tính chất ACID',
    difficulty: 'Cơ bản',
    question:
      'Trong 4 tính chất **ACID** của giao dịch cơ sở dữ liệu, chữ **A (Atomicity — Tính nguyên tố)** đảm bảo điều gì?',
    options: [
      'Dữ liệu sau khi `COMMIT` không bị mất kể cả khi mất điện',
      'Mọi thao tác trong giao dịch hoặc **thực hiện trọn vẹn tất cả**, hoặc **hủy bỏ hoàn toàn (`ROLLBACK`)** — không có trạng thái dở dang',
      'Nhiều giao dịch đồng thời không nhìn thấy dữ liệu rác của nhau',
      'Tốc độ truy vấn luôn đạt $O(1)$',
    ],
    correctIndex: 1,
    explanation:
      '**Atomicity** là nguyên tắc "all-or-nothing" (tất cả hoặc không gì cả). Mất điện vẫn giữ dữ liệu là **Durability (D)**; cô lập giao dịch đồng thời là **Isolation (I)**.',
  },
  {
    id: 'csdl-4',
    courseId: 'co-so-du-lieu',
    topic: 'Chỉ mục B+ Tree',
    difficulty: 'Vận dụng',
    question:
      'Vì sao các hệ quản trị CSDL quan hệ (MySQL InnoDB, PostgreSQL) ưu tiên dùng **B+ Tree** làm cấu trúc chỉ mục mặc định thay vì Hash Index?',
    options: [
      'B+ Tree tốn ít RAM hơn mọi cấu trúc khác',
      'B+ Tree hỗ trợ tốt cả **truy vấn bằng (`=`)** lẫn **truy vấn khoảng (`BETWEEN`, `<`, `>`, `ORDER BY`)** nhờ các nút lá liên kết tuần tự',
      'Hash Index không thể tìm kiếm bằng (`=`)',
      'B+ Tree không cần cập nhật khi `INSERT`',
    ],
    correctIndex: 1,
    explanation:
      'Hash Index chỉ mạnh cho phép so sánh bằng (`=`), còn **B+ Tree** giữ khóa có thứ tự và nối các nút lá thành danh sách liên kết giúp quét khoảng (*range scan*) và `ORDER BY` cực nhanh.',
  },

  // ================= NHÀ NƯỚC & PHÁP LUẬT ĐẠI CƯƠNG =================
  {
    id: 'nnpl-1',
    courseId: 'nha-nuoc-phap-luat-dai-cuong',
    topic: 'Cấu trúc quy phạm pháp luật',
    difficulty: 'Cơ bản',
    question:
      'Một quy phạm pháp luật đầy đủ theo lý luận chung gồm **3 bộ phận** nào?',
    options: [
      'Mở đầu – Nội dung – Kết luận',
      '**Giả định – Quy định – Chế tài**',
      'Chủ thể – Khách thể – Nội dung',
      'Hiến pháp – Luật – Nghị định',
    ],
    correctIndex: 1,
    explanation:
      '3 bộ phận kinh điển của quy phạm pháp luật: **Giả định** (ai, hoàn cảnh nào?), **Quy định** (được/phải/cấm làm gì?), **Chế tài** (hậu quả pháp lý nếu vi phạm).',
  },
  {
    id: 'nnpl-2',
    courseId: 'nha-nuoc-phap-luat-dai-cuong',
    topic: 'Thứ bậc hiệu lực văn bản QPPL',
    difficulty: 'Cơ bản',
    question:
      'Trong hệ thống pháp luật Việt Nam, văn bản nào có **hiệu lực pháp lý cao nhất**?',
    options: ['Bộ luật Dân sự', 'Nghị định của Chính phủ', '**Hiến pháp**', 'Thông tư của Bộ trưởng'],
    correctIndex: 2,
    explanation:
      'Hiến pháp là đạo luật cơ bản của nước CHXHCN Việt Nam, có hiệu lực pháp lý cao nhất; mọi văn bản pháp luật khác phải phù hợp và không được trái với Hiến pháp.',
  },
  {
    id: 'nnpl-3',
    courseId: 'nha-nuoc-phap-luat-dai-cuong',
    topic: 'Bộ máy Nhà nước CHXHCN Việt Nam',
    difficulty: 'Trung bình',
    question:
      'Theo Hiến pháp 2013, cơ quan nào là **cơ quan đại biểu cao nhất của Nhân dân, cơ quan quyền lực nhà nước cao nhất** của nước CHXHCN Việt Nam?',
    options: ['Chính phủ', '**Quốc hội**', 'Tòa án nhân dân tối cao', 'Chủ tịch nước'],
    correctIndex: 1,
    explanation:
      'Điều 69 Hiến pháp 2013 quy định **Quốc hội** thực hiện quyền lập hiến, quyền lập pháp, quyết định các vấn đề quan trọng của đất nước và giám sát tối cao.',
  },
  {
    id: 'nnpl-4',
    courseId: 'nha-nuoc-phap-luat-dai-cuong',
    topic: 'Cấu thành vi phạm pháp luật',
    difficulty: 'Trung bình',
    question:
      'Yếu tố nào sau đây thuộc **mặt chủ quan** của vi phạm pháp luật?',
    options: [
      'Hành vi trái pháp luật và hậu quả thiệt hại',
      '**Lỗi** (cố ý hoặc vô ý), động cơ và mục đích vi phạm',
      'Quan hệ xã hội được pháp luật bảo vệ bị xâm hại',
      'Độ tuổi và năng lực trách nhiệm pháp lý của chủ thể',
    ],
    correctIndex: 1,
    explanation:
      'Mặt chủ quan phản ánh trạng thái tâm lý bên trong của người vi phạm gồm **Lỗi** (bắt buộc phải có), động cơ và mục đích.',
  },

  // ================= TRIẾT HỌC MÁC - LÊNIN =================
  {
    id: 'triet-1',
    courseId: 'triet-hoc-mac-lenin',
    topic: 'Vấn đề cơ bản của Triết học',
    difficulty: 'Cơ bản',
    question:
      'Theo Ph. Ăngghen, vấn đề cơ bản lớn của mọi triết học là mối quan hệ giữa:',
    options: [
      'Kinh tế và chính trị',
      '**Tư duy và tồn tại** (giữa ý thức và vật chất)',
      'Cá nhân và xã hội',
      'Lý luận và thực tiễn',
    ],
    correctIndex: 1,
    explanation:
      'Vấn đề cơ bản của triết học có 2 mặt: mặt thứ nhất (bản thể luận: vật chất hay ý thức có trước?) phân định duy vật/duy tâm; mặt thứ hai (nhận thức luận: con người có nhận thức được thế giới không?) phân định khả tri/bất khả tri.',
  },
  {
    id: 'triet-2',
    courseId: 'triet-hoc-mac-lenin',
    topic: 'Phép biện chứng duy vật — 3 Quy luật cơ bản',
    difficulty: 'Trung bình',
    question:
      'Trong 3 quy luật cơ bản của phép biện chứng duy vật, quy luật nào chỉ ra **nguồn gốc và động lực** bên trong của sự vận động, phát triển?',
    options: [
      'Quy luật lượng – chất',
      '**Quy luật thống nhất và đấu tranh của các mặt đối lập** (quy luật mâu thuẫn)',
      'Quy luật phủ định của phủ định',
      'Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất',
    ],
    correctIndex: 1,
    explanation:
      'Lượng–chất chỉ ra **cách thức**; Mâu thuẫn (thống nhất & đấu tranh các mặt đối lập) là hạt nhân chỉ ra **nguồn gốc, động lực**; Phủ định của phủ định chỉ ra **khuynh hướng** (đường xoáy ốc).',
  },
  {
    id: 'triet-3',
    courseId: 'triet-hoc-mac-lenin',
    topic: 'Quy luật Lượng – Chất',
    difficulty: 'Cơ bản',
    question:
      'Trong quy luật lượng – chất, phạm trù **"Độ"** dùng để chỉ:',
    options: [
      'Thời điểm chất cũ chuyển hóa thành chất mới',
      'Khoảng giới hạn mà ở đó sự thay đổi về lượng **chưa làm thay đổi căn bản về chất** của sự vật',
      'Bước chuyển hóa đột ngột của sự vật',
      'Tổng số các thuộc tính của sự vật',
    ],
    correctIndex: 1,
    explanation:
      'Trong giới hạn **Độ**, lượng đổi nhưng chất chưa đổi (ví dụ nước từ $0^\\circ\\text{C}$ đến $100^\\circ\\text{C}$ vẫn ở thể lỏng). Khi chạm **Điểm nút** sẽ diễn ra **Bước nhảy** làm thay đổi chất.',
  },
  {
    id: 'triet-4',
    courseId: 'triet-hoc-mac-lenin',
    topic: 'Chủ nghĩa duy vật lịch sử — Tồn tại xã hội',
    difficulty: 'Trung bình',
    question:
      'Trong các yếu tố của **Tồn tại xã hội**, yếu tố nào giữ vai trò **quyết định nhất**?',
    options: [
      'Điều kiện tự nhiên – hoàn cảnh địa lý',
      'Dân số và mật độ dân cư',
      '**Phương thức sản xuất vật chất**',
      'Hệ tư tưởng chính trị',
    ],
    correctIndex: 2,
    explanation:
      'Tồn tại xã hội gồm 3 yếu tố cơ bản (phương thức sản xuất vật chất, điều kiện tự nhiên, dân số), trong đó **phương thức sản xuất vật chất** giữ vai trò quyết định nhất đến sự vận động của đời sống xã hội.',
  },

  // ================= KINH TẾ CHÍNH TRỊ MÁC - LÊNIN =================
  {
    id: 'ktct-1',
    courseId: 'kinh-te-chinh-tri',
    topic: 'Hàng hóa & Hai thuộc tính',
    difficulty: 'Cơ bản',
    question:
      'Hai thuộc tính cơ bản của hàng hóa theo C. Mác là gì?',
    options: [
      'Giá cả và lợi nhuận',
      '**Giá trị sử dụng** và **Giá trị**',
      'Cung và cầu',
      'Tư bản bất biến và tư bản khả biến',
    ],
    correctIndex: 1,
    explanation:
      'Mọi hàng hóa đều thống nhất hai thuộc tính: **Giá trị sử dụng** (do lao động cụ thể tạo ra) và **Giá trị** (do lao động trừu tượng kết tinh, được đo bằng thời gian lao động xã hội cần thiết).',
  },
  {
    id: 'ktct-2',
    courseId: 'kinh-te-chinh-tri',
    topic: 'Hàng hóa sức lao động & Giá trị thặng dư',
    difficulty: 'Trung bình',
    question:
      'Trong công thức cấu tạo giá trị hàng hóa $W = c + v + m$, bộ phận nào trực tiếp tạo ra **giá trị thặng dư ($m$)**?',
    options: [
      'Tư bản bất biến ($c$ — máy móc, nguyên liệu)',
      '**Tư bản khả biến ($v$ — sức lao động của công nhân)**',
      'Chi phí lưu thông hàng hóa',
      'Tư bản cố định khấu hao',
    ],
    correctIndex: 1,
    explanation:
      'Tư bản bất biến $c$ chỉ bảo tồn và chuyển dần giá trị vào sản phẩm mới; chỉ **tư bản khả biến $v$** (sức lao động) mới tạo ra giá trị mới lớn hơn giá trị bản thân nó ($v + m$).',
  },
  {
    id: 'ktct-3',
    courseId: 'kinh-te-chinh-tri',
    topic: 'Tỷ suất giá trị thặng dư',
    difficulty: 'Trung bình',
    question:
      'Công thức tính **tỷ suất giá trị thặng dư ($m\'$)** phản ánh trình độ bóc lột của nhà tư bản là:',
    options: [
      '$m\' = \\frac{m}{c + v} \\times 100\\%$',
      '$m\' = \\frac{m}{v} \\times 100\\%$',
      '$m\' = \\frac{m}{c} \\times 100\\%$',
      '$m\' = \\frac{c}{v} \\times 100\\%$',
    ],
    correctIndex: 1,
    explanation:
      '**$m\' = \\frac{m}{v} \\times 100\\%$** là tỷ suất giá trị thặng dư (đo trình độ bóc lột); còn $p\' = \\frac{m}{c + v} \\times 100\\%$ là **tỷ suất lợi nhuận** (đo hiệu quả đầu tư toàn bộ tư bản).',
  },
  {
    id: 'ktct-4',
    courseId: 'kinh-te-chinh-tri',
    topic: 'Phương pháp sản xuất giá trị thặng dư',
    difficulty: 'Trung bình',
    question:
      'Sản xuất **giá trị thặng dư tương đối** thu được bằng cách nào?',
    options: [
      'Kéo dài ngày lao động vượt quá thời gian lao động tất yếu',
      'Tăng cường độ lao động của công nhân',
      '**Rút ngắn thời gian lao động tất yếu** nhờ tăng năng suất lao động xã hội (giữ nguyên độ dài ngày lao động)',
      'Giảm trực tiếp tiền lương danh nghĩa xuống dưới giá trị sức lao động',
    ],
    correctIndex: 2,
    explanation:
      'Kéo dài ngày lao động hoặc tăng cường độ lao động là giá trị thặng dư **tuyệt đối**; còn tăng năng suất lao động xã hội làm giảm giá trị tư liệu sinh hoạt → rút ngắn thời gian lao động tất yếu là giá trị thặng dư **tương đối**.',
  },

  // ================= CHỦ NGHĨA XÃ HỘI KHOA HỌC =================
  {
    id: 'cnxhkh-1',
    courseId: 'chu-nghia-xa-hoi-khoa-hoc',
    topic: 'Sứ mệnh lịch sử của giai cấp công nhân',
    difficulty: 'Cơ bản',
    question:
      'Nhân tố **chủ quan quan trọng nhất** để giai cấp công nhân thực hiện thắng lợi sứ mệnh lịch sử của mình là:',
    options: [
      'Số lượng công nhân chiếm đa số dân số',
      '**Đảng Cộng sản** — đội tiên phong chính trị lãnh đạo phong trào công nhân',
      'Thu nhập bình quân đầu người cao',
      'Sự hỗ trợ tài chính từ nước ngoài',
    ],
    correctIndex: 1,
    explanation:
      'Đảng Cộng sản là nhân tố chủ quan quan trọng nhất, đại biểu trung thành cho lợi ích của giai cấp công nhân và nhân dân lao động, trực tiếp đề ra đường lối và tổ chức lãnh đạo cách mạng.',
  },
  {
    id: 'cnxhkh-2',
    courseId: 'chu-nghia-xa-hoi-khoa-hoc',
    topic: 'Thời kỳ quá độ lên CNXH ở Việt Nam',
    difficulty: 'Trung bình',
    question:
      'Đặc điểm nổi bật của con đường quá độ lên CNXH ở Việt Nam là "bỏ qua chế độ tư bản chủ nghĩa", nghĩa là:',
    options: [
      'Phủ định sạch trơn mọi thành tựu của chủ nghĩa tư bản',
      'Bỏ qua việc xác lập vị trí thống trị của quan hệ sản xuất và kiến trúc thượng tầng TBCN, nhưng **tiếp thu, kế thừa những thành tựu nhân loại đã đạt được dưới chế độ TBCN** (đặc biệt về KH-CN và quản lý)',
      'Không phát triển kinh tế thị trường',
      'Xóa bỏ ngay lập tức mọi thành phần kinh tế tư nhân',
    ],
    correctIndex: 1,
    explanation:
      'Đại hội IX của Đảng khẳng định "bỏ qua chế độ TBCN" là bỏ qua sự thống trị của QHSX và KTTT TBCN, đồng thời kế thừa thành tựu khoa học – công nghệ, quản lý để phát triển nhanh lực lượng sản xuất.',
  },
  {
    id: 'cnxhkh-3',
    courseId: 'chu-nghia-xa-hoi-khoa-hoc',
    topic: 'Cương lĩnh dân tộc của chủ nghĩa Mác – Lênin',
    difficulty: 'Cơ bản',
    question:
      'Ba nguyên tắc cơ bản trong **Cương lĩnh dân tộc** của V.I. Lênin là:',
    options: [
      'Độc lập – Tự do – Hạnh phúc',
      '**Các dân tộc hoàn toàn bình đẳng; các dân tộc được quyền tự quyết; liên hiệp công nhân tất cả các dân tộc**',
      'Đoàn kết – Bình đẳng – Tôn trọng tôn giáo',
      'Tự do tín ngưỡng – Bình đẳng giới – Toàn cầu hóa',
    ],
    correctIndex: 1,
    explanation:
      'Ba nội dung cốt lõi của Cương lĩnh dân tộc Lênin: (1) Bình đẳng dân tộc, (2) Quyền dân tộc tự quyết, (3) Liên hiệp công nhân tất cả các dân tộc (nguyên tắc chủ yếu, liên kết chặt chẽ giải phóng dân tộc với giải phóng giai cấp).',
  },
  {
    id: 'cnxhkh-4',
    courseId: 'chu-nghia-xa-hoi-khoa-hoc',
    topic: 'Liên minh giai cấp trong thời kỳ quá độ',
    difficulty: 'Trung bình',
    question:
      'Trong liên minh giai cấp, tầng lớp (công nhân – nông dân – trí thức) ở Việt Nam hiện nay, nội dung nào giữ vai trò **cơ bản, quyết định nhất**?',
    options: [
      'Liên minh về văn hóa – xã hội',
      'Liên minh về chính trị',
      '**Liên minh về kinh tế**',
      'Liên minh về đối ngoại',
    ],
    correctIndex: 2,
    explanation:
      'Liên minh về **kinh tế** là nội dung cơ bản, quyết định nhất — tạo cơ sở vật chất – kỹ thuật vững chắc để gắn kết lợi ích của công nhân, nông dân và đội ngũ trí thức.',
  },

  // ================= LỊCH SỬ ĐẢNG CỘNG SẢN VIỆT NAM =================
  {
    id: 'lsd-1',
    courseId: 'lich-su-dang',
    topic: 'Nguyễn Ái Quốc & Sự ra đời của Đảng',
    difficulty: 'Cơ bản',
    question:
      'Sự kiện nào đánh dấu bước ngoặt quyết định đưa Nguyễn Ái Quốc từ người yêu nước trở thành người cộng sản, tìm ra con đường cứu nước đúng đắn cho dân tộc Việt Nam?',
    options: [
      'Gửi Bản yêu sách của nhân dân An Nam tới Hội nghị Vécxây (6/1919)',
      'Đọc **Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa** của V.I. Lênin (7/1920)',
      'Thành lập Hội Việt Nam Cách mạng Thanh niên (6/1925)',
      'Xuất bản tác phẩm Đường Kách mệnh (1927)',
    ],
    correctIndex: 1,
    explanation:
      'Tháng 7/1920, khi đọc Luận cương của Lênin trên báo *L\'Humanité*, Nguyễn Ái Quốc đã khẳng định con đường cứu nước duy nhất đúng là **cách mạng vô sản**.',
  },
  {
    id: 'lsd-2',
    courseId: 'lich-su-dang',
    topic: 'Cương lĩnh chính trị đầu tiên (2/1930)',
    difficulty: 'Trung bình',
    question:
      'Trong **Cương lĩnh chính trị đầu tiên** (2/1930) do Nguyễn Ái Quốc soạn thảo, nhiệm vụ nào được đặt lên **hàng đầu**?',
    options: [
      'Đánh đổ địa chủ phong kiến chia ruộng đất trước',
      '**Đánh đổ đế quốc chủ nghĩa Pháp và bọn phong kiến, làm cho nước Nam được hoàn toàn độc lập** (chống đế quốc giải phóng dân tộc lên hàng đầu)',
      'Xây dựng ngay nền công nghiệp nặng',
      'Đấu tranh nghị trường đòi quyền dân sinh',
    ],
    correctIndex: 1,
    explanation:
      'Cương lĩnh tháng 2/1930 xác định đúng mâu thuẫn chủ yếu của xã hội thuộc địa nửa phong kiến nên đặt **nhiệm vụ chống đế quốc, giải phóng dân tộc lên hàng đầu**.',
  },
  {
    id: 'lsd-3',
    courseId: 'lich-su-dang',
    topic: 'Bảo vệ chính quyền cách mạng (1945–1946)',
    difficulty: 'Trung bình',
    question:
      'Bản Chỉ thị mang tính cương lĩnh hành động đầu tiên của BCH Trung ương Đảng sau Cách mạng Tháng Tám 1945 (ngày 25/11/1945) có tên là gì?',
    options: [
      'Chỉ thị "Nhật – Pháp bắn nhau và hành động của chúng ta"',
      '**Chỉ thị "Kháng chiến kiến quốc"**',
      'Lời kêu gọi Toàn quốc kháng chiến',
      'Đề cương về Văn hóa Việt Nam',
    ],
    correctIndex: 1,
    explanation:
      'Chỉ thị **Kháng chiến kiến quốc** (25/11/1945) xác định kẻ thù chính là thực dân Pháp xâm lược và đề ra 4 nhiệm vụ cấp bách: củng cố chính quyền, chống thực dân Pháp, bài trừ nội phản, cải thiện đời sống nhân dân.',
  },
  {
    id: 'lsd-4',
    courseId: 'lich-su-dang',
    topic: 'Đường lối Đổi mới — Đại hội VI (12/1986)',
    difficulty: 'Cơ bản',
    question:
      'Đại hội nào của Đảng Cộng sản Việt Nam khởi xướng **đường lối Đổi mới toàn diện đất nước**, chuyển từ cơ chế tập trung quan liêu bao cấp sang nền kinh tế hàng hóa nhiều thành phần?',
    options: ['Đại hội IV (1976)', 'Đại hội V (1982)', '**Đại hội VI (12/1986)**', 'Đại hội VII (1991)'],
    correctIndex: 2,
    explanation:
      'Đại hội VI (12/1986) với tinh thần *"nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật"* đã mở ra thời kỳ Đổi mới toàn diện ở Việt Nam.',
  },

  // ================= TƯ TƯỞNG HỒ CHÍ MINH =================
  {
    id: 'tthcm-1',
    courseId: 'tu-tuong-ho-chi-minh',
    topic: 'Cơ sở lý luận hình thành TTHCM',
    difficulty: 'Cơ bản',
    question:
      'Trong các cơ sở lý luận hình thành Tư tưởng Hồ Chí Minh, yếu tố nào giữ vai trò **quyết định bản chất cách mạng và khoa học**?',
    options: [
      'Giá trị truyền thống tốt đẹp của dân tộc Việt Nam',
      'Tinh hoa văn hóa nhân loại (Nho giáo, Phật giáo, văn hóa phương Tây)',
      '**Chủ nghĩa Mác – Lênin**',
      'Kinh nghiệm thực tiễn hoạt động quốc tế',
    ],
    correctIndex: 2,
    explanation:
      '**Chủ nghĩa Mác – Lênin** là cơ sở thế giới quan và phương pháp luận quyết định bản chất khoa học, cách mạng của Tư tưởng Hồ Chí Minh.',
  },
  {
    id: 'tthcm-2',
    courseId: 'tu-tuong-ho-chi-minh',
    topic: 'Độc lập dân tộc gắn liền với CNXH',
    difficulty: 'Cơ bản',
    question:
      'Luận điểm sáng tạo nổi bật của Hồ Chí Minh về mối quan hệ giữa cách mạng giải phóng dân tộc ở thuộc địa với cách mạng vô sản ở chính quốc là:',
    options: [
      'Cách mạng thuộc địa hoàn toàn phụ thuộc vào thắng lợi của cách mạng chính quốc',
      'Cách mạng giải phóng dân tộc cần **chủ động, sáng tạo** và **có khả năng giành thắng lợi trước** cách mạng vô sản ở chính quốc',
      'Chỉ tiến hành cách mạng khi chính quốc giúp đỡ vũ khí',
      'Hai cuộc cách mạng không có bất kỳ mối liên hệ nào',
    ],
    correctIndex: 1,
    explanation:
      'Hồ Chí Minh ví chủ nghĩa đế quốc như *"con đỉa có hai vòi"* và khẳng định cách mạng thuộc địa có tính chủ động, có thể nổ ra và giành thắng lợi trước cách mạng ở chính quốc (thực tiễn Cách mạng Tháng Tám 1945 đã chứng minh).',
  },
  {
    id: 'tthcm-3',
    courseId: 'tu-tuong-ho-chi-minh',
    topic: 'Tư tưởng về Nhà nước của dân, do dân, vì dân',
    difficulty: 'Trung bình',
    question:
      'Theo Hồ Chí Minh, **bản chất giai cấp công nhân** của Nhà nước ta thống nhất chặt chẽ với tính chất nào sau đây?',
    options: [
      'Tính quý tộc và tính hành chính',
      '**Tính nhân dân và tính dân tộc**',
      'Tính tam quyền phân lập tuyệt đối',
      'Tính đa nguyên chính trị',
    ],
    correctIndex: 1,
    explanation:
      'Nhà nước mang bản chất giai cấp công nhân (do Đảng lãnh đạo, định hướng XHCN) đồng thời thống nhất hài hòa với **tính nhân dân rộng rãi và tính dân tộc sâu sắc**.',
  },
  {
    id: 'tthcm-4',
    courseId: 'tu-tuong-ho-chi-minh',
    topic: 'Tư tưởng về Đạo đức cách mạng',
    difficulty: 'Cơ bản',
    question:
      'Trong tư tưởng đạo đức Hồ Chí Minh, chuẩn mực nào được Người coi là phẩm chất đạo đức bao trùm, nền tảng của người cách mạng đối với bản thân?',
    options: [
      '**Cần, Kiệm, Liêm, Chính, Chí công vô tư**',
      'Tam cương, ngũ thường',
      'Nhân, Lễ, Nghĩa, Trí, Tín',
      'Tự do, Bình đẳng, Bác ái',
    ],
    correctIndex: 0,
    explanation:
      'Hồ Chí Minh kế thừa và đổi mới nội hàm các khái niệm truyền thống thành chuẩn mực đạo đức cách mạng cốt lõi: **Cần, Kiệm, Liêm, Chính, Chí công vô tư**.',
  },
];
