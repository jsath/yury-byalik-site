"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* ================================================================
   SCROLL ANIMATION UTILITIES
   ================================================================ */

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
}) {
  const { ref, visible } = useInView(0.08);

  const offsets: Record<string, string> = {
    up: "translateY(36px)",
    down: "translateY(-36px)",
    left: "translateX(36px)",
    right: "translateX(-36px)",
    none: "none",
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : offsets[direction],
        transition: `opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ================================================================
   NAVIGATION
   ================================================================ */

function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-base/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <a
          href="#"
          className="font-display text-xl md:text-2xl tracking-[0.12em] text-cream hover:text-gold transition-colors duration-300"
        >
          YB
        </a>

        <div className="flex items-center gap-6 md:gap-10">
          {["About", "Expertise", "Contact"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className={`font-body text-[11px] md:text-xs tracking-[0.25em] uppercase text-cream-dim hover:text-gold transition-colors duration-300 ${
                label === "Expertise" ? "hidden sm:block" : ""
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ================================================================
   MARQUEE
   ================================================================ */

function Marquee({ reverse = false }: { reverse?: boolean }) {
  const items = [
    "Legal Strategy",
    "Mergers & Acquisitions",
    "SEO & Digital",
    "Technology",
  ];

  const strip = items.map((item, i) => (
    <span key={i} className="flex items-center shrink-0">
      <span className="font-body text-[11px] tracking-[0.25em] uppercase text-cream-muted/70 whitespace-nowrap">
        {item}
      </span>
      <span className="text-gold/40 mx-8 text-[8px]">◆</span>
    </span>
  ));

  return (
    <div className="overflow-hidden py-5 border-y border-border/60">
      <div
        className="marquee-track"
        data-reverse={reverse ? "true" : undefined}
      >
        {/* 4 copies for seamless loop */}
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex items-center shrink-0">
            {strip}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================================================================
   HERO
   ================================================================ */

function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(184,150,90,0.045)_0%,transparent_70%)]" />

      {/* Decorative corner lines */}
      <div className="absolute top-20 left-8 md:left-16 w-px h-20 bg-gradient-to-b from-gold/20 to-transparent" />
      <div className="absolute top-20 left-8 md:left-16 h-px w-20 bg-gradient-to-r from-gold/20 to-transparent" />
      <div className="absolute bottom-20 right-8 md:right-16 w-px h-20 bg-gradient-to-t from-gold/20 to-transparent" />
      <div className="absolute bottom-20 right-8 md:right-16 h-px w-20 bg-gradient-to-l from-gold/20 to-transparent" />

      <div className="relative z-10 text-center px-6">
        <h1 className="font-display leading-[0.82]">
          <span
            className="block text-[17vw] md:text-[11vw] lg:text-[9vw] font-light tracking-[0.18em] text-cream"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0) scale(1)" : "translateY(12px) scale(0.97)",
              transition: `all 1.3s ${ease} 0.3s`,
            }}
          >
            YURY
          </span>
          <span
            className="block text-[17vw] md:text-[11vw] lg:text-[9vw] font-bold tracking-[0.06em] text-cream"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0) scale(1)" : "translateY(12px) scale(0.97)",
              transition: `all 1.3s ${ease} 0.5s`,
            }}
          >
            BYALIK
          </span>
        </h1>

        {/* Gold rule */}
        <div
          className="mx-auto mt-8 mb-7 h-px w-20 bg-gold origin-center"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "scaleX(1)" : "scaleX(0)",
            transition: `all 0.7s ${ease} 0.9s`,
          }}
        />

        {/* Subtitle */}
        <p
          className="font-body text-[11px] md:text-sm tracking-[0.35em] uppercase text-cream-dim"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(16px)",
            transition: `all 0.7s ${ease} 1.05s`,
          }}
        >
          Attorney at Law&ensp;·&ensp;Dealmaker&ensp;·&ensp;Digital Strategist
        </p>
      </div>

      {/* Scroll line */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{
          opacity: loaded ? 0.5 : 0,
          transition: `opacity 0.8s ease 1.6s`,
        }}
      >
        <span className="font-body text-[9px] tracking-[0.3em] uppercase text-cream-muted">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-gold/50 to-transparent" />
      </div>
    </section>
  );
}

/* ================================================================
   ABOUT
   ================================================================ */

function About() {
  return (
    <section id="about" className="py-24 md:py-36 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-24">
          {/* Pull quote */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-display text-[2rem] md:text-4xl lg:text-[2.75rem] italic text-cream leading-[1.25] tracking-wide">
                &ldquo;Where law
                <br />
                meets
                <br />
                <span className="text-gold">leverage.</span>&rdquo;
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 flex items-center gap-5">
                <div className="h-px flex-1 bg-border" />
                <span className="font-body text-[10px] tracking-[0.35em] uppercase text-cream-muted">
                  Yury Byalik, Esq.
                </span>
              </div>
            </Reveal>
          </div>

          {/* Bio */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="font-body text-cream-dim text-base md:text-[1.1rem] leading-[1.8] mb-7">
                Yury Byalik is an attorney and dealmaker who operates at the
                intersection of legal strategy, mergers &amp; acquisitions,
                search engine optimization, and technology.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body text-cream-dim text-base md:text-[1.1rem] leading-[1.8] mb-7">
                With a Juris Doctor from Widener University School of Law and
                years of hands-on experience structuring deals, he brings a rare
                combination of legal rigor and entrepreneurial instinct to every
                engagement.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="font-body text-cream-dim text-base md:text-[1.1rem] leading-[1.8]">
                His work spans from advising on complex M&amp;A transactions at
                Onfolio to founding Level Field&thinsp;&mdash;&thinsp;a company
                dedicated to making professional web presence accessible to
                every small business. A Conductor Searchlight certified SEO
                strategist and published author on search optimization, he
                understands both the mechanics of digital visibility and the
                legal frameworks that govern commerce.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   EXPERTISE
   ================================================================ */

const expertise = [
  {
    num: "01",
    title: "Legal Strategy",
    body: "JD from Widener University School of Law. Experienced in corporate law, regulatory compliance, and legal counsel for businesses navigating complex transactions and growth.",
  },
  {
    num: "02",
    title: "Mergers & Acquisitions",
    body: "Structured and executed deals at Onfolio. Active member of Meraki Deal Makers. Deep understanding of due diligence, valuation, and the mechanics of closing.",
  },
  {
    num: "03",
    title: "SEO & Digital Strategy",
    body: "Conductor Searchlight certified. Published thought leader on search engine optimization. Combines technical SEO knowledge with strategic content positioning.",
  },
  {
    num: "04",
    title: "Technology & Web",
    body: "Founder of Level Field, building affordable professional websites for small businesses. Bridges the gap between legal expertise and digital execution.",
  },
];

function Expertise() {
  return (
    <section id="expertise" className="py-24 md:py-36 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="flex items-center gap-6 mb-16 md:mb-20">
            <h2 className="font-display text-2xl md:text-3xl text-cream font-light tracking-[0.08em]">
              Expertise
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {expertise.map((item, i) => (
            <Reveal key={item.num} delay={i * 0.1}>
              <div className="group relative p-8 md:p-10 border border-border/70 rounded-sm bg-surface/40 hover:bg-surface-light/50 hover:border-border-light transition-all duration-500 h-full">
                {/* Large background number */}
                <span className="font-display text-[4rem] md:text-[5rem] font-light text-gold/[0.07] group-hover:text-gold/[0.15] transition-colors duration-700 absolute top-4 right-6 leading-none select-none">
                  {item.num}
                </span>

                <div className="relative z-10">
                  <h3 className="font-display text-xl md:text-2xl text-cream mb-4 tracking-wide">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm md:text-[0.94rem] text-cream-muted leading-[1.75]">
                    {item.body}
                  </p>
                </div>

                {/* Hover accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   BACKGROUND / EXPERIENCE
   ================================================================ */

const experience = [
  {
    role: "Founder",
    org: "Level Field",
    desc: "Building affordable, professional websites that give small businesses a real digital presence.",
    link: "https://levelfield.com",
  },
  {
    role: "Mergers & Acquisitions",
    org: "Onfolio",
    desc: "Structured and executed M&A transactions for a publicly-traded digital acquisition company.",
  },
  {
    role: "Member",
    org: "Meraki Deal Makers",
    desc: "Active participant in a premier community of M&A professionals and entrepreneurs.",
  },
  {
    role: "Juris Doctor",
    org: "Widener University School of Law",
    desc: "Comprehensive legal education with focus on corporate and business law.",
  },
];

function Background() {
  return (
    <section className="py-24 md:py-36 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="flex items-center gap-6 mb-16 md:mb-20">
            <h2 className="font-display text-2xl md:text-3xl text-cream font-light tracking-[0.08em]">
              Background
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>
        </Reveal>

        <div>
          {experience.map((item, i) => (
            <Reveal key={item.org} delay={i * 0.08}>
              <div className="group border-t border-border/70 py-8 md:py-10 flex flex-col md:flex-row md:items-start gap-3 md:gap-14 hover:bg-surface/20 transition-colors duration-400 px-3 md:px-5 -mx-3 md:-mx-5 rounded-sm">
                <div className="md:w-52 shrink-0">
                  <span className="font-body text-[11px] tracking-[0.25em] uppercase text-gold/80">
                    {item.role}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl md:text-[1.45rem] text-cream mb-2 tracking-wide">
                    {item.org}
                  </h3>
                  <p className="font-body text-sm text-cream-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-[10px] tracking-[0.2em] uppercase text-cream-muted/60 hover:text-gold transition-colors duration-300 self-start md:mt-1 shrink-0 group-hover:text-cream-muted"
                  >
                    Visit&ensp;↗
                  </a>
                )}
              </div>
            </Reveal>
          ))}
          <div className="border-t border-border/70" />
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   CONTACT
   ================================================================ */

function Contact() {
  return (
    <section id="contact" className="py-24 md:py-36 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] text-cream font-light italic tracking-wide mb-6">
            Let&rsquo;s connect.
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="font-body text-cream-muted text-base md:text-lg mb-12 max-w-lg mx-auto leading-relaxed">
            Whether it&rsquo;s a deal, a legal question, or a digital strategy
            conversation&thinsp;&mdash;&thinsp;I&rsquo;m always open to
            connecting.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="flex items-center justify-center gap-10">
            <a
              href="https://linkedin.com/in/ybyalik"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 font-body text-[11px] tracking-[0.25em] uppercase text-cream-dim hover:text-gold transition-colors duration-300"
            >
              <span>LinkedIn</span>
              <svg
                className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 17L17 7M17 7H7M17 7v10"
                />
              </svg>
            </a>

            <span className="w-px h-4 bg-border-light" />

            <a
              href="https://levelfield.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 font-body text-[11px] tracking-[0.25em] uppercase text-cream-dim hover:text-gold transition-colors duration-300"
            >
              <span>Level Field</span>
              <svg
                className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 17L17 7M17 7H7M17 7v10"
                />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================
   FOOTER
   ================================================================ */

function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 border-t border-border/50">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-body text-[11px] text-cream-muted/60 tracking-wider">
          © {new Date().getFullYear()} Yury Byalik. All rights reserved.
        </span>
        <span className="font-display text-sm text-cream-muted/40 italic tracking-wide">
          Esq.
        </span>
      </div>
    </footer>
  );
}

/* ================================================================
   PAGE
   ================================================================ */

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Expertise />
        <Marquee reverse />
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
