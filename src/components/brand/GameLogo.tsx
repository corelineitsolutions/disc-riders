import Image from "next/image";
import { siteConfig } from "@/config/site";

interface GameLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

export function GameLogo({ size = "md", showTagline = false }: GameLogoProps) {
  const iconDim = size === "sm" ? 32 : size === "lg" ? 48 : 38;

  if (siteConfig.game.assets.logoSrc) {
    return (
      <span className="inline-flex items-center gap-3">
        <Image
          src={siteConfig.game.assets.logoSrc}
          alt={`${siteConfig.game.name} official logo`}
          width={iconDim * 3}
          height={iconDim}
          className="h-9 w-auto object-contain"
          priority
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 group">
      <span
        className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#00D4FF]/20 via-[#111827] to-[#FF6B00]/20 p-1.5 border border-white/15 shadow-[0_0_20px_rgba(0,212,255,0.2)] transition-transform duration-300 group-hover:scale-105"
        style={{ width: iconDim, height: iconDim }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full animate-disc-cw"
        >
          <circle
            cx="20"
            cy="20"
            r="17"
            stroke="url(#discLogoGrad)"
            strokeWidth="2.5"
            strokeDasharray="16 6 8 6"
          />
          <circle
            cx="20"
            cy="20"
            r="10"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <circle cx="20" cy="20" r="4.5" fill="#00D4FF" />
          <defs>
            <linearGradient
              id="discLogoGrad"
              x1="3"
              y1="3"
              x2="37"
              y2="37"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#00D4FF" />
              <stop offset="0.5" stopColor="#7C3AED" />
              <stop offset="1" stopColor="#FF6B00" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-wider uppercase text-white ${
            size === "lg"
              ? "text-xl sm:text-2xl"
              : size === "sm"
              ? "text-sm"
              : "text-base sm:text-lg"
          }`}
        >
          {siteConfig.game.name}
        </span>
        {showTagline && (
          <span className="text-[10px] font-heading tracking-[0.22em] uppercase text-[#00D4FF] mt-1">
            Disc Battle Arena
          </span>
        )}
      </span>
    </span>
  );
}
