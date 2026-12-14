# SEO checklist

Status of each item and where it lives. Lighthouse on the production build (mobile): **SEO 100 · Accessibility 100 · Best Practices 100 · Performance 98** (LCP 1.7 s, CLS 0).

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `SITE_URL` | `https://rewardshub.app` | Absolute origin used for canonical, `og:url`, `og:image`, JSON-LD, `sitemap.xml`, `robots.txt`. Must be `https://`. |
| `GOOGLE_SITE_VERIFICATION` | _(unset)_ | Google Search Console token; when set, the `google-site-verification` meta tag is injected at build time. |

Put them in `.env.local` or your host's build environment.

## Checklist

| Item | Status | Where |
| --- | --- | --- |
| No `noindex` tags | ✅ `robots: index, follow` | `index.html` |
| Meta title (≤ 60 chars) | ✅ 49 chars | `index.html` |
| Meta description (≤ 155 chars) | ✅ 142 chars | `index.html` |
| Alt text for images | ✅ OG image alt; emoji icons have `role="img"` + `aria-label`; decorative SVGs `aria-hidden` | components |
| Core Web Vitals | ✅ Removed the render-blocking Tailwind CDN script and unused esm.sh import map; Tailwind is now compiled at build time (`@tailwindcss/vite`); vendor chunks split; static HTML shell paints before JS | `vite.config.ts`, `index.css` |
| `sitemap.xml` | ✅ Generated at build; add routes to `ROUTES` | `vite.config.ts` |
| `og:image` | ✅ 1200×630 JPEG (45 KB) + Twitter card | `public/og-image.jpg` |
| Broken links | ✅ Fixed missing `/vite.svg` favicon and wallet identity icon | `public/favicon.svg`, `WalletProvider.tsx` |
| Header hierarchy | ✅ `h1` → `h2` sections (was `h1` → `h3`, and an `h2` used for styling) | components |
| Backlink strategy | 📝 See below | — |
| Clean URL slugs | ✅ Single route `/`. When Stats/Alerts/Settings become pages, use `/stats`, `/alerts`, `/settings` and add them to `ROUTES` | `vite.config.ts` |
| Internal links | ⏳ Only one page exists today. Once the bottom-nav pages ship, render them as `<a href="/stats">` (not buttons) so crawlers can follow them | `BottomNav.tsx` |
| Canonical tag | ✅ | `index.html` |
| Enforce HTTPS | ✅ `upgrade-insecure-requests` CSP; HSTS headers for Netlify/Cloudflare (`public/_headers`) and Vercel (`vercel.json`); build fails if `SITE_URL` isn't https | — |
| Compress images | ✅ Icons palette-quantized (512 px: 220 KB → 14 KB), OG JPEG q82 | `public/` |
| Schema markup (JSON-LD) | ✅ `@graph` with `Organization`, `WebSite`, `WebPage`, `WebApplication` | `index.html` |
| Verify Search Console | ⏳ Set `GOOGLE_SITE_VERIFICATION`, deploy, click Verify, then submit `https://<domain>/sitemap.xml` | — |
| One `h1` per page | ✅ Connect screen and dashboard each have exactly one | components |
| `robots.txt` | ✅ Generated at build, points to sitemap | `vite.config.ts` |
| Mobile responsiveness | ✅ `viewport-fit=cover`, safe-area insets on body and bottom nav, long text truncates instead of overflowing, no horizontal scroll at 412 px | components |

Also added: web app manifest, apple-touch-icon, `theme-color`, landmark/ARIA labels on buttons and nav.

## Backlink strategy

Ordered by effort-to-value for a Solana rewards dashboard:

1. **Ecosystem directories:** submit to the Solana dApp Store, Solana Mobile's Seeker app listings, Solana ecosystem pages (solana.com/ecosystem), DappRadar, Alchemy dApp Store.
2. **Partner protocols:** every protocol the hub tracks (Jupiter, Tensor, Magic Eden, Ore, etc.) has a community/integrations page; ask to be listed as a rewards tracker.
3. **Open-source:** keep this repo public with a homepage link; get added to "awesome-solana" style lists.
4. **Linkable content:** publish a "Seeker Season airdrop calendar" or "every claimable Solana reward this week" page. Timely, data-driven pages earn natural links from X/Reddit/newsletters.
5. **Community:** answer claim/airdrop questions on r/solana, r/SolanaMobile and the Solana StackExchange, linking only where genuinely relevant.
6. **Newsletters & podcasts:** pitch Solana-focused newsletters on launch and on major feature releases.
7. **Monitor:** check Search Console → Links monthly; disavow only clearly spammy domains.

## Known limitation

The dashboard is client-rendered behind a wallet connection, so search engines index only the public connect screen (pre-rendered in `index.html`). For more ranking surface, add public, crawlable pages (e.g. an airdrop calendar) that are prerendered at build time.
