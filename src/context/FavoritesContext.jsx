import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const FavoritesContext = createContext();

// Custom hook for easy context usage
export const useFavorites = () => useContext(FavoritesContext);

// Provider component to wrap the app
export const FavoritesProvider = ({ children }) => {
  // Load favorites from localStorage or start with empty array
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem('favorites');
    return stored ? JSON.parse(stored) : [];
  });

  // Persist favorites to localStorage on change
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Add a movie to favorites
  const addFavorite = (movie) => {
    setFavorites((prev) =>
      prev.some((fav) => fav.imdbID === movie.imdbID) ? prev : [...prev, movie]
    );
  };

  // Remove a movie from favorites
  const removeFavorite = (imdbID) => {
    setFavorites((prev) => prev.filter((fav) => fav.imdbID !== imdbID));
  };

  // Check if a movie is in favorites
  const isFavorite = (imdbID) => favorites.some((fav) => fav.imdbID === imdbID);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};