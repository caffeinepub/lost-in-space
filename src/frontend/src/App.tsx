import AdminDashboard from "@/components/AdminDashboard";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Menu,
  MessageCircle,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SiInstagram, SiLinkedin } from "react-icons/si";

// ─────────────────────────────────────────────
// Google Form URL
// ─────────────────────────────────────────────
const GOOGLE_FORM_URL = "https://forms.gle/yuUSuB4YsQtr4FEc9";

function openApplyForm() {
  window.open(GOOGLE_FORM_URL, "_blank", "noopener,noreferrer");
}

// ─────────────────────────────────────────────
// Nav link helper
// ─────────────────────────────────────────────
function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

// ─────────────────────────────────────────────
// Sticky Navigation
// ─────────────────────────────────────────────
function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "About", id: "about", ocid: "nav.about.link" },
    {
      label: "Research Circle",
      id: "research-circle",
      ocid: "nav.research_circle.link",
    },
    {
      label: "How It Works",
      id: "how-it-works",
      ocid: "nav.how_it_works.link",
    },
    { label: "Values", id: "values", ocid: "nav.values.link" },
    { label: "Join", id: "join", ocid: "nav.join.link" },
  ];

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "nav-blur border-b border-border/50 shadow-lg" : ""
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollToSection("hero")}
          className="transition-opacity hover:opacity-80"
        >
          <img
            src="/assets/uploads/ChatGPT-Image-Feb-27-2026-10_16_29-AM-1.png"
            alt="Lost in Space"
            className="h-8 w-auto"
          />
        </button>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => scrollToSection(link.id)}
                data-ocid={link.ocid}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="nav.apply.link"
          className="hidden rounded-full border border-primary/40 bg-primary/10 px-5 py-2 text-sm font-medium text-primary transition-all hover:bg-primary/20 hover:shadow-glow-primary-sm md:inline-flex"
        >
          Apply
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-lg p-2 text-muted-foreground hover:bg-white/10 hover:text-foreground md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle mobile menu"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="nav-blur border-b border-border/50 md:hidden">
          <ul className="flex flex-col px-6 pb-4 pt-2">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => {
                    scrollToSection(link.id);
                    setMobileOpen(false);
                  }}
                  data-ocid={link.ocid}
                  className="w-full py-3 text-left text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="nav.mobile.apply.link"
                onClick={() => setMobileOpen(false)}
                className="block w-full rounded-full border border-primary/40 bg-primary/10 py-2 text-center text-sm font-medium text-primary hover:bg-primary/20"
              >
                Apply
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

// ─────────────────────────────────────────────
// Hero Section
// ─────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden"
    >
      {/* Content */}
      <div className="relative z-20 mx-auto max-w-3xl px-6 text-center">
        {/* Badge */}
        <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium tracking-widest text-primary uppercase">
          Student-led Initiative
        </div>

        {/* Logo / Title */}
        <div className="animate-fade-in-up-delay-1">
          <img
            src="/assets/uploads/ChatGPT-Image-Feb-27-2026-10_16_29-AM-1.png"
            alt="Lost in Space"
            className="mx-auto max-w-xs sm:max-w-sm md:max-w-md w-full"
          />
        </div>

        {/* Subtitle */}
        <p className="animate-fade-in-up-delay-2 mt-6 font-display text-xl font-medium text-muted-foreground sm:text-2xl">
          A student-led initiative exploring space, research, and curiosity.
        </p>

        {/* Description */}
        <p className="animate-fade-in-up-delay-3 mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground/80">
          Lost in Space is a small community built around curiosity about space
          and science. Through discussions, research exploration, and
          collaborative learning, we make complex ideas more approachable for
          beginners.
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-up-delay-4 mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button
            onClick={openApplyForm}
            data-ocid="hero.join_circle.primary_button"
            className="animate-pulse-glow group rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-glow-primary"
          >
            Join the Research Paper Circle
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>

          <button
            type="button"
            onClick={() => scrollToSection("about")}
            data-ocid="hero.learn_more.secondary_button"
            className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-medium text-foreground/80 transition-all hover:border-white/40 hover:bg-white/10 hover:text-foreground"
          >
            Learn More
            <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 animate-bounce"
        aria-hidden="true"
      >
        <ChevronDown className="h-5 w-5 text-muted-foreground/50" />
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// About Section
// ─────────────────────────────────────────────
function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-16 md:grid-cols-2">
          {/* Left: heading */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium tracking-widest text-primary uppercase">
              About
            </div>
            <h2 className="font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              Curiosity as a{" "}
              <span className="gradient-text">starting point</span>
            </h2>
            <hr className="section-divider mt-6" />
          </div>

          {/* Right: copy */}
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Lost in Space exists for people who are curious about space,
              science, and research but may not know where to begin. It's a
              student-led initiative — not a formal institution, not a course,
              and definitely not a corporation.
            </p>
            <p>
              We believe the best way to understand complex ideas is to sit with
              them together. To ask questions out loud. To be comfortable not
              knowing the answer yet.
            </p>
            <p>
              Our community is built on the idea that curiosity is enough to get
              started. You don't need a background in physics or a science
              degree. You just need the desire to explore.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                {
                  icon: Users,
                  label: "Student-led",
                  desc: "Built by students, for students",
                },
                {
                  icon: BookOpen,
                  label: "Beginner-friendly",
                  desc: "No prerequisites required",
                },
                {
                  icon: MessageCircle,
                  label: "Discussion-based",
                  desc: "Learning through conversation",
                },
                {
                  icon: TrendingUp,
                  label: "Collaborative",
                  desc: "Everyone grows together",
                },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="glass-card rounded-xl p-4">
                  <Icon className="mb-2 h-5 w-5 text-primary" />
                  <p className="text-sm font-semibold text-foreground">
                    {label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Research Paper Circle Section
// ─────────────────────────────────────────────
function ResearchCircleSection() {
  const bulletPoints = [
    { text: "Read real research papers from scientific journals", num: "01" },
    { text: "Discuss ideas openly in a supportive environment", num: "02" },
    { text: "Ask questions without hesitation", num: "03" },
    { text: "Build research thinking skills over time", num: "04" },
  ];

  return (
    <section id="research-circle" className="relative py-24 md:py-32">
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium tracking-widest text-primary uppercase">
            Core Initiative
          </div>
          <h2 className="font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
            Research Paper Circle
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            The Research Paper Circle is a small discussion group where members
            read and break down real research papers together. No formal
            teaching. No lectures. Just collaborative exploration of ideas.
          </p>
        </div>

        {/* Bullet points */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {bulletPoints.map((point) => (
            <div
              key={point.num}
              className="glass-card group flex items-start gap-5 rounded-2xl p-6 transition-all hover:border-primary/30 hover:shadow-glow-primary-sm"
            >
              <span className="font-display text-3xl font-bold text-primary/30 transition-colors group-hover:text-primary/60">
                {point.num}
              </span>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {point.text}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Button
            onClick={openApplyForm}
            data-ocid="research_circle.apply.button"
            className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 hover:shadow-glow-primary"
          >
            Apply to Join
          </Button>
          <p className="mt-3 text-xs text-muted-foreground/60">
            Applications are reviewed on a rolling basis.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// How It Works Section
// ─────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      title: "Paper Selection",
      description:
        "A research paper is selected each session — typically from a space science or STEM journal, chosen for its accessibility and relevance.",
    },
    {
      step: "02",
      title: "Independent Reading",
      description:
        "Members attempt to read the paper before the session. Don't worry if it's confusing — that's entirely normal and expected.",
    },
    {
      step: "03",
      title: "Group Breakdown",
      description:
        "During the session, the group breaks the paper down together, section by section, making sense of the methodology and findings.",
    },
    {
      step: "04",
      title: "Open Discussion",
      description:
        "Questions and discussion help clarify complex ideas. Every question is welcome. Every perspective matters.",
    },
  ];

  return (
    <section id="how-it-works" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium tracking-widest text-primary uppercase">
            Process
          </div>
          <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
            How It Works
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-8 hidden h-[calc(100%-4rem)] w-px -translate-x-1/2 bg-gradient-to-b from-primary/30 via-primary/20 to-transparent lg:block"
          />

          <div className="grid gap-8 lg:grid-cols-2">
            {steps.map((step, i) => (
              <div
                key={step.step}
                className={`glass-card relative rounded-2xl p-7 transition-all hover:border-primary/30 ${
                  i % 2 === 0 ? "lg:mr-8" : "lg:ml-8 lg:mt-12"
                }`}
              >
                {/* Step number */}
                <div className="mb-4 flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 font-display text-sm font-bold text-primary">
                    {step.step}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tagline */}
        <p className="mt-16 text-center font-display text-lg font-medium italic text-muted-foreground/80">
          "The goal is not perfection, but gradual understanding."
        </p>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Values Section
// ─────────────────────────────────────────────
function ValuesSection() {
  const values = [
    {
      title: "Curiosity",
      description:
        "Questions are not a sign of weakness — they're how ideas grow. Every question deserves an honest attempt.",
      icon: "✦",
    },
    {
      title: "Consistency",
      description:
        "Progress doesn't come from intensity. It comes from showing up, week after week, even when things are difficult.",
      icon: "◈",
    },
    {
      title: "Respect",
      description:
        "All discussions remain constructive. Disagreement is welcome; dismissiveness is not. Every voice matters here.",
      icon: "◇",
    },
    {
      title: "Growth",
      description:
        "Everyone begins as a beginner. The gap between 'confused' and 'understanding' is just time and the right environment.",
      icon: "△",
    },
  ];

  return (
    <section id="values" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-primary/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium tracking-widest text-primary uppercase">
            Philosophy
          </div>
          <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
            Values
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted-foreground">
            The principles that shape how we learn, discuss, and grow together.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="glass-card group rounded-2xl p-7 transition-all hover:border-primary/30 hover:shadow-glow-primary-sm"
            >
              <span
                className="mb-4 block font-display text-2xl text-primary/70 transition-colors group-hover:text-primary"
                aria-hidden="true"
              >
                {value.icon}
              </span>
              <h3 className="mb-2 font-display text-lg font-semibold text-foreground">
                {value.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Community / Join Section
// ─────────────────────────────────────────────
function JoinSection() {
  return (
    <section id="join" className="relative py-24 md:py-32">
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 h-px w-full max-w-xl -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute bottom-0 left-1/2 h-px w-full max-w-xl -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium tracking-widest text-primary uppercase">
          Community
        </div>
        <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl md:text-6xl">
          Join the <span className="gradient-text">Community</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
          If you're curious about space and science — whether you're just
          starting out or have been following research for years — there's a
          place for you here.
        </p>

        {/* Primary CTA */}
        <Button
          onClick={openApplyForm}
          data-ocid="join.apply.primary_button"
          className="mt-10 rounded-full bg-primary px-10 py-4 text-base font-semibold text-primary-foreground hover:bg-primary/90 hover:shadow-glow-primary"
        >
          Apply to the Research Paper Circle
        </Button>

        {/* Social links */}
        <div className="mt-12">
          <p className="mb-5 text-sm text-muted-foreground/70">
            Follow Lost in Space for updates
          </p>
          <div className="flex items-center justify-center gap-5">
            <a
              href="https://www.instagram.com/lostinspaceorg/"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="join.instagram.link"
              aria-label="Lost in Space on Instagram"
              className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-card/60 px-5 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-foreground"
            >
              <SiInstagram className="h-4 w-4" />
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/company/lostinspaceorg"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="join.linkedin.link"
              aria-label="Lost in Space on LinkedIn"
              className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-card/60 px-5 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-foreground"
            >
              <SiLinkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const footerNavLinks: Array<
    { label: string; ocid: string } & ({ id: string } | { action: () => void })
  > = [
    { label: "About", id: "about", ocid: "footer.about.link" },
    {
      label: "Research Circle",
      id: "research-circle",
      ocid: "footer.research_circle.link",
    },
    { label: "Apply", action: openApplyForm, ocid: "footer.apply.link" },
    { label: "Contact", id: "join", ocid: "footer.contact.link" },
  ];

  return (
    <footer className="relative border-t border-border/50 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <img
              src="/assets/uploads/ChatGPT-Image-Feb-27-2026-10_16_29-AM-1.png"
              alt="Lost in Space"
              className="h-6 w-auto"
            />
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Student-led initiative exploring space and research.
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="space-y-2">
              {footerNavLinks.map((link) => (
                <li key={link.label}>
                  {"action" in link ? (
                    <button
                      type="button"
                      onClick={link.action}
                      data-ocid={link.ocid}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        scrollToSection((link as { id: string }).id)
                      }
                      data-ocid={link.ocid}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <p className="mb-4 text-sm font-medium text-foreground/70">
              Follow
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/lostinspaceorg/"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.instagram.link"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
              >
                <SiInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/lostinspaceorg"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.linkedin.link"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
              >
                <SiLinkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/30 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground/50">
            © {year} Lost in Space. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-muted-foreground/50">
              Built with love using{" "}
              <a
                href={caffeineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition-colors hover:text-muted-foreground"
              >
                caffeine.ai
              </a>
            </p>
            {/* Discreet admin link */}
            <button
              type="button"
              onClick={() => {
                window.location.hash = "#/admin";
              }}
              data-ocid="footer.admin.link"
              className="text-xs text-muted-foreground/25 transition-colors hover:text-muted-foreground/50"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
// Section divider component
// ─────────────────────────────────────────────
function SectionDivider() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <hr className="section-divider" />
    </div>
  );
}

// ─────────────────────────────────────────────
// Public Site
// ─────────────────────────────────────────────
function PublicSite() {
  return (
    <div className="relative min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <ResearchCircleSection />
        <SectionDivider />
        <HowItWorksSection />
        <SectionDivider />
        <ValuesSection />
        <SectionDivider />
        <JoinSection />
      </main>
      <Footer />
    </div>
  );
}

// ─────────────────────────────────────────────
// App Root — hash-based routing
// ─────────────────────────────────────────────
export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const handler = () => setHash(window.location.hash);
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  if (hash === "#/admin") {
    return <AdminDashboard />;
  }

  return <PublicSite />;
}
