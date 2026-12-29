import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Zap, ToggleLeft, ToggleRight } from 'lucide-react';
import { MathTex, MetricTile, SliderControl, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type TabMode = 'dc' | 'rc';
type DCTopology = 'series-parallel' | 'two-loop' | 'wheatstone';

export function DCCircuitRCLab({ dark }: { dark: boolean }) {
  const [tab, setTab] = useState<TabMode>('dc');
  const [speed, setSpeed] = useState(1);

  // === TAB 1: DC KIRCHHOFF ===
  const [topology, setTopology] = useState<DCTopology>('series-parallel');
  const [E1, setE1] = useState(12);
  const [E2, setE2] = useState(6);
  const [R1, setR1] = useState(4);
  const [R2, setR2] = useState(6);
  const [R3, setR3] = useState(12);
  const [R4, setR4] = useState(8);
  const [Rg, setRg] = useState(10);
  const [switchClosed, setSwitchClosed] = useState(true);
  const [animPhase, setAnimPhase] = useState(0);

  // === TAB 2: RC CHARGE / DISCHARGE ===
  const [rcMode, setRcMode] = useState<'charge' | 'discharge'>('charge');
  const [rcE, setRcE] = useState(10);
  const [rcR, setRcR] = useState(10); // kOhm
  const [rcC, setRcC] = useState(200); // uF -> tau = R*C in seconds = (kOhm * uF)/1000
  const [rcPlaying, setRcPlaying] = useState(true);
  const [rcT, setRcT] = useState(0);
  const rcCanvasRef = useRef<HTMLCanvasElement>(null);

  // Subtle animation tick for DC current dots
  useEffect(() => {
    if (tab !== 'dc') return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setAnimPhase((p) => (p + dt * 45 * speed) % 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [tab, speed]);

  // Solve DC circuit exactly
  const dcResult = useMemo(() => {
    if (topology === 'series-parallel') {
      const rPar = switchClosed ? (R2 * R3) / (R2 + R3) : R2;
      const rEq = R1 + rPar;
      const I1 = E1 / rEq;
      const U1 = I1 * R1;
      const Upar = E1 - U1;
      const I2 = Upar / R2;
      const I3 = switchClosed ? Upar / R3 : 0;
      const Ptotal = E1 * I1;
      return {
        I1,
        I2,
        I3,
        Ig: 0,
        U1,
        U2: Upar,
        U3: Upar,
        rEq,
        Ptotal,
        balanced: false,
        note: switchClosed
          ? `R_tđ = R₁ + (R₂ ∥ R₃) = ${rEq.toFixed(2)} Ω`
          : `Công tắc K mở: R₃ hở mạch → R_tđ = R₁ + R₂ = ${rEq.toFixed(2)} Ω`,
      };
    }

    if (topology === 'two-loop') {
      // Loop 1 (left): E1 - I1*R1 - (I1 + I2)*R3 = 0  => (R1+R3)I1 + R3*I2 = E1
      // Loop 2 (right): E2 - I2*R2 - (I1 + I2)*R3 = 0 => R3*I1 + (R2+R3)I2 = E2
      // Where I3 = I1 + I2 flows downward through central branch R3
      const a11 = R1 + R3;
      const a12 = R3;
      const a21 = R3;
      const a22 = R2 + R3;
      const det = a11 * a22 - a12 * a21;
      const I1 = (E1 * a22 - E2 * a12) / det;
      const I2 = (a11 * E2 - a21 * E1) / det;
      const I3 = I1 + I2;
      const Ptotal = E1 * I1 + E2 * I2;
      return {
        I1,
        I2,
        I3,
        Ig: 0,
        U1: I1 * R1,
        U2: I2 * R2,
        U3: I3 * R3,
        rEq: 0,
        Ptotal,
        balanced: false,
        note: `Định luật nút: I₃ = I₁ + I₂ = ${I3.toFixed(2)} A (dấu âm = ngược chiều quy ước)`,
      };
    }

    // Wheatstone bridge: Top node = E1, Bottom node = 0
    // Left node A connected to Top via R1, Bottom via R3, Right node B via Rg
    // Right node B connected to Top via R2, Bottom via R4, Left node A via Rg
    // Nodal equations:
    // (1/R1 + 1/R3 + 1/Rg) Va - (1/Rg) Vb = E1/R1
    // -(1/Rg) Va + (1/R2 + 1/R4 + 1/Rg) Vb = E1/R2
    const g1 = 1 / R1;
    const g2 = 1 / R2;
    const g3 = 1 / R3;
    const g4 = 1 / R4;
    const gg = switchClosed ? 1 / Rg : 0;
    const A11 = g1 + g3 + gg;
    const A12 = -gg;
    const A21 = -gg;
    const A22 = g2 + g4 + gg;
    const det = A11 * A22 - A12 * A21;
    const b1 = E1 * g1;
    const b2 = E1 * g2;
    const Va = (b1 * A22 - b2 * A12) / det;
    const Vb = (A11 * b2 - A21 * b1) / det;
    const I1 = (E1 - Va) * g1;
    const I2 = (E1 - Vb) * g2;
    const I3 = Va * g3;
    const Ig = switchClosed ? (Va - Vb) * gg : 0;
    const Itot = I1 + I2;
    const rEq = Itot > 1e-9 ? E1 / Itot : Infinity;
    const balanced = Math.abs(R1 * R4 - R2 * R3) < 0.05;
    return {
      I1,
      I2,
      I3,
      Ig,
      U1: Va - Vb,
      U2: Va,
      U3: Vb,
      rEq,
      Ptotal: E1 * Itot,
      balanced,
      note: balanced
        ? `Cầu cân bằng! R₁·R₄ = R₂·R₃ = ${(R1 * R4).toFixed(1)} → U_AB = 0, I_g = 0`
        : `U_AB = V_A − V_B = ${(Va - Vb).toFixed(2)} V · I_g = ${(Ig * 1000).toFixed(1)} mA`,
    };
  }, [topology, E1, E2, R1, R2, R3, R4, Rg, switchClosed]);

  // RC time constant tau = R(kOhm) * C(uF) / 1000 (seconds)
  const tau = useMemo(() => (rcR * rcC) / 1000, [rcR, rcC]);
  const tMax = Math.max(5 * tau, 1);

  useEffect(() => {
    if (tab !== 'rc' || !rcPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setRcT((prev) => {
        const next = prev + dt * (tMax / 8) * speed;
        return next >= tMax ? tMax : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [tab, rcPlaying, tMax, speed]);

  // Instantaneous RC values
  const rcNow = useMemo(() => {
    const exp = Math.exp(-rcT / tau);
    const uC = rcMode === 'charge' ? rcE * (1 - exp) : rcE * exp;
    const iMa = (rcMode === 'charge' ? (rcE / rcR) * exp : -(rcE / rcR) * exp); // mA since R in kOhm
    const qUc = rcC * uC; // uC
    const energyMj = 0.5 * (rcC * 1e-6) * uC * uC * 1000; // mJ
    return { uC, iMa, qUc, energyMj };
  }, [rcT, tau, rcMode, rcE, rcR, rcC]);

  // Draw RC plot
  useEffect(() => {
    if (tab !== 'rc') return;
    const canvas = rcCanvasRef.current;
    if (!canvas) return;
    const w = canvas.parentElement?.clientWidth || 640;
    const h = 250;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const padL = 46;
    const padR = 24;
    const padT = 24;
    const padB = 34;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    // Grid & axes
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let k = 1; k <= 5; k++) {
      const gx = padL + (k * tau / tMax) * pw;
      if (gx <= padL + pw + 1) {
        ctx.beginPath();
        ctx.moveTo(gx, padT);
        ctx.lineTo(gx, padT + ph);
        ctx.stroke();
        ctx.fillStyle = pal.textMuted;
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${k}τ`, gx, padT + ph + 15);
      }
    }

    // Horizontal reference at 63.2% / 36.8%
    const refPct = rcMode === 'charge' ? 0.632 : 0.368;
    const refY = padT + ph * (1 - refPct);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = pal.amber;
    ctx.beginPath();
    ctx.moveTo(padL, refY);
    ctx.lineTo(padL + pw, refY);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(padL + pw, padT + ph);
    ctx.stroke();

    // u_C(t) curve
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    const steps = 160;
    for (let s = 0; s <= steps; s++) {
      const t = (s / steps) * tMax;
      const frac = rcMode === 'charge' ? 1 - Math.exp(-t / tau) : Math.exp(-t / tau);
      const x = padL + (t / tMax) * pw;
      const y = padT + ph * (1 - frac);
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // |i(t)| curve (normalized to I_0 = E/R)
    ctx.strokeStyle = pal.cyan;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 3]);
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const t = (s / steps) * tMax;
      const frac = Math.exp(-t / tau);
      const x = padL + (t / tMax) * pw;
      const y = padT + ph * (1 - frac);
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Current time marker
    const curX = padL + (rcT / tMax) * pw;
    const curUFrac = rcNow.uC / Math.max(0.01, rcE);
    const curIFrac = Math.abs(rcNow.iMa) / Math.max(0.001, rcE / rcR);

    ctx.strokeStyle = pal.textMuted;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(curX, padT);
    ctx.lineTo(curX, padT + ph);
    ctx.stroke();

    ctx.fillStyle = pal.accent;
    ctx.beginPath();
    ctx.arc(curX, padT + ph * (1 - curUFrac), 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = pal.cyan;
    ctx.beginPath();
    ctx.arc(curX, padT + ph * (1 - curIFrac), 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Labels
    ctx.fillStyle = pal.text;
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('— u_C(t) / E', padL + 8, padT + 14);
    ctx.fillStyle = pal.cyan;
    ctx.fillText('--- |i(t)| / I₀', padL + 115, padT + 14);
    ctx.fillStyle = pal.amber;
    ctx.fillText(rcMode === 'charge' ? '63.2% tại t = τ' : '36.8% tại t = τ', padL + 235, padT + 14);

    ctx.fillStyle = pal.textMuted;
    ctx.textAlign = 'right';
    ctx.fillText(`${rcE.toFixed(0)}V`, padL - 6, padT + 6);
    ctx.fillText('0', padL - 6, padT + ph + 3);
  }, [tab, rcMode, rcE, rcR, rcC, tau, tMax, rcT, rcNow, dark]);

  // Helper to render moving current dots along a line segment
  const renderFlowDots = (x1: number, y1: number, x2: number, y2: number, current: number, color = '#22d3ee') => {
    if (Math.abs(current) < 0.01) return null;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const count = Math.max(2, Math.floor(len / 48));
    const dir = current >= 0 ? 1 : -1;
    const speed = Math.min(3.2, Math.max(0.4, Math.abs(current) * 0.9));
    return Array.from({ length: count }).map((_, idx) => {
      const base = (idx / count + (dir * animPhase * speed * 0.008)) % 1;
      const t = base < 0 ? base + 1 : base;
      return (
        <circle
          key={`${x1}-${y1}-${x2}-${y2}-${idx}`}
          cx={x1 + dx * t}
          cy={y1 + dy * t}
          r={3.2}
          fill={color}
          opacity={0.9}
        />
      );
    });
  };

  return (
    <div className="space-y-4">
      {/* Mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTab('dc')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              tab === 'dc'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            1. Mạch DC & Định luật Kirchhoff
          </button>
          <button
            onClick={() => {
              setTab('rc');
              setRcT(0);
              setRcPlaying(true);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              tab === 'rc'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            2. Mạch Nạp – Xả tụ RC (τ = RC)
          </button>
        </div>
        <SpeedControl value={speed} onChange={setSpeed} />
      </div>

      {tab === 'dc' ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            {/* Topology selector */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['series-parallel', 'Hỗn hợp R₁ + (R₂ ∥ R₃)'],
                  ['two-loop', 'Kirchhoff 2 vòng (2 nguồn)'],
                  ['wheatstone', 'Mạch cầu Wheatstone'],
                ] as [DCTopology, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setTopology(id)}
                  className={`px-2.5 py-1 rounded text-xs font-mono border cursor-pointer ${
                    topology === id
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Interactive SVG Circuit */}
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-code)] p-3 overflow-x-auto">
              <svg viewBox="0 0 600 280" className="w-full h-auto max-h-[290px]">
                {topology === 'series-parallel' && (
                  <>
                    {/* Outer loop wires */}
                    <path
                      d="M 80 220 L 80 60 L 180 60 M 260 60 L 350 60 L 350 100 M 350 180 L 350 220 L 80 220"
                      fill="none"
                      stroke="var(--text-secondary)"
                      strokeWidth="2.5"
                    />
                    {/* Branch R3 */}
                    <path
                      d="M 350 60 L 500 60 L 500 100 M 500 180 L 500 220 L 350 220"
                      fill="none"
                      stroke={switchClosed ? 'var(--text-secondary)' : 'var(--border-strong)'}
                      strokeWidth="2.5"
                      strokeDasharray={switchClosed ? undefined : '5 5'}
                    />
                    {/* Current dots */}
                    {renderFlowDots(80, 220, 80, 60, dcResult.I1)}
                    {renderFlowDots(80, 60, 350, 60, dcResult.I1)}
                    {renderFlowDots(350, 60, 350, 220, dcResult.I2, '#34d399')}
                    {switchClosed && renderFlowDots(350, 60, 500, 60, dcResult.I3, '#f59e0b')}
                    {switchClosed && renderFlowDots(500, 60, 500, 220, dcResult.I3, '#f59e0b')}
                    {renderFlowDots(350, 220, 80, 220, dcResult.I1)}

                    {/* Battery E1 */}
                    <rect x="64" y="116" width="32" height="48" fill="var(--bg-code)" />
                    <line x1="62" y1="126" x2="98" y2="126" stroke="#f43f5e" strokeWidth="3.5" />
                    <line x1="70" y1="152" x2="90" y2="152" stroke="#38bdf8" strokeWidth="3.5" />
                    <text x="48" y="132" fill="#f43f5e" fontSize="13" fontWeight="bold">+</text>
                    <text x="18" y="146" fill="var(--text-primary)" fontSize="12" fontFamily="monospace">E₁={E1}V</text>

                    {/* R1 */}
                    <rect x="180" y="46" width="80" height="28" rx="4" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="2" />
                    <text x="220" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="monospace">R₁={R1}Ω</text>
                    <text x="220" y="36" textAnchor="middle" fill="#22d3ee" fontSize="11" fontFamily="monospace">I₁={dcResult.I1.toFixed(2)}A · {dcResult.U1.toFixed(1)}V</text>

                    {/* R2 */}
                    <rect x="334" y="100" width="32" height="80" rx="4" fill="var(--bg-surface)" stroke="#34d399" strokeWidth="2" />
                    <text x="318" y="144" textAnchor="end" fill="var(--text-primary)" fontSize="12" fontFamily="monospace">R₂={R2}Ω</text>
                    <text x="318" y="160" textAnchor="end" fill="#34d399" fontSize="11" fontFamily="monospace">I₂={dcResult.I2.toFixed(2)}A</text>

                    {/* R3 + Switch K */}
                    <rect x="484" y="100" width="32" height="80" rx="4" fill="var(--bg-surface)" stroke="#f59e0b" strokeWidth="2" opacity={switchClosed ? 1 : 0.45} />
                    <text x="524" y="140" fill="var(--text-primary)" fontSize="12" fontFamily="monospace">R₃={R3}Ω</text>
                    <text x="524" y="156" fill="#f59e0b" fontSize="11" fontFamily="monospace">I₃={dcResult.I3.toFixed(2)}A</text>

                    {/* Interactive switch K */}
                    <g onClick={() => setSwitchClosed((s) => !s)} className="cursor-pointer">
                      <rect x="405" y="44" width="44" height="30" rx="4" fill="var(--bg-code)" />
                      <circle cx="412" cy="60" r="3.5" fill="var(--accent)" />
                      <circle cx="444" cy="60" r="3.5" fill="var(--accent)" />
                      <line
                        x1="412"
                        y1="60"
                        x2={switchClosed ? 444 : 438}
                        y2={switchClosed ? 60 : 44}
                        stroke="var(--accent)"
                        strokeWidth="3"
                      />
                      <text x="428" y="34" textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="monospace">
                        K ({switchClosed ? 'ĐÓNG' : 'MỞ'})
                      </text>
                    </g>
                  </>
                )}

                {topology === 'two-loop' && (
                  <>
                    {/* Left loop + right loop + center */}
                    <path
                      d="M 80 225 L 80 55 L 520 55 L 520 225 L 80 225 M 300 55 L 300 225"
                      fill="none"
                      stroke="var(--text-secondary)"
                      strokeWidth="2.5"
                    />
                    {renderFlowDots(80, 225, 80, 55, dcResult.I1, '#22d3ee')}
                    {renderFlowDots(80, 55, 300, 55, dcResult.I1, '#22d3ee')}
                    {renderFlowDots(520, 225, 520, 55, dcResult.I2, '#f59e0b')}
                    {renderFlowDots(520, 55, 300, 55, dcResult.I2, '#f59e0b')}
                    {renderFlowDots(300, 55, 300, 225, dcResult.I3, '#34d399')}

                    {/* Battery E1 */}
                    <rect x="64" y="116" width="32" height="48" fill="var(--bg-code)" />
                    <line x1="62" y1="126" x2="98" y2="126" stroke="#f43f5e" strokeWidth="3.5" />
                    <line x1="70" y1="152" x2="90" y2="152" stroke="#38bdf8" strokeWidth="3.5" />
                    <text x="16" y="144" fill="var(--text-primary)" fontSize="12" fontFamily="monospace">E₁={E1}V</text>

                    {/* Battery E2 */}
                    <rect x="504" y="116" width="32" height="48" fill="var(--bg-code)" />
                    <line x1="502" y1="126" x2="538" y2="126" stroke="#f43f5e" strokeWidth="3.5" />
                    <line x1="510" y1="152" x2="530" y2="152" stroke="#38bdf8" strokeWidth="3.5" />
                    <text x="544" y="144" fill="var(--text-primary)" fontSize="12" fontFamily="monospace">E₂={E2}V</text>

                    {/* R1 */}
                    <rect x="150" y="41" width="80" height="28" rx="4" fill="var(--bg-surface)" stroke="#22d3ee" strokeWidth="2" />
                    <text x="190" y="59" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="monospace">R₁={R1}Ω</text>
                    <text x="190" y="31" textAnchor="middle" fill="#22d3ee" fontSize="11" fontFamily="monospace">I₁={dcResult.I1.toFixed(2)}A</text>

                    {/* R2 */}
                    <rect x="370" y="41" width="80" height="28" rx="4" fill="var(--bg-surface)" stroke="#f59e0b" strokeWidth="2" />
                    <text x="410" y="59" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="monospace">R₂={R2}Ω</text>
                    <text x="410" y="31" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="monospace">I₂={dcResult.I2.toFixed(2)}A</text>

                    {/* R3 center */}
                    <rect x="284" y="100" width="32" height="80" rx="4" fill="var(--bg-surface)" stroke="#34d399" strokeWidth="2" />
                    <text x="324" y="136" fill="var(--text-primary)" fontSize="12" fontFamily="monospace">R₃={R3}Ω</text>
                    <text x="324" y="154" fill="#34d399" fontSize="11" fontFamily="monospace">I₃={dcResult.I3.toFixed(2)}A</text>

                    {/* Node dot */}
                    <circle cx="300" cy="55" r="4.5" fill="var(--accent)" />
                    <text x="300" y="44" textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="monospace">Nút A</text>
                  </>
                )}

                {topology === 'wheatstone' && (
                  <>
                    {/* Diamond bridge */}
                    <path
                      d="M 90 230 L 90 45 L 330 45 L 220 140 L 330 235 L 90 235 M 330 45 L 440 140 L 330 235"
                      fill="none"
                      stroke="var(--text-secondary)"
                      strokeWidth="2.5"
                    />
                    <line
                      x1="220"
                      y1="140"
                      x2="440"
                      y2="140"
                      stroke={dcResult.balanced ? '#34d399' : '#f43f5e'}
                      strokeWidth="2.5"
                      strokeDasharray={switchClosed ? undefined : '5 5'}
                    />
                    {renderFlowDots(330, 45, 220, 140, dcResult.I1, '#22d3ee')}
                    {renderFlowDots(330, 45, 440, 140, dcResult.I2, '#f59e0b')}
                    {renderFlowDots(220, 140, 330, 235, dcResult.I3, '#22d3ee')}
                    {switchClosed && renderFlowDots(220, 140, 440, 140, dcResult.Ig, '#f43f5e')}

                    {/* Battery */}
                    <rect x="74" y="116" width="32" height="48" fill="var(--bg-code)" />
                    <line x1="72" y1="126" x2="108" y2="126" stroke="#f43f5e" strokeWidth="3.5" />
                    <line x1="80" y1="152" x2="100" y2="152" stroke="#38bdf8" strokeWidth="3.5" />
                    <text x="16" y="144" fill="var(--text-primary)" fontSize="12" fontFamily="monospace">E={E1}V</text>

                    {/* Labels */}
                    <rect x="235" y="72" width="66" height="24" rx="4" fill="var(--bg-surface)" stroke="#22d3ee" strokeWidth="1.5" />
                    <text x="268" y="88" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace">R₁={R1}Ω</text>

                    <rect x="360" y="72" width="66" height="24" rx="4" fill="var(--bg-surface)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="393" y="88" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace">R₂={R2}Ω</text>

                    <rect x="235" y="182" width="66" height="24" rx="4" fill="var(--bg-surface)" stroke="#22d3ee" strokeWidth="1.5" />
                    <text x="268" y="198" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace">R₃={R3}Ω</text>

                    <rect x="360" y="182" width="66" height="24" rx="4" fill="var(--bg-surface)" stroke="#f59e0b" strokeWidth="1.5" />
                    <text x="393" y="198" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace">R₄={R4}Ω</text>

                    {/* Galvanometer Rg */}
                    <circle cx="330" cy="140" r="18" fill="var(--bg-surface)" stroke={dcResult.balanced ? '#34d399' : '#f43f5e'} strokeWidth="2" />
                    <text x="330" y="144" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="bold" fontFamily="monospace">G</text>
                    <text x="330" y="114" textAnchor="middle" fill={dcResult.balanced ? '#34d399' : '#f43f5e'} fontSize="11" fontFamily="monospace">
                      I_g = {(dcResult.Ig * 1000).toFixed(1)} mA
                    </text>

                    <circle cx="220" cy="140" r="4" fill="var(--accent)" />
                    <text x="204" y="144" textAnchor="end" fill="var(--accent)" fontSize="11" fontFamily="monospace">A</text>
                    <circle cx="440" cy="140" r="4" fill="var(--accent)" />
                    <text x="454" y="144" fill="var(--accent)" fontSize="11" fontFamily="monospace">B</text>
                  </>
                )}
              </svg>
              <div className="mt-2 text-xs font-mono text-[var(--text-secondary)] px-1">{dcResult.note}</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label="Dòng nhánh I₁" value={`${dcResult.I1.toFixed(2)} A`} tone="cyan" />
              <MetricTile label="Dòng nhánh I₂" value={`${dcResult.I2.toFixed(2)} A`} tone="amber" />
              <MetricTile
                label={topology === 'wheatstone' ? 'Dòng cầu I_g' : 'Dòng nhánh I₃'}
                value={topology === 'wheatstone' ? `${(dcResult.Ig * 1000).toFixed(1)} mA` : `${dcResult.I3.toFixed(2)} A`}
                tone={dcResult.balanced ? 'green' : 'accent'}
              />
              <MetricTile label="Công suất nguồn P" value={`${dcResult.Ptotal.toFixed(2)} W`} tone="green" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="\sum I_{\text{vào}} = \sum I_{\text{ra}}, \quad \sum \mathcal{E} = \sum IR" />
            </div>

            {topology !== 'two-loop' && (
              <button
                onClick={() => setSwitchClosed((s) => !s)}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
              >
                {switchClosed ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                {topology === 'wheatstone'
                  ? `Nhánh điện kế G: ${switchClosed ? 'ĐANG ĐÓNG' : 'ĐANG NGẮT'}`
                  : `Công tắc K nhánh R₃: ${switchClosed ? 'ĐANG ĐÓNG' : 'ĐANG MỞ'}`}
              </button>
            )}

            {topology === 'wheatstone' && (
              <button
                onClick={() => {
                  setR1(4);
                  setR2(8);
                  setR3(6);
                  setR4(12);
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" /> Preset Cầu cân bằng (4·12 = 8·6)
              </button>
            )}

            <SliderControl label="Suất điện động E₁" value={E1} min={2} max={24} step={1} unit="V" onChange={setE1} />
            {topology === 'two-loop' && (
              <SliderControl label="Suất điện động E₂" value={E2} min={2} max={24} step={1} unit="V" onChange={setE2} />
            )}
            <SliderControl label="Điện trở R₁" value={R1} min={1} max={20} step={1} unit="Ω" onChange={setR1} />
            <SliderControl label="Điện trở R₂" value={R2} min={1} max={20} step={1} unit="Ω" onChange={setR2} />
            <SliderControl label="Điện trở R₃" value={R3} min={1} max={20} step={1} unit="Ω" onChange={setR3} />
            {topology === 'wheatstone' && (
              <>
                <SliderControl label="Điện trở R₄" value={R4} min={1} max={20} step={1} unit="Ω" onChange={setR4} />
                <SliderControl label="Điện trở điện kế R_g" value={Rg} min={2} max={30} step={1} unit="Ω" onChange={setRg} />
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={rcCanvasRef} className="w-full block" style={{ height: 250 }} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label="Hằng số thời gian τ = RC" value={`${tau.toFixed(2)} s`} sub={`5τ = ${(5 * tau).toFixed(2)} s`} tone="amber" />
              <MetricTile label="Hiệu điện thế tụ u_C(t)" value={`${rcNow.uC.toFixed(2)} V`} sub={`${((rcNow.uC / rcE) * 100).toFixed(1)}% E`} tone="accent" />
              <MetricTile label="Dòng điện i(t)" value={`${rcNow.iMa.toFixed(2)} mA`} sub={`t = ${rcT.toFixed(2)} s`} tone="cyan" />
              <MetricTile label="Năng lượng tụ W_C" value={`${rcNow.energyMj.toFixed(2)} mJ`} sub={`q = ${rcNow.qUc.toFixed(0)} µC`} tone="green" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex
                tex={
                  rcMode === 'charge'
                    ? 'u_C(t) = E(1 - e^{-t/RC}), \\quad i(t) = \\frac{E}{R}e^{-t/RC}'
                    : 'u_C(t) = E e^{-t/RC}, \\quad i(t) = -\\frac{E}{R}e^{-t/RC}'
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => {
                  setRcMode('charge');
                  setRcT(0);
                  setRcPlaying(true);
                }}
                className={`px-2.5 py-1.5 rounded text-xs font-mono border cursor-pointer ${
                  rcMode === 'charge'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                Nạp tụ (Charge)
              </button>
              <button
                onClick={() => {
                  setRcMode('discharge');
                  setRcT(0);
                  setRcPlaying(true);
                }}
                className={`px-2.5 py-1.5 rounded text-xs font-mono border cursor-pointer ${
                  rcMode === 'discharge'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                Xả tụ (Discharge)
              </button>
            </div>

            <SliderControl label="Nguồn điện E" value={rcE} min={2} max={24} step={1} unit="V" onChange={setRcE} />
            <SliderControl label="Điện trở R" value={rcR} min={2} max={50} step={1} unit="kΩ" onChange={setRcR} />
            <SliderControl label="Điện dung C" value={rcC} min={50} max={500} step={25} unit="µF" onChange={setRcC} />

            <div className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                onClick={() => setRcPlaying((p) => !p)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
              >
                {rcPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {rcPlaying ? 'Tạm dừng' : 'Chạy tiếp'}
              </button>
              <button
                onClick={() => {
                  setRcT(0);
                  setRcPlaying(true);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
