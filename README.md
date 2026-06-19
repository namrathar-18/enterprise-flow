# EnterpriseFlow AI 🚀
### Autonomous Multi-Agent AI Operating System (Digital COO)

EnterpriseFlow AI is an advanced, production-grade Multi-Agent AI platform designed to automate, schedule, coordinate, and audit complex enterprise-grade pipelines, cross-department approvals, and API system integrations safely. Built with Express, React 19, Tailwind CSS v4, and backed by server-side **Google Gemini 3.5-Flash** intelligence, the system mimics an autonomous Chief Operating Officer.

---

## 🏗️ Interactive Features Suite
- **Operational Live Sandbox Console:** Direct REST integrations using Gemini APIs to plan and execute multi-agent pipelines with full diagnostic results.
- **Architectural & UML Diagrams Explorer:** Interactive SVGs representing Level 0/1/2 DFDs, Use Case bubbles, Class structures, Sequence lifelines, and Activity swimlanes.
- **Prompt Engineering Playground:** Real-time Prompt Lab with customized instructions for all 8 agents (Orchestrator, Planner, Knowledge RAG, execution API gateways, etc.).
- **Interactive Academic & Startup Pack:** Comprehensive examiner Viva questions, defensive patent claim frameworks, IEEE research outlines, and a slide-based GTM pitch deck viewer.
- **Gemini pricing Token cost Calculator:** Estimated operational token pricing math for enterprise scale-ups.

---

## 🛠️ Local Installation & Development

### 1. Prerequisites
- Node.js (v18+)
- Local environment credentials in `.env` (provided at runtime)

### 2. Install Project Dependencies
```bash
npm install
```

### 3. Setup Secrets Config
Configure your `.env` file with your Gemini API Key:
```env
GEMINI_API_KEY="your_api_key_here"
```

### 4. Boot Full-Stack Dev Server
```bash
npm run dev
```
The terminal activates a full-stack Express connection proxy mounting Vite assets. Launch your browser at `http://localhost:3000`.

### 5. Compile Build
```bash
npm run build
```
Compiles assets to `/dist` and outputs a bundled CommonJS backend at `dist/server.cjs`.

---

## 🤖 Coordinated Agent Clusters
1. **Orchestrator Node:** Formulates assignments, schedules control buffers, and delegates routes.
2. **Planner Node:** Outlines step dependencies and converts goals into structured milestones.
3. **Knowledge Node:** Similarity vector index scans (ChromaDB) and Knowledge Graph traversal.
4. **Execution Tool Gateway:** Safe-boundary API wrappers contacting HubSpot, Stripe, Slack, etc.
5. **Risk Analysis Node:** Drift auditer scoring delays, credentials locks, and resource collisions.
6. **Decision Intelligence Node:** Operational strategy guides and confidence gate evaluators.
7. **Monitoring Heartbeat sentinel:** Process state listeners tracking worker lag or deadlocks.
8. **Reporting compiler Node:** Outputs high-fidelity executive digests and compliance records.
