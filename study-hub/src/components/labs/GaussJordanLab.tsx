import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { MetricTile } from './labUtils';

interface Step {
  matrix: number[][];
  desc: string;
  pivotRow?: number;
  pivotCol?: number;
  targetRow?: number;
}

const PRESETS: { name: string; label: string; mat: number[][] }[] = [
  {
    name: 'Nghiệm duy nhất',
    label: 'Hệ 3×3 khả nghịch',
    mat: [
      [2, 1, -1, 8],
      [-3, -1, 2, -11],
      [-2, 1, 2, -3],
    ],
  },
  {
    name: 'Vô số nghiệm',
    label: 'rank(A) = rank(A|b) < n',
    mat: [
      [1, 2, -1, 3],
      [2, 4, -2, 6],
      [1, -1, 2, 0],
    ],
  },
  {
    name: 'Vô nghiệm',
    label: 'rank(A) < rank(A|b)',
    mat: [
      [1, 1, 1, 2],
      [2, 2, 2, 5],
      [1, -1, 3, 1],
    ],
  },
  {
    name: 'Hoán vị dòng',
    label: 'Pivot = 0 cần đổi dòng',
    mat: [
      [0, 2, 1, 4],
      [1, -2, -3, -6],
      [-1, 1, 2, 3],
    ],
  },
];

function fmtNum(v: number): string {
  if (Math.abs(v) < 1e-9) return '0';
  if (Math.abs(v - Math.round(v)) < 1e-7) return String(Math.round(v));
  // Try simple fraction denom <= 24
  for (let d = 2; d <= 24; d++) {
    const n = Math.round(v * d);
    if (Math.abs(v - n / d) < 1e-6) return `${n}/${d}`;
  }
  return v.toFixed(2);
}

function computeGaussJordanSteps(initial: number[][]): {
  steps: Step[];
  rankA: number;
  rankAb: number;
  status: 'unique' | 'infinite' | 'none';
  solution: string;
} {
  const m = initial.length;
  const cols = initial[0].length;
  const nVars = cols - 1;
  const mat = initial.map((r) => [...r]);
  const steps: Step[] = [{ matrix: mat.map((r) => [...r]), desc: 'Ma trận mở rộng ban đầu [A | b]' }];

  let row = 0;
  for (let col = 0; col < nVars && row < m; col++) {
    // Find pivot
    let pivot = row;
    for (let r = row; r < m; r++) {
      if (Math.abs(mat[r][col]) > Math.abs(mat[pivot][col])) pivot = r;
    }
    if (Math.abs(mat[pivot][col]) < 1e-9) continue;

    if (pivot !== row) {
      [mat[row], mat[pivot]] = [mat[pivot], mat[row]];
      steps.push({
        matrix: mat.map((r) => [...r]),
        desc: `Hoán vị dòng: R${row + 1} ↔ R${pivot + 1}`,
        pivotRow: row,
        pivotCol: col,
        targetRow: pivot,
      });
    }

    const pVal = mat[row][col];
    if (Math.abs(pVal - 1) > 1e-9) {
      for (let c = col; c < cols; c++) mat[row][c] /= pVal;
      steps.push({
        matrix: mat.map((r) => [...r]),
        desc: `Chuẩn hóa pivot = 1: R${row + 1} ← R${row + 1} / (${fmtNum(pVal)})`,
        pivotRow: row,
        pivotCol: col,
      });
    }

    for (let r = 0; r < m; r++) {
      if (r === row || Math.abs(mat[r][col]) < 1e-9) continue;
      const factor = mat[r][col];
      for (let c = col; c < cols; c++) mat[r][c] -= factor * mat[row][c];
      steps.push({
        matrix: mat.map((r2) => [...r2]),
        desc: `Khử cột ${col + 1}: R${r + 1} ← R${r + 1} − (${fmtNum(factor)})·R${row + 1}`,
        pivotRow: row,
        pivotCol: col,
        targetRow: r,
      });
    }
    row++;
  }

  let rankA = 0;
  let rankAb = 0;
  for (let r = 0; r < m; r++) {
    const aNonZero = mat[r].slice(0, nVars).some((x) => Math.abs(x) > 1e-7);
    const bNonZero = Math.abs(mat[r][nVars]) > 1e-7;
    if (aNonZero) rankA++;
    if (aNonZero || bNonZero) rankAb++;
  }

  let status: 'unique' | 'infinite' | 'none' = 'unique';
  let solution = '';
  if (rankA < rankAb) {
    status = 'none';
    solution = 'Hệ vô nghiệm (xuất hiện hàng [0 0 0 | c ≠ 0])';
  } else if (rankA < nVars) {
    status = 'infinite';
    solution = `Hệ vô số nghiệm (có ${nVars - rankA} ẩn tự do)`;
  } else {
    status = 'unique';
    solution = mat.map((r, i) => `x${i + 1} = ${fmtNum(r[nVars])}`).join(', ');
  }

  return { steps, rankA, rankAb, status, solution };
}

export function GaussJordanLab() {
  const [mat, setMat] = useState<number[][]>(() => PRESETS[0].mat.map((r) => [...r]));
  const [stepIdx, setStepIdx] = useState(0);

  const result = useMemo(() => computeGaussJordanSteps(mat), [mat]);
  const safeIdx = Math.min(stepIdx, result.steps.length - 1);
  const current = result.steps[safeIdx];

  const updateCell = (r: number, c: number, raw: string) => {
    const num = parseFloat(raw);
    if (Number.isNaN(num)) return;
    setMat((prev) => {
      const next = prev.map((row) => [...row]);
      next[r][c] = num;
      return next;
    });
    setStepIdx(0);
  };

  return (
    <div className="space-y-4">
      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.name}
            onClick={() => {
              setMat(p.mat.map((r) => [...r]));
              setStepIdx(0);
            }}
            className="px-3 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer"
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Input Matrix */}
        <div className="lg:col-span-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-3">
          <div className="text-xs font-mono text-[var(--text-secondary)] font-semibold">
            Nhập ma trận mở rộng [A | b] (3×4)
          </div>
          <div className="space-y-2">
            {mat.map((row, r) => (
              <div key={r} className="grid grid-cols-4 gap-2 items-center">
                {row.map((val, c) => (
                  <input
                    key={c}
                    type="number"
                    step="1"
                    value={val}
                    onChange={(e) => updateCell(r, c, e.target.value)}
                    className={`w-full px-2 py-1.5 rounded border text-center font-mono text-xs bg-[var(--bg-base)] text-[var(--text-primary)] ${
                      c === 3 ? 'border-[var(--accent-border)]' : 'border-[var(--border-subtle)]'
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            Cột 1–3 là hệ số <span className="font-mono">x₁, x₂, x₃</span>; cột 4 (viền xanh) là vế phải <span className="font-mono">b</span>.
          </div>
        </div>

        {/* Stepper Output */}
        <div className="lg:col-span-7 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-[var(--cyan)] font-semibold">
              Bước {safeIdx} / {result.steps.length - 1}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setStepIdx(0)}
                className="p-1.5 rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                title="Về đầu"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                disabled={safeIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="px-2.5 py-1 rounded border border-[var(--border-subtle)] text-xs font-mono disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 inline" /> Trước
              </button>
              <button
                disabled={safeIdx >= result.steps.length - 1}
                onClick={() => setStepIdx((i) => Math.min(result.steps.length - 1, i + 1))}
                className="px-2.5 py-1 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold disabled:opacity-40 cursor-pointer"
              >
                Tiếp <ChevronRight className="w-3.5 h-3.5 inline" />
              </button>
              <button
                onClick={() => setStepIdx(result.steps.length - 1)}
                className="px-2.5 py-1 rounded border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
              >
                RREF cuối
              </button>
            </div>
          </div>

          <div className="px-3 py-2 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]">
            {current.desc}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-mono text-sm">
              <tbody>
                {current.matrix.map((row, r) => (
                  <tr
                    key={r}
                    className={
                      r === current.targetRow
                        ? 'bg-[var(--accent-soft)]'
                        : r === current.pivotRow
                          ? 'bg-[var(--bg-elevated)]'
                          : ''
                    }
                  >
                    <td className="py-2 px-2 text-xs text-[var(--text-muted)] w-10">R{r + 1}</td>
                    {row.map((val, c) => {
                      const isPivot = r === current.pivotRow && c === current.pivotCol;
                      return (
                        <td
                          key={c}
                          className={`py-2 px-3 text-center border border-[var(--border-subtle)] ${
                            c === 3 ? 'border-l-2 border-l-[var(--accent)] font-semibold' : ''
                          } ${isPivot ? 'text-[var(--amber)] font-bold' : 'text-[var(--text-primary)]'}`}
                        >
                          {fmtNum(val)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <MetricTile label="Hạng ma trận A" value={`rank(A) = ${result.rankA}`} />
        <MetricTile label="Hạng ma trận mở rộng" value={`rank(A|b) = ${result.rankAb}`} tone="cyan" />
        <MetricTile
          label="Kết luận nghiệm"
          value={result.solution}
          tone={result.status === 'unique' ? 'green' : result.status === 'infinite' ? 'amber' : 'default'}
        />
      </div>
    </div>
  );
}
