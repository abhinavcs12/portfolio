import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectVisual } from "../components/EngineeringVisuals";
import { PROJECTS } from "../data/portfolio";

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const index = PROJECTS.findIndex((p) => p.id === id);

  if (index === -1) {
    return (
      <main className="mx-auto flex min-h-[75vh] max-w-5xl flex-col justify-center px-6 pt-28 pb-24 md:px-10">
        <p className="font-mono-label mb-3 text-xs tracking-widest uppercase" style={{ color: "var(--accent)" }}>
          404 · Project Not Found
        </p>
        <h1 className="font-serif-editorial text-4xl sm:text-5xl">
          That project case study doesn&apos;t exist.
        </h1>
        <p className="mt-4 max-w-lg text-base" style={{ color: "var(--text-muted)" }}>
          The URL may be outdated or mistyped. Return to the projects index to inspect all available work.
        </p>
        <div className="mt-8">
          <Link
            to="/projects"
            className="font-mono-label inline-flex items-center gap-2 border px-5 py-2.5 text-xs uppercase transition-opacity hover:opacity-75"
            style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          >
            <ArrowLeft size={14} /> Back to All Projects
          </Link>
        </div>
      </main>
    );
  }

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main className="mx-auto max-w-5xl px-6 pt-28 pb-24 md:px-10">
      <Link
        to="/projects"
        className="font-mono-label inline-flex items-center gap-2 text-xs tracking-widest uppercase transition-opacity hover:opacity-70"
        style={{ color: "var(--accent)" }}
      >
        <ArrowLeft size={14} /> All Projects
      </Link>

      <div className="mt-8">
        <span
          className="font-mono-label text-xs tracking-widest uppercase"
          style={{ color: "var(--accent)" }}
        >
          {project.number} · {project.subtitle}
        </span>
        <h1 className="font-serif-editorial mt-2 text-4xl leading-tight sm:text-6xl">
          {project.title}
        </h1>
        <p
          className="mt-5 max-w-3xl text-lg leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          {project.summary}
        </p>
      </div>

      {/* Interactive SVG Visual */}
      <div className="mt-10">
        <ProjectVisual projectId={project.id} />
      </div>

      {/* Overview / Need / Responsibility / Challenges */}
      <div
        className="mt-14 grid gap-10 border-t pt-12 md:grid-cols-2"
        style={{ borderColor: "var(--border)" }}
      >
        <div>
          <h2
            className="font-mono-label mb-3 text-xs tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            01 / Overview &amp; Origin
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {project.story.origin}
          </p>
        </div>

        <div>
          <h2
            className="font-mono-label mb-3 text-xs tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            02 / Business &amp; Technical Need
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {project.story.need}
          </p>
        </div>

        <div>
          <h2
            className="font-mono-label mb-3 text-xs tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            03 / My Responsibility
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {project.story.responsibility}
          </p>
        </div>

        <div>
          <h2
            className="font-mono-label mb-3 text-xs tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            04 / Challenges &amp; Trade-offs
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {project.story.challenges}
          </p>
        </div>
      </div>

      <div
        className="mt-12 border-t pt-12"
        style={{ borderColor: "var(--border)" }}
      >
        <h2
          className="font-mono-label mb-4 text-xs tracking-widest uppercase"
          style={{ color: "var(--accent)" }}
        >
          05 / Engineering &amp; Architecture
        </h2>
        <ul className="space-y-3 text-base leading-relaxed">
          {project.story.architecture.map((step) => (
            <li key={step} style={{ color: "var(--text-muted)" }}>
              — {step}
            </li>
          ))}
        </ul>
      </div>

      <div
        className="mt-12 border p-6 md:p-8"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--bg-secondary)",
        }}
      >
        <h2
          className="font-mono-label mb-2 text-xs tracking-widest uppercase"
          style={{ color: "var(--accent)" }}
        >
          06 / Results &amp; Impact
        </h2>
        <p className="font-serif-editorial text-2xl leading-snug italic sm:text-3xl">
          {project.story.impact}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-label border px-2.5 py-1 text-[11px]"
              style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div
        className="mt-14 flex items-center justify-between border-t pt-8"
        style={{ borderColor: "var(--border)" }}
      >
        <span className="font-mono-label text-xs uppercase" style={{ color: "var(--text-muted)" }}>
          Next Project
        </span>
        <Link
          to={`/projects/${nextProject.id}`}
          className="font-serif-editorial inline-flex items-center gap-2 text-2xl transition-opacity hover:opacity-75"
        >
          {nextProject.title} <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  );
}
