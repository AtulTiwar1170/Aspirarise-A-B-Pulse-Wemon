# Architecture Flow: Aspirarise A/B Platform

This document visualizes the internal logic and data flow between the core components of the platform.

## 1. Feature Flag Evaluation Flow

This diagram shows how the SDK retrieves a flag variant for a user.

```mermaid
sequenceDiagram
    participant UserApp as Integrated App (SDK)
    participant API as Platform API (Express)
    participant Redis as Redis Cache
    participant DB as MongoDB

    UserApp->>API: POST /flags/evaluate (ProjectKey, Context)
    API->>API: Authenticate Request
    
    API->>Redis: Check for Cached Project/Flag State
    
    alt Found in Cache
        Redis-->>API: Return Flag Data
    else Not in Cache
        API->>DB: Fetch Flag & Project Targeting
        DB-->>API: Return Data
        API->>Redis: Cache State (TTL Applied)
    end

    API->>API: Run Evaluation Logic (Variant Decision)
    API-->>UserApp: Return Variant (e.g., "Variant B")
    UserApp->>UserApp: Render UI based on Variant
```

---

## 2. Analytics & Data Ingestion Flow

This diagram shows how user interactions are tracked and processed.

```mermaid
graph TD
    A[User Interaction] -->|trackEvent| B[Aspirarise SDK]
    B -->|POST /analytics/events| C[Platform API]
    C -->|Store Raw Event| D[(MongoDB)]
    
    subgraph Background Processing
        E[Monitor Job] -->|Every 1m| F[Health Checks]
        F -->|Log Status| D
        G[Report Job] -->|Daily| H[Aggregate Analytics]
        H -->|SMTP| I[User Email]
    end
    
    subgraph AI Intelligence
        D -->|Fetch Behavioral Data| J[AI Insights Engine]
        J -->|Gemini/OpenAI| K[Optimization Suggestions]
        K -->|Store Insights| D
    end
```

---

## 3. High-Level Component Stack

```mermaid
graph LR
    subgraph Frontend_Client
        React[React Dashboard]
        Vite[Vite Bundler]
    end

    subgraph Server_Core
        Express[Express.js Engine]
        Eval[Evaluation Service]
        Email[Email Service]
    end

    subgraph Storage
        Mongo[(MongoDB Atlas)]
        Red[(Redis Cloud)]
    end

    React -->|REST API| Express
    Express --> Eval
    Express --> Email
    Eval --> Red
    Eval --> Mongo
    Express --> Mongo
```
