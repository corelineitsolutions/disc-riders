# Disc Rider — Official Disc Battle Mobile Gaming Website

Official marketing, download conversion, support, and legal compliance website for **Disc Rider** (Ultimate Disc Battle Arena), developed by **Coreline IT Solutions**.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js**.

---

## Key Features & Pages

- **Home (`/`)**:
  - Cinematic full-screen Hero with interactive WebGL 3D spinning battle discs (`SpinningDisc3D`) and automatic reduced-motion / mobile lightweight fallback
  - Asymmetric **About the Game** section
  - Non-repetitive 6-component **Game Features** showcase
  - Interactive 4-step **How to Play** disc-trajectory guide
  - Responsive **Gameplay Trailer** showcase & accessible modal
  - Swipeable **Gameplay Screenshot Gallery** with smartphone mockups & enlargement modal
  - Conversion-focused **Download** section with verified-only store buttons & automatic QR code generation
  - Accessible animated **FAQ** accordion
- **Contact Us (`/contact`)**:
  - Official **Coreline IT Solutions** details (click-to-call, click-to-email, business hours)
  - Validated Contact Form (`POST /api/contact`) with rate limiting, honeypot anti-spam, and SMTP email delivery
  - Google Maps embed slot + **Get Directions** button
- **Game Support (`/support`)**:
  - Player help categories, direct support channels, and pre-configured Technical Support ticket form
- **Privacy Policy (`/privacy-policy`)**:
  - 17-section policy aligned with Google Play, Apple App Store, India DPDP Act 2023, GDPR, and California privacy standards (clearly marked placeholders for unconfirmed mobile SDK specifics)
- **Terms and Conditions (`/terms-and-conditions`)**:
  - 20-section Terms covering IP rights, fair gameplay, anti-cheating, and conditional sections
- **Account and Data Deletion (`/data-deletion`)**:
  - Self-service deletion instructions and working submission form (`POST /api/data-deletion`)
- **Custom 404 Page (`not-found.tsx`)**
- **Technical SEO**: `sitemap.xml`, `robots.txt`, dynamic Open Graph image (`opengraph-image.tsx`), canonical URLs, and `VideoGame` JSON-LD structured data.

---

## Local Installation & Development

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment variables**:

   Copy `.env.example` to `.env.local` and fill in your verified details:

   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

4. **Type-check, lint, and build for production**:

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

---

## Centralized Company & Asset Configuration

All official company details, store URLs, social channels, analytics IDs, and media paths live in **`src/config/site.ts`** (with environment variable overrides from `.env.example`).

Updating `src/config/site.ts` or `.env.local` automatically updates:
- Navigation & Hero branding
- Footer (all 4 columns + copyright)
- Contact Us page & Google Maps link
- Privacy Policy, Terms & Conditions, and Data Deletion pages

---

## Replacing Placeholder Assets with Official Game Media

No fictional gameplay screenshots or trailers are fabricated. To activate official assets:

1. Create directories under `public/assets/`:
   - `public/assets/brand/` (logo & app icon)
   - `public/assets/screenshots/` (in-game WebP/AVIF/PNG captures)
   - `public/assets/video/` (`gameplay-trailer.mp4` and poster image)
2. Update `siteConfig.game.assets` and `siteConfig.game.screenshots` in `src/config/site.ts`, setting `isPlaceholder: false` and pointing `src` to each file path (for example, `"/assets/screenshots/arena-clash.webp"`).

---

## Environment Variables Reference

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (used in metadata, `sitemap.xml`, `robots.txt`) |
| `NEXT_PUBLIC_GAME_NAME` | Official game title (defaults to `Disc Rider`) |
| `NEXT_PUBLIC_GOOGLE_PLAY_URL` | Verified Google Play Store URL (activates store CTA & QR code) |
| `NEXT_PUBLIC_APP_STORE_URL` | Verified Apple App Store URL (activates store CTA & QR code) |
| `NEXT_PUBLIC_COMPANY_NAME` | Company name (`Coreline IT Solutions`) |
| `NEXT_PUBLIC_OFFICE_ADDRESS` | Complete official office address |
| `NEXT_PUBLIC_MOBILE_NUMBER` | Official contact / support phone number |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Official support email |
| `NEXT_PUBLIC_PRIVACY_EMAIL` | Privacy / data deletion email |
| `NEXT_PUBLIC_COMPANY_WEBSITE` | Official company website URL |
| `NEXT_PUBLIC_BUSINESS_HOURS` | Official working hours |
| `NEXT_PUBLIC_MAPS_URL` | Google Maps directions link |
| `NEXT_PUBLIC_MAPS_EMBED_URL` | Google Maps iframe embed `src` URL |
| `NEXT_PUBLIC_SOCIAL_*` | Optional YouTube, Instagram, X, Discord links |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID` | Optional consent-gated analytics & conversion IDs |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification meta tag token |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | SMTP transport credentials for `/api/contact` and `/api/data-deletion` |
| `CONTACT_RECIPIENT_EMAIL`, `PRIVACY_RECIPIENT_EMAIL` | Target inbox addresses for website form submissions |

---

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel**.
3. Add the production environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Deploy. Next.js App Router, API routes (`/api/contact`, `/api/data-deletion`), `sitemap.xml`, `robots.txt`, and `opengraph-image` work out of the box on Vercel.
