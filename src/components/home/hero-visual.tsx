import Image from "next/image";

/**
 * Static right-side visual for the Home page hero:
 * - Zero animations (no float, tilt, zoom, shine, pulse, or scroll effects)
 * - Soft radial orange glow behind the photo blending smoothly into #0E0E10
 * - Large thin orange outline of the Converz Media C-arrow logo icon (~12% opacity)
 * - Two small orange dot grids (top-right & bottom-left, ~25% opacity, edge-faded)
 * - 3 thin orange parallel lines matching the slanted frame angle
 * - Offset secondary slanted outline (18px right & down, 40% opacity)
 * - Crisp, even SVG slanted border over the static team photo
 */
export function HomeHeroVisual() {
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

      {/* 3 thin orange lines matching the exact angle of the slanted sides (54/420 slope) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 640 460"
        fill="none"
        className="pointer-events-none absolute -inset-x-6 -inset-y-4 hidden h-[calc(100%+2rem)] w-[calc(100%+3rem)] lg:block"
      >
        <line x1="68" y1="0" x2="10" y2="460" stroke="#F07A1A" strokeOpacity="0.24" strokeWidth="1" />
        <line x1="56" y1="0" x2="-2" y2="460" stroke="#F07A1A" strokeOpacity="0.14" strokeWidth="1" />
        <line x1="636" y1="0" x2="578" y2="460" stroke="#F07A1A" strokeOpacity="0.22" strokeWidth="1" />
      </svg>

      {/* Main slanted photo wrapper with soft orange drop shadow */}
      <div
        className="relative"
        style={{
          filter: "drop-shadow(0 26px 46px rgba(240, 122, 26, 0.2))",
        }}
      >
        {/* Secondary slanted outline shifted 18px right and 18px down (thin orange, 40% opacity) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 420"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full translate-x-[12px] translate-y-[12px] sm:translate-x-[18px] sm:translate-y-[18px]"
        >
          <polygon
            points="54,1 599,1 546,419 1,419"
            stroke="#F07A1A"
            strokeOpacity="0.4"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
        </svg>

        {/* Static slanted photo container */}
        <div
          className="relative h-[240px] w-full overflow-hidden bg-[#17171A] sm:h-[340px] lg:h-[400px]"
          style={{
            clipPath: "polygon(9% 0%, 100% 0%, 91% 100%, 0% 100%)",
          }}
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

        {/* Even, thin orange SVG border tracing the exact same slanted polygon */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 420"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <polygon
            points="54,1 599,1 546,419 1,419"
            stroke="#F07A1A"
            strokeOpacity="0.85"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
