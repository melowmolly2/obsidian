import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { MathTex, MetricTile, SliderControl, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type TabMode = 'collision' | 'rolling';

const ROLLING_BODIES = [
  { id: 'solid-sphere', name: 'Quả cầu đặc', formula: '2/5 mR²', c: 0.4, color: '#22d3ee' },
  { id: 'solid-cyl', name: 'Trụ đặc / Đĩa', formula: '1/2 mR²', c: 0.5, color: '#34d399' },
  { id: 'hollow-sphere', name: 'Vỏ cầu rỗng', formula: '2/3 mR²', c: 2 / 3, color: '#f59e0b' },
  { id: 'hoop', name: 'Vành tròn / Trụ rỗng', formula: '1 mR²', c: 1.0, color: '#f43f5e' },
];

export function CollisionRotationLab({ dark }: { dark: boolean }) {
  const [tab, setTab] = useState<TabMode>('collision');
  const [speed, setSpeed] = useState(1);

  // === TAB 1: 1D COLLISION ===
  const [m1, setM1] = useState(2.0);
  const [m2, setM2] = useState(3.0);
  const [v1Init, setV1Init] = useState(4.0);
  const [v2Init, setV2Init] = useState(-1.5);
  const [restitution, setRestitution] = useState(1.0);
  const [colPlaying, setColPlaying] = useState(true);
  const [collided, setCollided] = useState(false);

  const colCanvasRef = useRef<HTMLCanvasElement>(null);
  const colRef = useRef({
    x1: 150,
    x2: 450,
    v1: 4.0,
    v2: -1.5,
    hit: false,
    flash: 0,
  });

  const colPhysics = useMemo(() => {
    const pBefore = m1 * v1Init + m2 * v2Init;
    const kBefore = 0.5 * m1 * v1Init * v1Init + 0.5 * m2 * v2Init * v2Init;
    const v1After = (m1 * v1Init + m2 * v2Init - m2 * restitution * (v1Init - v2Init)) / (m1 + m2);
    const v2After = (m1 * v1Init + m2 * v2Init + m1 * restitution * (v1Init - v2Init)) / (m1 + m2);
    const kAfter = 0.5 * m1 * v1After * v1After + 0.5 * m2 * v2After * v2After;
    const deltaK = Math.max(0, kBefore - kAfter);
    return { pBefore, kBefore, v1After, v2After, kAfter, deltaK };
  }, [m1, m2, v1Init, v2Init, restitution]);

  const resetCollision = (nv1 = v1Init, nv2 = v2Init) => {
    colRef.current = { x1: 140, x2: 460, v1: nv1, v2: nv2, hit: false, flash: 0 };
    setCollided(false);
    setColPlaying(true);
  };

  useEffect(() => {
    if (tab !== 'collision') return;
    let raf = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.035, (now - last) / 1000) * speed;
      last = now;
      const st = colRef.current;
      const r1 = 22 + m1 * 3.2;
      const r2 = 22 + m2 * 3.2;
      const pxPerM = 40;

      if (colPlaying) {
        st.x1 += st.v1 * pxPerM * dt;
        st.x2 += st.v2 * pxPerM * dt;
        if (st.flash > 0) st.flash = Math.max(0, st.flash - dt * 3);

        // Collision check
        if (!st.hit && st.x1 + r1 >= st.x2 - r2 && st.v1 > st.v2) {
          const mid = (st.x1 + r1 + st.x2 - r2) / 2;
          st.x1 = mid - r1;
          st.x2 = mid + r2;
          st.v1 = colPhysics.v1After;
          st.v2 = colPhysics.v2After;
          st.hit = true;
          st.flash = 1;
          setCollided(true);
        }

        // Elastic wall bounce to keep blocks inside view
        if (st.x1 - r1 < 18 && st.v1 < 0) {
          st.x1 = 18 + r1;
          st.v1 = -st.v1;
        }
        if (st.x2 + r2 > 620 && st.v2 > 0) {
          st.x2 = 620 - r2;
          st.v2 = -st.v2;
        }
      }

      const canvas = colCanvasRef.current;
      if (canvas) {
        const w = canvas.parentElement?.clientWidth || 640;
        const h = 210;
        const ctx = setupHiDPICanvas(canvas, w, h);
        if (ctx) {
          const pal = getCanvasPalette(dark);
          ctx.fillStyle = pal.bg;
          ctx.fillRect(0, 0, w, h);

          const scaleX = w / 640;
          const floorY = h - 42;

          // Track floor
          ctx.strokeStyle = pal.axis;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(12, floorY);
          ctx.lineTo(w - 12, floorY);
          ctx.stroke();

          // Collision flash
          if (st.flash > 0) {
            const fx = ((st.x1 + r1 + st.x2 - r2) / 2) * scaleX;
            ctx.beginPath();
            ctx.arc(fx, floorY - 32, 26 * (1.2 - st.flash * 0.4), 0, Math.PI * 2);
            ctx.fillStyle = `rgba(251, 191, 36, ${st.flash * 0.55})`;
            ctx.fill();
          }

          // Block 1
          const b1x = st.x1 * scaleX;
          const b1w = r1 * 2 * scaleX;
          const b1h = r1 * 1.5;
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(b1x - b1w / 2, floorY - b1h, b1w, b1h);
          ctx.fillStyle = '#0f172a';
          ctx.font = 'bold 12px JetBrains Mono, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`m₁=${m1}kg`, b1x, floorY - b1h / 2 + 4);

          // Velocity arrow 1
          if (Math.abs(st.v1) > 0.05) {
            const ax = b1x + st.v1 * 18;
            const ay = floorY - b1h - 18;
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(b1x, ay);
            ctx.lineTo(ax, ay);
            ctx.stroke();
            ctx.fillStyle = '#38bdf8';
            ctx.font = '11px JetBrains Mono, monospace';
            ctx.fillText(`v₁=${st.v1.toFixed(2)}`, b1x, ay - 7);
          }

          // Block 2
          const b2x = st.x2 * scaleX;
          const b2w = r2 * 2 * scaleX;
          const b2h = r2 * 1.5;
          ctx.fillStyle = '#f43f5e';
          ctx.fillRect(b2x - b2w / 2, floorY - b2h, b2w, b2h);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 12px JetBrains Mono, monospace';
          ctx.fillText(`m₂=${m2}kg`, b2x, floorY - b2h / 2 + 4);

          if (Math.abs(st.v2) > 0.05) {
            const ax = b2x + st.v2 * 18;
            const ay = floorY - b2h - 18;
            ctx.strokeStyle = '#f43f5e';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(b2x, ay);
            ctx.lineTo(ax, ay);
            ctx.stroke();
            ctx.fillStyle = '#f43f5e';
            ctx.font = '11px JetBrains Mono, monospace';
            ctx.fillText(`v₂=${st.v2.toFixed(2)}`, b2x, ay - 7);
          }

          ctx.textAlign = 'left';
          ctx.fillStyle = pal.textMuted;
          ctx.font = '11px JetBrains Mono, monospace';
          ctx.fillText(
            st.hit ? `ĐÃ VA CHẠM (e = ${restitution.toFixed(2)})` : `TRƯỚC VA CHẠM (e = ${restitution.toFixed(2)})`,
            14,
            20
          );
        }
      }

      if (colPlaying) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [tab, m1, m2, restitution, colPlaying, colPhysics, speed, dark]);

  // === TAB 2: ROLLING WITHOUT SLIPPING RACE ===
  const [angleDeg, setAngleDeg] = useState(25);
  const [rampLen, setRampLen] = useState(8.0);
  const [rollPlaying, setRollPlaying] = useState(true);
  const [rollT, setRollT] = useState(0);
  const rollCanvasRef = useRef<HTMLCanvasElement>(null);

  const g = 9.81;
  const sinTheta = Math.sin((angleDeg * Math.PI) / 180);

  const rollingStats = useMemo(() => {
    return ROLLING_BODIES.map((b) => {
      const a = (g * sinTheta) / (1 + b.c);
      const tFinish = Math.sqrt((2 * rampLen) / a);
      const vFinish = Math.sqrt(2 * a * rampLen);
      const rotPct = (b.c / (1 + b.c)) * 100;
      return { ...b, a, tFinish, vFinish, rotPct };
    });
  }, [sinTheta, rampLen]);

  const maxFinishTime = rollingStats[rollingStats.length - 1].tFinish;

  useEffect(() => {
    if (tab !== 'rolling' || !rollPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000) * speed;
      last = now;
      setRollT((prev) => {
        const next = prev + dt;
        if (next >= maxFinishTime + 0.4) {
          setRollPlaying(false);
          return maxFinishTime;
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [tab, rollPlaying, maxFinishTime, speed]);

  useEffect(() => {
    if (tab !== 'rolling') return;
    const canvas = rollCanvasRef.current;
    if (!canvas) return;
    const w = canvas.parentElement?.clientWidth || 640;
    const h = 290;
    const ctx = setupHiDPICanvas(canvas, w, h);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    // Draw 4 parallel inclined lanes vertically stacked so every rolling body is super clear
    const laneH = (h - 24) / 4;
    const startX = 135;
    const endX = w - 40;
    const laneW = endX - startX;
    const dropPx = Math.min(26, laneH * 0.45 * (angleDeg / 45));

    rollingStats.forEach((b, idx) => {
      const topY = 18 + idx * laneH;
      const yStart = topY + 18;
      const yEnd = yStart + dropPx;

      // Label on left
      ctx.fillStyle = b.color;
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(b.name, 10, yStart + 10);
      ctx.fillStyle = pal.textMuted;
      ctx.font = '10px JetBrains Mono, monospace';
      ctx.fillText(`I = ${b.formula}`, 10, yStart + 24);

      // Ramp line
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX, yStart + 14);
      ctx.lineTo(endX, yEnd + 14);
      ctx.stroke();

      // Finish flag
      ctx.strokeStyle = pal.grid;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(endX, topY + 2);
      ctx.lineTo(endX, topY + laneH - 4);
      ctx.stroke();
      ctx.setLineDash([]);

      // Distance traveled s = 0.5 * a * t^2 clamped to rampLen
      const s = Math.min(rampLen, 0.5 * b.a * rollT * rollT);
      const frac = s / rampLen;
      const rPx = 13;
      const cx = startX + frac * laneW;
      const cy = yStart + frac * dropPx;
      const rotAngle = (s / 0.35); // radians rolled

      // Rolling body with spoke
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotAngle);
      ctx.beginPath();
      ctx.arc(0, 0, rPx, 0, Math.PI * 2);
      if (b.id === 'hoop' || b.id === 'hollow-sphere') {
        ctx.strokeStyle = b.color;
        ctx.lineWidth = b.id === 'hoop' ? 4 : 2.8;
        ctx.stroke();
      } else {
        ctx.fillStyle = b.color;
        ctx.fill();
      }
      // Spoke line to visualize angular velocity ω
      ctx.strokeStyle = b.id === 'hoop' || b.id === 'hollow-sphere' ? b.color : '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-rPx + 2, 0);
      ctx.lineTo(rPx - 2, 0);
      ctx.moveTo(0, -rPx + 2);
      ctx.lineTo(0, rPx - 2);
      ctx.stroke();
      ctx.restore();

      // Finish time readout
      if (s >= rampLen - 1e-4) {
        ctx.fillStyle = b.color;
        ctx.font = 'bold 10px JetBrains Mono, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`#${idx + 1} · ${b.tFinish.toFixed(2)}s`, endX - 6, yEnd - 4);
      }
    });
  }, [tab, rollingStats, rampLen, rollT, angleDeg, dark]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTab('collision')}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              tab === 'collision'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            1. Va chạm 1D & Bảo toàn Động lượng
          </button>
          <button
            onClick={() => {
              setTab('rolling');
              setRollT(0);
              setRollPlaying(true);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
              tab === 'rolling'
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            2. Đua 4 Vật rắn Lăn không trượt (Momen quán tính)
          </button>
        </div>
        <SpeedControl value={speed} onChange={setSpeed} />
      </div>

      {tab === 'collision' ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
              <canvas ref={colCanvasRef} className="w-full block" style={{ height: 210 }} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label="Tổng động lượng p" value={`${colPhysics.pBefore.toFixed(2)} kg·m/s`} sub="Bảo toàn trước = sau" tone="cyan" />
              <MetricTile label="v₁' / v₂' sau va chạm" value={`${colPhysics.v1After.toFixed(2)} / ${colPhysics.v2After.toFixed(2)}`} sub="m/s" tone="accent" />
              <MetricTile label="Động năng K trước → sau" value={`${colPhysics.kBefore.toFixed(1)} → ${colPhysics.kAfter.toFixed(1)} J`} sub={collided ? 'Đã va chạm' : 'Dự báo'} tone="green" />
              <MetricTile
                label="Nhiệt hao phí ΔK"
                value={`${colPhysics.deltaK.toFixed(2)} J`}
                sub={colPhysics.kBefore > 0 ? `${((colPhysics.deltaK / colPhysics.kBefore) * 100).toFixed(0)}% K ban đầu` : '0%'}
                tone="amber"
              />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2', \quad e = -\frac{v_2'-v_1'}{v_2-v_1}" />
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => {
                  setRestitution(1.0);
                  resetCollision();
                }}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Sparkles className="w-3 h-3" /> Đàn hồi
              </button>
              <button
                onClick={() => {
                  setRestitution(0.5);
                  resetCollision();
                }}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                e = 0.5
              </button>
              <button
                onClick={() => {
                  setRestitution(0.0);
                  resetCollision();
                }}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                Mềm (e=0)
              </button>
            </div>

            <SliderControl label="Khối lượng m₁" value={m1} min={0.5} max={8} step={0.5} unit="kg" onChange={setM1} />
            <SliderControl label="Khối lượng m₂" value={m2} min={0.5} max={8} step={0.5} unit="kg" onChange={setM2} />
            <SliderControl label="Vận tốc đầu v₁" value={v1Init} min={-4} max={6} step={0.5} unit="m/s" onChange={(v) => { setV1Init(v); resetCollision(v, v2Init); }} />
            <SliderControl label="Vận tốc đầu v₂" value={v2Init} min={-6} max={4} step={0.5} unit="m/s" onChange={(v) => { setV2Init(v); resetCollision(v1Init, v); }} />
            <SliderControl label="Hệ số phục hồi e" value={restitution} min={0} max={1} step={0.05} onChange={setRestitution} />

            <div className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                onClick={() => setColPlaying((p) => !p)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
              >
                {colPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {colPlaying ? 'Tạm dừng' : 'Tiếp tục'}
              </button>
              <button
                onClick={() => resetCollision()}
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
              <canvas ref={rollCanvasRef} className="w-full block" style={{ height: 290 }} />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {rollingStats.map((b, i) => (
                <MetricTile
                  key={b.id}
                  label={`#${i + 1} ${b.name}`}
                  value={`a = ${b.a.toFixed(2)} m/s²`}
                  sub={`K_quay: ${b.rotPct.toFixed(0)}% · t=${b.tFinish.toFixed(2)}s`}
                  tone={i === 0 ? 'cyan' : i === 1 ? 'green' : i === 2 ? 'amber' : 'accent'}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="a = \frac{g\sin\theta}{1 + I/(mR^2)}" />
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Gia tốc lăn không trượt <strong>không phụ thuộc khối lượng m hay bán kính R</strong>, chỉ phụ thuộc hệ số hình dạng{' '}
              <code className="font-mono">c = I/(mR²)</code>. Vật càng tập trung khối lượng gần tâm thì về đích càng sớm.
            </p>

            <SliderControl
              label="Góc nghiêng dốc θ"
              value={angleDeg}
              min={10}
              max={45}
              step={1}
              unit="°"
              onChange={(v) => {
                setAngleDeg(v);
                setRollT(0);
                setRollPlaying(true);
              }}
            />
            <SliderControl
              label="Chiều dài dốc L"
              value={rampLen}
              min={4}
              max={16}
              step={1}
              unit="m"
              onChange={(v) => {
                setRampLen(v);
                setRollT(0);
                setRollPlaying(true);
              }}
            />

            <div className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                onClick={() => setRollPlaying((p) => !p)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
              >
                {rollPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {rollPlaying ? 'Tạm dừng' : 'Tiếp tục'}
              </button>
              <button
                onClick={() => {
                  setRollT(0);
                  setRollPlaying(true);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Thả đua lại
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
