import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, AlertTriangle, Zap, StepForward } from 'lucide-react';
import { MetricTile, SliderControl, SpeedControl, getCanvasPalette, setupHiDPICanvas } from './labUtils';

type TcpVariant = 'reno' | 'tahoe';
type TcpPhase = 'Slow Start' | 'Congestion Avoidance' | 'Fast Recovery';

interface TcpPoint {
  rtt: number;
  cwnd: number;
  ssthresh: number;
  phase: TcpPhase;
  event?: '3-DupACK' | 'Timeout';
}

export function NetworkTCPLab({ dark }: { dark: boolean }) {
  const [variant, setVariant] = useState<TcpVariant>('reno');
  const [initSsthresh, setInitSsthresh] = useState(16);
  const [points, setPoints] = useState<TcpPoint[]>([
    { rtt: 0, cwnd: 1, ssthresh: 16, phase: 'Slow Start' },
  ]);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const reset = (nextSs = initSsthresh) => {
    setPlaying(false);
    setPoints([{ rtt: 0, cwnd: 1, ssthresh: nextSs, phase: 'Slow Start' }]);
  };

  const stepNormal = () => {
    setPoints((prev) => {
      const last = prev[prev.length - 1];
      const nextRtt = last.rtt + 1;
      let nextCwnd = last.cwnd;
      let nextPhase: TcpPhase = last.phase;

      if (last.cwnd < last.ssthresh) {
        nextCwnd = Math.min(last.ssthresh, last.cwnd * 2);
        nextPhase = nextCwnd >= last.ssthresh ? 'Congestion Avoidance' : 'Slow Start';
      } else {
        nextCwnd = last.cwnd + 1;
        nextPhase = 'Congestion Avoidance';
      }

      const next: TcpPoint = {
        rtt: nextRtt,
        cwnd: nextCwnd,
        ssthresh: last.ssthresh,
        phase: nextPhase,
      };
      return [...prev.slice(-39), next];
    });
  };

  const injectLoss = (kind: '3-DupACK' | 'Timeout') => {
    setPoints((prev) => {
      const last = prev[prev.length - 1];
      const nextSs = Math.max(2, Math.floor(last.cwnd / 2));
      let nextCwnd = 1;
      let nextPhase: TcpPhase = 'Slow Start';

      if (kind === '3-DupACK' && variant === 'reno') {
        nextCwnd = nextSs;
        nextPhase = 'Fast Recovery';
      } else {
        // Timeout or Tahoe on 3-DupACK -> drop to 1 MSS
        nextCwnd = 1;
        nextPhase = 'Slow Start';
      }

      const next: TcpPoint = {
        rtt: last.rtt + 1,
        cwnd: nextCwnd,
        ssthresh: nextSs,
        phase: nextPhase,
        event: kind,
      };
      return [...prev.slice(-39), next];
    });
  };

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(stepNormal, Math.round(520 / speed));
    return () => window.clearInterval(id);
  }, [playing, variant, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.parentElement?.clientWidth || 680;
    const height = 340;
    const ctx = setupHiDPICanvas(canvas, width, height);
    if (!ctx) return;
    const pal = getCanvasPalette(dark);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const pad = { l: 48, r: 24, t: 26, b: 36 };
    const pw = width - pad.l - pad.r;
    const ph = height - pad.t - pad.b;

    const rttMin = points[0].rtt;
    const rttMax = Math.max(rttMin + 15, points[points.length - 1].rtt + 2);
    const maxY = Math.max(24, ...points.map((p) => Math.max(p.cwnd, p.ssthresh))) * 1.15;

    const toX = (rtt: number) => pad.l + ((rtt - rttMin) / (rttMax - rttMin)) * pw;
    const toY = (v: number) => pad.t + ph - (v / maxY) * ph;

    // Grid
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = pad.t + (i / 5) * ph;
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(pad.l + pw, y);
      ctx.stroke();
      const val = maxY * (1 - i / 5);
      ctx.fillStyle = pal.textMuted;
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(0), pad.l - 8, y + 4);
    }

    // Axes
    ctx.strokeStyle = pal.axis;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(pad.l + pw, pad.t + ph);
    ctx.stroke();

    // ssthresh step line (dashed amber)
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = pal.amber;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    points.forEach((p, idx) => {
      const x = toX(p.rtt);
      const y = toY(p.ssthresh);
      if (idx === 0) ctx.moveTo(x, y);
      else {
        ctx.lineTo(x, toY(points[idx - 1].ssthresh));
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();
    ctx.restore();

    // cwnd line
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    points.forEach((p, idx) => {
      const x = toX(p.rtt);
      const y = toY(p.cwnd);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Nodes & loss markers
    for (const p of points) {
      const x = toX(p.rtt);
      const y = toY(p.cwnd);
      ctx.beginPath();
      ctx.arc(x, y, p.event ? 5.5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = p.event === 'Timeout' ? pal.rose : p.event === '3-DupACK' ? pal.amber : pal.cyan;
      ctx.fill();
      if (p.event) {
        ctx.fillStyle = p.event === 'Timeout' ? pal.rose : pal.amber;
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(p.event, x, Math.max(pad.t + 10, y - 10));
      }
    }

    // Labels
    ctx.fillStyle = pal.textMuted;
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('cwnd (MSS) — đường xanh  |  ssthresh — nét đứt vàng', pad.l + 6, pad.t - 8);
    ctx.textAlign = 'center';
    for (let r = rttMin; r <= rttMax; r += Math.max(1, Math.ceil((rttMax - rttMin) / 10))) {
      ctx.fillText(`RTT ${r}`, toX(r), pad.t + ph + 18);
    }
  }, [points, dark]);

  const latest = points[points.length - 1];

  return (
    <div className="grid lg:grid-cols-12 gap-4">
      <div className="lg:col-span-8 space-y-3">
        <div className="rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-code)]">
          <canvas ref={canvasRef} className="w-full block" style={{ height: 340 }} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <MetricTile label="cwnd hiện tại" value={`${latest.cwnd} MSS`} tone="accent" />
          <MetricTile label="Ngưỡng ssthresh" value={`${latest.ssthresh} MSS`} tone="amber" />
          <MetricTile label="Giai đoạn" value={latest.phase} tone="cyan" />
          <MetricTile label="Vòng RTT" value={`#${latest.rtt}`} sub={variant === 'reno' ? 'TCP Reno' : 'TCP Tahoe'} tone="green" />
        </div>
      </div>

      <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-4">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
          Biến thể TCP
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              ['reno', 'TCP Reno'],
              ['tahoe', 'TCP Tahoe'],
            ] as [TcpVariant, string][]
          ).map(([v, lbl]) => (
            <button
              key={v}
              onClick={() => setVariant(v)}
              className={`px-2.5 py-2 rounded-md text-xs font-mono border cursor-pointer ${
                variant === v
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <SliderControl
          label="ssthresh khởi tạo"
          value={initSsthresh}
          min={4}
          max={32}
          step={2}
          unit="MSS"
          onChange={(v) => {
            setInitSsthresh(v);
            reset(v);
          }}
        />

        <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
            Bơm sự kiện nghẽn mạng
          </div>
          <button
            onClick={() => injectLoss('3-DupACK')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-amber-500/50 bg-amber-500/12 text-amber-500 text-xs font-mono font-semibold cursor-pointer hover:brightness-110"
          >
            <Zap className="w-3.5 h-3.5" />
            Gây 3 Duplicate ACKs
          </button>
          <button
            onClick={() => injectLoss('Timeout')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-rose-500/50 bg-rose-500/12 text-rose-500 text-xs font-mono font-semibold cursor-pointer hover:brightness-110"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Gây Timeout (mất gói nặng)
          </button>
        </div>

        <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2.5">
          <SpeedControl value={speed} onChange={setSpeed} />
          <div className="flex gap-1.5">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-semibold cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Tạm dừng' : 'Tự chạy'}
          </button>
          <button
            onClick={stepNormal}
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-xs font-mono cursor-pointer"
            title="Tiến thêm 1 RTT"
          >
            <StepForward className="w-3.5 h-3.5" /> +1 RTT
          </button>
          <button
            onClick={() => reset()}
            className="p-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          </div>
        </div>

        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
          Khi xảy ra <strong>3 Dup ACKs</strong>: <strong>TCP Reno</strong> cắt đôi <code>cwnd = ssthresh</code> (Fast Recovery), còn <strong>TCP Tahoe</strong> tụt thẳng về <code>1 MSS</code> giống Timeout.
        </p>
      </div>
    </div>
  );
}
