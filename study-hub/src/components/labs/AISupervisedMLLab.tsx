import { useEffect, useMemo, useRef, useState } from 'react';
import { MetricTile, SliderControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type Mode = 'knn' | 'dt';
type Metric = 'l2' | 'l1';

interface Pt {
  x: number; // -3..3
  y: number; // -3..3
  cls: 0 | 1;
}

interface DTNode {
  isLeaf: boolean;
  pred: 0 | 1;
  entropy: number;
  count: number;
  axis?: 'x' | 'y';
  thresh?: number;
  ig?: number;
  left?: DTNode;
  right?: DTNode;
}

function makePreset(kind: 'linear' | 'circle' | 'xor' | 'noisy'): Pt[] {
  if (kind === 'linear') {
    return [
      { x: -2.1, y: -1.4, cls: 0 }, { x: -1.6, y: -0.4, cls: 0 }, { x: -1.2, y: -2.0, cls: 0 },
      { x: -0.7, y: -0.8, cls: 0 }, { x: -2.3, y: 0.5, cls: 0 }, { x: -0.4, y: -1.5, cls: 0 },
      { x: 1.5, y: 1.7, cls: 1 }, { x: 2.0, y: 0.8, cls: 1 }, { x: 0.9, y: 1.2, cls: 1 },
      { x: 1.8, y: -0.3, cls: 1 }, { x: 0.6, y: 2.1, cls: 1 }, { x: 1.1, y: 0.2, cls: 1 },
    ];
  }
  if (kind === 'circle') {
    const pts: Pt[] = [
      { x: 0.0, y: 0.2, cls: 1 }, { x: -0.5, y: -0.4, cls: 1 }, { x: 0.6, y: -0.3, cls: 1 },
      { x: -0.3, y: 0.6, cls: 1 }, { x: 0.5, y: 0.5, cls: 1 }, { x: 0.0, y: -0.7, cls: 1 },
    ];
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      pts.push({ x: Math.cos(ang) * 2.1, y: Math.sin(ang) * 2.0, cls: 0 });
    }
    return pts;
  }
  if (kind === 'xor') {
    return [
      { x: -1.8, y: 1.7, cls: 1 }, { x: -1.2, y: 1.2, cls: 1 }, { x: -2.0, y: 0.9, cls: 1 },
      { x: 1.7, y: -1.6, cls: 1 }, { x: 1.1, y: -1.1, cls: 1 }, { x: 2.1, y: -0.8, cls: 1 },
      { x: 1.6, y: 1.7, cls: 0 }, { x: 1.1, y: 1.1, cls: 0 }, { x: 2.0, y: 0.8, cls: 0 },
      { x: -1.7, y: -1.6, cls: 0 }, { x: -1.1, y: -1.0, cls: 0 }, { x: -2.1, y: -0.9, cls: 0 },
    ];
  }
  // noisy (great for showing k=1 overfitting!)
  return [
    { x: -2.0, y: 1.4, cls: 0 }, { x: -1.5, y: 0.4, cls: 0 }, { x: -1.8, y: -1.1, cls: 0 },
    { x: -0.8, y: 0.8, cls: 0 }, { x: -0.9, y: -0.7, cls: 0 }, { x: -1.3, y: -1.9, cls: 0 },
    { x: -1.2, y: 0.1, cls: 1 }, // outlier in class 0 region!
    { x: 1.8, y: 1.5, cls: 1 }, { x: 1.4, y: 0.5, cls: 1 }, { x: 2.0, y: -0.9, cls: 1 },
    { x: 0.9, y: 1.0, cls: 1 }, { x: 1.0, y: -0.6, cls: 1 }, { x: 1.5, y: -1.8, cls: 1 },
    { x: 1.2, y: 0.2, cls: 0 }, // outlier in class 1 region!
  ];
}

function entropyOf(pts: Pt[]): number {
  if (pts.length === 0) return 0;
  const c1 = pts.filter((p) => p.cls === 1).length;
  const p1 = c1 / pts.length;
  const p0 = 1 - p1;
  let h = 0;
  if (p1 > 0) h -= p1 * Math.log2(p1);
  if (p0 > 0) h -= p0 * Math.log2(p0);
  return h;
}

function buildTree(pts: Pt[], depth: number, maxDepth: number): DTNode {
  const c1 = pts.filter((p) => p.cls === 1).length;
  const pred: 0 | 1 = c1 >= pts.length - c1 ? 1 : 0;
  const ent = entropyOf(pts);

  if (depth >= maxDepth || ent < 1e-6 || pts.length <= 2) {
    return { isLeaf: true, pred, entropy: ent, count: pts.length };
  }

  let bestIG = -1;
  let bestAxis: 'x' | 'y' = 'x';
  let bestThresh = 0;
  let bestL: Pt[] = [];
  let bestR: Pt[] = [];

  for (const axis of ['x', 'y'] as const) {
    const vals = [...new Set(pts.map((p) => p[axis]))].sort((a, b) => a - b);
    for (let i = 0; i < vals.length - 1; i++) {
      const th = (vals[i] + vals[i + 1]) / 2;
      const left = pts.filter((p) => p[axis] <= th);
      const right = pts.filter((p) => p[axis] > th);
      if (left.length === 0 || right.length === 0) continue;
      const ig = ent - (left.length / pts.length) * entropyOf(left) - (right.length / pts.length) * entropyOf(right);
      if (ig > bestIG) {
        bestIG = ig;
        bestAxis = axis;
        bestThresh = th;
        bestL = left;
        bestR = right;
      }
    }
  }

  if (bestIG <= 1e-5) {
    return { isLeaf: true, pred, entropy: ent, count: pts.length };
  }

  return {
    isLeaf: false,
    pred,
    entropy: ent,
    count: pts.length,
    axis: bestAxis,
    thresh: bestThresh,
    ig: bestIG,
    left: buildTree(bestL, depth + 1, maxDepth),
    right: buildTree(bestR, depth + 1, maxDepth),
  };
}

function predictTree(node: DTNode, x: number, y: number): 0 | 1 {
  if (node.isLeaf || !node.axis || node.thresh === undefined) return node.pred;
  return (node.axis === 'x' ? x : y) <= node.thresh
    ? predictTree(node.left!, x, y)
    : predictTree(node.right!, x, y);
}

function countLeaves(node: DTNode): number {
  if (node.isLeaf) return 1;
  return countLeaves(node.left!) + countLeaves(node.right!);
}

export function AISupervisedMLLab({ dark }: { dark: boolean }) {
  const [mode, setMode] = useState<Mode>('knn');
  const [pts, setPts] = useState<Pt[]>(() => makePreset('noisy'));
  const [activeClass, setActiveClass] = useState<0 | 1>(1);

  // k-NN state
  const [k, setK] = useState(3);
  const [metric, setMetric] = useState<Metric>('l2');
  const [hoverPt, setHoverPt] = useState<{ x: number; y: number } | null>(null);

  // Decision Tree state
  const [maxDepth, setMaxDepth] = useState(3);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const tree = useMemo(() => buildTree(pts, 0, maxDepth), [pts, maxDepth]);

  const knnPredict = (x: number, y: number) => {
    if (pts.length === 0) return { pred: 1 as 0 | 1, neighbors: [] as Pt[] };
    const dist = (p: Pt) =>
      metric === 'l2' ? Math.hypot(p.x - x, p.y - y) : Math.abs(p.x - x) + Math.abs(p.y - y);
    const sorted = [...pts].sort((a, b) => dist(a) - dist(b));
    const neighbors = sorted.slice(0, Math.min(k, sorted.length));
    const votes1 = neighbors.filter((n) => n.cls === 1).length;
    return { pred: (votes1 * 2 >= neighbors.length ? 1 : 0) as 0 | 1, neighbors };
  };

  const accuracy = useMemo(() => {
    if (pts.length === 0) return 0;
    let ok = 0;
    for (const p of pts) {
      const pred = mode === 'knn' ? knnPredict(p.x, p.y).pred : predictTree(tree, p.x, p.y);
      if (pred === p.cls) ok++;
    }
    return (ok / pts.length) * 100;
  }, [pts, mode, k, metric, tree]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || 620);
    const h = 350;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const range = 3.0;
    const toX = (x: number) => ((x + range) / (2 * range)) * w;
    const toY = (y: number) => ((range - y) / (2 * range)) * h;

    // Decision region shading
    const cell = 10;
    for (let px = 0; px < w; px += cell) {
      for (let py = 0; py < h; py += cell) {
        const x = ((px / w) * 2 - 1) * range;
        const y = (1 - (py / h) * 2) * range;
        const pred = mode === 'knn' ? knnPredict(x, y).pred : predictTree(tree, x, y);
        ctx.fillStyle = pred === 1 ? 'rgba(63, 185, 80, 0.16)' : 'rgba(248, 81, 73, 0.16)';
        ctx.fillRect(px, py, cell, cell);
      }
    }

    // Axes
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(w, toY(0));
    ctx.moveTo(toX(0), 0);
    ctx.lineTo(toX(0), h);
    ctx.stroke();

    // Draw Decision Tree axis split lines
    if (mode === 'dt') {
      const drawSplits = (node: DTNode, xMin: number, xMax: number, yMin: number, yMax: number) => {
        if (node.isLeaf || !node.axis || node.thresh === undefined) return;
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        if (node.axis === 'x') {
          ctx.moveTo(toX(node.thresh), toY(yMin));
          ctx.lineTo(toX(node.thresh), toY(yMax));
          ctx.stroke();
          drawSplits(node.left!, xMin, node.thresh, yMin, yMax);
          drawSplits(node.right!, node.thresh, xMax, yMin, yMax);
        } else {
          ctx.moveTo(toX(xMin), toY(node.thresh));
          ctx.lineTo(toX(xMax), toY(node.thresh));
          ctx.stroke();
          drawSplits(node.left!, xMin, xMax, yMin, node.thresh);
          drawSplits(node.right!, xMin, xMax, node.thresh, yMax);
        }
        ctx.setLineDash([]);
      };
      drawSplits(tree, -range, range, -range, range);
    }

    // Draw k-NN hover neighbor lines
    if (mode === 'knn' && hoverPt) {
      const { neighbors, pred } = knnPredict(hoverPt.x, hoverPt.y);
      ctx.strokeStyle = pal.amber;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      for (const n of neighbors) {
        ctx.beginPath();
        ctx.moveTo(toX(hoverPt.x), toY(hoverPt.y));
        ctx.lineTo(toX(n.x), toY(n.y));
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.fillStyle = pred === 1 ? pal.green : pal.rose;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(toX(hoverPt.x), toY(hoverPt.y), 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Points
    for (const p of pts) {
      ctx.fillStyle = p.cls === 1 ? pal.green : pal.rose;
      ctx.strokeStyle = pal.bg;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(toX(p.x), toY(p.y), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }, [dark, mode, pts, k, metric, tree, hoverPt]);

  const toCoords = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: (((e.clientX - rect.left) / rect.width) * 2 - 1) * 3.0,
      y: (1 - ((e.clientY - rect.top) / rect.height) * 2) * 3.0,
    };
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['knn', '1. k-Nearest Neighbors (k-NN — Overfitting vs Underfitting)'],
            ['dt', '2. Cây quyết định (Decision Tree ID3 — Entropy & Information Gain)'],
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono text-[var(--text-muted)] font-semibold">Bộ dữ liệu mẫu:</div>
            <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
              {(
                [
                  ['noisy', 'Nhiễu (Overfit)'],
                  ['circle', 'Vòng đồng tâm'],
                  ['xor', 'XOR 4 góc'],
                  ['linear', 'Tuyến tính'],
                ] as ['noisy' | 'circle' | 'xor' | 'linear', string][]
              ).map(([p, lbl]) => (
                <button
                  key={p}
                  onClick={() => setPts(makePreset(p))}
                  className="py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-1.5">
            <button
              onClick={() => setActiveClass(1)}
              className={`flex-1 py-1.5 rounded text-xs font-mono border cursor-pointer ${
                activeClass === 1
                  ? 'bg-[var(--accent-soft)] text-[var(--green)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              + Lớp 1 (Xanh)
            </button>
            <button
              onClick={() => setActiveClass(0)}
              className={`flex-1 py-1.5 rounded text-xs font-mono border cursor-pointer ${
                activeClass === 0
                  ? 'bg-[var(--accent-soft)] text-[#f85149] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              + Lớp 0 (Đỏ)
            </button>
          </div>

          {mode === 'knn' ? (
            <>
              <SliderControl label="Số láng giềng k" value={k} min={1} max={13} step={2} onChange={setK} />
              <div className="flex gap-1.5 font-mono text-xs">
                {(
                  [
                    ['l2', 'Euclid (L2)'],
                    ['l1', 'Manhattan (L1)'],
                  ] as [Metric, string][]
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    onClick={() => setMetric(m)}
                    className={`flex-1 py-1.5 rounded border cursor-pointer ${
                      metric === m
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                        : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <div className="text-[11px] font-mono text-[var(--text-muted)]">
                Di chuột trên đồ thị để xem {k} láng giềng gần nhất. Thử <strong>k = 1</strong> (biên răng cưa, overfit điểm nhiễu) vs <strong>k = 7</strong> (biên mượt).
              </div>
            </>
          ) : (
            <>
              <SliderControl label="Độ sâu tối đa (max_depth)" value={maxDepth} min={1} max={5} step={1} onChange={setMaxDepth} />
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2.5 font-mono text-[11px] space-y-1">
                <div className="text-[var(--cyan)] font-semibold">Nút gốc (Root Split):</div>
                <div>Entropy ban đầu: H = {tree.entropy.toFixed(3)} bit</div>
                {!tree.isLeaf && tree.axis && tree.thresh !== undefined ? (
                  <>
                    <div>
                      Điều kiện chia: <strong>{tree.axis} ≤ {tree.thresh.toFixed(2)}</strong>
                    </div>
                    <div className="text-[var(--green)]">Information Gain: IG = {(tree.ig ?? 0).toFixed(3)} bit</div>
                  </>
                ) : (
                  <div className="text-[var(--text-muted)]">Nút lá thuần nhất</div>
                )}
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-8 space-y-3">
          <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-base)]">
            <canvas
              ref={canvasRef}
              onClick={(e) => setPts((prev) => [...prev, { ...toCoords(e), cls: activeClass }])}
              onMouseMove={(e) => mode === 'knn' && setHoverPt(toCoords(e))}
              onMouseLeave={() => setHoverPt(null)}
              className="w-full block cursor-crosshair"
              style={{ height: 350 }}
            />
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <MetricTile label="Tổng số mẫu" value={String(pts.length)} />
            <MetricTile
              label={mode === 'knn' ? 'Trạng thái k' : 'Số nút lá (vùng chia)'}
              value={
                mode === 'knn'
                  ? k === 1
                    ? 'k=1 (Dễ Overfit)'
                    : k >= 9
                      ? `k=${k} (Dễ Underfit)`
                      : `k=${k} (Cân bằng)`
                  : `${countLeaves(tree)} lá (depth ≤ ${maxDepth})`
              }
              tone="cyan"
            />
            <MetricTile label="Training Accuracy" value={`${accuracy.toFixed(1)}%`} tone="green" />
          </div>
        </div>
      </div>
    </div>
  );
}
