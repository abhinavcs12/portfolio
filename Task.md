# Project Brief: Abhinav Singh Kushwaha — Personal Portfolio Website

## 1. Project Overview

Build a modern, creative, interactive personal portfolio website for **Abhinav Singh Kushwaha**, an AI Engineer and Backend Developer.

This must be a personal portfolio, NOT a SaaS landing page, product website, agency website, or generic developer template.

The website should communicate:
- Who I am.
- What I do as an engineer.
- How I approach technical problems.
- What I have built.
- My professional journey.
- My technical interests and experiments.

The goal is to create a distinctive personal identity through typography, layout, interaction, storytelling, and technical depth.

The website must feel personal, sophisticated, creative, and technically interesting.

## 2. Design References

Study these websites before starting implementation.

### Reference 1: Bhagavan
https://www.thenameisbhagavan.in/

What to take from this reference:
- Strong personal engineering identity.
- Creative presentation of technical work.
- Detailed project storytelling.
- A portfolio that communicates engineering ability.
- Clear separation between personal identity and project details.

### Reference 2: Swaraj
https://portfolio-25-phi.vercel.app/

What to take from this reference:
- Creative visual presentation.
- Immersive website experience.
- Smooth page transitions.
- Strong typography.
- Interactive elements.
- Engaging project presentation.

### Reference 3: Paco Coursey
https://paco.me/

What to take from this reference:
- Personal website philosophy.
- Minimal navigation.
- Strong typography.
- Natural reading flow.
- Less visual clutter.

### Reference 4: Rauno Freiberg
https://rauno.me/

What to take from this reference:
- Experimental interactions.
- Attention to small details.
- Unique visual identity.
- Creative use of motion and typography.

Important: Do not copy these websites. Combine their design principles to create an original portfolio.

## 3. Overall Design Direction

The chosen direction is:

**Creative Engineering Portfolio — Expressive Light with Immersive Dark Mode.**

The default theme should be light.

### Colour palette

Use a warm, restrained palette.

| Element | Colour |
|---|---|
| Main background | Warm ivory #F3F0E9 |
| Primary text | Charcoal #252923 |
| Accent | Muted sage #84917A |
| Secondary background | #E9E6DC |
| Borders | #D8D5CC |
| Dark background | #20251F |
| Dark surface | #2A312A |
| Dark text | #F3F0E9 |

Use sage sparingly.

Avoid bright neon colours, excessive gradients, and unnecessary glassmorphism.

### Typography

Use a combination of editorial serif and modern sans-serif typography.

Suggested fonts:
- Headings: Cormorant Garamond or DM Serif Display.
- Body: Inter or Manrope.
- Small technical labels: IBM Plex Mono.

Typography should be a major part of the visual identity.

Use:
- Large expressive headings.
- Italic emphasis for selected words.
- Comfortable line spacing.
- Clear visual hierarchy.
- Restrained uppercase labels.

### Visual identity

The design should include:
- Asymmetric compositions.
- Generous whitespace.
- Layered imagery where relevant.
- Subtle handwritten annotations.
- Thin borders and understated dividers.
- Abstract visuals related to engineering and data.
- Smooth transitions.

Do not use generic stock photos of people, offices, laptops, or robots.

Do not use decorative illustrations merely to fill empty space.

No profile photograph is required.

## 4. Website Structure

Build the following pages and sections.

### A. Homepage

This is the most important page.

It should introduce me immediately.

Hero content:

Name:
Abhinav Singh Kushwaha

Professional identity:
AI Engineer · Backend Developer · India

Main headline:

"Hi, I'm Abhinav."

Supporting headline:

"I build AI systems, backend services and data infrastructure — and enjoy turning complex ideas into reliable, real-world products."

Include:
- Explore my work.
- About me.
- Download resume.
- LinkedIn.
- GitHub.
- Email.

The hero should have a distinctive visual composition.

Use oversized typography and subtle animated elements.

Avoid a conventional two-column SaaS hero with a large illustration on the right.

The first screen should feel personal and memorable.

### B. About Page

Heading:

"A little about me."

Content:

"I'm Abhinav, an AI Engineer focused on building practical, production-grade AI systems.

My work sits at the intersection of Generative AI, backend engineering and data infrastructure.

I enjoy working on problems that require more than simply integrating an API. I like understanding the underlying systems, designing reliable architectures, improving performance and making complex technology useful in real-world applications.

My experience includes production RAG systems, LLM orchestration, semantic retrieval, backend APIs, data pipelines and enterprise analytics."

Include:
- Professional background.
- Engineering philosophy.
- Technical interests.
- Education.
- Personal interests.

Do not invent hobbies or personal details. Keep the personal interests section editable until I provide more information.

### C. Selected Projects

This section should feel like a creative engineering portfolio.

Do not use a generic grid of identical product cards.

Use a mixture of:
- Large featured project presentations.
- Compact project listings.
- Interactive previews.
- Dedicated case-study pages.

Projects:

#### Project 01: Dealer360 — Natural Language Analytics

This is the flagship project.

Description:

Built an enterprise RAG-based analytics chatbot that allows dealership teams to query business metrics using natural language.

Technology:
- Python
- FastAPI
- LangChain
- AWS Bedrock
- Claude
- Qdrant
- Elasticsearch
- Redis

Key engineering details:
- Qdrant vector database containing 250+ metric definitions.
- Semantic retrieval over KPI schemas.
- LLM-generated Elasticsearch DSL.
- AST-based query validation.
- Multi-tenant RBAC across seven organizational levels.
- Redis caching.
- Model routing for inference optimization.
- Automated data pipelines.

Reported outcomes:
- 1,000+ users.
- 250+ KPIs.
- 85% self-service adoption within four months.
- 40% reduction in average token cost.
- 500+ daily queries.

Create a dedicated case-study page.

Case-study structure:
1. Project overview.
2. Problem statement.
3. System architecture.
4. Retrieval pipeline.
5. LLM orchestration.
6. Query generation and validation.
7. Security and RBAC.
8. Performance optimization.
9. Results and impact.
10. Engineering learnings.

Include an interactive architecture diagram.

Architecture should represent the actual system:

User Query → FastAPI Backend → Qdrant Semantic Retrieval → LLM via AWS Bedrock → Elasticsearch DSL Generation → AST Validation and RBAC → Elasticsearch → Natural Language Response.

Represent Redis caching as an optimization layer.

Do not invent components or claim that every request follows an identical execution path.

#### Project 02: Vehicle Classification and Threat Detection

Experience: IBM Internship.

Description:

Developed computer vision models for vehicle classification from traffic streams.

Vehicle categories included:
- LMV
- SMV
- Mid-Trucks

Reported classification accuracy: 92%.

Also developed an indoor security threat detection module with automated alerting.

Technologies:
- Python
- Computer Vision
- Machine Learning

Create a case-study page explaining the problem, approach, model pipeline and results.

Do not invent model architecture or evaluation details.

#### Project 03: Autonomous Driving Simulation

Description:

Developed a self-driving car simulation using Unity and machine learning.

Focus:
- Autonomous navigation.
- Collision avoidance.
- Pathfinding.
- Simulated environments.

Technologies:
- Unity
- Machine Learning

#### Project 04: Bio-Acoustic Emotion Detection

Description:

Built an audio emotion recognition system for humans and animals.

Supported categories:
- Humans
- Dogs
- Cats
- Birds

Technologies:
- Python
- Librosa
- Scikit-learn
- FFT
- Audio feature extraction

The system explored emotion classification without dependence on linguistic content.

Create a dedicated project page.

### D. Experience

Present experience as a visual timeline.

Tata Technologies:
- Role: AI Engineer.
- Location: Mumbai, India.
- Period: December 2024 – Present.
- Focus: Production AI systems, RAG, LLM orchestration, backend engineering and data infrastructure.

IBM:
- Role: AI and Computer Vision Intern.
- Period: January 2024 – June 2024.
- Focus: Vehicle classification and security threat detection.

UPES:
- Degree: B.Tech in Computer Science, specialization in AI/ML.
- Period: July 2020 – July 2024.
- CGPA: 7.8/10.

### E. Technical Toolkit

Avoid excessive technology logos.

Present technologies in a clean, interactive format.

AI and Generative AI:
- RAG
- LangChain
- LangGraph
- LLM Orchestration
- Agentic Workflows
- Semantic Search
- Embeddings
- Prompt Engineering

Backend:
- Python
- FastAPI
- Django REST Framework

Data and Databases:
- Elasticsearch
- PostgreSQL
- Redis
- Qdrant

Cloud and Infrastructure:
- AWS Bedrock
- AWS EC2
- AWS S3
- Docker
- Apache Airflow
- CI/CD

Machine Learning:
- PyTorch
- Scikit-learn
- Computer Vision
- NLP

### F. Achievements

Include:

1. Ranked Top 10 in Hackathon 6.0.
2. Developed UPES Sensei, a peer-support web platform during COVID-19.
3. Built a face recognition application in Python under GUVI Geek Networks mentorship at IITM Research Park.

Keep this section understated.

### G. Notes and Experiments

Create an optional section for technical writing and experiments.

Potential categories:
- LLM Engineering.
- RAG Architecture.
- Backend Development.
- AI Experiments.
- Engineering Learnings.

Initially, use an empty-state design or sample content clearly marked as draft.

Do not fabricate published articles or technical achievements.

Make it easy to add Markdown-based articles later.

### H. Contact

Use a personal closing statement.

Suggested content:

"Have something interesting in mind?"

"Let's connect and build something useful."

Include:
- Email: abhinavkushwaha.610@gmail.com
- LinkedIn: https://www.linkedin.com/in/abhinavkushwaha610/
- GitHub: Add my GitHub profile URL after confirmation.
- Resume download.

## 5. Interactions and Animations

Animation intensity: Moderate.

Use Framer Motion or Motion for React.

Required interactions:

1. Smooth page transitions.
2. Scroll-based text reveals.
3. Subtle heading animations.
4. Interactive project previews.
5. Animated project architecture diagrams.
6. Smooth hover transitions.
7. Theme toggle.
8. Mobile navigation.
9. Active section navigation indicator.
10. Smooth scrolling.

Animations must not interfere with readability.

Respect reduced-motion accessibility settings.

Avoid:
- Excessive parallax.
- Constant floating objects.
- Heavy 3D scenes.
- Unnecessary loading screens.
- Custom cursors that interfere with normal interaction.

A custom cursor is optional. Use it only if it improves the experience.

## 6. Light and Dark Mode

Light mode:
- Warm ivory background.
- Charcoal text.
- Muted sage accents.

Dark mode:
- Deep charcoal background.
- Soft ivory text.
- Muted sage accents.

Add a small theme toggle in the navigation.

Requirements:
- Light mode is the default.
- Allow manual switching.
- Persist the visitor's preference.
- Respect system preference when no saved preference exists.
- Use smooth but subtle theme transitions.

## 7. Technical Stack

Use:

Frontend:
- React
- Vite
- TypeScript
- Tailwind CSS

Animation:
- Framer Motion or Motion for React.

Icons:
- Lucide React.

Diagrams:
- React Flow or custom SVG for architecture diagrams.

Routing:
- React Router.

Deployment:
- Vercel.

The portfolio is primarily static.

Do not build a backend unless a specific feature requires one.

Use a data-driven structure for projects, experience, skills and articles.

Keep content separate from UI components.

## 8. Responsive Design

The website must work on:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

Mobile requirements:
- Single-column content.
- Responsive typography.
- Simple navigation menu.
- Touch-friendly interactions.
- Optimised project imagery.
- No horizontal overflow.
- Simplified animations where needed.

Do not treat mobile as a reduced desktop layout. Design the mobile experience deliberately.

## 9. Performance and SEO

Requirements:
- Optimise images.
- Lazy-load non-critical imagery.
- Avoid unnecessary dependencies.
- Keep animations performant.
- Use semantic HTML.
- Add metadata and Open Graph tags.
- Add a favicon.
- Include sitemap and robots.txt.
- Provide descriptive page titles.
- Use accessible colour contrast.
- Ensure keyboard navigation works.

Target a strong Lighthouse score.

## 10. Important Design Restrictions

These restrictions are critical.

DO NOT create:
- A SaaS landing page.
- A corporate consulting website.
- A generic developer portfolio template.
- A dashboard-style homepage.
- A grid of identical feature cards.
- A hero section with generic AI illustrations.
- Excessive gradients or glassmorphism.
- Excessive animated objects.
- Fake testimonials.
- Fake statistics.
- Invented personal interests.
- Fabricated project details.

The portfolio must feel like a real engineer's personal website.

Personal identity comes first.

Engineering work comes second.

Technical depth appears inside the project case studies.

## 11. Development Workflow

Do not immediately generate the entire application in one pass.

Follow these stages:

### Stage 1: Reference analysis
Study the four reference websites.

Identify the layout, typography, interaction and navigation patterns worth adapting.

### Stage 2: Design system
Create:
- Colour tokens.
- Typography system.
- Spacing system.
- Component styles.
- Light and dark themes.
- Responsive breakpoints.

### Stage 3: Homepage
Build the homepage first.

Review the desktop and mobile versions.

Do not continue until the homepage matches the intended creative direction.

### Stage 4: Inner pages
Build:
- About.
- Projects.
- Individual project case studies.
- Experience.
- Notes.
- Contact.

### Stage 5: Interaction
Implement animations, navigation, theme switching and interactive architecture diagrams.

### Stage 6: Quality checks
Check:
- Responsive layouts.
- Accessibility.
- Navigation.
- Broken links.
- Theme persistence.
- Animation performance.
- SEO.
- Build errors.

### Stage 7: Deployment
Prepare the project for free Vercel deployment.

Include a README with local setup and deployment instructions.

## 12. Final Creative Direction

The final website should feel like a combination of:

- The engineering identity and technical depth of Bhagavan.
- The creative storytelling and interactions of Swaraj.
- The simplicity of Paco Coursey.
- The experimental details of Rauno Freiberg.

However, it must have its own identity.

I want visitors to remember the person, not just the projects.

**Final design principle:**

"An engineer's personal space — where ideas, experiments, engineering and personality come together."

Start by analysing the references and proposing the design system. Then build the homepage before implementing the remaining pages.