import { useEffect, useMemo, useRef, useState } from 'react';
import { MathTex, MetricTile, SliderControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type MapKey = 'logistic' | 'heron' | 'cos' | 'rational';

export function OlympicCobwebLab({ dark }: { dark: boolean }) {
  const [mapKey, setMapKey] = useState<MapKey>('logistic');
  const [paramR, setParamR] = useState(2.8);
  const [x0, setX0] = useState(0.2);
  const [iters, setIters] = useState(25);

  const cobwebRef = useRef<HTMLCanvasElement>(null);
  const seqRef = useRef<HTMLCanvasElement>(null);

  const def = useMemo(() => {
    if (mapKey === 'logistic') {
      return {
        label: 'Logistic r·x(1-x)',
        tex: `x_{n+1} = ${paramR.toFixed(2)}\\,x_n(1 - x_n)`,
        f: (x: number) => paramR * x * (1 - x),
        min: 0,
        max: 1,
      };
    }
    if (mapKey === 'heron') {
      return {
        label: 'Heron (căn bậc hai)',
        tex: `x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{${paramR.toFixed(1)}}{x_n}\\right)`,
        f: (x: number) => 0.5 * (x + paramR / Math.max(0.05, x)),
        min: 0.2,
        max: Math.max(3.5, paramR + 0.5),
      };
    }
    if (mapKey === 'cos') {
      return {
        label: 'cos(x) (điểm Dottie)',
        tex: 'x_{n+1} = \\cos(x_n)',
        f: (x: number) => Math.cos(x),
        min: 0,
        max: 1.5,
      };
    }
    return {
      label: 'Phân thức (2x+1)/(x+2)',
      tex: 'x_{n+1} = \\frac{2x_n + 1}{x_n + 2}',
      f: (x: number) => (2 * x + 1) / (x + 2),
      min: 0,
      max: 2.5,
    };
  }, [mapKey, paramR]);

  const seq = useMemo(() => {
    const arr = [x0];
    let cur = x0;
    for (let i = 0; i < iters; i++) {
      cur = def.f(cur);
      if (!Number.isFinite(cur) || Math.abs(cur) > 1e4) break;
      arr.push(cur);
    }
    return arr;
  }, [def, x0, iters]);

  // Draw Cobweb Plot
  useEffect(() => {
    const canvas = cobwebRef.current;
    if (!canvas) return;
    const w = canvas.parentElement?.clientWidth || 400;
    const h = 340;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const pad = { l: 42, r: 18, t: 18, b: 30 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const { min, max, f } = def;
    const toX = (x: number) => pad.l + ((x - min) / (max - min)) * pw;
    const toY = (y: number) => pad.t + ph - ((y - min) / (max - min)) * ph;

    // Grid & axes
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const v = min + (i / 4) * (max - min);
      ctx.beginPath();
      ctx.moveTo(toX(v), pad.t);
      ctx.lineTo(toX(v), pad.t + ph);
      ctx.moveTo(pad.l, toY(v));
      ctx.lineTo(pad.l + pw, toY(v));
      ctx.stroke();
    }
    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(pad.l + pw, pad.t + ph);
    ctx.stroke();

    // Diagonal y = x
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = pal.textMuted;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(toX(min), toY(min));
    ctx.lineTo(toX(max), toY(max));
    ctx.stroke();
    ctx.restore();

    // Curve y = f(x)
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= 240; i++) {
      const x = min + (i / 240) * (max - min);
      const y = f(x);
      if (y < min - 0.5 || y > max + 0.5) {
        started = false;
        continue;
      }
      if (!started) {
        ctx.moveTo(toX(x), toY(y));
        started = true;
      } else ctx.lineTo(toX(x), toY(y));
    }
    ctx.stroke();

    // Cobweb staircase
    ctx.strokeStyle = pal.amber;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(toX(seq[0]), toY(min));
    for (let i = 0; i < seq.length - 1; i++) {
      const xn = seq[i];
      const xNext = seq[i + 1];
      ctx.lineTo(toX(xn), toY(xNext));
      ctx.lineTo(toX(xNext), toY(xNext));
    }
    ctx.stroke();

    // Last point
    const last = seq[seq.length - 1];
    ctx.beginPath();
    ctx.arc(toX(last), toY(last), 5, 0, Math.PI * 2);
    ctx.fillStyle = pal.green;
    ctx.fill();

    ctx.fillStyle = pal.textMuted;
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText('Đồ thị mạng nhện (Cobweb)', pad.l + 6, pad.t + 14);
  }, [def, seq, dark]);

  // Draw Sequence x_n vs n
  useEffect(() => {
    const canvas = seqRef.current;
    if (!canvas) return;
    const w = canvas.parentElement?.clientWidth || 300;
    const h = 340;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    const pad = { l: 42, r: 16, t: 22, b: 30 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const { min, max } = def;
    const toX = (n: number) => pad.l + (n / Math.max(1, seq.length - 1)) * pw;
    const toY = (v: number) => pad.t + ph - ((v - min) / (max - min)) * ph;

    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(pad.l + pw, pad.t + ph);
    ctx.stroke();

    ctx.strokeStyle = pal.cyan;
    ctx.lineWidth = 2;
    ctx.beginPath();
    seq.forEach((v, i) => {
      const px = toX(i);
      const py = toY(Math.max(min, Math.min(max, v)));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    seq.forEach((v, i) => {
      ctx.beginPath();
      ctx.arc(toX(i), toY(Math.max(min, Math.min(max, v))), 3, 0, Math.PI * 2);
      ctx.fillStyle = pal.amber;
      ctx.fill();
    });

    ctx.fillStyle = pal.textMuted;
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText('Quỹ đạo dãy x_n theo n', pad.l + 6, pad.t + 10);
  }, [def, seq, dark]);

  const last = seq[seq.length - 1];
  const prev = seq.length > 1 ? seq[seq.length - 2] : last;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['logistic', 'Logistic r·x(1-x)'],
              ['heron', 'Heron √a'],
              ['cos', 'cos(x)'],
              ['rational', '(2x+1)/(x+2)'],
            ] as [MapKey, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => {
                setMapKey(k);
                if (k === 'logistic') {
                  setParamR(2.8);
                  setX0(0.2);
                } else if (k === 'heron') {
                  setParamR(2.0);
                  setX0(0.5);
                } else if (k === 'cos') {
                  setX0(0.1);
                } else {
                  setX0(0.1);
                }
              }}
              className={`px-2.5 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                mapKey === k
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
        <MathTex tex={def.tex} />
      </div>

      <div className="grid lg:grid-cols-12 gap-3">
        <div className="lg:col-span-7 rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas ref={cobwebRef} className="w-full block" style={{ height: 340 }} />
        </div>
        <div className="lg:col-span-5 rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas ref={seqRef} className="w-full block" style={{ height: 340 }} />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <MetricTile label="Giá trị đầu x₀" value={x0.toFixed(3)} tone="cyan" />
        <MetricTile label={`Số hạng x_${seq.length - 1}`} value={last.toFixed(6)} tone="accent" />
        <MetricTile label="|x_n - x_{n-1}|" value={Math.abs(last - prev).toExponential(2)} tone="amber" />
        <MetricTile
          label="Trạng thái"
          value={Math.abs(last - prev) < 1e-4 ? 'Hội tụ về điểm bất động' : 'Dao động / Hỗn loạn'}
          tone={Math.abs(last - prev) < 1e-4 ? 'green' : 'amber'}
        />
      </div>

      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 grid sm:grid-cols-3 gap-4">
        <SliderControl
          label="Giá trị khởi tạo x₀"
          value={x0}
          min={def.min + 0.05}
          max={def.max - 0.05}
          step={0.05}
          onChange={setX0}
        />
        {(mapKey === 'logistic' || mapKey === 'heron') && (
          <SliderControl
            label={mapKey === 'logistic' ? 'Tham số r (thử 2.8 → 3.2 → 3.8)' : 'Số a cần lấy căn'}
            value={paramR}
            min={mapKey === 'logistic' ? 1.5 : 1}
            max={mapKey === 'logistic' ? 3.98 : 5}
            step={mapKey === 'logistic' ? 0.04 : 0.2}
            onChange={setParamR}
          />
        )}
        <SliderControl label="Số bước lặp n" value={iters} min={5} max={60} step={1} onChange={setIters} />
      </div>
    </div>
  );
}
