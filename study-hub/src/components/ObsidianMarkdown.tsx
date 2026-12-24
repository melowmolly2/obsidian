import React, { Suspense, lazy, useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Database,
  HelpCircle,
  Info,
  Lightbulb,
  Sparkles,
  X,
} from 'lucide-react';

const MermaidDiagram = lazy(() =>
  import('./MermaidDiagram').then((m) => ({ default: m.MermaidDiagram }))
);

interface ObsidianMarkdownProps {
  content: string;
  dark: boolean;
  onNavigateHref?: (href: string) => void;
}

type Segment =
  | { type: 'markdown'; text: string }
  | {
      type: 'callout';
      kind: string;
      collapsible: boolean;
      defaultOpen: boolean;
      title: string;
      body: string;
    };

function extractNodeText(node: React.ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractNodeText).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractNodeText(node.props.children);
  }
  return '';
}

function slugifyHeading(raw: string): string {
  return raw
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

/**
 * Lightweight remark plugin to convert Obsidian ==highlighted text== into <mark>.
 * Automatically ignores fenced code blocks and inline code because it only transforms text nodes.
 */
function remarkObsidianHighlight() {
  type MdastNode = {
    type: string;
    value?: string;
    children?: MdastNode[];
    data?: Record<string, unknown>;
  };

  const transformNode = (node: MdastNode) => {
    if (!node.children || node.type === 'code' || node.type === 'inlineCode') return;
    const nextChildren: MdastNode[] = [];
    for (const child of node.children) {
      if (child.type === 'text' && child.value && child.value.includes('==')) {
        const parts = child.value.split(/(==[^=\n]+==)/g);
        for (const part of parts) {
          if (!part) continue;
          if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
            nextChildren.push({
              type: 'obsidianHighlight',
              data: {
                hName: 'mark',
                hProperties: { className: 'obsidian-highlight' },
              },
              children: [{ type: 'text', value: part.slice(2, -2) }],
            });
          } else {
            nextChildren.push({ type: 'text', value: part });
          }
        }
      } else {
        transformNode(child);
        nextChildren.push(child);
      }
    }
    node.children = nextChildren;
  };

  return (tree: MdastNode) => {
    transformNode(tree);
  };
}

function stripHtmlComments(markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  const out: string[] = [];
  let inFence = false;
  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (!inFence) {
      const cleaned = line.replace(/<!--[\s\S]*?-->/g, '');
      if (cleaned.trim() === '' && line.trim() !== '') continue;
      out.push(cleaned);
    } else {
      out.push(line);
    }
  }
  return out.join('\n');
}

function extractYouTubeEmbedUrl(src?: string): string | null {
  if (!src) return null;
  try {
    const url = new URL(src);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    let videoId: string | null = null;
    if (host === 'youtu.be') {
      videoId = url.pathname.split('/').filter(Boolean)[0] || null;
    } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') {
        videoId = url.searchParams.get('v');
      } else if (url.pathname.startsWith('/embed/') || url.pathname.startsWith('/shorts/')) {
        videoId = url.pathname.split('/').filter(Boolean)[1] || null;
      }
    }
    if (!videoId || !/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) return null;
    const startRaw = url.searchParams.get('start') || url.searchParams.get('t');
    const startSec = startRaw ? parseInt(startRaw.replace(/s$/i, ''), 10) : NaN;
    const params = !Number.isNaN(startSec) && startSec > 0 ? `?start=${startSec}` : '';
    return `https://www.youtube.com/embed/${videoId}${params}`;
  } catch {
    return null;
  }
}

function splitCallouts(markdown: string): Segment[] {
  const lines = stripHtmlComments(markdown).split(/\r?\n/);
  const segments: Segment[] = [];
  let buffer: string[] = [];
  let inFence = false;

  const flushBuffer = () => {
    const joined = buffer.join('\n').trim();
    if (joined) segments.push({ type: 'markdown', text: joined });
    buffer = [];
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (trimmed.startsWith('```')) {
      inFence = !inFence;
      buffer.push(line);
      i++;
      continue;
    }

    if (!inFence) {
      const m = line.match(/^>\s*\[!([a-zA-Z0-9_-]+)\]([+-])?\s*(.*)$/);
      if (m) {
        flushBuffer();
        const kind = m[1].toLowerCase();
        const fold = m[2];
        const title = m[3]?.trim() || kind.toUpperCase();
        const bodyLines: string[] = [];
        i++;
        while (i < lines.length && lines[i].trimStart().startsWith('>')) {
          bodyLines.push(lines[i].replace(/^\s*>\s?/, ''));
          i++;
        }
        segments.push({
          type: 'callout',
          kind,
          collapsible: fold === '-' || fold === '+',
          defaultOpen: fold !== '-',
          title,
          body: bodyLines.join('\n').trim(),
        });
        continue;
      }
    }

    buffer.push(line);
    i++;
  }
  flushBuffer();
  return segments;
}

const CALLOUT_STYLES: Record<
  string,
  { border: string; bg: string; titleColor: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  abstract: {
    border: 'border-teal-500/40',
    bg: 'bg-teal-500/8',
    titleColor: 'text-teal-700 dark:text-teal-300',
    Icon: BookOpen,
  },
  important: {
    border: 'border-indigo-500/40',
    bg: 'bg-indigo-500/8',
    titleColor: 'text-indigo-700 dark:text-indigo-300',
    Icon: Sparkles,
  },
  tip: {
    border: 'border-emerald-500/40',
    bg: 'bg-emerald-500/8',
    titleColor: 'text-emerald-700 dark:text-emerald-300',
    Icon: Lightbulb,
  },
  hint: {
    border: 'border-teal-500/40',
    bg: 'bg-teal-500/8',
    titleColor: 'text-teal-700 dark:text-teal-300',
    Icon: Lightbulb,
  },
  success: {
    border: 'border-emerald-600/40',
    bg: 'bg-emerald-500/10',
    titleColor: 'text-emerald-700 dark:text-emerald-300',
    Icon: CheckCircle2,
  },
  warning: {
    border: 'border-amber-500/50',
    bg: 'bg-amber-500/10',
    titleColor: 'text-amber-700 dark:text-amber-300',
    Icon: AlertTriangle,
  },
  question: {
    border: 'border-sky-500/40',
    bg: 'bg-sky-500/8',
    titleColor: 'text-sky-700 dark:text-sky-300',
    Icon: HelpCircle,
  },
  example: {
    border: 'border-violet-500/40',
    bg: 'bg-violet-500/8',
    titleColor: 'text-violet-700 dark:text-violet-300',
    Icon: Sparkles,
  },
  note: {
    border: 'border-slate-400/40',
    bg: 'bg-slate-500/8',
    titleColor: 'text-slate-700 dark:text-slate-300',
    Icon: Info,
  },
};

const REMARK_PLUGINS = [remarkGfm, remarkMath, remarkObsidianHighlight];
const REHYPE_PLUGINS = [rehypeKatex];

function MarkdownChunk({
  text,
  dark,
  onNavigateHref,
  onPreviewImage,
}: {
  text: string;
  dark: boolean;
  onNavigateHref?: (href: string) => void;
  onPreviewImage?: (img: { src: string; alt: string }) => void;
}) {
  return (
    <ReactMarkdown
      remarkPlugins={REMARK_PLUGINS}
      rehypePlugins={REHYPE_PLUGINS}
      components={{
        h1: ({ children }) => {
          const id = slugifyHeading(extractNodeText(children));
          return <h1 id={id}>{children}</h1>;
        },
        h2: ({ children }) => {
          const id = slugifyHeading(extractNodeText(children));
          return <h2 id={id}>{children}</h2>;
        },
        h3: ({ children }) => {
          const id = slugifyHeading(extractNodeText(children));
          return <h3 id={id}>{children}</h3>;
        },
        img: ({ src, alt }) => {
          const embedUrl = extractYouTubeEmbedUrl(src);
          if (embedUrl) {
            return (
              <span className="my-3 block aspect-video w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-black">
                <iframe
                  src={embedUrl}
                  title={alt || 'YouTube video'}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  loading="lazy"
                />
              </span>
            );
          }
          return (
            <img
              src={src}
              alt={alt || ''}
              className="my-3 max-w-full rounded-lg border border-[var(--border-subtle)] cursor-zoom-in hover:opacity-95 transition-opacity"
              loading="lazy"
              onClick={() => src && onPreviewImage?.({ src, alt: alt || '' })}
            />
          );
        },
        a: ({ href, children }) => {
          const isInternal = href?.startsWith('#/note/');
          return (
            <a
              href={href}
              onClick={(e) => {
                if (isInternal && href && onNavigateHref) {
                  e.preventDefault();
                  onNavigateHref(href);
                }
              }}
              target={isInternal ? undefined : '_blank'}
              rel={isInternal ? undefined : 'noreferrer'}
            >
              {children}
            </a>
          );
        },
        pre: ({ children }) => {
          const child = React.Children.only(children) as React.ReactElement<{
            className?: string;
            children?: React.ReactNode;
          }>;
          const cls = child?.props?.className || '';
          const lang = /language-(\w+)/.exec(cls)?.[1]?.toLowerCase();
          const codeStr = String(child?.props?.children ?? '').replace(/\n$/, '');

          if (lang === 'mermaid') {
            return (
              <Suspense
                fallback={
                  <div className="my-5 p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs text-[var(--text-muted)] text-center">
                    Đang vẽ sơ đồ Mermaid...
                  </div>
                }
              >
                <MermaidDiagram chart={codeStr} dark={dark} />
              </Suspense>
            );
          }

          if (lang === 'dataview' || lang === 'dataviewjs') {
            return (
              <details className="my-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 px-4 py-2.5 text-xs text-[var(--text-muted)]">
                <summary className="cursor-pointer list-none flex items-center justify-between font-medium">
                  <span className="flex items-center gap-2">
                    <Database className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
                    Khối truy vấn động Obsidian ({lang}) — chỉ tự chạy trong ứng dụng Obsidian
                  </span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </summary>
                <pre className="mt-2.5 mb-0 text-[11px]">{codeStr}</pre>
              </details>
            );
          }

          return <pre>{children}</pre>;
        },
        code: ({ className, children, ...props }) => {
          if (!className) {
            return <code {...props}>{children}</code>;
          }
          return (
            <code className={className} {...props}>
              {children}
            </code>
          );
        },
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

function InlineMarkdown({ text }: { text: string }) {
  return (
    <span className="[&_p]:inline [&_p]:m-0">
      <ReactMarkdown remarkPlugins={REMARK_PLUGINS} rehypePlugins={REHYPE_PLUGINS}>
        {text}
      </ReactMarkdown>
    </span>
  );
}

export function ObsidianMarkdown({ content, dark, onNavigateHref }: ObsidianMarkdownProps) {
  const segments = splitCallouts(content);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <>
      <div className="obsidian-prose">
        {segments.map((seg, idx) => {
          if (seg.type === 'markdown') {
            return (
              <MarkdownChunk
                key={idx}
                text={seg.text}
                dark={dark}
                onNavigateHref={onNavigateHref}
                onPreviewImage={setLightbox}
              />
            );
          }

          const style = CALLOUT_STYLES[seg.kind] || CALLOUT_STYLES.note;
          const Icon = style.Icon;

          if (seg.collapsible) {
            return (
              <details
                key={idx}
                open={seg.defaultOpen}
                className={`my-4 rounded-xl border ${style.border} ${style.bg} px-4 py-3 group`}
              >
                <summary
                  className={`cursor-pointer list-none flex items-center justify-between font-semibold text-sm ${style.titleColor}`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="w-4 h-4 shrink-0" />
                    <InlineMarkdown text={seg.title} />
                  </span>
                  <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-3 pt-2 border-t border-[var(--border-subtle)] text-[0.95rem]">
                  <MarkdownChunk
                    text={seg.body}
                    dark={dark}
                    onNavigateHref={onNavigateHref}
                    onPreviewImage={setLightbox}
                  />
                </div>
              </details>
            );
          }

          return (
            <div
              key={idx}
              className={`my-4 rounded-xl border ${style.border} ${style.bg} px-4 py-3.5`}
            >
              <div className={`flex items-center gap-2 font-semibold text-sm mb-1.5 ${style.titleColor}`}>
                <Icon className="w-4 h-4 shrink-0" />
                <InlineMarkdown text={seg.title} />
              </div>
              <div className="text-[0.95rem]">
                <MarkdownChunk
                  text={seg.body}
                  dark={dark}
                  onNavigateHref={onNavigateHref}
                  onPreviewImage={setLightbox}
                />
              </div>
            </div>
          );
        })}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="fixed top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
            aria-label="Đóng ảnh phóng to"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[90vh] max-w-[92vw] rounded-xl shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
