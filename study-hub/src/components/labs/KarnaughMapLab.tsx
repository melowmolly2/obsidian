import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MetricTile } from './labUtils';

type CellVal = 0 | 1 | 2; // 2 = Don't care (X)

const GRAY2 = ['00', '01', '11', '10'];
const GRAY1 = ['0', '1'];

interface KGroup {
  cells: number[]; // minterm indices
  term: string;
  color: string;
}

const GROUP_COLORS = [
  'rgba(88, 166, 255, 0.28)',
  'rgba(63, 185, 80, 0.28)',
  'rgba(227, 179, 65, 0.30)',
  'rgba(179, 146, 240, 0.30)',
  'rgba(86, 212, 221, 0.28)',
  'rgba(248, 81, 73, 0.26)',
];

function mintermToTerm(mask: number, fixed: number, numVars: number): string {
  const names = ['A', 'B', 'C', 'D'].slice(0, numVars);
  const parts: string[] = [];
  for (let i = 0; i < numVars; i++) {
    const bit = 1 << (numVars - 1 - i);
    if ((mask & bit) === 0) {
      parts.push((fixed & bit) !== 0 ? names[i] : `${names[i]}'`);
    }
  }
  return parts.length === 0 ? '1' : parts.join('');
}

function solveKMap(values: CellVal[], numVars: number): { groups: KGroup[]; sop: string } {
  const total = 1 << numVars;
  const ones: number[] = [];
  for (let i = 0; i < total; i++) {
    if (values[i] === 1) ones.push(i);
  }
  if (ones.length === 0) return { groups: [], sop: '0' };

  // Generate all valid implicants (subcubes of size 2^k covering only 1 or X)
  type Cube = { mask: number; fixed: number; cells: number[] };
  const valid: Cube[] = [];
  for (let mask = 0; mask < total; mask++) {
    for (let fixed = 0; fixed < total; fixed++) {
      if ((fixed & mask) !== 0) continue; // canonical: masked bits are 0 in fixed
      const cells: number[] = [];
      let ok = true;
      let hasOne = false;
      for (let m = 0; m < total; m++) {
        if ((m & ~mask) === fixed) {
          if (values[m] === 0) {
            ok = false;
            break;
          }
          if (values[m] === 1) hasOne = true;
          cells.push(m);
        }
      }
      if (ok && hasOne) valid.push({ mask, fixed, cells });
    }
  }

  // Keep only prime implicants (not strictly contained in a larger valid cube)
  const primes = valid.filter(
    (c) =>
      !valid.some(
        (other) =>
          other.cells.length > c.cells.length &&
          c.cells.every((cell) => other.cells.includes(cell))
      )
  );

  // Greedy essential + largest uncovered coverage
  const uncovered = new Set(ones);
  const chosen: Cube[] = [];

  // Essential prime implicants first
  for (const m of ones) {
    if (!uncovered.has(m)) continue;
    const covering = primes.filter((p) => p.cells.includes(m));
    if (covering.length === 1) {
      const ep = covering[0];
      if (!chosen.includes(ep)) {
        chosen.push(ep);
        ep.cells.forEach((c) => uncovered.delete(c));
      }
    }
  }

  while (uncovered.size > 0) {
    let best: Cube | null = null;
    let bestGain = -1;
    for (const p of primes) {
      if (chosen.includes(p)) continue;
      let gain = 0;
      for (const c of p.cells) if (uncovered.has(c)) gain++;
      if (gain > bestGain || (gain === bestGain && best && p.cells.length > best.cells.length)) {
        bestGain = gain;
        best = p;
      }
    }
    if (!best || bestGain <= 0) break;
    chosen.push(best);
    best.cells.forEach((c) => uncovered.delete(c));
  }

  const groups: KGroup[] = chosen.map((c, idx) => ({
    cells: c.cells,
    term: mintermToTerm(c.mask, c.fixed, numVars),
    color: GROUP_COLORS[idx % GROUP_COLORS.length],
  }));

  const sop = groups.map((g) => g.term).join(' + ');
  return { groups, sop };
}

export function KarnaughMapLab() {
  const [numVars, setNumVars] = useState<3 | 4>(4);
  const [cells, setCells] = useState<CellVal[]>(() => {
    const arr: CellVal[] = Array(16).fill(0);
    [0, 1, 2, 5, 7, 8, 9, 10, 13, 15].forEach((i) => (arr[i] = 1));
    return arr;
  });

  const activeCells = useMemo(() => cells.slice(0, 1 << numVars), [cells, numVars]);
  const { groups, sop } = useMemo(() => solveKMap(activeCells, numVars), [activeCells, numVars]);

  const toggleCell = (idx: number) => {
    setCells((prev) => {
      const next = [...prev];
      next[idx] = ((next[idx] + 1) % 3) as CellVal;
      return next;
    });
  };

  const applyPreset = (type: 'default' | 'wrap' | 'xor' | 'clear') => {
    const arr: CellVal[] = Array(16).fill(0);
    if (type === 'default') [0, 1, 2, 5, 7, 8, 9, 10, 13, 15].forEach((i) => (arr[i] = 1));
    else if (type === 'wrap') [0, 2, 8, 10].forEach((i) => (arr[i] = 1));
    else if (type === 'xor') {
      for (let i = 0; i < 16; i++) {
        const pop = ((i >> 3) & 1) + ((i >> 2) & 1) + ((i >> 1) & 1) + (i & 1);
        if (pop % 2 === 1) arr[i] = 1;
      }
    }
    setCells(arr);
  };

  const rowLabels = numVars === 4 ? GRAY2 : GRAY1;
  const colLabels = GRAY2;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {([3, 4] as (3 | 4)[]).map((v) => (
            <button
              key={v}
              onClick={() => setNumVars(v)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                numVars === v
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {v} biến ({v === 3 ? 'A, B, C' : 'A, B, C, D'})
            </button>
          ))}
          <button
            onClick={() => applyPreset('wrap')}
            className="px-2.5 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
          >
            Preset 4 góc (Bọc cạnh)
          </button>
          <button
            onClick={() => applyPreset('default')}
            className="px-2.5 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
          >
            Preset mẫu
          </button>
        </div>
        <button
          onClick={() => applyPreset('clear')}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Đặt về 0
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* K-Map Grid */}
        <div className="lg:col-span-7 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 space-y-3">
          <div className="text-xs text-[var(--text-muted)] font-mono">
            Click từng ô để xoay vòng: <span className="text-[var(--text-primary)] font-semibold">0 → 1 → X (Don&apos;t care)</span>
          </div>

          <div className="overflow-x-auto">
            <table className="mx-auto border-collapse font-mono text-sm">
              <thead>
                <tr>
                  <th className="p-2 text-xs text-[var(--text-muted)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                    {numVars === 4 ? 'AB \\ CD' : 'A \\ BC'}
                  </th>
                  {colLabels.map((c) => (
                    <th
                      key={c}
                      className="p-2 w-16 text-center text-xs text-[var(--cyan)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rowLabels.map((r) => (
                  <tr key={r}>
                    <td className="p-2 text-center text-xs font-semibold text-[var(--cyan)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      {r}
                    </td>
                    {colLabels.map((c) => {
                      const idx = parseInt(r + c, 2);
                      const val = activeCells[idx];
                      const matchedGroup = groups.find((g) => g.cells.includes(idx));
                      return (
                        <td
                          key={c}
                          onClick={() => toggleCell(idx)}
                          style={{ backgroundColor: matchedGroup ? matchedGroup.color : undefined }}
                          className="p-2 w-16 h-16 text-center border border-[var(--border-subtle)] cursor-pointer select-none hover:brightness-110 transition-all relative"
                        >
                          <div className="text-[9px] text-[var(--text-muted)] absolute top-1 left-1.5">m{idx}</div>
                          <div
                            className={`text-lg font-bold ${
                              val === 1
                                ? 'text-[var(--accent)]'
                                : val === 2
                                  ? 'text-[var(--amber)]'
                                  : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {val === 2 ? 'X' : val}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Groups & Minimized SOP */}
        <div className="lg:col-span-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-3">
          <div className="text-xs font-mono text-[var(--text-secondary)] font-semibold">
            Các nhóm tế bào lớn nhất (Prime Implicants)
          </div>
          {groups.length === 0 ? (
            <div className="text-xs text-[var(--text-muted)]">Chưa có ô nào mang giá trị 1.</div>
          ) : (
            <div className="space-y-2">
              {groups.map((g, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3 h-3 rounded-sm inline-block border border-[var(--border-strong)]" style={{ backgroundColor: g.color }} />
                    <span className="font-bold text-[var(--text-primary)]">{g.term}</span>
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    m({g.cells.join(', ')})
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="pt-2 border-t border-[var(--border-subtle)]">
            <div className="text-[11px] font-mono text-[var(--text-muted)] mb-1">Biểu thức rút gọn tối tiểu (SOP):</div>
            <div className="p-3 rounded-md bg-[var(--bg-base)] border border-[var(--accent-border)] font-mono text-sm font-bold text-[var(--accent)] break-words">
              F = {sop}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <MetricTile label="Số minterm = 1" value={String(activeCells.filter((x) => x === 1).length)} />
        <MetricTile label="Số nhóm rút gọn" value={String(groups.length)} tone="cyan" />
        <MetricTile label="Chuẩn mã Gray" value="00 → 01 → 11 → 10" tone="green" />
      </div>
    </div>
  );
}
