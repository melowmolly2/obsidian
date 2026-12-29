import { useEffect, useMemo, useRef, useState } from 'react';
import { FastForward, Pause, Play, RefreshCw, RotateCcw, SkipForward } from 'lucide-react';
import { MetricTile, SliderControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type Mode = 'alphabeta' | 'gd';

interface ABStep {
  msg: string;
  activeNode: string | null;
  activeLeaf: number | null;
  nodeVals: Record<string, number>;
  prunedLeaves: number[];
  evaluatedLeaves: number;
  alpha: number;
  beta: number;
}

const fmtInf = (v: number) => (v === Infinity ? '+∞' : v === -Infinity ? '−∞' : String(v));

function buildAlphaBetaSteps(leaves: number[]): ABStep[] {
  const steps: ABStep[] = [];
  const nodeVals: Record<string, number> = {};
  const pruned = new Set<number>();
  let evaluated = 0;

  const snap = (msg: string, activeNode: string | null, activeLeaf: number | null, alpha: number, beta: number) => {
    steps.push({
      msg,
      activeNode,
      activeLeaf,
      nodeVals: { ...nodeVals },
      prunedLeaves: Array.from(pruned),
      evaluatedLeaves: evaluated,
      alpha,
      beta,
    });
  };

  snap('Khởi tạo tại gốc ROOT (MAX) với α = −∞, β = +∞.', 'ROOT', null, -Infinity, Infinity);

  const maxLeafPair = (name: string, startLeaf: number, alpha: number, beta: number): number => {
    let best = -Infinity;
    snap(`Đi xuống nút ${name} (MAX) với [α=${fmtInf(alpha)}, β=${fmtInf(beta)}].`, name, null, alpha, beta);
    for (let i = 0; i < 2; i++) {
      const idx = startLeaf + i;
      const v = leaves[idx];
      evaluated++;
      best = Math.max(best, v);
      alpha = Math.max(alpha, best);
      nodeVals[name] = best;
      snap(
        `Đánh giá Lá ${idx + 1} = ${v} → cập nhật ${name} = ${best}, α = ${fmtInf(alpha)}.`,
        name,
        idx,
        alpha,
        beta
      );
      if (beta <= alpha && i === 0) {
        pruned.add(startLeaf + 1);
        snap(
          `✂ CẮT TỈA BETA tại ${name}: β (${fmtInf(beta)}) ≤ α (${fmtInf(alpha)}) → bỏ qua Lá ${startLeaf + 2}!`,
          name,
          startLeaf + 1,
          alpha,
          beta
        );
        break;
      }
    }
    return best;
  };

  const minNode = (name: string, startLeaf: number, alpha: number, beta: number): number => {
    let best = Infinity;
    snap(`Đi xuống nút ${name} (MIN) với [α=${fmtInf(alpha)}, β=${fmtInf(beta)}].`, name, null, alpha, beta);
    for (let c = 0; c < 2; c++) {
      const childName = `${name}${c === 0 ? 'L' : 'R'}`;
      const val = maxLeafPair(childName, startLeaf + c * 2, alpha, beta);
      best = Math.min(best, val);
      beta = Math.min(beta, best);
      nodeVals[name] = best;
      snap(
        `Quay lui về ${name} (MIN): nhận ${val} từ ${childName} → ${name} = ${best}, β = ${fmtInf(beta)}.`,
        name,
        null,
        alpha,
        beta
      );
      if (beta <= alpha && c === 0) {
        pruned.add(startLeaf + 2);
        pruned.add(startLeaf + 3);
        snap(
          `✂ CẮT TỈA ALPHA tại ${name}: β (${fmtInf(beta)}) ≤ α (${fmtInf(alpha)}) → cắt toàn bộ nhánh ${name}R (Lá ${startLeaf + 3}, ${startLeaf + 4})!`,
          `${name}R`,
          null,
          alpha,
          beta
        );
        break;
      }
    }
    return best;
  };

  let alpha = -Infinity;
  const beta = Infinity;
  const vL = minNode('L', 0, alpha, beta);
  alpha = Math.max(alpha, vL);
  nodeVals['ROOT'] = vL;
  snap(`Quay lui về ROOT (MAX): nhánh trái trả về ${vL} → cập nhật α = ${vL}.`, 'ROOT', null, alpha, beta);

  const vR = minNode('R', 4, alpha, beta);
  const rootVal = Math.max(vL, vR);
  nodeVals['ROOT'] = rootVal;
  snap(
    `Hoàn tất Alpha–Beta! Giá trị tối ưu ROOT = ${rootVal} (đã duyệt ${evaluated}/8 lá, cắt tỉa ${pruned.size} lá).`,
    'ROOT',
    null,
    rootVal,
    beta
  );

  return steps;
}

interface DataPt {
  x: number;
  y: number;
  cls: 0 | 1;
}

const DEFAULT_PTS: DataPt[] = [
  { x: -2.2, y: -1.6, cls: 0 },
  { x: -1.8, y: -0.5, cls: 0 },
  { x: -1.1, y: -1.9, cls: 0 },
  { x: -0.8, y: -0.7, cls: 0 },
  { x: -2.5, y: 0.4, cls: 0 },
  { x: 1.4, y: 1.8, cls: 1 },
  { x: 2.1, y: 0.9, cls: 1 },
  { x: 0.9, y: 1.2, cls: 1 },
  { x: 1.9, y: -0.2, cls: 1 },
  { x: 0.5, y: 2.2, cls: 1 },
];

export function AIMinimaxGDLab({ dark }: { dark: boolean }) {
  const [mode, setMode] = useState<Mode>('alphabeta');

  // Alpha-Beta state + animation
  const [leaves, setLeaves] = useState<number[]>([3, 5, 6, 9, 1, 2, 0, -1]);
  const [abStepIdx, setAbStepIdx] = useState<number>(999);
  const [abPlaying, setAbPlaying] = useState(false);

  // Gradient Descent 2D Logistic Regression state + live animation
  const [pts, setPts] = useState<DataPt[]>(DEFAULT_PTS);
  const [activeClass, setActiveClass] = useState<0 | 1>(1);
  const [lr, setLr] = useState(0.25);
  const [weights, setWeights] = useState({ w1: -0.3, w2: 0.2, b: 0, epoch: 0 });
  const [gdPlaying, setGdPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const abSteps = useMemo(() => buildAlphaBetaSteps(leaves), [leaves]);
  const safeAbIdx = Math.min(abStepIdx, abSteps.length - 1);
  const ab = abSteps[safeAbIdx];
  const prunedSet = useMemo(() => new Set(ab.prunedLeaves), [ab.prunedLeaves]);

  useEffect(() => {
    if (!abPlaying) return;
    const id = window.setInterval(() => {
      setAbStepIdx((s) => {
        if (s >= abSteps.length - 1) {
          setAbPlaying(false);
          return abSteps.length - 1;
        }
        return s + 1;
      });
    }, 680);
    return () => window.clearInterval(id);
  }, [abPlaying, abSteps.length]);

  const gdLoss = useMemo(() => {
    if (pts.length === 0) return 0;
    let total = 0;
    for (const p of pts) {
      const z = weights.w1 * p.x + weights.w2 * p.y + weights.b;
      const prob = 1 / (1 + Math.exp(-z));
      const c = Math.min(1 - 1e-7, Math.max(1e-7, prob));
      total += -(p.cls * Math.log(c) + (1 - p.cls) * Math.log(1 - c));
    }
    return total / pts.length;
  }, [pts, weights]);

  const stepGD = (steps = 15) => {
    setWeights((prev) => {
      let { w1, w2, b, epoch } = prev;
      for (let s = 0; s < steps; s++) {
        let gw1 = 0;
        let gw2 = 0;
        let gb = 0;
        for (const p of pts) {
          const z = w1 * p.x + w2 * p.y + b;
          const err = 1 / (1 + Math.exp(-z)) - p.cls;
          gw1 += err * p.x;
          gw2 += err * p.y;
          gb += err;
        }
        const inv = 1 / Math.max(1, pts.length);
        w1 -= lr * gw1 * inv;
        w2 -= lr * gw2 * inv;
        b -= lr * gb * inv;
        epoch++;
      }
      return { w1, w2, b, epoch };
    });
  };

  useEffect(() => {
    if (!gdPlaying || mode !== 'gd') return;
    const id = window.setInterval(() => {
      stepGD(2);
    }, 90);
    return () => window.clearInterval(id);
  }, [gdPlaying, mode, pts, lr]);

  useEffect(() => {
    if (mode !== 'gd') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || 640);
    const h = 340;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const range = 3.2;
    const toX = (x: number) => ((x + range) / (2 * range)) * w;
    const toY = (y: number) => ((range - y) / (2 * range)) * h;

    const step = 12;
    for (let px = 0; px < w; px += step) {
      for (let py = 0; py < h; py += step) {
        const x = ((px / w) * 2 - 1) * range;
        const y = (1 - (py / h) * 2) * range;
        const prob = 1 / (1 + Math.exp(-(weights.w1 * x + weights.w2 * y + weights.b)));
        ctx.fillStyle =
          prob >= 0.5
            ? `rgba(63, 185, 80, ${((prob - 0.5) * 0.35).toFixed(3)})`
            : `rgba(248, 81, 73, ${((0.5 - prob) * 0.35).toFixed(3)})`;
        ctx.fillRect(px, py, step, step);
      }
    }

    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(w, toY(0));
    ctx.moveTo(toX(0), 0);
    ctx.lineTo(toX(0), h);
    ctx.stroke();

    if (Math.abs(weights.w2) > 1e-4) {
      const yA = (-weights.w1 * -range - weights.b) / weights.w2;
      const yB = (-weights.w1 * range - weights.b) / weights.w2;
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(toX(-range), toY(yA));
      ctx.lineTo(toX(range), toY(yB));
      ctx.stroke();
    }

    for (const p of pts) {
      ctx.fillStyle = p.cls === 1 ? pal.green : pal.rose;
      ctx.strokeStyle = pal.bg;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(toX(p.x), toY(p.y), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }, [dark, mode, pts, weights]);

  const handleGDClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 3.2;
    const y = (1 - ((e.clientY - rect.top) / rect.height) * 2) * 3.2;
    setPts((prev) => [...prev, { x, y, cls: activeClass }]);
  };

  const acc = useMemo(() => {
    if (pts.length === 0) return 0;
    let ok = 0;
    for (const p of pts) {
      const pred = weights.w1 * p.x + weights.w2 * p.y + weights.b >= 0 ? 1 : 0;
      if (pred === p.cls) ok++;
    }
    return (ok / pts.length) * 100;
  }, [pts, weights]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['alphabeta', '1. Minimax & Cắt tỉa Alpha–Beta'],
            ['gd', '2. Gradient Descent & Phân loại Logistic 2D'],
          ] as [Mode, string][]
        ).map(([m, lbl]) => (
          <button
            key={m}
            onClick={() => {
              setAbPlaying(false);
              setGdPlaying(false);
              setMode(m);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
              mode === m
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {mode === 'alphabeta' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                if (!abPlaying && safeAbIdx >= abSteps.length - 1) setAbStepIdx(0);
                setAbPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
            >
              {abPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {abPlaying ? 'Tạm dừng' : safeAbIdx >= abSteps.length - 1 ? 'Chạy lại từng nút' : 'Tiếp tục'}
            </button>
            <button
              onClick={() => {
                setAbPlaying(false);
                setAbStepIdx((s) => (s >= abSteps.length - 1 ? 0 : s + 1));
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-primary)] cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" /> +1 bước
            </button>
            <button
              onClick={() => {
                setAbPlaying(false);
                setAbStepIdx(abSteps.length - 1);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              <FastForward className="w-3.5 h-3.5" /> Cuối
            </button>
            <button
              onClick={() => {
                setLeaves(Array.from({ length: 8 }, () => Math.floor(Math.random() * 19) - 5));
                setAbStepIdx(0);
                setAbPlaying(true);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Ngẫu nhiên
            </button>
            <button
              onClick={() => {
                setLeaves([3, 5, 6, 9, 1, 2, 0, -1]);
                setAbStepIdx(0);
                setAbPlaying(true);
              }}
              className="px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              Mẫu cắt tỉa mạnh
            </button>
          </div>

          <div className="px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-xs text-[var(--cyan)] flex items-center justify-between gap-2">
            <span>{ab.msg}</span>
            <span className="shrink-0 text-[var(--text-muted)]">
              Bước {safeAbIdx}/{abSteps.length - 1} · [α={fmtInf(ab.alpha)}, β={fmtInf(ab.beta)}]
            </span>
          </div>

          {/* Editable leaf values */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {leaves.map((v, i) => (
              <label key={i} className="block text-center">
                <span className="text-[10px] font-mono text-[var(--text-muted)]">Lá {i + 1}</span>
                <input
                  type="number"
                  value={v}
                  onChange={(e) => {
                    const n = parseInt(e.target.value, 10);
                    if (Number.isNaN(n)) return;
                    setLeaves((prev) => prev.map((x, idx) => (idx === i ? n : x)));
                    setAbPlaying(false);
                    setAbStepIdx(999);
                  }}
                  className={`w-full mt-0.5 px-1 py-1 rounded border text-center font-mono text-xs bg-[var(--bg-base)] ${
                    prunedSet.has(i)
                      ? 'border-[#f85149] text-[var(--text-muted)] line-through opacity-70'
                      : ab.activeLeaf === i
                        ? 'border-[var(--amber)] text-[var(--amber)] font-bold'
                        : 'border-[var(--border-subtle)] text-[var(--text-primary)]'
                  }`}
                />
              </label>
            ))}
          </div>

          {/* SVG Game Tree */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] overflow-x-auto">
            <svg viewBox="0 0 640 270" className="w-full min-w-[520px] h-[260px]">
              {[160, 480].map((x1, i) => (
                <line key={i} x1={320} y1={34} x2={x1} y2={102} stroke="var(--border-strong)" strokeWidth={1.8} />
              ))}
              {[
                { px: 160, x: 80, pruned: false },
                { px: 160, x: 240, pruned: prunedSet.has(2) && prunedSet.has(3) },
                { px: 480, x: 400, pruned: false },
                { px: 480, x: 560, pruned: prunedSet.has(6) && prunedSet.has(7) },
              ].map((e, i) => (
                <line
                  key={i}
                  x1={e.px}
                  y1={102}
                  x2={e.x}
                  y2={172}
                  stroke={e.pruned ? '#f85149' : 'var(--border-strong)'}
                  strokeDasharray={e.pruned ? '5 4' : undefined}
                  strokeWidth={1.8}
                />
              ))}
              {leaves.map((_, idx) => {
                const parentX = [80, 240, 400, 560][Math.floor(idx / 2)];
                const lx = 40 + idx * 80;
                const pruned = prunedSet.has(idx);
                const isActive = ab.activeLeaf === idx;
                return (
                  <line
                    key={idx}
                    x1={parentX}
                    y1={172}
                    x2={lx}
                    y2={236}
                    stroke={pruned ? '#f85149' : isActive ? '#d29922' : 'var(--border-strong)'}
                    strokeDasharray={pruned ? '4 4' : undefined}
                    strokeWidth={isActive ? 2.8 : 1.6}
                  />
                );
              })}

              {/* Root MAX */}
              <g>
                <circle
                  cx={320}
                  cy={34}
                  r={20}
                  fill={ab.activeNode === 'ROOT' ? 'rgba(210,153,34,0.22)' : 'var(--accent-soft)'}
                  stroke={ab.activeNode === 'ROOT' ? '#d29922' : 'var(--accent)'}
                  strokeWidth={ab.activeNode === 'ROOT' ? 3 : 2}
                />
                <text x={320} y={38} textAnchor="middle" fill="var(--accent)" fontSize={13} fontWeight={700} fontFamily="ui-monospace">
                  {ab.nodeVals['ROOT'] ?? '?'}
                </text>
                <text x={348} y={38} fill="var(--text-muted)" fontSize={10} fontFamily="ui-monospace">MAX</text>
              </g>

              {/* Level 1 MIN */}
              {[
                { key: 'L', x: 160 },
                { key: 'R', x: 480 },
              ].map((n) => {
                const isAct = ab.activeNode === n.key;
                return (
                  <g key={n.key}>
                    <circle
                      cx={n.x}
                      cy={102}
                      r={18}
                      fill={isAct ? 'rgba(210,153,34,0.22)' : 'var(--bg-elevated)'}
                      stroke={isAct ? '#d29922' : 'var(--cyan)'}
                      strokeWidth={isAct ? 3 : 2}
                    />
                    <text x={n.x} y={106} textAnchor="middle" fill="var(--text-primary)" fontSize={12} fontWeight={700} fontFamily="ui-monospace">
                      {ab.nodeVals[n.key] ?? '?'}
                    </text>
                    <text x={n.x + 24} y={106} fill="var(--text-muted)" fontSize={10} fontFamily="ui-monospace">MIN</text>
                  </g>
                );
              })}

              {/* Level 2 MAX */}
              {[
                { key: 'LL', x: 80, leavesIdx: [0, 1] },
                { key: 'LR', x: 240, leavesIdx: [2, 3] },
                { key: 'RL', x: 400, leavesIdx: [4, 5] },
                { key: 'RR', x: 560, leavesIdx: [6, 7] },
              ].map((n) => {
                const val = ab.nodeVals[n.key];
                const pruned = prunedSet.has(n.leavesIdx[0]) && prunedSet.has(n.leavesIdx[1]);
                const isAct = ab.activeNode === n.key;
                return (
                  <g key={n.key}>
                    <circle
                      cx={n.x}
                      cy={172}
                      r={16}
                      fill={isAct ? 'rgba(210,153,34,0.22)' : 'var(--bg-elevated)'}
                      stroke={pruned ? '#f85149' : isAct ? '#d29922' : 'var(--green)'}
                      strokeDasharray={pruned ? '3 3' : undefined}
                      strokeWidth={isAct ? 3 : 2}
                    />
                    <text
                      x={n.x}
                      y={176}
                      textAnchor="middle"
                      fill={pruned ? '#f85149' : 'var(--text-primary)'}
                      fontSize={11}
                      fontWeight={700}
                      fontFamily="ui-monospace"
                    >
                      {pruned ? '✂' : val ?? '?'}
                    </text>
                  </g>
                );
              })}

              {/* Leaves */}
              {leaves.map((v, idx) => {
                const lx = 40 + idx * 80;
                const pruned = prunedSet.has(idx);
                const isAct = ab.activeLeaf === idx;
                return (
                  <g key={idx}>
                    <rect
                      x={lx - 18}
                      y={222}
                      width={36}
                      height={26}
                      rx={5}
                      fill={
                        pruned
                          ? 'rgba(248,81,73,0.12)'
                          : isAct
                            ? 'rgba(210,153,34,0.26)'
                            : 'var(--bg-elevated)'
                      }
                      stroke={pruned ? '#f85149' : isAct ? '#d29922' : 'var(--border-strong)'}
                      strokeWidth={isAct ? 2.4 : 1.5}
                    />
                    <text
                      x={lx}
                      y={239}
                      textAnchor="middle"
                      fill={pruned ? '#f85149' : 'var(--text-primary)'}
                      fontSize={12}
                      fontWeight={700}
                      fontFamily="ui-monospace"
                      textDecoration={pruned ? 'line-through' : undefined}
                    >
                      {v}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <MetricTile label="Giá trị tại gốc ROOT" value={String(ab.nodeVals['ROOT'] ?? 'Đang duyệt')} tone="accent" />
            <MetricTile label="Số lá đã duyệt" value={`${ab.evaluatedLeaves} / 8`} tone="green" />
            <MetricTile label="Số lá cắt tỉa (tiết kiệm)" value={`${prunedSet.size} lá`} tone="amber" />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
            <div className="flex gap-1.5">
              <button
                onClick={() => setActiveClass(1)}
                className={`flex-1 py-1.5 rounded text-xs font-mono border cursor-pointer ${
                  activeClass === 1
                    ? 'bg-[var(--accent-soft)] text-[var(--green)] border-[var(--accent-border)] font-semibold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                + Điểm Lớp 1 (Xanh)
              </button>
              <button
                onClick={() => setActiveClass(0)}
                className={`flex-1 py-1.5 rounded text-xs font-mono border cursor-pointer ${
                  activeClass === 0
                    ? 'bg-[var(--accent-soft)] text-[var(--amber)] border-[var(--accent-border)] font-semibold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                + Điểm Lớp 0 (Đỏ)
              </button>
            </div>
            <SliderControl label="Tốc độ học η (Learning Rate)" value={lr} min={0.05} max={1.0} step={0.05} onChange={setLr} />
            <button
              onClick={() => setGdPlaying((p) => !p)}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
            >
              {gdPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {gdPlaying ? 'Tạm dừng huấn luyện' : 'Chạy liên tục (Live GD)'}
            </button>
            <button
              onClick={() => {
                setGdPlaying(false);
                stepGD(20);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-primary)] cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" /> Bước nhanh +20 epoch
            </button>
            <button
              onClick={() => {
                setGdPlaying(false);
                setWeights({ w1: -0.3, w2: 0.2, b: 0, epoch: 0 });
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset trọng số (w₁, w₂, b)
            </button>
            <div className="text-[11px] font-mono text-[var(--text-muted)]">
              Click lên mặt phẳng để thêm dữ liệu mới. Biên quyết định: w₁x + w₂y + b = 0.
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-base)]">
              <canvas
                ref={canvasRef}
                onClick={handleGDClick}
                className="w-full block cursor-crosshair"
                style={{ height: 340 }}
              />
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <MetricTile label="Epoch" value={String(weights.epoch)} />
              <MetricTile label="Binary Cross-Entropy Loss" value={gdLoss.toFixed(4)} tone="amber" />
              <MetricTile label="Độ chính xác (Accuracy)" value={`${acc.toFixed(1)}%`} tone="green" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
