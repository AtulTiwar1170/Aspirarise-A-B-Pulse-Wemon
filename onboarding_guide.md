# Software Engineer Onboarding Guide: Aspirarise A/B Platform (Professional)

This guide is the definitive technical manual for developers at Aspirarise. It covers every layer of our stack, from atomic SDK logic to high-level AI orchestration.

---

## 1. Professional Glossary of Terms
| Term | Definition |
| :--- | :--- |
| **Feature Flag** | A remote variable that controls a boolean or string value in the user's UI. |
| **A/B Experiment** | A statistical test comparing 2+ variants to measure impact on a specific KPI. |
| **Rollout %** | The percentage of your audience that will see a specific flag or variant. |
| **Lift / Delta** | The percentage increase (or decrease) in a metric caused by an experiment. |
| **Pulse** | A single real-time event or interaction tracked by the platform. |
| **Heatmap** | A visual map of click/hover density, calculated using telemetry points. |
| **Evaluator** | The internal logic in the SDK that decides which variant to show based on hash. |

---

## 2. Advanced SDK Internals (`client/sdk/index.ts`)
The SDK is designed for **Minimal Footprint**.
- **Session ID Persistence**: Every user gets a unique `sessionId` stored in `localStorage`. This ID is the primary key for the **Traversal Ledger (Journeys)**.
- **Project State Hashing**: All flags for a project are cached. If the local hash matches the server's, the SDK avoids re-downloading, saving bandwidth.
- **Track Pulse Protocol**:
  ```typescript
  sdk.track('button_click', { color: 'blue', price: 99 });
  ```
  This triggers an asynchronous call to `/analytics/track`. It includes the project key, user context, and a timestamp.

---

## 3. High-Performance Frontend Patterns
- **Real-Time Pulse Feed**: We use `framer-motion`'s `AnimatePresence` for the dashboard activity feed. New logs are prepended to an array, and the UI handles the entrance animations smoothly.
- **Context Synchronization**: 
  - `ProjectContext` handles the active project switching.
  - When a project is switched, `FlagContext` immediately triggers a re-fetch of all flags associated with that project ID.
- **Lazy Loading**: All pages are lazy-loaded via `React.lazy` to keep the main bundle size small.

---

## 4. Backend Service Architecture
- **`llmService.js`**: Bridges our API to Google Gemini. It sends anonymized behavioral data and requests optimization insights.
- **`emailService.js`**: A centralized proxy for all SMTP communications (Alerts, Reports, Success).
- **`monitorJob.js`**: A high-frequency worker that pings all registered targets and logs their latency and status into MongoDB.

---

## 5. Security Protocols
- **JWT Rotation**: Tokens are signed using `JWT_SECRET`. We recommend a 24-hour expiry.
- **API Key Scoping**: The `ProjectKey` provided to the SDK can **ONLY** access the `/evaluate` and `/track` endpoints. It cannot be used to modify project settings or view private analytics.
- **CORS Lock**: The server CORS is locked to `process.env.CLIENT_URL` in production to prevent unauthorized domains from calling our private API.

---

## 6. Advanced Operations: The Monitoring Suite ("Wemon")
The platform features a high-density operational dashboard internally referred to as **Wemon** (found in `MonitoringDashboard.tsx`). 

### Why is it different?
- **Full-Screen Operations**: When `isWemonPage` is true (detected via the `/Monitoring` route in `App.tsx`), the standard Sidebar and Navbar are removed. This provides a focused, industrial-grade view for SREs.
- **Regional Health Graphs**: It displays real-time latency across various geographic nodes.
- **Security Audit Engine**: Every status transition (e.g., from `UP` to `DOWN`) is logged immutably in the Security Tab.

### Internal Logic
- **`monitorJob.js`**: The backend heart. It runs at high frequencies to probe all registered targets.
- **Uptime Ticker**: Calculates historical availability based on total probes vs. successful checks.

---

## 7. Support & Developer Tools
### Debugging the SDK
1. Open the Browser Console.
2. Filter by `[Aspirarise]`.
3. The SDK logs its initialization status and which variant it has chosen for each requested flag.

### Debugging the Backend
1. Use `npm run dev` to see real-time console logs.
2. Use **MongoDB Compass** to inspect raw event data and session journeys.
3. Check `server/logs/` (if enabled) for historical error traces.

---

## 7. Extension Roadmap
Refer to these files when you are ready to ship code:
- **Architecture**: [architecture_flow.md](./architecture_flow.md)
- **API Mapping**: [api_documentation.md](./api_documentation.md)
- **Dashboard Mapping**: [dashboard_mapping.md](./dashboard_mapping.md)
- **Governance**: [filesAndDirAwernance.md](./filesAndDirAwernance.md)
