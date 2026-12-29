import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles, ArrowLeftRight } from 'lucide-react';
import { MathTex, MetricTile, SliderControl, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type TabMode = 'lorentz' | 'faraday';

export function MagnetismFaradayLab({ dark }: { dark: boolean }) {
  const [tab, setTab] = useState<TabMode>('lorentz');
  const [speed, setSpeed] = useState(1);

  // === TAB 1: LORENTZ FORCE ===
  const [qCharge, setQCharge] = useState(1); // units of e (-2..+2)
  const [mass, setMass] = useState(1); // relative mass (0.5..4)
  const [v0, setV0] = useState(2.4); // speed
  const [Bfield, setBfield] = useState(1.2); // Tesla (+ into page, - out of page)
  const [Efield, setEfield] = useState(0); // crossed E field (vertical, for velocity selector)
  const [lorentzPlaying, setLorentzPlaying] = useState(true);

  const lorentzCanvasRef = useRef<HTMLCanvasElement>(null);
  const particleRef = useRef({
    x: 70,
    y: 165,
    vx: 2.4 * 55,
    vy: 0,
    trail: [] as { x: number; y: number }[],
  });

  const resetParticle = (nextV0 = v0) => {
    particleRef.current = {
      x: 70,
      y: 165,
      vx: nextV0 * 55,
      vy: 0,
      trail: [{ x: 70, y: 165 }],
    };
  };

  const lorentzDerived = useMemo(() => {
    const absQB = Math.abs(qCharge * Bfield);
    const radius = absQB > 1e-4 ? (mass * v0) / absQB : Infinity;
    const period = absQB > 1e-4 ? (2 * Math.PI * mass) / absQB : Infinity;
    const vFilter = Math.abs(Bfield) > 1e-4 ? Efield / Bfield : 0;
    return { radius, period, vFilter };
  }, [qCharge, mass, v0, Bfield, Efield]);

  useEffect(() => {
    if (tab !== 'lorentz') return;
    let raf = 0;
    let last = performance.now();

    const stepRK4 = (dt: number) => {
      const p = particleRef.current;
      // Scale factor so radius in px matches visually: R_px = 55 * m * v0 / |qB|
      // In screen coords: x right, y down, z into page (B > 0 is +z)
      // v x B = (vy*Bz, -vx*Bz) -> a_x = (q/m)*(vy*B), a_y = (q/m)*(-vx*B + E*55)
      const qm = qCharge / mass;
      const ax = (vy: number) => qm * vy * Bfield;
      const ay = (vx: number) => qm * (-vx * Bfield + Efield * 55);

      const k1vx = ax(p.vy);
      const k1vy = ay(p.vx);
      const k2vx = ax(p.vy + 0.5 * dt * k1vy);
      const k2vy = ay(p.vx + 0.5 * dt * k1vx);
      const k3vx = ax(p.vy + 0.5 * dt * k2vy);
      const k3vy = ay(p.vx + 0.5 * dt * k2vx);
      const k4vx = ax(p.vy + dt * k3vy);
      const k4vy = ay(p.vx + dt * k3vx);

      const nextVx = p.vx + (dt / 6) * (k1vx + 2 * k2vx + 2 * k3vx + k4vx);
      const nextVy = p.vy + (dt / 6) * (k1vy + 2 * k2vy + 2 * k3vy + k4vy);
      p.x += 0.5 * (p.vx + nextVx) * dt;
      p.y += 0.5 * (p.vy + nextVy) * dt;
      p.vx = nextVx;
      p.vy = nextVy;
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 360) p.trail.shift();

      if (p.x < -30 || p.x > 720 || p.y < -30 || p.y > 360) {
        resetParticle(v0);
      }
    };

    const draw = (now: number) => {
      const dt = Math.min(0.03, (now - last) / 1000) * speed;
      last = now;
      if (lorentzPlaying) {
        stepRK4(dt * 0.5);
        stepRK4(dt * 0.5);
      }

      const canvas = lorentzCanvasRef.current;
      if (canvas) {
        const w = canvas.parentElement?.clientWidth || 640;
        const h = 320;
        const ctx = setupHiDPICanvas(canvas, w, h);
        if (ctx) {
          const pal = getCanvasPalette(dark);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);

          // Draw uniform B field symbols (⊗ into page if B>0, ⊙ out of page if B<0)
          if (Math.abs(Bfield) > 0.05) {
            ctx.strokeStyle = pal.grid;
            ctx.fillStyle = pal.textMuted;
            ctx.lineWidth = 1.2;
            const step = 48;
            for (let gx = 32; gx < w - 16; gx += step) {
              for (let gy = 32; gy < h - 16; gy += step) {
                ctx.beginPath();
                ctx.arc(gx, gy, 7, 0, Math.PI * 2);
                ctx.stroke();
                if (Bfield > 0) {
                  ctx.beginPath();
                  ctx.moveTo(gx - 4, gy - 4);
                  ctx.lineTo(gx + 4, gy + 4);
                  ctx.moveTo(gx + 4, gy - 4);
                  ctx.lineTo(gx - 4, gy + 4);
                  ctx.stroke();
                } else {
                  ctx.beginPath();
                  ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
                  ctx.fill();
                }
              }
            }
          }

          // Draw vertical E field arrows if E != 0
          if (Math.abs(Efield) > 0.05) {
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
            ctx.lineWidth = 1.5;
            const dir = Efield > 0 ? 1 : -1;
            for (let gx = 80; gx < w - 40; gx += 96) {
              ctx.beginPath();
              ctx.moveTo(gx, 24);
              ctx.lineTo(gx, h - 24);
              ctx.stroke();
              const ay = dir > 0 ? h - 24 : 24;
              ctx.beginPath();
              ctx.moveTo(gx - 5, ay - dir * 8);
              ctx.lineTo(gx, ay);
              ctx.lineTo(gx + 5, ay - dir * 8);
              ctx.stroke();
            }
          }

          // Trail
          const p = particleRef.current;
          if (p.trail.length > 1) {
            ctx.strokeStyle = qCharge >= 0 ? '#f43f5e' : '#38bdf8';
            ctx.lineWidth = 2.3;
            ctx.beginPath();
            p.trail.forEach((pt, idx) => {
              if (idx === 0) ctx.moveTo(pt.x, pt.y);
              else ctx.lineTo(pt.x, pt.y);
            });
            ctx.stroke();
          }

          // Velocity vector (green)
          const vScale = 0.25;
          ctx.strokeStyle = pal.green;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * vScale, p.y + p.vy * vScale);
          ctx.stroke();

          // Magnetic force vector (amber)
          const fbX = qCharge * p.vy * Bfield * 0.18;
          const fbY = -qCharge * p.vx * Bfield * 0.18;
          if (Math.hypot(fbX, fbY) > 2) {
            ctx.strokeStyle = pal.amber;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + fbX, p.y + fbY);
            ctx.stroke();
          }

          // Particle dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, 7.5, 0, Math.PI * 2);
          ctx.fillStyle = qCharge > 0 ? '#f43f5e' : qCharge < 0 ? '#38bdf8' : pal.textMuted;
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 11px JetBrains Mono, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(qCharge > 0 ? '+' : qCharge < 0 ? '−' : '0', p.x, p.y);

          // Legend
          ctx.textAlign = 'left';
          ctx.textBaseline = 'alphabetic';
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillStyle = pal.textMuted;
          ctx.fillText(
            `B = ${Bfield.toFixed(1)} T (${Bfield >= 0 ? '⊗ vào trang' : '⊙ ra trang'})   E = ${Efield.toFixed(1)} V/m`,
            12,
            18
          );
          ctx.fillStyle = pal.green;
          ctx.fillText('— v', w - 110, 18);
          ctx.fillStyle = pal.amber;
          ctx.fillText('— F_B', w - 65, 18);
        }
      }

      if (lorentzPlaying) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [tab, qCharge, mass, v0, Bfield, Efield, lorentzPlaying, speed, dark]);

  // === TAB 2: FARADAY & LENZ ===
  const [magnetX, setMagnetX] = useState(-1.6); // -2.5 .. +2.5 (coil at 0)
  const [coilTurns, setCoilTurns] = useState(40);
  const [polarity, setPolarity] = useState<1 | -1>(1); // +1: N right, -1: S right
  const [autoOsc, setAutoOsc] = useState(true);
  const faradayPlotRef = useRef<HTMLCanvasElement>(null);
  const faradayRef = useRef({
    t: 0,
    prevFlux: 0,
    emf: 0,
    flux: 0,
    history: [] as { t: number; flux: number; emf: number }[],
  });

  // Dipole flux through coil at x=0 when magnet center is at mx:
  // Phi(mx) = polarity * 1 / (1 + (mx / 0.75)^2)^(3/2)
  const computeFlux = (mx: number, pol: 1 | -1) =>
    pol / Math.pow(1 + Math.pow(mx / 0.75, 2), 1.5);

  useEffect(() => {
    if (tab !== 'faraday') return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000) * speed;
      last = now;
      const st = faradayRef.current;
      st.t += dt;

      let curX = magnetX;
      if (autoOsc) {
        curX = 1.85 * Math.sin(st.t * 1.9);
        setMagnetX(curX);
      }

      const flux = computeFlux(curX, polarity);
      const dFluxDt = dt > 1e-4 ? (flux - st.prevFlux) / dt : 0;
      const emf = -coilTurns * dFluxDt * 0.12; // scaled Volts
      st.prevFlux = flux;
      st.flux = flux;
      st.emf = st.emf * 0.7 + emf * 0.3; // gentle smoothing for slider drag
      st.history.push({ t: st.t, flux, emf: st.emf });
      if (st.history.length > 260) st.history.shift();

      const canvas = faradayPlotRef.current;
      if (canvas) {
        const w = canvas.parentElement?.clientWidth || 640;
        const h = 170;
        const ctx = setupHiDPICanvas(canvas, w, h);
        if (ctx) {
          const pal = getCanvasPalette(dark);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);
          const midY = h / 2;
          ctx.strokeStyle = pal.axis;
          ctx.beginPath();
          ctx.moveTo(0, midY);
          ctx.lineTo(w, midY);
          ctx.stroke();

          const hist = st.history;
          if (hist.length > 1) {
            const t0 = hist[0].t;
            const span = Math.max(4, hist[hist.length - 1].t - t0);

            // Flux curve
            ctx.strokeStyle = pal.cyan;
            ctx.lineWidth = 2;
            ctx.beginPath();
            hist.forEach((pt, i) => {
              const x = ((pt.t - t0) / span) * (w - 16) + 8;
              const y = midY - pt.flux * (h * 0.36);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.stroke();

            // EMF curve
            const maxEmf = Math.max(8, ...hist.map((p) => Math.abs(p.emf)));
            ctx.strokeStyle = pal.amber;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            hist.forEach((pt, i) => {
              const x = ((pt.t - t0) / span) * (w - 16) + 8;
              const y = midY - (pt.emf / maxEmf) * (h * 0.42);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.stroke();
          }

          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillStyle = pal.cyan;
          ctx.fillText('— Từ thông Φ(t)', 10, 16);
          ctx.fillStyle = pal.amber;
          ctx.fillText('— Suất điện động ε = −N dΦ/dt', 145, 16);
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [tab, magnetX, coilTurns, polarity, autoOsc, speed, dark]);

  const emfLive = faradayRef.current.emf;
  const bulbGlow = Math.min(1, Math.abs(emfLive) / 10);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTab('lorentz')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              tab === 'lorentz'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            1. Lực Lorentz & Bộ lọc vận tốc
          </button>
          <button
            onClick={() => setTab('faraday')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              tab === 'faraday'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            2. Cảm ứng Faraday & Định luật Lenz
          </button>
        </div>
        <SpeedControl value={speed} onChange={setSpeed} />
      </div>

      {tab === 'lorentz' ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={lorentzCanvasRef} className="w-full block" style={{ height: 320 }} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile
                label="Bán kính Cyclotron R"
                value={Number.isFinite(lorentzDerived.radius) ? `${lorentzDerived.radius.toFixed(2)} m` : '∞ (thẳng)'}
                sub="mv / (|q|B)"
                tone="accent"
              />
              <MetricTile
                label="Chu kỳ quay T"
                value={Number.isFinite(lorentzDerived.period) ? `${lorentzDerived.period.toFixed(2)} s` : '∞'}
                sub="2πm / (|q|B)"
                tone="cyan"
              />
              <MetricTile
                label="Vận tốc lọc E / B"
                value={`${lorentzDerived.vFilter.toFixed(2)} m/s`}
                sub={Math.abs(v0 - lorentzDerived.vFilter) < 0.15 && Math.abs(Efield) > 0.1 ? 'Cân bằng (đi thẳng!)' : 'So với v₀'}
                tone="amber"
              />
              <MetricTile
                label="Động năng K"
                value={`${(0.5 * mass * v0 * v0).toFixed(2)} J`}
                sub="Từ trường không sinh công"
                tone="green"
              />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="\vec{F} = q(\vec{E} + \vec{v} \times \vec{B}), \quad R = \frac{mv}{|q|B}" />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => {
                  setQCharge(1);
                  setMass(1);
                  setV0(2.4);
                  setBfield(1.2);
                  setEfield(0);
                  resetParticle(2.4);
                  setLorentzPlaying(true);
                }}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Sparkles className="w-3 h-3" /> Proton (+e)
              </button>
              <button
                onClick={() => {
                  setQCharge(-1);
                  setMass(0.6);
                  setV0(2.4);
                  setBfield(1.2);
                  setEfield(0);
                  resetParticle(2.4);
                  setLorentzPlaying(true);
                }}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Sparkles className="w-3 h-3" /> Electron (−e)
              </button>
              <button
                onClick={() => {
                  setQCharge(1);
                  setMass(1);
                  setV0(2.5);
                  setBfield(1.2);
                  setEfield(3.0);
                  resetParticle(2.5);
                  setLorentzPlaying(true);
                }}
                className="col-span-2 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-mono border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] cursor-pointer"
              >
                <Sparkles className="w-3 h-3" /> Bộ lọc vận tốc (v₀ = E/B = 2.5 → đi thẳng!)
              </button>
            </div>

            <SliderControl label="Điện tích q" value={qCharge} min={-2} max={2} step={0.5} unit="e" onChange={setQCharge} />
            <SliderControl label="Khối lượng m" value={mass} min={0.5} max={4} step={0.5} unit="u" onChange={setMass} />
            <SliderControl
              label="Vận tốc đầu v₀"
              value={v0}
              min={0.8}
              max={4.5}
              step={0.1}
              unit="m/s"
              onChange={(nv) => {
                setV0(nv);
                resetParticle(nv);
              }}
            />
            <SliderControl label="Cảm ứng từ B" value={Bfield} min={-2.5} max={2.5} step={0.1} unit="T" onChange={setBfield} />
            <SliderControl label="Điện trường E (vuông góc)" value={Efield} min={-4} max={4} step={0.2} unit="V/m" onChange={setEfield} />

            <div className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                onClick={() => setLorentzPlaying((p) => !p)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
              >
                {lorentzPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {lorentzPlaying ? 'Tạm dừng' : 'Tiếp tục'}
              </button>
              <button
                onClick={() => resetParticle(v0)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Bắn lại
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            {/* Interactive Magnet + Coil SVG */}
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-code)] p-3">
              <svg viewBox="0 0 600 175" className="w-full h-auto max-h-[180px]">
                {/* Bulb connected to coil */}
                <path d="M 270 120 L 270 155 L 480 155 L 480 120 M 330 120 L 330 142 L 450 142 L 450 120" fill="none" stroke="var(--text-secondary)" strokeWidth="2" />
                <circle
                  cx="465"
                  cy="98"
                  r={20 + bulbGlow * 12}
                  fill="#fbbf24"
                  opacity={bulbGlow * 0.35}
                />
                <circle
                  cx="465"
                  cy="98"
                  r="16"
                  fill={bulbGlow > 0.08 ? `rgba(251, 191, 36, ${0.25 + bulbGlow * 0.75})` : 'var(--bg-surface)'}
                  stroke="#fbbf24"
                  strokeWidth="2"
                />
                <text x="465" y="102" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace">
                  {emfLive >= 0 ? '+ε' : '−ε'}
                </text>

                {/* Coil loops at x=300 */}
                {Array.from({ length: 6 }).map((_, i) => (
                  <ellipse
                    key={i}
                    cx={275 + i * 10}
                    cy={82}
                    rx="11"
                    ry="38"
                    fill="none"
                    stroke={Math.abs(emfLive) > 0.6 ? (emfLive > 0 ? '#f59e0b' : '#22d3ee') : 'var(--accent)'}
                    strokeWidth="2.6"
                  />
                ))}

                {/* Bar Magnet */}
                {(() => {
                  const mxPx = 300 + magnetX * 95;
                  return (
                    <g transform={`translate(${mxPx - 58}, 64)`}>
                      <rect
                        x="0"
                        y="0"
                        width="58"
                        height="36"
                        rx="3"
                        fill={polarity === 1 ? '#3b82f6' : '#ef4444'}
                      />
                      <rect
                        x="58"
                        y="0"
                        width="58"
                        height="36"
                        rx="3"
                        fill={polarity === 1 ? '#ef4444' : '#3b82f6'}
                      />
                      <text x="29" y="23" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="14" fontFamily="monospace">
                        {polarity === 1 ? 'S' : 'N'}
                      </text>
                      <text x="87" y="23" textAnchor="middle" fill="#fff" fontWeight="bold" fontSize="14" fontFamily="monospace">
                        {polarity === 1 ? 'N' : 'S'}
                      </text>
                    </g>
                  );
                })()}

                <text x="14" y="20" fill="var(--text-muted)" fontSize="11" fontFamily="monospace">
                  Chiều dòng cảm ứng: {Math.abs(emfLive) < 0.2 ? '0 (đứng yên)' : emfLive > 0 ? 'Chiều dương (+)' : 'Chiều âm (−)'}
                </text>
              </svg>
            </div>

            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={faradayPlotRef} className="w-full block" style={{ height: 170 }} />
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <MetricTile label="Từ thông Φ(t)" value={`${computeFlux(magnetX, polarity).toFixed(2)} Wb`} tone="cyan" />
              <MetricTile label="Suất điện động ε" value={`${emfLive.toFixed(2)} V`} tone="amber" />
              <MetricTile label="Số vòng dây N" value={`${coilTurns} vòng`} tone="accent" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="\varepsilon_c = -N\frac{d\Phi_B}{dt}" />
            </div>

            <button
              onClick={() => setAutoOsc((a) => !a)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
            >
              {autoOsc ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {autoOsc ? 'Dừng dao động (để tự kéo tay)' : 'Tự động đưa nam châm qua lại'}
            </button>

            <SliderControl
              label="Kéo vị trí nam châm x"
              value={Number(magnetX.toFixed(2))}
              min={-2.4}
              max={2.4}
              step={0.05}
              unit="cm"
              onChange={(v) => {
                setAutoOsc(false);
                setMagnetX(v);
              }}
            />

            <SliderControl label="Số vòng cuộn dây N" value={coilTurns} min={10} max={100} step={5} onChange={setCoilTurns} />

            <button
              onClick={() => setPolarity((p) => (p === 1 ? -1 : 1))}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Đảo cực nam châm ({polarity === 1 ? 'S — N' : 'N — S'})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
