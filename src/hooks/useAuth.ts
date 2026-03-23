import { useContext } from "react";
import type { AuthContextType } from "../context/AuthContext";
import { AuthContext } from "../context/AuthContext";

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth doit être utilisé dans AuthProvider");
  return ctx;
}
