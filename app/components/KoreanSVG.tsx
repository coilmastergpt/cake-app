// 한국 전통 장식 SVG 컴포넌트 모음

// ── 매화 (Plum Blossom) ─────────────────────────────────────
export const PlumBlossom = ({
  size = 28, color = "#C4516A", opacity = 1,
}: { size?: number; color?: string; opacity?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" style={{ display: "block", opacity }}>
    {[0, 72, 144, 216, 288].map((deg, i) => {
      const r = (deg - 90) * Math.PI / 180;
      const cx = 14 + 6 * Math.cos(r), cy = 14 + 6 * Math.sin(r);
      return <ellipse key={i} cx={cx} cy={cy} rx={4.5} ry={3.5} fill={color}
        transform={`rotate(${deg} ${cx} ${cy})`} />;
    })}
    <circle cx="14" cy="14" r="3" fill="#F0D080" />
  </svg>
);

// ── 모란 (Peony) ────────────────────────────────────────────
export const Peony = ({
  size = 44, color = "#C9184A",
}: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 44 44">
    {[0,45,90,135,180,225,270,315].map((deg, i) => {
      const r = (deg - 90) * Math.PI / 180;
      const cx = 22 + 9 * Math.cos(r), cy = 22 + 9 * Math.sin(r);
      return <ellipse key={i} cx={cx} cy={cy} rx={5.5} ry={8} fill={color} opacity={0.75}
        transform={`rotate(${deg} ${cx} ${cy})`} />;
    })}
    {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map((deg, i) => {
      const r = (deg - 90) * Math.PI / 180;
      const cx = 22 + 4.5 * Math.cos(r), cy = 22 + 4.5 * Math.sin(r);
      return <ellipse key={i} cx={cx} cy={cy} rx={3.5} ry={5} fill={color} opacity={0.95}
        transform={`rotate(${deg} ${cx} ${cy})`} />;
    })}
    <circle cx="22" cy="22" r="4.5" fill="#F9D900" />
    <circle cx="22" cy="22" r="2" fill="#D4AC0D" />
  </svg>
);

// ── 노리개 (Norigae Tassel) ──────────────────────────────────
export const Norigae = ({
  h = 70, color = "#C9184A",
}: { h?: number; color?: string }) => (
  <svg width="18" height={h} viewBox={`0 0 18 ${h}`}>
    <ellipse cx="9" cy="8" rx="5.5" ry="5" fill={color} />
    <ellipse cx="9" cy="8" rx="2.5" ry="2.5" fill="#F0D080" />
    <rect x="8" y="13" width="2" height={h - 28} fill={color} rx="1" />
    {[-5,-2.5,0,2.5,5].map((x, i) => (
      <line key={i} x1="9" y1={h - 15} x2={9 + x} y2={h - 2}
        stroke={color} strokeWidth="1.3" strokeLinecap="round" opacity={0.85} />
    ))}
  </svg>
);

// ── 단청 띠 (Dancheong Band) ─────────────────────────────────
export const DancheongBand = ({ height = 10 }: { height?: number }) => {
  const cols = ["#CC2929","#D4AC0D","#2E8B57","#1E3F7C","#9B2D7F",
                "#CC2929","#D4AC0D","#2E8B57","#1E3F7C","#9B2D7F"];
  return (
    <div style={{ display: "flex", height }}>
      {cols.map((c, i) => <div key={i} style={{ flex: 1, background: c }} />)}
    </div>
  );
};

// ── 창살 격자 (Lattice) ──────────────────────────────────────
export const Lattice = ({
  size = 80, color = "#1A3A5C", opacity = 0.12,
}: { size?: number; color?: string; opacity?: number }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" style={{ opacity, display: "block" }}>
    {[16,32,48,64].map(y => <line key={`h${y}`} x1="0" y1={y} x2="80" y2={y} stroke={color} strokeWidth="1.5" />)}
    {[16,32,48,64].map(x => <line key={`v${x}`} x1={x} y1="0" x2={x} y2="80" stroke={color} strokeWidth="1.5" />)}
    {[0,32].map(y => [0,32].map(x => (
      <circle key={`${x}${y}`} cx={x+16} cy={y+16} r="2.5" fill={color} />
    )))}
  </svg>
);

// ── 민화 코너 장식 (Minhwa Corner) ──────────────────────────
export const MinhwaCorner = ({
  size = 24, color = "#C4830A", rotate = 0,
}: { size?: number; color?: string; rotate?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24"
    style={{ display: "block", transform: `rotate(${rotate}deg)` }}>
    <polygon points="12,2 22,12 12,22 2,12" fill="none" stroke={color} strokeWidth="1.5" />
    {[[12,2],[22,12],[12,22],[2,12]].map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r="2" fill={color} />
    ))}
    {[0,90,180,270].map((deg, i) => {
      const r = deg * Math.PI / 180;
      return <ellipse key={i} cx={12 + 4 * Math.cos(r)} cy={12 + 4 * Math.sin(r)}
        rx={2.5} ry={1.5} fill={color} opacity={0.8}
        transform={`rotate(${deg} ${12 + 4 * Math.cos(r)} ${12 + 4 * Math.sin(r)})`} />;
    })}
    <circle cx="12" cy="12" r="2" fill={color} />
  </svg>
);

// ── 국화 (Chrysanthemum) ─────────────────────────────────────
export const Chrysanthemum = ({
  size = 40, color = "#C4830A",
}: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {Array.from({length: 16}).map((_, i) => {
      const deg = i * 22.5;
      const r = (deg - 90) * Math.PI / 180;
      const cx = 20 + 9 * Math.cos(r), cy = 20 + 9 * Math.sin(r);
      return <ellipse key={i} cx={cx} cy={cy} rx={3} ry={6} fill={color} opacity={0.7}
        transform={`rotate(${deg} ${cx} ${cy})`} />;
    })}
    {Array.from({length: 8}).map((_, i) => {
      const deg = i * 45 + 22.5;
      const r = (deg - 90) * Math.PI / 180;
      const cx = 20 + 5 * Math.cos(r), cy = 20 + 5 * Math.sin(r);
      return <ellipse key={i} cx={cx} cy={cy} rx={2} ry={4} fill={color} opacity={0.9}
        transform={`rotate(${deg} ${cx} ${cy})`} />;
    })}
    <circle cx="20" cy="20" r="3.5" fill="#F9D900" />
    <circle cx="20" cy="20" r="1.5" fill="#D4AC0D" />
  </svg>
);

// ── 연꽃 가로 구분선 (Lotus Frame) ───────────────────────────
export const LotusFrame = ({
  width = 380, color = "#1A5C5C",
}: { width?: number; color?: string }) => (
  <svg width={width} height={24} viewBox={`0 0 ${width} 24`} style={{ display: "block" }}>
    <line x1="30" y1="12" x2={width - 30} y2="12" stroke={color} strokeWidth="1.5" />
    <ellipse cx="16" cy="12" rx="6" ry="9" fill={color} opacity={0.8} />
    <ellipse cx="16" cy="12" rx="3.5" ry="6" fill="#FFFBEF" opacity={0.6} />
    <ellipse cx="8" cy="14" rx="4" ry="6" fill={color} opacity={0.6} transform="rotate(-20 8 14)" />
    <ellipse cx="24" cy="14" rx="4" ry="6" fill={color} opacity={0.6} transform="rotate(20 24 14)" />
    <ellipse cx={width - 16} cy="12" rx="6" ry="9" fill={color} opacity={0.8} />
    <ellipse cx={width - 16} cy="12" rx="3.5" ry="6" fill="#FFFBEF" opacity={0.6} />
    <ellipse cx={width - 8} cy="14" rx="4" ry="6" fill={color} opacity={0.6} transform={`rotate(20 ${width-8} 14)`} />
    <ellipse cx={width - 24} cy="14" rx="4" ry="6" fill={color} opacity={0.6} transform={`rotate(-20 ${width-24} 14)`} />
    {[width/2 - 20, width/2, width/2 + 20].map((cx, i) => (
      <g key={i}>
        <circle cx={cx} cy="12" r="3.5" fill={color} opacity={0.5} />
        <circle cx={cx} cy="12" r="1.5" fill="#F9D900" opacity={0.8} />
      </g>
    ))}
  </svg>
);

// ── 한지 질감 SVG 필터 (Hanji Texture) ──────────────────────
export const HanjiTexture = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      <filter id="hanji" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3"
          stitchTiles="stitch" result="noise" />
        <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
        <feBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended" />
        <feComponentTransfer in="blended">
          <feFuncA type="linear" slope="1" />
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>
);

// ══════════════════════════════════════════════════════════════
// ── 경복궁 지붕 실루엣 (Palace Roofline) ─────────────────────
// 한국 전통 궁궐의 팔작지붕 — 처마 끝의 치켜올림이 특징
// ══════════════════════════════════════════════════════════════
export const PalaceRoofline = ({
  width = 380, color = "#2A1010", opacity = 1,
}: { width?: number; color?: string; opacity?: number }) => {
  const h = 130;
  const w = width;
  const cx = w / 2;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}
      style={{ display: "block", opacity }}>

      {/* 기단 (Stone platform base) */}
      <rect x="0" y={h - 18} width={w} height="18" fill={color} rx="3" />
      <rect x={w * 0.04} y={h - 24} width={w * 0.92} height="8" fill={color} opacity="0.75" />

      {/* 문루 몸체 (Building body) */}
      <rect x={w * 0.07} y={h - 80} width={w * 0.86} height="58" fill={color} opacity="0.88" />

      {/* 홍예문 (Arched gate openings) */}
      {/* Left small */}
      <path d={`M ${w*0.13} ${h-22} L ${w*0.13} ${h-56}
        Q ${w*0.225} ${h-70} ${w*0.32} ${h-56} L ${w*0.32} ${h-22} Z`}
        fill="#060302" />
      {/* Center main gate */}
      <path d={`M ${w*0.38} ${h-22} L ${w*0.38} ${h-60}
        Q ${cx} ${h-78} ${w*0.62} ${h-60} L ${w*0.62} ${h-22} Z`}
        fill="#060302" />
      {/* Right small */}
      <path d={`M ${w*0.68} ${h-22} L ${w*0.68} ${h-56}
        Q ${w*0.775} ${h-70} ${w*0.87} ${h-56} L ${w*0.87} ${h-22} Z`}
        fill="#060302" />

      {/* 창호 (Lattice windows on sides) */}
      {[0.085, 0.875].map((x, i) => (
        <g key={i}>
          <rect x={w * x} y={h - 76} width={w * 0.055} height={h * 0.35} fill="#0A0503" rx="2" />
          {[1, 2, 3].map(lx => (
            <line key={lx} x1={w * x + lx * (w * 0.055 / 4)} y1={h - 76}
              x2={w * x + lx * (w * 0.055 / 4)} y2={h - 30}
              stroke={color} strokeWidth="0.7" opacity="0.4" />
          ))}
          {[10, 20, 30].map(ly => (
            <line key={ly} x1={w * x} y1={h - 76 + ly}
              x2={w * x + w * 0.055} y2={h - 76 + ly}
              stroke={color} strokeWidth="0.7" opacity="0.4" />
          ))}
        </g>
      ))}

      {/* 공포 (Bracket layer — row of small supports) */}
      <rect x={w * 0.05} y={h - 90} width={w * 0.90} height="11" fill={color} />
      {Array.from({ length: 10 }).map((_, i) => (
        <polygon key={i}
          points={`
            ${w * 0.06 + i * (w * 0.88 / 10)},${h - 90}
            ${w * 0.06 + (i + 1) * (w * 0.88 / 10) - 3},${h - 90}
            ${w * 0.06 + (i + 0.5) * (w * 0.88 / 10) - 1.5},${h - 98}
          `}
          fill={color} opacity="0.85" />
      ))}

      {/* 처마 (Main eave) */}
      <rect x={w * 0.03} y={h - 104} width={w * 0.94} height="16" fill={color} />

      {/* 지붕 — 팔작지붕 (Curved hipped-gable roof — the soul of Korean architecture) */}
      {/* Lower roof layer */}
      <path d={`
        M ${w * 0.01} ${h - 102}
        C ${w * 0.1} ${h - 118} ${w * 0.3} ${h - 128} ${cx} ${h - 132}
        C ${w * 0.7} ${h - 128} ${w * 0.9} ${h - 118} ${w * 0.99} ${h - 102}
        L ${w * 0.95} ${h - 104}
        C ${w * 0.87} ${h - 116} ${w * 0.68} ${h - 124} ${cx} ${h - 128}
        C ${w * 0.32} ${h - 124} ${w * 0.13} ${h - 116} ${w * 0.05} ${h - 104}
        Z
      `} fill={color} />

      {/* 처마 끝 치켜올림 (Upswept corner eaves — THE most distinctive Korean element) */}
      <path d={`M ${w * 0.01} ${h - 102} L ${-w * 0.03} ${h - 118} L ${w * 0.06} ${h - 107} Z`}
        fill={color} />
      <path d={`M ${w * 0.99} ${h - 102} L ${w * 1.03} ${h - 118} L ${w * 0.94} ${h - 107} Z`}
        fill={color} />

      {/* 용마루 (Ridge) */}
      <path d={`M ${w * 0.07} ${h - 126} Q ${cx} ${h - 133} ${w * 0.93} ${h - 126}`}
        stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" />

      {/* 치미 (Ridge-end finials) */}
      <ellipse cx={w * 0.066} cy={h - 127} rx={w * 0.028} ry="6" fill={color} />
      <ellipse cx={w * 0.934} cy={h - 127} rx={w * 0.028} ry="6" fill={color} />

      {/* 단청 채색 — 처마 아래 빔 색상 */}
      {["#CC2929", "#1E6B2E", "#1E3F7C", "#D4AC0D", "#9B2D7F"].map((c, i) => (
        <rect key={i}
          x={w * 0.05 + i * (w * 0.9 / 5)} y={h - 104}
          width={w * 0.9 / 5} height="16"
          fill={c} opacity="0.55" />
      ))}
    </svg>
  );
};

// ══════════════════════════════════════════════════════════════
// ── 한복 여인 실루엣 (Hanbok Figure Silhouette) ───────────────
// 조선시대 한복 — 치마의 우아한 종 모양이 특징
// ══════════════════════════════════════════════════════════════
export const HanbokFigure = ({
  width = 80, color = "#4A0E1C", opacity = 1,
}: { width?: number; color?: string; opacity?: number }) => {
  const h = Math.round(width * 1.75);
  const cx = width / 2;
  const u = width / 100; // unit

  return (
    <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`}
      style={{ display: "block", opacity }}>

      {/* 머리 (Head) */}
      <circle cx={cx} cy={u * 14} r={u * 11} fill={color} />

      {/* 쪽 머리 (Hair chignon) */}
      <ellipse cx={cx} cy={u * 4} rx={u * 6} ry={u * 4} fill={color} />
      <ellipse cx={cx - u * 8} cy={u * 10} rx={u * 5} ry={u * 3}
        transform={`rotate(-30 ${cx - u * 8} ${u * 10})`} fill={color} />
      <ellipse cx={cx + u * 8} cy={u * 10} rx={u * 5} ry={u * 3}
        transform={`rotate(30 ${cx + u * 8} ${u * 10})`} fill={color} />

      {/* 저고리 (Jacket body) */}
      <path d={`
        M ${cx - u * 17} ${u * 27}
        L ${cx + u * 17} ${u * 27}
        L ${cx + u * 14} ${u * 45}
        L ${cx - u * 14} ${u * 45}
        Z
      `} fill={color} />

      {/* 깃 (Collar — V-shape) */}
      <path d={`M ${cx} ${u * 26} L ${cx - u * 8} ${u * 40} M ${cx} ${u * 26} L ${cx + u * 8} ${u * 40}`}
        stroke="#FFF8E7" strokeWidth={u * 2} fill="none" strokeLinecap="round" />

      {/* 고름 (Bow ribbon) */}
      <path d={`M ${cx - u * 4} ${u * 36} C ${cx - u * 14} ${u * 32} ${cx - u * 18} ${u * 38} ${cx - u * 8} ${u * 40}`}
        stroke="#FFF8E7" strokeWidth={u * 1.5} fill="none" />
      <path d={`M ${cx - u * 4} ${u * 36} L ${cx - u * 2} ${u * 44}`}
        stroke="#FFF8E7" strokeWidth={u * 1.2} fill="none" strokeLinecap="round" />

      {/* 왼쪽 소매 (Left sleeve) */}
      <path d={`
        M ${cx - u * 17} ${u * 28}
        C ${cx - u * 32} ${u * 28} ${cx - u * 46} ${u * 36} ${cx - u * 50} ${u * 44}
        L ${cx - u * 42} ${u * 47}
        C ${cx - u * 40} ${u * 40} ${cx - u * 28} ${u * 33} ${cx - u * 16} ${u * 33}
        Z
      `} fill={color} />

      {/* 오른쪽 소매 (Right sleeve) */}
      <path d={`
        M ${cx + u * 17} ${u * 28}
        C ${cx + u * 32} ${u * 28} ${cx + u * 46} ${u * 36} ${cx + u * 50} ${u * 44}
        L ${cx + u * 42} ${u * 47}
        C ${cx + u * 40} ${u * 40} ${cx + u * 28} ${u * 33} ${cx + u * 16} ${u * 33}
        Z
      `} fill={color} />

      {/* 치마 (Skirt — the beautiful bell shape, hallmark of hanbok) */}
      <path d={`
        M ${cx - u * 14} ${u * 45}
        C ${cx - u * 35} ${u * 58}
        ${cx - u * 50} ${u * 80}
        ${cx - u * 50} ${h}
        L ${cx + u * 50} ${h}
        C ${cx + u * 50} ${u * 80}
        ${cx + u * 35} ${u * 58}
        ${cx + u * 14} ${u * 45}
        Z
      `} fill={color} />

      {/* 치마 주름 (Skirt folds — subtle lines) */}
      {[-25, -10, 0, 10, 25].map((offset, i) => (
        <path key={i}
          d={`M ${cx + offset * u} ${u * 50} C ${cx + offset * u * 0.8} ${u * 75} ${cx + offset * u * 0.6} ${u * 110} ${cx + offset * u * 0.4} ${h}`}
          stroke="#FFF8E720" strokeWidth={u * 0.8} fill="none" />
      ))}
    </svg>
  );
};

// ══════════════════════════════════════════════════════════════
// ── 상세 노리개 (Detailed Norigae — Traditional Ornament) ────
// 3단 술 장식 — 조선시대 여인의 패물
// ══════════════════════════════════════════════════════════════
export const DetailedNorigae = ({
  totalH = 200, color = "#8B1A1A", accent = "#C9943A",
}: { totalH?: number; color?: string; accent?: string }) => {
  const w = 36;
  const knotY = 30;     // 매듭 위치
  const gemY = 8;       // 보석 위치
  const cordEnd = totalH - 60; // 술 시작점

  return (
    <svg width={w} height={totalH} viewBox={`0 0 ${w} ${totalH}`}
      style={{ display: "block" }}>

      {/* 고리 (Ring at top) */}
      <circle cx={w / 2} cy="5" r="4" fill="none" stroke={accent} strokeWidth="2" />
      <circle cx={w / 2} cy="5" r="2" fill={accent} />

      {/* 상단 보석 (Top jade bead) */}
      <ellipse cx={w / 2} cy={gemY + 10} rx="7" ry="6" fill={color} />
      <ellipse cx={w / 2} cy={gemY + 10} rx="4" ry="3.5" fill={accent} opacity="0.7" />
      <ellipse cx={w / 2} cy={gemY + 9} rx="2" ry="1.5" fill="#FFF8E7" opacity="0.5" />

      {/* 연결 코드 (Connector cord) */}
      <line x1={w / 2} y1={gemY + 16} x2={w / 2} y2={knotY}
        stroke={color} strokeWidth="2" />

      {/* 매듭 (Decorative knot — 나비매듭) */}
      {/* Left wing */}
      <path d={`M ${w/2} ${knotY} C ${w/2 - 12} ${knotY - 8} ${w/2 - 14} ${knotY + 5} ${w/2} ${knotY + 8}`}
        fill={color} opacity="0.9" />
      {/* Right wing */}
      <path d={`M ${w/2} ${knotY} C ${w/2 + 12} ${knotY - 8} ${w/2 + 14} ${knotY + 5} ${w/2} ${knotY + 8}`}
        fill={color} opacity="0.9" />
      {/* Center knot body */}
      <ellipse cx={w / 2} cy={knotY + 4} rx="5" ry="6" fill={color} />
      <ellipse cx={w / 2} cy={knotY + 4} rx="2.5" ry="3" fill={accent} opacity="0.6" />

      {/* 메인 코드 (Main cord) */}
      <rect x={w / 2 - 1.5} y={knotY + 10} width="3" height={cordEnd - knotY - 10}
        fill={color} rx="1.5" />

      {/* 중간 장식 비즈 (Middle decorative beads) */}
      {[0.3, 0.55, 0.75].map((t, i) => {
        const y = knotY + 10 + (cordEnd - knotY - 10) * t;
        return (
          <g key={i}>
            <ellipse cx={w / 2} cy={y} rx="5" ry="4" fill={i % 2 === 0 ? accent : color} />
            <ellipse cx={w / 2} cy={y} rx="2.5" ry="2" fill={i % 2 === 0 ? color : accent} opacity="0.7" />
          </g>
        );
      })}

      {/* 하단 장식 구슬 (Bottom ornament bead) */}
      <ellipse cx={w / 2} cy={cordEnd + 6} rx="8" ry="7" fill={color} />
      <ellipse cx={w / 2} cy={cordEnd + 5} rx="5" ry="4" fill={accent} opacity="0.75" />
      <ellipse cx={w / 2} cy={cordEnd + 4} rx="2.5" ry="2" fill="#FFF8E7" opacity="0.5" />

      {/* 술 (Tassel fringe) */}
      {[-10, -6, -2, 2, 6, 10].map((x, i) => (
        <g key={i}>
          <line x1={w / 2 + x} y1={cordEnd + 12}
            x2={w / 2 + x * 1.2} y2={totalH - 3}
            stroke={color} strokeWidth="1.5" strokeLinecap="round"
            opacity={0.7 + i * 0.04} />
          {/* Tassel end curl */}
          <circle cx={w / 2 + x * 1.2} cy={totalH - 4} r="1.5" fill={color} opacity="0.6" />
        </g>
      ))}
      {/* Extra fine threads */}
      {[-8, -4, 0, 4, 8].map((x, i) => (
        <line key={`t${i}`} x1={w / 2 + x} y1={cordEnd + 13}
          x2={w / 2 + x * 0.9} y2={totalH - 8}
          stroke={accent} strokeWidth="0.7" strokeLinecap="round" opacity="0.4" />
      ))}
    </svg>
  );
};

// ── 보자기 패턴 배경 (Bojagi Patchwork Pattern) ───────────────
// 전통 보자기의 색동 패치워크 — 격자 배경으로 사용
export const BogajiBg = ({
  width = 380, height = 200, opacity = 0.08,
}: { width?: number; height?: number; opacity?: number }) => {
  const colors = [
    "#CC2929","#1E3F7C","#2E8B57","#D4AC0D","#9B2D7F",
    "#C9184A","#1A5C5C","#8B4513","#1565C0","#6B2B2B",
  ];
  const cellW = width / 10;
  const cellH = height / 6;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
      style={{ display: "block", opacity }}>
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 10 }).map((_, col) => (
          <rect key={`${row}-${col}`}
            x={col * cellW} y={row * cellH}
            width={cellW} height={cellH}
            fill={colors[(row * 3 + col * 2) % colors.length]}
            stroke="#FFF8E7" strokeWidth="1.5" />
        ))
      )}
    </svg>
  );
};
