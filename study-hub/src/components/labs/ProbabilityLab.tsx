import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Plus } from 'lucide-react';
import {
  MathTex,
  MetricTile,
  SliderControl,
  binomialPMF,
  getCanvasPalette,
  integrateSimpson,
  normalCDF,
  normalPDF,
  poissonPMF,
  setupHiDPICanvas,
  studentTPDF,
} from './labUtils';

type DistKind = 'normal' | 'binomial' | 'poisson' | 'student';
type PopKind = 'uniform' | 'exponential' | 'bimodal' | 'dice';

function samplePopulation(pop: PopKind): number {
  if (pop === 'uniform') return Math.random();
  if (pop === 'exponential') return -Math.log(1 - Math.random());
  if (pop === 'dice') return Math.floor(Math.random() * 6) + 1;
  // Bimodal: 50% N(0.25, 0.08^2), 50% N(0.75, 0.08^2)
  const u1 = Math.max(1e-9, Math.random());
  const u2 = Math.random();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  const center = Math.random() < 0.5 ? 0.22 : 0.78;
  return center + 0.08 * z;
}

function populationMoments(pop: PopKind): { mu: number; sigma: number; label: string; range: [number, number] } {
  if (pop === 'uniform') {
    return { mu: 0.5, sigma: Math.sqrt(1 / 12), label: 'U(0, 1)', range: [0, 1] };
  }
  if (pop === 'exponential') {
    return { mu: 1, sigma: 1, label: 'Exp(λ = 1)', range: [0, 3.2] };
  }
  if (pop === 'dice') {
    return { mu: 3.5, sigma: Math.sqrt(35 / 12), label: 'Xúc xắc 1..6', range: [1, 6] };
  }
  // Bimodal: E[X] = 0.5, Var = 0.08^2 + 0.28^2 = 0.0848
  return { mu: 0.5, sigma: Math.sqrt(0.0848), label: 'Hai đỉnh (Bimodal)', range: [0, 1] };
}

export function ProbabilityLab({ dark }: { dark: boolean }) {
  const [mode, setMode] = useState<'dist' | 'clt'>('dist');

  // Mode 1: Distributions
  const [dist, setDist] = useState<DistKind>('normal');
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [nBin, setNBin] = useState(20);
  const [pBin, setPBin] = useState(0.4);
  const [lambda, setLambda] = useState(5);
  const [df, setDf] = useState(5);
  const [boundA, setBoundA] = useState(-1);
  const [boundB, setBoundB] = useState(1.5);

  // Mode 2: CLT Simulator
  const [pop, setPop] = useState<PopKind>('exponential');
  const [sampleSize, setSampleSize] = useState(12);
  const [means, setMeans] = useState<number[]>([]);
  const [running, setRunning] = useState(false);

  const distCanvasRef = useRef<HTMLCanvasElement>(null);
  const cltCanvasRef = useRef<HTMLCanvasElement>(null);

  // Adjust bounds nicely when switching distribution
  const handleDistChange = (next: DistKind) => {
    setDist(next);
    if (next === 'normal') {
      setBoundA(mu - sigma);
      setBoundB(mu + sigma);
    } else if (next === 'binomial') {
      const m = Math.round(nBin * pBin);
      setBoundA(Math.max(0, m - 2));
      setBoundB(Math.min(nBin, m + 2));
    } else if (next === 'poisson') {
      setBoundA(Math.max(0, Math.round(lambda) - 2));
      setBoundB(Math.round(lambda) + 2);
    } else {
      setBoundA(-1.5);
      setBoundB(1.5);
    }
  };

  // Compute stats for Mode 1
  const distStats = useMemo(() => {
    const a = Math.min(boundA, boundB);
    const b = Math.max(boundA, boundB);
    if (dist === 'normal') {
      const prob = normalCDF(b, mu, sigma) - normalCDF(a, mu, sigma);
      return {
        mean: mu,
        variance: sigma * sigma,
        prob,
        xMin: mu - 4 * sigma,
        xMax: mu + 4 * sigma,
        tex: `X \\sim \\mathcal{N}(${mu.toFixed(1)},\\; ${sigma.toFixed(1)}^2)`,
      };
    }
    if (dist === 'binomial') {
      const lo = Math.max(0, Math.ceil(a));
      const hi = Math.min(nBin, Math.floor(b));
      let prob = 0;
      for (let k = lo; k <= hi; k++) prob += binomialPMF(k, nBin, pBin);
      return {
        mean: nBin * pBin,
        variance: nBin * pBin * (1 - pBin),
        prob,
        xMin: 0,
        xMax: nBin,
        tex: `X \\sim B(${nBin},\\; ${pBin.toFixed(2)})`,
      };
    }
    if (dist === 'poisson') {
      const kMax = Math.max(15, Math.ceil(lambda + 4 * Math.sqrt(lambda)));
      const lo = Math.max(0, Math.ceil(a));
      const hi = Math.min(kMax, Math.floor(b));
      let prob = 0;
      for (let k = lo; k <= hi; k++) prob += poissonPMF(k, lambda);
      return {
        mean: lambda,
        variance: lambda,
        prob,
        xMin: 0,
        xMax: kMax,
        tex: `X \\sim \\text{Pois}(\\lambda = ${lambda.toFixed(1)})`,
      };
    }
    // Student t
    const prob = integrateSimpson((x) => studentTPDF(x, df), a, b, 240);
    return {
      mean: 0,
      variance: df > 2 ? df / (df - 2) : Infinity,
      prob,
      xMin: -5.5,
      xMax: 5.5,
      tex: `T \\sim t_{${df}}`,
    };
  }, [dist, mu, sigma, nBin, pBin, lambda, df, boundA, boundB]);

  // Draw Distribution Canvas
  useEffect(() => {
    if (mode !== 'dist') return;
    const canvas = distCanvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 680;
    const height = 340;
    const ctx = setupHiDPICanvas(canvas, width, height);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const pad = { l: 48, r: 22, t: 22, b: 36 };
    const pw = width - pad.l - pad.r;
    const ph = height - pad.t - pad.b;

    const a = Math.min(boundA, boundB);
    const b = Math.max(boundA, boundB);
    const { xMin, xMax } = distStats;

    const isDiscrete = dist === 'binomial' || dist === 'poisson';

    // Determine yMax
    let yMax = 0.01;
    if (isDiscrete) {
      for (let k = 0; k <= xMax; k++) {
        const y = dist === 'binomial' ? binomialPMF(k, nBin, pBin) : poissonPMF(k, lambda);
        if (y > yMax) yMax = y;
      }
    } else {
      for (let i = 0; i <= 240; i++) {
        const x = xMin + (i / 240) * (xMax - xMin);
        const y = dist === 'normal' ? normalPDF(x, mu, sigma) : studentTPDF(x, df);
        if (y > yMax) yMax = y;
      }
    }
    yMax *= 1.15;

    const toX = (x: number) =>
      isDiscrete
        ? pad.l + ((x + 0.5) / (xMax + 1)) * pw
        : pad.l + ((x - xMin) / (xMax - xMin)) * pw;
    const toY = (y: number) => pad.t + ph - (y / yMax) * ph;

    // Grid lines
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad.t + (i / 4) * ph;
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(pad.l + pw, y);
      ctx.stroke();
      const val = yMax * (1 - i / 4);
      ctx.fillStyle = pal.textMuted;
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(2), pad.l - 8, y + 4);
    }

    // Axes
    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(pad.l + pw, pad.t + ph);
    ctx.stroke();

    if (isDiscrete) {
      const barW = Math.max(4, Math.min(28, (pw / (xMax + 1)) * 0.72));
      const lo = Math.ceil(a);
      const hi = Math.floor(b);
      for (let k = 0; k <= xMax; k++) {
        const y = dist === 'binomial' ? binomialPMF(k, nBin, pBin) : poissonPMF(k, lambda);
        const cx = toX(k);
        const top = toY(y);
        const inRange = k >= lo && k <= hi;
        ctx.fillStyle = inRange ? pal.accent : dark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.18)';
        ctx.fillRect(cx - barW / 2, top, barW, pad.t + ph - top);
      }
      // X tick labels
      const step = Math.max(1, Math.ceil(xMax / 12));
      ctx.fillStyle = pal.textMuted;
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      for (let k = 0; k <= xMax; k += step) {
        ctx.fillText(String(k), toX(k), pad.t + ph + 18);
      }
    } else {
      const pdf = (x: number) =>
        dist === 'normal' ? normalPDF(x, mu, sigma) : studentTPDF(x, df);

      // Shaded area [a, b]
      const clampedA = Math.max(xMin, Math.min(xMax, a));
      const clampedB = Math.max(xMin, Math.min(xMax, b));
      if (clampedB > clampedA) {
        ctx.beginPath();
        ctx.moveTo(toX(clampedA), toY(0));
        const segs = 120;
        for (let i = 0; i <= segs; i++) {
          const x = clampedA + (i / segs) * (clampedB - clampedA);
          ctx.lineTo(toX(x), toY(pdf(x)));
        }
        ctx.lineTo(toX(clampedB), toY(0));
        ctx.closePath();
        ctx.fillStyle = dark ? 'rgba(88, 166, 255, 0.28)' : 'rgba(9, 105, 218, 0.22)';
        ctx.fill();
      }

      // Reference N(0,1) dashed curve when viewing Student t
      if (dist === 'student') {
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = pal.textMuted;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let i = 0; i <= 240; i++) {
          const x = xMin + (i / 240) * (xMax - xMin);
          const px = toX(x);
          const py = toY(normalPDF(x, 0, 1));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Main PDF curve
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 260; i++) {
        const x = xMin + (i / 260) * (xMax - xMin);
        const px = toX(x);
        const py = toY(pdf(x));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Bound vertical lines
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 1.5;
      for (const bx of [clampedA, clampedB]) {
        const px = toX(bx);
        ctx.beginPath();
        ctx.moveTo(px, pad.t);
        ctx.lineTo(px, pad.t + ph);
        ctx.stroke();
      }

      // X ticks
      ctx.fillStyle = pal.textMuted;
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      for (let i = 0; i <= 8; i++) {
        const x = xMin + (i / 8) * (xMax - xMin);
        ctx.fillText(x.toFixed(1), toX(x), pad.t + ph + 18);
      }
    }
  }, [mode, dist, mu, sigma, nBin, pBin, lambda, df, boundA, boundB, distStats, dark]);

  // CLT auto-run timer
  useEffect(() => {
    if (!running || mode !== 'clt') return;
    const id = window.setInterval(() => {
      setMeans((prev) => {
        if (prev.length >= 12000) {
          setRunning(false);
          return prev;
        }
        const batch: number[] = [];
        for (let i = 0; i < 60; i++) {
          let s = 0;
          for (let j = 0; j < sampleSize; j++) s += samplePopulation(pop);
          batch.push(s / sampleSize);
        }
        return [...prev, ...batch];
      });
    }, 55);
    return () => window.clearInterval(id);
  }, [running, mode, pop, sampleSize]);

  const addBatch = (count: number) => {
    const batch: number[] = [];
    for (let i = 0; i < count; i++) {
      let s = 0;
      for (let j = 0; j < sampleSize; j++) s += samplePopulation(pop);
      batch.push(s / sampleSize);
    }
    setMeans((prev) => [...prev, ...batch]);
  };

  // Draw CLT Canvas
  const cltInfo = useMemo(() => {
    const m = populationMoments(pop);
    const se = m.sigma / Math.sqrt(sampleSize);
    const empMean = means.length ? means.reduce((a, b) => a + b, 0) / means.length : 0;
    const empVar =
      means.length > 1
        ? means.reduce((acc, v) => acc + (v - empMean) ** 2, 0) / (means.length - 1)
        : 0;
    return { ...m, se, empMean, empStd: Math.sqrt(empVar) };
  }, [pop, sampleSize, means]);

  useEffect(() => {
    if (mode !== 'clt') return;
    const canvas = cltCanvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 680;
    const height = 340;
    const ctx = setupHiDPICanvas(canvas, width, height);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const pad = { l: 48, r: 22, t: 22, b: 36 };
    const pw = width - pad.l - pad.r;
    const ph = height - pad.t - pad.b;

    const [xMin, xMax] = cltInfo.range;
    const bins = 44;
    const binW = (xMax - xMin) / bins;
    const counts = new Array<number>(bins).fill(0);
    for (const v of means) {
      const idx = Math.floor((v - xMin) / binW);
      if (idx >= 0 && idx < bins) counts[idx]++;
    }

    const densities = counts.map((c) => (means.length ? c / (means.length * binW) : 0));
    const theoPeak = normalPDF(cltInfo.mu, cltInfo.mu, cltInfo.se);
    const maxDensity = Math.max(theoPeak * 1.25, ...densities.map((d) => d * 1.15), 0.5);

    const toX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
    const toY = (y: number) => pad.t + ph - (y / maxDensity) * ph;

    // Grid
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad.t + (i / 4) * ph;
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(pad.l + pw, y);
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(pad.l + pw, pad.t + ph);
    ctx.stroke();

    // Histogram
    ctx.fillStyle = dark ? 'rgba(88, 166, 255, 0.42)' : 'rgba(9, 105, 218, 0.32)';
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1;
    for (let i = 0; i < bins; i++) {
      const d = densities[i];
      if (d <= 0) continue;
      const x0 = toX(xMin + i * binW);
      const x1 = toX(xMin + (i + 1) * binW);
      const yTop = toY(d);
      ctx.fillRect(x0 + 0.5, yTop, Math.max(1, x1 - x0 - 1), pad.t + ph - yTop);
      ctx.strokeRect(x0 + 0.5, yTop, Math.max(1, x1 - x0 - 1), pad.t + ph - yTop);
    }

    // Theoretical CLT Normal Curve
    ctx.strokeStyle = pal.amber;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const x = xMin + (i / 240) * (xMax - xMin);
      const y = normalPDF(x, cltInfo.mu, cltInfo.se);
      const px = toX(x);
      const py = toY(y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // X ticks
    ctx.fillStyle = pal.textMuted;
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 6; i++) {
      const x = xMin + (i / 6) * (xMax - xMin);
      ctx.fillText(x.toFixed(2), toX(x), pad.t + ph + 18);
    }

    if (means.length === 0) {
      ctx.fillStyle = pal.textMuted;
      ctx.font = '13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Bấm "+100 mẫu" hoặc "Chạy tự động" để quan sát hội tụ CLT', pad.l + pw / 2, pad.t + ph / 2);
    }
  }, [mode, means, cltInfo, dark]);

  return (
    <div className="space-y-4">
      {/* Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] p-1">
          <button
            onClick={() => setMode('dist')}
            className={`px-3 py-1.5 rounded text-xs font-mono cursor-pointer transition-colors ${
              mode === 'dist'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            1. Phân phối & Vùng xác suất
          </button>
          <button
            onClick={() => setMode('clt')}
            className={`px-3 py-1.5 rounded text-xs font-mono cursor-pointer transition-colors ${
              mode === 'clt'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            2. Định lý Giới hạn Trung tâm (CLT)
          </button>
        </div>

        <div className="text-xs text-[var(--text-secondary)]">
          {mode === 'dist' ? (
            <MathTex tex={distStats.tex} />
          ) : (
            <MathTex tex={`\\bar{X} \\xrightarrow{d} \\mathcal{N}\\!\\left(\\mu, \\tfrac{\\sigma^2}{n}\\right)`} />
          )}
        </div>
      </div>

      {mode === 'dist' ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={distCanvasRef} className="w-full block" style={{ height: 340 }} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile
                label="P(a ≤ X ≤ b)"
                value={`${(distStats.prob * 100).toFixed(2)}%`}
                sub={`= ${distStats.prob.toFixed(4)}`}
                tone="accent"
              />
              <MetricTile label="Kỳ vọng E[X]" value={distStats.mean.toFixed(3)} tone="cyan" />
              <MetricTile
                label="Phương sai Var(X)"
                value={Number.isFinite(distStats.variance) ? distStats.variance.toFixed(3) : '∞'}
                tone="amber"
              />
              <MetricTile
                label="Độ lệch chuẩn σ"
                value={Number.isFinite(distStats.variance) ? Math.sqrt(distStats.variance).toFixed(3) : '∞'}
                tone="green"
              />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['normal', 'Chuẩn N(μ,σ²)'],
                  ['binomial', 'Nhị thức B(n,p)'],
                  ['poisson', 'Poisson(λ)'],
                  ['student', 'Student t_ν'],
                ] as [DistKind, string][]
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  onClick={() => handleDistChange(k)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
                    dist === k
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
              {dist === 'normal' && (
                <>
                  <SliderControl label="Kỳ vọng μ" value={mu} min={-4} max={4} step={0.2} onChange={setMu} />
                  <SliderControl label="Độ lệch chuẩn σ" value={sigma} min={0.4} max={3} step={0.1} onChange={setSigma} />
                </>
              )}
              {dist === 'binomial' && (
                <>
                  <SliderControl label="Số phép thử n" value={nBin} min={5} max={50} step={1} onChange={setNBin} />
                  <SliderControl label="Xác suất thành công p" value={pBin} min={0.05} max={0.95} step={0.05} onChange={setPBin} />
                </>
              )}
              {dist === 'poisson' && (
                <SliderControl label="Tốc độ trung bình λ" value={lambda} min={0.5} max={20} step={0.5} onChange={setLambda} />
              )}
              {dist === 'student' && (
                <SliderControl label="Bậc tự do ν" value={df} min={1} max={30} step={1} onChange={setDf} />
              )}
            </div>

            <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                Khoảng tính xác suất [a, b]
              </div>
              <SliderControl
                label="Cận dưới a"
                value={boundA}
                min={distStats.xMin}
                max={distStats.xMax}
                step={dist === 'binomial' || dist === 'poisson' ? 1 : 0.1}
                onChange={setBoundA}
              />
              <SliderControl
                label="Cận trên b"
                value={boundB}
                min={distStats.xMin}
                max={distStats.xMax}
                step={dist === 'binomial' || dist === 'poisson' ? 1 : 0.1}
                onChange={setBoundB}
              />
              {dist === 'student' && (
                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                  Đường nét đứt là phân phối chuẩn tắc <MathTex tex="\mathcal{N}(0,1)" /> để đối chiếu độ dày đuôi (heavy tail) khi <MathTex tex="\nu" /> nhỏ.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={cltCanvasRef} className="w-full block" style={{ height: 340 }} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label="Số mẫu đã lấy" value={String(means.length)} tone="accent" />
              <MetricTile
                label="Trung bình thực nghiệm"
                value={means.length ? cltInfo.empMean.toFixed(4) : '—'}
                sub={`Lý thuyết μ = ${cltInfo.mu.toFixed(3)}`}
                tone="cyan"
              />
              <MetricTile
                label="Độ lệch chuẩn thực nghiệm"
                value={means.length > 1 ? cltInfo.empStd.toFixed(4) : '—'}
                sub={`Lý thuyết σ/√n = ${cltInfo.se.toFixed(4)}`}
                tone="amber"
              />
              <MetricTile label="Tổng thể gốc" value={cltInfo.label} tone="green" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
              Phân phối tổng thể gốc
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['exponential', 'Mũ Exp(1)'],
                  ['uniform', 'Đều U(0,1)'],
                  ['bimodal', 'Hai đỉnh'],
                  ['dice', 'Xúc xắc 1..6'],
                ] as [PopKind, string][]
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  onClick={() => {
                    setPop(k);
                    setMeans([]);
                    setRunning(false);
                  }}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
                    pop === k
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <SliderControl
              label="Cỡ mẫu n mỗi lần rút"
              value={sampleSize}
              min={1}
              max={50}
              step={1}
              onChange={(v) => {
                setSampleSize(v);
                setMeans([]);
              }}
            />

            <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                onClick={() => setRunning((r) => !r)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer hover:opacity-90"
              >
                {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {running ? 'Tạm dừng' : 'Chạy tự động'}
              </button>
              <button
                onClick={() => addBatch(100)}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer hover:border-[var(--accent-border)]"
              >
                <Plus className="w-3.5 h-3.5" />
                100
              </button>
              <button
                onClick={() => addBatch(1000)}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer hover:border-[var(--accent-border)]"
              >
                <Plus className="w-3.5 h-3.5" />
                1k
              </button>
              <button
                onClick={() => {
                  setRunning(false);
                  setMeans([]);
                }}
                className="inline-flex items-center justify-center p-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                title="Đặt lại"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
              Đường cong màu vàng là phân phối chuẩn lý thuyết <MathTex tex="\mathcal{N}(\mu, \sigma^2/n)" />. Tăng <MathTex tex="n" /> từ 1 → 30 để thấy biểu đồ trung bình mẫu co hẹp và khớp gần như tuyệt đối với hình chuông.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
