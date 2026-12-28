import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MathTex,
  MetricTile,
  SliderControl,
  getCanvasPalette,
  setupHiDPICanvas,
} from './labUtils';

type Mode = 'projectile' | 'kepler';

export function MechanicsOrbitLab({ dark }: { dark: boolean }) {
  const [mode, setMode] = useState<Mode>('projectile');

  // Projectile state
  const [v0, setV0] = useState(32); // m/s
  const [angleDeg, setAngleDeg] = useState(45);
  const [h0, setH0] = useState(0); // m
  const [dragK, setDragK] = useState(0.08); // 1/s linear drag

  // Kepler state (units: GM = 1000, r0 = 100 -> v1 = sqrt(10) ≈ 3.162, v2 = sqrt(20) ≈ 4.472)
  const [vOrbit, setVOrbit] = useState(3.6);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const projSim = useMemo(() => {
    const g = 9.81;
    const rad = (angleDeg * Math.PI) / 180;
    const vx0 = v0 * Math.cos(rad);
    const vy0 = v0 * Math.sin(rad);

    // Ideal trajectory
    const tFlightIdeal = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * h0)) / g;
    const rangeIdeal = vx0 * tFlightIdeal;
    const hMaxIdeal = h0 + (vy0 * vy0) / (2 * g);
    const idealPts: { x: number; y: number }[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = (tFlightIdeal * i) / 120;
      idealPts.push({ x: vx0 * t, y: Math.max(0, h0 + vy0 * t - 0.5 * g * t * t) });
    }

    // Dragged trajectory via RK4
    let x = 0;
    let y = h0;
    let vx = vx0;
    let vy = vy0;
    let t = 0;
    const dt = 0.02;
    let hMaxDrag = h0;
    const dragPts: { x: number; y: number }[] = [{ x, y }];
    for (let i = 0; i < 1500; i++) {
      const ax = -dragK * vx;
      const ay = -g - dragK * vy;
      vx += ax * dt;
      vy += ay * dt;
      x += vx * dt;
      y += vy * dt;
      t += dt;
      if (y > hMaxDrag) hMaxDrag = y;
      if (y <= 0 && i > 2) {
        dragPts.push({ x, y: 0 });
        break;
      }
      dragPts.push({ x, y });
    }

    return {
      idealPts,
      dragPts,
      rangeIdeal,
      hMaxIdeal,
      tFlightIdeal,
      rangeDrag: dragPts[dragPts.length - 1].x,
      hMaxDrag,
      tFlightDrag: t,
    };
  }, [v0, angleDeg, h0, dragK]);

  const keplerSim = useMemo(() => {
    const GM = 1000;
    const r0 = 100;
    const v1 = Math.sqrt(GM / r0); // circular ~ 3.162
    const v2 = Math.sqrt((2 * GM) / r0); // escape ~ 4.472
    const energy = 0.5 * vOrbit * vOrbit - GM / r0;
    const L = r0 * vOrbit;
    const ecc = Math.sqrt(Math.max(0, 1 + (2 * energy * L * L) / (GM * GM)));

    // Integrate orbit via Velocity Verlet
    let x = r0;
    let y = 0;
    let vx = 0;
    let vy = vOrbit;
    const dt = 0.35;
    const pts: { x: number; y: number }[] = [{ x, y }];
    for (let i = 0; i < 850; i++) {
      const r2 = x * x + y * y;
      const r = Math.sqrt(r2);
      if (r < 12 || r > 600) break;
      const ax = (-GM * x) / (r2 * r);
      const ay = (-GM * y) / (r2 * r);
      const nx = x + vx * dt + 0.5 * ax * dt * dt;
      const ny = y + vy * dt + 0.5 * ay * dt * dt;
      const nr2 = nx * nx + ny * ny;
      const nr = Math.sqrt(nr2);
      const nax = (-GM * nx) / (nr2 * nr);
      const nay = (-GM * ny) / (nr2 * nr);
      vx += 0.5 * (ax + nax) * dt;
      vy += 0.5 * (ay + nay) * dt;
      x = nx;
      y = ny;
      pts.push({ x, y });
    }
    const orbitType =
      Math.abs(ecc) < 0.03
        ? 'Tròn (e ≈ 0)'
        : ecc < 0.99
          ? 'Elip (0 < e < 1)'
          : Math.abs(ecc - 1) <= 0.05
            ? 'Parabol (e ≈ 1)'
            : 'Hyperbol (e > 1)';
    return { pts, v1, v2, energy, ecc, orbitType };
  }, [vOrbit]);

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

    if (mode === 'projectile') {
      const padL = 48;
      const padR = 24;
      const padT = 26;
      const padB = 36;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;

      const maxX = Math.max(50, projSim.rangeIdeal * 1.12);
      const maxY = Math.max(25, projSim.hMaxIdeal * 1.22);
      const toX = (x: number) => padL + (x / maxX) * plotW;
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

      // Ideal (dashed)
      ctx.strokeStyle = pal.textMuted;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      projSim.idealPts.forEach((p, i) => (i === 0 ? ctx.moveTo(toX(p.x), toY(p.y)) : ctx.lineTo(toX(p.x), toY(p.y))));
      ctx.stroke();
      ctx.setLineDash([]);

      // Dragged (solid cyan)
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      projSim.dragPts.forEach((p, i) => (i === 0 ? ctx.moveTo(toX(p.x), toY(p.y)) : ctx.lineTo(toX(p.x), toY(p.y))));
      ctx.stroke();

      // Axes
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(w - padR, padT + plotH);
      ctx.stroke();

      ctx.fillStyle = pal.textMuted;
      ctx.font = '11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('-- Chân không (k = 0)', padL + 8, padT + 14);
      ctx.fillStyle = pal.cyan;
      ctx.fillText(`— Có lực cản (k = ${dragK.toFixed(2)})`, padL + 168, padT + 14);
    } else {
      const cx = w * 0.56;
      const cy = h * 0.5;
      const scale = Math.min(w, h) / 440;

      // Reference circle r0 = 100
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, 100 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Trajectory
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      keplerSim.pts.forEach((p, i) => {
        const px = cx + p.x * scale;
        const py = cy - p.y * scale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Central planet
      ctx.fillStyle = pal.amber;
      ctx.beginPath();
      ctx.arc(cx, cy, 11, 0, Math.PI * 2);
      ctx.fill();

      // Satellite launch point
      ctx.fillStyle = pal.green;
      ctx.beginPath();
      ctx.arc(cx + 100 * scale, cy, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.textMuted;
      ctx.font = '11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`v₁ (tròn) = ${keplerSim.v1.toFixed(2)}  ·  v₂ (thoát) = ${keplerSim.v2.toFixed(2)}`, 14, 20);
    }
  }, [dark, mode, projSim, dragK, keplerSim]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['projectile', '1. Chuyển động Ném xiên (Chân không vs Lực cản)'],
            ['kepler', '2. Quỹ đạo Hấp dẫn Kepler (Vận tốc vũ trụ v₁, v₂)'],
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
          {mode === 'projectile' ? (
            <>
              <SliderControl label="Vận tốc đầu v₀" value={v0} min={10} max={60} step={1} unit="m/s" onChange={setV0} />
              <SliderControl label="Góc ném θ" value={angleDeg} min={10} max={85} step={1} unit="°" onChange={setAngleDeg} />
              <SliderControl label="Độ cao ban đầu h₀" value={h0} min={0} max={40} step={2} unit="m" onChange={setH0} />
              <SliderControl
                label="Hệ số cản không khí k"
                value={dragK}
                min={0}
                max={0.3}
                step={0.01}
                formatValue={(v) => v.toFixed(2)}
                onChange={setDragK}
              />
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2 text-xs">
                <MathTex display tex="L_0 = \frac{v_0^2 \sin 2\theta}{g}, \quad \vec{a} = \vec{g} - k\vec{v}" />
              </div>
            </>
          ) : (
            <>
              <SliderControl
                label="Vận tốc ban đầu v₀"
                value={vOrbit}
                min={2.0}
                max={5.2}
                step={0.05}
                formatValue={(v) => v.toFixed(2)}
                onChange={setVOrbit}
              />
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => setVOrbit(3.16)}
                  className="py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] cursor-pointer"
                >
                  Tròn (v₁ = 3.16)
                </button>
                <button
                  onClick={() => setVOrbit(3.85)}
                  className="py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] cursor-pointer"
                >
                  Elip (v = 3.85)
                </button>
                <button
                  onClick={() => setVOrbit(4.47)}
                  className="py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] cursor-pointer"
                >
                  Parabol (v₂ = 4.47)
                </button>
                <button
                  onClick={() => setVOrbit(4.95)}
                  className="py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] cursor-pointer"
                >
                  Hyperbol (v = 4.95)
                </button>
              </div>
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2 text-xs">
                <MathTex display tex="v_1 = \sqrt{\frac{GM}{r_0}}, \quad v_2 = \sqrt{2}\,v_1" />
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-8 space-y-3">
          <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-base)]">
            <canvas ref={canvasRef} className="w-full block" style={{ height: 340 }} />
          </div>

          {mode === 'projectile' ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label="Tầm xa (có cản)" value={`${projSim.rangeDrag.toFixed(1)} m`} tone="cyan" sub={`Lý tưởng: ${projSim.rangeIdeal.toFixed(1)} m`} />
              <MetricTile label="Độ cao cực đại" value={`${projSim.hMaxDrag.toFixed(1)} m`} tone="accent" sub={`Lý tưởng: ${projSim.hMaxIdeal.toFixed(1)} m`} />
              <MetricTile label="Thời gian bay" value={`${projSim.tFlightDrag.toFixed(2)} s`} tone="green" />
              <MetricTile label="Suy giảm tầm xa" value={`${((1 - projSim.rangeDrag / projSim.rangeIdeal) * 100).toFixed(1)}%`} tone="amber" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <MetricTile label="Dạng quỹ đạo" value={keplerSim.orbitType} tone="accent" />
              <MetricTile label="Tâm sai e" value={keplerSim.ecc.toFixed(3)} tone="cyan" />
              <MetricTile
                label="Cơ năng riêng E"
                value={keplerSim.energy.toFixed(2)}
                tone={keplerSim.energy < 0 ? 'green' : 'amber'}
                sub={keplerSim.energy < 0 ? 'Hệ liên kết (E < 0)' : 'Thoát khỏi hấp dẫn (E ≥ 0)'}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
