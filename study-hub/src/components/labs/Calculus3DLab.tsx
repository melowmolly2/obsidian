import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MathTex, MetricTile, SliderControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type SurfaceKey = 'paraboloid' | 'saddle' | 'ripple' | 'gaussian' | 'wave';

interface SurfaceDef {
  label: string;
  tex: string;
  f: (x: number, y: number) => number;
  zScale: number;
}

const SURFACES: Record<SurfaceKey, SurfaceDef> = {
  paraboloid: {
    label: 'Paraboloid',
    tex: 'f(x,y) = 0.25(x^2 + y^2)',
    f: (x, y) => 0.25 * (x * x + y * y) - 1.0,
    zScale: 0.7,
  },
  saddle: {
    label: 'Yên ngựa',
    tex: 'f(x,y) = 0.28(x^2 - y^2)',
    f: (x, y) => 0.28 * (x * x - y * y),
    zScale: 0.75,
  },
  ripple: {
    label: 'Sóng tròn',
    tex: 'f(x,y) = 2\\,\\frac{\\sin(1.8r)}{1.8r}',
    f: (x, y) => {
      const r = Math.hypot(x, y) * 1.8;
      return r < 1e-4 ? 2 : (2 * Math.sin(r)) / r;
    },
    zScale: 0.85,
  },
  gaussian: {
    label: 'Đồi đôi',
    tex: 'f(x,y) = 1.8e^{-(x-0.9)^2-y^2} - 1.5e^{-(x+0.9)^2-y^2}',
    f: (x, y) =>
      1.8 * Math.exp(-((x - 0.9) ** 2 + y * y)) - 1.5 * Math.exp(-((x + 0.9) ** 2 + y * y)),
    zScale: 0.85,
  },
  wave: {
    label: 'Giao thoa',
    tex: 'f(x,y) = 1.3\\sin(x)\\cos(y)',
    f: (x, y) => 1.3 * Math.sin(x) * Math.cos(y),
    zScale: 0.85,
  },
};

function heightColor(t: number, dark: boolean): string {
  // Smooth blue -> cyan -> emerald -> amber -> rose colormap
  const c = Math.max(0, Math.min(1, t));
  const hue = 225 - c * 215; // 225 (blue) to 10 (red-orange)
  const sat = dark ? 76 : 74;
  const light = dark ? 44 + c * 14 : 46 + c * 10;
  return `hsl(${hue.toFixed(0)}, ${sat}%, ${light.toFixed(0)}%)`;
}

export function Calculus3DLab({ dark }: { dark: boolean }) {
  const [surfKey, setSurfKey] = useState<SurfaceKey>('saddle');
  const [yaw, setYaw] = useState(0.68);
  const [pitch, setPitch] = useState(0.56);
  const [x0, setX0] = useState(0.8);
  const [y0, setY0] = useState(0.6);
  const [showTangent, setShowTangent] = useState(true);

  const canvas3DRef = useRef<HTMLCanvasElement>(null);
  const canvas2DRef = useRef<HTMLCanvasElement>(null);
  const dragging3D = useRef<{ active: boolean; lx: number; ly: number }>({ active: false, lx: 0, ly: 0 });
  const dragging2D = useRef(false);

  const surf = SURFACES[surfKey];
  const domain = 2.6;

  // Numerical partial derivatives at (x0, y0)
  const calc = useMemo(() => {
    const h = 1e-4;
    const z0 = surf.f(x0, y0);
    const fx = (surf.f(x0 + h, y0) - surf.f(x0 - h, y0)) / (2 * h);
    const fy = (surf.f(x0, y0 + h) - surf.f(x0, y0 - h)) / (2 * h);
    const gradMag = Math.hypot(fx, fy);
    return { z0, fx, fy, gradMag };
  }, [surf, x0, y0]);

  // Render 3D Surface
  useEffect(() => {
    const canvas = canvas3DRef.current;
    if (!canvas) return;
    const w = canvas.parentElement?.clientWidth || 440;
    const h = 360;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const scale = Math.min(w, h) * 0.165;
    const cx = w / 2;
    const cy = h * 0.54;

    const project = (x: number, y: number, z: number) => {
      const xr = x * cosY - y * sinY;
      const yr = x * sinY + y * cosY;
      const zs = z * surf.zScale;
      const yp = yr * cosP - zs * sinP;
      const zp = yr * sinP + zs * cosP;
      const persp = 9.5 / (9.5 - yp);
      return {
        sx: cx + xr * scale * persp,
        sy: cy - zp * scale * persp,
        depth: yp,
      };
    };

    // Build grid quads and painter-sort back-to-front
    const N = 26;
    const step = (domain * 2) / N;
    const pts: { x: number; y: number; z: number; sx: number; sy: number; depth: number }[][] = [];
    let zMin = Infinity;
    let zMax = -Infinity;

    for (let i = 0; i <= N; i++) {
      const row = [];
      const x = -domain + i * step;
      for (let j = 0; j <= N; j++) {
        const y = -domain + j * step;
        const z = surf.f(x, y);
        if (z < zMin) zMin = z;
        if (z > zMax) zMax = z;
        const p = project(x, y, z);
        row.push({ x, y, z, ...p });
      }
      pts.push(row);
    }

    const quads: {
      p0: (typeof pts)[0][0];
      p1: (typeof pts)[0][0];
      p2: (typeof pts)[0][0];
      p3: (typeof pts)[0][0];
      depth: number;
      zAvg: number;
    }[] = [];

    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const p0 = pts[i][j];
        const p1 = pts[i + 1][j];
        const p2 = pts[i + 1][j + 1];
        const p3 = pts[i][j + 1];
        quads.push({
          p0,
          p1,
          p2,
          p3,
          depth: (p0.depth + p1.depth + p2.depth + p3.depth) * 0.25,
          zAvg: (p0.z + p1.z + p2.z + p3.z) * 0.25,
        });
      }
    }
    quads.sort((a, b) => a.depth - b.depth);

    const zSpan = Math.max(0.1, zMax - zMin);
    ctx.lineWidth = 0.55;
    ctx.strokeStyle = dark ? 'rgba(10, 14, 20, 0.45)' : 'rgba(255, 255, 255, 0.45)';
    for (const q of quads) {
      const t = (q.zAvg - zMin) / zSpan;
      ctx.fillStyle = heightColor(t, dark);
      ctx.beginPath();
      ctx.moveTo(q.p0.sx, q.p0.sy);
      ctx.lineTo(q.p1.sx, q.p1.sy);
      ctx.lineTo(q.p2.sx, q.p2.sy);
      ctx.lineTo(q.p3.sx, q.p3.sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 3D Axes
    const o = project(0, 0, 0);
    const axX = project(domain * 1.15, 0, 0);
    const axY = project(0, domain * 1.15, 0);
    const axZ = project(0, 0, 2.2);
    ctx.lineWidth = 1.4;
    ctx.font = '11px JetBrains Mono, monospace';
    for (const [end, lbl, col] of [
      [axX, 'x', pal.rose],
      [axY, 'y', pal.green],
      [axZ, 'z', pal.accent],
    ] as const) {
      ctx.strokeStyle = col;
      ctx.beginPath();
      ctx.moveTo(o.sx, o.sy);
      ctx.lineTo(end.sx, end.sy);
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.fillText(lbl, end.sx + 4, end.sy);
    }

    // Tangent plane patch at (x0, y0)
    if (showTangent) {
      const r = 0.65;
      const corners = [
        [x0 - r, y0 - r],
        [x0 + r, y0 - r],
        [x0 + r, y0 + r],
        [x0 - r, y0 + r],
      ].map(([tx, ty]) => {
        const tz = calc.z0 + calc.fx * (tx - x0) + calc.fy * (ty - y0);
        return project(tx, ty, tz);
      });
      ctx.fillStyle = dark ? 'rgba(255, 255, 255, 0.22)' : 'rgba(15, 23, 42, 0.16)';
      ctx.strokeStyle = pal.amber;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      corners.forEach((c, i) => (i === 0 ? ctx.moveTo(c.sx, c.sy) : ctx.lineTo(c.sx, c.sy)));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Point (x0, y0, z0)
    const pt = project(x0, y0, calc.z0);
    ctx.beginPath();
    ctx.arc(pt.sx, pt.sy, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = pal.amber;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = pal.textMuted;
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText('Kéo chuột để xoay 3D', 10, 18);
  }, [surf, yaw, pitch, x0, y0, calc, showTangent, dark]);

  // Render 2D Contour Map + Gradient Vector
  useEffect(() => {
    const canvas = canvas2DRef.current;
    if (!canvas) return;
    const w = canvas.parentElement?.clientWidth || 320;
    const h = 360;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    // Sample contour field
    const cell = 6;
    const cols = Math.ceil(w / cell);
    const rows = Math.ceil(h / cell);
    let zMin = Infinity;
    let zMax = -Infinity;
    const grid: number[] = new Array(cols * rows);

    for (let r = 0; r < rows; r++) {
      const y = domain - ((r + 0.5) / rows) * (domain * 2);
      for (let c = 0; c < cols; c++) {
        const x = -domain + ((c + 0.5) / cols) * (domain * 2);
        const z = surf.f(x, y);
        grid[r * cols + c] = z;
        if (z < zMin) zMin = z;
        if (z > zMax) zMax = z;
      }
    }
    const zSpan = Math.max(0.1, zMax - zMin);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const z = grid[r * cols + c];
        const t = (z - zMin) / zSpan;
        ctx.fillStyle = heightColor(t, dark);
        ctx.globalAlpha = dark ? 0.35 : 0.28;
        ctx.fillRect(c * cell, r * cell, cell, cell);

        // Contour line bands
        const level = t * 12;
        if (Math.abs(level - Math.round(level)) < 0.08) {
          ctx.globalAlpha = 0.85;
          ctx.fillRect(c * cell, r * cell, cell, cell);
        }
      }
    }
    ctx.globalAlpha = 1;

    // Axes
    const toPx = (x: number) => ((x + domain) / (2 * domain)) * w;
    const toPy = (y: number) => ((domain - y) / (2 * domain)) * h;
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, toPy(0));
    ctx.lineTo(w, toPy(0));
    ctx.moveTo(toPx(0), 0);
    ctx.lineTo(toPx(0), h);
    ctx.stroke();

    // Point (x0, y0) & Gradient vector
    const px = toPx(x0);
    const py = toPy(y0);
    const gScale = 28;
    const gx = Math.max(-70, Math.min(70, calc.fx * gScale));
    const gy = Math.max(-70, Math.min(70, -calc.fy * gScale));

    ctx.strokeStyle = pal.amber;
    ctx.fillStyle = pal.amber;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + gx, py + gy);
    ctx.stroke();

    if (Math.hypot(gx, gy) > 4) {
      const ang = Math.atan2(gy, gx);
      ctx.beginPath();
      ctx.moveTo(px + gx, py + gy);
      ctx.lineTo(px + gx - 9 * Math.cos(ang - 0.45), py + gy - 9 * Math.sin(ang - 0.45));
      ctx.lineTo(px + gx - 9 * Math.cos(ang + 0.45), py + gy - 9 * Math.sin(ang + 0.45));
      ctx.closePath();
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fillStyle = pal.amber;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = pal.text;
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText('Đường đồng mức & ∇f (Click/kéo)', 10, 18);
  }, [surf, x0, y0, calc, dark]);

  const updatePointFrom2D = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvas2DRef.current!.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = 1 - ((e.clientY - rect.top) / rect.height) * 2;
    setX0(Math.max(-2.2, Math.min(2.2, nx * domain)));
    setY0(Math.max(-2.2, Math.min(2.2, ny * domain)));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(SURFACES) as SurfaceKey[]).map((k) => (
            <button
              key={k}
              onClick={() => setSurfKey(k)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
                surfKey === k
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              {SURFACES[k].label}
            </button>
          ))}
        </div>
        <div className="text-xs text-[var(--text-primary)]">
          <MathTex tex={surf.tex} />
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-3">
        <div className="lg:col-span-7 rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas
            ref={canvas3DRef}
            className="w-full block cursor-grab active:cursor-grabbing select-none"
            style={{ height: 360 }}
            onMouseDown={(e) => {
              dragging3D.current = { active: true, lx: e.clientX, ly: e.clientY };
            }}
            onMouseMove={(e) => {
              if (!dragging3D.current.active) return;
              const dx = e.clientX - dragging3D.current.lx;
              const dy = e.clientY - dragging3D.current.ly;
              dragging3D.current.lx = e.clientX;
              dragging3D.current.ly = e.clientY;
              setYaw((v) => v + dx * 0.012);
              setPitch((v) => Math.max(0.15, Math.min(1.45, v + dy * 0.01)));
            }}
            onMouseUp={() => (dragging3D.current.active = false)}
            onMouseLeave={() => (dragging3D.current.active = false)}
          />
        </div>

        <div className="lg:col-span-5 rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas
            ref={canvas2DRef}
            className="w-full block cursor-crosshair select-none"
            style={{ height: 360 }}
            onMouseDown={(e) => {
              dragging2D.current = true;
              updatePointFrom2D(e);
            }}
            onMouseMove={(e) => {
              if (dragging2D.current) updatePointFrom2D(e);
            }}
            onMouseUp={() => (dragging2D.current = false)}
            onMouseLeave={() => (dragging2D.current = false)}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <MetricTile label="Điểm (x₀, y₀, z₀)" value={`(${x0.toFixed(2)}, ${y0.toFixed(2)}, ${calc.z0.toFixed(2)})`} tone="accent" />
        <MetricTile label="Đạo hàm riêng f_x" value={calc.fx.toFixed(3)} tone="cyan" />
        <MetricTile label="Đạo hàm riêng f_y" value={calc.fy.toFixed(3)} tone="green" />
        <MetricTile label="Độ lớn |∇f|" value={calc.gradMag.toFixed(3)} sub="Vuông góc đường đồng mức" tone="amber" />
      </div>

      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="grid sm:grid-cols-2 gap-4 flex-1 min-w-[240px]">
          <SliderControl label="Tọa độ x₀" value={x0} min={-2.2} max={2.2} step={0.1} onChange={setX0} />
          <SliderControl label="Tọa độ y₀" value={y0} min={-2.2} max={2.2} step={0.1} onChange={setY0} />
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={showTangent}
              onChange={(e) => setShowTangent(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            Mặt phẳng tiếp diện
          </label>
          <button
            onClick={() => {
              setYaw(0.68);
              setPitch(0.56);
              setX0(0.8);
              setY0(0.6);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset góc
          </button>
        </div>
      </div>
    </div>
  );
}
