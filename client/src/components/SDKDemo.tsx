import React, { useState, useEffect } from 'react';
import AspirariseSDK from '../../sdk/index.ts';

const SDKDemo: React.FC = () => {
  const [sdk, setSdk] = useState<AspirariseSDK | null>(null);
  const [showFeature, setShowFeature] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize SDK with a test key
    const client = new AspirariseSDK('DEMO_KEY');
    setSdk(client);

    const checkFlags = async () => {
      const isEnabled = await client.getFeature('new_header_v2');
      setShowFeature(isEnabled);
      setLoading(false);
    };

    checkFlags();
  }, []);

  const handleAction = () => {
    if (sdk) {
      sdk.trackEvent('button_click', { color: 'blue' });
      alert('Event tracked in Aspirarise Platform!');
    }
  };

  return (
    <div className="p-8 space-y-8 bg-white rounded-3xl border border-border shadow-sm">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">SDK Live Integration Demo</h2>
        <p className="text-muted-foreground text-sm">This component simulates a third-party website using the Aspirarise SDK.</p>
      </div>

      <div className="p-6 border-2 border-dashed border-border rounded-2xl bg-muted/5">
        {loading ? (
          <p>Evaluating flags...</p>
        ) : (
          <div className="space-y-4 text-center">
            {showFeature ? (
              <div className="p-6 bg-accent text-white rounded-xl animate-bounce">
                🚀 New Feature Enabled via Flag!
              </div>
            ) : (
              <div className="p-6 bg-muted rounded-xl">
                Standard Content (Flag is OFF)
              </div>
            )}

            <button
              onClick={handleAction}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-all"
            >
              Track Conversion Event
            </button>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="font-bold text-sm">Integration Code Snippet:</h3>
        <pre className="p-4 bg-muted rounded-xl text-[11px] font-mono overflow-auto">
          {`import AspirariseSDK from '@aspirarise/sdk';

const sdk = new AspirariseSDK('YOUR_KEY');
const isEnabled = await sdk.getFeature('new_header');

if (isEnabled) {
  renderPremiumHeader();
}

sdk.trackEvent('purchase', { amount: 99 });`}
        </pre>
      </div>
    </div>
  );
};

export default SDKDemo;
