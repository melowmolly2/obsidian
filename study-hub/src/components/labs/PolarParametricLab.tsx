import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MathTex,
  MetricTile,
  SliderControl,
  getCanvasPalette,
  setupHiDPICanvas,
} from './labUtils';

type Mode = 'polar' | 'parametric';

export function PolarParametricLab({ dark }: { dark: boolean }) {
  const [mode, setMode] = useState<Mode>('polar');

  // Polar state
  const [polarKind, setPolarKind] = useState<'rose' | 'cardioid' | 'spiral'>('rose');
  const [paramN, setParamN] = useState(3);
  const [thetaMax, setThetaMax] = useState(2 * Math.PI);

  // Parametric state
  const [paraKind, setParaKind] = useState<'lissajous' | 'cycloid' | 'hypo'>('lissajous');
  const [freqA, setFreqA] = useState(3);
  const [freqB, setFreqB] = useState(2);
  const [tMax, setTMax] = useState(2 * Math.PI);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const polarArea = useMemo(() => {
    const steps = 400;
    const dT = thetaMax / steps;
    let sum = 0;
    for (let i = 0; i < steps; i++) {
      const th = (i + 0.5) * dT;
      const r =
        polarKind === 'rose'
          ? 2 * Math.cos(paramN * th)
          : polarKind === 'cardioid'
            ? 1 + Math.cos(th)
            : 0.35 * th;
      sum += 0.5 * r * r * dT;
    }
    return sum;
  }, [polarKind, paramN, thetaMax]);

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

    const cx = w / 2;
    const cy = h / 2;
    const scale = Math.min(w, h) / 5.4;

    // Grid circles / axes
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    if (mode === 'polar') {
      for (let r = 1; r <= 2.5; r += 0.5) {
        ctx.beginPath();
        ctx.arc(cx, cy, r * scale, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, h);
    ctx.stroke();

    if (mode === 'polar') {
      const steps = 500;
      let lastX = cx;
      let lastY = cy;
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const th = (thetaMax * i) / steps;
        const r =
          polarKind === 'rose'
            ? 2 * Math.cos(paramN * th)
            : polarKind === 'cardioid'
              ? 1 + Math.cos(th)
              : 0.35 * th;
        const px = cx + r * Math.cos(th) * scale;
        const py = cy - r * Math.sin(th) * scale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
        lastX = px;
        lastY = py;
      }
      ctx.stroke();

      // Radius ray to current tip
      ctx.strokeStyle = pal.amber;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(lastX, lastY);
      ctx.stroke();
      ctx.fillStyle = pal.amber;
      ctx.beginPath();
      ctx.arc(lastX, lastY, 5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const steps = 500;
      const evalPt = (t: number) => {
        if (paraKind === 'lissajous') {
          return { x: 2 * Math.sin(freqA * t + Math.PI / 4), y: 2 * Math.sin(freqB * t) };
        }
        if (paraKind === 'cycloid') {
          return { x: 0.42 * (t - Math.sin(t)) - 1.3, y: 0.42 * (1 - Math.cos(t)) - 0.4 };
        }
        // Hypocycloid (astroid-like)
        const R = 2.1;
        const r = R / Math.max(2, freqA);
        return {
          x: (R - r) * Math.cos(t) + r * Math.cos(((R - r) / r) * t),
          y: (R - r) * Math.sin(t) - r * Math.sin(((R - r) / r) * t),
        };
      };

      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = (tMax * i) / steps;
        const p = evalPt(t);
        const px = cx + p.x * scale;
        const py = cy - p.y * scale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Tangent velocity vector at tMax
      const p0 = evalPt(tMax);
      const p1 = evalPt(tMax + 0.01);
      const vx = (p1.x - p0.x) / 0.01;
      const vy = (p1.y - p0.y) / 0.01;
      const vmag = Math.hypot(vx, vy) || 1;
      const tipX = cx + p0.x * scale;
      const tipY = cy - p0.y * scale;
      ctx.strokeStyle = pal.green;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX + (vx / vmag) * 34, tipY - (vy / vmag) * 34);
      ctx.stroke();

      ctx.fillStyle = pal.amber;
      ctx.beginPath();
      ctx.arc(tipX, tipY, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [dark, mode, polarKind, paramN, thetaMax, paraKind, freqA, freqB, tMax]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['polar', '1. Đồ thị Tọa độ cực r = f(θ)'],
            ['parametric', '2. Đường cong tham số (x(t), y(t))'],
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          {mode === 'polar' ? (
            <>
              <div className="flex flex-col gap-1.5">
                {(
                  [
                    ['rose', 'Hoa hồng cực r = 2 cos(nθ)'],
                    ['cardioid', 'Hình tim Cardioid r = 1 + cos θ'],
                    ['spiral', 'Xoắn ốc Archimedes r = 0.35θ'],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    onClick={() => setPolarKind(k)}
                    className={`px-3 py-1.5 rounded text-left text-xs font-mono border cursor-pointer ${
                      polarKind === k
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                        : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              {polarKind === 'rose' && (
                <SliderControl label="Số cánh n" value={paramN} min={1} max={7} step={1} onChange={setParamN} />
              )}
              <SliderControl
                label="Góc quét θ_max"
                value={thetaMax}
                min={0.2}
                max={4 * Math.PI}
                step={0.1}
                formatValue={(v) => `${(v / Math.PI).toFixed(2)}π`}
                onChange={setThetaMax}
              />
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2 text-xs">
                <MathTex display tex="S = \frac{1}{2}\int_0^{\theta_{\max}} r(\theta)^2\,d\theta" />
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-1.5">
                {(
                  [
                    ['lissajous', 'Đường cong Lissajous'],
                    ['cycloid', 'Đường Cycloid (Bánh xe lăn)'],
                    ['hypo', 'Hypocycloid (Astroid)'],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    onClick={() => setParaKind(k)}
                    className={`px-3 py-1.5 rounded text-left text-xs font-mono border cursor-pointer ${
                      paraKind === k
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                        : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              {paraKind !== 'cycloid' && (
                <SliderControl label="Tham số a" value={freqA} min={1} max={6} step={1} onChange={setFreqA} />
              )}
              {paraKind === 'lissajous' && (
                <SliderControl label="Tham số b" value={freqB} min={1} max={6} step={1} onChange={setFreqB} />
              )}
              <SliderControl
                label="Tham số t_max"
                value={tMax}
                min={0.2}
                max={2 * Math.PI}
                step={0.05}
                formatValue={(v) => `${(v / Math.PI).toFixed(2)}π`}
                onChange={setTMax}
              />
            </>
          )}
        </div>

        <div className="lg:col-span-8 space-y-3">
          <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-base)]">
            <canvas ref={canvasRef} className="w-full block" style={{ height: 340 }} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {mode === 'polar' ? (
              <>
                <MetricTile label="Góc quét θ" value={`${(thetaMax / Math.PI).toFixed(2)}π rad`} />
                <MetricTile label="Diện tích quét S" value={polarArea.toFixed(2)} tone="green" />
                <MetricTile
                  label="Số cánh (Hoa hồng)"
                  value={polarKind === 'rose' ? (paramN % 2 === 0 ? `${2 * paramN} cánh` : `${paramN} cánh`) : '—'}
                  tone="cyan"
                />
              </>
            ) : (
              <>
                <MetricTile label="Tham số t" value={`${(tMax / Math.PI).toFixed(2)}π`} />
                <MetricTile label="Vector tiếp tuyến xanh" value="(x'(t), y'(t))" tone="green" />
                <MetricTile label="Loại đường cong" value={paraKind.toUpperCase()} tone="cyan" />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
