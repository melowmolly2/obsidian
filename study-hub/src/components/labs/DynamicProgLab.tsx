import { useEffect, useMemo, useState } from 'react';
import { FastForward, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { MathTex, MetricTile, SliderControl } from './labUtils';

type Mode = 'knapsack' | 'lcs';

interface Item {
  name: string;
  w: number;
  v: number;
}

interface DpStep {
  r: number;
  c: number;
  deps: string[];
  msg: string;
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

  // Animation state
  const [animIdx, setAnimIdx] = useState<number>(9999); // 9999 = completed
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(65);

  const ks = useMemo(() => {
    const n = items.length;
    const W = capacity;
    const dp: number[][] = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
    const steps: DpStep[] = [];

    for (let i = 1; i <= n; i++) {
      const { name, w, v } = items[i - 1];
      for (let cap = 0; cap <= W; cap++) {
        const skip = dp[i - 1][cap];
        if (w <= cap) {
          const take = dp[i - 1][cap - w] + v;
          dp[i][cap] = Math.max(skip, take);
          steps.push({
            r: i,
            c: cap,
            deps: [`${i - 1}-${cap}`, `${i - 1}-${cap - w}`],
            msg: `Xét ${name} (w=${w}, v=${v}) tại w=${cap}: max(bỏ=${skip}, lấy=${dp[i - 1][cap - w]}+${v}=${take}) = ${dp[i][cap]}`,
          });
        } else {
          dp[i][cap] = skip;
          steps.push({
            r: i,
            c: cap,
            deps: [`${i - 1}-${cap}`],
            msg: `Xét ${name} (w=${w} > ${cap}): không đủ sức chứa → giữ dp[${i - 1}][${cap}] = ${skip}`,
          });
        }
      }
    }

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
    return { dp, path, chosen: chosen.reverse(), maxVal: dp[n][W], steps };
  }, [items, capacity]);

  const lcs = useMemo(() => {
    const a = strA.toUpperCase().slice(0, 10);
    const b = strB.toUpperCase().slice(0, 10);
    const m = a.length;
    const n = b.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const steps: DpStep[] = [];

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (a[i - 1] === b[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
          steps.push({
            r: i,
            c: j,
            deps: [`${i - 1}-${j - 1}`],
            msg: `A[${i}]='${a[i - 1]}' == B[${j}]='${b[j - 1]}' → chéo trên + 1 = ${dp[i - 1][j - 1]} + 1 = ${dp[i][j]}`,
          });
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
          steps.push({
            r: i,
            c: j,
            deps: [`${i - 1}-${j}`, `${i}-${j - 1}`],
            msg: `A[${i}]='${a[i - 1]}' ≠ B[${j}]='${b[j - 1]}' → max(trên=${dp[i - 1][j]}, trái=${dp[i][j - 1]}) = ${dp[i][j]}`,
          });
        }
      }
    }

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
    return { a, b, dp, path, subseq: chars.reverse().join(''), steps };
  }, [strA, strB]);

  const activeSteps = mode === 'knapsack' ? ks.steps : lcs.steps;
  const totalSteps = activeSteps.length;
  const clampedIdx = Math.min(animIdx, totalSteps);
  const isComplete = clampedIdx >= totalSteps;
  const curStep = clampedIdx > 0 && clampedIdx <= totalSteps ? activeSteps[clampedIdx - 1] : null;
  const depSet = useMemo(() => new Set(curStep?.deps ?? []), [curStep]);

  // Precompute filled cells up to clampedIdx
  const filledSet = useMemo(() => {
    const s = new Set<string>();
    for (let k = 0; k < clampedIdx && k < activeSteps.length; k++) {
      s.add(`${activeSteps[k].r}-${activeSteps[k].c}`);
    }
    return s;
  }, [activeSteps, clampedIdx]);

  useEffect(() => {
    setPlaying(false);
    setAnimIdx(9999);
  }, [mode, capacity, items, strA, strB]);

  useEffect(() => {
    if (!playing) return;
    const delay = Math.max(70, 620 - speed * 5.2);
    const id = window.setInterval(() => {
      setAnimIdx((prev) => {
        if (prev >= totalSteps) {
          setPlaying(false);
          return totalSteps;
        }
        return prev + 1;
      });
    }, delay);
    return () => window.clearInterval(id);
  }, [playing, speed, totalSteps]);

  const playbackBar = (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
      <button
        onClick={() => {
          if (!playing && isComplete) setAnimIdx(0);
          setPlaying((p) => !p);
        }}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
      >
        {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        {playing ? 'Tạm dừng' : isComplete ? 'Chạy lại từng ô' : 'Tiếp tục'}
      </button>
      <button
        onClick={() => {
          setPlaying(false);
          setAnimIdx((s) => (s >= totalSteps ? 1 : Math.min(totalSteps, s + 1)));
        }}
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-primary)] cursor-pointer"
      >
        <SkipForward className="w-3.5 h-3.5" /> +1 ô
      </button>
      <button
        onClick={() => {
          setPlaying(false);
          setAnimIdx(totalSteps);
        }}
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
      >
        <FastForward className="w-3.5 h-3.5" /> Điền hết
      </button>
      <button
        onClick={() => {
          setPlaying(false);
          setAnimIdx(0);
        }}
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" /> Về 0
      </button>
      <div className="w-40 ml-auto">
        <SliderControl label="Tốc độ" value={speed} min={10} max={100} step={5} onChange={setSpeed} />
      </div>
    </div>
  );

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

      {playbackBar}

      <div className="px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-mono text-xs text-[var(--cyan)] flex items-center justify-between gap-2">
        <span>
          {isComplete
            ? 'Hoàn tất bảng DP! Ô tô xanh lá là đường truy vết ngược tìm nghiệm tối ưu.'
            : curStep
              ? curStep.msg
              : 'Khởi tạo hàng/cột cơ sở bằng 0. Nhấn "Tiếp tục" hoặc "+1 ô" để điền từng ô.'}
        </span>
        <span className="shrink-0 text-[var(--text-muted)]">
          Ô {clampedIdx}/{totalSteps}
        </span>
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
              <div className="text-xs font-mono text-[var(--text-muted)] mb-2">
                Vàng: ô đang tính · Xanh lam: ô phụ thuộc · Xanh lá: đường truy vết tối ưu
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
                        const key = `${i}-${w}`;
                        const isBase = i === 0;
                        const isFilled = isBase || filledSet.has(key);
                        const isCurrent = !isComplete && curStep?.r === i && curStep?.c === w;
                        const isDep = !isComplete && depSet.has(key);
                        const onPath = isComplete && ks.path.has(key);
                        return (
                          <td
                            key={w}
                            className={`p-2 border border-[var(--border-subtle)] transition-colors ${
                              isCurrent
                                ? 'bg-[rgba(210,153,34,0.28)] text-[var(--amber)] font-bold ring-1 ring-[var(--amber)]'
                                : isDep
                                  ? 'bg-[rgba(56,189,248,0.22)] text-[var(--cyan)] font-bold'
                                  : onPath
                                    ? 'bg-[rgba(63,185,80,0.22)] text-[var(--green)] font-bold'
                                    : isFilled
                                      ? 'text-[var(--text-primary)]'
                                      : 'text-[var(--text-muted)] opacity-40'
                            }`}
                          >
                            {isFilled ? val : '·'}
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
            <MetricTile label="Giá trị lớn nhất dp[n][W]" value={isComplete ? String(ks.maxVal) : 'Đang tính...'} tone="green" />
            <MetricTile
              label="Vật phẩm được chọn"
              value={isComplete ? (ks.chosen.length > 0 ? ks.chosen.map((c) => c.name).join(', ') : 'Không chọn') : '—'}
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
                      const key = `${i}-${j}`;
                      const isBase = i === 0 || j === 0;
                      const isFilled = isBase || filledSet.has(key);
                      const isCurrent = !isComplete && curStep?.r === i && curStep?.c === j;
                      const isDep = !isComplete && depSet.has(key);
                      const onPath = isComplete && lcs.path.has(key);
                      const match = i > 0 && j > 0 && lcs.a[i - 1] === lcs.b[j - 1] && onPath;
                      return (
                        <td
                          key={j}
                          className={`p-2 border border-[var(--border-subtle)] transition-colors ${
                            isCurrent
                              ? 'bg-[rgba(210,153,34,0.28)] text-[var(--amber)] font-bold ring-1 ring-[var(--amber)]'
                              : isDep
                                ? 'bg-[rgba(56,189,248,0.22)] text-[var(--cyan)] font-bold'
                                : match
                                  ? 'bg-[rgba(63,185,80,0.28)] text-[var(--green)] font-bold'
                                  : onPath
                                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                                    : isFilled
                                      ? 'text-[var(--text-primary)]'
                                      : 'text-[var(--text-muted)] opacity-40'
                          }`}
                        >
                          {isFilled ? val : '·'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <MetricTile label="Độ dài LCS" value={isComplete ? String(lcs.subseq.length) : 'Đang tính...'} tone="green" />
            <MetricTile label="Chuỗi con chung dài nhất" value={isComplete ? lcs.subseq || '(rỗng)' : '—'} tone="accent" />
            <MetricTile label="Độ phức tạp" value={`O(|A|·|B|) = O(${lcs.a.length}×${lcs.b.length})`} tone="cyan" />
          </div>
        </div>
      )}
    </div>
  );
}
