// VibeCode & AI Portal — Mock Data
// Frontend-only prototype. No data is persisted.

const PEOPLE = [
  {
    id: "andy",
    name: "Andy",
    initials: "A",
    color: "#e8002d",
    role: "Engineering Manager, Connected Software",
    team: "Connected Software Platform",
    focus: "AI strategy · platform governance · tooling sponsorship",
    bio: "Andy leads a team building connected-vehicle software and champions AI-assisted tooling across the organization. He sponsors several VibeCode initiatives and helps teams navigate the tool-to-app lifecycle.",
    tags: ["AI Strategy", "Platform", "Leadership"],
    projects: [
      { name: "Project Intake Assistant", type: "App", status: "Registered App" },
      { name: "Engineering KPI Dashboard", type: "App", status: "Pilot" },
      { name: "Release Notes Formatter", type: "Tool", status: "Sandbox" }
    ],
    page: "people-andy.html"
  },
  {
    id: "kris",
    name: "Kris",
    initials: "K",
    color: "#1c1c1c",
    role: "Senior Software Engineer, Vehicle Intelligence",
    team: "Vehicle Intelligence Systems",
    focus: "Prompt engineering · developer tools · AI experimentation",
    bio: "Kris is a hands-on VibeCoder who experiments with AI tools for everyday engineering tasks. He builds utilities that improve how the team handles documentation, prompts, and knowledge search.",
    tags: ["Prompt Eng", "Developer Tools", "AI"],
    projects: [
      { name: "PromptLab", type: "Tool", status: "Experimental" },
      { name: "Doc Summarizer", type: "Tool", status: "Sandbox" },
      { name: "AI Knowledge Assistant", type: "App", status: "Pilot" }
    ],
    page: "people-kris.html"
  },
  {
    id: "matt",
    name: "Matt",
    initials: "M",
    color: "#444444",
    role: "Lead Software Architect, Systems Engineering",
    team: "Systems Engineering",
    focus: "Architecture · CI/CD automation · deployment patterns",
    bio: "Matt focuses on the architecture and deployment side of AI-enabled internal tools. He defines patterns for how apps move from prototype to production and maintains the deployment guidance for the portal.",
    tags: ["Architecture", "CI/CD", "Deployment"],
    projects: [
      { name: "Deployment Checklist Tool", type: "Tool", status: "Sandbox" },
      { name: "Pipeline Validator", type: "Tool", status: "Experimental" },
      { name: "Internal App Registry", type: "App", status: "Registered App" }
    ],
    page: "people-matt.html"
  }
];

const MOCK_APPS = [
  {
    id: "app-1",
    name: "Project Intake Assistant",
    purpose: "Automates intake and triage of new engineering project requests using structured forms and AI-assisted categorization.",
    owner: "Andy",
    ownerId: "andy",
    deploymentPath: "Azure-Hosted App",
    status: "Registered App",
    repoUrl: "#",
    liveUrl: "#",
    authRequired: true,
    dbRequired: true,
    environment: "Internal Production",
    description: "Teams submit new project requests through a structured intake form. The assistant uses AI to categorize the request, identify the right reviewers, and route it through the appropriate approval workflow. Reduces manual intake overhead significantly.",
    category: "Workflow Automation"
  },
  {
    id: "app-2",
    name: "AI Knowledge Assistant",
    purpose: "Provides a searchable, AI-augmented knowledge base for engineering teams, surfacing relevant documentation and past decisions.",
    owner: "Kris",
    ownerId: "kris",
    deploymentPath: "Azure-Hosted App",
    status: "Pilot",
    repoUrl: "#",
    liveUrl: "#",
    authRequired: true,
    dbRequired: false,
    environment: "Internal Pilot",
    description: "Engineers ask questions in natural language and receive answers grounded in internal documentation, architecture decision records, and past project notes. Currently piloting with the Vehicle Intelligence team.",
    category: "Knowledge Management"
  },
  {
    id: "app-3",
    name: "Internal App Registry",
    purpose: "Central registry of all internal applications, their owners, deployment targets, and current status.",
    owner: "Matt",
    ownerId: "matt",
    deploymentPath: "Azure-Hosted App",
    status: "Registered App",
    repoUrl: "#",
    liveUrl: "#",
    authRequired: true,
    dbRequired: true,
    environment: "Internal Production",
    description: "A governed catalog of all registered internal apps, maintained by the Systems Engineering team. Feeds data into the VibeCode portal and supports audit and compliance tracking.",
    category: "Governance"
  }
];

const MOCK_TOOLS = [
  {
    id: "tool-1",
    name: "PromptLab",
    purpose: "A lightweight sandbox for testing and refining prompts before using them in production workflows.",
    owner: "Kris",
    ownerId: "kris",
    category: "AI / Prompt Engineering",
    deploymentPath: "Qualified Web Coding Tool",
    status: "Experimental",
    repoUrl: "#",
    liveUrl: "#",
    description: "PromptLab lets engineers iterate on prompts quickly, compare model outputs, and save prompt templates for reuse. Intended as a personal and team sandbox, not a production system."
  },
  {
    id: "tool-2",
    name: "Release Notes Formatter",
    purpose: "Takes raw commit logs and generates structured, human-readable release notes using a consistent team format.",
    owner: "Andy",
    ownerId: "andy",
    category: "Developer Productivity",
    deploymentPath: "Qualified Web Coding Tool",
    status: "Sandbox",
    repoUrl: "#",
    liveUrl: "#",
    description: "Paste in a list of commits or a changelog draft and the tool reformats it to match the team's release notes template. Supports multiple output formats. No authentication required."
  },
  {
    id: "tool-3",
    name: "Doc Summarizer",
    purpose: "Pastes in any internal document or meeting notes and returns a structured summary with key decisions and action items.",
    owner: "Kris",
    ownerId: "kris",
    category: "Productivity / AI",
    deploymentPath: "Qualified Web Coding Tool",
    status: "Sandbox",
    repoUrl: "#",
    liveUrl: "#",
    description: "Built as a personal utility and shared with the team. Useful for summarizing long engineering specs, architecture reviews, or meeting transcripts into a short decision log."
  },
  {
    id: "tool-4",
    name: "Deployment Checklist Tool",
    purpose: "Interactive checklist that walks a team through all deployment prerequisites for a new internal app.",
    owner: "Matt",
    ownerId: "matt",
    category: "Deployment / DevOps",
    deploymentPath: "Qualified Web Coding Tool",
    status: "Sandbox",
    repoUrl: "#",
    liveUrl: "#",
    description: "Guides engineers through the pre-deployment checklist for Azure-hosted apps. Generates a printable sign-off record for the review workflow."
  },
  {
    id: "tool-5",
    name: "Pipeline Validator",
    purpose: "Checks CI/CD pipeline configuration files against internal standards and flags common misconfigurations.",
    owner: "Matt",
    ownerId: "matt",
    category: "Deployment / DevOps",
    deploymentPath: "Qualified Web Coding Tool",
    status: "Experimental",
    repoUrl: "#",
    liveUrl: "#",
    description: "Paste in a pipeline YAML and get a validation report showing which steps are missing, which are non-standard, and what should be fixed before submission."
  }
];

const MOCK_AGENTS = [
  {
    id: "agent-1",
    name: "Future Agent Hosting",
    status: "Coming Soon",
    description: "This space is reserved for hosted and linked AI agents. The hosting model, governance framework, and integration approach are still being defined. Agents may be internally hosted, externally linked, or embedded into existing tools.",
    examples: [
      "Code review assistant agent",
      "Requirements clarification agent",
      "Internal knowledge Q&A agent",
      "Deployment readiness checker"
    ]
  }
];

const ALL_PROJECTS = [
  ...MOCK_TOOLS.map(t => ({ ...t, type: "Tool" })),
  ...MOCK_APPS.map(a => ({ ...a, type: "App" }))
];

const MCP_SERVERS = [
  {
    id: "mcp-nexteer-core",
    name: "Nexteer Core Platform",
    category: "Internal Platform",
    description: "Core Nexteer internal platform MCP server. Provides access to organizational data, employee directory, project metadata, and internal knowledge base.",
    owner: "Platform Engineering",
    status: "Active",
    version: "2.4.1",
    icon: "🏭",
    connectionString: "mcp+https://mcp.internal.nexteer.com/core",
    apiKey: "nxt_live_sk_7Xk2mPqR9vLdJwT4cBnY3hZeA8sUfG1o",
    clientId: "nxt-core-client-00f3a92b",
    scopes: ["org:read", "directory:read", "projects:read", "knowledge:query"],
    docs: "#",
    tags: ["Internal", "Directory", "Knowledge"],
    exampleConfig: `{
  "mcpServers": {
    "nexteer-core": {
      "url": "mcp+https://mcp.internal.nexteer.com/core",
      "apiKey": "nxt_live_sk_7Xk2mPqR9vLdJwT4cBnY3hZeA8sUfG1o",
      "clientId": "nxt-core-client-00f3a92b",
      "scopes": ["org:read", "directory:read", "projects:read"]
    }
  }
}`
  },
  {
    id: "mcp-nexteer-sales",
    name: "Sales System",
    category: "Sales & CRM",
    description: "MCP server bridging the Nexteer sales platform. Exposes customer accounts, opportunity pipeline, quote history, and regional sales data to AI assistants and internal tools.",
    owner: "Sales Operations",
    status: "Active",
    version: "1.8.0",
    icon: "📊",
    connectionString: "mcp+https://mcp.internal.nexteer.com/sales",
    apiKey: "nxt_sales_sk_R5pWmKx3TdQeH8vC2jNaL6yBsUfZ9gXo",
    clientId: "nxt-sales-client-4d1e7c83",
    scopes: ["accounts:read", "opportunities:read", "quotes:read", "pipeline:read"],
    docs: "#",
    tags: ["Sales", "CRM", "Pipeline"],
    exampleConfig: `{
  "mcpServers": {
    "nexteer-sales": {
      "url": "mcp+https://mcp.internal.nexteer.com/sales",
      "apiKey": "nxt_sales_sk_R5pWmKx3TdQeH8vC2jNaL6yBsUfZ9gXo",
      "clientId": "nxt-sales-client-4d1e7c83",
      "scopes": ["accounts:read", "opportunities:read", "quotes:read"]
    }
  }
}`
  },
  {
    id: "mcp-nexteer-gps",
    name: "GPS & Fleet System",
    category: "Connected Vehicle",
    description: "Real-time GPS and fleet telemetry MCP server. Provides vehicle location streams, route history, geofencing events, and fleet health signals for connected vehicle applications.",
    owner: "Vehicle Intelligence",
    status: "Pilot",
    version: "0.9.4",
    icon: "🛰️",
    connectionString: "mcp+https://mcp.internal.nexteer.com/gps",
    apiKey: "nxt_gps_sk_9VnLpDe2KqTwH7mCxB4rZs8YjUaF3oGi",
    clientId: "nxt-gps-client-8b2f0d51",
    scopes: ["fleet:read", "telemetry:stream", "geofence:read", "routes:read"],
    docs: "#",
    tags: ["GPS", "Fleet", "Telemetry", "Real-time"],
    exampleConfig: `{
  "mcpServers": {
    "nexteer-gps": {
      "url": "mcp+https://mcp.internal.nexteer.com/gps",
      "apiKey": "nxt_gps_sk_9VnLpDe2KqTwH7mCxB4rZs8YjUaF3oGi",
      "clientId": "nxt-gps-client-8b2f0d51",
      "scopes": ["fleet:read", "telemetry:stream", "geofence:read"]
    }
  }
}`
  }
];

function badgeClass(status) {
  const map = {
    "Sandbox": "badge-sandbox",
    "Pilot": "badge-pilot",
    "Experimental": "badge-exp",
    "Registered App": "badge-reg",
    "Coming Soon": "badge-soon"
  };
  return map[status] || "badge-soon";
}

function statusBadge(status) {
  return `<span class="badge ${badgeClass(status)}">${status}</span>`;
}

function typeBadge(type) {
  return `<span class="badge ${type === "Tool" ? "badge-tool" : "badge-app"}">${type}</span>`;
}
