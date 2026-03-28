# Project Governance: Files and Directory Awareness

This document provides a comprehensive overview of the project structure to assist in future modifications and maintenance.

## 1. Server Directory (`/server`)

The server is built with Node.js and Express, using MongoDB and Redis for data storage.

### Core Files
- **`src/index.js`**: Application entry point. Configures middleware (CORS, Helmet, Morgan), connects to databases, starts background jobs, and defines root API routes.
- **`server/.env`**: Local environment variables (not tracked in Git).
- **`server/.env.example`**: Template for required environment variables.

### Key Directories & Files

#### 1. Configuration (`/server/src/config`)
- **`db.js`**: Mongoose connection manager for MongoDB.
- **`redis.js`**: Redis client initializer for session caching and high-speed data access.

#### 2. Controllers (`/server/src/controllers`)
- **`authController.js`**: User registration, login, profile updates, and password resets.
- **`flagController.js`**: CRUD operations for feature flags and targeting rules.
- **`projectController.js`**: Project lifecycle management (Create, Update, Delete, Invite).
- **`analyticsController.js`**: Complex aggregation of events, funnel analysis, and heatmap data generation.
- **`monitorController.js`**: Logic for managing health check targets and viewing historical uptime logs.
- **`aiController.js`**: Handles AI-driven insights and flag variant suggestions.
- **`billingController.js`**: Management of subscriptions, usage limits, and invoices.
- **`notificationController.js`**: Fetching and marking system alerts as read.
- **`sdkController.js`**: Serve the dynamic SDK and inject environment-specific configurations.
- **`contactController.js`**: Handles support and contact form submissions.

#### 3. Routes (`/server/src/routes`)
- **`authRoutes.js`**: Public routes for login/register and protected profile routes.
- **`flagRoutes.js`**: Protected routes for flag management and public evaluation endpoints.
- **`projectRoutes.js`**: Management of organizational containers.
- **`analyticsRoutes.js`**: Ingestion of events and retrieval of processed behavioral data.
- **`monitorRoutes.js`**: Management of site health check targets.
- **`aiRoutes.js`**: Endpoints for AI-powered optimization tools.
- **`billingRoutes.js`**: Subscription and payment management.
- **`notificationRoutes.js`**: User-specific alert streams.
- **`publicRoutes.js`**: Unauthenticated endpoints for early-stage tracking and landing pages.

#### 4. Services (`/server/src/services`)
- **`evaluationService.js`**: The engine that decides which flag variant a user sees based on context.
- **`emailService.js`**: Centralized SMTP handler for reports, alerts, and auth tokens.
- **`llmService.js`**: Low-level integration with Gemini/OpenAI API providers.

#### 5. Background Infrastructure
- **`/server/src/jobs`**: Automated tasks like `monitorJob.js` (health checks) and `reportJob.js` (daily summaries).
- **`/server/src/middleware`**: Global `authMiddleware.js` (JWT) and `errorHandler.js`.
- **`/server/src/models`**: Mongoose schemas (User, Project, Flag, Experiment, Event, Monitor, etc.).
- **`/server/sdk`**: Source code of the TypeScript SDK.

---

## 2. Client Directory (`/client`)

The client is a React application built with Vite and TypeScript.

### Core Files
- **`src/App.tsx`**: Main application component with routing.
- **`src/main.tsx`**: Entry point for React rendering.
- **`src/config.ts`**: Centralized configuration using environment variables.
- **`client/.env`**: Local environment variables for Vite (`VITE_` prefix).
- **`client/.env.example`**: Template for required client-side environment variables.

### Key Directories
- **`src/components/`**: Reusable UI components (Buttons, Modals, Layout elements, Chart wrappers).
- **`src/constants/`**: Static configuration data, theme definitions, and hardcoded arrays/maps.
- **`src/context/`**: React Context providers for global state management.
  - `AuthContext.tsx`: Manages user session and authentication state.
  - `ProjectContext.tsx`: Manages the currently selected project across the dashboard.
- **`src/hooks/`**: Custom React hooks for shared logic (e.g., `useProjects`, `useTheme`).
- **`src/pages/`**: Page-level components (Dashboard, Flags, Monitoring, Analytics, Auth).
- **`src/services/`**: Communication layers.
  - `api.ts`: Axios instance configured with interceptors.
  - `dataService.ts`: Centralized API call definitions.
  - `sdk.ts`: Lightweight wrapper or instance of the Aspirarise SDK.

---

## 3. Root Directory

- **`packages/`**: Monorepo package management (if applicable).
- **`DOCUMENTATION.md`**: High-level platform documentation.
- **`filesAndDirAwernance.md`**: This governance and structure directory.

---

## 4. Detailed Server Components

### Mongoose Models (`/server/src/models`)
- **`User.js`**: Core user credentials, roles (admin/user), and preferences.
- **`Project.js`**: Projects serve as containers for flags and analytics. Linked to a `User`.
- **`FeatureFlag.js`**: Defines keys, variants (control/test), targeting rules, and current status.
- **`Experiment.js`**: Tracks A/B test configurations, duration, and participating flags.
- **`Event.js`**: Low-level analytics events (clicks, views, custom) linked to sessions.
- **`Session.js`**: Groups events into user sessions for journey tracking.
- **`Monitor.js`**: configuration for URL health checks, regions, and alert settings.
- **`MonitorLog.js`**: Historical results of monitoring checks (latency, status, TTL).
- **`Notification.js`**: System and user-level alerts (e.g., monitor down, bill due).

### Background Jobs (`/server/src/jobs`)
- **`monitorJob.js`**: Uses `node-cron` to trigger health checks every minute for all registered monitors.
- **`reportJob.js`**: Aggregates daily analytics into summaries for email distribution.

---

## 5. Detailed Client Components

### Detailed Page Descriptions (`/client/src/pages`)

#### 1. Dashboard (`Dashboard.tsx`)
- **Purpose**: Centralized command center for the active project.
- **Key Functional Nodes**:
  - **Live Infrastructure Monitoring**: Real-time status indicators for the platform's engine.
  - **Usage Metrics Tracking**: Visual bars for Feature Flags, Total Events, and Sessions vs. plan limits.
  - **Performance Delta Stats**: Metric cards showing values and percentage changes (e.g., Conversion, Latency).
  - **Experiment Lift Analytics**: Charting the delta impact of active experiments.
  - **Pulse Activity Feed**: An `AnimatePresence` powered real-time log of all project-level interactions.

#### 2. Feature Flags (`Flags.tsx`)
- **Purpose**: High-precision control hub for application variables and A/B signals.
- **Key Functional Nodes**:
  - **Flag Lifecycle Management**: CRUD operations, ARCHIVE/ACTIVE toggling, and signal pausing.
  - **Targeting & Rollout Engine**: Visual progress bars mapping coverage percentages.
  - **Implementation Protocol**: Dynamic generation of `useFlag` code snippets for dev integration.
  - **Intelligence Sidebar**: Slide-over panel for deep configuration and weighted variant analysis.
  - **Search & Filter Mesh**: High-speed indexing of flag names and keys.

#### 3. Analytical Pulse (`Analytics.tsx`)
- **Purpose**: Deep telemetry and behavioral analysis suite.
- **Key Functional Nodes**:
  - **Interaction Heatmaps**: HeatmapOverlay integration for visual interaction density.
  - **Traversal Ledger (Journeys)**: Tabular view of user journey nodes and session outcomes.
  - **Engagement Monitor**: Placeholder/Targeting for conversion flow analysis and telemetry scans.
  - **AI-Driven Insights**: Automated reports generated via the platform's intelligence matrix.
  - **Navigation Matrix**: Sub-routing between Heatmaps, Engagement, Journeys, and AI Reports.

#### 4. Advanced Monitoring (`/MonitoringDashboard`)
- **Purpose**: Real-time operational security and health suite.
- **Key Functional Nodes**:
  - **Regional Performance**: Latency mapping across different infrastructure nodes.
  - **Security Audit Logs**: Historical ledger of status changes and security events.
  - **Uptime Ticker**: Real-time health scoring of all registered monitor targets.

#### 5. User & Identity Pages
- **`Auth.tsx` / `Login.tsx` / `Register.tsx`**: Core authentication and on-boarding flows.
- **`Settings.tsx`**: Deep configuration for user profile, company settings, and API key management.
- **`Contact.tsx` / `Support.tsx` / `HelpCenter.tsx`**: User acquisition, success, and documentation hubs.

### Shared Components (`/client/src/components`)
- **`Sidebar.tsx` & `Navbar.tsx`**: Navigation framework with project-switching capabilities.
- **`ProjectPicker.tsx`**: Essential component for switching the active `ProjectContext`.
- **`AIInsights.tsx`**: AI-powered suggestions for flag variants and user journey improvements.
- **`ErrorBoundary.tsx`**: Catches and logs frontend crashes to ensure high availability.
- **`SDKDemo.tsx`**: Interactive playground to test SDK integration before deployment.

---

## 6. Global State Management (`/client/src/context`)

The application uses React Context for predictable state across the enterprise dashboard.

- **`ProjectContext.tsx`**: Centralizes the currently selected project. All other services (Analytics, Flags, Monitoring) reactively update when this context changes.
- **`AuthContext.tsx`**: Manages the JWT user session, login/logout flows, and persistent user profile.
- **`ThemeContext.tsx`**: Handles the platform's visual appearance (Light/Dark mode) and custom accent colors.
- **`ToastContext.tsx`**: Provides a global "Neural Feedback" notification system for system messages and error alerts.

---

## 7. Advanced Monitoring Suite (`/client/src/pages/MonitoringDashboard`)

A specialized real-time suite for large-scale application monitoring.

### Key Sub-Components (`/components`)
- **`StatusBoard.tsx`**: Real-time ticker showing the current status of all project URLs.
- **`LogTab.tsx`**: Detailed historical ledger of all monitoring events and status changes.
- **`PerformanceTab.tsx`**: Visualizations for Latency (ms), Time to First Byte (TTFB), and regional performance.
- **`SecurityTab.tsx`**: Security audit logs, SSL expiry tracking, and suspicious behavior detection.
- **`MonitorForm.tsx`**: Enterprise-grade configuration for adding new targets and alert thresholds.
- **`GlobalHealth.tsx`**: Aggregated health score and "War Room" style overview across all metrics.

---

## 8. Integration & SDK Support

- **`/server/sdk`**: The source of truth for the platform's SDK.
- **`/server/src/controllers/sdkContent.js`**: A browser-compatible version of the SDK, served dynamically at `/sdk`.
- **`VITE_API_BASE_URL`**: Every client-side interaction is routed through the central engine via this environment variable.

---

## 9. Utility & Configuration Layer (`/client/src`)

### Hooks & Constants
- **`src/hooks/useFlag.ts`**: High-level React hook for consuming feature flag values within any component. Handles subscription to flag updates.
- **`src/constants/geoData.ts`**: Static geospatial data used for regional analytics mapping and world-cloud visualizations.

### Frontend Infrastructure
- **`client/index.html`**: SPA entry point and container for the React root.
- **`client/vite.config.ts`**: Build-tool configuration for development and production bundling.
- **`client/tsconfig.json`**: TypeScript rules and path aliases for the frontend.
- **`client/public/`**: Static assets (icons, favicons, sample images) served directly without processing.

---

## 10. Summary of Technology Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Lucide Icons, Framer Motion (for animations), Recharts (for analytics).
- **Backend**: Node.js, Express, Mongoose (MongoDB), Redis (Caching/Sessions), node-cron (Jobs), Nodemailer (Email).
- **Communication**: REST API (Axios/Fetch), JWT Authentication.
