import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { MathTex, MetricTile, getCanvasPalette, setupHiDPICanvas } from './labUtils';

interface Point {
  x: number;
  y: number;
}

const PRESETS: Record<string, Point[]> = {
  linear: [
    { x: 1.2, y: 2.4 },
    { x: 2.1, y: 3.1 },
    { x: 3.0, y: 4.3 },
    { x: 3.8, y: 4.9 },
    { x: 4.9, y: 5.5 },
    { x: 6.1, y: 6.8 },
    { x: 7.2, y: 7.4 },
    { x: 8.3, y: 8.6 },
  ],
  outlier: [
    { x: 1.5, y: 2.1 },
    { x: 2.3, y: 2.8 },
    { x: 3.2, y: 3.6 },
    { x: 4.1, y: 4.5 },
    { x: 5.0, y: 5.2 },
    { x: 6.0, y: 6.1 },
    { x: 8.8, y: 2.0 },
  ],
  noisy: [
    { x: 1.4, y: 4.0 },
    { x: 2.2, y: 2.4 },
    { x: 3.3, y: 6.2 },
    { x: 4.2, y: 3.8 },
    { x: 5.1, y: 7.1 },
    { x: 6.2, y: 5.2 },
    { x: 7.4, y: 8.2 },
    { x: 8.5, y: 6.5 },
  ],
  curve: [
    { x: 1.0, y: 8.2 },
    { x: 2.2, y: 5.1 },
    { x: 3.5, y: 3.0 },
    { x: 5.0, y: 2.2 },
    { x: 6.5, y: 3.1 },
    { x: 7.8, y: 5.2 },
    { x: 9.0, y: 8.4 },
  ],
};

export function RegressionLab({ dark }: { dark: boolean }) {
  const [points, setPoints] = useState<Point[]>(PRESETS.linear);
  const [showResiduals, setShowResiduals] = useState(true);
  const [showSquares, setShowSquares] = useState(false);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const stats = useMemo(() => {
    const n = points.length;
    if (n < 2) {
      return { b0: 0, b1: 0, r: 0, r2: 0, sse: 0, sst: 0, mx: 0, my: 0, valid: false };
    }
    const mx = points.reduce((s, p) => s + p.x, 0) / n;
    const my = points.reduce((s, p) => s + p.y, 0) / n;
    let sxx = 0;
    let syy = 0;
    let sxy = 0;
    for (const p of points) {
      const dx = p.x - mx;
      const dy = p.y - my;
      sxx += dx * dx;
      syy += dy * dy;
      sxy += dx * dy;
    }
    if (sxx < 1e-9) {
      return { b0: my, b1: 0, r: 0, r2: 0, sse: syy, sst: syy, mx, my, valid: false };
    }
    const b1 = sxy / sxx;
    const b0 = my - b1 * mx;
    const r = syy > 1e-9 ? sxy / Math.sqrt(sxx * syy) : 0;
    const r2 = r * r;
    const sse = points.reduce((s, p) => s + (p.y - (b0 + b1 * p.x)) ** 2, 0);
    return { b0, b1, r, r2, sse, sst: syy, mx, my, valid: true };
  }, [points]);

  const pad = { l: 42, r: 20, t: 18, b: 32 };
  const height = 370;

  const getCoords = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0, px: 0, py: 0, width: 640 };
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const pw = rect.width - pad.l - pad.r;
    const ph = height - pad.t - pad.b;
    const x = Math.max(0.1, Math.min(9.9, ((px - pad.l) / pw) * 10));
    const y = Math.max(0.1, Math.min(9.9, (1 - (py - pad.t) / ph) * 10));
    return { x, y, px, py, width: rect.width };
  };

  const findPointIndex = (px: number, py: number, width: number) => {
    const pw = width - pad.l - pad.r;
    const ph = height - pad.t - pad.b;
    for (let i = 0; i < points.length; i++) {
      const cx = pad.l + (points[i].x / 10) * pw;
      const cy = pad.t + (1 - points[i].y / 10) * ph;
      if (Math.hypot(px - cx, py - cy) < 12) return i;
    }
    return -1;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y, px, py, width } = getCoords(e);
    const idx = findPointIndex(px, py, width);
    if (e.button === 2 || e.shiftKey) {
      if (idx >= 0) setPoints((prev) => prev.filter((_, i) => i !== idx));
      return;
    }
    if (idx >= 0) {
      setDragIdx(idx);
    } else {
      setPoints((prev) => [...prev, { x, y }]);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (dragIdx === null) return;
    const { x, y } = getCoords(e);
    setPoints((prev) => prev.map((p, i) => (i === dragIdx ? { x, y } : p)));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 680;
    const ctx = setupHiDPICanvas(canvas, width, height);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const pw = width - pad.l - pad.r;
    const ph = height - pad.t - pad.b;
    const toX = (x: number) => pad.l + (x / 10) * pw;
    const toY = (y: number) => pad.t + (1 - y / 10) * ph;

    // Grid
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const gx = toX(i);
      const gy = toY(i);
      ctx.beginPath();
      ctx.moveTo(gx, pad.t);
      ctx.lineTo(gx, pad.t + ph);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pad.l, gy);
      ctx.lineTo(pad.l + pw, gy);
      ctx.stroke();
      if (i % 2 === 0) {
        ctx.fillStyle = pal.textMuted;
        ctx.font = '11px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(i), gx, pad.t + ph + 18);
        ctx.textAlign = 'right';
        ctx.fillText(String(i), pad.l - 8, gy + 4);
      }
    }

    // Axes
    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(pad.l + pw, pad.t + ph);
    ctx.stroke();

    if (stats.valid) {
      // Optional squared error boxes
      if (showSquares) {
        ctx.fillStyle = dark ? 'rgba(248, 81, 73, 0.14)' : 'rgba(207, 34, 46, 0.11)';
        ctx.strokeStyle = dark ? 'rgba(248, 81, 73, 0.45)' : 'rgba(207, 34, 46, 0.4)';
        ctx.lineWidth = 1;
        for (const p of points) {
          const yHat = stats.b0 + stats.b1 * p.x;
          const x1 = toX(p.x);
          const y1 = toY(p.y);
          const y2 = toY(yHat);
          const side = Math.abs(y2 - y1);
          const top = Math.min(y1, y2);
          ctx.fillRect(x1, top, side, side);
          ctx.strokeRect(x1, top, side, side);
        }
      }

      // Residual vertical lines
      if (showResiduals) {
        ctx.strokeStyle = pal.rose;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        for (const p of points) {
          const yHat = stats.b0 + stats.b1 * p.x;
          ctx.beginPath();
          ctx.moveTo(toX(p.x), toY(p.y));
          ctx.lineTo(toX(p.x), toY(yHat));
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      // Regression line
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(stats.b0));
      ctx.lineTo(toX(10), toY(stats.b0 + stats.b1 * 10));
      ctx.stroke();

      // Mean point (x̄, ȳ)
      ctx.strokeStyle = pal.amber;
      ctx.lineWidth = 1.8;
      const mx = toX(stats.mx);
      const my = toY(stats.my);
      ctx.beginPath();
      ctx.moveTo(mx - 6, my);
      ctx.lineTo(mx + 6, my);
      ctx.moveTo(mx, my - 6);
      ctx.lineTo(mx, my + 6);
      ctx.stroke();
    }

    // Data points
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      ctx.beginPath();
      ctx.arc(toX(p.x), toY(p.y), dragIdx === i ? 7 : 5.5, 0, Math.PI * 2);
      ctx.fillStyle = pal.cyan;
      ctx.fill();
      ctx.strokeStyle = pal.bg;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
  }, [points, stats, showResiduals, showSquares, dragIdx, dark]);

  const signB1 = stats.b1 >= 0 ? '+' : '-';
  const eqTex = stats.valid
    ? `\\hat{y} = ${stats.b0.toFixed(3)} ${signB1} ${Math.abs(stats.b1).toFixed(3)}x`
    : '\\text{Cần tối thiểu 2 điểm}';

  return (
    <div className="grid lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-mono text-[var(--text-secondary)]">
            Click thêm điểm · Kéo điểm để di chuyển · Chuột phải / Shift+Click để xóa
          </div>
          <div className="px-2.5 py-1 rounded bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)]">
            <MathTex tex={eqTex} />
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas
            ref={canvasRef}
            className="w-full block cursor-crosshair select-none"
            style={{ height }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={() => setDragIdx(null)}
            onMouseLeave={() => setDragIdx(null)}
            onContextMenu={(e) => e.preventDefault()}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <MetricTile label="Hệ số tương quan r" value={stats.valid ? stats.r.toFixed(4) : '—'} tone="accent" />
          <MetricTile
            label="Hệ số xác định R²"
            value={stats.valid ? `${(stats.r2 * 100).toFixed(1)}%` : '—'}
            sub={stats.valid ? `= ${stats.r2.toFixed(4)}` : undefined}
            tone="green"
          />
          <MetricTile label="Tổng bình phương sai số SSE" value={stats.valid ? stats.sse.toFixed(2) : '—'} tone="amber" />
          <MetricTile
            label="Số điểm n"
            value={String(points.length)}
            sub={stats.valid ? `x̄=${stats.mx.toFixed(2)}, ȳ=${stats.my.toFixed(2)}` : undefined}
            tone="cyan"
          />
        </div>
      </div>

      <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
          Bộ dữ liệu mẫu
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              ['linear', 'Tuyến tính mạnh'],
              ['outlier', 'Có Outlier'],
              ['noisy', 'Nhiễu cao'],
              ['curve', 'Phi tuyến (r ≈ 0)'],
            ] as [keyof typeof PRESETS, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              onClick={() => setPoints(PRESETS[k])}
              className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer transition-colors"
            >
              <Sparkles className="w-3 h-3" />
              {lbl}
            </button>
          ))}
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={showResiduals}
              onChange={(e) => setShowResiduals(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            Hiện đoạn phần dư <MathTex tex="e_i = y_i - \hat{y}_i" />
          </label>
          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={showSquares}
              onChange={(e) => setShowSquares(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            Hiện hình vuông sai số <MathTex tex="e_i^2" /> (OLS tối thiểu hóa tổng diện tích này)
          </label>
        </div>

        <button
          onClick={() => setPoints([])}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Xóa toàn bộ điểm
        </button>

        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
          Thử chọn mẫu <strong>Có Outlier</strong> rồi kéo điểm góc dưới phải lên/xuống để thấy 1 điểm ngoại lai có thể kéo lệch cả đường hồi quy và làm sụt <MathTex tex="R^2" /> mạnh như thế nào. Dấu <span className="text-[var(--amber)] font-bold">+</span> đánh dấu trọng tâm <MathTex tex="(\bar{x}, \bar{y})" /> mà đường OLS luôn đi qua.
        </p>
      </div>
    </div>
  );
}
