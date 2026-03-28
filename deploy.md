# Deployment Strategy & Infrastructure Roadmap

This document outlines the recommended deployment architecture, estimated operating costs, and scaling strategies for the Aspirarise A/B Testing Platform.

## 1. Deployment Architecture

### Frontend (Static Assets)
- **Primary Recommendation**: **Vercel** or **Netlify**.
- **Strategy**: Automated CI/CD from the `main` branch.
- **Benefits**: Global EDGE CDN, automatic SSL, and instant preview deployments for pull requests.

### Backend (API & Jobs)
- **Primary Recommendation**: **DigitalOcean App Platform** or **Render**.
- **Alternative (Enterprise)**: **AWS App Runner** or **Google Cloud Run**.
- **Strategy**: Dockerized deployment to ensure parity between development and production.
- **Background Jobs**: Integrated within the main API instance for small scale, separated into worker nodes for enterprise scale.

### Persistence Layer
- **Database**: **MongoDB Atlas** (Managed). Shared cluster for dev, dedicated for production.
- **Caching/State**: **Redis Cloud** or **Upstash** (Serverless). Critical for low-latency session evaluation.
- **Object Storage**: **AWS S3** or **DigitalOcean Spaces** (for future image/asset hosting).

---

## 2. Cost Breakdown (Estimated Monthly)

| Tier | Scale | App Hosting | DB/Cache | AI & Email | Total |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Starter** | < 1k Users | $0 - $14 (Vercel Free + PaaS) | $0 (Atlas/Upstash Free Tiers) | $5 (Gemini Pay-as-go) | **~$20** |
| **Professional** | 10k - 50k Users | $50 - $100 | $60 (Atlas M10 + Redis) | $30 - $100 | **~$200 - $300** |
| **Enterprise** | > 500k Users | $500+ (K8s/Auto-scaling) | $300+ (Dedicated Clusters) | Usage Based | **$1k+** |

---

## 3. Scaling for User Growth

### Phase 1: Vertical Scaling (Early Growth)
- Increase CPU/RAM of the single API instance.
- Upgrade MongoDB Atlas tier to M10+ for better IOPS.

### Phase 2: Horizontal Scaling (Medium Scale)
- Deploy multiple instances of the API behind a **Load Balancer** (Nginx/Haproxy).
- Use **Redis** for centralized session management so users stay logged in across nodes.
- Implement **Read Replicas** for MongoDB to offload analytics queries.

### Phase 3: Infrastructure-as-Code (Enterprise)
- Use **Terraform** or **Pulumi** to manage resources.
- Migrating to **Kubernetes (K8s)** for automated orchestration and auto-scaling based on CPU/Traffic spikes.
- Implement a **Message Queue** (RabbitMQ/Amazon SQS) for heavy analytics processing to keep the API responsive.

---

## 4. Maintenance & Reliability

1. **Monitoring**: Integrated **Prometheus/Grafana** or **Datadog** for server health.
2. **Backups**: Daily automated snapshots of MongoDB and weekly off-site backups.
3. **Security**: Mandatory SSL (TLS 1.3), JWT rotation, and periodically scheduled penetration tests.
4. **Environment Isolation**: Strictly separate `staging` and `production` environments with distinct API keys.

---

## 5. Connecting Upstash (Serverless Redis)

Upstash is the recommended serverless Redis provider for this platform.

### Step-by-Step Connection
1. **Create Database**: Go to [Upstash Console](https://console.upstash.com/), create a Redis database.
2. **Get Connection String**: 
   - Under the **Connect** section, select **Node.js (redis)**.
   - Copy the string that starts with `rediss://`. 
   - **Important**: Your backend uses the standard `redis` client, which requires the **TCP** connection string (TLS enabled), NOT the HTTPS/REST URL.
3. **Update Environment**:
   ```bash
   # .env (Production)
   REDIS_URL="rediss://:YOUR_PASSWORD@YOUR_ENDPOINT:YOUR_PORT"
   ```

### Performance Benefits
- **Zero Configuration**: No need to manage Redis clusters or servers.
- **Low Latency**: Choose a region closest to your backend (e.g., US-East-1 or Mumbai).
- **Scale-to-Zero**: You only pay for what you use (Free tier is generous for A/B testing).

---

## 6. Backend Deployment Guide (Render)

Since your frontend is on Netlify, we recommend [Render](https://render.com/) for a seamless backend deployment.

### Step 1: Connect GitHub
1. Log in to Render and click **New > Web Service**.
2. Connect your GitHub repository.

### Step 2: Configuration settings
| Setting | Value |
| :--- | :--- |
| **Name** | `ab-testing-backend` |
| **Region** | (Same as your Upstash/MongoDB region) |
| **Branch** | `main` |
| **Root Directory** | `server` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

### Step 3: Environment Variables
Add the following in the Render **Environment** tab:
| Variable | Value |
| :--- | :--- |
| `NODE_ENV` | `production` |
| `PORT` | `10000` (Render assigns this automatically) |
| `MONGODB_URI` | `mongodb+srv://...` (Your Atlas URI) |
| `REDIS_URL` | `rediss://...` (The Upstash URI) |
| `JWT_SECRET` | (Your secure random string) |
| `CLIENT_URL` | `https://your-netlify-app.netlify.app` |

---

## 7. Production Checklist

Ensure these are verified before going live:

- [ ] **CORS**: `CLIENT_URL` in the backend must match your Netlify production URL.
- [ ] **API URL**: Your frontend's `VITE_API_URL` (if applicable) must point to the Render backend service URL.
- [ ] **SSL**: Ensure `REDIS_URL` starts with `rediss://` (double 's' for secure).
- [ ] **MongoDB Whitelist**: In MongoDB Atlas, you must whitelist `0.0.0.0/0` or add Render's outbound IP addresses to allow the backend to connect.
- [ ] **SDK Path**: Verify that the SDK endpoint (`/sdk`) is reachable from the production domain for client-side integration.

