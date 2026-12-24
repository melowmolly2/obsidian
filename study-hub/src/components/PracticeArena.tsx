import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Filter,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { CourseInfo, QuizQuestion, VaultPracticeCard } from '../types';
import type { CardMastery } from '../hooks/useStudyStore';
import { CURATED_QUIZZES } from '../data/quizzes';
import { ObsidianMarkdown } from './ObsidianMarkdown';

interface PracticeArenaProps {
  courses: CourseInfo[];
  vaultCards: VaultPracticeCard[];
  initialCourseId: string;
  dark: boolean;
  cardStatus: Record<string, CardMastery>;
  onSetCardMastery: (cardId: string, status: CardMastery) => void;
  onSaveQuizScore: (courseId: string, score: number, total: number) => void;
  onOpenNote: (courseId: string, noteId: string) => void;
  onBackHome: () => void;
}

export function PracticeArena({
  courses,
  vaultCards,
  initialCourseId,
  dark,
  cardStatus,
  onSetCardMastery,
  onSaveQuizScore,
  onOpenNote,
  onBackHome,
}: PracticeArenaProps) {
  const [selectedCourse, setSelectedCourse] = useState<string>(initialCourseId || 'all');
  const [mode, setMode] = useState<'mcq' | 'vault'>('mcq');

  // MCQ state
  const [mcqDifficulty, setMcqDifficulty] = useState<string>('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [onlyWrongMode, setOnlyWrongMode] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(true);

  // Vault self-test cards state
  const [cardFilter, setCardFilter] = useState<'all' | 'unseen' | 'review' | 'mastered'>('all');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [scratchpads, setScratchpads] = useState<Record<string, string>>({});
  const [visibleLimit, setVisibleLimit] = useState<number>(24);

  useEffect(() => {
    const nextCourse = initialCourseId || 'all';
    setSelectedCourse(nextCourse);
    if (nextCourse !== 'all') {
      const hasMcq = CURATED_QUIZZES.some((q) => q.courseId === nextCourse);
      const hasVault = vaultCards.some((c) => c.courseId === nextCourse);
      if (!hasMcq && hasVault) setMode('vault');
    }
  }, [initialCourseId, vaultCards]);

  useEffect(() => {
    if (selectedCourse !== 'all' && mode === 'mcq') {
      const hasMcq = CURATED_QUIZZES.some((q) => q.courseId === selectedCourse);
      const hasVault = vaultCards.some((c) => c.courseId === selectedCourse);
      if (!hasMcq && hasVault) setMode('vault');
    }
  }, [selectedCourse, vaultCards, mode]);

  useEffect(() => {
    setVisibleLimit(24);
  }, [selectedCourse, cardFilter]);

  useEffect(() => {
    if (!timerRunning || mode !== 'mcq') return;
    const t = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [timerRunning, mode]);

  const courseCounts = useMemo(() => {
    const map: Record<string, { mcq: number; vault: number }> = {};
    for (const c of courses) map[c.id] = { mcq: 0, vault: 0 };
    for (const q of CURATED_QUIZZES) {
      if (!map[q.courseId]) map[q.courseId] = { mcq: 0, vault: 0 };
      map[q.courseId].mcq++;
    }
    for (const v of vaultCards) {
      if (!map[v.courseId]) map[v.courseId] = { mcq: 0, vault: 0 };
      map[v.courseId].vault++;
    }
    return map;
  }, [courses, vaultCards]);

  const interleaveByCourse = <T extends { courseId: string }>(items: T[]): T[] => {
    const buckets = new Map<string, T[]>();
    for (const item of items) {
      const list = buckets.get(item.courseId);
      if (list) list.push(item);
      else buckets.set(item.courseId, [item]);
    }
    const orderedKeys = courses.map((c) => c.id).filter((id) => buckets.has(id));
    for (const k of buckets.keys()) {
      if (!orderedKeys.includes(k)) orderedKeys.push(k);
    }
    const result: T[] = [];
    let idx = 0;
    let added = true;
    while (added) {
      added = false;
      for (const k of orderedKeys) {
        const list = buckets.get(k)!;
        if (idx < list.length) {
          result.push(list[idx]);
          added = true;
        }
      }
      idx++;
    }
    return result;
  };

  const filteredQuizzes: QuizQuestion[] = useMemo(() => {
    const list = CURATED_QUIZZES.filter((q) => {
      if (selectedCourse !== 'all' && q.courseId !== selectedCourse) return false;
      if (mcqDifficulty !== 'all' && q.difficulty !== mcqDifficulty) return false;
      if (onlyWrongMode) {
        const picked = answers[q.id];
        return picked !== undefined && picked !== q.correctIndex;
      }
      return true;
    });
    return selectedCourse === 'all' ? interleaveByCourse(list) : list;
  }, [selectedCourse, mcqDifficulty, onlyWrongMode, answers, courses]);

  const mcqStats = useMemo(() => {
    const base = CURATED_QUIZZES.filter(
      (q) =>
        (selectedCourse === 'all' || q.courseId === selectedCourse) &&
        (mcqDifficulty === 'all' || q.difficulty === mcqDifficulty)
    );
    let answered = 0;
    let correct = 0;
    for (const q of base) {
      if (answers[q.id] !== undefined) {
        answered++;
        if (answers[q.id] === q.correctIndex) correct++;
      }
    }
    return { total: base.length, answered, correct };
  }, [selectedCourse, mcqDifficulty, answers]);

  useEffect(() => {
    if (mcqStats.total > 0 && mcqStats.answered === mcqStats.total) {
      setTimerRunning(false);
      onSaveQuizScore(selectedCourse, mcqStats.correct, mcqStats.total);
    }
  }, [mcqStats, selectedCourse, onSaveQuizScore]);

  const filteredVaultCards = useMemo(() => {
    const list = vaultCards.filter((c) => {
      if (selectedCourse !== 'all' && c.courseId !== selectedCourse) return false;
      const st = cardStatus[c.id];
      if (cardFilter === 'unseen') return !st;
      if (cardFilter === 'review') return st === 'review';
      if (cardFilter === 'mastered') return st === 'mastered';
      return true;
    });
    return selectedCourse === 'all' ? interleaveByCourse(list) : list;
  }, [vaultCards, selectedCourse, cardFilter, cardStatus, courses]);

  const courseNameMap = useMemo(() => {
    const m: Record<string, string> = {};
    for (const c of courses) m[c.id] = c.title;
    return m;
  }, [courses]);

  const resetMcq = () => {
    const next = { ...answers };
    for (const q of filteredQuizzes) delete next[q.id];
    setAnswers(next);
    setOnlyWrongMode(false);
    setElapsedSec(0);
    setTimerRunning(true);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại Danh sách môn học
        </button>

        <div className="flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-[var(--bg-muted)] text-[var(--text-muted)]">
          <Clock className="w-3.5 h-3.5" />
          <span>Thời gian phiên: {formatTime(elapsedSec)}</span>
        </div>
      </div>

      {/* Header */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 mb-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-brand)] mb-1.5">
              <Target className="w-4 h-4" />
              Chế độ Luyện tập Tương tác
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold">
              {selectedCourse === 'all'
                ? 'Tổng hợp tất cả các môn học'
                : courseNameMap[selectedCourse] || 'Luyện tập'}
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Làm trắc nghiệm chấm điểm tức thì hoặc tự giải thẻ bài tập tự luận trích xuất trực tiếp từ vault Obsidian.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <select
              value={selectedCourse}
              onChange={(e) => {
                setSelectedCourse(e.target.value);
                setOnlyWrongMode(false);
              }}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/40"
            >
              <option value="all">
                Tất cả môn học ({CURATED_QUIZZES.length} MCQ · {vaultCards.length} thẻ)
              </option>
              {courses.map((c) => {
                const cnt = courseCounts[c.id] || { mcq: 0, vault: 0 };
                return (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.code}) — {cnt.mcq} MCQ · {cnt.vault} thẻ
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2 mt-5 pt-5 border-t border-[var(--border-subtle)]">
          <button
            onClick={() => setMode('mcq')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer inline-flex items-center gap-2 ${
              mode === 'mcq'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-xs'
                : 'bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Trắc nghiệm chấm điểm ({CURATED_QUIZZES.filter((q) => selectedCourse === 'all' || q.courseId === selectedCourse).length})
          </button>

          <button
            onClick={() => setMode('vault')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer inline-flex items-center gap-2 ${
              mode === 'vault'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-xs'
                : 'bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Bài tập tự luận từ Vault ({vaultCards.filter((c) => selectedCourse === 'all' || c.courseId === selectedCourse).length})
          </button>
        </div>
      </div>

      {/* MODE 1: INTERACTIVE MCQ QUIZ */}
      {mode === 'mcq' && (
        <div className="space-y-5">
          {/* Scoreboard + Filters */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span className="text-sm font-semibold">
                  Điểm: <span className="text-[var(--accent-brand)]">{mcqStats.correct}</span> / {mcqStats.total}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  (Đã trả lời {mcqStats.answered}/{mcqStats.total})
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-[var(--text-muted)]" />
                {['all', 'Cơ bản', 'Trung bình', 'Vận dụng'].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setMcqDifficulty(lvl)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      mcqDifficulty === lvl
                        ? 'bg-teal-600/15 text-teal-700 dark:text-teal-300 border border-teal-500/30'
                        : 'bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    {lvl === 'all' ? 'Mọi mức độ' : lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setOnlyWrongMode((v) => !v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-colors ${
                  onlyWrongMode
                    ? 'bg-rose-500/15 border-rose-500/40 text-rose-600 dark:text-rose-300'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                Chỉ lọc câu sai
              </button>
              <button
                onClick={resetMcq}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] hover:bg-[var(--bg-muted)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Làm lại
              </button>
            </div>
          </div>

          {filteredQuizzes.length === 0 ? (
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center text-[var(--text-muted)]">
              <HelpCircle className="w-8 h-8 mx-auto mb-2 opacity-60" />
              <p className="font-medium">
                {onlyWrongMode
                  ? 'Bạn chưa có câu trả lời sai nào trong bộ lọc này!'
                  : 'Chưa có câu trắc nghiệm cho bộ lọc hiện tại — hãy thử chuyển sang tab "Bài tập tự luận từ Vault".'}
              </p>
            </div>
          ) : (
            filteredQuizzes.map((q, index) => {
              const picked = answers[q.id];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-0.5 rounded-full font-semibold bg-teal-600/12 text-teal-700 dark:text-teal-300">
                        Câu {index + 1}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-muted)] text-[var(--text-muted)] font-medium">
                        {courseNameMap[q.courseId]} · {q.topic}
                      </span>
                    </div>
                    <span className="text-xs font-medium px-2.5 py-0.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)]">
                      {q.difficulty}
                    </span>
                  </div>

                  <div className="mb-4">
                    <ObsidianMarkdown content={q.question} dark={dark} />
                  </div>

                  <div className="grid gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const letter = String.fromCharCode(65 + optIdx);
                      const isThisPicked = picked === optIdx;
                      const isThisRight = q.correctIndex === optIdx;

                      let btnStyle =
                        'border-[var(--border-subtle)] bg-[var(--bg-page)] hover:border-teal-500/60';
                      if (isAnswered) {
                        if (isThisRight) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-500/12 text-emerald-900 dark:text-emerald-100';
                        } else if (isThisPicked && !isThisRight) {
                          btnStyle =
                            'border-rose-500 bg-rose-500/12 text-rose-900 dark:text-rose-100';
                        } else {
                          btnStyle = 'border-[var(--border-subtle)] opacity-65';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`w-full text-left rounded-xl border px-4 py-3 transition-all flex items-start gap-3 ${btnStyle} ${
                            isAnswered ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span className="w-6 h-6 rounded-md bg-[var(--bg-muted)] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {letter}
                          </span>
                          <div className="flex-1 text-sm [&_.obsidian-prose_p]:my-0">
                            <ObsidianMarkdown content={opt} dark={dark} />
                          </div>
                          {isAnswered && isThisRight && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                          {isAnswered && isThisPicked && !isThisRight && (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-4 rounded-xl border p-4 text-sm ${
                        isCorrect
                          ? 'border-emerald-500/40 bg-emerald-500/8'
                          : 'border-amber-500/40 bg-amber-500/8'
                      }`}
                    >
                      <div className="font-semibold mb-1 flex items-center gap-1.5">
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Chính xác!</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-rose-600" />
                            <span>
                              Chưa đúng — Đáp án đúng là {String.fromCharCode(65 + q.correctIndex)}
                            </span>
                          </>
                        )}
                      </div>
                      <div className="[&_.obsidian-prose_p]:my-1">
                        <ObsidianMarkdown content={q.explanation} dark={dark} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* MODE 2: VAULT ESSAY & SELF-CHECK PRACTICE CARDS */}
      {mode === 'vault' && (
        <div className="space-y-5">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              {(
                [
                  ['all', 'Tất cả thẻ'],
                  ['unseen', 'Chưa đánh dấu'],
                  ['review', 'Cần ôn lại'],
                  ['mastered', 'Đã làm vững'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setCardFilter(key)}
                  className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                    cardFilter === key
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'bg-[var(--bg-muted)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="text-xs text-[var(--text-muted)]">
              Hiển thị {filteredVaultCards.length} bài tập trích xuất từ Obsidian
            </span>
          </div>

          {filteredVaultCards.length === 0 ? (
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center text-[var(--text-muted)]">
              Không có thẻ bài tập nào khớp bộ lọc. Hãy chọn môn học hoặc bộ lọc khác!
            </div>
          ) : (
            <>
              {filteredVaultCards.slice(0, visibleLimit).map((card) => {
                const isRevealed = Boolean(revealedIds[card.id]);
                const mastery = cardStatus[card.id];

                return (
                  <div
                    key={card.id}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="px-2.5 py-0.5 rounded-full font-semibold bg-teal-600/12 text-teal-700 dark:text-teal-300">
                          {courseNameMap[card.courseId]}
                        </span>
                        <button
                          onClick={() => onOpenNote(card.courseId, card.noteId)}
                          className="text-[var(--text-muted)] hover:text-[var(--accent-brand)] underline underline-offset-2 cursor-pointer"
                        >
                          Nguồn: {card.sourceTitle.replace(/[`$]/g, '')}
                        </button>
                      </div>

                    {mastery && (
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          mastery === 'mastered'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {mastery === 'mastered' ? 'Đã vững' : 'Cần ôn lại'}
                      </span>
                    )}
                  </div>

                  <div className="mb-2 text-base font-bold [&_.obsidian-prose_p]:m-0 [&_.obsidian-prose]:text-base [&_.obsidian-prose]:font-bold">
                    <ObsidianMarkdown content={card.title} dark={dark} />
                  </div>
                  <div className="mb-4">
                    <ObsidianMarkdown
                      content={card.prompt}
                      dark={dark}
                      onNavigateHref={(href) => {
                        const parts = href.replace('#/note/', '').split('/');
                        if (parts.length === 2) onOpenNote(parts[0], parts[1]);
                      }}
                    />
                  </div>

                  <textarea
                    value={scratchpads[card.id] || ''}
                    onChange={(e) =>
                      setScratchpads((prev) => ({ ...prev, [card.id]: e.target.value }))
                    }
                    rows={2}
                    placeholder="Ghi nhanh hướng giải / đáp số nháp của bạn trước khi xem đáp án..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-teal-500/35"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={() =>
                        setRevealedIds((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
                      }
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-muted)] hover:bg-teal-600/15 hover:text-teal-700 dark:hover:text-teal-300 transition-colors cursor-pointer"
                    >
                      {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      {isRevealed ? 'Ẩn lời giải' : card.hasAnswer ? 'Xem Đáp án chi tiết' : 'Xem Gợi ý tra cứu'}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSetCardMastery(card.id, 'review')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                          mastery === 'review'
                            ? 'bg-amber-500/18 border-amber-500/50 text-amber-700 dark:text-amber-300'
                            : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        Cần ôn lại
                      </button>
                      <button
                        onClick={() => onSetCardMastery(card.id, 'mastered')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                          mastery === 'mastered'
                            ? 'bg-emerald-500/18 border-emerald-500/50 text-emerald-700 dark:text-emerald-300'
                            : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        Đã làm vững
                      </button>
                    </div>
                  </div>

                  {isRevealed && (
                    <div className="mt-4 rounded-xl border border-emerald-500/35 bg-emerald-500/8 p-4">
                      <ObsidianMarkdown
                        content={card.answer}
                        dark={dark}
                        onNavigateHref={(href) => {
                          const parts = href.replace('#/note/', '').split('/');
                          if (parts.length === 2) onOpenNote(parts[0], parts[1]);
                        }}
                      />
                    </div>
                  )}
                </div>
                );
              })}

              {filteredVaultCards.length > visibleLimit && (
                <div className="pt-2 text-center">
                  <button
                    onClick={() => setVisibleLimit((v) => v + 24)}
                    className="px-5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-teal-500/50 text-sm font-semibold cursor-pointer transition-colors"
                  >
                    Xem thêm {Math.min(24, filteredVaultCards.length - visibleLimit)} thẻ bài tập (còn{' '}
                    {filteredVaultCards.length - visibleLimit})
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
