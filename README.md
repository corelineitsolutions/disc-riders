# Disc Rider — Official Disc Battle Mobile Gaming Website

Official informational and promotional website for **Disc Rider** (Ultimate Disc Battle Arena), developed by **Coreline IT Solutions**.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Three.js** — engineered with **zero personal data collection, zero visitor tracking scripts, zero web forms, and zero visitor databases**.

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
  - Direct contact information for **Coreline IT Solutions** (`406 B Wing, City Vista Complex, Kharadi, Pune`, `8624851123`, `discriders800@gmail.com`, `10 AM to 6 PM`)
  - Direct functional buttons: **Call Us** (`tel:`), **Email Us** (`mailto:`), **Get Directions** (external Google Maps link, no embedded tracking iframe), **Visit Company Website**, and optional **WhatsApp Us** when configured
- **Game Support (`/support`)**:
  - Informational player support hub with direct email and telephone channels
- **Privacy Policy (`/privacy-policy`)**:
  - Accurately reflects the website's zero-collection, zero-tracking, zero-form design while clearly separating hosting infrastructure logs, external links, voluntary direct communication, and mobile application privacy
- **Terms and Conditions (`/terms-and-conditions`)**:
  - Reflects the strictly informational and promotional nature of the website (no user accounts, no payment processing, no subscriptions) governed by the laws of India
- **Custom 404 Page (`not-found.tsx`)**
- **Technical SEO**: `sitemap.xml`, `robots.txt`, dynamic Open Graph image (`/api/og`), canonical URLs, and `VideoGame` JSON-LD structured data.
- **Self-Hosted Fonts**: `next/font/google` downloads and self-hosts `Orbitron`, `Rajdhani`, and `Inter` at build time so visitors make zero runtime requests to third-party font CDNs.

---

## Local Installation & Development

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run the development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

3. **Type-check, lint, and build for production**:

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

---

## Centralized Company & Asset Configuration

All official company details, store URLs, social channels, and media paths live in **`src/config/site.ts`** (with optional environment variable overrides from `.env.example`).

---

## Replacing Placeholder Assets with Official Game Media

No fictional gameplay screenshots or trailers are fabricated. To activate official self-hosted assets:

1. Create directories under `public/assets/`:
   - `public/assets/brand/` (logo & app icon)
   - `public/assets/screenshots/` (in-game WebP/AVIF/PNG captures)
   - `public/assets/video/` (`gameplay-trailer.mp4` and poster image)
2. Update `siteConfig.game.assets` and `siteConfig.game.screenshots` in `src/config/site.ts`, setting `isPlaceholder: false` and pointing `src` to each self-hosted file path.

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import the project in **Vercel**.
3. Ensure optional Vercel Web Analytics / Speed Insights remain disabled in your Vercel project settings if you want zero third-party visitor analytics.
4. Set any verified store URLs or environment overrides from `.env.example` and deploy.
