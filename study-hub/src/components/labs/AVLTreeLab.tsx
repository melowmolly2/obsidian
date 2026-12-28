import { useMemo, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { MetricTile, SliderControl } from './labUtils';

type Mode = 'avl' | 'hash';
type HashMethod = 'chaining' | 'linear';

interface AVLNode {
  val: number;
  h: number;
  left: AVLNode | null;
  right: AVLNode | null;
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
  // LL
  if (balance > 1 && val < cur.left!.val) {
    logs.push(`Mất cân bằng LL tại nút ${cur.val} (BF=${balance}) → Xoay Phải (Right Rotate)`);
    return rotateRight(cur);
  }
  // RR
  if (balance < -1 && val > cur.right!.val) {
    logs.push(`Mất cân bằng RR tại nút ${cur.val} (BF=${balance}) → Xoay Trái (Left Rotate)`);
    return rotateLeft(cur);
  }
  // LR
  if (balance > 1 && val > cur.left!.val) {
    logs.push(`Mất cân bằng LR tại nút ${cur.val} (BF=${balance}) → Xoay Trái(${cur.left!.val}) + Xoay Phải(${cur.val})`);
    return rotateRight(updateH({ ...cur, left: rotateLeft(cur.left!) }));
  }
  // RL
  if (balance < -1 && val < cur.right!.val) {
    logs.push(`Mất cân bằng RL tại nút ${cur.val} (BF=${balance}) → Xoay Phải(${cur.right!.val}) + Xoay Trái(${cur.val})`);
    return rotateLeft(updateH({ ...cur, right: rotateRight(cur.right!) }));
  }
  return cur;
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

  // AVL state
  const [avlInput, setAvlInput] = useState('25');
  const [avlKeys, setAvlKeys] = useState<number[]>([30, 20, 40, 10, 25]);
  const [lastLog, setLastLog] = useState<string>('Cây AVL đang cân bằng (mọi nút có |BF| ≤ 1).');

  // Hash Table state
  const [hashMethod, setHashMethod] = useState<HashMethod>('linear');
  const [tableSize, setTableSize] = useState(11);
  const [hashInput, setHashInput] = useState('22');
  const [hashKeys, setHashKeys] = useState<number[]>([12, 23, 34, 15, 4, 26]);

  const { root, nodes } = useMemo(() => {
    let r: AVLNode | null = null;
    const dummy: string[] = [];
    for (const k of avlKeys) r = insertAVL(r, k, dummy);
    return { root: r, nodes: layoutTree(r) };
  }, [avlKeys]);

  const handleAvlInsert = (valToAdd?: number) => {
    const v = valToAdd ?? parseInt(avlInput, 10);
    if (Number.isNaN(v)) return;
    const logs: string[] = [];
    let r: AVLNode | null = null;
    for (const k of avlKeys) r = insertAVL(r, k, []);
    insertAVL(r, v, logs);
    if (!avlKeys.includes(v)) {
      setAvlKeys((prev) => [...prev, v]);
    }
    setLastLog(logs.length > 0 ? logs.join(' | ') : `Chèn ${v} — không cần xoay.`);
    setAvlInput(String(Math.floor(Math.random() * 89) + 10));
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
              className="w-24 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-xs text-[var(--text-primary)]"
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
                setAvlKeys([30, 20, 10]);
                setLastLog('Preset LL (30 → 20 → 10): Xoay phải tại 30 → gốc 20.');
              }}
              className="px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              Mẫu xoay LL
            </button>
            <button
              onClick={() => {
                setAvlKeys([30, 10, 20]);
                setLastLog('Preset LR (30 → 10 → 20): Xoay trái(10) + Xoay phải(30) → gốc 20.');
              }}
              className="px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              Mẫu xoay LR
            </button>
            <button
              onClick={() => {
                setAvlKeys([10, 30, 20]);
                setLastLog('Preset RL (10 → 30 → 20): Xoay phải(30) + Xoay trái(10) → gốc 20.');
              }}
              className="px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              Mẫu xoay RL
            </button>
            <button
              onClick={() => {
                setAvlKeys([]);
                setLastLog('Đã xóa cây.');
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Xóa cây
            </button>
          </div>

          <div className="px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--cyan)]">
            {lastLog}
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
              {nodes.map((n) => (
                <g key={`n-${n.val}`}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={18}
                    fill="var(--bg-elevated)"
                    stroke="var(--accent)"
                    strokeWidth={2}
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
                    fill={Math.abs(n.bf) === 0 ? 'var(--green)' : 'var(--amber)'}
                    fontSize={10}
                    fontWeight={600}
                    fontFamily="ui-monospace, monospace"
                  >
                    BF:{n.bf > 0 ? `+${n.bf}` : n.bf}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <MetricTile label="Số nút" value={String(avlKeys.length)} />
            <MetricTile label="Chiều cao cây h" value={String(height(root))} tone="cyan" />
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
                    onClick={() => setHashMethod(hm)}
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
              <SliderControl label="Kích thước bảng M" value={tableSize} min={5} max={13} step={1} onChange={setTableSize} />
              <div className="flex gap-2">
                <input
                  type="number"
                  value={hashInput}
                  onChange={(e) => setHashInput(e.target.value)}
                  className="flex-1 px-2.5 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-xs text-[var(--text-primary)]"
                />
                <button
                  onClick={() => {
                    const v = parseInt(hashInput, 10);
                    if (!Number.isNaN(v)) {
                      setHashKeys((p) => [...p, v]);
                      setHashInput(String(v + tableSize));
                    }
                  }}
                  className="px-3 py-1.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
                >
                  + Chèn
                </button>
              </div>
              <button
                onClick={() => setHashKeys([])}
                className="w-full py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
              >
                Xóa bảng băm
              </button>
              <div className="text-[11px] font-mono text-[var(--text-muted)]">
                Hàm băm: h(k) = k mod {tableSize}
              </div>
            </div>

            <div className="lg:col-span-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4">
              {hashMethod === 'linear' ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                  {hashState.linearSlots.map((slot, idx) => (
                    <div
                      key={idx}
                      className={`rounded-md border p-2 text-center font-mono ${
                        slot !== null
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <div className="text-[10px] text-[var(--text-muted)]">[{idx}]</div>
                      <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                        {slot !== null ? slot : '—'}
                      </div>
                      {slot !== null && (
                        <div className="text-[9px] text-[var(--cyan)]">h={slot % tableSize}</div>
                      )}
                    </div>
                  ))}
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
                              className="px-2 py-0.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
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

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <MetricTile label="Hệ số tải α = n/M" value={(hashKeys.length / tableSize).toFixed(2)} />
            <MetricTile label="Số lần đụng độ" value={String(hashState.collisions)} tone="amber" />
            <MetricTile label="Tổng lượt dò (Probes)" value={String(hashState.probes)} tone="cyan" />
          </div>
        </div>
      )}
    </div>
  );
}
