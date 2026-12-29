import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import {
  MathTex,
  MetricTile,
  SliderControl,
  SpeedControl,
  getCanvasPalette,
  setupHiDPICanvas,
} from './labUtils';

type CycleType = 'carnot' | 'otto' | 'rect';

interface Pt {
  v: number;
  p: number;
}

export function ThermoMechanicsLab({ dark }: { dark: boolean }) {
  const [cycle, setCycle] = useState<CycleType>('carnot');
  const [tHot, setTHot] = useState(600); // K
  const [tCold, setTCold] = useState(300); // K
  const [compRatio, setCompRatio] = useState(4); // V_max / V_min
  const [gamma, setGamma] = useState(1.4); // diatomic gas
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [phase, setPhase] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setPhase((p) => (p + dt * 0.22 * speed) % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const sim = useMemo(() => {
    const R = 8.314; // J/(mol·K)
    const pts: Pt[] = [];
    const segs = 40;
    let qIn = 0;
    let qOut = 0;
    let work = 0;
    let eta = 0;
    const labels: { name: string; v: number; p: number }[] = [];

    if (cycle === 'carnot') {
      const v1 = 1;
      const v2 = 2.2;
      const tRatio = Math.max(1.15, tHot / Math.min(tHot - 40, tCold));
      const v3 = v2 * Math.pow(tRatio, 1 / (gamma - 1));
      const v4 = v1 * Math.pow(tRatio, 1 / (gamma - 1));
      const tC = Math.min(tHot - 40, tCold);

      const p1 = (R * tHot) / v1;
      const p2 = (R * tHot) / v2;
      const p3 = (R * tC) / v3;
      const p4 = (R * tC) / v4;

      labels.push({ name: '1', v: v1, p: p1 }, { name: '2', v: v2, p: p2 }, { name: '3', v: v3, p: p3 }, { name: '4', v: v4, p: p4 });

      // 1->2 isothermal expansion
      for (let i = 0; i < segs; i++) {
        const v = v1 + ((v2 - v1) * i) / segs;
        pts.push({ v, p: (R * tHot) / v });
      }
      // 2->3 adiabatic expansion
      for (let i = 0; i < segs; i++) {
        const v = v2 + ((v3 - v2) * i) / segs;
        pts.push({ v, p: p2 * Math.pow(v2 / v, gamma) });
      }
      // 3->4 isothermal compression
      for (let i = 0; i < segs; i++) {
        const v = v3 + ((v4 - v3) * i) / segs;
        pts.push({ v, p: (R * tC) / v });
      }
      // 4->1 adiabatic compression
      for (let i = 0; i < segs; i++) {
        const v = v4 + ((v1 - v4) * i) / segs;
        pts.push({ v, p: p4 * Math.pow(v4 / v, gamma) });
      }

      qIn = R * tHot * Math.log(v2 / v1);
      qOut = R * tC * Math.log(v3 / v4);
      work = qIn - qOut;
      eta = 1 - tC / tHot;
    } else if (cycle === 'otto') {
      const vMin = 1;
      const vMax = compRatio;
      const t1 = Math.min(tHot - 80, tCold);
      const t2 = t1 * Math.pow(compRatio, gamma - 1);
      const t3 = Math.max(t2 + 150, tHot * 1.5);
      const t4 = t3 / Math.pow(compRatio, gamma - 1);
      const p1 = (R * t1) / vMax;
      const p2 = (R * t2) / vMin;
      const p3 = (R * t3) / vMin;
      const p4 = (R * t4) / vMax;

      labels.push({ name: '1', v: vMax, p: p1 }, { name: '2', v: vMin, p: p2 }, { name: '3', v: vMin, p: p3 }, { name: '4', v: vMax, p: p4 });

      // 1->2 adiabatic compression
      for (let i = 0; i < segs; i++) {
        const v = vMax + ((vMin - vMax) * i) / segs;
        pts.push({ v, p: p1 * Math.pow(vMax / v, gamma) });
      }
      // 2->3 isochoric heating
      for (let i = 0; i < segs; i++) {
        const p = p2 + ((p3 - p2) * i) / segs;
        pts.push({ v: vMin, p });
      }
      // 3->4 adiabatic expansion
      for (let i = 0; i < segs; i++) {
        const v = vMin + ((vMax - vMin) * i) / segs;
        pts.push({ v, p: p3 * Math.pow(vMin / v, gamma) });
      }
      // 4->1 isochoric cooling
      for (let i = 0; i < segs; i++) {
        const p = p4 + ((p1 - p4) * i) / segs;
        pts.push({ v: vMax, p });
      }

      const cv = R / (gamma - 1);
      qIn = cv * (t3 - t2);
      qOut = cv * (t4 - t1);
      work = qIn - qOut;
      eta = 1 - 1 / Math.pow(compRatio, gamma - 1);
    } else {
      // Rectangular (isobaric + isochoric)
      const v1 = 1;
      const v2 = compRatio;
      const p1 = 1500;
      const p2 = 1500 * (tHot / Math.min(tHot - 40, tCold));
      labels.push({ name: '1', v: v1, p: p1 }, { name: '2', v: v1, p: p2 }, { name: '3', v: v2, p: p2 }, { name: '4', v: v2, p: p1 });

      for (let i = 0; i < segs; i++) pts.push({ v: v1, p: p1 + ((p2 - p1) * i) / segs });
      for (let i = 0; i < segs; i++) pts.push({ v: v1 + ((v2 - v1) * i) / segs, p: p2 });
      for (let i = 0; i < segs; i++) pts.push({ v: v2, p: p2 + ((p1 - p2) * i) / segs });
      for (let i = 0; i < segs; i++) pts.push({ v: v2 + ((v1 - v2) * i) / segs, p: p1 });

      const cv = R / (gamma - 1);
      const cp = cv + R;
      const t1 = (p1 * v1) / R;
      const t2 = (p2 * v1) / R;
      const t3 = (p2 * v2) / R;
      qIn = cv * (t2 - t1) + cp * (t3 - t2);
      work = (p2 - p1) * (v2 - v1);
      qOut = qIn - work;
      eta = work / qIn;
    }

    return { pts, labels, qIn, qOut, work, eta };
  }, [cycle, tHot, tCold, compRatio, gamma]);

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

    const padL = 58;
    const padR = 26;
    const padT = 26;
    const padB = 40;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const maxV = Math.max(...sim.pts.map((p) => p.v)) * 1.15;
    const maxP = Math.max(...sim.pts.map((p) => p.p)) * 1.15;
    const toX = (v: number) => padL + (v / maxV) * plotW;
    const toY = (p: number) => padT + plotH - (p / maxP) * plotH;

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

    // Fill work area
    ctx.fillStyle = dark ? 'rgba(88, 166, 255, 0.20)' : 'rgba(9, 105, 218, 0.14)';
    ctx.beginPath();
    sim.pts.forEach((pt, idx) => {
      const x = toX(pt.v);
      const y = toY(pt.p);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();

    // Draw cycle outline
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // State labels 1,2,3,4
    sim.labels.forEach((lb) => {
      const x = toX(lb.v);
      const y = toY(lb.p);
      ctx.fillStyle = pal.bg;
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = pal.text;
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(lb.name, x, y + 4);
    });

    // Moving state dot
    const idx = Math.floor(phase * sim.pts.length) % sim.pts.length;
    const cur = sim.pts[idx];
    if (cur) {
      ctx.fillStyle = pal.amber;
      ctx.beginPath();
      ctx.arc(toX(cur.v), toY(cur.p), 6, 0, Math.PI * 2);
      ctx.fill();
    }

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
    ctx.textAlign = 'center';
    ctx.fillText('Thể tích V (m³)', padL + plotW / 2, h - 10);
    ctx.save();
    ctx.translate(16, padT + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Áp suất P (Pa)', 0, 0);
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.fillStyle = pal.accent;
    ctx.fillText('Diện tích tô màu = Công sinh ra A = ∮ P dV', padL + 10, padT + 14);
  }, [dark, sim, phase]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['carnot', 'Chu trình Carnot'],
              ['otto', 'Chu trình Otto (Động cơ xăng)'],
              ['rect', 'Chu trình Đẳng áp – Đẳng tích'],
            ] as [CycleType, string][]
          ).map(([c, lbl]) => (
            <button
              key={c}
              onClick={() => setCycle(c)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                cycle === c
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SpeedControl value={speed} onChange={setSpeed} />
          <button
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-primary)] cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Tạm dừng' : 'Chạy chu trình'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <SliderControl label="Nhiệt độ nguồn nóng T_H" value={tHot} min={400} max={900} step={20} unit="K" onChange={setTHot} />
          <SliderControl label="Nhiệt độ nguồn lạnh T_C" value={tCold} min={200} max={500} step={10} unit="K" onChange={setTCold} />
          {cycle !== 'carnot' && (
            <SliderControl label="Tỷ số nén r = V_max/V_min" value={compRatio} min={2} max={8} step={0.5} onChange={setCompRatio} />
          )}
          <SliderControl
            label="Chỉ số đoạn nhiệt γ"
            value={gamma}
            min={1.3}
            max={1.67}
            step={0.01}
            formatValue={(v) => v.toFixed(2)}
            onChange={setGamma}
          />
          <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2.5 text-xs">
            <MathTex
              display
              tex={
                cycle === 'carnot'
                  ? '\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}'
                  : cycle === 'otto'
                    ? '\\eta_{\\text{Otto}} = 1 - \\frac{1}{r^{\\gamma - 1}}'
                    : '\\eta = \\frac{A}{Q_{\\text{nhận}}} = \\frac{\\oint P\\,dV}{Q_1}'
              }
            />
          </div>
        </div>

        <div className="lg:col-span-8 space-y-3">
          <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-base)]">
            <canvas ref={canvasRef} className="w-full block" style={{ height: 340 }} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <MetricTile label="Hiệu suất η" value={`${(sim.eta * 100).toFixed(1)}%`} tone="green" />
            <MetricTile label="Công sinh ra A" value={`${(sim.work / 1000).toFixed(2)} kJ`} tone="accent" />
            <MetricTile label="Nhiệt nhận Q₁" value={`${(sim.qIn / 1000).toFixed(2)} kJ`} tone="amber" />
            <MetricTile label="Nhiệt nhả Q₂" value={`${(sim.qOut / 1000).toFixed(2)} kJ`} tone="cyan" />
          </div>
        </div>
      </div>
    </div>
  );
}
