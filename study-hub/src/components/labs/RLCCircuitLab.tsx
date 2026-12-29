import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, Zap } from 'lucide-react';
import { MathTex, MetricTile, SliderControl, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

export function RLCCircuitLab({ dark }: { dark: boolean }) {
  const [R, setR] = useState(40); // Ohm
  const [L, setL] = useState(120); // mH
  const [C, setC] = useState(40); // uF
  const [freq, setFreq] = useState(60); // Hz
  const [U0, setU0] = useState(100); // V
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const phasorCanvasRef = useRef<HTMLCanvasElement>(null);
  const respCanvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef(0);

  const metrics = useMemo(() => {
    const Lh = L * 1e-3;
    const Cf = C * 1e-6;
    const omega = 2 * Math.PI * freq;
    const ZL = omega * Lh;
    const ZC = 1 / (omega * Cf);
    const X = ZL - ZC;
    const Z = Math.hypot(R, X);
    const I0 = U0 / Z;
    const phi = Math.atan2(X, R); // u leads i by phi
    const cosPhi = R / Z;
    const P = 0.5 * U0 * I0 * cosPhi;
    const f0 = 1 / (2 * Math.PI * Math.sqrt(Lh * Cf));
    const Q = (1 / R) * Math.sqrt(Lh / Cf);
    return { ZL, ZC, X, Z, I0, phi, phiDeg: (phi * 180) / Math.PI, cosPhi, P, f0, Q };
  }, [R, L, C, freq, U0]);

  // Animated Wave + Phasor
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (playing) {
        phaseRef.current = (phaseRef.current + dt * 2.4 * speed) % (Math.PI * 2);
      }

      const pal = getCanvasPalette(dark);
      const t0 = phaseRef.current;

      // 1. Waveform canvas
      const wCanvas = waveCanvasRef.current;
      if (wCanvas) {
        const w = wCanvas.parentElement?.clientWidth || 500;
        const h = 220;
        const ctx = setupHiDPICanvas(wCanvas, w, h);
        if (ctx) {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);

          const midY = h / 2;
          ctx.strokeStyle = pal.grid;
          ctx.lineWidth = 1;
          for (let i = 1; i < 4; i++) {
            const y = (h / 4) * i;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
          }
          ctx.strokeStyle = pal.axis;
          ctx.beginPath();
          ctx.moveTo(0, midY);
          ctx.lineTo(w, midY);
          ctx.stroke();

          const ampU = h * 0.36;
          const ampI = Math.min(h * 0.36, (metrics.I0 / (U0 / Math.max(10, R))) * h * 0.34);

          // u(t)
          ctx.strokeStyle = pal.accent;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let px = 0; px <= w; px += 2) {
            const ang = (px / w) * Math.PI * 4 - t0;
            const y = midY - ampU * Math.sin(ang);
            if (px === 0) ctx.moveTo(px, y);
            else ctx.lineTo(px, y);
          }
          ctx.stroke();

          // i(t) lags u(t) by phi
          ctx.strokeStyle = pal.amber;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let px = 0; px <= w; px += 2) {
            const ang = (px / w) * Math.PI * 4 - t0 - metrics.phi;
            const y = midY - ampI * Math.sin(ang);
            if (px === 0) ctx.moveTo(px, y);
            else ctx.lineTo(px, y);
          }
          ctx.stroke();

          // Legend
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillStyle = pal.accent;
          ctx.fillText(`u(t) = ${U0} sin(ωt)`, 12, 20);
          ctx.fillStyle = pal.amber;
          ctx.fillText(
            `i(t) = ${metrics.I0.toFixed(2)} sin(ωt ${metrics.phiDeg >= 0 ? '-' : '+'} ${Math.abs(metrics.phiDeg).toFixed(1)}°)`,
            12,
            36
          );
        }
      }

      // 2. Fresnel Phasor canvas
      const pCanvas = phasorCanvasRef.current;
      if (pCanvas) {
        const w = pCanvas.parentElement?.clientWidth || 260;
        const h = 220;
        const ctx = setupHiDPICanvas(pCanvas, w, h);
        if (ctx) {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);
          const cx = w / 2;
          const cy = h / 2;
          const rad = Math.min(w, h) * 0.38;

          // Axes
          ctx.strokeStyle = pal.grid;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = pal.axis;
          ctx.beginPath();
          ctx.moveTo(12, cy);
          ctx.lineTo(w - 12, cy);
          ctx.moveTo(cx, 12);
          ctx.lineTo(cx, h - 12);
          ctx.stroke();

          const maxV = Math.max(metrics.Z, metrics.ZL, metrics.ZC, R, 1);
          const scale = rad / maxV;

          const drawVec = (vx: number, vy: number, color: string, label: string) => {
            const x2 = cx + vx;
            const y2 = cy - vy;
            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            const ang = Math.atan2(y2 - cy, x2 - cx);
            ctx.beginPath();
            ctx.moveTo(x2, y2);
            ctx.lineTo(x2 - 7 * Math.cos(ang - 0.4), y2 - 7 * Math.sin(ang - 0.4));
            ctx.lineTo(x2 - 7 * Math.cos(ang + 0.4), y2 - 7 * Math.sin(ang + 0.4));
            ctx.closePath();
            ctx.fill();
            ctx.font = '11px JetBrains Mono, monospace';
            ctx.fillText(label, x2 + 6, y2 - 4);
          };

          // Reference I along +x, UR along +x, UL along +y, UC along -y, U along (R, ZL-ZC)
          drawVec(R * scale, 0, pal.green, 'UR');
          drawVec(0, metrics.ZL * scale, pal.cyan, 'UL');
          drawVec(0, -metrics.ZC * scale, pal.purple, 'UC');
          drawVec(R * scale, metrics.X * scale, pal.accent, 'U');

          ctx.fillStyle = pal.textMuted;
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillText('Giản đồ Fresnel (trục chuẩn I)', 10, 18);
        }
      }

      if (playing) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [metrics, U0, R, playing, speed, dark]);

  // 3. Resonance frequency response curve I0(f)
  useEffect(() => {
    const canvas = respCanvasRef.current;
    if (!canvas) return;
    const w = canvas.parentElement?.clientWidth || 700;
    const h = 175;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const pad = { l: 46, r: 20, t: 22, b: 28 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    const fMax = Math.max(200, Math.ceil(metrics.f0 * 2.4));
    const Lh = L * 1e-3;
    const Cf = C * 1e-6;
    const iPeak = U0 / R;

    const toX = (f: number) => pad.l + (f / fMax) * pw;
    const toY = (iVal: number) => pad.t + ph - (iVal / (iPeak * 1.12)) * ph;

    // Grid
    ctx.strokeStyle = pal.grid;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(pad.l + pw, pad.t + ph);
    ctx.stroke();

    // Curve
    ctx.strokeStyle = pal.cyan;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let px = 0; px <= pw; px += 2) {
      const f = Math.max(1, (px / pw) * fMax);
      const om = 2 * Math.PI * f;
      const z = Math.hypot(R, om * Lh - 1 / (om * Cf));
      const iv = U0 / z;
      const x = pad.l + px;
      const y = toY(iv);
      if (px === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Resonance vertical dashed line
    if (metrics.f0 <= fMax) {
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = pal.green;
      ctx.lineWidth = 1.4;
      const rx = toX(metrics.f0);
      ctx.beginPath();
      ctx.moveTo(rx, pad.t);
      ctx.lineTo(rx, pad.t + ph);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = pal.green;
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText(`f₀ = ${metrics.f0.toFixed(1)} Hz`, Math.min(w - 110, rx + 5), pad.t + 12);
    }

    // Current f marker
    const curX = toX(Math.min(fMax, freq));
    const curY = toY(metrics.I0);
    ctx.beginPath();
    ctx.arc(curX, curY, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = pal.amber;
    ctx.fill();
    ctx.strokeStyle = pal.bg;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Labels
    ctx.fillStyle = pal.textMuted;
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText('Đường cong cộng hưởng I₀(f)', pad.l + 6, pad.t - 6);
    ctx.textAlign = 'center';
    for (let i = 0; i <= 5; i++) {
      const fv = (fMax * i) / 5;
      ctx.fillText(`${fv.toFixed(0)}Hz`, toX(fv), pad.t + ph + 16);
    }
  }, [R, L, C, freq, U0, metrics, dark]);

  return (
    <div className="grid lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8 space-y-3">
        <div className="grid sm:grid-cols-12 gap-3">
          <div className="sm:col-span-7 rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
            <canvas ref={waveCanvasRef} className="w-full block" style={{ height: 220 }} />
          </div>
          <div className="sm:col-span-5 rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
            <canvas ref={phasorCanvasRef} className="w-full block" style={{ height: 220 }} />
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas ref={respCanvasRef} className="w-full block" style={{ height: 175 }} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <MetricTile label="Tổng trở Z" value={`${metrics.Z.toFixed(1)} Ω`} sub={`ZL=${metrics.ZL.toFixed(1)}, ZC=${metrics.ZC.toFixed(1)}`} tone="accent" />
          <MetricTile label="Biên độ dòng I₀" value={`${metrics.I0.toFixed(2)} A`} sub={`P = ${metrics.P.toFixed(1)} W`} tone="amber" />
          <MetricTile label="Độ lệch pha φ" value={`${metrics.phiDeg.toFixed(1)}°`} sub={`cos φ = ${metrics.cosPhi.toFixed(3)}`} tone="cyan" />
          <MetricTile label="Tần số cộng hưởng f₀" value={`${metrics.f0.toFixed(1)} Hz`} sub={`Hệ số Q = ${metrics.Q.toFixed(2)}`} tone="green" />
        </div>
      </div>

      <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
        <div className="text-xs text-[var(--text-secondary)]">
          <MathTex tex="Z = \sqrt{R^2 + (Z_L - Z_C)^2},\quad f_0 = \frac{1}{2\pi\sqrt{LC}}" />
        </div>

        <SliderControl label="Điện trở R" value={R} min={10} max={200} step={5} unit="Ω" onChange={setR} />
        <SliderControl label="Độ tự cảm L" value={L} min={20} max={400} step={5} unit="mH" onChange={setL} />
        <SliderControl label="Điện dung C" value={C} min={5} max={150} step={5} unit="μF" onChange={setC} />
        <SliderControl label="Tần số nguồn f" value={freq} min={10} max={220} step={1} unit="Hz" onChange={setFreq} />
        <SliderControl label="Điện áp cực đại U₀" value={U0} min={20} max={220} step={10} unit="V" onChange={setU0} />

        <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2.5">
          <SpeedControl value={speed} onChange={setSpeed} />
          <div className="flex gap-2">
          <button
            onClick={() => setFreq(Math.max(10, Math.min(220, Math.round(metrics.f0))))}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer hover:opacity-90"
          >
            <Zap className="w-3.5 h-3.5" />
            Nhảy tới cộng hưởng f₀
          </button>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="px-3 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          </div>
        </div>

        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
          Khi <MathTex tex="f = f_0" /> thì <MathTex tex="Z_L = Z_C" />, độ lệch pha <MathTex tex="\varphi = 0" />, <MathTex tex="u(t)" /> và <MathTex tex="i(t)" /> cùng pha và biên độ dòng đạt cực đại <MathTex tex="I_{\max} = U_0 / R" />.
        </p>
      </div>
    </div>
  );
}
