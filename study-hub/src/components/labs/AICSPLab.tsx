import { useEffect, useMemo, useState } from 'react';
import { FastForward, Pause, Play, RotateCcw, Shuffle, SkipForward } from 'lucide-react';
import { MetricTile, SliderControl } from './labUtils';

type Mode = 'map' | 'nqueens';
type MapStrategy = 'bt' | 'fc';
type QueenAlgo = 'bt' | 'fc' | 'min-conflicts' | 'hill-climbing' | 'sa' | 'ga';

const QUEEN_ALGOS: { id: QueenAlgo; label: string; group: 'CSP' | 'Local Search' }[] = [
  { id: 'bt', label: 'Backtracking', group: 'CSP' },
  { id: 'fc', label: 'Forward Checking + MRV', group: 'CSP' },
  { id: 'min-conflicts', label: 'Min-Conflicts', group: 'Local Search' },
  { id: 'hill-climbing', label: 'Hill Climbing', group: 'Local Search' },
  { id: 'sa', label: 'Simulated Annealing', group: 'Local Search' },
  { id: 'ga', label: 'Genetic Algorithm', group: 'Local Search' },
];

// Seeded PRNG (mulberry32) so traces are deterministic per seed and re-rollable
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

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

function solveMapSteps(strategy: MapStrategy): MapStep[] {
  const adj: Record<string, string[]> = {};
  REGIONS.forEach((r) => (adj[r.id] = []));
  MAP_EDGES.forEach(([a, b]) => {
    adj[a].push(b);
    adj[b].push(a);
  });

  const order = ['WA', 'NT', 'Q', 'NSW', 'V', 'SA', 'T'];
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

// ================= N-QUEENS (6 ALGORITHMS) =================
interface QueenStep {
  queens: (number | null)[];
  tryPos: [number, number] | null;
  conflict: boolean;
  backtracks: number;
  hVal: number;
  extraLabel: string;
  extraVal: string;
  msg: string;
  solved?: boolean;
}

function countAttackingPairs(queens: (number | null)[]): number {
  let pairs = 0;
  for (let r1 = 0; r1 < queens.length; r1++) {
    const c1 = queens[r1];
    if (c1 === null) continue;
    for (let r2 = r1 + 1; r2 < queens.length; r2++) {
      const c2 = queens[r2];
      if (c2 === null) continue;
      if (c1 === c2 || Math.abs(c1 - c2) === Math.abs(r1 - r2)) pairs++;
    }
  }
  return pairs;
}

function isQueenAttacked(queens: (number | null)[], row: number): boolean {
  const c1 = queens[row];
  if (c1 === null) return false;
  for (let r = 0; r < queens.length; r++) {
    if (r === row) continue;
    const c2 = queens[r];
    if (c2 === null) continue;
    if (c1 === c2 || Math.abs(c1 - c2) === Math.abs(row - r)) return true;
  }
  return false;
}

function rowConflicts(queens: number[], row: number, col: number): number {
  let c = 0;
  for (let r = 0; r < queens.length; r++) {
    if (r === row) continue;
    if (queens[r] === col || Math.abs(queens[r] - col) === Math.abs(r - row)) c++;
  }
  return c;
}

function solveQueensSteps(n: number, algo: QueenAlgo, seed: number): QueenStep[] {
  const rng = mulberry32(seed * 7919 + n * 101);
  const steps: QueenStep[] = [];

  // 1 & 2: Systematic CSP (Backtracking / Forward Checking + MRV)
  if (algo === 'bt' || algo === 'fc') {
    const queens: (number | null)[] = Array(n).fill(null);
    let backtracks = 0;

    const isSafe = (row: number, col: number) => {
      for (let r = 0; r < n; r++) {
        const c = queens[r];
        if (c === null || r === row) continue;
        if (c === col || Math.abs(c - col) === Math.abs(r - row)) return false;
      }
      return true;
    };

    const getDomain = (row: number) => {
      const dom: number[] = [];
      for (let c = 0; c < n; c++) if (isSafe(row, c)) dom.push(c);
      return dom;
    };

    steps.push({
      queens: [...queens],
      tryPos: null,
      conflict: false,
      backtracks: 0,
      hVal: 0,
      extraLabel: 'Số lần quay lui',
      extraVal: '0',
      msg: `Khởi tạo ${n}-Queens (${algo === 'bt' ? 'Backtracking thuần' : 'Forward Checking + MRV'}).`,
    });

    const dfs = (): boolean => {
      if (steps.length > 360) return false;
      const unassigned: number[] = [];
      for (let r = 0; r < n; r++) if (queens[r] === null) unassigned.push(r);

      if (unassigned.length === 0) {
        steps.push({
          queens: [...queens],
          tryPos: null,
          conflict: false,
          backtracks,
          hVal: 0,
          extraLabel: 'Số lần quay lui',
          extraVal: String(backtracks),
          msg: `TÌM THẤY NGHIỆM ${n}-Queens sau ${steps.length} bước (${backtracks} lần quay lui)!`,
          solved: true,
        });
        return true;
      }

      // Row choice: sequential for BT, MRV (fewest safe columns) for FC+MRV
      let row = unassigned[0];
      if (algo === 'fc') {
        row = [...unassigned].sort((a, b) => getDomain(a).length - getDomain(b).length)[0];
      }

      const dom = getDomain(row);
      for (const col of dom) {
        queens[row] = col;

        // Forward checking: ensure every remaining unassigned row has >= 1 safe column
        let wipeoutRow = -1;
        if (algo === 'fc') {
          for (const ur of unassigned) {
            if (ur === row) continue;
            if (getDomain(ur).length === 0) {
              wipeoutRow = ur;
              break;
            }
          }
        }

        if (wipeoutRow !== -1) {
          backtracks++;
          steps.push({
            queens: [...queens],
            tryPos: [row, col],
            conflict: true,
            backtracks,
            hVal: 0,
            extraLabel: 'Số lần quay lui',
            extraVal: String(backtracks),
            msg: `Đặt hậu (${row + 1},${col + 1}) → FC phát hiện hàng ${wipeoutRow + 1} hết cột an toàn! Quay lui sớm.`,
          });
          queens[row] = null;
          continue;
        }

        steps.push({
          queens: [...queens],
          tryPos: [row, col],
          conflict: false,
          backtracks,
          hVal: 0,
          extraLabel: 'Số lần quay lui',
          extraVal: String(backtracks),
          msg: `Đặt hậu tại (${row + 1},${col + 1})${algo === 'fc' ? ` (MRV chọn hàng ${row + 1}, |D|=${dom.length})` : ''}.`,
        });

        if (dfs()) return true;

        queens[row] = null;
        backtracks++;
        steps.push({
          queens: [...queens],
          tryPos: [row, col],
          conflict: true,
          backtracks,
          hVal: 0,
          extraLabel: 'Số lần quay lui',
          extraVal: String(backtracks),
          msg: `Quay lui (#${backtracks}): gỡ hậu khỏi (${row + 1},${col + 1}).`,
        });
      }
      return false;
    };

    dfs();
    return steps;
  }

  // 3: Min-Conflicts (CSP Local Search)
  if (algo === 'min-conflicts') {
    const queens = Array.from({ length: n }, () => Math.floor(rng() * n));
    let h = countAttackingPairs(queens);
    steps.push({
      queens: [...queens],
      tryPos: null,
      conflict: h > 0,
      backtracks: 0,
      hVal: h,
      extraLabel: 'Xung đột h',
      extraVal: String(h),
      msg: `Khởi tạo ngẫu nhiên ${n} quân hậu (h = ${h} cặp hậu ăn nhau).`,
      solved: h === 0,
    });

    for (let iter = 1; iter <= 140 && h > 0; iter++) {
      const conflictedRows: number[] = [];
      for (let r = 0; r < n; r++) {
        if (rowConflicts(queens, r, queens[r]) > 0) conflictedRows.push(r);
      }
      if (conflictedRows.length === 0) break;
      const row = conflictedRows[Math.floor(rng() * conflictedRows.length)];

      let bestC = Infinity;
      let bestCols: number[] = [];
      for (let c = 0; c < n; c++) {
        const conf = rowConflicts(queens, row, c);
        if (conf < bestC) {
          bestC = conf;
          bestCols = [c];
        } else if (conf === bestC) {
          bestCols.push(c);
        }
      }
      const chosenCol = bestCols[Math.floor(rng() * bestCols.length)];
      queens[row] = chosenCol;
      h = countAttackingPairs(queens);

      steps.push({
        queens: [...queens],
        tryPos: [row, chosenCol],
        conflict: false,
        backtracks: iter,
        hVal: h,
        extraLabel: 'Xung đột h',
        extraVal: String(h),
        msg:
          h === 0
            ? `MIN-CONFLICTS HỘI TỤ! h = 0 sau ${iter} bước dịch chuyển.`
            : `Bước ${iter}: Chọn hàng ${row + 1} đang xung đột → chuyển sang cột ${chosenCol + 1} (min xung đột = ${bestC}), tổng h = ${h}.`,
        solved: h === 0,
      });
    }
    return steps;
  }

  // 4: Steepest-Ascent Hill Climbing (with Random Restarts)
  if (algo === 'hill-climbing') {
    let queens = Array.from({ length: n }, () => Math.floor(rng() * n));
    let h = countAttackingPairs(queens);
    let restarts = 0;

    steps.push({
      queens: [...queens],
      tryPos: null,
      conflict: h > 0,
      backtracks: 0,
      hVal: h,
      extraLabel: 'Random Restarts',
      extraVal: '0',
      msg: `Khởi tạo Hill Climbing (h = ${h} cặp xung đột).`,
      solved: h === 0,
    });

    for (let iter = 1; iter <= 140 && h > 0; iter++) {
      let bestH = h;
      let bestMoves: [number, number][] = [];

      for (let r = 0; r < n; r++) {
        const orig = queens[r];
        for (let c = 0; c < n; c++) {
          if (c === orig) continue;
          queens[r] = c;
          const nh = countAttackingPairs(queens);
          if (nh < bestH) {
            bestH = nh;
            bestMoves = [[r, c]];
          } else if (nh === bestH && nh < h) {
            bestMoves.push([r, c]);
          }
        }
        queens[r] = orig;
      }

      if (bestMoves.length === 0) {
        restarts++;
        queens = Array.from({ length: n }, () => Math.floor(rng() * n));
        h = countAttackingPairs(queens);
        steps.push({
          queens: [...queens],
          tryPos: null,
          conflict: true,
          backtracks: restarts,
          hVal: h,
          extraLabel: 'Random Restarts',
          extraVal: String(restarts),
          msg: `Kẹt cực tiểu địa phương (Local Minimum)! Random Restart #${restarts} → trạng thái mới h = ${h}.`,
          solved: h === 0,
        });
        continue;
      }

      const [br, bc] = bestMoves[Math.floor(rng() * bestMoves.length)];
      queens[br] = bc;
      h = bestH;
      steps.push({
        queens: [...queens],
        tryPos: [br, bc],
        conflict: false,
        backtracks: restarts,
        hVal: h,
        extraLabel: 'Random Restarts',
        extraVal: String(restarts),
        msg:
          h === 0
            ? `HILL CLIMBING ĐẠT ĐÍCH h = 0 (${restarts} lần restart)!`
            : `Leo đồi: chuyển hậu hàng ${br + 1} → cột ${bc + 1}, giảm h xuống ${h}.`,
        solved: h === 0,
      });
    }
    return steps;
  }

  // 5: Simulated Annealing
  if (algo === 'sa') {
    const queens = Array.from({ length: n }, () => Math.floor(rng() * n));
    let h = countAttackingPairs(queens);
    let T = 3.5;
    const cooling = 0.965;
    let worseAccepted = 0;

    steps.push({
      queens: [...queens],
      tryPos: null,
      conflict: h > 0,
      backtracks: 0,
      hVal: h,
      extraLabel: 'Nhiệt độ T',
      extraVal: T.toFixed(2),
      msg: `Khởi tạo Simulated Annealing (T₀ = ${T.toFixed(2)}, h = ${h}).`,
      solved: h === 0,
    });

    for (let iter = 1; iter <= 220 && h > 0; iter++) {
      const r = Math.floor(rng() * n);
      const oldC = queens[r];
      let newC = Math.floor(rng() * (n - 1));
      if (newC >= oldC) newC++;

      queens[r] = newC;
      const nh = countAttackingPairs(queens);
      const delta = nh - h;
      const prob = delta <= 0 ? 1 : Math.exp(-delta / Math.max(0.01, T));
      const accept = delta <= 0 || rng() < prob;

      if (accept) {
        if (delta > 0) worseAccepted++;
        h = nh;
        steps.push({
          queens: [...queens],
          tryPos: [r, newC],
          conflict: delta > 0,
          backtracks: worseAccepted,
          hVal: h,
          extraLabel: 'Nhiệt độ T',
          extraVal: T.toFixed(2),
          msg:
            h === 0
              ? `SIMULATED ANNEALING TÌM RA NGHIỆM h = 0 tại T = ${T.toFixed(2)}!`
              : delta <= 0
              ? `T=${T.toFixed(2)}: Chấp nhận bước tốt (${r + 1}→cột ${newC + 1}), Δh=${delta}, h=${h}.`
              : `T=${T.toFixed(2)}: Chấp nhận bước XẤU HƠN (p=${(prob * 100).toFixed(0)}%) để thoát bẫy cục bộ → h=${h}.`,
          solved: h === 0,
        });
      } else {
        queens[r] = oldC;
      }

      T = Math.max(0.02, T * cooling);
    }
    return steps;
  }

  // 6: Genetic Algorithm
  const maxPairs = (n * (n - 1)) / 2;
  const popSize = 36;
  let pop: number[][] = Array.from({ length: popSize }, () =>
    Array.from({ length: n }, () => Math.floor(rng() * n))
  );

  const scoreOf = (ind: number[]) => maxPairs - countAttackingPairs(ind);
  const getBest = () => {
    let best = pop[0];
    let bestFit = scoreOf(best);
    for (let i = 1; i < pop.length; i++) {
      const f = scoreOf(pop[i]);
      if (f > bestFit) {
        bestFit = f;
        best = pop[i];
      }
    }
    return { best, bestFit, h: maxPairs - bestFit };
  };

  let cur = getBest();
  steps.push({
    queens: [...cur.best],
    tryPos: null,
    conflict: cur.h > 0,
    backtracks: 0,
    hVal: cur.h,
    extraLabel: 'Thế hệ (Gen)',
    extraVal: '0',
    msg: `Khởi tạo quần thể GA (${popSize} cá thể), tốt nhất: Fitness = ${cur.bestFit}/${maxPairs} (h = ${cur.h}).`,
    solved: cur.h === 0,
  });

  const tournament = () => {
    const a = pop[Math.floor(rng() * popSize)];
    const b = pop[Math.floor(rng() * popSize)];
    return scoreOf(a) >= scoreOf(b) ? a : b;
  };

  for (let gen = 1; gen <= 140 && cur.h > 0; gen++) {
    const nextPop: number[][] = [[...cur.best]]; // Elitism: keep best
    while (nextPop.length < popSize) {
      const p1 = tournament();
      const p2 = tournament();
      const cut = 1 + Math.floor(rng() * (n - 1));
      const child = [...p1.slice(0, cut), ...p2.slice(cut)];
      if (rng() < 0.35) {
        child[Math.floor(rng() * n)] = Math.floor(rng() * n);
      }
      nextPop.push(child);
    }
    pop = nextPop;
    cur = getBest();

    if (gen <= 30 || gen % 3 === 0 || cur.h === 0) {
      steps.push({
        queens: [...cur.best],
        tryPos: null,
        conflict: false,
        backtracks: gen,
        hVal: cur.h,
        extraLabel: 'Thế hệ (Gen)',
        extraVal: String(gen),
        msg:
          cur.h === 0
            ? `GENETIC ALGORITHM HỘI TỤ ở thế hệ #${gen}! Fitness = ${maxPairs}/${maxPairs} (h = 0).`
            : `Thế hệ #${gen}: Cá thể tốt nhất đạt Fitness = ${cur.bestFit}/${maxPairs} (còn h = ${cur.h} xung đột).`,
        solved: cur.h === 0,
      });
    }
  }
  return steps;
}

export function AICSPLab() {
  const [mode, setMode] = useState<Mode>('nqueens');
  const [mapStrategy, setMapStrategy] = useState<MapStrategy>('fc');
  const [queenAlgo, setQueenAlgo] = useState<QueenAlgo>('fc');
  const [nQueens, setNQueens] = useState(6);
  const [seed, setSeed] = useState(1);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(65);

  const mapSteps = useMemo(() => solveMapSteps(mapStrategy), [mapStrategy]);
  const queenSteps = useMemo(() => solveQueensSteps(nQueens, queenAlgo, seed), [nQueens, queenAlgo, seed]);

  const totalSteps = mode === 'map' ? mapSteps.length : queenSteps.length;
  const safeIdx = Math.min(stepIdx, Math.max(0, totalSteps - 1));

  useEffect(() => {
    setPlaying(false);
    setStepIdx(0);
  }, [mode, mapStrategy, queenAlgo, nQueens, seed]);

  useEffect(() => {
    if (!playing) return;
    const delay = Math.max(70, 700 - speed * 6);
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
  const isLocalSearch = mode === 'nqueens' && queenAlgo !== 'bt' && queenAlgo !== 'fc';
  const activeAlgoMeta = QUEEN_ALGOS.find((a) => a.id === queenAlgo)!;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['map', '1. Tô màu bản đồ Úc (AIMA Ch.6)'],
            ['nqueens', '2. Bài toán N-Queens (6 thuật toán)'],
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

        {mode === 'map' && (
          <div className="flex gap-1.5 ml-auto">
            {(
              [
                ['bt', 'Backtracking thuần'],
                ['fc', 'Forward Checking + MRV'],
              ] as [MapStrategy, string][]
            ).map(([st, lbl]) => (
              <button
                key={st}
                onClick={() => setMapStrategy(st)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                  mapStrategy === st
                    ? 'bg-[var(--accent-soft)] text-[var(--cyan)] border-[var(--accent-border)] font-semibold'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 6-Algorithm selector bar for N-Queens */}
      {mode === 'nqueens' && (
        <div className="flex flex-wrap items-center gap-1.5">
          {QUEEN_ALGOS.map((algo) => (
            <button
              key={algo.id}
              onClick={() => setQueenAlgo(algo.id)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
                queenAlgo === algo.id
                  ? 'bg-[var(--accent-soft)] text-[var(--cyan)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span className="opacity-65 mr-1 text-[10px]">[{algo.group === 'CSP' ? 'CSP' : 'LS'}]</span>
              {algo.label}
            </button>
          ))}
        </div>
      )}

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
          {playing ? 'Tạm dừng' : 'Chạy mô phỏng'}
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
        {isLocalSearch && (
          <button
            onClick={() => setSeed((s) => s + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--bg-base)] text-xs font-mono text-[var(--amber)] cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> Seed mới (#{seed})
          </button>
        )}
        {mode === 'nqueens' && (
          <div className="w-32">
            <SliderControl label="Kích thước N" value={nQueens} min={4} max={8} step={1} onChange={setNQueens} />
          </div>
        )}
        <div className="w-32 ml-auto">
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
                const attacked = hasQ && isLocalSearch && isQueenAttacked(curQ.queens, r);
                const darkSq = (r + c) % 2 === 1;
                return (
                  <div
                    key={`${r}-${c}`}
                    className={`aspect-square flex items-center justify-center text-xl font-bold select-none transition-colors ${
                      (isTry && curQ.conflict) || attacked
                        ? 'bg-[rgba(248,81,73,0.34)] text-[#f85149]'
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
        <MetricTile
          label="Thuật toán"
          value={mode === 'map' ? (mapStrategy === 'bt' ? 'Backtracking thuần' : 'Forward Checking + MRV') : activeAlgoMeta.label}
          sub={mode === 'nqueens' ? activeAlgoMeta.group : 'CSP'}
          tone="cyan"
        />
        <MetricTile
          label={mode === 'map' ? 'Số lần quay lui' : isLocalSearch ? 'Cặp hậu xung đột (h)' : 'Số lần quay lui'}
          value={String(mode === 'map' ? curMap.backtracks : isLocalSearch ? curQ.hVal : curQ.backtracks)}
          sub={mode === 'nqueens' && isLocalSearch ? (curQ.hVal === 0 ? 'Đã hội tụ nghiệm!' : 'Đỏ = hậu đang bị ăn') : undefined}
          tone={mode === 'nqueens' && isLocalSearch && curQ.hVal === 0 ? 'green' : 'amber'}
        />
        <MetricTile
          label={mode === 'map' ? 'Tổng bước giải' : curQ.extraLabel}
          value={mode === 'map' ? `${totalSteps - 1} bước` : isLocalSearch ? curQ.extraVal : `${totalSteps - 1} bước`}
          sub={mode === 'nqueens' && isLocalSearch ? `Tổng ${totalSteps - 1} bước` : undefined}
          tone="green"
        />
      </div>
    </div>
  );
}
