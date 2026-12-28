import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles, Eraser } from 'lucide-react';
import { MetricTile, SliderControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type SearchAlgo = 'astar' | 'bfs' | 'dfs' | 'dijkstra';

const ROWS = 16;
const COLS = 28;
const START = { r: 7, c: 3 };
const GOAL = { r: 7, c: 24 };

function keyOf(r: number, c: number) {
  return `${r},${c}`;
}

function makePresetWalls(kind: 'u-trap' | 'rooms' | 'random' | 'clear'): Set<string> {
  const s = new Set<string>();
  if (kind === 'clear') return s;
  if (kind === 'u-trap') {
    for (let r = 3; r <= 12; r++) s.add(keyOf(r, 15));
    for (let c = 10; c <= 15; c++) {
      s.add(keyOf(3, c));
      s.add(keyOf(12, c));
    }
  } else if (kind === 'rooms') {
    for (let r = 0; r < ROWS; r++) {
      if (r !== 3 && r !== 12) s.add(keyOf(r, 9));
      if (r !== 7) s.add(keyOf(r, 18));
    }
  } else if (kind === 'random') {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if ((r === START.r && c === START.c) || (r === GOAL.r && c === GOAL.c)) continue;
        if (Math.random() < 0.25) s.add(keyOf(r, c));
      }
    }
  }
  s.delete(keyOf(START.r, START.c));
  s.delete(keyOf(GOAL.r, GOAL.c));
  return s;
}

interface SearchResult {
  order: { r: number; c: number }[];
  path: { r: number; c: number }[];
  found: boolean;
}

function runSearch(walls: Set<string>, algo: SearchAlgo): SearchResult {
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  const order: { r: number; c: number }[] = [];
  const parent = new Map<string, string | null>();
  const visited = new Set<string>();
  const gScore = new Map<string, number>();

  const startK = keyOf(START.r, START.c);
  const goalK = keyOf(GOAL.r, GOAL.c);
  const h = (r: number, c: number) => Math.abs(r - GOAL.r) + Math.abs(c - GOAL.c);

  parent.set(startK, null);
  gScore.set(startK, 0);

  let found = false;

  if (algo === 'bfs' || algo === 'dfs') {
    const bag: { r: number; c: number }[] = [START];
    visited.add(startK);
    while (bag.length > 0) {
      const cur = algo === 'bfs' ? bag.shift()! : bag.pop()!;
      const ck = keyOf(cur.r, cur.c);
      order.push(cur);
      if (ck === goalK) {
        found = true;
        break;
      }
      for (const [dr, dc] of dirs) {
        const nr = cur.r + dr;
        const nc = cur.c + dc;
        const nk = keyOf(nr, nc);
        if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
        if (walls.has(nk) || visited.has(nk)) continue;
        visited.add(nk);
        parent.set(nk, ck);
        bag.push({ r: nr, c: nc });
      }
    }
  } else {
    // Dijkstra / A*
    const open: { r: number; c: number; f: number }[] = [
      { r: START.r, c: START.c, f: algo === 'astar' ? h(START.r, START.c) : 0 },
    ];
    while (open.length > 0) {
      open.sort((a, b) => a.f - b.f);
      const cur = open.shift()!;
      const ck = keyOf(cur.r, cur.c);
      if (visited.has(ck)) continue;
      visited.add(ck);
      order.push({ r: cur.r, c: cur.c });
      if (ck === goalK) {
        found = true;
        break;
      }
      const curG = gScore.get(ck) ?? Infinity;
      for (const [dr, dc] of dirs) {
        const nr = cur.r + dr;
        const nc = cur.c + dc;
        const nk = keyOf(nr, nc);
        if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
        if (walls.has(nk) || visited.has(nk)) continue;
        const tentG = curG + 1;
        if (tentG < (gScore.get(nk) ?? Infinity)) {
          gScore.set(nk, tentG);
          parent.set(nk, ck);
          const f = tentG + (algo === 'astar' ? h(nr, nc) : 0);
          open.push({ r: nr, c: nc, f });
        }
      }
    }
  }

  const path: { r: number; c: number }[] = [];
  if (found) {
    let cur: string | null | undefined = goalK;
    while (cur) {
      const [r, c] = cur.split(',').map(Number);
      path.push({ r, c });
      cur = parent.get(cur);
    }
    path.reverse();
  }
  return { order, path, found };
}

export function AIPathfindingLab({ dark }: { dark: boolean }) {
  const [algo, setAlgo] = useState<SearchAlgo>('astar');
  const [walls, setWalls] = useState<Set<string>>(() => makePresetWalls('u-trap'));
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(65);
  const drawModeRef = useRef<'add' | 'remove' | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const result = useMemo(() => runSearch(walls, algo), [walls, algo]);
  const maxStep = result.order.length + result.path.length;

  useEffect(() => {
    setStep(0);
    setPlaying(true);
  }, [algo, walls]);

  useEffect(() => {
    if (!playing) return;
    const delay = Math.max(10, 120 - speed);
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= maxStep) {
          setPlaying(false);
          return maxStep;
        }
        return s + 1;
      });
    }, delay);
    return () => window.clearInterval(id);
  }, [playing, speed, maxStep]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 700;
    const cellW = width / COLS;
    const height = Math.round(cellW * ROWS);
    const ctx = setupHiDPICanvas(canvas, width, height);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const visitedCount = Math.min(step, result.order.length);
    const pathCount = Math.max(0, step - result.order.length);

    // Visited cells
    for (let i = 0; i < visitedCount; i++) {
      const { r, c } = result.order[i];
      ctx.fillStyle =
        i === visitedCount - 1 && pathCount === 0
          ? pal.amber
          : dark
            ? 'rgba(88, 166, 255, 0.28)'
            : 'rgba(9, 105, 218, 0.22)';
      ctx.fillRect(c * cellW + 1, r * cellW + 1, cellW - 2, cellW - 2);
    }

    // Shortest path
    for (let i = 0; i < pathCount; i++) {
      const { r, c } = result.path[i];
      ctx.fillStyle = pal.amber;
      ctx.fillRect(c * cellW + 2, r * cellW + 2, cellW - 4, cellW - 4);
    }

    // Walls
    ctx.fillStyle = dark ? '#334155' : '#475569';
    walls.forEach((k) => {
      const [r, c] = k.split(',').map(Number);
      ctx.fillRect(c * cellW + 1, r * cellW + 1, cellW - 2, cellW - 2);
    });

    // Start & Goal
    ctx.fillStyle = pal.green;
    ctx.fillRect(START.c * cellW + 1, START.r * cellW + 1, cellW - 2, cellW - 2);
    ctx.fillStyle = pal.rose;
    ctx.fillRect(GOAL.c * cellW + 1, GOAL.r * cellW + 1, cellW - 2, cellW - 2);

    // Grid lines
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let c = 0; c <= COLS; c++) {
      ctx.beginPath();
      ctx.moveTo(c * cellW, 0);
      ctx.lineTo(c * cellW, height);
      ctx.stroke();
    }
    for (let r = 0; r <= ROWS; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * cellW);
      ctx.lineTo(width, r * cellW);
      ctx.stroke();
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.max(10, Math.floor(cellW * 0.55))}px JetBrains Mono, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('S', (START.c + 0.5) * cellW, (START.r + 0.5) * cellW);
    ctx.fillText('G', (GOAL.c + 0.5) * cellW, (GOAL.r + 0.5) * cellW);
  }, [walls, result, step, dark]);

  const paintCell = (e: React.MouseEvent<HTMLCanvasElement>, startDrag: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const c = Math.floor(((e.clientX - rect.left) / rect.width) * COLS);
    const r = Math.floor(((e.clientY - rect.top) / rect.height) * ROWS);
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
    if ((r === START.r && c === START.c) || (r === GOAL.r && c === GOAL.c)) return;
    const k = keyOf(r, c);
    if (startDrag) {
      drawModeRef.current = walls.has(k) ? 'remove' : 'add';
    }
    if (!drawModeRef.current) return;
    setWalls((prev) => {
      const next = new Set(prev);
      if (drawModeRef.current === 'add') next.add(k);
      else next.delete(k);
      return next;
    });
  };

  return (
    <div className="grid lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="text-[var(--text-secondary)]">Click / kéo trên lưới để vẽ hoặc xóa tường chắn</span>
          <div className="flex items-center gap-3 text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[var(--green)]" /> Start</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-rose-500" /> Goal</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[var(--accent)]" /> Đã duyệt</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[var(--amber)]" /> Đường đi</span>
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas
            ref={canvasRef}
            className="w-full block cursor-crosshair select-none"
            onMouseDown={(e) => paintCell(e, true)}
            onMouseMove={(e) => {
              if (drawModeRef.current) paintCell(e, false);
            }}
            onMouseUp={() => (drawModeRef.current = null)}
            onMouseLeave={() => (drawModeRef.current = null)}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <MetricTile label="Số nút đã mở rộng" value={String(result.order.length)} tone="accent" />
          <MetricTile
            label="Độ dài đường đi"
            value={result.found ? `${result.path.length - 1} bước` : 'Không có đường'}
            tone={result.found ? 'green' : 'amber'}
          />
          <MetricTile
            label="Đảm bảo tối ưu?"
            value={algo === 'dfs' ? 'Không' : 'Có (ngắn nhất)'}
            tone={algo === 'dfs' ? 'amber' : 'cyan'}
          />
          <MetricTile label="Heuristic" value={algo === 'astar' ? 'Manhattan |Δx|+|Δy|' : 'Không dùng'} tone="default" />
        </div>
      </div>

      <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
          Thuật toán tìm kiếm
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              ['astar', 'A* Search'],
              ['bfs', 'BFS'],
              ['dijkstra', 'Dijkstra'],
              ['dfs', 'DFS'],
            ] as [SearchAlgo, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => setAlgo(k)}
              className={`px-2.5 py-2 rounded-md text-xs font-mono border cursor-pointer ${
                algo === k
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
          Bản đồ mẫu
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button onClick={() => setWalls(makePresetWalls('u-trap'))} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Sparkles className="w-3 h-3" /> Bẫy chữ U
          </button>
          <button onClick={() => setWalls(makePresetWalls('rooms'))} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Sparkles className="w-3 h-3" /> Chia phòng
          </button>
          <button onClick={() => setWalls(makePresetWalls('random'))} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Sparkles className="w-3 h-3" /> Ngẫu nhiên
          </button>
          <button onClick={() => setWalls(makePresetWalls('clear'))} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Eraser className="w-3 h-3" /> Xóa tường
          </button>
        </div>

        <SliderControl label="Tốc độ duyệt" value={speed} min={10} max={105} step={5} onChange={setSpeed} />

        <div className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]">
          <button
            onClick={() => {
              if (!playing && step >= maxStep) setStep(0);
              setPlaying((p) => !p);
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Tạm dừng' : 'Chạy lại'}
          </button>
          <button
            onClick={() => {
              setStep(0);
              setPlaying(true);
            }}
            className="px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
          So sánh số nút mở rộng giữa <strong>BFS</strong> và <strong>A*</strong> trên cùng bản đồ <em>Bẫy chữ U</em>: cả hai đều tìm ra đường ngắn nhất, nhưng A* hướng thẳng về Goal nên mở rộng ít nút hơn hẳn.
        </p>
      </div>
    </div>
  );
}
