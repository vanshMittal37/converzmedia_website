"use client";

export function VerticalLeadFlow({
  name,
  sources,
  validationLabel = "Validation Gate",
}: {
  name: string;
  color?: string;
  sources: string[];
  validationLabel?: string;
}) {
  const shownSources = sources.slice(0, 3);

  return (
    <div className="overflow-hidden rounded-3xl border border-[#E7DDD1] bg-white p-4 shadow-[0_20px_50px_-24px_rgba(14,14,16,0.16)] sm:p-6">
      <svg
        viewBox="0 0 640 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Animated lead flow diagram for ${name}`}
        className="h-auto w-full rounded-2xl bg-[#F5ECE1]/60"
      >
        <pattern id="vlf-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#FDE6D0" strokeWidth="0.7" />
        </pattern>
        <rect width="640" height="280" fill="url(#vlf-grid)" />

        {/* Connectors: Sources -> Validation */}
        {shownSources.map((_, idx) => {
          const y = 62 + idx * 78;
          return (
            <g key={idx}>
              <path d={`M196 ${y} C232 ${y}, 230 140, 260 140`} stroke="#FDE6D0" strokeWidth="2.5" />
              <path
                d={`M196 ${y} C232 ${y}, 230 140, 260 140`}
                stroke="#F07A1A"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="svg-flow-dash"
              />
            </g>
          );
        })}

        {/* Connector: Validation -> Buyer CRM */}
        <path d="M388 140 L448 140" stroke="#FDE6D0" strokeWidth="3" />
        <path
          d="M388 140 L448 140"
          stroke="#F07A1A"
          strokeWidth="4"
          strokeLinecap="round"
          className="svg-flow-dash"
        />
        <path
          d="M440 132 L450 140 L440 148"
          stroke="#F07A1A"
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
                stroke="#FDE6D0"
                strokeWidth="1.5"
              />
              <circle cx="48" cy={y + 26} r="7" fill="#F07A1A" />
              <text
                x="65"
                y={y + 30}
                fill="#17171A"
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
          <rect x="260" y="72" width="128" height="136" rx="22" fill="#0E0E10" />
          <rect
            x="260"
            y="72"
            width="128"
            height="136"
            rx="22"
            stroke="#F07A1A"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <circle cx="324" cy="116" r="22" fill="#F07A1A" fillOpacity="0.28" />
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
            fill="#FDE6D0"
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
            stroke="#F07A1A"
            strokeWidth="2"
          />
          <rect x="472" y="96" width="124" height="22" rx="7" fill="#FDE6D0" />
          <rect x="484" y="104" width="66" height="6" rx="3" fill="#F07A1A" />
          <rect x="472" y="128" width="124" height="16" rx="5" fill="#F5ECE1" />
          <text
            x="534"
            y="170"
            textAnchor="middle"
            fill="#17171A"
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
            fill="#F07A1A"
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
