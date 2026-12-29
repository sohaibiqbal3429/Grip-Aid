import type { ReactNode } from "react";
import Link from "next/link";

import BackToTop from "@/components/BackToTop";
import MobileNav from "@/components/MobileNav";
import HeaderNav from "@/components/roadside/HeaderNav";
import ContactFormAlt from "@/components/forms/ContactFormAlt";
import {
  blogArticles,
  companyPromises,
  coverageAreas,
  coverageLine,
  coverageScenarios,
  faqs,
  heroBadges,
  imageLibrary,
  navItems,
  processSteps,
  serviceChecklist,
  services,
  siteName,
  siteTagline,
  supportEmail,
  supportEmailHref,
  supportHours,
  supportPhoneDisplay,
  supportPhoneHref,
  teamRoles,
  testimonials,
  trustPoints,
} from "@/lib/roadside-content";

function Logo() {
  return (
    <Link className="gripaid-logo" href="/" aria-label={siteName}>
      <img src="/gripaid-mark.svg" alt="" />
      <span className="gripaid-logo__word">
        GRIP<span>AID</span>
      </span>
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
  center,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  center?: boolean;
}) {
  return (
    <div className={`gripaid-section-heading${center ? " is-center" : ""}`}>
      <span className="gripaid-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{copy}</p>
    </div>
  );
}

function MobileCtaBar() {
  return (
    <div className="mobile-cta" role="region" aria-label="Emergency actions">
      <a className="gripaid-btn gripaid-btn--solid" href={supportPhoneHref}>
        Call now
      </a>
      <Link className="gripaid-btn gripaid-btn--outline" href="/contact">
        Request help
      </Link>
    </div>
  );
}

export function SiteChrome({ children }: { children: ReactNode }) {
  const mobileNavItems = navItems.map((item) => ({ label: item.label, href: item.href }));

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="gripaid-header">
        <div className="gripaid-navbar">
          <div className="container">
            <div className="gripaid-navbar__inner">
              <Logo />
              <HeaderNav />
              <div className="gripaid-navbar__actions">
                <a className="header-phone" href={supportPhoneHref}>
                  <i className="fa-solid fa-phone" aria-hidden="true" />
                  {supportPhoneDisplay}
                </a>
                <a className="gripaid-btn gripaid-btn--solid gripaid-btn--header" href={supportPhoneHref}>
                  Call now
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="gripaid-mobile-nav">
          <div className="container">
            <MobileNav items={mobileNavItems} logo={<Logo />} menuLabel="Menu" />
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <NewsletterSection />
      <footer className="gripaid-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Logo />
              <p style={{ marginTop: "1rem" }}>
                {siteTagline} Stay where you are. GripAid sends a technician directly to your location.
              </p>
              <div className="gripaid-footer__social">
                <a href={supportPhoneHref} aria-label="Call GripAid">
                  <i className="fa-solid fa-phone" aria-hidden="true" />
                </a>
                <a href={supportEmailHref} aria-label="Email GripAid">
                  <i className="fa-solid fa-envelope" aria-hidden="true" />
                </a>
                <Link href="/contact" aria-label="Request help">
                  <i className="fa-solid fa-location-arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div>
              <h3>Services</h3>
              <ul className="gripaid-footer__list">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link href={`/services/details#${service.id}`}>{service.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Coverage</h3>
              <ul className="gripaid-footer__list">
                {coverageScenarios.map((item) => (
                  <li key={item.title}>
                    <Link href="/projects">{item.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Contact</h3>
              <ul className="gripaid-footer__contact">
                <li>
                  <i className="fa-solid fa-phone-volume" aria-hidden="true" />
                  <a href={supportPhoneHref}>{supportPhoneDisplay}</a>
                </li>
                <li>
                  <i className="fa-solid fa-envelope" aria-hidden="true" />
                  <a href={supportEmailHref}>{supportEmail}</a>
                </li>
                <li>
                  <i className="fa-solid fa-location-dot" aria-hidden="true" />
                  <span>{coverageLine}</span>
                </li>
                <li>
                  <i className="fa-solid fa-clock" aria-hidden="true" />
                  <span>{supportHours}</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="gripaid-footer__bottom">
            <p>© {new Date().getFullYear()} {siteName}. Mobile roadside help that comes to you.</p>
            <div className="gripaid-footer__bottom-links">
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/projects">Coverage</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
      <BackToTop />
      <MobileCtaBar />
    </>
  );
}

export function HeroSection() {
  return (
    <section className="gripaid-hero" style={{ backgroundImage: `url(${imageLibrary.heroPrimary})` }}>
      <div className="gripaid-hero__overlay" />
      <div className="container">
        <div className="gripaid-hero__layout">
          <div className="gripaid-hero__content">
            <span className="gripaid-eyebrow">24/7 mobile roadside assistance</span>
            <h1>Stranded? We come to you.</h1>
            <p className="gripaid-hero__lead">
              Fast, clear, professional mobile roadside help. Stay where you are — a certified
              technician is dispatched to your location.
            </p>
            <div className="gripaid-actions">
              <Link className="gripaid-btn gripaid-btn--solid" href="/contact">
                Request help
              </Link>
              <a className="gripaid-btn gripaid-btn--outline" href={supportPhoneHref}>
                Call now
              </a>
            </div>
          </div>
          <aside className="hero-status" aria-label="Dispatch status">
            <div className="hero-status__top">
              <div>
                <span>Emergency dispatch</span>
                <strong>Available now</strong>
              </div>
              <span className="hero-status__live">
                <i className="fa-solid fa-circle" aria-hidden="true" />
                Live
              </span>
            </div>
            <p>Typical response goal in covered areas is about 30 minutes.</p>
            <ul className="hero-status__steps">
              <li>
                <i className="fa-solid fa-location-crosshairs" aria-hidden="true" />
                Share your location
              </li>
              <li>
                <i className="fa-solid fa-truck-pickup" aria-hidden="true" />
                Technician dispatched
              </li>
              <li>
                <i className="fa-solid fa-shield-check" aria-hidden="true" />
                Help is on the way
              </li>
            </ul>
          </aside>
        </div>
        <div className="hero-badges" aria-label="Service promises">
          {heroBadges.map((badge) => (
            <span key={badge.label}>
              <i className={badge.icon} aria-hidden="true" />
              {badge.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RequestHelpSection() {
  return (
    <section className="request-strip" id="request-help">
      <div className="container">
        <div className="request-panel">
          <div>
            <span className="gripaid-eyebrow">Request help</span>
            <h2>Tell us where you are. We handle the rest.</h2>
            <p>
              Share your location and the vehicle issue. If you need help immediately, call{" "}
              <a className="gripaid-link-btn" href={supportPhoneHref}>
                {supportPhoneDisplay}
              </a>
              .
            </p>
          </div>
          <ContactFormAlt />
        </div>
      </div>
    </section>
  );
}

export function PageBanner({
  title,
  copy,
  image,
}: {
  title: string;
  copy: string;
  image?: string;
}) {
  return (
    <section className="gripaid-page-banner" style={{ backgroundImage: `url(${image ?? imageLibrary.heroSecondary})` }}>
      <div className="gripaid-page-banner__overlay" />
      <div className="container">
        <div className="gripaid-page-banner__content">
          <span className="gripaid-eyebrow">GripAid Roadside Assistance</span>
          <h1>{title}</h1>
          <p>{copy}</p>
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid({ introOnly }: { introOnly?: boolean }) {
  const serviceItems = introOnly ? services : services;

  return (
    <section className="gripaid-section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title="Roadside help for the moments that stop a trip"
          copy="Every service is mobile. A technician comes to the vehicle with the tools to get you moving or tow you safely."
          center
        />
        <div className="card-grid card-grid--3">
          {serviceItems.map((service) => (
            <article className="gripaid-card gripaid-service-card" id={service.id} key={service.id}>
              <img src={service.image} alt={`${service.title} roadside service`} />
              <div className="gripaid-service-card__body">
                <div className="gripaid-icon-circle">
                  <i className={service.icon} aria-hidden="true" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <Link href={`/contact?service=${service.id}`}>Request this service</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutPreview() {
  return (
    <section className="gripaid-section gripaid-section--alt">
      <div className="container">
        <div className="split">
          <div className="gripaid-image-stack">
            <img src={imageLibrary.aboutTeam} alt="GripAid roadside technicians beside a service van" />
          </div>
          <div>
            <SectionHeading
              eyebrow="About GripAid"
              title="A mobile response team, not a garage you have to reach"
              copy="Drivers call, share a location, and a technician comes to the vehicle with practical tools, clear communication, and a calm next step."
            />
            <div className="gripaid-check-list">
              {companyPromises.map((item) => (
                <div className="gripaid-check-list__item" key={item}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="gripaid-actions">
              <Link className="gripaid-btn gripaid-btn--solid" href="/about">
                Learn more
              </Link>
              <a className="gripaid-link-btn" href={supportPhoneHref}>
                Speak with dispatch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustGrid() {
  return (
    <section className="gripaid-section">
      <div className="container">
        <SectionHeading
          eyebrow="Why choose us"
          title="Calm, clear help when the road suddenly stops"
          copy="GripAid is built for stressed drivers: fast dispatch, certified technicians, and one simple promise — we come to you."
          center
        />
        <div className="card-grid card-grid--3">
          {trustPoints.map((item) => (
            <article className="gripaid-card gripaid-feature-card" key={item.title}>
              <div className="gripaid-icon-circle">
                <i className={item.icon} aria-hidden="true" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="gripaid-section gripaid-section--dark" id="how-it-works">
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title="Four calm steps from stranded to moving"
          copy="No garage visit. Call or request help, share your location, and a technician is dispatched to you."
          center
        />
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article className="process-card" key={step.title}>
              <span className="process-card__num">0{index + 1}</span>
              <i className={step.icon} aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CoverageSection() {
  return (
    <section className="gripaid-section" id="coverage">
      <div className="container">
        <SectionHeading
          eyebrow="Coverage"
          title="Help for commutes, highways, neighborhoods, and after dark"
          copy="Wherever the vehicle stops, dispatch starts with your location and sends mobile roadside support."
          center
        />
        <div className="coverage-band">
          <div>
            <span className="gripaid-eyebrow">Service area</span>
            <h3 style={{ margin: "0.55rem 0 0.7rem", fontSize: "1.7rem" }}>Nationwide mobile coverage</h3>
            <p>{coverageLine}</p>
          </div>
          <div className="coverage-pills">
            {coverageAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </div>
        <div className="card-grid card-grid--3">
          {coverageScenarios.map((item) => (
            <article className="gripaid-card gripaid-coverage-card" key={item.title}>
              <img src={item.image} alt={`${item.title} roadside scenario`} />
              <div className="gripaid-coverage-card__body">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="gripaid-section gripaid-section--alt" id="reviews">
      <div className="container">
        <SectionHeading
          eyebrow="Reviews"
          title="Drivers remember speed, clarity, and help that arrived"
          copy="The difference is simple: they stayed with the vehicle, and GripAid came to them."
          center
        />
        <div className="card-grid card-grid--3">
          {testimonials.map((item) => (
            <article className="gripaid-card gripaid-testimonial-card" key={item.name}>
              <div className="rating" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: item.rating }).map((_, index) => (
                  <i className="fa-solid fa-star" key={index} aria-hidden="true" />
                ))}
              </div>
              <p>&ldquo;{item.quote}&rdquo;</p>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="gripaid-section" id="faq">
      <div className="container">
        <SectionHeading
          eyebrow="FAQ"
          title="Quick answers before you request help"
          copy="Clear information reduces panic. If you are already stranded, call now and we will take it from there."
          center
        />
        <div className="faq-list">
          {faqs.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EmergencyCta({
  title = "Don't wait on the side of the road.",
  copy = "Help is one call away. Wherever you are, GripAid comes directly to you.",
}: {
  title?: string;
  copy?: string;
}) {
  return (
    <section className="gripaid-section">
      <div className="container">
        <div className="gripaid-emergency-cta">
          <div>
            <span className="gripaid-eyebrow">Emergency support</span>
            <h2>{title}</h2>
            <p>{copy}</p>
          </div>
          <div className="gripaid-actions">
            <a className="gripaid-btn gripaid-btn--solid" href={supportPhoneHref}>
              Call now
            </a>
            <Link className="gripaid-btn gripaid-btn--outline-dark" href="/contact">
              Request help
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BlogGrid() {
  return (
    <section className="gripaid-section">
      <div className="container">
        <SectionHeading
          eyebrow="Roadside tips"
          title="Practical advice for breakdowns and safer waiting"
          copy="These guides help you stay visible, share the right details, and decide when towing is the safer next step."
          center
        />
        <div className="card-grid card-grid--2">
          {blogArticles.map((article) => (
            <article className="gripaid-card gripaid-blog-card" key={article.title}>
              <img src={article.image} alt={article.title} />
              <div className="gripaid-blog-card__body">
                <div className="gripaid-blog-card__meta">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <Link href="/blog/details">Read article</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TeamGrid() {
  return (
    <section className="gripaid-section">
      <div className="container">
        <SectionHeading
          eyebrow="Response team"
          title="The people who keep roadside help moving"
          copy="Dispatch, technicians, towing operators, and support all work around one outcome: getting you safe and moving again."
          center
        />
        <div className="card-grid card-grid--2">
          {teamRoles.map((role) => (
            <article className="gripaid-card gripaid-team-card" key={role.title}>
              <div className="gripaid-icon-circle">
                <i className={role.icon} aria-hidden="true" />
              </div>
              <h3>{role.title}</h3>
              <p>{role.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="gripaid-section gripaid-section--alt">
      <div className="container">
        <div className="split">
          <div>
            <SectionHeading
              eyebrow="Request assistance"
              title="Tell us where you are and what happened"
              copy="Use this form for roadside requests, dispatch questions, or coverage checks. For immediate help, calling is fastest."
            />
            <div className="gripaid-contact-panel">
              <div className="gripaid-contact-panel__item">
                <i className="fa-solid fa-phone-volume" aria-hidden="true" />
                <div>
                  <strong>Emergency phone</strong>
                  <a href={supportPhoneHref}>{supportPhoneDisplay}</a>
                </div>
              </div>
              <div className="gripaid-contact-panel__item">
                <i className="fa-solid fa-envelope" aria-hidden="true" />
                <div>
                  <strong>Email support</strong>
                  <a href={supportEmailHref}>{supportEmail}</a>
                </div>
              </div>
              <div className="gripaid-contact-panel__item">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />
                <div>
                  <strong>Coverage</strong>
                  <span>{coverageLine}</span>
                </div>
              </div>
              <div className="gripaid-contact-panel__item">
                <i className="fa-solid fa-list-check" aria-hidden="true" />
                <div>
                  <strong>What to share</strong>
                  <ul>
                    {serviceChecklist.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="gripaid-card gripaid-form-card">
            <div className="gripaid-form-card__header">
              <span className="gripaid-eyebrow">Dispatch form</span>
              <h2>Request mobile roadside assistance</h2>
              <p>Share your details and dispatch will review the request as quickly as possible.</p>
            </div>
            <ContactFormAlt />
          </div>
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  return (
    <section className="gripaid-newsletter">
      <div className="container">
        <div className="gripaid-newsletter__inner">
          <div>
            <span className="gripaid-eyebrow">Stay prepared</span>
            <h2>Roadside safety tips, without the noise</h2>
            <p>Occasional breakdown advice and seasonal driving reminders.</p>
          </div>
          <div className="te-subscribe-form-widget">
            <form>
              <div className="gripaid-newsletter__form">
                <input type="email" placeholder="Email address" aria-label="Email address" />
                <button className="gripaid-btn gripaid-btn--solid" type="submit">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePageContent() {
  return (
    <>
      <HeroSection />
      <RequestHelpSection />
      <ServicesGrid />
      <ProcessSection />
      <TrustGrid />
      <CoverageSection />
      <TestimonialsSection />
      <FaqSection />
      <EmergencyCta />
    </>
  );
}

export function HomeTwoPageContent() {
  return (
    <>
      <PageBanner
        title="Wherever your car stops, roadside help keeps moving"
        copy="Urgent assistance, rapid dispatch, and mobile support at your location."
        image={imageLibrary.heroSecondary}
      />
      <ServicesGrid />
      <ProcessSection />
      <EmergencyCta
        title="Fast roadside help whenever you need it"
        copy="From dead batteries to towing calls, GripAid is built for urgent mobile support."
      />
      <TestimonialsSection />
    </>
  );
}

export function AboutPageContent() {
  return (
    <>
      <PageBanner
        title="We come to you when you need help most"
        copy="GripAid is a mobile roadside assistance company built around speed, safety, and customer confidence."
        image={imageLibrary.aboutTeam}
      />
      <AboutPreview />
      <TrustGrid />
      <ProcessSection />
      <EmergencyCta title="We come to you with roadside help that feels clear and dependable" />
    </>
  );
}

export function ServicesPageContent() {
  return (
    <>
      <PageBanner
        title="Roadside services delivered at your location"
        copy="Flat tire, jump start, puncture, lockout, towing, and minor repairs — all dispatched to the vehicle."
        image={imageLibrary.flatTire}
      />
      <ServicesGrid />
      <TrustGrid />
      <FaqSection />
      <EmergencyCta />
    </>
  );
}

export function ServiceDetailsPageContent() {
  return (
    <>
      <PageBanner
        title="On-site breakdown help, troubleshooting, and safe towing"
        copy="When a vehicle needs attention immediately, mobile response matters more than finding a shop."
        image={imageLibrary.roadsideRepair}
      />
      <section className="gripaid-section">
        <div className="container">
          <div className="split">
            <img
              className="gripaid-rounded-image"
              src={imageLibrary.roadsideRepair}
              alt="Roadside technician performing a minor repair on site"
            />
            <div>
              <SectionHeading
                eyebrow="Service details"
                title="When drivers need help now, we come to the vehicle"
                copy="GripAid handles the immediate problems that leave drivers stranded, then guides the next step clearly if towing is required."
              />
              <div className="gripaid-detail-list">
                {services.map((service) => (
                  <div className="gripaid-detail-list__item" id={service.id} key={service.id}>
                    <h3>{service.title}</h3>
                    <p>{service.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <ProcessSection />
      <EmergencyCta title="If it cannot be fixed roadside, we move the vehicle safely" />
    </>
  );
}

export function ProjectsPageContent() {
  return (
    <>
      <PageBanner
        title="Coverage for the roadside situations drivers actually face"
        copy="Commutes, highways, neighborhoods, family travel, fleets, and after-hours emergencies."
        image={imageLibrary.aboutTeam}
      />
      <CoverageSection />
      <TrustGrid />
      <EmergencyCta title="Wherever you are, help can come to you" />
    </>
  );
}

export function ProjectDetailsPageContent() {
  return (
    <>
      <PageBanner
        title="Emergency towing and vehicle recovery"
        copy="When on-site repair is not the safest answer, GripAid coordinates towing quickly and carefully."
        image={imageLibrary.towing}
      />
      <section className="gripaid-section">
        <div className="container">
          <div className="split">
            <div>
              <SectionHeading
                eyebrow="Towing details"
                title="Safe transport to the location that makes the most sense"
                copy="If the vehicle cannot be repaired roadside, we help move it to the best next destination."
              />
              <div className="gripaid-check-list">
                {[
                  "Home, when you want the vehicle back in a familiar place",
                  "A nearby repair shop for immediate mechanical work",
                  "A preferred garage for an ongoing repair relationship",
                  "A dealership when model-specific service is the best fit",
                ].map((item) => (
                  <div className="gripaid-check-list__item" key={item}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <img
              className="gripaid-rounded-image"
              src={imageLibrary.towing}
              alt="Roadside van recovering a vehicle on a highway"
            />
          </div>
        </div>
      </section>
      <FaqSection />
      <EmergencyCta title="Need towing now? Call and share your location." />
    </>
  );
}

export function BlogPageContent() {
  return (
    <>
      <PageBanner
        title="Roadside safety tips and breakdown advice"
        copy="Stay visible, share the right details, and get mobile help sent to your location."
        image={imageLibrary.driverCall}
      />
      <BlogGrid />
      <EmergencyCta title="If the car is already stranded, skip the article and request help now" />
    </>
  );
}

export function BlogDetailsPageContent() {
  return (
    <>
      <PageBanner
        title="What to do when your car breaks down"
        copy="A practical guide for staying safe, sharing the right details, and getting mobile roadside help."
        image={imageLibrary.driverCall}
      />
      <section className="gripaid-section">
        <div className="container">
          <div className="gripaid-article">
            <img
              className="gripaid-rounded-image"
              src={imageLibrary.heroPrimary}
              alt="Roadside technician assisting a stranded driver"
            />
            <div className="gripaid-article__content">
              <h2>1. Move to safety if you can do it without adding risk</h2>
              <p>
                If the vehicle still rolls and road conditions allow it, move to a safer place away
                from traffic. Turn on hazard lights immediately and stay visible.
              </p>
              <h2>2. Share clear details with roadside dispatch</h2>
              <p>
                Tell dispatch your location, the vehicle problem, whether you are blocking traffic,
                and if the issue sounds like a tire, battery, puncture, lockout, or mechanical
                breakdown.
              </p>
              <h2>3. Stay calm while help comes to you</h2>
              <p>
                You do not need to find a garage first. Request mobile support and wait for the
                technician if it is safe to remain with the vehicle.
              </p>
              <h2>4. Accept towing when roadside repair is not the safest option</h2>
              <p>
                Some issues can be fixed quickly on site. Others should be transported instead of
                driven. A good roadside company explains that transition clearly.
              </p>
            </div>
          </div>
        </div>
      </section>
      <EmergencyCta title="If your car is already stranded, request help now" />
    </>
  );
}

export function TeamPageContent() {
  return (
    <>
      <PageBanner
        title="Roadside response specialists who keep help moving"
        copy="Dispatch, technicians, towing operators, and customer support work as one response team."
        image={imageLibrary.aboutTeam}
      />
      <TeamGrid />
      <ProcessSection />
      <EmergencyCta title="Professional roadside help starts with the right dispatch team" />
    </>
  );
}

export function TeamDetailsPageContent() {
  return (
    <>
      <PageBanner
        title="Driver support FAQ and service expectations"
        copy="Answers to the questions drivers ask before or during a roadside call."
        image={imageLibrary.tireTools}
      />
      <FaqSection />
      <section className="gripaid-section gripaid-section--alt">
        <div className="container">
          <SectionHeading
            eyebrow="Support checklist"
            title="What helps us dispatch the right service faster"
            copy="The clearer the information, the faster we can match you with the right mobile support."
            center
          />
          <div className="card-grid card-grid--3">
            {serviceChecklist.map((item) => (
              <article className="gripaid-card gripaid-feature-card" key={item}>
                <h3>{item}</h3>
                <p>This detail helps dispatch understand the situation and reduce delays while help is on the way.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <EmergencyCta />
    </>
  );
}

export function ContactPageContent() {
  return (
    <>
      <PageBanner
        title="Request roadside assistance"
        copy="Call now or send a dispatch message with your location and the vehicle issue."
        image={imageLibrary.driverCall}
      />
      <ContactSection />
      <EmergencyCta title="Help is just one phone call away" />
    </>
  );
}

export function LegalPageContent({
  title,
  copy,
  sections,
}: {
  title: string;
  copy: string;
  sections: Array<{ heading: string; body: string }>;
}) {
  return (
    <>
      <PageBanner title={title} copy={copy} image={imageLibrary.brandedVan} />
      <section className="gripaid-section">
        <div className="container">
          <div className="gripaid-article">
            <div className="gripaid-article__content">
              {sections.map((section) => (
                <div key={section.heading}>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPageContent() {
  return (
    <>
      <PageBanner
        title="Page not found"
        copy="The page you requested is unavailable, but roadside help is still easy to reach."
        image={imageLibrary.heroSecondary}
      />
      <section className="gripaid-section">
        <div className="container">
          <div className="gripaid-not-found">
            <strong>404</strong>
            <h2>The page you were looking for is not here.</h2>
            <p>Use the main navigation, browse roadside services, or contact GripAid directly for urgent help.</p>
            <div className="gripaid-actions" style={{ justifyContent: "center" }}>
              <Link className="gripaid-btn gripaid-btn--solid" href="/">
                Back to home
              </Link>
              <Link className="gripaid-btn gripaid-btn--outline-dark" href="/contact">
                Request help
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
