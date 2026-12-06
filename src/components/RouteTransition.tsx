import { useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const ROUTE_MESSAGES: Record<string, string> = {
  "/": "Home · Systems & Identity",
  "/about": "About · Philosophy & Background",
  "/projects": "Projects · Production AI",
  "/experience": "Experience · Roles & Milestones",
  "/contact": "Contact · Let's Build",
};

export function RouteTransition({ children }: { children: ReactNode }) {
  const location = useLocation();
  const message =
    ROUTE_MESSAGES[location.pathname] ??
    (location.pathname.startsWith("/projects/")
      ? "Case Study · Project Story"
      : "Abhinav · Portfolio");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: "top",
          backgroundColor: "var(--bg-secondary)",
          borderColor: "var(--border)",
        }}
        className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center border-b"
      >
        <span
          className="font-mono-label text-xs tracking-widest uppercase"
          style={{ color: "var(--accent)" }}
        >
          {message}
        </span>
      </motion.div>

      {children}
    </motion.div>
  );
}
