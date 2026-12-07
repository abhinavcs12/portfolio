# Full Website Content — Abhinav Singh Kushwaha Portfolio

---

## 0. Boot Preloader (`BootPreloader.tsx`)
- **Sequence (~2s):** `नमस्ते` → `Hello` → `Bonjour` → `Hola` → `こんにちは` → `Namaste`

---

## 1. Navigation Bar (`Navbar.tsx`)
- **Left Indicator:** `Portfolio '26`
- **Links:** `Home` · `About` · `Projects` · `Experience` · `Contact`
- **Action Buttons:** `Resume` (downloads `Abhinav_Singh_Kushwaha_Resume.pdf`) · `Sound Off / Sound On`

---

## 2. Homepage — Hero Section (`HomePage.tsx` & `EngineeringVisuals.tsx`)
- **Top Identity Label:** `AI Engineer · Backend Developer · India`
- **Top Right Prompt:** `SCROLL TO READ THE STORY ↓`
- **Sarcastic Margin Note:** `// not just an API wrapper, I promise`
- **Main Headline:** `Hi, I'm Abhinav. I build AI systems and backend software.`
- **Subheadline:** `I work on the engineering behind AI applications — from retrieval and LLM workflows to APIs, data pipelines, and the systems that support them.`
- **Buttons:** `Explore My Work` · `Get in Touch` · `GitHub` · `LinkedIn`

### Hero Right Panel — System Communication Trace
- **Footer Note:** `// 0% magic, just clean interfaces talking nicely`
- **01. AI Agents:** `"Plan multi-step task, invoke tools & verify state"`
  - `Planner` (`LANGGRAPH`) — Decomposes goal into bounded sub-tasks
  - `Tools` (`SCHEMA CALL`) — Executes typed API & retrieval actions
  - `Guardrail` (`AST / RBAC`) — Validates permissions & output structure
  - `Memory` (`STATE SYNC`) — Persists execution trace & context
  - **Response:** `Deterministic agent execution with verified state`
- **02. Eval Harness:** `"Run regression suite across prompts & model tiers"`
  - `Harness` (`GOLDEN SET`) — Replays benchmark inputs across versions
  - `Router` (`MODEL TIER`) — Compares fast vs. reasoning model cost
  - `Metrics` (`P95 / PASS@K`) — Measures latency, faithfulness & drift
  - `Gate` (`CI / CD`) — Blocks release if quality regresses
  - **Response:** `Quantified quality, latency & token-cost baseline`
- **03. Multi-Modal:** `"Analyze live video streams, audio & text together"`
  - `Ingest` (`FASTAPI`) — Streams frames, audio buffers & metadata
  - `Vision/FFT` (`INFERENCE`) — Extracts bounding boxes & spectral features
  - `Vector DB` (`QDRANT`) — Matches embeddings against domain context
  - `Alert/API` (`REAL-TIME`) — Triggers structured events & responses
  - **Response:** `Unified inference across vision, audio & language`
- **04. Data & Infra:** `"Keep analytics fresh & queries sub-second"`
  - `Airflow` (`ETL SYNC`) — Incremental watermark loads from sources
  - `Redis` (`CACHE HIT`) — Serves frequent workloads in milliseconds
  - `Elastic` (`INDEXING`) — Executes high-throughput aggregations
  - `Telemetry` (`OBSERVE`) — Tracks error budgets & throughput
  - **Response:** `Resilient data backbone supporting AI workloads`

---

## 3. Draggable Skills Marquee (`DraggableMarquee.tsx`)
- **Items:** `RAG Systems · LangChain · LangGraph · LLM Orchestration · Agentic Workflows · Semantic Search · Python · FastAPI · Django REST · Elasticsearch · Qdrant · PostgreSQL · Redis · AWS Bedrock · Docker · Apache Airflow · PyTorch · Scikit-learn · Computer Vision · CI/CD`
- **Note Below Marquee:** `I swear you can move it !! 👆`

---

## 4. Chapter 01 — How I Build Scalable AI Systems (`HomePage.tsx`)
- **Section Label:** `01 / How I Build Scalable AI Systems`
- **Heading:** `From evals and guardrails to predictable production latency.`
- **Margin Note:** `// because "it worked on my laptop" doesn't scale`
- **Step 01 / API & Multi-Modal Entry:** `Clean service boundaries before inference.` — Whether handling text queries, tool-calling agents, or video/audio streams, requests enter through typed FastAPI gateways with authentication, rate limiting, and schema validation.
- **Step 02 / Retrieval, Memory & Caching:** `Ground the model and cut redundant latency.` — Redis handles fast-path caching for repeated workloads while vector stores (Qdrant) and structured indexes retrieve only the exact context needed—keeping token usage and p95 latency predictable.
- **Step 03 / Agents, Guardrails & Evals:** `Explicit validation and continuous eval harnesses.` — Model outputs are never trusted blindly. Structured outputs pass through deterministic AST/schema checks, role-based access control, and offline eval harnesses measuring accuracy, hallucination rate, and cost per request.
- **Step 04 / Data Pipelines & Observability:** `Systems stay accurate when data stays fresh.` — Automated ETL workflows (Apache Airflow) sync upstream operational data into analytics engines (Elasticsearch, PostgreSQL), paired with latency/error telemetry so regressions are caught early.

---

## 5. Chapter 02 — Selected Projects (`HomePage.tsx`, `ProjectsPage.tsx`, `ProjectDetailPage.tsx`)
- **Section Label:** `02 / Selected Projects`
- **Heading:** `Selected Projects`
- **Margin Note:** `// things that survived past a weekend idea`

### 01 · Dealer360 — Natural Language Analytics (`Enterprise AI · RAG · Analytics`)
- **Summary:** Worked on a natural-language analytics system that helps dealership teams explore business data through conversational queries. The system uses retrieval and LLM-based query generation to translate user questions into Elasticsearch queries.
- **The Story:** Business teams across regional dealerships needed answers from operational metrics without waiting days for manual SQL or dashboard requests.
- **Why It Was Needed:** Traditional BI dashboards couldn't anticipate ad-hoc questions, while letting an LLM write raw database queries directly posed serious security and accuracy risks.
- **Engineering & Architecture:**
  - Indexed business metric definitions and schema context inside Qdrant for semantic retrieval.
  - Orchestrated prompt context and model routing via LangChain and AWS Bedrock.
  - Built deterministic query validation and role-based access enforcement before executing anything on Elasticsearch.
  - Added Redis caching and Airflow-driven incremental data syncs to keep query latency low and metrics current.
- **Impact:** Turned multi-day manual reporting requests into self-service conversational analytics with strict access boundaries.
- **Stack:** `Python, FastAPI, LangChain, AWS Bedrock, Qdrant, Elasticsearch, Redis`

### 02 · Vehicle Classification & Threat Detection (`IBM Internship · Computer Vision`)
- **Summary:** Worked on computer vision applications for vehicle classification and indoor security monitoring. The vehicle classification component identified vehicle categories from traffic footage. A separate module focused on detecting potential security threats indoors.
- **The Story:** During my internship at IBM, I worked on two distinct real-world computer vision systems operating on live video streams.
- **Why It Was Needed:** Highway toll systems needed automated vehicle categorization (LMV, SMV, Mid-Truck) for accurate counting and pricing, while indoor facilities needed proactive detection of security threats rather than passive recording.
- **Engineering & Architecture:**
  - Built a traffic-stream classification pipeline to distinguish vehicle classes reliably across varying lighting and frame angles.
  - Developed an independent indoor surveillance inference module focused on identifying weapon threats and triggering automated alerts.
- **Impact:** Demonstrated how focused vision pipelines can automate both operational toll classification and real-time security alerting.
- **Stack:** `Python, Computer Vision, Machine Learning`

### 03 · Autonomous Driving Simulation (`Academic Project · Unity & ML`)
- **Summary:** Developed a self-driving car simulation in Unity. The project explored autonomous navigation, pathfinding, and collision avoidance in a simulated environment.
- **The Story:** As my B.Tech capstone project, I wanted to understand how embodied agents perceive an environment and make steering decisions in real time.
- **Why It Was Needed:** Testing navigation algorithms safely requires a controllable physics environment where sensor inputs, obstacles, and reward signals can be iterated rapidly.
- **Engineering & Architecture:**
  - Constructed multi-obstacle driving courses inside Unity Engine with simulated physics.
  - Equipped the vehicle agent with directional raycast sensors to perceive surrounding obstacles and train collision-free pathfinding.
- **Impact:** Gained hands-on experience connecting spatial sensor feedback to continuous ML control loops.
- **Stack:** `Unity, Machine Learning`

### 04 · Bio-Acoustic Emotion Detection (`Audio ML · Signal Processing`)
- **Summary:** Explored emotion recognition from audio across humans and different animal species. The project used audio feature extraction to study vocal patterns without relying on spoken language.
- **The Story:** Most speech emotion models depend on transcribed words. I wanted to explore whether raw acoustic physics alone carries enough signal to classify emotional states across species.
- **Why It Was Needed:** Removing linguistic dependence allows emotion analysis to work across languages—and even across non-human vocalizations like dogs, cats, and birds.
- **Engineering & Architecture:**
  - Processed raw audio waveforms using Librosa and Fast Fourier Transform (FFT) to extract spectral and frequency-domain features.
  - Trained Scikit-learn classifiers on those acoustic signatures to distinguish emotional states purely from sound.
- **Impact:** Validated that frequency-domain feature extraction can capture emotional cues independently of spoken language.
- **Stack:** `Python, Librosa, Scikit-learn, FFT`

---

## 6. Chapter 03 — The Evolution & Philosophy (`HomePage.tsx` & `ExperiencePage.tsx`)
- **Section Label:** `03 / The Evolution`
- **Heading:** `From fundamentals to production.`
- **Tata Technologies** — `AI Engineer` (`Mumbai, India` · `Dec 2024 – Present`): Work across AI applications, backend services, and data infrastructure. Recent work includes RAG systems, LLM orchestration, FastAPI services, and data pipelines using Airflow and Elasticsearch.
- **IBM** — `AI & Computer Vision Intern` (`Remote` · `Jan 2024 – Jun 2024`): Worked on computer vision applications for vehicle classification and indoor security threat detection.
- **UPES** — `B.Tech, Computer Science — AI & ML` (`Dehradun, India` · `Jul 2020 – Jul 2024`): Computer Science with specialization in Artificial Intelligence & Machine Learning.
- **Engineering Philosophy:** `"I care about how a system works, not just whether a demo works. I prefer explicit validation, controlled access, predictable behaviour, and architecture that can be maintained as requirements change."`
- **Margin Note:** `// learned after debugging one too many silent 200 OKs`

---

## 7. About Page (`AboutPage.tsx`)
- **Heading:** `A little about me.`
- **Paragraph 1:** `I'm Abhinav, an AI Engineer working across backend development, Generative AI, and data systems.`
- **Paragraph 2:** `Most of my work involves taking a problem beyond the prototype stage. That means understanding the data, designing the backend, choosing the right approach, and making sure the system behaves reliably once it is in use.`
- **Paragraph 3:** `I've worked on RAG applications, LLM orchestration, semantic retrieval, FastAPI services, ETL pipelines, and enterprise analytics. I enjoy working across these layers because the interesting engineering problems often sit between them.`
- **Personal Interests:** `Currently exploring AI system design, backend architecture, and practical applications of LLMs.`

---

## 8. Contact Section (`HomePage.tsx` & `ContactPage.tsx`)
- **Section Label:** `04 / Get In Touch`
- **Heading:** `Have a project or an interesting problem to discuss?`
- **Subtext:** `I'm always open to connecting with people working on interesting engineering problems.`
- **Margin Note:** `// no automated AI SDR will reply — just me`
- **Links:** `abhinavkushwaha.610@gmail.com` · `https://www.linkedin.com/in/abhinavkushwaha610/` · `https://github.com/abhinavcs12`
