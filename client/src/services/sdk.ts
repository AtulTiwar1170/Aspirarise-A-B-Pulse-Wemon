/**
 * Aspirarise Pulse Platform SDK
 * Frontend Version
 */

export class AspirariseSDK {
  private projectKey: string;
  private baseUrl: string;
  private context: any;

  constructor(projectKey: string, options: any = {}) {
    this.projectKey = projectKey;
    
    // Default base URL for local development
    let defaultBaseUrl = import.meta.env.VITE_API_BASE_URL;
    
    // In a browser environment, we can derive it or use config
    if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        if (url.port === '5173') {
           defaultBaseUrl = `${url.origin.replace('5173', '5000')}`;
        } else {
           defaultBaseUrl = url.origin; // Production path
        }
    }

    this.baseUrl = options.baseUrl || defaultBaseUrl;
    this.context = options.context || {};
    
    console.log('[Aspirarise] SDK Initialized for Project:', projectKey);
  }

  setContext(context: any) {
    this.context = { ...this.context, ...context };
  }

  async getFeature(key: string): Promise<any> {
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

export default AspirariseSDK;
