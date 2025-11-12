import { createContext, useContext, useState, ReactNode } from "react";
import { toast } from "sonner@2.0.3";

type UserType = "adopter" | "donor" | null;

interface User {
  email: string;
  type: UserType;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, type: "adopter" | "donor") => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string, type: "adopter" | "donor") => {
    // Simulação de autenticação (UC003 - Realizar Login/Logout)
    try {
      // Validação básica
      if (!email || !password) {
        toast.error("Por favor, preencha todos os campos");
        return;
      }

      // Simular chamada de API
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Mock de autenticação bem-sucedida
      setUser({ email, type });
      
      const userTypeName = type === "adopter" ? "Adotante" : "Doador";
      toast.success(`Bem-vindo, ${userTypeName}!`);
    } catch (error) {
      toast.error("Erro ao fazer login. Tente novamente mais tarde.");
    }
  };

  const logout = () => {
    setUser(null);
    toast.success("Logout realizado com sucesso");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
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
