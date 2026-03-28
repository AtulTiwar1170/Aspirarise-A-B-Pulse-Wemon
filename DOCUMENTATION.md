# 🚀 Aspirarise Pulse: The Definitive SDK Encyclopedia

Aspirarise is a **Universal Feature Management & Real-Time Analytics Platform**. It provides engineering teams with the infrastructure to deliver software with absolute confidence and data-driven precision.

---

## 💎 What is Aspirarise?
Aspirarise is a unified SDK and dashboard solution designed to bridge the gap between code and customer experience. It allows you to control exactly who sees what, when they see it, and how it impacts your business metrics—all in real-time.

### **The Core Purpose**
Our mission is to **decouple "Code Deployment" from "Feature Release"**. By separating these two lifecycles, you can:
- **Ship Faster:** Deploy code to production 50x more frequently without fear.
- **Manage Risk:** Use instant kill-switches to disable buggy features in milliseconds.
- **Validate Everything:** Run granular A/B tests on every new component or logic change.

### **Services Provided**
- **Feature Flagging:** Real-time toggle management for instant releases.
- **A/B Testing (Experiments):** Multi-variant engine for data-backed decisions.
- **Pulse Analytics:** Deep-behavioral heartbeat tracking for user interactions.
- **Targeting Engine:** rule-based delivery (Geography, Device, User Traits).
- **Enterprise Security:** "Zero-Trust" domain protection and whitelist control.

---

## 📖 Global API Reference: window.aspirarise (60+ Items)

### **1. Core Evaluation & Targeting**
| Method | Purpose | Use Case |
| :--- | :--- | :--- |
| `.getFeature(key)` | Evaluates a feature or variant. | Conditional logic in UI. |
| `.getVariant(key)` | Returns active variant name. | A/B testing logic. |
| `.getFeatures()` | Map of all active signals. | State management sync. |
| `.identify(id, traits?)` | Persists user identity. | Cross-device consistency. |
| `.setContext(attrs)` | Updates targeting data. | Real-time personalization. |
| `.ready()` | Initialization waiter. | Guarding code execution. |
| `.refresh()` | Manual CDN re-sync. | Immediate config updates. |
| `.reset()` | Clear identity/cache. | Logout procedures. |
| `.hasFeature(key)` | Existence check. | Guarding dynamic wrappers. |
| `.getFeatureKeys()` | Signal discovery. | Automated QA testing. |

### **2. Lifecycle & Synchronization (Refresh)**
| Method | Purpose | Use Case |
| :--- | :--- | :--- |
| `.setAutoRefresh(en, ms)`| Toggle periodic polling. | Real-time dashboard sync. |
| `.isRefreshing` | Active sync status. | Showing loading spinners. |
| `.getLastRefreshTime()` | Audit sync timestamp. | Verifying data freshness. |
| `.refreshFeature(key)` | Single flag sync. | High-priority flag updates. |
| `.getRefreshInterval()` | Returns current polling duration (ms). | Debugging sync frequency. |
| `.getRefreshStatus()` | Detailed handshake state. | Error diagnostic. |
| `.onRefreshStart(cb)` | Hook: Sync begins. | UI "Refreshing" indicator. |
| `.onRefreshSuccess(cb)`| Hook: Sync success. | Triggering UI re-renders. |
| `.onRefreshError(cb)` | Hook: Sync failure. | Retrying or alerting. |
| `.cancelRefresh()` | Kill active sync. | Bandwidth management. |

### **3. Audit & Deep-Data Retrieval**
| Method | Purpose | Use Case |
| :--- | :--- | :--- |
| `.getEvaluationDetails()`| Deep reasoning check. | Debugging complex rules. |
| `.getHistory(limit?)` | Session audit log. | Security/Audit trails. |
| `.getLatencyStats()` | Perf monitoring. | Engine speed auditing. |
| `.getVariantMetadata()` | Custom JSON retrieval. | Dynamic content delivery. |
| `.getNetworkStatus()` | Reachability check. | Offline-mode handling. |
| `.getEvaluationReason()`| Motive analysis. | Developer troubleshooting. |
| `.getSdkVersion()` | Version auditing. | Dependency management. |
| `.getClientConfig()` | Read internal settings. | Environment validation. |
| `.getDomainStatus()` | Whitelist check. | Security troubleshooting. |
| `.getTimeSinceLastSync()`| Freshness timer. | User-facing "Last Updated". |

### **4. Advanced Tracking & Events**
| Method | Purpose | Use Case |
| :--- | :--- | :--- |
| `.trackEvent(name, m)` | Record interaction. | Tracking conversions/ROI. |
| `.trackPage(name, p)` | Navigation tracking. | Auto-populating URL/Referrer. |
| `.flush()` | Asynchronous sync. | Ensuring data delivery. |
| `.sendEvents()` | Immediate batch send. | critical transaction tracking. |
| `.clearEvents()` | Wipe event queue. | Resetting session state. |
| `.pause()` | Halt tracking. | Privacy flows (checkout). |
| `.resume()` | Restart tracking. | Resuming after PII sensitive areas. |
| `.getQueueSize()` | Traffic monitoring. | Verifying event density. |
| `.setMaxQueueSize(n)` | Memory management. | Legacy device optimization. |
| `.setBatchInterval(ms)` | Real-time control. | Tuning sync for high traffic. |

### **5. Testing & Debugging (Enterprise)**
| Method | Purpose | Use Case |
| :--- | :--- | :--- |
| `.setOverride(k, v)` | Force flag state. | QA/Local developer testing. |
| `.getOverrides()` | List active overrides. | Auditing test states. |
| `.clearOverrides()` | Remove overrides. | Returning to production state. |
| `.setLogLevel(level)` | Console verbosity. | Production vs Dev logging. |
| `.setBaseUrl(url)` | SDK redirection. | Staging/Proxy environments. |
| `.onError(cb)` | Central error hook. | Piping errors to Sentry. |
| `.offError(cb)` | Remove error hook. | Cleanup in SPA lifecycles. |
| `.setAnonymousId(id)` | ID Migration. | Syncing legacy tracking IDs. |

### **6. Local Identity & Metadata**
| Method | Purpose | Use Case |
| :--- | :--- | :--- |
| `.getFeatureDetails()` | Full metadata check. | UI info hover/tooltips. |
| `.isFeatureActive()` | Dashboard status check. | Guarding global features. |
| `.getExperimentId()` | Experiment UUID. | Linking to external BI tools. |
| `.getEvaluationTime()` | Latency audit. | QA performance benchmarks. |
| `.getSessionId()` | Current session UUID. | Troubleshooting user paths. |
| `.getUserId()` | Current user ID. | Verifying identity state. |
| `.getProjectId()` | Internal Project UUID. | Support/Helpdesk tickets. |
| `.getDeviceType()` | HW Targeting. | Mobile vs Desktop variants. |
| `.getBrowserInfo()` | Browser metadata. | QA cross-browser auditing. |
| `.getOSInfo()` | OS identification. | Platform-specific deep links. |

### **7. Global Properties**
| Property | Type | Description |
| :--- | :--- | :--- |
| `.initialized` | `boolean` | SDK core load status. |
| `.isAnonymous` | `boolean` | True if no identity is set. |
| `.config` | `object` | Active SDK configuration. |
| `.version` | `string` | SDK Build Version. |
| `.projectKey` | `string` | Active Pulse Token. |

---

## 🚥 Feature Flags: Implementation

### **Creating a Flag**
1. **Dashboard**: Create Signal `promo-banner`.
2. **Code**: 
```javascript
if (window.aspirarise.getFeature('promo-banner')) {
  renderBanner();
}
```

---

## 🛡️ Security & Privacy
Our **"Zero-Trust" Origin Policy** ensures data integrity. Use `.pause()` during credit-card entry to ensure zero-PII transmission.

---

## 🏗️ Frameworks
React officially supported via `@aspirarise/sdk-react`.

---

MIT © Aspirarise Team 2026
