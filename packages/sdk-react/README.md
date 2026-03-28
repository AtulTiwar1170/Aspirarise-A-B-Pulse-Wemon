# @aspirarise/sdk-react

> Official React SDK for the Aspirarise A/B Testing Platform.

Aspirarise React SDK provides a seamless, hook-based integration for your React applications, allowing you to gate features and perform A/B tests with zero latency.

---

## 🚀 Installation

This package requires `@aspirarise/sdk-js` as a sibling dependency.

```bash
npm install @aspirarise/sdk-js @aspirarise/sdk-react
```

---

## 🏗️ Quick Start

### 1. Initialize the Provider
Wrap your root component (e.g., `App.tsx`) with the `FlagProvider`. This initializes the SDK instance for your entire application.

```tsx
import { FlagProvider } from '@aspirarise/sdk-react';

function App() {
  return (
    <FlagProvider 
      projectKey="YOUR_API_KEY"
      initialContext={{ plan: 'pro' }}
    >
      <MainApp />
    </FlagProvider>
  );
}
```

### 2. Use the `useFlag` Hook
Access flag states in any functional component.

```tsx
import { useFlag } from '@aspirarise/sdk-react';

const NewHeroBanner = () => {
  const { enabled, variant, loading } = useFlag('landing-page-experiment');

  if (loading) return null; // Wait for initial evaluation

  return (
    <div>
      {enabled ? (
        <h1>Welcome to Variant {variant}!</h1>
      ) : (
        <h1>Welcome to Aspirarise</h1>
      )}
    </div>
  );
};
```

---

## 🛠️ Advanced Features

### Programmatic SDK Access
If you need to track events or manually evaluate flags outside of the hook, you can access the core SDK instance.

```tsx
import { useFlagContext } from '@aspirarise/sdk-react';

const PurchaseButton = () => {
  const { sdk } = useFlagContext();

  const handlePurchase = () => {
    // Process payment...
    sdk?.trackEvent('purchase_success', { amount: 100 });
  };

  return <button onClick={handlePurchase}>Buy Now</button>;
};
```

---

## 🧪 Testing and Mocking
The SDK is designed to be easily testable. You can provide mock values via the `initialContext` or by creating a Custom Provider for your test suites.

---

## 🛡️ API Reference

### `<FlagProvider />` Props
- `projectKey` (string, required): Your Project API Key.
- `baseUrl` (string, optional): Custom API endpoint URL.
- `initialContext` (object, optional): Initial user attributes (e.g., `userId`).

### `useFlag(key)` Hook
Returns an object:
- `enabled` (boolean): Whether the flag is active.
- `variant` (string | null): The assigned variant value.
- `loading` (boolean): `true` until the initial network request completes.

---

## 🛡️ License
MIT © Aspirarise Team
