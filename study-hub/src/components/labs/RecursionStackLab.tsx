import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { MetricTile, SliderControl, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type RecKind = 'fib' | 'fact' | 'hanoi';

interface TreeNode {
  id: number;
  label: string;
  parentId: number | null;
  children: number[];
  depth: number;
  retVal?: string;
  memoHit?: boolean;
}

interface TraceStep {
  activeId: number;
  stack: { id: number; label: string }[];
  returnedIds: Set<number>;
  visibleIds: Set<number>;
  memoIds: Set<number>;
  action: string;
}

function buildTrace(kind: RecKind, n: number, useMemoize: boolean): { nodes: TreeNode[]; steps: TraceStep[] } {
  const nodes: TreeNode[] = [];
  const steps: TraceStep[] = [];
  const stack: { id: number; label: string }[] = [];
  const returnedIds = new Set<number>();
  const visibleIds = new Set<number>();
  const memoIds = new Set<number>();

  const pushSnap = (activeId: number, action: string) => {
    steps.push({
      activeId,
      stack: [...stack],
      returnedIds: new Set(returnedIds),
      visibleIds: new Set(visibleIds),
      memoIds: new Set(memoIds),
      action,
    });
  };

  const makeNode = (label: string, parentId: number | null, depth: number) => {
    const id = nodes.length;
    nodes.push({ id, label, parentId, children: [], depth });
    if (parentId !== null) nodes[parentId].children.push(id);
    visibleIds.add(id);
    return id;
  };

  if (kind === 'fib') {
    const cache = new Map<number, number>();
    const fib = (k: number, parentId: number | null, depth: number): number => {
      const id = makeNode(`fib(${k})`, parentId, depth);
      stack.push({ id, label: `fib(${k})` });
      pushSnap(id, `PUSH fib(${k})`);

      if (useMemoize && cache.has(k)) {
        const val = cache.get(k)!;
        nodes[id].retVal = String(val);
        nodes[id].memoHit = true;
        memoIds.add(id);
        returnedIds.add(id);
        stack.pop();
        pushSnap(id, `CACHE HIT fib(${k}) = ${val}`);
        return val;
      }

      let res: number;
      if (k <= 1) {
        res = k;
      } else {
        res = fib(k - 1, id, depth + 1) + fib(k - 2, id, depth + 1);
      }
      if (useMemoize) cache.set(k, res);
      nodes[id].retVal = String(res);
      returnedIds.add(id);
      stack.pop();
      pushSnap(id, `RETURN fib(${k}) = ${res}`);
      return res;
    };
    fib(n, null, 0);
  } else if (kind === 'fact') {
    const fact = (k: number, parentId: number | null, depth: number): number => {
      const id = makeNode(`fact(${k})`, parentId, depth);
      stack.push({ id, label: `fact(${k})` });
      pushSnap(id, `PUSH fact(${k})`);
      const res = k <= 1 ? 1 : k * fact(k - 1, id, depth + 1);
      nodes[id].retVal = String(res);
      returnedIds.add(id);
      stack.pop();
      pushSnap(id, `RETURN fact(${k}) = ${res}`);
      return res;
    };
    fact(n, null, 0);
  } else {
    const hanoi = (k: number, from: string, to: string, aux: string, parentId: number | null, depth: number) => {
      const lbl = `H(${k},${from}→${to})`;
      const id = makeNode(lbl, parentId, depth);
      stack.push({ id, label: lbl });
      pushSnap(id, `PUSH ${lbl}`);
      if (k === 1) {
        nodes[id].retVal = `${from}→${to}`;
      } else {
        hanoi(k - 1, from, aux, to, id, depth + 1);
        hanoi(k - 1, aux, to, from, id, depth + 1);
        nodes[id].retVal = 'OK';
      }
      returnedIds.add(id);
      stack.pop();
      pushSnap(id, `POP ${lbl}`);
    };
    hanoi(n, 'A', 'C', 'B', null, 0);
  }

  return { nodes, steps };
}

export function RecursionStackLab({ dark }: { dark: boolean }) {
  const [kind, setKind] = useState<RecKind>('fib');
  const [n, setN] = useState(4);
  const [useMemoize, setUseMemoize] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { nodes, steps } = useMemo(() => buildTrace(kind, n, useMemoize), [kind, n, useMemoize]);
  const cur = steps[Math.min(stepIdx, steps.length - 1)];
  const maxDepth = useMemo(() => Math.max(...steps.map((s) => s.stack.length), 1), [steps]);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [kind, n, useMemoize]);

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
    }, Math.round(450 / speed));
    return () => window.clearInterval(id);
  }, [playing, steps.length, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !cur) return;
    const w = canvas.parentElement?.clientWidth || 540;
    const h = 340;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    // Simple tidy x-layout using inorder leaf positions
    const pos = new Map<number, { x: number; y: number }>();
    let leafCounter = 0;
    const maxTreeDepth = Math.max(1, ...nodes.map((nd) => nd.depth));

    const assign = (id: number): number => {
      const nd = nodes[id];
      let x: number;
      if (nd.children.length === 0) {
        x = leafCounter++;
      } else {
        const xs = nd.children.map((cid) => assign(cid));
        x = (xs[0] + xs[xs.length - 1]) / 2;
      }
      pos.set(id, { x, y: nd.depth });
      return x;
    };
    if (nodes.length > 0) assign(0);

    const totalLeaves = Math.max(1, leafCounter);
    const padX = 36;
    const padY = 34;
    const toPx = (id: number) => {
      const p = pos.get(id)!;
      const sx = totalLeaves === 1 ? w / 2 : padX + (p.x / (totalLeaves - 1)) * (w - padX * 2);
      const sy = padY + (p.y / maxTreeDepth) * (h - padY * 2);
      return { sx, sy };
    };

    // Draw edges
    for (const nd of nodes) {
      if (!cur.visibleIds.has(nd.id) || nd.parentId === null) continue;
      const p1 = toPx(nd.parentId);
      const p2 = toPx(nd.id);
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);
      ctx.stroke();
    }

    // Draw nodes
    for (const nd of nodes) {
      if (!cur.visibleIds.has(nd.id)) continue;
      const { sx, sy } = toPx(nd.id);
      const isActive = nd.id === cur.activeId;
      const isMemo = cur.memoIds.has(nd.id);
      const isDone = cur.returnedIds.has(nd.id);

      const bw = Math.min(72, Math.max(44, (w - 40) / Math.max(totalLeaves, 4) - 4));
      const bh = 24;
      ctx.fillStyle = isActive
        ? pal.amber
        : isMemo
          ? pal.cyan
          : isDone
            ? pal.green
            : pal.accent;
      ctx.beginPath();
      ctx.roundRect(sx - bw / 2, sy - bh / 2, bw, bh, 5);
      ctx.fill();

      ctx.fillStyle = '#06111f';
      ctx.font = 'bold 10px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const txt = isDone && nd.retVal ? `${nd.label}=${nd.retVal}` : nd.label;
      ctx.fillText(txt.slice(0, 12), sx, sy);
    }
  }, [nodes, cur, dark]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['fib', 'Fibonacci fib(n)'],
              ['fact', 'Giai thừa fact(n)'],
              ['hanoi', 'Tháp Hà Nội'],
            ] as [RecKind, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => {
                setKind(k);
                setN(k === 'hanoi' ? 3 : k === 'fact' ? 5 : 4);
              }}
              className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                kind === k
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="font-mono text-xs text-[var(--cyan)]">
          Bước {stepIdx}/{steps.length - 1}: {cur?.action}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 space-y-3">
          <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
            <canvas ref={canvasRef} className="w-full block" style={{ height: 340 }} />
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <MetricTile label="Tổng lời gọi hàm" value={String(nodes.length)} tone="accent" />
            <MetricTile label="Độ sâu Stack tối đa" value={`${maxDepth} khung`} tone="cyan" />
            <MetricTile label="Số bước thực thi" value={String(steps.length)} tone="amber" />
          </div>
        </div>

        <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <SliderControl
              label="Tham số đầu vào n"
              value={n}
              min={2}
              max={kind === 'hanoi' ? 4 : kind === 'fib' ? 6 : 7}
              step={1}
              onChange={setN}
            />
            {kind === 'fib' && (
              <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={useMemoize}
                  onChange={(e) => setUseMemoize(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
                Bật Memoization (Quy hoạch động)
              </label>
            )}

            <div className="pt-2 border-t border-[var(--border-subtle)]">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                Call Stack hiện tại (LIFO)
              </div>
              <div className="min-h-[140px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2 flex flex-col-reverse gap-1.5">
                {cur?.stack.length === 0 ? (
                  <div className="text-center text-xs font-mono text-[var(--text-muted)] my-auto">
                    (Stack rỗng — kết thúc)
                  </div>
                ) : (
                  cur?.stack.map((fr, idx) => (
                    <div
                      key={`${fr.id}-${idx}`}
                      className={`px-2.5 py-1.5 rounded font-mono text-xs border ${
                        idx === cur.stack.length - 1
                          ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-semibold'
                          : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      #{idx + 1} · {fr.label}
                    </div>
                  ))
                )}
              </div>
            </div>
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
        </div>
      </div>
    </div>
  );
}
