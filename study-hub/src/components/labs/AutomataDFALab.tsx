import { useEffect, useMemo, useState } from 'react';
import { ChevronRight, FastForward, Pause, Play, RotateCcw } from 'lucide-react';
import { MetricTile, SpeedControl } from './labUtils';

interface DFADef {
  id: string;
  name: string;
  desc: string;
  states: { id: string; x: number; y: number; accept?: boolean }[];
  start: string;
  transitions: Record<string, { '0': string; '1': string }>;
  sample: string;
}

const DFAS: DFADef[] = [
  {
    id: 'end01',
    name: 'Kết thúc bằng "01"',
    desc: 'Chấp nhận mọi chuỗi nhị phân kết thúc bằng 01 (L = (0+1)*01)',
    states: [
      { id: 'q0', x: 110, y: 120 },
      { id: 'q1', x: 290, y: 120 },
      { id: 'q2', x: 470, y: 120, accept: true },
    ],
    start: 'q0',
    transitions: {
      q0: { '0': 'q1', '1': 'q0' },
      q1: { '0': 'q1', '1': 'q2' },
      q2: { '0': 'q1', '1': 'q0' },
    },
    sample: '100101',
  },
  {
    id: 'even1',
    name: 'Số lượng bit "1" chẵn',
    desc: 'Chấp nhận chuỗi có số ký tự 1 là số chẵn (0, 2, 4...)',
    states: [
      { id: 'q0', x: 180, y: 120, accept: true },
      { id: 'q1', x: 410, y: 120 },
    ],
    start: 'q0',
    transitions: {
      q0: { '0': 'q0', '1': 'q1' },
      q1: { '0': 'q1', '1': 'q0' },
    },
    sample: '101101',
  },
  {
    id: 'div3',
    name: 'Số nhị phân chia hết cho 3',
    desc: 'Trạng thái q0, q1, q2 biểu diễn số dư mod 3 khi đọc từ trái sang phải',
    states: [
      { id: 'q0', x: 110, y: 120, accept: true },
      { id: 'q1', x: 290, y: 120 },
      { id: 'q2', x: 470, y: 120 },
    ],
    start: 'q0',
    transitions: {
      q0: { '0': 'q0', '1': 'q1' },
      q1: { '0': 'q2', '1': 'q0' },
      q2: { '0': 'q1', '1': 'q2' },
    },
    sample: '1100',
  },
  {
    id: 'sub101',
    name: 'Chứa chuỗi con "101"',
    desc: 'Chấp nhận chuỗi có chứa ít nhất một đoạn 101',
    states: [
      { id: 'q0', x: 85, y: 120 },
      { id: 'q1', x: 225, y: 120 },
      { id: 'q2', x: 365, y: 120 },
      { id: 'q3', x: 505, y: 120, accept: true },
    ],
    start: 'q0',
    transitions: {
      q0: { '0': 'q0', '1': 'q1' },
      q1: { '0': 'q2', '1': 'q1' },
      q2: { '0': 'q0', '1': 'q3' },
      q3: { '0': 'q3', '1': 'q3' },
    },
    sample: '011010',
  },
];

export function AutomataDFALab() {
  const [dfaIdx, setDfaIdx] = useState(0);
  const [inputStr, setInputStr] = useState(DFAS[0].sample);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const dfa = DFAS[dfaIdx];
  const cleanInput = useMemo(() => inputStr.replace(/[^01]/g, '').slice(0, 18), [inputStr]);

  const trace = useMemo(() => {
    const path: { state: string; char?: '0' | '1'; next?: string }[] = [{ state: dfa.start }];
    let cur = dfa.start;
    for (let i = 0; i < cleanInput.length; i++) {
      const ch = cleanInput[i] as '0' | '1';
      const nxt = dfa.transitions[cur][ch];
      path.push({ state: nxt, char: ch, next: nxt });
      cur = nxt;
    }
    return path;
  }, [dfa, cleanInput]);

  const safeStep = Math.min(step, cleanInput.length);
  const currentState = trace[safeStep]?.state ?? dfa.start;
  const prevState = safeStep > 0 ? trace[safeStep - 1]?.state : null;
  const lastChar = safeStep > 0 ? (cleanInput[safeStep - 1] as '0' | '1') : null;
  const isFinished = safeStep === cleanInput.length;
  const accepted = Boolean(dfa.states.find((s) => s.id === currentState)?.accept);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= cleanInput.length) {
          setPlaying(false);
          return cleanInput.length;
        }
        return s + 1;
      });
    }, Math.round(520 / speed));
    return () => window.clearInterval(id);
  }, [playing, cleanInput.length, speed]);

  // Group transitions between same (from, to) pairs for clean labels
  const edges = useMemo(() => {
    const map = new Map<string, { from: string; to: string; labels: string[] }>();
    for (const [from, trans] of Object.entries(dfa.transitions)) {
      (['0', '1'] as const).forEach((ch) => {
        const to = trans[ch];
        const key = `${from}->${to}`;
        const existing = map.get(key);
        if (existing) existing.labels.push(ch);
        else map.set(key, { from, to, labels: [ch] });
      });
    }
    return Array.from(map.values());
  }, [dfa]);

  const stateMap = useMemo(() => {
    const m: Record<string, { x: number; y: number; accept?: boolean }> = {};
    dfa.states.forEach((s) => (m[s.id] = s));
    return m;
  }, [dfa]);

  return (
    <div className="space-y-4">
      {/* Preset selector */}
      <div className="flex flex-wrap gap-2">
        {DFAS.map((d, idx) => (
          <button
            key={d.id}
            onClick={() => {
              setPlaying(false);
              setDfaIdx(idx);
              setInputStr(d.sample);
              setStep(0);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
              dfaIdx === idx
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>

      {/* Input & Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={inputStr}
          onChange={(e) => {
            setPlaying(false);
            setInputStr(e.target.value.replace(/[^01]/g, ''));
            setStep(0);
          }}
          placeholder="Nhập chuỗi 0 và 1..."
          className="w-48 px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-sm text-[var(--text-primary)] tracking-widest"
        />
        <button
          onClick={() => {
            if (!playing && isFinished) setStep(0);
            setPlaying((p) => !p);
          }}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
        >
          {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          {playing ? 'Tạm dừng' : 'Tự chạy'}
        </button>
        <button
          onClick={() => {
            setPlaying(false);
            setStep((s) => Math.min(cleanInput.length, s + 1));
          }}
          disabled={isFinished}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
        >
          1 ký tự <ChevronRight className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => {
            setPlaying(false);
            setStep(cleanInput.length);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
        >
          <FastForward className="w-3.5 h-3.5" /> Cuối
        </button>
        <button
          onClick={() => {
            setPlaying(false);
            setStep(0);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
        <SpeedControl value={speed} onChange={setSpeed} />
        <span className="text-xs text-[var(--text-muted)] ml-auto">{dfa.desc}</span>
      </div>

      {/* Tape display */}
      <div className="flex items-center gap-1.5 flex-wrap font-mono text-xs">
        <span className="text-[var(--text-muted)] mr-1">Băng đọc:</span>
        {cleanInput.length === 0 ? (
          <span className="px-2 py-1 rounded border border-[var(--border-subtle)] text-[var(--text-muted)]">ε (rỗng)</span>
        ) : (
          cleanInput.split('').map((ch, idx) => (
            <span
              key={idx}
              className={`w-7 h-7 inline-flex items-center justify-center rounded border font-bold ${
                idx < safeStep
                  ? 'border-[var(--green)] bg-[rgba(63,185,80,0.14)] text-[var(--green)]'
                  : idx === safeStep
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)]'
              }`}
            >
              {ch}
            </span>
          ))
        )}
      </div>

      {/* State Diagram SVG */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] overflow-x-auto">
        <svg viewBox="0 0 580 235" className="w-full min-w-[480px] h-[230px]">
          <defs>
            <marker id="dfa-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
            </marker>
            <marker id="dfa-arr-act" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--amber)" />
            </marker>
          </defs>

          {/* Start arrow */}
          <line
            x1={stateMap[dfa.start].x - 56}
            y1={stateMap[dfa.start].y}
            x2={stateMap[dfa.start].x - 28}
            y2={stateMap[dfa.start].y}
            stroke="var(--cyan)"
            strokeWidth={2}
            markerEnd="url(#dfa-arr)"
          />

          {/* Edges */}
          {edges.map((e, idx) => {
            const a = stateMap[e.from];
            const b = stateMap[e.to];
            const active = prevState === e.from && currentState === e.to && lastChar !== null && e.labels.includes(lastChar);
            const stroke = active ? 'var(--amber)' : 'var(--border-strong)';
            const marker = active ? 'url(#dfa-arr-act)' : 'url(#dfa-arr)';

            if (e.from === e.to) {
              // Self loop above node
              return (
                <g key={idx}>
                  <path
                    d={`M ${a.x - 10} ${a.y - 23} C ${a.x - 28} ${a.y - 68}, ${a.x + 28} ${a.y - 68}, ${a.x + 10} ${a.y - 25}`}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={active ? 2.4 : 1.6}
                    markerEnd={marker}
                  />
                  <text
                    x={a.x}
                    y={a.y - 62}
                    textAnchor="middle"
                    fill={active ? 'var(--amber)' : 'var(--text-secondary)'}
                    fontSize={11}
                    fontWeight={700}
                    fontFamily="ui-monospace"
                  >
                    {e.labels.join(',')}
                  </text>
                </g>
              );
            }

            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const len = Math.hypot(dx, dy) || 1;
            const ux = dx / len;
            const uy = dy / len;
            // Curve up if left->right, curve down if right->left
            const bend = dx > 0 ? -28 : 42;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2 + bend;

            return (
              <g key={idx}>
                <path
                  d={`M ${a.x + ux * 24} ${a.y + uy * 24 + (bend > 0 ? 6 : -6)} Q ${mx} ${my} ${b.x - ux * 26} ${b.y - uy * 26 + (bend > 0 ? 6 : -6)}`}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={active ? 2.4 : 1.6}
                  markerEnd={marker}
                />
                <text
                  x={mx}
                  y={my + (bend > 0 ? 14 : -4)}
                  textAnchor="middle"
                  fill={active ? 'var(--amber)' : 'var(--text-secondary)'}
                  fontSize={11}
                  fontWeight={700}
                  fontFamily="ui-monospace"
                >
                  {e.labels.join(',')}
                </text>
              </g>
            );
          })}

          {/* States */}
          {dfa.states.map((s) => {
            const isCur = s.id === currentState;
            return (
              <g key={s.id}>
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={24}
                  fill={isCur ? 'var(--accent-soft)' : 'var(--bg-elevated)'}
                  stroke={isCur ? 'var(--accent)' : s.accept ? 'var(--green)' : 'var(--border-strong)'}
                  strokeWidth={isCur ? 2.8 : 2}
                />
                {s.accept && (
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r={19}
                    fill="none"
                    stroke={isCur ? 'var(--accent)' : 'var(--green)'}
                    strokeWidth={1.5}
                  />
                )}
                <text
                  x={s.x}
                  y={s.y + 4}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize={13}
                  fontWeight={700}
                  fontFamily="ui-monospace"
                >
                  {s.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <MetricTile label="Trạng thái hiện tại" value={currentState} tone="accent" />
        <MetricTile label="Tiến độ đọc" value={`${safeStep} / ${cleanInput.length} ký tự`} tone="cyan" />
        <MetricTile
          label="Kết quả kiểm tra"
          value={!isFinished ? 'Đang chạy...' : accepted ? 'ACCEPT (Chấp nhận ✓)' : 'REJECT (Từ chối ✕)'}
          tone={!isFinished ? 'default' : accepted ? 'green' : 'amber'}
        />
      </div>
    </div>
  );
}
