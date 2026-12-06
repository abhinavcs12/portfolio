import { useEffect, useRef, useState } from "react";

const SKILLS = [
  "RAG Systems",
  "LangChain",
  "LangGraph",
  "LLM Orchestration",
  "Agentic Workflows",
  "Semantic Search",
  "Python",
  "FastAPI",
  "Django REST",
  "Elasticsearch",
  "Qdrant",
  "PostgreSQL",
  "Redis",
  "AWS Bedrock",
  "Docker",
  "Apache Airflow",
  "PyTorch",
  "Scikit-learn",
  "Computer Vision",
  "CI/CD",
];

export function DraggableMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const tick = () => {
      const track = trackRef.current;
      if (track) {
        const halfWidth = track.scrollWidth / 2;
        if (!draggingRef.current && !reduced) {
          offsetRef.current -= 0.75;
        }
        if (halfWidth > 0) {
          if (offsetRef.current <= -halfWidth) offsetRef.current += halfWidth;
          if (offsetRef.current > 0) offsetRef.current -= halfWidth;
        }
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setIsDragging(true);
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    offsetRef.current += dx;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <div className="relative left-1/2 -ml-[50vw] w-screen select-none">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`overflow-hidden border-y py-4 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ borderColor: "var(--border)", touchAction: "pan-y" }}
      >
        <div
          ref={trackRef}
          className="font-mono-label flex w-max text-xs tracking-widest uppercase opacity-80 will-change-transform"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
              {SKILLS.map((item, i) => (
                <span key={`${dup}-${i}`} className="whitespace-nowrap">
                  {item} ·
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl justify-end px-6 pt-2 md:px-10">
        <span
          className="font-mono-label inline-block -rotate-1 text-[11px] italic"
          style={{ color: "var(--accent)" }}
        >
          I swear you can move it !! 👆
        </span>
      </div>
    </div>
  );
}
