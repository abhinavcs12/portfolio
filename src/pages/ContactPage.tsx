import { CONTACT_COPY, PROFILE } from "../data/portfolio";

export function ContactPage() {
  return (
    <main className="mx-auto flex min-h-[80vh] max-w-5xl flex-col justify-center px-6 pt-28 pb-20 md:px-10">
      <p
        className="font-mono-label mb-3 text-xs tracking-widest uppercase"
        style={{ color: "var(--accent)" }}
      >
        04 / Contact
      </p>
      <h1 className="font-serif-editorial text-5xl leading-tight sm:text-6xl">
        {CONTACT_COPY.heading}
      </h1>
      <p className="mt-4 max-w-xl text-lg" style={{ color: "var(--text-muted)" }}>
        {CONTACT_COPY.subtext}
      </p>

      <div
        className="mt-12 grid gap-6 border-t pt-10 sm:grid-cols-3"
        style={{ borderColor: "var(--border)" }}
      >
        <div>
          <p className="font-mono-label text-xs uppercase" style={{ color: "var(--accent)" }}>
            Email
          </p>
          <a
            href={`mailto:${PROFILE.links.email}`}
            className="mt-2 inline-block text-sm underline underline-offset-4 hover:opacity-75"
          >
            {PROFILE.links.email}
          </a>
        </div>
        <div>
          <p className="font-mono-label text-xs uppercase" style={{ color: "var(--accent)" }}>
            LinkedIn
          </p>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-sm underline underline-offset-4 hover:opacity-75"
          >
            linkedin.com/in/abhinavkushwaha610
          </a>
        </div>
        <div>
          <p className="font-mono-label text-xs uppercase" style={{ color: "var(--accent)" }}>
            GitHub
          </p>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-sm underline underline-offset-4 hover:opacity-75"
          >
            github.com/abhinavcs12
          </a>
        </div>
      </div>
    </main>
  );
}
