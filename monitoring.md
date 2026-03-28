# 🛰️ Wemon NOC Command Center: Operational Guide

This document provides a granular technical breakdown of the Wemon Monitoring System (NOC Command Center).

---

## 1. 📊 Dashboard (NOC Overview)
The primary operational interface for infrastructure surveillance.

### 🧩 Node Cluster Selection (Initial View)
- **Node Access Select**: If multiple sites are configured, the NOC starts with a selection grid.
- **Search Logic**: Use the cluster search to filter nodes by Protocol name or Endpoint URL.
- **View History**: Transitions directly to the granular telemetry stream for that specific node.

### 🧪 Granular Telemetry Stream (Active Node)
- **Initiate Real-Time Verify**: Triggers an on-demand, high-priority backend probe (`POST /api/monitoring/:id/check`) to verify current signal health.
- **Latency Result**: Instant response time metric in milliseconds (Real-time).
- **Uptime Score**: 24-hour weighted health percentage.
- **Check Interval**: Frequency of automatic background checks (Standard: 60s).
- **Node Status**: Active execution state (ONLINE/FAIL).

### 🏥 Global Health Section
- **Active Probes**: Total number of functional nodes in the cluster.
- **Avg Latency**: Global response time average across all project monitors.
- **DNS Fidelity**: Reliability metric for endpoint resolution.
- **Recent Infrastructure Events**: Real-time stream of the last 3 critical log packets globally.

---

## 2. 📜 Historical Intelligence (Logs)
The forensic analysis tab for reviewing past signal performance.

- **Node Selector**: Toggle between different infrastructure nodes to analyze their specific logs without leaving the tab.
- **Execution Packets**: Chronological list of all probe results, showing:
  - **Status**: (ONLINE/FAIL) indicator.
  - **Message**: Detailed backend result string.
  - **Latency**: Signal response time recorded at that specific moment.
  - **Timestamp**: Precise UTC log time.

---

## 3. ➕ New Site (Node Creator)
The deployment interface for adding new infrastructure to the surveillance mesh.

- **Node Identifier**: The display name for the cluster node (e.g., `PROD_API_GATEWAY`).
- **Endpoint Path Mapping**: The full HTTPS/HTTP URL of the target resource.
- **Initialize Probe Sequence**: Submits the configuration and redirects to the NOC for immediate surveillance.

---

## 4. ⚙️ Protocol Ops (Settings)
The administrative management center for node configuration.

- **Node Configuration Table**: High-density view of all active nodes.
- **Modify Config**: Opens the extraction point editor for updating URLs or names.
- **Decommission**: Permanently removes the node from the cluster and stops all probe signal background tasks.

---

## ⚡ Performance Features
- **Instant Tab Switching**: Uses **Lazy-Persistence** logic. Tabs stay resident in the DOM (hidden via CSS display toggles) for zero-latency switching.
- **Memoized Metrics**: Telemetry components only re-render when their specific data packets change, minimizing CPU overhead on operational machines.
