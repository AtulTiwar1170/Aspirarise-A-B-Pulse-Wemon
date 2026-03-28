# Dashboard Mapping: UI to Backend Interaction

This document maps the platform's frontend dashboards and their respective tabs to their functional responsibilities and backend API endpoints.

---

## 1. Main Pulse Dashboard (`/:userId/Dashboard`)
**Responsibility**: Serves as the central command center for project-wide health and usage telemetry.

| Component/Feature | Purpose | Backend API Endpoint |
| :--- | :--- | :--- |
| **Usage Metric Strip** | Track active flags, events, and sessions vs. limits. | `GET /analytics/stats` |
| **Performance Stats** | Display real-time conversion and latency deltas. | `GET /analytics/stats` |
| **Experiment Lift** | Visualize the impact of active A/B tests. | `GET /analytics/stats` |
| **Pulse Activity Feed** | Real-time log of project modifications and triggers. | `GET /analytics/activity` |

> **Use Case**: The Pulse Dashboard acts as the primary heartbeat of the platform. It is designed for engineers and project managers to quickly gauge the current state of their experiments and infrastructure. By aggregating conversion deltas and live activity feeds, it eliminates the need for manual auditing, providing an immediate snapshot of whether the project is meeting its performance KPIs or if a recent deployment has caused unpredicted spikes in latency.

---

## 2. Feature Flags Hub (`/:userId/Flags`)
**Responsibility**: Managing the lifecycle, targeting, and rollout of A/B signals.

| Feature | Tab/Action | Backend API Endpoint |
| :--- | :--- | :--- |
| **Flag List** | View all active/archived signals. | `GET /flags` |
| **Flag Creation** | Initialize new variables/targeting. | `POST /flags` |
| **Signal Toggle** | Instantly enable/disable a feature. | `PATCH /flags/:id/toggle` |
| **Insights Sidebar** | Deep configuration and weights analysis. | `GET /flags` (Hydrates detail) |

> **Use Case**: The Feature Flags Hub is the logic-level control center. Each "Flag" acts as a remote-controlled variable that can change application behavior without a code push. This hub allows teams to perform "Dark Launches" (releasing code safely behind a toggle), manage complex A/B/n test variants, and precisely target specific user segments with varying rollout percentages. The signal toggle is particularly critical for "Kill Switch" scenarios where a buggy feature needs to be disabled globally in milliseconds.

---

## 3. Analytical Pulse (`/:userId/Analytics/*`)
**Responsibility**: Deep behavioral telemetry and user journey reconstruction.

| Tab | Purpose | Backend API Endpoint |
| :--- | :--- | :--- |
| **Heatmaps** | Visual interaction density mapping. | `GET /analytics/heatmap` |
| **Engagement** | Conversion flow and behavioral trends. | `GET /analytics/stats` |
| **Journeys** | Detailed session-by-session traversal logs. | `GET /analytics/session/all` |
| **AI Insights** | Automated optimization reports. | `GET /ai/insights` |

> **Use Case**: Analytical Pulse provides the "Why" behind user behavior. **Heatmaps** visualize where users are physically clicking, helping identify UI friction. **Engagement** monitors the success of specific funnels and behavioral trends. **Journeys** reconstruct individual session traversals, allowing for deep-dive troubleshooting of specific user paths. Finally, **AI Insights** leverages machine learning to scan these datasets automatically, highlighting non-obvious optimization opportunities and suggesting variant winners.

---

## 4. Infrastructure Monitoring (`/:userId/Monitoring`)
**Responsibility**: Operational security, uptime tracking, and latency auditing.

| View/Action | Purpose | Backend API Endpoint |
| :--- | :--- | :--- |
| **Status Board** | Real-time health score of all targets. | `GET /monitoring/:projectId` |
| **Security Tab** | Audit logs and status transition ledger. | `GET /monitoring/logs/global/:projectId` |
| **Latency Ticker** | Performance graphing for global nodes. | `GET /monitoring/logs/:monitorId` |
| **Manual Check** | Trigger an immediate out-of-band health probe. | `POST /monitoring/:id/check` |

> **Use Case**: The Monitoring Suite is the operational safety net. While Analytics focuses on users, Monitoring focuses on the "Invisibles"—regional latency, SSL health, and API response times. The Status Board provides a global health score, while the Security Tab maintains an immutable ledger of every status change. This suite is essential for SREs (Site Reliability Engineers) to ensure that the platform itself is as robust as the experiments running on it.

---

## 5. Settings & Identity (`/:userId/Settings`)
**Responsibility**: Managing organizational identity, security keys, and user preferences.

| Action | Purpose | Backend API Endpoint |
| :--- | :--- | :--- |
| **Profile Update** | Update name, email, and preferences. | `PUT /auth/profile` |
| **Key Rotation** | Regenerate project-specific API keys. | `POST /projects/:id/rotate-key` |
| **Project Switch** | Change the active context for all dashboards. | `GET /projects` |

---

## 6. Technical Integration (`/docs`)
**Responsibility**: Developer on-boarding and SDK implementation protocols.

- **SDK Delivery**: Interacts with `GET /sdk` to serve the dynamically configured engine.
- **Protocol Search**: Local-only documentation navigation (Public endpoint: `GET /public/docs`).
