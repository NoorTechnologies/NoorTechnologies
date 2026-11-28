"use client";

import { useEffect, useState } from "react";

const projects = [
  { number: "01", name: "Celebrations", type: "Hospitality · Web platform", url: "https://celebrations-hotel-management.vercel.app", tone: "celebrations", mark: "C", note: "A more considered way to manage hospitality." },
  { number: "02", name: "MR Mobile Wala", type: "Retail · Customer experience", url: "https://mr-mobilewala.vercel.app", tone: "mobile", mark: "M", note: "Bringing a neighbourhood mobile store online." },
  { number: "03", name: "Noor Medicals", type: "Healthcare · Digital storefront", url: "https://noor-medicals.vercel.app", tone: "medicals", mark: "N", note: "A clear, accessible digital presence." },
  { number: "04", name: "Shah Portfolio", type: "Personal brand · Portfolio", url: "https://shah-portfolio-nine.vercel.app", tone: "shah", mark: "S", note: "A personal story, built for the web." },
];

const services = [
  ["01", "Web applications", "Purpose-built platforms that make complex work feel simple."],
  ["02", "Business websites", "Distinctive digital homes that turn first impressions into trust."],
  ["03", "E-commerce", "Thoughtful shopping experiences, from discovery to checkout."],
  ["04", "Digital experiences", "Interfaces, interactions and systems that bring ideas to life."],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d={diagonal ? "M5 15 15 5M6 5h9v9" : "M3 10h13m-5-5 5 5-5 5"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    let lenis: { raf: (time: number) => void; destroy: () => void } | undefined;
    let active = true;
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll("[data-reveal]").forEach((node) => reveal.observe(node));

    import("lenis").then(({ default: Lenis }) => {
      if (!active) return;
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.15 });
      const tick = (time: number) => { lenis?.raf(time); raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    }).catch(() => undefined);

    return () => {
      active = false;
      cancelAnimationFrame(raf);
      lenis?.destroy();
      reveal.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="announcement"><span className="status-dot" /> Independent digital studio <span className="announcement-divider">/</span> Rewa, India <span className="announcement-right">Available for select projects <span className="availability-dot" /></span></div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="NOOR Technologies home"><span className="wordmark-symbol">N<span>.</span></span><span className="wordmark-name">NOOR<span> TECHNOLOGIES</span></span></a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav className={menuOpen ? "navigation navigation-open" : "navigation"} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work</a><a href="#approach" onClick={closeMenu}>Approach</a><a href="#services" onClick={closeMenu}>Services</a><a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <Arrow diagonal /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> DIGITAL STUDIO <span className="eyebrow-index">NT—001</span></div>
          <h1>Make your<br /><span className="hero-outline">next move</span><br /><span className="hero-accent">matter<span className="hero-period">.</span></span></h1>
          <div className="hero-bottom">
            <p className="hero-description">We turn ambitious ideas into <em>meaningful digital experiences.</em> Strategy, design and technology — moving as one.</p>
            <a className="round-link" href="#work" aria-label="Explore selected work"><span>Explore<br />our work</span><Arrow diagonal /></a>
          </div>
        </div>
        <div className="hero-side-note">DESIGN <span>↗</span> BUILD <span>↗</span> DEPLOY</div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>26° 12&apos; N / 81° 18&apos; E</span></div>
      </section>

      <section className="intro section-pad" id="approach">
        <div className="section-kicker" data-reveal><span>01 / THE STUDIO</span><span>THOUGHTFUL BY DESIGN</span></div>
        <div className="intro-layout">
          <h2 data-reveal>Good technology<br />should feel <span>effortless.</span></h2>
          <div className="intro-copy" data-reveal><p>At NOOR, we believe the best digital work lives at the intersection of clarity, craft and purpose. We partner with people building something that matters — then make it real on the web.</p><a className="text-link" href="#services">What we bring <Arrow diagonal /></a></div>
        </div>
        <div className="principles" data-reveal><div><span>01</span><strong>Clarity first</strong><small>Less noise. More meaning.</small></div><div><span>02</span><strong>Craft always</strong><small>Details make the difference.</small></div><div><span>03</span><strong>Built to last</strong><small>Fast, useful and considered.</small></div></div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-kicker" data-reveal><span>02 / SELECTED WORK</span><span>A FEW THINGS WE&apos;VE MADE</span></div>
        <div className="work-heading" data-reveal><h2>Proof in the<br /><span>pixels.</span></h2><p>Different challenges.<br />One consistent standard<br />of care.</p></div>
        <div className="project-grid">
          {projects.map((project) => <a className="project-card" href={project.url} target="_blank" rel="noreferrer" key={project.number} data-reveal>
            <div className={`project-art ${project.tone}`}><div className="project-art-grain" /><span className="project-art-index">{project.number} / 04</span><span className="project-monogram">{project.mark}</span><span className="project-art-caption">NOOR® DIGITAL WORK</span><span className="project-open"><Arrow diagonal /></span></div>
            <div className="project-meta"><div><span>{project.type}</span><h3>{project.name}</h3><p>{project.note}</p></div><span className="project-arrow"><Arrow diagonal /></span></div>
          </a>)}
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-orb" />
        <div className="manifesto-inner" data-reveal><span className="manifesto-kicker">A SIMPLE BELIEF / NO. 001</span><p>We don&apos;t add to the noise.<br />We build <span>what moves you forward.</span></p><div className="manifesto-bottom"><span>THOUGHTFUL STRATEGY. PRECISE EXECUTION.</span><span>DESIGN / BUILD / DEPLOY</span></div></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-kicker" data-reveal><span>03 / WHAT WE DO</span><span>FROM FIRST THOUGHT TO LIVE PRODUCT</span></div>
        <div className="services-layout"><h2 data-reveal>One partner.<br /><span>Every step.</span></h2><div className="service-list">{services.map(([number, title, description]) => <div className="service-row" key={number} data-reveal><span className="service-number">{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="service-plus">↗</span></div>)}</div></div>
      </section>

      <section className="process section-pad">
        <div className="section-kicker" data-reveal><span>04 / HOW WE MOVE</span><span>FROM POSSIBILITY TO PROGRESS</span></div>
        <div className="process-grid">
          <div className="process-lead" data-reveal><h2>Three words.<br /><span>One direction.</span></h2><p>A focused process keeps the work honest, the decisions clear and the outcome aligned with what you set out to achieve.</p></div>
          <div className="process-steps">{[["01","Design","Understand the problem. Find the signal. Shape the experience."],["02","Build","Turn the direction into a fast, accessible, reliable product."],["03","Deploy","Launch with confidence. Learn, refine and keep moving."]].map(([n,t,d]) => <div className="process-step" key={n} data-reveal><span>{n}</span><div><h3>{t}<i>.</i></h3><p>{d}</p></div><span className="step-arrow">↗</span></div>)}</div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-top" data-reveal><span>05 / HAVE SOMETHING IN MIND?</span><span>THE NEXT CHAPTER STARTS HERE</span></div>
        <div className="contact-main" data-reveal><h2>Let&apos;s make<br /><span>it meaningful.</span></h2><a className="contact-button" href="mailto:technoorpvt@gmail.com?subject=Project%20enquiry">Start a conversation <Arrow diagonal /></a></div>
        <div className="contact-bottom"><div><span className="contact-label">WRITE TO US</span><a href="mailto:technoorpvt@gmail.com">technoorpvt@gmail.com</a></div><div><span className="contact-label">FIND US</span><span>Rewa, Madhya Pradesh, India</span></div><div><span className="contact-label">FOLLOW ALONG</span><a href="https://instagram.com/0.5_x_NoorTechnnologies" target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a></div></div>
      </section>

      <footer className="footer"><a className="footer-brand" href="#home">NOOR<span>.</span></a><span>Independent by nature. Digital by design.</span><span>© {new Date().getFullYear()} NOOR Technologies</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
