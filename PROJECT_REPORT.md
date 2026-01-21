# Mandarin Master — Project Report

**Date:** November 24, 2025

**Completion:** 25% complete (work in progress)

---

**1. Executive Summary**

Mandarin Master is a full‑stack web application designed to teach Mandarin Chinese (HSK curriculum) using an AI-powered tutor, interactive lessons with audio, and progress tracking. The backend is implemented in TypeScript with Node.js and Express, and the frontend is a Next.js 14 app (App Router) styled with Tailwind CSS. The project currently stands at approximately **25% completion**: core backend APIs, data models, environment and Docker configuration are in place; the frontend is scaffolded and styling is complete but many interactive components remain to be implemented.


**2. Current Status (25% Complete)**

- Backend: Core services implemented (authentication, models, AI integration, import scripts). Running locally and connected to MongoDB.
- Database: MongoDB running locally; sample HSK-1 lessons imported.
- Frontend: Next.js project configured with Tailwind, fonts, and base pages; interactive lesson components and auth pages require finalization.
- DevOps: `docker-compose.yml` exists and can spin up services; Dockerfiles included for backend and frontend.
- Documentation: README, QUICK_START, and IMPLEMENTATION_STATUS are present.


**3. Completed Deliverables (so far)**

- Backend API with Express and TypeScript
- Mongoose models: User, LessonContent, UserProgress, AILog, QuizResult
- Authentication (JWT, bcrypt) and secure cookie handling
- DeepSeek AI integration (mock mode available)
- TTS and S3/local file storage utilities
- Lesson import script and sample data (`backend/data/sample-lessons.json`)
- Frontend scaffold: Next.js 14, Tailwind, pages and layout
- Docker support and environment templates
- Health checks and basic monitoring endpoints


**4. Technology Stack**

- Backend
  - **Node.js** (v23+) and **TypeScript** — application language and runtime
  - **Express** — REST API framework
  - **ts-node-dev** — dev server with automatic reloads
  - **Mongoose** — MongoDB ODM
  - **bcrypt** — password hashing
  - **jsonwebtoken** — JWT authentication
  - **express-validator**, **express-rate-limit**, **cors**, **morgan** — security and middleware
  - **aws-sdk** (optional) — S3 integration
  - **axios** — HTTP client for external AI APIs

- Frontend
  - **Next.js 14** (App Router) — React framework
  - **React 18** — UI library
  - **TypeScript** — typed front-end code
  - **Tailwind CSS** — utility-first styling
  - **@tanstack/react-query** — server state management
  - **next-intl** — i18n support
  - **js-cookie** — cookie handling for auth tokens

- AI & Media
  - **DeepSeek** (or configurable AI provider) — grammar tutor, practice roleplay, recommendations
  - **Text-to-Speech (TTS)** — provider-agnostic utility (DeepSeek/Google/Azure)
  - **S3 / local storage** — audio and media assets

- Infrastructure & Tools
  - **MongoDB** (local or Atlas) — primary datastore
  - **Docker / docker-compose** — containerization and local dev environment
  - **Jest / Playwright** — planned testing (unit & E2E)
  - **Git** and **GitHub** — source control and hosting


**5. Future Goals & Roadmap**

The roadmap below shows planned milestones and priorities to move the project toward production readiness.

- Short-term (next 2–4 weeks)
  - Complete core frontend components (Navbar, Footer, Auth pages) — Priority: High
  - Implement Lesson Viewer components: `LessonLine`, `AudioPlayer`, `WordModal` — Priority: High
  - Connect frontend to backend APIs and test auth flows end-to-end — Priority: High
  - Add basic unit tests for backend models and auth — Priority: Medium

- Medium-term (1–3 months)
  - Implement AI Grammar Tutor interface and Practice Mode (microphone support optional)
  - Build Dashboard with progress visualization and recommendations
  - Complete quiz system (MCQ, fill-in-the-blank, listen-and-select)
  - Add caching for TTS and audio preloading
  - Set up CI pipeline with tests and linting

- Long-term (3–9 months)
  - Production deployment (Vercel for frontend, Railway/Heroku or container host for backend, MongoDB Atlas)
  - Advanced AI features: pronunciation scoring, conversation analysis, personalized study plans
  - Admin CMS for content creation and lesson management
  - Mobile app (React Native) or PWA enhancements
  - Analytics, leaderboards, gamification, social features


**6. Milestones & KPIs**

- Milestone 1 (0–4 weeks): Frontend core + API integration — Deliverable: auth flows, basic lessons browsing — KPI: login/register + view lesson pages
- Milestone 2 (4–8 weeks): Lesson viewer + audio + AI grammar tutor — KPI: users can complete lessons and ask grammar questions
- Milestone 3 (8–16 weeks): Quizzes, progress tracking, dashboard — KPI: persist user progress, quiz completion rates
- Milestone 4 (3–6 months): Production deployment & monitoring — KPI: system uptime > 99% and CI tests passing


**7. Risks & Mitigations**

- Risk: AI provider cost or rate limits — Mitigation: Keep mock mode and add provider-agnostic adapter to swap providers.
- Risk: Scalability of TTS/audio storage — Mitigation: Use S3 and CDN for media assets; cache frequently used audio.
- Risk: Security (auth tokens, data leaks) — Mitigation: Enforce HTTPS, secure cookies, strong JWT secrets, input validation, rate limiting.
- Risk: Browser mic permissions and audio capture — Mitigation: Design graceful fallback and server-side practice options.


**8. Testing & QA Plan**

- Unit tests: Backend models, auth services, AI client adapters
- Integration tests: API endpoints using Jest + Supertest
- E2E tests: Playwright simulating user flows (register → login → open lesson → play audio)
- Performance tests: Load test TTS and AI endpoints


**9. Deployment & DevOps**

- Local: `docker-compose up -d` to run `frontend`, `backend`, and `mongodb`
- Production: Frontend to **Vercel**, Backend to **Railway/Heroku** or container registry + orchestrator; **MongoDB Atlas** for managed DB
- CI: GitHub Actions pipeline to run lint, tests, and builds before deployment


**10. Recommendations & Next Actions**

- Prioritize frontend implementation for the next sprint to reach 50% completion quickly.
- Add CI with at least unit tests and linting to prevent regressions.
- Replace placeholder AI key with secure secret management and monitor usage/cost.
- Implement sample user flows and create Playwright E2E tests for them.


**11. Files & References**

- Key files: `backend/src/server.ts`, `backend/src/models/*.ts`, `backend/src/routes/*.ts`, `backend/src/scripts/import_lessons.ts`, `frontend/app/layout.tsx`, `frontend/components/*`, `docker-compose.yml`
- Sample data: `backend/data/sample-lessons.json`
- Health check: `http://localhost:5000/health`


---

If you want, I can:
- Save a copy of this report to `PROJECT_REPORT.md` (already done),
- Commit it to a new Git repository and push to GitHub for you, or
- Convert this into a presentation or one-page status PDF.

Which next step would you like me to take? (I can start the GitHub commit/push process now if you provide a remote URL or GitHub repo name.)