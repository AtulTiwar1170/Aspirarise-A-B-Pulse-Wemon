import { useState, useEffect } from 'react';
import { useFlagContext } from '../context/FlagContext';

export const useFlag = (key: string) => {
  const { evaluateFlag } = useFlagContext();
  const [enabled, setEnabled] = useState<boolean>(false);
  const [variant, setVariant] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;

    const checkFlag = async () => {
      setLoading(true);
      const result = await evaluateFlag(key);
      if (mounted) {
        if (typeof result === 'boolean') {
          setEnabled(result);
          setVariant(result ? 'enabled' : 'disabled');
        } else if (result) {
          setEnabled(true);
          setVariant(result);
        } else {
          setEnabled(false);
          setVariant(null);
        }
        setLoading(false);
      }
    };

    checkFlag();

    return () => {
      mounted = false;
    };
  }, [key, evaluateFlag]);

  return { enabled, variant, loading };
};

export default useFlag;
