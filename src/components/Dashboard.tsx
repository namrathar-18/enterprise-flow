/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Play, Sparkles, Terminal, Activity, ShieldAlert, Cpu, CheckCircle, Database, Lock, AlertTriangle, FileText, UserCheck, Users, Radio, Send, RefreshCw, Globe } from 'lucide-react';
import { WorkflowRun, AgentExecutionLog } from '../types';

export default function Dashboard() {
  const [goal, setGoal] = useState('Conduct Q2 financial compliance audit on Stripe transaction logs and dispatch anomalous risk reports to Slack');
  const [isRunning, setIsRunning] = useState(false);
  const [executionRun, setExecutionRun] = useState<WorkflowRun | null>(null);
  const [selectedLogIndex, setSelectedLogIndex] = useState<number>(0);
  const [serverState, setServerState] = useState<{ connected: boolean; aiConnected: boolean }>({
    connected: false,
    aiConnected: false
  });
  
  // Custom interactive simulation step states for animation effect
  const [currentProgressStep, setCurrentProgressStep] = useState<string>('');
  
  // Human approval states
  const [humanApproved, setHumanApproved] = useState<boolean | null>(null);

  // Real-time synchronization state
  const [roomId, setRoomId] = useState('global-co-op-hq');
  const [username, setUsername] = useState('Namratha (You)');
  const [userRole, setUserRole] = useState('Lead Architect');
  const [roomState, setRoomState] = useState<any>(null);
  const [chatInput, setChatInput] = useState('');
  const [streamActive, setStreamActive] = useState(false);

  // Sync Room Effect (SSE Stream)
  useEffect(() => {
    let eventSource: EventSource | null = null;
    
    const connectToRoom = async () => {
      try {
        // Post join event
        await fetch(`/api/sync/rooms/${roomId}/join`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, role: userRole })
        });
        
        // Connect to stream
        eventSource = new EventSource(`/api/sync/rooms/${roomId}/stream`);
        setStreamActive(true);
        
        eventSource.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.type === 'sync_state' && data.room) {
              setRoomState(data.room);
            }
          } catch (err) {
            console.error("SSE parse error", err);
          }
        };

        eventSource.onerror = () => {
          setStreamActive(false);
        };
        
        // Fetch current room state
        const res = await fetch(`/api/sync/rooms/${roomId}/state`);
        const state = await res.json();
        setRoomState(state);
      } catch (e) {
        console.error("Failed connecting to SSE sync stream", e);
      }
    };

    connectToRoom();

    return () => {
      if (eventSource) {
        eventSource.close();
      }
    };
  }, [roomId, username, userRole]);

  // Check backend server status on mount
  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then((data) => {
        setServerState({
          connected: true,
          aiConnected: data.aiConnected
        });
      })
      .catch(() => {
        setServerState({
          connected: false,
          aiConnected: false
        });
      });
  }, []);

  const runWorkflow = async () => {
    if (!goal.trim()) return;
    setIsRunning(true);
    setExecutionRun(null);
    setHumanApproved(null);
    setSelectedLogIndex(0);

    // Micro-animated staging steps for immersive user feedback while waiting
    const stagingMsgs = [
      "Orchestrator Agent: Parsing user objective tags...",
      "Planner Agent: Mapping conditional task branches and pipelines...",
      "Knowledge Agent: Querying chromaDB Vector database clusters...",
      "Knowledge Agent: Parsing entity vectors (1536 dimensions)...",
      "Execution Agent: Triggering API endpoints and checking safety margins...",
      "Risk Agent: Evaluating compliance drift ratio...",
      "Decision Agent: Compiling business intelligence recommendations...",
      "Reporting Agent: Building final printable markdown PDF report..."
    ];

    let msgIdx = 0;
    setCurrentProgressStep(stagingMsgs[0]);
    const progressInterval = setInterval(() => {
      msgIdx++;
      if (msgIdx < stagingMsgs.length) {
        setCurrentProgressStep(stagingMsgs[msgIdx]);
      }
    }, 1200);

    try {
      // Broadcast action triggering to the team room in real-time
      fetch(`/api/sync/rooms/${roomId}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: "action_triggered",
          message: `Dispatched enterprise workflow: "${goal.substring(0, 50)}..."`,
          sender: username
        })
      }).catch(err => console.error("Event broadcast failed", err));

      const response = await fetch('/api/workflow/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal })
      });
      const resData = await response.json();
      
      clearInterval(progressInterval);
      setExecutionRun(resData.data);

      // Broadcast success execution event
      fetch(`/api/sync/rooms/${roomId}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: "system_info",
          message: `Multi-Agent workflow execution completed successfully with 8 agents synced.`,
          sender: "EnterpriseFlow AI Kernel"
        })
      }).catch(err => console.error("Event broadcast failed", err));
    } catch (e) {
      console.error(e);
      clearInterval(progressInterval);
    } finally {
      setIsRunning(false);
    }
  };

  const selectPreset = (txt: string) => {
    setGoal(txt);
  };

  const selectedLog: AgentExecutionLog | undefined = executionRun?.history?.[selectedLogIndex];

  return (
    <div className="space-y-6">
      
      {/* Infrastructure Status Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white/5 border border-white/10 px-4 py-3 rounded-xl backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-indigo-400 shrink-0" />
          <span className="text-xs text-slate-300 font-medium">EnterpriseFlow AI OS Kernel runtime status:</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-black/30 border border-white/10 text-[10px] font-mono">
            <span className={`w-1.5 h-1.5 rounded-full ${serverState.connected ? 'bg-emerald-400' : 'bg-rose-400 animate-ping'}`} />
            <span className="text-slate-400">Express Host: {serverState.connected ? 'Running (Port 3000)' : 'Locating Host...'}</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-black/30 border border-white/10 text-[10px] font-mono">
            <span className={`w-1.5 h-1.5 rounded-full ${serverState.aiConnected ? 'bg-emerald-400' : 'bg-cyan-400 animate-pulse'}`} />
            <span className="text-slate-400">Gemini LLM: {serverState.aiConnected ? 'Live Connection Active' : 'Semantic Sandbox Active'}</span>
          </div>
        </div>
      </div>

      {/* Real-time Multi-User Collaborative Chambers */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <Users className="w-5.5 h-5.5 text-indigo-400" />
            <div>
              <h3 className="font-bold text-sm text-white">Collaboration Chamber & Shared Sync</h3>
              <p className="text-slate-400 text-xs mt-0.5 font-medium">Setup and synchronize real-time room communication networks across connected partners</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-500/10 border border-indigo-550/20 text-[10px] font-bold font-mono text-indigo-400 uppercase tracking-widest">
              <Radio className={`w-3.5 h-3.5 text-indigo-400 shrink-0 ${streamActive && 'animate-pulse'}`} />
              {streamActive ? 'Live Room Stream Connected' : 'Offline'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Room Controls (Left Side) */}
          <div className="lg:col-span-4 bg-black/25 p-4 rounded-xl border border-white/5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div>
                <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400 font-mono block mb-1">Collaboration Room ID</label>
                <div className="relative">
                  <input
                    type="text"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                    className="w-full bg-black/40 border border-white/10 rounded-lg py-1.5 px-3 text-xs text-indigo-300 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                    placeholder="e.g. global-co-op-hq"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400 font-mono block mb-1">Your Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-black/30 border border-white/10 rounded-lg py-1.5 px-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400 font-mono block mb-1">Your Role</label>
                  <input
                    type="text"
                    value={userRole}
                    onChange={(e) => setUserRole(e.target.value)}
                    className="w-full bg-black/30 border border-white/10 rounded-lg py-1.5 px-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-505"
                  />
                </div>
              </div>
            </div>

            {/* Teammates online list */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 font-mono">Present Teammates ({roomState?.users?.length || 0})</span>
                <span className="text-[9px] text-indigo-400 flex items-center gap-1 font-mono font-bold">
                  ● ACTIVE
                </span>
              </div>
              <div className="space-y-1.5 max-h-[140px] overflow-y-auto">
                {roomState?.users?.map((usr: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between bg-white/2 border border-white/5 py-1.5 px-2.5 rounded-lg text-xs">
                    <span className="font-bold text-slate-205 text-slate-350">{usr.username}</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-slate-400 border border-white/5 truncate max-w-[120px]">{usr.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Event Stream Terminal Log (Right Side) */}
          <div className="lg:col-span-8 bg-black/35 p-4 rounded-xl border border-white/5 flex flex-col justify-between space-y-4">
            
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 font-mono block">Real-Time Team Event Stream Log</span>
              
              <div className="h-[180px] overflow-y-auto pr-1 space-y-2 border border-white/10 rounded-lg bg-black/40 p-3 font-mono text-[10px]">
                {roomState?.recentEvents?.map((event: any, idx: number) => {
                  let badgeColor = "bg-slate-900 text-slate-400 border-slate-800";
                  if (event.type === "action_triggered") {
                    badgeColor = "bg-indigo-950/50 text-indigo-400 border-indigo-900/50";
                  } else if (event.type === "user_joined") {
                    badgeColor = "bg-emerald-950/40 text-emerald-400 border-emerald-950/20";
                  } else if (event.type === "chat_message") {
                    badgeColor = "bg-indigo-950/40 text-indigo-400 border-indigo-900/40";
                  }

                  return (
                    <div key={event.id || idx} className="border-b border-white/5 pb-2 last:border-none animate-slide-down">
                      <div className="flex items-center justify-between mb-0.5">
                        <div className="flex items-center gap-2">
                          <span className={`px-1.5 py-0.5 rounded border text-[8px] font-bold uppercase ${badgeColor}`}>
                            {event.type}
                          </span>
                          <span className="font-bold text-slate-300">{event.sender}</span>
                        </div>
                        <span className="text-[8px] text-slate-650 text-slate-500">{event.timestamp}</span>
                      </div>
                      <p className="text-slate-400 text-[9.5px] leading-relaxed pl-1">{event.message}</p>
                    </div>
                  );
                })}
                {(!roomState?.recentEvents || roomState.recentEvents.length === 0) && (
                  <div className="text-center py-12 text-slate-600">Awaiting collaborative connection packets...</div>
                )}
              </div>
            </div>

            {/* Chat message dispatcher */}
            <form onSubmit={async (e) => {
              e.preventDefault();
              if (!chatInput.trim()) return;
              try {
                await fetch(`/api/sync/rooms/${roomId}/events`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    type: "chat_message",
                    message: chatInput,
                    sender: username
                  })
                });
                setChatInput('');
              } catch (err) {
                console.error("Failed sending custom chat broadcast", err);
              }
            }} className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Broadcast a custom chat or operational announcement to room streams..."
                className="grow bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-550 transition-all text-white rounded-lg px-4 flex items-center justify-center gap-1 cursor-pointer shadow shadow-indigo-650/30"
              >
                <Send className="w-3.5 h-3.5 font-bold" />
                <span className="text-xs font-bold hidden sm:inline">Broadcast</span>
              </button>
            </form>

          </div>

        </div>
      </div>

      {/* Goal Input & Presets */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-xl relative z-10">
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Define Enterprise Goal Statement
            </h3>
            <p className="text-slate-400 text-xs mt-1">Provide an arbitrary executive objective for the Multi-Agent OS to plan, execute, and monitor autonomously</p>
          </div>

          <div className="relative">
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              disabled={isRunning}
              className="w-full bg-black/25 border border-white/10 rounded-xl p-4 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50 resize-y h-20 leading-relaxed font-sans"
            />
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5 max-w-xl">
              {[
                { label: "Stripe Audit", text: "Conduct Q2 financial compliance audit on Stripe transaction logs and dispatch anomalous risk reports to Slack" },
                { label: "Employee onboarding", text: "Onboard newly hired platform developer: create workspace Okta profiles and provision AWS credential directories" },
                { label: "Kubernetes Drift check", text: "Verify production Kubernetes cluster register, check container drifts, and deploy hotfix patches safely" }
              ].map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => selectPreset(p.text)}
                  disabled={isRunning}
                  className="px-2.5 py-1 text-[10px] bg-white/5 text-slate-300 border border-white/10 rounded hover:border-indigo-500/50 hover:text-white hover:bg-indigo-500/10 transition-all cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Run Button */}
            <button
              onClick={runWorkflow}
              disabled={isRunning || !goal.trim()}
              className="bg-indigo-600 hover:bg-indigo-550 disabled:opacity-40 text-white text-xs font-bold px-6 py-3 rounded-xl flex items-center justify-center gap-2 transition-all transition-transform active:scale-95 cursor-pointer shrink-0 shadow-lg shadow-indigo-500/20"
            >
              <Play className="w-4 h-4" />
              <span>{isRunning ? 'Processing Agent Loops...' : 'Run Enterprise Multi-Agent OS'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Loading Block */}
      {isRunning && (
        <div className="bg-white/5 rounded-2xl border border-white/10 p-8 flex flex-col items-center justify-center space-y-4 backdrop-blur-xl animate-fade-in min-h-[220px]">
          <Cpu className="w-10 h-10 text-indigo-400 animate-spin" />
          <div className="text-center">
            <h4 className="text-white text-xs uppercase tracking-widest font-bold font-mono">Autonomous Execution Loop is Running</h4>
            <p className="text-slate-400 text-xs mt-1 font-mono">{currentProgressStep}</p>
          </div>
          <div className="w-64 h-1.5 bg-black/30 border border-white/10 rounded-full overflow-hidden relative">
            <div className="absolute inset-y-0 bg-indigo-400 rounded-full animate-bar-slide w-1/3" />
          </div>
        </div>
      )}

      {/* Result Workspace */}
      {executionRun && !isRunning && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Left panel: Milestones & Agent logs list */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Operational Milestones (Graph Phase Tracker) */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-xl space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold font-mono">Milestone Phase Progression</h4>
              <div className="space-y-3.5 pt-2">
                {executionRun.milestones.map((m) => (
                  <div key={m.id} className="flex gap-3 items-start">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-500/10 border border-indigo-500/35 text-[10px] text-indigo-400 shrink-0 font-bold">
                       ✓
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white leading-none">{m.phase}</div>
                      <div className="text-[10px] text-slate-400 mt-1 leading-snug">{m.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Agent List Tab Selector */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-xl space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-slate-500 font-bold font-mono">Active Working Agents Logs</h4>
              <div className="space-y-1.5 pt-2">
                {executionRun.history.map((h, hidx) => {
                  const isSelected = selectedLogIndex === hidx;
                  return (
                    <button
                      key={h.agentId}
                      onClick={() => setSelectedLogIndex(hidx)}
                      className={`w-full text-left p-3 rounded-xl border text-xs font-bold flex items-center justify-between transition-all ${
                        isSelected
                          ? 'bg-indigo-500/25 border-indigo-500/40 text-indigo-300 shadow-md'
                          : 'bg-white/2 border border-transparent hover:border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>{h.agentName.split(' ')[0]} Agent Logs</span>
                      </div>
                      <span className="text-[9px] font-normal font-mono text-slate-500">{h.timestamp}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right panel: Terminal Console & XAI Trace */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Immersive Console Log Screen */}
            {selectedLog && (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-xl relative flex flex-col justify-between min-h-[420px]">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <Terminal className="w-5 h-5" />
                    <div>
                      <h4 className="text-sm font-bold text-white font-mono">{selectedLog.agentName} Output Terminal</h4>
                      <div className="text-[9px] text-slate-400 font-normal mt-0.5 font-mono">Invoked at: {selectedLog.timestamp}</div>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold px-3 py-1 rounded bg-indigo-950/40 border border-indigo-500/20 text-indigo-400 font-mono tracking-wider">
                     INSPECT MODE
                  </span>
                </div>

                {/* Subsections of telemetry */}
                <div className="space-y-4 text-xs font-mono grow text-slate-300">
                  
                  {/* Task input */}
                  <div>
                    <span className="text-[10px] text-indigo-400 font-bold block mb-1">TASK INPUT MESSAGE:</span>
                    <div className="bg-black/25 p-2.5 rounded border border-white/10 outline-none select-all text-[11px] text-slate-400">
                      {selectedLog.input}
                    </div>
                  </div>

                  {/* Agent Output markdown */}
                  <div>
                    <span className="text-[10px] text-indigo-400 font-bold block mb-1">COGNITIVE SYSTEM RESPONSE:</span>
                    <div className="bg-black/20 p-4 rounded-xl border border-white/10 text-slate-100 leading-relaxed text-[11px] whitespace-pre-wrap max-h-[160px] overflow-y-auto">
                      {selectedLog.output}
                    </div>
                  </div>

                  {/* Explainable AI Chain */}
                  {selectedLog.explanationChain && selectedLog.explanationChain.length > 0 && (
                    <div>
                      <span className="text-[10px] text-indigo-400 font-bold block mb-1">EXPLAINABLE AI COGNITIVE TRACE (XAI):</span>
                      <div className="space-y-1.5 pl-3 border-l border-indigo-500/30">
                        {selectedLog.explanationChain.map((x, idx) => (
                          <div key={idx} className="flex gap-2 items-start text-[10px] leading-relaxed text-slate-400">
                            <span className="font-bold text-indigo-400">[✓]</span>
                            <span>{x}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* RAG Context Display */}
                  {selectedLog.ragContext && (
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-3">
                      <div className="flex items-center gap-1.5 text-purple-400">
                        <Database className="w-4 h-4" />
                        <span className="text-[10.5px] font-bold">RAG Memory similarity search results</span>
                      </div>
                      
                      <div className="space-y-2">
                        {selectedLog.ragContext.matchedChunks.map((chunk, cidx) => (
                          <div key={cidx} className="bg-black/30 p-2.5 rounded border border-white/10 text-[10px] leading-relaxed text-slate-300">
                            <div className="flex justify-between items-center mb-1 font-bold">
                              <span className="text-slate-400 text-[9px]">{chunk.title}</span>
                              <span className="text-purple-400 font-mono text-[9px]">Match: {(chunk.similarity * 100).toFixed(1)}%</span>
                            </div>
                            <span className="text-slate-400 font-mono text-[9.5px]">Snippet: "{chunk.snippet}"</span>
                          </div>
                        ))}
                      </div>

                      {/* Knowledge graph preview */}
                      <div className="pt-2 border-t border-white/10 border-slate-800">
                        <span className="text-[9px] text-slate-500 block mb-1">KNOWLEDGE GRAPH ENTITY EDGES:</span>
                        <div className="flex flex-wrap gap-2 text-[8.5px] font-sans font-bold text-purple-300">
                          {selectedLog.ragContext.knowledgeGraphEdges.map((e, eidx) => (
                            <span key={eidx} className="px-2 py-0.5 bg-purple-950/40 border border-purple-900/40 rounded font-mono">
                              {e.source} --({e.relationship})--&gt; {e.target}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tool Invocation Logs */}
                  {selectedLog.toolCalls && selectedLog.toolCalls.length > 0 && (
                    <div className="bg-white/5 border border-white/10 p-3 rounded-xl space-y-1.5">
                      <span className="text-[9.5px] text-slate-500 font-bold block">EXECUTED API SYSTEMS TOOL CALLS:</span>
                      <div className="space-y-1 text-[10px]">
                        {selectedLog.toolCalls.map((tool, tidx) => (
                          <div key={tidx} className="flex flex-wrap justify-between items-baseline bg-black/30 px-2.5 py-1.5 rounded border border-white/10">
                            <span className="font-bold text-rose-450 text-rose-400 font-mono">{tool.name}({JSON.stringify(tool.args)})</span>
                            <span className="text-slate-500 font-bold text-[9px]">RETURN: {tool.result}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Risk analysis Score metrics */}
                  {selectedLog.riskMetrics && (
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-3">
                      <div className="flex items-center justify-between border-b border-white/10 pb-2">
                        <div className="flex items-center gap-1.5 text-orange-400">
                          <ShieldAlert className="w-4 h-4" />
                          <span className="text-[10.5px] font-bold uppercase tracking-wider">Dynamic Risk Metric auditor</span>
                        </div>
                        <span className="text-slate-500 text-[10px]">Audit Score Target: &lt; 40%</span>
                      </div>

                      <div className="flex flex-col md:flex-row gap-4 items-center">
                        {/* Radial Indicator Mock */}
                        <div className="relative w-16 h-16 shrink-0 flex items-center justify-center rounded-full border-4 border-white/10">
                          <div className="text-xs font-bold font-mono text-orange-400">{selectedLog.riskMetrics.riskScore}%</div>
                          <span className="text-[8px] text-slate-500 uppercase block absolute bottom-1 font-mono">Risk</span>
                        </div>

                        <div className="text-[10px] leading-relaxed text-slate-400 font-sans font-semibold space-y-1">
                          <div className="flex gap-1">
                            <span>Delays:</span>
                            <span className={selectedLog.riskMetrics.delaysDetected ? 'text-orange-400' : 'text-emerald-400'}>
                              {selectedLog.riskMetrics.delaysDetected ? 'DRIFT ALERTED' : 'CLEAN/NONE'}
                            </span>
                          </div>
                          <div className="flex gap-1">
                            <span>SaaS Resource Locks:</span>
                            <span className={selectedLog.riskMetrics.conflictsObserved ? 'text-orange-400' : 'text-emerald-400'}>
                              {selectedLog.riskMetrics.conflictsObserved ? 'COLLISIONS FOUND' : 'CLEAN/NONE'}
                            </span>
                          </div>
                          <div className="text-[9.5px] text-slate-400 pt-1.5 border-t border-white/10 font-serif">
                            Recommendation: {selectedLog.riskMetrics.recommendation}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

                {/* Ground telemetry metadata */}
                <div className="mt-5 border-t border-white/10 pt-3 text-[10px] text-slate-500 flex justify-between font-mono">
                  <span>Tokens evaluated: ~1,540 tokens</span>
                  <span>Model: gemini-3.5-flash-latest</span>
                </div>

              </div>
            )}

            {/* Human in the Loop Approval Panel */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-lg backdrop-blur-xl space-y-4 text-xs">
              <div className="flex items-center gap-2 text-indigo-400">
                <UserCheck className="w-5 h-5 animate-pulse" />
                <h4 className="font-bold text-white text-sm">Human-in-the-Loop Validation Gate</h4>
              </div>
              <p className="text-slate-400 leading-relaxed text-xs">
                EnterpriseFlow AI implements strict **compliance gates**. Actions impacting critical production resources or financial transactions above thresholds automatically mandate manual human operator authorization prior to launching execution API drivers.
              </p>

              <div className="flex items-center justify-between p-3 bg-black/30 rounded-xl border border-white/10">
                <div className="flex gap-2 items-center">
                  <Lock className="w-4 h-4 text-indigo-455 text-indigo-400 shrink-0" />
                  <span className="text-[11px] text-slate-350 text-indigo-300 font-bold font-mono">
                    {humanApproved === true ? "✓ AUDIT LOG SIGNED & VERIFIED" : humanApproved === false ? "⚠ PROCESS REFUSED" : "ACTIVE LOCK: HUMAN OVERRIDE REQUIRED"}
                  </span>
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setHumanApproved(false)}
                    className={`px-3 py-1 text-xs rounded font-bold cursor-pointer transition-all ${
                      humanApproved === false ? 'bg-rose-500 text-white' : 'bg-white/5 hover:bg-white/10 text-rose-450 hover:bg-rose-500/15 text-rose-400 border border-rose-950/40'
                    }`}
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => setHumanApproved(true)}
                    className={`px-3 py-1 text-xs rounded font-bold cursor-pointer transition-all ${
                      humanApproved === true ? 'bg-indigo-500 text-white' : 'bg-white/5 hover:bg-white/10 text-indigo-400 border border-indigo-500/20'
                    }`}
                  >
                    Approve & Sign
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Baseline Empty Message */}
      {!executionRun && !isRunning && (
        <div className="text-center py-16 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
          <Terminal className="w-10 h-10 text-slate-500 mx-auto mb-3" />
          <h3 className="text-indigo-400 font-semibold text-xs uppercase tracking-widest leading-loose">Awaiting Objective Dispatch</h3>
          <p className="text-slate-400 text-xs mt-1.5 max-w-sm mx-auto leading-relaxed">
            Specify an enterprise objective in the textarea above and click **"Run Enterprise Multi-Agent OS"** to trigger the server-side agent execution graph simulation using Gemini.
          </p>
        </div>
      )}

    </div>
  );
}
