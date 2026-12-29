import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MetricTile, SliderControl } from './labUtils';

type Mode = 'naive-bayes' | 'bayes-net';

// Classic 14-row Play Tennis dataset (Mitchell / AIMA)
interface TennisRow {
  outlook: 'Sunny' | 'Overcast' | 'Rain';
  temp: 'Hot' | 'Mild' | 'Cool';
  humidity: 'High' | 'Normal';
  wind: 'Weak' | 'Strong';
  play: 'Yes' | 'No';
}

const TENNIS_DATA: TennisRow[] = [
  { outlook: 'Sunny', temp: 'Hot', humidity: 'High', wind: 'Weak', play: 'No' },
  { outlook: 'Sunny', temp: 'Hot', humidity: 'High', wind: 'Strong', play: 'No' },
  { outlook: 'Overcast', temp: 'Hot', humidity: 'High', wind: 'Weak', play: 'Yes' },
  { outlook: 'Rain', temp: 'Mild', humidity: 'High', wind: 'Weak', play: 'Yes' },
  { outlook: 'Rain', temp: 'Cool', humidity: 'Normal', wind: 'Weak', play: 'Yes' },
  { outlook: 'Rain', temp: 'Cool', humidity: 'Normal', wind: 'Strong', play: 'No' },
  { outlook: 'Overcast', temp: 'Cool', humidity: 'Normal', wind: 'Strong', play: 'Yes' },
  { outlook: 'Sunny', temp: 'Mild', humidity: 'High', wind: 'Weak', play: 'No' },
  { outlook: 'Sunny', temp: 'Cool', humidity: 'Normal', wind: 'Weak', play: 'Yes' },
  { outlook: 'Rain', temp: 'Mild', humidity: 'Normal', wind: 'Weak', play: 'Yes' },
  { outlook: 'Sunny', temp: 'Mild', humidity: 'Normal', wind: 'Strong', play: 'Yes' },
  { outlook: 'Overcast', temp: 'Mild', humidity: 'High', wind: 'Strong', play: 'Yes' },
  { outlook: 'Overcast', temp: 'Hot', humidity: 'Normal', wind: 'Weak', play: 'Yes' },
  { outlook: 'Rain', temp: 'Mild', humidity: 'High', wind: 'Strong', play: 'No' },
];

// Classic AIMA Burglary-Earthquake-Alarm-John-Mary Bayesian Network
type BNNode = 'B' | 'E' | 'A' | 'J' | 'M';
type EvVal = null | true | false;

const P_B = 0.001;
const P_E = 0.002;
const P_A = (b: boolean, e: boolean) => (b && e ? 0.95 : b && !e ? 0.94 : !b && e ? 0.29 : 0.001);
const P_J = (a: boolean) => (a ? 0.9 : 0.05);
const P_M = (a: boolean) => (a ? 0.7 : 0.01);

function computeExactBN(ev: Record<BNNode, EvVal>): Record<BNNode, number> {
  const num: Record<BNNode, number> = { B: 0, E: 0, A: 0, J: 0, M: 0 };
  let total = 0;

  for (const b of [false, true]) {
    if (ev.B !== null && ev.B !== b) continue;
    const pb = b ? P_B : 1 - P_B;
    for (const e of [false, true]) {
      if (ev.E !== null && ev.E !== e) continue;
      const pe = e ? P_E : 1 - P_E;
      for (const a of [false, true]) {
        if (ev.A !== null && ev.A !== a) continue;
        const pa = a ? P_A(b, e) : 1 - P_A(b, e);
        for (const j of [false, true]) {
          if (ev.J !== null && ev.J !== j) continue;
          const pj = j ? P_J(a) : 1 - P_J(a);
          for (const m of [false, true]) {
            if (ev.M !== null && ev.M !== m) continue;
            const pm = m ? P_M(a) : 1 - P_M(a);
            const p = pb * pe * pa * pj * pm;
            total += p;
            if (b) num.B += p;
            if (e) num.E += p;
            if (a) num.A += p;
            if (j) num.J += p;
            if (m) num.M += p;
          }
        }
      }
    }
  }

  return {
    B: total > 0 ? num.B / total : 0,
    E: total > 0 ? num.E / total : 0,
    A: total > 0 ? num.A / total : 0,
    J: total > 0 ? num.J / total : 0,
    M: total > 0 ? num.M / total : 0,
  };
}

export function AIBayesLab() {
  const [mode, setMode] = useState<Mode>('naive-bayes');

  // Naive Bayes state
  const [outlook, setOutlook] = useState<TennisRow['outlook']>('Overcast');
  const [temp, setTemp] = useState<TennisRow['temp']>('Cool');
  const [humidity, setHumidity] = useState<TennisRow['humidity']>('High');
  const [wind, setWind] = useState<TennisRow['wind']>('Strong');
  const [laplace, setLaplace] = useState<number>(1);

  // Bayes Net state
  const [ev, setEv] = useState<Record<BNNode, EvVal>>({ B: null, E: null, A: null, J: true, M: true });

  const nb = useMemo(() => {
    const yesRows = TENNIS_DATA.filter((r) => r.play === 'Yes');
    const noRows = TENNIS_DATA.filter((r) => r.play === 'No');
    const priorYes = yesRows.length / TENNIS_DATA.length;
    const priorNo = noRows.length / TENNIS_DATA.length;

    const features: {
      name: string;
      val: string;
      k: number;
      cYes: number;
      cNo: number;
      pYes: number;
      pNo: number;
    }[] = [
      {
        name: 'Outlook',
        val: outlook,
        k: 3,
        cYes: yesRows.filter((r) => r.outlook === outlook).length,
        cNo: noRows.filter((r) => r.outlook === outlook).length,
        pYes: 0,
        pNo: 0,
      },
      {
        name: 'Temp',
        val: temp,
        k: 3,
        cYes: yesRows.filter((r) => r.temp === temp).length,
        cNo: noRows.filter((r) => r.temp === temp).length,
        pYes: 0,
        pNo: 0,
      },
      {
        name: 'Humidity',
        val: humidity,
        k: 2,
        cYes: yesRows.filter((r) => r.humidity === humidity).length,
        cNo: noRows.filter((r) => r.humidity === humidity).length,
        pYes: 0,
        pNo: 0,
      },
      {
        name: 'Wind',
        val: wind,
        k: 2,
        cYes: yesRows.filter((r) => r.wind === wind).length,
        cNo: noRows.filter((r) => r.wind === wind).length,
        pYes: 0,
        pNo: 0,
      },
    ];

    let scoreYes = priorYes;
    let scoreNo = priorNo;
    for (const f of features) {
      f.pYes = (f.cYes + laplace) / (yesRows.length + laplace * f.k);
      f.pNo = (f.cNo + laplace) / (noRows.length + laplace * f.k);
      scoreYes *= f.pYes;
      scoreNo *= f.pNo;
    }
    const sum = scoreYes + scoreNo;
    const postYes = sum > 0 ? scoreYes / sum : 0.5;
    const postNo = sum > 0 ? scoreNo / sum : 0.5;
    return { priorYes, priorNo, features, scoreYes, scoreNo, postYes, postNo };
  }, [outlook, temp, humidity, wind, laplace]);

  const bnProbs = useMemo(() => computeExactBN(ev), [ev]);

  const cycleNode = (n: BNNode) => {
    setEv((prev) => ({
      ...prev,
      [n]: prev[n] === null ? true : prev[n] === true ? false : null,
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['naive-bayes', '1. Phân lớp Naive Bayes & Làm trơn Laplace'],
            ['bayes-net', '2. Mạng Bayes (AIMA Alarm — Explaining Away)'],
          ] as [Mode, string][]
        ).map(([m, lbl]) => (
          <button
            key={m}
            onClick={() => setMode(m)}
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

      {mode === 'naive-bayes' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <div className="text-xs font-mono text-[var(--cyan)] font-semibold">
                Chọn mẫu đầu vào x (Bộ dữ liệu Play Tennis — 14 ngày):
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                <label className="space-y-1">
                  <span className="text-[var(--text-muted)]">Thời tiết (Outlook)</span>
                  <select
                    value={outlook}
                    onChange={(e) => setOutlook(e.target.value as TennisRow['outlook'])}
                    className="w-full px-2 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)]"
                  >
                    <option value="Sunny">Sunny (Nắng)</option>
                    <option value="Overcast">Overcast (Âm u — 0 No!)</option>
                    <option value="Rain">Rain (Mưa)</option>
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-[var(--text-muted)]">Nhiệt độ (Temp)</span>
                  <select
                    value={temp}
                    onChange={(e) => setTemp(e.target.value as TennisRow['temp'])}
                    className="w-full px-2 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)]"
                  >
                    <option value="Hot">Hot</option>
                    <option value="Mild">Mild</option>
                    <option value="Cool">Cool</option>
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-[var(--text-muted)]">Độ ẩm (Humidity)</span>
                  <select
                    value={humidity}
                    onChange={(e) => setHumidity(e.target.value as TennisRow['humidity'])}
                    className="w-full px-2 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)]"
                  >
                    <option value="High">High</option>
                    <option value="Normal">Normal</option>
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-[var(--text-muted)]">Gió (Wind)</span>
                  <select
                    value={wind}
                    onChange={(e) => setWind(e.target.value as TennisRow['wind'])}
                    className="w-full px-2 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)]"
                  >
                    <option value="Weak">Weak</option>
                    <option value="Strong">Strong</option>
                  </select>
                </label>
              </div>
              <SliderControl
                label="Làm trơn Laplace α (0 = tắt)"
                value={laplace}
                min={0}
                max={2}
                step={0.5}
                onChange={setLaplace}
              />
              {laplace === 0 && outlook === 'Overcast' && (
                <div className="p-2 rounded border border-[var(--amber)] bg-[rgba(210,153,34,0.12)] text-[11px] font-mono text-[var(--amber)]">
                  Zero-Probability! P(Overcast | No) = 0/5 = 0 làm cả tích lớp No triệt tiêu về 0. Tăng α &gt; 0 để khắc phục!
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4">
              <div className="text-xs font-mono text-[var(--text-muted)]">
                Phân rã xác suất Likelihood P(xᵢ | C) = (count + α) / (N_C + α·K):
              </div>
              <table className="w-full border-collapse font-mono text-xs text-center">
                <thead>
                  <tr className="bg-[var(--bg-elevated)]">
                    <th className="p-2 border border-[var(--border-subtle)] text-left">Thành phần</th>
                    <th className="p-2 border border-[var(--border-subtle)] text-[var(--green)]">Lớp YES (9/14)</th>
                    <th className="p-2 border border-[var(--border-subtle)] text-[#f85149]">Lớp NO (5/14)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 border border-[var(--border-subtle)] text-left">Prior P(C)</td>
                    <td className="p-2 border border-[var(--border-subtle)]">{nb.priorYes.toFixed(4)}</td>
                    <td className="p-2 border border-[var(--border-subtle)]">{nb.priorNo.toFixed(4)}</td>
                  </tr>
                  {nb.features.map((f) => (
                    <tr key={f.name}>
                      <td className="p-2 border border-[var(--border-subtle)] text-left">
                        P({f.name}={f.val} | C)
                      </td>
                      <td className="p-2 border border-[var(--border-subtle)]">
                        {f.pYes.toFixed(4)} <span className="text-[var(--text-muted)]">({f.cYes}/9)</span>
                      </td>
                      <td
                        className={`p-2 border border-[var(--border-subtle)] ${
                          f.pNo === 0 ? 'text-[#f85149] font-bold' : ''
                        }`}
                      >
                        {f.pNo.toFixed(4)} <span className="text-[var(--text-muted)]">({f.cNo}/5)</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Posterior Bars */}
              <div className="space-y-2 pt-2 font-mono text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[var(--green)] font-bold">P(Play = YES | x)</span>
                    <span className="font-bold">{(nb.postYes * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-3 rounded bg-[var(--bg-elevated)] overflow-hidden">
                    <div className="h-full bg-[#3fb950]" style={{ width: `${nb.postYes * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#f85149] font-bold">P(Play = NO | x)</span>
                    <span className="font-bold">{(nb.postNo * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-3 rounded bg-[var(--bg-elevated)] overflow-hidden">
                    <div className="h-full bg-[#f85149]" style={{ width: `${nb.postNo * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <MetricTile
              label="Dự đoán MAP (argmax)"
              value={nb.postYes >= nb.postNo ? 'CHƠI TENNIS (YES)' : 'KHÔNG CHƠI (NO)'}
              tone={nb.postYes >= nb.postNo ? 'green' : 'amber'}
            />
            <MetricTile label="Tích chưa chuẩn hóa (YES)" value={nb.scoreYes.toExponential(2)} tone="cyan" />
            <MetricTile label="Tích chưa chuẩn hóa (NO)" value={nb.scoreNo.toExponential(2)} />
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-[var(--text-muted)]">Kịch bản mẫu:</span>
            <button
              onClick={() => setEv({ B: null, E: null, A: null, J: true, M: true })}
              className="px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] cursor-pointer"
            >
              Chẩn đoán: J=T, M=T
            </button>
            <button
              onClick={() => setEv({ B: null, E: true, A: null, J: true, M: true })}
              className="px-2.5 py-1 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold cursor-pointer"
            >
              Explaining Away: thêm E=T!
            </button>
            <button
              onClick={() => setEv({ B: true, E: null, A: null, J: null, M: null })}
              className="px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] cursor-pointer"
            >
              Nhân quả: B=T
            </button>
            <button
              onClick={() => setEv({ B: null, E: null, A: null, J: null, M: null })}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] cursor-pointer ml-auto"
            >
              <RotateCcw className="w-3 h-3" /> Xóa bằng chứng
            </button>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3 overflow-x-auto">
            <svg viewBox="0 0 640 310" className="w-full min-w-[500px] h-[295px] select-none">
              <defs>
                <marker id="bn-arr" viewBox="0 0 10 10" refX="32" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
                </marker>
              </defs>
              {[
                { x1: 185, y1: 60, x2: 320, y2: 155 },
                { x1: 455, y1: 60, x2: 320, y2: 155 },
                { x1: 320, y1: 155, x2: 185, y2: 250 },
                { x1: 320, y1: 155, x2: 455, y2: 250 },
              ].map((l, i) => (
                <line key={i} {...l} stroke="var(--border-strong)" strokeWidth={2.2} markerEnd="url(#bn-arr)" />
              ))}

              {(
                [
                  { id: 'B', title: 'Trộm (B)', x: 185, y: 60 },
                  { id: 'E', title: 'Động đất (E)', x: 455, y: 60 },
                  { id: 'A', title: 'Chuông báo (A)', x: 320, y: 155 },
                  { id: 'J', title: 'John gọi (J)', x: 185, y: 250 },
                  { id: 'M', title: 'Mary gọi (M)', x: 455, y: 250 },
                ] as { id: BNNode; title: string; x: number; y: number }[]
              ).map((nd) => {
                const state = ev[nd.id];
                const p = bnProbs[nd.id];
                const stroke = state === true ? '#3fb950' : state === false ? '#f85149' : 'var(--accent)';
                const fill =
                  state === true
                    ? 'rgba(63,185,80,0.22)'
                    : state === false
                      ? 'rgba(248,81,73,0.18)'
                      : 'var(--bg-elevated)';
                return (
                  <g key={nd.id} onClick={() => cycleNode(nd.id)} className="cursor-pointer">
                    <rect x={nd.x - 78} y={nd.y - 28} width={156} height={56} rx={10} fill={fill} stroke={stroke} strokeWidth={2.2} />
                    <text x={nd.x} y={nd.y - 6} textAnchor="middle" fontSize={12} fontWeight={700} fontFamily="ui-monospace" fill="var(--text-primary)">
                      {nd.title}
                    </text>
                    <text x={nd.x} y={nd.y + 14} textAnchor="middle" fontSize={11} fontWeight={700} fontFamily="ui-monospace" fill={stroke}>
                      {state === true ? 'EVIDENCE: TRUE' : state === false ? 'EVIDENCE: FALSE' : `P(T) = ${(p * 100).toFixed(2)}%`}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <MetricTile label="P(Trộm = True | E)" value={`${(bnProbs.B * 100).toFixed(2)}%`} tone="amber" />
            <MetricTile label="P(Chuông = True | E)" value={`${(bnProbs.A * 100).toFixed(2)}%`} tone="cyan" />
            <MetricTile label="Cách tương tác" value="Click nút: ? → True → False" tone="green" />
          </div>
        </div>
      )}
    </div>
  );
}
