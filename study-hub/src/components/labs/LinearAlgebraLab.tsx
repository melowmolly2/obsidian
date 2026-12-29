import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { MathTex, MetricTile, SliderControl, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

export function LinearAlgebraLab({ dark }: { dark: boolean }) {
  const [a, setA] = useState(1.4);
  const [b, setB] = useState(0.6);
  const [c, setC] = useState(0.3);
  const [d, setD] = useState(1.1);
  const [tAnim, setTAnim] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showEigen, setShowEigen] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragVecRef = useRef<'i' | 'j' | null>(null);

  const height = 400;
  const range = 4.2;

  const stats = useMemo(() => {
    const det = a * d - b * c;
    const trace = a + d;
    const disc = trace * trace - 4 * det;
    let eigenText = 'Phức (xoay)';
    const eigenVecs: { lam: number; vx: number; vy: number }[] = [];

    if (disc >= -1e-6) {
      const sd = Math.sqrt(Math.max(0, disc));
      const l1 = (trace + sd) / 2;
      const l2 = (trace - sd) / 2;
      eigenText =
        Math.abs(l1 - l2) < 1e-3 ? `λ = ${l1.toFixed(2)} (kép)` : `${l1.toFixed(2)}, ${l2.toFixed(2)}`;

      for (const lam of Math.abs(l1 - l2) < 1e-3 ? [l1] : [l1, l2]) {
        let vx = 1;
        let vy = 0;
        if (Math.abs(b) > 1e-4) {
          vx = b;
          vy = lam - a;
        } else if (Math.abs(c) > 1e-4) {
          vx = lam - d;
          vy = c;
        } else if (Math.abs(a - lam) > 1e-4) {
          vx = 0;
          vy = 1;
        }
        const nrm = Math.hypot(vx, vy);
        if (nrm > 1e-6) eigenVecs.push({ lam, vx: vx / nrm, vy: vy / nrm });
      }
    } else {
      const re = trace / 2;
      const im = Math.sqrt(-disc) / 2;
      eigenText = `${re.toFixed(2)} ± ${im.toFixed(2)}i`;
    }

    const rank = Math.abs(det) > 1e-3 ? 2 : Math.hypot(a, b, c, d) > 1e-3 ? 1 : 0;
    return { det, trace, eigenText, eigenVecs, rank };
  }, [a, b, c, d]);

  // Smooth morph animation t: 0 -> 1
  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTAnim((prev) => {
        const next = prev + dt * 0.7 * speed;
        if (next >= 1) {
          setPlaying(false);
          return 1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 680;
    const ctx = setupHiDPICanvas(canvas, width, height);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    const scale = Math.min(width, height) / (range * 2);

    const toPx = (x: number, y: number) => ({ sx: cx + x * scale, sy: cy - y * scale });

    // Interpolated matrix M(t) = (1-t)I + tA
    const ma = 1 + (a - 1) * tAnim;
    const mb = b * tAnim;
    const mc = c * tAnim;
    const md = 1 + (d - 1) * tAnim;
    const applyM = (x: number, y: number) => toPx(ma * x + mb * y, mc * x + md * y);

    // Original faint grid
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let k = -6; k <= 6; k++) {
      const p1 = toPx(k, -6);
      const p2 = toPx(k, 6);
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);
      ctx.stroke();

      const q1 = toPx(-6, k);
      const q2 = toPx(6, k);
      ctx.beginPath();
      ctx.moveTo(q1.sx, q1.sy);
      ctx.lineTo(q2.sx, q2.sy);
      ctx.stroke();
    }

    // Transformed grid
    ctx.strokeStyle = dark ? 'rgba(88, 166, 255, 0.24)' : 'rgba(9, 105, 218, 0.2)';
    ctx.lineWidth = 1.1;
    for (let k = -5; k <= 5; k++) {
      const p1 = applyM(k, -5);
      const p2 = applyM(k, 5);
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);
      ctx.stroke();

      const q1 = applyM(-5, k);
      const q2 = applyM(5, k);
      ctx.beginPath();
      ctx.moveTo(q1.sx, q1.sy);
      ctx.lineTo(q2.sx, q2.sy);
      ctx.stroke();
    }

    // Main axes
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(width, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, height);
    ctx.stroke();

    // Unit square transformed -> Parallelogram (area = |det|)
    const o = applyM(0, 0);
    const e1 = applyM(1, 0);
    const e12 = applyM(1, 1);
    const e2 = applyM(0, 1);
    const curDet = ma * md - mb * mc;
    ctx.fillStyle =
      curDet >= 0
        ? dark
          ? 'rgba(63, 185, 80, 0.22)'
          : 'rgba(26, 127, 55, 0.18)'
        : dark
          ? 'rgba(248, 81, 73, 0.24)'
          : 'rgba(207, 34, 46, 0.18)';
    ctx.strokeStyle = curDet >= 0 ? pal.green : pal.rose;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(o.sx, o.sy);
    ctx.lineTo(e1.sx, e1.sy);
    ctx.lineTo(e12.sx, e12.sy);
    ctx.lineTo(e2.sx, e2.sy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Eigenlines (for real eigenvalues)
    if (showEigen && stats.eigenVecs.length > 0) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = pal.amber;
      ctx.lineWidth = 1.5;
      for (const ev of stats.eigenVecs) {
        const p1 = toPx(-ev.vx * 6, -ev.vy * 6);
        const p2 = toPx(ev.vx * 6, ev.vy * 6);
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Draw basis vectors i' and j'
    const drawArrow = (to: { sx: number; sy: number }, color: string, label: string) => {
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(o.sx, o.sy);
      ctx.lineTo(to.sx, to.sy);
      ctx.stroke();

      const ang = Math.atan2(to.sy - o.sy, to.sx - o.sx);
      ctx.beginPath();
      ctx.moveTo(to.sx, to.sy);
      ctx.lineTo(to.sx - 10 * Math.cos(ang - 0.38), to.sy - 10 * Math.sin(ang - 0.38));
      ctx.lineTo(to.sx - 10 * Math.cos(ang + 0.38), to.sy - 10 * Math.sin(ang + 0.38));
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.arc(to.sx, to.sy, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = pal.bg;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.font = 'bold 12px JetBrains Mono, monospace';
      ctx.fillStyle = color;
      ctx.fillText(label, to.sx + 9, to.sy - 6);
    };

    drawArrow(e1, pal.rose, `î' (${ma.toFixed(1)}, ${mc.toFixed(1)})`);
    drawArrow(e2, pal.cyan, `ĵ' (${mb.toFixed(1)}, ${md.toFixed(1)})`);
  }, [a, b, c, d, tAnim, showEigen, stats.eigenVecs, dark]);

  const toWorld = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const scale = Math.min(rect.width, height) / (range * 2);
    const x = (e.clientX - rect.left - rect.width / 2) / scale;
    const y = -(e.clientY - rect.top - height / 2) / scale;
    return { x: Math.max(-3, Math.min(3, x)), y: Math.max(-3, Math.min(3, y)) };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y } = toWorld(e);
    if (Math.hypot(x - a, y - c) < 0.45) {
      setTAnim(1);
      setPlaying(false);
      dragVecRef.current = 'i';
    } else if (Math.hypot(x - b, y - d) < 0.45) {
      setTAnim(1);
      setPlaying(false);
      dragVecRef.current = 'j';
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!dragVecRef.current) return;
    const { x, y } = toWorld(e);
    const rx = Math.round(x * 10) / 10;
    const ry = Math.round(y * 10) / 10;
    if (dragVecRef.current === 'i') {
      setA(rx);
      setC(ry);
    } else {
      setB(rx);
      setD(ry);
    }
  };

  const applyPreset = (na: number, nb: number, nc: number, nd: number) => {
    setA(na);
    setB(nb);
    setC(nc);
    setD(nd);
    setTAnim(0);
    setPlaying(true);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono text-[var(--text-secondary)]">
            Kéo trực tiếp đầu mút vector <span className="text-rose-400 font-bold">î&apos;</span> hoặc{' '}
            <span className="text-[var(--cyan)] font-bold">ĵ&apos;</span> trên lưới
          </span>
          <MathTex
            tex={`A = \\begin{pmatrix} ${a.toFixed(1)} & ${b.toFixed(1)} \\\\ ${c.toFixed(1)} & ${d.toFixed(1)} \\end{pmatrix}`}
          />
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas
            ref={canvasRef}
            className="w-full block cursor-grab active:cursor-grabbing select-none"
            style={{ height }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={() => (dragVecRef.current = null)}
            onMouseLeave={() => (dragVecRef.current = null)}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <MetricTile
            label="Định thức det(A)"
            value={stats.det.toFixed(2)}
            sub={stats.det < 0 ? 'Lật hướng không gian' : stats.det === 0 ? 'Suy biến (diện tích = 0)' : 'Tỉ lệ diện tích'}
            tone={stats.det < 0 ? 'amber' : 'green'}
          />
          <MetricTile label="Trị riêng λ" value={stats.eigenText} tone="accent" />
          <MetricTile label="Vết tr(A)" value={stats.trace.toFixed(2)} tone="cyan" />
          <MetricTile label="Hạng rank(A)" value={String(stats.rank)} sub={stats.rank === 2 ? 'Khả nghịch' : 'Không khả nghịch'} tone="default" />
        </div>
      </div>

      <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
          Phép biến đổi mẫu
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button onClick={() => applyPreset(0.7, -0.7, 0.7, 0.7)} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Sparkles className="w-3 h-3" /> Xoay 45°
          </button>
          <button onClick={() => applyPreset(1, 1.2, 0, 1)} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Sparkles className="w-3 h-3" /> Trượt (Shear)
          </button>
          <button onClick={() => applyPreset(1, 1, 0.5, 0.5)} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Sparkles className="w-3 h-3" /> Suy biến (det=0)
          </button>
          <button onClick={() => applyPreset(1, 0, 0, -1)} className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer">
            <Sparkles className="w-3 h-3" /> Lật đối xứng Ox
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <SliderControl label="a (i_x)" value={a} min={-2.5} max={2.5} step={0.1} onChange={setA} />
          <SliderControl label="b (j_x)" value={b} min={-2.5} max={2.5} step={0.1} onChange={setB} />
          <SliderControl label="c (i_y)" value={c} min={-2.5} max={2.5} step={0.1} onChange={setC} />
          <SliderControl label="d (j_y)" value={d} min={-2.5} max={2.5} step={0.1} onChange={setD} />
        </div>

        <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2.5">
          <SliderControl label="Tiến trình biến đổi t" value={tAnim} min={0} max={1} step={0.02} onChange={setTAnim} />
          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
            <input type="checkbox" checked={showEigen} onChange={(e) => setShowEigen(e.target.checked)} className="accent-[var(--accent)]" />
            Hiện đường phương vector riêng thực (nét đứt vàng)
          </label>
          <SpeedControl value={speed} onChange={setSpeed} />
          <div className="flex gap-2">
            <button
              onClick={() => {
                if (!playing && tAnim >= 0.99) setTAnim(0);
                setPlaying((p) => !p);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer hover:opacity-90"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? 'Tạm dừng' : 'Chạy biến hình I → A'}
            </button>
            <button
              onClick={() => {
                setA(1);
                setB(0);
                setC(0);
                setD(1);
                setTAnim(1);
              }}
              className="p-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
              title="Về ma trận đơn vị I"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
