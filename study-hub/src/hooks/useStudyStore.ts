import { useCallback, useEffect, useState } from 'react';

export type CardMastery = 'mastered' | 'review';

interface StudyState {
  dark: boolean;
  completedNotes: Record<string, boolean>;
  quizBestScores: Record<string, { score: number; total: number; updatedAt: string }>;
  cardStatus: Record<string, CardMastery>;
}

const STORAGE_KEY = 'uet_obsidian_study_hub_v1';

const DEFAULT_STATE: StudyState = {
  dark: false,
  completedNotes: {},
  quizBestScores: {},
  cardStatus: {},
};

export function useStudyStore() {
  const [state, setState] = useState<StudyState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
    const root = document.documentElement;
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
