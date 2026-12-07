import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const GREETINGS = [
  "नमस्ते",
  "Hello",
  "Bonjour",
  "Hola",
  "こんにちは"
];

export function BootPreloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    if (sessionStorage.getItem("boot-preloader-seen")) {
      return false;
    }
    sessionStorage.setItem("boot-preloader-seen", "1");
    return true;
  });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const stepInterval = window.setInterval(() => {
      setIndex((prev) => (prev < GREETINGS.length - 1 ? prev + 1 : prev));
    }, 300);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 2000);

    return () => {
      window.clearInterval(stepInterval);
      window.clearTimeout(hideTimer);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{
            backgroundColor: "var(--bg-primary)",
            color: "var(--text-primary)",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={GREETINGS[index]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="font-serif-editorial text-5xl italic tracking-tight sm:text-7xl"
            >
              {GREETINGS[index]}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
