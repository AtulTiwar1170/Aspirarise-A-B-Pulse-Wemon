import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { AspirariseSDK } from '@aspirarise/sdk-js';

interface FlagContextType {
  sdk: AspirariseSDK | null;
  evaluateFlag: (key: string) => Promise<{ enabled: boolean; variant: any }>;
  isLoading: boolean;
}

const FlagContext = createContext<FlagContextType | undefined>(undefined);

export const FlagProvider: React.FC<{
  projectKey: string;
  baseUrl?: string;
  initialContext?: Record<string, any>;
  children: React.ReactNode;
}> = ({ projectKey, baseUrl, initialContext, children }) => {
  const [isLoading, setIsLoading] = useState(true);
  
  const sdk = useMemo(() => {
    const instance = new AspirariseSDK(projectKey, { baseUrl, context: initialContext });
    setIsLoading(false);
    return instance;
  }, [projectKey, baseUrl, initialContext]);

  const evaluateFlag = async (key: string) => {
    if (!sdk) return { enabled: false, variant: null };
    return await sdk.evaluateFlag(key);
  };

  return (
    <FlagContext.Provider value={{ sdk, evaluateFlag, isLoading }}>
      {children}
    </FlagContext.Provider>
  );
};

export const useFlag = (key: string) => {
  const context = useContext(FlagContext);
  if (!context) {
    throw new Error('useFlag must be used within a FlagProvider');
  }

  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    const checkFlag = async () => {
      setLoading(true);
      const result = await context.evaluateFlag(key);
      if (isMounted) {
        setEnabled(result.enabled);
        setVariant(result.variant);
        setLoading(false);
      }
    };

    checkFlag();
    return () => { isMounted = false; };
  }, [key, context.sdk]);

  return { enabled, variant, loading };
};
