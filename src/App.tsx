import { type FormEvent, useEffect, useRef, useState } from 'react';
import aboutPortraitCutout from './assets/about-subhan-cutout.webp';
import profilePhoto from './assets/subhan-mansuri.jpg';
import {
  AboutSeoPage,
  ContactSeoPage,
  NotFoundPage,
  ProjectsSeoPage,
  ServiceDetailSeoPage,
  ServicesSeoPage,
} from './components/SeoPages';
import {
  buildJsonLdGraph,
  type CanonicalPath,
  getRouteMeta,
  normalizePathname,
  SEO_ROUTES,
  SITE_NAME,
  SITE_URL,
} from './seo/siteData';
import {
  auth,
  deleteInquiry,
  fetchCustomerInquiries,
  INQUIRY_LIMITS,
  INQUIRY_STATUSES,
  type InquiryRecord,
  type InquiryStatus,
  isAdminUser,
  onAuthStateChanged,
  type ProjectType,
  signInAdminWithGoogle,
  signOutAdmin,
  submitCustomerInquiry,
  updateInquiryStatus,
  type User,
} from './firebase';

type PageId = 'home' | 'about' | 'projects' | 'services' | 'contact';
type Theme = 'light' | 'dark';
type NeedOption = 'Business website' | 'UI design' | 'Animations' | 'Something else';

const PAGES: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

const NEED_TO_PROJECT_TYPE: Record<NeedOption, { projectType: ProjectType; prefix?: string }> = {
  'Business website': { projectType: 'Business website' },
  'UI design': { projectType: 'Clean, modern UI' },
  Animations: { projectType: 'Other', prefix: 'Animations — ' },
  'Something else': { projectType: 'Other' },
};

const NEED_OPTIONS: NeedOption[] = [
  'Business website',
  'UI design',
  'Animations',
  'Something else',
];

const HERO_PILLARS = [
  {
    title: 'Clean design',
    description: 'Airy layouts with clear typography that make your business easy to trust.',
  },
  {
    title: 'Gentle motion',
    description: 'Subtle transitions that feel calm and polished without distracting visitors.',
  },
  {
    title: 'Built for business',
    description: 'Pages structured to show what you offer and help customers reach you fast.',
  },
];

const SERVICES: { num: string; title: string; description: string; path?: CanonicalPath }[] = [
  {
    num: '01',
    title: 'Business Websites',
    description: 'Professional websites for local shops and businesses.',
    path: '/business-website-development',
  },
  {
    num: '02',
    title: 'Portfolio Websites',
    description: 'Personal portfolio websites to showcase your work.',
    path: '/portfolio-website-development',
  },
  {
    num: '03',
    title: 'Landing Pages',
    description: 'Modern landing pages to introduce your services.',
    path: '/services',
  },
  {
    num: '04',
    title: 'Responsive Design',
    description: 'Websites that work smoothly on mobile and desktop.',
    path: '/services',
  },
  {
    num: '05',
    title: 'Website Redesign',
    description: 'Modern refreshes for outdated websites to improve performance and appeal.',
    path: '/services',
  },
  {
    num: '06',
    title: 'Basic SEO',
    description: 'Foundational optimization to help your site rank higher in search results.',
    path: '/services',
  },
];

const MARQUEE_ITEMS = [
  'Business websites',
  'Clean, modern UI',
  'Simple animations',
  'Mobile-friendly',
];

const HERO_TITLE_WORDS: { text: string; accent?: boolean }[] = [
  { text: 'Modern,' },
  { text: 'thoughtful' },
  { text: 'websites' },
  { text: 'for' },
  { text: 'businesses.', accent: true },
];

function getInitialTheme(): Theme {
  try {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function shouldShowHiddenInbox(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('inbox') === '1' || window.location.hash === '#inbox';
  } catch {
    return false;
  }
}

const WHATSAPP_NUMBER = '919023281525';

function buildWhatsAppUrl(details: {
  name?: string;
  contact?: string;
  need?: NeedOption;
  message?: string;
}): string {
  const name = details.name?.trim();
  const contact = details.contact?.trim();
  const need = details.need;
  const msg = details.message?.trim();

  const lines: string[] = ['Hi Subhan,'];
  if (name || contact || msg) {
    lines.push("I'd like to discuss a website project.");
    if (name) lines.push(`Name: ${name}`);
    if (contact) lines.push(`Contact: ${contact}`);
    if (need) lines.push(`Need: ${need}`);
    if (msg) lines.push(`Details: ${msg}`);
  } else {
    lines.push("I'd like to talk about building a website for my business.");
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/',
  );
  const [activeSection, setActiveSection] = useState<PageId>('home');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isHomeRoute = pathname === '/';
  const currentRouteMeta = getRouteMeta(pathname);

  // Customer inquiry form state
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [selectedNeed, setSelectedNeed] = useState<NeedOption>('Business website');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string>(() => buildWhatsAppUrl({}));

  // Calm reveal observers: section top divider lines + project cards tilt-up settle
  const [drawnSections, setDrawnSections] = useState<Record<string, boolean>>({});
  const [projectsInView, setProjectsInView] = useState(false);

  // Sync document head metadata, robots directive, canonical URL, and JSON-LD per route
  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const setMetaTag = (selector: string, attr: 'content' | 'href', value: string) => {
      const el = document.querySelector<HTMLElement>(selector);
      if (el) el.setAttribute(attr, value);
    };

    if (!meta) {
      document.title = `Page Not Found | ${SITE_NAME}`;
      setMetaTag('meta[name="robots"]', 'content', 'noindex, follow');
      setMetaTag(
        'meta[name="description"]',
        'content',
        'The requested page could not be found on ORVIX.',
      );
      setMetaTag('link[rel="canonical"]', 'href', `${SITE_URL}/`);
      const jsonLdEl = document.getElementById('seo-jsonld');
      if (jsonLdEl) jsonLdEl.textContent = '';
      return;
    }

    const canonicalUrl = meta.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${meta.path}`;
    document.title = meta.title;
    setMetaTag('meta[name="robots"]', 'content', 'index, follow');
    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);
    setMetaTag('link[rel="canonical"]', 'href', canonicalUrl);

    const jsonLdEl = document.getElementById('seo-jsonld');
    if (jsonLdEl) {
      jsonLdEl.textContent = JSON.stringify(buildJsonLdGraph(meta));
    }
  }, [pathname]);

  useEffect(() => {
    if (!isHomeRoute) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDrawnSections({ devices: true, about: true, projects: true, services: true, contact: true });
      setProjectsInView(true);
      return;
    }

    const ruledIds: string[] = ['devices', 'about', 'projects', 'services', 'contact'];
    const ruledEls = ruledIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const projectsGrid = document.querySelector('.projects-grid');

    const lineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setDrawnSections((prev) =>
              prev[entry.target.id] ? prev : { ...prev, [entry.target.id]: true },
            );
            lineObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    ruledEls.forEach((el) => lineObserver.observe(el));

    const cardsObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setProjectsInView(true);
          cardsObserver.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    );

    if (projectsGrid) {
      cardsObserver.observe(projectsGrid);
    }

    return () => {
      lineObserver.disconnect();
      cardsObserver.disconnect();
    };
  }, [isHomeRoute]);

  // Hidden owner inbox (only opened via ?inbox=1 or #inbox URL, no label on public page)
  const [inboxVisible, setInboxVisible] = useState<boolean>(shouldShowHiddenInbox);
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [inboxLoading, setInboxLoading] = useState(false);
  const [inboxError, setInboxError] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (shouldShowHiddenInbox()) {
        setInboxVisible(true);
        window.setTimeout(() => {
          document.getElementById('owner-inbox')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!isHomeRoute) return;
    const elements = PAGES.map((p) => document.getElementById(p.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as PageId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomeRoute]);

  useEffect(() => {
    if (shouldShowHiddenInbox()) {
      setActiveSection('contact');
      window.setTimeout(() => {
        document.getElementById('owner-inbox')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    if (!isHomeRoute) return;
    const hash = window.location.hash.slice(1) as PageId;
    if (PAGES.some((p) => p.id === hash)) {
      setActiveSection(hash);
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [isHomeRoute]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const loadInbox = async () => {
    setInboxLoading(true);
    setInboxError('');
    try {
      const items = await fetchCustomerInquiries();
      setInquiries(items);
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Could not load inquiries.');
    } finally {
      setInboxLoading(false);
    }
  };

  useEffect(() => {
    if (authReady && inboxVisible && isAdminUser(user)) {
      void loadInbox();
    }
  }, [authReady, inboxVisible, user]);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Ignore storage errors
    }
  };

  const navigateToPath = (targetPath: CanonicalPath) => {
    setMenuOpen(false);
    try {
      window.history.pushState(null, '', targetPath);
    } catch {
      // Ignore history restriction
    }
    setPathname(targetPath);
    if (targetPath === '/') {
      setActiveSection('home');
    } else if (
      targetPath === '/about' ||
      targetPath === '/projects' ||
      targetPath === '/services' ||
      targetPath === '/contact'
    ) {
      setActiveSection(targetPath.slice(1) as PageId);
    } else {
      setActiveSection('services');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (target: PageId) => {
    setMenuOpen(false);
    setActiveSection(target);
    if (!isHomeRoute) {
      const targetPath: CanonicalPath = target === 'home' ? '/' : (`/${target}` as CanonicalPath);
      navigateToPath(targetPath);
      return;
    }
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    try {
      window.history.replaceState(null, '', `#${target}`);
    } catch {
      // Ignore history restriction
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (isHomeRoute) {
      setActiveSection('home');
      try {
        window.history.replaceState(null, '', '#home');
      } catch {
        // Ignore history restriction
      }
    }
  };

  const handleInquirySubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    const trimmedName = customerName.trim();
    const trimmedContact = customerContact.trim();
    const trimmedMessage = message.trim();

    if (
      trimmedName.length < INQUIRY_LIMITS.name.min ||
      trimmedName.length > INQUIRY_LIMITS.name.max
    ) {
      setSubmitError(
        `Please enter your name (${INQUIRY_LIMITS.name.min}–${INQUIRY_LIMITS.name.max} characters).`,
      );
      return;
    }
    if (
      trimmedContact.length < INQUIRY_LIMITS.contact.min ||
      trimmedContact.length > INQUIRY_LIMITS.contact.max
    ) {
      setSubmitError(
        `Please enter your phone number or email (${INQUIRY_LIMITS.contact.min}–${INQUIRY_LIMITS.contact.max} characters).`,
      );
      return;
    }
    if (
      trimmedMessage.length < INQUIRY_LIMITS.message.min ||
      trimmedMessage.length > INQUIRY_LIMITS.message.max
    ) {
      setSubmitError(
        `Please tell me about your business (${INQUIRY_LIMITS.message.min}–${INQUIRY_LIMITS.message.max} characters).`,
      );
      return;
    }

    const mapped = NEED_TO_PROJECT_TYPE[selectedNeed];
    const finalMessage = mapped.prefix
      ? `${mapped.prefix}${trimmedMessage}`.slice(0, INQUIRY_LIMITS.message.max)
      : trimmedMessage;

    const whatsappSummaryUrl = buildWhatsAppUrl({
      name: trimmedName,
      contact: trimmedContact,
      need: selectedNeed,
      message: trimmedMessage,
    });

    setSubmitting(true);
    try {
      await submitCustomerInquiry({
        name: trimmedName,
        contact: trimmedContact,
        projectType: mapped.projectType,
        message: finalMessage,
      });
      setLastWhatsAppUrl(whatsappSummaryUrl);
      setCustomerName('');
      setCustomerContact('');
      setSelectedNeed('Business website');
      setMessage('');
      setSubmitted(true);
      if (inboxVisible && isAdminUser(user)) {
        void loadInbox();
      }
    } catch (err) {
      setLastWhatsAppUrl(whatsappSummaryUrl);
      setSubmitError(
        err instanceof Error
          ? `Could not save to the database right now. Please tap "Send on WhatsApp" below so your message reaches Subhan instantly.`
          : 'Could not save to the database right now. Please tap "Send on WhatsApp" below.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id: string, nextStatus: InquiryStatus) => {
    setInboxError('');
    try {
      await updateInquiryStatus(id, nextStatus);
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)),
      );
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Unable to update status.');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    setInboxError('');
    try {
      await deleteInquiry(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setInboxError(err instanceof Error ? err.message : 'Unable to remove inquiry.');
    }
  };

  const adminSignedIn = isAdminUser(user);
  const defaultWhatsAppUrl = buildWhatsAppUrl({});

  const inquiryCardElement = (
    <div className="inquiry-card">
      <h3>Interested in working together?</h3>

      {submitted ? (
        <div className="inquiry-success">
          <p className="form-feedback form-feedback-ok">
            Thank you! Your inquiry has been saved. Subhan will contact you shortly.
          </p>
          <p className="whatsapp-note">Want a faster reply? Send your details on WhatsApp.</p>
          <div className="inquiry-actions">
            <a
              href={lastWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn whatsapp-btn"
            >
              Send on WhatsApp →
            </a>
            <button
              type="button"
              className="btn-outline"
              onClick={() => setSubmitted(false)}
            >
              Send another inquiry
            </button>
          </div>
        </div>
      ) : (
        <form className="inquiry-form" onSubmit={handleInquirySubmit} noValidate>
          <div className="field">
            <label htmlFor="inquiry-name">Your name</label>
            <input
              id="inquiry-name"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Rahul Patel"
              minLength={INQUIRY_LIMITS.name.min}
              maxLength={INQUIRY_LIMITS.name.max}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="inquiry-contact">Phone number or email</label>
            <input
              id="inquiry-contact"
              type="text"
              value={customerContact}
              onChange={(e) => setCustomerContact(e.target.value)}
              placeholder="e.g. 9876543210 or name@example.com"
              minLength={INQUIRY_LIMITS.contact.min}
              maxLength={INQUIRY_LIMITS.contact.max}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="inquiry-type">What do you need?</label>
            <select
              id="inquiry-type"
              value={selectedNeed}
              onChange={(e) => setSelectedNeed(e.target.value as NeedOption)}
            >
              {NEED_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="inquiry-message">About your business</label>
            <textarea
              id="inquiry-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. We are an architecture studio looking to showcase past projects and take client bookings."
              minLength={INQUIRY_LIMITS.message.min}
              maxLength={INQUIRY_LIMITS.message.max}
              required
            />
          </div>

          {submitError && (
            <p className="form-feedback form-feedback-err" role="alert">
              {submitError}
            </p>
          )}

          <div className="inquiry-submit-stack">
            <button type="submit" className="pill-btn pill-btn-full" disabled={submitting}>
              {submitting ? 'Sending...' : 'Send inquiry'}
            </button>
            <p className="whatsapp-note whatsapp-note-center">Want a faster reply?</p>
            <a
              href={buildWhatsAppUrl({
                name: customerName,
                contact: customerContact,
                need: selectedNeed,
                message,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-text-link"
            >
              Chat directly on WhatsApp →
            </a>
          </div>
        </form>
      )}
    </div>
  );

  const adminInboxElement = inboxVisible ? (
    <div id="owner-inbox" className="inbox-panel">
      {!authReady ? (
        <p className="inbox-meta">Checking account...</p>
      ) : !user ? (
        <div className="inbox-head">
          <span className="inbox-meta">
            Sign in with your portfolio Google account to view customer inquiries.
          </span>
          <button
            type="button"
            className="btn-outline"
            onClick={() => void signInAdminWithGoogle()}
          >
            Sign in with Google
          </button>
        </div>
      ) : !adminSignedIn ? (
        <div className="inbox-head">
          <span className="inbox-meta">
            Signed in as {user.email}. Only the portfolio owner can view inquiries.
          </span>
          <button
            type="button"
            className="btn-outline"
            onClick={() => void signOutAdmin()}
          >
            Sign out
          </button>
        </div>
      ) : (
        <>
          <div className="inbox-head">
            <strong>Saved Inquiries ({inquiries.length})</strong>
            <div className="inbox-head-actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => void loadInbox()}
                disabled={inboxLoading}
              >
                {inboxLoading ? 'Refreshing...' : 'Refresh'}
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => void signOutAdmin()}
              >
                Sign out
              </button>
            </div>
          </div>

          {inboxError && (
            <p className="form-feedback form-feedback-err" role="alert">
              {inboxError}
            </p>
          )}

          {inboxLoading && inquiries.length === 0 ? (
            <p className="inbox-meta">Loading inquiries...</p>
          ) : inquiries.length === 0 ? (
            <p className="inbox-meta">No customer inquiries submitted yet.</p>
          ) : (
            <div className="inbox-list">
              {inquiries.map((item) => (
                <div key={item.id} className="inbox-item">
                  <div className="inbox-item-top">
                    <div>
                      <strong>{item.name}</strong>{' '}
                      <span className="inbox-meta">· {item.contact}</span>
                    </div>
                    <span className="inbox-meta">
                      {item.projectType}
                      {item.createdAt ? ` · ${item.createdAt.toLocaleDateString()}` : ''}
                    </span>
                  </div>
                  <p className="inbox-msg">{item.message}</p>
                  <div className="inbox-controls">
                    <select
                      aria-label={`Status for ${item.name}`}
                      value={item.status}
                      onChange={(e) =>
                        void handleStatusChange(item.id, e.target.value as InquiryStatus)
                      }
                    >
                      {INQUIRY_STATUSES.map((statusOption) => (
                        <option key={statusOption} value={statusOption}>
                          {statusOption}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => void handleDeleteInquiry(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  ) : null;

  return (
    <div className="fade-in-page">
      <header className="site-header">
        <div className="wrap">
          <div className="header-inner">
            <a
              href="/"
              className="brand-wordmark"
              onClick={(e) => {
                e.preventDefault();
                if (isHomeRoute) {
                  navigateTo('home');
                } else {
                  navigateToPath('/');
                }
              }}
            >
              <span className="brand-main">ORVIX</span>
              <span className="brand-sub">BY SUBHAN MANSURI</span>
            </a>

            <div className="header-controls">
              <span className="avail-pill">
                <span className="avail-dot" aria-hidden="true" />
                available for work
              </span>

              <button
                type="button"
                className="theme-pill"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {theme === 'dark' ? 'Light' : 'Dark mode'}
              </button>

              <button
                ref={menuButtonRef}
                type="button"
                className="menu-btn"
                aria-label="Menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <i />
                <i />
                <i />
              </button>
            </div>

            <nav ref={menuRef} className={`nav-dropdown${menuOpen ? ' open' : ''}`} aria-label="Primary">
              {PAGES.map((item) => (
                <a
                  key={item.id}
                  href={isHomeRoute ? `#${item.id}` : item.id === 'home' ? '/' : `/${item.id}`}
                  className={activeSection === item.id ? 'active' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="wrap portfolio-main">
        {!currentRouteMeta ? (
          <NotFoundPage onNavigatePath={navigateToPath} />
        ) : pathname === '/about' ? (
          <AboutSeoPage onNavigatePath={navigateToPath} whatsappUrl={defaultWhatsAppUrl} />
        ) : pathname === '/services' ? (
          <ServicesSeoPage onNavigatePath={navigateToPath} whatsappUrl={defaultWhatsAppUrl} />
        ) : pathname === '/business-website-development' ||
          pathname === '/portfolio-website-development' ||
          pathname === '/ecommerce-website-development' ? (
          <ServiceDetailSeoPage
            pagePath={pathname}
            onNavigatePath={navigateToPath}
            whatsappUrl={defaultWhatsAppUrl}
          />
        ) : pathname === '/projects' ? (
          <ProjectsSeoPage onNavigatePath={navigateToPath} whatsappUrl={defaultWhatsAppUrl} />
        ) : pathname === '/contact' ? (
          <ContactSeoPage
            onNavigatePath={navigateToPath}
            whatsappUrl={defaultWhatsAppUrl}
            inquiryCard={inquiryCardElement}
            adminInbox={adminInboxElement}
          />
        ) : (
        <>
        {/* 1. Hero */}
        <section id="home" className="section-block section-hero">
          <div className="hero-grid">
            <div>
              <div className="hero-intro">
                <p className="hero-intro-name">Hi, I&apos;m Subhan Mansuri.</p>
                <p className="hero-intro-role">Founder of ORVIX | Web Designer &amp; Developer.</p>
              </div>
              <h1 className="hero-title">
                {HERO_TITLE_WORDS.map((word, idx) => (
                  <span key={word.text} className="word-mask">
                    <span
                      className={`word-slide word-delay-${idx}${word.accent ? ' word-accent' : ''}`}
                    >
                      {word.text}
                    </span>
                  </span>
                ))}
              </h1>
              <p className="hero-subtitle">
                From growing brands to independent studios, I build fast, thoughtfully crafted
                websites that convert visitors into clients.
              </p>
              <div className="hero-actions">
                <a
                  href="#contact"
                  className="pill-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('contact');
                  }}
                >
                  Get in touch
                </a>
                <a
                  href="#projects"
                  className="pill-btn-outline"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('projects');
                  }}
                >
                  View projects
                </a>
              </div>
            </div>

            <div className="hero-photo-wrap">
              <figure className="hero-photo-figure">
                <div className="hero-photo-stage">
                  <div className="arch-back arch-back-2" aria-hidden="true" />
                  <div className="arch-back arch-back-1" aria-hidden="true" />
                  <div className="arch-frame">
                    <img
                      src={profilePhoto}
                      width={640}
                      height={800}
                      fetchPriority="high"
                      decoding="async"
                      alt="Subhan Mansuri, freelance web developer in Gujarat and India, standing with arms crossed"
                    />
                  </div>
                </div>
                <figcaption className="hero-photo-caption">
                  Web design <span className="hero-caption-sep" aria-hidden="true">·</span> Clean UI{' '}
                  <span className="hero-caption-sep" aria-hidden="true">·</span> Fast sites
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="hero-pillars">
            {HERO_PILLARS.map((pillar) => (
              <div key={pillar.title} className="pillar-item">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="hero-marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="marquee-group">
                  {[0, 1].map((rep) =>
                    MARQUEE_ITEMS.map((item) => (
                      <span key={`${dup}-${rep}-${item}`} className="contents">
                        <span className="marquee-word">{item}</span>
                        <span className="marquee-star">✦</span>
                      </span>
                    )),
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 1.5. Built for every screen (Pure CSS 3D Laptop + Phone) */}
        <section
          id="devices"
          className={`section-block section-ruled section-devices${drawnSections.devices ? ' line-drawn' : ''}`}
        >
          <span className="section-label">Responsive design</span>
          <h2 className="section-heading devices-heading">
            Looks great on <em>every screen.</em>
          </h2>

          <div className="dev" aria-hidden="true">
            <div className="rigw">
              <div className="rig">
                <div className="rig-shadow" />

                <div className="lap-base">
                  <div className="lap-keys" />
                  <div className="lap-pad" />
                </div>

                <div className="lap-edge" />

                <div className="lap-screen">
                  <div className="mini-screen mini-lap">
                    <div className="mini-lap-bar">
                      <span className="mini-lap-brand">ORVIX</span>
                      <span className="mini-lap-pill">available</span>
                    </div>

                    <div className="mini-lap-hero">
                      <div className="mini-lap-copy">
                        <div className="mini-lap-title">
                          Simple, beautiful websites for <em>local businesses.</em>
                        </div>
                        <p className="mini-lap-sub">
                          Fast, easy-to-use websites that look great on every phone.
                        </p>
                        <span className="mini-btn">Get in touch</span>
                      </div>
                      <div className="mini-lap-arch">
                        <img src={profilePhoto} alt="" />
                      </div>
                    </div>

                    <div className="mini-lap-tiles">
                      <span className="mini-tile mini-tile-peach" />
                      <span className="mini-tile mini-tile-green" />
                      <span className="mini-tile mini-tile-blue" />
                    </div>
                  </div>
                </div>

                <div className="phone-body">
                  <div className="mini-screen mini-phone">
                    <div className="mini-phone-bar">
                      <span className="mini-phone-brand">ORVIX</span>
                      <span className="mini-phone-dot" />
                    </div>

                    <div className="mini-phone-title">
                      Websites for <em>local businesses.</em>
                    </div>
                    <p className="mini-phone-sub">Fast and easy to use.</p>
                    <span className="mini-btn mini-btn-sm">Get in touch</span>

                    <div className="mini-phone-tiles">
                      <span className="mini-tile mini-tile-peach" />
                      <span className="mini-tile mini-tile-green" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. About */}
        <section
          id="about"
          className={`section-block section-ruled${drawnSections.about ? ' line-drawn' : ''}`}
        >
          <div className="about-grid">
            <div className="about-side">
              <h2 className="section-heading">About Me</h2>

              <div className="about-portrait-stage">
                <div className="about-name-back" aria-hidden="true">
                  <span>Subhan</span>
                  <em>Mansuri</em>
                </div>
                <img
                  className="about-cutout-img"
                  src={aboutPortraitCutout}
                  width={900}
                  height={642}
                  loading="lazy"
                  decoding="async"
                  alt="Subhan Mansuri, web developer in Visnagar, Mehsana, Gujarat, wearing a peach striped shirt"
                />
              </div>
            </div>

            <div className="about-copy">
              <p className="about-lead">
                I&apos;m a web developer in Visnagar, Mehsana, Gujarat, and an IT Diploma student at
                Ganpat University, Mehsana.
              </p>
              <p>
                I enjoy building modern, responsive websites that solve real problems and help
                businesses get online. Lately, I am exploring AI-powered solutions and emerging web
                tools.
              </p>
              <p>
                I build client websites with{' '}
                <a
                  href="https://techyboy.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-accent-link"
                >
                  techyboy.live
                </a>
                , collaborating on real-world projects and continuously sharpening my skills.
              </p>

              <div className="about-columns">
                <div className="about-col">
                  <h3>My goal</h3>
                  <p>To grow into a skilled full-stack developer and build useful digital products.</p>
                </div>
                <div className="about-col">
                  <h3>Currently learning</h3>
                  <p>Advanced backend architecture, database design, and integrating AI APIs.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Projects */}
        <section
          id="projects"
          className={`section-block section-ruled${drawnSections.projects ? ' line-drawn' : ''}`}
        >
          <div className="projects-header">
            <h2 className="section-heading">Projects</h2>
            <p className="projects-sub">
              Websites and apps built for businesses and teams.{' '}
              <a
                href="/projects"
                className="inline-accent-link"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPath('/projects');
                }}
              >
                View case studies →
              </a>
            </p>
          </div>

          <div className="projects-grid">
            {/* Project 1: Gadaliya Mobile */}
            <a
              className={`project-card project-card-0${projectsInView ? ' card-in' : ''}`}
              href="https://gadaliyamobile.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="project-cover cover-gadaliya" aria-hidden="true">
                <div className="gm-stage">
                  <div className="gm-skin gm-skin-left" />
                  <div className="gm-skin gm-skin-right" />
                  <div className="gm-phone">
                    <div className="gm-phone-screen">
                      <div className="gm-phone-notch" />
                      <span className="gm-phone-badge">GM</span>
                      <div className="gm-phone-line" />
                      <div className="gm-phone-line gm-phone-line-short" />
                    </div>
                  </div>
                </div>
                <span className="cover-pill">Skins · Lamination · Repair</span>
              </div>

              <div className="project-body">
                <h3>Gadaliya Mobile</h3>
                <p>
                  A website for a mobile lamination, custom skin and repair shop in Visnagar,
                  Gujarat.
                </p>
                <div className="project-tags">
                  <span>Business website</span>
                  <span>Visnagar</span>
                </div>
                <span className="project-visit">Visit website →</span>
              </div>
            </a>

            {/* Project 2: TechyBillBook */}
            <a
              className={`project-card project-card-1${projectsInView ? ' card-in' : ''}`}
              href="https://techy-billbook.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="project-cover cover-techy" aria-hidden="true">
                <div className="tb-stage">
                  <div className="tb-receipt">
                    <div className="tb-row">
                      <span>Atta 5 kg</span>
                      <span>₹240</span>
                    </div>
                    <div className="tb-row">
                      <span>Dal 1 kg</span>
                      <span>₹130</span>
                    </div>
                    <div className="tb-row">
                      <span>Oil 1 L</span>
                      <span>₹145</span>
                    </div>
                    <div className="tb-total">
                      <span>Total</span>
                      <span>₹515</span>
                    </div>
                  </div>
                  <div className="tb-chart">
                    <span className="tb-bar tb-bar-1" />
                    <span className="tb-bar tb-bar-2" />
                    <span className="tb-bar tb-bar-3" />
                    <span className="tb-bar tb-bar-4" />
                    <span className="tb-bar tb-bar-5" />
                  </div>
                </div>
                <span className="cover-pill">Udhar Khata</span>
              </div>

              <div className="project-body">
                <h3>TechyBillBook</h3>
                <p>
                  Offline-first billing for kirana stores, with Udhar Khata, sales analytics and
                  Gujarati + English support.
                </p>
                <div className="project-tags">
                  <span>Web app</span>
                  <span>Offline-first</span>
                  <span>Gujarati + English</span>
                </div>
                <span className="project-visit">Visit website →</span>
              </div>
            </a>

            {/* Project 3: CricLive */}
            <a
              className={`project-card project-card-2${projectsInView ? ' card-in' : ''}`}
              href="https://cricklive-owncricketmatches.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="project-cover cover-cric" aria-hidden="true">
                <div className="cl-scoreboard">
                  <div className="cl-top">
                    <span className="cl-live">
                      <span className="cl-live-dot" />
                      LIVE
                    </span>
                    <span className="cl-overs">17.2 ov</span>
                  </div>
                  <div className="cl-score">IND 156/4</div>
                  <div className="cl-balls">
                    <span className="cl-ball">1</span>
                    <span className="cl-ball">0</span>
                    <span className="cl-ball cl-ball-four">4</span>
                    <span className="cl-ball cl-ball-wicket">W</span>
                    <span className="cl-ball cl-ball-six">6</span>
                    <span className="cl-ball">2</span>
                  </div>
                </div>
                <span className="cover-pill">Audio commentary</span>
              </div>

              <div className="project-body">
                <h3>CricLive</h3>
                <p>
                  Score cricket matches ball by ball, with live scorecards, a match manager,
                  spectator view and audio commentary.
                </p>
                <div className="project-tags">
                  <span>Web app</span>
                  <span>Live scoring</span>
                </div>
                <span className="project-visit">Visit website →</span>
              </div>
            </a>
          </div>
        </section>

        {/* 4. Services */}
        <section
          id="services"
          className={`section-block section-ruled${drawnSections.services ? ' line-drawn' : ''}`}
        >
          <h2 className="section-heading">My Services</h2>
          <p className="services-subtitle">
            Web development and design services tailored to your needs.
          </p>

          <div className="services-grid">
            {SERVICES.map((service) =>
              service.path ? (
                <a
                  key={service.num}
                  href={service.path}
                  className="service-card seo-link-card"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToPath(service.path!);
                  }}
                >
                  <span className="service-num">{service.num}</span>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                  <span className="project-visit service-card-link">Learn more →</span>
                </a>
              ) : (
                <div key={service.num} className="service-card">
                  <span className="service-num">{service.num}</span>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                </div>
              ),
            )}
          </div>

          <div className="services-cta hero-actions">
            <a
              href="#contact"
              className="pill-btn"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('contact');
              }}
            >
              Start your website
            </a>
            <a
              href="/services"
              className="text-link-underline"
              onClick={(e) => {
                e.preventDefault();
                navigateToPath('/services');
              }}
            >
              View all services
            </a>
          </div>
        </section>

        {/* 5. Contact */}
        <section
          id="contact"
          className={`section-block section-contact section-ruled${drawnSections.contact ? ' line-drawn' : ''}`}
        >
          <div className="contact-grid">
            <div>
              <h2 className="section-heading">Let&apos;s talk about your website.</h2>
              <p className="contact-sub">
                Tell me about your business and what you&apos;d like your website to do.
              </p>

              <div className="contact-rows">
                <div className="contact-row">
                  <span>Phone</span>
                  <a href="tel:+919023281525">+91 90232 81525</a>
                </div>
                <div className="contact-row">
                  <span>Email</span>
                  <a href="mailto:subhanmansuri1110@gmail.com">subhanmansuri1110@gmail.com</a>
                </div>
                <div className="contact-row">
                  <span>WhatsApp</span>
                  <a
                    href={buildWhatsAppUrl({})}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>
            </div>

            {inquiryCardElement}
          </div>

          {adminInboxElement}
        </section>
        </>
        )}
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <nav className="footer-seo-nav" aria-label="Footer navigation">
            {Object.values(SEO_ROUTES).map((route) => (
              <a
                key={route.path}
                href={route.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPath(route.path);
                }}
              >
                {route.label}
              </a>
            ))}
          </nav>
          <div className="footer-inner">
            <span>© 2026 ORVIX · by Subhan Mansuri</span>
            <button type="button" className="back-to-top" onClick={scrollToTop}>
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl({})}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.01c-.24.68-1.42 1.31-1.95 1.38-.5.07-1.13.1-1.83-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2 1.11.99 2.04 1.29 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
        </svg>
      </a>
    </div>
  );
}
