import { PROFILE } from "../data/portfolio";

export function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pt-28 pb-24 md:px-10">
      <p
        className="font-mono-label mb-3 text-xs tracking-widest uppercase"
        style={{ color: "var(--accent)" }}
      >
        01 / About
      </p>
      <h1 className="font-serif-editorial text-5xl sm:text-6xl">
        A little <span className="italic">about</span> me.
      </h1>

      <div className="mt-10 space-y-6">
        {PROFILE.about.map((para, idx) => (
          <p
            key={idx}
            className="text-lg leading-relaxed"
            style={{
              color: idx === 0 ? "var(--text-primary)" : "var(--text-muted)",
            }}
          >
            {para}
          </p>
        ))}
      </div>

      <div
        className="mt-16 grid gap-8 border-t pt-12 md:grid-cols-2"
        style={{ borderColor: "var(--border)" }}
      >
        <div>
          <h2
            className="font-mono-label mb-3 text-xs tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            Engineering Philosophy
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {PROFILE.philosophy}
          </p>
        </div>

        <div>
          <h2
            className="font-mono-label mb-3 text-xs tracking-widest uppercase"
            style={{ color: "var(--accent)" }}
          >
            Education
          </h2>
          <p className="text-base font-medium">{PROFILE.education.degree}</p>
          <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
            {PROFILE.education.institution} · {PROFILE.education.period}
          </p>
        </div>
      </div>

      <div
        className="mt-12 border p-6"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--bg-secondary)",
        }}
      >
        <h2
          className="font-mono-label mb-2 text-xs tracking-widest uppercase"
          style={{ color: "var(--accent)" }}
        >
          Personal Interests
        </h2>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          {PROFILE.interests}
        </p>
      </div>
    </main>
  );
}
