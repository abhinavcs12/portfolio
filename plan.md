# Portfolio Implementation Plan — Abhinav Singh Kushwaha

## Design & Interaction References
- **Bhagavan** (`https://www.thenameisbhagavan.in/`) — Engineering identity & technical depth
- **Swaraj** (`https://portfolio-25-phi.vercel.app/`) — Creative storytelling, poster typography, hover previews
- **Paco Coursey** (`https://paco.me/`) — Minimal navigation, natural reading flow
- **Rauno Freiberg** (`https://rauno.me/`) — Experimental interactions & micro-details
- **Kiran Naragund** (`https://kirannaragund.com/`) — Cinematic animations, multi-theme system, custom SVGs, route transitions, responsive behaviour

## Core Architecture & Features
1. **Theme System:** Midnight Navy & Teal palette (`#071B2B`, `#167D8D`, `#B9E4E8`, `#EEEEEE`) + theme-aware SVGs + temp random palette explorer.
2. **Animated Navigation & Routing:** React Router with smooth route transitions, route-specific transition messages, animated active nav indicators, and keyboard accessibility.
3. **Custom Cursor (Desktop-Only):** Subtle cursor follower with `data-cursor-label` pills, disabled on touch devices, respects `prefers-reduced-motion`.
4. **Interactive SVG System:** Custom animated SVGs for Production RAG, Vehicle Toll Counting & Surveillance Threat, Autonomous Driving (MotionPath + Lidar), and Bio-Acoustic Emotion Classification.
5. **Ambient Audio Toggle:** Optional soothing background music button (off by default, user-controlled play/pause).

## Current Milestone: Git & Vercel Preview Deployment
- [ ] Initialize Git repository, add `.gitignore` and `vercel.json` (SPA routing)
- [ ] Push to GitHub (`abhinavcs12`) and deploy current version to Vercel for mobile/cross-device testing

## Next Phase: General AI Engineer Re-Balance & Story Pages
- [ ] **Hero Right Panel (General AI Systems):** Expand `System Communication Trace` to cover **AI Agents & Tool Use**, **Eval Harnesses**, **Multi-Modal Pipelines**, and **Backend & Data Infrastructure** (remove Dealer360-only focus from Hero).
- [ ] **Chapter 01 ("How I Build Scalable AI Systems"):** Replace Dealer360-only walkthrough with a general, non-cliché systems architecture walkthrough covering **Evals**, **Performance Metrics & Caching**, **Guardrails & Access Control**, and **Scalable Data Pipelines**.
- [ ] **Clickable Project Story Pages (`/projects/:id`):** Make all 4 projects clickable, opening dedicated story-driven pages structured around **Story**, **Need / Why It Mattered**, **Engineering & Architecture**, and **Impact**.
- [ ] **Ambient Audio Button:** Add a subtle, user-toggled soothing background audio control in the UI.
- [ ] **Quality & Polish:** Desktop & mobile validation, SEO metadata, and final palette lock.
