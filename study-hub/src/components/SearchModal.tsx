import { useEffect, useMemo, useRef, useState } from 'react';
import { FileText, Search, X } from 'lucide-react';
import type { CourseInfo, NoteSummary } from '../types';

interface SearchModalProps {
  open: boolean;
  courses: CourseInfo[];
  onClose: () => void;
  onSelectNote: (courseId: string, noteId: string) => void;
}

export function SearchModal({ open, courses, onClose, onSelectNote }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const allItems = useMemo(() => {
    const out: Array<{ courseTitle: string; note: NoteSummary }> = [];
    for (const c of courses) {
      for (const n of c.notes) out.push({ courseTitle: c.title, note: n });
    }
    return out;
  }, [courses]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems
      .filter(({ courseTitle, note }) => {
        const haystack = `${note.title} ${courseTitle} ${note.tags.join(' ')} ${note.snippet}`.toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 20);
  }, [query, allItems]);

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
            placeholder="Tìm bài học, định lý, công thức hoặc thẻ tag trong toàn vault..."
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-[var(--bg-muted)] text-[var(--text-muted)] cursor-pointer"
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
            results.map(({ courseTitle, note }) => (
              <button
                key={`${note.courseId}/${note.id}`}
                onClick={() => {
                  onSelectNote(note.courseId, note.id);
                  onClose();
                }}
                className="w-full text-left px-4 py-3 hover:bg-[var(--bg-muted)] transition-colors cursor-pointer flex items-start gap-3"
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
