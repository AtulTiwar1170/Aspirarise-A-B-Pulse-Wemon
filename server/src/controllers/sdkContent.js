/**
 * Aspirarise A/B Platform SDK (Browserized JS)
 * Served via /sdk
 */

(function() {
  class AspirariseSDK {
    constructor(projectKey, options = {}) {
      this.projectKey = projectKey;
      
      // Priority: options > Injected Env > Auto-derived from script source > window origin
      const injectedBaseUrl = '__API_BASE_URL_PLACEHOLDER__';
      const scriptUrl = document.currentScript ? document.currentScript.src : '';
      let defaultBaseUrl = '';
      
      if (injectedBaseUrl && !injectedBaseUrl.startsWith('__')) {
          defaultBaseUrl = injectedBaseUrl;
      } else if (scriptUrl) {
          const url = new URL(scriptUrl);
          defaultBaseUrl = `${url.origin}/api`;
      } else {
          defaultBaseUrl = window.location.origin + '/api';
      }

      this.baseUrl = options.baseUrl || defaultBaseUrl;
      this.context = options.context || {};
      
      console.log('[Aspirarise] SDK Initialized for Project:', projectKey);
      console.log('[Aspirarise] API Base URL:', this.baseUrl);
    }

    setContext(context) {
      this.context = Object.assign({}, this.context, context);
    }

    async getFeature(key) {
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

    trackEvent(eventName, metadata = {}) {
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

  // Auto-initialization
  if (typeof window !== 'undefined') {
    window.AspirariseSDK = AspirariseSDK;
    const currentScript = document.currentScript;
    if (currentScript) {
      const projectKey = currentScript.getAttribute('data-project-key');
      if (projectKey) {
        window.aspirarise = new AspirariseSDK(projectKey);
      }
    }
  }
})();
