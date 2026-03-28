# @aspirarise/sdk-js

> The core JavaScript SDK for the Aspirarise A/B Testing Platform.

Aspirarise is a lightweight, high-performance feature flag and experimentation platform. This SDK provides the core logic for flag evaluation and event tracking, compatible with Browser, Node.js, and Edge environments.

---

## 🚀 Getting Started

### Installation

#### NPM
```bash
npm install @aspirarise/sdk-js
```

#### Yarn
```bash
yarn add @aspirarise/sdk-js
```

#### CDN (Browser)
```html
<script src="https://cdn.aspirarise.com/sdk-js/latest/index.min.js"></script>
```

---

## 🛠️ Initialization

Initialize the SDK with your **Project API Key** (discoverable in your Aspirarise Dashboard).

```javascript
import { AspirariseSDK } from '@aspirarise/sdk-js';

const sdk = new AspirariseSDK('YOUR_PROJECT_KEY', {
  baseUrl: 'https://api.aspirarise.com', // Optional: defaults to production
  context: {
    userId: 'user_123',
    plan: 'premium'
  }
});
```

---

## 🚥 Basic Usage: Checking Flags

### Binary Flags (ON/OFF)
```javascript
const isNewHeaderEnabled = await sdk.getFeature('new-header-design');

if (isNewHeaderEnabled) {
  // Show the new header!
}
```

### Multivariate Flags (Variants)
```javascript
const result = await sdk.evaluateFlag('button-color-experiment');

if (result.variant === 'red') {
  // Show red button
} else if (result.variant === 'blue') {
  // Show blue button
}
```

---

## 📊 Event Tracking
Track conversion goals or user interactions to measure the impact of your experiments.

```javascript
sdk.trackEvent('purchase_completed', {
  amount: 59.99,
  currency: 'USD'
});
```

---

## 🧬 Dynamic Context
Update user attributes at runtime (e.g., after login) to trigger rule-based targeting.

```javascript
sdk.setContext({
  email: 'user@example.com',
  isBetaTester: true
});
```

---

## 🛠️ API Reference

### `new AspirariseSDK(projectKey, options)`
- `projectKey` (string): Your unique project identifier.
- `options.baseUrl` (string): Custom API endpoint.
- `options.context` (object): Initial user attributes.

### `sdk.getFeature(key)`
- Returns a Promise resolving to `boolean`.

### `sdk.evaluateFlag(key)`
- Returns a Promise resolving to `{ enabled: boolean, variant: string | null }`.

### `sdk.trackEvent(eventName, metadata)`
- Fire-and-forget method for sending analytics events.

---

## 🛡️ License
MIT © Aspirarise Team
