import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {ARTISTS} from './src/data/artists.ts';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default defineConfig(() => {
  const siteBaseUrl = (
    process.env.SITE_URL ||
    process.env.APP_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    'https://ais-pre-dmpjovbzm3dk47znutlznt-35736167592.asia-southeast1.run.app'
  ).replace(/\/+$/, '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates individual static HTML entry points (/artists/<id>/index.html)
      // with unique per-artist title, meta description, OGP, canonical, and JSON-LD,
      // plus dist/sitemap.xml for search engine crawling.
      {
        name: 'generate-seo-artist-pages',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const baseHtmlPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(baseHtmlPath)) {
            return;
          }

          const templateHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

          for (const artist of ARTISTS) {
            const pageUrl = `${siteBaseUrl}/artists/${encodeURIComponent(artist.id)}`;
            const imageUrl = `${siteBaseUrl}${artist.imageUrl}`;
            const pageTitle = `${artist.name}の生涯・音楽の特徴・代表曲【和訳付き】 | LINER NOTES`;
            const pageDesc = `${artist.name}（${artist.activeYears}）の生い立ちや心の闇、${artist.styleLabel}の特徴、代表曲の背景と歌詞和訳を詳しく解説。`;

            const jsonLd = JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: `${artist.name} — 生涯と音楽の特徴`,
              description: pageDesc,
              mainEntityOfPage: pageUrl,
              image: imageUrl,
              about: {
                '@type': 'MusicGroup',
                name: artist.name,
                genre: artist.styleLabel,
              },
              publisher: {
                '@type': 'Organization',
                name: 'LINER NOTES',
              },
            });

            const headPatch = [
              `<title>${escapeHtml(pageTitle)}</title>`,
              `<meta name="description" content="${escapeHtml(pageDesc)}" />`,
              `<link rel="canonical" href="${escapeHtml(pageUrl)}" />`,
              `<meta property="og:type" content="article" />`,
              `<meta property="og:site_name" content="LINER NOTES" />`,
              `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`,
              `<meta property="og:description" content="${escapeHtml(pageDesc)}" />`,
              `<meta property="og:url" content="${escapeHtml(pageUrl)}" />`,
              `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
              `<meta name="twitter:card" content="summary_large_image" />`,
              `<meta name="twitter:title" content="${escapeHtml(pageTitle)}" />`,
              `<meta name="twitter:description" content="${escapeHtml(pageDesc)}" />`,
              `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
              `<script type="application/ld+json" id="liner-notes-jsonld">${jsonLd}</script>`,
            ].join('\n    ');

            // Strip existing default title/description/og/twitter/canonical before injecting artist-specific tags
            let artistHtml = templateHtml
              .replace(/<title>[\s\S]*?<\/title>/i, '')
              .replace(/<meta\s+name="description"[^>]*>/gi, '')
              .replace(/<link\s+rel="canonical"[^>]*>/gi, '')
              .replace(/<meta\s+property="og:[^"]+"[^>]*>/gi, '')
              .replace(/<meta\s+name="twitter:[^"]+"[^>]*>/gi, '')
              .replace('</head>', `    ${headPatch}\n  </head>`);

            const artistDir = path.resolve(distDir, 'artists', artist.id);
            fs.mkdirSync(artistDir, {recursive: true});
            fs.writeFileSync(path.resolve(artistDir, 'index.html'), artistHtml, 'utf-8');
          }

          const urls = [
            `  <url>\n    <loc>${escapeHtml(siteBaseUrl)}/</loc>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
            ...ARTISTS.map(
              (artist) =>
                `  <url>\n    <loc>${escapeHtml(`${siteBaseUrl}/artists/${encodeURIComponent(artist.id)}`)}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
            ),
          ];

          const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
          fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
