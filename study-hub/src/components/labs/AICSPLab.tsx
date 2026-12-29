import { useEffect, useMemo, useState } from 'react';
import { FastForward, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { MetricTile, SliderControl } from './labUtils';

type Mode = 'map' | 'nqueens';
type Strategy = 'bt' | 'fc';

// ================= AUSTRALIA MAP COLORING =================
const REGIONS = [
  { id: 'WA', name: 'WA', x: 110, y: 165 },
  { id: 'NT', name: 'NT', x: 255, y: 95 },
  { id: 'SA', name: 'SA', x: 270, y: 215 },
  { id: 'Q', name: 'Q', x: 430, y: 115 },
  { id: 'NSW', name: 'NSW', x: 455, y: 235 },
  { id: 'V', name: 'V', x: 390, y: 315 },
  { id: 'T', name: 'T', x: 425, y: 370 },
];

const MAP_EDGES: [string, string][] = [
  ['WA', 'NT'],
  ['WA', 'SA'],
  ['NT', 'SA'],
  ['NT', 'Q'],
  ['SA', 'Q'],
  ['SA', 'NSW'],
  ['SA', 'V'],
  ['Q', 'NSW'],
  ['NSW', 'V'],
];

const COLORS = [
  { id: 'R', label: 'Đỏ', hex: '#f85149' },
  { id: 'G', label: 'Lá', hex: '#3fb950' },
  { id: 'B', label: 'Lam', hex: '#38bdf8' },
];

interface MapStep {
  assign: Record<string, string>;
  domains: Record<string, string[]>;
  activeVar: string | null;
  backtracks: number;
  msg: string;
  solved?: boolean;
}

function solveMapSteps(strategy: Strategy): MapStep[] {
  const adj: Record<string, string[]> = {};
  REGIONS.forEach((r) => (adj[r.id] = []));
  MAP_EDGES.forEach(([a, b]) => {
    adj[a].push(b);
    adj[b].push(a);
  });

  const order = ['WA', 'NT', 'Q', 'NSW', 'V', 'SA', 'T']; // deliberately puts SA late to trigger backtracking in pure BT!
  const steps: MapStep[] = [];
  const assign: Record<string, string> = {};
  const initDom = (): Record<string, string[]> => {
    const d: Record<string, string[]> = {};
    REGIONS.forEach((r) => (d[r.id] = ['R', 'G', 'B']));
    return d;
  };
  let backtracks = 0;

  const cloneDom = (d: Record<string, string[]>) => {
    const out: Record<string, string[]> = {};
    for (const k of Object.keys(d)) out[k] = [...d[k]];
    return out;
  };

  steps.push({
    msg: `Khởi tạo CSP Tô màu bản đồ Úc (${strategy === 'bt' ? 'Backtracking thuần' : 'Forward Checking + MRV'}).`,
    assign: {},
    domains: initDom(),
    activeVar: null,
    backtracks: 0,
  });

  const dfs = (domains: Record<string, string[]>): boolean => {
    const unassigned = order.filter((v) => !assign[v]);
    if (unassigned.length === 0) {
      steps.push({
        msg: `GIẢI THÀNH CÔNG! Toàn bộ 7 bang đã được tô hợp lệ (số lần quay lui = ${backtracks}).`,
        assign: { ...assign },
        domains: cloneDom(domains),
        activeVar: null,
        backtracks,
        solved: true,
      });
      return true;
    }

    // Variable selection: fixed order for BT, MRV for FC
    let v = unassigned[0];
    if (strategy === 'fc') {
      v = [...unassigned].sort((a, b) => domains[a].length - domains[b].length)[0];
    }

    for (const col of domains[v]) {
      const conflict = adj[v].find((nb) => assign[nb] === col);
      if (conflict) {
        steps.push({
          msg: `Thử ${v} = ${col} → xung đột với ${conflict} = ${col} → bỏ qua.`,
          assign: { ...assign },
          domains: cloneDom(domains),
          activeVar: v,
          backtracks,
        });
        continue;
      }

      assign[v] = col;
      const nextDom = cloneDom(domains);
      nextDom[v] = [col];
      let wipeout: string | null = null;

      if (strategy === 'fc') {
        for (const nb of adj[v]) {
          if (!assign[nb]) {
            nextDom[nb] = nextDom[nb].filter((c) => c !== col);
            if (nextDom[nb].length === 0) wipeout = nb;
          }
        }
      }

      steps.push({
        msg:
          wipeout !== null
            ? `Gán ${v} = ${col} → Forward Checking phát hiện miền ${wipeout} RỖNG (Domain Wipeout)! Quay lui ngay.`
            : `Gán ${v} = ${col}${strategy === 'fc' ? ' và tỉa miền các bang kề.' : '.'}`,
        assign: { ...assign },
        domains: cloneDom(nextDom),
        activeVar: v,
        backtracks,
      });

      if (wipeout === null && dfs(nextDom)) return true;

      delete assign[v];
      backtracks++;
      steps.push({
        msg: `Quay lui (Backtrack #${backtracks}): gỡ màu của ${v}, thử màu khác.`,
        assign: { ...assign },
        domains: cloneDom(domains),
        activeVar: v,
        backtracks,
      });
    }

    return false;
  };

  dfs(initDom());
  return steps;
}

// ================= N-QUEENS =================
interface QueenStep {
  queens: (number | null)[]; // queens[row] = col
  tryPos: [number, number] | null;
  conflict: boolean;
  backtracks: number;
  msg: string;
  solved?: boolean;
}

function solveQueensSteps(n: number, strategy: Strategy): QueenStep[] {
  const steps: QueenStep[] = [];
  const queens: (number | null)[] = Array(n).fill(null);
  let backtracks = 0;

  const isSafe = (row: number, col: number) => {
    for (let r = 0; r < row; r++) {
      const c = queens[r];
      if (c === null) continue;
      if (c === col || Math.abs(c - col) === Math.abs(r - row)) return false;
    }
    return true;
  };

  const hasFutureColumn = (row: number) => {
    for (let r = row + 1; r < n; r++) {
      let ok = false;
      for (let c = 0; c < n; c++) {
        if (isSafe(r, c)) {
          ok = true;
          break;
        }
      }
      if (!ok) return false;
    }
    return true;
  };

  steps.push({
    queens: [...queens],
    tryPos: null,
    conflict: false,
    backtracks: 0,
    msg: `Khởi tạo bài toán ${n}-Queens (${strategy === 'bt' ? 'Backtracking' : 'Forward Checking'}).`,
  });

  const dfs = (row: number): boolean => {
    if (steps.length > 350) return false;
    if (row === n) {
      steps.push({
        queens: [...queens],
        tryPos: null,
        conflict: false,
        backtracks,
        msg: `TÌM THẤY NGHIỆM ${n}-Queens sau ${steps.length} bước (${backtracks} lần quay lui)!`,
        solved: true,
      });
      return true;
    }

    for (let col = 0; col < n; col++) {
      if (!isSafe(row, col)) continue;
      queens[row] = col;

      if (strategy === 'fc' && !hasFutureColumn(row)) {
        steps.push({
          queens: [...queens],
          tryPos: [row, col],
          conflict: true,
          backtracks,
          msg: `Đặt hậu (${row + 1},${col + 1}) → Forward Checking: hàng dưới hết cột an toàn! Quay lui sớm.`,
        });
        queens[row] = null;
        backtracks++;
        continue;
      }

      steps.push({
        queens: [...queens],
        tryPos: [row, col],
        conflict: false,
        backtracks,
        msg: `Đặt quân hậu tại hàng ${row + 1}, cột ${col + 1}.`,
      });

      if (dfs(row + 1)) return true;

      queens[row] = null;
      backtracks++;
      steps.push({
        queens: [...queens],
        tryPos: [row, col],
        conflict: true,
        backtracks,
        msg: `Quay lui (#${backtracks}): gỡ hậu khỏi (${row + 1},${col + 1}).`,
      });
    }
    return false;
  };

  dfs(0);
  return steps;
}

export function AICSPLab() {
  const [mode, setMode] = useState<Mode>('map');
  const [strategy, setStrategy] = useState<Strategy>('fc');
  const [nQueens, setNQueens] = useState(5);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(65);

  const mapSteps = useMemo(() => solveMapSteps(strategy), [strategy]);
  const queenSteps = useMemo(() => solveQueensSteps(nQueens, strategy), [nQueens, strategy]);

  const totalSteps = mode === 'map' ? mapSteps.length : queenSteps.length;
  const safeIdx = Math.min(stepIdx, Math.max(0, totalSteps - 1));

  useEffect(() => {
    setPlaying(false);
    setStepIdx(0);
  }, [mode, strategy, nQueens]);

  useEffect(() => {
    if (!playing) return;
    const delay = Math.max(80, 720 - speed * 6);
    const id = window.setInterval(() => {
      setStepIdx((s) => {
        if (s >= totalSteps - 1) {
          setPlaying(false);
          return totalSteps - 1;
        }
        return s + 1;
      });
    }, delay);
    return () => window.clearInterval(id);
  }, [playing, speed, totalSteps]);

  const curMap = mapSteps[safeIdx] ?? mapSteps[0];
  const curQ = queenSteps[safeIdx] ?? queenSteps[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['map', '1. Tô màu bản đồ Úc (AIMA Ch.6)'],
            ['nqueens', '2. Bài toán N-Queens'],
          ] as [Mode, string][]
        ).map(([m, lbl]) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
              mode === m
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            {lbl}
          </button>
        ))}

        <div className="flex gap-1.5 ml-auto">
          {(
            [
              ['bt', 'Backtracking thuần'],
              ['fc', 'Forward Checking + MRV'],
            ] as [Strategy, string][]
          ).map(([st, lbl]) => (
            <button
              key={st}
              onClick={() => setStrategy(st)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                strategy === st
                  ? 'bg-[var(--accent-soft)] text-[var(--cyan)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {/* Playback controls */}
      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
        <button
          onClick={() => {
            if (!playing && safeIdx >= totalSteps - 1) setStepIdx(0);
            setPlaying((p) => !p);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Tạm dừng' : 'Chạy CSP'}
        </button>
        <button
          onClick={() => {
            setPlaying(false);
            setStepIdx((s) => Math.min(totalSteps - 1, s + 1));
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono cursor-pointer"
        >
          <SkipForward className="w-3.5 h-3.5" /> +1 bước
        </button>
        <button
          onClick={() => {
            setPlaying(false);
            setStepIdx(totalSteps - 1);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
        >
          <FastForward className="w-3.5 h-3.5" /> Cuối
        </button>
        <button
          onClick={() => {
            setPlaying(false);
            setStepIdx(0);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
        {mode === 'nqueens' && (
          <div className="w-36">
            <SliderControl label="Kích thước N" value={nQueens} min={4} max={8} step={1} onChange={setNQueens} />
          </div>
        )}
        <div className="w-36 ml-auto">
          <SliderControl label="Tốc độ" value={speed} min={10} max={100} step={5} onChange={setSpeed} />
        </div>
      </div>

      <div className="px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-xs text-[var(--cyan)] flex items-center justify-between gap-2">
        <span>{mode === 'map' ? curMap.msg : curQ.msg}</span>
        <span className="shrink-0 text-[var(--text-muted)]">
          Bước {safeIdx}/{Math.max(0, totalSteps - 1)}
        </span>
      </div>

      {mode === 'map' ? (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3 overflow-x-auto">
          <svg viewBox="0 0 580 410" className="w-full min-w-[460px] h-[360px]">
            {MAP_EDGES.map(([a, b], i) => {
              const ra = REGIONS.find((r) => r.id === a)!;
              const rb = REGIONS.find((r) => r.id === b)!;
              return (
                <line key={i} x1={ra.x} y1={ra.y} x2={rb.x} y2={rb.y} stroke="var(--border-strong)" strokeWidth={2} />
              );
            })}
            {REGIONS.map((r) => {
              const colId = curMap.assign[r.id];
              const colObj = COLORS.find((c) => c.id === colId);
              const dom = curMap.domains[r.id] ?? [];
              const isAct = curMap.activeVar === r.id;
              return (
                <g key={r.id} transform={`translate(${r.x}, ${r.y})`}>
                  <circle
                    r={26}
                    fill={colObj ? `${colObj.hex}33` : 'var(--bg-elevated)'}
                    stroke={colObj ? colObj.hex : isAct ? 'var(--amber)' : 'var(--border-strong)'}
                    strokeWidth={isAct ? 3.5 : 2.2}
                  />
                  <text y={4} textAnchor="middle" fontSize={13} fontWeight={700} fontFamily="ui-monospace" fill="var(--text-primary)">
                    {r.name}
                  </text>
                  {/* Live domain dots under node */}
                  {!colId && (
                    <g transform="translate(0, 36)">
                      {COLORS.map((c, idx) => {
                        const alive = dom.includes(c.id);
                        return (
                          <circle
                            key={c.id}
                            cx={(idx - 1) * 12}
                            cy={0}
                            r={4}
                            fill={alive ? c.hex : 'transparent'}
                            stroke={c.hex}
                            strokeWidth={1.2}
                            opacity={alive ? 1 : 0.25}
                          />
                        );
                      })}
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 flex justify-center">
          <div
            className="grid border border-[var(--border-strong)]"
            style={{ gridTemplateColumns: `repeat(${nQueens}, minmax(36px, 52px))` }}
          >
            {Array.from({ length: nQueens }, (_, r) =>
              Array.from({ length: nQueens }, (_, c) => {
                const hasQ = curQ.queens[r] === c;
                const isTry = curQ.tryPos?.[0] === r && curQ.tryPos?.[1] === c;
                const darkSq = (r + c) % 2 === 1;
                return (
                  <div
                    key={`${r}-${c}`}
                    className={`aspect-square flex items-center justify-center text-xl font-bold select-none transition-colors ${
                      isTry && curQ.conflict
                        ? 'bg-[rgba(248,81,73,0.35)] text-[#f85149]'
                        : hasQ
                          ? 'bg-[rgba(63,185,80,0.28)] text-[#3fb950]'
                          : darkSq
                            ? 'bg-[var(--bg-elevated)]'
                            : 'bg-[var(--bg-base)]'
                    }`}
                  >
                    {hasQ ? '♛' : isTry && curQ.conflict ? '✕' : ''}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2.5">
        <MetricTile label="Chiến lược" value={strategy === 'bt' ? 'Backtracking thuần' : 'Forward Checking'} tone="cyan" />
        <MetricTile
          label="Số lần quay lui (Backtracks)"
          value={String(mode === 'map' ? curMap.backtracks : curQ.backtracks)}
          tone="amber"
        />
        <MetricTile
          label="Tổng bước giải"
          value={`${totalSteps - 1} bước`}
          tone="green"
        />
      </div>
    </div>
  );
}
