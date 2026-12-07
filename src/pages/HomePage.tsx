import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import {
  Dealer360WalkthroughSVG,
  HeroSystemDialogue,
  ProjectVisual,
} from "../components/EngineeringVisuals";
import { TextLoop } from "../components/TextLoop";
import { TextFlip } from "../components/TextFlip";
import {
  CONTACT_COPY,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SCALABLE_AI_WALKTHROUGH,
} from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

function RollLink({
  href,
  label,
  external,
  className = "",
}: {
  href: string;
  label: string;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`roll-link ${className}`}
    >
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </a>
  );
}

export function HomePage() {
  const [activeProject, setActiveProject] = useState(PROJECTS[0]);
  const [projectProgress, setProjectProgress] = useState(0);
  const [walkthroughStep, setWalkthroughStep] = useState(0);
  const [typedName, setTypedName] = useState("");
  const [showOops, setShowOops] = useState(false);
  const [isBelowLg, setIsBelowLg] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 1023px)").matches : false
  );
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const onChange = (e: MediaQueryListEvent) => setIsBelowLg(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTypedName("Abhinav");
      return;
    }

    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const typeText = async (target: string, speed = 80) => {
      for (let i = 1; i <= target.length; i++) {
        if (cancelled) return;
        setTypedName(target.slice(0, i));
        await sleep(speed);
      }
    };

    const eraseText = async (from: string, speed = 45) => {
      for (let i = from.length - 1; i >= 0; i--) {
        if (cancelled) return;
        setTypedName(from.slice(0, i));
        await sleep(speed);
      }
    };

    const runSequence = async () => {
      await sleep(2150);
      await typeText("Abhinav", 85);
      await sleep(1000); // Keep Abhinav for 2 sec
      await eraseText("Abhinav", 45);
      await typeText("Bond, James Bond", 65);
      await sleep(2970); // Keep Bond, James Bond for 4 sec
      if (!cancelled) setShowOops(true);
      await eraseText("Bond, James Bond", 115); // Erase slowly
      if (!cancelled) setShowOops(false);
      await typeText("Abhinav", 85);
    };

    runSequence();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isBelowLg = window.matchMedia("(max-width: 1023px)").matches;
    if (reduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: isBelowLg ? 16 : 26,
        opacity: 0,
        duration: isBelowLg ? 0.5 : 0.75,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.from(section, {
          y: isBelowLg ? 16 : 32,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });
      });

      // Scroll-driven walkthrough steps
      gsap.utils.toArray<HTMLElement>(".walkthrough-step").forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setWalkthroughStep(idx),
          onEnterBack: () => setWalkthroughStep(idx),
        });
      });

      // Pin 02 / Selected Projects on desktop (lg+) and traverse projects smoothly on scroll
      if (!isBelowLg) {
        ScrollTrigger.create({
          trigger: "#projects",
          start: "top top",
          end: "+=1600",
          pin: true,
          anticipatePin: 1,
          scrub: 0.6,
          onUpdate: (self) => {
            setProjectProgress(self.progress);
            const idx = Math.min(
              PROJECTS.length - 1,
              Math.floor(self.progress * PROJECTS.length)
            );
            setActiveProject(PROJECTS[idx]);
          },
        });
      }

      // Scroll-drawn timeline line
      gsap.fromTo(
        ".timeline-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-container",
            start: "top 75%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="overflow-x-clip">
      <main className="mx-auto max-w-7xl px-5 sm:px-6 md:px-10">
        {/* Chapter 01: Opening Hook (Hero) */}
        <section
          className="pt-24 pb-8 md:pt-28 md:pb-10"
        >
          <div className="hero-reveal flex items-center justify-between">
            <p
              className="font-mono-label text-xs tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              {PROFILE.identity}
            </p>
            <span
              className="font-mono-label hidden text-xs md:inline"
              style={{ color: "var(--text-muted)" }}
            >
              SCROLL TO READ THE STORY ↓
            </span>
          </div>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="hero-reveal mb-3 flex items-center gap-2">
                <span
                  className="font-mono-label text-[11px] italic"
                  style={{ color: "var(--text-muted)", opacity: 0.75 }}
                >
                  // not just an API wrapper, I promise
                </span>
                {/* <svg width="26" height="14" viewBox="0 0 26 14" fill="none" aria-hidden="true">
                  <path
                    d="M2 3 C10 2, 16 6, 22 11 M17 11 L23 12 L22 6"
                    stroke="var(--accent)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg> */}
              </div>
              <h1 className="hero-reveal font-serif-editorial text-4xl leading-[1.06] font-normal tracking-tight sm:text-7xl">
                Hi, I&apos;m{" "}
                <span className="relative inline-block italic" style={{ color: "var(--accent)" }}>
                  {showOops && (
                    <span
                      className="font-mono-label absolute -top-9 right-0 rounded-xl border-2 px-2.5 py-0.5 text-xs font-semibold not-italic shadow-sm"
                      style={{
                        backgroundColor: "var(--bg-primary)",
                        borderColor: "var(--text-primary)",
                        color: "var(--text-primary)",
                      }}
                    >
                      Oops !!
                      <span
                        className="absolute -bottom-1.5 left-4 h-2.5 w-2.5 rotate-45 border-r-2 border-b-2"
                        style={{
                          backgroundColor: "var(--bg-primary)",
                          borderColor: "var(--text-primary)",
                        }}
                      />
                    </span>
                  )}
                  {typedName}
                  <span className="caret-blink font-mono-label text-[0.75em] font-normal not-italic">
                    |
                  </span>
                </span>
                <br />I build <TextFlip />
              </h1>
              <p
                className="hero-reveal mt-6 max-w-2xl text-lg leading-relaxed md:text-xl"
                style={{ color: "var(--text-muted)" }}
              >
                {PROFILE.heroSubheadline}
              </p>

              <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/projects"
                  data-cursor-label="View Work"
                  className="inline-flex items-center gap-2 border px-6 py-3 text-sm transition-transform hover:-translate-y-0.5"
                  style={{
                    borderColor: "var(--text-primary)",
                    backgroundColor: "var(--text-primary)",
                    color: "var(--bg-primary)",
                  }}
                >
                  Explore My Work <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/contact"
                  className="border px-6 py-3 text-sm transition-colors hover:opacity-75"
                  style={{ borderColor: "var(--border)" }}
                >
                  Get in Touch
                </Link>
                <div className="font-mono-label flex gap-6 pl-2 text-xs tracking-wider uppercase">
                  <RollLink href={PROFILE.links.github} label="GitHub" external />
                  <RollLink href={PROFILE.links.linkedin} label="LinkedIn" external />
                </div>
              </div>
            </div>

            {/* Right Hero Space: Live System Communication Trace */}
            <aside className="hero-reveal">
              <HeroSystemDialogue />
            </aside>
          </div>
        </section>

        {/* Full-Bleed ReactBits TextLoop Band */}
        <div className="relative left-1/2 -ml-[50vw] w-screen">
          <TextLoop
            text="RAG SYSTEMS ✦ LANGCHAIN ✦ LANGGRAPH ✦ FASTAPI ✦ QDRANT ✦ ELASTICSEARCH ✦ AWS BEDROCK ✦ APACHE AIRFLOW ✦ PYTORCH ✦ DOCKER"
            shape="wave"
            speed={75}
            curviness={24}
            fontSize={22}
            fontWeight={600}
            ribbon
            ribbonColor="#1C201B"
            ribbonWidth={52}
            color="#F4F1EA"
            draggable
            pauseOnHover
          />
          <div className="mx-auto -mt-5 flex max-w-7xl justify-end px-6 md:px-10">
            <span
              className="font-mono-label inline-block -rotate-1 text-[11px] italic"
              style={{ color: "var(--accent)" }}
            >
              Yes, you can Move it Try !!
            </span>
          </div>
        </div>

        {/* Chapter 02: How I Build Scalable AI Systems */}
        <section
          id="walkthrough"
          className="border-b py-20 md:py-28"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mb-12">
            <p
              className="font-mono-label mb-3 text-xs tracking-widest uppercase"
              style={{ color: "var(--accent)" }}
            >
              01 / How I Build Scalable AI Systems
            </p>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-serif-editorial text-4xl leading-tight sm:text-5xl">
                From <span className="italic">evals</span> and guardrails to{" "}
                <span className="italic">predictable</span> production latency.
              </h2>
              <span
                className="font-mono-label text-[11px] italic"
                style={{ color: "var(--text-muted)", opacity: 0.7 }}
              >
                // because &ldquo;it worked on my laptop&rdquo; doesn&apos;t scale
              </span>
            </div>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Left: Scroll-triggered narrative steps */}
            <div className="space-y-6">
              {SCALABLE_AI_WALKTHROUGH.map((step, idx) => {
                const isActive = walkthroughStep === idx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setWalkthroughStep(idx)}
                    className="walkthrough-step w-full border-l-2 py-4 pl-5 text-left transition-all duration-300"
                    style={{
                      borderColor: isActive ? "var(--accent)" : "var(--border)",
                      opacity: isActive ? 1 : 0.45,
                    }}
                  >
                    <span
                      className="font-mono-label text-[11px] tracking-widest uppercase"
                      style={{ color: "var(--accent)" }}
                    >
                      {step.label}
                    </span>
                    <h3 className="font-serif-editorial mt-1 text-2xl sm:text-3xl">
                      {step.title}
                    </h3>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right: Sticky interactive architecture diagram */}
            <div className="lg:sticky lg:top-28">
              <Dealer360WalkthroughSVG activeStep={walkthroughStep} />
              <p
                className="font-mono-label mt-3 text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                ACTIVE LAYER: {SCALABLE_AI_WALKTHROUGH[walkthroughStep]?.layerTag}
              </p>
            </div>
          </div>
        </section>

        {/* Chapter 03: Selected Projects (With 4 Custom Interactive SVGs) */}
        <section
          id="projects"
          className="reveal-section border-b pt-20 pb-8 md:pt-20 md:pb-10"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="font-mono-label mb-1.5 text-[11px] tracking-widest uppercase"
                style={{ color: "var(--accent)" }}
              >
                02 / Selected Projects
              </p>
              <h2 className="font-serif-editorial text-3xl leading-none sm:text-4xl">
                Selected <span className="italic">Projects</span>
              </h2>
              <p
                className="font-mono-label mt-1.5 text-[11px] italic"
                style={{ color: "var(--text-muted)", opacity: 0.7 }}
              >
                // things that survived past a weekend idea
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <p
                className="font-mono-label text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                SCROLL, HOVER OR CLICK TO INSPECT ({activeProject.number} / 0{PROJECTS.length})
              </p>
              <div
                className="h-[2px] w-48 overflow-hidden"
                style={{ backgroundColor: "var(--border)" }}
              >
                <div
                  className="h-full transition-transform duration-150 ease-out"
                  style={{
                    width: "100%",
                    backgroundColor: "var(--accent)",
                    transformOrigin: "left",
                    transform: `scaleX(${Math.max(0.08, projectProgress)})`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Mobile Modern Horizontal Snap-Carousel (mounted only below lg) */}
          {isBelowLg ? (
          <div>
            <div
              onScroll={(e) => {
                const el = e.currentTarget;
                const maxScroll = el.scrollWidth - el.clientWidth;
                if (maxScroll <= 0) return;
                const progress = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
                setProjectProgress(progress);
                const idx = Math.min(
                  PROJECTS.length - 1,
                  Math.round(progress * (PROJECTS.length - 1))
                );
                setActiveProject(PROJECTS[idx]);
              }}
              className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4"
            >
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="flex w-[86vw] max-w-sm shrink-0 snap-center flex-col justify-between border p-5"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-secondary)",
                  }}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span
                        className="font-mono-label text-[10px] tracking-wider uppercase"
                        style={{ color: "var(--accent)" }}
                      >
                        {project.number} · {project.subtitle}
                      </span>
                      <span
                        className="font-mono-label text-[10px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {project.number} / 0{PROJECTS.length}
                      </span>
                    </div>

                    <div className="mb-4 [&_svg]:max-h-[160px] [&_svg]:w-full">
                      <ProjectVisual projectId={project.id} />
                    </div>

                    <h3 className="font-serif-editorial text-2xl leading-snug">
                      {project.title}
                    </h3>
                    <p
                      className="mt-2 line-clamp-3 text-xs leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t pt-4" style={{ borderColor: "var(--border)" }}>
                    <div className="flex flex-wrap gap-1">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-label border px-2 py-0.5 text-[9.5px]"
                          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/projects/${project.id}`}
                      className="font-mono-label inline-flex shrink-0 items-center gap-1 border px-3 py-1.5 text-[10px] uppercase"
                      style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
                    >
                      Story <ArrowUpRight size={12} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <p
              className="font-mono-label mt-1 text-center text-[10px] tracking-widest uppercase"
              style={{ color: "var(--text-muted)" }}
            >
              ← Swipe to explore projects →
            </p>
          </div>
          ) : (
          /* Desktop Pinned Split Layout (mounted only at lg+) */
          <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="divide-y border-y" style={{ borderColor: "var(--border)" }}>
              {PROJECTS.map((project) => {
                const isActive = activeProject.id === project.id;
                return (
                  <Link
                    key={project.id}
                    to={`/projects/${project.id}`}
                    data-cursor-label="Read Story"
                    onMouseEnter={() => setActiveProject(project)}
                    className="project-scroll-step group flex w-full items-center justify-between py-3.5 text-left transition-all duration-300"
                    style={{
                      borderColor: "var(--border)",
                      opacity: isActive ? 1 : 0.45,
                    }}
                  >
                    <div>
                      <span
                        className="font-mono-label text-[10px]"
                        style={{ color: "var(--accent)" }}
                      >
                        {project.number} · {project.subtitle}
                      </span>
                      <h3 className="font-serif-editorial mt-0.5 text-xl sm:text-2xl">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className={`shrink-0 transition-transform duration-300 ${
                        isActive ? "translate-x-0.5 -translate-y-0.5" : ""
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            <div
              className="flex flex-col justify-between border p-5 md:p-6"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-secondary)",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <div className="mb-4 [&_svg]:max-h-[260px] [&_svg]:w-full">
                    <ProjectVisual projectId={activeProject.id} />
                  </div>

                  <h3 className="font-serif-editorial text-xl sm:text-2xl">
                    {activeProject.title}
                  </h3>
                  <p
                    className="mt-2 text-xs leading-relaxed sm:text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {activeProject.summary}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-label border px-2 py-0.5 text-[10px]"
                      style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/projects/${activeProject.id}`}
                  className="font-mono-label inline-flex items-center gap-1.5 border px-3 py-1 text-[11px] uppercase transition-opacity hover:opacity-75"
                  style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
                >
                  Read Story <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </div>
          )}
        </section>

        {/* Chapter 04: The Evolution (Scroll-Drawn Timeline + Philosophy) */}
        <section
          id="experience"
          className="reveal-section border-b py-20 md:py-28"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p
                className="font-mono-label mb-3 text-xs tracking-widest uppercase"
                style={{ color: "var(--accent)" }}
              >
                03 / The Evolution
              </p>
              <h2 className="font-serif-editorial mb-10 text-4xl leading-none sm:text-5xl">
                From fundamentals to <span className="italic">production</span>.
              </h2>

              <div className="timeline-container relative pl-6">
                <div
                  className="absolute top-0 bottom-0 left-0 w-[1px]"
                  style={{ backgroundColor: "var(--border)" }}
                />
                <div
                  className="timeline-progress absolute top-0 bottom-0 left-0 w-[2px] origin-top"
                  style={{ backgroundColor: "var(--accent)" }}
                />

                <div className="space-y-9">
                  {EXPERIENCE.map((item) => (
                    <div key={item.organization + item.role}>
                      <p
                        className="font-mono-label text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.period} · {item.location}
                      </p>
                      <h3 className="mt-1 text-lg font-medium">
                        {item.role} —{" "}
                        <span className="font-serif-editorial text-2xl italic">
                          {item.organization}
                        </span>
                      </h3>
                      <p
                        className="mt-1.5 text-sm leading-relaxed"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {item.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div
                className="border p-6 md:p-8"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg-secondary)",
                }}
              >
                <p
                  className="font-mono-label mb-3 text-xs tracking-widest uppercase"
                  style={{ color: "var(--accent)" }}
                >
                  Engineering Philosophy
                </p>
                <p className="font-serif-editorial text-2xl leading-snug italic sm:text-3xl">
                  &ldquo;{PROFILE.philosophy}&rdquo;
                </p>
                <p
                  className="font-mono-label mt-4 text-[11px]"
                  style={{ color: "var(--text-muted)", opacity: 0.7 }}
                >
                  // learned after debugging one too many silent 200 OKs
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 05: Closing / Contact */}
        <section id="contact" className="reveal-section py-20 md:py-28">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p
                className="font-mono-label mb-3 text-xs tracking-widest uppercase"
                style={{ color: "var(--accent)" }}
              >
                04 / Get In Touch
              </p>
              <h2 className="font-serif-editorial text-4xl leading-tight sm:text-5xl">
                {CONTACT_COPY.heading}
              </h2>
            </div>

            <div className="flex flex-col justify-end gap-4 md:items-end">
              <p className="text-base" style={{ color: "var(--text-muted)" }}>
                {CONTACT_COPY.subtext}
              </p>
              <span
                className="font-mono-label text-[11px] italic"
                style={{ color: "var(--text-muted)", opacity: 0.7 }}
              >
                // no automated AI SDR will reply — just me
              </span>
              <div className="font-mono-label flex flex-wrap gap-6 text-sm uppercase">
                <RollLink href={`mailto:${PROFILE.links.email}`} label="Email" />
                <RollLink href={PROFILE.links.linkedin} label="LinkedIn" external />
                <RollLink href={PROFILE.links.github} label="GitHub" external />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
