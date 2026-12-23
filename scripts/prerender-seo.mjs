import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

const rawSiteUrl = process.env.SITE_URL || 'https://workwithsubhan.vercel.app';
const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
const SITE_NAME = 'WorkWithSubhan';
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');

const ROUTES = [
  {
    path: '/about',
    title: 'About Subhan Mansuri — Web Developer in Visnagar, Gujarat',
    description:
      'Meet Subhan Mansuri (WorkWithSubhan), IT Diploma student at Ganpat University and web developer in Visnagar, Mehsana, Gujarat, with techyboy.live.',
    h1: 'About Subhan Mansuri',
    summary:
      'Subhan Mansuri is a web developer in Visnagar, Mehsana, Gujarat, an IT Diploma student at Ganpat University, Mehsana, and associated with techyboy.live, building responsive websites for clients across Gujarat and India.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },
  {
    path: '/services',
    title: 'Web Development Services | WorkWithSubhan',
    description:
      'Business website development, portfolio websites, e-commerce storefronts, responsive design, redesigns, and basic SEO across Gujarat and India.',
    h1: 'Website Development Services',
    summary:
      'WorkWithSubhan offers business website development, portfolio website development, e-commerce website development, responsive landing pages, website redesigns, and basic on-page SEO for clients across Gujarat and India.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
    service: {
      name: 'Website Development Services',
      serviceType: 'Web Development',
      description:
        'Custom responsive website development including business websites, portfolio websites, e-commerce storefronts, landing pages, redesigns, and basic on-page SEO.',
    },
  },
  {
    path: '/business-website-development',
    title: 'Business Website Development | WorkWithSubhan',
    description:
      'Custom, mobile-friendly business websites for shops, services, and startups in Visnagar, Mehsana, Ahmedabad, Gujarat, and across India.',
    h1: 'Business Website Development in Gujarat & Across India',
    summary:
      'Custom, mobile-first business websites for shops, service providers, institutes, and startups in Visnagar, Mehsana, Ahmedabad, Gujarat, and across India.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Business Website Development', path: '/business-website-development' },
    ],
    service: {
      name: 'Business Website Development',
      serviceType: 'Business Website Development',
      description:
        'Custom, fast, and mobile-friendly websites designed to help shops, local services, growing brands, and startups build credibility and generate real enquiries.',
    },
  },
  {
    path: '/portfolio-website-development',
    title: 'Portfolio Website Development in India | WorkWithSubhan',
    description:
      'Clean, responsive personal portfolio websites for students, freelancers, creators, and professionals across Gujarat and India.',
    h1: 'Portfolio Website Development for Professionals, Creators & Students',
    summary:
      'Minimal, fast-loading personal portfolio websites built for students, developers, designers, freelancers, and professionals across Gujarat and India.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Portfolio Website Development', path: '/portfolio-website-development' },
    ],
    service: {
      name: 'Portfolio Website Development',
      serviceType: 'Portfolio Website Development',
      description:
        'Clean, memorable personal portfolio websites that showcase your work, skills, and story clearly—built for clients, recruiters, and collaborators across India.',
    },
  },
  {
    path: '/ecommerce-website-development',
    title: 'E-commerce Website Development | WorkWithSubhan',
    description:
      'Mobile-first e-commerce storefronts and product catalogs for retail shops and brands in Gujarat and India, built for smooth browsing and enquiries.',
    h1: 'E-commerce Website Development for Growing Brands & Shops',
    summary:
      'Responsive online storefronts and WhatsApp-assisted product catalogs designed for retail shops and growing brands across Gujarat and India.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'E-commerce Website Development', path: '/ecommerce-website-development' },
    ],
    service: {
      name: 'E-commerce Website Development',
      serviceType: 'E-commerce Website Development',
      description:
        'Clean, responsive online storefronts and product catalogs that make browsing easy on phones and turn visitors into product enquiries and orders.',
    },
  },
  {
    path: '/projects',
    title: 'Web Development Projects & Case Studies | WorkWithSubhan',
    description:
      'View verified website and web app projects by Subhan Mansuri: Gadaliya Mobile Shop, Techy BillBook, Active Tuition Classes UI concept, and CricLive.',
    h1: 'Projects & Case Studies',
    summary:
      'Explore verified web projects and UI concepts by Subhan Mansuri: Gadaliya Mobile Shop, Techy BillBook, Active Tuition Classes UI concept, and CricLive.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
    ],
  },
  {
    path: '/contact',
    title: 'Contact WorkWithSubhan — Web Developer in Gujarat',
    description:
      'Contact Subhan Mansuri for business, portfolio, or e-commerce website development across Gujarat and India via WhatsApp, phone, email, or inquiry form.',
    h1: "Let's talk about your website.",
    summary:
      'Contact Subhan Mansuri (WorkWithSubhan) on 9023281525, subhanmansuri1110@gmail.com, WhatsApp, or via the inquiry form to discuss your website project.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
];

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildJsonLd(route, canonicalUrl) {
  const graph = [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Subhan Mansuri',
      alternateName: SITE_NAME,
      url: `${SITE_URL}/`,
      image: OG_IMAGE,
      jobTitle: 'Freelance Web Designer & Developer',
      email: 'mailto:subhanmansuri1110@gmail.com',
      telephone: '+919023281525',
      homeLocation: {
        '@type': 'Place',
        name: 'Visnagar, Mehsana, Gujarat, India',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Ganpat University, Mehsana',
      },
      affiliation: {
        '@type': 'Organization',
        name: 'techyboy.live',
        url: 'https://techyboy.live',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: route.title,
      description: route.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#person` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: route.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${crumb.path}`,
      })),
    },
  ];

  if (route.service) {
    graph.push({
      '@type': 'Service',
      name: route.service.name,
      serviceType: route.service.serviceType,
      description: route.service.description,
      url: canonicalUrl,
      provider: { '@id': `${SITE_URL}/#person` },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Gujarat' },
        { '@type': 'Country', name: 'India' },
      ],
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

for (const route of ROUTES) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const jsonLd = buildJsonLd(route, canonicalUrl);
  const noscriptHtml = [
    '<noscript>',
    '<main>',
    `<h1>${escapeHtml(route.h1)}</h1>`,
    `<p>${escapeHtml(route.summary)}</p>`,
    '<nav aria-label="Site pages">',
    '<a href="/">Home</a> | ',
    '<a href="/about">About</a> | ',
    '<a href="/services">Services</a> | ',
    '<a href="/business-website-development">Business Website Development</a> | ',
    '<a href="/portfolio-website-development">Portfolio Website Development</a> | ',
    '<a href="/ecommerce-website-development">E-commerce Website Development</a> | ',
    '<a href="/projects">Projects</a> | ',
    '<a href="/contact">Contact</a>',
    '</nav>',
    '</main>',
    '</noscript>',
  ].join('');

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<script\s+id="seo-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="seo-jsonld" type="application/ld+json">${jsonLd}</script>`,
  );
  html = html.replace('<body>', `<body>${noscriptHtml}`);

  const routeDir = path.join(distDir, route.path.slice(1));
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
}

console.log(`Pre-rendered ${ROUTES.length} static SEO HTML routes in dist/`);
