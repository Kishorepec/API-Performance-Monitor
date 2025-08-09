import { startMCPServer } from "@modelcontextprotocol/sdk";

import fetch from "node-fetch";

const API_BASE = "http://localhost:5000"; // change to your backend URL

const server = startMCPServer({
  name: "api-monitor",
  version: "1.0.0",
  tools: [
    {
      name: "register_api",
      description: "Register a new API for monitoring",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string" },
          url: { type: "string" },
          timeout: { type: "number" }
        },
        required: ["name", "url", "timeout"]
      },
      async execute({ name, url, timeout }) {
        const res = await fetch(`${API_BASE}/api/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, url, timeout })
        });
        return await res.json();
      }
    },
    {
      name: "get_api_list",
      description: "Fetch all registered APIs",
      inputSchema: { type: "object", properties: {} },
      async execute() {
        const res = await fetch(`${API_BASE}/api/list`);
        return await res.json();
      }
    },
    {
      name: "get_logs",
      description: "Get recent logs for an API",
      inputSchema: {
        type: "object",
        properties: {
          apiId: { type: "string" },
          limit: { type: "number" }
        },
        required: ["apiId"]
      },
      async execute({ apiId, limit = 20 }) {
        const res = await fetch(`${API_BASE}/api/logs?apiId=${apiId}&limit=${limit}`);
        return await res.json();
      }
    },
    {
      name: "run_proxy_test",
      description: "Run a proxy test for a specific API",
      inputSchema: {
        type: "object",
        properties: { apiId: { type: "string" } },
        required: ["apiId"]
      },
      async execute({ apiId }) {
        const res = await fetch(`${API_BASE}/api/test`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ apiId })
        });
        return await res.json();
      }
    },
    {
      name: "generate_sla_report",
      description: "Generate SLA report for a date range",
      inputSchema: {
        type: "object",
        properties: {
          apiId: { type: "string" },
          start: { type: "string" },
          end: { type: "string" }
        },
        required: ["apiId", "start", "end"]
      },
      async execute({ apiId, start, end }) {
        const res = await fetch(`${API_BASE}/api/sla?apiId=${apiId}&start=${start}&end=${end}`);
        return await res.json();
      }
    }
  ]
});

server.start();
