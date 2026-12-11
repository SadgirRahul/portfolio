import { FileSearch, PenTool, Code, TestTube, Rocket, LifeBuoy, Check } from 'lucide-react';

const phases = [
  { name: 'Requirements', icon: FileSearch, color: 'bg-brut-yellow' },
  { name: 'Design', icon: PenTool, color: 'bg-brut-pink' },
  { name: 'Development', icon: Code, color: 'bg-brut-lime' },
  { name: 'Testing', icon: TestTube, color: 'bg-brut-orange' },
  { name: 'Deployment', icon: Rocket, color: 'bg-brut-violet' },
  { name: 'Maintenance', icon: LifeBuoy, color: 'bg-brut-blue' },
];

const trace = ['FR-4', 'Design', 'cart.js', 'TC-7', 'Ready'];

// Smart SDLC: the six linked phases and one requirement traced through them.
export function SdlcVisual() {
  return (
    <div className="relative flex h-full min-h-[320px] flex-col gap-8 overflow-hidden rounded-lg border-3 border-ink bg-brut-blue p-5 sm:p-7">
      <div className="dot-bg pointer-events-none absolute inset-0" />

      <div className="relative flex flex-wrap items-center justify-between gap-3 whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-wider">
        <span>Project pipeline</span>
        <span className="flex items-center gap-1.5 rounded-md border-2 border-ink bg-white px-2 py-1 shadow-brut-sm">
          <span className="h-2 w-2 rounded-full border border-ink bg-brut-lime" />6 phases linked
        </span>
      </div>

      <div className="relative flex flex-1 flex-col justify-center gap-9">
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 lg:gap-4">
          {phases.map(({ name, icon: Icon, color }, i) => (
            <li
              key={name}
              className="rounded-md border-3 border-ink bg-white p-3.5 shadow-brut-sm transition-transform hover:-translate-y-0.5 sm:py-4 lg:px-4 lg:py-6"
            >
              <div className="flex items-center justify-between">
                <span className={`flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink ${color}`}>
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2.25} />
                </span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-ink bg-brut-lime">
                  <Check className="h-3 w-3" strokeWidth={3.5} />
                </span>
              </div>
              <p className="mt-3 font-mono text-[10px] font-bold text-ink-muted">0{i + 1}</p>
              <p className="text-[13px] font-bold">{name}</p>
            </li>
          ))}
        </ol>

        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider">Traceability</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2 font-mono text-xs font-bold">
            {trace.map((step, i) => (
              <span key={step} className="flex items-center gap-1.5">
                <span
                  className={`rounded-md border-2 border-ink px-2 py-1 ${
                    i === trace.length - 1 ? 'bg-brut-yellow shadow-brut-sm' : 'bg-white'
                  }`}
                >
                  {step}
                </span>
                {i < trace.length - 1 && <span aria-hidden="true">→</span>}
              </span>
            ))}
          </div>
          <div className="relative mt-4 h-3 overflow-hidden rounded-full border-2 border-ink bg-white">
            <span className="absolute inset-y-0 w-[12%] border-x-2 border-ink bg-brut-pink animate-flow" />
          </div>
        </div>
      </div>
    </div>
  );
}

// RoadRaksha: a flat-colour dashcam frame with detections drawn on it.
export function RoadVisual() {
  const dashes = [
    [199.2, 96, 1.6, 7],
    [198.8, 112, 2.4, 10],
    [198.2, 134, 3.6, 14],
    [197.2, 164, 5.6, 20],
    [195.8, 204, 8.4, 28],
    [193.6, 256, 12.8, 40],
  ];
  const ink = '#111111';

  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-lg border-3 border-ink bg-brut-blue">
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Road image with potholes and a crack outlined by detection boxes"
      >
        {/* sky, sun, ground */}
        <rect width="400" height="92" fill="#88c9ff" />
        <circle cx="240" cy="58" r="15" fill="#ffd23f" stroke={ink} strokeWidth="2.5" />
        <rect y="90" width="400" height="210" fill="#b8f35a" />
        <line x1="0" y1="90" x2="400" y2="90" stroke={ink} strokeWidth="2.5" />

        {/* road */}
        <polygon points="182,90 218,90 420,300 -20,300" fill="#5c5c5c" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="186" y1="92" x2="14" y2="300" stroke="#fff8e7" strokeWidth="2" />
        <line x1="214" y1="92" x2="386" y2="300" stroke="#fff8e7" strokeWidth="2" />
        {dashes.map(([x, y, w, h]) => (
          <rect key={y} x={x} y={y} width={w} height={h} fill="#ffd23f" />
        ))}

        {/* far pothole */}
        <ellipse cx="214" cy="128" rx="9" ry="3.2" fill="#262626" stroke={ink} strokeWidth="1" />
        <rect x="200" y="119" width="28" height="17" fill="none" stroke="#ff90bc" strokeWidth="2" />
        <rect x="200" y="108" width="54" height="11" fill="#ff90bc" stroke={ink} strokeWidth="1.2" />
        <text x="203.5" y="116.3" fontSize="7" fontFamily="monospace" fill={ink} fontWeight="700">
          pothole .77
        </text>

        {/* crack */}
        <path
          d="M262 168 l6 9 -4 6 9 8 -3 7 8 9 -2 8"
          fill="none"
          stroke={ink}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M268 177 l8 -3 M273 191 l7 2" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <rect x="252" y="160" width="40" height="62" fill="none" stroke="#ff9f5a" strokeWidth="2.4" />
        <rect x="252" y="147" width="56" height="13" fill="#ff9f5a" stroke={ink} strokeWidth="1.4" />
        <text x="256" y="156.5" fontSize="8" fontFamily="monospace" fill={ink} fontWeight="700">
          crack .84
        </text>

        {/* near pothole */}
        <ellipse cx="118" cy="246" rx="40" ry="14" fill="#2b2b2b" stroke={ink} strokeWidth="2" />
        <ellipse cx="114" cy="243" rx="26" ry="7" fill={ink} />
        <rect x="70" y="224" width="96" height="44" fill="none" stroke="#ff90bc" strokeWidth="3" />
        <rect x="70" y="208" width="78" height="16" fill="#ff90bc" stroke={ink} strokeWidth="1.6" />
        <text x="75" y="219.5" fontSize="9" fontFamily="monospace" fill={ink} fontWeight="700">
          pothole .91
        </text>
      </svg>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[11px] font-bold uppercase tracking-wider">
        <span className="flex items-center gap-1.5 rounded-md border-2 border-ink bg-white px-2 py-1 shadow-brut-sm">
          <span className="h-2 w-2 animate-pulse rounded-full border border-ink bg-[#ff5f57]" />
          Live · frame 0142
        </span>
        <span className="rounded-md border-2 border-ink bg-brut-yellow px-2 py-1 shadow-brut-sm">YOLOv11</span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end p-4 font-mono text-[11px] font-bold">
        <span className="rounded-md border-2 border-ink bg-brut-pink px-2 py-1 shadow-brut-sm">3 detections</span>
      </div>
    </div>
  );
}
