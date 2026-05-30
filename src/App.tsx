"use client";

import { useEffect, useState, useRef } from "react";
import { cn } from "@/utils/cn";

/* ═══════════════════════════════════════════════
   NEXUS — FORGE THE FUTURE
   A Cinematic Dark-Edge Digital Experience
   ═══════════════════════════════════════════════ */

/* ── Constants ── */
const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "disrupt", label: "Disrupt" },
  { id: "work", label: "Work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "manifesto", label: "Manifesto" },
  { id: "contact", label: "Contact" },
];

const WORK = [
  { title: "PHANTOM PROTOCOL", category: "Blockchain", desc: "Decentralized identity layer for the dark web's next generation. Zero-knowledge proofs. Infinite scale.", color: "#FF003C" },
  { title: "OBSIDIAN ARMS", category: "Defense UI", desc: "Tactical command interface for autonomous drone swarms. 2ms latency. Neural link ready.", color: "#00F0FF" },
  { title: "NOIR COLLECTIVE", category: "Fashion / AR", desc: "AI-generated streetwear collection experienced through augmented reality. 100k drops in 48hrs.", color: "#7B2FFF" },
  { title: "CYPHER VAULT", category: "Cybersecurity", desc: "Military-grade encryption dashboard for high-net-worth individuals. Zero-trust architecture.", color: "#FF6B35" },
];

const CAPABILITIES = [
  { icon: "⚡", title: "Edge Compute", desc: "Real-time processing at the network boundary. Sub-millisecond response." },
  { icon: "🌀", title: "Neural Interfaces", desc: "Brain-computer interaction design. Thought-to-action pipelines." },
  { icon: "🔮", title: "Generative Systems", desc: "AI-native creative engines producing infinite brand variations." },
  { icon: "🛡️", title: "Zero-Trust Security", desc: "Every node verified. Every packet authenticated. No exceptions." },
  { icon: "🌐", title: "Mesh Networks", desc: "Decentralized infrastructure resistant to surveillance and failure." },
  { icon: "🔥", title: "Digital Alchemy", desc: "Turning data streams into commercial gold. Algorithmic wealth engines." },
];

/* ── Generate grid particles ── */
function useGridParticles() {
  const [particles, setParticles] = useState<{ x: number; y: number; size: number; opacity: number; delay: number }[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 60 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.5 + 0.1,
      delay: Math.random() * 5,
    }));
    setParticles(generated);
  }, []);

  return particles;
}

/* ── Scroll reveal hook ── */
function useRevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

/* ── Counter hook ── */
function useCountUp(end: number, duration: number = 2000, start: boolean = true) {
  const [count, setCount] = useState(0);
  const ref = useRef<number>(0);

  useEffect(() => {
    if (!start) return;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      ref.current = Math.floor(eased * end);
      setCount(ref.current);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, start]);

  return count;
}

/* ── Mouse Position Hook ── */
function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handle = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return pos;
}

/* ═══════════════════════════════════════════════
   COMPONENTS
   ═══════════════════════════════════════════════ */

/* ── Navigation ── */
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);

      const sectionElements = SECTIONS.map((s) => document.getElementById(s.id));
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el && el.offsetTop <= scrollY + 200) {
          setActive(SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#0A0A0F]/90 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#FF003C] to-[#FF6B35] flex items-center justify-center text-white font-display text-xl shadow-lg shadow-[#FF003C]/20 group-hover:shadow-[#FF003C]/40 transition-shadow duration-300">
              N
            </div>
            <span className="font-display text-2xl tracking-widest text-white hidden sm:block">
              NEXUS
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={cn(
                  "relative text-sm font-medium uppercase tracking-[0.15em] transition-colors duration-300",
                  active === s.id ? "text-[#FF003C]" : "text-[#8888AA] hover:text-white"
                )}
              >
                {s.label}
                {active === s.id && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 h-[2px] bg-[#FF003C]" />
                )}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF003C] text-white text-sm font-semibold uppercase tracking-wider rounded hover:bg-[#CC0030] transition-all duration-300 shadow-lg shadow-[#FF003C]/25 hover:shadow-[#FF003C]/50"
          >
            Get Access
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
            aria-label="Toggle menu"
          >
            <span className={cn("block w-6 h-[2px] bg-white transition-all duration-300", menuOpen && "rotate-45 translate-y-[3.5px]")} />
            <span className={cn("block w-6 h-[2px] bg-white transition-all duration-300", menuOpen && "opacity-0")} />
            <span className={cn("block w-6 h-[2px] bg-white transition-all duration-300", menuOpen && "-rotate-45 -translate-y-[3.5px]")} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#0A0A0F]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-10 transition-all duration-500 md:hidden",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {SECTIONS.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={() => setMenuOpen(false)}
            className="font-display text-5xl tracking-wider text-white hover:text-[#FF003C] transition-colors duration-300"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            {s.label}
          </a>
        ))}
      </div>
    </>
  );
}

/* ── Cursor Glow ── */
function CursorGlow() {
  const pos = useMousePosition();
  return (
    <div
      className="cursor-glow"
      style={{ left: pos.x, top: pos.y }}
    />
  );
}

/* ── Scanline Overlay ── */
function Scanlines() {
  return <div className="scanlines" />;
}

/* ── Grid Background ── */
function GridBackground() {
  const particles = useGridParticles();
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00F0FF" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      {/* Particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-[#00F0FF] animate-neon-pulse"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDelay: `${p.delay}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ── Section Heading ── */
function SectionHeading({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) {
  return (
    <div className="reveal mb-16">
      <span className="text-[#FF003C] font-alt-display text-lg tracking-[0.3em]">{number}</span>
      <h2 className="font-display text-5xl md:text-7xl text-white mt-2 leading-none tracking-wider">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#8888AA] text-lg mt-4 max-w-2xl font-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ── Stat Counter ── */
function StatCounter({ value, suffix, label, start }: { value: number; suffix: string; label: string; start: boolean }) {
  const count = useCountUp(value, 2000, start);
  return (
    <div className="text-center">
      <div className="font-display text-5xl md:text-6xl text-white">
        {count}
        <span className="text-[#FF003C]">{suffix}</span>
      </div>
      <div className="text-[#8888AA] text-sm uppercase tracking-widest mt-2">{label}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 1 — HERO
   ═══════════════════════════════════════════════ */
function HeroSection() {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-[#FF003C]/5 blur-[120px] animate-neon-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#7B2FFF]/5 blur-[120px] animate-neon-pulse" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#00F0FF]/3 blur-[150px]" />

      {/* Hero content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Kicker */}
        <div className="reveal reveal-delay-1 mb-6 inline-flex items-center gap-3 px-4 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#FF003C] animate-neon-pulse" />
          <span className="text-[#8888AA] text-xs uppercase tracking-[0.25em] font-medium">
            The Future Is Not Coming
          </span>
        </div>

        {/* Main Headline */}
        <h1
          data-text="FORGE THE FUTURE"
          className={cn(
            "font-display text-7xl sm:text-8xl md:text-[10rem] lg:text-[12rem] text-white leading-none tracking-tight mb-6",
            glitch && "glitch"
          )}
        >
          <span className="block text-shimmer">FORGE THE</span>
          <span className="block text-[#FF003C] drop-shadow-[0_0_30px_rgba(255,0,60,0.5)]">
            FUTURE
          </span>
        </h1>

        {/* Subheadline */}
        <p className="reveal reveal-delay-2 text-lg md:text-xl text-[#8888AA] max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          We build the infrastructure, interfaces, and identities for a world
          <span className="text-[#00F0FF]"> beyond the veil</span>. Are you ready to cross?
        </p>

        {/* CTA Button */}
        <div className="reveal reveal-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-[#FF003C] text-white font-bold text-lg uppercase tracking-widest overflow-hidden rounded-sm transition-all duration-500 hover:scale-105"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#FF003C] via-[#FF6B35] to-[#FF003C] bg-[length:200%_100%] animate-[border-dance_3s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10">Enter the Void</span>
            <svg className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold uppercase tracking-widest text-sm hover:bg-white/5 transition-all duration-300 rounded-sm"
          >
            View Our Work
          </a>
        </div>

        {/* Bottom indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
          <span className="text-[#8888AA] text-xs uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-[1px] h-10 bg-gradient-to-b from-[#FF003C] to-transparent" />
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 2 — DISRUPT (Stats + Philosophy)
   ═══════════════════════════════════════════════ */
function DisruptSection() {
  const [statsVisible, setStatsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="disrupt" className="relative py-32 md:py-48 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          number="01"
          title="DISRUPT THE VOID"
          subtitle="We don't follow trends. We end them. Every project is a declaration—a line drawn in the digital sand."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-20">
          <StatCounter value={247} suffix="+" label="Projects Delivered" start={statsVisible} />
          <StatCounter value={38} suffix="" label="Global Clients" start={statsVisible} />
          <StatCounter value={12} suffix="ms" label="Avg. Latency" start={statsVisible} />
          <StatCounter value={99.9} suffix="%" label="Uptime" start={statsVisible} />
        </div>

        {/* Philosophy blocks */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "SPEED IS THE ONLY ADVANTAGE", desc: "In a world that never stops moving, milliseconds separate legends from ghosts. We optimize for velocity at every layer.", accent: "#FF003C" },
            { title: "TRUST IS A LIABILITY", desc: "Zero-trust isn't just security architecture. It's a worldview. Verify everything. Assume nothing.", accent: "#00F0FF" },
            { title: "CHAOS IS RAW POTENTIAL", desc: "Order is a cage. We find signal in noise, beauty in entropy, and opportunity in the uncontrolled.", accent: "#7B2FFF" },
          ].map((item, i) => (
            <div
              key={i}
              className="reveal group relative p-8 bg-[#12121C] border border-white/5 hover:border-white/20 transition-all duration-500"
            >
              <div
                className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `linear-gradient(135deg, ${item.accent}11, transparent)` }}
              />
              <div className="relative z-10">
                <div className="w-10 h-[2px] mb-6" style={{ backgroundColor: item.accent }} />
                <h3 className="font-display text-xl text-white mb-4 tracking-wider">{item.title}</h3>
                <p className="text-[#8888AA] text-sm leading-relaxed font-light">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 3 — WORK
   ═══════════════════════════════════════════════ */
function WorkSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="work" className="relative py-32 md:py-48 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          number="02"
          title="RECENT WORK"
          subtitle="Proof is in the execution. Each project pushed boundaries further than the last."
        />

        <div className="space-y-6">
          {WORK.map((project, i) => (
            <div
              key={i}
              className={cn(
                "reveal group relative overflow-hidden transition-all duration-500 cursor-pointer border border-white/5 hover:border-white/20",
                activeIndex === i ? "bg-[#1C1C2E]" : "bg-[#12121C]"
              )}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {/* Accent line */}
              <div
                className={cn(
                  "absolute left-0 top-0 w-1 h-full transition-all duration-500",
                  activeIndex === i ? "opacity-100" : "opacity-0"
                )}
                style={{ backgroundColor: project.color }}
              />

              <div className="relative p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex-1">
                  <span className="text-xs uppercase tracking-[0.25em] font-medium" style={{ color: project.color }}>
                    {project.category}
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl text-white mt-2 tracking-wider group-hover:translate-x-2 transition-transform duration-300">
                    {project.title}
                  </h3>
                  <p className="text-[#8888AA] text-sm mt-3 max-w-2xl font-light leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-white/40 font-alt-display text-sm tracking-wider">{(i + 1).toString().padStart(2, '0')}</span>
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      backgroundColor: activeIndex === i ? project.color : 'transparent',
                      border: `1px solid ${activeIndex === i ? project.color : 'rgba(255,255,255,0.2)'}`
                    }}
                  >
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Expanded detail */}
              <div
                className={cn(
                  "overflow-hidden transition-all duration-500",
                  activeIndex === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <div className="px-8 md:px-12 pb-8 flex flex-wrap gap-3">
                  {["UI/UX Design", "Full-Stack Dev", "Blockchain", "AI Integration"].map((tag) => (
                    <span key={tag} className="px-3 py-1 text-xs uppercase tracking-wider border border-white/10 text-[#8888AA]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 text-center">
          <a href="#contact" className="inline-flex items-center gap-3 text-white font-semibold uppercase tracking-widest text-sm group">
            View All Projects
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 4 — CAPABILITIES
   ═══════════════════════════════════════════════ */
function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative py-32 md:py-48 px-6">
      {/* Divider with gradient */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF003C]/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          number="03"
          title="WHAT WE BRING"
          subtitle="A arsenal of capabilities engineered for the edge of what's possible."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap, i) => (
            <div
              key={i}
              className="reveal group relative p-8 bg-[#12121C] border border-white/5 hover:border-[#FF003C]/30 transition-all duration-500 overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute -inset-20 bg-gradient-to-r from-[#FF003C]/10 to-transparent opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-700 pointer-events-none" />

              <div className="relative z-10">
                <span className="text-3xl block mb-4">{cap.icon}</span>
                <h3 className="font-display text-xl text-white mb-3 tracking-wider">{cap.title}</h3>
                <p className="text-[#8888AA] text-sm leading-relaxed font-light">{cap.desc}</p>
              </div>

              {/* Corner bracket */}
              <div className="absolute bottom-4 right-4 text-[#FF003C]/20 font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {'</>'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 5 — MANIFESTO
   ═══════════════════════════════════════════════ */
function ManifestoSection() {
  return (
    <section id="manifesto" className="relative py-32 md:py-48 px-6">
      {/* Divider */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#7B2FFF]/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          number="04"
          title="THE MANIFESTO"
          subtitle="What we believe. How we build. Why it matters."
        />

        <div className="grid md:grid-cols-2 gap-8 md:gap-16">
          {/* Left column — statement */}
          <div className="reveal reveal-delay-1">
            <div className="sticky top-32">
              <p className="text-2xl md:text-3xl text-white font-light leading-relaxed">
                The internet is <span className="text-[#FF003C] font-semibold">broken</span>.{" "}
                It was built for connection but optimized for surveillance. For creativity but monetized by algorithms.
              </p>
              <div className="mt-8 w-16 h-[2px] bg-[#FF003C]" />
              <p className="mt-8 text-[#8888AA] font-light leading-relaxed">
                We're building the <span className="text-[#00F0FF]">alternative</span>. Projects that don't ask permission. 
                Systems that don't trust authority. Experiences that don't play by the rules.
              </p>
            </div>
          </div>

          {/* Right column — principles */}
          <div className="space-y-12">
            {[
              { num: "01", title: "Build. Don't Ask.", desc: "The best projects are the ones that never waited for approval. We ship first, apologize never." },
              { num: "02", title: "Speed is Identity.", desc: "How fast you move defines who you are. Patience is a death sentence in the digital age." },
              { num: "03", title: "Break the Frame.", desc: "Every convention is a constraint waiting to be shattered. Comfort is the enemy of innovation." },
              { num: "04", title: "Code is Poetry.", desc: "But poetry doesn't scale. We write code that bends reality and moves markets." },
            ].map((p, i) => (
              <div key={i} className="reveal group">
                <div className="flex items-start gap-6">
                  <span className="font-display text-5xl text-[#FF003C]/30 group-hover:text-[#FF003C]/60 transition-colors duration-500 leading-none">
                    {p.num}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-white mb-3 tracking-wider group-hover:text-[#00F0FF] transition-colors duration-300">
                      {p.title}
                    </h3>
                    <p className="text-[#8888AA] text-sm leading-relaxed font-light">{p.desc}</p>
                  </div>
                </div>
                {i < 3 && <div className="mt-8 h-[1px] bg-white/5" />}
              </div>
            ))}
          </div>
        </div>

        {/* Quote block */}
        <div className="reveal mt-24 p-12 md:p-20 bg-[#12121C] border border-white/5 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF003C] via-[#7B2FFF] to-[#00F0FF]" />
          <svg className="w-12 h-12 text-[#FF003C]/20 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <blockquote className="text-2xl md:text-3xl text-white font-light leading-relaxed max-w-4xl mx-auto">
            The future doesn't arrive — it's <span className="text-[#FF003C] font-semibold">taken</span>.{" "}
            By those willing to move faster, think deeper, and build{" "}
            <span className="text-[#00F0FF]">beyond the edge</span> of what's acceptable.
          </blockquote>
          <div className="mt-6 text-[#8888AA] text-sm uppercase tracking-widest">— The Nexus Collective</div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 6 — CONTACT / FOOTER
   ═══════════════════════════════════════════════ */
function ContactSection() {
  return (
    <section id="contact" className="relative py-32 md:py-48 px-6">
      {/* Divider */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF6B35]/20 to-transparent" />

      <div className="max-w-5xl mx-auto text-center">
        <SectionHeading
          number="05"
          title="ENTER THE VOID"
          subtitle="Ready to build something that breaks the mold? We don't take every client — only those ready to go all the way."
        />

        <div className="reveal reveal-delay-2 max-w-2xl mx-auto space-y-8">
          {/* Contact method cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Email", value: "void@nexus.io", icon: "✉" },
              { label: "Signal", value: "@nexus.void", icon: "🔐" },
              { label: "Matrix", value: "#nexus:matrix.io", icon: "🌀" },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-[#12121C] border border-white/5 hover:border-[#FF003C]/30 transition-all duration-300 group cursor-pointer">
                <span className="text-2xl block mb-3">{item.icon}</span>
                <div className="text-[#8888AA] text-xs uppercase tracking-[0.2em] mb-1">{item.label}</div>
                <div className="text-white font-medium text-sm group-hover:text-[#FF003C] transition-colors">{item.value}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#"
            className="group relative inline-flex items-center gap-3 px-12 py-5 bg-[#FF003C] text-white font-bold text-lg uppercase tracking-widest overflow-hidden rounded-sm transition-all duration-500 hover:scale-105 shadow-2xl shadow-[#FF003C]/20"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#FF003C] via-[#FF6B35] to-[#FF003C] bg-[length:200%_100%] animate-[border-dance_3s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10">Start Your Descent</span>
            <svg className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>

          <p className="text-[#8888AA] text-xs leading-relaxed">
            By reaching out, you agree to enter a world without guarantees.
            <br />
            <span className="text-[#FF003C]/60">Average response time: 4.7 hours. If we're interested.</span>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="reveal mt-32 pt-12 border-t border-white/5 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#FF003C] to-[#FF6B35] flex items-center justify-center text-white font-display text-sm">
              N
            </div>
            <span className="font-display text-lg tracking-wider text-white">NEXUS</span>
          </div>

          <div className="flex gap-8 text-xs uppercase tracking-[0.2em] text-[#8888AA]">
            <a href="#hero" className="hover:text-[#FF003C] transition-colors">Home</a>
            <a href="#work" className="hover:text-[#FF003C] transition-colors">Work</a>
            <a href="#manifesto" className="hover:text-[#FF003C] transition-colors">Manifesto</a>
            <a href="#contact" className="hover:text-[#FF003C] transition-colors">Contact</a>
          </div>

          <div className="text-[#8888AA] text-xs">
            © 2025 — Forged in the void
          </div>
        </div>
      </footer>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   APP — ROOT COMPOSITION
   ═══════════════════════════════════════════════ */
export default function App() {
  useRevealObserver();

  return (
    <div className="relative min-h-screen bg-[#0A0A0F] text-white overflow-hidden selection:bg-[#FF003C] selection:text-white">
      {/* Ambient layers */}
      <CursorGlow />
      <Scanlines />
      <GridBackground />

      {/* Navigation */}
      <Navigation />

      {/* Sections */}
      <main className="relative z-10">
        <HeroSection />
        <DisruptSection />
        <WorkSection />
        <CapabilitiesSection />
        <ManifestoSection />
        <ContactSection />
      </main>
    </div>
  );
}
