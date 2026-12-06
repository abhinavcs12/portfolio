export interface ProjectItem {
  id: "dealer360" | "vehicle-threat-detection" | "autonomous-driving" | "bio-acoustic-emotion";
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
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
    "I work on the engineering behind AI applications — from retrieval and LLM workflows to APIs, data pipelines, and the systems that support them.",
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

export const DEALER360_WALKTHROUGH: WalkthroughStep[] = [
  {
    id: 0,
    label: "01 / Entry & Gateway",
    title: "From conversational question to structured intent.",
    description:
      "Dealership teams ask business questions in plain language. Requests enter through a FastAPI gateway that handles authentication, rate limiting, and session context before touching any downstream AI service.",
    layerTag: "Edge & API",
  },
  {
    id: 1,
    label: "02 / Retrieval & Cache",
    title: "Semantic context before generation.",
    description:
      "A Redis fast-path checks for recent identical queries. On a miss, LangChain routes the request and Qdrant retrieves the exact business metric definitions and schema context needed to ground the model.",
    layerTag: "Orchestration & Cache",
  },
  {
    id: 2,
    label: "03 / LLM & Guardrails",
    title: "Generated queries, explicitly validated.",
    description:
      "AWS Bedrock translates the grounded context into Elasticsearch DSL. Before execution, an explicit validation layer and role-based access control ensure users only query data their role permits.",
    layerTag: "LLM & Guardrails",
  },
  {
    id: 3,
    label: "04 / Analytics & ETL",
    title: "Reliable data pipelines underneath.",
    description:
      "Validated queries run against Elasticsearch, kept fresh by automated Apache Airflow ETL pipelines syncing from CRM tables. The final numbers are synthesized back into a clear natural-language answer.",
    layerTag: "Analytics & ETL",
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

export const ACHIEVEMENTS = [
  "Ranked among the top 10 teams in Hackathon 6.0 for building UPES Sensei, a peer-support platform during COVID-19.",
  "Built a face recognition application in Python under GUVI Geek Networks mentorship at IIT Madras Research Park.",
];

export const CONTACT_COPY = {
  heading: "Have a project or an interesting problem to discuss?",
  subtext:
    "I'm always open to connecting with people working on interesting engineering problems.",
};
