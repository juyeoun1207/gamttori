import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type AuthContextType = {
  token: string | null;
  initialized: boolean;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const t = await AsyncStorage.getItem('auth_token');
        if (t) setToken(t);
      } finally {
        setInitialized(true);
      }
    })();
  }, []);

  const signIn = async (t: string) => {
    setToken(t);
    await AsyncStorage.setItem('auth_token', t);
  };

  const signOut = async () => {
    setToken(null);
    await AsyncStorage.multiRemove(['auth_token', 'user_info']);
  };

  const value = useMemo(() => ({ token, initialized, signIn, signOut }), [token, initialized]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

// Default export 추가
export default AuthProvider;