import { useMemo, useState } from 'react';
import { RotateCcw, Send } from 'lucide-react';
import { MetricTile, SliderControl } from './labUtils';

type Mode = 'subnet' | 'sliding';
type Proto = 'gbn' | 'sr';

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let val = 0;
  for (const p of parts) {
    if (!/^\d+$/.test(p)) return null;
    const n = Number(p);
    if (n < 0 || n > 255) return null;
    val = ((val << 8) | n) >>> 0;
  }
  return val;
}

function intToIp(n: number): string {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
}

function intToBin32(n: number): string {
  return n.toString(2).padStart(32, '0');
}

const ROUTING_TABLE = [
  { prefix: '192.168.0.0', cidr: 16, iface: 'Interface 0 (LAN tổng)' },
  { prefix: '192.168.10.0', cidr: 24, iface: 'Interface 1 (Phòng Lab)' },
  { prefix: '192.168.10.32', cidr: 27, iface: 'Interface 2 (Subnet 32–63)' },
  { prefix: '192.168.10.40', cidr: 29, iface: 'Interface 3 (Server cụm nhỏ)' },
  { prefix: '0.0.0.0', cidr: 0, iface: 'Default Gateway (Internet)' },
];

type PktStatus = 'idle' | 'sent' | 'acked' | 'lost';

export function NetworkSubnetRoutingLab() {
  const [mode, setMode] = useState<Mode>('subnet');

  // Subnet & LPM state
  const [ipStr, setIpStr] = useState('192.168.10.45');
  const [cidr, setCidr] = useState(26);

  // Sliding Window state
  const [proto, setProto] = useState<Proto>('gbn');
  const [winSize, setWinSize] = useState(4);
  const [base, setBase] = useState(0);
  const [nextSeq, setNextSeq] = useState(0);
  const [pkts, setPkts] = useState<PktStatus[]>(() => Array(12).fill('idle'));
  const [swLog, setSwLog] = useState('Bấm "Gửi gói tiếp theo" để đẩy gói vào cửa sổ, rồi click vào gói đang gửi để giả lập rớt gói!');

  const subnetInfo = useMemo(() => {
    const ipInt = ipToInt(ipStr);
    if (ipInt === null) return null;
    const mask = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
    const net = (ipInt & mask) >>> 0;
    const bcast = (net | (~mask >>> 0)) >>> 0;
    const totalAddr = Math.pow(2, 32 - cidr);
    const usable = cidr >= 31 ? totalAddr : Math.max(0, totalAddr - 2);
    const firstHost = cidr >= 31 ? net : (net + 1) >>> 0;
    const lastHost = cidr >= 31 ? bcast : (bcast - 1) >>> 0;

    // Longest Prefix Match
    const matches = ROUTING_TABLE.map((r) => {
      const rInt = ipToInt(r.prefix)!;
      const rMask = r.cidr === 0 ? 0 : (~0 << (32 - r.cidr)) >>> 0;
      const ok = ((ipInt & rMask) >>> 0) === ((rInt & rMask) >>> 0);
      return { ...r, ok };
    });
    const bestMatch = matches
      .filter((m) => m.ok)
      .sort((a, b) => b.cidr - a.cidr)[0];

    return {
      ipInt,
      mask,
      net,
      bcast,
      usable,
      firstHost,
      lastHost,
      bin32: intToBin32(ipInt),
      matches,
      bestMatch,
    };
  }, [ipStr, cidr]);

  const sendNextPkt = () => {
    if (nextSeq >= pkts.length || nextSeq >= base + winSize) return;
    setPkts((prev) => prev.map((st, i) => (i === nextSeq ? 'sent' : st)));
    setNextSeq((n) => n + 1);
    setSwLog(`Đã gửi gói #${nextSeq} (cửa sổ [${base} .. ${base + winSize - 1}]).`);
  };

  const ackPacket = (idx: number) => {
    if (pkts[idx] !== 'sent') return;
    const next = [...pkts];
    next[idx] = 'acked';
    let newBase = base;
    while (newBase < next.length && next[newBase] === 'acked') newBase++;
    setPkts(next);
    setBase(newBase);
    setSwLog(`Nhận ACK #${idx} → Trượt cửa sổ sang base = ${newBase}.`);
  };

  const dropPacket = (idx: number) => {
    if (pkts[idx] !== 'sent') return;
    if (proto === 'gbn') {
      const next = pkts.map((st, i) => (i >= idx && i < nextSeq ? 'lost' : st));
      setPkts(next);
      setSwLog(`GBN: Gói #${idx} bị rớt → Timeout sẽ phải GỬI LẠI toàn bộ từ #${idx} đến #${nextSeq - 1}!`);
    } else {
      const next = pkts.map((st, i) => (i === idx ? 'lost' : st));
      setPkts(next);
      setSwLog(`SR: Gói #${idx} bị rớt → Chỉ cần gửi lại DUY NHẤT gói #${idx}, các gói sau vẫn được buffer!`);
    }
  };

  const retransmitLost = () => {
    const firstLost = pkts.findIndex((s) => s === 'lost');
    if (firstLost === -1) return;
    if (proto === 'gbn') {
      const count = nextSeq - firstLost;
      setPkts((prev) => prev.map((st, i) => (i >= firstLost && i < nextSeq ? 'sent' : st)));
      setSwLog(`GBN Retransmit: Đã gửi lại ${count} gói (#${firstLost}..#${nextSeq - 1}).`);
    } else {
      setPkts((prev) => prev.map((st, i) => (i === firstLost ? 'sent' : st)));
      setSwLog(`SR Retransmit: Đã gửi lại đúng 1 gói #${firstLost}.`);
    }
  };

  const resetSW = () => {
    setBase(0);
    setNextSeq(0);
    setPkts(Array(12).fill('idle'));
    setSwLog('Đã reset cửa sổ trượt về 0.');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['subnet', '1. Chia Subnet / CIDR & Longest Prefix Match'],
            ['sliding', '2. Sliding Window (Go-Back-N vs Selective Repeat)'],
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

      {mode === 'subnet' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[var(--text-secondary)]">Địa chỉ IPv4 đích</span>
                <input
                  type="text"
                  value={ipStr}
                  onChange={(e) => setIpStr(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-sm text-[var(--text-primary)]"
                />
              </label>
              <SliderControl label="Độ dài Prefix CIDR (/n)" value={cidr} min={8} max={30} step={1} formatValue={(v) => `/${v}`} onChange={setCidr} />

              {subnetInfo && (
                <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                  <div className="text-[11px] font-mono text-[var(--text-muted)]">
                    Phân tách 32 bit (<span className="text-[var(--accent)]">Network {cidr}b</span> · <span className="text-[var(--amber)]">Host {32 - cidr}b</span>):
                  </div>
                  <div className="p-2 rounded bg-[var(--bg-base)] border border-[var(--border-subtle)] font-mono text-xs tracking-wider break-all">
                    <span className="text-[var(--accent)] font-bold">{subnetInfo.bin32.slice(0, cidr)}</span>
                    <span className="text-[var(--amber)]">{subnetInfo.bin32.slice(cidr)}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 space-y-3">
              <div className="text-xs font-mono font-semibold text-[var(--cyan)]">
                Mô phỏng Longest Prefix Matching (Bảng định tuyến Router)
              </div>
              {subnetInfo ? (
                <div className="space-y-1.5">
                  {subnetInfo.matches.map((m) => {
                    const isWinner = subnetInfo.bestMatch?.prefix === m.prefix && subnetInfo.bestMatch?.cidr === m.cidr;
                    return (
                      <div
                        key={`${m.prefix}/${m.cidr}`}
                        className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-md border font-mono text-xs ${
                          isWinner
                            ? 'border-[var(--green)] bg-[var(--accent-soft)] text-[var(--text-primary)] font-bold'
                            : m.ok
                              ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                              : 'border-[var(--border-subtle)] text-[var(--text-muted)] opacity-55'
                        }`}
                      >
                        <span>{m.prefix}/{m.cidr}</span>
                        <span>{m.iface}</span>
                        <span className="text-[10px]">
                          {isWinner ? '✓ CHỌN (Khớp dài nhất)' : m.ok ? 'Khớp (ngắn hơn)' : 'Không khớp'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs text-[var(--amber)] font-mono">Địa chỉ IPv4 không hợp lệ (ví dụ: 192.168.10.45).</div>
              )}
            </div>
          </div>

          {subnetInfo && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile label="Network ID" value={`${intToIp(subnetInfo.net)}/${cidr}`} />
              <MetricTile label="Subnet Mask" value={intToIp(subnetInfo.mask)} tone="cyan" />
              <MetricTile label="Broadcast" value={intToIp(subnetInfo.bcast)} tone="amber" />
              <MetricTile
                label="Host khả dụng"
                value={String(subnetInfo.usable)}
                tone="green"
                sub={`${intToIp(subnetInfo.firstHost)} – ${intToIp(subnetInfo.lastHost)}`}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ['gbn', 'Go-Back-N (GBN)'],
                  ['sr', 'Selective Repeat (SR)'],
                ] as [Proto, string][]
              ).map(([p, lbl]) => (
                <button
                  key={p}
                  onClick={() => {
                    setProto(p);
                    resetSW();
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer ${
                    proto === p
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
              <button
                onClick={sendNextPkt}
                disabled={nextSeq >= pkts.length || nextSeq >= base + winSize}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-mono font-semibold disabled:opacity-40 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Gửi gói #{nextSeq}
              </button>
              <button
                onClick={retransmitLost}
                disabled={!pkts.includes('lost')}
                className="px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--amber)] disabled:opacity-40 cursor-pointer"
              >
                Gửi lại gói mất
              </button>
            </div>
            <button
              onClick={resetSW}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-base)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          <div className="max-w-xs">
            <SliderControl label="Kích thước cửa sổ N" value={winSize} min={2} max={6} step={1} onChange={setWinSize} />
          </div>

          <div className="px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-mono text-[var(--cyan)]">
            {swLog}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
            {pkts.map((st, idx) => {
              const inWin = idx >= base && idx < base + winSize;
              return (
                <div
                  key={idx}
                  className={`rounded-md border p-2 text-center font-mono space-y-1.5 ${
                    inWin ? 'border-[var(--accent)] ring-1 ring-[var(--accent-border)]' : 'border-[var(--border-subtle)]'
                  } ${
                    st === 'acked'
                      ? 'bg-[rgba(63,185,80,0.16)]'
                      : st === 'lost'
                        ? 'bg-[rgba(248,81,73,0.18)]'
                        : st === 'sent'
                          ? 'bg-[var(--accent-soft)]'
                          : 'bg-[var(--bg-base)]'
                  }`}
                >
                  <div className="text-xs font-bold text-[var(--text-primary)]">#{idx}</div>
                  <div className="text-[10px] text-[var(--text-muted)]">
                    {st === 'acked' ? 'ACK ✓' : st === 'lost' ? 'Rớt ✕' : st === 'sent' ? 'Đang bay' : 'Chờ'}
                  </div>
                  {st === 'sent' && (
                    <div className="flex flex-col gap-1">
                      <button
                        onClick={() => ackPacket(idx)}
                        className="text-[10px] py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--green)] cursor-pointer"
                      >
                        ACK
                      </button>
                      <button
                        onClick={() => dropPacket(idx)}
                        className="text-[10px] py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--amber)] cursor-pointer"
                      >
                        Drop
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
