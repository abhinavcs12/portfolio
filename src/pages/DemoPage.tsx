import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Moon, Sun } from "lucide-react";
import { EXPERIENCE, PROFILE, PROJECTS, TOOLKIT } from "../data/portfolio";

export function DemoPage() {
  const [dark, setDark] = useState(true);
  const [portraitHovered, setPortraitHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const bg = dark ? "#0A0A0A" : "#FAFAFA";
  const surface = dark ? "#141414" : "#F0F0F0";
  const text = dark ? "#F5F5F5" : "#111111";
  const muted = dark ? "#9A9A9A" : "#5E5E5E";
  const border = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      style={{
        backgroundColor: bg,
        color: text,
        transition: "background-color 0.35s ease, color 0.35s ease",
      }}
      className="relative min-h-screen overflow-x-hidden pt-20"
    >
      {/* Subtle Animated Monochrome Mesh / Grid Background */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundPosition: ["0px 0px", "48px 48px"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none fixed inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(${muted} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12 md:px-10">
        {/* Top Demo Bar with Monochrome Dark/Light Toggle */}
        <div
          className="mb-14 flex items-center justify-between border-b pb-4"
          style={{ borderColor: border }}
        >
          <span className="font-mono-label text-xs tracking-widest uppercase" style={{ color: muted }}>
            Monochrome Demo · Black &amp; White
          </span>
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="font-mono-label inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs uppercase transition-opacity hover:opacity-75"
            style={{ borderColor: border }}
          >
            {dark ? <Sun size={13} /> : <Moon size={13} />}
            <span>{dark ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>

        {/* 1. Hero Section + Hover-Changing Portrait */}
        <section className="grid items-center gap-12 pb-24 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono-label mb-4 text-xs tracking-widest uppercase" style={{ color: muted }}>
              {PROFILE.identity}
            </p>
            <h1 className="font-serif-editorial text-5xl leading-[1.02] tracking-tight sm:text-7xl">
              {PROFILE.heroHeadline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed md:text-lg" style={{ color: muted }}>
              {PROFILE.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#demo-projects"
                style={{ backgroundColor: text, color: bg }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5"
              >
                View Projects <ArrowUpRight size={15} />
              </a>
              <a
                href="#demo-contact"
                style={{ borderColor: border }}
                className="border px-6 py-3 text-sm transition-opacity hover:opacity-75"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Portrait that changes on hover */}
          <div
            onMouseEnter={() => setPortraitHovered(true)}
            onMouseLeave={() => setPortraitHovered(false)}
            className="relative aspect-[4/5] w-full max-w-sm justify-self-center overflow-hidden border"
            style={{ borderColor: border, backgroundColor: surface }}
          >
            {/* Default Editorial Portrait Plate */}
            <div
              className="absolute inset-0 flex flex-col justify-between p-6 transition-opacity duration-500"
              style={{ opacity: portraitHovered ? 0 : 1 }}
            >
              <span className="font-mono-label text-[10px] uppercase" style={{ color: muted }}>
                Portrait 01 · Resting (Hover to switch)
              </span>
              <div className="my-auto flex flex-col items-center">
                <div
                  className="h-28 w-28 rounded-full border"
                  style={{ borderColor: border, backgroundColor: bg }}
                />
                <div
                  className="mt-4 h-20 w-44 rounded-t-full border border-b-0"
                  style={{ borderColor: border, backgroundColor: bg }}
                />
              </div>
              <span className="font-serif-editorial text-xl italic">
                Abhinav S. Kushwaha
              </span>
            </div>

            {/* Hover State Portrait Plate */}
            <div
              className="absolute inset-0 flex flex-col justify-between p-6 transition-opacity duration-500"
              style={{
                opacity: portraitHovered ? 1 : 0,
                backgroundColor: text,
                color: bg,
              }}
            >
              <span className="font-mono-label text-[10px] uppercase opacity-70">
                Portrait 02 · Hover State
              </span>
              <p className="font-serif-editorial my-auto text-3xl leading-snug italic">
                &ldquo;Swap in your two monochrome photos here.&rdquo;
              </p>
              <span className="font-mono-label text-[10px] uppercase opacity-70">
                AI Engineer · Mumbai
              </span>
            </div>
          </div>
        </section>

        {/* 2. Projects Section (Lift & Zoom on Hover) */}
        <section
          id="demo-projects"
          className="border-t py-20"
          style={{ borderColor: border }}
        >
          <p className="font-mono-label mb-2 text-xs tracking-widest uppercase" style={{ color: muted }}>
            Selected Work
          </p>
          <h2 className="font-serif-editorial mb-10 text-4xl sm:text-5xl">
            Projects
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <motion.article
                key={project.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group overflow-hidden border p-6"
                style={{ borderColor: border, backgroundColor: surface }}
              >
                <div
                  className="mb-5 flex h-36 items-center justify-center overflow-hidden border"
                  style={{ borderColor: border, backgroundColor: bg }}
                >
                  <span className="font-serif-editorial text-3xl italic transition-transform duration-500 group-hover:scale-110">
                    {project.number}
                  </span>
                </div>
                <span className="font-mono-label text-[10px] uppercase" style={{ color: muted }}>
                  {project.subtitle}
                </span>
                <h3 className="font-serif-editorial mt-1 text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed" style={{ color: muted }}>
                  {project.summary}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 3. About: Skills, Experience, Education & Photo Strip */}
        <section className="border-t py-20" style={{ borderColor: border }}>
          <p className="font-mono-label mb-2 text-xs tracking-widest uppercase" style={{ color: muted }}>
            About &amp; Background
          </p>
          <h2 className="font-serif-editorial mb-10 text-4xl sm:text-5xl">
            Experience, Education &amp; Skills
          </h2>

          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-6">
              {EXPERIENCE.map((item) => (
                <div key={item.organization} className="border-l pl-4" style={{ borderColor: border }}>
                  <p className="font-mono-label text-[11px]" style={{ color: muted }}>
                    {item.period} · {item.location}
                  </p>
                  <h3 className="mt-1 text-base font-medium">
                    {item.role} — <span className="font-serif-editorial italic">{item.organization}</span>
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: muted }}>
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {Object.entries(TOOLKIT).map(([cat, items]) => (
                <div key={cat} className="border p-4" style={{ borderColor: border, backgroundColor: surface }}>
                  <h3 className="font-mono-label mb-1.5 text-[10px] uppercase" style={{ color: muted }}>
                    {cat}
                  </h3>
                  <p className="text-xs leading-relaxed">{items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Photo Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {["01 / Studio", "02 / Hardware", "03 / Whiteboard", "04 / Mumbai"].map((slot) => (
              <div
                key={slot}
                className="flex aspect-square items-end border p-3"
                style={{ borderColor: border, backgroundColor: surface }}
              >
                <span className="font-mono-label text-[10px] uppercase" style={{ color: muted }}>
                  {slot}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Contact Area with Copy Email */}
        <section
          id="demo-contact"
          className="border-t pt-20 pb-12"
          style={{ borderColor: border }}
        >
          <h2 className="font-serif-editorial text-4xl sm:text-5xl">
            Let&apos;s connect.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={copyEmail}
              style={{ backgroundColor: text, color: bg }}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-mono-label uppercase"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "Copied!" : PROFILE.links.email}</span>
            </button>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              style={{ borderColor: border }}
              className="border px-5 py-3 text-xs font-mono-label uppercase hover:opacity-75"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              style={{ borderColor: border }}
              className="border px-5 py-3 text-xs font-mono-label uppercase hover:opacity-75"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
