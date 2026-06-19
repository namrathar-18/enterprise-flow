/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Network, Server, Database, ArrowRight, Shield, Layers, HelpCircle, HardDrive } from 'lucide-react';

export default function Diagrams() {
  const [activeTab, setActiveTab] = useState<'system' | 'agents' | 'dfd' | 'uml'>('system');
  const [dfdLevel, setDfdLevel] = useState<0 | 1 | 2>(0);
  const [umlType, setUmlType] = useState<'usecase' | 'class' | 'sequence' | 'activity'>('usecase');
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl overflow-hidden relative z-10 backdrop-blur-xl">
      {/* Tab Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 mb-6">
        <div>
          <h2 className="text-xl font-semibold text-white tracking-tight">System Diagrams & Blueprints</h2>
          <p className="text-slate-400 text-xs mt-1">Interactive SVGs and interactive system architecture maps</p>
        </div>
        <div className="flex bg-black/30 p-1 rounded-lg border border-white/10">
          {(['system', 'agents', 'dfd', 'uml'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all capitalize cursor-pointer ${
                activeTab === tab
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/25 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'dfd' ? 'Data Flow (DFD)' : tab === 'uml' ? 'UML Diagrams' : `${tab} architectural`}
            </button>
          ))}
        </div>
      </div>

      {/* Hover Info Panel */}
      {hoveredNode && (
        <div className="mb-4 bg-indigo-950/20 border border-indigo-500/30 p-3 rounded-lg text-indigo-300 text-xs flex items-start gap-2 animate-fade-in backdrop-blur-md">
          <Layers className="w-4 h-4 shrink-0 mt-0.5 text-indigo-400" />
          <div>
            <span className="font-bold uppercase tracking-wider text-indigo-400 mr-2">{hoveredNode.split(':')[0]}:</span>
            {hoveredNode.split(':')[1]}
          </div>
        </div>
      )}

      {/* Tab Contents */}
      {activeTab === 'system' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-black/25 p-4 rounded-xl border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2 text-indigo-400">
                  <Network className="w-5 h-5" />
                  <h3 className="font-bold text-sm tracking-wide text-white">Client-Facing Layer (React App)</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Fully decoupled React dynamic frontend compiled via Vite. Styled with Tailwind CSS v4, containing micro-animated widgets, live prompt playground console, and system specifications dashboard.
                </p>
              </div>
              <div className="text-[10px] font-mono text-slate-400 bg-black/20 p-2 rounded border border-white/10">
                PORT: 3000 (Internal proxy) | HTTP Headers: application/json
              </div>
            </div>

            <div className="bg-black/25 p-4 rounded-xl border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2 text-cyan-400">
                  <Server className="w-5 h-5" />
                  <h3 className="font-bold text-sm tracking-wide text-white">Multi-Agent Gateway Service</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Constructed with Express (Node.js engine) backed by specialized Python microservices. Handles autonomous planning loops, session routing, prompt grounding filters, and triggers RAG embedding indices.
                </p>
              </div>
              <div className="text-[10px] font-mono text-slate-400 bg-black/20 p-2 rounded border border-white/10">
                Engine: Gemini 3.5-Flash & 3.1 Pro-preview (TypeScript SDK proxy)
              </div>
            </div>

            <div className="bg-black/25 p-4 rounded-xl border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2 text-sky-400">
                  <Database className="w-5 h-5" />
                  <h3 className="font-bold text-sm tracking-wide text-white">Persistent Data Tier</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Hybrid relational PostgreSQL database containing system tables (Users, Flows, Audits), synced with chromaDB vector databases and RAG Knowledge graphs tracking operational semantic context.
                </p>
              </div>
              <div className="text-[10px] font-mono text-slate-400 bg-black/20 p-2 rounded border border-white/10">
                Vector Dimension: 1536 (Cosine Dist) | Graph edges: Traveral depth 2
              </div>
            </div>
          </div>

          {/* Interactive SVG Diagram for System Architecture */}
          <div className="bg-black/30 rounded-xl p-4 border border-white/10 relative flex items-center justify-center min-h-[320px]">
            <svg viewBox="0 0 800 350" className="w-full max-w-4xl h-auto">
              {/* Grid background */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(51, 65, 85, 0.2)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" rx="8" />

              {/* Server Nodes */}
              <g transform="translate(40, 100)"
                 onMouseEnter={() => setHoveredNode("React Frontend: Hosts dashboard modules, blueprints viewer and prompt laboratories. Interacts over securely signed REST requests.")}
                 onMouseLeave={() => setHoveredNode(null)}
                 className="cursor-pointer group">
                <rect x="0" y="0" width="160" height="130" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="2" className="group-hover:fill-slate-900 transition-colors" />
                <rect x="10" y="10" width="140" height="30" rx="4" fill="#064e3b" />
                <text x="80" y="28" fill="#10b981" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">React SPA Portal</text>
                <text x="20" y="65" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">· Tailwind Visuals v4</text>
                <text x="20" y="85" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">· Diagram Render Engine</text>
                <text x="20" y="105" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">· Spec Document Viewer</text>
              </g>

              {/* Connections 1 */}
              <g>
                <line x1="200" y1="165" x2="310" y2="165" stroke="#10b981" strokeWidth="2" strokeDasharray="3,3" />
                <polygon points="315,165 305,160 305,170" fill="#10b981" />
                <text x="257" y="152" fill="#10b981" fontSize="9" textAnchor="middle" fontStyle="italic" fontFamily="sans-serif">HTTPS REST</text>
              </g>

              {/* Backend Nodes */}
              <g transform="translate(320, 30)"
                 onMouseEnter={() => setHoveredNode("Multi-Agent Express Backend: Deconstructs tasks into executable nodes, configures LLM parameters, performs policy evaluations, and invokes third party tools.")}
                 onMouseLeave={() => setHoveredNode(null)}
                 className="cursor-pointer group">
                <rect x="0" y="0" width="180" height="260" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" className="group-hover:fill-slate-900 transition-colors" />
                <rect x="10" y="10" width="160" height="30" rx="4" fill="#083344" />
                <text x="90" y="28" fill="#06b6d4" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Express / Python Host</text>
                
                {/* Agent Submodules */}
                <rect x="15" y="55" width="150" height="24" rx="4" fill="#162e3d" stroke="#0891b2" />
                <text x="25" y="71" fill="#22d3ee" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Orchestrator Routing</text>
                
                <rect x="15" y="87" width="150" height="24" rx="4" fill="#162e3d" stroke="#0891b2" />
                <text x="25" y="103" fill="#22d3ee" fontSize="9" fontWeight="bold" fontFamily="sans-serif">RAG Vector Grounding</text>

                <rect x="15" y="119" width="150" height="24" rx="4" fill="#162e3d" stroke="#0891b2" />
                <text x="25" y="135" fill="#22d3ee" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Autonomous Tool Callers</text>

                <rect x="15" y="151" width="150" height="24" rx="4" fill="#162e3d" stroke="#0891b2" />
                <text x="25" y="167" fill="#22d3ee" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Confidence Guardrail checks</text>

                <rect x="15" y="185" width="150" height="60" rx="4" fill="#111827" stroke="#374151" />
                <text x="25" y="198" fill="#e2e8f0" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Gemini API Layer</text>
                <text x="25" y="212" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">gemini-3.5-flash-latest</text>
                <text x="25" y="226" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">gemini-3.1-pro-preview</text>
              </g>

              {/* Connections 2 */}
              <g>
                <line x1="500" y1="120" x2="590" y2="120" stroke="#06b6d4" strokeWidth="2" />
                <polygon points="595,120 585,115 585,125" fill="#06b6d4" />
                <text x="545" y="110" fill="#06b6d4" fontSize="9" textAnchor="middle" fontStyle="italic" fontFamily="sans-serif">gRPC / SQL</text>
              </g>

              {/* Database Nodes */}
              <g transform="translate(600, 40)"
                 onMouseEnter={() => setHoveredNode("Storage Tier: Combines PostgreSQL relational tables for audit trailing, chromaDB Vector collections for contextual RAG chunks, and organizational memory index.")}
                 onMouseLeave={() => setHoveredNode(null)}
                 className="cursor-pointer group">
                <rect x="0" y="0" width="160" height="230" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" className="group-hover:fill-slate-900 transition-colors" />
                <rect x="10" y="10" width="140" height="31" rx="4" fill="#0c4a6e" />
                <text x="80" y="28" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Data Sync Systems</text>
                
                {/* Postgres */}
                <rect x="15" y="55" width="130" height="45" rx="5" fill="#021526" stroke="#0284c7" />
                <text x="25" y="70" fill="#38bdf8" fontSize="9" fontWeight="bold" fontFamily="sans-serif">PostgreSQL Hub</text>
                <text x="25" y="83" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">Flows, Auditable Logs, Auth</text>

                {/* ChromaDB */}
                <rect x="15" y="110" width="130" height="45" rx="5" fill="#021526" stroke="#0284c7" />
                <text x="25" y="125" fill="#38bdf8" fontSize="9" fontWeight="bold" fontFamily="sans-serif">chromaDB / FAISS</text>
                <text x="25" y="138" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">1536d Compliance Embeds</text>

                {/* Knowledge Graph */}
                <rect x="15" y="165" width="130" height="45" rx="5" fill="#021526" stroke="#0284c7" />
                <text x="25" y="180" fill="#38bdf8" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Knowledge Graph</text>
                <text x="25" y="193" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">Policy-to-Asset Entities</text>
              </g>

              {/* Ground Connection to Third Party */}
              <g>
                <line x1="410" y1="290" x2="410" y2="320" stroke="#f43f5e" strokeWidth="1.5" />
                <circle cx="410" cy="320" r="3" fill="#f43f5e" />
                <text x="420" y="315" fill="#f43f5e" fontSize="9" fontWeight="bold" fontFamily="sans-serif">External SaaS SDKs: Slack, Jira, Stripe, Gmail</text>
              </g>
            </svg>
            <div className="absolute bottom-2 right-4 text-[10px] text-slate-500 font-mono">
              Hover over blocks to inspect capability boundaries
            </div>
          </div>
        </div>
      )}

      {activeTab === 'agents' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-black/25 p-4 rounded-xl border border-white/10">
            <h3 className="font-bold text-sm text-white mb-2">Multi-Agent Communication Framework</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Our architecture implements **decentralized, orchestrated task loops and message-passing protocols**. Agents do not compete; instead, the Orchestrator maps execution topologies and schedules tool-fallback triggers asynchronously.
            </p>
          </div>

          <div className="bg-black/30 rounded-xl p-4 border border-white/10 flex items-center justify-center min-h-[350px]">
            <svg viewBox="0 0 800 400" className="w-full max-w-3xl h-auto">
              <rect width="100%" height="100%" fill="url(#grid)" rx="8" />

              {/* Orchestrator - Center hub */}
              <g transform="translate(340, 160)"
                 onMouseEnter={() => setHoveredNode("Orchestrator Agent (CO-ORDINATOR HUB): Dictates task flow schedules and coordinates secure message handshakes amongst secondary nodes.")}
                 onMouseLeave={() => setHoveredNode(null)}
                 className="cursor-pointer group">
                <rect x="-10" y="-10" width="140" height="80" rx="40" fill="#022c22" stroke="#10b981" strokeWidth="3" />
                <text x="60" y="25" fill="#10b981" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Orchestrator</text>
                <text x="60" y="42" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontStyle="italic" fontFamily="sans-serif">Control Core</text>
              </g>

              {/* Satellites Map */}
              {[
                { name: "Planner Agent", angle: -135, r: 140, color: "#38bdf8", desc: "Planner: Converts business objectives into dynamic workflow step graphs and sequences." },
                { name: "Knowledge Agent", angle: -90, r: 140, color: "#a855f7", desc: "Knowledge (RAG): Traverses organizational memory semantic trees and vector records." },
                { name: "Execution Agent", angle: -45, r: 140, color: "#f43f5e", desc: "Execution: Executes native API handlers safely with human validation buffers." },
                { name: "Monitoring Agent", angle: 0, r: 140, color: "#eab308", desc: "Monitoring: Validates process health states and logs metric checks." },
                { name: "Risk Agent", angle: 45, r: 140, color: "#f97316", desc: "Risk Analyzer: Scores delay vectors, resource conflicts, and policy drifts." },
                { name: "Decision Agent", angle: 90, r: 140, color: "#ec4899", desc: "Decision Intelligence: Applies optimization procedures and outputs instructions." },
                { name: "Reporting Agent", angle: 135, r: 140, color: "#06b6d4", desc: "Reporting Compiler: Creates final executive dashboard deliverables." }
              ].map((sat, idx) => {
                const rad = (sat.angle * Math.PI) / 180;
                const satX = 400 + sat.r * Math.cos(rad);
                const satY = 190 + sat.r * Math.sin(rad);

                // Line connecting Orchestrator to Satellite
                return (
                  <g key={idx}>
                    <line x1="400" y1="190" x2={satX} y2={satY} stroke="#334155" strokeWidth="2" strokeDasharray="4,4" />
                    
                    {/* Pulsing visual circles */}
                    <circle cx={satX} cy={satY} r="7" fill={sat.color} opacity="0.2" className="animate-ping" />

                    <g transform={`translate(${satX - 60}, ${satY - 25})`}
                       onMouseEnter={() => setHoveredNode(sat.desc)}
                       onMouseLeave={() => setHoveredNode(null)}
                       className="cursor-pointer group">
                      <rect x="0" y="0" width="120" height="44" rx="8" fill="#0f172a" stroke={sat.color} strokeWidth="1.5" className="group-hover:fill-slate-900 transition-colors" />
                      <text x="60" y="24" fill={sat.color} fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">{sat.name}</text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {activeTab === 'dfd' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex justify-between items-center bg-black/25 p-4 rounded-xl border border-white/10">
            <div>
              <h3 className="font-bold text-sm text-white">Data Flow Diagrams (DFDs)</h3>
              <p className="text-slate-400 text-xs mt-1">Multi-tier representation of context and data processes</p>
            </div>
            <div className="flex bg-black/30 p-1 rounded-lg border border-white/10">
              {([0, 1, 2] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setDfdLevel(level)}
                  className={`px-3 py-1 rounded text-[11px] font-bold transition-all cursor-pointer ${
                    dfdLevel === level ? 'bg-indigo-500/20 text-indigo-350 border border-indigo-500/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Level {level}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-black/30 rounded-xl p-4 border border-white/10 flex items-center justify-center min-h-[380px]">
            {dfdLevel === 0 && (
              <svg viewBox="0 0 800 300" className="w-full max-w-2xl h-auto">
                <rect width="100%" height="100%" fill="url(#grid)" rx="8" />
                <text x="400" y="30" fill="#94a3b8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">LEVEL 0: CONTEXT DFD DIAGRAM</text>
                
                {/* Human Operator */}
                <g transform="translate(80, 110)">
                  <rect width="130" height="60" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
                  <text x="65" y="35" fill="#10b981" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Human Operator</text>
                </g>

                {/* System Process */}
                <g transform="translate(320, 90)">
                  <circle cx="80" cy="80" r="60" fill="#022c22" stroke="#059669" strokeWidth="3" />
                  <text x="80" y="75" fill="#047857" fontSize="10" textAnchor="middle" fontFamily="sans-serif">System Process 0.0</text>
                  <text x="80" y="93" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">EnterpriseFlow OS</text>
                </g>

                {/* External Integrations */}
                <g transform="translate(580, 110)">
                  <rect width="140" height="60" rx="5" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
                  <text x="70" y="35" fill="#f43f5e" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">External Core SaaS</text>
                </g>

                {/* Flow lines */}
                <g>
                  <line x1="210" y1="130" x2="330" y2="130" stroke="#10b981" strokeWidth="1.5" />
                  <polygon points="330,130 320,126 320,134" fill="#10b981" />
                  <text x="270" y="122" fill="#10b981" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Goal Prompts</text>

                  <line x1="330" y1="170" x2="210" y2="170" stroke="#10b981" strokeWidth="1.5" />
                  <polygon points="210,170 220,174 220,166" fill="#10b981" />
                  <text x="270" y="185" fill="#10b981" fontSize="8" textAnchor="middle" fontFamily="sans-serif">Final Executive Audit Spec</text>

                  <line x1="440" y1="130" x2="580" y2="130" stroke="#f43f5e" strokeWidth="1.5" />
                  <polygon points="580,130 570,126 570,134" fill="#f43f5e" />
                  <text x="510" y="122" fill="#f43f5e" fontSize="8" textAnchor="middle" fontFamily="sans-serif">API Actions Call</text>

                  <line x1="580" y1="170" x2="440" y2="170" stroke="#f43f5e" strokeWidth="1.5" />
                  <polygon points="440,170 450,174 450,166" fill="#f43f5e" />
                  <text x="510" y="185" fill="#f43f5e" fontSize="8" textAnchor="middle" fontFamily="sans-serif">API Result Codes</text>
                </g>
              </svg>
            )}

            {dfdLevel === 1 && (
              <svg viewBox="0 0 800 350" className="w-full max-w-2xl h-auto">
                <rect width="100%" height="100%" fill="url(#grid)" rx="8" />
                <text x="400" y="25" fill="#94a3b8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">LEVEL 1: SYSTEM TRANSACTION ENTITIES</text>
                
                {/* process 1 */}
                <g transform="translate(60, 60)">
                  <rect width="140" height="50" rx="10" fill="#061e33" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x="70" y="28" fill="#38bdf8" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">1.0 Parse & Plan Graph</text>
                </g>

                {/* process 2 */}
                <g transform="translate(60, 210)">
                  <rect width="140" height="50" rx="10" fill="#2e1065" stroke="#a855f7" strokeWidth="1.5" />
                  <text x="70" y="28" fill="#a855f7" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">2.0 RAG Document Sync</text>
                </g>

                {/* process 3 */}
                <g transform="translate(320, 130)">
                  <rect width="150" height="60" rx="10" fill="#042f2e" stroke="#14b8a6" strokeWidth="1.5" />
                  <text x="75" y="33" fill="#14b8a6" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">3.0 Agent Coordinator</text>
                </g>

                {/* datastore vector DB */}
                <g transform="translate(580, 80)">
                  <rect width="140" height="40" rx="4" fill="#0f172a" stroke="#fb7185" strokeWidth="1.5" />
                  <line x1="15" y1="0" x2="15" y2="40" stroke="#fb7185" />
                  <text x="77" y="24" fill="#fb7185" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">D1: chromaDB Vector Store</text>
                </g>

                {/* datastore PostgreSQL */}
                <g transform="translate(580, 210)">
                  <rect width="140" height="40" rx="4" fill="#0f172a" stroke="#fb7185" strokeWidth="1.5" />
                  <line x1="15" y1="0" x2="15" y2="40" stroke="#fb7185" />
                  <text x="77" y="24" fill="#fb7185" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">D2: relational DB (Postgres)</text>
                </g>

                {/* flow lines */}
                <g>
                  <line x1="200" y1="85" x2="320" y2="150" stroke="#38bdf8" strokeWidth="1" />
                  <polygon points="320,150 310,147 313,154" fill="#38bdf8" />
                  <text x="260" y="110" fill="#38bdf8" fontSize="8" fontFamily="sans-serif">Optimized Plan</text>

                  <line x1="200" y1="235" x2="320" y2="170" stroke="#a855f7" strokeWidth="1" />
                  <polygon points="320,170 313,166 310,173" fill="#a855f7" />
                  <text x="260" y="215" fill="#a855f7" fontSize="8" fontFamily="sans-serif">Document Context</text>

                  <line x1="470" y1="150" x2="580" y2="105" stroke="#f43f5e" strokeWidth="1" />
                  <polygon points="580,105 570,103 574,111" fill="#f43f5e" />

                  <line x1="470" y1="170" x2="580" y2="225" stroke="#f43f5e" strokeWidth="1" />
                  <polygon points="580,225 574,219 570,227" fill="#f43f5e" />
                </g>
              </svg>
            )}

            {dfdLevel === 2 && (
              <div className="text-center p-8 text-slate-400">
                <Layers className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
                <h4 className="text-white font-semibold text-xs uppercase tracking-widest">Level 2 Agent Data Map</h4>
                <p className="text-xs leading-relaxed max-w-md mx-auto mt-2 text-slate-500">
                  Tracing variables within the **RAG Vector Search Process**: Goal Query Token is vectorized by the `embedding-2-preview` utility. The vector is searched against `chromaDB` collection references returning a normalized cosine-similarity score mapping to UUID documents, which are loaded into prompt formats and validated inside Gemini models.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 bg-black/30 border border-white/10 px-3 py-1.5 rounded-lg text-indigo-400 font-mono text-[10px]">
                  <span>Embed Variable Stream</span> <ArrowRight className="w-3 h-3" /> <span>Dimension Index: [1, 1536]</span> <ArrowRight className="w-3 h-3" /> <span>Cos-Sim Threshold: 0.85</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'uml' && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex justify-between items-center bg-black/25 p-4 rounded-xl border border-white/10">
            <div>
              <h3 className="font-bold text-sm text-white">Production UML Diagrams</h3>
              <p className="text-slate-400 text-xs mt-1">Select structural layout mappings</p>
            </div>
            <div className="flex flex-wrap bg-black/30 p-1 rounded-lg border border-white/10">
              {(['usecase', 'class', 'sequence', 'activity'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setUmlType(type)}
                  className={`px-2 py-1 rounded text-[10px] font-bold transition-all capitalize cursor-pointer ${
                    umlType === type ? 'bg-indigo-500/20 text-indigo-350 border border-indigo-500/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-black/30 rounded-xl p-4 border border-white/10 flex items-center justify-center min-h-[380px]">
            {umlType === 'usecase' && (
              <svg viewBox="0 0 800 350" className="w-full max-w-2xl h-auto">
                <rect width="100%" height="100%" fill="url(#grid)" rx="8" />
                <text x="400" y="25" fill="#94a3b8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">UML USE CASE DIAGRAM</text>
                
                {/* Actor Admin */}
                <g transform="translate(80, 110)">
                  <circle cx="20" cy="20" r="15" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
                  <line x1="20" y1="35" x2="20" y2="75" stroke="#10b981" strokeWidth="2" />
                  <line x1="0" y1="50" x2="40" y2="50" stroke="#10b981" strokeWidth="2" />
                  <line x1="20" y1="75" x2="5" y2="105" stroke="#10b981" strokeWidth="2" />
                  <line x1="20" y1="75" x2="35" y2="105" stroke="#10b981" strokeWidth="2" />
                  <text x="20" y="125" fill="#10b981" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">System Administrator</text>
                </g>

                {/* System Boundary */}
                <rect x="240" y="45" width="310" height="280" rx="10" fill="#021526" stroke="#1e293b" strokeWidth="2" />
                <text x="395" y="65" fill="#475569" fontSize="9" fontWeight="bold" textAnchor="middle" fontStyle="italic" fontFamily="sans-serif">Operating System Boundary</text>

                {/* Use cases */}
                {[
                  { text: "Configure System Prompts", y: 100 },
                  { text: "Autonomously Plan Goal Tasks", y: 160 },
                  { text: "Trigger RAG Compliance Sync", y: 220 },
                  { text: "Compile Audit Reports", y: 280 }
                ].map((useCase, idx) => (
                  <g key={idx} transform={`translate(265, ${useCase.y - 20})`}>
                    <ellipse cx="130" cy="20" rx="110" ry="20" fill="#0f172a" stroke="#059669" strokeWidth="1.5" />
                    <text x="130" y="23" fill="#e2e8f0" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">{useCase.text}</text>
                  </g>
                ))}

                {/* Actor Enterprise Core */}
                <g transform="translate(680, 110)">
                  <circle cx="20" cy="20" r="15" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
                  <line x1="20" y1="35" x2="20" y2="75" stroke="#f43f5e" strokeWidth="2" />
                  <line x1="0" y1="50" x2="40" y2="50" stroke="#f43f5e" strokeWidth="2" />
                  <line x1="20" y1="75" x2="5" y2="105" stroke="#f43f5e" strokeWidth="2" />
                  <line x1="20" y1="75" x2="35" y2="105" stroke="#f43f5e" strokeWidth="2" />
                  <text x="20" y="125" fill="#f43f5e" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Enterprise Exec</text>
                </g>

                {/* Connection lines */}
                <g>
                  <line x1="145" y1="140" x2="260" y2="100" stroke="#334155" strokeWidth="1" />
                  <line x1="145" y1="160" x2="260" y2="160" stroke="#334155" strokeWidth="1" />
                  <line x1="680" y1="160" x2="480" y2="220" stroke="#334155" strokeWidth="1" />
                  <line x1="680" y1="180" x2="480" y2="280" stroke="#334155" strokeWidth="1" />
                </g>
              </svg>
            )}

            {umlType === 'class' && (
              <svg viewBox="0 0 800 350" className="w-full max-w-2xl h-auto">
                <rect width="100%" height="100%" fill="url(#grid)" rx="8" />
                <text x="400" y="25" fill="#94a3b8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">UML SYSTEM CLASS DIAGRAM</text>
                
                {/* Orchestrator Class */}
                <g transform="translate(45, 60)">
                  <rect width="200" height="230" rx="5" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
                  <rect width="200" height="30" rx="5" fill="#064e3b" />
                  <text x="10" y="19" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Orchestrator</text>
                  <line x1="0" y1="30" x2="200" y2="30" stroke="#10b981" />
                  
                  {/* Attributes */}
                  <text x="10" y="47" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">- workflowId: String</text>
                  <text x="10" y="61" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">- status: FlowStatus</text>
                  <text x="10" y="75" fill="#94a3b8" fontSize="8" fontFamily="sans-serif">- activeAgentList: Agent[]</text>
                  <line x1="0" y1="85" x2="200" y2="85" stroke="#10b981" />
                  
                  {/* Methods */}
                  <text x="10" y="103" fill="#e2e8f0" fontSize="8" fontFamily="sans-serif">+ initializeFlow(goal: Goal): void</text>
                  <text x="10" y="117" fill="#e2e8f0" fontSize="8" fontFamily="sans-serif">+ scheduleNextAgent(): void</text>
                  <text x="10" y="131" fill="#e2e8f0" fontSize="8" fontFamily="sans-serif">+ parseAuditChecklist(): AuditSpec</text>
                  <text x="10" y="145" fill="#e2e8f0" fontSize="8" fontFamily="sans-serif">+ triggerHumanApproval(): void</text>
                  <text x="10" y="159" fill="#e2e8f0" fontSize="8" fontFamily="sans-serif">+ rollbackState(): void</text>
                </g>

                {/* Association Connector */}
                <g>
                  <line x1="245" y1="160" x2="355" y2="160" stroke="#38bdf8" strokeWidth="1.5" />
                  <polygon points="360,160 350,155 350,165" fill="#38bdf8" />
                  <text x="300" y="148" fill="#38bdf8" fontSize="8" textAnchor="middle" fontFamily="sans-serif">delegates 1..*</text>
                </g>

                {/* Agent base Class */}
                <g transform="translate(365, 40)">
                  <rect width="180" height="130" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
                  <rect width="180" height="30" rx="5" fill="#0c4a6e" />
                  <text x="10" y="19" fill="#38bdf8" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Agent Node [Base]</text>
                  <line x1="0" y1="30" x2="180" y2="30" stroke="#38bdf8" />
                  
                  {/* Attributes */}
                  <text x="10" y="47" fill="#94a3b8" fontSize="8" fontFamily="sans-serif"># agentId: String</text>
                  <text x="10" y="61" fill="#94a3b8" fontSize="8" fontFamily="sans-serif"># systemPrompt: String</text>
                  <line x1="0" y1="71" x2="180" y2="71" stroke="#38bdf8" />
                  
                  {/* Methods */}
                  <text x="10" y="89" fill="#e2e8f0" fontSize="8" fontFamily="sans-serif">+ process(input: String): String</text>
                  <text x="10" y="103" fill="#e2e8f0" fontSize="8" fontFamily="sans-serif">+ formatToolCall(): Response</text>
                </g>

                {/* Generalization lines to concrete agents */}
                <g>
                  <line x1="455" y1="170" x2="455" y2="210" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="4,4" />
                  <polygon points="455,170 450,180 460,180" fill="none" stroke="#a855f7" />
                </g>

                {/* Subclass KnowledgeAgent */}
                <g transform="translate(355, 215)">
                  <rect width="200" height="100" rx="5" fill="#0f172a" stroke="#a855f7" strokeWidth="1.5" />
                  <text x="10" y="18" fill="#a855f7" fontSize="9" fontWeight="bold" fontFamily="sans-serif">KnowledgeAgent</text>
                  <line x1="0" y1="28" x2="200" y2="28" stroke="#a855f7" />
                  <text x="10" y="43" fill="#94a3b8" fontSize="7.5" fontFamily="sans-serif">- vectorIndices: chromaDB[]</text>
                  <line x1="0" y1="51" x2="200" y2="51" stroke="#a855f7" />
                  <text x="10" y="66" fill="#e2e8f0" fontSize="7.5" fontFamily="sans-serif">+ invokeRAGSimilarity(query: String): Chunk[]</text>
                  <text x="10" y="80" fill="#e2e8f0" fontSize="7.5" fontFamily="sans-serif">+ queryGraph(node: String): Relationship[]</text>
                </g>
              </svg>
            )}

            {umlType === 'sequence' && (
              <svg viewBox="0 0 800 370" className="w-full max-w-2xl h-auto">
                <rect width="100%" height="100%" fill="url(#grid)" rx="8" />
                <text x="400" y="25" fill="#94a3b8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">UML SEQUENCE COLLABORATION LIFELINE</text>
                
                {/* Lifeline Headers */}
                {[
                  { name: "User (UI)", x: 100, color: "#10b981" },
                  { name: "Orchestrator", x: 260, color: "#38bdf8" },
                  { name: "Knowledge (RAG)", x: 440, color: "#a855f7" },
                  { name: "System API", x: 640, color: "#f43f5e" }
                ].map((life, idx) => (
                  <g key={idx}>
                    <rect x={life.x - 60} y="45" width="120" height="30" rx="4" fill="#0f172a" stroke={life.color} strokeWidth="1.5" />
                    <text x={life.x} y="64" fill={life.color} fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">{life.name}</text>
                    <line x1={life.x} y1="75" x2={life.x} y2="330" stroke="#334155" strokeWidth="1" strokeDasharray="4,4" />
                  </g>
                ))}

                {/* Timeline activation blocks */}
                <rect x="95" y="90" width="10" height="210" fill="#111827" stroke="#475569" />
                <rect x="255" y="105" width="10" height="180" fill="#111827" stroke="#475569" />
                <rect x="435" y="135" width="10" height="60" fill="#111827" stroke="#475569" />
                <rect x="635" y="215" width="10" height="50" fill="#111827" stroke="#475569" />

                {/* Message Arrows */}
                <g>
                  {/* msg 1 */}
                  <line x1="105" y1="105" x2="255" y2="105" stroke="#38bdf8" strokeWidth="1.5" />
                  <polygon points="255,105 245,101 245,109" fill="#38bdf8" />
                  <text x="180" y="98" fill="#38bdf8" fontSize="8" textAnchor="middle" fontFamily="sans-serif">1. submitGoal(goal)</text>

                  {/* msg 2 */}
                  <line x1="265" y1="135" x2="435" y2="135" stroke="#a855f7" strokeWidth="1.5" />
                  <polygon points="435,135 425,131 425,139" fill="#a855f7" />
                  <text x="350" y="128" fill="#a855f7" fontSize="8" textAnchor="middle" fontFamily="sans-serif">2. triggerRAGContext()</text>

                  {/* msg 3 (return) */}
                  <line x1="435" y1="185" x2="265" y2="185" stroke="#a855f7" strokeWidth="1" strokeDasharray="3,3" />
                  <polygon points="265,185 275,181 275,189" fill="#a855f7" />
                  <text x="350" y="178" fill="#a855f7" fontSize="8" textAnchor="middle" fontFamily="sans-serif">3. docContextMatched</text>

                  {/* msg 4 */}
                  <line x1="265" y1="215" x2="635" y2="215" stroke="#f43f5e" strokeWidth="1.5" />
                  <polygon points="635,215 625,211 625,219" fill="#f43f5e" />
                  <text x="450" y="208" fill="#f43f5e" fontSize="8" textAnchor="middle" fontFamily="sans-serif">4. invokeSafeSandboxCall()</text>

                  {/* msg 5 (return) */}
                  <line x1="635" y1="255" x2="265" y2="255" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,3" />
                  <polygon points="265,255 275,251 275,259" fill="#f43f5e" />
                  <text x="450" y="248" fill="#f43f5e" fontSize="8" textAnchor="middle" fontFamily="sans-serif">5. actionExecuted(SUCCESS)</text>

                  {/* msg 6 */}
                  <line x1="255" y1="285" x2="105" y2="285" stroke="#10b981" strokeWidth="1.5" />
                  <polygon points="105,285 115,281 115,289" fill="#10b981" />
                  <text x="180" y="278" fill="#10b981" fontSize="8" textAnchor="middle" fontFamily="sans-serif">6. compileFinalReport()</text>
                </g>
              </svg>
            )}

            {umlType === 'activity' && (
              <svg viewBox="0 0 800 350" className="w-full max-w-2xl h-auto">
                <rect width="100%" height="100%" fill="url(#grid)" rx="8" />
                <text x="400" y="25" fill="#94a3b8" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">UML WORKFLOW ACTIVITY STATE TRANSITION</text>
                
                {/* Start node */}
                <circle cx="400" cy="50" r="10" fill="#10b981" />
                
                {/* Arrow 1 */}
                <line x1="400" y1="60" x2="400" y2="90" stroke="#94a3b8" strokeWidth="1.5" />
                <polygon points="400,90 396,80 404,80" fill="#94a3b8" />

                {/* State 1 */}
                <g transform="translate(310, 90)">
                  <rect width="180" height="35" rx="10" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
                  <text x="90" y="21" fill="#e2e8f0" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">State: Parse Goal & Route</text>
                </g>

                {/* Arrow 2 */}
                <line x1="400" y1="125" x2="400" y2="155" stroke="#94a3b8" strokeWidth="1.5" />
                <polygon points="400,155 396,145 404,145" fill="#94a3b8" />

                {/* Decision Diamond */}
                <g transform="translate(375, 155)">
                  <polygon points="25,0 50,25 25,50 0,25" fill="#0f172a" stroke="#d97706" strokeWidth="2" />
                  <text x="25" y="28" fill="#d97706" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">RAG OK?</text>
                </g>

                {/* Decision Paths */}
                {/* Yes Path (down) */}
                <line x1="400" y1="205" x2="400" y2="235" stroke="#10b981" strokeWidth="1.5" />
                <polygon points="400,235 396,225 404,225" fill="#10b981" />
                <text x="415" y="222" fill="#10b981" fontSize="8" fontWeight="bold" fontFamily="sans-serif">YES (Score &gt;= 0.82)</text>

                {/* No Path (to right then loop back) */}
                <line x1="425" y1="180" x2="520" y2="180" stroke="#ef4444" strokeWidth="1.5" />
                <line x1="520" y1="180" x2="520" y2="107" stroke="#ef4444" strokeWidth="1.5" />
                <line x1="520" y1="107" x2="500" y2="107" stroke="#ef4444" strokeWidth="1.5" />
                <polygon points="495,107 505,103 505,111" fill="#ef4444" />
                <text x="470" y="172" fill="#ef4444" fontSize="8" fontWeight="bold" fontFamily="sans-serif">NO: Re-index</text>

                {/* State 2 */}
                <g transform="translate(300, 235)">
                  <rect width="200" height="35" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x="100" y="21" fill="#e2e8f0" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Execute Autonomous System APIs</text>
                </g>

                {/* Arrow 3 */}
                <line x1="400" y1="270" x2="400" y2="300" stroke="#94a3b8" strokeWidth="1.5" />
                <polygon points="400,300 396,290 404,290" fill="#94a3b8" />

                {/* End node */}
                <g transform="translate(390, 300)">
                  <circle cx="10" cy="10" r="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
                  <circle cx="10" cy="10" r="6" fill="#10b981" />
                </g>
              </svg>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
