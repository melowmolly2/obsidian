import { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { MathTex, MetricTile, SliderControl } from './labUtils';

type TabMode = 'lens-mirror' | 'snell';
type ElementType = 'converging-lens' | 'diverging-lens' | 'concave-mirror' | 'convex-mirror';

export function GeometricOpticsLab() {
  const [tab, setTab] = useState<TabMode>('lens-mirror');

  // === TAB 1: THIN LENS & SPHERICAL MIRROR ===
  const [elem, setElem] = useState<ElementType>('converging-lens');
  const [dObj, setDObj] = useState(30); // cm (>0)
  const [fAbs, setFAbs] = useState(14); // cm (>0)
  const [hObj, setHObj] = useState(10); // cm

  const isMirror = elem === 'concave-mirror' || elem === 'convex-mirror';
  const fSigned = elem === 'converging-lens' || elem === 'concave-mirror' ? fAbs : -fAbs;

  const optics = useMemo(() => {
    const denom = dObj - fSigned;
    const atFocus = Math.abs(denom) < 0.25;
    const dImg = atFocus ? Infinity : (dObj * fSigned) / denom;
    const k = atFocus ? Infinity : -dImg / dObj;
    const hImg = atFocus ? Infinity : k * hObj;
    let nature = 'Ảnh ở vô cực (tia ló song song)';
    if (!atFocus) {
      const realStr = dImg > 0 ? 'Ảnh thật' : 'Ảnh ảo';
      const orientStr = k < 0 ? 'ngược chiều' : 'cùng chiều';
      const sizeStr = Math.abs(k) > 1.02 ? 'lớn hơn vật' : Math.abs(k) < 0.98 ? 'nhỏ hơn vật' : 'bằng vật';
      nature = `${realStr}, ${orientStr}, ${sizeStr}`;
    }
    return { atFocus, dImg, k, hImg, nature };
  }, [dObj, fSigned, hObj]);

  // === TAB 2: SNELL'S LAW & TOTAL INTERNAL REFLECTION ===
  const [n1, setN1] = useState(1.33);
  const [n2, setN2] = useState(1.0);
  const [theta1Deg, setTheta1Deg] = useState(35);

  const snell = useMemo(() => {
    const rad1 = (theta1Deg * Math.PI) / 180;
    const sin2 = (n1 / n2) * Math.sin(rad1);
    const critRad = n1 > n2 ? Math.asin(n2 / n1) : null;
    const critDeg = critRad !== null ? (critRad * 180) / Math.PI : null;
    const isTIR = sin2 >= 1;
    const theta2Deg = isTIR ? null : (Math.asin(sin2) * 180) / Math.PI;
    return { isTIR, theta2Deg, critDeg };
  }, [n1, n2, theta1Deg]);

  // SVG coordinate helper for Tab 1 (origin at x=300, y=155; 1 cm = 4.2 px)
  const cx = 300;
  const cy = 155;
  const px = 4.2;
  const objX = cx - dObj * px;
  const objTopY = cy - hObj * px;
  const imgX = Number.isFinite(optics.dImg)
    ? isMirror
      ? cx - optics.dImg * px
      : cx + optics.dImg * px
    : cx;
  const imgTopY = Number.isFinite(optics.hImg) ? cy - optics.hImg * px : cy;
  const fRightX = cx + Math.abs(fSigned) * px;
  const fLeftX = cx - Math.abs(fSigned) * px;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setTab('lens-mirror')}
          className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
            tab === 'lens-mirror'
              ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
              : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
          }`}
        >
          1. Thấu kính & Gương cầu (3 tia đặc biệt)
        </button>
        <button
          onClick={() => setTab('snell')}
          className={`px-3 py-1.5 rounded-md text-xs font-mono border cursor-pointer transition-colors ${
            tab === 'snell'
              ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)] font-semibold'
              : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
          }`}
        >
          2. Khúc xạ Snell & Phản xạ toàn phần
        </button>
      </div>

      {tab === 'lens-mirror' ? (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['converging-lens', 'TK Hội tụ (f > 0)'],
                  ['diverging-lens', 'TK Phân kỳ (f < 0)'],
                  ['concave-mirror', 'Gương cầu lõm (f > 0)'],
                  ['convex-mirror', 'Gương cầu lồi (f < 0)'],
                ] as [ElementType, string][]
              ).map(([id, lbl]) => (
                <button
                  key={id}
                  onClick={() => setElem(id)}
                  className={`px-2.5 py-1 rounded text-xs font-mono border cursor-pointer ${
                    elem === id
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-semibold'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-code)] p-2 overflow-hidden">
              <svg viewBox="0 0 600 310" className="w-full h-auto max-h-[310px]">
                {/* Optical axis */}
                <line x1="15" y1={cy} x2="585" y2={cy} stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="5 4" />

                {/* Focal points */}
                {[
                  { x: fLeftX, lbl: isMirror ? (fSigned > 0 ? 'F' : '') : 'F' },
                  { x: fRightX, lbl: isMirror ? (fSigned < 0 ? 'F' : '') : "F'" },
                  { x: cx - 2 * Math.abs(fSigned) * px, lbl: isMirror && fSigned > 0 ? 'C (2F)' : '2F' },
                  { x: cx + 2 * Math.abs(fSigned) * px, lbl: isMirror && fSigned < 0 ? 'C (2F)' : "2F'" },
                ].map(
                  (pt, idx) =>
                    pt.lbl && (
                      <g key={idx}>
                        <circle cx={pt.x} cy={cy} r="3.2" fill="#f59e0b" />
                        <text x={pt.x} y={cy + 16} textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="monospace">
                          {pt.lbl}
                        </text>
                      </g>
                    )
                )}

                {/* Optical element */}
                {!isMirror ? (
                  <g>
                    <line x1={cx} y1="24" x2={cx} y2="286" stroke="#38bdf8" strokeWidth="3" />
                    {elem === 'converging-lens' ? (
                      <>
                        <path d={`M ${cx - 8} 36 L ${cx} 22 L ${cx + 8} 36`} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                        <path d={`M ${cx - 8} 274 L ${cx} 288 L ${cx + 8} 274`} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                      </>
                    ) : (
                      <>
                        <path d={`M ${cx - 8} 24 L ${cx} 38 L ${cx + 8} 24`} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                        <path d={`M ${cx - 8} 286 L ${cx} 272 L ${cx + 8} 286`} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                      </>
                    )}
                  </g>
                ) : (
                  <path
                    d={
                      elem === 'concave-mirror'
                        ? `M ${cx - 12} 28 Q ${cx + 16} ${cy} ${cx - 12} 282`
                        : `M ${cx + 12} 28 Q ${cx - 16} ${cy} ${cx + 12} 282`
                    }
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="4"
                  />
                )}

                {/* Principal Rays */}
                {!optics.atFocus && (
                  <g>
                    {/* Ray 1: Parallel to axis -> through focal point */}
                    <line x1={objX} y1={objTopY} x2={cx} y2={objTopY} stroke="#f59e0b" strokeWidth="1.8" />
                    {!isMirror ? (
                      <>
                        {optics.dImg > 0 ? (
                          <line x1={cx} y1={objTopY} x2={imgX} y2={imgTopY} stroke="#f59e0b" strokeWidth="1.8" />
                        ) : (
                          <>
                            <line
                              x1={cx}
                              y1={objTopY}
                              x2={585}
                              y2={objTopY + ((objTopY - imgTopY) / (cx - imgX)) * (585 - cx)}
                              stroke="#f59e0b"
                              strokeWidth="1.8"
                            />
                            <line x1={cx} y1={objTopY} x2={imgX} y2={imgTopY} stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="4 4" />
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        {optics.dImg > 0 ? (
                          <line x1={cx} y1={objTopY} x2={imgX} y2={imgTopY} stroke="#f59e0b" strokeWidth="1.8" />
                        ) : (
                          <>
                            <line
                              x1={cx}
                              y1={objTopY}
                              x2={20}
                              y2={objTopY + ((objTopY - imgTopY) / (cx - imgX)) * (20 - cx)}
                              stroke="#f59e0b"
                              strokeWidth="1.8"
                            />
                            <line x1={cx} y1={objTopY} x2={imgX} y2={imgTopY} stroke="#f59e0b" strokeWidth="1.4" strokeDasharray="4 4" />
                          </>
                        )}
                      </>
                    )}

                    {/* Ray 2: Through optical center / vertex */}
                    <line x1={objX} y1={objTopY} x2={cx} y2={cy} stroke="#34d399" strokeWidth="1.8" />
                    {!isMirror ? (
                      optics.dImg > 0 ? (
                        <line x1={cx} y1={cy} x2={imgX} y2={imgTopY} stroke="#34d399" strokeWidth="1.8" />
                      ) : (
                        <>
                          <line
                            x1={cx}
                            y1={cy}
                            x2={585}
                            y2={cy + ((cy - objTopY) / (cx - objX)) * (585 - cx)}
                            stroke="#34d399"
                            strokeWidth="1.8"
                          />
                          <line x1={cx} y1={cy} x2={imgX} y2={imgTopY} stroke="#34d399" strokeWidth="1.4" strokeDasharray="4 4" />
                        </>
                      )
                    ) : optics.dImg > 0 ? (
                      <line x1={cx} y1={cy} x2={imgX} y2={imgTopY} stroke="#34d399" strokeWidth="1.8" />
                    ) : (
                      <>
                        <line
                          x1={cx}
                          y1={cy}
                          x2={20}
                          y2={cy + ((cy - imgTopY) / (cx - imgX)) * (20 - cx)}
                          stroke="#34d399"
                          strokeWidth="1.8"
                        />
                        <line x1={cx} y1={cy} x2={imgX} y2={imgTopY} stroke="#34d399" strokeWidth="1.4" strokeDasharray="4 4" />
                      </>
                    )}
                  </g>
                )}

                {/* Object Arrow AB */}
                <line x1={objX} y1={cy} x2={objX} y2={objTopY} stroke="#22d3ee" strokeWidth="3.5" />
                <polygon points={`${objX},${objTopY - 4} ${objX - 5},${objTopY + 7} ${objX + 5},${objTopY + 7}`} fill="#22d3ee" />
                <text x={objX} y={objTopY - 10} textAnchor="middle" fill="#22d3ee" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  Vật AB
                </text>

                {/* Image Arrow A'B' */}
                {!optics.atFocus && imgX > 10 && imgX < 590 && (
                  <g>
                    <line
                      x1={imgX}
                      y1={cy}
                      x2={imgX}
                      y2={imgTopY}
                      stroke="#f43f5e"
                      strokeWidth="3.5"
                      strokeDasharray={optics.dImg < 0 ? '5 3' : undefined}
                    />
                    <circle cx={imgX} cy={imgTopY} r="4" fill="#f43f5e" />
                    <text
                      x={imgX}
                      y={imgTopY + (imgTopY < cy ? -10 : 16)}
                      textAnchor="middle"
                      fill="#f43f5e"
                      fontSize="11"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      Ảnh A'B'
                    </text>
                  </g>
                )}
              </svg>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <MetricTile
                label="Vị trí ảnh d'"
                value={optics.atFocus ? '∞' : `${optics.dImg.toFixed(1)} cm`}
                sub={optics.atFocus ? 'Vật tại tiêu điểm' : optics.dImg > 0 ? 'Ảnh thật (d\' > 0)' : 'Ảnh ảo (d\' < 0)'}
                tone="accent"
              />
              <MetricTile
                label="Độ phóng đại k"
                value={optics.atFocus ? '∞' : `${optics.k.toFixed(2)}×`}
                sub={optics.atFocus ? '—' : optics.k < 0 ? 'Ngược chiều' : 'Cùng chiều'}
                tone="cyan"
              />
              <MetricTile
                label="Chiều cao ảnh h'"
                value={optics.atFocus ? '∞' : `${Math.abs(optics.hImg).toFixed(1)} cm`}
                sub={`Vật h = ${hObj} cm`}
                tone="amber"
              />
              <MetricTile label="Tính chất" value={optics.nature.split(',')[0]} sub={optics.nature.split(',').slice(1).join(',')} tone="green" />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="\frac{1}{d} + \frac{1}{d'} = \frac{1}{f}, \quad k = -\frac{d'}{d}" />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => {
                  setElem('converging-lens');
                  setFAbs(14);
                  setDObj(34);
                }}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Sparkles className="w-3 h-3" /> d &gt; 2f (Ảnh nhỏ)
              </button>
              <button
                onClick={() => {
                  setElem('converging-lens');
                  setFAbs(18);
                  setDObj(11);
                }}
                className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Sparkles className="w-3 h-3" /> d &lt; f (Kính lúp)
              </button>
            </div>

            <SliderControl label="Khoảng cách vật d" value={dObj} min={5} max={56} step={1} unit="cm" onChange={setDObj} />
            <SliderControl label="Độ lớn tiêu cự |f|" value={fAbs} min={6} max={28} step={1} unit="cm" onChange={setFAbs} />
            <SliderControl label="Chiều cao vật h" value={hObj} min={4} max={20} step={1} unit="cm" onChange={setHObj} />
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-code)] p-2 overflow-hidden">
              <svg viewBox="0 0 600 300" className="w-full h-auto max-h-[300px]">
                {/* Medium 1 (top) & Medium 2 (bottom) */}
                <rect x="0" y="0" width="600" height="150" fill="rgba(56, 189, 248, 0.08)" />
                <rect x="0" y="150" width="600" height="150" fill="rgba(16, 185, 129, 0.1)" />
                <line x1="0" y1="150" x2="600" y2="150" stroke="var(--text-secondary)" strokeWidth="2" />
                {/* Normal line */}
                <line x1="300" y1="15" x2="300" y2="285" stroke="var(--text-muted)" strokeWidth="1.3" strokeDasharray="5 4" />

                <text x="16" y="26" fill="var(--text-secondary)" fontSize="12" fontFamily="monospace">
                  Môi trường 1: n₁ = {n1.toFixed(2)}
                </text>
                <text x="16" y="284" fill="var(--text-secondary)" fontSize="12" fontFamily="monospace">
                  Môi trường 2: n₂ = {n2.toFixed(2)}
                </text>

                {(() => {
                  const rad1 = (theta1Deg * Math.PI) / 180;
                  const len = 135;
                  const xInc = 300 - len * Math.sin(rad1);
                  const yInc = 150 - len * Math.cos(rad1);
                  const xRefl = 300 + len * Math.sin(rad1);
                  const yRefl = 150 - len * Math.cos(rad1);
                  const rad2 = snell.theta2Deg !== null ? (snell.theta2Deg * Math.PI) / 180 : 0;
                  const xRefr = 300 + len * Math.sin(rad2);
                  const yRefr = 150 + len * Math.cos(rad2);

                  return (
                    <>
                      {/* Incident ray */}
                      <line x1={xInc} y1={yInc} x2="300" y2="150" stroke="#f59e0b" strokeWidth="3" />
                      <text x={xInc - 6} y={yInc + 12} textAnchor="end" fill="#f59e0b" fontSize="11" fontFamily="monospace">
                        Tia tới (θ₁={theta1Deg}°)
                      </text>

                      {/* Reflected ray */}
                      <line
                        x1="300"
                        y1="150"
                        x2={xRefl}
                        y2={yRefl}
                        stroke="#f43f5e"
                        strokeWidth={snell.isTIR ? 3.5 : 1.6}
                        opacity={snell.isTIR ? 1 : 0.65}
                      />
                      <text x={xRefl + 6} y={yRefl + 12} fill="#f43f5e" fontSize="11" fontFamily="monospace">
                        {snell.isTIR ? 'PHẢN XẠ TOÀN PHẦN!' : `Phản xạ (${theta1Deg}°)`}
                      </text>

                      {/* Refracted ray */}
                      {!snell.isTIR && snell.theta2Deg !== null && (
                        <>
                          <line x1="300" y1="150" x2={xRefr} y2={yRefr} stroke="#34d399" strokeWidth="3" />
                          <text x={xRefr + 8} y={yRefr} fill="#34d399" fontSize="11" fontFamily="monospace">
                            Tia khúc xạ (θ₂={snell.theta2Deg.toFixed(1)}°)
                          </text>
                        </>
                      )}
                    </>
                  );
                })()}
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <MetricTile label="Góc tới θ₁" value={`${theta1Deg.toFixed(0)}°`} tone="amber" />
              <MetricTile
                label="Góc khúc xạ θ₂"
                value={snell.isTIR ? 'Không có (TIR)' : `${snell.theta2Deg?.toFixed(1)}°`}
                sub={snell.isTIR ? 'Phản xạ toàn phần' : 'Theo định luật Snell'}
                tone={snell.isTIR ? 'accent' : 'green'}
              />
              <MetricTile
                label="Góc giới hạn θ_gh"
                value={snell.critDeg !== null ? `${snell.critDeg.toFixed(1)}°` : 'Không có'}
                sub={n1 > n2 ? 'arcsin(n₂/n₁)' : 'Cần n₁ > n₂'}
                tone="cyan"
              />
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3.5">
            <div className="text-xs text-[var(--text-secondary)]">
              <MathTex tex="n_1\sin\theta_1 = n_2\sin\theta_2, \quad \sin\theta_{gh} = \frac{n_2}{n_1}" />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => {
                  setN1(1.0);
                  setN2(1.33);
                  setTheta1Deg(45);
                }}
                className="px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                Khí → Nước
              </button>
              <button
                onClick={() => {
                  setN1(1.33);
                  setN2(1.0);
                  setTheta1Deg(52);
                }}
                className="px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                Nước → Khí (TIR)
              </button>
              <button
                onClick={() => {
                  setN1(1.52);
                  setN2(1.0);
                  setTheta1Deg(45);
                }}
                className="px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                Thủy tinh → Khí
              </button>
              <button
                onClick={() => {
                  setN1(2.42);
                  setN2(1.0);
                  setTheta1Deg(30);
                }}
                className="px-2 py-1.5 rounded text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
              >
                Kim cương → Khí
              </button>
            </div>

            <SliderControl label="Chiết suất n₁" value={n1} min={1.0} max={2.42} step={0.01} onChange={setN1} />
            <SliderControl label="Chiết suất n₂" value={n2} min={1.0} max={2.42} step={0.01} onChange={setN2} />
            <SliderControl label="Góc tới θ₁" value={theta1Deg} min={0} max={88} step={1} unit="°" onChange={setTheta1Deg} />
          </div>
        </div>
      )}
    </div>
  );
}
