import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Binary,
  BookOpen,
  Box,
  Brain,
  Calculator,
  Compass,
  Database,
  Flame,
  FlaskConical,
  GitBranch,
  Grid3x3,
  History,
  Infinity as InfinityIcon,
  KeyRound,
  Layers,
  Network,
  Orbit,
  Radar,
  Route,
  Scale,
  Sigma,
  SlidersHorizontal,
  Sparkles,
  Table2,
  Thermometer,
  TreePine,
  TrendingUp,
  Waves,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react';
import type { CourseInfo } from '../../types';
import { ProbabilityLab } from './ProbabilityLab';
import { RegressionLab } from './RegressionLab';
import { HypothesisTestLab } from './HypothesisTestLab';
import { ElectricFieldLab } from './ElectricFieldLab';
import { DCCircuitRCLab } from './DCCircuitRCLab';
import { MagnetismFaradayLab } from './MagnetismFaradayLab';
import { RLCCircuitLab } from './RLCCircuitLab';
import { GeometricOpticsLab } from './GeometricOpticsLab';
import { EMWaveQuantumLab } from './EMWaveQuantumLab';
import { OscillationLab } from './OscillationLab';
import { NewtonFBDLab } from './NewtonFBDLab';
import { CollisionRotationLab } from './CollisionRotationLab';
import { OpticsQuantumLab } from './OpticsQuantumLab';
import { ThermoMechanicsLab } from './ThermoMechanicsLab';
import { Calculus3DLab } from './Calculus3DLab';
import { ODEVectorFieldLab } from './ODEVectorFieldLab';
import { LinearAlgebraLab } from './LinearAlgebraLab';
import { GaussJordanLab } from './GaussJordanLab';
import { Calculus1Lab } from './Calculus1Lab';
import { PolarParametricLab } from './PolarParametricLab';
import { DSASortingLab } from './DSASortingLab';
import { AVLTreeLab } from './AVLTreeLab';
import { DynamicProgLab } from './DynamicProgLab';
import { GraphAlgorithmsLab } from './GraphAlgorithmsLab';
import { AIPathfindingLab } from './AIPathfindingLab';
import { AIMinimaxGDLab } from './AIMinimaxGDLab';
import { AICSPLab } from './AICSPLab';
import { AIBayesLab } from './AIBayesLab';
import { AIMDPRLLab } from './AIMDPRLLab';
import { AISupervisedMLLab } from './AISupervisedMLLab';
import { FuzzyLogicLab } from './FuzzyLogicLab';
import { NetworkTCPLab } from './NetworkTCPLab';
import { NetworkSubnetRoutingLab } from './NetworkSubnetRoutingLab';
import { NetworkCryptoLab } from './NetworkCryptoLab';
import { DatabaseFDLab } from './DatabaseFDLab';
import { DatabaseBPlusTxLab } from './DatabaseBPlusTxLab';
import { DiscreteGraphLab } from './DiscreteGraphLab';
import { KarnaughMapLab } from './KarnaughMapLab';
import { AutomataDFALab } from './AutomataDFALab';
import { OlympicCobwebLab } from './OlympicCobwebLab';
import { MechanicsOrbitLab } from './MechanicsOrbitLab';
import { RecursionStackLab } from './RecursionStackLab';
import { HistoryTimelineLab } from './HistoryTimelineLab';

export type LabId =
  | 'probability-clt'
  | 'linear-regression'
  | 'hypothesis-bayes'
  | 'linear-algebra'
  | 'gauss-jordan'
  | 'calculus-1'
  | 'polar-parametric'
  | 'calculus-3d'
  | 'ode-vector-field'
  | 'discrete-graph'
  | 'karnaugh-map'
  | 'automata-dfa'
  | 'olympic-cobweb'
  | 'electric-field'
  | 'dc-circuit-rc'
  | 'magnetism-faraday'
  | 'rlc-circuit'
  | 'geometric-optics'
  | 'emwave-quantum'
  | 'optics-quantum'
  | 'oscillation'
  | 'newton-fbd'
  | 'collision-rotation'
  | 'thermo-cycle'
  | 'mechanics-orbit'
  | 'recursion-stack'
  | 'dsa-sorting'
  | 'avl-hash'
  | 'dynamic-prog'
  | 'graph-algorithms'
  | 'ai-pathfinding'
  | 'ai-minimax-gd'
  | 'ai-csp'
  | 'ai-bayes'
  | 'ai-mdp-rl'
  | 'ai-supervised-ml'
  | 'fuzzy-logic'
  | 'network-tcp'
  | 'network-subnet-sw'
  | 'network-crypto'
  | 'database-fd'
  | 'database-bplus-tx'
  | 'history-timeline';

export interface LabMeta {
  id: LabId;
  title: string;
  shortTitle: string;
  courseId: string;
  courseCode: string;
  courseLabel: string;
  group: 'math' | 'physics' | 'cs' | 'humanities';
  summary: string;
  icon: typeof Activity;
}

export const LABS_CATALOG: LabMeta[] = [
  // Math & OLP (11)
  {
    id: 'probability-clt',
    title: 'Phân phối xác suất & Định lý Giới hạn Trung tâm (CLT)',
    shortTitle: 'Phân phối & CLT',
    courseId: 'xac-suat-thong-ke',
    courseCode: 'MAT1052',
    courseLabel: 'Xác suất thống kê',
    group: 'math',
    summary: 'Trực quan hóa phân phối Chuẩn, Nhị thức, Poisson, Student t và mô phỏng lấy mẫu lặp Monte Carlo.',
    icon: BarChart3,
  },
  {
    id: 'linear-regression',
    title: 'Hồi quy tuyến tính OLS & Tương quan',
    shortTitle: 'Hồi quy OLS',
    courseId: 'xac-suat-thong-ke',
    courseCode: 'MAT1052',
    courseLabel: 'Xác suất thống kê',
    group: 'math',
    summary: 'Thêm/kéo điểm dữ liệu trực tiếp để xem đường hồi quy, phần dư, bình phương sai số và độ nhạy với outlier.',
    icon: TrendingUp,
  },
  {
    id: 'hypothesis-bayes',
    title: 'Kiểm định giả thuyết (α, β, Power), Khoảng tin cậy & Bayes',
    shortTitle: 'Kiểm định & Bayes',
    courseId: 'xac-suat-thong-ke',
    courseCode: 'MAT1052',
    courseLabel: 'Xác suất thống kê',
    group: 'math',
    summary: 'Tô vùng bác bỏ α, sai lầm loại II β, mô phỏng 40 khoảng tin cậy lặp và lưới 1.000 người cho Định lý Bayes.',
    icon: Scale,
  },
  {
    id: 'linear-algebra',
    title: 'Biến đổi tuyến tính 2D, Định thức & Vector riêng',
    shortTitle: 'Biến đổi tuyến tính',
    courseId: 'dai-so-tuyen-tinh',
    courseCode: 'MAT1093',
    courseLabel: 'Đại số tuyến tính',
    group: 'math',
    summary: 'Kéo trực tiếp vector cơ sở î′, ĵ′ trên lưới để xem không gian biến dạng, diện tích det(A) và đường phương trị riêng.',
    icon: Grid3x3,
  },
  {
    id: 'gauss-jordan',
    title: 'Khử Gauss – Jordan từng bước (RREF & Hạng ma trận)',
    shortTitle: 'Khử Gauss–Jordan',
    courseId: 'dai-so-tuyen-tinh',
    courseCode: 'MAT1093',
    courseLabel: 'Đại số tuyến tính',
    group: 'math',
    summary: 'Chạy từng phép biến đổi sơ cấp hàng để đưa [A|b] về dạng bậc thang rút gọn, tính rank(A) và biện luận nghiệm.',
    icon: Calculator,
  },
  {
    id: 'calculus-1',
    title: 'Khai triển Taylor / Maclaurin & Tổng Riemann',
    shortTitle: 'Taylor & Riemann',
    courseId: 'giai-tich-1',
    courseCode: 'MAT1041',
    courseLabel: 'Giải tích 1',
    group: 'math',
    summary: 'Kéo bậc đa thức Taylor ôm sát hàm gốc và so sánh tổng Riemann Trái/Phải/Giữa/Hình thang với tích phân chính xác.',
    icon: Sigma,
  },
  {
    id: 'polar-parametric',
    title: 'Đồ thị Tọa độ cực r(θ) & Đường cong tham số',
    shortTitle: 'Tọa độ cực & Tham số',
    courseId: 'giai-tich-1',
    courseCode: 'MAT1041',
    courseLabel: 'Giải tích 1',
    group: 'math',
    summary: 'Quét trực quan hoa hồng cực, Cardioid, xoắn ốc Archimedes tính diện tích S và vẽ Lissajous, Cycloid kèm vector tiếp tuyến.',
    icon: Radar,
  },
  {
    id: 'calculus-3d',
    title: 'Mặt 3D z = f(x, y), Đường đồng mức & Gradient',
    shortTitle: 'Mặt 3D & Gradient',
    courseId: 'giai-tich-2',
    courseCode: 'MAT1042',
    courseLabel: 'Giải tích 2',
    group: 'math',
    summary: 'Xoay mặt bậc hai 3D bằng chuột, kéo điểm (x₀, y₀) trên bản đồ đồng mức để xem vector gradient ∇f và mặt tiếp diện.',
    icon: Box,
  },
  {
    id: 'ode-vector-field',
    title: 'Trường hướng PTVP cấp 1 (Euler vs RK4) & Trường vector 2D',
    shortTitle: 'PTVP & Vector Field',
    courseId: 'giai-tich-2',
    courseCode: 'MAT1042',
    courseLabel: 'Giải tích 2',
    group: 'math',
    summary: 'Click thả điều kiện đầu (x₀, y₀) trên trường hướng để so sánh nghiệm Euler vs RK4 và quan sát div/curl trường vector 2D.',
    icon: Wind,
  },
  {
    id: 'discrete-graph',
    title: 'Đồ thị & Cây khung nhỏ nhất (Kruskal / Prim)',
    shortTitle: 'Đồ thị & MST',
    courseId: 'toan-roi-rac',
    courseCode: 'MAT1057',
    courseLabel: 'Toán rời rạc',
    group: 'math',
    summary: 'Kéo thả đỉnh trên đồ thị có trọng số và chạy từng bước Kruskal (DSU) hoặc Prim để quan sát quá trình dựng cây khung nhỏ nhất.',
    icon: GitBranch,
  },
  {
    id: 'karnaugh-map',
    title: 'Bìa Karnaugh (K-Map) & Rút gọn hàm Boole',
    shortTitle: 'Bìa Karnaugh K-Map',
    courseId: 'toan-roi-rac',
    courseCode: 'MAT1057',
    courseLabel: 'Toán rời rạc',
    group: 'math',
    summary: 'Click ô 0/1/X trên bìa K-Map 3–4 biến chuẩn mã Gray để tự động khoanh nhóm tối ưu và xuất công thức rút gọn SOP.',
    icon: Binary,
  },
  {
    id: 'automata-dfa',
    title: 'Trình chạy Automat hữu hạn (DFA)',
    shortTitle: 'Automat hữu hạn DFA',
    courseId: 'toan-roi-rac',
    courseCode: 'MAT1057',
    courseLabel: 'Toán rời rạc',
    group: 'math',
    summary: 'Nhập chuỗi nhị phân 0/1 và chạy từng ký tự trên đồ thị trạng thái DFA để kiểm tra chấp nhận (ACCEPT / REJECT).',
    icon: Workflow,
  },
  {
    id: 'olympic-cobweb',
    title: 'Đồ thị mạng nhện (Cobweb) cho dãy truy hồi',
    shortTitle: 'Cobweb Dãy số OLP',
    courseId: 'toan-olympic',
    courseCode: 'OLP',
    courseLabel: 'Toán Olympic',
    group: 'math',
    summary: 'Trực quan hóa điểm bất động, hội tụ và hỗn loạn của dãy truy hồi x_{n+1} = f(x_n) (Logistic, Heron, Cosine, Phân thức).',
    icon: InfinityIcon,
  },

  // Physics 1 & 2 (12)
  {
    id: 'electric-field',
    title: 'Trường tĩnh điện, Đường sức & Đường đẳng thế',
    shortTitle: 'Trường tĩnh điện',
    courseId: 'vat-ly-dai-cuong-2',
    courseCode: 'PHY1096',
    courseLabel: 'Vật lý đại cương 2',
    group: 'physics',
    summary: 'Đặt/kéo điện tích +q/−q tự do, vẽ lưới vector E, đường sức điện, đường đẳng thế và thả hạt thử.',
    icon: Zap,
  },
  {
    id: 'dc-circuit-rc',
    title: 'Mạch điện DC (Kirchhoff / Cầu Wheatstone) & Nạp–Xả tụ RC',
    shortTitle: 'Mạch DC & Tụ RC',
    courseId: 'vat-ly-dai-cuong-2',
    courseCode: 'PHY1096',
    courseLabel: 'Vật lý đại cương 2',
    group: 'physics',
    summary: 'Bật/tắt công tắc, giải hệ Kirchhoff 2 vòng & mạch cầu Wheatstone kèm hạt dòng điện động, và mô phỏng nạp–xả tụ theo τ = RC.',
    icon: SlidersHorizontal,
  },
  {
    id: 'magnetism-faraday',
    title: 'Lực Lorentz (Bộ lọc vận tốc) & Cảm ứng Faraday–Lenz',
    shortTitle: 'Từ trường & Faraday',
    courseId: 'vat-ly-dai-cuong-2',
    courseCode: 'PHY1096',
    courseLabel: 'Vật lý đại cương 2',
    group: 'physics',
    summary: 'Bắn hạt mang điện vào từ trường B / điện trường vuông góc E và kéo nam châm qua cuộn dây quan sát từ thông Φ(t) và ε = −N dΦ/dt.',
    icon: Orbit,
  },
  {
    id: 'rlc-circuit',
    title: 'Mạch RLC xoay chiều & Cộng hưởng',
    shortTitle: 'Mạch RLC xoay chiều',
    courseId: 'vat-ly-dai-cuong-2',
    courseCode: 'PHY1096',
    courseLabel: 'Vật lý đại cương 2',
    group: 'physics',
    summary: 'Chỉnh R, L, C, f để theo dõi dạng sóng u(t)/i(t), giản đồ vector Fresnel và đường cong cộng hưởng I₀(f).',
    icon: Waves,
  },
  {
    id: 'geometric-optics',
    title: 'Quang hình học: Thấu kính, Gương cầu & Khúc xạ Snell (TIR)',
    shortTitle: 'Thấu kính & Snell',
    courseId: 'vat-ly-dai-cuong-2',
    courseCode: 'PHY1096',
    courseLabel: 'Vật lý đại cương 2',
    group: 'physics',
    summary: 'Dựng ảnh qua thấu kính hội tụ/phân kỳ & gương cầu bằng 3 tia đặc biệt và kiểm chứng góc tới hạn phản xạ toàn phần.',
    icon: Compass,
  },
  {
    id: 'emwave-quantum',
    title: 'Sóng điện từ (Phân cực Malus) & Hạt trong Giếng thế 1D',
    shortTitle: 'Sóng EM & Giếng thế 1D',
    courseId: 'vat-ly-dai-cuong-2',
    courseCode: 'PHY1096',
    courseLabel: 'Vật lý đại cương 2',
    group: 'physics',
    summary: 'Trực quan hóa sóng ngang E ⊥ B, nghịch lý 3 kính phân cực Malus và hàm sóng ψ_n(x), mật độ xác suất |ψ_n(x)|² trong giếng thế vô hạn.',
    icon: Radar,
  },
  {
    id: 'optics-quantum',
    title: 'Giao thoa khe Young, Cách tử nhiễu xạ & Hiệu ứng Quang điện',
    shortTitle: 'Quang học & Quang điện',
    courseId: 'vat-ly-dai-cuong-2',
    courseCode: 'PHY1096',
    courseLabel: 'Vật lý đại cương 2',
    group: 'physics',
    summary: 'Chỉnh bước sóng λ màu thật, số khe N để xem vân giao thoa–nhiễu xạ và mô phỏng tế bào quang điện ngoài Einstein.',
    icon: Sparkles,
  },
  {
    id: 'oscillation',
    title: 'Dao động: Con lắc lò xo (Tắt dần/Cưỡng bức) & Con lắc đơn phi tuyến',
    shortTitle: 'Con lắc & Pha',
    courseId: 'vat-ly-dai-cuong-1',
    courseCode: 'PHY1095',
    courseLabel: 'Vật lý đại cương 1',
    group: 'physics',
    summary: 'Mô phỏng con lắc lò xo theo RK4 kèm quỹ đạo pha (x, v), và so sánh trực tiếp con lắc đơn góc lớn sin(θ) với xấp xỉ góc nhỏ.',
    icon: Activity,
  },
  {
    id: 'newton-fbd',
    title: 'Định luật Newton: Biểu đồ lực FBD (Ma sát) & Hệ ròng rọc Atwood',
    shortTitle: 'FBD Ma sát & Ròng rọc',
    courseId: 'vat-ly-dai-cuong-1',
    courseCode: 'PHY1095',
    courseLabel: 'Vật lý đại cương 1',
    group: 'physics',
    summary: 'Vẽ trực tiếp vector P, N, F_ms, F_kéo trên mặt phẳng nghiêng (ngưỡng ma sát nghỉ/trượt) và mô phỏng ròng rọc Atwood có/không khối lượng.',
    icon: Wind,
  },
  {
    id: 'collision-rotation',
    title: 'Va chạm 1D (Động lượng) & Đua 4 Vật rắn Lăn không trượt',
    shortTitle: 'Va chạm & Vật rắn quay',
    courseId: 'vat-ly-dai-cuong-1',
    courseCode: 'PHY1095',
    courseLabel: 'Vật lý đại cương 1',
    group: 'physics',
    summary: 'Chỉnh hệ số phục hồi e quan sát bảo toàn động lượng & nhiệt hao phí ΔK, và đua 4 vật rắn khác momen quán tính I trên dốc nghiêng.',
    icon: Scale,
  },
  {
    id: 'thermo-cycle',
    title: 'Chu trình Nhiệt động lực học (Carnot / Otto / P–V)',
    shortTitle: 'Chu trình Nhiệt P–V',
    courseId: 'vat-ly-dai-cuong-1',
    courseCode: 'PHY1095',
    courseLabel: 'Vật lý đại cương 1',
    group: 'physics',
    summary: 'Trực quan hóa đồ thị P–V, diện tích công sinh ra ∮ P dV, nhiệt nhận Q₁, nhiệt nhả Q₂ và hiệu suất động cơ nhiệt.',
    icon: Flame,
  },
  {
    id: 'mechanics-orbit',
    title: 'Cơ học: Ném xiên có lực cản & Quỹ đạo hấp dẫn Kepler',
    shortTitle: 'Ném xiên & Kepler',
    courseId: 'vat-ly-dai-cuong-1',
    courseCode: 'PHY1095',
    courseLabel: 'Vật lý đại cương 1',
    group: 'physics',
    summary: 'So sánh quỹ đạo ném xiên chân không vs lực cản không khí và chỉnh vận tốc vũ trụ v₁, v₂ xem quỹ đạo tròn/elip/parabol/hyperbol.',
    icon: Orbit,
  },

  // Computer Science (9)
  {
    id: 'recursion-stack',
    title: 'Cây đệ quy, Call Stack & Memoization',
    shortTitle: 'Đệ quy & Call Stack',
    courseId: 'lap-trinh-nang-cao',
    courseCode: 'INT2204',
    courseLabel: 'Lập trình / Java / Python',
    group: 'cs',
    summary: 'Theo dõi từng bước PUSH/POP khung ngăn xếp cho Fibonacci (có/không Memoization), Giai thừa và Tháp Hà Nội.',
    icon: Layers,
  },
  {
    id: 'dsa-sorting',
    title: 'Trực quan hóa thuật toán Sắp xếp (Quick / Merge / Heap)',
    shortTitle: 'Sắp xếp DSA',
    courseId: 'ctdl-giai-thuat',
    courseCode: 'INT2210',
    courseLabel: 'CTDL & Giải thuật',
    group: 'cs',
    summary: 'Chạy từng bước QuickSort, MergeSort, HeapSort, InsertionSort, BubbleSort và so sánh số phép so sánh/hoán đổi.',
    icon: SlidersHorizontal,
  },
  {
    id: 'avl-hash',
    title: 'Cây AVL tự cân bằng (LL/RR/LR/RL) & Bảng băm (Hash Table)',
    shortTitle: 'Cây AVL & Hash Table',
    courseId: 'ctdl-giai-thuat',
    courseCode: 'INT2210',
    courseLabel: 'CTDL & Giải thuật',
    group: 'cs',
    summary: 'Chèn khóa quan sát hệ số cân bằng BF và 4 phép xoay AVL, hoặc so sánh Separate Chaining vs Linear Probing.',
    icon: TreePine,
  },
  {
    id: 'dynamic-prog',
    title: 'Bảng Quy hoạch động 2D (0/1 Knapsack & LCS)',
    shortTitle: 'Quy hoạch động DP',
    courseId: 'ctdl-giai-thuat',
    courseCode: 'INT2210',
    courseLabel: 'CTDL & Giải thuật',
    group: 'cs',
    summary: 'Trực quan hóa bảng dp[i][j] từng ô và đường truy vết ngược cho bài toán Cái túi 0/1 Knapsack và Chuỗi con chung dài nhất LCS.',
    icon: Grid3x3,
  },
  {
    id: 'graph-algorithms',
    title: 'Đồ thị thật (13 thuật toán): BFS, DFS, UCS, IDS, Bi-BFS, Greedy, A*, Beam, Dijkstra, Bellman–Ford, Floyd–Warshall, Topo & Tarjan SCC',
    shortTitle: 'Đồ thị thật (13 thuật toán)',
    courseId: 'ctdl-giai-thuat',
    courseCode: 'INT2210',
    courseLabel: 'CTDL & AI',
    group: 'cs',
    summary: 'Kéo thả đỉnh (đổi h(n) trực tiếp), tự vẽ cạnh có/vô hướng (kể cả cạnh âm) và chạy từng bước toàn bộ 13 thuật toán đồ thị & tìm đường trong vault.',
    icon: Network,
  },
  {
    id: 'ai-pathfinding',
    title: 'Tìm đường trên lưới: A*, BFS, DFS & Dijkstra',
    shortTitle: 'Tìm đường A* / BFS',
    courseId: 'tri-tue-nhan-tao',
    courseCode: 'INT3401',
    courseLabel: 'Trí tuệ nhân tạo',
    group: 'cs',
    summary: 'Vẽ tường chắn trên lưới và quan sát số nút mở rộng cùng đường đi ngắn nhất giữa A*, BFS, Dijkstra và DFS.',
    icon: Compass,
  },
  {
    id: 'ai-minimax-gd',
    title: 'Cắt tỉa Alpha–Beta (Minimax) & Gradient Descent 2D',
    shortTitle: 'Alpha–Beta & ML GD',
    courseId: 'tri-tue-nhan-tao',
    courseCode: 'INT3401',
    courseLabel: 'Trí tuệ nhân tạo',
    group: 'cs',
    summary: 'Sửa giá trị lá để xem các nhánh bị cắt tỉa trên cây trò chơi, và chạy Gradient Descent học biên phân loại Logistic 2D.',
    icon: Brain,
  },
  {
    id: 'ai-csp',
    title: 'Bài toán Thỏa mãn Ràng buộc CSP (Tô màu Úc) & N-Queens (6 thuật toán)',
    shortTitle: 'CSP & N-Queens (6)',
    courseId: 'tri-tue-nhan-tao',
    courseCode: 'INT3401',
    courseLabel: 'Trí tuệ nhân tạo',
    group: 'cs',
    summary: 'Chạy từng bước Backtracking, Forward Checking + MRV trên bản đồ Úc & N-Queens, cùng 4 thuật toán Local Search (Min-Conflicts, Hill Climbing, Simulated Annealing, Genetic Algorithm).',
    icon: GitBranch,
  },
  {
    id: 'ai-bayes',
    title: 'Phân loại Naive Bayes (Laplace) & Mạng Bayes (Burglary–Alarm)',
    shortTitle: 'Naive Bayes & Bayes Net',
    courseId: 'tri-tue-nhan-tao',
    courseCode: 'INT3401',
    courseLabel: 'Trí tuệ nhân tạo',
    group: 'cs',
    summary: 'Tính xác suất hậu nghiệm với làm trơn Laplace α trên tập Play Tennis và suy diễn chính xác (Explaining Away) trên DAG 5 biến.',
    icon: Scale,
  },
  {
    id: 'ai-mdp-rl',
    title: 'Quy hoạch động MDP (Value Iteration) & Học tăng cường Q-Learning',
    shortTitle: 'MDP & Q-Learning',
    courseId: 'tri-tue-nhan-tao',
    courseCode: 'INT3401',
    courseLabel: 'Trí tuệ nhân tạo',
    group: 'cs',
    summary: 'Chạy từng bước Bellman trên Gridworld 4×3 (đổi living reward R(s), γ, nhiễu hành động) và quan sát agent Q-Learning hội tụ.',
    icon: Sparkles,
  },
  {
    id: 'ai-supervised-ml',
    title: 'Học có giám sát 2D: k-NN & Cây quyết định ID3 (Entropy / Gain)',
    shortTitle: 'k-NN & Decision Tree',
    courseId: 'tri-tue-nhan-tao',
    courseCode: 'INT3401',
    courseLabel: 'Trí tuệ nhân tạo',
    group: 'cs',
    summary: 'Click thêm điểm 2 lớp trên mặt phẳng 2D để so sánh ranh giới k-NN (L2/L1, Overfit/Underfit) và đường chia trục của cây ID3.',
    icon: TreePine,
  },
  {
    id: 'fuzzy-logic',
    title: 'Bộ suy diễn Logic mờ (Mamdani & Giải mờ Trọng tâm)',
    shortTitle: 'Logic mờ (Fuzzy)',
    courseId: 'tri-tue-nhan-tao',
    courseCode: 'INT3401',
    courseLabel: 'Trí tuệ nhân tạo',
    group: 'cs',
    summary: 'Kéo thanh Nhiệt độ & Độ ẩm để xem hàm thuộc μ(x), kích hoạt luật mờ và giải mờ trọng tâm (Centroid) điều khiển quạt.',
    icon: Thermometer,
  },
  {
    id: 'network-tcp',
    title: 'Kiểm soát tắc nghẽn TCP (Tahoe vs Reno)',
    shortTitle: 'TCP cwnd / AIMD',
    courseId: 'mang-may-tinh',
    courseCode: 'INT2213',
    courseLabel: 'Mạng máy tính',
    group: 'cs',
    summary: 'Mô phỏng Slow Start → AIMD theo từng RTT và bơm trực tiếp sự kiện 3 Dup ACKs / Timeout để so sánh Reno và Tahoe.',
    icon: Network,
  },
  {
    id: 'network-subnet-sw',
    title: 'Chia Subnet / CIDR, Longest Prefix Match & Sliding Window',
    shortTitle: 'Subnet & Sliding Win',
    courseId: 'mang-may-tinh',
    courseCode: 'INT2213',
    courseLabel: 'Mạng máy tính',
    group: 'cs',
    summary: 'Phân tách 32 bit IPv4, khớp tiền tố dài nhất trên bảng định tuyến và thả rớt gói để so sánh Go-Back-N vs Selective Repeat.',
    icon: Route,
  },
  {
    id: 'network-crypto',
    title: 'Mã hóa công khai RSA & Trao đổi khóa Diffie–Hellman',
    shortTitle: 'RSA & Diffie–Hellman',
    courseId: 'mang-may-tinh',
    courseCode: 'INT2213',
    courseLabel: 'Mạng máy tính',
    group: 'cs',
    summary: 'Sinh khóa (e, d, n) từng bước từ cặp số nguyên tố (p, q), mã hóa/giải mã m^e mod n và kiểm chứng trao đổi khóa Diffie–Hellman.',
    icon: KeyRound,
  },
  {
    id: 'database-fd',
    title: 'Bao đóng thuộc tính X⁺, Khóa ứng viên & Chuẩn hóa BCNF',
    shortTitle: 'Bao đóng & BCNF',
    courseId: 'co-so-du-lieu',
    courseCode: 'INT2211',
    courseLabel: 'Cơ sở dữ liệu',
    group: 'cs',
    summary: 'Nhập tập phụ thuộc hàm F để tính bao đóng X⁺ từng bước, tìm toàn bộ khóa ứng viên và kiểm tra 2NF/3NF/BCNF.',
    icon: Database,
  },
  {
    id: 'database-bplus-tx',
    title: 'Cây chỉ mục B+ Tree & Đồ thị xung đột Transaction',
    shortTitle: 'B+ Tree & Transaction',
    courseId: 'co-so-du-lieu',
    courseCode: 'INT2211',
    courseLabel: 'Cơ sở dữ liệu',
    group: 'cs',
    summary: 'Chèn khóa quan sát tách nút lá B+ Tree có liên kết ngang, và vẽ Precedence Graph kiểm tra khả tuần tự xung đột.',
    icon: Table2,
  },

  // Humanities (1)
  {
    id: 'history-timeline',
    title: 'Dòng thời gian Lịch sử Đảng & Tư tưởng Hồ Chí Minh (1911–nay)',
    shortTitle: 'Timeline LSĐ & TTHCM',
    courseId: 'lich-su-dang',
    courseCode: 'HIS1001',
    courseLabel: 'LSĐ & TTHCM',
    group: 'humanities',
    summary: 'Tra cứu trực quan các mốc lịch sử trọng đại theo 4 giai đoạn: bối cảnh, đường lối, ý nghĩa và tư tưởng Hồ Chí Minh.',
    icon: History,
  },
];

export function LabsHub({
  courses,
  initialLabId,
  initialCourseId,
  dark,
  onSelectLab,
  onOpenNote,
  onBackHome,
}: {
  courses: CourseInfo[];
  initialLabId?: string;
  initialCourseId?: string;
  dark: boolean;
  onSelectLab: (labId: LabId) => void;
  onOpenNote: (courseId: string, noteId: string) => void;
  onBackHome: () => void;
}) {
  const [groupFilter, setGroupFilter] = useState<'all' | 'math' | 'physics' | 'cs' | 'humanities'>('all');

  const resolvedLabId: LabId = useMemo(() => {
    if (initialLabId && LABS_CATALOG.some((l) => l.id === initialLabId)) {
      return initialLabId as LabId;
    }
    if (initialCourseId) {
      const match = LABS_CATALOG.find((l) => l.courseId === initialCourseId);
      if (match) return match.id;
    }
    return LABS_CATALOG[0].id;
  }, [initialLabId, initialCourseId]);

  const activeLab = LABS_CATALOG.find((l) => l.id === resolvedLabId) || LABS_CATALOG[0];

  const visibleLabs = useMemo(
    () =>
      groupFilter === 'all'
        ? LABS_CATALOG
        : LABS_CATALOG.filter((l) => l.group === groupFilter),
    [groupFilter]
  );

  const activeCourse = useMemo(
    () => courses.find((c) => c.id === activeLab.courseId),
    [courses, activeLab.courseId]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <button
              onClick={onBackHome}
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              cd ..
            </button>
            <span className="text-[var(--text-muted)]">/</span>
            <span className="font-mono text-xs text-[var(--cyan)] inline-flex items-center gap-1">
              <FlaskConical className="w-3.5 h-3.5" />
              interactive-labs
            </span>
          </div>
          <h1 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            Phòng thí nghiệm mô phỏng ({LABS_CATALOG.length})
          </h1>
        </div>

        {/* Group filter chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['all', `Tất cả (${LABS_CATALOG.length})`],
              ['math', 'Toán & OLP (13)'],
              ['physics', 'Vật lý 1 & 2 (12)'],
              ['cs', 'Khoa học máy tính (17)'],
              ['humanities', 'LSĐ & TTHCM (1)'],
            ] as ['all' | 'math' | 'physics' | 'cs' | 'humanities', string][]
          ).map(([g, lbl]) => (
            <button
              key={g}
              onClick={() => {
                setGroupFilter(g);
                if (g !== 'all') {
                  const first = LABS_CATALOG.find((l) => l.group === g);
                  if (first) onSelectLab(first.id);
                }
              }}
              className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
                groupFilter === g
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {/* Lab selector grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 mb-6">
        {visibleLabs.map((lab) => {
          const Icon = lab.icon;
          const isActive = lab.id === activeLab.id;
          return (
            <button
              key={lab.id}
              onClick={() => onSelectLab(lab.id)}
              className={`text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="font-mono text-[10px] opacity-80">{lab.courseCode}</span>
              </div>
              <div className="text-xs font-semibold leading-snug">{lab.shortTitle}</div>
              <div className="text-[10px] text-[var(--text-muted)] mt-0.5 truncate">{lab.courseLabel}</div>
            </button>
          );
        })}
      </div>

      {/* Active Lab Stage */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 mb-5 border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]">
                {activeLab.courseCode} · {activeLab.courseLabel}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
              {activeLab.title}
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1">{activeLab.summary}</p>
          </div>

          {activeCourse && activeCourse.notes[0] && (
            <button
              onClick={() => onOpenNote(activeCourse.id, activeCourse.notes[0].id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer transition-colors shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Đọc lý thuyết {activeCourse.code} →
            </button>
          )}
        </div>

        {activeLab.id === 'probability-clt' && <ProbabilityLab dark={dark} />}
        {activeLab.id === 'linear-regression' && <RegressionLab dark={dark} />}
        {activeLab.id === 'hypothesis-bayes' && <HypothesisTestLab dark={dark} />}
        {activeLab.id === 'linear-algebra' && <LinearAlgebraLab dark={dark} />}
        {activeLab.id === 'gauss-jordan' && <GaussJordanLab />}
        {activeLab.id === 'calculus-1' && <Calculus1Lab dark={dark} />}
        {activeLab.id === 'polar-parametric' && <PolarParametricLab dark={dark} />}
        {activeLab.id === 'calculus-3d' && <Calculus3DLab dark={dark} />}
        {activeLab.id === 'ode-vector-field' && <ODEVectorFieldLab dark={dark} />}
        {activeLab.id === 'discrete-graph' && <DiscreteGraphLab dark={dark} />}
        {activeLab.id === 'karnaugh-map' && <KarnaughMapLab />}
        {activeLab.id === 'automata-dfa' && <AutomataDFALab />}
        {activeLab.id === 'olympic-cobweb' && <OlympicCobwebLab dark={dark} />}
        {activeLab.id === 'electric-field' && <ElectricFieldLab dark={dark} />}
        {activeLab.id === 'dc-circuit-rc' && <DCCircuitRCLab dark={dark} />}
        {activeLab.id === 'magnetism-faraday' && <MagnetismFaradayLab dark={dark} />}
        {activeLab.id === 'rlc-circuit' && <RLCCircuitLab dark={dark} />}
        {activeLab.id === 'geometric-optics' && <GeometricOpticsLab />}
        {activeLab.id === 'emwave-quantum' && <EMWaveQuantumLab dark={dark} />}
        {activeLab.id === 'optics-quantum' && <OpticsQuantumLab dark={dark} />}
        {activeLab.id === 'oscillation' && <OscillationLab dark={dark} />}
        {activeLab.id === 'newton-fbd' && <NewtonFBDLab dark={dark} />}
        {activeLab.id === 'collision-rotation' && <CollisionRotationLab dark={dark} />}
        {activeLab.id === 'thermo-cycle' && <ThermoMechanicsLab dark={dark} />}
        {activeLab.id === 'mechanics-orbit' && <MechanicsOrbitLab dark={dark} />}
        {activeLab.id === 'recursion-stack' && <RecursionStackLab dark={dark} />}
        {activeLab.id === 'dsa-sorting' && <DSASortingLab dark={dark} />}
        {activeLab.id === 'avl-hash' && <AVLTreeLab />}
        {activeLab.id === 'dynamic-prog' && <DynamicProgLab />}
        {activeLab.id === 'graph-algorithms' && <GraphAlgorithmsLab />}
        {activeLab.id === 'ai-pathfinding' && <AIPathfindingLab dark={dark} />}
        {activeLab.id === 'ai-minimax-gd' && <AIMinimaxGDLab dark={dark} />}
        {activeLab.id === 'ai-csp' && <AICSPLab />}
        {activeLab.id === 'ai-bayes' && <AIBayesLab />}
        {activeLab.id === 'ai-mdp-rl' && <AIMDPRLLab />}
        {activeLab.id === 'ai-supervised-ml' && <AISupervisedMLLab dark={dark} />}
        {activeLab.id === 'fuzzy-logic' && <FuzzyLogicLab dark={dark} />}
        {activeLab.id === 'network-tcp' && <NetworkTCPLab dark={dark} />}
        {activeLab.id === 'network-subnet-sw' && <NetworkSubnetRoutingLab />}
        {activeLab.id === 'network-crypto' && <NetworkCryptoLab />}
        {activeLab.id === 'database-fd' && <DatabaseFDLab />}
        {activeLab.id === 'database-bplus-tx' && <DatabaseBPlusTxLab />}
        {activeLab.id === 'history-timeline' && <HistoryTimelineLab />}
      </section>
    </div>
  );
}

export default LabsHub;
