import { useEffect, useMemo, useState } from 'react';
import { FastForward, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { MetricTile, SliderControl } from './labUtils';

type Mode = 'vi' | 'qlearning';
type Action = 0 | 1 | 2 | 3; // 0: Up, 1: Right, 2: Down, 3: Left

const ROWS = 3;
const COLS = 4;
const WALL_R = 1;
const WALL_C = 1;
const GOAL_POS = { r: 0, c: 3 };
const PIT_POS = { r: 1, c: 3 };
const START_POS = { r: 2, c: 0 };

const ACTIONS: { id: Action; dr: number; dc: number; arrow: string }[] = [
  { id: 0, dr: -1, dc: 0, arrow: '↑' },
  { id: 1, dr: 0, dc: 1, arrow: '→' },
  { id: 2, dr: 1, dc: 0, arrow: '↓' },
  { id: 3, dr: 0, dc: -1, arrow: '←' },
];

const isWall = (r: number, c: number) => r === WALL_R && c === WALL_C;
const isTerminal = (r: number, c: number) =>
  (r === GOAL_POS.r && c === GOAL_POS.c) || (r === PIT_POS.r && c === PIT_POS.c);

function moveCell(r: number, c: number, a: Action): [number, number] {
  const { dr, dc } = ACTIONS[a];
  const nr = r + dr;
  const nc = c + dc;
  if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || isWall(nr, nc)) return [r, c];
  return [nr, nc];
}

function getTransitions(r: number, c: number, a: Action, noise: number): { nr: number; nc: number; p: number }[] {
  const left = ((a + 3) % 4) as Action;
  const right = ((a + 1) % 4) as Action;
  const outcomes: [Action, number][] = [
    [a, 1 - noise],
    [left, noise / 2],
    [right, noise / 2],
  ];
  const map = new Map<string, { nr: number; nc: number; p: number }>();
  for (const [act, prob] of outcomes) {
    if (prob <= 0) continue;
    const [nr, nc] = moveCell(r, c, act);
    const k = `${nr}-${nc}`;
    const ex = map.get(k);
    if (ex) ex.p += prob;
    else map.set(k, { nr, nc, p: prob });
  }
  return Array.from(map.values());
}

function makeInitialV(): number[][] {
  return Array.from({ length: ROWS }, (_, r) =>
    Array.from({ length: COLS }, (_, c) => {
      if (r === GOAL_POS.r && c === GOAL_POS.c) return 1;
      if (r === PIT_POS.r && c === PIT_POS.c) return -1;
      return 0;
    })
  );
}

function makeInitialQ(): number[][][] {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => [0, 0, 0, 0])
  );
}

function bellmanSweep(V: number[][], livingReward: number, gamma: number, noise: number): { nextV: number[][]; delta: number } {
  const nextV = makeInitialV();
  let delta = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (isWall(r, c) || isTerminal(r, c)) continue;
      let best = -Infinity;
      for (const act of ACTIONS) {
        let q = 0;
        for (const tr of getTransitions(r, c, act.id, noise)) {
          q += tr.p * (livingReward + gamma * V[tr.nr][tr.nc]);
        }
        if (q > best) best = q;
      }
      nextV[r][c] = best;
      delta = Math.max(delta, Math.abs(best - V[r][c]));
    }
  }
  return { nextV, delta };
}

export function AIMDPRLLab() {
  const [mode, setMode] = useState<Mode>('vi');

  // Shared MDP params
  const [livingReward, setLivingReward] = useState(-0.04);
  const [gamma, setGamma] = useState(0.9);
  const [noise, setNoise] = useState(0.2);

  // Value Iteration state
  const [V, setV] = useState<number[][]>(() => makeInitialV());
  const [viIter, setViIter] = useState(0);
  const [viDelta, setViDelta] = useState(0);
  const [viPlaying, setViPlaying] = useState(false);

  // Q-Learning state
  const [Q, setQ] = useState<number[][][]>(() => makeInitialQ());
  const [alpha, setAlpha] = useState(0.25);
  const [epsilon, setEpsilon] = useState(0.2);
  const [agentPos, setAgentPos] = useState<{ r: number; c: number }>(START_POS);
  const [episodes, setEpisodes] = useState(0);
  const [qlSteps, setQlSteps] = useState(0);
  const [qlPlaying, setQlPlaying] = useState(false);

  const resetVI = () => {
    setViPlaying(false);
    setV(makeInitialV());
    setViIter(0);
    setViDelta(0);
  };

  const stepVI = (count = 1) => {
    setV((prev) => {
      let cur = prev;
      let lastDelta = 0;
      for (let i = 0; i < count; i++) {
        const res = bellmanSweep(cur, livingReward, gamma, noise);
        cur = res.nextV;
        lastDelta = res.delta;
      }
      setViDelta(lastDelta);
      return cur;
    });
    setViIter((k) => k + count);
  };

  useEffect(() => {
    if (!viPlaying || mode !== 'vi') return;
    const id = window.setInterval(() => {
      setV((prev) => {
        const res = bellmanSweep(prev, livingReward, gamma, noise);
        setViDelta(res.delta);
        if (res.delta < 1e-4) setViPlaying(false);
        return res.nextV;
      });
      setViIter((k) => k + 1);
    }, 420);
    return () => window.clearInterval(id);
  }, [viPlaying, mode, livingReward, gamma, noise]);

  // Optimal policy derived from V
  const viPolicy = useMemo(() => {
    return Array.from({ length: ROWS }, (_, r) =>
      Array.from({ length: COLS }, (_, c) => {
        if (isWall(r, c) || isTerminal(r, c)) return '';
        let bestA: Action = 0;
        let bestVal = -Infinity;
        for (const act of ACTIONS) {
          let q = 0;
          for (const tr of getTransitions(r, c, act.id, noise)) {
            q += tr.p * (livingReward + gamma * V[tr.nr][tr.nc]);
          }
          if (q > bestVal) {
            bestVal = q;
            bestA = act.id;
          }
        }
        return ACTIONS[bestA].arrow;
      })
    );
  }, [V, livingReward, gamma, noise]);

  // Q-Learning single step
  const runQLSteps = (numSteps: number) => {
    setQ((prevQ) => {
      const nextQ = prevQ.map((row) => row.map((arr) => [...arr]));
      let { r, c } = agentPos;
      let epInc = 0;

      for (let s = 0; s < numSteps; s++) {
        // Choose action epsilon-greedy
        let a: Action;
        if (Math.random() < epsilon) {
          a = Math.floor(Math.random() * 4) as Action;
        } else {
          const qs = nextQ[r][c];
          let bestIdx = 0;
          for (let i = 1; i < 4; i++) if (qs[i] > qs[bestIdx]) bestIdx = i;
          a = bestIdx as Action;
        }

        // Sample stochastic transition
        const rand = Math.random();
        let actualA: Action = a;
        if (rand < noise / 2) actualA = ((a + 3) % 4) as Action;
        else if (rand < noise) actualA = ((a + 1) % 4) as Action;

        const [nr, nc] = moveCell(r, c, actualA);
        let reward = livingReward;
        let maxNext = Math.max(...nextQ[nr][nc]);
        let done = false;
        if (nr === GOAL_POS.r && nc === GOAL_POS.c) {
          reward = 1;
          maxNext = 0;
          done = true;
        } else if (nr === PIT_POS.r && nc === PIT_POS.c) {
          reward = -1;
          maxNext = 0;
          done = true;
        }

        nextQ[r][c][a] = nextQ[r][c][a] + alpha * (reward + gamma * maxNext - nextQ[r][c][a]);

        if (done) {
          r = START_POS.r;
          c = START_POS.c;
          epInc++;
        } else {
          r = nr;
          c = nc;
        }
      }

      setAgentPos({ r, c });
      if (epInc > 0) setEpisodes((e) => e + epInc);
      setQlSteps((st) => st + numSteps);
      return nextQ;
    });
  };

  useEffect(() => {
    if (!qlPlaying || mode !== 'qlearning') return;
    const id = window.setInterval(() => {
      runQLSteps(3);
    }, 110);
    return () => window.clearInterval(id);
  }, [qlPlaying, mode, agentPos, alpha, epsilon, gamma, noise, livingReward]);

  const resetQL = () => {
    setQlPlaying(false);
    setQ(makeInitialQ());
    setAgentPos(START_POS);
    setEpisodes(0);
    setQlSteps(0);
  };

  const cellBg = (val: number) => {
    const clamped = Math.max(-1, Math.min(1, val));
    if (clamped >= 0) return `rgba(63, 185, 80, ${(0.08 + clamped * 0.34).toFixed(3)})`;
    return `rgba(248, 81, 73, ${(0.08 + -clamped * 0.34).toFixed(3)})`;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['vi', '1. MDP — Value Iteration (Lặp giá trị Bellman)'],
            ['qlearning', '2. Active RL — Q-Learning (Tác nhân tự học)'],
          ] as [Mode, string][]
        ).map(([m, lbl]) => (
          <button
            key={m}
            onClick={() => {
              setViPlaying(false);
              setQlPlaying(false);
              setMode(m);
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
              mode === m
                ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Controls */}
        <div className="lg:col-span-4 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <SliderControl
            label="Thưởng sống R(s)"
            value={livingReward}
            min={-2.0}
            max={0.1}
            step={0.02}
            onChange={(v) => setLivingReward(Number(v.toFixed(2)))}
          />
          <SliderControl label="Hệ số chiết khấu γ" value={gamma} min={0.1} max={0.99} step={0.01} onChange={setGamma} />
          <SliderControl
            label="Nhiễu trượt (Noise)"
            value={noise}
            min={0}
            max={0.4}
            step={0.05}
            onChange={(v) => setNoise(Number(v.toFixed(2)))}
          />

          {mode === 'vi' ? (
            <>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  { lbl: 'R=-0.04 (Chuẩn)', r: -0.04 },
                  { lbl: 'R=-0.4 (Gấp)', r: -0.4 },
                  { lbl: 'R=-2.0 (Lao -1)', r: -2.0 },
                  { lbl: 'R=+0.02 (Né đích)', r: 0.02 },
                ].map((p) => (
                  <button
                    key={p.lbl}
                    onClick={() => {
                      setLivingReward(p.r);
                      setV(makeInitialV());
                      setViIter(0);
                      setViPlaying(true);
                    }}
                    className="px-2 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[11px] font-mono text-[var(--text-secondary)] cursor-pointer"
                  >
                    {p.lbl}
                  </button>
                ))}
              </div>
              <div className="flex gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                <button
                  onClick={() => setViPlaying((p) => !p)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
                >
                  {viPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {viPlaying ? 'Dừng' : 'Chạy VI'}
                </button>
                <button
                  onClick={() => {
                    setViPlaying(false);
                    stepVI(1);
                  }}
                  className="px-2.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono cursor-pointer"
                  title="+1 vòng Bellman"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    setViPlaying(false);
                    stepVI(15);
                  }}
                  className="px-2.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono cursor-pointer"
                  title="+15 vòng"
                >
                  <FastForward className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={resetVI}
                  className="px-2.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono cursor-pointer"
                  title="Reset"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <>
              <SliderControl label="Tốc độ học α" value={alpha} min={0.05} max={0.8} step={0.05} onChange={setAlpha} />
              <SliderControl label="Khám phá ε-greedy" value={epsilon} min={0.05} max={0.8} step={0.05} onChange={setEpsilon} />
              <div className="flex gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                <button
                  onClick={() => setQlPlaying((p) => !p)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold cursor-pointer"
                >
                  {qlPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {qlPlaying ? 'Dừng' : 'Tự học'}
                </button>
                <button
                  onClick={() => {
                    setQlPlaying(false);
                    runQLSteps(1);
                  }}
                  className="px-2.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono cursor-pointer"
                  title="+1 bước"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    setQlPlaying(false);
                    runQLSteps(500);
                  }}
                  className="px-2.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono cursor-pointer"
                  title="+500 bước nhanh"
                >
                  <FastForward className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={resetQL}
                  className="px-2.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono cursor-pointer"
                  title="Reset Q"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          )}

          <div className="text-[11px] font-mono text-[var(--text-muted)]">
            Môi trường AIMA 4×3: hành động thành công {Math.round((1 - noise) * 100)}%, trượt trái/phải mỗi bên {Math.round((noise / 2) * 100)}%.
          </div>
        </div>

        {/* 4x3 Gridworld Stage */}
        <div className="lg:col-span-8 space-y-3">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4">
            <div className="grid grid-cols-4 gap-2.5 max-w-[560px] mx-auto">
              {Array.from({ length: ROWS }, (_, r) =>
                Array.from({ length: COLS }, (_, c) => {
                  if (isWall(r, c)) {
                    return (
                      <div
                        key={`${r}-${c}`}
                        className="h-24 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] flex items-center justify-center font-mono text-xs text-[var(--text-muted)]"
                      >
                        TƯỜNG
                      </div>
                    );
                  }
                  if (r === GOAL_POS.r && c === GOAL_POS.c) {
                    return (
                      <div
                        key={`${r}-${c}`}
                        className="h-24 rounded-lg border-2 border-[#3fb950] bg-[rgba(63,185,80,0.25)] flex flex-col items-center justify-center font-mono"
                      >
                        <span className="text-lg font-bold text-[#3fb950]">+1.00</span>
                        <span className="text-[10px] text-[var(--text-secondary)]">ĐÍCH (Goal)</span>
                      </div>
                    );
                  }
                  if (r === PIT_POS.r && c === PIT_POS.c) {
                    return (
                      <div
                        key={`${r}-${c}`}
                        className="h-24 rounded-lg border-2 border-[#f85149] bg-[rgba(248,81,73,0.25)] flex flex-col items-center justify-center font-mono"
                      >
                        <span className="text-lg font-bold text-[#f85149]">−1.00</span>
                        <span className="text-[10px] text-[var(--text-secondary)]">HỐ (Pit)</span>
                      </div>
                    );
                  }

                  if (mode === 'vi') {
                    const val = V[r][c];
                    const arrow = viPolicy[r][c];
                    return (
                      <div
                        key={`${r}-${c}`}
                        style={{ backgroundColor: cellBg(val) }}
                        className="h-24 rounded-lg border border-[var(--border-subtle)] flex flex-col items-center justify-center font-mono transition-colors relative"
                      >
                        {r === START_POS.r && c === START_POS.c && (
                          <span className="absolute top-1 left-1.5 text-[9px] text-[var(--cyan)] font-bold">START</span>
                        )}
                        <span className="text-2xl font-bold text-[var(--text-primary)] leading-none">{arrow}</span>
                        <span className="text-xs font-semibold text-[var(--text-secondary)] mt-1.5">
                          {val >= 0 ? `+${val.toFixed(3)}` : val.toFixed(3)}
                        </span>
                      </div>
                    );
                  }

                  // Q-Learning cell
                  const qs = Q[r][c];
                  let bestA = 0;
                  for (let i = 1; i < 4; i++) if (qs[i] > qs[bestA]) bestA = i;
                  const maxQ = qs[bestA];
                  const hasAgent = agentPos.r === r && agentPos.c === c;

                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{ backgroundColor: cellBg(maxQ) }}
                      className={`h-24 rounded-lg border flex flex-col items-center justify-center font-mono relative transition-colors ${
                        hasAgent ? 'border-[var(--amber)] ring-2 ring-[var(--amber)]' : 'border-[var(--border-subtle)]'
                      }`}
                    >
                      {hasAgent && (
                        <span className="absolute top-1 right-1.5 w-3 h-3 rounded-full bg-[var(--amber)]" title="Agent" />
                      )}
                      <span className="text-xl font-bold text-[var(--text-primary)] leading-none">
                        {ACTIONS[bestA].arrow}
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--text-secondary)] mt-1">
                        Q*={maxQ.toFixed(2)}
                      </span>
                      <div className="text-[9px] text-[var(--text-muted)] mt-0.5">
                        ↑{qs[0].toFixed(1)} →{qs[1].toFixed(1)}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {mode === 'vi' ? (
              <>
                <MetricTile label="Vòng lặp Bellman k" value={String(viIter)} tone="cyan" />
                <MetricTile label="Sai số lớn nhất Δ" value={viDelta.toExponential(2)} tone="amber" />
                <MetricTile label="Giá trị tại START" value={V[START_POS.r][START_POS.c].toFixed(3)} tone="green" />
              </>
            ) : (
              <>
                <MetricTile label="Số Episode hoàn thành" value={String(episodes)} tone="green" />
                <MetricTile label="Tổng số bước học" value={String(qlSteps)} tone="cyan" />
                <MetricTile
                  label="max Q(START, a)"
                  value={Math.max(...Q[START_POS.r][START_POS.c]).toFixed(3)}
                  tone="accent"
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
