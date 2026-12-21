"use client";

import { hexToRgba } from "@/lib/utils";

export function VerticalLeadFlow({
  name,
  color,
  sources,
  validationLabel = "Validation Gate",
}: {
  name: string;
  color: string;
  sources: string[];
  validationLabel?: string;
}) {
  const shownSources = sources.slice(0, 3);

  return (
    <div
      className="overflow-hidden rounded-3xl border bg-white p-4 shadow-[0_20px_50px_-24px_rgba(11,27,63,0.2)] sm:p-6"
      style={{ borderColor: hexToRgba(color, 0.28) }}
    >
      <svg
        viewBox="0 0 640 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Animated lead flow diagram for ${name}`}
        className="h-auto w-full rounded-2xl bg-[#F8FAFC]"
      >
        <defs>
          <filter id={`vlf-glow-${name.replace(/\W/g, "")}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <pattern id="vlf-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#E2E8F0" strokeWidth="0.7" />
        </pattern>
        <rect width="640" height="280" fill="url(#vlf-grid)" />

        {/* Connectors: Sources -> Validation */}
        {shownSources.map((_, idx) => {
          const y = 62 + idx * 78;
          return (
            <g key={idx}>
              <path d={`M196 ${y} C232 ${y}, 230 140, 260 140`} stroke="#CBD5E1" strokeWidth="2.5" />
              <path
                d={`M196 ${y} C232 ${y}, 230 140, 260 140`}
                stroke={color}
                strokeWidth="3.5"
                strokeLinecap="round"
                className="svg-flow-dash"
              />
            </g>
          );
        })}

        {/* Connector: Validation -> Buyer CRM */}
        <path d="M388 140 L448 140" stroke="#CBD5E1" strokeWidth="3" />
        <path
          d="M388 140 L448 140"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          className="svg-flow-dash"
        />
        <path
          d="M440 132 L450 140 L440 148"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Source Pills */}
        {shownSources.map((src, idx) => {
          const y = 36 + idx * 78;
          return (
            <g key={src}>
              <rect
                x="24"
                y={y}
                width="172"
                height="52"
                rx="14"
                fill="#FFFFFF"
                stroke={hexToRgba(color, 0.35)}
                strokeWidth="1.5"
              />
              <circle cx="48" cy={y + 26} r="7" fill={color} />
              <text
                x="65"
                y={y + 30}
                fill="#0B1B3F"
                fontFamily="system-ui, sans-serif"
                fontSize="11.5"
                fontWeight="700"
              >
                {src.length > 20 ? `${src.slice(0, 19)}…` : src}
              </text>
            </g>
          );
        })}

        {/* Center Validation Gate */}
        <g>
          <rect x="260" y="72" width="128" height="136" rx="22" fill="#0B1B3F" />
          <rect
            x="260"
            y="72"
            width="128"
            height="136"
            rx="22"
            stroke={color}
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <circle cx="324" cy="116" r="22" fill={hexToRgba(color, 0.25)} />
          <path
            d="M315 116 L322 123 L334 109"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="324"
            y="162"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, sans-serif"
            fontSize="11.5"
            fontWeight="700"
          >
            {validationLabel}
          </text>
          <text
            x="324"
            y="180"
            textAnchor="middle"
            fill="#CBD5E1"
            fontFamily="system-ui, sans-serif"
            fontSize="9.5"
          >
            Consent • Geo • Dedupe
          </text>
        </g>

        {/* Right: Advertiser CRM */}
        <g>
          <rect
            x="452"
            y="72"
            width="164"
            height="136"
            rx="22"
            fill="#FFFFFF"
            stroke={color}
            strokeWidth="2"
          />
          <rect x="472" y="96" width="124" height="22" rx="7" fill={hexToRgba(color, 0.14)} />
          <rect x="484" y="104" width="66" height="6" rx="3" fill={color} />
          <rect x="472" y="128" width="124" height="16" rx="5" fill="#F1F5F9" />
          <text
            x="534"
            y="170"
            textAnchor="middle"
            fill="#0B1B3F"
            fontFamily="system-ui, sans-serif"
            fontSize="12.5"
            fontWeight="800"
          >
            Your CRM / API
          </text>
          <text
            x="534"
            y="188"
            textAnchor="middle"
            fill={color}
            fontFamily="system-ui, sans-serif"
            fontSize="10"
            fontWeight="700"
          >
            Real-Time Match
          </text>
        </g>
      </svg>
    </div>
  );
}
