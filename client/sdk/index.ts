/**
 * Aspirarise A/B Platform SDK
 * ES Module version for internal demo and bundling
 */

export class AspirariseSDK {
  private projectKey: string;
  private baseUrl: string;
  private context: any;

  constructor(projectKey: string, options: any = {}) {
    this.projectKey = projectKey;
    
    // Default base URL for local development (mapped from env or location)
    let defaultBaseUrl = '';
    
    // In a browser environment, we can derive it or use window context
    if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        // Fallback to origin + /api if not specified
        defaultBaseUrl = `${url.origin}/api`;
    }

    this.baseUrl = options.baseUrl || defaultBaseUrl;
    this.context = options.context || {};
    
    console.log('[Aspirarise] SDK Initialized for Project:', projectKey);
  }

  setContext(context: any) {
    this.context = { ...this.context, ...context };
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
      const data = await response.json();
      return data.value;
    } catch (error) {
      console.error('[Aspirarise SDK] Evaluation failed:', error);
      return false;
    }
  }

  trackEvent(eventName: string, metadata: any = {}) {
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

// Default export as well
export default AspirariseSDK;
