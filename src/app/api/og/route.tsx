import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "72px 84px",
          backgroundColor: "#080B14",
          backgroundImage:
            "linear-gradient(135deg, rgba(0,212,255,0.22) 0%, rgba(124,58,237,0.16) 50%, rgba(255,107,0,0.22) 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            borderRadius: "999px",
            border: "1px solid rgba(0,212,255,0.45)",
            backgroundColor: "rgba(0,212,255,0.12)",
            padding: "8px 20px",
            fontSize: 20,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#00D4FF",
            marginBottom: "28px",
          }}
        >
          {siteConfig.game.name} • {siteConfig.company.name}
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            maxWidth: "960px",
          }}
        >
          ENTER THE ULTIMATE DISC BATTLE ARENA
        </div>
        <div
          style={{
            marginTop: "24px",
            fontSize: 30,
            fontWeight: 700,
            color: "#FF6B00",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Aim. Strike. Dodge. Dominate.
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
