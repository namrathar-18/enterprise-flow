/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Cpu, Terminal, Layers, Settings, BookOpen, GraduationCap, ChevronRight, FileCode, Landmark, Briefcase } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Diagrams from './components/Diagrams';
import SpecViewer from './components/SpecViewer';
import Playground from './components/Playground';
import AcademicStartup from './components/AcademicStartup';

export default function App() {
  const [activeTab, setActiveTab] = useState<'sandbox' | 'diagrams' | 'spec' | 'playground' | 'academic'>('sandbox');

  return (
    <div className="min-h-screen bg-[#0A0C10] font-sans text-slate-200 flex flex-col justify-between selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      
      {/* Mesh Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/25 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-900/15 blur-[150px] rounded-full"></div>
      </div>

      {/* Upper Navigation and Branding */}
      <div className="relative z-10">
        <header className="border-b border-white/10 bg-white/5 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Cpu className="w-5.5 h-5.5 text-white stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-semibold text-white tracking-tight">EnterpriseFlow <span className="text-indigo-400">AI</span></h1>
                  <div className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-emerald-405 bg-emerald-400 rounded-full animate-pulse"></div>
                    <span className="text-[9px] font-bold tracking-widest text-emerald-400 uppercase font-mono">OS v1.0.0</span>
                  </div>
                </div>
                <p className="text-slate-400 text-xs mt-0.5 font-medium">Multi-Agent AI Workflow Operating System & Strategic Blueprints</p>
              </div>
            </div>

            {/* Tabs Selector */}
            <nav className="flex bg-white/5 p-1 rounded-xl border border-white/10 w-full md:w-auto overflow-x-auto backdrop-blur-md">
              {[
                { id: 'sandbox', label: 'Live Sandbox Console', icon: Terminal },
                { id: 'diagrams', label: 'Architecture & Diagrams', icon: Layers },
                { id: 'playground', label: 'Prompt Engineering Lab', icon: Settings },
                { id: 'spec', label: '40 Spec Deliverables', icon: FileCode },
                { id: 'academic', label: 'Academic & Pitch Pack', icon: GraduationCap }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      activeTab === tab.id
                        ? 'bg-indigo-500/20 text-indigo-300 rounded-lg border border-indigo-500/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </header>

        {/* Main Interface Wrapper */}
        <main className="max-w-7xl mx-auto px-4 py-8 space-y-8 relative z-10">
          
          {/* Quick Informational Guide Cards (Only displays in sandbox view) */}
          {activeTab === 'sandbox' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex gap-4 backdrop-blur-xl relative overflow-hidden group hover:border-indigo-500/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/5">
                  <GraduationCap className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">For B.Tech / MCA Students</h3>
                  <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
                    Showcase this fully dynamic multi-agent simulation as your final-year project. Use the **UML Class Diagrams**, **PostgreSQL database maps** and **REST API schemas** to demonstrate design mastery.
                  </p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex gap-4 backdrop-blur-xl relative overflow-hidden group hover:border-cyan-500/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-lg shadow-cyan-500/5">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Academic Journals Preperation</h3>
                  <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
                    Access our prepared **IEEE publication structure**, **patent claims definitions**, and **Examiner Viva-Voice Questions** cards to publish papers or ace defense reviews seamlessly.
                  </p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex gap-4 backdrop-blur-xl relative overflow-hidden group hover:border-purple-500/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/5">
                  <Briefcase className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">VC Startup Readiness</h3>
                  <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
                    Convert this MVP blueprint into a venture-backed startup. Examine slide metrics inside the **Startup Pitch Deck Viewer** and evaluate margins on the **Gemini Token pricing calculator**.
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* Renders Selected View Tab */}
          <div className="animate-fade-in relative z-10">
            {activeTab === 'sandbox' && <Dashboard />}
            {activeTab === 'diagrams' && <Diagrams />}
            {activeTab === 'spec' && <SpecViewer />}
            {activeTab === 'playground' && <Playground />}
            {activeTab === 'academic' && <AcademicStartup />}
          </div>

        </main>
      </div>

      {/* Global Branding Footer */}
      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-500 font-mono mt-12 bg-black/20 backdrop-blur-md relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>EnterpriseFlow AI Multi-Agent Sandbox OS. All Blueprints Open-Source.</span>
          <span className="text-[10px] text-slate-600">Designed for final-year projects, research publications, and seed pitch validation.</span>
        </div>
      </footer>

    </div>
  );
}
