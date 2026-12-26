import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

// Override with SITE_URL env var if deploying to a custom domain.
const rawSiteUrl = process.env.SITE_URL || 'https://orvix-by-subhan.vercel.app';
const siteUrl = rawSiteUrl.replace(/\/+$/, '');

// Canonical, indexable routes only (no hash fragments, no query params, no duplicates).
const routes = [
  { path: '/', changefreq: 'monthly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/services', changefreq: 'monthly', priority: '0.9' },
  { path: '/business-website-development', changefreq: 'monthly', priority: '0.9' },
  { path: '/portfolio-website-development', changefreq: 'monthly', priority: '0.85' },
  { path: '/ecommerce-website-development', changefreq: 'monthly', priority: '0.85' },
  { path: '/projects', changefreq: 'monthly', priority: '0.85' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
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
  const uniquePaths = new Set();
  const urls = [];

  for (const route of routes) {
    const normalizedPath = route.path.startsWith('/') ? route.path : `/${route.path}`;
    if (uniquePaths.has(normalizedPath)) continue;
    uniquePaths.add(normalizedPath);

    const loc = normalizedPath === '/' ? `${siteUrl}/` : `${siteUrl}${normalizedPath}`;
    urls.push(
      [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(route.lastmod || today)}</lastmod>`,
        `    <changefreq>${escapeXml(route.changefreq)}</changefreq>`,
        `    <priority>${escapeXml(route.priority)}</priority>`,
        '  </url>',
      ].join('\n'),
    );
  }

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

console.log(`Generated public/sitemap.xml (${routes.length} canonical URLs) and public/robots.txt for ${siteUrl}`);
