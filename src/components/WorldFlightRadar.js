import React from "react";

const HUBS = [
  { id: "NYC", x: 255, y: 175, label: "NYC", dx: -16, dy: -10 },
  { id: "GRU", x: 350, y: 365, label: "GRU", dx: 10, dy: 14 },
  { id: "PAR", x: 482, y: 155, label: "PAR", dx: -18, dy: -10 },
  { id: "BER", x: 518, y: 138, label: "BER", dx: 8, dy: -10 },
  { id: "MIL", x: 506, y: 175, label: "MIL", dx: -16, dy: 16 },
  { id: "IST", x: 572, y: 192, label: "IST", dx: 10, dy: 4, primary: true },
  { id: "SEL", x: 820, y: 185, label: "SEL", dx: -14, dy: -12 },
  { id: "TYO", x: 868, y: 196, label: "TYO", dx: 10, dy: 12 },
];

const ROUTES = [
  { id: "ist-tyo", d: "M 572 192 Q 720 82 868 196", color: "#E5B44A", dur: "4.6s", delay: "0s" },
  { id: "ist-nyc", d: "M 572 192 Q 410 70 255 175", color: "#60A5FA", dur: "5.2s", delay: "0.7s" },
  { id: "par-gru", d: "M 482 155 Q 375 235 350 365", color: "#2E6BFF", dur: "4.9s", delay: "1.4s" },
  { id: "ber-sel", d: "M 518 138 Q 675 68 820 185", color: "#10B981", dur: "5.5s", delay: "2.1s" },
  { id: "mil-nyc", d: "M 506 175 Q 380 112 255 175", color: "#60A5FA", dur: "4.4s", delay: "2.8s" },
  { id: "ist-gru", d: "M 572 192 Q 470 315 350 365", color: "#E5B44A", dur: "5.8s", delay: "1.9s" },
];

const WorldFlightRadar = ({ className = "" }) => {
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`} aria-hidden="true">
      {/* Subtle world map silhouette */}
      <div
        className="mask-world-map absolute inset-0 bg-brandBlue/25 opacity-60"
        style={{
          WebkitMaskImage: "url('/assets/world-map.png')",
          maskImage: "url('/assets/world-map.png')",
        }}
      />

      {/* Animated SVG flight arcs & pulsing city hubs */}
      <svg
        viewBox="0 0 1000 500"
        className="w-full h-full relative z-10"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="hubGlowGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E5B44A" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E5B44A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hubGlowBlue" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#2E6BFF" stopOpacity="0" />
          </radialGradient>
          <filter id="arcBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Flight routes */}
        {ROUTES.map((route) => (
          <g key={route.id}>
            <path
              id={`route-${route.id}`}
              d={route.d}
              fill="none"
              stroke={route.color}
              strokeWidth="1.25"
              strokeOpacity="0.32"
              strokeDasharray="4 5"
              className="flight-arc-dash"
            />
            <circle r="3" fill={route.color} filter="url(#arcBlur)">
              <animateMotion
                dur={route.dur}
                begin={route.delay}
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href={`#route-${route.id}`} />
              </animateMotion>
            </circle>
          </g>
        ))}

        {/* Pulsing hubs */}
        {HUBS.map((hub, idx) => (
          <g key={hub.id}>
            <circle
              cx={hub.x}
              cy={hub.y}
              r={hub.primary ? 7 : 5}
              fill="none"
              stroke={hub.primary ? "#E5B44A" : "#60A5FA"}
              strokeWidth="1.2"
              className="radar-ping"
              style={{ animationDelay: `${idx * 0.35}s` }}
            />
            <circle
              cx={hub.x}
              cy={hub.y}
              r={hub.primary ? 12 : 9}
              fill={hub.primary ? "url(#hubGlowGold)" : "url(#hubGlowBlue)"}
              opacity="0.45"
            />
            <circle
              cx={hub.x}
              cy={hub.y}
              r={hub.primary ? 3.5 : 2.6}
              fill={hub.primary ? "#E5B44A" : "#60A5FA"}
            />
            <text
              x={hub.x + hub.dx}
              y={hub.y + hub.dy}
              fill={hub.primary ? "#E5B44A" : "#9BB8F8"}
              fontSize="10"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              opacity="0.72"
            >
              {hub.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export default WorldFlightRadar;
