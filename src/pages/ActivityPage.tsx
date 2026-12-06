import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
}

export function ActivityPage() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://api.github.com/users/abhinavcs12/repos?sort=updated&per_page=6")
      .then((res) => {
        if (!res.ok) throw new Error("Unable to fetch GitHub repositories");
        return res.json();
      })
      .then((data: GitHubRepo[]) => {
        setRepos(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-6 pt-28 pb-24 md:px-10">
      <p
        className="font-mono-label mb-3 text-xs tracking-widest uppercase"
        style={{ color: "var(--accent)" }}
      >
        04 / Engineering Activity
      </p>
      <h1 className="font-serif-editorial text-5xl sm:text-6xl">
        GitHub &amp; <span className="italic">Lab Notes</span>
      </h1>

      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-mono-label text-xs uppercase" style={{ color: "var(--accent)" }}>
            Recent Repositories (@abhinavcs12)
          </h2>
          <a
            href="https://github.com/abhinavcs12"
            target="_blank"
            rel="noreferrer"
            className="font-mono-label inline-flex items-center gap-1 text-xs underline underline-offset-4"
          >
            View Profile <ArrowUpRight size={13} />
          </a>
        </div>

        {loading && (
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Loading repositories from GitHub...
          </p>
        )}
        {error && (
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {error}
          </p>
        )}
        {!loading && !error && (
          <div className="grid gap-4 sm:grid-cols-2">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group border p-5 transition-colors hover:opacity-85"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg-secondary)",
                }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{repo.name}</h3>
                  <ArrowUpRight size={15} />
                </div>
                <p
                  className="mt-2 line-clamp-2 text-xs leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {repo.description || "No description provided."}
                </p>
                <div
                  className="font-mono-label mt-4 flex gap-4 text-[11px]"
                  style={{ color: "var(--accent)" }}
                >
                  <span>{repo.language || "Code"}</span>
                  <span>★ {repo.stargazers_count}</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      <section
        className="mt-16 border-t pt-12"
        style={{ borderColor: "var(--border)" }}
      >
        <h2 className="font-serif-editorial mb-4 text-3xl">
          Notes &amp; <span className="italic">Experiments</span>
        </h2>
        <p className="max-w-xl text-sm" style={{ color: "var(--text-muted)" }}>
          Technical writing on LLM Engineering, RAG Architecture, and Backend Development will be published here as Markdown notes. (Drafts in progress.)
        </p>
      </section>
    </main>
  );
}
