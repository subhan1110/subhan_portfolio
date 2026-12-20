import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

// Override with SITE_URL env var if deploying to a custom domain.
const rawSiteUrl = process.env.SITE_URL || 'https://workwithsubhan.vercel.app';
const siteUrl = rawSiteUrl.replace(/\/+$/, '');

// Add future standalone routes here (ignore #hash fragments; Google ignores them).
const routes = [
  {
    path: '/',
    changefreq: 'monthly',
    priority: '1.0',
  },
];

const today = new Date().toISOString().split('T')[0];

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function buildSitemapXml() {
  const urls = routes.map(({ path: routePath, changefreq, priority, lastmod }) => {
    const normalizedPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
    const loc = `${siteUrl}${normalizedPath}`;
    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${escapeXml(lastmod || today)}</lastmod>`,
      `    <changefreq>${escapeXml(changefreq)}</changefreq>`,
      `    <priority>${escapeXml(priority)}</priority>`,
      '  </url>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

function buildRobotsTxt() {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');
}

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), buildSitemapXml(), 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), buildRobotsTxt(), 'utf8');

console.log(`Generated public/sitemap.xml and public/robots.txt for ${siteUrl}`);
