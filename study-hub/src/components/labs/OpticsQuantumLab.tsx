import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MathTex,
  MetricTile,
  SliderControl,
  getCanvasPalette,
  setupHiDPICanvas,
} from './labUtils';

type OpticsMode = 'interference' | 'photoelectric';

const METALS = [
  { name: 'Xêsi (Cs)', phi: 2.14 },
  { name: 'Natri (Na)', phi: 2.28 },
  { name: 'Kẽm (Zn)', phi: 4.3 },
  { name: 'Đồng (Cu)', phi: 4.7 },
  { name: 'Bạch kim (Pt)', phi: 5.65 },
];

function wavelengthToRGB(nm: number): [number, number, number] {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / (440 - 380);
    b = 1;
  } else if (nm >= 440 && nm < 490) {
    g = (nm - 440) / (490 - 440);
    b = 1;
  } else if (nm >= 490 && nm < 510) {
    g = 1;
    b = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / (580 - 510);
    g = 1;
  } else if (nm >= 580 && nm < 645) {
    r = 1;
    g = -(nm - 645) / (645 - 580);
  } else if (nm >= 645 && nm <= 750) {
    r = 1;
  } else if (nm < 380) {
    // UV tint
    r = 0.6;
    b = 1;
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

export function OpticsQuantumLab({ dark }: { dark: boolean }) {
  const [mode, setMode] = useState<OpticsMode>('interference');

  // Interference / Grating state
  const [lambdaNm, setLambdaNm] = useState(550);
  const [slitD, setSlitD] = useState(0.4); // mm
  const [slitA, setSlitA] = useState(0.08); // mm
  const [numSlits, setNumSlits] = useState(2);
  const [screenDist, setScreenDist] = useState(1.5); // m

  // Photoelectric state
  const [metalIdx, setMetalIdx] = useState(1);
  const [peLambda, setPeLambda] = useState(360); // nm (UV-Vis)
  const [voltage, setVoltage] = useState(0.5); // V (U_AK)

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const opticsMetrics = useMemo(() => {
    const fringeMm = ((lambdaNm * 1e-6) * (screenDist * 1000)) / slitD; // mm
    const centralDiffWidthMm = (2 * (lambdaNm * 1e-6) * (screenDist * 1000)) / slitA;
    return { fringeMm, centralDiffWidthMm };
  }, [lambdaNm, slitD, slitA, screenDist]);

  const peMetrics = useMemo(() => {
    const metal = METALS[metalIdx];
    const hceVnm = 1239.84;
    const photonE = hceVnm / peLambda; // eV
    const lambda0 = hceVnm / metal.phi; // nm
    const emitted = photonE > metal.phi;
    const kMax = emitted ? photonE - metal.phi : 0; // eV
    const vStop = emitted ? kMax : 0; // V
    const reachesAnode = emitted && voltage > -vStop;
    return { metal, photonE, lambda0, emitted, kMax, vStop, reachesAnode };
  }, [metalIdx, peLambda, voltage]);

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

    if (mode === 'interference') {
      const [r, g, b] = wavelengthToRGB(lambdaNm);
      const padL = 44;
      const padR = 20;
      const bandTop = 18;
      const bandH = 66;
      const graphTop = 104;
      const graphH = h - graphTop - 36;
      const plotW = w - padL - padR;

      // Screen x range in mm: [-15, 15]
      const maxXmm = 15;
      const evalI = (xmm: number) => {
        const sinT = xmm / (screenDist * 1000);
        const beta = (Math.PI * slitA * sinT) / (lambdaNm * 1e-6);
        const alpha = (Math.PI * slitD * sinT) / (lambdaNm * 1e-6);
        const diff = Math.abs(beta) < 1e-6 ? 1 : Math.pow(Math.sin(beta) / beta, 2);
        let interf = 1;
        if (numSlits > 1) {
          const s = Math.sin(alpha);
          interf =
            Math.abs(s) < 1e-6
              ? 1
              : Math.pow(Math.sin(numSlits * alpha) / (numSlits * s), 2);
        }
        return { total: diff * interf, diff };
      };

      // Draw fringe screen
      ctx.fillStyle = '#05070c';
      ctx.fillRect(padL, bandTop, plotW, bandH);
      for (let px = 0; px < plotW; px++) {
        const xmm = ((px / plotW) * 2 - 1) * maxXmm;
        const { total } = evalI(xmm);
        const lum = Math.pow(total, 0.55); // gamma boost for visibility
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${lum.toFixed(3)})`;
        ctx.fillRect(padL + px, bandTop, 1.5, bandH);
      }
      ctx.strokeStyle = pal.axis;
      ctx.strokeRect(padL, bandTop, plotW, bandH);

      // Graph grid
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = graphTop + (graphH * i) / 4;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + plotW, y);
        ctx.stroke();
      }

      // Diffraction envelope (dashed)
      ctx.strokeStyle = pal.textMuted;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let px = 0; px <= plotW; px += 2) {
        const xmm = ((px / plotW) * 2 - 1) * maxXmm;
        const { diff } = evalI(xmm);
        const y = graphTop + graphH - diff * graphH;
        if (px === 0) ctx.moveTo(padL + px, y);
        else ctx.lineTo(padL + px, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Total intensity curve
      ctx.strokeStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let px = 0; px <= plotW; px++) {
        const xmm = ((px / plotW) * 2 - 1) * maxXmm;
        const { total } = evalI(xmm);
        const y = graphTop + graphH - total * graphH;
        if (px === 0) ctx.moveTo(padL + px, y);
        else ctx.lineTo(padL + px, y);
      }
      ctx.stroke();

      // Axis labels
      ctx.strokeStyle = pal.axis;
      ctx.beginPath();
      ctx.moveTo(padL, graphTop + graphH);
      ctx.lineTo(padL + plotW, graphTop + graphH);
      ctx.stroke();

      ctx.fillStyle = pal.textMuted;
      ctx.font = '11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      for (let xmm = -15; xmm <= 15; xmm += 5) {
        const x = padL + ((xmm + maxXmm) / (2 * maxXmm)) * plotW;
        ctx.fillText(`${xmm}mm`, x, graphTop + graphH + 16);
      }
      ctx.textAlign = 'left';
      ctx.fillText('I / I₀ (đường nét đứt = bao nhiễu xạ 1 khe)', padL + 4, graphTop - 6);
    } else {
      // Photoelectric tube (left) + K_max vs f graph (right)
      const splitX = w * 0.52;
      const [r, g, b] = wavelengthToRGB(peLambda);
      const { emitted, kMax, vStop, reachesAnode, metal } = peMetrics;

      // Draw vacuum tube
      const tubeX = 28;
      const tubeY = 58;
      const tubeW = splitX - 48;
      const tubeH = 190;
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(tubeX, tubeY, tubeW, tubeH, 20);
      ctx.stroke();

      // Cathode (left plate) & Anode (right plate)
      const catX = tubeX + 28;
      const anoX = tubeX + tubeW - 28;
      ctx.fillStyle = pal.accent;
      ctx.fillRect(catX - 5, tubeY + 34, 10, tubeH - 68);
      ctx.fillStyle = pal.textMuted;
      ctx.fillRect(anoX - 5, tubeY + 34, 10, tubeH - 68);

      ctx.font = '600 11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = pal.text;
      ctx.fillText(`Catốt (${metal.name.split(' ')[0]})`, catX + 12, tubeY + tubeH + 18);
      ctx.fillText(`Anốt (${voltage >= 0 ? '+' : ''}${voltage.toFixed(2)}V)`, anoX - 10, tubeY + tubeH + 18);

      // Incoming photon rays
      ctx.strokeStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const y0 = tubeY + 12 + i * 18;
        const y1 = tubeY + 62 + i * 24;
        ctx.beginPath();
        ctx.moveTo(tubeX + tubeW * 0.45, y0);
        ctx.lineTo(catX + 6, y1);
        ctx.stroke();
      }
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillText(`λ = ${peLambda} nm (hf = ${peMetrics.photonE.toFixed(2)} eV)`, tubeX + tubeW * 0.5, tubeY - 12);

      // Electrons
      if (emitted) {
        const maxReach = reachesAnode
          ? anoX - catX - 16
          : Math.max(16, ((kMax / Math.max(0.05, Math.abs(voltage))) * (anoX - catX - 16)) * 0.85);
        for (let i = 0; i < 5; i++) {
          const ey = tubeY + 56 + i * 22;
          const ex = catX + 12 + ((i * 37 + 45) % Math.max(20, maxReach));
          ctx.fillStyle = reachesAnode ? pal.green : pal.amber;
          ctx.beginPath();
          ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#000';
          ctx.font = 'bold 9px ui-monospace, monospace';
          ctx.fillText('-', ex, ey + 3);
        }
      } else {
        ctx.fillStyle = pal.rose;
        ctx.font = '600 12px ui-monospace, monospace';
        ctx.fillText('hf < A → Không có quang electron!', tubeX + tubeW * 0.5, tubeY + tubeH * 0.52);
      }

      // Right side: K_max vs photon energy hf
      const gx = splitX + 36;
      const gy = 36;
      const gw = w - gx - 24;
      const gh = h - gy - 46;
      const maxE = 8; // eV
      const maxK = 6; // eV
      const toGX = (e: number) => gx + (e / maxE) * gw;
      const toGY = (k: number) => gy + gh - (k / maxK) * gh;

      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      // Line K = hf - phi
      ctx.strokeStyle = pal.cyan;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(toGX(metal.phi), toGY(0));
      ctx.lineTo(toGX(maxE), toGY(Math.max(0, maxE - metal.phi)));
      ctx.stroke();

      // Current point
      const px = toGX(Math.min(maxE, peMetrics.photonE));
      const py = toGY(Math.min(maxK, kMax));
      ctx.fillStyle = emitted ? pal.green : pal.rose;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.textMuted;
      ctx.font = '11px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Năng lượng photon hf (eV)', gx + gw / 2, gy + gh + 28);
      ctx.fillText(`A=${metal.phi}eV`, toGX(metal.phi), gy + gh + 14);
      ctx.textAlign = 'left';
      ctx.fillStyle = pal.text;
      ctx.fillText(`K_max = hf − A (U_h = ${vStop.toFixed(2)}V)`, gx + 6, gy + 12);
    }
  }, [dark, mode, lambdaNm, slitD, slitA, numSlits, screenDist, peLambda, voltage, peMetrics]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['interference', '1. Giao thoa khe Young & Cách tử nhiễu xạ'],
            ['photoelectric', '2. Hiệu ứng Quang điện ngoài (Einstein)'],
          ] as [OpticsMode, string][]
        ).map(([m, label]) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              mode === m
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          {mode === 'interference' ? (
            <>
              <SliderControl label="Bước sóng λ" value={lambdaNm} min={380} max={750} step={5} unit="nm" onChange={setLambdaNm} />
              <SliderControl label="Số khe N" value={numSlits} min={1} max={8} step={1} onChange={setNumSlits} />
              <SliderControl label="Khoảng cách khe d" value={slitD} min={0.15} max={1.0} step={0.05} unit="mm" onChange={setSlitD} />
              <SliderControl label="Độ rộng mỗi khe a" value={slitA} min={0.02} max={0.25} step={0.01} unit="mm" onChange={setSlitA} />
              <SliderControl label="Khoảng cách màn D" value={screenDist} min={0.5} max={3.0} step={0.1} unit="m" onChange={setScreenDist} />
              <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2.5 text-xs">
                <MathTex display tex="i = \frac{\lambda D}{d}, \quad I = I_0 \left(\frac{\sin\beta}{\beta}\right)^2 \left(\frac{\sin N\alpha}{N\sin\alpha}\right)^2" />
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1">
                <div className="text-xs text-[var(--text-secondary)] font-medium">Kim loại làm Catốt</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {METALS.map((m, idx) => (
                    <button
                      key={m.name}
                      onClick={() => setMetalIdx(idx)}
                      className={`px-2 py-1.5 rounded text-xs font-mono border cursor-pointer text-left ${
                        metalIdx === idx
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                          : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      {m.name} ({m.phi}eV)
                    </button>
                  ))}
                </div>
              </div>
              <SliderControl label="Bước sóng ánh sáng λ" value={peLambda} min={180} max={700} step={5} unit="nm" onChange={setPeLambda} />
              <SliderControl label="Hiệu điện thế U_AK" value={voltage} min={-4} max={4} step={0.1} unit="V" onChange={setVoltage} />
              <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] p-2.5 text-xs">
                <MathTex display tex="\frac{hc}{\lambda} = A + K_{\max} = A + |e| U_{\text{hãm}}" />
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-8 space-y-3">
          <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-base)]">
            <canvas ref={canvasRef} className="w-full block" style={{ height: 340 }} />
          </div>

          {mode === 'interference' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <MetricTile label="Khoảng vân i = λD/d" value={`${opticsMetrics.fringeMm.toFixed(2)} mm`} />
              <MetricTile label="Bề rộng cực đại nhiễu xạ" value={`${opticsMetrics.centralDiffWidthMm.toFixed(2)} mm`} tone="cyan" />
              <MetricTile label="Số vân sáng trong cực đại" value={`≈ ${Math.max(1, Math.floor(2 * (slitD / slitA)) - 1)}`} tone="green" />
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label="Năng lượng photon hf" value={`${peMetrics.photonE.toFixed(2)} eV`} />
              <MetricTile label="Giới hạn quang điện λ₀" value={`${peMetrics.lambda0.toFixed(0)} nm`} tone="cyan" />
              <MetricTile label="Động năng K_max" value={`${peMetrics.kMax.toFixed(2)} eV`} tone={peMetrics.emitted ? 'green' : 'amber'} />
              <MetricTile
                label="Dòng quang điện"
                value={peMetrics.reachesAnode ? 'Có dòng I > 0' : 'Bị hãm / I = 0'}
                tone={peMetrics.reachesAnode ? 'green' : 'amber'}
                sub={`U_hãm = −${peMetrics.vStop.toFixed(2)} V`}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
