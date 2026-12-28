import { useMemo, useState } from 'react';
import { Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { MetricTile } from './labUtils';

interface FD {
  lhs: string[];
  rhs: string[];
}

const PRESETS = [
  {
    label: 'Đề chuẩn 2NF → 3NF',
    attrs: 'A, B, C, D, E',
    fds: 'AB -> C\nC -> D\nD -> E',
  },
  {
    label: 'Vi phạm 2NF (phụ thuộc bộ phận)',
    attrs: 'A, B, C, D',
    fds: 'AB -> C\nA -> D',
  },
  {
    label: 'Đạt 3NF nhưng vi phạm BCNF',
    attrs: 'A, B, C',
    fds: 'AB -> C\nC -> B',
  },
  {
    label: 'Đạt chuẩn BCNF',
    attrs: 'A, B, C, D',
    fds: 'A -> B\nA -> C\nA -> D',
  },
];

function parseAttrs(raw: string): string[] {
  const tokens = raw
    .toUpperCase()
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return Array.from(new Set(tokens));
}

function parseFDs(raw: string): FD[] {
  const out: FD[] = [];
  for (const line of raw.split('\n')) {
    const clean = line.trim().toUpperCase();
    if (!clean) continue;
    const parts = clean.split(/->|→/);
    if (parts.length !== 2) continue;
    const lhs = Array.from(new Set(parts[0].replace(/[^A-Z0-9]/g, '').split('').filter(Boolean)));
    const rhs = Array.from(new Set(parts[1].replace(/[^A-Z0-9]/g, '').split('').filter(Boolean)));
    if (lhs.length && rhs.length) out.push({ lhs, rhs });
  }
  return out;
}

function computeClosure(seed: string[], fds: FD[]): { closure: Set<string>; steps: string[] } {
  const res = new Set(seed);
  const steps: string[] = [`Khởi tạo: { ${Array.from(res).sort().join(', ')} }`];
  let changed = true;
  while (changed) {
    changed = false;
    for (const fd of fds) {
      if (fd.lhs.every((a) => res.has(a))) {
        const added: string[] = [];
        for (const r of fd.rhs) {
          if (!res.has(r)) {
            res.add(r);
            added.push(r);
          }
        }
        if (added.length > 0) {
          changed = true;
          steps.push(
            `Áp dụng ${fd.lhs.join('')} → ${fd.rhs.join('')}: thêm { ${added.join(', ')} } ⇒ { ${Array.from(res).sort().join(', ')} }`
          );
        }
      }
    }
  }
  return { closure: res, steps };
}

function findCandidateKeys(attrs: string[], fds: FD[]): string[][] {
  if (attrs.length === 0 || attrs.length > 10) return [];
  const allSize = attrs.length;
  const keys: string[][] = [];

  // BFS by subset size for minimality
  const totalMasks = 1 << allSize;
  const bySize: number[][] = Array.from({ length: allSize + 1 }, () => []);
  for (let mask = 1; mask < totalMasks; mask++) {
    let bits = 0;
    let m = mask;
    while (m) {
      bits += m & 1;
      m >>= 1;
    }
    bySize[bits].push(mask);
  }

  const keyMasks: number[] = [];
  for (let sz = 1; sz <= allSize; sz++) {
    for (const mask of bySize[sz]) {
      if (keyMasks.some((km) => (mask & km) === km)) continue;
      const subset: string[] = [];
      for (let i = 0; i < allSize; i++) if (mask & (1 << i)) subset.push(attrs[i]);
      const { closure } = computeClosure(subset, fds);
      if (closure.size === allSize) {
        keyMasks.push(mask);
        keys.push(subset);
      }
    }
  }
  return keys;
}

export function DatabaseFDLab() {
  const [attrText, setAttrText] = useState(PRESETS[0].attrs);
  const [fdText, setFdText] = useState(PRESETS[0].fds);
  const [selectedX, setSelectedX] = useState<string[]>(['A', 'B']);

  const attrs = useMemo(() => parseAttrs(attrText), [attrText]);
  const fds = useMemo(() => parseFDs(fdText), [fdText]);

  const validSelected = useMemo(
    () => selectedX.filter((a) => attrs.includes(a)),
    [selectedX, attrs]
  );

  const closureRes = useMemo(() => computeClosure(validSelected, fds), [validSelected, fds]);

  const analysis = useMemo(() => {
    const keys = findCandidateKeys(attrs, fds);
    const primeAttrs = new Set<string>();
    keys.forEach((k) => k.forEach((a) => primeAttrs.add(a)));

    // Decompose FDs into single-attribute RHS for NF checks
    const atomicFds: { lhs: string[]; r: string }[] = [];
    for (const fd of fds) {
      for (const r of fd.rhs) {
        if (!fd.lhs.includes(r)) atomicFds.push({ lhs: fd.lhs, r });
      }
    }

    const isSuperkey = (subset: string[]) =>
      keys.some((k) => k.every((a) => subset.includes(a)));

    const viol2NF: string[] = [];
    const viol3NF: string[] = [];
    const violBCNF: string[] = [];

    for (const { lhs, r } of atomicFds) {
      const label = `${lhs.join('')} → ${r}`;
      const sk = isSuperkey(lhs);
      const rPrime = primeAttrs.has(r);
      if (!sk) {
        violBCNF.push(label);
        if (!rPrime) {
          viol3NF.push(label);
          // Proper subset of some candidate key -> 2NF violation
          const isPartial = keys.some(
            (k) => lhs.length < k.length && lhs.every((a) => k.includes(a))
          );
          if (isPartial) viol2NF.push(label);
        }
      }
    }

    let highestNF = 'BCNF';
    if (viol2NF.length > 0) highestNF = '1NF';
    else if (viol3NF.length > 0) highestNF = '2NF';
    else if (violBCNF.length > 0) highestNF = '3NF';

    return { keys, primeAttrs, highestNF, viol2NF, viol3NF, violBCNF };
  }, [attrs, fds]);

  const toggleAttr = (a: string) => {
    setSelectedX((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));
  };

  return (
    <div className="grid lg:grid-cols-12 gap-4">
      <div className="lg:col-span-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
          Bài toán mẫu (VNU-UET CSDL)
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => {
                setAttrText(p.attrs);
                setFdText(p.fds);
                setSelectedX([parseAttrs(p.attrs)[0]]);
              }}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-[11px] font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer text-left"
            >
              <Sparkles className="w-3 h-3 shrink-0" />
              <span className="truncate">{p.label}</span>
            </button>
          ))}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[var(--text-secondary)]">
            Tập thuộc tính R (tối đa 10 ký tự, phân tách bằng dấu phẩy)
          </label>
          <input
            value={attrText}
            onChange={(e) => setAttrText(e.target.value)}
            className="w-full px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-xs text-[var(--text-primary)]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-[var(--text-secondary)]">
            Tập phụ thuộc hàm F (mỗi dòng 1 FD, ví dụ: AB -&gt; C)
          </label>
          <textarea
            rows={5}
            value={fdText}
            onChange={(e) => setFdText(e.target.value)}
            className="w-full px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-xs text-[var(--text-primary)]"
          />
        </div>

        <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            Chọn tập X để tính bao đóng X⁺:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {attrs.map((a) => {
              const active = validSelected.includes(a);
              return (
                <button
                  key={a}
                  onClick={() => toggleAttr(a)}
                  className={`w-8 h-8 rounded-md font-mono text-xs font-bold border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {a}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <MetricTile
            label="Dạng chuẩn cao nhất"
            value={analysis.highestNF}
            tone={analysis.highestNF === 'BCNF' ? 'green' : analysis.highestNF === '3NF' ? 'cyan' : 'amber'}
          />
          <MetricTile
            label="Khóa ứng viên"
            value={analysis.keys.length ? analysis.keys.map((k) => k.join('')).join(', ') : '—'}
            tone="accent"
          />
          <MetricTile
            label={`Bao đóng {${validSelected.join('')}}⁺`}
            value={`{ ${Array.from(closureRes.closure).sort().join(', ')} }`}
            sub={closureRes.closure.size === attrs.length && attrs.length > 0 ? 'Là siêu khóa!' : 'Chưa phủ hết R'}
            tone="cyan"
          />
        </div>

        {/* Step-by-step closure trace */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4">
          <div className="font-mono text-xs font-semibold text-[var(--accent)] mb-2">
            Các bước tính bao đóng X⁺
          </div>
          <ol className="space-y-1.5 text-xs font-mono text-[var(--text-secondary)] list-decimal pl-5">
            {closureRes.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>

        {/* Normal form audit */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 space-y-2.5">
          <div className="font-mono text-xs font-semibold text-[var(--text-primary)]">
            Kiểm tra chi tiết dạng chuẩn (Thuộc tính khóa: {'{'}
            {Array.from(analysis.primeAttrs).sort().join(', ')}
            {'}'})
          </div>
          {(
            [
              ['2NF (Không phụ thuộc bộ phận)', analysis.viol2NF],
              ['3NF (Không phụ thuộc bắc cầu)', analysis.viol3NF],
              ['BCNF (Mọi vế trái là siêu khóa)', analysis.violBCNF],
            ] as [string, string[]][]
          ).map(([title, viols]) => (
            <div key={title} className="flex items-start gap-2 text-xs">
              {viols.length === 0 ? (
                <CheckCircle2 className="w-4 h-4 text-[var(--green)] shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-[var(--amber)] shrink-0 mt-0.5" />
              )}
              <div>
                <span className="font-medium text-[var(--text-primary)]">{title}: </span>
                {viols.length === 0 ? (
                  <span className="text-[var(--green)] font-mono">Đạt</span>
                ) : (
                  <span className="text-[var(--amber)] font-mono">Vi phạm bởi {viols.join(', ')}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
