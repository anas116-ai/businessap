import { createContext, useContext, useState, ReactNode } from "react";
import type { UserProfile } from "@workspace/api-client-react";

interface AuthContextType {
  currentUser: UserProfile | null;
  login: () => void;
  logout: () => void;
}

const mockUser: UserProfile = {
  id: "user_123",
  fullName: "Aarav Patel",
  phone: "+91 9876543210",
  email: "aarav.p@example.com",
  roles: ["worker", "consumer"],
  district: "Guntur",
  state: "Andhra Pradesh",
  isActive: true,
  createdAt: new Date().toISOString(),
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(mockUser);

  const login = () => setCurrentUser(mockUser);
  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
