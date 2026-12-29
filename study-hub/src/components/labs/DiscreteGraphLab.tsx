import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, SkipForward, Sparkles } from 'lucide-react';
import { MetricTile, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

interface Vertex {
  id: number;
  label: string;
  x: number; // normalized [0, 1]
  y: number;
}

interface Edge {
  u: number;
  v: number;
  w: number;
}

interface MstStep {
  accepted: number[];
  rejected: number[];
  considering: number | null;
  msg: string;
  totalWeight: number;
}

const PRESETS: Record<string, { vertices: Vertex[]; edges: Edge[] }> = {
  network: {
    vertices: [
      { id: 0, label: 'A', x: 0.14, y: 0.5 },
      { id: 1, label: 'B', x: 0.34, y: 0.2 },
      { id: 2, label: 'C', x: 0.36, y: 0.8 },
      { id: 3, label: 'D', x: 0.55, y: 0.48 },
      { id: 4, label: 'E', x: 0.74, y: 0.2 },
      { id: 5, label: 'F', x: 0.74, y: 0.8 },
      { id: 6, label: 'G', x: 0.9, y: 0.5 },
    ],
    edges: [
      { u: 0, v: 1, w: 7 },
      { u: 0, v: 2, w: 5 },
      { u: 1, v: 2, w: 9 },
      { u: 1, v: 3, w: 8 },
      { u: 1, v: 4, w: 7 },
      { u: 2, v: 3, w: 15 },
      { u: 2, v: 5, w: 6 },
      { u: 3, v: 4, w: 5 },
      { u: 3, v: 5, w: 8 },
      { u: 4, v: 6, w: 9 },
      { u: 5, v: 6, w: 11 },
      { u: 4, v: 5, w: 4 },
    ],
  },
  ring: {
    vertices: [
      { id: 0, label: 'A', x: 0.5, y: 0.14 },
      { id: 1, label: 'B', x: 0.82, y: 0.35 },
      { id: 2, label: 'C', x: 0.74, y: 0.82 },
      { id: 3, label: 'D', x: 0.26, y: 0.82 },
      { id: 4, label: 'E', x: 0.18, y: 0.35 },
      { id: 5, label: 'F', x: 0.5, y: 0.52 },
    ],
    edges: [
      { u: 0, v: 1, w: 4 },
      { u: 1, v: 2, w: 6 },
      { u: 2, v: 3, w: 3 },
      { u: 3, v: 4, w: 5 },
      { u: 4, v: 0, w: 8 },
      { u: 0, v: 5, w: 2 },
      { u: 1, v: 5, w: 7 },
      { u: 2, v: 5, w: 4 },
      { u: 3, v: 5, w: 9 },
      { u: 4, v: 5, w: 1 },
    ],
  },
};

function makeRandomGraph(): { vertices: Vertex[]; edges: Edge[] } {
  const n = 7;
  const labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  const vertices: Vertex[] = labels.map((label, i) => {
    const ang = (i / n) * Math.PI * 2 - Math.PI / 2;
    const rad = i === 6 ? 0.04 : 0.34;
    return {
      id: i,
      label,
      x: 0.5 + rad * Math.cos(ang) + (Math.random() - 0.5) * 0.06,
      y: 0.5 + rad * Math.sin(ang) + (Math.random() - 0.5) * 0.06,
    };
  });
  const edges: Edge[] = [];
  const added = new Set<string>();
  const add = (u: number, v: number) => {
    const k = u < v ? `${u}-${v}` : `${v}-${u}`;
    if (added.has(k) || u === v) return;
    added.add(k);
    edges.push({ u, v, w: Math.floor(Math.random() * 14) + 1 });
  };
  for (let i = 0; i < 6; i++) {
    add(i, (i + 1) % 6);
    add(i, 6);
  }
  add(0, 2);
  add(1, 4);
  add(3, 5);
  return { vertices, edges };
}

function runMST(vertices: Vertex[], edges: Edge[], algo: 'kruskal' | 'prim'): MstStep[] {
  const steps: MstStep[] = [
    {
      accepted: [],
      rejected: [],
      considering: null,
      msg: algo === 'kruskal' ? 'Kruskal: Sắp xếp cạnh theo trọng số tăng dần.' : 'Prim: Bắt đầu từ đỉnh A.',
      totalWeight: 0,
    },
  ];
  const accepted: number[] = [];
  const rejected: number[] = [];
  let totalWeight = 0;

  if (algo === 'kruskal') {
    const parent = vertices.map((_, i) => i);
    const find = (x: number): number => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const order = edges.map((e, i) => ({ ...e, idx: i })).sort((a, b) => a.w - b.w);

    for (const e of order) {
      const ru = find(e.u);
      const rv = find(e.v);
      const name = `${vertices[e.u].label}–${vertices[e.v].label} (w=${e.w})`;
      if (ru !== rv) {
        parent[ru] = rv;
        accepted.push(e.idx);
        totalWeight += e.w;
        steps.push({
          accepted: [...accepted],
          rejected: [...rejected],
          considering: e.idx,
          msg: `Chọn ${name} — không tạo chu trình.`,
          totalWeight,
        });
        if (accepted.length === vertices.length - 1) break;
      } else {
        rejected.push(e.idx);
        steps.push({
          accepted: [...accepted],
          rejected: [...rejected],
          considering: e.idx,
          msg: `Bỏ qua ${name} — tạo chu trình!`,
          totalWeight,
        });
      }
    }
  } else {
    const inTree = new Set<number>([0]);
    while (inTree.size < vertices.length) {
      let bestIdx = -1;
      let bestW = Infinity;
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const aIn = inTree.has(e.u);
        const bIn = inTree.has(e.v);
        if (aIn !== bIn && e.w < bestW) {
          bestW = e.w;
          bestIdx = i;
        }
      }
      if (bestIdx === -1) break;
      const e = edges[bestIdx];
      inTree.add(e.u);
      inTree.add(e.v);
      accepted.push(bestIdx);
      totalWeight += e.w;
      steps.push({
        accepted: [...accepted],
        rejected: [],
        considering: bestIdx,
        msg: `Mở rộng cây bằng cạnh nhỏ nhất ${vertices[e.u].label}–${vertices[e.v].label} (w=${e.w}).`,
        totalWeight,
      });
    }
  }

  return steps;
}

export function DiscreteGraphLab({ dark }: { dark: boolean }) {
  const [algo, setAlgo] = useState<'kruskal' | 'prim'>('kruskal');
  const [vertices, setVertices] = useState<Vertex[]>(PRESETS.network.vertices);
  const [edges, setEdges] = useState<Edge[]>(PRESETS.network.edges);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragIdxRef = useRef<number | null>(null);
  const height = 380;

  const steps = useMemo(() => runMST(vertices, edges, algo), [vertices, edges, algo]);
  const cur = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStepIdx((s) => {
        if (s >= steps.length - 1) {
          setPlaying(false);
          return steps.length - 1;
        }
        return s + 1;
      });
    }, Math.round(850 / speed));
    return () => window.clearInterval(id);
  }, [playing, steps.length, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 680;
    const ctx = setupHiDPICanvas(canvas, width, height);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const accSet = new Set(cur.accepted);
    const rejSet = new Set(cur.rejected);

    // Draw edges
    edges.forEach((e, idx) => {
      const a = vertices[e.u];
      const b = vertices[e.v];
      const x1 = a.x * width;
      const y1 = a.y * height;
      const x2 = b.x * width;
      const y2 = b.y * height;

      ctx.save();
      if (idx === cur.considering) {
        ctx.strokeStyle = accSet.has(idx) ? pal.green : pal.rose;
        ctx.lineWidth = 4;
      } else if (accSet.has(idx)) {
        ctx.strokeStyle = pal.green;
        ctx.lineWidth = 3;
      } else if (rejSet.has(idx)) {
        ctx.strokeStyle = dark ? 'rgba(248, 81, 73, 0.35)' : 'rgba(207, 34, 46, 0.3)';
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.6;
      } else {
        ctx.strokeStyle = pal.axis;
        ctx.lineWidth = 1.6;
      }
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();

      // Weight badge
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      ctx.beginPath();
      ctx.arc(mx, my, 10, 0, Math.PI * 2);
      ctx.fillStyle = pal.bg;
      ctx.fill();
      ctx.strokeStyle = accSet.has(idx) ? pal.green : pal.grid;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = accSet.has(idx) ? pal.green : pal.text;
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(e.w), mx, my);
    });

    // Draw vertices
    for (const v of vertices) {
      const vx = v.x * width;
      const vy = v.y * height;
      ctx.beginPath();
      ctx.arc(vx, vy, 16, 0, Math.PI * 2);
      ctx.fillStyle = pal.accent;
      ctx.fill();
      ctx.strokeStyle = pal.bg;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(v.label, vx, vy + 0.5);
    }
  }, [vertices, edges, cur, dark]);

  const loadGraph = (g: { vertices: Vertex[]; edges: Edge[] }) => {
    setPlaying(false);
    setVertices(g.vertices);
    setEdges(g.edges);
    setStepIdx(0);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const idx = vertices.findIndex((v) => Math.hypot(v.x * rect.width - px, v.y * height - py) < 20);
    if (idx >= 0) dragIdxRef.current = idx;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (dragIdxRef.current === null) return;
    const rect = canvasRef.current!.getBoundingClientRect();
    const nx = Math.max(0.06, Math.min(0.94, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0.08, Math.min(0.92, (e.clientY - rect.top) / height));
    const idx = dragIdxRef.current;
    setVertices((prev) => prev.map((v, i) => (i === idx ? { ...v, x: nx, y: ny } : v)));
  };

  return (
    <div className="grid lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="text-[var(--text-secondary)]">Kéo đỉnh để sắp lại đồ thị · Bước {stepIdx}/{steps.length - 1}</span>
          <span className="text-[var(--cyan)]">{cur.msg}</span>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas
            ref={canvasRef}
            className="w-full block cursor-grab active:cursor-grabbing select-none"
            style={{ height }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={() => (dragIdxRef.current = null)}
            onMouseLeave={() => (dragIdxRef.current = null)}
          />
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <MetricTile label="Tổng trọng số MST" value={String(cur.totalWeight)} tone="green" />
          <MetricTile label="Số cạnh đã chọn" value={`${cur.accepted.length} / ${vertices.length - 1}`} tone="accent" />
          <MetricTile label="Cạnh loại (tạo chu trình)" value={String(cur.rejected.length)} tone="amber" />
        </div>
      </div>

      <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">Thuật toán MST</div>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              ['kruskal', 'Kruskal (DSU)'],
              ['prim', 'Prim (từ A)'],
            ] as ['kruskal' | 'prim', string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => {
                setPlaying(false);
                setAlgo(k);
                setStepIdx(0);
              }}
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
          Đồ thị mẫu
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <button onClick={() => loadGraph(PRESETS.network)} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Sparkles className="w-3 h-3" /> 7 đỉnh
          </button>
          <button onClick={() => loadGraph(PRESETS.ring)} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Sparkles className="w-3 h-3" /> Vòng
          </button>
          <button onClick={() => loadGraph(makeRandomGraph())} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Sparkles className="w-3 h-3" /> Ngẫu nhiên
          </button>
        </div>

        <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2.5">
          <SpeedControl value={speed} onChange={setSpeed} />
          <div className="flex gap-1.5">
          <button
            onClick={() => {
              if (!playing && stepIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Tạm dừng' : 'Chạy'}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(steps.length - 1, s + 1));
            }}
            className="px-2.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer"
            title="Bước tiếp"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="px-2.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          </div>
        </div>

        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
          Cả <strong>Kruskal</strong> và <strong>Prim</strong> đều cho ra cùng một tổng trọng số nhỏ nhất cho cây khung có đúng $|V|-1$ cạnh.
        </p>
      </div>
    </div>
  );
}
