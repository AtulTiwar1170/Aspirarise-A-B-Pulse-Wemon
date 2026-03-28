/**
 * Aspirarise A/B Platform SDK
 * Universal Core Logic
 */

export interface SDKOptions {
  baseUrl?: string;
  context?: Record<string, any>;
}

export class AspirariseSDK {
  private projectKey: string;
  private baseUrl: string;
  private context: Record<string, any>;

  constructor(projectKey: string, options: SDKOptions = {}) {
    this.projectKey = projectKey;
    
    // Default base URL for production/local fallback
    let defaultBaseUrl = 'http://localhost:5000/api';
    
    if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        // Map common dev ports
        defaultBaseUrl = `${url.origin.replace('5173', '5000')}/api`;
    }

    this.baseUrl = options.baseUrl || defaultBaseUrl;
    this.context = options.context || {};
  }

  setContext(context: Record<string, any>) {
    this.context = { ...this.context, ...context };
  }

  getContext() {
    return this.context;
  }

  async getFeature(key: string): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/flags/evaluate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key,
          context: this.context,
          projectKey: this.projectKey
        })
      });

      if (!response.ok) return false;
      const data = await response.json();
      return !!data.value;
    } catch (error) {
      console.error('[Aspirarise SDK] Evaluation failed:', error);
      return false;
    }
  }

  async evaluateFlag(key: string) {
    try {
      const response = await fetch(`${this.baseUrl}/flags/evaluate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key,
          context: this.context,
          projectKey: this.projectKey
        })
      });
      return await response.json();
    } catch (error) {
      return { enabled: false, variant: null };
    }
  }

  trackEvent(eventName: string, metadata: Record<string, any> = {}) {
    fetch(`${this.baseUrl}/analytics/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: eventName,
        metadata,
        timestamp: new Date().toISOString(),
        projectKey: this.projectKey
      })
    }).catch(() => {});
  }
}

export default AspirariseSDK;
