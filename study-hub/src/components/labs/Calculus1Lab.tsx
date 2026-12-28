import { useEffect, useMemo, useRef, useState } from 'react';
import { MathTex, MetricTile, SliderControl, getCanvasPalette, integrateSimpson, setupHiDPICanvas } from './labUtils';

type TaylorFnKey = 'sin' | 'cos' | 'exp' | 'ln1p';
type RiemannFnKey = 'quad' | 'sin' | 'gauss' | 'sqrt';
type RiemannMethod = 'left' | 'right' | 'mid' | 'trap';

function factorial(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

const TAYLOR_FNS: Record<
  TaylorFnKey,
  {
    label: string;
    tex: string;
    f: (x: number) => number;
    deriv: (k: number, x0: number) => number;
    xMin: number;
    xMax: number;
    yRange: number;
  }
> = {
  sin: {
    label: 'sin(x)',
    tex: 'f(x) = \\sin x',
    f: Math.sin,
    deriv: (k, x0) => {
      const m = k % 4;
      if (m === 0) return Math.sin(x0);
      if (m === 1) return Math.cos(x0);
      if (m === 2) return -Math.sin(x0);
      return -Math.cos(x0);
    },
    xMin: -6.5,
    xMax: 6.5,
    yRange: 2.5,
  },
  cos: {
    label: 'cos(x)',
    tex: 'f(x) = \\cos x',
    f: Math.cos,
    deriv: (k, x0) => {
      const m = k % 4;
      if (m === 0) return Math.cos(x0);
      if (m === 1) return -Math.sin(x0);
      if (m === 2) return -Math.cos(x0);
      return Math.sin(x0);
    },
    xMin: -6.5,
    xMax: 6.5,
    yRange: 2.5,
  },
  exp: {
    label: 'e^x',
    tex: 'f(x) = e^x',
    f: Math.exp,
    deriv: (_k, x0) => Math.exp(x0),
    xMin: -3.5,
    xMax: 3.5,
    yRange: 8,
  },
  ln1p: {
    label: 'ln(1+x)',
    tex: 'f(x) = \\ln(1+x)',
    f: (x) => (x > -0.99 ? Math.log(1 + x) : NaN),
    deriv: (k, x0) => {
      if (k === 0) return Math.log(1 + x0);
      return ((k % 2 === 1 ? 1 : -1) * factorial(k - 1)) / Math.pow(1 + x0, k);
    },
    xMin: -0.95,
    xMax: 2.5,
    yRange: 2.5,
  },
};

const RIEMANN_FNS: Record<RiemannFnKey, { label: string; tex: string; f: (x: number) => number; a: number; b: number }> = {
  quad: { label: '0.25x² + 0.5', tex: 'f(x) = 0.25x^2 + 0.5', f: (x) => 0.25 * x * x + 0.5, a: 0, b: 4 },
  sin: { label: 'sin(x) + 1.3', tex: 'f(x) = \\sin x + 1.3', f: (x) => Math.sin(x) + 1.3, a: 0, b: 6 },
  gauss: { label: '2e^(-x²/2)', tex: 'f(x) = 2e^{-x^2/2}', f: (x) => 2 * Math.exp(-0.5 * x * x), a: -2.5, b: 2.5 },
  sqrt: { label: '√x', tex: 'f(x) = \\sqrt{x}', f: (x) => Math.sqrt(Math.max(0, x)), a: 0, b: 4 },
};

export function Calculus1Lab({ dark }: { dark: boolean }) {
  const [mode, setMode] = useState<'taylor' | 'riemann'>('taylor');

  // Taylor state
  const [tFn, setTFn] = useState<TaylorFnKey>('sin');
  const [degree, setDegree] = useState(5);
  const [x0, setX0] = useState(0);

  // Riemann state
  const [rFn, setRFn] = useState<RiemannFnKey>('sin');
  const [partitions, setPartitions] = useState(10);
  const [method, setMethod] = useState<RiemannMethod>('mid');

  const taylorCanvasRef = useRef<HTMLCanvasElement>(null);
  const riemannCanvasRef = useRef<HTMLCanvasElement>(null);

  const taylorDef = TAYLOR_FNS[tFn];

  const evalTaylor = (x: number) => {
    let sum = 0;
    for (let k = 0; k <= degree; k++) {
      sum += (taylorDef.deriv(k, x0) / factorial(k)) * Math.pow(x - x0, k);
    }
    return sum;
  };

  const taylorErr = useMemo(() => {
    let maxE = 0;
    const lo = Math.max(taylorDef.xMin + 0.1, x0 - 1.5);
    const hi = Math.min(taylorDef.xMax - 0.1, x0 + 1.5);
    for (let i = 0; i <= 100; i++) {
      const x = lo + (i / 100) * (hi - lo);
      const yTrue = taylorDef.f(x);
      let yApprox = 0;
      for (let k = 0; k <= degree; k++) {
        yApprox += (taylorDef.deriv(k, x0) / factorial(k)) * Math.pow(x - x0, k);
      }
      if (Number.isFinite(yTrue)) maxE = Math.max(maxE, Math.abs(yTrue - yApprox));
    }
    return maxE;
  }, [taylorDef, degree, x0]);

  useEffect(() => {
    if (mode !== 'taylor') return;
    const canvas = taylorCanvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 680;
    const height = 350;
    const ctx = setupHiDPICanvas(canvas, width, height);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const pad = { l: 44, r: 20, t: 20, b: 32 };
    const pw = width - pad.l - pad.r;
    const ph = height - pad.t - pad.b;
    const { xMin, xMax, yRange } = taylorDef;
    const yMin = -yRange;
    const yMax = yRange;

    const toX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
    const toY = (y: number) => pad.t + ((yMax - y) / (yMax - yMin)) * ph;

    // Grid & axes
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 8; i++) {
      const gx = pad.l + (i / 8) * pw;
      ctx.beginPath();
      ctx.moveTo(gx, pad.t);
      ctx.lineTo(gx, pad.t + ph);
      ctx.stroke();
    }
    ctx.strokeStyle = pal.axis;
    if (0 >= xMin && 0 <= xMax) {
      ctx.beginPath();
      ctx.moveTo(toX(0), pad.t);
      ctx.lineTo(toX(0), pad.t + ph);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(pad.l, toY(0));
    ctx.lineTo(pad.l + pw, toY(0));
    ctx.stroke();

    // True f(x)
    ctx.strokeStyle = pal.textMuted;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= 300; i++) {
      const x = xMin + (i / 300) * (xMax - xMin);
      const y = taylorDef.f(x);
      if (!Number.isFinite(y) || y < yMin * 2 || y > yMax * 2) {
        started = false;
        continue;
      }
      if (!started) {
        ctx.moveTo(toX(x), toY(y));
        started = true;
      } else ctx.lineTo(toX(x), toY(y));
    }
    ctx.stroke();

    // Taylor T_n(x)
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    started = false;
    for (let i = 0; i <= 300; i++) {
      const x = xMin + (i / 300) * (xMax - xMin);
      const y = evalTaylor(x);
      if (!Number.isFinite(y) || y < yMin * 2 || y > yMax * 2) {
        started = false;
        continue;
      }
      if (!started) {
        ctx.moveTo(toX(x), toY(y));
        started = true;
      } else ctx.lineTo(toX(x), toY(y));
    }
    ctx.stroke();

    // Expansion center x0
    const y0 = taylorDef.f(x0);
    if (Number.isFinite(y0)) {
      ctx.beginPath();
      ctx.arc(toX(x0), toY(y0), 5.5, 0, Math.PI * 2);
      ctx.fillStyle = pal.amber;
      ctx.fill();
      ctx.strokeStyle = pal.bg;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Legend
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillStyle = pal.textMuted;
    ctx.fillText(`f(x) = ${taylorDef.label}`, pad.l + 8, pad.t + 16);
    ctx.fillStyle = pal.accent;
    ctx.fillText(`T_${degree}(x) tại x₀ = ${x0.toFixed(1)}`, pad.l + 8, pad.t + 32);
  }, [mode, tFn, degree, x0, dark, taylorDef]);

  // Riemann stats & canvas
  const rDef = RIEMANN_FNS[rFn];
  const riemannStats = useMemo(() => {
    const { f, a, b } = rDef;
    const dx = (b - a) / partitions;
    let approx = 0;
    for (let i = 0; i < partitions; i++) {
      const xL = a + i * dx;
      const xR = xL + dx;
      if (method === 'left') approx += f(xL) * dx;
      else if (method === 'right') approx += f(xR) * dx;
      else if (method === 'mid') approx += f((xL + xR) / 2) * dx;
      else approx += ((f(xL) + f(xR)) / 2) * dx;
    }
    const exact = integrateSimpson(f, a, b, 300);
    return { approx, exact, err: Math.abs(approx - exact), dx };
  }, [rDef, partitions, method]);

  useEffect(() => {
    if (mode !== 'riemann') return;
    const canvas = riemannCanvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 680;
    const height = 350;
    const ctx = setupHiDPICanvas(canvas, width, height);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const pad = { l: 44, r: 20, t: 20, b: 32 };
    const pw = width - pad.l - pad.r;
    const ph = height - pad.t - pad.b;
    const { f, a, b } = rDef;

    let yMax = 0.5;
    for (let i = 0; i <= 200; i++) {
      const v = f(a + (i / 200) * (b - a));
      if (v > yMax) yMax = v;
    }
    yMax *= 1.18;

    const toX = (x: number) => pad.l + ((x - a) / (b - a)) * pw;
    const toY = (y: number) => pad.t + ph - (y / yMax) * ph;

    // Axes
    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(pad.l + pw, pad.t + ph);
    ctx.stroke();

    // Draw rectangles or trapezoids
    const dx = (b - a) / partitions;
    ctx.fillStyle = dark ? 'rgba(88, 166, 255, 0.28)' : 'rgba(9, 105, 218, 0.22)';
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1.2;

    for (let i = 0; i < partitions; i++) {
      const xL = a + i * dx;
      const xR = xL + dx;
      const pxL = toX(xL);
      const pxR = toX(xR);
      const baseY = toY(0);

      if (method === 'trap') {
        ctx.beginPath();
        ctx.moveTo(pxL, baseY);
        ctx.lineTo(pxL, toY(f(xL)));
        ctx.lineTo(pxR, toY(f(xR)));
        ctx.lineTo(pxR, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        const sampleX = method === 'left' ? xL : method === 'right' ? xR : (xL + xR) / 2;
        const yTop = toY(f(sampleX));
        ctx.fillRect(pxL, yTop, pxR - pxL, baseY - yTop);
        ctx.strokeRect(pxL, yTop, pxR - pxL, baseY - yTop);
      }
    }

    // Curve f(x)
    ctx.strokeStyle = pal.amber;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
      const x = a + (i / 260) * (b - a);
      const px = toX(x);
      const py = toY(f(x));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // X labels
    ctx.fillStyle = pal.textMuted;
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 5; i++) {
      const x = a + (i / 5) * (b - a);
      ctx.fillText(x.toFixed(1), toX(x), pad.t + ph + 18);
    }
  }, [mode, rDef, partitions, method, dark]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] p-1">
          <button
            onClick={() => setMode('taylor')}
            className={`px-3 py-1.5 rounded text-xs font-mono cursor-pointer ${
              mode === 'taylor'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            1. Khai triển Taylor / Maclaurin
          </button>
          <button
            onClick={() => setMode('riemann')}
            className={`px-3 py-1.5 rounded text-xs font-mono cursor-pointer ${
              mode === 'riemann'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            2. Tổng Riemann & Hình thang
          </button>
        </div>

        <MathTex
          tex={
            mode === 'taylor'
              ? `T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k`
              : `\\int_{${rDef.a}}^{${rDef.b}} f(x)\\,dx \\approx \\sum_{i=1}^{N} f(x_i^*)\\Delta x`
          }
        />
      </div>

      {mode === 'taylor' ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={taylorCanvasRef} className="w-full block" style={{ height: 350 }} />
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <MetricTile label="Bậc đa thức n" value={String(degree)} tone="accent" />
              <MetricTile label="Tâm khai triển x₀" value={x0.toFixed(1)} tone="cyan" />
              <MetricTile label="Sai số lớn nhất (±1.5 quanh x₀)" value={taylorErr < 0.0001 ? taylorErr.toExponential(2) : taylorErr.toFixed(4)} tone="amber" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(TAYLOR_FNS) as TaylorFnKey[]).map((k) => (
                <button
                  key={k}
                  onClick={() => {
                    setTFn(k);
                    setX0(0);
                  }}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                    tFn === k
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {TAYLOR_FNS[k].label}
                </button>
              ))}
            </div>

            <SliderControl label="Bậc khai triển n" value={degree} min={0} max={11} step={1} onChange={setDegree} />
            <SliderControl
              label="Tâm khai triển x₀"
              value={x0}
              min={tFn === 'ln1p' ? -0.5 : -2.5}
              max={tFn === 'ln1p' ? 1.5 : 2.5}
              step={0.1}
              onChange={setX0}
            />

            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
              Với <MathTex tex="\ln(1+x)" />, bán kính hội tụ quanh <MathTex tex="x_0 = 0" /> là <MathTex tex="R = 1" /> — dù tăng bậc <MathTex tex="n" /> lên cao, đa thức vẫn phân kỳ mạnh khi <MathTex tex="x > 1" />.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={riemannCanvasRef} className="w-full block" style={{ height: 350 }} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label="Tổng xấp xỉ" value={riemannStats.approx.toFixed(5)} tone="accent" />
              <MetricTile label="Tích phân chính xác" value={riemannStats.exact.toFixed(5)} tone="green" />
              <MetricTile label="Sai số tuyệt đối" value={riemannStats.err.toFixed(5)} tone="amber" />
              <MetricTile label="Độ rộng Δx" value={riemannStats.dx.toFixed(3)} sub={`N = ${partitions}`} tone="cyan" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(RIEMANN_FNS) as RiemannFnKey[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setRFn(k)}
                  className={`px-2 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                    rFn === k
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {RIEMANN_FNS[k].label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
              {(
                [
                  ['left', 'Riemann Trái'],
                  ['right', 'Riemann Phải'],
                  ['mid', 'Điểm giữa'],
                  ['trap', 'Hình thang'],
                ] as [RiemannMethod, string][]
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  onClick={() => setMethod(m)}
                  className={`px-2 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                    method === m
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <SliderControl label="Số khoảng chia N" value={partitions} min={2} max={60} step={1} onChange={setPartitions} />
          </div>
        </div>
      )}
    </div>
  );
}
