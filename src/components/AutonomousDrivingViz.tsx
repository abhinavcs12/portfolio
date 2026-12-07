import { useEffect, useId, useRef } from "react";

// Smooth (tangent-continuous) path that weaves between the obstacles
const PATH_D =
  "M32 108 C44.67 110.33 81.5 123.33 108 122 C134.5 120.67 164.83 101.33 191 100 C217.17 98.67 240.83 116.33 265 114 C289.17 110.33 316.17 77.33 336 78 C355.83 78.67 365.33 113 384 118 C402.67 123 437.33 109.67 448 108";

const OBSTACLES = [
  { x: 92, y: 40, w: 32, h: 52 },
  { x: 164, y: 128, w: 54, h: 34 },
  { x: 242, y: 38, w: 46, h: 42 },
  { x: 319, y: 110, w: 34, h: 62 },
  { x: 378, y: 52, w: 48, h: 38 },
];

const LIDAR_RAYS = 11;
const LIDAR_FOV = (120 * Math.PI) / 180;
const LIDAR_RANGE = 80;
const LAP_MS = 10000;

function rayRect(
  ox: number,
  oy: number,
  dx: number,
  dy: number,
  r: { x: number; y: number; w: number; h: number },
  maxT: number
): number | null {
  let tmin = 0;
  let tmax = maxT;
  const axes: [number, number, number, number][] = [
    [ox, dx, r.x, r.x + r.w],
    [oy, dy, r.y, r.y + r.h],
  ];
  for (const [o, d, lo, hi] of axes) {
    if (Math.abs(d) < 1e-9) {
      if (o < lo || o > hi) return null;
    } else {
      let t1 = (lo - o) / d;
      let t2 = (hi - o) / d;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }
  }
  return tmin;
}

export function AutonomousDrivingViz() {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const rayRefs = useRef<(SVGLineElement | null)[]>([]);
  const hitRefs = useRef<(SVGCircleElement | null)[]>([]);
  const obsRefs = useRef<(SVGRectElement | null)[]>([]);

  useEffect(() => {
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!path || !svg) return;

    const total = path.getTotalLength();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let raf = 0;
    let isVisible = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(svg);

    const frame = (now: number) => {
      if (!isVisible) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const progress = reduceMotion ? 0.12 : ((now - start) % LAP_MS) / LAP_MS;
      const s = progress * total;

      const p = path.getPointAtLength(s);
      const behind = path.getPointAtLength(Math.max(s - 1, 0));
      const ahead = path.getPointAtLength(Math.min(s + 1, total));
      const heading = Math.atan2(ahead.y - behind.y, ahead.x - behind.x);

      carRef.current?.setAttribute(
        "transform",
        `translate(${p.x} ${p.y}) rotate(${(heading * 180) / Math.PI})`
      );

      const ox = p.x + Math.cos(heading) * 14;
      const oy = p.y + Math.sin(heading) * 14;
      const hitObstacles = new Set<number>();

      for (let i = 0; i < LIDAR_RAYS; i++) {
        const a = heading - LIDAR_FOV / 2 + (i / (LIDAR_RAYS - 1)) * LIDAR_FOV;
        const dx = Math.cos(a);
        const dy = Math.sin(a);

        let best = LIDAR_RANGE;
        let bestIdx = -1;
        OBSTACLES.forEach((o, j) => {
          const t = rayRect(ox, oy, dx, dy, o, best);
          if (t !== null && t < best) {
            best = t;
            bestIdx = j;
          }
        });

        const hx = ox + dx * best;
        const hy = oy + dy * best;

        const line = rayRefs.current[i];
        if (line) {
          line.setAttribute("x1", String(ox));
          line.setAttribute("y1", String(oy));
          line.setAttribute("x2", String(hx));
          line.setAttribute("y2", String(hy));
        }

        const dot = hitRefs.current[i];
        if (dot) {
          dot.setAttribute("cx", String(hx));
          dot.setAttribute("cy", String(hy));
          dot.setAttribute("opacity", bestIdx >= 0 ? "1" : "0");
        }

        if (bestIdx >= 0) hitObstacles.add(bestIdx);
      }

      obsRefs.current.forEach((el, j) => {
        el?.setAttribute(
          "stroke",
          hitObstacles.has(j) ? "var(--accent)" : "var(--text-muted)"
        );
      });

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 480 220"
      className="h-auto w-full border"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-primary)" }}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`av-grid-${uid}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="var(--border)" />
        </pattern>
        <filter id={`av-glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="480" height="220" fill={`url(#av-grid-${uid})`} />
      <rect x="16" y="28" width="448" height="160" fill="var(--bg-secondary)" opacity="0.35" />
      <path d="M16 28 H464 M16 188 H464" stroke="var(--border)" strokeWidth="1.5" />
      <path d="M16 108 H464" stroke="var(--border)" strokeDasharray="10 10" opacity="0.4" />

      {OBSTACLES.map((o, i) => (
        <g key={i}>
          <rect
            x={o.x + 3}
            y={o.y + 3}
            width={o.w}
            height={o.h}
            rx="3"
            fill="var(--border)"
            opacity="0.5"
          />
          <rect
            ref={(el) => {
              obsRefs.current[i] = el;
            }}
            x={o.x}
            y={o.y}
            width={o.w}
            height={o.h}
            rx="3"
            fill="var(--bg-secondary)"
            stroke="var(--text-muted)"
            strokeWidth="1"
          />
        </g>
      ))}

      <path
        ref={pathRef}
        id={`drive-course-${uid}`}
        d={PATH_D}
        stroke="var(--accent)"
        strokeWidth="1.6"
        strokeDasharray="6 6"
        className="path-dash"
        filter={`url(#av-glow-${uid})`}
      />

      <circle cx="32" cy="108" r="3.5" fill="var(--accent)" />
      <text x="32" y="96" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7px]">
        START
      </text>
      <circle cx="448" cy="108" r="6" stroke="var(--accent)" strokeWidth="1.5" />
      <circle cx="448" cy="108" r="2" fill="var(--accent)" />
      <text x="448" y="128" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7px]">
        GOAL
      </text>

      <g>
        {Array.from({ length: LIDAR_RAYS }).map((_, i) => (
          <line
            key={`ray-${i}`}
            ref={(el) => {
              rayRefs.current[i] = el;
            }}
            stroke="var(--accent)"
            strokeWidth="0.9"
            opacity="0.35"
            className="lidar-ray"
          />
        ))}
        {Array.from({ length: LIDAR_RAYS }).map((_, i) => (
          <circle
            key={`hit-${i}`}
            ref={(el) => {
              hitRefs.current[i] = el;
            }}
            r="2"
            fill="var(--accent)"
            opacity="0"
          />
        ))}
      </g>

      <g ref={carRef} className="drive-agent">
        <rect x="-10" y="-13" width="6" height="3" fill="#0A0A0A" />
        <rect x="4" y="-13" width="6" height="3" fill="#0A0A0A" />
        <rect x="-10" y="10" width="6" height="3" fill="#0A0A0A" />
        <rect x="4" y="10" width="6" height="3" fill="#0A0A0A" />
        <rect x="-14" y="-10" width="28" height="20" rx="4" fill="var(--text-primary)" stroke="var(--bg-primary)" strokeWidth="1.5" />
        <rect x="2" y="-7" width="7" height="14" rx="1.5" fill="var(--bg-primary)" opacity="0.7" />
        <circle cx="13" cy="-6" r="1.6" fill="var(--accent)" />
        <circle cx="13" cy="6" r="1.6" fill="var(--accent)" />
      </g>

      <text x="16" y="18" fill="var(--text-muted)" className="font-mono-label text-[7px]">
        AV-01 · PLANNING
      </text>
      <text x="464" y="18" textAnchor="end" fill="var(--text-muted)" className="font-mono-label text-[7px]">
        LIDAR 360° · 80 M
      </text>
      <text x="16" y="205" fill="var(--text-muted)" className="font-mono-label text-[8px]">
        UNITY PHYSICS · SENSOR RAY SCANNING · DYNAMIC PATHFINDING
      </text>
    </svg>
  );
}
