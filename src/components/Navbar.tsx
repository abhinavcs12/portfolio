import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { AmbientAudioToggle } from "./AmbientAudioToggle";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "color-mix(in srgb, var(--bg-primary) 84%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <NavLink
          to="/"
          aria-label="Home"
          className="font-mono-label flex items-center gap-2.5 text-[11px] tracking-widest uppercase"
          style={{ color: "var(--text-muted)" }}
        >
        </NavLink>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="relative py-1 text-sm transition-opacity hover:opacity-80"
            >
              {({ isActive }) => (
                <>
                  <span
                    style={{
                      color: isActive ? "var(--text-primary)" : "var(--text-muted)",
                    }}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px]"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <a
            href="/Abhinav_Singh_Kushwaha_Resume.pdf"
            download="Abhinav_Singh_Kushwaha_Resume.pdf"
            className="font-mono-label inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] tracking-wider uppercase transition-opacity hover:opacity-80"
            style={{
              borderColor: "var(--accent)",
              color: "var(--text-primary)",
            }}
          >
            <Download size={12} style={{ color: "var(--accent)" }} />
            Resume
          </a>
          <AmbientAudioToggle />
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          <AmbientAudioToggle />
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="p-1"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t px-6 py-6 md:hidden"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--bg-primary)",
          }}
        >
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-3 font-serif-editorial text-2xl"
              >
                <span
                  className="font-mono-label text-xs"
                  style={{ color: "var(--accent)" }}
                >
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
              </NavLink>
            ))}
            <a
              href="/Abhinav_Singh_Kushwaha_Resume.pdf"
              download="Abhinav_Singh_Kushwaha_Resume.pdf"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 border px-4 py-2 font-mono-label text-xs uppercase"
              style={{ borderColor: "var(--accent)" }}
            >
              <Download size={13} style={{ color: "var(--accent)" }} />
              Download Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
