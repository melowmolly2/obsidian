import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { MathTex, MetricTile, SliderControl, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type TabMode = 'incline' | 'atwood';

export function NewtonFBDLab({ dark }: { dark: boolean }) {
  const [tab, setTab] = useState<TabMode>('incline');
  const [speed, setSpeed] = useState(1);
  const g = 9.81;

  // === TAB 1: INCLINED PLANE + FRICTION + FBD ===
  const [mass, setMass] = useState(4.0);
  const [thetaDeg, setThetaDeg] = useState(28);
  const [muS, setMuS] = useState(0.45);
  const [muK, setMuK] = useState(0.3);
  const [fPull, setFPull] = useState(0); // force pulling UP the ramp (N)
  const [incPlaying, setIncPlaying] = useState(true);

  const incCanvasRef = useRef<HTMLCanvasElement>(null);
  const incStateRef = useRef({ s: 0.45, v: 0 }); // s in [0..1] along ramp (0 = top, 1 = bottom)

  const incPhysics = useMemo(() => {
    const rad = (thetaDeg * Math.PI) / 180;
    const P = mass * g;
    const Ppar = P * Math.sin(rad); // down the ramp (+)
    const N = P * Math.cos(rad);
    const fsMax = muS * N;
    const fk = muK * N;
    // Net driving force along ramp (+ = down ramp, - = up ramp)
    const fDrive = Ppar - fPull;

    let state: 'static' | 'slide-down' | 'slide-up' = 'static';
    let friction = -fDrive; // opposes fDrive
    let accel = 0;

    if (Math.abs(fDrive) <= fsMax + 1e-6) {
      state = 'static';
      friction = -fDrive;
      accel = 0;
    } else if (fDrive > 0) {
      state = 'slide-down';
      friction = -fk;
      accel = (fDrive - fk) / mass;
    } else {
      state = 'slide-up';
      friction = fk;
      accel = (fDrive + fk) / mass;
    }

    const critAngleDeg = (Math.atan(muS) * 180) / Math.PI;
    return { P, Ppar, N, fsMax, fk, fDrive, friction, accel, state, critAngleDeg };
  }, [mass, thetaDeg, muS, muK, fPull]);

  const resetIncline = () => {
    incStateRef.current = { s: 0.45, v: 0 };
    setIncPlaying(true);
  };

  useEffect(() => {
    if (tab !== 'incline') return;
    let raf = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.035, (now - last) / 1000) * speed;
      last = now;
      const st = incStateRef.current;

      if (incPlaying && Math.abs(incPhysics.accel) > 1e-4) {
        st.v += incPhysics.accel * dt;
        st.s += st.v * dt * 0.12;
        if (st.s > 0.88) {
          st.s = 0.14;
          st.v = 0;
        } else if (st.s < 0.12) {
          st.s = 0.85;
          st.v = 0;
        }
      } else if (incPhysics.state === 'static') {
        st.v = 0;
      }

      const canvas = incCanvasRef.current;
      if (canvas) {
        const w = canvas.parentElement?.clientWidth || 640;
        const h = 300;
        const ctx = setupHiDPICanvas(canvas, w, h);
        if (ctx) {
          const pal = getCanvasPalette(dark);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);

          const rad = (thetaDeg * Math.PI) / 180;
          const baseY = h - 38;
          const rightX = w - 65;
          const rampLenPx = Math.min(430, w - 150);
          const topX = rightX - rampLenPx * Math.cos(rad);
          const topY = baseY - rampLenPx * Math.sin(rad);

          // Ramp triangle
          ctx.beginPath();
          ctx.moveTo(topX, topY);
          ctx.lineTo(rightX, baseY);
          ctx.lineTo(topX, baseY);
          ctx.closePath();
          ctx.fillStyle = dark ? 'rgba(148,163,184,0.12)' : 'rgba(100,116,139,0.12)';
          ctx.fill();
          ctx.strokeStyle = pal.axis;
          ctx.lineWidth = 2;
          ctx.stroke();

          // Angle label
          ctx.fillStyle = pal.textMuted;
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillText(`θ = ${thetaDeg}°`, rightX - 68, baseY - 8);

          // Block center along ramp
          const ux = Math.cos(rad); // down-ramp unit vector
          const uy = Math.sin(rad);
          const nx = Math.sin(rad); // outward normal (up-right)
          const ny = -Math.cos(rad);

          const bx = topX + st.s * rampLenPx * ux + 18 * nx;
          const by = topY + st.s * rampLenPx * uy + 18 * ny;

          // Draw rotated block
          ctx.save();
          ctx.translate(bx, by);
          ctx.rotate(rad);
          ctx.fillStyle = pal.accent;
          ctx.fillRect(-24, -18, 48, 36);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 11px JetBrains Mono, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${mass}kg`, 0, 0);
          ctx.restore();

          // Vector drawing helper
          const drawVec = (dx: number, dy: number, color: string, label: string) => {
            if (Math.hypot(dx, dy) < 4) return;
            const ex = bx + dx;
            const ey = by + dy;
            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(ex, ey);
            ctx.stroke();
            const ang = Math.atan2(dy, dx);
            ctx.beginPath();
            ctx.moveTo(ex, ey);
            ctx.lineTo(ex - 8 * Math.cos(ang - 0.4), ey - 8 * Math.sin(ang - 0.4));
            ctx.lineTo(ex - 8 * Math.cos(ang + 0.4), ey - 8 * Math.sin(ang + 0.4));
            ctx.closePath();
            ctx.fill();
            ctx.font = 'bold 11px JetBrains Mono, monospace';
            ctx.textAlign = 'left';
            ctx.fillText(label, ex + 5, ey + 4);
          };

          const fScale = 1.65;
          // Gravity P (straight down)
          drawVec(0, Math.min(95, incPhysics.P * fScale), '#f43f5e', `P=${incPhysics.P.toFixed(1)}N`);
          // Normal N
          const nLen = Math.min(90, incPhysics.N * fScale);
          drawVec(nx * nLen, ny * nLen, '#38bdf8', `N=${incPhysics.N.toFixed(1)}N`);
          // Friction F_ms (along ramp)
          const frLen = Math.min(85, Math.abs(incPhysics.friction) * fScale);
          const frSign = incPhysics.friction >= 0 ? 1 : -1;
          drawVec(ux * frLen * frSign, uy * frLen * frSign, '#f59e0b', `F_ms=${Math.abs(incPhysics.friction).toFixed(1)}N`);
          // Applied pulling force F_kéo (up the ramp = -u)
          if (fPull > 0.5) {
            const pLen = Math.min(90, fPull * fScale);
            drawVec(-ux * pLen, -uy * pLen, '#34d399', `F_kéo=${fPull}N`);
          }

          // Status badge
          ctx.fillStyle = incPhysics.state === 'static' ? pal.green : pal.amber;
          ctx.font = 'bold 12px JetBrains Mono, monospace';
          ctx.textAlign = 'left';
          ctx.fillText(
            incPhysics.state === 'static'
              ? 'TRẠNG THÁI: ĐỨNG YÊN (Ma sát nghỉ giữ cân bằng)'
              : incPhysics.state === 'slide-down'
              ? `TRẠNG THÁI: TRƯỢT XUỐNG (a = ${incPhysics.accel.toFixed(2)} m/s²)`
              : `TRẠNG THÁI: KÉO LÊN DỐC (a = ${Math.abs(incPhysics.accel).toFixed(2)} m/s²)`,
            14,
            22
          );
        }
      }

      if (incPlaying) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [tab, mass, thetaDeg, muS, muK, fPull, incPlaying, incPhysics, speed, dark]);

  // === TAB 2: ATWOOD MACHINE ===
  const [mA, setMA] = useState(3.0);
  const [mB, setMB] = useState(5.0);
  const [mPulley, setMPulley] = useState(0.0);
  const [atPlaying, setAtPlaying] = useState(true);
  const [atY, setAtY] = useState(0); // displacement of B downward (-60..+60 px)
  const atVelRef = useRef(0);

  const atwood = useMemo(() => {
    const accel = ((mB - mA) * g) / (mA + mB + 0.5 * mPulley);
    const T1 = mA * (g + accel);
    const T2 = mB * (g - accel);
    return { accel, T1, T2 };
  }, [mA, mB, mPulley]);

  useEffect(() => {
    if (tab !== 'atwood' || !atPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.035, (now - last) / 1000) * speed;
      last = now;
      atVelRef.current += atwood.accel * dt * 16;
      setAtY((prev) => {
        const next = prev + atVelRef.current * dt;
        if (next > 58 || next < -58) {
          atVelRef.current = 0;
          return 0;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [tab, atPlaying, atwood.accel, speed]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTab('incline')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              tab === 'incline'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            1. Mặt phẳng nghiêng & Biểu đồ lực FBD
          </button>
          <button
            onClick={() => {
              setTab('atwood');
              atVelRef.current = 0;
              setAtY(0);
              setAtPlaying(true);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              tab === 'atwood'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            2. Hệ ròng rọc Atwood (Có/Không khối lượng ròng rọc)
          </button>
        </div>
        <SpeedControl value={speed} onChange={setSpeed} />
      </div>

      {tab === 'incline' ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={incCanvasRef} className="w-full block" style={{ height: 300 }} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label="Phản lực N" value={`${incPhysics.N.toFixed(1)} N`} sub="mg cos θ" tone="cyan" />
              <MetricTile label="Ma sát nghỉ cực đại" value={`${incPhysics.fsMax.toFixed(1)} N`} sub={`Góc trượt: ${incPhysics.critAngleDeg.toFixed(1)}°`} tone="amber" />
              <MetricTile label="Lực ma sát thực" value={`${Math.abs(incPhysics.friction).toFixed(1)} N`} sub={incPhysics.state === 'static' ? 'Ma sát nghỉ' : 'Ma sát trượt'} tone="green" />
              <MetricTile label="Gia tốc a" value={`${Math.abs(incPhysics.accel).toFixed(2)} m/s²`} sub={incPhysics.state === 'static' ? 'Cân bằng' : incPhysics.state === 'slide-down' ? 'Xuống dốc' : 'Lên dốc'} tone="accent" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="f_{s,\max} = \mu_s N, \quad a = \frac{mg\sin\theta - F_{\text{kéo}} - f_k}{m}" />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => {
                  setThetaDeg(20);
                  setMuS(0.5);
                  setMuK(0.35);
                  setFPull(0);
                  resetIncline();
                }}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Sparkles className="w-3 h-3" /> Đứng yên
              </button>
              <button
                onClick={() => {
                  setThetaDeg(35);
                  setMuS(0.45);
                  setMuK(0.25);
                  setFPull(0);
                  resetIncline();
                }}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Sparkles className="w-3 h-3" /> Trượt xuống
              </button>
            </div>

            <SliderControl label="Khối lượng m" value={mass} min={1} max={10} step={0.5} unit="kg" onChange={setMass} />
            <SliderControl label="Góc nghiêng θ" value={thetaDeg} min={5} max={55} step={1} unit="°" onChange={setThetaDeg} />
            <SliderControl label="Ma sát nghỉ μ_s" value={muS} min={0.05} max={0.9} step={0.05} onChange={(v) => { setMuS(v); if (muK > v) setMuK(v); }} />
            <SliderControl label="Ma sát trượt μ_k" value={muK} min={0} max={muS} step={0.05} onChange={setMuK} />
            <SliderControl label="Lực kéo lên dốc F_kéo" value={fPull} min={0} max={80} step={2} unit="N" onChange={setFPull} />

            <div className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                onClick={() => setIncPlaying((p) => !p)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
              >
                {incPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {incPlaying ? 'Tạm dừng' : 'Tiếp tục'}
              </button>
              <button
                onClick={resetIncline}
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
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-code)] p-3">
              <svg viewBox="0 0 560 285" className="w-full h-auto max-h-[290px]">
                {/* Ceiling mount */}
                <line x1="210" y1="16" x2="350" y2="16" stroke="var(--text-muted)" strokeWidth="4" />
                <line x1="280" y1="16" x2="280" y2="62" stroke="var(--text-secondary)" strokeWidth="3" />

                {/* Pulley */}
                <g transform={`translate(280, 62) rotate(${atY * 2.2})`}>
                  <circle cx="0" cy="0" r="32" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="3" />
                  <line x1="-26" y1="0" x2="26" y2="0" stroke="var(--text-muted)" strokeWidth="1.5" />
                  <line x1="0" y1="-26" x2="0" y2="26" stroke="var(--text-muted)" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="5" fill="var(--accent)" />
                </g>

                {/* Strings */}
                <line x1="248" y1="62" x2="248" y2={165 - atY} stroke="var(--text-secondary)" strokeWidth="2.2" />
                <line x1="312" y1="62" x2="312" y2={165 + atY} stroke="var(--text-secondary)" strokeWidth="2.2" />

                {/* Tension arrows */}
                <line x1="248" y1={165 - atY} x2="248" y2={125 - atY} stroke="#34d399" strokeWidth="2.5" />
                <text x="236" y={132 - atY} textAnchor="end" fill="#34d399" fontSize="11" fontFamily="monospace">T₁={atwood.T1.toFixed(1)}N</text>
                <line x1="312" y1={165 + atY} x2="312" y2={125 + atY} stroke="#34d399" strokeWidth="2.5" />
                <text x="324" y={132 + atY} fill="#34d399" fontSize="11" fontFamily="monospace">T₂={atwood.T2.toFixed(1)}N</text>

                {/* Block m1 (left) */}
                <rect x="224" y={165 - atY} width="48" height="44" rx="4" fill="#38bdf8" />
                <text x="248" y={191 - atY} textAnchor="middle" fill="#0f172a" fontWeight="bold" fontSize="12" fontFamily="monospace">m₁={mA}</text>
                <line x1="248" y1={209 - atY} x2="248" y2={245 - atY} stroke="#f43f5e" strokeWidth="2.5" />
                <text x="236" y={244 - atY} textAnchor="end" fill="#f43f5e" fontSize="11" fontFamily="monospace">P₁={(mA * g).toFixed(1)}N</text>

                {/* Block m2 (right) */}
                <rect x="288" y={165 + atY} width="48" height="44" rx="4" fill="#f59e0b" />
                <text x="312" y={191 + atY} textAnchor="middle" fill="#0f172a" fontWeight="bold" fontSize="12" fontFamily="monospace">m₂={mB}</text>
                <line x1="312" y1={209 + atY} x2="312" y2={245 + atY} stroke="#f43f5e" strokeWidth="2.5" />
                <text x="324" y={244 + atY} fill="#f43f5e" fontSize="11" fontFamily="monospace">P₂={(mB * g).toFixed(1)}N</text>
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <MetricTile label="Gia tốc hệ a" value={`${Math.abs(atwood.accel).toFixed(2)} m/s²`} sub={atwood.accel > 0 ? 'm₂ đi xuống' : atwood.accel < 0 ? 'm₁ đi xuống' : 'Cân bằng'} tone="accent" />
              <MetricTile label="Lực căng dây T₁" value={`${atwood.T1.toFixed(2)} N`} sub="Nhánh m₁" tone="green" />
              <MetricTile label="Lực căng dây T₂" value={`${atwood.T2.toFixed(2)} N`} sub={mPulley === 0 ? 'T₁ = T₂ (ròng rọc nhẹ)' : 'T₂ ≠ T₁ (I = ½MR²)'} tone="amber" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="a = \frac{(m_2 - m_1)g}{m_1 + m_2 + \frac{1}{2}M_{\text{rr}}}" />
            </div>

            <SliderControl label="Khối lượng m₁ (trái)" value={mA} min={1} max={10} step={0.5} unit="kg" onChange={setMA} />
            <SliderControl label="Khối lượng m₂ (phải)" value={mB} min={1} max={10} step={0.5} unit="kg" onChange={setMB} />
            <SliderControl label="Khối lượng ròng rọc M_rr" value={mPulley} min={0} max={6} step={0.5} unit="kg" onChange={setMPulley} />

            <div className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                onClick={() => setAtPlaying((p) => !p)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
              >
                {atPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {atPlaying ? 'Tạm dừng' : 'Tiếp tục'}
              </button>
              <button
                onClick={() => {
                  atVelRef.current = 0;
                  setAtY(0);
                  setAtPlaying(true);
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
