import { createContext, useContext, useState } from "react";
import type { Movie } from "../types/tmdb";

interface FavoritesContextType {
  favorites: Movie[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (movie: Movie) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const FavoritesContext = createContext<FavoritesContextType | null>(
  null,
);

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx)
    throw new Error("useFavorites doit être utilisé dans FavoritesProvider");
  return ctx;
}

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Movie[]>(() => {
    try {
      const stored = localStorage.getItem("netflix-favorites");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  function isFavorite(id: number) {
    return favorites.some((m) => m.id === id);
  }

  function toggleFavorite(movie: Movie) {
    setFavorites((prev) => {
      const next = isFavorite(movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, movie];
      localStorage.setItem("netflix-favorites", JSON.stringify(next));
      return next;
    });
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
