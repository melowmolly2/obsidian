import { useCallback, useEffect, useState } from 'react';

export type CardMastery = 'mastered' | 'review';

interface StudyState {
  dark: boolean;
  completedNotes: Record<string, boolean>;
  quizBestScores: Record<string, { score: number; total: number; updatedAt: string }>;
  cardStatus: Record<string, CardMastery>;
}

const STORAGE_KEY = 'uet_obsidian_study_hub_v1';
const SHARED_THEME_KEY = 'melowmolly_theme';

const DEFAULT_STATE: StudyState = {
  dark: true,
  completedNotes: {},
  quizBestScores: {},
  cardStatus: {},
};

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(() => {
    try {
      const sharedTheme = localStorage.getItem(SHARED_THEME_KEY);
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : { ...DEFAULT_STATE };
      if (sharedTheme === 'light' || sharedTheme === 'dark') {
        parsed.dark = sharedTheme === 'dark';
      }
      return parsed;
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    const theme = state.dark ? 'dark' : 'light';
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(SHARED_THEME_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (state.dark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [state]);

  const toggleDark = useCallback(() => {
    setState((s) => ({ ...s, dark: !s.dark }));
  }, []);

  const toggleNoteDone = useCallback((courseId: string, noteId: string) => {
    const key = `${courseId}/${noteId}`;
    setState((s) => ({
      ...s,
      completedNotes: {
        ...s.completedNotes,
        [key]: !s.completedNotes[key],
      },
    }));
  }, []);

  const isNoteDone = useCallback(
    (courseId: string, noteId: string) => Boolean(state.completedNotes[`${courseId}/${noteId}`]),
    [state.completedNotes]
  );

  const saveQuizScore = useCallback((courseId: string, score: number, total: number) => {
    setState((s) => {
      const prev = s.quizBestScores[courseId];
      if (prev && prev.score / prev.total > score / total) return s;
      return {
        ...s,
        quizBestScores: {
          ...s.quizBestScores,
          [courseId]: { score, total, updatedAt: new Date().toISOString() },
        },
      };
    });
  }, []);

  const setCardMastery = useCallback((cardId: string, status: CardMastery) => {
    setState((s) => ({
      ...s,
      cardStatus: {
        ...s.cardStatus,
        [cardId]: status,
      },
    }));
  }, []);

  return {
    dark: state.dark,
    completedNotes: state.completedNotes,
    quizBestScores: state.quizBestScores,
    cardStatus: state.cardStatus,
    toggleDark,
    toggleNoteDone,
    isNoteDone,
    saveQuizScore,
    setCardMastery,
  };
}
