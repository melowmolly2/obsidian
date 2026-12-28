import { useEffect, useRef, useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  MathTex,
  MetricTile,
  SliderControl,
  getCanvasPalette,
  setupHiDPICanvas,
} from './labUtils';

type Mode = 'ode' | 'vector';

const ODES = [
  { id: 'linear', label: "y' = x − y", tex: "y' = x - y", fn: (x: number, y: number) => x - y },
  { id: 'logistic', label: "y' = y(1 − y/3)", tex: "y' = y\\left(1 - \\frac{y}{3}\\right)", fn: (_x: number, y: number) => y * (1 - y / 3) },
  { id: 'circle', label: "y' = −x / y", tex: "y' = -\\frac{x}{y}", fn: (x: number, y: number) => (Math.abs(y) < 0.05 ? 0 : -x / y) },
  { id: 'sin', label: "y' = sin(x) − 0.2y", tex: "y' = \\sin(x) - 0.2y", fn: (x: number, y: number) => Math.sin(x) - 0.2 * y },
];

const VFIELDS = [
  {
    id: 'vortex',
    label: 'Xoáy (−y, x)',
    tex: '\\vec{F} = (-y,\\, x)',
    P: (_x: number, y: number) => -y,
    Q: (x: number, _y: number) => x,
    div: () => 0,
    curl: () => 2,
  },
  {
    id: 'source',
    label: 'Nguồn (x, y)',
    tex: '\\vec{F} = (x,\\, y)',
    P: (x: number) => x,
    Q: (_x: number, y: number) => y,
    div: () => 2,
    curl: () => 0,
  },
  {
    id: 'saddle',
    label: 'Yên ngựa (x, −y)',
    tex: '\\vec{F} = (x,\\, -y)',
    P: (x: number) => x,
    Q: (_x: number, y: number) => -y,
    div: () => 0,
    curl: () => 0,
  },
  {
    id: 'sinkspiral',
    label: 'Xoáy hút (−x−y, x−y)',
    tex: '\\vec{F} = (-x-y,\\, x-y)',
    P: (x: number, y: number) => -x - y,
    Q: (x: number, y: number) => x - y,
    div: () => -2,
    curl: () => 2,
  },
];

export function ODEVectorFieldLab({ dark }: { dark: boolean }) {
  const [mode, setMode] = useState<Mode>('ode');
  const [odeIdx, setOdeIdx] = useState(0);
  const [vfIdx, setVfIdx] = useState(0);
  const [stepH, setStepH] = useState(0.25);
  const [seeds, setSeeds] = useState<{ x: number; y: number }[]>([
    { x: -2, y: 1.5 },
    { x: 0, y: 0.5 },
  ]);
  const [probe, setProbe] = useState<{ x: number; y: number }>({ x: 1, y: 1 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const range = 4;

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const x = ((px / rect.width) * 2 - 1) * range;
    const y = (1 - (py / rect.height) * 2) * range;
    setProbe({ x, y });
    setSeeds((prev) => [...prev.slice(-5), { x, y }]);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || 640);
    const h = 360;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const toX = (x: number) => ((x + range) / (2 * range)) * w;
    const toY = (y: number) => ((range - y) / (2 * range)) * h;

    // Grid & axes
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let i = -range; i <= range; i++) {
      ctx.beginPath();
      ctx.moveTo(toX(i), 0);
      ctx.lineTo(toX(i), h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, toY(i));
      ctx.lineTo(w, toY(i));
      ctx.stroke();
    }
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(w, toY(0));
    ctx.moveTo(toX(0), 0);
    ctx.lineTo(toX(0), h);
    ctx.stroke();

    if (mode === 'ode') {
      const ode = ODES[odeIdx];
      // Slope field segments
      ctx.strokeStyle = dark ? 'rgba(148,163,184,0.38)' : 'rgba(15,23,42,0.28)';
      ctx.lineWidth = 1.2;
      const nGrid = 19;
      for (let ix = 0; ix < nGrid; ix++) {
        for (let iy = 0; iy < nGrid; iy++) {
          const x = -range + ((2 * range) * (ix + 0.5)) / nGrid;
          const y = -range + ((2 * range) * (iy + 0.5)) / nGrid;
          const slope = ode.fn(x, y);
          const ang = Math.atan(slope);
          const len = 9;
          const cx = toX(x);
          const cy = toY(y);
          ctx.beginPath();
          ctx.moveTo(cx - Math.cos(ang) * len, cy + Math.sin(ang) * len);
          ctx.lineTo(cx + Math.cos(ang) * len, cy - Math.sin(ang) * len);
          ctx.stroke();
        }
      }

      // Draw RK4 (solid cyan) and Euler (dashed amber) from each seed
      const traceCurve = (x0: number, y0: number, dir: number, method: 'rk4' | 'euler') => {
        const dt = (method === 'rk4' ? 0.05 : stepH) * dir;
        let x = x0;
        let y = y0;
        const pts: { x: number; y: number }[] = [{ x, y }];
        for (let i = 0; i < 200; i++) {
          if (Math.abs(x) > range + 0.5 || Math.abs(y) > range + 1) break;
          if (method === 'euler') {
            y += dt * ode.fn(x, y);
            x += dt;
          } else {
            const k1 = ode.fn(x, y);
            const k2 = ode.fn(x + dt / 2, y + (dt * k1) / 2);
            const k3 = ode.fn(x + dt / 2, y + (dt * k2) / 2);
            const k4 = ode.fn(x + dt, y + dt * k3);
            y += (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
            x += dt;
          }
          if (!Number.isFinite(y)) break;
          pts.push({ x, y });
        }
        return pts;
      };

      seeds.forEach((s) => {
        // RK4 both directions
        ctx.strokeStyle = pal.cyan;
        ctx.lineWidth = 2.2;
        [-1, 1].forEach((dir) => {
          const pts = traceCurve(s.x, s.y, dir, 'rk4');
          ctx.beginPath();
          pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(toX(p.x), toY(p.y)) : ctx.lineTo(toX(p.x), toY(p.y))));
          ctx.stroke();
        });

        // Euler forward
        ctx.strokeStyle = pal.amber;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 4]);
        const ePts = traceCurve(s.x, s.y, 1, 'euler');
        ctx.beginPath();
        ePts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(toX(p.x), toY(p.y)) : ctx.lineTo(toX(p.x), toY(p.y))));
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.rose;
        ctx.beginPath();
        ctx.arc(toX(s.x), toY(s.y), 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      const vf = VFIELDS[vfIdx];
      const nGrid = 15;
      for (let ix = 0; ix < nGrid; ix++) {
        for (let iy = 0; iy < nGrid; iy++) {
          const x = -range + ((2 * range) * (ix + 0.5)) / nGrid;
          const y = -range + ((2 * range) * (iy + 0.5)) / nGrid;
          const vx = vf.P(x, y);
          const vy = vf.Q(x, y);
          const mag = Math.hypot(vx, vy);
          if (mag < 1e-4) continue;
          const scale = Math.min(18, 5 + mag * 3.5);
          const ux = (vx / mag) * scale;
          const uy = (vy / mag) * scale;
          const cx = toX(x);
          const cy = toY(y);
          const ex = cx + ux;
          const ey = cy - uy;

          ctx.strokeStyle = pal.accent;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(ex, ey);
          ctx.stroke();

          // Arrow head
          const ang = Math.atan2(ey - cy, ex - cx);
          ctx.beginPath();
          ctx.moveTo(ex, ey);
          ctx.lineTo(ex - 5 * Math.cos(ang - 0.5), ey - 5 * Math.sin(ang - 0.5));
          ctx.moveTo(ex, ey);
          ctx.lineTo(ex - 5 * Math.cos(ang + 0.5), ey - 5 * Math.sin(ang + 0.5));
          ctx.stroke();
        }
      }

      // Streamlines from seeds
      seeds.forEach((s) => {
        let x = s.x;
        let y = s.y;
        ctx.strokeStyle = pal.green;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(toX(x), toY(y));
        for (let i = 0; i < 160; i++) {
          const vx = vf.P(x, y);
          const vy = vf.Q(x, y);
          x += vx * 0.03;
          y += vy * 0.03;
          if (Math.abs(x) > range + 1 || Math.abs(y) > range + 1) break;
          ctx.lineTo(toX(x), toY(y));
        }
        ctx.stroke();
        ctx.fillStyle = pal.amber;
        ctx.beginPath();
        ctx.arc(toX(s.x), toY(s.y), 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }, [dark, mode, odeIdx, vfIdx, stepH, seeds]);

  const curVf = VFIELDS[vfIdx];
  const curOde = ODES[odeIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          {(
            [
              ['ode', '1. Trường hướng PTVP cấp 1 (Euler vs RK4)'],
              ['vector', '2. Trường vector 2D (div & curl)'],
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
        <button
          onClick={() => setSeeds([])}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" /> Xóa đường cong
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            {mode === 'ode' ? 'Chọn phương trình vi phân:' : 'Chọn trường vector 2D:'}
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {(mode === 'ode' ? ODES : VFIELDS).map((item, idx) => (
              <button
                key={item.id}
                onClick={() => (mode === 'ode' ? setOdeIdx(idx) : setVfIdx(idx))}
                className={`px-3 py-2 rounded text-left text-xs font-mono border cursor-pointer ${
                  (mode === 'ode' ? odeIdx : vfIdx) === idx
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {mode === 'ode' && (
            <SliderControl
              label="Bước nhảy Euler h"
              value={stepH}
              min={0.05}
              max={0.8}
              step={0.05}
              formatValue={(v) => v.toFixed(2)}
              onChange={setStepH}
            />
          )}

          <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2.5 text-xs text-[var(--text-secondary)] space-y-1">
            <MathTex display tex={mode === 'ode' ? curOde.tex : curVf.tex} />
            <div className="text-[11px] text-[var(--text-muted)]">
              Click bất kỳ vị trí nào trên đồ thị để thả điểm khởi đầu (x₀, y₀).
              {mode === 'ode' && ' Nét liền xanh = RK4 chính xác; nét đứt vàng = Euler.'}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-3">
          <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-base)]">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="w-full block cursor-crosshair"
              style={{ height: 360 }}
            />
          </div>

          {mode === 'ode' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <MetricTile label="Điểm vừa thả (x₀, y₀)" value={`(${probe.x.toFixed(2)}, ${probe.y.toFixed(2)})`} />
              <MetricTile label="Độ dốc y'(x₀, y₀)" value={curOde.fn(probe.x, probe.y).toFixed(2)} tone="cyan" />
              <MetricTile label="Số đường nghiệm" value={String(seeds.length)} tone="green" />
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <MetricTile
                label="Độ phân kỳ div F = ∂P/∂x + ∂Q/∂y"
                value={String(curVf.div())}
                tone={curVf.div() > 0 ? 'green' : curVf.div() < 0 ? 'amber' : 'default'}
              />
              <MetricTile
                label="Độ xoáy curl F = ∂Q/∂x − ∂P/∂y"
                value={String(curVf.curl())}
                tone="cyan"
              />
              <MetricTile
                label="Tính bảo toàn"
                value={curVf.curl() === 0 ? 'Trường bảo toàn' : 'Không bảo toàn'}
                tone={curVf.curl() === 0 ? 'green' : 'amber'}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
