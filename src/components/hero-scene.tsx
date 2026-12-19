"use client";

import { weddingConfig } from "@/config/weddingConfig";

export function HeroScene() {
  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#f4e6d4]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={weddingConfig.assets.hero}
        alt=""
        className="h-[100dvh] w-full object-cover"
      />

      <span
        className="pointer-events-none m-0"
        style={{
          position: "absolute",
          top: "23.5%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontFamily: "var(--font-script-family), 'Great Vibes', var(--font-playfair-family), 'Playfair Display', Georgia, serif",
          fontStyle: "italic",
          fontSize: "clamp(48px, 13vw, 66px)",
          fontWeight: 600,
          color: "#6E1D2A",
          letterSpacing: "0.06em",
          textShadow: "0 1px 10px rgba(255, 236, 210, 0.95)",
        }}
      >
        {weddingConfig.groomInitial} & {weddingConfig.brideInitial}
      </span>

      <p
        className="font-padauk pointer-events-none m-0 max-w-[88%] text-center text-[0.92rem] leading-relaxed text-[#7A202E] sm:text-base"
        style={{
          position: "absolute",
          top: "38.6%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textShadow: "0 1px 8px rgba(255, 244, 226, 0.95)",
          whiteSpace: "nowrap",
        }}
      >
        {weddingConfig.event.heroDateLine.my}
      </p>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={weddingConfig.assets.coupleCutout}
        alt={`${weddingConfig.groomName} & ${weddingConfig.brideName}`}
        style={{
          position: "absolute",
          bottom: "5.5%",
          left: "50%",
          width: "78%",
          transform: "translateX(-50%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
