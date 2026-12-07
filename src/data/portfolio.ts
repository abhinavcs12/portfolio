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
    "I work on the unglamorous parts of AI apps: retrieval, LLM orchestration, FastAPI services, and the data pipelines that keep them from breaking.",
  about: [
    "I'm Abhinav. Most of my work sits between Generative AI, backend services, and data infrastructure, because that's where things usually break.",
    "Getting a demo to work in a notebook takes an afternoon; getting it to behave reliably for a thousand real users takes actual engineering. That means cleaning up the upstream data, locking down access control, cutting token costs when queries spike, and writing validation so the model can't do something stupid in production.",
  ],
  philosophy:
    "I care about whether a system holds up under real traffic, not whether a demo looks slick. Give me explicit validation, strict access control, and predictable latency over magic.",
  education: {
    degree: "B.Tech, Computer Science (AI & ML)",
    institution: "University of Petroleum and Energy Studies (UPES), Dehradun",
    period: "2020 – 2024",
  },
  interests:
    "Right now I'm spending time on AI system design, backend architecture, and practical eval harnesses.",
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
      "Text queries, tool-calling agents, and video or audio streams all hit a typed FastAPI gateway first. Auth, rate limits, and schema checks happen there before anything touches a model.",
    layerTag: "Gateway & Routing",
  },
  {
    id: 1,
    label: "02 / Retrieval, Memory & Caching",
    title: "Ground the model and cut redundant latency.",
    description:
      "Redis catches repeat queries in milliseconds. On a miss, Qdrant pulls only the exact schema or context needed so prompts stay small and p95 latency stays predictable.",
    layerTag: "Context & Performance",
  },
  {
    id: 2,
    label: "03 / Agents, Guardrails & Evals",
    title: "Explicit validation and continuous eval harnesses.",
    description:
      "I don't trust raw model output. Structured responses go through AST or schema checks, role-based access control, and offline evals tracking accuracy, drift, and cost per request.",
    layerTag: "Evals & Guardrails",
  },
  {
    id: 3,
    label: "04 / Data Pipelines & Observability",
    title: "Systems stay accurate when data stays fresh.",
    description:
      "Automated Airflow ETL jobs sync upstream operational tables into Elasticsearch and PostgreSQL, paired with latency and error telemetry so regressions show up early.",
    layerTag: "Data & Telemetry",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "dealer360",
    number: "01",
    title: "Dealer360: Natural Language Analytics",
    subtitle: "Enterprise AI · RAG · Analytics",
    summary:
      "A conversational analytics system for dealership teams. It retrieves metric definitions from Qdrant, generates Elasticsearch DSL via AWS Bedrock, and enforces strict role-based access before running anything.",
    highlights: [
      "Semantic retrieval over 250+ KPI definitions in Qdrant.",
      "Model routing between Claude-3-Sonnet and Opus to cut token cost.",
      "AST query validation with 7-level organizational RBAC.",
      "Redis caching and Airflow incremental ETL from Salesforce CRM.",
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
        "Regional dealership teams were waiting 2 to 3 days for manual metric requests whenever they needed a number that wasn't on a static dashboard.",
      need:
        "Static BI couldn't cover ad-hoc questions, yet letting an LLM fire raw queries straight at Elasticsearch is a security and accuracy nightmare.",
      responsibility:
        "I owned the RAG backend, Qdrant schema indexing, FastAPI service layer, AST query validator, 7-level RBAC enforcement, Redis caching, and Airflow ETL optimization.",
      challenges:
        "Keeping latency and token costs down across 250+ dynamic KPIs while guaranteeing a user in one region could never query another region's data.",
      architecture: [
        "Indexed 250+ metric definitions and schema context in Qdrant for semantic retrieval.",
        "Built a model router in LangChain and AWS Bedrock: Claude-3-Sonnet for simple lookups, Claude-3-Opus for complex multi-step analysis.",
        "Wrote an AST-based query validator that inspects generated Elasticsearch DSL and injects 7-level RBAC filters before execution.",
        "Added Redis caching for repeat queries and automated Airflow watermark-based ETL loads from Salesforce CRM.",
      ],
      impact:
        "Replaced 2 to 3 day manual reporting workflows; reached 1,000+ users, 500+ daily queries, 85% self-service adoption in 4 months, and a 40% drop in average token cost.",
    },
  },
  {
    id: "vehicle-threat-detection",
    number: "02",
    title: "Vehicle Classification & Threat Detection",
    subtitle: "IBM Internship · Computer Vision",
    summary:
      "Two separate computer vision systems built during my IBM internship: one classifies traffic streams (LMV, SMV, Mid-Trucks) for toll counting, and the other flags indoor security threats with automated alerts.",
    highlights: [
      "Traffic-stream classification across LMV, SMV, and Mid-Trucks.",
      "Indoor security module detecting crowd violence and weapons.",
    ],
    stack: ["Python", "Computer Vision", "Machine Learning"],
    story: {
      origin:
        "During my internship at IBM, I built two independent vision pipelines working on live camera feeds.",
      need:
        "Toll systems needed automated vehicle categorization for counting and pricing, while indoor security teams needed active alerts for threats instead of passive footage.",
      responsibility:
        "Developed both the traffic-stream vehicle classification model and the indoor threat detection module with automated alerting.",
      challenges:
        "Keeping classification steady across changing lighting and camera angles while avoiding false alarms in crowded indoor frames.",
      architecture: [
        "Trained a traffic-stream classifier distinguishing LMV, SMV, and Mid-Trucks from live video.",
        "Built a separate indoor surveillance module that flags crowd violence or weapon threats and fires automated alerts.",
      ],
      impact:
        "Hit 92% classification accuracy on traffic streams and delivered a working indoor threat alerting pipeline.",
    },
  },
  {
    id: "autonomous-driving",
    number: "03",
    title: "Autonomous Driving Simulation",
    subtitle: "Capstone · Unity & ML",
    summary:
      "A self-driving car simulation in Unity. The agent reads surrounding obstacles through directional raycast sensors and learns collision-free pathfinding in a physics environment.",
    highlights: [
      "Autonomous navigation across multi-obstacle courses.",
      "Raycast sensor perception and collision avoidance.",
    ],
    stack: ["Unity", "Machine Learning"],
    story: {
      origin:
        "For my B.Tech capstone, I wanted to see how an agent learns to steer from raw spatial sensor feedback rather than hardcoded rules.",
      need:
        "Testing pathfinding and collision avoidance safely requires a physics sandbox where you can iterate on obstacles and reward signals fast.",
      responsibility:
        "Built the Unity courses, wired the directional raycast sensors, and tuned the ML training loop.",
      challenges:
        "Stop-and-go oscillations near tight corners; tuning the sensor range and reward penalties took most of the iteration time.",
      architecture: [
        "Constructed multi-obstacle driving courses in Unity Engine with simulated physics.",
        "Attached directional raycast sensors to the vehicle so the ML model could steer around obstacles in real time.",
      ],
      impact:
        "Got the agent navigating complex simulated courses reliably without clipping obstacles.",
    },
  },
  {
    id: "bio-acoustic-emotion",
    number: "04",
    title: "Bio-Acoustic Emotion Detection",
    subtitle: "Audio ML · Signal Processing",
    summary:
      "Emotion classification purely from raw audio across humans, dogs, cats, and birds. Uses Librosa and FFT spectral features so it doesn't depend on spoken words.",
    highlights: [
      "Cross-species vocal analysis (humans, dogs, cats, birds).",
      "FFT spectral feature extraction with Scikit-learn.",
    ],
    stack: ["Python", "Librosa", "Scikit-learn", "FFT"],
    story: {
      origin:
        "Most emotion models cheat by transcribing speech first. I wanted to test whether raw acoustic physics alone carries enough signal to classify emotional states.",
      need:
        "Dropping language dependence lets the same pipeline work across languages, and even across non-human vocalizations.",
      responsibility:
        "Built the audio preprocessing, FFT feature extraction, and Scikit-learn KNN classification pipeline in Python.",
      challenges:
        "Humans, dogs, cats, and birds sit in completely different frequency bands, so normalizing spectral features without losing signal was tricky.",
      architecture: [
        "Extracted spectral and frequency-domain features from raw audio using Librosa and Fast Fourier Transform (FFT).",
        "Trained KNN classifiers in Scikit-learn on those acoustic signatures.",
      ],
      impact:
        "Showed that frequency-domain features alone can separate emotional states across four species without any text.",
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
      "Building production AI systems, RAG pipelines, LLM orchestration, FastAPI backends, and Airflow/Elasticsearch data infrastructure.",
  },
  {
    organization: "IBM",
    role: "AI & Computer Vision Intern",
    location: "Remote",
    period: "Jan 2024 – Jun 2024",
    focus:
      "Built computer vision models for traffic vehicle classification and indoor security threat detection.",
  },
  {
    organization: "UPES",
    role: "B.Tech, Computer Science (AI & ML)",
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
    "I'm always open to talking with people building real systems.",
};
