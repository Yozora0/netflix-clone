import { createContext, useState } from "react";

interface User {
  name: string;
  email: string;
  avatar: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, _: string) => Promise<void>;
  logout: () => void;
}
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext<AuthContextType | null>(null);

const FAKE_USER: User = {
  name: "John Doe",
  email: "john@example.com",
  avatar: "JD",
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("netflix-user");
    return stored ? JSON.parse(stored) : null;
  });

  async function login(email: string, __: string) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const loggedUser = { ...FAKE_USER, email };
    setUser(loggedUser);
    localStorage.setItem("netflix-user", JSON.stringify(loggedUser));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("netflix-user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
