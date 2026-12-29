import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, Sparkles } from 'lucide-react';
import { MathTex, MetricTile, SliderControl, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type TabMode = 'em-malus' | 'quantum-well';

export function EMWaveQuantumLab({ dark }: { dark: boolean }) {
  const [tab, setTab] = useState<TabMode>('em-malus');
  const [speed, setSpeed] = useState(1);

  // === TAB 1: EM WAVE & MALUS POLARIZATION ===
  const [theta2Deg, setTheta2Deg] = useState(45);
  const [useMidPolarizer, setUseMidPolarizer] = useState(false);
  const [thetaMidDeg, setThetaMidDeg] = useState(45);
  const [wavePlaying, setWavePlaying] = useState(true);
  const emCanvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef(0);

  const malus = useMemo(() => {
    // Unpolarized I0 = 100% -> after P1 (0 deg) -> I1 = 50%
    const I1 = 50;
    if (!useMidPolarizer) {
      const cos2 = Math.cos((theta2Deg * Math.PI) / 180);
      const Iout = I1 * cos2 * cos2;
      return { I1, Imid: I1, Iout };
    }
    const c1 = Math.cos((thetaMidDeg * Math.PI) / 180);
    const Imid = I1 * c1 * c1;
    const c2 = Math.cos(((theta2Deg - thetaMidDeg) * Math.PI) / 180);
    const Iout = Imid * c2 * c2;
    return { I1, Imid, Iout };
  }, [theta2Deg, useMidPolarizer, thetaMidDeg]);

  useEffect(() => {
    if (tab !== 'em-malus') return;
    let raf = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      if (wavePlaying) phaseRef.current += dt * 4.2 * speed;

      const canvas = emCanvasRef.current;
      if (canvas) {
        const w = canvas.parentElement?.clientWidth || 640;
        const h = 240;
        const ctx = setupHiDPICanvas(canvas, w, h);
        if (ctx) {
          const pal = getCanvasPalette(dark);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);

          const midY = h * 0.54;
          const startX = 36;
          const endX = w - 28;
          const span = endX - startX;

          // Propagation axis +x
          ctx.strokeStyle = pal.axis;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(startX, midY);
          ctx.lineTo(endX, midY);
          ctx.stroke();

          // 3D-projected E (vertical y) and B (oblique z) transverse waves
          const ampE = 56;
          const ampB = 42;
          const kWave = (3.5 * Math.PI * 2) / span;
          const ph = phaseRef.current;

          // Draw vertical E field vectors & envelope
          ctx.strokeStyle = 'rgba(244, 63, 94, 0.35)';
          ctx.lineWidth = 1.2;
          for (let i = 0; i <= 48; i++) {
            const x = startX + (i / 48) * span;
            const val = Math.sin(kWave * (x - startX) - ph);
            ctx.beginPath();
            ctx.moveTo(x, midY);
            ctx.lineTo(x, midY - val * ampE);
            ctx.stroke();
          }

          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let i = 0; i <= 160; i++) {
            const x = startX + (i / 160) * span;
            const y = midY - Math.sin(kWave * (x - startX) - ph) * ampE;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();

          // Draw oblique B field vectors & envelope (projected at -32 deg)
          const projX = -0.6;
          const projY = 0.45;
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
          ctx.lineWidth = 1.2;
          for (let i = 0; i <= 48; i++) {
            const x = startX + (i / 48) * span;
            const val = Math.sin(kWave * (x - startX) - ph);
            ctx.beginPath();
            ctx.moveTo(x, midY);
            ctx.lineTo(x + val * ampB * projX, midY + val * ampB * projY);
            ctx.stroke();
          }

          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let i = 0; i <= 160; i++) {
            const x = startX + (i / 160) * span;
            const val = Math.sin(kWave * (x - startX) - ph);
            const px = x + val * ampB * projX;
            const py = midY + val * ampB * projY;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // Legend
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillStyle = '#f43f5e';
          ctx.fillText('— Điện trường E(x,t) (trục y)', 14, 18);
          ctx.fillStyle = '#38bdf8';
          ctx.fillText('— Từ trường B(x,t) (trục z ⊥ E)', 225, 18);
          ctx.fillStyle = pal.amber;
          ctx.fillText('→ S = (E × B)/μ₀', w - 130, 18);
        }
      }

      if (wavePlaying) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [tab, wavePlaying, speed, dark]);

  // === TAB 2: 1D INFINITE QUANTUM WELL ===
  const [nQuantum, setNQuantum] = useState(2);
  const [wellWidthNm, setWellWidthNm] = useState(1.0); // nm
  const [rangeA, setRangeA] = useState(0.0); // fraction of L
  const [rangeB, setRangeB] = useState(0.5); // fraction of L
  const [qPlaying, setQPlaying] = useState(true);
  const qCanvasRef = useRef<HTMLCanvasElement>(null);
  const qPhaseRef = useRef(0);

  const qPhysics = useMemo(() => {
    // E_1 for electron in 1 nm well: h^2 / (8 m_e (1e-9)^2) / e ≈ 0.37603 eV
    const E1 = 0.37603 / (wellWidthNm * wellWidthNm);
    const En = nQuantum * nQuantum * E1;
    // Exact integral of (2/L) sin^2(n pi x / L) from aL to bL:
    // = [u - sin(2 n pi u) / (2 n pi)]_a^b
    const F = (u: number) => u - Math.sin(2 * nQuantum * Math.PI * u) / (2 * nQuantum * Math.PI);
    const prob = Math.max(0, F(rangeB) - F(rangeA));
    // Transition to n=1 photon wavelength (nm): lambda = hc / dE ≈ 1239.84 / dE(eV)
    const dE = En - E1;
    const lambdaNm = nQuantum > 1 ? 1239.84 / dE : Infinity;
    return { E1, En, prob, lambdaNm, nodes: nQuantum - 1 };
  }, [nQuantum, wellWidthNm, rangeA, rangeB]);

  useEffect(() => {
    if (tab !== 'quantum-well') return;
    let raf = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      if (qPlaying) qPhaseRef.current += dt * (1.6 + nQuantum * 0.7) * speed;

      const canvas = qCanvasRef.current;
      if (canvas) {
        const w = canvas.parentElement?.clientWidth || 640;
        const h = 290;
        const ctx = setupHiDPICanvas(canvas, w, h);
        if (ctx) {
          const pal = getCanvasPalette(dark);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);

          const padL = 56;
          const padR = 36;
          const pw = w - padL - padR;

          // Infinite potential walls
          ctx.fillStyle = dark ? 'rgba(148,163,184,0.16)' : 'rgba(100,116,139,0.14)';
          ctx.fillRect(0, 0, padL, h);
          ctx.fillRect(padL + pw, 0, padR, h);
          ctx.strokeStyle = pal.axis;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(padL, 12);
          ctx.lineTo(padL, h - 22);
          ctx.lineTo(padL + pw, h - 22);
          ctx.lineTo(padL + pw, 12);
          ctx.stroke();

          // Top half: Psi_n(x, t) standing wave
          const psiMidY = 85;
          const psiAmp = 48;
          ctx.strokeStyle = pal.grid;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(padL, psiMidY);
          ctx.lineTo(padL + pw, psiMidY);
          ctx.stroke();

          // Static envelope ±psi_n(x)
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          for (let i = 0; i <= 140; i++) {
            const u = i / 140;
            const y = psiMidY - Math.sin(nQuantum * Math.PI * u) * psiAmp;
            if (i === 0) ctx.moveTo(padL + u * pw, y);
            else ctx.lineTo(padL + u * pw, y);
          }
          ctx.stroke();
          ctx.setLineDash([]);

          // Animated Re[Psi_n(x,t)]
          const cosT = Math.cos(qPhaseRef.current);
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let i = 0; i <= 140; i++) {
            const u = i / 140;
            const y = psiMidY - Math.sin(nQuantum * Math.PI * u) * cosT * psiAmp;
            if (i === 0) ctx.moveTo(padL + u * pw, y);
            else ctx.lineTo(padL + u * pw, y);
          }
          ctx.stroke();

          // Bottom half: Probability density |psi_n(x)|^2
          const probBaseY = h - 28;
          const probAmp = 95;

          // Shaded probability region [rangeA, rangeB]
          ctx.fillStyle = 'rgba(245, 158, 11, 0.32)';
          ctx.beginPath();
          const aX = padL + rangeA * pw;
          ctx.moveTo(aX, probBaseY);
          for (let i = 0; i <= 100; i++) {
            const u = rangeA + (i / 100) * Math.max(0.001, rangeB - rangeA);
            const s = Math.sin(nQuantum * Math.PI * u);
            ctx.lineTo(padL + u * pw, probBaseY - s * s * probAmp);
          }
          ctx.lineTo(padL + rangeB * pw, probBaseY);
          ctx.closePath();
          ctx.fill();

          // |psi_n(x)|^2 curve
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let i = 0; i <= 140; i++) {
            const u = i / 140;
            const s = Math.sin(nQuantum * Math.PI * u);
            const y = probBaseY - s * s * probAmp;
            if (i === 0) ctx.moveTo(padL + u * pw, y);
            else ctx.lineTo(padL + u * pw, y);
          }
          ctx.stroke();

          // Labels
          ctx.fillStyle = '#38bdf8';
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillText(`Hàm sóng ψ_${nQuantum}(x, t) = √(2/L) sin(${nQuantum}πx/L) cos(ωt)`, padL + 10, 22);
          ctx.fillStyle = '#f59e0b';
          ctx.fillText(
            `Mật độ xác suất |ψ_${nQuantum}(x)|²   ·   P(${rangeA.toFixed(2)}L → ${rangeB.toFixed(2)}L) = ${(qPhysics.prob * 100).toFixed(1)}%`,
            padL + 10,
            162
          );
          ctx.fillStyle = pal.textMuted;
          ctx.fillText('V = ∞', 10, h / 2);
          ctx.fillText('0', padL - 4, h - 8);
          ctx.fillText(`L=${wellWidthNm}nm`, padL + pw - 22, h - 8);
        }
      }

      if (qPlaying) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [tab, nQuantum, wellWidthNm, rangeA, rangeB, qPlaying, qPhysics.prob, speed, dark]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTab('em-malus')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              tab === 'em-malus'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            1. Sóng điện từ (E ⊥ B) & Phân cực Malus
          </button>
          <button
            onClick={() => setTab('quantum-well')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              tab === 'quantum-well'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            2. Hạt trong Giếng thế 1D (Hàm sóng ψ_n & |ψ_n|²)
          </button>
        </div>
        <SpeedControl value={speed} onChange={setSpeed} />
      </div>

      {tab === 'em-malus' ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={emCanvasRef} className="w-full block" style={{ height: 240 }} />
            </div>

            {/* Malus Polarizer Intensity Visual Bar */}
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
                <span>Ánh sáng tự nhiên I₀ = 100%</span>
                <span>Sau P₁ (0°): I₁ = 50%</span>
                {useMidPolarizer && <span>Sau P_mid ({thetaMidDeg}°): {malus.Imid.toFixed(1)}%</span>}
                <span className="text-[var(--accent)] font-bold">Sau P₂ ({theta2Deg}°): {malus.Iout.toFixed(1)}%</span>
              </div>
              <div className="h-3 rounded bg-[var(--bg-elevated)] overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-200"
                  style={{ width: `${malus.Iout}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <MetricTile label="Cường độ sau P₁" value="50.0% I₀" sub="Tự nhiên → phân cực" tone="cyan" />
              <MetricTile label="Cường độ ra I_out" value={`${malus.Iout.toFixed(1)}% I₀`} sub={useMidPolarizer ? 'Qua 3 kính phân cực' : 'Qua 2 kính (Malus)'} tone="amber" />
              <MetricTile label="Vận tốc truyền c" value="3.00×10⁸ m/s" sub="c = E₀ / B₀ = 1/√(μ₀ε₀)" tone="green" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="I = I_1 \cos^2\theta, \quad \vec{S} = \frac{1}{\mu_0}\vec{E}\times\vec{B}" />
            </div>

            <button
              onClick={() => {
                setTheta2Deg(90);
                setUseMidPolarizer(true);
                setThetaMidDeg(45);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" /> Nghịch lý 3 kính (0° → 45° → 90° ra 12.5%!)
            </button>

            <SliderControl label="Góc kính phân tích P₂" value={theta2Deg} min={0} max={180} step={5} unit="°" onChange={setTheta2Deg} />

            <label className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={useMidPolarizer}
                onChange={(e) => setUseMidPolarizer(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Chèn thêm kính giữa P_mid
            </label>

            {useMidPolarizer && (
              <SliderControl label="Góc kính giữa P_mid" value={thetaMidDeg} min={0} max={180} step={5} unit="°" onChange={setThetaMidDeg} />
            )}

            <button
              onClick={() => setWavePlaying((p) => !p)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
            >
              {wavePlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {wavePlaying ? 'Tạm dừng sóng' : 'Chạy sóng EM'}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={qCanvasRef} className="w-full block" style={{ height: 290 }} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label={`Mức năng lượng E_${nQuantum}`} value={`${qPhysics.En.toFixed(2)} eV`} sub={`= ${nQuantum * nQuantum}·E₁`} tone="accent" />
              <MetricTile label="Xác suất P(a ≤ x ≤ b)" value={`${(qPhysics.prob * 100).toFixed(1)}%`} sub={`[${rangeA.toFixed(2)}L, ${rangeB.toFixed(2)}L]`} tone="amber" />
              <MetricTile label="Số nút bên trong" value={`${qPhysics.nodes} nút`} sub="n − 1 điểm ψ = 0" tone="cyan" />
              <MetricTile
                label="Chuyển mức n → 1"
                value={Number.isFinite(qPhysics.lambdaNm) ? `${qPhysics.lambdaNm.toFixed(0)} nm` : 'Trạng thái cơ bản'}
                sub={Number.isFinite(qPhysics.lambdaNm) ? 'Bước sóng photon' : 'n = 1 (thấp nhất)'}
                tone="green"
              />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="E_n = \frac{n^2 h^2}{8mL^2}, \quad \psi_n(x) = \sqrt{\frac{2}{L}}\sin\!\left(\frac{n\pi x}{L}\right)" />
            </div>

            <SliderControl label="Số lượng tử chính n" value={nQuantum} min={1} max={6} step={1} onChange={setNQuantum} />
            <SliderControl label="Bề rộng giếng thế L" value={wellWidthNm} min={0.3} max={2.0} step={0.1} unit="nm" onChange={setWellWidthNm} />
            <SliderControl
              label="Cận tích phân dưới a/L"
              value={rangeA}
              min={0}
              max={Math.max(0, Number((rangeB - 0.05).toFixed(2)))}
              step={0.05}
              onChange={setRangeA}
            />
            <SliderControl
              label="Cận tích phân trên b/L"
              value={rangeB}
              min={Math.min(1, Number((rangeA + 0.05).toFixed(2)))}
              max={1}
              step={0.05}
              onChange={setRangeB}
            />

            <button
              onClick={() => setQPlaying((p) => !p)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
            >
              {qPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {qPlaying ? 'Tạm dừng hàm sóng' : 'Chạy sóng dừng ψ_n'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
