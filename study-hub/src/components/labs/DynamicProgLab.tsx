import { useMemo, useState } from 'react';
import { MathTex, MetricTile, SliderControl } from './labUtils';

type Mode = 'knapsack' | 'lcs';

interface Item {
  name: string;
  w: number;
  v: number;
}

const DEFAULT_ITEMS: Item[] = [
  { name: 'Vật 1', w: 2, v: 3 },
  { name: 'Vật 2', w: 3, v: 4 },
  { name: 'Vật 3', w: 4, v: 5 },
  { name: 'Vật 4', w: 5, v: 8 },
];

export function DynamicProgLab() {
  const [mode, setMode] = useState<Mode>('knapsack');

  // Knapsack state
  const [capacity, setCapacity] = useState(7);
  const [items, setItems] = useState<Item[]>(DEFAULT_ITEMS);

  // LCS state
  const [strA, setStrA] = useState('AGGTAB');
  const [strB, setStrB] = useState('GXTXAYB');

  const ks = useMemo(() => {
    const n = items.length;
    const W = capacity;
    const dp: number[][] = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
    for (let i = 1; i <= n; i++) {
      const { w, v } = items[i - 1];
      for (let cap = 0; cap <= W; cap++) {
        dp[i][cap] = dp[i - 1][cap];
        if (w <= cap) {
          dp[i][cap] = Math.max(dp[i][cap], dp[i - 1][cap - w] + v);
        }
      }
    }
    // Backtrack path
    const path = new Set<string>();
    const chosen: Item[] = [];
    let curW = W;
    for (let i = n; i >= 1; i--) {
      path.add(`${i}-${curW}`);
      if (dp[i][curW] !== dp[i - 1][curW]) {
        chosen.push(items[i - 1]);
        curW -= items[i - 1].w;
      }
    }
    path.add(`0-${curW}`);
    return { dp, path, chosen: chosen.reverse(), maxVal: dp[n][W] };
  }, [items, capacity]);

  const lcs = useMemo(() => {
    const a = strA.toUpperCase().slice(0, 10);
    const b = strB.toUpperCase().slice(0, 10);
    const m = a.length;
    const n = b.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
        else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    // Backtrack
    const path = new Set<string>();
    const chars: string[] = [];
    let i = m;
    let j = n;
    while (i > 0 && j > 0) {
      path.add(`${i}-${j}`);
      if (a[i - 1] === b[j - 1]) {
        chars.push(a[i - 1]);
        i--;
        j--;
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        i--;
      } else {
        j--;
      }
    }
    path.add(`${i}-${j}`);
    return { a, b, dp, path, subseq: chars.reverse().join('') };
  }, [strA, strB]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['knapsack', '1. Quy hoạch động 0/1 Knapsack (Cái túi)'],
            ['lcs', '2. Chuỗi con chung dài nhất (LCS)'],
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

      {mode === 'knapsack' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <SliderControl label="Sức chứa túi W" value={capacity} min={3} max={10} step={1} onChange={setCapacity} />
              <div className="space-y-2">
                <div className="text-xs font-mono text-[var(--text-secondary)] font-semibold">Danh sách vật phẩm (w, v):</div>
                {items.map((it, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-2 items-center font-mono text-xs">
                    <span className="text-[var(--text-muted)]">{it.name}</span>
                    <input
                      type="number"
                      min={1}
                      max={8}
                      value={it.w}
                      onChange={(e) => {
                        const w = Math.max(1, parseInt(e.target.value, 10) || 1);
                        setItems((prev) => prev.map((x, i) => (i === idx ? { ...x, w } : x)));
                      }}
                      className="px-2 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] text-center"
                      title="Trọng lượng w"
                    />
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={it.v}
                      onChange={(e) => {
                        const v = Math.max(1, parseInt(e.target.value, 10) || 1);
                        setItems((prev) => prev.map((x, i) => (i === idx ? { ...x, v } : x)));
                      }}
                      className="px-2 py-1 rounded border border-[var(--accent-border)] bg-[var(--bg-base)] text-center"
                      title="Giá trị v"
                    />
                  </div>
                ))}
              </div>
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2 text-xs">
                <MathTex display tex="dp[i][w] = \max(dp[i-1][w],\; dp[i-1][w-w_i] + v_i)" />
              </div>
            </div>

            <div className="lg:col-span-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 overflow-x-auto">
              <div className="text-xs font-mono text-[var(--cyan)] mb-2">
                Bảng dp[i][w] (ô tô xanh = đường truy vết ngược tìm nghiệm tối ưu)
              </div>
              <table className="w-full border-collapse font-mono text-xs text-center">
                <thead>
                  <tr>
                    <th className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">i \ w</th>
                    {Array.from({ length: capacity + 1 }, (_, w) => (
                      <th key={w} className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--cyan)]">
                        {w}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ks.dp.map((row, i) => (
                    <tr key={i}>
                      <td className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-left whitespace-nowrap">
                        {i === 0 ? '0 (∅)' : `${items[i - 1].name} (${items[i - 1].w},${items[i - 1].v})`}
                      </td>
                      {row.map((val, w) => {
                        const onPath = ks.path.has(`${i}-${w}`);
                        return (
                          <td
                            key={w}
                            className={`p-2 border border-[var(--border-subtle)] ${
                              onPath
                                ? 'bg-[rgba(63,185,80,0.22)] text-[var(--green)] font-bold'
                                : 'text-[var(--text-primary)]'
                            }`}
                          >
                            {val}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <MetricTile label="Giá trị lớn nhất dp[n][W]" value={String(ks.maxVal)} tone="green" />
            <MetricTile
              label="Vật phẩm được chọn"
              value={ks.chosen.length > 0 ? ks.chosen.map((c) => c.name).join(', ') : 'Không chọn'}
              tone="accent"
            />
            <MetricTile label="Độ phức tạp thời gian" value={`O(n · W) = O(${items.length} × ${capacity})`} tone="cyan" />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <label className="flex items-center gap-2 font-mono text-xs">
              <span className="text-[var(--text-secondary)]">Chuỗi A:</span>
              <input
                type="text"
                value={strA}
                onChange={(e) => setStrA(e.target.value.slice(0, 10))}
                className="w-36 px-2.5 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)] uppercase"
              />
            </label>
            <label className="flex items-center gap-2 font-mono text-xs">
              <span className="text-[var(--text-secondary)]">Chuỗi B:</span>
              <input
                type="text"
                value={strB}
                onChange={(e) => setStrB(e.target.value.slice(0, 10))}
                className="w-36 px-2.5 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)] uppercase"
              />
            </label>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 overflow-x-auto">
            <table className="mx-auto border-collapse font-mono text-xs text-center">
              <thead>
                <tr>
                  <th className="p-2 w-10 border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">A \ B</th>
                  <th className="p-2 w-10 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]">∅</th>
                  {lcs.b.split('').map((ch, j) => (
                    <th key={j} className="p-2 w-10 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--cyan)]">
                      {ch}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lcs.dp.map((row, i) => (
                  <tr key={i}>
                    <td className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-bold text-[var(--cyan)]">
                      {i === 0 ? '∅' : lcs.a[i - 1]}
                    </td>
                    {row.map((val, j) => {
                      const onPath = lcs.path.has(`${i}-${j}`);
                      const match = i > 0 && j > 0 && lcs.a[i - 1] === lcs.b[j - 1] && onPath;
                      return (
                        <td
                          key={j}
                          className={`p-2 border border-[var(--border-subtle)] ${
                            match
                              ? 'bg-[rgba(63,185,80,0.28)] text-[var(--green)] font-bold'
                              : onPath
                                ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                                : 'text-[var(--text-primary)]'
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <MetricTile label="Độ dài LCS" value={String(lcs.subseq.length)} tone="green" />
            <MetricTile label="Chuỗi con chung dài nhất" value={lcs.subseq || '(rỗng)'} tone="accent" />
            <MetricTile label="Độ phức tạp" value={`O(|A|·|B|) = O(${lcs.a.length}×${lcs.b.length})`} tone="cyan" />
          </div>
        </div>
      )}
    </div>
  );
}
