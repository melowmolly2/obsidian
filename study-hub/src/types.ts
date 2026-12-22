export interface HeadingItem {
  level: number;
  text: string;
  id: string;
}

export interface NoteSummary {
  id: string;
  courseId: string;
  group: string;
  title: string;
  kind: 'moc' | 'lesson' | 'practice' | 'cheatsheet';
  tags: string[];
  readMinutes: number;
  snippet: string;
}

export interface NoteDetail {
  id: string;
  courseId: string;
  courseTitle: string;
  group: string;
  title: string;
  filename: string;
  kind: 'moc' | 'lesson' | 'practice' | 'cheatsheet';
  tags: string[];
  headings: HeadingItem[];
  wordCount: number;
  readMinutes: number;
  prev: { id: string; title: string } | null;
  next: { id: string; title: string } | null;
  body: string;
}

export interface CourseInfo {
  id: string;
  title: string;
  code: string;
  category: string;
  accent: string;
  description: string;
  noteCount: number;
  notes: NoteSummary[];
}

export interface VaultCatalog {
  generatedAt: string;
  excludedCategories: string[];
  totalNotes: number;
  totalPracticeCards: number;
  courses: CourseInfo[];
}

export interface VaultPracticeCard {
  id: string;
  courseId: string;
  noteId: string;
  sourceTitle: string;
  title: string;
  prompt: string;
  answer: string;
  hasAnswer: boolean;
}

export interface QuizQuestion {
  id: string;
  courseId: string;
  topic: string;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Vận dụng';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
