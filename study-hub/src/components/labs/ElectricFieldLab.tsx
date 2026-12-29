import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Plus, Minus, Sparkles } from 'lucide-react';
import { MathTex, MetricTile, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

interface Charge {
  x: number; // normalized [0, 1]
  y: number;
  q: number; // microcoulombs (+1 or -1 etc.)
}

interface TestParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  trail: { x: number; y: number }[];
}

const PRESETS: Record<string, Charge[]> = {
  dipole: [
    { x: 0.34, y: 0.5, q: 2 },
    { x: 0.66, y: 0.5, q: -2 },
  ],
  same: [
    { x: 0.34, y: 0.5, q: 2 },
    { x: 0.66, y: 0.5, q: 2 },
  ],
  quadrupole: [
    { x: 0.35, y: 0.32, q: 2 },
    { x: 0.65, y: 0.32, q: -2 },
    { x: 0.35, y: 0.68, q: -2 },
    { x: 0.65, y: 0.68, q: 2 },
  ],
  capacitor: [
    { x: 0.3, y: 0.28, q: 1.5 },
    { x: 0.3, y: 0.42, q: 1.5 },
    { x: 0.3, y: 0.58, q: 1.5 },
    { x: 0.3, y: 0.72, q: 1.5 },
    { x: 0.7, y: 0.28, q: -1.5 },
    { x: 0.7, y: 0.42, q: -1.5 },
    { x: 0.7, y: 0.58, q: -1.5 },
    { x: 0.7, y: 0.72, q: -1.5 },
  ],
};

function computeField(x: number, y: number, charges: Charge[]) {
  let ex = 0;
  let ey = 0;
  let v = 0;
  const soft = 0.0005;
  for (const c of charges) {
    const dx = x - c.x;
    const dy = y - c.y;
    const r2 = dx * dx + dy * dy + soft;
    const r = Math.sqrt(r2);
    const e = c.q / r2;
    ex += (e * dx) / r;
    ey += (e * dy) / r;
    v += c.q / r;
  }
  return { ex, ey, v, mag: Math.hypot(ex, ey) };
}

export function ElectricFieldLab({ dark }: { dark: boolean }) {
  const [charges, setCharges] = useState<Charge[]>(PRESETS.dipole);
  const [placeSign, setPlaceSign] = useState<1 | -1>(1);
  const [showVectors, setShowVectors] = useState(true);
  const [showLines, setShowLines] = useState(true);
  const [showEquipotential, setShowEquipotential] = useState(true);
  const [simParticle, setSimParticle] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [hoverInfo, setHoverInfo] = useState<{ ex: number; ey: number; mag: number; v: number } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragIdxRef = useRef<number | null>(null);
  const particleRef = useRef<TestParticle | null>(null);

  const height = 400;

  const spawnParticle = () => {
    particleRef.current = {
      x: 0.48,
      y: 0.22,
      vx: 0.08,
      vy: 0,
      trail: [{ x: 0.48, y: 0.22 }],
    };
    setSimParticle(true);
  };

  useEffect(() => {
    let rafId = 0;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const width = canvas.parentElement?.clientWidth || 700;
      const ctx = setupHiDPICanvas(canvas, width, height);
      if (!ctx) return;
      const pal = getCanvasPalette(dark);

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      // 1. Equipotential contour approximation (marching-cell color bands)
      if (showEquipotential && charges.length > 0) {
        const step = 10;
        for (let py = 0; py < height; py += step) {
          for (let px = 0; px < width; px += step) {
            const nx = px / width;
            const ny = py / height;
            const { v } = computeField(nx, ny, charges);
            const scaled = Math.asinh(v * 0.45);
            const frac = Math.abs(scaled * 2.2 - Math.round(scaled * 2.2));
            if (frac < 0.09) {
              ctx.fillStyle =
                v >= 0
                  ? dark
                    ? 'rgba(248, 81, 73, 0.22)'
                    : 'rgba(207, 34, 46, 0.18)'
                  : dark
                    ? 'rgba(88, 166, 255, 0.22)'
                    : 'rgba(9, 105, 218, 0.18)';
              ctx.fillRect(px, py, step, step);
            }
          }
        }
      }

      // 2. Field vector grid
      if (showVectors && charges.length > 0) {
        const cols = 22;
        const rows = 13;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const nx = (c + 0.5) / cols;
            const ny = (r + 0.5) / rows;
            const { ex, ey, mag } = computeField(nx, ny, charges);
            if (mag < 1e-4) continue;
            const ux = ex / mag;
            const uy = ey / mag;
            const alpha = Math.min(0.85, 0.2 + Math.log1p(mag * 0.08) * 0.22);
            const len = 11;
            const cx = nx * width;
            const cy = ny * height;
            const x1 = cx - (ux * len) / 2;
            const y1 = cy - (uy * len) / 2;
            const x2 = cx + (ux * len) / 2;
            const y2 = cy + (uy * len) / 2;

            ctx.strokeStyle = dark
              ? `rgba(86, 212, 221, ${alpha.toFixed(2)})`
              : `rgba(11, 122, 133, ${alpha.toFixed(2)})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();

            // Tiny arrowhead
            const ah = 3.5;
            const ang = Math.atan2(uy, ux);
            ctx.beginPath();
            ctx.moveTo(x2, y2);
            ctx.lineTo(x2 - ah * Math.cos(ang - 0.5), y2 - ah * Math.sin(ang - 0.5));
            ctx.moveTo(x2, y2);
            ctx.lineTo(x2 - ah * Math.cos(ang + 0.5), y2 - ah * Math.sin(ang + 0.5));
            ctx.stroke();
          }
        }
      }

      // 3. Electric Field Lines (RK2 tracing from positive charges, or backward from negative if none positive)
      if (showLines && charges.length > 0) {
        const hasPositive = charges.some((c) => c.q > 0);
        const seeds = charges.filter((c) => (hasPositive ? c.q > 0 : c.q < 0));
        const dir = hasPositive ? 1 : -1;
        const linesPerCharge = charges.length > 5 ? 8 : 12;

        ctx.strokeStyle = dark ? 'rgba(227, 179, 65, 0.72)' : 'rgba(180, 83, 9, 0.65)';
        ctx.lineWidth = 1.5;

        for (const ch of seeds) {
          for (let i = 0; i < linesPerCharge; i++) {
            const theta = (i / linesPerCharge) * Math.PI * 2 + 0.13;
            let x = ch.x + 0.018 * Math.cos(theta);
            let y = ch.y + 0.018 * Math.sin(theta);

            ctx.beginPath();
            ctx.moveTo(x * width, y * height);
            const ds = 0.008;
            for (let step = 0; step < 190; step++) {
              const f1 = computeField(x, y, charges);
              if (f1.mag < 1e-4) break;
              const mx = x + (dir * ds * 0.5 * f1.ex) / f1.mag;
              const my = y + (dir * ds * 0.5 * f1.ey) / f1.mag;
              const f2 = computeField(mx, my, charges);
              if (f2.mag < 1e-4) break;
              x += (dir * ds * f2.ex) / f2.mag;
              y += (dir * ds * f2.ey) / f2.mag;
              ctx.lineTo(x * width, y * height);

              if (x < -0.05 || x > 1.05 || y < -0.05 || y > 1.05) break;
              const hitOpposite = charges.some(
                (o) => o !== ch && Math.hypot(x - o.x, y - o.y) < 0.02
              );
              if (hitOpposite) break;
            }
            ctx.stroke();
          }
        }
      }

      // 4. Test particle animation
      if (simParticle && particleRef.current) {
        const p = particleRef.current;
        const dt = 0.008 * speed;
        const { ex, ey } = computeField(p.x, p.y, charges);
        const ax = Math.max(-18, Math.min(18, ex * 0.025));
        const ay = Math.max(-18, Math.min(18, ey * 0.025));
        p.vx = (p.vx + ax * dt) * 0.996;
        p.vy = (p.vy + ay * dt) * 0.996;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 160) p.trail.shift();

        // Bounce or reset if out of bounds or absorbed
        const absorbed = charges.some((c) => Math.hypot(p.x - c.x, p.y - c.y) < 0.025);
        if (p.x < 0 || p.x > 1 || p.y < 0 || p.y > 1 || absorbed) {
          p.x = 0.2 + Math.random() * 0.6;
          p.y = 0.18 + Math.random() * 0.64;
          p.vx = 0;
          p.vy = 0;
          p.trail = [{ x: p.x, y: p.y }];
        }

        // Draw trail
        ctx.strokeStyle = pal.green;
        ctx.lineWidth = 2;
        ctx.beginPath();
        p.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x * width, pt.y * height);
          else ctx.lineTo(pt.x * width, pt.y * height);
        });
        ctx.stroke();

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = pal.green;
        ctx.fill();
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // 5. Draw charges
      for (const c of charges) {
        const cx = c.x * width;
        const cy = c.y * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fillStyle = c.q > 0 ? pal.rose : pal.accent;
        ctx.fill();
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.q > 0 ? '+' : '−', cx, cy + 0.5);
      }

      if (simParticle) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, [charges, showVectors, showLines, showEquipotential, simParticle, speed, dark]);

  const toNorm = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.max(0.03, Math.min(0.97, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0.04, Math.min(0.96, (e.clientY - rect.top) / rect.height)),
      w: rect.width,
      h: rect.height,
    };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y, w, h } = toNorm(e);
    const idx = charges.findIndex(
      (c) => Math.hypot((c.x - x) * w, (c.y - y) * h) < 18
    );
    if (e.button === 2 || e.shiftKey) {
      if (idx >= 0) setCharges((prev) => prev.filter((_, i) => i !== idx));
      return;
    }
    if (idx >= 0) {
      dragIdxRef.current = idx;
    } else {
      setCharges((prev) => [...prev, { x, y, q: placeSign * 2 }]);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y } = toNorm(e);
    setHoverInfo(computeField(x, y, charges));
    if (dragIdxRef.current !== null) {
      const idx = dragIdxRef.current;
      setCharges((prev) => prev.map((c, i) => (i === idx ? { ...c, x, y } : c)));
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono text-[var(--text-secondary)]">
            Kéo điện tích · Click đặt điện tích mới · Chuột phải để xóa
          </span>
          <MathTex tex="\vec{E} = \sum_i \frac{k q_i}{r_i^2}\hat{r}_i,\quad V = \sum_i \frac{k q_i}{r_i}" />
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas
            ref={canvasRef}
            className="w-full block cursor-pointer select-none"
            style={{ height }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={() => (dragIdxRef.current = null)}
            onMouseLeave={() => {
              dragIdxRef.current = null;
              setHoverInfo(null);
            }}
            onContextMenu={(e) => e.preventDefault()}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <MetricTile label="Số điện tích" value={String(charges.length)} tone="accent" />
          <MetricTile
            label="|E| tại con trỏ"
            value={hoverInfo ? hoverInfo.mag.toFixed(1) : '—'}
            sub="đơn vị chuẩn hóa"
            tone="cyan"
          />
          <MetricTile
            label="Điện thế V tại con trỏ"
            value={hoverInfo ? hoverInfo.v.toFixed(2) : '—'}
            tone="amber"
          />
          <MetricTile
            label="Tổng điện tích Σq"
            value={`${charges.reduce((s, c) => s + c.q, 0).toFixed(1)} μC`}
            tone="green"
          />
        </div>
      </div>

      <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
          Loại điện tích khi Click
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setPlaceSign(1)}
            className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-mono border cursor-pointer ${
              placeSign === 1
                ? 'bg-rose-500/15 text-rose-500 border-rose-500/50 font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            <Plus className="w-3.5 h-3.5" /> Điện tích +q
          </button>
          <button
            onClick={() => setPlaceSign(-1)}
            className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-mono border cursor-pointer ${
              placeSign === -1
                ? 'bg-sky-500/15 text-sky-400 border-sky-500/50 font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            <Minus className="w-3.5 h-3.5" /> Điện tích −q
          </button>
        </div>

        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
          Cấu hình mẫu
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              ['dipole', 'Lưỡng cực (+/−)'],
              ['same', 'Cùng dấu (+/+)'],
              ['quadrupole', 'Tứ cực'],
              ['capacitor', 'Tụ điện phẳng'],
            ] as [keyof typeof PRESETS, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => setCharges(PRESETS[k])}
              className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              {lbl}
            </button>
          ))}
        </div>

        <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
            <input type="checkbox" checked={showLines} onChange={(e) => setShowLines(e.target.checked)} className="accent-[var(--accent)]" />
            Đường sức điện (Field lines)
          </label>
          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
            <input type="checkbox" checked={showVectors} onChange={(e) => setShowVectors(e.target.checked)} className="accent-[var(--accent)]" />
            Lưới vector cường độ điện trường <MathTex tex="\vec{E}" />
          </label>
          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
            <input type="checkbox" checked={showEquipotential} onChange={(e) => setShowEquipotential(e.target.checked)} className="accent-[var(--accent)]" />
            Đường đẳng thế <MathTex tex="V = \text{const}" /> (vuông góc đường sức)
          </label>
        </div>

        <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2.5">
          <SpeedControl value={speed} onChange={setSpeed} />
          <div className="flex gap-2">
          <button
            onClick={() => {
              if (simParticle) setSimParticle(false);
              else spawnParticle();
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer hover:opacity-90"
          >
            {simParticle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {simParticle ? 'Dừng hạt thử' : 'Thả hạt thử (+q₀)'}
          </button>
          <button
            onClick={() => {
              setSimParticle(false);
              setCharges([]);
            }}
            className="p-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            title="Xóa hết điện tích"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          </div>
        </div>
      </div>
    </div>
  );
}
