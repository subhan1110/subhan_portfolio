export const SITE_NAME = 'ORVIX';
export const SITE_URL = 'https://orvix-by-subhan.vercel.app';
export const DEVELOPER_NAME = 'Subhan Mansuri';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

export const CONTACT = {
  phoneDisplay: '+91 90232 81525',
  phoneTel: '+919023281525',
  whatsappNumber: '919023281525',
  email: 'subhanmansuri1110@gmail.com',
  locationShort: 'Visnagar, Mehsana, Gujarat',
  education: 'IT Diploma student at Ganpat University, Mehsana',
  techyboyUrl: 'https://techyboy.live',
} as const;

export type CanonicalPath =
  | '/'
  | '/about'
  | '/services'
  | '/business-website-development'
  | '/portfolio-website-development'
  | '/ecommerce-website-development'
  | '/projects'
  | '/contact';

export interface BreadcrumbItem {
  name: string;
  path: CanonicalPath;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SeoRouteMeta {
  path: CanonicalPath;
  label: string;
  title: string;
  description: string;
  h1: string;
  priority: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  breadcrumbs: BreadcrumbItem[];
  serviceName?: string;
  serviceType?: string;
  serviceDescription?: string;
  faqs?: FaqItem[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  statusLabel: string;
  location?: string;
  summary: string;
  purpose: string;
  features: string[];
  technologies: string[];
  liveUrl?: string;
  coverVariant: 'gadaliya' | 'techy' | 'tuition' | 'cric';
  coverLabel: string;
  altText: string;
  tags: string[];
}

export interface ServiceDetailPage {
  path:
    | '/business-website-development'
    | '/portfolio-website-development'
    | '/ecommerce-website-development';
  eyebrow: string;
  h1: string;
  lead: string;
  introParagraphs: string[];
  idealFor: string[];
  deliverables: { title: string; description: string }[];
  gujaratNote: string;
  relatedProjectIds: string[];
  faqs: FaqItem[];
}

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & planning',
    description:
      'You share your business goals, target audience, required pages, and examples you like over WhatsApp, phone, or the inquiry form.',
  },
  {
    step: '02',
    title: 'Structure & UI design',
    description:
      'I organize clear page hierarchy, mobile-first layouts, readable typography, and navigation designed for real customers.',
  },
  {
    step: '03',
    title: 'Responsive development',
    description:
      'Your website is built with clean, fast code, smooth lightweight motion, accessible semantic HTML, and on-page SEO fundamentals.',
  },
  {
    step: '04',
    title: 'Review & launch',
    description:
      'We test the site across mobile and desktop screens, connect contact or WhatsApp flows, deploy live, and prepare it for Google Search Console indexing.',
  },
];

export const VERIFIED_TECH_STACK = [
  'HTML5 & semantic markup',
  'CSS3 & Tailwind CSS',
  'JavaScript & TypeScript',
  'React & Vite',
  'Responsive mobile-first UI',
  'Firebase Firestore & Auth',
  'On-page SEO & XML sitemaps',
  'Vercel deployment',
];

export const VERIFIED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'gadaliya-mobile',
    title: 'Gadaliya Mobile Shop',
    category: 'Business website',
    statusLabel: 'Live website',
    location: 'Visnagar, Gujarat',
    summary:
      'A business website built for a mobile lamination, custom skin, and repair shop in Visnagar, Gujarat.',
    purpose:
      'Give local customers in Visnagar a clear, mobile-friendly place to explore skin, lamination, and repair services and reach the shop easily from their phones.',
    features: [
      'Clean mobile-first layout tailored for smartphone visitors',
      'Clear service overview for custom skins, lamination, and mobile repair',
      'Simple navigation and direct contact access for local enquiries',
      'Fast static deployment for reliable loading on mobile networks',
    ],
    technologies: ['Responsive web layout', 'HTML & CSS', 'Modern frontend UI', 'Vercel'],
    liveUrl: 'https://gadaliyamobile.vercel.app',
    coverVariant: 'gadaliya',
    coverLabel: 'Skins · Lamination · Repair',
    altText:
      'Illustrated preview of the Gadaliya Mobile Shop website showing mobile skins, lamination, and repair services in Visnagar, Gujarat',
    tags: ['Business website', 'Visnagar', 'Gujarat'],
  },
  {
    id: 'techy-billbook',
    title: 'Techy BillBook',
    category: 'Web application',
    statusLabel: 'Live web app',
    summary:
      'An offline-first billing web app designed for kirana stores with Udhar Khata, sales analytics, and Gujarati + English support.',
    purpose:
      'Help shop owners manage daily bills and customer credit records smoothly even when internet connectivity is unreliable, in both Gujarati and English.',
    features: [
      'Offline-first billing workflow for day-to-day store entries',
      'Udhar Khata tracking for customer credit balances',
      'Simple sales analytics summary inside the app',
      'Bilingual Gujarati and English interface support',
    ],
    technologies: ['Web application', 'Offline-first architecture', 'Responsive UI', 'Vercel'],
    liveUrl: 'https://techy-billbook.vercel.app',
    coverVariant: 'techy',
    coverLabel: 'Udhar Khata',
    altText:
      'Illustrated preview of Techy BillBook showing an itemized kirana store receipt, sales chart, and Udhar Khata feature',
    tags: ['Web app', 'Offline-first', 'Gujarati + English'],
  },
  {
    id: 'active-tuition-classes',
    title: 'Active Tuition Classes',
    category: 'UI concept',
    statusLabel: 'UI concept',
    summary:
      'A clean, student-friendly website UI concept structured for coaching and tuition classes to present courses, schedules, and admission enquiries.',
    purpose:
      'Explore how local tuition institutes can organize batch details, faculty highlights, and parent contact flows clearly on mobile and desktop screens.',
    features: [
      'Clear hero messaging built around courses and student enquiries',
      'Structured sections for subjects, class highlights, and schedules',
      'Mobile-first typography for easy reading by students and parents',
      'Focused admission enquiry call-to-action layout',
    ],
    technologies: ['UI/UX layout concept', 'Responsive grid design', 'Typography hierarchy'],
    coverVariant: 'tuition',
    coverLabel: 'UI concept · Education',
    altText:
      'Illustrated UI concept mockup for Active Tuition Classes featuring course sections and a student enquiry layout',
    tags: ['UI concept', 'Education', 'Responsive design'],
  },
  {
    id: 'criclive',
    title: 'CricLive',
    category: 'Web application',
    statusLabel: 'Live web app',
    summary:
      'Score cricket matches ball by ball with live scorecards, a match manager, spectator view, and audio commentary.',
    purpose:
      'Make local and friendly cricket matches easier to score and follow in real time from any phone without complex spreadsheets or paper scorebooks.',
    features: [
      'Ball-by-ball scoring controls with live over and wicket tracking',
      'Live scorecard and match manager interface',
      'Dedicated spectator view for following ongoing matches',
      'Built-in audio commentary support',
    ],
    technologies: ['Web application', 'Real-time UI state', 'Responsive design', 'Vercel'],
    liveUrl: 'https://cricklive-owncricketmatches.vercel.app',
    coverVariant: 'cric',
    coverLabel: 'Audio commentary',
    altText:
      'Illustrated preview of the CricLive cricket scoring web app showing a live scorecard, over tracker, and ball outcomes',
    tags: ['Web app', 'Live scoring'],
  },
];

export const GENERAL_FAQS: FaqItem[] = [
  {
    question: 'Do you work with clients outside Visnagar and Mehsana?',
    answer:
      'Yes. I am based in Visnagar, Mehsana, Gujarat, and collaborate remotely with businesses, startups, students, and entrepreneurs in Ahmedabad, across Gujarat, and all over India via WhatsApp, phone, and email.',
  },
  {
    question: 'What types of websites do you develop?',
    answer:
      'I build business websites, personal portfolio websites, product catalog and e-commerce storefronts, responsive landing pages, website redesigns, and basic on-page SEO setups.',
  },
  {
    question: 'Will my website work properly on mobile phones?',
    answer:
      'Yes. Every website is built with a responsive mobile-first layout and tested on both smartphone and desktop screen sizes so text, navigation, and contact buttons remain clear everywhere.',
  },
  {
    question: 'How is website pricing decided?',
    answer:
      'Project cost depends on the number of pages, custom features, content readiness, and whether you need forms, product catalogs, or integrations. Share your requirements to get a straightforward quote.',
  },
  {
    question: 'Do you include basic SEO and Google Search Console setup?',
    answer:
      'Yes. Websites include clean semantic HTML, unique page titles and meta descriptions, canonical URLs, XML sitemap generation, robots.txt, and mobile-friendly structure ready for Google Search Console submission.',
  },
  {
    question: 'How can I start a website project with ORVIX?',
    answer:
      'You can submit the inquiry form on the Contact page, call +91 90232 81525, email subhanmansuri1110@gmail.com, or message directly on WhatsApp to discuss your requirements.',
  },
];

export const SERVICE_PAGES: Record<ServiceDetailPage['path'], ServiceDetailPage> = {
  '/business-website-development': {
    path: '/business-website-development',
    eyebrow: 'Business Website Development',
    h1: 'Business Website Development in Gujarat & Across India',
    lead: 'Custom, fast, and mobile-friendly websites designed to help shops, local services, growing brands, and startups build credibility and generate real enquiries.',
    introParagraphs: [
      'A clear business website helps potential customers understand what you offer, check your credibility, and contact you in seconds. Whether you run a shop in Visnagar, a service business in Mehsana or Ahmedabad, or a startup serving customers across India, your site should feel trustworthy on every phone and laptop.',
      'I focus on practical, affordable website development built with clean typography, fast loading speeds, structured semantic HTML, and direct WhatsApp, phone, and inquiry form flows so visitors can reach you without friction.',
    ],
    idealFor: [
      'Local shops and retail businesses going online',
      'Service providers, agencies, and independent consultants',
      'Coaching institutes, tuition classes, and clinics',
      'Startups and growing brands launching their web presence',
    ],
    deliverables: [
      {
        title: 'Custom business layout',
        description: 'Tailored sections presenting your services, story, highlights, and clear calls to action.',
      },
      {
        title: 'Mobile-first responsive design',
        description: 'Smooth navigation and readable layouts tuned for phones, tablets, and desktops.',
      },
      {
        title: 'Lead & WhatsApp integration',
        description: 'Working contact forms, click-to-call phone links, email links, and instant WhatsApp enquiry buttons.',
      },
      {
        title: 'Search-ready structure',
        description: 'Clean headings, meta descriptions, canonical URLs, Open Graph previews, and XML sitemap setup.',
      },
    ],
    gujaratNote:
      'Based in Visnagar, Mehsana, Gujarat, I understand what local and regional businesses need—from simple bilingual-ready clarity to fast performance on mobile data—while supporting remote projects for clients across Ahmedabad, Gujarat, and India.',
    relatedProjectIds: ['gadaliya-mobile', 'techy-billbook', 'active-tuition-classes'],
    faqs: [
      {
        question: 'What pages are usually included in a business website?',
        answer:
          'Most business websites include Home, About, Services, Projects or Gallery, and Contact—plus optional dedicated landing pages for core services when helpful for SEO.',
      },
      {
        question: 'Can customers contact me directly on WhatsApp from my website?',
        answer:
          'Yes. I can add a floating WhatsApp button and pre-filled enquiry links so customers reach you directly from any page on mobile or desktop.',
      },
      {
        question: 'Can you redesign my existing business website?',
        answer:
          'Yes. If your current website feels outdated or hard to use on phones, I can refresh its layout, typography, responsiveness, and basic SEO structure.',
      },
    ],
  },
  '/portfolio-website-development': {
    path: '/portfolio-website-development',
    eyebrow: 'Portfolio Website Development',
    h1: 'Portfolio Website Development for Professionals, Creators & Students',
    lead: 'Clean, memorable personal portfolio websites that showcase your work, skills, and story clearly—built to stand out to clients, recruiters, and collaborators across India.',
    introParagraphs: [
      'A resume or social profile can only say so much. A dedicated portfolio website gives you complete control over how visitors experience your projects, design taste, technical skills, and contact options.',
      'I build minimal, fast-loading portfolio websites for students, developers, designers, photographers, freelancers, and independent professionals who want an authentic online presence without cluttered templates.',
    ],
    idealFor: [
      'College students and graduating developers preparing for placements',
      'Freelance designers, developers, editors, and creators',
      'Consultants, doctors, architects, and independent professionals',
      'Job seekers who want a memorable personal web address',
    ],
    deliverables: [
      {
        title: 'Editorial visual presentation',
        description: 'Balanced typography, clean spacing, light/dark mode support, and subtle calm animations.',
      },
      {
        title: 'Structured project case studies',
        description: 'Dedicated cards and detail views explaining purpose, features, tech stack, and live links.',
      },
      {
        title: 'Personal branding & SEO metadata',
        description: 'Unique page title, description, social share preview card, and Person structured data.',
      },
      {
        title: 'Recruiter & client contact flow',
        description: 'Simple inquiry form, downloadable/linked contact details, and WhatsApp or email actions.',
      },
    ],
    gujaratNote:
      'Whether you are a student at a university in Mehsana or Ahmedabad, or a freelancer working remotely across India, your portfolio is delivered responsive, fast, and easy to share on LinkedIn, resumes, and WhatsApp.',
    relatedProjectIds: ['active-tuition-classes', 'criclive'],
    faqs: [
      {
        question: 'Is a portfolio website worth it for students and freshers?',
        answer:
          'Yes. Linking a live, fast portfolio with clear project summaries helps recruiters and freelance clients verify your real skills quickly.',
      },
      {
        question: 'Can my portfolio include light and dark themes?',
        answer:
          'Yes. Clean light and dark mode switching can be built right in while keeping text readable and design balanced in both themes.',
      },
      {
        question: 'Can I add more projects later as I build them?',
        answer:
          'Yes. Projects are organized in clean reusable data structures so adding new case studies or live links later is straightforward.',
      },
    ],
  },
  '/ecommerce-website-development': {
    path: '/ecommerce-website-development',
    eyebrow: 'E-commerce Website Development',
    h1: 'E-commerce Website Development for Growing Brands & Shops',
    lead: 'Clean, responsive online storefronts and product catalogs that make browsing easy on phones and turn website visitors into product enquiries and orders.',
    introParagraphs: [
      'Moving your products online starts with a clear, trustworthy storefront. Shoppers across Gujarat and India browse primarily on smartphones, so product listings, categories, descriptions, and checkout or ordering steps must load quickly and stay easy to understand.',
      'I build custom e-commerce storefronts and WhatsApp-assisted product catalogs tailored to your actual stage—whether you are starting with a curated shop catalog or planning a full online store experience.',
    ],
    idealFor: [
      'Retail shops expanding from offline counters to online browsing',
      'Direct-to-consumer brands launching a focused product line',
      'Wholesale and local suppliers wanting digital product catalogs',
      'Small sellers who want fast mobile ordering or WhatsApp checkout flows',
    ],
    deliverables: [
      {
        title: 'Product catalog & categories',
        description: 'Organized product cards, clear images with descriptive alt text, and easy browsing on mobile.',
      },
      {
        title: 'Responsive shopping experience',
        description: 'Clean product detail layouts designed to reduce friction and load smoothly across devices.',
      },
      {
        title: 'Order & enquiry workflows',
        description: 'Inquiry forms or WhatsApp-assisted order handoff tailored to how your business handles fulfillment.',
      },
      {
        title: 'Product-friendly SEO foundation',
        description: 'Clean URLs, semantic headings, structured metadata, and sitemap indexing support.',
      },
    ],
    gujaratNote:
      'From local retail shops in Visnagar, Mehsana, and Ahmedabad to independent product brands shipping across India, I scope e-commerce builds transparently based on the exact features your store actually needs.',
    relatedProjectIds: ['techy-billbook', 'gadaliya-mobile'],
    faqs: [
      {
        question: 'Can small shops start with a catalog and WhatsApp ordering first?',
        answer:
          'Yes. Many growing businesses start with a fast mobile catalog and WhatsApp/inquiry ordering so customers can browse products immediately without complex setup costs.',
      },
      {
        question: 'Will product pages work well on mobile phones?',
        answer:
          'Yes. Product grids, typography, images, and order/contact actions are designed mobile-first so smartphone shoppers can browse effortlessly.',
      },
      {
        question: 'Do you discuss third-party payment or backend requirements upfront?',
        answer:
          'Yes. Before development begins, we agree on exact store scope—catalog size, order flow, hosting, and any third-party gateway accounts you choose to connect.',
      },
    ],
  },
};

export const SEO_ROUTES: Record<CanonicalPath, SeoRouteMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'ORVIX by Subhan Mansuri — Web Developer in Gujarat',
    description:
      'Subhan Mansuri builds responsive business, portfolio, and e-commerce websites for shops, startups, and professionals across Gujarat and India.',
    h1: 'Modern, thoughtful websites for businesses.',
    priority: '1.0',
    changefreq: 'monthly',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/about': {
    path: '/about',
    label: 'About',
    title: 'About Subhan Mansuri — Founder of ORVIX',
    description:
      'Meet Subhan Mansuri, founder of ORVIX, IT Diploma student at Ganpat University and web developer in Visnagar, Mehsana, Gujarat, with techyboy.live.',
    h1: 'About Subhan Mansuri',
    priority: '0.8',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },
  '/services': {
    path: '/services',
    label: 'Services',
    title: 'Web Development Services | ORVIX by Subhan Mansuri',
    description:
      'Business website development, portfolio websites, e-commerce storefronts, responsive design, redesigns, and basic SEO across Gujarat and India.',
    h1: 'Website Development Services',
    priority: '0.9',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
    serviceName: 'Website Development Services',
    serviceType: 'Web Development',
    serviceDescription:
      'Custom responsive website development including business websites, portfolio websites, e-commerce storefronts, landing pages, redesigns, and basic on-page SEO.',
    faqs: GENERAL_FAQS,
  },
  '/business-website-development': {
    path: '/business-website-development',
    label: 'Business Websites',
    title: 'Business Website Development | ORVIX by Subhan Mansuri',
    description:
      'Custom, mobile-friendly business websites for shops, services, and startups in Visnagar, Mehsana, Ahmedabad, Gujarat, and across India.',
    h1: SERVICE_PAGES['/business-website-development'].h1,
    priority: '0.9',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Business Website Development', path: '/business-website-development' },
    ],
    serviceName: 'Business Website Development',
    serviceType: 'Business Website Development',
    serviceDescription: SERVICE_PAGES['/business-website-development'].lead,
    faqs: SERVICE_PAGES['/business-website-development'].faqs,
  },
  '/portfolio-website-development': {
    path: '/portfolio-website-development',
    label: 'Portfolio Websites',
    title: 'Portfolio Website Development | ORVIX by Subhan Mansuri',
    description:
      'Clean, responsive personal portfolio websites for students, freelancers, creators, and professionals across Gujarat and India.',
    h1: SERVICE_PAGES['/portfolio-website-development'].h1,
    priority: '0.85',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Portfolio Website Development', path: '/portfolio-website-development' },
    ],
    serviceName: 'Portfolio Website Development',
    serviceType: 'Portfolio Website Development',
    serviceDescription: SERVICE_PAGES['/portfolio-website-development'].lead,
    faqs: SERVICE_PAGES['/portfolio-website-development'].faqs,
  },
  '/ecommerce-website-development': {
    path: '/ecommerce-website-development',
    label: 'E-commerce Websites',
    title: 'E-commerce Website Development | ORVIX by Subhan Mansuri',
    description:
      'Mobile-first e-commerce storefronts and product catalogs for retail shops and brands in Gujarat and India, built for smooth browsing and enquiries.',
    h1: SERVICE_PAGES['/ecommerce-website-development'].h1,
    priority: '0.85',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'E-commerce Website Development', path: '/ecommerce-website-development' },
    ],
    serviceName: 'E-commerce Website Development',
    serviceType: 'E-commerce Website Development',
    serviceDescription: SERVICE_PAGES['/ecommerce-website-development'].lead,
    faqs: SERVICE_PAGES['/ecommerce-website-development'].faqs,
  },
  '/projects': {
    path: '/projects',
    label: 'Projects',
    title: 'Projects & Case Studies | ORVIX by Subhan Mansuri',
    description:
      'View verified website and web app projects by Subhan Mansuri: Gadaliya Mobile Shop, Techy BillBook, Active Tuition Classes UI concept, and CricLive.',
    h1: 'Projects & Case Studies',
    priority: '0.85',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
    ],
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    title: 'Contact ORVIX — Subhan Mansuri, Web Developer',
    description:
      'Contact Subhan Mansuri for business, portfolio, or e-commerce website development across Gujarat and India via WhatsApp, phone, email, or inquiry form.',
    h1: "Let's talk about your website.",
    priority: '0.8',
    changefreq: 'monthly',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
};

export const ALL_CANONICAL_PATHS: CanonicalPath[] = [
  '/',
  '/about',
  '/services',
  '/business-website-development',
  '/portfolio-website-development',
  '/ecommerce-website-development',
  '/projects',
  '/contact',
];

export function normalizePathname(rawPathname: string): string {
  if (!rawPathname || rawPathname === '/') return '/';
  const cleaned = rawPathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function getRouteMeta(rawPathname: string): SeoRouteMeta | null {
  const normalized = normalizePathname(rawPathname);
  if (normalized in SEO_ROUTES) {
    return SEO_ROUTES[normalized as CanonicalPath];
  }
  return null;
}

export function buildJsonLdGraph(route: SeoRouteMeta): Record<string, unknown> {
  const canonicalUrl = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: DEVELOPER_NAME,
      alternateName: SITE_NAME,
      url: `${SITE_URL}/`,
      image: OG_IMAGE_URL,
      jobTitle: 'Founder of ORVIX | Web Designer & Developer',
      description:
        'Web developer in Visnagar, Mehsana, Gujarat, and IT Diploma student at Ganpat University, building clean, fast, responsive websites for businesses across Gujarat and India.',
      email: `mailto:${CONTACT.email}`,
      telephone: CONTACT.phoneTel,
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
        url: CONTACT.techyboyUrl,
      },
      knowsAbout: [
        'Business Website Development',
        'Portfolio Website Development',
        'E-commerce Website Development',
        'Responsive Web Design',
        'Basic SEO',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: SEO_ROUTES['/'].description,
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
  ];

  if (route.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: route.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${crumb.path}`,
      })),
    });
  }

  if (route.serviceName && route.serviceType && route.serviceDescription) {
    graph.push({
      '@type': 'Service',
      name: route.serviceName,
      serviceType: route.serviceType,
      description: route.serviceDescription,
      url: canonicalUrl,
      provider: { '@id': `${SITE_URL}/#person` },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Gujarat' },
        { '@type': 'Country', name: 'India' },
      ],
    });
  }

  if (route.faqs && route.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
