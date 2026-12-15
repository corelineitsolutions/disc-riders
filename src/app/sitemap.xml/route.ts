import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  const lastMod = "2026-12-15T00:00:00.000Z";

  const routes = [
    { path: "", priority: "1.0", changefreq: "weekly" },
    { path: "/contact", priority: "0.8", changefreq: "monthly" },
    { path: "/support", priority: "0.8", changefreq: "monthly" },
    { path: "/privacy-policy", priority: "0.5", changefreq: "monthly" },
    { path: "/terms-and-conditions", priority: "0.5", changefreq: "monthly" },
    { path: "/data-deletion", priority: "0.5", changefreq: "monthly" },
  ];

  const urls = routes
    .map(
      (r) => `  <url>
    <loc>${baseUrl}${r.path}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
