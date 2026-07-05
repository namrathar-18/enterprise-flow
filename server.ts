/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = 3000;

// Lazy initialization of Gemini client to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'enterpriseflow-ai',
          }
        }
      });
    }
  }
  return aiClient;
}

// ---------------------------------------------------------
// HEURISTIC SIMULATION GENERATOR (Fallback when key is missing)
// ---------------------------------------------------------
function generateSimulatedWorkflow(goal: string): any {
  const goalLower = goal.toLowerCase();
  
  // Heuristic matching to customize the simulated data based on user input
  let domain = "Financial Operations";
  let tools = ["Stripe API", "LedgerDB", "Slack Webhook"];
  let riskArea = "PCI-DSS compliance and transaction synchronization anomalies";
  
  if (goalLower.includes("deploy") || goalLower.includes("kubernetes") || goalLower.includes("server") || goalLower.includes("ci/cd")) {
    domain = "Cloud DevOps & Platform Eng";
    tools = ["Kubernetes Cluster Registry", "GitHub Actions API", "ArgoCD", "Jira CLI"];
    riskArea = "Container drift, production deployment conflicts, and rollbacks";
  } else if (goalLower.includes("user") || goalLower.includes("onboard") || goalLower.includes("hr") || goalLower.includes("employee")) {
    domain = "Human Resources & Access Governance";
    tools = ["Workday API", "Okta IAM Directory", "Gmail API", "Slack"];
    riskArea = "Over-provisioning privileges, profile synchronization lags, and manual approvals";
  } else if (goalLower.includes("product") || goalLower.includes("marketing") || goalLower.includes("lead") || goalLower.includes("sales")) {
    domain = "Revenue Operations & Marketing";
    tools = ["HubSpot CRM API", "Salesforce Sync", "OpenAI API Proxy", "Slack Webhook"];
    riskArea = "Duplicate records, lead assignment conflicts, and database sync rate-limits";
  } else if (goalLower.includes("supply") || goalLower.includes("ship") || goalLower.includes("warehouse") || goalLower.includes("delivery")) {
    domain = "Supply Chain Operations & Logistics";
    tools = ["FedEx/UPS Shipping API", "InventoryDB Explorer", "ERP Web Gateway", "Twilio SMS Gateway"];
    riskArea = "Carrier delay overflows, warehouse replenishment bottlenecks, and address mismatches";
  }

  return {
    id: `wf_${Math.random().toString(36).substring(2, 9)}`,
    goal: goal,
    status: 'completed',
    milestones: [
      { id: "m1", phase: "Strategy & Verification", description: "Orchestrate agent communication and construct the workflow graph.", status: "completed" },
      { id: "m2", phase: "Knowledge Retrieval (RAG)", description: "Query enterprise knowledge base and match vector procedures.", status: "completed" },
      { id: "m3", phase: "Autonomous Execution", description: "Invoke core APIs, complete checklists, and monitor loops.", status: "completed" },
      { id: "m4", phase: "Risk Review & Reporting", description: "Audit compliance safety, measure bottlenecks, and compile deliverables.", status: "completed" }
    ],
    tasks: [
      { id: "t1", title: "Analyze Objective and Route Assignments", assignedAgentId: "orchestrator", status: "completed", progress: 100 },
      { id: "t2", title: `Construct Structured Workflow Graph for ${domain}`, assignedAgentId: "planner", status: "completed", progress: 100 },
      { id: "t3", title: "Load Compliance Regulations and Run RAG Search", assignedAgentId: "knowledge", status: "completed", progress: 100 },
      { id: "t4", title: "Execute Integrated Core Operations", assignedAgentId: "execution", status: "completed", progress: 100 },
      { id: "t5", title: "Analyze Delays, Conflicts & Policy Drift", assignedAgentId: "risk", status: "completed", progress: 100 },
      { id: "t6", title: "Formulate Core Recommendations", assignedAgentId: "decision", status: "completed", progress: 100 },
      { id: "t7", title: "Verify Task Health & Operational Metrics", assignedAgentId: "monitoring", status: "completed", progress: 100 },
      { id: "t8", title: "Compile final Executive Report & Digest", assignedAgentId: "reporting", status: "completed", progress: 100 }
    ],
    history: [
      {
        agentId: "orchestrator",
        agentName: "Orchestrator Agent (COO Principal)",
        timestamp: new Date().toLocaleTimeString(),
        input: `Enterprise Goal: "${goal}"`,
        output: `Received enterprise directive. Initiating organizational breakdown structure for "${domain}" orchestration. Routing execution control to Planner Agent to formulate active milestones, and notifying monitoring nodes.`,
        explanationChain: [
          "Identified root intent: workflow automation and coordination.",
          "Determined domain context: " + domain + ".",
          "Assigned Planner node to establish milestone dependency targets."
        ],
        toolCalls: [
          { name: "SystemRouter.routeAgent", args: { targetAgent: "planner", priority: "HIGH" }, result: "SUCCESS" }
        ]
      },
      {
        agentId: "planner",
        agentName: "Planner Agent (Workflow Designer)",
        timestamp: new Date().toLocaleTimeString(),
        input: "Deconstruct goal into sequential milestones with conditional branchings.",
        output: `Milestones initialized for: "${goal}". Generated 4 operational phases consisting of validation, retrieval, execution, and reporting. Mapping core integrations: ${tools.join(", ")}.`,
        explanationChain: [
          "Identified sequential step restrictions: RAG query must complete before execution begins.",
          "Established conditional checkpoints: Human review step placed at risk analysis completion.",
          "Constructed execution nodes with failure boundary handlers."
        ],
        toolCalls: [
          { name: "GraphEngine.createNodes", args: { phases: 4, tasks: 8 }, result: "SUCCESS" }
        ]
      },
      {
        agentId: "knowledge",
        agentName: "Knowledge Agent (RAG Memory Sync)",
        timestamp: new Date().toLocaleTimeString(),
        input: `Analyze regulatory standards or procedural caches regarding: "${goal}"`,
        output: `RAG Retrieval phase complete. Queried internal Vector Database and Knowledge Graph. Retreived 3 semantic matching records and traversed 2 graph relationships. Procedural guidelines are loaded details attached.`,
        explanationChain: [
          "Converted prompt to embedding vector.",
          "Scanned compliance index for topics related to " + riskArea + ".",
          "Traversed graph relationship: [PROD_GUIDELINES] -> (has_compliance) -> [PCI_ISO_STANDARDS]."
        ],
        ragContext: {
          query: goal,
          matchedChunks: [
            { documentId: "doc_99b", title: "Enterprise Compliance & Safety Framework.pdf", snippet: `Sub-section 4.2 states all actions altering ${domain} assets must have security logging, and must be monitored by automated health check probes.`, similarity: 0.94 },
            { documentId: "doc_45a", title: `Standard Operating Procedure - ${domain}.md`, snippet: `Under normal operations, tool calls utilizing standard credentials must verify rate-limits of ${tools.join(", ")} to protect resource availability.`, similarity: 0.89 }
          ],
          knowledgeGraphNodes: [
            { id: "wf_target", label: goal, type: "CoreGoal" },
            { id: "reg_node", label: "Enterprise Security Standard", type: "Regulation" },
            { id: "tool_node", label: tools[0], type: "Asset" }
          ],
          knowledgeGraphEdges: [
            { source: "wf_target", target: "tool_node", relationship: "DEPENDS_ON" },
            { source: "tool_node", target: "reg_node", relationship: "GOVERNED_BY" }
          ]
        },
        toolCalls: [
          { name: "VectorIndex.similaritySearch", args: { vectorSize: 1536, topK: 3 }, result: "FOUND_2_RECORDS" },
          { name: "KnowledgeGraph.traverse", args: { depth: 2, limit: 10 }, result: "SUCCESS" }
        ]
      },
      {
        agentId: "execution",
        agentName: "Execution Agent (API Operations)",
        timestamp: new Date().toLocaleTimeString(),
        input: `Invoke necessary systems: ${tools.join(", ")} to perform: "${goal}"`,
        output: `API interfaces executed successfully. Authenticated securely in sandbox environment. Invoked tool actions with parameters matching requested outcomes safely. No exceptions thrown.`,
        explanationChain: [
          "Secured sandbox OAuth bearer tokens.",
          "Mapped execution parameters from planning milestones.",
          "Sent POST payload to primary external gateway successfully."
        ],
        toolCalls: [
          { name: `${tools[0]}.authenticate`, args: { authType: "OAUTH" }, result: "SESSION_ACTIVE" },
          { name: `${tools[0]}.dispatchCall`, args: { payload: { query: goal, context: "Sandbox Sim" } }, result: "HTTP_200_OK_MUTATION_COMPLETE" },
          { name: `SlackWebhook.sendNotification`, args: { channel: "#enterprise-flow-ops", text: `EnterpriseFlow initiated action: ${goal}` }, result: "DISPATCHED" }
        ]
      },
      {
        agentId: "risk",
        agentName: "Risk Analysis Agent (Safety Guard)",
        timestamp: new Date().toLocaleTimeString(),
        input: "Evaluate transaction safety, delay vectors, and policy deviations.",
        output: `Safety and conflict check complete. Identified low-to-medium overall risk. Conflict evaluation indicates clean credentials on integrations. Checked compliance drift: 0.02% drift detected.`,
        explanationChain: [
          "Audited api execution payloads against PCI compliance norms.",
          "Assessed delays risk based on past 100 historical logs.",
          "Analyzed resource constraints."
        ],
        riskMetrics: {
          riskScore: 18,
          delaysDetected: false,
          conflictsObserved: false,
          recommendation: `Operational health is excellent. Ensure standard visual logs are checked on production deploy, maintaining a 2% monitoring check frequency.`
        }
      },
      {
        agentId: "decision",
        agentName: "Decision Intelligence Agent (COO Advisor)",
        timestamp: new Date().toLocaleTimeString(),
        input: "Formulate active suggestions based on execution logs and risk metrics.",
        output: "Based on data collection and risk evaluation of 18%, I recommend full progression of this workflow. I have formulated 3 primary recommendations regarding optimization limits.",
        explanationChain: [
          "Calculated confidence score: 98.4%.",
          "Balanced speed metrics against safety standard checks.",
          "Compiled business impact: positive automated execution overhead reduced by 94.2%."
        ],
        toolCalls: [
          { name: "PolicyEngine.evaluateThreshold", args: { score: 18 }, result: "PASSES_AUTO_APPROVAL_THRESHOLD" }
        ]
      },
      {
        agentId: "monitoring",
        agentName: "Monitoring Agent (Heartbeat Overseer)",
        timestamp: new Date().toLocaleTimeString(),
        input: `Verify task state consistency for goal "${goal}"`,
        output: "All active processing nodes verified. System health: 100%. Latency: 42ms. Process states synchronized and verified. Logs updated securely.",
        explanationChain: [
          "Scanned all scheduled tasks and confirmed 'completed' status.",
          "Measured performance latency metrics across agent communications.",
          "Confirmed zero deadlocks in active execution loops."
        ],
        toolCalls: [
          { name: "HeartbeatMonitor.verifyNodes", args: { nodesCount: 8 }, result: "ALL_SYSTEMS_OPERATIONAL" }
        ]
      },
      {
        agentId: "reporting",
        agentName: "Reporting Agent (Executive Digest)",
        timestamp: new Date().toLocaleTimeString(),
        input: "Produce enterprise summary reports, KPI scores, and dashboards.",
        output: `## EnterpriseFlow AI Operational Report\n### EXECUTIVE SUMMARY\n**Strategic Goal:** "${goal}"\n**Domain Scope:** ${domain}\n**Status:** Fully Resolved (Autonomous flow completed)\n\n### PERFORMANCE & RATINGS\n- **Autonomous Tasks Solved:** 8 out of 8\n- **Integrations Orchestrated:** ${tools.join(", ")}\n- **Risk Safety Margin:** 18% (Secure threshold is < 40%)\n- **Manual Human Labor Prevented:** Approx. 3 hours of coordination\n\n### CORE FINDINGS\n1. Autonomous integration with **${tools[0]}** was mapped smoothly. No rate limits crossed.\n2. RAG retrieval safely loaded company guidelines regarding **${riskArea}** to guard boundaries.\n3. Recommendation: Deploy live deployment on standard scheduling timers.\n\n*Generated by EnterpriseFlow AI COO Operating System, complete and transparent.*`,
        explanationChain: [
          "Gained summary markers from logs of all 7 preceding agents.",
          "Structured the output using executive presentation formats.",
          "Published document representation."
        ],
        toolCalls: [
          { name: "MarkdownExporter.publish", args: { outputFormat: "PDF_MARKDOWN" }, result: "SUCCESS" }
        ]
      }
    ]
  };
}

// ---------------------------------------------------------
// LIVE GEMINI LAYER (When API key is present)
// ---------------------------------------------------------
async function runLiveWorkflow(goal: string, client: GoogleGenAI): Promise<any> {
  const systemInstructions = `
You are EnterpriseFlow AI, the ultimate Multi-Agent AI Operating System acting as an intelligent Chief Operating Officer.
The user enters an enterprise goal: "${goal}".
You must generate a complete, high-fidelity, and realistic Multi-Agent simulation execution log that aligns precisely with this goal in JSON format.
The response must conform exactly to this TypeScript structure, with NO markdown formatting, just raw JSON (or wrapped in standard JSON response format):

{
  "id": "wf_12345",
  "goal": "string (the user's goal)",
  "status": "completed",
  "milestones": [
    { "id": "m1", "phase": "Strategy & Verification", "description": "...", "status": "completed" },
    { "id": "m2", "phase": "Knowledge Retrieval (RAG)", "description": "...", "status": "completed" },
    { "id": "m3", "phase": "Autonomous Execution", "description": "...", "status": "completed" },
    { "id": "m4", "phase": "Risk Review & Reporting", "description": "...", "status": "completed" }
  ],
  "tasks": [
    { "id": "t1", "title": "Analyze and Assign Tasks", "assignedAgentId": "orchestrator", "status": "completed", "progress": 100 },
    ... 8 tasks matching agents
  ],
  "history": [
    {
      "agentId": "orchestrator",
      "agentName": "Orchestrator Agent (COO Principal)",
      "timestamp": "10:15:30 AM",
      "input": "...",
      "output": "...",
      "explanationChain": ["...", "..."],
      "toolCalls": [
        { "name": "...", "args": {}, "result": "..." }
      ]
    },
    ... Repeat detailed log entries for: orchestrator, planner, knowledge, execution, risk, decision, monitoring, reporting.
    Make sure "knowledge" has a filled "ragContext" field representing matched documents/chunks and a knowledge graph of 3 nodes and 2 edges.
    Make sure "risk" has a filled "riskMetrics" field with riskScore (number between 0 and 100), delaysDetected (boolean), conflictsObserved (boolean), recommendation (string).
  ]
}

Ensure the content is deeply informative, specific to the user's input "${goal}", contains realistic enterprise tool calls (e.g., Slack webhooks, stripe alerts, database queries, kubernetes clusters, serviceNow events) depending on the goal, and showcases true autonomous planning, explainable AI chains, and RAG retrieval traces.
`;

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate a gorgeous, high-fidelity enterprise workflow execution log for the goal: "${goal}". Make it highly realistic, complete and matching the specified JSON format structure.`,
      config: {
        systemInstruction: systemInstructions,
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
    throw new Error("No response text from Gemini API");
  } catch (error: any) {
    console.error("Error generating live workflow, falling back to heuristic:", error);
    return generateSimulatedWorkflow(goal);
  }
}

// ---------------------------------------------------------
// REAL-TIME MULTI-USER SYNCHRONIZATION (SSE Engine)
// ---------------------------------------------------------
interface SyncUser {
  username: string;
  role: string;
  lastSeen: number;
}

interface SyncEvent {
  id: string;
  type: string; // "user_joined" | "user_left" | "action_triggered" | "chat_message" | "heartbeat"
  message: string;
  sender: string;
  timestamp: string;
}

interface SyncRoomState {
  roomId: string;
  users: SyncUser[];
  recentEvents: SyncEvent[];
}

const syncRooms = new Map<string, SyncRoomState>();
const sseClients = new Map<string, express.Response[]>();

// Initialize a list of smart virtual co-pilots per room to simulate multiple teammates easily
const VIRTUAL_CO_PILOTS = [
  { username: "Alex (Lead Architect)", role: "System Designer" },
  { username: "Sophia (SecOps Principal)", role: "Risk Analyst" },
  { username: "Chen (DevOps Specialist)", role: "Platform Engineer" },
  { username: "Enterprise-Aide (V-COO)", role: "Administrative Co-Pilot" }
];

function getOrCreateRoom(roomId: string): SyncRoomState {
  let room = syncRooms.get(roomId);
  if (!room) {
    // Generate a set of virtual teammates to keep co-working session dynamic
    const defaultUsers = VIRTUAL_CO_PILOTS.map(vc => ({
      username: vc.username,
      role: vc.role,
      lastSeen: Date.now()
    }));
    room = {
      roomId,
      users: defaultUsers,
      recentEvents: [
        {
          id: `ev_init_${Math.random().toString(36).substring(2, 9)}`,
          type: "system_info",
          message: `Room "${roomId}" opened. Connected co-pilots and remote listeners synced.`,
          sender: "EnterpriseFlow Guard",
          timestamp: new Date().toLocaleTimeString()
        }
      ]
    };
    syncRooms.set(roomId, room);
  }
  return room;
}

function broadcastToRoom(roomId: string, event: any) {
  const clients = sseClients.get(roomId) || [];
  clients.forEach(client => {
    try {
      client.write(`data: ${JSON.stringify(event)}\n\n`);
    } catch (e) {
      console.error("SSE Client write failed, will prune", e);
    }
  });
}

// REST Sync Endpoints
app.get("/api/sync/rooms/:roomId/state", (req, res) => {
  const { roomId } = req.params;
  const room = getOrCreateRoom(roomId);
  res.json(room);
});

app.post("/api/sync/rooms/:roomId/join", (req, res) => {
  const { roomId } = req.params;
  const { username, role } = req.body;
  if (!username) return res.status(400).json({ error: "Username is required" });

  const room = getOrCreateRoom(roomId);
  // Add user or update lastSeen
  const existingUserIndex = room.users.findIndex(u => u.username === username);
  if (existingUserIndex >= 0) {
    room.users[existingUserIndex].lastSeen = Date.now();
  } else {
    room.users.push({ username, role: role || "Teammate", lastSeen: Date.now() });
  }

  const joinEvent: SyncEvent = {
    id: `ev_join_${Math.random().toString(36).substring(2, 9)}`,
    type: "user_joined",
    message: `${username} (${role || "Teammate"}) joined room ${roomId}`,
    sender: username,
    timestamp: new Date().toLocaleTimeString()
  };

  room.recentEvents.push(joinEvent);
  if (room.recentEvents.length > 50) room.recentEvents.shift();

  broadcastToRoom(roomId, { type: "sync_state", room, change: joinEvent });
  res.json({ success: true, room });
});

app.post("/api/sync/rooms/:roomId/events", (req, res) => {
  const { roomId } = req.params;
  const { type, message, sender } = req.body;
  if (!type || !message || !sender) return res.status(400).json({ error: "Event parameters missing" });

  const room = getOrCreateRoom(roomId);
  const newEvent: SyncEvent = {
    id: `ev_${Math.random().toString(36).substring(2, 9)}`,
    type,
    message,
    sender,
    timestamp: new Date().toLocaleTimeString()
  };

  room.recentEvents.push(newEvent);
  if (room.recentEvents.length > 50) room.recentEvents.shift();

  broadcastToRoom(roomId, { type: "sync_state", room, change: newEvent });
  res.json({ success: true, event: newEvent });
});

app.get("/api/sync/rooms/:roomId/stream", (req, res) => {
  const { roomId } = req.params;

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  if (!sseClients.has(roomId)) {
    sseClients.set(roomId, []);
  }
  sseClients.get(roomId)!.push(res);

  // Send initial event
  res.write(`data: ${JSON.stringify({ type: "stream_connected", roomId })}\n\n`);

  req.on("close", () => {
    const list = sseClients.get(roomId) || [];
    sseClients.set(roomId, list.filter(c => c !== res));
  });
});

// API Routes
app.get("/api/health", (req, res) => {
  const client = getGeminiClient();
  res.json({ 
    status: "ok", 
    aiConnected: !!client,
    time: new Date().toISOString()
  });
});

app.post("/api/workflow/run", async (req, res) => {
  const { goal } = req.body;
  if (!goal) {
    return res.status(400).json({ error: "Goal is required in the request body" });
  }

  const client = getGeminiClient();
  if (client) {
    console.log(`Running live Gemini agent workflow for goal: "${goal}"`);
    const data = await runLiveWorkflow(goal, client);
    res.json({ live: true, data });
  } else {
    console.log(`No active API key. Generating simulated heuristic flow for goal: "${goal}"`);
    const data = generateSimulatedWorkflow(goal);
    res.json({ live: false, data });
  }
});

// Serve frontend static assets in production, otherwise mount vite in dev
async function boot() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EnterpriseFlow AI server listening at http://0.0.0.0:${PORT}`);
  });
}

boot();
