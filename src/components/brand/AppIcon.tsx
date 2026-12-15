import Image from "next/image";
import { siteConfig } from "@/config/site";

interface AppIconProps {
  size?: number;
  className?: string;
}

export function AppIcon({ size = 84, className = "" }: AppIconProps) {
  if (siteConfig.game.assets.appIconSrc) {
    return (
      <div
        className={`relative overflow-hidden rounded-[22%] border border-white/20 shadow-[0_12px_36px_rgba(0,212,255,0.28)] ${className}`}
        style={{ width: size, height: size }}
      >
        <Image
          src={siteConfig.game.assets.appIconSrc}
          alt={`${siteConfig.game.name} application icon`}
          fill
          sizes={`${size}px`}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-[22%] border border-white/20 bg-gradient-to-br from-[#0D1628] via-[#111827] to-[#1D1228] shadow-[0_12px_36px_rgba(0,212,255,0.22)] ${className}`}
      style={{ width: size, height: size }}
      title={`${siteConfig.game.name} App Icon Placeholder`}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 25% 25%, rgba(0,212,255,0.45), transparent 55%), radial-gradient(circle at 80% 80%, rgba(255,107,0,0.4), transparent 55%)",
        }}
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="relative z-10 w-[62%] h-[62%] animate-disc-cw"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="25"
          stroke="url(#appIconRing)"
          strokeWidth="4.5"
          strokeDasharray="24 8 12 8"
        />
        <circle
          cx="32"
          cy="32"
          r="15"
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <circle cx="32" cy="32" r="7" fill="#00D4FF" />
        <defs>
          <linearGradient
            id="appIconRing"
            x1="6"
            y1="6"
            x2="58"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#00D4FF" />
            <stop offset="0.5" stopColor="#7C3AED" />
            <stop offset="1" stopColor="#FF6B00" />
          </linearGradient>
        </defs>
      </svg>
      <span className="relative z-10 mt-0.5 text-[8px] font-heading uppercase tracking-widest text-white/75">
        Icon Slot
      </span>
    </div>
  );
}
