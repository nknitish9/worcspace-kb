// src/constants/navigation.js

export const NAV_GROUPS = [
  {
    label: "My Projects",
    items: [
      { id: "agents",     label: "Agents" },
      { id: "ai-models",  label: "AI Models" },
      { id: "library",    label: "Library" },
    ],
  },
  {
    label: "Orchestrator",
    items: [
      { id: "published",      label: "Published" },
      { id: "machines",       label: "Machines" },
      { id: "queues",         label: "Queues" },
      { id: "triggers",       label: "Triggers" },
      { id: "jobs",           label: "Jobs" },
      { id: "executions",     label: "Executions" },
      { id: "vault",          label: "Vault" },
      { id: "knowledge-base", label: "Knowledge Base" },
      { id: "key-store",      label: "Key Store" },
    ],
  },
  {
    label: "Admin",
    items: [
      { id: "tenant",       label: "Tenant" },
      { id: "integrations", label: "Integrations" },
    ],
  },
];

export const VECTOR_STORES = ["Qdrant", "Pinecone", "Weaviate", "Chroma"];

export const EMBEDDING_MODELS = [
  "text-embedding-ada-002",
  "text-embedding-3-small",
  "text-embedding-3-large",
];
