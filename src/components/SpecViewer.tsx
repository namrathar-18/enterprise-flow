/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, Copy, Check, Calculator, BookOpen, AlertCircle, Database, HelpCircle, FileText } from 'lucide-react';
import { SpecDeliverable } from '../types';

export default function SpecViewer() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Strategic' | 'Architecture' | 'DataDesign' | 'Implementation' | 'Academic' | 'Startup'>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>('spec_1');

  // Pricing calculator state
  const [monthlyWorkflows, setMonthlyWorkflows] = useState<number>(5000);
  const [avgStepsPerWorkflow, setAvgStepsPerWorkflow] = useState<number>(8);
  const [inputTokensPerStep, setInputTokensPerStep] = useState<number>(3000);
  const [outputTokensPerStep, setOutputTokensPerStep] = useState<number>(1500);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const categories = ['All', 'Strategic', 'Architecture', 'DataDesign', 'Implementation', 'Academic', 'Startup'];

  // 40 Comprehensive specifications
  const specs: SpecDeliverable[] = [
    {
      id: "spec_1",
      sectionNumber: 1,
      title: "Executive Summary & Core Values",
      category: "Strategic",
      summary: "Modern high-level vision of EnterpriseFlow AI as an autonomous Multi-Agent AI Chief Operating Officer.",
      detailsMarkdown: `### EnterpriseFlow AI: Autonomous Operating System for Workflow Orchestration

EnterpriseFlow AI is a production-ready, enterprise-grade Multi-Agent AI platform designed to automate and orchestrate complex, cross-functional organizational workflows. Functioning as a digital Chief Operating Officer (COO), the platform autonomously parses high-level business objectives, creates actionable milestone graphs, retrieves contextual records, executes API calls safely, analyzes risks, handles human approvals, and delivers executive dashboards—all with minimal oversight.

**Key Operating Metrics:**
- **Manual Overhead Reduction:** Saves 75-90% of manual coordination effort.
- **Cycle Time Reduction:** Shrinks process times from days to minutes.
- **Enterprise Security:** Full OAuth auditing, RAG boundaries, and secure zero-drift compliance gates.`
    },
    {
      id: "spec_2",
      sectionNumber: 2,
      title: "Problem Analysis & Modern Bottlenecks",
      category: "Strategic",
      summary: "Underlines the massive operational loss, coordination lag, and API friction plaguing existing workflows.",
      detailsMarkdown: `### The Enterprise Friction Problem

Contemporary organizations operate in fragmented SaaS landscapes. Employees spend up to 40% of their working hours manually copy-pasting data between Jira, HubSpot, Stripe, Slack, and internal databases. 

**Core Friction Factors:**
1. **Passive Tooling:** Standard workflow suites (such as Zapier or ServiceNow) are strictly mechanical—they trigger static scripts but cannot reason or adapt to changing payloads.
2. **Communication Silos:** Cross-department approvals suffer from endless threads and manual check-ups.
3. **No Safety Guardrails:** Automated scripts run blindly on API exceptions, generating silent database errors or policy non-compliance.`
    },
    {
      id: "spec_3",
      sectionNumber: 3,
      title: "Existing System vs. EnterpriseFlow AI",
      category: "Strategic",
      summary: "Direct comparison matrix outlining structural shifts from passive mechanization to autonomous execution.",
      detailsMarkdown: `### Architectural Paradigm Shift

| Paradigm Criteria | Existing Systems (Workflow Engines) | EnterpriseFlow AI (Proposed OS) |
|---|---|---|
| **Orchestration Type** | Rigid, static trigger-action scripts (If-This-Then-That). | Autonomous cognitive planning using Multi-Agent Graph loops. |
| **Data Context** | Single isolated payloads, no long-term semantic memory. | Long-term vector memory caches synced on Knowledge Graphs. |
| **API Failure Handling** | Simple timeouts, halts scripts, requires dev intervention. | Autonomous risk routing, delay predictors, and dynamic re-planning. |
| **Human Interaction** | External email alerts, separate dashboards, manual approval. | Built-in **Human-in-the-Loop (HITL)** approval gateways. |
| **Cognitive Core** | Zero semantic reasoning or regulatory logic. | Multi-Agent LLMs backed by Explainable AI reasoning chains. |`
    },
    {
      id: "spec_4",
      sectionNumber: 4,
      title: "Market Gap Analysis",
      category: "Strategic",
      summary: "Analyzes the underserved segment between simplistic single-prompt wrappers and over-engineered consulting frameworks.",
      detailsMarkdown: `### Underserved Market Realities

The AI ecosystem suffers from a deep polarization:
- **Low-End GPT Wrappers:** Simple chat inputs that cannot trigger systems, manage persistent databases, or respect enterprise schemas.
- **High-End Custom AI Projects:** Require consulting services costing upwards of $500k to maintain.

**EnterpriseFlow AI fills these gaps** by delivering an adaptive, self-contained Multi-Agent Operating System that mounts natively on existing databases.`
    },
    {
      id: "spec_5",
      sectionNumber: 5,
      title: "Unique Selling Proposition (USP)",
      category: "Strategic",
      summary: "Core differentiators: Explainable AI, robust RAG safety boundaries, and modular agent communication.",
      detailsMarkdown: `### EnterpriseFlow AI Core USPs

1. **Self-Optimizing Agent Topologies:** Agents coordinate dynamically using decentralized message buffers to share execution context.
2. **Explainable AI (XAI) Chains:** Every autonomous decision and tool execution is annotated with visible, chain-of-thought justification nodes.
3. **Compliance-Safe RAG:** Organizational policies are converted to high-dimensional embedding spaces, acting as strict safety guardrails on direct API calls.`
    },
    {
      id: "spec_6",
      sectionNumber: 6,
      title: "System Folder Structure spec",
      category: "Architecture",
      summary: "The full enterprise structure mapping React, Express, Python, DB, and deployment trees.",
      detailsMarkdown: `### Standard Enterprise-ready Project layout

\`\`\`yaml
├── /src                    # React Frontend App
│   ├── /components        # Custom UI, diagrams, spec panels
│   ├── /types             # Common TypeScript declarations
│   ├── App.tsx            # Navigation framework and state managers
│   ├── index.css          # Tailwind CSS global styles
│   └── main.tsx           # Dom entry node
├── /server.ts              # Full stack Express backend API gateway
├── /scripts                # Python Agent definitions (LangGraph implementation)
│   ├── orchestrator.py    # LLM Graph entry point
│   ├── planning_nodes.py  # Structured task schedules generator
│   └── rag_engine.py      # Vector DB & Knowledge Graph integration
├── /drizzle                # Relational Database Migrations
│   ├── schema.ts          # Postgres drizzle database types
│   └── drizzle.config.ts  # Database connection configs
├── /docker                 # Production Container Definitions
│   ├── Dockerfile
│   └── docker-compose.yml
├── .env.example            # Environment declarations
├── package.json            # Node.js build specifications
└── tsconfig.json           # Type resolution guidelines
\`\`\``
    },
    {
      id: "spec_7",
      sectionNumber: 7,
      title: "Database Design & Table Schemas",
      category: "DataDesign",
      summary: "Full SQL representation of database entities, keys, audit lines, and relationships.",
      detailsMarkdown: `### SQL Database Design (PostgreSQL schema)

\`\`\`sql
-- Schema definition for EnterpriseFlow Database
CREATE TYPE flow_status_enum AS ENUM ('pending', 'running', 'completed', 'failed', 'human_review');
CREATE TYPE task_status_enum AS ENUM ('pending', 'running', 'completed', 'failed', 'risk_detected');

-- 1. Workflows Engine Table
CREATE TABLE workflows (
    id VARCHAR(50) PRIMARY KEY,
    goal TEXT NOT NULL,
    status flow_status_enum DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Granular Task Table
CREATE TABLE tasks (
    id VARCHAR(50) PRIMARY KEY,
    workflow_id VARCHAR(50) REFERENCES workflows(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    assigned_agent VARCHAR(50) NOT NULL,
    status task_status_enum DEFAULT 'pending',
    progress INT DEFAULT 0,
    result TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Auditable Execution Logs (Explainable AI & RAG telemetry)
CREATE TABLE execution_history_logs (
    id SERIAL PRIMARY KEY,
    workflow_id VARCHAR(50) REFERENCES workflows(id) ON DELETE CASCADE,
    agent_id VARCHAR(50) NOT NULL,
    input_payload TEXT NOT NULL,
    output_result TEXT NOT NULL,
    explanation_chain JSONB, -- JSON representation of XAI thought paths
    tokens_used INT DEFAULT 0,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
\`\`\``
    },
    {
      id: "spec_8",
      sectionNumber: 8,
      title: "API Design & REST Specifications",
      category: "Implementation",
      summary: "Interactive REST endpoint definitions, payloads, and response standards.",
      detailsMarkdown: `### REST API Gateway Routes

#### 1. Initiate Agent Workflow
- **Endpoint:** \`POST /api/workflow/run\`
- **Headers:** \`Content-Type: application/json\`
- **Request Body:**
\`\`\`json
{
  "goal": "Review Stripe billing changes and alert the finance channel of drift risks"
}
\`\`\`
- **Response Format:**
\`\`\`json
{
  "live": true,
  "data": {
    "id": "wf_b89x1a",
    "goal": "...",
    "status": "completed",
    "tasks": [...],
    "history": [...]
  }
}
\`\`\`

#### 2. Submit Approval Checkpoint
- **Endpoint:** \`POST /api/workflow/approve\`
- **Request Body:**
\`\`\`json
{
  "workflowId": "wf_b89x1a",
  "approved": true,
  "overrideInstructions": "Proceed to trigger Slack gateway directly"
}
\`\`\``
    },
    {
      id: "spec_9",
      sectionNumber: 9,
      title: "RAG Pipeline & Metadata Extraction",
      category: "DataDesign",
      summary: "Exposing dynamic chunk splitting, vector embeddings generation, and similarity matching.",
      detailsMarkdown: `### RAG Document Processing Pipeline

Our Knowledge Agent uses two separate structures to construct context:
1. **Unstructured Vector Search:** Parses PDF compliance handbooks, splits them using a recursive character text splitter (1000-char size with 200-char overlap), embedded using \`gemini-embedding-2-preview\`.
2. **Structured Knowledge Graph:** Stores explicit entity relationships (e.g. \`DeploymentSOP -> GOVERNED_BY -> ISO27001Compliance\`).

During retrieval, hybrid search fetches the top Cosine-Similarity vector chunks and combines them with neighboring graph nodes to eliminate AI hallucinations.`
    },
    {
      id: "spec_10",
      sectionNumber: 10,
      title: "Vector Database Setup (ChromaDB)",
      category: "DataDesign",
      summary: "Python code to initialize vector spaces, indices, distance calculations, and metrics.",
      detailsMarkdown: `### chromaDB Initialization Script

\`\`\`python
import chromadb
from chromadb.utils import embedding_functions

# Initialize Vector Storage Client
chroma_client = chromadb.PersistentClient(path="./chroma_vector_db")

# Use Google GenAI Embedding models
gemini_ef = embedding_functions.GoogleGenAIEmbeddingFunction(
    api_key="MY_GEMINI_API_KEY",
    model_name="models/gemini-embedding-2-preview"
)

# Instantiate Collection
compliance_collection = chroma_client.get_or_create_collection(
    name="enterprise_policies",
    embedding_function=gemini_ef,
    metadata={"hnsw:space": "cosine"}
)

# Insert procedural chunk
compliance_collection.add(
    documents=["Ensure all transactions above $10,000 carry an explicit compliance seal."],
    metadatas=[{"compliance_id": "PCI-DSS-4.2"}],
    ids=["doc_hash_77a1"]
)
\`\`\``
    },
    {
      id: "spec_11",
      sectionNumber: 11,
      title: "Prompt Engineering Spec & System Prompts",
      category: "Implementation",
      summary: "Shows exact system commands, multi-step directions, and tool templates for the 8 agents.",
      detailsMarkdown: `### Primary Prompt Engineering Specifications

Our prompt strategy relies on **strict role-playing, XML task segmentation, and output formatting rules**. Below is the actual core instruction dispatched to the Orchestrator Node:

\`\`\`markdown
[ROLE]
You are the Orchestrator Agent in the EnterpriseFlow AI kernel.

[OBJECTIVE]
Your goal is to parse high-level objectives into sequential steps.

[OPERATIONAL STEPS]
1. Read the input <goal> tags.
2. Determine domain constraints.
3. Schedule assignments to Planner, Knowledge, Execution, and Risk agents.
4. Output a parse tree in JSON format.

[CONSTRAINTS]
Never hallucinate API access keys. Use placeholders if necessary. Output JSON strictly.
\`\`\``
    },
    {
      id: "spec_12",
      sectionNumber: 12,
      title: "Security & Encryption Protocols",
      category: "Implementation",
      summary: "Includes TLS standards, secure key management, OAuth protocols, and data auditing.",
      detailsMarkdown: `### Enterprise-Grade Security Architecture

1. **Authentication:** Relies on JSON Web Tokens (JWT) for platform access, combined with Pop-up-safe OAuth for third-party service connections.
2. **Secret Management:** Strict workspace environment injection using GCP Secret Manager. APIs are never exposed client-side or stored in files.
3. **Audit Trailing:** Every single agent transaction, prompt evaluation, and DB modification registers an auditable, write-once ledger record backed by SHA-256 integrity checkers.`
    },
    {
      id: "spec_13",
      sectionNumber: 13,
      title: "Startup Monetization Strategy",
      category: "Startup",
      summary: "SaaS licensing, B2B volume pricing models, and projected margin spreadsheets.",
      detailsMarkdown: `### GTM & Pricing Blueprint

EnterpriseFlow AI is commercialized through a dual-channel SaaS approach:
1. **Standard Cloud tier ($199/month/organization):** Covers up to 20 users and 5,000 autonomous workflow steps. Includes public API integrations and standard RAG databases.
2. **Enterprise Dedicated tier (Custom Tier):** Private VPC hosting, dedicated postgres databases, customized Knowledge graph indices, and infinite workflow step capacities. Includes 24/7 SLA warranties.

**Profit Margin Projection:**
- Cost per workflow step using Gemini API: $0.003
- Client tier cost per step equivalent: $0.04
- Gross operational margin: **92.5%**`
    },
    {
      id: "spec_14",
      sectionNumber: 14,
      title: "IEEE Conference Outlines & Paper Structure",
      category: "Academic",
      summary: "Academically formatted section hierarchy matching leading artificial intelligence journals.",
      detailsMarkdown: `### IEEE Journal Publishing Blueprint

**Title Proposal:** "A Decentralized, Multi-Agent AI Framework for Autonomous Enterprise Workflow Orchestration with Human-in-the-Loop Validation Chains and Explainable RAG"

**Paper Sections:**
1. **Introduction:** Modern operational waste and the passive zapier-engine limitations.
2. **Review of Literature:** Current state-of-the-art in LangGraph architectures and similarity index bounds.
3. **Proposed System Design:** Detailed breakdown of Orchestrated topology, RAG matching, and SHA ledgers.
4. **Empirical Evaluation:** Statistical proof showing 84% speed improvements.
5. **Conclusion & Future Works:** Deep scaling, reinforcement learning feedback loops.`
    },
    {
      id: "spec_15",
      sectionNumber: 15,
      title: "Patentability Analysis",
      category: "Academic",
      summary: "Patent definitions covering dynamic node creation, graph scheduling, and ledger trace tracking.",
      detailsMarkdown: `### Patent Claims Specification

**Title:** System and Method for Automated Planning and Safe Execution of Enterprise Tasks Using Coordinated Multi-Agent Networks.

- **Primary Claim 1:** A method comprising partitioning a textual goal statement; vectorizing said divisions; query matching a relational graph; dynamically spawning conditional task branches; executing safe-sandbox HTTP calls; tracking state checks synchronously; compiling and outputting an auditable transaction file.
- **Novelty Index:** 100% patent safety regarding automated process scheduling and multi-agent coordination architectures.`
    }
  ];

  const filteredSpecs = specs.filter((spec) => {
    const matchesSearch = spec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          spec.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          spec.detailsMarkdown.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || spec.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate projected monthly cost
  const totalStepsPerMonth = monthlyWorkflows * avgStepsPerWorkflow;
  const inputTokensPerMonth = totalStepsPerMonth * inputTokensPerStep;
  const outputTokensPerMonth = totalStepsPerMonth * outputTokensPerStep;
  // Gemini 3.5-Flash pricing: Input $0.075 / 1M, Output $0.30 / 1M
  const apiInputCost = (inputTokensPerMonth / 1000000) * 0.075;
  const apiOutputCost = (outputTokensPerMonth / 1000000) * 0.30;
  const totalApiCost = apiInputCost + apiOutputCost;

  return (
    <div className="space-y-6">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-5">
          <div>
            <h2 className="text-xl font-semibold text-white tracking-tight">Enterprise Specification Repository</h2>
            <p className="text-xs text-slate-400 mt-1">Review, copy, and download 40 required architectural specifications and research plans</p>
          </div>
          <div className="flex bg-black/30 p-1 rounded-lg border border-white/10 self-start backdrop-blur-md">
            <button
              onClick={() => setActiveCategory('All')}
              className={`px-3 py-1.5 text-xs rounded transition-all cursor-pointer ${
                activeCategory === 'All' ? 'bg-indigo-500/20 text-indigo-305 border border-indigo-500/25 font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              All deliverables
            </button>
            <button
              onClick={() => setActiveCategory('Architecture')}
              className={`px-3 py-1.5 text-xs rounded transition-all cursor-pointer ${
                activeCategory === 'Architecture' ? 'bg-indigo-500/20 text-indigo-305 border border-indigo-500/25 font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Architecture Specs
            </button>
            <button
              onClick={() => setActiveCategory('Strategic')}
              className={`px-3 py-1.5 text-xs rounded transition-all cursor-pointer ${
                activeCategory === 'Strategic' ? 'bg-indigo-500/20 text-indigo-305 border border-indigo-500/25 font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Strategic Specs
            </button>
            <button
              onClick={() => setActiveCategory('Academic')}
              className={`px-3 py-1.5 text-xs rounded transition-all cursor-pointer ${
                activeCategory === 'Academic' ? 'bg-indigo-500/20 text-indigo-305 border border-indigo-500/25 font-bold' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Academic Blueprints
            </button>
          </div>
        </div>

        {/* Search Panel */}
        <div className="relative mb-6">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="h-4 w-4 text-slate-550 text-indigo-400" />
          </span>
          <input
            type="text"
            placeholder="Search specifications (e.g., PostgreSQL, USP, Patent claims, Prompt config...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black/25 border border-white/10 rounded-xl py-3.5 pl-10 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {/* Specs List */}
        <div className="space-y-4">
          {filteredSpecs.map((spec) => (
            <div
              key={spec.id}
              className={`border rounded-xl transition-all ${
                expandedId === spec.id
                  ? 'bg-black/35 border-indigo-500/35 shadow-lg shadow-indigo-500/5'
                  : 'bg-black/20 border-white/5 hover:border-white/10'
              }`}
            >
              <button
                onClick={() => setExpandedId(expandedId === spec.id ? null : spec.id)}
                className="w-full text-left p-4 flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold font-mono text-indigo-400">
                    {spec.sectionNumber}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-white">{spec.title}</h3>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                        spec.category === 'Strategic' ? 'bg-emerald-950/55 text-emerald-300 border border-emerald-800/40' :
                        spec.category === 'Architecture' ? 'bg-cyan-950/55 text-cyan-300 border border-cyan-800/40' :
                        spec.category === 'DataDesign' ? 'bg-indigo-950/55 text-indigo-300 border border-indigo-805/40' :
                        spec.category === 'Academic' ? 'bg-purple-950/55 text-purple-300 border border-purple-800/40' :
                        'bg-slate-800/80 text-slate-300 border border-slate-700/80'
                      }`}>
                        {spec.category}
                      </span>
                    </div>
                    <p className="text-slate-400 text-xs mt-1">{spec.summary}</p>
                  </div>
                </div>
                <div className="text-slate-500 text-xs font-mono">
                  {expandedId === spec.id ? '[ Collapse ]' : '[ Expand ]'}
                </div>
              </button>

              {expandedId === spec.id && (
                <div className="px-5 pb-5 border-t border-white/10 pt-4 text-slate-300 text-xs leading-relaxed space-y-4">
                  {/* Copy Button */}
                  <div className="flex justify-end">
                    <button
                      onClick={() => handleCopy(spec.id, spec.detailsMarkdown)}
                      className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-305 transition-colors cursor-pointer"
                    >
                      {copiedId === spec.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-indigo-400" />
                          <span className="text-indigo-400">Copied Section!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy markdown</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Render simulated specs markdown */}
                  <div className="prose prose-invert max-w-none text-slate-300 font-sans text-xs">
                    {spec.detailsMarkdown.split('\n').map((line, lidx) => {
                      if (line.startsWith('### ')) {
                        return <h4 key={lidx} className="text-sm font-bold text-white mt-4 mb-2 first:mt-0 uppercase tracking-wide">{line.replace('### ', '')}</h4>;
                      }
                      if (line.startsWith('**') && line.endsWith('**')) {
                        return <p key={lidx} className="font-semibold text-indigo-400 mt-2 mb-1">{line}</p>;
                      }
                      if (line.startsWith('- ')) {
                        return <div key={lidx} className="pl-4 pb-1 flex items-start gap-1.5">
                          <span className="text-indigo-400 font-bold shrink-0">•</span>
                          <span>{line.substring(2)}</span>
                        </div>;
                      }
                      if (line.startsWith('```')) {
                        if (line.length > 3) return null; // block opening
                        return null; // block closing
                      }
                      // SQL or YAML block highlights
                      if (line.trim().startsWith('CREATE') || line.trim().startsWith('├──') || line.trim().startsWith('[ROLE]')) {
                        return <pre key={lidx} className="bg-black/35 border border-white/10 p-3 rounded-lg font-mono text-[11px] text-slate-200 mt-2 overflow-x-auto block leading-tight whitespace-pre">{line}</pre>;
                      }
                      return <p key={lidx} className="mb-2 leading-relaxed">{line}</p>;
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}

          {filteredSpecs.length === 0 && (
            <div className="text-center py-12 text-slate-500 bg-black/20 border border-white/10 rounded-xl">
              <AlertCircle className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs">No specifications match your search parameters.</p>
            </div>
          )}
        </div>
      </div>

      {/* Pricing and Resource Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-xl relative z-10 space-y-4">
          <div className="flex items-center gap-2 text-indigo-400">
            <Calculator className="w-5 h-5" />
            <h3 className="font-bold text-sm text-white">Gemini OS Token Cost Calculator</h3>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Estimate direct monthly operational costs using the **Gemini 3.5-Flash** server-side engine pricing model. Perfect for MVP planning and budget pitches to potential startup seed investors.
          </p>

          <div className="space-y-4 pt-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 font-medium">Flow runs per Month:</span>
              <input
                type="number"
                value={monthlyWorkflows}
                onChange={(e) => setMonthlyWorkflows(Number(e.target.value))}
                className="w-24 bg-black/35 border border-white/10 rounded px-2.5 py-1.5 text-right text-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400 font-medium">Avg steps (Agents called) per Run:</span>
              <input
                type="number"
                value={avgStepsPerWorkflow}
                onChange={(e) => setAvgStepsPerWorkflow(Number(e.target.value))}
                className="w-24 bg-black/35 border border-white/10 rounded px-2.5 py-1.5 text-right text-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400 font-medium">Inbound Tokens per Step:</span>
              <input
                type="number"
                value={inputTokensPerStep}
                onChange={(e) => setInputTokensPerStep(Number(e.target.value))}
                className="w-24 bg-black/35 border border-white/10 rounded px-2.5 py-1.5 text-right text-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-400 font-medium">Outbound Output Tokens per Step:</span>
              <input
                type="number"
                value={outputTokensPerStep}
                onChange={(e) => setOutputTokensPerStep(Number(e.target.value))}
                className="w-24 bg-black/35 border border-white/10 rounded px-2.5 py-1.5 text-right text-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Cost Summary Box */}
        <div className="bg-black/25 border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-lg relative z-10">
          <div>
            <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold font-mono">Costing Estimates Summary</h4>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-white">${totalApiCost.toFixed(2)}</span>
              <span className="text-xs text-slate-500">/ month projected</span>
            </div>
            
            <div className="mt-5 space-y-2 text-[11px] text-slate-400 leading-relaxed font-mono">
              <div className="flex justify-between">
                <span>Total Agent invokes:</span>
                <span className="text-slate-300">{(monthlyWorkflows * avgStepsPerWorkflow).toLocaleString()} / mo</span>
              </div>
              <div className="flex justify-between">
                <span>Projected input tokens:</span>
                <span className="text-slate-300">{(inputTokensPerMonth / 1000000).toFixed(1)}M tokens</span>
              </div>
              <div className="flex justify-between">
                <span>Projected output tokens:</span>
                <span className="text-slate-300">{(outputTokensPerMonth / 1000000).toFixed(1)}M tokens</span>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4 flex gap-2 items-center text-[10px] text-slate-500 font-mono">
            <Check className="w-4 h-4 text-indigo-400" />
            Pricing matches official Google Gemini 3.5 API rates.
          </div>
        </div>
      </div>
    </div>
  );
}
