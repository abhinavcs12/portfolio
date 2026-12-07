import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import "./TextLoop.css";

interface TextLoopProps {
  text?: string;
  shape?: "wave" | "line" | "arch";
  speed?: number;
  separator?: string;
  curviness?: number;
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: number;
  uppercase?: boolean;
  color?: string;
  ribbon?: boolean;
  ribbonColor?: string;
  ribbonWidth?: number;
  draggable?: boolean;
  pauseOnHover?: boolean;
  className?: string;
  style?: CSSProperties;
}

const VIEW_W = 1200;
const VIEW_H = 160;
const CY = VIEW_H / 2;

export function TextLoop({
  text = "RAG SYSTEMS · LANGCHAIN · FASTAPI · QDRANT · ELASTICSEARCH · AWS BEDROCK",
  shape = "wave",
  speed = 70,
  separator = "✦",
  curviness = 32,
  fontSize = 26,
  fontWeight = 700,
  letterSpacing = 2,
  uppercase = true,
  color = "#F4F1EA",
  ribbon = true,
  ribbonColor = "#1C201B",
  ribbonWidth = 54,
  draggable = true,
  pauseOnHover = true,
  className = "",
  style = {},
}: TextLoopProps) {
  const rawId = useId().replace(/:/g, "");
  const pathId = `text-loop-path-${rawId}`;
  const pathRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const offsetRef = useRef(0);
  const speedScaleRef = useRef(1);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const pathData = useMemo(() => {
    if (shape === "line") {
      return `M -240 ${CY} L ${VIEW_W + 240} ${CY}`;
    }
    if (shape === "arch") {
      return `M -120 ${CY + curviness} Q ${VIEW_W / 2} ${CY - curviness * 1.6} ${VIEW_W + 120} ${CY + curviness}`;
    }
    const a = curviness;
    return `M -320 ${CY} Q -160 ${CY - a} 0 ${CY} T 320 ${CY} T 640 ${CY} T 960 ${CY} T 1280 ${CY} T ${VIEW_W + 320} ${CY}`;
  }, [shape, curviness]);

  const repeatedText = useMemo(() => {
    const unit = `${uppercase ? text.toUpperCase() : text} ${separator} `;
    return unit.repeat(6);
  }, [text, separator, uppercase]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ticker = (_time: number, deltaTime: number) => {
      const pathEl = pathRef.current;
      const tpEl = textPathRef.current;
      if (!pathEl || !tpEl) return;

      const totalLen = pathEl.getTotalLength();
      if (!totalLen) return;

      if (!draggingRef.current) {
        const dt = Math.min(deltaTime, 50) / 1000;
        offsetRef.current -= speed * speedScaleRef.current * dt;
      }

      const wrapLen = totalLen / 3;
      if (offsetRef.current <= -wrapLen) offsetRef.current += wrapLen;
      if (offsetRef.current > 0) offsetRef.current -= wrapLen;

      tpEl.setAttribute("startOffset", `${offsetRef.current}px`);
    };

    gsap.ticker.add(ticker);
    return () => {
      gsap.ticker.remove(ticker);
    };
  }, [speed]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable) return;
    draggingRef.current = true;
    setIsDragging(true);
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    const multiplier = e.pointerType === "touch" ? 2.4 : 1.4;
    offsetRef.current += dx * multiplier;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <div
      className={`text-loop-wrapper ${
        draggable ? (isDragging ? "cursor-grabbing" : "cursor-grab") : ""
      } ${className}`}
      style={style}
      onMouseEnter={() => {
        if (pauseOnHover) gsap.to(speedScaleRef, { current: 0, duration: 0.35 });
      }}
      onMouseLeave={() => {
        if (pauseOnHover) gsap.to(speedScaleRef, { current: 1, duration: 0.35 });
        handlePointerUp();
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="text-loop-svg"
        aria-hidden="true"
      >
        <defs>
          <path id={pathId} ref={pathRef} d={pathData} fill="none" />
        </defs>

        {ribbon && (
          <path
            d={pathData}
            fill="none"
            stroke={ribbonColor}
            strokeWidth={ribbonWidth}
            strokeLinecap="round"
          />
        )}

        <text
          fill={color}
          fontSize={fontSize}
          fontWeight={fontWeight}
          letterSpacing={letterSpacing}
          dominantBaseline="central"
          className="font-mono-label"
        >
          <textPath ref={textPathRef} href={`#${pathId}`} startOffset="0px">
            {repeatedText}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
