export interface ScreenshotAsset {
  id: string;
  title: string;
  caption: string;
  aspect: "portrait" | "landscape";
  /**
   * Path inside `/public`, e.g. `/assets/screenshots/arena-battle.webp`.
   * Leave empty (`""`) while awaiting official gameplay captures; the UI will
   * render a clearly labeled, non-misleading placeholder frame.
   */
  src: string;
  alt: string;
  isPlaceholder: boolean;
}

export interface SocialLink {
  id: "youtube" | "instagram" | "x" | "discord";
  label: string;
  url: string;
}

const cleanEnv = (val?: string): string => (val ?? "").trim();

const googlePlayUrl = cleanEnv(process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL);
const appStoreUrl = cleanEnv(process.env.NEXT_PUBLIC_APP_STORE_URL);
const companyWebsite = cleanEnv(process.env.NEXT_PUBLIC_COMPANY_WEBSITE) || "";
const supportEmail =
  cleanEnv(process.env.NEXT_PUBLIC_SUPPORT_EMAIL) || "discriders800@gmail.com";
const mobileNumber =
  cleanEnv(process.env.NEXT_PUBLIC_MOBILE_NUMBER) || "8624851123";
const whatsappNumber = cleanEnv(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) || "";
const officeAddress =
  cleanEnv(process.env.NEXT_PUBLIC_OFFICE_ADDRESS) ||
  "406 B Wing, City Vista Complex, Kharadi, Pune";
const businessHours =
  cleanEnv(process.env.NEXT_PUBLIC_BUSINESS_HOURS) || "10 AM to 6 PM";
const mapsUrl =
  cleanEnv(process.env.NEXT_PUBLIC_MAPS_URL) ||
  "https://www.google.com/maps/search/?api=1&query=406+B+Wing+City+Vista+Complex+Kharadi+Pune";

export const siteConfig = {
  siteUrl:
    cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) ||
    "https://discrider.example.com",
  game: {
    name: cleanEnv(process.env.NEXT_PUBLIC_GAME_NAME) || "Disc Rider",
    fullTitle: "Disc Rider — Ultimate Disc Battle Arena",
    tagline: "Aim. Strike. Dodge. Dominate.",
    shortDescription:
      "Enter the ultimate disc battle arena! Throw spinning discs, destroy your opponent's defenses, dodge incoming attacks, and dominate the battlefield.",
    genre: "Action Strategy / Disc Combat",
    /**
     * Self-hosted asset paths inside `/public`. Set to a valid image or video
     * path once official branding assets are placed in `public/assets/`.
     */
    assets: {
      logoSrc: "", // e.g. "/assets/brand/disc-rider-logo.png"
      appIconSrc: "", // e.g. "/assets/brand/app-icon.png"
      heroPosterSrc: "", // e.g. "/assets/hero/arena-hero.webp"
      trailerVideoSrc: "", // e.g. "/assets/video/gameplay-trailer.mp4"
      trailerPosterSrc: "", // e.g. "/assets/video/trailer-poster.webp"
    },
    screenshots: [
      {
        id: "arena-clash",
        title: "Arena Clash",
        caption:
          "Placeholder slot — replace with official high-resolution in-match gameplay screenshot.",
        aspect: "portrait",
        src: "",
        alt: "Official gameplay screenshot placeholder — Arena Clash view",
        isPlaceholder: true,
      },
      {
        id: "precision-throw",
        title: "Precision Aim & Throw",
        caption:
          "Placeholder slot — replace with official screenshot showing aiming & throw mechanics.",
        aspect: "portrait",
        src: "",
        alt: "Official gameplay screenshot placeholder — Precision aim and throw mechanics",
        isPlaceholder: true,
      },
      {
        id: "defense-break",
        title: "Defense Breakthrough",
        caption:
          "Placeholder slot — replace with official screenshot showing enemy defense destruction.",
        aspect: "portrait",
        src: "",
        alt: "Official gameplay screenshot placeholder — Enemy defense break",
        isPlaceholder: true,
      },
      {
        id: "dodge-counter",
        title: "Dodge & Counter",
        caption:
          "Placeholder slot — replace with official screenshot showing dodge & counterplay action.",
        aspect: "portrait",
        src: "",
        alt: "Official gameplay screenshot placeholder — Dodge and counterplay",
        isPlaceholder: true,
      },
      {
        id: "victory-arena",
        title: "Arena Victory",
        caption:
          "Placeholder slot — replace with official match victory or progression screen.",
        aspect: "portrait",
        src: "",
        alt: "Official gameplay screenshot placeholder — Arena victory",
        isPlaceholder: true,
      },
    ] as ScreenshotAsset[],
  },

  stores: {
    googlePlay: {
      label: "Google Play",
      url: googlePlayUrl,
      isConfirmed: Boolean(googlePlayUrl),
    },
    appStore: {
      label: "App Store",
      url: appStoreUrl,
      isConfirmed: Boolean(appStoreUrl),
    },
    /**
     * Optional official download URL used to render the QR code once store
     * links or an official download link are confirmed.
     */
    qrTargetUrl:
      googlePlayUrl ||
      appStoreUrl ||
      cleanEnv(process.env.NEXT_PUBLIC_DOWNLOAD_QR_URL) ||
      "",
  },

  company: {
    name: cleanEnv(process.env.NEXT_PUBLIC_COMPANY_NAME) || "Coreline IT Solutions",
    officeAddress,
    hasConfirmedAddress: Boolean(officeAddress),
    mobileNumber,
    hasConfirmedMobile: Boolean(mobileNumber),
    mobileHref: mobileNumber
      ? `tel:${mobileNumber.replace(/[^\d+]/g, "")}`
      : "",
    whatsappNumber,
    hasConfirmedWhatsapp: Boolean(whatsappNumber),
    whatsappHref: whatsappNumber
      ? `https://wa.me/${whatsappNumber.replace(/[^\d]/g, "")}`
      : "",
    supportEmail,
    hasConfirmedSupportEmail: Boolean(supportEmail),
    supportEmailHref: supportEmail ? `mailto:${supportEmail}` : "",
    website:
      companyWebsite || "[Official Company Website — Confirmation Pending]",
    hasConfirmedWebsite: Boolean(companyWebsite),
    businessHours,
    hasConfirmedBusinessHours: Boolean(businessHours),
    mapsUrl,
    hasConfirmedMapsUrl: Boolean(mapsUrl),
  },

  socials: [
    {
      id: "youtube",
      label: "YouTube",
      url: cleanEnv(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE),
    },
    {
      id: "instagram",
      label: "Instagram",
      url: cleanEnv(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    },
    {
      id: "x",
      label: "X (Twitter)",
      url: cleanEnv(process.env.NEXT_PUBLIC_SOCIAL_X),
    },
    {
      id: "discord",
      label: "Discord",
      url: cleanEnv(process.env.NEXT_PUBLIC_SOCIAL_DISCORD),
    },
  ] as SocialLink[],

  legal: {
    effectiveDate: "December 15, 2026",
    lastUpdatedDate: "December 15, 2026",
  },

  seoKeywords: [
    "Disc Battle Game",
    "Spinning Disc Game",
    "Disc Combat Game",
    "Mobile Battle Game",
    "Disc Arena Game",
    "Action Strategy Game",
    "Disc Throwing Game",
    "Skill Based Mobile Game",
    "Disc Champion Game",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
