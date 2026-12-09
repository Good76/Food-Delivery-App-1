import React, { createContext, useContext, useState } from "react";

export interface User { name: string; email: string; phone: string; bio: string }
interface AuthValue {
  user: User | null;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  updateUser: (u: Partial<User>) => void;
}

const Ctx = createContext<AuthValue>(null as never);
export const useAuth = () => useContext(Ctx);

// Авторизация — демо (локально, без сервера): API по заданию только для ресторанов и блюд.
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const value: AuthValue = {
    user,
    signIn: (email, name) =>
      setUser({ name: name || "Demo User", email, phone: "202-555-0147", bio: "I love fast food" }),
    signOut: () => setUser(null),
    updateUser: (u) => setUser((p) => (p ? { ...p, ...u } : p)),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
