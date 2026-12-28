import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BarChart3,
  BookOpen,
  Box,
  Compass,
  Database,
  FlaskConical,
  GitBranch,
  Grid3x3,
  History,
  Infinity as InfinityIcon,
  Layers,
  Network,
  Sigma,
  SlidersHorizontal,
  TrendingUp,
  Waves,
  Zap,
} from 'lucide-react';
import type { CourseInfo } from '../../types';
import { ProbabilityLab } from './ProbabilityLab';
import { RegressionLab } from './RegressionLab';
import { ElectricFieldLab } from './ElectricFieldLab';
import { RLCCircuitLab } from './RLCCircuitLab';
import { OscillationLab } from './OscillationLab';
import { Calculus3DLab } from './Calculus3DLab';
import { LinearAlgebraLab } from './LinearAlgebraLab';
import { Calculus1Lab } from './Calculus1Lab';
import { DSASortingLab } from './DSASortingLab';
import { AIPathfindingLab } from './AIPathfindingLab';
import { NetworkTCPLab } from './NetworkTCPLab';
import { DatabaseFDLab } from './DatabaseFDLab';
import { DiscreteGraphLab } from './DiscreteGraphLab';
import { OlympicCobwebLab } from './OlympicCobwebLab';
import { RecursionStackLab } from './RecursionStackLab';
import { HistoryTimelineLab } from './HistoryTimelineLab';

export type LabId =
  | 'probability-clt'
  | 'linear-regression'
  | 'electric-field'
  | 'rlc-circuit'
  | 'oscillation'
  | 'calculus-3d'
  | 'linear-algebra'
  | 'calculus-1'
  | 'dsa-sorting'
  | 'ai-pathfinding'
  | 'network-tcp'
  | 'database-fd'
  | 'discrete-graph'
  | 'olympic-cobweb'
  | 'recursion-stack'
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
  {
    id: 'electric-field',
    title: 'Trường tĩnh điện, Đường sức & Đường đẳng thế',
    shortTitle: 'Trường tĩnh điện',
    courseId: 'vat-ly-dai-cuong',
    courseCode: 'PHY1100',
    courseLabel: 'Vật lý đại cương 2',
    group: 'physics',
    summary: 'Đặt/kéo điện tích +q/−q tự do, vẽ lưới vector E, đường sức điện, đường đẳng thế và thả hạt thử.',
    icon: Zap,
  },
  {
    id: 'rlc-circuit',
    title: 'Mạch RLC xoay chiều & Cộng hưởng',
    shortTitle: 'Mạch RLC xoay chiều',
    courseId: 'vat-ly-dai-cuong',
    courseCode: 'PHY1100',
    courseLabel: 'Vật lý đại cương 2',
    group: 'physics',
    summary: 'Chỉnh R, L, C, f để theo dõi dạng sóng u(t)/i(t), giản đồ vector Fresnel và đường cong cộng hưởng I₀(f).',
    icon: Waves,
  },
  {
    id: 'oscillation',
    title: 'Dao động tắt dần, Cưỡng bức & Không gian pha',
    shortTitle: 'Dao động & Pha',
    courseId: 'vat-ly-dai-cuong',
    courseCode: 'PHY1100',
    courseLabel: 'Vật lý đại cương 1',
    group: 'physics',
    summary: 'Mô phỏng con lắc lò xo theo phương trình vi phân bậc 2 bằng RK4 kèm đồ thị x(t) và quỹ đạo pha (x, v).',
    icon: Activity,
  },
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
              ['all', 'Tất cả (16)'],
              ['math', 'Toán & OLP (7)'],
              ['physics', 'Vật lý 1 & 2 (3)'],
              ['cs', 'Khoa học máy tính (5)'],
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
        {activeLab.id === 'linear-algebra' && <LinearAlgebraLab dark={dark} />}
        {activeLab.id === 'calculus-1' && <Calculus1Lab dark={dark} />}
        {activeLab.id === 'calculus-3d' && <Calculus3DLab dark={dark} />}
        {activeLab.id === 'discrete-graph' && <DiscreteGraphLab dark={dark} />}
        {activeLab.id === 'olympic-cobweb' && <OlympicCobwebLab dark={dark} />}
        {activeLab.id === 'electric-field' && <ElectricFieldLab dark={dark} />}
        {activeLab.id === 'rlc-circuit' && <RLCCircuitLab dark={dark} />}
        {activeLab.id === 'oscillation' && <OscillationLab dark={dark} />}
        {activeLab.id === 'recursion-stack' && <RecursionStackLab dark={dark} />}
        {activeLab.id === 'dsa-sorting' && <DSASortingLab dark={dark} />}
        {activeLab.id === 'ai-pathfinding' && <AIPathfindingLab dark={dark} />}
        {activeLab.id === 'network-tcp' && <NetworkTCPLab dark={dark} />}
        {activeLab.id === 'database-fd' && <DatabaseFDLab />}
        {activeLab.id === 'history-timeline' && <HistoryTimelineLab />}
      </section>
    </div>
  );
}

export default LabsHub;
