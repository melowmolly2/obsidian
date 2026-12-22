import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Info,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { MermaidDiagram } from './MermaidDiagram';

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

function splitCallouts(markdown: string): Segment[] {
  const lines = markdown.split(/\r?\n/);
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

function MarkdownChunk({
  text,
  dark,
  onNavigateHref,
}: {
  text: string;
  dark: boolean;
  onNavigateHref?: (href: string) => void;
}) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeKatex]}
      components={{
        h1: ({ children }) => {
          const id = slugifyHeading(String(children));
          return <h1 id={id}>{children}</h1>;
        },
        h2: ({ children }) => {
          const id = slugifyHeading(String(children));
          return <h2 id={id}>{children}</h2>;
        },
        h3: ({ children }) => {
          const id = slugifyHeading(String(children));
          return <h3 id={id}>{children}</h3>;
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
        code: ({ className, children, ...props }) => {
          const match = /language-(\w+)/.exec(className || '');
          const lang = match?.[1]?.toLowerCase();
          const codeStr = String(children).replace(/\n$/, '');
          if (lang === 'mermaid') {
            return <MermaidDiagram chart={codeStr} dark={dark} />;
          }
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
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>
        {text}
      </ReactMarkdown>
    </span>
  );
}

export function ObsidianMarkdown({ content, dark, onNavigateHref }: ObsidianMarkdownProps) {
  const segments = splitCallouts(content);

  return (
    <div className="obsidian-prose">
      {segments.map((seg, idx) => {
        if (seg.type === 'markdown') {
          return (
            <MarkdownChunk
              key={idx}
              text={seg.text}
              dark={dark}
              onNavigateHref={onNavigateHref}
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
                <MarkdownChunk text={seg.body} dark={dark} onNavigateHref={onNavigateHref} />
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
              <MarkdownChunk text={seg.body} dark={dark} onNavigateHref={onNavigateHref} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
