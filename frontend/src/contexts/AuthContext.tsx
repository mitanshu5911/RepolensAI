import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { UserType } from "../types/UserTypes";
import { getUserData, logoutUser } from "../services/authServices";
import { useNavigate } from "react-router-dom";

interface AuthContextType {
  user: UserType | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (userData: UserType) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<UserType | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const login = useCallback((userData: UserType): void => {
    setUser(userData);
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback((): void => {
    
    logoutUser();
    setUser(null);
    setIsAuthenticated(false);

    navigate("/login");
  }, []);


  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        setLoading(true);
        const userData = await getUserData();


       if (userData) {
          setUser(userData);
          setIsAuthenticated(true);
        } else {
    setUser(null);
    setIsAuthenticated(false);          
        }

      } catch (error) {
        setLoading(false);
        console.log("Mera error hi aa");
       console.error("Authentication check failed:", error);

        setUser(null);
    setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuthentication();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};