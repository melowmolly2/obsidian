import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, SkipForward, Shuffle } from 'lucide-react';
import { MathTex, MetricTile, SliderControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type AlgoKey = 'quick' | 'merge' | 'heap' | 'insertion' | 'bubble';
type DistPattern = 'random' | 'nearly' | 'reversed';

interface SortFrame {
  arr: number[];
  compare: number[];
  swap: number[];
  sorted: number[];
  comps: number;
  writes: number;
}

const ALGO_INFO: Record<AlgoKey, { label: string; avg: string; worst: string; space: string; stable: string }> = {
  quick: { label: 'QuickSort', avg: 'O(n \\log n)', worst: 'O(n^2)', space: 'O(\\log n)', stable: 'Không' },
  merge: { label: 'MergeSort', avg: 'O(n \\log n)', worst: 'O(n \\log n)', space: 'O(n)', stable: 'Có' },
  heap: { label: 'HeapSort', avg: 'O(n \\log n)', worst: 'O(n \\log n)', space: 'O(1)', stable: 'Không' },
  insertion: { label: 'InsertionSort', avg: 'O(n^2)', worst: 'O(n^2)', space: 'O(1)', stable: 'Có' },
  bubble: { label: 'BubbleSort', avg: 'O(n^2)', worst: 'O(n^2)', space: 'O(1)', stable: 'Có' },
};

function generateArray(size: number, pattern: DistPattern): number[] {
  const arr = Array.from({ length: size }, (_, i) => Math.round(((i + 1) / size) * 95) + 5);
  if (pattern === 'reversed') return arr.reverse();
  if (pattern === 'nearly') {
    for (let i = 0; i < Math.max(2, Math.floor(size / 6)); i++) {
      const a = Math.floor(Math.random() * size);
      const b = Math.min(size - 1, a + 1 + Math.floor(Math.random() * 2));
      [arr[a], arr[b]] = [arr[b], arr[a]];
    }
    return arr;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function recordSort(initial: number[], algo: AlgoKey): SortFrame[] {
  const arr = [...initial];
  const frames: SortFrame[] = [];
  const sortedSet = new Set<number>();
  let comps = 0;
  let writes = 0;

  const snap = (compare: number[] = [], swap: number[] = []) => {
    frames.push({
      arr: [...arr],
      compare,
      swap,
      sorted: Array.from(sortedSet),
      comps,
      writes,
    });
  };
  snap();

  if (algo === 'bubble') {
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        comps++;
        snap([j, j + 1]);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          writes += 2;
          snap([], [j, j + 1]);
        }
      }
      sortedSet.add(arr.length - i - 1);
    }
  } else if (algo === 'insertion') {
    sortedSet.add(0);
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      let j = i - 1;
      while (j >= 0) {
        comps++;
        snap([j, j + 1]);
        if (arr[j] > key) {
          arr[j + 1] = arr[j];
          writes++;
          snap([], [j, j + 1]);
          j--;
        } else break;
      }
      arr[j + 1] = key;
      writes++;
      sortedSet.add(i);
      snap([], [j + 1]);
    }
  } else if (algo === 'quick') {
    const qs = (lo: number, hi: number) => {
      if (lo > hi) return;
      if (lo === hi) {
        sortedSet.add(lo);
        return;
      }
      const pivot = arr[hi];
      let i = lo;
      for (let j = lo; j < hi; j++) {
        comps++;
        snap([j, hi]);
        if (arr[j] <= pivot) {
          if (i !== j) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            writes += 2;
            snap([], [i, j]);
          }
          i++;
        }
      }
      [arr[i], arr[hi]] = [arr[hi], arr[i]];
      writes += 2;
      sortedSet.add(i);
      snap([], [i, hi]);
      qs(lo, i - 1);
      qs(i + 1, hi);
    };
    qs(0, arr.length - 1);
  } else if (algo === 'merge') {
    const ms = (lo: number, hi: number) => {
      if (lo >= hi) return;
      const mid = (lo + hi) >> 1;
      ms(lo, mid);
      ms(mid + 1, hi);
      const tmp: number[] = [];
      let i = lo;
      let j = mid + 1;
      while (i <= mid && j <= hi) {
        comps++;
        snap([i, j]);
        if (arr[i] <= arr[j]) tmp.push(arr[i++]);
        else tmp.push(arr[j++]);
      }
      while (i <= mid) tmp.push(arr[i++]);
      while (j <= hi) tmp.push(arr[j++]);
      for (let k = 0; k < tmp.length; k++) {
        arr[lo + k] = tmp[k];
        writes++;
        snap([], [lo + k]);
      }
    };
    ms(0, arr.length - 1);
    for (let i = 0; i < arr.length; i++) sortedSet.add(i);
  } else if (algo === 'heap') {
    const heapify = (n: number, i: number) => {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < n) {
        comps++;
        snap([l, largest]);
        if (arr[l] > arr[largest]) largest = l;
      }
      if (r < n) {
        comps++;
        snap([r, largest]);
        if (arr[r] > arr[largest]) largest = r;
      }
      if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        writes += 2;
        snap([], [i, largest]);
        heapify(n, largest);
      }
    };
    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) heapify(arr.length, i);
    for (let i = arr.length - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      writes += 2;
      sortedSet.add(i);
      snap([], [0, i]);
      heapify(i, 0);
    }
    sortedSet.add(0);
  }

  for (let i = 0; i < arr.length; i++) sortedSet.add(i);
  snap();
  return frames;
}

export function DSASortingLab({ dark }: { dark: boolean }) {
  const [algo, setAlgo] = useState<AlgoKey>('quick');
  const [size, setSize] = useState(28);
  const [pattern, setPattern] = useState<DistPattern>('random');
  const [speed, setSpeed] = useState(45);
  const [seedArr, setSeedArr] = useState<number[]>(() => generateArray(28, 'random'));
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const frames = useMemo(() => recordSort(seedArr, algo), [seedArr, algo]);
  const current = frames[Math.min(stepIdx, frames.length - 1)];

  const regenerate = (nextSize = size, nextPattern = pattern) => {
    setPlaying(false);
    setSeedArr(generateArray(nextSize, nextPattern));
    setStepIdx(0);
  };

  useEffect(() => {
    if (!playing) return;
    const delay = Math.max(12, 160 - speed * 1.45);
    const id = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= frames.length - 1) {
          setPlaying(false);
          return frames.length - 1;
        }
        return prev + 1;
      });
    }, delay);
    return () => window.clearInterval(id);
  }, [playing, speed, frames.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !current) return;
    const w = canvas.parentElement?.clientWidth || 680;
    const h = 320;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const pad = { l: 16, r: 16, t: 20, b: 18 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const n = current.arr.length;
    const gap = Math.max(1, Math.min(4, Math.floor(pw / (n * 5))));
    const barW = Math.max(3, (pw - gap * (n - 1)) / n);

    const cmpSet = new Set(current.compare);
    const swpSet = new Set(current.swap);
    const srtSet = new Set(current.sorted);

    for (let i = 0; i < n; i++) {
      const val = current.arr[i];
      const bh = (val / 100) * ph;
      const x = pad.l + i * (barW + gap);
      const y = pad.t + ph - bh;

      if (swpSet.has(i)) ctx.fillStyle = pal.rose;
      else if (cmpSet.has(i)) ctx.fillStyle = pal.amber;
      else if (srtSet.has(i)) ctx.fillStyle = pal.green;
      else ctx.fillStyle = pal.accent;

      ctx.fillRect(x, y, barW, bh);
    }
  }, [current, dark]);

  const info = ALGO_INFO[algo];

  return (
    <div className="grid lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-3 text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[var(--amber)]" /> So sánh</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-rose-500" /> Hoán đổi/Ghi</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-xs bg-[var(--green)]" /> Đã cố định</span>
          </div>
          <span className="text-[var(--text-secondary)]">
            Bước {stepIdx}/{frames.length - 1}
          </span>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 320 }} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <MetricTile label="Số phép so sánh" value={String(current?.comps ?? 0)} tone="amber" />
          <MetricTile label="Số phép ghi/đổi" value={String(current?.writes ?? 0)} tone="cyan" />
          <MetricTile label="Trung bình / Xấu nhất" value={algo === 'merge' || algo === 'heap' ? 'O(n log n)' : algo === 'quick' ? 'O(n log n) / O(n²)' : 'O(n²)'} tone="accent" />
          <MetricTile label="Ổn định (Stable)" value={info.stable} tone="green" />
        </div>
      </div>

      <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
        <div className="grid grid-cols-2 gap-1.5">
          {(Object.keys(ALGO_INFO) as AlgoKey[]).map((k) => (
            <button
              key={k}
              onClick={() => {
                setPlaying(false);
                setAlgo(k);
                setStepIdx(0);
              }}
              className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                algo === k
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {ALGO_INFO[k].label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
          {(
            [
              ['random', 'Ngẫu nhiên'],
              ['nearly', 'Gần xếp'],
              ['reversed', 'Đảo ngược'],
            ] as [DistPattern, string][]
          ).map(([p, lbl]) => (
            <button
              key={p}
              onClick={() => {
                setPattern(p);
                regenerate(size, p);
              }}
              className={`px-2 py-1.5 rounded-md text-[11px] font-mono border cursor-pointer ${
                pattern === p
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <SliderControl
          label="Số phần tử n"
          value={size}
          min={10}
          max={55}
          step={1}
          onChange={(v) => {
            setSize(v);
            regenerate(v, pattern);
          }}
        />
        <SliderControl label="Tốc độ chạy" value={speed} min={10} max={100} step={5} onChange={setSpeed} />

        <div className="flex gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
          <button
            onClick={() => {
              if (!playing && stepIdx >= frames.length - 1) setStepIdx(0);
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
              setStepIdx((s) => Math.min(frames.length - 1, s + 1));
            }}
            className="px-2.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer"
            title="Bước tiếp"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => regenerate()}
            className="px-2.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
            title="Mảng mới"
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="px-2.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
            title="Về đầu"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="text-[11px] text-[var(--text-muted)] pt-1">
          Độ phức tạp không gian: <MathTex tex={info.space} /> · Trung bình: <MathTex tex={info.avg} /> · Xấu nhất: <MathTex tex={info.worst} />.
        </div>
      </div>
    </div>
  );
}
