import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Target,
  X,
} from 'lucide-react';
import type { CourseInfo, NoteDetail, NoteSummary, VaultCatalog, VaultPracticeCard } from './types';
import { CURATED_QUIZZES } from './data/quizzes';
import { useStudyStore } from './hooks/useStudyStore';
import { ObsidianMarkdown } from './components/ObsidianMarkdown';
import { PracticeArena } from './components/PracticeArena';
import { SearchModal } from './components/SearchModal';

type RouteView =
  | { view: 'home' }
  | { view: 'note'; courseId: string; noteId: string }
  | { view: 'practice'; courseId: string };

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
  return { view: 'home' };
}

const ACCENT_BADGES: Record<string, string> = {
  indigo: 'bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
  sky: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
  emerald: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  amber: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25',
  cyan: 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
  orange: 'bg-orange-500/12 text-orange-700 dark:text-orange-300 border-orange-500/25',
  rose: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
  violet: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/25',
  teal: 'bg-teal-500/12 text-teal-700 dark:text-teal-300 border-teal-500/25',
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
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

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
        <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{catalogError}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-semibold cursor-pointer hover:bg-teal-600"
        >
          Tải lại trang
        </button>
      </div>
    );
  }

  if (!catalog) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-[var(--text-muted)]">
        Đang tải dữ liệu học tập từ Vault Obsidian...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {route.view === 'note' && (
              <button
                onClick={() => setSidebarOpen((v) => !v)}
                className="lg:hidden p-2 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-muted)] cursor-pointer"
                aria-label="Mở mục lục môn học"
              >
                {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            )}

            <button
              onClick={navigateHome}
              className="flex items-center gap-2.5 text-left cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center shadow-xs group-hover:bg-teal-600 transition-colors">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight tracking-tight">
                  UET Obsidian Study Hub
                </div>
                <div className="text-[11px] text-[var(--text-muted)] hidden sm:block">
                  Kho học liệu & Luyện tập tự chủ
                </div>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tìm nhanh ghi chú...</span>
              <kbd className="hidden md:inline px-1.5 py-0.5 rounded bg-[var(--bg-muted)] text-[10px] font-mono">
                Ctrl K
              </kbd>
            </button>

            <button
              onClick={() =>
                navigatePractice(route.view === 'note' ? route.courseId : 'all')
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                route.view === 'practice'
                  ? 'bg-teal-700 text-white'
                  : 'bg-teal-600/12 text-teal-700 dark:text-teal-300 hover:bg-teal-600/20'
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              <span>Làm bài tập</span>
            </button>

            <button
              onClick={toggleDark}
              className="p-2 rounded-xl border border-[var(--border-subtle)] hover:bg-[var(--bg-muted)] cursor-pointer transition-colors"
              aria-label="Đổi giao diện Sáng / Tối"
            >
              {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* VIEW 1: HOME CATALOG */}
      {route.view === 'home' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
          {/* Hero */}
          <section className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-9 mb-8 shadow-xs">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-600/10 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Đồng bộ trực tiếp từ Vault Obsidian · Đầy đủ các môn Chuyên ngành & Lý luận chính trị
                </div>
                <h1 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                  Học tập có hệ thống, tra cứu công thức & luyện bài tập tương tác
                </h1>
                <p className="text-[var(--text-muted)] text-sm sm:text-base max-w-2xl leading-relaxed">
                  Toàn bộ bài giảng Toán, Xác suất Thống kê, Trí tuệ nhân tạo, Mạng máy tính, Lập trình Java và Vật lý
                  được chuyển hóa thành tài liệu web đầy đủ công thức LaTeX, sơ đồ Mermaid và chế độ làm bài tập chấm điểm tức thì.
                </p>

                <div className="flex flex-wrap gap-3 mt-6">
                  <button
                    onClick={() => navigatePractice('xac-suat-thong-ke')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-semibold cursor-pointer transition-colors"
                  >
                    <Target className="w-4 h-4" />
                    Luyện tập Xác suất thống kê ngay
                  </button>
                  <button
                    onClick={() => navigatePractice('all')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] hover:bg-[var(--bg-muted)] text-sm font-semibold cursor-pointer transition-colors"
                  >
                    <Compass className="w-4 h-4" />
                    Kho tổng hợp {CURATED_QUIZZES.length + catalog.totalPracticeCards} câu luyện tập
                  </button>
                </div>
              </div>

              {/* Stats panel */}
              <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[var(--bg-page)] border border-[var(--border-subtle)] p-4">
                  <div className="text-2xl font-bold text-[var(--accent-brand)]">
                    {catalog.courses.length}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">Môn học chuyên ngành</div>
                </div>
                <div className="rounded-2xl bg-[var(--bg-page)] border border-[var(--border-subtle)] p-4">
                  <div className="text-2xl font-bold">{catalog.totalNotes}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">Bài học & Sổ tay</div>
                </div>
                <div className="rounded-2xl bg-[var(--bg-page)] border border-[var(--border-subtle)] p-4">
                  <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                    {CURATED_QUIZZES.length + catalog.totalPracticeCards}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">Bài tập tương tác</div>
                </div>
                <div className="rounded-2xl bg-[var(--bg-page)] border border-[var(--border-subtle)] p-4">
                  <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {totalCompletedCount}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">Bài bạn đã học xong</div>
                </div>
              </div>
            </div>
          </section>

          {/* Category filter */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                    categoryFilter === cat
                      ? 'bg-teal-700 text-white'
                      : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {cat === 'all' ? 'Tất cả lĩnh vực' : cat}
                </button>
              ))}
            </div>
            {catalog.excludedCategories.length > 0 && (
              <div className="text-xs text-[var(--text-muted)]">
                Đã lọc bỏ: {catalog.excludedCategories.join(', ')}
              </div>
            )}
          </div>

          {/* Course grid */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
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
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between shadow-xs hover:border-teal-500/50 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            ACCENT_BADGES[course.accent] || ACCENT_BADGES.teal
                          }`}
                        >
                          {course.category} · {course.code}
                        </span>
                        <span className="text-xs text-[var(--text-muted)] font-medium">
                          {course.noteCount} bài
                        </span>
                      </div>

                      <h2 className="text-lg font-bold mb-1.5">{course.title}</h2>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-4">
                        {course.description}
                      </p>

                      {/* Progress bar */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] mb-1">
                          <span>Tiến độ đọc: {doneInCourse}/{course.noteCount}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[var(--bg-muted)] overflow-hidden">
                          <div
                            className="h-full bg-teal-600 transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                      {firstNote && (
                        <button
                          onClick={() => navigateNote(course.id, firstNote.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-muted)] hover:bg-teal-600/15 hover:text-teal-700 dark:hover:text-teal-300 text-xs font-semibold cursor-pointer transition-colors"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Vào học lý thuyết
                        </button>
                      )}

                      {(quizCount > 0 || cardCount > 0) && (
                        <button
                          onClick={() => navigatePractice(course.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] hover:border-teal-500/50 text-xs font-semibold cursor-pointer transition-colors"
                        >
                          <Target className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
                          <span>
                            {best
                              ? `Quiz: ${best.score}/${best.total}`
                              : `Luyện tập (${quizCount + cardCount})`}
                          </span>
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
              className="fixed inset-0 top-15 z-30 bg-black/40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Left Course Sidebar */}
          <aside
            className={`${
              sidebarOpen ? 'fixed top-15 bottom-0 left-0 z-40 w-80 shadow-2xl pt-4' : 'hidden'
            } lg:block lg:w-76 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:bg-transparent overflow-y-auto max-h-[calc(100vh-3.75rem)] lg:sticky lg:top-15 p-4`}
          >
            {activeCourse && (
              <>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <button
                    onClick={navigateHome}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Tất cả môn học
                  </button>
                  <button
                    onClick={() => navigatePractice(activeCourse.id)}
                    className="text-xs font-semibold text-[var(--accent-brand)] hover:underline cursor-pointer"
                  >
                    Bài tập môn này
                  </button>
                </div>

                <div className="font-bold text-sm mb-3 px-1">{activeCourse.title}</div>

                <div className="space-y-4">
                  {groupedCourseNotes.map(([groupName, groupItems]) => (
                    <div key={groupName}>
                      {groupedCourseNotes.length > 1 && (
                        <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5 flex items-center gap-1.5">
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
                              className={`w-full text-left px-2.5 py-2 rounded-xl text-xs transition-colors flex items-start gap-2 cursor-pointer ${
                                isCurrent
                                  ? 'bg-teal-600/14 text-teal-800 dark:text-teal-200 font-semibold'
                                  : 'text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-main)]'
                              }`}
                            >
                              {done ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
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
              <div className="py-16 text-center text-sm text-[var(--text-muted)]">
                Đang tải bài học...
              </div>
            ) : noteError || !activeNote ? (
              <div className="py-16 text-center space-y-3">
                <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
                  {noteError || 'Không tìm thấy bài học.'}
                </p>
                <button
                  onClick={navigateHome}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-semibold cursor-pointer hover:bg-teal-600"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Quay lại trang chủ
                </button>
              </div>
            ) : (
              <div className="max-w-3xl mx-auto">
                {/* Meta bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full font-semibold bg-teal-600/12 text-teal-700 dark:text-teal-300">
                      {activeNote.courseTitle}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-muted)] text-[var(--text-muted)] font-medium">
                      {KIND_LABELS[activeNote.kind]}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      ~{activeNote.readMinutes} phút đọc
                    </span>
                  </div>

                  <button
                    onClick={() => toggleNoteDone(activeNote.courseId, activeNote.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                      isNoteDone(activeNote.courseId, activeNote.id)
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                        : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {isNoteDone(activeNote.courseId, activeNote.id) ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Đã học xong
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4" />
                        Đánh dấu đã học
                      </>
                    )}
                  </button>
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
                      className="text-left rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-teal-500/50 cursor-pointer transition-colors"
                    >
                      <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1 mb-1">
                        <ArrowLeft className="w-3 h-3" /> Bài trước
                      </div>
                      <div className="text-sm font-semibold line-clamp-1">{activeNote.prev.title}</div>
                    </button>
                  ) : (
                    <div />
                  )}

                  {activeNote.next && (
                    <button
                      onClick={() => navigateNote(activeNote.courseId, activeNote.next!.id)}
                      className="text-right rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-teal-500/50 cursor-pointer transition-colors"
                    >
                      <div className="text-[11px] text-[var(--text-muted)] flex items-center justify-end gap-1 mb-1">
                        Bài tiếp theo <ArrowRight className="w-3 h-3" />
                      </div>
                      <div className="text-sm font-semibold line-clamp-1">{activeNote.next.title}</div>
                    </button>
                  )}
                </div>
              </div>
            )}
          </main>

          {/* Right TOC Rail */}
          {activeNote && activeNote.headings.length > 0 && (
            <aside className="hidden xl:block w-64 shrink-0 p-5 sticky top-15 max-h-[calc(100vh-3.75rem)] overflow-y-auto">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                Trong bài này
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
                      className={`block text-[var(--text-muted)] hover:text-[var(--accent-brand)] leading-snug ${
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
