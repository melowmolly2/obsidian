import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  BarChart3,
  BookOpen,
  Box,
  FlaskConical,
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

export type LabId =
  | 'probability-clt'
  | 'linear-regression'
  | 'electric-field'
  | 'rlc-circuit'
  | 'oscillation'
  | 'calculus-3d';

export interface LabMeta {
  id: LabId;
  title: string;
  shortTitle: string;
  courseId: string;
  courseCode: string;
  courseLabel: string;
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
    summary: 'Thêm/kéo điểm dữ liệu trực tiếp để xem đường hồi quy, phần dư, bình phương sai số và độ nhạy với outlier.',
    icon: TrendingUp,
  },
  {
    id: 'electric-field',
    title: 'Trường tĩnh điện, Đường sức & Đường đẳng thế',
    shortTitle: 'Trường tĩnh điện',
    courseId: 'vat-ly-dai-cuong',
    courseCode: 'PHY1100',
    courseLabel: 'Vật lý đại cương 2',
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
    summary: 'Mô phỏng con lắc lò xo theo phương trình vi phân bậc 2 bằng RK4 kèm đồ thị x(t) và quỹ đạo pha (x, v).',
    icon: Activity,
  },
  {
    id: 'calculus-3d',
    title: 'Mặt 3D z = f(x, y), Đường đồng mức & Gradient',
    shortTitle: 'Mặt 3D & Gradient',
    courseId: 'giai-tich-2',
    courseCode: 'MAT1042',
    courseLabel: 'Giải tích 2',
    summary: 'Xoay mặt bậc hai 3D bằng chuột, kéo điểm (x₀, y₀) trên bản đồ đồng mức để xem vector gradient ∇f và mặt tiếp diện.',
    icon: Box,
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
  const [courseFilter, setCourseFilter] = useState<string>(initialCourseId || 'all');

  const resolvedLabId: LabId = useMemo(() => {
    if (initialLabId && LABS_CATALOG.some((l) => l.id === initialLabId)) {
      return initialLabId as LabId;
    }
    if (courseFilter !== 'all') {
      const match = LABS_CATALOG.find((l) => l.courseId === courseFilter);
      if (match) return match.id;
    }
    return LABS_CATALOG[0].id;
  }, [initialLabId, courseFilter]);

  const activeLab = LABS_CATALOG.find((l) => l.id === resolvedLabId) || LABS_CATALOG[0];

  const visibleLabs = useMemo(
    () =>
      courseFilter === 'all'
        ? LABS_CATALOG
        : LABS_CATALOG.filter((l) => l.courseId === courseFilter),
    [courseFilter]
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
            Phòng thí nghiệm mô phỏng
          </h1>
        </div>

        {/* Course filter chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['all', 'Tất cả (6)'],
              ['xac-suat-thong-ke', 'Xác suất thống kê (2)'],
              ['vat-ly-dai-cuong', 'Vật lý đại cương (3)'],
              ['giai-tich-2', 'Giải tích 2 (1)'],
            ] as [string, string][]
          ).map(([cid, lbl]) => (
            <button
              key={cid}
              onClick={() => {
                setCourseFilter(cid);
                if (cid !== 'all') {
                  const first = LABS_CATALOG.find((l) => l.courseId === cid);
                  if (first) onSelectLab(first.id);
                }
              }}
              className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
                courseFilter === cid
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
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6">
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
        {activeLab.id === 'electric-field' && <ElectricFieldLab dark={dark} />}
        {activeLab.id === 'rlc-circuit' && <RLCCircuitLab dark={dark} />}
        {activeLab.id === 'oscillation' && <OscillationLab dark={dark} />}
        {activeLab.id === 'calculus-3d' && <Calculus3DLab dark={dark} />}
      </section>
    </div>
  );
}

export default LabsHub;
