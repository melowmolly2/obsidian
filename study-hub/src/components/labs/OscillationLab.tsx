import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { MathTex, MetricTile, SliderControl, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

export function OscillationLab({ dark }: { dark: boolean }) {
  const [labTab, setLabTab] = useState<'spring' | 'pendulum'>('spring');
  const [speed, setSpeed] = useState(1);

  // === TAB 1: SPRING-MASS ===
  const [m, setM] = useState(1.0);
  const [k, setK] = useState(16.0);
  const [b, setB] = useState(0.6);
  const [F0, setF0] = useState(0.0);
  const [omegaF, setOmegaF] = useState(4.0);
  const [x0, setX0] = useState(1.4);
  const [playing, setPlaying] = useState(true);

  // === TAB 2: SIMPLE PENDULUM (NONLINEAR VS SMALL-ANGLE) ===
  const [pendL, setPendL] = useState(1.6);
  const [pendTheta0Deg, setPendTheta0Deg] = useState(95);
  const [pendDamp, setPendDamp] = useState(0.0);
  const [pendPlaying, setPendPlaying] = useState(true);
  const pendCanvasRef = useRef<HTMLCanvasElement>(null);
  const pendPlotRef = useRef<HTMLCanvasElement>(null);
  const pendStateRef = useRef({
    t: 0,
    th: (95 * Math.PI) / 180,
    w: 0,
    thLin: (95 * Math.PI) / 180,
    wLin: 0,
    history: [] as { t: number; th: number; thLin: number }[],
  });

  const resetPendulum = (deg = pendTheta0Deg) => {
    const rad = (deg * Math.PI) / 180;
    pendStateRef.current = {
      t: 0,
      th: rad,
      w: 0,
      thLin: rad,
      wLin: 0,
      history: [{ t: 0, th: rad, thLin: rad }],
    };
  };

  const springCanvasRef = useRef<HTMLCanvasElement>(null);
  const plotCanvasRef = useRef<HTMLCanvasElement>(null);
  const phaseCanvasRef = useRef<HTMLCanvasElement>(null);

  const stateRef = useRef({
    t: 0,
    x: 1.4,
    v: 0,
    history: [] as { t: number; x: number; v: number }[],
  });

  const resetSim = (nextX0 = x0) => {
    stateRef.current = { t: 0, x: nextX0, v: 0, history: [{ t: 0, x: nextX0, v: 0 }] };
  };

  const applyPreset = (cfg: { m: number; k: number; b: number; F0: number; omegaF: number; x0: number }) => {
    setM(cfg.m);
    setK(cfg.k);
    setB(cfg.b);
    setF0(cfg.F0);
    setOmegaF(cfg.omegaF);
    setX0(cfg.x0);
    stateRef.current = { t: 0, x: cfg.x0, v: 0, history: [{ t: 0, x: cfg.x0, v: 0 }] };
    setPlaying(true);
  };

  const derived = useMemo(() => {
    const omega0 = Math.sqrt(k / m);
    const gamma = b / (2 * m);
    const zeta = gamma / omega0;
    let regime = 'Tắt dần yếu (Underdamped)';
    if (b === 0) regime = 'Điều hòa lý tưởng';
    else if (Math.abs(zeta - 1) < 0.04) regime = 'Tắt dần tới hạn (Critical)';
    else if (zeta > 1) regime = 'Quá tắt dần (Overdamped)';
    return { omega0, gamma, zeta, regime, T0: (2 * Math.PI) / omega0 };
  }, [m, k, b]);

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const stepRK4 = (dt: number) => {
      const s = stateRef.current;
      const acc = (t: number, x: number, v: number) =>
        (F0 * Math.cos(omegaF * t) - b * v - k * x) / m;

      const k1x = s.v;
      const k1v = acc(s.t, s.x, s.v);
      const k2x = s.v + 0.5 * dt * k1v;
      const k2v = acc(s.t + 0.5 * dt, s.x + 0.5 * dt * k1x, s.v + 0.5 * dt * k1v);
      const k3x = s.v + 0.5 * dt * k2v;
      const k3v = acc(s.t + 0.5 * dt, s.x + 0.5 * dt * k2x, s.v + 0.5 * dt * k2v);
      const k4x = s.v + dt * k3v;
      const k4v = acc(s.t + dt, s.x + dt * k3x, s.v + dt * k3v);

      s.x += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
      s.v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
      s.t += dt;
      s.history.push({ t: s.t, x: s.x, v: s.v });
      if (s.history.length > 420) s.history.shift();
    };

    const draw = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000) * speed;
      last = now;
      if (playing) {
        // 2 substeps for high RK4 accuracy
        stepRK4(dt * 0.5);
        stepRK4(dt * 0.5);
      }

      const pal = getCanvasPalette(dark);
      const s = stateRef.current;

      // 1. Spring-Mass animation
      const sc = springCanvasRef.current;
      if (sc) {
        const w = sc.parentElement?.clientWidth || 680;
        const h = 110;
        const ctx = setupHiDPICanvas(sc, w, h);
        if (ctx) {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);

          const wallX = 36;
          const eqX = w * 0.52;
          const pxPerUnit = Math.min(85, w * 0.16);
          const massX = Math.max(wallX + 46, Math.min(w - 40, eqX + s.x * pxPerUnit));
          const midY = h * 0.54;

          // Wall
          ctx.fillStyle = pal.axis;
          ctx.fillRect(wallX - 8, 16, 8, h - 32);

          // Equilibrium dashed line
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = pal.grid;
          ctx.beginPath();
          ctx.moveTo(eqX, 14);
          ctx.lineTo(eqX, h - 14);
          ctx.stroke();
          ctx.restore();

          // Spring coils
          const coils = 12;
          const springEnd = massX - 22;
          ctx.strokeStyle = pal.cyan;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(wallX, midY);
          const segW = (springEnd - wallX) / coils;
          for (let i = 0; i < coils; i++) {
            const sx = wallX + (i + 0.5) * segW;
            const sy = midY + (i % 2 === 0 ? -12 : 12);
            ctx.lineTo(sx, sy);
          }
          ctx.lineTo(springEnd, midY);
          ctx.stroke();

          // Mass block
          ctx.fillStyle = pal.accent;
          ctx.fillRect(massX - 22, midY - 22, 44, 44);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 12px JetBrains Mono, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${m.toFixed(1)}kg`, massX, midY);

          ctx.fillStyle = pal.textMuted;
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.textAlign = 'left';
          ctx.fillText(`t = ${s.t.toFixed(2)}s   x = ${s.x.toFixed(2)}m   v = ${s.v.toFixed(2)}m/s`, 46, 18);
        }
      }

      // 2. Time-series plot x(t)
      const pc = plotCanvasRef.current;
      if (pc) {
        const w = pc.parentElement?.clientWidth || 420;
        const h = 230;
        const ctx = setupHiDPICanvas(pc, w, h);
        if (ctx) {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);
          const midY = h / 2;
          ctx.strokeStyle = pal.axis;
          ctx.beginPath();
          ctx.moveTo(0, midY);
          ctx.lineTo(w, midY);
          ctx.stroke();

          const hist = s.history;
          if (hist.length > 1) {
            const maxAbs = Math.max(2.0, ...hist.map((p) => Math.abs(p.x)));
            const tMin = hist[0].t;
            const tSpan = Math.max(4, hist[hist.length - 1].t - tMin);

            ctx.strokeStyle = pal.accent;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            hist.forEach((pt, i) => {
              const px = ((pt.t - tMin) / tSpan) * (w - 16) + 8;
              const py = midY - (pt.x / (maxAbs * 1.15)) * (h * 0.42);
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            });
            ctx.stroke();
          }

          ctx.fillStyle = pal.textMuted;
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillText('Li độ x(t)', 10, 18);
        }
      }

      // 3. Phase portrait (x, v)
      const phc = phaseCanvasRef.current;
      if (phc) {
        const w = phc.parentElement?.clientWidth || 260;
        const h = 230;
        const ctx = setupHiDPICanvas(phc, w, h);
        if (ctx) {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);
          const cx = w / 2;
          const cy = h / 2;

          ctx.strokeStyle = pal.axis;
          ctx.beginPath();
          ctx.moveTo(12, cy);
          ctx.lineTo(w - 12, cy);
          ctx.moveTo(cx, 12);
          ctx.lineTo(cx, h - 12);
          ctx.stroke();

          const hist = s.history;
          if (hist.length > 1) {
            const maxX = Math.max(2.0, ...hist.map((p) => Math.abs(p.x)));
            const maxV = Math.max(4.0, ...hist.map((p) => Math.abs(p.v)));

            ctx.strokeStyle = pal.amber;
            ctx.lineWidth = 1.9;
            ctx.beginPath();
            hist.forEach((pt, i) => {
              const px = cx + (pt.x / (maxX * 1.15)) * (w * 0.42);
              const py = cy - (pt.v / (maxV * 1.15)) * (h * 0.42);
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            });
            ctx.stroke();

            const lastPt = hist[hist.length - 1];
            ctx.beginPath();
            ctx.arc(
              cx + (lastPt.x / (maxX * 1.15)) * (w * 0.42),
              cy - (lastPt.v / (maxV * 1.15)) * (h * 0.42),
              4.5,
              0,
              Math.PI * 2
            );
            ctx.fillStyle = pal.green;
            ctx.fill();
          }

          ctx.fillStyle = pal.textMuted;
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillText('Không gian pha (x, v)', 10, 18);
        }
      }

      if (playing) rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [m, k, b, F0, omegaF, playing, speed, dark, labTab]);

  // Pendulum RK4 loop (exact nonlinear sin(θ) vs linear small-angle θ)
  useEffect(() => {
    if (labTab !== 'pendulum') return;
    let raf = 0;
    let last = performance.now();
    const g = 9.81;

    const stepPend = (dt: number) => {
      const s = pendStateRef.current;
      const aExact = (th: number, w: number) => -(g / pendL) * Math.sin(th) - pendDamp * w;
      const aLin = (th: number, w: number) => -(g / pendL) * th - pendDamp * w;

      const k1t = s.w;
      const k1w = aExact(s.th, s.w);
      const k2t = s.w + 0.5 * dt * k1w;
      const k2w = aExact(s.th + 0.5 * dt * k1t, s.w + 0.5 * dt * k1w);
      const k3t = s.w + 0.5 * dt * k2w;
      const k3w = aExact(s.th + 0.5 * dt * k2t, s.w + 0.5 * dt * k2w);
      const k4t = s.w + dt * k3w;
      const k4w = aExact(s.th + dt * k3t, s.w + dt * k3w);
      s.th += (dt / 6) * (k1t + 2 * k2t + 2 * k3t + k4t);
      s.w += (dt / 6) * (k1w + 2 * k2w + 2 * k3w + k4w);

      const l1t = s.wLin;
      const l1w = aLin(s.thLin, s.wLin);
      const l2t = s.wLin + 0.5 * dt * l1w;
      const l2w = aLin(s.thLin + 0.5 * dt * l1t, s.wLin + 0.5 * dt * l1w);
      const l3t = s.wLin + 0.5 * dt * l2w;
      const l3w = aLin(s.thLin + 0.5 * dt * l2t, s.wLin + 0.5 * dt * l2w);
      const l4t = s.wLin + dt * l3w;
      const l4w = aLin(s.thLin + dt * l3t, s.wLin + dt * l3w);
      s.thLin += (dt / 6) * (l1t + 2 * l2t + 2 * l3t + l4t);
      s.wLin += (dt / 6) * (l1w + 2 * l2w + 2 * l3w + l4w);

      s.t += dt;
      s.history.push({ t: s.t, th: s.th, thLin: s.thLin });
      if (s.history.length > 360) s.history.shift();
    };

    const drawPend = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000) * speed;
      last = now;
      if (pendPlaying) {
        stepPend(dt * 0.5);
        stepPend(dt * 0.5);
      }

      const pal = getCanvasPalette(dark);
      const s = pendStateRef.current;

      const pc = pendCanvasRef.current;
      if (pc) {
        const w = pc.parentElement?.clientWidth || 320;
        const h = 230;
        const ctx = setupHiDPICanvas(pc, w, h);
        if (ctx) {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);
          const ox = w / 2;
          const oy = 32;
          const rodPx = Math.min(165, 58 + pendL * 42);

          // Pivot
          ctx.fillStyle = pal.axis;
          ctx.fillRect(ox - 28, oy - 6, 56, 6);

          // Ghost small-angle pendulum
          const gx = ox + rodPx * Math.sin(s.thLin);
          const gy = oy + rodPx * Math.cos(s.thLin);
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = pal.amber;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(gx, gy);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(gx, gy, 10, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          // Exact nonlinear pendulum
          const ex = ox + rodPx * Math.sin(s.th);
          const ey = oy + rodPx * Math.cos(s.th);
          ctx.strokeStyle = pal.cyan;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ex, ey);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(ex, ey, 12, 0, Math.PI * 2);
          ctx.fillStyle = pal.accent;
          ctx.fill();

          ctx.fillStyle = pal.textMuted;
          ctx.font = '10px JetBrains Mono, monospace';
          ctx.fillText('● Phi tuyến sin(θ)   ◌ Góc nhỏ θ', 10, h - 10);
        }
      }

      const pl = pendPlotRef.current;
      if (pl) {
        const w = pl.parentElement?.clientWidth || 360;
        const h = 230;
        const ctx = setupHiDPICanvas(pl, w, h);
        if (ctx) {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);
          const midY = h / 2;
          ctx.strokeStyle = pal.axis;
          ctx.beginPath();
          ctx.moveTo(0, midY);
          ctx.lineTo(w, midY);
          ctx.stroke();

          const hist = s.history;
          if (hist.length > 1) {
            const t0 = hist[0].t;
            const span = Math.max(4, hist[hist.length - 1].t - t0);
            const maxTh = Math.max(0.5, (pendTheta0Deg * Math.PI) / 180) * 1.12;

            // Linear curve
            ctx.strokeStyle = pal.amber;
            ctx.lineWidth = 1.7;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            hist.forEach((pt, i) => {
              const x = ((pt.t - t0) / span) * (w - 16) + 8;
              const y = midY - (pt.thLin / maxTh) * (h * 0.42);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.stroke();
            ctx.setLineDash([]);

            // Exact nonlinear curve
            ctx.strokeStyle = pal.accent;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            hist.forEach((pt, i) => {
              const x = ((pt.t - t0) / span) * (w - 16) + 8;
              const y = midY - (pt.th / maxTh) * (h * 0.42);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.stroke();
          }
          ctx.fillStyle = pal.textMuted;
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillText('Góc lệch θ(t): Phi tuyến vs Góc nhỏ', 10, 18);
        }
      }

      if (pendPlaying) raf = requestAnimationFrame(drawPend);
    };

    raf = requestAnimationFrame(drawPend);
    return () => cancelAnimationFrame(raf);
  }, [labTab, pendL, pendDamp, pendTheta0Deg, pendPlaying, speed, dark]);

  const pendT0 = 2 * Math.PI * Math.sqrt(pendL / 9.81);
  const th0Rad = (pendTheta0Deg * Math.PI) / 180;
  const pendTExact = pendT0 * (1 + (th0Rad * th0Rad) / 16 + (11 * Math.pow(th0Rad, 4)) / 3072);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setLabTab('spring')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              labTab === 'spring'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            1. Con lắc lò xo (Tắt dần & Cưỡng bức)
          </button>
          <button
            onClick={() => setLabTab('pendulum')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              labTab === 'pendulum'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            2. Con lắc đơn (Góc lớn phi tuyến vs Góc nhỏ)
          </button>
        </div>
        <SpeedControl value={speed} onChange={setSpeed} />
      </div>

      {labTab === 'pendulum' ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="grid sm:grid-cols-12 gap-3">
              <div className="sm:col-span-5 rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
                <canvas ref={pendCanvasRef} className="w-full block" style={{ height: 230 }} />
              </div>
              <div className="sm:col-span-7 rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
                <canvas ref={pendPlotRef} className="w-full block" style={{ height: 230 }} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <MetricTile label="Chu kỳ góc nhỏ T₀" value={`${pendT0.toFixed(2)} s`} sub="2π√(L/g)" tone="amber" />
              <MetricTile label="Chu kỳ thực T(θ₀)" value={`${pendTExact.toFixed(2)} s`} sub={`Lệch +${(((pendTExact / pendT0) - 1) * 100).toFixed(1)}%`} tone="accent" />
              <MetricTile label="Góc thả ban đầu θ₀" value={`${pendTheta0Deg}°`} sub={pendTheta0Deg <= 15 ? 'Xấp xỉ tốt' : 'Trễ pha rõ rệt!'} tone="cyan" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="\ddot{\theta} + \frac{g}{L}\sin\theta = 0 \;\;\text{vs}\;\; \ddot{\theta} + \frac{g}{L}\theta = 0" />
            </div>

            <SliderControl
              label="Chiều dài dây L"
              value={pendL}
              min={0.4}
              max={3.0}
              step={0.1}
              unit="m"
              onChange={(v) => {
                setPendL(v);
                resetPendulum(pendTheta0Deg);
              }}
            />
            <SliderControl
              label="Góc thả ban đầu θ₀"
              value={pendTheta0Deg}
              min={10}
              max={155}
              step={5}
              unit="°"
              onChange={(v) => {
                setPendTheta0Deg(v);
                resetPendulum(v);
              }}
            />
            <SliderControl label="Hệ số cản không khí" value={pendDamp} min={0} max={0.8} step={0.05} onChange={setPendDamp} />

            <div className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                onClick={() => setPendPlaying((p) => !p)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
              >
                {pendPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {pendPlaying ? 'Tạm dừng' : 'Tiếp tục'}
              </button>
              <button
                onClick={() => resetPendulum()}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8 space-y-3">
        <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas ref={springCanvasRef} className="w-full block" style={{ height: 110 }} />
        </div>

        <div className="grid sm:grid-cols-12 gap-3">
          <div className="sm:col-span-7 rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
            <canvas ref={plotCanvasRef} className="w-full block" style={{ height: 230 }} />
          </div>
          <div className="sm:col-span-5 rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
            <canvas ref={phaseCanvasRef} className="w-full block" style={{ height: 230 }} />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <MetricTile label="Tần số riêng ω₀" value={`${derived.omega0.toFixed(2)} rad/s`} sub={`T₀ = ${derived.T0.toFixed(2)} s`} tone="accent" />
          <MetricTile label="Hệ số tắt dần γ" value={derived.gamma.toFixed(2)} sub={`ζ = γ/ω₀ = ${derived.zeta.toFixed(2)}`} tone="cyan" />
          <MetricTile label="Chế độ" value={derived.regime.split(' (')[0]} tone="amber" />
          <MetricTile label="Tỉ số ω_f / ω₀" value={(omegaF / derived.omega0).toFixed(2)} sub={F0 > 0 ? 'Có cưỡng bức' : 'Tự do'} tone="green" />
        </div>
      </div>

      <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
        <div className="text-xs text-[var(--text-secondary)]">
          <MathTex tex="m\ddot{x} + b\dot{x} + kx = F_0\cos(\omega_f t)" />
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => applyPreset({ m: 1, k: 16, b: 0, F0: 0, omegaF: 4, x0: 1.5 })}
            className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
          >
            <Sparkles className="w-3 h-3" /> Điều hòa
          </button>
          <button
            onClick={() => applyPreset({ m: 1, k: 16, b: 0.7, F0: 0, omegaF: 4, x0: 1.6 })}
            className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
          >
            <Sparkles className="w-3 h-3" /> Tắt dần yếu
          </button>
          <button
            onClick={() => applyPreset({ m: 1, k: 16, b: 8.0, F0: 0, omegaF: 4, x0: 1.6 })}
            className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
          >
            <Sparkles className="w-3 h-3" /> Tới hạn (ζ=1)
          </button>
          <button
            onClick={() => applyPreset({ m: 1, k: 16, b: 0.6, F0: 4.5, omegaF: 4.0, x0: 0.2 })}
            className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
          >
            <Sparkles className="w-3 h-3" /> Cộng hưởng
          </button>
        </div>

        <SliderControl label="Khối lượng m" value={m} min={0.4} max={4} step={0.2} unit="kg" onChange={setM} />
        <SliderControl label="Độ cứng lò xo k" value={k} min={4} max={40} step={1} unit="N/m" onChange={setK} />
        <SliderControl label="Hệ số cản b" value={b} min={0} max={12} step={0.2} unit="N·s/m" onChange={setB} />
        <SliderControl label="Biên độ ngoại lực F₀" value={F0} min={0} max={10} step={0.5} unit="N" onChange={setF0} />
        <SliderControl label="Tần số ngoại lực ω_f" value={omegaF} min={0.5} max={10} step={0.1} unit="rad/s" onChange={setOmegaF} />

        <div className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer hover:opacity-90"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Tạm dừng' : 'Tiếp tục'}
          </button>
          <button
            onClick={() => resetSim()}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>
    </div>
      )}
    </div>
  );
}
