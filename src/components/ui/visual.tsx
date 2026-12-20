import { cn } from "@/lib/utils";

export type VisualVariant =
  | "staffing"
  | "software"
  | "ai"
  | "security"
  | "cloud"
  | "integration"
  | "team"
  | "growth"
  | "globe"
  | "data";

const gold = "#C8A24A";
const goldLight = "#E7CE92";
const emerald = "#35A377";

function AiScene() {
  const layers = [
    { x: 150, ys: [130, 200, 270, 340] },
    { x: 270, ys: [95, 155, 215, 275, 335, 395] },
    { x: 390, ys: [125, 195, 265, 335] },
    { x: 510, ys: [175, 245, 315] },
  ];
  return (
    <g>
      {layers.slice(0, -1).map((layer, li) =>
        layer.ys.map((y, yi) =>
          layers[li + 1].ys.map((ny, ni) => (
            <line
              key={`${li}-${yi}-${ni}`}
              x1={layer.x}
              y1={y}
              x2={layers[li + 1].x}
              y2={ny}
              stroke={gold}
              strokeOpacity={0.16}
              strokeWidth={0.7}
            />
          )),
        ),
      )}
      {layers.map((layer, li) =>
        layer.ys.map((y, yi) => {
          const featured = (li + yi) % 5 === 0;
          return (
            <g key={`${li}-${yi}`}>
              {featured && <circle cx={layer.x} cy={y} r={13} fill={gold} opacity={0.12} />}
              <circle
                cx={layer.x}
                cy={y}
                r={featured ? 5 : 3}
                fill={featured ? goldLight : emerald}
                opacity={featured ? 1 : 0.85}
              />
            </g>
          );
        }),
      )}
      <circle cx={270} cy={215} r={44} fill="none" stroke={gold} strokeOpacity={0.22} strokeWidth={1} />
      <circle cx={390} cy={265} r={64} fill="none" stroke={emerald} strokeOpacity={0.16} strokeWidth={1} />
    </g>
  );
}

function StaffingScene() {
  const count = 16;
  const orbit = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const radius = i % 2 === 0 ? 1 : 0.72;
    return {
      x: 320 + Math.cos(angle) * 210 * radius,
      y: 240 + Math.sin(angle) * 150 * radius,
    };
  });
  return (
    <g>
      {[70, 120, 175, 230].map((r) => (
        <circle key={r} cx={320} cy={240} r={r} fill="none" stroke={gold} strokeOpacity={0.1} strokeWidth={1} />
      ))}
      {orbit.map((point, i) => (
        <line
          key={`c-${i}`}
          x1={320}
          y1={240}
          x2={point.x}
          y2={point.y}
          stroke={gold}
          strokeOpacity={0.14}
          strokeWidth={0.8}
        />
      ))}
      {orbit.map((point, i) => {
        const next = orbit[(i + 1) % orbit.length];
        return (
          <line
            key={`n-${i}`}
            x1={point.x}
            y1={point.y}
            x2={next.x}
            y2={next.y}
            stroke={emerald}
            strokeOpacity={0.12}
            strokeWidth={0.8}
          />
        );
      })}
      {orbit.map((point, i) => (
        <g key={`p-${i}`}>
          {i % 4 === 0 && <circle cx={point.x} cy={point.y} r={11} fill={gold} opacity={0.14} />}
          <circle cx={point.x} cy={point.y} r={i % 4 === 0 ? 5.5 : 3.5} fill={i % 4 === 0 ? goldLight : emerald} />
        </g>
      ))}
      <circle cx={320} cy={240} r={26} fill="#0E3B2C" stroke={gold} strokeOpacity={0.6} strokeWidth={1.4} />
      <circle cx={320} cy={240} r={9} fill={goldLight} />
    </g>
  );
}

function SoftwareScene() {
  const planes = [
    { y: 0, opacity: 0.9 },
    { y: 62, opacity: 0.55 },
    { y: 124, opacity: 0.32 },
  ];
  return (
    <g transform="translate(0 10)">
      {planes.map((plane, i) => (
        <g key={i} transform={`translate(0 ${plane.y})`} opacity={plane.opacity}>
          <path
            d="M320 96 L540 190 L320 284 L100 190 Z"
            fill="url(#vg-emerald)"
            fillOpacity={0.22}
            stroke={i === 0 ? gold : emerald}
            strokeOpacity={i === 0 ? 0.65 : 0.35}
            strokeWidth={1.2}
          />
          {Array.from({ length: 6 }, (_, k) => {
            const t = (k + 1) / 7;
            return (
              <g key={k} opacity={0.5}>
                <line
                  x1={100 + (320 - 100) * t}
                  y1={190 + (96 - 190) * t}
                  x2={100 + (320 - 100) * t + 220}
                  y2={190 + (96 - 190) * t + 94}
                  stroke={emerald}
                  strokeOpacity={0.28}
                  strokeWidth={0.6}
                />
                <line
                  x1={100 + (320 - 100) * t}
                  y1={190 + (284 - 190) * t}
                  x2={100 + (320 - 100) * t + 220}
                  y2={190 + (284 - 190) * t - 94}
                  stroke={emerald}
                  strokeOpacity={0.28}
                  strokeWidth={0.6}
                />
              </g>
            );
          })}
        </g>
      ))}
      <circle cx={320} cy={96} r={6} fill={goldLight} />
      <circle cx={540} cy={190} r={4} fill={emerald} />
      <circle cx={100} cy={190} r={4} fill={emerald} />
    </g>
  );
}

function SecurityScene() {
  return (
    <g>
      {[64, 116, 168, 220].map((r, i) => (
        <circle
          key={r}
          cx={320}
          cy={240}
          r={r}
          fill="none"
          stroke={i % 2 === 0 ? gold : emerald}
          strokeOpacity={0.22 - i * 0.03}
          strokeWidth={1}
          strokeDasharray={i === 3 ? "2 10" : undefined}
        />
      ))}
      <polygon
        points="320,120 424,180 424,300 320,360 216,300 216,180"
        fill="none"
        stroke={emerald}
        strokeOpacity={0.3}
        strokeWidth={1.2}
      />
      <path
        d="M320 172 L388 198 V256 C388 300 356 330 320 346 C284 330 252 300 252 256 V198 Z"
        fill="url(#vg-emerald)"
        fillOpacity={0.18}
        stroke={gold}
        strokeOpacity={0.75}
        strokeWidth={1.4}
      />
      <path
        d="M292 250 L312 272 L352 226"
        fill="none"
        stroke={goldLight}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={320 + Math.cos(angle) * 220}
            cy={240 + Math.sin(angle) * 220}
            r={3}
            fill={i % 3 === 0 ? goldLight : emerald}
            opacity={0.7}
          />
        );
      })}
    </g>
  );
}

function CloudScene() {
  const arcs = [
    { d: "M-40 330 C 120 240 220 390 360 300 S 560 230 700 310", o: 0.55, w: 1.8 },
    { d: "M-40 290 C 130 200 230 350 370 260 S 570 190 710 270", o: 0.35, w: 1.3 },
    { d: "M-40 370 C 110 280 210 430 350 340 S 550 270 690 350", o: 0.3, w: 1.3 },
    { d: "M-40 250 C 140 160 240 310 380 220 S 580 150 720 230", o: 0.18, w: 1 },
  ];
  return (
    <g>
      {arcs.map((arc, i) => (
        <path key={i} d={arc.d} fill="none" stroke={i % 2 === 0 ? gold : emerald} strokeOpacity={arc.o} strokeWidth={arc.w} />
      ))}
      {[
        [120, 288],
        [360, 300],
        [560, 246],
        [230, 214],
        [470, 214],
        [320, 372],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={12} fill={gold} opacity={0.1} />
          <circle cx={x} cy={y} r={4} fill={i % 2 === 0 ? goldLight : emerald} />
        </g>
      ))}
    </g>
  );
}

function IntegrationScene() {
  const modules = [
    { x: 90, y: 120 },
    { x: 280, y: 150 },
    { x: 470, y: 120 },
    { x: 90, y: 330 },
    { x: 470, y: 330 },
  ];
  const center = { x: 320, y: 250 };
  return (
    <g>
      {modules.map((m, i) => (
        <line
          key={i}
          x1={center.x}
          y1={center.y}
          x2={m.x + 40}
          y2={m.y + 30}
          stroke={gold}
          strokeOpacity={0.2}
          strokeWidth={1}
        />
      ))}
      {modules.map((m, i) => (
        <g key={i}>
          <rect
            x={m.x}
            y={m.y}
            width={80}
            height={60}
            rx={12}
            fill="url(#vg-emerald)"
            fillOpacity={0.16}
            stroke={emerald}
            strokeOpacity={0.35}
          />
          <line x1={m.x + 20} y1={m.y + 24} x2={m.x + 60} y2={m.y + 24} stroke={gold} strokeOpacity={0.5} strokeWidth={1.4} />
          <line x1={m.x + 20} y1={m.y + 36} x2={m.x + 48} y2={m.y + 36} stroke={emerald} strokeOpacity={0.5} strokeWidth={1.2} />
        </g>
      ))}
      <rect
        x={center.x - 52}
        y={center.y - 40}
        width={104}
        height={80}
        rx={16}
        fill="#0E3B2C"
        stroke={gold}
        strokeOpacity={0.7}
        strokeWidth={1.4}
      />
      <circle cx={center.x} cy={center.y} r={16} fill="none" stroke={goldLight} strokeWidth={1.6} />
      <circle cx={center.x} cy={center.y} r={5} fill={goldLight} />
      {modules.map((m, i) => (
        <circle key={`d-${i}`} cx={m.x + 40} cy={m.y + 30} r={3} fill={goldLight} opacity={0.8} />
      ))}
    </g>
  );
}

function TeamScene() {
  const people = [
    { x: 190, y: 270, s: 1 },
    { x: 320, y: 225, s: 1.16 },
    { x: 450, y: 270, s: 1 },
    { x: 255, y: 350, s: 0.86 },
    { x: 385, y: 350, s: 0.86 },
  ];
  return (
    <g>
      <circle cx={320} cy={258} r={148} fill="none" stroke={gold} strokeOpacity={0.12} strokeWidth={1} />
      <circle cx={320} cy={258} r={104} fill="none" stroke={emerald} strokeOpacity={0.14} strokeWidth={1} />
      {people.slice(0, 3).map((person, index) => {
        const next = people[(index + 1) % 3];
        return (
          <line
            key={`l-${index}`}
            x1={person.x}
            y1={person.y - 52 * person.s}
            x2={next.x}
            y2={next.y - 52 * next.s}
            stroke={gold}
            strokeOpacity={0.22}
            strokeWidth={0.9}
          />
        );
      })}
      {people.map((person, index) => {
        const { x, y, s } = person;
        const featured = index === 1;
        return (
          <g key={index}>
            {featured ? <circle cx={x} cy={y - 4} r={62 * s} fill={gold} opacity={0.08} /> : null}
            <circle
              cx={x}
              cy={y - 40 * s}
              r={16 * s}
              fill={featured ? goldLight : emerald}
              fillOpacity={featured ? 0.95 : 0.7}
              stroke={featured ? goldLight : emerald}
              strokeOpacity={0.7}
              strokeWidth={1}
            />
            <rect
              x={x - 27 * s}
              y={y - 16 * s}
              width={54 * s}
              height={64 * s}
              rx={25 * s}
              fill={featured ? "url(#vg-gold)" : "url(#vg-emerald)"}
              fillOpacity={featured ? 0.9 : 0.5}
              stroke={featured ? gold : emerald}
              strokeOpacity={featured ? 0.8 : 0.4}
              strokeWidth={1.1}
            />
            <line
              x1={x - 14 * s}
              y1={y + 14 * s}
              x2={x + 14 * s}
              y2={y + 14 * s}
              stroke={featured ? "#061810" : emerald}
              strokeOpacity={featured ? 0.45 : 0.5}
              strokeWidth={1.2}
            />
          </g>
        );
      })}
      {[
        [92, 128],
        [548, 138],
        [78, 360],
        [562, 372],
      ].map(([x, y], index) => (
        <circle key={index} cx={x} cy={y} r={index % 2 === 0 ? 5 : 3.5} fill={index % 2 === 0 ? goldLight : emerald} opacity={0.8} />
      ))}
    </g>
  );
}

function GrowthScene() {
  const bars = [
    { x: 130, h: 86 },
    { x: 202, h: 130 },
    { x: 274, h: 112 },
    { x: 346, h: 186 },
    { x: 418, h: 236 },
    { x: 490, h: 292 },
  ];
  const base = 372;
  const points = bars.map((bar) => `${bar.x + 17},${base - bar.h - 18}`).join(" ");
  return (
    <g>
      {[372, 312, 252, 192, 132].map((y) => (
        <line key={y} x1={92} y1={y} x2={556} y2={y} stroke="#ffffff" strokeOpacity={0.06} strokeWidth={1} />
      ))}
      <circle cx={500} cy={110} r={120} fill={gold} opacity={0.06} />
      {bars.map((bar, index) => (
        <g key={bar.x}>
          <rect
            x={bar.x}
            y={base - bar.h}
            width={34}
            height={bar.h}
            rx={8}
            fill={index === bars.length - 1 ? "url(#vg-gold)" : "url(#vg-emerald)"}
            fillOpacity={index === bars.length - 1 ? 0.95 : 0.4 + index * 0.07}
            stroke={index === bars.length - 1 ? goldLight : emerald}
            strokeOpacity={index === bars.length - 1 ? 0.9 : 0.28}
            strokeWidth={1}
          />
          <line
            x1={bar.x + 17}
            y1={base - bar.h + 16}
            x2={bar.x + 17}
            y2={base - 14}
            stroke={index === bars.length - 1 ? "#061810" : emerald}
            strokeOpacity={0.28}
            strokeWidth={1}
          />
        </g>
      ))}
      <polyline points={points} fill="none" stroke={goldLight} strokeOpacity={0.9} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      {bars.map((bar) => (
        <g key={`p-${bar.x}`}>
          <circle cx={bar.x + 17} cy={base - bar.h - 18} r={10} fill={gold} opacity={0.14} />
          <circle cx={bar.x + 17} cy={base - bar.h - 18} r={4} fill={goldLight} />
        </g>
      ))}
      <line x1={92} y1={base} x2={556} y2={base} stroke={gold} strokeOpacity={0.35} strokeWidth={1.2} />
      <path d="M92 414 H556" stroke={emerald} strokeOpacity={0.18} strokeWidth={1} strokeDasharray="2 8" />
    </g>
  );
}

function GlobeScene() {
  const nodes = [
    [250, 148],
    [388, 176],
    [212, 232],
    [430, 252],
    [286, 310],
    [356, 336],
    [320, 120],
    [320, 360],
  ];
  return (
    <g>
      <circle cx={320} cy={240} r={150} fill="url(#vg-emerald)" fillOpacity={0.12} stroke={gold} strokeOpacity={0.45} strokeWidth={1.2} />
      {[58, 104, 150].map((rx, index) => (
        <ellipse
          key={`lon-${rx}`}
          cx={320}
          cy={240}
          rx={rx}
          ry={150}
          fill="none"
          stroke={index === 2 ? gold : emerald}
          strokeOpacity={index === 2 ? 0.35 : 0.2}
          strokeWidth={1}
        />
      ))}
      {[52, 96, 140].map((ry, index) => (
        <ellipse
          key={`lat-${ry}`}
          cx={320}
          cy={240}
          rx={150}
          ry={ry}
          fill="none"
          stroke={index === 1 ? gold : emerald}
          strokeOpacity={index === 1 ? 0.3 : 0.16}
          strokeWidth={1}
        />
      ))}
      <ellipse cx={320} cy={240} rx={150} ry={150} fill="none" stroke={gold} strokeOpacity={0.3} strokeWidth={1} />
      {nodes.map(([x, y], index) => (
        <g key={index}>
          <circle cx={x} cy={y} r={index % 3 === 0 ? 9 : 6} fill={gold} opacity={0.12} />
          <circle cx={x} cy={y} r={index % 3 === 0 ? 4 : 2.8} fill={index % 3 === 0 ? goldLight : emerald} />
        </g>
      ))}
      <path d="M250 148 C 300 98 400 112 430 252" fill="none" stroke={goldLight} strokeOpacity={0.55} strokeWidth={1.3} strokeDasharray="3 6" />
      <path d="M212 232 C 240 330 330 372 356 336" fill="none" stroke={emerald} strokeOpacity={0.5} strokeWidth={1.2} strokeDasharray="3 6" />
      <circle cx={320} cy={240} r={64} fill="none" stroke={gold} strokeOpacity={0.1} strokeWidth={1} />
    </g>
  );
}

function DataScene() {
  const layers = [
    { y: 176, label: 0.9 },
    { y: 226, label: 0.65 },
    { y: 276, label: 0.42 },
  ];
  return (
    <g>
      {layers.map((layer, index) => (
        <g key={layer.y} opacity={layer.label}>
          <rect x={104} y={layer.y} width={156} height={36} rx={12} fill="url(#vg-emerald)" fillOpacity={0.22} stroke={emerald} strokeOpacity={0.4} strokeWidth={1} />
          <ellipse cx={104} cy={layer.y + 18} rx={10} ry={18} fill={emerald} fillOpacity={0.28} stroke={emerald} strokeOpacity={0.4} strokeWidth={1} />
          <circle cx={136} cy={layer.y + 18} r={3} fill={goldLight} />
          <line x1={152} y1={layer.y + 18} x2={232} y2={layer.y + 18} stroke={gold} strokeOpacity={0.35} strokeWidth={1.2} />
          {index < layers.length - 1 ? (
            <line x1={182} y1={layer.y + 36} x2={182} y2={layers[index + 1].y} stroke={emerald} strokeOpacity={0.3} strokeWidth={1.2} />
          ) : null}
        </g>
      ))}
      <path d="M262 194 C 300 194 300 208 336 208" fill="none" stroke={gold} strokeOpacity={0.5} strokeWidth={1.2} />
      <path d="M262 244 C 300 244 300 250 336 250" fill="none" stroke={emerald} strokeOpacity={0.5} strokeWidth={1.2} />
      <path d="M262 294 C 300 294 300 292 336 292" fill="none" stroke={gold} strokeOpacity={0.3} strokeWidth={1.2} />
      <rect x={338} y={158} width={190} height={164} rx={16} fill="#0E3B2C" fillOpacity={0.7} stroke={gold} strokeOpacity={0.4} strokeWidth={1.2} />
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <line x1={360} y1={190 + row * 30} x2={506} y2={190 + row * 30} stroke="#ffffff" strokeOpacity={0.07} strokeWidth={1} />
          <circle cx={366} cy={182 + row * 30} r={2.5} fill={row === 0 ? goldLight : emerald} opacity={0.8} />
          <rect x={378} y={178 + row * 30} width={60 + row * 18} height={6} rx={3} fill={row === 0 ? gold : emerald} fillOpacity={row === 0 ? 0.7 : 0.35} />
        </g>
      ))}
      {[0, 1, 2].map((bar) => (
        <rect key={bar} x={452 + bar * 18} y={276 - bar * 16} width={10} height={26 + bar * 16} rx={4} fill={bar === 2 ? goldLight : emerald} fillOpacity={bar === 2 ? 0.9 : 0.5} />
      ))}
      <circle cx={530} cy={172} r={44} fill={gold} opacity={0.07} />
    </g>
  );
}

const scenes: Record<VisualVariant, () => React.JSX.Element> = {
  staffing: StaffingScene,
  software: SoftwareScene,
  ai: AiScene,
  security: SecurityScene,
  cloud: CloudScene,
  integration: IntegrationScene,
  team: TeamScene,
  growth: GrowthScene,
  globe: GlobeScene,
  data: DataScene,
};

export function TechVisual({
  variant,
  className,
  label,
}: {
  variant: VisualVariant | string;
  className?: string;
  label?: string;
}) {
  const Scene = scenes[(variant as VisualVariant) in scenes ? (variant as VisualVariant) : "software"];
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.75rem] bg-forest-900 ring-1 ring-forest-800/60",
        className,
      )}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <svg viewBox="0 0 640 480" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="vg-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0E3B2C" />
            <stop offset="1" stopColor="#061810" />
          </linearGradient>
          <radialGradient id="vg-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={gold} stopOpacity="0.3" />
            <stop offset="1" stopColor={gold} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="vg-glow2" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor={emerald} stopOpacity="0.22" />
            <stop offset="1" stopColor={emerald} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="vg-emerald" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={emerald} />
            <stop offset="1" stopColor="#14503A" />
          </linearGradient>
          <linearGradient id="vg-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={goldLight} />
            <stop offset="1" stopColor={gold} />
          </linearGradient>
          <pattern id="vg-grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M44 0H0V44" fill="none" stroke="#ffffff" strokeOpacity="0.045" />
          </pattern>
        </defs>
        <rect width="640" height="480" fill="url(#vg-bg)" />
        <rect width="640" height="480" fill="url(#vg-grid)" />
        <circle cx="530" cy="70" r="260" fill="url(#vg-glow)" />
        <circle cx="70" cy="430" r="240" fill="url(#vg-glow2)" />
        <Scene />
      </svg>
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10" />
    </div>
  );
}
