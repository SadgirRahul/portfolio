import { FileSearch, PenTool, Code, TestTube, Rocket, LifeBuoy, Check } from 'lucide-react';

const phases = [
  { name: 'Requirements', icon: FileSearch },
  { name: 'Design', icon: PenTool },
  { name: 'Development', icon: Code },
  { name: 'Testing', icon: TestTube },
  { name: 'Deployment', icon: Rocket },
  { name: 'Maintenance', icon: LifeBuoy },
];

const trace = ['FR-4', 'Design', 'cart.js', 'TC-7', 'Ready'];

// Smart SDLC: the six linked phases and one requirement traced through them.
export function SdlcVisual() {
  return (
    <div className="grid-bg relative flex h-full min-h-[320px] flex-col gap-8 overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-950 p-5 sm:p-7">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-500">
        <span>Project pipeline</span>
        <span className="flex items-center gap-1.5 text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />6 phases linked
        </span>
      </div>

      <div className="relative flex flex-1 flex-col justify-center gap-9">
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
          {phases.map(({ name, icon: Icon }, i) => (
            <li
              key={name}
              className="rounded-xl border border-white/[0.08] bg-ink-900/90 p-4 transition hover:border-accent/40 sm:py-5 lg:py-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-slate-500">0{i + 1}</span>
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
              </div>
              <Icon className="mt-4 h-6 w-6 text-accent" />
              <p className="mt-2.5 text-[13px] font-medium text-slate-200">{name}</p>
            </li>
          ))}
        </ol>
  
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Traceability</p>
          <div className="relative mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-xs">
            {trace.map((step, i) => (
              <span key={step} className="flex items-center gap-2">
                <span
                  className={`rounded-md border px-2 py-1 ${
                    i === trace.length - 1
                      ? 'border-accent/50 bg-accent/10 text-accent'
                      : 'border-white/10 bg-white/[0.03] text-slate-300'
                  }`}
                >
                  {step}
                </span>
                {i < trace.length - 1 && <span className="text-slate-600">→</span>}
              </span>
            ))}
          </div>
          <div className="relative mt-4 h-px overflow-hidden bg-white/10">
            <span className="absolute top-1/2 h-1 w-10 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_2px_rgba(52,211,153,0.6)] animate-flow" />
          </div>
        </div>
      </div>
    </div>
  );
}

// RoadRaksha: a dashcam frame with detections drawn on it.
export function RoadVisual() {
  const dashes = [
    [199.2, 96, 1.6, 7],
    [198.8, 112, 2.4, 10],
    [198.2, 134, 3.6, 14],
    [197.2, 164, 5.6, 20],
    [195.8, 204, 8.4, 28],
    [193.6, 256, 12.8, 40],
  ];

  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-950">
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Road image with potholes and a crack outlined by detection boxes"
      >
        <defs>
          <linearGradient id="rr-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0b1120" />
            <stop offset="1" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="rr-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#141c2b" />
            <stop offset="1" stopColor="#0d131f" />
          </linearGradient>
          <linearGradient id="rr-road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a3242" />
            <stop offset="1" stopColor="#363f52" />
          </linearGradient>
        </defs>

        <rect width="400" height="92" fill="url(#rr-sky)" />
        <rect y="90" width="400" height="210" fill="url(#rr-ground)" />
        <polygon points="182,90 218,90 420,300 -20,300" fill="url(#rr-road)" />
        <line x1="184" y1="90" x2="6" y2="300" stroke="#cbd5e1" strokeOpacity="0.45" strokeWidth="2" />
        <line x1="216" y1="90" x2="394" y2="300" stroke="#cbd5e1" strokeOpacity="0.45" strokeWidth="2" />
        {dashes.map(([x, y, w, h]) => (
          <rect key={y} x={x} y={y} width={w} height={h} fill="#e2e8f0" fillOpacity="0.55" />
        ))}

        {/* far pothole */}
        <ellipse cx="214" cy="128" rx="9" ry="3.2" fill="#0d121b" stroke="#475569" strokeWidth="0.6" />
        <rect x="200" y="119" width="28" height="17" fill="none" stroke="#34d399" strokeWidth="1.2" />
        <rect x="200" y="109" width="52" height="10" fill="#34d399" />
        <text x="203" y="116.5" fontSize="7" fontFamily="monospace" fill="#070b14" fontWeight="700">
          pothole .77
        </text>

        {/* crack */}
        <path
          d="M262 168 l6 9 -4 6 9 8 -3 7 8 9 -2 8"
          fill="none"
          stroke="#0d121b"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M268 177 l8 -3 M273 191 l7 2" stroke="#0d121b" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="252" y="160" width="40" height="62" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
        <rect x="252" y="148" width="54" height="12" fill="#fbbf24" />
        <text x="255.5" y="157" fontSize="8" fontFamily="monospace" fill="#070b14" fontWeight="700">
          crack .84
        </text>

        {/* near pothole */}
        <ellipse cx="118" cy="246" rx="40" ry="14" fill="#0d121b" stroke="#475569" strokeWidth="1" />
        <ellipse cx="114" cy="243" rx="26" ry="7" fill="#070b14" />
        <rect x="70" y="224" width="96" height="44" fill="none" stroke="#34d399" strokeWidth="2" />
        <rect x="70" y="210" width="76" height="14" fill="#34d399" />
        <text x="74" y="220.5" fontSize="9" fontFamily="monospace" fill="#070b14" fontWeight="700">
          pothole .91
        </text>
      </svg>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[11px] uppercase tracking-wider">
        <span className="flex items-center gap-1.5 rounded-md bg-black/50 px-2 py-1 text-red-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
          Live · frame 0142
        </span>
        <span className="rounded-md bg-black/50 px-2 py-1 text-slate-300">YOLOv11</span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end p-4 font-mono text-[11px] text-slate-300">
        <span className="rounded-md bg-black/50 px-2 py-1">3 detections</span>
      </div>
    </div>
  );
}
