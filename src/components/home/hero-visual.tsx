import Image from "next/image";

/**
 * Static right-side visual for the Home page hero:
 * - Modern asymmetric rounded frame (soft leaf/editorial silhouette: large top-left & bottom-right curves)
 * - Zero animations (no float, tilt, zoom, shine, pulse, or scroll effects)
 * - Large thin orange outline of the Converz Media C-arrow logo icon (~12% opacity) behind the photo
 * - Two small orange dot grids (top-right & bottom-left, ~25% opacity, edge-faded)
 * - 3 thin subtle orange accent lines matching the frame geometry
 * - Offset secondary outline shifted 18px right & down (12px on mobile), thin orange, 40% opacity
 * - Crisp, even 1.5px orange border + soft orange shadow underneath
 */
export function HomeHeroVisual() {
  const frameRadius =
    "rounded-tr-[24px] rounded-bl-[24px] rounded-tl-[72px] rounded-br-[72px] sm:rounded-tl-[96px] sm:rounded-br-[96px]";

  return (
    <div className="relative mx-auto w-full max-w-[600px] pb-6 pr-5 pt-4 sm:pb-8 sm:pr-7 sm:pt-6">
      {/* Large, thin outline of the logo icon (half C + sharp arrow) behind the photo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 512 512"
        fill="none"
        className="pointer-events-none absolute -left-20 -top-16 hidden h-[390px] w-[390px] lg:block"
      >
        {/* Half-C open ring traced from content/media/logo-icon-orange.png */}
        <path
          d="M 339.1 114.6 A 185 185 0 1 0 421.8 317.8 L 352.9 294.6 A 112 112 0 1 1 289.2 169.3 Z"
          stroke="#F07A1A"
          strokeOpacity="0.12"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Sharp arrow shooting up-right */}
        <path
          d="M 194.5 339.2 L 376.8 115.6 L 335.4 87.2 L 466.5 62.2 L 440.1 185.8 L 414.2 153.4 Z"
          stroke="#F07A1A"
          strokeOpacity="0.12"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* Small orange dot grid — top-right corner (~25% opacity, faded at edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-2 h-24 w-28 sm:h-28 sm:w-36"
        style={{
          backgroundImage: "radial-gradient(rgba(240,122,26,0.28) 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
          maskImage: "radial-gradient(ellipse at 65% 35%, black 30%, transparent 76%)",
          WebkitMaskImage: "radial-gradient(ellipse at 65% 35%, black 30%, transparent 76%)",
        }}
      />

      {/* Small orange dot grid — bottom-left corner (~25% opacity, faded at edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 -left-2 h-24 w-28 sm:h-28 sm:w-36"
        style={{
          backgroundImage: "radial-gradient(rgba(240,122,26,0.28) 1.5px, transparent 1.5px)",
          backgroundSize: "12px 12px",
          maskImage: "radial-gradient(ellipse at 35% 65%, black 30%, transparent 76%)",
          WebkitMaskImage: "radial-gradient(ellipse at 35% 65%, black 30%, transparent 76%)",
        }}
      />

      {/* 3 thin orange vertical-edge accent lines aligned with the frame */}
      <svg
        aria-hidden="true"
        viewBox="0 0 640 460"
        fill="none"
        className="pointer-events-none absolute -inset-x-5 -inset-y-4 hidden h-[calc(100%+2rem)] w-[calc(100%+2.5rem)] lg:block"
      >
        <line x1="12" y1="88" x2="12" y2="420" stroke="#F07A1A" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="2" y1="124" x2="2" y2="440" stroke="#F07A1A" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="632" y1="24" x2="632" y2="332" stroke="#F07A1A" strokeOpacity="0.2" strokeWidth="1" />
      </svg>

      {/* Main photo wrapper with soft orange drop shadow */}
      <div
        className="relative"
        style={{
          filter: "drop-shadow(0 26px 46px rgba(240, 122, 26, 0.2))",
        }}
      >
        {/* Secondary outline behind it, shifted 18px right & down (12px on mobile), 40% opacity */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 translate-x-[12px] translate-y-[12px] border border-[#F07A1A]/40 sm:translate-x-[18px] sm:translate-y-[18px] ${frameRadius}`}
        />

        {/* Static asymmetric rounded photo frame with crisp, even 1.5px orange border */}
        <div
          className={`relative h-[240px] w-full overflow-hidden border-[1.5px] border-[#F07A1A]/85 bg-[#17171A] sm:h-[340px] lg:h-[400px] ${frameRadius}`}
        >
          <Image
            src="/media/home-hero.webp"
            alt="Converz Media team collaborating under the glowing orange office logo"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </div>
  );
}
