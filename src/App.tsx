import { type FormEvent, useEffect, useRef, useState } from 'react';
import profilePhoto from './assets/subhan-mansuri.jpg';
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
  PROJECT_TYPES,
  type ProjectType,
  signInAdminWithGoogle,
  signOutAdmin,
  submitCustomerInquiry,
  updateInquiryStatus,
  type User,
} from './firebase';

type PageId = 'home' | 'about' | 'projects' | 'services' | 'contact';
type Theme = 'light' | 'dark';

const PAGES: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

const PROJECTS = [
  {
    code: 'GM',
    title: 'Gadaliya Mobile',
    description:
      'Website for a mobile lamination, custom skins and repairing shop in Visnagar, Gujarat.',
    tags: ['Business website', 'Visnagar'],
    url: 'https://gadaliyamobile.vercel.app/',
  },
  {
    code: 'TB',
    title: 'TechyBillBook',
    description:
      'Offline-first Kirana billing, Udhar Khata and analytics app with Gujarati and English support.',
    tags: ['Web app', 'Offline-first', 'Gujarati + English'],
    url: 'https://techy-billbook.vercel.app/',
  },
  {
    code: 'CL',
    title: 'CricLive',
    description:
      'Real-time ball-by-ball cricket scoring app with live scorecards, match manager, spectator view, bowler management and audio commentary effects.',
    tags: ['Web app', 'Live scoring'],
    url: 'https://cricklive-owncricketmatches.vercel.app/',
  },
];

function getInitialTheme(): Theme {
  try {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<PageId>('home');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Customer interest form state
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [projectType, setProjectType] = useState<ProjectType>('Business website');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Owner inbox (admin-only read access to customer inquiries)
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [inboxLoading, setInboxLoading] = useState(false);
  const [inboxError, setInboxError] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Track which sequential section is visible in the viewport
  useEffect(() => {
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
  }, []);

  // Scroll to initial hash section if present
  useEffect(() => {
    const hash = window.location.hash.slice(1) as PageId;
    if (PAGES.some((p) => p.id === hash)) {
      setActiveSection(hash);
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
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
    if (authReady && inboxOpen && isAdminUser(user)) {
      void loadInbox();
    }
  }, [authReady, inboxOpen, user]);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const navigateTo = (target: PageId) => {
    setMenuOpen(false);
    setActiveSection(target);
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
        `Please describe your project (${INQUIRY_LIMITS.message.min}–${INQUIRY_LIMITS.message.max} characters).`,
      );
      return;
    }

    setSubmitting(true);
    try {
      await submitCustomerInquiry({
        name: trimmedName,
        contact: trimmedContact,
        projectType,
        message: trimmedMessage,
      });
      setCustomerName('');
      setCustomerContact('');
      setProjectType('Business website');
      setMessage('');
      setSubmitted(true);
      if (inboxOpen && isAdminUser(user)) {
        void loadInbox();
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to save your inquiry right now. Please try again.',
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

  return (
    <>
      <header className="nav-shell">
        <div className="wrap">
          <nav className="portfolio-nav">
            <a
              href="#home"
              className="brand"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
            >
              Subhan Mansuri
            </a>

            <div className="ctl">
              <button className="tg" type="button" onClick={toggleTheme}>
                {theme === 'dark' ? 'Light' : 'Black'}
              </button>
              <div className="menu-corner">
                <span className="avail-label">available for work</span>
                <button
                  className="mb"
                  type="button"
                  aria-label="Menu"
                  aria-expanded={menuOpen}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen((prev) => !prev);
                  }}
                >
                  <i />
                  <i />
                  <i />
                </button>
              </div>
            </div>

            <div ref={menuRef} className={`menu${menuOpen ? ' open' : ''}`}>
              {PAGES.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeSection === item.id ? 'on' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </header>

      <main className="wrap portfolio-main">
        {/* 1. Home */}
        <section id="home" className="page page-first">
          <div className="hero">
            <div>
              <span className="eyebrow">WEB DESIGNER</span>
              <h1 className="portfolio-h1">I build websites for your business.</h1>
              <p className="lead">
                Clean, modern design with smooth, simple animations that work well on every screen.
              </p>
              <a
                className="btn"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('contact');
                }}
              >
                Get in touch
              </a>
            </div>
            <img
              className="portfolio-img"
              src={profilePhoto}
              alt="Subhan Mansuri standing with arms crossed, wearing a checked shirt and sunglasses"
            />
          </div>
          <div className="grid-cards">
            <div className="card">
              <h3>Clean, modern UI</h3>
              <p>Good-looking layouts that are easy to read and use.</p>
            </div>
            <div className="card">
              <h3>Basic animations</h3>
              <p>Smooth effects that make your website feel alive.</p>
            </div>
            <div className="card">
              <h3>Made for business</h3>
              <p>Websites that show what you offer and how to reach you.</p>
            </div>
          </div>
        </section>

        {/* 2. About */}
        <section id="about" className="page">
          <div className="about">
            <img
              className="portfolio-img"
              src={profilePhoto}
              alt="Subhan Mansuri standing with arms crossed, wearing a checked shirt and sunglasses"
            />
            <div>
              <h2 className="portfolio-h2">About Me</h2>
              <p>
                Hi, I&apos;m a passionate IT Diploma Student at Ganpat University, Mehsana and
                Aspiring Web Developer.
              </p>
              <p>
                I enjoy creating modern, responsive, and user-friendly websites that solve
                real-world problems. I have a strong interest in Web Development, Technology, and
                AI-powered solutions.
              </p>
              <p>
                I love turning ideas into digital experiences and helping local businesses grow
                online through websites and smart digital solutions.
              </p>
              <p>
                I&apos;m continuously learning new technologies, improving my skills, and working on
                real-world projects to become a better developer.
              </p>
              <div className="about-highlights">
                <p>
                  <strong>My Goal:</strong> To become a skilled Full-Stack Developer and build
                  innovative digital solutions.
                </p>
                <p>
                  <strong>Currently Learning:</strong> Web Development, Programming, Database
                  Management, and AI Tools.
                </p>
              </div>
              <a
                className="btn"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('contact');
                }}
              >
                Contact me
              </a>
            </div>
          </div>
        </section>

        {/* 3. Projects */}
        <section id="projects" className="page">
          <h2 className="portfolio-h2">Projects</h2>
          <p className="lead lead-projects">
            Websites and apps I have built. Tap a project to open it.
          </p>
          <div className="pgrid">
            {PROJECTS.map((project, idx) => (
              <a
                key={project.title}
                className={`proj proj-${idx}`}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="thumb">
                  <span>{project.code}</span>
                </div>
                <div className="pbody">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <em key={tag}>{tag}</em>
                    ))}
                  </div>
                  <span className="go">
                    Visit website <b>→</b>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 4. Services */}
        <section id="services" className="page">
          <h2 className="portfolio-h2">Services</h2>
          <div className="grid-cards">
            <div className="card">
              <h3>Business websites</h3>
              <p>A website that shows who you are, what you offer and how to reach you.</p>
            </div>
            <div className="card">
              <h3>Clean, modern UI</h3>
              <p>Good-looking layouts that are easy to read and use on phones and computers.</p>
            </div>
            <div className="card">
              <h3>Basic animations</h3>
              <p>Smooth hover effects and entrance animations that make your website feel alive.</p>
            </div>
          </div>
          <a
            className="btn"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('contact');
            }}
          >
            Start your website
          </a>
        </section>

        {/* 5. Contact & Customer Interest Form */}
        <section id="contact" className="page">
          <div className="contact-grid">
            <div>
              <h2 className="portfolio-h2">Contact</h2>
              <p className="lead lead-contact">
                Tell me about your business and what you want your website to do.
              </p>
              <div className="row">
                <span>Phone</span>
                <a href="tel:+919023281525">9023281525</a>
              </div>
              <div className="row">
                <span>Email</span>
                <a href="mailto:subhanmansuri1110@gmail.com">subhanmansuri1110@gmail.com</a>
              </div>
              <div className="row row-last">
                <span>Name</span>
                <b className="row-name">Subhan Mansuri</b>
              </div>
            </div>

            <div className="inquiry-card">
              <h3>Interested in working together?</h3>
              <p className="inquiry-sub">
                Leave your details below and I will get back to you soon.
              </p>

              {submitted ? (
                <div className="inquiry-success">
                  <p className="form-feedback form-feedback-ok">
                    Thank you! Your inquiry has been saved. Subhan will contact you shortly.
                  </p>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another inquiry
                  </button>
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
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value as ProjectType)}
                    >
                      {PROJECT_TYPES.map((typeOption) => (
                        <option key={typeOption} value={typeOption}>
                          {typeOption}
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
                      placeholder="Tell me briefly what your business does and what kind of website you want."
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

                  <button type="submit" className="btn btn-compact" disabled={submitting}>
                    {submitting ? 'Sending...' : 'Send inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="inbox-bar">
            <button
              type="button"
              className="inbox-trigger"
              onClick={() => setInboxOpen((prev) => !prev)}
            >
              {inboxOpen ? 'Hide owner inbox' : 'Owner inbox'}
            </button>

            {inboxOpen && (
              <div className="inbox-panel">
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
                                {item.createdAt
                                  ? ` · ${item.createdAt.toLocaleDateString()}`
                                  : ''}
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
            )}
          </div>
        </section>
      </main>

      <div className="wrap">
        <footer className="portfolio-footer">© 2026 Subhan Mansuri</footer>
      </div>
    </>
  );
}
