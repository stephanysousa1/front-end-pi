import { createContext, useContext, useState, ReactNode } from "react";
import { toast } from "sonner@2.0.3";
import { useAuth } from "./AuthContext";

interface FavoritesContextType {
  favorites: number[];
  toggleFavorite: (petId: number) => void;
  isFavorite: (petId: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const { isAuthenticated, user } = useAuth();

  const toggleFavorite = (petId: number) => {
    // UC001 - Favoritar Pet
    // Pré-condição: Usuário autenticado
    if (!isAuthenticated || user?.type !== "adopter") {
      toast.error("Você precisa estar logado como adotante para favoritar pets");
      return;
    }

    setFavorites((prev) => {
      const isFavorited = prev.includes(petId);
      
      if (isFavorited) {
        // Remover dos favoritos
        toast.success("Pet removido dos favoritos");
        return prev.filter((id) => id !== petId);
      } else {
        // Adicionar aos favoritos (UC001 - Fluxo Básico passo 5)
        toast.success("Pet adicionado aos favoritos com sucesso!");
        return [...prev, petId];
      }
    });
  };

  const isFavorite = (petId: number) => {
    return favorites.includes(petId);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
