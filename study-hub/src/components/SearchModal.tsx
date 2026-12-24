import { useEffect, useMemo, useRef, useState } from 'react';
import { FileText, Search, X } from 'lucide-react';
import type { CourseInfo, NoteSummary } from '../types';

interface SearchModalProps {
  open: boolean;
  courses: CourseInfo[];
  onClose: () => void;
  onSelectNote: (courseId: string, noteId: string) => void;
}

function normalizeVietnamese(str: string): string {
  return str
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function SearchModal({ open, courses, onClose, onSelectNote }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const allItems = useMemo(() => {
    const out: Array<{ courseTitle: string; note: NoteSummary; searchKey: string }> = [];
    for (const c of courses) {
      for (const n of c.notes) {
        const raw = `${n.title} ${c.title} ${n.tags.join(' ')} ${n.snippet}`;
        out.push({ courseTitle: c.title, note: n, searchKey: normalizeVietnamese(raw) });
      }
    }
    return out;
  }, [courses]);

  const results = useMemo(() => {
    const q = normalizeVietnamese(query.trim());
    if (!q) return allItems.slice(0, 12);
    const tokens = q.split(/\s+/).filter(Boolean);
    return allItems
      .filter(({ searchKey }) => tokens.every((t) => searchKey.includes(t)))
      .slice(0, 20);
  }, [query, allItems]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const picked = results[activeIndex].note;
        onSelectNote(picked.courseId, picked.id);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, onClose, onSelectNote]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-16 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
          <Search className="w-5 h-5 text-[var(--text-muted)] shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài học, định lý, công thức (hỗ trợ gõ không dấu)..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <kbd className="hidden sm:inline px-1.5 py-0.5 rounded bg-[var(--bg-muted)] text-[10px] font-mono text-[var(--text-muted)]">
            ESC
          </kbd>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-[var(--bg-muted)] text-[var(--text-muted)] cursor-pointer"
            aria-label="Đóng tìm kiếm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[var(--border-subtle)]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[var(--text-muted)]">
              Không tìm thấy ghi chú phù hợp với "{query}".
            </div>
          ) : (
            results.map(({ courseTitle, note }, idx) => (
              <button
                key={`${note.courseId}/${note.id}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  onSelectNote(note.courseId, note.id);
                  onClose();
                }}
                className={`w-full text-left px-4 py-3 transition-colors cursor-pointer flex items-start gap-3 ${
                  idx === activeIndex ? 'bg-[var(--bg-muted)]' : 'hover:bg-[var(--bg-muted)]'
                }`}
              >
                <FileText className="w-4 h-4 text-[var(--accent-brand)] shrink-0 mt-1" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">{note.title}</div>
                  <div className="text-xs text-[var(--accent-brand)] font-medium mb-0.5">
                    {courseTitle} · {note.readMinutes} phút đọc
                  </div>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-1">{note.snippet}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
