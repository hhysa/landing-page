// Decorative drawing of a web app and a mobile app. It has no text, so it needs
// no translation, and it uses the theme colors, so it follows light and dark mode.

const bars = [52, 78, 60, 96, 72, 112, 88];
const rows = [0, 1, 2];

const WebApp = () => (
  <g>
    <rect x="1" y="1" width="578" height="398" rx="14" className="fill-page stroke-line" strokeWidth="2" />

    {/* Browser bar */}
    <path d="M1 44H579" className="stroke-line" strokeWidth="2" />
    {[24, 42, 60].map((x) => (
      <circle key={x} cx={x} cy="23" r="5" className="fill-muted/40" />
    ))}
    <rect x="170" y="13" width="240" height="20" rx="10" className="fill-page-elevated" />

    {/* Sidebar */}
    <path d="M120 44V399" className="stroke-line" strokeWidth="2" />
    <rect x="20" y="64" width="24" height="24" rx="7" className="fill-primary" />
    <rect x="52" y="72" width="46" height="8" rx="4" className="fill-muted/60" />
    <rect x="12" y="108" width="96" height="28" rx="7" className="fill-primary/15" />
    {[122, 156, 190, 224, 258].map((y, index) => (
      <g key={y} className={index === 0 ? 'fill-primary' : 'fill-muted/40'}>
        <rect x="22" y={y - 6} width="12" height="12" rx="3" />
        <rect x="44" y={y - 4} width={index % 2 ? 40 : 50} height="8" rx="4" />
      </g>
    ))}

    {/* Numbers */}
    {[140, 284, 428].map((x, index) => (
      <g key={x}>
        <rect x={x} y="64" width="132" height="70" rx="10" className="fill-page-muted stroke-line" strokeWidth="1.5" />
        <rect x={x + 14} y="80" width="48" height="7" rx="3.5" className="fill-muted/40" />
        <rect x={x + 14} y="101" width={70 - index * 10} height="14" rx="5" className="fill-highlighted" />
        <circle cx={x + 110} cy="108" r="7" className="fill-primary/80" />
      </g>
    ))}

    {/* Line chart */}
    <rect x="140" y="150" width="276" height="229" rx="10" className="fill-page-muted stroke-line" strokeWidth="1.5" />
    <rect x="156" y="168" width="80" height="9" rx="4.5" className="fill-muted/60" />
    {[220, 260, 300, 340].map((y) => (
      <path key={y} d={`M156 ${y}H400`} className="stroke-line" strokeWidth="1.5" />
    ))}
    <path
      d="M156 326C186 318 196 280 226 288S268 322 296 276S346 236 366 246S390 216 400 210V356H156Z"
      className="fill-primary/15"
    />
    <path
      d="M156 326C186 318 196 280 226 288S268 322 296 276S346 236 366 246S390 216 400 210"
      className="fill-none stroke-primary"
      strokeWidth="4"
      strokeLinecap="round"
    />

    {/* Bar chart, partly behind the phone */}
    <rect x="432" y="150" width="128" height="229" rx="10" className="fill-page-muted stroke-line" strokeWidth="1.5" />
    {bars.map((height, index) => (
      <rect key={index} x={444 + index * 15} y={362 - height} width="9" height={height} rx="4" className="fill-primary/50" />
    ))}
  </g>
);

const MobileApp = () => (
  <g>
    <rect x="452" y="112" width="180" height="376" rx="32" className="fill-highlighted" />
    <rect x="459" y="119" width="166" height="362" rx="26" className="fill-page" />
    <rect x="517" y="128" width="50" height="12" rx="6" className="fill-highlighted" />

    {/* Greeting */}
    <rect x="475" y="158" width="44" height="7" rx="3.5" className="fill-muted/40" />
    <rect x="475" y="172" width="78" height="11" rx="5" className="fill-highlighted" />
    <circle cx="597" cy="171" r="12" className="fill-primary/25" />
    <circle cx="597" cy="171" r="5" className="fill-primary" />

    {/* Main card */}
    <rect x="473" y="198" width="138" height="88" rx="14" className="fill-primary" />
    <g className="fill-neutral-900">
      <rect x="487" y="214" width="46" height="7" rx="3.5" opacity="0.5" />
      <rect x="487" y="230" width="80" height="15" rx="5" />
      <rect x="487" y="260" width="110" height="8" rx="4" opacity="0.2" />
      <rect x="487" y="260" width="72" height="8" rx="4" />
    </g>

    {/* List */}
    {rows.map((row) => (
      <g key={row} transform={`translate(0 ${row * 44})`}>
        <rect x="473" y="300" width="138" height="36" rx="10" className="fill-page-muted stroke-line" />
        <rect x="481" y="308" width="20" height="20" rx="6" className="fill-primary/25" />
        <rect x="510" y="309" width={58 - row * 8} height="7" rx="3.5" className="fill-highlighted" />
        <rect x="510" y="321" width={36 + row * 6} height="6" rx="3" className="fill-muted/40" />
        <rect x="583" y="314" width="18" height="8" rx="4" className="fill-primary" />
      </g>
    ))}

    {/* Tab bar */}
    <path d="M459 440H625" className="stroke-line" strokeWidth="1.5" />
    {[488, 524, 560, 596].map((x, index) => (
      <rect key={x} x={x - 7} y="450" width="14" height="14" rx="4" className={index === 0 ? 'fill-primary' : 'fill-muted/40'} />
    ))}
  </g>
);

const HeroImage = () => (
  <svg
    viewBox="0 0 634 490"
    className="h-auto w-full overflow-visible drop-shadow-xl rtl:-scale-x-100"
    aria-hidden="true"
  >
    <g className="animate-rise [animation-delay:200ms]">
      <WebApp />
    </g>
    <g className="animate-rise [animation-delay:450ms]">
      <MobileApp />
    </g>
  </svg>
);

export default HeroImage;
