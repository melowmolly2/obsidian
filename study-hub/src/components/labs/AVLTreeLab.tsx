import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, Plus, RotateCcw, SkipForward } from 'lucide-react';
import { MetricTile, SliderControl, SpeedControl } from './labUtils';

type Mode = 'avl' | 'hash';
type HashMethod = 'chaining' | 'linear';

interface AVLNode {
  val: number;
  h: number;
  left: AVLNode | null;
  right: AVLNode | null;
}

interface AVLFrame {
  root: AVLNode | null;
  highlightVal?: number;
  unbalancedVal?: number;
  msg: string;
}

function height(n: AVLNode | null): number {
  return n ? n.h : 0;
}

function bf(n: AVLNode | null): number {
  return n ? height(n.left) - height(n.right) : 0;
}

function updateH(n: AVLNode): AVLNode {
  return { ...n, h: 1 + Math.max(height(n.left), height(n.right)) };
}

function insertRawBST(node: AVLNode | null, val: number): AVLNode {
  if (!node) return { val, h: 1, left: null, right: null };
  if (val === node.val) return node;
  if (val < node.val) return updateH({ ...node, left: insertRawBST(node.left, val) });
  return updateH({ ...node, right: insertRawBST(node.right, val) });
}

function findLowestUnbalanced(node: AVLNode | null): number | undefined {
  if (!node) return undefined;
  const leftU = findLowestUnbalanced(node.left);
  if (leftU !== undefined) return leftU;
  const rightU = findLowestUnbalanced(node.right);
  if (rightU !== undefined) return rightU;
  if (Math.abs(bf(node)) >= 2) return node.val;
  return undefined;
}

function rotateRight(y: AVLNode): AVLNode {
  const x = y.left!;
  const T2 = x.right;
  const newY = updateH({ ...y, left: T2 });
  return updateH({ ...x, right: newY });
}

function rotateLeft(x: AVLNode): AVLNode {
  const y = x.right!;
  const T2 = y.left;
  const newX = updateH({ ...x, right: T2 });
  return updateH({ ...y, left: newX });
}

function insertAVL(node: AVLNode | null, val: number, logs: string[]): AVLNode {
  if (!node) return { val, h: 1, left: null, right: null };
  if (val === node.val) {
    logs.push(`Khóa ${val} đã tồn tại.`);
    return node;
  }
  let cur: AVLNode;
  if (val < node.val) {
    cur = updateH({ ...node, left: insertAVL(node.left, val, logs) });
  } else {
    cur = updateH({ ...node, right: insertAVL(node.right, val, logs) });
  }
  const balance = bf(cur);
  if (balance > 1 && val < cur.left!.val) {
    logs.push(`Mất cân bằng LL tại nút ${cur.val} (BF=+${balance}) → Xoay Phải (Right Rotate)`);
    return rotateRight(cur);
  }
  if (balance < -1 && val > cur.right!.val) {
    logs.push(`Mất cân bằng RR tại nút ${cur.val} (BF=${balance}) → Xoay Trái (Left Rotate)`);
    return rotateLeft(cur);
  }
  if (balance > 1 && val > cur.left!.val) {
    logs.push(`Mất cân bằng LR tại nút ${cur.val} (BF=+${balance}) → Xoay Trái(${cur.left!.val}) + Xoay Phải(${cur.val})`);
    return rotateRight(updateH({ ...cur, left: rotateLeft(cur.left!) }));
  }
  if (balance < -1 && val < cur.right!.val) {
    logs.push(`Mất cân bằng RL tại nút ${cur.val} (BF=${balance}) → Xoay Phải(${cur.right!.val}) + Xoay Trái(${cur.val})`);
    return rotateLeft(updateH({ ...cur, right: rotateRight(cur.right!) }));
  }
  return cur;
}

function buildAvlFrames(keys: number[]): AVLFrame[] {
  const frames: AVLFrame[] = [{ root: null, msg: 'Cây rỗng — sẵn sàng chèn từng khóa.' }];
  let cur: AVLNode | null = null;
  for (const k of keys) {
    const raw = insertRawBST(cur, k);
    const unbal = findLowestUnbalanced(raw);
    const logs: string[] = [];
    const balanced = insertAVL(cur, k, logs);
    if (unbal !== undefined) {
      frames.push({
        root: raw,
        highlightVal: k,
        unbalancedVal: unbal,
        msg: `Pha 1 — Chèn ${k}: phát hiện mất cân bằng tại nút ${unbal} (|BF| = 2)!`,
      });
      frames.push({
        root: balanced,
        highlightVal: k,
        msg: `Pha 2 — ${logs.join(' | ')}`,
      });
    } else {
      frames.push({
        root: balanced,
        highlightVal: k,
        msg: logs.length > 0 ? logs.join(' | ') : `Chèn ${k} — cây vẫn cân bằng (mọi |BF| ≤ 1).`,
      });
    }
    cur = balanced;
  }
  return frames;
}

interface PositionedNode {
  val: number;
  bf: number;
  x: number;
  y: number;
  px?: number;
  py?: number;
}

function layoutTree(root: AVLNode | null): PositionedNode[] {
  const out: PositionedNode[] = [];
  const walk = (n: AVLNode | null, depth: number, lo: number, hi: number, px?: number, py?: number) => {
    if (!n) return;
    const x = (lo + hi) / 2;
    const y = 36 + depth * 64;
    out.push({ val: n.val, bf: bf(n), x, y, px, py });
    walk(n.left, depth + 1, lo, x, x, y);
    walk(n.right, depth + 1, x, hi, x, y);
  };
  walk(root, 0, 20, 620);
  return out;
}

export function AVLTreeLab() {
  const [mode, setMode] = useState<Mode>('avl');

  // AVL state + animation
  const [avlInput, setAvlInput] = useState('15');
  const [avlKeys, setAvlKeys] = useState<number[]>([30, 20, 40, 10, 25]);
  const [frameIdx, setFrameIdx] = useState<number>(999);
  const [avlPlaying, setAvlPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Hash Table state + probe animation
  const [hashMethod, setHashMethod] = useState<HashMethod>('linear');
  const [tableSize, setTableSize] = useState(11);
  const [hashInput, setHashInput] = useState('23');
  const [hashKeys, setHashKeys] = useState<number[]>([12, 23, 34, 15, 4, 26]);
  const [probeTrail, setProbeTrail] = useState<number[]>([]);
  const [probeStep, setProbeStep] = useState<number>(0);

  const frames = useMemo(() => buildAvlFrames(avlKeys), [avlKeys]);
  const safeFrameIdx = Math.min(frameIdx, frames.length - 1);
  const activeFrame = frames[safeFrameIdx] ?? frames[0];
  const nodes = useMemo(() => layoutTree(activeFrame.root), [activeFrame.root]);

  useEffect(() => {
    if (!avlPlaying) return;
    const id = window.setInterval(() => {
      setFrameIdx((idx) => {
        if (idx >= frames.length - 1) {
          setAvlPlaying(false);
          return frames.length - 1;
        }
        return idx + 1;
      });
    }, Math.round(950 / speed));
    return () => window.clearInterval(id);
  }, [avlPlaying, frames.length, speed]);

  useEffect(() => {
    if (probeTrail.length === 0 || probeStep >= probeTrail.length) return;
    const id = window.setTimeout(() => {
      setProbeStep((s) => s + 1);
    }, Math.round(340 / speed));
    return () => window.clearTimeout(id);
  }, [probeTrail, probeStep, speed]);

  const handleAvlInsert = (valToAdd?: number) => {
    const v = valToAdd ?? parseInt(avlInput, 10);
    if (Number.isNaN(v) || avlKeys.includes(v)) return;
    const prevLen = frames.length;
    setAvlKeys((prev) => [...prev, v]);
    // Start playback right at the new insertion's Pha 1 so user sees unbalanced -> rotated!
    setFrameIdx(prevLen);
    setAvlPlaying(true);
    setAvlInput(String(Math.floor(Math.random() * 89) + 10));
  };

  const playPreset = (seq: number[]) => {
    setAvlKeys(seq);
    setFrameIdx(0);
    setAvlPlaying(true);
  };

  const hashState = useMemo(() => {
    if (hashMethod === 'chaining') {
      const buckets: number[][] = Array.from({ length: tableSize }, () => []);
      let collisions = 0;
      for (const k of hashKeys) {
        const idx = ((k % tableSize) + tableSize) % tableSize;
        if (buckets[idx].length > 0) collisions++;
        buckets[idx].push(k);
      }
      return { buckets, linearSlots: [] as (number | null)[], collisions, probes: hashKeys.length + collisions };
    } else {
      const slots: (number | null)[] = Array(tableSize).fill(null);
      let collisions = 0;
      let totalProbes = 0;
      for (const k of hashKeys) {
        const h0 = ((k % tableSize) + tableSize) % tableSize;
        let placed = false;
        for (let step = 0; step < tableSize; step++) {
          totalProbes++;
          const idx = (h0 + step) % tableSize;
          if (slots[idx] === null) {
            slots[idx] = k;
            if (step > 0) collisions++;
            placed = true;
            break;
          }
        }
        if (!placed) break;
      }
      return { buckets: [] as number[][], linearSlots: slots, collisions, probes: totalProbes };
    }
  }, [hashMethod, tableSize, hashKeys]);

  const handleHashInsert = () => {
    const v = parseInt(hashInput, 10);
    if (Number.isNaN(v)) return;
    if (hashMethod === 'linear') {
      // Compute probe trail on current table before inserting
      const h0 = ((v % tableSize) + tableSize) % tableSize;
      const trail: number[] = [];
      for (let s = 0; s < tableSize; s++) {
        const idx = (h0 + s) % tableSize;
        trail.push(idx);
        if (hashState.linearSlots[idx] === null) break;
      }
      setProbeTrail(trail);
      setProbeStep(1);
    }
    setHashKeys((p) => [...p, v]);
    setHashInput(String(v + tableSize));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['avl', '1. Cây AVL tự cân bằng (LL / RR / LR / RL)'],
            ['hash', '2. Bảng băm (Chaining vs Linear Probing)'],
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

      {mode === 'avl' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="number"
              value={avlInput}
              onChange={(e) => setAvlInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAvlInsert()}
              className="w-20 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-xs text-[var(--text-primary)]"
              placeholder="Số..."
            />
            <button
              onClick={() => handleAvlInsert()}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Chèn nút
            </button>
            <button
              onClick={() => {
                if (!avlPlaying && safeFrameIdx >= frames.length - 1) setFrameIdx(0);
                setAvlPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-primary)] cursor-pointer"
            >
              {avlPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {avlPlaying ? 'Dừng' : 'Phát lại'}
            </button>
            <button
              onClick={() => {
                setAvlPlaying(false);
                setFrameIdx((i) => (i >= frames.length - 1 ? 0 : i + 1));
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" /> +1 pha
            </button>
            <button
              onClick={() => playPreset([30, 20, 10])}
              className="px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              Mẫu xoay LL
            </button>
            <button
              onClick={() => playPreset([30, 10, 20])}
              className="px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              Mẫu xoay LR
            </button>
            <button
              onClick={() => playPreset([10, 30, 20])}
              className="px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              Mẫu xoay RL
            </button>
            <button
              onClick={() => {
                setAvlPlaying(false);
                setAvlKeys([]);
                setFrameIdx(0);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Xóa
            </button>
            <div className="ml-auto">
              <SpeedControl value={speed} onChange={setSpeed} />
            </div>
          </div>

          <div
            className={`px-3 py-2 rounded-md border font-mono text-xs flex items-center justify-between gap-2 ${
              activeFrame.unbalancedVal !== undefined
                ? 'border-[#f85149] bg-[rgba(248,81,73,0.12)] text-[#f85149]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--cyan)]'
            }`}
          >
            <span>{activeFrame.msg}</span>
            <span className="shrink-0 text-[var(--text-muted)]">
              Pha {safeFrameIdx}/{Math.max(0, frames.length - 1)}
            </span>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] overflow-x-auto">
            <svg viewBox="0 0 640 310" className="w-full min-w-[500px] h-[300px]">
              {nodes.map(
                (n) =>
                  n.px !== undefined &&
                  n.py !== undefined && (
                    <line
                      key={`e-${n.val}`}
                      x1={n.px}
                      y1={n.py}
                      x2={n.x}
                      y2={n.y}
                      stroke="var(--border-strong)"
                      strokeWidth={1.8}
                    />
                  )
              )}
              {nodes.map((n) => {
                const isUnbal = activeFrame.unbalancedVal === n.val || Math.abs(n.bf) >= 2;
                const isNew = activeFrame.highlightVal === n.val;
                return (
                  <g key={`n-${n.val}`}>
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={18}
                      fill={
                        isUnbal
                          ? 'rgba(248,81,73,0.22)'
                          : isNew
                            ? 'var(--accent-soft)'
                            : 'var(--bg-elevated)'
                      }
                      stroke={isUnbal ? '#f85149' : isNew ? 'var(--amber)' : 'var(--accent)'}
                      strokeWidth={isUnbal || isNew ? 3 : 2}
                    />
                    <text
                      x={n.x}
                      y={n.y + 4}
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize={12}
                      fontWeight={700}
                      fontFamily="ui-monospace, monospace"
                    >
                      {n.val}
                    </text>
                    <text
                      x={n.x + 22}
                      y={n.y - 10}
                      fill={isUnbal ? '#f85149' : Math.abs(n.bf) === 0 ? 'var(--green)' : 'var(--amber)'}
                      fontSize={10}
                      fontWeight={700}
                      fontFamily="ui-monospace, monospace"
                    >
                      BF:{n.bf > 0 ? `+${n.bf}` : n.bf}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <MetricTile label="Số nút hiện tại" value={String(nodes.length)} />
            <MetricTile label="Chiều cao cây h" value={String(height(activeFrame.root))} tone="cyan" />
            <MetricTile label="Độ phức tạp tìm/chèn" value="O(log n)" tone="green" />
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <div className="flex gap-1.5">
                {(
                  [
                    ['linear', 'Linear Probing'],
                    ['chaining', 'Separate Chaining'],
                  ] as [HashMethod, string][]
                ).map(([hm, lbl]) => (
                  <button
                    key={hm}
                    onClick={() => {
                      setHashMethod(hm);
                      setProbeTrail([]);
                    }}
                    className={`flex-1 py-1.5 rounded text-xs font-mono border cursor-pointer ${
                      hashMethod === hm
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                        : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <SliderControl
                label="Kích thước bảng M"
                value={tableSize}
                min={5}
                max={13}
                step={1}
                onChange={(v) => {
                  setTableSize(v);
                  setProbeTrail([]);
                }}
              />
              <div className="flex gap-2">
                <input
                  type="number"
                  value={hashInput}
                  onChange={(e) => setHashInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleHashInsert()}
                  className="flex-1 px-2.5 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-xs text-[var(--text-primary)]"
                />
                <button
                  onClick={handleHashInsert}
                  className="px-3 py-1.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
                >
                  + Chèn
                </button>
              </div>
              <button
                onClick={() => {
                  setHashKeys([]);
                  setProbeTrail([]);
                }}
                className="w-full py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
              >
                Xóa bảng băm
              </button>
              <div className="text-[11px] font-mono text-[var(--text-muted)]">
                Hàm băm: h(k) = k mod {tableSize}
                {probeTrail.length > 0 && hashMethod === 'linear' && (
                  <div className="mt-1.5 text-[var(--amber)]">
                    Đường dò gần nhất: {probeTrail.slice(0, probeStep).map((i) => `[${i}]`).join(' → ')}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4">
              {hashMethod === 'linear' ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                  {hashState.linearSlots.map((slot, idx) => {
                    const activeSlice = probeTrail.slice(0, probeStep);
                    const isLanded =
                      activeSlice.length > 0 &&
                      activeSlice.length === probeTrail.length &&
                      activeSlice[activeSlice.length - 1] === idx;
                    const isCollisionProbe = activeSlice.includes(idx) && !isLanded;
                    return (
                      <div
                        key={idx}
                        className={`rounded-md border p-2 text-center font-mono transition-colors ${
                          isLanded
                            ? 'border-[#3fb950] bg-[rgba(63,185,80,0.22)] ring-1 ring-[#3fb950]'
                            : isCollisionProbe
                              ? 'border-[#d29922] bg-[rgba(210,153,34,0.22)] ring-1 ring-[#d29922]'
                              : slot !== null
                                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <div className="text-[10px] text-[var(--text-muted)]">[{idx}]</div>
                        <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                          {slot !== null ? slot : '—'}
                        </div>
                        {slot !== null && (
                          <div className="text-[9px] text-[var(--cyan)]">h={((slot % tableSize) + tableSize) % tableSize}</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-1.5">
                  {hashState.buckets.map((bucket, idx) => (
                    <div key={idx} className="flex items-center gap-2 font-mono text-xs">
                      <span className="w-10 text-center py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]">
                        [{idx}]
                      </span>
                      <span className="text-[var(--text-muted)]">→</span>
                      {bucket.length === 0 ? (
                        <span className="text-[var(--text-muted)] text-[11px]">null</span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {bucket.map((v, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-bold"
                            >
                              {v}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <MetricTile label="Hệ số tải α = n / M" value={(hashKeys.length / tableSize).toFixed(2)} tone="cyan" />
            <MetricTile label="Số lần đụng độ (Collisions)" value={String(hashState.collisions)} tone="amber" />
            <MetricTile label="Tổng số phép dò (Probes)" value={String(hashState.probes)} tone="accent" />
          </div>
        </div>
      )}
    </div>
  );
}
