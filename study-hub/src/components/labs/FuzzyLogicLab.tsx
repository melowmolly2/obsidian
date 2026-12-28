import { useEffect, useMemo, useRef, useState } from 'react';
import { MetricTile, SliderControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

function trapMF(x: number, a: number, b: number, c: number, d: number): number {
  if (x <= a || x >= d) return 0;
  if (x >= b && x <= c) return 1;
  if (x > a && x < b) return (x - a) / (b - a);
  return (d - x) / (d - c);
}

function triMF(x: number, a: number, b: number, c: number): number {
  return trapMF(x, a, b, b, c);
}

export function FuzzyLogicLab({ dark }: { dark: boolean }) {
  const [temp, setTemp] = useState(29); // 15..45 °C
  const [humid, setHumid] = useState(65); // 20..100 %
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const fuzzy = useMemo(() => {
    // Temp membership functions
    const tCold = trapMF(temp, 10, 15, 22, 27);
    const tWarm = triMF(temp, 22, 28, 34);
    const tHot = trapMF(temp, 30, 35, 45, 50);

    // Humidity membership functions
    const hDry = trapMF(humid, 0, 20, 40, 55);
    const hMed = triMF(humid, 45, 62, 80);
    const hWet = trapMF(humid, 70, 82, 100, 110);

    // Mamdani Rules (Fan speed: Low / Medium / High)
    const rLow = Math.max(tCold, Math.min(tWarm, hDry));
    const rMed = Math.max(Math.min(tWarm, hMed), Math.min(tHot, hDry));
    const rHigh = Math.max(tHot, Math.min(tWarm, hWet), Math.min(tHot, hWet));

    // Defuzzification via Centroid on fan speed [0, 100]
    let num = 0;
    let den = 0;
    const samples: { x: number; y: number }[] = [];
    for (let x = 0; x <= 100; x += 1) {
      const mLow = Math.min(rLow, trapMF(x, -1, 0, 25, 45));
      const mMed = Math.min(rMed, triMF(x, 30, 50, 70));
      const mHigh = Math.min(rHigh, trapMF(x, 55, 75, 100, 101));
      const agg = Math.max(mLow, mMed, mHigh);
      samples.push({ x, y: agg });
      num += x * agg;
      den += agg;
    }
    const centroid = den > 1e-6 ? num / den : 50;

    return { tCold, tWarm, tHot, hDry, hMed, hWet, rLow, rMed, rHigh, samples, centroid };
  }, [temp, humid]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || 640);
    const h = 300;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const padL = 44;
    const padR = 20;
    const padT = 28;
    const padB = 38;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const toX = (x: number) => padL + (x / 100) * plotW;
    const toY = (y: number) => padT + plotH - y * plotH;

    // Draw base output MFs (dashed)
    const drawCurve = (fn: (x: number) => number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let x = 0; x <= 100; x++) {
        const y = fn(x);
        if (x === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    drawCurve((x) => trapMF(x, -1, 0, 25, 45), pal.cyan);
    drawCurve((x) => triMF(x, 30, 50, 70), pal.amber);
    drawCurve((x) => trapMF(x, 55, 75, 100, 101), pal.rose);

    // Fill aggregated clipped fuzzy output
    ctx.fillStyle = dark ? 'rgba(88, 166, 255, 0.30)' : 'rgba(9, 105, 218, 0.22)';
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    fuzzy.samples.forEach((s) => ctx.lineTo(toX(s.x), toY(s.y)));
    ctx.lineTo(toX(100), toY(0));
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Centroid line
    const cx = toX(fuzzy.centroid);
    ctx.strokeStyle = pal.green;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, padT);
    ctx.lineTo(cx, padT + plotH);
    ctx.stroke();

    ctx.fillStyle = pal.green;
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`Trọng tâm = ${fuzzy.centroid.toFixed(1)}%`, cx, padT - 8);

    // Axes
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + plotH);
    ctx.lineTo(w - padR, padT + plotH);
    ctx.stroke();

    ctx.fillStyle = pal.textMuted;
    ctx.font = '11px ui-monospace, monospace';
    [0, 25, 50, 75, 100].forEach((v) => ctx.fillText(`${v}%`, toX(v), padT + plotH + 16));
    ctx.textAlign = 'left';
    ctx.fillStyle = pal.cyan;
    ctx.fillText('Thấp', toX(8), padT + 14);
    ctx.fillStyle = pal.amber;
    ctx.fillText('Trung bình', toX(44), padT + 14);
    ctx.fillStyle = pal.rose;
    ctx.fillText('Cao', toX(82), padT + 14);
  }, [dark, fuzzy]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <SliderControl label="Nhiệt độ phòng" value={temp} min={15} max={45} step={0.5} unit="°C" onChange={setTemp} />
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[11px] text-center">
            <div className="p-1.5 rounded bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              Lạnh: <span className="text-[var(--cyan)] font-bold">{fuzzy.tCold.toFixed(2)}</span>
            </div>
            <div className="p-1.5 rounded bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              Mát: <span className="text-[var(--amber)] font-bold">{fuzzy.tWarm.toFixed(2)}</span>
            </div>
            <div className="p-1.5 rounded bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              Nóng: <span className="text-[var(--accent)] font-bold">{fuzzy.tHot.toFixed(2)}</span>
            </div>
          </div>

          <SliderControl label="Độ ẩm không khí" value={humid} min={20} max={100} step={1} unit="%" onChange={setHumid} />
          <div className="grid grid-cols-3 gap-1.5 font-mono text-[11px] text-center">
            <div className="p-1.5 rounded bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              Khô: <span className="text-[var(--cyan)] font-bold">{fuzzy.hDry.toFixed(2)}</span>
            </div>
            <div className="p-1.5 rounded bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              Vừa: <span className="text-[var(--amber)] font-bold">{fuzzy.hMed.toFixed(2)}</span>
            </div>
            <div className="p-1.5 rounded bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              Ẩm: <span className="text-[var(--accent)] font-bold">{fuzzy.hWet.toFixed(2)}</span>
            </div>
          </div>

          <div className="space-y-1 pt-2 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]">
            <div>• Luật Thấp (μ={fuzzy.rLow.toFixed(2)}): Lạnh ∨ (Mát ∧ Khô)</div>
            <div>• Luật TB (μ={fuzzy.rMed.toFixed(2)}): (Mát ∧ Vừa) ∨ (Nóng ∧ Khô)</div>
            <div>• Luật Cao (μ={fuzzy.rHigh.toFixed(2)}): Nóng ∨ (Mát ∧ Ẩm)</div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-base)]">
            <canvas ref={canvasRef} className="w-full block" style={{ height: 300 }} />
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <MetricTile label="Tốc độ quạt (Centroid)" value={`${fuzzy.centroid.toFixed(1)}%`} tone="green" />
            <MetricTile label="Mức kích hoạt Cao" value={fuzzy.rHigh.toFixed(2)} tone="amber" />
            <MetricTile label="Mức kích hoạt Thấp" value={fuzzy.rLow.toFixed(2)} tone="cyan" />
          </div>
        </div>
      </div>
    </div>
  );
}
