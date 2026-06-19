/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Play, Copy, Check, Info, Settings, ShieldAlert, Sparkles, RefreshCw } from 'lucide-react';
import { AgentConfig } from '../types';

export default function Playground() {
  const [copied, setCopied] = useState(false);
  const [activeAgentId, setActiveAgentId] = useState('orchestrator');

  // Hardcoded standard configuration parameters for agents
  const [agents, setAgents] = useState<AgentConfig[]>([
    {
      id: "orchestrator",
      name: "Orchestrator Agent",
      role: "COO Coordinator hub",
      icon: "Network",
      color: "border-emerald-500 text-emerald-400 bg-emerald-950/20",
      systemPrompt: `[ROLE]
You are the Orchestrator Agent in the EnterpriseFlow AI kernel.

[OBJECTIVE]
Your primary task is to parse general business objectives into structured domain plans.

[INSTRUCTIONS]
- Read user input goals from <goal> tags.
- Identify integration entities (e.g. Stripe, Slack, Kubernetes).
- Delegate work packages to secondary agents by setting status variables.

[OUTPUT FORMAT]
Response must be strict JSON containing:
{
  "workflow_mapping": "...",
  "domain": "...",
  "priority": "HIGH"
}`
    },
    {
      id: "planner",
      name: "Planner Agent",
      role: "Workflow Scheduler",
      icon: "Calendar",
      color: "border-cyan-500 text-cyan-400 bg-cyan-950/20",
      systemPrompt: `[ROLE]
You are the Planner Agent, specialized in task dependency resolution & scheduling blocks.

[OBJECTIVE]
Construct linear, conditional step pathways.

[INSTRUCTIONS]
- Take Orchestrator plan guidelines.
- Create 4 milestones: Strategic Setup, Retrieval (RAG), Automated Execution, Compliance Compilation.
- Assign precise deadlines and progress tracking metrics.`
    },
    {
      id: "knowledge",
      name: "Knowledge Agent",
      role: "RAG & Memory Search Node",
      icon: "Database",
      color: "border-purple-500 text-purple-400 bg-purple-950/20",
      systemPrompt: `[ROLE]
You are the Knowledge Agent, serving as a semantic vector retriever.

[OBJECTIVE]
Ground prompt models, query vectorDBs, and trace entity relationships on Knowledge Graphs.

[INSTRUCTIONS]
- Convert task statements to search embedding queries.
- Scan database collections for similarity matches above 0.82.
- Traverse linked relationship nodes.`
    },
    {
      id: "execution",
      name: "Execution Agent",
      role: "Safe API Toolkit Handler",
      icon: "CommandLine",
      color: "border-rose-500 text-rose-400 bg-rose-950/20",
      systemPrompt: `[ROLE]
You are the Execution Agent, managing secure sandbox token operations.

[OBJECTIVE]
Safely invoke third-party APIs (Stripe, HubSpot, ServiceNow, Jira, Slack) under human validation.

[INSTRUCTIONS]
- Authenticate credentials securely in development environment.
- Formulate payload parameters.
- Alert webhook monitors immediately upon completion.`
    },
    {
      id: "risk",
      name: "Risk Analysis Agent",
      role: "Security & Drift Guard",
      icon: "ShieldAlert",
      color: "border-orange-500 text-orange-400 bg-orange-950/20",
      systemPrompt: `[ROLE]
You are the Risk Analysis Agent, serving as an automated compliance checkpoint.

[OBJECTIVE]
Evaluate delay risk ratios, resource locks, credentials safety, and policy drift.

[INSTRUCTIONS]
- Assess execution logs and check parameters against PCI-DSS standard policies.
- Formulate safety threshold scoring (0-100%).
- Place approval locks on high-risk triggers.`
    },
    {
      id: "decision",
      name: "Decision Intelligence Agent",
      role: "Autonomous Recommender",
      icon: "TrendingUp",
      color: "border-pink-500 text-pink-400 bg-pink-950/20",
      systemPrompt: `[ROLE]
You are the Decision Intelligence Agent, mapping strategic operations advice.

[OBJECTIVE]
Analyze risk telemetry scores and formulate optimized business choices.

[INSTRUCTIONS]
- Verify risk ratio is under approved threshold.
- Compile active remediation guides.
- Trigger auto-approve flag if confidence matches 95%+ criteria.`
    },
    {
      id: "monitoring",
      name: "Monitoring Agent",
      role: "Heartbeat Sentinel",
      icon: "Activity",
      color: "border-yellow-500 text-yellow-400 bg-yellow-950/20",
      systemPrompt: `[ROLE]
You are the Monitoring Agent, auditing system heartbeats and metrics.

[OBJECTIVE]
Scan running agents and confirm system performance and logic safety.

[INSTRUCTIONS]
- Listen to active step callbacks.
- Log thread response delays.
- Alert console handlers of deadlocks or silent worker halts.`
    },
    {
      id: "reporting",
      name: "Reporting Agent",
      role: "Executive Document Exporter",
      icon: "FileText",
      color: "border-sky-500 text-sky-400 bg-sky-950/20",
      systemPrompt: `[ROLE]
You are the Reporting Agent, generating comprehensive executive digests.

[OBJECTIVE]
Transform multi-agent historical execution parameters into highly presentable markdown reports.

[INSTRUCTIONS]
- Capture final outputs from all active agents.
- Calculate summary stats (time elapsed, tasks completed, risks resolved).
- Provide clean, print-ready document streams.`
    }
  ]);

  const activeAgent = agents.find(a => a.id === activeAgentId) || agents[0];

  const handlePromptChange = (val: string) => {
    setAgents(prev => prev.map(a => a.id === activeAgentId ? { ...a, systemPrompt: val } : a));
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(activeAgent.systemPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetPrompt = () => {
    // Restores default prompt based on ID
    const sample = agents.find(a => a.id === activeAgentId);
    if (!sample) return;
    setAgents(prev => prev.map(a => {
      if (a.id !== activeAgentId) return a;
      return {
        ...a,
        systemPrompt: `[ROLE]\nYou are the ${a.name} specializing as a ${a.role}.\n\n[OBJECTIVE]\nPerform autonomous enterprise actions...\n\n[INSTRUCTIONS]\n- Follow XML tags safely.\n- Respond in strict JSON.`
      };
    }));
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-xl relative z-10">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Agent Selector */}
        <div className="w-full lg:w-1/4 space-y-2 lg:border-r border-white/10 pr-0 lg:pr-5">
          <div className="pb-3 mb-2 border-b border-white/10">
            <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
              <Settings className="w-4 h-4 text-indigo-400" />
              Agent Cluster (8 Nodes)
            </h3>
            <p className="text-slate-400 text-[10px] mt-0.5">Select a kernel nodes to inspect system prompts</p>
          </div>
          
          <div className="flex flex-wrap lg:flex-col gap-1.5">
            {agents.map((agent) => (
              <button
                key={agent.id}
                onClick={() => {
                  setActiveAgentId(agent.id);
                  setCopied(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                  activeAgentId === agent.id
                    ? 'bg-indigo-500/25 border-indigo-500/40 text-indigo-300 shadow-md'
                    : 'bg-white/2 border border-transparent hover:border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                <div>
                  <div className="font-bold">{agent.name}</div>
                  <div className="text-[9px] text-slate-500 font-normal mt-0.5">{agent.role}</div>
                </div>
                {activeAgentId === agent.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse mt-0.5 shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Editor & Analysis */}
        <div className="w-full lg:w-3/4 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-550 text-indigo-400 font-mono">System Prompt Configurator</span>
              <h3 className="text-base font-bold text-white tracking-wide mt-0.5">{activeAgent.name} Engine prompt</h3>
            </div>
            <div className="flex gap-2">
              <button
                onClick={resetPrompt}
                className="flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1.5 text-xs rounded text-slate-350 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <button
                onClick={handleCopyPrompt}
                className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-550 text-white px-3.5 py-1.5 text-xs rounded font-bold transition-all cursor-pointer shadow-lg shadow-indigo-500/10"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy prompt</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Main Prompt Textarea */}
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Editable Instruction template</label>
              <textarea
                value={activeAgent.systemPrompt}
                onChange={(e) => handlePromptChange(e.target.value)}
                className="w-full h-[280px] bg-black/25 border border-white/10 rounded-xl p-4 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 leading-relaxed"
              />
            </div>

            {/* Prompt Engineering Techniques Analysis */}
            <div className="bg-black/25 rounded-xl p-4 border border-white/10 space-y-4">
              <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold font-mono flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                Prompt Evaluation
              </h4>
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Analyze why this system prompt is enterprise-grade. Every parameter conforms to rigorous safety rules:
              </p>

              <div className="space-y-3 text-[11px] leading-snug">
                <div className="flex items-start gap-2 bg-black/20 p-2.5 rounded border border-white/10">
                  <span className="text-indigo-400 font-mono text-xs font-bold">[1]</span>
                  <div>
                    <span className="font-bold text-white block">Strict Role Framing</span>
                    <span className="text-slate-400">Specifies precise expert capabilities to minimize output drift.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 bg-black/20 p-2.5 rounded border border-white/10">
                  <span className="text-cyan-400 font-mono text-xs font-bold">[2]</span>
                  <div>
                    <span className="font-bold text-white block">XML Structuring tags</span>
                    <span className="text-slate-400">Wraps parameters inside distinct markers to aid structured regex checks.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 bg-black/20 p-2.5 rounded border border-white/10">
                  <span className="text-purple-400 font-mono text-xs font-bold">[3]</span>
                  <div>
                    <span className="font-bold text-white block">Explicit JSON output</span>
                    <span className="text-slate-400">Instructs the model to output parsable response blocks.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black/30 rounded-xl p-4 border border-white/10 flex items-start gap-3 text-xs leading-relaxed text-slate-400 backdrop-blur-md">
            <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block mb-0.5">Prompt Engineering Guideline</span>
              Prompts edited inside this playground configure the live memory buffer. When executing live workflows via the **Gemini 3.5-Flash agent OS** pipeline, the backend appends your customized instructions to guide reasoning!
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
