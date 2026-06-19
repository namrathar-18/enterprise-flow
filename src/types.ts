/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AgentConfig {
  id: string;
  name: string;
  role: string;
  icon: string; // Lucide icon name
  color: string; // CSS theme class
  systemPrompt: string;
}

export interface WorkflowTask {
  id: string;
  title: string;
  assignedAgentId: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'risk_detected';
  result?: string;
  progress: number;
}

export interface WorkflowMilestone {
  id: string;
  phase: string;
  description: string;
  status: 'pending' | 'completed' | 'active';
}

export interface RAGLog {
  query: string;
  matchedChunks: Array<{
    documentId: string;
    title: string;
    snippet: string;
    similarity: number;
  }>;
  knowledgeGraphNodes: Array<{ id: string; label: string; type: string }>;
  knowledgeGraphEdges: Array<{ source: string; target: string; relationship: string }>;
}

export interface AgentExecutionLog {
  agentId: string;
  agentName: string;
  input: string;
  output: string;
  timestamp: string;
  tokensUsed?: number;
  explanationChain?: string[]; // Explainable AI (XAI)
  toolCalls?: Array<{
    name: string;
    args: any;
    result: string;
  }>;
  ragContext?: RAGLog;
  riskMetrics?: {
    riskScore: number;
    delaysDetected: boolean;
    conflictsObserved: boolean;
    recommendation: string;
  };
}

export interface WorkflowRun {
  id: string;
  goal: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'human_approval_required';
  milestones: WorkflowMilestone[];
  tasks: WorkflowTask[];
  history: AgentExecutionLog[];
  currentStepIndex: number;
  createdAt: string;
}

export interface TableField {
  name: string;
  type: string;
  constraints: string;
  description: string;
}

export interface TableDesign {
  tableName: string;
  purpose: string;
  fields: TableField[];
}

export interface APIDesignEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  endpoint: string;
  description: string;
  requestHeaders?: Record<string, string>;
  requestBody?: string;
  responseBody: string;
}

export interface SpecDeliverable {
  id: string;
  sectionNumber: number;
  title: string;
  category: 'Strategic' | 'Architecture' | 'DataDesign' | 'Implementation' | 'Academic' | 'Startup';
  summary: string;
  detailsMarkdown: string;
}
