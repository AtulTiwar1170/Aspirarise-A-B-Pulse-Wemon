# Aspirarise: Complete Platform Guide

---

## 🏗️ [Developer] Internal System Architecture
*This section is for the engineers building and maintaining the Aspirarise Platform.*

### 1. The Hashing Engine (Consistent Hashing)
The core evaluation logic resides in `evaluationService.js`.
- **Deterministic Outcomes**: For any given `userId` and `flagKey`, the result is always the same.
- **Algorithm**: We take the `userId`, hash it into a numeric bucket (0-99), and then compare that bucket against the configured rollout percentages.
- **Persistence**: Because the hash is mathematical, we don't need to store "which user saw what" in a database. It works instantly and consistently.

### 2. Performance & Caching (Redis)
To handle high-scale requests, the platform uses Redis:
- **Cache Pattern**: Before hitting MongoDB, the `evaluationService` checks Redis for the flag configuration.
- **TTL**: Flags are cached for 5 minutes by default to reduce database load.
- **Fallback**: If Redis is down, the system automatically falls back to MongoDB.

### 3. Error Reference & Debugging
- **JSON Syntax Errors**: Avoided by ensuring client-side requests send `{}` instead of `null` as the body.
- **Enum Validation**: `status` must be lowercase (`active`, `paused`). Capitalized values like `"Active"` will trigger a validation error.
- **SDK Delivery**: The SDK is served dynamically via `/sdk` from the server.

---

## 🚀 [Customer] Platform User Guide
*This section is for users who want to implement feature flags and A/B tests on their own websites.*

### 1. What is the `useFlag` hook?
As a **Customer**, the `useFlag` hook is your primary tool.
- **Who uses it?**: Your frontend developers will use this in your website's code.
- **What it does**: It asks the Aspirarise Engine: "Should I show this feature to the current visitor?"

### 2. Quick Integration
1. **Script Tag**: Add this to your site's `<head>`:
   ```html
   <script src="http://localhost:5000/sdk" data-project-key="YOUR_KEY"></script>
   ```
2. **React Hook**: Use it in your components:
   ```tsx
   const { enabled, variant } = useFlag('header-style');
   return enabled ? <NewHeader /> : <OldHeader />;
   ```

### 3. Testing "Site A" vs "Site B"
If you want to compare two versions of your site:
- **Define Variants**: In your dashboard, create a flag with `variant_a` (Rollout 50%) and `variant_b` (Rollout 50%).
- **Implement**: 
    ```tsx
    const { variant } = useFlag('layout-test');
    if (variant === 'variant_b') return <NewVersion />;
    return <OldVersion />;
    ```
- **Consistent Hashing**: Every user will stay on the same version every time they visit. You don't need to worry about users seeing Site A then Site B later.

### 4. Signal Key & Configuration
- **Signal Key**: This is the ID of your flag (e.g., `layout-test`). Use it in your code to identify which feature you are toggling.
- **Edit Configuration**: Use this button in the dashboard to change rollout percentages or add new variants in real-time without changing your code.

---

## 🛡️ Error Reference for Customers

| Issue | Cause | Solution |
|-------|-------|----------|
| **Network Error** | Server is unreachable or sending invalid body. | Check if the platform server is running. |
| **Flag Not Found**| Typo in your **Signal Key**. | Verify the key matches exactly in the dashboard. |
| **CORS Error** | Your site domain isn't authorized. | Add your site URL to the project settings in the dashboard. |

---

## ❓ FAQ: What else do I need to provide for testing?

**"Do I need to provide URLs for both Site A and Site B in the dashboard?"**

**No.** You only need to provide the **Primary Website URL** when creating your project. This is for security and CORS authorization.

For the actual A/B test, here is what you *really* need to provide:
1. **Signal Key**: A unique name for your experiment (e.g., `landing-page-v2`).
2. **Variant Values**: Instead of URLs, you can provide any value (like `site_a` vs `site_b`, or `red_button` vs `blue_button`). 
3. **Developer Implementation**: Your developer will use these values in the `useFlag` hook to decide what to show the user.

**Success Checklist for Testing:**
- [x] **Project Key**: Copy this from your Project Settings.
- [x] **Flag Key**: Ensure it matches exactly in your code.
- [x] **User Identity**: Pass a `userId` or `email` to the SDK if you want to track consistent behavior for logged-in users.

---

## ⏸️ What happens if I "Pause" a flag?

When you click the **Pause** button in your dashboard, the flag is instantly deactivated across all platforms:

1. **Immediate Kill Switch**: The Aspirarise Engine stops serving variants to users.
2. **Fallback Behavior**:
    - **Binary Flags**: The SDK will return `enabled: false`. Your code will show the "Old/Control" version.
    - **Multivariate Flags**: The SDK will return `variant: null`. Your code should handle this by showing the "Baseline" (Site A) content.
3. **No Pulse Data**: Analytics tracking for that specific flag will stop until you "Play" it again.

**Pro-Tip**: Use the **Pause** feature as an emergency shutdown if you discover a critical bug in a new feature. You can fix the bug at your own pace while your users remain safe on the stable version.

---

## 🏆 How to "Win" an experiment (100% Rollout)

If your A/B test is finished and you've found a winner (e.g., **Variant B** is much better than **Variant A**), here is how you make it permanent for everyone:

1. **Don't touch your code**: You don't need to change any logic in your website.
2. **Edit Configuration**:
   - In the Aspirarise Dashboard, find your flag.
   - Click **Edit Configuration**.
   - Set **Variant B** to **100%** rollout.
   - Set all other variants (including Variant A) to **0%**.
3. **Instant Victory**: As soon as you save, every visitor to your site (100% of traffic) will instantly see **Variant B**.

This allows you to "launch" the winning version silently and instantly while your developers work on cleaning up the old code lazily later.

---

## 🧐 What if I use a flag in my code but don't create it in the dashboard?

If your developers use the `useFlag('my-new-feature')` hook but you haven't created a flag with that key in the dashboard yet:

1. **Safety First**: Your website will **not** crash.
2. **Default to Control**: The Aspirarise Engine will return `enabled: false` and `variant: null` for any unknown keys.
3. **Behavior**: Your website will continue to show the "Old/Control" version just as if the feature were turned off.
4. **Action Required**: Once you create the flag in the dashboard with the matching key, it will instantly "link up" and start working without any changes to your code.

**Checkpoint**: Always ensure your **Signal Key** in the dashboard matches the string in your code (e.g., `useFlag('hero-test')`).

---

## 📈 Can I track events without an A/B test?

**Yes.** You don't always need a feature flag to use Aspirarise. You can use it purely for **Behavior Analytics**.

### 1. Tracking Simple User Actions (Vanilla JS)
Use this for any user interaction (clicks, scroll depth, form submissions):

```javascript
// Track a manual event
window.aspirarise.trackEvent('button_click', { 
  button_id: 'pricing_table',
  page: 'home' 
});
```

### 2. Tracking Sessions & Duration
To understand how long users stay on your site, you can track "Arrival" and "Departure":

```javascript
// Track arrivals
window.onload = () => window.aspirarise.trackEvent('customer_session_start');

// Track departures
window.onbeforeunload = () => window.aspirarise.trackEvent('customer_session_end');
```

### 3. Monitoring Results
In your **Pulse Analytics** tab, you'll see these events streaming in real-time. This helps you:
- **Audit your audience**: See exactly what your users are doing.
- **Baseline Data**: Gather data *before* you start a test so you have something to compare against later.

**Note**: Even if you don't use a feature flag, tracking these events gives you the "Pulse" of your application.

---

## 💎 Advanced Event-Based Analytics Guide

Here are professional-grade event tracking patterns you can use to monitor customer behavior in detail:

### 1. Tracking Leads & Form Submissions
Know exactly when a customer shows interest.
```javascript
// Target your contact form
document.getElementById('contact-form').onsubmit = () => {
  window.aspirarise.trackEvent('lead_generated', {
    source: 'footer_signup',
    campaign: 'summer_sale_2025'
  });
};
```

### 2. High-Value Conversion (Checkout)
Critical for calculating **Return on Investment (ROI)**.
```javascript
// Triggered on the "Thank You" page
window.aspirarise.trackEvent('conversion_success', {
  transaction_id: 'TXN_456789',
  revenue: 149.50,
  currency: 'INR'
});
```

### 3. Scroll Depth (Engagement Monitoring)
Understand how much of your page users actually read.
```javascript
window.onscroll = () => {
  const percent = Math.round((window.scrollY / document.body.scrollHeight) * 100);
  if (percent === 50 || percent === 90) {
    window.aspirarise.trackEvent('scroll_milestone', { depth: `${percent}%` });
  }
};
```

### 4. Error & Friction Detection
Identify where customers are getting stuck.
```javascript
window.onerror = (message) => {
  window.aspirarise.trackEvent('customer_friction', {
    error_type: 'javascript_error',
    message: message
  });
};
```

### 5. User Profiling (Dynamic Update)
Update the user's data once they log in to target them better.
```javascript
function onUserLogin(user) {
  // Update the SDK context so all future events are linked to this user
  window.aspirarise.setContext({
    userId: user.id,
    membership: user.tier, // e.g., 'Gold', 'Silver'
    referral: user.source_code
  });
  
  window.aspirarise.trackEvent('auth_login_success');
}
```

**Pro-Tip**: Use clear, descriptive event names (like `checkout_start` vs `checkout_complete`) to build a **Conversion Funnel** in your dashboard.

### 6. Linking Events to A/B Test Outcomes
Explicitly track which variant a user was seeing when they performed an action.
```javascript
const { variant } = useFlag('landing-page-v2');

const handleCTA = () => {
  window.aspirarise.trackEvent('cta_click', {
    variant_shown: variant || 'control', // Tells you which version drove the click
    location: 'hero_section'
  });
};
```

### 7. Onboarding Funnel Progress
Analyze where users drop off during your registration process.
```javascript
// On Step 1: Account Creation
window.aspirarise.trackEvent('onboarding_step', { step: 1, name: 'account_created' });

// On Step 2: Profile Setup
window.aspirarise.trackEvent('onboarding_step', { step: 2, name: 'profile_complete' });

// Final Step
window.aspirarise.trackEvent('onboarding_finish');
```

### 8. Feature Heartbeat (Adoption)
See if a specific feature is being discovered by your users.
```jsx
const Dashboard = () => {
  useEffect(() => {
    // Audit that the user entered the dashboard
    window.aspirarise.trackEvent('feature_view', { feature: 'advanced_charts' });
  }, []);
  
  return <Charts />;
};
```

### 9. External Link Tracking
Identify which of your partners or social links are most effective.
```javascript
document.querySelectorAll('a[target="_blank"]').forEach(link => {
  link.onclick = (e) => {
    window.aspirarise.trackEvent('outbound_link_click', {
      destination: e.target.href
    });
  };
});
```

---

## 🗃️ Best Practices for Analytics

- **Avoid Personal Data**: Never track PII (Personally Identifiable Information) like passwords, credit card numbers, or full names in the `metadata`. 
- **Consistency**: Use `snake_case` (e.g., `user_registration_start`) across your entire team for cleaner reports.
- **Context is King**: Always include relevant metadata like `device_type` or `app_version` if it helps you understand the data better.

---

## ⚛️ React Analytics Guide (Using `trackEvent` Without Flags)

If you are using React and want to track events without using any feature flags, follow these steps:

### 1. Access the SDK Instance
Use the `useFlagContext` hook to get direct access to the `sdk` object.

```tsx
import { useFlagContext } from '@aspirarise/sdk-react';

const MyAnalyticsButton = () => {
  const { sdk } = useFlagContext();

  const handleClick = () => {
    // trackEvent can be used anywhere you have access to the sdk instance
    sdk?.trackEvent('manual_click_captured', {
      button_location: 'sidebar',
      time: Date.now()
    });
  };

  return <button onClick={handleClick}>Capture Event</button>;
};
```

### 2. Track Page Views Automatically
Use `useEffect` to trigger a heartbeat or page view event when a component mounts.

```tsx
import { useEffect } from 'react';
import { useFlagContext } from '@aspirarise/sdk-react';

const PricingPage = () => {
  const { sdk } = useFlagContext();

  useEffect(() => {
    if (sdk) {
      sdk.trackEvent('page_view', { page_name: 'pricing' });
    }
  }, [sdk]);

  return <div>Our Pricing...</div>;
};
```

### 3. Track Form Success (Functional Pattern)
You can wrap any function to include a pulse event upon success.

```tsx
const { sdk } = useFlagContext();

const handleSubmit = async (data: any) => {
  const success = await saveToDatabase(data);
  if (success) {
    sdk?.trackEvent('form_conversion');
    alert('Success!');
  }
};
```

**Pro-Tip**: Because `sdk` is provided by the `FlagProvider`, it's available globally in your app. You don't need to initialize a new SDK instance in every file!

---

## ⚡ Performance & Specialized Tracking

### 1. Performance Monitoring (Core Web Vitals)
Identify if your new feature or variant is slowing down the site.

```javascript
// Track Page Load Performance
window.addEventListener('load', () => {
  const perfData = window.performance.getEntriesByType('navigation')[0];
  window.aspirarise.trackEvent('performance_metric', {
    page_load_time: perfData.duration,
    dom_interactive: perfData.domInteractive,
    variant_active: window.aspirarise.context.variant || 'control'
  });
});
```

### 2. Item-Level Revenue Tracking
Go beyond simple checkout to see which products are driving interest.

```javascript
const trackPurchase = (order) => {
  window.aspirarise.trackEvent('order_placed', {
    order_id: order.id,
    total: order.amount,
    items: order.items.map(i => i.name).join(', '), // List of products
    coupon_used: order.coupon || 'none'
  });
};
```

### 3. Error Rate Comparison (A/B Context)
Track if one variant is causing significantly more errors than the other.

```javascript
window.onerror = (message) => {
  // We automatically include the current SDK context
  window.aspirarise.trackEvent('system_error_alert', {
    error_message: message,
    url: window.location.href,
    variant: window.aspirarise.context.current_variant // Assuming you set this in context
  });
};
```

---

## 🏁 Final Checklist for Analytics Success

1. **Plan your Funnel**: Define the steps you want to track (e.g., `view` -> `add_to_cart` -> `purchase`).
2. **Standardize Names**: Stick to a naming convention like `verb_noun` (e.g., `click_signup`).
3. **Audit Regularly**: Check your **Pulse Analytics** dashboard once a week to ensure data is flowing correctly and discover new user trends!

---

## 🏗️ Framework Versatility: Angular & Vue Integration

**"Will this package work in Angular or Vue?"**

**YES.** The core `@aspirarise/sdk-js` is a universal JavaScript package. It doesn't depend on any specific framework and can be used anywhere JS runs.

### 🏢 Angular Integration (Service Pattern)
The best way to use Aspirarise in Angular is through a **Singleton Service**.

```typescript
// aspirarise.service.ts
import { Injectable } from '@angular/core';
import { AspirariseSDK } from '@aspirarise/sdk-js';

@Injectable({ providedIn: 'root' })
export class AspirariseService {
  public sdk = new AspirariseSDK('YOUR_PROJECT_KEY');

  async isFeatureEnabled(key: string): Promise<boolean> {
    return await this.sdk.getFeature(key);
  }
}
```

### 🖖 Vue Integration (Composition API)
In Vue 3, you can create a simple **Composable** to handle your flags.

```javascript
// useAspirarise.js
import { ref } from 'vue';
import { AspirariseSDK } from '@aspirarise/sdk-js';

const sdk = new AspirariseSDK('YOUR_PROJECT_KEY');

export function useAspirarise() {
  const checkFlag = async (key) => {
    return await sdk.getFeature(key);
  };

  const track = (event) => sdk.trackEvent(event);

  return { checkFlag, track };
}
```

**Summary**: No matter if you use React, Angular, Vue, or Svelte, the core engine works the same way!

---

## 🛡️ Security & Obfuscation: The "Pulse ID" Pattern

**"I don't want to expose something called 'API Key' in my HTML. How can I make it more secure and professional?"**

To prevent casual users from guessing what the script is for, we use the **Pulse ID** obfuscation pattern. Instead of a "Project Key," we provide a "Pulse Token" that looks like a regular CDN identifier.

### 1. Professional CDN-Style Integration
Instead of a localhost link, users should use your production CDN. We also rename the attribute to `data-pulse-token`.

```html
<!-- Secure & Obfuscated Integration -->
<script 
  src="https://cdn.aspirarise.com/pulse.v1.js" 
  data-pulse-token="69be5290f1108c59039cd760"
  async>
</script>
```

### 2. Why is this more secure?
- **Neutral Naming**: Casual inspectors will see `pulse-token` and assume it's a regular analytics tracker (like Google Analytics or Hotjar) rather than a "Project Key."
- **CORS Protection**: Even if someone steals your token, it will **not work** on their domain because the Aspirarise Backend only responds to requests coming from your authorized **Primary Website URL**.
- **Public vs Private**: This is a **Public API Key**. It is designed to be in the browser. It cannot be used to delete your flags or access your dashboard; it can only be used to "read" flag values for your specific site.

### 3. Masking the ID (Optional)
If you want to hide the ID even further, you can include it as a URL fragment:

```html
<script src="https://cdn.aspirarise.com/pulse.js#pt_69be5290f1108c59039cd760"></script>
```

**Pro-Tip**: Always ensure your **Domain Whitelist** is updated in the Aspirarise Dashboard. This is your strongest layer of security!

---

## 🧐 What is `https://cdn.aspirarise.com/pulse.v1.js`?

This URL is your **Production Pulse Line**. Here is a breakdown of why it is structured this way:

1. **`https://`**: Ensures all data sent between your website and the Aspirarise Engine is encrypted and secure.
2. **`cdn.aspirarise.com`**: We use a global **Content Delivery Network**. This means the script loads from the server closest to your user (e.g., if your user is in Mumbai, it loads from a Mumbai server), making your website fast.
3. **`pulse`**: We use the name "Pulse" to represent the heartbeat of your analytics and feature flags. It's a standard industry term that sounds professional and neutral.
4. **`.v1`**: This represents the **Version**. We use versioning to ensure that even if we update the platform in the future, your existing website won't break. You will only move to `v2` when you are ready.
5. **`.js`**: This is the standard extension for a JavaScript file that adds the A/B testing capabilities to your site.

**Usage Summary**: When you move from "Testing" to "Live," always replace your `localhost` link with this production-ready Pulse Line.

---

## 🌐 Transition: From Localhost to `www.xyz.com`

**"Currently, my link is `http://localhost:5000/sdk`. What will it look like when I host my site on `www.xyz.com`?"**

When you move to a real server, your URL will transform from a "Developer Link" to a "Production Link."

### The Transformation Map

| Environment | Host Domain | SDK Script Link |
|-------------|------------|-----------------|
| **Local Dev** | `localhost:3000` | `http://localhost:5000/sdk` |
| **Testing** | `test.xyz.com` | `https://api.xyz.com/sdk` |
| **Production**| `www.xyz.com` | `https://cdn.xyz.com/pulse.v1.js` |

### Why does it change?
1. **Public Accessibility**: `localhost` only works on your own computer. To make your A/B tests work for everyone, the script must be hosted on a public domain that anyone's browser can reach.
2. **Security (SSL)**: On `xyz.com`, you will use `https` instead of `http`. Your browser requires this to keep your users' data safe.
3. **Professional Look**: Seeing `api.xyz.com` or `cdn.xyz.com` in the network tab builds trust with your technical users and customers.

### One Final Step for Hosting:
When you move to `www.xyz.com`, remember to go to your **Project Settings** in the Aspirarise Dashboard and update the **Authorized Domain** to match your new URL. If you don't do this, the script will be blocked for security!

---

## 🛠️ Step-by-Step: How to Make it Live?

**"Do I need to register somewhere to get my CDN link? Or will it happen directly?"**

Since you own the Aspirarise Platform, you don't need to register with any 3rd-party company. You just need to **host your server**. Here are the 3 steps:

### 1. Host your Backend (The "Engine")
You need to upload the `server/` folder to a hosting provider (like Render, AWS, or DigitalOcean).
- Once hosted, your API will have a public address like `https://aspirarise-api.onrender.com`.

### 2. Set up your Custom Domain (Optional but Recommended)
If you want the professional `cdn.xyz.com` look:
- Go to your Domain Provider (GoDaddy, Namecheap, etc.).
- Create a **CNAME record** for `cdn` or `api` pointing to your hosted server address.
- Now, your script link becomes: `https://api.xyz.com/sdk`.

### 3. Generate the Link in Dashboard
Inside your Aspirarise Dashboard:
- Go to **Project Settings**.
- Add `www.xyz.com` to the **Whitelisted Domains** list.
- The Dashboard will then provide you with the exact `<script>` tag to copy-paste into your website.

**Direct Answer**: It happens **directly** once you host your server! The platform generates the link for you based on your server's URL. No manual registration is needed.
