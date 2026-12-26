import { type ReactNode } from 'react';
import aboutPortraitCutout from '../assets/about-subhan-cutout.webp';
import {
  type CanonicalPath,
  CONTACT,
  GENERAL_FAQS,
  PROCESS_STEPS,
  type ProjectCaseStudy,
  SEO_ROUTES,
  SERVICE_PAGES,
  type ServiceDetailPage,
  VERIFIED_PROJECTS,
  VERIFIED_TECH_STACK,
} from '../seo/siteData';

interface SharedNavProps {
  onNavigatePath: (path: CanonicalPath) => void;
  whatsappUrl: string;
}

function Breadcrumbs({
  path,
  onNavigatePath,
}: {
  path: CanonicalPath;
  onNavigatePath: (target: CanonicalPath) => void;
}) {
  const crumbs = SEO_ROUTES[path].breadcrumbs;
  return (
    <nav className="seo-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={crumb.path}>
              {isLast ? (
                <span aria-current="page">{crumb.name}</span>
              ) : (
                <a
                  href={crumb.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(crumb.path);
                  }}
                >
                  {crumb.name}
                </a>
              )}
              {!isLast && <span className="seo-crumb-sep" aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function ProjectCoverArtwork({ project }: { project: ProjectCaseStudy }) {
  if (project.coverVariant === 'gadaliya') {
    return (
      <div className="project-cover cover-gadaliya" role="img" aria-label={project.altText}>
        <div className="gm-stage" aria-hidden="true">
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
        <span className="cover-pill" aria-hidden="true">{project.coverLabel}</span>
      </div>
    );
  }

  if (project.coverVariant === 'techy') {
    return (
      <div className="project-cover cover-techy" role="img" aria-label={project.altText}>
        <div className="tb-stage" aria-hidden="true">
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
        <span className="cover-pill" aria-hidden="true">{project.coverLabel}</span>
      </div>
    );
  }

  if (project.coverVariant === 'tuition') {
    return (
      <div className="project-cover cover-tuition" role="img" aria-label={project.altText}>
        <div className="at-board" aria-hidden="true">
          <div className="at-head">
            <span className="at-brand">Active Classes</span>
            <span className="at-chip">UI</span>
          </div>
          <div className="at-lines">
            <span className="at-line at-line-lg" />
            <span className="at-line at-line-md" />
          </div>
          <div className="at-pills">
            <span>Courses</span>
            <span>Batches</span>
            <span>Enquiry</span>
          </div>
        </div>
        <span className="cover-pill" aria-hidden="true">{project.coverLabel}</span>
      </div>
    );
  }

  return (
    <div className="project-cover cover-cric" role="img" aria-label={project.altText}>
      <div className="cl-scoreboard" aria-hidden="true">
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
      <span className="cover-pill" aria-hidden="true">{project.coverLabel}</span>
    </div>
  );
}

function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="seo-faq-list">
      {faqs.map((faq) => (
        <details key={faq.question} className="seo-faq-item">
          <summary>{faq.question}</summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

function CtaBand({
  heading,
  copy,
  onNavigatePath,
  whatsappUrl,
}: {
  heading: string;
  copy: string;
  onNavigatePath: (path: CanonicalPath) => void;
  whatsappUrl: string;
}) {
  return (
    <section className="seo-sub-section">
      <div className="seo-cta-card">
        <h2 className="seo-cta-heading">{heading}</h2>
        <p className="seo-cta-copy">{copy}</p>
        <div className="hero-actions">
          <a
            href="/contact"
            className="pill-btn"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/contact');
            }}
          >
            Discuss Your Project
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Contact on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}

export function AboutSeoPage({ onNavigatePath, whatsappUrl }: SharedNavProps) {
  return (
    <div className="seo-page">
      <section className="section-block section-hero">
        <Breadcrumbs path="/about" onNavigatePath={onNavigatePath} />
        <span className="section-label">About ORVIX</span>
        <h1 className="seo-page-h1">About Subhan Mansuri</h1>

        <div className="about-grid seo-about-top">
          <div className="about-side">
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
                decoding="async"
                alt="Subhan Mansuri, freelance web developer in Visnagar, Mehsana, Gujarat"
              />
            </div>
          </div>

          <div className="about-copy">
            <p className="about-lead">
              I&apos;m a web developer in {CONTACT.locationShort}, and an {CONTACT.education}.
            </p>
            <p>
              Through ORVIX, I help small business owners, shop owners, startups,
              students, and independent professionals build clean, fast, responsive websites that
              represent their work clearly across Gujarat and India.
            </p>
            <p>
              I&apos;m associated with{' '}
              <a
                href={CONTACT.techyboyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-accent-link"
              >
                techyboy.live
              </a>
              , collaborating on real-world web projects and continuously strengthening my
              frontend, backend, and SEO skills.
            </p>

            <div className="about-columns">
              <div className="about-col">
                <h3>Local roots, remote reach</h3>
                <p>
                  Based in Visnagar and Mehsana, collaborating with clients in Ahmedabad, across
                  Gujarat, and throughout India.
                </p>
              </div>
              <div className="about-col">
                <h3>Focus &amp; direction</h3>
                <p>
                  Growing into a skilled full-stack developer while building practical, easy-to-use
                  websites and digital products.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="seo-sub-section">
        <h2 className="section-heading">Technologies I work with</h2>
        <p className="services-subtitle">
          Tools and fundamentals used across my live websites and web applications.
        </p>
        <ul className="seo-chip-list">
          {VERIFIED_TECH_STACK.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </section>

      <section className="seo-sub-section">
        <h2 className="section-heading">Explore my work &amp; services</h2>
        <div className="services-grid">
          <a
            href="/services"
            className="service-card seo-link-card"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/services');
            }}
          >
            <h3 className="service-title">Website Services →</h3>
            <p className="service-desc">
              Business websites, portfolios, e-commerce storefronts, redesigns, and basic SEO.
            </p>
          </a>
          <a
            href="/projects"
            className="service-card seo-link-card"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/projects');
            }}
          >
            <h3 className="service-title">Projects &amp; Case Studies →</h3>
            <p className="service-desc">
              See Gadaliya Mobile Shop, Techy BillBook, Active Tuition Classes UI, and CricLive.
            </p>
          </a>
          <a
            href="/contact"
            className="service-card seo-link-card"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/contact');
            }}
          >
            <h3 className="service-title">Hire Me →</h3>
            <p className="service-desc">
              Start a conversation over WhatsApp, phone, email, or the project inquiry form.
            </p>
          </a>
        </div>
      </section>

      <CtaBand
        heading="Need a clean website for your business or portfolio?"
        copy="Share your idea and I will reply clearly with next steps."
        onNavigatePath={onNavigatePath}
        whatsappUrl={whatsappUrl}
      />
    </div>
  );
}

export function ServicesSeoPage({ onNavigatePath, whatsappUrl }: SharedNavProps) {
  const coreServices: {
    path: ServiceDetailPage['path'];
    num: string;
    title: string;
    description: string;
  }[] = [
    {
      path: '/business-website-development',
      num: '01',
      title: 'Business Website Development',
      description:
        'Professional, custom business websites for shops, service providers, institutes, and startups across Gujarat and India.',
    },
    {
      path: '/portfolio-website-development',
      num: '02',
      title: 'Portfolio Website Development',
      description:
        'Minimal personal portfolio websites for students, developers, designers, creators, and independent professionals.',
    },
    {
      path: '/ecommerce-website-development',
      num: '03',
      title: 'E-commerce Website Development',
      description:
        'Mobile-first online storefronts and product catalogs built for easy browsing and WhatsApp or inquiry ordering.',
    },
  ];

  const additionalServices = [
    {
      num: '04',
      title: 'Responsive Design & Landing Pages',
      description:
        'Modern landing pages and mobile-first layouts that read clearly on smartphones, tablets, and desktops.',
    },
    {
      num: '05',
      title: 'Website Redesign',
      description:
        'Give an existing outdated website a calmer, cleaner visual design and smoother mobile usability.',
    },
    {
      num: '06',
      title: 'Basic On-Page SEO',
      description:
        'Semantic headings, unique page metadata, canonical URLs, XML sitemap setup, and Search Console readiness.',
    },
  ];

  return (
    <div className="seo-page">
      <section className="section-block section-hero">
        <Breadcrumbs path="/services" onNavigatePath={onNavigatePath} />
        <span className="section-label">Services · Gujarat &amp; India</span>
        <h1 className="seo-page-h1">Website Development Services</h1>
        <p className="seo-lead">
          Practical, affordable website development for small business owners, shop owners,
          startups, students, and professionals in Visnagar, Mehsana, Ahmedabad, across Gujarat,
          and all over India.
        </p>

        <div className="services-grid">
          {coreServices.map((service) => (
            <a
              key={service.path}
              href={service.path}
              className="service-card seo-link-card"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath(service.path);
              }}
            >
              <span className="service-num">{service.num}</span>
              <h2 className="service-title">{service.title}</h2>
              <p className="service-desc">{service.description}</p>
              <span className="project-visit">Explore service →</span>
            </a>
          ))}
        </div>

        <div className="services-grid seo-grid-tight">
          {additionalServices.map((service) => (
            <div key={service.num} className="service-card">
              <span className="service-num">{service.num}</span>
              <h2 className="service-title">{service.title}</h2>
              <p className="service-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="seo-sub-section">
        <h2 className="section-heading">How we build your website</h2>
        <p className="services-subtitle">
          A straightforward four-step process from first message to live deployment.
        </p>
        <div className="seo-process-grid">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="service-card">
              <span className="service-num">{item.step}</span>
              <h3 className="service-title">{item.title}</h3>
              <p className="service-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="seo-sub-section">
        <h2 className="section-heading">Frequently asked questions</h2>
        <FaqList faqs={GENERAL_FAQS} />
      </section>

      <CtaBand
        heading="Ready to get a website built?"
        copy="Tell me about your goals and I'll help you plan the right scope for your business."
        onNavigatePath={onNavigatePath}
        whatsappUrl={whatsappUrl}
      />
    </div>
  );
}

export function ServiceDetailSeoPage({
  pagePath,
  onNavigatePath,
  whatsappUrl,
}: SharedNavProps & { pagePath: ServiceDetailPage['path'] }) {
  const data = SERVICE_PAGES[pagePath];
  const relatedProjects = VERIFIED_PROJECTS.filter((project) =>
    data.relatedProjectIds.includes(project.id),
  );

  return (
    <div className="seo-page">
      <section className="section-block section-hero">
        <Breadcrumbs path={pagePath} onNavigatePath={onNavigatePath} />
        <span className="section-label">{data.eyebrow}</span>
        <h1 className="seo-page-h1">{data.h1}</h1>
        <p className="seo-lead">{data.lead}</p>

        <div className="hero-actions seo-top-actions">
          <a
            href="/contact"
            className="pill-btn"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/contact');
            }}
          >
            Get a Website
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link-underline"
          >
            Contact on WhatsApp
          </a>
        </div>

        <div className="seo-prose">
          {data.introParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="seo-sub-section">
        <div className="seo-two-col">
          <div>
            <h2 className="section-heading seo-h2-sm">Who this is built for</h2>
            <ul className="seo-bullet-list">
              {data.idealFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-heading seo-h2-sm">Serving Gujarat &amp; India</h2>
            <p className="seo-note-copy">{data.gujaratNote}</p>
            <p className="seo-note-copy">
              Also exploring other services? View{' '}
              <a
                href="/services"
                className="inline-accent-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath('/services');
                }}
              >
                all website development services
              </a>{' '}
              or review{' '}
              <a
                href="/projects"
                className="inline-accent-link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath('/projects');
                }}
              >
                recent projects and case studies
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="seo-sub-section">
        <h2 className="section-heading">What&apos;s included</h2>
        <div className="seo-two-col seo-cards-2">
          {data.deliverables.map((item) => (
            <div key={item.title} className="service-card">
              <h3 className="service-title">{item.title}</h3>
              <p className="service-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="seo-sub-section">
        <h2 className="section-heading">Website development process</h2>
        <div className="seo-process-grid">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="service-card">
              <span className="service-num">{item.step}</span>
              <h3 className="service-title">{item.title}</h3>
              <p className="service-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="seo-sub-section">
          <div className="projects-header">
            <h2 className="section-heading">Related projects</h2>
            <a
              href="/projects"
              className="text-link-underline"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/projects');
              }}
            >
              All case studies
            </a>
          </div>
          <div className="projects-grid">
            {relatedProjects.map((project) => (
              <div key={project.id} className="project-card seo-static-card">
                <ProjectCoverArtwork project={project} />
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-visit"
                    >
                      Visit website →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="seo-sub-section">
        <h2 className="section-heading">Frequently asked questions</h2>
        <FaqList faqs={data.faqs} />
      </section>

      <CtaBand
        heading="Hire a responsive web developer in Gujarat"
        copy="Message me on WhatsApp or submit your project brief to discuss scope, timeline, and next steps."
        onNavigatePath={onNavigatePath}
        whatsappUrl={whatsappUrl}
      />
    </div>
  );
}

export function ProjectsSeoPage({ onNavigatePath, whatsappUrl }: SharedNavProps) {
  return (
    <div className="seo-page">
      <section className="section-block section-hero">
        <Breadcrumbs path="/projects" onNavigatePath={onNavigatePath} />
        <span className="section-label">Selected Work &amp; Concepts</span>
        <h1 className="seo-page-h1">Projects &amp; Case Studies</h1>
        <p className="seo-lead">
          Verified websites, web applications, and UI concepts designed and developed by Subhan
          Mansuri. No inflated metrics—just clear breakdowns of purpose, features, and live links
          where available.
        </p>

        <div className="seo-case-list">
          {VERIFIED_PROJECTS.map((project) => (
            <article key={project.id} id={project.id} className="seo-case-card">
              <div className="seo-case-media">
                <ProjectCoverArtwork project={project} />
              </div>
              <div className="seo-case-body">
                <div className="seo-case-meta">
                  <span>{project.statusLabel}</span>
                  <span>·</span>
                  <span>{project.category}</span>
                  {project.location && (
                    <>
                      <span>·</span>
                      <span>{project.location}</span>
                    </>
                  )}
                </div>
                <h2 className="seo-case-title">{project.title}</h2>
                <p className="seo-case-summary">{project.summary}</p>
                <p className="seo-case-purpose">
                  <strong>Purpose:</strong> {project.purpose}
                </p>

                <ul className="seo-bullet-list seo-bullet-compact">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn seo-case-btn"
                  >
                    Visit live website →
                  </a>
                ) : (
                  <span className="seo-concept-note">
                    UI concept showcase — no public live deployment link yet.
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        heading="Want something similar built for your business?"
        copy="Share your idea and we can plan a clean, fast website tailored to your goals."
        onNavigatePath={onNavigatePath}
        whatsappUrl={whatsappUrl}
      />
    </div>
  );
}

export function ContactSeoPage({
  onNavigatePath,
  whatsappUrl,
  inquiryCard,
  adminInbox,
}: SharedNavProps & { inquiryCard: ReactNode; adminInbox: ReactNode }) {
  return (
    <div className="seo-page">
      <section className="section-block section-contact section-hero">
        <Breadcrumbs path="/contact" onNavigatePath={onNavigatePath} />
        <span className="section-label">Contact · ORVIX by Subhan Mansuri</span>
        <div className="contact-grid">
          <div>
            <h1 className="seo-page-h1">Let&apos;s talk about your website.</h1>
            <p className="contact-sub">
              Whether you need a business website, personal portfolio, or e-commerce storefront in
              Visnagar, Mehsana, Ahmedabad, Gujarat, or anywhere in India—reach out directly.
            </p>

            <div className="contact-rows">
              <div className="contact-row">
                <span>Phone</span>
                <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
              </div>
              <div className="contact-row">
                <span>Email</span>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </div>
              <div className="contact-row">
                <span>WhatsApp</span>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp →
                </a>
              </div>
              <div className="contact-row">
                <span>Location</span>
                <span>{CONTACT.locationShort}</span>
              </div>
            </div>
          </div>

          {inquiryCard}
        </div>
        {adminInbox}
      </section>
    </div>
  );
}

export function NotFoundPage({ onNavigatePath }: { onNavigatePath: (path: CanonicalPath) => void }) {
  return (
    <section className="section-block section-hero section-contact">
      <span className="section-label">404</span>
      <h1 className="seo-page-h1">Page not found</h1>
      <p className="seo-lead">
        The page you are looking for does not exist or may have moved. Head back to explore
        ORVIX services and projects by Subhan Mansuri.
      </p>
      <div className="hero-actions seo-top-actions">
        <a
          href="/"
          className="pill-btn"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePath('/');
          }}
        >
          Back to Home
        </a>
        <a
          href="/services"
          className="text-link-underline"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePath('/services');
          }}
        >
          View Services
        </a>
      </div>
    </section>
  );
}
