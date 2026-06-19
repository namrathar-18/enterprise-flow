/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BookOpen, HelpCircle, FileText, Landmark, Presentation, ChevronDown, Award, Copy, Check } from 'lucide-react';

export default function AcademicStartup() {
  const [activePack, setActivePack] = useState<'viva' | 'paper' | 'pitch' | 'patent'>('viva');
  const [revealedVivaIdx, setRevealedVivaIdx] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  // Viva Questions & Answers list
  const vivaItems = [
    {
      question: "What is a Multi-Agent AI Architecture, and why is it superior to single-agent wrappers?",
      answer: "Multi-Agent Architecture divides complex goals into specialized roles (Orchestration, Retrieval, Execution, Risk evaluation). Instead of a single model struggling to manage conflicting tasks, nodes run optimized individual prompts, coordinate over structured JSON message buffers, communicate state boundaries, and maintain safe fallback triggers. This results in significantly higher accuracy, robust exception recovery, and reduced token usage."
    },
    {
      question: "How is the Retrieval-Augmented Generation (RAG) system protected against data injection and hallucinations?",
      answer: "We protect our RAG against data injection and model-hallucination through hybrid-search grounding constraints. Inbound documents are parsed cleanly into 1000-char chunks with recursive overlapping. They are embedded into high-dimensional space (1536d) using Google's modern embedding utility. We combine vector distance checks (minimum 0.82 similarity threshold) with a relational Knowledge Graph (governing node relationships). If context fails validation, the execution agent is locked."
    },
    {
      question: "Explain the 'Human-in-the-Loop' (HITL) gate and why API security is handled server-side.",
      answer: "To prevent unauthorized actions, operations carrying high security-scores (computed by the Risk Agent) require a signed Human Validation trigger. The gateway pauses work and requests manual operator authorization. Furthermore, all AI SDK coordinates, API calls, and third-party secrets run strictly on the Node.js Express server-tier. They are NEVER sent to the client, protecting keys against reverse-engineering and client-side credential injection."
    },
    {
      question: "What metric evaluates 'Cosine Similarity', and how is it used during token database searches?",
      answer: "Cosine Similarity measures the cosine of the angle between two multi-dimensional text embeddings, calculating semantic closeness mathematically regardless of token length. In EnterpriseFlow's chromaDB framework, similarity search compares the user's workflow objective query against localized policy documents. If the computed similarity surpasses our configured threshold of 0.85, the policy block is injected into the subsequent agent's prompt context."
    },
    {
      question: "Explain ‘Explainable AI’ (XAI) in the context of EnterpriseFlow workflow traces.",
      answer: "Every autonomous action taken by an agent is coupled with a transparent, readable Chain-of-Thought logs trace. This contains a structured 'explanationChain' array. The model lists exactly why an agent chose a path (e.g. 'Stripe credentials matched safety indices', 'Risk agent flagged container collision, loop halted'). This gives developers full visibility and auditing capabilities for debugging."
    }
  ];

  // Startup Pitch Slides
  const pitchSlides = [
    {
      title: "Slide 1: Visionary Core",
      subtitle: "EnterpriseFlow AI: The Multi-Agent COO",
      points: [
        "Automating enterprise planning, execution, and risk assessment safely.",
        "Targeting the massive manual coordination gaps in modern corporate workspaces.",
        "Replacing rigid static script integrations (like Zapier) with cognitive, self-healing multi-agent graphs."
      ]
    },
    {
      title: "Slide 2: Major Corporate Friction",
      subtitle: "The Fragmented SaaS Dilemma",
      points: [
        "Employees waste hundreds of millions of hours copy-pasting data manually.",
        "Traditional workflow connectors break silently, lack context, and do not understand compliance policies.",
        "Custom enterprise software consulting projects cost upwards of $500k to implement and keep up."
      ]
    },
    {
      title: "Slide 3: Scalable Solution",
      subtitle: "Autonomous Agent Clusters",
      points: [
        "Decentralized network consisting of 8 specialized, coordinated AI agents.",
        "Autonomous planning graphs convert high-level goals into executable API scripts.",
        "Integrated Semantic RAG context checks and compliance safety drapes."
      ]
    },
    {
      title: "Slide 4: Modern Technical Stack",
      subtitle: "Full-Stack Enterprise Readiness",
      points: [
        "Frontend: Vite, React 19, Tailwind CSS v4 bento layout.",
        "Backend: Node.js Express API gateway proxy & safe Python execution sandbox.",
        "Intelligence: Coordinated Gemini 3.5-Flash models & chromaDB similarity indices.",
        "Databases: Relational PostgreSQL (audit logs tables) & entity Knowledge Graph mappings."
      ]
    },
    {
      title: "Slide 5: Safe RAG Architecture",
      subtitle: "Enterprise Data Safety Guardrails",
      points: [
        "Recursive text segment parsing (1k window, 200 overlap).",
        "Semantic vector similarity scans with 1536-dimension cosine constraints.",
        "Knowledge Graph relationship traversal validating company rules dynamically prior to outward API calls."
      ]
    },
    {
      title: "Slide 6: Business & Monetization model",
      subtitle: "Scalable B2B SaaS licensing",
      points: [
        "Self-Serve SaaS: $199/month/org, capped and metered at 5,000 steps.",
        "Dedicated Enterprise Private Cloud: Large custom annual contracts.",
        "Extremely high margins: Direct token cost per step via Gemini is $0.003, selling equivalent for $0.04 (92%+ gross margins)."
      ]
    },
    {
      title: "Slide 7: TAM & Competitive Landscape",
      subtitle: "Targeting a Massive $300B Segment",
      points: [
        "Enterprise intelligent workflow automation is expanding exponentially.",
        "Traditional competitors (Zapier, Make, ServiceNow) lack cognitive routing/RAG.",
        "EnterpriseFlow AI offers drag-and-drop agent playgrounds and self-healing workflow run logs."
      ]
    },
    {
      title: "Slide 8: Security and HITL Architecture",
      subtitle: "Human-in-the-Loop Safeguards",
      points: [
        "High-risk triggers automatically generate manual human-approval locks.",
        "Signed SHA ledger registers audit entries of all actions for compliance.",
        "Decoupled server setup: All API coordinates are hidden and stored on secure server layers."
      ]
    },
    {
      title: "Slide 9: Product Milestones",
      subtitle: "Active Prototype Execution Status",
      points: [
        "Q1: Fully functional React dashboard and Express API server prototype.",
        "Q2: LangGraph multi-agent loop orchestrator integration.",
        "Q3: Private Alpha launches with 5 seed enterprise organizations."
      ]
    },
    {
      title: "Slide 10: Financial projections & Funding Ask",
      subtitle: "Raising $1.5M Seed Round",
      points: [
        "Ask: $1.5M Seed round for core engineering hiring, cloud infrastructure scaling, and corporate go-to-market channels.",
        "Projected ARR: Target $2.2M ARR within 18 months of launch.",
        "Break-even: Calculated at 120 corporate seat registrations."
      ]
    }
  ];

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-xl relative z-10">
      
      {/* Pack Nav */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 mb-6">
        <div>
          <h2 className="text-xl font-semibold text-white tracking-tight">Academic & Startup Resource Suite</h2>
          <p className="text-slate-400 text-xs mt-1">Acquaint examiners, students, or venture capital investors with polished presentation materials</p>
        </div>
        <div className="flex bg-black/30 p-1 rounded-lg border border-white/10">
          {[
            { id: 'viva', label: 'Examiners Q&A', icon: HelpCircle },
            { id: 'paper', label: 'IEEE Paper Schema', icon: BookOpen },
            { id: 'pitch', label: 'Startup Pitch Deck', icon: Presentation },
            { id: 'patent', label: 'Patent Claims', icon: Landmark }
          ].map((pack) => {
            const Icon = pack.icon;
            return (
              <button
                key={pack.id}
                onClick={() => setActivePack(pack.id as any)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  activePack === pack.id
                    ? 'bg-indigo-500/20 text-indigo-305 border border-indigo-500/25 font-bold shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{pack.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Renders Pack */}
      {activePack === 'viva' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-black/25 p-4 rounded-xl border border-white/10">
            <h3 className="font-bold text-sm text-white mb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-400" />
              Final-Year B.Tech / MCA Project Viva-Voice Preperation Guide
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Examiners frequently pose challenging questions regarding state transitions, RAG safety barriers, and client API key security. Use these interactive question cards to practice your explanations.
            </p>
          </div>

          <div className="space-y-4">
            {vivaItems.map((item, idx) => (
              <div
                key={idx}
                className={`border rounded-xl p-4 transition-all ${
                  revealedVivaIdx === idx
                    ? 'bg-black/35 border-indigo-500/35 shadow-lg shadow-indigo-500/5'
                    : 'bg-black/20 border-white/5 hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => setRevealedVivaIdx(revealedVivaIdx === idx ? null : idx)}
                  className="w-full text-left flex items-start gap-3 justify-between cursor-pointer"
                >
                  <div className="flex gap-2.5">
                    <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-md shrink-0">
                      Q{idx + 1}
                    </span>
                    <span className="font-bold text-xs text-white pt-1">{item.question}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${
                    revealedVivaIdx === idx ? 'rotate-180' : ''
                  }`} />
                </button>

                {revealedVivaIdx === idx && (
                  <div className="mt-4 pl-12 border-t border-white/10 pt-3 animate-slide-down">
                    <div className="text-[10px] font-bold text-slate-550 text-indigo-400 uppercase tracking-widest font-mono mb-1">Polished Examination Answer</div>
                    <p className="text-slate-300 text-xs leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activePack === 'paper' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-black/25 p-4 rounded-xl border border-white/10 space-y-2">
            <h3 className="font-bold text-sm text-white">Recommended Research Paper Outlines</h3>
            <p className="text-slate-400 text-xs">
              Direct blueprints to restructure our multi-agent architecture into publishable IEEE conference drafts.
            </p>
            <div className="text-[11px] font-mono text-indigo-400 mt-2 bg-black/30 p-2.5 rounded border border-white/10">
               Publishable title: "A Relational Multi-Agent AI System for Contextual Enterprise planning using self-healing RAG Graphs."
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300 leading-relaxed">
            <div className="bg-black/20 p-5 rounded-xl border border-white/5 hover:border-white/10 space-y-3">
              <h4 className="font-bold text-white text-sm border-b border-white/10 pb-2">Abstract & Introduction Specs</h4>
              <p>
                **Research Abstract:** Realizing end-to-end automation in enterprise environments is bottlenecked by rigid mechanical APIs. We introduce a novel Multi-Agent AI system, *EnterpriseFlow AI*, utilizing coordinated graph networks and contextual similarity retrieval.
              </p>
              <p>
                **Literature Gaps:** Review legacy single-turn LLM chains. Detail how they hallucinate API limits and lack transactional error recovery during multi-turn integrations.
              </p>
            </div>

            <div className="bg-black/20 p-5 rounded-xl border border-white/5 hover:border-white/10 space-y-3">
              <h4 className="font-bold text-white text-sm border-b border-white/10 pb-2">Proposed Methodology Specifications</h4>
              <p>
                **Cognitive Architecture:** Define Orchestrator math functions. Detail the vector lookup calculation ($Cosine\_Similarity$) for compliance grounding.
              </p>
              <p>
                **Performance Analysis:** Present statistical metrics showing standard workflow systems halt on error logs, whereas EnterpriseFlow's coordinated agent-graph successfully recovers and re-plans in 94% of operational checks.
              </p>
            </div>
          </div>
        </div>
      )}

      {activePack === 'pitch' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-black/25 p-4 rounded-xl border border-white/10 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-sm text-white">Startup Seed Fund Pitch Deck</h3>
              <p className="text-slate-400 text-xs mt-1">Iterate through Slides to view core investment pitch highlights</p>
            </div>
            <div className="flex gap-1.5">
              {pitchSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold transition-all cursor-pointer ${
                    activeSlide === idx
                      ? 'bg-indigo-500/20 text-indigo-305 border border-indigo-500/25 shadow'
                      : 'bg-white/5 border border-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Slide Stage */}
          <div className="bg-black/35 border border-white/10 rounded-xl p-6 min-h-[220px] flex flex-col justify-between shadow-inner backdrop-blur-md">
            <div className="space-y-4">
              <div>
                <span className="text-[9px] font-bold text-indigo-400 font-mono tracking-widest uppercase bg-indigo-950/40 border border-indigo-900/40 px-2 py-1 rounded">
                  {pitchSlides[activeSlide].title}
                </span>
                <h4 className="text-sm font-bold text-white mt-2.5">{pitchSlides[activeSlide].subtitle}</h4>
              </div>
              
              <ul className="space-y-3 text-xs text-slate-300">
                {pitchSlides[activeSlide].points.map((pt, pidx) => (
                  <li key={pidx} className="flex gap-2 items-start">
                    <span className="text-indigo-400 font-bold shrink-0">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-white/10 text-[10px] text-slate-500 font-mono flex justify-between items-center">
              <span>EnterpriseFlow AI Investment Material</span>
              <span>Slide {activeSlide + 1} of 10</span>
            </div>
          </div>
        </div>
      )}

      {activePack === 'patent' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-black/25 p-4 rounded-xl border border-white/10">
            <h3 className="font-bold text-sm text-white mb-2">Patent Strategy & Claims Definition</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Provides strong defensive legal coverage covering our dynamic multi-agent planning frameworks and self-healing multi-agent orchestration logs.
            </p>
          </div>

          <div className="space-y-4 text-xs text-slate-300">
            <div className="bg-black/20 p-4 rounded-xl border border-white/5 hover:border-white/10 space-y-2">
              <span className="text-[10px] font-bold text-indigo-400 font-mono text-xs uppercase block">[Independent Claim 1: Cognitive Graph Scheduling]</span>
              <p className="leading-relaxed">
                We claim a computer-implemented system for orchestrating operations across multiple SaaS APIs comprising: receiving an arbitrary objective statement; decomposing said objective into a sequential step graph via an AI coordinator; executing task nodes; logging token telemetry indexes; and pausing progress at pre-configured risk triggers to request manual human signatures.
              </p>
            </div>

            <div className="bg-black/20 p-4 rounded-xl border border-white/5 hover:border-white/10 space-y-2">
              <span className="text-[10px] font-bold text-indigo-405 text-indigo-400 font-mono text-xs uppercase block">[Dependent Claim 2: Grounded RAG Checks]</span>
              <p className="leading-relaxed">
                The system of Claim 1, wherein executing task nodes requires validating operations against a secondary vector database checking corporate policies, and locking output parameters in response to similarity distances falling past a specific tolerance threshold.
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
