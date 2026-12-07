export interface ProjectItem {
  id:
    | "dealer360"
    | "vehicle-threat-detection"
    | "autonomous-driving"
    | "bio-acoustic-emotion";
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
  story: {
    origin: string;
    need: string;
    responsibility: string;
    challenges: string;
    architecture: string[];
    impact: string;
  };
}

export interface ExperienceItem {
  organization: string;
  role: string;
  location: string;
  period: string;
  focus: string;
}

export interface WalkthroughStep {
  id: number;
  label: string;
  title: string;
  description: string;
  layerTag: string;
}

export const PROFILE = {
  name: "Abhinav Singh Kushwaha",
  identity: "AI Engineer · Backend Developer · India",
  heroHeadline: "Hi, I'm Abhinav. I build AI systems and backend software.",
  heroSubheadline:
    "I like understanding how things work under the hood, solving the problems that come with building them, and making sure everything works reliably beyond the prototype.",
  about: [
    "I'm Abhinav, an AI Engineer working across backend development, Generative AI, and data systems.",
    "Most of my work involves taking a problem beyond the prototype stage. That means understanding the data, designing the backend, choosing the right approach, and making sure the system behaves reliably once it is in use.",
    "I've worked on RAG applications, LLM orchestration, semantic retrieval, FastAPI services, ETL pipelines, and enterprise analytics. I enjoy working across these layers because the interesting engineering problems often sit between them.",
  ],
  philosophy:
    "I care about how a system works, not just whether a demo works. I prefer explicit validation, controlled access, predictable behaviour, and architecture that can be maintained as requirements change.",
  education: {
    degree: "B.Tech, Computer Science — AI & ML",
    institution: "University of Petroleum and Energy Studies (UPES), Dehradun",
    period: "2020 – 2024",
  },
  interests:
    "Currently exploring AI system design, backend architecture, and practical applications of LLMs.",
  links: {
    email: "abhinavkushwaha.610@gmail.com",
    linkedin: "https://www.linkedin.com/in/abhinavkushwaha610/",
    github: "https://github.com/abhinavcs12",
  },
};

export const SCALABLE_AI_WALKTHROUGH: WalkthroughStep[] = [
  {
    id: 0,
    label: "01 / API & Multi-Modal Entry",
    title: "Clean service boundaries before inference.",
    description:
      "Whether handling text queries, tool-calling agents, or video/audio streams, requests enter through typed FastAPI gateways with authentication, rate limiting, and schema validation.",
    layerTag: "Gateway & Routing",
  },
  {
    id: 1,
    label: "02 / Retrieval, Memory & Caching",
    title: "Ground the model and cut redundant latency.",
    description:
      "Redis handles fast-path caching for repeated workloads while vector stores (Qdrant) and structured indexes retrieve only the exact context needed—keeping token usage and p95 latency predictable.",
    layerTag: "Context & Performance",
  },
  {
    id: 2,
    label: "03 / Agents, Guardrails & Evals",
    title: "Explicit validation and continuous eval harnesses.",
    description:
      "Model outputs are never trusted blindly. Structured outputs pass through deterministic AST/schema checks, role-based access control, and offline eval harnesses measuring accuracy, hallucination rate, and cost per request.",
    layerTag: "Evals & Guardrails",
  },
  {
    id: 3,
    label: "04 / Data Pipelines & Observability",
    title: "Systems stay accurate when data stays fresh.",
    description:
      "Automated ETL workflows (Apache Airflow) sync upstream operational data into analytics engines (Elasticsearch, PostgreSQL), paired with latency/error telemetry so regressions are caught early.",
    layerTag: "Data & Telemetry",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "dealer360",
    number: "01",
    title: "Dealer360 — Natural Language Analytics",
    subtitle: "Enterprise AI · RAG · Analytics",
    summary:
      "Worked on a natural-language analytics system that helps dealership teams explore business data through conversational queries. The system uses retrieval and LLM-based query generation to translate user questions into Elasticsearch queries.",
    highlights: [
      "RAG pipeline for retrieving relevant business context.",
      "LLM orchestration using AWS Bedrock and LangChain.",
      "Elasticsearch query generation and validation.",
      "Access control based on user roles.",
      "Backend services and caching for query execution.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangChain",
      "AWS Bedrock",
      "Qdrant",
      "Elasticsearch",
      "Redis",
    ],
    featured: true,
    story: {
      origin:
        "Business teams across regional dealerships needed answers from operational metrics without waiting days for manual SQL or dashboard requests.",
      need:
        "Traditional BI dashboards couldn't anticipate ad-hoc questions, while letting an LLM write raw database queries directly posed serious security and accuracy risks.",
      responsibility:
        "Owned the end-to-end RAG backend, Qdrant schema indexing, FastAPI service layer, AST query validation, 7-level RBAC enforcement, Redis caching, and Airflow ETL pipeline optimization.",
      challenges:
        "Balancing response latency and token cost across 250+ dynamic KPIs while guaranteeing zero-trust query safety across 7 organizational levels.",
      architecture: [
        "Indexed business metric definitions and schema context inside Qdrant for semantic retrieval.",
        "Orchestrated prompt context and model routing (Claude-3-Sonnet for simple queries, Claude-3-Opus for complex analysis) via LangChain and AWS Bedrock.",
        "Built deterministic AST query validation and 7-level RBAC enforcement before executing anything on Elasticsearch.",
        "Added Redis caching and Airflow watermark-based incremental data syncs from Salesforce CRM to keep latency low and metrics current.",
      ],
      impact:
        "Eliminated 2–3 day manual metric request workflows—serving 1,000+ users, 500+ daily queries, 85% self-service adoption in 4 months, and 40% lower average token cost.",
    },
  },
  {
    id: "vehicle-threat-detection",
    number: "02",
    title: "Vehicle Classification & Threat Detection",
    subtitle: "IBM Internship · Computer Vision",
    summary:
      "Worked on computer vision applications for vehicle classification and indoor security monitoring. The vehicle classification component identified vehicle categories from traffic footage. A separate module focused on detecting potential security threats indoors.",
    highlights: [
      "Vehicle classification from traffic footage.",
      "Classification across LMV, SMV, and mid-truck categories.",
      "Indoor threat detection with automated alerts.",
    ],
    stack: ["Python", "Computer Vision", "Machine Learning"],
    story: {
      origin:
        "During my internship at IBM, I worked on two distinct real-world computer vision systems operating on live video streams.",
      need:
        "Highway toll systems needed automated vehicle categorization (LMV, SMV, Mid-Truck) for accurate counting and pricing, while indoor facilities needed proactive detection of security threats rather than passive recording.",
      responsibility:
        "Developed both the traffic-stream vehicle classification model and the indoor security threat detection module with automated alerting.",
      challenges:
        "Maintaining reliable classification accuracy across varying vehicle sizes and camera angles while keeping indoor threat detection responsive.",
      architecture: [
        "Built a traffic-stream classification pipeline to distinguish LMV, SMV, and Mid-Truck classes reliably across varying lighting and frame angles.",
        "Developed an independent indoor surveillance inference module focused on identifying crowd violence and weapon threats with automated alerts.",
      ],
      impact:
        "Achieved 92% classification accuracy on traffic streams and delivered an automated indoor threat alerting module.",
    },
  },
  {
    id: "autonomous-driving",
    number: "03",
    title: "Autonomous Driving Simulation",
    subtitle: "Academic Project · Unity & ML",
    summary:
      "Developed a self-driving car simulation in Unity. The project explored autonomous navigation, pathfinding, and collision avoidance in a simulated environment.",
    highlights: [
      "Autonomous navigation.",
      "Collision avoidance.",
      "Pathfinding in a simulated environment.",
    ],
    stack: ["Unity", "Machine Learning"],
    story: {
      origin:
        "As my B.Tech capstone project, I wanted to understand how embodied agents perceive an environment and make steering decisions in real time.",
      need:
        "Testing navigation algorithms safely requires a controllable physics environment where sensor inputs, obstacles, and reward signals can be iterated rapidly.",
      responsibility:
        "Designed the Unity simulation courses, sensor feedback setup, and ML training loop for autonomous navigation and collision avoidance.",
      challenges:
        "Tuning obstacle avoidance and pathfinding efficiency across complex simulated physics courses without erratic steering.",
      architecture: [
        "Constructed multi-obstacle driving courses inside Unity Engine with simulated physics.",
        "Equipped the vehicle agent with directional raycast sensors to perceive surrounding obstacles and train collision-free pathfinding.",
      ],
      impact:
        "Achieved reliable autonomous navigation and collision avoidance across complex simulated courses.",
    },
  },
  {
    id: "bio-acoustic-emotion",
    number: "04",
    title: "Bio-Acoustic Emotion Detection",
    subtitle: "Audio ML · Signal Processing",
    summary:
      "Explored emotion recognition from audio across humans and different animal species. The project used audio feature extraction to study vocal patterns without relying on spoken language.",
    highlights: [
      "Audio analysis across humans, dogs, cats, and birds.",
      "Spectral feature extraction.",
      "Classification using machine learning.",
    ],
    stack: ["Python", "Librosa", "Scikit-learn", "FFT"],
    story: {
      origin:
        "Most speech emotion models depend on transcribed words. I wanted to explore whether raw acoustic physics alone carries enough signal to classify emotional states across species.",
      need:
        "Removing linguistic dependence allows emotion analysis to work across languages—and even across non-human vocalizations like dogs, cats, and birds.",
      responsibility:
        "Built the audio preprocessing, FFT spectral feature extraction pipeline, and KNN classification workflow in Python.",
      challenges:
        "Extracting consistent spectral features across species with vastly different frequency ranges and vocal characteristics.",
      architecture: [
        "Processed raw audio waveforms using Librosa and Fast Fourier Transform (FFT) to extract spectral and frequency-domain features.",
        "Trained Scikit-learn KNN classifiers on those acoustic signatures to distinguish emotional states purely from sound.",
      ],
      impact:
        "Validated that frequency-domain feature extraction can classify emotional states across humans, dogs, cats, and birds without linguistic dependence.",
    },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    organization: "Tata Technologies",
    role: "AI Engineer",
    location: "Mumbai, India",
    period: "Dec 2024 – Present",
    focus:
      "Work across AI applications, backend services, and data infrastructure. Recent work includes RAG systems, LLM orchestration, FastAPI services, and data pipelines using Airflow and Elasticsearch.",
  },
  {
    organization: "IBM",
    role: "AI & Computer Vision Intern",
    location: "Remote",
    period: "Jan 2024 – Jun 2024",
    focus:
      "Worked on computer vision applications for vehicle classification and indoor security threat detection.",
  },
  {
    organization: "UPES",
    role: "B.Tech, Computer Science — AI & ML",
    location: "Dehradun, India",
    period: "Jul 2020 – Jul 2024",
    focus: "Computer Science with specialization in Artificial Intelligence & Machine Learning.",
  },
];

export const TOOLKIT: Record<string, string[]> = {
  "AI & GenAI": [
    "RAG",
    "LangChain",
    "LangGraph",
    "LLM Orchestration",
    "Agentic Workflows",
    "Semantic Search",
    "Embeddings",
    "Prompt Engineering",
  ],
  Backend: ["Python", "FastAPI", "Django REST Framework", "SQL"],
  "Data & Databases": ["Elasticsearch", "Qdrant", "PostgreSQL", "Redis"],
  "Cloud & Infra": [
    "AWS Bedrock",
    "AWS EC2",
    "AWS S3",
    "Docker",
    "Apache Airflow",
    "CI/CD",
  ],
  "Machine Learning": ["PyTorch", "Scikit-learn", "Computer Vision", "NLP"],
};

export const CONTACT_COPY = {
  heading: "Have a project or an interesting problem to discuss?",
  subtext:
    "I'm always open to connecting with people working on interesting engineering problems.",
};
