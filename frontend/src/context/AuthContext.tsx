import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type{ LoginRequest, RegisterRequest} from "../types/auth";
import { loginUser, registerUser } from "../services/authService";

interface AuthContextType {
  isAuthenticated: boolean;
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    !!localStorage.getItem("access_token")
  );
  /*
  const register = async (data: RegisterRequest) => {
  await api.post("/api/v1/", data);
  };
  const login = async (data: LoginRequest) => {
    const response = await api.post<LoginResponse>("/login", data);

    localStorage.setItem("access_token", response.data.access_token);
    setIsAuthenticated(true);
  };
  */
  const login = async (data: LoginRequest) => {
    const response = await loginUser(data);
    localStorage.setItem("access_token", response.data.access_token);
    setIsAuthenticated(true);
  };

  const register = async (data: RegisterRequest) => {
    await registerUser(data);
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, register,login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};