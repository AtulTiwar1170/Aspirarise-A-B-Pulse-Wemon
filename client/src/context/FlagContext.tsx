import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AspirariseSDK } from '../services/sdk';

interface FlagContextType {
  sdk: AspirariseSDK | null;
  flags: Record<string, any>;
  evaluateFlag: (key: string) => Promise<any>;
}

const FlagContext = createContext<FlagContextType | undefined>(undefined);

export const FlagProvider: React.FC<{ children: React.ReactNode, projectKey?: string }> = ({ children, projectKey }) => {
  const [sdk, setSdk] = useState<AspirariseSDK | null>(null);
  const [flags, setFlags] = useState<Record<string, any>>({});

  useEffect(() => {
    // If no projectKey is passed, check localStorage (Dashboard's own internal key)
    const effectiveKey = projectKey || localStorage.getItem('activeProjectId'); // Using the project ID as the key by default
    
    if (effectiveKey) {
      const newSdk = new AspirariseSDK(effectiveKey);
      setSdk(newSdk);
      
      // Basic context for the SDK
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      newSdk.setContext({
        userId: user._id,
        email: user.email,
        anonymousId: localStorage.getItem('anonymousId') || Math.random().toString(36).substring(7)
      });
    }
  }, [projectKey]);

  const evaluateFlag = useCallback(async (key: string) => {
    if (!sdk) return false;
    
    // Check if we already have it cached in state
    if (flags[key] !== undefined) return flags[key];
    
    const value = await sdk.getFeature(key);
    setFlags(prev => ({ ...prev, [key]: value }));
    return value;
  }, [sdk, flags]);

  return (
    <FlagContext.Provider value={{ sdk, flags, evaluateFlag }}>
      {children}
    </FlagContext.Provider>
  );
};

export const useFlagContext = () => {
  const context = useContext(FlagContext);
  if (context === undefined) {
    throw new Error('useFlagContext must be used within a FlagProvider');
  }
  return context;
};
