import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function PlaceholderPage({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 pt-28 pb-16">
      <p
        className="font-mono-label mb-3 text-xs tracking-widest uppercase"
        style={{ color: "var(--accent)" }}
      >
        {subtitle}
      </p>
      <h1 className="font-serif-editorial text-5xl sm:text-6xl">{title}</h1>
      <p className="mt-4 max-w-xl text-base" style={{ color: "var(--text-muted)" }}>
        This dedicated route is wired into the animated navigation and 3-theme system. Detailed content will be built out next after Homepage validation.
      </p>
      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 border px-5 py-2.5 text-sm transition-opacity hover:opacity-75"
          style={{ borderColor: "var(--border)" }}
        >
          <ArrowLeft size={15} /> Back to Home
        </Link>
      </div>
    </main>
  );
}
