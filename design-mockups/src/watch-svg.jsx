// Watch face SVG — circular dial with hands, brand text, varied bezel
const Watch = ({ listing, size = 280, showBrand = true }) => {
  const cx = size / 2, cy = size / 2;
  const bezelW = size * 0.07;
  const dialR = (size / 2) - bezelW;
  const ticks = [];
  for (let i = 0; i < 60; i++) {
    const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isMajor = i % 5 === 0;
    const inner = dialR * (isMajor ? 0.86 : 0.91);
    const outer = dialR * 0.96;
    ticks.push(
      <line key={i}
        x1={cx + Math.cos(angle) * inner} y1={cy + Math.sin(angle) * inner}
        x2={cx + Math.cos(angle) * outer} y2={cy + Math.sin(angle) * outer}
        stroke={listing.accent} strokeWidth={isMajor ? 2 : 1} opacity={isMajor ? 0.95 : 0.55} />
    );
  }
  // hour: 10:10 classic photo pose, minute slightly past 2
  const hourAngle = ((10 + 10 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const minAngle = (10 / 60) * Math.PI * 2 - Math.PI / 2;
  const secAngle = (35 / 60) * Math.PI * 2 - Math.PI / 2;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width="100%" height="100%" className="dial-shadow">
      {/* outer bezel */}
      <circle cx={cx} cy={cy} r={size / 2 - 1} fill={listing.bezel} stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
      {/* bezel inner highlight */}
      <circle cx={cx} cy={cy} r={size / 2 - bezelW * 0.5} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={bezelW * 0.3} />
      {/* dial */}
      <circle cx={cx} cy={cy} r={dialR} fill={listing.dial} />
      {/* radial gradient */}
      <defs>
        <radialGradient id={`g-${listing.id}`} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.10)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.0)" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={dialR} fill={`url(#g-${listing.id})`} />
      {/* ticks */}
      {ticks}
      {/* brand text — abbreviate long names so they don't overflow */}
      {showBrand && (() => {
        const brandMap = { 'Audemars Piguet': 'AP', 'Patek Philippe': 'PATEK', 'Grand Seiko': 'GS' };
        const brandText = brandMap[listing.brand] || listing.brand.toUpperCase();
        const brandSize = brandText.length > 8 ? size * 0.055 : size * 0.072;
        return (
          <>
            <text x={cx} y={cy - dialR * 0.42} fontFamily="Cormorant Garamond, serif"
              fontSize={brandSize} fontWeight="600" fill={listing.accent}
              textAnchor="middle" letterSpacing={brandText.length > 8 ? "1" : "1.5"}>
              {brandText}
            </text>
            <text x={cx} y={cy - dialR * 0.28} fontFamily="Inter, sans-serif"
              fontSize={size * 0.028} fill={listing.accent} opacity="0.75"
              textAnchor="middle" letterSpacing="2">
              {listing.model.split(' ').slice(0, 2).join(' ').toUpperCase()}
            </text>
          </>
        );
      })()}
      {/* sub-dials hint */}
      <circle cx={cx} cy={cy + dialR * 0.35} r={dialR * 0.16} fill="none" stroke={listing.accent} strokeWidth="1" opacity="0.45" />
      {/* hour hand */}
      <line x1={cx} y1={cy} x2={cx + Math.cos(hourAngle) * dialR * 0.55}
        y2={cy + Math.sin(hourAngle) * dialR * 0.55}
        stroke={listing.accent} strokeWidth={size * 0.018} strokeLinecap="round" />
      {/* minute hand */}
      <line x1={cx} y1={cy} x2={cx + Math.cos(minAngle) * dialR * 0.78}
        y2={cy + Math.sin(minAngle) * dialR * 0.78}
        stroke={listing.accent} strokeWidth={size * 0.012} strokeLinecap="round" />
      {/* second hand */}
      <line x1={cx} y1={cy} x2={cx + Math.cos(secAngle) * dialR * 0.85}
        y2={cy + Math.sin(secAngle) * dialR * 0.85}
        stroke="#DC2626" strokeWidth={size * 0.006} strokeLinecap="round" opacity="0.9" />
      {/* center cap */}
      <circle cx={cx} cy={cy} r={size * 0.018} fill={listing.accent} />
      {/* crown hint */}
      <rect x={size - 4} y={cy - 6} width="6" height="12" rx="1" fill={listing.bezel} stroke="rgba(0,0,0,0.2)" />
    </svg>
  );
};

// Wrapper with subtle backdrop and condition tag
const WatchTile = ({ listing, ratio = 1, label, padding = "p-8" }) => (
  <div
    className={`relative w-full ${padding} flex items-center justify-center`}
    style={{
      background: `linear-gradient(180deg, #F5F5F4 0%, #E7E5E4 100%)`,
      aspectRatio: ratio,
    }}
  >
    <div style={{ width: "78%", maxWidth: 340 }}>
      <Watch listing={listing} />
    </div>
    {label && (
      <div className="absolute top-3 left-3 mono text-[10px] tracking-wider uppercase px-2 py-1 whitespace-nowrap z-10"
        style={{ background: 'rgba(15,23,42,0.85)', color: '#FAFAF9' }}>
        {label}
      </div>
    )}
  </div>
);

window.Watch = Watch;
window.WatchTile = WatchTile;
