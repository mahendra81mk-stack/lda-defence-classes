import { AuthClient } from "@dfinity/auth-client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

// The registered teacher principal — Mahendra Sir's Internet Identity
// Persisted in localStorage on first successful login.
const TEACHER_PRINCIPAL_KEY = "lda_teacher_principal";

interface AuthContextType {
  isTeacher: boolean;
  isLoading: boolean;
  principal: string | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  isTeacher: false,
  isLoading: true,
  principal: null,
  login: async () => {},
  logout: async () => {},
});

// Pure helper — no hook, safe to call anywhere
function resolveIsTeacher(principalStr: string): boolean {
  const stored = localStorage.getItem(TEACHER_PRINCIPAL_KEY);
  if (!stored) {
    localStorage.setItem(TEACHER_PRINCIPAL_KEY, principalStr);
    return true;
  }
  return stored === principalStr;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authClient, setAuthClient] = useState<AuthClient | null>(null);
  const [principal, setPrincipal] = useState<string | null>(null);
  const [isTeacher, setIsTeacher] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth client
  useEffect(() => {
    let cancelled = false;
    AuthClient.create()
      .then(async (client) => {
        if (cancelled) return;
        setAuthClient(client);
        const authenticated = await client.isAuthenticated();
        if (authenticated) {
          const id = client.getIdentity();
          const p = id.getPrincipal().toText();
          setPrincipal(p);
          setIsTeacher(resolveIsTeacher(p));
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async () => {
    if (!authClient) return;
    await new Promise<void>((resolve, reject) => {
      authClient.login({
        identityProvider: "https://identity.ic0.app",
        onSuccess: () => resolve(),
        onError: (err) => reject(new Error(err)),
      });
    });
    const id = authClient.getIdentity();
    const p = id.getPrincipal().toText();
    setPrincipal(p);
    setIsTeacher(resolveIsTeacher(p));
  }, [authClient]);

  const logout = useCallback(async () => {
    if (!authClient) return;
    await authClient.logout();
    setPrincipal(null);
    setIsTeacher(false);
  }, [authClient]);

  return (
    <AuthContext.Provider
      value={{ isTeacher, isLoading, principal, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
