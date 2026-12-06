# SBS Digitals — Editorial Redesign & GitHub Static HTML Preview

A responsive frontend redesign of [sbsdigitals.com](https://sbsdigitals.com/) built for **GitHub Pages** preview, harmonizing `#F2E8DA` (Warm Cream), `#3B2418` (Espresso Brown), and `#0B111E` (Logo Midnight Navy) so the official SBS Digitals logo blends naturally into the header and footer without modifying the logo's background.

## Latest Updates Implemented
1. **Desktop Grid Restored + Tablet/Mobile 1-Front-Card Left/Right Sliders (`index.html`):**
   - **Desktop (`>= 1101px`):** Restored the classic layout — `Selected Projects` horizontal teaser rail right below the Hero ribbons, and the 3-column 6-card grid for `Proven Results · Ranked Ecosystem` lower down.
   - **Tablet & Mobile (`<= 1100px` / `<= 720px`):** `Proven Results · Ranked Ecosystem` switches cleanly into a **1-front-card Left/Right arrow carousel** (`01 / 06` counter, pagination dots, and swipe), while `Selected Projects` snaps 1 full project card per arrow click with mobile-first spacing and `#mobile-drawer` Request a Quote CTA.
2. **Restored Live Meta & Structured Data (`about/` & All Inner Pages):**
   - Restored full OpenGraph (`og:*`), Twitter Card (`twitter:*`), `google-site-verification`, touch icons, and Rank Math / `ProfessionalService` + `Organization` + 5-FAQ entity schemas across `about/index.html` and all inner pages.
3. **`$450 / mo` Pricing Update & WhatsApp Replaced With Clickable Email CTA:**
   - Updated the entry Technical SEO Sprint tier in `pricing-plan/index.html` to `$450 / mo`.
   - Removed all WhatsApp numbers/buttons/references and replaced them with clickable `mailto:info@sbsdigitals.com` buttons alongside `+1-604-753-7543` and `contact@sbsdigitals.com`.
4. **Logo-Matched `#0B111E` Palette, Clean Nav & No Free Audit Promises:**
   - Replaced light blue accents with `#0B111E` matching the official SBS logo background, removed `Free Audit` wording across all pages, and removed `Toronto` from top navigation while keeping `toronto/index.html` intact for SEO URL integrity.
5. **Full Live Parity Additions (`27` HTML Pages + `sitemap.xml` + `robots.txt` + `llms.txt`):**
   - Mirrored all **6 Case Study** pages (`case-study-*`) and **10 Core Service** dropdown pages locally so every navigation link, service card, and case study card opens seamlessly.
   - Added **Privacy Policy** (`privacy-policy/`) and **Terms & Conditions** (`terms-and-conditions/`) legal compliance pages linked across every footer.
   - Wired all intake forms (`contact/`, `pricing-plan/`, `website-audits/`, `toronto/`, and all service/case study pages) with Web3Forms `access_key`, `botcheck` protection, and AJAX feedback UI.
   - Restored GA4 (`G-3GQQL8BXGB`) & Google Tag (`GT-TX9J7MNT`), `<link rel="describedby" href="https://sbsdigitals.com/llms.txt">`, complete `ProfessionalService`/`Organization`/`Service` JSON-LD schemas across all pages, `<h3 class="faq-heading">` FAQ headings, `$450 / mo` alignment on `website-audits/`, and `#0B111E`/`#F2E8DA` architectural flow SVGs on `pricing-plan/`, `website-audits/`, and `toronto/`.

## Important: GitHub Static HTML vs Live WordPress
- Use `sbsdigitals-github.zip` / these static files strictly for **previewing design and layout on GitHub Pages or locally**.
- **Do NOT overwrite a live WordPress server with static HTML**, as that would drop WordPress subpages, blog posts, Rank Math sitemaps, and PHP form handling.
- To apply styling improvements safely to live WordPress, paste `wordpress-live-fixes.css` into **WordPress Admin -> Appearance -> Customize -> Additional CSS** and update button/menu items inside WordPress + Elementor.
