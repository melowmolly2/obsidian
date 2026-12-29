import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Compass,
  FileText,
  FlaskConical,
  Layers,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Search,
  Target,
  X,
} from 'lucide-react';
import type { CourseInfo, NoteDetail, NoteSummary, VaultCatalog, VaultPracticeCard } from './types';
import { CURATED_QUIZZES } from './data/quizzes';
import { useStudyStore } from './hooks/useStudyStore';
import { ObsidianMarkdown } from './components/ObsidianMarkdown';
import { PracticeArena } from './components/PracticeArena';
import { SearchModal } from './components/SearchModal';

const LabsHub = lazy(() => import('./components/labs/LabsHub'));

const COURSES_WITH_LABS: Record<string, string> = {
  'xac-suat-thong-ke': 'probability-clt',
  'vat-ly-dai-cuong-1': 'oscillation',
  'vat-ly-dai-cuong-2': 'electric-field',
  'giai-tich-2': 'calculus-3d',
  'dai-so-tuyen-tinh': 'linear-algebra',
  'giai-tich-1': 'calculus-1',
  'toan-roi-rac': 'discrete-graph',
  'toan-olympic': 'olympic-cobweb',
  'tu-duy-tinh-toan': 'recursion-stack',
  'nhap-mon-lap-trinh': 'recursion-stack',
  'lap-trinh-nang-cao': 'recursion-stack',
  'ctdl-giai-thuat': 'dsa-sorting',
  'tri-tue-nhan-tao': 'ai-pathfinding',
  'mang-may-tinh': 'network-tcp',
  'co-so-du-lieu': 'database-fd',
  'lich-su-dang': 'history-timeline',
  'tu-tuong-ho-chi-minh': 'history-timeline',
};

type RouteView =
  | { view: 'home' }
  | { view: 'note'; courseId: string; noteId: string }
  | { view: 'practice'; courseId: string }
  | { view: 'labs'; labId?: string; courseId?: string };

function parseHash(): RouteView {
  const h = window.location.hash || '#/';
  if (h.startsWith('#/note/')) {
    const rest = h.slice('#/note/'.length).split('/');
    if (rest.length >= 2 && rest[0] && rest[1]) {
      return { view: 'note', courseId: rest[0], noteId: rest[1] };
    }
  }
  if (h.startsWith('#/practice')) {
    const courseId = h.slice('#/practice'.length).replace(/^\//, '') || 'all';
    return { view: 'practice', courseId };
  }
  if (h.startsWith('#/labs')) {
    const rest = h.slice('#/labs'.length).replace(/^\//, '');
    if (!rest) return { view: 'labs' };
    if (rest.startsWith('course/')) {
      return { view: 'labs', courseId: rest.slice('course/'.length) };
    }
    return { view: 'labs', labId: rest };
  }
  return { view: 'home' };
}

const ACCENT_BADGES: Record<string, string> = {
  indigo: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30',
  sky: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30',
  emerald: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  amber: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30',
  cyan: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
  orange: 'bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/30',
  rose: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30',
  violet: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/30',
  teal: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
};

const KIND_LABELS: Record<NoteSummary['kind'], string> = {
  moc: 'Tổng quan',
  lesson: 'Bài học',
  practice: 'Bài tập',
  cheatsheet: 'Sổ tay',
};

export function App() {
  const [catalog, setCatalog] = useState<VaultCatalog | null>(null);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [vaultCards, setVaultCards] = useState<VaultPracticeCard[]>([]);
  const [route, setRoute] = useState<RouteView>(() => parseHash());
  const [activeNote, setActiveNote] = useState<NoteDetail | null>(null);
  const [loadingNote, setLoadingNote] = useState(false);
  const [noteError, setNoteError] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarHidden, setDesktopSidebarHidden] = useState<boolean>(() => {
    try {
      return localStorage.getItem('melowmolly_obsidian_sidebar_hidden') === '1';
    } catch {
      return false;
    }
  });
  const [desktopTocHidden, setDesktopTocHidden] = useState<boolean>(() => {
    try {
      return localStorage.getItem('melowmolly_obsidian_toc_hidden') === '1';
    } catch {
      return false;
    }
  });

  const toggleDesktopSidebar = useCallback(() => {
    setDesktopSidebarHidden((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('melowmolly_obsidian_sidebar_hidden', next ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const toggleDesktopToc = useCallback(() => {
    setDesktopTocHidden((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('melowmolly_obsidian_toc_hidden', next ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const {
    dark,
    completedNotes,
    quizBestScores,
    cardStatus,
    toggleDark,
    toggleNoteDone,
    isNoteDone,
    saveQuizScore,
    setCardMastery,
  } = useStudyStore();

  useEffect(() => {
    Promise.all([
      fetch('./vault-data/catalog.json').then((r) => {
        if (!r.ok) throw new Error('Không thể tải mục lục học liệu');
        return r.json();
      }),
      fetch('./vault-data/practice-vault.json').then((r) => (r.ok ? r.json() : [])),
    ])
      .then(([cat, cards]) => {
        setCatalog(cat);
        setVaultCards(cards);
      })
      .catch((err) => {
        setCatalogError(err instanceof Error ? err.message : 'Lỗi tải dữ liệu');
      });
  }, []);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (route.view !== 'note' || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === '[') {
        e.preventDefault();
        toggleDesktopSidebar();
      } else if (e.key === ']') {
        e.preventDefault();
        toggleDesktopToc();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [route.view, toggleDesktopSidebar, toggleDesktopToc]);

  const navigateHome = useCallback(() => {
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateNote = useCallback((courseId: string, noteId: string) => {
    window.location.hash = `#/note/${courseId}/${noteId}`;
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigatePractice = useCallback((courseId = 'all') => {
    window.location.hash = courseId === 'all' ? '#/practice' : `#/practice/${courseId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateLabs = useCallback((labId?: string) => {
    window.location.hash = labId ? `#/labs/${labId}` : '#/labs';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (route.view !== 'note') {
      setActiveNote(null);
      setNoteError(null);
      return;
    }
    let active = true;
    setLoadingNote(true);
    setNoteError(null);
    fetch(`./vault-data/notes/${route.courseId}/${route.noteId}.json`)
      .then((r) => {
        if (!r.ok) throw new Error('Không tìm thấy bài học này trong vault.');
        return r.json();
      })
      .then((data: NoteDetail) => {
        if (active) {
          setActiveNote(data);
          setLoadingNote(false);
        }
      })
      .catch((err) => {
        if (active) {
          setActiveNote(null);
          setNoteError(err instanceof Error ? err.message : 'Không thể tải bài học.');
          setLoadingNote(false);
        }
      });
    return () => {
      active = false;
    };
  }, [route]);

  const activeCourse: CourseInfo | undefined = useMemo(() => {
    if (!catalog || route.view !== 'note') return undefined;
    return catalog.courses.find((c) => c.id === route.courseId);
  }, [catalog, route]);

  const groupedCourseNotes = useMemo(() => {
    if (!activeCourse) return [];
    const groups: Record<string, NoteSummary[]> = {};
    for (const n of activeCourse.notes) {
      groups[n.group] ||= [];
      groups[n.group].push(n);
    }
    return Object.entries(groups);
  }, [activeCourse]);

  const totalCompletedCount = useMemo(
    () => Object.values(completedNotes).filter(Boolean).length,
    [completedNotes]
  );

  const categories = useMemo(() => {
    if (!catalog) return ['all'];
    return ['all', ...Array.from(new Set(catalog.courses.map((c) => c.category)))];
  }, [catalog]);

  if (catalogError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 px-4 text-center">
        <p className="text-sm font-medium text-rose-500 dark:text-rose-400">{catalogError}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer hover:opacity-90"
        >
          Tải lại trang
        </button>
      </div>
    );
  }

  if (!catalog) {
    return (
      <div className="min-h-screen flex items-center justify-center font-mono text-xs text-[var(--text-muted)]">
        loading vault-data/catalog.json...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar — unified with melowmolly2.github.io */}
      <header className="sticky top-0 z-30 h-[62px] border-b border-[var(--border-subtle)] bg-[var(--bg-base)]/88 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {route.view === 'note' && (
              <button
                onClick={() => setSidebarOpen((v) => !v)}
                className="lg:hidden h-[34px] w-[34px] inline-flex items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                aria-label="Mở mục lục môn học"
              >
                {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            )}

            <button
              onClick={navigateHome}
              className="brand-prompt cursor-pointer"
              aria-label="Obsidian Study Hub Home"
            >
              <span className="prompt-user">minh</span>
              <span className="prompt-sep">@</span>
              <span>cachyos</span>
              <span className="prompt-sep">:</span>
              <span className="prompt-path">~/obsidian</span>
              <span className="prompt-sep">$</span>
              <span className="prompt-cursor" aria-hidden="true" />
            </button>
          </div>

          {/* Cross-site nav matching melowmolly2.github.io */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            <a
              href="https://melowmolly2.github.io/"
              className="px-2.5 py-1.5 rounded-md text-[0.86rem] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors"
            >
              Home
            </a>
            <a
              href="https://melowmolly2.github.io/garden/"
              className="px-2.5 py-1.5 rounded-md text-[0.86rem] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors"
            >
              /garden
            </a>
            <a
              href="https://melowmolly2.github.io/uses/"
              className="px-2.5 py-1.5 rounded-md text-[0.86rem] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors"
            >
              /uses
            </a>
            <button
              onClick={navigateHome}
              aria-current={route.view !== 'practice' ? 'page' : undefined}
              className="px-2.5 py-1.5 rounded-md font-mono text-[0.82rem] font-medium text-[var(--accent)] bg-[var(--accent-soft)] border border-[var(--accent-border)] cursor-pointer"
            >
              /obsidian
            </button>
          </nav>

          {/* Header actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 h-[34px] px-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] cursor-pointer transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-mono text-[0.78rem]">search</span>
              <kbd className="hidden md:inline px-1.5 py-0.5 rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[10px] font-mono text-[var(--text-secondary)]">
                Ctrl K
              </kbd>
            </button>

            <button
              onClick={() =>
                navigateLabs(
                  route.view === 'note' ? COURSES_WITH_LABS[route.courseId] : undefined
                )
              }
              className={`inline-flex items-center gap-1.5 h-[34px] px-2.5 rounded-md text-xs font-mono font-medium border cursor-pointer transition-colors ${
                route.view === 'labs'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                  : 'bg-[var(--bg-surface)] text-[var(--cyan)] border-[var(--border-subtle)] hover:border-[var(--accent-border)] hover:bg-[var(--bg-elevated)]'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>labs</span>
            </button>

            <button
              onClick={() =>
                navigatePractice(route.view === 'note' ? route.courseId : 'all')
              }
              className={`inline-flex items-center gap-1.5 h-[34px] px-2.5 rounded-md text-xs font-mono font-medium border cursor-pointer transition-colors ${
                route.view === 'practice'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                  : 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] hover:brightness-110'
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              <span>practice</span>
            </button>

            <button
              onClick={toggleDark}
              className="inline-flex items-center justify-center h-[34px] px-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] font-mono text-xs cursor-pointer transition-colors"
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {dark ? 'dark' : 'light'}
            </button>
          </div>
        </div>
      </header>

      {/* VIEW 1: HOME CATALOG */}
      {route.view === 'home' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
          {/* Hero */}
          <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 mb-8">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] mb-3">
                  <a
                    href="https://melowmolly2.github.io/"
                    className="text-[var(--accent)] hover:underline"
                  >
                    ~/melowmolly
                  </a>
                  <span>/</span>
                  <span className="text-[var(--cyan)]">obsidian</span>
                  <span className="hidden sm:inline">·</span>
                  <span className="hidden sm:inline">VNU-UET CS (K70)</span>
                </div>
                <h1 className="font-editorial text-2xl sm:text-4xl font-bold tracking-tight mb-3 text-[var(--text-primary)]">
                  Obsidian Study Hub
                </h1>
                <p className="text-[var(--text-secondary)] text-sm sm:text-[0.96rem] max-w-2xl leading-relaxed">
                  Kho học liệu đại học đồng bộ trực tiếp từ Obsidian Vault — Toán nền tảng, Xác suất Thống kê,
                  Trí tuệ nhân tạo, Mạng máy tính, DSA, CSDL, Java OOP và Lý luận chính trị với đầy đủ LaTeX,
                  sơ đồ Mermaid và chế độ luyện tập tự chấm điểm.
                </p>

                <div className="flex flex-wrap gap-2.5 mt-6">
                  <button
                    onClick={() => navigatePractice('xac-suat-thong-ke')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-contrast)] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                  >
                    <Target className="w-4 h-4" />
                    Luyện tập Xác suất thống kê
                  </button>
                  <button
                    onClick={() => navigatePractice('all')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:border-[var(--accent-border)] text-xs sm:text-sm font-medium text-[var(--text-primary)] cursor-pointer transition-colors"
                  >
                    <Compass className="w-4 h-4 text-[var(--accent)]" />
                    Kho {CURATED_QUIZZES.length + catalog.totalPracticeCards} bài luyện tập
                  </button>
                  <button
                    onClick={() => navigateLabs()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:border-[var(--accent-border)] text-xs sm:text-sm font-medium text-[var(--text-primary)] cursor-pointer transition-colors"
                  >
                    <FlaskConical className="w-4 h-4 text-[var(--cyan)]" />
                    Mô phỏng tương tác (33)
                  </button>
                </div>
              </div>

              {/* Stats panel */}
              <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                <div className="rounded-md bg-[var(--bg-base)] border border-[var(--border-subtle)] p-4">
                  <div className="font-mono text-2xl font-bold text-[var(--accent)]">
                    {catalog.courses.length}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Môn học</div>
                </div>
                <div className="rounded-md bg-[var(--bg-base)] border border-[var(--border-subtle)] p-4">
                  <div className="font-mono text-2xl font-bold text-[var(--cyan)]">
                    {catalog.totalNotes}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Bài học & Sổ tay</div>
                </div>
                <div className="rounded-md bg-[var(--bg-base)] border border-[var(--border-subtle)] p-4">
                  <div className="font-mono text-2xl font-bold text-[var(--amber)]">
                    {CURATED_QUIZZES.length + catalog.totalPracticeCards}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Bài tập tương tác</div>
                </div>
                <div className="rounded-md bg-[var(--bg-base)] border border-[var(--border-subtle)] p-4">
                  <div className="font-mono text-2xl font-bold text-[var(--green)]">
                    {totalCompletedCount}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-1">Bài đã học xong</div>
                </div>
              </div>
            </div>
          </section>

          {/* Category filter */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium border cursor-pointer transition-colors ${
                    categoryFilter === cat
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {cat === 'all' ? 'all' : cat}
                </button>
              ))}
            </div>
            {catalog.excludedCategories.length > 0 && (
              <div className="text-xs font-mono text-[var(--text-muted)]">
                excluded: {catalog.excludedCategories.join(', ')}
              </div>
            )}
          </div>

          {/* Course grid */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {catalog.courses
              .filter((c) => categoryFilter === 'all' || c.category === categoryFilter)
              .map((course) => {
                const doneInCourse = course.notes.filter((n) =>
                  isNoteDone(course.id, n.id)
                ).length;
                const pct = course.noteCount ? Math.round((doneInCourse / course.noteCount) * 100) : 0;
                const firstNote = course.notes[0];
                const quizCount = CURATED_QUIZZES.filter((q) => q.courseId === course.id).length;
                const cardCount = vaultCards.filter((v) => v.courseId === course.id).length;
                const best = quizBestScores[course.id];

                return (
                  <article
                    key={course.id}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`font-mono text-[11px] font-medium px-2 py-0.5 rounded border ${
                            ACCENT_BADGES[course.accent] || ACCENT_BADGES.sky
                          }`}
                        >
                          {course.code} · {course.category}
                        </span>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {course.noteCount} notes
                        </span>
                      </div>

                      <h2 className="text-[1.05rem] font-bold mb-1.5 text-[var(--text-primary)]">
                        {course.title}
                      </h2>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                        {course.description}
                      </p>

                      {/* Progress bar */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)] mb-1">
                          <span>progress {doneInCourse}/{course.noteCount}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-sm bg-[var(--bg-elevated)] overflow-hidden">
                          <div
                            className="h-full bg-[var(--accent)] transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                      {firstNote && (
                        <button
                          onClick={() => navigateNote(course.id, firstNote.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] text-xs font-medium cursor-pointer transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Vào học lý thuyết
                        </button>
                      )}

                      {(quizCount > 0 || cardCount > 0) && (
                        <button
                          onClick={() => navigatePractice(course.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-xs font-mono font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer transition-colors"
                        >
                          <Target className="w-3.5 h-3.5 text-[var(--accent)]" />
                          <span>
                            {best
                              ? `Quiz ${best.score}/${best.total}`
                              : `Luyện tập (${quizCount + cardCount})`}
                          </span>
                        </button>
                      )}

                      {COURSES_WITH_LABS[course.id] && (
                        <button
                          onClick={() => navigateLabs(COURSES_WITH_LABS[course.id])}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-xs font-mono font-medium text-[var(--cyan)] hover:brightness-110 cursor-pointer transition-colors"
                        >
                          <FlaskConical className="w-3.5 h-3.5" />
                          <span>Mô phỏng</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
          </div>
        </main>
      )}

      {/* VIEW 2: NOTE READER */}
      {route.view === 'note' && (
        <div className="flex-1 max-w-7xl w-full mx-auto flex relative">
          {/* Mobile sidebar backdrop */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 top-[62px] z-30 bg-black/50 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Left Course Sidebar */}
          <aside
            className={`${
              sidebarOpen ? 'fixed top-[62px] bottom-0 left-0 z-40 w-80 shadow-2xl pt-4' : 'hidden'
            } ${
              desktopSidebarHidden ? 'lg:hidden' : 'lg:block'
            } lg:w-76 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:bg-[var(--bg-base)]/60 overflow-y-auto max-h-[calc(100vh-62px)] lg:sticky lg:top-[62px] p-4`}
          >
            {activeCourse && (
              <>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <button
                    onClick={navigateHome}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    cd ..
                  </button>
                  <button
                    onClick={() => navigatePractice(activeCourse.id)}
                    className="font-mono text-xs text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    practice →
                  </button>
                </div>

                <div className="font-bold text-sm mb-3 px-1 text-[var(--text-primary)]">
                  {activeCourse.title}
                </div>

                <div className="space-y-4">
                  {groupedCourseNotes.map(([groupName, groupItems]) => (
                    <div key={groupName}>
                      {groupedCourseNotes.length > 1 && (
                        <div className="px-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5 flex items-center gap-1.5">
                          <Layers className="w-3 h-3" />
                          {groupName}
                        </div>
                      )}
                      <div className="space-y-0.5">
                        {groupItems.map((n) => {
                          const isCurrent = n.id === route.noteId;
                          const done = isNoteDone(activeCourse.id, n.id);
                          return (
                            <button
                              key={n.id}
                              onClick={() => navigateNote(activeCourse.id, n.id)}
                              className={`w-full text-left px-2.5 py-2 rounded-md text-xs transition-colors flex items-start gap-2 cursor-pointer border ${
                                isCurrent
                                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                                  : 'border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              {done ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--green)] shrink-0 mt-0.5" />
                              ) : (
                                <FileText className="w-3.5 h-3.5 shrink-0 mt-0.5 opacity-60" />
                              )}
                              <span className="flex-1 leading-snug">{n.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </aside>

          {/* Main Reading Pane */}
          <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-10 py-8">
            {loadingNote ? (
              <div className="py-16 text-center font-mono text-xs text-[var(--text-muted)]">
                loading note...
              </div>
            ) : noteError || !activeNote ? (
              <div className="py-16 text-center space-y-3">
                <p className="text-sm font-medium text-rose-500 dark:text-rose-400">
                  {noteError || 'Không tìm thấy bài học.'}
                </p>
                <button
                  onClick={navigateHome}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer hover:bg-[var(--accent-hover)]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Quay lại trang chủ
                </button>
              </div>
            ) : (
              <div className={`${desktopSidebarHidden ? 'max-w-4xl' : 'max-w-3xl'} mx-auto transition-all`}>
                {/* Meta bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <button
                      onClick={toggleDesktopSidebar}
                      className="hidden lg:inline-flex items-center gap-1.5 px-2 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer transition-colors"
                      title={desktopSidebarHidden ? 'Hiện mục lục môn học ([)' : 'Ẩn mục lục môn học ([)'}
                      aria-label={desktopSidebarHidden ? 'Hiện mục lục môn học' : 'Ẩn mục lục môn học'}
                    >
                      {desktopSidebarHidden ? (
                        <PanelLeftOpen className="w-3.5 h-3.5" />
                      ) : (
                        <PanelLeftClose className="w-3.5 h-3.5" />
                      )}
                      <span>{desktopSidebarHidden ? 'sidebar' : 'hide'}</span>
                    </button>
                    <span className="px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]">
                      {activeNote.courseTitle}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                      {KIND_LABELS[activeNote.kind]}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      ~{activeNote.readMinutes}m read
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {activeNote.headings.length > 0 && (
                      <button
                        onClick={toggleDesktopToc}
                        className="hidden xl:inline-flex items-center gap-1 px-2 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer transition-colors"
                        title={desktopTocHidden ? 'Hiện mục lục bài (])' : 'Ẩn mục lục bài (])'}
                        aria-label={desktopTocHidden ? 'Hiện mục lục bài' : 'Ẩn mục lục bài'}
                      >
                        {desktopTocHidden ? (
                          <PanelRightOpen className="w-3.5 h-3.5" />
                        ) : (
                          <PanelRightClose className="w-3.5 h-3.5" />
                        )}
                        <span>toc</span>
                      </button>
                    )}

                    <button
                      onClick={() => toggleNoteDone(activeNote.courseId, activeNote.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono font-medium border cursor-pointer transition-colors ${
                        isNoteDone(activeNote.courseId, activeNote.id)
                          ? 'bg-emerald-500/12 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {isNoteDone(activeNote.courseId, activeNote.id) ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          done
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5" />
                          mark done
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Article body */}
                <ObsidianMarkdown
                  content={activeNote.body}
                  dark={dark}
                  onNavigateHref={(href) => {
                    const parts = href.replace('#/note/', '').split('/');
                    if (parts.length >= 2) navigateNote(parts[0], parts[1]);
                  }}
                />

                {/* Prev / Next footer */}
                <div className="mt-10 pt-6 border-t border-[var(--border-subtle)] grid sm:grid-cols-2 gap-3">
                  {activeNote.prev ? (
                    <button
                      onClick={() => navigateNote(activeNote.courseId, activeNote.prev!.id)}
                      className="text-left rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--accent-border)] cursor-pointer transition-colors"
                    >
                      <div className="font-mono text-[11px] text-[var(--text-muted)] flex items-center gap-1 mb-1">
                        <ArrowLeft className="w-3 h-3" /> prev
                      </div>
                      <div className="text-sm font-semibold line-clamp-1">{activeNote.prev.title}</div>
                    </button>
                  ) : (
                    <div />
                  )}

                  {activeNote.next && (
                    <button
                      onClick={() => navigateNote(activeNote.courseId, activeNote.next!.id)}
                      className="text-right rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--accent-border)] cursor-pointer transition-colors"
                    >
                      <div className="font-mono text-[11px] text-[var(--text-muted)] flex items-center justify-end gap-1 mb-1">
                        next <ArrowRight className="w-3 h-3" />
                      </div>
                      <div className="text-sm font-semibold line-clamp-1">{activeNote.next.title}</div>
                    </button>
                  )}
                </div>
              </div>
            )}
          </main>

          {/* Right TOC Rail */}
          {activeNote && activeNote.headings.length > 0 && !desktopTocHidden && (
            <aside className="hidden xl:block w-64 shrink-0 p-5 sticky top-[62px] max-h-[calc(100vh-62px)] overflow-y-auto">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                On this page
              </div>
              <nav className="space-y-1.5 text-xs">
                {activeNote.headings
                  .filter((h) => h.level <= 3)
                  .slice(0, 24)
                  .map((h, i) => (
                    <a
                      key={`${h.id}-${i}`}
                      href={`#${h.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`block text-[var(--text-muted)] hover:text-[var(--accent)] leading-snug ${
                        h.level === 3 ? 'pl-3 text-[11px]' : 'font-medium'
                      }`}
                    >
                      {h.text}
                    </a>
                  ))}
              </nav>
            </aside>
          )}
        </div>
      )}

      {/* VIEW 3: PRACTICE ARENA */}
      {route.view === 'practice' && (
        <main className="flex-1">
          <PracticeArena
            courses={catalog.courses}
            vaultCards={vaultCards}
            initialCourseId={route.courseId}
            dark={dark}
            cardStatus={cardStatus}
            onSetCardMastery={setCardMastery}
            onSaveQuizScore={saveQuizScore}
            onOpenNote={navigateNote}
            onBackHome={navigateHome}
          />
        </main>
      )}

      {/* VIEW 4: INTERACTIVE SIMULATION LABS */}
      {route.view === 'labs' && (
        <main className="flex-1">
          <Suspense
            fallback={
              <div className="py-16 text-center font-mono text-xs text-[var(--text-muted)]">
                loading interactive labs...
              </div>
            }
          >
            <LabsHub
              courses={catalog.courses}
              initialLabId={route.labId}
              initialCourseId={route.courseId}
              dark={dark}
              onSelectLab={(id) => navigateLabs(id)}
              onOpenNote={navigateNote}
              onBackHome={navigateHome}
            />
          </Suspense>
        </main>
      )}

      {/* Footer matching melowmolly2.github.io */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-5 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)] font-mono">
          <span>minh@cachyos:~/obsidian · VNU-UET Study Hub</span>
          <div className="flex items-center gap-4">
            <a href="https://melowmolly2.github.io/" className="hover:text-[var(--accent)]">
              ~/home
            </a>
            <a href="https://melowmolly2.github.io/garden/" className="hover:text-[var(--accent)]">
              /garden
            </a>
            <a href="https://melowmolly2.github.io/uses/" className="hover:text-[var(--accent)]">
              /uses
            </a>
            <a
              href="https://github.com/melowmolly2/obsidian"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--accent)]"
            >
              github
            </a>
          </div>
        </div>
      </footer>

      <SearchModal
        open={searchOpen}
        courses={catalog.courses}
        onClose={() => setSearchOpen(false)}
        onSelectNote={navigateNote}
      />
    </div>
  );
}

export default App;
