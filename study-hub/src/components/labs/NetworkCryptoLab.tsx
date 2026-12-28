import { useMemo, useState } from 'react';
import { MathTex, MetricTile } from './labUtils';

type Mode = 'rsa' | 'dh';

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function modInverse(e: number, phi: number): number | null {
  let t = 0;
  let newT = 1;
  let r = phi;
  let newR = e;
  while (newR !== 0) {
    const q = Math.floor(r / newR);
    [t, newT] = [newT, t - q * newT];
    [r, newR] = [newR, r - q * newR];
  }
  if (r > 1) return null;
  if (t < 0) t += phi;
  return t;
}

function modPow(base: number, exp: number, mod: number): number {
  let res = 1n;
  let b = BigInt(base) % BigInt(mod);
  let e = BigInt(exp);
  const m = BigInt(mod);
  while (e > 0n) {
    if (e % 2n === 1n) res = (res * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return Number(res);
}

const PRIME_PAIRS: [number, number][] = [
  [11, 13],
  [17, 19],
  [23, 29],
  [31, 37],
  [61, 53],
];

export function NetworkCryptoLab() {
  const [mode, setMode] = useState<Mode>('rsa');

  // RSA state
  const [pairIdx, setPairIdx] = useState(0);
  const [eVal, setEVal] = useState(7);
  const [message, setMessage] = useState(42);

  // Diffie-Hellman state
  const [dhP, setDhP] = useState(23);
  const [dhG, setDhG] = useState(5);
  const [aliceSecret, setAliceSecret] = useState(6);
  const [bobSecret, setBobSecret] = useState(15);

  const rsa = useMemo(() => {
    const [p, q] = PRIME_PAIRS[pairIdx];
    const n = p * q;
    const phi = (p - 1) * (q - 1);
    const validEs = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31].filter((x) => x < phi && gcd(x, phi) === 1);
    const e = validEs.includes(eVal) ? eVal : validEs[0];
    const d = modInverse(e, phi) ?? 1;
    const m = Math.max(1, Math.min(n - 1, message));
    const cipher = modPow(m, e, n);
    const decrypted = modPow(cipher, d, n);
    return { p, q, n, phi, e, d, m, cipher, decrypted, validEs };
  }, [pairIdx, eVal, message]);

  const dh = useMemo(() => {
    const A = modPow(dhG, aliceSecret, dhP);
    const B = modPow(dhG, bobSecret, dhP);
    const kAlice = modPow(B, aliceSecret, dhP);
    const kBob = modPow(A, bobSecret, dhP);
    return { A, B, kAlice, kBob };
  }, [dhP, dhG, aliceSecret, bobSecret]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['rsa', '1. Mã hóa công khai RSA (Sinh khóa & Mã hóa/Giải mã)'],
            ['dh', '2. Trao đổi khóa Diffie–Hellman'],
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

      {mode === 'rsa' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <div className="space-y-1">
                <div className="text-xs text-[var(--text-secondary)] font-medium">Chọn cặp số nguyên tố (p, q):</div>
                <div className="flex flex-wrap gap-1.5">
                  {PRIME_PAIRS.map(([p, q], idx) => (
                    <button
                      key={`${p}-${q}`}
                      onClick={() => setPairIdx(idx)}
                      className={`px-2.5 py-1 rounded text-xs font-mono border cursor-pointer ${
                        pairIdx === idx
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                          : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      ({p}, {q})
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-[var(--text-secondary)] font-medium">Chọn số mũ công khai e (gcd(e, φ(n)) = 1):</div>
                <div className="flex flex-wrap gap-1.5">
                  {rsa.validEs.slice(0, 7).map((cand) => (
                    <button
                      key={cand}
                      onClick={() => setEVal(cand)}
                      className={`px-2.5 py-1 rounded text-xs font-mono border cursor-pointer ${
                        rsa.e === cand
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
                          : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      e = {cand}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-xs text-[var(--text-secondary)] font-medium">
                  Thông điệp gốc m (1 ≤ m &lt; {rsa.n}):
                </span>
                <input
                  type="number"
                  min={1}
                  max={rsa.n - 1}
                  value={message}
                  onChange={(e) => setMessage(parseInt(e.target.value, 10) || 1)}
                  className="w-full px-3 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] font-mono text-sm text-[var(--text-primary)]"
                />
              </label>
            </div>

            <div className="lg:col-span-7 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 space-y-3 text-xs">
              <div className="font-mono text-[var(--cyan)] font-semibold">Quy trình 4 bước RSA</div>
              <div className="space-y-2">
                <div className="p-2.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                  <div className="text-[11px] text-[var(--text-muted)] mb-1">1. Tính mô-đun n và hàm Euler φ(n):</div>
                  <MathTex tex={`n = ${rsa.p} \\times ${rsa.q} = ${rsa.n}, \\qquad \\varphi(n) = (${rsa.p}-1)(${rsa.q}-1) = ${rsa.phi}`} />
                </div>
                <div className="p-2.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                  <div className="text-[11px] text-[var(--text-muted)] mb-1">2. Tính khóa bí mật d = e⁻¹ mod φ(n):</div>
                  <MathTex tex={`d = ${rsa.d} \\quad (\\text{vì } ${rsa.e} \\times ${rsa.d} = ${rsa.e * rsa.d} \\equiv 1 \\pmod{${rsa.phi}})`} />
                </div>
                <div className="p-2.5 rounded bg-[var(--bg-elevated)] border border-[var(--accent-border)]">
                  <div className="text-[11px] text-[var(--text-muted)] mb-1">3. Mã hóa bằng khóa công khai (e, n):</div>
                  <MathTex tex={`c = m^e \\bmod n = ${rsa.m}^{${rsa.e}} \\bmod ${rsa.n} = ${rsa.cipher}`} />
                </div>
                <div className="p-2.5 rounded bg-[var(--bg-elevated)] border border-[var(--green)]">
                  <div className="text-[11px] text-[var(--text-muted)] mb-1">4. Giải mã bằng khóa bí mật (d, n):</div>
                  <MathTex tex={`m' = c^d \\bmod n = ${rsa.cipher}^{${rsa.d}} \\bmod ${rsa.n} = ${rsa.decrypted}`} />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <MetricTile label="Khóa công khai KU" value={`(${rsa.e}, ${rsa.n})`} />
            <MetricTile label="Khóa bí mật KR" value={`(${rsa.d}, ${rsa.n})`} tone="amber" />
            <MetricTile label="Bản mã c" value={String(rsa.cipher)} tone="cyan" />
            <MetricTile label="Giải mã m'" value={`${rsa.decrypted} ${rsa.decrypted === rsa.m ? '✓' : '✕'}`} tone="green" />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 font-mono text-xs">
            <label className="space-y-1">
              <span className="text-[var(--text-muted)]">Số nguyên tố p</span>
              <select
                value={dhP}
                onChange={(e) => setDhP(Number(e.target.value))}
                className="w-full px-2 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)]"
              >
                <option value={23}>p = 23</option>
                <option value={47}>p = 47</option>
                <option value={97}>p = 97</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[var(--text-muted)]">Căn nguyên thủy g</span>
              <input
                type="number"
                min={2}
                max={dhP - 2}
                value={dhG}
                onChange={(e) => setDhG(Math.max(2, Number(e.target.value) || 2))}
                className="w-full px-2 py-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[var(--cyan)]">Bí mật Alice (a)</span>
              <input
                type="number"
                min={1}
                max={dhP - 2}
                value={aliceSecret}
                onChange={(e) => setAliceSecret(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-2 py-1.5 rounded border border-[var(--accent-border)] bg-[var(--bg-base)] text-[var(--text-primary)]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[var(--amber)]">Bí mật Bob (b)</span>
              <input
                type="number"
                min={1}
                max={dhP - 2}
                value={bobSecret}
                onChange={(e) => setBobSecret(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-2 py-1.5 rounded border border-[var(--accent-border)] bg-[var(--bg-base)] text-[var(--text-primary)]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 space-y-2 text-xs">
              <div className="font-mono font-bold text-[var(--cyan)]">Phía Alice</div>
              <MathTex display tex={`A = g^a \\bmod p = ${dhG}^{${aliceSecret}} \\bmod ${dhP} = ${dh.A}`} />
              <MathTex display tex={`K_A = B^a \\bmod p = ${dh.B}^{${aliceSecret}} \\bmod ${dhP} = ${dh.kAlice}`} />
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] p-4 space-y-2 text-xs">
              <div className="font-mono font-bold text-[var(--amber)]">Phía Bob</div>
              <MathTex display tex={`B = g^b \\bmod p = ${dhG}^{${bobSecret}} \\bmod ${dhP} = ${dh.B}`} />
              <MathTex display tex={`K_B = A^b \\bmod p = ${dh.A}^{${bobSecret}} \\bmod ${dhP} = ${dh.kBob}`} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <MetricTile label="Alice gửi công khai A" value={String(dh.A)} tone="cyan" />
            <MetricTile label="Bob gửi công khai B" value={String(dh.B)} tone="amber" />
            <MetricTile label="Khóa bí mật chung K" value={`${dh.kAlice} = ${dh.kBob} ✓`} tone="green" />
          </div>
        </div>
      )}
    </div>
  );
}
