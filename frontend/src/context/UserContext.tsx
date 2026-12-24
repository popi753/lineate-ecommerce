import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type User = {
  username: string;
  email: string;
};

type UserContextValue = {
  user: User | null;
  login: (user: User, token: string) => void;
  logout: () => void;
};

const UserContext = createContext<UserContextValue | null>(null);

const isUser = (value: unknown): value is User => {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.username === "string" &&
    typeof candidate.email === "string"
  );
};

const getStoredUser = (): User | null => {
  const storedUser = window.localStorage.getItem("user");
  if (!storedUser) return null;

  try {
    const parsedUser: unknown = JSON.parse(storedUser);
    if (isUser(parsedUser)) return parsedUser;
  } catch (error) {
    console.error("Unable to parse stored user", error);
  }

  window.localStorage.removeItem("user");
  return null;
};

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getStoredUser);

  const login = useCallback((nextUser: User, token: string) => {
    setUser(nextUser);
    window.localStorage.setItem("user", JSON.stringify(nextUser));
    window.localStorage.setItem("token", JSON.stringify(token));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    window.localStorage.removeItem("user");
    window.localStorage.removeItem("token");
    window.location.reload();
  }, []);

  const value = useMemo(
    () => ({ user, login, logout }),
    [user, login, logout],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }

  return context;
}
