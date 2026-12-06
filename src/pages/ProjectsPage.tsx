import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ProjectVisual } from "../components/EngineeringVisuals";
import { PROJECTS } from "../data/portfolio";

export function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 pt-28 pb-24 md:px-10">
      <p
        className="font-mono-label mb-3 text-xs tracking-widest uppercase"
        style={{ color: "var(--accent)" }}
      >
        02 / Selected Projects
      </p>
      <h1 className="font-serif-editorial text-5xl sm:text-6xl">
        Projects &amp; <span className="italic">Systems</span>
      </h1>

      <div className="mt-12 space-y-12">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="border p-6 md:p-10"
            style={{
              borderColor: "var(--border)",
              backgroundColor: project.featured
                ? "var(--bg-secondary)"
                : "transparent",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono-label text-xs uppercase"
                style={{ color: "var(--accent)" }}
              >
                {project.number} · {project.subtitle}
              </span>
            </div>

            <h2 className="font-serif-editorial mt-3 text-3xl sm:text-4xl">
              {project.title}
            </h2>
            <p
              className="mt-4 max-w-3xl text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              {project.summary}
            </p>

            <div className="mt-8">
              <ProjectVisual projectId={project.id} />
            </div>

            <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
              {project.highlights.map((h) => (
                <li key={h}>— {h}</li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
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
              <Link
                to={`/projects/${project.id}`}
                className="font-mono-label inline-flex items-center gap-1.5 border px-4 py-2 text-xs uppercase transition-opacity hover:opacity-75"
                style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
              >
                Read Story <ArrowUpRight size={14} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
