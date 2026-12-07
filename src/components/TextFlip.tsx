import { useEffect, useMemo, useRef } from "react";

export function TextFlip() {
  const words = useMemo(
    () =>  [
  "Production AI Applications.",
  "Intelligent Backend Systems.",
  "AI-powered Workflows.",
  "Search & Retrieval Systems.",
  "Data Infrastructure.",
],
    []
  );
// export function TextFlip() {
//   const words = useMemo(
//     () => [
//       "AI systems.",
//       "Backend Software.",
//       "Eval harnesses.",
//       "Data pipelines.",
//       "AI systems.",
//     ],
//     []
//   );

  const tallestRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tallestRef.current) {
      let maxHeight = 0;

      words.forEach((word) => {
        const span = document.createElement("span");
        span.className = "absolute opacity-0 whitespace-nowrap";
        span.textContent = word;
        tallestRef.current?.appendChild(span);
        const height = span.offsetHeight;
        tallestRef.current?.removeChild(span);

        if (height > maxHeight) {
          maxHeight = height;
        }
      });

      tallestRef.current.style.height = `${maxHeight}px`;
    }
  }, [words]);

  return (
    <span
      ref={tallestRef}
      className="inline-flex max-w-full flex-col overflow-hidden align-bottom text-[0.82em] italic sm:text-[1em]"
      style={{ color: "#2E5E54" }}
    >
      {words.map((word, index) => (
        <span key={index} className="animate-flip-words whitespace-nowrap">
          {word}
        </span>
      ))}
    </span>
  );
}
