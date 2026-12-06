import { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isTouch || reducedMotion) {
      setEnabled(false);
      document.documentElement.classList.remove("custom-cursor-active");
      return;
    }
    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest("[data-cursor-label]") as HTMLElement | null;
      if (labelEl) {
        setLabel(labelEl.getAttribute("data-cursor-label"));
        setHovering(true);
        return;
      }

      const interactive = target.closest("a, button, [role='button']");
      setLabel(null);
      setHovering(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: "transform 0.08s ease-out",
      }}
    >
      {label ? (
        <div
          className="font-mono-label -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1 text-[10px] tracking-widest uppercase shadow-sm"
          style={{
            backgroundColor: "var(--text-primary)",
            color: "var(--bg-primary)",
            borderColor: "var(--border)",
          }}
        >
          {label}
        </div>
      ) : (
        <div
          className=" -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-200"
          style={{
            width: hovering ? "34px" : "14px",
            height: hovering ? "34px" : "14px",
            borderColor: "var(--accent)",
            backgroundColor: hovering ? "rgba(132, 145, 122, 0.14)" : "transparent",
          }}
        />
      )}
    </div>
  );
}
