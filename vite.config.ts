import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Public routes listed in sitemap.xml. Use short, lowercase, hyphenated slugs. */
const ROUTES = ['/'];

/**
 * SEO build plugin:
 *  - replaces %SITE_URL% in index.html (canonical, og:url, JSON-LD)
 *  - injects the Google Search Console verification tag when GOOGLE_SITE_VERIFICATION is set
 *  - emits robots.txt and sitemap.xml with the right absolute URLs
 */
function seo(siteUrl: string, gscToken: string | undefined): Plugin {
  return {
    name: 'seo',
    transformIndexHtml(html) {
      const verification = gscToken
        ? `<meta name="google-site-verification" content="${gscToken}" />`
        : '';
      return html
        .replaceAll('%SITE_URL%', siteUrl)
        .replace('<!-- %GOOGLE_SITE_VERIFICATION% -->', verification);
    },
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10);
      const urls = ROUTES.map(
        (r) => `  <url>\n    <loc>${siteUrl}${r}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
      ).join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    const siteUrl = (env.SITE_URL || 'https://rewardshub.app').replace(/\/+$/, '');
    if (!siteUrl.startsWith('https://')) {
      throw new Error(`SITE_URL must use https:// (got "${siteUrl}")`);
    }
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react(), tailwindcss(), seo(siteUrl, env.GOOGLE_SITE_VERIFICATION)],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        // Split heavy Solana libraries from app code so they cache independently.
        rollupOptions: {
          output: {
            manualChunks: {
              react: ['react', 'react-dom'],
              solana: ['@solana/web3.js', '@solana-mobile/mobile-wallet-adapter-protocol'],
            },
          },
        },
      },
    };
});
