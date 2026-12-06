import { ACHIEVEMENTS, EXPERIENCE, TOOLKIT } from "../data/portfolio";

export function ExperiencePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pt-28 pb-24 md:px-10">
      <p
        className="font-mono-label mb-3 text-xs tracking-widest uppercase"
        style={{ color: "var(--accent)" }}
      >
        03 / Experience &amp; Toolkit
      </p>
      <h1 className="font-serif-editorial text-5xl sm:text-6xl">
        Professional <span className="italic">Journey</span>
      </h1>

      <div className="mt-12 space-y-8">
        {EXPERIENCE.map((item) => (
          <div
            key={item.organization + item.role}
            className="border-l-2 pl-6"
            style={{ borderColor: "var(--accent)" }}
          >
            <p
              className="font-mono-label text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              {item.period} · {item.location}
            </p>
            <h2 className="mt-1 text-xl font-medium">
              {item.role} —{" "}
              <span className="font-serif-editorial text-2xl italic">
                {item.organization}
              </span>
            </h2>
            <p
              className="mt-2 text-sm leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              {item.focus}
            </p>
          </div>
        ))}
      </div>

      <div
        className="mt-16 border-t pt-12"
        style={{ borderColor: "var(--border)" }}
      >
        <h2 className="font-serif-editorial mb-8 text-3xl sm:text-4xl">
          Technical <span className="italic">Toolkit</span>
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(TOOLKIT).map(([category, items]) => (
            <div
              key={category}
              className="border p-5"
              style={{ borderColor: "var(--border)" }}
            >
              <h3
                className="font-mono-label mb-2 text-xs uppercase"
                style={{ color: "var(--accent)" }}
              >
                {category}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {items.join(" · ")}
              </p>
            </div>
          ))}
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
          className="font-mono-label mb-3 text-xs uppercase"
          style={{ color: "var(--accent)" }}
        >
          Achievements
        </h2>
        <ul className="space-y-2 text-sm" style={{ color: "var(--text-muted)" }}>
          {ACHIEVEMENTS.map((a) => (
            <li key={a}>— {a}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}
