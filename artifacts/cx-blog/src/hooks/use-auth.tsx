import React, { createContext, useContext, useEffect, useState } from "react";
import { useGetMe, User } from "@workspace/api-client-react";
import { getAuthReq } from "@/lib/utils";

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem("cx_hub_token"));
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("cx_hub_user");
    return stored ? JSON.parse(stored) : null;
  });

  const { data: meData, isLoading, isError } = useGetMe({
    request: getAuthReq(),
    query: {
      enabled: !!token,
      retry: false,
    }
  });

  useEffect(() => {
    if (meData) {
      setUser(meData);
      localStorage.setItem("cx_hub_user", JSON.stringify(meData));
    } else if (isError) {
      logout();
    }
  }, [meData, isError]);

  const login = (newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem("cx_hub_token", newToken);
    localStorage.setItem("cx_hub_user", JSON.stringify(newUser));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("cx_hub_token");
    localStorage.removeItem("cx_hub_user");
    window.location.href = "/";
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem("cx_hub_user", JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
