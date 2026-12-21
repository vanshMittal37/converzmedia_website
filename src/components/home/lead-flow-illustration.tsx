import type { HomePageContent } from "@/lib/schemas";

export function LeadFlowIllustration({
  diagram,
}: {
  diagram: HomePageContent["hero"]["diagram"];
}) {
  const sourceColors = ["#2563EB", "#38BDF8", "#06B6D4", "#6366F1"];

  return (
    <div className="relative rounded-3xl border border-[#E2E8F0] bg-white/90 p-3 shadow-[0_24px_60px_-24px_rgba(11,27,63,0.18)] backdrop-blur-sm">
      <svg
        viewBox="0 0 600 430"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Animated lead flow from traffic sources through validation shield to advertiser CRM"
        className="h-auto w-full rounded-2xl bg-[#F8FAFC]"
      >
        <defs>
          <linearGradient id="lf-brand" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#2563EB" />
            <stop offset="0.55" stopColor="#06B6D4" />
            <stop offset="1" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="lf-shield" x1="250" y1="120" x2="360" y2="300" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0B1B3F" />
            <stop offset="1" stopColor="#1E3A8A" />
          </linearGradient>
          <filter id="lf-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle grid background */}
        <pattern id="lf-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
        </pattern>
        <rect width="600" height="430" fill="url(#lf-grid)" />

        {/* Ambient glow orbs */}
        <circle cx="300" cy="215" r="110" fill="#38BDF8" fillOpacity="0.1" />
        <circle cx="505" cy="215" r="85" fill="#2563EB" fillOpacity="0.08" />

        {/* Base connecting paths: Sources -> Shield */}
        <path d="M174 96 C215 96, 210 215, 246 215" stroke="#CBD5E1" strokeWidth="2.5" />
        <path d="M174 176 C210 176, 210 215, 246 215" stroke="#CBD5E1" strokeWidth="2.5" />
        <path d="M174 256 C210 256, 210 215, 246 215" stroke="#CBD5E1" strokeWidth="2.5" />
        <path d="M174 336 C215 336, 210 215, 246 215" stroke="#CBD5E1" strokeWidth="2.5" />

        {/* Animated glowing dashes: Sources -> Shield */}
        <path
          d="M174 96 C215 96, 210 215, 246 215"
          stroke="#2563EB"
          strokeWidth="3"
          strokeLinecap="round"
          filter="url(#lf-glow)"
          className="svg-flow-dash"
        />
        <path
          d="M174 176 C210 176, 210 215, 246 215"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeLinecap="round"
          filter="url(#lf-glow)"
          className="svg-flow-dash"
        />
        <path
          d="M174 256 C210 256, 210 215, 246 215"
          stroke="#06B6D4"
          strokeWidth="3"
          strokeLinecap="round"
          filter="url(#lf-glow)"
          className="svg-flow-dash"
        />
        <path
          d="M174 336 C215 336, 210 215, 246 215"
          stroke="#6366F1"
          strokeWidth="3"
          strokeLinecap="round"
          filter="url(#lf-glow)"
          className="svg-flow-dash"
        />

        {/* Shield -> Advertiser CRM */}
        <path d="M358 215 L428 215" stroke="#CBD5E1" strokeWidth="3" />
        <path
          d="M358 215 L428 215"
          stroke="url(#lf-brand)"
          strokeWidth="4"
          strokeLinecap="round"
          filter="url(#lf-glow)"
          className="svg-flow-dash"
        />
        <path
          d="M420 207 L430 215 L420 223"
          stroke="#06B6D4"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Section Label: Traffic Sources */}
        <text
          x="32"
          y="42"
          fill="#64748B"
          fontFamily="system-ui, sans-serif"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1"
        >
          {diagram.trafficLabel.toUpperCase()}
        </text>

        {/* Source Nodes */}
        {diagram.sources.slice(0, 4).map((label, idx) => {
          const y = 66 + idx * 80;
          const color = sourceColors[idx] ?? "#2563EB";
          return (
            <g key={label}>
              <rect
                x="28"
                y={y}
                width="146"
                height="58"
                rx="14"
                fill="#FFFFFF"
                stroke="#E2E8F0"
                strokeWidth="1.5"
              />
              <circle cx="54" cy={y + 29} r="14" fill={color} fillOpacity="0.14" />
              <circle cx="54" cy={y + 29} r="6" fill={color} />
              <text
                x="78"
                y={y + 34}
                fill="#0B1B3F"
                fontFamily="system-ui, sans-serif"
                fontSize="12.5"
                fontWeight="700"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Center: Validation Shield */}
        <g>
          <rect
            x="244"
            y="126"
            width="116"
            height="178"
            rx="22"
            fill="url(#lf-shield)"
            stroke="#38BDF8"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <path
            d="M302 156 L326 166 V185 C326 202 315 215 302 221 C289 215 278 202 278 185 V166 L302 156 Z"
            fill="#2563EB"
            fillOpacity="0.28"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M293 188 L299 194 L312 181"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="302"
            y="252"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, sans-serif"
            fontSize="11.5"
            fontWeight="700"
          >
            {diagram.shieldLabel}
          </text>
          <text
            x="302"
            y="272"
            textAnchor="middle"
            fill="#7DD3FC"
            fontFamily="system-ui, sans-serif"
            fontSize="9.5"
            fontWeight="600"
          >
            {diagram.shieldSublabel}
          </text>
        </g>

        {/* Right: Advertiser CRM */}
        <g>
          <rect
            x="430"
            y="126"
            width="142"
            height="178"
            rx="22"
            fill="#FFFFFF"
            stroke="#BFDBFE"
            strokeWidth="2"
          />
          <rect x="448" y="148" width="106" height="30" rx="8" fill="#EFF6FF" />
          <circle cx="464" cy="163" r="4.5" fill="#10B981" />
          <rect x="476" y="160" width="60" height="6" rx="3" fill="#93C5FD" />

          <rect x="448" y="188" width="106" height="22" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="458" y="196" width="52" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="520" y="196" width="24" height="5" rx="2.5" fill="#10B981" />

          <rect x="448" y="218" width="106" height="22" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="458" y="226" width="64" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="528" y="226" width="16" height="5" rx="2.5" fill="#2563EB" />

          <text
            x="501"
            y="264"
            textAnchor="middle"
            fill="#0B1B3F"
            fontFamily="system-ui, sans-serif"
            fontSize="12"
            fontWeight="800"
          >
            {diagram.crmLabel}
          </text>
          <text
            x="501"
            y="282"
            textAnchor="middle"
            fill="#2563EB"
            fontFamily="system-ui, sans-serif"
            fontSize="10"
            fontWeight="600"
          >
            {diagram.crmSublabel}
          </text>
        </g>

        {/* Bottom Caption Bar */}
        <rect x="28" y="388" width="544" height="26" rx="13" fill="#EFF6FF" />
        <text
          x="300"
          y="405"
          textAnchor="middle"
          fill="#1E3A8A"
          fontFamily="system-ui, sans-serif"
          fontSize="10.5"
          fontWeight="600"
        >
          Primary Model: Cost Per Lead (CPL)  •  US Validated Delivery Pipeline
        </text>
      </svg>
    </div>
  );
}
