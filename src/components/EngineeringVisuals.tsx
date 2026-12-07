import { useEffect, useId, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { AutonomousDrivingViz } from "./AutonomousDrivingViz";
import type { ProjectItem } from "../data/portfolio";

interface SystemScenario {
  id: string;
  label: string;
  input: string;
  steps: { node: string; protocol: string; detail: string }[];
  output: string;
}

const HERO_SCENARIOS: SystemScenario[] = [
  {
    id: "agents",
    label: "01. AI Agents",
    input: '"Plan multi-step task, invoke tools & verify state"',
    steps: [
      { node: "Planner", protocol: "LANGGRAPH", detail: "Decomposes goal into bounded sub-tasks" },
      { node: "Tools", protocol: "SCHEMA CALL", detail: "Executes typed API & retrieval actions" },
      { node: "Guardrail", protocol: "AST / RBAC", detail: "Validates permissions & output structure" },
      { node: "Memory", protocol: "STATE SYNC", detail: "Persists execution trace & context" },
    ],
    output: "Deterministic agent execution with verified state",
  },
  {
    id: "evals",
    label: "02. Eval Harness",
    input: '"Run regression suite across prompts & model tiers"',
    steps: [
      { node: "Harness", protocol: "GOLDEN SET", detail: "Replays benchmark inputs across versions" },
      { node: "Router", protocol: "MODEL TIER", detail: "Compares fast vs. reasoning model cost" },
      { node: "Metrics", protocol: "P95 / PASS@K", detail: "Measures latency, faithfulness & drift" },
      { node: "Gate", protocol: "CI / CD", detail: "Blocks release if quality regresses" },
    ],
    output: "Quantified quality, latency & token-cost baseline",
  },
  {
    id: "multimodal",
    label: "03. Multi-Modal",
    input: '"Analyze live video streams, audio & text together"',
    steps: [
      { node: "Ingest", protocol: "FASTAPI", detail: "Streams frames, audio buffers & metadata" },
      { node: "Vision/FFT", protocol: "INFERENCE", detail: "Extracts bounding boxes & spectral features" },
      { node: "Vector DB", protocol: "QDRANT", detail: "Matches embeddings against domain context" },
      { node: "Alert/API", protocol: "REAL-TIME", detail: "Triggers structured events & responses" },
    ],
    output: "Unified inference across vision, audio & language",
  },
  {
    id: "backend",
    label: "04. Data & Infra",
    input: '"Keep analytics fresh & queries sub-second"',
    steps: [
      { node: "Airflow", protocol: "ETL SYNC", detail: "Incremental watermark loads from sources" },
      { node: "Redis", protocol: "CACHE HIT", detail: "Serves frequent workloads in milliseconds" },
      { node: "Elastic", protocol: "INDEXING", detail: "Executes high-throughput aggregations" },
      { node: "Telemetry", protocol: "OBSERVE", detail: "Tracks error budgets & throughput" },
    ],
    output: "Resilient data backbone supporting AI workloads",
  },
];

export function HeroSystemDialogue() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const scenario = HERO_SCENARIOS[scenarioIdx];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;

    const stepTimer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= 3) {
          setScenarioIdx((s) => (s + 1) % HERO_SCENARIOS.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1200);

    return () => window.clearInterval(stepTimer);
  }, [paused]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !containerRef.current) return;

    gsap.fromTo(
      ".dialogue-pulse",
      { scale: 0.96, opacity: 0.7 },
      { scale: 1, opacity: 1, duration: 0.35, ease: "power2.out" }
    );
  }, [activeStep, scenarioIdx]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="border p-5 md:p-6"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      {/* Top Bar: Scenario Tabs */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 animate-pulse rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
          <span
            className="font-mono-label text-[10px] tracking-widest uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            System Communication Trace
          </span>
        </div>

        <div className="flex gap-1.5">
          {HERO_SCENARIOS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setScenarioIdx(idx);
                setActiveStep(0);
              }}
              className="font-mono-label border px-2 py-0.5 text-[9px] uppercase transition-colors"
              style={{
                borderColor: scenarioIdx === idx ? "var(--accent)" : "var(--border)",
                backgroundColor: scenarioIdx === idx ? "var(--accent)" : "transparent",
                color: scenarioIdx === idx ? "var(--bg-primary)" : "var(--text-muted)",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Incoming Prompt */}
      <div
        className="mb-4 border px-3 py-2.5"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--bg-primary)",
        }}
      >
        <span
          className="font-mono-label block text-[9px] uppercase"
          style={{ color: "var(--accent)" }}
        >
          Incoming Request
        </span>
        <p className="font-mono-label mt-0.5 text-xs" style={{ color: "var(--text-primary)" }}>
          {scenario.input}
        </p>
      </div>

      {/* Communicating Nodes */}
      <div className="space-y-2">
        {scenario.steps.map((step, idx) => {
          const isActive = activeStep === idx;
          const isPast = activeStep > idx;
          return (
            <button
              key={step.node + idx}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`flex w-full cursor-pointer items-center justify-between border px-3 py-2 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isActive ? "dialogue-pulse" : ""
              }`}
              style={{
                borderColor: isActive ? "var(--accent)" : "var(--border)",
                backgroundColor: isActive ? "var(--bg-primary)" : "transparent",
                opacity: isActive || isPast ? 1 : 0.45,
                outlineColor: "var(--accent)",
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="font-mono-label text-[10px] font-medium"
                  style={{ color: isActive ? "var(--accent)" : "var(--text-primary)" }}
                >
                  {step.node}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  {step.detail}
                </span>
              </div>
              <span
                className="font-mono-label shrink-0 border px-1.5 py-0.5 text-[8.5px] uppercase"
                style={{
                  borderColor: isActive ? "var(--accent)" : "var(--border)",
                  color: isActive ? "var(--accent)" : "var(--text-muted)",
                }}
              >
                {step.protocol}
              </span>
            </button>
          );
        })}
      </div>

      {/* Output Line */}
      <div
        className="mt-4 flex items-center justify-between border-t pt-3"
        style={{ borderColor: "var(--border)" }}
      >
        <span
          className="font-mono-label text-[9px] uppercase"
          style={{ color: "var(--accent)" }}
        >
          Response
        </span>
        <span className="text-xs" style={{ color: "var(--text-primary)" }}>
          {scenario.output}
        </span>
      </div>
      <p
        className="font-mono-label mt-2 text-right text-[9.5px] italic"
        style={{ color: "var(--text-muted)", opacity: 0.65 }}
      >
        // 0% magic, just clean interfaces talking nicely
      </p>
    </div>
  );
}

export function HeroTopologyVisual() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !svgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(".topo-pulse", {
        strokeDashoffset: -40,
        duration: 2.8,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".topo-ring", {
        rotate: 360,
        transformOrigin: "110px 85px",
        duration: 28,
        repeat: -1,
        ease: "none",
      });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 220 170"
      className="h-auto w-full opacity-90"
      fill="none"
      aria-hidden="true"
    >
      {/* Orbital system rings */}
      <g className="topo-ring">
        <circle
          cx="110"
          cy="85"
          r="64"
          stroke="var(--border)"
          strokeDasharray="4 6"
        />
        <circle
          cx="110"
          cy="85"
          r="42"
          stroke="var(--svg-stroke)"
          strokeDasharray="2 5"
          opacity="0.7"
        />
      </g>

      {/* Signal lines */}
      <path
        d="M20 85 H68 M152 85 H200 M110 15 V43 M110 127 V155"
        stroke="var(--svg-stroke)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        className="topo-pulse"
      />

      {/* Core node */}
      <rect
        x="78"
        y="69"
        width="64"
        height="32"
        rx="3"
        fill="var(--bg-primary)"
        stroke="var(--svg-stroke)"
      />
      <text
        x="110"
        y="88"
        textAnchor="middle"
        fill="var(--text-primary)"
        className="font-mono-label text-[8px]"
      >
        AI SYSTEMS
      </text>

      {/* Peripheral nodes */}
      <circle cx="20" cy="85" r="4" fill="var(--accent)" />
      <circle cx="200" cy="85" r="4" fill="var(--accent)" />
      <circle cx="110" cy="15" r="4" fill="var(--accent)" />
      <circle cx="110" cy="155" r="4" fill="var(--accent)" />
    </svg>
  );
}

export function Dealer360WalkthroughSVG({ activeStep = 0 }: { activeStep?: number }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !svgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(".signal-pulse", {
        strokeDashoffset: -48,
        duration: 2.2,
        repeat: -1,
        ease: "none",
      });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  const layerOpacity = (step: number) => (activeStep === step ? 1 : 0.35);

  return (
    <div
      className="w-full border p-4 md:p-5"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-secondary)",
      }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 720 320"
        className="h-auto w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Layer 0: Edge & API */}
        <g style={{ opacity: layerOpacity(0), transition: "opacity 0.35s ease" }}>
          <rect
            x="8"
            y="10"
            width="140"
            height="300"
            rx="4"
            stroke={activeStep === 0 ? "var(--accent)" : "var(--border)"}
            strokeDasharray="3 3"
          />
          <text x="18" y="26" fill="var(--text-muted)" className="font-mono-label text-[8px]">
            01. API &amp; MULTI-MODAL
          </text>
          <path d="M78 88 V126" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="signal-pulse" />
          <rect x="22" y="44" width="112" height="44" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="78" y="64" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[9px]">TEXT-VISION-AUDIO</text>
          <text x="78" y="77" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7.5px]">MULTI-MODAL INPUT</text>

          <rect x="22" y="126" width="112" height="48" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="78" y="147" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[9px]">FASTAPI GATEWAY</text>
          <text x="78" y="160" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7.5px]">AUTH &amp; RATE LIMIT</text>
        </g>

        {/* Layer 1: Retrieval, Memory & Cache */}
        <g style={{ opacity: layerOpacity(1), transition: "opacity 0.35s ease" }}>
          <rect
            x="160"
            y="10"
            width="180"
            height="300"
            rx="4"
            stroke={activeStep === 1 ? "var(--accent)" : "var(--border)"}
            strokeDasharray="3 3"
          />
          <text x="170" y="26" fill="var(--text-muted)" className="font-mono-label text-[8px]">
            02. CONTEXT &amp; PERFORMANCE
          </text>
          <path d="M134 150 H176" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="signal-pulse" />
          <path d="M250 126 V88" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="signal-pulse" />
          <path d="M250 174 V212" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="signal-pulse" />

          <rect x="176" y="44" width="148" height="44" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="250" y="64" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[9px]">REDIS CACHE</text>
          <text x="250" y="77" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7.5px]">P95 LATENCY CUT</text>

          <rect x="176" y="126" width="148" height="48" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="250" y="147" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[9px]">AGENT ROUTER</text>
          <text x="250" y="160" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7.5px]">LANGGRAPH / TOOLS</text>

          <rect x="176" y="212" width="148" height="48" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="250" y="233" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[9px]">QDRANT VECTOR DB</text>
          <text x="250" y="246" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7.5px]">SEMANTIC MEMORY</text>
        </g>

        {/* Layer 2: Evals & Guardrails */}
        <g style={{ opacity: layerOpacity(2), transition: "opacity 0.35s ease" }}>
          <rect
            x="352"
            y="10"
            width="180"
            height="300"
            rx="4"
            stroke={activeStep === 2 ? "var(--accent)" : "var(--border)"}
            strokeDasharray="3 3"
          />
          <text x="362" y="26" fill="var(--text-muted)" className="font-mono-label text-[8px]">
            03. EVALS &amp; GUARDRAILS
          </text>
          <path d="M324 236 H368" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="signal-pulse" />
          <path d="M442 212 V174" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="signal-pulse" />
          <path d="M442 126 V88" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="signal-pulse" />

          <rect x="368" y="212" width="148" height="48" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="442" y="233" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[9px]">MODEL TIERS</text>
          <text x="442" y="246" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7.5px]">COST / QUALITY ROUTE</text>

          <rect x="368" y="126" width="148" height="48" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="442" y="147" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[9px]">EVAL HARNESS</text>
          <text x="442" y="160" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7.5px]">ACCURACY &amp; DRIFT</text>

          <rect x="368" y="44" width="148" height="44" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="442" y="64" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[9px]">AST + RBAC</text>
          <text x="442" y="77" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7.5px]">EXPLICIT VALIDATION</text>
        </g>

        {/* Layer 3: Data & Telemetry */}
        <g style={{ opacity: layerOpacity(3), transition: "opacity 0.35s ease" }}>
          <rect
            x="544"
            y="10"
            width="168"
            height="300"
            rx="4"
            stroke={activeStep === 3 ? "var(--accent)" : "var(--border)"}
            strokeDasharray="3 3"
          />
          <text x="554" y="26" fill="var(--text-muted)" className="font-mono-label text-[8px]">
            04. DATA &amp; TELEMETRY
          </text>
          <path d="M516 64 H560" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="signal-pulse" />
          <path d="M628 194 V154" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="signal-pulse" />
          <path d="M628 242 V218" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="signal-pulse" />

          <rect x="560" y="44" width="136" height="110" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="628" y="92" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[9px]">DATA STORES</text>
          <text x="628" y="106" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7.5px]">ELASTIC · POSTGRES</text>

          <rect x="560" y="194" width="136" height="24" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="628" y="209" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[8px]">AIRFLOW ETL</text>

          <rect x="560" y="242" width="136" height="24" rx="3" fill="var(--bg-primary)" stroke="var(--svg-stroke)" />
          <text x="628" y="257" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[8px]">METRICS &amp; LOGS</text>
        </g>
      </svg>
    </div>
  );
}

function Sedan() {
  return (
    <>
      <path d="M2 -6 Q2 -12 8 -14 L22 -18 L34 -34 H64 L76 -18 L90 -14 Q96 -12 96 -6 V0 H2 Z" fill="var(--text-primary)" opacity="0.85" />
      <path d="M36 -31 H62 L71 -19 H29 Z" fill="var(--bg-secondary)" />
      <rect x="92" y="-11" width="4" height="3" fill="var(--accent)" />
      <circle cx="18" cy="0" r="5.5" fill="#0A0A0A" />
      <circle cx="78" cy="0" r="5.5" fill="#0A0A0A" />
    </>
  );
}

function Van() {
  return (
    <>
      <path d="M2 -6 V-30 Q2 -36 10 -36 H66 Q76 -36 86 -26 L100 -18 Q106 -16 106 -10 V-6 Z" fill="var(--text-primary)" opacity="0.85" />
      <path d="M12 -31 H64 Q70 -31 76 -26 L84 -20 H12 Z" fill="var(--bg-secondary)" />
      <circle cx="22" cy="-2" r="5.5" fill="#0A0A0A" />
      <circle cx="88" cy="-2" r="5.5" fill="#0A0A0A" />
    </>
  );
}

function Truck() {
  return (
    <>
      <rect x="0" y="-46" width="96" height="40" rx="2" fill="var(--text-primary)" opacity="0.85" />
      <path d="M100 -6 V-24 Q100 -30 106 -30 H120 L138 -14 V-6 Z" fill="var(--text-primary)" opacity="0.85" />
      <path d="M106 -24 H118 L130 -14 H106 Z" fill="var(--bg-secondary)" />
      <circle cx="16" cy="-2" r="6" fill="#0A0A0A" />
      <circle cx="60" cy="-2" r="6" fill="#0A0A0A" />
      <circle cx="116" cy="-2" r="6" fill="#0A0A0A" />
      <circle cx="132" cy="-2" r="6" fill="#0A0A0A" />
    </>
  );
}

function Detection({ x, y, w, h, label, tabW }: { x: number; y: number; w: number; h: number; label: string; tabW: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} stroke="var(--accent)" strokeWidth="1.4" />
      <rect x={x} y={y - 12} width={tabW} height="12" fill="var(--accent)" />
      <text x={x + 4} y={y - 3} fill="var(--bg-primary)" className="font-mono-label text-[7.5px]">
        {label}
      </text>
    </g>
  );
}

function Figure({ x, y, arms, armed = false }: { x: number; y: number; arms?: "up" | "reach"; armed?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-24" r="5.5" fill="var(--text-primary)" opacity="0.85" />
      <path d="M-6 -17 H6 L7 4 H-7 Z" fill="var(--text-primary)" opacity="0.85" />
      <path d="M-4 4 L-6 26 M4 4 L6 26" stroke="var(--text-primary)" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      {arms === "up" && (
        <path d="M-5 -15 L-11 -32 M5 -15 L11 -32" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.85" />
      )}
      {arms === "reach" && (
        <path d="M5 -14 L22 -12" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.85" />
      )}
      {armed && (
        <>
          <path d="M5 -14 L20 -12" stroke="var(--text-primary)" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.85" />
          <path d="M19 -15 H32 V-10 H23 L21 -4 H18 Z" fill="var(--text-primary)" />
        </>
      )}
    </g>
  );
}

export function VehicleVisionSVG() {
  const [mode, setMode] = useState<"toll" | "threat">("toll");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const lastScrollTrigger = useRef(0);
  const uid = useId().replace(/:/g, "");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setMode((m) => (m === "toll" ? "threat" : "toll"));
    }, 2500);

    const onScroll = () => {
      if (!wrapperRef.current) return;
      const now = Date.now();
      if (now - lastScrollTrigger.current < 1600) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85 && rect.bottom > 100) {
        lastScrollTrigger.current = now;
        setMode((m) => (m === "toll" ? "threat" : "toll"));
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !svgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".car-a", { x: -150 }, { x: 430, duration: 7, repeat: -1, ease: "none" });
      gsap.fromTo(".van-a", { x: -150 }, { x: 430, duration: 8, delay: 3.5, repeat: -1, ease: "none" });
      gsap.fromTo(".truck-b", { x: -190 }, { x: 430, duration: 9, delay: 1.5, repeat: -1, ease: "none" });
      gsap.to(".rec-dot", { opacity: 0.2, duration: 0.7, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".alert-bar", { opacity: 0.45, duration: 0.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, svgRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !svgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".scan-line", { y: 195, duration: 2.0, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, svgRef);
    return () => ctx.revert();
  }, [mode]);

  return (
    <div ref={wrapperRef} className="border p-3" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-primary)" }}>
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-label text-[9px] uppercase" style={{ color: "var(--text-muted)" }}>
          {mode === "toll" ? "System 01 · Toll Counting & Pricing" : "System 02 · Indoor Surveillance Threat"}
        </span>
        <div className="flex gap-1.5">
          {(["toll", "threat"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className="font-mono-label border px-2 py-0.5 text-[9px] uppercase transition-colors"
              style={{
                borderColor: mode === m ? "var(--accent)" : "var(--border)",
                backgroundColor: mode === m ? "var(--accent)" : "transparent",
                color: mode === m ? "var(--bg-primary)" : "var(--text-muted)",
              }}
            >
              {m === "toll" ? "01. Toll" : "02. Surveillance"}
            </button>
          ))}
        </div>
      </div>

      <svg ref={svgRef} viewBox="0 0 480 220" className="h-auto w-full" fill="none" aria-hidden="true">
        <defs>
          <clipPath id={`toll-clip-${uid}`}>
            <rect x="0" y="0" width="410" height="220" />
          </clipPath>
          <marker id={`arr-${uid}`} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0 L6 3 L0 6 Z" fill="#B94A48" />
          </marker>
        </defs>

        <g style={{ opacity: mode === "toll" ? 1 : 0, transition: "opacity 0.5s ease" }} clipPath={`url(#toll-clip-${uid})`}>
          <rect x="0" y="30" width="410" height="170" fill="var(--bg-secondary)" opacity="0.3" />
          <line x1="0" y1="30" x2="410" y2="30" stroke="var(--border)" />
          <line x1="0" y1="200" x2="410" y2="200" stroke="var(--border)" />
          <line x1="0" y1="116" x2="410" y2="116" stroke="var(--border)" strokeDasharray="8 8" />

          <g transform="translate(0 98)">
            <g className="car-a">
              <Sedan />
              <Detection x={-6} y={-42} w={108} h={50} label="LMV · TIER 1" tabW={70} />
            </g>
          </g>
          <g transform="translate(0 98)">
            <g className="van-a">
              <Van />
              <Detection x={-6} y={-50} w={118} h={56} label="SMV · TIER 2" tabW={66} />
            </g>
          </g>
          <g transform="translate(0 184)">
            <g className="truck-b">
              <Truck />
              <Detection x={-6} y={-58} w={152} h={64} label="MID-TRUCK · T3" tabW={84} />
            </g>
          </g>

          <rect x="408" y="30" width="2" height="170" fill="var(--accent)" opacity="0.5" />
          <rect x="415" y="14" width="52" height="192" rx="2" fill="var(--bg-secondary)" stroke="var(--border)" />
          <rect x="429" y="34" width="24" height="14" rx="2" fill="var(--bg-primary)" stroke="var(--text-muted)" />
          <circle cx="441" cy="41" r="4" fill="var(--accent)" />
          <text x="441" y="108" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[8px]" transform="rotate(-90 441 108)">
            TOLL GATE · COUNTING
          </text>
          <text x="441" y="194" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[6.5px]">
            PASS
          </text>
        </g>

        <g style={{ opacity: mode === "threat" ? 1 : 0, transition: "opacity 0.5s ease" }}>
          <rect x="140" y="75" width="200" height="80" fill="var(--bg-secondary)" opacity="0.4" stroke="var(--border)" />
          <line x1="0" y1="20" x2="140" y2="75" stroke="var(--border)" />
          <line x1="480" y1="20" x2="340" y2="75" stroke="var(--border)" />
          <line x1="0" y1="205" x2="140" y2="155" stroke="var(--border)" />
          <line x1="480" y1="205" x2="340" y2="155" stroke="var(--border)" />

          <path d="M16 30 V14 H34 M446 14 H464 V30 M16 190 V206 H34 M446 206 H464 V190" stroke="var(--text-muted)" strokeWidth="1.5" />
          <text x="26" y="30" fill="var(--text-muted)" className="font-mono-label text-[8px]">
            CAM-04 · INDOOR SURVEILLANCE FEED
          </text>
          <circle className="rec-dot" cx="448" cy="26" r="4" fill="#B94A48" />

          <Figure x={160} y={124} />
          <Figure x={214} y={124} armed />
          <Figure x={272} y={124} arms="up" />
          <Figure x={300} y={124} arms="reach" />
          <Figure x={322} y={124} />

          <line x1="300" y1="100" x2="286" y2="92" stroke="#B94A48" strokeWidth="1.2" markerEnd={`url(#arr-${uid})`} />
          <line x1="330" y1="108" x2="342" y2="100" stroke="#B94A48" strokeWidth="1.2" markerEnd={`url(#arr-${uid})`} />
          <line x1="276" y1="136" x2="266" y2="142" stroke="#B94A48" strokeWidth="1.2" markerEnd={`url(#arr-${uid})`} />

          <rect x="202" y="90" width="50" height="62" stroke="#B94A48" strokeWidth="1.4" strokeDasharray="3 2" />
          <rect x="202" y="78" width="84" height="12" fill="#B94A48" />
          <text x="206" y="87" fill="#FFFFFF" className="font-mono-label text-[7px]">WEAPON THREAT</text>

          <rect x="258" y="92" width="84" height="62" stroke="#B94A48" strokeWidth="1" strokeDasharray="2 2" />
          <rect x="258" y="156" width="84" height="12" fill="#B94A48" />
          <text x="262" y="165" fill="#FFFFFF" className="font-mono-label text-[6.5px]">CROWD VIOLENCE</text>

          <g className="alert-bar">
            <rect x="145" y="182" width="190" height="20" rx="2" fill="var(--bg-secondary)" stroke="#B94A48" />
            <text x="240" y="195" textAnchor="middle" fill="#B94A48" className="font-mono-label text-[8px]">
              AUTOMATED SECURITY ALERT TRIGGERED
            </text>
          </g>
        </g>

        <line
          x1="0"
          y1="12"
          x2="480"
          y2="12"
          stroke={mode === "threat" ? "#B94A48" : "var(--accent)"}
          strokeWidth="1"
          opacity="0.55"
          className="scan-line"
        />
      </svg>
    </div>
  );
}

export function AutonomousDrivingSVG() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !svgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(".path-dash", {
        strokeDashoffset: -36,
        duration: 1.6,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".drive-agent", {
        motionPath: {
          path: "#drive-course",
          align: "#drive-course",
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
        },
        duration: 9.5,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".lidar-ray", {
        opacity: 0.85,
        duration: 0.6,
        stagger: 0.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, svgRef);

    return () => ctx.revert();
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
      {/* Track boundaries */}
      <path d="M16 28 H464 M16 188 H464" stroke="var(--border)" strokeDasharray="4 4" />

      {/* Asymmetric Obstacles across the course */}
      <rect x="92" y="40" width="32" height="52" rx="3" fill="var(--bg-secondary)" stroke="var(--border)" />
      <rect x="164" y="128" width="54" height="34" rx="3" fill="var(--bg-secondary)" stroke="var(--border)" />
      <rect x="242" y="38" width="46" height="42" rx="3" fill="var(--bg-secondary)" stroke="var(--border)" />
      {/* <rect x="295" y="110" width="34" height="62" rx="3" fill="var(--bg-secondary)" stroke="var(--border)" /> */}
      <rect x="319" y="110" width="34" height="62" rx="3" fill="var(--bg-secondary)" stroke="var(--border)" />
      <rect x="378" y="52" width="48" height="38" rx="3" fill="var(--bg-secondary)" stroke="var(--border)" />

      {/* Smooth asymmetric avoidance trajectory */}
      <path
        id="drive-course"
        d="M32 128 C 72 128, 86 154, 118 134 C 148 115, 160 66, 204 82 C 242 96, 244 156, 274 134 C 304 112, 326 62, 362 94 C 394 122, 412 146, 448 132"
        stroke="var(--accent)"
        strokeWidth="1.6"
        strokeDasharray="6 6"
        className="path-dash"
      />

      {/* Moving Autonomous Vehicle + Surrounding Lidar Sensor Rays */}
      <g className="drive-agent">
        <line x1="14" y1="0" x2="62" y2="-28" stroke="var(--accent)" strokeWidth="1.1" opacity="0.3" className="lidar-ray" />
        <line x1="14" y1="0" x2="72" y2="-10" stroke="var(--accent)" strokeWidth="1.1" opacity="0.3" className="lidar-ray" />
        <line x1="14" y1="0" x2="76" y2="0" stroke="var(--accent)" strokeWidth="1.2" opacity="0.3" className="lidar-ray" />
        <line x1="14" y1="0" x2="72" y2="10" stroke="var(--accent)" strokeWidth="1.1" opacity="0.3" className="lidar-ray" />
        <line x1="14" y1="0" x2="62" y2="28" stroke="var(--accent)" strokeWidth="1.1" opacity="0.3" className="lidar-ray" />
        <rect x="-14" y="-10" width="28" height="20" rx="3" fill="var(--text-primary)" stroke="var(--bg-primary)" strokeWidth="1.5" />
        <circle cx="8" cy="-5" r="2" fill="#0A0A0A" />
        <circle cx="8" cy="5" r="2" fill="#0A0A0A" />
      </g>

      <text x="16" y="205" fill="var(--text-muted)" className="font-mono-label text-[8px]">
        UNITY PHYSICS · SENSOR RAY SCANNING · DYNAMIC PATHFINDING
      </text>
    </svg>
  );
}

const SPECIES_PROFILES: Record<
  string,
  { bars: number[]; emotion: string; frequency: string; probs: number[] }
> = {
  Humans: {
    bars: [22, 48, 34, 62, 40, 55, 28, 44, 18, 36],
    emotion: "CALM / CONVERSATIONAL",
    frequency: "85–255 Hz",
    probs: [0.76, 0.08, 0.12, 0.04],
  },
  Dogs: {
    bars: [38, 25, 58, 42, 64, 30, 52, 36, 60, 24],
    emotion: "ALERT / EXCITED",
    frequency: "300–1200 Hz",
    probs: [0.11, 0.72, 0.07, 0.1],
  },
  Cats: {
    bars: [18, 40, 28, 50, 66, 58, 42, 30, 48, 62],
    emotion: "RELAXED / CONTENT",
    frequency: "500–1800 Hz",
    probs: [0.16, 0.06, 0.71, 0.07],
  },
  Birds: {
    bars: [50, 64, 32, 68, 44, 70, 36, 62, 48, 66],
    emotion: "TERRITORIAL / ACTIVE",
    frequency: "1.5–6.0 kHz",
    probs: [0.09, 0.2, 0.11, 0.6],
  },
};

const EMOTION_CLASSES = ["CALM", "ALERT", "RELAXED", "TERRITORIAL"];
const SPEC_COLS = 24;
const SPEC_ROWS = 12;

function buildSpectrogram(bars: number[]) {
  return Array.from({ length: SPEC_COLS }, (_, c) => {
    const level = bars[c % bars.length] / 70;
    const peak = (1 - level) * (SPEC_ROWS - 1);
    return Array.from({ length: SPEC_ROWS }, (_, r) => {
      const d = r - peak;
      const shimmer = 0.6 + 0.4 * Math.abs(Math.sin(c * 0.9 + r * 0.45));
      return Math.exp(-(d * d) / 3) * shimmer;
    });
  });
}

function buildWaveform(bars: number[]) {
  let d = "";
  for (let x = 0; x <= 124; x += 2) {
    const env = 0.35 + 0.65 * (bars[Math.floor(x / 12.4) % bars.length] / 70);
    const y = 84 + Math.sin(x * 0.55) * env * 24 * (0.55 + 0.45 * Math.abs(Math.sin(x * 0.09)));
    d += `${x === 0 ? "M" : "L"}${(16 + x).toFixed(1)} ${y.toFixed(1)} `;
  }
  return d.trim();
}

export function BioAcousticFFTSVG() {
  const [species, setSpecies] = useState<string>("Humans");
  const profile = SPECIES_PROFILES[species];
  const cells = useMemo(() => buildSpectrogram(profile.bars), [profile.bars]);
  const wave = useMemo(() => buildWaveform(profile.bars), [profile.bars]);
  const svgRef = useRef<SVGSVGElement>(null);
  const maxProb = Math.max(...profile.probs);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !svgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".bio-playhead",
        { attr: { x1: 164, x2: 164 } },
        { attr: { x1: 310, x2: 310 }, duration: 3, repeat: -1, ease: "none" }
      );
    }, svgRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      className="border p-4"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span
          className="font-mono-label text-[9px] uppercase"
          style={{ color: "var(--text-muted)" }}
        >
          Audio-Only Breed Emotion Classifier (No Text)
        </span>
        <div className="flex gap-1.5">
          {Object.keys(SPECIES_PROFILES).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpecies(s)}
              className="font-mono-label border px-2 py-0.5 text-[9px] uppercase transition-colors"
              style={{
                borderColor: species === s ? "var(--accent)" : "var(--border)",
                backgroundColor: species === s ? "var(--accent)" : "transparent",
                color: species === s ? "var(--bg-primary)" : "var(--text-muted)",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <svg ref={svgRef} viewBox="0 0 480 170" className="h-auto w-full" fill="none" aria-hidden="true">
        <rect x="8" y="14" width="140" height="138" rx="3" fill="var(--bg-secondary)" stroke="var(--border)" />
        <text x="16" y="28" fill="var(--text-muted)" className="font-mono-label text-[7px]">RAW VOCAL AUDIO</text>
        <line x1="16" y1="84" x2="140" y2="84" stroke="var(--border)" strokeDasharray="2 3" />
        <path d={wave} stroke="var(--accent)" strokeWidth="1.2" />
        <text x="78" y="144" textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[7.5px]">
          {profile.frequency}
        </text>

        <path d="M148 84 H156" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="3 3" />

        <rect x="156" y="14" width="162" height="138" rx="3" fill="var(--bg-secondary)" stroke="var(--border)" />
        <text x="164" y="28" fill="var(--text-muted)" className="font-mono-label text-[7px]">SPECTROGRAM</text>
        <text x="310" y="28" textAnchor="end" fill="var(--text-muted)" className="font-mono-label text-[6px]">TIME →</text>
        {cells.map((col, c) =>
          col.map((v, r) => (
            <rect
              key={`${c}-${r}`}
              x={164 + c * 6.08}
              y={40 + r * 7.83}
              width="5.5"
              height="7.2"
              rx="0.8"
              fill="var(--accent)"
              style={{ opacity: Math.min(1, v), transition: "opacity 0.4s ease" }}
            />
          ))
        )}
        <line className="bio-playhead" x1="164" y1="38" x2="164" y2="136" stroke="var(--text-primary)" strokeWidth="0.8" opacity="0.6" />

        <path d="M318 84 H326" stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="3 3" />

        <rect x="326" y="14" width="146" height="138" rx="3" fill="var(--bg-secondary)" stroke="var(--accent)" />
        <text x="334" y="28" fill="var(--text-muted)" className="font-mono-label text-[7px]">CLASSIFIER</text>
        <text x="334" y="46" fill="var(--text-primary)" className="font-mono-label text-[9px]">{species.toUpperCase()}</text>
        <text x="334" y="58" fill="var(--accent)" className="font-mono-label text-[6.2px]">{profile.emotion}</text>

        {EMOTION_CLASSES.map((label, i) => {
          const y = 74 + i * 16;
          const p = profile.probs[i];
          const top = p === maxProb;
          const color = top ? "var(--accent)" : "var(--text-muted)";
          return (
            <g key={label}>
              <text x="334" y={y} fill={color} className="font-mono-label text-[6.8px]">{label}</text>
              <rect x="334" y={y + 4} width="130" height="4" rx="1" fill="var(--border)" opacity="0.6" />
              <rect
                x="334"
                y={y + 4}
                width="130"
                height="4"
                rx="1"
                fill={color}
                style={{
                  transform: `scaleX(${p})`,
                  transformOrigin: "left center",
                  transformBox: "fill-box",
                  transition: "transform 0.45s ease",
                }}
              />
            </g>
          );
        })}

        <text x="334" y="146" fill="var(--text-muted)" className="font-mono-label text-[6px]">
          MFCC · CENTROID · ZCR
        </text>
      </svg>
    </div>
  );
}

const D360_X = [8, 190, 372, 554];
const D360_W = 156;

const D360_COLUMNS = [
  {
    tag: "01 · ASK",
    footer: "1,000+ USERS",
    boxes: [
      { title: "NL QUESTION", sub: "Plain-English metric request" },
      { title: "FASTAPI GATEWAY", sub: "Auth · rate limit · sessions" },
      { title: "RBAC · 7 LEVELS", sub: "Org-scoped row & field access" },
      { title: "REDIS CACHE", sub: "Repeat questions served fast" },
    ],
  },
  {
    tag: "02 · RETRIEVE",
    footer: "250+ KPIs INDEXED",
    boxes: [
      { title: "EMBEDDINGS", sub: "Question → vector" },
      { title: "QDRANT", sub: "KPI & schema definitions" },
      { title: "LANGCHAIN RAG", sub: "Context-aware prompt build" },
    ],
  },
  {
    tag: "03 · GENERATE",
    footer: "−40% TOKEN COST",
    boxes: [
      { title: "AWS BEDROCK · CLAUDE", sub: "Writes Elasticsearch DSL" },
      { title: "MODEL ROUTER", sub: "Fast vs. complex by query" },
      { title: "AST VALIDATOR", sub: "Checks DSL before execution" },
    ],
  },
  {
    tag: "04 · EXECUTE",
    footer: "500+ QUERIES / DAY",
    boxes: [
      { title: "ELASTICSEARCH", sub: "Runs the validated query" },
      { title: "AIRFLOW ETL", sub: "Watermark incremental sync" },
      { title: "SALESFORCE CRM", sub: "Multi-table joins" },
    ],
  },
];

export function Dealer360PipelineSVG() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !svgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".d360-pulse", { strokeDashoffset: -48, duration: 2.2, repeat: -1, ease: "none" });
    }, svgRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full border p-3 md:p-4" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-primary)" }}>
      <svg ref={svgRef} viewBox="0 0 720 320" className="h-auto w-full" fill="none" aria-hidden="true">
        {D360_COLUMNS.map((col, ci) => {
          const x0 = D360_X[ci];
          return (
            <g key={col.tag}>
              <rect x={x0} y="10" width={D360_W} height="268" rx="4" stroke="var(--accent)" strokeDasharray="3 3" />
              <text x={x0 + 10} y="26" fill="var(--accent)" className="font-mono-label text-[8px]">
                {col.tag}
              </text>

              {col.boxes.map((b, bi) => {
                const y = 42 + bi * 52;
                return (
                  <g key={b.title}>
                    {bi > 0 && (
                      <path
                        d={`M${x0 + 78} ${y - 12} V${y}`}
                        stroke="var(--svg-stroke)"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                        className="d360-pulse"
                      />
                    )}
                    <rect x={x0 + 12} y={y} width="132" height="40" rx="3" fill="var(--bg-secondary)" stroke="var(--svg-stroke)" />
                    <text x={x0 + 78} y={y + 17} textAnchor="middle" fill="var(--text-primary)" className="font-mono-label text-[8.5px]">
                      {b.title}
                    </text>
                    <text x={x0 + 78} y={y + 30} textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[6.8px]">
                      {b.sub}
                    </text>
                  </g>
                );
              })}

              <rect x={x0 + 12} y="252" width="132" height="18" rx="2" stroke="var(--border)" />
              <text x={x0 + 78} y="264" textAnchor="middle" fill="var(--accent)" className="font-mono-label text-[7.5px]">
                {col.footer}
              </text>
            </g>
          );
        })}

        {[0, 1, 2].map((i) => {
          const x1 = D360_X[i] + D360_W;
          const x2 = D360_X[i + 1];
          return (
            <g key={`arrow-${i}`}>
              <path d={`M${x1} 114 H${x2 - 6}`} stroke="var(--svg-stroke)" strokeWidth="1.2" strokeDasharray="4 4" className="d360-pulse" />
              <polygon points={`${x2},114 ${x2 - 6},111 ${x2 - 6},117`} fill="var(--svg-stroke)" />
            </g>
          );
        })}

        <text x="360" y="304" textAnchor="middle" fill="var(--text-muted)" className="font-mono-label text-[7.5px]">
          OUTPUT → VALIDATED ANSWER · 85% SELF-SERVICE ADOPTION IN 4 MONTHS
        </text>
      </svg>
    </div>
  );
}

export function ProjectVisual({ projectId }: { projectId: ProjectItem["id"] }) {
  switch (projectId) {
    case "dealer360":
      return <Dealer360PipelineSVG />;
    case "vehicle-threat-detection":
      return <VehicleVisionSVG />;
    case "autonomous-driving":
      return <AutonomousDrivingViz />;
    case "bio-acoustic-emotion":
      return <BioAcousticFFTSVG />;
  }
}

export const HeroSignalVisual = Dealer360WalkthroughSVG;
