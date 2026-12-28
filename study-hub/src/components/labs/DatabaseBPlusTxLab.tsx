import { useMemo, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { MetricTile } from './labUtils';

type Mode = 'bplus' | 'tx';

/* ---------- Simple B+ Tree (order m = 3 or 4, max keys = m-1) ---------- */
interface BPNode {
  isLeaf: boolean;
  keys: number[];
  children: BPNode[];
}

function insertBPlus(root: BPNode | null, key: number, maxKeys: number): BPNode {
  if (!root) return { isLeaf: true, keys: [key], children: [] };

  const insertRec = (node: BPNode): { promotedKey: number; rightNode: BPNode } | null => {
    if (node.isLeaf) {
      if (node.keys.includes(key)) return null;
      node.keys = [...node.keys, key].sort((a, b) => a - b);
      if (node.keys.length <= maxKeys) return null;
      const mid = Math.ceil(node.keys.length / 2);
      const rightNode: BPNode = { isLeaf: true, keys: node.keys.slice(mid), children: [] };
      node.keys = node.keys.slice(0, mid);
      return { promotedKey: rightNode.keys[0], rightNode };
    } else {
      let i = 0;
      while (i < node.keys.length && key >= node.keys[i]) i++;
      const split = insertRec(node.children[i]);
      if (!split) return null;
      node.keys.splice(i, 0, split.promotedKey);
      node.children.splice(i + 1, 0, split.rightNode);
      if (node.keys.length <= maxKeys) return null;
      const mid = Math.floor(node.keys.length / 2);
      const upKey = node.keys[mid];
      const rightNode: BPNode = {
        isLeaf: false,
        keys: node.keys.slice(mid + 1),
        children: node.children.slice(mid + 1),
      };
      node.keys = node.keys.slice(0, mid);
      node.children = node.children.slice(0, mid + 1);
      return { promotedKey: upKey, rightNode };
    }
  };

  // Deep clone to keep pure
  const clone = (n: BPNode): BPNode => ({
    isLeaf: n.isLeaf,
    keys: [...n.keys],
    children: n.children.map(clone),
  });
  const copy = clone(root);
  const res = insertRec(copy);
  if (res) {
    return { isLeaf: false, keys: [res.promotedKey], children: [copy, res.rightNode] };
  }
  return copy;
}

function collectLevels(root: BPNode | null): BPNode[][] {
  if (!root) return [];
  const levels: BPNode[][] = [];
  let cur = [root];
  while (cur.length > 0) {
    levels.push(cur);
    const next: BPNode[] = [];
    for (const n of cur) {
      if (!n.isLeaf) next.push(...n.children);
    }
    cur = next;
  }
  return levels;
}

/* ---------- Transaction Conflict Serializability ---------- */
interface Op {
  type: 'R' | 'W';
  tx: string;
  item: string;
  raw: string;
}

interface ConflictEdge {
  from: string;
  to: string;
  reason: string;
}

const TX_PRESETS = [
  { name: 'Khả tuần tự (T1 → T2)', sched: 'R1(A), W1(A), R2(A), W2(A), R1(B), W1(B), R2(B)' },
  { name: 'Không khả tuần tự (Chu trình)', sched: 'R1(A), W2(A), R2(B), W1(B)' },
  { name: '3 Giao dịch (T1 → T3 → T2)', sched: 'R1(X), W1(X), R3(X), W3(Y), R2(Y), W2(Z)' },
  { name: 'Chu trình 3 giao dịch', sched: 'R1(A), W2(A), R2(B), W3(B), R3(C), W1(C)' },
];

function analyzeSchedule(sched: string) {
  const tokens = sched
    .split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const ops: Op[] = [];
  for (const t of tokens) {
    const m = t.match(/^([RrWw])(\d+)\(([^)]+)\)$/);
    if (m) {
      ops.push({ type: m[1].toUpperCase() as 'R' | 'W', tx: `T${m[2]}`, item: m[3].toUpperCase(), raw: t });
    }
  }
  const txs = Array.from(new Set(ops.map((o) => o.tx))).sort();
  const edgesMap = new Map<string, ConflictEdge>();
  for (let i = 0; i < ops.length; i++) {
    for (let j = i + 1; j < ops.length; j++) {
      const a = ops[i];
      const b = ops[j];
      if (a.tx === b.tx || a.item !== b.item) continue;
      if (a.type === 'W' || b.type === 'W') {
        const key = `${a.tx}->${b.tx}`;
        if (!edgesMap.has(key)) {
          edgesMap.set(key, {
            from: a.tx,
            to: b.tx,
            reason: `${a.type}${a.tx.slice(1)}(${a.item}) → ${b.type}${b.tx.slice(1)}(${b.item})`,
          });
        }
      }
    }
  }
  const edges = Array.from(edgesMap.values());

  // Kahn's topological sort to detect cycles
  const indeg: Record<string, number> = {};
  const adj: Record<string, string[]> = {};
  txs.forEach((t) => {
    indeg[t] = 0;
    adj[t] = [];
  });
  edges.forEach((e) => {
    adj[e.from].push(e.to);
    indeg[e.to]++;
  });
  const q = txs.filter((t) => indeg[t] === 0);
  const order: string[] = [];
  while (q.length > 0) {
    const u = q.shift()!;
    order.push(u);
    for (const v of adj[u]) {
      indeg[v]--;
      if (indeg[v] === 0) q.push(v);
    }
  }
  const serializable = order.length === txs.length;
  return { ops, txs, edges, serializable, order };
}

export function DatabaseBPlusTxLab() {
  const [mode, setMode] = useState<Mode>('bplus');

  // B+ Tree state
  const [order, setOrder] = useState<3 | 4>(4);
  const [bpKeys, setBpKeys] = useState<number[]>([10, 20, 5, 6, 12, 30, 7, 17]);
  const [bpInput, setBpInput] = useState('25');

  // Transaction state
  const [sched, setSched] = useState(TX_PRESETS[1].sched);

  const bpLevels = useMemo(() => {
    let root: BPNode | null = null;
    for (const k of bpKeys) root = insertBPlus(root, k, order - 1);
    return collectLevels(root);
  }, [bpKeys, order]);

  const txResult = useMemo(() => analyzeSchedule(sched), [sched]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['bplus', '1. Cây chỉ mục B+ Tree (Chèn & Tách nút)'],
            ['tx', '2. Đồ thị xung đột Transaction (Conflict Serializability)'],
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

      {mode === 'bplus' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {([3, 4] as (3 | 4)[]).map((m) => (
              <button
                key={m}
                onClick={() => setOrder(m)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                  order === m
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                Bậc m = {m} (tối đa {m - 1} khóa/nút)
              </button>
            ))}
            <input
              type="number"
              value={bpInput}
              onChange={(e) => setBpInput(e.target.value)}
              className="w-20 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-xs text-[var(--text-primary)]"
            />
            <button
              onClick={() => {
                const v = parseInt(bpInput, 10);
                if (!Number.isNaN(v) && !bpKeys.includes(v)) {
                  setBpKeys((p) => [...p, v]);
                  setBpInput(String(Math.floor(Math.random() * 50) + 1));
                }
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Chèn khóa
            </button>
            <button
              onClick={() => setBpKeys([])}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Xóa cây
            </button>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 space-y-5 overflow-x-auto">
            {bpLevels.length === 0 ? (
              <div className="text-xs font-mono text-[var(--text-muted)] text-center py-8">
                Cây rỗng — hãy chèn khóa để quan sát quá trình tách nút lá và đẩy khóa lên nút cha.
              </div>
            ) : (
              bpLevels.map((lvl, lIdx) => {
                const isLeafRow = lIdx === bpLevels.length - 1;
                return (
                  <div key={lIdx} className="space-y-1">
                    <div className="text-[10px] font-mono text-[var(--text-muted)]">
                      {lIdx === 0 ? 'Gốc (Root)' : isLeafRow ? 'Tầng Lá (Leaf — liên kết ngang →)' : `Tầng nội bộ ${lIdx}`}
                    </div>
                    <div className="flex items-center justify-center flex-wrap gap-2">
                      {lvl.map((node, nIdx) => (
                        <div key={nIdx} className="flex items-center gap-2">
                          <div
                            className={`flex rounded-md border overflow-hidden font-mono text-xs ${
                              isLeafRow
                                ? 'border-[var(--green)] bg-[rgba(63,185,80,0.10)]'
                                : 'border-[var(--accent)] bg-[var(--accent-soft)]'
                            }`}
                          >
                            {node.keys.map((k, kIdx) => (
                              <span
                                key={kIdx}
                                className="px-2.5 py-1.5 font-bold text-[var(--text-primary)] border-r last:border-r-0 border-[var(--border-subtle)]"
                              >
                                {k}
                              </span>
                            ))}
                          </div>
                          {isLeafRow && nIdx < lvl.length - 1 && (
                            <span className="font-mono text-xs text-[var(--green)] font-bold">→</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <MetricTile label="Tổng số khóa lá" value={String(bpKeys.length)} />
            <MetricTile label="Chiều cao B+ Tree" value={String(bpLevels.length)} tone="cyan" />
            <MetricTile label="Số nút lá" value={String(bpLevels[bpLevels.length - 1]?.length ?? 0)} tone="green" />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {TX_PRESETS.map((p) => (
              <button
                key={p.name}
                onClick={() => setSched(p.sched)}
                className="px-2.5 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] cursor-pointer"
              >
                {p.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Nhập lịch trình giao dịch (dạng R1(A), W2(A)...)
                </span>
                <textarea
                  rows={3}
                  value={sched}
                  onChange={(e) => setSched(e.target.value)}
                  className="w-full p-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-xs text-[var(--text-primary)]"
                />
              </label>

              <div className="space-y-1.5">
                <div className="text-xs font-mono font-semibold text-[var(--text-secondary)]">
                  Các cạnh xung đột tìm thấy ({txResult.edges.length}):
                </div>
                {txResult.edges.length === 0 ? (
                  <div className="text-xs text-[var(--text-muted)]">Không có cặp thao tác xung đột.</div>
                ) : (
                  txResult.edges.map((e, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-xs"
                    >
                      <span className="font-bold text-[var(--amber)]">{e.from} → {e.to}</span>
                      <span className="text-[11px] text-[var(--text-muted)]">{e.reason}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 flex flex-col items-center justify-center">
              <div className="text-xs font-mono text-[var(--cyan)] mb-2">
                Đồ thị ưu tiên (Precedence Graph)
              </div>
              <svg viewBox="0 0 380 220" className="w-full max-w-[380px] h-[220px]">
                <defs>
                  <marker id="tx-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--amber)" />
                  </marker>
                </defs>
                {(() => {
                  const pos: Record<string, { x: number; y: number }> = {};
                  const n = Math.max(1, txResult.txs.length);
                  txResult.txs.forEach((t, idx) => {
                    const ang = (2 * Math.PI * idx) / n - Math.PI / 2;
                    pos[t] = { x: 190 + 85 * Math.cos(ang), y: 112 + 72 * Math.sin(ang) };
                  });
                  return (
                    <>
                      {txResult.edges.map((e, idx) => {
                        const a = pos[e.from];
                        const b = pos[e.to];
                        if (!a || !b) return null;
                        const dx = b.x - a.x;
                        const dy = b.y - a.y;
                        const len = Math.hypot(dx, dy) || 1;
                        const ux = dx / len;
                        const uy = dy / len;
                        // Slight curve offset so bidirectional edges don't overlap
                        const mx = (a.x + b.x) / 2 - uy * 18;
                        const my = (a.y + b.y) / 2 + ux * 18;
                        return (
                          <path
                            key={idx}
                            d={`M ${a.x + ux * 22} ${a.y + uy * 22} Q ${mx} ${my} ${b.x - ux * 24} ${b.y - uy * 24}`}
                            fill="none"
                            stroke="var(--amber)"
                            strokeWidth={2}
                            markerEnd="url(#tx-arrow)"
                          />
                        );
                      })}
                      {txResult.txs.map((t) => {
                        const p = pos[t];
                        return (
                          <g key={t}>
                            <circle cx={p.x} cy={p.y} r={20} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth={2.2} />
                            <text
                              x={p.x}
                              y={p.y + 4}
                              textAnchor="middle"
                              fill="var(--text-primary)"
                              fontSize={13}
                              fontWeight={700}
                              fontFamily="ui-monospace"
                            >
                              {t}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <MetricTile
              label="Khả tuần tự xung đột?"
              value={txResult.serializable ? 'CÓ (Không có chu trình)' : 'KHÔNG (Có chu trình!)'}
              tone={txResult.serializable ? 'green' : 'amber'}
            />
            <MetricTile
              label="Thứ tự tuần tự tương đương"
              value={txResult.serializable ? txResult.order.join(' → ') : 'Không tồn tại'}
              tone="cyan"
            />
            <MetricTile label="Tổng số thao tác hợp lệ" value={String(txResult.ops.length)} />
          </div>
        </div>
      )}
    </div>
  );
}
