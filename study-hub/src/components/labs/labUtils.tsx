import { useMemo } from 'react';
import katex from 'katex';

export interface CanvasPalette {
  bg: string;
  bgAlt: string;
  grid: string;
  axis: string;
  text: string;
  textMuted: string;
  accent: string;
  cyan: string;
  green: string;
  amber: string;
  rose: string;
  purple: string;
}

export function getCanvasPalette(dark: boolean): CanvasPalette {
  if (dark) {
    return {
      bg: '#0c1119',
      bgAlt: '#111827',
      grid: 'rgba(148, 163, 184, 0.12)',
      axis: 'rgba(148, 163, 184, 0.45)',
      text: '#e6edf3',
      textMuted: '#8b9eb3',
      accent: '#58a6ff',
      cyan: '#56d4dd',
      green: '#3fb950',
      amber: '#e3b341',
      rose: '#f85149',
      purple: '#b392f0',
    };
  }
  return {
    bg: '#ffffff',
    bgAlt: '#f6f8fb',
    grid: 'rgba(15, 23, 42, 0.08)',
    axis: 'rgba(15, 23, 42, 0.42)',
    text: '#0f172a',
    textMuted: '#516277',
    accent: '#0969da',
    cyan: '#0b7a85',
    green: '#1a7f37',
    amber: '#b45309',
    rose: '#cf222e',
    purple: '#6639ba',
  };
}

export function setupHiDPICanvas(
  canvas: HTMLCanvasElement,
  cssWidth: number,
  cssHeight: number
): CanvasRenderingContext2D | null {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(cssWidth));
  const h = Math.max(1, Math.round(cssHeight));
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function MathTex({
  tex,
  display = false,
  className = '',
}: {
  tex: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function SliderControl({
  label,
  value,
  min,
  max,
  step = 0.1,
  unit = '',
  formatValue,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  formatValue?: (v: number) => string;
  onChange: (v: number) => void;
}) {
  const display = formatValue ? formatValue(value) : Number(value.toFixed(3)).toString();
  return (
    <label className="block space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[var(--text-secondary)] font-medium">{label}</span>
        <span className="font-mono text-[var(--accent)] font-semibold">
          {display}
          {unit ? ` ${unit}` : ''}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-[var(--accent)] cursor-pointer h-1.5 rounded-lg"
      />
    </label>
  );
}

export function SpeedControl({
  value,
  onChange,
  options = [0.25, 0.5, 1, 2],
  label = 'Tốc độ',
}: {
  value: number;
  onChange: (v: number) => void;
  options?: number[];
  label?: string;
}) {
  return (
    <div className="inline-flex items-center gap-1.5 flex-wrap">
      {label && <span className="text-[11px] font-mono text-[var(--text-muted)]">{label}:</span>}
      <div className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] p-0.5">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer transition-colors ${
              value === opt
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {opt}×
          </button>
        ))}
      </div>
    </div>
  );
}

export function MetricTile({
  label,
  value,
  sub,
  tone = 'accent',
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: 'accent' | 'cyan' | 'green' | 'amber' | 'default';
}) {
  const toneClass =
    tone === 'cyan'
      ? 'text-[var(--cyan)]'
      : tone === 'green'
        ? 'text-[var(--green)]'
        : tone === 'amber'
          ? 'text-[var(--amber)]'
          : tone === 'accent'
            ? 'text-[var(--accent)]'
            : 'text-[var(--text-primary)]';

  return (
    <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 py-2">
      <div className="text-[11px] text-[var(--text-muted)] font-mono truncate">{label}</div>
      <div className={`font-mono text-sm sm:text-base font-bold mt-0.5 ${toneClass}`}>{value}</div>
      {sub && <div className="text-[10px] text-[var(--text-muted)] mt-0.5 truncate">{sub}</div>}
    </div>
  );
}

/* ---------- Statistical Math Helpers ---------- */

export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

export function normalPDF(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

export function normalCDF(x: number, mu: number, sigma: number): number {
  return 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));
}

export function logGamma(z: number): number {
  const g = 7;
  const p = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const zm = z - 1;
  let x = p[0];
  for (let i = 1; i < g + 2; i++) {
    x += p[i] / (zm + i);
  }
  const t = zm + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zm + 0.5) * Math.log(t) - t + Math.log(x);
}

export function studentTPDF(x: number, df: number): number {
  const coeff = Math.exp(logGamma((df + 1) / 2) - logGamma(df / 2)) / Math.sqrt(df * Math.PI);
  return coeff * Math.pow(1 + (x * x) / df, -(df + 1) / 2);
}

export function integrateSimpson(fn: (x: number) => number, a: number, b: number, steps = 200): number {
  if (a === b) return 0;
  const sign = a > b ? -1 : 1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const n = steps % 2 === 0 ? steps : steps + 1;
  const h = (hi - lo) / n;
  let sum = fn(lo) + fn(hi);
  for (let i = 1; i < n; i++) {
    sum += (i % 2 === 0 ? 2 : 4) * fn(lo + i * h);
  }
  return sign * (h / 3) * sum;
}

export function binomialPMF(k: number, n: number, p: number): number {
  if (k < 0 || k > n) return 0;
  if (p === 0) return k === 0 ? 1 : 0;
  if (p === 1) return k === n ? 1 : 0;
  const logComb = logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
  return Math.exp(logComb + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

export function poissonPMF(k: number, lam: number): number {
  if (k < 0) return 0;
  return Math.exp(k * Math.log(lam) - lam - logGamma(k + 1));
}
