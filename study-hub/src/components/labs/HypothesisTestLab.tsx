import { useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  MathTex,
  MetricTile,
  SliderControl,
  getCanvasPalette,
  normalCDF,
  normalPDF,
  setupHiDPICanvas,
} from './labUtils';

type Mode = 'hypothesis' | 'ci' | 'bayes';
type Tail = 'two' | 'right' | 'left';

function invNormalApprox(p: number): number {
  // Beasley-Springer-Moro rational approximation for standard normal quantile
  if (p <= 0) return -6;
  if (p >= 1) return 6;
  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.38357751867269e2, -3.066479806614716e1, 2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416,
  ];
  const pLow = 0.02425;
  const pHigh = 1 - pLow;
  let q: number;
  if (p < pLow) {
    q = Math.sqrt(-2 * Math.log(p));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (p <= pHigh) {
    q = p - 0.5;
    const r = q * q;
    return (
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
    );
  }
  q = Math.sqrt(-2 * Math.log(1 - p));
  return -(
    (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  );
}

function randNormal(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

interface CISample {
  mean: number;
  lo: number;
  hi: number;
  contains: boolean;
}

export function HypothesisTestLab({ dark }: { dark: boolean }) {
  const [mode, setMode] = useState<Mode>('hypothesis');

  // Hypothesis test state
  const [mu0, setMu0] = useState(100);
  const [mu1, setMu1] = useState(106);
  const [sigma, setSigma] = useState(15);
  const [n, setN] = useState(36);
  const [alpha, setAlpha] = useState(0.05);
  const [tail, setTail] = useState<Tail>('two');
  const [xBar, setXBar] = useState(105.5);

  // CI state
  const [ciLevel, setCiLevel] = useState<90 | 95 | 99>(95);
  const [ciN, setCiN] = useState(30);
  const [ciSeed, setCiSeed] = useState(0);

  // Bayes state
  const [prevalence, setPrevalence] = useState(0.02); // P(D)
  const [sensitivity, setSensitivity] = useState(0.95); // P(+|D)
  const [specificity, setSpecificity] = useState(0.92); // P(-|~D)

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const hypStats = useMemo(() => {
    const se = sigma / Math.sqrt(n);
    const zObs = (xBar - mu0) / se;
    let pValue = 0;
    let beta = 0;
    let critLow = -Infinity;
    let critHigh = Infinity;

    if (tail === 'two') {
      const zCrit = invNormalApprox(1 - alpha / 2);
      critLow = mu0 - zCrit * se;
      critHigh = mu0 + zCrit * se;
      pValue = 2 * (1 - normalCDF(Math.abs(zObs), 0, 1));
      beta = normalCDF(critHigh, mu1, se) - normalCDF(critLow, mu1, se);
    } else if (tail === 'right') {
      const zCrit = invNormalApprox(1 - alpha);
      critHigh = mu0 + zCrit * se;
      pValue = 1 - normalCDF(zObs, 0, 1);
      beta = normalCDF(critHigh, mu1, se);
    } else {
      const zCrit = invNormalApprox(alpha);
      critLow = mu0 + zCrit * se;
      pValue = normalCDF(zObs, 0, 1);
      beta = 1 - normalCDF(critLow, mu1, se);
    }

    const power = Math.max(0, Math.min(1, 1 - beta));
    const reject = pValue < alpha;
    return { se, zObs, pValue, beta, power, critLow, critHigh, reject };
  }, [mu0, mu1, sigma, n, alpha, tail, xBar]);

  const ciSamples: CISample[] = useMemo(() => {
    void ciSeed;
    const z = ciLevel === 90 ? 1.6449 : ciLevel === 95 ? 1.96 : 2.5758;
    const se = 15 / Math.sqrt(ciN);
    const out: CISample[] = [];
    for (let i = 0; i < 40; i++) {
      const mean = 100 + randNormal() * se;
      const lo = mean - z * se;
      const hi = mean + z * se;
      out.push({ mean, lo, hi, contains: lo <= 100 && 100 <= hi });
    }
    return out;
  }, [ciLevel, ciN, ciSeed]);

  const bayesStats = useMemo(() => {
    const pPosGivenD = sensitivity;
    const pPosGivenNoD = 1 - specificity;
    const tp = prevalence * pPosGivenD;
    const fn = prevalence * (1 - pPosGivenD);
    const fp = (1 - prevalence) * pPosGivenNoD;
    const tn = (1 - prevalence) * specificity;
    const pPos = tp + fp;
    const posterior = pPos > 0 ? tp / pPos : 0;
    return { tp, fn, fp, tn, pPos, posterior };
  }, [prevalence, sensitivity, specificity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || 640);
    const h = 340;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    if (mode === 'hypothesis') {
      const { se, critLow, critHigh } = hypStats;
      const minX = Math.min(mu0, mu1, xBar) - 4 * se;
      const maxX = Math.max(mu0, mu1, xBar) + 4 * se;
      const padL = 44;
      const padR = 20;
      const padT = 26;
      const padB = 38;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const maxY = normalPDF(mu0, mu0, se) * 1.15;

      const toX = (x: number) => padL + ((x - minX) / (maxX - minX)) * plotW;
      const toY = (y: number) => padT + plotH - (y / maxY) * plotH;

      // Grid
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = padT + (plotH * i) / 4;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.stroke();
      }

      // Shade Beta (under H1 inside non-rejection region)
      ctx.fillStyle = dark ? 'rgba(227, 179, 65, 0.24)' : 'rgba(180, 83, 9, 0.18)';
      ctx.beginPath();
      const bStart = Math.max(minX, critLow);
      const bEnd = Math.min(maxX, critHigh);
      if (bEnd > bStart) {
        ctx.moveTo(toX(bStart), toY(0));
        for (let i = 0; i <= 120; i++) {
          const x = bStart + ((bEnd - bStart) * i) / 120;
          ctx.lineTo(toX(x), toY(normalPDF(x, mu1, se)));
        }
        ctx.lineTo(toX(bEnd), toY(0));
        ctx.closePath();
        ctx.fill();
      }

      // Shade Alpha (under H0 in rejection region)
      const shadeH0 = (a: number, b: number) => {
        if (b <= a) return;
        ctx.fillStyle = dark ? 'rgba(248, 81, 73, 0.34)' : 'rgba(207, 34, 46, 0.25)';
        ctx.beginPath();
        ctx.moveTo(toX(a), toY(0));
        for (let i = 0; i <= 80; i++) {
          const x = a + ((b - a) * i) / 80;
          ctx.lineTo(toX(x), toY(normalPDF(x, mu0, se)));
        }
        ctx.lineTo(toX(b), toY(0));
        ctx.closePath();
        ctx.fill();
      };
      if (tail === 'two' || tail === 'left') shadeH0(minX, Math.min(maxX, critLow));
      if (tail === 'two' || tail === 'right') shadeH0(Math.max(minX, critHigh), maxX);

      // Draw H0 curve
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const x = minX + ((maxX - minX) * i) / 220;
        const y = normalPDF(x, mu0, se);
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();

      // Draw H1 curve
      ctx.strokeStyle = pal.green;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const x = minX + ((maxX - minX) * i) / 220;
        const y = normalPDF(x, mu1, se);
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Critical lines
      ctx.strokeStyle = pal.rose;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      if (isFinite(critLow)) {
        ctx.beginPath();
        ctx.moveTo(toX(critLow), padT);
        ctx.lineTo(toX(critLow), padT + plotH);
        ctx.stroke();
      }
      if (isFinite(critHigh)) {
        ctx.beginPath();
        ctx.moveTo(toX(critHigh), padT);
        ctx.lineTo(toX(critHigh), padT + plotH);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Observed xBar marker
      const ox = toX(xBar);
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(ox, padT + 12);
      ctx.lineTo(ox, padT + plotH);
      ctx.stroke();
      ctx.fillStyle = pal.cyan;
      ctx.beginPath();
      ctx.arc(ox, padT + plotH, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '600 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`x̄=${xBar.toFixed(1)}`, ox, padT + 8);

      // Axis
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, padT + plotH);
      ctx.lineTo(w - padR, padT + plotH);
      ctx.stroke();

      ctx.fillStyle = pal.textMuted;
      ctx.font = '11px ui-monospace, monospace';
      const ticks = 6;
      for (let i = 0; i <= ticks; i++) {
        const xv = minX + ((maxX - minX) * i) / ticks;
        ctx.fillText(xv.toFixed(1), toX(xv), padT + plotH + 16);
      }

      // Legend
      ctx.textAlign = 'left';
      ctx.fillStyle = pal.accent;
      ctx.fillText('— H₀ (giả thuyết không)', padL + 6, padT + 14);
      ctx.fillStyle = pal.green;
      ctx.fillText('-- H₁ (thực tế)', padL + 175, padT + 14);
      ctx.fillStyle = pal.rose;
      ctx.fillText('■ Vùng bác bỏ (α)', padL + 295, padT + 14);
      ctx.fillStyle = pal.amber;
      ctx.fillText('■ Sai lầm loại II (β)', padL + 425, padT + 14);
    } else if (mode === 'ci') {
      const padL = 44;
      const padR = 24;
      const padT = 24;
      const padB = 34;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const minX = 82;
      const maxX = 118;
      const toX = (x: number) => padL + ((x - minX) / (maxX - minX)) * plotW;

      // True mu line
      const mx = toX(100);
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(mx, padT);
      ctx.lineTo(mx, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = pal.accent;
      ctx.font = '600 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('μ = 100 (thực)', mx, padT - 6);

      const rowH = plotH / ciSamples.length;
      ciSamples.forEach((s, idx) => {
        const y = padT + (idx + 0.5) * rowH;
        const x1 = Math.max(padL, toX(s.lo));
        const x2 = Math.min(w - padR, toX(s.hi));
        const xm = toX(s.mean);
        ctx.strokeStyle = s.contains ? pal.green : pal.rose;
        ctx.lineWidth = s.contains ? 1.8 : 2.5;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        ctx.fillStyle = s.contains ? pal.green : pal.rose;
        ctx.beginPath();
        ctx.arc(xm, y, 2.3, 0, Math.PI * 2);
        ctx.fill();
      });

      // X axis
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, padT + plotH);
      ctx.lineTo(w - padR, padT + plotH);
      ctx.stroke();

      ctx.fillStyle = pal.textMuted;
      ctx.font = '11px ui-monospace, monospace';
      for (let v = 85; v <= 115; v += 5) {
        ctx.fillText(String(v), toX(v), padT + plotH + 16);
      }
    } else {
      // Bayes 1000-dot grid (40 cols x 25 rows)
      const cols = 40;
      const rows = 25;
      const total = cols * rows;
      const tpN = Math.round(bayesStats.tp * total);
      const fnN = Math.round(bayesStats.fn * total);
      const fpN = Math.round(bayesStats.fp * total);
      const padX = 24;
      const padT = 32;
      const padB = 20;
      const cellW = (w - 2 * padX) / cols;
      const cellH = (h - padT - padB) / rows;
      const r = Math.max(2.5, Math.min(cellW, cellH) * 0.34);

      ctx.font = '600 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = pal.green;
      ctx.fillText(`● Dương tính thật TP (${tpN})`, padX, 18);
      ctx.fillStyle = pal.rose;
      ctx.fillText(`● Dương tính giả FP (${fpN})`, padX + 185, 18);
      ctx.fillStyle = pal.amber;
      ctx.fillText(`● Âm tính giả FN (${fnN})`, padX + 365, 18);
      ctx.fillStyle = pal.textMuted;
      ctx.fillText(`● Âm tính thật TN (${total - tpN - fnN - fpN})`, padX + 515, 18);

      for (let i = 0; i < total; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const cx = padX + (col + 0.5) * cellW;
        const cy = padT + (row + 0.5) * cellH;
        if (i < tpN) ctx.fillStyle = pal.green;
        else if (i < tpN + fnN) ctx.fillStyle = pal.amber;
        else if (i < tpN + fnN + fpN) ctx.fillStyle = pal.rose;
        else ctx.fillStyle = dark ? 'rgba(148,163,184,0.22)' : 'rgba(15,23,42,0.14)';

        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [dark, mode, hypStats, mu0, mu1, xBar, tail, ciSamples, bayesStats]);

  const ciHitCount = ciSamples.filter((s) => s.contains).length;

  return (
    <div className="space-y-4">
      {/* Mode switcher */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['hypothesis', '1. Kiểm định giả thuyết (α, β, Power)'],
            ['ci', '2. Khoảng tin cậy (40 mẫu lặp)'],
            ['bayes', '3. Định lý Bayes (Lưới 1.000 người)'],
          ] as [Mode, string][]
        ).map(([m, label]) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              mode === m
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Controls */}
        <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          {mode === 'hypothesis' && (
            <>
              <div className="flex gap-1.5">
                {(
                  [
                    ['two', '2 phía (≠)'],
                    ['right', 'Phải (>)'],
                    ['left', 'Trái (<)'],
                  ] as [Tail, string][]
                ).map(([t, lbl]) => (
                  <button
                    key={t}
                    onClick={() => setTail(t)}
                    className={`flex-1 py-1 rounded text-xs font-mono border cursor-pointer ${
                      tail === t
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                        : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <SliderControl label="Giả thuyết H₀: μ₀" value={mu0} min={80} max={120} step={1} onChange={setMu0} />
              <SliderControl label="Giá trị thực H₁: μ₁" value={mu1} min={80} max={125} step={1} onChange={setMu1} />
              <SliderControl label="Trung bình mẫu x̄" value={xBar} min={80} max={125} step={0.5} onChange={setXBar} />
              <SliderControl label="Độ lệch chuẩn σ" value={sigma} min={5} max={30} step={1} onChange={setSigma} />
              <SliderControl label="Cỡ mẫu n" value={n} min={4} max={144} step={4} onChange={setN} />
              <SliderControl
                label="Mức ý nghĩa α"
                value={alpha}
                min={0.01}
                max={0.15}
                step={0.01}
                formatValue={(v) => v.toFixed(2)}
                onChange={setAlpha}
              />
            </>
          )}

          {mode === 'ci' && (
            <>
              <div className="text-xs text-[var(--text-secondary)]">
                Mỗi lần sinh 40 mẫu ngẫu nhiên từ <MathTex tex="\mathcal{N}(100, 15^2)" /> và dựng khoảng tin cậy tương ứng.
              </div>
              <div className="flex gap-1.5">
                {([90, 95, 99] as (90 | 95 | 99)[]).map((lv) => (
                  <button
                    key={lv}
                    onClick={() => setCiLevel(lv)}
                    className={`flex-1 py-1.5 rounded text-xs font-mono border cursor-pointer ${
                      ciLevel === lv
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                        : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {lv}% CI
                  </button>
                ))}
              </div>
              <SliderControl label="Cỡ mẫu n" value={ciN} min={10} max={150} step={5} onChange={setCiN} />
              <button
                onClick={() => setCiSeed((s) => s + 1)}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Lấy 40 mẫu mới
              </button>
            </>
          )}

          {mode === 'bayes' && (
            <>
              <SliderControl
                label="Tỷ lệ nền P(D)"
                value={prevalence}
                min={0.005}
                max={0.3}
                step={0.005}
                formatValue={(v) => `${(v * 100).toFixed(1)}%`}
                onChange={setPrevalence}
              />
              <SliderControl
                label="Độ nhạy P(+|D)"
                value={sensitivity}
                min={0.5}
                max={0.995}
                step={0.005}
                formatValue={(v) => `${(v * 100).toFixed(1)}%`}
                onChange={setSensitivity}
              />
              <SliderControl
                label="Độ đặc hiệu P(−|¬D)"
                value={specificity}
                min={0.5}
                max={0.995}
                step={0.005}
                formatValue={(v) => `${(v * 100).toFixed(1)}%`}
                onChange={setSpecificity}
              />
              <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2.5 text-xs text-[var(--text-secondary)]">
                <MathTex
                  display
                  tex={`P(D\\mid +) = \\frac{P(+\\mid D)P(D)}{P(+\\mid D)P(D) + P(+\\mid \\neg D)P(\\neg D)}`}
                />
              </div>
            </>
          )}
        </div>

        {/* Canvas + Metrics */}
        <div className="lg:col-span-8 space-y-3">
          <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-base)]">
            <canvas ref={canvasRef} className="w-full block" style={{ height: 340 }} />
          </div>

          {mode === 'hypothesis' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label="Thống kê z" value={hypStats.zObs.toFixed(3)} sub={`SE = ${hypStats.se.toFixed(2)}`} />
              <MetricTile
                label="p-value"
                value={hypStats.pValue < 0.0001 ? '< 0.0001' : hypStats.pValue.toFixed(4)}
                tone={hypStats.reject ? 'amber' : 'green'}
                sub={hypStats.reject ? 'Bác bỏ H₀' : 'Chưa bác bỏ H₀'}
              />
              <MetricTile label="Sai lầm loại II (β)" value={`${(hypStats.beta * 100).toFixed(1)}%`} tone="amber" />
              <MetricTile label="Lực kiểm định (1−β)" value={`${(hypStats.power * 100).toFixed(1)}%`} tone="green" />
            </div>
          )}

          {mode === 'ci' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <MetricTile label="Mức tin cậy lý thuyết" value={`${ciLevel}%`} />
              <MetricTile
                label="Số khoảng chứa μ = 100"
                value={`${ciHitCount} / 40`}
                tone="green"
                sub={`${((ciHitCount / 40) * 100).toFixed(1)}% thực nghiệm`}
              />
              <MetricTile
                label="Bán kính sai số (ME)"
                value={`±${((ciLevel === 90 ? 1.645 : ciLevel === 95 ? 1.96 : 2.576) * (15 / Math.sqrt(ciN))).toFixed(2)}`}
                tone="cyan"
              />
            </div>
          )}

          {mode === 'bayes' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile
                label="Xác suất hậu nghiệm P(D|+)"
                value={`${(bayesStats.posterior * 100).toFixed(1)}%`}
                tone="green"
                sub="Thật sự mắc khi test (+)"
              />
              <MetricTile label="Tỷ lệ test (+)" value={`${(bayesStats.pPos * 100).toFixed(2)}%`} />
              <MetricTile label="Dương tính thật (TP)" value={`${Math.round(bayesStats.tp * 1000)} / 1000`} tone="cyan" />
              <MetricTile label="Dương tính giả (FP)" value={`${Math.round(bayesStats.fp * 1000)} / 1000`} tone="amber" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
